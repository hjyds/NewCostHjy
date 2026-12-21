/*
* 成套目录（类型16）浏览
*
* 模块：成套目录（全院 / 科室 / 人员）类型=16 目录树浏览
*
* 作者：
*
* 说明：页面脚本，由 Views/SetsCatalog/Tree16.cshtml 引用
*
* 创建时间：2026-12-17
*
* 版权：重庆中联信息产业有限责任公司
*/
(function () {
    var API_TREE = '/api/SetsCatalogApi/GetTree16';
    var API_BIZ = '/api/SetsCatalogApi/GetTree16Detail';
    var PAGE_SIZE = 50;

    // 三个根的口径说明（与 Zl_诊疗分类目录_目录树重整_v1 的建树规则一致）
    var KIND = {
        '01': '全院成套（2 层）：根 → 分类。只取明细里实际出现的分类，不展开分类的上下级。',
        '02': '科室成套（3 层）：根 → 科室（名称 + 部门编码）→ 分类。'
            + '科室节点带 <b>科室ID</b>；一个项目挂 N 个科室，这 N 个科室下都会出现该项目对应的分类。',
        '03': '人员成套（3 层）：根 → 人员（姓名）→ 分类。人员节点带 <b>人员ID</b>。'
    };

    var treeBox = document.getElementById('tree');
    var detailBox = document.getElementById('detail');

    var ROOTS = [];
    var byId = new Map();
    var expanded = new Set();
    var sel = null;
    var q = '';
    var loaded = false;

    function esc(s) {
        return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function post(url, body) {
        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json;charset=utf-8' },
            body: JSON.stringify(body || {})
        }).then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            return r.json();
        }).then(function (j) {
            // 项目有全局 ActionFilter，接口返回会被包装成 { Code, Success, Msg, Data }
            if (j && typeof j === 'object' && j.Code !== undefined) {
                if (j.Code !== 200 || j.Success === false) throw new Error(j.Msg || ('接口错误 Code=' + j.Code));
                if (j.Data !== undefined && j.Data !== null) return j.Data;
            }
            return j;
        });
    }

    function walk(list, fn, depth) {
        (list || []).forEach(function (n) {
            fn(n, depth || 0);
            if (n.Children && n.Children.length) walk(n.Children, fn, (depth || 0) + 1);
        });
    }

    /* ---------- 加载 ---------- */
    function loadTree() {
        treeBox.innerHTML = '<div class="empty">加载中…</div>';
        detailBox.innerHTML = '<div class="empty">加载中…</div>';
        post(API_TREE, {}).then(function (res) {
            if (!res.Ok) {
                treeBox.innerHTML = '<div class="empty">' + esc(res.Msg || '加载失败') + '</div>';
                return;
            }
            ROOTS = res.Roots || [];
            byId = new Map();
            walk(ROOTS, function (n) {
                n.Children = n.Children || [];
                byId.set(n.Id, n);
            });

            document.getElementById('stat').innerHTML =
                '节点 <b>' + (res.Total || 0) + '</b>'
                + ' · 全院分类 <b>' + (res.QyCount || 0) + '</b>'
                + ' · 科室 <b>' + (res.KsDept || 0) + '</b>/分类 <b>' + (res.KsCat || 0) + '</b>'
                + ' · 人员 <b>' + (res.RyPerson || 0) + '</b>/分类 <b>' + (res.RyCat || 0) + '</b>'
                + ' · 明细 <b>' + (res.DetailTotal || 0) + '</b>'
                + (res.Pending ? ' · 未回填 <b>' + res.Pending + '</b>' : '');

            if (!res.Materialized) {
                loaded = false;
                treeBox.innerHTML = '<div class="empty">表里还没有 类型=16 的目录树。<br>'
                    + '先执行《诊疗分类目录_目录树重整_v1》，再点“重新加载”。</div>';
                detailBox.innerHTML = '<div class="empty">等待目录树数据</div>';
                return;
            }

            expanded = new Set();
            ROOTS.forEach(function (n) { expanded.add(n.Id); });
            loaded = true;

            var first = ROOTS.length ? ROOTS[0].Id : null;
            if (sel === null || !byId.has(sel)) sel = first;

            renderTree();
            renderDetail();
        }).catch(function (e) {
            treeBox.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
        });
    }

    /* ---------- 树渲染 ---------- */
    function hit(n, s) {
        if (!s) return true;
        if (String(n.Name || '').toLowerCase().indexOf(s) >= 0) return true;
        if (String(n.Code || '').toLowerCase().indexOf(s) >= 0) return true;
        return (n.Children || []).some(function (c) { return hit(c, s); });
    }

    function renderTree() {
        if (!loaded) return;
        var html = '';
        var draw = function (list, depth) {
            list.forEach(function (n) {
                if (!hit(n, q)) return;
                var ch = n.Children || [];
                var open = q ? true : expanded.has(n.Id);
                html += '<div class="node d' + depth + (sel === n.Id ? ' sel' : '') + '" data-id="' + n.Id + '"'
                    + ' title="' + esc(n.Code) + '  ID:' + n.Id + '"'
                    + ' style="padding-left:' + (10 + depth * 14) + 'px">'
                    + '<span class="caret' + (ch.length ? '' : ' hide') + '">' + (open ? '▾' : '▸') + '</span>'
                    + '<span class="nm"><span class="cd" title="编码">' + esc(n.Code ? '[' + n.Code + ']' : '') + '</span>' + esc(n.Name) + '</span>'
                    + (ch.length ? '<span class="cnt">' + ch.length + '</span>' : '')
                    + '</div>';
                if (ch.length && open) draw(ch, depth + 1);
            });
        };
        draw(ROOTS, 0);
        treeBox.innerHTML = html || '<div class="empty">没有匹配的节点</div>';
    }

    /* ---------- 明细 ---------- */
    function pathOf(n) {
        var parts = [n.Name];
        var p = n.ParentId == null ? null : byId.get(n.ParentId);
        var guard = 0;
        while (p && guard < 20) {
            parts.unshift(p.Name);
            p = p.ParentId == null ? null : byId.get(p.ParentId);
            guard++;
        }
        return parts.join(' / ');
    }

    function renderDetail() {
        if (!loaded) return;
        var n = sel === null ? null : byId.get(sel);
        if (!n) {
            detailBox.innerHTML = '<div class="empty">请在左侧选择一个节点</div>';
            return;
        }
        var ch = n.Children || [];
        var parent = n.ParentId == null ? null : byId.get(n.ParentId);

        var html = '<div class="crumb">' + esc(pathOf(n)) + '</div>'
            + '<h2 class="title">' + esc(n.Name) + '</h2>'
            + '<div class="meta">'
            + '<span>编码 <b>' + esc(n.Code || '—') + '</b></span>'
            + '<span>层级 <b>第 ' + (n.Level || 1) + ' 层</b></span>'
            + '<span>子节点 <b>' + ch.length + '</b></span>'
            + (n.DeptId ? '<span>科室ID <b>' + n.DeptId + '</b></span>' : '')
            + (n.PersonId ? '<span>人员ID <b>' + n.PersonId + '</b></span>' : '')
            + '</div>';

        if (KIND[n.Code]) {
            html += '<div class="card"><h3><span>口径说明</span></h3><div class="tip">' + KIND[n.Code] + '</div></div>';
        }

        html += '<div class="card"><h3><span>节点属性</span></h3><div class="attrs">'
            + '<div class="k">节点 ID</div><div class="v">' + n.Id + '</div>'
            + '<div class="k">编码</div><div class="v brand">' + esc(n.Code || '—') + '</div>'
            + '<div class="k">名称</div><div class="v txt">' + esc(n.Name) + '</div>'
            + '<div class="k">简码</div><div class="v">' + esc(n.SCode || '—') + '</div>'
            + '<div class="k">类型</div><div class="v">16</div>'
            + '<div class="k">上级 ID</div><div class="v">' + (n.ParentId == null ? 'NULL（根）' : n.ParentId) + '</div>'
            + '<div class="k">上级名称</div><div class="v txt">' + esc(parent ? parent.Name : '—') + '</div>'
            + '<div class="k">科室ID</div><div class="v">' + (n.DeptId || '—') + '</div>'
            + '<div class="k">人员ID</div><div class="v">' + (n.PersonId || '—') + '</div>'
            + '<div class="k">建档时间</div><div class="v">' + esc(n.CreateTime || '—') + '</div>'
            + '</div></div>';

        html += '<div class="card"><h3><span>直接子节点（' + ch.length + '）</span>';
        if (ch.length) html += '<span class="link" id="lnkExpand">在树中展开</span>';
        html += '</h3>';
        if (!ch.length) {
            html += '<div class="empty">该节点没有子节点</div>';
        } else {
            html += '<table><thead><tr><th>名称</th><th>编码</th><th>科室ID</th><th>人员ID</th><th>ID</th><th></th></tr></thead><tbody>'
                + ch.map(function (c) {
                    return '<tr><td class="nmt">' + esc(c.Name) + '</td>'
                        + '<td class="code">' + esc(c.Code || '—') + '</td>'
                        + '<td class="ids">' + (c.DeptId || '—') + '</td>'
                        + '<td class="ids">' + (c.PersonId || '—') + '</td>'
                        + '<td class="ids">' + c.Id + '</td>'
                        + '<td><span class="go" data-go="' + c.Id + '">进入</span></td></tr>';
                }).join('')
                + '</tbody></table>';
        }
        html += '</div>';

        html += '<div class="card"><h3><span>项目明细</span><span class="muted" id="bizCnt"></span></h3>'
            + '<div id="bizBox"><div class="empty">加载中…</div></div></div>';

        detailBox.innerHTML = html;

        var lnk = document.getElementById('lnkExpand');
        if (lnk) {
            lnk.onclick = function () {
                expanded.add(n.Id);
                renderTree();
            };
        }
        Array.prototype.forEach.call(detailBox.querySelectorAll('.go'), function (el) {
            el.onclick = function () {
                selectNode(parseInt(el.getAttribute('data-go'), 10));
            };
        });

        loadBiz(n.Id, 1);
    }

    /* ---------- 项目明细（节点及其下级节点下的全部明细） ---------- */
    function loadBiz(nodeId, page) {
        var box = document.getElementById('bizBox');
        if (!box) return;
        box.innerHTML = '<div class="empty">加载中…</div>';

        post(API_BIZ, { NodeId: nodeId, Page: page, PageSize: PAGE_SIZE }).then(function (res) {
            if (!res.Ok) {
                box.innerHTML = '<div class="empty">' + esc(res.Msg || '查询失败') + '</div>';
                return;
            }
            var cnt = document.getElementById('bizCnt');
            if (cnt) {
                cnt.textContent = res.Total
                    ? ('共 ' + res.Total + ' 条 · ' + res.ProjectCount + ' 个项目'
                        + (res.CatCount > 1 ? ' · ' + res.CatCount + ' 个分类' : ''))
                    : '';
            }
            if (!res.Total) {
                box.innerHTML = '<div class="empty">该节点下没有明细</div>';
                return;
            }

            var rows = res.Rows || [];
            var showDept = rows.some(function (r) { return r.DeptName; });
            var showPerson = rows.some(function (r) { return r.PersonName; });

            var h = '<table><thead><tr><th>项目编码</th><th>项目名称</th><th>分类</th>';
            if (showDept) h += '<th>科室</th>';
            if (showPerson) h += '<th>人员</th>';
            h += '<th>适用科室</th><th>分类ID</th></tr></thead><tbody>';

            h += rows.map(function (r) {
                var s = '<tr><td class="code">' + esc(r.Code) + '</td>'
                    + '<td class="nmt">' + esc(r.Name) + '</td>'
                    + '<td>' + esc(r.CatName) + '</td>';
                if (showDept) s += '<td>' + esc(r.DeptName || '—') + '</td>';
                if (showPerson) s += '<td>' + esc(r.PersonName || '—') + '</td>';
                s += '<td>' + esc(r.ApplyDept || '—') + '</td>'
                    + '<td class="ids">' + esc(r.CatId) + '</td></tr>';
                return s;
            }).join('');

            h += '</tbody></table>';

            var pages = Math.ceil(res.Total / res.PageSize);
            if (pages > 1) {
                h += '<div class="pager">'
                    + '<span class="pg' + (res.Page <= 1 ? ' off' : '') + '" data-page="' + (res.Page - 1) + '">上一页</span>'
                    + '<span class="pgi">第 ' + res.Page + ' / ' + pages + ' 页</span>'
                    + '<span class="pg' + (res.Page >= pages ? ' off' : '') + '" data-page="' + (res.Page + 1) + '">下一页</span>'
                    + '</div>';
            }

            box.innerHTML = h;

            Array.prototype.forEach.call(box.querySelectorAll('.pager .pg'), function (el) {
                el.onclick = function () {
                    if (el.className.indexOf('off') >= 0) return;
                    var p = parseInt(el.getAttribute('data-page'), 10);
                    if (p >= 1) loadBiz(nodeId, p);
                };
            });
        }).catch(function (e) {
            box.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
        });
    }

    function selectNode(id) {
        if (!byId.has(id)) return;
        sel = id;
        var p = byId.get(id).ParentId;
        while (p != null && byId.has(p) && !expanded.has(p)) {
            expanded.add(p);
            p = byId.get(p).ParentId;
        }
        renderTree();
        renderDetail();
        var el = treeBox.querySelector('.node.sel');
        if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    }

    /* ---------- 事件 ---------- */
    treeBox.addEventListener('click', function (e) {
        var node = e.target.closest ? e.target.closest('.node') : null;
        if (!node) return;
        var id = parseInt(node.getAttribute('data-id'), 10);
        var n = byId.get(id);
        if (!n) return;
        var ch = n.Children || [];

        if (e.target.classList.contains('caret') && ch.length) {
            if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
            renderTree();
            return;
        }
        if (ch.length && !expanded.has(id)) expanded.add(id);
        sel = id;
        renderTree();
        renderDetail();
    });

    document.getElementById('q').addEventListener('input', function (e) {
        q = (e.target.value || '').trim().toLowerCase();
        renderTree();
    });

    document.getElementById('btnReload').onclick = function () { loadTree(); };

    document.getElementById('btnExpand').onclick = function () {
        walk(ROOTS, function (n) {
            if (n.Children && n.Children.length) expanded.add(n.Id);
        });
        renderTree();
    };

    document.getElementById('btnCollapse').onclick = function () {
        expanded = new Set();
        ROOTS.forEach(function (n) { expanded.add(n.Id); });
        renderTree();
    };

    loadTree();
})();
