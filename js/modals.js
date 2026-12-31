// 『本朝米騒動 ── 太政官・主計寮非常大福帳』モーダル群（v0.5.0：高難度警告・大型善意暴走・大評定・電子血判査問・Canvas AAR）
window.Honcho = window.Honcho || {};

window.Honcho.Modals = (function () {
  const esc = (s) => window.Honcho.Utils.escapeHtml(s);
  const deco = (s) => window.Honcho.Utils.decorateTerms(s);
  const svg = (id, sz) => (window.Honcho.Portraits ? window.Honcho.Portraits.getSvg(id, sz) : '');
  let escapable = false;

  function openModal(html, extraClass, allowEsc) {
    const ov = document.getElementById('modalOverlay');
    const content = document.getElementById('modalContent');
    if (!ov || !content) return;
    escapable = Boolean(allowEsc);
    content.className = 'modal-card' + (extraClass ? ` ${extraClass}` : '');
    content.innerHTML = html;
    ov.classList.remove('hidden');
  }

  function closeModal() {
    escapable = false;
    const ov = document.getElementById('modalOverlay');
    if (ov) ov.classList.add('hidden');
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape' && escapable) {
      e.preventDefault();
      closeModal();
      checkAutoModals();
    }
  }

  // 1. 手引・新規執務ロビーモーダル（10秒ミニ用語辞典つき）
  function showLobbyModal(canCancel) {
    const Config = window.Honcho.Config;
    const Data = window.Honcho.Data;
    const meta = window.Honcho.Storage.loadMeta();
    const st = window.Honcho.State.get();

    const glossaryHtml = Data.GLOSSARY.map(
      (g) => `<div style="margin-top:5px;"><strong>・${esc(g.term)}：</strong>${esc(g.desc)}</div>`
    ).join('');

    const diffCards = Object.values(Config.DIFFICULTIES)
      .map(
        (d) => `
        <button class="choice-btn js-start-diff" data-diff="${esc(d.id)}" type="button">
          <div class="choice-title">💮 ${esc(d.name)} で新規執務を開始</div>
          <div class="choice-hint">${esc(d.desc)}</div>
        </button>
      `
      )
      .join('');

    const unlockedCount = Object.keys(meta.unlockedEndings || {}).length;
    const audioPrefs = window.Honcho.Audio ? window.Honcho.Audio.getPrefs() : { enabled: true, bgmEnabled: false, volume: 0.75 };
    const volPct = Math.round((audioPrefs.volume !== undefined ? audioPrefs.volume : 0.75) * 100);

    openModal(
      `
      <div class="speaker-header">
        ${svg('protagonist', 52)}
        <div>
          <div class="ev-speaker">主人公：権主計頭 兼 穀倉非常対策室長（従五位下・大型タイピン）</div>
          <h3 style="margin:0;border:none;padding:0;">本朝米騒動 ── 太政官・主計寮非常大福帳</h3>
        </div>
      </div>
      <p class="ev-body">「路上に飢えた民がいるような国のほうがよっぽど不徳である！」──国際連合へそう大見得を切った翌日、確定作況「七四」が発覚した。
${deco('昌平坂からうっかり大名格・通貴（大型タイピン着用）になった新任の権主計頭（甥の次郎からは『姉上』）として、善意で暴走する徳ハンターと「おこめ券本位制」を全十二ヶ月捌き切ってください。')}</p>
      <div class="tea-box" style="font-family:'BIZ UDPGothic',sans-serif;font-size:0.77rem;">
        <strong>💡 執務の三箇条（1プレイ約10〜15分・点線用語はタップで解説表示）：</strong>
        <ul style="margin:4px 0 0;padding-left:18px;">
          <li><strong>稟議トレイと居残り入替</strong>：毎月下僚から上がる4〜5件の稟議書から決裁します。目当ての施策が無い勝負月では<strong>『🪵居残り（徳-5で行動名札+1枠＆トレイ総入替）』</strong>が切り札になります。</li>
          <li><strong>飢餓と堂島温度の両立</strong>：地域安寧0・流通米0・堂島0で失脚。さらに<strong>堂島景況が100を超えると先物高騰＆善意の勘違い騒動（135で米騒動失脚！）</strong>となるため適正温度（60〜98）に保ちましょう。</li>
          <li><strong>九月・加賀守との二院大評定</strong>：最終月に農本保守派筆頭・加賀守との直接論戦が開幕！賛成60%以上で『新律令二・一』を可決し、独断ゼロ＆実効居残り3回以下（※胃薬10箱超は4箱ごとに+1回換算）なら<strong>勲四等（エンドS）</strong>、さらに最終作況106（豊作）以上なら最上位<strong>勲三等（エンドSS）</strong>！</li>
        </ul>
      </div>
      <div class="vol-control-bar">
        <label for="inputAudioVol"><strong>🔊 音量調整：</strong></label>
        <input id="inputAudioVol" type="range" min="0" max="100" step="5" value="${volPct}">
        <span id="labelAudioVol" style="min-width:38px;text-align:right;font-weight:700;">${volPct}%</span>
        <span class="small-note">（右上 🔊効果音 ／ 🎵政務BGM 切替）</span>
      </div>
      <details class="glossary-details">
        <summary>📖 はじめての方向け：10秒でわかる本朝ミニ用語辞典（タップで開閉）</summary>
        ${glossaryHtml}
      </details>
      <div class="choice-list">${diffCards}</div>
      <div class="modal-actions">
        ${st ? '<button id="btnExportSave" class="secondary-btn" type="button">💾 セーブJSON出力</button>' : ''}
        <label class="secondary-btn">
          📂 JSON読込 <input id="inputImportSave" type="file" accept=".json" style="display:none;">
        </label>
        ${canCancel ? '<button id="btnCloseLobby" class="secondary-btn" type="button">執務へ戻る (Esc)</button>' : ''}
      </div>
      <p class="small-note" style="margin-top:8px;">Ver ${esc(Config.VERSION)} ／ 通算完走：${meta.cleared}回（勲三等［SS］：${meta.rankSS || 0}回 ／ 勲四等［S］：${meta.rankS}回 ／ 高難度完走：${meta.hardCleared}回 ／ 結末図鑑：${unlockedCount}/${Config.ENDINGS_CATALOG.length}種）</p>
    `,
      '',
      canCancel
    );

    const volSlider = document.getElementById('inputAudioVol');
    const volLabel = document.getElementById('labelAudioVol');
    if (volSlider && window.Honcho.Audio) {
      volSlider.addEventListener('input', (e) => {
        const pct = Number(e.target.value);
        if (volLabel) volLabel.textContent = `${pct}%`;
        window.Honcho.Audio.setVolume(pct / 100);
      });
      volSlider.addEventListener('change', () => {
        window.Honcho.Audio.playWoodenTag();
      });
    }

    document.querySelectorAll('.js-start-diff').forEach((btn) => {
      btn.addEventListener('click', () => {
        const diffId = btn.getAttribute('data-diff');
        if (window.Honcho.Audio) window.Honcho.Audio.playStamp();
        window.Honcho.State.createNewGame(diffId);
        closeModal();
        window.Honcho.UI.renderAll();
        checkAutoModals();
      });
    });

    const btnClose = document.getElementById('btnCloseLobby');
    if (btnClose) btnClose.addEventListener('click', closeModal);

    const btnExp = document.getElementById('btnExportSave');
    if (btnExp && st) btnExp.addEventListener('click', () => window.Honcho.Storage.exportJSON(st));

    const inpImp = document.getElementById('inputImportSave');
    if (inpImp) {
      inpImp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            window.Honcho.State.setFromImport(window.Honcho.Storage.importJSON(String(reader.result)));
            closeModal();
            window.Honcho.UI.renderAll();
            window.Honcho.UI.showToast('大福帳データを復元しました。');
            checkAutoModals();
          } catch (err) {
            window.Honcho.UI.showToast(err.message || '読込に失敗しました。');
          }
        };
        reader.readAsText(file);
        e.target.value = '';
      });
    }
  }

  // 2. ⚠️ 高難度モード開始時の大型特別規定ポップアップ
  function showHardWarningModal() {
    openModal(
      `
      <div class="speaker-header">
        ${svg('honzo', 54)}
        <div>
          <div class="ev-speaker" style="color:var(--vermilion);">⚠️ 高難度『二年連続大冷夏・複合危機』特別執務規定</div>
          <h3 style="margin:0;border:none;padding:0;">過少申告の霧による「救恤対象の誤認」にご注意ください！</h3>
        </div>
      </div>
      <div class="kaga-speech-box" style="border-left-color:var(--vermilion);">
        <strong>１．霧がかかった地域へは『正規稟議救恤』が自動では届きません！</strong>
        高難度では、諸国が太政官へ上げてくる公式報告<strong>「順調（見かけ余力74〜86）」</strong>を主計寮の正規稟議がそのまま信じてしまいます。
        そのため、<strong>『風土記実態調査』や『武州本家の茶の間』で霧を晴らしてからでないと、『正規救恤（翌月着）』の対象選定から本当に苦しい北方などが漏れてしまいます！</strong>（決裁ボタンの「現対象：〇〇・〇〇」の表示を必ずご確認ください。なお赤ボタン『緊急独断』は現地の直訴に基づき霧を貫通して救えます）

        <strong>２．翌夏（水無月・文月）に「二年連続の大冷夏」が直撃します！</strong>
        夏場に冷たいやませが吹き込み、予想作況が合計<strong>-6</strong>押し下げられます。北海道の<strong>『石炭液化プラント排熱・温水灌漑』</strong>を事前に整備しておくと冷夏被害を大幅に軽減できます。
      </div>
      <p class="choice-hint" style="font-weight:700;">💌 この高難度を完走（エンドSS/S/A/B）すると、特典史料室にて極秘付録『権主計頭（姉上）の婚活苦戦記録』が解禁されます！</p>
      <div class="modal-actions">
        <button id="btnAckHard" class="danger-btn" type="button">特別規定を承知して十月の執務へ臨む ▶</button>
      </div>
    `,
      'large-alert',
      false
    );

    document.getElementById('btnAckHard').addEventListener('click', () => {
      if (window.Honcho.Audio) window.Honcho.Audio.playWoodenTag();
      window.Honcho.State.dismissHardWarning();
      closeModal();
      checkAutoModals();
    });
  }

  // 3. 月初の季節稟議 ＆ 善意の暴走大型突発イベントモーダル
  function showMonthlyEventModal() {
    const ev = window.Honcho.State.getCurrentEventObj();
    if (!ev) return;
    const ch = window.Honcho.Data.CHARACTERS[ev.speaker] || { name: '太政官', role: '' };

    const choicesHtml = ev.choices
      .map(
        (c, idx) => `
        <button class="choice-btn js-ev-choice" data-idx="${idx}" type="button">
          <div class="choice-title">${esc(c.label)}</div>
          <div class="choice-hint">▶ ${esc(c.hint)}</div>
        </button>
      `
      )
      .join('');

    openModal(
      `
      <div class="speaker-header">
        ${svg(ev.speaker, ev.isLarge ? 58 : 50)}
        <div>
          <div class="ev-speaker">${esc(ch.name)}（${esc(ch.role)}）</div>
          <h3 style="margin:0;border:none;padding:0;">${esc(ev.title)}</h3>
        </div>
      </div>
      <div class="ev-body">${deco(ev.body)}</div>
      <div class="choice-list">${choicesHtml}</div>
    `,
      ev.isLarge ? 'large-debate' : '',
      false
    );

    document.querySelectorAll('.js-ev-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        if (window.Honcho.Audio) window.Honcho.Audio.playStamp();
        const msg = window.Honcho.State.resolveMonthlyEvent(idx);
        closeModal();
        window.Honcho.UI.renderAll();
        if (msg) window.Honcho.UI.showToast(msg);
      });
    });
  }

  // 4. 週末幕間『武州本家の茶の間』モーダル（独断実行後の気遣い差分対応）
  function showTeaRoomModal(turn) {
    const st = window.Honcho.State.get();
    const scene = window.Honcho.Data.TEA_ROOMS[turn];
    if (!scene) return;

    const allLines = [...scene.lines];
    if (st && st.bypassCount > 0 && scene.bypassExtraLine) {
      allLines.push(scene.bypassExtraLine);
    }

    const linesHtml = allLines
      .map(
        (l) => `
        <div class="tea-line-avatar">
          ${svg(l.charId || 'protagonist', 38)}
          <div><strong>${esc(l.speaker)}：</strong>${deco(l.text)}</div>
        </div>`
      )
      .join('');

    openModal(
      `
      <div class="ev-speaker">🏡 週末非番・武州（横浜近郊）への一時帰省</div>
      <h3>${esc(scene.title)}</h3>
      <p class="small-note" style="margin-top:-4px;margin-bottom:10px;">${esc(scene.subtitle)}</p>
      <div class="tea-box">${linesHtml}</div>
      <p class="choice-hint" style="font-weight:700;">✨ ${esc(scene.effectText)}</p>
      <div class="modal-actions">
        <button id="btnTeaDone" class="primary-btn" type="button">温かいお茶をいただいて太政官へ戻る ▶</button>
      </div>
    `,
      '',
      false
    );

    document.getElementById('btnTeaDone').addEventListener('click', () => {
      if (window.Honcho.Audio) window.Honcho.Audio.playWoodenTag();
      window.Honcho.State.completeTeaRoom();
      closeModal();
      window.Honcho.UI.renderAll();
      checkAutoModals();
    });
  }

  // 5. ⚡ 死罪覚悟の緊急独断確認モーダル（Escキャンセル可）
  function showBypassConfirmModal() {
    const st = window.Honcho.State.get();
    if (!st) return;
    const preview = window.Honcho.Sim.calcBloodSealPreview(st, 1);
    const sorted = [...st.regions].sort((a, b) => a.trueWellbeing - b.trueWellbeing);
    const fmtBypassTarget = (r) =>
      r.fogClearTurns > 0 || st.debugRevealFog ? `${r.name}（実余力:${r.trueWellbeing}）` : '？？（過少申告の霧中にある困窮地）';
    const targetNames = `${fmtBypassTarget(sorted[0])}・${fmtBypassTarget(sorted[1])}`;

    openModal(
      `
      <div class="speaker-header">
        ${svg('protagonist', 48)}
        <div>
          <div class="ev-speaker" style="color:var(--vermilion);">⚡ 十七条憲法 第七条・第十七条 違反警告</div>
          <h3 style="margin:0;border:none;padding:0;">死罪覚悟の緊急独断（帳簿外・困窮地即時直送）</h3>
        </div>
      </div>
      <p class="ev-body">議会稟議および南京中央米蔵の検算をバイパスし、上納米の貨車（10万石）を霧を貫通して真の困窮地・<strong>${esc(targetNames)}</strong>へ即時直行させ、安寧を<strong>+28</strong>緊急回復します。

※五位以上の通貴による独断専行は、<strong>1回でも実行するとエンドSS（勲三等）・エンドS（勲四等）・エンドAの対象外</strong>となり、九月の大評定直後に必ず<strong>司法審議会の事後査問（求刑：死罪）</strong>へかけられます（なお大評定で加賀守を頷かせれば重鎮連署により血判が増えます）。</p>
      <div class="tea-box" style="font-family:'BIZ UDPGothic',sans-serif;font-size:0.8rem;">
        <div>📜 実行後の累計独断回数：<strong>${preview.count}回</strong> ／ 🩸 減刑必要電子血判：<strong>${preview.required}万筆</strong></div>
        <div>⚖️ 現在の「徳」に基づく推定電子血判：<strong>約 ${preview.earned}万筆</strong>（＋九月大評定ボーナス）
          （${preview.willSurvive ? '<span style="color:var(--green-safe);font-weight:700;">減刑到達見込み</span>' : '<span style="color:var(--vermilion);font-weight:700;">⚠️さらに徳と大評定での説得が必要！</span>'}）
        </div>
      </div>
      <div class="modal-actions">
        <button id="btnCancelBypass" class="secondary-btn" type="button">思いとどまる (Esc)</button>
        <button id="btnConfirmBypass" class="danger-btn" type="button">⚡ 一命を懸けて即時直送を命ず（流通米-10万石）</button>
      </div>
    `,
      '',
      true
    );

    document.getElementById('btnCancelBypass').addEventListener('click', closeModal);
    document.getElementById('btnConfirmBypass').addEventListener('click', () => {
      if (window.Honcho.Audio) window.Honcho.Audio.playAlert();
      const res = window.Honcho.Sim.executeBypass(st);
      window.Honcho.Storage.save(st);
      closeModal();
      window.Honcho.UI.renderAll();
      window.Honcho.UI.showToast(res.msg);
    });
  }

  // 6. 🏛️ 第12月クライマックス①：『加賀守との二院合同大評定（大型対峙問答）』
  function showFinalDebateModal() {
    const st = window.Honcho.State.get();
    if (!st || st.finalDebateStep <= 0) return;

    const vote = window.Honcho.Sim.calcPatchVotePreview(st);
    const passLine = window.Honcho.Config.PATCH_PASS_THRESHOLD;

    const prevLogsHtml = (st.debateReplies || [])
      .map((r) => `<div class="debate-log-item"><strong>✓ ${esc(r.title)}：</strong>${esc(r.reply)}</div>`)
      .join('');

    const headerHtml = `
      <div class="ev-speaker">🏛️ 皇紀二六八七年長月・正京（平安京）冠位貴族院＆庶民院 合同大評定</div>
      <h3>『新律令二・一（五穀準備拡張規定）』最終直接論戦</h3>
      <div class="debate-duel-stage">
        <div class="duelist">
          ${svg('kaga', 62)}
          <div>
            <div class="duelist-name">加賀守</div>
            <div class="duelist-sub">農本保守派筆頭・実高千万石</div>
          </div>
        </div>
        <div class="duel-vs">論戦</div>
        <div class="duelist duelist-right">
          ${svg('protagonist', 62)}
          <div>
            <div class="duelist-name">権主計頭（姉上）</div>
            <div class="duelist-sub">主計寮現実派・作況${st.cropIndex}／徳${st.virtue}</div>
          </div>
        </div>
      </div>
      <div class="debate-gauge-wrap">
        <div style="display:flex;justify-content:space-between;">
          <span>二院推定賛成率：<strong>${vote.totalSupport}%</strong>（現実派${vote.baseRealist}%＋高徳説得${vote.virtueConvince}%${vote.debateBonus ? `＋論戦${vote.debateBonus > 0 ? '+' : ''}${vote.debateBonus}%` : ''}${vote.lowCropPenalty ? `／作況不足${vote.lowCropPenalty}%` : ''}）</span>
          <span style="color:var(--vermilion);font-weight:700;">可決基準：${passLine}%</span>
        </div>
        <div class="debate-gauge-bar">
          <div class="debate-gauge-fill" style="width:${vote.totalSupport}%;background:${vote.willPass ? '#256844' : '#8a6321'};"></div>
          <div class="debate-pass-mark" style="left:${passLine}%;" title="可決ライン60%"></div>
        </div>
      </div>
      ${prevLogsHtml}
    `;

    if (st.finalDebateStep === 1 || st.finalDebateStep === 2) {
      const q = window.Honcho.Data.FINAL_DEBATE[st.finalDebateStep - 1];
      const choicesHtml = q.choices
        .map(
          (c, idx) => `
          <button class="choice-btn js-debate-ans" data-idx="${idx}" type="button">
            <div class="choice-title">🗣️ ${esc(c.label)}</div>
            <div class="choice-hint">▶ ${esc(c.hint)}</div>
          </button>
        `
        )
        .join('');

      openModal(
        `
        ${headerHtml}
        <div class="kaga-speech-box"><strong>🏯 【${esc(q.title)}】加賀守：</strong>\n${deco(q.kagaSpeech)}</div>
        <div class="choice-list">${choicesHtml}</div>
      `,
        'large-debate',
        false
      );

      document.querySelectorAll('.js-debate-ans').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-idx'));
          if (window.Honcho.Audio) window.Honcho.Audio.playStamp();
          window.Honcho.State.answerFinalDebate(idx);
          window.Honcho.UI.renderAll();
          showFinalDebateModal();
        });
      });
      return;
    }

    const finalSpeech = vote.willPass
      ? st.cropIndex >= window.Honcho.Config.RANK_SS_MIN_CROP
        ? `加賀守：「……見事なり、権主計頭殿！ 不作ゆえの妥協ではない……今年これほどの豊作（作況${st.cropIndex}）を成し遂げた上で、幕末の先人のように伝統を守りながら律令を新たな形に進めたのだ。さすがは昌平坂の俊英よ！ 諸卿、異存はないな！？ 『新律令二・一（五穀準備拡張規定）』──これより可決と致す！！」`
        : `加賀守：「……天晴れなり、権主計頭殿！ 昌平坂の経世済民の理と、民を一人も飢えさせなんだ一年間の徳の前に、我が加賀千万石も兜を脱ごう。諸卿、異存はないな！？ 『新律令二・一（五穀準備拡張規定）』──これより可決と致す！！」`
      : `加賀守：「……一年間、民を守り抜いた貴殿の労は多としよう。されど賛成は${vote.totalSupport}%（基準${passLine}%未満）、本朝の根幹たるおこめ券の裏付けを改めるには今一歩の納得が足りぬ。本年は現行米本位制を維持するものとす！」`;

    openModal(
      `
      ${headerHtml}
      <div class="kaga-speech-box" style="border-left-color:${vote.willPass ? 'var(--green-safe)' : 'var(--vermilion)'};">
        <strong>💮 【二院合同採決・最終裁定：${vote.willPass ? `賛成 ${vote.totalSupport}% ── 可決成立！！` : `賛成 ${vote.totalSupport}% ── 現行制度維持`}】</strong>\n${esc(finalSpeech)}
      </div>
      <div class="modal-actions">
        <button id="btnFinishDebate" class="primary-btn" type="button">
          ${st.bypassCount > 0 ? '⚖️ 続けて司法審議会・事後査問（電子血判集計）へ臨む ▶' : '📜 太政官官報と年間総決算を開く ▶'}
        </button>
      </div>
    `,
      'large-debate',
      false
    );

    document.getElementById('btnFinishDebate').addEventListener('click', () => {
      if (window.Honcho.Audio) window.Honcho.Audio.playStamp();
      const next = window.Honcho.State.advanceAfterDebate();
      closeModal();
      window.Honcho.UI.renderAll();
      if (next && next.impeachment) {
        showImpeachmentModal();
      } else {
        showEndingModal();
      }
    });
  }

  // 7. ⚖️ 第12月クライマックス②（独断実行時専用）：『司法審議会・事後査問 ── 紀伊顧問駆け込み＆電子血判集計』カットイン
  function showImpeachmentModal() {
    const st = window.Honcho.State.get();
    if (!st || st.impeachmentStep <= 0) return;

    const seal = window.Honcho.Sim.calcBloodSealPreview(st, 0);
    const maxGauge = Math.max(120, seal.required + 30, seal.earned + 15);
    const fillPct = Math.min(100, Math.round((seal.earned / maxGauge) * 100));
    const reqPct = Math.min(96, Math.round((seal.required / maxGauge) * 100));
    const survived = seal.earned >= seal.required;

    openModal(
      `
      <div class="ev-speaker" style="color:var(--vermilion);">⚖️ 皇紀二六八七年長月・司法審議会 特別査問法廷</div>
      <h3>十七条憲法第七条・第十七条違反（稟議バイパス ${st.bypassCount}回）事後査問</h3>
      <div class="debate-duel-stage">
        <div class="duelist">
          ${svg('kii', 62)}
          <div>
            <div class="duelist-name">紀伊顧問</div>
            <div class="duelist-sub">電子目安箱・司法審議会最高顧問</div>
          </div>
        </div>
        <div class="duel-vs">血判開票</div>
        <div class="duelist duelist-right">
          ${svg('protagonist', 62)}
          <div>
            <div class="duelist-name">権主計頭（姉上）</div>
            <div class="duelist-sub">五位通貴・法定求刑：死罪</div>
          </div>
        </div>
      </div>

      <div class="kaga-speech-box" style="border-left-color:${survived ? 'var(--green-safe)' : 'var(--vermilion)'};">
        ${
          survived
            ? `<strong>🚲 紀伊顧問（自転車を乗り捨て議場へ駆け込む）：</strong>\n「お待ちくだされ諸卿！！ 権主計頭殿の独断に対する減刑嘆願の指紋認証『電子血判』が、北方の防人・里長から江戸の町人まで全国より殺到し、目安箱の電算機がパンクいたしましたぞ！！${
                seal.kagaCoSignBonus > 0 ? '\nさらに先の大評定に感銘を受けた加賀守殿ら冠位貴族院の重鎮連署（+18万筆）も加わっております！！' : ''
              }」`
            : `<strong>🚲 紀伊顧問（沈痛な面持ちで帳票を差し出す）：</strong>\n「……権主計頭殿の救民の志に感謝する電子血判は${seal.earned}万筆届いておりますが、${st.bypassCount}度にわたる律令違反の減刑基準（${seal.required}万筆）にはわずかに届きませなんだ……」`
        }
      </div>

      <div class="debate-gauge-wrap">
        <div style="display:flex;justify-content:space-between;">
          <span>全国より集まった電子血判：<strong>${seal.earned}万筆</strong>（徳と救民:${seal.baseFromVirtue}万${seal.debateEffect ? `＋論戦:${seal.debateEffect > 0 ? '+' : ''}${seal.debateEffect}万` : ''}${seal.kagaCoSignBonus ? `＋重鎮連署:+${seal.kagaCoSignBonus}万` : ''}）</span>
          <span style="color:var(--vermilion);font-weight:700;">減刑基準：${seal.required}万筆</span>
        </div>
        <div class="debate-gauge-bar">
          <div class="debate-gauge-fill" style="width:${fillPct}%;background:${survived ? '#256844' : '#b52f24'};"></div>
          <div class="debate-pass-mark" style="left:${reqPct}%;" title="減刑基準ライン"></div>
        </div>
      </div>

      <div class="modal-actions">
        <button id="btnFinishImpeach" class="primary-btn" type="button">
          ${survived ? '🙏 減刑の沙汰（四国八十八か所お遍路）を拝受する ▶' : '📜 審判結果を受け入れる ▶'}
        </button>
      </div>
    `,
      'large-debate',
      false
    );

    document.getElementById('btnFinishImpeach').addEventListener('click', () => {
      if (window.Honcho.Audio) window.Honcho.Audio.playStamp();
      window.Honcho.State.completeImpeachment();
      closeModal();
      window.Honcho.UI.renderAll();
      showEndingModal();
    });
  }

  // 8. 終局AARモーダル（Canvas推移グラフ＆SS/S/A/B固有茶の間エピローグ搭載）
  function showEndingModal() {
    const st = window.Honcho.State.get();
    if (!st || !st.gameOver) return;
    const go = st.gameOver;
    const isClear = go.rank === 'SS' || go.rank === 'S' || go.rank === 'A' || go.rank === 'B';
    const ot = go.effectiveOvertime || window.Honcho.Sim.calcEffectiveOvertime(st);

    const baseSurface = isClear
      ? `【太政官・主計寮＆玄蕃寮 皇紀二六八七年十月 豊作感謝官報】\n謹啓 国際連合人権理事会殿。本朝におきましては本年も十七条憲法の徳治と諸国公民の和により、路上に飢えたる民は一人も発生せず、総石高指数「${st.cropIndex}」・堂島景況「${st.market}」をもって盤石の秋を迎えたり。${go.patchVote && go.patchVote.willPass ? '併せて『新律令二・一（五穀準備拡張規定）』を制定し、おこめ券の信認は万世に揺るぎなし。' : '瑞穂の米本位制は本年も一点の曇りなく稼働中なり。'}`
      : `【太政官・臨時官報】\n穀倉非常対策室における調整不調により政務刷新を行うものなり。関係通貴には謹慎・査問を命ず。`;
    const surfaceText =
      go.rank === 'B'
        ? `${baseSurface}\n（※なお権主計頭は職務完遂ののち、私的願掛けのため四国八十八か所巡礼へ出立せり）`
        : baseSurface;

    const marriageJoke =
      go.rank === 'SS'
        ? '0件（勲三等叙勲により見合い相手が門前で平伏し陳情会化・婚活難度は成層圏へ）'
        : go.rank === 'S'
          ? '0件（大型タイピンに加え勲四等まで帯びたため見合い席が厳粛な典礼会場と化し全敗）'
          : go.rank === 'B'
            ? '申込み殺到！（一命を懸けた高徳が天下に知れ渡り、国学専攻の学士や旗本諸家より「冠位の格違いは百も承知の上でぜひ縁談を！」と文箱が山積みに）'
            : '0件（大型タイピンの威圧感により全敗継続中）';

    let epilogueHtml = '';
    if (go.rank === 'SS') {
      epilogueHtml = `
        <div class="epilogue-tea">
          <div class="tea-line-avatar" style="margin-bottom:0;">
            ${svg('jiro', 42)}
            <div>
              <strong>🌟 翌年十月・『勲三等』の桐箱が飾られた武州本家の茶の間にて</strong><br>
              神棚の下に飾られた勲三等の桐箱を囲んで本家一同が大祝いするなか、姉上は大型タイピンを外して深いため息をついた。<br>
              「……先日の見合い相手など、勲章を知った瞬間に門前から平伏して来年度の予算陳情書を差し出してきたのよ……」「あはは！ 叔母……あっ、姉上、でも今年の大豊作の新米と五穀飯は一段と甘くて最高ですよ！」──甥・次郎の屈託ない声に、姉上もようやく肩の力を抜いて吹き出した。
            </div>
          </div>
        </div>`;
    } else if (go.rank === 'S') {
      epilogueHtml = `
        <div class="epilogue-tea">
          <div class="tea-line-avatar" style="margin-bottom:0;">
            ${svg('mito', 42)}
            <div>
              <strong>🦯 水戸のご隠居より祝いの書状（＆ 武州本家の茶の間にて）</strong><br>
              『カッカッカ、勲四等めでたいぞ権主計頭！ 不作に強い国造り──これもまた律令が求める三宝（皇統・律令・稲穂）を尊ぶまつりごとよ。……うむ、わしの「風土記編纂の旅」も大いに役に立ちましたな！』<br>
              炊きたての新米と五穀飯を囲む茶の間で、「叔母……あっ、姉上、ご隠居さまから分厚い見合い釣書の束まで同封されてますよ！」と目を丸くする甥・次郎を前に、姉上は大型タイピンを外して苦笑いしながら湯呑みを傾けた。
            </div>
          </div>
        </div>`;
    } else if (go.rank === 'B') {
      epilogueHtml = `
        <div class="epilogue-tea">
          <div class="tea-line-avatar" style="margin-bottom:0;">
            ${svg('jiro', 42)}
            <div>
              <strong>🍚 翌春・四国お遍路を終えた武州本家の茶の間にて</strong><br>
              八十八か所の巡礼を終えて少し日に焼けた姉上が、主計頭からの「復職辞令」を懐に本家の敷居を跨ぐと、兄嫁たちが山積みの文箱を抱えて出迎えた。<br>
              「お帰りなさい！ あなたがお遍路に出ている間に大変よ！ 一命を懸けて民を救った高徳が知れ渡って、昌平坂の国学学士さんや旗本のお屋敷から『冠位の格違いは承知の上でぜひ縁談を』って申し込みが殺到してるわよ！」<br>
              「なっ、なんですって……！？」と真っ赤になってお茶にむせる姉上の傍らで、甥の次郎が公私ともに晴れ晴れとした笑顔で「姉上、お帰りなさいませ！ 姉上の徳高さを見てくれている人は、ちゃんといましたね！」と祝いの声を上げ、春の茶の間が温かく沸き返った。
            </div>
          </div>
        </div>`;
    } else if (isClear) {
      epilogueHtml = `
        <div class="epilogue-tea">
          <div class="tea-line-avatar" style="margin-bottom:0;">
            ${svg('jiro', 42)}
            <div>
              <strong>🍚 翌年十月・武州本家の茶の間にて</strong><br>
              炊きたての新米（と彩りの五穀）から真っ白な湯気が立ち上る。稚内の妹一家からも「今年も無事越冬できそう」と便りが届いた。<br>
              「叔母……あっ、姉上！ 今年の新米は一段と甘くて旨いですね！」と笑う甥・次郎の茶碗を見つめながら、姉上は大型タイピンを外し、ようやく肩の力を抜いて微笑んだ。
            </div>
          </div>
        </div>`;
    }

    const pv = go.patchVote;
    const voteBreakdown = pv
      ? `${pv.totalSupport}%（現実派${pv.baseRealist}%＋高徳${pv.virtueConvince}%＋論戦${pv.debateBonus >= 0 ? `+${pv.debateBonus}` : pv.debateBonus}%${pv.lowCropPenalty < 0 ? '−凶作15%' : ''} ／ 可決60%）`
      : '--%（可決60%）';
    const shareMarriage = go.rank === 'B' ? '縁談:申込殺到!' : '縁談成立:0件';
    const shareOvertime = ot.medsPenalty > 0 ? `${st.overtimeCount}回(実効${ot.total}回)` : `${st.overtimeCount}回`;
    const pubUrl = (window.Honcho.Config && window.Honcho.Config.PUBLIC_URL) || '';
    const shareText = `『本朝米騒動 ── 太政官・主計寮非常大福帳』\n結果：${go.title}\n【表の官報】飢餓ゼロ・最終作況${st.cropIndex}・堂島景況${st.market}\n【裏の大福帳】太政官の徳:${st.virtue}／二院賛成率:${pv ? pv.totalSupport : '--'}%／稟議バイパス:${st.bypassCount}回${st.bypassCount > 0 ? `(電子血判${go.bloodSeals.earned}万筆)` : ''}／居残り:${shareOvertime}／胃薬:${st.stomachMeds}箱／${shareMarriage}\n#本朝米騒動${pubUrl ? `\n${pubUrl}` : ''}`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;

    openModal(
      `
      <div class="speaker-header">
        ${svg('protagonist', 52)}
        <div>
          <div class="ev-speaker">${esc(go.badge)}（難易度：${st.difficulty === 'hard' ? '高難度' : '通常'}）</div>
          <h3 style="margin:0;border:none;padding:0;">${esc(go.title)}</h3>
        </div>
      </div>
      <p class="ev-body">${esc(go.summary)}</p>

      <div class="chart-wrap">
        <canvas id="aarTrendCanvas" aria-label="年間推移グラフ"></canvas>
      </div>

      <div class="aar-dual">
        <div class="aar-surface">
          <strong>📜 【表】太政官・公式発表官報</strong>
          <p style="white-space:pre-line;margin:6px 0 0;">${esc(surfaceText)}</p>
        </div>
        <div class="aar-back">
          <strong>📓 【裏】権主計頭・極秘非常大福帳</strong>
          <ul>
            <li>最終作況指数：<strong>${st.cropIndex}（${esc(window.Honcho.Config.getCropGradeLabel(st.cropIndex))}）</strong>（流通米残：${st.rice}万石）</li>
            <li>堂島最終景況：<strong>${st.market}</strong>（適正60〜98）</li>
            <li>五穀準備評価：<strong>${st.fiveGrainEq}万石相当</strong></li>
            <li>二院大評定賛成率：<strong>${esc(voteBreakdown)}</strong></li>
            <li>太政官の「徳」：<strong>${st.virtue}</strong></li>
            <li>死罪覚悟の独断：<strong>${st.bypassCount}回</strong>${st.bypassCount > 0 ? `（電子血判 ${go.bloodSeals.earned}万筆）` : ''}</li>
            <li>名札裏返し忘れ（居残り）：<strong>${st.overtimeCount}回</strong>（実効労務：<strong>${ot.total}回</strong> ／ 叙勲基準3回以下）</li>
            <li>姉上の胃薬消費量：<strong>${st.stomachMeds}箱</strong>${ot.medsPenalty > 0 ? `（超過換算：居残り+${ot.medsPenalty}回分）` : '（通常範囲・換算+0回）'}</li>
            <li>今季の縁談成立数：<strong>${esc(marriageJoke)}</strong></li>
          </ul>
        </div>
      </div>

      ${epilogueHtml}

      <div class="modal-actions">
        <a href="${shareUrl}" target="_blank" rel="noopener noreferrer" class="primary-btn" style="text-decoration:none;">𝕏 官報と裏帳簿をシェア</a>
        <button id="btnCopyAar" class="secondary-btn" type="button">📋 戦績コピー</button>
        <button id="btnOpenArchiveFromEnd" class="secondary-btn" type="button">📚 特典史料/図鑑を開く</button>
        <button id="btnRestartFromEnd" class="secondary-btn" type="button">🔄 新規執務へ</button>
      </div>
    `,
      'large-debate',
      false
    );

    if (window.Honcho.Render) {
      window.Honcho.Render.drawTrendChart(document.getElementById('aarTrendCanvas'), st);
    }

    document.getElementById('btnCopyAar').addEventListener('click', () => {
      window.Honcho.Utils.copyText(shareText)
        .then(() => window.Honcho.UI.showToast('戦績をクリップボードへ複写しました。'))
        .catch(() => window.Honcho.UI.showToast('複写に失敗しました。'));
    });
    document.getElementById('btnOpenArchiveFromEnd').addEventListener('click', () => showArchiveModal());
    document.getElementById('btnRestartFromEnd').addEventListener('click', () => showLobbyModal(false));
  }

  // 9. 完走特典史料室 ＆ エンディング図鑑モーダル（Esc閉じ可）
  function showArchiveModal() {
    openModal(
      `
      <h3>📚 主計寮・完走特典史料室 ＆ 結末図鑑</h3>
      <div id="archiveContainer">史料を読み込み中……</div>
      <div class="modal-actions">
        <button id="btnCloseArchive" class="primary-btn" type="button">閉じる (Esc)</button>
      </div>
    `,
      'large-debate',
      true
    );
    document.getElementById('btnCloseArchive').addEventListener('click', () => {
      closeModal();
      checkAutoModals();
    });

    const cb = (window.Honcho.Config && window.Honcho.Config.CACHE_BUST) || '1';
    window.Honcho.Utils.loadScriptOnce(`js/archive.js?v=${cb}`)
      .then(() => {
        const c = document.getElementById('archiveContainer');
        if (c && window.Honcho.Archive) window.Honcho.Archive.renderInto(c);
      })
      .catch(() => {
        const c = document.getElementById('archiveContainer');
        if (c) c.textContent = '史料の読み込みに失敗しました。';
      });
  }

  function checkAutoModals() {
    const st = window.Honcho.State.get();
    if (!st) {
      showLobbyModal(false);
      return;
    }
    if (st.gameOver) {
      showEndingModal();
      return;
    }
    if (st.impeachmentStep > 0) {
      showImpeachmentModal();
      return;
    }
    if (st.finalDebateStep > 0) {
      showFinalDebateModal();
      return;
    }
    if (st.pendingTeaRoomTurn) {
      showTeaRoomModal(st.pendingTeaRoomTurn);
      return;
    }
    if (st.pendingHardWarning) {
      showHardWarningModal();
      return;
    }
    if (st.pendingEventKey) {
      showMonthlyEventModal();
    }
  }

  return {
    closeModal,
    handleKeyDown,
    showLobbyModal,
    showHardWarningModal,
    showMonthlyEventModal,
    showTeaRoomModal,
    showBypassConfirmModal,
    showFinalDebateModal,
    showImpeachmentModal,
    showEndingModal,
    showArchiveModal,
    checkAutoModals
  };
})();
