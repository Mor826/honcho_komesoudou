// 『本朝米騒動 ── 太政官・主計寮非常大福帳』SVGキャラクターポートレート（冠位ネクタイ・大型タイピン・家族対応）
window.Honcho = window.Honcho || {};

window.Honcho.Portraits = (function () {
  const SPECS = {
    // 主人公：権主計頭（姉上）── 五位通貴の濃紅紫系背景・濃紺スーツ・大型金タイピン・凛としたまとめ髪
    protagonist: { bg: '#4a203b', coat: '#182638', tie: '#9e2a2b', hair: '#1e1b24', style: 'bun', acc: 'large_tiepin', brow: 'sharp' },
    // 太政官・各寮・諸藩
    kazue:  { bg: '#2c3e50', coat: '#1e293b', tie: '#b45309', hair: '#475569', style: 'neat',  acc: 'tiepin',     brow: 'warm' },
    honzo:  { bg: '#1e4631', coat: '#243b30', tie: '#16a34a', hair: '#29201b', style: 'bob',   acc: 'glasses',    brow: 'warm' },
    tenmon: { bg: '#1a2744', coat: '#172033', tie: '#3b82f6', hair: '#1e2430', style: 'wavy',  acc: 'eboshi',     brow: 'normal' },
    genba:  { bg: '#3b1d54', coat: '#1e1b38', tie: '#a855f7', hair: '#1c1926', style: 'neat',  acc: 'tiepin',     brow: 'normal' },
    kaga:   { bg: '#5c3d0c', coat: '#261e14', tie: '#d97706', hair: '#33302c', style: 'tono',  acc: 'mustache',   brow: 'stern' },
    hizen:  { bg: '#334155', coat: '#1f2937', tie: '#ea580c', hair: '#1c1917', style: 'spiky', acc: 'goggles',    brow: 'sharp' },
    owari:  { bg: '#6b2d14', coat: '#2b211e', tie: '#f59e0b', hair: '#2c1f18', style: 'wavy',  acc: 'flashy_tie', brow: 'warm' },
    kii:    { bg: '#234e52', coat: '#28363d', tie: '#0d9488', hair: '#262626', style: 'short', acc: 'glasses',    brow: 'normal' },
    dazai:  { bg: '#0c4a6e', coat: '#0f172a', tie: '#0284c7', hair: '#1e293b', style: 'short', acc: 'band',       brow: 'normal' },
    mito:   { bg: '#4c1d95', coat: '#312e81', tie: '#eab308', hair: '#d1d5db', style: 'tono',  acc: 'mustache',   brow: 'warm' },
    // 武州本家の茶の間ファミリー（甥の次郎は『選抜兵棋演習』と同配色）
    jiro:   { bg: '#5c1f1f', coat: '#1e293b', tie: '#b83227', hair: '#1e2028', style: 'short', acc: 'band',       brow: 'normal' },
    younger_uncle: { bg: '#3f4f28', coat: '#333d29', tie: '#65a30d', hair: '#26221e', style: 'spiky', acc: 'hachimaki', brow: 'warm' },
    family_lady:   { bg: '#6e3b3b', coat: '#4a2c2a', tie: '#e11d48', hair: '#291d1d', style: 'bun',   acc: 'kanzashi',  brow: 'warm' },
    elder_uncle:   { bg: '#374151', coat: '#1f2937', tie: '#64748b', hair: '#6b7280', style: 'short', acc: 'mustache',  brow: 'stern' }
  };

  function getSvg(charId, size = 40) {
    const s = SPECS[charId] || SPECS.protagonist;

    const hairBack =
      s.style === 'bun'
        ? `<circle cx="30" cy="9.5" r="5.5" fill="${s.hair}" /><path d="M16 21 Q15 35 19 37 L41 37 Q45 35 44 21 Z" fill="${s.hair}" />`
        : s.style === 'bob'
          ? `<path d="M14 22 Q14 38 18 39 L42 39 Q46 38 46 22 Z" fill="${s.hair}" />`
          : s.style === 'tono'
            ? `<ellipse cx="30" cy="11" rx="5" ry="3.5" fill="${s.hair}" />`
            : '';

    const hairFront =
      s.style === 'spiky'
        ? `<path d="M16 23 L19 12 L25 16 L30 10 L36 16 L42 13 L44 23 Q30 17 16 23 Z" fill="${s.hair}" />`
        : s.style === 'wavy'
          ? `<path d="M15 24 Q17 10 30 11 Q43 10 45 24 Q37 18 30 20 Q23 18 15 24 Z" fill="${s.hair}" />`
          : s.style === 'tono'
            ? `<path d="M16 23 Q17 12 30 12 Q43 12 44 23 Q38 16 30 16 Q22 16 16 23 Z" fill="${s.hair}" />`
            : `<path d="M16 24 Q17 11 30 11 Q43 11 44 24 Q36 18 30 19 Q24 18 16 24 Z" fill="${s.hair}" />`;

    const brows =
      s.brow === 'stern'
        ? `<line x1="21" y1="23" x2="27" y2="24.8" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/><line x1="39" y1="23" x2="33" y2="24.8" stroke="#1e293b" stroke-width="1.6" stroke-linecap="round"/>`
        : s.brow === 'sharp'
          ? `<line x1="22" y1="23.8" x2="27" y2="24.6" stroke="#1e293b" stroke-width="1.3" stroke-linecap="round"/><line x1="38" y1="23.8" x2="33" y2="24.6" stroke="#1e293b" stroke-width="1.3" stroke-linecap="round"/>`
          : '';

    let acc = '';
    if (s.acc === 'large_tiepin') {
      // 大名格武士の特権「大型タイピン」＋まとめ髪の金留め具
      acc = `<rect x="26" y="12.5" width="8" height="2" rx="1" fill="#fbbf24"/><rect x="24.5" y="49.5" width="11" height="2.4" rx="0.8" fill="#fbbf24" stroke="#78350f" stroke-width="0.5"/>`;
    } else if (s.acc === 'tiepin') {
      acc = `<rect x="26.5" y="50" width="7" height="1.8" rx="0.6" fill="#e2e8f0"/>`;
    } else if (s.acc === 'flashy_tie') {
      acc = `<path d="M28 46 L32 48 M28 50 L32 52 M28 54 L32 56" stroke="#fef08a" stroke-width="1.2"/>`;
    } else if (s.acc === 'glasses') {
      acc = `<rect x="20" y="24.5" width="8" height="5" rx="1.5" fill="none" stroke="#f8fafc" stroke-width="1.3"/><rect x="32" y="24.5" width="8" height="5" rx="1.5" fill="none" stroke="#f8fafc" stroke-width="1.3"/><line x1="28" y1="27" x2="32" y2="27" stroke="#f8fafc" stroke-width="1.2"/>`;
    } else if (s.acc === 'mustache') {
      acc = `<path d="M24 32.5 Q30 30.5 36 32.5 Q33 34.5 30 33.2 Q27 34.5 24 32.5 Z" fill="${s.hair}"/><rect x="25.5" y="49.5" width="9" height="2.1" rx="0.6" fill="#fbbf24"/>`;
    } else if (s.acc === 'goggles') {
      acc = `<rect x="18" y="15.5" width="24" height="5" rx="2" fill="#475569" stroke="#fbbf24" stroke-width="1"/><circle cx="24.5" cy="18" r="2" fill="#38bdf8"/><circle cx="35.5" cy="18" r="2" fill="#38bdf8"/>`;
    } else if (s.acc === 'eboshi') {
      acc = `<path d="M22 14 L25 4 L35 4 L38 14 Z" fill="#0f172a" stroke="#fbbf24" stroke-width="0.9"/>`;
    } else if (s.acc === 'hachimaki') {
      acc = `<rect x="17" y="17" width="26" height="3" rx="1.4" fill="#f8fafc"/>`;
    } else if (s.acc === 'band') {
      acc = `<rect x="17" y="16.5" width="26" height="2.8" rx="1.2" fill="${s.tie}" stroke="#fbbf24" stroke-width="0.6"/>`;
    } else if (s.acc === 'kanzashi') {
      acc = `<circle cx="38" cy="12" r="2.3" fill="#fb7185"/><line x1="34" y1="14" x2="40" y2="10" stroke="#fbbf24" stroke-width="1.2"/>`;
    }

    return `<svg class="portrait-svg" width="${size}" height="${size}" viewBox="0 0 60 60" aria-hidden="true">
      <rect width="60" height="60" rx="10" fill="${s.bg}" />
      ${hairBack}
      <path d="M9 60 Q13 42 30 42 Q47 42 51 60 Z" fill="${s.coat}" />
      <path d="M24 42 L30 50 L36 42 Z" fill="#f8fafc" />
      <path d="M28.2 44 L31.8 44 L32.5 58 L27.5 58 Z" fill="${s.tie}" />
      <ellipse cx="30" cy="27.5" rx="12.2" ry="13.2" fill="#f5d7be" />
      ${hairFront}
      ${brows}
      <circle cx="25" cy="27.5" r="1.55" fill="#1e293b" />
      <circle cx="35" cy="27.5" r="1.55" fill="#1e293b" />
      <path d="M27.2 34.2 Q30 35.8 32.8 34.2" fill="none" stroke="#8a5a44" stroke-width="1.35" stroke-linecap="round" />
      ${acc}
    </svg>`;
  }

  return { getSvg };
})();
