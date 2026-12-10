/* 离线模拟：验证移植的三个功能能初始化、渲染和交互 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const dir = __dirname;

function el(id) {
  return {
    id, innerHTML: '', textContent: '', value: '', className: '',
    classList: { s: new Set(), add(c) { this.s.add(c); }, remove(c) { this.s.delete(c); }, contains(c) { return this.s.has(c); } },
    attrs: {}, levels: [], tabs: [],
    getAttribute(k) { return this.attrs[k]; },
    setAttribute(k, v) { this.attrs[k] = v; },
    querySelectorAll(sel) { return sel === '[data-level]' ? this.levels : (sel === '[data-tab]' ? this.tabs : []); },
    scrollIntoView() {}, addEventListener() {}
  };
}

const ids = ['mjLevelTabs', 'mjSearch', 'mjCategory', 'mjSub', 'mjCount', 'mjList', 'mjPage',
  'mjModal', 'mjModalBody', 'mjModalClose', 'hotTabs', 'hotContent', 'dlGrid', 'dlQr'];
const els = {};
ids.forEach(i => els[i] = el(i));
['本科', '高职本科', '专科'].forEach(level => {
  const b = el('lv-' + level); b.attrs['data-level'] = level; els.mjLevelTabs.levels.push(b);
});
['recent', 'future', 'analysis'].forEach(t => {
  const b = el('tab-' + t); b.attrs['data-tab'] = t; els.hotTabs.tabs.push(b);
});

const window = {};
const document = { getElementById: id => els[id] || el(id) };
const ctx = vm.createContext({ window, document, console, URLSearchParams, setTimeout, clearTimeout });
function run(file) { vm.runInContext(fs.readFileSync(path.join(dir, file), 'utf8'), ctx, { filename: file }); }
run('data/majors_data.js');
run('data/hot_majors_data.js');
run('data/qrcode_data.js');
run('js/majors.js');
run('js/hotmajors.js');
run('js/download.js');

const checks = [];
function ck(name, ok, extra) { checks.push((ok ? 'PASS ' : 'FAIL ') + name + (extra ? ' | ' + extra : '')); }

ck('专业数据三层', Object.keys(window.MAJORS_FULL).length === 3 && window.MAJORS_FULL['本科'].length === 889,
  Object.keys(window.MAJORS_FULL).map(k => k + ':' + window.MAJORS_FULL[k].length).join(' '));
ck('默认列表30条', (els.mjList.innerHTML.match(/class="mj-item"/g) || []).length === 30);
ck('默认计数889', els.mjCount.textContent.indexOf('889') >= 0, els.mjCount.textContent);
ck('分页按钮', els.mjPage.innerHTML.indexOf('data-page="2"') >= 0);

els.mjSearch.value = '人工智能';
els.mjSearch.oninput.call(els.mjSearch);
ck('搜索生效', els.mjCount.textContent.indexOf('人工智能') >= 0 && els.mjCount.textContent.indexOf('889') < 0,
  els.mjCount.textContent);
els.mjSearch.value = '';
els.mjSearch.oninput.call(els.mjSearch);

els.mjList.onclick({ target: { closest: () => ({ getAttribute: k => k === 'data-name' ? encodeURIComponent('人工智能') : '本科' }) } });
ck('详情弹窗', els.mjModalBody.innerHTML.indexOf('专业代码') >= 0 && els.mjModal.classList.contains('show'));

ck('热门近三年8条', (els.hotContent.innerHTML.match(/class="hot-card"/g) || []).length === 8);
els.hotTabs.tabs[2].onclick();
ck('热门趋势分析', els.hotContent.innerHTML.indexOf('趋势深度分析') >= 0);
els.hotTabs.tabs[1].onclick();
ck('热门未来潜力', els.hotContent.innerHTML.indexOf('未来3-5年') >= 0 && (els.hotContent.innerHTML.match(/class="hot-card"/g) || []).length === 8);

ck('下载6个版本', (els.dlGrid.innerHTML.match(/class="dl-card"/g) || []).length === 6);
ck('二维码内联', els.dlQr.src.indexOf('data:image/jpeg;base64,') === 0);

console.log(checks.join('\n'));
process.exit(checks.some(c => c.startsWith('FAIL')) ? 1 : 0);
