using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Newtonsoft.Json.Linq;

namespace NewCostHjy.App_Start {
    /// <summary>
    /// 统一返回格式过滤器：把接口返回值包装成 { Code, Success, Msg, Data }
    /// </summary>
    public class ActionFilter : ActionFilterAttribute {
        /// <summary>
        /// 改动1 保持原格式、不做包装的完整路径（忽略大小写，无需再 ToUpper）
        /// </summary>
        private static readonly HashSet<string> RawRequestPaths = new HashSet<string>(StringComparer.OrdinalIgnoreCase) {
            "/LOGIN/GETTOKENTOZLHIS",
            "/AIOINTERFACE/USERAUTH",
            "/MRHOMEMANAGEMENT/GETPAGERECODEINFO",
            "/REPORT/GETPATIENTREPORTLIST",
            "/API/USER/TOKEN",
            "/REPORT/ISCANWRITE",
            "/REPORT/WRITEIDENTIFY",
            "/API/INTERFACEPROCESS/GETSTATICRULE",
            "/API/THIRDINTERFACE/INTFCSAVEREQUESTOTHERS",
            "/API/THIRDINTERFACE/STDDSERVICE_SYNC",
            "/STDDSERVICE-SYNC",
            "/API/BASEAPI/GETCHECKDATA",
            "/API/BASEAPI/GETCHECKDATABYOUT",
            "/API/BASEAPI/HISRULECHECKAPI"
        };

        /// <summary>
        /// 改动1 路径中包含这些片段即保持原格式（忽略大小写）
        /// </summary>
        private static readonly string[] RawPathSegments = {
            "/bh/",
            "/MedOperatoin/",
            "/MrHomeManagement/",
            "API/BASEAPI/GETTHIRDP",
            "API/THIRDINTERFACE/",
            "DRUGCORRECT/",
            "INFORMEDCONSENT/",
            "/API/ZLHISINTERFACE/CHECKNEWBILL",
            "/API/INTERFACEPROCESS/",
            "GETREMOTECONSULTATIONMANAGEURL"
        };

        /// <summary>
        /// 数据返回前统一返回格式
        /// </summary>
        /// <param name="context"></param>
        public override void OnResultExecuting(ResultExecutingContext context) {
            base.OnResultExecuting(context);

            string path = context.HttpContext.Request.Path.Value ?? string.Empty;

            // 改动2 豁免判断统一前置，单一出口，替代原来分散在三处的 return
            if (NeedRawResponse(path)) {
                return;
            }

            // 改动3 模式匹配替代 is + as 的重复转换
            if (context.Result is JsonResult jsonResult) {
                context.Result = WrapJsonResult(jsonResult);
                return;
            }

            if (context.Result is ObjectResult objectResult) {
                context.Result = Success(objectResult.Value);
                return;
            }

            if (context.Result is EmptyResult) {
                context.Result = Fail(404, "未找到资源");
            }

            // ContentResult / FileResult / RedirectResult 等：原样返回
        }

        /// <summary>
        /// JsonResult 的包装规则（null / 401 / 正常）
        /// </summary>
        private static IActionResult WrapJsonResult(JsonResult jsonResult) {
            if (jsonResult.Value == null) {
                return Fail(404, "无效返回值");
            }

            if (jsonResult.StatusCode == StatusCodes.Status401Unauthorized) {
                // 改动4 用 JObject 直接取字段，去掉 Serialize + Deserialize 的 dynamic 往返
                var retValue = JObject.FromObject(jsonResult.Value);
                string msg = retValue.Value<string>("Msg");
                if (retValue["Success"] != null && msg != null) {
                    return new ObjectResult(new { Code = 401, Success = false, Msg = "访问需要身份验证" + msg, Data = jsonResult.Value });
                }
                return jsonResult;   // 401 但取不到 Msg：原样返回（与原逻辑一致）
            }

            return Success(jsonResult.Value);
        }

        /// <summary>
        /// 是否需要保持原始返回格式
        /// </summary>
        private static bool NeedRawResponse(string path) {
            if (RawRequestPaths.Contains(path)) {
                return true;
            }

            for (int i = 0; i < RawPathSegments.Length; i++) {
                if (path.IndexOf(RawPathSegments[i], StringComparison.OrdinalIgnoreCase) >= 0) {
                    return true;
                }
            }

            return false;
        }

        /// <summary>
        /// 统一的成功返回体
        /// </summary>
        private static ObjectResult Success(object data) {
            return new ObjectResult(new { Code = 200, Success = true, Msg = "", Data = data });
        }

        /// <summary>
        /// 统一的失败返回体
        /// </summary>
        private static ObjectResult Fail(int code, string msg) {
            return new ObjectResult(new { Code = code, Msg = msg, Success = false });
        }
    }
}
