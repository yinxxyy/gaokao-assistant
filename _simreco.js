/* 验证：不同测评结果 -> 不同推荐专业 / 职业 / 选科需求 */
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const dir = __dirname;

const store = {};
const localStorage = { getItem: k => store[k] || null, setItem: (k, v) => { store[k] = v; }, removeItem: k => { delete store[k]; } };
const window = { name: '' };
const ctx = vm.createContext({ window, localStorage, console, setTimeout, clearTimeout, URLSearchParams, Math, JSON });
function run(f) { vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx, { filename: f }); }
['js/questions.js', 'data/majors_data.js', 'data/major_types.js', 'data/subject_req_data.js',
  'data/careers_data.js', 'data/hot_majors_data.js', 'data/qrcode_data.js',
  'js/recommend.js', 'js/engine.js'].forEach(run);

const E = window.Engine;
function fill(type, targets, mbtiTargets) {
  const bank = E.BANK[type];
  bank.items.forEach((item, i) => {
    if (bank.scale === 'mbti') {
      const want = mbtiTargets.filter(t => item.a.k === t || item.b.k === t)[0];
      E.setAnswer(type, i, want && item.b.k === want ? 'b' : 'a');
    } else {
      const opts = item.opts || [];
      if (!opts.length) return;
      const dim = opts[0].t;
      let best = 0, worst = 0;
      opts.forEach((o, j) => {
        if (Number(o.p) > Number(opts[best].p)) best = j;
        if (Number(o.p) < Number(opts[worst].p)) worst = j;
      });
      E.setAnswer(type, i, targets.indexOf(dim) >= 0 ? best : worst);
    }
  });
}
function makeCase(holland, mbti, interest, multi) {
  E.resetAll();
  fill('holland', holland);
  fill('mbti', null, mbti);
  fill('interest', interest);
  fill('multi', multi);
  return E.judge();
}

const a = makeCase(['I', 'R', 'A'], ['I', 'N', 'T', 'J'], ['物理', '化学', '生物'], ['数理逻辑智能', '自然观察智能']);
const b = makeCase(['S', 'E', 'C'], ['E', 'S', 'F', 'J'], ['历史', '政治', '地理'], ['言语语言智能', '人际关系智能']);

const checks = [];
const ck = (n, ok, x) => checks.push((ok ? 'PASS ' : 'FAIL ') + n + (x ? ' | ' + x : ''));
ck('两组霍兰德代码不同', a.recommend && b.recommend && a.recommend.code !== b.recommend.code,
  (a.recommend || {}).code + ' vs ' + (b.recommend || {}).code);
ck('推荐专业非空', (a.recommend.majors || []).length > 0 && (b.recommend.majors || []).length > 0,
  a.recommend.majors.length + ' / ' + b.recommend.majors.length);
ck('推荐专业随结果变化', a.recommend.majors[0].name !== b.recommend.majors[0].name,
  a.recommend.majors[0].name + ' vs ' + b.recommend.majors[0].name);
ck('推荐职业随霍兰德变化', a.recommend.careers.holland[0] !== b.recommend.careers.holland[0],
  a.recommend.careers.holland[0] + ' vs ' + b.recommend.careers.holland[0]);
ck('推荐职业随MBTI变化', a.recommend.careers.mbti[0] !== b.recommend.careers.mbti[0],
  a.recommend.careers.mbti[0] + ' vs ' + b.recommend.careers.mbti[0]);
ck('选科需求随推荐变化', JSON.stringify(a.recommend.demand) !== JSON.stringify(b.recommend.demand));
ck('推荐专业带选科要求', (a.recommend.majors || []).some(m => m.req && m.req.raw),
  (a.recommend.majors.find(m => m.req) || {}).code || 'none');
console.log(checks.join('\n'));
process.exit(checks.some(c => c.startsWith('FAIL')) ? 1 : 0);
