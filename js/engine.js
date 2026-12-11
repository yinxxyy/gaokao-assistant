/* 计分与选科研判引擎（原生 JS，无依赖）
 * 计分规则：
 *   level5 量表：选第 i 项得 (5 - i) 分（5/4/3/2/1）
 *   level5rev：选第 i 项得 (i + 1) 分（1/2/3/4/5）
 *   mbti：A/B 各计 1 分，按维度组取高者
 * 研判逻辑：学科兴趣 × 多元智能 × 性格/职业倾向 → 3+1+2 选科建议
 */
(function (global) {
  'use strict';

  var BANK = global.QUESTION_BANK;
  // 本网站不保存任何用户数据：状态只存在于当前页面内存中，刷新即重新开始
  var MEM = null;

  function normalize(d) {
    d = d || {};
    if (!d.answers) d.answers = {};
    if (!d.done) d.done = {};
    if (!d.base) d.base = null;
    if (!d.intent) d.intent = { careers: [], majors: [] };
    return d;
  }
  function loadAll() {
    if (!MEM) MEM = normalize(null);
    return MEM;
  }
  function saveAll(data) { MEM = normalize(data); }
  function getAnswers(type) {
    var d = loadAll();
    return d.answers[type] || [];
  }
  function setAnswer(type, index, value) {
    var d = loadAll();
    if (!d.answers[type]) d.answers[type] = [];
    d.answers[type][index] = value;
    saveAll(d);
  }
  // 有效作答判据：排除 undefined、null（JSON 稀疏数组空位会变成 null）
  function isValidAnswer(v) {
    return v !== undefined && v !== null && v !== '';
  }
  function markDone(type) {
    var d = loadAll();
    d.done[type] = true;
    saveAll(d);
  }
  function isDone(type) {
    var d = loadAll();
    var bank = BANK[type];
    if (!bank) return false;
    var ans = d.answers[type] || [];
    // 答案完整性为准：done 标记只是辅助，答案不全一律不算完成
    for (var i = 0; i < bank.items.length; i++) {
      if (!isValidAnswer(ans[i])) return false;
    }
    return true;
  }
  function doneCount() {
    var n = 0;
    ['holland', 'mbti', 'interest', 'multi'].forEach(function (k) { if (isDone(k)) n++; });
    return n;
  }
  function resetAll() { saveAll({ answers: {}, done: {}, base: null, intent: { careers: [], majors: [] } }); }
  // 清空某套测评的作答与完成状态（重测用）
  function resetTest(type) {
    var d = loadAll();
    if (d.answers) delete d.answers[type];
    if (d.done) delete d.done[type];
    saveAll(d);
  }

  /* ---------- 基础信息 / 个人意向 ---------- */
  function getBase() { return loadAll().base || null; }
  function setBase(base) {
    var d = loadAll(); d.base = base; saveAll(d);
  }
  function isBaseDone() {
    var b = getBase();
    return !!(b && (b.combos || []).length > 0 && Object.keys(b.scores || {}).length > 0);
  }
  function getIntent() {
    var d = loadAll();
    if (!d.intent) d.intent = { careers: [], majors: [] };
    return d.intent;
  }
  function setIntent(intent) {
    var d = loadAll(); d.intent = intent; saveAll(d);
  }
  function isIntentDone() {
    var it = getIntent();
    return (it.careers || []).length >= 3 && (it.majors || []).length >= 5;
  }
  // 自愈：若某套测评的作答数已达题目总数而 done 未置位（历史遗留），则自动补齐
  function syncDone() {
    var d = loadAll(), changed = false;
    ['holland', 'mbti', 'interest', 'multi'].forEach(function (t) {
      var ans = d.answers[t] || [];
      var bank = BANK[t];
      if (!bank) return;
      var n = 0;
      for (var i = 0; i < bank.items.length; i++) {
        if (isValidAnswer(ans[i])) n++;
      }
      if (n >= bank.items.length && !d.done[t]) { d.done[t] = true; changed = true; }
    });
    if (changed) saveAll(d);
  }
  // 流程完成度：基础信息 + 4测评 + 个人意向
  function progress() {
    return {
      base: isBaseDone(),
      tests: doneCount(),
      intent: isIntentDone(),
      total: (isBaseDone() ? 1 : 0) + doneCount() + (isIntentDone() ? 1 : 0),
      all: isBaseDone() && doneCount() === 4 && isIntentDone()
    };
  }

  /* ---------- 计分（真实题库：按选项自带 type/point 累加） ---------- */
  function score(type) {
    var bank = BANK[type];
    var answers = getAnswers(type);
    var dimTotals = {};
    var maxPer = {};
    bank.dims.forEach(function (dim) { dimTotals[dim.k] = 0; maxPer[dim.k] = 0; });

    if (bank.scale === 'mbti') {
      bank.items.forEach(function (item, i) {
        var v = answers[i];
        if (v === undefined || v === null) return;
        var opt = v === 'a' ? item.a : (v === 'b' ? item.b : null);
        if (opt && dimTotals[opt.k] !== undefined) {
          dimTotals[opt.k] += Number(opt.p || 1);
          maxPer[opt.k] += 1;
        }
      });
      var mbti = '';
      [['E', 'I'], ['S', 'N'], ['T', 'F'], ['J', 'P']].forEach(function (pair) {
        mbti += dimTotals[pair[0]] >= dimTotals[pair[1]] ? pair[0] : pair[1];
      });
      return { raw: dimTotals, mbti: mbti, answers: answers, complete: isDone(type) };
    }

    // 其他测评：选项 {l,t,p}，按 t 维度累加 p
    bank.items.forEach(function (item, i) {
      var v = answers[i];
      if (v === undefined || v === null) return;
      var opt = item.opts && item.opts[v];
      if (opt && dimTotals[opt.t] !== undefined) {
        dimTotals[opt.t] += Number(opt.p || 0);
      }
    });
    // 每个维度的理论满分 = 该维度所有选项的最大 point 之和
    bank.items.forEach(function (item) {
      var seen = {};
      (item.opts || []).forEach(function (opt) {
        if (dimTotals[opt.t] === undefined || seen[opt.t]) return;
        // 取该维度在此题上的最高分
        var mx = 0;
        (item.opts || []).forEach(function (o) {
          if (o.t === opt.t) mx = Math.max(mx, Number(o.p || 0));
        });
        maxPer[opt.t] += mx;
        seen[opt.t] = true;
      });
    });
    var normalized = {};
    bank.dims.forEach(function (dim) {
      normalized[dim.k] = maxPer[dim.k] ? Math.round(dimTotals[dim.k] / maxPer[dim.k] * 100) : 0;
    });
    return {
      raw: dimTotals,
      norm: normalized,
      max: maxPer,
      answers: answers,
      complete: isDone(type)
    };
  }

  /* ---------- 研判 ---------- */
  var SUBJECT_NAME = {
    physics: '物理', chemistry: '化学', biology: '生物',
    history: '历史', politics: '政治', geography: '地理'
  };
  var SUBJECT_KEYS = ['physics', 'chemistry', 'biology', 'history', 'politics', 'geography'];
  var SUBJECT_ALIAS = {
    '物理': 'physics', '化学': 'chemistry', '生物': 'biology',
    '历史': 'history', '政治': 'politics', '思政': 'politics', '地理': 'geography'
  };

  // 统一选科要求："/" 分隔可选方案，"+" 分隔同时要求；空 / 不限 均视为不限制
  function reqOptions(req) {
    if (!req) return [[]];
    var raw = String(req).replace(/\s+/g, '');
    if (!raw || raw === '不限' || raw === '无限制') return [[]];
    var out = [];
    raw.split('/').forEach(function (part) {
      var keys = [];
      part.split('+').forEach(function (name) {
        var key = SUBJECT_ALIAS[name.replace(/要求$/, '')] || SUBJECT_ALIAS[name];
        if (key && keys.indexOf(key) < 0) keys.push(key);
      });
      if (!keys.length) keys = [];
      var exists = out.some(function (o) { return o.length === keys.length && o.every(function (k) { return keys.indexOf(k) >= 0; }); });
      if (!exists) out.push(keys);
    });
    return out.length ? out : [[]];
  }
  function reqSatisfied(req, comboKeys) {
    var chosen = {};
    (comboKeys || []).forEach(function (k) { chosen[k] = true; });
    return reqOptions(req).some(function (opt) {
      return opt.every(function (k) { return chosen[k]; });
    });
  }
  function reqDemand(req) {
    var out = {};
    SUBJECT_KEYS.forEach(function (k) { out[k] = 0; });
    var opts = reqOptions(req);
    if (!opts.length || (opts.length === 1 && !opts[0].length)) return out;
    opts.forEach(function (opt) {
      opt.forEach(function (k) {
        out[k] += 2 / opts.length;
        if (k === 'physics' || k === 'history') out[k] += 1 / opts.length;
      });
    });
    return out;
  }

  // 多元智能（真实维度名）-> 学科 的映射权重
  var INTL_SUBJECT = {
    physics:   { '数理逻辑智能': 0.65, '视觉空间智能': 0.35 },
    chemistry: { '数理逻辑智能': 0.55, '自然观察智能': 0.45 },
    biology:   { '自然观察智能': 0.70, '肢体-动觉智能': 0.30 },
    history:   { '言语语言智能': 0.60, '自我内省智能': 0.40 },
    politics:  { '人际关系智能': 0.60, '言语语言智能': 0.40 },
    geography: { '视觉空间智能': 0.55, '自然观察智能': 0.45 }
  };

  // 霍兰德类型 -> 学科加成
  var HOLLAND_SUBJECT = {
    R: { physics: 8, chemistry: 5, geography: 4 },
    I: { physics: 8, chemistry: 8, biology: 6 },
    A: { history: 7, geography: 5 },
    S: { politics: 8, history: 6 },
    E: { politics: 7, history: 5 },
    C: { chemistry: 5, biology: 4, geography: 4 }
  };

  // MBTI 倾向 -> 学科加成
  var MBTI_SUBJECT = {
    T: { physics: 6, chemistry: 5 }, F: { history: 6, politics: 5 },
    N: { physics: 4, geography: 5 }, S: { chemistry: 4, biology: 4 },
    J: { chemistry: 3, biology: 3 }, P: { geography: 4, history: 3 }
  };

  // 12 种 3+1+2 组合的近似专业覆盖率（%），键 = 首选科目 + 按字母序排列的两门再选科目
  var COVERAGE = {
    'physics-biology-chemistry': 96, 'physics-chemistry-politics': 96,
    'physics-chemistry-geography': 94, 'physics-biology-politics': 88,
    'physics-biology-geography': 87, 'physics-geography-politics': 82,
    'history-biology-chemistry': 65, 'history-chemistry-politics': 65,
    'history-chemistry-geography': 62, 'history-biology-politics': 60,
    'history-biology-geography': 58, 'history-geography-politics': 50
  };

  function topKeys(map, n) {
    return Object.keys(map).sort(function (a, b) { return map[b] - map[a]; }).slice(0, n);
  }

  function judge() {
    var RC = global.Recommend;
    var sHolland = score('holland');
    var sMulti = score('multi');
    var sInterest = score('interest');
    var sMbti = score('mbti');

    // 霍兰德前三个主导类型；若六维分数极接近（差<8）则标记为均衡型
    var hollandValues = Object.keys(sHolland.norm).map(function (k) { return sHolland.norm[k]; });
    var spread = Math.max.apply(null, hollandValues) - Math.min.apply(null, hollandValues);
    var hollandBalanced = spread < 8;
    var hollandTop = hollandBalanced ? [] : topKeys(sHolland.norm, 3);
    var reco = null;
    if (RC && hollandTop.length) {
      try {
        var hc = RC.hollandCode(sHolland.norm, hollandBalanced);
        var rMajors = RC.recommendMajors(hc.types, { limit: 8 });
        reco = {
          code: hc.code, types: hc.types, majors: rMajors,
          careers: RC.recommendCareers(hc.types, sMbti.mbti || ''),
          demand: RC.majorToDemand(rMajors.map(function (x) { return x.code; }))
        };
      } catch (e) { console.error('推荐模块异常', e); }
    }
    // 多元智能归一化分数
    var intNorm = sMulti.norm;

    // 各科成绩强弱：按学生本人 9 科最高分归一化到 0-100（相对优势）
    var base = getBase();
    var scores = (base && base.scores) || {};
    var scoreKeys = ['chinese','math','english','physics','chemistry','biology','politics','history','geography'];
    var subjectScoreKeys = {
      physics: 'physics', chemistry: 'chemistry', biology: 'biology',
      history: 'history', politics: 'politics', geography: 'geography'
    };
    var maxScore = 0;
    scoreKeys.forEach(function (k) { if (scores[k] !== undefined) maxScore = Math.max(maxScore, Number(scores[k])); });
    var scoreStrength = {};
    SUBJECT_KEYS.forEach(function (sub) {
      var k = subjectScoreKeys[sub];
      scoreStrength[sub] = (maxScore > 0 && scores[k] !== undefined) ? Math.round(Number(scores[k]) / maxScore * 100) : 50;
    });
    var hasScores = maxScore > 0;

    // 每科能力倾向（由多元智能映射）
    var ability = {};
    SUBJECT_KEYS.forEach(function (sub) {
      var w = INTL_SUBJECT[sub], val = 0;
      Object.keys(w).forEach(function (ik) { val += (intNorm[ik] || 0) * w[ik]; });
      ability[sub] = Math.round(val);
    });

    // 职业方向倾向（霍兰德 + MBTI 加成，基准 50）
    var career = {};
    SUBJECT_KEYS.forEach(function (sub) { career[sub] = 50; });
    if (!hollandBalanced) {
      hollandTop.forEach(function (hk) {
        var bonus = HOLLAND_SUBJECT[hk] || {};
        SUBJECT_KEYS.forEach(function (sub) { if (bonus[sub]) career[sub] += bonus[sub]; });
      });
    }
    if (sMbti.mbti) {
      sMbti.mbti.split('').forEach(function (ch) {
        var bonus = MBTI_SUBJECT[ch] || {};
        SUBJECT_KEYS.forEach(function (sub) { if (bonus[sub]) career[sub] += bonus[sub]; });
      });
    }
    SUBJECT_KEYS.forEach(function (sub) { career[sub] = Math.min(100, career[sub]); });

    // 意向专业目标倒推：统计各科目被意向专业要求的次数
    var intent = getIntent();
    var majors = intent.majors || [];
    var targetDemand = {};
    SUBJECT_KEYS.forEach(function (sub) { targetDemand[sub] = 0; });
    majors.forEach(function (m) {
      var d = reqDemand(m.req);
      SUBJECT_KEYS.forEach(function (sub) { targetDemand[sub] += d[sub]; });
    });
    // 霍兰德推荐专业的选科需求并入意向需求（意向优先，推荐作为补充）
    if (reco && reco.demand) {
      SUBJECT_KEYS.forEach(function (sub) { targetDemand[sub] += (reco.demand[sub] || 0) * 0.6; });
    }
    var demandMax = 0;
    SUBJECT_KEYS.forEach(function (sub) { demandMax = Math.max(demandMax, targetDemand[sub]); });
    var targetScore = {};
    SUBJECT_KEYS.forEach(function (sub) {
      targetScore[sub] = demandMax ? Math.round(targetDemand[sub] / demandMax * 100) : 50;
    });

    // 综合得分
    // 有成绩：兴趣 35% + 智能 25% + 职业 15% + 意向 15% + 成绩 10%
    // 无成绩：兴趣 40% + 智能 30% + 职业 15% + 意向 15%
    var composite = {};
    SUBJECT_KEYS.forEach(function (sub) {
      var v = (sInterest.norm[sub] || 0) * (hasScores ? 0.35 : 0.40) +
        ability[sub] * (hasScores ? 0.25 : 0.30) +
        career[sub] * 0.15 + targetScore[sub] * 0.15;
      if (hasScores) v += scoreStrength[sub] * 0.10;
      composite[sub] = Math.round(v);
    });

    // 首选科目：物理 vs 历史（若意向专业明确只要求其一，则优先满足）
    var primary;
    if (targetDemand.physics > 0 && targetDemand.history === 0) primary = 'physics';
    else if (targetDemand.history > 0 && targetDemand.physics === 0) primary = 'history';
    else primary = composite.physics >= composite.history ? 'physics' : 'history';
    var otherPrimary = primary === 'physics' ? 'history' : 'physics';

    // 再选科目：从另外四科中取前二
    var secondaries = ['chemistry', 'biology', 'politics', 'geography']
      .sort(function (a, b) { return composite[b] - composite[a]; });
    var combo = [primary, secondaries[0], secondaries[1]];
    var altCombo = [primary, secondaries[0], secondaries[2]];
    var contrastCombo = [otherPrimary, secondaries[0], secondaries[1]];

    // 若学校已开设选科组合，则将推荐组合约束在学校实际开设范围内
    var schoolCombos = (base && base.combos) || [];
    function comboInSchool(arr) {
      if (!schoolCombos.length) return true;
      var name = arr.map(function (k) { return SUBJECT_NAME[k]; }).join('+');
      return schoolCombos.indexOf(name) >= 0;
    }
    if (schoolCombos.length) {
      // 枚举全部 12 种组合，按综合得分排序，取学校开设中得分最高的作为首选/备选/对比
      var allCombos = [];
      ['physics', 'history'].forEach(function (pr) {
        ['chemistry', 'biology', 'politics', 'geography'].forEach(function (a, i) {
          ['chemistry', 'biology', 'politics', 'geography'].forEach(function (b, j) {
            if (j <= i) return;
            var arr = [pr, a, b];
            var nm = arr.map(function (k) { return SUBJECT_NAME[k]; }).join('+');
            if (schoolCombos.indexOf(nm) < 0) return;
            allCombos.push({ keys: arr, score: Math.round((composite[pr] + composite[a] + composite[b]) / 3) });
          });
        });
      });
      allCombos.sort(function (a, b) { return b.score - a.score; });
      if (allCombos.length) combo = allCombos[0].keys;
      if (allCombos.length > 1) altCombo = allCombos[1].keys;
      // 对比组合优先取不同首选科目的学校开设组合，避免与备选重复
      var diffPrimary = allCombos.filter(function (c) { return c.keys[0] !== combo[0]; });
      if (diffPrimary.length) contrastCombo = diffPrimary[0].keys;
      else if (allCombos.length > 2) contrastCombo = allCombos[2].keys;
      // 满足学校开设约束时，重定首选科目
      primary = combo[0];
      otherPrimary = primary === 'physics' ? 'history' : 'physics';
    }

    function comboKey(arr) {
      return [arr[0]].concat(arr.slice(1).sort()).join('-');
    }
    function comboName(arr) { return arr.map(function (k) { return SUBJECT_NAME[k]; }).join(' + '); }
    function coverage(arr) { return COVERAGE[comboKey(arr)] || 0; }
    // 某组合能满足的意向专业数量
    function satisfyCount(arr) {
      var chosen = {};
      arr.forEach(function (k) { chosen[k] = true; });
      var n = 0;
      majors.forEach(function (m) {
        if (reqSatisfied(m.req, arr)) n++;
      });
      return n;
    }

    return {
      holland: sHolland,
      mbti: sMbti,
      interest: sInterest,
      multi: sMulti,
      ability: ability,
      career: career,
      composite: composite,
      hollandTop: hollandTop,
      hollandBalanced: hollandBalanced,
      primary: primary,
      secondaries: secondaries,
      combos: {
        first: { keys: combo, name: comboName(combo), coverage: coverage(combo), satisfy: satisfyCount(combo), score: Math.round((composite[combo[0]] + composite[combo[1]] + composite[combo[2]]) / 3) },
        alt: { keys: altCombo, name: comboName(altCombo), coverage: coverage(altCombo), satisfy: satisfyCount(altCombo), score: Math.round((composite[altCombo[0]] + composite[altCombo[1]] + composite[altCombo[2]]) / 3) },
        contrast: { keys: contrastCombo, name: comboName(contrastCombo), coverage: coverage(contrastCombo), satisfy: satisfyCount(contrastCombo), score: Math.round((composite[contrastCombo[0]] + composite[contrastCombo[1]] + composite[contrastCombo[2]]) / 3) }
      },
      intent: intent,
      majorCount: majors.length,
      targetDemand: targetDemand,
      base: base,
      scores: scores,
      scoreStrength: scoreStrength,
      hasScores: hasScores,
      recommend: reco,
      done: doneCount() === 4
    };
  }

  global.Engine = {
    BANK: BANK,
    SUBJECT_NAME: SUBJECT_NAME,
    SUBJECT_KEYS: SUBJECT_KEYS,
    loadAll: loadAll,
    getAnswers: getAnswers,
    setAnswer: setAnswer,
    markDone: markDone,
    isDone: isDone,
    doneCount: doneCount,
    getBase: getBase,
    setBase: setBase,
    isBaseDone: isBaseDone,
    getIntent: getIntent,
    setIntent: setIntent,
    isIntentDone: isIntentDone,
    syncDone: syncDone,
    progress: progress,
    resetAll: resetAll,
    resetTest: resetTest,
    exportData: function () { return JSON.stringify(loadAll()); },
    importData: function (json) {
      var d = JSON.parse(json);
      if (!d || typeof d !== 'object') throw new Error('数据格式错误');
      saveAll(normalize(d));
    },
    score: score,
    judge: judge,
    reqOptions: reqOptions,
    reqSatisfied: reqSatisfied
  };
})(window);
