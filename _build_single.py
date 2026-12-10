# 生成单文件应用：把 CSS/JS 内联，各 HTML 的 body 作为视图，注入路由切换
import re, glob, os, io

DIR = os.path.dirname(os.path.abspath(__file__))
def rd(name):
    return open(os.path.join(DIR, name), encoding='utf-8').read()

css = rd('css/style.css')
js_files = ['js/questions.js', 'js/data.js', 'js/engine.js', 'data/majors_data.js', 'data/major_types.js', 'data/subject_req_data.js', 'data/careers_data.js', 'data/hot_majors_data.js', 'data/qrcode_data.js', 'js/recommend.js']
js_core = '\n'.join('/* ==== %s ==== */\n%s' % (f, rd(f)) for f in js_files)

# 各页面 body 内容（去掉 script 和 footer 里的重复链接）
pages = {}
for name in ['index', 'selection', 'base', 'center', 'test', 'intent', 'report', 'query', 'asReport', 'majors', 'hotmajors', 'download']:
    s = rd(name + '.html')
    m = re.search(r'<body[^>]*>(.*)</body>', s, re.S)
    body = m.group(1) if m else ''
    body = re.sub(r'<script[^>]*>.*?</script>', '', body, flags=re.S)
    # 移除 script 标签（含内联）
    body = re.sub(r'<script[^>]*src="[^"]*"></script>', '', body)
    pages[name] = body

# 提取各页面内联脚本（center/index 有内联初始化）
inline = {}
for name in ['index', 'selection', 'center']:
    s = rd(name + '.html')
    scripts = re.findall(r'<script>(.*?)</script>', s, re.S)
    inline[name] = '\n'.join(scripts)

# 各页面专属 JS（不含 questions/data/engine）
page_js = {}
for name in ['base', 'test', 'intent', 'report', 'query', 'asReport', 'majors', 'hotmajors', 'download']:
    page_js[name] = rd('js/' + name + '.js')

out = io.StringIO()
out.write('''<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>高一选科测评系统</title>
<style>
%s
/* 视图切换 */
.view{display:none}.view.active{display:block}
</style>
</head>
<body>
''' % css)

for name, body in pages.items():
    out.write('<div class="view" id="view-%s">%s</div>\n' % (name, body))

# 内联 PDF 导出库（离线可用，避免浏览器打印框与背景图丢失）
vendor_js = []
for f in ['vendor/html2canvas.min.js', 'vendor/jspdf.umd.min.js']:
    s = rd(f).replace('</script', '<\\/script')
    vendor_js.append('/* ==== %s ==== */\n%s' % (f, s))
out.write('<script>\n%s\n</script>\n' % '\n'.join(vendor_js))

out.write('<script>\n%s\n' % js_core)
# 注入一个统一的路由与初始化：各页面脚本原本在 DOM ready 时执行，这里改为 showView 时执行
out.write('''
var __cur = null;
var __inited = {};
function showView(name){
  name = name || 'index';
  document.querySelectorAll('.view').forEach(function(v){ v.classList.remove('active'); });
  var v = document.getElementById('view-'+name);
  if(!v){ name='index'; v=document.getElementById('view-index'); }
  v.classList.add('active');
  window.scrollTo(0,0);
  // test 页每次进入都重新初始化（题型 type 可能不同）
  if(name==='test'||name==='asReport'||name==='report'||name==='intent'||name==='base'||name==='center'||name==='selection'||name==='majors'||name==='hotmajors'||name==='download') __inited[name]=false;
  if(!__inited[name]){
    __inited[name]=true;
    try{ if(typeof window['__init_'+name]==='function') window['__init_'+name](); }catch(e){ console.error(name,e); }
  }
  if(typeof window['__refresh_'+name]==='function'){ try{ window['__refresh_'+name](); }catch(e){ console.error(name,e); } }
  __cur = name;
}
document.addEventListener('click', function(e){
  var a = e.target.closest ? e.target.closest('a[href]') : null;
  if(!a) return;
  var h = a.getAttribute('href')||'';
  // 外部页面（新文件夹里的职业测试）不拦截，直接跳转
  if(h.indexOf('../')===0 || h==='career_test.html' || a.getAttribute('target')==='_blank') return;
  if(/\\.html/.test(h)){
    e.preventDefault();
    var name = h.split('/').pop().replace(/\\?.*/,'').replace('.html','');
    var q = h.indexOf('?')>=0 ? h.slice(h.indexOf('?')+1) : '';
    try { history.replaceState(null,'','#'+name+(q?('?'+q):'')); }
    catch(e){ try{ location.hash = name+(q?('?'+q):''); }catch(e2){} }
    window.__testType = (name==='test' && q) ? new URLSearchParams(q).get('type') : null;
    window.__testQuery = (name==='test') ? q : null;
    window.__asType = (name==='asReport' && q) ? new URLSearchParams(q).get('type') : null;
    if(name==='asReport') __inited[name]=false;
    showView(name);
  }
});
window.addEventListener('popstate', function(){
  var h = location.hash.replace('#','');
  var name = h.split('?')[0]||'index';
  showView(name);
});
''')

# 页面专属脚本：包装成 __init_<name>
for name, code in page_js.items():
    if name == 'test':
        code = code.replace("var type = params.get('type') || 'holland';",
                            "var type = window.__testType || params.get('type') || 'holland';")
        code = code.replace("if (params.get('fresh') === '1' || params.get('reset') === '1') E.resetTest(type);",
                            "if ((window.__testQuery && (window.__testQuery.indexOf('fresh=1')>=0 || window.__testQuery.indexOf('reset=1')>=0)) || params.get('fresh') === '1' || params.get('reset') === '1') E.resetTest(type);")
        code = code.replace("location.replace('selection.html')", "showView('selection')")
        code = code.replace("location.href = 'asReport.html?type=' + type",
                            "window.__asType = type; showView('asReport')")
        code = code.replace("location.href = 'report.html'", "showView('report')")
        # 重复初始化时用 onclick 赋值，避免 addEventListener 叠加
        code = code.replace("el('prevBtn').addEventListener('click', goPrev);", "el('prevBtn').onclick = goPrev;")
        code = code.replace("el('testNextBtn').addEventListener('click', goNext);", "el('testNextBtn').onclick = goNext;")
        code = code.replace("el('nextBtn2').addEventListener('click', goNext);", "el('nextBtn2').onclick = goNext;")
        code = code.replace("el('finishBtn').addEventListener('click', submit);", "el('finishBtn').onclick = submit;")
    out.write('\n/* ==== init %s ==== */\nwindow["__init_%s"]=function(){\n%s\n};\n' % (name, name, code))

# index/center 内联脚本：包装成 __refresh
for name, code in inline.items():
    out.write('\n/* ==== refresh %s ==== */\nwindow["__refresh_%s"]=function(){\n%s\n};\n' % (name, name, code))

out.write('''
var _h = location.hash.replace('#','');
showView((_h.split('?')[0])||'index');
</script>
</body></html>
''')

open(os.path.join(DIR, 'xuanke.html'), 'w', encoding='utf-8').write(out.getvalue())
open(os.path.join(DIR, 'xuanke_latest.html'), 'w', encoding='utf-8').write(out.getvalue())
print('生成 xuanke.html 与 xuanke_latest.html 成功，大小:', len(out.getvalue()))
