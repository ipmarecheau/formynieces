/**
 * ============================================================================
 * T&T SEA 2012 Mathematics (04234011/T&T SEA 2012) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2012,
  code: '04234011/T&T SEA 2012',
  title: 'T&T SEA 2012 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [847, 502], [635, 423], [758, 341], [914, 265],
        [562, 716], [829, 450], [673, 514], [946, 321],
        [485, 604], [738, 541], [864, 315], [592, 607],
        [719, 470], [853, 624], [648, 731], [925, 463],
        [418, 371], [526, 462], [684, 215], [793, 504], [835, 452], [467, 521],
        [591, 308], [642, 735], [716, 483], [859, 230], [493, 605], [538, 441],
        [674, 325], [729, 560], [881, 417], [456, 732], [583, 614], [619, 470],
        [765, 324], [842, 537], [478, 519], [564, 628], [695, 437], [748, 569],
        [876, 358], [439, 684], [527, 796], [658, 485], [784, 539], [893, 468],
        [546, 387], [639, 574], [752, 469], [817, 695], [934, 287], [468, 756],
        [579, 648], [687, 536], [795, 428], [863, 579], [514, 698], [625, 487],
        [736, 594], [849, 376], [958, 467],
      ],
      render([a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text"><b>ADD:</b></p>
            <div style="font-family:'Times New Roman',serif;font-size:18px;font-weight:700;display:inline-block;margin:6px 0 6px 48px;text-align:right;line-height:1.5;">
              <div>${a}</div>
              <div style="border-bottom:1.6px solid #111;padding-bottom:2px;">+ &nbsp;${b}</div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [816, 4], [615, 3], [520, 5], [624, 6],
        [721, 7], [832, 8], [927, 9], [828, 4],
        [918, 3], [630, 6], [735, 7], [848, 8],
        [936, 9], [545, 5], [428, 4], [924, 3],
        [312, 3], [412, 4], [510, 5], [612, 6], [714, 7], [816, 8],
        [918, 9], [210, 2], [315, 3], [416, 4], [515, 5], [618, 6],
        [824, 8], [212, 2], [318, 3], [420, 4], [728, 7], [214, 2],
        [321, 3], [424, 4], [525, 5], [840, 8], [945, 9], [216, 2],
        [324, 3], [530, 5], [636, 6], [742, 7], [954, 9], [218, 2],
        [327, 3], [432, 4], [535, 5], [642, 6], [749, 7], [856, 8],
        [963, 9], [410, 2], [612, 3], [436, 4], [540, 5], [648, 6],
        [756, 7], [864, 8], [972, 9],
      ],
      render([dividend, divisor]) {
        const ans = dividend / divisor;
        return {
          promptHtml: `<p class="q-text"><b>DIVIDE:</b></p>
            <div style="font-family:'Times New Roman',serif;font-size:18px;font-weight:700;display:inline-flex;align-items:center;margin:8px 0 6px 36px;">
              <span style="padding-right:6px;">${divisor}</span>
              <span style="border-left:1.6px solid #111;border-top:1.6px solid #111;padding:2px 14px 2px 8px;letter-spacing:3px;">${dividend}</span>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${dividend} &divide; ${divisor} = <b>${ans}</b> (remember the 0 placeholder in the tens column).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [2, 6, 0, 3, 7], [4, 5, 0, 8, 2], [3, 0, 7, 4, 9], [5, 8, 0, 6, 1],
        [7, 2, 0, 5, 4], [6, 0, 4, 3, 8], [8, 3, 0, 9, 5], [1, 9, 0, 7, 6],
        [9, 4, 0, 2, 3], [4, 0, 8, 5, 1], [6, 7, 0, 1, 9], [3, 5, 0, 4, 8],
        [5, 0, 9, 6, 2], [7, 1, 0, 8, 5], [8, 6, 0, 3, 4], [2, 9, 0, 5, 7],
        [1, 0, 5, 4, 8], [2, 0, 8, 6, 3], [3, 4, 0, 7, 5], [4, 7, 0, 2, 9],
        [5, 0, 3, 8, 6], [6, 2, 0, 9, 4], [7, 0, 6, 1, 8], [8, 5, 0, 4, 2],
        [9, 0, 7, 3, 5], [1, 6, 0, 9, 2], [2, 8, 0, 4, 7], [3, 0, 9, 5, 1],
        [4, 2, 0, 6, 8], [5, 7, 0, 3, 9], [6, 0, 8, 7, 2], [7, 4, 0, 9, 3],
        [8, 0, 5, 2, 6], [9, 1, 0, 6, 4], [1, 3, 7, 0, 5], [2, 5, 9, 0, 8],
        [3, 8, 4, 0, 6], [4, 6, 2, 0, 7], [5, 9, 1, 0, 3], [6, 4, 8, 0, 9],
        [7, 5, 3, 0, 2], [8, 7, 6, 0, 1], [9, 2, 5, 0, 4], [1, 0, 0, 8, 7],
        [2, 0, 0, 5, 9], [3, 0, 0, 6, 4], [4, 0, 0, 9, 2], [5, 0, 0, 7, 8],
        [6, 0, 0, 4, 3], [7, 0, 0, 2, 6], [8, 0, 0, 3, 9], [9, 0, 0, 5, 1],
        [1, 8, 0, 0, 4], [2, 4, 0, 0, 9], [3, 6, 0, 0, 7], [4, 9, 0, 0, 3],
        [5, 3, 0, 0, 8], [6, 8, 0, 0, 5], [7, 2, 0, 0, 9], [8, 4, 0, 0, 6],
        [9, 6, 0, 0, 2],
      ],
      render([d4, d3, d2, d1, d0]) {
        const places = [
          [d4, '10 000', 10000],
          [d3, '1000', 1000],
          [d2, '100', 100],
          [d1, '10', 10],
          [d0, '1', 1],
        ];
        const expr = places
          .filter(([d]) => d > 0)
          .map(([d, lbl]) => `(${d} &times; ${lbl})`)
          .join(' + ');
        const ans = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral which represents</p>
            <p class="q-text" style="margin-left:14px;">${expr}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Sum each place value (keeping 0 for any omitted place): <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [8, [0, 3, 7]], [8, [0, 2, 5, 7]], [8, [1, 4, 6]], [8, [0, 1, 3, 5, 6]],
        [6, [0, 3]], [6, [0, 2, 5]], [6, [1, 2, 4, 5]], [6, [0, 4, 5]],
        [10, [0, 3, 6]], [10, [0, 2, 5, 8]], [10, [1, 3, 5, 7, 9]], [10, [0, 1, 4, 7, 8, 9]],
        [8, [2, 6]], [8, [0, 1, 2, 4, 5, 7]], [10, [0, 4, 7, 9]], [6, [0, 1, 3, 4, 5]],
        [6, [1, 4]], [6, [0, 2, 4]],
        [6, [1, 3, 5]], [6, [0, 1, 3, 4]],
        [6, [2, 5]], [6, [0, 1, 2, 5]],
        [6, [1, 2, 3, 4, 5]], [6, [3]],
        [8, [0, 4]], [8, [1, 5]],
        [8, [0, 2, 6]], [8, [1, 3, 7]],
        [8, [0, 2, 4, 6]], [8, [1, 3, 5, 7]],
        [8, [0, 1, 4, 5]], [8, [0, 1, 2, 5, 6]],
        [8, [0, 2, 3, 5, 7]], [8, [1, 2, 4, 6, 7]],
        [8, [0, 1, 3, 4, 6, 7]], [8, [0, 1, 2, 3, 5, 6, 7]],
        [8, [2, 4, 7]], [8, [0, 3, 4, 7]],
        [8, [1, 2, 5, 6]], [8, [0, 1, 2, 3, 4]],
        [10, [0, 5]], [10, [2, 7]],
        [10, [1, 4, 8]], [10, [0, 3, 7]],
        [10, [0, 2, 4, 8]], [10, [1, 3, 6, 9]],
        [10, [0, 2, 4, 6, 8]], [10, [0, 1, 3, 5, 8]],
        [10, [0, 2, 3, 5, 7, 9]], [10, [0, 1, 2, 5, 6, 8, 9]],
        [10, [1, 2, 4, 5, 7, 8, 9]], [10, [0, 1, 2, 3, 5, 6, 7, 9]],
        [12, [0, 4, 8]], [12, [0, 3, 6, 9]],
        [12, [0, 2, 5, 8, 11]], [12, [0, 2, 4, 6, 8, 10]],
        [12, [0, 1, 3, 5, 7, 9, 11]], [12, [0, 2, 3, 5, 6, 8, 9, 11]],
        [12, [1, 2, 4, 5, 7, 8, 10, 11]], [12, [0, 1, 2, 4, 5, 6, 8, 9, 10]],
        [12, [0, 1, 2, 3, 5, 6, 7, 9, 10, 11]],
      ],
      render([total, shaded]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = shaded.length;
        const g = gcd(num, total);
        const rn = num / g, rd = total / g;
        const w = 44, h = 44, ox = 20, oy = 12;
        const shadedSet = new Set(shaded);
        let polys = '';
        for (let i = 0; i < total; i++) {
          const k = Math.floor(i / 2);
          let pts;
          if (i % 2 === 0) {
            // Upward triangle: bottom-left, top, bottom-right
            const x1 = ox + k * w, x2 = ox + k * w + w / 2, x3 = ox + (k + 1) * w;
            pts = `${x1},${oy + h} ${x2},${oy} ${x3},${oy + h}`;
          } else {
            // Downward triangle: top-left, top-right, bottom
            const x1 = ox + k * w + w / 2, x2 = ox + (k + 1) * w + w / 2, x3 = ox + (k + 1) * w;
            pts = `${x1},${oy} ${x2},${oy} ${x3},${oy + h}`;
          }
          const fill = shadedSet.has(i) ? 'url(#hatch-q4)' : '#fff';
          polys += `<polygon points="${pts}" fill="${fill}" stroke="#111" stroke-width="1.4"/>`;
        }
        const svgW = ox * 2 + (total / 2) * w + w / 2;
        const simpNote = g > 1 ? ` = <b>${rn}/${rd}</b>` : '';
        return {
          promptHtml: '<p class="q-text">What <b>FRACTION</b> of the whole shape is shaded?</p>',
          diagramHtml: `<svg viewBox="0 0 ${svgW} ${oy * 2 + h}" width="${Math.min(340, Math.round(svgW * 1.15))}" height="76" aria-label="Shaded triangles fraction">
            <defs>
              <pattern id="hatch-q4" width="6" height="6" patternTransform="rotate(28 0 0)" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="#e5e7eb"/>
                <line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1.1"/>
              </pattern>
            </defs>
            ${polys}
          </svg>`,
          answer: { str: `${rn}/${rd}`, dec: num / total },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — ${num} out of ${total} equal triangles are shaded: ${num}/${total}${simpNote}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [5, 3, 4], [4, 2, 3], [6, 1, 5], [3, 5, 8],
        [7, 2, 5], [4, 5, 6], [8, 1, 3], [5, 3, 7],
        [6, 5, 9], [9, 1, 4], [3, 4, 5], [7, 3, 8],
        [4, 3, 5], [8, 2, 7], [5, 5, 6], [6, 3, 4],
        [2, 1, 3], [2, 2, 3], [2, 3, 4], [2, 2, 5], [2, 4, 5], [2, 5, 6],
        [2, 3, 7], [2, 5, 8], [2, 7, 9], [3, 1, 4], [3, 2, 3], [3, 3, 5],
        [3, 5, 6], [3, 4, 7], [3, 7, 8], [3, 4, 9], [3, 7, 10], [4, 1, 4],
        [4, 3, 4], [4, 2, 5], [4, 4, 5], [4, 3, 7], [4, 5, 8], [4, 7, 9],
        [5, 1, 3], [5, 2, 3], [5, 2, 5], [5, 4, 5], [5, 5, 8], [5, 7, 8],
        [5, 4, 9], [6, 2, 3], [6, 1, 4], [6, 3, 5], [6, 5, 6], [6, 4, 7],
        [6, 5, 8], [7, 1, 3], [7, 3, 4], [7, 4, 5], [7, 5, 6], [8, 3, 4],
        [8, 3, 5], [8, 5, 8], [9, 2, 3],
      ],
      render([w, n, d], S) {
        const imp = w * d + n;
        return {
          promptHtml: `<p class="q-text">Express ${S.mixed(w, n, d)} as an <b>IMPROPER</b> fraction.</p>`,
          diagramHtml: '',
          answer: [`${imp}/${d}`, new RegExp(`^\\s*${imp}\\s*/\\s*${d}\\s*$`)],
          solutionHtml: `<b>Answer: ${imp}/${d}</b> — (${w} &times; ${d}) + ${n} = ${imp}, giving <b>${imp}/${d}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'oranges',
      syllabusObj: [58, 60],
      variants: [
        ['Kerry', 120, 5, 8], ['Ria', 96, 3, 8], ['Devon', 140, 3, 7],
        ['Nadia', 150, 2, 5], ['Tariq', 108, 5, 9], ['Sonia', 84, 5, 6],
        ['Kevin', 160, 3, 8], ['Priya', 135, 4, 9], ['Marcus', 112, 3, 7],
        ['Alicia', 125, 3, 5], ['Kyle', 144, 7, 12], ['Dana', 105, 2, 7],
        ['Rohan', 132, 5, 12], ['Meera', 90, 4, 9], ['Liam', 128, 5, 8],
        ['Tessa', 117, 4, 9],
        ['Kerry', 72, 5, 8], ['Ria', 80, 3, 5], ['Devon', 90, 7, 9], ['Nadia', 100, 3, 4],
        ['Tariq', 110, 4, 5], ['Sonia', 120, 7, 8], ['Kevin', 126, 4, 7], ['Priya', 132, 7, 12],
        ['Marcus', 140, 5, 7], ['Alicia', 144, 5, 9], ['Kyle', 150, 7, 10], ['Dana', 156, 5, 12],
        ['Rohan', 160, 7, 8], ['Meera', 162, 5, 9], ['Liam', 168, 5, 7], ['Tessa', 175, 3, 5],
        ['Kerry', 180, 7, 12], ['Ria', 184, 5, 8], ['Devon', 189, 4, 9], ['Nadia', 192, 5, 8],
        ['Tariq', 196, 3, 7], ['Sonia', 200, 3, 8], ['Kevin', 204, 5, 12], ['Priya', 210, 4, 7],
        ['Marcus', 216, 7, 9], ['Alicia', 220, 3, 5], ['Kyle', 224, 5, 8], ['Dana', 225, 4, 9],
        ['Rohan', 234, 5, 9], ['Meera', 240, 7, 12], ['Liam', 64, 5, 8], ['Tessa', 75, 4, 5],
        ['Kerry', 84, 4, 7], ['Ria', 96, 7, 12], ['Devon', 104, 5, 8], ['Nadia', 108, 7, 12],
        ['Tariq', 112, 5, 8], ['Sonia', 115, 3, 5], ['Kevin', 120, 5, 6], ['Priya', 128, 3, 8],
        ['Marcus', 135, 7, 9], ['Alicia', 144, 5, 8], ['Kyle', 152, 5, 8], ['Dana', 165, 4, 5],
        ['Rohan', 176, 5, 8],
      ],
      render([name, total, n, d], S) {
        const ans = (total / d) * n;
        const pron = ['Kerry', 'Devon', 'Tariq', 'Kevin', 'Marcus', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} has ${total} oranges. ${pron} sells ${S.frac(n, d)} of them.<br>How many oranges does ${name} sell?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} oranges</b> — ${n}/${d} &times; ${total} = ${n} &times; ${total / d} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [13, 37, 38],
      variants: [
        [[1, 4, 9, 16], 25, 'Square numbers: 1², 2², 3², 4², 5² = 25'],
        [[4, 9, 16, 25], 36, 'Square numbers: 2², 3², 4², 5², 6² = 36'],
        [[9, 16, 25, 36], 49, 'Square numbers: 3², 4², 5², 6², 7² = 49'],
        [[16, 25, 36, 49], 64, 'Square numbers: 4², 5², 6², 7², 8² = 64'],
        [[25, 36, 49, 64], 81, 'Square numbers: 5², 6², 7², 8², 9² = 81'],
        [[36, 49, 64, 81], 100, 'Square numbers: 6², 7², 8², 9², 10² = 100'],
        [[49, 64, 81, 100], 121, 'Square numbers: 7², 8², 9², 10², 11² = 121'],
        [[64, 81, 100, 121], 144, 'Square numbers: 8², 9², 10², 11², 12² = 144'],
        [[1, 3, 6, 10], 15, 'Triangular numbers (+2, +3, +4, +5): 10 + 5 = 15'],
        [[3, 6, 10, 15], 21, 'Triangular numbers (+3, +4, +5, +6): 15 + 6 = 21'],
        [[2, 5, 10, 17], 26, 'n² + 1 (+3, +5, +7, +9): 17 + 9 = 26'],
        [[3, 6, 11, 18], 27, 'n² + 2 (+3, +5, +7, +9): 18 + 9 = 27'],
        [[2, 6, 12, 20], 30, 'n(n+1) (+4, +6, +8, +10): 20 + 10 = 30'],
        [[5, 8, 13, 20], 29, 'Add consecutive odd numbers (+3, +5, +7, +9): 20 + 9 = 29'],
        [[2, 8, 18, 32], 50, '2 × n² (2×1, 2×4, 2×9, 2×16, 2×25 = 50)'],
        [[4, 16, 36, 64], 100, 'Even square numbers: 2², 4², 6², 8², 10² = 100'],
        [[6, 10, 15, 21], 28, 'Triangular numbers (+4, +5, +6, +7): 21 + 7 = 28'],
        [[10, 15, 21, 28], 36, 'Triangular numbers (+5, +6, +7, +8): 28 + 8 = 36'],
        [[15, 21, 28, 36], 45, 'Triangular numbers (+6, +7, +8, +9): 36 + 9 = 45'],
        [[21, 28, 36, 45], 55, 'Triangular numbers (+7, +8, +9, +10): 45 + 10 = 55'],
        [[28, 36, 45, 55], 66, 'Triangular numbers (+8, +9, +10, +11): 55 + 11 = 66'],
        [[36, 45, 55, 66], 78, 'Triangular numbers (+9, +10, +11, +12): 66 + 12 = 78'],
        [[1, 9, 25, 49], 81, 'Odd square numbers: 1², 3², 5², 7², 9² = 81'],
        [[9, 25, 49, 81], 121, 'Odd square numbers: 3², 5², 7², 9², 11² = 121'],
        [[25, 49, 81, 121], 169, 'Odd square numbers: 5², 7², 9², 11², 13² = 169'],
        [[16, 36, 64, 100], 144, 'Even square numbers: 4², 6², 8², 10², 12² = 144'],
        [[36, 64, 100, 144], 196, 'Even square numbers: 6², 8², 10², 12², 14² = 196'],
        [[3, 8, 15, 24], 35, 'n² − 1 (+5, +7, +9, +11): 24 + 11 = 35'],
        [[8, 15, 24, 35], 48, 'n² − 1 (+7, +9, +11, +13): 35 + 13 = 48'],
        [[15, 24, 35, 48], 63, 'n² − 1 (+9, +11, +13, +15): 48 + 15 = 63'],
        [[24, 35, 48, 63], 80, 'n² − 1 (+11, +13, +15, +17): 63 + 17 = 80'],
        [[5, 10, 17, 26], 37, 'n² + 1 (+5, +7, +9, +11): 26 + 11 = 37'],
        [[10, 17, 26, 37], 50, 'n² + 1 (+7, +9, +11, +13): 37 + 13 = 50'],
        [[17, 26, 37, 50], 65, 'n² + 1 (+9, +11, +13, +15): 50 + 15 = 65'],
        [[4, 7, 12, 19], 28, 'n² + 3 (+3, +5, +7, +9): 19 + 9 = 28'],
        [[7, 12, 19, 28], 39, 'n² + 3 (+5, +7, +9, +11): 28 + 11 = 39'],
        [[6, 9, 14, 21], 30, 'n² + 5 (+3, +5, +7, +9): 21 + 9 = 30'],
        [[11, 14, 19, 26], 35, 'n² + 10 (+3, +5, +7, +9): 26 + 9 = 35'],
        [[6, 12, 20, 30], 42, 'n(n+1) (+6, +8, +10, +12): 30 + 12 = 42'],
        [[12, 20, 30, 42], 56, 'n(n+1) (+8, +10, +12, +14): 42 + 14 = 56'],
        [[20, 30, 42, 56], 72, 'n(n+1) (+10, +12, +14, +16): 56 + 16 = 72'],
        [[30, 42, 56, 72], 90, 'n(n+1) (+12, +14, +16, +18): 72 + 18 = 90'],
        [[8, 18, 32, 50], 72, '2 × n² (2×4, 2×9, 2×16, 2×25, 2×36 = 72)'],
        [[18, 32, 50, 72], 98, '2 × n² (2×9, 2×16, 2×25, 2×36, 2×49 = 98)'],
        [[32, 50, 72, 98], 128, '2 × n² (2×16, 2×25, 2×36, 2×49, 2×64 = 128)'],
        [[3, 12, 27, 48], 75, '3 × n² (3×1, 3×4, 3×9, 3×16, 3×25 = 75)'],
        [[12, 27, 48, 75], 108, '3 × n² (3×4, 3×9, 3×16, 3×25, 3×36 = 108)'],
        [[5, 20, 45, 80], 125, '5 × n² (5×1, 5×4, 5×9, 5×16, 5×25 = 125)'],
        [[1, 8, 27, 64], 125, 'Cube numbers: 1³, 2³, 3³, 4³, 5³ = 125'],
        [[8, 27, 64, 125], 216, 'Cube numbers: 2³, 3³, 4³, 5³, 6³ = 216'],
        [[2, 4, 8, 16], 32, 'Double each term (×2): 16 × 2 = 32'],
        [[3, 6, 12, 24], 48, 'Double each term (×2): 24 × 2 = 48'],
        [[5, 10, 20, 40], 80, 'Double each term (×2): 40 × 2 = 80'],
        [[4, 8, 16, 32], 64, 'Double each term (×2): 32 × 2 = 64'],
        [[7, 14, 28, 56], 112, 'Double each term (×2): 56 × 2 = 112'],
        [[1, 3, 9, 27], 81, 'Triple each term (×3): 27 × 3 = 81'],
        [[1, 3, 7, 13], 21, 'Add consecutive even numbers (+2, +4, +6, +8): 13 + 8 = 21'],
        [[2, 5, 11, 20], 32, 'Add multiples of 3 (+3, +6, +9, +12): 20 + 12 = 32'],
        [[1, 5, 13, 25], 41, 'Add multiples of 4 (+4, +8, +12, +16): 25 + 16 = 41'],
        [[5, 10, 20, 35], 55, 'Add multiples of 5 (+5, +10, +15, +20): 35 + 20 = 55'],
        [[81, 100, 121, 144], 169, 'Square numbers: 9², 10², 11², 12², 13² = 169'],
      ],
      render([seq, ans, reason]) {
        const bw = 64, bh = 24, stepX = 32, stepY = 24;
        let boxes = '';
        for (let i = 0; i < 5; i++) {
          const x = 16 + i * stepX;
          const y = 114 - i * stepY;
          const val = i < 4 ? seq[i] : '';
          boxes += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.35"/>`;
          if (val !== '') {
            boxes += `<text x="${x + bw / 2}" y="${y + 17}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${val}</text>`;
          }
        }
        return {
          promptHtml: '<p class="q-text">Complete the number pattern below.</p>',
          diagramHtml: `<svg viewBox="0 0 240 148" width="225" height="138" aria-label="Number pattern staircase">${boxes}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${reason}.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [3, 'Add', 12, 42], [4, 'Add', 15, 47], [5, 'Add', 18, 63], [3, 'Subtract', 9, 33],
        [6, 'Add', 14, 62], [4, 'Subtract', 12, 36], [7, 'Add', 11, 60], [5, 'Subtract', 15, 50],
        [8, 'Add', 16, 72], [3, 'Add', 21, 57], [6, 'Subtract', 18, 48], [9, 'Add', 13, 67],
        [4, 'Add', 24, 80], [5, 'Add', 25, 95], [7, 'Subtract', 14, 49], [8, 'Subtract', 20, 60],
        [2, 'Add', 14, 38], [2, 'Subtract', 8, 26], [3, 'Add', 15, 51],
        [3, 'Subtract', 11, 40], [4, 'Add', 13, 57], [4, 'Subtract', 15, 45],
        [5, 'Add', 12, 67], [5, 'Subtract', 18, 57], [6, 'Add', 17, 71],
        [6, 'Subtract', 13, 59], [7, 'Add', 16, 79], [7, 'Subtract', 19, 65],
        [8, 'Add', 15, 87], [8, 'Subtract', 17, 79], [9, 'Add', 14, 86],
        [9, 'Subtract', 18, 72], [3, 'Add', 27, 72], [4, 'Add', 19, 75],
        [5, 'Add', 23, 88], [6, 'Add', 22, 94], [7, 'Add', 25, 81],
        [8, 'Add', 24, 88], [9, 'Add', 21, 93], [10, 'Add', 17, 97],
        [3, 'Subtract', 14, 43], [4, 'Subtract', 19, 53], [5, 'Subtract', 22, 63],
        [6, 'Subtract', 25, 59], [7, 'Subtract', 21, 70], [8, 'Subtract', 23, 81],
        [9, 'Subtract', 24, 84], [10, 'Subtract', 15, 75], [11, 'Add', 12, 89],
        [12, 'Add', 15, 99], [11, 'Subtract', 14, 74], [12, 'Subtract', 18, 78],
        [2, 'Add', 29, 65], [3, 'Add', 31, 88], [4, 'Add', 28, 96],
        [5, 'Subtract', 27, 68], [6, 'Add', 19, 97], [7, 'Add', 18, 95],
        [8, 'Subtract', 28, 68], [9, 'Add', 27, 99], [4, 'Subtract', 16, 60],
      ],
      render([mult, op, num, res]) {
        const mid = op === 'Add' ? res - num : res + num;
        const ans = mid / mult;
        const invOp = op === 'Add' ? '&minus;' : '+';
        return {
          promptHtml: '<p class="q-text">Write the correct number in the circle to give the result shown.</p>',
          diagramHtml: `<svg viewBox="0 0 150 245" width="142" height="232" aria-label="Function machine flowchart">
            <circle cx="75" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M70 48 L80 48 L80 62 L86 62 L75 73 L64 62 L70 62 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <rect x="38" y="76" width="74" height="36" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Multiply</text>
            <text x="75" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">by ${mult}</text>
            <path d="M70 116 L80 116 L80 128 L86 128 L75 139 L64 128 L70 128 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <polygon points="44,142 106,142 75,186" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${op}</text>
            <text x="75" y="171" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${num}</text>
            <path d="M70 189 L80 189 L80 200 L86 200 L75 210 L64 200 L70 200 Z" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
            <rect x="38" y="213" width="74" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="232" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${res}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: (${res} ${invOp} ${num}) &divide; ${mult} = ${mid} &divide; ${mult} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'coins',
      syllabusObj: [14, 15, 88],
      variants: [
        ['Nikki', 7.00, 25], ['Maya', 9.00, 25], ['Toby', 6.50, 25], ['Zara', 8.25, 25],
        ['Ravi', 4.50, 10], ['Sasha', 6.00, 25], ['Andre', 5.75, 25], ['Leah', 11.00, 25],
        ['Kiran', 3.80, 10], ['Chloe', 12.50, 25], ['Joel', 4.25, 25], ['Nia', 10.75, 25],
        ['Shane', 5.40, 10], ['Rhea', 13.00, 25], ['Devon', 9.50, 25], ['Anya', 7.75, 25],
        ['Nikki', 5, 25], ['Maya', 5.25, 25], ['Toby', 5.5, 25], ['Zara', 6.25, 25],
        ['Ravi', 6.75, 25], ['Sasha', 7.25, 25], ['Andre', 7.5, 25], ['Leah', 8, 25],
        ['Kiran', 8.5, 25], ['Chloe', 8.75, 25], ['Joel', 9.25, 25], ['Nia', 9.75, 25],
        ['Shane', 10, 25], ['Rhea', 10.25, 25], ['Devon', 10.5, 25], ['Anya', 11.25, 25],
        ['Nikki', 11.5, 25], ['Maya', 11.75, 25], ['Toby', 12, 25], ['Zara', 12.25, 25],
        ['Ravi', 13.5, 25], ['Sasha', 14, 25], ['Andre', 14.75, 25], ['Leah', 15.25, 25],
        ['Kiran', 16.5, 25], ['Chloe', 2.6, 10], ['Joel', 3.2, 10], ['Nia', 3.5, 10],
        ['Shane', 4.2, 10], ['Rhea', 4.8, 10], ['Devon', 5.6, 10], ['Anya', 6.3, 10],
        ['Nikki', 6.8, 10], ['Maya', 7.4, 10], ['Toby', 8.2, 10], ['Zara', 8.9, 10],
        ['Ravi', 9.6, 10], ['Sasha', 2.25, 5], ['Andre', 2.75, 5], ['Leah', 3.15, 5],
        ['Kiran', 3.45, 5], ['Chloe', 3.85, 5], ['Joel', 4.15, 5], ['Nia', 4.65, 5],
        ['Shane', 5.35, 5],
      ],
      render([name, total, coin]) {
        const cents = Math.round(total * 100);
        const ans = cents / coin;
        const pron = ['Toby', 'Ravi', 'Andre', 'Kiran', 'Joel', 'Shane', 'Devon'].includes(name) ? ['his', 'he'] : ['her', 'she'];
        return {
          promptHtml: `<p class="q-text">${name} has a total of $${total.toFixed(2)} in ${pron[0]} piggy bank. If ${pron[1]} only saves ${coin}&cent; coins, how many ${coin}&cent; coins does ${pron[1]} have?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} coins</b> — $${total.toFixed(2)} = ${cents}&cent;; ${cents} &divide; ${coin} = <b>${ans}</b> coins.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 140],
      variants: [
        [4, 15], [4, 18], [4, 22], [4, 13],
        [4, 25], [3, 19], [5, 14], [6, 12],
        [4, 27], [3, 24], [5, 17], [6, 15],
        [4, 32], [5, 11], [6, 18], [4, 19],
        [3, 7], [4, 7], [5, 7], [6, 7], [3, 8], [4, 8],
        [5, 8], [6, 8], [3, 9], [4, 9], [5, 9], [6, 9],
        [3, 10], [4, 10], [5, 10], [6, 10], [3, 12], [4, 12],
        [5, 12], [3, 13], [5, 13], [6, 13], [3, 14], [4, 14],
        [6, 14], [3, 15], [5, 15], [3, 16], [4, 16], [5, 16],
        [6, 16], [3, 17], [4, 17], [6, 17], [3, 18], [5, 18],
        [3, 20], [4, 20], [5, 20], [6, 20], [3, 21], [4, 21],
        [5, 21], [6, 21], [3, 23],
      ],
      render([sides, len]) {
        const ans = sides * len;
        let shapeSvg;
        if (sides === 4) {
          shapeSvg = `<polygon points="36,104 66,24 174,24 144,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="184" y1="26" x2="154" y2="104" stroke="#111" stroke-width="1.2" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
            <text x="176" y="70" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else if (sides === 3) {
          shapeSvg = `<polygon points="105,18 46,110 164,110" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="150" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else if (sides === 5) {
          shapeSvg = `<polygon points="105,16 164,56 142,114 68,114 46,56" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="164" y="92" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else {
          shapeSvg = `<polygon points="75,20 135,20 165,66 135,112 75,112 45,66" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="164" y="46" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        }
        return {
          promptHtml: '<p class="q-text">The shape below has sides that are all equal.<br>What is the perimeter of this shape?</p>',
          diagramHtml: `<svg viewBox="0 0 240 124" width="225" height="116" aria-label="Equal-sided polygon">
            <defs>
              <marker id="p-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
              <marker id="p-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
            </defs>
            ${shapeSvg}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${sides} equal sides &times; ${len} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [12, 37, 150],
      variants: [
        [11], [9], [12], [8], [7], [13], [14], [15],
        [6], [10], [16], [17], [18], [19], [20], [5],
        [3], [4], [21],
        [22], [23], [24],
        [25], [26], [27],
        [28], [29], [30],
        [31], [32], [35],
        [40], [45], [50],
        [60], [70], [80],
        [90], [100], [6, 'square tile'],
        [7, 'square card'], [8, 'square mat'], [9, 'square handkerchief'],
        [10, 'square coaster'], [11, 'square napkin'], [12, 'square garden tile'],
        [13, 'square frame'], [14, 'square plaque'], [15, 'square mirror'],
        [16, 'square cushion'], [17, 'square photograph'], [18, 'square cake board'],
        [19, 'square poster'], [20, 'square chessboard'], [22, 'square signboard'],
        [24, 'square stepping stone'], [25, 'square windowpane'], [30, 'square tabletop'],
        [36, 'square rug'], [40, 'square tray'], [50, 'square tablecloth'],
      ],
      render([side, obj]) {
        const area = Number((side * side).toFixed(4));
        const label = obj || 'square';
        return {
          promptHtml: `<p class="q-text">The area of a ${label} is ${area} cm<sup>2</sup>. Calculate the length of <b>ONE</b> of its sides.</p>`,
          diagramHtml: '',
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — Side = &radic;${area} = <b>${side} cm</b> (since ${side} &times; ${side} = ${area}).`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'mixed_number', unit: 'hours',
      syllabusObj: [173, 174],
      variants: [
        ['Karen', 'Rio Claro', 'Port-of-Spain', 205],
        ['Marcus', 'San Fernando', 'Arima', 150],
        ['Priya', 'Point Fortin', 'Chaguanas', 165],
        ['Devon', 'Sangre Grande', 'Couva', 195],
        ['Sasha', 'Mayaro', 'Port-of-Spain', 210],
        ['Ravi', 'Princes Town', 'Tunapuna', 135],
        ['Nadia', 'Siparia', 'San Juan', 140],
        ['Kevin', 'Toco', 'Arima', 170],
        ['Alicia', 'Penal', 'Port-of-Spain', 225],
        ['Tariq', 'La Brea', 'Chaguanas', 155],
        ['Meera', 'Cedros', 'San Fernando', 190],
        ['Kyle', 'Maracas', 'Couva', 160],
        ['Tessa', 'Blanchisseuse', 'Arima', 145],
        ['Rohan', 'Guayaguayare', 'Chaguanas', 230],
        ['Chloe', 'Scarborough', 'Charlotteville', 105],
        ['Liam', 'Fyzabad', 'Port-of-Spain', 185],
        ['Karen', 'Arima', 'Port-of-Spain', 75], ['Marcus', 'Couva', 'San Fernando', 80],
        ['Priya', 'Chaguanas', 'Tunapuna', 85], ['Devon', 'San Juan', 'Arima', 90],
        ['Sasha', 'Princes Town', 'Couva', 95], ['Ravi', 'Siparia', 'San Fernando', 100],
        ['Nadia', 'Debe', 'Chaguanas', 110], ['Kevin', 'Penal', 'Couva', 115],
        ['Alicia', 'Valencia', 'Port-of-Spain', 125], ['Tariq', 'Sangre Grande', 'San Juan', 130],
        ['Meera', 'Mayaro', 'San Fernando', 150], ['Kyle', 'Rio Claro', 'Arima', 165],
        ['Tessa', 'Toco', 'Tunapuna', 175], ['Rohan', 'Cedros', 'Chaguanas', 195],
        ['Chloe', 'Point Fortin', 'Port-of-Spain', 200], ['Liam', 'Guayaguayare', 'Arima', 215],
        ['Karen', 'Blanchisseuse', 'Port-of-Spain', 140], ['Marcus', 'Maracas', 'San Fernando', 180],
        ['Priya', 'Fyzabad', 'Chaguanas', 125], ['Devon', 'La Brea', 'Port-of-Spain', 220],
        ['Sasha', 'Scarborough', 'Speyside', 95], ['Ravi', 'Roxborough', 'Crown Point', 110],
        ['Nadia', 'Diego Martin', 'Sangre Grande', 155], ['Kevin', 'Curepe', 'Point Fortin', 185],
        ['Alicia', 'Arouca', 'Mayaro', 160], ['Tariq', 'Port-of-Spain', 'Cedros', 235],
        ['Meera', 'San Fernando', 'Toco', 245], ['Kyle', 'Chaguanas', 'Blanchisseuse', 170],
        ['Tessa', 'Arima', 'Siparia', 210], ['Rohan', 'Couva', 'Mayaro', 145],
        ['Chloe', 'Tunapuna', 'Penal', 135], ['Liam', 'San Juan', 'La Brea', 190],
        ['Karen', 'Princes Town', 'Port-of-Spain', 155], ['Marcus', 'Rio Claro', 'San Fernando', 105],
        ['Priya', 'Debe', 'Arima', 165], ['Devon', 'Valencia', 'Couva', 115],
        ['Sasha', 'Fyzabad', 'Tunapuna', 150], ['Ravi', 'Siparia', 'Port-of-Spain', 225],
        ['Nadia', 'Sangre Grande', 'Point Fortin', 250], ['Kevin', 'Mayaro', 'Chaguanas', 175],
        ['Alicia', 'Toco', 'Port-of-Spain', 205], ['Tariq', 'Cedros', 'Arima', 255],
        ['Meera', 'Scarborough', 'Castara', 80], ['Kyle', 'Maracas', 'Chaguanas', 130],
        ['Tessa', 'Diego Martin', 'Rio Claro', 195],
      ],
      render([name, from, to, mins]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const h = Math.floor(mins / 60);
        const rem = mins % 60;
        const g = gcd(rem, 60);
        const rn = rem / g, rd = 60 / g;
        const str = rem === 0 ? `${h}` : `${h} ${rn}/${rd}`;
        const pron = ['Marcus', 'Devon', 'Ravi', 'Kevin', 'Tariq', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s journey from ${from} to ${to} took ${mins} minutes. How many <b>HOURS</b> did ${pron} journey take?</p>`,
          diagramHtml: '',
          answer: { str, dec: mins / 60 },
          solutionHtml: `<b>Answer: ${str} hours</b> — ${mins} &divide; 60 = ${h} remainder ${rem} = ${h} ${rem}/60 = <b>${str} hours</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'pencils',
      syllabusObj: [29, 88],
      variants: [
        ['Lisle', 6.00, 1.25], ['Amir', 8.00, 1.50], ['Sonia', 10.00, 1.75],
        ['Jaden', 9.00, 1.25], ['Kira', 7.50, 1.20], ['Omar', 11.00, 1.50],
        ['Leah', 12.00, 2.25], ['Dane', 8.50, 1.25], ['Nia', 15.00, 2.40],
        ['Caleb', 14.00, 2.50], ['Zoe', 9.50, 1.75], ['Ryan', 13.00, 2.25],
        ['Talia', 7.00, 1.30], ['Evan', 16.00, 2.75], ['Mina', 10.50, 1.60],
        ['Seth', 18.00, 3.25],
        ['Lisle', 5, 1.2], ['Amir', 5.5, 1.25], ['Sonia', 6.5, 1.4], ['Jaden', 7, 1.5],
        ['Kira', 7.5, 1.6], ['Omar', 8, 1.75], ['Leah', 8.5, 1.8], ['Dane', 9, 1.6],
        ['Nia', 9.5, 1.4], ['Caleb', 10, 1.3], ['Zoe', 10.5, 1.8], ['Ryan', 11, 1.8],
        ['Talia', 11.5, 2.25], ['Evan', 12, 1.75], ['Mina', 12.5, 2.4], ['Seth', 13, 1.8],
        ['Kerry', 13.5, 2.1], ['Ria', 14, 2.25], ['Devon', 14.5, 2.75], ['Priya', 15, 2.25],
        ['Tariq', 15.5, 2.5], ['Maya', 16, 2.25], ['Kyle', 16.5, 2.5], ['Anya', 17, 2.4],
        ['Lisle', 17.5, 3.25], ['Amir', 18, 2.75], ['Sonia', 18.5, 3.5], ['Jaden', 19, 2.75],
        ['Kira', 19.5, 3.5], ['Omar', 20, 3.25], ['Leah', 6, 1.1], ['Dane', 7, 1.25],
        ['Nia', 8, 1.3], ['Caleb', 9, 1.4], ['Zoe', 10, 1.6], ['Ryan', 11, 1.75],
        ['Talia', 12, 2.1], ['Evan', 13, 2.4], ['Mina', 14, 2.75], ['Seth', 15, 2.75],
        ['Kerry', 16, 3.25], ['Ria', 17, 3.5], ['Devon', 18, 3.75], ['Priya', 20, 2.75],
        ['Tariq', 21, 3.25],
      ],
      render([name, cash, price]) {
        const ans = Math.floor(cash / price + 1e-9);
        const spent = ans * price;
        const left = cash - spent;
        return {
          promptHtml: `<p class="q-text">${name} has $${cash.toFixed(2)}. Pencils are sold at $${price.toFixed(2)} each. What is the <b>GREATEST</b> number of pencils that ${name} can buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pencils</b> — ${ans} &times; $${price.toFixed(2)} = $${spent.toFixed(2)} (change $${left.toFixed(2)}, which is less than $${price.toFixed(2)}).`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [24, 88, 96],
      variants: [
        ['Ron', 'Mac', 4, 3.00, 5, 4.00],
        ['Sam', 'Leo', 4, 3.60, 5, 4.00],
        ['Ava', 'Mia', 3, 2.40, 4, 3.00],
        ['Ben', 'Dan', 5, 3.50, 4, 3.20],
        ['Zoe', 'Kim', 6, 4.80, 5, 4.50],
        ['Ian', 'Roy', 4, 5.00, 5, 6.00],
        ['Joy', 'Fay', 3, 3.30, 5, 5.00],
        ['Max', 'Eli', 5, 4.50, 6, 6.00],
        ['Nia', 'Tia', 4, 2.80, 3, 2.40],
        ['Jay', 'Ray', 6, 5.40, 4, 3.20],
        ['Eva', 'Lia', 5, 6.25, 4, 5.20],
        ['Ned', 'Ted', 3, 2.70, 5, 4.00],
        ['Amy', 'Bea', 4, 4.40, 6, 7.20],
        ['Ken', 'Rex', 5, 3.75, 4, 3.40],
        ['Sue', 'Pam', 6, 7.50, 5, 6.00],
        ['Gus', 'Hal', 3, 4.20, 4, 5.20],
        ['Ana', 'Zoe', 3, 2.1, 4, 3], ['Cal', 'Dex', 4, 3.2, 5, 3.75], ['Eli', 'Fay', 5, 4.25, 4, 3.6],
        ['Gia', 'Hana', 6, 5.1, 5, 4], ['Ivo', 'Jax', 3, 2.55, 5, 4.5], ['Kai', 'Liv', 4, 3.8, 6, 5.4],
        ['Mae', 'Noa', 5, 4.75, 3, 2.7], ['Oli', 'Pia', 6, 4.5, 4, 3.2], ['Rio', 'Sky', 3, 3.6, 4, 4.6],
        ['Taj', 'Uma', 4, 4.2, 5, 5.5], ['Val', 'Wes', 5, 5.25, 6, 6], ['Yara', 'Zed', 6, 6.3, 5, 5.5],
        ['Ari', 'Brie', 3, 2.85, 4, 3.6], ['Cam', 'Dev', 4, 4.8, 5, 5.75], ['Emi', 'Finn', 5, 6, 4, 5],
        ['Gabe', 'Hope', 6, 6.9, 5, 5.5], ['Isla', 'Jude', 3, 3.15, 5, 5], ['Kira', 'Luke', 4, 3.4, 6, 5.4],
        ['Mila', 'Noah', 5, 4, 6, 5.1], ['Owen', 'Ruby', 6, 5.7, 4, 3.6], ['Sara', 'Toby', 3, 3.9, 4, 5],
        ['Vera', 'Will', 4, 5.2, 5, 6.25], ['Zara', 'Adam', 5, 6.5, 6, 7.5], ['Cora', 'Drew', 6, 7.2, 5, 6.25],
        ['Eden', 'Gage', 3, 2.25, 5, 4], ['Jade', 'Koby', 4, 2.6, 5, 3.5], ['Lola', 'Milo', 5, 3.25, 4, 2.8],
        ['Nora', 'Omar', 6, 3.9, 4, 2.4], ['Rhea', 'Seth', 3, 4.5, 5, 7], ['Tia', 'Vince', 4, 5.6, 6, 8.1],
        ['Anya', 'Brad', 5, 7.25, 4, 6], ['Cleo', 'Cole', 6, 8.4, 5, 6.75], ['Dina', 'Eric', 4, 3, 6, 4.8],
        ['Faye', 'Greg', 5, 4.5, 3, 2.55], ['Gina', 'Hugh', 6, 5.4, 5, 4.25], ['Inez', 'Joel', 3, 3.45, 4, 4.4],
        ['Kaye', 'Leon', 4, 4.6, 5, 5.5], ['Lana', 'Mark', 5, 5.75, 6, 6.6], ['Mona', 'Neil', 6, 6.6, 4, 4.6],
        ['Nina', 'Paul', 3, 3.75, 5, 6], ['Rosa', 'Rudy', 4, 5.4, 5, 6.5], ['Sana', 'Sean', 5, 6.75, 4, 5.6],
        ['Tara', 'Troy', 6, 7.8, 5, 6.25], ['Veda', 'Wade', 3, 4.05, 4, 5.2], ['Wren', 'Zane', 4, 5.8, 6, 8.4],
      ],
      render([pA, pB, qA, cA, qB, cB]) {
        const uA = cA / qA, uB = cB / qB;
        const winner = uA < uB ? pA : pB;
        const winStall = uA < uB ? 'Stall A' : 'Stall B';
        const drawMangoes = (n, x0) => {
          let s = '';
          for (let i = 0; i < n; i++) {
            const cx = x0 + 24 + (i % 4) * 24 + (i >= 4 ? 12 : 0);
            const cy = i < 4 ? 32 : 16;
            s += `<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="11" transform="rotate(14 ${cx} ${cy})" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          }
          return s;
        };
        return {
          promptHtml: `<p class="q-text">${pA} purchased ${qA} mangoes from Stall A and ${pB} purchased ${qB} mangoes from Stall B.<br>Who bought the mangoes at a cheaper rate?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 116" width="320" height="110" aria-label="Mango stalls comparison">
            ${drawMangoes(qA, 16)}
            <path d="M12 104 L20 46 Q85 40 144 46 L152 104 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="82" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stall A</text>
            <text x="82" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${qA} for $${cA.toFixed(2)}</text>
            ${drawMangoes(qB, 184)}
            <path d="M180 104 L188 46 Q253 40 312 46 L320 104 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="250" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stall B</text>
            <text x="250" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${qB} for $${cB.toFixed(2)}</text>
          </svg>`,
          answer: [winner, winStall],
          solutionHtml: `<b>Answer: ${winner}</b> — ${pA} paid $${cA.toFixed(2)} &divide; ${qA} = $${uA.toFixed(2)}/mango; ${pB} paid $${cB.toFixed(2)} &divide; ${qB} = $${uB.toFixed(2)}/mango. <b>${winner}</b> (${winStall}) paid less per mango.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [156, 162],
      variants: [
        ['Soft Drink', 1, 4, 'Orange Juice', 275],
        ['Soft Drink', 1, 2, 'Orange Juice', 450],
        ['Water', 3, 4, 'Apple Juice', 800],
        ['Milk', 1, 4, 'Grape Juice', 220],
        ['Soft Drink', 2, 5, 'Mango Juice', 425],
        ['Water', 3, 5, 'Orange Juice', 550],
        ['Lemonade', 1, 2, 'Pineapple Juice', 525],
        ['Soft Drink', 3, 4, 'Apple Juice', 720],
        ['Milk', 1, 5, 'Orange Juice', 240],
        ['Water', 2, 5, 'Berry Juice', 380],
        ['Soft Drink', 4, 5, 'Mango Juice', 850],
        ['Lemonade', 1, 4, 'Guava Juice', 210],
        ['Milk', 3, 5, 'Apple Juice', 625],
        ['Water', 1, 2, 'Orange Juice', 480],
        ['Soft Drink', 3, 4, 'Pineapple Juice', 775],
        ['Milk', 4, 5, 'Grape Juice', 760],
        ['Soft Drink', 1, 8, 'Orange Juice', 150], ['Spring Water', 1, 8, 'Apple Juice', 110],
        ['Fresh Milk', 3, 8, 'Mango Juice', 350], ['Iced Tea', 3, 8, 'Grape Juice', 400],
        ['Fruit Punch', 5, 8, 'Guava Juice', 600], ['Coconut Water', 5, 8, 'Berry Juice', 650],
        ['Ginger Beer', 7, 8, 'Pineapple Juice', 850], ['Sorrel Drink', 7, 8, 'Cherry Juice', 900],
        ['Lemonade', 1, 10, 'Passion Juice', 120], ['Soft Drink', 1, 10, 'Apple Juice', 85],
        ['Spring Water', 3, 10, 'Mango Juice', 280], ['Fresh Milk', 3, 10, 'Grape Juice', 325],
        ['Iced Tea', 7, 10, 'Guava Juice', 675], ['Fruit Punch', 7, 10, 'Berry Juice', 725],
        ['Coconut Water', 9, 10, 'Pineapple Juice', 875], ['Ginger Beer', 9, 10, 'Cherry Juice', 920],
        ['Sorrel Drink', 1, 4, 'Passion Juice', 230], ['Lemonade', 1, 4, 'Orange Juice', 265],
        ['Soft Drink', 1, 4, 'Mango Juice', 290], ['Spring Water', 1, 2, 'Grape Juice', 475],
        ['Fresh Milk', 1, 2, 'Guava Juice', 540], ['Iced Tea', 1, 2, 'Berry Juice', 460],
        ['Fruit Punch', 3, 4, 'Pineapple Juice', 710], ['Coconut Water', 3, 4, 'Cherry Juice', 780],
        ['Ginger Beer', 3, 4, 'Passion Juice', 735], ['Sorrel Drink', 1, 5, 'Orange Juice', 185],
        ['Lemonade', 1, 5, 'Apple Juice', 215], ['Soft Drink', 1, 5, 'Grape Juice', 235],
        ['Spring Water', 2, 5, 'Guava Juice', 375], ['Fresh Milk', 2, 5, 'Berry Juice', 430],
        ['Iced Tea', 2, 5, 'Pineapple Juice', 415], ['Fruit Punch', 3, 5, 'Cherry Juice', 580],
        ['Coconut Water', 3, 5, 'Passion Juice', 620], ['Ginger Beer', 3, 5, 'Orange Juice', 645],
        ['Sorrel Drink', 4, 5, 'Apple Juice', 785], ['Lemonade', 4, 5, 'Mango Juice', 825],
        ['Soft Drink', 4, 5, 'Guava Juice', 840], ['Spring Water', 3, 8, 'Berry Juice', 360],
        ['Fresh Milk', 5, 8, 'Pineapple Juice', 640], ['Iced Tea', 7, 8, 'Cherry Juice', 860],
        ['Fruit Punch', 3, 10, 'Passion Juice', 315], ['Coconut Water', 7, 10, 'Orange Juice', 685],
        ['Ginger Beer', 9, 10, 'Apple Juice', 890], ['Sorrel Drink', 1, 2, 'Mango Juice', 515],
        ['Lemonade', 3, 4, 'Grape Juice', 765],
      ],
      render([bName, n, d, cName, cMl]) {
        const bMl = (1000 * n) / d;
        const win = cMl > bMl ? cName : bName;
        const bWords = bName.split(' '), cWords = cName.split(' ');
        return {
          promptHtml: '<p class="q-text">Two containers are shown below. Which container holds more?</p>',
          diagramHtml: `<svg viewBox="0 0 280 156" width="265" height="148" aria-label="Liquid containers">
            <rect x="64" y="10" width="22" height="10" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <path d="M67 20 L67 34 L50 56 L50 136 Q50 144 62 144 L88 144 Q100 144 100 136 L100 56 L83 34 L83 20 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="50" y="70" width="50" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="75" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${bWords[0]}</text>
            <text x="75" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${bWords[1] || ''}</text>
            <text x="64" y="119" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${n}</text>
            <line x1="58" y1="122" x2="70" y2="122" stroke="#111" stroke-width="1.1"/>
            <text x="64" y="133" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${d}</text>
            <text x="84" y="126" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Litre</text>

            <ellipse cx="196" cy="52" rx="34" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M162 52 L162 136 A34 10 0 0 0 230 136 L230 52" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="162" y1="76" x2="230" y2="76" stroke="#111" stroke-width="1.1"/>
            <line x1="162" y1="108" x2="230" y2="108" stroke="#111" stroke-width="1.1"/>
            <text x="196" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${cWords[0]}</text>
            <text x="196" y="103" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${cWords[1] || ''}</text>
            <text x="196" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${cMl} ml</text>
          </svg>`,
          answer: [win, `${win} container`, win.split(' ')[0]],
          solutionHtml: `<b>Answer: ${win}</b> — ${n}/${d} Litre = ${bMl} ml vs ${cMl} ml. Since ${Math.max(bMl, cMl)} ml &gt; ${Math.min(bMl, cMl)} ml, <b>${win}</b> holds more.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['sq_pyr_star'], ['cube_cross'], ['cuboid_std'], ['tri_prism_1'],
        ['cylinder_1'], ['tetrahedron'], ['cone_net'], ['cube_t'],
        ['cube_z'], ['sq_pyr_fan'], ['cuboid_tall'], ['tri_prism_2'],
        ['cylinder_2'], ['rect_pyr'], ['cube_stair'], ['tri_prism_3'],
        ['cube_hex', [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2]]],
        ['cube_hex', [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]]],
        ['cube_hex', [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]]],
        ['cube_hex', [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [2, 2]]],
        ['cube_hex', [[0, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]],
        ['cube_hex', [[1, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]],
        ['cube_hex', [[2, 0], [0, 1], [1, 1], [2, 1], [2, 2], [3, 2]]],
        ['cube_hex', [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]],
        ['cuboid_net', 40, 24, 50, 0, 2, false],
        ['cuboid_net', 42, 22, 46, 0, 0, false],
        ['cuboid_net', 36, 20, 56, 1, 3, false],
        ['cuboid_net', 44, 24, 42, 2, 0, false],
        ['cuboid_net', 34, 22, 54, 0, 2, true],
        ['cuboid_net', 36, 20, 58, 1, 3, true],
        ['cuboid_net', 32, 20, 62, 0, 0, true],
        ['tri_prism_net', 36, 36, 52, 0, 0, false],
        ['tri_prism_net', 36, 36, 52, 2, 2, false],
        ['tri_prism_net', 36, 36, 52, 0, 1, false],
        ['tri_prism_net', 36, 36, 52, 2, 0, false],
        ['tri_prism_net', 40, 28, 48, 1, 1, false],
        ['tri_prism_net', 34, 34, 60, 1, 1, true],
        ['tri_prism_net', 34, 34, 56, 0, 2, true],
        ['tri_prism_net', 38, 26, 58, 1, 1, true],
        ['sq_pyr_net', 'diamond'],
        ['sq_pyr_net', 'chain31'],
        ['sq_pyr_net', 'opp22'],
        ['sq_pyr_net', 'tall_star'],
        ['rect_pyr_net', 'vert_star'],
        ['rect_pyr_net', 'wide_star'],
        ['rect_pyr_net', 'tall_star'],
        ['tet_net', 'strip_h'],
        ['tet_net', 'strip_up'],
        ['tet_net', 'inv_tri'],
        ['cyl_net', 'vert_center'],
        ['cyl_net', 'vert_stag'],
        ['cyl_net', 'horiz_left'],
        ['cyl_net', 'horiz_right'],
        ['cone_net', 'semi'],
        ['cone_net', 'inv'],
        ['cone_net', 'side'],
        ['cone_net', 'narrow'],
        ['poly_prism_net', 5, 2, 2],
        ['poly_prism_net', 6, 2, 3],
        ['poly_pyr_net', 5],
        ['poly_pyr_net', 6],
      ],
      render(v) {
        const [kind] = v;
        const map = {
          sq_pyr_star: {
            ans: ['Square-based pyramid', 'Square pyramid', 'Pyramid'],
            svg: `<rect x="85" y="55" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,55 125,55 105,15" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="125,55 125,95 165,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,95 125,95 105,135" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,55 85,95 45,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: 'A square base with 4 congruent triangular faces folds into a <b>square-based pyramid</b>.',
          },
          cube_cross: {
            ans: ['Cube'],
            svg: `<rect x="90" y="15" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="58" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="122" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="79" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="111" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a cross net fold into a <b>cube</b>.',
          },
          cuboid_std: {
            ans: ['Cuboid', 'Rectangular prism'],
            svg: `<rect x="85" y="16" width="44" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="61" y="40" width="24" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="40" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="129" y="40" width="24" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="84" width="44" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="108" width="44" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 rectangular faces fold into a <b>cuboid</b> (rectangular prism).',
          },
          tri_prism_1: {
            ans: ['Triangular prism'],
            svg: `<rect x="46" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="86" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="126" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="86,54 126,54 106,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="86,98 126,98 106,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangular faces and 2 triangular bases fold into a <b>triangular prism</b>.',
          },
          cylinder_1: {
            ans: ['Cylinder'],
            svg: `<rect x="48" y="52" width="114" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="31" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="119" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 curved rectangular body and 2 circular ends fold into a <b>cylinder</b>.',
          },
          tetrahedron: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'],
            svg: `<polygon points="105,24 55,112 155,112" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="80,68 130,68 105,112" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '4 equilateral triangular faces fold into a <b>triangular-based pyramid</b> (tetrahedron).',
          },
          cone_net: {
            ans: ['Cone'],
            svg: `<path d="M105 92 L58 34 A74 74 0 0 1 152 34 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="116" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: 'A circular sector and 1 circular base fold into a <b>cone</b>.',
          },
          cube_t: {
            ans: ['Cube'],
            svg: `<rect x="50" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="110" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="140" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="64" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="94" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a T-net fold into a <b>cube</b>.',
          },
          cube_z: {
            ans: ['Cube'],
            svg: `<rect x="44" y="42" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="74" y="42" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="74" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="104" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="104" y="102" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="134" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares fold into a <b>cube</b>.',
          },
          sq_pyr_fan: {
            ans: ['Square-based pyramid', 'Square pyramid', 'Pyramid'],
            svg: `<rect x="76" y="76" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="76,76 120,76 98,32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="76,76 98,32 52,44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="120,76 98,32 144,44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="120,76 120,120 162,98" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 square base and 4 congruent triangles fold into a <b>square-based pyramid</b>.',
          },
          cuboid_tall: {
            ans: ['Cuboid', 'Rectangular prism'],
            svg: `<rect x="38" y="46" width="34" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="72" y="46" width="24" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="46" width="34" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="130" y="46" width="24" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="38" y="22" width="34" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="104" width="34" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 rectangular faces fold into a <b>cuboid</b> (rectangular prism).',
          },
          tri_prism_2: {
            ans: ['Triangular prism'],
            svg: `<rect x="52" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="88" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="124" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="52,48 88,48 70,16" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="124,102 160,102 142,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangles and 2 triangles fold into a <b>triangular prism</b>.',
          },
          cylinder_2: {
            ans: ['Cylinder'],
            svg: `<rect x="44" y="54" width="122" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="72" cy="34" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="138" cy="116" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 rectangle and 2 congruent circles fold into a <b>cylinder</b>.',
          },
          rect_pyr: {
            ans: ['Rectangular-based pyramid', 'Rectangular pyramid', 'Pyramid'],
            svg: `<rect x="74" y="58" width="62" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,58 136,58 105,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,94 136,94 105,134" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,58 74,94 34,76" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="136,58 136,94 176,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 rectangular base and 4 triangular faces fold into a <b>rectangular-based pyramid</b>.',
          },
          cube_stair: {
            ans: ['Cube'],
            svg: `<rect x="40" y="28" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="68" y="28" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="68" y="56" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="56" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="84" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="124" y="84" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a staircase net fold into a <b>cube</b>.',
          },
          tri_prism_3: {
            ans: ['Triangular prism'],
            svg: `<rect x="46" y="52" width="42" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="88" y="52" width="32" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="120" y="52" width="42" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="88,52 120,52 104,16" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="88,98 120,98 104,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangular faces and 2 isosceles triangular bases fold into a <b>triangular prism</b>.',
          },
        };
        let info = v.length === 1 ? map[kind] : null;
        if (!info) {
          if (kind === 'cube_hex') {
            const cells = v[1];
            const maxC = Math.max(...cells.map((p) => p[0]));
            const maxR = Math.max(...cells.map((p) => p[1]));
            const s = Math.min(28, Math.floor(170 / (maxC + 1)), Math.floor(124 / (maxR + 1)));
            const ox = (210 - (maxC + 1) * s) / 2;
            const oy = (150 - (maxR + 1) * s) / 2;
            const svg = cells.map(([c, r]) => `<rect x="${(ox + c * s).toFixed(1)}" y="${(oy + r * s).toFixed(1)}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
            info = { ans: ['Cube'], svg, sol: '6 congruent square faces in a valid hexomino net fold into a <b>cube</b>.' };
          } else if (kind === 'cuboid_net') {
            const [, w, d, h, topI, botI, vert] = v;
            const widths = [w, d, w, d];
            let svg = '';
            if (!vert) {
              const totW = 2 * (w + d);
              const flapTopH = topI % 2 === 0 ? d : w;
              const flapBotH = botI % 2 === 0 ? d : w;
              const ox = (210 - totW) / 2;
              const oy = (150 - (h + flapTopH + flapBotH)) / 2 + flapTopH;
              let cx = ox;
              const xs = [];
              for (let i = 0; i < 4; i++) {
                xs.push(cx);
                svg += `<rect x="${cx.toFixed(1)}" y="${oy.toFixed(1)}" width="${widths[i]}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
                cx += widths[i];
              }
              svg += `<rect x="${xs[topI].toFixed(1)}" y="${(oy - flapTopH).toFixed(1)}" width="${widths[topI]}" height="${flapTopH}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
              svg += `<rect x="${xs[botI].toFixed(1)}" y="${(oy + h).toFixed(1)}" width="${widths[botI]}" height="${flapBotH}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            } else {
              const totH = 2 * (w + d);
              const flapLW = topI % 2 === 0 ? d : w;
              const flapRW = botI % 2 === 0 ? d : w;
              const ox = (210 - (h + flapLW + flapRW)) / 2 + flapLW;
              const oy = (150 - totH) / 2;
              let cy = oy;
              const ys = [];
              for (let i = 0; i < 4; i++) {
                ys.push(cy);
                svg += `<rect x="${ox.toFixed(1)}" y="${cy.toFixed(1)}" width="${h}" height="${widths[i]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
                cy += widths[i];
              }
              svg += `<rect x="${(ox - flapLW).toFixed(1)}" y="${ys[topI].toFixed(1)}" width="${flapLW}" height="${widths[topI]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
              svg += `<rect x="${(ox + h).toFixed(1)}" y="${ys[botI].toFixed(1)}" width="${flapRW}" height="${widths[botI]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            }
            info = { ans: ['Cuboid', 'Rectangular prism'], svg, sol: '6 rectangular faces (opposite pairs congruent) fold into a <b>cuboid</b> (rectangular prism).' };
          } else if (kind === 'tri_prism_net') {
            const [, sA, bB, h, tTop, tBot, vert] = v;
            const widths = [sA, bB, sA];
            const triH = Math.sqrt(Math.max(100, sA * sA - (bB / 2) * (bB / 2)));
            let svg = '';
            if (!vert) {
              const totW = 2 * sA + bB;
              const ox = (210 - totW) / 2;
              const oy = (150 - h) / 2;
              let cx = ox;
              const xs = [];
              for (let i = 0; i < 3; i++) {
                xs.push(cx);
                svg += `<rect x="${cx.toFixed(1)}" y="${oy.toFixed(1)}" width="${widths[i]}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
                cx += widths[i];
              }
              const tx1 = xs[tTop], tw1 = widths[tTop];
              const bx1 = xs[tBot], bw1 = widths[tBot];
              svg += `<polygon points="${tx1.toFixed(1)},${oy.toFixed(1)} ${(tx1 + tw1).toFixed(1)},${oy.toFixed(1)} ${(tx1 + tw1 / 2).toFixed(1)},${(oy - triH).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
              svg += `<polygon points="${bx1.toFixed(1)},${(oy + h).toFixed(1)} ${(bx1 + bw1).toFixed(1)},${(oy + h).toFixed(1)} ${(bx1 + bw1 / 2).toFixed(1)},${(oy + h + triH).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            } else {
              const totH = 2 * sA + bB;
              const ox = (210 - h) / 2;
              const oy = (150 - totH) / 2;
              let cy = oy;
              const ys = [];
              for (let i = 0; i < 3; i++) {
                ys.push(cy);
                svg += `<rect x="${ox.toFixed(1)}" y="${cy.toFixed(1)}" width="${h}" height="${widths[i]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
                cy += widths[i];
              }
              const ty1 = ys[tTop], th1 = widths[tTop];
              const by1 = ys[tBot], bh1 = widths[tBot];
              svg += `<polygon points="${ox.toFixed(1)},${ty1.toFixed(1)} ${ox.toFixed(1)},${(ty1 + th1).toFixed(1)} ${(ox - triH).toFixed(1)},${(ty1 + th1 / 2).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
              svg += `<polygon points="${(ox + h).toFixed(1)},${by1.toFixed(1)} ${(ox + h).toFixed(1)},${(by1 + bh1).toFixed(1)} ${(ox + h + triH).toFixed(1)},${(by1 + bh1 / 2).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            }
            info = { ans: ['Triangular prism'], svg, sol: '3 rectangular side faces and 2 congruent triangular bases fold into a <b>triangular prism</b>.' };
          } else if (kind === 'sq_pyr_net') {
            const style = v[1];
            const svgs = {
              diamond: `<polygon points="105,47 133,75 105,103 77,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="105,47 133,75 147,33" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="133,75 105,103 147,117" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="105,103 77,75 63,117" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="77,75 105,47 63,33" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              chain31: `<rect x="74" y="60" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="74,60 114,60 94,20" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="74,100 114,100 94,140" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="114,60 114,100 154,80" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="114,60 154,80 144,36" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              opp22: `<rect x="85" y="55" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="85,55 125,55 105,17" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="85,55 105,17 61,29" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="85,95 125,95 105,133" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="125,95 105,133 149,121" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              tall_star: `<rect x="89" y="59" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="89,59 121,59 105,11" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="121,59 121,91 169,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="89,91 121,91 105,139" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="89,59 89,91 41,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            };
            info = { ans: ['Square-based pyramid', 'Square pyramid', 'Pyramid'], svg: svgs[style], sol: '1 square base and 4 congruent triangular faces fold into a <b>square-based pyramid</b>.' };
          } else if (kind === 'rect_pyr_net') {
            const style = v[1];
            const svgs = {
              vert_star: `<rect x="87" y="47" width="36" height="56" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="87,47 123,47 105,11" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="87,103 123,103 105,139" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="87,47 87,103 45,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="123,47 123,103 165,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              wide_star: `<rect x="68" y="61" width="74" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="68,61 142,61 105,21" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="68,89 142,89 105,129" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="68,61 68,89 24,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="142,61 142,89 186,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              tall_star: `<rect x="78" y="60" width="54" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="78,60 132,60 105,12" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="78,90 132,90 105,138" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="78,60 78,90 28,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="132,60 132,90 182,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            };
            info = { ans: ['Rectangular-based pyramid', 'Rectangular pyramid', 'Pyramid'], svg: svgs[style], sol: '1 rectangular base and 4 triangular faces fold into a <b>rectangular-based pyramid</b>.' };
          } else if (kind === 'tet_net') {
            const style = v[1];
            const svgs = {
              strip_h: `<polygon points="34,104 82,104 58,62" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="82,104 58,62 106,62" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="82,104 130,104 106,62" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="130,104 106,62 154,62" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              strip_up: `<polygon points="48,108 94,108 71,68" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="94,108 71,68 117,68" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="71,68 117,68 94,28" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="117,68 94,28 140,28" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              inv_tri: `<polygon points="55,34 155,34 105,122" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="80,78 130,78 105,34" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            };
            info = { ans: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'], svg: svgs[style], sol: '4 congruent triangular faces fold into a <b>triangular-based pyramid</b> (tetrahedron).' };
          } else if (kind === 'cyl_net') {
            const style = v[1];
            const svgs = {
              vert_center: `<rect x="83" y="20" width="44" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="62" cy="75" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="148" cy="75" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              vert_stag: `<rect x="83" y="20" width="44" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="63" cy="46" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="147" cy="104" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              horiz_left: `<rect x="40" y="54" width="130" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="64" cy="34" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="64" cy="116" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              horiz_right: `<rect x="40" y="54" width="130" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="146" cy="34" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="146" cy="116" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            };
            info = { ans: ['Cylinder'], svg: svgs[style], sol: '1 curved rectangular body and 2 congruent circular ends fold into a <b>cylinder</b>.' };
          } else if (kind === 'cone_net') {
            const style = v[1];
            const svgs = {
              semi: `<path d="M51 86 A54 54 0 0 1 159 86 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="105" cy="113" r="27" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              inv: `<circle cx="105" cy="36" r="23" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <path d="M105 59 L56 118 A76 76 0 0 0 154 118 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              side: `<path d="M126 75 L64 32 A74 74 0 0 0 64 118 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="149" cy="75" r="23" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
              narrow: `<path d="M105 98 L68 24 A82 82 0 0 1 142 24 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <circle cx="105" cy="119" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            };
            info = { ans: ['Cone'], svg: svgs[style], sol: 'A circular sector and 1 circular base fold into a <b>cone</b>.' };
          } else if (kind === 'poly_prism_net') {
            const [, nSides, topI, botI] = v;
            const s = nSides === 5 ? 24 : 20;
            const h = 44;
            const totW = nSides * s;
            const ox = (210 - totW) / 2;
            const oy = (150 - h) / 2;
            let svg = '';
            for (let i = 0; i < nSides; i++) {
              svg += `<rect x="${(ox + i * s).toFixed(1)}" y="${oy.toFixed(1)}" width="${s}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            }
            const R = s / (2 * Math.sin(Math.PI / nSides));
            const ap = s / (2 * Math.tan(Math.PI / nSides));
            const polyPts = (cx, edgeY, dir) => {
              const cy = edgeY + dir * ap;
              const pts = [];
              for (let k = 0; k < nSides; k++) {
                const ang = Math.PI / 2 + Math.PI / nSides - (k * 2 * Math.PI) / nSides;
                const px = cx + R * Math.cos(ang);
                const py = cy - dir * R * Math.sin(ang);
                pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
              }
              return pts.join(' ');
            };
            svg += `<polygon points="${polyPts(ox + topI * s + s / 2, oy, -1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            svg += `<polygon points="${polyPts(ox + botI * s + s / 2, oy + h, 1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            const name = nSides === 5 ? 'Pentagonal prism' : 'Hexagonal prism';
            info = { ans: [name], svg, sol: `${nSides} rectangular faces and 2 congruent ${nSides === 5 ? 'pentagonal' : 'hexagonal'} bases fold into a <b>${name.toLowerCase()}</b>.` };
          } else if (kind === 'poly_pyr_net') {
            const [, nSides] = v;
            const cx = 105, cy = 75, R = 24, tipR = R * Math.cos(Math.PI / nSides) + 34;
            const basePts = [];
            for (let k = 0; k < nSides; k++) {
              const ang = -Math.PI / 2 + (k * 2 * Math.PI) / nSides;
              basePts.push([cx + R * Math.cos(ang), cy + R * Math.sin(ang)]);
            }
            let svg = `<polygon points="${basePts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            for (let k = 0; k < nSides; k++) {
              const p1 = basePts[k], p2 = basePts[(k + 1) % nSides];
              const midAng = -Math.PI / 2 + ((k + 0.5) * 2 * Math.PI) / nSides;
              const tx = cx + tipR * Math.cos(midAng);
              const ty = cy + tipR * Math.sin(midAng);
              svg += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            }
            const nm = nSides === 5
              ? ['Pentagonal-based pyramid', 'Pentagonal pyramid', 'Pyramid']
              : ['Hexagonal-based pyramid', 'Hexagonal pyramid', 'Pyramid'];
            info = { ans: nm, svg, sol: `1 ${nSides === 5 ? 'pentagonal' : 'hexagonal'} base and ${nSides} congruent triangular faces fold into a <b>${nm[0].toLowerCase()}</b>.` };
          }
        }
        return {
          promptHtml: '<p class="q-text">What is the name of the solid that will be formed when the net below is folded?</p>',
          diagramHtml: `<svg viewBox="0 0 210 150" width="198" height="142" aria-label="Net of solid">${info.svg}</svg>`,
          answer: info.ans,
          solutionHtml: `<b>Answer: ${info.ans[0]}</b> — ${info.sol}`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[3,1],[2,1],[2,2],[1,2],[1,4],[2,4],[2,5],[3,5]],
        [[3,1],[1,1],[1,3],[2,3],[2,5],[3,5]],
        [[3,1],[2,1],[1,3],[2,5],[3,5]],
        [[3,0],[2,0],[2,2],[1,2],[1,4],[2,4],[2,6],[3,6]],
        [[3,1],[1,1],[2,3],[1,5],[3,5]],
        [[3,1],[2,2],[1,2],[1,4],[2,4],[3,5]],
        [[3,1],[1,2],[1,4],[3,5]],
        [[3,0],[2,1],[2,3],[1,4],[1,5],[3,5]],
        [[3,1],[2,1],[2,3],[1,3],[1,5],[3,5]],
        [[3,1],[1,1],[1,2],[2,2],[2,4],[1,4],[1,5],[3,5]],
        [[3,1],[2,1],[1,2],[1,4],[2,5],[3,5]],
        [[3,0],[1,2],[2,2],[2,4],[1,4],[3,6]],
        [[3,1],[2,1],[2,2],[1,3],[2,4],[2,5],[3,5]],
        [[3,1],[1,1],[1,4],[2,4],[2,5],[3,5]],
        [[3,0],[2,0],[1,3],[2,6],[3,6]],
        [[3,1],[2,1],[2,2],[1,2],[1,5],[3,5]],
        [[3, 0], [2, 0], [1, 1], [1, 5], [2, 6], [3, 6]],
        [[3, 0], [1, 0], [1, 2], [2, 2], [2, 4], [1, 4], [1, 6], [3, 6]],
        [[3, 0], [2, 1], [1, 1], [1, 3], [2, 3], [2, 5], [3, 6]],
        [[3, 0], [1, 1], [2, 2], [1, 3], [2, 4], [1, 5], [3, 6]],
        [[3, 0], [1, 2], [0, 2], [1, 4], [2, 4], [2, 6], [3, 6]],
        [[3, 1], [2, 1], [2, 2], [0, 2], [0, 4], [2, 4], [2, 5], [3, 5]],
        [[3, 0], [2, 0], [2, 1], [1, 1], [1, 3], [0, 3], [1, 5], [3, 5]],
        [[3, 0], [1, 0], [2, 2], [1, 4], [2, 6], [3, 6]],
        [[3, 1], [0, 1], [1, 3], [0, 5], [3, 5]],
        [[3, 0], [2, 1], [1, 2], [1, 4], [2, 5], [3, 6]],
        [[3, 0], [0, 2], [2, 2], [0, 4], [2, 4], [2, 6], [3, 6]],
        [[3, 1], [1, 1], [0, 3], [1, 5], [3, 5]],
        [[3, 0], [2, 0], [2, 3], [0, 3], [0, 5], [3, 5]],
        [[3, 1], [2, 1], [1, 2], [0, 3], [1, 4], [2, 5], [3, 5]],
        [[3, 0], [1, 0], [1, 1], [0, 1], [0, 5], [1, 5], [1, 6], [3, 6]],
        [[3, 1], [1, 1], [1, 2], [0, 2], [0, 4], [1, 4], [1, 5], [3, 5]],
        [[3, 0], [2, 1], [2, 2], [1, 3], [2, 4], [2, 5], [3, 6]],
        [[3, 0], [1, 1], [1, 2], [2, 3], [1, 4], [1, 5], [3, 6]],
        [[3, 1], [2, 2], [0, 2], [1, 4], [2, 4], [3, 5]],
        [[3, 0], [2, 0], [1, 2], [2, 2], [1, 4], [2, 6], [3, 6]],
        [[3, 0], [0, 1], [1, 3], [0, 5], [3, 6]],
        [[3, 1], [2, 0], [1, 1], [1, 5], [2, 6], [3, 5]],
        [[3, 0], [1, 0], [1, 3], [2, 3], [2, 6], [3, 6]],
        [[3, 1], [2, 1], [2, 4], [0, 4], [0, 5], [3, 5]],
        [[3, 0], [2, 2], [0, 2], [2, 4], [0, 4], [3, 6]],
        [[3, 0], [1, 2], [2, 3], [1, 4], [3, 6]],
        [[3, 1], [0, 2], [2, 3], [0, 4], [3, 5]],
        [[3, 0], [2, 0], [2, 2], [0, 2], [2, 5], [3, 5]],
        [[3, 0], [1, 0], [0, 2], [1, 4], [0, 6], [3, 6]],
        [[3, 1], [2, 1], [1, 3], [0, 5], [3, 5]],
        [[3, 0], [2, 1], [0, 1], [0, 3], [2, 3], [2, 5], [3, 5]],
        [[3, 0], [1, 1], [0, 3], [1, 5], [3, 6]],
        [[3, 1], [1, 0], [1, 2], [2, 3], [1, 4], [1, 6], [3, 5]],
        [[3, 0], [2, 0], [0, 3], [2, 6], [3, 6]],
        [[3, 1], [0, 1], [0, 2], [2, 2], [2, 4], [0, 4], [0, 5], [3, 5]],
        [[3, 0], [2, 1], [1, 1], [0, 3], [1, 5], [2, 5], [3, 6]],
        [[3, 1], [2, 1], [2, 3], [0, 3], [2, 5], [3, 5]],
        [[3, 0], [1, 0], [1, 2], [0, 4], [2, 4], [2, 6], [3, 6]],
        [[3, 0], [2, 2], [1, 2], [0, 4], [2, 4], [3, 6]],
        [[3, 1], [1, 1], [2, 2], [0, 3], [2, 4], [1, 5], [3, 5]],
        [[3, 0], [2, 0], [1, 1], [2, 3], [1, 5], [2, 6], [3, 6]],
        [[3, 1], [0, 1], [0, 3], [2, 3], [2, 5], [3, 5]],
        [[3, 0], [1, 1], [1, 4], [0, 4], [0, 5], [3, 5]],
        [[3, 1], [2, 0], [0, 2], [0, 4], [2, 6], [3, 5]],
        [[3, 0], [2, 0], [2, 1], [0, 1], [0, 4], [2, 4], [2, 6], [3, 6]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [6 - c, r]);
        const cell = 30, ox = 20, oy = 24;
        let g = '';
        for (let c = 0; c <= 6; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 6 * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= 6; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 6 * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 3 * cell;
        return {
          promptHtml: '<p class="q-text">Complete the shape below so that <b>XY</b> is a line of symmetry (click grid points to the right of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 6 * cell} ${oy * 2 + 6 * cell}" width="220" height="228" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="3" data-maxc="6" data-maxr="6">
            <polygon points="${toStr(leftPts)}" fill="#d1d5db"/>
            ${g}
            <line x1="${xyX}" y1="${oy - 8}" x2="${xyX}" y2="${oy + 6 * cell + 8}" stroke="#111" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="${xyX - 10}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">X</text>
            <text x="${xyX - 10}" y="${oy + 6 * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Y</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${xyX - 6}" y="${oy - 6}" width="${3 * cell + 12}" height="${6 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer:</b> Reflect every corner across <b>XY</b>: ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: '°',
      syllabusObj: [127, 128],
      variants: [
        [58], [52], [64], [37], [48], [62], [35], [54],
        [41], [67], [29], [56], [44], [61], [38], [53],
        [28], [30], [31], [32],
        [33], [34], [36], [39],
        [40], [42], [43], [46],
        [47], [49], [51], [26, 'right90'],
        [29, 'right90'], [32, 'right90'], [35, 'right90'], [38, 'right90'],
        [41, 'right90'], [43, 'right90'], [46, 'right90'], [48, 'right90'],
        [52, 'right90'], [55, 'right90'], [57, 'right90'], [60, 'right90'],
        [63, 'right90'], [66, 'right90'], [35, 'straight', 55], [40, 'straight', 65],
        [45, 'straight', 50], [38, 'straight', 62], [52, 'straight', 48], [42, 'straight', 58],
        [36, 'straight', 74], [48, 'straight', 57], [54, 'straight', 46], [32, 'straight', 68],
        [44, 'straight', 61], [50, 'straight', 64], [37, 'straight', 58], [46, 'straight', 72],
        [55, 'straight', 65],
      ],
      render([known, mode, b]) {
        const cx = 120, cy = 112, len = 84, arcR = 32;
        if (!mode) {
          const ans = 90 - known;
          const rad = (known * Math.PI) / 180;
          const rx = cx + len * Math.cos(rad);
          const ry = cy - len * Math.sin(rad);
          const ax = cx + arcR * Math.cos(rad);
          const ay = cy - arcR * Math.sin(rad);
          return {
            promptHtml: '<p class="q-text">The diagram below shows an angle labelled <i>x</i>&deg;. <b>PQ</b> is a straight line.<br>Calculate the value of <i>x</i>.</p>',
            diagramHtml: `<svg viewBox="0 0 250 136" width="240" height="130" aria-label="Angles on a straight line">
              <line x1="20" y1="${cy}" x2="230" y2="${cy}" stroke="#111" stroke-width="1.6"/>
              <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - len}" stroke="#111" stroke-width="1.6"/>
              <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
              <rect x="${cx - 12}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
              <path d="M${cx} ${cy - arcR} A${arcR} ${arcR} 0 0 1 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
              <path d="M${ax.toFixed(1)} ${ay.toFixed(1)} A${arcR} ${arcR} 0 0 1 ${cx + arcR} ${cy}" fill="none" stroke="#111" stroke-width="1.1"/>
              <text x="${cx + 12}" y="${cy - 40}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">x&deg;</text>
              <text x="${cx + 38}" y="${cy - 12}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
              <text x="16" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
              <text x="224" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            </svg>`,
            answer: ans,
            solutionHtml: `<b>Answer: <i>x</i> = ${ans}&deg;</b> — Angles on a straight line sum to 180&deg;; since the left angle is 90&deg;, <i>x</i> = 90&deg; &minus; ${known}&deg; = <b>${ans}&deg;</b>.`,
          };
        }
        if (mode === 'right90') {
          const ans = 90 - known;
          const rad = ((180 - known) * Math.PI) / 180;
          const rx = cx + len * Math.cos(rad);
          const ry = cy - len * Math.sin(rad);
          const ax = cx + arcR * Math.cos(rad);
          const ay = cy - arcR * Math.sin(rad);
          const midK = ((180 - known / 2) * Math.PI) / 180;
          const midX = ((90 + ans / 2) * Math.PI) / 180;
          return {
            promptHtml: '<p class="q-text">The diagram below shows an angle labelled <i>x</i>&deg;. <b>PQ</b> is a straight line.<br>Calculate the value of <i>x</i>.</p>',
            diagramHtml: `<svg viewBox="0 0 250 136" width="240" height="130" aria-label="Angles on a straight line">
              <line x1="20" y1="${cy}" x2="230" y2="${cy}" stroke="#111" stroke-width="1.6"/>
              <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - len}" stroke="#111" stroke-width="1.6"/>
              <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
              <rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
              <path d="M${cx - arcR} ${cy} A${arcR} ${arcR} 0 0 1 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
              <path d="M${ax.toFixed(1)} ${ay.toFixed(1)} A${arcR} ${arcR} 0 0 1 ${cx} ${cy - arcR}" fill="none" stroke="#111" stroke-width="1.1"/>
              <text x="${(cx + 50 * Math.cos(midK)).toFixed(1)}" y="${(cy - 50 * Math.sin(midK) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
              <text x="${(cx + 48 * Math.cos(midX)).toFixed(1)}" y="${(cy - 48 * Math.sin(midX) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">x&deg;</text>
              <text x="16" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
              <text x="224" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            </svg>`,
            answer: ans,
            solutionHtml: `<b>Answer: <i>x</i> = ${ans}&deg;</b> — Angles on a straight line sum to 180&deg;; since the right angle is 90&deg;, <i>x</i> = 90&deg; &minus; ${known}&deg; = <b>${ans}&deg;</b>.`,
          };
        }
        // mode === 'straight': three angles on straight line PQ: known (left), x (middle), b (right)
        const ans = 180 - known - b;
        const radL = ((180 - known) * Math.PI) / 180;
        const radR = (b * Math.PI) / 180;
        const lx = cx + len * Math.cos(radL), ly = cy - len * Math.sin(radL);
        const rx = cx + len * Math.cos(radR), ry = cy - len * Math.sin(radR);
        const axL = cx + arcR * Math.cos(radL), ayL = cy - arcR * Math.sin(radL);
        const axR = cx + arcR * Math.cos(radR), ayR = cy - arcR * Math.sin(radR);
        const midL = ((180 - known / 2) * Math.PI) / 180;
        const midM = ((b + ans / 2) * Math.PI) / 180;
        const midR = ((b / 2) * Math.PI) / 180;
        return {
          promptHtml: '<p class="q-text">The diagram below shows an angle labelled <i>x</i>&deg;. <b>PQ</b> is a straight line.<br>Calculate the value of <i>x</i>.</p>',
          diagramHtml: `<svg viewBox="0 0 250 136" width="240" height="130" aria-label="Angles on a straight line">
            <line x1="20" y1="${cy}" x2="230" y2="${cy}" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
            <path d="M${cx - arcR} ${cy} A${arcR} ${arcR} 0 0 1 ${axL.toFixed(1)} ${ayL.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M${axL.toFixed(1)} ${ayL.toFixed(1)} A${arcR} ${arcR} 0 0 1 ${axR.toFixed(1)} ${ayR.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M${axR.toFixed(1)} ${ayR.toFixed(1)} A${arcR} ${arcR} 0 0 1 ${cx + arcR} ${cy}" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="${(cx + 52 * Math.cos(midL)).toFixed(1)}" y="${(cy - 52 * Math.sin(midL) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
            <text x="${(cx + 50 * Math.cos(midM)).toFixed(1)}" y="${(cy - 50 * Math.sin(midM) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">x&deg;</text>
            <text x="${(cx + 52 * Math.cos(midR)).toFixed(1)}" y="${(cy - 52 * Math.sin(midR) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${b}&deg;</text>
            <text x="16" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="224" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: <i>x</i> = ${ans}&deg;</b> — Angles on a straight line sum to 180&deg;: <i>x</i> = 180&deg; &minus; (${known}&deg; + ${b}&deg;) = 180&deg; &minus; ${known + b}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'stick figures',
      syllabusObj: [179, 180],
      variants: [
        [30, 2, 'MOTOROLA', 4, 'NOKIA', 'SONY', 5],
        [36, 2, 'MOTOROLA', 5, 'NOKIA', 'SONY', 6],
        [28, 2, 'MOTOROLA', 3, 'NOKIA', 'SONY', 6],
        [32, 2, 'SAMSUNG', 5, 'NOKIA', 'SONY', 4],
        [40, 4, 'MOTOROLA', 3, 'NOKIA', 'SONY', 2],
        [34, 2, 'MOTOROLA', 6, 'NOKIA', 'SONY', 4],
        [45, 3, 'SAMSUNG', 4, 'NOKIA', 'SONY', 5],
        [26, 2, 'MOTOROLA', 4, 'NOKIA', 'SONY', 4],
        [38, 2, 'MOTOROLA', 5, 'NOKIA', 'SONY', 6],
        [48, 4, 'SAMSUNG', 4, 'NOKIA', 'SONY', 3],
        [24, 2, 'MOTOROLA', 3, 'NOKIA', 'SONY', 4],
        [42, 3, 'MOTOROLA', 5, 'NOKIA', 'SONY', 4],
        [36, 3, 'SAMSUNG', 3, 'NOKIA', 'SONY', 5],
        [44, 2, 'MOTOROLA', 7, 'NOKIA', 'SONY', 6],
        [50, 5, 'MOTOROLA', 3, 'NOKIA', 'SONY', 4],
        [32, 2, 'SAMSUNG', 6, 'NOKIA', 'SONY', 5],
        [22, 2, 'MOTOROLA', 3, 'NOKIA', 'SONY', 4], [24, 2, 'SAMSUNG', 4, 'NOKIA', 'SONY', 3],
        [26, 2, 'APPLE', 3, 'SAMSUNG', 'NOKIA', 5], [28, 2, 'MOTOROLA', 5, 'APPLE', 'SONY', 4],
        [30, 2, 'SAMSUNG', 6, 'LG', 'MOTOROLA', 3], [32, 2, 'NOKIA', 4, 'SONY', 'APPLE', 6],
        [34, 2, 'HUAWEI', 5, 'SAMSUNG', 'NOKIA', 7], [36, 2, 'LG', 6, 'MOTOROLA', 'APPLE', 5],
        [38, 2, 'SONY', 7, 'HUAWEI', 'SAMSUNG', 4], [40, 2, 'MOTOROLA', 6, 'NOKIA', 'SONY', 7],
        [42, 2, 'SAMSUNG', 7, 'NOKIA', 'SONY', 6], [44, 2, 'APPLE', 8, 'SAMSUNG', 'NOKIA', 5],
        [46, 2, 'MOTOROLA', 7, 'APPLE', 'SONY', 8], [27, 3, 'SAMSUNG', 2, 'LG', 'MOTOROLA', 4],
        [30, 3, 'NOKIA', 3, 'SONY', 'APPLE', 4], [33, 3, 'HUAWEI', 4, 'SAMSUNG', 'NOKIA', 3],
        [36, 3, 'LG', 4, 'MOTOROLA', 'APPLE', 5], [39, 3, 'SONY', 5, 'HUAWEI', 'SAMSUNG', 4],
        [42, 3, 'MOTOROLA', 6, 'NOKIA', 'SONY', 3], [45, 3, 'SAMSUNG', 5, 'NOKIA', 'SONY', 6],
        [48, 3, 'APPLE', 6, 'SAMSUNG', 'NOKIA', 5], [51, 3, 'MOTOROLA', 7, 'APPLE', 'SONY', 4],
        [54, 3, 'SAMSUNG', 6, 'LG', 'MOTOROLA', 7], [57, 3, 'NOKIA', 8, 'SONY', 'APPLE', 5],
        [32, 4, 'HUAWEI', 2, 'SAMSUNG', 'NOKIA', 3], [36, 4, 'LG', 3, 'MOTOROLA', 'APPLE', 2],
        [40, 4, 'SONY', 4, 'HUAWEI', 'SAMSUNG', 3], [44, 4, 'MOTOROLA', 3, 'NOKIA', 'SONY', 5],
        [48, 4, 'SAMSUNG', 5, 'NOKIA', 'SONY', 4], [52, 4, 'APPLE', 4, 'SAMSUNG', 'NOKIA', 6],
        [56, 4, 'MOTOROLA', 6, 'APPLE', 'SONY', 5], [60, 4, 'SAMSUNG', 5, 'LG', 'MOTOROLA', 6],
        [64, 4, 'NOKIA', 7, 'SONY', 'APPLE', 4], [68, 4, 'HUAWEI', 6, 'SAMSUNG', 'NOKIA', 7],
        [72, 4, 'LG', 7, 'MOTOROLA', 'APPLE', 6], [40, 5, 'SONY', 2, 'HUAWEI', 'SAMSUNG', 3],
        [45, 5, 'MOTOROLA', 3, 'NOKIA', 'SONY', 2], [50, 5, 'SAMSUNG', 4, 'NOKIA', 'SONY', 3],
        [55, 5, 'APPLE', 3, 'SAMSUNG', 'NOKIA', 5], [60, 5, 'MOTOROLA', 5, 'APPLE', 'SONY', 4],
        [65, 5, 'SAMSUNG', 4, 'LG', 'MOTOROLA', 6], [70, 5, 'NOKIA', 6, 'SONY', 'APPLE', 5],
        [75, 5, 'HUAWEI', 7, 'SAMSUNG', 'NOKIA', 4], [80, 5, 'LG', 6, 'MOTOROLA', 'APPLE', 7],
        [85, 5, 'SONY', 8, 'HUAWEI', 'SAMSUNG', 5],
      ],
      render([total, scale, b1, c1, b2, b3, c3]) {
        const remStudents = total - (c1 + c3) * scale;
        const ans = remStudents / scale;
        const fig = (x, y) => `<g transform="translate(${x},${y})">
          <circle cx="0" cy="-10" r="3.8" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="-6" x2="0" y2="5" stroke="#111" stroke-width="1.2"/>
          <line x1="-5" y1="-2" x2="5" y2="-2" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="5" x2="-4" y2="12" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="5" x2="4" y2="12" stroke="#111" stroke-width="1.2"/>
        </g>`;
        let row1 = '', row3 = '';
        for (let i = 0; i < c1; i++) row1 += fig(118 + i * 24, 26);
        for (let i = 0; i < c3; i++) row3 += fig(118 + i * 24, 96);
        const keyFig = `<svg viewBox="0 0 16 28" width="12" height="22" style="vertical-align:middle;"><circle cx="8" cy="5" r="3.5" fill="none" stroke="#111" stroke-width="1.2"/><line x1="8" y1="8.5" x2="8" y2="18" stroke="#111" stroke-width="1.2"/><line x1="3" y1="12" x2="13" y2="12" stroke="#111" stroke-width="1.2"/><line x1="8" y1="18" x2="4" y2="25" stroke="#111" stroke-width="1.2"/><line x1="8" y1="18" x2="12" y2="25" stroke="#111" stroke-width="1.2"/></svg>`;
        return {
          promptHtml: `<p class="q-text">The pictograph below is to be completed to show the favourite brand of cellphones for ${total} students in a class.<br>If ${keyFig} represents ${scale} students, how many ${keyFig} symbols must be drawn to show how many students prefer <b>${b2}</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 320 124" width="305" height="118" aria-label="Cellphone pictograph">
            <line x1="98" y1="8" x2="98" y2="114" stroke="#111" stroke-width="1.4"/>
            <line x1="98" y1="114" x2="310" y2="114" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="30" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b1}</text>
            <text x="90" y="65" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b2}</text>
            <text x="90" y="100" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b3}</text>
            ${row1}
            <text x="114" y="65" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-style="italic">(to be completed)</text>
            ${row3}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} stick figures</b> — ${b1} = ${c1}&times;${scale} = ${c1 * scale}, ${b3} = ${c3}&times;${scale} = ${c3 * scale}. Remaining for ${b2} = ${total} &minus; ${c1 * scale + c3 * scale} = ${remStudents} students = ${remStudents} &divide; ${scale} = <b>${ans} stick figures</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 188, 189],
      variants: [
        [20, 10, 16], [24, 12, 20], [18, 14, 19], [30, 16, 25],
        [22, 14, 15], [26, 10, 21], [28, 12, 17], [34, 16, 28],
        [19, 13, 18], [25, 15, 23], [32, 18, 29], [21, 11, 14],
        [27, 13, 22], [36, 14, 27], [23, 17, 16], [40, 12, 31],
        [16, 8, 13], [18, 10, 15], [20, 12, 19], [22, 10, 17], [24, 14, 21], [26, 12, 23],
        [28, 14, 25], [30, 12, 23], [32, 14, 27], [34, 12, 29], [36, 18, 31], [38, 14, 29],
        [40, 16, 33], [42, 18, 35], [44, 16, 37], [46, 14, 35], [48, 12, 37], [50, 18, 41],
        [17, 11, 16], [19, 15, 20], [21, 13, 18], [23, 15, 22], [25, 17, 24], [27, 15, 26],
        [29, 13, 24], [31, 17, 28], [33, 15, 30], [35, 19, 32], [37, 15, 30], [39, 17, 34],
        [41, 19, 36], [43, 15, 34], [45, 19, 38], [47, 17, 36], [49, 15, 38], [22, 18, 25],
        [26, 16, 29], [28, 20, 31], [30, 18, 35], [32, 22, 37], [34, 20, 39], [36, 22, 41],
        [38, 24, 43], [42, 24, 47], [46, 22, 49],
      ],
      render([a, b, c]) {
        const sum = a + b;
        const mean = sum / 2;
        const ans = sum - c;
        return {
          promptHtml: `<p class="q-text">The mean of ${a} and ${b} is the same as the mean of ${c} and &#9744;.<br>What number does &#9744; represent?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Mean of ${a} and ${b} is (${a} + ${b}) &divide; 2 = ${mean} (sum = ${sum}). Therefore ${c} + &#9744; = ${sum} &rArr; &#9744; = ${sum} &minus; ${c} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'pieces',
      syllabusObj: [85, 88],
      variants: [
        [10.5, 0.3], [12.8, 0.4], [14.5, 0.5], [13.2, 0.6],
        [11.2, 0.4], [9.6, 0.3], [16.8, 0.6], [15.4, 0.7],
        [14.4, 0.8], [13.5, 0.5], [12.6, 0.3], [18.4, 0.4],
        [17.5, 0.7], [16.2, 0.9], [15.6, 0.6], [19.2, 0.8],
        [6.4, 0.2], [7.8, 0.2], [8.4, 0.3], [9.9, 0.3], [11.4, 0.3], [13.8, 0.3],
        [14.7, 0.3], [8.8, 0.4], [9.6, 0.4], [10.8, 0.4], [13.6, 0.4], [14.8, 0.4],
        [15.6, 0.4], [16.4, 0.4], [17.2, 0.4], [9.5, 0.5], [11.5, 0.5], [12.5, 0.5],
        [15.5, 0.5], [16.5, 0.5], [17.5, 0.5], [18.5, 0.5], [19.5, 0.5], [10.8, 0.6],
        [11.4, 0.6], [12.6, 0.6], [14.4, 0.6], [17.4, 0.6], [18.6, 0.6], [19.8, 0.6],
        [11.9, 0.7], [13.3, 0.7], [14.7, 0.7], [16.1, 0.7], [18.2, 0.7], [19.6, 0.7],
        [12.8, 0.8], [15.2, 0.8], [16.8, 0.8], [17.6, 0.8], [20.8, 0.8], [14.4, 0.9],
        [15.3, 0.9], [17.1, 0.9], [18.9, 0.9],
      ],
      render([total, piece]) {
        const ans = Math.round(total / piece);
        return {
          promptHtml: `<p class="q-text">How many pieces of string of length ${piece.toFixed(1)} m can be cut from a piece ${total.toFixed(1)} m long?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pieces</b> — ${total.toFixed(1)} &divide; ${piece.toFixed(1)} = ${Math.round(total * 10)} &divide; ${Math.round(piece * 10)} = <b>${ans}</b> pieces.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [58, 59, 69],
      variants: [
        ['Three-quarters', 3, 4, 60, 1, 5],
        ['Two-thirds', 2, 3, 40, 1, 4],
        ['Three-fifths', 3, 5, 45, 1, 3],
        ['Four-fifths', 4, 5, 72, 1, 6],
        ['Two-fifths', 2, 5, 36, 1, 9],
        ['Three-quarters', 3, 4, 90, 1, 6],
        ['Five-sixths', 5, 6, 75, 1, 5],
        ['Three-eighths', 3, 8, 42, 1, 7],
        ['Two-thirds', 2, 3, 64, 1, 8],
        ['Five-eighths', 5, 8, 60, 1, 6],
        ['Three-fifths', 3, 5, 72, 1, 8],
        ['Four-sevenths', 4, 7, 48, 1, 6],
        ['Three-quarters', 3, 4, 75, 1, 5],
        ['Two-fifths', 2, 5, 48, 1, 6],
        ['Five-sixths', 5, 6, 90, 1, 9],
        ['Three-eighths', 3, 8, 54, 1, 9],
        ['Two-thirds', 2, 3, 50, 1, 5], ['Three-quarters', 3, 4, 45, 1, 3], ['Two-fifths', 2, 5, 24, 1, 4],
        ['Three-fifths', 3, 5, 36, 1, 4], ['Four-fifths', 4, 5, 64, 1, 8], ['Five-sixths', 5, 6, 60, 1, 8],
        ['Three-sevenths', 3, 7, 36, 1, 6], ['Four-sevenths', 4, 7, 32, 1, 8], ['Three-eighths', 3, 8, 30, 1, 5],
        ['Five-eighths', 5, 8, 45, 1, 9], ['Four-ninths', 4, 9, 40, 1, 6], ['Five-ninths', 5, 9, 50, 1, 6],
        ['Seven-tenths', 7, 10, 56, 1, 4], ['Three-tenths', 3, 10, 27, 1, 9], ['Two-thirds', 2, 3, 48, 1, 6],
        ['Three-quarters', 3, 4, 54, 1, 9], ['Two-fifths', 2, 5, 32, 1, 8], ['Three-fifths', 3, 5, 54, 1, 9],
        ['Four-fifths', 4, 5, 56, 1, 7], ['Five-sixths', 5, 6, 50, 1, 4], ['Three-sevenths', 3, 7, 27, 1, 9],
        ['Five-sevenths', 5, 7, 40, 1, 8], ['Three-eighths', 3, 8, 36, 1, 6], ['Five-eighths', 5, 8, 75, 1, 10],
        ['Seven-eighths', 7, 8, 63, 1, 9], ['Four-ninths', 4, 9, 32, 1, 8], ['Seven-ninths', 7, 9, 56, 1, 8],
        ['Three-quarters', 3, 4, 72, 2, 3], ['Two-thirds', 2, 3, 60, 2, 5], ['Three-fifths', 3, 5, 48, 3, 8],
        ['Four-fifths', 4, 5, 80, 3, 10], ['Five-sixths', 5, 6, 70, 3, 7], ['Three-eighths', 3, 8, 45, 2, 5],
        ['Five-eighths', 5, 8, 80, 3, 8], ['Two-fifths', 2, 5, 40, 3, 4], ['Three-quarters', 3, 4, 84, 3, 7],
        ['Two-thirds', 2, 3, 72, 3, 4], ['Three-fifths', 3, 5, 60, 3, 4], ['Four-sevenths', 4, 7, 60, 2, 5],
        ['Five-ninths', 5, 9, 60, 3, 4], ['Seven-tenths', 7, 10, 84, 2, 3], ['Three-eighths', 3, 8, 60, 3, 5],
        ['Five-sixths', 5, 6, 80, 3, 8], ['Four-fifths', 4, 5, 96, 5, 8], ['Three-quarters', 3, 4, 96, 5, 8],
      ],
      render([wordFrac, n1, d1, partVal, n2, d2], S) {
        const whole = (partVal / n1) * d1;
        const ans = (whole / d2) * n2;
        return {
          promptHtml: `<p class="q-text">${wordFrac} of a number is ${partVal}.<br>What is ${S.frac(n2, d2)} of the <b>SAME</b> number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n1}/${d1} of the number = ${partVal} &rArr; 1/${d1} = ${partVal / n1} &rArr; Number = ${whole}. Then ${n2}/${d2} of ${whole} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [48],
      variants: [
        [[5, 8], [2, 3], [7, 12]],
        [[3, 4], [7, 10], [4, 5]],
        [[5, 6], [7, 9], [13, 18]],
        [[3, 5], [7, 12], [2, 3]],
        [[5, 8], [3, 5], [7, 10]],
        [[2, 3], [5, 9], [11, 15]],
        [[4, 7], [1, 2], [9, 14]],
        [[7, 8], [5, 6], [19, 24]],
        [[3, 4], [5, 6], [7, 9]],
        [[5, 12], [1, 2], [4, 9]],
        [[7, 10], [3, 4], [11, 15]],
        [[5, 6], [4, 5], [23, 30]],
        [[2, 3], [7, 10], [11, 15]],
        [[3, 8], [2, 5], [7, 20]],
        [[4, 5], [7, 8], [3, 4]],
        [[5, 9], [7, 12], [1, 2]],
        [[2, 3], [5, 8], [7, 10]], [[3, 5], [5, 8], [7, 12]], [[4, 5], [5, 6], [7, 9]],
        [[3, 4], [7, 9], [11, 15]], [[5, 6], [7, 8], [17, 20]], [[2, 5], [3, 8], [5, 12]],
        [[1, 2], [4, 9], [7, 15]], [[5, 7], [3, 4], [11, 14]], [[4, 9], [5, 12], [7, 18]],
        [[3, 7], [2, 5], [9, 20]], [[5, 8], [7, 12], [13, 24]], [[7, 10], [5, 7], [2, 3]],
        [[5, 9], [4, 7], [1, 2]], [[7, 12], [3, 5], [11, 20]], [[4, 7], [5, 9], [3, 5]],
        [[7, 9], [3, 4], [19, 24]], [[5, 12], [3, 8], [7, 16]], [[3, 5], [4, 7], [13, 21]],
        [[2, 3], [7, 11], [5, 8]], [[5, 6], [9, 11], [4, 5]], [[7, 8], [8, 9], [5, 6]],
        [[3, 4], [8, 11], [5, 7]], [[2, 5], [5, 12], [7, 18]], [[5, 8], [9, 16], [11, 20]],
        [[4, 5], [11, 14], [3, 4]], [[5, 7], [7, 10], [13, 18]], [[3, 8], [4, 11], [7, 20]],
        [[7, 12], [5, 9], [11, 18]], [[2, 3], [11, 16], [13, 20]], [[5, 9], [7, 12], [11, 18]],
        [[3, 4], [11, 15], [17, 24]], [[4, 9], [3, 7], [5, 12]], [[5, 6], [13, 16], [19, 24]],
        [[7, 8], [13, 15], [17, 20]], [[3, 5], [11, 18], [13, 20]], [[2, 3], [9, 14], [13, 21]],
        [[5, 8], [11, 18], [17, 24]], [[4, 5], [13, 16], [19, 24]], [[7, 10], [11, 16], [17, 24]],
        [[3, 7], [5, 12], [9, 20]], [[5, 7], [11, 15], [17, 24]], [[3, 4], [13, 18], [19, 24]],
        [[5, 6], [11, 14], [17, 21]], [[7, 9], [11, 14], [19, 24]], [[5, 12], [7, 16], [9, 20]],
      ],
      render(fracs, S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (a, b) => (a * b) / gcd(a, b);
        const lcd = fracs.reduce((acc, [, d]) => lcm(acc, d), 1);
        const best = fracs.reduce((a, b) => (a[0] / a[1] > b[0] / b[1] ? a : b));
        const conv = fracs.map(([n, d]) => `${n}/${d} = ${(n * lcd) / d}/${lcd}`).join(', ');
        return {
          promptHtml: `<p class="q-text">Which of the following fractions is the <b>LARGEST</b>?</p>
            <p class="q-text" style="margin-left:28px;font-size:16.5px;">${fracs.map(([n, d]) => S.frac(n, d)).join(', &nbsp;&nbsp;')}</p>`,
          diagramHtml: '',
          answer: { str: `${best[0]}/${best[1]}`, dec: best[0] / best[1] },
          solutionHtml: `<b>Answer: ${best[0]}/${best[1]}</b> — Using LCD = ${lcd}: ${conv}. The largest fraction is <b>${best[0]}/${best[1]}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'n1', label: '5th number' }, { key: 'n2', label: '6th number' }],
      syllabusObj: [35, 38, 39],
      variants: [
        [16, 3, 1], [12, 2, 1], [10, 4, 1], [20, 3, 2],
        [15, 2, 2], [8, 5, 1], [25, 4, 2], [11, 3, 1],
        [18, 5, 2], [14, 4, 1], [22, 2, 1], [9, 6, 1],
        [30, 3, 2], [17, 5, 1], [13, 4, 2], [24, 6, 2],
        [5, 2, 1], [6, 3, 1], [7, 4, 1], [8, 2, 2], [9, 3, 2], [10, 5, 1],
        [11, 4, 2], [12, 3, 2], [13, 2, 1], [14, 5, 2], [15, 3, 1], [16, 4, 2],
        [17, 2, 2], [18, 3, 1], [19, 4, 1], [20, 5, 2], [21, 3, 2], [22, 4, 2],
        [23, 5, 1], [24, 3, 1], [25, 2, 2], [26, 4, 1], [27, 5, 2], [28, 3, 2],
        [29, 4, 2], [30, 5, 1], [31, 2, 1], [32, 4, 2], [33, 3, 1], [34, 5, 2],
        [35, 4, 1], [36, 3, 2], [38, 6, 2], [40, 5, 2], [42, 4, 1], [7, 3, 3],
        [10, 2, 3], [12, 4, 3], [15, 5, 3], [18, 2, 3], [21, 4, 3], [24, 3, 3],
        [11, 6, 2], [16, 7, 2], [20, 6, 3],
      ],
      render([start, d0, step]) {
        const seq = [start];
        for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] + d0 + i * step);
        const shown = seq.slice(0, 4);
        const n1 = seq[4], n2 = seq[5];
        const diffs = [d0, d0 + step, d0 + 2 * step, d0 + 3 * step, d0 + 4 * step];
        return {
          promptHtml: `<p class="q-text">What are the next <b>TWO</b> numbers in the sequence ${shown.join(', ')}, _____, _____?</p>`,
          diagramHtml: '',
          answer: { n1, n2 },
          solutionHtml: `<b>Answer: ${n1} and ${n2}</b> — Differences increase by ${step} each time (+${diffs.slice(0, 3).join(', +')}, so next add +${diffs[3]} and +${diffs[4]}): ${shown[3]} + ${diffs[3]} = <b>${n1}</b>, ${n1} + ${diffs[4]} = <b>${n2}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Student\'s answer' },
        { key: 'b', label: '(b) Missing number in box' },
        { key: 'c', label: '(c) Correct required answer' },
      ],
      syllabusObj: [21, 25, 42],
      variants: [
        ['Tia', 579, 31, 21], ['Kev', 468, 32, 22], ['Ria', 385, 41, 31], ['Sam', 624, 35, 25],
        ['Nia', 437, 29, 19], ['Dan', 512, 43, 33], ['Zoe', 645, 34, 24], ['Leo', 394, 52, 42],
        ['Mia', 728, 28, 18], ['Ben', 456, 36, 26], ['Eva', 583, 44, 34], ['Ian', 619, 37, 27],
        ['Ava', 475, 46, 36], ['Max', 534, 38, 28], ['Joy', 682, 27, 17], ['Ray', 429, 45, 35],
        ['Tia', 248, 34, 24], ['Kev', 316, 42, 32], ['Ria', 357, 28, 18], ['Sam', 412, 39, 29],
        ['Nia', 483, 45, 35], ['Dan', 526, 33, 23], ['Zoe', 549, 47, 37], ['Leo', 614, 36, 26],
        ['Mia', 638, 44, 34], ['Ben', 675, 29, 19], ['Eva', 712, 38, 28], ['Ian', 743, 41, 31],
        ['Ava', 786, 35, 25], ['Max', 815, 32, 22], ['Joy', 842, 27, 17], ['Ray', 264, 46, 36],
        ['Tia', 329, 53, 43], ['Kev', 374, 48, 38], ['Ria', 419, 51, 41], ['Sam', 462, 54, 44],
        ['Nia', 518, 37, 27], ['Dan', 567, 49, 39], ['Zoe', 608, 43, 33], ['Leo', 653, 52, 42],
        ['Mia', 694, 34, 24], ['Ben', 725, 46, 36], ['Eva', 768, 39, 29], ['Ian', 809, 33, 23],
        ['Ava', 837, 42, 32], ['Max', 864, 31, 21], ['Joy', 295, 35, 20], ['Ray', 348, 45, 30],
        ['Tia', 426, 38, 23], ['Kev', 492, 44, 29], ['Ria', 537, 36, 21], ['Sam', 584, 48, 28],
        ['Nia', 629, 42, 22], ['Dan', 671, 53, 33], ['Zoe', 718, 47, 27], ['Leo', 754, 51, 31],
        ['Mia', 312, 26, 21], ['Ben', 447, 34, 29], ['Eva', 563, 43, 38], ['Ian', 689, 37, 32],
        ['Ava', 793, 45, 40],
      ],
      render([name, base, reqM, wrongM]) {
        const ansA = base * wrongM;
        const ansB = reqM - wrongM;
        const ansC = base * reqM;
        const pron = ['Tia', 'Ria', 'Nia', 'Zoe', 'Mia', 'Eva', 'Ava', 'Joy'].includes(name) ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">${name} is required to multiply ${base} by ${reqM}. Instead ${pron} multiplies ${base} by ${wrongM} correctly.</p>
            <p class="q-text">(a) What is ${name}&rsquo;s answer? <i>(1 mark)</i></p>
            <p class="q-text">(b) Complete the statement below: The difference between the required answer and ${name}&rsquo;s answer is equal to <b>${base} &times; &#9744;</b>. <i>(1 mark)</i></p>
            <p class="q-text">(c) What is the <b>CORRECT</b> answer that was required of ${name}? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB, c: ansC },
          solutionHtml: `<b>Answer: (a) ${ansA.toLocaleString()}, (b) ${ansB}, (c) ${ansC.toLocaleString()}</b> — (a) ${base} &times; ${wrongM} = ${ansA.toLocaleString()}; (b) ${reqM} &minus; ${wrongM} = ${ansB}; (c) ${ansA.toLocaleString()} + (${base} &times; ${ansB}) = <b>${ansC.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'sweets' },
        { key: 'b', label: '(b)', unit: 'bags' },
      ],
      syllabusObj: [23, 29, 31],
      variants: [
        ['Lisa', 20, 14, 10, 12], ['Tara', 18, 15, 8, 12], ['Mark', 24, 12, 11, 15], ['Nina', 16, 15, 14, 12],
        ['Kyle', 22, 13, 9, 14], ['Sana', 25, 12, 15, 16], ['Owen', 19, 14, 12, 15], ['Gina', 21, 16, 8, 14],
        ['Rudy', 15, 18, 10, 12], ['Mona', 24, 14, 6, 16], ['Carl', 18, 16, 11, 15], ['Dina', 20, 17, 13, 15],
        ['Paul', 22, 15, 7, 14], ['Kira', 16, 19, 12, 14], ['Joel', 25, 14, 10, 16], ['Lana', 20, 16, 9, 15],
        ['Lisa', 14, 15, 9, 12], ['Tara', 15, 16, 11, 14], ['Mark', 16, 14, 7, 15],
        ['Nina', 17, 15, 12, 16], ['Kyle', 18, 13, 8, 15], ['Sana', 19, 15, 10, 14],
        ['Owen', 20, 13, 11, 15], ['Gina', 21, 14, 9, 16], ['Rudy', 22, 14, 10, 15],
        ['Mona', 23, 12, 7, 14], ['Carl', 24, 13, 9, 15], ['Dina', 25, 15, 12, 18],
        ['Paul', 26, 12, 8, 15], ['Kira', 27, 14, 11, 16], ['Joel', 28, 12, 9, 15],
        ['Lana', 15, 17, 13, 14], ['Lisa', 16, 18, 10, 15], ['Tara', 17, 16, 9, 14],
        ['Mark', 18, 17, 14, 16], ['Nina', 19, 16, 11, 15], ['Kyle', 20, 18, 12, 16],
        ['Sana', 21, 15, 8, 18], ['Owen', 22, 16, 13, 15], ['Gina', 23, 15, 10, 18],
        ['Rudy', 24, 15, 11, 16], ['Mona', 25, 16, 14, 18], ['Carl', 26, 14, 9, 16],
        ['Dina', 28, 15, 12, 18], ['Paul', 30, 12, 10, 16], ['Kira', 30, 14, 8, 18],
        ['Joel', 14, 18, 11, 15], ['Lana', 16, 17, 12, 14], ['Lisa', 18, 19, 13, 16],
        ['Tara', 20, 19, 15, 18], ['Mark', 22, 17, 11, 16], ['Nina', 24, 16, 13, 18],
        ['Kyle', 26, 15, 11, 18], ['Sana', 28, 13, 10, 16], ['Owen', 15, 20, 14, 16],
        ['Gina', 17, 18, 12, 15], ['Rudy', 19, 17, 13, 16], ['Mona', 21, 17, 14, 18],
        ['Carl', 23, 16, 12, 15], ['Dina', 25, 17, 11, 18], ['Paul', 27, 15, 13, 18],
      ],
      render([name, bags1, per1, left, per2]) {
        const total = bags1 * per1 + left;
        const bags2 = Math.floor(total / per2);
        const rem2 = total % per2;
        const pron = ['Mark', 'Kyle', 'Owen', 'Rudy', 'Carl', 'Paul', 'Joel'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} buys some sweets for a party. ${pron} fills ${bags1} bags with ${per1} sweets each. ${pron} has ${left} sweets left over.</p>
            <p class="q-text">(a) How many sweets did ${name} buy? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many bags could ${pron.toLowerCase()} fill if ${pron.toLowerCase()} puts ${per2} sweets in <b>EACH</b> bag? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: total, b: bags2 },
          solutionHtml: `<b>Answer: (a) ${total} sweets, (b) ${bags2} bags</b> — (a) (${bags1} &times; ${per1}) + ${left} = ${bags1 * per1} + ${left} = <b>${total}</b>; (b) ${total} &divide; ${per2} = <b>${bags2}</b> remainder ${rem2}, so ${bags2} full bags.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [51, 66, 67],
      variants: [
        [3, 2, 3, 5, 6], [2, 1, 2, 5, 8], [4, 1, 2, 3, 4], [3, 1, 3, 5, 9],
        [2, 3, 4, 5, 8], [4, 2, 3, 7, 9], [3, 3, 5, 3, 4], [2, 4, 5, 7, 10],
        [5, 1, 4, 3, 4], [3, 1, 2, 7, 10], [4, 1, 6, 5, 6], [2, 2, 5, 3, 5],
        [3, 3, 4, 5, 6], [4, 2, 5, 4, 5], [2, 5, 6, 2, 3], [5, 1, 3, 4, 9],
        [1, 1, 2, 3, 4], [1, 2, 3, 5, 6], [1, 3, 4, 7, 8], [1, 4, 5, 3, 5],
        [1, 5, 6, 2, 3], [2, 1, 3, 7, 9], [2, 1, 4, 3, 8], [2, 1, 5, 3, 10],
        [2, 1, 6, 5, 12], [2, 2, 3, 4, 9], [2, 3, 5, 4, 5], [2, 5, 8, 3, 4],
        [2, 7, 8, 5, 8], [3, 1, 4, 5, 8], [3, 1, 5, 4, 5], [3, 1, 6, 5, 12],
        [3, 1, 8, 5, 8], [3, 2, 5, 7, 10], [3, 4, 5, 3, 10], [3, 5, 6, 5, 6],
        [4, 1, 3, 5, 6], [4, 1, 4, 3, 8], [4, 1, 5, 7, 10], [4, 2, 3, 5, 6],
        [4, 3, 4, 5, 8], [4, 3, 5, 2, 5], [4, 3, 8, 7, 8], [4, 4, 5, 3, 5],
        [4, 5, 6, 2, 3], [5, 1, 2, 3, 4], [5, 1, 5, 4, 5], [5, 1, 6, 5, 6],
        [5, 2, 3, 5, 9], [5, 2, 5, 3, 5], [5, 3, 4, 5, 8], [5, 3, 5, 7, 10],
        [5, 5, 6, 7, 12], [6, 1, 2, 5, 8], [6, 1, 3, 2, 3], [6, 1, 4, 5, 6],
        [6, 2, 3, 5, 6], [6, 2, 5, 4, 5], [6, 3, 4, 3, 8], [7, 1, 2, 5, 6],
        [7, 1, 5, 3, 5],
      ],
      render([w, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const imp = w * d1 + n1;
        const rn0 = imp * d2, rd0 = d1 * n2;
        const g = gcd(rn0, rd0);
        const rn = rn0 / g, rd = rd0 / g;
        const whole = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${whole}` : `${whole} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${S.mixed(w, n1, d1)} &divide; ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — ${imp}/${d1} &divide; ${n2}/${d2} = ${imp}/${d1} &times; ${d2}/${n2} = ${rn}/${rd} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', unit: 'games',
      syllabusObj: [25, 31, 180],
      variants: [
        [2, 1, 16, 10, 25], [2, 1, 18, 8, 24], [3, 1, 21, 9, 22], [2, 1, 14, 11, 26],
        [3, 1, 27, 6, 20], [2, 1, 20, 7, 25], [3, 1, 18, 10, 24], [2, 1, 22, 9, 28],
        [3, 1, 24, 8, 23], [2, 1, 12, 10, 21], [3, 1, 30, 5, 22], [2, 1, 24, 6, 27],
        [3, 1, 15, 11, 25], [2, 1, 18, 12, 30], [3, 1, 27, 7, 24], [2, 1, 16, 9, 23],
        [2, 1, 14, 8, 22], [2, 1, 16, 7, 21], [2, 1, 18, 9, 25], [2, 1, 20, 6, 24],
        [2, 1, 22, 8, 27], [2, 1, 24, 7, 28], [2, 1, 26, 5, 26], [2, 1, 28, 6, 29],
        [2, 1, 12, 9, 20], [2, 1, 14, 10, 24], [2, 1, 16, 11, 26], [2, 1, 18, 7, 23],
        [2, 1, 20, 9, 27], [2, 1, 22, 6, 24], [2, 1, 24, 8, 29], [3, 1, 18, 7, 20],
        [3, 1, 21, 8, 23], [3, 1, 24, 6, 22], [3, 1, 27, 8, 25], [3, 1, 30, 7, 26],
        [3, 1, 33, 5, 24], [3, 1, 36, 6, 27], [3, 1, 15, 9, 21], [3, 1, 18, 11, 25],
        [3, 1, 21, 10, 26], [3, 1, 24, 9, 27], [3, 1, 27, 5, 22], [3, 1, 30, 8, 28],
        [3, 1, 33, 7, 29], [3, 1, 39, 4, 26], [4, 1, 20, 7, 20], [4, 1, 24, 8, 22],
        [4, 1, 28, 6, 21], [4, 1, 32, 7, 24], [4, 1, 36, 5, 23], [4, 1, 40, 6, 25],
        [4, 1, 24, 9, 24], [4, 1, 28, 8, 25], [4, 1, 32, 9, 27], [4, 1, 36, 8, 28],
        [2, 1, 30, 7, 30], [3, 1, 42, 5, 28], [2, 1, 26, 8, 29], [3, 1, 36, 9, 30],
        [4, 1, 44, 5, 26],
      ],
      render([winPts, drawPts, wonTotal, drawTotal, games]) {
        const wins = wonTotal / winPts;
        const draws = drawTotal / drawPts;
        const losses = games - wins - draws;
        return {
          promptHtml: `<p class="q-text">A team earns ${winPts} points for a win, ${drawPts} point for a draw and no points for a loss.<br>The table below shows the points earned by the team.</p>
            <table class="exam-table" style="width:58%;margin:8px auto;">
              <tr><th>Results</th><th>Points</th></tr>
              <tr><td>Won</td><td>${wonTotal}</td></tr>
              <tr><td>Draw</td><td>${drawTotal}</td></tr>
              <tr><td>Loss</td><td>0</td></tr>
            </table>
            <p class="q-text">The team played ${games} games. How many games did the team lose?</p>`,
          diagramHtml: '',
          answer: losses,
          solutionHtml: `<b>Answer: ${losses} games</b> — Wins = ${wonTotal} &divide; ${winPts} = ${wins}; Draws = ${drawTotal} &divide; ${drawPts} = ${draws}; Losses = ${games} &minus; (${wins} + ${draws}) = <b>${losses}</b> games.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94, 96],
      variants: [
        ['Gina', 'blouse', 180, 15], ['Ria', 'dress', 240, 20], ['Tasha', 'jacket', 320, 25], ['Maya', 'blouse', 160, 15],
        ['Sonia', 'sweater', 220, 10], ['Nadia', 'skirt', 140, 20], ['Priya', 'blouse', 200, 15], ['Chloe', 'coat', 360, 25],
        ['Leah', 'shirt', 150, 20], ['Zara', 'dress', 280, 15], ['Meera', 'blouse', 260, 10], ['Tessa', 'jacket', 300, 20],
        ['Alicia', 'blouse', 120, 25], ['Dana', 'dress', 250, 20], ['Kira', 'shirt', 180, 10], ['Anya', 'blouse', 240, 15],
        ['Gina', 'blouse', 140, 15], ['Ria', 'dress', 160, 20], ['Tasha', 'jacket', 180, 20],
        ['Maya', 'sweater', 200, 25], ['Sonia', 'skirt', 220, 15], ['Nadia', 'coat', 240, 25],
        ['Priya', 'shirt', 260, 15], ['Chloe', 'cardigan', 280, 20], ['Leah', 'blazer', 300, 15],
        ['Zara', 'vest', 320, 15], ['Meera', 'blouse', 340, 20], ['Tessa', 'dress', 360, 15],
        ['Alicia', 'jacket', 380, 25], ['Dana', 'sweater', 400, 15], ['Kira', 'skirt', 420, 20],
        ['Anya', 'coat', 440, 25], ['Rhea', 'shirt', 450, 20], ['Sasha', 'cardigan', 480, 15],
        ['Nina', 'blazer', 500, 25], ['Lisa', 'vest', 120, 15], ['Tara', 'blouse', 150, 10],
        ['Mona', 'dress', 160, 25], ['Dina', 'jacket', 180, 25], ['Lana', 'sweater', 200, 30],
        ['Gina', 'skirt', 220, 20], ['Ria', 'coat', 240, 30], ['Tasha', 'shirt', 250, 10],
        ['Maya', 'cardigan', 260, 25], ['Sonia', 'blazer', 280, 25], ['Nadia', 'vest', 300, 30],
        ['Priya', 'blouse', 320, 20], ['Chloe', 'dress', 340, 15], ['Leah', 'jacket', 350, 20],
        ['Zara', 'sweater', 360, 20], ['Meera', 'skirt', 380, 15], ['Tessa', 'coat', 400, 20],
        ['Alicia', 'shirt', 420, 15], ['Dana', 'cardigan', 440, 10], ['Kira', 'blazer', 460, 20],
        ['Anya', 'vest', 480, 25], ['Rhea', 'blouse', 520, 15], ['Sasha', 'dress', 540, 20],
        ['Nina', 'jacket', 560, 25], ['Lisa', 'sweater', 600, 15], ['Tara', 'skirt', 640, 25],
      ],
      render([name, item, price, disc]) {
        const off = (price * disc) / 100;
        const ans = price - off;
        return {
          promptHtml: `<p class="q-text">${name} buys the ${item} below which is priced at $${price.toFixed(2)}.<br>After discount, how much money does she pay for the ${item}?</p>`,
          diagramHtml: `<svg viewBox="0 0 280 132" width="265" height="124" aria-label="Discounted garment">
            <path d="M58 14 L78 24 L98 14 L118 24 L132 54 L114 64 L106 46 L106 118 L50 118 L50 46 L42 64 L24 54 L38 24 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polyline points="58,14 78,42 98,14" fill="none" stroke="#111" stroke-width="1.3"/>
            <line x1="78" y1="42" x2="78" y2="118" stroke="#111" stroke-width="1.1"/>
            <circle cx="78" cy="56" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="70" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="84" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="98" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <line x1="106" y1="74" x2="152" y2="56" stroke="#111" stroke-width="1.3"/>
            <polygon points="152,56 172,38 256,38 256,82 172,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="210" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">DISCOUNT</text>
            <text x="210" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${disc}%</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Discount = ${disc}% of $${price.toFixed(2)} = $${off.toFixed(2)}. Final price = $${price.toFixed(2)} &minus; $${off.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [171, 175, 177],
      variants: [
        [8, 30, 1, 50, 1, 15, 20],
        [8, 15, 1, 40, 1, 20, 15],
        [9, 0, 1, 35, 1, 10, 25],
        [8, 45, 1, 25, 1, 15, 20],
        [8, 20, 1, 45, 1, 10, 15],
        [9, 10, 1, 20, 1, 0, 25],
        [8, 35, 1, 30, 1, 25, 15],
        [8, 0, 1, 50, 1, 30, 20],
        [8, 40, 1, 15, 1, 20, 25],
        [9, 15, 1, 10, 1, 15, 15],
        [8, 25, 1, 40, 1, 25, 20],
        [8, 10, 1, 55, 1, 15, 15],
        [8, 50, 1, 20, 1, 15, 25],
        [8, 5, 1, 45, 1, 35, 20],
        [9, 5, 1, 25, 1, 10, 15],
        [8, 30, 1, 35, 1, 25, 20],
        [8, 0, 1, 20, 1, 15, 15], [8, 0, 1, 35, 1, 25, 20], [8, 5, 1, 25, 1, 30, 15],
        [8, 10, 1, 30, 1, 20, 20], [8, 15, 1, 25, 1, 35, 25], [8, 15, 1, 50, 1, 10, 20],
        [8, 20, 1, 30, 1, 25, 20], [8, 20, 1, 55, 1, 15, 25], [8, 25, 1, 15, 1, 35, 15],
        [8, 25, 1, 50, 1, 20, 25], [8, 30, 1, 20, 1, 40, 15], [8, 30, 1, 45, 1, 30, 25],
        [8, 35, 1, 40, 1, 15, 20], [8, 40, 1, 35, 1, 25, 15], [8, 40, 1, 50, 1, 10, 20],
        [8, 45, 1, 40, 1, 20, 25], [8, 45, 1, 55, 1, 30, 15], [8, 50, 1, 35, 1, 25, 20],
        [8, 55, 1, 25, 1, 40, 15], [9, 0, 1, 15, 1, 25, 20], [9, 0, 1, 45, 1, 30, 15],
        [9, 5, 1, 40, 1, 20, 25], [9, 10, 1, 35, 1, 15, 20], [9, 10, 1, 50, 1, 25, 15],
        [9, 15, 1, 30, 1, 40, 20], [9, 20, 1, 25, 1, 35, 15], [9, 20, 1, 45, 1, 15, 25],
        [9, 25, 1, 35, 1, 20, 20], [9, 30, 1, 20, 1, 30, 15], [9, 30, 1, 40, 1, 25, 25],
        [9, 35, 1, 15, 1, 45, 20], [9, 40, 1, 25, 1, 30, 15], [9, 45, 1, 35, 1, 20, 25],
        [9, 50, 1, 15, 1, 35, 20], [10, 0, 1, 25, 1, 15, 20], [10, 0, 1, 40, 1, 20, 15],
        [10, 10, 1, 30, 1, 25, 20], [10, 15, 1, 20, 1, 35, 25], [7, 45, 1, 35, 1, 25, 20],
        [7, 50, 1, 40, 1, 30, 15], [7, 55, 1, 25, 1, 35, 25], [8, 15, 1, 45, 1, 0, 20],
        [8, 30, 1, 55, 1, 0, 15], [9, 0, 1, 50, 1, 0, 25], [9, 15, 1, 40, 1, 0, 30],
      ],
      render([sh, sm, h1, m1, h2, m2, brk]) {
        const startMins = sh * 60 + sm;
        const dur = (h1 * 60 + m1) + brk + (h2 * 60 + m2);
        const endMins = startMins + dur;
        const eh24 = Math.floor(endMins / 60);
        const em = endMins % 60;
        const eh = eh24 > 12 ? eh24 - 12 : eh24;
        const mer = eh24 >= 12 ? 'p.m.' : 'a.m.';
        const merRe = eh24 >= 12 ? 'p\\.?m\\.?' : 'a\\.?m\\.?';
        const pad = (n) => String(n).padStart(2, '0');
        const stStr = `${sh}:${pad(sm)} a.m.`;
        const endStr = `${eh}:${pad(em)} ${mer}`;
        const re = new RegExp(`^\\s*${eh}[:.]${pad(em)}(\\s*${merRe})?\\s*$`, 'i');
        return {
          promptHtml: `<p class="q-text">An examination began at ${stStr} and was done in two parts. The first part lasted for ${h1} hour ${m1} minutes. The second part lasted for ${h2} hour${m2 ? ` ${m2} minutes` : ''}. At what time did the examination finish if there was a ${brk}-minute break after the first part?</p>`,
          diagramHtml: '',
          answer: [endStr, re],
          solutionHtml: `<b>Answer: ${endStr}</b> — Total time = ${h1} h ${m1} min + ${brk} min + ${h2} h ${m2} min = ${Math.floor(dur / 60)} h ${dur % 60} min. ${stStr} + ${Math.floor(dur / 60)} h ${dur % 60} min = <b>${endStr}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [7], [5], [6], [8], [9], [10], [11], [12],
        [4], [14], [15], [13], [16], [18], [20], [21],
        [3], [17], [19], [22], [23], [24],
        [25], [26], [27], [28], [29], [30],
        [31], [32], [33], [34], [35], [36],
        [37], [38], [39], [40], [41], [42],
        [43], [44], [45], [46], [47], [48],
        [49], [50], [3.5], [4.5], [5.5], [6.5],
        [7.5], [8.5], [9.5], [10.5], [11.5], [12.5],
        [13.5], [14.5], [15.5],
      ],
      render([r]) {
        const len = 2 * r;
        const perim = 2 * (len + r);
        return {
          promptHtml: `<p class="q-text">The semicircle <b>PQRT</b> with radius ${r} cm fits inside the rectangle <b>PRSU</b> as shown in the diagram below.<br>Calculate the perimeter of the rectangle <b>PRSU</b>.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 144" width="248" height="136" aria-label="Semicircle inside rectangle">
            <defs>
              <marker id="q31s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
              <marker id="q31e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
            </defs>
            <rect x="44" y="26" width="172" height="86" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M44 112 A86 86 0 0 1 216 112" fill="none" stroke="#111" stroke-width="1.6"/>
            <circle cx="130" cy="112" r="3" fill="#111"/>
            <text x="44" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">U</text>
            <text x="130" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">T</text>
            <text x="216" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
            <text x="32" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="130" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            <text x="228" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            <line x1="46" y1="124" x2="128" y2="124" stroke="#111" stroke-width="1.15" marker-start="url(#q31s)" marker-end="url(#q31e)"/>
            <rect x="${String(r).length > 3 ? 58 : String(r).length > 2 ? 62 : 68}" y="115" width="${String(r).length > 3 ? 58 : String(r).length > 2 ? 50 : 38}" height="16" fill="#fff"/>
            <text x="87" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${r} cm</text>
          </svg>`,
          answer: perim,
          solutionHtml: `<b>Answer: ${perim} cm</b> — Length PR = diameter = 2 &times; ${r} = ${len} cm; Width RS = radius = ${r} cm. Perimeter = 2 &times; (${len} + ${r}) = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of garden', unit: 'm²' },
        { key: 'b', label: '(b) Area of path', unit: 'm²' },
      ],
      syllabusObj: [150, 152, 154],
      variants: [
        ['Ram', 12, 8, 1], ['dev', 10, 6, 1], ['Ali', 14, 9, 1], ['Sita', 15, 10, 2],
        ['Ravi', 11, 7, 1], ['Maya', 16, 10, 1], ['Paul', 12, 9, 2], ['Nia', 18, 12, 1],
        ['Mark', 14, 8, 2], ['Tara', 10, 8, 1], ['Joel', 13, 7, 1], ['Gina', 16, 12, 2],
        ['Rohan', 15, 9, 1], ['Ria', 20, 12, 1], ['Sam', 11, 9, 2], ['Kira', 14, 10, 2],
        ['Ram', 9, 6, 1], ['Dev', 10, 7, 1], ['Ali', 11, 6, 1], ['Sita', 12, 7, 1],
        ['Ravi', 13, 8, 1], ['Maya', 14, 7, 1], ['Paul', 15, 8, 1], ['Nia', 16, 9, 1],
        ['Mark', 17, 10, 1], ['Tara', 18, 10, 1], ['Joel', 19, 11, 1], ['Gina', 20, 10, 1],
        ['Rohan', 22, 12, 1], ['Ria', 24, 14, 1], ['Sam', 25, 15, 1], ['Kira', 9, 6, 2],
        ['Devon', 10, 7, 2], ['Priya', 11, 8, 2], ['Kevin', 12, 8, 2], ['Sasha', 13, 9, 2],
        ['Kyle', 14, 11, 2], ['Chloe', 15, 11, 2], ['Tariq', 16, 10, 2], ['Leah', 17, 12, 2],
        ['Ram', 18, 12, 2], ['Dev', 19, 13, 2], ['Ali', 20, 14, 2], ['Sita', 22, 15, 2],
        ['Ravi', 24, 16, 2], ['Maya', 25, 14, 2], ['Paul', 10, 6, 3], ['Nia', 12, 8, 3],
        ['Mark', 14, 9, 3], ['Tara', 15, 10, 3], ['Joel', 16, 11, 3], ['Gina', 18, 12, 3],
        ['Rohan', 20, 12, 3], ['Ria', 21, 14, 3], ['Sam', 22, 16, 3], ['Kira', 24, 15, 3],
        ['Devon', 13, 10, 1], ['Priya', 17, 9, 1], ['Kevin', 21, 13, 1], ['Sasha', 26, 16, 2],
        ['Kyle', 28, 18, 2],
      ],
      render([rawName, L, W, p]) {
        const name = rawName[0].toUpperCase() + rawName.slice(1);
        const areaA = L * W;
        const outL = L + 2 * p, outW = W + 2 * p;
        const areaB = outL * outW - areaA;
        return {
          promptHtml: `<p class="q-text">(a) ${name}&rsquo;s garden plot is ${L} m long and ${W} m wide. What is the area of the garden? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} makes a path ${p} m wide around the garden as shown below. Calculate the area of the path (shaded). <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 280 150" width="268" height="142" aria-label="Garden with surrounding path">
            <rect x="44" y="26" width="196" height="106" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>
            <rect x="64" y="44" width="156" height="70" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="142" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} m</text>
            <text x="206" y="84" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} m</text>
            <text x="208" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${p} m</text>
            <line x1="208" y1="22" x2="208" y2="44" stroke="#111" stroke-width="1.1"/>
            <text x="22" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${p} m</text>
            <line x1="36" y1="102" x2="64" y2="102" stroke="#111" stroke-width="1.1"/>
          </svg>`,
          answer: { a: areaA, b: areaB },
          solutionHtml: `<b>Answer: (a) ${areaA} m&sup2;, (b) ${areaB} m&sup2;</b> — (a) ${L} &times; ${W} = <b>${areaA} m&sup2;</b>; (b) Outer dimensions = (${L}+${2 * p}) &times; (${W}+${2 * p}) = ${outL} &times; ${outW} = ${outL * outW} m&sup2;; Path = ${outL * outW} &minus; ${areaA} = <b>${areaB} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Least amount', prefix: '$' },
        { key: 'b', label: '(b) Each type of bill', unit: 'bills' },
      ],
      syllabusObj: [15, 24, 31],
      variants: [
        ['Jane', [20, 10, 5, 1], 4], ['Nadia', [20, 10, 5, 1], 6], ['Kevin', [20, 10, 5, 1], 5], ['Sasha', [20, 10, 5, 1], 7],
        ['Ravi', [20, 10, 5, 1], 3], ['Priya', [20, 10, 5, 1], 8], ['Andre', [50, 20, 10, 5], 4], ['Maya', [50, 20, 10, 1], 3],
        ['Devon', [20, 10, 1], 5], ['Chloe', [20, 5, 1], 6], ['Tariq', [50, 10, 5, 1], 4], ['Leah', [20, 10, 5], 7],
        ['Shane', [50, 20, 5, 1], 5], ['Rhea', [20, 10, 5, 1], 9], ['Joel', [50, 20, 10, 5], 6], ['Anya', [20, 10, 5, 1], 10],
        ['Jane', [50, 20, 10, 5], 2], ['Nadia', [50, 20, 10, 1], 2], ['Kevin', [50, 20, 5, 1], 2],
        ['Sasha', [50, 10, 5, 1], 2], ['Ravi', [100, 50, 20, 10], 2], ['Priya', [100, 20, 10, 5], 2],
        ['Andre', [100, 50, 10, 5], 2], ['Maya', [50, 20, 10], 2], ['Devon', [50, 20, 5], 2],
        ['Chloe', [50, 10, 5], 2], ['Tariq', [100, 50, 20], 2], ['Leah', [20, 10, 5, 1], 3],
        ['Shane', [50, 20, 10, 5], 3], ['Rhea', [50, 20, 10, 1], 3], ['Joel', [50, 20, 5, 1], 3],
        ['Anya', [50, 10, 5, 1], 3], ['Jane', [100, 50, 20, 10], 3], ['Nadia', [100, 20, 10, 5], 3],
        ['Kevin', [100, 50, 10, 5], 3], ['Sasha', [20, 10, 5], 3], ['Ravi', [20, 10, 1], 3],
        ['Priya', [20, 5, 1], 3], ['Andre', [50, 20, 10], 3], ['Maya', [50, 20, 5], 3],
        ['Devon', [50, 10, 5], 3], ['Chloe', [100, 50, 20], 3], ['Tariq', [20, 10, 5, 1], 4],
        ['Leah', [50, 20, 10, 5], 4], ['Shane', [50, 20, 10, 1], 4], ['Rhea', [50, 20, 5, 1], 4],
        ['Joel', [50, 10, 5, 1], 4], ['Anya', [100, 50, 20, 10], 4], ['Jane', [100, 20, 10, 5], 4],
        ['Nadia', [100, 50, 10, 5], 4], ['Kevin', [20, 10, 5], 4], ['Sasha', [20, 10, 1], 4],
        ['Ravi', [20, 5, 1], 4], ['Priya', [50, 20, 10], 4], ['Andre', [50, 20, 5], 4],
        ['Maya', [50, 10, 5], 4], ['Devon', [100, 50, 20], 4], ['Chloe', [20, 10, 5, 1], 5],
        ['Tariq', [50, 20, 10, 5], 5], ['Leah', [50, 20, 10, 1], 5], ['Rhea', [50, 10, 5, 1], 5],
      ],
      render([name, bills, count]) {
        const least = bills.reduce((a, b) => a + b, 0);
        const total = least * count;
        const billStr = bills.slice(0, -1).map((b) => `$${b}`).join(', ') + ` and $${bills[bills.length - 1]}`;
        const pron = ['Kevin', 'Ravi', 'Andre', 'Devon', 'Tariq', 'Shane', 'Joel'].includes(name) ? 'he' : 'she';
        return {
          promptHtml: `<p class="q-text">${name} has an <b>EQUAL</b> number of ${billStr} bills.</p>
            <p class="q-text">(a) What is the <b>LEAST</b> amount of money that ${name} could have? <i>(1 mark)</i></p>
            <p class="q-text">(b) If ${name} has $${total.toFixed(2)}, how many of <b>EACH</b> type of bill does ${pron} have? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: least, b: count },
          solutionHtml: `<b>Answer: (a) $${least.toFixed(2)}, (b) ${count} bills</b> — (a) 1 of each = ${bills.map((b) => `$${b}`).join(' + ')} = <b>$${least}</b>; (b) $${total} &divide; $${least} = <b>${count}</b> of each bill.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Simple interest', prefix: '$' },
        { key: 'b', label: '(b) Total amount to repay', prefix: '$' },
      ],
      syllabusObj: [94, 96, 97],
      variants: [
        ['Ali', 5000, 3, 8], ['Ria', 4000, 2, 6], ['Devon', 6000, 4, 5], ['Maya', 3000, 3, 7],
        ['Ravi', 8000, 2, 9], ['Sonia', 2500, 4, 6], ['Kevin', 4500, 2, 8], ['Priya', 7000, 3, 5],
        ['Marcus', 6000, 3, 9], ['Nadia', 3500, 2, 6], ['Tariq', 5000, 4, 7], ['Chloe', 9000, 2, 5],
        ['Kyle', 4000, 3, 10], ['Leah', 2000, 5, 8], ['Rohan', 7500, 2, 4], ['Tessa', 6500, 4, 6],
        ['Ali', 2000, 2, 6], ['Ria', 2000, 3, 7], ['Devon', 2000, 4, 9], ['Maya', 2500, 2, 8],
        ['Ravi', 2500, 3, 6], ['Sonia', 3000, 2, 5], ['Kevin', 3000, 4, 8], ['Priya', 3000, 5, 6],
        ['Marcus', 3500, 4, 8], ['Nadia', 4000, 3, 7], ['Tariq', 4000, 4, 6], ['Chloe', 4000, 5, 5],
        ['Kyle', 4500, 4, 6], ['Leah', 4500, 2, 10], ['Rohan', 5000, 2, 7], ['Tessa', 5000, 3, 6],
        ['Andre', 5000, 4, 9], ['Sasha', 5000, 5, 4], ['Shane', 5500, 2, 8], ['Rhea', 5500, 4, 6],
        ['Joel', 6000, 2, 7], ['Anya', 6000, 3, 5], ['Liam', 6000, 5, 8], ['Zara', 6500, 2, 8],
        ['Ali', 7000, 2, 6], ['Ria', 7000, 4, 5], ['Devon', 7000, 5, 7], ['Maya', 7500, 4, 6],
        ['Ravi', 8000, 3, 5], ['Sonia', 8000, 4, 7], ['Kevin', 8000, 5, 6], ['Priya', 8500, 2, 6],
        ['Marcus', 9000, 3, 4], ['Nadia', 9000, 4, 5], ['Tariq', 9500, 2, 8], ['Chloe', 10000, 2, 6],
        ['Kyle', 10000, 3, 7], ['Leah', 10000, 4, 5], ['Rohan', 10000, 5, 8], ['Tessa', 12000, 2, 5],
        ['Andre', 12000, 3, 6], ['Sasha', 12000, 4, 5], ['Shane', 15000, 2, 4], ['Rhea', 15000, 3, 6],
        ['Joel', 1600, 5, 5],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const tot = P + si;
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${P.toFixed(2)} from the bank for a period of ${T} years at a rate of ${R}% per annum.</p>
            <p class="q-text">(a) Calculate the simple interest that ${name} must repay. <i>(2 marks)</i></p>
            <p class="q-text">(b) How much money must ${name} repay the bank at the end of ${T} years? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: si, b: tot },
          solutionHtml: `<b>Answer: (a) $${si.toFixed(2)}, (b) $${tot.toFixed(2)}</b> — (a) SI = (${P} &times; ${R} &times; ${T}) &divide; 100 = <b>$${si.toFixed(2)}</b>; (b) Total = $${P.toFixed(2)} + $${si.toFixed(2)} = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Father gives', prefix: '$' },
        { key: 'b', label: '(b) Total altogether', prefix: '$' },
      ],
      syllabusObj: [24, 25, 98],
      variants: [
        ['Karie', 4, 10, 60], ['Sasha', 3, 10, 80], ['Devon', 5, 10, 70], ['Maya', 6, 10, 50],
        ['Ravi', 4, 20, 120], ['Nadia', 3, 15, 90], ['Kyle', 5, 20, 140], ['Priya', 2, 5, 45],
        ['Marcus', 7, 10, 90], ['Chloe', 4, 10, 110], ['Tariq', 6, 15, 105], ['Leah', 3, 10, 120],
        ['Shane', 5, 10, 90], ['Rhea', 8, 20, 160], ['Joel', 3, 5, 65], ['Anya', 4, 10, 80],
        ['Karie', 2, 5, 35], ['Sasha', 2, 5, 55], ['Devon', 2, 5, 60], ['Maya', 3, 5, 40],
        ['Ravi', 3, 5, 50], ['Nadia', 3, 5, 75], ['Kyle', 4, 10, 70], ['Priya', 4, 10, 90],
        ['Marcus', 4, 10, 120], ['Chloe', 4, 10, 140], ['Tariq', 3, 10, 70], ['Leah', 3, 10, 90],
        ['Shane', 3, 10, 110], ['Rhea', 3, 10, 150], ['Joel', 5, 10, 60], ['Anya', 5, 10, 80],
        ['Karie', 5, 10, 110], ['Sasha', 5, 10, 130], ['Devon', 6, 10, 70], ['Maya', 6, 10, 80],
        ['Ravi', 6, 10, 100], ['Nadia', 7, 10, 60], ['Kyle', 7, 10, 80], ['Priya', 7, 10, 110],
        ['Marcus', 8, 10, 70], ['Chloe', 3, 15, 75], ['Tariq', 4, 15, 90], ['Leah', 4, 15, 120],
        ['Shane', 5, 15, 90], ['Rhea', 5, 15, 135], ['Joel', 6, 15, 120], ['Anya', 7, 15, 105],
        ['Karie', 4, 20, 100], ['Sasha', 4, 20, 140], ['Devon', 5, 20, 120], ['Maya', 5, 20, 160],
        ['Ravi', 6, 20, 140], ['Nadia', 6, 20, 180], ['Kyle', 7, 20, 120], ['Priya', 8, 20, 140],
        ['Marcus', 9, 20, 180], ['Chloe', 5, 25, 125], ['Tariq', 6, 25, 150], ['Leah', 7, 25, 175],
        ['Shane', 8, 25, 200],
      ],
      render([name, bonus, perSave, saved]) {
        const groups = saved / perSave;
        const dad = groups * bonus;
        const tot = saved + dad;
        const isMale = ['Devon', 'Ravi', 'Kyle', 'Marcus', 'Tariq', 'Shane', 'Joel'].includes(name);
        const pronObj = isMale ? 'him' : 'her';
        const pronSub = isMale ? 'he' : 'she';
        const pronPos = isMale ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s father promised to give ${pronObj} $${bonus.toFixed(2)} for every $${perSave.toFixed(2)} ${pronSub} saved. ${name} saved $${saved.toFixed(2)}.</p>
            <p class="q-text">(a) How much money does ${pronPos} father have to give ${pronObj}? <i>(2 marks)</i></p>
            <p class="q-text">(b) How much money would ${pronSub} have <b>ALTOGETHER</b>? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: dad, b: tot },
          solutionHtml: `<b>Answer: (a) $${dad.toFixed(2)}, (b) $${tot.toFixed(2)}</b> — (a) $${saved} &divide; $${perSave} = ${groups} groups &rArr; ${groups} &times; $${bonus} = <b>$${dad.toFixed(2)}</b>; (b) $${saved.toFixed(2)} + $${dad.toFixed(2)} = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [106, 108, 113],
      variants: [
        ['Sheldon', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 66, 44, 96, 'rect2tri'],
        ['Nadia', 'two congruent right-angled triangles and a square', 'a new rectangle', 52, 52, 52, 'rect2tri'],
        ['Devon', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 56, 40, 84, 'rect2tri'],
        ['Priya', 'a right-angled triangle and a trapezium', 'a new rectangle', 50, 46, 90, 'trap1tri'],
        ['Kyle', 'two congruent right-angled triangles and a square', 'a new rectangle', 48, 48, 48, 'rect2tri'],
        ['Maya', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 70, 42, 80, 'rect2tri'],
        ['Ravi', 'a right-angled triangle and a trapezium', 'a new rectangle', 44, 50, 96, 'trap1tri'],
        ['Sonia', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 60, 46, 76, 'rect2tri'],
        ['Tariq', 'two congruent right-angled triangles and a square', 'a new rectangle', 58, 44, 44, 'rect2tri'],
        ['Chloe', 'a right-angled triangle and a trapezium', 'a new rectangle', 54, 48, 86, 'trap1tri'],
        ['Marcus', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 64, 38, 92, 'rect2tri'],
        ['Leah', 'two congruent right-angled triangles and a square', 'a new rectangle', 46, 54, 54, 'rect2tri'],
        ['Shane', 'a right-angled triangle and a trapezium', 'a new rectangle', 48, 44, 100, 'trap1tri'],
        ['Rhea', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 68, 40, 88, 'rect2tri'],
        ['Joel', 'two congruent right-angled triangles and a square', 'a new rectangle', 54, 50, 50, 'rect2tri'],
        ['Anya', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 62, 42, 94, 'rect2tri'],
        ['Amir', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 42, 44, 72, 'par2tri'],
        ['Zara', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 48, 40, 68, 'par2tri'],
        ['Caleb', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 38, 48, 76, 'par2tri'],
        ['Tessa', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 52, 42, 64, 'par2tri'],
        ['Rohan', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 44, 50, 70, 'par2tri'],
        ['Meera', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 46, 46, 66, 'par2tri'],
        ['Liam', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 40, 42, 80, 'par2tri'],
        ['Alicia', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 50, 44, 62, 'par2tri'],
        ['Kerry', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 36, 46, 78, 'par2tri'],
        ['Dana', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 54, 48, 60, 'par2tri'],
        ['Omar', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 45, 40, 74, 'par2tri'],
        ['Kira', 'two congruent right-angled triangles and a parallelogram', 'a new rectangle', 42, 52, 68, 'par2tri'],
        ['Jaden', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 36, 44, 58, 'isotrap2tri'],
        ['Talia', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 40, 42, 54, 'isotrap2tri'],
        ['Ryan', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 34, 48, 62, 'isotrap2tri'],
        ['Mina', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 42, 46, 52, 'isotrap2tri'],
        ['Evan', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 38, 50, 56, 'isotrap2tri'],
        ['Seth', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 44, 44, 50, 'isotrap2tri'],
        ['Dane', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 32, 46, 64, 'isotrap2tri'],
        ['Nia', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 46, 42, 48, 'isotrap2tri'],
        ['Andre', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 35, 52, 60, 'isotrap2tri'],
        ['Rhea', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 40, 48, 58, 'isotrap2tri'],
        ['Toby', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 38, 40, 66, 'isotrap2tri'],
        ['Nikki', 'two congruent right-angled triangles and an isosceles trapezium', 'a new rectangle', 42, 50, 54, 'isotrap2tri'],
        ['Kiran', 'a right-angled triangle and a trapezium', 'a new rectangle', 42, 44, 88, 'trap1tri'],
        ['Sam', 'a right-angled triangle and a trapezium', 'a new rectangle', 46, 48, 92, 'trap1tri'],
        ['Ben', 'a right-angled triangle and a trapezium', 'a new rectangle', 52, 42, 94, 'trap1tri'],
        ['Dan', 'a right-angled triangle and a trapezium', 'a new rectangle', 40, 50, 84, 'trap1tri'],
        ['Ian', 'a right-angled triangle and a trapezium', 'a new rectangle', 56, 46, 98, 'trap1tri'],
        ['Max', 'a right-angled triangle and a trapezium', 'a new rectangle', 48, 52, 90, 'trap1tri'],
        ['Ray', 'a right-angled triangle and a trapezium', 'a new rectangle', 44, 46, 86, 'trap1tri'],
        ['Leo', 'a right-angled triangle and a trapezium', 'a new rectangle', 50, 40, 96, 'trap1tri'],
        ['Ava', 'a right-angled triangle and a trapezium', 'a new rectangle', 54, 44, 102, 'trap1tri'],
        ['Mia', 'a right-angled triangle and a trapezium', 'a new rectangle', 46, 54, 94, 'trap1tri'],
        ['Zoe', 'a right-angled triangle and a trapezium', 'a new rectangle', 42, 48, 90, 'trap1tri'],
        ['Eva', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 58, 42, 86, 'rect2tri'],
        ['Joy', 'two congruent right-angled triangles and a square', 'a new rectangle', 44, 44, 44, 'rect2tri'],
        ['Tia', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 52, 46, 90, 'rect2tri'],
        ['Lisa', 'two congruent right-angled triangles and a square', 'a new rectangle', 50, 50, 50, 'rect2tri'],
        ['Tara', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 64, 44, 82, 'rect2tri'],
        ['Mark', 'two congruent right-angled triangles and a square', 'a new rectangle', 56, 56, 56, 'rect2tri'],
        ['Nina', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 48, 40, 96, 'rect2tri'],
        ['Sana', 'two congruent right-angled triangles and a square', 'a new rectangle', 46, 46, 46, 'rect2tri'],
        ['Owen', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 62, 48, 78, 'rect2tri'],
        ['Gina', 'two congruent right-angled triangles and a square', 'a new rectangle', 54, 54, 54, 'rect2tri'],
      ],
      render([name, desc, target, tw, h, rw, mode]) {
        const y0 = 16;
        let piecesSvg, solSvg, solTxt;
        if (mode === 'rect2tri') {
          const x1 = 14, x2 = x1 + tw + 16, x3 = x2 + rw + 16;
          piecesSvg = `<svg viewBox="0 0 ${x3 + tw + 14} ${h + 32}" width="320" height="76" aria-label="Plane shapes to combine">
            <polygon points="${x1},${y0 + h} ${x1 + tw},${y0 + h} ${x1 + tw},${y0}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="${x2}" y="${y0}" width="${rw}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x3},${y0} ${x3 + tw},${y0} ${x3},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + tw + 36} ${h + 24}" width="210" height="64" style="vertical-align:middle;margin-top:6px;">
            <rect x="18" y="10" width="${rw}" height="${h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw},10 ${18 + rw + tw},10 ${18 + rw},${10 + h}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw},${10 + h} ${18 + rw + tw},${10 + h} ${18 + rw + tw},10" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = `Join the two right-angled triangles along their slanted edges (hypotenuses) to form a rectangle of height equal to the given ${rw === h ? 'square' : 'rectangle'}, then attach it flush beside the ${rw === h ? 'square' : 'rectangle'} to form one larger rectangle.`;
        } else if (mode === 'trap1tri') {
          const x1 = 18, x2 = x1 + tw + 22;
          piecesSvg = `<svg viewBox="0 0 ${x2 + rw + 24} ${h + 32}" width="300" height="76" aria-label="Trapezium and right triangle">
            <polygon points="${x1},${y0 + h} ${x1 + tw},${y0 + h} ${x1 + tw},${y0}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x2},${y0} ${x2 + rw},${y0} ${x2 + rw - tw},${y0 + h} ${x2},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + 36} ${h + 24}" width="190" height="64" style="vertical-align:middle;margin-top:6px;">
            <polygon points="18,10 ${18 + rw},10 ${18 + rw - tw},${10 + h} 18,${10 + h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw - tw},${10 + h} ${18 + rw},${10 + h} ${18 + rw},10" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = 'Slide the right-angled triangle against the slanted edge of the trapezium so their diagonals match, forming a complete rectangle.';
        } else if (mode === 'par2tri') {
          const x1 = 14, x2 = x1 + tw + 16, x3 = x2 + rw + tw + 16;
          piecesSvg = `<svg viewBox="0 0 ${x3 + tw + 14} ${h + 32}" width="320" height="76" aria-label="Parallelogram and two right triangles">
            <polygon points="${x1},${y0} ${x1 + tw},${y0} ${x1},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x2 + tw},${y0} ${x2 + rw + tw},${y0} ${x2 + rw},${y0 + h} ${x2},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x3 + tw},${y0} ${x3 + tw},${y0 + h} ${x3},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + tw + 36} ${h + 24}" width="210" height="64" style="vertical-align:middle;margin-top:6px;">
            <polygon points="18,10 ${18 + tw},10 18,${10 + h}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + tw},10 ${18 + rw + tw},10 ${18 + rw},${10 + h} 18,${10 + h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw + tw},10 ${18 + rw + tw},${10 + h} ${18 + rw},${10 + h}" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = 'Place one right-angled triangle against the left slanted edge of the parallelogram and the second right-angled triangle against the right slanted edge to square off both ends into one complete rectangle.';
        } else {
          const x1 = 14, x2 = x1 + tw + 16, x3 = x2 + rw + 2 * tw + 16;
          piecesSvg = `<svg viewBox="0 0 ${x3 + tw + 14} ${h + 32}" width="320" height="76" aria-label="Isosceles trapezium and two right triangles">
            <polygon points="${x1},${y0} ${x1 + tw},${y0} ${x1},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x2 + tw},${y0} ${x2 + tw + rw},${y0} ${x2 + rw + 2 * tw},${y0 + h} ${x2},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x3},${y0} ${x3 + tw},${y0} ${x3 + tw},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + 2 * tw + 36} ${h + 24}" width="210" height="64" style="vertical-align:middle;margin-top:6px;">
            <polygon points="18,10 ${18 + tw},10 18,${10 + h}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + tw},10 ${18 + tw + rw},10 ${18 + rw + 2 * tw},${10 + h} 18,${10 + h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + tw + rw},10 ${18 + rw + 2 * tw},10 ${18 + rw + 2 * tw},${10 + h}" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = 'Fit the two congruent right-angled triangles against the two slanted sides of the isosceles trapezium (right angles at the top corners) to form one complete rectangle.';
        }
        return {
          promptHtml: `<p class="q-text">${name} has the following plane shapes (${desc}).<br>Draw or describe a diagram to show how ${name} can fit the shapes together to form ${target}.</p>`,
          diagramHtml: piecesSvg,
          answer: null,
          solutionHtml: `<b>Model Answer (2 marks):</b> ${solTxt}<br>${solSvg}`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a whole turn' },
        { key: 'b', label: '(b) More degrees', unit: '°' },
      ],
      syllabusObj: [126, 127],
      variants: [
        ['Sasha', 3, 7, 'clockwise', 0],
        ['Devon', 1, 5, 'clockwise', 6],
        ['Priya', 2, 6, 'clockwise', 0],
        ['Kevin', 4, 6, 'clockwise', 0],
        ['Maya', 0, 2, 'clockwise', 4],
        ['Ravi', 6, 0, 'clockwise', 2],
        ['Nadia', 1, 3, 'clockwise', 4],
        ['Marcus', 5, 7, 'clockwise', 1],
        ['Chloe', 2, 4, 'clockwise', 7],
        ['Tariq', 3, 5, 'clockwise', 0],
        ['Leah', 7, 3, 'clockwise', 4],
        ['Kyle', 4, 2, 'clockwise', 3],
        ['Zara', 6, 2, 'clockwise', 4],
        ['Rohan', 0, 6, 'clockwise', 7],
        ['Tessa', 5, 1, 'clockwise', 2],
        ['Liam', 1, 7, 'clockwise', 0],
        ['Sasha', 0, 3, 'clockwise', 5], ['Devon', 0, 4, 'clockwise', 7],
        ['Priya', 0, 5, 'clockwise', 6], ['Kevin', 1, 2, 'clockwise', 5],
        ['Maya', 1, 4, 'clockwise', 7], ['Ravi', 1, 6, 'clockwise', 0],
        ['Nadia', 2, 3, 'clockwise', 6], ['Marcus', 2, 5, 'clockwise', 7],
        ['Chloe', 2, 7, 'clockwise', 1], ['Tariq', 3, 4, 'clockwise', 6],
        ['Leah', 3, 6, 'clockwise', 1], ['Kyle', 4, 5, 'clockwise', 7],
        ['Zara', 4, 7, 'clockwise', 2], ['Rohan', 4, 1, 'clockwise', 3],
        ['Tessa', 5, 6, 'clockwise', 2], ['Liam', 5, 0, 'clockwise', 3],
        ['Sasha', 5, 2, 'clockwise', 4], ['Devon', 6, 1, 'clockwise', 3],
        ['Priya', 6, 3, 'clockwise', 5], ['Kevin', 7, 1, 'clockwise', 4],
        ['Maya', 7, 2, 'clockwise', 5], ['Ravi', 7, 4, 'clockwise', 6],
        ['Nadia', 0, 6, 'anticlockwise', 4], ['Marcus', 0, 5, 'anticlockwise', 2],
        ['Chloe', 0, 4, 'anticlockwise', 1], ['Tariq', 1, 7, 'anticlockwise', 5],
        ['Leah', 1, 5, 'anticlockwise', 3], ['Kyle', 1, 4, 'anticlockwise', 2],
        ['Zara', 2, 0, 'anticlockwise', 6], ['Rohan', 2, 6, 'anticlockwise', 4],
        ['Tessa', 2, 5, 'anticlockwise', 3], ['Liam', 3, 1, 'anticlockwise', 7],
        ['Sasha', 3, 7, 'anticlockwise', 5], ['Devon', 3, 6, 'anticlockwise', 4],
        ['Priya', 4, 2, 'anticlockwise', 0], ['Kevin', 4, 0, 'anticlockwise', 6],
        ['Maya', 4, 7, 'anticlockwise', 5], ['Ravi', 5, 3, 'anticlockwise', 1],
        ['Nadia', 5, 1, 'anticlockwise', 6], ['Marcus', 5, 2, 'anticlockwise', 0],
        ['Chloe', 6, 4, 'anticlockwise', 2], ['Tariq', 6, 2, 'anticlockwise', 0],
        ['Leah', 6, 3, 'anticlockwise', 1], ['Kyle', 7, 5, 'anticlockwise', 3],
        ['Zara', 7, 3, 'anticlockwise', 0],
      ],
      render([name, startIdx, midIdx, dir, endIdx]) {
        const D = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const FULL = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const step1 = dir === 'anticlockwise' ? (startIdx - midIdx + 8) % 8 : (midIdx - startIdx + 8) % 8;
        const step2 = dir === 'anticlockwise' ? (midIdx - endIdx + 8) % 8 : (endIdx - midIdx + 8) % 8;
        const g = gcd(step1, 8);
        const fracStr = `${step1 / g}/${8 / g}`;
        const deg2 = step2 * 45;
        const pron = ['Devon', 'Kevin', 'Ravi', 'Marcus', 'Tariq', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} is facing <b>${D[startIdx]}</b>. ${pron} turns in a ${dir} direction to face <b>${D[midIdx]}</b>.</p>
            <p class="q-text">(a) What fraction of a whole turn does ${name} make? <i>(1 mark)</i></p>
            <p class="q-text">(b) How many <b>MORE</b> degrees must ${pron.toLowerCase()} turn (${dir}) in order to face <b>${FULL[endIdx]}</b>? <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 180 180" width="166" height="166" aria-label="8-point compass rose">
            <defs><marker id="c37" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <line x1="90" y1="90" x2="90" y2="28" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="134" y2="46" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="152" y2="90" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="134" y2="134" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="90" y2="152" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="46" y2="134" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="28" y2="90" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="46" y2="46" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <text x="90" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">N</text>
            <text x="148" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">NE</text>
            <text x="166" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">E</text>
            <text x="148" y="148" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">SE</text>
            <text x="90" y="170" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">S</text>
            <text x="32" y="148" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">SW</text>
            <text x="14" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">W</text>
            <text x="32" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">NW</text>
            <text x="80" y="106" font-family="Times New Roman, serif" font-size="12" font-weight="700">O</text>
          </svg>`,
          answer: { a: { str: fracStr, dec: step1 / 8 }, b: deg2 },
          solutionHtml: `<b>Answer: (a) ${fracStr}, (b) ${deg2}&deg;</b> — (a) ${D[startIdx]} to ${D[midIdx]} (${dir}) = ${step1}/8 = <b>${fracStr}</b> turn; (b) ${D[midIdx]} to ${D[endIdx]} = ${step2} &times; 45&deg; = <b>${deg2}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name of Solid' },
        { key: 'b', label: '(b) Number of Faces' },
        { key: 'c', label: '(c) Number of Corners' },
      ],
      syllabusObj: [100, 102],
      variants: [
        ['cone'], ['cylinder'], ['cube'], ['cuboid'],
        ['tri_prism'], ['sq_pyramid'], ['tri_pyramid'], ['sphere'],
        ['pent_prism'], ['hex_prism'], ['pent_pyramid'], ['hex_pyramid'],
        ['cone_wide'], ['cuboid_wide'], ['cylinder_wide'], ['tri_prism_tall'],
        ['cone_inv'], ['cone_side'],
        ['cone_tall'], ['cyl_horiz'],
        ['cyl_tall'], ['cyl_flat'],
        ['cube_iso'], ['cube_small'],
        ['cube_large'], ['cuboid_flat'],
        ['cuboid_long'], ['cuboid_upright'],
        ['tri_prism_tent'], ['tri_prism_side'],
        ['tri_prism_right'], ['sq_pyr_tall'],
        ['sq_pyr_inv'], ['rect_pyramid'],
        ['tri_pyr_wide'], ['tri_pyr_tall'],
        ['sphere_lat'], ['sphere_small'],
        ['pent_prism_horiz'], ['hex_prism_horiz'],
        ['hept_prism'], ['oct_prism'],
        ['pent_pyr_wide'], ['hex_pyr_wide'],
        ['hept_pyramid'], ['oct_pyramid'],
        ['octahedron'], ['cone', 'a party hat'],
        ['cone_inv', 'an ice-cream cone'], ['cone_wide', 'a traffic cone'],
        ['cylinder', 'a tin of condensed milk'], ['cyl_horiz', 'a rolling pin'],
        ['cyl_tall', 'a water pipe'], ['cube', 'a wooden die'],
        ['cube_iso', 'a Rubik’s cube'], ['cuboid', 'a cereal box'],
        ['cuboid_long', 'a house brick'], ['tri_prism_tent', 'a camping tent'],
        ['sq_pyramid', 'an Egyptian pyramid'], ['sphere', 'a cricket ball'],
        ['hex_prism', 'an unsharpened pencil'],
      ],
      render([solid, hint]) {
        const S = {
          cone: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<path d="M50 14 L22 80 A28 9 0 0 0 78 80 Z" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M22 80 A28 9 0 0 1 78 80" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cone_wide: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<path d="M50 26 L16 80 A34 10 0 0 0 84 80 Z" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M16 80 A34 10 0 0 1 84 80" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cone_inv: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<ellipse cx="50" cy="20" rx="28" ry="9" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M22 20 L50 86 L78 20" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          cone_side: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<ellipse cx="26" cy="48" rx="9" ry="26" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M26 22 L86 48 L26 74" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          cone_tall: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<path d="M50 8 L28 82 A22 7 0 0 0 72 82 Z" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M28 82 A22 7 0 0 1 72 82" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cylinder: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="24" rx="26" ry="9" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M24 24 L24 78 A26 9 0 0 0 76 78 L76 24" fill="none" stroke="#111" stroke-width="1.5"/><path d="M24 78 A26 9 0 0 1 76 78" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cylinder_wide: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="30" rx="32" ry="10" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M18 30 L18 76 A32 10 0 0 0 82 76 L82 30" fill="none" stroke="#111" stroke-width="1.5"/><path d="M18 76 A32 10 0 0 1 82 76" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cyl_horiz: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="22" cy="48" rx="9" ry="24" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M22 24 L78 24 A9 24 0 0 1 78 72 L22 72" fill="none" stroke="#111" stroke-width="1.5"/><path d="M78 24 A9 24 0 0 0 78 72" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cyl_tall: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="14" rx="18" ry="6" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M32 14 L32 82 A18 6 0 0 0 68 82 L68 14" fill="none" stroke="#111" stroke-width="1.5"/><path d="M32 82 A18 6 0 0 1 68 82" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cyl_flat: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="36" rx="34" ry="12" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M16 36 L16 64 A34 12 0 0 0 84 64 L84 36" fill="none" stroke="#111" stroke-width="1.5"/><path d="M16 64 A34 12 0 0 1 84 64" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cube: {
            names: ['Cube'], faces: 6, corners: 8,
            svg: `<rect x="22" y="34" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="22,34 38,20 82,20 66,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="66,34 82,20 82,64 66,78" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cube_iso: {
            names: ['Cube'], faces: 6, corners: 8,
            svg: `<polygon points="50,12 82,28 50,44 18,28" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="18,28 50,44 50,82 18,66" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="82,28 50,44 50,82 82,66" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cube_small: {
            names: ['Cube'], faces: 6, corners: 8,
            svg: `<rect x="28" y="38" width="34" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="28,38 42,24 76,24 62,38" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="62,38 76,24 76,58 62,72" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="28" y1="72" x2="42" y2="58" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="42" y1="24" x2="42" y2="58" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="42" y1="58" x2="76" y2="58" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cube_large: {
            names: ['Cube'], faces: 6, corners: 8,
            svg: `<rect x="16" y="30" width="50" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="16,30 34,14 84,14 66,30" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="66,30 84,14 84,64 66,80" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="14" y="40" width="54" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="14,40 32,24 86,24 68,40" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="68,40 86,24 86,60 68,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid_wide: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="24" y="24" width="38" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="24,24 40,12 78,12 62,24" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="62,24 78,12 78,70 62,82" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid_flat: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="12" y="54" width="60" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="12,54 30,36 90,36 72,54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="72,54 90,36 90,58 72,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid_long: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="10" y="48" width="64" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="10,48 24,34 88,34 74,48" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="74,48 88,34 88,62 74,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid_upright: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="30" y="22" width="28" height="62" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="30,22 46,10 74,10 58,22" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="58,22 74,10 74,72 58,84" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          tri_prism: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="16,78 46,32 62,78" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="46,32 70,18 86,64 62,78" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="16" y1="78" x2="40" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="40" y1="64" x2="70" y2="18" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="40" y1="64" x2="86" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_prism_tall: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="20,24 52,12 80,26" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="20" y1="24" x2="20" y2="74" stroke="#111" stroke-width="1.5"/><line x1="80" y1="26" x2="80" y2="76" stroke="#111" stroke-width="1.5"/><line x1="52" y1="12" x2="52" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="20" y1="74" x2="80" y2="76" stroke="#111" stroke-width="1.5"/>`,
          },
          tri_prism_tent: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="14,76 34,30 54,76" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,30 70,22 90,68 54,76" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="14" y1="76" x2="50" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="68" x2="70" y2="22" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="68" x2="90" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_prism_side: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="24,18 68,26 44,40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="24" y1="18" x2="24" y2="68" stroke="#111" stroke-width="1.5"/><line x1="44" y1="40" x2="44" y2="86" stroke="#111" stroke-width="1.5"/><line x1="68" y1="26" x2="68" y2="74" stroke="#111" stroke-width="1.5"/><polyline points="24,68 44,86 68,74" fill="none" stroke="#111" stroke-width="1.5"/><line x1="24" y1="68" x2="68" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_prism_right: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="18,78 18,34 58,78" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="18,34 46,18 86,62 58,78" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="78" x2="46" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="46" y1="18" x2="46" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="46" y1="62" x2="86" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sq_pyramid: {
            names: ['Square-based pyramid', 'Square pyramid'], faces: 5, corners: 5,
            svg: `<polygon points="50,14 18,76 66,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,14 66,84 84,66" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="76" x2="38" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="38" y1="60" x2="84" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="14" x2="38" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sq_pyr_tall: {
            names: ['Square-based pyramid', 'Square pyramid'], faces: 5, corners: 5,
            svg: `<polygon points="50,8 24,78 62,86" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,8 62,86 78,70" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="24" y1="78" x2="40" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="40" y1="64" x2="78" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="8" x2="40" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sq_pyr_inv: {
            names: ['Square-based pyramid', 'Square pyramid'], faces: 5, corners: 5,
            svg: `<polygon points="18,28 38,14 84,20 64,34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="28" x2="50" y2="86" stroke="#111" stroke-width="1.5"/><line x1="64" y1="34" x2="50" y2="86" stroke="#111" stroke-width="1.5"/><line x1="84" y1="20" x2="50" y2="86" stroke="#111" stroke-width="1.5"/><line x1="38" y1="14" x2="50" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          rect_pyramid: {
            names: ['Rectangular-based pyramid', 'Rectangular pyramid'], faces: 5, corners: 5,
            svg: `<polygon points="50,14 12,78 68,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,14 68,84 88,66" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="12" y1="78" x2="32" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="32" y1="60" x2="88" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="14" x2="32" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_pyramid: {
            names: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'], faces: 4, corners: 4,
            svg: `<polygon points="50,14 18,78 58,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,14 58,84 84,68" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="78" x2="84" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_pyr_wide: {
            names: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'], faces: 4, corners: 4,
            svg: `<polygon points="50,24 12,76 54,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,24 54,84 88,70" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="12" y1="76" x2="88" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_pyr_tall: {
            names: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'], faces: 4, corners: 4,
            svg: `<polygon points="50,8 24,80 56,86" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,8 56,86 78,72" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="24" y1="80" x2="78" y2="72" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sphere: {
            names: ['Sphere'], faces: 1, corners: 0,
            svg: `<circle cx="50" cy="50" r="34" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="50" cy="50" rx="34" ry="11" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sphere_lat: {
            names: ['Sphere'], faces: 1, corners: 0,
            svg: `<circle cx="50" cy="48" r="34" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="50" cy="48" rx="34" ry="10" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><ellipse cx="50" cy="48" rx="12" ry="34" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sphere_small: {
            names: ['Sphere'], faces: 1, corners: 0,
            svg: `<circle cx="50" cy="48" r="28" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M22 48 A28 10 0 0 0 78 48" fill="none" stroke="#111" stroke-width="1.2"/><path d="M22 48 A28 10 0 0 1 78 48" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          pent_prism: {
            names: ['Pentagonal prism'], faces: 7, corners: 10,
            svg: `<polygon points="50,12 78,24 68,40 32,40 22,24" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="22" y1="24" x2="22" y2="68" stroke="#111" stroke-width="1.5"/><line x1="32" y1="40" x2="32" y2="84" stroke="#111" stroke-width="1.5"/><line x1="68" y1="40" x2="68" y2="84" stroke="#111" stroke-width="1.5"/><line x1="78" y1="24" x2="78" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="22,68 32,84 68,84 78,68" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          pent_prism_horiz: {
            names: ['Pentagonal prism'], faces: 7, corners: 10,
            svg: `<polygon points="28,26 44,38 38,68 18,68 12,38" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="28" y1="26" x2="72" y2="20" stroke="#111" stroke-width="1.5"/><line x1="44" y1="38" x2="88" y2="32" stroke="#111" stroke-width="1.5"/><line x1="38" y1="68" x2="82" y2="62" stroke="#111" stroke-width="1.5"/><polyline points="72,20 88,32 82,62" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          hex_prism: {
            names: ['Hexagonal prism'], faces: 8, corners: 12,
            svg: `<polygon points="36,14 64,14 80,26 64,38 36,38 20,26" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="20" y1="26" x2="20" y2="70" stroke="#111" stroke-width="1.5"/><line x1="36" y1="38" x2="36" y2="82" stroke="#111" stroke-width="1.5"/><line x1="64" y1="38" x2="64" y2="82" stroke="#111" stroke-width="1.5"/><line x1="80" y1="26" x2="80" y2="70" stroke="#111" stroke-width="1.5"/><polyline points="20,70 36,82 64,82 80,70" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          hex_prism_horiz: {
            names: ['Hexagonal prism'], faces: 8, corners: 12,
            svg: `<polygon points="22,28 36,28 44,48 36,68 22,68 14,48" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="22" y1="28" x2="68" y2="20" stroke="#111" stroke-width="1.5"/><line x1="36" y1="28" x2="82" y2="20" stroke="#111" stroke-width="1.5"/><line x1="44" y1="48" x2="90" y2="40" stroke="#111" stroke-width="1.5"/><line x1="36" y1="68" x2="82" y2="60" stroke="#111" stroke-width="1.5"/><polyline points="68,20 82,20 90,40 82,60" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          hept_prism: {
            names: ['Heptagonal prism'], faces: 9, corners: 14,
            svg: `<polygon points="50,10 70,15 80,26 70,37 30,37 20,26 30,15" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="20" y1="26" x2="20" y2="70" stroke="#111" stroke-width="1.5"/><line x1="30" y1="37" x2="30" y2="81" stroke="#111" stroke-width="1.5"/><line x1="70" y1="37" x2="70" y2="81" stroke="#111" stroke-width="1.5"/><line x1="80" y1="26" x2="80" y2="70" stroke="#111" stroke-width="1.5"/><polyline points="20,70 30,81 70,81 80,70" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          oct_prism: {
            names: ['Octagonal prism'], faces: 10, corners: 16,
            svg: `<polygon points="38,10 62,10 76,18 76,30 62,38 38,38 24,30 24,18" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="24" y1="30" x2="24" y2="74" stroke="#111" stroke-width="1.5"/><line x1="38" y1="38" x2="38" y2="82" stroke="#111" stroke-width="1.5"/><line x1="62" y1="38" x2="62" y2="82" stroke="#111" stroke-width="1.5"/><line x1="76" y1="30" x2="76" y2="74" stroke="#111" stroke-width="1.5"/><polyline points="24,74 38,82 62,82 76,74" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          pent_pyramid: {
            names: ['Pentagonal pyramid', 'Pentagonal-based pyramid'], faces: 6, corners: 6,
            svg: `<polygon points="50,12 18,68 36,84 68,84 82,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="36" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="68" y2="84" stroke="#111" stroke-width="1.5"/><line x1="18" y1="68" x2="50" y2="56" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="56" x2="82" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="12" x2="50" y2="56" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          pent_pyr_wide: {
            names: ['Pentagonal pyramid', 'Pentagonal-based pyramid'], faces: 6, corners: 6,
            svg: `<polyline points="12,68 32,84 68,84 88,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="12" y2="68" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="32" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="68" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="88" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="12,68 50,56 88,68" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          hex_pyramid: {
            names: ['Hexagonal pyramid', 'Hexagonal-based pyramid'], faces: 7, corners: 7,
            svg: `<polyline points="18,68 34,84 66,84 82,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="18" y2="68" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="34" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="66" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="82" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="18,68 34,56 66,56 82,68" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          hex_pyr_wide: {
            names: ['Hexagonal pyramid', 'Hexagonal-based pyramid'], faces: 7, corners: 7,
            svg: `<polyline points="12,68 30,84 70,84 88,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="12" y2="68" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="30" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="70" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="22" x2="88" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="12,68 30,56 70,56 88,68" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          hept_pyramid: {
            names: ['Heptagonal pyramid', 'Heptagonal-based pyramid'], faces: 8, corners: 8,
            svg: `<polyline points="14,66 28,80 50,86 72,80 86,66" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="14" y2="66" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="28" y2="80" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="50" y2="86" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="72" y2="80" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="86" y2="66" stroke="#111" stroke-width="1.5"/><polyline points="14,66 36,56 64,56 86,66" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          oct_pyramid: {
            names: ['Octagonal pyramid', 'Octagonal-based pyramid'], faces: 9, corners: 9,
            svg: `<polyline points="14,66 26,78 42,84 58,84 74,78 86,66" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="14" y2="66" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="26" y2="78" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="42" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="58" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="74" y2="78" stroke="#111" stroke-width="1.5"/><line x1="50" y1="10" x2="86" y2="66" stroke="#111" stroke-width="1.5"/><polyline points="14,66 36,54 64,54 86,66" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          octahedron: {
            names: ['Octahedron', 'Regular octahedron'], faces: 8, corners: 6,
            svg: `<polygon points="50,8 18,48 50,88 82,48" fill="#fff" stroke="#111" stroke-width="1.5"/><polyline points="18,48 44,56 82,48" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="8" x2="44" y2="56" stroke="#111" stroke-width="1.5"/><line x1="44" y1="56" x2="50" y2="88" stroke="#111" stroke-width="1.5"/><polyline points="18,48 56,40 82,48" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="8" x2="56" y2="40" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="56" y1="40" x2="50" y2="88" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
        };
        const info = S[solid];
        const lead = hint ? `Complete the table below for the solid shown (shaped like ${hint}).` : 'Complete the table below.';
        return {
          promptHtml: `<p class="q-text">${lead}</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Diagram of Solid</th><th>Name of Solid</th><th>Number of Faces</th><th>Number of Corners</th></tr>
              <tr>
                <td><svg viewBox="0 0 100 96" width="84" height="80">${info.svg}</svg></td>
                <td>(a)<br><i>(1 mark)</i></td>
                <td>(b)<br><i>(1 mark)</i></td>
                <td>(c)<br><i>(1 mark)</i></td>
              </tr>
            </table>`,
          diagramHtml: '',
          answer: { a: info.names, b: info.faces, c: info.corners },
          solutionHtml: `<b>Answer: (a) ${info.names[0]}, (b) ${info.faces}, (c) ${info.corners}</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'q', label: '(a) q =', unit: '°' },
        { key: 'r', label: '(a) r =', unit: '°' },
        { key: 'type', label: '(b) Triangle type' },
      ],
      syllabusObj: [115, 116, 128],
      variants: [
        [55, 55, 'Isosceles'], [60, 60, 'Equilateral'], [48, 62, 'Scalene'], [50, 40, 'Right-angled'],
        [65, 65, 'Isosceles'], [52, 74, 'Scalene'], [35, 55, 'Right-angled'], [70, 70, 'Isosceles'],
        [42, 68, 'Scalene'], [62, 62, 'Isosceles'], [45, 45, 'Right-angled'], [56, 66, 'Scalene'],
        [72, 72, 'Isosceles'], [38, 52, 'Right-angled'], [54, 70, 'Scalene'], [68, 68, 'Isosceles'],
        [50, 50, 'Isosceles'], [52, 52, 'Isosceles'], [54, 54, 'Isosceles'],
        [56, 56, 'Isosceles'], [58, 58, 'Isosceles'], [64, 64, 'Isosceles'],
        [66, 66, 'Isosceles'], [74, 74, 'Isosceles'], [75, 75, 'Isosceles'],
        [50, 80, 'Isosceles'], [52, 76, 'Isosceles'], [54, 72, 'Isosceles'],
        [55, 70, 'Isosceles'], [62, 56, 'Isosceles'], [64, 52, 'Isosceles'],
        [65, 50, 'Isosceles'], [68, 44, 'Isosceles'], [70, 40, 'Isosceles'],
        [76, 52, 'Isosceles'], [72, 54, 'Isosceles'], [68, 56, 'Isosceles'],
        [56, 62, 'Isosceles'], [52, 64, 'Isosceles'], [44, 68, 'Isosceles'],
        [30, 60, 'Right-angled'], [32, 58, 'Right-angled'], [34, 56, 'Right-angled'],
        [36, 54, 'Right-angled'], [40, 50, 'Right-angled'], [42, 48, 'Right-angled'],
        [48, 42, 'Right-angled'], [52, 38, 'Right-angled'], [55, 35, 'Right-angled'],
        [58, 32, 'Right-angled'], [60, 30, 'Right-angled'], [44, 64, 'Scalene'],
        [46, 66, 'Scalene'], [48, 68, 'Scalene'], [50, 62, 'Scalene'],
        [52, 68, 'Scalene'], [54, 64, 'Scalene'], [56, 64, 'Scalene'],
        [58, 68, 'Scalene'], [62, 48, 'Scalene'], [66, 50, 'Scalene'],
      ],
      render([angP, angR, triType]) {
        const q = 180 - angP - angR;
        const r = 180 - angR;
        const acceptedTypes = triType === 'Right-angled' && angP === angR
          ? ['Right-angled', 'Right angled', 'Isosceles', 'Right-angled isosceles']
          : triType === 'Right-angled'
            ? ['Right-angled', 'Right angled', 'Right']
            : [triType];
        return {
          promptHtml: `<p class="q-text">Study the diagram below and answer the questions that follow.</p>
            <p class="q-text">(a) Calculate the value of <i>q</i> and <i>r</i>. <i>(2 marks)</i></p>
            <p class="q-text">(b) Choose the term which <b>BEST</b> describes the triangle <b>PQR</b>: <b>Equilateral</b> &nbsp;|&nbsp; <b>Right-angled</b> &nbsp;|&nbsp; <b>Isosceles</b> &nbsp;|&nbsp; <b>Scalene</b>. <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 280 144" width="265" height="136" aria-label="Triangle PQR on a straight line">
            <line x1="16" y1="118" x2="264" y2="118" stroke="#111" stroke-width="1.5"/>
            <polygon points="72,118 194,118 133,24" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M96 118 A24 24 0 0 0 85 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M170 118 A24 24 0 0 1 181 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M218 118 A24 24 0 0 0 181 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M120 44 A24 24 0 0 0 146 44" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="133" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            <text x="72" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="194" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            <text x="133" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">q&deg;</text>
            <text x="98" y="113" font-family="Times New Roman, serif" font-size="13" font-weight="700">${angP}&deg;</text>
            <text x="150" y="113" font-family="Times New Roman, serif" font-size="13" font-weight="700">${angR}&deg;</text>
            <text x="200" y="111" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">r&deg;</text>
          </svg>`,
          answer: { q, r, type: acceptedTypes },
          solutionHtml: `<b>Answer: (a) q = ${q}&deg;, r = ${r}&deg;; (b) ${triType}</b> — <i>q</i> = 180&deg; &minus; (${angP}&deg; + ${angR}&deg;) = <b>${q}&deg;</b>; <i>r</i> = 180&deg; &minus; ${angR}&deg; = <b>${r}&deg;</b>. Angles are ${angP}&deg;, ${angR}&deg;, ${q}&deg; &rArr; <b>${triType}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [59, 68, 180],
      variants: [
        ['Mr Samuel', 'FOOD', 'food', 90, 1800],
        ['Mrs Khan', 'FOOD', 'food', 90, 1500],
        ['Mr Ali', 'RENT', 'rent', 120, 2400],
        ['Ms Jones', 'FOOD', 'food', 90, 2200],
        ['Mr Singh', 'SAVINGS', 'savings', 72, 1400],
        ['Mrs Pierre', 'FOOD', 'food', 90, 1650],
        ['Mr Persad', 'RENT', 'rent', 180, 3800],
        ['Ms Clarke', 'FOOD', 'food', 90, 2500],
        ['Mr Charles', 'FOOD', 'food', 60, 1300],
        ['Mrs Rampersad', 'RENT', 'rent', 120, 2700],
        ['Mr Joseph', 'FOOD', 'food', 90, 1950],
        ['Ms Mohammed', 'SAVINGS', 'savings', 72, 1600],
        ['Mr Thomas', 'FOOD', 'food', 90, 2100],
        ['Mrs Baptiste', 'RENT', 'rent', 180, 4200],
        ['Mr Maharaj', 'FOOD', 'food', 90, 1750],
        ['Ms Peters', 'FOOD', 'food', 60, 1500],
        ['Mr Ramdial', 'FOOD', 'food', 90, 1200], ['Mrs Hosein', 'RENT', 'rent', 90, 1350],
        ['Mr Francis', 'SAVINGS', 'savings', 90, 1450], ['Ms Lewis', 'BILLS', 'bills', 90, 1600],
        ['Mr Edwards', 'TRAVEL', 'travel', 90, 1850], ['Mrs George', 'FEES', 'fees', 90, 2000],
        ['Mr Williams', 'FOOD', 'food', 90, 2250], ['Ms Noel', 'RENT', 'rent', 90, 2400],
        ['Mr James', 'SAVINGS', 'savings', 90, 2600], ['Mrs Phillip', 'BILLS', 'bills', 90, 2750],
        ['Mr Seepersad', 'TRAVEL', 'travel', 120, 1800], ['Ms Daniel', 'FEES', 'fees', 120, 2100],
        ['Mr Mitchell', 'FOOD', 'food', 120, 2250], ['Mrs Henry', 'RENT', 'rent', 120, 2600],
        ['Mr Roberts', 'SAVINGS', 'savings', 120, 2850], ['Ms Alexander', 'BILLS', 'bills', 120, 3000],
        ['Mr Baboolal', 'TRAVEL', 'travel', 120, 3200], ['Mrs John', 'FEES', 'fees', 120, 3500],
        ['Mr Paul', 'FOOD', 'food', 180, 2900], ['Ms Antoine', 'RENT', 'rent', 180, 3250],
        ['Mr Baksh', 'SAVINGS', 'savings', 180, 3600], ['Mrs David', 'BILLS', 'bills', 180, 4100],
        ['Mr Boodram', 'TRAVEL', 'travel', 180, 4500], ['Ms Marcelle', 'FEES', 'fees', 180, 4800],
        ['Mr Garcia', 'FOOD', 'food', 72, 1100], ['Mrs Simon', 'RENT', 'rent', 72, 1250],
        ['Mr Gomez', 'SAVINGS', 'savings', 72, 1350], ['Ms Nelson', 'BILLS', 'bills', 72, 1500],
        ['Mr Mohan', 'TRAVEL', 'travel', 72, 1750], ['Mrs Scott', 'FEES', 'fees', 72, 1850],
        ['Mr Richards', 'FOOD', 'food', 72, 2100], ['Ms Victor', 'RENT', 'rent', 60, 1050],
        ['Mr Sookram', 'SAVINGS', 'savings', 60, 1150], ['Mrs Grant', 'BILLS', 'bills', 60, 1250],
        ['Mr Narine', 'TRAVEL', 'travel', 60, 1400], ['Ms Brown', 'FEES', 'fees', 60, 1650],
        ['Mr Ragoo', 'FOOD', 'food', 60, 1750], ['Mrs Smith', 'RENT', 'rent', 60, 1900],
        ['Mr Julien', 'SAVINGS', 'savings', 45, 750], ['Ms Taylor', 'BILLS', 'bills', 45, 850],
        ['Mr Lalla', 'TRAVEL', 'travel', 45, 950], ['Mrs Martin', 'FEES', 'fees', 45, 1050],
        ['Mr Deonarine', 'FOOD', 'food', 45, 1150], ['Ms Wilson', 'RENT', 'rent', 45, 1250],
        ['Mr Andrews', 'SAVINGS', 'savings', 45, 1400],
      ],
      render([name, catUp, catLow, deg, amt]) {
        const mult = 360 / deg;
        const salary = amt * mult;
        const cx = 92, cy = 86, r = 68;
        const a1 = -Math.PI / 2;
        const a2 = a1 + (deg * Math.PI) / 180;
        const a3 = a2 + ((360 - deg) * 0.58 * Math.PI) / 180;
        const pt = (a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        const mid1 = (a1 + a2) / 2;
        const mid2 = (a2 + a3) / 2;
        const mid3 = (a3 + a1 + 2 * Math.PI) / 2;
        const lx = (a, d) => (cx + d * Math.cos(a)).toFixed(1);
        const ly = (a, d) => (cy + d * Math.sin(a) + 4).toFixed(1);
        const sec2Lbl = catUp === 'RENT' ? 'FOOD' : 'RENT';
        const mark = deg === 90
          ? `<rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>`
          : `<text x="${lx(mid1, 24)}" y="${ly(mid1, 24)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${deg}&deg;</text>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below shows how ${name} spends ${name.startsWith('Mr ') ? 'his' : 'her'} salary for the month.<br>Calculate ${name.startsWith('Mr ') ? 'his' : 'her'} monthly salary if ${name.startsWith('Mr ') ? 'he' : 'she'} spends $${amt.toFixed(2)} on ${catLow}.</p>`,
          diagramHtml: `<svg viewBox="0 0 184 172" width="174" height="162" aria-label="Salary pie chart">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a1).split(',')[0]}" y2="${pt(a1).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a2).split(',')[0]}" y2="${pt(a2).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a3).split(',')[0]}" y2="${pt(a3).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            ${mark}
            <text x="${lx(mid1, 44)}" y="${ly(mid1, 44)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${catUp}</text>
            <text x="${lx(mid2, 40)}" y="${ly(mid2, 40)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${sec2Lbl}</text>
            <text x="${lx(mid3, 40)}" y="${ly(mid3, 40)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">OTHER</text>
          </svg>`,
          answer: salary,
          solutionHtml: `<b>Answer: $${salary.toFixed(2)}</b> — ${catUp} is ${deg}&deg;/360&deg; = 1/${mult} of the salary. Monthly salary = ${mult} &times; $${amt.toFixed(2)} = <b>$${salary.toFixed(2)}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total marks', unit: 'marks' },
        { key: 'b', label: '(b) Percentage', unit: '%' },
        { key: 'c', label: '(c) More marks needed', unit: 'marks' },
      ],
      syllabusObj: [16, 90, 95, 180],
      variants: [
        ['Richie', 70, 80, 60, 80], ['Sasha', 65, 85, 75, 85], ['Devon', 55, 75, 65, 75], ['Priya', 72, 84, 69, 85],
        ['Kevin', 60, 78, 57, 80], ['Maya', 68, 82, 72, 84], ['Ravi', 58, 76, 61, 75], ['Nadia', 74, 86, 65, 85],
        ['Marcus', 62, 79, 54, 75], ['Chloe', 71, 83, 74, 86], ['Tariq', 66, 72, 60, 80], ['Leah', 75, 81, 69, 90],
        ['Kyle', 54, 70, 62, 72], ['Zara', 69, 87, 66, 84], ['Rohan', 64, 77, 57, 78], ['Tessa', 73, 85, 70, 88],
        ['Richie', 52, 68, 60, 70], ['Sasha', 54, 72, 63, 75], ['Devon', 56, 74, 59, 75],
        ['Priya', 57, 75, 66, 80], ['Kevin', 58, 70, 64, 76], ['Maya', 60, 72, 54, 75],
        ['Ravi', 61, 76, 67, 80], ['Nadia', 62, 74, 65, 80], ['Marcus', 63, 78, 60, 78],
        ['Chloe', 64, 80, 63, 80], ['Tariq', 65, 77, 68, 82], ['Leah', 66, 81, 69, 85],
        ['Kyle', 67, 79, 64, 80], ['Zara', 68, 84, 67, 85], ['Rohan', 69, 81, 66, 84],
        ['Tessa', 70, 82, 67, 85], ['Richie', 71, 86, 68, 85], ['Sasha', 72, 81, 63, 82],
        ['Devon', 73, 82, 70, 88], ['Priya', 74, 88, 69, 90], ['Kevin', 75, 84, 66, 85],
        ['Maya', 76, 85, 70, 88], ['Ravi', 77, 88, 69, 90], ['Nadia', 78, 87, 72, 90],
        ['Marcus', 79, 91, 73, 92], ['Chloe', 80, 88, 72, 90], ['Tariq', 81, 87, 75, 92],
        ['Leah', 82, 90, 74, 92], ['Kyle', 50, 65, 56, 70], ['Zara', 51, 69, 57, 72],
        ['Rohan', 53, 71, 59, 74], ['Tessa', 55, 73, 61, 75], ['Richie', 59, 77, 62, 78],
        ['Sasha', 60, 84, 66, 82], ['Devon', 62, 82, 66, 84], ['Priya', 64, 86, 69, 85],
        ['Kevin', 66, 78, 63, 80], ['Maya', 68, 80, 65, 84], ['Ravi', 70, 86, 69, 88],
        ['Nadia', 72, 90, 72, 90], ['Marcus', 74, 82, 69, 86], ['Chloe', 76, 88, 73, 90],
        ['Tariq', 78, 84, 72, 88], ['Leah', 80, 86, 74, 90], ['Kyle', 82, 88, 76, 92],
      ],
      render([name, m1, m2, m3, targetPct]) {
        const tot = m1 + m2 + m3;
        const pct = tot / 3;
        const targetMarks = targetPct * 3;
        const more = targetMarks - tot;
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s marks for the three subjects in an examination are shown on ${['Sasha', 'Priya', 'Maya', 'Nadia', 'Chloe', 'Leah', 'Zara', 'Tessa'].includes(name) ? 'her' : 'his'} report below.</p>
            <div style="text-align:center;font-weight:700;margin-bottom:4px;">${name}&rsquo;s Report</div>
            <table class="exam-table" style="width:76%;margin:0 auto 10px;">
              <tr><th>Subject</th><th>Maximum Marks</th><th>Marks Obtained</th></tr>
              <tr><td>Essay</td><td>100</td><td>${m1}</td></tr>
              <tr><td>Mathematics</td><td>100</td><td>${m2}</td></tr>
              <tr><td>Language Arts</td><td>100</td><td>${m3}</td></tr>
              <tr><td><b>Total</b></td><td><b>300</b></td><td></td></tr>
            </table>
            <p class="q-text">(a) Calculate the <b>TOTAL</b> marks ${name} obtained for the examination. <i>(1 mark)</i></p>
            <p class="q-text">(b) Express the total marks that ${name} obtained as a percentage of the maximum marks for the test. <i>(2 marks)</i></p>
            <p class="q-text">(c) How many <b>MORE</b> marks did ${name} need in order to get ${targetPct}% on the test? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: tot, b: pct, c: more },
          solutionHtml: `<b>Answer: (a) ${tot} marks, (b) ${pct}%, (c) ${more} marks</b> — (a) ${m1}+${m2}+${m3} = <b>${tot}</b>; (b) (${tot}/300)&times;100% = <b>${pct}%</b>; (c) ${targetPct}% of 300 = ${targetMarks}, so ${targetMarks} &minus; ${tot} = <b>${more}</b> more marks.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Toy won' },
        { key: 'b', label: '(b) Three bottles (e.g. 9, 18, 19)' },
        { key: 'c', label: '(c) Toy she/he CANNOT win' },
      ],
      syllabusObj: [16, 19, 31],
      variants: [
        ['Candy', [9, 19, 12, 18]], ['Ria', [8, 17, 11, 16]], ['Sam', [7, 18, 10, 15]], ['Nia', [10, 21, 13, 19]],
        ['Leo', [6, 16, 9, 14]], ['Zoe', [11, 22, 14, 20]], ['Ben', [8, 19, 12, 17]], ['Mia', [9, 20, 13, 17]],
        ['Dan', [7, 16, 11, 14]], ['Ava', [12, 23, 15, 21]], ['Ian', [5, 15, 8, 13]], ['Eva', [10, 19, 14, 17]],
        ['Max', [9, 21, 11, 18]], ['Joy', [6, 17, 10, 15]], ['Ray', [11, 20, 15, 18]], ['Tia', [8, 18, 13, 16]],
        ['Candy', [6, 15, 9, 13]], ['Ria', [7, 17, 11, 15]], ['Sam', [8, 20, 12, 16]],
        ['Nia', [9, 21, 14, 18]], ['Leo', [10, 22, 13, 18]], ['Zoe', [11, 23, 15, 19]],
        ['Ben', [12, 24, 16, 20]], ['Mia', [5, 14, 8, 12]], ['Dan', [6, 18, 10, 14]],
        ['Ava', [7, 19, 12, 16]], ['Ian', [8, 21, 13, 17]], ['Eva', [9, 22, 15, 19]],
        ['Max', [10, 23, 14, 20]], ['Joy', [11, 24, 16, 21]], ['Ray', [12, 25, 17, 22]],
        ['Tia', [13, 25, 16, 21]], ['Candy', [14, 26, 18, 23]], ['Ria', [15, 27, 19, 24]],
        ['Sam', [6, 19, 11, 15]], ['Nia', [7, 20, 10, 16]], ['Leo', [8, 22, 14, 18]],
        ['Zoe', [9, 23, 12, 17]], ['Ben', [10, 24, 15, 19]], ['Mia', [11, 25, 14, 20]],
        ['Dan', [12, 26, 16, 22]], ['Ava', [13, 27, 17, 23]], ['Ian', [14, 28, 19, 24]],
        ['Eva', [5, 16, 9, 13]], ['Max', [6, 17, 12, 15]], ['Joy', [7, 21, 13, 18]],
        ['Ray', [8, 23, 11, 19]], ['Tia', [9, 24, 13, 20]], ['Candy', [10, 25, 16, 21]],
        ['Ria', [11, 26, 17, 22]], ['Sam', [12, 27, 18, 23]], ['Nia', [13, 28, 15, 24]],
        ['Leo', [6, 14, 10, 12]], ['Zoe', [7, 15, 9, 13]], ['Ben', [8, 16, 11, 14]],
        ['Mia', [9, 17, 12, 15]], ['Dan', [10, 18, 13, 16]], ['Ava', [11, 19, 14, 17]],
        ['Ian', [12, 20, 15, 18]], ['Eva', [13, 21, 16, 19]], ['Max', [14, 22, 17, 20]],
      ],
      render([name, bottles]) {
        const sorted = [...bottles].sort((a, b) => a - b); // [s0 < s1 < s2 < s3]
        const sumAll = sorted[0] + sorted[1] + sorted[2] + sorted[3];
        // Scores in descending order: omit s0 (Rabbit), omit s1 (Bear), omit s2 (Parrot), omit s3 (Monkey)
        const rabbit = sumAll - sorted[0];
        const bear = sumAll - sorted[1];
        const parrot = sumAll - sorted[2];
        const monkey = sumAll - sorted[3];
        // (a) knocks down s2, s0, s1 -> sum = monkey!
        const aList = [sorted[2], sorted[0], sorted[1]];
        // (b) Bear -> omit sorted[1], so [sorted[0], sorted[2], sorted[3]]
        const bNeed = [sorted[0], sorted[2], sorted[3]];
        const perms = [
          [bNeed[0], bNeed[1], bNeed[2]], [bNeed[0], bNeed[2], bNeed[1]],
          [bNeed[1], bNeed[0], bNeed[2]], [bNeed[1], bNeed[2], bNeed[0]],
          [bNeed[2], bNeed[0], bNeed[1]], [bNeed[2], bNeed[1], bNeed[0]],
        ];
        const bRegex = new RegExp('^\\s*(' + perms.map((p) => `${p[0]}[\\s,]+(?:and\\s+)?${p[1]}[\\s,]+(?:and\\s+)?${p[2]}`).join('|') + ')\\s*$', 'i');
        // (c) knocks down sorted[0] -> CANNOT get Rabbit!
        const pron = ['Sam', 'Leo', 'Ben', 'Dan', 'Ian', 'Max', 'Ray'].includes(name) ? 'he' : 'she';
        const bottleSvg = bottles.map((num, i) => {
          const x = 22 + i * 64;
          return `<g transform="translate(${x},8)">
            <rect x="14" y="0" width="16" height="8" rx="2" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <path d="M16 8 L16 16 L4 30 L4 74 Q4 80 12 80 L32 80 Q40 80 40 74 L40 30 L28 16 L28 8 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="22" y="55" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${num}</text>
          </g>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">At a fair, four plastic bottles with numbers on them are lined up as shown below.</p>
            <div style="text-align:center;margin:4px 0;"><svg viewBox="0 0 280 96" width="268" height="92" aria-label="Numbered bottles">${bottleSvg}</svg></div>
            <p class="q-text">For every turn, a person is given three balls to knock down three bottles. The numbers are added and a toy is given for some <b>EXACT</b> scores as shown on the table below.</p>
            <table class="exam-table" style="width:46%;margin:6px auto 10px;">
              <tr><th>Toy</th><th>Score</th></tr>
              <tr><td>Rabbit</td><td>${rabbit}</td></tr>
              <tr><td>Bear</td><td>${bear}</td></tr>
              <tr><td>Parrot</td><td>${parrot}</td></tr>
              <tr><td>Monkey</td><td>${monkey}</td></tr>
            </table>
            <p class="q-text">(a) ${name} knocks down three bottles marked ${aList[0]}, ${aList[1]} and ${aList[2]}. Which toy does ${pron} win? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} wants to win the bear. Which <b>THREE</b> bottles should ${pron} knock down? <i>(2 marks)</i></p>
            <p class="q-text">(c) ${name} knocks down the bottle marked ${sorted[0]}. Which toy will ${pron} <b>NOT</b> be able to win? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: 'Monkey', b: [bNeed.join(', '), bRegex], c: 'Rabbit' },
          solutionHtml: `<b>Answer: (a) Monkey, (b) ${bNeed.join(', ')}, (c) Rabbit</b> — (a) ${aList.join('+')} = ${monkey} (Monkey); (b) ${bNeed.join('+')} = ${bear} (Bear); (c) Rabbit (${rabbit}) requires the 3 largest bottles (${sorted[1]}+${sorted[2]}+${sorted[3]}), which excludes ${sorted[0]}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of floor', unit: 'm' },
        { key: 'bi', label: '(b)(i) Area of B', unit: 'm²' },
        { key: 'bii', label: '(b)(ii) Tiles needed', unit: 'tiles' },
        { key: 'biii', label: '(b)(iii) Total cost', prefix: '$' },
      ],
      syllabusObj: [134, 142, 150, 154],
      variants: [
        [12, 30, 4, 10], [10, 25, 5, 12], [9, 30, 4, 15], [15, 50, 6, 10],
        [8, 20, 3, 14], [12, 40, 5, 8], [6, 30, 4, 10], [14, 20, 2, 15],
        [10, 50, 7, 12], [15, 30, 3, 20], [12, 25, 3, 16], [16, 40, 5, 10],
        [8, 40, 6, 8], [18, 30, 2, 12], [9, 25, 4, 11], [20, 50, 5, 15],
        [6, 20, 3, 10], [6, 25, 4, 12], [6, 40, 5, 8], [6, 50, 6, 10],
        [7, 20, 3, 12], [7, 25, 4, 10], [7, 50, 6, 14], [8, 25, 4, 12],
        [8, 50, 7, 10], [9, 20, 3, 15], [9, 50, 6, 12], [10, 20, 2, 16],
        [10, 40, 5, 10], [11, 20, 3, 14], [11, 25, 4, 12], [11, 50, 6, 15],
        [12, 20, 2, 18], [12, 50, 7, 12], [13, 25, 3, 15], [13, 50, 6, 14],
        [14, 25, 4, 16], [14, 40, 5, 12], [14, 50, 7, 10], [15, 25, 3, 18],
        [16, 20, 2, 20], [16, 25, 3, 14], [16, 50, 6, 16], [17, 25, 4, 12],
        [17, 50, 7, 15], [18, 20, 2, 18], [18, 25, 3, 16], [18, 40, 5, 14],
        [18, 50, 6, 12], [19, 25, 4, 15], [19, 50, 7, 18], [20, 25, 3, 20],
        [20, 40, 5, 16], [21, 30, 4, 15], [22, 40, 5, 12], [22, 50, 6, 18],
        [24, 30, 3, 20], [24, 40, 4, 16], [24, 50, 6, 15], [25, 50, 5, 20],
        [12, 30, 5, 12],
      ],
      render([sideM, tileCm, costPerTile, extra]) {
        const perim = 5 * sideM;
        const areaB = sideM * sideM;
        const tilesPerSide = (sideM * 100) / tileCm;
        const tiles = tilesPerSide * tilesPerSide;
        const totalCost = (tiles + extra) * costPerTile;
        return {
          promptHtml: `<p class="q-text">The shape of a floor shown below has two portions, an equilateral triangle (<b>A</b>) attached to one side of a square (<b>B</b>) with sides of ${sideM} m.</p>
            <div style="text-align:center;margin:4px 0;"><svg viewBox="0 0 160 156" width="142" height="138" aria-label="Floor with triangle A and square B">
              <polygon points="80,12 40,72 120,72" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="40" y="72" width="80" height="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <text x="80" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
              <text x="80" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
              <text x="128" y="114" font-family="Times New Roman, serif" font-size="13" font-weight="700">${sideM} m</text>
            </svg></div>
            <p class="q-text">(a) The perimeter of the <b>ENTIRE</b> floor is _____ m. <i>(1 mark)</i></p>
            <p class="q-text">(b) The square portion (<b>B</b>) <b>ONLY</b> is to be covered with tiles:<br>
            &nbsp;&nbsp;(i) The area of B is _____ m<sup>2</sup>. <i>(1 mark)</i><br>
            &nbsp;&nbsp;(ii) B is to be covered using square tiles with sides measuring ${tileCm} cm. How many tiles are needed? <i>(1 mark)</i><br>
            &nbsp;&nbsp;(iii) One of the tiles to be used for covering B costs $${costPerTile.toFixed(2)}. How much will the tiles cost if ${extra} extra ones are added in case any break? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: perim, bi: areaB, bii: tiles, biii: totalCost },
          solutionHtml: `<b>Answer: (a) ${perim} m, (b)(i) ${areaB} m&sup2;, (b)(ii) ${tiles.toLocaleString()} tiles, (b)(iii) $${totalCost.toLocaleString()}.00</b> — (a) 5 outer sides &times; ${sideM} m = ${perim} m; (b)(i) ${sideM}&times;${sideM} = ${areaB} m&sup2;; (b)(ii) (${sideM * 100}&divide;${tileCm})&sup2; = ${tilesPerSide}&sup2; = ${tiles.toLocaleString()}; (b)(iii) (${tiles.toLocaleString()}+${extra}) &times; $${costPerTile} = <b>$${totalCost.toLocaleString()}.00</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Crayons amount', prefix: '$' },
        { key: 'b_qty', label: '(b) Stickers quantity' },
        { key: 'b_amt', label: '(b) Stickers amount', prefix: '$' },
        { key: 'c', label: '(c) VAT', prefix: '$' },
      ],
      syllabusObj: [88, 94, 97],
      variants: [
        ['Akeem', 3, 4.50, 20, 40, 10],
        ['Sasha', 4, 3.50, 15, 40, 10],
        ['Devon', 5, 4.20, 20, 50, 10],
        ['Priya', 3, 5.50, 15, 60, 10],
        ['Kevin', 4, 4.50, 25, 40, 10],
        ['Maya', 6, 3.25, 16, 50, 10],
        ['Ravi', 2, 6.50, 30, 30, 10],
        ['Nadia', 4, 5.25, 20, 45, 10],
        ['Marcus', 3, 6.50, 25, 40, 10],
        ['Chloe', 5, 3.60, 18, 50, 10],
        ['Tariq', 4, 4.25, 20, 35, 10],
        ['Leah', 3, 7.50, 15, 50, 10],
        ['Kyle', 5, 4.50, 25, 30, 10],
        ['Zara', 2, 8.50, 20, 60, 10],
        ['Rohan', 4, 6.25, 14, 50, 10],
        ['Tessa', 3, 5.20, 20, 45, 10],
        ['Akeem', 2, 4.5, 15, 40, 10], ['Sasha', 3, 3.5, 15, 50, 10], ['Devon', 4, 3.25, 20, 35, 10],
        ['Priya', 5, 3.4, 20, 45, 10], ['Kevin', 6, 2.75, 15, 50, 10], ['Maya', 2, 7.5, 25, 40, 10],
        ['Ravi', 3, 4.8, 16, 50, 10], ['Nadia', 4, 4.75, 20, 30, 10], ['Marcus', 5, 3.8, 25, 40, 10],
        ['Chloe', 6, 3.5, 20, 45, 10], ['Tariq', 2, 5.75, 15, 50, 10], ['Leah', 3, 6.2, 20, 45, 10],
        ['Kyle', 4, 5.5, 25, 32, 10], ['Zara', 5, 4.4, 15, 60, 10], ['Rohan', 6, 4.25, 20, 35, 10],
        ['Tessa', 3, 4.5, 15, 30, 10], ['Kerry', 4, 6.5, 20, 40, 10], ['Ria', 5, 5.2, 25, 40, 10],
        ['Sonia', 2, 9.5, 20, 55, 10], ['Alicia', 3, 7.2, 15, 40, 10], ['Dana', 4, 3.75, 25, 40, 10],
        ['Meera', 5, 4.8, 20, 35, 10], ['Liam', 6, 3.75, 15, 50, 10], ['Andre', 2, 8.25, 15, 50, 10],
        ['Akeem', 3, 5.8, 20, 45, 10], ['Sasha', 4, 5.75, 16, 50, 10], ['Devon', 5, 4.6, 20, 45, 10],
        ['Priya', 6, 4.5, 25, 40, 10], ['Kevin', 3, 6.4, 20, 35, 10], ['Maya', 4, 7.25, 20, 45, 10],
        ['Ravi', 2, 5.5, 20, 45, 15], ['Nadia', 3, 4.4, 20, 34, 15], ['Marcus', 4, 3.5, 20, 30, 15],
        ['Chloe', 5, 3.2, 20, 50, 15], ['Tariq', 6, 3.5, 15, 60, 15], ['Leah', 2, 6.5, 25, 40, 15],
        ['Kyle', 3, 5.2, 16, 40, 15], ['Zara', 4, 4.5, 20, 40, 15], ['Rohan', 5, 4.2, 15, 60, 15],
        ['Tessa', 4, 5.25, 20, 45, 15], ['Kerry', 4, 4.25, 15, 50, 12], ['Ria', 2, 6.25, 25, 50, 12],
        ['Sonia', 4, 3.75, 20, 50, 12], ['Alicia', 3, 5.5, 15, 50, 20], ['Dana', 5, 3.6, 18, 50, 20],
      ],
      render([name, cQty, cPrice, sQty, sCents, vatPct]) {
        const cAmt = Number((cQty * cPrice).toFixed(2));
        const sAmt = Number(((sQty * sCents) / 100).toFixed(2));
        const total = Number((cAmt + sAmt).toFixed(2));
        const vat = Number(((total * vatPct) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Complete ${name}&rsquo;s shopping bill below.</p>
            <table class="exam-table" style="width:88%;margin:8px auto;">
              <tr><th></th><th>Item</th><th>Quantity</th><th>Cost</th><th>Amount Paid</th></tr>
              <tr><td>(a)</td><td>Crayons</td><td>${cQty} boxes</td><td>$${cPrice.toFixed(2)} per box</td><td><b>[a]</b> <i>(1 mark)</i></td></tr>
              <tr><td>(b)</td><td>Stickers</td><td><b>[qty]</b> <i>(2 marks)</i></td><td>${sCents}&cent; each</td><td><b>[amt]</b> <i>(1 mark)</i></td></tr>
              <tr><td></td><td><b>Total</b></td><td style="background:#e5e7eb;"></td><td style="background:#e5e7eb;"></td><td><b>$${total.toFixed(2)}</b></td></tr>
              <tr><td>(c)</td><td>VAT</td><td style="background:#e5e7eb;"></td><td>${vatPct}%</td><td><b>[c]</b> <i>(1 mark)</i></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: cAmt, b_qty: sQty, b_amt: sAmt, c: vat },
          solutionHtml: `<b>Answer: (a) $${cAmt.toFixed(2)}, (b) Qty = ${sQty}, Amt = $${sAmt.toFixed(2)}, (c) VAT = $${vat.toFixed(2)}</b> — (a) ${cQty}&times;$${cPrice.toFixed(2)} = $${cAmt.toFixed(2)}; (b) Stickers = $${total.toFixed(2)}&minus;$${cAmt.toFixed(2)} = $${sAmt.toFixed(2)}, Qty = ${Math.round(sAmt * 100)}&cent;&divide;${sCents}&cent; = ${sQty}; (c) ${vatPct}% of $${total.toFixed(2)} = <b>$${vat.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'open_rubric',
      syllabusObj: [108, 122, 125],
      variants: [
        [3, 2, 4, 1], [4, 2, 4, 1], [2, 2, 4, 1], [3, 1, 4, 1],
        [4, 1, 4, 1], [2, 1, 4, 1], [3, 2, 3, 1], [4, 2, 3, 1],
        [5, 2, 3, 1], [3, 1, 3, 1], [4, 1, 3, 1], [5, 1, 3, 1],
        [2, 2, 3, 1], [3, 2, 4, 2], [4, 1, 4, 2], [2, 2, 4, 2],
        [1, 2, 4, 1], [1, 1, 4, 1], [1, 2, 4, 2], [4, 2, 4, 2], [1, 1, 4, 2], [2, 1, 4, 2],
        [3, 1, 4, 2], [1, 2, 4, 3], [2, 2, 4, 3], [3, 2, 4, 3], [4, 2, 4, 3], [1, 1, 4, 3],
        [2, 1, 4, 3], [3, 1, 4, 3], [4, 1, 4, 3], [1, 2, 4, 0], [2, 2, 4, 0], [3, 2, 4, 0],
        [4, 2, 4, 0], [1, 1, 4, 0], [2, 1, 4, 0], [3, 1, 4, 0], [4, 1, 4, 0], [1, 2, 4, 4],
        [2, 2, 4, 4], [3, 2, 4, 4], [4, 2, 4, 4], [1, 1, 4, 4], [2, 1, 4, 4], [3, 1, 4, 4],
        [4, 1, 4, 4], [1, 2, 3, 1], [1, 1, 3, 1], [2, 1, 3, 1], [1, 2, 3, 2], [2, 2, 3, 2],
        [3, 2, 3, 2], [4, 2, 3, 2], [5, 2, 3, 2], [1, 1, 3, 2], [2, 1, 3, 2], [3, 1, 3, 2],
        [4, 1, 3, 2], [5, 1, 3, 2], [1, 2, 3, 0],
      ],
      render([dx, dy, baseW, apexOff]) {
        // Coordinates relative to origin O at grid column 1, row 4 (y goes up)
        const cell = 28, ox = 16, oy = 14;
        const cols = 9, rows = 7;
        const toSvg = (x, y) => [ox + (1 + x) * cell, oy + (4 - y) * cell];
        const poly = (pts) => pts.map(([x, y]) => toSvg(x, y).join(',')).join(' ');
        // P sits 1 unit above OX: (0,1), (apexOff,2), (baseW,1)
        const P = [[0, 1], [apexOff, 2], [baseW, 1]];
        const Q = P.map(([x, y]) => [x + dx, y + dy]);
        const R = P.map(([x, y]) => [x, -y]); // Reflection in OX
        // S is 180-deg rotation of R about (baseW, -1)
        const S = R.map(([x, y]) => [2 * baseW - x, -2 - y]);
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.9"/>`;
        const [oxX, oxY] = toSvg(0, 0);
        const [endX, endY] = toSvg(8, 0);
        const ctr = (pts) => {
          const sx = pts.reduce((a, p) => a + toSvg(p[0], p[1])[0], 0) / 3;
          const sy = pts.reduce((a, p) => a + toSvg(p[0], p[1])[1], 0) / 3;
          return [sx, sy];
        };
        const [pCx, pCy] = ctr(P), [qCx, qCy] = ctr(Q), [rCx, rCy] = ctr(R), [sCx, sCy] = ctr(S);
        return {
          promptHtml: `<p class="q-text">The shaded triangle at <b>P</b> is moved to various positions, <b>Q</b>, <b>R</b> and <b>S</b>.<br>Describe <b>CLEARLY</b> the movements in <b>EACH</b> of the following (use lines 1, 2, 3 below):<br>(a) <b>P to Q</b> <i>(2 marks)</i> &nbsp;&nbsp;|&nbsp;&nbsp; (b) <b>R to S</b> <i>(1 mark)</i> &nbsp;&nbsp;|&nbsp;&nbsp; (c) <b>P to S</b> <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * cell + 14} ${oy * 2 + rows * cell}" width="290" height="225" aria-label="Transformations grid">
            <defs>
              <pattern id="hatch-q45" width="5" height="5" patternTransform="rotate(35 0 0)" patternUnits="userSpaceOnUse">
                <rect width="5" height="5" fill="#e5e7eb"/>
                <line x1="0" y1="0" x2="0" y2="5" stroke="#333" stroke-width="1"/>
              </pattern>
            </defs>
            ${grid}
            <line x1="${oxX}" y1="${oy}" x2="${oxX}" y2="${oy + rows * cell}" stroke="#111" stroke-width="2"/>
            <line x1="${oxX}" y1="${oxY}" x2="${endX}" y2="${endY}" stroke="#111" stroke-width="2"/>
            <polyline points="${endX - 7},${endY - 5} ${endX},${endY} ${endX - 7},${endY + 5}" fill="none" stroke="#111" stroke-width="2"/>
            <text x="${oxX - 10}" y="${oxY + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700">O</text>
            <text x="${endX + 4}" y="${endY + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700">X</text>
            <polygon points="${poly(P)}" fill="url(#hatch-q45)" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(Q)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(R)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(S)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="${pCx.toFixed(1)}" y="${(pCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">P</text>
            <text x="${qCx.toFixed(1)}" y="${(qCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Q</text>
            <text x="${rCx.toFixed(1)}" y="${(rCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">R</text>
            <text x="${sCx.toFixed(1)}" y="${(sCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">S</text>
          </svg>`,
          answer: null,
          solutionHtml: `<b>Model Answer (5 marks):</b><br>
            (a) <b>P to Q:</b> A <b>slide (translation)</b> of <b>${dx} unit${dx === 1 ? '' : 's'} to the right</b> and <b>${dy} unit${dy === 1 ? '' : 's'} up</b>.<br>
            (b) <b>R to S:</b> A <b>half-turn (180&deg; rotation)</b> about the shared right corner of R.<br>
            (c) <b>P to S:</b> First <b>flip (reflect) P</b> across the line <b>OX</b> to position R, then make a <b>half-turn (180&deg; rotation)</b> to position S (or equivalently: flip horizontally across the vertical line at ${baseW} units right of O, then slide 2 units down).`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Winner' },
        { key: 'b', label: '(b) Tied position' },
        { key: 'c', label: '(c) Slowest runner' },
        { key: 'd', label: '(d) Race duration', unit: 'seconds' },
        { key: 'e', label: '(e) Difference (slowest − 1st)', unit: 'seconds' },
      ],
      syllabusObj: [180, 182],
      variants: [
        [['Al',11],['Ben',12],['Che',14],['Don',12],['Eze',10],['Fred',13]],
        [['Al',12],['Ben',10],['Che',11],['Don',13],['Eze',11],['Fred',14]],
        [['Al',13],['Ben',11],['Che',12],['Don',9],['Eze',12],['Fred',14]],
        [['Al',10],['Ben',13],['Che',11],['Don',13],['Eze',12],['Fred',15]],
        [['Al',14],['Ben',12],['Che',10],['Don',11],['Eze',13],['Fred',12]],
        [['Al',11],['Ben',14],['Che',13],['Don',11],['Eze',12],['Fred',10]],
        [['Al',12],['Ben',13],['Che',15],['Don',11],['Eze',13],['Fred',10]],
        [['Al',15],['Ben',12],['Che',11],['Don',10],['Eze',12],['Fred',14]],
        [['Al',13],['Ben',10],['Che',12],['Don',14],['Eze',11],['Fred',12]],
        [['Al',11],['Ben',12],['Che',10],['Don',13],['Eze',15],['Fred',13]],
        [['Al',10],['Ben',12],['Che',14],['Don',12],['Eze',13],['Fred',11]],
        [['Al',14],['Ben',11],['Che',13],['Don',11],['Eze',15],['Fred',10]],
        [['Al',12],['Ben',15],['Che',11],['Don',13],['Eze',10],['Fred',13]],
        [['Al',13],['Ben',11],['Che',9],['Don',12],['Eze',14],['Fred',11]],
        [['Al',11],['Ben',13],['Che',12],['Don',14],['Eze',12],['Fred',9]],
        [['Al',12],['Ben',14],['Che',11],['Don',10],['Eze',13],['Fred',13]],
        [['Al', 10], ['Ben', 9], ['Che', 14], ['Don', 10], ['Eze', 13], ['Fred', 11]],
        [['Ali', 14], ['Carl', 11], ['Dev', 10], ['Ian', 15], ['Kyle', 12], ['Mark', 11]],
        [['Amir', 11], ['Dan', 15], ['Eli', 12], ['Jay', 9], ['Leo', 11], ['Max', 13]],
        [['Brad', 16], ['Cole', 13], ['Eric', 12], ['Greg', 14], ['Joel', 10], ['Luke', 12]],
        [['Adam', 11], ['Drew', 10], ['Finn', 12], ['Gabe', 10], ['Jude', 14], ['Noah', 8]],
        [['Al', 9], ['Ben', 14], ['Che', 10], ['Don', 12], ['Eze', 10], ['Fred', 15]],
        [['Ali', 12], ['Carl', 11], ['Dev', 16], ['Ian', 12], ['Kyle', 14], ['Mark', 13]],
        [['Amir', 13], ['Dan', 9], ['Eli', 8], ['Jay', 14], ['Leo', 11], ['Max', 9]],
        [['Brad', 11], ['Cole', 16], ['Eric', 13], ['Greg', 9], ['Joel', 11], ['Luke', 14]],
        [['Adam', 16], ['Drew', 13], ['Finn', 11], ['Gabe', 15], ['Jude', 10], ['Noah', 11]],
        [['Al', 12], ['Ben', 10], ['Che', 13], ['Don', 10], ['Eze', 15], ['Fred', 8]],
        [['Ali', 9], ['Carl', 14], ['Dev', 12], ['Ian', 13], ['Kyle', 12], ['Mark', 15]],
        [['Amir', 11], ['Dan', 10], ['Eli', 16], ['Jay', 11], ['Leo', 13], ['Max', 12]],
        [['Brad', 12], ['Cole', 9], ['Eric', 8], ['Greg', 13], ['Joel', 10], ['Luke', 9]],
        [['Adam', 12], ['Drew', 16], ['Finn', 14], ['Gabe', 11], ['Jude', 12], ['Noah', 15]],
        [['Al', 14], ['Ben', 11], ['Che', 10], ['Don', 13], ['Eze', 9], ['Fred', 11]],
        [['Ali', 12], ['Carl', 10], ['Dev', 13], ['Ian', 12], ['Kyle', 15], ['Mark', 9]],
        [['Amir', 10], ['Dan', 14], ['Eli', 13], ['Jay', 13], ['Leo', 11], ['Max', 16]],
        [['Brad', 11], ['Cole', 8], ['Eric', 14], ['Greg', 10], ['Joel', 12], ['Luke', 11]],
        [['Adam', 13], ['Drew', 11], ['Finn', 8], ['Gabe', 15], ['Jude', 11], ['Noah', 9]],
        [['Al', 11], ['Ben', 15], ['Che', 12], ['Don', 9], ['Eze', 12], ['Fred', 14]],
        [['Ali', 16], ['Carl', 12], ['Dev', 11], ['Ian', 14], ['Kyle', 10], ['Mark', 12]],
        [['Amir', 12], ['Dan', 10], ['Eli', 14], ['Jay', 12], ['Leo', 16], ['Max', 9]],
        [['Brad', 8], ['Cole', 12], ['Eric', 10], ['Greg', 10], ['Joel', 9], ['Luke', 14]],
        [['Adam', 13], ['Drew', 10], ['Finn', 15], ['Gabe', 12], ['Jude', 14], ['Noah', 13]],
        [['Al', 14], ['Ben', 13], ['Che', 9], ['Don', 16], ['Eze', 13], ['Fred', 11]],
        [['Ali', 10], ['Carl', 15], ['Dev', 12], ['Ian', 8], ['Kyle', 12], ['Mark', 13]],
        [['Amir', 16], ['Dan', 12], ['Eli', 11], ['Jay', 15], ['Leo', 10], ['Max', 12]],
        [['Brad', 11], ['Cole', 9], ['Eric', 12], ['Greg', 11], ['Joel', 13], ['Luke', 8]],
        [['Adam', 11], ['Drew', 15], ['Finn', 13], ['Gabe', 13], ['Jude', 12], ['Noah', 16]],
        [['Al', 11], ['Ben', 9], ['Che', 14], ['Don', 10], ['Eze', 12], ['Fred', 12]],
        [['Ali', 13], ['Carl', 11], ['Dev', 9], ['Ian', 15], ['Kyle', 13], ['Mark', 10]],
        [['Amir', 11], ['Dan', 16], ['Eli', 14], ['Jay', 10], ['Leo', 12], ['Max', 14]],
        [['Brad', 14], ['Cole', 12], ['Eric', 9], ['Greg', 12], ['Joel', 8], ['Luke', 10]],
        [['Adam', 13], ['Drew', 10], ['Finn', 13], ['Gabe', 11], ['Jude', 15], ['Noah', 8]],
        [['Al', 9], ['Ben', 13], ['Che', 12], ['Don', 13], ['Eze', 10], ['Fred', 16]],
        [['Ali', 12], ['Carl', 9], ['Dev', 15], ['Ian', 11], ['Kyle', 14], ['Mark', 14]],
        [['Amir', 12], ['Dan', 11], ['Eli', 8], ['Jay', 14], ['Leo', 12], ['Max', 9]],
        [['Brad', 11], ['Cole', 15], ['Eric', 14], ['Greg', 10], ['Joel', 13], ['Luke', 14]],
        [['Adam', 16], ['Drew', 13], ['Finn', 10], ['Gabe', 13], ['Jude', 8], ['Noah', 12]],
        [['Al', 14], ['Ben', 11], ['Che', 14], ['Don', 13], ['Eze', 16], ['Fred', 9]],
        [['Ali', 8], ['Carl', 11], ['Dev', 10], ['Ian', 11], ['Kyle', 9], ['Mark', 13]],
        [['Amir', 13], ['Dan', 10], ['Eli', 16], ['Jay', 12], ['Leo', 14], ['Max', 14]],
        [['Brad', 14], ['Cole', 11], ['Eric', 9], ['Greg', 15], ['Joel', 14], ['Luke', 10]],
        [['Adam', 11], ['Drew', 15], ['Finn', 13], ['Gabe', 8], ['Jude', 12], ['Noah', 13]],
      ],
      render(runners, S) {
        const sorted = [...runners].sort((a, b) => a[1] - b[1]);
        const winner = sorted[0][0], fastTime = sorted[0][1];
        const slowest = sorted[sorted.length - 1][0], slowTime = sorted[sorted.length - 1][1];
        // Find tied rank (1-indexed)
        let tieRank = 0, tieTime = 0, tieNames = [];
        for (let i = 0; i < sorted.length - 1; i++) {
          if (sorted[i][1] === sorted[i + 1][1]) {
            tieRank = i + 1;
            tieTime = sorted[i][1];
            tieNames = [sorted[i][0], sorted[i + 1][0]];
            break;
          }
        }
        const ordMap = {
          1: ['1st', 'first', '1', '1st place', 'first place'],
          2: ['2nd', 'second', '2', '2nd place', 'second place'],
          3: ['3rd', 'third', '3', '3rd place', 'third place'],
          4: ['4th', 'fourth', '4', '4th place', 'fourth place'],
          5: ['5th', 'fifth', '5', '5th place', 'fifth place'],
        };
        const yMax = slowTime <= 14 ? 14 : 16;
        const diff = slowTime - fastTime;
        return {
          promptHtml: `<p class="q-text">Six boys ran the 100 m race. The time (in seconds) taken by each boy is shown in the graph below.</p>
            <p class="q-text">(a) Who won the race? <i>(1 mark)</i><br>
            (b) For which position were two boys tied? <i>(1 mark)</i><br>
            (c) Who was the <b>SLOWEST</b> runner? <i>(1 mark)</i><br>
            (d) How long did the race last? <i>(1 mark)</i><br>
            (e) How much longer than the first-place runner did the <b>slowest</b> boy take to run the race? <i>(1 mark)</i></p>`,
          diagramHtml: S.barChart('Time taken to run 100 m', 'Boys', 'Time (seconds)', runners, yMax, 2),
          answer: { a: winner, b: ordMap[tieRank], c: slowest, d: slowTime, e: diff },
          solutionHtml: `<b>Answer: (a) ${winner}, (b) ${ordMap[tieRank][0]}, (c) ${slowest}, (d) ${slowTime} s, (e) ${diff} s</b> — Fastest (lowest time): ${winner} (${fastTime} s); Tied at ${tieTime} s (${tieNames.join(' &amp; ')}) for <b>${ordMap[tieRank][0]}</b> place; Slowest: ${slowest} (${slowTime} s), so the race lasted ${slowTime} s; Difference = ${slowTime} &minus; ${fastTime} = <b>${diff} seconds</b>.`,
        };
      },
    },
  ],
};
