// 『本朝米騒動 ── 太政官・主計寮非常大福帳』画面描画UI（v0.6.0：稟議トレイ抽選UI・用語インライン装飾対応）
window.Honcho = window.Honcho || {};

window.Honcho.UI = (function () {
  const esc = (s) => window.Honcho.Utils.escapeHtml(s);
  const deco = (s) => window.Honcho.Utils.decorateTerms(s);
  const svg = (id, sz) => (window.Honcho.Portraits ? window.Honcho.Portraits.getSvg(id, sz) : '');

  function showToast(msg) {
    const area = document.getElementById('toastArea');
    if (!area) return;
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    area.appendChild(el);
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 3900);
  }

  function showTermPopover(termIdx) {
    const pop = document.getElementById('termPopover');
    const terms = window.Honcho.Data && window.Honcho.Data.TERMS;
    if (!pop || !terms || !terms[termIdx]) return;
    const t = terms[termIdx];
    pop.innerHTML = `<div><strong>📖 ${esc(t.key)}</strong> <small style="color:#cbd5e1;">（${esc(t.reading)}）</small></div><div style="margin-top:3px;">${esc(t.desc)}</div>`;
    pop.classList.remove('hidden');
  }

  function hideTermPopover() {
    const pop = document.getElementById('termPopover');
    if (pop) pop.classList.add('hidden');
  }

  function renderHud(st) {
    const Config = window.Honcho.Config;
    const mInfo = Config.MONTHS[st.turn - 1];
    const backing = window.Honcho.Sim.calcBackingRatio(st);

    document.getElementById('turnLabel').textContent = `${mInfo.yearLabel}［${mInfo.wafu}］（${st.turn}/${Config.MAX_TURNS}）`;

    document.getElementById('valRice').textContent = st.rice;
    document.getElementById('valBacking').textContent = `準備率 ${backing}%${backing < Config.BACKING_SAFE_RATIO ? ' ⚠️' : ''}`;
    document.getElementById('hudRiceCard').className =
      'metric-card' + (st.rice < 30 || backing < 65 ? ' crit-card' : backing < Config.BACKING_SAFE_RATIO ? ' warn-card' : '');

    const isOverheat = st.market > Config.MARKET_OVERHEAT_LINE;
    const isSevereOverheat = st.market >= 118;
    document.getElementById('valMarket').textContent = isOverheat ? `🔥${st.market}` : st.market;
    document.getElementById('valMarketSub').textContent = isOverheat
      ? '⚠️高騰(適正60-98)'
      : st.market < 60
        ? '⚠️冷込(適正60-98)'
        : '適正 60〜98';
    document.getElementById('hudMarketCard').className =
      'metric-card' +
      (st.market < 28 || isSevereOverheat ? ' crit-card' : st.market < 48 || isOverheat ? ' warn-card' : '');

    const critRegions = st.regions.filter((r) => r.trueWellbeing < Config.FOG_CRIT_THRESHOLD);
    const warnRegions = st.regions.filter((r) => r.trueWellbeing < Config.FOG_WARN_THRESHOLD);
    const knownRegions = st.regions.filter((r) => r.fogClearTurns > 0 || st.debugRevealFog);
    const minKnown = knownRegions.length ? Math.min(...knownRegions.map((r) => r.trueWellbeing)) : '--';

    document.getElementById('valWell').textContent = critRegions.length
      ? '🚨危機'
      : warnRegions.length
        ? '⚠️風聞'
        : minKnown;
    document.getElementById('valWellSub').textContent = critRegions.length
      ? `${critRegions[0].name}逼迫`
      : warnRegions.length
        ? `${warnRegions[0].name}異常`
        : `判明最低 ${minKnown}`;
    document.getElementById('hudWellCard').className =
      'metric-card' + (critRegions.length ? ' crit-card' : warnRegions.length ? ' warn-card' : '');

    const ot = window.Honcho.Sim.calcEffectiveOvertime(st);
    document.getElementById('valVirtue').textContent = st.virtue;
    document.getElementById('valBypassSub').textContent =
      st.bypassCount > 0
        ? `⚡独断 ${st.bypassCount}回`
        : `居残り ${ot.total}/${Config.RANK_S_MAX_OVERTIME}${ot.medsPenalty > 0 ? `(胃+${ot.medsPenalty})` : ''}`;

    const cropGrade = Config.getCropGradeLabel ? Config.getCropGradeLabel(st.cropIndex) : '';
    document.getElementById('valCrop').textContent = `${st.cropIndex}${cropGrade ? `(${cropGrade})` : ''}`;
    document.getElementById('valFiveAux').textContent = `(五穀${st.fiveGrainEq}万石)`;
    const dots = '●'.repeat(st.funds) + '○'.repeat(Math.max(0, Config.MAX_FUNDS - st.funds));
    document.getElementById('valFunds').textContent = `${dots}(${st.funds})`;

    const totalTags = Config.BASE_AP + (st.overtimeThisTurn ? 1 : 0);
    const usedTags = totalTags - st.ap;
    let tagsHtml = '<span>🪵名札：</span>';
    for (let i = 0; i < totalTags; i++) {
      const isUsed = i < usedTags;
      const isOt = i >= Config.BASE_AP;
      tagsHtml += `<span class="wood-tag ${isUsed ? 'used' : ''} ${isOt ? 'overtime-tag' : ''}">${
        isUsed ? '退庁裏' : isOt ? '居残中' : '出仕中'
      }</span>`;
    }
    document.getElementById('woodenTagsWrap').innerHTML = tagsHtml;

    const banner = document.getElementById('broadcastBanner');
    if (st.lastBroadcast) {
      banner.textContent = `📺 ${st.lastBroadcast}`;
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }

    document.getElementById('forecastBar').innerHTML = `<div class="advisor-row">${svg('tenmon', 28)}<span>${deco(
      window.Honcho.Events.FORECASTS[st.turn] || ''
    )}</span></div>`;
    document.getElementById('advisorBar').innerHTML = `<div class="advisor-row">${svg(
      'honzo',
      28
    )}<span>本草博士：「${deco(window.Honcho.Data.getAdvisorTip(st))}」</span></div>`;

    const navDot = document.getElementById('navMapAlert');
    if (navDot) {
      const hasMapAlert =
        critRegions.length > 0 ||
        warnRegions.length > 0 ||
        st.factions.moderate >= Config.MODERATE_WARN_LINE ||
        isOverheat;
      navDot.classList.toggle('hidden', !hasMapAlert);
    }
  }

  function formatSegText(name, pct) {
    if (pct < 9) return '';
    if (pct < 17) return `${pct}%`;
    return `${name} ${pct}%`;
  }

  function renderFactionsAndRegions(st) {
    const Config = window.Honcho.Config;
    const vote = window.Honcho.Sim.calcPatchVotePreview(st);

    const badge = document.getElementById('patchVoteBadge');
    badge.textContent = `大評定前基礎 ${vote.totalSupport}%（可決60%）`;
    badge.className = 'vote-badge' + (vote.willPass ? ' pass' : '');

    const f = st.factions;
    const modDanger = f.moderate >= Config.MODERATE_WARN_LINE;
    document.getElementById('factionBarArea').innerHTML = `
      <div class="faction-bar-track">
        <div class="f-seg-cons" style="width:${f.conservative}%">${esc(formatSegText('保守', f.conservative))}</div>
        <div class="f-seg-mod ${modDanger ? 'danger' : ''}" style="width:${f.moderate}%">${esc(formatSegText('中庸', f.moderate))}</div>
        <div class="f-seg-real" style="width:${f.realist}%">${esc(formatSegText('現実', f.realist))}</div>
      </div>
      <div class="faction-legend">
        <div class="f-leg-item">
          <strong>🌾 保守派 (${f.conservative}%)</strong><br>米だけ派（徳${st.virtue >= 65 ? `+${vote.virtueConvince}%` : '65+で説得'}＋九月大評定）
        </div>
        <div class="f-leg-item ${modDanger ? 'warn' : ''}">
          <strong>🪙 中庸派 (${f.moderate}%)</strong><br>おむぎ券⚠️罠（40%超で毎月景況損耗）
        </div>
        <div class="f-leg-item">
          <strong>⚖️ 現実派 (${f.realist}%)</strong><br>五穀裏付け🏆理想${vote.lowCropPenalty < 0 ? '（⚠️作況80未満-15%）' : ''}
        </div>
      </div>
    `;

    const cardsHtml = st.regions
      .map((r) => {
        const revealed = r.fogClearTurns > 0 || st.debugRevealFog;
        const isCrit = r.trueWellbeing < Config.FOG_CRIT_THRESHOLD;
        const isWarn = r.trueWellbeing < Config.FOG_WARN_THRESHOLD;
        const cardCls = isCrit ? 'region-card crit' : isWarn ? 'region-card warn' : 'region-card';

        const valLabel = revealed
          ? `実余力 ${r.trueWellbeing}/100${r.fogClearTurns > 0 ? `（調査済 ${r.fogClearTurns}月）` : ''}`
          : '公式報告：「順調（？？）」';
        const barWidth = revealed ? r.trueWellbeing : isCrit ? 22 : isWarn ? 38 : 74;
        const barColor = isCrit ? '#b52f24' : isWarn ? '#d4821c' : revealed ? '#256844' : '#8b8374';

        let alertHtml = '';
        if (isCrit) {
          alertHtml = `<div class="reg-alert">🚨 ${
            revealed ? '余力限界！' : '目安箱へ悲鳴の風聞あり！'
          }即座に救恤または緊急独断を！</div>`;
        } else if (isWarn || r.overTribute) {
          alertHtml = `<div class="reg-alert">⚠️ ${
            revealed ? '痩せ我慢・余力低下中' : '目安箱風聞：上納ペース過多（過少申告の疑い）'
          }</div>`;
        }

        return `
          <div class="${cardCls}">
            <div class="reg-top">
              <span>${r.icon} ${esc(r.name)}</span>
              <span style="font-size:0.74rem;">${esc(valLabel)}</span>
            </div>
            <div class="reg-sub">${esc(r.sub)}（基礎上納+${r.baseTribute}万石）</div>
            <div class="reg-meter">
              <div class="reg-meter-fill" style="width:${barWidth}%;background:${barColor};"></div>
            </div>
            ${alertHtml}
          </div>
        `;
      })
      .join('');

    document.getElementById('regionsGrid').innerHTML = cardsHtml;
  }

  function renderActions(st) {
    const Config = window.Honcho.Config;
    const Data = window.Honcho.Data;
    const diff = Config.DIFFICULTIES[st.difficulty] || Config.DIFFICULTIES.normal;

    const trayTitle = document.getElementById('trayHeaderTitle');
    if (trayTitle) {
      trayTitle.textContent = `📋 今月の決裁稟議トレイ（上程 ${st.actionTray.length}件 ／ 定数${diff.traySize}枠）`;
    }

    const reliefTargets = window.Honcho.Sim.selectReliefTargets(st);
    const reliefPreview = `${reliefTargets[0].name}・${reliefTargets[1].name}`;

    const trayActions = (st.actionTray || [])
      .map((id) => Data.ACTIONS.find((a) => a.id === id))
      .filter(Boolean);

    const cardsHtml = trayActions.length
      ? trayActions
          .map((a) => {
            const uses = st.projectUses[a.id] || 0;
            const lackAp = st.ap < a.apCost;
            const lackFund = st.funds < a.fundCost;
            const lackRice = st.rice < a.riceCost + 2;
            const lackVirtue = Boolean(a.virtueCost > 0 && st.virtue < Math.max(25, a.virtueCost + 5));
            const disabled = Boolean(lackAp || lackFund || lackRice || lackVirtue || st.gameOver);

            const costParts = [`名札${a.apCost}`];
            if (a.fundCost > 0) costParts.push(`公費${a.fundCost}`);
            if (a.riceCost > 0) costParts.push(`米${a.riceCost}万石`);
            if (a.virtueCost > 0) costParts.push(`徳${a.virtueCost}消費`);

            const pillCls = a.virtueCost > 0 ? 'special' : a.layer;

            let btnLabel = a.id === 'act_relief' ? `決裁印（現対象：${reliefPreview}）` : '決裁印を押す';
            if (lackVirtue) btnLabel = '信望（徳25以上）不足';
            else if (lackFund) btnLabel = '公費枠不足';
            else if (lackRice) btnLabel = '流通米不足';
            else if (lackAp) btnLabel = '名札枠なし（翌月へ or 居残り）';

            return `
              <div class="action-card">
                <div class="act-head">
                  <div class="act-title">
                    <span class="cat-pill ${pillCls}">${esc(a.badge)}</span>${esc(a.name)}${
              a.maxUses && a.maxUses > 1 ? ` (${uses}/${a.maxUses})` : ''
            }
                  </div>
                  <span class="act-cost">${esc(costParts.join('＋'))}</span>
                </div>
                <div class="act-effect">${esc(a.shortEffect)}</div>
                <div class="act-desc">${deco(a.desc)}</div>
                <button class="act-btn js-exec-action" data-id="${esc(a.id)}" type="button" ${disabled ? 'disabled' : ''}>
                  ${esc(btnLabel)}
                </button>
              </div>
            `;
          })
          .join('')
      : '<p class="small-note">今月トレイの稟議はすべて決裁済みです（翌月へ進むか、未実行なら居残りで書庫から補充できます）。</p>';

    // 書庫に待機中の稟議一覧（今月トレイ外かつ居残りシャッフル候補になり得る生きた札）
    const traySet = new Set(st.actionTray || []);
    const standbyActions = Data.ACTIONS.filter(
      (a) => !traySet.has(a.id) && window.Honcho.Sim.isActionEligibleForTray(st, a)
    );
    const cooldownNotes = [];
    if (st.lobbyCooldown > 0) cooldownNotes.push(`議会根回し(冷却${st.lobbyCooldown}月)`);
    if (st.fudokiCooldown > 0) cooldownNotes.push(`風土記調査(冷却${st.fudokiCooldown}月)`);
    if (st.specialBondCooldown > 0) cooldownNotes.push(`特別無利子公債(冷却${st.specialBondCooldown}月)`);

    const standbyHtml = `
      <details class="glossary-details standby-details">
        <summary>📂 書庫に待機中の稟議一覧（居残り入替候補：${standbyActions.length}件）</summary>
        ${
          standbyActions.length
            ? `<div class="standby-list">${standbyActions
                .map((a) => {
                  const cp = [`名札${a.apCost}`];
                  if (a.fundCost > 0) cp.push(`公費${a.fundCost}`);
                  if (a.riceCost > 0) cp.push(`米${a.riceCost}万石`);
                  if (a.virtueCost > 0) cp.push(`徳${a.virtueCost}`);
                  return `<div class="standby-item"><strong>［${esc(a.badge)}］${esc(a.name)}</strong> <span class="small-note">（${esc(cp.join('＋'))}）── ${esc(a.shortEffect)}</span></div>`;
                })
                .join('')}</div>`
            : '<div class="small-note" style="margin-top:4px;">現在書庫から追加で引き出せる待機稟議はありません。</div>'
        }
        <div class="small-note" style="margin-top:5px;">※今月すでに決裁した稟議は同月中は再上程されません。${
          cooldownNotes.length ? `（冷却中：${esc(cooldownNotes.join('・'))}）` : ''
        }</div>
      </details>
    `;

    // 発令済みの恒久通達・完了済みの事業をコンパクトピル帯で下部に表示
    const doneItems = Data.ACTIONS.filter(
      (a) => (a.layer === 'edict' && st.edicts[a.id]) || (a.maxUses && (st.projectUses[a.id] || 0) >= a.maxUses)
    );
    const doneHtml = doneItems.length
      ? `<div class="done-pills-box">
           <span>✅ 発令中・完了済：</span>
           ${doneItems.map((a) => `<span class="done-pill">${esc(a.name)}</span>`).join('')}
         </div>`
      : '';

    const container = document.getElementById('actionsContainer');
    container.innerHTML =
      `<div class="tray-subnote">※毎月下僚から上がった稟議のみ決裁可（点線用語はタップで解説）。目当ての書類が無い時は『🪵居残り』で書庫から総入替できます。</div>` +
      cardsHtml +
      standbyHtml +
      doneHtml;

    container.querySelectorAll('.js-exec-action').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const res = window.Honcho.Sim.executeAction(st, id);
        if (res.ok) {
          if (window.Honcho.Audio) window.Honcho.Audio.playWoodenTag();
          window.Honcho.Storage.save(st);
          renderAll();
          showToast(res.msg);
        } else {
          showToast(res.msg);
        }
      });
    });

    const btnOt = document.getElementById('btnOvertime');
    const noMoreActions = trayActions.length === 0 && standbyActions.length === 0;
    btnOt.disabled = Boolean(st.overtimeThisTurn || noMoreActions || st.gameOver);
    const otCost =
      st.overtimeStreak >= 1
        ? Config.OVERTIME_VIRTUE_COST + Config.OVERTIME_STREAK_EXTRA_COST
        : Config.OVERTIME_VIRTUE_COST;
    btnOt.textContent = st.overtimeThisTurn
      ? '🪵 今月居残り入替済'
      : noMoreActions
        ? '🪵 書庫に待機稟議なし'
        : `🪵 居残り (+1枠＆トレイ総入替 / ${st.overtimeStreak >= 1 ? `⚠️連続徳-${otCost}` : `徳-${otCost}`})`;

    const btnBp = document.getElementById('btnBypass');
    btnBp.disabled = Boolean(st.rice < 10 || st.gameOver);

    const btnNext = document.getElementById('btnEndMonth');
    btnNext.textContent =
      st.turn >= Config.MAX_TURNS
        ? '🏛️ 新米検見を終え、加賀守との二院大評定へ臨む ▶'
        : `今月の帳簿を締めて翌月（${Config.MONTHS[st.turn].wafu}）へ ▶`;
  }

  function renderLedger(st) {
    const ot = window.Honcho.Sim.calcEffectiveOvertime(st);
    document.getElementById('medsCounter').textContent =
      ot.medsPenalty > 0
        ? `姉上の胃薬：${st.stomachMeds}箱（残業+${ot.medsPenalty}回換算）`
        : `姉上の胃薬：${st.stomachMeds}箱（14箱〜残業換算）`;

    const shipBox = document.getElementById('shipmentsBox');
    if (st.pendingShipments.length > 0) {
      shipBox.innerHTML = st.pendingShipments
        .map((s) =>
          s.type === 'relief'
            ? `<div class="ship-pill">📦 輸送中：${esc(s.names)}向け正規救恤米（来月初到着・安寧+22）</div>`
            : `<div class="ship-pill">🚢 航海中：博多向けバーター穀物船 +${s.riceAmount}万石（来月初入港）</div>`
        )
        .join('');
    } else {
      shipBox.innerHTML = '';
    }

    const logsHtml = st.logs
      .slice(0, 45)
      .map((l) => `<div class="log-item ${esc(l.type || '')}">[T${l.turn}] ${esc(l.text)}</div>`)
      .join('');
    document.getElementById('logsList').innerHTML = logsHtml;

    if (window.Honcho.Render) {
      window.Honcho.Render.drawTrendChart(document.getElementById('trendCanvas'), st);
    }
  }

  function switchTab(tabName) {
    const st = window.Honcho.State.get();
    if (st) st.activeTab = tabName;
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active-tab', p.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.bnav-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-target') === tabName);
    });
    if (tabName === 'ledger' && st && window.Honcho.Render) {
      const cvs = document.getElementById('trendCanvas');
      window.Honcho.Render.drawTrendChart(cvs, st);
      if (typeof window.requestAnimationFrame === 'function') {
        window.requestAnimationFrame(() => window.Honcho.Render.drawTrendChart(cvs, st));
      }
    }
  }

  function updateAudioButtons() {
    if (!window.Honcho.Audio) return;
    const prefs = window.Honcho.Audio.getPrefs();
    const btnA = document.getElementById('btnAudio');
    const btnB = document.getElementById('btnBgm');
    if (btnA) btnA.textContent = prefs.enabled ? '🔊' : '🔇';
    if (btnB) btnB.style.opacity = prefs.bgmEnabled && prefs.enabled ? '1' : '0.45';
  }

  function renderAll() {
    const st = window.Honcho.State.get();
    updateAudioButtons();
    if (!st) return;
    renderHud(st);
    renderFactionsAndRegions(st);
    renderActions(st);
    renderLedger(st);
    switchTab(st.activeTab || 'decide');
  }

  return {
    showToast,
    showTermPopover,
    hideTermPopover,
    switchTab,
    renderAll
  };
})();
