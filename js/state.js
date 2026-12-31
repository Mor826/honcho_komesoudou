// 『本朝米騒動 ── 太政官・主計寮非常大福帳』状態管理オーケストレーター（v0.6.0：毎月稟議トレイ抽選対応）
window.Honcho = window.Honcho || {};

window.Honcho.State = (function () {
  let current = null;

  function createNewGame(difficultyId) {
    const Config = window.Honcho.Config;
    const Data = window.Honcho.Data;
    const diff = Config.DIFFICULTIES[difficultyId] || Config.DIFFICULTIES.normal;

    const regions = Data.REGIONS.map((r) => ({
      id: r.id,
      name: r.name,
      sub: r.sub,
      icon: r.icon,
      baseTribute: r.baseTribute,
      proneToOverTribute: r.proneToOverTribute,
      trueWellbeing: Math.max(35, Math.min(100, r.initWellbeing + diff.regionOffset)),
      fogClearTurns: r.id === 'kanto' ? 2 : 0,
      overTribute: false
    }));

    current = {
      difficulty: diff.id,
      turn: 1,
      ap: Config.BASE_AP,
      overtimeThisTurn: false,
      overtimeStreak: 0,
      overtimeCount: 0,
      stomachMeds: 1,
      rice: diff.initRice,
      fiveGrainEq: diff.initFiveGrain,
      market: diff.initMarket,
      virtue: diff.initVirtue,
      cropIndex: diff.initCropIndex,
      funds: diff.initFunds,
      factions: {
        conservative: 50,
        moderate: 22,
        realist: 28
      },
      edicts: {
        edict_five_grain: false,
        edict_seed_protect: false,
        edict_new_menu: false
      },
      projectUses: {
        proj_nanyo: 0,
        proj_coal_heat: 0,
        proj_rain: 0,
        proj_megafloat: 0
      },
      actionTray: [],
      usedActionsThisTurn: [],
      lobbyUses: 0,
      lobbyCooldown: 0,
      fudokiCooldown: 0,
      specialBondCooldown: 0,
      pendingShipments: [],
      bypassCount: 0,
      bypassSavedRegions: 0,
      teaRoomVisits: 0,
      newsTriggered: { 85: false, 95: false, 100: false },
      lastBroadcast: null,
      regions,
      pendingHardWarning: diff.id === 'hard',
      pendingEventKey: '1',
      resolvedEvents: {},
      pendingTeaRoomTurn: null,
      resolvedTeaRooms: {},
      finalDebateStep: 0,
      debateCompleted: false,
      debateBonus: 0,
      debateReplies: [],
      impeachmentStep: 0,
      activeTab: 'decide',
      debugRevealFog: false,
      gameOver: null,
      history: [],
      logs: [
        {
          turn: 1,
          type: 'system',
          text: `📜 皇紀二六八六年十月、穀倉非常対策室発足（難易度：${diff.name}）。毎月下僚から上がる稟議トレイ（${diff.traySize}枠）を捌き、全十二ヶ月を守り抜け！`
        }
      ]
    };

    window.Honcho.Sim.drawActionTray(current, false);
    window.Honcho.Storage.save(current);
    window.Honcho.Online.trackEvent('game_start', { difficulty: diff.id });
    return current;
  }

  function loadSavedGame() {
    const loaded = window.Honcho.Storage.load();
    if (loaded) {
      current = loaded;
      return current;
    }
    return null;
  }

  function get() {
    return current;
  }

  function setFromImport(importedState) {
    current = importedState;
    window.Honcho.Storage.save(current);
    return current;
  }

  function dismissHardWarning() {
    if (!current) return;
    current.pendingHardWarning = false;
    window.Honcho.Storage.save(current);
  }

  function getCurrentEventObj() {
    if (!current || !current.pendingEventKey) return null;
    const Ev = window.Honcho.Events;
    if (Ev.MONTHLY_EVENTS[current.pendingEventKey]) return Ev.MONTHLY_EVENTS[current.pendingEventKey];
    if (Ev.DYNAMIC_EVENTS && Ev.DYNAMIC_EVENTS[current.pendingEventKey]) return Ev.DYNAMIC_EVENTS[current.pendingEventKey];
    return null;
  }

  function resolveMonthlyEvent(choiceIndex) {
    const ev = getCurrentEventObj();
    if (!current || !ev) {
      if (current) current.pendingEventKey = null;
      return null;
    }
    const choice = ev.choices[choiceIndex] || ev.choices[0];
    const resultMsg = choice.apply(current);
    window.Honcho.Sim.clampState(current);
    current.resolvedEvents[ev.id] = choiceIndex;
    current.pendingEventKey = null;
    current.logs.unshift({
      turn: current.turn,
      type: 'event',
      text: `💮【稟議決裁：${ev.title}】${resultMsg}`
    });
    window.Honcho.Sim.checkNewsMilestones(current);
    window.Honcho.Storage.save(current);
    return resultMsg;
  }

  function completeTeaRoom() {
    if (!current || !current.pendingTeaRoomTurn) return;
    const t = current.pendingTeaRoomTurn;
    const scene = window.Honcho.Data.TEA_ROOMS[t];
    if (scene && !current.resolvedTeaRooms[t]) {
      scene.apply(current);
      window.Honcho.Sim.clampState(current);
      current.resolvedTeaRooms[t] = true;
      current.teaRoomVisits += 1;
      current.logs.unshift({
        turn: current.turn,
        type: 'tea',
        text: `${scene.title} ── ${scene.effectText}`
      });
    }
    current.pendingTeaRoomTurn = null;
    proceedToNextMonthInternal();
    window.Honcho.Storage.save(current);
  }

  function answerFinalDebate(choiceIndex) {
    if (!current || current.finalDebateStep < 1 || current.finalDebateStep > 2) return null;
    const q = window.Honcho.Data.FINAL_DEBATE[current.finalDebateStep - 1];
    const choice = q.choices[choiceIndex] || q.choices[0];
    const res = choice.eval(current);
    current.debateBonus = (current.debateBonus || 0) + res.delta;
    current.debateReplies.push({ title: q.title, reply: res.reply, delta: res.delta });
    current.logs.unshift({
      turn: current.turn,
      type: 'event',
      text: `🏛️【二院大評定・${q.title}】${res.reply}`
    });
    current.finalDebateStep += 1;
    if (current.finalDebateStep === 3) {
      current.debateCompleted = true;
    }
    window.Honcho.Storage.save(current);
    return res;
  }

  function advanceAfterDebate() {
    if (!current) return;
    current.finalDebateStep = 0;
    if (current.bypassCount > 0) {
      current.impeachmentStep = 1;
      window.Honcho.Storage.save(current);
      return { impeachment: true };
    }
    finalizeEndingInternal();
    return { impeachment: false };
  }

  function completeImpeachment() {
    if (!current) return;
    current.impeachmentStep = 0;
    finalizeEndingInternal();
  }

  function finalizeEndingInternal() {
    const ending = window.Honcho.Sim.evaluateFinalEnding(current);
    current.gameOver = ending;
    window.Honcho.Storage.recordEnding(ending.rank, current);
    window.Honcho.Storage.save(current);
    window.Honcho.Online.trackEvent('game_end', {
      rank: ending.rank,
      difficulty: current.difficulty,
      cropIndex: current.cropIndex
    });
  }

  function pickNextMonthEvent() {
    const Config = window.Honcho.Config;
    const Ev = window.Honcho.Events;

    if (
      current.market > Config.MARKET_OVERHEAT_LINE &&
      current.resolvedEvents.ev_overheat_panic === undefined &&
      current.turn !== 9
    ) {
      current.pendingEventKey = 'ev_overheat_panic';
      return;
    }

    if (Ev.MONTHLY_EVENTS[current.turn]) {
      current.pendingEventKey = String(current.turn);
      return;
    }

    const pool = ['ev_kamikawa_race', 'ev_mito_roaming', 'ev_owari_jishuku'].filter(
      (id) => current.resolvedEvents[id] === undefined
    );
    if (pool.length > 0 && current.turn <= 11) {
      const pick = pool[Math.floor(Math.random() * pool.length)];
      current.pendingEventKey = pick;
    }
  }

  function proceedToNextMonthInternal() {
    const Config = window.Honcho.Config;
    if (current.turn >= Config.MAX_TURNS) {
      current.finalDebateStep = 1;
      current.debateCompleted = false;
      current.debateBonus = 0;
      current.debateReplies = [];
      return;
    }

    current.turn += 1;
    current.ap = Config.BASE_AP;
    current.overtimeThisTurn = false;
    current.usedActionsThisTurn = [];
    current.lastBroadcast = null;

    window.Honcho.Sim.processArrivals(current);
    window.Honcho.Sim.drawActionTray(current, false);
    pickNextMonthEvent();
  }

  function endMonth() {
    if (!current || current.gameOver) return null;
    if (current.pendingHardWarning) return { blocked: 'hardWarning' };
    if (current.pendingEventKey) return { blocked: 'event' };
    if (current.pendingTeaRoomTurn) return { blocked: 'teaRoom' };
    if (current.finalDebateStep > 0) return { blocked: 'debate' };
    if (current.impeachmentStep > 0) return { blocked: 'impeachment' };

    if (window.Honcho.Audio) window.Honcho.Audio.playAbacus();
    const res = window.Honcho.Sim.processEndOfMonth(current);

    if (res.failed) {
      current.gameOver = {
        rank: res.rank,
        title: res.title,
        badge: '政務破綻',
        summary: res.summary,
        patchVote: window.Honcho.Sim.calcPatchVotePreview(current),
        bloodSeals: window.Honcho.Sim.calcBloodSealPreview(current, 0)
      };
      window.Honcho.Storage.recordEnding(res.rank, current);
      window.Honcho.Storage.save(current);
      return { gameOver: current.gameOver };
    }

    if (window.Honcho.Data.TEA_ROOMS[current.turn] && !current.resolvedTeaRooms[current.turn]) {
      current.pendingTeaRoomTurn = current.turn;
      window.Honcho.Storage.save(current);
      return { teaRoom: current.turn };
    }

    proceedToNextMonthInternal();
    window.Honcho.Storage.save(current);
    return { ok: true, debate: current.finalDebateStep > 0, gameOver: current.gameOver };
  }

  return {
    createNewGame,
    loadSavedGame,
    get,
    setFromImport,
    dismissHardWarning,
    getCurrentEventObj,
    resolveMonthlyEvent,
    completeTeaRoom,
    answerFinalDebate,
    advanceAfterDebate,
    completeImpeachment,
    endMonth
  };
})();
