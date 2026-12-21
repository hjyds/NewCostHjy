using NewCostHjy.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace NewCostHjy.DAL
{
    /// <summary>
    /// 固化分类树取数：直接读取 诊疗分类目录_202612111657 的 上级ID 层级。
    /// 说明：
    ///   1. 固化树只保留三个根：编码 QY（全院成套）/ KS（科室成套）/ GR（人员成套），
    ///      树形与 SetsCatalog/Index 页面一致，最多三层：根 -> 科室(人员) -> 分类；
    ///   2. 其余行（原始的 806 行分类数据等）不属于固化树，只在统计里计入“未纳入”；
    ///   3. 若表里没有三个根（尚未固化），退化为显示全部顶级节点。
    /// </summary>
    public class SetsCatalogTreeDAL
    {
        /// <summary>全部节点，带撤档标记，按名称排序</summary>
        private const string SqlNodes = @"
select ID               as ID,
       nvl(编码, '')    as CODE,
       nvl(名称, '')    as NAME,
       nvl(简码, '')    as SNAME,
       上级ID           as PARENT_ID,
       nvl(to_char(类型), '') as P_TYPE,
       nvl(to_char(建档时间, 'yyyy-mm-dd hh24:mi:ss'), '') as CREATE_TIME,
       nvl(站点, '')    as SITE,
       上级ID_BAK       as PARENT_ID_BAK,
       nvl(名称_BAK, '') as NAME_BAK,
       nvl(是否新加, 0) as IS_NEW,
       case when 撤档时间 is null then 0 else 1 end as ARCHIVED
  from 诊疗分类目录_202612111657
 where 类型 = 6
 order by 名称";

        /// <summary>整体行数统计</summary>
        private const string SqlTotals = @"
select count(*) as CNT,
       sum(case when 是否新加 = 1 then 1 else 0 end)   as ADDED,
       sum(case when 是否新加 is null then 1 else 0 end) as ORIGIN,
       sum(case when 撤档时间 is not null then 1 else 0 end) as ARCHIVED
  from 诊疗分类目录_202612111657
 where 类型 = 6";

        /// <summary>取固化树（三个根：全院 / 科室 / 人员）</summary>
        public StoredTreeResult GetStoredTree()
        {
            OracleDataAccess da = new OracleDataAccess();
            StoredTreeResult result = new StoredTreeResult();
            result.Roots = new List<StoredTreeNode>();

            DataTable dtTotal = da.ExecuteDataTable(SqlTotals, CommandType.Text);
            if (dtTotal.Rows.Count > 0)
            {
                DataRow t = dtTotal.Rows[0];
                result.Total = ToInt(t["CNT"]);
                result.Added = ToInt(t["ADDED"]);
                result.Origin = ToInt(t["ORIGIN"]);
                result.Archived = ToInt(t["ARCHIVED"]);
            }

            DataTable dt = da.ExecuteDataTable(SqlNodes, CommandType.Text);

            Dictionary<long, StoredTreeNode> dict = new Dictionary<long, StoredTreeNode>();
            HashSet<long> archivedIds = new HashSet<long>();
            List<StoredTreeNode> all = new List<StoredTreeNode>(dt.Rows.Count);

            foreach (DataRow r in dt.Rows)
            {
                StoredTreeNode n = new StoredTreeNode
                {
                    Id = ToLong(r["ID"]),
                    Code = S(r["CODE"]),
                    Name = S(r["NAME"]),
                    SName = S(r["SNAME"]),
                    ParentId = ToLongOrNull(r["PARENT_ID"]),
                    PType = S(r["P_TYPE"]),
                    CreateTime = S(r["CREATE_TIME"]),
                    Site = S(r["SITE"]),
                    ParentIdBak = ToLongOrNull(r["PARENT_ID_BAK"]),
                    NameBak = S(r["NAME_BAK"]),
                    IsNew = ToInt(r["IS_NEW"]) == 1,
                    Children = new List<StoredTreeNode>()
                };
                dict[n.Id] = n;
                if (ToInt(r["ARCHIVED"]) == 1) archivedIds.Add(n.Id);
                all.Add(n);
            }

            result.Active = all.Count - archivedIds.Count;

            List<StoredTreeNode> topNodes = new List<StoredTreeNode>();

            foreach (StoredTreeNode n in all)
            {
                if (archivedIds.Contains(n.Id)) continue;

                StoredTreeNode parent;
                if (n.ParentId.HasValue
                    && dict.TryGetValue(n.ParentId.Value, out parent)
                    && !archivedIds.Contains(parent.Id))
                {
                    parent.Children.Add(n);
                }
                else
                {
                    // 上级为空，或上级已撤档：都当作顶级节点
                    topNodes.Add(n);
                }
            }

            // 固化树只认三个根
            List<StoredTreeNode> fixedRoots = topNodes
                .Where(x => RootOrder(x.Code) < 9)
                .OrderBy(x => RootOrder(x.Code))
                .ToList();

            if (fixedRoots.Count > 0)
            {
                result.Roots = fixedRoots;
                result.Materialized = true;

                int inTree = 0;
                foreach (StoredTreeNode root in fixedRoots) inTree += CountSelf(root);

                // 其余有效行（原始分类结构）不计入固化树
                result.Other = result.Active - inTree;
            }
            else
            {
                // 尚未固化：不展示原始分类结构，直接提示先执行固化脚本
                result.Roots = new List<StoredTreeNode>();
                result.Other = result.Active;
                result.Materialized = false;
            }

            return result;
        }

        /// <summary>
        /// 把固化树节点翻译成明细查询条件。
        /// 规则：
        ///   上级是 QY 的分类节点 = 原地改挂的原分类行，节点 ID 就是明细里的 分类ID；
        ///   K科室ID / K科室ID C 分类ID = 科室成套；
        ///   P人员ID / P人员ID C 分类ID = 人员成套。
        /// </summary>
        public SetsDetailRequest BuildDetailRequest(long nodeId, int page, int pageSize, out string error)
        {
            error = "";

            OracleDataAccess da = new OracleDataAccess();
            string sql = "select nvl(n.编码, '') as CODE, nvl(p.编码, '') as PARENT_CODE "
                       + "  from 诊疗分类目录_202612111657 n "
                       + "  left join 诊疗分类目录_202612111657 p on p.ID = n.上级ID and p.类型 = 6 "
                       + " where n.ID = " + nodeId + " and n.类型 = 6";

            DataTable dt = da.ExecuteDataTable(sql, CommandType.Text);
            if (dt.Rows.Count == 0)
            {
                error = "节点不存在";
                return null;
            }

            string code = S(dt.Rows[0]["CODE"]);
            string parentCode = S(dt.Rows[0]["PARENT_CODE"]);

            SetsDetailRequest req = new SetsDetailRequest();
            req.Page = page < 1 ? 1 : page;
            req.PageSize = pageSize <= 0 ? 50 : pageSize;

            // 全院成套下的分类：分类行本身，ID 即 明细.分类ID
            if (parentCode == "QY")
            {
                req.Root = "qy";
                req.Cids = new List<string> { nodeId.ToString() };
                return req;
            }

            if (code == "QY") { req.Root = "qy"; return req; }
            if (code == "KS") { req.Root = "ks"; return req; }
            if (code == "GR") { req.Root = "gr"; return req; }

            // 科室：K科室ID 或 K科室ID C 分类ID
            if (code.StartsWith("K"))
            {
                string rest = code.Substring(1);
                int split = rest.IndexOf('C');
                req.Root = "ks";
                if (split < 0)
                {
                    req.DeptId = rest;
                }
                else
                {
                    req.DeptId = rest.Substring(0, split);
                    req.Cids = new List<string> { rest.Substring(split + 1) };
                }
                return req;
            }

            // 人员：P人员ID 或 P人员ID C 分类ID
            if (code.StartsWith("P"))
            {
                string rest = code.Substring(1);
                int split = rest.IndexOf('C');
                req.Root = "gr";
                if (split < 0)
                {
                    req.PersonId = rest;
                }
                else
                {
                    req.PersonId = rest.Substring(0, split);
                    req.Cids = new List<string> { rest.Substring(split + 1) };
                }
                return req;
            }

            error = "节点编码无法识别：" + code;
            return null;
        }

        /// <summary>含自身的节点数</summary>
        private static int CountSelf(StoredTreeNode n)        {
            int cnt = 1;
            foreach (StoredTreeNode c in n.Children) cnt += CountSelf(c);
            return cnt;
        }

        /// <summary>三个固定根的顺序：全院成套 / 科室成套 / 人员成套</summary>
        private static int RootOrder(string code)
        {
            if (code == "QY") return 0;
            if (code == "KS") return 1;
            if (code == "GR") return 2;
            return 9;
        }

        private static string S(object v)
        {
            if (v == null || v == DBNull.Value) return "";
            return Convert.ToString(v);
        }

        private static int ToInt(object v)
        {
            if (v == null || v == DBNull.Value) return 0;
            int i;
            return int.TryParse(Convert.ToString(v), out i) ? i : 0;
        }

        private static long ToLong(object v)
        {
            if (v == null || v == DBNull.Value) return 0;
            long l;
            return long.TryParse(Convert.ToString(v), out l) ? l : 0;
        }

        private static long? ToLongOrNull(object v)
        {
            if (v == null || v == DBNull.Value) return null;
            long l;
            return long.TryParse(Convert.ToString(v), out l) ? l : (long?)null;
        }
    }
}
