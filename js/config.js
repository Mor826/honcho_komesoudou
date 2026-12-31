// 『本朝米騒動 ── 太政官・主計寮非常大福帳』定数・バランス係数・トレイ枚数マスタ（v1.0.0）
window.Honcho = window.Honcho || {};

window.Honcho.Config = {
  VERSION: '1.0.0',
  CACHE_BUST: '20261231v100',
  PUBLIC_URL: 'https://mor826.github.io/daijokan-rice-panic/',
  MAX_TURNS: 12,
  BASE_AP: 2,
  MAX_FUNDS: 6,
  REQUIRED_RESERVE: 112,
  BACKING_SAFE_RATIO: 82,
  MARKET_SAFE_MIN: 60,
  MARKET_SAFE_MAX: 98,
  MARKET_OVERHEAT_LINE: 100,
  MARKET_MAX_CRASH: 135,
  MODERATE_WARN_LINE: 40,
  MODERATE_CRISIS_LINE: 50,
  FACTION_MIN_CONS: 18,
  FACTION_MIN_MOD: 8,
  FOG_WARN_THRESHOLD: 38,
  FOG_CRIT_THRESHOLD: 22,
  OVERTIME_VIRTUE_COST: 5, // 居残り（名札+1＆トレイ総シャッフル）の基本不徳コスト
  OVERTIME_STREAK_EXTRA_COST: 5, // 二ヶ月連続居残り時の追加通報ペナルティ（計-10）
  SPECIAL_BOND_VIRTUE_COST: 18, // 徳を大幅に切って公費+3を積むカードの必要徳コスト
  MEDS_FREE_LIMIT: 10, // 胃薬10箱までは通常業務の範囲（残業換算なし）
  MEDS_PER_OVERTIME: 4, // 10箱を超えた分は4箱たまるごとに居残り+1回分として換算
  RANK_S_MAX_OVERTIME: 3,
  RANK_SS_MIN_CROP: 106, // 豊作（良）以上かつ新律令可決で最上位エンドSS（勲三等）
  PATCH_PASS_THRESHOLD: 60,
  BLOOD_SEAL_PER_BYPASS: 35,

  MONTHS: [
    { turn: 1, month: 10, wafu: '神無月', yearLabel: '皇紀二六八六年 十月', season: '秋（凶作発覚）', demand: 18 },
    { turn: 2, month: 11, wafu: '霜月', yearLabel: '皇紀二六八六年 十一月', season: '初冬（新米流通）', demand: 18 },
    { turn: 3, month: 12, wafu: '師走', yearLabel: '皇紀二六八六年 十二月', season: '年末決算・寒波前', demand: 20 },
    { turn: 4, month: 1, wafu: '睦月', yearLabel: '皇紀二六八七年 一月', season: '正月朝議・厳冬', demand: 19 },
    { turn: 5, month: 2, wafu: '如月', yearLabel: '皇紀二六八七年 二月', season: '北方酷寒・春作準備', demand: 19 },
    { turn: 6, month: 3, wafu: '弥生', yearLabel: '皇紀二六八七年 三月', season: '春作期限・大巻狩り', demand: 19 },
    { turn: 7, month: 4, wafu: '卯月', yearLabel: '皇紀二六八七年 四月', season: '端境期入口・議会開会', demand: 20 },
    { turn: 8, month: 5, wafu: '皐月', yearLabel: '皇紀二六八七年 五月', season: '田植期・海外視察来訪', demand: 20 },
    { turn: 9, month: 6, wafu: '水無月', yearLabel: '皇紀二六八七年 六月', season: '梅雨・対外信義試練', demand: 21 },
    { turn: 10, month: 7, wafu: '文月', yearLabel: '皇紀二六八七年 七月', season: '端境期ピーク・盛夏', demand: 23 },
    { turn: 11, month: 8, wafu: '葉月', yearLabel: '皇紀二六八七年 八月', season: '台風警戒・法案上程', demand: 23 },
    { turn: 12, month: 9, wafu: '長月', yearLabel: '皇紀二六八七年 九月', season: '早場新米・二院大評定', demand: 17 }
  ],

  DIFFICULTIES: {
    normal: {
      id: 'normal',
      name: '通常（平年回復見込 ／ 稟議トレイ5枠）',
      desc: '毎月下僚から上がる5件の稟議から決裁する標準難度。堂島の適正温度（60〜98）を保ち、加賀守との最終論戦に挑む。',
      traySize: 5,
      initRice: 122,
      initFiveGrain: 10,
      initMarket: 74,
      initVirtue: 55,
      initCropIndex: 74,
      initFunds: 3,
      regionOffset: -2,
      summerPenalty: 0,
      fogBlindsRelief: false
    },
    hard: {
      id: 'hard',
      name: '高難度（二年連続大冷夏 ／ 稟議トレイ4枠）',
      desc: '毎月の稟議トレイが4枠に絞られ、翌夏冷夏（作況-6）＆霧未解除での救恤対象漏れが襲う本格難度。完走で極秘付録解禁！',
      traySize: 4,
      initRice: 106,
      initFiveGrain: 8,
      initMarket: 66,
      initVirtue: 50,
      initCropIndex: 70,
      initFunds: 2,
      regionOffset: -7,
      summerPenalty: 6,
      fogBlindsRelief: true
    }
  },

  NEWS_MILESTONES: [
    {
      threshold: 85,
      headline: '【国営放送 十八時農事報道】大相撲千秋楽に続き陰陽寮速報──諸国の五穀勧奨と増産施策により本朝総石高見込み「八五」へ回復！',
      marketBonus: 8,
      virtueBonus: 2,
      consBoost: 3
    },
    {
      threshold: 95,
      headline: '【国営放送 十八時農事報道】陰陽寮・主計寮共同発表──新技術投入が奏功し予想作況「九五（平年近傍）」へ大幅改善！堂島市場が一気に沸騰！',
      marketBonus: 11,
      virtueBonus: 3,
      consBoost: 4
    },
    {
      threshold: 100,
      headline: '【国営放送 十八時特別報道】快挙！本朝総石高見込みが平年水準「一〇〇」の大台を突破！堂島先物が過熱気味に急騰、農本保守派も気勢を上げる！',
      marketBonus: 13,
      virtueBonus: 4,
      consBoost: 5
    }
  ],

  // 作況指数の伝統統計区分（99〜101＝平年並、102〜105＝やや良、106〜109＝豊作、110以上＝大豊作）
  getCropGradeLabel(cropIndex) {
    if (cropIndex >= 110) return '大豊作!';
    if (cropIndex >= 106) return '豊作!';
    if (cropIndex >= 102) return 'やや良';
    if (cropIndex >= 99) return '平年並';
    if (cropIndex >= 95) return 'やや不良';
    if (cropIndex >= 91) return '不良';
    return '凶作';
  },

  ENDINGS_CATALOG: [
    { id: 'SS', icon: '🌟', name: 'エンドSS：富国強米・新律令二・一成立（勲三等）', hint: '独断0・実効居残り3回以下・最終作況106(豊作)以上で二院採決60%以上可決' },
    { id: 'S', icon: '🏆', name: 'エンドS：新律令二・一成立（勲四等）', hint: '独断0・実効居残り3回以下で二院採決60%以上可決（作況105以下）' },
    { id: 'A', icon: '🌸', name: 'エンドA：富国強米・職務完遂（感状）', hint: '独断0で12ヶ月完走（現行米本位制維持または実効居残り4回以上）' },
    { id: 'B', icon: '🔥', name: 'エンドB：義の独断と電子血判百万筆（お遍路）', hint: '緊急独断を使用しつつ高い徳と大評定で必要電子血判を集め減刑' },
    { id: 'BAD_HUNGER', icon: '💀', name: '失脚：路上の困窮・米蔵枯渇', hint: 'いずれかの地域安寧または中央流通米が0に到達' },
    { id: 'BAD_MARKET', icon: '📉', name: '失脚：堂島おこめ券デフレ恐慌', hint: '裏付け割れ等で堂島景況が0に到達' },
    { id: 'BAD_OVERHEAT', icon: '🌋', name: '失脚：堂島米価暴騰・市中米騒動', hint: '先物過熱を放置し堂島景況が135に到達' },
    { id: 'BAD_IMPEACH', icon: '⚖️', name: '失脚：事後査問・電子血判不足', hint: '緊急独断後の査問で電子血判が規定数に届かず強制隠居' }
  ]
};
