/**
 * ============================================================================
 * T&T SEA Mathematics — Shared Vector SVG Diagram Library (DRY)
 * Used across all 20 SEA Mathematics past papers (2001–2019, 2025).
 * Every diagram function takes pure parameters so changing numbers in any
 * of the 15 drill variants redraws crisp, exact SVG illustrations live.
 * ============================================================================
 */

const SVG_LIB = {
  /** Stacked vertical HTML fraction */
  frac(n, d) {
    return `<span class="frac"><span class="num">${n}</span><span class="den">${d}</span></span>`;
  },

  /** Mixed number HTML */
  mixed(w, n, d) {
    return `<span class="mixed"><span class="whole">${w}</span>${this.frac(n, d)}</span>`;
  },

  /** Centimetre ruler with millimetres + two labeled points P and Q */
  ruler(startCm, pCm, qCm, pLbl = 'P', qLbl = 'Q') {
    let ticks = '', labels = '';
    for (let mm = 0; mm <= 120; mm++) {
      const x = 24 + mm * 3.5;
      const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
      const y1 = isCm ? 62 : isHalf ? 68 : 74;
      ticks += `<line x1="${x.toFixed(1)}" y1="${y1}" x2="${x.toFixed(1)}" y2="84" stroke="#111" stroke-width="${isCm ? 1.25 : 0.9}"/>`;
      if (isCm) labels += `<text x="${x.toFixed(1)}" y="52" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${startCm + mm / 10}</text>`;
    }
    const px = 24 + (pCm - startCm) * 35;
    const qx = 24 + (qCm - startCm) * 35;
    return `<svg viewBox="0 0 470 126" width="440" height="118" aria-label="Centimetre ruler">
      <defs>
        <marker id="rl-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
        <marker id="rl-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
      </defs>
      <rect x="8" y="14" width="454" height="70" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="456" y="30" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">cm</text>
      ${ticks}${labels}
      <line x1="${px.toFixed(1)}" y1="88" x2="${px.toFixed(1)}" y2="104" stroke="#111" stroke-width="1.4"/>
      <line x1="${qx.toFixed(1)}" y1="88" x2="${qx.toFixed(1)}" y2="104" stroke="#111" stroke-width="1.4"/>
      <line x1="${(px + 2).toFixed(1)}" y1="96" x2="${(qx - 2).toFixed(1)}" y2="96" stroke="#111" stroke-width="1.15" marker-start="url(#rl-s)" marker-end="url(#rl-e)"/>
      <text x="${(px - 7).toFixed(1)}" y="119" text-anchor="middle" font-family="Times New Roman, serif" font-size="15.5" font-weight="700">${pLbl}</text>
      <text x="${(qx + 7).toFixed(1)}" y="119" text-anchor="middle" font-family="Times New Roman, serif" font-size="15.5" font-weight="700">${qLbl}</text>
    </svg>`;
  },

  /** Analog clock showing exact hour & minute hands */
  analogClock(hour, minute, caption = '') {
    const cx = 92, cy = 92, r = 76;
    let items = '';
    for (let h = 1; h <= 12; h++) {
      const a = (h * 30 - 90) * Math.PI / 180;
      items += `<line x1="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
      items += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 5.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${h}</text>`;
    }
    const mAng = (minute * 6 - 90) * Math.PI / 180;
    const hAng = (((hour % 12) + minute / 60) * 30 - 90) * Math.PI / 180;
    return `${caption ? `<div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">${caption}</div>` : ''}
    <svg viewBox="0 0 184 184" width="166" height="166" aria-label="Analog clock">
      <defs><marker id="ck-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
      ${items}
      <line x1="${cx}" y1="${cy}" x2="${(cx + 53 * Math.cos(mAng)).toFixed(1)}" y2="${(cy + 53 * Math.sin(mAng)).toFixed(1)}" stroke="#111" stroke-width="2" marker-end="url(#ck-a)"/>
      <line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(hAng)).toFixed(1)}" y2="${(cy + 38 * Math.sin(hAng)).toFixed(1)}" stroke="#111" stroke-width="2.4" marker-end="url(#ck-a)"/>
      <circle cx="${cx}" cy="${cy}" r="4.2" fill="#111"/>
    </svg>`;
  },

  /** Bills and T&T proportionally-sized coins box */
  billsCoins(bills, coins) {
    const bw = 92, gapB = 26;
    const startBX = (420 - (bills.length * bw + (bills.length - 1) * gapB)) / 2;
    const bHtml = bills.map((b, i) => `
      <g transform="translate(${(startBX + i * (bw + gapB)).toFixed(1)}, 14)">
        <rect x="0" y="0" width="${bw}" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/>
        <text x="${bw / 2}" y="27" text-anchor="middle" font-family="Times New Roman, serif" font-size="17" font-weight="700">$${b}</text>
      </g>`).join('');
    const rad = (c) => (c === 5 ? 25 : c === 10 ? 19.5 : 22.5);
    const totalCW = coins.reduce((a, c) => a + rad(c) * 2, 0) + Math.max(0, coins.length - 1) * 14;
    let cx = (420 - totalCW) / 2;
    const cHtml = coins.map((c) => {
      const r = rad(c), mid = cx + r;
      cx += r * 2 + 14;
      return `<g transform="translate(${mid.toFixed(1)}, 98)">
        <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>
        <text x="0" y="-2" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${c}</text>
        <text x="0" y="11" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">cents</text>
      </g>`;
    }).join('');
    return `<svg viewBox="0 0 420 142" width="380" height="128" aria-label="Bills and coins">
      <rect x="2" y="2" width="416" height="138" fill="#fff" stroke="#111" stroke-width="1.3"/>
      ${bHtml}${cHtml}
    </svg>`;
  },

  /** Torn or full calendar month grid */
  calendar(monthLabel, startWeekday, rowsToShow = 3, torn = true) {
    let cells = '', day = 1;
    const maxDays = 31;
    for (let r = 0; r < rowsToShow; r++) {
      for (let c = 0; c < 7; c++) {
        if (r === 0 && c < startWeekday) continue;
        if (day > maxDays) break;
        cells += `<text x="${(24.4 + c * 40.857).toFixed(1)}" y="${63 + r * 21}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${day++}</text>`;
      }
    }
    const bodyBottom = 48 + rowsToShow * 21;
    const botEdge = torn
      ? `L290 ${bodyBottom + 5} L274 ${bodyBottom} L256 ${bodyBottom + 5} L236 ${bodyBottom + 1} L218 ${bodyBottom + 6} L196 ${bodyBottom} L174 ${bodyBottom + 6} L152 ${bodyBottom + 1} L130 ${bodyBottom + 6} L106 ${bodyBottom} L82 ${bodyBottom + 5} L58 ${bodyBottom + 1} L34 ${bodyBottom + 5} L4 ${bodyBottom + 2}`
      : `L290 ${bodyBottom} L4 ${bodyBottom}`;
    let hLines = '';
    for (let r = 1; r <= rowsToShow; r++) hLines += `<line x1="4" y1="${48 + r * 21}" x2="290" y2="${48 + r * 21}" stroke="#111" stroke-width="1.05"/>`;
    return `<svg viewBox="0 0 294 ${bodyBottom + 14}" width="286" height="${bodyBottom + 12}" aria-label="Calendar ${monthLabel}">
      <rect x="4" y="4" width="286" height="22" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
      <text x="147" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${monthLabel}</text>
      <rect x="4" y="26" width="286" height="22" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
      <g font-family="Times New Roman, serif" font-size="13" font-weight="700" text-anchor="middle">
        <text x="24.4" y="42">Sun</text><text x="65.3" y="42">Mon</text><text x="106.1" y="42">Tues</text>
        <text x="147.0" y="42">Wed</text><text x="187.9" y="42">Thurs</text><text x="228.7" y="42">Fri</text><text x="269.6" y="42">Sat</text>
      </g>
      <path d="M4 48 L290 48 ${botEdge} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
      ${hLines}
      ${[1,2,3,4,5,6].map((i) => `<line x1="${(4 + i * 40.857).toFixed(1)}" y1="26" x2="${(4 + i * 40.857).toFixed(1)}" y2="${bodyBottom + (torn ? 3 : 0)}" stroke="#111" stroke-width="1.05"/>`).join('')}
      ${cells}
    </svg>`;
  },

  /** 3D oblique cube-block solid (W wide × H high × D deep, edge cm) */
  cubeBlock(W, H, D, edge, unit = 'cm') {
    const s = Math.min(38, Math.floor(150 / Math.max(W, H + 1.5)));
    const dx = -Math.round(s * 0.52), dy = -Math.round(s * 0.45);
    const x0 = 16 - D * dx, y0 = 14 - D * dy + H * s;
    const pt = (i, j, k) => [x0 + i * s + k * dx, y0 - j * s + k * dy];
    const poly = (arr) => arr.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    let lines = '';
    for (let i = 0; i <= W; i++) {
      const a = pt(i,0,0), b = pt(i,H,0), c = pt(i,H,D);
      lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#111" stroke-width="1.15"/>`;
      lines += `<line x1="${b[0]}" y1="${b[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#111" stroke-width="1.15"/>`;
    }
    for (let j = 0; j <= H; j++) {
      const a = pt(0,j,0), b = pt(W,j,0), c = pt(0,j,D);
      lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#111" stroke-width="1.15"/>`;
      lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#111" stroke-width="1.15"/>`;
    }
    for (let k = 0; k <= D; k++) {
      const a = pt(0,0,k), b = pt(0,H,k), c = pt(W,H,k);
      lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#111" stroke-width="1.15"/>`;
      lines += `<line x1="${b[0]}" y1="${b[1]}" x2="${c[0]}" y2="${c[1]}" stroke="#111" stroke-width="1.15"/>`;
    }
    const rx = x0 + W * s + 8, by = y0 + 8;
    return `<svg viewBox="0 0 ${rx + 64} ${by + 24}" width="295" height="170" aria-label="3D cube solid">
      <defs>
        <marker id="cb-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
        <marker id="cb-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
      </defs>
      <polygon points="${poly([pt(0,0,0),pt(0,H,0),pt(0,H,D),pt(0,0,D)])}" fill="#f5f5f5"/>
      <polygon points="${poly([pt(0,H,0),pt(W,H,0),pt(W,H,D),pt(0,H,D)])}" fill="#fff"/>
      <polygon points="${poly([pt(0,0,0),pt(W,0,0),pt(W,H,0),pt(0,H,0)])}" fill="#fff"/>
      ${lines}
      ${edge ? `
      <line x1="${rx}" y1="${y0 - s + 2}" x2="${rx}" y2="${y0 - 2}" stroke="#111" stroke-width="1.1" marker-start="url(#cb-s)" marker-end="url(#cb-e)"/>
      <text x="${rx + 6}" y="${y0 - s / 2 + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${edge} ${unit}</text>
      <line x1="${x0 + (W - 1) * s + 2}" y1="${by}" x2="${x0 + W * s - 2}" y2="${by}" stroke="#111" stroke-width="1.1" marker-start="url(#cb-s)" marker-end="url(#cb-e)"/>
      <text x="${x0 + (W - 0.5) * s}" y="${by + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${edge} ${unit}</text>
      ` : ''}
    </svg>`;
  },

  /** Shaded fraction circle (pie) or rectangle bar */
  fractionPie(parts, shaded) {
    const cx = 64, cy = 64, r = 54;
    let wedges = '';
    for (let i = 0; i < parts; i++) {
      const a1 = (i * 2 * Math.PI) / parts - Math.PI / 2;
      const a2 = ((i + 1) * 2 * Math.PI) / parts - Math.PI / 2;
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
      const large = (a2 - a1) > Math.PI ? 1 : 0;
      wedges += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${i < shaded ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
    }
    return `<svg viewBox="0 0 128 128" width="120" height="120" aria-label="Fraction circle ${shaded}/${parts}">${wedges}</svg>`;
  },

  /** Shaded fraction grid (rows × cols with shadedCount or shadedCells) */
  fractionGrid(rows, cols, shadedCount) {
    const s = 26, ox = 6, oy = 6;
    let cells = '';
    let k = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        cells += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${k < shadedCount ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1.2"/>`;
        k++;
      }
    }
    return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${Math.min(340, ox * 2 + cols * s)}" height="${oy * 2 + rows * s}" aria-label="Fraction grid">${cells}</svg>`;
  },

  /** Standard 5-bar tally marks SVG */
  tally(count) {
    let x = 6, els = '';
    for (let g = 0; g < Math.floor(count / 5); g++) {
      for (let i = 0; i < 4; i++) els += `<line x1="${x + i * 6}" y1="3" x2="${x + i * 6}" y2="21" stroke="#111" stroke-width="1.15"/>`;
      els += `<line x1="${x - 2}" y1="4" x2="${x + 20}" y2="20" stroke="#111" stroke-width="1.15"/>`;
      x += 31;
    }
    for (let i = 0; i < count % 5; i++) els += `<line x1="${x + i * 6}" y1="3" x2="${x + i * 6}" y2="21" stroke="#111" stroke-width="1.15"/>`;
    return `<svg viewBox="0 0 ${Math.max(96, x + 26)} 24" width="${Math.max(96, x + 26)}" height="24" style="vertical-align:middle;">${els}</svg>`;
  },

  /** Vertical bar chart (categories: [[label, value], ...], yMax, yStep) */
  barChart(title, xLabel, yLabel, cats, yMax, yStep) {
    const ox = 56, oy = 30, gw = 300, gh = 175;
    let grid = '';
    for (let v = 0; v <= yMax; v += yStep) {
      const y = oy + gh - (v / yMax) * gh;
      grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#bbb" stroke-width="0.8"/>`;
      grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
    }
    const slot = gw / cats.length;
    const bw = Math.min(38, slot * 0.56);
    const bars = cats.map(([lbl, val], i) => {
      const x = ox + i * slot + (slot - bw) / 2;
      const h = (val / yMax) * gh;
      const y = oy + gh - h;
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" fill="#9ca3af" stroke="#111" stroke-width="1.4"/>
        <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbl}</text>`;
    }).join('');
    return `<svg viewBox="0 0 385 248" width="370" height="238" aria-label="${title}">
      <text x="${ox + gw / 2}" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${title}</text>
      ${grid}
      <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
      <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
      ${bars}
      <text x="16" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 16 ${oy + gh / 2})">${yLabel}</text>
      <text x="${ox + gw / 2}" y="${oy + gh + 36}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${xLabel}</text>
    </svg>`;
  },

  /** Pictograph with circle/star/stick-figure icons */
  pictograph(title, rows, keyText = '') {
    const rowH = 30, ox = 95, oy = 32;
    const h = oy + rows.length * rowH + (keyText ? 28 : 10);
    const body = rows.map(([lbl, cnt], r) => {
      const cy = oy + r * rowH + 15;
      let icons = '';
      const full = Math.floor(cnt), hasHalf = cnt - full >= 0.4;
      for (let i = 0; i < full; i++) icons += `<circle cx="${ox + 16 + i * 28}" cy="${cy}" r="9" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>`;
      if (hasHalf) icons += `<path d="M${ox + 16 + full * 28} ${cy - 9} A9 9 0 0 0 ${ox + 16 + full * 28} ${cy + 9} Z" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>`;
      return `<rect x="8" y="${oy + r * rowH}" width="84" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1.1"/>
        <rect x="92" y="${oy + r * rowH}" width="268" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1.1"/>
        <text x="50" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lbl}</text>${icons}`;
    }).join('');
    return `<svg viewBox="0 0 368 ${h}" width="356" height="${h}" aria-label="${title}">
      <text x="184" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${title}</text>
      ${body}
      ${keyText ? `<text x="184" y="${h - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${keyText}</text>` : ''}
    </svg>`;
  },

  /** Labeled Rectangle / Square dimension diagram */
  rectDim(wLabel, hLabel, innerLabel = '') {
    return `<svg viewBox="0 0 280 154" width="260" height="144" aria-label="Rectangle ${wLabel} by ${hLabel}">
      <rect x="44" y="22" width="184" height="94" fill="#fff" stroke="#111" stroke-width="1.5"/>
      <text x="136" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${innerLabel}</text>
      <text x="136" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${wLabel}</text>
      <text x="242" y="74" text-anchor="start" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${hLabel}</text>
    </svg>`;
  },

  /** Compound L-shape dimension diagram */
  lShape(totalW, totalH, cutW, cutH, unit = 'cm', label = '') {
    return `<svg viewBox="0 0 360 220" width="335" height="205" aria-label="Compound L-shape">
      <polygon points="56,16 266,16 266,102 332,102 332,190 56,190" fill="#fff" stroke="#111" stroke-width="1.5"/>
      <text x="165" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${label}</text>
      <text x="48" y="108" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${totalH} ${unit}</text>
      <text x="194" y="210" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${totalW} ${unit}</text>
      <text x="274" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cutH} ${unit}</text>
      <text x="300" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cutW} ${unit}</text>
    </svg>`;
  },

  /** Balance scale diagram (leftLabel vs rightLabel) */
  balanceScale(leftLbl, rightLbl) {
    return `<svg viewBox="0 0 320 132" width="300" height="124" aria-label="Balance scale">
      <polygon points="160,92 142,122 178,122" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
      <line x1="56" y1="88" x2="264" y2="88" stroke="#111" stroke-width="2.4"/>
      <rect x="28" y="54" width="84" height="34" rx="4" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <text x="70" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${leftLbl}</text>
      <rect x="208" y="54" width="84" height="34" rx="4" fill="#fff" stroke="#111" stroke-width="1.4"/>
      <text x="250" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightLbl}</text>
    </svg>`;
  },

  /** Weighing dial scale (e.g., 0 to maxKg, reading value) */
  dialScale(maxKg, readingKg, unit = 'kg') {
    const cx = 85, cy = 85, r = 68;
    let marks = '';
    for (let i = 0; i < maxKg; i++) {
      const a = (i / maxKg) * 2 * Math.PI - Math.PI / 2;
      marks += `<line x1="${(cx + (r - 8) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 8) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.6"/>`;
      marks += `<text x="${(cx + (r - 19) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 19) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${i}</text>`;
      // half mark
      const ah = ((i + 0.5) / maxKg) * 2 * Math.PI - Math.PI / 2;
      marks += `<line x1="${(cx + (r - 5) * Math.cos(ah)).toFixed(1)}" y1="${(cy + (r - 5) * Math.sin(ah)).toFixed(1)}" x2="${(cx + r * Math.cos(ah)).toFixed(1)}" y2="${(cy + r * Math.sin(ah)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
    }
    const ang = (readingKg / maxKg) * 2 * Math.PI - Math.PI / 2;
    return `<svg viewBox="0 0 170 170" width="154" height="154" aria-label="Dial scale">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.8"/>
      ${marks}
      <text x="${cx}" y="${cy + 26}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${unit}</text>
      <line x1="${cx}" y1="${cy}" x2="${(cx + 46 * Math.cos(ang)).toFixed(1)}" y2="${(cy + 46 * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="2.4"/>
      <circle cx="${cx}" cy="${cy}" r="4.5" fill="#111"/>
    </svg>`;
  },

  /** Angle diagram (straight line or triangle with labeled angles) */
  triangleAngles(aLbl, bLbl, cLbl) {
    return `<svg viewBox="0 0 240 148" width="225" height="138" aria-label="Triangle angles">
      <polygon points="36,126 206,126 112,24" fill="#fff" stroke="#111" stroke-width="1.6"/>
      <text x="66" y="117" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${aLbl}</text>
      <text x="164" y="117" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bLbl}</text>
      <text x="112" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cLbl}</text>
    </svg>`;
  },

  /** Compass rose (N/E/S/W + optional NE/SE/SW/NW) */
  compass(highlightDir = 'North') {
    return `<svg viewBox="0 0 150 150" width="136" height="136" aria-label="Compass rose">
      <circle cx="75" cy="75" r="48" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <line x1="75" y1="22" x2="75" y2="128" stroke="#111" stroke-width="1.5"/>
      <line x1="22" y1="75" x2="128" y2="75" stroke="#111" stroke-width="1.5"/>
      <text x="75" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
      <text x="138" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
      <text x="75" y="144" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
      <text x="12" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
    </svg>`;
  },

  /** Grid with shaded polygon & square side label */
  shadedGrid(verts, side, cols = 10, rows = 6) {
    const cell = 30, ox = 14, oy = 30;
    let g = '';
    for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#111" stroke-width="1"/>`;
    for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#111" stroke-width="1"/>`;
    const pts = verts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
    return `<svg viewBox="0 0 ${ox + cols * cell + 58} ${oy + rows * cell + 14}" width="370" height="225" aria-label="Shaded grid polygon">
      <polygon points="${pts}" fill="#9ca3af"/>
      ${g}
      <polygon points="${pts}" fill="none" stroke="#111" stroke-width="2"/>
      <text x="${ox + (cols - 0.5) * cell}" y="${oy - 10}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${side} cm</text>
      <text x="${ox + cols * cell + 8}" y="${oy + 1.5 * cell + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${side} cm</text>
    </svg>`;
  },

  /** Number line with labeled ticks */
  numberLine(min, max, step, marks = []) {
    const ox = 28, len = 414;
    const toX = (v) => ox + ((v - min) / (max - min)) * len;
    let els = `<line x1="${ox}" y1="48" x2="${ox + len}" y2="48" stroke="#111" stroke-width="1.8"/>`;
    for (let v = min; v <= max + 1e-6; v += step) {
      const x = toX(v);
      els += `<line x1="${x.toFixed(1)}" y1="41" x2="${x.toFixed(1)}" y2="55" stroke="#111" stroke-width="1.3"/>`;
      els += `<text x="${x.toFixed(1)}" y="73" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${Number.isInteger(v) ? v : v.toFixed(1)}</text>`;
    }
    marks.forEach(([v, lbl]) => {
      const x = toX(v);
      els += `<circle cx="${x.toFixed(1)}" cy="48" r="4.5" fill="#111"/><text x="${x.toFixed(1)}" y="31" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>`;
    });
    return `<svg viewBox="0 0 470 86" width="445" height="82" aria-label="Number line">${els}</svg>`;
  },
};
