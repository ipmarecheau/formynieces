/**
 * ============================================================================
 * T&T SEA 2008 Mathematics (04234011/T&T SEA 2008) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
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
              ['314.69', '3', 'hundreds', ['hundreds', 'hundred', '100']],
        ['159.42', '5', 'tens', ['tens', 'ten', '10']],
        ['874.32', '4', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['612.57', '5', 'tenths', ['tenths', 'tenth', '1/10']],
        ['458.37', '7', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['284.59', '2', 'hundreds', ['hundreds', 'hundred', '100']],
        ['910.57', '1', 'tens', ['tens', 'ten', '10']],
        ['746.32', '6', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['582.46', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['319.57', '7', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['156.49', '1', 'hundreds', ['hundreds', 'hundred', '100']],
        ['871.42', '7', 'tens', ['tens', 'ten', '10']],
        ['618.43', '8', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['453.67', '6', 'tenths', ['tenths', 'tenth', '1/10']],
        ['280.54', '4', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['916.48', '9', 'hundreds', ['hundreds', 'hundred', '100']],
        ['742.51', '4', 'tens', ['tens', 'ten', '10']],
        ['589.32', '9', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['316.57', '5', 'tenths', ['tenths', 'tenth', '1/10']],
        ['152.68', '8', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['876.39', '8', 'hundreds', ['hundreds', 'hundred', '100']],
        ['614.52', '1', 'tens', ['tens', 'ten', '10']],
        ['450.61', '0', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['286.45', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['913.57', '7', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['749.38', '7', 'hundreds', ['hundreds', 'hundred', '100']],
        ['584.31', '8', 'tens', ['tens', 'ten', '10']],
        ['312.65', '2', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['158.46', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['873.46', '6', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['610.58', '6', 'hundreds', ['hundreds', 'hundred', '100']],
        ['457.31', '5', 'tens', ['tens', 'ten', '10']],
        ['283.54', '3', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['918.45', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['745.38', '8', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['581.49', '5', 'hundreds', ['hundreds', 'hundred', '100']],
        ['318.52', '1', 'tens', ['tens', 'ten', '10']],
        ['154.63', '4', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['870.43', '4', 'tenths', ['tenths', 'tenth', '1/10']],
        ['617.48', '8', 'hundredths', ['hundredths', 'hundredth', '1/100']],
        ['452.69', '4', 'hundreds', ['hundreds', 'hundred', '100']],
        ['289.41', '8', 'tens', ['tens', 'ten', '10']],
        ['915.43', '5', 'ones', ['ones', 'one', 'units', 'unit', '1']],
        ['741.56', '5', 'tenths', ['tenths', 'tenth', '1/10']],
        ['587.36', '6', 'hundredths', ['hundredths', 'hundredth', '1/100']],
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
              [[2, 10000], [3, 1000], [5, 10], [4, 1]], [[7, 10000], [3, 1000], [5, 100], [2, 1]],
        [[3, 10000], [3, 1000], [5, 100], [9, 10]], [[8, 10000], [3, 100], [5, 10], [7, 1]],
        [[4, 10000], [6, 1000], [5, 10], [5, 1]], [[9, 10000], [6, 1000], [5, 100], [3, 1]],
        [[5, 10000], [6, 1000], [5, 100], [1, 10]], [[1, 10000], [6, 100], [1, 10], [8, 1]],
        [[6, 10000], [9, 1000], [1, 10], [6, 1]], [[2, 10000], [9, 1000], [1, 100], [4, 1]],
        [[7, 10000], [9, 1000], [1, 100], [2, 10]], [[3, 10000], [9, 100], [1, 10], [9, 1]],
        [[8, 10000], [3, 1000], [1, 10], [7, 1]], [[4, 10000], [3, 1000], [1, 100], [5, 1]],
        [[9, 10000], [3, 1000], [6, 100], [3, 10]], [[5, 10000], [3, 100], [6, 10], [1, 1]],
        [[1, 10000], [6, 1000], [6, 10], [8, 1]], [[2, 10000], [6, 1000], [6, 100], [4, 10]],
        [[7, 10000], [6, 100], [6, 10], [2, 1]], [[3, 10000], [9, 1000], [6, 10], [9, 1]],
        [[8, 10000], [9, 1000], [2, 100], [7, 1]], [[4, 10000], [9, 1000], [2, 100], [5, 10]],
        [[9, 10000], [9, 100], [2, 10], [3, 1]], [[5, 10000], [3, 1000], [2, 10], [1, 1]],
        [[1, 10000], [3, 1000], [2, 100], [8, 1]], [[6, 10000], [3, 1000], [2, 100], [6, 10]],
        [[2, 10000], [3, 100], [2, 10], [4, 1]], [[7, 10000], [6, 1000], [7, 10], [2, 1]],
        [[3, 10000], [6, 1000], [7, 100], [9, 1]], [[8, 10000], [6, 1000], [7, 100], [7, 10]],
        [[4, 10000], [6, 100], [7, 10], [5, 1]], [[9, 10000], [9, 1000], [7, 10], [3, 1]],
        [[5, 10000], [9, 1000], [7, 100], [1, 1]], [[1, 10000], [9, 1000], [7, 100], [8, 10]],
        [[6, 10000], [9, 100], [3, 10], [6, 1]], [[2, 10000], [3, 1000], [3, 10], [4, 1]],
        [[7, 10000], [3, 1000], [3, 100], [2, 1]], [[8, 10000], [3, 100], [3, 10], [7, 1]],
        [[4, 10000], [6, 1000], [3, 10], [5, 1]], [[9, 10000], [6, 1000], [3, 100], [3, 1]],
        [[5, 10000], [6, 1000], [8, 100], [1, 10]], [[1, 10000], [6, 100], [8, 10], [8, 1]],
        [[6, 10000], [9, 1000], [8, 10], [6, 1]], [[2, 10000], [9, 1000], [8, 100], [4, 1]],
        [[7, 10000], [9, 1000], [8, 100], [2, 10]],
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
              [1, 1, 3], [4, 3, 8], [7, 5, 11], [2, 4, 5], [5, 7, 9], [8, 5, 12],
        [3, 5, 7], [6, 2, 11], [1, 1, 5], [4, 2, 9], [7, 9, 11], [2, 2, 7],
        [5, 7, 10], [9, 2, 3], [3, 5, 8], [6, 6, 11], [1, 1, 6], [4, 8, 9],
        [7, 7, 12], [2, 6, 7], [5, 3, 11], [9, 2, 5], [6, 10, 11], [1, 3, 7],
        [4, 9, 10], [8, 1, 4], [2, 7, 8], [5, 7, 11], [9, 5, 6], [3, 1, 10],
        [6, 11, 12], [1, 1, 8], [4, 4, 11], [8, 3, 5], [2, 5, 9], [5, 1, 12],
        [9, 4, 7], [3, 1, 11], [7, 3, 4], [1, 1, 9], [4, 8, 11], [8, 1, 7],
        [2, 3, 10], [6, 1, 3], [9, 3, 8],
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
              [2], [4], [5], [6], [8], [12],
        [14], [18], [22], [25], [26], [32],
        [34], [38], [42], [46], [48], [52],
        [54], [55], [58], [62], [66], [74],
        [76], [78], [82], [86], [88], [92],
        [94], [95], [96], [98], [125, 1000], [375, 1000],
        [625, 1000], [875, 1000], [25, 1000], [75, 1000], [175, 1000], [225, 1000],
        [275, 1000], [325, 1000], [425, 1000],
      ],
      render([hundredths, den = 100]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(hundredths, den);
        const rn = hundredths / g, rd = den / g;
        const decStr = (hundredths / den).toFixed(den === 1000 ? 3 : 2);
        return {
          promptHtml: `<p class="q-text">Convert ${decStr} to a fraction in its LOWEST terms.</p>`,
          diagramHtml: '',
          answer: [`${rn}/${rd}`, `${rn} / ${rd}`],
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — ${decStr} = ${hundredths}/${den}. Dividing top and bottom by ${g} gives <b>${rn}/${rd}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90],
      variants: [
        [20, 12], [25, 15], [50, 18], [40, 14], [20, 9], [25, 19], [50, 31], [40, 26],
        [80, 20], [60, 15], [25, 11], [20, 17], [50, 43], [40, 30], [75, 15], [80, 60],
              [20, 2], [150, 87], [300, 120], [50, 6], [200, 58], [400, 44],
        [75, 9], [200, 182], [400, 292], [150, 18], [300, 51], [25, 23],
        [200, 12], [300, 237], [50, 45], [200, 136], [400, 200], [80, 76],
        [250, 185], [20, 18], [150, 135], [300, 168], [50, 22], [200, 90],
        [400, 108], [75, 57], [250, 70], [400, 356], [150, 66], [300, 99],
        [40, 32], [200, 44], [300, 285], [60, 42], [200, 168], [400, 264],
        [120, 96], [300, 30], [25, 16], [160, 112], [300, 216], [50, 38],
        [200, 122], [400, 172], [80, 48],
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
              [[0, 1, 2, 3]], [[0, 1, 2, 3, 4, 5]], [[0, 1, 2, 3, 4, 5, 6]], [[1]],
        [[0, 2]], [[0, 1, 3]], [[0, 1, 2, 4]], [[0, 1, 2, 3, 5]],
        [[0, 1, 2, 3, 4, 6]], [[0, 1, 2, 3, 4, 5, 7]], [[2]], [[1, 2]],
        [[0, 2, 3]], [[0, 1, 3, 4]], [[0, 1, 2, 4, 5]], [[0, 1, 2, 3, 5, 6]],
        [[0, 1, 2, 3, 4, 6, 7]], [[3]], [[0, 3]], [[1, 2, 3]],
        [[0, 2, 3, 4]], [[0, 1, 3, 4, 5]], [[0, 1, 2, 4, 5, 6]], [[4]],
        [[1, 3]], [[0, 1, 4]], [[1, 2, 3, 4]], [[0, 2, 3, 4, 5]],
        [[0, 1, 3, 4, 5, 6]], [[0, 1, 2, 4, 5, 6, 7]], [[5]], [[2, 3]],
        [[0, 2, 4]], [[0, 1, 2, 5]], [[1, 2, 3, 4, 5]], [[0, 2, 3, 4, 5, 6]],
        [[0, 1, 3, 4, 5, 6, 7]], [[6]], [[1, 2, 4]], [[0, 1, 3, 5]],
        [[0, 1, 2, 3, 6]], [[7]], [[1, 4]], [[0, 3, 4]],
        [[0, 2, 3, 5]],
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
              [18, 6], [37, 7], [56, 8], [75, 9], [94, 10], [113, 11],
        [132, 12], [151, 13], [170, 14], [189, 15], [28, 6], [29, 7],
        [54, 8], [70, 9], [32, 10], [93, 11], [66, 12], [35, 13],
        [180, 14], [170, 15], [21, 7], [52, 8], [65, 9], [54, 10],
        [73, 11], [128, 12], [72, 13], [190, 14], [151, 15], [13, 7],
        [50, 8], [60, 9], [76, 10], [53, 11], [62, 12], [109, 13],
        [20, 14], [132, 15], [38, 7], [48, 8], [55, 9], [14, 10],
        [33, 11], [124, 12], [146, 13],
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
              [120, 10, 'Adam', 'he'], [280, 15, 'Priya', 'she'],
        [480, 20, 'Dion', 'he'], [160, 25, 'Melissa', 'she'],
        [500, 75, 'Sasha', 'she'], [180, 80, 'Shawn', 'he'],
        [350, 80, 'Natalie', 'she'], [800, 10, 'Chad', 'he'],
        [240, 55, 'Kayla', 'she'], [400, 60, 'Trevor', 'he'],
        [120, 65, 'Danielle', 'she'], [280, 70, 'Ravi', 'he'],
        [480, 75, 'Maya', 'she'], [160, 80, 'Marlon', 'he'],
        [320, 45, 'Gabrielle', 'she'], [600, 50, 'Sean', 'he'],
        [200, 55, 'Ashley', 'she'], [360, 60, 'Nathan', 'he'],
        [800, 65, 'Jade', 'she'], [250, 50, 'Kyle', 'he'],
        [450, 60, 'Crystal', 'she'], [150, 70, 'Jason', 'he'],
        [300, 45, 'Dianne', 'she'], [500, 50, 'Marcus', 'he'],
        [180, 55, 'Talia', 'she'], [350, 30, 'Jordan', 'he'],
        [750, 40, 'Anika', 'she'], [240, 30, 'Ethan', 'he'],
        [400, 35, 'Victoria', 'she'], [120, 40, 'Caleb', 'he'],
        [280, 45, 'Shania', 'she'], [480, 50, 'Jaden', 'he'],
        [160, 55, 'Nicole', 'she'], [320, 20, 'Daniel', 'he'],
        [600, 25, 'Sonia', 'she'], [200, 30, 'Adam', 'he'],
        [360, 35, 'Priya', 'she'], [800, 40, 'Dion', 'he'],
        [240, 85, 'Melissa', 'she'], [450, 10, 'Brian', 'he'],
        [150, 20, 'Hannah', 'she'], [300, 20, 'Shawn', 'he'],
        [500, 25, 'Natalie', 'she'], [180, 30, 'Noah', 'he'],
        [320, 75, 'Kayla', 'she'],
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
              [5, 5, 'am', 'Ethan'], [6, 5, 'am', 'Hannah'], [7, 5, 'am', 'Ian'], [8, 5, 'am', 'Jade'],
        [10, 5, 'am', 'Kayla'], [11, 5, 'am', 'Jason'], [5, 10, 'am', 'Leah'], [6, 10, 'am', 'Joel'],
        [7, 10, 'am', 'Maya'], [8, 10, 'am', 'Jordan'], [9, 10, 'am', 'Melissa'], [10, 10, 'am', 'Jules'],
        [5, 15, 'am', 'Kevin'], [9, 15, 'am', 'Lucas'], [10, 15, 'am', 'Paige'], [11, 15, 'am', 'Marcus'],
        [5, 20, 'am', 'Priya'], [6, 20, 'am', 'Marlon'], [7, 20, 'am', 'Renee'], [8, 20, 'am', 'Matthew'],
        [10, 20, 'am', 'Nathan'], [5, 25, 'am', 'Noah'], [6, 25, 'am', 'Sierra'], [7, 25, 'am', 'Paul'],
        [8, 25, 'am', 'Sonia'], [9, 25, 'am', 'Ravi'], [11, 25, 'am', 'Ryan'], [5, 30, 'am', 'Tiffany'],
        [6, 30, 'am', 'Sean'], [7, 30, 'am', 'Victoria'], [10, 30, 'am', 'Tariq'], [11, 30, 'am', 'Kendra'],
        [5, 35, 'am', 'Trevor'], [6, 35, 'am', 'Dianne'], [8, 35, 'am', 'Aaliyah'], [9, 35, 'am', 'Andre'],
        [10, 35, 'am', 'Anika'], [11, 35, 'am', 'Brian'], [5, 40, 'am', 'Ashley'], [7, 40, 'am', 'Camille'],
        [8, 40, 'am', 'Chad'], [9, 40, 'am', 'Crystal'], [10, 40, 'am', 'Daniel'], [11, 40, 'am', 'Danielle'],
        [5, 45, 'am', 'David'],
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
              [2.5], [3], [11], [12], [2.5, 1], [3, 1],
        [3.5, 1], [4, 1], [4.5, 1], [5, 1], [5.5, 1], [6, 1],
        [6.5, 1], [7, 1], [7.5, 1], [8, 1], [8.5, 1], [9, 1],
        [9.5, 1], [10, 1], [10.5, 1], [11, 1], [2.5, 2], [3, 2],
        [3.5, 2], [4, 2], [4.5, 2], [5, 2], [5.5, 2], [6, 2],
        [6.5, 2], [7, 2], [7.5, 2], [8, 2], [8.5, 2], [9, 2],
        [9.5, 2], [10, 2], [2.5, 3], [3, 3], [3.5, 3], [4, 3],
        [4.5, 3], [5, 3], [5.5, 3],
      ],
      render([len, startCm = 0]) {
        const ox = 22, pxPerCm = 32;
        const endCm = Number((startCm + len).toFixed(1));
        const startX = ox + startCm * pxPerCm;
        const endX = ox + endCm * pxPerCm;
        const midX = (startX + endX) / 2;
        let ticks = '', labels = '';
        for (let half = 0; half <= 24; half++) {
          const x = ox + half * (pxPerCm / 2);
          const isCm = half % 2 === 0;
          ticks += `<line x1="${x.toFixed(1)}" y1="74" x2="${x.toFixed(1)}" y2="${isCm ? 84 : 80}" stroke="#111" stroke-width="${isCm ? 1.3 : 0.9}"/>`;
          if (isCm) labels += `<text x="${x.toFixed(1)}" y="97" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${half / 2}</text>`;
        }
        const solText = startCm === 0
          ? `The leaf starts at 0 cm and its right tip aligns directly with <b>${len} cm</b>.`
          : `The leaf starts at ${startCm} cm and its right tip aligns with ${endCm} cm, so its length is ${endCm} &minus; ${startCm} = <b>${len} cm</b>.`;
        return {
          promptHtml: `<p class="q-text">The length of the leaf is EXACTLY ____ cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 436 126" width="415" height="120" aria-label="Leaf measured on centimetre ruler">
            <defs><marker id="lf-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <path d="M${startX.toFixed(1)} 40 Q${midX.toFixed(1)} 4 ${endX.toFixed(1)} 40 Q${midX.toFixed(1)} 74 ${startX.toFixed(1)} 40 Z" fill="#f9fafb" stroke="#111" stroke-width="1.5"/>
            <line x1="${startX.toFixed(1)}" y1="40" x2="${endX.toFixed(1)}" y2="40" stroke="#111" stroke-width="1.2"/>
            <line x1="${(startX + (endX - startX) * 0.25).toFixed(1)}" y1="40" x2="${(startX + (endX - startX) * 0.42).toFixed(1)}" y2="23" stroke="#111" stroke-width="1"/>
            <line x1="${(startX + (endX - startX) * 0.48).toFixed(1)}" y1="40" x2="${(startX + (endX - startX) * 0.66).toFixed(1)}" y2="22" stroke="#111" stroke-width="1"/>
            <line x1="${(startX + (endX - startX) * 0.72).toFixed(1)}" y1="40" x2="${(startX + (endX - startX) * 0.85).toFixed(1)}" y2="28" stroke="#111" stroke-width="1"/>
            <line x1="${(startX + (endX - startX) * 0.25).toFixed(1)}" y1="40" x2="${(startX + (endX - startX) * 0.42).toFixed(1)}" y2="57" stroke="#111" stroke-width="1"/>
            <line x1="${(startX + (endX - startX) * 0.48).toFixed(1)}" y1="40" x2="${(startX + (endX - startX) * 0.66).toFixed(1)}" y2="58" stroke="#111" stroke-width="1"/>
            <line x1="${startX.toFixed(1)}" y1="14" x2="${startX.toFixed(1)}" y2="${startCm > 0 ? 71 : 73}" stroke="#111" stroke-width="1.2"${startCm > 0 ? ' marker-end="url(#lf-a)"' : ''}/>
            <line x1="${endX.toFixed(1)}" y1="14" x2="${endX.toFixed(1)}" y2="71" stroke="#111" stroke-width="1.3" marker-end="url(#lf-a)"/>
            <rect x="16" y="74" width="406" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${ticks}${labels}
            <text x="218" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">centimetre (cm) ruler</text>
          </svg>`,
          answer: len,
          solutionHtml: `<b>Answer: ${len} cm</b> — ${solText}`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [160, 162],
      variants: [
        [720, 40], [600, 30], [840, 60], [960, 40], [540, 30], [750, 50], [900, 45], [640, 40],
        [480, 30], [800, 50], [1080, 60], [450, 25], [880, 40], [700, 35], [560, 40], [1200, 50],
              [300, 15], [520, 40], [1275, 75], [620, 20], [765, 45], [1680, 80],
        [1050, 50], [800, 100], [735, 35], [1500, 60], [480, 15], [1000, 40],
        [2175, 75], [550, 25], [1305, 45], [900, 90], [840, 30], [480, 60],
        [2000, 100], [320, 40], [900, 75], [520, 20], [540, 45], [1280, 80],
        [330, 30], [1980, 90], [560, 35], [1200, 60], [405, 15], [800, 40],
        [1800, 75], [425, 25], [1080, 45], [2240, 80], [690, 30], [1400, 50],
        [1500, 100], [980, 35], [1920, 60], [420, 20], [1280, 40], [880, 80],
        [725, 25], [550, 50], [1530, 90],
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
              [8], [12], [16], [84], [88], [92],
        [96], [100], [104], [108], [112], [116],
        [120], [124], [128], [132], [136], [140],
        [144], [148], [152], [156], [160], [164],
        [168], [172], [176], [180], [184], [188],
        [192], [196], [200], [204], [208], [212],
        [216], [220], [224], [228], [232], [236],
        [240], [244], [248],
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
              [2, 100], [7, 100], [12, 800], [3, 200], [15, 250], [9, 500],
        [16, 800], [6, 100], [11, 250], [18, 750], [6, 750], [12, 750],
        [15, 200], [16, 500], [5, 500], [11, 200], [18, 600], [6, 600],
        [12, 600], [3, 125], [8, 200], [14, 500], [4, 125], [16, 400],
        [10, 500], [18, 500], [12, 500], [3, 100], [8, 125], [14, 400],
        [4, 100], [9, 250], [16, 250], [18, 450], [6, 400], [12, 400],
        [2, 500], [8, 100], [14, 250], [3, 750], [9, 200], [16, 200],
        [5, 125], [10, 250], [18, 400],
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
              [200, 20, 'Adam', 'table'], [800, 96, 'Anika', 'desk'],
        [1800, 450, 'Caleb', 'sofa'], [300, 36, 'Hannah', 'clock'],
        [900, 405, 'Jaden', 'microwave'], [2400, 288, 'Leah', 'speaker'],
        [400, 180, 'Lucas', 'fan'], [1200, 360, 'Priya', 'cabinet'],
        [2500, 1125, 'Matthew', 'bed'], [600, 180, 'Tiffany', 'television'],
        [1600, 240, 'Shawn', 'cooler'], [200, 60, 'Ashley', 'lamp'],
        [1800, 900, 'Danielle', 'stool'], [300, 105, 'Jason', 'printer'],
        [1000, 200, 'Maya', 'mattress'], [2400, 840, 'Jules', 'kettle'],
        [500, 100, 'Renee', 'dresser'], [1500, 150, 'Nathan', 'bench'],
        [3000, 600, 'Sierra', 'wardrobe'], [750, 75, 'Tariq', 'rug'],
        [1600, 640, 'Dianne', 'iron'], [250, 25, 'Daniel', 'bed'],
        [900, 108, 'Emily', 'bookcase'], [400, 48, 'Melissa', 'shelf'],
        [1000, 450, 'Kevin', 'table'], [2500, 300, 'Nicole', 'desk'],
        [500, 225, 'Noah', 'grill'], [3000, 1350, 'Ryan', 'microwave'],
        [750, 375, 'Aaliyah', 'chair'], [1800, 270, 'Brian', 'fan'],
        [250, 125, 'Gabrielle', 'wardrobe'], [900, 315, 'Ian', 'blender'],
        [2000, 1000, 'Kayla', 'television'], [400, 140, 'Kyle', 'bicycle'],
        [2500, 875, 'Marlon', 'radio'], [1600, 160, 'Sean', 'printer'],
        [200, 40, 'Anika', 'desk'], [800, 200, 'Caleb', 'sofa'],
        [1800, 720, 'Crystal', 'dresser'], [300, 75, 'Jaden', 'microwave'],
        [1000, 120, 'Leah', 'speaker'], [2400, 600, 'Jordan', 'rug'],
        [500, 60, 'Priya', 'cabinet'], [1200, 540, 'Matthew', 'bed'],
        [3000, 360, 'Shania', 'bookcase'],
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
              [2, 3, 3, 4, 'apples'], [5, 13, 8, 22, 'plums'], [7, 21, 8, 25, 'apples'], [3, 6, 7, 15, 'bananas'],
        [6, 14, 5, 11, 'oranges'], [8, 16, 4, 9, 'bananas'], [4, 10, 7, 18, 'mangoes'], [7, 18, 2, 5, 'guavas'],
        [8, 18, 7, 17, 'mangoes'], [5, 11, 6, 12, 'peaches'], [7, 12, 6, 11, 'pears'], [3, 8, 2, 6, 'apples'],
        [6, 16, 3, 7, 'plums'], [8, 12, 3, 5, 'apples'], [4, 5, 5, 6, 'bananas'], [6, 18, 8, 25, 'oranges'],
        [8, 13, 6, 10, 'bananas'], [5, 10, 3, 7, 'mangoes'], [7, 19, 4, 10, 'guavas'], [2, 3, 5, 8, 'pears'],
        [5, 11, 9, 21, 'peaches'], [7, 16, 9, 21, 'pears'], [3, 7, 8, 20, 'apples'], [6, 9, 7, 12, 'plums'],
        [8, 24, 4, 11, 'apples'], [4, 11, 8, 23, 'bananas'], [7, 12, 3, 6, 'oranges'], [8, 11, 9, 11, 'bananas'],
        [5, 9, 7, 13, 'mangoes'], [7, 20, 6, 16, 'guavas'], [3, 4, 5, 7, 'pears'], [6, 12, 4, 7, 'peaches'],
        [8, 19, 3, 6, 'pears'], [4, 12, 5, 14, 'apples'], [6, 14, 9, 20, 'plums'], [8, 20, 6, 14, 'apples'],
        [5, 7, 4, 7, 'bananas'], [7, 13, 5, 9, 'oranges'], [2, 3, 7, 12, 'guavas'], [6, 12, 2, 5, 'mangoes'],
        [8, 13, 2, 4, 'guavas'], [4, 6, 2, 4, 'pears'], [6, 17, 7, 19, 'peaches'], [8, 16, 5, 9, 'pears'],
        [4, 12, 9, 26, 'apples'],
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
              ['pent_pyramid', 'std'], ['hex_pyramid', 'std'],
        ['rect_pyramid', 'std'], ['hemisphere', 'std'],
        ['oct_prism', 'std'], ['cube', 'std', 'faces'],
        ['cuboid', 'wide', 'faces'], ['tri_prism', 'horiz', 'faces'],
        ['sq_pyramid', 'std', 'faces'], ['tri_pyramid', 'std', 'faces'],
        ['pent_prism', 'std', 'faces'], ['hex_prism', 'std', 'faces'],
        ['pent_pyramid', 'std', 'faces'], ['hex_pyramid', 'std', 'faces'],
        ['oct_prism', 'std', 'faces'], ['cube', 'large', 'edges'],
        ['cuboid', 'tall', 'edges'], ['tri_prism', 'tall', 'edges'],
        ['sq_pyramid', 'tall', 'edges'], ['tri_pyramid', 'std', 'edges'],
        ['pent_prism', 'std', 'edges'], ['hex_prism', 'std', 'edges'],
        ['pent_pyramid', 'std', 'edges'], ['hex_pyramid', 'std', 'edges'],
        ['oct_prism', 'std', 'edges'], ['cube', 'std', 'vertices'],
        ['cuboid', 'wide', 'vertices'], ['tri_prism', 'horiz', 'vertices'],
        ['sq_pyramid', 'std', 'vertices'], ['tri_pyramid', 'std', 'vertices'],
        ['pent_prism', 'std', 'vertices'], ['hex_prism', 'std', 'vertices'],
        ['pent_pyramid', 'std', 'vertices'], ['hex_pyramid', 'std', 'vertices'],
        ['oct_prism', 'std', 'vertices'], ['cylinder', 'tall', 'flat_faces'],
        ['cone', 'up', 'flat_faces'], ['sphere', 'std', 'flat_faces'],
        ['hemisphere', 'std', 'flat_faces'], ['cylinder', 'wide', 'base_shape'],
        ['cone', 'down', 'base_shape'], ['sq_pyramid', 'std', 'base_shape'],
        ['tri_prism', 'tall', 'base_shape'], ['pent_pyramid', 'std', 'base_shape'],
        ['hex_prism', 'std', 'base_shape'],
      ],
      render([kind, style, ask = 'name']) {
        const meta = {
          cylinder:     { name: 'Cylinder', acc: ['cylinder'], flat: 2, base: ['Circle', ['circle', 'circular']] },
          cube:         { name: 'Cube', acc: ['cube'], F: 6, E: 12, V: 8, base: ['Square', ['square']] },
          cuboid:       { name: 'Cuboid', acc: ['cuboid', 'rectangular prism'], F: 6, E: 12, V: 8, base: ['Rectangle', ['rectangle', 'rectangular']] },
          cone:         { name: 'Cone', acc: ['cone'], flat: 1, base: ['Circle', ['circle', 'circular']] },
          sphere:       { name: 'Sphere', acc: ['sphere'], flat: 0 },
          hemisphere:   { name: 'Hemisphere', acc: ['hemisphere'], flat: 1, base: ['Circle', ['circle', 'circular']] },
          tri_prism:    { name: 'Triangular prism', acc: ['triangular prism'], F: 5, E: 9, V: 6, base: ['Triangle', ['triangle', 'triangular']] },
          sq_pyramid:   { name: 'Square-based pyramid', acc: ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid'], F: 5, E: 8, V: 5, base: ['Square', ['square']] },
          tri_pyramid:  { name: 'Triangular-based pyramid', acc: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], F: 4, E: 6, V: 4, base: ['Triangle', ['triangle', 'triangular']] },
          rect_pyramid: { name: 'Rectangular-based pyramid', acc: ['rectangular-based pyramid', 'rectangular based pyramid', 'rectangular pyramid'], F: 5, E: 8, V: 5, base: ['Rectangle', ['rectangle', 'rectangular']] },
          pent_prism:   { name: 'Pentagonal prism', acc: ['pentagonal prism'], F: 7, E: 15, V: 10, base: ['Pentagon', ['pentagon', 'pentagonal']] },
          hex_prism:    { name: 'Hexagonal prism', acc: ['hexagonal prism'], F: 8, E: 18, V: 12, base: ['Hexagon', ['hexagon', 'hexagonal']] },
          pent_pyramid: { name: 'Pentagonal-based pyramid', acc: ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid'], F: 6, E: 10, V: 6, base: ['Pentagon', ['pentagon', 'pentagonal']] },
          hex_pyramid:  { name: 'Hexagonal-based pyramid', acc: ['hexagonal-based pyramid', 'hexagonal based pyramid', 'hexagonal pyramid'], F: 7, E: 12, V: 7, base: ['Hexagon', ['hexagon', 'hexagonal']] },
          oct_prism:    { name: 'Octagonal prism', acc: ['octagonal prism'], F: 10, E: 24, V: 16, base: ['Octagon', ['octagon', 'octagonal']] },
        };
        const numWords = { 0: 'zero', 1: 'one', 2: 'two', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve', 15: 'fifteen', 16: 'sixteen', 18: 'eighteen', 24: 'twenty-four' };
        const info = meta[kind] || meta.hex_prism;
        const name = info.name;
        let svg = '';
        if (kind === 'cylinder') {
          const w = style === 'wide' ? 92 : 60, h = style === 'wide' ? 56 : 92;
          const x = 90 - w / 2, y = 18;
          svg = `<ellipse cx="90" cy="${y + 8}" rx="${w / 2}" ry="8" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="${x}" y1="${y + 8}" x2="${x}" y2="${y + h}" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + w}" y1="${y + 8}" x2="${x + w}" y2="${y + h}" stroke="#111" stroke-width="1.5"/>
            <path d="M${x} ${y + h} A${w / 2} 8 0 0 0 ${x + w} ${y + h}" fill="none" stroke="#111" stroke-width="1.5"/>
            <path d="M${x} ${y + h} A${w / 2} 8 0 0 1 ${x + w} ${y + h}" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cube') {
          const s = style === 'large' ? 68 : 54, d = style === 'large' ? 24 : 20, x = 52, y = 42;
          svg = `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + d}" y1="${y - d}" x2="${x + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x}" y1="${y + s}" x2="${x + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x + d}" y1="${y + s - d}" x2="${x + s + d}" y2="${y + s - d}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cuboid') {
          const w = style === 'tall' ? 48 : 94, h = style === 'tall' ? 84 : 46, d = 22;
          const x = 90 - w / 2 - 8, y = style === 'tall' ? 32 : 52;
          svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x},${y} ${x + d},${y - 16} ${x + w + d},${y - 16} ${x + w},${y}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x + w},${y} ${x + w + d},${y - 16} ${x + w + d},${y + h - 16} ${x + w},${y + h}" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <line x1="${x + d}" y1="${y - 16}" x2="${x + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x}" y1="${y + h}" x2="${x + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="${x + d}" y1="${y + h - 16}" x2="${x + w + d}" y2="${y + h - 16}" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'cone') {
          svg = style === 'down'
            ? `<ellipse cx="90" cy="26" rx="40" ry="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
               <line x1="50" y1="26" x2="90" y2="112" stroke="#111" stroke-width="1.5"/>
               <line x1="130" y1="26" x2="90" y2="112" stroke="#111" stroke-width="1.5"/>`
            : `<line x1="90" y1="16" x2="48" y2="102" stroke="#111" stroke-width="1.5"/>
               <line x1="90" y1="16" x2="132" y2="102" stroke="#111" stroke-width="1.5"/>
               <path d="M48 102 A42 10 0 0 0 132 102" fill="none" stroke="#111" stroke-width="1.5"/>
               <path d="M48 102 A42 10 0 0 1 132 102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'sphere') {
          svg = `<circle cx="90" cy="64" r="46" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M44 64 A46 14 0 0 0 136 64" fill="none" stroke="#111" stroke-width="1.2"/>
            <path d="M44 64 A46 14 0 0 1 136 64" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'hemisphere') {
          svg = `<path d="M38 82 A52 52 0 0 1 142 82" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M38 82 A52 13 0 0 0 142 82" fill="none" stroke="#111" stroke-width="1.5"/>
            <path d="M38 82 A52 13 0 0 1 142 82" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'tri_prism') {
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
          const topY = style === 'tall' ? 12 : 28;
          svg = `<line x1="90" y1="${topY}" x2="40" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="112" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="142" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="40" y1="104" x2="112" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="112" y1="104" x2="142" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="${topY}" x2="70" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="40" y1="104" x2="70" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="70" y1="82" x2="142" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'rect_pyramid') {
          svg = `<line x1="90" y1="18" x2="26" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="18" x2="124" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="18" x2="154" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="26" y1="104" x2="124" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="124" y1="104" x2="154" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="18" x2="56" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="26" y1="104" x2="56" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="56" y1="82" x2="154" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'tri_pyramid') {
          svg = `<line x1="90" y1="16" x2="42" y2="98" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="16" x2="106" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="16" x2="140" y2="84" stroke="#111" stroke-width="1.5"/>
            <line x1="42" y1="98" x2="106" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="106" y1="110" x2="140" y2="84" stroke="#111" stroke-width="1.5"/>
            <line x1="42" y1="98" x2="140" y2="84" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'pent_pyramid') {
          svg = `<line x1="90" y1="14" x2="46" y2="94" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="66" y2="112" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="114" y2="112" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="134" y2="94" stroke="#111" stroke-width="1.5"/>
            <polyline points="46,94 66,112 114,112 134,94" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="90" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <polyline points="46,94 90,80 134,94" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'hex_pyramid') {
          svg = `<line x1="90" y1="14" x2="42" y2="96" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="66" y2="112" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="114" y2="112" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="138" y2="96" stroke="#111" stroke-width="1.5"/>
            <polyline points="42,96 66,112 114,112 138,96" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="66" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="90" y1="14" x2="114" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <polyline points="42,96 66,80 114,80 138,96" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'pent_prism') {
          svg = `<polygon points="90,14 128,26 116,42 64,42 52,26" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="52" y1="26" x2="52" y2="94" stroke="#111" stroke-width="1.5"/>
            <line x1="64" y1="42" x2="64" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="116" y1="42" x2="116" y2="110" stroke="#111" stroke-width="1.5"/>
            <line x1="128" y1="26" x2="128" y2="94" stroke="#111" stroke-width="1.5"/>
            <polyline points="52,94 64,110 116,110 128,94" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="90" y1="14" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="52" y1="94" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="128" y1="94" x2="90" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else if (kind === 'oct_prism') {
          svg = `<polygon points="76,14 104,14 128,24 128,36 104,46 76,46 52,36 52,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="52" y1="24" x2="52" y2="86" stroke="#111" stroke-width="1.5"/>
            <line x1="52" y1="36" x2="52" y2="98" stroke="#111" stroke-width="1.5"/>
            <line x1="76" y1="46" x2="76" y2="108" stroke="#111" stroke-width="1.5"/>
            <line x1="104" y1="46" x2="104" y2="108" stroke="#111" stroke-width="1.5"/>
            <line x1="128" y1="36" x2="128" y2="98" stroke="#111" stroke-width="1.5"/>
            <line x1="128" y1="24" x2="128" y2="86" stroke="#111" stroke-width="1.5"/>
            <polyline points="52,86 52,98 76,108 104,108 128,98 128,86" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="76" y1="14" x2="76" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="104" y1="14" x2="104" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <polyline points="52,86 76,76 104,76 128,86" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
        } else {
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
        const diag = `<svg viewBox="0 0 180 128" width="168" height="120" aria-label="3D solid drawing">${svg}</svg>`;
        if (ask === 'faces') {
          const val = info.F;
          return {
            promptHtml: `<p class="q-text">How many FACES does the solid represented in the drawing have?</p>`,
            diagramHtml: diag,
            answer: [String(val), numWords[val]],
            solutionHtml: `<b>Answer: ${val}</b> — A ${name.toLowerCase()} has <b>${val}</b> faces.`,
          };
        }
        if (ask === 'edges') {
          const val = info.E;
          return {
            promptHtml: `<p class="q-text">How many EDGES does the solid represented in the drawing have?</p>`,
            diagramHtml: diag,
            answer: [String(val), numWords[val]],
            solutionHtml: `<b>Answer: ${val}</b> — A ${name.toLowerCase()} has <b>${val}</b> edges.`,
          };
        }
        if (ask === 'vertices') {
          const val = info.V;
          return {
            promptHtml: `<p class="q-text">How many VERTICES does the solid represented in the drawing have?</p>`,
            diagramHtml: diag,
            answer: [String(val), numWords[val]],
            solutionHtml: `<b>Answer: ${val}</b> — A ${name.toLowerCase()} has <b>${val}</b> vertices.`,
          };
        }
        if (ask === 'flat_faces') {
          const val = info.flat;
          return {
            promptHtml: `<p class="q-text">How many FLAT faces does the solid represented in the drawing have?</p>`,
            diagramHtml: diag,
            answer: [String(val), numWords[val]],
            solutionHtml: `<b>Answer: ${val}</b> — A ${name.toLowerCase()} has <b>${val}</b> flat face${val === 1 ? '' : 's'}.`,
          };
        }
        if (ask === 'base_shape') {
          const [bLabel, bAcc] = info.base;
          return {
            promptHtml: `<p class="q-text">What is the shape of the BASE of the solid represented in the drawing?</p>`,
            diagramHtml: diag,
            answer: bAcc,
            solutionHtml: `<b>Answer: ${bLabel}</b> — The base of a ${name.toLowerCase()} is a <b>${bLabel.toLowerCase()}</b>.`,
          };
        }
        return {
          promptHtml: `<p class="q-text">Write the name of the solid represented in the drawing.</p>`,
          diagramHtml: diag,
          answer: info.acc,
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
              [18], [103], [20], [106], [22], [108],
        [24], [111], [27], [113], [29], [115],
        [32], [117], [34], [120], [37], [122],
        [39], [124], [42], [127], [44], [129],
        [46], [131], [49], [133], [51], [136],
        [53], [138], [56], [141], [58], [143],
        [60], [145], [62], [147], [64], [149],
        [67], [152], [69],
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
              [0, 2, 'a half turn', false, 'Ethan', 'He', 'he'],
        [1, 2, 'a half turn', true, 'Hannah', 'She', 'she'],
        [2, 2, 'a half turn', true, 'Ian', 'He', 'he'],
        [2, 2, 'a half turn', false, 'Jade', 'She', 'she'],
        [3, 2, 'a half turn', false, 'Jaden', 'He', 'he'],
        [0, 3, 'a three-quarter turn', false, 'Kayla', 'She', 'she'],
        [1, 3, 'a three-quarter turn', true, 'Jason', 'He', 'he'],
        [3, 3, 'a three-quarter turn', false, 'Leah', 'She', 'she'],
        [0, 1, 'a 90° turn', false, 'Joel', 'He', 'he', '4pt'],
        [1, 1, 'a 90° turn', true, 'Maya', 'She', 'she', '4pt'],
        [2, 1, 'a 90° turn', false, 'Jordan', 'He', 'he', '4pt'],
        [3, 1, 'a 90° turn', true, 'Melissa', 'She', 'she', '4pt'],
        [0, 2, 'a 180° turn', true, 'Jules', 'He', 'he', '4pt'],
        [1, 2, 'a 180° turn', false, 'Nadia', 'She', 'she', '4pt'],
        [2, 2, 'a 180° turn', true, 'Kevin', 'He', 'he', '4pt'],
        [3, 2, 'a 180° turn', false, 'Natalie', 'She', 'she', '4pt'],
        [0, 3, 'a 270° turn', false, 'Kyle', 'He', 'he', '4pt'],
        [1, 3, 'a 270° turn', true, 'Nicole', 'She', 'she', '4pt'],
        [2, 3, 'a 270° turn', false, 'Lucas', 'He', 'he', '4pt'],
        [3, 3, 'a 270° turn', true, 'Paige', 'She', 'she', '4pt'],
        [0, 1, 'an eighth turn (45°)', false, 'Marcus', 'He', 'he', '8pt'],
        [0, 2, 'a quarter turn (90°)', true, 'Priya', 'She', 'she', '8pt'],
        [0, 3, 'a three-eighths turn (135°)', false, 'Marlon', 'He', 'he', '8pt'],
        [0, 4, 'a half turn (180°)', true, 'Renee', 'She', 'she', '8pt'],
        [0, 5, 'a five-eighths turn (225°)', false, 'Matthew', 'He', 'he', '8pt'],
        [0, 6, 'a three-quarter turn (270°)', true, 'Sasha', 'She', 'she', '8pt'],
        [0, 7, 'a seven-eighths turn (315°)', false, 'Nathan', 'He', 'he', '8pt'],
        [1, 1, 'an eighth turn (45°)', true, 'Shania', 'She', 'she', '8pt'],
        [1, 2, 'a quarter turn (90°)', false, 'Noah', 'He', 'he', '8pt'],
        [1, 3, 'a three-eighths turn (135°)', true, 'Sierra', 'She', 'she', '8pt'],
        [1, 4, 'a half turn (180°)', false, 'Paul', 'He', 'he', '8pt'],
        [1, 5, 'a five-eighths turn (225°)', true, 'Sonia', 'She', 'she', '8pt'],
        [1, 6, 'a three-quarter turn (270°)', false, 'Ravi', 'He', 'he', '8pt'],
        [1, 7, 'a seven-eighths turn (315°)', true, 'Talia', 'She', 'she', '8pt'],
        [2, 1, 'an eighth turn (45°)', false, 'Ryan', 'He', 'he', '8pt'],
        [2, 2, 'a quarter turn (90°)', true, 'Tiffany', 'She', 'she', '8pt'],
        [2, 3, 'a three-eighths turn (135°)', false, 'Sean', 'He', 'he', '8pt'],
        [2, 4, 'a half turn (180°)', true, 'Victoria', 'She', 'she', '8pt'],
        [2, 5, 'a five-eighths turn (225°)', false, 'Shawn', 'He', 'he', '8pt'],
        [2, 6, 'a three-quarter turn (270°)', true, 'Zoe', 'She', 'she', '8pt'],
        [2, 7, 'a seven-eighths turn (315°)', false, 'Tariq', 'He', 'he', '8pt'],
        [3, 1, 'an eighth turn (45°)', true, 'Kendra', 'She', 'she', '8pt'],
        [3, 2, 'a quarter turn (90°)', false, 'Trevor', 'He', 'he', '8pt'],
        [3, 3, 'a three-eighths turn (135°)', true, 'Dianne', 'She', 'she', '8pt'],
        [3, 4, 'a half turn (180°)', false, 'Adam', 'He', 'he', '8pt'],
      ],
      render([startIdx, qTurns, turnPhrase, cw, name, Pron, pron, mode = '4pt'], S) {
        if (mode === '8pt') {
          const dirs8 = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
          const acc8 = [
            ['North', 'N'],
            ['North-East', 'Northeast', 'North East', 'NE'],
            ['East', 'E'],
            ['South-East', 'Southeast', 'South East', 'SE'],
            ['South', 'S'],
            ['South-West', 'Southwest', 'South West', 'SW'],
            ['West', 'W'],
            ['North-West', 'Northwest', 'North West', 'NW'],
          ];
          const endIdx = ((startIdx + (cw ? qTurns : -qTurns)) % 8 + 8) % 8;
          const ans = dirs8[endIdx];
          const svg8 = `<svg viewBox="0 0 164 164" width="144" height="144" aria-label="8-point compass rose">
            <circle cx="82" cy="82" r="46" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <line x1="82" y1="26" x2="82" y2="138" stroke="#111" stroke-width="1.5"/>
            <line x1="26" y1="82" x2="138" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="42" y1="42" x2="122" y2="122" stroke="#111" stroke-width="1.1" stroke-dasharray="3,2"/>
            <line x1="122" y1="42" x2="42" y2="122" stroke="#111" stroke-width="1.1" stroke-dasharray="3,2"/>
            <text x="82" y="19" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">N</text>
            <text x="148" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">E</text>
            <text x="82" y="154" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">S</text>
            <text x="16" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">W</text>
            <text x="132" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">NE</text>
            <text x="132" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">SE</text>
            <text x="32" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">SW</text>
            <text x="32" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">NW</text>
          </svg>`;
          return {
            promptHtml: `<p class="q-text">${name} is facing ${dirs8[startIdx]}. ${Pron} made ${turnPhrase} in ${cw ? 'a clockwise' : 'an anti-clockwise'} direction. What direction is ${pron} now facing?</p>`,
            diagramHtml: svg8,
            answer: acc8[endIdx],
            solutionHtml: `<b>Answer: ${ans}</b> — Starting at ${dirs8[startIdx]} and turning ${qTurns * 45}&deg; ${cw ? 'clockwise' : 'anti-clockwise'} leads to <b>${ans}</b>.`,
          };
        }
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
              [12, 19, 17, 1, 0], [17, 7, 9, 0, 2], [8, 21, 12, 1, 2], [18, 16, 15, 0, 1],
        [20, 15, 8, 0, 2], [6, 22, 19, 2, 0], [16, 17, 22, 2, 1], [21, 5, 14, 0, 1],
        [7, 12, 6, 1, 0], [13, 9, 4, 0, 1], [9, 11, 18, 2, 0], [14, 18, 10, 1, 2],
        [19, 6, 21, 2, 1], [10, 20, 5, 1, 0], [6, 22, 19, 1, 2], [11, 10, 11, 2, 1],
        [7, 12, 6, 0, 2], [12, 19, 17, 2, 0], [22, 14, 20, 2, 1], [18, 16, 15, 0, 2],
        [4, 4, 7, 2, 0], [19, 6, 21, 0, 1], [5, 13, 13, 1, 0], [10, 20, 5, 0, 2],
        [15, 8, 16, 2, 0], [20, 15, 8, 1, 2], [11, 10, 11, 0, 1], [16, 17, 22, 1, 0],
        [21, 5, 14, 0, 2], [12, 19, 17, 1, 2], [17, 7, 9, 2, 1], [22, 14, 20, 0, 1],
        [8, 21, 12, 1, 0], [13, 9, 4, 0, 2], [9, 11, 18, 2, 1], [7, 12, 6, 1, 2],
        [17, 7, 9, 0, 1], [18, 16, 15, 1, 2], [4, 4, 7, 2, 1], [14, 18, 10, 1, 0],
        [5, 13, 13, 2, 0], [10, 20, 5, 1, 2], [15, 8, 16, 2, 1], [20, 15, 8, 0, 1],
        [6, 22, 19, 1, 0],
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
              [[10, 15, 10, 5, 5], 1.4, 'TALLER'], [[25, 15, 10, 15, 10], 1.5, 'TALLER'],
        [[15, 15, 10, 25, 15], 1.6, 'TALLER'], [[5, 15, 10, 15, 20], 1.4, 'SHORTER'],
        [[20, 15, 10, 25, 5], 1.5, 'SHORTER'], [[10, 25, 10, 10, 10], 1.6, 'SHORTER'],
        [[25, 25, 10, 25, 15], 1.4, 'TALLER'], [[15, 25, 25, 10, 20], 1.5, 'TALLER'],
        [[5, 25, 25, 20, 5], 1.6, 'TALLER'], [[20, 25, 25, 10, 10], 1.4, 'SHORTER'],
        [[10, 10, 25, 20, 15], 1.5, 'SHORTER'], [[25, 10, 25, 5, 20], 1.6, 'SHORTER'],
        [[15, 10, 25, 20, 5], 1.4, 'TALLER'], [[5, 10, 25, 5, 10], 1.5, 'TALLER'],
        [[20, 10, 15, 15, 15], 1.6, 'TALLER'], [[10, 20, 15, 5, 20], 1.4, 'SHORTER'],
        [[25, 20, 15, 15, 5], 1.5, 'SHORTER'], [[15, 20, 15, 25, 10], 1.6, 'SHORTER'],
        [[5, 20, 15, 15, 15], 1.4, 'TALLER'], [[20, 20, 15, 25, 20], 1.5, 'TALLER'],
        [[10, 5, 15, 10, 5], 1.6, 'TALLER'], [[25, 5, 5, 25, 10], 1.4, 'SHORTER'],
        [[15, 5, 5, 10, 15], 1.5, 'SHORTER'], [[5, 5, 5, 20, 20], 1.6, 'SHORTER'],
        [[20, 5, 5, 10, 5], 1.4, 'TALLER'], [[10, 15, 5, 20, 10], 1.5, 'TALLER'],
        [[25, 15, 5, 5, 15], 1.6, 'TALLER'], [[15, 15, 5, 20, 20], 1.4, 'SHORTER'],
        [[5, 15, 20, 5, 5], 1.5, 'SHORTER'], [[20, 15, 20, 15, 10], 1.6, 'SHORTER'],
        [[10, 25, 20, 5, 15], 1.4, 'TALLER'], [[25, 25, 20, 15, 20], 1.5, 'TALLER'],
        [[15, 25, 20, 25, 5], 1.6, 'TALLER'], [[5, 25, 20, 15, 10], 1.4, 'SHORTER'],
        [[20, 25, 20, 25, 15], 1.5, 'SHORTER'], [[10, 10, 10, 10, 20], 1.6, 'SHORTER'],
        [[25, 10, 10, 25, 5], 1.4, 'TALLER'], [[15, 10, 10, 10, 10], 1.5, 'TALLER'],
        [[5, 10, 10, 20, 15], 1.6, 'TALLER'], [[20, 10, 10, 10, 20], 1.4, 'SHORTER'],
        [[10, 20, 10, 20, 5], 1.5, 'SHORTER'], [[25, 20, 10, 5, 10], 1.6, 'SHORTER'],
        [[15, 20, 25, 20, 15], 1.4, 'TALLER'], [[5, 20, 25, 5, 20], 1.5, 'TALLER'],
        [[20, 20, 25, 15, 5], 1.6, 'TALLER'],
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
              [1, 2, 1, 3], [1, 6, 2, 9], [1, 12, 2, 9], [1, 3, 2, 15], [3, 8, 1, 4], [2, 15, 4, 5],
        [1, 4, 11, 16], [4, 9, 1, 6], [3, 16, 1, 4], [3, 5, 1, 15], [3, 10, 8, 15], [1, 2, 7, 16],
        [5, 6, 2, 15], [7, 12, 2, 9], [1, 4, 3, 5], [1, 9, 2, 3], [7, 15, 1, 10], [1, 5, 4, 15],
        [1, 10, 5, 6], [1, 2, 1, 4], [1, 6, 4, 9], [1, 12, 4, 9], [1, 3, 4, 15], [3, 8, 1, 6],
        [2, 15, 1, 6], [3, 4, 1, 5], [4, 9, 1, 12], [3, 16, 3, 4], [3, 5, 2, 15], [7, 10, 1, 4],
        [1, 3, 1, 2], [1, 8, 1, 2], [1, 15, 1, 2], [1, 4, 1, 6], [1, 9, 1, 4], [7, 15, 3, 10],
        [1, 10, 1, 15], [1, 2, 1, 5], [1, 6, 5, 9], [1, 12, 5, 9], [1, 3, 7, 15], [3, 8, 1, 12],
        [2, 15, 5, 6], [3, 4, 1, 6], [4, 9, 5, 12],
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
              [1575, 400, 'Ethan', 'Diego Martin'], [1960, 545, 'Gavin', 'El Dorado'],
        [2345, 690, 'Ian', 'Erin'], [2730, 835, 'Isaac', 'Freeport'],
        [3115, 980, 'Jaden', 'Fyzabad'], [3500, 1125, 'Jared', 'Gasparillo'],
        [3885, 1270, 'Jason', 'Guayaguayare'], [4270, 1415, 'Jerome', 'La Brea'],
        [4655, 360, 'Joel', 'La Romaine'], [5040, 505, 'John', 'Laventille'],
        [5425, 650, 'Jordan', 'Longdenville'], [5810, 795, 'Joshua', 'Marabella'],
        [1695, 940, 'Jules', 'Maraval'], [2080, 1085, 'Justin', 'Mayaro'],
        [2465, 1230, 'Kevin', 'Moruga'], [2850, 1375, 'Kevon', 'Penal'],
        [3235, 1520, 'Kyle', 'Petit Valley'], [3620, 465, 'Liam', 'Point Fortin'],
        [4005, 610, 'Lucas', 'Point Lisas'], [4390, 755, 'Luke', 'Port of Spain'],
        [4775, 900, 'Marcus', 'Princes Town'], [5160, 1045, 'Mark', 'Rio Claro'],
        [5545, 1190, 'Marlon', 'Roxborough'], [5930, 1335, 'Marvin', 'San Fernando'],
        [1815, 1480, 'Matthew', 'San Juan'], [2200, 425, 'Micah', 'Sangre Grande'],
        [2585, 570, 'Nathan', 'Santa Cruz'], [2970, 715, 'Nicholas', 'Santa Flora'],
        [3355, 860, 'Noah', 'Scarborough'], [3740, 1005, 'Owen', 'Siparia'],
        [4125, 1150, 'Paul', 'St. Anns'], [4510, 1295, 'Peter', 'St. Augustine'],
        [4895, 1440, 'Ravi', 'St. James'], [5280, 385, 'Rohan', 'St. Joseph'],
        [5665, 530, 'Ryan', 'Tabaquite'], [1550, 675, 'Samuel', 'Tacarigua'],
        [1935, 820, 'Sean', 'Toco'], [2320, 965, 'Shane', 'Trincity'],
        [2705, 1110, 'Shawn', 'Tunapuna'], [3090, 1255, 'Stefan', 'Valencia'],
        [3475, 1400, 'Tariq', 'Valsayn'], [3860, 345, 'Travis', 'Vistabella'],
        [4245, 490, 'Trevor', 'Waterloo'], [4630, 635, 'Tyler', 'Woodbrook'],
        [5015, 780, 'Adam', 'Arima'],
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
              [2, 8], [5, 30], [8, 72], [6, 72], [10, 80], [4, 64],
        [8, 32], [3, 15], [9, 117], [7, 91], [2, 30], [5, 85],
        [9, 72], [7, 56], [2, 20], [5, 60], [8, 120], [3, 48],
        [6, 108], [2, 10], [8, 80], [6, 78], [10, 90], [4, 68],
        [8, 40], [3, 18], [6, 48], [10, 40], [4, 48], [7, 98],
        [2, 32], [5, 90], [9, 81], [7, 63], [5, 65], [9, 36],
        [3, 51], [7, 28], [2, 12], [8, 88], [3, 36], [6, 84],
        [10, 100], [4, 72], [8, 48],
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
              [12, 1, 2], [15, 3, 5], [32, 3, 8], [20, 1, 4], [60, 1, 6], [36, 4, 9],
        [60, 1, 5], [63, 3, 7], [12, 2, 3], [48, 7, 8], [44, 3, 4], [22, 1, 2],
        [40, 3, 5], [72, 3, 8], [40, 1, 4], [30, 5, 6], [27, 5, 9], [42, 4, 7],
        [24, 1, 6], [36, 2, 9], [30, 1, 5], [21, 3, 7], [21, 1, 3], [15, 4, 5],
        [56, 5, 8], [60, 5, 6], [72, 5, 9], [60, 2, 5], [24, 3, 8], [16, 1, 4],
        [54, 1, 6], [27, 4, 9], [55, 1, 5], [56, 3, 7], [36, 1, 3], [40, 4, 5],
        [40, 7, 8], [40, 3, 4], [35, 2, 7], [20, 1, 2], [35, 3, 5], [64, 3, 8],
        [36, 1, 4], [24, 5, 6], [72, 4, 9],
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
              [0.5, 0.55, 10, 'Ethan'], [0.65, 0.8, 20, 'Hannah'], [0.8, 0.55, 12, 'Ian'], [0.95, 0.8, 24, 'Jade'],
        [1.15, 0.55, 15, 'Jaden'], [0.55, 0.8, 8, 'Kayla'], [0.7, 0.55, 18, 'Jason'], [0.85, 0.8, 11, 'Leah'],
        [1.05, 0.55, 22, 'Joel'], [1.2, 0.8, 14, 'Maya'], [0.6, 0.55, 25, 'Jordan'], [0.75, 0.8, 16, 'Melissa'],
        [0.9, 0.55, 10, 'Jules'], [1.1, 0.8, 20, 'Nadia'], [0.5, 0.55, 12, 'Kevin'], [0.65, 0.8, 24, 'Natalie'],
        [0.8, 0.55, 15, 'Kyle'], [0.95, 0.8, 8, 'Nicole'], [1.15, 0.55, 18, 'Lucas'], [0.55, 0.8, 11, 'Paige'],
        [0.7, 0.55, 22, 'Marcus'], [0.85, 0.8, 14, 'Priya'], [1.05, 0.55, 25, 'Marlon'], [1.2, 0.8, 16, 'Renee'],
        [0.6, 0.55, 10, 'Matthew'], [0.75, 0.8, 20, 'Sasha'], [0.9, 0.55, 12, 'Nathan'], [1.1, 0.8, 24, 'Shania'],
        [0.5, 0.55, 15, 'Noah'], [0.65, 0.8, 8, 'Sierra'], [0.8, 0.55, 18, 'Paul'], [0.95, 0.8, 11, 'Sonia'],
        [1.15, 0.55, 22, 'Ravi'], [0.55, 0.8, 14, 'Talia'], [0.7, 0.55, 25, 'Ryan'], [0.85, 0.8, 16, 'Tiffany'],
        [1.05, 0.55, 10, 'Sean'], [1.2, 0.8, 20, 'Victoria'], [0.6, 0.55, 12, 'Shawn'], [0.75, 0.8, 24, 'Zoe'],
        [0.9, 0.55, 15, 'Tariq'], [1.1, 0.8, 8, 'Kendra'], [0.5, 0.55, 18, 'Trevor'], [0.65, 0.8, 11, 'Dianne'],
        [0.8, 0.55, 22, 'Adam'],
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
              [50, 8], [96, 17], [138, 26], [56, 11], [98, 20], [140, 29],
        [94, 13], [136, 22], [142, 32], [96, 16], [138, 25], [56, 10],
        [98, 19], [140, 28], [94, 12], [100, 22], [142, 31], [96, 15],
        [138, 24], [56, 9], [98, 18], [140, 27], [58, 12], [100, 21],
        [142, 30], [96, 14], [138, 23], [52, 8], [98, 17], [140, 26],
        [58, 11], [142, 29], [96, 13], [102, 23], [144, 32], [98, 16],
        [140, 25], [58, 10], [100, 19], [142, 28], [96, 12], [102, 22],
        [144, 31], [98, 15], [140, 24],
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
              [108, 4, 5, 2, 'Ethan'], [210, 7, 6, 5, 'Luke'], [180, 10, 4, 4, 'Shawn'], [216, 8, 6, 3, 'Micah'],
        [144, 12, 4, 2, 'Adam'], [180, 6, 5, 2, 'Jules'], [189, 9, 6, 5, 'Peter'], [360, 12, 4, 4, 'Caleb'],
        [189, 7, 5, 4, 'Lucas'], [150, 10, 6, 3, 'Shane'], [135, 5, 4, 3, 'Jared'], [192, 8, 5, 2, 'Matthew'],
        [330, 10, 6, 5, 'Tyler'], [162, 6, 4, 5, 'Joshua'], [162, 9, 5, 4, 'Paul'], [324, 12, 6, 3, 'Brandon'],
        [168, 7, 4, 3, 'Liam'], [120, 10, 5, 2, 'Sean'], [120, 5, 6, 2, 'Jaden'], [168, 8, 4, 5, 'Marvin'],
        [300, 10, 5, 4, 'Trevor'], [144, 6, 6, 4, 'Jordan'], [135, 9, 4, 3, 'Owen'], [288, 12, 5, 2, 'Brian'],
        [147, 7, 6, 2, 'Kyle'], [297, 9, 4, 5, 'Samuel'], [105, 5, 5, 5, 'Isaac'], [144, 8, 6, 4, 'Marlon'],
        [270, 10, 4, 3, 'Travis'], [126, 6, 5, 3, 'John'], [108, 9, 6, 2, 'Noah'], [252, 12, 4, 5, 'Aaron'],
        [126, 7, 5, 5, 'Kevon'], [270, 9, 6, 4, 'Ryan'], [132, 4, 4, 4, 'Ian'], [120, 8, 5, 3, 'Mark'],
        [240, 10, 6, 2, 'Tariq'], [108, 6, 4, 2, 'Joel'], [264, 8, 5, 5, 'Nicholas'], [216, 12, 6, 4, 'Andre'],
        [105, 7, 4, 4, 'Kevin'], [243, 9, 5, 3, 'Rohan'], [120, 4, 6, 3, 'Gavin'], [231, 7, 4, 2, 'Marcus'],
        [210, 10, 5, 5, 'Stefan'],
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
              [2, 3, 64], [3, 7, 327], [5, 9, 510], [2, 5, 190], [3, 8, 264], [7, 10, 567],
        [5, 6, 370], [2, 9, 134], [2, 3, 120], [4, 7, 212], [7, 9, 322], [3, 5, 117],
        [5, 8, 160], [7, 10, 763], [5, 6, 510], [2, 9, 190], [2, 3, 176], [4, 7, 324],
        [7, 9, 518], [3, 5, 201], [5, 8, 300], [5, 12, 265], [2, 7, 92], [4, 9, 156],
        [3, 4, 96], [4, 7, 436], [7, 9, 714], [3, 5, 285], [5, 8, 440], [5, 12, 405],
        [2, 7, 148], [4, 9, 268], [3, 4, 180], [5, 7, 265], [3, 10, 138], [4, 5, 156],
        [7, 8, 224], [5, 12, 545], [2, 7, 204], [4, 9, 380], [3, 4, 264], [5, 7, 405],
        [3, 10, 222], [4, 5, 268], [7, 8, 420],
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
              [36, 10], [112, 20], [188, 30], [56, 40], [132, 50], [212, 15],
        [156, 35], [232, 45], [104, 10], [180, 20], [48, 30], [124, 40],
        [200, 50], [72, 15], [148, 25], [224, 35], [92, 45], [172, 10],
        [40, 20], [116, 30], [192, 40], [60, 50], [216, 25], [84, 35],
        [160, 45], [240, 10], [108, 20], [184, 30], [52, 40], [128, 50],
        [208, 15], [76, 25], [152, 35], [228, 45], [100, 10], [176, 20],
        [44, 30], [120, 40], [196, 50], [68, 15], [144, 25], [220, 35],
        [88, 45], [168, 10], [36, 20],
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
              [4, 2, 5, 6], [20, 5, 6, 6], [48, 8, 9, 7], [60, 6, 7, 10], [6, 2, 5, 6], [56, 8, 9, 8],
        [14, 7, 8, 6], [8, 2, 5, 6], [64, 8, 9, 9], [30, 3, 5, 10], [21, 7, 8, 6], [10, 2, 5, 6],
        [72, 8, 9, 10], [8, 4, 5, 6], [28, 7, 8, 6], [80, 8, 9, 10], [12, 4, 5, 6], [35, 7, 8, 6],
        [45, 5, 6, 10], [18, 9, 9, 6], [16, 4, 5, 6], [42, 7, 8, 7], [50, 5, 6, 10], [27, 9, 9, 6],
        [49, 7, 8, 8], [18, 2, 5, 10], [12, 6, 7, 6], [36, 9, 9, 6], [24, 4, 5, 7], [56, 7, 8, 9],
        [20, 2, 5, 10], [18, 6, 7, 6], [45, 9, 9, 6], [63, 7, 8, 10], [6, 3, 5, 6], [24, 6, 7, 6],
        [54, 9, 9, 7], [70, 7, 8, 10], [9, 3, 5, 6], [30, 6, 7, 6], [63, 9, 9, 8], [16, 8, 9, 6],
        [12, 3, 5, 6], [36, 6, 7, 7], [72, 9, 9, 9],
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
              [2, 3, 4, 12, 'Ethan', 'Grace'], [4, 11, 12, 55, 'Owen', 'Sierra'],
        [7, 12, 35, 84, 'Dion', 'Faith'], [2, 9, 4, 36, 'Matthew', 'Riya'],
        [5, 10, 15, 50, 'Colin', 'Crystal'], [8, 12, 24, 60, 'Marlon', 'Rachel'],
        [3, 8, 6, 32, 'Brian', 'Aria'], [9, 12, 18, 48, 'Andre', 'Amina'],
        [7, 8, 28, 48, 'Travis', 'Kendra'], [2, 4, 10, 28, 'Jerome', 'Leah'],
        [5, 6, 10, 24, 'Sean', 'Vanessa'], [7, 14, 28, 84, 'Jared', 'Kayla'],
        [2, 10, 10, 70, 'Peter', 'Sonia'], [5, 12, 10, 48, 'Ethan', 'Grace'],
        [8, 14, 16, 56, 'Owen', 'Sierra'], [3, 9, 15, 63, 'Daryl', 'Danielle'],
        [6, 11, 12, 44, 'Matthew', 'Riya'], [9, 13, 45, 91, 'Colin', 'Crystal'],
        [4, 8, 20, 56, 'Luke', 'Paige'], [7, 10, 21, 50, 'Brian', 'Aria'],
        [2, 6, 8, 36, 'Kevin', 'Naomi'], [5, 7, 25, 49, 'Tyler', 'Dianne'],
        [8, 9, 40, 63, 'Jules', 'Michelle'], [5, 13, 25, 91, 'Jerome', 'Leah'],
        [8, 16, 24, 80, 'Sean', 'Vanessa'], [3, 11, 12, 66, 'Ian', 'Imani'],
        [6, 12, 30, 84, 'Peter', 'Sonia'], [9, 16, 18, 64, 'Ethan', 'Grace'],
        [4, 10, 16, 60, 'Nathan', 'Savannah'], [7, 12, 14, 48, 'Daryl', 'Danielle'],
        [2, 8, 6, 40, 'Mark', 'Priya'], [5, 9, 20, 54, 'Caleb', 'Brianna'],
        [8, 11, 32, 66, 'Luke', 'Paige'], [3, 7, 9, 35, 'Anil', 'Aaliyah'],
        [6, 8, 24, 48, 'Kevin', 'Naomi'], [9, 11, 27, 55, 'Tyler', 'Dianne'],
        [4, 6, 12, 30, 'John', 'Maya'], [6, 14, 24, 84, 'Shawn', 'Zara'],
        [2, 4, 4, 16, 'Jaden', 'Jasmine'], [4, 12, 12, 60, 'Rohan', 'Talia'],
        [7, 13, 35, 91, 'Ian', 'Imani'], [2, 10, 4, 40, 'Noah', 'Shelly'],
        [5, 11, 15, 55, 'Devon', 'Emily'], [8, 13, 24, 65, 'Nathan', 'Savannah'],
        [3, 9, 6, 36, 'Chad', 'Chloe'],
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
              [160, 55, 10, 70], [260, 75, 25, 180], [400, 95, 22, 210], [200, 70, 15, 105],
        [300, 90, 14, 230], [480, 90, 12, 295], [360, 85, 18, 160], [180, 60, 12, 80],
        [280, 80, 10, 195], [450, 60, 25, 240], [220, 75, 16, 115], [320, 95, 15, 245],
        [500, 95, 14, 305], [260, 70, 22, 160], [400, 90, 20, 180], [200, 65, 14, 90],
        [300, 85, 12, 205], [480, 85, 10, 255], [240, 80, 18, 125], [360, 80, 16, 275],
        [180, 55, 10, 140], [280, 75, 25, 170], [420, 95, 22, 190], [220, 70, 15, 100],
        [320, 90, 14, 220], [500, 90, 12, 265], [400, 85, 18, 310], [200, 60, 12, 155],
        [480, 80, 25, 215], [360, 75, 15, 250], [160, 95, 25, 110], [420, 90, 20, 325],
        [220, 65, 14, 170], [320, 85, 12, 195], [500, 85, 10, 225], [260, 60, 18, 115],
        [400, 80, 16, 275], [200, 55, 10, 140], [300, 75, 25, 160], [480, 75, 22, 370],
        [240, 70, 15, 185], [360, 70, 14, 220], [160, 90, 22, 100], [280, 65, 20, 125],
        [420, 85, 18, 290],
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
              [73.5], [77], [80.5], [84], [87.5], [91],
        [94.5], [98], [101.5], [105], [108.5], [112],
        [115.5], [119], [122.5], [1.4], [2.1], [2.8],
        [4.2], [4.9], [5.6], [6.3], [7.7], [8.4],
        [9.1], [9.8], [11.2], [11.9], [12.6], [13.3],
        [14.7], [15.4], [16.1], [16.8], [18.2], [18.9],
        [19.6], [20.3], [21.7], [22.4], [23.1], [23.8],
        [25.2], [25.9], [26.6],
      ],
      render([r]) {
        const d = Number((r * 2).toFixed(1));
        const c = Number(((22 * d) / 7).toFixed(2));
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
              [22, 12, 16, 8, 10], [43, 27, 43, 17, 15], [50, 32, 24, 20, 10], [37, 23, 23, 11, 15],
        [44, 28, 32, 14, 10], [24, 14, 22, 20, 12.5], [31, 19, 31, 23, 15], [38, 24, 40, 8, 10],
        [25, 15, 39, 17, 15], [32, 20, 20, 20, 10], [53, 35, 19, 11, 15], [26, 16, 28, 14, 10],
        [40, 26, 18, 20, 12.5], [47, 31, 27, 23, 15], [54, 12, 36, 8, 10], [34, 22, 26, 14, 12.5],
        [41, 27, 35, 17, 15], [48, 32, 16, 20, 10], [28, 18, 34, 8, 12.5], [35, 23, 43, 11, 15],
        [42, 28, 24, 14, 10], [29, 19, 23, 23, 15], [36, 24, 32, 8, 10], [50, 34, 22, 14, 12.5],
        [23, 15, 31, 17, 15], [30, 20, 40, 20, 10], [44, 30, 30, 8, 12.5], [51, 35, 39, 11, 15],
        [24, 16, 20, 14, 10], [45, 31, 19, 23, 15], [52, 12, 28, 8, 10], [25, 17, 37, 11, 12],
        [39, 27, 27, 17, 15], [46, 32, 36, 20, 10], [33, 23, 35, 11, 15], [40, 28, 16, 14, 10],
        [27, 19, 43, 23, 15], [34, 24, 24, 8, 10], [55, 15, 23, 17, 15], [28, 20, 32, 20, 10],
        [49, 35, 31, 11, 15], [22, 16, 40, 14, 10], [36, 26, 30, 20, 12.5], [43, 31, 39, 23, 15],
        [50, 12, 20, 8, 10],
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
              [4000, 2, 4], [11000, 2, 5], [20000, 2, 6], [6000, 2, 7], [24000, 2, 9], [8000, 2, 10],
        [15000, 2, 12], [30000, 3, 4], [10000, 3, 5], [18000, 3, 6], [5000, 3, 7], [22000, 3, 9],
        [7500, 3, 10], [14000, 3, 12], [25000, 4, 4], [9000, 4, 5], [16000, 4, 6], [4000, 4, 7],
        [11000, 4, 8], [20000, 4, 9], [6000, 4, 10], [12500, 4, 12], [24000, 5, 4], [8000, 5, 5],
        [15000, 5, 6], [30000, 5, 7], [10000, 5, 8], [18000, 5, 9], [5000, 5, 10], [12000, 5, 12],
        [22000, 6, 4], [7500, 6, 5], [14000, 6, 6], [25000, 6, 7], [9000, 6, 8], [16000, 6, 9],
        [4000, 6, 10], [11000, 6, 12], [22000, 2, 4], [7500, 2, 5], [14000, 2, 6], [25000, 2, 7],
        [9000, 2, 8], [16000, 2, 9], [4000, 2, 10],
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
              [[1, 1], [1, 4], [3, 3]], [[4, 4], [2, 7], [7, 7]], [[1, 1], [5, 7], [6, 6]], [[2, 2], [4, 5], [9, 9]],
        [[5, 5], [1, 4], [7, 7]], [[1, 1], [1, 4], [9, 9]], [[2, 2], [1, 5], [6, 6]], [[3, 3], [7, 8], [9, 9]],
        [[1, 1], [2, 8], [5, 5]], [[2, 2], [4, 7], [8, 8]], [[4, 4], [5, 8], [8, 8]], [[1, 1], [1, 6], [8, 8]],
        [[3, 3], [2, 4], [6, 6]], [[5, 5], [4, 7], [8, 8]], [[2, 2], [2, 5], [4, 4]], [[3, 3], [1, 2], [9, 9]],
        [[1, 1], [2, 6], [3, 3]], [[2, 2], [3, 9], [7, 7]], [[4, 4], [3, 9], [7, 7]], [[1, 1], [1, 6], [7, 7]],
        [[2, 2], [5, 8], [9, 9]], [[5, 5], [2, 6], [7, 7]], [[1, 1], [2, 4], [9, 9]], [[3, 3], [5, 7], [7, 7]],
        [[1, 4], [1, 7], [3, 7]], [[4, 4], [1, 8], [6, 6]], [[1, 1], [4, 6], [5, 5]], [[2, 2], [6, 7], [8, 8]],
        [[4, 4], [1, 5], [9, 9]], [[1, 1], [2, 6], [8, 8]], [[5, 5], [6, 9], [8, 8]], [[2, 2], [3, 8], [4, 4]],
        [[3, 3], [1, 9], [9, 9]], [[1, 1], [1, 6], [4, 4]], [[2, 2], [5, 9], [7, 7]], [[4, 4], [5, 9], [7, 7]],
        [[1, 1], [2, 6], [7, 7]], [[2, 2], [8, 9], [9, 9]], [[5, 5], [3, 9], [7, 7]], [[1, 1], [3, 5], [9, 9]],
        [[3, 3], [1, 5], [8, 8]], [[1, 5], [1, 8], [6, 8]], [[2, 2], [3, 8], [6, 6]], [[4, 4], [3, 6], [6, 6]],
        [[2, 2], [1, 4], [9, 9]],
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
              [94], [95], [97], [99],
        [101], [103], [105], [107],
        [109], [111], [113], [115],
        [117], [119], [121], [122],
        [123], [125], [127], [128],
        [129], [131], [132], [133],
        [134], [135], [136], [137],
        [138], [139], [132, 'tri_pyramid'], [134, 'tri_pyramid'],
        [136, 'tri_pyramid'], [138, 'tri_pyramid'], [140, 'tri_pyramid'], [142, 'tri_pyramid'],
        [144, 'tri_pyramid'], [146, 'tri_pyramid'], [148, 'tri_pyramid'], [150, 'tri_pyramid'],
        [152, 'tri_pyramid'], [154, 'tri_pyramid'], [156, 'tri_pyramid'], [158, 'tri_pyramid'],
        [160, 'tri_pyramid'],
      ],
      render([angA, kind = 'sq_pyramid']) {
        if (kind === 'tri_pyramid') {
          const cx = 110, cy = 104, s = 54;
          const hBase = (Math.sqrt(3) / 2) * s;
          const Tx = cx, Ty = cy - (2 / 3) * hBase;
          const Lx = cx - s / 2, Ly = cy + (1 / 3) * hBase;
          const Rx = cx + s / 2, Ry = cy + (1 / 3) * hBase;
          const baseRad = ((300 - angA) / 2) * (Math.PI / 180);
          const flapH = Math.min(60, Math.max(38, Math.round((s / 2) * Math.tan(baseRad) * 0.42)));
          const Btip = [cx, Ly + flapH];
          const midTL = [(Tx + Lx) / 2, (Ty + Ly) / 2];
          const Ltip = [midTL[0] - (Math.sqrt(3) / 2) * flapH, midTL[1] - 0.5 * flapH];
          const midTR = [(Tx + Rx) / 2, (Ty + Ry) / 2];
          const Rtip = [midTR[0] + (Math.sqrt(3) / 2) * flapH, midTR[1] - 0.5 * flapH];
          const pt = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
          return {
            promptHtml: `<p class="q-text">The diagram below shows the net of a solid.</p>`,
            diagramHtml: `<svg viewBox="0 0 220 198" width="210" height="190" aria-label="Net of a triangular-based pyramid">
                <polygon points="${pt([Tx, Ty])} ${pt([Lx, Ly])} ${pt([Rx, Ry])}" fill="#fff" stroke="#111" stroke-width="1.4" stroke-dasharray="4,3"/>
                <polygon points="${pt([Lx, Ly])} ${pt(Btip)} ${pt([Rx, Ry])}" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="${pt([Tx, Ty])} ${pt(Ltip)} ${pt([Lx, Ly])}" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <polygon points="${pt([Tx, Ty])} ${pt(Rtip)} ${pt([Rx, Ry])}" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <path d="M${(Tx - 13).toFixed(1)} ${(Ty - 11).toFixed(1)} A17 17 0 0 1 ${(Tx + 13).toFixed(1)} ${(Ty - 11).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
                <text x="${Tx.toFixed(1)}" y="${(Ty - 21).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A = ${angA}&deg;</text>
                <path d="M${(Rx + 15).toFixed(1)} ${(Ry - 7).toFixed(1)} A17 17 0 0 1 ${(Rx + 4).toFixed(1)} ${(Ry + 16).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
                <text x="${(Rx + 24).toFixed(1)}" y="${(Ry + 14).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
              </svg>
              <p class="q-text">(a) What is the name of the solid? <i>(1 mark)</i></p>
              <p class="q-text">(b) If the angle formed at A is ${angA}&deg;, state the angle formed at B. <i>(1 mark)</i></p>`,
            answer: {
              a: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'],
              b: angA,
            },
            solutionHtml: `<b>(a) Triangular-based pyramid</b> (1 equilateral triangular base and 3 congruent triangular faces).<br><b>(b) ${angA}&deg;</b> — Because all three triangular faces are congruent and meet the equilateral base symmetrically, angle B = angle A = <b>${angA}&deg;</b>.`,
          };
        }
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
              [3, 5], [4, 5], [5, 6], [5, 8], [7, 8], [4, 9],
        [5, 9], [7, 9], [8, 9], [7, 10], [9, 10], [7, 12],
        [11, 12], [1, 15], [2, 15], [4, 15], [7, 15], [8, 15],
        [11, 15], [13, 15], [14, 15], [1, 18], [5, 18], [7, 18],
        [11, 18], [13, 18], [17, 18], [3, 20], [7, 20], [9, 20],
        [11, 20], [13, 20], [17, 20], [5, 24], [7, 24], [11, 24],
        [13, 24], [17, 24], [19, 24], [7, 30], [11, 30], [13, 30],
        [17, 30], [19, 30], [23, 30],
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
              [8, 10], [8, 15], [8, 20], [8, 25], [8, 30], [8, 35],
        [8, 40], [8, 45], [8, 50], [8, 55], [9, 10], [9, 35],
        [9, 40], [9, 45], [9, 50], [9, 55], [10, 55], [11, 10],
        [11, 15], [11, 30], [11, 40], [11, 45], [11, 50], [11, 55],
        [8, 15, 5], [8, 20, 5], [8, 25, 5], [8, 30, 5], [8, 35, 5], [8, 40, 5],
        [8, 45, 5], [8, 15, 10], [8, 20, 10], [8, 25, 10], [8, 30, 10], [8, 35, 10],
        [8, 40, 10], [8, 45, 10], [8, 15, 15], [8, 20, 15], [8, 25, 15], [8, 30, 15],
        [8, 35, 15], [8, 40, 15], [8, 45, 15],
      ],
      render([startH, durMin, startMin = 0], S) {
        const deg = durMin * 6;
        const endTot = startH * 60 + startMin + durMin;
        const endH = Math.floor(endTot / 60);
        const endM = endTot % 60;
        const startStr = `${startH}:${String(startMin).padStart(2, '0')}`;
        const endStr = `${endH}:${String(endM).padStart(2, '0')}`;
        return {
          promptHtml: `<p class="q-text">The clock shows the time when recess ends in a school.</p>`,
          diagramHtml: `${S.analogClock(endH, endM)}
            <p class="q-text" style="margin-top:6px;">Recess began at ${startStr} am.</p>
            <p class="q-text">(a) How many minutes did recess last? <i>(1 mark)</i></p>
            <p class="q-text">(b) Through how many degrees did the long hand move from the start of recess to the end of recess? <i>(2 marks)</i></p>`,
          answer: { a: durMin, b: deg },
          solutionHtml: `<b>(a) ${durMin} minutes</b> — The clock shows ${endStr} am, which is <b>${durMin} minutes</b> after ${startStr} am.<br><b>(b) ${deg}&deg;</b> — The minute hand turns 360&deg; in 60 minutes (6&deg; per minute): ${durMin} &times; 6&deg; = <b>${deg}&deg;</b>.`,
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
              [[1, 0.75, 1.25, 0.9, 1.35], 'Grace'], [[1.35, 1.05, 1.65, 1.15, 1.55], 'Hannah'],
        [[1.7, 1.35, 2.05, 1.4, 2], 'Imani'], [[2.05, 1.65, 2.45, 1.65, 2.2], 'Jade'],
        [[2.4, 1.95, 1.85, 1.9, 2.65], 'Jasmine'], [[1.75, 2.25, 2.25, 2.15, 1.35], 'Kayla'],
        [[2.1, 1.7, 2.65, 2.4, 1.65], 'Kira'], [[2.45, 2, 3.05, 2.65, 1.85], 'Leah'],
        [[2.8, 2.3, 2.45, 2.9, 2.3], 'Lisa'], [[3.15, 2.6, 2.85, 2.25, 2.65], 'Maya'],
        [[2.5, 2.9, 3.25, 2.5, 1.35], 'Meera'], [[2.85, 3.2, 3.65, 2.75, 1.55], 'Melissa'],
        [[3.2, 2.65, 3.05, 3, 1.85], 'Michelle'], [[3.55, 2.95, 3.45, 3.25, 2.3], 'Nadia'],
        [[1.9, 1.25, 1.85, 1.5, 2.5], 'Naomi'], [[1.25, 1.55, 2.25, 1.75, 1.45], 'Natalie'],
        [[1.6, 1.85, 1.65, 2, 1.65], 'Nia'], [[1.95, 1.3, 2.05, 2.25, 1.95], 'Nicole'],
        [[2.3, 1.6, 2.45, 1.6, 2.3], 'Olivia'], [[2.65, 1.9, 2.85, 1.85, 2.5], 'Paige'],
        [[2, 2.2, 2.25, 2.1, 1.45], 'Penny'], [[2.35, 2.5, 2.65, 2.35, 1.65], 'Priya'],
        [[2.7, 2.8, 3.05, 2.6, 1.85], 'Rachel'], [[3.05, 2.25, 3.45, 2.85, 2.15], 'Renee'],
        [[3.4, 2.55, 2.85, 3.1, 2.6], 'Riya'], [[2.75, 2.85, 3.25, 3.35, 1.3], 'Sasha'],
        [[3.1, 3.15, 3.65, 3.6, 1.75], 'Savannah'], [[1.45, 1.45, 2.05, 0.95, 1.85], 'Shania'],
        [[1.8, 1.75, 1.45, 1.2, 2.3], 'Shelly'], [[2.15, 1.2, 1.85, 1.45, 2.6], 'Sierra'],
        [[1.5, 1.5, 2.25, 1.7, 1.3], 'Simone'], [[1.85, 1.8, 2.65, 1.95, 1.75], 'Sonia'],
        [[2.2, 2.1, 2.05, 2.2, 1.95], 'Sophia'], [[2.55, 2.4, 2.45, 2.45, 2.15], 'Talia'],
        [[2.9, 1.85, 2.85, 2.7, 2.45], 'Tessa'], [[2.25, 2.15, 3.25, 2.95, 1.4], 'Tiffany'],
        [[2.6, 2.45, 2.65, 2.3, 1.75], 'Vanessa'], [[2.95, 2.75, 3.05, 2.55, 1.95], 'Victoria'],
        [[3.3, 3.05, 3.45, 2.8, 2.15], 'Zara'], [[3.65, 3.35, 3.85, 3.05, 2.6], 'Zoe'],
        [[1, 0.8, 1.25, 1.3, 1.4], 'Krystal'], [[1.35, 1.1, 1.65, 1.55, 1.6], 'Kendra'],
        [[1.7, 1.4, 2.05, 1.8, 2.05], 'Tricia'], [[2.05, 1.7, 2.45, 2.05, 2.25], 'Dianne'],
        [[2.4, 2, 1.85, 2.3, 2.45], 'Alana'],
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
              [100, 10, 20, 'Ethan', 'Liam'], [200, 50, 30, 'John', 'Nathan'],
        [350, 20, 60, 'Lucas', 'Samuel'], [120, 50, 60, 'Shane', 'Daniel'],
        [250, 10, 60, 'Andre', 'Isaac'], [400, 25, 60, 'Daryl', 'Jules'],
        [150, 50, 20, 'Kevin', 'Peter'], [280, 40, 25, 'Marvin', 'Tariq'],
        [500, 20, 40, 'Ravi', 'Brandon'], [200, 10, 40, 'Carlos', 'Joel'],
        [320, 25, 40, 'Ethan', 'Liam'], [100, 50, 20, 'Luke', 'Sean'],
        [220, 60, 50, 'Noah', 'Anil'], [360, 50, 20, 'Shane', 'Daniel'],
        [140, 50, 20, 'David', 'Justin'], [260, 25, 40, 'Jared', 'Marlon'],
        [450, 20, 50, 'Kevin', 'Peter'], [160, 60, 50, 'Rohan', 'Caleb'],
        [300, 25, 40, 'Trevor', 'Dylan'], [100, 10, 30, 'Gavin', 'Lucas'],
        [200, 50, 40, 'Jordan', 'Nicholas'], [350, 30, 20, 'Luke', 'Sean'],
        [120, 60, 25, 'Shawn', 'Daryl'], [250, 20, 25, 'Aaron', 'Jaden'],
        [400, 30, 20, 'David', 'Justin'], [150, 50, 40, 'Kevon', 'Ravi'],
        [280, 40, 50, 'Matthew', 'Travis'], [500, 20, 50, 'Rohan', 'Caleb'],
        [200, 10, 50, 'Chad', 'John'], [320, 25, 60, 'Gavin', 'Lucas'],
        [100, 50, 30, 'Marcus', 'Shane'], [240, 10, 50, 'Owen', 'Andre'],
        [360, 50, 30, 'Shawn', 'Daryl'], [140, 50, 30, 'Devon', 'Kevin'],
        [260, 25, 60, 'Jason', 'Marvin'], [450, 20, 60, 'Kevon', 'Ravi'],
        [300, 25, 60, 'Tyler', 'Ethan'], [100, 10, 40, 'Ian', 'Luke'],
        [200, 50, 60, 'Joshua', 'Noah'], [350, 30, 40, 'Marcus', 'Shane'],
        [120, 60, 50, 'Stefan', 'David'], [400, 30, 40, 'Devon', 'Kevin'],
        [150, 50, 60, 'Kyle', 'Rohan'], [280, 50, 20, 'Micah', 'Trevor'],
        [500, 20, 60, 'Ryan', 'Carlos'],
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
              [80, 20, 0.6, 'Ethan'], [100, 50, 1.5, 'Tyler'], [200, 40, 2.4, 'Nathan'], [55, 25, 1.6, 'Ryan'],
        [230, 20, 2.5, 'Liam'], [40, 20, 1.2, 'Trevor'], [55, 45, 1.8, 'Micah'], [125, 25, 3, 'Joel'],
        [145, 105, 1.5, 'Rohan'], [80, 20, 2, 'Kyle'], [45, 30, 0.9, 'Travis'], [95, 65, 1.6, 'Matthew'],
        [85, 65, 2.4, 'Jerome'], [65, 55, 1.2, 'Ravi'], [100, 50, 1.8, 'Kevon'], [170, 80, 3, 'Dion'],
        [195, 55, 1.5, 'Marvin'], [110, 90, 2, 'Jason'], [90, 60, 0.9, 'Peter'], [105, 95, 1.6, 'Kevin'],
        [105, 95, 2.4, 'Devon'], [90, 60, 1.2, 'Marlon'], [110, 70, 1.8, 'Jared'], [220, 30, 3, 'Brian'],
        [50, 20, 1.4, 'Justin'], [160, 40, 2, 'David'], [45, 35, 0.8, 'Mark'], [155, 45, 1.6, 'Jaden'],
        [155, 45, 2.4, 'Aaron'], [110, 90, 1.2, 'Jules'], [160, 20, 1.8, 'Daryl'], [105, 20, 2.5, 'Shawn'],
        [90, 50, 1.4, 'Isaac'], [155, 95, 2, 'Andre'], [30, 20, 0.6, 'Joshua'], [75, 50, 1.5, 'Daniel'],
        [145, 95, 2.4, 'Shane'], [160, 40, 1.2, 'Ian'], [165, 60, 1.8, 'Anil'], [175, 75, 2.5, 'Noah'],
        [110, 65, 1.4, 'Colin'], [205, 45, 2, 'Sean'], [75, 25, 0.6, 'Gavin'], [95, 55, 1.5, 'Adam'],
        [195, 45, 2.4, 'Nicholas'],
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
              [2, 1, 6, 60, 21, 'Ethan'], [3, 1, 20, 180, 20, 'Jerome'],
        [5, 1, 14, 210, 30, 'Kevin'], [2, 1, 16, 96, 15, 'Luke'],
        [4, 1, 10, 160, 30, 'Nathan'], [6, 1, 8, 96, 28, 'Rohan'],
        [3, 1, 8, 120, 28, 'Shawn'], [4, 1, 18, 216, 25, 'Anil'],
        [6, 1, 15, 180, 28, 'Chad'], [3, 1, 15, 225, 28, 'Devon'],
        [5, 1, 9, 225, 42, 'Jaden'], [2, 1, 12, 96, 18, 'John'],
        [4, 1, 8, 64, 20, 'Kyle'], [5, 1, 18, 180, 24, 'Marvin'],
        [2, 1, 20, 160, 18, 'Noah'], [4, 1, 14, 280, 35, 'Samuel'],
        [6, 1, 10, 180, 35, 'Trevor'], [3, 1, 12, 108, 20, 'Aaron'],
        [5, 1, 6, 90, 30, 'Daniel'], [6, 1, 25, 300, 28, 'Gavin'],
        [3, 1, 20, 120, 16, 'Jason'], [5, 1, 14, 140, 24, 'Justin'],
        [2, 1, 16, 64, 12, 'Lucas'], [4, 1, 10, 120, 25, 'Micah'],
        [6, 1, 6, 180, 49, 'Ravi'], [3, 1, 8, 96, 24, 'Shane'],
        [4, 1, 18, 144, 20, 'Adam'], [6, 1, 14, 336, 42, 'Carlos'],
        [3, 1, 15, 180, 24, 'David'], [5, 1, 9, 180, 36, 'Isaac'],
        [2, 1, 12, 72, 15, 'Joel'], [4, 1, 6, 120, 35, 'Kevon'],
        [5, 1, 16, 320, 36, 'Marlon'], [2, 1, 20, 120, 15, 'Nicholas'],
        [4, 1, 14, 224, 30, 'Ryan'], [3, 1, 12, 72, 16, 'Andre'],
        [5, 1, 6, 60, 24, 'Colin'], [6, 1, 20, 360, 35, 'Ethan'],
        [3, 1, 18, 270, 28, 'Jared'], [5, 1, 12, 300, 42, 'Jules'],
        [2, 1, 15, 150, 21, 'Liam'], [4, 1, 10, 80, 20, 'Matthew'],
        [6, 1, 6, 144, 42, 'Peter'], [3, 1, 8, 72, 20, 'Sean'],
        [4, 1, 16, 320, 35, 'Tyler'],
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
              [50, 25, 20, 10], [80, 25, 20, 15], [110, 25, 40, 26], [60, 40, 45, 34],
        [80, 60, 60, 39], [120, 30, 35, 19], [70, 50, 60, 39], [100, 30, 40, 22],
        [50, 40, 30, 20], [80, 30, 30, 17], [110, 40, 35, 16], [60, 50, 60, 33],
        [90, 40, 25, 11], [120, 40, 45, 34], [75, 30, 20, 10], [100, 40, 50, 38],
        [50, 50, 60, 27], [80, 40, 40, 30], [110, 60, 20, 13], [70, 25, 40, 30],
        [90, 50, 50, 33], [120, 50, 60, 33], [75, 40, 60, 39], [100, 60, 20, 11],
        [60, 30, 40, 26], [80, 50, 50, 28], [120, 25, 30, 14], [70, 40, 35, 19],
        [100, 25, 20, 10], [50, 25, 40, 22], [80, 25, 25, 11], [110, 25, 60, 45],
        [60, 40, 50, 23], [90, 25, 20, 15], [120, 30, 40, 26], [70, 60, 20, 15],
        [100, 30, 45, 29], [50, 40, 35, 26], [80, 30, 35, 23], [110, 40, 40, 22],
        [60, 60, 20, 13], [90, 40, 30, 17], [120, 40, 50, 23], [75, 30, 40, 22],
        [100, 40, 60, 27],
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
              [[132, 24, 24], 'Isosceles', ['isosceles', 'isosceles triangle'], ['a', 'b', 'c'], 'c, b, a', 'equilateral'],
        [[90, 72, 18], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['f', 'd', 'e'], 'e, d, f', 'isosceles'],
        [[80, 65, 35], 'Scalene', ['scalene', 'scalene triangle'], ['g', 'h', 'j'], 'j, h, g', 'equilateral'],
        [[128, 26, 26], 'Isosceles', ['isosceles', 'isosceles triangle'], ['n', 'k', 'm'], 'm, k, n', 'isosceles'],
        [[90, 70, 20], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['p', 'q', 'r'], 'r, q, p', 'equilateral'],
        [[70, 60, 50], 'Scalene', ['scalene', 'scalene triangle'], ['u', 's', 't'], 't, s, u', 'isosceles'],
        [[124, 28, 28], 'Isosceles', ['isosceles', 'isosceles triangle'], ['v', 'w', 'x'], 'x, w, v', 'equilateral'],
        [[90, 68, 22], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['a', 'y', 'z'], 'z, y, a', 'isosceles'],
        [[95, 50, 35], 'Scalene', ['scalene', 'scalene triangle'], ['b', 'd', 'e'], 'e, d, b', 'equilateral'],
        [[116, 32, 32], 'Isosceles', ['isosceles', 'isosceles triangle'], ['g', 'c', 'f'], 'f, c, g', 'isosceles'],
        [[90, 66, 24], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['h', 'k', 'm'], 'm, k, h', 'equilateral'],
        [[100, 50, 30], 'Scalene', ['scalene', 'scalene triangle'], ['q', 'n', 'p'], 'p, n, q', 'isosceles'],
        [[112, 34, 34], 'Isosceles', ['isosceles', 'isosceles triangle'], ['r', 's', 't'], 't, s, r', 'equilateral'],
        [[90, 64, 26], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['w', 'u', 'v'], 'v, u, w', 'isosceles'],
        [[110, 45, 25], 'Scalene', ['scalene', 'scalene triangle'], ['x', 'y', 'z'], 'z, y, x', 'equilateral'],
        [[108, 36, 36], 'Isosceles', ['isosceles', 'isosceles triangle'], ['g', 'a', 'd'], 'd, a, g', 'isosceles'],
        [[90, 62, 28], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['b', 'e', 'h'], 'h, e, b', 'equilateral'],
        [[115, 40, 25], 'Scalene', ['scalene', 'scalene triangle'], ['j', 'c', 'f'], 'f, c, j', 'isosceles'],
        [[104, 38, 38], 'Isosceles', ['isosceles', 'isosceles triangle'], ['k', 'n', 'p'], 'p, n, k', 'equilateral'],
        [[90, 58, 32], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['r', 'm', 'q'], 'q, m, r', 'isosceles'],
        [[120, 35, 25], 'Scalene', ['scalene', 'scalene triangle'], ['a', 'b', 'c'], 'c, b, a', 'equilateral'],
        [[96, 42, 42], 'Isosceles', ['isosceles', 'isosceles triangle'], ['f', 'd', 'e'], 'e, d, f', 'isosceles'],
        [[90, 56, 34], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['g', 'h', 'j'], 'j, h, g', 'equilateral'],
        [[85, 60, 35], 'Scalene', ['scalene', 'scalene triangle'], ['n', 'k', 'm'], 'm, k, n', 'isosceles'],
        [[92, 44, 44], 'Isosceles', ['isosceles', 'isosceles triangle'], ['p', 'q', 'r'], 'r, q, p', 'equilateral'],
        [[90, 54, 36], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['u', 's', 't'], 't, s, u', 'isosceles'],
        [[75, 60, 45], 'Scalene', ['scalene', 'scalene triangle'], ['v', 'w', 'x'], 'x, w, v', 'equilateral'],
        [[88, 46, 46], 'Isosceles', ['isosceles', 'isosceles triangle'], ['a', 'y', 'z'], 'z, y, a', 'isosceles'],
        [[90, 52, 38], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['b', 'd', 'e'], 'e, d, b', 'equilateral'],
        [[105, 50, 25], 'Scalene', ['scalene', 'scalene triangle'], ['g', 'c', 'f'], 'f, c, g', 'isosceles'],
        [[84, 48, 48], 'Isosceles', ['isosceles', 'isosceles triangle'], ['h', 'k', 'm'], 'm, k, h', 'equilateral'],
        [[90, 48, 42], 'Right-angled', ['right-angled', 'right angled', 'right', 'right-angled triangle', 'right triangle'], ['q', 'n', 'p'], 'p, n, q', 'isosceles'],
        [[95, 55, 30], 'Scalene', ['scalene', 'scalene triangle'], ['r', 's', 't'], 't, s, r', 'equilateral'],
        [[76, 52, 52], 'Isosceles', ['isosceles', 'isosceles triangle'], ['w', 'u', 'v'], 'v, u, w', 'isosceles'],
        [[80, 70, 30], 'Scalene', ['scalene', 'scalene triangle'], ['x', 'y', 'z'], 'z, y, x', 'equilateral'],
        [[72, 54, 54], 'Isosceles', ['isosceles', 'isosceles triangle'], ['g', 'a', 'd'], 'd, a, g', 'isosceles'],
        [[115, 45, 20], 'Scalene', ['scalene', 'scalene triangle'], ['b', 'e', 'h'], 'h, e, b', 'equilateral'],
        [[68, 56, 56], 'Isosceles', ['isosceles', 'isosceles triangle'], ['j', 'c', 'f'], 'f, c, j', 'isosceles'],
        [[125, 35, 20], 'Scalene', ['scalene', 'scalene triangle'], ['k', 'n', 'p'], 'p, n, k', 'equilateral'],
        [[64, 58, 58], 'Isosceles', ['isosceles', 'isosceles triangle'], ['r', 'm', 'q'], 'q, m, r', 'isosceles'],
        [[130, 30, 20], 'Scalene', ['scalene', 'scalene triangle'], ['a', 'b', 'c'], 'c, b, a', 'equilateral'],
        [[56, 62, 62], 'Isosceles', ['isosceles', 'isosceles triangle'], ['f', 'd', 'e'], 'e, d, f', 'isosceles'],
        [[52, 64, 64], 'Isosceles', ['isosceles', 'isosceles triangle'], ['g', 'h', 'j'], 'j, h, g', 'equilateral'],
        [[48, 66, 66], 'Isosceles', ['isosceles', 'isosceles triangle'], ['n', 'k', 'm'], 'm, k, n', 'isosceles'],
        [[44, 68, 68], 'Isosceles', ['isosceles', 'isosceles triangle'], ['p', 'q', 'r'], 'r, q, p', 'equilateral'],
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
              [120, 72, 60, 30], [174, 60, 90, 60], [162, 96, 60, 120], [144, 96, 80, 45],
        [120, 96, 72, 90], [120, 114, 75, 120], [174, 60, 60, 60], [144, 66, 45, 120],
        [156, 72, 90, 120], [126, 108, 90, 60], [144, 60, 60, 120], [126, 108, 45, 40],
        [144, 90, 90, 80], [150, 96, 72, 120], [126, 66, 45, 120], [126, 66, 90, 120],
        [162, 60, 72, 60], [120, 114, 60, 120], [144, 84, 72, 30], [150, 60, 75, 72],
        [132, 60, 72, 120], [126, 108, 60, 60], [180, 60, 80, 90], [150, 72, 75, 120],
        [132, 114, 72, 60], [162, 96, 45, 120], [132, 72, 60, 30], [120, 84, 108, 60],
        [168, 78, 60, 120], [150, 120, 45, 48], [132, 96, 72, 90], [126, 84, 75, 120],
        [174, 90, 60, 60], [144, 96, 45, 120], [168, 60, 90, 120], [132, 84, 90, 60],
        [144, 90, 60, 120], [162, 72, 45, 40], [120, 72, 60, 90], [156, 78, 72, 120],
        [150, 78, 60, 60], [126, 96, 45, 120], [126, 96, 90, 120], [162, 90, 72, 60],
        [126, 84, 60, 120],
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
