using NewCostHjy.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;

namespace NewCostHjy.DAL
{
    /// <summary>
    /// 成套分类目录（全院 / 科室 / 人员）取数。
    /// 数据源为快照表：
    ///   诊疗项目目录_202612111657、诊疗分类目录_202612111657、诊疗适用科室_202612111657、
    ///   部门表_202612111657、人员表_202612111657
    /// 说明：SQL 内部列名统一用英文别名，避免中文别名在不同字符集/驱动下的差异。
    /// </summary>
    public class SetsCatalogDAL
    {
        #region 三段基础 SQL（全院 / 科室 / 人员）

        /// <summary>全院成套：无人员、且不挂任何适用科室</summary>
        private const string SqlQy = @"
select a.分类编码描述 as CAT_PATH_CODE,
       a.分类目录描述 as CAT_PATH_NAME,
       b.名称         as CAT_NAME,
       a.编码         as CODE,
       a.名称         as NAME,
       a.id           as PROJECT_ID,
       a.分类id       as CAT_ID
  from 诊疗项目目录_202612111657 a, 诊疗分类目录_202612111657 b
 where a.分类id = b.id
   and a.人员id is null
   and not exists (select 1 from 诊疗适用科室_202612111657 x where x.项目id = a.id)";

        /// <summary>科室成套：挂了适用科室的项目，一条项目一条科室</summary>
        private const string SqlKs = @"
select a.分类编码描述 as CAT_PATH_CODE,
       a.分类目录描述 as CAT_PATH_NAME,
       b.名称         as CAT_NAME,
       d.名称         as DEPT_NAME,
       a.编码         as CODE,
       a.名称         as NAME,
       (select listagg(f.名称, ',') within group (order by f.名称)
          from 诊疗适用科室_202612111657 s, 部门表_202612111657 f
         where s.科室id = f.id
           and s.项目id = a.id) as APPLY_DEPT,
       a.id           as PROJECT_ID,
       c.科室id       as DEPT_ID,
       a.分类id       as CAT_ID
  from 诊疗项目目录_202612111657 a, 诊疗分类目录_202612111657 b,
       诊疗适用科室_202612111657 c, 部门表_202612111657 d
 where a.分类id = b.id
   and a.id = c.项目id
   and d.id = c.科室id";

        /// <summary>人员成套：挂了人员的项目</summary>
        private const string SqlGr = @"
select a.分类编码描述 as CAT_PATH_CODE,
       a.分类目录描述 as CAT_PATH_NAME,
       b.名称         as CAT_NAME,
       c.姓名         as PERSON_NAME,
       a.编码         as CODE,
       a.名称         as NAME,
       a.id           as PROJECT_ID,
       a.人员id       as PERSON_ID,
       a.分类id       as CAT_ID
  from 诊疗项目目录_202612111657 a, 诊疗分类目录_202612111657 b, 人员表_202612111657 c
 where a.分类id = b.id
   and a.人员id = c.id";

        #endregion

        #region 树

        /// <summary>取三个根节点及下挂分组（全院：分类；科室：科室→分类；人员：姓名→分类）</summary>
        public SetsTreeResult GetTree()
        {
            OracleDataAccess da = new OracleDataAccess();
            SetsTreeResult result = new SetsTreeResult();
            result.Roots = new List<SetsTreeNode>();
            result.Totals = new SetsTreeTotal();

            // ---------- 全院成套 ----------
            DataTable dtQy = da.ExecuteDataTable(
                "select CAT_NAME, listagg(distinct CAT_ID, ',') within group (order by CAT_ID) as CIDS, count(*) as CNT"
                + " from (" + SqlQy + ") t group by CAT_NAME order by CAT_NAME", CommandType.Text);

            SetsTreeNode qyRoot = new SetsTreeNode
            {
                Id = "R1",
                Label = "全院成套",
                Kind = "qy",
                Cnt = 0,
                Children = new List<SetsTreeNode>()
            };
            foreach (DataRow r in dtQy.Rows)
            {
                int cnt = ToInt(r["CNT"]);
                qyRoot.Cnt += cnt;
                qyRoot.Children.Add(new SetsTreeNode
                {
                    Id = "Q1|" + S(r["CAT_NAME"]),
                    Label = S(r["CAT_NAME"]),
                    Kind = "qycat",
                    Cat = S(r["CAT_NAME"]),
                    Cnt = cnt,
                    Cids = SplitIds(S(r["CIDS"])),
                    Children = new List<SetsTreeNode>()
                });
            }
            result.Roots.Add(qyRoot);
            result.Totals.Qy = qyRoot.Cnt;

            // ---------- 科室成套 ----------
            DataTable dtKs = da.ExecuteDataTable(
                "select DEPT_ID, DEPT_NAME, CAT_NAME, listagg(distinct CAT_ID, ',') within group (order by CAT_ID) as CIDS, count(*) as CNT"
                + " from (" + SqlKs + ") t group by DEPT_ID, DEPT_NAME, CAT_NAME"
                + " order by DEPT_NAME, CAT_NAME", CommandType.Text);

            SetsTreeNode ksRoot = new SetsTreeNode
            {
                Id = "R2",
                Label = "科室成套",
                Kind = "ks",
                Cnt = 0,
                Children = new List<SetsTreeNode>()
            };
            Dictionary<string, SetsTreeNode> deptNodes = new Dictionary<string, SetsTreeNode>();
            foreach (DataRow r in dtKs.Rows)
            {
                string deptId = S(r["DEPT_ID"]);
                string deptName = S(r["DEPT_NAME"]);
                int cnt = ToInt(r["CNT"]);

                SetsTreeNode deptNode;
                if (!deptNodes.TryGetValue(deptId, out deptNode))
                {
                    deptNode = new SetsTreeNode
                    {
                        Id = "K" + deptId,
                        Label = deptName,
                        Kind = "ksdept",
                        DeptId = deptId,
                        Cnt = 0,
                        Children = new List<SetsTreeNode>()
                    };
                    deptNodes.Add(deptId, deptNode);
                    ksRoot.Children.Add(deptNode);
                }
                deptNode.Cnt += cnt;
                deptNode.Children.Add(new SetsTreeNode
                {
                    Id = "K" + deptId + "|" + S(r["CAT_NAME"]),
                    Label = S(r["CAT_NAME"]),
                    Kind = "kscat",
                    DeptId = deptId,
                    Cat = S(r["CAT_NAME"]),
                    Cnt = cnt,
                    Cids = SplitIds(S(r["CIDS"])),
                    Children = new List<SetsTreeNode>()
                });
                ksRoot.Cnt += cnt;
            }
            result.Roots.Add(ksRoot);
            result.Totals.Ks = ksRoot.Cnt;
            result.Totals.KsDept = deptNodes.Count;

            // ---------- 人员成套 ----------
            DataTable dtGr = da.ExecuteDataTable(
                "select PERSON_ID, PERSON_NAME, CAT_NAME, listagg(distinct CAT_ID, ',') within group (order by CAT_ID) as CIDS, count(*) as CNT"
                + " from (" + SqlGr + ") t group by PERSON_ID, PERSON_NAME, CAT_NAME"
                + " order by PERSON_NAME, CAT_NAME", CommandType.Text);

            SetsTreeNode grRoot = new SetsTreeNode
            {
                Id = "R3",
                Label = "人员成套",
                Kind = "gr",
                Cnt = 0,
                Children = new List<SetsTreeNode>()
            };
            Dictionary<string, SetsTreeNode> personNodes = new Dictionary<string, SetsTreeNode>();
            foreach (DataRow r in dtGr.Rows)
            {
                string perId = S(r["PERSON_ID"]);
                string perName = S(r["PERSON_NAME"]);
                int cnt = ToInt(r["CNT"]);

                SetsTreeNode perNode;
                if (!personNodes.TryGetValue(perId, out perNode))
                {
                    perNode = new SetsTreeNode
                    {
                        Id = "P" + perId,
                        Label = perName,
                        Kind = "grdept",
                        PersonId = perId,
                        Cnt = 0,
                        Children = new List<SetsTreeNode>()
                    };
                    personNodes.Add(perId, perNode);
                    grRoot.Children.Add(perNode);
                }
                perNode.Cnt += cnt;
                perNode.Children.Add(new SetsTreeNode
                {
                    Id = "P" + perId + "|" + S(r["CAT_NAME"]),
                    Label = S(r["CAT_NAME"]),
                    Kind = "grcat",
                    PersonId = perId,
                    Cat = S(r["CAT_NAME"]),
                    Cnt = cnt,
                    Cids = SplitIds(S(r["CIDS"])),
                    Children = new List<SetsTreeNode>()
                });
                grRoot.Cnt += cnt;
            }
            result.Roots.Add(grRoot);
            result.Totals.Gr = grRoot.Cnt;
            result.Totals.GrPerson = personNodes.Count;

            return result;
        }

        #endregion

        #region 明细

        /// <summary>按节点条件分页取明细</summary>
        public List<SetsCatalogRow> GetDetail(SetsDetailRequest req, out int total, out int projectCount, out int catCount)
        {
            total = 0;
            projectCount = 0;
            catCount = 0;
            if (req == null) return new List<SetsCatalogRow>();

            string root = (req.Root ?? "").Trim().ToLower();
            string baseSql;
            if (root == "ks") baseSql = SqlKs;
            else if (root == "gr") baseSql = SqlGr;
            else if (root == "qy") baseSql = SqlQy;
            else return new List<SetsCatalogRow>();

            OracleDataAccess da = new OracleDataAccess();

            // 过滤条件统一套在基础 SQL 外层，按英文别名过滤
            StringBuilder filter = new StringBuilder();
            filter.Append("select * from (").Append(baseSql).Append(") t where 1=1");

            if (root == "ks")
            {
                string deptId = DigitsOnly(req.DeptId);
                if (!string.IsNullOrEmpty(deptId))
                    filter.Append(" and DEPT_ID = '").Append(deptId).Append("'");
            }
            else if (root == "gr")
            {
                string personId = DigitsOnly(req.PersonId);
                if (!string.IsNullOrEmpty(personId))
                    filter.Append(" and PERSON_ID = '").Append(personId).Append("'");
            }

            string cidIn = InList(req.Cids);
            if (!string.IsNullOrEmpty(cidIn))
                filter.Append(" and CAT_ID in (").Append(cidIn).Append(")");

            string filteredSql = filter.ToString();

            // 总数、项目数、分类数
            DataTable dtCount = da.ExecuteDataTable(
                "select count(*) as CNT, count(distinct PROJECT_ID) as PNT, count(distinct CAT_ID) as KNT"
                + " from (" + filteredSql + ") c", CommandType.Text);
            if (dtCount.Rows.Count > 0)
            {
                total = ToInt(dtCount.Rows[0]["CNT"]);
                projectCount = ToInt(dtCount.Rows[0]["PNT"]);
                catCount = ToInt(dtCount.Rows[0]["KNT"]);
            }
            if (total == 0) return new List<SetsCatalogRow>();

            int page = req.Page < 1 ? 1 : req.Page;
            int size = req.PageSize;
            string orderBy = " order by CAT_NAME, CODE, PROJECT_ID";

            string sqlPage;
            if (size <= 0)
            {
                sqlPage = "select * from (" + filteredSql + orderBy + ") where rownum <= 50000";
            }
            else
            {
                if (size > 5000) size = 5000;
                int startRow = (page - 1) * size;
                int endRow = startRow + size;
                sqlPage = "select * from (select z.*, rownum as RN from (" + filteredSql + orderBy
                        + ") z where rownum <= " + endRow + ") where RN > " + startRow;
            }

            DataTable dt = da.ExecuteDataTable(sqlPage, CommandType.Text);
            List<SetsCatalogRow> rows = new List<SetsCatalogRow>(dt.Rows.Count);
            foreach (DataRow r in dt.Rows)
            {
                rows.Add(new SetsCatalogRow
                {
                    CatPathCode = S(r["CAT_PATH_CODE"]),
                    CatPathName = S(r["CAT_PATH_NAME"]),
                    CatName = S(r["CAT_NAME"]),
                    DeptName = HasCol(dt, "DEPT_NAME") ? S(r["DEPT_NAME"]) : "",
                    PersonName = HasCol(dt, "PERSON_NAME") ? S(r["PERSON_NAME"]) : "",
                    Code = S(r["CODE"]),
                    Name = S(r["NAME"]),
                    ApplyDept = HasCol(dt, "APPLY_DEPT") ? S(r["APPLY_DEPT"]) : "",
                    ProjectId = S(r["PROJECT_ID"]),
                    DeptId = HasCol(dt, "DEPT_ID") ? S(r["DEPT_ID"]) : "",
                    PersonId = HasCol(dt, "PERSON_ID") ? S(r["PERSON_ID"]) : "",
                    CatId = S(r["CAT_ID"])
                });
            }
            return rows;
        }

        #endregion

        #region 工具

        private static bool HasCol(DataTable dt, string name)
        {
            return dt.Columns.Contains(name);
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

        /// <summary>listagg 出来的逗号串转集合</summary>
        private static List<string> SplitIds(string s)
        {
            if (string.IsNullOrEmpty(s)) return new List<string>();
            return s.Split(new[] { ',' }, StringSplitOptions.RemoveEmptyEntries)
                    .Select(x => x.Trim())
                    .Where(x => x.Length > 0)
                    .ToList();
        }

        /// <summary>只保留数字，用于拼接 ID，避免 SQL 注入</summary>
        private static string DigitsOnly(string s)
        {
            if (string.IsNullOrEmpty(s)) return "";
            StringBuilder sb = new StringBuilder(s.Length);
            foreach (char c in s)
            {
                if (c >= '0' && c <= '9') sb.Append(c);
            }
            return sb.ToString();
        }

        /// <summary>分类ID 列表转 in 子句内容，非数字一律丢弃</summary>
        private static string InList(List<string> ids)
        {
            if (ids == null || ids.Count == 0) return "";
            List<string> safe = new List<string>();
            foreach (string raw in ids)
            {
                string d = DigitsOnly(raw);
                if (d.Length > 0 && !safe.Contains(d)) safe.Add(d);
                if (safe.Count >= 500) break;
            }
            return string.Join(",", safe);
        }

        #endregion
    }
}