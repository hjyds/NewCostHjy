using NewCostHjy.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;

namespace NewCostHjy.DAL
{
    /// <summary>
    /// 成套目录（类型=16）取数。
    /// 说明：
    ///   1. 树形完全按 诊疗分类目录_202612111657 的 上级ID 读取，只取 类型=16：
    ///      01 全院成套（2层：根 → 分类）
    ///      02 科室成套（3层：根 → 科室 → 分类）
    ///      03 人员成套（3层：根 → 人员 → 分类）
    ///   2. 明细：诊疗项目目录_202612111657 中 类别='9'，其 分类ID 已由
    ///      Zl_诊疗分类目录_目录树重整_v1 回填为类型=16 的节点 ID；
    ///      点任意节点时，取该节点及其全部下级节点下的明细（CONNECT BY 展开）。
    ///   3. 科室成套二层节点带 科室ID，人员成套二层节点带 人员ID。
    /// </summary>
    public class SetsCatalogTree16DAL
    {
        /// <summary>类型=16 的全部节点</summary>
        private const string SqlNodes = @"
select ID               as ID,
       nvl(编码, '')    as CODE,
       nvl(名称, '')    as NAME,
       nvl(简码, '')    as SNAME,
       上级ID           as PARENT_ID,
       科室ID           as DEPT_ID,
       人员ID           as PERSON_ID,
       nvl(to_char(建档时间, 'yyyy-mm-dd hh24:mi:ss'), '') as CREATE_TIME
  from 诊疗分类目录_202612111657
 where 类型 = 16
 order by 编码";

        /// <summary>明细总量 / 待回填量</summary>
        private const string SqlDetailStat = @"
select count(*) as CNT,
       sum(case when exists (select 1 from 诊疗分类目录_202612111657 n
                              where n.ID = a.分类ID and n.类型 = 16)
                then 0 else 1 end) as PENDING
  from 诊疗项目目录_202612111657 a
 where a.类别 = '9'";

        /// <summary>取类型=16 目录树</summary>
        public Tree16Result GetTree16()
        {
            OracleDataAccess da = new OracleDataAccess();
            Tree16Result result = new Tree16Result();
            result.Roots = new List<Tree16Node>();

            DataTable dtStat = da.ExecuteDataTable(SqlDetailStat, CommandType.Text);
            if (dtStat.Rows.Count > 0)
            {
                result.DetailTotal = ToInt(dtStat.Rows[0]["CNT"]);
                result.Pending = ToInt(dtStat.Rows[0]["PENDING"]);
            }

            DataTable dt = da.ExecuteDataTable(SqlNodes, CommandType.Text);
            result.Total = dt.Rows.Count;

            Dictionary<long, Tree16Node> dict = new Dictionary<long, Tree16Node>();
            List<Tree16Node> all = new List<Tree16Node>(dt.Rows.Count);

            foreach (DataRow r in dt.Rows)
            {
                Tree16Node n = new Tree16Node
                {
                    Id = ToLong(r["ID"]),
                    Code = S(r["CODE"]),
                    Name = S(r["NAME"]),
                    SCode = S(r["SNAME"]),
                    ParentId = ToLongOrNull(r["PARENT_ID"]),
                    DeptId = ToLongOrNull(r["DEPT_ID"]),
                    PersonId = ToLongOrNull(r["PERSON_ID"]),
                    CreateTime = S(r["CREATE_TIME"]),
                    Level = 1,
                    Children = new List<Tree16Node>()
                };
                dict[n.Id] = n;
                all.Add(n);
            }

            foreach (Tree16Node n in all)
            {
                Tree16Node parent;
                if (n.ParentId.HasValue && dict.TryGetValue(n.ParentId.Value, out parent))
                    parent.Children.Add(n);
                else
                    result.Roots.Add(n);
            }

            result.Materialized = result.Roots.Count > 0;

            // 三层节点按编码排序（编码里带父级序号，排出来就是树的顺序）
            foreach (Tree16Node n in all) n.Children = n.Children.OrderBy(x => x.Code).ToList();
            result.Roots = result.Roots.OrderBy(x => x.Code).ToList();

            // 层级与各层节点数
            foreach (Tree16Node root in result.Roots)
            {
                FillLevel(root, 1);

                if (root.Code == "01")
                {
                    result.QyCount = root.Children.Count;
                }
                else if (root.Code == "02")
                {
                    result.KsDept = root.Children.Count;
                    result.KsCat = root.Children.Sum(x => x.Children.Count);
                }
                else if (root.Code == "03")
                {
                    result.RyPerson = root.Children.Count;
                    result.RyCat = root.Children.Sum(x => x.Children.Count);
                }
            }

            return result;
        }

        /// <summary>
        /// 按节点分页取明细：节点本身及其所有下级节点下的明细。
        /// </summary>
        public List<Tree16Row> GetDetail(long nodeId, int page, int pageSize, out int total, out int projectCount, out int catCount)
        {
            total = 0;
            projectCount = 0;
            catCount = 0;

            OracleDataAccess da = new OracleDataAccess();

            string where = @"
  from 诊疗项目目录_202612111657 a
  join (select n.ID,
               n.编码,
               n.名称,
               nvl(n.科室ID, pp.科室ID) as KS_ID,
               nvl(n.人员ID, pp.人员ID) as RY_ID
          from 诊疗分类目录_202612111657 n
          left join 诊疗分类目录_202612111657 pp on pp.ID = n.上级ID
         where n.类型 = 16) n on n.ID = a.分类ID
  left join 部门表_202612111657 d on d.ID = n.KS_ID
  left join 人员表_202612111657 p on p.ID = n.RY_ID
 where a.类别 = '9'
   and a.分类ID in (select ID
                      from 诊疗分类目录_202612111657
                     start with ID = " + nodeId + @"
                   connect by prior ID = 上级ID)";

            DataTable dtCnt = da.ExecuteDataTable("select count(*) as CNT, count(distinct a.ID) as PCNT, "
                + "count(distinct a.分类ID) as CCNT " + where, CommandType.Text);
            if (dtCnt.Rows.Count > 0)
            {
                total = ToInt(dtCnt.Rows[0]["CNT"]);
                projectCount = ToInt(dtCnt.Rows[0]["PCNT"]);
                catCount = ToInt(dtCnt.Rows[0]["CCNT"]);
            }

            if (total == 0) return new List<Tree16Row>();

            int pages = (int)Math.Ceiling(total / (double)pageSize);
            if (page > pages) page = pages;

            string sql = @"
select * from (
  select t.*, rownum as RN from (
    select a.ID           as PROJ_ID,
           nvl(a.编码, '') as PROJ_CODE,
           nvl(a.名称, '') as PROJ_NAME,
           nvl(n.名称, '') as CAT_NAME,
           nvl(n.编码, '') as CAT_CODE,
           nvl(d.名称, '') as DEPT_NAME,
           nvl(p.姓名, '') as PERSON_NAME,
           nvl((select listagg(dd.名称, ',') within group (order by dd.名称)
                  from 诊疗适用科室_202612111657 k
                  join 部门表_202612111657 dd on dd.ID = k.科室ID
                 where k.项目ID = a.ID), '') as APPLY_DEPT,
           to_char(a.分类ID) as CAT_ID
      " + where + @"
     order by n.编码, a.编码
  ) t
  where rownum <= " + (page * pageSize) + @"
) where RN > " + ((page - 1) * pageSize);

            DataTable dt = da.ExecuteDataTable(sql, CommandType.Text);
            List<Tree16Row> rows = new List<Tree16Row>(dt.Rows.Count);

            foreach (DataRow r in dt.Rows)
            {
                rows.Add(new Tree16Row
                {
                    ProjectId = S(r["PROJ_ID"]),
                    Code = S(r["PROJ_CODE"]),
                    Name = S(r["PROJ_NAME"]),
                    CatName = S(r["CAT_NAME"]),
                    CatCode = S(r["CAT_CODE"]),
                    DeptName = S(r["DEPT_NAME"]),
                    PersonName = S(r["PERSON_NAME"]),
                    ApplyDept = S(r["APPLY_DEPT"]),
                    CatId = S(r["CAT_ID"])
                });
            }

            return rows;
        }

        /// <summary>递归设置层级</summary>
        private static void FillLevel(Tree16Node n, int level)
        {
            n.Level = level;
            foreach (Tree16Node c in n.Children) FillLevel(c, level + 1);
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
