// 『本朝米騒動 ── 太政官・主計寮非常大福帳』マスタデータ（v0.6.0：用語ツールチップ辞書・徳消費公費カード・14施策プール）
window.Honcho = window.Honcho || {};

window.Honcho.Data = {
  CHARACTERS: {
    protagonist: { name: '権主計頭（姉上）', role: '穀倉非常対策室長・従五位下', icon: '👔' },
    kazue: { name: '主計頭', role: '民部省主計寮・直属上司', icon: '📜' },
    honzo: { name: '本草博士', role: '典薬寮（小石川御薬園出身）', icon: '🌿' },
    tenmon: { name: '天文博士', role: '陰陽寮（浅草天文台出身）', icon: '🔭' },
    genba: { name: '玄蕃頭', role: '治部省玄蕃寮（外務・典礼）', icon: '🎩' },
    kaga: { name: '加賀守', role: '北陸国司・農本保守派筆頭', icon: '🏯' },
    hizen: { name: '肥前大親方', role: '工部省伝習所・重工班', icon: '⚙️' },
    owari: { name: '尾張商工総代', role: '東海・堂島商工派代表', icon: '🧮' },
    kii: { name: '紀伊顧問', role: '電子目安箱・司法審議会', icon: '🚲' },
    dazai: { name: '大宰少弐', role: '西京・博多鴻臚館通商官', icon: '🚢' },
    mito: { name: '水戸のご隠居', role: '風土記編纂・諸国漫遊中', icon: '🦯' },
    jiro: { name: '次郎', role: '甥（武州横浜伝習所付属生）', icon: '🎴' }
  },

  // インライン用語ツールチップ辞書（長い語から順にマッチさせ、初見プレイヤーへ1行解説を表示）
  TERMS: [
    {
      key: '白軍コサック郡司',
      reading: 'はくぐんこさっくぐんじ',
      desc: '革命時に本朝が保護し、気候と馬文化が合う北海道・上川盆地へ入植して郡司（首長）に定着したロシア亡命騎兵の末裔。'
    },
    {
      key: '自称ローマ市民',
      reading: 'じしょうろーましみん',
      desc: '「律令（Ritsuryo）」をローマ帝国の親戚と信じ、「開拓五年で市民権をくれるローマ（本朝）へ！」と北海道へ帰化した熱血東欧系開拓士たち。'
    },
    {
      key: 'おこめ券本位制',
      reading: 'おこめけんほんいせい',
      desc: '実物の米収穫高を通貨の発行裏付けとする本朝の経済基盤。民が芋で満腹でも米が減ると通貨と都市決済が縮む。'
    },
    {
      key: '自称・南洋道',
      reading: 'じしょう・なんようどう',
      desc: '戦後に独立した旧委任統治領の南方諸島国。律令制度が8割互換で残っており、米の三毛作で本朝経済を支える友邦。'
    },
    {
      key: '大型タイピン',
      reading: 'おおがたたいぴん',
      desc: '廃刀令で刀を置く代わりに、難関の「国司元服（武士資格）」合格者だけに着用が許された特権バッジ（銃刀法で規定）。'
    },
    {
      key: '小石川御薬園',
      reading: 'こいしかわおやくえん',
      desc: '江戸時代から続く医薬・植物・農学（バイオ）の最高研究機関（典薬寮）。救荒作物・甘藷（サツマイモ）研究の聖地。'
    },
    {
      key: '無利子国債',
      reading: 'むりしこくさい',
      desc: '「利息を取るのは不徳」という法理により金利0%で発行される公債。引き受けや償還放棄（自主奉納）が家門の「徳」になる。'
    },
    {
      key: '徳ハンター',
      reading: 'とくはんたー',
      desc: '他人の粗探しでは評価が上がらない加点主義社会ゆえ、「困り事を助けて自分の徳を稼ごう」と頼んでもいないのに押しかけるお節介な善意層。'
    },
    {
      key: '電子血判',
      reading: 'でんしけっぱん',
      desc: '全国の公民が電子米穀手帳の指紋認証で送る減刑嘆願請願。日頃「徳」を積んだ高官が救民の独断で裁かれた際の唯一の命綱。'
    },
    {
      key: '空輜重隊',
      reading: 'くうしちょうたい',
      desc: '戦闘機よりも最優先で整備された本朝自慢の大型輸送機・救援航空部隊。孤立集落や被災地へ備蓄米と塩を即座に空輸する。'
    },
    {
      key: '料理髪上',
      reading: 'りょうりかみあげ',
      desc: '郡司の専門実技試験に合格した公認の家政・調理スペシャリスト（家政士）。地域の炊き出し兵站や大家族の台所を仕切るプロ。'
    },
    {
      key: '国司裳着',
      reading: 'こくしもぎ',
      desc: '女性の正規成人資格（女史）試験。合格者は大家族の経理財務・大福帳を取り仕切るCFO（内向き決裁権者）や官職を担う。'
    },
    {
      key: 'おむぎ券',
      reading: 'おむぎけん',
      desc: '中庸派が提案する麦・雑穀裏付けの補助通貨。おこめ券と二本立てにすると価値の高いおこめ券が退蔵蒸発する（グレシャムの法則の罠）。'
    },
    {
      key: '鴻臚館',
      reading: 'こうろかん',
      desc: '西京（博多・長崎）にのみ置かれた唯一の対外貿易・通関窓口。縦書き大福帳と国際会計の変換やコンテナ直接物々交換を担う。'
    },
    {
      key: '昌平坂',
      reading: 'しょうへいざか',
      desc: '旧幕府学問所の系譜を継ぐ、国学・漢文・律令経世学（経済政策）の文系最高峰エリート校。主人公（姉上）の母校。'
    },
    {
      key: '八咫烏',
      reading: 'やたがらす',
      desc: '高度20kmの成層圏を常時滞空する太陽光・燃料電池式の超大型無人観測機。陰陽寮の精密気象予測と通信中継を担う。'
    },
    {
      key: '通貴',
      reading: 'つうき',
      desc: '冠位五位以上の高級官僚・貴族層（主人公も従五位下で該当）。強い権限と貴族院資格を持つ反面、律令違反時は死罪となる重責を負う。'
    },
    {
      key: '雑徭',
      reading: 'ぞうよう',
      desc: '道路補修・雪かき・消防から対羆（クマ）警備まで、地域の公民が交代で担う無償の公共奉仕義務。おかげで行政予算が極小で済む。'
    }
  ],

  GLOSSARY: [
    { term: 'おこめ券本位制', desc: '実物の米収穫高を通貨の発行裏付けとする経済基盤。郷里が芋や蕎麦で満腹でも、米が減ると通貨と都市決済が収縮する。' },
    { term: '稟議トレイと居残りシャッフル', desc: '毎月下僚から上がる4〜5件の稟議書から決裁する。『居残り』を選ぶと徳-5と引き換えに行動名札+1枠を得てトレイの稟議書を総入れ替えできる。' },
    { term: '五穀準備規定（新律令二・一）', desc: '流通通貨は「おこめ券一本」を守りつつ、裏付け準備資産にのみ五穀を算入する制度改革。中庸派の補助通貨「おむぎ券」は悪貨が良貨を駆逐する罠。' },
    { term: '通貴（つうき）と電子血判', desc: '五位以上の高官（主人公も該当）。稟議を飛ばす独断専行は死罪対象だが、救われた国民から指紋認証『電子血判』が集まれば四国お遍路へ減刑される。' }
  ],

  REGIONS: [
    {
      id: 'north',
      name: '北方・蝦夷',
      sub: '北京（稚内百五十万）・上川・奥羽',
      icon: '❄️',
      initWellbeing: 58,
      baseTribute: 1,
      proneToOverTribute: true,
      desc: '冷害直撃と冬季吹雪で孤立しやすい最前線。開拓士や郷里が「痩せ我慢上納」で無理を重ねやすく、実妹一家も暮らす要警戒地域。'
    },
    {
      id: 'hokuriku',
      name: '北陸・穀倉',
      sub: '加賀千万石・越後',
      icon: '🌾',
      initWellbeing: 82,
      baseTribute: 4,
      proneToOverTribute: false,
      desc: '本朝最大の米どころにして農本保守派の牙城。上納余力は極めて厚いが、おこめ券の裏付け変更には頑強に抵抗する。'
    },
    {
      id: 'kanto',
      name: '東国・行政都',
      sub: '東京（江戸）・武州横浜',
      icon: '🏙️',
      initWellbeing: 64,
      baseTribute: 1,
      proneToOverTribute: false,
      desc: '太政官のお膝元にして大消費地。耕す庭を持たぬ町人が多く、流通米不足・自粛デフレ・堂島米価高騰（100超え）の直撃を受ける。'
    },
    {
      id: 'kinai',
      name: '畿内・商業都',
      sub: '正京（平安京）・南京（大阪堂島）',
      icon: '⚖️',
      initWellbeing: 67,
      baseTribute: 1,
      proneToOverTribute: false,
      desc: '冠位貴族院と天下の台所・中央米蔵を擁する金融中枢。堂島が冷えすぎても過熱（100超え）しても市中の安寧が揺らぐ。'
    },
    {
      id: 'seikai',
      name: '西海・対外関所',
      sub: '西京（博多・長崎）・南洋回廊',
      icon: '🚢',
      initWellbeing: 73,
      baseTribute: 2,
      proneToOverTribute: true,
      desc: '鴻臚館のコンテナ直接バーターと自称・南洋道「三毛作」の玄関口。海運と温暖気候で比較的底堅い。'
    }
  ],

  // 全14施策プール（この中から毎月4〜5件が『今月の稟議トレイ』へ抽選される！）
  ACTIONS: [
    // 【第1層：恒久通達】
    {
      id: 'edict_five_grain',
      layer: 'edict',
      unlockTurn: 1,
      name: '早生五穀・空き庭開墾の勧奨',
      badge: '恒久通達',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '発令時：五穀評価+4・徳+1 ／ 毎月：上納米+5万石・五穀+2（副作用：中庸派↑・北方の痩せ我慢発生）',
      desc: '全国の里長へ早生の蕎麦・甘藷・麦の作付けを勧奨する。その日のうちに空き庭が開墾され白米の自主上納が始まるが、畑作派（中庸派）の発言力と北国の痩せ我慢競争も過熱する。'
    },
    {
      id: 'edict_seed_protect',
      layer: 'edict',
      unlockTurn: 2,
      name: '種籾・童形保護の一等感状通達',
      badge: '恒久通達',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '発令時：徳+3・過剰上納停止 ／ 毎月：全地域の「痩せ我慢過剰上納」を完全防止＆安寧+2（無理な上納米-2）',
      desc: '「上納石高よりも、来春の種籾と童形（子供）の栄養を厚く守り抜いた里にこそ一等の徳を記帳す」と評価基準を書き換え、善意の自爆コンペにブレーキをかける。'
    },
    {
      id: 'edict_new_menu',
      layer: 'edict',
      unlockTurn: 3,
      name: '新献立・市中和楽の商い顕彰',
      badge: '恒久通達',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '発令時：堂島景況+9・都市安寧+6 ／ 毎月：自粛不況を反転し景況+3（※景況100超えの過熱に注意！）',
      desc: '本草博士と料理髪上の五穀・外米献立を顕彰し、徳ハンターの自粛圧力を「店を応援する徳積み」へ反転させる。効き目が強いため終盤の堂島過熱（100超え）には注意。'
    },

    // 【第2層：富国強米プロジェクト】
    {
      id: 'proj_nanyo',
      layer: 'project',
      unlockTurn: 2,
      maxUses: 1,
      name: '自称・南洋道「緊急四毛作」要請',
      badge: '富国強米事業',
      apCost: 1,
      fundCost: 2,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '予想作況+10・翌月より純正南洋新米+5万石/月（公費2消費・保守派+6%）',
      desc: '化学肥料と自動農機を自称・南洋道へ大量投入し、三毛作を「四毛作」へ引き上げる。本朝の公式総石高に算入される純正米が毎月安定流入する。'
    },
    {
      id: 'proj_coal_heat',
      layer: 'project',
      unlockTurn: 4,
      maxUses: 1,
      name: '石炭液化プラント排熱・温水灌漑',
      badge: '富国強米事業',
      apCost: 1,
      fundCost: 1,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '予想作況+7・北方安寧+12・冷夏被害を半減！（公費1消費・保守派+4%）',
      desc: '北海道の石炭液化工場および製鉄所の余剰排熱を用水路へ直結し、冷夏でも水田水温を物理キープする北方防衛農法。高難度の二年連続冷夏対策としても有効。'
    },
    {
      id: 'proj_rain',
      layer: 'project',
      unlockTurn: 5,
      maxUses: 2,
      name: '工部省・人工降雨砲 ＆ 八咫烏連携',
      badge: '富国強米事業',
      apCost: 1,
      fundCost: 2,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '予想作況+8・流通米+7万石・全地域安寧+5・徳+2（公費2消費・最大2回・保守派+6%）',
      desc: '陰陽寮の成層圏機『八咫烏』の観測に合わせ、肥前大親方謹製の人工降雨ロケット砲を撃ち込み水田を潤す。十八時農事ニュース報道の切り札。'
    },
    {
      id: 'proj_megafloat',
      layer: 'project',
      unlockTurn: 7,
      maxUses: 1,
      name: '和船工学CLTメガフロート海上水田',
      badge: '富国強米ロマン',
      apCost: 1,
      fundCost: 3,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '予想作況+12・流通米+10万石・東国/畿内安寧+6・徳+3（公費3消費・保守派+8%）',
      desc: '「耕地が限界なら海に田を浮かべればよい」──宮大工の継手技術・木材複合材・海水淡水化装置を結集し東京湾に巨大浮体水田を建造する（海外衛星が緑色の謎空母と誤認）。'
    },

    // 【第3層：月次実務コマンド】
    {
      id: 'act_fudoki',
      layer: 'monthly',
      unlockTurn: 1,
      cooldown: 1,
      name: '目安箱・風土記実態調査（霧解除＆過剰上納差戻）',
      badge: '月次実務',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '全5地域の霧を3ヶ月解除 ＋ 現に「過剰上納中」の里のみ上納分を差戻し（安寧+10・徳+2 ／ 隔月）',
      desc: '電子目安箱と風土記網を照合し諸国の真の余力を暴く（※高難度では『正規救恤』を正確に届ける事前調査として重要。通常の安寧回復は実米を送る『正規救恤』で行う）。'
    },
    {
      id: 'act_relief',
      layer: 'monthly',
      unlockTurn: 1,
      nextMonthDelivery: true,
      name: '正規稟議による重点地域救恤（翌月着）',
      badge: '月次実務',
      apCost: 1,
      fundCost: 0,
      riceCost: 8,
      virtueCost: 0,
      shortEffect: '流通米8万石を割き、困窮2地域へ合法救恤（翌月初着で安寧+22・徳+2 ※高難度は霧未解除だと対象誤認注意）',
      desc: '十七条憲法第十七条の合議階梯を正しく経て救恤米を発送する。寒波や都市消耗で減った地域体力を大きく回復する王道手段。'
    },
    {
      id: 'act_barter',
      layer: 'monthly',
      unlockTurn: 2,
      nextMonthDelivery: true,
      name: '西京（博多）コンテナ直接バーター（翌月着）',
      badge: '月次実務',
      apCost: 1,
      fundCost: 1,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '公費1消費 → 翌月初に流通米+17万石到着・五穀評価+4・堂島景況+2',
      desc: '鴻臚館にて工部省の精密工作機械や対羆用・炭素繊維長槍をコンテナで直接物々交換し、友邦・米国の穀物を調達する。'
    },
    {
      id: 'act_cool_market',
      layer: 'monthly',
      unlockTurn: 3,
      name: '堂島への官米売りオペ（相場鎮静）',
      badge: '月次実務',
      apCost: 1,
      fundCost: 0,
      riceCost: 6,
      virtueCost: 0,
      shortEffect: '流通米6万石を堂島市場へ放出 → 堂島景況-16（過熱冷却！）・東国/畿内安寧+8・徳+2',
      desc: '堂島景況が100を超えて先物米価が高騰した際の冷却手段。公定価格で官米を市場へ売り渡し、投機熱と善意の勘違い上納騒ぎを鎮める。'
    },
    {
      id: 'act_bonds',
      layer: 'monthly',
      unlockTurn: 3,
      name: '通貴への無利子国債・自主奉納行脚',
      badge: '月次実務',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '公費資材枠+2回復・堂島景況+6（副作用：通貴への借りにより農本保守派+7%）',
      desc: '通貴・名望家を回り無利子国債の償還放棄（自主奉納）をお願いする。徳を減らさず公費枠+2を得られるが、農本保守派の発言力が強まり堂島も少し熱くなる。'
    },
    {
      id: 'act_special_bond',
      layer: 'monthly',
      unlockTurn: 3,
      cooldown: 1,
      name: '特別無利子公債の全国緊急割当（徳の前借り）',
      badge: '政治決断',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 18,
      shortEffect: '太政官の「徳」-18を大幅消費 → 公費資材枠+3一気回復 ＆ 流通米+5万石（保守派への借りなし！）',
      desc: '蓄えた太政官の信望（徳）を切り崩し、全国の家門大福帳へ特別公債を直接割り当てる。保守派を増やさずメガフロート水田等の大型公費3を一気に確保できるが、徳が大きく減る（徳25以上必要）。'
    },
    {
      id: 'act_lobby',
      layer: 'monthly',
      unlockTurn: 4,
      cooldown: 1,
      name: '五穀準備規定・議会根回し（隔月・逓減）',
      badge: '月次実務',
      apCost: 1,
      fundCost: 0,
      riceCost: 0,
      virtueCost: 0,
      shortEffect: '中庸派と保守派を切り崩し現実派を拡大（初回+10%→2回目+8%→以後+6% ／ 隔月）',
      desc: '幕末金銀比価の戦訓と本草博士の五穀熱量換算表で両院を説得し、『おむぎ券』派を抑えて新律令二・一への支持を広げる。'
    }
  ],

  TEA_ROOMS: {
    2: {
      title: '🍵 武州本家の茶の間（霜月の帰省）',
      subtitle: '仕送り袋と、里の開墾フィーバーの噂',
      lines: [
        { charId: 'jiro', speaker: '甥・次郎（十五歳）', text: '「あ、叔母……い、いえ、姉上！ お帰りなさいませ！（背筋をピンと伸ばして正座）」' },
        { charId: 'younger_uncle', speaker: '弟（下の叔父・雑徭担当）', text: '「そんなに固くなるなって次郎。姉貴、いつも仕送り助かるよ。ところでもううちの里でも徳ハンターたちが『お上が米で困ってるらしい、徳を積む好機だ！』って空き庭を掘り起こし始めてるぜ」' },
        { charId: 'family_lady', speaker: '兄嫁（次郎の母・国司裳着）', text: '「お帰りなさい、少しお顔がお疲れじゃなくて？ 主計寮の大福帳もいいけれど、今度昌平坂ご出身のとても素敵なお話が……あら、もうお白湯のお代わりを取りに逃げたのね」' }
      ],
      effectText: '家族の食卓で英気を養い、東国・北陸の実情を把握！（東国・北陸の霧解除、徳+1、五穀評価+3）',
      apply(st) {
        st.virtue = Math.min(120, st.virtue + 1);
        st.fiveGrainEq += 3;
        ['kanto', 'hokuriku'].forEach((id) => {
          const r = st.regions.find((x) => x.id === id);
          if (r) r.fogClearTurns = Math.max(r.fogClearTurns, 2);
        });
      }
    },
    5: {
      title: '🍵 武州本家の茶の間（如月・稚内の妹からの便り）',
      subtitle: '氷点下二十度の北京（稚内）防人官舎より',
      lines: [
        { charId: 'family_lady', speaker: '大叔母（才媛）', text: '「ちょうど今日、北京（稚内）のあの子たちから駅逓便が届いたところよ。子どもたち三人も雪の中で元気ですって」' },
        { charId: 'protagonist', speaker: '妹の手紙（保育の内侍）', text: '『お姉ちゃん、お体大事にしてね。こっちは上川盆地の白軍コサック郡司さんと東欧の自称ローマ市民開拓士さんたちが意地を張り合って、中央へ耐冷米を上納しすぎてるみたいなの。冬の稚内の備蓄が少し心配……』' },
        { charId: 'elder_uncle', speaker: '大叔父（退役軍人）', text: '「うむ。北の防人と開拓士は誇り高いゆえ、種籾が減っても弱音を吐かん。主計寮から早めに目を配ってやれ」' }
      ],
      bypassExtraLine: {
        charId: 'younger_uncle',
        speaker: '弟（下の叔父）',
        text: '「……それと姉貴、稟議を飛ばして困窮地へ米を直送させたって噂、里でも聞いたぜ。いざ秋の査問になったら俺たち里中総出で電子血判を押すからな、一人で震えてんじゃねえぞ」'
      },
      effectText: '稚内の妹一家からの生情報で北方の実態が判明！（北方・西海の霧解除、北方安寧+5、徳+1）',
      apply(st) {
        st.virtue = Math.min(120, st.virtue + 1);
        const north = st.regions.find((x) => x.id === 'north');
        if (north) {
          north.trueWellbeing = Math.min(100, north.trueWellbeing + 5);
          north.fogClearTurns = Math.max(north.fogClearTurns, 3);
        }
        const seikai = st.regions.find((x) => x.id === 'seikai');
        if (seikai) seikai.fogClearTurns = Math.max(seikai.fogClearTurns, 2);
      }
    },
    8: {
      title: '🍵 武州本家の茶の間（皐月・料理髪上の試作夕餉）',
      subtitle: '横浜港『船員滞在宿』のピラフと薬膳咖喱',
      lines: [
        { charId: 'jiro', speaker: '甥・次郎', text: '「姉上、横浜港の船員滞在宿で出ている異国米の炒め飯が、学友の算助や鉄平の間でも旨いと評判になっております！」' },
        { charId: 'family_lady', speaker: '伯父の妻（多摩・料理髪上）', text: '「普通に炊くとパサつく外米や雑穀も、鶏油と典薬寮の薬膳香辛料で炊き込めばこんなに香ばしくなるのよ。さあ、冷めないうちに召し上がれ！」' },
        { charId: 'hizen', speaker: '兄（化学工房の親方）', text: '「うむ、これなら江戸の頑固な職人衆も喜んで食うな。ただし堂島の先物相場が熱くなりすぎると庶民が『米不足だ！』と勘違いして騒ぎ出すから、100を超えぬよう手綱を締めてくれよ！」' }
      ],
      bypassExtraLine: {
        charId: 'family_lady',
        speaker: '兄嫁（次郎の母・国司裳着）',
        text: '「あなたが自分の首を懸けて直送のお印を押したって聞いて、お義兄さんも夜通し神棚に手を合わせていたのよ。ちゃんと食べて体力をつけてちょうだいね」'
      },
      effectText: '兄の工房支援で資材枠を確保し全地域の様子を把握！（全地域の霧2ヶ月解除、公費資材枠+1、五穀評価+3）',
      apply(st) {
        st.fiveGrainEq += 3;
        st.funds = Math.min(window.Honcho.Config.MAX_FUNDS, st.funds + 1);
        st.regions.forEach((r) => {
          r.fogClearTurns = Math.max(r.fogClearTurns, 2);
        });
      }
    },
    11: {
      title: '🍵 武州本家の茶の間（葉月・二院大評定前夜）',
      subtitle: '大型タイピンに込められた一門の誇り',
      lines: [
        { charId: 'elder_uncle', speaker: '祖父（隠居・元宴会奉行）', text: '「いよいよ来月は新米の検見と、加賀守殿との二院大評定じゃな。お前が昌平坂からうっかり大名格になった時は驚いたが、今や本朝の台所を背負う立派な通貴じゃ」' },
        { charId: 'jiro', speaker: '甥・次郎', text: '「姉上！ 武芸祭の兵棋演習でも、最後は兵站と大義の筋を通した陣が勝ちます。加賀千万石相手でも胸を張って論じてきてください！」' },
        { charId: 'protagonist', speaker: '権主計頭（姉上）', text: '「……ええ。昌平坂で学んだ経世済民の理と、この一年の諸国の汗をもって、必ず加賀守殿を頷かせてみせます！」' }
      ],
      bypassExtraLine: {
        charId: 'younger_uncle',
        speaker: '弟（下の叔父）',
        text: '「大評定で加賀守殿を頷かせれば、その後の司法審議会の査問でも貴族院の重鎮たちが必ず電子血判の減刑嘆願に回ってくれるはずだ。最後まで筋を通せよ、姉貴！」'
      },
      effectText: '一門の激励を受け最終決戦へ！（徳+3、東国・北方安寧+4）',
      apply(st) {
        st.virtue = Math.min(120, st.virtue + 3);
        ['kanto', 'north'].forEach((id) => {
          const r = st.regions.find((x) => x.id === id);
          if (r) r.trueWellbeing = Math.min(100, r.trueWellbeing + 4);
        });
      }
    }
  },

  FINAL_DEBATE: [
    {
      step: 1,
      title: '第一問：瑞穂の本義と「おこめ券」の誇り',
      kagaSpeech:
        '「権主計頭殿。貴殿がこの一年、民を飢えさせぬため奔走した手腕は認めよう。\nされど、神代より瑞穂の国たる本朝『おこめ券本位制』の裏付けに、麦や蕎麦・甘藷のごとき雑穀を混ぜるとは何事か！ それは米本位制の誇りを捨てる『通貨の堕落』ではないか！？」',
      choices: [
        {
          label: '「流通通貨は『おこめ券一本』を死守します！ 単一通貨の誇りを万世に守るためにこそ、五穀を『準備の盾』として添えるのです！」',
          hint: '昌平坂の王道法理（五穀準備評価 25万石:+7% ／ 50万石:+9% ／ 75万石以上:+10% と多段階強化！）',
          eval(st) {
            let bonus = 4;
            if (st.fiveGrainEq >= 75) bonus = 10;
            else if (st.fiveGrainEq >= 50) bonus = 9;
            else if (st.fiveGrainEq >= 25) bonus = 7;
            return {
              delta: bonus,
              reply:
                st.fiveGrainEq >= 50
                  ? `加賀守：「……天晴れ！ 市中の通貨はおこめ券一本を決して崩さず、現に今年『${st.fiveGrainEq}万石相当』もの五穀大備蓄で郷里を支え抜いた実績を盾にする、と申すか！ そこまで積み上げられては異論の挟みようがないわ！」（保守派も感服・賛成率+${bonus}%！）`
                  : st.fiveGrainEq >= 25
                    ? `加賀守：「……むう。市中の通貨はおこめ券一本を決して崩さず、実際に今年${st.fiveGrainEq}万石相当の五穀が郷里を支えた実績を裏付けの盾にする、と申すか……筋は通っておるな」（賛成率+${bonus}%）`
                    : `加賀守：「なるほど、複本位の愚を避け『おこめ券一本』を守るための準備資産と申すか。一応の理はあるな」（賛成率+${bonus}%）`
            };
          }
        },
        {
          label: '「耕地面積と光合成には物理的限界があります。信用創造の天井を広げねば工部省の産業投資が止まります！」',
          hint: '近代経済学の正論（現実派には受けるが農本保守派への響きは小幅）',
          eval(_st) {
            return {
              delta: 2,
              reply: '加賀守：「ふん、大学寮の洋学者めいた理屈よな。されど国債と工部省の窮状は我らも存じてはいる……」（賛成率+2%）'
            };
          }
        },
        {
          label: '「では保守派と畑作派の顔を立て、おこめ券とは別に補助通貨『おむぎ券』を発行する折衷案ではいかがでしょう？」',
          hint: '⚠️双方にいい顔をする折衷案（幕末金銀比価の地雷！）',
          eval(_st) {
            return {
              delta: -15,
              reply: '加賀守：「喝！！ 幕末の金銀流出の愚を忘れ、グレシャムの悪貨で堂島を壊す気か！ 主計寮がそのような日和見とは片腹痛い！」（議場騒然・賛成率-15%！）'
            };
          }
        }
      ]
    },
    {
      step: 2,
      title: '第二問：為政者の「徳」と本朝農政の未来',
      kagaSpeech:
        '「では今一つ、貴殿の覚悟を問う！\nもし五穀を準備資産に認めれば、諸国が『苦労して稲を育てずとも芋や蕎麦でよい』と稲作の研鑽を怠るのではないか？ 昌平坂で国学を修めた貴殿は、本朝の農と兵站の未来を何をもって保証する！？」',
      choices: [
        {
          label: '「今年の我が主計寮の政務をご覧ください！ 稲作実高の回復に全力を尽くした上でなお、凶作に備える『二重の徳治』こそ新律令の使命です！」',
          hint: '予想作況（90以上で特大説得力）と太政官の「徳（70以上）」で真っ向から頷かせる！',
          eval(st) {
            if (st.cropIndex >= 90 && st.virtue >= 70) {
              return {
                delta: 10,
                reply: `加賀守：「……見事！！ 作況を『${st.cropIndex}』まで引き上げた実高への執念、そして徳『${st.virtue}』の仁政を見せられては、加賀千万石、反対する謂れなし！」（保守派重鎮が続々賛同・賛成率+10%！）`
              };
            }
            if (st.cropIndex >= 85) {
              return {
                delta: 5,
                reply: `加賀守：「うむ、作況『${st.cropIndex}』まで持ち直させた手腕に嘘はないか。貴殿の誠意は受け取っておこう」（賛成率+5%）`
              };
            }
            return {
              delta: -4,
              reply: `加賀守：「口では立派に申すが、現に作況は『${st.cropIndex}』と低迷したままではないか！ まずは稲作を立て直すのが先決であろう！」（賛成率-4%）`
            };
          }
        },
        {
          label: '「北京（稚内）百五十万の防人と開拓士が極寒で戦うなか、米単一では北方の兵站が揺らぎます。五穀準備は『富国強米・北進開拓』の兵站改革です！」',
          hint: '北方の安寧（60以上で武門・鎮守府系通貴が強く賛同！）を武器に訴える',
          eval(st) {
            const north = st.regions.find((r) => r.id === 'north');
            const nw = north ? north.trueWellbeing : 50;
            const bonus = nw >= 60 ? 8 : 3;
            return {
              delta: bonus,
              reply:
                nw >= 60
                  ? `加賀守：「北方の安寧（余力${nw}）を冬通し守り抜いた貴殿が説く『北進開拓の兵站論』か……！ 鎮守府の伊達・島津勢まで頷いておるわ！」（武門通貴が合流・賛成率+${bonus}%！）`
                  : `加賀守：「北進開拓の大義は重いが、肝心の北方兵站がやや心許なかったのが惜しまれるな」（賛成率+${bonus}%）`
            };
          }
        },
        {
          label: '「時代遅れの古法に固執するなら、庶民院の優越規定をもって強行採決いたします！」',
          hint: '十七条憲法第一条「和を以て貴しと為す」との衝突リスク',
          eval(_st) {
            return {
              delta: -12,
              reply: '加賀守：「なっ……十七条憲法第一条『和を以て貴しと為す』を自ら踏みにじるとは！ 冠位貴族院は断じて承服せぬぞ！」（猛反発・賛成率-12%！）'
            };
          }
        }
      ]
    }
  ],

  getAdvisorTip(st) {
    const Config = window.Honcho.Config;
    const dangerRegions = st.regions.filter((r) => r.trueWellbeing < Config.FOG_CRIT_THRESHOLD);
    if (dangerRegions.length > 0) {
      return `🚨 権頭殿、目安箱の風聞で「${dangerRegions.map((r) => r.name).join('・')}」が限界寸前との報！トレイに救恤が無ければ『居残り（シャッフル）』か赤ボタン『緊急独断』を！`;
    }
    if (st.market > Config.MARKET_OVERHEAT_LINE) {
      return `🔥 堂島景況が「${st.market}（100超え過熱！）」で米価が高騰中！トレイの『官米売りオペ』（無ければ居残りシャッフル）で適正（60〜98）へ冷ましましょう！`;
    }
    const warnRegions = st.regions.filter((r) => r.trueWellbeing < Config.FOG_WARN_THRESHOLD);
    if (warnRegions.length > 0) {
      if (st.difficulty === 'hard' && warnRegions.some((r) => r.fogClearTurns <= 0)) {
        return '⚠️ 高難度注意：霧地域の異常風聞あり！『風土記調査』で霧を晴らしてから『正規救恤』を送らないと対象がズレます！';
      }
      return '⚠️ 余力が落ちている地域があります。トレイの『正規稟議救恤（翌月着）』や『種籾保護通達』で早めに手当てを！';
    }
    if (!st.edicts.edict_five_grain) {
      return '🌿 まずはトレイの『早生五穀・空き庭開墾の勧奨』を発令し、郷里の自活と白米上納を起動しましょう（点線用語はタップで解説が出ます）！';
    }
    if (st.funds === 0 && st.virtue >= 78 && st.turn >= 3 && st.turn <= 10) {
      return '💡 「徳」にゆとりがあります！トレイに『特別無利子公債割当（徳-18→公費+3）』が上がれば、保守派を増やさず一気に大型事業を打てますよ！';
    }
    if (st.factions.moderate >= Config.MODERATE_WARN_LINE && st.turn >= 4) {
      return '🪙 中庸派が四割を超え「おむぎ券」観測で堂島が揺れています！『議会根回し』で論破しましょう。';
    }
    return '🌿 毎月机に上がる稟議書は限られます。目当ての稟議が無い勝負月では『🪵居残り（徳-5で名札+1＆トレイ総入替）』の活用も一手です！';
  }
};
