using System.Collections.Generic;

namespace NewCostHjy.Models
{
    /// <summary>
    /// 成套目录（类型=16）节点：直接读取 诊疗分类目录_202612111657 的 上级ID 层级
    /// 结构：01 全院成套（2层）/ 02 科室成套（3层）/ 03 人员成套（3层）
    /// </summary>
    public class Tree16Node
    {
        /// <summary>节点 ID</summary>
        public long Id { get; set; }
        /// <summary>编码（2 位根 / 5 位二层 / 8 位三层）</summary>
        public string Code { get; set; }
        /// <summary>名称</summary>
        public string Name { get; set; }
        /// <summary>简码</summary>
        public string SCode { get; set; }
        /// <summary>上级 ID，根节点为空</summary>
        public long? ParentId { get; set; }
        /// <summary>科室 ID（科室成套二层节点才有）</summary>
        public long? DeptId { get; set; }
        /// <summary>人员 ID（人员成套二层节点才有）</summary>
        public long? PersonId { get; set; }
        /// <summary>建档时间</summary>
        public string CreateTime { get; set; }
        /// <summary>层级，从 1 开始</summary>
        public int Level { get; set; }
        /// <summary>子节点</summary>
        public List<Tree16Node> Children { get; set; }
    }

    /// <summary>成套目录（类型=16）整体结果</summary>
    public class Tree16Result
    {
        /// <summary>类型=16 节点总数</summary>
        public int Total { get; set; }
        /// <summary>全院成套 二层分类数</summary>
        public int QyCount { get; set; }
        /// <summary>科室成套 二层科室数</summary>
        public int KsDept { get; set; }
        /// <summary>科室成套 三层分类数</summary>
        public int KsCat { get; set; }
        /// <summary>人员成套 二层人员数</summary>
        public int RyPerson { get; set; }
        /// <summary>人员成套 三层分类数</summary>
        public int RyCat { get; set; }
        /// <summary>类别=9 的明细总条数</summary>
        public int DetailTotal { get; set; }
        /// <summary>明细 分类ID 仍未指向类型=16 的条数</summary>
        public int Pending { get; set; }
        /// <summary>表里是否存在类型=16 的树</summary>
        public bool Materialized { get; set; }
        /// <summary>根节点集合（01 / 02 / 03）</summary>
        public List<Tree16Node> Roots { get; set; }
    }

    /// <summary>按节点取明细的请求</summary>
    public class Tree16DetailRequest
    {
        /// <summary>节点 ID（诊疗分类目录_202612111657.ID）</summary>
        public long NodeId { get; set; }
        /// <summary>页码，从 1 开始</summary>
        public int Page { get; set; } = 1;
        /// <summary>每页条数</summary>
        public int PageSize { get; set; } = 50;
    }

    /// <summary>成套明细行（类型=16 目录树下的明细）</summary>
    public class Tree16Row
    {
        /// <summary>项目 ID</summary>
        public string ProjectId { get; set; }
        /// <summary>项目编码</summary>
        public string Code { get; set; }
        /// <summary>项目名称</summary>
        public string Name { get; set; }
        /// <summary>分类名称</summary>
        public string CatName { get; set; }
        /// <summary>分类编码</summary>
        public string CatCode { get; set; }
        /// <summary>科室名称（科室成套明细才有）</summary>
        public string DeptName { get; set; }
        /// <summary>人员姓名（人员成套明细才有）</summary>
        public string PersonName { get; set; }
        /// <summary>适用科室（逗号拼串）</summary>
        public string ApplyDept { get; set; }
        /// <summary>明细当前指向的分类ID（类型=16 节点ID）</summary>
        public string CatId { get; set; }
    }
}
