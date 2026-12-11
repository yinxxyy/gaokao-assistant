/* 选科查询页逻辑：统一使用 req（选科要求） */
(function () {
  'use strict';
  var SD = window.SchoolData;
  var el = function (id) { return document.getElementById(id); };
  var MAX_ROWS = 1000;
  document.querySelectorAll('.tab').forEach(function (n) {
    n.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('active'); });
      n.classList.add('active');
      doSearch();
    });
  });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function doSearch() {
    if (!SD) return;
    var kw = el('qInput').value.trim();
    if (!kw) {
      el('qTotal').textContent = '0';
      el('qEmpty').style.display = 'block';
      el('qBody').innerHTML = '';
      return;
    }
    var rows = SD.majorRows(kw);
    el('qTotal').textContent = rows.length;
    el('qEmpty').style.display = rows.length ? 'none' : 'block';
    var show = rows.slice(0, MAX_ROWS);
    el('qBody').innerHTML = show.map(function (r) {
      var o = SD.rowObj(r);
      return '<tr><td>' + esc(o.s) + '<br><span class="g-font-12">' + esc(o.city) + ' · ' + esc(o.type) + ' · ' + esc(o.nature) + '</span></td>' +
        '<td>' + esc(o.m) + '<br><span class="g-font-12">' + esc(o.level) + '</span></td>' +
        '<td>' + esc(o.req || '暂无数据') + '</td></tr>';
    }).join('') + (rows.length > MAX_ROWS ?
      '<tr><td colspan="3" style="text-align:center;color:#909399">结果较多，仅显示前 ' + MAX_ROWS + ' 条，请输入更具体的院校或专业名称</td></tr>' : '');
  }
  el('qBtn').addEventListener('click', doSearch);
  el('qInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch(); });
})();
