/* ==========================================================================
   AKASHA · AUTHENTIC FGO IN-GAME SAINT GRAPH & MASTER PROFILE STUDIO (JS)
   Powered by unpacked FGO game assets in img/fgo-creator/ & img/fgo-ui/
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     1. Official FGO Class Metadata (Mapped to img/fgo-creator/*)
     ------------------------------------------------------------------ */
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

  /* Full-Bleed Official FGO Saint Graph Charagraphs (100% Unified FGO Art + Lv.90 Stats) */
  const SG_DB = {
    artoria:   { sg: 'img/fgo-creator/sg-saber-artoria.webp',      frame: 'saber',      atk: '11,221', hp: '15,150' },
    morgan:    { sg: 'img/fgo-creator/sg-berserker-morgan.webp',   frame: 'berserker',  atk: '12,193', hp: '13,005' },
    castoria:  { sg: 'img/fgo-creator/sg-caster-castoria.webp',    frame: 'caster',     atk: '10,546', hp: '14,406' },
    jalter:    { sg: 'img/fgo-creator/sg-avenger-jalter.webp',     frame: 'avenger',    atk: '13,244', hp: '11,761' },
    gil:       { sg: 'img/fgo-creator/sg-archer-gil.webp',         frame: 'archer',     atk: '12,280', hp: '13,097' },
    ishtar:    { sg: 'img/fgo-creator/sg-archer-ishtar.webp',      frame: 'archer',     atk: '12,252', hp: '13,965' },
    eresh:     { sg: 'img/fgo-creator/sg-lancer-eresh.webp',       frame: 'lancer',     atk: '10,343', hp: '16,065' },
    muramasa:  { sg: 'img/fgo-creator/sg-saber-muramasa.webp',     frame: 'saber',      atk: '11,675', hp: '14,246' },
    arcueid:   { sg: 'img/fgo-creator/sg-mooncancer-arcueid.webp', frame: 'mooncancer', atk: '11,516', hp: '14,625' },
    aoko:      { sg: 'img/fgo-creator/sg-foreigner-aoko.webp',     frame: 'foreigner',  atk: '11,761', hp: '14,250' },
    shiki:     { sg: 'img/fgo-creator/sg-saber-shiki.webp',        frame: 'saber',      atk: '10,721', hp: '15,465' },
    scathach:  { sg: 'img/fgo-creator/sg-lancer-scathach.webp',    frame: 'lancer',     atk: '11,375', hp: '14,825' },
    merlin:    { sg: 'img/fgo-creator/sg-caster-merlin.webp',      frame: 'caster',     atk: '10,546', hp: '14,259' },
    oberon:    { sg: 'img/fgo-creator/sg-pretender-oberon.webp',   frame: 'pretender',  atk: '11,831', hp: '13,252' },
    emiya:     { sg: 'img/fgo-creator/sg-archer-emiya.webp',       frame: 'archer',     atk: '9,398',  hp: '11,521' },
    cu:        { sg: 'img/fgo-creator/sg-lancer-cu.webp',          frame: 'lancer',     atk: '7,239',  hp: '9,593'  },
    jeanne:    { sg: 'img/fgo-creator/sg-ruler-jeanne.webp',       frame: 'ruler',      atk: '9,593',  hp: '16,500' },
    mash:      { sg: 'img/fgo-creator/sg-shielder-mash.webp',      frame: 'shielder',   atk: '8,730',  hp: '12,877' },
    okita:     { sg: 'img/fgo-creator/sg-saber-okita.webp',        frame: 'saber',      atk: '12,068', hp: '13,225' },
    melusine:  { sg: 'img/fgo-creator/sg-lancer-melusine.webp',    frame: 'lancer',     atk: '12,154', hp: '14,114' },
    waver:     { sg: 'img/fgo-creator/sg-caster-waver.webp',       frame: 'caster',     atk: '10,598', hp: '14,259' },
    ciel:      { sg: 'img/fgo-creator/sg-mooncancer-ciel.webp',    frame: 'mooncancer', atk: '11,607', hp: '14,437' },
    alice:     { sg: 'img/fgo-creator/sg-caster-alice.webp',       frame: 'caster',     atk: '10,962', hp: '13,965' },
    soujuurou: { sg: 'img/fgo-creator/sg-berserker-soujuurou.webp',frame: 'berserker',  atk: '10,299', hp: '10,125' },
    hakuno:    { sg: 'img/fgo-creator/sg-mooncancer-hakuno.webp',  frame: 'mooncancer', atk: '9,126',  hp: '12,375' },
    nobu:      { sg: 'img/fgo-creator/sg-avenger-nobu.webp',       frame: 'avenger',    atk: '12,641', hp: '11,761' },
    skadi:     { sg: 'img/fgo-creator/sg-caster-skadi.webp',       frame: 'caster',     atk: '10,753', hp: '14,406' },
    bazett:    { sg: 'img/fgo-creator/sg-alterego-bazett.webp',    frame: 'alterego',   atk: '11,971', hp: '13,907' },
    tiamat:    { sg: 'img/fgo-creator/sg-alterego-tiamat.webp',    frame: 'alterego',   atk: '12,068', hp: '15,000' }
  };

  const SAINT_GRAPHS = {
    '阿尔托莉雅·潘德拉贡': SG_DB.artoria,
    '阿尔托莉雅':          SG_DB.artoria,
    '呆毛王':              SG_DB.artoria,
    '摩根':                SG_DB.morgan,
    '阿尔托莉雅·Caster':   SG_DB.castoria,
    '阿尔托莉雅·卡斯特':   SG_DB.castoria,
    '术呆':                SG_DB.castoria,
    '贞德〔Alter〕':       SG_DB.jalter,
    '黑贞':                SG_DB.jalter,
    '吉尔伽美什':          SG_DB.gil,
    '金闪闪':              SG_DB.gil,
    '伊什塔尔':            SG_DB.ishtar,
    '弓凛':                SG_DB.ishtar,
    '远坂凛':              SG_DB.ishtar,
    '埃列什基伽勒':        SG_DB.eresh,
    '艾蕾':                SG_DB.eresh,
    '千子村正':            SG_DB.muramasa,
    '卫宫士郎':            SG_DB.muramasa,
    '爱尔奎特':            SG_DB.arcueid,
    '爱尔奎特·布伦史塔德': SG_DB.arcueid,
    'Archetype: Earth':    SG_DB.arcueid,
    '苍崎青子':            SG_DB.aoko,
    '青子':                SG_DB.aoko,
    '两仪式':              SG_DB.shiki,
    '斯卡哈':              SG_DB.scathach,
    '师匠':                SG_DB.scathach,
    '梅林':                SG_DB.merlin,
    '奥伯龙':              SG_DB.oberon,
    '卫宫':                SG_DB.emiya,
    '红A':                 SG_DB.emiya,
    '库·丘林':             SG_DB.cu,
    '库丘林':              SG_DB.cu,
    '贞德':                SG_DB.jeanne,
    '玛修·基列莱特':       SG_DB.mash,
    '玛修':                SG_DB.mash,
    '冲田总司':            SG_DB.okita,
    '妖精骑士兰斯洛特':    SG_DB.melusine,
    '美露莘':              SG_DB.melusine,
    '诸葛孔明〔埃尔梅罗Ⅱ世〕': SG_DB.waver,
    '埃尔梅罗二世':        SG_DB.waver,
    '韦伯·维尔维特':       SG_DB.waver,
    '希耶尔':              SG_DB.ciel,
    '谜之代行者C.I.E.L':   SG_DB.ciel,
    '久远寺有珠':          SG_DB.alice,
    '静希草十郎':          SG_DB.soujuurou,
    '岸波白野':            SG_DB.hakuno,
    '织田信长':            SG_DB.nobu,
    '斯卡哈·斯卡蒂':       SG_DB.skadi,
    '巴泽特':              SG_DB.bazett,
    '马纳南·麦克·利尔〔巴泽特〕': SG_DB.bazett,
    '提亚马特':            SG_DB.tiamat,
    '幼虫／提亚马特':      SG_DB.tiamat
  };

  const CANON_ROSTER = [
    { name: '阿尔托莉雅·潘德拉贡', sub: 'Fate/stay night', line: 'Fate/stay night · 第五次圣杯战争', note: '以剑阶现界冬木，守护契约御主', img: 'img/fgo-creator/thumb-saber-artoria.webp' },
    { name: '摩根',                sub: '妖精圆桌领域',    line: 'Fate/Grand Order · 妖精圆桌领域', note: '坐镇卡美洛白垩之城的冬之女王', img: 'img/fgo-creator/thumb-berserker-morgan.webp' },
    { name: '阿尔托莉雅·Caster',   sub: '妖精圆桌领域',    line: 'Fate/Grand Order · 妖精圆桌领域', note: '持选定之杖踏上巡礼的预言之子', img: 'img/fgo-creator/thumb-caster-castoria.webp' },
    { name: '贞德〔Alter〕',       sub: '邪龙百年战争',    line: 'Fate/Grand Order · 奥尔良特异点', note: '执黑旗与复仇之火现界的龙之魔女', img: 'img/fgo-creator/thumb-avenger-jalter.webp' },
    { name: '吉尔伽美什',          sub: 'Fate/Zero',       line: 'Fate/Zero · 第四次圣杯战争',     note: '黄金英灵驻留冬木，俯瞰圣杯争夺', img: 'img/fgo-creator/thumb-archer-gil.webp' },
    { name: '伊什塔尔',            sub: '绝对魔兽战线',    line: 'Fate/Grand Order · 绝对魔兽战线', note: '凭依少女之躯现界乌鲁克的金星女神', img: 'img/fgo-creator/thumb-archer-ishtar.webp' },
    { name: '埃列什基伽勒',        sub: '绝对魔兽战线',    line: 'Fate/Grand Order · 绝对魔兽战线', note: '执掌冥界枪槛的冥府女主人',       img: 'img/fgo-creator/thumb-lancer-eresh.webp' },
    { name: '千子村正',            sub: '尸山血河舞台',    line: 'Fate/Grand Order · 下总国',       note: '凭依少年躯壳现界，只为锻出宿业一刀', img: 'img/fgo-creator/thumb-saber-muramasa.webp' },
    { name: '爱尔奎特',            sub: '月姬',            line: '月姬 -A piece of blue glass moon-', note: '千年城苏醒的真祖公主，踏入现代夜幕', img: 'img/fgo-creator/thumb-mooncancer-arcueid.webp' },
    { name: '苍崎青子',            sub: '魔法使之夜',      line: '魔法使之夜 · 1989年三咲町',       note: '久远寺邸寄宿的见习魔女，第五法继承者', img: 'img/fgo-creator/thumb-foreigner-aoko.webp' },
    { name: '两仪式',              sub: '空之境界',        line: '空之境界 · 1998年观布子市',       note: '身着和服夜行都市的直死之魔眼持有者', img: 'img/fgo-creator/thumb-saber-shiki.webp' },
    { name: '斯卡哈',              sub: '影之国',          line: 'Fate/Grand Order · 凯尔特影之国', note: '操使双枪与原初卢恩的影之国女王', img: 'img/fgo-creator/thumb-lancer-scathach.webp' }
  ];

  const SERVANT_PRESETS = [
    {
      label: '阿尔托莉雅',
      data: {
        's-class': 'Saber', 's-name': '阿尔托莉雅·潘德拉贡', 's-master': '待定',
        's-gender': '女', 's-height-weight': '154cm / 42kg', 's-alignment': '秩序·善',
        's-appearance': '金发碧眼，银蓝甲胄，手中圣剑缠绕风王结界。',
        's-personality': '清廉克制，重守骑士誓言。',
        's-origin-story': '古不列颠亚瑟王，拔出选王之剑统率圆桌骑士。',
        's-param-str': 'B', 's-param-end': 'B', 's-param-agi': 'B', 's-param-man': 'A', 's-param-luc': 'A+', 's-param-np': 'A++',
        'custom-servant-skill-name': '对魔力 A / 魔力放出 A',
        'custom-servant-skill-desc': '抵御现代魔术干涉，将庞大魔力灌入剑身爆发斩击。',
        's-np1-name': '誓约胜利之剑', 's-np1-rank': 'A++', 's-np1-type': '对城宝具',
        's-np1-desc': '星之内海锻造的圣剑，真名解放时化作光流席卷前方。'
      }
    },
    {
      label: '摩根',
      data: {
        's-class': 'Berserker', 's-name': '摩根', 's-master': '迦勒底御主',
        's-gender': '女', 's-height-weight': '170cm / 55kg', 's-alignment': '秩序·恶',
        's-appearance': '苍银长发与冰蓝眼眸，身披白黑礼袍，手执魔枪。',
        's-personality': '孤高冷彻，唯独对认定的伴侣与王土绝不退让。',
        's-origin-story': '异闻带妖精国不列颠的冬之女王，独自维持王都两千年。',
        's-param-str': 'C', 's-param-end': 'E', 's-param-agi': 'B', 's-param-man': 'EX', 's-param-luc': 'B', 's-param-np': 'EX',
        'custom-servant-skill-name': '湖之加护 C / 尽头之加护 A',
        'custom-servant-skill-desc': '展开支配领域的魔力潮汐，远程调用圣枪阵列。',
        's-np1-name': '已然无法抵达的理想乡', 's-np1-rank': 'EX', 's-np1-type': '对城宝具',
        's-np1-desc': '于白垩玉座唤起十二把圣枪齐射，粉碎领域内一切敌阵。'
      }
    },
    {
      label: '吉尔伽美什',
      data: {
        's-class': 'Archer', 's-name': '吉尔伽美什', 's-master': '待定',
        's-gender': '男', 's-height-weight': '182cm / 68kg', 's-alignment': '混沌·善',
        's-appearance': '金发赤瞳，身披黄金甲胄，背后泛起金色空间涟漪。',
        's-personality': '唯我独尊，赏识有趣与顽强的灵魂。',
        's-origin-story': '苏美尔乌鲁克之王，人类最古的英雄王。',
        's-param-str': 'B', 's-param-end': 'C', 's-param-agi': 'C', 's-param-man': 'B', 's-param-luc': 'A', 's-param-np': 'EX',
        'custom-servant-skill-name': '黄金律 A / 单独行动 A+',
        'custom-servant-skill-desc': '坐拥世间万宝原型，脱离御主魔力仍可自由现界。',
        's-np1-name': '天地乖离开辟之星', 's-np1-rank': 'EX', 's-np1-type': '对界宝具',
        's-np1-desc': '乖离剑旋转切裂空间断层，解放切开天地的创世洪流。'
      }
    },
    {
      label: '黑贞',
      data: {
        's-class': 'Avenger', 's-name': '贞德〔Alter〕', 's-master': '待定',
        's-gender': '女', 's-height-weight': '159cm / 44kg', 's-alignment': '混沌·恶',
        's-appearance': '银白长发与金瞳，披暗黑甲胄，执邪龙黑旗与长剑。',
        's-personality': '锋芒毕露、口是心非。',
        's-origin-story': '由圣杯寄托的怨念编织而成的「龙之魔女」灵基。',
        's-param-str': 'A', 's-param-end': 'C', 's-param-agi': 'A', 's-param-man': 'A+', 's-param-luc': 'E', 's-param-np': 'A+',
        'custom-servant-skill-name': '自我改造 EX / 龙之魔女 EX',
        'custom-servant-skill-desc': '以复仇黑焰重锻灵核锋芒，统御火刑诅咒。',
        's-np1-name': '咆哮吧，吾之愤怒', 's-np1-rank': 'A+', 's-np1-type': '对军宝具',
        's-np1-desc': '将怨念凝作漆黑枪林贯穿敌阵，再以业火焚尽。'
      }
    },
    {
      label: '伊什塔尔',
      data: {
        's-class': 'Archer', 's-name': '伊什塔尔', 's-master': '待定',
        's-gender': '女', 's-height-weight': '159cm / 47kg', 's-alignment': '秩序·善',
        's-appearance': '黑发双马尾与赤金双眸，驾驭黄金巨弓天舟马安娜。',
        's-personality': '骄矜自信，偶尔流露凭依少女的认真与心软。',
        's-origin-story': '美索不达米亚神话的丰饶与金星女神，以拟似从者现界。',
        's-param-str': 'B', 's-param-end': 'B', 's-param-agi': 'B', 's-param-man': 'EX', 's-param-luc': 'A', 's-param-np': 'A++',
        'custom-servant-skill-name': '魔力放出（宝石）A+ / 单独行动 A',
        'custom-servant-skill-desc': '将神代魔力封入宝石随时引爆，可独自飞行机动。',
        's-np1-name': '山脉震撼明星之薪', 's-np1-rank': 'A++', 's-np1-type': '对山宝具',
        's-np1-desc': '跃升金星概念高度，将金星神力装填于马安娜轰击大地。'
      }
    },
    {
      label: '梅林',
      data: {
        's-class': 'Caster', 's-name': '梅林', 's-master': '单独显现',
        's-gender': '男', 's-height-weight': '178cm / 68kg', 's-alignment': '秩序·善',
        's-appearance': '银白长发，身披繁花白袍，手持法杖与圣剑礼装。',
        's-personality': '轻快超然，习惯旁观人世兴衰。',
        's-origin-story': '梦魔与人类混血的宫廷魔术师，幽居于星之内海高塔。',
        's-param-str': 'B', 's-param-end': 'E', 's-param-agi': 'D', 's-param-man': 'A', 's-param-luc': 'C', 's-param-np': 'C',
        'custom-servant-skill-name': '幻术 A / 千里眼 EX',
        'custom-servant-skill-desc': '铺展惑乱五感的花海幻术，并能洞悉当下的远方景象。',
        's-np1-name': '永世隔绝的理想乡', 's-np1-rank': 'C', 's-np1-type': '结界宝具',
        's-np1-desc': '在现世重现阿瓦隆花海高塔，持续供给魔力与恢复。'
      }
    }
  ];

  const MAGUS_PRESETS = [
    {
      label: '时钟塔学生',
      data: {
        'p-name': '久世苍真', 'p-gender': '男', 'p-age': '19', 'p-body': '匀称',
        'p-look': '',
        'p-origin': '映射', 'p-circuit-quantity': 'B级 (30-49条)', 'p-circuit-quality': 'A级 (最高等级/异质 - Abnormal)',
        'p-persona': '冷静审慎，凡事先留退路。',
        'p-idea': '看清代价，再去触碰神秘。',
        'p-birth': '时钟塔降灵科支流',
        'p-notes': '受师门指派前往灵脉异变地实地调查。'
      },
      magic: [{ name: '影缝', desc: '借地面倒影短暂迟滞目标行动，维持过久会灼伤视神经。' }],
      item: [{ name: '白银怀表「雾钟」', desc: '内封一次性结界偏折刻印，可偏转单次致命魔力冲击。' }]
    },
    {
      label: '阿特拉斯院',
      data: {
        'p-name': '拉蒂亚', 'p-gender': '女', 'p-age': '18', 'p-body': '纤细',
        'p-look': '',
        'p-origin': '分割', 'p-circuit-quantity': 'D级 (1-9条)', 'p-circuit-quality': 'B级 (优秀)',
        'p-persona': '理性寡言，求知欲极强。',
        'p-idea': '回路不足，就用演算补齐。',
        'p-birth': '阿特拉斯院炼金术师',
        'p-notes': '擅长分割思考（3并列）与神经加速。'
      },
      magic: [{ name: '分割思考', desc: '拆出三条独立思绪同步演算战局与术式破绽。' }],
      item: [{ name: '黑曜棱镜', desc: '辅助测算魔力流向的便携炼金礼装。' }]
    },
    {
      label: '冬木少年',
      data: {
        'p-name': '白石朔', 'p-gender': '男', 'p-age': '17', 'p-body': '精悍',
        'p-look': '',
        'p-origin': '剑', 'p-circuit-quantity': 'C级 (10-29条)', 'p-circuit-quality': 'C级 (凡庸/平均)',
        'p-persona': '执拗认真，遇事容易逞强。',
        'p-idea': '先把眼前的人护住再说。',
        'p-birth': '地方隐居魔术师养子',
        'p-notes': '只学过基础的构造把握与物质强化。'
      },
      magic: [{ name: '物质强化', desc: '向器物注入魔力强固结构，超负荷会灼伤双臂神经与拟似回路。' }],
      item: [{ name: '结界铜钉', desc: '四枚刻有驱人暗示的铜钉，可布下简易预警线。' }]
    }
  ];

  const state = {
    openingMode: 'direct',
    genesisHint: '',
    forcedSource: 'auto'
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const val = (id) => (document.getElementById(id)?.value || '').trim();

  function setInputValue(id, v, sectionId) {
    const el = document.getElementById(id);
    if (!el) return;
    const strVal = String(v ?? '');
    if (el.tagName === 'SELECT' && strVal && !Array.from(el.options).some(o => o.value === strVal || o.text === strVal)) {
      el.add(new Option(strVal, strVal));
    }
    el.value = strVal;
    if (sectionId && strVal.trim()) window.__lastFilledSection = sectionId;
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function parseParamRank(raw) {
    const s = String(raw || '').trim().toUpperCase();
    if (!s) return { base: 'B', mod: '' };
    if (s.startsWith('EX')) return { base: 'EX', mod: '' };
    const m = s.match(/^([EDCBA])(\+{1,3}|-)?$/);
    if (m) return { base: m[1], mod: m[2] || '' };
    return { base: 'B', mod: '' };
  }

  function scoreParamRank(raw) {
    const { base, mod } = parseParamRank(raw);
    const baseMap = { E: 1.35, D: 2.25, C: 3.2, B: 4.15, A: 5.05, EX: 6.0 };
    const modMap = { '-': -0.24, '': 0, '+': 0.28, '++': 0.52, '+++': 0.76 };
    return Math.min(6.0, Math.max(1.0, (baseMap[base] || 3.2) + (modMap[mod] || 0)));
  }

  function getSelectedWorldInfo() {
    const r = document.querySelector('input[name="entry-world"]:checked') ||
              document.querySelector('input[name="servant-entry-world"]:checked');
    if (!r) return { short: '未选择', full: '（未选择）' };
    if (r.id === 'pick-custom') {
      const c = val('custom-timeline-entry');
      return {
        short: c ? '自定义：' + c.slice(0, 14) : '自定义',
        full: c ? `自定义：${c}` : '自定义（未填写）'
      };
    }
    const card = r.closest('.timeline-card');
    if (card) {
      const title = card.querySelector('h4')?.textContent.trim() || r.value || '已选世界线';
      const rawVal = (r.value || '').trim();
      const tl = (window.__tlChoiceOf && window.__tlChoiceOf(card)) || '';
      const cleanTitle = title.replace(/^里侧登录点\s*[·・]\s*/, '');
      const fullLines = [`世界线：${cleanTitle}`];
      if (rawVal && rawVal !== title && rawVal !== cleanTitle && !rawVal.includes('|')) {
        fullLines.push(`切入点：${rawVal}`);
      }
      if (tl) fullLines.push(`时间点：${tl}`);
      return {
        short: tl ? `${title} · ${tl}` : title,
        full: fullLines.join('\n')
      };
    }
    return { short: r.value || '已选世界线', full: r.value || '已选世界线' };
  }

  function getTalentRollSummary() {
    const roll = window.__TALENT_EXPORT__ ? window.__TALENT_EXPORT__() : { selected: [], custom: '' };
    const selected = Array.isArray(roll.selected) ? roll.selected : [];
    const custom = (roll.custom || '').trim();
    const count = selected.length + (custom ? 1 : 0);
    const lines = selected.map(t => {
      const rating = t.rating ? ` · ${t.rating}` : '';
      return `- 【${t.step}${rating}】${t.name}\n  ${t.summary || ''}`.trim();
    });
    if (custom) lines.push(`- 【自定义】\n  ${custom}`);
    return {
      count,
      pillText: count > 0 ? `已选 ${count} 项` : '未抽卡',
      text: lines.length ? lines.join('\n\n') : '（未抽卡）'
    };
  }

  function getOpeningGenesisBlock() {
    if (state.openingMode !== 'genesis') return [];
    const extra = state.genesisHint.trim();
    if (!extra) return [];
    return [
      '',
      '【开局倾向】',
      `方向：${extra}`
    ];
  }

  /* ------------------------------------------------------------------
     2. Bespoke Contract Builders (Zero === INITIAL PROFILE ===)
     ------------------------------------------------------------------ */
  function buildBespokeServantDossier() {
    const cls = val('s-class') || 'Saber';
    const master = val('s-master') || '（待定／現地缔结）';
    const name = val('s-name') || '未指定';
    const gender = val('s-gender') || '未指定';
    const hw = val('s-height-weight') || '未指定';
    const align = val('s-alignment') || '秩序·善';
    const look = val('s-appearance') || '依职阶灵衣与真名传承显现';
    const persona = val('s-personality') || '依生平信念与现界处境自然展开';
    const story = val('s-origin-story') || '【交由世界线与英灵座记录自然补全】';
    const role = val('s-role') || '待定（开局自选）';
    const relations = val('s-relations') || '未预设（开局自选）';
    const world = getSelectedWorldInfo();
    const talents = getTalentRollSummary();

    const params = [
      ['筋力', val('s-param-str') || 'C'],
      ['耐久', val('s-param-end') || 'C'],
      ['敏捷', val('s-param-agi') || 'C'],
      ['魔力', val('s-param-man') || 'C'],
      ['幸運', val('s-param-luc') || 'C'],
      ['宝具', val('s-param-np') || 'B']
    ];

    const skName = val('custom-servant-skill-name');
    const skDesc = val('custom-servant-skill-desc');
    const nps = $$('.np-group').map(g => {
      const n = (g.id || 'np-1').replace('np-', '');
      return {
        name: val(`s-np${n}-name`),
        rank: val(`s-np${n}-rank`),
        type: val(`s-np${n}-type`),
        desc: val(`s-np${n}-desc`)
      };
    }).filter(o => o.name || o.rank || o.type || o.desc);

    const L = [
      '【入场登记】',
      '登记类型: 从者',
      `职阶: ${cls}`,
      `真名: ${name}`,
      `御主: ${master}`,
      `性别: ${gender} ｜ 身高/体重: ${hw} ｜ 属性: ${align}`,
      '',
      '【时间登录点】',
      world.full,
      '',
      '【人物设定】',
      `样貌：${look}`,
      `性格：${persona}`,
      `出身/传说：${story}`,
      `当前身份：${role}`,
      `主要社交关系：${relations}`,
      '',
      '【能力值】',
      params.map(([k, v]) => `${k}: ${v}`).join(' ｜ ')
    ];

    if (skName || skDesc) {
      L.push('', '【保有技能】', `- ${skName || '固有技能'}${skDesc ? '\n  ' + skDesc : ''}`);
    }

    L.push('', '【宝具】');
    if (nps.length) {
      nps.forEach(np => {
        L.push(`◆ ${np.name || '无名宝具'}（${np.rank || '?'} · ${np.type || '?'}）`);
        if (np.desc) L.push(`  ${np.desc}`);
      });
    } else {
      L.push('（未填写）');
    }

    if (talents.count > 0) {
      L.push('', '【天赋】', talents.text);
    }

    L.push(...getOpeningGenesisBlock());
    const full = window.akashaRegistration ? window.akashaRegistration(L.join('\n')) : L.join('\n');
    const out = document.getElementById('servant-profile-merge');
    if (out) out.textContent = full;
    return full;
  }

  function buildBespokeMagusDossier() {
    const name = val('p-name') || '久世苍真';
    const gender = val('p-gender') || '未指定';
    const age = val('p-age') || '19';
    const body = val('p-body') || '匀称';
    const look = val('p-look') || '未特定（由玩家自行定义或随场景自然着装）';
    const origin = val('p-origin') || '观测';
    const qty = val('p-circuit-quantity') || 'C级 (10-29条)';
    const qual = val('p-circuit-quality') || 'B级 (优秀)';
    const persona = val('p-persona') || '冷静务实';
    const idea = val('p-idea') || '量力而行，谨慎接触神秘';
    const birth = val('p-birth') || '待定（开局自选）';
    const role = val('p-role') || '待定（开局自选）';
    const relations = val('p-relations') || '未预设（开局自选）';
    const notes = val('p-notes');
    const world = getSelectedWorldInfo();
    const talents = getTalentRollSummary();
    const magics = (window.__getCustomList && window.__getCustomList('magic')) || [];
    const items = (window.__getCustomList && window.__getCustomList('item')) || [];

    const L = [
      '【入场登记】',
      '登记类型: 魔术师',
      `姓名: ${name}`,
      `性别: ${gender} ｜ 年龄: ${age} ｜ 体型: ${body}`,
      `出身: ${birth}`,
      `当前身份: ${role}`,
      `主要社交关系: ${relations}`,
      `起源: ${origin}`,
      `魔术回路·量: ${qty}`,
      `魔术回路·质: ${qual}`,
      '',
      '【世界登录点】',
      world.full,
      '',
      '【人物设定】',
      `外貌：${look}`,
      `性格：${persona}`,
      `理念：${idea}`,
      '',
      '【天赋】',
      talents.text
    ];

    if (magics.length) {
      L.push('', '【魔术】');
      magics.forEach(m => L.push(`- ${m.name || '未命名'}${m.desc ? '\n  ' + m.desc : ''}`));
    }
    if (items.length) {
      L.push('', '【礼装】');
      items.forEach(m => L.push(`- ${m.name || '未命名'}${m.desc ? '\n  ' + m.desc : ''}`));
    }
    if (notes) L.push('', '【补充说明】', notes);

    L.push(...getOpeningGenesisBlock());
    const full = window.akashaRegistration ? window.akashaRegistration(L.join('\n')) : L.join('\n');
    const out = document.getElementById('profile-merge');
    if (out) out.textContent = full;
    return full;
  }

  function buildBespokeOriginDossier() {
    const n = val('o-name');
    const g = val('o-gender');
    const l = val('o-line');
    const x = val('o-note');
    const world = getSelectedWorldInfo();
    const worldFinal = l || (world.short !== '未选择' ? world.short : '');
    const isMyth = /苏美尔神话|希腊神话|北欧神话|亚瑟王传说/.test(worldFinal);

    if (!n) {
      const emptyMsg = '先在上面填一个角色名。';
      const out = document.getElementById('origin-merge');
      if (out) out.textContent = emptyMsg;
      return emptyMsg;
    }

    const L = isMyth
      ? ['【里侧登录】', '类型：原著人物', `姓名：${n}`]
      : ['【入场登记】', '登记类型: 原著人物', `姓名：${n}`];

    if (g && g !== '依原设') L.push(`性别：${g}`);
    if (worldFinal) L.push(`世界线：${worldFinal}`);
    if (x) L.push(`备注：${x}`);

    const talents = getTalentRollSummary();
    if (talents.count > 0) L.push('', '【天赋】', talents.text);
    L.push(...getOpeningGenesisBlock());

    const full = window.akashaRegistration ? window.akashaRegistration(L.join('\n')) : L.join('\n');
    const out = document.getElementById('origin-merge');
    if (out) out.textContent = full;
    return full;
  }

  function resolveActiveDossierText() {
    const pick = state.forcedSource !== 'auto'
      ? state.forcedSource
      : (window.__lastFilledSection || 'servant-profile');
    if (pick === 'profile') return buildBespokeMagusDossier();
    if (pick === 'origin-login') return buildBespokeOriginDossier();
    return buildBespokeServantDossier();
  }

  async function copyTextWithFeedback(text, btn, defaultLabel) {
    if (!text || text.includes('先在上面填')) {
      btn.textContent = '先填名字';
      setTimeout(() => { btn.textContent = defaultLabel; }, 1400);
      return;
    }
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {}
    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        copied = document.execCommand('copy');
        ta.remove();
      } catch {}
    }
    btn.textContent = copied ? '已复制' : '请手动复制';
    setTimeout(() => { btn.textContent = defaultLabel; }, 1500);
  }

  /* ------------------------------------------------------------------
     3. Shared FGO Top Sub-Navigation & Confirmation Dialog Folio
     ------------------------------------------------------------------ */
  function createModeRibbon(activeScreen) {
    const bar = document.createElement('nav');
    bar.className = 'cd-mode-ribbon';
    bar.setAttribute('aria-label', '灵基编成模式切换');
    const modes = [
      ['profile',         'img/fgo-creator/plate-nav-master.webp',  '魔术师登记'],
      ['servant-profile', 'img/fgo-creator/plate-nav-record.webp',  '英灵契约'],
      ['origin-login',    'img/fgo-creator/plate-nav-servant.webp', '原角色登记'],
      ['preview-all',     'img/fgo-creator/plate-nav-origin.webp',  '记录翻阅']
    ];
    bar.innerHTML = modes.map(([id, plateSrc, title]) => `
      <a href="#${id}" class="cd-plate-tab${id === activeScreen ? ' is-active' : ''}" title="${title}">
        <img data-cd-src="${plateSrc}" alt="${title}" draggable="false">
        <span class="cd-plate-label">${title}</span>
      </a>
    `).join('');
    return bar;
  }

  function createOpeningAndContractFolio(sectionId, folioTitle, copyBtnLabel) {
    const folio = document.createElement('div');
    folio.className = 'cd-folio';
    folio.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">${folioTitle}</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-linked-strip">
          <a href="#timeline" class="cd-link-pill">
            <span>世界线：</span><strong data-cd-world-pill>未选择</strong>
          </a>
          <a href="#roll" class="cd-link-pill">
            <span>天赋：</span><strong data-cd-talent-pill>未抽卡</strong>
          </a>
        </div>
        <div class="cd-opening-grid" role="radiogroup" aria-label="开局方式">
          <button type="button" class="cd-opening-card is-on" data-opening-mode="direct">
            <strong>序章自选开局</strong>
            <span>第1轮写简短序章并给出五条推荐开局，时机 / 起点 / 身份 / 路线皆可自由定。</span>
          </button>
          <button type="button" class="cd-opening-card" data-opening-mode="genesis">
            <strong>指定开局方向</strong>
            <span>提前写明想进场的时机、起点或立场，第1轮按你的方向切入。</span>
          </button>
        </div>
        <div class="cd-field" data-genesis-hint-wrap hidden style="margin-bottom:14px;">
          <label class="cd-field-label">补充方向</label>
          <input type="text" data-genesis-hint-input placeholder="如：战前两周从伦敦出发，或中途加入冬木新都、以自由魔术师身份切入">
        </div>
        <div class="cd-contract-box">
          <pre class="cd-contract-pre" data-live-contract></pre>
        </div>
        <div class="cd-cta-row">
          <a href="#timeline" class="cd-btn">选世界线</a>
          <a href="#preview-all" class="cd-btn is-blue">记录翻阅</a>
          <button type="button" class="cd-btn is-gold" data-copy-contract>${copyBtnLabel}</button>
        </div>
      </div>
    `;

    folio.querySelectorAll('[data-opening-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.openingMode = btn.dataset.openingMode;
        window.__lastFilledSection = sectionId;
        refreshAllStudios();
      });
    });

    const hintInp = folio.querySelector('[data-genesis-hint-input]');
    hintInp.addEventListener('input', () => {
      state.genesisHint = hintInp.value;
      window.__lastFilledSection = sectionId;
      refreshAllStudios();
    });

    const copyBtn = folio.querySelector('[data-copy-contract]');
    copyBtn.addEventListener('click', () => {
      window.__lastFilledSection = sectionId;
      state.forcedSource = sectionId;
      refreshAllStudios();
      const pre = folio.querySelector('[data-live-contract]');
      copyTextWithFeedback(pre.textContent, copyBtn, copyBtnLabel);
    });

    return folio;
  }

  /* ------------------------------------------------------------------
     4. Radar SVG Builder
     ------------------------------------------------------------------ */
  const RANK_SCORE = { '': 2.2, 'E': 1.4, 'D': 2.3, 'C': 3.3, 'B': 4.3, 'A': 5.2, 'EX': 6.0 };
  const PARAM_DEFS = [
    { id: 's-param-str', cn: '筋力', en: 'STR' },
    { id: 's-param-end', cn: '耐久', en: 'END' },
    { id: 's-param-agi', cn: '敏捷', en: 'AGI' },
    { id: 's-param-man', cn: '魔力', en: 'MAN' },
    { id: 's-param-luc', cn: '幸运', en: 'LUK' },
    { id: 's-param-np',  cn: '宝具', en: 'NP'  }
  ];

  function polarPoint(cx, cy, radius, idx) {
    const angle = (-Math.PI / 2) + (idx * Math.PI / 3);
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  }

  function renderRadarSvgMarkup() {
    const cx = 120, cy = 110, maxR = 72;
    const rings = [0.33, 0.66, 1].map(scale => {
      const pts = Array.from({ length: 6 }, (_, i) => polarPoint(cx, cy, maxR * scale, i).map(n => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(165,208,245,0.28)" stroke-width="1"/>`;
    }).join('');
    const axes = Array.from({ length: 6 }, (_, i) => {
      const [x, y] = polarPoint(cx, cy, maxR, i);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(165,208,245,0.24)" stroke-width="1"/>`;
    }).join('');
    const labels = PARAM_DEFS.map((p, i) => {
      const [x, y] = polarPoint(cx, cy, maxR + 20, i);
      return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" fill="#eef6ff" font-size="11" font-weight="700">${p.cn}</text>`;
    }).join('');

    return `
      <svg class="cd-radar-svg" viewBox="0 0 240 220" aria-label="英灵六维能力星盘">
        ${rings}
        ${axes}
        <polygon data-radar-poly points="" fill="rgba(95, 217, 255, 0.34)" stroke="#ffe08a" stroke-width="2.2"/>
        <g data-radar-dots></g>
        ${labels}
      </svg>
    `;
  }

  /* ------------------------------------------------------------------
     5. Mount #servant-profile (FGO Servant Saint Graph Detail UI)
     ------------------------------------------------------------------ */
  function mountServantStudio() {
    const sec = document.getElementById('servant-profile');
    if (!sec || sec.classList.contains('cd-ready')) return;

    const sClass = document.getElementById('s-class');
    const sMaster = document.getElementById('s-master');
    const sName = document.getElementById('s-name');
    const sGender = document.getElementById('s-gender');
    const sHW = document.getElementById('s-height-weight');
    const sAlign = document.getElementById('s-alignment');
    const sLook = document.getElementById('s-appearance');
    const sPer = document.getElementById('s-personality');
    const sStory = document.getElementById('s-origin-story');
    const sRole = document.getElementById('s-role');
    const sRelations = document.getElementById('s-relations');
    const skName = document.getElementById('custom-servant-skill-name');
    const skDesc = document.getElementById('custom-servant-skill-desc');
    const np1 = document.getElementById('np-1');
    const npWrapSource = np1 ? np1.parentElement : null;
    if (!sClass || !sName || !npWrapSource) return;

    sName.placeholder = '如：阿尔托莉雅·潘德拉贡';
    sMaster.placeholder = '留空默认待定';
    sGender.placeholder = '女 / 男 / 无性 / 未指定';
    sHW.placeholder = '如：154cm / 42kg';
    sAlign.placeholder = '点选左侧或手填';
    sLook.placeholder = '发色、服饰或随身武器';
    sPer.placeholder = '性格与说话习惯';
    sStory.placeholder = '生平出处，留空由系统补全';
    skName.placeholder = '如：对魔力 A / 魔力放出 A';
    skDesc.placeholder = '简述效果';

    const sNp1Name = document.getElementById('s-np1-name');
    const sNp1Rank = document.getElementById('s-np1-rank');
    const sNp1Type = document.getElementById('s-np1-type');
    const sNp1Desc = document.getElementById('s-np1-desc');
    if (sNp1Name) sNp1Name.placeholder = '如：誓约胜利之剑';
    if (sNp1Rank) sNp1Rank.placeholder = '如：A++';
    if (sNp1Type) sNp1Type.placeholder = '如：对城宝具';
    if (sNp1Desc) sNp1Desc.placeholder = '解放效果';

    const ribbon = createModeRibbon('servant-profile');
    const studio = document.createElement('div');
    studio.className = 'cd-studio';

    /* Left Wing: Authentic FGO 5-Star Saint Graph Card + Radar */
    const left = document.createElement('aside');
    left.className = 'cd-wing-left';
    left.innerHTML = `
      <div class="cd-left-shell">
        <div class="cd-sg-card-wrap" aria-label="FGO 灵基圣肖像卡">
          <img class="cd-sg-art is-classcard" data-sv-art data-cd-src="img/fgo-creator/card-gold-saber.webp" alt="" draggable="false">
          <img class="cd-sg-frame" data-sv-frame data-cd-src="img/fgo-creator/frame-5-saber.webp" alt="" draggable="false">
          <div class="cd-sg-nameplate">
            <strong data-sv-title-name>Saber · 剑士</strong>
            <small data-sv-title-sub>秩序·善 ｜ 御主：待定</small>
          </div>
          <span class="cd-sg-stat-num cd-sg-stat-atk" data-sv-atk>11,221</span>
          <span class="cd-sg-stat-num cd-sg-stat-hp" data-sv-hp>15,150</span>
        </div>
        <div class="cd-radar-box">
          <div class="cd-radar-head">
            <span>六维参考</span>
            <b data-sv-power-grade>A+</b>
          </div>
          ${renderRadarSvgMarkup()}
        </div>
      </div>
      <div class="cd-preset-box">
        <div class="cd-preset-title"><span>预设角色</span></div>
        <div class="cd-preset-chips" data-sv-presets></div>
      </div>
    `;

    const presetWrap = left.querySelector('[data-sv-presets]');
    SERVANT_PRESETS.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cd-preset-btn';
      b.textContent = p.label;
      b.addEventListener('click', () => {
        Object.entries(p.data).forEach(([id, v]) => setInputValue(id, v, 'servant-profile'));
        refreshAllStudios();
      });
      presetWrap.appendChild(b);
    });
    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'cd-preset-btn is-reset';
    resetBtn.textContent = '清空';
    resetBtn.addEventListener('click', () => {
      ['s-name','s-master','s-gender','s-height-weight','s-alignment','s-appearance','s-personality','s-origin-story',
       'custom-servant-skill-name','custom-servant-skill-desc','s-np1-name','s-np1-rank','s-np1-type','s-np1-desc'
      ].forEach(id => setInputValue(id, '', 'servant-profile'));
      setInputValue('s-class', 'Saber', 'servant-profile');
      refreshAllStudios();
    });
    presetWrap.appendChild(resetBtn);

    /* Right Wing: Authentic FGO Silver-Crystal Folios */
    const right = document.createElement('div');
    right.className = 'cd-wing-right';

    /* Folio I: 12 Gold Class Diamonds + Identity */
    const f1 = document.createElement('div');
    f1.className = 'cd-folio';
    f1.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">基本资料</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-class-grid" role="radiogroup" aria-label="职阶"></div>
        <div class="cd-field-grid">
          <div class="cd-field span-full" data-slot="s-name">
            <label class="cd-field-label" for="s-name">真名</label>
          </div>
          <div class="cd-field" data-slot="s-master">
            <label class="cd-field-label" for="s-master">御主</label>
            <div class="cd-micro-chips" data-chips-for="s-master"></div>
          </div>
          <div class="cd-field" data-slot="s-gender">
            <label class="cd-field-label" for="s-gender">性别</label>
            <div class="cd-micro-chips" data-chips-for="s-gender"></div>
          </div>
          <div class="cd-field" data-slot="s-hw">
            <label class="cd-field-label" for="s-height-weight">身高 / 体重</label>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label" for="s-alignment">属性</label>
            <div class="cd-align-wrap">
              <div class="cd-align-matrix" data-align-matrix></div>
              <div data-slot="s-align"></div>
            </div>
          </div>
        </div>
      </div>
    `;

    sClass.classList.add('cd-native-hidden');
    f1.appendChild(sClass);
    const classGrid = f1.querySelector('.cd-class-grid');
    CLASS_META.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cd-class-tile';
      btn.dataset.classId = c.id;
      btn.innerHTML = `<img data-cd-src="img/fgo-creator/icon-${c.slug}.png" alt="" draggable="false"><strong>${c.id}</strong><small>${c.cn}</small>`;
      btn.addEventListener('click', () => {
        setInputValue('s-class', c.id, 'servant-profile');
        refreshAllStudios();
      });
      classGrid.appendChild(btn);
    });

    f1.querySelector('[data-slot="s-name"]').appendChild(sName);
    f1.querySelector('[data-slot="s-master"]').insertBefore(sMaster, f1.querySelector('[data-chips-for="s-master"]'));
    f1.querySelector('[data-slot="s-gender"]').insertBefore(sGender, f1.querySelector('[data-chips-for="s-gender"]'));
    f1.querySelector('[data-slot="s-hw"]').appendChild(sHW);
    f1.querySelector('[data-slot="s-align"]').appendChild(sAlign);

    ['待定', '迦勒底御主', '远坂凛', '卫宫士郎', '无主现界'].forEach(txt => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = txt;
      chip.addEventListener('click', () => { setInputValue('s-master', txt, 'servant-profile'); refreshAllStudios(); });
      f1.querySelector('[data-chips-for="s-master"]').appendChild(chip);
    });
    ['女', '男', '无性', '随灵衣变化', '未指定'].forEach(txt => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = txt;
      chip.addEventListener('click', () => { setInputValue('s-gender', txt, 'servant-profile'); refreshAllStudios(); });
      f1.querySelector('[data-chips-for="s-gender"]').appendChild(chip);
    });

    const alignMatrix = f1.querySelector('[data-align-matrix]');
    ['秩序', '中立', '混沌'].forEach(law => {
      ['善', '中庸', '恶'].forEach(good => {
        const valStr = `${law}·${good}`;
        const cell = document.createElement('button');
        cell.type = 'button'; cell.className = 'cd-align-cell'; cell.dataset.alignVal = valStr; cell.textContent = valStr;
        cell.addEventListener('click', () => { setInputValue('s-alignment', valStr, 'servant-profile'); refreshAllStudios(); });
        alignMatrix.appendChild(cell);
      });
    });

    /* Folio II: Official FGO Servant Status Parameter Table (Base E~EX + Modifiers -/+/++/+++) */
    const f2 = document.createElement('div');
    f2.className = 'cd-folio';
    f2.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">能力参数</h4>
        <button type="button" class="cd-head-action" data-random-params>随机</button>
      </div>
      <div class="cd-folio-body">
        <div class="cd-param-rows" data-param-rows></div>
      </div>
    `;
    const paramRows = f2.querySelector('[data-param-rows]');
    const RANKS = ['E', 'D', 'C', 'B', 'A', 'EX'];
    const MODS = [
      { v: '-', label: '-' },
      { v: '',  label: '无' },
      { v: '+', label: '+' },
      { v: '++', label: '++' },
      { v: '+++', label: '+++' }
    ];
    PARAM_DEFS.forEach(p => {
      const sel = document.getElementById(p.id);
      if (sel) { sel.classList.add('cd-native-hidden'); f2.appendChild(sel); }
      const row = document.createElement('div');
      row.className = 'cd-param-row';
      row.dataset.paramRow = p.id;
      row.innerHTML = `
        <div class="cd-param-name"><strong>${p.cn}</strong></div>
        <div class="cd-rank-track">
          ${RANKS.map(rk => `<button type="button" class="cd-rank-pip" data-rk="${rk}"><span>${rk}</span></button>`).join('')}
        </div>
        <div class="cd-mod-track" data-mod-group>
          ${MODS.map(m => `<button type="button" class="cd-mod-btn" data-mod="${m.v}">${m.label}</button>`).join('')}
        </div>
        <div class="cd-param-val" data-param-badge>B</div>
      `;
      row.querySelectorAll('.cd-rank-pip').forEach(pip => {
        pip.addEventListener('click', () => {
          const cur = parseParamRank(val(p.id));
          const nextBase = pip.dataset.rk;
          let nextMod = nextBase === 'EX' ? '' : cur.mod;
          // Clicking the already-selected base rank cycles '' -> '+' -> '++' -> '+++' -> '-' -> ''
          if (nextBase === cur.base && nextBase !== 'EX') {
            const cycle = ['', '+', '++', '+++', '-'];
            nextMod = cycle[(cycle.indexOf(cur.mod) + 1) % cycle.length];
          }
          setInputValue(p.id, nextBase + nextMod, 'servant-profile');
          refreshAllStudios();
        });
      });
      row.querySelectorAll('.cd-mod-btn').forEach(mBtn => {
        mBtn.addEventListener('click', () => {
          const cur = parseParamRank(val(p.id));
          if (cur.base === 'EX') return;
          setInputValue(p.id, cur.base + mBtn.dataset.mod, 'servant-profile');
          refreshAllStudios();
        });
      });
      paramRows.appendChild(row);
    });

    f2.querySelector('[data-random-params]').addEventListener('click', () => {
      const pool = ['D', 'C-', 'C', 'C+', 'B-', 'B', 'B+', 'B++', 'A-', 'A', 'A+', 'A++', 'EX'];
      PARAM_DEFS.forEach(p => setInputValue(p.id, pool[Math.floor(Math.random() * pool.length)], 'servant-profile'));
      refreshAllStudios();
    });

    /* Folio III: Lore, Skills & Noble Phantasm */
    const f3 = document.createElement('div');
    f3.className = 'cd-folio';
    f3.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">技能与宝具</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-field-grid">
          <div class="cd-field" data-slot="s-look">
            <label class="cd-field-label" for="s-appearance">样貌</label>
          </div>
          <div class="cd-field" data-slot="s-per">
            <label class="cd-field-label" for="s-personality">性格</label>
          </div>
          <div class="cd-field span-full" data-slot="s-story">
            <label class="cd-field-label" for="s-origin-story">出身 / 传说</label>
          </div>
          <div class="cd-field span-full" data-slot="s-role">
            <label class="cd-field-label" for="s-role">当前身份 / 现界立场（选填）</label>
            <div class="cd-micro-chips" data-sv-role></div>
          </div>
          <div class="cd-field span-full" data-slot="s-relations">
            <label class="cd-field-label" for="s-relations">主要社交关系（选填）</label>
          </div>
          <div class="cd-field span-full" data-slot="s-skill">
            <label class="cd-field-label" for="custom-servant-skill-name">保有技能</label>
            <div class="cd-micro-chips" data-skill-chips style="margin-bottom:6px;"></div>
          </div>
          <div class="cd-field span-full" data-slot="s-np">
            <label class="cd-field-label">宝具</label>
            <div class="cd-micro-chips" data-np-chips style="margin-bottom:6px;"></div>
          </div>
        </div>
      </div>
    `;
    f3.querySelector('[data-slot="s-look"]').appendChild(sLook);
    f3.querySelector('[data-slot="s-per"]').appendChild(sPer);
    f3.querySelector('[data-slot="s-story"]').appendChild(sStory);
    if (sRole) {
      f3.querySelector('[data-slot="s-role"]').insertBefore(sRole, f3.querySelector('[data-sv-role]'));
      ['正规召唤从者', '迷失从者', '独自现界', '御主未定'].forEach(r => {
        const chip = document.createElement('button');
        chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = r;
        chip.addEventListener('click', () => { setInputValue('s-role', r, 'servant-profile'); refreshAllStudios(); });
        f3.querySelector('[data-sv-role]').appendChild(chip);
      });
    }
    if (sRelations) f3.querySelector('[data-slot="s-relations"]').appendChild(sRelations);
    const skillSlot = f3.querySelector('[data-slot="s-skill"]');
    skillSlot.appendChild(skName);
    skDesc.style.marginTop = '7px';
    skillSlot.appendChild(skDesc);

    [
      ['对魔力 A', '无效化 A 级以下的现代魔术。'],
      ['单独行动 A', '失去御主魔力供给仍可行动，仅解放宝具时需额外支援。'],
      ['魔力放出 A', '将魔力灌注武器与全身，瞬间爆发强力攻防。'],
      ['千里眼 B+', '极佳的远距视力与动态视力，可锁定数公里外的目标。']
    ].forEach(([k, d]) => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = '+ ' + k;
      chip.addEventListener('click', () => {
        setInputValue('custom-servant-skill-name', k, 'servant-profile');
        setInputValue('custom-servant-skill-desc', d, 'servant-profile');
        refreshAllStudios();
      });
      f3.querySelector('[data-skill-chips]').appendChild(chip);
    });

    f3.querySelector('[data-slot="s-np"]').appendChild(npWrapSource);
    [
      ['对人宝具', 'B+'], ['对军宝具', 'A'], ['对城宝具', 'A++'], ['对界宝具', 'EX'], ['结界宝具', 'A']
    ].forEach(([tp, rk]) => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = `${tp} (${rk})`;
      chip.addEventListener('click', () => {
        setInputValue('s-np1-type', tp, 'servant-profile');
        setInputValue('s-np1-rank', rk, 'servant-profile');
        refreshAllStudios();
      });
      f3.querySelector('[data-np-chips]').appendChild(chip);
    });

    const f4 = createOpeningAndContractFolio('servant-profile', '登记预览', '复制记录');
    right.append(f1, f2, f3, f4);
    studio.append(left, right);
    sec.prepend(ribbon, studio);
    sec.classList.add('cd-ready');

    if (!val('s-class')) setInputValue('s-class', 'Saber');
    ['s-param-str', 's-param-end', 's-param-agi', 's-param-man', 's-param-luc', 's-param-np'].forEach((id, idx) => {
      if (!val(id)) setInputValue(id, idx === 5 ? 'A' : 'B');
    });
  }

  /* ------------------------------------------------------------------
     6. Mount #profile (FGO Master Profile & Mystic Code Wardrobe UI)
     ------------------------------------------------------------------ */
  function mountMagusStudio() {
    const sec = document.getElementById('profile');
    if (!sec || sec.classList.contains('cd-ready')) return;

    const pName = document.getElementById('p-name');
    const pGender = document.getElementById('p-gender');
    const pAge = document.getElementById('p-age');
    const pLook = document.getElementById('p-look');
    const pBody = document.getElementById('p-body');
    const pOrigin = document.getElementById('p-origin');
    const pQty = document.getElementById('p-circuit-quantity');
    const pQual = document.getElementById('p-circuit-quality');
    const pPersona = document.getElementById('p-persona');
    const pIdea = document.getElementById('p-idea');
    const pBirth = document.getElementById('p-birth');
    const pNotes = document.getElementById('p-notes');
    const pMagicWrap = document.getElementById('p-magic-wrap')?.parentElement;
    const pItemWrap = document.getElementById('p-item-wrap')?.parentElement;
    if (!pName || !pQty || !pQual) return;

    pName.placeholder = '留空随机';
    pGender.placeholder = '男 / 女 / 未指定';
    pAge.placeholder = '如：19';
    pBody.placeholder = '如：匀称';
    pLook.placeholder = '选填，留空则不预设固定长相与衣着';
    pOrigin.placeholder = '如：剑 / 空虚 / 观测';
    pPersona.placeholder = '日常性格';
    pIdea.placeholder = '行事准则';
    pBirth.placeholder = '如：时钟塔支流';
    pNotes.placeholder = '可留空';

    const ribbon = createModeRibbon('profile');
    const studio = document.createElement('div');
    studio.className = 'cd-studio';

    const ticksMarkup = Array.from({ length: 24 }, (_, i) => {
      const a = (i * 15) * Math.PI / 180;
      const r1 = i % 6 === 0 ? 81 : (i % 2 === 0 ? 84 : 86);
      const r2 = 91;
      const x1 = (120 + r1 * Math.cos(a)).toFixed(1);
      const y1 = (120 + r1 * Math.sin(a)).toFixed(1);
      const x2 = (120 + r2 * Math.cos(a)).toFixed(1);
      const y2 = (120 + r2 * Math.sin(a)).toFixed(1);
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${i % 6 === 0 ? '#ffe79e' : 'rgba(245,223,155,0.48)'}" stroke-width="${i % 6 === 0 ? '1.8' : '1'}"/>`;
    }).join('');
    const nodesMarkup = Array.from({ length: 8 }, (_, i) => {
      const a = (i * 45 - 90) * Math.PI / 180;
      const cx = (120 + 66 * Math.cos(a)).toFixed(1);
      const cy = (120 + 66 * Math.sin(a)).toFixed(1);
      return `<circle cx="${cx}" cy="${cy}" r="${i % 2 === 0 ? '3.6' : '2.6'}" fill="${i % 2 === 0 ? '#79ebff' : '#ffe699'}" stroke="#0b2244" stroke-width="1.1"/>`;
    }).join('');

    /* Left Wing: Identity-Neutral Arcane Astrolabe & Magic Circuit Crest Stage */
    const left = document.createElement('aside');
    left.className = 'cd-wing-left';
    left.innerHTML = `
      <div class="cd-left-shell">
        <div class="cd-master-stage" aria-label="魔术基盘与回路观测">
          <img class="cd-master-filigree" data-cd-src="img/fgo-creator/gold-filigree-crest.webp" alt="" aria-hidden="true" draggable="false">
          <span class="cd-master-archive-tag">魔术基盘</span>
          <span class="cd-master-rank-pill" data-mg-rank-tag>回路 · 良质</span>
          <svg class="cd-master-astrolabe" viewBox="0 0 240 240" aria-hidden="true">
            <defs>
              <radialGradient id="cdAstrolabeGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#62e3ff" stop-opacity="0.34"/>
                <stop offset="58%" stop-color="#1d63b8" stop-opacity="0.16"/>
                <stop offset="100%" stop-color="#091a36" stop-opacity="0"/>
              </radialGradient>
              <linearGradient id="cdGoldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fff3c4"/>
                <stop offset="50%" stop-color="#d7ae54"/>
                <stop offset="100%" stop-color="#f8e29c"/>
              </linearGradient>
            </defs>
            <circle cx="120" cy="120" r="102" fill="url(#cdAstrolabeGlow)"/>
            <circle cx="120" cy="120" r="93" fill="none" stroke="url(#cdGoldStroke)" stroke-width="1.4" stroke-opacity="0.78"/>
            <circle cx="120" cy="120" r="81" fill="none" stroke="rgba(135, 214, 255, 0.36)" stroke-width="1" stroke-dasharray="3 4"/>
            ${ticksMarkup}
            <polygon points="120,36 179.4,60.6 204,120 179.4,179.4 120,204 60.6,179.4 36,120 60.6,60.6" fill="rgba(11, 31, 64, 0.34)" stroke="rgba(245, 223, 155, 0.44)" stroke-width="1.1"/>
            <rect x="73" y="73" width="94" height="94" fill="none" stroke="rgba(116, 226, 255, 0.42)" stroke-width="1.15"/>
            <rect x="73" y="73" width="94" height="94" transform="rotate(45 120 120)" fill="none" stroke="url(#cdGoldStroke)" stroke-width="1.2" stroke-opacity="0.72"/>
            <circle cx="120" cy="120" r="66" fill="none" stroke="rgba(99, 229, 255, 0.25)" stroke-width="4"/>
            <circle cx="120" cy="120" r="66" fill="none" stroke="#68e7ff" stroke-width="3.2" stroke-linecap="round" transform="rotate(-90 120 120)" stroke-dasharray="260 415" data-mg-circuit-arc/>
            ${nodesMarkup}
            <circle cx="120" cy="120" r="42" fill="rgba(8, 23, 49, 0.86)" stroke="url(#cdGoldStroke)" stroke-width="1.6"/>
            <circle cx="120" cy="120" r="36" fill="none" stroke="rgba(122, 224, 255, 0.38)" stroke-width="0.9"/>
            <polygon points="120,18 124,27 120,33 116,27" fill="#ffe79e"/>
            <polygon points="120,222 124,213 120,207 116,213" fill="#ffe79e"/>
            <polygon points="18,120 27,124 33,120 27,116" fill="#ffe79e"/>
            <polygon points="222,120 213,124 207,120 213,116" fill="#ffe79e"/>
          </svg>
          <div class="cd-master-core-readout">
            <span class="cd-master-core-kicker">ORIGIN</span>
            <strong data-mg-crest-origin>观测</strong>
          </div>
          <div class="cd-master-plate">
            <strong data-mg-title-name>魔术师登记</strong>
            <small data-mg-title-sub>起源待定 · 出身待定</small>
          </div>
        </div>
        <div class="cd-circuit-panel">
          <div class="cd-circuit-row">
            <div class="cd-circuit-label"><span>回路数量</span><b data-mg-qty-txt>C级</b></div>
            <div class="cd-circuit-bar"><i data-mg-qty-bar style="width:48%"></i></div>
          </div>
          <div class="cd-circuit-row" style="margin-bottom:4px;">
            <div class="cd-circuit-label"><span>回路质量</span><b data-mg-qual-txt>B级</b></div>
            <div class="cd-circuit-bar"><i data-mg-qual-bar style="width:68%"></i></div>
          </div>
          <div class="cd-saint-meta-list">
            <div class="cd-meta-cell"><span>魔术</span><strong data-mg-magic-cnt>0 项</strong></div>
            <div class="cd-meta-cell"><span>礼装</span><strong data-mg-item-cnt>0 件</strong></div>
          </div>
        </div>
      </div>
      <div class="cd-preset-box">
        <div class="cd-preset-title"><span>预设模板</span></div>
        <div class="cd-preset-chips" data-mg-presets></div>
      </div>
    `;

    const mgPresets = left.querySelector('[data-mg-presets]');
    MAGUS_PRESETS.forEach(p => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cd-preset-btn'; b.textContent = p.label;
      b.addEventListener('click', () => {
        Object.entries(p.data).forEach(([id, v]) => setInputValue(id, v, 'profile'));
        const fillCustom = (wrapId, list) => {
          const wrap = document.getElementById(wrapId);
          const row = wrap?.querySelector('.p-custom');
          if (row && list?.length) {
            const nm = row.querySelector('.p-custom-name');
            const ds = row.querySelector('.p-custom-desc');
            if (nm) { nm.value = list[0].name; nm.dispatchEvent(new Event('input', { bubbles: true })); }
            if (ds) { ds.value = list[0].desc; ds.dispatchEvent(new Event('input', { bubbles: true })); }
          }
        };
        fillCustom('p-magic-wrap', p.magic);
        fillCustom('p-item-wrap', p.item);
        refreshAllStudios();
      });
      mgPresets.appendChild(b);
    });
    const mgReset = document.createElement('button');
    mgReset.type = 'button'; mgReset.className = 'cd-preset-btn is-reset'; mgReset.textContent = '清空';
    mgReset.addEventListener('click', () => {
      ['p-name','p-gender','p-age','p-look','p-body','p-origin','p-persona','p-idea','p-birth','p-notes'].forEach(id => setInputValue(id, '', 'profile'));
      ['p-magic-wrap','p-item-wrap'].forEach(wid => {
        document.getElementById(wid)?.querySelectorAll('input,textarea').forEach(el => { el.value = ''; });
      });
      refreshAllStudios();
    });
    mgPresets.appendChild(mgReset);

    const right = document.createElement('div');
    right.className = 'cd-wing-right';

    const f1 = document.createElement('div');
    f1.className = 'cd-folio';
    f1.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">基本资料</h4>
        <button type="button" class="cd-head-action" data-rand-magus-name>随机姓名</button>
      </div>
      <div class="cd-folio-body">
        <div class="cd-field-grid cols-3">
          <div class="cd-field" data-slot="p-name"><label class="cd-field-label" for="p-name">姓名</label></div>
          <div class="cd-field" data-slot="p-gender"><label class="cd-field-label" for="p-gender">性别</label><div class="cd-micro-chips" data-mg-gender></div></div>
          <div class="cd-field" data-slot="p-age"><label class="cd-field-label" for="p-age">年龄</label></div>
          <div class="cd-field" data-slot="p-body"><label class="cd-field-label" for="p-body">体型</label></div>
          <div class="cd-field" style="grid-column: span 2;" data-slot="p-birth">
            <label class="cd-field-label" for="p-birth">出身</label>
            <div class="cd-micro-chips" data-mg-birth></div>
          </div>
          <div class="cd-field span-full" data-slot="p-role">
            <label class="cd-field-label" for="p-role">当前身份（选填，留空则开局自选）</label>
            <div class="cd-micro-chips" data-mg-role></div>
          </div>
          <div class="cd-field span-full" data-slot="p-relations">
            <label class="cd-field-label" for="p-relations">主要社交关系（选填，留空则不预设熟人）</label>
          </div>
          <div class="cd-field span-full" data-slot="p-look"><label class="cd-field-label" for="p-look">外貌</label></div>
        </div>
      </div>
    `;
    f1.querySelector('[data-slot="p-name"]').appendChild(pName);
    f1.querySelector('[data-slot="p-gender"]').insertBefore(pGender, f1.querySelector('[data-mg-gender]'));
    f1.querySelector('[data-slot="p-age"]').appendChild(pAge);
    f1.querySelector('[data-slot="p-body"]').appendChild(pBody);
    f1.querySelector('[data-slot="p-birth"]').insertBefore(pBirth, f1.querySelector('[data-mg-birth]'));
    const pRole = document.getElementById('p-role');
    const pRelations = document.getElementById('p-relations');
    if (pRole) {
      f1.querySelector('[data-slot="p-role"]').insertBefore(pRole, f1.querySelector('[data-mg-role]'));
      ['时钟塔外派', '地方魔术家系', '圣堂教会关联', '自由魔术师', '魔术使', '表侧学生 / 居民'].forEach(r => {
        const c = document.createElement('button');
        c.type = 'button'; c.className = 'cd-chip'; c.textContent = r;
        c.addEventListener('click', () => { setInputValue('p-role', r, 'profile'); refreshAllStudios(); });
        f1.querySelector('[data-mg-role]').appendChild(c);
      });
    }
    if (pRelations) f1.querySelector('[data-slot="p-relations"]').appendChild(pRelations);
    f1.querySelector('[data-slot="p-look"]').appendChild(pLook);

    ['男', '女', '未指定'].forEach(g => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'cd-chip'; c.textContent = g;
      c.addEventListener('click', () => { setInputValue('p-gender', g, 'profile'); refreshAllStudios(); });
      f1.querySelector('[data-mg-gender]').appendChild(c);
    });
    ['时钟塔名门支流', '三流魔术家系末裔', '阿特拉斯院炼金术师', '圣堂教会代行者', '彷徨海', '无魔术回路（一般人）'].forEach(b => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'cd-chip'; c.textContent = b;
      c.addEventListener('click', () => { setInputValue('p-birth', b, 'profile'); refreshAllStudios(); });
      f1.querySelector('[data-mg-birth]').appendChild(c);
    });
    f1.querySelector('[data-rand-magus-name]').addEventListener('click', () => {
      const names = ['久世苍真', '藤宫遥', '葛城透', '橘千岁', '浅野堇', '东云晴', '柊真昼', '白石朔'];
      setInputValue('p-name', names[Math.floor(Math.random() * names.length)], 'profile');
      refreshAllStudios();
    });

    const f2 = document.createElement('div');
    f2.className = 'cd-folio';
    f2.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">起源与回路</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-field-grid">
          <div class="cd-field span-full" data-slot="p-origin">
            <label class="cd-field-label" for="p-origin">起源</label>
            <div class="cd-micro-chips" data-origin-chips></div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">魔术回路 · 量</label>
            <div class="cd-tier-strip" data-qty-strip></div>
          </div>
          <div class="cd-field span-full">
            <label class="cd-field-label">魔术回路 · 质</label>
            <div class="cd-tier-strip" data-qual-strip></div>
          </div>
        </div>
      </div>
    `;
    f2.querySelector('[data-slot="p-origin"]').insertBefore(pOrigin, f2.querySelector('[data-origin-chips]'));
    ['空虚', '剑', '切断与结合', '静止', '观测', '燃烧', '回转', '吞噬'].forEach(org => {
      const c = document.createElement('button');
      c.type = 'button'; c.className = 'cd-chip'; c.textContent = `「${org}」`;
      c.addEventListener('click', () => { setInputValue('p-origin', org, 'profile'); refreshAllStudios(); });
      f2.querySelector('[data-origin-chips]').appendChild(c);
    });

    pQty.classList.add('cd-native-hidden');
    pQual.classList.add('cd-native-hidden');
    f2.append(pQty, pQual);

    [
      ['D级 (1-9条)', 'D', '1–9 条'],
      ['C级 (10-29条)', 'C', '10–29 条'],
      ['B级 (30-49条)', 'B', '30–49 条'],
      ['A级 (50-99条)', 'A', '50–99 条'],
      ['EX级 (100条以上)', 'EX', '100 条以上']
    ].forEach(([fullVal, rk, desc]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cd-tier-btn'; b.dataset.tierVal = fullVal;
      b.innerHTML = `<strong>${rk}</strong><small>${desc}</small>`;
      b.addEventListener('click', () => { setInputValue('p-circuit-quantity', fullVal, 'profile'); refreshAllStudios(); });
      f2.querySelector('[data-qty-strip]').appendChild(b);
    });
    [
      ['E~D级 (劣等)', 'E~D', '劣等'],
      ['C级 (凡庸/平均)', 'C', '平庸'],
      ['B级 (优秀)', 'B', '优秀'],
      ['A级 (最高等级/异质 - Abnormal)', 'A', '异质'],
      ['EX级 (规格外/特殊 - Special)', 'EX', '规格外']
    ].forEach(([fullVal, rk, desc]) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cd-tier-btn'; b.dataset.tierVal = fullVal;
      b.innerHTML = `<strong>${rk}</strong><small>${desc}</small>`;
      b.addEventListener('click', () => { setInputValue('p-circuit-quality', fullVal, 'profile'); refreshAllStudios(); });
      f2.querySelector('[data-qual-strip]').appendChild(b);
    });

    const f3 = document.createElement('div');
    f3.className = 'cd-folio';
    f3.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">魔术与礼装</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-field-grid">
          <div class="cd-field" data-slot="p-persona"><label class="cd-field-label" for="p-persona">性格</label></div>
          <div class="cd-field" data-slot="p-idea"><label class="cd-field-label" for="p-idea">理念</label></div>
          <div class="cd-field span-full" data-slot="p-magic"></div>
          <div class="cd-field span-full" data-slot="p-item"></div>
          <div class="cd-field span-full" data-slot="p-notes"><label class="cd-field-label" for="p-notes">补充说明</label></div>
        </div>
      </div>
    `;
    f3.querySelector('[data-slot="p-persona"]').appendChild(pPersona);
    f3.querySelector('[data-slot="p-idea"]').appendChild(pIdea);
    if (pMagicWrap) {
      const lbl = pMagicWrap.querySelector('label'); if (lbl) lbl.className = 'cd-field-label';
      f3.querySelector('[data-slot="p-magic"]').appendChild(pMagicWrap);
    }
    if (pItemWrap) {
      const lbl = pItemWrap.querySelector('label'); if (lbl) lbl.className = 'cd-field-label';
      f3.querySelector('[data-slot="p-item"]').appendChild(pItemWrap);
    }
    f3.querySelector('[data-slot="p-notes"]').appendChild(pNotes);

    const f4 = createOpeningAndContractFolio('profile', '登记预览', '复制记录');
    right.append(f1, f2, f3, f4);
    studio.append(left, right);
    sec.prepend(ribbon, studio);
    sec.classList.add('cd-ready');

    if (!val('p-gender')) setInputValue('p-gender', '男');
    if (!val('p-circuit-quantity')) setInputValue('p-circuit-quantity', 'C级 (10-29条)');
    if (!val('p-circuit-quality')) setInputValue('p-circuit-quality', 'B级 (优秀)');
  }

  /* ------------------------------------------------------------------
     7. Mount #origin-login (FGO Canon Saint Graph Incarnation)
     ------------------------------------------------------------------ */
  function mountOriginStudio() {
    const sec = document.getElementById('origin-login');
    if (!sec || sec.classList.contains('cd-ready')) return;

    const oName = document.getElementById('o-name');
    const oLine = document.getElementById('o-line');
    const oNote = document.getElementById('o-note');
    if (!oName || !oLine || !oNote) return;

    oName.placeholder = '点选上方角色，也可手填其他人物';
    oLine.placeholder = '可留空，默认跟随所选世界线';
    oNote.placeholder = '可留空，如：刚抵达冬木的夜间';

    const ribbon = createModeRibbon('origin-login');
    const studio = document.createElement('div');
    studio.className = 'cd-studio';

    const left = document.createElement('aside');
    left.className = 'cd-wing-left';
    left.innerHTML = `
      <div class="cd-left-shell">
        <div class="cd-sg-card-wrap" aria-label="人物灵基卡">
          <img class="cd-sg-art" data-or-art data-cd-src="img/fgo-creator/sg-saber-artoria.webp" alt="" draggable="false">
          <img class="cd-sg-frame" data-or-frame data-cd-src="img/fgo-creator/frame-5-saber.webp" alt="" draggable="false">
          <div class="cd-sg-nameplate">
            <strong data-or-title-name>阿尔托莉雅·潘德拉贡</strong>
            <small data-or-title-line>点选右侧角色切换</small>
          </div>
          <span class="cd-sg-stat-num cd-sg-stat-atk" data-or-atk>11,221</span>
          <span class="cd-sg-stat-num cd-sg-stat-hp" data-or-hp>15,150</span>
        </div>
      </div>
    `;

    const right = document.createElement('div');
    right.className = 'cd-wing-right';

    const f1 = document.createElement('div');
    f1.className = 'cd-folio';
    f1.innerHTML = `
      <div class="cd-folio-head">
        <h4 class="cd-folio-title">选择角色</h4>
      </div>
      <div class="cd-folio-body">
        <div class="cd-canon-roster" data-canon-roster></div>
        <div class="cd-field-grid">
          <div class="cd-field span-full" data-slot="o-name">
            <label class="cd-field-label" for="o-name">角色名</label>
          </div>
          <div class="cd-field" data-slot="o-gender">
            <label class="cd-field-label" for="o-gender">性别（立香／白野等可显式指定）</label>
            <input id="o-gender" type="text" value="依原设" placeholder="依原设 / 男 / 女 / 未指定">
            <div class="cd-micro-chips" data-or-genders></div>
          </div>
          <div class="cd-field" data-slot="o-line">
            <label class="cd-field-label" for="o-line">世界线</label>
            <div class="cd-micro-chips" data-or-lines></div>
          </div>
          <div class="cd-field span-full" data-slot="o-note">
            <label class="cd-field-label" for="o-note">备注</label>
          </div>
        </div>
      </div>
    `;
    const roster = f1.querySelector('[data-canon-roster]');
    CANON_ROSTER.forEach(c => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cd-canon-card';
      btn.dataset.canonName = c.name;
      btn.innerHTML = `<img data-cd-src="${c.img}" alt="${c.name}" draggable="false"><div><strong>${c.name}</strong><small>${c.sub}</small></div>`;
      btn.addEventListener('click', () => {
        setInputValue('o-name', c.name, 'origin-login');
        setInputValue('o-gender', '依原设', 'origin-login');
        setInputValue('o-line', c.line, 'origin-login');
        setInputValue('o-note', c.note, 'origin-login');
        refreshAllStudios();
      });
      roster.appendChild(btn);
    });

    f1.querySelector('[data-slot="o-name"]').appendChild(oName);
    f1.querySelector('[data-slot="o-line"]').insertBefore(oLine, f1.querySelector('[data-or-lines]'));
    f1.querySelector('[data-slot="o-note"]').appendChild(oNote);

    ['依原设', '男', '女', '未指定'].forEach(g => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = g;
      chip.addEventListener('click', () => { setInputValue('o-gender', g, 'origin-login'); refreshAllStudios(); });
      f1.querySelector('[data-or-genders]').appendChild(chip);
    });

    ['Fate/stay night', 'Fate/Zero', 'FGO · 冬木特异点', 'FGO · 妖精圆桌领域', '月姬', '魔法使之夜'].forEach(wl => {
      const chip = document.createElement('button');
      chip.type = 'button'; chip.className = 'cd-chip'; chip.textContent = wl;
      chip.addEventListener('click', () => { setInputValue('o-line', wl, 'origin-login'); refreshAllStudios(); });
      f1.querySelector('[data-or-lines]').appendChild(chip);
    });

    const f2 = createOpeningAndContractFolio('origin-login', '登记预览', '复制记录');
    right.append(f1, f2);
    studio.append(left, right);
    sec.prepend(ribbon, studio);
    sec.classList.add('cd-ready');
  }

  /* ------------------------------------------------------------------
     8. Mount #preview-all Archive Desk
     ------------------------------------------------------------------ */
  function mountArchiveDesk() {
    const sec = document.getElementById('preview-all');
    if (!sec || sec.classList.contains('cd-ready')) return;

    const ribbon = createModeRibbon('preview-all');
    sec.prepend(ribbon);

    const pvItem = sec.querySelector('.pv-item');
    const mergeEl = document.getElementById('record-merge');
    if (pvItem && mergeEl) {
      const bar = document.createElement('div');
      bar.className = 'cd-archive-bar';
      bar.innerHTML = `
        <div class="cd-source-pills">
          <button type="button" class="cd-chip is-on" data-src-pick="auto">自动</button>
          <button type="button" class="cd-chip" data-src-pick="servant-profile">英灵</button>
          <button type="button" class="cd-chip" data-src-pick="profile">魔术师</button>
          <button type="button" class="cd-chip" data-src-pick="origin-login">原角色</button>
        </div>
        <div class="cd-source-pills">
          <button type="button" class="cd-chip is-on" data-archive-opening="direct">序章自选开局</button>
          <button type="button" class="cd-chip" data-archive-opening="genesis">指定开局方向</button>
        </div>
      `;
      pvItem.insertBefore(bar, mergeEl);
      bar.querySelectorAll('[data-src-pick]').forEach(btn => {
        btn.addEventListener('click', () => { state.forcedSource = btn.dataset.srcPick; refreshAllStudios(); });
      });
      bar.querySelectorAll('[data-archive-opening]').forEach(btn => {
        btn.addEventListener('click', () => { state.openingMode = btn.dataset.archiveOpening; refreshAllStudios(); });
      });
    }

    const buildRec = document.getElementById('build-record');
    if (buildRec) {
      buildRec.addEventListener('click', (e) => {
        e.stopImmediatePropagation();
        refreshAllStudios();
      }, true);
    }
    sec.classList.add('cd-ready');
  }

  /* ------------------------------------------------------------------
     9. Live Synchronization Loop
     ------------------------------------------------------------------ */
  function setDeferredImg(el, url) {
    if (!el || !url) return;
    el.dataset.cdSrc = url;
    const active = location.hash.slice(1) || document.body?.dataset?.screen || 'home';
    const sec = el.closest('section.tm-section');
    if (!sec || sec.id === active) {
      if (el.getAttribute('src') !== url) el.setAttribute('src', url);
    }
  }

  function hydrateActiveStudioImages() {
    const active = location.hash.slice(1) || document.body?.dataset?.screen || 'home';
    if (!['profile', 'servant-profile', 'origin-login', 'preview-all'].includes(active)) return;
    const sec = document.getElementById(active);
    if (!sec) return;
    sec.querySelectorAll('img[data-cd-src]').forEach(im => {
      const target = im.dataset.cdSrc;
      if (target && im.getAttribute('src') !== target) im.setAttribute('src', target);
    });
  }

  function refreshAllStudios() {
    hydrateActiveStudioImages();
    const world = getSelectedWorldInfo();
    const talents = getTalentRollSummary();

    $$('[data-cd-world-pill]').forEach(el => { el.textContent = world.short; });
    $$('[data-cd-talent-pill]').forEach(el => { el.textContent = talents.pillText; });
    $$('[data-opening-mode]').forEach(btn => btn.classList.toggle('is-on', btn.dataset.openingMode === state.openingMode));
    $$('[data-archive-opening]').forEach(btn => btn.classList.toggle('is-on', btn.dataset.archiveOpening === state.openingMode));
    $$('[data-genesis-hint-wrap]').forEach(w => {
      w.hidden = state.openingMode !== 'genesis';
      const inp = w.querySelector('input');
      if (inp && inp.value !== state.genesisHint) inp.value = state.genesisHint;
    });
    $$('[data-src-pick]').forEach(btn => btn.classList.toggle('is-on', btn.dataset.srcPick === state.forcedSource));

    /* --- #servant-profile --- */
    const svSec = document.getElementById('servant-profile');
    if (svSec && svSec.classList.contains('cd-ready')) {
      const clsId = val('s-class') || 'Saber';
      const meta = CLASS_META.find(c => c.id === clsId) || CLASS_META[0];
      const sNameVal = val('s-name');
      const sAlignVal = val('s-alignment') || '秩序·善';
      const sMasterVal = val('s-master') || '待定';

      $$('.cd-class-tile', svSec).forEach(t => t.classList.toggle('is-selected', t.dataset.classId === clsId));
      $$('.cd-align-cell', svSec).forEach(c => c.classList.toggle('is-on', c.dataset.alignVal === sAlignVal));

      const sgHit = SAINT_GRAPHS[sNameVal];
      const frameImg = $('[data-sv-frame]', svSec);
      const artImg = $('[data-sv-art]', svSec);
      if (frameImg) setDeferredImg(frameImg, `img/fgo-creator/frame-5-${meta.slug}.webp`);
      if (artImg) {
        artImg.style.display = '';
        if (sgHit) {
          artImg.classList.remove('is-classcard');
          setDeferredImg(artImg, sgHit.sg);
        } else {
          artImg.classList.add('is-classcard');
          const goldCard = `img/fgo-creator/card-gold-${meta.slug}.webp`;
          setDeferredImg(artImg, goldCard);
        }
      }

      const titleName = $('[data-sv-title-name]', svSec);
      if (titleName) titleName.textContent = sNameVal || `${meta.id} · ${meta.cn}`;
      const titleSub = $('[data-sv-title-sub]', svSec);
      if (titleSub) titleSub.textContent = `${sAlignVal} ｜ 御主：${sMasterVal}`;

      const RANKS = ['E', 'D', 'C', 'B', 'A', 'EX'];
      let totalScore = 0;
      const scores = [];
      const pts = [];
      const dotsHtml = [];
      PARAM_DEFS.forEach((p, idx) => {
        const rawRk = val(p.id) || 'B';
        const { base, mod } = parseParamRank(rawRk);
        const fullRk = base === 'EX' ? 'EX' : (base + mod);
        const rkIdx = RANKS.indexOf(base);
        const row = $(`[data-param-row="${p.id}"]`, svSec);
        if (row) {
          const badge = $('[data-param-badge]', row);
          if (badge) {
            badge.textContent = fullRk;
            badge.classList.toggle('is-plus', Boolean(mod && mod.includes('+')) || base === 'EX');
          }
          $$('.cd-rank-pip', row).forEach((pip, i) => {
            pip.classList.toggle('is-filled', i < rkIdx);
            pip.classList.toggle('is-active', i === rkIdx);
          });
          const modGroup = $('[data-mod-group]', row);
          if (modGroup) {
            modGroup.classList.toggle('is-disabled', base === 'EX');
            $$('.cd-mod-btn', modGroup).forEach(mb => mb.classList.toggle('is-on', mb.dataset.mod === mod));
          }
        }
        const sc = scoreParamRank(fullRk);
        scores.push(sc);
        totalScore += sc;
        const r = (sc / 6.0) * 72;
        const [x, y] = polarPoint(120, 110, r, idx);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        dotsHtml.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.3" fill="#ffe08a" stroke="#0d2140" stroke-width="1.2"/>`);
      });

      const poly = $('[data-radar-poly]', svSec); if (poly) poly.setAttribute('points', pts.join(' '));
      const dots = $('[data-radar-dots]', svSec); if (dots) dots.innerHTML = dotsHtml.join('');

      const atkNum = Math.round(7400 + (scores[0] * 620 + scores[2] * 380 + scores[5] * 410));
      const hpNum  = Math.round(8800 + (scores[1] * 690 + scores[3] * 420 + scores[4] * 340));
      const atkEl = $('[data-sv-atk]', svSec); if (atkEl) atkEl.textContent = atkNum.toLocaleString('en-US');
      const hpEl  = $('[data-sv-hp]', svSec);  if (hpEl)  hpEl.textContent  = hpNum.toLocaleString('en-US');

      const avg = totalScore / 6;
      const grade = avg >= 5.2 ? 'EX' : avg >= 4.4 ? 'A+' : avg >= 3.6 ? 'B+' : 'C+';
      const gradeEl = $('[data-sv-power-grade]', svSec); if (gradeEl) gradeEl.textContent = grade;

      const svText = buildBespokeServantDossier();
      const svPre = $('[data-live-contract]', svSec); if (svPre) svPre.textContent = svText;
    }

    /* --- #profile --- */
    const mgSec = document.getElementById('profile');
    if (mgSec && mgSec.classList.contains('cd-ready')) {
      const pNameVal = val('p-name');
      const pOriginVal = val('p-origin');
      const pBirthVal = val('p-birth');
      const pQtyVal = val('p-circuit-quantity') || 'C级 (10-29条)';
      const pQualVal = val('p-circuit-quality') || 'B级 (优秀)';

      $$('[data-qty-strip] .cd-tier-btn', mgSec).forEach(b => b.classList.toggle('is-on', b.dataset.tierVal === pQtyVal));
      $$('[data-qual-strip] .cd-tier-btn', mgSec).forEach(b => b.classList.toggle('is-on', b.dataset.tierVal === pQualVal));

      const nmEl = $('[data-mg-title-name]', mgSec); if (nmEl) nmEl.textContent = pNameVal || '魔术师登记';
      const subEl = $('[data-mg-title-sub]', mgSec);
      if (subEl) subEl.textContent = `${pOriginVal ? '起源：' + pOriginVal : '起源待定'} · ${pBirthVal || '出身待定'}`;
      const crestOrg = $('[data-mg-crest-origin]', mgSec);
      if (crestOrg) crestOrg.textContent = (pOriginVal || '未定').slice(0, 4);

      const pctOf = (s) => s.startsWith('EX') ? 100 : s.startsWith('A') ? 84 : s.startsWith('B') ? 66 : s.startsWith('C') ? 46 : 26;
      const qtyPct = pctOf(pQtyVal), qualPct = pctOf(pQualVal);
      const qTxt = $('[data-mg-qty-txt]', mgSec); if (qTxt) qTxt.textContent = pQtyVal.split(' ')[0];
      const qBar = $('[data-mg-qty-bar]', mgSec); if (qBar) qBar.style.width = qtyPct + '%';
      const qlTxt = $('[data-mg-qual-txt]', mgSec); if (qlTxt) qlTxt.textContent = pQualVal.split(' ')[0];
      const qlBar = $('[data-mg-qual-bar]', mgSec); if (qlBar) qlBar.style.width = qualPct + '%';

      const avg = (qtyPct + qualPct) / 2;
      const arcEl = $('[data-mg-circuit-arc]', mgSec);
      if (arcEl) {
        const circ = 414.7;
        const filled = Math.round((avg / 100) * circ);
        arcEl.setAttribute('stroke-dasharray', `${filled} ${Math.ceil(circ)}`);
      }
      const rankTag = pBirthVal.includes('无魔术回路')
        ? '无魔术回路'
        : (avg >= 92 ? '回路 · 规格外' : avg >= 76 ? '回路 · 异质' : avg >= 58 ? '回路 · 优秀' : avg >= 40 ? '回路 · 良质' : '回路 · 平庸');
      const rtEl = $('[data-mg-rank-tag]', mgSec); if (rtEl) rtEl.textContent = rankTag;

      const magCnt = ((window.__getCustomList && window.__getCustomList('magic')) || []).length;
      const itmCnt = ((window.__getCustomList && window.__getCustomList('item')) || []).length;
      const mcEl = $('[data-mg-magic-cnt]', mgSec); if (mcEl) mcEl.textContent = `${magCnt} 项`;
      const icEl = $('[data-mg-item-cnt]', mgSec); if (icEl) icEl.textContent = `${itmCnt} 件`;

      const mgText = buildBespokeMagusDossier();
      const mgPre = $('[data-live-contract]', mgSec); if (mgPre) mgPre.textContent = mgText;
    }

    /* --- #origin-login --- */
    const orSec = document.getElementById('origin-login');
    if (orSec && orSec.classList.contains('cd-ready')) {
      const oNameVal = val('o-name');
      const oLineVal = val('o-line');
      $$('.cd-canon-card', orSec).forEach(c => c.classList.toggle('is-on', c.dataset.canonName === oNameVal));

      const sgHit = oNameVal ? SAINT_GRAPHS[oNameVal] : SG_DB.artoria;
      const nmEl = $('[data-or-title-name]', orSec);
      if (nmEl) nmEl.textContent = oNameVal || '阿尔托莉雅·潘德拉贡';
      const lnEl = $('[data-or-title-line]', orSec);
      if (lnEl) lnEl.textContent = oLineVal || (oNameVal ? (world.short !== '未选择' ? world.short : '原著人物') : '点选右侧角色切换');

      const orArt = $('[data-or-art]', orSec);
      const orFrame = $('[data-or-frame]', orSec);
      const orAtk = $('[data-or-atk]', orSec);
      const orHp = $('[data-or-hp]', orSec);
      if (orArt && orFrame) {
        orArt.style.display = '';
        if (sgHit) {
          orArt.classList.remove('is-classcard');
          setDeferredImg(orArt, sgHit.sg);
          setDeferredImg(orFrame, `img/fgo-creator/frame-5-${sgHit.frame}.webp`);
          if (orAtk) orAtk.textContent = sgHit.atk;
          if (orHp) orHp.textContent = sgHit.hp;
        } else {
          orArt.classList.add('is-classcard');
          setDeferredImg(orArt, 'img/fgo-creator/card-gold-ruler.webp');
          setDeferredImg(orFrame, 'img/fgo-creator/frame-5-ruler.webp');
          if (orAtk) orAtk.textContent = '11,500';
          if (orHp) orHp.textContent = '14,200';
        }
      }

      const orText = buildBespokeOriginDossier();
      const orPre = $('[data-live-contract]', orSec); if (orPre) orPre.textContent = orText;
    }

    /* --- #preview-all --- */
    const recMerge = document.getElementById('record-merge');
    if (recMerge) {
      // Each dossier already includes the selected talents.
      recMerge.textContent = resolveActiveDossierText();
      recMerge.style.whiteSpace = 'pre-wrap';
    }
  }

  function boot() {
    mountServantStudio();
    mountMagusStudio();
    mountOriginStudio();
    mountArchiveDesk();
    refreshAllStudios();

    let raf = 0;
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(refreshAllStudios);
    };
    ['input', 'change', 'click'].forEach(ev => {
      document.addEventListener(ev, (e) => {
        const t = e.target;
        if (!t) return;
        if (t.matches?.('input, select, textarea, .p-add, .p-del, .np-add, .fs-card, .pick-row *, [data-tl-choice], .anchor-timeline-pick')) {
          schedule();
        }
      });
    });
    window.addEventListener('hashchange', schedule);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(boot, 60));
  } else {
    setTimeout(boot, 60);
  }
})();
