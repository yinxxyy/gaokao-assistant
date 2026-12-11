/* 个人意向设置页逻辑（一比一复刻高晓生） */
(function () {
  'use strict';
  var E = window.Engine, D = window.SITE_DATA, SD = window.SchoolData;

  var el = function (id) { return document.getElementById(id); };
  var intent = E.getIntent();
  var careers = (intent.careers || []).slice();
  var majors = (intent.majors || []).slice();
  var CAREER_DESC = {};
  D.CAREERS.forEach(function(g){ g.items.forEach(function(n){ CAREER_DESC[n] = g.g; }); });

  var base = E.getBase() || {};
  el('provChip').textContent = base.province || '河南';
  el('gradeTag').textContent = (base.year || '2027') + '届';
  E.syncDone();
  var p = E.progress();
  el('steps').innerHTML =
    step(1, '基础信息设置', true, false) + line() +
    step(2, '多元测评中心', p.tests === 4, false) + line() +
    step(3, '个人意向设置', false, true) + line() +
    step(4, '选科分析报告', false, p.all);

  /* ---------- 主页面卡片展示 ---------- */
  function renderCareers() {
    el('careerDesc').textContent = '添加您职业倾向(' + careers.length + '/3)';
    el('careerEmpty').style.display = careers.length ? 'none' : 'block';
    el('careerCards').innerHTML = careers.map(function(n, i){
      return '<div class="career-card"><span class="cc-del" data-i="'+i+'">×</span>' +
        '<div class="cc-name">'+n+'</div><div class="cc-desc">'+(CAREER_DESC[n]||'')+'</div></div>';
    }).join('');
  }
  el('careerCards').addEventListener('click', function(e){
    var t = e.target;
    if (!t.classList || !t.classList.contains('cc-del')) return;
    careers.splice(Number(t.getAttribute('data-i')), 1);
    renderCareers(); save();
  });

  function renderMajors() {
    el('majorDesc').textContent = '添加您意向的院校及其专业(' + majors.length + '/5)';
    el('majorEmpty').style.display = majors.length ? 'none' : 'block';
    el('majorTableWrap').style.display = majors.length ? 'block' : 'none';
    el('intendedBody').innerHTML = majors.map(function(m, i){
      return '<tr><td><span class="school-badge">校</span>' + (m.s || '') + '</td><td>' + (m.m || '') +
        (m.level ? '<br><span class="g-font-12">' + m.level + '</span>' : '') +
        '</td><td>' + (m.req || '暂无数据') +
        '</td><td><span class="cc-del" data-i="'+i+'">×</span></td></tr>';
    }).join('');

  }
  el('intendedBody').addEventListener('click', function(e){
    var t = e.target;
    if (!t.classList || !t.classList.contains('cc-del')) return;
    majors.splice(Number(t.getAttribute('data-i')), 1);
    renderMajors(); save();
  });

  function save() {
    E.setIntent({ careers: careers, majors: majors });
    var ok = careers.length >= 3 && majors.length >= 5;
    el('intentNextBtn').style.display = ok ? 'inline-block' : 'none';
    el('statusText').textContent = ok ? '意向设置已完成，可以生成选科分析报告。' :
      '还需选择 ' + Math.max(0,3-careers.length) + ' 个职业倾向、' + Math.max(0,5-majors.length) + ' 个意向院校专业。';
  }
  renderCareers(); renderMajors(); save();

  /* ---------- 弹窗通用 ---------- */
  function openModal(id){ el(id).style.display = 'flex'; }
  function closeModal(id){ el(id).style.display = 'none'; }
  el('openCareer').addEventListener('click', function(){ renderCareerModal(); openModal('careerModal'); });
  el('openMajor').addEventListener('click', function(){ renderMajorModal(); openModal('majorModal'); });
  document.querySelectorAll('[data-close]').forEach(function(n){
    n.addEventListener('click', function(){ closeModal(n.getAttribute('data-close')); });
  });

  /* ---------- 职业弹窗：三栏 ---------- */
  var selGroup = D.CAREERS[0].g;
  var tempCareers = [];
  function renderCareerModal() {
    tempCareers = careers.slice();
    selGroup = D.CAREERS[0].g;
    renderCCGroup(); renderCCSub(); renderCCChip();
  }
  function renderCCGroup() {
    el('ccGroup').innerHTML = D.CAREERS.map(function(g){
      return '<div class="ccg' + (g.g===selGroup?' active':'') + '" data-g="'+g.g+'">'+g.g+'</div>';
    }).join('');
  }
  function renderCCSub() {
    var g = D.CAREERS.filter(function(x){return x.g===selGroup;})[0] || D.CAREERS[0];
    el('ccSub').innerHTML = g.items.map(function(n){
      var on = tempCareers.indexOf(n)>=0;
      return '<div class="ccs' + (on?' on':'') + '" data-n="'+n+'"><span>'+n+'</span>'+(on?'':'<b>+</b>')+'</div>';
    }).join('');
  }
  function renderCCChip() {
    el('ccChip').innerHTML = tempCareers.length ? tempCareers.map(function(n){
      return '<span class="cc-chip-item">'+n+'<i data-n="'+n+'">×</i></span>';
    }).join('') : '<span class="muted">未添加</span>';
    el('careerModalCount').textContent = '已添加（'+tempCareers.length+'/3）个职业倾向';
  }
  el('ccGroup').addEventListener('click', function(e){
    if(!e.target.classList || !e.target.classList.contains('ccg')) return;
    selGroup = e.target.getAttribute('data-g');
    renderCCGroup(); renderCCSub();
  });
  el('ccSub').addEventListener('click', function(e){
    var node = e.target.closest ? e.target.closest('.ccs') : null;
    if(!node) return;
    var n = node.getAttribute('data-n');
    var i = tempCareers.indexOf(n);
    if(i>=0) tempCareers.splice(i,1);
    else { if(tempCareers.length>=3){ alert('最多选择 3 个职业倾向'); return; } tempCareers.push(n); }
    renderCCSub(); renderCCChip();
  });
  el('ccChip').addEventListener('click', function(e){
    if(e.target.tagName!=='I') return;
    tempCareers = tempCareers.filter(function(n){return n!==e.target.getAttribute('data-n');});
    renderCCSub(); renderCCChip();
  });
  el('careerConfirm').addEventListener('click', function(){
    careers = tempCareers.slice(); renderCareers(); save(); closeModal('careerModal');
  });

  /* ---------- 院校专业弹窗 ---------- */
  var tempMajors = [], selSchoolIdx = -1;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function schoolTags(s) {
    var tags = (s[6] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);

    var show = ['985', '211', '双一流', '保研资格', '强基计划', '研究生院', '省部共建', '教育部直属'];
    var out = show.filter(function (t) { return tags.indexOf(t) >= 0; });
    tags.forEach(function (t) { if (out.indexOf(t) < 0 && t.length <= 8 && out.length < 5) out.push(t); });
    return out.slice(0, 5);
  }
  function renderMajorModal() {
    tempMajors = majors.slice(); selSchoolIdx = -1;
    el('majorSearch').value = '';
    el('majorModalBody').innerHTML = '<div class="empty-illustration modal-empty">' +
      '<div class="empty-bag"><svg viewBox="0 0 120 110" width="80" height="72"><path d="M28 45 L92 45 L84 95 Q82 102 74 102 L46 102 Q38 102 36 95 Z" fill="#eef1fb" stroke="#c8d2ef" stroke-width="2"/><path d="M45 45 Q45 22 60 22 Q75 22 75 45" fill="none" stroke="#c8d2ef" stroke-width="3"/></svg></div>' +
      '<div class="empty-text">请在上方搜索框输入意向大学进行搜索</div></div>';
    el('majorModalCount').textContent = '已添加（'+tempMajors.length+'/5）个大学专业意向';
  }
  function searchSchool() {
    var kw = el('majorSearch').value.trim();
    if(!kw) { el('majorSearch').focus(); return; }
    if(!SD) { el('majorModalBody').innerHTML='<div class="empty-text" style="padding:40px">基础数据未加载，请刷新页面重试</div>'; return; }
    var schools = SD.findSchools(kw);
    if(!schools.length){ el('majorModalBody').innerHTML='<div class="empty-text" style="padding:40px">未找到相关院校，请检查学校名称或输入更短关键词</div>'; return; }
    selSchoolIdx = schools[0];
    renderSchoolResult(schools);
  }
  el('majorSearch').onkeydown = function(e){
    if(e.key==='Enter') searchSchool();
  };
  var msIcon = document.querySelector('.ms-icon');
  if (msIcon) msIcon.onclick = searchSchool;


  function renderSchoolResult(schoolIdxs) {
    if (!SD || !SD.D || schoolIdxs.indexOf(selSchoolIdx) < 0) selSchoolIdx = schoolIdxs[0];
    var s = SD.D.schools[selSchoolIdx];
    if (!s) { el('majorModalBody').innerHTML = '<div class="empty-text" style="padding:40px">院校数据异常，请刷新页面重试</div>'; return; }
    var schoolName = s[0];


    var idxs = SD.majorsOfSchoolIndex(selSchoolIdx);
    var seen = {}, rows = [];
    idxs.forEach(function (ri) {
      var r = SD.D.majors[ri];
      var o = SD.rowObj(r);
      var key = o.m + '|' + o.level + '|' + o.req;
      if (seen[key]) return;
      seen[key] = 1;
      rows.push({ ri: ri, o: o });
    });
    var tagHtml = schoolTags(s).map(function (t) { return '<span class="sh-tag">'+esc(t)+'</span>'; }).join('');
    var head = '<div class="school-head"><div class="school-logo">'+esc(schoolName.charAt(0))+'</div>'+
      '<div class="school-meta"><div class="sh-name">'+esc(schoolName)+' '+tagHtml+'</div>'+
      '<div class="sh-sub">'+esc(s[4] || '')+'　'+esc(s[3] || '')+'　'+esc(s[1] || '')+'　'+esc(s[2] || '')+'</div></div>'+

      '<div class="sh-stat"><b>'+rows.length+'</b><span>可查专业</span><b>'+['本科','专科'].filter(function(lv){return rows.some(function(x){return x.o.level===lv;});}).length+'</b><span>学历层次</span></div></div>';
    var tabs = schoolIdxs.slice(0, 50).map(function(si){
      return '<span class="school-tab'+(si===selSchoolIdx?' active':'')+'" data-si="'+si+'">'+esc(SD.D.schools[si][0])+'</span>';

    }).join('') + (schoolIdxs.length > 50 ? '<span class="sh-sub">等 '+schoolIdxs.length+' 所院校</span>' : '');
    var listHtml = rows.slice(0, 1000).map(function(item){
      var m = item.o;
      var added = tempMajors.some(function(x){return x.s===m.s&&x.m===m.m&&x.level===m.level;});
      return '<div class="sm-row"><span class="sm-major">'+esc(m.m)+(m.level?'<br><span class="g-font-12">'+esc(m.level)+'</span>':'')+'</span>'+
        '<span class="sm-req">'+esc(m.req || '暂无数据')+'</span>'+
        '<button class="sm-add" data-ri="'+item.ri+'"'+(added?' disabled':'')+'>'+(added?'已添加':'添加')+'</button></div>';
    }).join('') + (rows.length > 1000 ? '<div class="empty-text" style="padding:16px">本校可查专业较多，仅显示前 1000 条，请输入专业名称进一步筛选后重新搜索。</div>' : '');
    el('majorModalBody').innerHTML = head + '<div class="school-tabs">'+tabs+'</div>' +
      '<div class="sm-head"><span>专业名称(类)</span><span>选科要求</span><span>操作</span></div>'+listHtml;
  }
  el('majorModalBody').addEventListener('click', function(e){
    var t = e.target;
    if(t.classList && t.classList.contains('school-tab')){
      selSchoolIdx = Number(t.getAttribute('data-si'));
      var kw = el('majorSearch').value.trim();
      renderSchoolResult(SD.findSchools(kw)); return;
    }
    if(t.classList && t.classList.contains('sm-add')){
      if(tempMajors.length>=5){ alert('最多选择 5 个意向院校专业'); return; }
      var ri = Number(t.getAttribute('data-ri'));
      var obj = SD.rowObj(SD.D.majors[ri]);
      tempMajors.push(obj);
      el('majorModalCount').textContent='已添加（'+tempMajors.length+'/5）个大学专业意向';
      t.textContent='已添加'; t.disabled=true;
    }
  });
  el('majorConfirm').addEventListener('click', function(){
    majors = tempMajors.slice(); renderMajors(); save(); closeModal('majorModal');
  });


  function step(n,t,done,active){
    return '<div class="step '+(done?'done':'')+(active?' active':'')+'"><span class="num">'+(done?'✓':n)+
      '</span><span>'+t+'</span><span class="state">'+(done?'已完成':(n===4?'未生成':'未完成'))+'</span></div>';
  }
  function line(){ return '<div class="step-line"></div>'; }
})();
