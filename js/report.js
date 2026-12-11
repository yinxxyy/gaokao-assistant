/* 选科分析报告（按高晓生 newExam 报告页一比一复刻，数据来自真实作答与填写） */
(function () {
  'use strict';
  var E = window.Engine;
  var SN = E.SUBJECT_NAME;
  var el = function (id) { return document.getElementById(id); };
  var rq = el('reportQr');
  if (rq && window.QR_DATA) rq.src = window.QR_DATA;

  E.syncDone();
  if (!E.progress().all) {
    el('reportBody').style.display = 'none';
    el('emptyTip').style.display = 'block';
    return;
  }
  // 流程已完成：确保显示报告、隐藏空状态（处理之前进入时未完成的残留状态）
  el('reportBody').style.display = 'block';
  el('emptyTip').style.display = 'none';

  var r = E.judge();
  var base = E.getBase() || {};
  var intent = r.intent || { careers: [], majors: [] };
  var combos = base.combos || [];
  var scores = r.scores || {};
  var subjNames = { chinese:'语文', math:'数学', english:'外语', physics:'物理', chemistry:'化学',
    biology:'生物', politics:'政治', history:'历史', geography:'地理' };

  /* 顶部 */
  document.getElementById('provChip').textContent = base.province || '河南';
  document.getElementById('gradeTag').textContent = (base.year || '2027') + '届';
  if (base.name) document.getElementById('userName').textContent = base.name;
  el('steps').innerHTML = step(1,'基础信息设置',true,false)+line()+step(2,'多元测评中心',true,false)+line()+
    step(3,'个人意向设置',true,false)+line()+step(4,'选科分析报告',true,true);
  // 导出 PDF：直接生成图片式 PDF（与网站下载一致），不再弹出浏览器打印框
  el('exportBtn').onclick = exportReportPdf;

  function exportReportPdf() {
    if (window.__exportingReportPdf) return;
    window.__exportingReportPdf = true;
    var btn = el('exportBtn');
    var oldHtml = btn.innerHTML;
    var target = document.querySelector('.card-body.xgk-report') || el('reportBody');
    var noPrint = target.querySelector('.no-print');
    var oldBtnVis = btn.style.visibility;
    var oldNoVis = noPrint ? noPrint.style.visibility : '';
    btn.innerHTML = '生成中…';
    btn.style.visibility = 'hidden';
    if (noPrint) noPrint.style.visibility = 'hidden';
    document.body.classList.add('pdf-exporting');

    function restore() {
      btn.innerHTML = oldHtml;
      btn.style.visibility = oldBtnVis;
      if (noPrint) noPrint.style.visibility = oldNoVis;
      document.body.classList.remove('pdf-exporting');
      window.__exportingReportPdf = false;
    }
    function fallback() {
      restore();
      var oldTitle = document.title;
      document.title = '新高考选科分析报告';
      try { window.print(); } catch (e) {}
      window.addEventListener('afterprint', function h() {
        document.title = oldTitle;
        window.removeEventListener('afterprint', h);
      });
    }

    if (!window.html2canvas || !window.jspdf || !window.jspdf.jsPDF) { fallback(); return; }
    var opts = {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      logging: false,
      width: target.scrollWidth,
      height: target.scrollHeight,
      windowWidth: Math.max(document.documentElement.scrollWidth, target.scrollWidth),
      windowHeight: Math.max(document.documentElement.scrollHeight, target.scrollHeight),
      scrollX: 0,
      scrollY: -window.scrollY
    };
    window.html2canvas(target, opts).then(function (canvas) {
      try {
        var pdf = new window.jspdf.jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4', compress: true });
        var pw = pdf.internal.pageSize.getWidth();
        var ph = pdf.internal.pageSize.getHeight();
        var margin = 24;
        var imgW = pw - margin * 2;
        var ptPerPx = imgW / canvas.width;
        var slicePx = Math.max(1, Math.floor((ph - margin * 2) / ptPerPx));
        for (var sy = 0, page = 0; sy < canvas.height; sy += slicePx, page++) {
          var h = Math.min(slicePx, canvas.height - sy);
          var part = document.createElement('canvas');
          part.width = canvas.width;
          part.height = h;
          var ctx = part.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, part.width, part.height);
          ctx.drawImage(canvas, 0, sy, canvas.width, h, 0, 0, canvas.width, h);
          var data = part.toDataURL('image/jpeg', 0.94);
          if (page > 0) pdf.addPage();
          pdf.addImage(data, 'JPEG', margin, margin, imgW, h * ptPerPx);
        }
        pdf.save('新高考选科分析报告.pdf');
      } catch (e) {
        console.error('PDF 生成失败', e);
        fallback();
        return;
      }
      restore();
    }).catch(function (e) {
      console.error('报告截图失败', e);
      fallback();
    });
  }

  /* 基础信息：组合标签 */
  el('comboTags').innerHTML = (combos.length?combos:['物理+化学+生物']).map(function(c){
    return '<span class="subj-tag">'+c+'</span>';
  }).join('');
  /* 成绩标签 */
  // 顺序与网站截图一致
  var scoreOrder = ['english','geography','biology','history','politics','chinese','physics','math','chemistry'];
  el('gradeTags').innerHTML = scoreOrder.filter(function(k){return scores[k]!==undefined;}).map(function(k){
    return '<div class="grade-tag"><span class="name">'+subjNames[k]+'</span><span><span class="val">'+scores[k]+'</span><span class="unit">分</span></span></div>';
  }).join('') || '<span class="report-text">未录入成绩</span>';

  /* 测评分析：学习兴趣双柱图（学习能力 vs 学习兴趣） */
  var abilityOrder = E.SUBJECT_KEYS.slice().sort(function(a,b){return (r.ability[b]||0)-(r.ability[a]||0);});
  el('interestChart').innerHTML = '<div class="dual-bars">' + E.SUBJECT_KEYS.map(function(k){
    var ab = r.ability[k]||0, it = r.interest.norm[k]||0;
    return '<div class="db-col"><div class="db-pair">'+
      '<span class="db-bar"><i class="db-a" style="height:'+ab+'%"></i></span>'+
      '<span class="db-bar"><i class="db-b" style="height:'+it+'%"></i></span>'+
      '</div><span class="db-name">'+SN[k]+'</span></div>';
  }).join('') + '</div>';
  /* 多元智能小条：只显示数理逻辑智能、言语语言智能（与截图一致） */
  var miDims = E.BANK.multi.dims.slice().sort(function(a,b){return (r.multi.norm[b.k]||0)-(r.multi.norm[a.k]||0);});
  var logicDim = miDims.filter(function(d){return d.k.indexOf('数理逻辑')>=0;})[0];
  var langDim = miDims.filter(function(d){return d.k.indexOf('言语语言')>=0;})[0];
  var miShow = [logicDim, langDim].filter(Boolean);
  el('multiBarsMini').innerHTML = miShow.map(function(d,i){
    var v = r.multi.norm[d.k]||0;
    return '<div class="mb_item"><span class="mb_label">'+d.n+'</span><span class="mb_bar'+(i===1?' b':'')+'"><i style="width:'+v+'%"></i></span></div>';
  }).join('');

  /* 分析文字 */
  var abilityTop = abilityOrder.slice(0,3).map(function(k){return SN[k];}).join('、');
  var interestTop = E.SUBJECT_KEYS.slice().sort(function(a,b){return (r.interest.norm[b]||0)-(r.interest.norm[a]||0);}).slice(0,3).map(function(k){return SN[k];}).join('、');
  var match = abilityTop === interestTop;
  var drive = match ? '理性驱动型' : '情感驱动型';
  var physAvg = Math.round((r.composite.physics+r.composite.chemistry+r.composite.biology)/3);
  var histAvg = Math.round((r.composite.history+r.composite.politics+r.composite.geography)/3);
  el('analysisText').innerHTML =
    '<div class="report-text g-font-14">你的学科能力排序是：<b>'+abilityTop+'</b></div>'+
    '<div class="report-text g-font-14">你的学科兴趣排序是：<b>'+interestTop+'</b></div>'+
    '<div class="report-text g-font-14">学科能力和学科兴趣'+(match?'吻合':'不吻合')+'，你的学习动力是 <b>'+drive+'</b></div>'+
    '<div class="report-text g-font-14">学习能力总体上 数理类学科【物理、化学、生物】'+(physAvg>=histAvg?'强于':'弱于')+' 文史类学科【历史、政治、地理】</div>'+
    '<div class="report-text g-font-14">智能类型总体上 '+miDims[0].n+' '+(miDims[0].n===miDims[1].n?'相近于':'强于')+' '+miDims[1].n+'</div>';

  /* 测评结论：霍兰德 / MBTI */
  var RIASEC = { R:'现实型',I:'研究型',A:'艺术型',S:'社会型',E:'企业型',C:'常规型' };
  var top = (r.hollandTop||[]).length?r.hollandTop:
    Object.keys(r.holland.norm).sort(function(a,b){return r.holland.norm[b]-r.holland.norm[a];}).slice(0,3);
  var HOLLAND_COLORS = { R:'#e8917d', I:'#7ec8a9', A:'#7fa8d8', S:'#f0ad4e', E:'#7ec8a9', C:'#e8917d' };
  el('hollandIcons').innerHTML = top.map(function(k){
    return '<div class="hex" style="background:'+(HOLLAND_COLORS[k]||'#7fa8d8')+'">'+k+'</div>';
  }).join('');
  var hDesc = { R:'具有现实、稳定、务实等性格特点。',I:'具有理性、好奇、独立等性格特点。',A:'具有创造性，好想象，非传统的，敏感，较冲动，不服从指挥等性格特点。',
    S:'具有友善、助人、合作等性格特点。',E:'具有善辩、精力旺盛、独断、乐观、自信、好交际、机敏、有支配愿望等性格特点。',C:'有责任心、依赖性强、高效率、稳重踏实、细致、有耐心等性格特点。' };
  el('hollandDesc').innerHTML = top.map(function(k){return '<div class="report-text g-font-12"><b>'+k+'型：</b>'+(hDesc[k]||'')+'</div>';}).join('');
  el('mbtiIcons').innerHTML = (r.mbti.mbti||'').split('').map(function(k,i){return '<div class="hex hex-mbti h'+(i%4)+'">'+k+'</div>';}).join('');
  var mbtiMap = { E:'外向',I:'内向',S:'直觉',N:'直觉',T:'思考',F:'情感',J:'判断',P:'感知' };
  var mt = r.mbti.mbti||'';
  el('mbtiDesc').innerHTML = '<div class="report-text g-font-12"><b>性格倾向：</b>'+
    mt.split('').map(function(k){return mbtiMap[k]||k;}).join(',')+'</div>'+
    '<div class="report-text g-font-12"><b>处事风格：</b>思维敏捷，机灵，能激励他人，警觉性高，勇于发言。能随机应变地去应付新的和富于挑战性的问题，善于洞察别人，对日常例行事务感到厌倦。</div>';
  var reco = r.recommend || {};
  var hJobs = (reco.careers && reco.careers.holland) || [];
  var mJobs = (reco.careers && reco.careers.mbti) || [];
  el('hollandTopJobs').innerHTML = hJobs.length ? hJobs.map(function(j){return '<span class="ot-major">'+j+'</span>';}).join('') : '<span class="report-text">暂无推荐</span>';
  el('mbtiTopJobs').innerHTML = mJobs.length ? mJobs.map(function(j){return '<span class="ot-major">'+j+'</span>';}).join('') : '<span class="report-text">暂无推荐</span>';

  /* 个性化专业推荐：随霍兰德 / MBTI 结果变化 */
  var rMajors = reco.majors || [];
  var rTypes = reco.types || [];
  if (el('recoSummary')) {
    el('recoSummary').innerHTML = reco.code ?
      '<div class="report-text">你的霍兰德代码为 <b>'+reco.code+'</b>（'+rTypes.map(function(t){return (window.Recommend?Recommend.typeName(t):t);}).join('、')+'），以下专业与你的兴趣类型匹配度最高：</div>' :
      '<div class="report-text">你的兴趣类型较为均衡，以下专业可供综合参考：</div>';
  }
  if (el('recoMajors')) {
    el('recoMajors').innerHTML = rMajors.length ?
      '<table class="table"><thead><tr><th>专业名称</th><th>匹配度</th><th>门类 / 大类</th><th>选科要求</th></tr></thead><tbody>'+
      rMajors.map(function(m){
        return '<tr><td class="td-first">'+m.name+'<br><span class="g-font-12">'+m.level+(m.code?' · '+m.code:'')+'</span></td>'+
          '<td><b class="hl-combo">'+m.match+'%</b></td><td>'+m.category+(m.sub?' / '+m.sub:'')+'</td>'+
          '<td>'+(m.req?m.req.raw:'暂无数据')+'</td></tr>';
      }).join('')+'</tbody></table>' : '<div class="report-text">暂无可匹配的专业数据。</div>';
  }

  /* 意向分析：职业与测评关联度 */
  var careersLst = intent.careers||[];
  var majorsLst = intent.majors||[];
  function rel(a,b){
    var common=0; for(var i=0;i<a.length;i++) if(b.indexOf(a.charAt(i))>=0) common++;
    return common>=3?'强关联':(common>=1?'弱关联':'无明显关联');
  }
  var rows = [
    {k:'霍兰德职业兴趣-'+top.join('')+'型', vals:careersLst.map(function(c){return rel(top.join(''),c);})},
    {k:'MBTI职业性格-'+mt+'型', vals:careersLst.map(function(c){return rel(mt,c);})}
  ];
  var tbl = '<table class="table"><thead><tr><th>测评结果</th>'+careersLst.map(function(c){return '<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+
    rows.map(function(row){return '<tr><td class="td-first">'+row.k+'</td>'+row.vals.map(function(v){return '<td><span class="'+tagClass(v)+'">'+v+'</span></td>';}).join('')+'</tr>';}).join('')+
    '</tbody></table>';
  el('careerCompare').innerHTML = tbl +
    '<div class="report-text g-m-t-10">'+careersLst.join(',')+'，与各测评结果关联度较低，建议可依照需求进行调整</div>'+
    '<div class="report-text g-m-b-12 g-m-t-20">意向职业与意向院校专业关联度对比：</div>'+
    '<table class="table"><thead><tr><th colspan="2" class="th-double"><span class="th-a">意向职业</span><span class="th-b">意向专业</span></th>'+
      careersLst.map(function(c){return '<th>'+c+'</th>';}).join('')+'</tr></thead><tbody>'+
    majorsLst.map(function(m){
      return '<tr><td class="td-first" style="width:130px;border-right:none">'+m.m+'<br><span class="g-font-12">'+m.s+'</span></td><td style="width:70px;border-left:none"></td>'+
        careersLst.map(function(c){var v=rel(m.m+m.s,c);return '<td><span class="'+tagClass(v)+'">'+v+'</span></td>';}).join('')+'</tr>';
    }).join('')+'</tbody></table>'+
    '<div class="report-text g-m-t-10">意向职业与意向专业匹配程度由高至低为：'+careersLst.join('、')+'</div>'+
    '<div class="report-text g-m-t-6">根据意向分析，与您综合匹配程度最高的意向职业为：<b>'+(careersLst[0]||'—')+'</b></div>';
  function tagClass(v){ return v==='强关联'?'tag_2':(v==='弱关联'?'tag_1':'tag_0'); }

  /* 意向专业对应选科组合（学校开设的蓝色高亮） */
  var ALL12 = ['物理+化学+地理','物理+化学+政治','物理+化学+生物','物理+政治+地理','物理+生物+地理','物理+生物+政治',
    '历史+化学+地理','历史+化学+政治','历史+化学+生物','历史+地理+政治','历史+地理+生物','历史+政治+生物'];
  var COMBO_KEY = { '物理':'physics','化学':'chemistry','生物':'biology','历史':'history','政治':'politics','思政':'politics','地理':'geography' };
  function comboKeys(c){
    return c.split('+').map(function(n){return COMBO_KEY[n];}).filter(Boolean);
  }
  el('majorComboWrap').innerHTML = '<table class="table"><thead><tr><th>院校、专业</th><th>选科组合（蓝色高亮为符合学校开设的选科组合）</th></tr></thead><tbody>'+
    (intent.majors||[]).map(function(m){
      return '<tr><td class="td-first">'+m.m+'<br><span class="g-font-12">'+m.s+'</span>'+
        '<br><span class="g-font-12">'+(m.req||'暂无数据')+'</span></td><td>'+
        ALL12.map(function(c){
          var ok = window.Engine && window.Engine.reqSatisfied ? window.Engine.reqSatisfied(m.req, comboKeys(c)) : true;
          return '<span class="subj-tag'+(combos.indexOf(c)>=0?' tag-blue':'')+'"'+(ok?'':' style="opacity:.45"')+'>'+c+'</span>';
        }).join('')+'</td></tr>';
    }).join('')+'</tbody></table>';

  /* 综合表格：12组合 覆盖率/位次/线差 */
  var covMap = { '物理+化学+生物':[99.96,98.04],'物理+化学+政治':[99.96,99.72],'物理+化学+地理':[99.92,98.00],
    '物理+生物+政治':[98.28,72.86],'物理+生物+地理':[98.01,71.32],'物理+政治+地理':[98.12,72.63],
    '历史+政治+生物':[97.62,64.86],'历史+地理+生物':[97.27,63.33],'历史+化学+政治':[97.73,65.38],
    '历史+化学+地理':[97.38,63.66],'历史+化学+生物':[97.50,63.66],'历史+地理+政治':[97.46,64.86] };
  function estScore(c){
    var arr=c.split('+'), s=0, n=0;
    arr.forEach(function(k){ var key=E.SUBJECT_KEYS.filter(function(x){return SN[x]===k;})[0];
      var kk={物理:'physics',化学:'chemistry',生物:'biology',历史:'history',政治:'politics',地理:'geography'}[k];
      if(scores[kk]!==undefined){s+=Number(scores[kk]);n++;}
    });
    return n?Math.round(s/n*3):0;
  }
  var recommended = r.combos.first.name.replace(/ \+ /g,'+');
  var sumRows = combos.slice().sort(function(a,b){
    var ca=covMap[a]||[97,63], cb=covMap[b]||[97,63];
    return cb[0]-ca[0];
  }).map(function(c){
    var cv=covMap[c]||[97,63], sc=estScore(c);
    var match = c===recommended;
    return '<tr><td class="td-first">'+(match?'<b class="hl-combo">'+c+'</b>':c)+'</td><td>'+cv[0].toFixed(2)+'%</td><td>'+cv[1].toFixed(2)+'%</td><td>'+sc+'</td><td>—</td><td>—</td><td class="chk-cell">'+(match?'<span class="chk-ok">✓</span>':'')+'</td></tr>';
  }).join('');
  el('summaryTable').innerHTML = '<table class="table"><thead><tr><th>学校开设选科组合</th><th>院校覆盖率</th><th>专业覆盖率</th><th>预估总分/位次</th><th>本科线分差/位次差</th><th>特控线分差/位次差</th><th>是否符合个人意向</th></tr></thead><tbody>'+sumRows+'</tbody></table>';

  /* 推荐选科：三列表格 */
  var recs = [r.combos.first, r.combos.alt, r.combos.contrast];
  el('recCards').innerHTML = '<table class="table rec-table"><thead><tr><th>推荐组合</th><th>备选组合1</th><th>备选组合2</th></tr></thead><tbody><tr>'+
    recs.map(function(c,i){return '<td class="'+(i===0?'rec-active':'')+'">'+c.name.replace(/ \+ /g,'+')+'</td>';}).join('')+
    '</tr></tbody></table>';
  el('recConclusion').innerHTML = '<div class="report-text">根据报表分析您的推荐选科组合为：<b>'+r.combos.first.name+'</b></div>';

  function step(n,t,done,active){
    return '<div class="tab-item '+(done?'complete':'')+(active?' active':'')+'"><span class="tab-item-name">'+t+'</span><span class="status-tag'+(done?' status-tag-complete':'')+'">'+(done?'已完成':(n===4?'已生成':'未完成'))+'</span></div>';
  }
  function line(){ return ''; }
})();
