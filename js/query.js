/* 选科查询页逻辑 */
(function () {
  'use strict';
  var D = window.SITE_DATA, E = window.Engine;
  var el = function (id) { return document.getElementById(id); };
  var tab = new URLSearchParams(location.search).get('tab') === 'major' ? 'major' : 'school';
  var base = E.getBase() || {};
  el('provChip').textContent = base.province || '河南';
  el('gradeTag').textContent = (base.year || '2027') + '届';

  function setTab(t) {
    tab = t;
    document.querySelectorAll('.tab').forEach(function (n) {
      n.classList.toggle('active', n.getAttribute('data-tab') === t);
    });
    doSearch();
  }
  document.querySelectorAll('.tab').forEach(function (n) {
    n.addEventListener('click', function () { setTab(n.getAttribute('data-tab')); });
  });

  function doSearch() {
    var kw = el('qInput').value.trim();
    var list = D.MAJORS.filter(function (m) {
      if (!kw) return true;
      if (tab === 'school') return m.s.indexOf(kw) >= 0 || m.m.indexOf(kw) >= 0;
      return m.m.indexOf(kw) >= 0 || m.s.indexOf(kw) >= 0;
    });
    el('qTotal').textContent = list.length;
    el('qEmpty').style.display = list.length ? 'none' : 'block';
    el('qBody').innerHTML = list.map(function (m) {
      return '<tr><td>' + m.s + '</td><td>' + m.m + '</td><td>' + m.first + '</td><td>' + m.second + '</td></tr>';
    }).join('');
  }
  el('qBtn').addEventListener('click', doSearch);
  el('qInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') doSearch(); });
  setTab(tab);
})();
