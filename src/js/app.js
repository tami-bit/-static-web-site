/**
 * 人生能量仪表盘 - 核心交互逻辑
 * 功能：题目切换、维度评分、综合能量分计算、结果展示、动效控制
 */

// =====================================================
// 1. 题库数据：8 个维度，每维度 1 道幽默选择题
// =====================================================
const questions = [
    {
        dimension: '睡眠',
        icon: '🌙',
        title: '昨晚的睡眠质量是？',
        subtitle: '诚实点，你的枕头知道真相',
        options: [
            { text: '像婴儿一样香甜，醒来容光焕发', score: 100 },
            { text: '像猫一样打盹，偶尔醒来', score: 75 },
            { text: '像猫头鹰一样熬夜，凌晨还在刷手机', score: 50 },
            { text: '像程序员一样通宵，咖啡续命', score: 25 }
        ]
    },
    {
        dimension: '情绪',
        icon: '🎭',
        title: '今天的心情天气是？',
        subtitle: '内心的天气预报，今天晴还是雨？',
        options: [
            { text: '阳光普照，看谁都顺眼', score: 100 },
            { text: '多云转晴，小情绪波动', score: 75 },
            { text: '小雨淅沥，有点emo', score: 50 },
            { text: '暴风雨前夜，别惹我', score: 25 }
        ]
    },
    {
        dimension: '专注',
        icon: '🎯',
        title: '工作/学习时的状态是？',
        subtitle: '你的大脑现在是不是多线程的？',
        options: [
            { text: '心流模式，谁也别叫我', score: 100 },
            { text: '偶尔摸鱼，但总体在线', score: 75 },
            { text: '手机比我还忙，消息回不停', score: 50 },
            { text: '思绪已环游世界，身体还在原地', score: 25 }
        ]
    },
    {
        dimension: '身体',
        icon: '💪',
        title: '最近的身体状态是？',
        subtitle: '你的肉身这个版本更新了吗？',
        options: [
            { text: '健身房 VIP，活力满满', score: 100 },
            { text: '能爬楼梯不喘气，还算能打', score: 75 },
            { text: '沙发是我第二故乡，运动靠意念', score: 50 },
            { text: '我和我的床已经合二为一', score: 25 }
        ]
    },
    {
        dimension: '学习',
        icon: '📚',
        title: '最近有没有学到新东西？',
        subtitle: '收藏夹里的知识算不算？',
        options: [
            { text: '每天都在升级打怪，学到飞起', score: 100 },
            { text: '偶尔看看书、刷刷课，稳中有进', score: 75 },
            { text: '收藏=学会了，吃灰=复习了', score: 50 },
            { text: '我的知识库正在清仓大甩卖', score: 25 }
        ]
    },
    {
        dimension: '行动',
        icon: '🚀',
        title: '最近的执行力如何？',
        subtitle: '想法很多，行动几分？',
        options: [
            { text: '想到就做，雷厉风行', score: 100 },
            { text: '计划周全，稳步推进', score: 75 },
            { text: '明日复明日，明日何其多', score: 50 },
            { text: '我的待办清单正在嘲笑我', score: 25 }
        ]
    },
    {
        dimension: '财富',
        icon: '💰',
        title: '最近的财务状况是？',
        subtitle: '钱包的饱腹感如何？',
        options: [
            { text: '钱包鼓鼓，理财小能手', score: 100 },
            { text: '收支平衡，略有结余', score: 75 },
            { text: '月底吃土，但还能呼吸', score: 50 },
            { text: '我的钱包比我还会隐身', score: 25 }
        ]
    },
    {
        dimension: '人际',
        icon: '👥',
        title: '最近的社交状态是？',
        subtitle: '你和人类相处得还好吗？',
        options: [
            { text: '人缘爆棚，朋友圈 C 位', score: 100 },
            { text: '三五知己，偶尔小聚', score: 75 },
            { text: '社恐模式，线上活跃', score: 50 },
            { text: '我和 WiFi 是最好的朋友', score: 25 }
        ]
    }
];

// =====================================================
// 2. 状态评价库：根据综合能量分返回对应评价
// =====================================================
const evaluations = [
    {
        min: 90,
        max: 100,
        title: '能量满格 ⚡',
        desc: '你正在人生巅峰闪闪发光，建议去拯救世界，或者至少拯救一下朋友的坏心情。',
        color: '#00ffa3'
    },
    {
        min: 80,
        max: 89,
        title: '高能运转 🚀',
        desc: '状态在线，效率拉满，继续保持，但别忘了偶尔给自己放个假。',
        color: '#00f2ff'
    },
    {
        min: 70,
        max: 79,
        title: '平稳续航 🔋',
        desc: '还不错，电量够用，但充电器已经在向你招手了。',
        color: '#00a8ff'
    },
    {
        min: 60,
        max: 69,
        title: '电量偏低 ☕',
        desc: '需要一杯咖啡、一场好觉，或者一个什么都不做的下午。',
        color: '#ffaa00'
    },
    {
        min: 50,
        max: 59,
        title: '低电量模式 🪫',
        desc: '是时候放慢脚步了，再硬撑下去可能会自动关机。',
        color: '#ff7b00'
    },
    {
        min: 40,
        max: 49,
        title: '能量预警 🚨',
        desc: '你的身心在喊救命，请立即停止内耗，启动紧急修复程序。',
        color: '#ff2a8a'
    },
    {
        min: 0,
        max: 39,
        title: '濒危模式 🛌',
        desc: '请立即躺平、吃饭、睡觉、晒太阳，世界暂时不需要你拯救。',
        color: '#ff0044'
    }
];

// =====================================================
// 3. 人生形象库：根据综合能量分返回对应 SVG 形象
// =====================================================
const lifeAvatars = [
    {
        min: 90,
        max: 100,
        name: '满级能量体',
        color: '#00ffa3',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="70" cy="70" r="60" stroke="currentColor" stroke-width="2" stroke-dasharray="8 6" opacity="0.4"/>
            <path d="M70 15 L70 5 M70 135 L70 125 M15 70 L5 70 M135 70 L125 70 M32 32 L25 25 M108 108 L101 101 M32 108 L25 115 M108 32 L115 25" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.6"/>
            <circle cx="70" cy="45" r="16" fill="currentColor" opacity="0.9"/>
            <path d="M45 70 Q70 50 95 70 L95 105 Q70 120 45 105 Z" fill="currentColor" opacity="0.85"/>
            <path d="M45 75 L25 55 M95 75 L115 55" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>
            <circle cx="62" cy="42" r="3" fill="#050b14"/>
            <circle cx="78" cy="42" r="3" fill="#050b14"/>
            <path d="M64 52 Q70 56 76 52" stroke="#050b14" stroke-width="2" stroke-linecap="round" fill="none"/>
        </svg>`
    },
    {
        min: 80,
        max: 89,
        name: '高能量玩家',
        color: '#00f2ff',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 115 L70 75 L90 115" stroke="currentColor" stroke-width="6" stroke-linejoin="round" opacity="0.7"/>
            <path d="M58 115 L70 90 L82 115" fill="currentColor" opacity="0.9"/>
            <circle cx="70" cy="48" r="20" fill="currentColor" opacity="0.9"/>
            <path d="M50 75 Q70 60 90 75 L85 105 Q70 115 55 105 Z" fill="currentColor" opacity="0.85"/>
            <rect x="62" y="25" width="16" height="12" rx="2" fill="currentColor" opacity="0.7"/>
            <circle cx="63" cy="45" r="3" fill="#050b14"/>
            <circle cx="77" cy="45" r="3" fill="#050b14"/>
            <path d="M65 55 Q70 58 75 55" stroke="#050b14" stroke-width="2" stroke-linecap="round" fill="none"/>
            <path d="M45 70 L35 55 M95 70 L105 55" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
        </svg>`
    },
    {
        min: 70,
        max: 79,
        name: '常规续航者',
        color: '#00a8ff',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="45" y="25" width="50" height="40" rx="10" fill="currentColor" opacity="0.85"/>
            <circle cx="58" cy="45" r="4" fill="#050b14"/>
            <circle cx="82" cy="45" r="4" fill="#050b14"/>
            <path d="M62 58 Q70 62 78 58" stroke="#050b14" stroke-width="2" stroke-linecap="round" fill="none"/>
            <rect x="55" y="18" width="8" height="10" rx="2" fill="currentColor" opacity="0.7"/>
            <rect x="77" y="18" width="8" height="10" rx="2" fill="currentColor" opacity="0.7"/>
            <path d="M48 68 L48 110 Q70 120 92 110 L92 68" fill="currentColor" opacity="0.8"/>
            <rect x="58" y="80" width="24" height="14" rx="3" stroke="#050b14" stroke-width="2" fill="none"/>
            <rect x="61" y="83" width="18" height="8" rx="1" fill="#00ffa3"/>
        </svg>`
    },
    {
        min: 60,
        max: 69,
        name: '咖啡续命人',
        color: '#ffaa00',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="70" cy="42" r="18" fill="currentColor" opacity="0.85"/>
            <path d="M52 42 Q58 38 64 42" stroke="#050b14" stroke-width="2" stroke-linecap="round" fill="none"/>
            <path d="M76 42 Q82 38 88 42" stroke="#050b14" stroke-width="2" stroke-linecap="round" fill="none"/>
            <path d="M50 68 Q70 58 90 68 L86 108 Q70 116 54 108 Z" fill="currentColor" opacity="0.8"/>
            <path d="M95 95 L110 90 L110 108 L95 103 Z" fill="currentColor" opacity="0.7"/>
            <path d="M98 88 Q102 82 106 88 Q110 82 114 88" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.6"/>
            <path d="M55 108 L45 118 M85 108 L95 118" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
        </svg>`
    },
    {
        min: 50,
        max: 59,
        name: '低电量模式',
        color: '#ff7b00',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="70" cy="40" r="18" fill="currentColor" opacity="0.7"/>
            <line x1="58" y1="38" x2="66" y2="38" stroke="#050b14" stroke-width="2" stroke-linecap="round"/>
            <line x1="74" y1="38" x2="82" y2="38" stroke="#050b14" stroke-width="2" stroke-linecap="round"/>
            <path d="M55 65 Q70 55 85 65 L82 105 Q70 112 58 105 Z" fill="currentColor" opacity="0.65"/>
            <path d="M45 115 L55 100 M95 115 L85 100" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity="0.7"/>
            <rect x="55" y="80" width="28" height="14" rx="3" stroke="currentColor" stroke-width="2" fill="none" opacity="0.8"/>
            <rect x="58" y="83" width="6" height="8" rx="1" fill="currentColor" opacity="0.5"/>
            <path d="M90 75 L100 70" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        </svg>`
    },
    {
        min: 40,
        max: 49,
        name: '能量预警体',
        color: '#ff2a8a',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M70 12 L118 95 L22 95 Z" stroke="currentColor" stroke-width="4" fill="currentColor" fill-opacity="0.15"/>
            <line x1="70" y1="38" x2="70" y2="65" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
            <circle cx="70" cy="78" r="4" fill="currentColor"/>
            <circle cx="70" cy="42" r="17" fill="currentColor" opacity="0.75"/>
            <path d="M63 55 L77 55" stroke="#050b14" stroke-width="2" stroke-linecap="round"/>
            <path d="M52 68 Q70 58 88 68 L85 105 Q70 112 55 105 Z" fill="currentColor" opacity="0.7"/>
            <path d="M45 85 L55 90 L45 95" stroke="#050b14" stroke-width="2" fill="none" opacity="0.6"/>
            <path d="M95 85 L85 90 L95 95" stroke="#050b14" stroke-width="2" fill="none" opacity="0.6"/>
        </svg>`
    },
    {
        min: 0,
        max: 39,
        name: '濒危休眠体',
        color: '#ff0044',
        svg: `<svg viewBox="0 0 140 140" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="20" y="70" width="100" height="45" rx="20" stroke="currentColor" stroke-width="3" fill="currentColor" fill-opacity="0.1"/>
            <circle cx="55" cy="92" r="14" fill="currentColor" opacity="0.6"/>
            <path d="M48 92 L62 92" stroke="#050b14" stroke-width="2" stroke-linecap="round"/>
            <path d="M75 92 L105 92" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity="0.5"/>
            <path d="M85 85 L85 99" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
            <path d="M95 88 L95 96" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
            <path d="M115 92 L128 92" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
            <circle cx="132" cy="92" r="3" fill="currentColor" opacity="0.4"/>
            <text x="70" y="55" text-anchor="middle" fill="currentColor" font-size="14" font-family="Orbitron" opacity="0.7">OFF</text>
        </svg>`
    }
];

// =====================================================
// 4. 应用状态
// =====================================================
let currentIndex = 0;           // 当前题目索引
const scores = new Array(questions.length).fill(null); // 各维度得分

// =====================================================
// 5. DOM 元素引用
// =====================================================
const screens = {
    welcome: document.getElementById('welcomeScreen'),
    quiz: document.getElementById('quizScreen'),
    result: document.getElementById('resultScreen')
};

const welcomeBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const optionsGrid = document.getElementById('optionsGrid');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const dimensionLabel = document.getElementById('dimensionLabel');
const dimensionIcon = document.getElementById('dimensionIcon');
const questionTitle = document.getElementById('questionTitle');
const questionSubtitle = document.getElementById('questionSubtitle');
const scoreHint = document.getElementById('scoreHint');
const scoreHintValue = document.getElementById('scoreHintValue');

const ringProgress = document.getElementById('ringProgress');
const totalScoreEl = document.getElementById('totalScore');
const statusTitle = document.getElementById('statusTitle');
const statusDesc = document.getElementById('statusDesc');
const dimensionsBreakdown = document.getElementById('dimensionsBreakdown');

const lifeAvatar = document.getElementById('lifeAvatar');
const avatarGlow = document.getElementById('avatarGlow');
const avatarSvg = document.getElementById('avatarSvg');
const avatarCaption = document.getElementById('avatarCaption');

// =====================================================
// 6. 工具函数
// =====================================================

/**
 * 切换页面显示
 * @param {string} screenName - 要显示的页面名称：welcome / quiz / result
 */
function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

/**
 * 创建背景粒子动画
 */
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 40;

    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 8 + 6) + 's';
        p.style.animationDelay = (Math.random() * 5) + 's';
        p.style.opacity = Math.random() * 0.5 + 0.2;
        container.appendChild(p);
    }
}

/**
 * 获取状态评价
 * @param {number} score - 综合能量分
 * @returns {object} - 对应评价对象
 */
function getEvaluation(score) {
    return evaluations.find(e => score >= e.min && score <= e.max) || evaluations[evaluations.length - 1];
}

/**
 * 获取分数对应颜色（用于维度得分条）
 * @param {number} score - 0-100
 * @returns {string} - CSS 渐变色
 */
function getScoreColor(score) {
    if (score >= 80) return 'linear-gradient(90deg, #00ffa3, #00f2ff)';
    if (score >= 60) return 'linear-gradient(90deg, #00f2ff, #00a8ff)';
    if (score >= 40) return 'linear-gradient(90deg, #ffaa00, #ff7b00)';
    return 'linear-gradient(90deg, #ff2a8a, #ff0044)';
}

/**
 * 根据综合能量分获取对应人生形象
 * @param {number} score - 综合能量分
 * @returns {object} - 对应形象对象
 */
function getLifeAvatar(score) {
    return lifeAvatars.find(a => score >= a.min && score <= a.max) || lifeAvatars[lifeAvatars.length - 1];
}

/**
 * 渲染人生形象
 * @param {number} score - 综合能量分
 */
function renderLifeAvatar(score) {
    const avatar = getLifeAvatar(score);

    // 设置形象颜色（影响光晕与 SVG 主色）
    lifeAvatar.style.color = avatar.color;
    avatarGlow.style.background = `radial-gradient(circle, ${avatar.color}33 0%, transparent 70%)`;

    // 注入 SVG
    avatarSvg.innerHTML = avatar.svg;

    // 设置称号文案
    avatarCaption.textContent = `你的人生形象：${avatar.name}`;

    // 触发进入动画
    lifeAvatar.classList.remove('show');
    requestAnimationFrame(() => {
        lifeAvatar.classList.add('show');
    });
}

// =====================================================
// 7. 答题流程
// =====================================================

/**
 * 渲染当前题目
 */
function renderQuestion() {
    const q = questions[currentIndex];

    // 更新顶部信息
    dimensionLabel.textContent = `${q.dimension} · ${currentIndex + 1}/${questions.length}`;
    progressText.textContent = `${Math.round(((currentIndex) / questions.length) * 100)}%`;
    progressFill.style.width = `${(currentIndex / questions.length) * 100}%`;

    // 更新题目区
    dimensionIcon.textContent = q.icon;
    questionTitle.textContent = q.title;
    questionSubtitle.textContent = q.subtitle;

    // 隐藏得分提示
    scoreHint.classList.remove('show');

    // 生成选项按钮
    optionsGrid.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
            <span class="option-letter">${letters[idx]}</span>
            <span class="option-text">${opt.text}</span>
        `;
        btn.addEventListener('click', () => handleOptionClick(idx));
        optionsGrid.appendChild(btn);
    });
}

/**
 * 处理用户选择选项
 * @param {number} optionIndex - 选项索引
 */
function handleOptionClick(optionIndex) {
    const q = questions[currentIndex];
    const score = q.options[optionIndex].score;

    // 记录当前维度得分
    scores[currentIndex] = score;

    // 显示当前维度得分
    scoreHintValue.textContent = score;
    scoreHint.classList.add('show');

    // 禁用所有选项，防止重复点击
    const buttons = optionsGrid.querySelectorAll('.option-btn');
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === optionIndex) {
            btn.style.borderColor = 'var(--accent-cyan)';
            btn.style.background = 'rgba(0, 242, 255, 0.1)';
        } else {
            btn.style.opacity = '0.5';
        }
    });

    // 延迟后进入下一题或结果页
    setTimeout(() => {
        currentIndex++;
        if (currentIndex < questions.length) {
            renderQuestion();
        } else {
            showResult();
        }
    }, 900);
}

// =====================================================
// 8. 结果页渲染
// =====================================================

/**
 * 展示结果页
 */
function showResult() {
    showScreen('result');

    // 计算综合能量分：8 维度平均分
    const total = scores.reduce((sum, s) => sum + s, 0);
    const average = Math.round(total / scores.length);

    // 获取状态评价
    const evaluation = getEvaluation(average);

    // 渲染状态文案
    statusTitle.textContent = evaluation.title;
    statusTitle.style.color = evaluation.color;
    statusDesc.textContent = evaluation.desc;

    // 渲染人生形象
    renderLifeAvatar(average);

    // 数字增长动画
    animateNumber(totalScoreEl, 0, average, 1500);

    // 能量环动画
    const circumference = 2 * Math.PI * 85; // ≈ 534
    const offset = circumference - (average / 100) * circumference;
    // 先重置为 0，再触发动画
    ringProgress.style.strokeDashoffset = circumference;
    ringProgress.style.filter = `drop-shadow(0 0 10px ${evaluation.color})`;

    requestAnimationFrame(() => {
        setTimeout(() => {
            ringProgress.style.strokeDashoffset = offset;
            // 根据分数调整环的颜色
            const gradientStops = document.querySelectorAll('#ringGradient stop');
            gradientStops[0].style.stopColor = evaluation.color;
            gradientStops[1].style.stopColor = average >= 60 ? '#7000ff' : '#ff2a8a';
        }, 100);
    });

    // 渲染各维度得分条
    renderDimensionsBreakdown();
}

/**
 * 渲染 8 维度得分明细
 */
function renderDimensionsBreakdown() {
    dimensionsBreakdown.innerHTML = '';

    questions.forEach((q, idx) => {
        const score = scores[idx];
        const row = document.createElement('div');
        row.className = 'dimension-row';
        row.innerHTML = `
            <span class="dimension-name">${q.dimension}</span>
            <div class="dimension-bar-track">
                <div class="dimension-bar-fill" data-width="${score}%" style="background: ${getScoreColor(score)}; width: 0%"></div>
            </div>
            <span class="dimension-score">${score}</span>
        `;
        dimensionsBreakdown.appendChild(row);
    });

    // 触发进度条动画
    requestAnimationFrame(() => {
        setTimeout(() => {
            document.querySelectorAll('.dimension-bar-fill').forEach(bar => {
                bar.style.width = bar.dataset.width;
            });
        }, 200);
    });
}

/**
 * 数字增长动画
 * @param {HTMLElement} el - 目标元素
 * @param {number} start - 起始值
 * @param {number} end - 结束值
 * @param {number} duration - 动画时长（毫秒）
 */
function animateNumber(el, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // 使用 easeOutQuart 缓动
        const ease = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + (end - start) * ease);
        el.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// =====================================================
// 9. 重置与事件绑定
// =====================================================

/**
 * 重新开始测评
 */
function restartQuiz() {
    currentIndex = 0;
    scores.fill(null);
    ringProgress.style.strokeDashoffset = 534;
    scoreHint.classList.remove('show');
    lifeAvatar.classList.remove('show');
    renderQuestion();
    showScreen('welcome');
}

/**
 * 初始化应用
 */
function init() {
    createParticles();
    renderQuestion();

    welcomeBtn.addEventListener('click', () => {
        showScreen('quiz');
    });

    restartBtn.addEventListener('click', restartQuiz);
}

// 启动
init();
