using Microsoft.AspNetCore.Mvc;

namespace NewCostHjy.Controllers.WebPage
{
    /// <summary>成套目录页面（全院 / 科室 / 人员），数据由 api/SetsCatalogApi 提供</summary>
    public class SetsCatalogController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        /// <summary>固化树浏览页：数据来自 诊疗分类目录_202612111657 的 上级ID 层级</summary>
        public IActionResult StoredTree()
        {
            return View();
        }

        /// <summary>成套目录（类型=16）浏览页：左侧三层目录，右侧节点属性与明细</summary>
        public IActionResult Tree16()
        {
            return View();
        }
    }
}