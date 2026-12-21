/*
* 成套目录
*
* 模块：成套目录（全院 / 科室 / 人员）
*
* 作者：
*
* 说明：页面脚本，由 Views/SetsCatalog/Index.cshtml 引用
*
* 创建时间：2026-12-15
*
* 版权：重庆中联信息产业有限责任公司
*/
(function () {
    var API_TREE = '/api/SetsCatalogApi/GetTree';
    var API_DETAIL = '/api/SetsCatalogApi/GetDetail';

    var treeBox = document.getElementById('tree');
    var detailBox = document.getElementById('detail');

    var TREE = [];
    var byNodeId = new Map();
    var expanded = new Set(['R1', 'R2', 'R3']);
    var sel = 'R1';
    var q = '';
    var showId = localStorage.getItem('sets_showid') !== '0';
    var page = 1;
    var pageSize = 200;
    var loadingSeq = 0;
    var lastRes = null;

    var COLS = {
        qy: [['编码', 'Code', 'code'], ['项目名称', 'Name', 'nm'], ['分类名称', 'CatName', ''],
             ['分类编码描述', 'CatPathCode', 'path'], ['分类目录描述', 'CatPathName', 'pth2'],
             ['项目ID', 'ProjectId', 'ids'], ['分类ID', 'CatId', 'ids']],
        ks: [['编码', 'Code', 'code'], ['项目名称', 'Name', 'nm'], ['科室名称', 'DeptName', ''],
             ['分类名称', 'CatName', ''], ['适用科室', 'ApplyDept', 'appl'],
             ['分类编码描述', 'CatPathCode', 'path'], ['分类目录描述', 'CatPathName', 'pth2'],
             ['项目ID', 'ProjectId', 'ids'], ['科室ID', 'DeptId', 'ids'], ['分类ID', 'CatId', 'ids']],
        gr: [['编码', 'Code', 'code'], ['项目名称', 'Name', 'nm'], ['姓名', 'PersonName', ''],
             ['分类名称', 'CatName', ''], ['分类编码描述', 'CatPathCode', 'path'],
             ['分类目录描述', 'CatPathName', 'pth2'], ['项目ID', 'ProjectId', 'ids'],
             ['人员ID', 'PersonId', 'ids'], ['分类ID', 'CatId', 'ids']]
    };
    var KIND_NAME = { qy: '全院成套', ks: '科室成套', gr: '人员成套' };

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
            // 本项目有全局 ActionFilter，接口返回会被包装成 { Code, Success, Msg, Data }
            if (j && typeof j === 'object' && j.Code !== undefined) {
                if (j.Code !== 200 || j.Success === false) throw new Error(j.Msg || ('接口错误 Code=' + j.Code));
                if (j.Data !== undefined && j.Data !== null) return j.Data;
            }
            return j;
        });
    }

    function walk(list, fn) {
        list.forEach(function (n) {
            fn(n);
            if (n.children && n.children.length) walk(n.children, fn);
        });
    }

    /* ---------- 树的加载 ---------- */
    function norm(n) {
        return {
            id: n.Id, label: n.Label, kind: n.Kind, cnt: n.Cnt || 0,
            dept: n.DeptId || '', per: n.PersonId || '', cat: n.Cat || '',
            cids: n.Cids || [],
            children: (n.Children || []).map(norm)
        };
    }

    function loadTree() {
        treeBox.innerHTML = '<div class="empty">加载中…</div>';
        detailBox.innerHTML = '<div class="empty">加载中…</div>';
        post(API_TREE, {}).then(function (res) {
            if (!res.Ok) {
                treeBox.innerHTML = '<div class="empty">' + esc(res.Msg || '加载失败') + '</div>';
                return;
            }
            TREE = (res.Roots || []).map(norm);
            byNodeId = new Map();
            walk(TREE, function (n) { byNodeId.set(n.id, n); });
            var t = res.Totals || {};
            document.getElementById('stat').innerHTML =
                '全院 <b>' + (t.Qy || 0) + '</b> · 科室 <b>' + (t.Ks || 0) + '</b>（' + (t.KsDept || 0) + ' 个科室）'
                + ' · 人员 <b>' + (t.Gr || 0) + '</b>（' + (t.GrPerson || 0) + ' 人）';
            if (!byNodeId.has(sel)) sel = 'R1';
            page = 1;
            renderTree();
            renderDetail();
        }).catch(function (e) {
            treeBox.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
        });
    }

    /* ---------- 树渲染 ---------- */
    function hit(n, s) {
        if (!s) return true;
        if (String(n.label).toLowerCase().indexOf(s) >= 0) return true;
        return n.children && n.children.some(function (c) { return hit(c, s); });
    }

    function renderTree() {
        var html = '';
        var draw = function (list, depth) {
            list.forEach(function (n) {
                if (!hit(n, q)) return;
                var ch = n.children || [];
                var open = q ? true : expanded.has(n.id);
                html += '<div class="node d' + depth + (sel === n.id ? ' sel' : '') + '" data-id="' + esc(n.id) + '"'
                    + ' style="padding-left:' + (10 + depth * 14) + 'px">'
                    + '<span class="caret' + (ch.length ? '' : ' hide') + '">' + (open ? '▾' : '▸') + '</span>'
                    + '<span class="nm">' + esc(n.label) + '</span>'
                    + '<span class="cnt">' + n.cnt + '</span></div>';
                if (ch.length && open) draw(ch, depth + 1);
            });
        };
        draw(TREE, 0);
        treeBox.innerHTML = html || '<div class="empty">没有匹配的节点</div>';
        Array.prototype.forEach.call(treeBox.querySelectorAll('.node'), function (el) {
            el.addEventListener('click', function (e) {
                var id = el.getAttribute('data-id');
                var n = byNodeId.get(id);
                if (!n) return;
                var ch = n.children || [];
                if (e.target.classList.contains('caret') && ch.length) {
                    if (expanded.has(id)) expanded.delete(id); else expanded.add(id);
                    renderTree();
                    return;
                }
                if (ch.length && !expanded.has(id)) expanded.add(id);
                if (sel !== id) page = 1;
                sel = id;
                renderTree();
                renderDetail();
            });
        });
    }

    /* ---------- 明细 ---------- */
    function kindOf(n) {
        if (n.kind === 'qycat') return 'qy';
        if (n.kind === 'ksdept' || n.kind === 'kscat') return 'ks';
        if (n.kind === 'grdept' || n.kind === 'grcat') return 'gr';
        return n.kind;
    }

    function crumbs(n) {
        var parts = [n.label];
        if (n.kind === 'kscat') {
            var p = byNodeId.get('K' + n.dept);
            if (p) parts.unshift(p.label);
        }
        if (n.kind === 'grcat') {
            var p2 = byNodeId.get('P' + n.per);
            if (p2) parts.unshift(p2.label);
        }
        var k = kindOf(n);
        if (k === 'qy') parts.unshift('全院成套');
        if (k === 'ks') parts.unshift('科室成套');
        if (k === 'gr') parts.unshift('人员成套');
        return parts.join(' / ');
    }

    function renderDetail() {
        var n = byNodeId.get(sel);
        if (!n) return;
        var kind = kindOf(n);
        var seq = ++loadingSeq;
        detailBox.innerHTML = '<div class="empty">加载中…</div>';
        var req = {
            Root: kind,
            DeptId: n.dept || '',
            PersonId: n.per || '',
            Cids: n.cids || [],
            Page: page,
            PageSize: pageSize
        };
        post(API_DETAIL, req).then(function (res) {
            if (seq !== loadingSeq) return;
            if (!res.Ok) {
                detailBox.innerHTML = '<div class="empty">' + esc(res.Msg || '查询失败') + '</div>';
                return;
            }
            lastRes = res;
            drawDetail(n, kind, res);
        }).catch(function (e) {
            if (seq === loadingSeq) detailBox.innerHTML = '<div class="empty">' + esc(e.message) + '</div>';
        });
    }

    function pagerHtml(total, pgCount) {
        var sizes = [100, 200, 500, 0];
        var opts = sizes.map(function (v) {
            var label = v === 0 ? '全部' : v + ' 条/页';
            return '<option value="' + v + '"' + (pageSize === v ? ' selected' : '') + '>' + label + '</option>';
        }).join('');
        var html = '<div class="pager">';
        if (pageSize > 0) {
            html += '<div>第 <b>' + page + '</b> / ' + pgCount + ' 页</div>';
        } else {
            html += '<div>已全部显示</div>';
        }
        html += '<div class="pgbar">';
        if (pageSize > 0) {
            html += '<button class="tgl" id="pgFirst"' + (page <= 1 ? ' disabled' : '') + '>首页</button>'
                 + '<button class="tgl" id="pgPrev"' + (page <= 1 ? ' disabled' : '') + '>上一页</button>'
                 + '<button class="tgl" id="pgNext"' + (page >= pgCount ? ' disabled' : '') + '>下一页</button>'
                 + '<button class="tgl" id="pgLast"' + (page >= pgCount ? ' disabled' : '') + '>末页</button>';
        }
        html += '<select id="pgSize">' + opts + '</select>'
             + '<span class="stat">共 ' + total + ' 条</span></div></div>';
        return html;
    }

    function drawDetail(n, kind, res) {
        var rows = res.Rows || [];
        var total = res.Total || 0;
        var projCnt = res.ProjectCount || 0;
        var catCnt = res.CatCount || 0;
        var pgCount = pageSize > 0 ? Math.max(1, Math.ceil(total / pageSize)) : 1;
        if (pageSize > 0 && page > pgCount) page = pgCount;

        var cols = COLS[kind].filter(function (c) { return showId || !/ID$/.test(c[0]); });

        var rangeTxt;
        if (!rows.length) rangeTxt = '0';
        else if (pageSize > 0) rangeTxt = ((page - 1) * pageSize + 1) + '-' + ((page - 1) * pageSize + rows.length);
        else rangeTxt = '1-' + rows.length;

        var html = '<div class="crumb">' + esc(crumbs(n)) + '</div>'
            + '<h2 class="title">' + esc(n.label) + '</h2>'
            + '<div class="meta">'
            + '<span>类型 <b>' + (KIND_NAME[kind] || '') + '</b></span>'
            + '<span>记录 <b>' + total + '</b></span>'
            + '<span>项目 <b>' + projCnt + '</b></span>'
            + '<span>分类 <b>' + catCnt + '</b></span>'
            + (n.cids && n.cids.length ? '<span>分类ID <b>' + esc(n.cids.join('、')) + '</b></span>' : '')
            + '</div>'
            + '<div class="card"><h3><span>明细（' + rangeTxt + ' / 共 ' + total + '）</span>'
            + '<button class="tgl' + (showId ? ' on' : '') + '" id="tgid">' + (showId ? '隐藏 ID 列' : '显示 ID 列') + '</button>'
            + '</h3><div class="tb"><table><thead><tr>'
            + cols.map(function (c) { return '<th>' + c[0] + '</th>'; }).join('')
            + '</tr></thead><tbody>';

        if (!rows.length) {
            html += '<tr><td colspan="' + cols.length + '" class="empty">该节点没有明细</td></tr>';
        } else {
            html += rows.map(function (r) {
                return '<tr>' + cols.map(function (c) {
                    return '<td class="' + c[2] + '">' + esc(r[c[1]]) + '</td>';
                }).join('') + '</tr>';
            }).join('');
        }
        html += '</tbody></table></div>';
        if (total > 0) html += pagerHtml(total, pgCount);
        html += '</div>';

        detailBox.innerHTML = html;
        bindDetail(n, kind, pgCount, total);
    }

    function bindDetail(n, kind, pgCount, total) {
        var tg = document.getElementById('tgid');
        if (tg) {
            tg.onclick = function () {
                showId = !showId;
                localStorage.setItem('sets_showid', showId ? '1' : '0');
                drawDetail(n, kind, lastRes);
            };
        }
        var go = function (p) {
            page = p;
            renderDetail();
            detailBox.scrollTop = 0;
        };
        var bf = document.getElementById('pgFirst');
        var bp = document.getElementById('pgPrev');
        var bn = document.getElementById('pgNext');
        var bl = document.getElementById('pgLast');
        if (bf) bf.onclick = function () { go(1); };
        if (bp) bp.onclick = function () { go(Math.max(1, page - 1)); };
        if (bn) bn.onclick = function () { go(page + 1); };
        if (bl) bl.onclick = function () { go(pgCount); };
        var ps = document.getElementById('pgSize');
        if (ps) {
            ps.onchange = function () {
                pageSize = parseInt(ps.value, 10) || 0;
                page = 1;
                renderDetail();
            };
        }
    }

    /* ---------- 事件绑定与初始化 ---------- */
    document.getElementById('q').addEventListener('input', function (e) {
        q = (e.target.value || '').trim().toLowerCase();
        renderTree();
    });

    document.getElementById('btnReload').onclick = function () { loadTree(); };

    loadTree();
})();
