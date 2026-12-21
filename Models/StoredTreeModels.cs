using System.Collections.Generic;

namespace NewCostHjy.Models
{
    /// <summary>
    /// 固化后的分类树节点（直接读取 诊疗分类目录_202612111657 的 上级ID 层级关系）
    /// </summary>
    public class StoredTreeNode
    {
        /// <summary>节点 ID</summary>
        public long Id { get; set; }
        /// <summary>编码</summary>
        public string Code { get; set; }
        /// <summary>名称</summary>
        public string Name { get; set; }
        /// <summary>简码</summary>
        public string SName { get; set; }
        /// <summary>上级 ID，根节点为空</summary>
        public long? ParentId { get; set; }
        /// <summary>类型</summary>
        public string PType { get; set; }
        /// <summary>建档时间</summary>
        public string CreateTime { get; set; }
        /// <summary>站点</summary>
        public string Site { get; set; }
        /// <summary>备份的上级 ID（原值）</summary>
        public long? ParentIdBak { get; set; }
        /// <summary>备份的名称（原值）</summary>
        public string NameBak { get; set; }
        /// <summary>是否本次新增</summary>
        public bool IsNew { get; set; }
        /// <summary>子节点</summary>
        public List<StoredTreeNode> Children { get; set; }
    }

    /// <summary>固化树整体结果</summary>
    public class StoredTreeResult
    {
        /// <summary>全部行数</summary>
        public int Total { get; set; }
        /// <summary>本次新增行数</summary>
        public int Added { get; set; }
        /// <summary>原有行数</summary>
        public int Origin { get; set; }
        /// <summary>已撤档行数（不参与展示）</summary>
        public int Archived { get; set; }
        /// <summary>参与展示的有效行数</summary>
        public int Active { get; set; }
        /// <summary>游离节点数（不属于三个固化根的有效行数）</summary>
        public int Other { get; set; }
        /// <summary>是否已固化（表里存在 QY/KS/GR 三个根）</summary>
        public bool Materialized { get; set; }
        /// <summary>根节点集合</summary>
        public List<StoredTreeNode> Roots { get; set; }
    }

    /// <summary>固化树节点取明细的请求</summary>
    public class StoredDetailRequest
    {
        /// <summary>树节点在 诊疗分类目录_202612111657 里的 ID</summary>
        public long NodeId { get; set; }
        /// <summary>页码，从 1 开始</summary>
        public int Page { get; set; } = 1;
        /// <summary>每页条数</summary>
        public int PageSize { get; set; } = 50;
    }
}
