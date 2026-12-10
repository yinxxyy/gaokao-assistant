/* 答题页交互逻辑 */
(function () {
  'use strict';
  var E = window.Engine;
  var params = new URLSearchParams(location.search);
  E.syncDone();
  var type = params.get('type') || 'holland';
  // 从测评中心进入（去测评/重测）时清空重来；刷新页面（无参数）保留进度
  if (params.get('fresh') === '1' || params.get('reset') === '1') E.resetTest(type);
  var bank = E.BANK[type];
  if (!bank) { location.replace('selection.html'); return; }

  var answers = E.getAnswers(type);
  var idx = 0;
  var navLock = false;
  var tipTimer = null;
  var el = function (id) { return document.getElementById(id); };

  function isValidAnswer(v) { return v !== undefined && v !== null && v !== ''; }
  function currentAnswered() { return isValidAnswer(E.getAnswers(type)[idx]); }
  function setNextEnabled(enabled) {
    [el('testNextBtn'), el('nextBtn2')].forEach(function (b) {
      if (!b) return;
      b.style.opacity = enabled ? '' : '0.5';
      b.style.cursor = enabled ? '' : 'not-allowed';
      b.style.pointerEvents = enabled ? '' : 'none';
    });
  }
  function warnUnanswered() {
    var tip = el('tipLine');
    var old = tip.textContent;
    if (tipTimer) clearTimeout(tipTimer);
    tip.textContent = '请先选择本题答案，再进入下一题';
    tip.style.color = '#d71718';
    el('chooseList').classList.add('warn');
    tipTimer = setTimeout(function () {
      tip.textContent = old;
      tip.style.color = '';
      el('chooseList').classList.remove('warn');
      tipTimer = null;
    }, 1500);
  }

  function render() {
    var total = bank.items.length;
    var item = bank.items[idx];
    el('asTitle').textContent = bank.name;
    el('asDesc').textContent = bank.desc;
    var pct = Math.round((idx + 1) / total * 100);
    el('progressInner').style.width = pct + '%';
    el('progressInner').textContent = (idx + 1) + '/' + total;

    var q = el('questionText');
    var list = el('chooseList');
    list.innerHTML = '';

    if (bank.scale === 'mbti') {
      q.textContent = item.t || '请选择更像自己的一项：';
      [item.a, item.b].forEach(function (opt, i) {
        var v = i === 0 ? 'a' : 'b';
        var btn = document.createElement('div');
        btn.className = 'choose-btn letter' + (answers[idx] === v ? ' active' : '');
        btn.textContent = opt.t;
        btn.addEventListener('click', function () { choose(v); });
        list.appendChild(btn);
      });
    } else {
      q.textContent = item.t;
      (item.opts || []).forEach(function (opt, i) {
        var btn = document.createElement('div');
        btn.className = 'choose-btn' + (answers[idx] === i ? ' active' : '');
        btn.textContent = opt.l;
        btn.addEventListener('click', function () { choose(i); });
        list.appendChild(btn);
      });
    }

    el('prevBtn').className = 'step-btn' + (idx === 0 ? ' disabled' : '');
    var next = el('testNextBtn');
    if (idx === total - 1) {
      next.textContent = '提交测评';
      next.href = 'javascript:void(0)';
    } else {
      next.textContent = '下一题 ›';
      next.href = 'javascript:void(0)';
    }
    setNextEnabled(currentAnswered());
  }

  function answeredCountFromStore() {
    // 直接读取 localStorage 中的实际作答，避免内存数组与存储不同步
    var saved = E.getAnswers(type);
    var n = 0;
    for (var i = 0; i < bank.items.length; i++) {
      if (saved[i] !== undefined && saved[i] !== null) n++;
    }
    return n;
  }

  function tryFinish() {
    var n = answeredCountFromStore();
    if (n >= bank.items.length) {
      E.markDone(type);
      el('tipLine').textContent = '测评已完成（' + n + '/' + bank.items.length + '）！可查看报告或直接返回测评中心。';
      el('finishBtn').textContent = '查看测评报告';
      return true;
    }
    el('tipLine').textContent = '已作答 ' + n + '/' + bank.items.length + ' 题';
    return false;
  }

  function choose(v) {
    answers[idx] = v;
    E.setAnswer(type, idx, v);
    render();
    tryFinish();
    if (idx < bank.items.length - 1) {
      navLock = true;
      setTimeout(function () { idx++; render(); navLock = false; }, 160);
    }
  }

  function goNext() {
    if (navLock) return;
    if (!currentAnswered()) { warnUnanswered(); return; }
    if (idx < bank.items.length - 1) { idx++; render(); }
    else { submit(); }
  }
  function goPrev() { if (idx > 0) { idx--; render(); } }
  el('prevBtn').addEventListener('click', goPrev);
  el('testNextBtn').addEventListener('click', goNext);
  el('nextBtn2').addEventListener('click', goNext);
  el('finishBtn').addEventListener('click', submit);

  function missingList() {
    var saved = E.getAnswers(type);
    var missing = [];
    for (var i = 0; i < bank.items.length; i++) {
      if (saved[i] === undefined || saved[i] === null) missing.push(i + 1);
    }
    return missing;
  }

  function submit() {
    if (!currentAnswered()) { warnUnanswered(); return; }
    var missing = missingList();
    if (missing.length) {
      el('tipLine').textContent = '还有 ' + missing.length + ' 题未作答（第 ' +
        missing.slice(0, 8).join('、') + (missing.length > 8 ? '…' : '') +
        ' 题），请完成后再提交。';
      return;
    }
    E.markDone(type);
    location.href = 'asReport.html?type=' + type;
  }

  render();
  tryFinish();
})();
