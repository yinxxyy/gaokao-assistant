/* 个性化推荐模块：霍兰德代码 -> 推荐专业 / 职业 / 选科需求（数据全部内联） */
(function (global) {
  'use strict';
  var FULL = global.MAJORS_FULL || {};
  var TYPES = global.MAJOR_TYPES || { byCode: {}, byName: {} };
  var REQ = global.SUBJECT_REQ || {};
  var CAREER = global.CAREER_DATA || { holland: {}, mbti: {} };
  var LEVELS = ['本科', '高职本科', '专科'];
  var SUBJ = { '物理': 'physics', '化学': 'chemistry', '生物': 'biology', '历史': 'history', '政治': 'politics', '地理': 'geography' };
  var TYPE_NAME = { R: '现实型', I: '研究型', A: '艺术型', S: '社会型', E: '企业型', C: '常规型' };

  function hollandCode(norm, balanced) {
    if (balanced) return { code: '均衡型', types: [] };
    var types = Object.keys(norm || {}).sort(function (a, b) { return (norm[b] || 0) - (norm[a] || 0); }).slice(0, 3);
    return { code: types.join(''), types: types };
  }

  function typesOf(m) {
    var t = (TYPES.byCode || {})[m.code] || (TYPES.byName || {})[m.n];
    return t ? t.types : '';
  }

  function reqOf(code) {
    var r = REQ[code];
    if (!r) return null;
    return { raw: r.raw || '', options: r.options || [] };
  }

  function recommendMajors(types, opts) {
    opts = opts || {};
    if (!types || !types.length) return [];
    var seen = {}, results = [];
    LEVELS.forEach(function (level) {
      (FULL[level] || []).forEach(function (m) {
        var ts = typesOf(m);
        if (!ts) return;
        ts = ts.split(',');
        var match = 0;
        ts.forEach(function (t, idx) {
          var p = types.indexOf(t);
          if (p >= 0) match += (ts.length - idx) * (types.length - p);
        });
        var maxPossible = 0;
        for (var k = 0; k < Math.min(ts.length, types.length); k++) {
          maxPossible += (ts.length - k) * (types.length - k);
        }
        if (!maxPossible) return;
        var pct = Math.min(100, Math.round(match / maxPossible * 100));
        if (pct < 40) return;
        var key = (m.code || '') + '|' + m.n;
        if (seen[key]) return;
        seen[key] = 1;
        var info = (TYPES.byCode || {})[m.code] || (TYPES.byName || {})[m.n] || {};
        var rq = reqOf(m.code);
        results.push({
          name: m.n, code: m.code || '', level: m.lv || level, category: m.c || '', sub: m.s || '',
          match: pct, types: ts.join(''), req: rq, src: info.source || 'rule',
          hasReq: rq ? 1 : 0, hot: Number(m.hot) || 0,
          desc: (m.desc || m.goal || '').substring(0, 80)
        });
      });
    });
    results.sort(function (a, b) {
      return b.match - a.match || b.hasReq - a.hasReq ||
        (b.src === 'reference' ? 1 : 0) - (a.src === 'reference' ? 1 : 0) ||
        b.hot - a.hot || a.name.localeCompare(b.name);
    });
    return results.slice(0, opts.limit || 10);
  }

  function recommendCareers(types, mbti) {
    var h = [];
    (types || []).forEach(function (t) {
      (CAREER.holland[t] || []).slice(0, 2).forEach(function (c) { if (h.indexOf(c) < 0) h.push(c); });
    });
    ['R', 'I', 'A', 'S', 'E', 'C'].forEach(function (t) {
      if (h.length >= 5) return;
      (CAREER.holland[t] || []).forEach(function (c) { if (h.indexOf(c) < 0 && h.length < 5) h.push(c); });
    });
    var m = CAREER.mbti[mbti] || [];
    return { holland: h.slice(0, 5), mbti: m.slice(0, 5), mbtiCode: mbti || '' };
  }

  function majorToDemand(codes) {
    var d = { physics: 0, chemistry: 0, biology: 0, history: 0, politics: 0, geography: 0 };
    (codes || []).forEach(function (code) {
      var r = REQ[code];
      if (!r || !r.options) return;
      r.options.forEach(function (opt) {
        var first = true;
        opt.forEach(function (cn) {
          var k = SUBJ[cn];
          if (k) d[k] += first ? 3 : 1;
          first = false;
        });
      });
    });
    return d;
  }

  global.Recommend = {
    hollandCode: hollandCode, recommendMajors: recommendMajors,
    recommendCareers: recommendCareers, majorToDemand: majorToDemand,
    typeName: function (t) { return TYPE_NAME[t] || t; }
  };
})(window);
