// 『本朝米騒動 ── 太政官・主計寮非常大福帳』エントリポイント・用語タップ解説・イベント束ね（v0.6.0）
window.Honcho = window.Honcho || {};

(function () {
  let termHideTimer = null;

  function initEvents() {
    document.querySelectorAll('.bnav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Honcho.UI.switchTab(btn.getAttribute('data-target'));
      });
    });

    document.getElementById('btnAudio').addEventListener('click', () => {
      const on = window.Honcho.Audio.toggleSound();
      window.Honcho.UI.renderAll();
      window.Honcho.UI.showToast(on ? '効果音を有効にしました。' : '消音にしました。');
    });

    document.getElementById('btnBgm').addEventListener('click', () => {
      const on = window.Honcho.Audio.toggleBgm();
      window.Honcho.UI.renderAll();
      window.Honcho.UI.showToast(on ? '政務BGMを再生します。' : '政務BGMを停止しました。');
    });

    document.getElementById('btnArchive').addEventListener('click', () => {
      window.Honcho.Modals.showArchiveModal();
    });

    document.getElementById('btnLobby').addEventListener('click', () => {
      window.Honcho.Modals.showLobbyModal(Boolean(window.Honcho.State.get()));
    });

    document.getElementById('btnOvertime').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      const res = window.Honcho.Sim.executeOvertime(st);
      if (res.ok) {
        if (window.Honcho.Audio) window.Honcho.Audio.playWoodenTag();
        window.Honcho.Storage.save(st);
        window.Honcho.UI.renderAll();
      }
      window.Honcho.UI.showToast(res.msg);
    });

    document.getElementById('btnBypass').addEventListener('click', () => {
      window.Honcho.Modals.showBypassConfirmModal();
    });

    document.getElementById('btnEndMonth').addEventListener('click', () => {
      window.Honcho.UI.hideTermPopover();
      const res = window.Honcho.State.endMonth();
      if (!res) return;
      if (res.blocked) {
        window.Honcho.Modals.checkAutoModals();
        return;
      }
      window.Honcho.UI.renderAll();
      window.Honcho.Modals.checkAutoModals();
    });

    // インライン世界観用語（.term-tip）のタップ＆ホバー解説ポップオーバー制御
    const triggerTerm = (el) => {
      const idx = Number(el.getAttribute('data-term-idx'));
      if (!Number.isNaN(idx)) {
        if (termHideTimer) clearTimeout(termHideTimer);
        window.Honcho.UI.showTermPopover(idx);
        termHideTimer = setTimeout(() => window.Honcho.UI.hideTermPopover(), 6500);
      }
    };

    document.addEventListener('click', (e) => {
      const tip = e.target.closest && e.target.closest('.term-tip');
      if (tip) {
        e.stopPropagation();
        triggerTerm(tip);
        return;
      }
      const pop = e.target.closest && e.target.closest('#termPopover');
      if (!pop) window.Honcho.UI.hideTermPopover();
    });

    document.addEventListener('mouseover', (e) => {
      const tip = e.target.closest && e.target.closest('.term-tip');
      if (tip) triggerTerm(tip);
    });

    document.addEventListener('focusin', (e) => {
      const tip = e.target.closest && e.target.closest('.term-tip');
      if (tip) triggerTerm(tip);
    });

    // Escapeキー ＆ デバッグバー
    const debugBar = document.getElementById('debugBar');
    if (window.location.search.includes('debug=1')) {
      debugBar.classList.remove('hidden');
    }
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.Honcho.UI.hideTermPopover();
      if (window.Honcho.Modals && window.Honcho.Modals.handleKeyDown) {
        window.Honcho.Modals.handleKeyDown(e);
      }
      if (e.ctrlKey && e.shiftKey && (e.key === 'D' || e.key === 'd')) {
        e.preventDefault();
        debugBar.classList.toggle('hidden');
      }
    });

    window.addEventListener('resize', () => {
      const st = window.Honcho.State.get();
      if (st && window.Honcho.Render) {
        window.Honcho.Render.drawTrendChart(document.getElementById('trendCanvas'), st);
        const aarC = document.getElementById('aarTrendCanvas');
        if (aarC) window.Honcho.Render.drawTrendChart(aarC, st);
      }
    });

    document.getElementById('dbgFog').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      st.debugRevealFog = !st.debugRevealFog;
      window.Honcho.UI.renderAll();
    });
    document.getElementById('dbgRice').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      st.rice += 20;
      window.Honcho.UI.renderAll();
    });
    document.getElementById('dbgVirtue').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      st.virtue = Math.min(120, st.virtue + 15);
      window.Honcho.UI.renderAll();
    });
    document.getElementById('dbgOverheat').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      st.market = 106;
      window.Honcho.UI.renderAll();
      window.Honcho.UI.showToast('検証：堂島景況を106（過熱）に設定しました。');
    });
    document.getElementById('dbgReroll').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (!st) return;
      window.Honcho.Sim.drawActionTray(st, true);
      window.Honcho.UI.renderAll();
    });
    document.getElementById('dbgExport').addEventListener('click', () => {
      const st = window.Honcho.State.get();
      if (st) window.Honcho.Storage.exportJSON(st);
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    initEvents();
    const saved = window.Honcho.State.loadSavedGame();
    if (saved) {
      window.Honcho.UI.renderAll();
      window.Honcho.Modals.checkAutoModals();
    } else {
      window.Honcho.Modals.showLobbyModal(false);
    }
  });
})();
