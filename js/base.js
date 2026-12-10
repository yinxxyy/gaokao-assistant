/* 基础信息设置页逻辑：学校开设选科组合 + 各科成绩录入 */
(function () {
  'use strict';
  var E = window.Engine;
  var el = function (id) { return document.getElementById(id); };

  // 3+1+2 的 12 种组合（按原站截图顺序）
  var COMBOS = [
    '历史+化学+地理', '历史+化学+政治', '历史+化学+生物', '历史+地理+政治',
    '历史+地理+生物', '历史+政治+生物', '物理+化学+地理', '物理+化学+政治',
    '物理+化学+生物', '物理+政治+地理', '物理+生物+地理', '物理+生物+政治'
  ];
  var SCORE_SUBJECTS = [
    ['语文', 'chinese'], ['数学', 'math'], ['外语', 'english'],
    ['物理', 'physics'], ['化学', 'chemistry'], ['生物', 'biology'],
    ['政治', 'politics'], ['历史', 'history'], ['地理', 'geography']
  ];

  E.syncDone();
  var p = E.progress();
  el('steps').innerHTML = step(1, '基础信息设置', p.base, true) + line() +
    step(2, '多元测评中心', p.tests === 4, p.base && p.tests < 4) + line() +
    step(3, '个人意向设置', p.intent, p.intent) + line() +
    step(4, '选科分析报告', false, p.all);

  var base = E.getBase() || {};
  var combos = (base.combos || []).slice();
  var scores = Object.assign({}, base.scores || {});

  // 渲染组合多选
  el('comboGrid').innerHTML = COMBOS.map(function (c) {
    var on = combos.indexOf(c) >= 0;
    return '<label class="combo-cell"><span>' + c + '</span>' +
      '<input type="checkbox" value="' + c + '"' + (on ? ' checked' : '') + '></label>';
  }).join('');

  // 渲染成绩输入
  el('scoreGrid').innerHTML = SCORE_SUBJECTS.map(function (s) {
    return '<div class="score-cell"><label>' + s[0] + '</label>' +
      '<input type="number" min="0" max="750" step="0.5" data-key="' + s[1] +
      '" placeholder="请输入成绩" value="' + (scores[s[1]] !== undefined ? scores[s[1]] : '') + '"></div>';
  }).join('');

  // 组合保存
  el('saveCombo').addEventListener('click', function () {
    combos = [];
    Array.prototype.forEach.call(el('comboGrid').querySelectorAll('input:checked'), function (c) { combos.push(c.value); });
    if (!combos.length) { alert('请至少选择一种学校开设的选科组合。'); return; }
    E.setBase({ combos: combos, scores: scores });
    refreshStatus();
    alert('学校开设选科组合已保存，共 ' + combos.length + ' 种。');
  });

  // 成绩输入变化时启用保存按钮
  el('scoreGrid').addEventListener('input', function () { el('saveScore').disabled = false; });
  el('saveScore').addEventListener('click', function () {
    var filled = 0;
    Array.prototype.forEach.call(el('scoreGrid').querySelectorAll('input'), function (inp) {
      var v = inp.value.trim();
      if (v !== '') { scores[inp.getAttribute('data-key')] = Number(v); filled++; }
      else { delete scores[inp.getAttribute('data-key')]; }
    });
    if (!filled) { alert('请至少填写一科成绩。'); return; }
    E.setBase({ combos: combos, scores: scores });
    el('saveScore').disabled = true;
    refreshStatus();
    alert('各科成绩已保存。');
  });

  function refreshStatus() {
    var b = E.getBase() || {};
    var hasCombo = (b.combos || []).length > 0;
    var hasScore = Object.keys(b.scores || {}).length > 0;
    var txt = [];
    txt.push(hasCombo ? '学校开设选科组合：已保存 ' + b.combos.length + ' 种' : '学校开设选科组合：未保存');
    txt.push(hasScore ? '各科成绩：已保存 ' + Object.keys(b.scores).length + ' 科' : '各科成绩：未保存');
    el('statusText').textContent = txt.join('　|　') + (hasCombo && hasScore ? '　两项必做均已完成，可进入下一步。' : '');
    el('baseNextBtn').style.display = hasCombo && hasScore ? 'inline-block' : 'none';
  }
  refreshStatus();

  function step(n, t, done, active) {
    return '<div class="step ' + (done ? 'done' : '') + (active ? ' active' : '') + '"><span class="num">' +
      (done ? '✓' : n) + '</span><span>' + t + '</span><span class="state">' +
      (done ? '已完成' : (n === 4 ? '未生成' : '未完成')) + '</span></div>';
  }
  function line() { return '<div class="step-line"></div>'; }
})();
