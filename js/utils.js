// G2 個人スタジオ共通ミニ基盤（XSS防御・HiDPI Canvas・動的ロード・用語ハイライト装飾）
window.Honcho = window.Honcho || {};

window.Honcho.Utils = {
  _loadedScripts: new Set(),

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  // エスケープしたテキスト内の世界観用語（各ブロック初出1回）をタップ/ホバー解説可能なspanで包む
  decorateTerms(rawText) {
    const escaped = this.escapeHtml(rawText);
    const terms = window.Honcho.Data && window.Honcho.Data.TERMS;
    if (!terms || !terms.length) return escaped;

    // プレースホルダ置換でタグ内部への二重マッチを完全に防ぐ
    let work = escaped;
    const replacements = [];
    terms.forEach((item, idx) => {
      const kw = this.escapeHtml(item.key);
      const pos = work.indexOf(kw);
      if (pos !== -1) {
        const token = `__TERM_${idx}__`;
        work = work.slice(0, pos) + token + work.slice(pos + kw.length);
        replacements.push({
          token,
          html: `<span class="term-tip" tabindex="0" data-term-idx="${idx}">${kw}</span>`
        });
      }
    });

    replacements.forEach((r) => {
      work = work.replace(r.token, r.html);
    });
    return work;
  },

  setupHiDPICanvas(canvas, logicalW, logicalH) {
    if (!canvas) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.floor(logicalW * dpr);
    const targetH = Math.floor(logicalH * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  },

  loadScriptOnce(src) {
    if (this._loadedScripts.has(src)) return Promise.resolve();
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = () => {
        this._loadedScripts.add(src);
        resolve();
      };
      s.onerror = () => reject(new Error(`スクリプト読み込み失敗: ${src}`));
      document.head.appendChild(s);
    });
  },

  clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  },

  copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => this._fallbackCopy(text));
    }
    return this._fallbackCopy(text);
  },

  _fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error('複写失敗'));
      } catch (e) {
        reject(e);
      }
    });
  }
};
