# 从 D:/github测试/index.html 提取144题，生成独立的职业兴趣测试单文件
import re, json, pathlib, shutil

SRC = pathlib.Path('D:/github测试')
DST = pathlib.Path(__file__).parent
BASE = DST.parent

html = (SRC / 'index.html').read_text(encoding='utf-8')
block = re.search(r'var\s+questions\s*=\s*\[([\s\S]*?)\n\];', html).group(1)
items = re.findall(r"\{id:(\d+),type:'([RIASEC])',text:'([^']+)'\}", block)
assert len(items) == 144, len(items)

dims = [{'k': k, 'n': n} for k, n in [('R','现实型'),('I','研究型'),('A','艺术型'),('S','社会型'),('E','企业型'),('C','常规型')]]
opts = [{'l': l, 'p': str(p)} for l, p in [('非常符合',5),('比较符合',4),('一般',3),('不太符合',2),('很不符合',1)]]
bank_items = []
for qid, typ, text in items:
    bank_items.append({'t': text, 'opts': [dict(o, t=typ) for o in opts]})
bank = {'career': {'key': 'career', 'name': '专业选择测评', 'desc': '通过职业兴趣测评，帮助高考考生找到更适合自己的大学专业方向。', 'scale': 'real', 'dims': dims, 'items': bank_items}}
(DST / 'questions_144.json').write_text(json.dumps(bank, ensure_ascii=False, indent=1), encoding='utf-8')
print('questions_144.json', len(bank_items))

for f in ['vendor/html2canvas.min.js', 'vendor/jspdf.umd.min.js',
          'data/majors_data.js', 'data/major_types.js', 'data/subject_req_data.js',
          'data/careers_data.js', 'data/qrcode_data.js', 'js/recommend.js']:
    src = BASE / f
    dst = DST / f
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dst)

css = (BASE / 'css/style.css').read_text(encoding='utf-8')

page_css = '''
.notice-bar { background:#fff8e6; border:1px solid #f5d98a; color:#9a6b00; border-radius:8px; padding:10px 16px; font-size:13px; margin-bottom:18px; text-align:center; }
.as-test-page { width:720px; }
.as-title { margin-bottom:6px; }
.q-card { background:#fff; border:1px solid #ededed; border-radius:12px; padding:22px 26px; margin-bottom:14px; }
.q-num { font-size:12px; color:#c0c4cc; margin-bottom:6px; }
.q-text { font-size:17px; line-height:28px; color:#333; margin-bottom:14px; }
.q-opts { display:flex; flex-wrap:wrap; gap:10px; }
.q-opt { font-size:14px; color:#606266; background:#f7f8fa; border:1px solid transparent; border-radius:20px; padding:9px 22px; cursor:pointer; user-select:none; }
.q-opt:hover,.q-opt.on { color:#fff; background:linear-gradient(135deg,#c79a4b,#a9772f); }
.as-progress-bar { margin:14px 0 20px; }
.hcode { display:inline-block; font-size:28px; font-weight:800; color:#4f46e5; letter-spacing:6px; margin:8px 0 18px; }
.dim-row { display:flex; align-items:center; gap:10px; margin-bottom:10px; }
.dim-k { width:110px; font-size:13px; color:#606266; }
.dim-t { flex:1; height:18px; background:#f0f0f0; border-radius:9px; overflow:hidden; }
.dim-t i { display:block; height:100%; background:linear-gradient(90deg,#f0d69a,#a9772f); }
.dim-v { width:40px; font-size:13px; font-weight:700; color:#333; text-align:right; }
.rec-majors { margin-top:18px; }
.rec-majors table { width:100%; border-collapse:collapse; font-size:13px; }
.rec-majors th,.rec-majors td { border:1px solid #e4e7ed; padding:8px 10px; text-align:left; }
.rec-majors th { background:#fafafa; color:#909399; }
.export-btn { display:inline-block; font-size:14px; color:#fff; background:linear-gradient(135deg,#c79a4b,#a9772f); border-radius:20px; padding:9px 28px; cursor:pointer; margin-top:18px; }
@media print { .header,.nav,.footer,.no-print,.export-btn { display:none !important; } }
@media (max-width:768px){
  html,body{max-width:100%;overflow-x:hidden;-webkit-text-size-adjust:100%}
  .header-content{height:auto;min-height:58px;padding:10px 14px}
  .logo-text{font-size:20px}
  .logo-sub{display:none}
  .nav{height:auto;min-height:42px;padding:0 12px;gap:20px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}
  .nav::-webkit-scrollbar{display:none}
  .nav a{flex:0 0 auto;font-size:14px;height:42px;line-height:42px}
  .as-test-page{width:calc(100% - 24px)!important;max-width:100%!important;padding:16px 14px 24px!important}
  .q-card{padding:16px!important}
  .q-text{font-size:16px!important;line-height:26px!important}
  .q-opts{flex-direction:column!important}
  .q-opt{width:100%!important;text-align:center;min-height:46px}
  .hcode{font-size:24px!important;letter-spacing:3px!important}
  .dim-row{gap:6px!important}.dim-k{width:86px!important;font-size:12px!important}
  .report-card{padding:16px 14px!important}
  .report-t{font-size:16px!important}
  .ot-major-list{gap:6px!important}.ot-major{font-size:12px!important;padding:5px 10px!important}
  .rec-majors{overflow-x:auto!important}
  .rec-majors table{min-width:560px!important}
  .export-btn{width:100%!important;text-align:center}
}
@media (max-width:420px){.logo-text{font-size:18px}.nav a{font-size:13px}.q-opt{padding:9px 12px!important}}
'''

html_tpl = '''<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>高考专业选择测评 - 志翼翱翔</title><style>
/* 视图切换 */
.view{display:none}.view.active{display:block}
__CSS__
</style></head><body>
<div class="view active" id="view-index">
<div class="header"><div class="header-content"><a class="logo" href="#index"><span class="logo-text">志翼翱翔</span><span class="logo-sub">助力高考，圆梦六月</span></a></div><nav class="nav"><a href="index.html">首页</a><a href="xuanke_latest.html">新高考选科</a><a href="#index" class="active">高考专业测评</a><a href="majors.html">专业介绍</a><a href="hotmajors.html">热门专业</a><a href="download.html">系统下载</a></nav></div>
<div class="center-page"><div class="center-wrap">
<div class="notice-bar">本网站不保存任何用户数据，请及时导出测试报告。</div>
<div class="center-card"><h2 class="mj-h2">高考专业选择测评（144 题完整版）</h2>
<p class="mj-lead">专门帮助高考考生选择大学专业：基于霍兰德 RIASEC 理论，从六个维度分析你的兴趣类型，匹配适合的专业方向和选科要求。共 144 题，约需 20 分钟。</p>
<div class="center-next"><a class="btn-go" href="#test">开始测试</a></div></div>
</div></div></div>
<div class="view" id="view-test">
<div class="header"><div class="header-content"><a class="logo" href="#index"><span class="logo-text">志翼翱翔</span><span class="logo-sub">助力高考，圆梦六月</span></a></div><nav class="nav"><a href="index.html">首页</a><a href="xuanke_latest.html">新高考选科</a><a href="#index">高考专业测评</a><a href="majors.html">专业介绍</a><a href="hotmajors.html">热门专业</a><a href="download.html">系统下载</a></nav></div>
<div class="test-page"><div class="navigation"><a class="nav-back" href="#index">‹ 返回首页</a><span class="step-btn" id="prevBtn">‹ 上一题</span></div>
<div class="as-test-page"><div class="as-title" id="asTitle">高考专业选择测评</div><div class="as-description" id="asDesc"></div>
<div class="as-progress-bar"><span class="step-btn" id="stepTxt">1/144</span><span class="progress-outer"><span class="progress-inner" id="progressInner" style="width:0%"></span></span></div>
<div id="qCard"></div>
<div class="tip-line" id="tipLine">请选择最符合你真实感受的选项</div>
<div class="form-actions"><button class="btn-reset" id="nextBtn2">下一题 ›</button></div></div></div></div>
<div class="view" id="view-report">
<div class="header"><div class="header-content"><a class="logo" href="#index"><span class="logo-text">志翼翱翔</span><span class="logo-sub">助力高考，圆梦六月</span></a></div><nav class="nav"><a href="index.html">首页</a><a href="xuanke_latest.html">新高考选科</a><a href="#index">高考专业测评</a><a href="majors.html">专业介绍</a><a href="hotmajors.html">热门专业</a><a href="download.html">系统下载</a></nav></div>
<div class="report-page"><div class="report-nav"><div class="breadcrumb"><span>专业选择测评</span><span class="sep">›</span><span class="cur">专业匹配报告</span></div><a class="nav-back" href="#index">返回首页</a></div>
<div class="as-report"><div class="report-card"><div class="notice-bar no-print">本网站不保存任何用户数据，请及时导出测试报告。</div>
<div class="report-title">高考专业选择测评报告</div><div id="asReportBody"></div>
<div class="no-print" style="text-align:center"><span class="export-btn" id="exportBtn">导出报告 PDF</span></div>
</div></div></div></div>
<div class="footer">本网站不保存任何用户数据，请及时导出测试报告。</div>
<script>__VENDOR__</script>
<script>__DATA__</script>
<script>__APP__</script>
</body></html>'''

vendor = '\n'.join('/* ==== %s ==== */\n%s' % (f, (DST / f).read_text(encoding='utf-8').replace('</script', '<\\/script')) for f in ['vendor/html2canvas.min.js', 'vendor/jspdf.umd.min.js'])
data_js = '\n'.join('/* ==== %s ==== */\n%s' % (f, (DST / f).read_text(encoding='utf-8').replace('</script', '<\\/script')) for f in ['data/majors_data.js', 'data/major_types.js', 'data/subject_req_data.js', 'data/careers_data.js', 'data/qrcode_data.js', 'js/recommend.js'])

app = r'''
var BANK = __BANK__;
var MEM = { answers: [], idx: 0 };
var TOTAL = BANK.career.items.length;
function $(id){ return document.getElementById(id); }
function showView(n){ document.querySelectorAll('.view').forEach(function(v){v.classList.remove('active');}); $('view-'+n).classList.add('active'); window.scrollTo(0,0); if(n==='test') render(); if(n==='report') renderReport(); }
document.addEventListener('click', function(e){ var a=e.target.closest?e.target.closest('a[href^="#"]'):null; if(a){ e.preventDefault(); showView(a.getAttribute('href').slice(1)); } });
window.addEventListener('hashchange', function(){ var n=location.hash.replace('#','')||'index'; showView(n); });
function valid(v){ return v!==undefined && v!==null && v!==''; }
function reset(){ MEM={answers:[],idx:0}; }
function score(){
  var d={}; BANK.career.dims.forEach(function(x){d[x.k]=0;});
  var mx={}; BANK.career.dims.forEach(function(x){mx[x.k]=0;});
  BANK.career.items.forEach(function(it,i){ var v=MEM.answers[i]; if(!valid(v))return; var o=it.opts[Number(v)]; if(o&&d[o.t]!==undefined){ d[o.t]+=Number(o.p); mx[o.t]+=5; } });
  var norm={}; BANK.career.dims.forEach(function(x){ norm[x.k]=mx[x.k]?Math.round(d[x.k]/mx[x.k]*100):0; });
  return {raw:d, norm:norm};
}
function render(){
  if(!$('qCard'))return;
  var i=MEM.idx, it=BANK.career.items[i];
  $('stepTxt').textContent=(i+1)+'/'+TOTAL;
  var pct=Math.round((i+1)/TOTAL*100); $('progressInner').style.width=pct+'%'; $('progressInner').textContent=(i+1)+'/'+TOTAL;
  $('qCard').innerHTML='<div class="q-card"><div class="q-num">第 '+(i+1)+' 题 / 共 '+TOTAL+' 题</div><div class="q-text">'+it.t+'</div><div class="q-opts">'+
    it.opts.map(function(o,j){ return '<span class="q-opt'+(MEM.answers[i]===j?' on':'')+'" data-j="'+j+'">'+o.l+'</span>'; }).join('')+'</div></div>';
  $('qCard').querySelectorAll('.q-opt').forEach(function(b){ b.onclick=function(){ choose(Number(b.getAttribute('data-j'))); }; });
  $('prevBtn').style.visibility=i>0?'visible':'hidden';
  $('nextBtn2').textContent = (i===TOTAL-1)?'提交测评':'下一题 ›';
  $('tipLine').textContent='请选择最符合你真实感受的选项';
}
function choose(v){
  MEM.answers[MEM.idx]=v;
  render();
  if(MEM.idx<TOTAL-1){ MEM.idx++; setTimeout(render,160); }
  else { setTimeout(function(){ showView('report'); },200); }
}
function goNext(){
  if(!valid(MEM.answers[MEM.idx])){ $('tipLine').textContent='请先选择本题答案，再进入下一题'; $('tipLine').style.color='#d71718'; return; }
  if(MEM.idx<TOTAL-1){ MEM.idx++; render(); }
  else showView('report');
}
$('prevBtn').onclick=function(){ if(MEM.idx>0){MEM.idx--;render();} };
$('nextBtn2').onclick=goNext;
function renderReport(){
  if(!$('asReportBody'))return;
  var sc=score(), norm=sc.norm, raw=sc.raw;
  var keys=['R','I','A','S','E','C'];
  var INFO={
    R:{n:'现实型 (Realistic)',color:'#e67e22',desc:'动手能力强，喜欢具体、实际的任务。偏好户外或机械操作类工作。',traits:'务实、坦率、稳定、节俭、动手能力强'},
    I:{n:'研究型 (Investigative)',color:'#3498db',desc:'善于观察、分析、推理，喜欢解决抽象问题。偏好科学研究类工作。',traits:'好奇、独立、理性、精确、善于分析'},
    A:{n:'艺术型 (Artistic)',color:'#e74c3c',desc:'富有想象力和创造力，喜欢自由表达。偏好艺术、文学、设计类工作。',traits:'创新、感性、理想化、自由、善于表达'},
    S:{n:'社会型 (Social)',color:'#2ecc71',desc:'乐于助人，善于沟通合作。偏好教育、医疗、社会服务类工作。',traits:'友善、热心、合作、理解、善于沟通'},
    E:{n:'企业型 (Enterprising)',color:'#f39c12',desc:'有领导力，善于说服和影响他人。偏好管理、销售、政治类工作。',traits:'自信、雄心、果断、冒险、善于领导'},
    C:{n:'常规型 (Conventional)',color:'#9b59b6',desc:'有条理、细致、可靠。偏好数据管理、行政、财务类工作。',traits:'谨慎、高效、有序、服从、自控力强'}
  };
  var top=keys.slice().sort(function(a,b){return (raw[b]||0)-(raw[a]||0);}).slice(0,3);
  var code=top.join('');
  var now=new Date().toLocaleDateString('zh-CN',{year:'numeric',month:'long',day:'numeric'});
  var scoresHTML=keys.map(function(k){
    var info=INFO[k], pct=norm[k]||0, isTop=top.indexOf(k)>=0;
    return '<div style="margin-bottom:10px;'+(isTop?'background:#f0fdf4;padding:10px;border-radius:8px;':'')+'">'+
      '<strong><span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:'+info.color+';color:white;text-align:center;line-height:24px;font-size:0.75rem;margin-right:6px;">'+k+'</span>'+info.n+'</strong>：'+(raw[k]||0)+' 分 / 120'+
      '<div style="background:#e2e8f0;height:10px;border-radius:5px;margin-top:4px;"><div style="width:'+pct+'%;height:100%;background:'+info.color+';border-radius:5px;"></div></div></div>';
  }).join('');
  var typeInterpretHTML=top.map(function(k,i){
    var info=INFO[k];
    return '<div style="margin-bottom:16px;padding:12px;background:#f8fafc;border-radius:8px;border-left:4px solid '+info.color+';">'+
      '<strong style="font-size:1.1rem;">'+(i+1)+'. <span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:'+info.color+';color:white;text-align:center;line-height:24px;font-size:0.75rem;margin-right:4px;">'+k+'</span> '+info.n+'</strong>（'+(raw[k]||0)+'分）'+
      '<p style="margin:4px 0;color:#475569;">'+info.desc+'</p><p style="font-size:0.9rem;color:#64748b;">典型特质：'+info.traits+'</p></div>';
  }).join('');
  var R=window.Recommend||{};
  var majors=R.recommendMajors?R.recommendMajors(top,{limit:15}):[];
  var majorsHTML=majors.map(function(m){
    return '<div style="padding:10px;background:#f0f9ff;border-radius:8px;border:1px solid #bae6fd;"><strong>'+m.name+'</strong><br><small style="color:#0d9488;">匹配度：'+m.match+'%</small><br><small style="color:#64748b;">'+m.category+'</small></div>';
  }).join('');
  var careers=R.recommendCareers?R.recommendCareers(top,'').holland:[];
  var qr=window.QR_DATA?'<img src="'+window.QR_DATA+'" alt="闲鱼小店二维码" style="width:150px;max-width:80%;display:block;margin:0 auto;border-radius:8px;">':'';
  $('asReportBody').innerHTML=
    '<div style="text-align:center;margin-bottom:24px;"><h1 style="color:#1e40af;font-size:1.6rem;">志翼翱翔</h1><h2 style="font-size:1.3rem;color:#334155;">高考专业选择测评报告</h2><p style="color:#64748b;">测试日期：'+now+'</p></div>'+
    '<hr style="border:1px solid #e2e8f0;margin:20px 0;">'+
    '<h3 style="color:#1e40af;">你的专业兴趣类型代码：<span style="font-size:1.4rem;">'+code+'</span></h3>'+
    '<p style="color:#64748b;margin-bottom:16px;">以下是你六种职业兴趣类型的得分情况：</p>'+scoresHTML+
    '<hr style="border:1px solid #e2e8f0;margin:20px 0;"><h3 style="color:#1e40af;">类型解读</h3>'+typeInterpretHTML+
    '<hr style="border:1px solid #e2e8f0;margin:20px 0;"><h3 style="color:#1e40af;">推荐职业方向</h3><div class="ot-major-list">'+careers.map(function(c){return '<span class="ot-major">'+c+'</span>';}).join('')+'</div>'+
    '<hr style="border:1px solid #e2e8f0;margin:20px 0;"><h3 style="color:#1e40af;">推荐专业方向（TOP 15）</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;">'+majorsHTML+'</div>'+
    '<hr style="border:1px solid #e2e8f0;margin:20px 0;"><h3 style="color:#1e40af;">发展建议</h3><ul style="color:#475569;line-height:1.8;">'+
      '<li>你的主导类型：<strong>'+INFO[top[0]].n+'</strong>，建议优先考虑与该类型匹配的专业方向。</li>'+
      '<li>选择专业时，综合考虑兴趣、能力和就业前景，找到三者的平衡点。</li>'+
      '<li>大学期间可以通过辅修、社团活动等方式发展多元能力。</li>'+
      '<li>建议使用“志翼翱翔高考志愿辅助系统”进行更精准的志愿填报规划。</li></ul>'+
    '<div style="text-align:center;margin-top:18px;padding:14px;background:#fefce8;border-radius:8px;">'+
      '<p style="color:#92400e;font-size:0.85rem;margin:0 0 8px;">如需购买卡密及全国各地高考数据</p>'+qr+
      '<p style="color:#ef4444;font-weight:600;font-size:0.85rem;margin:6px 0 0;">请用闲鱼APP扫描二维码进入我的小店</p>'+
      '<p style="color:#94a3b8;font-size:0.8rem;margin:6px 0 0;">如二维码失效，请在闲鱼搜索“全国高考志愿填报专家”</p></div>'+
    '<p style="text-align:center;color:#94a3b8;font-size:0.8rem;margin-top:20px;">本报告由志翼翱翔自动生成 | 仅供参考，具体志愿填报请以官方信息为准</p>';
}
$('exportBtn').onclick=function(){
  var target=document.querySelector('#view-report .report-card');
  $('exportBtn').style.visibility='hidden';
  window.html2canvas(target,{backgroundColor:'#fff',scale:2,useCORS:true,logging:false,width:target.scrollWidth,height:target.scrollHeight}).then(function(canvas){
    var pdf=new window.jspdf.jsPDF({orientation:'portrait',unit:'pt',format:'a4',compress:true});
    var pw=pdf.internal.pageSize.getWidth(),ph=pdf.internal.pageSize.getHeight(),m=24,iw=pw-m*2,r=iw/canvas.width,sh=Math.floor((ph-m*2)/r);
    for(var sy=0,p=0;sy<canvas.height;sy+=sh,p++){ var h=Math.min(sh,canvas.height-sy),part=document.createElement('canvas'); part.width=canvas.width; part.height=h; part.getContext('2d').drawImage(canvas,0,sy,canvas.width,h,0,0,canvas.width,h); if(p)pdf.addPage(); pdf.addImage(part.toDataURL('image/jpeg',0.94),'JPEG',m,m,iw,h*r); }
    pdf.save('高考专业选择测评报告.pdf'); $('exportBtn').style.visibility='';
  }).catch(function(){ $('exportBtn').style.visibility=''; window.print(); });
};
showView((location.hash.replace('#','')||'index'));
'''.replace('__BANK__', json.dumps(bank, ensure_ascii=False, separators=(',',':')))

out = html_tpl.replace('__CSS__', css + page_css).replace('__VENDOR__', vendor).replace('__DATA__', data_js).replace('__APP__', app)
p = DST.parent / 'career_test.html'
p.write_text(out, encoding='utf-8')
print('生成 career_test.html（根目录）', p.stat().st_size)
