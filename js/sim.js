// 『本朝米騒動 ── 太政官・主計寮非常大福帳』経済・稟議トレイ抽選・居残りシャッフル・電子血判エンジン（v0.6.0）
window.Honcho = window.Honcho || {};

window.Honcho.Sim = (function () {
  const getConfig = () => window.Honcho.Config;
  const getUtils = () => window.Honcho.Utils;
  const getData = () => window.Honcho.Data;

  function clampState(st) {
    const Config = getConfig();
    const clamp = getUtils().clamp;
    st.rice = Math.max(0, Math.round(st.rice));
    st.fiveGrainEq = Math.max(0, Math.round(st.fiveGrainEq));
    st.market = clamp(Math.round(st.market), 0, Config.MARKET_MAX_CRASH);
    st.virtue = clamp(Math.round(st.virtue), 0, 120);
    st.funds = clamp(Math.round(st.funds), 0, Config.MAX_FUNDS);
    st.cropIndex = clamp(Math.round(st.cropIndex), 50, 125);
    st.regions.forEach((r) => {
      r.trueWellbeing = clamp(Math.round(r.trueWellbeing), 0, 100);
    });
  }

  function calcBackingRatio(st) {
    const Config = getConfig();
    const effectiveReserve = st.rice + st.fiveGrainEq * 0.55;
    return Math.round((effectiveReserve / Config.REQUIRED_RESERVE) * 100);
  }

  function shiftFactions(st, dCons, dMod, dReal) {
    const Config = getConfig();
    const clamp = getUtils().clamp;
    const minC = Config.FACTION_MIN_CONS;
    const minM = Config.FACTION_MIN_MOD;
    const minR = 10;

    let c = Math.max(minC, st.factions.conservative + dCons);
    let m = Math.max(minM, st.factions.moderate + dMod);
    let r = Math.max(minR, st.factions.realist + dReal);

    const freePool = 100 - minC - minM - minR;
    const exC = c - minC;
    const exM = m - minM;
    const exR = r - minR;
    const exSum = exC + exM + exR;

    if (exSum <= 0) {
      c = minC;
      m = minM;
      r = 100 - c - m;
    } else {
      c = minC + Math.round((exC / exSum) * freePool);
      m = minM + Math.round((exM / exSum) * freePool);
      r = clamp(100 - c - m, minR, 100 - minC - minM);
      if (c + m + r !== 100) c = 100 - m - r;
    }
    st.factions = { conservative: c, moderate: m, realist: r };
  }

  function addRegionWellbeing(st, regionIds, delta) {
    const clamp = getUtils().clamp;
    st.regions.forEach((r) => {
      if (regionIds.includes(r.id)) {
        r.trueWellbeing = clamp(r.trueWellbeing + delta, 0, 100);
      }
    });
  }

  // 今月の稟議トレイ候補に入り得る生きた施策か判定（死に札・冷却中・完了済・当月使用済は枠を潰さないよう除外）
  function isActionEligibleForTray(st, act) {
    const Config = getConfig();
    if (st.turn < act.unlockTurn) return false;
    if (Array.isArray(st.usedActionsThisTurn) && st.usedActionsThisTurn.includes(act.id)) return false;
    if (act.layer === 'edict' && st.edicts[act.id]) return false;
    if (act.maxUses && (st.projectUses[act.id] || 0) >= act.maxUses) return false;
    if (act.nextMonthDelivery && st.turn >= Config.MAX_TURNS) return false;
    if (act.id === 'act_lobby' && st.lobbyCooldown > 0) return false;
    if (act.id === 'act_fudoki' && st.fudokiCooldown > 0) return false;
    if (act.id === 'act_special_bond' && st.specialBondCooldown > 0) return false;
    return true;
  }

  // 今月の決裁稟議トレイをスマート重み付け抽選（通常5枠／高難度4枠、居残り時は未表示札を優先引き込み！）
  function drawActionTray(st, isReroll) {
    const Config = getConfig();
    const Data = getData();
    const diff = Config.DIFFICULTIES[st.difficulty] || Config.DIFFICULTIES.normal;
    const traySize = diff.traySize || 5;
    const prevSet = new Set(st.actionTray || []);

    const candidates = Data.ACTIONS.filter((a) => isActionEligibleForTray(st, a));
    if (candidates.length <= traySize) {
      st.actionTray = candidates.map((a) => a.id);
      return st.actionTray;
    }

    const minWell = Math.min(...st.regions.map((r) => r.trueWellbeing));
    const pool = candidates.map((a) => {
      let w = 10;
      if (a.id === 'edict_five_grain' && !isReroll && st.turn <= 2) w += 35;
      else if (a.layer === 'edict') w += 7;
      if (a.id === 'act_cool_market' && st.market > Config.MARKET_OVERHEAT_LINE) w += 15;
      if (a.id === 'act_barter' && st.rice < 50) w += 10;
      if (a.id === 'act_relief' && minWell < 38) w += 10;
      if ((a.id === 'act_bonds' || a.id === 'act_special_bond') && st.funds === 0) w += 8;
      if (a.id === 'act_lobby') {
        if (st.factions.moderate >= 36) w += 12;
        if (st.turn >= 8 && st.factions.realist < 40) w += 8;
      }
      // 居残りシャッフル時は、今トレイになかった待機札を優先的に引きずり出す
      if (isReroll && !prevSet.has(a.id)) w *= 6;
      return { id: a.id, weight: w };
    });

    const pickedSet = new Set();
    while (pickedSet.size < traySize && pool.length > 0) {
      const totalW = pool.reduce((s, x) => s + x.weight, 0);
      let r = Math.random() * totalW;
      let chosenIdx = 0;
      for (let i = 0; i < pool.length; i++) {
        r -= pool[i].weight;
        if (r <= 0) {
          chosenIdx = i;
          break;
        }
      }
      pickedSet.add(pool[chosenIdx].id);
      pool.splice(chosenIdx, 1);
    }

    // UIで見やすいよう定義順（通達→事業→実務）に整列
    st.actionTray = Data.ACTIONS.filter((a) => pickedSet.has(a.id)).map((a) => a.id);
    return st.actionTray;
  }

  function checkNewsMilestones(st) {
    const Config = getConfig();
    Config.NEWS_MILESTONES.forEach((ms) => {
      if (st.cropIndex >= ms.threshold && !st.newsTriggered[ms.threshold]) {
        st.newsTriggered[ms.threshold] = true;
        st.market += ms.marketBonus;
        st.virtue += ms.virtueBonus;
        if (ms.consBoost) {
          shiftFactions(st, ms.consBoost, -1, -(ms.consBoost - 1));
        }
        clampState(st);
        st.lastBroadcast = ms.headline;
        st.logs.unshift({
          turn: st.turn,
          type: 'news',
          text: `📺 ${ms.headline}（堂島景況+${ms.marketBonus}・徳+${ms.virtueBonus}・保守派+${ms.consBoost || 0}%）`
        });
        if (window.Honcho.Audio) window.Honcho.Audio.playNewsChime();
      }
    });
  }

  function calcEffectiveOvertime(st) {
    const Config = getConfig();
    const rawOvertime = st.overtimeCount || 0;
    const medsOver = Math.max(0, (st.stomachMeds || 0) - Config.MEDS_FREE_LIMIT);
    const medsPenalty = Math.floor(medsOver / Config.MEDS_PER_OVERTIME);
    return {
      rawOvertime,
      medsPenalty,
      total: rawOvertime + medsPenalty
    };
  }

  function calcPatchVotePreview(st) {
    const baseRealist = st.factions.realist;
    let virtueConvince = 0;
    if (st.virtue >= 65) {
      virtueConvince = Math.min(12, Math.round((st.virtue - 62) * 0.42));
    }
    const lowCropPenalty = st.cropIndex < 80 ? -15 : 0;
    const debateBonus = st.debateBonus || 0;
    const totalSupport = getUtils().clamp(baseRealist + virtueConvince + lowCropPenalty + debateBonus, 0, 100);
    return {
      baseRealist,
      virtueConvince,
      lowCropPenalty,
      debateBonus,
      totalSupport,
      willPass: totalSupport >= getConfig().PATCH_PASS_THRESHOLD
    };
  }

  function calcBloodSealPreview(st, extraBypass) {
    const Config = getConfig();
    const count = st.bypassCount + (extraBypass || 0);
    const required = count * Config.BLOOD_SEAL_PER_BYPASS;
    const baseFromVirtue = Math.round(st.virtue * 1.1 + (st.bypassSavedRegions + (extraBypass ? 2 : 0)) * 7);
    const debateEffect = Math.round((st.debateBonus || 0) * 1.1);
    const vote = calcPatchVotePreview(st);
    const kagaCoSignBonus = st.debateCompleted && vote.willPass ? 18 : 0;
    const earned = Math.max(0, baseFromVirtue + debateEffect + kagaCoSignBonus);
    return {
      count,
      required,
      baseFromVirtue,
      debateEffect,
      kagaCoSignBonus,
      earned,
      willSurvive: count === 0 || earned >= required
    };
  }

  function selectReliefTargets(st) {
    const Config = getConfig();
    const diff = Config.DIFFICULTIES[st.difficulty] || Config.DIFFICULTIES.normal;
    const blind = Boolean(diff.fogBlindsRelief);

    const perceivedVal = (r) => {
      if (!blind || r.fogClearTurns > 0 || st.debugRevealFog) return r.trueWellbeing;
      if (r.trueWellbeing < Config.FOG_CRIT_THRESHOLD) return 46;
      // 痩せ我慢気質の地域（北方・西海）ほど霧中は強気の公式報告（86）を上げるため、調査しないと救恤対象から漏れやすい
      return r.proneToOverTribute ? 86 : 74;
    };

    const sorted = [...st.regions].sort((a, b) => perceivedVal(a) - perceivedVal(b));
    return [sorted[0], sorted[1]];
  }

  function executeAction(st, actionId) {
    const Config = getConfig();
    const Data = getData();
    const act = Data.ACTIONS.find((a) => a.id === actionId);
    if (!act) return { ok: false, msg: '該当する決裁項目が見つかりません。' };
    if (!Array.isArray(st.actionTray) || !st.actionTray.includes(actionId)) {
      return { ok: false, msg: '今月の決裁トレイに上がっていない稟議書です。' };
    }
    if (act.nextMonthDelivery && st.turn >= Config.MAX_TURNS) {
      return { ok: false, msg: '長月（最終月）のため、翌月到着の施策は手配できません。' };
    }
    if (st.ap < act.apCost) return { ok: false, msg: '今月の出仕名札（行動枠）が残っておりません。' };
    if (st.funds < act.fundCost) return { ok: false, msg: '公費資材枠が不足しております。' };
    if (st.rice < act.riceCost + 2) return { ok: false, msg: '中央の流通米準備高が不足しており割けません。' };
    if (act.virtueCost > 0 && st.virtue < Math.max(25, act.virtueCost + 5)) {
      return { ok: false, msg: '太政官の信望（徳25以上）が不足しており全国割当を発令できません。' };
    }

    st.ap -= act.apCost;
    st.funds -= act.fundCost;
    st.rice -= act.riceCost;
    if (act.virtueCost > 0) st.virtue -= act.virtueCost;

    // 決裁済みの稟議書を今月のトレイから完了除去し、同月内の居残り再出現も防止
    if (!Array.isArray(st.usedActionsThisTurn)) st.usedActionsThisTurn = [];
    if (!st.usedActionsThisTurn.includes(actionId)) st.usedActionsThisTurn.push(actionId);
    st.actionTray = st.actionTray.filter((id) => id !== actionId);

    let msg = '';
    if (act.id === 'edict_five_grain') {
      st.edicts.edict_five_grain = true;
      st.fiveGrainEq += 4;
      st.virtue += 1;
      shiftFactions(st, -2, 4, -2);
      msg = '【通達発令】全国の郷里で空き庭開墾が開始！早生蕎麦・甘藷の植え付けと白米の自主上納が始まった。';
    } else if (act.id === 'edict_seed_protect') {
      st.edicts.edict_seed_protect = true;
      st.virtue += 3;
      st.regions.forEach((r) => {
        if (r.overTribute) {
          r.trueWellbeing += 6;
          r.overTribute = false;
        }
      });
      msg = '【通達発令】「種籾と童形の栄養を守りし里に一等の徳を刻む」と布告！北国の危うい痩せ我慢競争に歯止めがかかった。';
    } else if (act.id === 'edict_new_menu') {
      st.edicts.edict_new_menu = true;
      st.market += 9;
      addRegionWellbeing(st, ['kanto', 'kinai'], 6);
      shiftFactions(st, -1, -1, 2);
      msg = '【通達発令】薬膳咖喱・五穀新献立の商いを顕彰！徳ハンターたちが料理屋応援へ回り始めた（※堂島100超えの過熱に注意）。';
    } else if (act.id === 'proj_nanyo') {
      st.projectUses.proj_nanyo = 1;
      st.cropIndex += 10;
      shiftFactions(st, 6, -2, -4);
      msg = '【富国強米】自称・南洋道へ窒素肥料と自動農機を緊急投入！幻の「四毛作」が始動し予想作況+10（農本保守派+6%）。';
    } else if (act.id === 'proj_coal_heat') {
      st.projectUses.proj_coal_heat = 1;
      st.cropIndex += 7;
      addRegionWellbeing(st, ['north'], 12);
      shiftFactions(st, 4, -1, -3);
      msg = '【富国強米】北海道・石炭液化プラントの余剰排熱を水田用水路へ直結！極寒・冷夏に負けぬ温水灌漑が完成した（予想作況+7・北方安寧+12）。';
    } else if (act.id === 'proj_rain') {
      st.projectUses.proj_rain = (st.projectUses.proj_rain || 0) + 1;
      st.cropIndex += 8;
      st.rice += 7;
      st.virtue += 2;
      addRegionWellbeing(st, ['north', 'hokuriku', 'kanto', 'kinai', 'seikai'], 5);
      shiftFactions(st, 6, -2, -4);
      const gag =
        st.projectUses.proj_rain === 1
          ? '（なお風向きが少しズレて自転車登院中の紀伊顧問がずぶ濡れになった模様）'
          : '（肥前大親方の精密弾道計算により渇水田へ恵みの雨が直撃！）';
      msg = `【富国強米】成層圏機『八咫烏』誘導のもと工部省・人工降雨砲を発射！予想作況+8・流通米+7万石！${gag}`;
    } else if (act.id === 'proj_megafloat') {
      st.projectUses.proj_megafloat = 1;
      st.cropIndex += 12;
      st.rice += 10;
      st.virtue += 3;
      addRegionWellbeing(st, ['kanto', 'kinai'], 6);
      shiftFactions(st, 8, -3, -5);
      msg = '【富国強米ロマン】東京湾に和船工学CLTメガフロート海上水田が竣工！予想作況+12・流通米+10万石！（海外衛星が「緑色の謎の巨大木造空母が出現！？」と大混乱）';
    } else if (act.id === 'act_fudoki') {
      st.fudokiCooldown = 2;
      let corrected = [];
      st.regions.forEach((r) => {
        r.fogClearTurns = Math.max(r.fogClearTurns, 3);
        if (r.overTribute) {
          r.trueWellbeing += 10;
          r.overTribute = false;
          corrected.push(r.name);
        }
      });
      st.virtue += 2;
      msg =
        corrected.length > 0
          ? `【風土記・目安箱調査】全5地域の霧を3ヶ月解除！現に過剰上納中だった${corrected.join('・')}へ上納分を差し戻した（安寧+10・徳+2）。`
          : '【風土記・目安箱調査】全5地域の真の余力を3ヶ月間開示した（徳+2）。余力低下地域へは『正規救恤』で実米を手配しよう。';
    } else if (act.id === 'act_relief') {
      const picked = selectReliefTargets(st);
      const targets = [picked[0].id, picked[1].id];
      const names = `${picked[0].name}・${picked[1].name}`;
      st.pendingShipments.push({ dueTurn: st.turn + 1, type: 'relief', targets, names });
      st.virtue += 2;
      msg = `【正規稟議】帳簿査定に基づき${names}への救恤米8万石を発送。来月初に到着し安寧+22（徳+2）。`;
    } else if (act.id === 'act_barter') {
      st.pendingShipments.push({ dueTurn: st.turn + 1, type: 'barter', riceAmount: 17 });
      st.fiveGrainEq += 4;
      st.market += 2;
      msg = '【博多バーター】精密工作機械と対羆用・炭素繊維長槍を積載！来月初に米国産穀物17万石相当が博多へ到着する。';
    } else if (act.id === 'act_cool_market') {
      st.market = Math.max(18, st.market - 16);
      addRegionWellbeing(st, ['kanto', 'kinai'], 8);
      st.virtue += 2;
      msg = '【官米売りオペ】堂島市場へ公定価格で官米6万石を直接放出！先物投機の熱を冷まし（堂島景況-16）、江戸・大阪の台所を落ち着かせた（都市安寧+8）。';
    } else if (act.id === 'act_bonds') {
      st.funds += 2;
      st.market += 6;
      shiftFactions(st, 7, -2, -5);
      st.stomachMeds += 1;
      msg = '【国債奉納行脚】通貴諸卿へ頭を下げて無利子国債を自主償却していただいた！公費枠+2・堂島景況+6（保守派発言力+7%・気疲れで胃薬+1箱）。';
    } else if (act.id === 'act_special_bond') {
      st.specialBondCooldown = 2;
      st.funds += 3;
      st.rice += 5;
      st.stomachMeds += 1;
      msg = '【特別無利子公債の全国割当】太政官の信望（徳-18）を大きく切り崩し、全国の家門大福帳へ公債を直接割当！保守派に借りを作らず公費資材枠+3＆流通米+5万石を確保した！';
    } else if (act.id === 'act_lobby') {
      st.lobbyUses = (st.lobbyUses || 0) + 1;
      st.lobbyCooldown = 2;
      const gain = st.lobbyUses === 1 ? 10 : st.lobbyUses === 2 ? 8 : 6;
      const cutMod = Math.ceil(gain * 0.7);
      const cutCons = gain - cutMod;
      shiftFactions(st, -cutCons, -cutMod, gain);
      if (st.market < 90) st.market += 2;
      msg = `【議会根回し（${st.lobbyUses}回目）】幕末金銀比価の戦訓と熱量換算表で両院を説得！現実派が+${gain}%拡大（次回根回しは再来月以降）。`;
    }

    clampState(st);
    st.logs.unshift({ turn: st.turn, type: 'action', text: msg });
    checkNewsMilestones(st);
    return { ok: true, msg };
  }

  // 🪵 居残り ＝ 名札+1枠 ＆ 決裁トレイ総シャッフル一体型（十七条憲法第八条違反：基本徳-5、連続時は-10！）
  function executeOvertime(st) {
    const Config = getConfig();
    if (st.overtimeThisTurn) {
      return { ok: false, msg: '今月はすでに居残り・書庫再捜索を実施済みです（月一回まで）。' };
    }
    st.overtimeThisTurn = true;
    st.overtimeCount += 1;
    st.overtimeStreak += 1;
    st.stomachMeds += 1;
    st.ap += 1;

    // 書庫をひっくり返して未決裁トレイを総シャッフル！
    drawActionTray(st, true);

    let msg = '';
    if (st.overtimeStreak >= 2) {
      const cost = Config.OVERTIME_VIRTUE_COST + Config.OVERTIME_STREAK_EXTRA_COST;
      st.virtue -= cost;
      st.market -= 3;
      st.stomachMeds += 1;
      msg = `🪵【二ヶ月連続居残り・目安箱通報！】書庫から別案を引きずり出し稟議トレイを総入替＆名札+1枠！されど紀伊顧問より「連続残業は憲法第八条の大不徳！」と通報され徳-${cost}・景況-3・胃薬+2箱！`;
    } else {
      const cost = Config.OVERTIME_VIRTUE_COST;
      st.virtue -= cost;
      msg = `🪵【居残り決裁＆トレイ総入替】定時退庁の名札を裏返し忘れ、書庫を掘り返して今月の稟議トレイを総シャッフル！（行動名札+1枠・残業不徳により徳-${cost}・胃薬+1箱）`;
    }
    clampState(st);
    st.logs.unshift({ turn: st.turn, type: 'warn', text: msg });
    return { ok: true, msg };
  }

  function executeBypass(st) {
    if (st.rice < 10) {
      return { ok: false, msg: '直送に回せる流通米（10万石）すら中央に残っておりません！' };
    }
    st.rice -= 10;
    st.bypassCount += 1;
    st.bypassSavedRegions += 2;
    st.stomachMeds += 2;

    const sorted = [...st.regions].sort((a, b) => a.trueWellbeing - b.trueWellbeing);
    const targets = [sorted[0], sorted[1]];
    targets.forEach((r) => {
      r.trueWellbeing += 28;
      r.overTribute = false;
      r.fogClearTurns = Math.max(r.fogClearTurns, 3);
    });
    clampState(st);

    const names = `${targets[0].name}・${targets[1].name}`;
    const msg = `⚡【緊急独断・稟議バイパス発動】「憲法第七条・第十七条違反の責は権主計頭たる私が一命で負う！」中央米蔵を通さず上納貨車10万石を${names}へ直行させ危機を救った！（安寧+28・事後査問対象）`;
    st.logs.unshift({ turn: st.turn, type: 'bypass', text: msg });
    return { ok: true, msg };
  }

  function processEndOfMonth(st) {
    const Config = getConfig();
    const mInfo = Config.MONTHS[st.turn - 1];
    const diff = Config.DIFFICULTIES[st.difficulty];

    if (!st.overtimeThisTurn) st.overtimeStreak = 0;
    if (st.lobbyCooldown > 0) st.lobbyCooldown -= 1;
    if (st.fudokiCooldown > 0) st.fudokiCooldown -= 1;
    if (st.specialBondCooldown > 0) st.specialBondCooldown -= 1;

    let riceIn = st.regions.reduce((acc, r) => acc + r.baseTribute, 0);
    if (st.edicts.edict_five_grain) {
      riceIn += 5;
      st.fiveGrainEq += 2;
      shiftFactions(st, -1, 2, -1);
    }
    if (st.edicts.edict_seed_protect) riceIn -= 2;
    if (st.projectUses.proj_nanyo > 0) riceIn += 5;

    let overTributeNames = [];
    st.regions.forEach((r) => {
      if (st.edicts.edict_five_grain && !st.edicts.edict_seed_protect && r.proneToOverTribute) {
        r.overTribute = true;
        riceIn += 2;
        r.trueWellbeing -= 8;
        overTributeNames.push(r.name);
      } else {
        r.overTribute = false;
      }
    });

    let riceOut = mInfo.demand;
    if (st.market > Config.MARKET_OVERHEAT_LINE) riceOut += 3;
    st.rice = Math.max(0, st.rice + riceIn - riceOut);

    const backing = calcBackingRatio(st);
    let marketDelta = 0;
    if (backing < Config.BACKING_SAFE_RATIO) {
      const slip = Math.ceil((Config.BACKING_SAFE_RATIO - backing) / 5);
      marketDelta -= slip;
      st.stomachMeds += 1;
    } else if (backing >= 105 && st.market < 95) {
      marketDelta += 1;
    }

    if (st.turn >= 3) {
      marketDelta += st.edicts.edict_new_menu ? 3 : -4;
    }

    if (st.factions.moderate >= Config.MODERATE_CRISIS_LINE) {
      marketDelta -= 8;
      st.stomachMeds += 1;
      st.logs.unshift({
        turn: st.turn,
        type: 'warn',
        text: '🪙【複本位パニック警報】中庸派が五割に達し「おむぎ券」観測で堂島からおこめ券が退蔵蒸発！（堂島景況-8）'
      });
    } else if (st.factions.moderate >= Config.MODERATE_WARN_LINE) {
      marketDelta -= 4;
      st.logs.unshift({
        turn: st.turn,
        type: 'warn',
        text: '🪙【グレシャム損耗】中庸派四割超えにより「おむぎ券」警戒でおこめ券流通が停滞（堂島景況-4）。'
      });
    }

    st.market += marketDelta;

    if (diff.summerPenalty > 0 && (st.turn === 9 || st.turn === 10)) {
      const coldDrop = st.projectUses.proj_coal_heat > 0 ? 1 : Math.round(diff.summerPenalty / 2);
      st.cropIndex -= coldDrop;
      st.stomachMeds += 1;
      st.logs.unshift({
        turn: st.turn,
        type: 'warn',
        text: `❄️【二年連続冷夏襲来】北日本に冷たいやませが吹き込み予想作況-${coldDrop}！${
          st.projectUses.proj_coal_heat > 0 ? '（石炭排熱・温水灌漑により被害を大幅軽減！）' : ''
        }`
      });
    }

    clampState(st);

    const isNowOverheated = st.market > Config.MARKET_OVERHEAT_LINE;
    let overheatUrbanPenalty = 0;
    if (isNowOverheated && st.market < Config.MARKET_MAX_CRASH) {
      overheatUrbanPenalty = Math.max(3, Math.ceil((st.market - 98) / 4));
      st.virtue -= 3;
      st.stomachMeds += 1;
      shiftFactions(st, -1, 3, -2);
      st.lastBroadcast = `【国営放送 十八時経済警報】堂島米先物が過熱（景況${st.market}）！市中で「江戸が米不足らしい」との早合点と『おむぎ券』待望論が広がる！`;
      st.logs.unshift({
        turn: st.turn,
        type: 'warn',
        text: `🔥【堂島過熱警報（景況${st.market}）】先物高騰により都市安寧-${overheatUrbanPenalty}・徳-3・中庸派拡大！（『官米売りオペ』等で冷却を）`
      });
    }

    const isWinter = st.turn >= 3 && st.turn <= 5;
    const isEndSeason = st.turn >= 9 && st.turn <= 11;
    st.regions.forEach((r) => {
      let wDelta = -3;
      if (st.edicts.edict_seed_protect) wDelta += 2;
      if (isWinter && r.id === 'north') wDelta -= 7;
      if (isEndSeason && (r.id === 'kanto' || r.id === 'kinai')) {
        wDelta -= st.edicts.edict_new_menu ? 2 : 4;
      }
      if (overheatUrbanPenalty > 0 && (r.id === 'kanto' || r.id === 'kinai')) {
        wDelta -= overheatUrbanPenalty;
      }
      if (isEndSeason && diff.summerPenalty > 0 && (r.id === 'north' || r.id === 'hokuriku')) {
        wDelta -= st.projectUses.proj_coal_heat > 0 ? 1 : 3;
      }
      if (st.market < 42 && (r.id === 'kanto' || r.id === 'kinai')) wDelta -= 3;
      if (st.rice < 28 && (r.id === 'kanto' || r.id === 'north')) wDelta -= 4;
      r.trueWellbeing += wDelta;
      if (r.fogClearTurns > 0) r.fogClearTurns -= 1;
    });

    if (st.turn === Config.MAX_TURNS) {
      const harvestIn = Math.round(st.cropIndex * 0.24);
      st.rice += harvestIn;
      addRegionWellbeing(st, ['north', 'hokuriku', 'kanto', 'kinai', 'seikai'], 7);
      st.logs.unshift({
        turn: st.turn,
        type: 'news',
        text: `🌾【長月・新米到着】北海道と北陸より待望の早場新米（+${harvestIn}万石）が中央米蔵へ到着！これより二院合同大評定（加賀守との最終論戦）へ臨む！`
      });
    }

    clampState(st);

    const minWell = Math.min(...st.regions.map((r) => r.trueWellbeing));
    st.history.push({
      turn: st.turn,
      label: mInfo.wafu,
      rice: st.rice,
      backing,
      market: st.market,
      minWellbeing: minWell,
      virtue: st.virtue,
      cropIndex: st.cropIndex
    });

    st.logs.unshift({
      turn: st.turn,
      type: 'summary',
      text: `📊【${mInfo.wafu}月末精算】上納+${riceIn}万石 ／ 消費-${riceOut}万石（残${st.rice}万石・準備率${backing}%・堂島${st.market}）${
        overTributeNames.length ? ` ⚠️${overTributeNames.join('・')}で過剰上納` : ''
      }`
    });

    if (st.rice <= 0) {
      return {
        failed: true,
        rank: 'BAD_HUNGER',
        title: '【大不徳失脚】中央米蔵枯渇・都市配給停止',
        summary: '中央の流通米準備高が底をつき、東京・南京の都市配給が停止。昨日の国連への大見得は水泡に帰し、非常対策室は総辞職となった……。'
      };
    }
    const collapsedRegion = st.regions.find((r) => r.trueWellbeing <= 0);
    if (collapsedRegion) {
      return {
        failed: true,
        rank: 'BAD_HUNGER',
        title: `【大不徳失脚】${collapsedRegion.name}にて路上の困窮民発生`,
        summary: `${collapsedRegion.name}の郷里自活網または都市台所がついに限界を超えて決壊。「路上に飢えた民など一人もおらぬ」という本朝の誇りと徳が崩れ去った……。`
      };
    }
    if (st.market <= 0) {
      return {
        failed: true,
        rank: 'BAD_MARKET',
        title: '【金融心不全】堂島おこめ券恐慌・決済崩壊',
        summary: '裏付け割れとデフレ収縮により堂島のおこめ券信用が完全崩壊。郷里に芋はあれど都市の商いと国債決済が停止し、経済が凍りついた……。'
      };
    }
    if (st.market >= Config.MARKET_MAX_CRASH) {
      return {
        failed: true,
        rank: 'BAD_OVERHEAT',
        title: '【米価暴騰失脚】堂島先物バブル・市中米騒動',
        summary: `堂島景況が危険上限（${Config.MARKET_MAX_CRASH}）を突破！過熱した先物投機により市中米価が暴騰して江戸・大阪の町人が激昂、文字通りの「米騒動」となって主計寮は総辞職に追い込まれた……。`
      };
    }

    return { failed: false };
  }

  function processArrivals(st) {
    const arriving = st.pendingShipments.filter((s) => s.dueTurn === st.turn);
    st.pendingShipments = st.pendingShipments.filter((s) => s.dueTurn !== st.turn);

    arriving.forEach((s) => {
      if (s.type === 'relief') {
        s.targets.forEach((id) => {
          const r = st.regions.find((x) => x.id === id);
          if (r) r.trueWellbeing += 22;
        });
        st.logs.unshift({
          turn: st.turn,
          type: 'arrival',
          text: `📦【救恤米到着】先月手配した正規救恤米が${s.names}へ無事到着！（安寧+22）`
        });
      } else if (s.type === 'barter') {
        st.rice += s.riceAmount;
        st.logs.unshift({
          turn: st.turn,
          type: 'arrival',
          text: `🚢【博多入港】西京・鴻臚館へバーター穀物船が入港！流通米+${s.riceAmount}万石を蔵入れ完了。`
        });
      }
    });
    clampState(st);
  }

  function evaluateFinalEnding(st) {
    const Config = getConfig();
    const vote = calcPatchVotePreview(st);
    const seal = calcBloodSealPreview(st, 0);
    st.bloodSealsEarned = seal.earned;

    if (st.bypassCount > 0) {
      if (seal.earned >= seal.required) {
        const patchNote = vote.willPass
          ? `さらに二院大評定で『新律令二・一』を可決（賛成${vote.totalSupport}%）させた実績により加賀守ら重鎮も減刑嘆願に連署！`
          : '';
        return {
          rank: 'B',
          title: '🔥 エンドB：義の独断と電子血判百万筆 ── 四国お遍路減刑',
          badge: '大河人情クリア（復職席確保）',
          summary: `新米収穫とともに全土の飢餓ゼロを達成！直後の司法審議会査問にて独断${st.bypassCount}回により死罪を求刑されるも、${patchNote}救われた全国の里長・防人家族から指紋認証『電子血判』${seal.earned}万筆（必要${seal.required}万筆）が殺到し目安箱がパンク！死一等を減じられ「四国八十八か所お遍路による徳の積みなおし（帰京後の復職席確保）」の粋な沙汰が下った。`,
          patchVote: vote,
          bloodSeals: seal
        };
      }
      return {
        rank: 'BAD_IMPEACH',
        title: '💥 査問罷免：独断専行・電子血判不足による強制隠居',
        badge: '事後査問敗北',
        summary: `飢餓は防いだものの、${st.bypassCount}回に及ぶ稟議バイパスに対し日頃の徳と大評定での説得が足りず、集まった電子血判は${seal.earned}万筆（減刑基準${seal.required}万筆）にとどまった。法理に基づき官位返上・強制隠居の沙汰が下った……。`,
        patchVote: vote,
        bloodSeals: seal
      };
    }

    const ot = calcEffectiveOvertime(st);
    const otText =
      ot.medsPenalty > 0
        ? `実効居残り${ot.total}回（居残り${ot.rawOvertime}回＋胃薬${st.stomachMeds}箱換算${ot.medsPenalty}回）`
        : `居残り${ot.rawOvertime}回（胃薬${st.stomachMeds}箱）`;

    if (vote.willPass && ot.total <= Config.RANK_S_MAX_OVERTIME) {
      if (st.cropIndex >= Config.RANK_SS_MIN_CROP) {
        return {
          rank: 'SS',
          title: '🌟 エンドSS：富国強米・新律令二・一成立 ── 勲三等叙勲',
          badge: '最上位クリア（勲三等）',
          summary: `独断ゼロ・労務規定遵守（${otText}）の模範的政務に加え、最終作況『${st.cropIndex}（${Config.getCropGradeLabel(st.cropIndex)}）』を達成した上で二院合同大評定を賛成率${vote.totalSupport}%で突破！加賀守も「不作ゆえの妥協ではなく、幕末の先人のように伝統を守りながら律令を新たな形に進めた」と心服し、現役官僚として異例の『勲三等』を賜った！（※なお見合い相手が門前から平伏するようになり、婚活難度は成層圏へ突入した）`,
          patchVote: vote,
          bloodSeals: seal,
          effectiveOvertime: ot
        };
      }
      return {
        rank: 'S',
        title: '🏆 エンドS：新律令二・一（五穀準備拡張規定）成立 ── 勲四等叙勲',
        badge: '制度拡張クリア（勲四等）',
        summary: `独断ゼロ・労務規定遵守（${otText}）の堅実な政務で国難を乗り切り、二院合同大評定にて賛成率${vote.totalSupport}%で『五穀準備拡張規定（新律令二・一）』が可決！不作に強い国造りを成し遂げた功績により『勲四等』を賜った！`,
        patchVote: vote,
        bloodSeals: seal,
        effectiveOvertime: ot
      };
    }

    const reasonNote = vote.willPass
      ? `（※新律令二・一は賛成${vote.totalSupport}%で可決されたが、${otText}が憲法第八条の模範基準［実効3回以下］を超えたため叙勲は見送り）`
      : `（※二院大評定は賛成${vote.totalSupport}%［可決60%］で現行米本位制維持となったが、実高回復と堅実な政務で国難を見事乗り切った）`;

    return {
      rank: 'A',
      title: '🌸 エンドA：富国強米・職務完遂（太政官感状授与）',
      badge: '王道クリア（太政官感状）',
      summary: `独断に頼ることなく正攻法の稟議と兵站調整で十二ヶ月を無事故完走！「五位通貴たる者、国難を乗り切るは当然の責務」として太政官感状と一門大福帳への大徳記帳を賜った。${reasonNote}`,
      patchVote: vote,
      bloodSeals: seal,
      effectiveOvertime: ot
    };
  }

  return {
    clampState,
    calcBackingRatio,
    calcEffectiveOvertime,
    shiftFactions,
    addRegionWellbeing,
    isActionEligibleForTray,
    drawActionTray,
    selectReliefTargets,
    checkNewsMilestones,
    calcPatchVotePreview,
    calcBloodSealPreview,
    executeAction,
    executeOvertime,
    executeBypass,
    processEndOfMonth,
    processArrivals,
    evaluateFinalEnding
  };
})();
