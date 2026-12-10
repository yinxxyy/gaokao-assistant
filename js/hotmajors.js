/* 热门专业：近三年热门 / 未来潜力 / 趋势分析 */
(function () {
  'use strict';
  var D = window.HOT_MAJORS || { recent: [], future: [] };
  var cur = 'recent';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function init() {
    if (!$('hotContent')) return;
    var tabs = $('hotTabs').querySelectorAll('[data-tab]');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].onclick = (function (t) {
        return function () {
          cur = t.getAttribute('data-tab');
          for (var j = 0; j < tabs.length; j++) tabs[j].className = 'ht-tab' + (tabs[j] === t ? ' active' : '');
          render();
        };
      })(tabs[i]);
    }
    render();
  }
  function cards(list, mode) {
    return list.map(function (m, i) {
      var h = '<div class="hot-card" style="border-left-color:' + m.color + '">' +
        '<div class="hot-head"><span class="hot-icon" style="background:' + m.color + '">' + esc(m.icon) + '</span><div>' +
        '<h4>' + (i + 1) + '. ' + esc(m.name);
      if (mode === 'recent') h += ' <span class="hot-rank" style="background:' + m.color + '">' + esc(m.rank) + '</span>';
      h += '</h4><span class="hot-cat">' + esc(m.category) + '类</span></div></div>' +
        '<p><strong>' + (mode === 'recent' ? '热门原因：' : '未来前景：') + '</strong>' + esc(m.reason) + '</p>' +
        '<div class="hot-tags"><span class="tag-blue">' + esc(m.salary) + '</span><span class="' + (mode === 'recent' ? 'tag-yellow' : 'tag-green') + '">' +
        esc(mode === 'recent' ? m.trend : m.growth) + '</span></div>' +
        '<p class="hot-school"><strong>推荐院校：</strong>' + esc(m.schools) + '</p>';
      if (mode === 'recent') h += '<p class="hot-tip"><strong>报考建议：</strong>' + esc(m.tips) + '</p>';
      else h += '<p class="hot-key"><strong>关键词：</strong>' + esc(m.keywords) + '</p>';
      return h + '</div>';
    }).join('');
  }
  function analysis() {
    return '<h3 class="hot-title">高考专业选择趋势深度分析</h3>' +
      '<div class="hot-panel hot-blue"><h4>近三年专业热度变化趋势</h4><div class="hot-grid">' +
      '<div><h5 style="color:#6366f1">持续上升</h5><p>人工智能、集成电路、新能源、数据科学——受国家战略和产业升级驱动，录取分数连年攀升。</p></div>' +
      '<div><h5 style="color:#0d9488">稳定热门</h5><p>计算机类、临床医学、金融学、电气工程——就业面广、需求稳定，是历年的“常青树”专业。</p></div>' +
      '<div><h5 style="color:#f59e0b">热度下降</h5><p>传统土木建筑、部分管理类、纯外语类——受行业周期和AI冲击，报考热度有所回落。</p></div>' +
      '<div><h5 style="color:#ef4444">正在转型</h5><p>会计学、新闻传播、市场营销——传统方向遇冷，但“+科技”交叉方向（如智能财务、数据新闻）逆势增长。</p></div>' +
      '</div></div>' +
      '<div class="hot-panel hot-yellow"><h4>未来5年专业选择核心逻辑</h4><ol>' +
      '<li><strong>国家战略导向：</strong>芯片、新能源、人工智能是国家重点扶持领域，政策和资金持续倾斜，就业有保障。</li>' +
      '<li><strong>人口结构变化：</strong>老龄化推动医疗健康、养老产业爆发；少子化提升对教育质量的要求。</li>' +
      '<li><strong>技术革命驱动：</strong>AI不会取代所有工作，但“AI+专业”的复合型人才将成为最稀缺资源。</li>' +
      '<li><strong>交叉学科崛起：</strong>生物+信息、金融+科技、艺术+技术等交叉领域是创新的主战场。</li>' +
      '<li><strong>终身学习能力：</strong>专业只是起点，大学期间培养的自学能力、批判思维和适应力才是长期竞争力。</li>' +
      '</ol></div>' +
      '<div class="hot-panel hot-green"><h4>给考生和家长的实用建议</h4><ul>' +
      '<li><strong>兴趣优先：</strong>热门不等于适合。选择与自己兴趣和能力匹配的专业，才能在大学和职场保持长久动力。</li>' +
      '<li><strong>关注交叉：</strong>建议选择有“+”方向的专业，如“计算机+金融”“机械+AI”“医学+工程”。</li>' +
      '<li><strong>院校平台：</strong>好学校的平台资源（转专业、辅修、保研、实习机会）比单一专业选择更重要。</li>' +
      '<li><strong>地域因素：</strong>高新产业集中在长三角、珠三角、京津冀、成渝等城市群，实习就业机会更多。</li>' +
      '<li><strong>长远眼光：</strong>4年后的就业市场与今天可能大不相同，选择基础扎实、可拓展性强的专业更稳妥。</li>' +
      '<li><strong>动态调整：</strong>大学期间可以通过辅修、跨专业考研、在线课程等方式调整方向，不要有“一选定终身”的焦虑。</li>' +
      '</ul></div>' +
      '<div class="hot-note">以上分析基于公开数据和行业趋势，仅供参考。具体志愿填报请结合个人情况和官方信息综合决策。</div>';
  }
  function render() {
    var box = $('hotContent');
    if (cur === 'recent') box.innerHTML = '<h3 class="hot-title">近三年最受考生追捧的热门专业 TOP 8</h3>' + cards(D.recent || [], 'recent');
    else if (cur === 'future') box.innerHTML = '<h3 class="hot-title">未来3-5年最具潜力的新兴专业 TOP 8</h3>' + cards(D.future || [], 'future');
    else box.innerHTML = analysis();
  }
  init();
})();
