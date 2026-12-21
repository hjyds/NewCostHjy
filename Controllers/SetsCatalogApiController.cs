using Microsoft.AspNetCore.Mvc;
using NewCostHjy.DAL;
using NewCostHjy.Models;
using System;
using System.Collections.Generic;

namespace NewCostHjy.Controllers
{
    /// <summary>
    /// 成套分类目录（全院 / 科室 / 人员）接口，供 /SetsCatalog 页面使用
    /// </summary>
    [Route("api/[controller]/[action]")]
    [ApiController]
    public class SetsCatalogApiController : BaseController
    {
        /// <summary>
        /// 获取左侧树：全院成套、科室成套、人员成套 三个根节点及下挂分组
        /// </summary>
        [HttpGet]
        [HttpPost]
        public IActionResult GetTree()
        {
            try
            {
                SetsTreeResult data = new SetsCatalogDAL().GetTree();
                return Json(new
                {
                    Ok = true,
                    Roots = data.Roots,
                    Totals = data.Totals
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "取树失败：" + ex.Message });
            }
        }

        /// <summary>
        /// 获取固化树：直接按 诊疗分类目录_202612111657 的 上级ID 层级返回三根子树
        /// </summary>
        [HttpGet]
        [HttpPost]
        public IActionResult GetStoredTree()
        {
            try
            {
                StoredTreeResult data = new SetsCatalogTreeDAL().GetStoredTree();
                return Json(new
                {
                    Ok = true,
                    data.Total,
                    data.Added,
                    data.Origin,
                    data.Archived,
                    data.Active,
                    data.Other,
                    data.Materialized,
                    data.Roots
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "取固化树失败：" + ex.Message });
            }
        }

        /// <summary>
        /// 按固化树节点取明细（分类ID / 科室 / 人员 由节点编码自动解析）
        /// </summary>
        [HttpPost]
        public IActionResult GetStoredDetail([FromBody] StoredDetailRequest req)
        {
            if (req == null || req.NodeId == 0)
                return Json(new { Ok = false, Msg = "节点为空" });

            try
            {
                string error;
                SetsDetailRequest detailReq = new SetsCatalogTreeDAL()
                    .BuildDetailRequest(req.NodeId, req.Page, req.PageSize, out error);
                if (detailReq == null)
                    return Json(new { Ok = false, Msg = error });

                int total, projectCount, catCount;
                List<SetsCatalogRow> rows = new SetsCatalogDAL().GetDetail(detailReq, out total, out projectCount, out catCount);

                return Json(new
                {
                    Ok = true,
                    Total = total,
                    ProjectCount = projectCount,
                    CatCount = catCount,
                    Page = detailReq.Page,
                    PageSize = detailReq.PageSize,
                    Rows = rows
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "取明细失败：" + ex.Message });
            }
        }

        /// <summary>
        /// 获取成套目录（类型=16）三根子树：01 全院成套 / 02 科室成套 / 03 人员成套
        /// </summary>
        [HttpGet]
        [HttpPost]
        public IActionResult GetTree16()
        {
            try
            {
                Tree16Result data = new SetsCatalogTree16DAL().GetTree16();
                return Json(new
                {
                    Ok = true,
                    data.Total,
                    data.QyCount,
                    data.KsDept,
                    data.KsCat,
                    data.RyPerson,
                    data.RyCat,
                    data.DetailTotal,
                    data.Pending,
                    data.Materialized,
                    data.Roots
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "取成套目录树失败：" + ex.Message });
            }
        }

        /// <summary>
        /// 按成套目录（类型=16）节点取明细：该节点及其全部下级节点下的明细，分页返回
        /// </summary>
        [HttpPost]
        public IActionResult GetTree16Detail([FromBody] Tree16DetailRequest req)
        {
            if (req == null || req.NodeId == 0)
                return Json(new { Ok = false, Msg = "节点为空" });

            try
            {
                int page = req.Page < 1 ? 1 : req.Page;
                int pageSize = req.PageSize <= 0 ? 50 : req.PageSize;
                if (pageSize > 500) pageSize = 500;

                int total, projectCount, catCount;
                List<Tree16Row> rows = new SetsCatalogTree16DAL()
                    .GetDetail(req.NodeId, page, pageSize, out total, out projectCount, out catCount);

                return Json(new
                {
                    Ok = true,
                    Total = total,
                    ProjectCount = projectCount,
                    CatCount = catCount,
                    Page = page,
                    PageSize = pageSize,
                    Rows = rows
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "取明细失败：" + ex.Message });
            }
        }

        /// <summary>
        /// 按节点条件分页取明细
        /// </summary>
        /// <param name="req">Root=qy/ks/gr，配 DeptId、PersonId、Cids、Page、PageSize</param>
        [HttpPost]
        public IActionResult GetDetail([FromBody] SetsDetailRequest req)
        {
            if (req == null)
                return Json(new { Ok = false, Msg = "请求参数为空" });

            try
            {
                int total, projectCount, catCount;
                List<SetsCatalogRow> rows = new SetsCatalogDAL().GetDetail(req, out total, out projectCount, out catCount);
                return Json(new
                {
                    Ok = true,
                    Total = total,
                    ProjectCount = projectCount,
                    CatCount = catCount,
                    Page = req.Page < 1 ? 1 : req.Page,
                    PageSize = req.PageSize,
                    Rows = rows
                });
            }
            catch (Exception ex)
            {
                return Json(new { Ok = false, Msg = "查询失败：" + ex.Message });
            }
        }
    }
}