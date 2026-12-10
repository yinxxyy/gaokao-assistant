/* 专业查询：完整 2012 个专业，数据来自 data/majors_data.js（离线内联） */
(function () {
  'use strict';
  var FULL = window.MAJORS_FULL || {};
  var S = { level: '本科', category: 'all', sub: 'all', query: '', page: 1, size: 30 };
  var rows = [];
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function data() { return FULL[S.level] || []; }

  function init() {
    if (!$('mjLevelTabs')) return;
    var tabs = $('mjLevelTabs').querySelectorAll('[data-level]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].onclick = (function (t) {
        return function () { setLevel(t.getAttribute('data-level')); };
      })(tabs[i]);
    }
    $('mjSearch').oninput = function () { S.query = this.value.trim().toLowerCase(); S.page = 1; render(); };
    $('mjCategory').onchange = function () { S.category = this.value; S.sub = 'all'; S.page = 1; fillSub(); render(); };
    $('mjSub').onchange = function () { S.sub = this.value; S.page = 1; render(); };
    $('mjList').onclick = function (e) {
      var t = e.target.closest ? e.target.closest('[data-name]') : null;
      if (t) openDetail(decodeURIComponent(t.getAttribute('data-name')), t.getAttribute('data-level'));
    };
    $('mjPage').onclick = function (e) {
      var t = e.target.closest ? e.target.closest('[data-page]') : null;
      if (t) {
        S.page = parseInt(t.getAttribute('data-page'), 10) || 1;
        render();
        if ($('mjList').scrollIntoView) $('mjList').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    $('mjModalClose').onclick = closeModal;
    $('mjModal').onclick = function (e) { if (e.target === this) closeModal(); };
    setLevel('本科');
  }

  function setLevel(level) {
    S.level = level; S.category = 'all'; S.sub = 'all'; S.page = 1; S.query = '';
    var tabs = $('mjLevelTabs').querySelectorAll('[data-level]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].className = 'mj-tab' + (tabs[i].getAttribute('data-level') === level ? ' active' : '');
    }
    $('mjSearch').value = '';
    fillCat(); fillSub(); render();
  }

  function fillCat() {
    var cats = [], counts = {};
    data().forEach(function (m) { if (cats.indexOf(m.c) < 0) cats.push(m.c); counts[m.c] = (counts[m.c] || 0) + 1; });
    var html = '<option value="all">全部门类 (' + cats.length + ')</option>';
    cats.forEach(function (c) { html += '<option value="' + esc(c) + '">' + esc(c) + ' (' + counts[c] + ')</option>'; });
    $('mjCategory').innerHTML = html; $('mjCategory').value = 'all';
  }

  function fillSub() {
    var subs = [], counts = {};
    data().forEach(function (m) {
      if (S.category === 'all' || m.c === S.category) {
        if (subs.indexOf(m.s) < 0) subs.push(m.s);
        counts[m.s] = (counts[m.s] || 0) + 1;
      }
    });
    var html = '<option value="all">全部大类 (' + subs.length + ')</option>';
    subs.forEach(function (s) { html += '<option value="' + esc(s) + '">' + esc(s) + ' (' + counts[s] + ')</option>'; });
    $('mjSub').innerHTML = html; $('mjSub').value = 'all';
  }

  function render() {
    var q = S.query;
    rows = data().filter(function (m) {
      if (S.category !== 'all' && m.c !== S.category) return false;
      if (S.sub !== 'all' && m.s !== S.sub) return false;
      if (q) {
        var str = (m.n + ' ' + m.c + ' ' + m.s + ' ' + (m.desc || '') + ' ' + (m.code || '') + ' ' + (m.careers || '')).toLowerCase();
        if (str.indexOf(q) < 0) return false;
      }
      return true;
    });
    var pages = Math.ceil(rows.length / S.size) || 1;
    if (S.page > pages) S.page = pages;
    var list = rows.slice((S.page - 1) * S.size, S.page * S.size);
    $('mjCount').textContent = '共找到 ' + rows.length + ' 个专业' + (q ? '（搜索：' + S.query + '）' : '') + '，第 ' + S.page + '/' + pages + ' 页';
    if (!list.length) {
      $('mjList').innerHTML = '<div class="mj-empty">未找到匹配的专业，请调整筛选条件</div>';
    } else {
      $('mjList').innerHTML = list.map(function (m) {
        var code = m.code ? '<span class="mj-code">' + esc(m.code) + '</span>' : '';
        var dur = m.duration ? ' · ' + (String(m.duration).indexOf('.') >= 0 ? parseFloat(m.duration) : m.duration) + '年' : '';
        var deg = m.degree ? ' · ' + esc(m.degree) : '';
        return '<div class="mj-item" data-name="' + encodeURIComponent(m.n) + '" data-level="' + esc(m.lv) + '">' +
          '<div class="mj-name">' + code + esc(m.n) + '</div>' +
          '<div class="mj-meta">' + esc(m.lv) + ' · ' + esc(m.c) + ' · ' + esc(m.s) + dur + deg + '</div>' +
          '<div class="mj-desc">' + esc((m.desc || m.goal || '').substring(0, 80) || '暂无简介') + '</div></div>';
      }).join('');
    }
    $('mjPage').innerHTML = pagination(pages);
  }

  function pagination(pages) {
    if (pages <= 1) return '';
    var h = '';
    if (S.page > 1) h += '<button data-page="' + (S.page - 1) + '">上一页</button>';
    var st = Math.max(1, S.page - 3), en = Math.min(pages, S.page + 3);
    if (st > 1) { h += '<button data-page="1">1</button>'; if (st > 2) h += '<span>…</span>'; }
    for (var i = st; i <= en; i++) h += '<button data-page="' + i + '"' + (i === S.page ? ' class="on"' : '') + '>' + i + '</button>';
    if (en < pages) { if (en < pages - 1) h += '<span>…</span>'; h += '<button data-page="' + pages + '">' + pages + '</button>'; }
    if (S.page < pages) h += '<button data-page="' + (S.page + 1) + '">下一页</button>';
    return h;
  }

  function openDetail(name, level) {
    var arr = FULL[level] || [], m = null;
    for (var i = 0; i < arr.length; i++) if (arr[i].n === name) { m = arr[i]; break; }
    if (!m) return;
    var h = '<div class="mj-detail"><h2>' + esc(m.n) + '</h2>' +
      '<div class="mj-tags"><span>' + esc(m.lv) + '</span><span>' + esc(m.c) + '</span><span>' + esc(m.s) + '</span></div><table class="mj-info">';
    function row(k, v) { if (v !== undefined && v !== null && v !== '') h += '<tr><th>' + k + '</th><td>' + esc(v) + '</td></tr>'; }
    row('专业代码', m.code); row('学历层次', m.lv); row('门类', m.c); row('大类', m.s);
    if (m.duration) row('学制', (String(m.duration).indexOf('.') >= 0 ? parseFloat(m.duration) : m.duration) + '年');
    row('学位', m.degree);
    if (m.school_count && m.school_count !== '0') row('开设院校', '约' + m.school_count + '所');
    if (m.difficulty) row('学习难度', '★'.repeat(Math.round(parseFloat(m.difficulty))) + ' (' + m.difficulty + '/5)');
    if (m.hot && m.hot !== '0') row('专业热度', m.hot);
    h += '</table>';
    function sec(t, v) { if (v) h += '<h3>' + t + '</h3><p>' + esc(v) + '</p>'; }
    sec('培养目标', m.goal); sec('专业简介', m.desc); sec('主要课程', m.courses);
    sec('就业方向', m.careers); sec('就业职位', m.positions); sec('适合学生', m.suitable); sec('考研方向', m.postgraduate);
    if (m.salary) h += '<h3>薪资水平</h3><p class="mj-salary">' + esc(m.salary) + '</p>';
    h += '</div>';
    $('mjModalBody').innerHTML = h;
    $('mjModal').classList.add('show');
  }

  function closeModal() { $('mjModal').classList.remove('show'); }
  init();
})();
