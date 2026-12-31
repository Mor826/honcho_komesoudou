// G2共通セーブ基盤（schemaVersion: 4・稟議トレイ対応・結末図鑑・mor826_multiverse_v1連動）
window.Honcho = window.Honcho || {};

window.Honcho.Storage = {
  KEY: 'honcho_rice_save_v4',
  META_KEY: 'honcho_rice_meta_v2',
  MULTIVERSE_KEY: 'mor826_multiverse_v1',
  SCHEMA_VERSION: 4,

  validateSave(obj) {
    if (!obj || typeof obj !== 'object') return false;
    if (obj.schemaVersion !== this.SCHEMA_VERSION) return false;
    if (typeof obj.turn !== 'number' || typeof obj.rice !== 'number') return false;
    if (!Array.isArray(obj.regions) || !Array.isArray(obj.actionTray) || !obj.factions || !obj.edicts) return false;
    return true;
  },

  save(state) {
    try {
      const payload = Object.assign({ schemaVersion: this.SCHEMA_VERSION }, state);
      localStorage.setItem(this.KEY, JSON.stringify(payload));
    } catch (e) {
      console.warn('オートセーブ失敗:', e);
    }
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return this.validateSave(parsed) ? parsed : null;
    } catch (_e) {
      return null;
    }
  },

  clear() {
    try {
      localStorage.removeItem(this.KEY);
    } catch (_e) {}
  },

  exportJSON(state) {
    const payload = Object.assign({ schemaVersion: this.SCHEMA_VERSION }, state);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `honcho-rice-t${state.turn}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  importJSON(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!this.validateSave(parsed)) {
      throw new Error('大福帳セーブデータの形式または版数が一致しません。');
    }
    this.save(parsed);
    return parsed;
  },

  loadMeta() {
    const def = {
      played: 0,
      cleared: 0,
      rankSS: 0,
      rankS: 0,
      rankA: 0,
      rankB: 0,
      hardCleared: 0,
      bestVirtue: 0,
      bestCropIndex: 74,
      maxBloodSeals: 0,
      unlockedEndings: {}
    };
    try {
      const raw = localStorage.getItem(this.META_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return Object.assign(def, parsed, {
        unlockedEndings: Object.assign({}, parsed.unlockedEndings || {})
      });
    } catch (_e) {
      return def;
    }
  },

  recordEnding(endingRank, state) {
    const meta = this.loadMeta();
    meta.played += 1;
    if (endingRank) {
      meta.unlockedEndings[endingRank] = (meta.unlockedEndings[endingRank] || 0) + 1;
    }
    const isClear = endingRank === 'SS' || endingRank === 'S' || endingRank === 'A' || endingRank === 'B';
    if (isClear) {
      meta.cleared += 1;
      if (endingRank === 'SS') meta.rankSS = (meta.rankSS || 0) + 1;
      if (endingRank === 'S') meta.rankS += 1;
      if (endingRank === 'A') meta.rankA += 1;
      if (endingRank === 'B') meta.rankB += 1;
      if (state.difficulty === 'hard') meta.hardCleared += 1;
      if (state.virtue > meta.bestVirtue) meta.bestVirtue = Math.round(state.virtue);
      if (state.cropIndex > meta.bestCropIndex) meta.bestCropIndex = Math.round(state.cropIndex);
    }
    if (state.bloodSealsEarned && state.bloodSealsEarned > meta.maxBloodSeals) {
      meta.maxBloodSeals = state.bloodSealsEarned;
    }
    try {
      localStorage.setItem(this.META_KEY, JSON.stringify(meta));
    } catch (_e) {}

    if (isClear) {
      this.syncMultiverse(meta);
    }
    return meta;
  },

  syncMultiverse(meta) {
    try {
      const raw = localStorage.getItem(this.MULTIVERSE_KEY);
      const mv = raw ? JSON.parse(raw) : {};
      const prev = mv.honchoRice || {};
      mv.honchoRice = {
        cleared: Boolean(prev.cleared || meta.cleared > 0),
        rankS: Boolean(prev.rankS || meta.rankSS > 0 || meta.rankS > 0),
        hardCleared: Boolean(prev.hardCleared || meta.hardCleared > 0),
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(this.MULTIVERSE_KEY, JSON.stringify(mv));
    } catch (_e) {}
  },

  getMultiverseStatus() {
    try {
      const raw = localStorage.getItem(this.MULTIVERSE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_e) {
      return {};
    }
  }
};
