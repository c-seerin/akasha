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
    { id: 'Moon Cancer', slug: 'mooncancer', cn: '月之癌' },
    { id: 'Foreigner',   slug: 'foreigner',  cn: '降临者' },
    { id: 'Pretender',   slug: 'pretender',  cn: '诈称者' }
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
    { id: 'avalon-tower',   label: '阿瓦隆·花之塔' },
    { id: 'olympus-valley', label: '奥林波斯·湖谷' },
    { id: 'olympus-garden', label: '奥林波斯·庭园' },
    { id: 'avalon-spring',  label: '妖精乡·春之记忆' },
    { id: 'fairy-woods',    label: '迷雾圣森' },
    { id: 'fgo-sky',        label: '天球光环' }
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
    '神明': '原本为星球自然现象，受人类信仰赋予人格与文明概念后确立的神灵；可同时执掌自然现象、人文职司与法则概念权能。',
    '机神': '保有神代机械真体（如星际航行舰体或神代机构）的神明；未失真体前可直接以机神机能改写行星环境。',
    '龙种': '在魔兽、幻兽、神兽各阶位中皆立于最顶点的幻想种；除生而具炉心的纯血龙种外，亦涵盖因强欲诅咒后天变异的「恶龙现象」（如法夫纳）及兼具神灵相的天象神龙。',
    '妖精': '作为星球自然触觉延伸的大源神秘，或借人类想象成形的个体；涵盖阿瓦隆乐园妖精、湖之妖精及各氏族谱系。',
    '精灵': '自然触觉达到人类可观测规模时的显现形态，涵盖四大元素灵、守护精灵、大精灵，直至作为星球意识终端的最高位精灵「星之头脑体」。',
    '幻兽 · 神兽': '偏离人理生态的魔兽、幻兽与神兽三阶幻想兽种；魔术师仅能使役魔兽，抵达神兽阶位即等同天灾或神代兵器。',
    '真祖': '与自然界融为一体的初始吸血种，本质为星球抑制人类失控的触觉（星之白血球），本身无世代繁衍而受吸血冲动制约。',
    '死徒二十七祖': '立于死徒顶点的二十七席古老个体（第九阶梯），多持有改写物理法则的「原理血戒」；席位中亦包含并非吸血种的异类。',
    '死徒': '经真祖受血转化、或由魔术师自行变异而成的吸血种；按灵基规模划分为死徒阶梯，须摄取人血抑制肉体崩坏。',
    '神使': '直接代行神明意志的使者，无法越界干涉他神领域，但能在主神神域内传达神谕并行使部分权能。',
    '半神': '神灵与人类混血诞生的英雄灵格，天生具备「神性」与强韧肉体，亦常背负人与神夹缝间的宿命试炼。',
    '神造人间': '诸神以神代泥土、神铁或灵木直接铸造的人形自律兵装（如天之锁、莲花化身、女武神原体），兼具人格与对神级出力。',
    '圣兽': '受特定主神神性与祭祀供奉维系的神座随侍兽，司掌守护圣域、传递神谕与祓除污秽。',
    '神官 / 巫女': '侍奉祭坛与圣所的人类媒介，通过礼拜祝词、洗礼秘迹或凭依仪式借用神明加护。'
  };

  const DEITY_RANKS = ['主神', '从属神', '地方神', '原始神', '无社野神'];
  const DEITY_FORMS_STD = [
    { short: '0档 · 神代本体', full: '神代本体（完全权能）', note: '神代环境或星之内海真身驻留，可无损行使全部权能与大权能。' },
    { short: '-2档 · 隔界分灵', full: '分灵（降2档）', note: '自星之内海分割一缕神核投射现世，受界壁制约，权能出力下调 2 档。' },
    { short: '-3档 · 人间凭依', full: '拟似从者 / 凭依（降3档）', note: '依附波长契合的人类凭依躯现界，免受人理排斥，权能出力下调 3 档。' },
    { short: '-3档 · 神灵从者', full: '神灵从者（权能受限，降3档）', note: '削减神核规模适应英灵灵基召唤，权能降 3 档并多以技能或宝具形式受限行使。' },
    { short: '神骸 · 残片遗存', full: '残留神骸 / 神核碎片（不可直接行使权能）', note: '真体已灭而仅余神核或圣遗物残片留存现世，无法主动展开完全权能。' }
  ];
  const DEITY_FORMS_MACHINE = [
    { short: '0档 · 机神真体', full: '机神真体（完全机能）', note: '保有星际/神代机械真体（Aletheia），可直接执行行星级环境编纂与大权能。' },
    { short: '-1档 · 机神终端', full: '人形终端·拟体（机神，降1档）', note: '以人型巫女或自律终端在现世活动，常规机神权能出力下调 1 档。' },
    { short: '-2档 · 隔界分灵', full: '分灵（降2档）', note: '失去真体后化作神灵自内海投射分灵，权能出力下调 2 档。' },
    { short: '-3档 · 人间凭依', full: '拟似从者 / 凭依（降3档）', note: '借人类凭依躯容纳机神神核现界，权能出力下调 3 档。' },
    { short: '-3档 · 神灵从者', full: '神灵从者（权能受限，降3档）', note: '以从者灵基现界，仅保留局部纳米机能或降档权能。' }
  ];
  function getDeityFormsForSub(sub) {
    return sub === '机神' ? DEITY_FORMS_MACHINE : DEITY_FORMS_STD;
  }

  const PHANTASMAL_RANKS = {
    '龙种': ['魔兽级 · 亚龙 / 飞龙', '幻兽级 · 上位龙种', '神兽级 · 纯血真龙', '古龙 / 神灵级龙种'],
    '妖精': ['下级妖精', '普通妖精', '上级妖精（领域持有者）', '大妖精（大父 / 大母级）'],
    '精灵': ['低位元素灵', '中位自然精灵', '上位守护精灵', '大精灵', '星之头脑体'],
    '幻兽 · 神兽': ['魔兽（下位）', '幻兽（中位）', '神兽（上位）']
  };
  const DRAGON_ORIGINS = [
    '先天纯血龙种（生具龙之炉心）',
    '恶龙现象（强欲 / 财宝诅咒后天化龙）',
    '天象 / 水脉神龙（兼具自然神灵相）',
    '亚龙 / 龙之因子裔种'
  ];
  const PHANTASMAL_FORMS = ['完全真身显现', '拟人化形行走', '灵体潜伏态', '契约使魔'];
  const VAMP_TIERS_BY_SUB = {
    '真祖': ['王族级原初真祖', '高位纯血真祖', '一般真祖', '沉眠收敛态'],
    '死徒二十七祖': ['第九阶梯 · 二十七祖正席', '二十七祖后继者', '列席异类（非吸血种之祖）'],
    '死徒': ['第五阶梯 · 夜属（成体）', '第六阶梯 · 上位死徒', '第七阶梯 · 祭位（城主级）', '第八阶梯 · 君主（后继候补）']
  };
  const VAMP_IMPULSES = ['冲动完全锁止', '定期摄血维系', '满月灵格昂扬', '渴血临界态'];
  const ATT_VESSELS = ['神代真身驻世', '神气受肉使者', '圣遗物凭依', '祭坛世代传承'];
  const FAIRY_LINEAGES = ['乐园妖精（星之内海 / 使命）', '湖与水镜妖精（圣剑看护）', '大源自然妖精', '氏族妖精（六氏族谱系）', '原生大妖精'];
  const FAIRY_STATES = ['无垢在世', '背负使命', '失却目的（灵基衰退）', '反转堕落（妖精亡主）'];

  /* 7-Card Gacha Pools (Strict Type-Moon Material / Nasuverse Lore System) */
  const POOL_DEFS = {
    phenomena: {
      title: '现象池 · 本源化身',
      cap: 1,
      ranked: false,
      items: [
        ['天顶落雷','大气电离击穿云层的神罚雷光'],['雷暴云海','覆压天际的积雨雷云与电弧奔流'],
        ['暴风海眼','卷起百米巨浪的台风气旋中心'],['撕裂龙卷','贯通天地、卷碎城郭的狂暴风柱'],
        ['无风死寂','令帆船凝滞、声音失传的无风带'],['季风洋流','随星球节律往复更迭的大气环流'],
        ['地脉震荡','撼动大陆架与都市基盘的深层地震'],['地壳轰鸣','岩层断裂与山岳移位的苏醒低鸣'],
        ['地心熔火','喷涌赤红岩浆与灰云的火山爆发'],['燎原山火','借风势吞没原生林海的净世烈焰'],
        ['覆岸海啸','自海渊掀起、吞没海岸线的巨浪'],['朔望大潮','顺应天体引力涨落不息的沧海潮汐'],
        ['改道洪流','冲决堤防、重塑大地水系的泛滥大水'],['地脉灵泉','自深层灵脉涌出真以太的清冽涌泉'],
        ['焦土大旱','蒸干水脉泽国、令大地龟裂的酷热'],['黑日蚀光','月影遮蔽恒星、令白昼骤暗的日食天象'],
        ['白夜极昼','太阳永不沉没、阴影无从藏身的天光'],['赤月蚀变','满月染作暗红、引动魔力沸腾的月食'],
        ['极光天幕','横贯极夜高空的磁层七色辉光帷幕'],['天外星坠','划破大气层轰击地表的陨星流火'],
        ['永夜暗幕','隔绝一切恒星光辉的漫长极夜天球'],['境界浓雾','模糊表里世界分界、吞没方位的白雾'],
        ['冻土吹雪','令魔力与生机一并冻结的严冬暴雪'],['荒原麦浪','令贫瘠荒土一夜抽穗开花的生机涌动']
      ]
    },
    authority_nature: {
      title: '权能池 · 自然',
      cap: 2,
      ranked: true,
      items: [
        ['太阳炎威','恒星光热、圣别净火与白昼天威'],['太阴潮汐','月相盈亏、夜露静谧与引力潮汐'],
        ['金星天罚','晓星与宵星的天球运行及高空制裁'],['天穹雷霆','大气电离与无视防御的神罚雷击'],
        ['苍穹大气','天球气压、高空领域与八方季风支配'],['星辰运行','星座轨迹、天体预兆与星光照射'],
        ['原初光明','驱散暗影污秽、照破幻妄的纯粹天光'],['原初夜幕','覆蔽外界观测、沉静万物的长夜领域'],
        ['沧海渊流','大洋海啸、深海高压与海域航路支配'],['大地母胎','地壳岩层、灵脉稳固与国土承载之理'],
        ['暴风乱流','台风风眼、撕裂气旋与暴烈天象'],['霖雨江河','甘霖降下、大河改道与水脉循环泽被'],
        ['净火熔岩','地心火山、不灭神火与万物煅烧'],['山岳不动','崇山灵峰、重力镇压与不动壁垒'],
        ['古木森罗','原生林海、草木疯长与神域迷林构筑'],['境界浓雾','隔绝表里视界、偏折方位的神代迷障'],
        ['丰穰芽吹','五谷丰登、春之苏生与大地生命恩惠'],['凛冬永冻','绝对严寒、冰河封冻与生机蛰伏'],
        ['焦土枯渴','水泽蒸发、赤地千里与草木水分剥夺'],['百兽统括','山海魔兽与自然群栖生灵的本能号令']
      ]
    },
    authority_human: {
      title: '权能池 · 人文',
      cap: 2,
      ranked: true,
      items: [
        ['神授王权','君临城邦国土、统御万民的正统威权'],['军神兵戈','战意昂扬、武具祝圣与战场胜败支配'],
        ['天秤律法','制定神圣戒律、善恶称量与违约神罚'],['契约盟誓','立下连神灵亦不可违逆的灵基誓约'],
        ['冥府支配','死者国度管辖、魂魄拘束与冥界律法'],['死生引渡','宣告肉体终结并将灵魂导向彼岸'],
        ['命运编织','纺绩定数丝线、赋予宿命或截断寿数'],['神智睿识','洞悉万象事理、军略推演与技艺启蒙'],
        ['天命神谕','窥见未来分歧、降下不可回避的启示'],['原初卢恩','大神自星之内海悟得的大魔术刻印'],
        ['神造锻冶','锤炼神造兵装、灵基外装与神殿礼装'],['境界门扉','划分内外神域、封锁通行与守护门户'],
        ['爱欲魅惑','牵引灵魂渴慕、支配情念与美之威光'],['梦境编织','出入众生梦境、构筑幻梦与安眠封印'],
        ['狂乱威怖','剥夺敌方理性、播撒恐慌或狂化祝福'],['医神净愈','消弭疫病诅咒、修补灵核与延续寿数'],
        ['诗乐调律','以神代音律与颂歌改写心象强化灵基'],['供奉受肉','聚拢祭祀信仰，直接转化为真以太神力'],
        ['黄金财宝','聚敛大地贵金属、祝圣宝库与昌隆国运'],['边疆远航','庇护跨越未知外海与世界尽头的船队']
      ]
    },
    concept: {
      title: '概念池 · 法则纹理',
      cap: 2,
      ranked: true,
      items: [
        ['创生胎动','自原初泥淖或虚无中塑形生灵与器物'],['终末解体','令腐朽时代、器物或盟约归于崩解'],
        ['因果逆转','先锚定必然结果，再倒推补足过程'],['境界隔绝','在表里、生死、内外间立下绝对断层'],
        ['永恒停滞','拒绝流变衰老，将事物固定于全盛刹那'],['流转轮回','推动四季、生死与盛衰不断更迭循环'],
        ['净罪肃清','判定异端污秽并予以概念层面的抹消'],['灾厄禁忌','触犯神圣戒律时自动降下的腐败厄运'],
        ['黎明开辟','划破混沌长夜、开启新纪元纹理之理'],['黄昏终幕','令旧时代威光与秩序缓缓沉入暮色'],
        ['绝对真实','粉碎一切幻术伪装，强制显露真名本相'],['隐秘遮断','从世界观测与认知中抹去存在痕迹'],
        ['献身奇迹','以自身灵基磨损换取越阶的事象改写'],['复仇清算','按所受损害与怨念等倍返还的报应'],
        ['调和均衡','平抑过剩魔力与极端冲突，回归中庸'],['混沌原初','消融既有秩序，使空间退回高魔力态'],
        ['虚数潜航','干涉非实存虚数空间，实行潜伏转移'],['记录铭刻','将历史事迹固定为不可篡改的灵基记录'],
        ['忘却洗涤','洗去痛楚、执念或知见，令灵魂归白'],['神话试炼','设下唯有跨越者方能升华灵格的试炼']
      ]
    },
    authority_machine: {
      title: '机神 · 行星管理权能池',
      cap: 2,
      ranked: true,
      items: [
        ['对界雷霆','统合诸机神权能、击穿空间障壁的肃清雷击'],['大海渊统括','行星水圈环境控制与超高压水体障壁'],
        ['丰穰炉心','散布神代真以太粒子，高速重构损毁真体'],['神造兵装锻造','展开天球工房，铸造对神礼装与概念武装'],
        ['万象军略演算','观测战场因果流向，构筑绝对防卫术式'],['心智波调律','广域改写生灵认知频率，诱发畏怖或狂热'],
        ['月神轨道狙击','自高空天球锁定目标，降下星间收束光矢'],['冥界灵基收纳','回收损毁灵核与魂魄，展开不可视隐匿领域'],
        ['境界航路开辟','跨越星间与异界断层的超高速航行权能'],['恒星热光净除','降下高热日轮光辉，强制抹消疫病与异物'],
        ['神殿基盘编纂','维护都市级神域结界并增幅从属神灵基'],['破坏机能解放','解除真体出力限制，化作纯粹歼灭兵器'],
        ['睿智火种授予','向人类分予神代技术基盘与魔力炉火'],['局地刻限回卷','微幅干涉局地时间轴，修正观测与因果误差'],
        ['天球重力锚定','改变局地重力方向，压制飞行神秘与浮游体'],['对肃正障壁','拒绝非神代神秘干涉的多重机神概念装甲']
      ]
    },
    phantasmal_dragon: {
      title: '龙种 · 炉心与龙威特性池',
      cap: 2,
      ranked: false,
      items: [
        ['龙之炉心','体内具备独立魔力炉心，呼吸本身即生成真以太'],['真以太吐息','喷涌高密度神代魔力光流，直接烧却表层纹理'],
        ['龙鳞概念障壁','非具备屠龙逸话或同格神秘的攻击无法伤及'],['恶龙财宝诅咒','盘踞受诅黄金或秘宝，将执念化作概念防壁与灾厄'],
        ['未知领域掘进','向星之内海与境界断层深处穿行开拓的龙翼'],['灵脉鲸吞','盘踞大地灵脉中枢，将整条地脉魔力纳为己用'],
        ['龙核活性再生','只要核心炉心未碎，缺损躯体即可凭魔力重构'],['龙种威压','各阶位顶点的存在感，令下位魔兽与凡俗冻结'],
        ['天象雷云随行','巡航轨迹自发引动暴风、落雷与大气魔力沸腾'],['龙血祝圣诅咒','其血既赋予沐浴者不坏铠肤，亦伴随猛毒变质'],
        ['神代魔眼','视线本身即构成高阶魔术行使，冻结敌方回路'],['幻想结晶遗骸','褪下的鳞牙皆蕴藏高次神秘，可作最高位礼装']
      ]
    },
    phantasmal_fairy: {
      title: '妖精 · 氏族与乐园特性池',
      cap: 2,
      ranked: false,
      items: [
        ['妖精眼','看穿谎言、恶意与灵魂色泽的无垢视界'],['妖精领域','将周遭空间覆写为自身心象的自然庭园'],
        ['星之吐息锻造','以星之内海光辉锤炼圣剑或神造级礼装'],['星球触觉同调','作为自然延伸体直接呼唤风、水与花木协力'],
        ['迷途幻雾','编织令现代观测与方向感失效的境界浓雾'],['春之歌谣','以古老妖精歌咏抚平创伤并催发荒土抽枝'],
        ['镜面水影折跃','借湖面、雨洼或镜面实行瞬间空间折跃'],['翅翼磷粉','撒落令生灵陷入甘美安眠或幻梦的微光粉尘'],
        ['氏族纹章加护','承袭风、土、翅、牙、镜、雨氏族的固有秘术'],['妖精幻惑戏法','将枯叶石子短暂变为黄金礼装的幻惑神秘'],
        ['内海门扉通行','保有退避回星之内海门扉的乐园妖精凭证'],['净垢抗性','纯净灵基对寻常咒毒与污秽具备天然排斥力']
      ]
    },
    phantasmal_elemental: {
      title: '精灵 · 星球触觉特性池',
      cap: 2,
      ranked: false,
      items: [
        ['盖亚触觉延伸','受星球抑止力支使，局部改写地表自然现象'],['无形元素受肉','躯体由纯粹风、水、光雾构成，物理打击无效'],
        ['灵脉潜航瞬移','潜入大地灵脉网络实行远距离瞬间移动'],['真以太覆写','令周遭大气重返神代高浓度真以太状态'],
        ['局地天象具现','无需魔术基盘，随心意唤起细雨、微风或霜华'],['清净圣域结界','张开拒绝人类文明污染与恶意踏入的自然结界'],
        ['星光灵核修复','沐浴月光或浸入灵泉时高速修补灵基损耗'],['大地记忆读取','自岩层、古树与水脉中读取远古残留的记录'],
        ['自然依附不坏','只要所寄宿的山川湖海未灭便不会真正消亡'],['花木迷宫构筑','令原生林木藤蔓自发交错，困锁擅闯禁域者'],
        ['污秽残滓涤净','洗去土地淤积的死灵怨念与魔术实验污染'],['澄水千里映照','借静水表面映出远方灵脉节点上的景象']
      ]
    },
    phantasmal_beast: {
      title: '兽类 · 魔兽神兽特性池',
      cap: 2,
      ranked: false,
      items: [
        ['神秘外皮','缠绕神代神秘，现代火器与常规魔术无法穿透'],['石化魔眼','视线交汇间将目标自指尖起强制化作石像'],
        ['魔力咆哮','震碎周遭魔术基盘并令听闻者回路一时麻痹'],['影缝潜行','潜入森林暗影与地脉裂隙，彻底遮断自身气息'],
        ['神代瘴毒','散播令草木枯萎、侵蚀生灵灵基的原初毒雾'],['灵肉活性再生','非针对其传承弱点的神秘贯穿灵核则迅速愈合'],
        ['疾风奔袭','踏风雷而行，爆发超越视觉捕捉极限的神速'],['捕食者直感','凭野性本能提前察觉杀意、陷阱与因果锁定'],
        ['群栖魔兽统率','作为上位种号令周遭下位魔兽协同围猎'],['认知迷彩','扭曲凡人常识判定，在现代都市亦不被察觉'],
        ['概念撕裂牙爪','附着高密度魔力，可正面抓碎结界与灵体'],['灾厄前兆显现','现身之地自然伴随风暴、浓雾或地鸣等异变']
      ]
    },
    vampire_ta: {
      title: '真祖 · 星球触觉异能池',
      cap: 2,
      ranked: false,
      items: [
        ['空想具现化','借星球触觉权限，凭心象直接改写局部自然'],['星之支援','获抑止力后援，将灵格压制性上调至敌方之上'],
        ['千年城锁链','自虚空唤出拘束空间与神秘的千年城金锁'],['黄金魅惑魔眼','虹与黄金交织的最高位魔眼，直视者心智受制'],
        ['极夜冰河具现','一念间令气温骤降，将地表覆写为严冬冻土'],['大气断层斩击','抽空局部大气，凭空制造斩裂万物的真空断层'],
        ['原初纯血灵肉','与自然界一体的无瑕躯体，不随岁月产生劣化'],['受血血统支配','对分受真祖血脉的死徒拥有先天的灵格压制'],
        ['吸血冲动枷锁','常时以大半力量自我封印，解放时出力激增'],['音速大气跃迁','无视物理惯性与重力束缚，于夜幕下高速驰骋'],
        ['森罗植物暴走','唤醒深层植物根系，瞬息吞没建筑与结界'],['月下无尽供魔','沐浴月光时自星球直接汲取近乎无限的真以太']
      ]
    },
    vampire_da: {
      title: '死徒 · 血戒与诅咒异能池',
      cap: 2,
      ranked: false,
      items: [
        ['诅咒逆行再生','并非治愈创伤，而是将肉体时间回卷至负伤前'],['影之使魔军势','将自身血液与黑影化作猎犬、鸦群或荆棘使魔'],
        ['凝血概念礼装','压缩高密度咒血锻造贯穿结界的赤红武装'],['死徒血裔侵蚀','经獠牙注入诅咒，将猎物逐步转化为下位死徒'],
        ['月下静谧猎场','夜间展开隔绝外界声光与魔术探测的封闭结界'],['红雾化形潜行','肉体散作淡红夜雾穿过门隙、铁栅或物理封锁'],
        ['鲜血记忆承继','自吸食的血液中读取对方封存的记忆与魔术'],['下位死徒统御','对分受自身血液的血裔拥有绝对生杀支配权'],
        ['心脏异位秘匿','将灵核要害移藏于异位或血匣以规避即死打击'],['束缚之魔眼','视线交汇间冻结猎物神经传递与魔术回路运转'],
        ['百代蓄血炉心','将数百年积蓄的生命力转化为庞大魔力炉'],['异界工坊结界','在古堡或地下构筑扭曲空间距离的死徒领地']
      ]
    },
    attendant_envoy: {
      title: '神使 · 神意代行与礼装池',
      cap: 2,
      ranked: false,
      items: [
        ['天使概念礼装','无自我、仅遵单一神意机能运转的高次自律概念礼装'],['神域权能代行','身处所奉主神神域内时，获准代行部分权能'],
        ['神言强制戒律','传达神明意志，对违背盟约者降下强制束缚'],['圣别净化辉光','涤荡死灵、恶灵与混沌污秽的高纯度神气光辉'],
        ['以太兵装展开','展开魔力编织的羽翼或神气外装，实行高空制压'],['英灵魂魄引导','甄选地上勇者灵魂并将其引渡至神座殿堂'],
        ['禁域门扉守护','镇守圣所与表里世界交界，排斥未获神许者'],['主神天罚请降','以自身灵基为道标，引导一次主神的远距轰击'],
        ['神谕千里观测','借主神视界俯瞰远方战局与灵脉异变'],['神造不朽躯壳','以神代泥土、神铁或纯粹以太塑造的不老躯体'],
        ['集团灵基同调','与同谱系神使共享感官、魔力与战术演算网络'],['冥府境界通行','持有自由往返生者地表与冥界深渊的神座信物']
      ]
    },
    attendant_demigod: {
      title: '半神 · 神血灵格池',
      cap: 2,
      ranked: false,
      items: [
        ['高阶神性适性','体内流淌浓厚神血，天生具备高对魔力与神格资格'],['神代刚毅肉体','天生超越人类物种极限的筋力、耐久与生命力'],
        ['神造兵装解放','获准真名解放父神或母神赐予的神造武具'],['对幻想种武艺','专为讨伐魔兽、龙种与神敌而磨砺的极意武技'],
        ['宿命英雄加护','背负神话试炼时幸运判定与逆境突破力显著上升'],['神气魔力放出','将神代魔力化作烈焰、雷光或暴风缠绕兵刃轰出'],
        ['不屈战斗续行','即便承受濒死重创仍能凭神血意志继续奋战'],['诸神祝圣外装','身披神明赐予的不坏狮皮、黄金铠或护符礼装'],
        ['试炼灵基升华','每跨越一重强敌或厄难，灵基强度随之凝固攀升'],['半神威光震慑','解放血脉威压，瞬间瓦解敌军战意与魔兽凶性'],
        ['白刃生死直感','在极速交锋刹那直觉洞悉最有利的攻防轨迹'],['神系遗迹共鸣','踏入血缘所属神系的古神殿与灵脉时魔力倍增']
      ]
    },
    attendant_construct: {
      title: '神造人间 · 神造兵装池',
      cap: 2,
      ranked: false,
      items: [
        ['变容（神气调配）','依战况自由重配筋力、耐久、敏捷等灵基参数'],['对神拘束锁链','对神性越高者束缚力越强的对神概念武装'],
        ['星球共振感知','与大地及大气同调，超远距捕捉魔力与杀意波动'],['神造泥土重构','汲取地脉魔力即可将损毁躯体如初重塑'],
        ['神铁炉心驱动','体内嵌合诸神锻造的炉心，恒定输出高纯度魔力'],['对肃正概念外装','拒绝常规魔术与物理法则干涉的神造躯壳'],
        ['兵器形态展开','可将四肢或发丝直接化作无铭神代刀枪群'],['复合神性回路','融合多位主神赐予的术式与权能碎片运转'],
        ['灵脉直结炮击','扎根大地灵脉，将周遭魔力收束为对城光炮'],['无心自律战斗','即便意识受损仍能依神授使命精准歼敌'],
        ['民之睿智习得','接触人类社会后可迅速理解并模仿万般技艺'],['抑止力代行适性','与人理或星球抑止力波长契合，关键时获额外供魔']
      ]
    },
    attendant_beast: {
      title: '圣兽 · 神座随侍池',
      cap: 2,
      ranked: false,
      items: [
        ['神座随侍灵格','受主神神性与信仰供奉维系的高位神兽灵基'],['概念不坏外皮','缠绕神明祝圣防壁，非神造兵装难以伤及分毫'],
        ['拟人化形显现','可收敛庞大兽躯，化作人形使者姿态行走现世'],['天雷风暴蹄音','奔行踏空之际自然卷起雷云、烈风与气压冲击'],
        ['神域禁足结界','以自身为中心张开重力或谜题结界封锁闯入者'],['真以太咆哮','吐出高浓度神代魔力洪流，正面击溃魔术防线'],
        ['清净灵气祓除','现身之处自然驱散疫病、死灵怨气与土地污染'],['主神威光分流','危急之际短暂借用所侍主神的一缕权能余波'],
        ['灵脉踏破疾驰','顺大地灵脉高速驰骋，搭载主君跨越山海异界'],['善恶灵魂嗅觉','凭灵魂波长一眼辨明来者是否怀有恶意或虚言'],
        ['神谕梦境传达','潜入祭司或契约者梦境，代主神传递启示警告'],['丰穰生机延展','足迹所至荒土苏生、灵泉涌现，活化衰败地脉']
      ]
    },
    attendant_priest: {
      title: '神官 / 巫女 · 祭祀与秘迹池',
      cap: 2,
      ranked: false,
      items: [
        ['天使遗骸礼装','封存天使残片的概念礼装，解放时执行圣别与神罚机能'],['神明凭依降神','以锻炼无垢的肉体为器，短暂迎请一缕神意代行'],
        ['临时神域构筑','在灵脉节点设立祭坛，局部压制现代人理排斥'],['古神代祝词','不经现代魔术基盘，直接借神明契约发动高速神言'],
        ['洗礼咏唱净除','针对死徒、死灵与凭依恶灵实行强制升华抹消'],['水镜星占神谕','借祭坛水镜或天象观测，预读未来数日吉凶分歧'],
        ['信仰魔力转换','将圣所积蓄的祈愿与供奉转化为洁净魔力供给'],['禁锢结界编织','以神代绳结、圣钉或刻印构筑封锁妖魔的多重结界'],
        ['对魔礼装祝圣','为凡俗兵刃短暂赋予对魔兽、对死灵的概念杀伤'],['乱流灵脉镇抚','调律暴走或淤塞的大地灵脉，平息局地灵异灾变'],
        ['亡魂镇魂引渡','安抚滞留现世的残存思念与怨灵，导归冥府轮回'],['形代咒诅移转','以圣遗物或祝圣形代替同伴承受一次致命诅咒']
      ]
    }
  };

  const PHEN2AUTH = {
    '天顶落雷':'天穹雷霆','雷暴云海':'天穹雷霆','暴风海眼':'暴风乱流','撕裂龙卷':'暴风乱流',
    '无风死寂':'苍穹大气','季风洋流':'苍穹大气','地脉震荡':'大地母胎','地壳轰鸣':'山岳不动',
    '地心熔火':'净火熔岩','燎原山火':'净火熔岩','覆岸海啸':'沧海渊流','朔望大潮':'沧海渊流',
    '改道洪流':'霖雨江河','地脉灵泉':'霖雨江河','焦土大旱':'焦土枯渴','黑日蚀光':'太阳炎威',
    '白夜极昼':'太阳炎威','赤月蚀变':'太阴潮汐','极光天幕':'原初光明','天外星坠':'星辰运行',
    '永夜暗幕':'原初夜幕','境界浓雾':'境界浓雾','冻土吹雪':'凛冬永冻','荒原麦浪':'丰穰芽吹'
  };
  const PHEN_MAP = {
    '天穹雷霆':['天顶落雷','雷暴云海'],'对界雷霆':['天顶落雷','雷暴云海'],
    '暴风乱流':['暴风海眼','撕裂龙卷'],'苍穹大气':['无风死寂','季风洋流'],
    '大地母胎':['地脉震荡'],'山岳不动':['地壳轰鸣'],'丰穰炉心':['荒原麦浪'],
    '净火熔岩':['地心熔火','燎原山火'],'沧海渊流':['覆岸海啸','朔望大潮'],'大海渊统括':['覆岸海啸','朔望大潮'],
    '霖雨江河':['改道洪流','地脉灵泉'],'焦土枯渴':['焦土大旱'],
    '太阳炎威':['黑日蚀光','白夜极昼'],'恒星热光净除':['白夜极昼','黑日蚀光'],
    '太阴潮汐':['赤月蚀变','朔望大潮'],'原初光明':['极光天幕'],'星辰运行':['天外星坠'],'月神轨道狙击':['天外星坠'],
    '原初夜幕':['永夜暗幕'],'境界浓雾':['境界浓雾'],'凛冬永冻':['冻土吹雪'],'丰穰芽吹':['荒原麦浪']
  };
  const AUTH_RANKS = ['C', 'B', 'A', 'A+', 'A++', 'A+++'];

  const dv = {
    bg: 'avalon-tower',
    type: '神明',
    sub: '神明',
    activePoolTab: 'authority_nature',
    fields: {
      name: '', gender: '女', era: '', look: '', persona: '',
      pantheon: '美索不达米亚', deityRank: '主神', deityForm: DEITY_FORMS_STD[0].full, truebody: '', divineRegalia: '',
      raceRank: '神兽级 · 纯血真龙', dragonOrigin: DRAGON_ORIGINS[0], habitat: '', manifestForm: PHANTASMAL_FORMS[0], ability: '',
      lineage: FAIRY_LINEAGES[0], clan: '', fairyState: FAIRY_STATES[0], purpose: '',
      vampTier: VAMP_TIERS_BY_SUB['真祖'][0], impulseState: VAMP_IMPULSES[0], territory: '', principle: '', special: '',
      god: '', attRank: '神使', vesselBind: ATT_VESSELS[0], precept: '', blessing: '',
      weak: '', power: '', notes: '', archivedTalents: ''
    },
    poolHand: {},
    poolSel: { subPhenomena: [] },
    poolRank: { derived: {} },
    greatAuths: [],
    showArchivedBox: false,
    openingMode: 'direct',
    genesisHint: ''
  };

  function dealSeven(poolKey) {
    const def = POOL_DEFS[poolKey];
    if (!def) return [];
    const src = def.items.slice();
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
      return dv.sub === '真祖' ? ['vampire_ta'] : ['vampire_da'];
    }
    if (dv.sub === '半神') return ['attendant_demigod'];
    if (dv.sub === '神造人间') return ['attendant_construct'];
    if (dv.sub === '圣兽') return ['attendant_beast'];
    if (dv.sub === '神官 / 巫女') return ['attendant_priest'];
    return ['attendant_envoy'];
  }

  function ensureValidDivineState() {
    const pools = getActivePoolsForCurrent();
    if (!pools.includes(dv.activePoolTab)) dv.activePoolTab = pools[0];
    pools.forEach(pk => {
      if (!dv.poolSel[pk]) dv.poolSel[pk] = [];
      if (!dv.poolRank[pk]) dv.poolRank[pk] = {};
      if (!dv.poolHand[pk] || !dv.poolHand[pk].length) dv.poolHand[pk] = dealSeven(pk);
    });
    if (dv.type === '神明') {
      const forms = getDeityFormsForSub(dv.sub);
      if (!forms.some(o => o.full === dv.fields.deityForm)) dv.fields.deityForm = forms[0].full;
    } else if (dv.type === '幻想种') {
      const rks = PHANTASMAL_RANKS[dv.sub] || [];
      if (rks.length && !rks.includes(dv.fields.raceRank)) dv.fields.raceRank = rks[0];
    } else if (dv.type === '吸血种') {
      const vts = VAMP_TIERS_BY_SUB[dv.sub] || VAMP_TIERS_BY_SUB['死徒'];
      if (!vts.includes(dv.fields.vampTier)) dv.fields.vampTier = vts[0];
    }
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

    if (f.name) L.push(`姓名 / 神名：${f.name}`);
    if (f.gender) L.push(`性别：${f.gender}`);
    if (f.era) L.push(`时代 / 地域：${f.era}`);
    if (f.look) L.push(`外貌：${f.look}`);
    if (f.persona) L.push(`性格：${f.persona}`);

    if (dv.type === '神明') {
      if (f.pantheon) L.push(`神系 / 地域：${f.pantheon}`);
      if (f.deityRank) L.push(`神格位阶（职位）：${f.deityRank}`);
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
      if (f.vampTier) L.push(`血统世代：${f.vampTier}`);
      if (f.impulseState) L.push(`吸血冲动状态：${f.impulseState}`);
      if (f.territory) L.push(`潜伏领地 / 谱系：${f.territory}`);
      if (dv.sub === '死徒二十七祖' && f.principle) L.push(`原理血戒 / 固有结界：${f.principle}`);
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

    const validGA = dv.greatAuths.filter(g => g.name.trim());
    if (validGA.length) {
      L.push('大权能（自定义）：');
      validGA.forEach(g => {
        L.push(`- 名称：${g.name.trim()}${g.effect.trim() ? '｜效果：' + g.effect.trim() : ''}${g.note.trim() ? '｜补充：' + g.note.trim() : ''}`);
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

    if (dv.openingMode === 'genesis') {
      L.push('', '【开局倾向】');
      if (dv.genesisHint.trim()) L.push(`方向：${dv.genesisHint.trim()}`);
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
          <div class="av-bg-switcher" title="切换背景景观">
            <span>背景</span>
            ${BG_CHOICES.map(b => `<button type="button" class="av-bg-pill${dv.bg === b.id ? ' is-on' : ''}" data-dv-bg="${b.id}">${b.label}</button>`).join('')}
          </div>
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
              <input data-dv-static="gender" value="女" placeholder="女 / 男 / 无性 / 随灵基变化">
              <div class="cd-micro-chips">
                ${['女','男','无性','随灵基变化'].map(g => `<button type="button" class="cd-chip" data-dv-gender="${g}">${g}</button>`).join('')}
              </div>
            </div>
            <div class="cd-field">
              <label class="cd-field-label">时代与地域</label>
              <input data-dv-static="era" placeholder="如：神代乌鲁克 / 妖精历不列颠 / 千年城">
            </div>
            <div class="cd-field">
              <label class="cd-field-label">外貌特征</label>
              <input data-dv-static="look" placeholder="现界时的容貌、瞳色或装束特征">
            </div>
            <div class="cd-field span-2-md">
              <label class="cd-field-label">性格与行动原理</label>
              <input data-dv-static="persona" placeholder="言行举止、善恶尺度或无法妥协的原则">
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

      <!-- Module 3: 7-Card Tarot Gacha Pool + 4-Step Talent Sync -->
      <section class="cd-folio">
        <div class="cd-folio-head">
          <h4 class="cd-folio-title">星之内海 · 抽卡池</h4>
          <button type="button" class="cd-head-action" data-dv-redraw-top>↻ 重抽 7 张</button>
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

          <div class="cd-opening-grid">
            <button type="button" class="cd-opening-card is-on" data-dv-open="direct">
              <strong>序章自选开局</strong><span>第1轮写简短序章并给出五条推荐开局，时机 / 起点 / 身份 / 路线皆可自由定。</span>
            </button>
            <button type="button" class="cd-opening-card" data-dv-open="genesis">
              <strong>指定开局方向</strong><span>提前写明想进场的时机、起点或立场，第1轮按你的方向切入。</span>
            </button>
          </div>

          <div class="cd-field" data-dv-hint-wrap hidden style="margin-bottom:14px;">
            <label class="cd-field-label">序幕切入方向</label>
            <input type="text" data-dv-hint placeholder="可留空，如：从地表神秘衰退前夜或阿瓦隆苏醒写起">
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
    root.dataset.avBg = dv.bg;

    shell.querySelectorAll('[data-dv-exit]').forEach(b => b.addEventListener('click', closeAct3));
    shell.querySelectorAll('[data-dv-bg]').forEach(b => {
      b.addEventListener('click', () => {
        dv.bg = b.dataset.dvBg;
        root.dataset.avBg = dv.bg;
        shell.querySelectorAll('[data-dv-bg]').forEach(x => x.classList.toggle('is-on', x.dataset.dvBg === dv.bg));
      });
    });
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
    shell.querySelectorAll('[data-dv-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        dv.openingMode = btn.dataset.dvOpen;
        syncDivineLive();
      });
    });
    shell.querySelector('[data-dv-hint]').addEventListener('input', e => {
      dv.genesisHint = e.target.value;
      syncDivineLive();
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
        const prevSub = dv.sub;
        dv.sub = b.dataset.pickSub;
        if (dv.type === '神明眷属' && (!dv.fields.attRank || dv.fields.attRank === prevSub)) {
          dv.fields.attRank = dv.sub;
        }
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
            <label class="cd-field-label">神灵位格（神话内职责）</label>
            <div class="av-step-track">
              ${DEITY_RANKS.map(r => `<button type="button" class="av-step-btn${f.deityRank === r ? ' is-on' : ''}" data-set-f="deityRank" data-v="${r}">${r}</button>`).join('')}
            </div>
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
      const vTiers = VAMP_TIERS_BY_SUB[dv.sub] || VAMP_TIERS_BY_SUB['死徒'];
      const tierLabel = dv.sub === '真祖' ? '真祖灵格刻度' : (dv.sub === '死徒二十七祖' ? '二十七祖席位性质' : '死徒阶梯（月姬阶位）');
      specBody.innerHTML = `
        <div class="cd-field-grid">
          <div class="cd-field span-full">
            <label class="cd-field-label">${tierLabel}</label>
            <div class="av-step-track">
              ${vTiers.map(r => `<button type="button" class="av-step-btn${f.vampTier === r ? ' is-on' : ''}" data-set-f="vampTier" data-v="${r}">${r}</button>`).join('')}
            </div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">吸血冲动与夜行状态</label>
            <div class="av-step-track">
              ${VAMP_IMPULSES.map(r => `<button type="button" class="av-step-btn${f.impulseState === r ? ' is-on' : ''}" data-set-f="impulseState" data-v="${r}">${r}</button>`).join('')}
            </div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">潜伏领地与派阀谱系</label>
            <input data-dv-f="territory" value="${escAttr(f.territory)}" placeholder="如：千年城布伦史塔德 / 魔术都市异界工坊 / 极东隐匿领地">
            <div class="cd-micro-chips">
              ${['千年城正统','二十七祖派阀','魔术都市潜伏','圣堂追猎目标','孤高徘徊者'].map(t => `<button type="button" class="cd-chip${f.territory === t ? ' is-on' : ''}" data-set-f="territory" data-v="${t}">${t}</button>`).join('')}
            </div>
          </div>
          ${dv.sub === '死徒二十七祖' ? `
            <div class="cd-field span-full">
              <label class="cd-field-label">原理血戒 / 固有结界</label>
              <input data-dv-f="principle" value="${escAttr(f.principle)}" placeholder="血戒刻写的法则改窜内容，或固有结界的心象构造">
            </div>
          ` : ''}
          <div class="cd-field span-full av-grow-field">
            <label class="cd-field-label">异能、魔眼与使魔（选填）</label>
            <textarea rows="2" data-dv-f="special" placeholder="如空想具现化、黄金/束缚魔眼、影之使魔军势或诅咒逆行再生细节">${escHtml(f.special)}</textarea>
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
            <span>本源化身：<b>${escHtml(ph)}</b></span>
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
            <span>已锁定特性：</span>
            ${selArr.map(nm => `<span style="display:inline-flex;align-items:center;gap:4px;margin-right:6px;"><b>${escHtml(nm)}</b><button type="button" class="av-tag" data-remove-sel="${pk}" data-item="${escAttr(nm)}">×</button></span>`).join('')}
          </div>
        `;
      }
    }

    if (dv.type === '神明') {
      const chosenAuths = [
        ...(dv.poolSel.authority_nature || []),
        ...(dv.poolSel.authority_human || []),
        ...(dv.poolSel.authority_machine || [])
      ];
      const availPhen = Array.from(new Set(chosenAuths.flatMap(a => PHEN_MAP[a] || [])));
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
              <span class="av-tarot-foot">${on ? '✦ 已锁定' : `7 选 ${curDef.cap}`}</span>
            </button>
          `;
        }).join('')}
      </div>

      <div class="av-locked-tray">
        ${lockedSummaryRows || `<div style="font-size:12px;color:var(--av-muted);">点击上方 7 张灵基牌锁定词条（每池最多选 ${curDef.cap} 项；重抽不会清空已锁定词条）。</div>`}
        <div class="av-custom-draw-row">
          <div class="av-custom-draw-inline">
            <input class="av-ink-input" data-custom-card-in placeholder="自定义词条：输入后直接加入当前已选卡槽" style="font-size:12.5px!important;padding:3px 2px 4px!important;">
            <button type="button" class="av-tag" data-custom-card-add="${curPoolKey}">+ 加入已选</button>
          </div>
          <small style="font-size:11px;color:var(--av-muted);">抽选结果将自动写入下方登录预览</small>
        </div>
      </div>
    `;

    /* 4. Module 4: Restrictions, Weaknesses & Optional Extensions */
    const gaListHtml = dv.greatAuths.map((ga, idx) => `
      <div class="av-ga-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12px;font-weight:700;color:var(--av-ink);">
          <span>大权能 ${idx + 1}（仅 0 档神代本体可行使）</span>
          <button type="button" class="av-tag" data-del-ga="${idx}">移除</button>
        </div>
        <div class="cd-field-grid">
          <div class="cd-field"><label class="cd-field-label">概念名称</label><input data-ga-idx="${idx}" data-ga-k="name" value="${escAttr(ga.name)}" placeholder="如：国土创造 / 冥界开辟"></div>
          <div class="cd-field"><label class="cd-field-label">事象改写效果</label><input data-ga-idx="${idx}" data-ga-k="effect" value="${escAttr(ga.effect)}" placeholder="创生、消灭或改写何种世界规则"></div>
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
          <textarea rows="2" data-dv-f="power" placeholder="可留空，填写抽卡池之外确属该角色的固有设定或礼装">${escHtml(f.power)}</textarea>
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
        syncDivineLive();
      });
    });
    shell.querySelectorAll('[data-set-f]').forEach(btn => {
      btn.addEventListener('click', () => {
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
      if (!v) return;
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
      dv.greatAuths.push({ name: '', effect: '', note: '' });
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
    shell.querySelectorAll('[data-dv-open]').forEach(b => b.classList.toggle('is-on', b.dataset.dvOpen === dv.openingMode));
    const hw = shell.querySelector('[data-dv-hint-wrap]');
    if (hw) hw.hidden = dv.openingMode !== 'genesis';
    shell.querySelector('[data-dv-pre]').textContent = buildDivineRecordText();
  }

  /* ==================================================================
     PART B. #lb-gate — 异闻带登录 (Lostbelt Nocturnal Single-Column Studio)
     ================================================================== */
  const LB_PLACES = ['南欧', '西欧', '中亚', '中东', '非洲', '太平洋'];
  const LB_DEPTHS = [
    ['EX',  '偏离地球法则'],
    ['A++', '行星规则改写'],
    ['A+',  '神代仍未终结'],
    ['A',   '神秘支配地表'],
    ['B+',  '人理停滞受阻'],
    ['D',   '地表环境剧变'],
    ['E',   '历史轻微分歧'],
    ['不定','观测年代不明']
  ];
  const CRYPTER_RANKS = ['E', 'D', 'C', 'B', 'A', 'A+', 'A++', 'EX'];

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
    openingMode: 'direct',
    genesisHint: ''
  };

  function buildLostbeltRecordText() {
    const L = ['【异闻带登录】'];
    if (lb.mode === 'crypter') {
      const c = lb.crypter;
      L.push('类型：隐匿者');
      if (c.name) L.push(`姓名：${c.name}`);
      if (c.gender) L.push(`性别：${c.gender}`);
      if (c.age) L.push(`年龄：${c.age}`);
      if (c.look) L.push(`外貌：${c.look}`);
      if (c.origin) L.push(`起源：${c.origin}`);
      if (c.mq) L.push(`魔术回路·量：${c.mq}`);
      if (c.qq) L.push(`魔术回路·质：${c.qq}`);
      if (c.persona) L.push(`性格：${c.persona}`);
      if (c.idea) L.push(`理念：${c.idea}`);
      if (c.from) L.push(`出身：${c.from}`);
      if (lb.world.place) L.push(`所辖异闻带：${lb.world.place}`);
      if (c.servant) L.push(`从者：${c.servant}`);
      if (c.gs) L.push(`大令咒：${c.gs}（发动以生命为代价）`);
      if (c.notes) L.push(`补充说明：${c.notes}`);
    } else {
      const b = lb.being;
      L.push('类型：异闻带存在');
      L.push(`职阶：${b.cls}`);
      if (b.truename) L.push(`真名：${b.truename}`);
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
    L.push('', '-------------------------------------------------', '【异闻带情报】');
    L.push(`位置：${w.place || '南欧'}`);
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

    if (lb.openingMode === 'genesis') {
      L.push('', '【开局倾向】');
      if (lb.genesisHint.trim()) L.push(`方向：${lb.genesisHint.trim()}`);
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
          <div class="cd-opening-grid">
            <button type="button" class="cd-opening-card is-on" data-lb-open="direct">
              <strong>序章自选开局</strong><span>第1轮写简短序章并给出五条推荐开局，时机 / 起点 / 身份 / 路线皆可自由定。</span>
            </button>
            <button type="button" class="cd-opening-card" data-lb-open="genesis">
              <strong>指定开局方向</strong><span>提前写明想进场的时机、起点或立场，第1轮按你的方向切入。</span>
            </button>
          </div>
          <div class="cd-field" data-lb-hint-wrap hidden style="margin-bottom:14px;">
            <label class="cd-field-label">补充方向</label>
            <input type="text" data-lb-hint placeholder="可留空，如：从边境观测到潜航艇反应写起">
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
    shell.querySelectorAll('[data-lb-open]').forEach(btn => {
      btn.addEventListener('click', () => {
        lb.openingMode = btn.dataset.lbOpen;
        syncLostbeltLive();
      });
    });
    shell.querySelector('[data-lb-hint]').addEventListener('input', e => {
      lb.genesisHint = e.target.value;
      syncLostbeltLive();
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
          <label class="cd-field-label">异闻带深度</label>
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
                <input data-lb-c="gender" value="${escAttr(c.gender)}" placeholder="男 / 女">
                <div class="cd-micro-chips">
                  ${['男','女'].map(g => `<button type="button" class="cd-chip" data-set-c="gender" data-v="${g}">${g}</button>`).join('')}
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
                <input data-lb-b="gender" value="${escAttr(b.gender)}" placeholder="女 / 男 / 无性">
                <div class="cd-micro-chips">
                  ${['女','男','无性'].map(g => `<button type="button" class="cd-chip" data-set-b="gender" data-v="${g}">${g}</button>`).join('')}
                </div>
              </div>
              <div class="cd-field"><label class="cd-field-label">身高 / 体重</label><input data-lb-b="size" value="${escAttr(b.size)}" placeholder="如：170cm / 55kg"></div>
              <div class="cd-field span-full">
                <label class="cd-field-label">属性</label>
                <div class="cd-align-wrap">
                  <div class="cd-align-matrix">
                    ${['秩序','中立','混沌'].flatMap(l => ['善','中庸','恶'].map(g => {
                      const v = `${l}·${g}`;
                      return `<button type="button" class="cd-align-cell${b.align === v ? ' is-on' : ''}" data-set-b="align" data-v="${v}">${v}</button>`;
                    })).join('')}
                  </div>
                  <input data-lb-b="align" value="${escAttr(b.align)}" placeholder="点选左侧或手填">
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
    shell.querySelector('[data-lb-badge]').textContent = `${lb.world.place || '未知坐标'} · 深度 ${lb.world.depth || 'A'}`;
    shell.querySelectorAll('[data-lb-open]').forEach(b => b.classList.toggle('is-on', b.dataset.lbOpen === lb.openingMode));
    const hw = shell.querySelector('[data-lb-hint-wrap]');
    if (hw) hw.hidden = lb.openingMode !== 'genesis';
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
