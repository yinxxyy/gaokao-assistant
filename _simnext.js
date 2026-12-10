/* 离线模拟：验证“未作答不能进入下一题” */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

function makeEl(id) {
  return {
    id, textContent: '', className: '', href: '', disabled: false, style: {}, _h: {}, children: [],
    classList: { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); } },
    addEventListener(ev, fn) { this._h[ev] = fn; },
    appendChild(c) { this.children.push(c); },
    get innerHTML() { return this._html || ''; },
    set innerHTML(v) { this._html = v; if (v === '') this.children = []; },
    scrollIntoView() {}, focus() {}
  };
}
const ids = ['asTitle', 'asDesc', 'progressInner', 'questionText', 'chooseList', 'prevBtn',
  'testNextBtn', 'nextBtn2', 'finishBtn', 'tipLine'];
const els = {};
ids.forEach(i => els[i] = makeEl(i));

const store = {};
const bank = { name: '测试', desc: '', items: [1, 2, 3].map(n => ({ t: '题' + n, opts: [{ l: 'A' }, { l: 'B' }] })) };
const E = {
  BANK: { holland: bank }, SUBJECT_NAME: {},
  syncDone() {}, resetTest() {}, markDone() {},
  getAnswers() { return store; }, setAnswer(t, i, v) { store[i] = v; }
};
const location = { search: '?type=holland', href: '', replace() {} };
const window = { Engine: E };
const document = {
  getElementById: id => els[id] || (els[id] = makeEl(id)),
  createElement: () => makeEl('btn')
};
const ctx = vm.createContext({ window, document, location, URLSearchParams, setTimeout, clearTimeout, console });
vm.runInContext(fs.readFileSync(path.join(__dirname, 'js/test.js'), 'utf8'), ctx, { filename: 'test.js' });

const checks = [];
const ck = (n, ok, x) => checks.push((ok ? 'PASS ' : 'FAIL ') + n + (x ? ' | ' + x : ''));
const next = () => els.testNextBtn._h.click();
const progress = () => els.progressInner.textContent;

(async () => {
  ck('初始第1题', progress() === '1/3', progress());
  next();
  ck('未答点下一题被拦截', progress() === '1/3' && els.tipLine.textContent.indexOf('请先选择本题答案') >= 0, progress() + ' / ' + els.tipLine.textContent);

  els.chooseList.children[0]._h.click();
  await new Promise(r => setTimeout(r, 220));
  ck('选择后自动进入第2题', progress() === '2/3', progress());

  next();
  ck('第2题未答被拦截', progress() === '2/3', progress());
  els.chooseList.children[0]._h.click();
  await new Promise(r => setTimeout(r, 220));
  ck('进入第3题', progress() === '3/3', progress());

  next();
  ck('最后题未答不提交', location.href === '' && els.tipLine.textContent.indexOf('请先选择本题答案') >= 0, location.href);
  els.chooseList.children[0]._h.click();
  next();
  ck('答完提交跳转报告', location.href.indexOf('asReport.html?type=holland') >= 0, location.href);

  console.log(checks.join('\n'));
  process.exit(checks.some(c => c.startsWith('FAIL')) ? 1 : 0);
})();
