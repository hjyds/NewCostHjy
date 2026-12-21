using System.Collections.Generic;

namespace NewCostHjy.Models
{
    /// <summary>
    /// 成套目录树节点（全院 / 科室 / 人员 三根）
    /// Kind 取值：qy 全院根、qycat 全院分类、ks 科室根、ksdept 科室、kscat 科室下分类、
    ///            gr 人员根、grdept 人员、grcat 人员下分类
    /// </summary>
    public class SetsTreeNode
    {
        /// <summary>节点唯一标识，前端按它定位节点</summary>
        public string Id { get; set; }
        /// <summary>显示名称</summary>
        public string Label { get; set; }
        /// <summary>节点类型</summary>
        public string Kind { get; set; }
        /// <summary>该节点下的明细条数</summary>
        public int Cnt { get; set; }
        /// <summary>科室ID（科室相关节点才有）</summary>
        public string DeptId { get; set; }
        /// <summary>人员ID（人员相关节点才有）</summary>
        public string PersonId { get; set; }
        /// <summary>分类名称（分类相关节点才有）</summary>
        public string Cat { get; set; }
        /// <summary>该分类名称对应的全部分类ID（同名分类可能对应多个ID）</summary>
        public List<string> Cids { get; set; }
        /// <summary>子节点</summary>
        public List<SetsTreeNode> Children { get; set; }
    }

    /// <summary>成套目录树 + 总量统计</summary>
    public class SetsTreeResult
    {
        public List<SetsTreeNode> Roots { get; set; }
        public SetsTreeTotal Totals { get; set; }
    }

    /// <summary>三个根节点的数据量统计</summary>
    public class SetsTreeTotal
    {
        /// <summary>全院成套明细条数</summary>
        public int Qy { get; set; }
        /// <summary>科室成套明细条数</summary>
        public int Ks { get; set; }
        /// <summary>科室成套涉及的科室数</summary>
        public int KsDept { get; set; }
        /// <summary>人员成套明细条数</summary>
        public int Gr { get; set; }
        /// <summary>人员成套涉及的人员数</summary>
        public int GrPerson { get; set; }
    }

    /// <summary>成套目录明细行（三种视图共用，不涉及的字段返回空串）</summary>
    public class SetsCatalogRow
    {
        /// <summary>分类编码描述</summary>
        public string CatPathCode { get; set; }
        /// <summary>分类目录描述</summary>
        public string CatPathName { get; set; }
        /// <summary>分类名称</summary>
        public string CatName { get; set; }
        /// <summary>科室名称</summary>
        public string DeptName { get; set; }
        /// <summary>人员姓名</summary>
        public string PersonName { get; set; }
        /// <summary>项目编码</summary>
        public string Code { get; set; }
        /// <summary>项目名称</summary>
        public string Name { get; set; }
        /// <summary>适用科室（逗号拼串）</summary>
        public string ApplyDept { get; set; }
        /// <summary>项目ID</summary>
        public string ProjectId { get; set; }
        /// <summary>科室ID</summary>
        public string DeptId { get; set; }
        /// <summary>人员ID</summary>
        public string PersonId { get; set; }
        /// <summary>分类ID</summary>
        public string CatId { get; set; }
    }

    /// <summary>明细查询请求</summary>
    public class SetsDetailRequest
    {
        /// <summary>根类型：qy 全院 / ks 科室 / gr 人员</summary>
        public string Root { get; set; }
        /// <summary>科室ID</summary>
        public string DeptId { get; set; }
        /// <summary>人员ID</summary>
        public string PersonId { get; set; }
        /// <summary>分类ID集合（同名分类多个ID）</summary>
        public List<string> Cids { get; set; }
        /// <summary>页码，从 1 开始</summary>
        public int Page { get; set; } = 1;
        /// <summary>每页条数，传 0 表示不分页（最多 50000 条）</summary>
        public int PageSize { get; set; } = 200;
    }
}