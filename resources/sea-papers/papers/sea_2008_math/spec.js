/**
 * ============================================================================
 * T&T SEA 2008 Mathematics (04234011/T&T SEA 2008) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2008,
  code: '04234011/T&T SEA 2008',
  title: 'T&T SEA 2008 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [74],
      variants: [
        ['643.75', '7', 'tenths', ['tenths', 'tenth', '1/10']],
        ['528.49', '9', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['814.36', '3', 'tenths', ['tenths', 'tenth', '1/10']],
        ['372.58', '8', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['905.24', '9', 'hundreds', ['hundreds', 'hundred', '100']],
        ['461.82', '6', 'tens', ['tens', 'ten', '10']],
        ['739.15', '9', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['284.63', '6', 'tenths', ['tenths', 'tenth', '1/10']],
        ['651.07', '7', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['198.42', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['837.26', '6', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['540.91', '5', 'hundreds', ['hundreds', 'hundred', '100']],
        ['316.84', '1', 'tens', ['tens', 'ten', '10']],
        ['725.39', '5', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['489.52', '5', 'tenths', ['tenths', 'tenth', '1/10']],
        ['962.18', '8', 'hundredths', ['hundredths', 'hundredth', '1/100']],
      ],
      render([numStr, digit, placeName, accepted]) {
        return {
          promptHtml: `<p class="q-text">What is the PLACE VALUE of the digit ${digit} in the number ${numStr}?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${placeName}</b> — In ${numStr}, the digit <b>${digit}</b> sits in the <b>${placeName}</b> column.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [[5, 10000], [6, 1000], [4, 10], [3, 1]],
        [[4, 10000], [8, 1000], [7, 10], [2, 1]],
        [[7, 10000], [2, 1000], [9, 100], [5, 1]],
        [[3, 10000], [9, 1000], [6, 100], [8, 10]],
        [[8, 10000], [5, 100], [3, 10], [4, 1]],
        [[6, 10000], [1, 1000], [5, 10], [9, 1]],
        [[9, 10000], [4, 1000], [2, 100], [7, 1]],
        [[2, 10000], [7, 100], [8, 10], [6, 1]],
        [[5, 10000], [3, 1000], [1, 10], [8, 1]],
        [[7, 10000], [8, 1000], [4, 100], [2, 1]],
        [[4, 10000], [6, 100], [9, 10], [1, 1]],
        [[8, 10000], [2, 1000], [5, 10], [6, 1]],
        [[1, 10000], [9, 1000], [3, 100], [7, 10]],
        [[6, 10000], [5, 1000], [8, 10], [4, 1]],
        [[3, 10000], [4, 100], [2, 10], [9, 1]],
        [[9, 10000], [7, 1000], [6, 10], [5, 1]],
      ],
      render(terms) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const expr = terms.map(([d, p]) => `(${d} &times; ${fmt(p)})`).join(' + ');
        const ans = terms.reduce((s, [d, p]) => s + d * p, 0);
        const parts = terms.map(([d, p]) => fmt(d * p)).join(' + ');
        return {
          promptHtml: `<p class="q-text">Write the numeral which represents</p>
            <p class="q-text" style="margin-left:12px;">${expr}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${parts} = <b>${fmt(ans)}</b> (remember 0 for any missing place value).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [2, 3, 4], [3, 2, 5], [4, 1, 3], [5, 3, 8],
        [3, 5, 6], [2, 4, 7], [6, 2, 3], [4, 5, 9],
        [5, 1, 4], [3, 7, 8], [7, 2, 5], [2, 5, 6],
        [4, 3, 7], [6, 1, 5], [3, 4, 9], [5, 5, 7],
      ],
      render([w, n, d], S) {
        const num = w * d + n;
        return {
          promptHtml: `<p class="q-text">Express ${S.mixed(w, n, d)} as an IMPROPER fraction.</p>`,
          diagramHtml: '',
          answer: [`${num}/${d}`, `${num} / ${d}`],
          solutionHtml: `<b>Answer: ${num}/${d}</b> — (${w} &times; ${d}) + ${n} = ${num}, so ${w} ${n}/${d} = <b>${num}/${d}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [72, 47],
      variants: [
        [45], [35], [65], [85], [24], [36], [64], [72],
        [16], [28], [44], [56], [68], [84], [15], [75],
      ],
      render([hundredths]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(hundredths, 100);
        const rn = hundredths / g, rd = 100 / g;
        const decStr = (hundredths / 100).toFixed(2);
        return {
          promptHtml: `<p class="q-text">Convert ${decStr} to a fraction in its LOWEST terms.</p>`,
          diagramHtml: '',
          answer: [`${rn}/${rd}`, `${rn} / ${rd}`],
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — ${decStr} = ${hundredths}/100. Dividing top and bottom by ${g} gives <b>${rn}/${rd}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90],
      variants: [
        [20, 12], [25, 15], [50, 18], [40, 14], [20, 9], [25, 19], [50, 31], [40, 26],
        [80, 20], [60, 15], [25, 11], [20, 17], [50, 43], [40, 30], [75, 15], [80, 60],
      ],
      render([whole, part]) {
        const ans = Math.round((part / whole) * 100);
        return {
          promptHtml: `<p class="q-text">What percent of ${whole} is ${part}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — (${part} &divide; ${whole}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [[0, 1, 2, 6, 7]],
        [[0, 1, 2]],
        [[0, 1, 2, 3, 4]],
        [[0, 2, 4, 6]],
        [[0, 1, 7]],
        [[0, 1, 2, 3, 5, 6, 7]],
        [[1, 2, 3, 4, 5, 6]],
        [[0, 1]],
        [[2, 3, 4]],
        [[0, 1, 3, 4, 7]],
        [[0, 4]],
        [[0, 1, 2, 3, 6, 7]],
        [[1, 3, 5]],
        [[0, 1, 2, 5, 6, 7]],
        [[0]],
        [[0, 2, 3, 4, 5, 6, 7]],
      ],
      render([shadedIdx]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const x0 = 18, y0 = 12, s = 112, mx = x0 + s / 2, my = y0 + s / 2, x1 = x0 + s, y1 = y0 + s;
        // 8 equal right triangles clockwise starting from top-left-upper
        const tris = [
          [[x0, y0], [mx, y0], [mx, my]],
          [[mx, y0], [x1, y0], [mx, my]],
          [[x1, y0], [x1, my], [mx, my]],
          [[x1, my], [x1, y1], [mx, my]],
          [[x1, y1], [mx, y1], [mx, my]],
          [[mx, y1], [x0, y1], [mx, my]],
          [[x0, y1], [x0, my], [mx, my]],
          [[x0, my], [x0, y0], [mx, my]],
        ];
        const shadedSet = new Set(shadedIdx);
        const polys = tris.map((pts, i) =>
          `<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="${shadedSet.has(i) ? '#bdbdbd' : '#fff'}"/>`
        ).join('');
        const k = shadedIdx.length;
        const g = gcd(k, 8);
        const rn = k / g, rd = 8 / g;
        const simp = g > 1 ? ` = <b>${rn}/${rd}</b>` : '';
        return {
          promptHtml: `<p class="q-text">The diagram below is a square.</p>
            <p class="q-text">What FRACTION of the diagram is shaded?</p>`,
          diagramHtml: `<svg viewBox="0 0 148 136" width="142" height="130" aria-label="Shaded square divided into 8 triangles">
            ${polys}
            <rect x="${x0}" y="${y0}" width="${s}" height="${s}" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="${mx}" y1="${y0}" x2="${mx}" y2="${y1}" stroke="#111" stroke-width="1.3" stroke-dasharray="5,3"/>
            <line x1="${x0}" y1="${my}" x2="${x1}" y2="${my}" stroke="#111" stroke-width="1.3" stroke-dasharray="5,3"/>
            <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#111" stroke-width="1.3" stroke-dasharray="5,3"/>
            <line x1="${x1}" y1="${y0}" x2="${x0}" y2="${y1}" stroke="#111" stroke-width="1.3" stroke-dasharray="5,3"/>
          </svg>`,
          answer: { str: `${rn}/${rd}`, dec: k / 8 },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — The square is divided into 8 equal triangles and ${k} are shaded: ${k}/8${simp}.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 16],
      variants: [
        [30, 10], [25, 9], [18, 8], [44, 12], [35, 11], [15, 7], [22, 6], [42, 10],
        [36, 9], [29, 8], [58, 12], [47, 11], [19, 7], [65, 10], [27, 9], [55, 12],
      ],
      render([start, base]) {
        const sq = base * base;
        const ans = sq - start;
        return {
          promptHtml: `<p class="q-text">What must be added to ${start} to make ${base}<sup>2</sup>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${base}&sup2; = ${sq}; ${sq} &minus; ${start} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'ml',
      syllabusObj: [89, 94],
      variants: [
        [250, 40, 'Alex', 'he'], [300, 30, 'Maya', 'she'], [200, 35, 'Kyle', 'he'], [400, 25, 'Nia', 'she'],
        [500, 20, 'Ravi', 'he'], [150, 60, 'Zara', 'she'], [350, 40, 'Devon', 'he'], [240, 25, 'Sonia', 'she'],
        [320, 50, 'Tariq', 'he'], [450, 20, 'Leah', 'she'], [250, 60, 'Jaden', 'he'], [500, 35, 'Amina', 'she'],
        [600, 15, 'Caleb', 'he'], [180, 50, 'Priya', 'she'], [400, 45, 'Liam', 'he'], [300, 70, 'Kira', 'she'],
      ],
      render([vol, pct, name, pron]) {
        const ans = Math.round((vol * pct) / 100);
        return {
          promptHtml: `<p class="q-text">A bottle of glue holds ${vol} ml.</p>
            <div style="text-align:center;margin:8px 0;">
              <svg viewBox="0 0 110 128" width="96" height="112" aria-label="Bottle of glue ${vol} ml">
                <path d="M51 12 L59 12 L61 28 L49 28 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <rect x="46" y="28" width="18" height="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <path d="M46 38 Q30 44 26 58 L26 112 Q26 120 35 120 L75 120 Q84 120 84 112 L84 58 Q80 44 64 38 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <text x="55" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Glue</text>
                <text x="55" y="97" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vol} ml</text>
              </svg>
            </div>
            <p class="q-text">${name} used ${pct}% of the glue to complete an art project. How many ml of glue did ${pron} use?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} ml</b> — ${pct}% of ${vol} ml = (${pct}/100) &times; ${vol} = <b>${ans} ml</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [170, 172],
      variants: [
        [10, 45, 'am', 'Anil'], [7, 15, 'am', 'Nadia'], [8, 30, 'am', 'Kevon'], [9, 20, 'am', 'Sasha'],
        [6, 40, 'am', 'Daryl'], [11, 10, 'am', 'Meera'], [7, 35, 'am', 'Andre'], [8, 50, 'am', 'Tessa'],
        [9, 5, 'am', 'Rohan'], [10, 25, 'am', 'Chloe'], [6, 55, 'am', 'Dion'], [7, 45, 'am', 'Anika'],
        [8, 15, 'am', 'Jules'], [9, 30, 'am', 'Shania'], [11, 20, 'am', 'Marcus'], [6, 15, 'am', 'Riya'],
      ],
      render([h, m, ap, name], S) {
        const minStr = String(m).padStart(2, '0');
        const cx = 92, cy = 92, r = 74;
        let ticks = '';
        for (let k = 1; k <= 12; k++) {
          const a = (k * 30 - 90) * Math.PI / 180;
          ticks += `<line x1="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
          ticks += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${k}</text>`;
        }
        const mPos = m === 0 ? 12 : m / 5;
        const nextH = (h % 12) + 1;
        return {
          promptHtml: `<div style="text-align:center;margin-bottom:6px;">
              <svg viewBox="0 0 180 48" width="166" height="44" aria-label="Digital clock ${h}:${minStr} ${ap}">
                <polygon points="34,6 146,6 168,42 12,42" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <rect x="44" y="13" width="92" height="23" rx="10" fill="#fff" stroke="#111" stroke-width="1.3"/>
                <text x="90" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${h}:${minStr} ${ap}</text>
              </svg>
            </div>
            <p class="q-text">The clock above shows the time when ${name} got up on Sunday morning. Show this time on the clock below (describe where both hands point).</p>`,
          diagramHtml: `<svg viewBox="0 0 184 184" width="154" height="154" aria-label="Blank analog clock">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${ticks}
            <circle cx="${cx}" cy="${cy}" r="3.6" fill="#111"/>
          </svg>`,
          answer: null,
          solutionHtml: `<b>Completed Clock (${h}:${minStr} ${ap}):</b> Long (minute) hand points directly at <b>${mPos}</b>; short (hour) hand sits between <b>${h}</b> and <b>${nextH}</b> (${m >= 45 ? `closer to ${nextH}` : m >= 30 ? 'halfway/past halfway' : `just past ${h}`}).<div style="margin-top:6px;">${S.analogClock(h, m)}</div>`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 135],
      variants: [
        [7.5], [6.5], [8.5], [5.5], [9.5], [4.5], [10.5], [3.5],
        [7.0], [8.0], [6.0], [9.0], [5.0], [11.5], [4.0], [10.0],
      ],
      render([len]) {
        const ox = 22, pxPerCm = 32;
        const endX = ox + len * pxPerCm;
        const midX = (ox + endX) / 2;
        let ticks = '', labels = '';
        for (let half = 0; half <= 24; half++) {
          const x = ox + half * (pxPerCm / 2);
          const isCm = half % 2 === 0;
          ticks += `<line x1="${x.toFixed(1)}" y1="74" x2="${x.toFixed(1)}" y2="${isCm ? 84 : 80}" stroke="#111" stroke-width="${isCm ? 1.3 : 0.9}"/>`;
          if (isCm) labels += `<text x="${x.toFixed(1)}" y="97" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${half / 2}</text>`;
        }
        return {
          promptHtml: `<p class="q-text">The length of the leaf is EXACTLY ____ cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 436 126" width="415" height="120" aria-label="Leaf measured on centimetre ruler">
            <defs><marker id="lf-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <path d="M${ox} 40 Q${midX.toFixed(1)} 4 ${endX.toFixed(1)} 40 Q${midX.toFixed(1)} 74 ${ox} 40 Z" fill="#f9fafb" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="40" x2="${endX.toFixed(1)}" y2="40" stroke="#111" stroke-width="1.2"/>
            <line x1="${(ox + (endX - ox) * 0.25).toFixed(1)}" y1="40" x2="${(ox + (endX - ox) * 0.42).toFixed(1)}" y2="23" stroke="#111" stroke-width="1"/>
            <line x1="${(ox + (endX - ox) * 0.48).toFixed(1)}" y1="40" x2="${(ox + (endX - ox) * 0.66).toFixed(1)}" y2="22" stroke="#111" stroke-width="1"/>
            <line x1="${(ox + (endX - ox) * 0.72).toFixed(1)}" y1="40" x2="${(ox + (endX - ox) * 0.85).toFixed(1)}" y2="28" stroke="#111" stroke-width="1"/>
            <line x1="${(ox + (endX - ox) * 0.25).toFixed(1)}" y1="40" x2="${(ox + (endX - ox) * 0.42).toFixed(1)}" y2="57" stroke="#111" stroke-width="1"/>
            <line x1="${(ox + (endX - ox) * 0.48).toFixed(1)}" y1="40" x2="${(ox + (endX - ox) * 0.66).toFixed(1)}" y2="58" stroke="#111" stroke-width="1"/>
            <line x1="${ox}" y1="14" x2="${ox}" y2="73" stroke="#111" stroke-width="1.2"/>
            <line x1="${endX.toFixed(1)}" y1="14" x2="${endX.toFixed(1)}" y2="71" stroke="#111" stroke-width="1.3" marker-end="url(#lf-a)"/>
            <rect x="16" y="74" width="406" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${ticks}${labels}
            <text x="218" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">centimetre (cm) ruler</text>
          </svg>`,
          answer: len,
          solutionHtml: `<b>Answer: ${len} cm</b> — The leaf starts at 0 cm and its right tip aligns directly with <b>${len} cm</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [160, 162],
      variants: [
        [720, 40], [600, 30], [840, 60], [960, 40], [540, 30], [750, 50], [900, 45], [640, 40],
        [480, 30], [800, 50], [1080, 60], [450, 25], [880, 40], [700, 35], [560, 40], [1200, 50],
      ],
      render([bigVol, smallVol]) {
        const ans = bigVol / smallVol;
        return {
          promptHtml: `<p class="q-text">How many toothpaste boxes will fill the storage box?</p>`,
          diagramHtml: `<svg viewBox="0 0 360 118" width="340" height="112" aria-label="Storage box ${bigVol} cm3 and toothpaste box ${smallVol} cm3">
            <defs><marker id="bx-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <polygon points="20,30 162,30 182,14 40,14" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="162,30 182,14 182,82 162,98" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
            <rect x="20" y="30" width="142" height="68" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="20" y1="42" x2="162" y2="42" stroke="#111" stroke-width="1.2"/>
            <line x1="162" y1="42" x2="182" y2="26" stroke="#111" stroke-width="1.2"/>
            <text x="91" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Storage Box</text>
            <text x="91" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bigVol} cm&sup3;</text>
            <text x="274" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Toothpaste box</text>
            <line x1="268" y1="49" x2="248" y2="69" stroke="#111" stroke-width="1.4" marker-end="url(#bx-a)"/>
            <polygon points="212,78 280,78 296,65 228,65" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="280,78 296,65 296,85 280,98" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <rect x="212" y="78" width="68" height="20" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="246" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${smallVol} cm&sup3;</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${bigVol} cm&sup3; &divide; ${smallVol} cm&sup3; = <b>${ans}</b> toothpaste boxes.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 140],
      variants: [
        [24], [28], [32], [36], [40], [44], [48], [52],
        [56], [60], [64], [68], [72], [76], [80], [20],
      ],
      render([perim]) {
        const side = perim / 4;
        return {
          promptHtml: `<p class="q-text">The perimeter of a square is ${perim} cm. What is the length of ONE side?</p>`,
          diagramHtml: '',
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — A square has 4 equal sides, so 1 side = ${perim} &divide; 4 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [164, 168],
      variants: [
        [5, 200], [4, 250], [6, 200], [3, 250], [8, 400], [9, 300], [7, 250], [6, 500],
        [4, 200], [5, 250], [10, 400], [3, 150], [6, 300], [8, 250], [2, 125], [9, 450],
      ],
      render([kg, pktG]) {
        const ans = (kg * 1000) / pktG;
        return {
          promptHtml: `<p class="q-text">All the sugar from the ${kg} kg bag is put into ${pktG} g packets.</p>
            <div style="text-align:center;margin:6px 0;">
              <svg viewBox="0 0 116 100" width="102" height="88" aria-label="${kg} kg sugar bag">
                <path d="M22 14 Q58 20 94 14 Q86 48 94 84 Q58 80 22 84 Q30 48 22 14 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <text x="58" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${kg} kg</text>
                <text x="58" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">SUGAR</text>
              </svg>
            </div>
            <p class="q-text">How many packets of sugar were made?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${kg} kg = ${kg * 1000} g. Number of packets = ${kg * 1000} &divide; ${pktG} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [1200, 300, 'Ram', 'table'], [800, 160, 'Priya', 'chair'], [500, 150, 'Devon', 'bicycle'],
        [1000, 150, 'Sonia', 'desk'], [600, 120, 'Ravi', 'fan'], [400, 100, 'Nia', 'lamp'],
        [2000, 300, 'Kevon', 'sofa'], [1500, 450, 'Leah', 'cabinet'], [900, 180, 'Tariq', 'radio'],
        [750, 150, 'Maya', 'dresser'], [1600, 400, 'Kyle', 'bed'], [250, 50, 'Zara', 'stool'],
        [800, 280, 'Andre', 'bench'], [1200, 240, 'Chloe', 'bookcase'], [500, 175, 'Liam', 'grill'],
        [2000, 500, 'Amina', 'wardrobe'],
      ],
      render([cp, profit, name, item]) {
        const ans = Math.round((profit / cp) * 100);
        return {
          promptHtml: `<p class="q-text">${name} bought a ${item} for $${cp.toFixed(2)} and sold it to make a profit of $${profit.toFixed(2)}. Express the profit as a percent of the cost price.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — (${profit} &divide; ${cp}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [17, 24],
      variants: [
        [3, 5, 5, 8, 'apples'], [4, 7, 5, 8, 'oranges'], [3, 4, 4, 6, 'mangoes'], [2, 3, 5, 7, 'pears'],
        [4, 5, 5, 7, 'plums'], [3, 7, 4, 9, 'apples'], [5, 9, 4, 7, 'oranges'], [6, 10, 5, 9, 'mangoes'],
        [4, 9, 3, 7, 'pears'], [5, 12, 3, 7, 'apples'], [2, 5, 3, 7, 'plums'], [4, 11, 5, 13, 'oranges'],
        [3, 8, 5, 14, 'mangoes'], [6, 11, 4, 7, 'pears'], [5, 6, 4, 5, 'apples'], [3, 10, 4, 13, 'oranges'],
      ],
      render([qA, pA, qB, pB, fruit]) {
        const uA = pA / qA, uB = pB / qB;
        const cheaper = uA < uB ? 'A' : 'B';
        const lcmQty = qA * qB;
        const cA = pA * qB, cB = pB * qA;
        return {
          promptHtml: `<p class="q-text">Vendor A sells ${fruit} at ${qA} for $${pA.toFixed(2)}.<br>Vendor B sells ${fruit} at ${qB} for $${pB.toFixed(2)}.</p>
            <p class="q-text">Which vendor sells cheaper ${fruit}?</p>`,
          diagramHtml: '',
          answer: [`Vendor ${cheaper}`, cheaper],
          solutionHtml: `<b>Answer: Vendor ${cheaper}</b> — For ${lcmQty} ${fruit}: Vendor A charges $${cA.toFixed(2)} ($${uA.toFixed(2)} each) and Vendor B charges $${cB.toFixed(2)} ($${uB.toFixed(2)} each). <b>Vendor ${cheaper}</b> is cheaper.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ['cylinder', 'tall'],
        ['cube', 'std'],
        ['cuboid', 'wide'],
        ['cone', 'up'],
        ['sphere', 'std'],
        ['tri_prism', 'horiz'],
        ['sq_pyramid', 'std'],
        ['tri_pyramid', 'std'],
        ['cylinder', 'wide'],
        ['cuboid', 'tall'],
        ['cone', 'down'],
        ['cube', 'large'],
        ['tri_prism', 'tall'],
        ['sq_pyramid', 'tall'],
        ['pent_prism', 'std'],
        ['hex_prism', 'std'],
      ],
      render([kind, style]) {
        let svg = '', name = '', acc = [];
        if (kind === 'cylinder') {
          name = 'Cylinder'; acc = ['cylinder'];
          const w = style === 'wide' ? 92 : 60, h = style === 'wide' ? 56 : 92;
          const x = 90 - w / 2, y = 18;
          svg = `<ellipse cx="90" cy="${y + 8}" rx="${w / 2}" ry="8" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="${x}" y1="${y + 8}" x2="${x}" y2="${y + h}" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + w}" y1="${y + 8}" x2="${x + w}" y2="${y + h}" stroke="#111" stroke-width="1.5"/>
            <path d="M${x} ${y + h} A${w / 2} 8 0 0 0 ${x + w} ${y + h}" fill="none" stroke="#111" stroke-width="1.5"/>
            <path d="M${x} ${y + h} A${w / 2} 8 0 0 1 ${x + w} ${y + h}" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cube') {
          name = 'Cube'; acc = ['cube'];
          const s = style === 'large' ? 68 : 54, d = style === 'large' ? 24 : 20, x = 52, y = 42;
          svg = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + d}" y1="${y - d}" x2="${x + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x}" y1="${y + s}" x2="${x + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x + d}" y1="${y + s - d}" x2="${x + s + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cuboid') {
          name = 'Cuboid'; acc = ['cuboid', 'rectangular prism'];
          const w = style === 'tall' ? 48 : 94, h = style === 'tall' ? 84 : 46, d = 22;
          const x = 90 - w / 2 - 8, y = style === 'tall' ? 32 : 52;
          svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x},${y} ${x + d},${y - 16} ${x + w + d},${y - 16} ${x + w},${y}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x + w},${y} ${x + w + d},${y - 16} ${x + w + d},${y + h - 16} ${x + w},${y + h}" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + d}" y1="${y - 16}" x2="${x + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x}" y1="${y + h}" x2="${x + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x + d}" y1="${y + h - 16}" x2="${x + w + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cone') {
          name = 'Cone'; acc = ['cone'];
          svg = style === 'down'
            ? `<ellipse cx="90" cy="26" rx="40" ry="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
               <line x1="50" y1="26" x2="90" y2="112" stroke="#111" stroke-width="1.5"/>
               <line x1="130" y1="26" x2="90" y2="112" stroke="#111" stroke-width="1.5"/>`
            : `<line x1="90" y1="16" x2="48" y2="102" stroke="#111" stroke-width="1.5"/>
               <line x1="90" y1="16" x2="132" y2="102" stroke="#111" stroke-width="1.5"/>
               <path d="M48 102 A42 10 0 0 0 132 102" fill="none" stroke="#111" stroke-width="1.5"/>
               <path d="M48 102 A42 10 0 0 1 132 102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'sphere') {
          name = 'Sphere'; acc = ['sphere'];
          svg = `<circle cx="90" cy="64" r="46" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M44 64 A46 14 0 0 0 136 64" fill="none" stroke="#111" stroke-width="1.2"/>
            <path d="M44 64 A46 14 0 0 1 136 64" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'tri_prism') {
          name = 'Triangular prism'; acc = ['triangular prism'];
          svg = style === 'tall'
            ? `<polygon points="56,30 124,30 92,14" fill="#fff" stroke="#111" stroke-width="1.5"/>
               <line x1="56" y1="30" x2="56" y2="106" stroke="#111" stroke-width="1.5"/>
               <line x1="124" y1="30" x2="124" y2="106" stroke="#111" stroke-width="1.5"/>
               <line x1="56" y1="106" x2="124" y2="106" stroke="#111" stroke-width="1.5"/>
               <line x1="92" y1="14" x2="92" y2="90" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
               <line x1="56" y1="106" x2="92" y2="90" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
               <line x1="124" y1="106" x2="92" y2="90" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`
            : `<polygon points="28,98 86,98 57,44" fill="#fff" stroke="#111" stroke-width="1.5"/>
               <polygon points="57,44 121,26 150,80 86,98" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
               <line x1="28" y1="98" x2="92" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
               <line x1="92" y1="80" x2="150" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
               <line x1="92" y1="80" x2="121" y2="26" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'sq_pyramid') {
          name = 'Square-based pyramid'; acc = ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid'];
          const topY = style === 'tall' ? 12 : 28;
          svg = `<line x1="90" y1="${topY}" x2="40" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="112" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="142" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="40" y1="104" x2="112" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="112" y1="104" x2="142" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="70" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="40" y1="104" x2="70" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="70" y1="82" x2="142" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'tri_pyramid') {
          name = 'Triangular-based pyramid'; acc = ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'];
          svg = `<line x1="90" y1="16" x2="42" y2="98" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="16" x2="106" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="16" x2="140" y2="84" stroke="#111" stroke-width="1.5"/>
            <line x1="42" y1="98" x2="106" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="106" y1="110" x2="140" y2="84" stroke="#111" stroke-width="1.5"/>
            <line x1="42" y1="98" x2="140" y2="84" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'pent_prism') {
          name = 'Pentagonal prism'; acc = ['pentagonal prism'];
          svg = `<polygon points="90,14 128,26 116,42 64,42 52,26" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="52" y1="26" x2="52" y2="94" stroke="#111" stroke-width="1.5"/>
            <line x1="64" y1="42" x2="64" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="116" y1="42" x2="116" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="128" y1="26" x2="128" y2="94" stroke="#111" stroke-width="1.5"/>
            <polyline points="52,94 64,110 116,110 128,94" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="52" y1="94" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="128" y1="94" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else {
          name = 'Hexagonal prism'; acc = ['hexagonal prism'];
          svg = `<polygon points="72,16 108,16 130,30 108,44 72,44 50,30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="50" y1="30" x2="50" y2="96" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="44" x2="72" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="108" y1="44" x2="108" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="130" y1="30" x2="130" y2="96" stroke="#111" stroke-width="1.5"/>
            <polyline points="50,96 72,110 108,110 130,96" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="16" x2="72" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="108" y1="16" x2="108" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <polyline points="50,96 72,82 108,82 130,96" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        }
        return {
          promptHtml: `<p class="q-text">Write the name of the solid represented in the drawing.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 128" width="168" height="120" aria-label="3D solid drawing">${svg}</svg>`,
          answer: acc,
          solutionHtml: `<b>Answer: ${name}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [128],
      variants: [
        [40], [125], [30], [140], [55], [110], [25], [150],
        [65], [135], [48], [105], [75], [160], [35], [118],
      ],
      render([deg]) {
        const isSmall = deg < 90;
        const phrase = isSmall ? 'smaller than' : 'larger than';
        const acc = isSmall ? ['smaller than', 'smaller'] : ['larger than', 'larger'];
        const vx = 120, vy = 84, len = 84, ar = 32;
        const rad = (deg * Math.PI) / 180;
        const x2 = vx + len * Math.cos(rad), y2 = vy - len * Math.sin(rad);
        const ax1 = vx + ar, ay1 = vy;
        const ax2 = vx + ar * Math.cos(rad), ay2 = vy - ar * Math.sin(rad);
        return {
          promptHtml: `<p class="q-text">Write the phrase from the box to correctly complete the sentence below.</p>
            <table class="exam-table" style="width:78%;margin:6px auto;">
              <tr><td><b>larger than</b></td><td><b>smaller than</b></td><td><b>the same as</b></td></tr>
            </table>`,
          diagramHtml: `<svg viewBox="0 0 240 104" width="230" height="98" aria-label="Angle of ${deg} degrees">
              <defs><marker id="ag-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="${vx}" y1="${vy}" x2="${vx + len}" y2="${vy}" stroke="#111" stroke-width="1.6"/>
              <line x1="${vx}" y1="${vy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
              <path d="M${ax1} ${ay1} A${ar} ${ar} 0 0 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#ag-a)"/>
            </svg>
            <p class="q-text" style="margin-top:4px;">The angle shown above is ____________ than 90&deg;.</p>`,
          answer: acc,
          solutionHtml: `<b>Answer: ${phrase}</b> — The angle measures about ${deg}&deg;, which is ${isSmall ? 'an acute angle (smaller' : 'an obtuse angle (larger'} than a right angle of 90&deg;).`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [126, 127],
      variants: [
        [0, 1, 'a quarter of a turn', true, 'Adam', 'He', 'he'],
        [1, 1, 'a quarter of a turn', true, 'Maya', 'She', 'she'],
        [2, 1, 'a quarter of a turn', true, 'Kyle', 'He', 'he'],
        [3, 1, 'a quarter of a turn', true, 'Nia', 'She', 'she'],
        [0, 1, 'a quarter of a turn', false, 'Ravi', 'He', 'he'],
        [1, 1, 'a quarter of a turn', false, 'Zara', 'She', 'she'],
        [2, 1, 'a quarter of a turn', false, 'Devon', 'He', 'he'],
        [3, 1, 'a quarter of a turn', false, 'Sonia', 'She', 'she'],
        [0, 2, 'a half turn', true, 'Tariq', 'He', 'he'],
        [1, 2, 'a half turn', false, 'Leah', 'She', 'she'],
        [2, 3, 'a three-quarter turn', true, 'Jaden', 'He', 'he'],
        [3, 3, 'a three-quarter turn', true, 'Amina', 'She', 'she'],
        [0, 3, 'a three-quarter turn', true, 'Caleb', 'He', 'he'],
        [1, 3, 'a three-quarter turn', false, 'Priya', 'She', 'she'],
        [2, 3, 'a three-quarter turn', false, 'Liam', 'He', 'he'],
        [3, 2, 'a half turn', true, 'Kira', 'She', 'she'],
      ],
      render([startIdx, qTurns, turnPhrase, cw, name, Pron, pron], S) {
        const dirs = ['North', 'East', 'South', 'West'];
        const abbr = ['N', 'E', 'S', 'W'];
        const endIdx = ((startIdx + (cw ? qTurns : -qTurns)) % 4 + 4) % 4;
        const ans = dirs[endIdx];
        return {
          promptHtml: `<p class="q-text">${name} is facing ${dirs[startIdx].toLowerCase()}. ${Pron} made ${turnPhrase} in ${cw ? 'a clockwise' : 'an anti-clockwise'} direction. What direction is ${pron} now facing?</p>`,
          diagramHtml: S.compass(dirs[startIdx]),
          answer: [ans, abbr[endIdx]],
          solutionHtml: `<b>Answer: ${ans}</b> — Starting at ${dirs[startIdx]} and turning ${qTurns * 90}&deg; ${cw ? 'clockwise' : 'anti-clockwise'} leads to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [8, 12, 5, 1, 2], [9, 14, 6, 1, 2], [11, 7, 15, 2, 1], [13, 6, 9, 0, 1],
        [7, 16, 10, 1, 0], [12, 8, 14, 2, 1], [15, 9, 6, 0, 2], [6, 13, 8, 1, 0],
        [10, 17, 9, 1, 2], [14, 11, 7, 0, 2], [8, 15, 11, 1, 0], [9, 6, 13, 2, 1],
        [16, 10, 12, 0, 1], [7, 14, 9, 1, 2], [11, 18, 8, 1, 2], [13, 8, 5, 0, 2],
      ],
      render([s1, s2, s3, iA, iB], S) {
        const classes = ['Std. 1', 'Std. 2', 'Std. 3'];
        const counts = [s1, s2, s3];
        const diff = counts[iA] - counts[iB];
        return {
          promptHtml: `<p class="q-text">The tally chart below shows the number of students who own bicycles in each class.</p>
            <table class="exam-table" style="width:88%;margin:6px auto;">
              <tr><th>CLASS</th><th>NUMBER OF STUDENTS</th></tr>
              <tr><td><b>Std. 1</b></td><td style="text-align:left;padding-left:14px;">${S.tally(s1)}</td></tr>
              <tr><td><b>Std. 2</b></td><td style="text-align:left;padding-left:14px;">${S.tally(s2)}</td></tr>
              <tr><td><b>Std. 3</b></td><td style="text-align:left;padding-left:14px;">${S.tally(s3)}</td></tr>
            </table>
            <p class="q-text" style="font-size:13.5px;">${S.tally(5)} represents 5 bicycles.</p>
            <p class="q-text">How many MORE students in ${classes[iA]} owned bicycles than in ${classes[iB]}?</p>`,
          diagramHtml: '',
          answer: diff,
          solutionHtml: `<b>Answer: ${diff}</b> — ${classes[iA]} has ${counts[iA]} students and ${classes[iB]} has ${counts[iB]} students. ${counts[iA]} &minus; ${counts[iB]} = <b>${diff}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [180],
      variants: [
        [[5, 10, 20, 15, 5], 1.5, 'TALLER'],
        [[5, 15, 20, 10, 10], 1.5, 'TALLER'],
        [[10, 15, 25, 10, 5], 1.4, 'TALLER'],
        [[5, 10, 15, 20, 10], 1.5, 'TALLER'],
        [[10, 20, 15, 10, 5], 1.5, 'SHORTER'],
        [[5, 15, 25, 15, 10], 1.5, 'TALLER'],
        [[10, 10, 20, 15, 5], 1.4, 'SHORTER'],
        [[5, 20, 15, 20, 5], 1.5, 'TALLER'],
        [[15, 10, 20, 10, 10], 1.5, 'SHORTER'],
        [[5, 10, 25, 15, 10], 1.6, 'SHORTER'],
        [[10, 15, 20, 15, 10], 1.5, 'TALLER'],
        [[5, 15, 15, 25, 5], 1.5, 'TALLER'],
        [[10, 20, 25, 10, 5], 1.4, 'TALLER'],
        [[5, 10, 20, 20, 10], 1.5, 'TALLER'],
        [[15, 15, 10, 15, 5], 1.5, 'SHORTER'],
        [[5, 25, 15, 10, 10], 1.5, 'TALLER'],
      ],
      render([vals, cutoff, cmp], S) {
        const hs = [1.3, 1.4, 1.5, 1.6, 1.7];
        const cats = hs.map((h, i) => [h.toFixed(1), vals[i]]);
        const ans = hs.reduce((s, h, i) => s + ((cmp === 'TALLER' ? h > cutoff : h < cutoff) ? vals[i] : 0), 0);
        const picked = hs.map((h, i) => ((cmp === 'TALLER' ? h > cutoff : h < cutoff) ? `${vals[i]} (${h.toFixed(1)} m)` : null)).filter(Boolean);
        return {
          promptHtml: `<p class="q-text">The bar chart below shows the heights of the students in a class.</p>`,
          diagramHtml: `${S.barChart('', 'Height (m)', 'Students', cats, 25, 5)}
            <p class="q-text" style="margin-top:6px;">How many students are ${cmp} THAN ${cutoff.toFixed(1)} m?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Strictly ${cmp.toLowerCase()} than ${cutoff.toFixed(1)} m: ${picked.join(' + ')} = <b>${ans}</b> students.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [55, 56, 69],
      variants: [
        [1, 4, 3, 8], [1, 3, 1, 6], [1, 5, 3, 10], [1, 4, 5, 12],
        [1, 2, 1, 6], [1, 3, 4, 9], [1, 5, 7, 15], [1, 4, 1, 8],
        [2, 5, 3, 10], [1, 6, 5, 12], [1, 3, 5, 12], [1, 2, 3, 10],
        [1, 4, 7, 16], [2, 9, 1, 3], [1, 5, 1, 10], [1, 2, 3, 8],
      ],
      render([n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const spent = n1 * (lcm / d1) + n2 * (lcm / d2);
        const saved = lcm - spent;
        const g = gcd(saved, lcm);
        const rn = saved / g, rd = lcm / g;
        return {
          promptHtml: `<p class="q-text">A child spent ${S.frac(n1, d1)} of his allowance on a movie and ${S.frac(n2, d2)} on school supplies. He saves the remainder. What FRACTION of his money did he save?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Total spent = ${n1}/${d1} + ${n2}/${d2} = ${spent}/${lcm}. Remainder saved = 1 &minus; ${spent}/${lcm} = ${saved}/${lcm}${g > 1 ? ` = <b>${rn}/${rd}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [16, 137],
      variants: [
        [3750, 575, 'John', 'Couva'], [2850, 625, 'Mark', 'Chaguanas'], [4120, 790, 'Ravi', 'Arima'],
        [3480, 645, 'Kyle', 'Tunapuna'], [2960, 875, 'Devon', 'San Fernando'], [5240, 485, 'Tariq', 'Sangre Grande'],
        [1875, 950, 'Andre', 'Point Fortin'], [4390, 735, 'Jaden', 'Siparia'], [3165, 860, 'Caleb', 'Princes Town'],
        [2740, 585, 'Liam', 'Rio Claro'], [3625, 495, 'Daryl', 'Scarborough'], [4580, 640, 'Rohan', 'Marabella'],
        [2490, 765, 'Dion', 'Curepe'], [3910, 695, 'Marcus', 'St. Augustine'], [5135, 880, 'Kevon', 'Diego Martin'],
        [2685, 745, 'Anil', 'Penal'],
      ],
      render([d1, d2, name, town]) {
        const ans = d1 + d2;
        return {
          promptHtml: `<p class="q-text">${name} left home and cycled a distance of ${d1} m to ${town}. He cycled a further ${d2} m to his friend&rsquo;s house. What is the TOTAL distance, in m, ${name} cycled?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — ${d1} m + ${d2} m = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [23, 31, 137],
      variants: [
        [3, 21], [4, 24], [5, 35], [2, 18], [3, 27], [4, 36], [5, 45], [6, 42],
        [3, 30], [2, 22], [4, 28], [5, 40], [6, 54], [3, 33], [4, 44], [5, 50],
      ],
      render([gap, dist]) {
        const intervals = dist / gap;
        const ans = intervals + 1;
        return {
          promptHtml: `<p class="q-text">A sports master told a number of children to stand in a line. If they stand ${gap} metres apart and the distance between the first child and the last child is ${dist} metres, how many children were standing in line?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number of ${gap} m spaces = ${dist} &divide; ${gap} = ${intervals}. Adding 1 for the child at the start gives ${intervals} + 1 = <b>${ans} children</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [60, 61],
      variants: [
        [28, 3, 4], [24, 2, 3], [30, 3, 5], [32, 5, 8], [20, 3, 4], [35, 2, 5], [27, 2, 3], [36, 5, 6],
        [16, 3, 4], [40, 3, 8], [25, 4, 5], [18, 5, 6], [24, 5, 8], [42, 2, 7], [32, 3, 4], [45, 4, 5],
      ],
      render([pieces, n, d], S) {
        const ans = (pieces * n) / d;
        return {
          promptHtml: `<p class="q-text">A roll of ribbon is cut into ${pieces} pieces, EACH ${S.frac(n, d)} m long. What was the TOTAL length of ribbon on the roll?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — ${pieces} &times; ${n}/${d} m = (${pieces} &divide; ${d}) &times; ${n} = ${pieces / d} &times; ${n} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'm' },
        { key: 'b', label: '(b)', unit: 'm' },
      ],
      syllabusObj: [82, 83, 88],
      variants: [
        [0.6, 0.75, 12, 'Marcel'], [0.7, 0.55, 10, 'Sonia'], [0.8, 0.65, 14, 'David'],
        [0.9, 0.85, 12, 'Leah'], [0.5, 0.65, 16, 'Tariq'], [0.75, 0.65, 15, 'Nadia'],
        [0.85, 0.75, 12, 'Andre'], [0.65, 0.85, 14, 'Maya'], [0.95, 0.55, 11, 'Kevon'],
        [0.6, 0.85, 10, 'Zara'], [0.8, 0.75, 12, 'Ravi'], [0.7, 0.65, 16, 'Priya'],
        [0.55, 0.7, 12, 'Kyle'], [0.9, 0.6, 15, 'Chloe'], [0.85, 0.65, 14, 'Jaden'],
        [0.65, 0.55, 18, 'Amina'],
      ],
      render([jM, sM, nOutfits, name]) {
        const one = Number((jM + sM).toFixed(2));
        const tot = Number((one * nOutfits).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} makes outfits (jerseys and shorts) for a football team.</p>
            <div style="text-align:center;margin:6px 0;">
              <svg viewBox="0 0 180 156" width="142" height="124" aria-label="Football jersey and shorts">
                <path d="M58 14 L122 14 L152 34 L142 52 L120 42 L120 82 L60 82 L60 42 L38 52 L28 34 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <path d="M74 14 Q90 28 106 14" fill="none" stroke="#111" stroke-width="1.3"/>
                <text x="90" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(32 90 57)">Jersey</text>
                <path d="M62 88 L118 88 L126 144 L96 144 L90 116 L84 144 L54 144 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <line x1="62" y1="95" x2="118" y2="95" stroke="#111" stroke-width="1.1"/>
                <text x="73" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-55 73 124)">Shorts</text>
              </svg>
            </div>
            <p class="q-text">${name} uses ${jM} m of cloth to make 1 jersey and ${sM} m to make 1 pair of shorts.</p>
            <p class="q-text">(a) How much material is needed to make an outfit? <i>(1 mark)</i></p>
            <p class="q-text">(b) How much material is needed to make ${nOutfits} outfits for the football team? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: one, b: tot },
          solutionHtml: `<b>(a) ${one} m</b> — ${jM} m + ${sM} m = <b>${one} m</b>.<br><b>(b) ${tot} m</b> — ${one} m &times; ${nOutfits} = <b>${tot} m</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [25, 31],
      variants: [
        [80, 16], [96, 18], [72, 14], [100, 20], [88, 17], [64, 12], [110, 22], [76, 15],
        [92, 19], [84, 15], [104, 21], [68, 13], [90, 17], [120, 24], [70, 14], [108, 23],
      ],
      render([seats, t4]) {
        const used = t4 * 4;
        const rem = seats - used;
        const t2 = rem / 2;
        return {
          promptHtml: `<p class="q-text">A restaurant can seat ${seats} persons. It has tables that seat either 2 or 4 persons. If there are ${t4} tables that seat 4 persons, how many tables are there that seat 2 persons?</p>`,
          diagramHtml: '',
          answer: t2,
          solutionHtml: `<b>Answer: ${t2}</b> — ${t4} tables &times; 4 persons = ${used} persons. Remaining seats = ${seats} &minus; ${used} = ${rem}. Tables for 2 = ${rem} &divide; 2 = <b>${t2}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [58, 69],
      variants: [
        [120, 8, 5, 4, 'Marlon'], [150, 5, 5, 4, 'Devon'], [180, 6, 5, 3, 'Kevon'],
        [140, 7, 5, 4, 'Ravi'], [160, 8, 5, 3, 'Tariq'], [200, 10, 5, 4, 'Andre'],
        [144, 8, 5, 4, 'Jaden'], [135, 9, 5, 4, 'Liam'], [168, 6, 5, 2, 'Caleb'],
        [180, 9, 5, 4, 'Rohan'], [210, 7, 5, 3, 'Daryl'], [125, 5, 5, 4, 'Marcus'],
        [192, 8, 5, 3, 'Dion'], [160, 10, 6, 4, 'Kyle'], [156, 6, 5, 4, 'Anil'],
        [240, 8, 5, 3, 'John'],
      ],
      render([pay, den, daysWk, wks, name], S) {
        const daily = pay / den;
        const total = daily * daysWk * wks;
        return {
          promptHtml: `<p class="q-text">${name} works for $${pay.toFixed(2)} a day. He spends ${S.frac(1, den)} of this money on transport.</p>
            <p class="q-text">(a) How much does he spend on transport per day? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} works ${daysWk} days each week. How much of his salary is spent on transport in ${wks} weeks? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: daily, b: total },
          solutionHtml: `<b>(a) $${daily.toFixed(2)}</b> — 1/${den} of $${pay} = $${pay} &divide; ${den} = <b>$${daily.toFixed(2)}</b>.<br><b>(b) $${total.toFixed(2)}</b> — ${daysWk} &times; ${wks} = ${daysWk * wks} days; ${daysWk * wks} &times; $${daily} = <b>$${total.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [59, 69],
      variants: [
        [3, 8, 243], [2, 5, 164], [4, 7, 252], [3, 5, 195], [5, 8, 315], [2, 7, 138],
        [3, 7, 228], [5, 6, 365], [4, 9, 216], [3, 4, 276], [5, 9, 340], [2, 9, 126],
        [4, 5, 348], [7, 8, 441], [3, 10, 237], [5, 7, 325],
      ],
      render([num, den, part], S) {
        const onePart = part / num;
        const whole = onePart * den;
        return {
          promptHtml: `<p class="q-text">If ${S.frac(num, den)} of a town&rsquo;s population is ${part} persons, what is the population of the town?</p>`,
          diagramHtml: '',
          answer: whole,
          solutionHtml: `<b>Answer: ${whole}</b> — ${num}/${den} = ${part}, so 1/${den} = ${part} &divide; ${num} = ${onePart}. Whole population = ${onePart} &times; ${den} = <b>${whole}</b> persons.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        [72, 30], [80, 25], [60, 15], [90, 20], [120, 35], [84, 25], [50, 30], [64, 25],
        [110, 20], [75, 40], [96, 25], [140, 15], [68, 25], [85, 20], [150, 30], [48, 25],
      ],
      render([price, disc]) {
        const discAmt = Number(((price * disc) / 100).toFixed(2));
        const pay = Number((price - discAmt).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The diagram below shows the cost of a bottle of vitamins. Senior citizens are given a discount of ${disc}%.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 92" width="194" height="84" aria-label="Vitamin bottle $${price.toFixed(2)}">
            <rect x="44" y="10" width="22" height="10" rx="2" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/>
            <path d="M47 20 L47 28 Q30 34 30 48 L30 78 Q30 84 38 84 L72 84 Q80 84 80 78 L80 48 Q80 34 63 28 L63 20 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="64" y1="24" x2="108" y2="29" stroke="#111" stroke-width="1.2"/>
            <rect x="108" y="19" width="84" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="115" cy="26" r="2.2" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="153" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">$${price.toFixed(2)}</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">How much will a senior citizen pay for a bottle of vitamins?</p>`,
          answer: pay,
          solutionHtml: `<b>Answer: $${pay.toFixed(2)}</b> — Discount = ${disc}% of $${price.toFixed(2)} = $${discAmt.toFixed(2)}. Senior citizen pays $${price.toFixed(2)} &minus; $${discAmt.toFixed(2)} = <b>$${pay.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [146, 150],
      variants: [
        [24, 3, 5, 10], [20, 4, 5, 10], [18, 3, 5, 10], [28, 4, 5, 10],
        [32, 4, 5, 10], [21, 3, 5, 10], [15, 3, 5, 10], [16, 2, 5, 10],
        [27, 3, 5, 10], [36, 4, 5, 10], [14, 2, 5, 10], [30, 5, 5, 10],
        [40, 5, 5, 10], [12, 2, 5, 10], [35, 5, 5, 10], [25, 5, 5, 10],
      ],
      render([area, s1, cols, rows]) {
        const s2 = area / s1;
        const cell = 22, ox = 10, oy = 10;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#333" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#333" stroke-width="0.9"/>`;
        const w = ox * 2 + cols * cell, h = oy * 2 + rows * cell;
        const rx = ox + (s1 < cols ? cell : 0), ry = oy + (s2 < rows ? cell : 0);
        const solSvg = `<svg viewBox="0 0 ${w} ${h}" width="${Math.round(w * 0.72)}" height="${Math.round(h * 0.72)}" style="margin-top:6px;">
          <rect x="${rx}" y="${ry}" width="${s1 * cell}" height="${s2 * cell}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.4"/>
          ${g}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Draw a rectangle on the grid such that the area of the rectangle is ${area} square units and the length of one side is ${s1} units (state the missing side length in the box below).</p>`,
          diagramHtml: `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="${cols} by ${rows} square grid">${g}</svg>`,
          answer: null,
          solutionHtml: `<b>Answer: ${s1} units &times; ${s2} units</b> — Missing side = ${area} &divide; ${s1} = <b>${s2} units</b>. Draw any ${s1}-by-${s2} rectangle on the grid:<div>${solSvg}</div>`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', unit: 'oranges' },
      ],
      syllabusObj: [24, 98],
      variants: [
        [5, 6, 10, 30, 'Bobby', 'Shelly'], [4, 5, 12, 25, 'Mark', 'Nia'],
        [3, 4, 15, 24, 'Devon', 'Maya'], [6, 8, 12, 40, 'Kyle', 'Zara'],
        [5, 7, 15, 35, 'Ravi', 'Sonia'], [4, 6, 16, 36, 'Tariq', 'Leah'],
        [3, 5, 12, 30, 'Andre', 'Chloe'], [5, 8, 20, 40, 'Jaden', 'Priya'],
        [6, 9, 18, 45, 'Caleb', 'Amina'], [4, 7, 8, 28, 'Liam', 'Kira'],
        [5, 9, 10, 45, 'Rohan', 'Nadia'], [3, 7, 9, 28, 'Daryl', 'Tessa'],
        [6, 10, 18, 50, 'Marcus', 'Anika'], [4, 9, 12, 36, 'Dion', 'Shania'],
        [5, 12, 15, 48, 'Kevon', 'Riya'], [8, 10, 24, 50, 'Anil', 'Meera'],
      ],
      render([pQty, pPrice, buyQty, budget, n1, n2]) {
        const ansA = (buyQty / pQty) * pPrice;
        const ansB = (budget / pPrice) * pQty;
        let circles = '';
        for (let r = 0; r < 2; r++) {
          for (let c = 0; c < 7; c++) {
            circles += `<circle cx="${32 + c * 22 + r * 6}" cy="${24 + r * 18}" r="11" fill="#fde68a" stroke="#111" stroke-width="1.2"/>`;
          }
        }
        return {
          promptHtml: `<div style="text-align:center;margin:4px 0 6px;">
              <svg viewBox="0 0 210 86" width="194" height="80" aria-label="Oranges ${pQty} for $${pPrice.toFixed(2)}">
                ${circles}
                <rect x="20" y="52" width="170" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <text x="105" y="70" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${pQty} for $${pPrice.toFixed(2)}</text>
              </svg>
            </div>
            <p class="q-text">Oranges are sold as shown above.</p>
            <p class="q-text">(a) How much will ${n1} pay for ${buyQty} oranges? <i>(1 mark)</i></p>
            <p class="q-text">(b) How many oranges can ${n2} buy with $${budget.toFixed(2)}? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB },
          solutionHtml: `<b>(a) $${ansA.toFixed(2)}</b> — ${buyQty} oranges = ${buyQty / pQty} lots of ${pQty} &rarr; ${buyQty / pQty} &times; $${pPrice.toFixed(2)} = <b>$${ansA.toFixed(2)}</b>.<br><b>(b) ${ansB} oranges</b> — $${budget} &divide; $${pPrice} = ${budget / pPrice} lots &rarr; ${budget / pPrice} &times; ${pQty} = <b>${ansB} oranges</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'people' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [89, 94, 24],
      variants: [
        [280, 85, 12, 150], [240, 75, 15, 140], [300, 80, 14, 160], [260, 65, 12, 180],
        [320, 75, 16, 125], [200, 85, 18, 120], [360, 65, 15, 170], [250, 72, 14, 130],
        [400, 82, 12, 220], [220, 90, 15, 160], [350, 60, 16, 145], [280, 70, 20, 135],
        [300, 95, 12, 190], [240, 85, 14, 150], [320, 65, 15, 180], [260, 80, 18, 140],
      ],
      render([seats, pct, price, late]) {
        const occ = Math.round((seats * pct) / 100);
        const rev = late * price;
        return {
          promptHtml: `<p class="q-text">A cinema has ${seats} seats.</p>
            <p class="q-text">(a) If ${pct}% of the seats were occupied for the early show, how many people were in the cinema? <i>(2 marks)</i></p>
            <p class="q-text">(b) The cost of a ticket is $${price.toFixed(2)}. If ${late} people attended the late show, how much money did the cinema make from the late show? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: occ, b: rev },
          solutionHtml: `<b>(a) ${occ} people</b> — ${pct}% of ${seats} = (${pct}/100) &times; ${seats} = <b>${occ}</b>.<br><b>(b) $${rev.toLocaleString()}</b> — ${late} &times; $${price.toFixed(2)} = <b>$${rev.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'cm' },
        { key: 'b', label: '(b)', unit: 'cm' },
      ],
      syllabusObj: [137, 143],
      variants: [
        [14], [7], [21], [28], [35], [42], [49], [56],
        [63], [70], [3.5], [10.5], [17.5], [24.5], [31.5], [38.5],
      ],
      render([r]) {
        const d = Number((r * 2).toFixed(1));
        const c = Math.round((22 * d) / 7);
        return {
          promptHtml: `<p class="q-text">The radius of a circle is ${r} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 144" width="166" height="132" aria-label="Circle with radius ${r} cm">
              <circle cx="90" cy="72" r="56" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <circle cx="90" cy="72" r="3" fill="#111"/>
              <line x1="90" y1="72" x2="146" y2="72" stroke="#111" stroke-width="1.5"/>
              <text x="118" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${r} cm</text>
            </svg>
            <p class="q-text" style="margin-top:6px;">(a) What is the diameter of the circle? <i>(1 mark)</i></p>
            <p class="q-text">(b) Calculate the circumference of the circle. <i>(2 marks)</i></p>`,
          answer: { a: d, b: c },
          solutionHtml: `<b>(a) ${d} cm</b> — Diameter = 2 &times; radius = 2 &times; ${r} = <b>${d} cm</b>.<br><b>(b) ${c} cm</b> — Using &pi; = 22/7: Circumference = (22/7) &times; ${d} = <b>${c} cm</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        [25, 15, 20, 10, 15], [30, 20, 25, 15, 15], [35, 15, 20, 10, 15], [40, 20, 30, 10, 15],
        [28, 12, 22, 18, 15], [32, 18, 24, 16, 15], [45, 25, 35, 15, 15], [22, 18, 16, 14, 15],
        [30, 15, 25, 10, 12.5], [25, 20, 25, 10, 15], [36, 14, 28, 12, 10], [42, 18, 30, 10, 12],
        [24, 16, 20, 10, 10], [35, 25, 30, 20, 15], [26, 14, 18, 12, 15], [50, 20, 30, 20, 15],
      ],
      render([p1, p2, p3, p4, vat]) {
        const sub = p1 + p2 + p3 + p4;
        const vatAmt = Number(((sub * vat) / 100).toFixed(2));
        const total = Number((sub + vatAmt).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A family went for dinner at a Chinese Restaurant and received the following bill at the end of their meal. A ${vat}% VAT is charged.</p>
            <table class="exam-table" style="width:86%;margin:6px auto;">
              <tr><th style="text-align:left;padding-left:10px;">ITEM</th><th>PRICE</th></tr>
              <tr><td style="text-align:left;padding-left:10px;">1 portion chicken</td><td>$${p1.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:10px;">1 portion chow mein</td><td>$${p2.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:10px;">2 portions fried rice</td><td>$${p3.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:10px;">4 soft drinks</td><td>$${p4.toFixed(2)}</td></tr>
              <tr><td style="text-align:right;padding-right:16px;"><b>VAT ${vat}%</b></td><td><span style="display:inline-block;width:58px;height:18px;border:1px solid #111;"></span></td></tr>
              <tr><td style="text-align:right;padding-right:16px;"><b>TOTAL</b></td><td><span style="display:inline-block;width:58px;height:18px;border:1px solid #111;"></span></td></tr>
            </table>
            <p class="q-text">(a) Calculate the cost of the meal before VAT was charged. <i>(1 mark)</i></p>
            <p class="q-text">(b) Calculate the cost of the meal after VAT was charged. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: sub, b: total },
          solutionHtml: `<b>(a) $${sub.toFixed(2)}</b> — $${p1} + $${p2} + $${p3} + $${p4} = <b>$${sub.toFixed(2)}</b>.<br><b>(b) $${total.toFixed(2)}</b> — ${vat}% VAT = $${vatAmt.toFixed(2)}. Total = $${sub.toFixed(2)} + $${vatAmt.toFixed(2)} = <b>$${total.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        [12000, 3, 8], [10000, 4, 6], [15000, 2, 7], [8000, 3, 9],
        [20000, 3, 5], [14000, 2, 8], [9000, 4, 7], [16000, 3, 6],
        [18000, 2, 9], [11000, 3, 8], [25000, 4, 6], [6000, 5, 8],
        [12500, 2, 8], [15000, 3, 6], [10000, 5, 7], [20000, 2, 9],
      ],
      render([prin, yrs, rate]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const int1 = Math.round((prin * rate) / 100);
        const total = prin + int1 * yrs;
        return {
          promptHtml: `<p class="q-text">Daddy borrows $${fmt(prin)} for ${yrs} years from RBTL Bank. He pays ${rate}% interest per year.</p>
            <p class="q-text">(a) Calculate the interest for 1 year. <i>(2 marks)</i></p>
            <p class="q-text">(b) Calculate the TOTAL amount he has to repay the bank. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: int1, b: total },
          solutionHtml: `<b>(a) $${fmt(int1)}</b> — ${rate}% of $${fmt(prin)} = <b>$${fmt(int1)}</b>.<br><b>(b) $${fmt(total)}</b> — Total interest for ${yrs} years = ${yrs} &times; $${fmt(int1)} = $${fmt(int1 * yrs)}. Total repaid = $${fmt(prin)} + $${fmt(int1 * yrs)} = <b>$${fmt(total)}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        [[3, 3], [3, 8], [8, 8]],
        [[2, 2], [2, 7], [7, 7]],
        [[4, 4], [4, 8], [8, 8]],
        [[2, 2], [2, 6], [6, 6]],
        [[3, 3], [3, 7], [7, 7]],
        [[2, 2], [2, 8], [8, 8]],
        [[4, 4], [4, 9], [9, 9]],
        [[3, 3], [3, 6], [6, 6]],
        [[1, 1], [1, 6], [6, 6]],
        [[3, 3], [3, 9], [9, 9]],
        [[2, 2], [2, 5], [5, 5]],
        [[5, 5], [5, 9], [9, 9]],
        [[2, 2], [2, 8], [6, 6]],
        [[3, 3], [2, 8], [8, 8]],
        [[2, 2], [1, 7], [7, 7]],
        [[3, 3], [4, 8], [8, 8]],
      ],
      render(origPts) {
        const refPts = origPts.map(([c, r]) => [r, c]);
        const cols = 11, rows = 10, cell = 24, ox = 14, oy = 14;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const m1x = ox + 1 * cell, m1y = oy + 1 * cell, m2x = ox + 9 * cell, m2y = oy + 9 * cell;
        const w = ox * 2 + cols * cell + 70, h = oy * 2 + rows * cell;
        return {
          promptHtml: `<p class="q-text">Draw the new position of the triangle after it is flipped about the mirror line (click the 3 vertices of the reflected triangle on the grid).</p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${w} ${h}" width="340" height="260" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="${cols}" data-maxr="${rows}" aria-label="Reflection grid with diagonal mirror line">
            ${g}
            <line x1="${m1x}" y1="${m1y}" x2="${m2x}" y2="${m2y}" stroke="#111" stroke-width="2"/>
            <circle cx="${m1x}" cy="${m1y}" r="3" fill="#111"/>
            <circle cx="${m2x}" cy="${m2y}" r="3" fill="#111"/>
            <text x="${ox + cols * cell + 8}" y="${oy + 8.6 * cell}" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&larr; Mirror line</text>
            <polygon points="${toStr(origPts)}" fill="rgba(148,163,184,0.18)" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(refPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: refPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflecting each vertex across the diagonal mirror line swaps its column and row: ${refPts.map(([c, r]) => `(${c}, ${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)' },
        { key: 'b', label: '(b)', unit: '°' },
      ],
      syllabusObj: [100, 102, 104],
      variants: [
        [100], [104], [108], [110], [112], [116], [120], [124],
        [96], [98], [102], [106], [114], [118], [126], [130],
      ],
      render([angA]) {
        const cx = 110, cy = 96, hs = 18;
        const baseRad = ((270 - angA) / 2) * (Math.PI / 180);
        const tip = Math.min(72, Math.max(44, Math.round(hs * Math.tan(baseRad) * 0.48)));
        const xL = cx - hs, xR = cx + hs, yT = cy - hs, yB = cy + hs;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the net of a solid.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 192" width="210" height="184" aria-label="Net of a square-based pyramid">
              <rect x="${xL}" y="${yT}" width="${hs * 2}" height="${hs * 2}" fill="#fff" stroke="#111" stroke-width="1.4" stroke-dasharray="4,3"/>
              <polygon points="${xL},${yT} ${cx},${yT - tip} ${xR},${yT}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="${xR},${yT} ${xR + tip},${cy} ${xR},${yB}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="${xL},${yB} ${cx},${yB + tip} ${xR},${yB}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="${xL},${yT} ${xL - tip},${cy} ${xL},${yB}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <path d="M${xR + 2} ${yT - 18} A18 18 0 0 1 ${xR + 18} ${yT + 2}" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="${xR + 11}" y="${yT - 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">A</text>
              <text x="${xR + 24}" y="${yT - 20}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${angA}&deg;</text>
              <path d="M${xR + 18} ${yB - 2} A18 18 0 0 1 ${xR + 2} ${yB + 18}" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="${xR + 11}" y="${yB + 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">B</text>
            </svg>
            <p class="q-text">(a) What is the name of the solid? <i>(1 mark)</i></p>
            <p class="q-text">(b) If the angle formed at A is ${angA}&deg;, state the angle formed at B. <i>(1 mark)</i></p>`,
          answer: {
            a: ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid'],
            b: angA,
          },
          solutionHtml: `<b>(a) Square-based pyramid</b> (1 square base and 4 congruent triangular faces).<br><b>(b) ${angA}&deg;</b> — Because all four triangular faces are congruent and meet the square base symmetrically, angle B = angle A = <b>${angA}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: '°' },
        { key: 'b', label: '(b)', unit: '°' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [1, 4], [1, 3], [1, 6], [1, 5], [2, 5], [1, 8], [3, 8], [1, 9],
        [2, 9], [1, 10], [3, 10], [1, 12], [5, 12], [2, 3], [3, 4], [1, 2],
      ],
      render([num, den], S) {
        const angA = Math.round((num / den) * 360);
        const angC = 360 - angA;
        const cx = 90, cy = 82, r = 64, ar = 28;
        const startDeg = -angA / 2;
        const endDeg = angA / 2;
        const toPt = (deg, rad) => [cx + rad * Math.cos((deg * Math.PI) / 180), cy + rad * Math.sin((deg * Math.PI) / 180)];
        const [x1, y1] = toPt(startDeg, r), [x2, y2] = toPt(endDeg, r);
        const [ax1, ay1] = toPt(startDeg, ar), [ax2, ay2] = toPt(endDeg, ar);
        const largeA = angA > 180 ? 1 : 0;
        const largeC = angC > 180 ? 1 : 0;
        return {
          promptHtml: `<p class="q-text">The figure below shows the angles in a circle.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 164" width="166" height="152" aria-label="Angles A and C in a circle">
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.5"/>
              <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.5"/>
              <path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${ar} ${ar} 0 ${largeA} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
              <path d="M${ax2.toFixed(1)} ${ay2.toFixed(1)} A${ar} ${ar} 0 ${largeC} 1 ${ax1.toFixed(1)} ${ay1.toFixed(1)}" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="3,2"/>
              <text x="${cx + 16}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
              <text x="${cx - 18}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
            </svg>
            <p class="q-text">(a) If angle A is ${S.frac(num, den)} of a whole turn, what is the size of angle A in degrees? <i>(1 mark)</i></p>
            <p class="q-text">(b) What is the size of angle C in degrees? <i>(2 marks)</i></p>`,
          answer: { a: angA, b: angC },
          solutionHtml: `<b>(a) ${angA}&deg;</b> — ${num}/${den} &times; 360&deg; = <b>${angA}&deg;</b>.<br><b>(b) ${angC}&deg;</b> — Angles around a point sum to 360&deg;: 360&deg; &minus; ${angA}&deg; = <b>${angC}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'minutes' },
        { key: 'b', label: '(b)', unit: '°' },
      ],
      syllabusObj: [175, 126],
      variants: [
        [10, 20], [10, 15], [10, 25], [10, 30], [10, 35], [10, 40], [10, 45], [10, 10],
        [9, 20], [9, 25], [9, 30], [9, 15], [11, 20], [11, 35], [11, 25], [10, 50],
      ],
      render([startH, durMin], S) {
        const deg = durMin * 6;
        return {
          promptHtml: `<p class="q-text">The clock shows the time when recess ends in a school.</p>`,
          diagramHtml: `${S.analogClock(startH, durMin)}
            <p class="q-text" style="margin-top:6px;">Recess began at ${startH}:00 am.</p>
            <p class="q-text">(a) How many minutes did recess last? <i>(1 mark)</i></p>
            <p class="q-text">(b) Through how many degrees did the long hand move from the start of recess to the end of recess? <i>(2 marks)</i></p>`,
          answer: { a: durMin, b: deg },
          solutionHtml: `<b>(a) ${durMin} minutes</b> — The clock shows ${startH}:${String(durMin).padStart(2, '0')} am, which is <b>${durMin} minutes</b> after ${startH}:00 am.<br><b>(b) ${deg}&deg;</b> — The minute hand turns 360&deg; in 60 minutes (6&deg; per minute): ${durMin} &times; 6&deg; = <b>${deg}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [188, 189],
      variants: [
        [[1.75, 1.00, 2.00, 1.00, 1.00], 'Penny'],
        [[2.25, 1.50, 1.75, 1.25, 1.50], 'Maya'],
        [[1.50, 2.00, 2.50, 1.00, 1.50], 'Nadia'],
        [[3.00, 1.50, 2.25, 1.75, 2.00], 'Sonia'],
        [[1.25, 1.75, 2.00, 1.50, 1.00], 'Zara'],
        [[2.50, 2.00, 1.50, 2.25, 1.75], 'Leah'],
        [[1.80, 1.20, 2.40, 1.60, 2.00], 'Chloe'],
        [[2.10, 1.40, 1.90, 2.10, 1.50], 'Priya'],
        [[1.60, 2.20, 1.80, 1.40, 2.00], 'Amina'],
        [[3.25, 2.00, 1.75, 2.50, 1.50], 'Kira'],
        [[1.45, 1.55, 2.00, 1.25, 1.75], 'Tessa'],
        [[2.75, 1.25, 2.50, 1.50, 2.00], 'Anika'],
        [[1.90, 1.10, 2.30, 1.70, 1.50], 'Shania'],
        [[2.40, 1.60, 2.00, 2.80, 1.20], 'Riya'],
        [[1.35, 1.65, 2.25, 1.75, 1.50], 'Meera'],
        [[2.60, 1.90, 2.10, 1.40, 2.50], 'Lisa'],
      ],
      render([vals, name]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const sum = Number(vals.reduce((a, b) => a + b, 0).toFixed(2));
        const mean = Number((sum / 5).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The table below shows the money ${name} saved for a week.</p>
            <table class="exam-table" style="width:74%;margin:6px auto;">
              <tr><th>Day of the week</th><th>Amount</th></tr>
              ${days.map((d, i) => `<tr><td style="text-align:left;padding-left:14px;">${d}</td><td>$${vals[i].toFixed(2)}</td></tr>`).join('')}
            </table>
            <p class="q-text">Calculate her mean savings per day.</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: $${mean.toFixed(2)}</b> — Total saved = $${sum.toFixed(2)}. Mean = $${sum.toFixed(2)} &divide; 5 = <b>$${mean.toFixed(2)}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'stamps' },
        { key: 'b', label: '(b)', unit: 'stamps' },
      ],
      syllabusObj: [95],
      variants: [
        [125, 20, 40, 'Marvin', 'Jerome'],
        [150, 20, 25, 'Devon', 'Kyle'],
        [200, 25, 40, 'Ravi', 'Tariq'],
        [160, 25, 20, 'Andre', 'Jaden'],
        [250, 20, 30, 'Caleb', 'Liam'],
        [180, 10, 50, 'Rohan', 'Daryl'],
        [240, 25, 20, 'Marcus', 'Dion'],
        [300, 30, 40, 'Kevon', 'Anil'],
        [120, 25, 40, 'John', 'Mark'],
        [200, 15, 20, 'David', 'Peter'],
        [150, 40, 20, 'Aaron', 'Jason'],
        [250, 40, 50, 'Sean', 'Ryan'],
        [180, 20, 25, 'Kevin', 'Brian'],
        [200, 30, 50, 'Justin', 'Tyler'],
        [225, 20, 25, 'Nathan', 'Owen'],
        [160, 50, 40, 'Daniel', 'Samuel'],
      ],
      render([orig, p1, p2, n1, n2]) {
        const sold = Math.round((orig * p1) / 100);
        const rem1 = orig - sold;
        const gave = Math.round((rem1 * p2) / 100);
        const left = rem1 - gave;
        const pctLeft = Math.round(((100 - p1) * (100 - p2)) / 100);
        return {
          promptHtml: `<p class="q-text">${n1} sold ${p1}% of his stamps from his stamp collection. He gave his friend ${n2} ${p2}% of the remainder. ${n1} remained with ${left} stamps.</p>
            <p class="q-text">(a) Calculate how many stamps ${n1} had at the beginning. <i>(3 marks)</i></p>
            <p class="q-text">(b) How many stamps did ${n2} receive from ${n1}? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: orig, b: gave },
          solutionHtml: `<b>(a) ${orig} stamps</b> — After selling ${p1}%, ${100 - p1}% remained. After giving away ${p2}% of the remainder, ${n1} kept ${100 - p2}% of ${100 - p1}% = ${pctLeft}% of the collection. Since ${pctLeft}% = ${left}, 100% = (${left} &divide; ${pctLeft}) &times; 100 = <b>${orig} stamps</b>.<br><b>(b) ${gave} stamps</b> — Remainder after sale = ${orig} &minus; ${sold} = ${rem1}. ${n2} received ${p2}% of ${rem1} = <b>${gave} stamps</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'm' },
        { key: 'b', label: '(b)', unit: 'times' },
        { key: 'c', label: '(c)', unit: 'm²' },
      ],
      syllabusObj: [138, 143, 150, 155],
      variants: [
        [80, 45, 1, 'Junior'], [65, 35, 1, 'Devon'], [70, 55, 1, 'Kyle'], [75, 25, 1, 'Ravi'],
        [90, 35, 1, 'Tariq'], [60, 40, 1, 'Andre'], [85, 40, 1, 'Jaden'], [95, 30, 1, 'Caleb'],
        [100, 25, 1, 'Liam'], [120, 80, 2, 'Rohan'], [90, 60, 1.5, 'Daryl'], [110, 40, 1.5, 'Marcus'],
        [80, 20, 1, 'Dion'], [150, 100, 2, 'Kevon'], [70, 30, 1, 'Anil'], [105, 45, 1.5, 'John'],
      ],
      render([L, W, km, name]) {
        const perim = 2 * (L + W);
        const targetM = Math.round(km * 1000);
        const laps = targetM / perim;
        const area = L * W;
        return {
          promptHtml: `<p class="q-text">${name} walks around a rectangular shaped field. The length of the field is ${L} m and the width is ${W} m.</p>
            <p class="q-text">(a) What distance did ${name} walk if he went around the field once? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many times must ${name} walk around the field to cover ${km} km? <i>(2 marks)</i></p>
            <p class="q-text">(c) Calculate the area of the field in m<sup>2</sup>. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: perim, b: laps, c: area },
          solutionHtml: `<b>(a) ${perim} m</b> — Perimeter = 2 &times; (${L} + ${W}) = 2 &times; ${L + W} = <b>${perim} m</b>.<br><b>(b) ${laps} times</b> — ${km} km = ${targetM} m; ${targetM} &divide; ${perim} = <b>${laps} times</b>.<br><b>(c) ${area.toLocaleString()} m&sup2;</b> — Area = ${L} &times; ${W} = <b>${area.toLocaleString()} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'free DVDs' },
        { key: 'b', label: '(b)', unit: 'DVDs' },
        { key: 'c', label: '(c)', prefix: '$' },
      ],
      syllabusObj: [25, 31, 97],
      variants: [
        [5, 1, 10, 100, 30, 'Daniel'], [4, 1, 12, 96, 25, 'Mark'], [5, 1, 15, 150, 24, 'Ravi'],
        [3, 1, 10, 90, 28, 'Kyle'], [4, 1, 15, 180, 30, 'Devon'], [5, 1, 12, 180, 36, 'Tariq'],
        [3, 1, 20, 120, 20, 'Andre'], [5, 1, 8, 120, 24, 'Jaden'], [4, 1, 10, 120, 35, 'Caleb'],
        [6, 1, 10, 120, 28, 'Liam'], [5, 1, 20, 200, 42, 'Rohan'], [4, 1, 25, 200, 20, 'Daryl'],
        [3, 1, 15, 135, 32, 'Marcus'], [5, 1, 14, 140, 18, 'Dion'], [4, 1, 8, 96, 40, 'Kevon'],
        [6, 1, 12, 144, 35, 'Anil'],
      ],
      render([buyN, freeN, price, spend, friendTot, name]) {
        const paid = spend / price;
        const free = Math.floor(paid / buyN) * freeN;
        const total = paid + free;
        const bundle = buyN + freeN;
        const fBundles = friendTot / bundle;
        const fSpend = fBundles * buyN * price;
        let discs = '';
        for (let i = 0; i < buyN; i++) {
          const cx = 36 + i * 24;
          discs += `<circle cx="${cx}" cy="56" r="16" fill="#fff" stroke="#111" stroke-width="1.3"/><circle cx="${cx}" cy="56" r="5" fill="#fff" stroke="#111" stroke-width="1.1"/>`;
        }
        const ax = 36 + (buyN - 1) * 24 + 22;
        discs += `<line x1="${ax}" y1="56" x2="${ax + 26}" y2="56" stroke="#111" stroke-width="1.6"/>
          <polyline points="${ax + 20},51 ${ax + 26},56 ${ax + 20},61" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="${ax + 48}" cy="56" r="16" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="${ax + 48}" cy="56" r="5" fill="#fff" stroke="#111" stroke-width="1.1"/>`;
        const boxW = ax + 78;
        return {
          promptHtml: `<div style="text-align:center;margin:4px 0 8px;">
              <div style="font-weight:700;font-size:14.5px;margin-bottom:4px;">DVD SALE</div>
              <svg viewBox="0 0 ${boxW} 84" width="${Math.min(280, boxW)}" height="80" aria-label="Buy ${buyN} and Get ${freeN} Free">
                <rect x="4" y="4" width="${boxW - 8}" height="76" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <text x="${boxW / 2}" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Buy ${buyN} and Get ${freeN} Free</text>
                ${discs}
              </svg>
            </div>
            <p class="q-text">DVDs cost $${price.toFixed(2)} each.<br>${name} purchased $${spend.toFixed(2)} worth of DVDs.</p>
            <p class="q-text">(a) How many <b>free</b> DVDs did he get? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many DVDs did he get <b>altogether</b> for his $${spend.toFixed(2)}? <i>(1 mark)</i></p>
            <p class="q-text">(c) ${name}&rsquo;s friend also bought DVDs on sale. He received ${friendTot} DVDs; how much money did he spend? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: free, b: total, c: fSpend },
          solutionHtml: `<b>(a) ${free} free DVDs</b> — $${spend} &divide; $${price} = ${paid} DVDs bought; ${paid} &divide; ${buyN} = <b>${free} free</b>.<br><b>(b) ${total} DVDs</b> — ${paid} + ${free} = <b>${total} DVDs</b>.<br><b>(c) $${fSpend.toFixed(2)}</b> — Each set of ${bundle} DVDs (${buyN} paid + ${freeN} free) costs ${buyN} &times; $${price} = $${buyN * price}. ${friendTot} &divide; ${bundle} = ${fBundles} sets &rarr; ${fBundles} &times; $${buyN * price} = <b>$${fSpend.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'cm³' },
        { key: 'b', label: '(b)', unit: 'litres' },
        { key: 'c', label: '(c)', unit: 'cm' },
      ],
      syllabusObj: [158, 160, 162],
      variants: [
        [80, 50, 30, 20], [60, 50, 40, 25], [100, 40, 30, 18], [50, 40, 35, 20],
        [80, 40, 25, 15], [90, 50, 40, 24], [70, 50, 30, 18], [60, 40, 25, 15],
        [100, 50, 40, 28], [80, 60, 25, 15], [50, 50, 40, 26], [75, 40, 30, 20],
        [90, 40, 35, 25], [80, 50, 45, 30], [60, 50, 30, 16], [100, 60, 30, 22],
      ],
      render([L, W, H, wH]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const vol = L * W * H;
        const litres = vol / 1000;
        const poured = L * W * wH;
        return {
          promptHtml: `<p class="q-text">An aquarium measures ${L} cm by ${W} cm by ${H} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 280 120" width="262" height="112" aria-label="Aquarium ${L} cm by ${W} cm by ${H} cm">
              <polygon points="30,36 168,36 220,16 82,16" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <polygon points="168,36 220,16 220,66 168,86" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
              <rect x="30" y="36" width="138" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <text x="99" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} cm</text>
              <text x="206" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} cm</text>
              <text x="230" y="46" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${H} cm</text>
            </svg>
            <p class="q-text">(a) Calculate in cm<sup>3</sup> the volume of the aquarium. <i>(2 marks)</i></p>
            <p class="q-text">(b) How many LITRES of water are needed to fill the aquarium? <i>(1 mark)</i></p>
            <p class="q-text">(c) What is the HEIGHT of water in the aquarium when ${fmt(poured)} cm<sup>3</sup> are poured into it? <i>(2 marks)</i></p>`,
          answer: { a: vol, b: litres, c: wH },
          solutionHtml: `<b>(a) ${fmt(vol)} cm&sup3;</b> — ${L} &times; ${W} &times; ${H} = <b>${fmt(vol)} cm&sup3;</b>.<br><b>(b) ${litres} litres</b> — 1 litre = 1 000 cm&sup3;, so ${fmt(vol)} &divide; 1 000 = <b>${litres} litres</b>.<br><b>(c) ${wH} cm</b> — Base area = ${L} &times; ${W} = ${fmt(L * W)} cm&sup2;; Height = ${fmt(poured)} &divide; ${fmt(L * W)} = <b>${wH} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Triangle type' },
        { key: 'b', label: '(b) Smallest to largest' },
        { key: 'c', label: '(c) Lines of symmetry (self-check)' },
      ],
      syllabusObj: [115, 116, 124],
      variants: [
        [[80, 50, 50], 'Isosceles', ['isosceles', 'isosceles triangle'], ['x', 'z', 'y'], 'y, z, x', 'equilateral'],
        [[60, 60, 60], 'Equilateral', ['equilateral', 'equilateral triangle'], ['a', 'b', 'c'], 'c, b, a', 'equilateral'],
        [[90, 55, 35], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['p', 'q', 'r'], 'r, q, p', 'isosceles'],
        [[100, 40, 40], 'Isosceles', ['isosceles', 'isosceles triangle'], ['m', 'n', 'k'], 'k, n, m', 'equilateral'],
        [[85, 55, 40], 'Scalene', ['scalene', 'scalene triangle'], ['u', 'v', 'w'], 'w, v, u', 'isosceles'],
        [[70, 55, 55], 'Isosceles', ['isosceles', 'isosceles triangle'], ['d', 'e', 'f'], 'f, e, d', 'equilateral'],
        [[90, 60, 30], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['s', 't', 'r'], 'r, t, s', 'equilateral'],
        [[110, 35, 35], 'Isosceles', ['isosceles', 'isosceles triangle'], ['g', 'h', 'j'], 'j, h, g', 'isosceles'],
        [[75, 65, 40], 'Scalene', ['scalene', 'scalene triangle'], ['a', 'c', 'b'], 'b, c, a', 'equilateral'],
        [[40, 70, 70], 'Isosceles', ['isosceles', 'isosceles triangle'], ['x', 'y', 'z'], 'z, y, x', 'isosceles'],
        [[90, 50, 40], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['k', 'm', 'n'], 'n, m, k', 'equilateral'],
        [[50, 65, 65], 'Isosceles', ['isosceles', 'isosceles triangle'], ['p', 'r', 'q'], 'q, r, p', 'equilateral'],
        [[105, 45, 30], 'Scalene', ['scalene', 'scalene triangle'], ['c', 'a', 'b'], 'b, a, c', 'isosceles'],
        [[120, 30, 30], 'Isosceles', ['isosceles', 'isosceles triangle'], ['e', 'd', 'f'], 'f, d, e', 'equilateral'],
        [[90, 65, 25], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['v', 'u', 'w'], 'w, u, v', 'isosceles'],
        [[30, 75, 75], 'Isosceles', ['isosceles', 'isosceles triangle'], ['n', 'p', 'm'], 'm, p, n', 'equilateral'],
      ],
      render([[topA, leftA, rightA], triName, triAcc, [obtL, medL, smlL], ordSample, symKind]) {
        const ordRegex = new RegExp(`^\\s*${smlL}[\\s,<]+${medL}[\\s,<]+${obtL}\\s*$`, 'i');
        const symDesc = symKind === 'equilateral'
          ? 'The lengths of all sides of the triangle are equal.'
          : 'Two sides of the triangle are equal in length (isosceles triangle).';
        const symCount = symKind === 'equilateral' ? 3 : 1;
        const symSolSvg = symKind === 'equilateral'
          ? `<svg viewBox="0 0 150 118" width="128" height="100" style="margin-top:6px;">
              <polygon points="75,14 22,104 128,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <line x1="75" y1="6" x2="75" y2="112" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
              <line x1="16" y1="108" x2="108" y2="54" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
              <line x1="134" y1="108" x2="42" y2="54" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            </svg>`
          : `<svg viewBox="0 0 150 118" width="128" height="100" style="margin-top:6px;">
              <polygon points="75,10 34,104 116,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <line x1="75" y1="4" x2="75" y2="112" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            </svg>`;
        const triC = symKind === 'equilateral'
          ? '<polygon points="75,14 22,104 128,104" fill="#fff" stroke="#111" stroke-width="1.6"/>'
          : '<polygon points="75,10 34,104 116,104" fill="#fff" stroke="#111" stroke-width="1.6"/>';
        return {
          promptHtml: `<div style="text-align:center;margin:4px 0;">
              <svg viewBox="0 0 180 96" width="166" height="88" aria-label="Triangle A with angles ${topA}, ${leftA}, ${rightA}">
                <polygon points="90,10 26,86 154,86" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <text x="90" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${topA}&deg;</text>
                <text x="53" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${leftA}&deg;</text>
                <text x="127" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${rightA}&deg;</text>
                <text x="90" y="62" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
              </svg>
            </div>
            <p class="q-text">(a) Write the name of the type of triangle labelled A. <i>(1 mark)</i></p>
            <p class="q-text">(b)</p>
            <div style="text-align:center;margin:2px 0;">
              <svg viewBox="0 0 260 66" width="246" height="62" aria-label="Obtuse triangle with angles ${obtL}, ${medL}, ${smlL}">
                <polygon points="18,12 66,54 244,54" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <text x="38" y="25" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${medL}</text>
                <text x="68" y="48" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${obtL}</text>
                <text x="188" y="50" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${smlL}</text>
              </svg>
            </div>
            <p class="q-text">Angles <i>${obtL}</i>, <i>${medL}</i> and <i>${smlL}</i> are shown on the triangle. Arrange the angles in order of size starting from the SMALLEST. <i>(2 marks)</i></p>
            <p class="q-text">(c) ${symDesc}</p>
            <div style="text-align:center;margin:4px 0;">
              <svg viewBox="0 0 150 116" width="132" height="102" aria-label="Triangle for lines of symmetry">${triC}</svg>
            </div>
            <p class="q-text">Draw ALL the lines of symmetry on the triangle (write how many lines in box (c) and self-check). <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: triAcc, b: [ordRegex], c: null },
          sampleText: { b: ordSample },
          solutionHtml: `<b>(a) ${triName} triangle</b> (angles ${topA}&deg;, ${leftA}&deg;, ${rightA}&deg;).<br><b>(b) ${ordSample}</b> — <i>${smlL}</i> is the narrowest acute angle, <i>${medL}</i> is a wider acute angle, and <i>${obtL}</i> is obtuse (&gt; 90&deg;).<br><b>(c) ${symCount} line${symCount === 1 ? '' : 's'} of symmetry:</b><div>${symSolSvg}</div>`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)' },
        { key: 'b', label: '(b)' },
        { key: 'c', label: '(c)', unit: 'students' },
      ],
      syllabusObj: [180, 47, 58],
      variants: [
        [144, 108, 72, 60], [150, 90, 60, 48], [135, 90, 90, 40], [160, 80, 60, 54],
        [150, 102, 72, 90], [140, 100, 90, 60], [120, 108, 72, 42], [144, 96, 60, 48],
        [162, 90, 72, 50], [132, 108, 60, 42], [156, 84, 72, 45], [150, 90, 75, 40],
        [144, 114, 60, 60], [126, 90, 90, 40], [168, 84, 72, 50], [140, 90, 90, 45],
      ],
      render([dTV, dRead, dGames, totStud]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const dCric = 360 - dTV - dRead - dGames;
        const g = gcd(dGames, 360);
        const fn = dGames / g, fd = 360 / g;
        const cricStud = Math.round((dCric / 360) * totStud);

        // Draw dynamic 4-sector pie chart starting at -45 deg (clockwise: TV, Reading, Cricket, Games)
        const cx = 130, cy = 112, r = 92;
        const sectors = [
          { name: 'Watching television', deg: dTV, showDeg: true, lines: ['Watching', 'television'] },
          { name: 'Reading', deg: dRead, showDeg: true, lines: ['Reading'] },
          { name: 'Playing cricket', deg: dCric, showDeg: false, lines: ['Playing', 'cricket'] },
          { name: 'Playing computer games', deg: dGames, showDeg: true, lines: ['Playing', 'computer', 'games'] },
        ];
        let cur = -52, paths = '', labels = '';
        sectors.forEach((sec) => {
          const a1 = (cur * Math.PI) / 180;
          const a2 = ((cur + sec.deg) * Math.PI) / 180;
          const mid = ((cur + sec.deg / 2) * Math.PI) / 180;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const lg = sec.deg > 180 ? 1 : 0;
          paths += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${lg} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          if (sec.showDeg) {
            const dx = cx + 28 * Math.cos(mid), dy = cy + 28 * Math.sin(mid) + 4;
            labels += `<text x="${dx.toFixed(1)}" y="${dy.toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${sec.deg}&deg;</text>`;
          }
          const lx = cx + 62 * Math.cos(mid), ly = cy + 62 * Math.sin(mid);
          sec.lines.forEach((ln, idx) => {
            const off = (idx - (sec.lines.length - 1) / 2) * 12;
            labels += `<text x="${lx.toFixed(1)}" y="${(ly + off + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${ln}</text>`;
          });
          cur += sec.deg;
        });

        return {
          promptHtml: `<p class="q-text">The pie chart below shows the favourite leisure time activities of students in a class.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 224" width="248" height="214" aria-label="Pie chart of favourite leisure time activities">
              ${paths}${labels}
            </svg>
            <p class="q-text">(a) Which leisure time activity do MOST pupils engage in? <i>(1 mark)</i></p>
            <p class="q-text">(b) What FRACTION of the class prefers to play computer games? <i>(1 mark)</i></p>
            <p class="q-text">(c) There are ${totStud} students in the class. How many students prefer to play cricket? <i>(3 marks)</i></p>`,
          answer: {
            a: ['watching television', 'watching tv', 'television', 'tv'],
            b: { str: `${fn}/${fd}`, dec: fn / fd },
            c: cricStud,
          },
          solutionHtml: `<b>(a) Watching television</b> (largest sector: ${dTV}&deg;).<br><b>(b) ${fn}/${fd}</b> — ${dGames}&deg; / 360&deg; = <b>${fn}/${fd}</b>.<br><b>(c) ${cricStud} students</b> — Cricket angle = 360&deg; &minus; (${dTV}&deg; + ${dRead}&deg; + ${dGames}&deg;) = ${dCric}&deg;. Students = (${dCric}/360) &times; ${totStud} = <b>${cricStud} students</b>.`,
        };
      },
    },
  ],
};
