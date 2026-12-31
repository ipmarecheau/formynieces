/**
 * ============================================================================
 * T&T SEA 2002 Mathematics (T & T - SEA/2002 - 1) — Declarative Paper Spec
 * 50 Questions | 100 Marks (Sec I: 12×1m, Sec II: 26×2m, Sec III: 12×3m)
 * 16 Versions per Question (Original 2002 Exam + 15 Distinct Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2002,
  code: 'T & T - SEA/2002 - 1',
  title: 'T&T SEA 2002 Mathematics',
  durationMinutes: 75,
  startPageNum: 1,
  questions: [
    // ========================== SECTION I (Q1–Q12, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['seven hundred and twelve thousand, three hundred and thirty-five', 712335],
        ['four hundred and twenty-five thousand, six hundred and eighteen', 425618],
        ['eight hundred and six thousand, four hundred and ninety-two', 806492],
        ['three hundred and fifty thousand, seven hundred and four', 350704],
        ['six hundred and nineteen thousand, two hundred and eighty-one', 619281],
        ['nine hundred and forty-three thousand, one hundred and sixty-seven', 943167],
        ['two hundred and eighty thousand, five hundred and thirty-nine', 280539],
        ['five hundred and seventy-four thousand, eight hundred and twelve', 574812],
        ['one hundred and sixty-eight thousand, nine hundred and forty-five', 168945],
        ['seven hundred and five thousand, two hundred and sixty-three', 705263],
        ['four hundred and ninety-one thousand, three hundred and eight', 491308],
        ['eight hundred and thirty-seven thousand, six hundred and fifty', 837650],
        ['six hundred and two thousand, four hundred and seventy-six', 602476],
        ['three hundred and eighty-nine thousand, one hundred and twenty-four', 389124],
        ['nine hundred and fifteen thousand, seven hundred and eighty-three', 915783],
        ['two hundred and forty-six thousand, nine hundred and eleven', 246911],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures, ${words}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Thousands period + ones period = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [76],
      variants: [
        ['635.42', 4, 'tenths'],
        ['482.37', 3, 'tenths'],
        ['519.86', 6, 'hundredths'],
        ['724.59', 5, 'tenths'],
        ['361.28', 8, 'hundredths'],
        ['845.73', 7, 'tenths'],
        ['290.64', 4, 'hundredths'],
        ['157.92', 9, 'tenths'],
        ['936.15', 5, 'hundredths'],
        ['478.26', 2, 'tenths'],
        ['612.83', 3, 'hundredths'],
        ['354.61', 6, 'tenths'],
        ['783.49', 9, 'hundredths'],
        ['249.17', 1, 'tenths'],
        ['865.32', 2, 'hundredths'],
        ['528.74', 7, 'tenths'],
      ],
      render([numStr, digit, place], S) {
        const words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
        const den = place === 'tenths' ? 10 : 100;
        const decStr = place === 'tenths' ? `0.${digit}` : `0.0${digit}`;
        const shortDec = decStr.slice(1);
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(digit, den);
        const red = `${digit / g}/${den / g}`;
        const singular = place === 'tenths' ? 'tenth' : 'hundredth';
        const accepted = [
          decStr, shortDec, `${digit}/${den}`, red,
          `${digit} ${place}`, `${words[digit]} ${place}`,
          `${digit} ${singular}`, `${words[digit]} ${singular}`,
        ];
        return {
          promptHtml: `<p class="q-text">What is the value of the digit ${digit} in the number ${numStr}?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${decStr}</b> (or ${S.frac(digit, den)} or ${digit} ${place}) — The digit <b>${digit}</b> is in the ${place} column.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [71, 92],
      variants: [
        [1, 4, 0.25, 25], [3, 4, 0.75, 75], [1, 2, 0.5, 50], [1, 5, 0.2, 20],
        [2, 5, 0.4, 40], [3, 5, 0.6, 60], [4, 5, 0.8, 80], [1, 10, 0.1, 10],
        [3, 10, 0.3, 30], [7, 10, 0.7, 70], [9, 10, 0.9, 90], [1, 8, 0.125, 12.5],
        [3, 8, 0.375, 37.5], [5, 8, 0.625, 62.5], [7, 8, 0.875, 87.5], [1, 20, 0.05, 5],
      ],
      render([num, den, dec, pct], S) {
        return {
          promptHtml: `<p class="q-text">Complete the table below.</p>
            <table class="exam-table" style="width:78%;">
              <tr><th>Common<br>Fraction</th><th>Decimal<br>Fraction</th><th>Percentage</th></tr>
              <tr><td>${S.frac(num, den)}</td><td></td><td>${pct} %</td></tr>
            </table>`,
          diagramHtml: '',
          answer: dec,
          solutionHtml: `<b>Answer: ${dec}</b> — ${num} &divide; ${den} = ${pct}% &divide; 100 = <b>${dec}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [46],
      variants: [
        [3, 4, 9], [2, 3, 8], [3, 5, 7], [5, 6, 6],
        [4, 7, 5], [5, 8, 4], [7, 9, 5], [2, 5, 9],
        [3, 8, 6], [5, 7, 6], [4, 9, 7], [7, 8, 5],
        [3, 7, 8], [5, 9, 6], [7, 10, 6], [4, 5, 8],
      ],
      render([n, d, k], S) {
        const targetDen = d * k;
        const ans = n * k;
        const box = `<span style="display:inline-block;width:24px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.frac(n, d)} &nbsp;=&nbsp; ${S.frac(box, targetDen)}</p>
            <p class="q-text">State the value of ${box}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${targetDen} &divide; ${d} = ${k}, so ${n} &times; ${k} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [77, 75],
      variants: [
        [7, 5, 2, 1, 9, 3], [4, 8, 3, 6, 2, 4], [6, 2, 9, 4, 5, 3], [8, 3, 4, 7, 1, 4],
        [5, 9, 1, 2, 8, 0], [3, 6, 7, 5, 4, 1], [9, 1, 5, 8, 3, 3], [2, 7, 8, 3, 6, 4],
        [6, 4, 2, 9, 7, 2], [8, 5, 6, 1, 4, 3], [4, 3, 9, 7, 2, 4], [7, 8, 1, 5, 6, 0],
        [5, 2, 4, 8, 9, 1], [9, 6, 3, 4, 1, 3], [3, 7, 5, 2, 8, 4], [6, 1, 8, 9, 3, 2],
      ],
      render([h, t, o, th, hu, blankIdx], S) {
        const digits = [h, t, o, th, hu];
        const labels = ['100', '10', '1', S.frac(1, 10), S.frac(1, 100)];
        const ansMap = [
          { str: '100', dec: 100 },
          { str: '10', dec: 10 },
          { str: '1', dec: 1 },
          { str: '1/10', dec: 0.1 },
          { str: '1/100', dec: 0.01 },
        ];
        const box = `<span style="display:inline-block;width:28px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        const terms = digits.map((d, i) => `(${d} &times; ${i === blankIdx ? box : labels[i]})`);
        const numStr = `${h}${t}${o}.${th}${hu}`;
        const ans = ansMap[blankIdx];
        const altNote = blankIdx >= 3 ? ` (or ${ans.dec})` : '';
        return {
          promptHtml: `<p class="q-text">Write the missing value in the expanded notation below.</p>
            <p class="q-text" style="margin-left:10px;">${numStr} = ${terms.slice(0, 3).join(' + ')} +<br>
            <span style="margin-left:56px;">${terms.slice(3).join(' + ')}</span></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.str}${altNote}</b> — The digit <b>${digits[blankIdx]}</b> has place value <b>${ans.str}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [3, 45], [1, 15], [2, 30], [4, 20],
        [5, 40], [6, 10], [7, 50], [8, 25],
        [9, 35], [10, 5], [11, 55], [12, 15],
        [4, 45], [7, 20], [9, 10], [2, 50],
      ],
      render([h, m], S) {
        const mm = String(m).padStart(2, '0');
        const hh = String(h).padStart(2, '0');
        const h24 = h === 12 ? '00' : String(h + 12);
        const accepted = [
          `${h}:${mm}`, `${hh}:${mm}`, `${h}.${mm}`, `${hh}.${mm}`,
          `${h24}:${mm}`, `${h}:${mm} am`, `${h}:${mm} pm`,
        ];
        return {
          promptHtml: `<p class="q-text">Write, in digital notation, the time shown on the clock.</p>`,
          diagramHtml: S.analogClock(h, m),
          answer: accepted,
          solutionHtml: `<b>Answer: ${h}:${mm}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${mm} minutes).`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'km',
      syllabusObj: [134, 135],
      variants: [
        [3200], [4500], [2750], [6400], [1800], [5250], [7600], [3900],
        [8100], [2450], [4700], [9300], [1250], [6850], [5400], [3650],
      ],
      render([m]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = Number((m / 1000).toFixed(3));
        return {
          promptHtml: `<p class="q-text">Complete this statement.</p>
            <p class="q-text" style="margin-left:14px;">${fmt(m)} metres = _____________ kilometres</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — Since 1 000 m = 1 km, ${fmt(m)} &divide; 1 000 = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'm',
      syllabusObj: [150, 153],
      variants: [
        [22, 10], [18, 9], [25, 12], [16, 11],
        [24, 15], [30, 14], [15, 8], [28, 10],
        [20, 13], [32, 12], [19, 10], [26, 15],
        [21, 12], [14, 9], [35, 12], [27, 10],
      ],
      render([L, W]) {
        const area = L * W;
        const svg = `<svg viewBox="0 0 290 132" width="265" height="122" aria-label="Rectangular garden ${L} m by W m">
          <defs>
            <pattern id="q8-hatch-${L}-${W}" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#555" stroke-width="1"/>
            </pattern>
            <marker id="q8-a1" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q8-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="36" y1="18" x2="226" y2="18" stroke="#111" stroke-width="1.1" marker-start="url(#q8-a1)" marker-end="url(#q8-a2)"/>
          <rect x="108" y="8" width="46" height="18" fill="#fff"/>
          <text x="131" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} m</text>
          <rect x="36" y="30" width="190" height="84" fill="url(#q8-hatch-${L}-${W})" stroke="#111" stroke-width="1.5"/>
          <rect x="36" y="30" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="217" y="30" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="36" y="105" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="217" y="105" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <line x1="238" y1="30" x2="238" y2="114" stroke="#111" stroke-width="1.1" marker-start="url(#q8-a1)" marker-end="url(#q8-a2)"/>
          <text x="246" y="77" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>W</i> m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The length of the rectangular garden shown above is ${L} m and the area is ${area} m<sup>2</sup>. Find, in metres, the width, <i>W</i>, of the garden.</p>`,
          diagramHtml: svg,
          answer: W,
          solutionHtml: `<b>Answer: ${W} m</b> — Width = Area &divide; Length = ${area} &divide; ${L} = <b>${W} m</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [108, 137],
      variants: [
        [22], [18], [26], [14], [30], [24], [16], [28],
        [34], [20], [32], [36], [12], [38], [40], [42],
      ],
      render([d]) {
        const r = d / 2;
        const svg = `<svg viewBox="0 0 156 146" width="146" height="136" aria-label="Circle with diameter ${d} cm">
          <defs>
            <marker id="q9-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q9-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <circle cx="78" cy="73" r="56" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="25" y1="90" x2="131" y2="56" stroke="#111" stroke-width="1.3" marker-start="url(#q9-s)" marker-end="url(#q9-e)"/>
          <circle cx="78" cy="73" r="3" fill="#111"/>
          <text x="78" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">O</text>
          <text x="74" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-17.8 74 64)">${d} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The centre of the circle shown below is O. What is the length of the radius?</p>`,
          diagramHtml: svg,
          answer: r,
          solutionHtml: `<b>Answer: ${r} cm</b> — Radius = Diameter &divide; 2 = ${d} &divide; 2 = <b>${r} cm</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'packets',
      syllabusObj: [64, 67],
      variants: [
        [4, 5], [2, 6], [4, 7], [5, 4], [4, 9], [2, 8], [5, 6], [8, 3],
        [4, 6], [5, 7], [2, 9], [8, 4], [4, 8], [5, 5], [2, 7], [8, 5],
      ],
      render([den, litres], S) {
        const ans = litres * den;
        return {
          promptHtml: `<p class="q-text">How many ${S.frac(1, den)}-litre packets of milk can be filled from a container holding ${litres} litres?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} packets</b> — ${litres} &divide; ${S.frac(1, den)} = ${litres} &times; ${den} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: '°',
      syllabusObj: [114, 129],
      variants: [
        ['tri', ['x', 'y', 'z'], 180, 'scalene'],
        ['tri', ['a', 'b', 'c'], 180, 'acute'],
        ['tri', ['p', 'q', 'r'], 180, 'isosceles'],
        ['tri', ['m', 'n', 'k'], 180, 'right'],
        ['tri', ['d', 'e', 'f'], 180, 'obtuse'],
        ['quad', ['a', 'b', 'c', 'd'], 360, 'trapezium'],
        ['quad', ['p', 'q', 'r', 's'], 360, 'irregular'],
        ['quad', ['w', 'x', 'y', 'z'], 360, 'parallelogram'],
        ['quad', ['m', 'n', 'p', 'q'], 360, 'kite'],
        ['line', ['a', 'b', 'c'], 180, 'three'],
        ['line', ['p', 'q'], 180, 'two'],
        ['line', ['m', 'n', 'r'], 180, 'three2'],
        ['point', ['a', 'b', 'c', 'd'], 360, 'four'],
        ['point', ['p', 'q', 'r'], 360, 'three'],
        ['tri', ['u', 'v', 'w'], 180, 'tall'],
        ['quad', ['e', 'f', 'g', 'h'], 360, 'quad2'],
      ],
      render([kind, lbls, ans, style]) {
        let svg = '';
        if (kind === 'tri') {
          const shapes = {
            scalene: { pts: '30,118 228,118 76,28', pos: [[78, 49], [48, 111], [190, 112]] },
            acute: { pts: '34,118 214,118 118,22', pos: [[118, 48], [56, 110], [186, 110]] },
            isosceles: { pts: '54,118 196,118 125,20', pos: [[125, 48], [72, 110], [176, 110]] },
            right: { pts: '46,118 210,118 46,24', pos: [[58, 52], [62, 108], [176, 110]] },
            obtuse: { pts: '28,118 218,118 168,30', pos: [[160, 52], [62, 111], [196, 110]] },
            tall: { pts: '64,120 186,120 108,18', pos: [[110, 46], [80, 112], [166, 112]] },
          };
          const s = shapes[style] || shapes.scalene;
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Triangle angles">
            <polygon points="${s.pts}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="${s.pos[0][0]}" y="${s.pos[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
            <text x="${s.pos[1][0]}" y="${s.pos[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
            <text x="${s.pos[2][0]}" y="${s.pos[2][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>
          </svg>`;
        } else if (kind === 'quad') {
          const shapes = {
            trapezium: { pts: '64,26 184,26 220,116 32,116', pos: [[74, 46], [174, 46], [196, 108], [54, 108]] },
            irregular: { pts: '48,32 198,22 216,112 34,116', pos: [[62, 50], [182, 42], [196, 104], [52, 108]] },
            parallelogram: { pts: '74,26 222,26 180,116 32,116', pos: [[86, 46], [202, 46], [168, 108], [54, 108]] },
            kite: { pts: '126,16 206,62 126,122 46,62', pos: [[126, 40], [184, 67], [126, 108], [68, 67]] },
            quad2: { pts: '56,24 188,36 218,116 38,108', pos: [[70, 44], [174, 52], [196, 108], [56, 100]] },
          };
          const s = shapes[style] || shapes.trapezium;
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Quadrilateral angles">
            <polygon points="${s.pts}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${lbls.map((l, i) => `<text x="${s.pos[i][0]}" y="${s.pos[i][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${l}</i>&deg;</text>`).join('')}
          </svg>`;
        } else if (kind === 'line') {
          const rays = lbls.length === 2
            ? `<line x1="125" y1="98" x2="178" y2="28" stroke="#111" stroke-width="1.5"/>
               <path d="M98 98 A27 27 0 0 1 152 98" fill="none" stroke="#111" stroke-width="1.1"/>
               <text x="108" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="148" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>`
            : `<line x1="125" y1="98" x2="76" y2="30" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="98" x2="180" y2="34" stroke="#111" stroke-width="1.5"/>
               <path d="M95 98 A30 30 0 0 1 155 98" fill="none" stroke="#111" stroke-width="1.1"/>
               <text x="90" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="125" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="160" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          svg = `<svg viewBox="0 0 250 116" width="236" height="110" aria-label="Angles on a straight line">
            <line x1="26" y1="98" x2="224" y2="98" stroke="#111" stroke-width="1.6"/>
            ${rays}
          </svg>`;
        } else {
          const rays = lbls.length === 4
            ? `<line x1="125" y1="68" x2="125" y2="14" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="188" y2="54" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="160" y2="118" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="64" y2="86" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="148" y="46" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="154" y="88" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="108" y="106" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>
               <text x="88" y="54" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[3]}</i>&deg;</text>`
            : `<line x1="125" y1="68" x2="125" y2="14" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="182" y2="104" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="68" y2="100" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="154" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="118" y="108" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="84" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Angles at a point">${rays}</svg>`;
        }
        const listStr = lbls.length === 2
          ? `<i>${lbls[0]}</i> and <i>${lbls[1]}</i>`
          : lbls.slice(0, -1).map((l) => `<i>${l}</i>`).join(', ') + ` and <i>${lbls[lbls.length - 1]}</i>`;
        const reason = kind === 'tri'
          ? 'The interior angles of any triangle add up to <b>180&deg;</b>.'
          : kind === 'quad'
            ? 'The interior angles of any quadrilateral add up to <b>360&deg;</b>.'
            : kind === 'line'
              ? 'Angles on a straight line add up to <b>180&deg;</b>.'
              : 'Angles around a point add up to <b>360&deg;</b>.';
        return {
          promptHtml: `<p class="q-text">What is the sum of ${listStr}?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — ${reason}`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [[7, 6, 10, 6, 8, 5, 3, 6]],
        [[4, 8, 9, 8, 6, 5, 8, 7]],
        [[9, 5, 7, 9, 10, 4, 9, 6]],
        [[3, 7, 5, 7, 8, 10, 7, 4]],
        [[5, 10, 6, 5, 8, 5, 9, 7]],
        [[8, 4, 6, 4, 9, 7, 4, 10]],
        [[10, 7, 8, 10, 6, 9, 10, 5]],
        [[6, 3, 9, 3, 7, 5, 3, 8]],
        [[8, 7, 9, 7, 5, 6, 7, 4]],
        [[5, 9, 4, 6, 9, 8, 9, 7]],
        [[7, 4, 8, 5, 8, 10, 8, 6]],
        [[9, 6, 5, 6, 4, 8, 6, 7]],
        [[4, 5, 10, 5, 7, 8, 5, 9]],
        [[8, 10, 6, 10, 7, 9, 10, 4]],
        [[6, 8, 4, 7, 4, 9, 4, 5]],
        [[10, 9, 7, 9, 6, 8, 9, 5]],
      ],
      render([scores]) {
        const freq = {};
        scores.forEach((s) => { freq[s] = (freq[s] || 0) + 1; });
        const mode = Number(Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0]);
        return {
          promptHtml: `<p class="q-text">The table below shows the scores of 8 friends in a Mathematics quiz.</p>
            <div class="num-box" style="padding:8px 18px;letter-spacing:0.04em;">${scores.join(', &nbsp; ')}</div>
            <p class="q-text">Write the score representing the mode.</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The score <b>${mode}</b> occurs most often (${freq[mode]} times).`,
        };
      },
    },

    // ========================== SECTION II (Q13–Q38, 2 marks each) ==========================
    {
      id: 'q13', number: 13, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [9037, 3906], [8452, 4769], [7308, 2895], [6549, 3784],
        [9216, 4897], [5874, 3658], [8093, 4568], [7625, 3489],
        [6908, 5297], [9475, 2846], [8139, 3974], [7582, 4639],
        [6347, 5865], [9164, 3758], [8726, 2597], [7904, 4398],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Find the sum of ${fmt(a)} and ${fmt(b)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(a)} + ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [900, 99], [800, 88], [700, 65], [600, 74],
        [500, 89], [1000, 145], [900, 127], [800, 136],
        [700, 98], [600, 119], [500, 67], [1000, 238],
        [900, 245], [800, 94], [700, 152], [600, 86],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">Find the difference between ${fmt(a)} and ${fmt(b)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(a)} &minus; ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [51, 63],
      variants: [
        [2, 2, 3, 5, 1, 4], [1, 1, 2, 4, 2, 3], [2, 1, 2, 3, 1, 5], [1, 2, 3, 5, 2, 5],
        [3, 1, 3, 3, 3, 5], [2, 1, 4, 4, 4, 9], [1, 3, 5, 3, 3, 4], [3, 1, 2, 4, 2, 7],
        [2, 2, 5, 4, 1, 6], [1, 4, 5, 6, 1, 9], [4, 1, 2, 3, 5, 9], [2, 3, 4, 6, 2, 11],
        [3, 1, 5, 5, 5, 8], [1, 3, 4, 7, 3, 7], [2, 1, 3, 8, 4, 7], [3, 3, 4, 6, 2, 5],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const i1 = w1 * d1 + n1;
        const i2 = w2 * d2 + n2;
        const ans = (i1 * i2) / (d1 * d2);
        return {
          promptHtml: `<p class="q-text">Multiply ${S.mixed(w1, n1, d1)} by ${S.mixed(w2, n2, d2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${S.frac(i1, d1)} &times; ${S.frac(i2, d2)} = ${S.frac(i1 * i2, d1 * d2)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [1728, 12], [1568, 14], [1935, 15], [2176, 16],
        [1632, 12], [2028, 13], [2448, 18], [1872, 12],
        [2205, 15], [1792, 14], [2592, 16], [1989, 13],
        [2352, 12], [2688, 14], [2145, 15], [2808, 18],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a / b;
        return {
          promptHtml: `<p class="q-text">Divide ${fmt(a)} by ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${fmt(a)} &divide; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [10, 9], [12, 8], [11, 7], [9, 6],
        [12, 9], [11, 8], [10, 6], [8, 5],
        [12, 5], [11, 9], [9, 4], [10, 7],
        [12, 10], [11, 6], [8, 3], [9, 7],
      ],
      render([a, b]) {
        const ans = a * a - b * b;
        const box = `<span style="display:inline-block;width:26px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a}<sup>2</sup> &minus; ${b}<sup>2</sup> = ${box}</p>
            <p class="q-text">Find the value of ${box}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a}<sup>2</sup> = ${a * a}, ${b}<sup>2</sup> = ${b * b}; ${a * a} &minus; ${b * b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [94, 43],
      variants: [
        [40, 10], [25, 12], [20, 15], [50, 18],
        [30, 12], [60, 18], [75, 24], [40, 16],
        [80, 20], [15, 9], [35, 14], [45, 18],
        [25, 19], [60, 27], [75, 33], [20, 17],
      ],
      render([pct, val]) {
        const ans = (val * 100) / pct;
        return {
          promptHtml: `<p class="q-text">${pct} % of a number, P, is ${val}. What is the value of P?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — If ${pct}% of P = ${val}, then 100% = (${val} &times; 100) &divide; ${pct} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'mixed_number', unit: '%',
      syllabusObj: [44, 90],
      variants: [
        [8, 5, 'eight'], [8, 3, 'eight'], [8, 7, 'eight'], [8, 1, 'eight'],
        [5, 3, 'five'], [5, 2, 'five'], [5, 4, 'five'], [10, 7, 'ten'],
        [10, 3, 'ten'], [10, 9, 'ten'], [4, 3, 'four'], [4, 1, 'four'],
        [20, 7, 'twenty'], [20, 9, 'twenty'], [20, 11, 'twenty'], [20, 13, 'twenty'],
      ],
      render([parts, shaded, word], S) {
        const pct = Number(((shaded / parts) * 100).toFixed(3));
        return {
          promptHtml: `<p class="q-text">The circle is divided into ${word} equal sectors. What percentage of the circle is shaded?</p>`,
          diagramHtml: S.fractionPie(parts, shaded),
          answer: { str: String(pct), dec: pct },
          solutionHtml: `<b>Answer: ${pct}%</b> — ${S.frac(shaded, parts)} &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [48],
      variants: [
        [2, 3, 3, 4], [4, 5, 3, 4], [3, 6, 1, 2], [5, 8, 2, 3],
        [7, 10, 3, 5], [2, 5, 4, 10], [3, 8, 2, 5], [5, 6, 7, 9],
        [4, 7, 3, 5], [6, 9, 2, 3], [7, 8, 5, 6], [3, 5, 5, 8],
        [4, 9, 1, 2], [5, 7, 2, 3], [3, 4, 9, 12], [5, 9, 3, 5],
      ],
      render([n1, d1, n2, d2], S) {
        const lhs = n1 * d2, rhs = n2 * d1;
        const sign = lhs < rhs ? '<' : lhs > rhs ? '>' : '=';
        const signWord = sign === '<' ? 'less than' : sign === '>' ? 'greater than' : 'equal to';
        const circle = `<span style="display:inline-block;width:24px;height:24px;border:1.3px solid #111;border-radius:50%;vertical-align:middle;margin:0 12px;"></span>`;
        return {
          promptHtml: `<p class="q-text">Which ONE of the signs, =, &gt;, &lt;, should be placed in the circle to make the statement correct?</p>
            <p class="q-text" style="margin-left:28px;font-size:17px;">${S.frac(n1, d1)} ${circle} ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: sign,
          solutionHtml: `<b>Answer: ${sign}</b> — Cross-multiplying: ${n1} &times; ${d2} = ${lhs} and ${n2} &times; ${d1} = ${rhs}, so ${S.frac(n1, d1)} is ${signWord} ${S.frac(n2, d2)} (<b>${sign}</b>).`,
        };
      },
    },
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'eggs',
      syllabusObj: [58, 68],
      variants: [
        ['Tom', 2, 1, 6], ['Ravi', 3, 1, 4], ['Asha', 2, 1, 4], ['Devon', 4, 1, 6],
        ['Kerry', 3, 1, 6], ['Maya', 2, 1, 8], ['Andre', 5, 1, 5], ['Sita', 3, 1, 9],
        ['Liam', 4, 1, 8], ['Nadia', 2, 1, 3], ['Jude', 5, 1, 6], ['Tasha', 3, 2, 9],
        ['Kyle', 4, 1, 4], ['Priya', 2, 3, 8], ['Omar', 3, 1, 3], ['Renee', 5, 1, 4],
      ],
      render([name, dozens, num, den], S) {
        const total = dozens * 12;
        const ans = (total * num) / den;
        return {
          promptHtml: `<p class="q-text">${name} bought ${dozens} dozen eggs. ${['Asha','Kerry','Maya','Sita','Nadia','Tasha','Priya','Renee'].includes(name) ? 'She' : 'He'} found that ${S.frac(num, den)} of them were bad. How many eggs were bad?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} eggs</b> — ${dozens} dozen = ${dozens} &times; 12 = ${total} eggs. ${S.frac(num, den)} of ${total} = <b>${ans} eggs</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 86],
      variants: [
        [50, 15], [40, 12], [25, 10], [50, 20],
        [20, 7], [40, 18], [25, 8], [50, 18],
        [20, 9], [40, 10], [50, 24], [25, 11],
        [40, 14], [20, 5], [50, 11], [25, 6],
      ],
      render([total, boys], S) {
        const girls = total - boys;
        const ans = Number((girls / total).toFixed(2));
        return {
          promptHtml: `<p class="q-text">In a class of ${total} pupils, there are ${boys} boys. Write the number of girls in the class as a decimal fraction.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Girls = ${total} &minus; ${boys} = ${girls}. As a decimal: ${S.frac(girls, total)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [2.82, 0.06], [3.36, 0.08], [2.45, 0.05], [4.32, 0.09],
        [2.52, 0.04], [3.78, 0.07], [2.16, 0.06], [4.48, 0.08],
        [3.15, 0.05], [5.04, 0.09], [2.94, 0.07], [3.48, 0.06],
        [1.92, 0.04], [4.16, 0.08], [3.69, 0.09], [2.66, 0.07],
      ],
      render([a, b]) {
        const num = Math.round(a * 100);
        const den = Math.round(b * 100);
        const ans = num / den;
        return {
          promptHtml: `<p class="q-text">Evaluate ${a.toFixed(2)} &divide; ${b.toFixed(2)} .</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both by 100: ${num} &divide; ${den} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'mixed_number', unit: 'litres',
      syllabusObj: [65, 162],
      variants: [
        ['Betty', 4, 8], ['Carla', 3, 6], ['Dion', 2, 8], ['Elena', 6, 8],
        ['Farah', 2, 5], ['Gina', 3, 5], ['Hema', 4, 5], ['Ivan', 3, 4],
        ['Jada', 1, 4], ['Kevon', 3, 8], ['Lana', 5, 8], ['Mona', 2, 4],
        ['Nikhil', 4, 10], ['Paula', 6, 10], ['Rohan', 7, 10], ['Sonia', 5, 10],
      ],
      render([name, litres, boys], S) {
        const gcd = (x, y) => (y ? gcd(y, x % y) : x);
        const g = gcd(litres, boys);
        const n = litres / g, d = boys / g;
        const dec = Number((litres / boys).toFixed(3));
        return {
          promptHtml: `<p class="q-text">${name} shares ${litres} ${litres === 1 ? 'litre' : 'litres'} of soda equally among ${boys} boys. How much soda, in litres, does EACH boy receive?</p>`,
          diagramHtml: '',
          answer: { str: `${n}/${d}`, dec },
          solutionHtml: `<b>Answer: ${S.frac(n, d)} litre (or ${dec} L)</b> — ${litres} &divide; ${boys} = ${S.frac(litres, boys)} = <b>${S.frac(n, d)}</b> (${dec}) litre.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [98, 178],
      variants: [
        [14, 20, 1, 30], [12, 15, 1, 30], [16, 20, 1, 15], [18, 30, 1, 40],
        [10, 15, 1, 45], [20, 25, 1, 15], [15, 20, 2, 0], [18, 20, 1, 30],
        [12, 20, 2, 10], [24, 30, 1, 45], [16, 20, 1, 45], [14, 15, 1, 30],
        [22, 20, 1, 10], [18, 15, 1, 15], [20, 30, 2, 15], [12, 10, 1, 20],
      ],
      render([dist, mins, hrs, remMins]) {
        const totalMins = hrs * 60 + remMins;
        const ans = (dist * totalMins) / mins;
        const timeStr = remMins === 0 ? `${hrs} ${hrs === 1 ? 'hour' : 'hours'}` : `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ${remMins} minutes`;
        return {
          promptHtml: `<p class="q-text">A car travels ${dist} km in ${mins} minutes. How many kilometres will it travel in ${timeStr}, if it travels at the same speed?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — ${timeStr} = ${totalMins} minutes. Distance = ${dist} &times; (${totalMins} &divide; ${mins}) = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [96, 95],
      variants: [
        ['Mr Singh', 'February 5, 2002', 1500, 3, 11],
        ['Ms Ali', 'March 12, 2002', 2000, 2, 9],
        ['Mr Ramkissoon', 'April 8, 2002', 1200, 4, 8],
        ['Mrs Baptiste', 'May 19, 2002', 2500, 3, 6],
        ['Mr Clarke', 'June 4, 2002', 1800, 2, 10],
        ['Ms Persad', 'July 15, 2002', 3000, 3, 7],
        ['Mr Thomas', 'August 22, 2002', 1600, 4, 5],
        ['Mrs Joseph', 'September 10, 2002', 2400, 2, 8],
        ['Mr Mohammed', 'October 3, 2002', 3500, 2, 6],
        ['Ms Charles', 'November 14, 2002', 4000, 3, 5],
        ['Mr Pierre', 'January 20, 2002', 1400, 5, 7],
        ['Mrs Khan', 'February 18, 2002', 2200, 3, 9],
        ['Mr Lewis', 'March 27, 2002', 1500, 4, 12],
        ['Ms Noel', 'April 16, 2002', 2800, 2, 5],
        ['Mr Maharaj', 'May 9, 2002', 3200, 3, 8],
        ['Mrs Gomes', 'June 25, 2002', 1800, 4, 7],
      ],
      render([name, dateStr, principal, years, rate]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const si = (principal * rate * years) / 100;
        const svg = `<svg viewBox="0 0 320 132" width="305" height="126" aria-label="Loan terms slip">
          <path d="M12,10 L308,10 L308,118 L286,106 L264,120 L240,108 L216,120 L192,108 L168,120 L144,108 L120,120 L96,108 L72,120 L48,108 L26,120 L12,110 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="160" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">CITIBANK LOANS DEPARTMENT</text>
          <text x="294" y="47" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5">${dateStr}</text>
          <text x="36" y="69" font-family="Times New Roman, serif" font-size="13.5">Loan Requested</text>
          <text x="184" y="69" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="69" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">$${fmt(principal)}</text>
          <text x="36" y="86" font-family="Times New Roman, serif" font-size="13.5">Time to repay</text>
          <text x="184" y="86" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="86" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${years} years</text>
          <text x="36" y="103" font-family="Times New Roman, serif" font-size="13.5">Rate per annum</text>
          <text x="184" y="103" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="103" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rate} %</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The terms for ${name}'s loan from the Citibank are shown above. Calculate the simple interest ${name} will have to pay.</p>`,
          diagramHtml: svg,
          answer: si,
          solutionHtml: `<b>Answer: $${fmt(si)}</b> — Simple Interest = (P &times; R &times; T) &divide; 100 = ($${fmt(principal)} &times; ${rate} &times; ${years}) &divide; 100 = <b>$${fmt(si)}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [134, 137],
      variants: [
        [5, 500, 3.5], [4, 750, 2.25], [6, 400, 4.6], [3, 800, 5.2],
        [7, 500, 4.5], [5, 250, 3.75], [8, 600, 2.4], [4, 500, 6.5],
        [6, 200, 3.8], [5, 700, 4.3], [9, 500, 3.5], [4, 300, 5.7],
        [7, 250, 2.75], [6, 800, 5.2], [5, 600, 4.4], [8, 500, 4.5],
      ],
      render([runKm, swimM, cycKm]) {
        const swimKm = swimM / 1000;
        const ans = Number((runKm + swimKm + cycKm).toFixed(2));
        return {
          promptHtml: `<p class="q-text">In a triathlon, an athlete ran ${runKm} kilometres, swam ${swimM} metres and then cycled a further ${cycKm} kilometres. How many kilometres did the athlete cover <b>altogether</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — ${swimM} m = ${swimKm} km. Total = ${runKm} + ${swimKm} + ${cycKm} = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [137, 143],
      variants: [
        [77], [28], [35], [42], [49], [56], [63], [70],
        [84], [91], [98], [105], [112], [119], [126], [140],
      ],
      render([d], S) {
        const c = (22 * d) / 7;
        return {
          promptHtml: `<p class="q-text">The diameter of a circular race track is ${d} metres. Calculate its circumference.</p>
            <p class="q-text" style="text-align:right;margin-right:24px;">(Use &pi; = ${S.frac(22, 7)})</p>`,
          diagramHtml: '',
          answer: c,
          solutionHtml: `<b>Answer: ${c} m</b> — Circumference = &pi; &times; d = ${S.frac(22, 7)} &times; ${d} = 22 &times; ${d / 7} = <b>${c} m</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25],
      variants: [
        [3, 4, 6], [4, 3, 5], [5, 4, 7], [3, 5, 8],
        [6, 3, 4], [4, 5, 6], [2, 6, 7], [5, 3, 6],
        [4, 4, 9], [3, 6, 5], [6, 4, 5], [5, 5, 4],
        [7, 3, 4], [4, 6, 5], [3, 7, 6], [5, 4, 8],
      ],
      render([rate, movies, days]) {
        const ans = rate * movies * days;
        return {
          promptHtml: `<p class="q-text">A video club rents a movie for $${rate}.00 per day. What would be the cost of renting ${movies} movies for ${days} days?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}.00</b> — ${movies} movies &times; $${rate}.00/day = $${movies * rate}.00/day. For ${days} days: $${movies * rate} &times; ${days} = <b>$${ans}.00</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [175, 177],
      variants: [
        ['Mr. Gupta', 'Tunapuna', 'Couva', 35, 9, 18],
        ['Mrs. Ali', 'Arima', 'Chaguanas', 40, 8, 25],
        ['Mr. Charles', 'San Fernando', 'Couva', 25, 10, 12],
        ['Ms. Persad', 'Curepe', 'Port of Spain', 30, 8, 15],
        ['Mr. Noel', 'Sangre Grande', 'Arima', 45, 9, 20],
        ['Mrs. Khan', 'Chaguanas', 'San Fernando', 35, 11, 10],
        ['Mr. Thomas', 'Point Fortin', 'San Fernando', 50, 10, 25],
        ['Ms. Baptiste', 'Princes Town', 'San Fernando', 28, 9, 14],
        ['Mr. Maharaj', 'St. Augustine', 'Chaguanas', 32, 8, 17],
        ['Mrs. Joseph', 'Diego Martin', 'Port of Spain', 25, 7, 15],
        ['Mr. Pierre', 'Siparia', 'Marabella', 40, 10, 22],
        ['Ms. Lewis', 'Barataria', 'Tunapuna', 20, 9, 8],
        ['Mr. Mohammed', 'Rio Claro', 'Princes Town', 45, 11, 15],
        ['Mrs. Gomes', 'Penal', 'San Fernando', 38, 8, 20],
        ['Mr. Ramkissoon', 'Couva', 'Port of Spain', 55, 9, 30],
        ['Ms. Clarke', 'Arima', 'Tunapuna', 22, 10, 10],
      ],
      render([name, fromP, toP, dur, arrH, arrM]) {
        const arrTot = arrH * 60 + arrM;
        const depTot = arrTot - dur;
        const depH = Math.floor(depTot / 60);
        const depM = depTot % 60;
        const pad = (n) => String(n).padStart(2, '0');
        const arrStr = `${arrH}:${pad(arrM)} am`;
        const depStr = `${depH}:${pad(depM)} am`;
        const accepted = [
          `${depH}:${pad(depM)} am`, `${depH}:${pad(depM)} a.m.`,
          `${depH}:${pad(depM)}am`, `${depH}:${pad(depM)}`,
          `${pad(depH)}:${pad(depM)}`, `${pad(depH)}:${pad(depM)} am`,
          `${depH}.${pad(depM)} am`, `${depH}.${pad(depM)}`,
        ];
        const pron = name.startsWith('Mr.') ? 'He' : 'She';
        const pronLow = pron.toLowerCase();
        return {
          promptHtml: `<p class="q-text">${name} takes ${dur} minutes to travel from ${fromP} to ${toP}. ${pron} arrives at ${toP} at ${arrStr}. At what time did ${pronLow} leave ${fromP}?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${depStr}</b> — Subtract ${dur} minutes from ${arrStr}: ${arrStr} &minus; ${dur} min = <b>${depStr}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [164, 168],
      variants: [
        [14, 7, 250], [12, 5, 400], [15, 8, 350], [16, 9, 750],
        [11, 4, 600], [13, 6, 450], [18, 10, 300], [10, 3, 850],
        [17, 9, 200], [14, 6, 550], [15, 7, 800], [12, 4, 150],
        [19, 11, 650], [13, 5, 700], [16, 8, 500], [11, 6, 250],
      ],
      render([totKg, wKg, wG]) {
        const pG = 1000 - wG;
        const pKg = totKg - wKg - 1;
        const dec = Number((pKg + pG / 1000).toFixed(3));
        const totalGrams = pKg * 1000 + pG;
        const accepted = [
          `${pKg} kg ${pG} g`, `${pKg}kg ${pG}g`,
          `${pKg} kilograms ${pG} grams`, `${pKg} kg ${pG}g`,
          `${dec} kg`, `${dec}kg`, `${dec}`,
          `${totalGrams} g`, `${totalGrams}g`,
        ];
        return {
          promptHtml: `<p class="q-text">A pumpkin and a watermelon together weigh ${totKg} kilograms. The watermelon alone weighs ${wKg} kilograms ${wG} grams. Calculate the weight of the pumpkin.</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${pKg} kg ${pG} g</b> (or ${dec} kg) — ${totKg} kg 000 g &minus; ${wKg} kg ${wG} g = ${totKg - 1} kg 1 000 g &minus; ${wKg} kg ${wG} g = <b>${pKg} kg ${pG} g</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'packets',
      syllabusObj: [164, 166],
      variants: [
        [2, 250], [3, 250], [4, 500], [5, 250],
        [3, 500], [2, 200], [3, 200], [4, 250],
        [6, 500], [5, 500], [2, 100], [4, 200],
        [6, 250], [1.5, 250], [2.5, 250], [3.5, 500],
      ],
      render([bagKg, pktG]) {
        const bagG = bagKg * 1000;
        const ans = bagG / pktG;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const svg = `<svg viewBox="0 0 210 120" width="200" height="114" aria-label="Sugar bags ${bagKg} kg and ${pktG} g">
          <path d="M26,24 C26,18 100,18 100,24 L104,96 C104,106 22,106 22,96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="63" cy="24" rx="37" ry="5" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="63" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Sugar</text>
          <text x="63" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${bagKg} kg</text>
          <path d="M132,58 C132,54 176,54 176,58 L178,98 C178,104 130,104 130,98 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="154" cy="58" rx="22" ry="3.5" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="154" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Sugar</text>
          <text x="154" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${pktG} g</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">How many packets of sugar EACH weighing ${pktG} grams can a shopkeeper get from a bag of sugar weighing ${bagKg} kilograms?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} packets</b> — ${bagKg} kg = ${fmt(bagG)} g. Number of packets = ${fmt(bagG)} &divide; ${pktG} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [95, 97],
      variants: [
        [2100, 30], [1800, 20], [2400, 25], [1600, 15],
        [3000, 20], [2500, 10], [2000, 35], [2800, 25],
        [1500, 20], [3200, 15], [2200, 30], [1900, 10],
        [2600, 25], [3500, 20], [1400, 15], [2700, 30],
      ],
      render([orig, pct]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const disc = (orig * pct) / 100;
        const sale = orig - disc;
        const svg = `<svg viewBox="0 0 260 128" width="248" height="122" aria-label="Television set with ${pct}% discount">
          <line x1="86" y1="36" x2="66" y2="10" stroke="#111" stroke-width="1.4"/>
          <line x1="86" y1="36" x2="106" y2="10" stroke="#111" stroke-width="1.4"/>
          <rect x="26" y="36" width="120" height="82" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="40" y="44" width="92" height="58" rx="8" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="62" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <circle cx="86" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <circle cx="110" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <line x1="146" y1="42" x2="158" y2="42" stroke="#111" stroke-width="1.2"/>
          <rect x="158" y="24" width="88" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="202" y="39" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">SALE ${pct}%</text>
          <text x="202" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">DISCOUNT</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The original price of the TV shown in the diagram above is $${fmt(orig)}. Find the sale price.</p>`,
          diagramHtml: svg,
          answer: sale,
          solutionHtml: `<b>Answer: $${fmt(sale)}</b> — Discount = ${pct}% of $${fmt(orig)} = $${fmt(disc)}. Sale price = $${fmt(orig)} &minus; $${fmt(disc)} = <b>$${fmt(sale)}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [142, 144],
      variants: [
        [25, 12, 4, 10], [20, 10, 4, 8], [24, 14, 5, 9], [18, 12, 3, 7],
        [28, 15, 5, 11], [22, 11, 4, 9], [30, 16, 6, 12], [19, 13, 4, 8],
        [26, 14, 5, 10], [21, 10, 3, 8], [27, 15, 6, 11], [16, 12, 4, 6],
        [23, 13, 5, 9], [29, 14, 4, 12], [20, 15, 5, 7], [24, 11, 3, 10],
      ],
      render([W, H, d, f]) {
        const perim = 2 * (W + H);
        const svg = `<svg viewBox="0 0 300 156" width="286" height="148" aria-label="Compound L-shape perimeter">
          <polygon points="62,28 242,28 242,60 134,60 134,126 62,126" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="62" y="28" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="234" y="28" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="234" y="52" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="62" y="118" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <text x="152" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${W} cm</text>
          <text x="250" y="49" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d} cm</text>
          <text x="54" y="82" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${H} cm</text>
          <text x="98" y="144" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${f} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the perimeter of the shape above.</p>`,
          diagramHtml: svg,
          answer: perim,
          solutionHtml: `<b>Answer: ${perim} cm</b> — Missing sides are ${W} &minus; ${f} = ${W - f} cm and ${H} &minus; ${d} = ${H - d} cm. Perimeter = ${W} + ${d} + ${W - f} + ${H - d} + ${f} + ${H} = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 129],
      variants: [
        [53], [42], [64], [38], [72], [47], [58], [35],
        [68], [51], [76], [44], [62], [29], [81], [56],
      ],
      render([ang]) {
        const x = 180 - ang;
        const rad = (ang * Math.PI) / 180;
        const cx = 128, cy = 104, len = 82;
        const rx = cx + len * Math.cos(rad);
        const ry = cy - len * Math.sin(rad);
        const svg = `<svg viewBox="0 0 256 124" width="244" height="118" aria-label="Supplementary angles x and ${ang} degrees">
          <line x1="24" y1="${cy}" x2="232" y2="${cy}" stroke="#111" stroke-width="1.6"/>
          <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
          <path d="M${cx - 28} ${cy} A28 28 0 0 1 ${cx + 28} ${cy}" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${cx - 14}" y="${cy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700"><i>x</i></text>
          <text x="${cx + 25}" y="${cy - 8}" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${ang}&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the diagram above, find the value of <i>x</i> in degrees.</p>`,
          diagramHtml: svg,
          answer: x,
          solutionHtml: `<b>Answer: ${x}&deg;</b> — Angles on a straight line sum to 180&deg;: <i>x</i> = 180&deg; &minus; ${ang}&deg; = <b>${x}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [153, 150],
      variants: [
        [15, 10], [12, 8], [16, 9], [14, 12],
        [18, 10], [20, 7], [13, 8], [16, 11],
        [22, 6], [14, 9], [19, 10], [12, 11],
        [17, 12], [24, 5], [15, 8], [18, 9],
      ],
      render([b, h], S) {
        const area = (b * h) / 2;
        const svg = `<svg viewBox="0 0 250 156" width="236" height="148" aria-label="Triangle base ${b} cm height ${h} cm">
          <defs>
            <marker id="q36-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q36-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="48,126 176,126 112,20" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="112" y1="20" x2="112" y2="126" stroke="#111" stroke-width="1.15" stroke-dasharray="5,4"/>
          <rect x="112" y="117" width="9" height="9" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="112" y1="20" x2="188" y2="20" stroke="#999" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="184" y1="22" x2="184" y2="124" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <text x="192" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">${h} cm</text>
          <line x1="48" y1="138" x2="176" y2="138" stroke="#111" stroke-width="1.1" marker-start="url(#q36-s)" marker-end="url(#q36-e)"/>
          <rect x="88" y="129" width="48" height="17" fill="#fff"/>
          <text x="112" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The base of the triangle shown above measures ${b} cm and the height measures ${h} cm. Calculate the area of the triangle.</p>`,
          diagramHtml: svg,
          answer: area,
          solutionHtml: `<b>Answer: ${area} cm<sup>2</sup></b> — Area = ${S.frac(1, 2)} &times; base &times; height = ${S.frac(1, 2)} &times; ${b} &times; ${h} = <b>${area} cm<sup>2</sup></b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        ['Martin', [40, 25, 20, 15, 10]],
        ['Devon', [35, 30, 25, 15, 10]],
        ['Kerry', [50, 30, 20, 15, 10]],
        ['Ravi', [45, 35, 25, 20, 15]],
        ['Asha', [30, 25, 20, 15, 10]],
        ['Andre', [50, 40, 30, 20, 10]],
        ['Nadia', [40, 35, 25, 20, 15]],
        ['Liam', [45, 30, 25, 15, 5]],
        ['Tasha', [35, 25, 20, 15, 15]],
        ['Kyle', [55, 35, 25, 20, 15]],
        ['Maya', [40, 30, 20, 20, 10]],
        ['Omar', [50, 35, 30, 25, 10]],
        ['Sita', [30, 25, 25, 15, 10]],
        ['Jude', [45, 40, 30, 20, 15]],
        ['Priya', [50, 25, 25, 20, 15]],
        ['Renee', [35, 30, 20, 20, 15]],
      ],
      render([name, scores]) {
        const sum = scores.reduce((a, b) => a + b, 0);
        const mean = sum / scores.length;
        const poss = ['Kerry','Asha','Nadia','Tasha','Maya','Sita','Priya','Renee'].includes(name) ? 'her' : 'his';
        return {
          promptHtml: `<p class="q-text"><i>Use the information below to answer questions 37 and 38.</i></p>
            <p class="q-text">${name} is playing darts. ${poss === 'his' ? 'His' : 'Her'} scores from ${poss} first five throws are given in the box below.</p>
            <div class="num-box" style="padding:8px 18px;letter-spacing:0.04em;">${scores.join(', &nbsp; ')}</div>
            <p class="q-text">Find ${poss} mean score.</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Sum = ${scores.join(' + ')} = ${sum}. Mean = ${sum} &divide; 5 = <b>${mean}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [189],
      variants: [
        ['Martin', [40, 25, 20, 15, 10], 25],
        ['Devon', [35, 30, 25, 15, 10], 25],
        ['Kerry', [50, 30, 20, 15, 10], 30],
        ['Ravi', [45, 35, 25, 20, 15], 30],
        ['Asha', [30, 25, 20, 15, 10], 24],
        ['Andre', [50, 40, 30, 20, 10], 32],
        ['Nadia', [40, 35, 25, 20, 15], 30],
        ['Liam', [45, 30, 25, 15, 5], 26],
        ['Tasha', [35, 25, 20, 15, 15], 25],
        ['Kyle', [55, 35, 25, 20, 15], 35],
        ['Maya', [40, 30, 20, 20, 10], 28],
        ['Omar', [50, 35, 30, 25, 10], 34],
        ['Sita', [30, 25, 25, 15, 10], 23],
        ['Jude', [45, 40, 30, 20, 15], 32],
        ['Priya', [50, 25, 25, 20, 15], 31],
        ['Renee', [35, 30, 20, 20, 15], 27],
      ],
      render([name, scores, newMean]) {
        const sum5 = scores.reduce((a, b) => a + b, 0);
        const sum6 = newMean * 6;
        const sixth = sum6 - sum5;
        const poss = ['Kerry','Asha','Nadia','Tasha','Maya','Sita','Priya','Renee'].includes(name) ? 'her' : 'his';
        return {
          promptHtml: `<p class="q-text" style="font-size:14px;color:#444;">(${name}'s first five dart scores: <b>${scores.join(', ')}</b>)</p>
            <p class="q-text">After 6 throws, ${name}'s mean score is now ${newMean}. What is ${poss} sixth score?</p>`,
          diagramHtml: '',
          answer: sixth,
          solutionHtml: `<b>Answer: ${sixth}</b> — Total for 6 throws = 6 &times; ${newMean} = ${sum6}. Sum of first 5 throws = ${sum5}. Sixth score = ${sum6} &minus; ${sum5} = <b>${sixth}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q39–Q50, 3 marks each) ==========================
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'number', unit: 'mangoes',
      syllabusObj: [58, 69],
      variants: [
        ['Helen', 27, 1, 3, 1, 9], ['Carla', 36, 1, 4, 1, 6], ['Asha', 40, 1, 5, 1, 8], ['Maya', 24, 1, 3, 1, 4],
        ['Sita', 30, 1, 3, 1, 5], ['Nadia', 45, 1, 5, 1, 9], ['Tasha', 32, 1, 4, 1, 8], ['Priya', 48, 1, 6, 1, 8],
        ['Renee', 36, 1, 3, 1, 9], ['Gina', 42, 1, 6, 1, 7], ['Lana', 28, 1, 4, 1, 7], ['Mona', 54, 1, 6, 1, 9],
        ['Paula', 35, 1, 5, 1, 7], ['Sonia', 40, 1, 4, 1, 5], ['Jada', 48, 1, 4, 1, 6], ['Elena', 60, 1, 5, 1, 6],
      ],
      render([name, total, n1, d1, n2, d2], S) {
        const g1 = (total * n1) / d1;
        const g2 = (total * n2) / d2;
        const kept = total - g1 - g2;
        return {
          promptHtml: `<p class="q-text">${name} had ${total} mangoes. She gave her friend ${S.frac(n1, d1)} of them and her sister ${S.frac(n2, d2)} of them. How many mangoes did ${name} keep for herself?</p>`,
          diagramHtml: '',
          answer: kept,
          solutionHtml: `<b>Answer: ${kept} mangoes</b> — Friend: ${S.frac(n1, d1)} of ${total} = ${g1}. Sister: ${S.frac(n2, d2)} of ${total} = ${g2}. Kept: ${total} &minus; (${g1} + ${g2}) = <b>${kept} mangoes</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [59, 69],
      variants: [
        ['Surju', 3, 5, 18, 1, 2], ['Ravi', 2, 5, 16, 1, 4], ['Devon', 3, 4, 27, 1, 3], ['Andre', 2, 3, 24, 1, 4],
        ['Liam', 3, 8, 18, 1, 2], ['Kyle', 4, 5, 32, 1, 4], ['Omar', 2, 7, 16, 1, 2], ['Jude', 3, 5, 24, 1, 4],
        ['Kevon', 5, 6, 30, 1, 3], ['Rohan', 3, 4, 36, 1, 6], ['Nikhil', 2, 5, 20, 1, 2], ['Ivan', 4, 7, 24, 1, 3],
        ['Dion', 3, 5, 36, 1, 3], ['Mark', 5, 8, 40, 1, 4], ['Paul', 2, 3, 30, 1, 5], ['Neil', 3, 7, 24, 1, 4],
      ],
      render([name, n1, d1, val, n2, d2], S) {
        const whole = (val / n1) * d1;
        const ans = (whole * n2) / d2;
        return {
          promptHtml: `<p class="q-text">${S.frac(n1, d1)} of ${name}'s pocket money is $${val}.00. How much is ${S.frac(n2, d2)} of his pocket money?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}.00</b> — ${S.frac(1, d1)} = $${val} &divide; ${n1} = $${val / n1}, so the whole = $${val / n1} &times; ${d1} = $${whole}. Then ${S.frac(n2, d2)} of $${whole} = <b>$${ans}.00</b>.`,
        };
      },
    },
    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', unit: 'books',
      syllabusObj: [18, 19],
      variants: [
        [3872, 1654, 918], [4250, 1385, 847], [2964, 1428, 765], [5120, 1746, 1189],
        [3415, 1290, 678], [4680, 1532, 954], [3295, 1845, 1026], [5430, 1196, 872],
        [2784, 1639, 945], [4108, 1475, 819], [3650, 1528, 793], [4892, 1340, 1125],
        [3146, 1782, 864], [5275, 1418, 936], [3920, 1265, 748], [4510, 1694, 1058],
      ],
      render([start, ret, bor]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = start + ret - bor;
        return {
          promptHtml: `<p class="q-text">At the beginning of the week there were ${fmt(start)} books in the school library. During the week, ${fmt(ret)} books were returned and ${fmt(bor)} were borrowed. How many books were there in the library at the end of the week?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)} books</b> — ${fmt(start)} + ${fmt(ret)} = ${fmt(start + ret)}; ${fmt(start + ret)} &minus; ${fmt(bor)} = <b>${fmt(ans)} books</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [91, 95],
      variants: [
        [50, 1, 5], [40, 1, 4], [45, 1, 5], [35, 3, 10],
        [55, 1, 4], [30, 2, 5], [60, 1, 5], [25, 3, 10],
        [40, 3, 10], [50, 1, 4], [35, 1, 5], [45, 3, 10],
        [55, 1, 5], [20, 2, 5], [65, 1, 5], [30, 1, 4],
      ],
      render([carPct, n, d], S) {
        const taxiPct = (n * 100) / d;
        const busPct = 100 - carPct - taxiPct;
        return {
          promptHtml: `<p class="q-text">In a class, ${carPct}% of the students travel to school by private car, ${S.frac(n, d)} travel by taxi and the remainder travel by bus. What percent of the students travel by bus?</p>`,
          diagramHtml: '',
          answer: busPct,
          solutionHtml: `<b>Answer: ${busPct}%</b> — ${S.frac(n, d)} = ${taxiPct}%. Car + Taxi = ${carPct}% + ${taxiPct}% = ${carPct + taxiPct}%. Bus = 100% &minus; ${carPct + taxiPct}% = <b>${busPct}%</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'm',
      syllabusObj: [81, 88],
      variants: [
        [1.6, 1.8, 7], [1.4, 1.9, 8], [1.5, 1.7, 9], [1.3, 1.8, 6],
        [1.7, 1.9, 7], [1.2, 1.6, 8], [1.8, 1.9, 9], [1.4, 1.5, 6],
        [1.6, 1.7, 8], [1.5, 1.9, 7], [1.3, 1.6, 9], [1.4, 1.8, 7],
        [1.6, 2.1, 7], [1.5, 1.8, 7], [1.9, 1.7, 8], [1.2, 1.9, 6],
      ],
      render([skirt, blouse, girls]) {
        const each = Number((skirt + blouse).toFixed(1));
        const exact = Number((each * girls).toFixed(1));
        const ans = Math.round(exact);
        return {
          promptHtml: `<p class="q-text">A dressmaker used ${skirt.toFixed(1)} m of cloth to make a skirt and ${blouse.toFixed(1)} m of cloth to make a blouse. She made a skirt and a blouse for EACH of the ${girls} girls on a netball team. How much cloth, to the NEAREST metre, did she use?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Per girl: ${skirt.toFixed(1)} + ${blouse.toFixed(1)} = ${each.toFixed(1)} m. For ${girls} girls: ${each.toFixed(1)} &times; ${girls} = ${exact.toFixed(1)} m &asymp; <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'km²',
      syllabusObj: [143, 155],
      variants: [
        ['Tom', 3, 1], ['Ravi', 2, 2], ['Devon', 3, 2], ['Andre', 4, 2],
        ['Liam', 2, 3], ['Kyle', 3, 3], ['Omar', 4, 3], ['Jude', 2, 4],
        ['Kevon', 3, 4], ['Rohan', 5, 2], ['Nikhil', 2, 5], ['Ivan', 3, 5],
        ['Dion', 4, 1], ['Mark', 5, 1], ['Paul', 6, 2], ['Neil', 5, 3],
      ],
      render([name, laps, side]) {
        const perim = 4 * side;
        const dist = laps * perim;
        const area = side * side;
        return {
          promptHtml: `<p class="q-text">${name} ran ${laps} times around a square field. He covered a distance of ${dist} km. What is the area of the field?</p>`,
          diagramHtml: '',
          answer: area,
          solutionHtml: `<b>Answer: ${area} km<sup>2</sup></b> — Perimeter = ${dist} &divide; ${laps} = ${perim} km. Side = ${perim} &divide; 4 = ${side} km. Area = ${side} &times; ${side} = <b>${area} km<sup>2</sup></b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [88, 169],
      variants: [
        [15, 2.2, 7], [12, 1.5, 8], [16, 2.5, 6], [14, 1.5, 9],
        [18, 2.5, 5], [20, 1.6, 6], [15, 1.8, 8], [12, 2.4, 9],
        [25, 1.2, 5], [16, 1.5, 7], [18, 1.5, 6], [14, 2.5, 8],
        [20, 1.4, 7], [15, 2.4, 6], [22, 1.5, 5], [12, 3.5, 9],
      ],
      render([pieces, pieceKg, price]) {
        const totalKg = Number((pieces * pieceKg).toFixed(1));
        const totalMoney = pieces * price;
        return {
          promptHtml: `<p class="q-text">A block of cheese that weighs ${totalKg} kg is cut into smaller pieces. EACH piece weighs ${pieceKg.toFixed(1)} kg. How much money will a shopkeeper receive if he sells EACH piece at $${price}.00?</p>`,
          diagramHtml: '',
          answer: totalMoney,
          solutionHtml: `<b>Answer: $${totalMoney}.00</b> — Number of pieces = ${totalKg} &divide; ${pieceKg.toFixed(1)} = ${pieces}. Total money = ${pieces} &times; $${price}.00 = <b>$${totalMoney}.00</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'number', unit: 'cm',
      syllabusObj: [150, 153],
      variants: [
        [8, 1], [6, 1], [10, 1], [12, 1],
        [14, 1], [16, 1], [4, 1], [18, 1],
        [20, 1], [6, 2], [8, 2], [10, 2],
        [12, 2], [6, 3], [8, 3], [10, 3],
      ],
      render([side, quarters], S) {
        const totalArea = side * side;
        const shadedArea = (totalArea * quarters) / 4;
        const tris = [
          '24,14 134,14 79,69',
          '134,14 134,124 79,69',
          '24,124 134,124 79,69',
        ];
        const shadedPolys = tris.slice(0, quarters).map((pts) =>
          `<polygon points="${pts}" fill="url(#q46-stripe-${side}-${quarters})"/>`
        ).join('');
        const svg = `<svg viewBox="0 0 158 138" width="146" height="128" aria-label="Square with ${quarters}/4 shaded">
          <defs>
            <pattern id="q46-stripe-${side}-${quarters}" width="8" height="8" patternUnits="userSpaceOnUse">
              <line x1="4" y1="0" x2="4" y2="8" stroke="#444" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="24" y="14" width="110" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${shadedPolys}
          <line x1="24" y1="14" x2="134" y2="124" stroke="#111" stroke-width="1.3"/>
          <line x1="134" y1="14" x2="24" y2="124" stroke="#111" stroke-width="1.3"/>
          <rect x="24" y="14" width="110" height="110" fill="none" stroke="#111" stroke-width="1.5"/>
        </svg>`;
        const multTxt = quarters === 1
          ? `${shadedArea} &times; 4 = ${totalArea}`
          : quarters === 2
            ? `${shadedArea} &times; 2 = ${totalArea}`
            : `(${shadedArea} &divide; 3) &times; 4 = ${totalArea}`;
        return {
          promptHtml: `<p class="q-text">The area of the shaded part of the square above is ${shadedArea} cm<sup>2</sup>. Find the length of ONE side of the square.</p>`,
          diagramHtml: svg,
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — Shaded part = ${S.frac(quarters, 4)} of the square. Area of square = ${multTxt} cm<sup>2</sup>. Side = &radic;${totalArea} = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [45], [30], [35], [40], [50], [55], [60], [65],
        [70], [75], [80], [25], [48], [52], [36], [72],
      ],
      render([ang]) {
        const y = 360 - 90 - ang;
        const cx = 82, cy = 78, r = 60;
        const toRad = (deg) => (deg * Math.PI) / 180;
        // Put Ray B at 155° (down-left), Ray C at 65° (down-right, 90° CCW from B), Ray A at 155° + ang (up-left)
        const degB = 155;
        const degC = 65;
        const degA = degB + ang;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        const [ax, ay] = pt(degA, r);
        const [bx, by] = pt(degB, r);
        const [cx2, cy2] = pt(degC, r);
        // Right-angle square between degB (155°) and degC (65°)
        const s = 11;
        const [b1x, b1y] = pt(degB, s);
        const [c1x, c1y] = pt(degC, s);
        const m1x = b1x + (c1x - cx), m1y = b1y + (c1y - cy);
        // Reflex arc for y from degA clockwise through 270°, 360°/0°, to degC (angle = y > 180°)
        const ar = 17;
        const [asx, asy] = pt(degA, ar);
        const [aex, aey] = pt(degC, ar);
        const largeArc = y > 180 ? 1 : 0;
        // Label positions
        const [lx, ly] = pt(degB + ang / 2, 27);
        const [yx, yy] = pt(degC - (360 - 90 - ang) / 2, 28);
        const svg = `<svg viewBox="0 0 164 156" width="154" height="146" aria-label="Circle angles ${ang} degrees, 90 degrees, and y">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${cx}" y1="${cy}" x2="${cx2.toFixed(1)}" y2="${cy2.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <polyline points="${b1x.toFixed(1)},${b1y.toFixed(1)} ${m1x.toFixed(1)},${m1y.toFixed(1)} ${c1x.toFixed(1)},${c1y.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.15"/>
          <path d="M${asx.toFixed(1)} ${asy.toFixed(1)} A${ar} ${ar} 0 ${largeArc} 1 ${aex.toFixed(1)} ${aey.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ang}&deg;</text>
          <text x="${yx.toFixed(1)}" y="${(yy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>y</i></text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the circle shown above, calculate the value, in degrees, of the angle marked <i>y</i>.</p>`,
          diagramHtml: svg,
          answer: y,
          solutionHtml: `<b>Answer: ${y}&deg;</b> — Angles around the centre of a circle add up to 360&deg;. <i>y</i> = 360&deg; &minus; (90&deg; + ${ang}&deg;) = 360&deg; &minus; ${90 + ang}&deg; = <b>${y}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [124, 125],
      variants: [
        ['star4', 4, 'a square with 4 identical isosceles triangles, one on each of its sides'],
        ['star3', 3, 'an equilateral triangle with 3 identical isosceles triangles, one on each of its sides'],
        ['star5', 5, 'a regular pentagon with 5 identical isosceles triangles, one on each of its sides'],
        ['star6', 6, 'a regular hexagon with 6 identical isosceles triangles, one on each of its sides'],
        ['rectTriShort', 2, 'a rectangle (not a square) with 2 identical isosceles triangles on its two shorter opposite sides'],
        ['rectTriLong', 2, 'a rectangle (not a square) with 2 identical isosceles triangles on its two longer opposite sides'],
        ['sqTri2Opp', 2, 'a square with 2 identical isosceles triangles on two opposite sides'],
        ['sqTri1', 1, 'a square with 1 isosceles triangle on its top side'],
        ['triTri1', 1, 'an equilateral triangle with 1 isosceles triangle on its bottom side'],
        ['regPent', 5, 'a regular pentagon'],
        ['regHex', 6, 'a regular hexagon'],
        ['regHept', 7, 'a regular heptagon (7 equal sides)'],
        ['regOct', 8, 'a regular octagon'],
        ['rhombus', 2, 'a rhombus (whose angles are not right angles)'],
        ['isoTrap', 1, 'an isosceles trapezium'],
        ['kite', 1, 'a kite (with two pairs of adjacent equal sides)'],
      ],
      render([kind, ans, desc]) {
        const cx = 100, cy = 82;
        let shapes = '';
        const regPoly = (n, r, startDeg = -90) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = ((startDeg + (i * 360) / n) * Math.PI) / 180;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
          }
          return pts;
        };
        const pStr = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        if (kind === 'star4') {
          shapes = `<rect x="74" y="56" width="52" height="52" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,56 126,56 100,12" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="126,56 126,108 170,82" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,108 126,108 100,152" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,56 74,108 30,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'star3' || kind === 'star5' || kind === 'star6') {
          const n = kind === 'star3' ? 3 : kind === 'star5' ? 5 : 6;
          const rIn = n === 3 ? 34 : n === 5 ? 36 : 38;
          const rOut = 72;
          const verts = regPoly(n, rIn, -90);
          shapes = `<polygon points="${pStr(verts)}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          for (let i = 0; i < n; i++) {
            const a = verts[i], b = verts[(i + 1) % n];
            const midAng = (((-90 + ((i + 0.5) * 360) / n)) * Math.PI) / 180;
            const tip = [cx + rOut * Math.cos(midAng), cy + rOut * Math.sin(midAng)];
            shapes += `<polygon points="${pStr([a, b, tip])}" fill="none" stroke="#111" stroke-width="1.3"/>`;
          }
        } else if (kind === 'rectTriShort') {
          shapes = `<rect x="54" y="54" width="92" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="54,54 54,110 18,82" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="146,54 146,110 182,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'rectTriLong') {
          shapes = `<rect x="52" y="58" width="96" height="48" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="52,58 148,58 100,16" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="52,106 148,106 100,148" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqTri2Opp') {
          shapes = `<rect x="72" y="54" width="56" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,54 128,54 100,12" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,110 128,110 100,152" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqTri1') {
          shapes = `<rect x="66" y="72" width="68" height="68" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="66,72 134,72 100,18" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'triTri1') {
          shapes = `<polygon points="100,20 56,94 144,94" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="56,94 144,94 100,146" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'regPent' || kind === 'regHex' || kind === 'regHept' || kind === 'regOct') {
          const n = kind === 'regPent' ? 5 : kind === 'regHex' ? 6 : kind === 'regHept' ? 7 : 8;
          shapes = `<polygon points="${pStr(regPoly(n, 62, -90))}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'rhombus') {
          shapes = `<polygon points="100,20 166,82 100,144 34,82" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'isoTrap') {
          shapes = `<polygon points="64,36 136,36 168,128 32,128" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else {
          shapes = `<polygon points="100,16 148,66 100,148 52,66" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        }
        const svg = `<svg viewBox="0 0 200 164" width="188" height="154" aria-label="Symmetry shape">${shapes}</svg>`;
        return {
          promptHtml: `<p class="q-text">The shape shown in the figure above consists of ${desc}. How many lines of symmetry can be drawn on this shape?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — This symmetrical figure has exactly <b>${ans}</b> line${ans === 1 ? '' : 's'} of symmetry.`,
        };
      },
    },
    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [95, 180],
      variants: [
        ['Mr John', 3600, 10, 20, 10, 10, 20],
        ['Ms Ali', 4000, 10, 20, 5, 10, 20],
        ['Mr Persad', 3200, 15, 15, 10, 10, 15],
        ['Mrs Clarke', 4800, 10, 25, 5, 10, 15],
        ['Mr Khan', 4400, 10, 15, 10, 10, 15],
        ['Ms Baptiste', 2800, 5, 20, 10, 10, 20],
        ['Mr Thomas', 5200, 10, 20, 10, 5, 20],
        ['Mrs Joseph', 3600, 10, 15, 5, 15, 20],
        ['Mr Pierre', 4000, 15, 20, 5, 10, 15],
        ['Ms Noel', 4800, 5, 25, 10, 10, 15],
        ['Mr Lewis', 3200, 10, 20, 10, 15, 15],
        ['Mrs Maharaj', 5600, 10, 15, 10, 5, 20],
        ['Mr Gomes', 4400, 15, 20, 10, 5, 20],
        ['Ms Charles', 3600, 5, 20, 5, 10, 25],
        ['Mr Singh', 4000, 10, 25, 5, 5, 20],
        ['Mrs Ramkissoon', 4800, 10, 15, 10, 10, 20],
      ],
      render([name, salary, tax, food, travel, util, rent]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const other = 100 - (25 + tax + food + travel + util + rent);
        const cx = 105, cy = 92, r = 74;
        const toRad = (deg) => (deg * Math.PI) / 180;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        // Sectors clockwise starting from 90° (bottom, 6 o'clock):
        // Savings: 90° -> 180° (90° right angle = 25%)
        // Tax, Other, Food, Travel, Utilities, Rent follow clockwise!
        const slices = [
          { lbl: 'Savings', pct: 25, showPct: false },
          { lbl: 'Tax', pct: tax, showPct: true },
          { lbl: 'Other', pct: other, showPct: false },
          { lbl: 'Food', pct: food, showPct: true },
          { lbl: 'Travel', pct: travel, showPct: true },
          { lbl: 'Utilities', pct: util, showPct: true },
          { lbl: 'Rent', pct: rent, showPct: true },
        ];
        let cur = 90;
        let lines = '', labels = '';
        slices.forEach((sl) => {
          const sweep = (sl.pct / 100) * 360;
          const [x1, y1] = pt(cur, r);
          lines += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.15"/>`;
          const mid = cur + sweep / 2;
          const lRad = sl.pct <= 10 ? 50 : 44;
          const [lx, ly] = pt(mid, lRad);
          if (sl.showPct) {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.lbl}</text>
              <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.pct}%</text>`;
          } else {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${sl.lbl}</text>`;
          }
          cur += sweep;
        });
        const svg = `<svg viewBox="0 0 210 184" width="210" height="184" aria-label="${name}'s Monthly Budget pie chart">
          <text x="105" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${name}'s Monthly Budget</text>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${lines}
          <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.15"/>
          ${labels}
        </svg>`;
        const known = 25 + tax + food + travel + util + rent;
        return {
          promptHtml: `<p class="q-text"><i>Questions 49 and 50 are based on the pie chart shown below. The chart shows the items on which ${name} spends a monthly salary of $${fmt(salary)}.00.</i></p>
            <p class="q-text">What percent of ${name}'s salary is spent on &lsquo;other&rsquo; items?</p>`,
          diagramHtml: svg,
          answer: other,
          solutionHtml: `<b>Answer: ${other}%</b> — Savings has a right angle (90&deg; = 25%). Sum of given items = 25% + ${tax}% + ${food}% + ${travel}% + ${util}% + ${rent}% = ${known}%. Other = 100% &minus; ${known}% = <b>${other}%</b>.`,
        };
      },
    },
    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95, 182],
      variants: [
        ['Mr John', 3600, 10, 20, 10, 10, 20],
        ['Ms Ali', 4000, 10, 20, 5, 10, 20],
        ['Mr Persad', 3200, 15, 15, 10, 10, 15],
        ['Mrs Clarke', 4800, 10, 25, 5, 10, 15],
        ['Mr Khan', 4400, 10, 15, 10, 10, 15],
        ['Ms Baptiste', 2800, 5, 20, 10, 10, 20],
        ['Mr Thomas', 5200, 10, 20, 10, 5, 20],
        ['Mrs Joseph', 3600, 10, 15, 5, 15, 20],
        ['Mr Pierre', 4000, 15, 20, 5, 10, 15],
        ['Ms Noel', 4800, 5, 25, 10, 10, 15],
        ['Mr Lewis', 3200, 10, 20, 10, 15, 15],
        ['Mrs Maharaj', 5600, 10, 15, 10, 5, 20],
        ['Mr Gomes', 4400, 15, 20, 10, 5, 20],
        ['Ms Charles', 3600, 5, 20, 5, 10, 25],
        ['Mr Singh', 4000, 10, 25, 5, 5, 20],
        ['Mrs Ramkissoon', 4800, 10, 15, 10, 10, 20],
      ],
      render([name, salary, tax, food, travel, util, rent]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const other = 100 - (25 + tax + food + travel + util + rent);
        const monthlySave = salary / 4;
        const annualSave = monthlySave * 12;
        const cx = 105, cy = 92, r = 74;
        const toRad = (deg) => (deg * Math.PI) / 180;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        const slices = [
          { lbl: 'Savings', pct: 25, showPct: false },
          { lbl: 'Tax', pct: tax, showPct: true },
          { lbl: 'Other', pct: other, showPct: false },
          { lbl: 'Food', pct: food, showPct: true },
          { lbl: 'Travel', pct: travel, showPct: true },
          { lbl: 'Utilities', pct: util, showPct: true },
          { lbl: 'Rent', pct: rent, showPct: true },
        ];
        let cur = 90;
        let lines = '', labels = '';
        slices.forEach((sl) => {
          const sweep = (sl.pct / 100) * 360;
          const [x1, y1] = pt(cur, r);
          lines += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.15"/>`;
          const mid = cur + sweep / 2;
          const lRad = sl.pct <= 10 ? 50 : 44;
          const [lx, ly] = pt(mid, lRad);
          if (sl.showPct) {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.lbl}</text>
              <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.pct}%</text>`;
          } else {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${sl.lbl}</text>`;
          }
          cur += sweep;
        });
        const svg = `<svg viewBox="0 0 210 184" width="210" height="184" aria-label="${name}'s Monthly Budget pie chart">
          <text x="105" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${name}'s Monthly Budget</text>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${lines}
          <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.15"/>
          ${labels}
        </svg>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:14px;color:#444;">(Using ${name}'s Monthly Budget pie chart — monthly salary: <b>$${fmt(salary)}.00</b>)</p>
            <p class="q-text">How much money does ${name} save in ONE year?</p>`,
          diagramHtml: svg,
          answer: annualSave,
          solutionHtml: `<b>Answer: $${fmt(annualSave)}.00</b> — Savings = 90&deg; = 25% (${1}/4) of monthly salary = 25% &times; $${fmt(salary)} = $${fmt(monthlySave)} per month. In ONE year (12 months): $${fmt(monthlySave)} &times; 12 = <b>$${fmt(annualSave)}.00</b>.`,
        };
      },
    },
  ],
};
