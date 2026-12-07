
/**在当前脚本中需要遵循以下调用规范
 *
 * 关于对象的访问说明：
 *     1.脚本中可使用page对象进行页面元素访问；
 *     2.脚本中使用“ _组件名称 ” 前缀可直接操作指定组件的属性或方法，如 _列表1.Name;
 *     3.如需要根据视图的展现名称访问组件，可使用page.pageContent.GetComponents方法查询组件；
 *     4.page.pageContent.ComponentList包含了界面组件的所有实例对象
 * 关于事件的说明：
 *     1.page提供了onComponentLoaded事件和onLoaded事件供自定义扩展使用；
 *     2.page.onComponentLoaded 在页面内所有组件完成初始化后触发
 *     3.page.onLoaded 在所有组件加载和页面内容载入完成后触发
 *
 */

window._界面控件 = {
    _参数: {
        _诊疗项目id: null,
        _分类id: null,
        _编辑状态: null,
        _项目数据: null
    },
    _编码选项: null,
    _分类说明: null,
    _诊疗类别: null,
    _操作类型: null,
    _操作类型标签: null,
    _检查部位加载: ""
};

function fun控件对象映射() {
    _界面控件._编码选项 = GetSimpleNodeVal("", "c506961a-4b99-42c7-9f9d-ca37bd7e74d3", "c8214828-726b-48b9-8a13-b8dc274cd205", "", 1);
    _界面控件._编码选项 = _界面控件._编码选项[0];
    _界面控件._编码选项[mapGuid._中医治疗执行分类] = '0|0-中医普通,1|1-指定用法';
    _界面控件._操作类型 = $("#" + mapGuid._操作类型);
    _界面控件._诊疗类别 = $("#" + mapGuid._诊疗类别);
    _界面控件._操作类型标签 = $("[data-owner-id='" + mapGuid._操作类型 + "'] .record-label")
    _界面控件._分类说明 = $("#" + mapGuid._分类说明);
    _界面控件._执行频率 = $("#" + mapGuid._执行频率);
    _界面控件._计算方式 = $("#" + mapGuid._计算方式);
    _界面控件._计算单位 = $("#" + mapGuid._计算单位);
    _界面控件._服务对象 = $("#" + mapGuid._服务对象);
    _界面控件._执行科室性质 = $("#" + mapGuid._执行科室性质);
    _界面控件._录入限量 = $("#" + mapGuid._录入限量);
    _界面控件._录入限量应用于 = $("#" + mapGuid._录入限量应用于);
    _界面控件._项目分类 = $("#" + mapGuid._项目分类);
    _界面控件._检验标本 = $("#" + mapGuid._检验标本);
    _界面控件._诊疗频率 = $("#" + mapGuid._诊疗频率);//弃用但是可能其它三方程序有可能会用
    _界面控件._执行分类 = $("#" + mapGuid._执行分类);
    _界面控件._名称 = $("#" + mapGuid._名称);
    _界面控件._编码 = $("#" + mapGuid._编码);
    _界面控件._简码 = $("#" + mapGuid._简码);
    _界面控件._简码五笔 = $("#" + mapGuid._简码五笔);
    _界面控件._别名 = $("#" + mapGuid._别名);
    _界面控件._别名简码 = $("#" + mapGuid._别名简码);
    _界面控件._别名简码五笔 = $("#" + mapGuid._别名简码五笔);
    _界面控件._适用性别 = $("#" + mapGuid._适用性别);
    _界面控件._站点 = $("#" + mapGuid._站点);
    _界面控件._参考项目 = $("#" + mapGuid._参考项目);
    _界面控件._使用科室 = $("#" + mapGuid._使用科室);
    _界面控件._启用时间 = $("#" + mapGuid._启用时间);
    _界面控件._检验标本 = $("#" + mapGuid._检验标本);
    _界面控件._指标互认 = $("#" + mapGuid._指标互认);
    _界面控件._英文缩写 = $("#" + mapGuid._英文缩写);
    _界面控件._执行安排 = $("#" + mapGuid._执行安排);
    _界面控件._单独应用 = $("#" + mapGuid._单独应用);
    _界面控件._计算规则 = $("#" + mapGuid._计算规则);
    _界面控件._手术标准编码 = $("#" + mapGuid._手术标准编码);
    _界面控件._按规则计费 = $("#" + mapGuid._按规则计费);
    _界面控件._床旁术中 = $("#" + mapGuid._床旁术中);
    _界面控件._号别名称 = $("#" + mapGuid._号别名称);
    _界面控件._给药大类 = $("#" + mapGuid._给药大类);
    _界面控件._手术项目标准编码 = $("#" + mapGuid._手术项目标准编码);
    _界面控件._输血检验对照 = $("#" + mapGuid._输血检验对照);

    _界面控件._其它分类说明 = $("#" + mapGuid._其它分类说明);
    _界面控件._其它毫升 = $("#" + mapGuid._其它毫升);
    _界面控件._其它尿量 = $("#" + mapGuid._其它尿量);
    _界面控件._其它脱敏 = $("#" + mapGuid._其它脱敏);
    _界面控件._其它源液 = $("#" + mapGuid._其它源液);
    _界面控件._其它量表学科 = $("#" + mapGuid._其它量表学科);
    _界面控件._其它管码 = $("#" + mapGuid._其它管码);
    _界面控件._其它出院日期 = $("#" + mapGuid._其它出院日期);
    _界面控件._计算系数 = $("#" + mapGuid._计算系数);
    _界面控件._评估方式 = $("#" + mapGuid._评估方式);
    _界面控件._输液类型 = $("#" + mapGuid._输液类型);
    _界面控件._医共体适用范围 = $("#" + mapGuid._医共体适用范围);

    _界面控件._适用性别.val(0);
    _界面控件._诊疗类别.val("C");//默认检验   
    fun诊疗类别切换("C");
    fun修改项目数据加载();

    _界面控件._项目分类.val(_界面控件._参数._分类id);
    if (1 == _界面控件._参数._编辑状态 || 3 == _界面控件._参数._编辑状态) {
        let tempVal = GetSimpleNodeVal(_界面控件._参数._分类id,
            "d9a8b34b-445f-47e5-89f9-90663a49d92f",
            "f2ea9379-af8c-4f91-85a7-ca48bdc0a4ca",
            "7b32f2e2-fc3a-4d57-9823-4e893d7d9437",
            "0f6baa1f-2e02-431d-a474-964a57f5b4c3");
        $("#" + mapGuid._编码).val(IncStr(tempVal));//编码 
        if (3 == _界面控件._参数._编辑状态) {
            $("#" + mapGuid._名称).val("");
            $("#" + mapGuid._简码).val("");
            $("#" + mapGuid._简码五笔).val("");
            $("#" + mapGuid._别名).val("");
            $("#" + mapGuid._别名简码).val("");
            $("#" + mapGuid._别名简码五笔).val("");
        }
    }
}

const mapGuid = {
    _其它分类说明: "bde17ccf-199f-4f29-858e-eab74ddedc3e",
    _其它毫升: "0b45eb53-1a67-4d88-80e6-a81e56852c86",
    _其它尿量: "8596d18e-0a07-47ce-b25e-c3f88d5a5afb",
    _其它脱敏: "8c4187c4-185a-4f51-8df2-7acde08aef26",
    _其它源液: "f42be17e-0b17-462f-af22-0680464a615a",
    _其它量表学科: "cae106a0-d552-44fd-b9b6-f872f2420c14",
    _其它管码: "701a4da1-c20a-4d98-93f1-40ef745b9335",
    _其它出院日期: "769b9617-63a3-498a-a354-2ee17b7ebe91",
    _计算系数: "c5df1613-266b-4cd3-8abc-f2f42e295472",
    _评估方式: "ac027ca7-60a9-4ced-8ba5-f4f856aefa67",
    _输液类型: "0caf7c4c-3efb-4526-88de-5f9d3536347a",

    //---表格列
    _皮试文字: "3d0171bd-4fd7-4b64-80cb-f43a33a09527",
    _皮试标注: "a188691a-60d2-484c-a9bd-e30bc6d5bfaf",
    _皮试过敏: "0c9fa8c0-4d8c-4822-9fb1-bfedd827331a",
    _频率选择: "c154a78c-5722-4696-90c0-66097ba1c696",
    _频率编码: "25cbc712-008a-4c4e-a4dd-563bd2d165af",

    _手术项目标准编码: "071cf29f-506f-409d-9ae3-79d537a63ed4",
    _输血检验对照: "d0ca14e4-bfeb-4e08-8dde-d9cdf897db3d",
    _号别名称: "1721357e-cfb3-46f8-bd35-3d93240feb4f", _给药大类: "1721357e-cfb3-46f8-bd35-3d93240feb4f",// 复用 给药大类
    _手术标准编码: "89cf63ac-5288-4f30-a267-87e0349cb9fc",
    _按规则计费: "d7af641d-5fa2-413a-994c-a4ed616609e8",
    _床旁术中: "21f87ebe-af8c-483c-9587-bfd0be12b24a",
    _计算规则: "a2c78150-b747-4c0e-b382-cdff0ef5498b",
    _名称: "0a42e1c7-07b6-4b18-ae76-60fedbb4b1e8",
    _编码: "2c638d4a-e078-47cb-bfee-4b764f7b3c9f",
    _简码: "2421d2d6-e87c-4f0d-8a30-baffdd6ad799",
    _简码五笔: "d2ef7bf5-a070-4719-bf94-50177ce9a89a",
    _别名: "5e17e549-558f-4078-9108-40b006ccd0ec",
    _别名简码: "796b73ef-3b86-4b67-a556-e74b0fc56038",
    _别名简码五笔: "75aa43e4-59bd-4b5b-aca9-cd16a6941051",
    _适用性别: "b72fddc9-1c15-4508-8308-8377fada9aed",
    _站点: "5db43104-d881-468d-b5f9-2cc49579622b",
    _参考项目: "9cb058be-aa95-4a08-8bdd-cd3cd2c1bd2d",
    _使用科室: "3f220b4b-6124-470f-bae6-ea099417d916",
    _定向执行科室: "1737e69e-e661-47af-a510-7a3132427e98",
    _住院执行科室: "afc02460-afe5-4a8d-ab93-425c3b849370",
    _门诊执行科室: "e72ea1e2-775a-4c68-9f12-aeba6ceb6903",
    _启用时间: "4a9194cb-3fd4-4014-8229-300566a6ff02",
    _诊疗频率: "a3dc8991-6bff-4e0c-8e6b-3a650d995208", _执行分类: "a3dc8991-6bff-4e0c-8e6b-3a650d995208",// 执行分类 和 频率编码 复用
    _检验标本: "e8922a7f-2b0a-448f-96cc-59cb72b8c5fc",
    _项目分类: "1262bf6d-ba20-43ae-8177-2bcf4e81f493",
    _录入限量: "1e507659-dc89-477f-83c4-741b5a7cdfef",
    _录入限量应用于: "e5aad92c-1d11-4dce-9873-d300125fc28f",
    _执行科室性质: "0adfc2b1-32ea-4db4-89a9-712e0c72a08b",//_执行科室性质
    _服务对象: "d3b1eab4-1932-4001-bb7e-832197c158b9",//服务对象
    _计算单位: "acbdda8e-4486-420d-a5cf-8adfd85265d4",//计算单位
    _执行频率: "6b83fe8f-8d9c-435e-9b5e-ff0ba6e24eb4",//执行频率
    _计算方式: "3fb77845-6f7b-46dc-b3b5-c49bfd72f399",//计算方式
    _诊疗类别: "19ee0d31-e1a6-444d-afd6-2e86cad96092",//诊疗类别
    _操作类型: "c8b2f6a5-a05d-4c0e-9d00-29a4a43edd70",//操作类型
    _分类说明: "bde17ccf-199f-4f29-858e-eab74ddedc3e",//分类说明
    _检验标本: "e8922a7f-2b0a-448f-96cc-59cb72b8c5fc",
    _指标互认: "d0949832-8924-42e4-83cd-45914c7cd7c2",
    _英文缩写: "02c6af90-6c19-40bf-941e-057cc7dc435d",
    _执行安排: "86f80c6d-5383-4b4b-8d0a-4ab6b767e19f",
    _单独应用: "54e90833-ab1d-4975-9b23-04326dc1c88e",
    _标本部位: "963031a0-d203-43a1-bc0d-97d0c30afbd6",
    _医共体适用范围: "01a05c35-6af5-7864-a3b4-e273af75dfb6",

    _页卡: "a1ae4553-3636-4255-a371-711b196832c1",
    _t项目属性: 0, _t执行科室: 1, _t检查部位: 2, _t皮试结果: 3, _t频率设置: 4, _t项目组合: 5, _t附加属性: 6, _t经络穴位: 7,
    _手术操作类型: "2ff9ab26-b488-452d-a0b1-4988b1613758",
    _治疗操作类型: "5629f974-765a-44fa-b26d-cfe799cc4fb8",
    _其他操作类型: "398278f4-361d-4151-a746-bfbb81e6d78c",
    _量表评估方式: "ad96096b-2794-4df1-88c8-62fa9a67bfd0",
    _执行频率三: "41d59f55-9ff7-49e3-ab9b-27223e5bdf0c",
    _计算规则选项: "81ee1eb8-5c9c-4a3e-92ca-2d2708a9fe76",
    _麻醉操作类型: "b72993c8-a43c-4cb6-8f8a-a96068c3b8fe",
    _煎法计算方式: "8f65e85a-2802-4b01-a71d-fe334809f6c1",
    _检查操作类型: "ffc0cb9f-16f6-4d73-a548-6128bb147f71",
    _执行频率二: "600911a5-fd08-4b58-9042-dc780c56f10e",
    _输液类型选项: "4a50c7d5-0578-401e-9663-a6afd319d3d8",
    _煎法执行分类: "94029567-b1a9-478f-9ff5-0dad498c5644",
    _检验操作类型: "4f1b2382-ca2e-4bd6-a6ec-02955c362e57",
    _计算方式选项: "c7236b25-e205-4a22-add5-611e6c0e728d",
    _给药执行分类: "5364509e-29ad-4c65-bea7-d36b0c3edbbd",
    _服法执行分类: "9a0436be-6542-4185-8b6d-805691745c25",
    _护理操作类型: "a9760bad-1d10-4ede-a1e9-7c5cbe5a6642",
    _执行频率一: "cbc9fc2a-e2f0-4c60-b3fa-86c46cdb9897",
    _执行科室性质选项: "ae0d5b81-cdc9-48af-bdd9-b9cc309c6ed3",
    _病理类别选项: "8edef8d7-5748-4aa1-a287-608eda941dc0",
    _诊疗频率选项: "ad532426-9c04-4f99-b354-9513a35c3dba",
    _给药大类选项: "6f1d77b6-a562-4a6e-874b-045f41dfba3d",
    _中医类型选项: "01a083a1-5a02-7a73-b2c1-fc9f0bd64fda",
    _中医治疗执行分类: "f1674052-c9a1-4d2f-a351-9704f8a9aeb7",
    _输血途径执行分类: "7ecd2e1b-d7af-4f6f-9b62-0c70be7ce8f2",
    _采血管选项: "e3a95f51-bcad-4426-95d3-7336c45179e9",
    _量表学科选项: "ce0efebc-02f1-4132-88d7-b8b884c313b2",

    _视图区域: {
        _指定开单执行科室: "com_i8wtppmisw",
        _检验相关: "com_7rndcmrftzv",
        _检查相关: "com_0957jpk314wc",
        _手术相关: "com_uz4wkcfgj9",
        _皮试标注: "com_i3l3u0fd60e",
        _可选频率: "com_hn2gant7sd",
        _其它相关: "com_bzd3rlwp77b"
    },
    _数据: {
        d执行标记: "c6315708-1b68-4768-9de4-44c16a417a04",
        d执行分类: "070a8189-3640-42a9-885c-014d4d5cc4b0"
    }
}

function fun修改项目数据加载() {
    if (2 == _界面控件._参数._编辑状态 || 3 == _界面控件._参数._编辑状态) {
        _界面控件._参数._项目数据 = GetSimpleNodeVal(_界面控件._参数._诊疗项目id, "c1f32ce8-42f1-4519-a6f6-95332ea75516", "8d3a7de9-100a-4dc5-a7a0-b3a9680baf31", "1679487d-8564-45cc-a221-6f2461e19719", 1);
        _界面控件._参数._项目数据 = _界面控件._参数._项目数据[0];

        //手术类型的执行频率强制修改为一次性
        if (_界面控件._参数._项目数据["19ee0d31-e1a6-444d-afd6-2e86cad96092"] == "F") {
            _界面控件._参数._项目数据["6b83fe8f-8d9c-435e-9b5e-ff0ba6e24eb4"] = 1;
        }

        const obj = _界面控件._参数._项目数据;

        fun诊疗类别切换(obj[mapGuid._诊疗类别]);

        for (let key in obj) {
            try {
                $("#" + key).val(obj[key]);
            } catch (err) {
                // 捕获错误
                console.log("错误信息：", err.message);
            } finally {
                // 无论成败都执行
                console.log("执行完毕");
            }
        }
        _界面控件._操作类型.val(obj["845eb27c-e7b7-473f-8759-8c1aab2dd732"]);
        _界面控件._检验标本.val(obj[mapGuid._标本部位]);
        _界面控件._计算系数.val(obj["a0261188-c6e2-4801-be86-d734cddcda0d"]);
        _界面控件._其它毫升.val(obj["a0261188-c6e2-4801-be86-d734cddcda0d"]);
        fun操作类型切换(_界面控件._操作类型.val());
        fun执行频率切换();
        _界面控件._计算方式.val(obj[mapGuid._计算方式]);
        const type = _界面控件._诊疗类别.val();
        const oper = _界面控件._操作类型.val();
        if (type == "E" && oper == "1") {
            if (parseInt(obj[mapGuid._数据.d执行标记] || 0) == 2) {
                _界面控件._其它脱敏.val(1);
            }
            if (parseInt(obj[mapGuid._数据.d执行分类] || 0) == 5) {
                _界面控件._其它源液.val(1);
            }
        }
        if (type == "E" && oper == "13") {
            fun初始加载经络穴位();
            _界面控件._给药大类.val(obj[mapGuid._中医类型选项]);
        }
    }
}

function fun设置视图区域可见性(keyid, isShow) {
    if (isShow) {
        $(`[data-id='${keyid}']`).show();
    } else {
        $(`[data-id='${keyid}']`).hide();
    }
}

function fun设置控件可见性(keyid, isShow) {
    if (isShow) {
        $(`[data-owner-id='${keyid}']`).show();
    } else {
        $(`[data-owner-id='${keyid}']`).hide();
    }
}

function fun设置控件可编辑(obj控件, isEdit) {
    if (isEdit) {
        obj控件.attr("disabled", false);
    } else {
        obj控件.attr("disabled", true);
    }
}

function fun加载编码项目(obj控件, keyid) {
    obj控件.attr("data-option-code-list", _界面控件._编码选项[keyid]);
    obj控件.val(_界面控件._编码选项[keyid].split('|')[0]);//赋缺省值
}

function fun显示页卡(index, bln隐藏) {
    if (bln隐藏) {
        $(`#${mapGuid._页卡} .nav-item .nav-link`).eq(index).hide();
    } else {
        $(`#${mapGuid._页卡} .nav-item .nav-link`).eq(index).show();
    }

}

function fun选中页卡(index) {
    $(`#${mapGuid._页卡} .nav-item .nav-link`).eq(index).show();
    $(`#${mapGuid._页卡} .nav-link`).eq(index).addClass('active');
    $(`#${mapGuid._页卡} .tab-pane`).eq(index).addClass('active show');
}

function fun初始执行频率(type) {
    if (type == "C" || type == "D") {
        fun加载编码项目(_界面控件._执行频率, mapGuid._执行频率一);
    } else if (type == "H") {
        fun加载编码项目(_界面控件._执行频率, mapGuid._执行频率二);
    } else {
        fun加载编码项目(_界面控件._执行频率, mapGuid._执行频率三);
    }
}

function fun执行频率切换() {
    let type = _界面控件._诊疗类别.val();
    if (_界面控件._执行频率.val() == "0" && type != "C") {
        fun显示页卡(mapGuid._t频率设置);
    } else {
        fun显示页卡(mapGuid._t频率设置, true);
    }
    if (_界面控件._执行频率.val() == "0") {
        fun设置控件可见性(mapGuid._计算规则, true);
    } else {
        fun设置控件可见性(mapGuid._计算规则, false);
    }
}
function fun执行分类切换() {
    const type = _界面控件._诊疗类别.val();
    const oper = _界面控件._操作类型.val();
    const exep = _界面控件._执行分类.val();
    if (exep == "1" && type == "E" && oper == "2") {
        fun加载编码项目(_界面控件._输液类型, mapGuid._输液类型选项);
        fun设置控件可见性(mapGuid._输液类型, true);
    } else {
        fun设置控件可见性(mapGuid._输液类型, false);
    }
}

function fun计算方式切换() {
    const type = _界面控件._诊疗类别.val();
    const oper = _界面控件._操作类型.val();
    const exef = _界面控件._计算方式.val();
    if (exef == "2" && type == "E" && oper == "3") {
        fun设置控件可见性(mapGuid._计算系数, true);
    } else {
        fun设置控件可见性(mapGuid._计算系数, false);
    }
}


function fun操作类型切换(oper) {
    let type = _界面控件._诊疗类别.val();
    fun加载编码项目(_界面控件._计算方式, mapGuid._计算方式选项);
    fun显示页卡(mapGuid._t经络穴位, true);
    if (type == "D" && oper == "病理") {
        fun设置控件可见性(mapGuid._号别名称, true);
        $("[data-owner-id='" + mapGuid._号别名称 + "'] .record-label").text("号别名称");
    } else {
        fun设置控件可见性(mapGuid._号别名称, false);
    }

    if (type == "H") {
        if (oper == "0") {
            fun设置控件可编辑(_界面控件._执行频率, true);
        } else {
            fun设置控件可编辑(_界面控件._执行频率, false);
            _界面控件._执行频率.val("2");
        }
    } else if (type == "E" && oper == "1") {
        fun显示页卡(mapGuid._t皮试结果);
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
        fun设置视图区域可见性(mapGuid._视图区域._其它相关, true);

        fun设置控件可见性(mapGuid._其它分类说明, false);
        fun设置控件可见性(mapGuid._其它毫升, false);
        fun设置控件可见性(mapGuid._其它尿量, false);
        fun设置控件可见性(mapGuid._其它脱敏, true);
        fun设置控件可见性(mapGuid._其它源液, true);
        fun设置控件可见性(mapGuid._其它量表学科, false);
        fun设置控件可见性(mapGuid._其它管码, false);
        fun设置控件可见性(mapGuid._其它出院日期, false);
        fun设置控件可见性(mapGuid._计算系数, false);
        fun设置控件可见性(mapGuid._评估方式, false);
        fun设置控件可见性(mapGuid._输液类型, false);
        fun设置控件可见性(mapGuid._其它毫升, false);
        fun设置控件可见性(mapGuid._其它量表学科, false);
        fun设置控件可见性(mapGuid._评估方式, false);
        fun设置控件可见性(mapGuid._计算系数, false);

    } else if (type == "E" && oper == "5") {
        //特殊治疗
        fun设置控件可编辑(_界面控件._计算方式, true);
        fun显示页卡(mapGuid._t频率设置);
    } else if (type == "E" && oper == "7") {//配血方法
        _界面控件._执行频率.val("1");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
    } else if (type == "E" && oper == "8") {//输血途径
        _界面控件._执行频率.val("1");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);
        fun设置控件可见性(mapGuid._计算规则, true);
        fun设置控件可见性(mapGuid._执行分类, true);//复用为给药的执行分类
        fun加载编码项目(_界面控件._执行分类, mapGuid._输血途径执行分类);
        $("[data-owner-id='" + mapGuid._执行分类 + "'] .record-label").text("执行分类");
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
    } else if (type == "E" && oper == "9") {//输血采集
        _界面控件._执行频率.val("1");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);
        fun设置视图区域可见性(mapGuid._视图区域._其它相关, true);
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
        fun设置控件可见性(mapGuid._其它分类说明, true);
        fun设置控件可见性(mapGuid._其它管码, true);
        fun加载编码项目(_界面控件._其它管码, mapGuid._采血管选项);
    } else if (type == "E" && (oper == "10" || oper == "11")) {
        //VTE评分表
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
        _界面控件._执行频率.val("1");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);
    } else if (type == "E" && oper == "12") {
        //量表评估
        _界面控件._执行频率.val("0");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);
        fun设置视图区域可见性(mapGuid._视图区域._其它相关, true);
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);

        fun设置控件可见性(mapGuid._其它分类说明, false);
        fun设置控件可见性(mapGuid._其它毫升, false);
        fun设置控件可见性(mapGuid._其它尿量, false);
        fun设置控件可见性(mapGuid._其它脱敏, false);
        fun设置控件可见性(mapGuid._其它源液, false);
        fun设置控件可见性(mapGuid._其它量表学科, false);
        fun设置控件可见性(mapGuid._其它管码, false);
        fun设置控件可见性(mapGuid._其它出院日期, false);
        fun设置控件可见性(mapGuid._计算系数, false);
        fun设置控件可见性(mapGuid._评估方式, false);
        fun设置控件可见性(mapGuid._输液类型, false);
        fun设置控件可见性(mapGuid._其它毫升, false);
        fun加载编码项目(_界面控件._其它量表学科, mapGuid._量表学科选项);
        fun设置控件可见性(mapGuid._其它量表学科, true);
        fun设置控件可见性(mapGuid._评估方式, true);
        fun设置控件可见性(mapGuid._计算系数, true);
    } else if (type == "E" && oper == "13") {
        fun显示页卡(mapGuid._t经络穴位);
    }

    if (type == "E" && (oper == "2" || oper == "3" || oper == "4")) {

        _界面控件._执行频率.val("0");
        fun设置控件可编辑(_界面控件._执行频率, false);
        _界面控件._计算方式.val("3");
        fun设置控件可编辑(_界面控件._计算方式, false);

        fun设置控件可见性(mapGuid._单独应用, true);

        fun设置控件可见性(mapGuid._计算规则, true);
        fun设置视图区域可见性(mapGuid._视图区域._其它相关, true);
        fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
        fun设置控件可见性(mapGuid._其它分类说明, true);
        fun设置控件可见性(mapGuid._其它毫升, false);
        fun设置控件可见性(mapGuid._其它尿量, false);
        fun设置控件可见性(mapGuid._其它脱敏, false);
        fun设置控件可见性(mapGuid._其它源液, false);
        fun设置控件可见性(mapGuid._其它量表学科, false);
        fun设置控件可见性(mapGuid._其它管码, false);
        fun设置控件可见性(mapGuid._其它出院日期, false);
        fun设置控件可见性(mapGuid._计算系数, false);
        fun设置控件可见性(mapGuid._评估方式, false);
        fun设置控件可见性(mapGuid._输液类型, false);
        fun设置控件可见性(mapGuid._其它毫升, false);

        if (oper == "2") {
            fun设置控件可见性(mapGuid._给药大类, true);
            $("[data-owner-id='" + mapGuid._给药大类 + "'] .record-label").text("给药大类");
            fun加载编码项目(_界面控件._给药大类, mapGuid._给药大类选项);
        }

        let exepty = oper == "2" ? mapGuid._给药执行分类 : mapGuid._服法执行分类;
        if (oper == "3") {
            exepty = mapGuid._煎法执行分类;
            fun加载编码项目(_界面控件._计算方式, mapGuid._煎法计算方式);
            fun设置控件可编辑(_界面控件._计算方式, true);
        }

        fun设置控件可见性(mapGuid._执行分类, true);//复用为给药的执行分类
        fun加载编码项目(_界面控件._执行分类, exepty);
        $("[data-owner-id='" + mapGuid._执行分类 + "'] .record-label").text("执行分类");

    }

    if (type == "E") {
        fun设置控件可见性(mapGuid._执行分类, false);
        fun设置控件可编辑(_界面控件._执行频率, false);
        if (oper == "0" || oper == "5" || oper == "13") {//0-普通;5-特殊治疗;13-中医治疗
            fun设置控件可见性(mapGuid._单独应用, true);
            fun设置控件可编辑(_界面控件._执行频率, true);

            if (oper == "13") {
                fun设置控件可见性(mapGuid._给药大类, true);
                $("[data-owner-id='" + mapGuid._给药大类 + "'] .record-label").text("中医类型");
                //选择时先获取一次
                if (!_界面控件._编码选项[mapGuid._中医类型选项]) {
                    _界面控件._编码选项[mapGuid._中医类型选项] = fun获取中医外治类型选串();
                }
                fun加载编码项目(_界面控件._给药大类, mapGuid._中医类型选项);
                fun设置控件可见性(mapGuid._执行分类, true);
                fun加载编码项目(_界面控件._执行分类, mapGuid._中医治疗执行分类);
                $("[data-owner-id='" + mapGuid._执行分类 + "'] .record-label").text("执行分类");
            }
        } else if (oper == "1") {//1-过敏试验
            fun设置控件可见性(mapGuid._单独应用, true);
            _界面控件._执行频率.val("1");
            fun设置控件可编辑(_界面控件._执行频率, false);
        } else if (oper == "2" || oper == "3" || oper == "4" || oper == "6" || oper == "9") {//2-给药方法(西药);3-中药煎法;4-中药用(服)法;6-标本采集;9-输血采集
            fun设置控件可见性(mapGuid._单独应用, false);
            _界面控件._执行频率.val("0");
            fun设置控件可编辑(_界面控件._执行频率, false);
            fun设置控件可见性(mapGuid._执行分类, true);
        } else if (oper == "7") {//7-配血方法
            fun设置控件可见性(mapGuid._单独应用, false);
        } else if (oper == "8") {//8-输血途径
            fun设置控件可见性(mapGuid._单独应用, true);
        } else if (oper == "10" || oper == "11") {//10-血栓评分表;11-出血评分表
            fun设置控件可见性(mapGuid._单独应用, false);
        } else if (oper == "12") {//12-量表评估
            fun设置控件可见性(mapGuid._单独应用, false);
        }
    }
}

function fun界面页卡切换(tab) {
    if (0 == 1) {
        if (_界面控件._执行科室性质.length == 0) {
            _界面控件._执行科室性质 = $("#" + mapGuid._执行科室性质);
            fun加载编码项目(_界面控件._执行科室性质, mapGuid._执行科室性质选项);
        }
        _界面控件._执行科室性质 = $("#" + mapGuid._执行科室性质);
        if (_界面控件._执行科室性质.attr("data-option-code-list") != _界面控件._编码选项[mapGuid._执行科室性质选项]) {
            fun加载编码项目(_界面控件._执行科室性质, mapGuid._执行科室性质选项);
        }
    }

    if ($(tab.currentTarget).text() == "检查部位") {
        let oper = _界面控件._操作类型.val();
        let isrule = parseInt(_界面控件._按规则计费.val() || 0);
        let itemid = parseInt(_界面控件._参数._诊疗项目id || 0);
        let ckey = itemid + "_" + oper + "_" + isrule;
        if (_界面控件._检查部位加载 != ckey) {
            _界面控件._检查部位加载 = ckey;
            //fun检查部位区域渲染();
            fun获取检查部位列表(itemid, oper, isrule);
        }
    }
}

window.GetCitemSaveJsonPar = function () {
    var parData = {}, temp = null, objItem = null;
    let urlPar = new URLSearchParams(location.search);
    let editsta = urlPar.get("editsta");
    parData.功能 = 1;//1-新增，2-修改
    if (editsta) {
        parData.功能 = Number(editsta);
        if (2 == parData.功能) {
            parData.记录id = Number(urlPar.get("item_id"));
        } else {
            parData.记录id = getNextCitemId();
            parData.功能 = 1;//如果是复制新增，功能仍然是1
        }
    }
    let userInfo = JSON.parse(sessionStorage.UserLoginInfo);
    parData.UserName = userInfo.account_extend.UserName;
    parData.AccountName = userInfo.account_extend.AccountName;
    parData.staff_id = userInfo.staff_id;
    if (userInfo.account_extend.user_id) {
        parData.UserName = userInfo.account_extend.账号;
        parData.AccountName = userInfo.account_extend.登录人员姓名;
        parData.操作员id = Number(userInfo.account_extend.user_id);
    }
    const regUser = readClientContext();
    parData.用户名 = regUser.userName;
    parData.机器名 = regUser.machineName;
    parData.站点编号 = regUser.orgId;+

    parData.分类id = parseInt(_界面控件._项目分类.val() || 0);
    parData.诊疗类别 = _界面控件._诊疗类别.val();
    parData.名称 = _界面控件._名称.val();
    parData.编码 = _界面控件._编码.val();
    parData.简码 = _界面控件._简码.val();
    parData.简码五笔 = _界面控件._简码五笔.val();
    parData.别名 = _界面控件._别名.val();
    parData.别名简码 = _界面控件._别名简码.val();
    parData.别名简码五笔 = _界面控件._别名简码五笔.val();
    parData.适用性别 = parseInt(_界面控件._适用性别.val() || 0);
    parData.医共体适用范围 = _界面控件._医共体适用范围.val();
    if (!parData.医共体适用范围) {
        parData.医共体适用范围 = "4";//4-表示乡镇卫生院; 
    }
    temp = _界面控件._服务对象.val();
    parData.适用体检 = 0;
    if (temp.includes(3)) {
        parData.适用体检 = 1;
        parData.服务对象 = 4;
    }
    if (temp.includes(2) && temp.includes(1)) {
        parData.服务对象 = 3;
    } else if (temp.includes(2)) {
        parData.服务对象 = 2;
    } else if (temp.includes(1)) {
        parData.服务对象 = 1;
    }
    parData.service_object_code = temp;
    parData.站点 = _界面控件._站点.val();

    parData.参考项目id = parseInt(_界面控件._参考项目.val() || 0);
    parData.参考项目id = parData.参考项目id == 0 ? null : parData.参考项目id;

    parData.使用科室 = _界面控件._使用科室.val();
    parData.启用时间 = _界面控件._启用时间.val();

    if (parData.启用时间) {
        parData.启用时间 = HrsDate.FormatDate(parData.启用时间, "yyyy-MM-dd HH:mm:ss");
    }

    parData.执行安排 = parseInt(_界面控件._执行安排.val() || 0);
    parData.单独应用 = parseInt(_界面控件._单独应用.val() || 0);
    parData.计算单位 = _界面控件._计算单位.val();//计算单位
    parData.执行频率 = parseInt(_界面控件._执行频率.val() || 0);
    parData.计算方式 = parseInt(_界面控件._计算方式.val() || 0);
    parData.计算规则 = parseInt(_界面控件._计算规则.val() || 0);
    parData.操作类型 = _界面控件._操作类型.val();

    if (parData.诊疗类别 == "C") {
        parData.标本部位 = _界面控件._检验标本.val(); //默认标本        
        parData.英文缩写 = _界面控件._英文缩写.val(); //英文缩写
        parData.指标互认 = _界面控件._指标互认.val(); //指标互认          
        parData.组合项目 = 1;
        parData.计算方式 = 3;
    } else if (parData.诊疗类别 == "D") {
        parData.单独应用 = 1;
        parData.手术操作ids = _界面控件._手术标准编码.val();
        parData.按规则计费 = parseInt(_界面控件._按规则计费.val() || 0);
        if (parData.服务对象 == 2 || parData.服务对象 == 3) {
            parData.执行标记 = parseInt(_界面控件._床旁术中.val() || 0);
        } else {
            parData.执行标记 = 0;
        }
        parData.计算方式 = 3; parData.执行分类 = 0;
        if (parData.操作类型 == "病理") {
            parData.执行分类 = parseInt(_界面控件._号别名称.val() || 0);
        }
        parData.标本部位 = _界面控件._检验标本.val();
        temp = $("[data-id='com_i12efkffikm']")[0]?.firstElementChild?.data;
        if (temp) {
            //检查项目的部位列表
            parData.检查部位列表 = fun获取选择的检查部位(temp);
            if (parData.检查部位列表.length > 0) {
                parData.标本部位 = parData.检查部位列表.map(v => v._部位).filter(Boolean).join(',').slice(0, 30);
            }
        }

    } else if (parData.诊疗类别 == "F") {
        parData.手术操作ids = _界面控件._手术项目标准编码.val();
        parData.计算规则 = null;
        parData.组合项目 = 0;
        parData.录入限量 = 0;
        parData.执行标记 = 0;
        parData.执行分类 = 0;
        parData.按规则计费 = 0;
        parData.计算方式 = 3;
        parData.执行频率 = 1;
    } else if (parData.诊疗类别 == "G") {
        parData.计算规则 = null;
        parData.组合项目 = 0;
        parData.录入限量 = 0;
        parData.执行标记 = 0;
        parData.执行分类 = 0;
        parData.按规则计费 = 0;
        parData.计算方式 = 3;
        parData.执行频率 = 1;
    }

    if ("K" == parData.诊疗类别) {
        parData.计算系数 = parseInt(_界面控件._其它毫升.val() || 0);
    }

    if (parData.诊疗类别 === "E" && parData.操作类型 === "1") {
        const defaultVal = "阳性(+);阴性(-)";
        parData.标本部位 = "";
        if (parData.功能 === 2) {
            parData.标本部位 = _界面控件._参数._项目数据[mapGuid._标本部位] || defaultVal;
        }
        const el = $(`[data-id="${mapGuid._视图区域._皮试标注}"]`)[0];
        const result = el?.firstElementChild && fun生成皮试结果(el.firstElementChild.data);
        if (result) parData.标本部位 = result;
        if (!parData.标本部位) parData.标本部位 = defaultVal;

        parData.执行标记 = parseInt(_界面控件._其它脱敏.val() || 0) == 1 ? 2 : 0;
        parData.执行分类 = parseInt(_界面控件._其它源液.val() || 0) == 1 ? 5 : 0;
    }
    if (parData.诊疗类别 == "F" || parData.诊疗类别 == "K") {
        parData.输血检验对照 = (_界面控件._输血检验对照.val() || "").replace(",", "|");
    }

    if (parData.诊疗类别 == "L" || parData.诊疗类别 == "I" || parData.诊疗类别 == "H") {
        parData.诊疗频率编码 = _界面控件._诊疗频率.val();
    }

    if (parData.诊疗类别 == "E" && (parData.操作类型 == "2" || parData.操作类型 == "3" || parData.操作类型 == "4")) {
        parData.标本部位 = _界面控件._其它分类说明.val();
        if (parData.操作类型 == "2") {
            parData.给药大类 = _界面控件._给药大类.val();
        }
        parData.执行分类 = parseInt(_界面控件._执行分类.val() || 0);
        parData.执行标记 = parseInt(_界面控件._输液类型.val() || 0);
        parData.计算方式 = parseInt(_界面控件._计算方式.val() || 0);
        parData.计算系数 = parseInt(_界面控件._计算方式.val() == "2" ? _界面控件._计算系数.val() || 0 : 0);
        parData.计算规则 = parseInt(_界面控件._计算规则.val() || 0);
    }
    if (parData.诊疗类别 == "E" && parData.操作类型 == "13") {
        parData.中医类型 = _界面控件._给药大类.val();//中医类型
        parData.经络穴位 = fun获取保存经络穴位(parData);
        parData.执行分类 = parseInt(_界面控件._执行分类.val() || 0);
    }
    parData.项目频率 = "";
    if (parData.执行频率 == 0 && parData.诊疗类别 != "C") {
        const el = $(`[data-id="${mapGuid._视图区域._可选频率}"]`)[0];
        const result = el?.firstElementChild && fun生成项目频率结果(el.firstElementChild.data);
        if (result) parData.项目频率 = result;
    }

    //有可能没有切换，要把原值取出来，可以通过 First_In 这个参数来控件
    //执行科室
    let isSel执行科室 = false;
    parData.执行科室 = 1;
    temp = $("[data-id='com_jg4irjgrwg']")[0]?.firstElementChild?.GetCurrentData();
    if (temp) {
        isSel执行科室 = true;
        //进了这个分支，说明切换了页卡，渲染了的
        _界面控件._执行科室性质 = $("#" + mapGuid._执行科室性质);
        parData.执行科室 = parseInt(_界面控件._执行科室性质.val() || 0);
    }
    //门认住院执行科室
    if (parData.执行科室 == 4) {
        temp = $("[data-id='com_px2g4a4q2e']")[0]?.firstElementChild?.GetCurrentData();
        if (temp) {
            parData.门诊执行科室id = parseInt(temp["e72ea1e2-775a-4c68-9f12-aeba6ceb6903"] || 0);
            parData.住院执行科室id = parseInt(temp["afc02460-afe5-4a8d-ab93-425c3b849370"] || 0);

            parData.门诊执行科室id = parData.门诊执行科室id == 0 ? null : parData.门诊执行科室id;
            parData.住院执行科室id = parData.住院执行科室id == 0 ? null : parData.住院执行科室id;
        }
        const el = $(`[data-id="${mapGuid._视图区域._指定开单执行科室}"]`)[0];
        const result = el?.firstElementChild && fun获取指定开单执行科室(el.firstElementChild.data);
        if (result) parData.定向执行 = result;
    }

    if ((parData.诊疗类别 == "G" || parData.诊疗类别 == "F") && parData.执行科室 == 0) {
        parData.执行科室 = 1;
    }

    //如果没有切换执行科室，且功能是修改，那么取原值
    if (!isSel执行科室 && parData.功能 == 2) {
        parData.执行科室 = parseInt(_界面控件._参数._项目数据[mapGuid._执行科室性质] || 0);

        parData.门诊执行科室id = parseInt(_界面控件._参数._项目数据[mapGuid._门诊执行科室] || 0);
        parData.住院执行科室id = parseInt(_界面控件._参数._项目数据[mapGuid._住院执行科室] || 0);
        parData.门诊执行科室id = parData.门诊执行科室id == 0 ? null : parData.门诊执行科室id;
        parData.住院执行科室id = parData.住院执行科室id == 0 ? null : parData.住院执行科室id;

        parData.定向执行 = _界面控件._参数._项目数据[mapGuid._定向执行科室];
    }

    parData.附加属性 = fun获取诊疗附加属性保存数据();
    parData.诊疗标签 = $("#01a18bba-0f32-7910-964f-1e42afeb5466").val();

    parData = { "Json_In": JSON.stringify(parData) }
    return parData;
}

function fun获取指定开单执行科室(dataArray) {
    const KEY1 = "f0e438ad-4123-4fbf-bbfe-3597eba04a89";
    const KEY2 = "80daff58-9c19-4d76-9d4d-ed5860cd1b09";
    return dataArray
        .filter(item => {
            const val = item[KEY2];
            return val != null && String(val).trim() !== '';
        })
        .map(item => {
            const value1 = item[KEY1] ?? '';
            const numList = value1.split(',');
            const fixNum = item[KEY2];
            return numList.map(n => `${n}^${fixNum}`).join('|');
        })
        .join('|');
}

function fun编辑项目检查检验(bln检验) {

    _界面控件._执行频率.val("1");
    fun设置控件可编辑(_界面控件._执行频率, true);
    _界面控件._计算方式.val("3");
    fun设置控件可编辑(_界面控件._计算方式, false);
    _界面控件._计算单位.val("次");
    _界面控件._服务对象.val("1,2");
    _界面控件._执行科室性质.val("1");

    fun加载编码项目(_界面控件._操作类型, bln检验 ? mapGuid._检验操作类型 : mapGuid._检查操作类型);
    _界面控件._操作类型标签.text(bln检验 ? "检验类型" : "检查类型");

    fun设置控件可编辑(_界面控件._录入限量, false);
    fun设置控件可编辑(_界面控件._录入限量应用于, false);

    fun设置视图区域可见性(mapGuid._视图区域._检验相关, bln检验);
    fun设置视图区域可见性(mapGuid._视图区域._检查相关, !bln检验);
    fun设置视图区域可见性(mapGuid._视图区域._手术相关, false);
    fun设置视图区域可见性(mapGuid._视图区域._其它相关, false);

    fun设置控件可见性(mapGuid._诊疗频率, false);
    fun设置控件可见性(mapGuid._单独应用, bln检验);

    fun设置控件可见性(mapGuid._按规则计费, !bln检验);
    fun设置控件可见性(mapGuid._床旁术中, !bln检验);

    fun执行频率切换();
}

window.fun诊疗类别切换 = function (type) {
    const tabList = $(`#${mapGuid._页卡} .nav-item .nav-link`);
    tabList.hide();
    tabList.removeClass("active");
    $(`#${mapGuid._页卡} .tab-pane`).removeClass('active show');

    fun选中页卡(mapGuid._t项目属性);

    if (type == "D") {
        fun显示页卡(mapGuid._t项目属性);
        fun显示页卡(mapGuid._t执行科室);
        fun显示页卡(mapGuid._t检查部位);
        //fun显示页卡(mapGuid._t项目组合); 
    } else if (type == "E") {
        fun显示页卡(mapGuid._t项目属性);
        fun显示页卡(mapGuid._t执行科室);
        //fun显示页卡(mapGuid._t项目组合);        
    } else if (type == "M" || type == "Z") {
        fun显示页卡(mapGuid._t项目属性);
        fun显示页卡(mapGuid._t执行科室);
        fun显示页卡(mapGuid._t频率设置);
    } else {
        fun显示页卡(mapGuid._t项目属性);
        fun显示页卡(mapGuid._t执行科室);
    }

    let blnHaveData = fun获取诊疗附加属性列表(type, _界面控件._参数._分类id, _界面控件._参数._诊疗项目id);
    if (blnHaveData) {
        fun显示页卡(mapGuid._t附加属性);
    }

    fun初始执行频率(type);

    fun设置控件可见性(mapGuid._操作类型, true);
    fun设置控件可见性(mapGuid._号别名称, false);
    fun设置控件可见性(mapGuid._诊疗频率, false);

    fun加载编码项目(_界面控件._计算规则, mapGuid._计算规则选项);
    fun加载编码项目(_界面控件._号别名称, mapGuid._病理类别选项);

    fun设置视图区域可见性(mapGuid._视图区域._检验相关, false);
    fun设置视图区域可见性(mapGuid._视图区域._检查相关, false);
    fun设置视图区域可见性(mapGuid._视图区域._手术相关, false);
    fun设置视图区域可见性(mapGuid._视图区域._其它相关, false);

    $("[data-owner-id='" + mapGuid._诊疗频率 + "'] .record-label").text("诊疗频率");

    //操作类型控件处理
    switch (type) {
        case "C":
            fun编辑项目检查检验(true);
            break;
        case "D":
            fun编辑项目检查检验(false);
            break;
        case "E":
            fun加载编码项目(_界面控件._操作类型, mapGuid._治疗操作类型);
            _界面控件._操作类型标签.text("处置性质");
            fun设置控件可编辑(_界面控件._录入限量, true);
            fun设置控件可编辑(_界面控件._录入限量应用于, true);

            fun设置视图区域可见性(mapGuid._视图区域._检查相关, true);

            fun设置控件可见性(mapGuid._按规则计费, false);
            fun设置控件可见性(mapGuid._床旁术中, false);
            break;
        case "F":
            _界面控件._执行频率.val("1");
            fun设置控件可编辑(_界面控件._执行频率, false);
            _界面控件._计算方式.val("3");
            fun设置控件可编辑(_界面控件._计算方式, false);
            _界面控件._计算单位.val("次");
            fun设置控件可见性(mapGuid._单独应用, true);
            fun设置控件可编辑(_界面控件._单独应用, true);
            fun加载编码项目(_界面控件._操作类型, mapGuid._手术操作类型);
            _界面控件._操作类型标签.text("手术规模");
            fun设置视图区域可见性(mapGuid._视图区域._手术相关, true);
            fun设置控件可见性(mapGuid._手术项目标准编码, true);
            break;
        case "G":
            _界面控件._执行频率.val("1");
            fun设置控件可编辑(_界面控件._执行频率, false);
            _界面控件._计算方式.val("3");
            fun设置控件可编辑(_界面控件._计算方式, false);
            _界面控件._计算单位.val("次");
            fun设置控件可见性(mapGuid._单独应用, true);
            fun设置控件可编辑(_界面控件._单独应用, true);

            fun加载编码项目(_界面控件._操作类型, mapGuid._麻醉操作类型);
            _界面控件._操作类型标签.text("麻醉类型");
            break;
        case "H":
            _界面控件._执行频率.val("0");
            fun设置控件可编辑(_界面控件._执行频率, true);
            _界面控件._计算方式.val("2");
            fun设置控件可编辑(_界面控件._计算方式, false);

            fun设置控件可见性(mapGuid._诊疗频率, true);
            fun加载编码项目(_界面控件._诊疗频率, mapGuid._诊疗频率选项);

            fun加载编码项目(_界面控件._操作类型, mapGuid._护理操作类型);
            _界面控件._操作类型标签.text("项目类型");
            break;
        case "I":
            fun设置控件可见性(mapGuid._诊疗频率, true);
            fun加载编码项目(_界面控件._诊疗频率, mapGuid._诊疗频率选项);
            fun设置控件可见性(mapGuid._操作类型, false);
            break;
        case "K":

            _界面控件._执行频率.val("1");
            fun设置控件可编辑(_界面控件._执行频率, false);
            _界面控件._计算方式.val("1");
            fun设置控件可编辑(_界面控件._计算方式, true);
            _界面控件._计算单位.val("次");
            _界面控件._服务对象.val("1,2");
            _界面控件._执行科室性质.val("1");

            fun设置控件可见性(mapGuid._单独应用, true);
            fun设置控件可编辑(_界面控件._单独应用, true);

            fun设置控件可见性(mapGuid._操作类型, false);
            fun设置视图区域可见性(mapGuid._视图区域._手术相关, true);
            fun设置视图区域可见性(mapGuid._视图区域._其它相关, true);
            fun设置控件可见性(mapGuid._手术项目标准编码, false);

            fun设置控件可见性(mapGuid._其它分类说明, false);
            fun设置控件可见性(mapGuid._其它毫升, false);
            fun设置控件可见性(mapGuid._其它尿量, false);
            fun设置控件可见性(mapGuid._其它脱敏, false);
            fun设置控件可见性(mapGuid._其它源液, false);
            fun设置控件可见性(mapGuid._其它量表学科, false);
            fun设置控件可见性(mapGuid._其它管码, false);
            fun设置控件可见性(mapGuid._其它出院日期, false);
            fun设置控件可见性(mapGuid._计算系数, false);
            fun设置控件可见性(mapGuid._评估方式, false);
            fun设置控件可见性(mapGuid._输液类型, false);
            fun设置控件可见性(mapGuid._其它毫升, true);

            break;
        case "L":
            fun设置控件可见性(mapGuid._诊疗频率, true);
            fun加载编码项目(_界面控件._诊疗频率, mapGuid._诊疗频率选项);
            fun设置控件可见性(mapGuid._操作类型, false);
            break;
        case "M":
            fun设置控件可见性(mapGuid._操作类型, false);
            break;
        case "Z":
            fun加载编码项目(_界面控件._操作类型, mapGuid._其他操作类型);
            _界面控件._操作类型标签.text("特殊标志");
            break;
        default:
            break;
    }
}
/**
 * 组件加载完成事件处理
 * @param {PageContent} pageContent
*/
page.onComponentLoaded = (pageContent) => {
    $(page).off('click.switchCard')
        .on('click.switchCard', '.switch_card .nav-link[data-toggle="tab"]', function (e) {
            fun界面页卡切换(e);
        });
}

/**
 * 页面载入完成事件处理
 * @param {PageContent} pageContent
*/
page.onLoaded = (pageContent) => {
    let urlPar = new URLSearchParams(location.search);
    let class_id = parseInt(urlPar.get("class_id") || 0);
    let item_id = parseInt(urlPar.get("item_id") || 0);
    let editsta = parseInt(urlPar.get("editsta") || 0);//编辑状态 1-新增，2-修改，3-复制新增
    _界面控件._参数._诊疗项目id = item_id;
    _界面控件._参数._分类id = class_id;
    _界面控件._参数._编辑状态 = editsta;
    fun控件对象映射();

    $("#" + mapGuid._诊疗类别).on("change", function () {
        fun诊疗类别切换($(this).val());
    });
    $("#" + mapGuid._操作类型).on("change", function () {
        fun操作类型切换($(this).val());
    });

    $("#" + mapGuid._执行频率).on("change", function () {
        fun执行频率切换();
    });

    $("#" + mapGuid._名称).on("change", function () {                //项目名称
        $("#" + mapGuid._简码).val(GetPyCode($(this).val()));
        $("#" + mapGuid._简码五笔).val(GetWbCode($(this).val()));
    });

    $("#" + mapGuid._别名).on("change", function () {
        //项目别名
        $("#" + mapGuid._别名简码).val(GetPyCode($(this).val()));
        $("#" + mapGuid._别名简码五笔).val(GetWbCode($(this).val()));
    });

    $("#" + mapGuid._执行分类).on("change", function () {
        fun执行分类切换();
    });

    $("#" + mapGuid._计算方式).on("change", function () {
        fun计算方式切换();
    });

}

//拼音简码
window.GetPyCode = function (str) {
    return GetSimpleNodeVal(str, "bebd4263-bfd5-4a5e-a204-16aee4c7e238", "244c7616-07c2-43c6-9390-523a764a17de", "50f1915c-86a3-4509-9f7b-93c0d714b422", "1a4a428b-693b-4490-b508-34281bdd019f");
}

//五笔简码
window.GetWbCode = function (str) {
    return GetSimpleNodeVal(str, "bafe79e3-fff8-4468-97dc-ba708b45b798", "e13d89bc-f50c-4973-ae25-321bea7d5de0", "bca2f71a-3899-4386-be31-36607ce93488", "8be505d7-e4db-4e39-b21b-1fdc6e67f63f");
}

/**
 * 根据资源ID、视图ID、条件查询并获取指定字段的值
 * @param {any} conditionValue - 条件匹配值
 * @param {number|string} resTypeId - 资源ID
 * @param {number|string} viewId - 视图ID
 * @param {number|string} conditionId - 条件字段ID
 * @param {number|string} targetId - 要取值的字段ID，当传值为1时，返回对象数组
 * @returns {any|null} 返回目标字段值，查询失败返回 null
 */
function GetSimpleNodeVal(conditionValue, resTypeId, viewId, conditionId, targetId) {
    try {
        // 1. 构造请求参数
        let params = {
            resTypeId: resTypeId,
            viewId: viewId,
            matching: [
                {
                    relId: conditionId,
                    compare: "=",
                    val: conditionValue
                }
            ]
        };
        if ("" == conditionId) {
            params.matching = [];
        }
        // 2. 调用后台接口（HR系统通用请求）
        const result = HrsServer.Post(
            "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
            JSON.stringify(params)
        );

        // 3. 校验接口返回数据
        if (!result || !result.Data || !Array.isArray(result.Data) || result.Data.length === 0) {
            console.warn("GetSimpleNodeVal：未查询到匹配的数据");
            return null;
        }
        if (targetId == 1) {
            return result.Data;
        }
        // 4. 取第一条数据并返回目标字段值
        const firstItem = result.Data[0];
        return firstItem[targetId];

    } catch (error) {
        // 捕获异常，避免页面崩溃
        console.error("GetSimpleNodeVal 执行异常：", error);
        return null;
    }
}
/**
 * 字符串自动加1
 * 数字按十进制进位，字母A-Z按26进制进位
 * @param {string} strVal 原始字符串
 * @returns {string} 加1后字符串
 */
function IncStr(strVal) {
    let intAdd = 0;
    let intUp = 0;
    let strValue = "";
    let strValueOne = "";

    // 统一转大写
    strVal = strVal.toUpperCase();

    for (let i = strVal.length; i >= 1; i--) {
        intAdd = i === strVal.length ? 1 : 0;
        strValueOne = strVal.substring(i - 1, i);

        if (!isNaN(Number(strValueOne))) {
            // 数字位
            if (Number(strValueOne) + intAdd + intUp < 10) {
                strValue = String.fromCharCode(strValueOne.charCodeAt(0) + intAdd + intUp) + strValue;
                intUp = 0;
            } else {
                strValue = "0" + strValue;
                intUp = 1;
            }
        } else {
            // 字母位 A-Z
            if (strValueOne.charCodeAt(0) + intAdd + intUp <= "Z".charCodeAt(0)) {
                strValue = String.fromCharCode(strValueOne.charCodeAt(0) + intAdd + intUp) + strValue;
                intUp = 0;
            } else {
                strValue = "A" + strValue;
                intUp = 1;
            }
        }
    }

    // 最高位仍有进位
    if (intUp === 1) {
        strValue = !isNaN(Number(strValueOne)) ? "1" + strValue : "A" + strValue;
    }

    return strValue;
}

function fun生成项目频率结果(data) {
    return data
        .filter(item => {
            return item[mapGuid._频率选择] === "1" && (item[mapGuid._频率编码] || "") != "";
        })
        .map(item => item[mapGuid._频率编码])
        .join('|');
}

function fun生成皮试结果(data) {
    function getPishiStr(tag) {
        return data
            .filter(item => {
                // 1. 三个节点的值都不能为空
                const text = item[mapGuid._皮试文字] || '';
                const mark = item[mapGuid._皮试标注] || '';
                const allergy = item[mapGuid._皮试过敏] || '0';

                if (!text.trim() || !mark.trim() || !allergy.trim()) {
                    return false;
                }
                return allergy === tag;
            })
            .map(item => `${item[mapGuid._皮试文字]}(${item[mapGuid._皮试标注]})`)
            .join(',');
    }
    const str0 = getPishiStr("0");
    const str1 = getPishiStr("1");
    const finalResult = `${str1};${str0}`;
    return finalResult
}

function fun获取检查部位列表(itemid, oper, isrule) {
    let params = {
        "resTypeId": "c854b215-23ac-46fb-9110-330f713c9400",
        "viewId": "e459b32a-b09a-4a49-94d7-1129ae5d219d",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "ef65c48b-495c-4f25-8bda-43d72967ee14",
                "compare": "=",
                "val": oper //操作类型
            },
            {
                "relId": "db4955c4-9c2f-4d1f-a8a0-f2bf75f5c934",
                "compare": "=",
                "val": isrule //是否规则 0/1
            },
            {
                "relId": "29e924a6-5292-4ff7-95f7-710c4949eb6a",
                "compare": "=",
                "val": itemid //项目ID
            }
        ]
    }
    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    $('div[data-id="com_i12efkffikm"]')[0].firstElementChild.data = result.Data;
    return result.Data;
}

function fun检查部位区域渲染() {
    let viewId = "e459b32a-b09a-4a49-94d7-1129ae5d219d";
    let reslt = HrsServer.Get("/api/FormalResourceView/GetResourceViewDataForSetUp?resViewId=" + viewId + "&source=资源类型");
    if (!reslt.Success) {
        layer.alert(reslt.Msg, { icon: 0 });
        return;
    }
    $('div[data-id="com_i12efkffikm"] zl-qmlist')[0].View = reslt.Data;
}

window.fun检查部位区域连动参数 = function () {
    let oper = _界面控件._操作类型.val();
    let isrule = parseInt(_界面控件._按规则计费.val() || 0);
    let itemid = parseInt(_界面控件._参数._诊疗项目id || 0);
    return [oper, isrule, itemid];
}

window.fun获取选择的检查部位 = function (data) {
    // 字段映射
    const keyMap = {
        "b2473c6f-5c45-42b1-bdb3-4afa15c44103": "_部位",
        "89de4754-73f5-41ce-972b-2f36e14d99df": "_方法"
    };

    // 判断是否为空
    const isEmpty = (val) => {
        return val === null || val === undefined || val.trim() === '';
    };

    // 完整处理逻辑
    const result = data
        .map(item => {
            const newItem = {};
            Object.keys(keyMap).forEach(oldKey => {
                newItem[keyMap[oldKey]] = item[oldKey] || "";
            });
            return newItem;
        })
        .map(item => {
            const methodList = item._方法
                .split(',')
                .map(m => m.trim())
                .filter(m => m)
                .map(name => ({ "方法名称": name }));

            return {
                _部位: item._部位,
                _方法: methodList
            };
        });

    return result;
}

function funhrsBaseParam() {
    let _input = {
        "resTypeId": "d52ad143-b5e9-4a99-8f62-0774b8e067c2",
        "viewId": "c4dc7a5c-b609-47b6-85ad-379fbba2f7b3",
        "row": 0,
        "source": "资源类型",
        "matching": []
    };
    let _output = HrsServer.Post("/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId", JSON.stringify(_input));
    let paramsData = _output.Data[0]["019fcaa6-e01e-7a00-93ca-0e7e765d180f"]; //参数值
    let params = JSON.parse(paramsData);
    let hrsBaseParam = params.HrsBase;
    if (hrsBaseParam.isStart == "0") {
        //未启用接口直接退出
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.apiUrl == "") {
        alert("医共体平台接口地址未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.appId == "") {
        alert("医共体平台接口地址未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.secretKey == "") {
        alert("医共体平台密钥未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.platformPublicKey == "") {
        alert("医共体平台公钥未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.clientSM2PublicKey == "") {
        alert("医共体客户端公钥未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    if (hrsBaseParam.clientSM2PrivateKey == "") {
        alert("医共体客户端私钥未设置，不能同步！");
        hrsBaseParam = null;
        return hrsBaseParam;
    }
    return hrsBaseParam;
}
function get分类编码(id) {
    const input = {
        "resTypeId": "8f56e389-3cf0-4184-98b0-ed0fae32da8a",
        "viewId": "cc5d6b9e-1f94-4a1a-8ef6-8c16be6e3ea9",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "78b74010-a072-49a0-86b0-7e57dc319ecf",
                "compare": "=",
                "val": id
            }
        ]
    }
    const ret = HrsServer.Post("/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId", JSON.stringify(input));
    const codeval = ret.Data[0];//["b93e2041-5f03-42ca-9fa5-84d05ef3d088"]; //参数值
    return codeval;
}

window.GetSyncData = function (proPar) {
    //获取医共体平台接口参数仅是参数组织，只有保存成功后才会真正调用医共体平台接口    
    const paramsData = funhrsBaseParam();
    if (paramsData == null) return

    let temp = JSON.parse(proPar.Json_In);
    let serviceCode = "X_MD_0022";
    if (temp.功能 == 2) serviceCode = "X_MD_0023";
    debugger
    let bData = temp;
    let user_account_extend = {
        "账号": "ZLHIS",
        "user_id": "142",
        "编号": "0000",
        "登录人员姓名": "管理员",
        "医院医保编码": "H50011600003",
        "医院名称": "中联医院信息系统（正式）",
        "登录人员医保编码": "GJYS0000000142",
        "人员管理国家医师编码列名": "国家医保编码",
        "zlhis_mid": "042F51BC7877EFAD254DBF2FEF7884B38131537921098C9AFEAFC1EA00550F0471B46681A8D6D841B5564FDCE3ACBBCC2AD6983248EB5280A50C3F783CF93F6B66AECC1CB00EE010B4F53D28E17BC6B13864E92A6B6F5A168E8678A7890F9B775F0B74C26D0232E226D32A42"
    }
    let userInfo = JSON.parse(sessionStorage.UserLoginInfo);
    userInfo = userInfo.account_extend;
    const codeval = get分类编码(temp.分类id);

    let name = "";
    let typeCode = temp.操作类型;
    let codes = "";
    if (temp.诊疗类别 == "C") {
        codes = _界面控件._编码选项[mapGuid._检验操作类型];
        typeCode = getCodeByName(temp.操作类型, codes);
        name = temp.操作类型;
    }
    if (temp.诊疗类别 == "D") {
        codes = _界面控件._编码选项[mapGuid._检查操作类型];
        typeCode = getCodeByName(temp.操作类型, codes);
        name = temp.操作类型;
    }
    if (temp.诊疗类别 == "F") {
        codes = _界面控件._编码选项[mapGuid._手术操作类型];
        typeCode = getCodeByName(temp.操作类型, codes);
        name = temp.操作类型;
    }
    if (temp.诊疗类别 == "G") {
        codes = _界面控件._编码选项[mapGuid._麻醉操作类型];
        typeCode = getCodeByName(temp.操作类型, codes);
        name = temp.操作类型;
    }
    bData = {
        "item_his_id": temp.记录id,
        "item_code": temp.编码,// "ITEM_20260001",
        "item_name": temp.名称,// "血常规检查",
        "category_code": codeval["b93e2041-5f03-42ca-9fa5-84d05ef3d088"],//"20",
        "category_name": codeval["e15f6ab0-3300-45fb-9d58-699ee8ecfeb9"],// "检查",
        "org_code": userInfo?.医院医保编码 || "",// "H510107001",
        "org_name": userInfo?.医院名称 || "",//"成都市武侯区人民医院",
        "item_type_code": temp.诊疗类别,// "C",
        //"item_type_name": "检验",
        "item_alias": temp.别名,// "血常规，全血细胞计数",
        "py_code": temp.简码,// "XCGJC",
        "wb_code": temp.简码五笔,//"XCGJC",
        "item_unit": temp.计算单位,//"次",
        "calc_mode_code": temp.计算方式,// "1",
        //"calc_mode_name": "计量执行",
        "frequency_code": temp.执行频率,// "0",
        //"frequency_name": "可选频率",
        "gender_code": (temp.适用性别 == 0 ? "1,2" : temp.适用性别 + ""),
        //"gender_name": "不限",
        "operate_type_code": typeCode,// "01",
        "operate_type_name": name,// "临检",temp.操作类型
        "exec_dept_code": temp.执行科室,//"1",
        //"exec_dept_name": "所在科室",
        "price_prop_code": temp.执行标记,// "0",
        //"price_prop_name": "正常计价",
        "service_object_code": temp.service_object_code,
        //"service_object_name": "门诊，住院",
        "applicable_scope_code": temp.医共体适用范围,
        //"applicable_scope_name": "综合医院，专科医院，妇幼保健院，乡镇卫生院，社区服务中心，社区服务站，村卫生室，卫健委，医共体，城市医疗集团",
        // "applicable_org_code": "",
        // "applicable_org_name": "",
        "prescription_rank_code": "0",
        // "prescription_rank_name": "不限",
        // "description": "全血细胞计数，包括白细胞、红细胞、血小板等",
        "is_single": temp.单独应用 || 0,
        "is_group": temp.组合项目 || 0,
        "price_prop_code": "0",
        "start_use_time": temp.启用时间,
        "state": 1,
        "sort_no": ""
    };

    //组织自定义后台服务的入参
    let input = {
        "url": paramsData.apiUrl,
        "appId": paramsData.appId,
        "appSecret": paramsData.secretKey,
        "platformPublicKey": paramsData.platformPublicKey,
        "clientSM2PublicKey": paramsData.clientSM2PublicKey,
        "clientSM2PrivateKey": paramsData.clientSM2PrivateKey,
        "serviceCode": serviceCode,
        "data": bData
    }
    return input;
}
function getNextCitemId() {
    const seqin = {
        "resTypeId": "eeb36652-7bab-4225-be8e-c1ba40a0432b",
        "viewId": "fe7b7ee4-380c-49a9-bae5-f0c45f8ffae8",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "76ff202d-5d95-432a-8d9f-b16a5c8151d4",
                "compare": "=",
                "val": "诊疗项目目录"
            },
            {
                "relId": "891549fc-4b8e-4e95-9470-5f89f0e95ef1",
                "compare": "=",
                "val": "ID"
            },
            {
                "relId": "de0ffddc-1cf3-48d3-9b3a-04d67a4ab61f",
                "compare": "=",
                "val": "1"
            }
        ]
    }
    const ret = HrsServer.Post("/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId", JSON.stringify(seqin));
    let seqval = ret.Data[0]["51414c3b-2944-45dc-94b3-d764edde3748"];
    seqval = JSON.parse(seqval);
    let newId = seqval.output.next_id;
    return parseInt(newId);
}

window.funPACS_X_MD_0038 = function (par_in) {
    debugger
    //医共体平台，基础数据同步，检查项目部位方法关系发布服务
    if (par_in.syncOK != 1) return
    if (!par_in.syncData) return
    let itemInfo = JSON.parse(par_in.proPar.Json_In);

    let str诊疗类别 = itemInfo.诊疗类别;
    if (str诊疗类别 != "D") return
    let codes = _界面控件._编码选项[mapGuid._检查操作类型];
    let typeCode = getCodeByName(itemInfo.操作类型, codes);
    let objDataItem = {
        item_code: itemInfo.编码,
        item_name: itemInfo.名称,
        study_type_code: typeCode,
        study_type_name: itemInfo.操作类型,
        state: 0
    };
    debugger
    let lng记录id = itemInfo.记录id;
    let lng按规则计费 = itemInfo.按规则计费;
    itemInfo.诊疗项目ID = lng记录id;

    let selParts = fun获取当前项目设置的部位(itemInfo);
    let baseParts = fun获取部位基础数据(itemInfo);

    let syncParts = fun获取同步的部位数据(selParts, baseParts);

    objDataItem.item_part = syncParts;

    let syncData = par_in.syncData;
    syncData.serviceCode = "X_MD_0038";
    syncData.data = objDataItem;

    fun医共体基础数据服务(syncData);
}

function getCodeByName(name, codes) {
    function createCodeMap(str) {
        const map = {};
        str.split(',').forEach(item => {
            const [name, value] = item.split('|');
            if (name && value) {
                const code = value.split('-')[0];
                map[name.trim()] = code.trim();
            }
        });
        return map;
    }

    let codeMap = createCodeMap(codes);
    return codeMap[name] || "";
}


function fun医共体基础数据服务(data) {
    //医共体平台API服务基础数据同步执行
    var datapar = {
        "inargs": data,
        "hcsid": "e6c2a658-aadf-4c38-933f-51055167efc3",
        "circleid": "ee467177-2400-4e1b-b29f-52a6e4793659",
        "内部服务": "c1cf2b83-c8f6-4be5-b4e5-c73edca0789e"
    }
    let url = `/res/HCS/Execute`
    let strPar = JSON.stringify(datapar)
    //用JS代码方式调用API服务
    var ret1 = HrsServer.Post(url, strPar)
}
function fun获取当前项目设置的部位(outData入参) {
    let params = {
        "resTypeId": "c854b215-23ac-46fb-9110-330f713c9400",
        "viewId": "e459b32a-b09a-4a49-94d7-1129ae5d219d",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "ef65c48b-495c-4f25-8bda-43d72967ee14",
                "compare": "=",
                "val": outData入参.操作类型
            },
            {
                "relId": "db4955c4-9c2f-4d1f-a8a0-f2bf75f5c934",
                "compare": "=",
                "val": outData入参.按规则计费
            },
            {
                "relId": "29e924a6-5292-4ff7-95f7-710c4949eb6a",
                "compare": "=",
                "val": outData入参.诊疗项目ID
            }
        ]
    }

    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    let lstData = result.Data;
    return lstData;
}

function fun获取部位基础数据(outData入参) {
    //检查项目
    var params = {
        "resTypeId": "fee813e7-2cae-42b9-b6a0-cb3a5fed12b0",
        "viewId": "2da7db4b-bfa8-4fec-874d-476d80687c3b",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "f4d07424-d8dc-4449-9beb-214bb85c42d7",
                "compare": "=",
                "val": outData入参.操作类型
            },
            {
                "relId": "35bd7f8f-b51b-45da-a531-9c1eb6925c97",
                "compare": "=",
                "val": outData入参.按规则计费
            }
        ]
    }

    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    var lstData = result.Data;

    const keynameMap = [
        { id: "分组", name: "a3c5e6ae-a793-4d68-9334-84a041be400c" },
        { id: "部位", name: "182e7750-7d4f-487c-a9f9-81031b466443" },
        { id: "方法", name: "564764bd-f7ed-4480-947b-3604903aa09c" },
        { id: "编码", name: "638d4b37-f1c2-4cca-aac3-8ecf7747baa2" },
        { id: "备注", name: "d988d6e0-e3cf-4869-8f8d-f5bed8a95e25" }
    ];

    const newData = lstData.map(row => {
        const obj = {};
        keynameMap.forEach(({ id, name }) => {
            let value = row[name];

            if (id === "方法" && typeof value === "string" && value.trim()) {
                try {
                    value = JSON.parse(value);
                } catch (e) {
                    console.error("方法 字段 JSON 解析失败：", value);
                }
            }
            obj[id] = value;
        });
        return obj;
    });
    return newData;
}

function fun获取同步的部位数据(selParts, baseParts) {
    //相关结点转换主要针对检查类诊疗项目
    // 1、取出所有选中的部位名称集合
    const selectNames = selParts.map(item => item.detail_name);

    // 2、过滤baseParts，只保留匹配【部位】等于detail_name的数据
    const filterBaseList = baseParts.filter(baseItem => {
        return selectNames.includes(baseItem.部位);
    });

    // 3、循环映射转换成目标输出结构 outLst
    const outLst = filterBaseList.map(baseItem => {
        // 转换方法数组
        const part_method = baseItem.方法.map(mth => {
            return {
                superior_code: mth.上级方法,
                method_code: mth.方法名称,
                method_name: mth.方法名称,
                mutex_method: mth.共选 == 1 ? 0 : 1,
                use_contrast_medium: mth.是否造影
            };
        });

        return {
            part_code: baseItem.编码,
            part_name: baseItem.部位,
            part_group: baseItem.分组,
            part_method: part_method
        };
    });

    return outLst;
}

function fun获取中医外治类型选串() {
    let params = { "resTypeId": "af92b829-026d-4705-a8cf-53ced1313044", "viewId": "bbad831e-666a-4339-844c-17cccea17625", "row": 0, "source": "资源类型", "matching": [] }
    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    var lstData = result.Data;
    let nodeKey = "01a0804b-0ea6-7baf-ade3-4b39cea749ce";
    let nodeCode = "01a0804b-0ea6-7276-9e93-66361b946f6c";
    const strOut = lstData.map(item => item[nodeKey] + "|" + item[nodeCode] + "-" + item[nodeKey]).join(',');
    return strOut;
}

window.fun经络穴位区域连动参数 = function () {
    var str类型 = _界面控件._给药大类.val();
    var params = {
        "resTypeId": "d02fe9bd-a20e-475e-b642-45bcb518fd86", "viewId": "adfbc2e5-27d1-4b30-b707-925dfa73e71e", "row": 0, "source": "资源类型", "matching": [{
            "relId": "01a08050-924c-7e26-a93b-ab17a8f84b01", "compare": "=",
            "val": str类型
        }]
    }
    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    var lstData = result.Data;

    const outLst = lstData.map(baseItem => {
        let 穴位 = JSON.parse(baseItem["01a08050-924e-73a4-b2ac-f695e3351162"]);
        baseItem.穴位 = 穴位;
        const part_method = 穴位.map(mth => {
            return {
                "序号": 0,
                "上级方法": "",
                "方法名称": mth.name,
                "共选": 1,
                "是否造影": 0,
                "是否勾选": 0
            };
        });
        return {
            分组: baseItem["01a08050-924e-73cc-be66-fe237608d78c"],
            部位: baseItem["01a08050-924e-7fcd-aa13-60319ee8af65"],
            备注: baseItem["01a08050-924f-77fc-b0b9-214029a2ab26"],
            方法: part_method
        };
    });

    //弹出选择器界面的参数构建
    var outData = { listAll: [], listSel: [] }
    outData.listAll = [{
        "分组": "01-头部",
        "部位": "颅脑",
        "方法": [
            {
                "序号": 2,
                "上级方法": "",
                "方法名称": "切线位",
                "共选": 1,
                "是否造影": 0,
                "是否勾选": 0
            }
        ],
        "备注": null
    }];

    outData.listAll = outLst;
    outData.lstData = lstData;

    outData.listSel = [{
        "方法": "切线位",
        "上级方法": null,
        "部位": "头颅"
    }];

    let selTemp = $('div[data-id="com_ccf8i8npep"]')[0].firstElementChild.data;

    var selTempCvt = [];

    selTemp.map(item => {
        let strSel = item["01a0812f-ecd5-7499-9948-8c241426fab2"];
        if (strSel) {
            strSel.split(',').map(sel => {
                selTempCvt.push(
                    {
                        "方法": sel,
                        "上级方法": null,
                        "部位": item["01a0812f-ecd4-7bd8-90b8-3bf0fa9f59c2"]
                    }
                );
            });
        }
    });
    outData.listSel = selTempCvt;
    return outData;
}

window.fun刷新经络穴位缓存 = function (dataAll, selData) {

    //选择后加载到界面
    debugger;
    var lstData = dataAll.lstData;
    var dataModel =
    {
        "resource_detail_id": "大肠经",//生成GUID，经络
        "resource_view_id": "ec275425-4ced-43cf-af69-352542137d2b",
        "resource_type_id": "c6de15cc-7dcf-4e47-ac3e-20db0366c882",
        "resource_source_type": "bde66990-68c9-4674-80ba-7605e46aa239",
        "detail_name": "大肠经",
        "is_edit": true,
        "01a0812f-eccb-759e-946c-0d5b8bd91823": "背部",//分组
        "01a0812f-ecd4-7bd8-90b8-3bf0fa9f59c2": "大肠经",//经络
        "01a0812f-ecd5-7499-9948-8c241426fab2": "关元",//已选穴位
        "01a0812f-ecd4-7e40-899f-6e338dc442cf": "[{\"name\":\"百合\",\"id\":\"f74d0bee-9cee-4c31-9dff-89d9ab865600\"},{\"name\":\"关元\",\"id\":\"d86d2614-1dcd-4a54-8339-6870ecf92fe8\"},{\"name\":\"少冲\",\"id\":\"be42de7c-fe0e-4f68-9473-91405019baab\"},{\"name\":\"大阳\",\"id\":\"c78329b8-244e-4601-9f00-284bfb3c1d13\"}]",
        "01a08131-76ed-7ef3-8c4a-6effdb03c402": "测试数据89",//备注
        "01a0812f-ecc7-7497-b30a-27ee6317df09": "针灸"//类型
    }
    var strModel = JSON.stringify(dataModel);
    var dataModels = [];

    selData.map(item => {
        let oneModel = JSON.parse(strModel)
        oneModel.resource_detail_id = item["部位"];
        oneModel.detail_name = oneModel.resource_detail_id;
        oneModel["01a0812f-eccb-759e-946c-0d5b8bd91823"] = item["分组"];
        oneModel["01a0812f-ecd4-7bd8-90b8-3bf0fa9f59c2"] = item["部位"];
        oneModel["01a08131-76ed-7ef3-8c4a-6effdb03c402"] = item["备注"];
        oneModel["01a0812f-ecd5-7499-9948-8c241426fab2"] = item["已选方法"].filter(mth => mth.方法 != "on").map(mth => mth.方法).join(',');
        oneModel["01a0812f-ecd4-7e40-899f-6e338dc442cf"] = lstData.filter(baseItem => baseItem["01a08050-924e-7fcd-aa13-60319ee8af65"] == oneModel.resource_detail_id)[0]["01a08050-924e-73a4-b2ac-f695e3351162"];
        dataModels.push(oneModel);
    });

    $('div[data-id="com_ccf8i8npep"]')[0].firstElementChild.data = dataModels;
}

function fun初始加载经络穴位() {
    //修改项目时才加载
    var params = {
        "resTypeId": "c6de15cc-7dcf-4e47-ac3e-20db0366c882", "viewId": "ec275425-4ced-43cf-af69-352542137d2b", "row": 0, "source": "资源类型", "matching": [{
            "relId": "01a0812f-ecd5-7db4-83fe-667e86ca2bf6", "compare": "=",
            "val": _界面控件._参数._诊疗项目id
        }]
    }
    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    var lstData = result.Data;
    $('div[data-id="com_ccf8i8npep"]')[0].firstElementChild.data = result.Data;
}

function fun获取保存经络穴位(objItem) {
    //保存数据时获中医治疗类的穴位信息
    debugger
    var outData = {}
    outData.功能 = 1;
    outData.项目ID = objItem.记录id;
    outData.类型 = objItem.中医类型;
    outData.经络列表 = [];
    let selTemp = $('div[data-id="com_ccf8i8npep"]')[0].firstElementChild.data;

    selTemp.map(item => {
        let strSel = item["01a0812f-ecd5-7499-9948-8c241426fab2"];
        let one经络 = {}
        one经络.经络名称 = item["01a0812f-ecd4-7bd8-90b8-3bf0fa9f59c2"];
        one经络.默认穴位列表 = [];
        if (strSel) {
            strSel.split(',').map(sel => {
                one经络.默认穴位列表.push({ "穴位名称": sel });
            });
        }
        outData.经络列表.push(one经络);
    });
    return outData;
}

function fun获取诊疗附加属性列表(ctype, classid, citemid) {
    let params = {
        "resTypeId": "c0eee0e4-8a0b-4d3e-9b60-df2a42998cb9",
        "viewId": "01a09ec8-197c-73a8-9642-07f91749f16b",
        "row": 0,
        "source": "资源类型",
        "matching": [
            {
                "relId": "01a09ec8-1601-7d47-b394-58f2abe35ed8",
                "compare": "=",
                "val": classid //分类ID
            },
            {
                "relId": "01a09ec8-1602-7050-a5e2-c977e39e1999",
                "compare": "=",
                "val": citemid //项目ID
            },
            {
                "relId": "01a09ec8-1602-7e4b-9b47-4a1f464ff9cf",
                "compare": "=",
                "val": ctype //诊疗类别
            }
        ]
    }
    const result = HrsServer.Post(
        "/api/FormalResourceDetailRel/GetResourceDetailRelByResTypeIdAndViewId",
        JSON.stringify(params)
    );
    $('div[data-id="com_r544l8hrr8"]')[0].firstElementChild.data = result.Data;
    if (result.Data.length > 0) {
        return true;
    }
    return false;
}

function fun获取诊疗附加属性保存数据() {
    let lstData = $('div[data-id="com_r544l8hrr8"]')[0].firstElementChild.data;
    let outData = [];
    lstData.map(item => {
        if (item["01a09ec8-15fe-7a10-af75-0d09f17dcc39"] > 0) {
            outData.push({
                属性id: item["01a09ec8-15fe-7a10-af75-0d09f17dcc39"],
                属性名: item["01a09ec8-1600-753f-b06a-f29a0f1ed826"],
                显示值: item["01a09ec8-1601-708e-9f41-f8b9c2447177_Name"],
            })
        }
    });
    return outData;
}

window.CheckBeforeSave = function () {
    var parData = {}
    parData.诊疗类别 = _界面控件._诊疗类别.val();
    if (parData.诊疗类别 == "C") {
        parData.标本部位 = _界面控件._检验标本.val();
        if (!parData.标本部位 || parData.标本部位 == "") {
            layer.msg("检验项目必须设置默认标本部位!");
            return;
        }
    }
    return { "OK": 1 };
}

//获取登陆相关信息
function readClientContext() {
    const ctx = { machineName: "", userName: "", orgId: "" };

    function safeParse(key) {
        const raw = sessionStorage.getItem(key);
        if (!raw) return null;
        try {
            const val = JSON.parse(raw);
            return (val && typeof val === "object") ? val : null;
        } catch (e) {
            console.warn("[readClientContext] 解析失败：" + key, e);
            return null;
        }
    }

    const clientInfo = safeParse("ClientInfo");
    if (clientInfo && clientInfo.machinename) {
        ctx.machineName = String(clientInfo.machinename);
    }

    const userInfo = safeParse("UserBaseInfo");
    if (userInfo) {
        const first = Array.isArray(userInfo) ? userInfo[0] : userInfo;
        // 后台字段名为中文，此处保留原键名
        if (first && first["用户名"]) {
            ctx.userName = String(first["用户名"]);
        }
    }

    const orgInfo = safeParse("UserOrgInfo");
    if (orgInfo && orgInfo.OrgId) {
        ctx.orgId = String(orgInfo.OrgId);
    }

    return ctx;
}