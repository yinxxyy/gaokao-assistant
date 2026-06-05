<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>志翼翱翔 - 霍兰德职业兴趣测试与高考专业推荐</title>
    <style>
        :root {
            --primary: #4f46e5;
            --primary-dark: #3730a3;
            --primary-light: #eef2ff;
            --success: #059669;
            --warning: #d97706;
            --danger: #dc2626;
            --bg: #f1f5f9;
            --card-bg: #ffffff;
            --text: #1e293b;
            --text-secondary: #64748b;
            --border: #e2e8f0;
            --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
            --shadow: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
            --shadow-md: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06);
            --shadow-lg: 0 10px 25px rgba(0,0,0,0.1), 0 4px 10px rgba(0,0,0,0.06);
            --radius: 16px;
            --radius-sm: 10px;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
            background: var(--bg);
            color: var(--text);
            line-height: 1.7;
            min-height: 100vh;
        }
        .header {
            background: linear-gradient(135deg, #312e81 0%, #4f46e5 40%, #7c3aed 100%);
            color: white;
            padding: 20px 0;
            box-shadow: 0 4px 24px rgba(79,70,229,0.3);
            position: sticky;
            top: 0;
            z-index: 100;
            backdrop-filter: blur(10px);
        }
        .header-inner {
            max-width: 1100px;
            margin: 0 auto;
            padding: 0 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 14px;
        }
        .header .logo {
            font-size: 1.55rem;
            font-weight: 800;
            letter-spacing: 2px;
            background: linear-gradient(90deg, #fbbf24, #fde68a);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        .header .logo span { -webkit-text-fill-color: #fbbf24; }
        .header .subtitle { font-size: 0.85rem; opacity: 0.8; margin-top: 2px; }
        .nav-links { display: flex; gap: 6px; flex-wrap: wrap; }
        .nav-btn {
            padding: 9px 20px;
            border-radius: 22px;
            border: 1.5px solid rgba(255,255,255,0.2);
            background: rgba(255,255,255,0.08);
            color: white;
            cursor: pointer;
            font-size: 0.88rem;
            transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
            font-weight: 500;
            position: relative;
            overflow: hidden;
        }
        .nav-btn::before {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, rgba(255,255,255,0.15), transparent);
            opacity: 0;
            transition: opacity 0.3s;
        }
        .nav-btn:hover::before { opacity: 1; }
        .nav-btn:hover { background: rgba(255,255,255,0.2); border-color: rgba(255,255,255,0.5); transform: translateY(-1px); }
        .nav-btn.active {
            background: white;
            color: #4f46e5;
            border-color: white;
            font-weight: 700;
            box-shadow: 0 2px 12px rgba(0,0,0,0.15);
        }
        .container { max-width: 1000px; margin: 0 auto; padding: 36px 20px 60px; }
        .page { display: none; }
        .page.active { display: block; animation: fadeIn 0.4s cubic-bezier(0.4,0,0.2,1); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        .card {
            background: var(--card-bg);
            border-radius: var(--radius);
            padding: 32px 36px;
            margin-bottom: 20px;
            box-shadow: var(--shadow-md);
            border: 1px solid var(--border);
            transition: box-shadow 0.3s;
        }
        .card:hover { box-shadow: var(--shadow-lg); }
        .card h2 {
            font-size: 1.3rem;
            margin-bottom: 10px;
            color: #312e81;
            display: flex;
            align-items: center;
            gap: 10px;
            padding-bottom: 12px;
            border-bottom: 2px solid var(--primary-light);
        }
        .card h3 { font-size: 1.08rem; margin-bottom: 12px; color: #334155; }
        .card-intro {
            background: linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%);
            border: 1px solid #c7d2fe;
            border-radius: var(--radius);
            padding: 28px 32px;
            margin-bottom: 20px;
            text-align: center;
        }
        .card-intro h2 { color: #3730a3; border-bottom-color: #c7d2fe; }
        .dl-icon {
            width: 52px; height: 52px;
            border-radius: 14px;
            display: flex; align-items: center; justify-content: center;
            font-size: 0.85rem; font-weight: 700;
            color: white; margin-bottom: 12px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.15);
        }
        .dl-icon.school { background: linear-gradient(135deg, #f59e0b, #ea580c); }
        .dl-icon.student { background: linear-gradient(135deg, #4f46e5, #3b82f6); }
        .dl-icon.shandong { background: linear-gradient(135deg, #10b981, #059669); }
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 11px 26px;
            border-radius: 26px;
            border: none;
            font-size: 0.93rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
            text-decoration: none;
            letter-spacing: 0.3px;
        }
        .btn-primary {
            background: linear-gradient(135deg, #4f46e5, #6366f1);
            color: white;
            box-shadow: 0 4px 14px rgba(79,70,229,0.3);
        }
        .btn-primary:hover:not(:disabled) { background: linear-gradient(135deg, #4338ca, #4f46e5); transform: translateY(-2px); box-shadow: 0 6px 20px rgba(79,70,229,0.4); }
        .btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
        .btn-success {
            background: linear-gradient(135deg, #059669, #10b981);
            color: white;
            box-shadow: 0 4px 14px rgba(5,150,105,0.3);
        }
        .btn-success:hover { background: linear-gradient(135deg, #047857, #059669); transform: translateY(-2px); box-shadow: 0 6px 20px rgba(5,150,105,0.4); }
        .btn-outline {
            background: white;
            color: #4f46e5;
            border: 2px solid #4f46e5;
            box-shadow: var(--shadow-sm);
        }
        .btn-outline:hover { background: #eef2ff; border-color: #4338ca; color: #4338ca; transform: translateY(-1px); }
        .btn-sm { padding: 7px 18px; font-size: 0.82rem; border-radius: 20px; }
        .btn-lg { padding: 15px 38px; font-size: 1.08rem; border-radius: 30px; }
        .progress-wrap { padding: 8px 0; }
        .progress-bar { height: 10px; background: #e2e8f0; border-radius: 10px; margin: 20px 0 10px; overflow: hidden; }
        .progress-fill {
            height: 100%;
            background: linear-gradient(90deg, #4f46e5, #7c3aed, #a78bfa);
            border-radius: 10px;
            transition: width 0.6s cubic-bezier(0.4,0,0.2,1);
            box-shadow: 0 0 12px rgba(79,70,229,0.35);
        }
        .question-block {
            background: #f8fafc;
            border-radius: var(--radius-sm);
            padding: 18px 22px;
            margin-bottom: 10px;
            border-left: 4px solid var(--primary);
            transition: all 0.25s;
        }
        .question-block:hover { background: #f1f5f9; box-shadow: var(--shadow-sm); }
        .question-text { font-size: 0.98rem; font-weight: 500; margin-bottom: 12px; color: #334155; }
        .options { display: flex; gap: 8px; flex-wrap: wrap; }
        .option-btn {
            padding: 8px 18px;
            border-radius: 22px;
            border: 2px solid #d1d5db;
            background: white;
            cursor: pointer;
            font-size: 0.85rem;
            transition: all 0.25s;
            color: #4b5563;
            font-weight: 500;
        }
        .option-btn:hover { border-color: #818cf8; color: #4f46e5; background: #eef2ff; transform: translateY(-1px); }
        .option-btn.selected { background: linear-gradient(135deg, #4f46e5, #6366f1); color: white; border-color: transparent; font-weight: 700; box-shadow: 0 2px 8px rgba(79,70,229,0.3); }
        /* 分页步骤条 */
        .step-bar {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0;
            margin-bottom: 24px;
            flex-wrap: wrap;
        }
        .step-item {
            display: flex;
            align-items: center;
            cursor: pointer;
            transition: all 0.25s;
            position: relative;
        }
        .step-dot {
            width: 42px; height: 42px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            font-size: 1rem;
            color: white;
            transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            position: relative;
            z-index: 1;
        }
        .step-dot.inactive { background: #e2e8f0; color: #94a3b8; box-shadow: none; }
        .step-dot.current { transform: scale(1.15); box-shadow: 0 4px 16px rgba(0,0,0,0.2); }
        .step-dot.done { opacity: 0.6; }
        .step-line {
            width: 32px; height: 3px;
            background: #e2e8f0;
            margin: 0 4px;
            border-radius: 2px;
            transition: background 0.3s;
        }
        .step-line.done { background: var(--primary); }
        .step-label {
            position: absolute;
            top: 48px;
            left: 50%;
            transform: translateX(-50%);
            font-size: 0.7rem;
            font-weight: 600;
            color: #64748b;
            white-space: nowrap;
        }
        .step-label.current { color: #4f46e5; }
        /* 测试内容区：左侧题目 + 右侧答题卡 */
        .test-content {
            display: flex;
            gap: 20px;
            align-items: flex-start;
        }
        .test-main {
            flex: 1;
            min-width: 0;
        }
        .test-sidebar {
            width: 165px;
            flex-shrink: 0;
            position: sticky;
            top: 100px;
            max-height: calc(100vh - 120px);
            overflow-y: auto;
        }
        .answer-grid-title {
            text-align: center;
            font-size: 0.7rem;
            font-weight: 700;
            color: var(--text-secondary);
            margin-bottom: 4px;
            letter-spacing: 1px;
        }
        /* 答题卡 */
        .answer-grid {
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            gap: 2px;
            padding: 6px;
            background: #f8fafc;
            border-radius: var(--radius-sm);
            border: 1px solid var(--border);
        }
        .answer-cell {
            aspect-ratio: 1;
            min-width: 0;
            border-radius: 3px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.55rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.15s;
            color: #94a3b8;
            background: #f1f5f9;
            border: 1.5px solid transparent;
            padding: 0;
        }
        .answer-cell:hover { border-color: #818cf8; transform: scale(1.12); z-index: 1; }
        .answer-cell.answered { background: #d1fae5; color: #059669; border-color: #6ee7b7; }
        .answer-cell.current-page { border-color: #4f46e5; box-shadow: 0 0 0 1.5px rgba(79,70,229,0.2); }
        .answer-cell.current-page.answered { border-color: #059669; box-shadow: 0 0 0 1.5px rgba(5,150,105,0.25); }
        .nav-arrows {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 16px;
            margin-bottom: 24px;
        }
        .type-card {
            background: linear-gradient(135deg, #f0f9ff, #e0f2fe);
            border-radius: var(--radius);
            padding: 20px 24px;
            margin-bottom: 12px;
            border: 1px solid #bae6fd;
            transition: all 0.3s;
        }
        .type-card.high {
            background: linear-gradient(135deg, #ecfdf5, #d1fae5);
            border-color: #6ee7b7;
            box-shadow: 0 0 0 2px rgba(5,150,105,0.1);
        }
        .type-bar { height: 30px; background: #e2e8f0; border-radius: 15px; overflow: hidden; margin: 8px 0; }
        .type-bar-fill {
            height: 100%;
            border-radius: 15px;
            transition: width 0.9s cubic-bezier(0.4,0,0.2,1);
            display: flex;
            align-items: center;
            justify-content: flex-end;
            padding-right: 14px;
            color: white;
            font-weight: 700;
            font-size: 0.85rem;
            min-width: 40px;
        }
        .holland-code-badge {
            display: inline-flex;
            gap: 6px;
            margin: 10px 0;
        }
        .holland-code-badge span {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 44px; height: 44px;
            border-radius: 12px;
            font-size: 1.3rem;
            font-weight: 800;
            color: white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }
        .major-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
        .major-item {
            background: #f8fafc;
            border-radius: var(--radius-sm);
            padding: 16px 20px;
            border: 1px solid var(--border);
            cursor: pointer;
            transition: all 0.25s;
            position: relative;
            overflow: hidden;
        }
        .major-item::after {
            content: '';
            position: absolute;
            top: 0; right: 0;
            width: 40px; height: 40px;
            background: var(--primary-light);
            border-radius: 0 0 0 40px;
            opacity: 0;
            transition: opacity 0.25s;
        }
        .major-item:hover::after { opacity: 1; }
        .major-item:hover {
            background: #eef2ff;
            border-color: #a5b4fc;
            transform: translateY(-3px);
            box-shadow: var(--shadow-md);
        }
        .major-item .major-name { font-weight: 600; color: #3730a3; font-size: 0.95rem; }
        .major-item .major-match { font-size: 0.82rem; color: var(--success); margin-top: 4px; font-weight: 600; }
        .download-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 18px; }
        .download-card {
            background: white;
            border-radius: var(--radius);
            padding: 24px 28px;
            border: 1px solid var(--border);
            transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
            position: relative;
            overflow: hidden;
        }
        .download-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 4px;
            background: linear-gradient(90deg, #4f46e5, #7c3aed);
            opacity: 0;
            transition: opacity 0.3s;
        }
        .download-card:hover::before { opacity: 1; }
        .download-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); border-color: #c7d2fe; }
        .download-card h4 { font-size: 0.98rem; margin-bottom: 8px; color: #1e293b; }
        .download-card .desc { font-size: 0.85rem; color: #64748b; margin-bottom: 14px; }
        .xianyu-section { text-align: center; padding: 36px 24px; }
        .xianyu-section img {
            max-width: 240px;
            border-radius: 16px;
            box-shadow: 0 8px 30px rgba(0,0,0,0.12);
            margin: 20px 0;
            border: 3px solid #f1f5f9;
            transition: transform 0.3s;
        }
        .xianyu-section img:hover { transform: scale(1.02); }
        .xianyu-section .qr-hint {
            color: #dc2626;
            font-weight: 700;
            font-size: 1.05rem;
            margin: 8px 0;
            display: inline-block;
            padding: 6px 20px;
            background: #fef2f2;
            border-radius: 20px;
        }
        .modal-overlay {
            display: none;
            position: fixed;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(15,23,42,0.6);
            backdrop-filter: blur(4px);
            z-index: 200;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .modal-overlay.show { display: flex; animation: modalFadeIn 0.25s ease; }
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal {
            background: white;
            border-radius: var(--radius);
            max-width: 720px;
            width: 100%;
            max-height: 85vh;
            overflow-y: auto;
            padding: 36px;
            box-shadow: 0 20px 60px rgba(0,0,0,0.2);
            position: relative;
            animation: modalSlideIn 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        @keyframes modalSlideIn { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .modal-close {
            position: absolute;
            top: 16px; right: 20px;
            width: 36px; height: 36px;
            border-radius: 50%;
            font-size: 1.3rem;
            cursor: pointer;
            background: #f1f5f9;
            border: none;
            color: #64748b;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
        }
        .modal-close:hover { background: #e2e8f0; color: #1e293b; }
        .tabs { display: flex; gap: 4px; margin-bottom: 20px; border-bottom: 2px solid var(--border); flex-wrap: wrap; }
        .tab {
            padding: 10px 22px;
            cursor: pointer;
            border: none;
            background: none;
            font-size: 0.93rem;
            color: var(--text-secondary);
            border-bottom: 3px solid transparent;
            margin-bottom: -2px;
            transition: all 0.25s;
            font-weight: 500;
            border-radius: 8px 8px 0 0;
        }
        .tab:hover { color: #4f46e5; background: #f8fafc; }
        .tab.active { color: #4f46e5; border-bottom-color: #4f46e5; font-weight: 700; background: var(--primary-light); }
        .search-box { display: flex; gap: 10px; margin-bottom: 20px; }
        .search-box input {
            flex: 1;
            padding: 13px 20px;
            border: 2px solid var(--border);
            border-radius: 28px;
            font-size: 0.95rem;
            outline: none;
            transition: all 0.25s;
            background: #f8fafc;
        }
        .search-box input:focus { border-color: #4f46e5; background: white; box-shadow: 0 0 0 4px rgba(79,70,229,0.08); }
        .footer {
            text-align: center;
            padding: 28px;
            color: #94a3b8;
            font-size: 0.85rem;
            border-top: 1px solid var(--border);
            background: white;
        }
        .tag {
            display: inline-block;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.8rem;
            font-weight: 600;
        }
        .highlight-card {
            background: linear-gradient(135deg, #fefce8, #fffbeb);
            border: 1px solid #fde68a;
            border-radius: var(--radius);
            padding: 24px 28px;
            margin-bottom: 16px;
        }
        @media (max-width: 768px) {
            .header-inner { flex-direction: column; text-align: center; }
            .card { padding: 22px 18px; }
            .download-grid { grid-template-columns: 1fr; }
            .options { flex-direction: column; }
            .option-btn { text-align: center; }
            .modal { padding: 24px 18px; }
            .step-dot { width: 34px; height: 34px; font-size: 0.85rem; }
            .step-line { width: 16px; }
            .step-label { font-size: 0.6rem; top: 38px; }
            .test-content { flex-direction: column; }
            .test-sidebar { width: 100%; position: static; max-height: none; overflow-y: visible; }
            .answer-grid { grid-template-columns: repeat(6, 1fr); gap: 2px; padding: 6px; }
            .answer-cell { font-size: 0.55rem; }
            .nav-arrows { gap: 8px; }
        }
        @media print {
            body { background: white; }
            .header, .nav-links, .btn, .modal-close, .footer { display: none !important; }
            .modal-overlay { position: static; display: block !important; }
            .modal { max-width: 100%; box-shadow: none; padding: 20px; }
        }
    </style>
</head>
<body>

<!-- Header -->
<div class="header">
    <div class="header-inner">
        <div>
            <div class="logo">志翼<span>翱翔高考工作室</span></div>
            <div class="subtitle">霍兰德职业兴趣测试 · 高考专业推荐</div>
        </div>
        <div class="nav-links">
            <button class="nav-btn active" onclick="showPage('test', this)">职业测试</button>
            <button class="nav-btn" onclick="showPage('result', this)" id="nav-result">测试结果</button>
            <button class="nav-btn" onclick="showPage('majors', this)">专业查询</button>
            <button class="nav-btn" onclick="showPage('hotMajors', this)">热门专业</button>
            <button class="nav-btn" onclick="showPage('download', this)">系统下载</button>
        </div>
    </div>
</div>

<div class="container">

    <!-- ========== 测试页面 ========== -->
    <div class="page active" id="page-test">
        <div class="card-intro">
            <h2>霍兰德职业兴趣测试 (SDS)</h2>
            <p style="color:#475569;margin-bottom:16px;font-size:0.95rem;">
                由美国心理学家约翰·霍兰德提出，将人的职业兴趣分为六种类型。根据真实感受作答，系统将为你生成个性化专业推荐报告。
            </p>
            <div class="progress-wrap">
                <div class="progress-bar">
                    <div class="progress-fill" id="progress-fill" style="width:0%"></div>
                </div>
                <p style="text-align:center;color:var(--text-secondary);font-weight:600;" id="progress-text">0 / 144 题已完成</p>
            </div>
        </div>
        <!-- 步骤条 -->
        <div class="step-bar" id="step-bar"></div>
        <!-- 测试内容区（左侧题目 + 右侧答题卡） -->
        <div class="test-content">
            <!-- 左侧：题目区 -->
            <div class="test-main">
                <div id="questions-container"></div>
                <!-- 翻页按钮 -->
                <div class="nav-arrows" id="nav-arrows">
                    <button class="btn btn-outline btn-sm" id="prev-page-btn" style="display:none;" onclick="prevPage()">← 上一页</button>
                    <span id="page-indicator" style="font-weight:600;color:var(--text-secondary);font-size:0.9rem;"></span>
                    <button class="btn btn-primary btn-sm" id="next-page-btn" onclick="nextPage()">下一页 →</button>
                </div>
            </div>
            <!-- 右侧：答题卡总览 -->
            <div class="test-sidebar">
                <div class="answer-grid-title">答题卡</div>
                <div class="answer-grid" id="answer-grid"></div>
            </div>
        </div>
        <!-- 提交区域 -->
        <div class="card" style="text-align:center;padding:36px;display:none;" id="submit-area">
            <button class="btn btn-primary btn-lg" onclick="submitTest()" id="submit-btn" disabled>提交测试 · 查看结果</button>
            <p style="margin-top:14px;color:var(--text-secondary);font-size:0.88rem;font-weight:500;" id="submit-hint">
                请完成全部144道题目后再提交
            </p>
        </div>
    </div>

    <!-- ========== 结果页面 ========== -->
    <div class="page" id="page-result">
        <div class="card" id="result-content">
            <h2>你的霍兰德测试结果</h2>
            <p style="color:var(--text-secondary);margin-bottom:16px;">请先完成测试以查看结果。</p>
        </div>
        <div id="result-detail" style="display:none;">
            <div class="card" id="scores-card"></div>
            <div class="card" id="recommend-card"></div>
            <div class="card" style="text-align:center;">
                <button class="btn btn-primary btn-lg" onclick="openReport()">查看完整报告</button>
                <button class="btn btn-outline btn-lg" style="margin-left:12px;" onclick="downloadReport()">下载报告 (PDF)</button>
            </div>
        </div>
    </div>

    <!-- ========== 热门专业介绍页面 ========== -->
    <div class="page" id="page-hotMajors">
        <div class="card">
            <h2>热门专业介绍</h2>
            <p style="color:var(--text-secondary);margin-bottom:20px;">
                结合近三年高考录取趋势和就业市场需求，以下专业持续火爆，发展前景广阔。
            </p>
            <div class="tabs" id="hot-tabs">
                <button class="tab active" onclick="switchHotTab('recent', this)">近三年热门</button>
                <button class="tab" onclick="switchHotTab('future', this)">未来潜力</button>
                <button class="tab" onclick="switchHotTab('analysis', this)">趋势分析</button>
            </div>
            <div id="hot-content"></div>
        </div>
    </div>

    <!-- ========== 专业查询页面 ========== -->
    <div class="page" id="page-majors">
        <div class="card">
            <h2>高考专业详细介绍</h2>
            <p style="color:var(--text-secondary);margin-bottom:16px;">
                涵盖普通本科、高职本科、专科全部专业，共2012个。按学历层次→门类→大类→专业名称查询。
            </p>
            <!-- 学历层次Tab -->
            <div class="tabs" id="level-tabs" style="margin-bottom:16px;">
                <button class="tab active" onclick="switchLevel('本科', this)">普通本科 (889)</button>
                <button class="tab" onclick="switchLevel('高职本科', this)">高职本科 (321)</button>
                <button class="tab" onclick="switchLevel('专科', this)">专科 (802)</button>
            </div>
            <!-- 搜索框 -->
            <div class="search-box">
                <input type="text" id="major-search" placeholder="搜索专业名称，如：计算机科学与技术、临床医学..." oninput="filterMajors()">
            </div>
            <!-- 筛选行：门类 + 大类 -->
            <div style="display:flex;gap:12px;margin-bottom:16px;flex-wrap:wrap;">
                <select id="category-select" onchange="onCategoryChange()" style="flex:1;min-width:160px;padding:10px 14px;border:2px solid var(--border);border-radius:12px;font-size:0.9rem;background:#f8fafc;outline:none;cursor:pointer;">
                    <option value="all">全部门类</option>
                </select>
                <select id="subcategory-select" onchange="onSubcategoryChange()" style="flex:1;min-width:160px;padding:10px 14px;border:2px solid var(--border);border-radius:12px;font-size:0.9rem;background:#f8fafc;outline:none;cursor:pointer;">
                    <option value="all">全部大类</option>
                </select>
            </div>
            <!-- 结果统计 -->
            <p id="result-count" style="color:var(--text-secondary);font-size:0.85rem;margin-bottom:12px;"></p>
            <!-- 专业列表 -->
            <div class="major-list" id="major-list"></div>
            <!-- 分页 -->
            <div id="pagination" style="display:flex;justify-content:center;align-items:center;gap:8px;margin-top:20px;flex-wrap:wrap;"></div>
        </div>
    </div>

    <!-- ========== 下载页面 ========== -->
    <div class="page" id="page-download">
        <div class="card">
            <h2>志翼翱翔高考志愿辅助系统</h2>
            <p style="color:var(--text-secondary);margin-bottom:20px;">
                下载志愿填报辅助系统，科学规划你的高考志愿。以下版本均为基础试用版，如需正式版请通过闲鱼小店购买。
            </p>
            <div class="download-grid" id="download-grid"></div>
        </div>
        <div class="card xianyu-section">
            <h2 style="justify-content:center;border-bottom:none;">获取正式版 & 全国各地高考数据</h2>
            <p class="qr-hint">使用闲鱼APP扫描下方二维码进入我的闲鱼小店</p>
            <img src="ewm.jpg" alt="闲鱼小店二维码" style="width:320px;max-width:95%;display:block;margin:0 auto;">
            <p style="color:var(--text-secondary);margin-top:14px;font-size:0.9rem;">
                提供：正式版志愿填报系统 | 各省历年录取数据 | 一分一段表 | 专业录取分数据
            </p>
        </div>
    </div>

</div>

<!-- Report Modal -->
<div class="modal-overlay" id="report-modal">
    <div class="modal" id="report-content">
        <button class="modal-close" onclick="closeReport()">&times;</button>
        <div id="report-body"></div>
    </div>
</div>

<!-- Footer -->
<div class="footer">
    &copy; 2025 志翼翱翔 | 霍兰德职业兴趣测试 | 数据仅供参考，具体请以官方发布为准
</div>

<script>
// ==================== 原有精选数据（用于霍兰德推荐） ====================


// 霍兰德测试题目（144题，每个类型24题）
var questions = [
    // ==================== R - 现实型（1-24） ====================
    {id:1,type:'R',text:'我喜欢操作机器、使用工具来修理或制作物品。'},
    {id:2,type:'R',text:'我喜欢户外工作，比如种植、养殖或建造东西。'},
    {id:3,type:'R',text:'我喜欢动手组装模型、家具或电子设备。'},
    {id:4,type:'R',text:'我对机械原理和电子电路很感兴趣。'},
    {id:5,type:'R',text:'我喜欢运动，擅长需要身体协调的活动。'},
    {id:6,type:'R',text:'我更喜欢具体、实际的任务，而不是抽象的理论。'},
    {id:7,type:'R',text:'我喜欢驾驶车辆或操作大型机械。'},
    {id:8,type:'R',text:'我擅长使用各种工具进行手工制作。'},
    {id:9,type:'R',text:'我对建筑工程和施工技术感兴趣。'},
    {id:10,type:'R',text:'我喜欢将损坏的物品修复好。'},
    {id:11,type:'R',text:'我喜欢在户外进行体力活动，如登山、骑行或露营。'},
    {id:12,type:'R',text:'我对电器的拆装和维修很感兴趣。'},
    {id:13,type:'R',text:'我喜欢用积木、乐高或3D打印制作立体的东西。'},
    {id:14,type:'R',text:'我对汽车、摩托车等交通工具的结构很好奇。'},
    {id:15,type:'R',text:'我喜欢自己动手装修房间或制作家具。'},
    {id:16,type:'R',text:'我擅长体育运动，身体协调性好。'},
    {id:17,type:'R',text:'我对农业、园艺或养殖活动感兴趣。'},
    {id:18,type:'R',text:'我喜欢阅读机械、电子或工程类的科普内容。'},
    {id:19,type:'R',text:'我做事喜欢按部就班、讲求实际效果。'},
    {id:20,type:'R',text:'我善于利用手边的材料制作实用的东西。'},
    {id:21,type:'R',text:'我对无人机、机器人等科技产品的操控感兴趣。'},
    {id:22,type:'R',text:'我做事注重安全规范和操作流程。'},
    {id:23,type:'R',text:'我倾向于通过实践操作来学习新技能。'},
    {id:24,type:'R',text:'我对地理、地质或自然环境有浓厚的兴趣。'},
    // ==================== I - 研究型（25-48） ====================
    {id:25,type:'I',text:'我喜欢探索科学问题，寻找事物背后的原理。'},
    {id:26,type:'I',text:'我喜欢阅读科学类书籍和文章。'},
    {id:27,type:'I',text:'我喜欢做实验来验证假设。'},
    {id:28,type:'I',text:'我对数学推理和逻辑分析很感兴趣。'},
    {id:29,type:'I',text:'我喜欢独立思考和解决复杂问题。'},
    {id:30,type:'I',text:'我对自然现象和科学发现充满好奇。'},
    {id:31,type:'I',text:'我喜欢用数据和事实来分析问题。'},
    {id:32,type:'I',text:'我对编程、算法或人工智能感兴趣。'},
    {id:33,type:'I',text:'我喜欢进行深入的研究和调查。'},
    {id:34,type:'I',text:'我对医学研究和生物科技感兴趣。'},
    {id:35,type:'I',text:'我喜欢阅读学术论文或研究报告。'},
    {id:36,type:'I',text:'我善于从大量信息中归纳出规律。'},
    {id:37,type:'I',text:'我对天文、宇宙或地球科学充满好奇。'},
    {id:38,type:'I',text:'我喜欢设计实验来检验自己的想法。'},
    {id:39,type:'I',text:'我对脑科学、认知科学等前沿领域感兴趣。'},
    {id:40,type:'I',text:'我善于用图表、模型来呈现分析结果。'},
    {id:41,type:'I',text:'我喜欢参加数学竞赛或科技创新活动。'},
    {id:42,type:'I',text:'我遇到问题习惯先查资料再行动。'},
    {id:43,type:'I',text:'我对考古学、历史学研究方法感兴趣。'},
    {id:44,type:'I',text:'我喜欢在安静的环境中专注思考。'},
    {id:45,type:'I',text:'我对化学元素和化学反应很着迷。'},
    {id:46,type:'I',text:'我善于发现事物之间的逻辑关系。'},
    {id:47,type:'I',text:'我喜欢用批判性思维审视各种观点。'},
    {id:48,type:'I',text:'我对环保、生态等可持续发展议题感兴趣。'},
    // ==================== A - 艺术型（49-72） ====================
    {id:49,type:'A',text:'我喜欢绘画、雕塑、摄影等视觉艺术创作。'},
    {id:50,type:'A',text:'我喜欢音乐，会演奏乐器或喜欢唱歌。'},
    {id:51,type:'A',text:'我喜欢写作、诗歌或创意表达。'},
    {id:52,type:'A',text:'我对设计和美学有独特的见解。'},
    {id:53,type:'A',text:'我喜欢用创新的方式表达自己的想法。'},
    {id:54,type:'A',text:'我喜欢参观美术馆、博物馆或艺术展览。'},
    {id:55,type:'A',text:'我对戏剧、影视表演或导演感兴趣。'},
    {id:56,type:'A',text:'我喜欢创造独特的、个性化的作品。'},
    {id:57,type:'A',text:'我对时尚、室内设计或建筑设计感兴趣。'},
    {id:58,type:'A',text:'我喜欢用想象力创造新的事物。'},
    {id:59,type:'A',text:'我经常有丰富的灵感和创意涌现。'},
    {id:60,type:'A',text:'我喜欢欣赏电影、话剧、音乐会等演出。'},
    {id:61,type:'A',text:'我善于用色彩、形状表达情感。'},
    {id:62,type:'A',text:'我对动漫、游戏等创意产业感兴趣。'},
    {id:63,type:'A',text:'我喜欢给自己设计的作品起名字。'},
    {id:64,type:'A',text:'我对书法、篆刻等传统艺术有兴趣。'},
    {id:65,type:'A',text:'我做事不喜欢被条条框框束缚。'},
    {id:66,type:'A',text:'我善于发现日常生活中的美。'},
    {id:67,type:'A',text:'我喜欢剪辑视频或制作短片。'},
    {id:68,type:'A',text:'我对舞蹈、肢体表达感兴趣。'},
    {id:69,type:'A',text:'我经常用不同的角度看待同一个问题。'},
    {id:70,type:'A',text:'我喜欢装饰自己的房间或工位。'},
    {id:71,type:'A',text:'我对陶艺、手工制作等艺术形式感兴趣。'},
    {id:72,type:'A',text:'我喜欢收集有美感或特别的物品。'},
    // ==================== S - 社会型（73-96） ====================
    {id:73,type:'S',text:'我喜欢帮助他人解决困难。'},
    {id:74,type:'S',text:'我喜欢教学或培训他人。'},
    {id:75,type:'S',text:'我善于倾听他人的烦恼并提供支持。'},
    {id:76,type:'S',text:'我喜欢参加志愿活动或社区服务。'},
    {id:77,type:'S',text:'我善于与人沟通和建立关系。'},
    {id:78,type:'S',text:'我对心理学和人类行为很感兴趣。'},
    {id:79,type:'S',text:'我喜欢在团队中合作完成工作。'},
    {id:80,type:'S',text:'我对医疗护理或社会服务感兴趣。'},
    {id:81,type:'S',text:'我喜欢组织集体活动，促进团队和谐。'},
    {id:82,type:'S',text:'我善于理解他人的情绪和需求。'},
    {id:83,type:'S',text:'我喜欢结交新朋友，拓展社交圈。'},
    {id:84,type:'S',text:'我善于调解朋友之间的矛盾。'},
    {id:85,type:'S',text:'我对教育行业充满热情。'},
    {id:86,type:'S',text:'我喜欢照顾老人、儿童或需要帮助的人。'},
    {id:87,type:'S',text:'我善于在众人面前分享自己的观点。'},
    {id:88,type:'S',text:'我对社会学、人类学等人文社科感兴趣。'},
    {id:89,type:'S',text:'我喜欢给别人提出建议和指导。'},
    {id:90,type:'S',text:'我善于营造温馨和谐的社交氛围。'},
    {id:91,type:'S',text:'我对公益事业和慈善活动有热情。'},
    {id:92,type:'S',text:'我喜欢观察和分析社会现象。'},
    {id:93,type:'S',text:'我善于用语言鼓励和激励他人。'},
    {id:94,type:'S',text:'我对心理健康、心理咨询领域感兴趣。'},
    {id:95,type:'S',text:'我喜欢参与讨论小组或读书会。'},
    {id:96,type:'S',text:'我注重人与人之间的情感连接。'},
    // ==================== E - 企业型（97-120） ====================
    {id:97,type:'E',text:'我喜欢领导和组织团队活动。'},
    {id:98,type:'E',text:'我对商业运营和创业很感兴趣。'},
    {id:99,type:'E',text:'我喜欢说服他人接受我的观点。'},
    {id:100,type:'E',text:'我善于制定目标和计划来达成目的。'},
    {id:101,type:'E',text:'我对市场营销和销售感兴趣。'},
    {id:102,type:'E',text:'我喜欢在竞争中获得成就感。'},
    {id:103,type:'E',text:'我善于做决策并承担风险。'},
    {id:104,type:'E',text:'我对政治、法律或管理感兴趣。'},
    {id:105,type:'E',text:'我喜欢在公众面前演讲或展示。'},
    {id:106,type:'E',text:'我善于发现商机并付诸行动。'},
    {id:107,type:'E',text:'我经常主动发起项目或活动。'},
    {id:108,type:'E',text:'我善于激励团队成员发挥潜力。'},
    {id:109,type:'E',text:'我对股票、基金等投资理财感兴趣。'},
    {id:110,type:'E',text:'我喜欢参加辩论赛或模拟商赛。'},
    {id:111,type:'E',text:'我善于与人谈判，争取有利条件。'},
    {id:112,type:'E',text:'我对经济新闻和商业动态保持关注。'},
    {id:113,type:'E',text:'我喜欢设定有挑战性的目标并努力达成。'},
    {id:114,type:'E',text:'我善于在压力下做出决策。'},
    {id:115,type:'E',text:'我对管理学、领导力课程感兴趣。'},
    {id:116,type:'E',text:'我喜欢规划未来并制定行动计划。'},
    {id:117,type:'E',text:'我善于建立人脉网络和商业关系。'},
    {id:118,type:'E',text:'我对国际贸易和全球化话题感兴趣。'},
    {id:119,type:'E',text:'我喜欢评估风险和收益来做出选择。'},
    {id:120,type:'E',text:'我有强烈的成功欲望和进取心。'},
    // ==================== C - 常规型（121-144） ====================
    {id:121,type:'C',text:'我喜欢按照既定的流程和规范工作。'},
    {id:122,type:'C',text:'我善于整理文件和保持工作环境有序。'},
    {id:123,type:'C',text:'我对财务、会计或审计工作感兴趣。'},
    {id:124,type:'C',text:'我喜欢处理数据和制作报表。'},
    {id:125,type:'C',text:'我注重细节，能够发现细微的错误。'},
    {id:126,type:'C',text:'我喜欢在稳定、有规律的环境中工作。'},
    {id:127,type:'C',text:'我善于按照指示准确完成任务。'},
    {id:128,type:'C',text:'我对行政管理和办公事务感兴趣。'},
    {id:129,type:'C',text:'我喜欢制定和执行规章制度。'},
    {id:130,type:'C',text:'我善于管理时间和安排日程。'},
    {id:131,type:'C',text:'我做事讲究条理，不喜欢混乱。'},
    {id:132,type:'C',text:'我善于使用Excel等办公软件处理数据。'},
    {id:133,type:'C',text:'我对档案管理和信息分类有兴趣。'},
    {id:134,type:'C',text:'我喜欢核对账目，确保数字准确无误。'},
    {id:135,type:'C',text:'我善于按照流程一步步完成任务。'},
    {id:136,type:'C',text:'我对税务、法律等规范性工作感兴趣。'},
    {id:137,type:'C',text:'我喜欢做清单，勾掉完成的事项让我满足。'},
    {id:138,type:'C',text:'我善于整理归纳大量的信息。'},
    {id:139,type:'C',text:'我对仓储管理、物流调度等感兴趣。'},
    {id:140,type:'C',text:'我做事有始有终，不会半途而废。'},
    {id:141,type:'C',text:'我善于执行既定的计划和安排。'},
    {id:142,type:'C',text:'我喜欢操作专业的软件系统来处理业务。'},
    {id:143,type:'C',text:'我对数据安全、隐私保护等话题关注。'},
    {id:144,type:'C',text:'我善于建立和维护工作台账与记录。'}
];

var typeInfo = {
    'R': {name:'现实型 (Realistic)',icon:'R',color:'#e67e22',desc:'动手能力强，喜欢具体、实际的任务。偏好户外或机械操作类工作。',traits:'务实、坦率、稳定、节俭、动手能力强'},
    'I': {name:'研究型 (Investigative)',icon:'I',color:'#3498db',desc:'善于观察、分析、推理，喜欢解决抽象问题。偏好科学研究类工作。',traits:'好奇、独立、理性、精确、善于分析'},
    'A': {name:'艺术型 (Artistic)',icon:'A',color:'#e74c3c',desc:'富有想象力和创造力，喜欢自由表达。偏好艺术、文学、设计类工作。',traits:'创新、感性、理想化、自由、善于表达'},
    'S': {name:'社会型 (Social)',icon:'S',color:'#2ecc71',desc:'乐于助人，善于沟通合作。偏好教育、医疗、社会服务类工作。',traits:'友善、热心、合作、理解、善于沟通'},
    'E': {name:'企业型 (Enterprising)',icon:'E',color:'#f39c12',desc:'有领导力，善于说服和影响他人。偏好管理、销售、政治类工作。',traits:'自信、雄心、果断、冒险、善于领导'},
    'C': {name:'常规型 (Conventional)',icon:'C',color:'#9b59b6',desc:'有条理、细致、可靠。偏好数据管理、行政、财务类工作。',traits:'谨慎、高效、有序、服从、自控力强'}
};

var majorsDB = [
    // ==================== 哲学 ====================
    {name:'哲学',category:'哲学',code:'010101',degree:'哲学学士',desc:'培养具有哲学理论思维能力和广博知识的专门人才，研究世界观、价值观和思维方法的基础学科。',courses:'哲学导论、中国哲学史、西方哲学史、逻辑学、伦理学、美学、宗教学、马克思主义哲学。',careers:'高校教师、研究员、公务员、编辑、文化传媒、企业管理咨询。',salary:'应届生8-15万/年，资深学者20-40万',schools:'北京大学、复旦大学、中国人民大学、南京大学、武汉大学、中山大学、北京师范大学',types:'I,A,S'},
    {name:'逻辑学',category:'哲学',code:'010102',degree:'哲学学士',desc:'研究思维规律和推理方法的学科，在人工智能时代重新受到重视。',courses:'数理逻辑、哲学逻辑、逻辑哲学、模态逻辑、集合论、证明论。',careers:'科研机构、高校、计算机科学相关、法律分析。',salary:'应届生8-15万/年，AI逻辑方向15-25万',schools:'北京大学、中国人民大学、南京大学、中山大学、武汉大学',types:'I,C'},
    {name:'宗教学',category:'哲学',code:'010103K',degree:'哲学学士',desc:'研究宗教现象、宗教理论和宗教文化的学科，文化传承与交流的重要方向。',courses:'宗教学导论、佛教史、基督教史、伊斯兰教史、道教史、宗教哲学、宗教社会学。',careers:'高校教师、文化研究机构、文博单位、出版传媒、外事交流。',salary:'应届生8-12万/年，资深学者15-25万',schools:'北京大学、中国人民大学、南京大学、复旦大学、武汉大学',types:'I,A,S'},
    // ==================== 经济学 ====================
    {name:'经济学',category:'经济学',code:'020101',degree:'经济学学士',desc:'研究资源配置、经济运行规律的核心学科，是经管类各专业的基础。',courses:'微观经济学、宏观经济学、计量经济学、政治经济学、经济史、金融学、国际贸易。',careers:'银行、证券公司、政府经济部门、研究机构、企业经济分析。',salary:'应届生10-20万/年，投行/券商20-50万',schools:'北京大学、清华大学、中国人民大学、复旦大学、上海财经大学、武汉大学、南开大学',types:'I,E,C'},
    {name:'经济统计学',category:'经济学',code:'020102',degree:'经济学学士',desc:'研究经济数据收集、分析和建模的学科，大数据时代需求旺盛。',courses:'统计学、计量经济学、国民经济核算、抽样调查、时间序列分析、Python数据分析。',careers:'数据分析师、统计师、金融风控、政府统计部门、市场研究。',salary:'应届生10-22万/年，数据分析师15-35万',schools:'中国人民大学、上海财经大学、厦门大学、东北财经大学、西南财经大学',types:'I,C,E'},
    {name:'国民经济管理',category:'经济学',code:'020103T',degree:'经济学学士',desc:'研究国家经济运行与宏观调控的学科，政府部门和智库需求稳定。',courses:'国民经济管理学、产业经济学、区域经济学、公共经济学、发展规划、政策评估。',careers:'发改委/统计局等政府机关、智库研究员、国企战略规划。',salary:'应届生8-15万/年，政策研究员15-25万',schools:'中国人民大学、北京大学、复旦大学、武汉大学、中央财经大学',types:'E,C,I'},
    {name:'金融学',category:'经济学',code:'020301K',degree:'经济学学士',desc:'研究资金融通和金融市场运行的学科，金融科技（FinTech）是近年大热方向。',courses:'货币银行学、投资学、公司金融、国际金融、金融市场学、风险管理。',careers:'银行、证券、保险、基金、信托、金融监管机构。',salary:'应届生12-25万/年，投行/量化30-60万',schools:'北京大学、清华大学、中国人民大学、复旦大学、上海财经大学、中央财经大学、对外经济贸易大学',types:'E,C,I'},
    {name:'金融工程',category:'经济学',code:'020302',degree:'经济学学士',desc:'运用数学模型和计算机技术解决金融问题的交叉学科，量化交易核心专业。',courses:'金融数学、随机过程、金融衍生品、固定收益证券、金融计算、风险管理模型。',careers:'量化分析师、金融工程师、风险管理师、衍生品交易员。',salary:'应届生20-40万/年，资深量化50-100万',schools:'中国人民大学、厦门大学、上海财经大学、中央财经大学、武汉大学',types:'I,E,C'},
    {name:'保险学',category:'经济学',code:'020303',degree:'经济学学士',desc:'研究保险理论和实务的学科，健康险、养老险方向近年发展迅猛。',courses:'保险学原理、人寿保险、财产保险、再保险、精算学、保险法。',careers:'保险公司、保险精算师、保险经纪、社保基金管理。',salary:'应届生10-18万/年，精算师20-50万',schools:'中央财经大学、对外经济贸易大学、西南财经大学、中南财经政法大学',types:'C,E,I'},
    {name:'国际经济与贸易',category:'经济学',code:'020401',degree:'经济学学士',desc:'研究国际贸易理论和实务操作的学科，跨境电商方向近年需求旺盛。',courses:'国际贸易理论、国际金融、国际贸易实务、国际结算、外贸英语、国际商法。',careers:'外贸公司、跨国公司、海关、商务部门、国际物流、跨境电商。',salary:'应届生8-18万/年，外贸业务15-30万',schools:'对外经济贸易大学、上海对外经贸大学、广东外语外贸大学、南开大学、厦门大学',types:'E,S,C'},
    {name:'财政学',category:'经济学',code:'020201K',degree:'经济学学士',desc:'研究政府收支和财政政策的学科，税务方向人才需求稳定。',courses:'财政学、中国税制、政府预算、公共支出管理、税收筹划、国有资产管理。',careers:'财政局/税务局公务员、税务师事务所、企业税务筹划、金融机构。',salary:'应届生8-15万/年，注册税务师15-25万',schools:'中国人民大学、中央财经大学、上海财经大学、中南财经政法大学、东北财经大学',types:'C,E,I'},
    // ==================== 法学 ====================
    {name:'法学',category:'法学',code:'030101K',degree:'法学学士',desc:'系统学习法律理论和实务的学科，需通过国家统一法律职业资格考试方可执业。',courses:'法理学、宪法学、民法、刑法、行政法、经济法、国际法、诉讼法。',careers:'律师、法官、检察官、公务员、企业法务、公证员。',salary:'应届生8-15万/年，资深律师30-100万',schools:'中国政法大学、北京大学、中国人民大学、武汉大学、华东政法大学、西南政法大学、清华大学',types:'E,I,S'},
    {name:'知识产权',category:'法学',code:'030102T',degree:'法学学士',desc:'研究知识产权保护与管理的交叉学科，科技创新时代需求激增。',courses:'知识产权法、专利法、商标法、著作权法、反不正当竞争法、知识产权管理。',careers:'专利代理人、知识产权律师、企业IP管理、知识产权局。',salary:'应届生10-20万/年，资深专利律师20-50万',schools:'华东政法大学、中国政法大学、北京大学、武汉大学、中南财经政法大学',types:'I,E,C'},
    {name:'政治学与行政学',category:'法学',code:'030201',degree:'法学学士',desc:'研究政治现象和公共行政的学科，公务员考试热门专业。',courses:'政治学原理、中国政府与政治、公共政策学、行政法学、国际政治学、比较政治制度。',careers:'公务员、事业单位、政策研究、国际组织、媒体评论。',salary:'应届生8-15万/年，资深公务员/研究员15-30万',schools:'北京大学、中国人民大学、复旦大学、吉林大学、南京大学',types:'E,S,I'},
    {name:'社会学',category:'法学',code:'030301',degree:'法学学士',desc:'研究社会结构、社会关系和社会变迁的学科，大数据时代社会调查与分析需求增长。',courses:'社会学概论、社会研究方法、社会心理学、社会统计学、城市社会学。',careers:'政府机构、社会组织、市场调研、社区管理、人力资源管理。',salary:'应届生8-15万/年，资深调研分析师15-25万',schools:'北京大学、中国人民大学、南京大学、清华大学、复旦大学、上海大学',types:'I,S,A'},
    {name:'社会工作',category:'法学',code:'030302',degree:'法学学士',desc:'培养专业社会工作者的学科，社会治理和社区服务需求持续增长。',courses:'社会工作概论、个案工作、小组工作、社区工作、社会政策、社会福利。',careers:'社工机构、民政部门、社区服务中心、医院社工、NGO组织。',salary:'应届生7-12万/年，资深社工督导15-20万',schools:'北京大学、中国人民大学、南京大学、华东理工大学、复旦大学',types:'S,I,C'},
    // ==================== 教育学 ====================
    {name:'教育学',category:'教育学',code:'040101',degree:'教育学学士',desc:'研究教育现象、教育规律和教育管理的学科，在线教育方向近年快速发展。',courses:'教育学原理、教育心理学、中外教育史、课程与教学论、教育研究方法。',careers:'教师、教育行政、教育培训、教育研究、教育出版社、在线教育。',salary:'应届生8-15万/年，资深教师15-25万',schools:'北京师范大学、华东师范大学、南京师范大学、东北师范大学、华中师范大学、西南大学',types:'S,I,C'},
    {name:'教育技术学',category:'教育学',code:'040104',degree:'教育学学士',desc:'研究信息技术在教育中应用的交叉学科，在线教育和教育AI方向火热。',courses:'教育技术导论、教学设计、多媒体技术、教育数据分析、在线学习系统、人工智能教育。',careers:'教育产品经理、在线教育运营、教学设计师、教育科技公司。',salary:'应届生10-20万/年，产品经理15-35万',schools:'北京师范大学、华东师范大学、华中师范大学、华南师范大学',types:'I,S,R'},
    {name:'学前教育',category:'教育学',code:'040106',degree:'教育学学士',desc:'培养具备学前教育专业知识和技能的专门人才，三孩政策推动行业需求持续增长。',courses:'学前儿童发展心理学、学前教育学、学前卫生学、幼儿园课程、儿童游戏理论。',careers:'幼儿园教师、早教机构、儿童教育产品开发、学前教育管理。',salary:'应届生7-12万/年，幼儿园园长15-25万',schools:'北京师范大学、华东师范大学、南京师范大学、浙江师范大学、东北师范大学',types:'S,A,C'},
    {name:'小学教育',category:'教育学',code:'040107',degree:'教育学学士',desc:'培养全科型小学教师的专业，编制稳定，需求量大。',courses:'小学教育学、儿童发展心理学、小学语文/数学教学法、班级管理、教育测量与评价。',careers:'小学教师、教育辅导机构、教育产品开发、教育管理。',salary:'应届生8-12万/年，资深教师15-20万',schools:'南京师范大学、东北师范大学、华中师范大学、华南师范大学、首都师范大学',types:'S,C,I'},
    {name:'特殊教育',category:'教育学',code:'040108',degree:'教育学学士',desc:'培养特殊需要儿童教育和康复的专业人才，国家政策大力扶持。',courses:'特殊教育学、特殊儿童心理与教育、行为矫正技术、言语康复、融合教育。',careers:'特殊教育学校教师、康复机构、融合教育指导、残联系统。',salary:'应届生8-12万/年，高级康复师15-25万',schools:'北京师范大学、华东师范大学、华中师范大学、重庆师范大学',types:'S,I,R'},
    // ==================== 文学 ====================
    {name:'汉语言文学',category:'文学',code:'050101',degree:'文学学士',desc:'研究中国语言和文学的专业，新媒体时代文案策划、内容运营方向需求旺盛。',courses:'古代汉语、现代汉语、中国古代文学、中国现当代文学、外国文学、文学理论、语言学概论。',careers:'教师、编辑、记者、文案策划、公务员、文化传媒、内容运营。',salary:'应届生7-15万/年，资深编辑/策划15-25万',schools:'北京大学、北京师范大学、复旦大学、南京大学、华东师范大学、武汉大学、四川大学',types:'A,S,I'},
    {name:'英语',category:'文学',code:'050201',degree:'文学学士',desc:'培养英语语言能力和跨文化交际能力的专业，复合型方向更具竞争力。',courses:'综合英语、英语听力、英语口语、英语写作、英美文学、语言学、翻译理论与实践。',careers:'翻译、教师、外贸、外企、跨境电商、国际组织。',salary:'应届生8-15万/年，资深翻译/同传20-50万',schools:'北京外国语大学、上海外国语大学、北京大学、南京大学、广东外语外贸大学',types:'A,S,I'},
    {name:'新闻学',category:'文学',code:'050301',degree:'文学学士',desc:'研究新闻传播规律和新闻实务的学科，新媒体与数据新闻是近年重要发展方向。',courses:'新闻学概论、传播学、新闻采访与写作、新闻编辑、新闻摄影、新媒体概论。',careers:'记者、编辑、新媒体运营、公关、广告策划、广播电视。',salary:'应届生8-15万/年，资深记者/主编15-30万',schools:'中国传媒大学、中国人民大学、复旦大学、华中科技大学、武汉大学、清华大学',types:'A,S,E'},
    {name:'广播电视学',category:'文学',code:'050302',degree:'文学学士',desc:'研究广播电视节目制作和传播的学科，短视频和直播时代迎来新发展。',courses:'广播电视概论、电视节目制作、播音与主持、摄像技术、影视剪辑、纪录片创作。',careers:'节目编导、主持人、视频制作、直播运营、融媒体编辑。',salary:'应届生8-15万/年，资深编导15-30万',schools:'中国传媒大学、复旦大学、浙江大学、武汉大学、暨南大学',types:'A,S,E'},
    {name:'广告学',category:'文学',code:'050303',degree:'文学学士',desc:'研究广告策划、创意和传播的学科，数字营销时代需求旺盛。',courses:'广告学概论、广告策划、广告创意、消费者行为学、品牌传播、数字营销。',careers:'广告策划、文案创意、品牌经理、数字营销、媒介投放。',salary:'应届生10-20万/年，创意总监20-50万',schools:'中国传媒大学、厦门大学、北京大学、武汉大学、暨南大学',types:'A,E,S'},
    {name:'网络与新媒体',category:'文学',code:'050306T',degree:'文学学士',desc:'研究互联网传播和新媒体运营的前沿学科，近年最热门的文科新专业之一。',courses:'新媒体概论、网络传播、社交媒体运营、数据新闻、短视频创作、互联网产品设计。',careers:'新媒体运营、内容策划、短视频编导、社交媒体经理、互联网运营。',salary:'应届生10-20万/年，运营总监20-40万',schools:'中国传媒大学、暨南大学、浙江传媒学院、上海大学、深圳大学',types:'A,E,S'},
    // ==================== 历史学 ====================
    {name:'历史学',category:'历史学',code:'060101',degree:'历史学学士',desc:'研究人类社会历史发展规律的基础学科，考古与文博方向近年热度上升。',courses:'中国古代史、中国近现代史、世界古代史、世界近现代史、史学理论、历史文献学。',careers:'教师、博物馆/档案馆、出版编辑、文化传媒、公务员。',salary:'应届生7-12万/年，博物馆研究员10-18万',schools:'北京大学、复旦大学、北京师范大学、南京大学、武汉大学、南开大学',types:'I,A,C'},
    {name:'考古学',category:'历史学',code:'060103',degree:'历史学学士',desc:'研究古代遗存和人类文化遗产的学科，文博产业兴起推动就业。',courses:'考古学导论、田野考古、考古绘图、文物学、博物馆学、古文字学、科技考古。',careers:'考古研究所、博物馆、文物局、文化遗产保护、拍卖行。',salary:'应届生7-12万/年，考古领队/研究员15-25万',schools:'北京大学、吉林大学、西北大学、南京大学、四川大学',types:'I,R,C'},
    // ==================== 理学 ====================
    {name:'数学与应用数学',category:'理学',code:'070101',degree:'理学学士',desc:'研究数学理论和应用的学科，是AI、金融、大数据等热门领域的基础支撑。',courses:'数学分析、高等代数、概率论与数理统计、常微分方程、数值分析、数学建模。',careers:'教师、金融量化分析、数据分析师、软件开发、科研。',salary:'应届生10-25万/年，量化方向20-50万',schools:'北京大学、复旦大学、清华大学、中国科学技术大学、南京大学、浙江大学、南开大学',types:'I,C,R'},
    {name:'信息与计算科学',category:'理学',code:'070102',degree:'理学学士',desc:'数学与计算机交叉学科，培养计算数学和科学计算人才，AI时代需求旺盛。',courses:'数值分析、信息论、运筹学、偏微分方程数值解、并行计算、Python科学计算。',careers:'算法工程师、数据科学家、量化研究员、科学计算工程师。',salary:'应届生15-30万/年，算法工程师25-50万',schools:'北京大学、中国科学技术大学、南京大学、复旦大学、浙江大学',types:'I,C,R'},
    {name:'物理学',category:'理学',code:'070201',degree:'理学学士',desc:'研究物质运动最一般规律和物质基本结构的学科，半导体、量子技术方向前景广阔。',courses:'力学、热学、电磁学、光学、量子力学、固体物理、理论力学。',careers:'科研机构、高校教师、半导体行业、光学工程、核能。',salary:'应届生10-20万/年，半导体行业15-30万',schools:'中国科学技术大学、北京大学、南京大学、清华大学、复旦大学、上海交通大学',types:'I,R,C'},
    {name:'应用物理学',category:'理学',code:'070202',degree:'理学学士',desc:'侧重物理技术应用的学科，光电信息、半导体、量子信息等方向就业好。',courses:'应用光学、激光原理、半导体物理、材料物理、量子信息导论、电子技术。',careers:'光电工程师、半导体工艺、量子技术、新能源研发、科研院所。',salary:'应届生12-22万/年，半导体方向18-35万',schools:'中国科学技术大学、上海交通大学、清华大学、华中科技大学、哈尔滨工业大学',types:'R,I,C'},
    {name:'化学',category:'理学',code:'070301',degree:'理学学士',desc:'研究物质组成、结构、性质和变化规律的学科，新能源电池、新材料方向近年火爆。',courses:'无机化学、有机化学、分析化学、物理化学、高分子化学、生物化学。',careers:'化工企业、制药公司、检测机构、科研院所、教师。',salary:'应届生8-18万/年，研发岗15-30万',schools:'北京大学、中国科学技术大学、南京大学、南开大学、厦门大学、吉林大学',types:'I,R,C'},
    {name:'应用化学',category:'理学',code:'070302',degree:'理学学士',desc:'侧重化学工业应用的学科，精细化工、新能源材料、化妆品研发方向就业好。',courses:'化工原理、精细有机合成、工业分析、材料化学、表面活性剂、催化化学。',careers:'化工工程师、日化研发、新能源材料、质量检测、环保监测。',salary:'应届生8-18万/年，研发工程师15-28万',schools:'华东理工大学、天津大学、大连理工大学、华南理工大学、北京化工大学',types:'R,I,C'},
    {name:'生物科学',category:'理学',code:'071001',degree:'理学学士',desc:'研究生命现象和生物活动规律的学科，基因编辑、合成生物学是前沿热点。',courses:'植物学、动物学、微生物学、生物化学、遗传学、细胞生物学、分子生物学。',careers:'生物医药、科研机构、教师、环保部门、食品行业。',salary:'应届生8-18万/年，生物医药研发15-30万',schools:'清华大学、北京大学、复旦大学、上海交通大学、浙江大学、中国科学技术大学',types:'I,R,A'},
    {name:'生物技术',category:'理学',code:'071002',degree:'理学学士',desc:'将生物学原理应用于产业实践的学科，基因检测、细胞治疗方向前景广阔。',courses:'基因工程、细胞工程、发酵工程、蛋白质工程、生物信息学、免疫学。',careers:'生物制药、基因检测、诊断试剂研发、CRO公司、疾控中心。',salary:'应届生8-18万/年，研发工程师15-30万',schools:'清华大学、北京大学、上海交通大学、华中科技大学、武汉大学',types:'I,R,C'},
    {name:'心理学',category:'理学',code:'071101',degree:'理学学士',desc:'研究人类心理现象和行为规律的学科，社会压力增大推动心理健康需求爆发式增长。',courses:'普通心理学、实验心理学、发展心理学、社会心理学、认知心理学、心理统计。',careers:'心理咨询师、人力资源、教育咨询、市场研究、临床心理、UX研究。',salary:'应届生8-18万/年，资深咨询师30万+',schools:'北京师范大学、北京大学、华东师范大学、华南师范大学、浙江大学、西南大学',types:'I,S,A'},
    {name:'应用心理学',category:'理学',code:'071102',degree:'理学学士',desc:'侧重心理学实践应用的学科，企业EAP、用户体验、人才测评方向需求旺盛。',courses:'咨询心理学、管理心理学、消费心理学、心理测量、组织行为学、用户研究。',careers:'企业HR、用户体验研究员、管理咨询、人才测评师、培训师。',salary:'应届生10-20万/年，资深咨询师25-50万',schools:'北京师范大学、北京大学、华东师范大学、浙江大学、中山大学',types:'I,S,E'},
    {name:'统计学',category:'理学',code:'071201',degree:'理学学士',desc:'研究数据收集、分析和推断的学科，大数据时代核心支撑专业。',courses:'概率论、数理统计、回归分析、多元统计分析、时间序列分析、统计计算。',careers:'数据分析师、统计师、精算师、市场研究、政府统计。',salary:'应届生12-25万/年，高级数据科学家25-50万',schools:'中国人民大学、北京大学、厦门大学、南开大学、华东师范大学',types:'I,C,R'},
    // ==================== 工学 ====================
    {name:'机械设计制造及其自动化',category:'工学',code:'080202',degree:'工学学士',desc:'机械工程核心专业，智能制造和机器人方向是近年重要转型方向。',courses:'机械制图、机械原理、机械设计、机械制造工艺、数控技术、液压与气动、CAD/CAM。',careers:'机械设计工程师、制造工程师、汽车行业、航空航天、机器人。',salary:'应届生8-18万/年，汽车/机器人行业15-25万',schools:'清华大学、哈尔滨工业大学、上海交通大学、华中科技大学、西安交通大学、北京理工大学',types:'R,I,C'},
    {name:'车辆工程',category:'工学',code:'080207',degree:'工学学士',desc:'研究汽车设计、制造和测试的学科，新能源汽车方向带来全新机遇。',courses:'汽车构造、汽车理论、汽车设计、发动机原理、新能源汽车技术、智能网联汽车。',careers:'整车厂研发、零部件设计、新能源汽车、自动驾驶、汽车测试。',salary:'应届生12-22万/年，新能源车企15-35万',schools:'清华大学、吉林大学、同济大学、湖南大学、北京理工大学、重庆大学',types:'R,I,C'},
    {name:'测控技术与仪器',category:'工学',code:'080301',degree:'工学学士',desc:'研究精密测量与智能仪器的学科，高端制造不可或缺的关键专业。',courses:'传感器技术、精密仪器设计、测控电路、智能仪器、信号处理、嵌入式系统。',careers:'仪器仪表工程师、测试工程师、自动化设备研发、计量检测、航天航空。',salary:'应届生10-20万/年，研发工程师15-30万',schools:'清华大学、天津大学、哈尔滨工业大学、上海交通大学、北京航空航天大学',types:'R,I,C'},
    {name:'材料科学与工程',category:'工学',code:'080401',degree:'工学学士',desc:'研究材料成分、结构、性能和制备的学科，半导体材料和新能源材料是热门方向。',courses:'材料科学基础、材料力学、材料物理、材料化学、半导体材料、纳米材料、复合材料。',careers:'半导体材料、新能源材料、金属材料、高分子材料、材料研发。',salary:'应届生10-20万/年，半导体材料方向18-35万',schools:'清华大学、北京科技大学、哈尔滨工业大学、上海交通大学、西北工业大学、武汉理工大学',types:'I,R,C'},
    {name:'能源与动力工程',category:'工学',code:'080501',degree:'工学学士',desc:'研究能源转换与动力机械的学科，碳中和和新能源推动行业转型。',courses:'工程热力学、流体力学、传热学、内燃机原理、制冷原理、新能源技术。',careers:'发电集团、新能源公司、制冷/暖通、汽车动力、航天动力。',salary:'应届生10-18万/年，新能源方向15-25万',schools:'清华大学、西安交通大学、上海交通大学、华中科技大学、哈尔滨工业大学',types:'R,I,C'},
    {name:'新能源科学与工程',category:'工学',code:'080503T',degree:'工学学士',desc:'碳中和目标下的核心学科，研究光伏、风电、储能、氢能等可再生能源技术。',courses:'新能源概论、光伏发电技术、风力发电原理、储能技术、氢能与燃料电池、电力电子技术。',careers:'新能源研发工程师、储能系统工程师、光伏/风电项目管理、碳交易。',salary:'应届生15-25万/年，研发岗20-40万',schools:'西安交通大学、华中科技大学、华北电力大学、上海交通大学、天津大学、重庆大学',types:'R,I,C'},
    {name:'电气工程及其自动化',category:'工学',code:'080601',degree:'工学学士',desc:'研究电能的产生、传输和应用技术的学科，新能源汽车和智能电网推动需求爆发。',courses:'电路、电机学、电力系统分析、电力电子技术、自动控制原理、PLC原理及应用。',careers:'电力公司、电气设备制造、自动化工程师、新能源、轨道交通。',salary:'应届生10-22万/年，新能源车企15-30万',schools:'清华大学、西安交通大学、华中科技大学、浙江大学、华北电力大学、哈尔滨工业大学、重庆大学',types:'R,I,C'},
    {name:'智能电网信息工程',category:'工学',code:'080602T',degree:'工学学士',desc:'电气与信息交叉的新兴专业，国家智能电网建设急需人才。',courses:'电力系统分析、电力系统通信、智能电网技术、物联网技术、电力系统自动化、新能源并网。',careers:'国家电网/南方电网、电力设计院、智能电网设备研发、电力通信。',salary:'应届生12-22万/年，电网正式编制福利优厚',schools:'华北电力大学、西安交通大学、华中科技大学、重庆大学、天津大学',types:'R,I,C'},
    {name:'电子信息工程',category:'工学',code:'080701',degree:'工学学士',desc:'研究电子技术和信息系统的学科，5G通信、芯片产业和物联网推动人才需求激增。',courses:'电路分析、模拟电子技术、数字电子技术、信号与系统、通信原理、嵌入式系统。',careers:'电子工程师、通信工程师、嵌入式开发、芯片设计、物联网。',salary:'应届生15-30万/年，芯片设计方向25-45万',schools:'电子科技大学、西安电子科技大学、清华大学、北京大学、东南大学、北京邮电大学、上海交通大学',types:'R,I,C'},
    {name:'通信工程',category:'工学',code:'080703',degree:'工学学士',desc:'研究信息传输和通信系统的学科，5G/6G技术演进持续创造就业机会。',courses:'通信原理、数字信号处理、移动通信、光纤通信、微波技术、网络协议。',careers:'通信工程师、网络规划优化、射频工程师、光通信研发、卫星通信。',salary:'应届生15-28万/年，华为/中兴等大厂20-40万',schools:'北京邮电大学、西安电子科技大学、电子科技大学、清华大学、东南大学',types:'R,I,C'},
    {name:'微电子科学与工程',category:'工学',code:'080704',degree:'工学学士',desc:'研究芯片微观制造工艺和器件的学科，国家芯片战略核心专业。',courses:'半导体物理、微电子器件、集成电路工艺、VLSI设计、MEMS技术、电子封装。',careers:'芯片工艺工程师、器件工程师、半导体制造、晶圆厂、EDA工具开发。',salary:'应届生20-40万/年，资深工程师40-80万',schools:'清华大学、北京大学、复旦大学、上海交通大学、电子科技大学',types:'I,R,C'},
    {name:'集成电路设计与集成系统',category:'工学',code:'080710T',degree:'工学学士',desc:'国家芯片战略核心专业，研究芯片设计、制造和封装测试。国产替代带来海量高薪岗位。',courses:'半导体物理、数字集成电路设计、模拟集成电路设计、EDA技术、微电子工艺、嵌入式系统。',careers:'芯片设计工程师、集成电路验证工程师、半导体工艺工程师、EDA工具开发。',salary:'应届生25-45万/年，资深芯片设计师50-100万',schools:'电子科技大学、西安电子科技大学、清华大学、北京大学、复旦大学、中国科学院大学',types:'I,R,C'},
    {name:'自动化',category:'工学',code:'080801',degree:'工学学士',desc:'研究自动控制和系统优化的学科，工业4.0和智能制造的核心专业。',courses:'自动控制原理、现代控制理论、过程控制、运动控制、检测技术、PLC、工业机器人。',careers:'自动化工程师、控制系统工程师、机器人工程师、智能制造、流程工业。',salary:'应届生12-22万/年，资深自动化工程师20-35万',schools:'清华大学、浙江大学、哈尔滨工业大学、上海交通大学、北京航空航天大学、东南大学',types:'R,I,C'},
    {name:'机器人工程',category:'工学',code:'080803T',degree:'工学学士',desc:'工业机器人和服务机器人市场高速增长的前沿学科，人形机器人突破带来全新机遇。',courses:'机器人学、自动控制原理、机器视觉、传感器技术、嵌入式系统、机器人操作系统。',careers:'机器人研发工程师、自动化工程师、智能装备开发、自动驾驶、人形机器人。',salary:'应届生18-30万/年，研发岗25-50万',schools:'哈尔滨工业大学、北京航空航天大学、上海交通大学、浙江大学、华中科技大学、清华大学',types:'R,I,C'},
    {name:'计算机科学与技术',category:'工学',code:'080901',degree:'工学学士',desc:'研究计算机系统、算法和软件开发的学科，就业面最广的工科"万金油"专业。',courses:'数据结构、操作系统、计算机网络、数据库原理、算法设计、编译原理、软件工程。',careers:'软件工程师、算法工程师、系统架构师、网络安全、产品经理。',salary:'应届生15-35万/年，大厂核心技术岗25-50万',schools:'清华大学、北京大学、浙江大学、国防科技大学、北京航空航天大学、华中科技大学、电子科技大学',types:'I,R,C'},
    {name:'软件工程',category:'工学',code:'080902',degree:'工学学士',desc:'系统学习软件开发和项目管理的学科，侧重工程实践，DevOps和云原生是近年热点方向。',courses:'软件工程概论、需求工程、软件测试、软件项目管理、人机交互、面向对象程序设计。',careers:'软件开发、测试工程师、项目经理、技术总监、DevOps工程师。',salary:'应届生15-30万/年，大厂25-45万',schools:'北京大学、清华大学、北京航空航天大学、浙江大学、华东师范大学、南京大学、武汉大学',types:'I,R,C'},
    {name:'信息安全',category:'工学',code:'080904K',degree:'工学学士',desc:'研究信息系统安全防护的学科，数据安全法推动行业需求爆发。',courses:'密码学、网络安全、系统安全、应用安全、安全评估、安全法律法规。',careers:'安全工程师、安全审计师、安全顾问、安全产品研发。',salary:'应届生15-30万/年，资深安全专家25-55万',schools:'国防科技大学、上海交通大学、武汉大学、北京邮电大学、西安电子科技大学',types:'I,R,C'},
    {name:'网络安全',category:'工学',code:'080911TK',degree:'工学学士',desc:'数字化时代网络攻防对抗日益激烈的核心学科，国家网络安全战略上升到前所未有的高度。',courses:'密码学、网络攻防技术、信息安全导论、操作系统安全、Web安全、恶意代码分析。',careers:'安全工程师、渗透测试工程师、安全架构师、安全咨询顾问、数据安全合规。',salary:'应届生18-35万/年，资深安全专家30-60万',schools:'国防科技大学、北京邮电大学、西安电子科技大学、电子科技大学、上海交通大学、武汉大学',types:'I,R,C'},
    {name:'物联网工程',category:'工学',code:'080905',degree:'工学学士',desc:'研究万物互联技术的学科，智能家居、工业物联网、车联网等领域需求旺盛。',courses:'物联网导论、传感器原理、RFID技术、无线传感网络、嵌入式系统、云计算。',careers:'物联网工程师、嵌入式开发、智能硬件产品经理、IoT平台开发。',salary:'应届生15-28万/年，资深工程师20-40万',schools:'北京邮电大学、电子科技大学、西安电子科技大学、哈尔滨工业大学、武汉大学',types:'R,I,C'},
    {name:'人工智能',category:'工学',code:'080717T',degree:'工学学士',desc:'研究智能系统和机器学习的前沿学科，ChatGPT等大模型引爆全球AI革命，人才缺口超500万。',courses:'机器学习、深度学习、自然语言处理、计算机视觉、数据挖掘、强化学习。',careers:'AI工程师、算法研究员、数据科学家、智能产品开发、自动驾驶。',salary:'应届生25-50万/年，算法研究员40-80万',schools:'清华大学、北京大学、浙江大学、上海交通大学、南京大学、中国科学技术大学、哈尔滨工业大学',types:'I,R,C'},
    {name:'数据科学与大数据技术',category:'工学',code:'080910T',degree:'工学学士',desc:'研究大规模数据处理、分析和应用的前沿学科，数字化转型推动各行各业数据人才需求。',courses:'大数据技术、数据挖掘、机器学习、分布式计算、数据可视化、统计学。',careers:'数据分析师、大数据工程师、数据科学家、商业智能、金融科技。',salary:'应届生18-35万/年，数据科学家25-50万',schools:'北京大学、清华大学、中国人民大学、复旦大学、武汉大学、华中科技大学、北京邮电大学',types:'I,C,R'},
    {name:'智能科学与技术',category:'工学',code:'080907T',degree:'工学学士',desc:'AI相关的宽口径新兴专业，涵盖智能感知、智能决策等方向。',courses:'人工智能原理、智能信息处理、模式识别、智能控制、脑与认知科学、机器人学。',careers:'AI算法工程师、智能系统开发、智能制造、智能安防、机器人。',salary:'应届生20-40万/年，算法工程师30-60万',schools:'北京大学、西安电子科技大学、北京邮电大学、中南大学、南京大学',types:'I,R,C'},
    {name:'土木工程',category:'工学',code:'081001',degree:'工学学士',desc:'研究建筑、道路、桥梁等基础设施的设计和施工，近年行业进入调整期但基建仍不可或缺。',courses:'结构力学、土力学、混凝土结构、钢结构、土木工程施工、工程测量学。',careers:'结构工程师、施工管理、监理工程师、房地产开发、市政工程。',salary:'应届生8-15万/年，资深工程师15-30万',schools:'同济大学、清华大学、东南大学、哈尔滨工业大学、浙江大学、湖南大学',types:'R,I,C'},
    {name:'建筑学',category:'工学',code:'082801',degree:'建筑学学士',desc:'研究建筑设计和空间规划的综合学科，绿色建筑和智慧城市是未来方向。',courses:'建筑设计、建筑历史、建筑构造、建筑物理、城市规划、景观设计。',careers:'建筑师、城市规划师、室内设计师、房地产策划、古建保护。',salary:'应届生10-18万/年，主创建筑师20-40万',schools:'清华大学、同济大学、东南大学、天津大学、华南理工大学、重庆大学',types:'A,R,I'},
    {name:'城乡规划',category:'工学',code:'082802',degree:'工学学士',desc:'研究城市和乡村空间规划的学科，新型城镇化推进带来稳定需求。',courses:'城市规划原理、城市设计、区域规划、城市道路与交通、城市生态、GIS应用。',careers:'规划设计师、规划局/住建局公务员、城市研究、房地产策划。',salary:'应届生10-18万/年，注册规划师15-30万',schools:'同济大学、清华大学、东南大学、重庆大学、哈尔滨工业大学',types:'A,R,I'},
    {name:'生物医学工程',category:'工学',code:'082601',degree:'工学学士',desc:'医工交叉前沿学科，研究医疗器械、生物材料和医学影像技术，老龄化社会需求激增。',courses:'生物医学传感器、医学影像处理、生物材料学、生物力学、医疗器械设计、信号与系统。',careers:'医疗器械研发、医学影像算法、康复设备工程师、生物材料研究员、临床工程师。',salary:'应届生15-25万/年，研发岗20-40万',schools:'清华大学、上海交通大学、浙江大学、华中科技大学、东南大学、天津大学',types:'I,R,S'},
    // ==================== 农学 ====================
    {name:'农学',category:'农学',code:'090101',degree:'农学学士',desc:'研究农作物生产与农业技术的学科，智慧农业和种业振兴是国家战略重点方向。',courses:'植物生理学、遗传学、作物栽培学、土壤肥料学、植物保护、种子学。',careers:'农业技术推广、种子公司、农业科研、农业管理、生态农业、智慧农业。',salary:'应届生7-15万/年，种业研发15-30万',schools:'中国农业大学、南京农业大学、华中农业大学、浙江大学、西北农林科技大学',types:'R,I,C'},
    {name:'动物医学',category:'农学',code:'090401',degree:'农学学士',desc:'培养兽医的专业学科，宠物经济爆发式增长推动行业需求。',courses:'动物解剖学、兽医病理学、兽医药理学、兽医临床诊断学、小动物疾病学、宠物营养。',careers:'宠物医生、养殖场兽医、动物检疫、兽药研发、宠物医院管理。',salary:'应届生8-15万/年，宠物医院医生15-30万',schools:'中国农业大学、华中农业大学、南京农业大学、吉林大学、华南农业大学',types:'R,I,S'},
    {name:'园林',category:'农学',code:'090502',degree:'农学学士',desc:'研究园林规划设计与植物造景的学科，生态文明建设推动行业需求。',courses:'园林设计、园林植物、园林工程、景观生态学、花卉学、园林建筑。',careers:'景观设计师、园林工程师、园林局/林业局、房地产景观、花卉产业。',salary:'应届生8-15万/年，主创设计师15-30万',schools:'北京林业大学、南京林业大学、中国农业大学、华中农业大学、浙江大学',types:'A,R,I'},
    // ==================== 医学 ====================
    {name:'临床医学',category:'医学',code:'100201K',degree:'医学学士',desc:'培养具备基础医学和临床医学知识与技能的医师，学习周期长但职业稳定性强、社会地位高。',courses:'人体解剖学、生理学、病理学、药理学、诊断学、内科学、外科学、妇产科学。',careers:'医生、医学研究、医药企业、公共卫生、医学教育。',salary:'住院医10-15万/年，主治20-40万，主任30-80万',schools:'北京协和医学院、北京大学、复旦大学、上海交通大学、中山大学、四川大学、华中科技大学',types:'I,S,R'},
    {name:'麻醉学',category:'医学',code:'100202TK',degree:'医学学士',desc:'培养麻醉科医师的紧缺专业，手术量增加推动需求持续增长。',courses:'麻醉生理学、麻醉药理学、临床麻醉学、危重病医学、疼痛诊疗学。',careers:'麻醉科医师、ICU医师、疼痛科医师。',salary:'住院医12-18万/年，主治医师25-50万',schools:'中南大学、徐州医科大学、哈尔滨医科大学、中国医科大学、重庆医科大学',types:'I,R,S'},
    {name:'医学影像学',category:'医学',code:'100203TK',degree:'医学学士',desc:'培养影像诊断医师的学科，AI辅助诊断是近年重要发展方向。',courses:'医学影像物理、影像诊断学、超声诊断学、核医学、介入放射学、医学图像处理。',careers:'影像科医师、超声医师、介入放射医师、医学影像AI研发。',salary:'住院医10-18万/年，主治医师20-40万',schools:'天津医科大学、南方医科大学、华中科技大学、中山大学、中国医科大学',types:'I,R,S'},
    {name:'口腔医学',category:'医学',code:'100301K',degree:'医学学士',desc:'培养口腔疾病诊疗和预防的专业医师，种植、正畸方向收入高，近年报考热度持续攀升。',courses:'口腔解剖生理学、口腔组织病理学、牙体牙髓病学、口腔修复学、口腔颌面外科学。',careers:'口腔医生、口腔医疗器械研发、口腔医学教育。',salary:'应届规培后15-25万/年，私立口腔医生30-80万',schools:'北京大学、四川大学、上海交通大学、武汉大学、中山大学、第四军医大学',types:'I,R,S'},
    {name:'预防医学',category:'医学',code:'100401K',degree:'医学学士',desc:'研究疾病预防和健康促进的学科，疫情后公共卫生人才需求大增。',courses:'流行病学、卫生统计学、环境卫生学、营养与食品卫生学、职业卫生、卫生毒理学。',careers:'疾控中心、卫生监督所、医院预防保健科、公共卫生研究、药企。',salary:'应届生8-15万/年，疾控中心10-18万',schools:'北京大学、华中科技大学、复旦大学、中山大学、南京医科大学',types:'I,S,C'},
    {name:'中医学',category:'医学',code:'100501K',degree:'医学学士',desc:'传承中医药理论与临床技能的学科，国家大力扶持中医药事业发展。',courses:'中医基础理论、中医诊断学、中药学、方剂学、针灸学、中医内科学。',careers:'中医师、针灸推拿师、中药研发、中医养生、中医药管理。',salary:'住院医8-15万/年，资深中医师20-40万',schools:'北京中医药大学、上海中医药大学、广州中医药大学、南京中医药大学、成都中医药大学',types:'I,S,A'},
    {name:'药学',category:'医学',code:'100701',degree:'理学学士',desc:'研究药物制备、质量控制和应用的科学，创新药研发是近年国家重点扶持方向。',courses:'药物化学、药剂学、药理学、药物分析、天然药物化学、药事管理。',careers:'药剂师、药品研发、药品生产管理、药品检验、医药代表。',salary:'应届生10-18万/年，新药研发15-30万',schools:'中国药科大学、沈阳药科大学、北京大学、复旦大学、四川大学、浙江大学',types:'I,C,R'},
    {name:'临床药学',category:'医学',code:'100703TK',degree:'理学学士',desc:'培养临床合理用药指导的紧缺人才，医院临床药师需求快速增长。',courses:'临床药理学、临床药物治疗学、药物动力学、药物不良反应、药学监护。',careers:'临床药师、药学查房、药物评价、个体化用药指导。',salary:'应届生10-18万/年，临床药师15-25万',schools:'中国药科大学、四川大学、北京大学、复旦大学、中国医科大学',types:'I,S,C'},
    {name:'护理学',category:'医学',code:'101101',degree:'理学学士',desc:'培养具备临床护理和护理管理能力的专业人才，老龄化社会需求持续增长，就业率极高。',courses:'护理学基础、内科护理学、外科护理学、妇产科护理学、儿科护理学、护理管理。',careers:'护士、护理管理、社区护理、护理教育、养老产业。',salary:'应届生8-15万/年，护士长/专科护士15-25万',schools:'北京大学、北京协和医学院、复旦大学、中山大学、四川大学、中南大学',types:'S,R,C'},
    // ==================== 管理学 ====================
    {name:'工商管理',category:'管理学',code:'120201K',degree:'管理学学士',desc:'系统学习企业管理理论和实践的学科，数字化管理、创业管理是近年新方向。',courses:'管理学原理、组织行为学、人力资源管理、市场营销、财务管理、战略管理。',careers:'企业管理、咨询顾问、人力资源管理、市场营销、创业。',salary:'应届生8-18万/年，管理咨询15-30万',schools:'北京大学、清华大学、中国人民大学、复旦大学、上海交通大学、浙江大学、中山大学',types:'E,S,C'},
    {name:'市场营销',category:'管理学',code:'120202',degree:'管理学学士',desc:'研究市场策略和消费者行为的学科，数字营销和直播电商带来新机遇。',courses:'市场营销学、消费者行为学、品牌管理、市场调研、广告学、网络营销。',careers:'品牌经理、市场策划、数字营销、用户增长、电商运营。',salary:'应届生10-20万/年，营销总监20-50万',schools:'中国人民大学、北京大学、复旦大学、上海财经大学、武汉大学',types:'E,S,A'},
    {name:'会计学',category:'管理学',code:'120203K',degree:'管理学学士',desc:'研究财务核算、审计和财务管理的学科，智能财务和数据分析是重要转型方向。',courses:'基础会计、中级财务会计、成本会计、管理会计、审计学、税法、财务管理。',careers:'注册会计师、审计师、财务经理、税务顾问、财务分析。',salary:'应届生8-15万/年，CPA持证者15-30万',schools:'上海财经大学、中央财经大学、厦门大学、北京大学、中国人民大学、中南财经政法大学',types:'C,I,E'},
    {name:'财务管理',category:'管理学',code:'120204',degree:'管理学学士',desc:'研究企业资金运作和财务决策的学科，企业CFO的摇篮。',courses:'财务管理学、投资学、公司理财、财务报表分析、企业并购、跨国公司财务。',careers:'财务分析师、投资经理、资金管理、企业财务、投行。',salary:'应届生10-20万/年，财务总监20-50万',schools:'上海财经大学、中央财经大学、厦门大学、中国人民大学、北京大学',types:'C,E,I'},
    {name:'人力资源管理',category:'管理学',code:'120206',degree:'管理学学士',desc:'研究企业人才选育用留的学科，HRBP和三支柱模式是行业趋势。',courses:'人力资源管理、组织行为学、薪酬管理、绩效管理、劳动法、人才测评。',careers:'HR专员、招聘经理、培训发展、薪酬福利、HRBP、组织发展。',salary:'应届生8-15万/年，HRD/HRVP 20-50万',schools:'中国人民大学、北京大学、复旦大学、南开大学、上海交通大学',types:'S,E,C'},
    {name:'电子商务',category:'管理学',code:'120801',degree:'管理学学士',desc:'研究互联网商务模式和运营的学科，直播电商、跨境电商、社交电商持续爆发。',courses:'电子商务概论、网络营销、供应链管理、电子支付、电子商务法律、数据分析。',careers:'电商运营、互联网产品经理、数字营销、跨境电商、直播运营。',salary:'应届生10-20万/年，运营总监20-40万',schools:'对外经济贸易大学、武汉大学、西安交通大学、北京邮电大学、中山大学',types:'E,C,R'},
    {name:'物流管理',category:'管理学',code:'120601',degree:'管理学学士',desc:'研究供应链和物流运作的学科，快递电商爆发式增长推动行业需求。',courses:'物流学、供应链管理、仓储管理、运输管理、物流信息系统、国际物流。',careers:'物流规划师、供应链经理、仓储管理、快递公司运营、跨境电商物流。',salary:'应届生8-15万/年，供应链经理15-30万',schools:'北京交通大学、上海海事大学、华中科技大学、浙江大学、南开大学',types:'C,E,R'},
    {name:'旅游管理',category:'管理学',code:'120901K',degree:'管理学学士',desc:'研究旅游产业运营和服务的学科，文旅融合和乡村振兴带来新增长。',courses:'旅游学概论、酒店管理、旅行社管理、旅游规划、旅游经济学、旅游市场营销。',careers:'旅游规划、酒店管理、景区运营、OTA平台、文旅策划。',salary:'应届生7-12万/年，酒店经理/旅游规划师15-25万',schools:'中山大学、厦门大学、北京第二外国语学院、南开大学、复旦大学',types:'S,E,A'},
    // ==================== 艺术学 ====================
    {name:'音乐表演',category:'艺术学',code:'130201',degree:'艺术学学士',desc:'培养专业音乐演奏/演唱人才的学科，数字音乐和音乐教育拓宽就业面。',courses:'主科(声乐/器乐)、乐理、视唱练耳、和声学、中外音乐史、音乐美学。',careers:'演奏员、歌手、音乐教师、音乐制作、乐团/剧院。',salary:'应届生8-18万/年，知名演奏家/教师15-40万',schools:'中央音乐学院、上海音乐学院、中国音乐学院、四川音乐学院、星海音乐学院',types:'A,S,I'},
    {name:'广播电视编导',category:'艺术学',code:'130305',degree:'艺术学学士',desc:'培养影视节目策划和制作人才的学科，短视频时代就业面广。',courses:'影视编导基础、剧本创作、摄像技术、非线性编辑、电视节目策划、纪录片创作。',careers:'节目编导、影视导演、短视频编导、新媒体内容制作。',salary:'应届生10-20万/年，资深编导/导演20-50万',schools:'中国传媒大学、北京电影学院、中央戏剧学院、上海戏剧学院、浙江传媒学院',types:'A,S,E'},
    {name:'视觉传达设计',category:'艺术学',code:'130502',degree:'艺术学学士',desc:'研究视觉信息设计和传播的学科，UI/UX设计和品牌设计方向需求旺盛。',courses:'设计基础、字体设计、版式设计、品牌设计、交互设计、包装设计。',careers:'平面设计师、UI/UX设计师、品牌策划、广告设计、插画师。',salary:'应届生8-18万/年，资深设计师15-30万',schools:'中央美术学院、中国美术学院、清华大学、南京艺术学院、广州美术学院、同济大学',types:'A,R,C'},
    {name:'环境设计',category:'艺术学',code:'130503',degree:'艺术学学士',desc:'研究室内外空间环境设计的学科，商业空间和家居设计需求稳定。',courses:'环境设计原理、室内设计、景观设计、建筑制图、材料与构造、设计表现。',careers:'室内设计师、景观设计师、展览设计师、软装设计师、照明设计。',salary:'应届生8-18万/年，主创设计师15-30万',schools:'中央美术学院、中国美术学院、清华大学、同济大学、广州美术学院',types:'A,R,C'},
    {name:'产品设计',category:'艺术学',code:'130504',degree:'艺术学学士',desc:'研究产品造型和用户体验设计的学科，智能硬件和消费升级推动需求。',courses:'产品设计方法、人机工程学、材料与工艺、交互设计、模型制作、设计管理。',careers:'工业设计师、产品经理、智能硬件设计、用户研究、CMF设计师。',salary:'应届生10-20万/年，资深设计师15-35万',schools:'清华大学、江南大学、湖南大学、中央美术学院、北京理工大学',types:'A,R,I'},
    {name:'数字媒体艺术',category:'艺术学',code:'130508',degree:'艺术学学士',desc:'研究数字技术与艺术融合的学科，游戏产业、短视频、VR/AR等数字内容持续爆发。',courses:'数字影像、交互设计、三维建模、动画原理、游戏设计、影视特效。',careers:'游戏设计、影视后期、动画制作、新媒体艺术、VR/AR开发。',salary:'应届生12-25万/年，游戏主美/技术美术20-45万',schools:'中国传媒大学、北京电影学院、中央美术学院、浙江大学、上海大学、南京艺术学院',types:'A,R,I'}
];

var downloadFiles = [
    {name:'志翼翱翔高考志愿辅助系统（机构试用版）',url:'https://www.guangyapan.com/s/1907275797558620185_aeytXClUAO4ed4BG',desc:'适合学校、培训机构等团体使用。',iconClass:'school',iconText:'机构'},
    {name:'志翼翱翔高考志愿辅助系统（考生试用版）',url:'https://www.guangyapan.com/s/1907276018703343677_aeytXClUAO4ed4BG',desc:'适合考生个人使用，智能推荐志愿方案。',iconClass:'student',iconText:'考生'},
    {name:'志翼翱翔山东省春考志愿辅助系统（机构试用版）',url:'https://www.guangyapan.com/s/1907276195958825000_aeytXClUAO4ed4BG',desc:'山东省春季高考专用，机构版本。',iconClass:'shandong',iconText:'鲁春'},
    {name:'志翼翱翔山东省春考志愿辅助系统（考生试用版）',url:'https://www.guangyapan.com/s/1907276352741863519_aeytXClUAO4ed4BG',desc:'山东省春季高考专用，考生版本。',iconClass:'shandong',iconText:'鲁春'}
];

// 热门专业数据
var hotMajorsRecent = [
    {
        name:'人工智能',
        category:'工学',
        icon:'AI',
        color:'#6366f1',
        rank:'第1名',
        reason:'AI技术全面渗透各行各业，ChatGPT等大模型引爆全球AI革命，人才缺口超500万。连续三年蝉联最热专业榜首，顶尖院校录取分数屡创新高。',
        salary:'应届生平均起薪25-50万/年',
        trend:'持续火爆，未来5年需求只增不减',
        schools:'清华大学、北京大学、浙江大学、上海交通大学、南京大学、中国科学技术大学、哈尔滨工业大学',
        tips:'建议数学和编程基础扎实的同学报考，竞争非常激烈，需提前规划。'
    },
    {
        name:'数据科学与大数据技术',
        category:'工学',
        icon:'DS',
        color:'#3b82f6',
        rank:'第2名',
        reason:'数字化转型加速，数据成为核心生产要素。企业急需数据人才驱动决策，金融、电商、医疗等行业需求旺盛。',
        salary:'应届生平均起薪18-35万/年',
        trend:'持续增长，企业数字化推动需求扩大',
        schools:'北京大学、清华大学、中国人民大学、复旦大学、武汉大学、华中科技大学、北京邮电大学',
        tips:'数学统计能力强是优势，编程能力可逐步培养，就业面极广。'
    },
    {
        name:'计算机科学与技术',
        category:'工学',
        icon:'CS',
        color:'#1e40af',
        rank:'第3名',
        reason:'互联网和科技行业的核心基础专业，就业面最广的工科专业。软件开发、网络安全、系统架构等方向人才需求稳定且巨大。',
        salary:'应届生平均起薪15-30万/年',
        trend:'需求稳定增长，是"万金油"专业',
        schools:'清华大学、北京大学、浙江大学、国防科技大学、北京航空航天大学、华中科技大学、电子科技大学',
        tips:'编程零基础也可报考，大学期间多做项目积累经验，就业选择非常灵活。'
    },
    {
        name:'临床医学',
        category:'医学',
        icon:'医',
        color:'#ef4444',
        rank:'第4名',
        reason:'人口老龄化和健康意识提升推动医疗需求爆发式增长。医生职业稳定性强、社会地位高，疫情后医学专业热度大幅攀升。',
        salary:'三甲医院住院医约10-15万/年，资深医生30-80万/年',
        trend:'持续增长，医疗健康是永远的朝阳产业',
        schools:'北京协和医学院、北京大学、复旦大学、上海交通大学、中山大学、四川大学、华中科技大学',
        tips:'学习周期长（5年本科+3年规培），需要强大毅力和责任心，但回报同样丰厚。'
    },
    {
        name:'软件工程',
        category:'工学',
        icon:'SE',
        color:'#0d9488',
        rank:'第5名',
        reason:'移动互联网、云计算、企业数字化转型持续推动软件人才需求。相比计科更侧重工程实践，就业导向强。',
        salary:'应届生平均起薪15-28万/年',
        trend:'需求旺盛，DevOps和云原生方向火热',
        schools:'北京大学、清华大学、北京航空航天大学、浙江大学、华东师范大学、南京大学、武汉大学',
        tips:'实践能力比理论更重要，建议多参与开源项目和实习，大厂校招机会多。'
    },
    {
        name:'电子信息工程',
        category:'工学',
        icon:'EE',
        color:'#f59e0b',
        rank:'第6名',
        reason:'5G通信、芯片产业和物联网的高速发展，使得电子信息人才极度紧缺。国家芯片战略推动下，集成电路方向薪资暴涨。',
        salary:'应届生平均起薪15-30万/年，芯片方向可达25-40万',
        trend:'芯片国产化浪潮下爆发式增长',
        schools:'电子科技大学、西安电子科技大学、清华大学、北京大学、东南大学、北京邮电大学、上海交通大学',
        tips:'物理和数学基础要好，芯片/半导体方向前景极佳，是国家战略支持领域。'
    },
    {
        name:'金融学',
        category:'经济学',
        icon:'金',
        color:'#d97706',
        rank:'第7名',
        reason:'金融科技（FinTech）兴起，传统金融与科技融合创造大量高薪岗位。量化交易、风险管理等方向人才供不应求。',
        salary:'应届生平均起薪12-25万/年，投行/量化可达30-60万',
        trend:'需求稳定，金融科技是增长亮点',
        schools:'北京大学、清华大学、中国人民大学、复旦大学、上海财经大学、中央财经大学、对外经济贸易大学',
        tips:'数学好+懂编程的复合型金融人才最吃香，建议辅修计算机或统计学。'
    },
    {
        name:'电气工程及其自动化',
        category:'工学',
        icon:'电',
        color:'#e67e22',
        rank:'第8名',
        reason:'新能源汽车、智能电网、光伏风电等新能源产业爆发，电气工程人才需求激增。国家电网等央企招聘量巨大。',
        salary:'应届生起薪10-20万/年，新能源车企15-25万',
        trend:'新能源浪潮推动需求爆发',
        schools:'清华大学、西安交通大学、华中科技大学、浙江大学、华北电力大学、哈尔滨工业大学、重庆大学',
        tips:'进国家电网是稳定高福利的经典选择，新能源方向更有爆发力，就业不愁。'
    }
];

var hotMajorsFuture = [
    {
        name:'集成电路设计与集成系统',
        category:'工学',
        icon:'IC',
        color:'#8b5cf6',
        reason:'芯片"卡脖子"问题使国家全力投入半导体产业，未来10年将持续受到政策和资本双重驱动。国产替代带来海量岗位。',
        salary:'预计起薪25-40万/年',
        growth:'未来5年需求增速超30%',
        schools:'电子科技大学、西安电子科技大学、清华大学、北京大学、中国科学院大学、复旦大学',
        keywords:'国产芯片、半导体、EDA工具、先进制程'
    },
    {
        name:'生物医学工程',
        category:'工学',
        icon:'医工',
        color:'#10b981',
        reason:'老龄化社会对医疗器械、康复设备需求激增，脑机接口、基因编辑等前沿技术突破带来新机遇。',
        salary:'预计起薪15-25万/年',
        growth:'未来5年需求增速超25%',
        schools:'清华大学、上海交通大学、浙江大学、华中科技大学、东南大学、天津大学',
        keywords:'医疗器械、脑机接口、康复工程、智能穿戴'
    },
    {
        name:'新能源科学与工程',
        category:'工学',
        icon:'新能源',
        color:'#f59e0b',
        reason:'碳中和目标下，光伏、风电、储能、氢能等新能源领域将成为未来30年的核心产业。政策扶持力度空前。',
        salary:'预计起薪15-25万/年',
        growth:'未来5年需求增速超40%',
        schools:'西安交通大学、华中科技大学、华北电力大学、上海交通大学、天津大学、重庆大学',
        keywords:'碳中和、光伏、储能、氢能、智能电网'
    },
    {
        name:'网络安全',
        category:'工学',
        icon:'安',
        color:'#ef4444',
        reason:'数字化时代网络攻击日益频繁，国家网络安全战略上升至前所未有的高度。数据安全法实施催生大量合规岗位。',
        salary:'预计起薪18-35万/年',
        growth:'未来5年需求增速超35%',
        schools:'国防科技大学、北京邮电大学、西安电子科技大学、电子科技大学、上海交通大学、武汉大学',
        keywords:'信息安全、渗透测试、数据安全、密码学'
    },
    {
        name:'心理学',
        category:'理学',
        icon:'心理',
        color:'#ec4899',
        reason:'社会压力增大，心理健康需求爆发式增长。青少年心理咨询、企业EAP服务、用户体验研究等新兴方向前景广阔。',
        salary:'预计起薪8-18万/年，资深咨询师30万+',
        growth:'未来5年需求增速超30%',
        schools:'北京师范大学、北京大学、华东师范大学、华南师范大学、浙江大学、西南大学',
        keywords:'心理咨询、用户研究、组织心理学、教育心理'
    },
    {
        name:'数字媒体技术/艺术',
        category:'艺术学',
        icon:'数字',
        color:'#f43f5e',
        reason:'元宇宙、游戏产业、短视频、虚拟现实等数字内容产业持续爆发。AI绘画/视频工具的出现不是威胁而是新机遇。',
        salary:'预计起薪12-25万/年',
        growth:'未来5年需求增速超25%',
        schools:'中国传媒大学、北京电影学院、中央美术学院、浙江大学、上海大学、南京艺术学院',
        keywords:'游戏开发、元宇宙、VR/AR、AI艺术、短视频'
    },
    {
        name:'健康服务与管理',
        category:'管理学',
        icon:'健康',
        color:'#14b8a6',
        reason:'老龄化社会催生银发经济，健康管理、养老产业成为万亿级市场。社区医疗、康养旅游等新模式不断涌现。',
        salary:'预计起薪10-18万/年',
        growth:'未来5年需求增速超30%',
        schools:'中国人民大学、复旦大学、华中科技大学、中山大学、四川大学、南方医科大学',
        keywords:'养老产业、健康管理、银发经济、康养旅游'
    },
    {
        name:'机器人工程',
        category:'工学',
        icon:'机器人',
        color:'#6366f1',
        reason:'工业机器人和服务机器人市场高速增长，智能制造是制造业升级的核心。人形机器人突破带来全新想象空间。',
        salary:'预计起薪18-30万/年',
        growth:'未来5年需求增速超35%',
        schools:'哈尔滨工业大学、北京航空航天大学、上海交通大学、浙江大学、华中科技大学、清华大学',
        keywords:'智能制造、人形机器人、自动驾驶、工业4.0'
    }
];

// ==================== STATE ====================
var answers = {};
var currentScores = null;
// 分页状态：0=R, 1=I, 2=A, 3=S, 4=E, 5=C
var typePages = ['R', 'I', 'A', 'S', 'E', 'C'];
var currentStep = 0;

// ==================== NAVIGATION ====================
function showPage(page, btn) {
    document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
    document.querySelectorAll('.nav-btn').forEach(function(b) { b.classList.remove('active'); });
    document.getElementById('page-' + page).classList.add('active');
    if (btn) btn.classList.add('active');
    if (page === 'result' && currentScores) renderResults();
    if (page === 'majors') {
        currentPage = 1;
        // 确保数据加载后再执行筛选
        getCurrentData(function() {
            renderCategorySelect();
            renderSubcategorySelect(currentCategory);
            doFilter();
        });
    }
}

// ==================== QUESTIONS (分页 + 答题卡) ====================

// 获取指定类型的题目（按原始 questions 数组过滤）
function getQuestionsByType(type) {
    return questions.filter(function(q) { return q.type === type; });
}

// 渲染步骤条（R/I/A/S/E/C）
function renderStepBar() {
    var bar = document.getElementById('step-bar');
    var html = '';
    var typeColors = {R: '#e67e22', I: '#3498db', A: '#e74c3c', S: '#2ecc71', E: '#f39c12', C: '#9b59b6'};
    var typeNames = {R: '现实型', I: '研究型', A: '艺术型', S: '社会型', E: '企业型', C: '常规型'};
    for (var i = 0; i < typePages.length; i++) {
        var t = typePages[i];
        var done = isStepDone(i);
        var dotClass = 'step-dot';
        if (i === currentStep) {
            dotClass += ' current';
        } else if (done) {
            dotClass += ' done';
        } else {
            dotClass += ' inactive';
        }
        var labelClass = 'step-label' + (i === currentStep ? ' current' : '');
        html += '<div class="step-item" onclick="goToStep(' + i + ')">' +
            '<div class="' + dotClass + '" style="background:' + (i === currentStep || done ? typeColors[t] : '') + '">' + t + '</div>' +
            '<span class="' + labelClass + '">' + typeNames[t] + '</span>' +
        '</div>';
        if (i < typePages.length - 1) {
            html += '<div class="step-line' + (done ? ' done' : '') + '"></div>';
        }
    }
    bar.innerHTML = html;
}

// 判断某一步是否全部完成（该类型24题都已答）
function isStepDone(step) {
    var type = typePages[step];
    var typeQuestions = getQuestionsByType(type);
    for (var i = 0; i < typeQuestions.length; i++) {
        if (!(typeQuestions[i].id in answers)) return false;
    }
    return true;
}

// 获取某类型已答数量
function getAnsweredCount(type) {
    var count = 0;
    var typeQuestions = getQuestionsByType(type);
    for (var i = 0; i < typeQuestions.length; i++) {
        if (typeQuestions[i].id in answers) count++;
    }
    return count;
}

// 渲染答题卡总览（6×4 网格，每格代表一个题目）
function renderAnswerGrid() {
    var grid = document.getElementById('answer-grid');
    var html = '';
    // 按 types 分组展示：每行一个类型，24个小格
    var typeColors = {R: '#e67e22', I: '#3498db', A: '#e74c3c', S: '#2ecc71', E: '#f39c12', C: '#9b59b6'};
    for (var t = 0; t < typePages.length; t++) {
        var type = typePages[t];
        var qs = getQuestionsByType(type);
        // 每行显示一个类型标签
        html += '<div style="grid-column:1/-1;font-size:0.75rem;font-weight:700;color:' + typeColors[type] + ';margin-top:4px;">' + type + '</div>';
        for (var j = 0; j < qs.length; j++) {
            var qid = qs[j].id;
            var answered = qid in answers;
            var isCurrentPage = (t === currentStep);
            var cls = 'answer-cell';
            if (answered) cls += ' answered';
            if (isCurrentPage) cls += ' current-page';
            html += '<div class="' + cls + '" onclick="goToStep(' + t + ')" title="第' + qid + '题' + (answered ? ' ✓已答' : '') + '">' + qid + '</div>';
        }
    }
    grid.innerHTML = html;
}

// 渲染当前页题目（当前类型24题）
function renderCurrentPage() {
    var container = document.getElementById('questions-container');
    container.innerHTML = '';
    var type = typePages[currentStep];
    var qs = getQuestionsByType(type);
    for (var i = 0; i < qs.length; i++) {
        var q = qs[i];
        var globalIdx = 0;
        for (var k = 0; k < questions.length; k++) {
            if (questions[k].id === q.id) { globalIdx = k + 1; break; }
        }
        var div = document.createElement('div');
        div.className = 'question-block';
        var selectedScore = answers[q.id];
        div.innerHTML =
            '<div class="question-text">' + globalIdx + '. ' + q.text + '</div>' +
            '<div class="options">' +
                '<button class="option-btn' + (selectedScore === 5 ? ' selected' : '') + '" onclick="selectAnswer(' + q.id + ', 5, this)">非常符合</button>' +
                '<button class="option-btn' + (selectedScore === 4 ? ' selected' : '') + '" onclick="selectAnswer(' + q.id + ', 4, this)">比较符合</button>' +
                '<button class="option-btn' + (selectedScore === 3 ? ' selected' : '') + '" onclick="selectAnswer(' + q.id + ', 3, this)">一般</button>' +
                '<button class="option-btn' + (selectedScore === 2 ? ' selected' : '') + '" onclick="selectAnswer(' + q.id + ', 2, this)">不太符合</button>' +
                '<button class="option-btn' + (selectedScore === 1 ? ' selected' : '') + '" onclick="selectAnswer(' + q.id + ', 1, this)">很不符合</button>' +
            '</div>';
        container.appendChild(div);
    }
    // 滚动到顶部
    window.scrollTo({top: 0, behavior: 'smooth'});
}

// 跳转到指定步骤
function goToStep(step) {
    if (step < 0 || step >= typePages.length) return;
    currentStep = step;
    refreshAll();
}

// 上一页
function prevPage() {
    if (currentStep > 0) {
        currentStep--;
        refreshAll();
    }
}

// 下一页
function nextPage() {
    if (currentStep < typePages.length - 1) {
        currentStep++;
        refreshAll();
    }
}

// 刷新所有UI（步骤条+答题卡+当前页题目+导航按钮+提交区）
function refreshAll() {
    renderStepBar();
    renderAnswerGrid();
    renderCurrentPage();
    updateNavButtons();
    updateSubmitArea();
}

// 更新翻页按钮状态
function updateNavButtons() {
    var prevBtn = document.getElementById('prev-page-btn');
    var nextBtn = document.getElementById('next-page-btn');
    var indicator = document.getElementById('page-indicator');
    var type = typePages[currentStep];
    var typeNames = {R: '现实型 R', I: '研究型 I', A: '艺术型 A', S: '社会型 S', E: '企业型 E', C: '常规型 C'};
    var answered = getAnsweredCount(type);
    indicator.textContent = typeNames[type] + ' (' + answered + '/24 已答)';
    prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-flex';
    if (currentStep === typePages.length - 1) {
        nextBtn.textContent = '完成';
        nextBtn.style.display = 'none'; // 最后一页隐藏"下一页"，显示提交按钮
    } else {
        nextBtn.textContent = '下一页 →';
        nextBtn.style.display = 'inline-flex';
    }
}

// 更新提交区域显示（最后一页才显示，全部答完才可点击）
function updateSubmitArea() {
    var area = document.getElementById('submit-area');
    var isLast = currentStep === typePages.length - 1;
    area.style.display = isLast ? '' : 'none';
    updateProgress();
}

// 选择答案
function selectAnswer(qid, score, btn) {
    answers[qid] = score;
    // 更新当前题目的选中状态
    var parent = btn.parentElement;
    parent.querySelectorAll('.option-btn').forEach(function(b) { b.classList.remove('selected'); });
    btn.classList.add('selected');
    updateProgress();
    // 同时刷新答题卡对应格子
    renderAnswerGrid();
}

// 更新进度条和提交按钮状态
function updateProgress() {
    var answered = Object.keys(answers).length;
    var total = questions.length;
    var pct = Math.round((answered / total) * 100);
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-text').textContent = answered + ' / ' + total + ' 题已完成';
    var submitBtn = document.getElementById('submit-btn');
    var hint = document.getElementById('submit-hint');
    if (answered === total) {
        submitBtn.disabled = false;
        hint.textContent = '所有题目已完成，点击提交查看结果！';
        hint.style.color = '#0d9488';
    } else {
        submitBtn.disabled = true;
        hint.textContent = '请完成全部' + total + '道题目后再提交（还剩' + (total - answered) + '题）';
        hint.style.color = '#64748b';
    }
    // 更新步骤条完成状态
    renderStepBar();
}

// 提交测试（改为定位到第一页未完成的页）
function submitTest() {
    if (Object.keys(answers).length < questions.length) {
        // 找到第一个未完成的步骤
        for (var i = 0; i < typePages.length; i++) {
            if (!isStepDone(i)) {
                // 跳转到该步骤
                currentStep = i;
                refreshAll();
                // 找到第一个未答的题目并闪烁
                var type = typePages[i];
                var qs = getQuestionsByType(type);
                for (var j = 0; j < qs.length; j++) {
                    if (!(qs[j].id in answers)) {
                        setTimeout(function() {
                            var blocks = document.querySelectorAll('#questions-container .question-block');
                            if (blocks[j]) {
                                blocks[j].style.borderLeftColor = '#dc2626';
                                blocks[j].style.background = '#fef2f2';
                                blocks[j].scrollIntoView({behavior: 'smooth', block: 'center'});
                                setTimeout(function() {
                                    blocks[j].style.borderLeftColor = '';
                                    blocks[j].style.background = '';
                                }, 2000);
                            }
                        }, 200);
                        break;
                    }
                }
                return;
            }
        }
        return;
    }
    var scores = {R:0,I:0,A:0,S:0,E:0,C:0};
    questions.forEach(function(q) {
        scores[q.type] += (answers[q.id] || 3);
    });
    currentScores = scores;
    renderResults();
    showPage('result', document.getElementById('nav-result'));
    document.getElementById('page-result').scrollIntoView({behavior:'smooth'});
}

// 原来的 renderQuestions 改为分页渲染入口
function renderQuestions() {
    currentStep = 0;
    refreshAll();
    updateProgress();
}

// ==================== RESULTS ====================
function renderResults() {
    if (!currentScores) return;
    var scores = currentScores;
    var sorted = Object.entries(scores).sort(function(a,b) { return b[1] - a[1]; });
    var top3 = sorted.slice(0, 3);
    var hollandCode = top3.map(function(s) { return s[0]; }).join('');

    // Scores card
    var scoresCard = document.getElementById('scores-card');
    scoresCard.innerHTML = '<h2>六种类型得分</h2>';
    Object.keys(typeInfo).forEach(function(key) {
        var info = typeInfo[key];
        var pct = Math.round((scores[key] / 120) * 100);
        var isTop = top3.some(function(t) { return t[0] === key; });
        scoresCard.innerHTML +=
            '<div class="type-card' + (isTop ? ' high' : '') + '">' +
                '<strong><span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:' + info.color + ';color:white;text-align:center;line-height:24px;font-size:0.75rem;margin-right:6px;">' + info.icon + '</span>' + info.name + '</strong>' +
                '<div class="type-bar">' +
                    '<div class="type-bar-fill" style="width:' + pct + '%;background:' + info.color + ';">' + scores[key] + '</div>' +
                '</div>' +
                '<small style="color:var(--text-secondary);">' + info.desc + '</small>' +
            '</div>';
    });

    // Recommend card
    var recommendedMajors = getRecommendedMajors(top3);
    var recommendCard = document.getElementById('recommend-card');
    var topTypeName = typeInfo[top3[0][0]].name;
    var secTypeName = typeInfo[top3[1][0]].name;
    var thirdTypeName = typeInfo[top3[2][0]].name;
    var codeBadges = '';
    top3.forEach(function(s) {
        var info = typeInfo[s[0]];
        codeBadges += '<span style="background:' + info.color + ';">' + info.icon + '</span>';
    });
    recommendCard.innerHTML =
        '<h2>你的霍兰德代码</h2>' +
        '<div class="holland-code-badge">' + codeBadges + '</div>' +
        '<p style="margin:8px 0 16px;font-size:1.3rem;font-weight:800;color:#4f46e5;letter-spacing:4px;">' + hollandCode + '</p>' +
        '<p style="margin-bottom:16px;color:var(--text-secondary);">' +
            '主导类型：<strong>' + topTypeName + '</strong>，结合<strong>' + secTypeName + '</strong>和<strong>' + thirdTypeName + '</strong>。以下专业可能非常适合你：' +
        '</p>' +
        '<div class="major-list">' +
            recommendedMajors.slice(0, 12).map(function(m) {
                return '<div class="major-item" onclick="showMajorDetail(\'' + m.name + '\')">' +
                    '<div class="major-name">' + m.name + '</div>' +
                    '<div class="major-match">匹配度：' + m.match + '% | ' + m.category + '</div>' +
                '</div>';
            }).join('') +
        '</div>';

    document.getElementById('result-detail').style.display = 'block';
}

// 显示推荐专业详情（从 majorsDB + 完整JSON数据中获取信息）
function showMajorDetail(name) {
    // 先从 majorsDB 获取基本信息
    var dbMajor = null;
    for (var i = 0; i < majorsDB.length; i++) {
        if (majorsDB[i].name === name) { dbMajor = majorsDB[i]; break; }
    }
    // 尝试从完整JSON数据中补充
    var fullMajor = null;
    for (var lv in majorsCache) {
        var data = majorsCache[lv];
        if (!data) continue;
        for (var j = 0; j < data.length; j++) {
            if (data[j].n === name) { fullMajor = data[j]; break; }
        }
        if (fullMajor) break;
    }

    var html = '<div style="text-align:center;margin-bottom:20px;">' +
        '<h2 style="color:#1e40af;">' + name + '</h2>' +
        '<span style="background:#eff6ff;color:#1e40af;padding:4px 12px;border-radius:12px;font-size:0.9rem;">' + (fullMajor ? fullMajor.lv : '本科') + '</span> ' +
        '<span style="background:#f0fdf4;color:#059669;padding:4px 12px;border-radius:12px;font-size:0.9rem;">' + (dbMajor ? dbMajor.category : (fullMajor ? fullMajor.c : '')) + '</span>' +
    '</div>';

    // 基本信息
    if (dbMajor) {
        html += '<div style="margin-bottom:16px;padding:16px;background:#f8fafc;border-radius:12px;">';
        html += '<table style="width:100%;font-size:0.9rem;border-collapse:collapse;">';
        if (dbMajor.code) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;width:80px;">专业代码</td><td style="color:#1e293b;font-weight:600;">' + dbMajor.code + '</td></tr>';
        html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">门类</td><td style="color:#1e293b;">' + dbMajor.category + '</td></tr>';
        if (dbMajor.degree) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">学位</td><td style="color:#1e293b;">' + dbMajor.degree + '</td></tr>';
        html += '</table></div>';
    }

    // 简介
    if (dbMajor && dbMajor.desc) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">专业简介</h4><p style="color:#475569;font-size:0.9rem;">' + dbMajor.desc + '</p></div>';
    }
    // 课程
    if (dbMajor && dbMajor.courses) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">主要课程</h4><p style="color:#475569;font-size:0.9rem;">' + dbMajor.courses + '</p></div>';
    }
    // 就业
    if (dbMajor && dbMajor.careers) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">就业方向</h4><p style="color:#475569;font-size:0.9rem;">' + dbMajor.careers + '</p></div>';
    }
    // 薪资
    if (dbMajor && dbMajor.salary) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">薪资水平</h4><p style="color:#059669;font-weight:600;font-size:0.9rem;">' + dbMajor.salary + '</p></div>';
    }
    // 院校
    if (dbMajor && dbMajor.schools) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">推荐院校</h4><p style="color:#475569;font-size:0.9rem;">' + dbMajor.schools + '</p></div>';
    }
    // 霍兰德类型
    if (dbMajor && dbMajor.types) {
        var types = dbMajor.types.split(',').map(function(t) {
            return typeInfo[t] ? typeInfo[t].name : t;
        }).join('、');
        html += '<div style="background:#fefce8;padding:12px;border-radius:8px;text-align:center;margin-top:12px;"><p style="color:#92400e;margin:0;">适合霍兰德类型：' + types + '</p></div>';
    }

    // 如果完整JSON有补充信息
    if (fullMajor) {
        if (!dbMajor && fullMajor.desc) {
            html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">专业简介</h4><p style="color:#475569;font-size:0.9rem;">' + fullMajor.desc + '</p></div>';
        }
        if (fullMajor.goal) {
            html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">培养目标</h4><p style="color:#475569;font-size:0.9rem;">' + fullMajor.goal + '</p></div>';
        }
        if (fullMajor.suitable) {
            html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">适合学生</h4><p style="color:#475569;font-size:0.9rem;">' + fullMajor.suitable + '</p></div>';
        }
        if (fullMajor.postgraduate) {
            html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">考研方向</h4><p style="color:#475569;font-size:0.9rem;">' + fullMajor.postgraduate + '</p></div>';
        }
    }

    document.getElementById('report-body').innerHTML = html;
    document.getElementById('report-modal').classList.add('show');
}

function getRecommendedMajors(top3) {
    var topTypes = top3.map(function(t) { return t[0]; });
    var results = [];
    majorsDB.forEach(function(major) {
        var match = 0;
        var majorTypes = major.types.split(',');
        majorTypes.forEach(function(t, idx) {
            if (topTypes.indexOf(t) >= 0) {
                match += (majorTypes.length - idx) * (topTypes.length - topTypes.indexOf(t));
            }
        });
        // 动态计算最大可能匹配分（考虑专业实际类型数量）
        var maxPossible = 0;
        for (var k = 0; k < Math.min(majorTypes.length, topTypes.length); k++) {
            maxPossible += (majorTypes.length - k) * (topTypes.length - k);
        }
        var matchPct = maxPossible > 0 ? Math.min(100, Math.round((match / maxPossible) * 100)) : 0;
        if (matchPct >= 40) {
            results.push({name: major.name, category: major.category, match: matchPct});
        }
    });
    return results.sort(function(a,b) { return b.match - a.match; });
}

// ==================== REPORT ====================
function openReport() {
    if (!currentScores) return;
    var scores = currentScores;
    var sorted = Object.entries(scores).sort(function(a,b) { return b[1] - a[1]; });
    var top3 = sorted.slice(0, 3);
    var hollandCode = top3.map(function(s) { return s[0]; }).join('');
    var recommendedMajors = getRecommendedMajors(top3);
    var now = new Date().toLocaleDateString('zh-CN', {year:'numeric',month:'long',day:'numeric'});

    var scoresHTML = '';
    Object.keys(typeInfo).forEach(function(key) {
        var info = typeInfo[key];
        var pct = Math.round((scores[key] / 120) * 100);
        var isTop = top3.some(function(t) { return t[0] === key; });
        scoresHTML +=
            '<div style="margin-bottom:10px;' + (isTop ? 'background:#f0fdf4;padding:10px;border-radius:8px;' : '') + '">' +
                '<strong><span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:' + info.color + ';color:white;text-align:center;line-height:24px;font-size:0.75rem;margin-right:6px;">' + info.icon + '</span>' + info.name + '</strong>：' + scores[key] + ' 分 / 50' +
                '<div style="background:#e2e8f0;height:10px;border-radius:5px;margin-top:4px;">' +
                    '<div style="width:' + pct + '%;height:100%;background:' + info.color + ';border-radius:5px;"></div>' +
                '</div>' +
            '</div>';
    });

    var typeInterpretHTML = '';
    top3.forEach(function(arr, i) {
        var key = arr[0];
        var score = arr[1];
        var info = typeInfo[key];
        typeInterpretHTML +=
            '<div style="margin-bottom:16px;padding:12px;background:#f8fafc;border-radius:8px;border-left:4px solid ' + info.color + ';">' +
                '<strong style="font-size:1.1rem;">' + (i+1) + '. <span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:' + info.color + ';color:white;text-align:center;line-height:24px;font-size:0.75rem;margin-right:4px;">' + info.icon + '</span> ' + info.name + '</strong>（' + score + '分）' +
                '<p style="margin:4px 0;color:#475569;">' + info.desc + '</p>' +
                '<p style="font-size:0.9rem;color:#64748b;">典型特质：' + info.traits + '</p>' +
            '</div>';
    });

    var majorsHTML = '';
    recommendedMajors.slice(0, 15).forEach(function(m) {
        majorsHTML +=
            '<div style="padding:10px;background:#f0f9ff;border-radius:8px;border:1px solid #bae6fd;">' +
                '<strong>' + m.name + '</strong><br>' +
                '<small style="color:#0d9488;">匹配度：' + m.match + '%</small><br>' +
                '<small style="color:#64748b;">' + m.category + '</small>' +
            '</div>';
    });

    var reportHTML =
        '<div style="text-align:center;margin-bottom:24px;">' +
            '<h1 style="color:#1e40af;font-size:1.6rem;">志翼翱翔</h1>' +
            '<h2 style="font-size:1.3rem;color:#334155;">霍兰德职业兴趣测试报告</h2>' +
            '<p style="color:#64748b;">测试日期：' + now + '</p>' +
        '</div>' +
        '<hr style="border:1px solid #e2e8f0;margin:20px 0;">' +
        '<h3 style="color:#1e40af;">你的霍兰德代码：<span style="font-size:1.4rem;">' + hollandCode + '</span></h3>' +
        '<p style="color:#64748b;margin-bottom:16px;">以下是你六种职业兴趣类型的得分情况：</p>' +
        scoresHTML +
        '<hr style="border:1px solid #e2e8f0;margin:20px 0;">' +
        '<h3 style="color:#1e40af;">类型解读</h3>' +
        typeInterpretHTML +
        '<hr style="border:1px solid #e2e8f0;margin:20px 0;">' +
        '<h3 style="color:#1e40af;">推荐专业方向</h3>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;">' +
            majorsHTML +
        '</div>' +
        '<hr style="border:1px solid #e2e8f0;margin:20px 0;">' +
        '<h3 style="color:#1e40af;">发展建议</h3>' +
        '<ul style="color:#475569;line-height:1.8;">' +
            '<li>你的主导类型：<strong>' + typeInfo[top3[0][0]].name + '</strong>，建议优先考虑与该类型匹配的专业方向。</li>' +
            '<li>选择专业时，综合考虑兴趣、能力和就业前景，找到三者的平衡点。</li>' +
            '<li>大学期间可以通过辅修、社团活动等方式发展多元能力。</li>' +
            '<li>建议使用"志翼翱翔高考志愿辅助系统"进行更精准的志愿填报规划。</li>' +
        '</ul>' +
        '<div style="text-align:center;margin-top:24px;padding:16px;background:#fefce8;border-radius:8px;">' +
            '<p style="color:#92400e;font-size:0.9rem;">如需正式版志愿填报系统及全国各地高考数据</p>' +
            '<p style="color:#ef4444;font-weight:600;">请用闲鱼APP扫描二维码进入我的小店</p>' +
        '</div>' +
        '<p style="text-align:center;color:#94a3b8;font-size:0.8rem;margin-top:20px;">' +
            '本报告由志翼翱翔自动生成 | 仅供参考，具体志愿填报请以官方信息为准' +
        '</p>';

    document.getElementById('report-body').innerHTML = reportHTML;
    document.getElementById('report-modal').classList.add('show');
}

function closeReport() {
    document.getElementById('report-modal').classList.remove('show');
}

function downloadReport() {
    if (!currentScores) return;
    openReport();
    setTimeout(function() {
        window.print();
    }, 500);
}

// ==================== MAJORS (新版：按需加载外部JSON) ====================
var currentLevel = '本科';           // 当前学历层次
var currentCategory = 'all';        // 当前门类
var currentSubcategory = 'all';     // 当前大类
var currentPage = 1;                // 当前页码
var pageSize = 30;                  // 每页条数

// 数据缓存：{ '本科': [...], '高职本科': [...], '专科': [...] }
var majorsCache = {};
var majorsLoading = false;

// JSON文件映射（GitHub Pages HTTPS下通过fetch按需加载）
var MAJORS_JSON = {
    '本科': 'majors_benke.json',
    '高职本科': 'majors_gaozhibenke.json',
    '专科': 'majors_zhuanke.json'
};



// 获取当前数据源（fetch按需加载，首次加载后缓存）
function getCurrentData(callback) {
    if (majorsCache[currentLevel]) {
        callback(majorsCache[currentLevel]);
        return;
    }
    if (majorsLoading) {
        setTimeout(function() { getCurrentData(callback); }, 300);
        return;
    }
    majorsLoading = true;
    showLoading(true);
    fetch(MAJORS_JSON[currentLevel])
        .then(function(res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(function(data) {
            majorsCache[currentLevel] = data;
            majorsLoading = false;
            showLoading(false);
            callback(data);
        })
        .catch(function(err) {
            majorsLoading = false;
            showLoading(false);
            console.error('Failed to load majors: ' + err.message);
            document.getElementById('major-list').innerHTML = 
                '<div style="text-align:center;padding:40px;color:var(--danger);">数据加载失败，请刷新页面重试。<br><small>' + err.message + '</small></div>';
            // 失败时也回调（传 null），让调用方知道加载失败
            if (callback) callback(null);
        });
}

// 显示/隐藏加载状态
function showLoading(show) {
    var list = document.getElementById('major-list');
    if (show) {
        list.innerHTML = '<div style="text-align:center;padding:60px 20px;">' +
            '<div style="display:inline-block;width:40px;height:40px;border:4px solid #e2e8f0;border-top-color:#4f46e5;border-radius:50%;animation:spin 0.8s linear infinite;"></div>' +
            '<p style="margin-top:16px;color:var(--text-secondary);">正在加载专业数据...</p></div>';
        var style = document.createElement('style');
        style.id = 'spin-keyframes';
        style.textContent = '@keyframes spin{to{transform:rotate(360deg)}}';
        document.head.appendChild(style);
    } else {
        var s = document.getElementById('spin-keyframes');
        if (s) s.remove();
    }
}

// 切换学历层次
function switchLevel(level, btn) {
    currentLevel = level;
    currentCategory = 'all';
    currentSubcategory = 'all';
    currentPage = 1;
    // 更新Tab状态
    document.querySelectorAll('#level-tabs .tab').forEach(function(t) { t.classList.remove('active'); });
    btn.classList.add('active');
    // 重置搜索框
    document.getElementById('major-search').value = '';
    // 加载数据后执行
    getCurrentData(function() {
        renderCategorySelect();
        renderSubcategorySelect('all');
        doFilter();
    });
}

// 渲染门类下拉框
function renderCategorySelect() {
    var data = majorsCache[currentLevel];
    if (!data) return;
    var cats = [];
    data.forEach(function(m) {
        if (cats.indexOf(m.c) === -1) cats.push(m.c);
    });
    var sel = document.getElementById('category-select');
    sel.innerHTML = '<option value="all">全部门类 (' + cats.length + '个)</option>' +
        cats.map(function(c) {
            var count = 0;
            data.forEach(function(m) { if (m.c === c) count++; });
            var selected = c === currentCategory ? ' selected' : '';
            return '<option value="' + c + '"' + selected + '>' + c + ' (' + count + ')</option>';
        }).join('');
}

// 渲染大类下拉框（根据选中门类联动）
function renderSubcategorySelect(category) {
    var data = majorsCache[currentLevel];
    if (!data) return;
    var subs = [];
    data.forEach(function(m) {
        if (category === 'all' || m.c === category) {
            if (subs.indexOf(m.s) === -1) subs.push(m.s);
        }
    });
    var sel = document.getElementById('subcategory-select');
    sel.innerHTML = '<option value="all">全部大类 (' + subs.length + '个)</option>' +
        subs.map(function(s) {
            var count = 0;
            data.forEach(function(m) {
                if ((category === 'all' || m.c === category) && m.s === s) count++;
            });
            var selected = s === currentSubcategory ? ' selected' : '';
            return '<option value="' + s + '"' + selected + '>' + s + ' (' + count + ')</option>';
        }).join('');
}

// 门类下拉变更
function onCategoryChange() {
    currentCategory = document.getElementById('category-select').value;
    currentSubcategory = 'all';
    currentPage = 1;
    renderSubcategorySelect(currentCategory);
    doFilter();
}

// 大类下拉变更
function onSubcategoryChange() {
    currentSubcategory = document.getElementById('subcategory-select').value;
    currentPage = 1;
    doFilter();
}

// 搜索输入
function filterMajors() {
    currentPage = 1;
    doFilter();
}

// 核心筛选+分页
function doFilter() {
    var data = majorsCache[currentLevel];
    if (!data) return;
    var query = document.getElementById('major-search').value.toLowerCase();

    // 筛选
    var filtered = data.filter(function(m) {
        if (currentCategory !== 'all' && m.c !== currentCategory) return false;
        if (currentSubcategory !== 'all' && m.s !== currentSubcategory) return false;
        if (query) {
            var searchStr = (m.n + ' ' + m.c + ' ' + m.s + ' ' + (m.desc || '') + ' ' + (m.code || '') + ' ' + (m.careers || '')).toLowerCase();
            if (searchStr.indexOf(query) === -1) return false;
        }
        return true;
    });

    // 分页
    var totalPages = Math.ceil(filtered.length / pageSize);
    if (currentPage > totalPages) currentPage = Math.max(1, totalPages);
    var start = (currentPage - 1) * pageSize;
    var pageData = filtered.slice(start, start + pageSize);

    // 渲染结果
    renderMajorList(pageData);
    renderPagination(totalPages);
    // 更新统计
    document.getElementById('result-count').textContent =
        '共找到 ' + filtered.length + ' 个专业' + (query ? '（搜索："' + query + '"）' : '') +
        (totalPages > 1 ? '，第 ' + currentPage + '/' + totalPages + ' 页' : '');
}

// 渲染专业列表
function renderMajorList(list) {
    var container = document.getElementById('major-list');
    if (list.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:40px;color:var(--text-secondary);">未找到匹配的专业，请调整筛选条件</div>';
        return;
    }
    container.innerHTML = list.map(function(m) {
        var codeStr = m.code ? '<span style="background:#f0fdf4;color:#059669;padding:2px 8px;border-radius:6px;font-size:0.75rem;margin-right:4px;">' + m.code + '</span>' : '';
        var durationStr = m.duration ? ' · ' + (m.duration.indexOf('.') !== -1 ? parseFloat(m.duration) : m.duration) + '年' : '';
        var degreeStr = m.degree ? ' · ' + m.degree : '';
        return '<div class="major-item" onclick="showMajorDetailNew(\'' + m.n.replace(/'/g, "\\'") + '\', \'' + m.lv + '\')">' +
            '<div class="major-name">' + codeStr + m.n + '</div>' +
            '<div style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">' + m.lv + ' · ' + m.c + ' · ' + m.s + durationStr + degreeStr + '</div>' +
            '<div style="font-size:0.78rem;color:#64748b;margin-top:4px;">' + ((m.desc || m.goal || '').substring(0, 80) || '暂无简介') + '</div>' +
        '</div>';
    }).join('');
}

// 渲染分页
function renderPagination(totalPages) {
    var container = document.getElementById('pagination');
    if (totalPages <= 1) {
        container.innerHTML = '';
        return;
    }
    var html = '';
    if (currentPage > 1) {
        html += '<button onclick="goPage(' + (currentPage - 1) + ')" style="padding:8px 16px;border:1px solid var(--border);border-radius:8px;background:white;cursor:pointer;font-size:0.9rem;">上一页</button>';
    }
    var startPage = Math.max(1, currentPage - 3);
    var endPage = Math.min(totalPages, currentPage + 3);
    if (startPage > 1) {
        html += '<button onclick="goPage(1)" style="padding:8px 12px;border:1px solid var(--border);border-radius:8px;background:white;cursor:pointer;font-size:0.9rem;">1</button>';
        if (startPage > 2) html += '<span style="padding:8px 4px;">...</span>';
    }
    for (var i = startPage; i <= endPage; i++) {
        var activeStyle = i === currentPage ? 'background:#4f46e5;color:white;border-color:#4f46e5;font-weight:700;' : 'background:white;';
        html += '<button onclick="goPage(' + i + ')" style="padding:8px 12px;border:1px solid var(--border);border-radius:8px;cursor:pointer;font-size:0.9rem;' + activeStyle + '">' + i + '</button>';
    }
    if (endPage < totalPages) {
        if (endPage < totalPages - 1) html += '<span style="padding:8px 4px;">...</span>';
        html += '<button onclick="goPage(' + totalPages + ')" style="padding:8px 12px;border:1px solid var(--border);border-radius:8px;background:white;cursor:pointer;font-size:0.9rem;">' + totalPages + '</button>';
    }
    if (currentPage < totalPages) {
        html += '<button onclick="goPage(' + (currentPage + 1) + ')" style="padding:8px 16px;border:1px solid var(--border);border-radius:8px;background:white;cursor:pointer;font-size:0.9rem;">下一页</button>';
    }
    container.innerHTML = html;
}

function goPage(page) {
    currentPage = page;
    doFilter();
    document.getElementById('major-list').scrollIntoView({behavior: 'smooth', block: 'start'});
}

// 新版详情弹窗（基于完整JSON数据）
function showMajorDetailNew(name, level) {
    var data = majorsCache[level];
    if (!data) return;
    var major = null;
    for (var i = 0; i < data.length; i++) {
        if (data[i].n === name && data[i].lv === level) { major = data[i]; break; }
    }
    if (!major) return;

    // 同时在旧版DB中查找霍兰德信息
    var hollandTypes = '';
    for (var j = 0; j < majorsDB.length; j++) {
        if (majorsDB[j].name === name) {
            hollandTypes = majorsDB[j].types.split(',').map(function(t) {
                return typeInfo[t] ? typeInfo[t].name : t;
            }).join('、');
            break;
        }
    }

    // 构建详情HTML
    var html = '<div style="text-align:center;margin-bottom:20px;">' +
        '<h2 style="color:#1e40af;">' + major.n + '</h2>' +
        '<span style="background:#eff6ff;color:#1e40af;padding:4px 12px;border-radius:12px;font-size:0.9rem;">' + major.lv + '</span> ' +
        '<span style="background:#f0fdf4;color:#059669;padding:4px 12px;border-radius:12px;font-size:0.9rem;">' + major.c + '</span> ' +
        '<span style="background:#fefce8;color:#92400e;padding:4px 12px;border-radius:12px;font-size:0.9rem;">' + major.s + '</span>' +
    '</div>';

    // 基本信息表
    html += '<div style="margin-bottom:16px;padding:16px;background:#f8fafc;border-radius:12px;">';
    html += '<table style="width:100%;font-size:0.9rem;border-collapse:collapse;">';
    if (major.code) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;width:80px;">专业代码</td><td style="color:#1e293b;font-weight:600;">' + major.code + '</td></tr>';
    html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">学历层次</td><td style="color:#1e293b;">' + major.lv + '</td></tr>';
    html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">门类</td><td style="color:#1e293b;">' + major.c + '</td></tr>';
    html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">大类</td><td style="color:#1e293b;">' + major.s + '</td></tr>';
    if (major.duration) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">学制</td><td style="color:#1e293b;">' + (major.duration.indexOf('.') !== -1 ? parseFloat(major.duration) : major.duration) + '年</td></tr>';
    if (major.degree) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">学位</td><td style="color:#1e293b;">' + major.degree + '</td></tr>';
    if (major.school_count && major.school_count !== '0') html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">开设院校</td><td style="color:#1e293b;">约' + major.school_count + '所</td></tr>';
    if (major.difficulty) html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">学习难度</td><td style="color:#1e293b;">' + '&#9733;'.repeat(Math.round(parseFloat(major.difficulty))) + ' (' + major.difficulty + '/5)</td></tr>';
    if (major.hot && major.hot !== '0') html += '<tr><td style="padding:4px 12px 4px 0;color:#64748b;">专业热度</td><td style="color:#1e293b;">' + major.hot + '</td></tr>';
    html += '</table></div>';

    // 培养目标
    if (major.goal) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">培养目标</h4><p style="color:#475569;font-size:0.9rem;">' + major.goal + '</p></div>';
    }

    // 专业简介
    if (major.desc) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">专业简介</h4><p style="color:#475569;font-size:0.9rem;">' + major.desc + '</p></div>';
    }

    // 主要课程
    if (major.courses) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">主要课程</h4><p style="color:#475569;font-size:0.9rem;">' + major.courses + '</p></div>';
    }

    // 就业方向
    if (major.careers) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">就业方向</h4><p style="color:#475569;font-size:0.9rem;">' + major.careers + '</p></div>';
    }

    // 就业职位
    if (major.positions) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">就业职位</h4><p style="color:#475569;font-size:0.9rem;">' + major.positions + '</p></div>';
    }

    // 适合学生
    if (major.suitable) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">适合学生</h4><p style="color:#475569;font-size:0.9rem;">' + major.suitable + '</p></div>';
    }

    // 考研方向
    if (major.postgraduate) {
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">考研方向</h4><p style="color:#475569;font-size:0.9rem;">' + major.postgraduate + '</p></div>';
    }

    // 薪资
    if (major.salary) {
        var salaryText = major.salary;
        var salaryNum = parseFloat(major.salary);
        if (!isNaN(salaryNum)) {
            salaryText = '&#9733;'.repeat(Math.round(salaryNum)) + ' (' + salaryNum + '/5)';
        }
        html += '<div style="margin-bottom:16px;"><h4 style="color:#334155;margin-bottom:8px;">薪资水平</h4><p style="color:#059669;font-weight:600;font-size:0.9rem;">' + salaryText + '</p></div>';
    }

    // 霍兰德类型
    if (hollandTypes) {
        html += '<div style="background:#fefce8;padding:12px;border-radius:8px;text-align:center;margin-top:12px;"><p style="color:#92400e;margin:0;">适合霍兰德类型：' + hollandTypes + '</p></div>';
    }

    document.getElementById('report-body').innerHTML = html;
    document.getElementById('report-modal').classList.add('show');
}

// 初始化专业查询页面（先加载数据，再渲染）
function initMajorsPage() {
    getCurrentData(function() {
        renderCategorySelect();
        renderSubcategorySelect('all');
        doFilter();
    });
}

// ==================== HOT MAJORS ====================
var currentHotTab = 'recent';

function switchHotTab(tab, btn) {
    currentHotTab = tab;
    document.querySelectorAll('#hot-tabs .tab').forEach(function(t) { t.classList.remove('active'); });
    btn.classList.add('active');
    renderHotContent();
}

function renderHotContent() {
    var container = document.getElementById('hot-content');
    if (currentHotTab === 'recent') {
        container.innerHTML = '<h3 style="margin-bottom:16px;color:#334155;">近三年最受考生追捧的热门专业 TOP 8</h3>' +
            hotMajorsRecent.map(function(m, i) {
                return '<div style="background:#f8fafc;border-radius:12px;padding:20px 24px;margin-bottom:16px;border-left:5px solid ' + m.color + ';">' +
                    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">' +
                        '<span style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:' + m.color + ';color:white;font-weight:700;font-size:0.85rem;flex-shrink:0;">' + m.icon + '</span>' +
                        '<div>' +
                            '<h4 style="font-size:1.15rem;color:#1e293b;margin:0;">' + (i+1) + '. ' + m.name + ' <span style="background:' + m.color + ';color:white;padding:2px 10px;border-radius:12px;font-size:0.75rem;">' + m.rank + '</span></h4>' +
                            '<span style="font-size:0.85rem;color:var(--text-secondary);">' + m.category + '类</span>' +
                        '</div>' +
                    '</div>' +
                    '<p style="color:#475569;margin-bottom:8px;"><strong>热门原因：</strong>' + m.reason + '</p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px;">' +
                        '<span style="background:#eff6ff;color:#1e40af;padding:4px 12px;border-radius:8px;font-size:0.82rem;">' + m.salary + '</span>' +
                        '<span style="background:#fefce8;color:#92400e;padding:4px 12px;border-radius:8px;font-size:0.82rem;">' + m.trend + '</span>' +
                    '</div>' +
                    '<p style="color:#64748b;font-size:0.85rem;margin-bottom:4px;"><strong>推荐院校：</strong>' + m.schools + '</p>' +
                    '<p style="color:#0d9488;font-size:0.85rem;"><strong>报考建议：</strong>' + m.tips + '</p>' +
                '</div>';
            }).join('');
    } else if (currentHotTab === 'future') {
        container.innerHTML = '<h3 style="margin-bottom:16px;color:#334155;">未来3-5年最具潜力的新兴专业 TOP 8</h3>' +
            hotMajorsFuture.map(function(m, i) {
                return '<div style="background:#f8fafc;border-radius:12px;padding:20px 24px;margin-bottom:16px;border-left:5px solid ' + m.color + ';">' +
                    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">' +
                        '<span style="display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:' + m.color + ';color:white;font-weight:700;font-size:0.85rem;flex-shrink:0;">' + m.icon + '</span>' +
                        '<div>' +
                            '<h4 style="font-size:1.15rem;color:#1e293b;margin:0;">' + (i+1) + '. ' + m.name + '</h4>' +
                            '<span style="font-size:0.85rem;color:var(--text-secondary);">' + m.category + '类</span>' +
                        '</div>' +
                    '</div>' +
                    '<p style="color:#475569;margin-bottom:8px;"><strong>未来前景：</strong>' + m.reason + '</p>' +
                    '<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:8px;">' +
                        '<span style="background:#eff6ff;color:#1e40af;padding:4px 12px;border-radius:8px;font-size:0.82rem;">' + m.salary + '</span>' +
                        '<span style="background:#dcfce7;color:#166534;padding:4px 12px;border-radius:8px;font-size:0.82rem;">' + m.growth + '</span>' +
                    '</div>' +
                    '<p style="color:#64748b;font-size:0.85rem;margin-bottom:4px;"><strong>推荐院校：</strong>' + m.schools + '</p>' +
                    '<p style="color:#8b5cf6;font-size:0.85rem;"><strong>关键词：</strong>' + m.keywords + '</p>' +
                '</div>';
            }).join('');
    } else if (currentHotTab === 'analysis') {
        container.innerHTML =
            '<h3 style="margin-bottom:16px;color:#334155;">高考专业选择趋势深度分析</h3>' +
            '<div style="background:linear-gradient(135deg,#eff6ff,#dbeafe);border-radius:12px;padding:24px;margin-bottom:20px;">' +
                '<h4 style="color:#1e40af;margin-bottom:12px;">近三年专业热度变化趋势</h4>' +
                '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px;">' +
                    '<div style="background:white;border-radius:10px;padding:16px;box-shadow:var(--shadow);">' +
                        '<h5 style="color:#6366f1;margin-bottom:8px;">持续上升</h5>' +
                        '<p style="color:#475569;font-size:0.9rem;">人工智能、集成电路、新能源、数据科学——受国家战略和产业升级驱动，录取分数连年攀升。</p>' +
                    '</div>' +
                    '<div style="background:white;border-radius:10px;padding:16px;box-shadow:var(--shadow);">' +
                        '<h5 style="color:#0d9488;margin-bottom:8px;">稳定热门</h5>' +
                        '<p style="color:#475569;font-size:0.9rem;">计算机类、临床医学、金融学、电气工程——就业面广、需求稳定，是历年的"常青树"专业。</p>' +
                    '</div>' +
                    '<div style="background:white;border-radius:10px;padding:16px;box-shadow:var(--shadow);">' +
                        '<h5 style="color:#f59e0b;margin-bottom:8px;">热度下降</h5>' +
                        '<p style="color:#475569;font-size:0.9rem;">传统土木建筑、部分管理类、纯外语类——受行业周期和AI冲击，报考热度有所回落。</p>' +
                    '</div>' +
                    '<div style="background:white;border-radius:10px;padding:16px;box-shadow:var(--shadow);">' +
                        '<h5 style="color:#ef4444;margin-bottom:8px;">正在转型</h5>' +
                        '<p style="color:#475569;font-size:0.9rem;">会计学、新闻传播、市场营销——传统方向遇冷，但"+科技"交叉方向（如智能财务、数据新闻）逆势增长。</p>' +
                    '</div>' +
                '</div>' +
            '</div>' +
            '<div style="background:linear-gradient(135deg,#fefce8,#fef3c7);border-radius:12px;padding:24px;margin-bottom:20px;">' +
                '<h4 style="color:#92400e;margin-bottom:12px;">未来5年专业选择核心逻辑</h4>' +
                '<ol style="color:#475569;line-height:2;">' +
                    '<li><strong>国家战略导向：</strong>芯片、新能源、人工智能是国家重点扶持领域，政策和资金持续倾斜，就业有保障。</li>' +
                    '<li><strong>人口结构变化：</strong>老龄化推动医疗健康、养老产业爆发；少子化提升对教育质量的要求。</li>' +
                    '<li><strong>技术革命驱动：</strong>AI不会取代所有工作，但"AI+专业"的复合型人才将成为最稀缺资源。</li>' +
                    '<li><strong>交叉学科崛起：</strong>生物+信息、金融+科技、艺术+技术等交叉领域是创新的主战场。</li>' +
                    '<li><strong>终身学习能力：</strong>专业只是起点，大学期间培养的自学能力、批判思维和适应力才是长期竞争力。</li>' +
                '</ol>' +
            '</div>' +
            '<div style="background:linear-gradient(135deg,#f0fdf4,#dcfce7);border-radius:12px;padding:24px;margin-bottom:20px;">' +
                '<h4 style="color:#166534;margin-bottom:12px;">给考生和家长的实用建议</h4>' +
                '<ul style="color:#475569;line-height:2;">' +
                    '<li><strong>兴趣优先：</strong>热门不等于适合。选择与自己兴趣和能力匹配的专业，才能在大学和职场保持长久动力。</li>' +
                    '<li><strong>关注交叉：</strong>建议选择有"+"方向的专业，如"计算机+金融"、"机械+AI"、"医学+工程"。</li>' +
                    '<li><strong>院校平台：</strong>好学校的平台资源（转专业、辅修、保研、实习机会）比单一专业选择更重要。</li>' +
                    '<li><strong>地域因素：</strong>高新产业集中在长三角、珠三角、京津冀、成渝等城市群，实习就业机会更多。</li>' +
                    '<li><strong>长远眼光：</strong>4年后的就业市场与今天可能大不相同，选择基础扎实、可拓展性强的专业更稳妥。</li>' +
                    '<li><strong>动态调整：</strong>大学期间可以通过辅修、跨专业考研、在线课程等方式调整方向，不要有"一选定终身"的焦虑。</li>' +
                '</ul>' +
            '</div>' +
            '<div style="text-align:center;padding:16px;background:#fef2f2;border-radius:12px;">' +
                '<p style="color:#dc2626;font-weight:600;font-size:0.95rem;">以上分析基于公开数据和行业趋势，仅供参考。具体志愿填报请结合个人情况和官方信息综合决策。</p>' +
            '</div>';
    }
}

// ==================== DOWNLOADS ====================
function renderDownloadGrid() {
    var grid = document.getElementById('download-grid');
    grid.innerHTML = downloadFiles.map(function(f) {
        return '<div class="download-card">' +
            '<div class="dl-icon ' + f.iconClass + '">' + f.iconText + '</div>' +
            '<h4>' + f.name + '</h4>' +
            '<p class="desc">' + f.desc + '</p>' +
            '<a href="' + f.url + '" target="_blank" rel="noopener noreferrer" class="btn btn-success btn-sm">下载试用版</a>' +
            '<span style="display:block;margin-top:10px;font-size:0.78rem;color:#dc2626;font-weight:600;">正式版需购买</span>' +
        '</div>';
    }).join('');
}

// ==================== MODAL CLICK OUTSIDE ====================
document.getElementById('report-modal').addEventListener('click', function(e) {
    if (e.target === this) closeReport();
});

// ==================== INIT ====================
function init() {
    renderQuestions();
    initMajorsPage();
    renderDownloadGrid();
    renderHotContent();
}

init();
</script>

</body>
</html>
