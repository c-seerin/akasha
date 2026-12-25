/* ==========================================================================
   AKASHA · HIDDEN EASTER-EGG REGISTRATION STUDIOS (BESPOKE THEMES)
   1. #act3    — 里侧登录 (Avalon Pearl-Jade Glass Folios, Rearranged Split + 7-Card Gacha)
   2. #lb-gate — 异闻带登录 (Lostbelt Nocturnal Starlight-Glass)
   Single-column centered forms with zero left character/preset sidebar.
   ========================================================================== */
(() => {
  'use strict';

  const CLASS_META = [
    { id: 'Saber',       slug: 'saber',      cn: '剑士' },
    { id: 'Archer',      slug: 'archer',     cn: '弓兵' },
    { id: 'Lancer',      slug: 'lancer',     cn: '枪兵' },
    { id: 'Rider',       slug: 'rider',      cn: '骑兵' },
    { id: 'Caster',      slug: 'caster',     cn: '魔术师' },
    { id: 'Assassin',    slug: 'assassin',   cn: '暗匿者' },
    { id: 'Berserker',   slug: 'berserker',  cn: '狂战士' },
    { id: 'Ruler',       slug: 'ruler',      cn: '裁定者' },
    { id: 'Avenger',     slug: 'avenger',    cn: '复仇者' },
    { id: 'Alter Ego',   slug: 'alterego',   cn: '他人格' },
    { id: 'Moon Cancer', slug: 'mooncancer', cn: '月之癌' },
    { id: 'Foreigner',   slug: 'foreigner',  cn: '降临者' },
    { id: 'Pretender',   slug: 'pretender',  cn: '身披角色者' }
  ];

  function parseParamRank(raw) {
    const s = String(raw || '').trim().toUpperCase();
    if (!s) return { base: 'B', mod: '' };
    if (s.startsWith('EX')) return { base: 'EX', mod: '' };
    const m = s.match(/^([EDCBA])(\+{1,3}|-)?$/);
    if (m) return { base: m[1], mod: m[2] || '' };
    return { base: 'B', mod: '' };
  }

  function getWorldSummary() {
    const w = window.__WORLDLINE__ ? window.__WORLDLINE__() : '';
    return w || '未选择';
  }

  function getWorldLoginLines() {
    const r = document.querySelector('input[name="entry-world"]:checked') ||
              document.querySelector('input[name="servant-entry-world"]:checked');
    if (!r) {
      const w = getWorldSummary();
      return w && w !== '未选择' ? [`世界线：${w}`] : ['世界线：未选择（请先选择目标世界线或手写指定）'];
    }
    if (r.id === 'pick-custom') {
      const c = (document.getElementById('custom-timeline-entry')?.value || '').trim();
      return [c ? `世界线：原创：${c}` : '世界线：原创（未填具体设定）'];
    }
    const card = r.closest('.timeline-card');
    if (card) {
      const title = card.querySelector('h4')?.textContent.trim() || r.value || '已选世界线';
      const rawVal = (r.value || '').trim();
      const tl = (window.__tlChoiceOf && window.__tlChoiceOf(card)) || card.getAttribute('data-tl-choice') || '';
      const cleanTitle = title.replace(/^里侧登录点\s*[·・]\s*/, '');
      const out = [`世界线：${cleanTitle}`];
      if (rawVal && rawVal !== title && rawVal !== cleanTitle && !rawVal.includes('|')) {
        out.push(`切入点：${rawVal}`);
      }
      if (tl) out.push(`时间点：${tl}`);
      return out;
    }
    return [`世界线：${r.value || getWorldSummary()}`];
  }

  function getTalentSummary() {
    const roll = window.__TALENT_EXPORT__ ? window.__TALENT_EXPORT__() : { selected: [], custom: '' };
    const picked = (Array.isArray(roll.selected) ? roll.selected : []).filter(x => !String(x.step || '').includes('异世界'));
    const custom = String(roll.custom || '').trim();
    const count = picked.length + (custom ? 1 : 0);
    return { count, pill: count > 0 ? `已选 ${count} 项` : '未抽卡', picked, custom };
  }

  async function copyWithBtnFeedback(text, btn, defaultText) {
    if (!text) return;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch {}
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {}
    }
    btn.textContent = ok ? '已复制' : '请手动复制';
    setTimeout(() => { btn.textContent = defaultText; }, 1500);
  }

  function escAttr(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  }
  function escHtml(s) {
    return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ==================================================================
     DIRECT PETAL-WIND TRANSITION (Skips #gate-veil & #genesis stops!)
     ================================================================== */
  let petalTransitionRunning = false;

  function playDirectPetalEntrance() {
    if (petalTransitionRunning || document.body.classList.contains('act3')) return;

    const canvas = document.getElementById('petal-wind');
    const ctx = canvas ? canvas.getContext('2d') : null;

    if (window.stopBGM) { try { window.stopBGM(); } catch {} }
    if (window.startShindaiBGM) { try { window.startShindaiBGM(); } catch {} }

    const revealAct3 = () => {
      document.body.classList.add('in-genesis', 'act2', 'act3');
      syncDivineLive();
      syncPreviewDock();
      const voice = document.getElementById('act2-voice');
      if (voice && !window.__narrDone) {
        setTimeout(() => {
          if (!document.body.classList.contains('act3') || window.__narrDone) return;
          window.__narrDone = true;
          voice.volume = 0.62;
          voice.currentTime = 0;
          voice.play().catch(() => {});
        }, 700);
      }
    };

    if (!canvas || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealAct3();
      return;
    }

    petalTransitionRunning = true;
    const colors = ['#fffefd', '#f9efef', '#f1f8f6', '#fffafa', '#e6f2ef', '#f6e8ee'];
    const tau = Math.PI * 2;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const scale = Math.min(width, height);

    const count = Math.min(1500, Math.round(680 * width * height / (scale * scale)));
    const petals = Array.from({ length: count }, () => {
      const depth = Math.random();
      return {
        offset: (Math.random() + Math.random() - 1) * 0.88,
        y: Math.random() * 1.32 - 0.16,
        depth,
        size: 0.022 + 0.060 * depth * depth,
        angle: Math.random() * tau,
        turn: (Math.random() - 0.5) * 4,
        phase: Math.random() * tau,
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    }).sort((a, b) => a.depth - b.depth);

    canvas.classList.add('on');
    const duration = 2400;
    const started = performance.now();
    let switched = false;

    function frame(now) {
      const progress = Math.min(1, (now - started) / duration);
      ctx.clearRect(0, 0, width, height);

      const center = -1.18 + 3.36 * progress;
      const light = ctx.createLinearGradient((center - 0.92) * width, 0, (center + 0.92) * width, 0);
      light.addColorStop(0, 'rgba(247, 251, 249, 0)');
      light.addColorStop(0.5, 'rgba(248, 252, 250, 0.90)');
      light.addColorStop(1, 'rgba(247, 251, 249, 0)');
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, width, height);

      for (const p of petals) {
        const ph = p.phase + progress * tau;
        const x = (center + p.offset + 0.09 * Math.sin(p.y * 4.2 + progress * 2)) * width;
        const y = p.y * height + scale * (0.045 * Math.sin(ph) - 0.07 * progress);
        const r = scale * p.size;
        if (x < -r || x > width + r || y < -r || y > height + r) continue;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(p.angle + p.turn * progress + 0.25 * Math.sin(ph));
        ctx.scale(r * (0.68 + 0.24 * Math.sin(ph)), r);
        ctx.globalAlpha = 0.74 + 0.24 * p.depth;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.bezierCurveTo(0.95, -0.45, 0.72, 0.66, 0, 1);
        ctx.bezierCurveTo(-0.72, 0.66, -0.95, -0.45, 0, -1);
        ctx.fill();
        ctx.restore();
      }

      if (!switched && progress >= 0.46) {
        switched = true;
        revealAct3();
      }

      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, width, height);
        canvas.classList.remove('on');
        petalTransitionRunning = false;
      }
    }

    requestAnimationFrame(frame);
  }

  /* Override global Easter-egg entry so long-pressing Chaldeas or calling karaGenesis goes straight into petals! */
  window.openReverseEntrance = function () {
    closeLbGate();
    playDirectPetalEntrance();
  };
  const origKaraGenesis = window.karaGenesis;
  window.karaGenesis = function (enter) {
    if (enter) {
      closeLbGate();
      playDirectPetalEntrance();
    } else {
      if (origKaraGenesis) { try { origKaraGenesis(false); } catch {} }
      closeAct3();
    }
  };

  /* ==================================================================
     PART A. #act3 — 里侧登录
     - Cohesive Frosted Pearl-Glass Folios matching outer forms' ergonomics
     - Rearranged Module Order:
       1) 基本资料 -> 2) 左竖向风琴系谱树 + 右系谱规格 -> 3) 7牌翻抽卡池 -> 4) 制约与补充 -> 5) 登记预览
     - Live switcher for local pure FGO / Type-Moon backgrounds
     ================================================================== */

  const ROMAN_7 = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];

  const BG_CHOICES = [
    { id: 'avalon-tower', label: '阿瓦隆·花之塔' }
  ];

  const DIVINE_TYPES = [
    {
      id: '神明',
      desc: '自然现象与人类信仰凝结的神格，执掌改写世界纹理的「权能」',
      subs: ['神明', '机神'],
      svg: '<svg viewBox="0 0 24 24"><path d="M12 2l2.3 6.2L20.5 10l-6.2 1.8L12 18l-2.3-6.2L3.5 10l6.2-1.8L12 2z"/><circle cx="12" cy="10" r="7.5" stroke-dasharray="2 2.5"/></svg>'
    },
    {
      id: '幻想种',
      desc: '神话与传承中记载的幻想生物，存在本身即为高次神秘',
      subs: ['龙种', '妖精', '精灵', '幻兽 · 神兽'],
      svg: '<svg viewBox="0 0 24 24"><path d="M12 21c0-6 4-11 9-14-4 0-7.5 2-9 5.5C10.5 9 7 7 3 7c5 3 9 8 9 14z"/><path d="M12 3v5"/></svg>'
    },
    {
      id: '吸血种',
      desc: '作为星球触觉的「真祖」，与吸食血液延命的「死徒」总称',
      subs: ['真祖', '死徒二十七祖', '死徒'],
      svg: '<svg viewBox="0 0 24 24"><path d="M15.5 3.5a8.5 8.5 0 1 0 5 14.5 7.2 7.2 0 0 1-5-14.5z"/><circle cx="16" cy="8" r="1.4"/></svg>'
    },
    {
      id: '神明眷属',
      desc: '连结神代谱系的使者、半神、神造人间与随侍圣兽',
      subs: ['神使', '半神', '神造人间', '圣兽', '神官 / 巫女'],
      svg: '<svg viewBox="0 0 24 24"><circle cx="9.5" cy="12" r="5.5"/><circle cx="14.5" cy="12" r="5.5"/></svg>'
    }
  ];

  const SUB_GLOSS = {
    '神明': '原本为星球自然现象，受人类信仰赋予人格与文明概念后确立的神灵；可同时执掌自然现象、人文职司与概念权能。',
    '机神': '保有神代机械真体（如星际航行舰体或神代机构）的神明；未失真体前可直接以机神机能改写行星环境。',
    '龙种': '在魔兽、幻兽、神兽各阶位中皆立于最顶点的幻想种；除生而具炉心的纯血龙种外，亦涵盖因强欲诅咒后天变异的「恶龙现象」及兼具神灵相的天象神龙。',
    '妖精': '作为星球自然触觉延伸的大源神秘，或借人类想象成形的个体；涵盖阿瓦隆乐园妖精、湖之妖精及各氏族谱系。',
    '精灵': '自然触觉达到人类可观测规模时的显现形态，涵盖四大元素灵、守护精灵、大精灵，直至作为星球意识终端的最高位精灵「星之头脑体」。',
    '幻兽 · 神兽': '偏离人理生态的魔兽、幻兽与神兽三阶幻想兽种；魔术师仅能使役魔兽，抵达神兽阶位即等同天灾或神代兵器。',
    '真祖': '与自然界融为一体的初始吸血种，本质为星球抑制人类失控的触觉（星之白血球），本身无世代繁衍而受吸血冲动制约。',
    '死徒二十七祖': '立于死徒顶点的二十七席古老个体（第九阶梯），多持有改写世界表层规则的「原理血戒」；席位中亦包含并非吸血种的异类。',
    '死徒': '经真祖受血转化、或由魔术师自行变异而成的吸血种；按灵基规模划分为死徒阶梯，须摄取人血抑制肉体崩坏。',
    '神使': '直接代行神明意志的使者，无法越界干涉他神领域，但能在主神神域内传达神谕并行使部分权能。',
    '半神': '神灵与人类混血诞生的英雄灵格，天生具备「神性」与强韧肉体，亦常背负人与神夹缝间的宿命试炼。',
    '神造人间': '诸神以神代泥土、神铁或灵木直接铸造的人形自律兵装，兼具人格与对神级出力。',
    '圣兽': '受特定主神神性与祭祀供奉维系的神座随侍兽，司掌守护圣域、传递神谕与祓除污秽。',
    '神官 / 巫女': '侍奉祭坛与圣所的人类媒介，通过礼拜祝词、洗礼秘迹或凭依仪式借用神明加护。'
  };

  const DEITY_RANKS = [
    { short: '主神 · 大神', full: '主神 · 大神', quota: '每篇章 1 项', note: '神系核心或独立的高位神祇，可有跨地域的祭祀中心。神王等职位另填。大权能每篇章 1 项，受现界形态限制。' },
    { short: '正神', full: '正神', note: '神格完整，独立司掌一方领域，有稳定的区域或行业信仰。此位阶与善恶、阵营及信仰正统性无关。没有常规大权能额度。可逐项登记特例，仅在指定的特殊条件成立且载体允许时行使。' },
    { short: '下级神 · 小神', full: '下级神 · 小神', note: '守护一方水土、聚落或特定行当，执掌有限领域。大权能只作登记。' },
    { short: '自然灵 · 零落神灵', full: '自然灵 · 零落神灵', note: '神格尚未完备的自然灵，或信仰衰退的零落神灵，可有地方或秘传祭祀。大权能只作登记。' }
  ];
  function normalizeDeityRank(f) {
    const key = (f.deityRank || '').replace(/[\s·/／]/g, '');
    const rank = DEITY_RANKS.find(r => r.full.replace(/[\s·]/g, '') === key);
    if (rank) { f.deityRank = rank.full; return; }
    if (['创世神地母神', '创世神', '地母神', '原初神', '神王', '最高神'].includes(key)) {
      f.divineTitle = [f.divineTitle, f.deityRank].filter(Boolean).join('、');
    }
    if (key === '大神') f.legacyGreatQuota = true;
    const aliases = { 下级神: 2, 小神: 2, 自然灵: 3, 零落神灵: 3, 自然灵零落: 3 };
    f.deityRank = DEITY_RANKS[aliases[key] ?? 0].full;
  }
  const DEITY_FORMS_STD = [
    { short: '神代本体', full: '0档 · 神代本体（完全权能）', note: '神代环境或星之内海真身驻留，权能维持原级。大权能遵循所选神格的权限与额度。' },
    { short: '隔界分灵', full: '-2档 · 隔界分灵（权能上限降1级）', note: '自星之内海分割一缕神核投射现世，受界壁制约，权能可用上限下调 1 级（不可行使大权能）。' },
    { short: '凭依 · 拟似从者', full: '-3档 · 拟似从者 / 人间凭依（权能降3级）', note: '依附波长契合的人类凭代现界，免受人理排斥；权能可用上限降 3 级，复合权能删减为单一面向。' },
    { short: '神灵从者', full: '-3档 · 神灵从者（权能降3级 · 受限）', note: '削减神核规模适应英灵灵基召唤；权能可用上限降 3 级，多化作保有技能或宝具受限行使。' },
    { short: '神骸 · 遗存', full: '神骸 · 残片遗存（不可直接行使权能）', note: '真体已灭而仅余神核或圣遗物残片留存现世，不可直接发动权能，仅保留被动神性或单向概念加护。' }
  ];
  const DEITY_FORMS_MACHINE = [
    { short: '机神真体', full: '0档 · 机神真体（完全机能）', note: '保有星际／神代机械真体（Aletheia），权能维持原级。大权能遵循所选神格的权限与额度。' },
    { short: '终端 · 拟体', full: '-1档 · 人形终端 · 拟体（机神，原级受容器限制）', note: '机神主躯派出的巫女或自律活动终端，权能维持原级不删减，仅受终端容器规模限制（需真体后盾方可动用大权能）。' },
    { short: '隔界分灵', full: '-2档 · 隔界分灵（权能上限降1级）', note: '失去真体后化作神灵自星之内海投射分灵，权能可用上限下调 1 级。' },
    { short: '凭依 · 拟似从者', full: '-3档 · 拟似从者 / 人间凭依（权能降3级）', note: '借人类凭代容纳机神神核现界，权能可用上限降 3 级且复合机能删减。' },
    { short: '神灵从者', full: '-3档 · 神灵从者（权能降3级 · 受限）', note: '以从者灵基现界，权能可用上限降 3 级，仅保留局部纳米机能或化作技能/宝具行使。' }
  ];
  function getDeityFormsForSub(sub) {
    return sub === '机神' ? DEITY_FORMS_MACHINE : DEITY_FORMS_STD;
  }

  const PHANTASMAL_RANKS = {
    '龙种': ['魔兽级 · 亚龙 / 飞龙', '幻兽级 · 龙种', '神兽级 · 纯血真龙', '古龙 · 神灵级龙种'],
    '妖精': ['下级妖精', '普通妖精', '上位妖精（领域持有者）', '亚铃（A-ray · 大父 / 大母级）'],
    '精灵': ['元素灵', '自然灵', '守护精灵', '大精灵', '星之头脑体'],
    '幻兽 · 神兽': ['魔兽', '幻兽', '神兽']
  };
  const DRAGON_ORIGINS = [
    '先天纯血龙种（生具龙之炉心）',
    '恶龙现象（强欲 / 财宝诅咒后天化龙）',
    '天象 / 水脉神龙（兼具自然神灵相）',
    '亚龙 / 龙之因子裔种'
  ];
  const PHANTASMAL_FORMS = ['完全真身显现', '拟人化形行走', '灵体潜伏态', '契约使魔'];
  const VAMP_TIERS_BY_SUB = {
    '真祖': ['真祖（星球触觉）', '千年城王族（布伦史塔德）'],
    '死徒二十七祖': ['第九阶梯 · 二十七祖正席', '第九阶梯 · 列席异类（非吸血种之祖）'],
    '死徒': ['第四阶梯 · 夜属（Nightkin）', '第五阶梯 · 夜魔', '第六阶梯 · 死徒（下级）', '第七阶梯 · 上级死徒', '第八阶梯 · 后继者（祖候补）']
  };
  const TRUE_ANCESTOR_STATES = ['未堕落', '魔王化真祖（冲动失控 / 堕落真祖）'];
  const VAMP_IMPULSES_BY_SUB = {
    '真祖': ['压制冲动', '未尝人血', '满月灵格昂扬', '冲动决堤临界'],
    '死徒二十七祖': ['血量充盈（理性清明）', '定期摄血维系灵核', '甘美渴血昂扬', '饥渴临界态'],
    '死徒': ['血量充盈（理性清明）', '定期摄血维系灵核', '甘美渴血昂扬', '饥渴临界态']
  };
  const VAMP_IMPULSE_NOTES = {
    '真祖': '真祖无需吸血维生，平时将力量用于抑制吸血冲动。吸血可带来强烈快感，若沉溺其中，便有堕落之险。',
    '死徒二十七祖': '吸血种出身的祖会依自身特性与原理维持存在，摄血需求因人而异。',
    '死徒': '死徒通常需要摄取血液与遗传情报，以抑制肉体崩坏。'
  };
  const VAMP_ECSTASY = '本局演绎中，吸血可能使双方都感到强烈的快感，伴随麻痹陶醉或灵魂同调。痛感、抵抗与沉溺程度随人和情境变化。';
  const isNonVampireSeat = () => dv.sub === '死徒二十七祖' && dv.fields.vampTier.includes('非吸血种');
  function activeImpulses() {
    if (isNonVampireSeat()) return [];
    if (dv.sub === '真祖' && dv.fields.ancestorState.startsWith('魔王化')) return ['冲动失控', '沉溺吸血'];
    return VAMP_IMPULSES_BY_SUB[dv.sub] || [];
  }
  function greatAuthorityNote() {
    const { deityRank, deityForm } = dv.fields;
    const quota = dv.fields.legacyGreatQuota ? '旧档每两篇章 1 项' : DEITY_RANKS.find(x => x.full === deityRank)?.quota;
    if (deityRank === '正神') {
      const rule = '无常规额度，仅限已登记且特殊条件已满足的项目';
      if (deityForm.startsWith('0档')) return rule;
      if (deityForm.startsWith('-1档') && dv.sub === '机神') return rule + '，另需真体后盾';
      return '正神无常规额度，此载体不可行使';
    }
    if (!quota) return '仅登记，此神格不可行使';
    if (deityForm.startsWith('0档')) return '本体' + quota;
    if (deityForm.startsWith('-1档') && dv.sub === '机神') return '机神终端需真体后盾，' + quota;
    return '仅登记，此载体不可行使';
  }
  const ATT_VESSELS = ['神代真身驻世', '神气受肉使者', '圣遗物凭依', '祭坛世代传承'];
  const FAIRY_LINEAGES = ['乐园妖精（星之内海 / 使命）', '亚铃（原生 · 大父 / 大母级）', '返亚铃（氏族返祖 · 亚铃灵基）', '氏族妖精（六氏族子孙）', '湖与水镜妖精（圣剑看护）', '大源自然妖精'];
  const FAIRY_STATES = ['在世（保有目的）', '背负乐园使命', '妖精亡主（失格反转）', '摩耳斯化（异变或感染）'];

  /* 7-Card Candidate Pools (Strict Type-Moon Material / Nasuverse Canon Terminology) */
  const POOL_DEFS = {
    phenomena: {
      title: '本源现象',
      cap: 1,
      ranked: false,
      items: [
        ['落雷','击穿积雨云层、直落大地的雷电'],['雷暴','笼罩天际的暴烈雷云与持续电鸣'],
        ['台风','自外海席卷沿岸的暴风气旋与巨浪'],['龙卷','贯通云层与地表的剧烈旋转风柱'],
        ['风止','气流骤歇、船帆垂落的无风静寂'],['季风','随节气与洋流定期往复的大气环流'],
        ['地震','撼动岩层断层与城郭根基的大地震颤'],['地鸣','山岳与深层地脉苏醒般的低沉轰鸣'],
        ['火山','地底熔岩喷涌、火山灰蔽日的喷发'],['山火','乘风蔓延山林原野的炽烈野火'],
        ['海啸','自深海掀起、覆没海岸线的滔天巨浪'],['潮汐','随日月引力涨落不息的海水节律'],
        ['洪水','冲决河床堤岸、改写水道的泛滥大水'],['涌泉','自深层地脉清冽涌出的甘泉与灵水'],
        ['干旱','久旱无雨、河川干涸与土地龟裂'],['日食','月影掩蔽日轮、白昼骤暗的天象'],
        ['极昼','白日长明不落、夜幕隐退的极地天光'],['月食','满月隐入暗影或染作赤铜的月相异变'],
        ['极光','横贯寒夜高空的多彩磁层光幕'],['流星雨','群星划破夜空坠向地表的流火天象'],
        ['极夜','长夜不晓、隔绝日照的漫长暗幕'],['浓雾','吞没远近景物、模糊方向与界线的白雾'],
        ['暴雪','封锁山道原野、冻结生机的严冬风雪'],['丰收','荒土抽穗、谷物满盈的草木繁茂之象']
      ]
    },
    authority_nature: {
      title: '权能 · 自然',
      cap: 2,
      ranked: true,
      items: [
        ['太阳','白昼光热、日轮运行与晴空显现'],['月','月相盈亏、夜气潮汐与静夜辉光'],
        ['金星','晓星与宵星的天球运行及星光指引'],['雷霆','雷云积聚、大气落雷与天象威权'],
        ['天空','高空苍穹、大气压强与天球秩序'],['星辰','周天星宿轨迹、历法节律与天象吉凶'],
        ['光明','晨光破晓、驱散迷障与澄明视界'],['夜','夜幕垂落、万象安眠与暗夜庇护'],
        ['风暴','海上飓风、高空气旋与烈风呼啸'],['海洋','外海大洋、深渊水压与潮汐航路'],
        ['大地','陆地基盘、地脉流转与山川承载'],['山岳','崇山险峰、岩层稳固与高原界域'],
        ['河流','江河水系、霖雨甘露与流域滋养'],['火','火山熔岩、炉火锻烧与灰烬更生'],
        ['森林','原生林海、草木枯荣与林间栖息地'],['雾','晨昏浓雾、海雾弥漫与表里迷障'],
        ['丰穰','五谷结实、春耕抽穗与土地生机'],['冬','霜雪严寒、河川封冻与万物蛰伏'],
        ['干旱','烈日焦土、水脉枯竭与旱季流转'],['野兽','山林鸟兽、自然群栖与狩猎生态']
      ]
    },
    authority_human: {
      title: '权能 · 人文',
      cap: 2,
      ranked: true,
      items: [
        ['王权','城邦统治、正统授命与万民秩序'],['战争','兵戈征伐、军阵士气与胜败裁定'],
        ['律法','神前法度、善恶审断与越界惩戒'],['誓约','缔结盟誓、契约见证与违誓追索'],
        ['冥界','死者国度、亡魂安顿与冥府门户'],['死亡','寿数终结、临终引渡与逝者安息'],
        ['命运','定数纺绩、宿命分歧与因果牵引'],['智慧','学识启蒙、军略思辨与文明技艺'],
        ['神谕','天意垂示、征兆解读与未来预言'],['卢恩','神代原初卢恩文字与神秘刻写'],
        ['锻冶','金属冶炼、神造兵装与器物铸造'],['境界','内外分界、门户镇守与通行许可'],
        ['爱与美','情念牵引、欢愉渴慕与容姿威光'],['梦与睡眠','睡梦出入、安眠抚慰与幻梦启示'],
        ['狂乱','酒神迷狂、理智解离与恐惧播撒'],['医术','疫病平息、创伤疗愈与生机维系'],
        ['诗歌与音乐','琴歌韵律、史诗传唱与心神抚慰'],['祭祀','坛场仪轨、牺牲奉纳与祈愿传达'],
        ['财富','贵金属矿脉、商路流通与城邦丰足'],['航海','远洋舟楫、风向辨识与旅途庇护']
      ]
    },
    concept: {
      title: '权能 · 概念',
      cap: 2,
      ranked: true,
      items: [
        ['创生','自原初混沌或泥土中赋予形体与生机'],['终末','令器物、时代或既定秩序走向终结'],
        ['因果','先行锚定结局，再令过程顺应收束'],['界限','划分表里、生死与神人之间的不可越之线'],
        ['停滞','拒绝流变衰老，将事物封存于某一刹那'],['轮回','四季更迭、死而复生与盛衰循环'],
        ['净化','涤除污秽、诅咒与异质混入之物'],['禁忌','设下神前戒律，违逆者自受厄运反噬'],
        ['开辟','劈开混沌迷雾，确立天地与国土纹理'],['真实','剥除伪装幻象，显露事物本来面目'],
        ['隐秘','遮蔽气息与痕迹，脱离外界观测认知'],['牺牲','以自身磨损或奉纳为代价换取事象成真'],
        ['复仇','循所受侵害与怨恨对等偿还的报应'],['调和','平抑冲突与过剩魔力，使局势归于均衡'],
        ['混沌','消解既有条理，令环境退回原初高魔力态'],['虚数','干涉非实存的虚数空间与潜航路径'],
        ['记忆','将事迹与盟约铭刻于灵基或大地记录'],['遗忘','洗去痛楚、执念或过往知见，归于空白']
      ]
    },
    authority_machine: {
      title: '机神 · 真体兵装与机构',
      cap: 2,
      ranked: false,
      items: [
        ['汝乃，贯穿星辰之黄金','月之女神轨道主炮，自高空天球降下星间收束光矢'],
        ['汝乃躬耕星辰之丰饶','丰饶生产舰核心机能，驱动纳米生成与有机物超速再生'],
        ['汝乃收割星辰之血刃','厄里倪厄斯歼灭形态，倾泻压缩质量兵装实行广域粉碎'],
        ['汝乃，繁盛星辰之泪','灵子情报战攻击机机能，以高次音波广域改写认知诱发狂乱'],
        ['我，撕裂星辰之雷霆','旗舰统合核心真名解放，解除多重限制降下对界肃清雷击'],
        ['神体结界','诸神锻造的埃癸斯神钢概念装甲，展开拒斥物理与神秘干涉的防壁'],
        ['终焉的大木马','沐浴女神祝福的神钢超大型机体，可变形为巨人歼灭形态倾泻火力'],
        ['塔罗斯巨像','神代锻造炉铸就的青铜自律防卫巨像，以炽热铁躯守护指定对象'],
        ['大海啸','海神水圈统括机构（Maelstrom），封锁外海航路并操控深海高压涡流'],
        ['战神的军带','军神分身军旗转化的神造兵装，大幅增幅神性与全身灵基出力'],
        ['冥府隐匿机构','冥界系艾多斯光学与灵子双重迷彩，遮断观测并收纳损毁灵核'],
        ['克洛诺斯之冠','旧世代神王遗留的统合机构，串联复数机神权限并增幅神核出力']
      ]
    },
    phantasmal_dragon: {
      title: '龙种 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['龙之炉心','体内具备独立魔力炉心，仅凭呼吸即可自体生成庞大真以太'],
        ['魔力放出·龙息','将炉心产出的高密度魔力化作光流、烈焰或风暴喷涌而出'],
        ['龙鳞障壁','覆满高次神秘的鳞甲，非具备屠龙逸话或同格神秘的兵装难以贯穿'],
        ['恶龙现象','因盘踞受诅黄金或强欲执念后天化龙，周身缠绕侵蚀心智的财宝灾厄'],
        ['未知领域航行','向星之内海与世界表里断层深处掘进穿行的远古龙翼机能'],
        ['龙血铠化','龙血蕴含祝圣与猛毒双重神秘，赋予躯体抵御常规神秘攻击的耐性'],
        ['龙之因子分予','血脉与生体魔力可作高次仪式触媒，或向契约者赋予龙种体质'],
        ['暴风雷云随行','现身巡航之际自然扰动大气真以太，伴生暴风、豪雨或落雷'],
        ['神代魔眼','瞳孔本身即构成高阶魔术回路，仅凭视线交汇即可威压冻结猎物'],
        ['灵脉巢穴同调','栖息于深层灵脉节点时，可将整条地脉的魔力循环纳入自身呼吸'],
        ['龙核再生','只要心脏处的魔力炉心尚未粉碎，肉体创伤即可借魔力迅速愈合'],
        ['龙牙遗骸炼成','褪下的龙牙与鳞片皆宿有神代神秘，可铸为礼装或化作龙牙兵']
      ]
    },
    phantasmal_fairy: {
      title: '妖精 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['妖精眼','切换世界视界，直接看穿谎言、恶意、魔力流向与灵魂色泽'],
        ['妖精领域','上位妖精张开的心象自然庭园，结界内物理与时间流逝从属其规则'],
        ['星之吐息','承接星之内海光辉的锻冶资质，可锤炼或看护圣剑级神造兵装'],
        ['水镜渡行','借湖面、雨洼或镜面连通表里境界，实行短距或跨界转移'],
        ['迷途妖精雾','散布偏折方位感与现代观测的浓雾，令无许可闯入者原路迷返'],
        ['氏族秘术传承','承袭风、土、翅、牙、镜、雨等妖精氏族世代相传的固有术式'],
        ['翅翼磷粉','振翅撒落微光鳞粉，令接触者陷入安眠、幻梦或短暂忘却敌意'],
        ['林野隐匿','披挂草木与林风气息，将身姿与魔力反应彻底融于自然环境'],
        ['妖精幻惑','将枯叶石子短暂化作黄金器物，欺瞒凡俗五感与常识判定'],
        ['春之祝歌','以古老妖精歌谣抚平灵核磨损，催动荒芜土地重新抽枝开花'],
        ['乐园门扉通行','持有退避回星之内海门扉的通行资格，不受表侧人理界壁阻绝'],
        ['无垢灵基','不染世俗算计的纯粹灵基，天然排斥寻常死灵咒毒与精神污染']
      ]
    },
    phantasmal_elemental: {
      title: '精灵 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['星球触觉','作为盖亚意识延伸的感知末端，可依星球意志局部改写自然现象'],
        ['元素灵躯','躯体由纯粹风、水、火、土或光雾构成，寻常物理兵刃无法着力'],
        ['灵脉移动','化入大地灵脉网络潜行传导，于相连的灵脉节点间迅速现身'],
        ['真以太环境覆写','令周遭空间短暂回归神代高浓度真以太状态，压制现代魔术式'],
        ['局地天象呼唤','无需咏唱与魔术基盘，随意志唤起细雨、微风、朝雾或薄霜'],
        ['清净圣域','在栖息地张开拒绝人类文明污染与怀恶意者踏入的自然结界'],
        ['大源直接供魔','身处自然山川或月光之下时，可直接自大源汲取魔力修补灵基'],
        ['土地记忆读取','触碰古树、岩层与水脉即可感知当地残留的远古事象痕迹'],
        ['依附地不灭性','存在与所寄宿的湖泊、森林或山岳一体，地貌未毁则灵核不灭'],
        ['草木织障','唤醒林木根系与藤蔓自发交错生长，阻截追兵或封锁通路'],
        ['灵脉涤净','洗去土地淤积的死灵怨念与魔术残滓，使暴走地脉重归平稳'],
        ['水面远视','借澄澈泉水或静湖表面映照远方灵脉节点上的实时景象']
      ]
    },
    phantasmal_beast: {
      title: '幻兽 · 神兽 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['神秘外皮','毛皮或甲壳缠绕高次神秘，现代火器与低阶魔术无法造成有效创伤'],
        ['石化之魔眼','视线交汇之际强制冻结对象魔术回路，令魔力低下者自指尖起石化'],
        ['魔力咆哮','裹挟高密度魔力的震天咆哮，可震散周遭术式基盘并麻痹听觉'],
        ['气息遮断','收敛魔力波长与脚步声息潜入暗影林野，待猎物踏入死角方才暴起'],
        ['神代猛毒','宿于牙爪或血液的原初剧毒，连不死性加护与灵基亦会被逐步侵蚀'],
        ['异常再生','非针对其传承弱点的神秘正面摧毁灵核，断肢与创口皆能迅速复原'],
        ['踏空疾驱','踏风雷而在空中与水面疾驰，兼具爆发性的突进速度与机动'],
        ['野性直感','凭捕食者本能提前嗅出杀意、结界陷阱与因果锁定方向'],
        ['群兽统率','作为生态上位种威压下位魔兽与野兽，驱使其协同巡猎或警戒'],
        ['常识偏折迷彩','轻微扭曲凡人认知判断，即便掠过现代街巷亦会被视作寻常光影'],
        ['破界牙爪','利爪獠牙天然附着高密度魔力，可正面撕裂防御结界与灵体武装'],
        ['天象伴生','高位幻兽与神兽现身之时，周遭自然伴随浓雾、雷雨或地鸣征兆']
      ]
    },
    vampire_ta: {
      title: '真祖 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['空想具现化','借星球触觉权限使心象连接世界，凭意志直接改写局部自然环境'],
        ['星之支援','获盖亚抑止力后援，在对抗人类侧或死徒时将灵基出力上调至对手之上'],
        ['千年城锁链','以空想具现自虚空唤出拘束空间与神秘的千年城金锁及城郭威容'],
        ['魅惑之魔眼','虹与黄金交织的高位魔眼，直视即可施加强制暗示并夺取心神自由'],
        ['大气断层','一挥之间抽空局部空气制造真空断层，无声切裂视野内的物质与结界'],
        ['槛发','借视线锁定夺取范围内生灵热量，最大出力时化作覆盖战场的红线拘束'],
        ['原初不老躯体','与自然界融为一体的无瑕灵肉，阳光仅致倦怠贫血，不受教会洗礼净化'],
        ['血统绝对支配','对分受真祖血脉衍生的死徒谱系拥有先天的灵格威压与生杀束缚'],
        ['吸血冲动抑制','平日以大半力量自我压制吸血冲动，一旦解开枷锁则灵基出力骤增'],
        ['重力惯性脱离','摆脱物理重力与惯性束缚，于夜幕下实行近乎瞬移的高速机动'],
        ['深层植物唤醒','唤起地下植物根系与藤蔓破土暴长，瞬息粉碎地表人工建筑'],
        ['月下真以太汲取','夜间沐浴月光时与星球呼吸同步，获得近乎无尽的大源魔力补给']
      ]
    },
    vampire_daa: {
      title: '二十七祖 · 原理血戒与异界',
      cap: 2,
      ranked: false,
      items: [
        ['血戒·「城即王国」','将所在之处认定为王国领土，唤起移动城壁围困并碾碎领域内敌手'],
        ['血戒·「寒冷」','篡夺自前代祖的极寒原理血戒，借血液操使释放绝对冻气覆写战场'],
        ['血戒·「剑」','于平流层展开反射镜聚拢日光，向地表降下斩裂大地的光之断头台'],
        ['血戒·「蔷薇」','强制剥离直视者的精神囚入蔷薇魔眼，令其在无尽噩梦中追体验记忆'],
        ['血戒·「屈折」','镜面屈折系原理血戒，一对一决死时确实抹消对手，自身亦沉眠复苏'],
        ['血戒·「剩余物」','构筑守护圣典的「千年锁」大迷宫，将本体隐匿于迷宫最深渊'],
        ['恶兽之森','固有结界化作覆盖整片林海的吸血植物魔森，隔绝日照吞噬闯入活物'],
        ['不灭混沌之躯','舍弃固定形体而化作六百六十六兽泥淖集合，常规斩击难以伤及灵核'],
        ['塔塔利','培育都市传言与群体恐惧，依流言认知将恶梦灾厄短暂具现为实体'],
        ['转生宿命承继','肉体毁灭后将诅咒与记忆移转至契合后继者体内，跨越世代延续席位']
      ]
    },
    vampire_da: {
      title: '死徒 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['时间逆行诅咒','并非治愈创伤，而是以诅咒将肉体时间回卷至负伤前的状态以达成不死'],
        ['吸血恍惚同调','吸血时双方可能因感官同调而体验强烈快感与恍惚陶醉，吸血者可借此摄取生机与情报'],
        ['使魔使役','将分出的血液与暗影化作黑犬、鸦群、虫群或幻想种使魔巡猎四方'],
        ['血液礼装锻造','高密度压缩体内咒血，凝成可贯穿魔术结界的荆棘、长枪或赤红刃装'],
        ['蚀离','接触融合诅咒，摄取他人血肉与器官修补自身，甚至夺取受害者术式'],
        ['雾化与影潜','肉体散作夜雾或沉入阴影缝隙，无视门锁、铁栅等常规物理封锁'],
        ['鲜血记忆读取','自吸食的血液中剥离并阅览猎物生前封存的记忆、口令与魔术知识'],
        ['子嗣血契支配','经吸血侵蚀制造下位死徒眷属，对其生死与行动拥有绝对命令权'],
        ['灵核异位秘匿','将心脏要害移藏于体内异位或外置棺匣，规避针对胸膛的致命一击'],
        ['束缚之魔眼','视线交汇间冻结猎物神经传导与魔术回路，施以无法动弹的金缚'],
        ['夜间猎场结界','在领地四周张开隔绝声光、电子通讯与外界魔术探测的驱人结界'],
        ['异界工坊','将古堡、钟楼或地下迷宫改造为扭曲空间距离的专属死徒领土']
      ]
    },
    attendant_envoy: {
      title: '神使 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['天使概念礼装','无个人私欲、仅遵单一神意使命运转的高次自律概念礼装'],
        ['神域权能代行','身处所奉主神的神域或祭祀圈内时，获准代为行使一部分主神权能'],
        ['神言戒律宣告','代神明宣读盟约与禁令，对违约背誓者降下无法抗拒的灵基束缚'],
        ['圣别净化之光','释放涤荡死灵、恶灵与混沌残滓的纯净神气，令迷途魂魄升华'],
        ['以太光翼展开','展开魔力编织的羽翼或飞行神造礼装，不受地形阻碍制压高空'],
        ['英灵魂魄引渡','甄选战死地上勇者的灵魂，将其接引至所奉主神殿堂或神域'],
        ['圣所门扉镇守','驻守神殿与表里世界交界门户，物理与概念双重排斥未获神许者'],
        ['主神神罚请降','以自身灵基作为现世道标，短暂引导一次主神自隔界投下的威光'],
        ['千里神谕观测','共享所奉主神的俯瞰视界，远距洞察灵脉异变与战场局势走向'],
        ['神造不朽躯壳','由神代以太、神铁或圣土塑成的使者躯体，不随岁月流逝衰老劣化'],
        ['谱系感官共有','与同神系复数神使共享视觉、魔力供给与协同战术判定'],
        ['冥府通行信物','持有往返生死境界的神座信物，可自由出入生者地表与冥府门户']
      ]
    },
    attendant_demigod: {
      title: '半神 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['神性','体内流淌浓厚神灵血脉，具备高对魔力并能减轻肃正防御以外的神秘干涉'],
        ['神代英雄体魄','天生超越人类物种极限的筋力、耐久与恢复力，徒手即可抗衡魔兽'],
        ['神赐兵装解放','持有父神或母神赐予的神造武具、盾铠或战车，可承受真名解放负荷'],
        ['对幻想种武艺','专为讨伐魔兽、恶龙与巨人而锤炼成型的神代白刃与弓枪极意'],
        ['试炼加护','背负苛刻宿命或神话试炼之际，逆境突破力与因果抗性显著攀升'],
        ['魔力放出·神气','将混有神性的庞大魔力化作雷光、烈焰或暴风缠绕武器轰击'],
        ['战斗续行','即便身受濒死重创，只要灵核与头颅未毁便能凭神血执念继续挥刃'],
        ['不死性祝福','获神血或圣水祝圣的概念防护，唯留一处宿命死角不可防御'],
        ['勇猛','以昂扬战意令威压、混乱、幻惑等精神干涉无效化，并提升格斗杀伤'],
        ['神授的智慧','承蒙神明或贤者亲授，通晓军略、医术、狩猎与神代百工技艺'],
        ['心眼·真','历经无数死线试炼培育出的冷静洞察，绝境中亦能推演出唯一胜机'],
        ['圣所灵脉共鸣','踏入血缘所属神系的神殿遗址或祭祀地时，魔力回复与神性同步上扬']
      ]
    },
    attendant_construct: {
      title: '神造人间 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['变容','依战况需要自由重新分配筋力、耐久、敏捷、魔力等灵基能力参数'],
        ['天之锁','以律神之理化作对神拘束锁链，对象神性越高则越接近不可挣脱'],
        ['气息感知','与大地及大气同调融为一体，超远距捕捉魔力起伏、杀意与隐形气息'],
        ['神代粘土重构','躯体由神代粘土塑成，只要足踏大地汲取地脉魔力即可高速修复缺损'],
        ['神钢炉心','体内嵌合诸神锻造的动力炉心，不依赖呼吸亦能恒定输出高纯度魔力'],
        ['对肃正外装','表层刻有神代防御术式，拒斥常规魔术与现代物理兵器的干涉'],
        ['兵装变形展开','可将四肢、躯干或泥土直接塑形为刀剑枪戟群实行全方位射杀'],
        ['复合神性回路','体内嵌合复数神明赐予的术式与权能碎片，可依指令切换运转'],
        ['抑止力灌注适性','自身即可化作贯穿大地的光之楔，在对抗灭世威胁时引动星球抑止力后援'],
        ['自律战斗机构','即便意识遭精神干涉麻痹，躯体仍可依铭刻的神授使命精准迎击'],
        ['民之睿智','接触人类社会后可迅速理解语言人心，并将观察到的技艺化为己用'],
        ['真以太高耐受','专为神代高魔力环境铸造的器皿，可无损收纳圣杯或神核级庞大魔力']
      ]
    },
    attendant_beast: {
      title: '圣兽 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['神座随侍灵格','受特定主神神性与人间祭祀维系的圣兽灵基，位格等同上位幻兽至神兽'],
        ['祝圣外皮','周身常驻主神加护防壁，非具备神性或高阶神秘的兵刃难以伤及'],
        ['化形显现','可收敛庞大真身化作人形使者或寻常走兽姿态，免招现世人理骚动'],
        ['踏空雷蹄','搭载主君或契约者踏空疾驰，奔行之处自然伴随雷电与暴风冲撞'],
        ['圣域守护结界','盘踞神殿或灵脉要冲时，以自身为中心张开禁足或试炼结界'],
        ['真以太吐息','自口中吐出高纯度神代魔力光流，正面摧毁魔术阵地与邪灵群'],
        ['清净祓除','现身之处自然驱散疫病、瘴气与低阶死灵，令污浊水土重归澄净'],
        ['主神权能分流','危急之际可凭神座联系，短暂借用所侍主神的一缕权能余波护主'],
        ['灵脉渡行','循大地灵脉高速穿行，可携同伴跨越山海阻隔或潜入里侧边界'],
        ['善恶辨识','凭灵魂气味与波长直觉辨明来访者是否怀有欺瞒、邪念或违誓之举'],
        ['梦境传谕','潜入祭司或有缘者的梦境，代不便直降现世的主神传递启示与警告'],
        ['瑞兆生机','足迹所至草木苏生、甘泉涌现，可缓慢抚平枯竭灵脉的创伤']
      ]
    },
    attendant_priest: {
      title: '神官 / 巫女 · 固有特性',
      cap: 2,
      ranked: false,
      items: [
        ['高速神言','以神代语言在一拍之间完成大魔术级术式咏唱，无需接入现代魔术基盘'],
        ['神明凭依','以锻炼清净的肉体作为巫女凭代，短暂迎请所奉神明的分灵或神意临身'],
        ['洗礼咏唱','依托信仰基盘诵念圣言诉动灵魂，对死灵、怨念与死徒实行强制升华净化'],
        ['神脏铸体','秘藏并运用神明遗留的神体碎片触媒，直接引导出一缕神代权能使魔术成立'],
        ['天使遗骸礼装','封存天使残骸或圣遗物的秘匿礼装，解放时可执行严苛的圣别与排斥机能'],
        ['祭坛神域构筑','在灵脉节点布设礼拜祭坛，局部缓冲现代人理对神代神秘的排斥'],
        ['水镜星占','借圣水镜面、卜具或天球星象推演未来数日的吉凶分歧与神意趋向'],
        ['祈愿魔力转换','将圣所世代积蓄的信徒祈愿与供奉转化为洁净魔力，供养结界或从者'],
        ['注连封印结界','以神代绳结、圣钉或祝词构筑多重封印，镇压祟神、妖魔或咒体泄漏'],
        ['兵刃祝圣','为凡俗冷兵器或黑键赋予对死灵、对魔性的概念杀伤与破邪加护'],
        ['灵脉镇抚','以祭仪歌舞与祝词调律暴走或淤塞的地脉，平息局地灵异灾变'],
        ['镇魂引渡','安抚滞留现世的残存思念与亡魂，解开执念并将其导归冥府轮回']
      ]
    }
  };

  const PHEN2AUTH = {
    '落雷':'雷霆','雷暴':'雷霆','台风':'风暴','龙卷':'风暴',
    '风止':'天空','季风':'天空','地震':'大地','地鸣':'山岳',
    '火山':'火','山火':'火','海啸':'海洋','潮汐':'海洋',
    '洪水':'河流','涌泉':'河流','干旱':'干旱','日食':'太阳',
    '极昼':'太阳','月食':'月','极光':'光明','流星雨':'星辰',
    '极夜':'夜','浓雾':'雾','暴雪':'冬','丰收':'丰穰'
  };
  const PHEN_MAP = {
    '雷霆':['落雷','雷暴'],'我，撕裂星辰之雷霆':['落雷','雷暴'],
    '风暴':['台风','龙卷'],'天空':['风止','季风'],
    '大地':['地震'],'山岳':['地鸣'],'汝乃躬耕星辰之丰饶':['丰收'],
    '火':['火山','山火'],'海洋':['海啸','潮汐'],'大海啸':['海啸','潮汐'],
    '河流':['洪水','涌泉'],'干旱':['干旱'],
    '太阳':['日食','极昼'],'月':['月食','潮汐'],
    '光明':['极光'],'星辰':['流星雨'],'汝乃，贯穿星辰之黄金':['流星雨'],
    '夜':['极夜'],'雾':['浓雾'],'冬':['暴雪'],'丰穰':['丰收']
  };
  const AUTH_RANKS = ['C', 'B', 'A', 'A+', 'A++', 'A+++'];

  const PLOT_STAGES = ['事件前', '前期', '中期', '后期', '随机'];

  const dv = {
    bg: 'avalon-tower',
    type: '神明',
    sub: '神明',
    activePoolTab: 'authority_nature',
    fields: {
      name: '', gender: '女', era: '', look: '', persona: '',
      pantheon: '美索不达米亚', deityRank: DEITY_RANKS[0].full, divineTitle: '', deityForm: DEITY_FORMS_STD[0].full, truebody: '', divineRegalia: '',
      raceRank: '神兽级 · 纯血真龙', dragonOrigin: DRAGON_ORIGINS[0], habitat: '', manifestForm: PHANTASMAL_FORMS[0], ability: '',
      lineage: FAIRY_LINEAGES[0], clan: '', fairyState: FAIRY_STATES[0], purpose: '',
      vampTier: VAMP_TIERS_BY_SUB['真祖'][0], ancestorState: TRUE_ANCESTOR_STATES[0], successorOf: '', impulseState: VAMP_IMPULSES_BY_SUB['真祖'][0], territory: '', principle: '', special: '',
      god: '', attRank: '神使', vesselBind: ATT_VESSELS[0], precept: '', blessing: '',
      weak: '', power: '', notes: '', archivedTalents: ''
    },
    poolHand: {},
    poolSel: { subPhenomena: [] },
    poolRank: { derived: {} },
    greatAuths: [],
    attendantRoles: {},
    showArchivedBox: false,
    startLocation: '',
    plotStage: '随机'
  };

  function canPickCard(poolKey, name) {
    if (poolKey !== 'vampire_da' || name !== '子嗣血契支配') return true;
    return !/^(第四|第五)阶梯/.test(dv.fields.vampTier);
  }

  function dealSeven(poolKey) {
    const def = POOL_DEFS[poolKey];
    if (!def) return [];
    const src = def.items.filter(([name]) => canPickCard(poolKey, name));
    const hand = [];
    while (src.length && hand.length < 7) {
      hand.push(src.splice(Math.floor(Math.random() * src.length), 1)[0]);
    }
    return hand;
  }

  function getActivePoolsForCurrent() {
    if (dv.type === '神明') {
      if (dv.sub === '机神') return ['authority_machine', 'authority_nature', 'authority_human'];
      return ['authority_nature', 'authority_human', 'concept', 'phenomena'];
    }
    if (dv.type === '幻想种') {
      if (dv.sub === '龙种') return ['phantasmal_dragon'];
      if (dv.sub === '妖精') return ['phantasmal_fairy'];
      if (dv.sub === '精灵') return ['phantasmal_elemental'];
      return ['phantasmal_beast'];
    }
    if (dv.type === '吸血种') {
      if (dv.sub === '真祖') return ['vampire_ta'];
      if (dv.sub === '死徒二十七祖') return isNonVampireSeat() ? ['vampire_daa'] : ['vampire_daa', 'vampire_da'];
      return ['vampire_da'];
    }
    if (dv.sub === '半神') return ['attendant_demigod'];
    if (dv.sub === '神造人间') return ['attendant_construct'];
    if (dv.sub === '圣兽') return ['attendant_beast'];
    if (dv.sub === '神官 / 巫女') return ['attendant_priest'];
    return ['attendant_envoy'];
  }

  function ensureValidDivineState() {
    const f = dv.fields;
    if (dv.type === '神明') {
      normalizeDeityRank(f);
      const forms = getDeityFormsForSub(dv.sub);
      if (!forms.some(o => o.full === f.deityForm)) f.deityForm = forms[0].full;
    } else if (dv.type === '幻想种') {
      const rks = PHANTASMAL_RANKS[dv.sub] || [];
      if (rks.length && !rks.includes(f.raceRank)) f.raceRank = rks[0];
    } else if (dv.type === '吸血种') {
      const vts = VAMP_TIERS_BY_SUB[dv.sub];
      if (!vts.includes(f.vampTier)) f.vampTier = vts[0];
      const imps = activeImpulses();
      if (!imps.includes(f.impulseState)) f.impulseState = imps[0] || '';
    } else if (dv.type === '神明眷属') {
      f.attRank = dv.attendantRoles[dv.sub] ?? dv.sub;
    }
    const pools = getActivePoolsForCurrent();
    if (!pools.includes(dv.activePoolTab)) dv.activePoolTab = pools[0];
    pools.forEach(pk => {
      if (!dv.poolSel[pk]) dv.poolSel[pk] = [];
      if (!dv.poolRank[pk]) dv.poolRank[pk] = {};
      if (!dv.poolHand[pk]?.length || dv.poolHand[pk].some(([n]) => !canPickCard(pk, n))) dv.poolHand[pk] = dealSeven(pk);
      dv.poolSel[pk] = dv.poolSel[pk].filter(n => canPickCard(pk, n));
    });
    if (dv.type === '神明') {
      const valid = new Set(availablePhenomena());
      dv.poolSel.subPhenomena = dv.poolSel.subPhenomena.filter(p => valid.has(p));
    }
  }

  function availablePhenomena() {
    const chosen = getActivePoolsForCurrent().filter(k => k.startsWith('authority_')).flatMap(k => dv.poolSel[k] || []);
    return [...new Set(chosen.flatMap(a => PHEN_MAP[a] || []))];
  }

  function lookupCardDesc(poolKey, name) {
    const found = (POOL_DEFS[poolKey]?.items || []).find(it => it[0] === name);
    return found ? found[1] : '手动指定词条';
  }

  function buildDivineRecordText() {
    const f = dv.fields;
    const typeLabel = (dv.type === '神明' && dv.sub === '神明') ? '神明' : `${dv.type} · ${dv.sub}`;
    const L = [
      '【里侧登录】',
      `类型：${typeLabel}`
    ];
    const w = getWorldSummary();
    if (w && w !== '未选择') L.push(`世界线：${w}`);
    if (dv.startLocation.trim()) L.push(`开局位置：${dv.startLocation.trim()}`);
    L.push(`剧情阶段：${dv.plotStage || '随机'}`);

    if (f.name) L.push(`姓名 / 神名：${f.name}`);
    if (f.gender) L.push(`性别：${f.gender}`);
    if (f.era) L.push(`所属地域 / 时代：${f.era}`);
    if (f.look) L.push(`外貌：${f.look}`);
    if (f.persona) L.push(`性格：${f.persona}`);

    if (dv.type === '神明') {
      if (f.pantheon) L.push(`所属神系：${f.pantheon}`);
      if (f.deityRank) L.push(`神格位阶：${f.deityRank}`);
      if (f.divineTitle?.trim()) L.push(`神系身份 / 特殊性质：${f.divineTitle.trim()}`);
      if (f.legacyGreatQuota) L.push('旧档大神额度：每两篇章 1 项，已用状态沿用');
      if (f.deityForm) L.push(`现界形态：${f.deityForm}`);
      if (dv.sub === '机神' && f.truebody) L.push(`真体特性 / 功能：${f.truebody}`);
      if (dv.sub !== '机神' && f.divineRegalia) L.push(`神职司掌 / 神造礼装：${f.divineRegalia}`);
    } else if (dv.type === '幻想种') {
      if (f.raceRank) L.push(`格位：${f.raceRank}`);
      if (dv.sub === '妖精') {
        if (f.lineage) L.push(`出身：${f.lineage}`);
        if (f.clan) L.push(`所属氏族：${f.clan}`);
        if (f.fairyState) L.push(`现状：${f.fairyState}`);
        if (f.purpose) L.push(`目的：${f.purpose}`);
      } else {
        if (dv.sub === '龙种' && f.dragonOrigin) L.push(`龙种成因：${f.dragonOrigin}`);
        if (f.habitat) L.push(`栖息灵域：${f.habitat}`);
        if (f.manifestForm) L.push(`现世姿态：${f.manifestForm}`);
        if (f.ability) L.push(`种族固有能力：${f.ability}`);
      }
    } else if (dv.type === '吸血种') {
      if (dv.sub === '真祖') L.push(`真祖身份：${f.vampTier}`, `真祖状态：${f.ancestorState}`);
      else if (dv.sub === '死徒二十七祖') L.push(`二十七祖席位：${f.vampTier}`);
      else L.push(`死徒阶梯：${f.vampTier}`);
      if (!isNonVampireSeat() && f.impulseState) L.push(`吸血冲动状态：${f.impulseState}`);
      if (f.territory) L.push(`潜伏领地 / 谱系：${f.territory}`);
      if (dv.sub === '死徒二十七祖' && f.principle) L.push(`原理血戒 / 固有结界：${f.principle}`);
      if (dv.sub === '死徒' && f.vampTier.startsWith('第八阶梯') && f.successorOf) L.push(`拟继承对象（尚未继承）：${f.successorOf}`);
      if (f.special) L.push(`异能与魔眼：${f.special}`);
    } else if (dv.type === '神明眷属') {
      if (f.god) L.push(`侍奉神明：${f.god}`);
      if (f.attRank) L.push(`眷属职司：${f.attRank}`);
      if (f.vesselBind) L.push(`受肉载体形态：${f.vesselBind}`);
      if (f.precept) L.push(`神前戒律：${f.precept}`);
      if (f.blessing) L.push(`恩赐 / 分授权能：${f.blessing}`);
    }

    for (const pk of getActivePoolsForCurrent()) {
      const sel = dv.poolSel[pk] || [];
      if (!sel.length) continue;
      if (pk === 'phenomena') {
        const ph = sel[0];
        const au = PHEN2AUTH[ph];
        const rk = dv.poolRank.derived[au] || '';
        L.push(`本源现象（化身）：${ph}｜可自由行使、不耗额度`);
        if (au && !(dv.poolSel.authority_nature || []).includes(au)) {
          L.push(`衍生自然权能：${au}${rk ? '（' + rk + '）' : ''}`);
        }
      } else if (POOL_DEFS[pk].ranked) {
        L.push(`${POOL_DEFS[pk].title}：` + sel.map(nm => {
          const rk = dv.poolRank[pk]?.[nm];
          return rk ? `${nm}（${rk}）` : nm;
        }).join('、'));
      } else {
        L.push(`${POOL_DEFS[pk].title}：` + sel.map(nm => `${nm}（${lookupCardDesc(pk, nm)}）`).join('；'));
      }
    }
    if (dv.type === '神明' && dv.poolSel.subPhenomena.length) {
      L.push(`现象：${dv.poolSel.subPhenomena.join('、')}`);
    }

    if (f.weak) L.push(`退治条件与制约：${f.weak}`);
    if (f.power) L.push(`特性 / 池外补充：${f.power}`);

    const validGA = dv.type === '神明' ? dv.greatAuths.filter(g => g.name.trim()) : [];
    if (validGA.length) {
      L.push('大权能（自定义）：', `行使限制：${greatAuthorityNote()}`);
      validGA.forEach(g => {
        const condition = f.deityRank === '正神' ? '｜特殊触发条件：' + (g.trigger?.trim() || '未指定，仅登记不可发动') : '';
        L.push(`- 名称：${g.name.trim()}${condition}${g.effect.trim() ? '｜效果：' + g.effect.trim() : ''}${g.note.trim() ? '｜补充：' + g.note.trim() : ''}`);
      });
    }
    if (f.notes) L.push(`补充说明：${f.notes}`);

    const tal = getTalentSummary();
    const arch = f.archivedTalents.trim();
    if (tal.count > 0 || arch) {
      L.push('-------------------------------------------------', '天赋 / 能力：');
      if (arch) {
        arch.split(/\r?\n/).map(s => s.trim()).filter(Boolean).forEach(line => {
          L.push(line.startsWith('-') ? line : `- ${line}`);
        });
      }
      tal.picked.forEach(x => {
        L.push(`- 【${x.step}${x.rating ? ' · ' + x.rating : ''}】${x.name}`);
        if (x.summary) L.push('  ' + x.summary);
      });
      if (tal.custom) L.push(`- 【自定义】${tal.custom}`);
    }

    const full = window.akashaRegistration ? window.akashaRegistration(L.join('\n')) : L.join('\n');
    const oldPick = document.getElementById('a3-pick');
    if (oldPick) oldPick.textContent = full;
    return full;
  }

  function closeAct3() {
    const voice = document.getElementById('act2-voice');
    if (voice) { try { voice.pause(); voice.currentTime = 0; } catch {} }
    if (window.stopShindaiBGM) { try { window.stopShindaiBGM(); } catch {} }
    const oldBack = document.getElementById('a3-back');
    if (oldBack) oldBack.click();
    document.body.classList.remove('act3', 'act2', 'in-genesis');
    syncPreviewDock();
  }

  function mountDivineStudio() {
    const root = document.getElementById('act3');
    if (!root || root.classList.contains('cd-hidden-ready')) return;

    Object.keys(POOL_DEFS).forEach(k => { dv.poolHand[k] = dealSeven(k); });
    ensureValidDivineState();

    const shell = document.createElement('div');
    shell.className = 'av-pavilion';
    shell.innerHTML = `
      <header class="av-sky-head">
        <div class="av-sky-bar">
          <button type="button" class="av-leave-pill" data-dv-exit>← 返回表侧</button>
        </div>
        <div class="av-sky-kicker">REVERSE SIDE OF THE WORLD · INNER SEA OF THE PLANET</div>
        <h2 class="av-sky-title">里侧登录</h2>
        <div class="av-sky-ornament">✦</div>
        <p class="av-sky-whisper">「那么——客人。在踏进这座花园之前，我想先知道一件事：您是哪一种存在？」</p>
      </header>

      <!-- Module 1: Basic OC Profile FIRST (Matches outer forms' opening module!) -->
      <section class="cd-folio">
        <div class="cd-folio-head">
          <h4 class="cd-folio-title">基本资料</h4>
        </div>
        <div class="cd-folio-body">
          <div class="cd-field-grid cols-3">
            <div class="cd-field">
              <label class="cd-field-label">真名 / 神名</label>
              <input data-dv-static="name" placeholder="神代或里侧记述中的真名">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">性别</label>
              <input data-dv-static="gender" value="女" placeholder="女 / 男 / 无性 / 随灵基变化 / 未指定">
              <div class="cd-micro-chips">
                ${['女','男','无性','随灵基变化','未指定'].map(g => `<button type="button" class="cd-chip" data-dv-gender="${g}">${g}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field">
              <label class="cd-field-label">所属地域 / 时代</label>
              <input data-dv-static="era" placeholder="角色所属出身地域与时代，如：神代苏美尔 / 妖精历不列颠 / 千年城">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">开局位置（选填）</label>
              <input type="text" data-dv-loc placeholder="开局物理所在地，留空自动落点；如：乌鲁克南门 / 爱琴海港 / 冬木新都">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">外貌特征</label>
              <input data-dv-static="look" placeholder="现界时的容貌、瞳色或装束特征">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">性格与行动原理</label>
              <input data-dv-static="persona" placeholder="言行举止、善恶尺度或无法妥协的原则">
            </div>
          </div>
          <div class="cd-field" style="margin-top:12px;">
            <label class="cd-field-label">剧情阶段（主线时间节点）</label>
            <div class="cd-micro-chips">
              ${PLOT_STAGES.map(st => `<button type="button" class="cd-chip${st === dv.plotStage ? ' is-on' : ''}" data-dv-stage="${st}">${st}</button>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- Module 2: Asymmetric Split Workbench (Left Vertical Accordion Tree + Right Spec Folio) -->
      <div class="av-workbench-split">
        <section class="cd-folio">
          <div class="cd-folio-head">
            <h4 class="cd-folio-title">存在系谱</h4>
          </div>
          <div class="cd-folio-body">
            <div class="av-tree-list" data-dv-tree></div>
          </div>
        </section>

        <section class="cd-folio">
          <div class="cd-folio-head">
            <h4 class="cd-folio-title" data-dv-spec-title>系谱规格 · 神明</h4>
          </div>
          <div class="cd-folio-body" data-dv-spec-body></div>
        </section>
      </div>

      <!-- Module 3: 7-Card Candidate Pool + 4-Step Talent Sync -->
      <section class="cd-folio">
        <div class="cd-folio-head">
          <h4 class="cd-folio-title">权能与固有特性</h4>
          <button type="button" class="cd-head-action" data-dv-redraw-top>↻ 重取 7 项</button>
        </div>
        <div class="cd-folio-body" data-dv-gacha-body></div>
      </section>

      <!-- Module 4: Restrictions, Weaknesses & Extensions -->
      <section class="cd-folio">
        <div class="cd-folio-head">
          <h4 class="cd-folio-title">退治条件与补充设定</h4>
        </div>
        <div class="cd-folio-body" data-dv-extra-body></div>
      </section>

      <!-- Module 5: Registration Preview (Cohesive with outer #preview-all & #lb-gate) -->
      <section class="cd-folio">
        <div class="cd-folio-head">
          <h4 class="cd-folio-title">登记预览</h4>
        </div>
        <div class="cd-folio-body">
          <div class="cd-linked-strip" style="margin:0 0 12px;">
            <span class="cd-link-pill" style="background:rgba(255,255,255,0.68);border-color:rgba(136,162,196,0.42);color:var(--av-ink)!important;">
              <span>已关联世界线：</span><strong data-dv-world style="color:var(--av-a1);">未选择</strong>
            </span>
            <button type="button" class="cd-link-pill" data-dv-go-talent style="cursor:pointer;background:rgba(255,255,255,0.68);border-color:rgba(136,162,196,0.42);color:var(--av-ink)!important;">
              <span>四步天赋抽卡：</span><strong data-dv-talent style="color:var(--av-a1);">未抽卡</strong>
            </button>
          </div>

          <div class="av-epilogue-scroll" style="margin-bottom:14px;">
            <pre class="cd-contract-pre" data-dv-pre></pre>
          </div>

          <div class="cd-cta-row">
            <button type="button" class="av-btn" data-dv-exit>返回表侧</button>
            <button type="button" class="av-btn is-primary" data-dv-copy>复制登录记录</button>
          </div>
        </div>
      </section>
    `;

    root.appendChild(shell);
    root.classList.add('cd-hidden-ready');
    root.dataset.avBg = 'avalon-tower';

    shell.querySelectorAll('[data-dv-exit]').forEach(b => b.addEventListener('click', closeAct3));
    shell.querySelectorAll('[data-dv-static]').forEach(inp => {
      inp.addEventListener('input', () => {
        dv.fields[inp.dataset.dvStatic] = inp.value;
        syncDivineLive();
      });
    });
    shell.querySelectorAll('[data-dv-gender]').forEach(chip => {
      chip.addEventListener('click', () => {
        dv.fields.gender = chip.dataset.dvGender;
        const inp = shell.querySelector('[data-dv-static="gender"]');
        if (inp) inp.value = dv.fields.gender;
        syncDivineLive();
      });
    });
    shell.querySelector('[data-dv-redraw-top]').addEventListener('click', () => {
      dv.poolHand[dv.activePoolTab] = dealSeven(dv.activePoolTab);
      renderDivineDynamic();
    });
    shell.querySelector('[data-dv-go-talent]').addEventListener('click', () => {
      closeAct3();
      location.hash = '#roll';
    });
    shell.querySelector('[data-dv-loc]').addEventListener('input', e => {
      dv.startLocation = e.target.value;
      syncDivineLive();
    });
    shell.querySelectorAll('[data-dv-stage]').forEach(chip => {
      chip.addEventListener('click', () => {
        dv.plotStage = chip.dataset.dvStage;
        syncDivineLive();
      });
    });
    const copyBtn = shell.querySelector('[data-dv-copy]');
    copyBtn.addEventListener('click', () => {
      copyWithBtnFeedback(buildDivineRecordText(), copyBtn, '复制登录记录');
    });

    renderDivineDynamic();
  }

  function renderDivineDynamic() {
    const shell = document.querySelector('#act3 .av-pavilion');
    if (!shell) return;
    ensureValidDivineState();
    const f = dv.fields;

    /* 1. Left Column: Vertical Expandable Lineage Tree */
    const treeWrap = shell.querySelector('[data-dv-tree]');
    treeWrap.innerHTML = DIVINE_TYPES.map(t => {
      const open = dv.type === t.id;
      return `
        <div class="av-tree-group${open ? ' is-on' : ''}">
          <button type="button" class="av-tree-head" data-pick-type="${t.id}">
            <span class="av-tree-icon">${t.svg}</span>
            <span class="av-tree-meta">
              <strong>${t.id}</strong>
              <span>${t.desc}</span>
            </span>
          </button>
          ${open ? `
            <div class="av-tree-body">
              <div class="av-tree-subs">
                ${t.subs.map(s => `<button type="button" class="cd-chip${dv.sub === s ? ' is-on' : ''}" data-pick-sub="${s}">${s}</button>`).join('')}
              </div>
              <p class="av-tree-gloss">${escHtml(SUB_GLOSS[dv.sub] || '')}</p>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    treeWrap.querySelectorAll('[data-pick-type]').forEach(b => {
      b.addEventListener('click', () => {
        if (dv.type === b.dataset.pickType) return;
        dv.type = b.dataset.pickType;
        const meta = DIVINE_TYPES.find(x => x.id === dv.type);
        dv.sub = meta.subs[0];
        dv.activePoolTab = getActivePoolsForCurrent()[0];
        renderDivineDynamic();
      });
    });
    treeWrap.querySelectorAll('[data-pick-sub]').forEach(b => {
      b.addEventListener('click', () => {
        dv.sub = b.dataset.pickSub;
        dv.activePoolTab = getActivePoolsForCurrent()[0];
        renderDivineDynamic();
      });
    });

    /* 2. Right Column: Lineage-Specific Spec Folio (Step-Tracks + Branch Fields) */
    shell.querySelector('[data-dv-spec-title]').textContent = (dv.type === '神明' && dv.sub === '神明')
      ? '系谱规格 · 神明'
      : `系谱规格 · ${dv.type}（${dv.sub}）`;
    const specBody = shell.querySelector('[data-dv-spec-body]');

    if (dv.type === '神明') {
      const deityForms = getDeityFormsForSub(dv.sub);
      const curFormMeta = deityForms.find(o => o.full === f.deityForm) || deityForms[0];
      const curRankMeta = DEITY_RANKS.find(o => o.full === f.deityRank) || DEITY_RANKS[0];
      specBody.innerHTML = `
        <div class="cd-field-grid">
          <div class="cd-field span-full">
            <label class="cd-field-label">所属神系与信仰圣所</label>
            <input data-dv-f="pantheon" value="${escAttr(f.pantheon)}" placeholder="如：美索不达米亚乌鲁克 / 奥林波斯 / 北欧 / 凯尔特">
            <div class="cd-micro-chips">
              ${['美索不达米亚','奥林波斯','北欧','凯尔特','高天原','印度神话','中南美'].map(p => `<button type="button" class="cd-chip${f.pantheon === p ? ' is-on' : ''}" data-set-f="pantheon" data-v="${p}">${p}</button>`).join('')}
            </div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">神格位阶</label>
            <div class="av-step-track">
              ${DEITY_RANKS.map(o => `<button type="button" class="av-step-btn${f.deityRank === o.full ? ' is-on' : ''}" data-set-f="deityRank" data-v="${escAttr(o.full)}">${o.short}</button>`).join('')}
            </div>
            <div class="av-spec-note">${escHtml(curRankMeta.note)}</div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label" for="av-divine-title">神系身份 / 特殊性质（选填）</label>
            <input id="av-divine-title" data-dv-f="divineTitle" value="${escAttr(f.divineTitle || '')}" placeholder="如：神王、创世神、地母神、原初神、城邦守护神，可并列">
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">灵基干涉形态（载体降档规则）</label>
            <div class="av-step-track">
              ${deityForms.map(o => `<button type="button" class="av-step-btn${f.deityForm === o.full ? ' is-on' : ''}" data-set-f="deityForm" data-v="${escAttr(o.full)}">${o.short}</button>`).join('')}
            </div>
            <div class="av-spec-note">${escHtml(curFormMeta.note)}</div>
          </div>
          ${dv.sub === '机神' ? `
            <div class="cd-field span-full av-grow-field">
              <label class="cd-field-label">机神真体机能与运转限制</label>
              <textarea rows="2" data-dv-f="truebody" placeholder="机神真体的固有武装、观测术式与能源制约">${escHtml(f.truebody)}</textarea>
            </div>
          ` : `
            <div class="cd-field span-full av-grow-field">
              <label class="cd-field-label">神职司掌与神造礼装（选填）</label>
              <textarea rows="2" data-dv-f="divineRegalia" placeholder="如：天之锁、主神权杖、日轮战车，或所掌神域的教义戒律与显现征兆">${escHtml(f.divineRegalia)}</textarea>
            </div>
          `}
        </div>
      `;
    } else if (dv.type === '幻想种') {
      const rks = PHANTASMAL_RANKS[dv.sub] || [];
      specBody.innerHTML = `
        <div class="cd-field-grid">
          <div class="cd-field span-full">
            <label class="cd-field-label">幻想种生态阶位</label>
            <div class="av-step-track">
              ${rks.map(r => `<button type="button" class="av-step-btn${f.raceRank === r ? ' is-on' : ''}" data-set-f="raceRank" data-v="${r}">${r}</button>`).join('')}
            </div>
          </div>
          ${dv.sub === '妖精' ? `
            <div class="cd-field span-full">
              <label class="cd-field-label">妖精出身谱系</label>
              <div class="cd-micro-chips">
                ${FAIRY_LINEAGES.map(r => `<button type="button" class="cd-chip${f.lineage === r ? ' is-on' : ''}" data-set-f="lineage" data-v="${r}">${r}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field">
              <label class="cd-field-label">所属氏族</label>
              <input data-dv-f="clan" value="${escAttr(f.clan)}" placeholder="如：风之氏族 / 镜之氏族 / 牙之氏族">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">灵基现状</label>
              <div class="cd-micro-chips">
                ${FAIRY_STATES.map(r => `<button type="button" class="cd-chip${f.fairyState === r ? ' is-on' : ''}" data-set-f="fairyState" data-v="${r}">${r}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field span-full av-grow-field">
              <label class="cd-field-label">存在目的 / 使命</label>
              <textarea rows="2" data-dv-f="purpose" placeholder="支撑妖精存续的「目的」，或乐园妖精自星之内海背负的使命">${escHtml(f.purpose)}</textarea>
            </div>
          ` : `
            ${dv.sub === '龙种' ? `
              <div class="cd-field span-full">
                <label class="cd-field-label">龙种成因与血统性质</label>
                <div class="cd-micro-chips">
                  ${DRAGON_ORIGINS.map(o => `<button type="button" class="cd-chip${f.dragonOrigin === o ? ' is-on' : ''}" data-set-f="dragonOrigin" data-v="${o}">${o}</button>`).join('')}
                </div>
              </div>
            ` : ''}
            <div class="cd-field span-full">
              <label class="cd-field-label">栖息灵域与传承地</label>
              <input data-dv-f="habitat" value="${escAttr(f.habitat)}" placeholder="如：星之内海深层 / 阿尔比昂灵脉 / 彷徨海周边">
              <div class="cd-micro-chips">
                ${['星之内海','不列颠灵脉','彷徨海','神代灵峰','深渊魔森'].map(h => `<button type="button" class="cd-chip${f.habitat === h ? ' is-on' : ''}" data-set-f="habitat" data-v="${h}">${h}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field span-full">
              <label class="cd-field-label">现世干涉姿态</label>
              <div class="av-step-track">
                ${PHANTASMAL_FORMS.map(m => `<button type="button" class="av-step-btn${f.manifestForm === m ? ' is-on' : ''}" data-set-f="manifestForm" data-v="${m}">${m}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field span-full av-grow-field">
              <label class="cd-field-label">种族固有能力与生态特征</label>
              <textarea rows="2" data-dv-f="ability" placeholder="如魔力炉心、真以太吐息、自然触觉同调或神代魔眼，及相应负荷">${escHtml(f.ability)}</textarea>
            </div>
          `}
        </div>
      `;
    } else if (dv.type === '吸血种') {
      const vTiers = VAMP_TIERS_BY_SUB[dv.sub];
      const vImps = activeImpulses();
      const impNote = VAMP_IMPULSE_NOTES[dv.sub] + VAMP_ECSTASY;
      const tierLabel = dv.sub === '真祖' ? '真祖身份' : (dv.sub === '死徒二十七祖' ? '二十七祖席位性质' : '死徒阶梯（第四至第八阶）');
      const impLabel = dv.sub === '真祖' ? '吸血冲动状态' : '吸血冲动与摄血状态';
      const canHoldPrinciple = dv.sub === '死徒二十七祖';
      const isCandidate = dv.sub === '死徒' && f.vampTier.startsWith('第八阶梯');
      specBody.innerHTML = `
        <div class="cd-field-grid">
          <div class="cd-field span-full">
            <label class="cd-field-label">${tierLabel}</label>
            <div class="av-step-track">
              ${vTiers.map(r => `<button type="button" class="av-step-btn${f.vampTier === r ? ' is-on' : ''}" data-set-f="vampTier" data-v="${r}">${r}</button>`).join('')}
            </div>
          </div>
          ${dv.sub === '真祖' ? `
          <div class="cd-field span-full">
            <label class="cd-field-label">真祖状态</label>
            <div class="av-step-track">
              ${TRUE_ANCESTOR_STATES.map(r => `<button type="button" class="av-step-btn${f.ancestorState === r ? ' is-on' : ''}" data-set-f="ancestorState" data-v="${r}">${r}</button>`).join('')}
            </div>
          </div>` : ''}
          ${vImps.length ? `
          <div class="cd-field span-full">
            <label class="cd-field-label">${impLabel}</label>
            <div class="av-step-track">
              ${vImps.map(r => `<button type="button" class="av-step-btn${f.impulseState === r ? ' is-on' : ''}" data-set-f="impulseState" data-v="${r}">${r}</button>`).join('')}
            </div>
            <div class="av-spec-note">${escHtml(impNote)}</div>
          </div>` : ''}
          <div class="cd-field span-full">
            <label class="cd-field-label">潜伏领地与派阀谱系</label>
            <input data-dv-f="territory" value="${escAttr(f.territory)}" placeholder="如：千年城布伦史塔德 / 魔术都市异界工坊 / 极东隐匿领地">
            <div class="cd-micro-chips">
              ${['千年城正统','二十七祖派阀','魔术都市潜伏','圣堂追猎目标','孤高徘徊者'].map(t => `<button type="button" class="cd-chip${f.territory === t ? ' is-on' : ''}" data-set-f="territory" data-v="${t}">${t}</button>`).join('')}
            </div>
          </div>
          ${isCandidate ? `
            <div class="cd-field span-full">
              <label class="cd-field-label">拟继承对象（选填）</label>
              <input data-dv-f="successorOf" value="${escAttr(f.successorOf)}" placeholder="认可你的祖或拟继承的原理">
              <div class="av-spec-note">后继者尚未继承原理血戒。若已正式继承，请选择「死徒二十七祖」。</div>
            </div>
          ` : ''}
          ${canHoldPrinciple ? `
            <div class="cd-field span-full">
              <label class="cd-field-label">原理血戒 / 固有结界</label>
              <input data-dv-f="principle" value="${escAttr(f.principle)}" placeholder="血戒刻写的世界表层改窜原理，或固有结界的心象构造">
            </div>
          ` : ''}
          <div class="cd-field span-full av-grow-field">
            <label class="cd-field-label">异能、魔眼与使魔（选填）</label>
            <textarea rows="2" data-dv-f="special" placeholder="如空想具现化、黄金/束缚之魔眼、使魔使役或时间逆行诅咒细节">${escHtml(f.special)}</textarea>
          </div>
        </div>
      `;
    } else {
      specBody.innerHTML = `
        <div class="cd-field-grid">
          <div class="cd-field">
            <label class="cd-field-label">侍奉主神或神系</label>
            <input data-dv-f="god" value="${escAttr(f.god)}" placeholder="所属的主神名号或圣堂祭坛">
          </div>
          <div class="cd-field">
            <label class="cd-field-label">眷属职司</label>
            <input data-dv-f="attRank" value="${escAttr(f.attRank)}" placeholder="如：女武神 / 神域守护兽 / 祭坛斋女">
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">受肉载体与契约形态</label>
            <div class="av-step-track">
              ${ATT_VESSELS.map(v => `<button type="button" class="av-step-btn${f.vesselBind === v ? ' is-on' : ''}" data-set-f="vesselBind" data-v="${v}">${v}</button>`).join('')}
            </div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">神前戒律与行动准则</label>
            <input data-dv-f="precept" value="${escAttr(f.precept)}" placeholder="如：唯镇守圣所门扉、传达神谕不可妄言、违背神意则加护剥夺">
          </div>
          <div class="cd-field span-full av-grow-field">
            <label class="cd-field-label">分授权能与神意加护</label>
            <textarea rows="2" data-dv-f="blessing" placeholder="自所奉主神处领受的加护、神造礼装或分授权能细节">${escHtml(f.blessing)}</textarea>
          </div>
        </div>
      `;
    }

    /* 3. Module 3: 7-Card Tarot Gacha Pool */
    const pools = getActivePoolsForCurrent();
    const curPoolKey = dv.activePoolTab;
    const curDef = POOL_DEFS[curPoolKey];
    const hand = dv.poolHand[curPoolKey] || [];
    const curSel = dv.poolSel[curPoolKey] || [];
    const talInfo = getTalentSummary();

    let lockedSummaryRows = '';
    for (const pk of pools) {
      const selArr = dv.poolSel[pk] || [];
      if (!selArr.length) continue;
      const pDef = POOL_DEFS[pk];
      if (pk === 'phenomena') {
        const ph = selArr[0];
        const au = PHEN2AUTH[ph] || '';
        const curRk = dv.poolRank.derived[au] || '';
        lockedSummaryRows += `
          <div class="av-rank-seals" style="border-top:0;padding-top:0;">
            <span>本源现象：<b>${escHtml(ph)}</b></span>
            ${au ? `<span style="margin-left:8px;">对应自然权能 · <b>${escHtml(au)}</b>：</span>${AUTH_RANKS.map(rk => `<button type="button" class="av-tag${curRk === rk ? ' is-on' : ''}" data-rank-derived="${au}" data-rk="${rk}">${rk}</button>`).join('')}` : ''}
            <button type="button" class="av-tag" data-remove-sel="${pk}" data-item="${escAttr(ph)}">×</button>
          </div>
        `;
      } else if (pDef.ranked) {
        lockedSummaryRows += `
          <div class="av-rank-seals" style="border-top:0;padding-top:0;">
            <span>${pDef.title}：</span>
            ${selArr.map(nm => {
              const curRk = dv.poolRank[pk]?.[nm] || '';
              return `<span style="display:inline-flex;align-items:center;gap:4px;margin-right:8px;"><b>${escHtml(nm)}</b>${AUTH_RANKS.map(rk => `<button type="button" class="av-tag${curRk === rk ? ' is-on' : ''}" data-rank-pool="${pk}" data-nm="${escAttr(nm)}" data-rk="${rk}">${rk}</button>`).join('')}<button type="button" class="av-tag" data-remove-sel="${pk}" data-item="${escAttr(nm)}">×</button></span>`;
            }).join('')}
          </div>
        `;
      } else {
        lockedSummaryRows += `
          <div class="av-rank-seals" style="border-top:0;padding-top:0;">
            <span>${escHtml(pDef.title)}：</span>
            ${selArr.map(nm => `<span style="display:inline-flex;align-items:center;gap:4px;margin-right:6px;"><b>${escHtml(nm)}</b><button type="button" class="av-tag" data-remove-sel="${pk}" data-item="${escAttr(nm)}">×</button></span>`).join('')}
          </div>
        `;
      }
    }

    if (dv.type === '神明') {
      const availPhen = availablePhenomena();
      if (availPhen.length) {
        lockedSummaryRows += `
          <div class="av-rank-seals">
            <span>关联自然现象（可选）：</span>
            ${availPhen.map(p => `<button type="button" class="av-tag${dv.poolSel.subPhenomena.includes(p) ? ' is-on' : ''}" data-phen-sub="${escAttr(p)}">${escHtml(p)}</button>`).join('')}
          </div>
        `;
      }
    }

    const gachaBody = shell.querySelector('[data-dv-gacha-body]');
    gachaBody.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <div class="av-pool-tabs">
          ${pools.map(pk => {
            const pd = POOL_DEFS[pk];
            const cnt = (dv.poolSel[pk] || []).length;
            return `<button type="button" class="av-pool-tab${pk === curPoolKey ? ' is-on' : ''}" data-switch-pool="${pk}">${pd.title}（${cnt}/${pd.cap}）</button>`;
          }).join('')}
        </div>
        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;">
          <button type="button" class="av-tag" data-jump-roll>✦ 前往四步天赋抽卡（${talInfo.pill}）</button>
          <button type="button" class="av-tag" data-clear-pool="${curPoolKey}">清空本池</button>
        </div>
      </div>

      <div class="av-tarot-row" style="margin-bottom:14px;">
        ${hand.map(([nm, desc], i) => {
          const on = curSel.includes(nm);
          return `
            <button type="button" class="av-tarot-card${on ? ' is-on' : ''}" data-pick-card="${curPoolKey}" data-item="${escAttr(nm)}">
              <span class="av-tarot-idx">${ROMAN_7[i] || (i + 1)}</span>
              <div class="av-tarot-main">
                <strong>${escHtml(nm)}</strong>
                <small>${escHtml(desc)}</small>
              </div>
              <span class="av-tarot-foot">${on ? '✦ 已选定' : `7 选 ${curDef.cap}`}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="av-locked-tray">
        ${lockedSummaryRows || `<div style="font-size:12px;color:var(--av-muted);">点选上方 7 项候补词条即可记入灵基（本栏上限 ${curDef.cap} 项；重取不会清空已选词条）。</div>`}
        <div class="av-custom-draw-row">
          <div class="av-custom-draw-inline">
            <input class="av-ink-input" data-custom-card-in placeholder="自定义词条：输入后直接记入当前分类" style="font-size:12.5px!important;padding:3px 2px 4px!important;">
            <button type="button" class="av-tag" data-custom-card-add="${curPoolKey}">+ 加入已选</button>
          </div>
          <small style="font-size:11px;color:var(--av-muted);">选定词条将自动写入下方登录预览</small>
        </div>
      </div>
    `;

    /* 4. Module 4: Restrictions, Weaknesses & Optional Extensions */
    const gaListHtml = (dv.type === '神明' ? dv.greatAuths : []).map((ga, idx) => `
      <div class="av-ga-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12px;font-weight:700;color:var(--av-ink);">
          <span>大权能 ${idx + 1}（${greatAuthorityNote()}）</span>
          <button type="button" class="av-tag" data-del-ga="${idx}">移除</button>
        </div>
        <div class="cd-field-grid">
          <div class="cd-field"><label class="cd-field-label">概念名称</label><input data-ga-idx="${idx}" data-ga-k="name" value="${escAttr(ga.name)}" placeholder="如：国土创造 / 冥界开辟"></div>
          <div class="cd-field"><label class="cd-field-label">事象改写效果</label><input data-ga-idx="${idx}" data-ga-k="effect" value="${escAttr(ga.effect)}" placeholder="创生、消灭或改写何种世界规则"></div>
          ${f.deityRank === '正神' ? `<div class="cd-field span-full"><label class="cd-field-label" for="av-trigger-${idx}">特殊触发条件</label><input id="av-trigger-${idx}" data-ga-idx="${idx}" data-ga-k="trigger" value="${escAttr(ga.trigger || '')}" placeholder="例如：仅当守护的城邦濒临覆灭，且全城共同祈愿"><div class="av-spec-note">本项没有常规额度。留空只作登记，触发条件、载体与代价分别核验。</div></div>` : ''}
          <div class="cd-field span-full"><label class="cd-field-label">行使条件与代价</label><input data-ga-idx="${idx}" data-ga-k="note" value="${escAttr(ga.note)}" placeholder="灵基负荷、真以太消耗或神域限制"></div>
        </div>
      </div>
    `).join('');

    const extraBody = shell.querySelector('[data-dv-extra-body]');
    extraBody.innerHTML = `
      <div class="cd-field-grid">
        <div class="cd-field">
          <label class="cd-field-label">退治条件与制约弱点</label>
          <textarea rows="2" data-dv-f="weak" placeholder="如：正午阳光、自然流水、圣堂教会洗礼咏唱、黑铁兵刃或越界灵基磨损">${escHtml(f.weak)}</textarea>
        </div>
        <div class="cd-field">
          <label class="cd-field-label">特性 / 池外补充（选填）</label>
          <textarea rows="2" data-dv-f="power" placeholder="可留空，填写上方词条之外确属该角色的固有设定或礼装">${escHtml(f.power)}</textarea>
        </div>
        <div class="cd-field span-full">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <label class="cd-field-label" style="margin:0;">扩展记录项（按需开启）</label>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${dv.type === '神明' ? `<button type="button" class="av-tag" data-add-ga>+ 添加大权能</button>` : ''}
              <button type="button" class="av-tag${dv.showArchivedBox ? ' is-on' : ''}" data-toggle-arch>${dv.showArchivedBox ? '收起旧档抽卡回填' : '+ 旧档抽卡回填'}</button>
            </div>
          </div>
          ${gaListHtml}
          ${dv.showArchivedBox ? `
            <div class="av-ga-card">
              <label class="cd-field-label" style="margin-bottom:6px;">粘贴旧档四步天赋清单（每行一项：【类别】名称）</label>
              <textarea rows="2" data-dv-f="archivedTalents" placeholder="可粘贴先前保存的四步天赋记录，自动合并至底部档案">${escHtml(f.archivedTalents)}</textarea>
            </div>
          ` : ''}
        </div>
        <div class="cd-field span-full">
          <label class="cd-field-label">补充说明</label>
          <textarea rows="2" data-dv-f="notes" placeholder="可留空，其他需要记入档案的补充细节">${escHtml(f.notes)}</textarea>
        </div>
      </div>
    `;

    /* Wire dynamic events */
    shell.querySelectorAll('[data-dv-f]').forEach(inp => {
      inp.addEventListener('input', () => {
        dv.fields[inp.dataset.dvF] = inp.value;
        if (inp.dataset.dvF === 'attRank') dv.attendantRoles[dv.sub] = inp.value;
        syncDivineLive();
      });
    });
    shell.querySelectorAll('[data-set-f]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.setF === 'deityRank' && dv.fields.deityRank !== btn.dataset.v) delete dv.fields.legacyGreatQuota;
        dv.fields[btn.dataset.setF] = btn.dataset.v;
        renderDivineDynamic();
      });
    });
    gachaBody.querySelectorAll('[data-switch-pool]').forEach(b => {
      b.addEventListener('click', () => {
        dv.activePoolTab = b.dataset.switchPool;
        renderDivineDynamic();
      });
    });
    gachaBody.querySelector('[data-jump-roll]')?.addEventListener('click', () => {
      closeAct3();
      location.hash = '#roll';
    });
    gachaBody.querySelector('[data-clear-pool]')?.addEventListener('click', e => {
      dv.poolSel[e.currentTarget.dataset.clearPool] = [];
      renderDivineDynamic();
    });
    gachaBody.querySelectorAll('[data-pick-card]').forEach(card => {
      card.addEventListener('click', () => {
        const pk = card.dataset.pickCard, item = card.dataset.item;
        const arr = dv.poolSel[pk];
        const cap = POOL_DEFS[pk].cap;
        const idx = arr.indexOf(item);
        if (idx >= 0) arr.splice(idx, 1);
        else {
          while (arr.length >= cap) arr.shift();
          arr.push(item);
        }
        renderDivineDynamic();
      });
    });
    gachaBody.querySelectorAll('[data-remove-sel]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pk = btn.dataset.removeSel, item = btn.dataset.item;
        dv.poolSel[pk] = (dv.poolSel[pk] || []).filter(x => x !== item);
        renderDivineDynamic();
      });
    });
    gachaBody.querySelectorAll('[data-rank-derived]').forEach(btn => {
      btn.addEventListener('click', () => {
        dv.poolRank.derived[btn.dataset.rankDerived] = btn.dataset.rk;
        renderDivineDynamic();
      });
    });
    gachaBody.querySelectorAll('[data-rank-pool]').forEach(btn => {
      btn.addEventListener('click', () => {
        dv.poolRank[btn.dataset.rankPool][btn.dataset.nm] = btn.dataset.rk;
        renderDivineDynamic();
      });
    });
    gachaBody.querySelectorAll('[data-phen-sub]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.phenSub;
        const idx = dv.poolSel.subPhenomena.indexOf(p);
        if (idx >= 0) dv.poolSel.subPhenomena.splice(idx, 1);
        else dv.poolSel.subPhenomena.push(p);
        renderDivineDynamic();
      });
    });
    const doAddCustomCard = () => {
      const inp = gachaBody.querySelector('[data-custom-card-in]');
      const v = (inp?.value || '').trim();
      if (!v || !canPickCard(curPoolKey, v)) return;
      const arr = dv.poolSel[curPoolKey];
      const cap = POOL_DEFS[curPoolKey].cap;
      if (!arr.includes(v)) {
        while (arr.length >= cap) arr.shift();
        arr.push(v);
      }
      renderDivineDynamic();
    };
    gachaBody.querySelector('[data-custom-card-add]')?.addEventListener('click', doAddCustomCard);
    gachaBody.querySelector('[data-custom-card-in]')?.addEventListener('keydown', e => {
      if (e.key === 'Enter') { e.preventDefault(); doAddCustomCard(); }
    });

    extraBody.querySelector('[data-add-ga]')?.addEventListener('click', () => {
      dv.greatAuths.push({ name: '', effect: '', trigger: '', note: '' });
      renderDivineDynamic();
    });
    extraBody.querySelector('[data-toggle-arch]')?.addEventListener('click', () => {
      dv.showArchivedBox = !dv.showArchivedBox;
      renderDivineDynamic();
    });
    extraBody.querySelectorAll('[data-del-ga]').forEach(btn => {
      btn.addEventListener('click', () => {
        dv.greatAuths.splice(Number(btn.dataset.delGa), 1);
        renderDivineDynamic();
      });
    });
    extraBody.querySelectorAll('[data-ga-idx]').forEach(inp => {
      inp.addEventListener('input', () => {
        const row = dv.greatAuths[Number(inp.dataset.gaIdx)];
        if (row) row[inp.dataset.gaK] = inp.value;
        syncDivineLive();
      });
    });

    syncDivineLive();
  }

  function syncDivineLive() {
    const shell = document.querySelector('#act3 .av-pavilion');
    if (!shell) return;
    shell.querySelector('[data-dv-world]').textContent = getWorldSummary();
    shell.querySelector('[data-dv-talent]').textContent = getTalentSummary().pill;
    const locInp = shell.querySelector('[data-dv-loc]');
    if (locInp && locInp.value !== dv.startLocation) locInp.value = dv.startLocation;
    shell.querySelectorAll('[data-dv-stage]').forEach(b => b.classList.toggle('is-on', b.dataset.dvStage === dv.plotStage));
    shell.querySelector('[data-dv-pre]').textContent = buildDivineRecordText();
  }

  /* ==================================================================
     PART B. #lb-gate — 异闻带登录 (Lostbelt Nocturnal Single-Column Studio)
     ================================================================== */
  const LB_PLACES = ['南欧', '西欧', '中亚', '中东', '非洲', '太平洋'];
  const LB_DEPTHS = [
    ['EX',  '规格外'],
    ['A++', '偏离极大'],
    ['A+',  '偏离甚大'],
    ['A',   '高度偏离'],
    ['B+',  '显著偏离'],
    ['B',   '较大偏离'],
    ['C',   '中度偏离'],
    ['D',   '轻度偏离'],
    ['E',   '轻微偏离'],
    ['不定','尚待观测']
  ];
  const CRYPTER_RANKS = ['E', 'D', 'C', 'B', 'A', 'EX'];

  const lb = {
    mode: 'crypter',
    world: { place: '南欧', depth: 'A++', king: '', tree: '', year: '', event: '', reason: '' },
    crypter: { name: '', gender: '男', age: '', from: '', origin: '', mq: 'B', qq: 'A', servant: '', look: '', persona: '', idea: '', gs: '', notes: '' },
    being: {
      cls: 'Saber', truename: '', gender: '女', align: '秩序·善', size: '', look: '', persona: '', legend: '',
      params: { str: 'B', end: 'B', agi: 'B', mana: 'A', luck: 'B', np: 'A+' },
      nps: [{ name: '', rank: 'A+', type: '对军宝具', desc: '' }],
      notes: ''
    },
    startLocation: '',
    plotStage: '随机',
    stageMode: 'self'
  };

  function buildLostbeltRecordText() {
    const isCross = lb.stageMode === 'cross';
    const worldText = getWorldSummary();
    const L = ['【异闻带登录】'];

    const pushStageBlock = () => {
      if (isCross) {
        L.push('', '【世界登录点】');
        L.push(...getWorldLoginLines());
        L.push(lb.mode === 'crypter'
          ? '开局舞台：切入既有世界线（跨带访客／异闻带隐匿者）'
          : '开局舞台：切入既有世界线（来自剪定异闻史的异界存在）');
        if (lb.startLocation.trim()) L.push(`开局位置：${lb.startLocation.trim()}`);
        L.push(`剧情阶段：${lb.plotStage || '随机'}`);
      } else {
        L.push('', '【开局舞台】');
        L.push('开局舞台：留守本异闻带（自建第 8 异闻带本土开演）');
        if (lb.startLocation.trim()) L.push(`开局位置：${lb.startLocation.trim()}`);
        L.push(`剧情阶段：${lb.plotStage || '随机'}`);
      }
    };

    if (lb.mode === 'crypter') {
      const c = lb.crypter;
      L.push('类型：隐匿者');
      if (c.name) L.push(`姓名：${c.name}`);
      pushStageBlock();
      L.push('');
      if (c.gender) L.push(`性别：${c.gender}`);
      if (c.age) L.push(`年龄：${c.age}`);
      if (c.look) L.push(`外貌：${c.look}`);
      if (c.origin) L.push(`起源：${c.origin}`);
      if (c.mq) L.push(`魔术回路·量：${c.mq}`);
      if (c.qq) L.push(`魔术回路·质：${c.qq}`);
      if (c.persona) L.push(`性格：${c.persona}`);
      if (c.idea) L.push(`理念：${c.idea}`);
      if (c.from) L.push(`出身：${c.from}`);
      if (lb.world.place) L.push(`${isCross ? '原辖异闻带' : '所辖异闻带'}：${lb.world.place}`);
      if (c.servant) L.push(`从者：${c.servant}`);
      if (c.gs) L.push(`大令咒：${c.gs}（发动以生命为代价）`);
      if (c.notes) L.push(`补充说明：${c.notes}`);
    } else {
      const b = lb.being;
      L.push('类型：异闻带存在');
      L.push(`职阶：${b.cls}`);
      if (b.truename) L.push(`真名：${b.truename}`);
      pushStageBlock();
      L.push('');
      if (b.gender) L.push(`性别：${b.gender}`);
      if (b.align) L.push(`属性：${b.align}`);
      if (b.size) L.push(`身高 / 体重：${b.size}`);
      if (b.look) L.push(`样貌：${b.look}`);
      if (b.persona) L.push(`性格：${b.persona}`);
      if (b.legend) L.push(`出身 / 传说：${b.legend}`);
      const p = b.params;
      L.push(`能力：筋力 ${p.str} / 耐久 ${p.end} / 敏捷 ${p.agi} / 魔力 ${p.mana} / 幸运 ${p.luck} / 宝具 ${p.np}`);
      const validNps = b.nps.filter(n => n.name || n.desc);
      if (validNps.length) {
        L.push('宝具：');
        validNps.forEach(np => {
          L.push(`◆ ${np.name || '无名宝具'}　${np.rank || '?'} / ${np.type || '?'}　${np.desc || ''}`.trim());
        });
      }
      if (b.notes) L.push(`补充说明：${b.notes}`);
    }

    const w = lb.world;
    L.push('', '-------------------------------------------------', isCross ? '【异闻带情报（角色出身源流）】' : '【异闻带情报】');
    L.push(`${isCross ? '出身异闻带坐标' : '位置'}：${w.place || '南欧'}`);
    L.push(`异闻带之王：${w.king || '待定'}`);
    L.push(`空想树：${w.tree || '未命名空想树'}｜异闻带深度：${w.depth || 'A'}`);
    if (w.year || w.event) L.push(`历史分歧点：${[w.year, w.event].filter(Boolean).join(' · ')}`);
    if (w.reason) L.push(`被裁定原因和补充说明：${w.reason}`);

    const tal = getTalentSummary();
    if (tal.count > 0) {
      L.push('', '【天赋】');
      tal.picked.forEach(x => {
        L.push(`- 【${x.step}${x.rating ? ' · ' + x.rating : ''}】${x.name}`);
        if (x.summary) L.push('  ' + x.summary);
      });
      if (tal.custom) L.push(`- 【自定义】${tal.custom}`);
    }

    const full = window.akashaRegistration ? window.akashaRegistration(L.join('\n')) : L.join('\n');
    const oldOut = document.getElementById('lb-out');
    if (oldOut) oldOut.textContent = full;
    return full;
  }

  function closeLbGate() {
    const gate = document.getElementById('lb-gate');
    if (!gate) return;
    gate.classList.remove('on');
    document.body.style.overflow = '';
    gate.hidden = true;
    syncPreviewDock();
  }

  function mountLostbeltStudio() {
    const gate = document.getElementById('lb-gate');
    if (!gate || gate.classList.contains('cd-hidden-ready')) return;

    const shell = document.createElement('div');
    shell.className = 'cd-hidden-single';
    shell.innerHTML = `
      <header class="cd-hidden-topbar">
        <div style="display:flex;align-items:center;gap:16px;min-width:0;">
          <button type="button" class="cd-lb-btn" data-lb-exit>返回</button>
          <div class="cd-hidden-titles">
            <h2>异闻带登录</h2>
            <p>第八株空想树扎入白纸化地表，被剪定的人类史在此重新锚定。</p>
          </div>
        </div>
        <span class="cd-hidden-badge" data-lb-badge>南欧 · 深度 A++</span>
      </header>

      <div class="cd-folio">
        <div class="cd-folio-head"><h4 class="cd-folio-title">异闻带情报</h4></div>
        <div class="cd-folio-body" data-lb-world-body></div>
      </div>

      <div class="cd-folio">
        <div class="cd-folio-head"><h4 class="cd-folio-title">登场身份</h4></div>
        <div class="cd-folio-body">
          <div class="cd-arch-grid cols-2">
            <button type="button" class="cd-arch-card is-on" data-lb-mode="crypter">
              <strong>隐匿者</strong><span>前迦勒底 A 组御主，受异星之神苏生，管辖空想树并持有大令咒。</span>
            </button>
            <button type="button" class="cd-arch-card" data-lb-mode="being">
              <strong>异闻带存在</strong><span>生于该异闻史的异闻带之王或原住强敌，按从者灵基规格登记。</span>
            </button>
          </div>
        </div>
      </div>

      <div data-lb-role-folios style="display:flex;flex-direction:column;gap:16px;"></div>

      <div class="cd-folio">
        <div class="cd-folio-head"><h4 class="cd-folio-title">登记预览</h4></div>
        <div class="cd-folio-body">
          <div class="cd-field" style="margin-bottom:14px;">
            <label class="cd-field-label">开局舞台</label>
            <div class="cd-arch-grid cols-2">
              <button type="button" class="cd-arch-card is-on" data-lb-stage-mode="self">
                <strong>留守本异闻带（默认）</strong><span>在自建第 8 异闻带本土开演，不强绑他作主线；阶段对应空想树与迦勒底接触进度。</span>
              </button>
              <button type="button" class="cd-arch-card" data-lb-stage-mode="cross">
                <strong>切入既有世界线（异界存在）</strong><span>携本异闻带出身落脚已选世界线，以剪定世界异界存在／跨带访客身份介入主线。</span>
              </button>
            </div>
          </div>
          <div data-lb-world-bar style="display:none;margin-bottom:12px;">
            <div class="cd-linked-strip" style="margin:0;">
              <span class="cd-link-pill">
                <span>目标世界线：</span><strong data-lb-world>未选择</strong>
              </span>
              <button type="button" class="cd-link-pill" data-lb-go-world style="cursor:pointer;">
                <span>✦ 前往选择世界线</span>
              </button>
            </div>
            <div data-lb-world-warn style="display:none;margin-top:6px;font-size:12px;opacity:.82;">
              尚未在世界线页选择目标主线，请点上方「前往选择世界线」挂载后再回到本页复制。
            </div>
          </div>
          <div class="cd-field" style="margin-bottom:12px;">
            <label class="cd-field-label">开局位置（选填 · 角色开局物理所在地）</label>
            <input type="text" data-lb-loc placeholder="可留空，如：王城外围 / 边境聚落 / 冻土哨所；留空自动落点">
          </div>
          <div class="cd-field" style="margin-bottom:14px;">
            <label class="cd-field-label" data-lb-stage-label>剧情阶段（本异闻带进度：初降整合 → 本土暗涌 → 外敌逼近 → 存亡前夜）</label>
            <div class="cd-micro-chips">
              ${PLOT_STAGES.map(st => `<button type="button" class="cd-chip${st === lb.plotStage ? ' is-on' : ''}" data-lb-stage="${st}">${st}</button>`).join('')}
            </div>
          </div>
          <div class="cd-lb-preview-box">
            <pre class="cd-contract-pre" data-lb-pre></pre>
          </div>
          <div class="cd-cta-row">
            <button type="button" class="cd-lb-btn" data-lb-exit>返回</button>
            <button type="button" class="cd-lb-btn is-primary" data-lb-copy>复制记录</button>
          </div>
        </div>
      </div>
    `;

    gate.appendChild(shell);
    gate.classList.add('cd-hidden-ready');

    shell.querySelectorAll('[data-lb-exit]').forEach(b => b.addEventListener('click', closeLbGate));
    shell.querySelectorAll('[data-lb-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        lb.mode = btn.dataset.lbMode;
        renderLostbeltDynamic();
      });
    });
    shell.querySelectorAll('[data-lb-stage-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        lb.stageMode = btn.dataset.lbStageMode;
        syncLostbeltLive();
      });
    });
    shell.querySelector('[data-lb-go-world]')?.addEventListener('click', () => {
      closeLbGate();
      location.hash = '#timeline';
    });
    shell.querySelector('[data-lb-loc]').addEventListener('input', e => {
      lb.startLocation = e.target.value;
      syncLostbeltLive();
    });
    shell.querySelectorAll('[data-lb-stage]').forEach(chip => {
      chip.addEventListener('click', () => {
        lb.plotStage = chip.dataset.lbStage;
        syncLostbeltLive();
      });
    });
    const copyBtn = shell.querySelector('[data-lb-copy]');
    copyBtn.addEventListener('click', () => {
      copyWithBtnFeedback(buildLostbeltRecordText(), copyBtn, '复制记录');
    });

    renderLostbeltDynamic();
  }

  function renderLostbeltDynamic() {
    const shell = document.querySelector('#lb-gate .cd-hidden-single');
    if (!shell) return;

    shell.querySelectorAll('[data-lb-mode]').forEach(b => b.classList.toggle('is-on', b.dataset.lbMode === lb.mode));

    const w = lb.world;
    const worldBody = shell.querySelector('[data-lb-world-body]');
    worldBody.innerHTML = `
      <div class="cd-field-grid">
        <div class="cd-field">
          <label class="cd-field-label">所在区域</label>
          <input data-lb-w="place" value="${escAttr(w.place)}" placeholder="避开七处既有异闻带的地理坐标">
          <div class="cd-micro-chips">
            ${LB_PLACES.map(p => `<button type="button" class="cd-chip${w.place === p ? ' is-on' : ''}" data-set-w="place" data-v="${p}">${p}</button>`).join('')}
          </div>
        </div>
        <div class="cd-field">
          <label class="cd-field-label">异闻带之王</label>
          <input data-lb-w="king" value="${escAttr(w.king)}" placeholder="支配该异闻带地表的王">
        </div>
        <div class="cd-field">
          <label class="cd-field-label">空想树名称</label>
          <input data-lb-w="tree" value="${escAttr(w.tree)}" placeholder="如：奥罗拉 / 螺旋 / 扶桑">
        </div>
        <div class="cd-field">
          <label class="cd-field-label">历史分歧年份</label>
          <input data-lb-w="year" value="${escAttr(w.year)}" placeholder="如：公元前 210 年 / 公元前 12000 年">
        </div>
        <div class="cd-field span-full">
          <label class="cd-field-label">异闻带深度（相对泛人类史的偏离程度）</label>
          <div class="cd-depth-grid">
            ${LB_DEPTHS.map(([rk, desc]) => `
              <button type="button" class="cd-tier-btn${w.depth === rk ? ' is-on' : ''}" data-set-w="depth" data-v="${rk}">
                <strong>${rk}</strong><small>${desc}</small>
              </button>
            `).join('')}
          </div>
        </div>
        <div class="cd-field span-full">
          <label class="cd-field-label">历史分歧点</label>
          <input data-lb-w="event" value="${escAttr(w.event)}" placeholder="该异闻史从哪一事件偏离了泛人类史">
        </div>
        <div class="cd-field span-full">
          <label class="cd-field-label">剪定要因与环境特征</label>
          <textarea rows="2" data-lb-w="reason" placeholder="因何种停滞或极端演进被判定为「剪定事象」，及当地地表纹理特征">${escHtml(w.reason)}</textarea>
        </div>
      </div>
    `;

    worldBody.querySelectorAll('[data-lb-w]').forEach(inp => {
      inp.addEventListener('input', () => {
        lb.world[inp.dataset.lbW] = inp.value;
        syncLostbeltLive();
      });
    });
    worldBody.querySelectorAll('[data-set-w]').forEach(btn => {
      btn.addEventListener('click', () => {
        lb.world[btn.dataset.setW] = btn.dataset.v;
        renderLostbeltDynamic();
      });
    });

    const roleWrap = shell.querySelector('[data-lb-role-folios]');
    if (lb.mode === 'crypter') {
      const c = lb.crypter;
      roleWrap.innerHTML = `
        <div class="cd-folio">
          <div class="cd-folio-head"><h4 class="cd-folio-title">隐匿者资料</h4></div>
          <div class="cd-folio-body">
            <div class="cd-field-grid cols-3">
              <div class="cd-field"><label class="cd-field-label">姓名</label><input data-lb-c="name" value="${escAttr(c.name)}" placeholder="A 组御主登记名"></div>
              <div class="cd-field">
                <label class="cd-field-label">性别</label>
                <input data-lb-c="gender" value="${escAttr(c.gender)}" placeholder="男 / 女 / 未指定">
                <div class="cd-micro-chips">
                  ${['男','女','未指定'].map(g => `<button type="button" class="cd-chip${c.gender === g ? ' is-on' : ''}" data-set-c="gender" data-v="${g}">${g}</button>`).join('')}
                </div>
              </div>
              <div class="cd-field"><label class="cd-field-label">年龄</label><input data-lb-c="age" value="${escAttr(c.age)}" placeholder="如：20"></div>
              <div class="cd-field"><label class="cd-field-label">出身</label><input data-lb-c="from" value="${escAttr(c.from)}" placeholder="如：时钟塔天体科"></div>
              <div class="cd-field"><label class="cd-field-label">起源</label><input data-lb-c="origin" value="${escAttr(c.origin)}" placeholder="如：切断 / 观测"></div>
              <div class="cd-field"><label class="cd-field-label">契约从者</label><input data-lb-c="servant" value="${escAttr(c.servant)}" placeholder="职阶 · 真名"></div>
              <div class="cd-field span-full">
                <label class="cd-field-label">魔术回路 · 量</label>
                <div class="cd-micro-chips">
                  ${CRYPTER_RANKS.map(rk => `<button type="button" class="cd-chip${c.mq === rk ? ' is-on' : ''}" data-set-c="mq" data-v="${rk}">${rk}</button>`).join('')}
                </div>
              </div>
              <div class="cd-field span-full">
                <label class="cd-field-label">魔术回路 · 质</label>
                <div class="cd-micro-chips">
                  ${CRYPTER_RANKS.map(rk => `<button type="button" class="cd-chip${c.qq === rk ? ' is-on' : ''}" data-set-c="qq" data-v="${rk}">${rk}</button>`).join('')}
                </div>
              </div>
              <div class="cd-field span-full"><label class="cd-field-label">外貌</label><input data-lb-c="look" value="${escAttr(c.look)}" placeholder="衣着与外貌特征"></div>
              <div class="cd-field"><label class="cd-field-label">性格</label><input data-lb-c="persona" value="${escAttr(c.persona)}" placeholder="处事风格"></div>
              <div class="cd-field span-2-md"><label class="cd-field-label">理念</label><input data-lb-c="idea" value="${escAttr(c.idea)}" placeholder="维系这条异闻带的理由"></div>
              <div class="cd-field span-full"><label class="cd-field-label">大令咒</label><textarea rows="2" data-lb-c="gs" placeholder="异星之神赐予的一次性大令咒权能（以生命为代价）">${escHtml(c.gs)}</textarea></div>
              <div class="cd-field span-full"><label class="cd-field-label">补充说明</label><textarea rows="2" data-lb-c="notes" placeholder="可留空">${escHtml(c.notes)}</textarea></div>
            </div>
          </div>
        </div>
      `;

      roleWrap.querySelectorAll('[data-lb-c]').forEach(inp => {
        inp.addEventListener('input', () => {
          lb.crypter[inp.dataset.lbC] = inp.value;
          syncLostbeltLive();
        });
      });
      roleWrap.querySelectorAll('[data-set-c]').forEach(btn => {
        btn.addEventListener('click', () => {
          lb.crypter[btn.dataset.setC] = btn.dataset.v;
          renderLostbeltDynamic();
        });
      });
    } else {
      const b = lb.being;
      const RANKS = ['E', 'D', 'C', 'B', 'A', 'EX'];
      const MODS = [
        { v: '-', label: '-' },
        { v: '',  label: '无' },
        { v: '+', label: '+' },
        { v: '++', label: '++' },
        { v: '+++', label: '+++' }
      ];
      const P_KEYS = [
        ['str', '筋力'], ['end', '耐久'], ['agi', '敏捷'],
        ['mana', '魔力'], ['luck', '幸运'], ['np', '宝具']
      ];

      roleWrap.innerHTML = `
        <div class="cd-folio">
          <div class="cd-folio-head"><h4 class="cd-folio-title">基本资料</h4></div>
          <div class="cd-folio-body">
            <div class="cd-class-grid">
              ${CLASS_META.map(c => `
                <button type="button" class="cd-class-tile${b.cls === c.id ? ' is-selected' : ''}" data-lb-cls="${c.id}">
                  <img src="img/fgo-creator/icon-${c.slug}.png" alt="" draggable="false">
                  <strong>${c.id}</strong><small>${c.cn}</small>
                </button>
              `).join('')}
            </div>
            <div class="cd-field-grid">
              <div class="cd-field span-full"><label class="cd-field-label">真名</label><input data-lb-b="truename" value="${escAttr(b.truename)}" placeholder="在这条异闻史中的真名或称号"></div>
              <div class="cd-field">
                <label class="cd-field-label">性别</label>
                <input data-lb-b="gender" value="${escAttr(b.gender)}" placeholder="女 / 男 / 无性 / 未指定">
                <div class="cd-micro-chips">
                  ${['女','男','无性','未指定'].map(g => `<button type="button" class="cd-chip${b.gender === g ? ' is-on' : ''}" data-set-b="gender" data-v="${g}">${g}</button>`).join('')}
                </div>
              </div>
              <div class="cd-field"><label class="cd-field-label">身高 / 体重</label><input data-lb-b="size" value="${escAttr(b.size)}" placeholder="如：170cm / 55kg"></div>
              <div class="cd-field span-full">
                <label class="cd-field-label">属性</label>
                <div class="cd-align-wrap">
                  <div class="cd-align-matrix" role="radiogroup" aria-label="属性">
                    ${['秩序','中立','混沌'].flatMap(l => ['善','中庸','恶'].map(g => {
                      const v = `${l}·${g}`;
                      return `<button type="button" class="cd-align-cell${b.align === v ? ' is-on' : ''}" data-set-b="align" data-v="${v}">${v}</button>`;
                    })).join('')}
                  </div>
                </div>
              </div>
              <div class="cd-field"><label class="cd-field-label">样貌</label><input data-lb-b="look" value="${escAttr(b.look)}" placeholder="服饰与兵装特征"></div>
              <div class="cd-field"><label class="cd-field-label">性格</label><input data-lb-b="persona" value="${escAttr(b.persona)}" placeholder="言行脾性"></div>
              <div class="cd-field span-full"><label class="cd-field-label">出身 / 传说</label><textarea rows="2" data-lb-b="legend" placeholder="在这条异闻史中的来历与事迹">${escHtml(b.legend)}</textarea></div>
            </div>
          </div>
        </div>

        <div class="cd-folio">
          <div class="cd-folio-head">
            <h4 class="cd-folio-title">能力参数</h4>
            <button type="button" class="cd-head-action" data-lb-rand-p>随机</button>
          </div>
          <div class="cd-folio-body">
            <div class="cd-param-rows">
              ${P_KEYS.map(([pk, cn]) => {
                const { base, mod } = parseParamRank(b.params[pk]);
                const rkIdx = RANKS.indexOf(base);
                const fullRk = base === 'EX' ? 'EX' : (base + mod);
                const isPlus = Boolean(mod && mod.includes('+')) || base === 'EX';
                return `
                  <div class="cd-param-row" data-lb-prow="${pk}">
                    <div class="cd-param-name"><strong>${cn}</strong></div>
                    <div class="cd-rank-track">
                      ${RANKS.map((rk, i) => `<button type="button" class="cd-rank-pip${i < rkIdx ? ' is-filled' : ''}${i === rkIdx ? ' is-active' : ''}" data-lb-pk="${pk}" data-rk="${rk}"><span>${rk}</span></button>`).join('')}
                    </div>
                    <div class="cd-mod-track${base === 'EX' ? ' is-disabled' : ''}">
                      ${MODS.map(m => `<button type="button" class="cd-mod-btn${mod === m.v ? ' is-on' : ''}" data-lb-pmod="${pk}" data-mod="${m.v}">${m.label}</button>`).join('')}
                    </div>
                    <div class="cd-param-val${isPlus ? ' is-plus' : ''}">${fullRk}</div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <div class="cd-folio">
          <div class="cd-folio-head"><h4 class="cd-folio-title">宝具</h4></div>
          <div class="cd-folio-body">
            ${b.nps.map((np, idx) => `
              <div class="np-group">
                <div class="p-custom-head">
                  <span>宝具 ${idx + 1}</span>
                  ${b.nps.length > 1 ? `<button type="button" class="p-del" data-lb-del-np="${idx}">×</button>` : ''}
                </div>
                <div class="cd-field-grid cols-3">
                  <div class="cd-field"><label class="cd-field-label">真名</label><input data-lb-np="${idx}" data-k="name" value="${escAttr(np.name)}" placeholder="宝具名称"></div>
                  <div class="cd-field"><label class="cd-field-label">等级</label><input data-lb-np="${idx}" data-k="rank" value="${escAttr(np.rank)}" placeholder="如：A++ / EX"></div>
                  <div class="cd-field"><label class="cd-field-label">种类</label><input data-lb-np="${idx}" data-k="type" value="${escAttr(np.type)}" placeholder="如：对城宝具"></div>
                  <div class="cd-field span-full"><label class="cd-field-label">效果</label><textarea rows="2" data-lb-np="${idx}" data-k="desc" placeholder="解放效果与限制">${escHtml(np.desc)}</textarea></div>
                </div>
              </div>
            `).join('')}
            ${b.nps.length < 4 ? `<button type="button" class="cd-lb-btn" data-lb-add-np style="margin-top:4px;">+ 添加宝具</button>` : ''}
          </div>
        </div>
      `;

      roleWrap.querySelectorAll('[data-lb-cls]').forEach(btn => {
        btn.addEventListener('click', () => {
          lb.being.cls = btn.dataset.lbCls;
          renderLostbeltDynamic();
        });
      });
      roleWrap.querySelectorAll('[data-lb-b]').forEach(inp => {
        inp.addEventListener('input', () => {
          lb.being[inp.dataset.lbB] = inp.value;
          syncLostbeltLive();
        });
      });
      roleWrap.querySelectorAll('[data-set-b]').forEach(btn => {
        btn.addEventListener('click', () => {
          lb.being[btn.dataset.setB] = btn.dataset.v;
          renderLostbeltDynamic();
        });
      });
      roleWrap.querySelectorAll('[data-lb-pk]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pk = btn.dataset.lbPk, nextBase = btn.dataset.rk;
          const cur = parseParamRank(lb.being.params[pk]);
          let nextMod = nextBase === 'EX' ? '' : cur.mod;
          if (nextBase === cur.base && nextBase !== 'EX') {
            const cyc = ['', '+', '++', '+++', '-'];
            nextMod = cyc[(cyc.indexOf(cur.mod) + 1) % cyc.length];
          }
          lb.being.params[pk] = nextBase + nextMod;
          renderLostbeltDynamic();
        });
      });
      roleWrap.querySelectorAll('[data-lb-pmod]').forEach(btn => {
        btn.addEventListener('click', () => {
          const pk = btn.dataset.lbPmod;
          const cur = parseParamRank(lb.being.params[pk]);
          if (cur.base === 'EX') return;
          lb.being.params[pk] = cur.base + btn.dataset.mod;
          renderLostbeltDynamic();
        });
      });
      roleWrap.querySelector('[data-lb-rand-p]')?.addEventListener('click', () => {
        const pool = ['C', 'C+', 'B-', 'B', 'B+', 'B++', 'A-', 'A', 'A+', 'A++', 'EX'];
        ['str','end','agi','mana','luck','np'].forEach(k => {
          lb.being.params[k] = pool[Math.floor(Math.random() * pool.length)];
        });
        renderLostbeltDynamic();
      });
      roleWrap.querySelectorAll('[data-lb-np]').forEach(inp => {
        inp.addEventListener('input', () => {
          const row = lb.being.nps[Number(inp.dataset.lbNp)];
          if (row) row[inp.dataset.k] = inp.value;
          syncLostbeltLive();
        });
      });
      roleWrap.querySelector('[data-lb-add-np]')?.addEventListener('click', () => {
        if (lb.being.nps.length < 4) {
          lb.being.nps.push({ name: '', rank: 'A', type: '对人宝具', desc: '' });
          renderLostbeltDynamic();
        }
      });
      roleWrap.querySelectorAll('[data-lb-del-np]').forEach(btn => {
        btn.addEventListener('click', () => {
          lb.being.nps.splice(Number(btn.dataset.lbDelNp), 1);
          renderLostbeltDynamic();
        });
      });
    }

    syncLostbeltLive();
  }

  function syncLostbeltLive() {
    const shell = document.querySelector('#lb-gate .cd-hidden-single');
    if (!shell) return;
    const isCross = lb.stageMode === 'cross';
    const worldText = getWorldSummary();
    shell.querySelector('[data-lb-badge]').textContent = isCross
      ? `异界切入 · ${worldText !== '未选择' ? worldText : '待选世界线'}`
      : `${lb.world.place || '未知坐标'} · 深度 ${lb.world.depth || 'A'}`;
    shell.querySelectorAll('[data-lb-stage-mode]').forEach(b => b.classList.toggle('is-on', b.dataset.lbStageMode === lb.stageMode));
    const worldBar = shell.querySelector('[data-lb-world-bar]');
    if (worldBar) worldBar.style.display = isCross ? '' : 'none';
    const worldEl = shell.querySelector('[data-lb-world]');
    if (worldEl) worldEl.textContent = worldText;
    const worldWarn = shell.querySelector('[data-lb-world-warn]');
    if (worldWarn) worldWarn.style.display = (isCross && worldText === '未选择') ? '' : 'none';
    const stageLbl = shell.querySelector('[data-lb-stage-label]');
    if (stageLbl) {
      stageLbl.textContent = isCross
        ? '剧情阶段（所选世界线主线时间节点）'
        : '剧情阶段（本异闻带进度：初降整合 → 本土暗涌 → 外敌逼近 → 存亡前夜）';
    }
    const lbLocInp = shell.querySelector('[data-lb-loc]');
    if (lbLocInp) {
      if (lbLocInp.value !== lb.startLocation) lbLocInp.value = lb.startLocation;
      lbLocInp.placeholder = isCross
        ? '可留空，如：冬木新都 / 乌鲁克外城 / 索尔兹伯里；留空由所选世界线自然落点'
        : '可留空，如：王城外围 / 边境聚落 / 冻土哨所；留空自动落点';
    }
    shell.querySelectorAll('[data-lb-stage]').forEach(b => b.classList.toggle('is-on', b.dataset.lbStage === lb.plotStage));
    shell.querySelector('[data-lb-pre]').textContent = buildLostbeltRecordText();
  }

  /* ==================================================================
     PART C. Preview Quick-Jump Bar (Preview File Only)
     ================================================================== */
  let previewDock = null;
  function syncPreviewDock() {
    if (!previewDock) return;
    const inAct3 = document.body.classList.contains('act3');
    const gate = document.getElementById('lb-gate');
    const inLb = Boolean(gate && !gate.hidden && gate.classList.contains('on'));
    const cur = inLb ? 'lb' : inAct3 ? 'divine' : 'std';
    previewDock.querySelectorAll('button').forEach(b => b.classList.toggle('is-on', b.dataset.pvMode === cur));
  }

  function mountPreviewQuickDock() {
    if (!location.pathname.includes('preview_character_creator')) return;
    if (document.querySelector('.cd-preview-dock')) return;
    previewDock = document.createElement('div');
    previewDock.className = 'cd-preview-dock';
    previewDock.innerHTML = `
      <span>预览直达</span>
      <button type="button" class="is-on" data-pv-mode="std">常规登记</button>
      <button type="button" data-pv-mode="divine">里侧登录</button>
      <button type="button" data-pv-mode="lb">异闻带登录</button>
    `;
    document.body.appendChild(previewDock);

    previewDock.querySelector('[data-pv-mode="std"]').addEventListener('click', () => {
      closeLbGate();
      closeAct3();
      if (!['profile','servant-profile','origin-login','preview-all'].includes(document.body.dataset.screen)) {
        location.hash = '#servant-profile';
      }
      syncPreviewDock();
    });
    previewDock.querySelector('[data-pv-mode="divine"]').addEventListener('click', () => {
      closeLbGate();
      playDirectPetalEntrance();
    });
    previewDock.querySelector('[data-pv-mode="lb"]').addEventListener('click', () => {
      closeAct3();
      const gate = document.getElementById('lb-gate');
      if (gate) {
        gate.hidden = false;
        requestAnimationFrame(() => {
          gate.classList.add('on');
          syncLostbeltLive();
          syncPreviewDock();
        });
      }
    });
    new MutationObserver(syncPreviewDock).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  function bootHidden() {
    mountDivineStudio();
    mountLostbeltStudio();
    const lbGate = document.getElementById('lb-gate');
    if (lbGate) {
      new MutationObserver(() => {
        if (!lbGate.hidden) syncLostbeltLive();
      }).observe(lbGate, { attributes: true, attributeFilter: ['hidden', 'class'] });
    }
    mountPreviewQuickDock();
    syncPreviewDock();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(bootHidden, 90));
  } else {
    setTimeout(bootHidden, 90);
  }
})();
