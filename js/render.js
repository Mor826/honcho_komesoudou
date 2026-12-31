// 『本朝米騒動 ── 太政官・主計寮非常大福帳』HiDPI Canvas 12ヶ月推移グラフ描画（流通米・堂島適正帯・予想作況）
window.Honcho = window.Honcho || {};

window.Honcho.Render = (function () {
  function drawTrendChart(canvas, state) {
    if (!canvas || !state) return;
    const Utils = window.Honcho.Utils;
    const Config = window.Honcho.Config;
    const W = Math.max(300, Math.min(540, canvas.parentElement ? canvas.parentElement.clientWidth - 4 : 360));
    const H = 168;
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    const ctx = Utils.setupHiDPICanvas(canvas, W, H);
    if (!ctx) return;

    const diff = Config.DIFFICULTIES[state.difficulty] || Config.DIFFICULTIES.normal;
    const points = [
      { label: '発足', rice: diff.initRice, market: diff.initMarket, cropIndex: diff.initCropIndex },
      ...(state.history || [])
    ];

    const padL = 32;
    const padR = 14;
    const padT = 22;
    const padB = 24;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxY = 140;

    const xOf = (idx) => padL + (idx / Config.MAX_TURNS) * plotW;
    const yOf = (val) => padT + plotH - (Utils.clamp(val, 0, maxY) / maxY) * plotH;

    // 背景
    ctx.fillStyle = '#fdfaf2';
    ctx.fillRect(0, 0, W, H);

    // 堂島景況の適正スイートスポット帯（60〜98）を薄緑、100超え過熱域を薄赤で塗り分け
    const y100 = yOf(100);
    const y60 = yOf(60);
    ctx.fillStyle = 'rgba(181, 47, 36, 0.08)';
    ctx.fillRect(padL, padT, plotW, y100 - padT);
    ctx.fillStyle = 'rgba(37, 104, 68, 0.08)';
    ctx.fillRect(padL, y100, plotW, y60 - y100);

    // 100過熱赤破線
    ctx.save();
    ctx.strokeStyle = 'rgba(181, 47, 36, 0.55)';
    ctx.setLineDash([4, 3]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padL, y100);
    ctx.lineTo(padL + plotW, y100);
    ctx.stroke();
    ctx.restore();

    // グリッド線＆Y軸目盛
    ctx.strokeStyle = '#e0d6c0';
    ctx.lineWidth = 1;
    ctx.fillStyle = '#6e685c';
    ctx.font = '10px "BIZ UDPGothic", sans-serif';
    ctx.textAlign = 'right';
    [0, 60, 100, 135].forEach((v) => {
      const y = yOf(v);
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(padL + plotW, y);
      ctx.stroke();
      ctx.fillText(String(v), padL - 4, y + 3);
    });

    // X軸ラベル（発足・3・6・9・12月目）
    ctx.textAlign = 'center';
    const xTicks = [
      { idx: 0, text: '十月' },
      { idx: 3, text: '師走' },
      { idx: 6, text: '弥生' },
      { idx: 9, text: '水無月' },
      { idx: 12, text: '長月' }
    ];
    xTicks.forEach((t) => {
      ctx.fillText(t.text, xOf(t.idx), H - 7);
    });

    // 折れ線描画ヘルパ
    function drawSeries(key, color, width) {
      if (points.length < 1) return;
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath();
      points.forEach((p, i) => {
        const x = xOf(i);
        const y = yOf(p[key]);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();

      points.forEach((p, i) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(xOf(i), yOf(p[key]), 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    drawSeries('rice', '#256844', 2);      // 流通米（緑）
    drawSeries('market', '#b52f24', 2);    // 堂島景況（朱赤）
    drawSeries('cropIndex', '#1b2d42', 1.8); // 予想作況（濃紺）

    // 上部凡例（狭幅モバイルでも右端が切れないよう自動調整）
    const compact = W < 345;
    ctx.textAlign = 'left';
    ctx.font = 'bold 10px "BIZ UDPGothic", sans-serif';
    ctx.fillStyle = '#256844';
    ctx.fillText(compact ? '●米(万石)' : '●流通米(万石)', padL, 13);
    ctx.fillStyle = '#b52f24';
    ctx.fillText(compact ? '●堂島(100超=過熱)' : '●堂島景況(100超=過熱)', padL + (compact ? 64 : 84), 13);
    ctx.fillStyle = '#1b2d42';
    ctx.fillText('●予想作況', padL + (compact ? 176 : 212), 13);
  }

  return { drawTrendChart };
})();
