/* 离线验证：报告导出逻辑是否直接生成 PDF（不调用 window.print） */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const src = fs.readFileSync(path.join(__dirname, 'js/report.js'), 'utf8');
const start = src.indexOf('function exportReportPdf()');
if (start < 0) throw new Error('未找到 exportReportPdf');
let depth = 0, end = -1;
for (let i = src.indexOf('{', start); i < src.length; i++) {
  if (src[i] === '{') depth++;
  else if (src[i] === '}' && --depth === 0) { end = i + 1; break; }
}
const fnSrc = src.slice(start, end);

const calls = [];
const btn = { innerHTML: '导出报告', style: { visibility: '' } };
const noPrint = { style: { visibility: '' } };
const target = { scrollWidth: 800, scrollHeight: 3000, querySelector: () => noPrint };
const fakeCanvas = { width: 800, height: 3000 };
const ctx = { fillStyle: '', fillRect() {}, drawImage() {} };

const document = {
  getElementById: id => id === 'exportBtn' ? btn : (id === 'reportBody' ? target : {}),
  querySelector: s => s.indexOf('card-body') >= 0 ? target : {},
  createElement: () => ({ width: 0, height: 0, getContext: () => ctx, toDataURL: () => 'data:image/jpeg;base64,AAAA' }),
  body: { classList: { add: c => calls.push('add:' + c), remove: c => calls.push('remove:' + c) } },
  documentElement: { scrollWidth: 1200, scrollHeight: 3200 },
  title: 'x'
};
class FakePDF {
  constructor() { calls.push('newPDF'); this.internal = { pageSize: { getWidth: () => 595, getHeight: () => 842 } }; }
  addPage() { calls.push('addPage'); }
  addImage(d, f, x, y, w, h) { calls.push('addImage:' + Math.round(w) + 'x' + Math.round(h)); }
  save(n) { calls.push('save:' + n); }
}
const window = {
  html2canvas: (el, opts) => { calls.push('html2canvas:' + opts.width + 'x' + opts.height); return Promise.resolve(fakeCanvas); },
  jspdf: { jsPDF: FakePDF },
  print: () => calls.push('PRINT'),
  addEventListener: () => calls.push('addEventListener'),
  scrollY: 0
};
const sandbox = { window, document, console, Math, Promise, Error, URL };
sandbox.el = id => document.getElementById(id);
vm.createContext(sandbox);
vm.runInContext(fnSrc + '\n;globalThis.__run = exportReportPdf;', sandbox);
sandbox.__run();

setTimeout(() => {
  console.log(calls.join('\n'));
  const ok = calls.some(c => c === 'save:新高考选科分析报告.pdf') &&
    calls.some(c => c.startsWith('addImage')) &&
    !calls.includes('PRINT');
  console.log(ok ? 'PASS: 直接生成 PDF，未调用打印' : 'FAIL');
  process.exit(ok ? 0 : 1);
}, 100);
