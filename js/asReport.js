/* 四套测评的独立报告页（一比一复刻高晓生 asHoland/asMbti/asMulti/asInterest） */
(function () {
  'use strict';
  var E = window.Engine;
  var el = function (id) { return document.getElementById(id); };
  var params = new URLSearchParams(location.search);
  var type = window.__asType || params.get('type') || 'holland';
  var bank = E.BANK[type];
  if (!bank || !E.isDone(type)) {
    el('crumbName').textContent = '测评报告';
    el('asReportTitle').textContent = '暂无测评报告';
    el('asReportDesc').textContent = '请先完成对应测评，再查看测评报告。';
    el('asReportBody').innerHTML = '<div style="text-align:center;padding:40px"><a class="btn-go" href="center.html">返回测评中心</a></div>';
    if (el('asExportBtn')) el('asExportBtn').style.display = 'none';
    return;
  }
  var score = E.score(type);
  el('crumbName').textContent = bank.name;
  el('asReportTitle').textContent = bank.name + '报告';
  el('asReportDesc').textContent = bank.desc;

  if (type === 'holland') renderHolland(score);
  else if (type === 'mbti') renderMbti(score);
  else if (type === 'multi') renderMulti(score);
  else if (type === 'interest') renderInterest(score);

  el('asExportBtn').onclick = function () {
    var btn = el('asExportBtn'), target = el('asReportCard');
    btn.style.visibility = 'hidden';
    window.html2canvas(target, { backgroundColor:'#fff', scale:2, useCORS:true, logging:false,
      width:target.scrollWidth, height:target.scrollHeight }).then(function (canvas) {
      var pdf = new window.jspdf.jsPDF({ orientation:'portrait', unit:'pt', format:'a4', compress:true });
      var pw=pdf.internal.pageSize.getWidth(), ph=pdf.internal.pageSize.getHeight(), m=24;
      var iw=pw-m*2, r=iw/canvas.width, sh=Math.max(1,Math.floor((ph-m*2)/r));
      for (var sy=0,p=0; sy<canvas.height; sy+=sh,p++) {
        var h=Math.min(sh,canvas.height-sy), part=document.createElement('canvas');
        part.width=canvas.width; part.height=h;
        part.getContext('2d').drawImage(canvas,0,sy,canvas.width,h,0,0,canvas.width,h);
        if (p) pdf.addPage();
        pdf.addImage(part.toDataURL('image/jpeg',0.94),'JPEG',m,m,iw,h*r);
      }
      pdf.save(bank.name + '报告.pdf');
      btn.style.visibility = '';
    }).catch(function () { btn.style.visibility = ''; window.print(); });
  };

  /* ============ 霍兰德报告：左雷达图+职业表，右解释说明 ============ */
  function renderHolland(s) {
    var RIASEC = {
      R: { n:'现实型', p:'喜欢具体的任务，动手能力强，喜欢户外活动', a:'适合各类工程、技术、制造类职业' },
      I: { n:'研究型', p:'善于思考、理性、好奇、偏好独立分析', a:'适合科学研究、技术开发、数据分析类职业' },
      A: { n:'艺术型', p:'富有想象、创造性强、偏好自由表达', a:'适合设计、创意、文化传媒类职业' },
      S: { n:'社会型', p:'乐于助人、善于沟通、重视他人感受', a:'适合教育、咨询、医疗、公共服务类职业' },
      E: { n:'企业型', p:'精力旺盛、自信、喜欢组织与领导', a:'适合管理、营销、法律、公共事务类职业' },
      C: { n:'常规型', p:'细致、有条理、重视规则与准确度', a:'适合财务、行政、数据管理类职业' }
    };
    var keys = ['R','I','A','S','E','C'];
    var values = keys.map(function(k){ return E.BANK.holland.dims.filter(function(d){return d.k===k;})[0] ? (s.norm[k]||0) : 0; });
    var top = (s.hollandTop||[]).length ? s.hollandTop :
      keys.slice().sort(function(a,b){return (s.norm[b]||0)-(s.norm[a]||0);}).slice(0,3);
    var occ = {
      R: [{job:'工程技术人员',m:['机械工程','电子信息工程','自动化','测绘工程']}],
      I: [{job:'科学研究人员',m:['物理学','化学','应用数学','材料科学与工程']}],
      A: [{job:'创意设计人员',m:['视觉传达设计','建筑学','广告学','数字媒体技术']}],
      S: [{job:'社会服务人员',m:['临床医学','康复治疗学','社会工作','学前教育']}],
      E: [{job:'租赁和商务服务人员',m:['工商管理','会展经济与管理','信用管理','法学']}],
      C: [{job:'办事人员和有关人员',m:['会计学','行政管理','统计学','信息管理与信息系统']}]
    };
    var occRows = top.slice(0,3).map(function(k){
      var o = occ[k] || occ.I;
      return o.map(function(x){
        return '<div class="ot-row"><div class="ot-col">'+x.job+'</div><div class="ot-col grow">'+
          x.m.map(function(m){return '<span class="ot-major">'+m+'</span>';}).join('')+'</div></div>';
      }).join('');
    }).join('');
    el('asReportBody').innerHTML =
      '<div class="report-cols"><div class="report-main">' +
        '<div class="report-t">职业兴趣分布</div>' +
        radarSvg(keys.map(function(k,i){ return {label:RIASEC[k].n+'('+k+')', value:values[i]}; })) +
        '<div class="warn-tip">提示：您在某种职业类型中的得分越高，表明您越适合从事该职业环境的相关工作，得分最高的就是最适合您的职业类型；反之得分越低越不适合。</div>' +
        '<div class="report-t mt30"><div>测评推荐职业</div><div class="remark">*推荐数据仅供参考</div></div>' +
        '<div class="occ-table"><div class="ot-row ot-head"><div class="ot-col">推荐职业</div><div class="ot-col grow">匹配专业</div></div>'+occRows+'</div>' +
      '</div><div class="report-side">' +
        '<div class="report-t">解释说明</div>' +
        '<div class="exp-type">您的职业兴趣测评类型是:</div>' +
        '<div class="type-icons">'+top.map(function(k,i){return '<div class="reva-icon'+(i%2?' alt':'')+'">'+k+'</div>';}).join('')+'</div>' +
        top.map(function(k){
          var d = RIASEC[k]||{};
          return '<div class="exp-block"><div class="exp-title">'+k+'型(分值'+(s.norm[k]||0)+'): </div>'+
            '<p class="exp-p">性格特点：'+d.p+'。</p>'+
            '<p class="exp-p">分析与建议：'+d.a+'。</p></div>';
        }).join('') +
      '</div></div>';
  }

  /* ============ MBTI 报告：结果+四维度条+推荐职业 ============ */
  function renderMbti(s) {
    var map = { E:'外向',I:'内向',S:'感觉',N:'直觉',T:'思考',F:'情感',J:'判断',P:'感知' };
    var pairs = [['E','I'],['S','N'],['T','F'],['J','P']];
    var colors = { E:'#5bc0eb', I:'#5bc0eb', S:'#5cb85c', N:'#5cb85c', T:'#f0ad4e', F:'#f0ad4e', J:'#d9534f', P:'#d9534f' };
    var nicknames = {
      ISTJ:'可靠的物流师', ISFJ:'温暖的守护者', INFJ:'神秘的劝告者', INTJ:'独立的建筑师',
      ISTP:'冷静的鉴赏家', ISFP:'温和的艺术家', INFP:'梦想的治愈者', INTP:'理性的逻辑学家',
      ESTP:'机敏的企业家', ESFP:'热情的表演者', ENFP:'快乐的竞选者', ENTP:'大雄的机器猫',
      ESTJ:'严谨的管理者', ESFJ:'热心的供应者', ENFJ:'热情的教导者', ENTJ:'果断的指挥官'
    };
    var total = {};
    pairs.forEach(function(pr){ pr.forEach(function(k){ total[k] = s.raw[k]||0; }); });
    var bars = pairs.map(function(pr){
      var a=pr[0], b=pr[1], ta=total[a]||0, tb=total[b]||0, sum=ta+tb||1;
      var pa=Math.round(ta/sum*1000)/10, pb=Math.round(tb/sum*1000)/10;
      return '<div class="mbti-dim"><span class="md-k">'+a+' '+map[a]+'</span>'+
        '<span class="md-track"><i style="width:'+pa+'%;background:'+colors[a]+'">'+pa+'%</i></span>'+
        '<span class="md-k">'+b+' '+map[b]+'</span>'+
        '<span class="md-track"><i style="width:'+pb+'%;background:'+colors[b]+'">'+pb+'%</i></span></div>';
    }).join('');
    var mbti = s.mbti||'';
    var occ = {
      T:'<div class="ot-row"><div class="ot-col">工程技术人员</div><div class="ot-col grow"><span class="ot-major">测控技术与仪器</span><span class="ot-major">地理信息科学</span><span class="ot-major">测绘工程</span></div></div>',
      F:'<div class="ot-row"><div class="ot-col">经济和业务人员</div><div class="ot-col grow"><span class="ot-major">财务管理</span><span class="ot-major">会计学</span><span class="ot-major">金融学</span></div></div>'
    };
    var dimExplain = pairs.map(function(pr){
      var a=pr[0], b=pr[1];
      return '<div class="exp-block"><div class="exp-title">'+a+'与'+b+'维度</div><p class="exp-p">'+
        map[a]+'：偏向'+explain(a)+'；'+map[b]+'：偏向'+explain(b)+'。</p></div>';
    }).join('');
    el('asReportBody').innerHTML =
      '<div class="report-t">测评结果</div>' +
      '<div class="mbti-result"><div class="mbti-hex-row">'+
        mbti.split('').map(function(k,i){return '<div class="hex hex-mbti h'+(i%4)+'">'+k+'</div>';}).join('')+
      '</div><div class="mbti-nick">'+mbti.split('').map(function(k){return map[k]||k;}).join(' + ')+'</div>'+
      '<div class="mbti-alias">“'+(nicknames[mbti]||'独特的你')+'”</div></div>' +
      bars +
      '<div class="warn-tip">在以上四个维度上，每个人都会有自己天然形成的倾向。测评结果为你揭示性格偏好，没有好坏之分。</div>' +
      '<div class="report-divider"></div>' +
      '<div class="report-t"><div>测评推荐职业</div><div class="remark">*推荐数据仅供参考</div></div>' +
      '<div class="occ-table"><div class="ot-row ot-head"><div class="ot-col">推荐职业</div><div class="ot-col grow">匹配专业</div></div>'+
        (occ[mbti.indexOf('T')>=0?'T':'F']||occ.T)+
      '</div>' +
      '<div class="report-divider"></div><div class="report-t">维度解释</div>'+dimExplain;
  }

  /* ============ 多元智能报告：8维说明表+雷达图+分层 ============ */
  function renderMulti(s) {
    var INTRO = {
      '言语语言智能':'运用语言文字的能力，包括阅读、写作、讲述',
      '数理逻辑智能':'运算、推理、逻辑思考与问题解决能力',
      '视觉空间智能':'感知、辨认与想象空间及图像的能力',
      '肢体-动觉智能':'运用身体动作与动手操作的能力',
      '音乐韵律智能':'感受、理解与表达音乐节奏旋律的能力',
      '人际关系智能':'理解他人、沟通协作与组织协调能力',
      '自我内省智能':'认识与反思自我、规划自身成长的能力',
      '自然观察智能':'观察、辨认与理解自然事物的能力'
    };
    var dims = E.BANK.multi.dims;
    var order = dims.slice().sort(function(a,b){return (s.norm[b.k]||0)-(s.norm[a.k]||0);});
    var introRows = dims.map(function(d){
      return '<div class="ot-row"><div class="ot-col">'+d.n+'</div><div class="ot-col grow">'+(INTRO[d.k]||'')+'</div></div>';
    }).join('');
    var strong = order.slice(0,2), mid = order.slice(2,5), weak = order.slice(5);
    function tagList(arr){
      return arr.length?arr.map(function(d){return '<span class="ot-major">'+d.n+'</span>';}).join(''):'<span class="muted">无</span>';
    }
    el('asReportBody').innerHTML =
      '<div class="occ-table"><div class="ot-row ot-head"><div class="ot-col">智能类型</div><div class="ot-col grow">说明</div></div>'+introRows+'</div>' +
      '<div class="report-divider"></div><div class="report-t">测评结果</div>' +
      radarSvg(order.map(function(d){return {label:d.n,value:s.norm[d.k]||0};})) +
      '<div class="report-divider"></div><div class="report-t">解释说明</div>' +
      '<div class="mi-group"><span class="mi-k">优势智能</span><div>'+tagList(strong)+'</div></div>' +
      '<div class="mi-group"><span class="mi-k">中等智能</span><div>'+tagList(mid)+'</div></div>' +
      '<div class="mi-group"><span class="mi-k">偏弱智能</span><div>'+tagList(weak)+'</div></div>' +
      '<div class="report-divider"></div><div class="report-t">分析与建议</div>' +
      '<p class="exp-p">你的优势智能集中在'+strong.map(function(d){return d.n;}).join('、')+
      '，建议在学习中选用的方式发挥这些优势；对于偏弱智能'+weak.map(function(d){return d.n;}).join('、')+
      '，可通过有针对性的练习逐步提升。多元智能没有高低之分，关键在于找到适合自己的学习方法。</p>';
  }

  /* ============ 学科兴趣报告：柱形图 ============ */
  function renderInterest(s) {
    var colors = ['#f0a060','#e8917d','#f0a060','#e8917d','#f0a060','#e8917d'];
    var order = E.SUBJECT_KEYS.slice().sort(function(a,b){return (s.norm[b]||0)-(s.norm[a]||0);});
    var max = Math.max.apply(null, order.map(function(k){return s.norm[k]||0;}))||100;
    var cols = order.map(function(k,i){
      var v=s.norm[k]||0;
      return '<div class="ic-col"><div class="ic-bar" style="height:'+Math.round(v/max*220)+'px;background:'+colors[i%2]+'"></div>'+
        '<div class="ic-name">'+E.SUBJECT_NAME[k]+'</div></div>';
    }).join('');
    el('asReportBody').innerHTML =
      '<div class="report-t" style="justify-content:center">测评结果</div>' +
      '<div class="interest-chart"><div class="ic-axis"><span>强</span><span>弱</span></div>'+
      '<div class="ic-cols">'+cols+'</div></div>' +
      '<p class="exp-p" style="margin-top:20px">从测评结果看，你对'+order.slice(0,3).map(function(k){return E.SUBJECT_NAME[k];}).join('、')+
      '的兴趣最为突出。兴趣是持续学习的重要动力，选科时建议在兴趣基础上结合成绩与未来专业目标综合决策。</p>';
  }

  /* SVG 雷达图 */
  function radarSvg(items) {
    var n = items.length, cx = 285, cy = 260, R = 200;
    function pt(i, r) {
      var ang = -Math.PI/2 + i*2*Math.PI/n;
      return [cx + Math.cos(ang)*r, cy + Math.sin(ang)*r];
    }
    var rings = '';
    for (var g=1; g<=4; g++) {
      var pts = [];
      for (var i=0;i<n;i++){ var p=pt(i,R*g/4); pts.push(p[0].toFixed(1)+','+p[1].toFixed(1)); }
      rings += '<polygon points="'+pts.join(' ')+'" fill="none" stroke="#e4e7ed" stroke-width="1"/>';
    }
    for (var i=0;i<n;i++){
      var p=pt(i,R);
      rings += '<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'" stroke="#e4e7ed"/>';
    }
    var dataPts = items.map(function(it,i){
      var p=pt(i, R*Math.max(5,Math.min(100,it.value))/100);
      return p[0].toFixed(1)+','+p[1].toFixed(1);
    }).join(' ');
    var labels = items.map(function(it,i){
      var p=pt(i,R+28);
      var anchor = p[0]<cx-10?'end':(p[0]>cx+10?'start':'middle');
      return '<text x="'+p[0].toFixed(1)+'" y="'+p[1].toFixed(1)+'" text-anchor="'+anchor+'" font-size="12" fill="#909399">'+it.label+'</text>';
    }).join('');
    return '<div class="radar-wrap"><svg viewBox="0 0 '+ (cx*2) +' 520" width="570" height="520">'+
      rings+'<polygon points="'+dataPts+'" fill="rgba(184,137,59,.25)" stroke="#b8893b" stroke-width="2"/>'+labels+'</svg></div>';
  }

  function explain(k){
    return {
      E:'关注外部世界与行动', I:'关注内心世界与反思',
      S:'注重事实与细节', N:'注重规律与想象',
      T:'依据逻辑与原则决策', F:'依据感受与价值决策',
      J:'偏好计划与条理', P:'偏好灵活与开放'
    }[k]||'';
  }
})();
