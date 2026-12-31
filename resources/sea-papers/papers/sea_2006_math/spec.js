/**
 * ============================================================================
 * T&T SEA 2006 Mathematics (04234011/T&T SEA 2006) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2006,
  code: '04234011/T&T SEA 2006',
  title: 'T&T SEA 2006 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [72, 47],
      variants: [
        [0.75, 3, 4], [0.25, 1, 4], [0.5, 1, 2], [0.2, 1, 5],
        [0.4, 2, 5], [0.6, 3, 5], [0.8, 4, 5], [0.125, 1, 8],
        [0.375, 3, 8], [0.625, 5, 8], [0.875, 7, 8], [0.35, 7, 20],
        [0.45, 9, 20], [0.65, 13, 20], [0.15, 3, 20], [0.85, 17, 20],
        [0.1, 1, 10], [0.3, 3, 10], [0.7, 7, 10], [0.9, 9, 10],
        [0.05, 1, 20], [0.55, 11, 20], [0.95, 19, 20], [0.04, 1, 25],
        [0.08, 2, 25], [0.12, 3, 25], [0.16, 4, 25], [0.24, 6, 25],
        [0.28, 7, 25], [0.32, 8, 25], [0.36, 9, 25], [0.44, 11, 25],
        [0.48, 12, 25], [0.52, 13, 25], [0.56, 14, 25], [0.64, 16, 25],
        [0.68, 17, 25], [0.72, 18, 25], [0.76, 19, 25], [0.84, 21, 25],
        [0.88, 22, 25], [0.92, 23, 25], [0.96, 24, 25], [0.02, 1, 50],
        [0.06, 3, 50], [0.14, 7, 50], [0.18, 9, 50], [0.22, 11, 50],
        [0.26, 13, 50], [0.34, 17, 50], [0.38, 19, 50], [0.42, 21, 50],
        [0.46, 23, 50], [0.54, 27, 50], [0.58, 29, 50], [0.62, 31, 50],
        [0.66, 33, 50], [0.74, 37, 50], [0.78, 39, 50], [0.82, 41, 50],
        [0.86, 43, 50],
      ],
      render([dec, num, den]) {
        const s = String(dec);
        const places = s.includes('.') ? s.split('.')[1].length : 0;
        const base = Math.pow(10, places);
        const rawN = Math.round(dec * base);
        return {
          promptHtml: `<p class="q-text">Write ${s} as a common fraction.</p>`,
          diagramHtml: '',
          answer: { str: `${num}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${num}/${den}</b> — ${s} = ${rawN}/${base}, which simplifies to <b>${num}/${den}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10, 3],
      variants: [
        [2413, 'hundred', 100], [3682, 'hundred', 100], [4259, 'hundred', 100],
        [5841, 'hundred', 100], [7164, 'hundred', 100], [6328, 'hundred', 100],
        [8972, 'hundred', 100], [1549, 'hundred', 100], [4785, 'thousand', 1000],
        [6342, 'thousand', 1000], [8519, 'thousand', 1000], [2194, 'thousand', 1000],
        [3468, 'ten', 10], [5273, 'ten', 10], [9136, 'ten', 10],
        [7894, 'hundred', 100], [1246, 'hundred', 100], [1873, 'hundred', 100],
        [2738, 'hundred', 100], [3192, 'hundred', 100], [4627, 'hundred', 100],
        [5384, 'hundred', 100], [6419, 'hundred', 100], [7956, 'hundred', 100],
        [8231, 'hundred', 100], [9468, 'hundred', 100], [2854, 'hundred', 100],
        [3917, 'hundred', 100], [5149, 'hundred', 100], [6763, 'hundred', 100],
        [8642, 'hundred', 100], [1640, 'thousand', 1000], [2480, 'thousand', 1000],
        [3725, 'thousand', 1000], [4290, 'thousand', 1000], [5618, 'thousand', 1000],
        [6891, 'thousand', 1000], [7349, 'thousand', 1000], [8176, 'thousand', 1000],
        [9264, 'thousand', 1000], [1935, 'thousand', 1000], [3412, 'thousand', 1000],
        [5874, 'thousand', 1000], [7623, 'thousand', 1000], [8837, 'thousand', 1000],
        [4912, 'thousand', 1000], [1427, 'ten', 10], [2384, 'ten', 10],
        [3756, 'ten', 10], [4192, 'ten', 10], [5648, 'ten', 10],
        [6813, 'ten', 10], [7297, 'ten', 10], [8461, 'ten', 10],
        [9539, 'ten', 10], [2974, 'ten', 10], [4863, 'ten', 10],
        [6128, 'ten', 10], [7582, 'ten', 10], [8346, 'ten', 10],
        [1958, 'ten', 10],
      ],
      render([n, placeName, factor]) {
        const ans = Math.round(n / factor) * factor;
        const fmt = (x) => x.toLocaleString('en-US');
        return {
          promptHtml: `<p class="q-text">Approximate ${fmt(n)} to the NEAREST ${placeName}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Rounding ${fmt(n)} to the nearest ${placeName} gives <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79, 80],
      variants: [
        [['0.20', '0.12', '0.21'], 'SMALLEST'], [['0.45', '0.54', '0.40'], 'SMALLEST'],
        [['0.30', '0.03', '0.33'], 'SMALLEST'], [['0.72', '0.27', '0.70'], 'SMALLEST'],
        [['0.80', '0.08', '0.81'], 'SMALLEST'], [['0.65', '0.56', '0.60'], 'SMALLEST'],
        [['0.19', '0.91', '0.90'], 'SMALLEST'], [['0.41', '0.14', '0.40'], 'SMALLEST'],
        [['0.52', '0.25', '0.50'], 'LARGEST'], [['0.68', '0.86', '0.80'], 'LARGEST'],
        [['0.39', '0.93', '0.90'], 'LARGEST'], [['0.15', '0.51', '0.50'], 'LARGEST'],
        [['0.74', '0.47', '0.70'], 'SMALLEST'], [['0.28', '0.82', '0.20'], 'SMALLEST'],
        [['0.63', '0.36', '0.60'], 'LARGEST'], [['0.49', '0.94', '0.40'], 'SMALLEST'],
        [['0.13', '0.31', '0.10'], 'SMALLEST'], [['0.30', '0.03', '0.31'], 'LARGEST'],
        [['0.16', '0.61', '0.10'], 'LARGEST'], [['0.60', '0.06', '0.61'], 'SMALLEST'],
        [['0.17', '0.71', '0.10'], 'SMALLEST'], [['0.70', '0.07', '0.71'], 'LARGEST'],
        [['0.18', '0.81', '0.10'], 'LARGEST'], [['0.23', '0.32', '0.20'], 'SMALLEST'],
        [['0.30', '0.03', '0.32'], 'LARGEST'], [['0.24', '0.42', '0.20'], 'LARGEST'],
        [['0.40', '0.04', '0.42'], 'SMALLEST'], [['0.26', '0.62', '0.20'], 'SMALLEST'],
        [['0.60', '0.06', '0.62'], 'LARGEST'], [['0.29', '0.92', '0.20'], 'LARGEST'],
        [['0.90', '0.09', '0.92'], 'SMALLEST'], [['0.34', '0.43', '0.30'], 'SMALLEST'],
        [['0.40', '0.04', '0.43'], 'LARGEST'], [['0.35', '0.53', '0.30'], 'LARGEST'],
        [['0.50', '0.05', '0.53'], 'SMALLEST'], [['0.37', '0.73', '0.30'], 'SMALLEST'],
        [['0.70', '0.07', '0.73'], 'LARGEST'], [['0.38', '0.83', '0.30'], 'LARGEST'],
        [['0.80', '0.08', '0.83'], 'SMALLEST'], [['0.46', '0.64', '0.40'], 'SMALLEST'],
        [['0.60', '0.06', '0.64'], 'LARGEST'], [['0.48', '0.84', '0.40'], 'LARGEST'],
        [['0.80', '0.08', '0.84'], 'SMALLEST'], [['0.57', '0.75', '0.50'], 'SMALLEST'],
        [['0.70', '0.07', '0.75'], 'LARGEST'], [['0.58', '0.85', '0.50'], 'LARGEST'],
        [['0.80', '0.08', '0.85'], 'SMALLEST'], [['0.59', '0.95', '0.50'], 'SMALLEST'],
        [['0.90', '0.09', '0.95'], 'LARGEST'], [['0.67', '0.76', '0.60'], 'LARGEST'],
        [['0.70', '0.07', '0.76'], 'SMALLEST'], [['0.69', '0.96', '0.60'], 'SMALLEST'],
        [['0.90', '0.09', '0.96'], 'LARGEST'], [['0.78', '0.87', '0.70'], 'LARGEST'],
        [['0.80', '0.08', '0.87'], 'SMALLEST'], [['0.79', '0.97', '0.70'], 'SMALLEST'],
        [['0.90', '0.09', '0.97'], 'LARGEST'], [['0.89', '0.98', '0.80'], 'LARGEST'],
        [['0.90', '0.09', '0.98'], 'SMALLEST'], [['0.25', '0.52', '0.20'], 'SMALLEST'],
        [['0.50', '0.05', '0.52'], 'LARGEST'],
      ],
      render([strs, dir]) {
        const sorted = [...strs].sort((a, b) => (dir === 'SMALLEST' ? Number(a) - Number(b) : Number(b) - Number(a)));
        const esc = (s) => {
          const n = Number(s);
          const trimmed = String(n);
          return s !== trimmed ? `(?:${s.replace('.', '\\.')}|${trimmed.replace('.', '\\.')})` : s.replace('.', '\\.');
        };
        const pat = new RegExp(`^${sorted.map(esc).join('[\\s,;<>]+')}$`);
        const canonical = sorted.join(', ');
        return {
          promptHtml: `<p class="q-text">Write the following numbers in order of size, starting with the ${dir}.</p>
            <p class="q-text" style="margin-left:28px;letter-spacing:0.5px;">${strs.join('&emsp;&emsp;')}</p>`,
          diagramHtml: '',
          answer: [pat],
          sampleText: canonical,
          solutionHtml: `<b>Answer: ${canonical}</b> — Comparing tenths then hundredths in order from the ${dir.toLowerCase()} gives <b>${canonical}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        ['3.0', '0.5'], ['4.0', '0.5'], ['4.5', '0.5'], ['3.6', '0.6'],
        ['4.2', '0.7'], ['5.6', '0.8'], ['6.3', '0.9'], ['2.4', '0.4'],
        ['2.8', '0.4'], ['3.5', '0.5'], ['4.8', '0.6'], ['5.4', '0.9'],
        ['6.4', '0.8'], ['4.9', '0.7'], ['3.2', '0.4'], ['7.2', '0.8'],
        ['0.6', '0.2'], ['0.8', '0.2'], ['1.0', '0.2'], ['1.2', '0.2'],
        ['1.4', '0.2'], ['1.6', '0.2'], ['1.8', '0.2'], ['2.0', '0.2'],
        ['2.2', '0.2'], ['2.4', '0.2'], ['0.9', '0.3'], ['1.2', '0.3'],
        ['1.5', '0.3'], ['1.8', '0.3'], ['2.1', '0.3'], ['2.4', '0.3'],
        ['2.7', '0.3'], ['3.0', '0.3'], ['3.3', '0.3'], ['3.6', '0.3'],
        ['1.2', '0.4'], ['1.6', '0.4'], ['2.0', '0.4'], ['3.6', '0.4'],
        ['4.0', '0.4'], ['4.4', '0.4'], ['4.8', '0.4'], ['1.5', '0.5'],
        ['2.0', '0.5'], ['2.5', '0.5'], ['5.0', '0.5'], ['5.5', '0.5'],
        ['6.0', '0.5'], ['1.8', '0.6'], ['2.4', '0.6'], ['3.0', '0.6'],
        ['4.2', '0.6'], ['5.4', '0.6'], ['6.0', '0.6'], ['6.6', '0.6'],
        ['7.2', '0.6'], ['2.1', '0.7'], ['2.8', '0.7'], ['3.5', '0.7'],
        ['5.6', '0.7'],
      ],
      render([a, b]) {
        const ans = Math.round(Number(a) / Number(b));
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a} &divide; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10: ${Math.round(Number(a) * 10)} &divide; ${Math.round(Number(b) * 10)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3, 6],
      variants: [
        [[9, 6, 2, 8], 2000, 3000, 'LARGEST'], [[7, 4, 3, 9], 3000, 4000, 'LARGEST'],
        [[5, 8, 4, 1], 4000, 5000, 'LARGEST'], [[6, 3, 5, 9], 5000, 6000, 'LARGEST'],
        [[2, 8, 6, 7], 6000, 7000, 'LARGEST'], [[9, 1, 7, 4], 7000, 8000, 'LARGEST'],
        [[3, 8, 5, 2], 2000, 3000, 'LARGEST'], [[4, 9, 1, 6], 4000, 5000, 'LARGEST'],
        [[8, 3, 5, 7], 5000, 6000, 'SMALLEST'], [[9, 2, 6, 4], 4000, 5000, 'SMALLEST'],
        [[7, 1, 3, 8], 3000, 4000, 'SMALLEST'], [[6, 9, 2, 5], 2000, 3000, 'SMALLEST'],
        [[8, 4, 7, 3], 7000, 8000, 'LARGEST'], [[5, 9, 1, 8], 8000, 9000, 'LARGEST'],
        [[6, 2, 9, 3], 6000, 7000, 'SMALLEST'], [[4, 7, 3, 9], 3000, 4000, 'SMALLEST'],
        [[1, 4, 7, 9], 1000, 2000, 'LARGEST'], [[1, 4, 7, 9], 4000, 5000, 'SMALLEST'],
        [[1, 4, 7, 9], 7000, 8000, 'LARGEST'], [[2, 5, 8, 1], 2000, 3000, 'SMALLEST'],
        [[2, 5, 8, 1], 5000, 6000, 'LARGEST'], [[2, 5, 8, 1], 8000, 9000, 'SMALLEST'],
        [[2, 5, 8, 1], 1000, 2000, 'LARGEST'], [[3, 6, 9, 2], 3000, 4000, 'SMALLEST'],
        [[3, 6, 9, 2], 6000, 7000, 'LARGEST'], [[3, 6, 9, 2], 2000, 3000, 'SMALLEST'],
        [[4, 7, 1, 8], 4000, 5000, 'LARGEST'], [[4, 7, 1, 8], 7000, 8000, 'SMALLEST'],
        [[4, 7, 1, 8], 1000, 2000, 'LARGEST'], [[4, 7, 1, 8], 8000, 9000, 'SMALLEST'],
        [[5, 8, 2, 9], 5000, 6000, 'LARGEST'], [[5, 8, 2, 9], 8000, 9000, 'SMALLEST'],
        [[5, 8, 2, 9], 2000, 3000, 'LARGEST'], [[6, 9, 3, 1], 6000, 7000, 'SMALLEST'],
        [[6, 9, 3, 1], 3000, 4000, 'LARGEST'], [[6, 9, 3, 1], 1000, 2000, 'SMALLEST'],
        [[7, 2, 5, 8], 7000, 8000, 'LARGEST'], [[7, 2, 5, 8], 2000, 3000, 'SMALLEST'],
        [[7, 2, 5, 8], 5000, 6000, 'LARGEST'], [[7, 2, 5, 8], 8000, 9000, 'SMALLEST'],
        [[8, 3, 6, 1], 8000, 9000, 'LARGEST'], [[8, 3, 6, 1], 3000, 4000, 'SMALLEST'],
        [[8, 3, 6, 1], 6000, 7000, 'LARGEST'], [[8, 3, 6, 1], 1000, 2000, 'SMALLEST'],
        [[1, 5, 8, 3], 1000, 2000, 'LARGEST'], [[1, 5, 8, 3], 5000, 6000, 'SMALLEST'],
        [[1, 5, 8, 3], 8000, 9000, 'LARGEST'], [[1, 5, 8, 3], 3000, 4000, 'SMALLEST'],
        [[2, 6, 9, 4], 2000, 3000, 'LARGEST'], [[2, 6, 9, 4], 6000, 7000, 'SMALLEST'],
        [[2, 6, 9, 4], 4000, 5000, 'LARGEST'], [[3, 7, 1, 5], 3000, 4000, 'SMALLEST'],
        [[3, 7, 1, 5], 7000, 8000, 'LARGEST'], [[3, 7, 1, 5], 1000, 2000, 'SMALLEST'],
        [[3, 7, 1, 5], 5000, 6000, 'LARGEST'], [[4, 8, 2, 6], 4000, 5000, 'SMALLEST'],
        [[4, 8, 2, 6], 8000, 9000, 'LARGEST'], [[4, 8, 2, 6], 2000, 3000, 'SMALLEST'],
        [[4, 8, 2, 6], 6000, 7000, 'LARGEST'], [[5, 9, 3, 7], 5000, 6000, 'SMALLEST'],
        [[5, 9, 3, 7], 3000, 4000, 'LARGEST'],
      ],
      render([digits, lo, hi, mode]) {
        const lead = Math.floor(lo / 1000);
        const rest = digits.filter((d) => d !== lead).sort((a, b) => (mode === 'LARGEST' ? b - a : a - b));
        const ans = Number([lead, ...rest].join(''));
        const boxes = digits.map((d) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border:1.4px solid #111;font-weight:700;margin:0 8px;">${d}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">Use ALL the digits below to make the ${mode} four digit number between ${lo} and ${hi}.</p>
            <div style="margin:12px 0 6px 24px;">${boxes}</div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The thousands digit must be <b>${lead}</b>. Arrange the remaining digits (${rest.join(', ')}) in ${mode === 'LARGEST' ? 'descending' : 'ascending'} order to get <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'prizes',
      syllabusObj: [22, 29],
      variants: [
        ['fifth', 5, 63], ['fourth', 4, 55], ['sixth', 6, 74], ['third', 3, 47],
        ['fifth', 5, 84], ['eighth', 8, 99], ['fourth', 4, 71], ['seventh', 7, 65],
        ['sixth', 6, 89], ['fifth', 5, 92], ['third', 3, 58], ['ninth', 9, 85],
        ['fourth', 4, 67], ['seventh', 7, 79], ['sixth', 6, 53], ['eighth', 8, 75],
        ['fifth', 5, 36], ['sixth', 6, 43], ['seventh', 7, 50], ['eighth', 8, 57],
        ['ninth', 9, 64], ['tenth', 10, 71], ['fourth', 4, 38], ['fifth', 5, 47],
        ['sixth', 6, 56], ['eighth', 8, 74], ['ninth', 9, 83], ['tenth', 10, 92],
        ['third', 3, 34], ['fourth', 4, 47], ['fifth', 5, 58], ['sixth', 6, 69],
        ['seventh', 7, 80], ['eighth', 8, 91], ['ninth', 9, 102], ['tenth', 10, 113],
        ['third', 3, 41], ['fourth', 4, 53], ['fifth', 5, 69], ['sixth', 6, 82],
        ['seventh', 7, 95], ['eighth', 8, 108], ['ninth', 9, 121], ['tenth', 10, 134],
        ['third', 3, 46], ['fourth', 4, 62], ['fifth', 5, 76], ['sixth', 6, 95],
        ['seventh', 7, 110], ['eighth', 8, 125], ['ninth', 9, 140], ['third', 3, 53],
        ['fifth', 5, 87], ['sixth', 6, 103], ['seventh', 7, 125], ['eighth', 8, 142],
        ['fourth', 4, 77], ['fifth', 5, 98], ['sixth', 6, 116], ['seventh', 7, 134],
        ['third', 3, 65],
      ],
      render([ord, step, total]) {
        const ans = Math.floor(total / step);
        const rem = total % step;
        return {
          promptHtml: `<p class="q-text">At a supermarket opening, every ${ord} customer is given a prize. If ${total} customers enter in the first hour, how many prizes would be given out?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} prizes</b> — ${total} &divide; ${step} = ${ans} remainder ${rem}, so <b>${ans}</b> prizes are given out.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [111, 222, 333, 222], [100, 200, 300, 200], [150, 300, 450, 300], [120, 240, 360, 240],
        [125, 250, 375, 250], [140, 280, 420, 280], [210, 420, 630, 420], [130, 260, 390, 260],
        [111, 222, 333, 111], [100, 200, 300, 150], [120, 240, 360, 180], [150, 300, 450, 150],
        [200, 400, 600, 300], [125, 250, 375, 125], [160, 320, 480, 240], [180, 360, 540, 270],
        [110, 220, 330, 220], [110, 220, 330, 110], [110, 220, 330, 330], [115, 230, 345, 230],
        [115, 230, 345, 115], [115, 230, 345, 345], [135, 270, 405, 270], [135, 270, 405, 135],
        [135, 270, 405, 405], [145, 290, 435, 290], [145, 290, 435, 145], [145, 290, 435, 435],
        [155, 310, 465, 310], [155, 310, 465, 155], [155, 310, 465, 465], [165, 330, 495, 330],
        [165, 330, 495, 165], [165, 330, 495, 495], [170, 340, 510, 340], [170, 340, 510, 170],
        [170, 340, 510, 510], [175, 350, 525, 350], [175, 350, 525, 175], [175, 350, 525, 525],
        [190, 380, 570, 380], [190, 380, 570, 190], [190, 380, 570, 570], [205, 410, 615, 410],
        [205, 410, 615, 205], [205, 410, 615, 615], [215, 430, 645, 430], [215, 430, 645, 215],
        [215, 430, 645, 645], [220, 440, 660, 440], [220, 440, 660, 220], [220, 440, 660, 660],
        [225, 450, 675, 450], [225, 450, 675, 225], [225, 450, 675, 675], [230, 460, 690, 460],
        [230, 460, 690, 230], [230, 460, 690, 690], [240, 480, 720, 480], [240, 480, 720, 240],
        [240, 480, 720, 720],
      ],
      render([a, b, c, div]) {
        const sum = a + b + c;
        const ans = sum / div;
        return {
          promptHtml: `<p class="q-text">Write the number in the box to complete the sentence.</p>
            <p class="q-text" style="margin-left:20px;font-size:16px;">${a} + ${b} + ${c} = ${div} &times; <span style="display:inline-block;width:44px;height:24px;border:1.4px solid #111;vertical-align:middle;"></span></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} + ${c} = ${sum}; ${sum} &divide; ${div} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [43, 30],
      variants: [
        [10, 2, 50], [8, 3, 60], [12, 2, 46], [5, 4, 68],
        [15, 2, 56], [7, 3, 57], [9, 5, 85], [14, 2, 64],
        [6, 4, 72], [11, 3, 75], [20, 2, 70], [4, 5, 95],
        [13, 3, 84], [16, 2, 62], [8, 4, 96], [12, 3, 90],
        [4, 2, 36], [4, 2, 56], [5, 2, 52], [6, 2, 46],
        [7, 2, 36], [7, 2, 56], [8, 2, 46], [8, 2, 66],
        [9, 2, 54], [10, 2, 38], [10, 2, 58], [11, 2, 44],
        [11, 2, 64], [12, 2, 66], [13, 2, 48], [13, 2, 68],
        [14, 2, 50], [14, 2, 70], [15, 2, 52], [15, 2, 72],
        [16, 2, 54], [16, 2, 74], [18, 2, 58], [18, 2, 78],
        [20, 2, 62], [20, 2, 82], [4, 3, 48], [4, 3, 78],
        [5, 3, 57], [5, 3, 87], [6, 3, 60], [6, 3, 90],
        [7, 3, 63], [7, 3, 93], [8, 3, 66], [8, 3, 96],
        [9, 3, 69], [9, 3, 99], [10, 3, 72], [10, 3, 102],
        [11, 3, 105], [12, 3, 78], [12, 3, 108], [13, 3, 81],
        [13, 3, 111],
      ],
      render([add, mult, out]) {
        const ans = out / mult - add;
        return {
          promptHtml: `<p class="q-text">What number should go in the circle to make the operation correct?</p>`,
          diagramHtml: `<svg viewBox="0 0 180 210" width="168" height="196" aria-label="Function machine flowchart">
            <defs><marker id="q8-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <circle cx="90" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="90" y1="42" x2="90" y2="59" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="44" y="61" width="92" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="81" text-anchor="middle" font-family="Times New Roman, serif" font-size="14">Add ${add}</text>
            <line x1="90" y1="91" x2="90" y2="108" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="34" y="110" width="112" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="130" text-anchor="middle" font-family="Times New Roman, serif" font-size="14">Multiply by ${mult}</text>
            <line x1="90" y1="140" x2="90" y2="157" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="64" y="159" width="52" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="179" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${out}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: ${out} &divide; ${mult} = ${out / mult}; ${out / mult} &minus; ${add} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [24, 21],
      variants: [
        ['Billy', 7, 6], ['Asha', 8, 5], ['Devon', 9, 7], ['Sita', 12, 4],
        ['Kevin', 15, 6], ['Maya', 11, 8], ['Rohan', 14, 5], ['Nadia', 16, 4],
        ['Tariq', 13, 6], ['Zara', 18, 5], ['Liam', 20, 7], ['Priya', 9, 8],
        ['Andre', 12, 7], ['Chloe', 15, 8], ['Marcus', 22, 4], ['Ria', 17, 5],
        ['Jeremy', 10, 4], ['Amina', 13, 6], ['Kyle', 16, 8], ['Nia', 19, 3],
        ['Sam', 22, 5], ['Tessa', 26, 7], ['Omari', 8, 9], ['Anika', 11, 4],
        ['Noah', 14, 6], ['Leah', 17, 8], ['Kwesi', 20, 3], ['Shreya', 24, 5],
        ['Gary', 28, 7], ['Kira', 9, 9], ['Kevon', 12, 4], ['Talia', 15, 6],
        ['Darius', 18, 8], ['Sasha', 21, 3], ['Caleb', 25, 5], ['Elena', 30, 7],
        ['Micah', 10, 9], ['Hana', 13, 4], ['Jaden', 16, 6], ['Keisha', 19, 8],
        ['Tyrese', 22, 3], ['Renee', 26, 5], ['Nikhil', 8, 7], ['Farah', 11, 9],
        ['Ravi', 14, 4], ['Jada', 17, 6], ['Shane', 20, 8], ['Mila', 24, 3],
        ['Gavin', 28, 5], ['Celine', 9, 7], ['Kieran', 12, 9], ['Arielle', 15, 4],
        ['Malik', 18, 6], ['Brianna', 21, 8], ['Stefan', 25, 3], ['Naomi', 30, 5],
        ['Dillon', 10, 7], ['Kendra', 13, 9], ['Aaron', 16, 4], ['Simran', 19, 6],
        ['Brent', 22, 8],
      ],
      render([name, rate, hrs]) {
        const ans = rate * hrs;
        return {
          promptHtml: `<p class="q-text">${name} earns $${rate} per hour. How much money will ${['Billy','Devon','Kevin','Rohan','Tariq','Liam','Andre','Marcus','Jeremy','Kyle','Sam','Omari','Noah','Kwesi','Gary','Kevon','Darius','Caleb','Micah','Jaden','Tyrese','Nikhil','Ravi','Shane','Gavin','Kieran','Malik','Stefan','Dillon','Aaron','Brent','Trevor'].includes(name) ? 'he' : 'she'} earn in ${hrs} hours?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — $${rate} &times; ${hrs} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['bat', 300, 350], ['bicycle', 420, 500], ['watch', 180, 235], ['jacket', 250, 315],
        ['fan', 160, 205], ['bag', 120, 165], ['radio', 240, 295], ['camera', 520, 610],
        ['kettle', 140, 185], ['chair', 275, 340], ['guitar', 480, 565], ['lamp', 95, 130],
        ['helmet', 210, 260], ['speaker', 360, 445], ['printer', 450, 525], ['skateboard', 190, 248],
        ['racket', 85, 110], ['helmet', 122, 166], ['backpack', 159, 222], ['toaster', 196, 278],
        ['blender', 233, 334], ['clock', 270, 390], ['tablet', 307, 446], ['keyboard', 344, 382],
        ['mouse', 381, 438], ['sweater', 418, 494], ['trousers', 455, 550], ['dress', 492, 606],
        ['sneakers', 529, 662], ['umbrella', 86, 118], ['tent', 123, 174], ['cooler', 160, 230],
        ['suitcase', 197, 286], ['briefcase', 234, 342], ['scooter', 271, 398], ['tricycle', 308, 334],
        ['globe', 345, 390], ['microscope', 382, 446], ['telescope', 419, 502], ['drill', 456, 558],
        ['saw', 493, 614], ['wrench set', 530, 670], ['iron', 87, 126], ['vacuum', 124, 182],
        ['mirror', 161, 238], ['bookshelf', 198, 294], ['stool', 235, 350], ['table', 272, 406],
        ['carpet', 309, 342], ['blanket', 346, 398], ['pillow set', 383, 454], ['teapot', 420, 510],
        ['frying pan', 457, 566], ['saucepan', 494, 622], ['mixer', 531, 558], ['grill', 88, 134],
        ['headphones', 125, 190], ['microphone', 162, 246], ['tripod', 199, 302], ['lantern', 236, 358],
        ['compass', 273, 414],
      ],
      render([item, cp, sp]) {
        const ans = sp - cp;
        return {
          promptHtml: `<p class="q-text">A ${item} was bought for $${cp.toFixed(2)} and sold for $${sp.toFixed(2)}. Calculate, in DOLLARS, the profit made.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Profit = Selling Price &minus; Cost Price = $${sp.toFixed(2)} &minus; $${cp.toFixed(2)} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'coins',
      syllabusObj: [14, 15],
      variants: [
        [10, 6], [10, 8], [10, 4.5], [10, 7.2],
        [25, 5], [25, 7.5], [25, 4], [25, 9.25],
        [5, 3], [5, 4.5], [5, 2.75], [5, 6],
        [10, 9.3], [25, 6.5], [5, 3.6], [10, 5.8],
        [10, 2.4], [25, 2.25], [5, 1.45], [10, 3.2],
        [25, 2.75], [5, 1.85], [10, 3.8], [25, 3.25],
        [5, 2.15], [10, 4.2], [25, 3.75], [5, 2.35],
        [10, 5.1], [25, 4.5], [5, 2.6], [10, 5.6],
        [25, 5.25], [5, 3.15], [10, 6.4], [25, 5.75],
        [5, 3.4], [10, 6.9], [25, 6.25], [5, 3.85],
        [10, 7.5], [25, 7], [5, 4.1], [10, 8.4],
        [25, 7.75], [5, 4.25], [10, 8.9], [25, 8.25],
        [5, 4.8], [10, 9.7], [25, 8.75], [5, 5.25],
        [10, 10.5], [25, 9.5], [5, 5.5], [10, 11.2],
        [25, 10.25], [5, 6.35], [10, 12.6], [25, 11.75],
        [5, 7.15],
      ],
      render([coin, dollars]) {
        const cents = Math.round(dollars * 100);
        const ans = cents / coin;
        return {
          promptHtml: `<p class="q-text">How many ${coin}&cent; coins can I get from $${dollars.toFixed(2)}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — $${dollars.toFixed(2)} = ${cents}&cent;; ${cents} &divide; ${coin} = <b>${ans}</b> coins.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [3, 2, 2], [4, 2, 2], [3, 3, 2], [5, 2, 2],
        [4, 3, 2], [3, 2, 3], [5, 3, 2], [4, 2, 3],
        [2, 2, 3], [3, 3, 3], [4, 3, 3], [5, 2, 3],
        [2, 3, 2], [6, 2, 2], [3, 4, 2], [4, 4, 2],
        [2, 2, 2], [2, 2, 4], [2, 2, 5], [2, 3, 3],
        [2, 3, 4], [2, 3, 5], [2, 4, 2], [2, 4, 3],
        [2, 4, 4], [2, 4, 5], [2, 5, 2], [2, 5, 3],
        [2, 5, 4], [2, 5, 5], [3, 2, 4], [3, 2, 5],
        [3, 3, 4], [3, 3, 5], [3, 4, 3], [3, 4, 4],
        [3, 4, 5], [3, 5, 2], [3, 5, 3], [3, 5, 4],
        [3, 5, 5], [4, 2, 4], [4, 2, 5], [4, 3, 4],
        [4, 3, 5], [4, 4, 3], [4, 4, 4], [4, 4, 5],
        [4, 5, 2], [4, 5, 3], [4, 5, 4], [4, 5, 5],
        [5, 2, 4], [5, 2, 5], [5, 3, 3], [5, 3, 4],
        [5, 3, 5], [5, 4, 2], [5, 4, 3], [5, 4, 4],
        [5, 4, 5],
      ],
      render([W, H, D], S) {
        const ans = W * H * D;
        return {
          promptHtml: `<p class="q-text">The cuboid below is made up of blocks of volume 1 cm<sup>3</sup>. What is the volume of the cuboid?</p>`,
          diagramHtml: S.cubeBlock(W, H, D, 0),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm<sup>3</sup></b> — Volume = ${W} &times; ${H} &times; ${D} = <b>${ans} cm<sup>3</sup></b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'mixed_number', unit: 'hours',
      syllabusObj: [173, 174],
      variants: [
        ['Jeremy', 75, '1 1/4', 1.25], ['Amina', 90, '1 1/2', 1.5], ['Kyle', 105, '1 3/4', 1.75],
        ['Ria', 150, '2 1/2', 2.5], ['Devon', 135, '2 1/4', 2.25], ['Nia', 165, '2 3/4', 2.75],
        ['Sam', 45, '3/4', 0.75], ['Tessa', 30, '1/2', 0.5], ['Andre', 15, '1/4', 0.25],
        ['Maya', 195, '3 1/4', 3.25], ['Liam', 210, '3 1/2', 3.5], ['Zara', 225, '3 3/4', 3.75],
        ['Omari', 80, '1 1/3', 1.3333333333333333], ['Priya', 100, '1 2/3', 1.6666666666666667], ['Noah', 140, '2 1/3', 2.3333333333333335],
        ['Chloe', 160, '2 2/3', 2.6666666666666665], ['Jeremy', 12, '1/5', 0.2], ['Amina', 20, '1/3', 0.3333333333333333],
        ['Kyle', 24, '2/5', 0.4], ['Nia', 36, '3/5', 0.6], ['Sam', 40, '2/3', 0.6666666666666666],
        ['Tessa', 48, '4/5', 0.8], ['Omari', 50, '5/6', 0.8333333333333334], ['Anika', 10, '1/6', 0.16666666666666666],
        ['Noah', 70, '1 1/6', 1.1666666666666667], ['Leah', 72, '1 1/5', 1.2], ['Kwesi', 84, '1 2/5', 1.4],
        ['Shreya', 96, '1 3/5', 1.6], ['Gary', 108, '1 4/5', 1.8], ['Kira', 110, '1 5/6', 1.8333333333333333],
        ['Kevon', 130, '2 1/6', 2.1666666666666665], ['Talia', 132, '2 1/5', 2.2], ['Darius', 144, '2 2/5', 2.4],
        ['Sasha', 156, '2 3/5', 2.6], ['Caleb', 168, '2 4/5', 2.8], ['Elena', 170, '2 5/6', 2.8333333333333335],
        ['Micah', 190, '3 1/6', 3.1666666666666665], ['Hana', 192, '3 1/5', 3.2], ['Jaden', 200, '3 1/3', 3.3333333333333335],
        ['Keisha', 204, '3 2/5', 3.4], ['Tyrese', 216, '3 3/5', 3.6], ['Renee', 220, '3 2/3', 3.6666666666666665],
        ['Nikhil', 228, '3 4/5', 3.8], ['Farah', 230, '3 5/6', 3.8333333333333335], ['Ravi', 255, '4 1/4', 4.25],
        ['Jada', 260, '4 1/3', 4.333333333333333], ['Shane', 264, '4 2/5', 4.4], ['Mila', 270, '4 1/2', 4.5],
        ['Gavin', 276, '4 3/5', 4.6], ['Celine', 280, '4 2/3', 4.666666666666667], ['Kieran', 285, '4 3/4', 4.75],
        ['Arielle', 288, '4 4/5', 4.8], ['Malik', 315, '5 1/4', 5.25], ['Brianna', 320, '5 1/3', 5.333333333333333],
        ['Stefan', 330, '5 1/2', 5.5], ['Naomi', 340, '5 2/3', 5.666666666666667], ['Dillon', 345, '5 3/4', 5.75],
        ['Kendra', 18, '3/10', 0.3], ['Aaron', 42, '7/10', 0.7], ['Simran', 54, '9/10', 0.9],
        ['Brent', 66, '1 1/10', 1.1],
      ],
      render([name, mins, str, dec]) {
        return {
          promptHtml: `<p class="q-text">${name} did a Maths test in ${mins} minutes. How many hours did ${['Billy','Devon','Kevin','Rohan','Tariq','Liam','Andre','Marcus','Jeremy','Kyle','Sam','Omari','Noah','Kwesi','Gary','Kevon','Darius','Caleb','Micah','Jaden','Tyrese','Nikhil','Ravi','Shane','Gavin','Kieran','Malik','Stefan','Dillon','Aaron','Brent','Trevor'].includes(name) ? 'he' : 'she'} take?</p>`,
          diagramHtml: '',
          answer: { str, dec },
          solutionHtml: `<b>Answer: ${str} hours</b> — ${mins} &divide; 60 = <b>${str} hours</b>${Number.isInteger(dec * 4) ? ` (or ${dec} hours)` : ''}.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 115],
      variants: [
        [42], [36], [48], [54],
        [27], [33], [39], [45],
        [51], [57], [63], [69],
        [72], [75], [81], [96],
        [12], [15], [18], [21],
        [24], [30], [60], [66],
        [78], [84], [87], [90],
        [93], [99], [102], [105],
        [108], [111], [114], [117],
        [120], [123], [126], [129],
        [132], [135], [138], [141],
        [144], [147], [150], [153],
        [156], [159], [162], [165],
        [168], [171], [174], [177],
        [180], [183], [186], [189],
        [192],
      ],
      render([perim]) {
        const ans = perim / 3;
        return {
          promptHtml: `<p class="q-text">The perimeter of an equilateral triangle is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 190 138" width="180" height="130" aria-label="Equilateral triangle">
            <polygon points="95,14 28,122 162,122" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="55" y1="62" x2="68" y2="70" stroke="#111" stroke-width="1.4"/>
            <line x1="122" y1="70" x2="135" y2="62" stroke="#111" stroke-width="1.4"/>
            <line x1="95" y1="114" x2="95" y2="130" stroke="#111" stroke-width="1.4"/>
          </svg><p class="q-text" style="margin-top:4px;">What is the length of ONE side of the triangle?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — All 3 sides of an equilateral triangle are equal: ${perim} &divide; 3 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'posts',
      syllabusObj: [138, 143],
      variants: [
        [10, 10, 2], [12, 12, 2], [15, 15, 3], [16, 16, 4],
        [14, 10, 2], [18, 12, 3], [20, 16, 4], [12, 8, 2],
        [20, 20, 5], [18, 18, 3], [15, 10, 5], [24, 16, 4],
        [16, 12, 2], [21, 15, 3], [25, 15, 5], [14, 14, 2],
        [8, 6, 2], [10, 6, 2], [14, 8, 2], [14, 12, 2],
        [16, 6, 2], [16, 10, 2], [16, 14, 2], [18, 6, 2],
        [18, 10, 2], [18, 14, 2], [18, 18, 2], [20, 8, 2],
        [20, 12, 2], [20, 16, 2], [20, 20, 2], [12, 12, 3],
        [15, 12, 3], [18, 9, 3], [18, 15, 3], [21, 9, 3],
        [21, 21, 3], [24, 12, 3], [24, 18, 3], [24, 24, 3],
        [27, 12, 3], [27, 18, 3], [27, 24, 3], [30, 9, 3],
        [30, 15, 3], [30, 21, 3], [30, 27, 3], [16, 12, 4],
        [20, 12, 4], [20, 20, 4], [24, 24, 4], [28, 16, 4],
        [28, 24, 4], [32, 12, 4], [32, 20, 4], [32, 28, 4],
        [36, 12, 4], [36, 20, 4], [36, 28, 4], [36, 36, 4],
        [40, 16, 4],
      ],
      render([w, h, gap]) {
        const perim = 2 * (w + h);
        const ans = perim / gap;
        const plants = [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<text x="${48 + c * 26}" y="${58 + r * 24}" font-size="11" fill="#333">&#9663;</text>`).join('')).join('');
        return {
          promptHtml: `<p class="q-text">Below is a diagram of Bob's vegetable garden. He constructs a fence around it by placing posts ${gap} metres apart. How many posts will he use?</p>`,
          diagramHtml: `<svg viewBox="0 0 235 162" width="220" height="152" aria-label="Garden ${w}m by ${h}m">
            <defs>
              <marker id="g15-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
              <marker id="g15-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
            </defs>
            <line x1="34" y1="22" x2="156" y2="22" stroke="#111" stroke-width="1.2" marker-start="url(#g15-s)" marker-end="url(#g15-e)"/>
            <rect x="75" y="10" width="40" height="18" fill="#fff"/>
            <text x="95" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} m</text>
            <rect x="34" y="34" width="122" height="114" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${plants}
            <line x1="172" y1="34" x2="172" y2="148" stroke="#111" stroke-width="1.2" marker-start="url(#g15-s)" marker-end="url(#g15-e)"/>
            <text x="180" y="96" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} m</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} posts</b> — Perimeter = 2 &times; (${w} + ${h}) = ${perim} m. Around a closed fence, number of posts = ${perim} &divide; ${gap} = <b>${ans} posts</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'number', unit: 'lines',
      syllabusObj: [124, 122],
      variants: [
        ['house', 1, 'pentagon (house shape)'], ['rectangle', 2, 'rectangle'],
        ['square', 4, 'square'], ['eq_tri', 3, 'equilateral triangle'],
        ['iso_tri', 1, 'isosceles triangle'], ['rhombus', 2, 'rhombus'],
        ['parallelogram', 0, 'parallelogram'], ['reg_hex', 6, 'regular hexagon'],
        ['reg_pent', 5, 'regular pentagon'], ['iso_trap', 1, 'isosceles trapezium'],
        ['kite', 1, 'kite'], ['reg_oct', 8, 'regular octagon'],
        ['arrow', 1, 'arrow shape'], ['cross', 4, 'regular cross'],
        ['scalene', 0, 'scalene triangle'], ['oval', 2, 'ellipse (oval)'],
        ['semicircle', 1, 'semicircle'], ['quarter_circle', 1, 'quarter-circle sector'],
        ['chevron', 1, 'symmetric chevron'], ['t_shape', 1, 'block letter T'],
        ['u_shape', 1, 'block letter U'], ['e_shape', 1, 'symmetric block letter E'],
        ['c_shape', 1, 'symmetric block letter C'], ['m_shape', 1, 'symmetric block letter M'],
        ['a_shape', 1, 'symmetric block letter A'], ['y_shape', 1, 'symmetric block letter Y'],
        ['v_shape', 1, 'symmetric block letter V'], ['w_shape', 1, 'symmetric block letter W'],
        ['h_shape', 2, 'block letter H'], ['i_shape', 2, 'block letter I'],
        ['n_shape', 0, 'block letter N'], ['z_shape', 0, 'block letter Z'],
        ['f_shape', 0, 'block letter F'], ['l_uneq', 0, 'unequal L-shape'],
        ['l_eq', 1, 'equal-arm L-shape'], ['right_iso_tri', 1, 'right-angled isosceles triangle'],
        ['right_trap', 0, 'right-angled trapezium'], ['house_chimney', 0, 'house with side chimney'],
        ['pinwheel', 0, 'four-blade pinwheel'], ['irreg_quad', 0, 'irregular quadrilateral'],
        ['double_arrow', 2, 'double-headed arrow'], ['hourglass', 2, 'symmetric hourglass shape'],
        ['bowtie', 2, 'symmetric bow-tie shape'], ['stadium', 2, 'stadium (capsule) shape'],
        ['elong_hex', 2, 'elongated hexagon'], ['elong_oct', 2, 'elongated octagon'],
        ['elong_cross', 2, 'elongated cross'], ['diamond_rect', 2, 'rectangle with centered rhombus'],
        ['star3', 3, 'regular three-pointed star'], ['star4', 4, 'regular four-pointed star'],
        ['star5', 5, 'regular five-pointed star'], ['star6', 6, 'regular six-pointed star'],
        ['star8', 8, 'regular eight-pointed star'], ['reg_hept', 7, 'regular heptagon'],
        ['reg_non', 9, 'regular nonagon'], ['reg_dec', 10, 'regular decagon'],
        ['reg_dodec', 12, 'regular dodecagon'], ['shield', 1, 'symmetric shield'],
        ['heart', 1, 'symmetric heart'], ['crescent', 1, 'crescent moon'],
        ['crown', 1, 'symmetric crown'],
      ],
      render([shape, ans, desc]) {
        const starPoly = (n, rOut, rIn, rotDeg = -90) => {
          const pts = [];
          for (let i = 0; i < n * 2; i++) {
            const r = i % 2 === 0 ? rOut : rIn;
            const a = ((i * 180 / n) + rotDeg) * Math.PI / 180;
            pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(70 + r * Math.sin(a)).toFixed(1)}`);
          }
          return `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
        };
        const regPoly = (n, r, rotDeg) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = ((i * 360 / n) + rotDeg) * Math.PI / 180;
            pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(70 + r * Math.sin(a)).toFixed(1)}`);
          }
          return `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
        };
        const shapes = {
          house: '<polygon points="100,12 162,56 162,126 38,126 38,56" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          rectangle: '<rect x="28" y="34" width="144" height="72" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          square: '<rect x="46" y="16" width="108" height="108" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          eq_tri: '<polygon points="100,14 35,126 165,126" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          iso_tri: '<polygon points="100,12 52,126 148,126" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          rhombus: '<polygon points="100,14 166,70 100,126 34,70" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          parallelogram: '<polygon points="56,30 170,30 144,112 30,112" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          reg_hex: regPoly(6, 56, 0),
          reg_pent: regPoly(5, 56, -90),
          iso_trap: '<polygon points="62,28 138,28 168,116 32,116" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          kite: '<polygon points="100,12 146,52 100,130 54,52" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          reg_oct: regPoly(8, 56, 22.5),
          arrow: '<polygon points="24,52 114,52 114,28 176,70 114,112 114,88 24,88" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          cross: '<polygon points="80,14 120,14 120,50 156,50 156,90 120,90 120,126 80,126 80,90 44,90 44,50 80,50" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          scalene: '<polygon points="40,120 170,120 74,24" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          oval: '<ellipse cx="100" cy="70" rx="72" ry="42" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          semicircle: '<path d="M32,102 A68,68 0 0,1 168,102 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          quarter_circle: '<path d="M54,116 L54,24 A92,92 0 0,1 146,116 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          chevron: '<polygon points="34,116 100,24 166,116 134,116 100,68 66,116" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          t_shape: '<polygon points="36,20 164,20 164,46 114,46 114,124 86,124 86,46 36,46" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          u_shape: '<polygon points="44,20 72,20 72,96 128,96 128,20 156,20 156,122 44,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          e_shape: '<polygon points="48,18 152,18 152,40 74,40 74,59 138,59 138,81 74,81 74,100 152,100 152,122 48,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          c_shape: '<polygon points="48,18 152,18 152,42 74,42 74,98 152,98 152,122 48,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          m_shape: '<polygon points="34,122 34,18 60,18 100,68 140,18 166,18 166,122 140,122 140,56 100,104 60,56 60,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          a_shape: '<path d="M100,16 L158,124 L132,124 L120,100 L80,100 L68,124 L42,124 Z M100,52 L88,80 L112,80 Z" fill="#fff" fill-rule="evenodd" stroke="#111" stroke-width="1.6"/>',
          y_shape: '<polygon points="42,18 70,18 100,60 130,18 158,18 114,78 114,124 86,124 86,78" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          v_shape: '<polygon points="36,18 64,18 100,88 136,18 164,18 114,124 86,124" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          w_shape: '<polygon points="24,20 50,20 68,86 88,36 112,36 132,86 150,20 176,20 144,122 120,122 100,72 80,122 56,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          h_shape: '<polygon points="44,18 72,18 72,58 128,58 128,18 156,18 156,122 128,122 128,82 72,82 72,122 44,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          i_shape: '<polygon points="46,18 154,18 154,42 114,42 114,98 154,98 154,122 46,122 46,98 86,98 86,42 46,42" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          n_shape: '<polygon points="46,18 72,18 128,84 128,18 154,18 154,122 128,122 72,56 72,122 46,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          z_shape: '<polygon points="44,18 156,18 156,42 84,98 156,98 156,122 44,122 44,98 116,42 44,42" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          f_shape: '<polygon points="52,18 152,18 152,42 78,42 78,60 136,60 136,84 78,84 78,124 52,124" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          l_uneq: '<polygon points="54,18 80,18 80,98 140,98 140,124 54,124" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          l_eq: '<polygon points="52,22 78,22 78,92 148,92 148,118 52,118" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="46" y1="70" x2="58" y2="70" stroke="#111" stroke-width="1.4"/><line x1="100" y1="112" x2="100" y2="124" stroke="#111" stroke-width="1.4"/>',
          right_iso_tri: '<polygon points="48,22 48,118 144,118" fill="#fff" stroke="#111" stroke-width="1.6"/><rect x="48" y="104" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/><line x1="42" y1="70" x2="54" y2="70" stroke="#111" stroke-width="1.4"/><line x1="96" y1="112" x2="96" y2="124" stroke="#111" stroke-width="1.4"/>',
          right_trap: '<polygon points="42,26 124,26 164,114 42,114" fill="#fff" stroke="#111" stroke-width="1.6"/><rect x="42" y="101" width="13" height="13" fill="none" stroke="#111" stroke-width="1.2"/>',
          house_chimney: '<polygon points="100,14 128,36 128,18 144,18 144,48 162,62 162,126 38,126 38,62" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          pinwheel: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="100,70 100,16 132,70"/><polygon points="100,70 154,70 100,102"/><polygon points="100,70 100,124 68,70"/><polygon points="100,70 46,70 100,38"/></g>',
          irreg_quad: '<polygon points="34,112 62,22 154,36 172,122" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          double_arrow: '<polygon points="20,70 54,36 54,54 146,54 146,36 180,70 146,104 146,86 54,86 54,104" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          hourglass: '<polygon points="48,18 152,18 100,70 152,122 48,122 100,70" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          bowtie: '<polygon points="30,24 100,70 30,116" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="170,24 100,70 170,116" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          stadium: '<rect x="26" y="34" width="148" height="72" rx="36" ry="36" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          elong_hex: '<polygon points="26,70 56,28 144,28 174,70 144,112 56,112" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          elong_oct: '<polygon points="56,26 144,26 172,52 172,88 144,114 56,114 28,88 28,52" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          elong_cross: '<polygon points="82,20 118,20 118,52 172,52 172,88 118,88 118,120 82,120 82,88 28,88 28,52 82,52" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          diamond_rect: '<rect x="26" y="32" width="148" height="76" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="100,32 174,70 100,108 26,70" fill="none" stroke="#111" stroke-width="1.4"/>',
          star3: starPoly(3, 58, 22, -90),
          star4: starPoly(4, 58, 22, -90),
          star5: starPoly(5, 58, 24, -90),
          star6: starPoly(6, 58, 28, -90),
          star8: starPoly(8, 58, 30, -90),
          reg_hept: regPoly(7, 56, -90),
          reg_non: regPoly(9, 56, -90),
          reg_dec: regPoly(10, 56, -90),
          reg_dodec: regPoly(12, 56, -90),
          shield: '<path d="M46,20 L154,20 L154,72 Q154,112 100,128 Q46,112 46,72 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          heart: '<path d="M100,122 C44,86 38,44 64,26 C80,15 96,26 100,40 C104,26 120,15 136,26 C162,44 156,86 100,122 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          crescent: '<path d="M126,20 A54,54 0 1,0 126,120 A40,40 0 1,1 126,20 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          crown: '<polygon points="34,114 26,40 66,74 100,24 134,74 174,40 166,114" fill="#fff" stroke="#111" stroke-width="1.6"/>',
        };
        return {
          promptHtml: `<p class="q-text">How many lines of symmetry are there in this shape?</p>`,
          diagramHtml: `<svg viewBox="0 0 200 140" width="190" height="133" aria-label="${desc}">${shapes[shape]}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} ${ans === 1 ? 'line' : 'lines'}</b> — This ${desc} has <b>${ans}</b> ${ans === 1 ? 'line' : 'lines'} of symmetry.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [114, 128],
      variants: [
        [['p', 'q', 'r'], [5, 3, 4], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [10, 6, 8], 'LARGEST to the SMALLEST'],
        [['x', 'y', 'z'], [13, 5, 12], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [9, 7, 5], 'LARGEST to the SMALLEST'],
        [['p', 'q', 'r'], [8, 10, 6], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [5, 13, 12], 'LARGEST to the SMALLEST'],
        [['x', 'y', 'z'], [7, 4, 9], 'LARGEST to the SMALLEST'], [['d', 'e', 'f'], [11, 8, 6], 'LARGEST to the SMALLEST'],
        [['p', 'q', 'r'], [5, 3, 4], 'SMALLEST to the LARGEST'], [['a', 'b', 'c'], [10, 8, 6], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [12, 13, 5], 'SMALLEST to the LARGEST'], [['m', 'n', 'k'], [6, 9, 11], 'SMALLEST to the LARGEST'],
        [['u', 'v', 'w'], [15, 9, 12], 'LARGEST to the SMALLEST'], [['g', 'h', 'j'], [8, 12, 10], 'LARGEST to the SMALLEST'],
        [['r', 's', 't'], [14, 10, 7], 'SMALLEST to the LARGEST'], [['a', 'b', 'c'], [15, 12, 9], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [7, 5, 4], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [5, 7, 4], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [4, 5, 7], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [8, 6, 5], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [6, 8, 5], 'LARGEST to the SMALLEST'], [['u', 'v', 'w'], [5, 6, 8], 'SMALLEST to the LARGEST'],
        [['g', 'h', 'j'], [9, 6, 5], 'LARGEST to the SMALLEST'], [['r', 's', 't'], [6, 9, 5], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [5, 6, 9], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [10, 7, 5], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [7, 10, 5], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [5, 7, 10], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [11, 7, 6], 'LARGEST to the SMALLEST'], [['u', 'v', 'w'], [7, 11, 6], 'SMALLEST to the LARGEST'],
        [['g', 'h', 'j'], [6, 7, 11], 'LARGEST to the SMALLEST'], [['r', 's', 't'], [12, 8, 7], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [8, 12, 7], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [7, 8, 12], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [13, 9, 7], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [9, 13, 7], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [7, 9, 13], 'LARGEST to the SMALLEST'], [['u', 'v', 'w'], [14, 9, 8], 'SMALLEST to the LARGEST'],
        [['g', 'h', 'j'], [9, 14, 8], 'LARGEST to the SMALLEST'], [['r', 's', 't'], [8, 9, 14], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [15, 11, 8], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [11, 15, 8], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [8, 11, 15], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [16, 11, 9], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [11, 16, 9], 'LARGEST to the SMALLEST'], [['u', 'v', 'w'], [9, 11, 16], 'SMALLEST to the LARGEST'],
        [['g', 'h', 'j'], [17, 8, 15], 'LARGEST to the SMALLEST'], [['r', 's', 't'], [8, 17, 15], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [15, 8, 17], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [20, 12, 16], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [12, 20, 16], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [16, 12, 20], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [10, 9, 6], 'LARGEST to the SMALLEST'], [['u', 'v', 'w'], [9, 10, 6], 'SMALLEST to the LARGEST'],
        [['g', 'h', 'j'], [6, 9, 10], 'LARGEST to the SMALLEST'], [['r', 's', 't'], [12, 11, 7], 'SMALLEST to the LARGEST'],
        [['p', 'q', 'r'], [11, 12, 7], 'LARGEST to the SMALLEST'], [['a', 'b', 'c'], [7, 11, 12], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [13, 10, 6], 'LARGEST to the SMALLEST'], [['m', 'n', 'k'], [10, 13, 6], 'SMALLEST to the LARGEST'],
        [['d', 'e', 'f'], [6, 10, 13], 'LARGEST to the SMALLEST'],
      ],
      render([lbls, oppSides, orderText]) {
        // lbls = [top, right, left]; oppSides = [bottom (opp top), left (opp right), right (opp left)]
        const [L0, L1, L2] = lbls;
        const [sBot, sLeft, sRight] = oppSides;
        const pairs = [[L0, sBot], [L1, sLeft], [L2, sRight]];
        const asc = orderText.startsWith('SMALLEST');
        pairs.sort((a, b) => (asc ? a[1] - b[1] : b[1] - a[1]));
        const ordered = pairs.map((x) => x[0]);
        const isRightTop = sLeft * sLeft + sRight * sRight === sBot * sBot;
        const pat = new RegExp(`^${ordered.join('[\\s,<>]+')}$`, 'i');
        return {
          promptHtml: `<p class="q-text">Order the angles ${L0}, ${L1} and ${L2} according to size from the ${orderText}.</p>`,
          diagramHtml: `<svg viewBox="0 0 245 128" width="235" height="122" aria-label="Triangle with labeled sides and angles">
            <polygon points="82,18 28,104 206,104" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${isRightTop ? '<polyline points="73,32 85,40 94,26" fill="none" stroke="#111" stroke-width="1.1"/>' : ''}
            <text x="84" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L0}</text>
            <text x="45" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L2}</text>
            <text x="172" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L1}</text>
            <text x="40" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sLeft} cm</text>
            <text x="155" y="54" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sRight} cm</text>
            <text x="117" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sBot} cm</text>
          </svg>`,
          answer: [pat],
          sampleText: ordered.join(', '),
          solutionHtml: `<b>Answer: ${ordered.join(', ')}</b> — Larger angles lie opposite longer sides (${pairs.map(([l, s]) => `${l} opp ${s} cm`).join(', ')}), so the order is <b>${ordered.join(', ')}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [119, 120],
      variants: [
        [2, [2, 3, 4, 5]], [0, [1, 2, 3, 4]], [1, [2, 3, 4, 5]], [3, [1, 2, 3, 4]],
        [4, [2, 3, 4, 5]], [5, [1, 2, 3, 4]], [6, [2, 3, 4, 5]], [7, [1, 2, 3, 4]],
        [0, [2, 2, 2, 2]], [1, [3, 3, 3, 3]], [2, [1, 1, 1, 1]], [7, [-1, -2, -3, -4]],
        [6, [-2, -3, -4, -5]], [3, [2, 2, 2, 2]], [5, [-1, -1, -1, -1]], [4, [3, 3, 3, 3]],
        [0, [1, 1, 1, 1]], [1, [1, 1, 1, 1]], [3, [1, 1, 1, 1]], [4, [1, 1, 1, 1]],
        [5, [1, 1, 1, 1]], [6, [1, 1, 1, 1]], [7, [1, 1, 1, 1]], [1, [2, 2, 2, 2]],
        [2, [2, 2, 2, 2]], [4, [2, 2, 2, 2]], [5, [2, 2, 2, 2]], [6, [2, 2, 2, 2]],
        [7, [2, 2, 2, 2]], [0, [3, 3, 3, 3]], [2, [3, 3, 3, 3]], [3, [3, 3, 3, 3]],
        [5, [3, 3, 3, 3]], [6, [3, 3, 3, 3]], [7, [3, 3, 3, 3]], [0, [-1, -1, -1, -1]],
        [1, [-1, -1, -1, -1]], [2, [-1, -1, -1, -1]], [3, [-1, -1, -1, -1]], [4, [-1, -1, -1, -1]],
        [6, [-1, -1, -1, -1]], [7, [-1, -1, -1, -1]], [0, [-2, -2, -2, -2]], [1, [-2, -2, -2, -2]],
        [2, [-2, -2, -2, -2]], [3, [-2, -2, -2, -2]], [4, [-2, -2, -2, -2]], [5, [-2, -2, -2, -2]],
        [6, [-2, -2, -2, -2]], [7, [-2, -2, -2, -2]], [0, [-3, -3, -3, -3]], [1, [-3, -3, -3, -3]],
        [2, [-3, -3, -3, -3]], [3, [-3, -3, -3, -3]], [4, [-3, -3, -3, -3]], [5, [-3, -3, -3, -3]],
        [6, [-3, -3, -3, -3]], [7, [-3, -3, -3, -3]], [1, [1, 2, 3, 4]], [2, [1, 2, 3, 4]],
        [4, [1, 2, 3, 4]],
      ],
      render([start, steps]) {
        const seq = [start];
        for (const st of steps) seq.push(((seq[seq.length - 1] + st) % 8 + 8) % 8);
        const ansIdx = seq[4];
        const drawSq = (ox, shaded) => {
          const s = 44, cx = ox + s / 2, cy = 8 + s / 2;
          const pts = [
            [ox + s / 2, 8], [ox + s, 8], [ox + s, 8 + s / 2], [ox + s, 8 + s],
            [ox + s / 2, 8 + s], [ox, 8 + s], [ox, 8 + s / 2], [ox, 8],
          ];
          let poly = '';
          if (shaded >= 0) {
            const p1 = pts[shaded], p2 = pts[(shaded + 1) % 8];
            poly = `<polygon points="${cx},${cy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="#222"/>`;
          }
          return `<rect x="${ox}" y="8" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${poly}
            <line x1="${ox}" y1="${cy}" x2="${ox + s}" y2="${cy}" stroke="#111" stroke-width="1"/>
            <line x1="${cx}" y1="8" x2="${cx}" y2="${8 + s}" stroke="#111" stroke-width="1"/>
            <line x1="${ox}" y1="8" x2="${ox + s}" y2="${8 + s}" stroke="#111" stroke-width="1"/>
            <line x1="${ox + s}" y1="8" x2="${ox}" y2="${8 + s}" stroke="#111" stroke-width="1"/>`;
        };
        const names = [
          'top-right (upper)', 'upper-right (side)', 'lower-right (side)', 'bottom-right (lower)',
          'bottom-left (lower)', 'lower-left (side)', 'upper-left (side)', 'top-left (upper)',
        ];
        const stepDesc = steps.map((x) => `${x > 0 ? `+${x} CW` : `${Math.abs(x)} CCW`}`).join(', ');
        return {
          promptHtml: `<p class="q-text">Study the position of the shaded triangles in the squares below.</p>`,
          diagramHtml: `<svg viewBox="0 0 306 60" width="296" height="58" aria-label="Five squares triangle pattern">
            ${[0, 1, 2, 3].map((i) => drawSq(8 + i * 60, seq[i])).join('')}
            ${drawSq(248, -1)}
          </svg><p class="q-text" style="margin-top:4px;">Complete the pattern by shading a triangle in the last square. (Describe its position below and check against the diagram in the solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Solution: Shade the ${names[ansIdx]} triangle.</b> — Movement pattern: ${stepDesc}.
            <div style="margin-top:6px;"><svg viewBox="0 0 60 60" width="58" height="58" aria-label="Completed fifth square">${drawSq(8, ansIdx)}</svg></div>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'students',
      syllabusObj: [180, 58],
      variants: [
        [20, 'yellow', 90], [24, 'yellow', 90], [32, 'yellow', 90], [40, 'yellow', 90],
        [28, 'yellow', 90], [36, 'yellow', 90], [48, 'yellow', 90], [60, 'yellow', 90],
        [44, 'yellow', 90], [52, 'yellow', 90], [80, 'yellow', 90], [100, 'yellow', 90],
        [16, 'yellow', 90], [64, 'yellow', 90], [72, 'yellow', 90], [120, 'yellow', 90],
        [28, 'blue', 90], [32, 'red', 90], [36, 'green', 90], [44, 'orange', 90],
        [48, 'purple', 90], [52, 'blue', 90], [56, 'red', 90], [60, 'green', 90],
        [68, 'orange', 90], [72, 'purple', 90], [76, 'blue', 90], [84, 'red', 90],
        [88, 'green', 90], [92, 'yellow', 90], [96, 'orange', 90], [104, 'purple', 90],
        [108, 'blue', 90], [112, 'red', 90], [116, 'green', 90], [124, 'yellow', 90],
        [128, 'orange', 90], [132, 'purple', 90], [136, 'blue', 90], [140, 'red', 90],
        [144, 'green', 90], [160, 'yellow', 90], [22, 'red', 180], [26, 'green', 180],
        [30, 'yellow', 180], [34, 'orange', 180], [38, 'purple', 180], [42, 'blue', 180],
        [46, 'red', 180], [50, 'green', 180], [54, 'yellow', 180], [58, 'orange', 180],
        [62, 'purple', 180], [66, 'blue', 180], [70, 'red', 180], [74, 'green', 180],
        [78, 'yellow', 180], [82, 'orange', 180], [86, 'purple', 180], [90, 'blue', 180],
        [94, 'red', 180],
      ],
      render([total, colour, deg]) {
        const ans = (total * deg) / 360;
        const cx = 86, cy = 82, r = 68;
        const pt = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
        const cap = colour[0].toUpperCase() + colour.slice(1);
        const others = ['Red', 'Blue', 'Green', 'Yellow', 'Orange', 'Purple'].filter((c) => c.toLowerCase() !== colour.toLowerCase());
        const pTop = pt(-90), pRight = pt(0), pBot = pt(90), pBL = pt(145), pTL = pt(-145), pLeft = pt(180);
        const svgInner = deg === 180
          ? `<line x1="${pTop[0].toFixed(1)}" y1="${pTop[1].toFixed(1)}" x2="${pBot[0].toFixed(1)}" y2="${pBot[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${pLeft[0].toFixed(1)}" y2="${pLeft[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="2.2" fill="#111"/>
            <text x="${cx + 34}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cap}</text>
            <text x="${cx - 28}" y="${cy - 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${others[0]}</text>
            <text x="${cx - 28}" y="${cy + 30}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${others[1]}</text>`
          : `<line x1="${cx}" y1="${cy}" x2="${pTop[0].toFixed(1)}" y2="${pTop[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pRight[0].toFixed(1)}" y2="${pRight[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pBL[0].toFixed(1)}" y2="${pBL[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pTL[0].toFixed(1)}" y2="${pTL[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <rect x="${cx}" y="${cy - 11}" width="11" height="11" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="${cx + 28}" y="${cy - 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cap}</text>
            <text x="${cx - 22}" y="${cy - 32}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${others[0]}</text>
            <text x="${cx - 42}" y="${cy + 3}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${others[1]}</text>
            <text x="${cx + 8}" y="${cy + 38}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${others[2]}</text>`;
        const solReason = deg === 180
          ? `${cap} forms a straight diameter (180&deg; = 1/2 of the circle). 1/2 of ${total} = <b>${ans} students</b>.`
          : `${cap} is marked with a right angle (90&deg; = 1/4 of the circle). 1/4 of ${total} = <b>${ans} students</b>.`;
        return {
          promptHtml: `<p class="q-text">The pie chart shows the favourite colours of ${total} students. How many students selected ${colour}?</p>`,
          diagramHtml: `<svg viewBox="0 0 176 164" width="166" height="154" aria-label="Pie chart of favourite colours">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${svgInner}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — ${solReason}`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'children',
      syllabusObj: [180, 179],
      variants: [
        [5, 3, 2, 2, 'vanilla'], [6, 4, 3, 2, 'vanilla'], [5, 4, 3, 3, 'strawberry'],
        [6, 2, 4, 2, 'chocolate'], [4, 5, 3, 4, 'vanilla'], [5, 3, 4, 5, 'vanilla'],
        [7, 4, 2, 3, 'chocolate'], [6, 5, 3, 4, 'strawberry'], [4, 3, 5, 2, 'vanilla'],
        [5, 6, 2, 3, 'strawberry'], [6, 3, 4, 5, 'chocolate'], [7, 5, 3, 2, 'vanilla'],
        [4, 2, 6, 3, 'vanilla'], [5, 4, 2, 6, 'strawberry'], [6, 4, 5, 3, 'chocolate'],
        [3, 5, 4, 4, 'vanilla'], [2, 3, 4, 2, 'chocolate'], [2, 3, 6, 4, 'vanilla'],
        [2, 4, 3, 6, 'strawberry'], [2, 4, 6, 8, 'chocolate'], [2, 5, 3, 3, 'vanilla'],
        [2, 5, 6, 5, 'strawberry'], [2, 6, 3, 7, 'chocolate'], [2, 6, 5, 2, 'vanilla'],
        [2, 7, 3, 4, 'strawberry'], [2, 7, 5, 6, 'chocolate'], [3, 2, 4, 8, 'vanilla'],
        [3, 2, 6, 3, 'strawberry'], [3, 4, 2, 5, 'chocolate'], [3, 4, 6, 7, 'vanilla'],
        [3, 5, 2, 2, 'strawberry'], [3, 5, 6, 4, 'chocolate'], [3, 6, 2, 6, 'vanilla'],
        [3, 6, 5, 8, 'strawberry'], [3, 7, 2, 3, 'chocolate'], [3, 7, 5, 5, 'vanilla'],
        [4, 2, 3, 7, 'strawberry'], [4, 2, 6, 2, 'chocolate'], [4, 3, 2, 4, 'vanilla'],
        [4, 3, 6, 6, 'strawberry'], [4, 5, 2, 8, 'chocolate'], [4, 5, 6, 3, 'vanilla'],
        [4, 6, 2, 5, 'strawberry'], [4, 6, 5, 7, 'chocolate'], [4, 7, 2, 2, 'vanilla'],
        [4, 7, 5, 4, 'strawberry'], [5, 2, 3, 6, 'chocolate'], [5, 2, 6, 8, 'vanilla'],
        [5, 3, 2, 3, 'strawberry'], [5, 3, 6, 5, 'chocolate'], [5, 4, 2, 7, 'vanilla'],
        [5, 4, 6, 2, 'strawberry'], [5, 6, 2, 4, 'chocolate'], [5, 6, 4, 6, 'vanilla'],
        [5, 7, 2, 8, 'strawberry'], [5, 7, 4, 3, 'chocolate'], [6, 2, 3, 5, 'vanilla'],
        [6, 2, 5, 7, 'strawberry'], [6, 3, 2, 2, 'chocolate'], [6, 3, 5, 4, 'vanilla'],
        [6, 4, 2, 6, 'strawberry'],
      ],
      render([choc, straw, van, scale, ask]) {
        const map = { chocolate: choc, strawberry: straw, vanilla: van };
        const ans = map[ask] * scale;
        const cone = (x, y) => `<path d="M${x},${y - 7} C${x - 7},${y - 7} ${x - 7},${y + 1} ${x - 4},${y + 1} L${x},${y + 10} L${x + 4},${y + 1} C${x + 7},${y + 1} ${x + 7},${y - 7} ${x},${y - 7} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        const row = (lbl, cnt, idx) => {
          const y = 30 + idx * 32;
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += cone(126 + i * 26, y + 15);
          return `<rect x="6" y="${y}" width="102" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <rect x="108" y="${y}" width="212" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="16" y="${y + 21}" font-family="Times New Roman, serif" font-size="13.5">${lbl}</text>${icons}`;
        };
        return {
          promptHtml: `<p class="q-text">The pictograph shows the ice cream flavours chosen by a group of children.</p>`,
          diagramHtml: `<svg viewBox="0 0 326 134" width="316" height="130" aria-label="Ice cream pictograph">
            <rect x="6" y="4" width="102" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
            <rect x="108" y="4" width="212" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
            <text x="57" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Flavour</text>
            <text x="214" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Number of children</text>
            ${row('Chocolate', choc, 0)}${row('Strawberry', straw, 1)}${row('Vanilla', van, 2)}
          </svg><p class="q-text" style="margin-top:6px;">If <svg viewBox="0 0 20 22" width="16" height="18" style="vertical-align:middle;">${cone(10, 10)}</svg> represents ${scale} children, how many children chose ${ask} ice cream?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} children</b> — ${ask[0].toUpperCase() + ask.slice(1)} has ${map[ask]} cones &times; ${scale} children per cone = <b>${ans} children</b>.`,
        };
      },
    },
    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57, 55],
      variants: [
        [1, 1, 2, 3, 4], [2, 1, 2, 3, 4], [1, 1, 3, 5, 6], [2, 2, 3, 5, 6],
        [1, 3, 4, 5, 8], [2, 1, 4, 7, 8], [3, 1, 2, 5, 8], [1, 2, 5, 7, 10],
        [2, 3, 5, 9, 10], [1, 3, 4, 1, 2], [2, 5, 6, 1, 3], [3, 2, 3, 5, 6],
        [1, 5, 8, 3, 4], [2, 7, 10, 3, 5], [3, 3, 4, 7, 8], [1, 4, 5, 3, 10],
        [1, 1, 2, 2, 3], [1, 1, 2, 7, 12], [1, 2, 3, 2, 5], [1, 2, 3, 11, 12],
        [1, 3, 4, 2, 5], [1, 3, 4, 9, 10], [1, 3, 5, 1, 2], [1, 4, 5, 3, 4],
        [1, 5, 6, 1, 4], [1, 3, 8, 2, 3], [1, 5, 8, 7, 12], [1, 7, 8, 5, 12],
        [1, 7, 10, 4, 5], [1, 5, 12, 3, 4], [1, 7, 12, 7, 8], [1, 11, 12, 3, 8],
        [2, 1, 2, 7, 8], [2, 1, 3, 11, 12], [2, 2, 3, 7, 8], [2, 3, 4, 1, 2],
        [2, 3, 4, 7, 8], [2, 2, 5, 3, 4], [2, 4, 5, 1, 3], [2, 5, 6, 1, 2],
        [2, 5, 6, 7, 12], [2, 5, 8, 3, 4], [2, 7, 8, 3, 4], [2, 7, 10, 3, 4],
        [2, 9, 10, 3, 5], [2, 7, 12, 3, 4], [2, 11, 12, 1, 6], [3, 1, 2, 4, 5],
        [3, 1, 3, 4, 5], [3, 1, 4, 7, 8], [3, 3, 4, 5, 6], [3, 3, 4, 11, 12],
        [3, 3, 5, 7, 10], [3, 4, 5, 9, 10], [3, 5, 6, 5, 8], [3, 3, 8, 11, 12],
        [3, 7, 8, 1, 3], [3, 3, 10, 3, 4], [3, 9, 10, 3, 4], [3, 5, 12, 7, 8],
        [3, 11, 12, 2, 3],
      ],
      render([w1, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = (w1 * d1 + n1) * d2 + n2 * d1;
        const den = d1 * d2;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const ww = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${ww}` : `${ww} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate the sum of ${S.mixed(w1, n1, d1)} and ${S.frac(n2, d2)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to common denominator ${den / gcd(d1, d2)}: ${w1} ${n1}/${d1} + ${n2}/${d2} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        ['Kwesi', 6, 8, 7, 3, 'red'], ['Asha', 5, 7, 4, 4, 'red'], ['Devon', 4, 6, 5, 5, 'red'],
        ['Nia', 8, 6, 7, 3, 'red'], ['Tariq', 9, 5, 8, 5, 'red'], ['Maya', 6, 9, 10, 5, 'red'],
        ['Liam', 4, 8, 3, 9, 'green'], ['Ria', 5, 6, 4, 9, 'green'], ['Sam', 7, 10, 4, 4, 'green'],
        ['Zara', 3, 4, 8, 5, 'blue'], ['Kyle', 6, 4, 9, 5, 'blue'], ['Priya', 5, 7, 6, 6, 'white'],
        ['Andre', 10, 8, 7, 5, 'red'], ['Chloe', 7, 8, 9, 8, 'green'], ['Omari', 3, 5, 6, 4, 'blue'],
        ['Tessa', 9, 7, 6, 8, 'red'], ['Jeremy', 2, 3, 4, 7, 'red'], ['Amina', 2, 6, 6, 2, 'blue'],
        ['Kyle', 2, 4, 3, 7, 'red'], ['Nia', 4, 5, 5, 2, 'white'], ['Sam', 6, 6, 2, 2, 'blue'],
        ['Tessa', 6, 4, 4, 2, 'red'], ['Omari', 6, 2, 6, 2, 'blue'], ['Anika', 6, 5, 3, 2, 'red'],
        ['Noah', 3, 6, 5, 2, 'white'], ['Leah', 3, 4, 2, 7, 'green'], ['Kwesi', 4, 6, 4, 2, 'blue'],
        ['Shreya', 4, 4, 6, 2, 'red'], ['Gary', 2, 3, 4, 9, 'red'], ['Kira', 7, 5, 4, 2, 'blue'],
        ['Kevon', 2, 4, 3, 9, 'green'], ['Talia', 7, 6, 3, 2, 'white'], ['Darius', 6, 2, 3, 7, 'green'],
        ['Sasha', 5, 4, 3, 6, 'white'], ['Caleb', 4, 6, 3, 5, 'green'], ['Elena', 3, 2, 3, 10, 'white'],
        ['Micah', 2, 4, 3, 9, 'green'], ['Hana', 7, 6, 3, 2, 'white'], ['Jaden', 6, 2, 3, 7, 'green'],
        ['Keisha', 5, 4, 3, 6, 'white'], ['Tyrese', 4, 6, 3, 5, 'green'], ['Renee', 3, 2, 3, 10, 'white'],
        ['Nikhil', 2, 4, 3, 9, 'green'], ['Farah', 7, 6, 3, 2, 'white'], ['Ravi', 6, 2, 3, 7, 'green'],
        ['Jada', 5, 4, 3, 8, 'green'], ['Shane', 6, 3, 2, 9, 'red'], ['Mila', 5, 5, 2, 8, 'blue'],
        ['Gavin', 4, 7, 2, 7, 'red'], ['Celine', 3, 3, 2, 12, 'blue'], ['Kieran', 2, 5, 2, 11, 'red'],
        ['Arielle', 7, 7, 2, 4, 'blue'], ['Malik', 6, 3, 2, 9, 'red'], ['Brianna', 5, 5, 2, 8, 'blue'],
        ['Stefan', 4, 7, 2, 7, 'red'], ['Naomi', 3, 3, 2, 12, 'blue'], ['Dillon', 2, 5, 2, 11, 'red'],
        ['Kendra', 7, 7, 2, 4, 'blue'], ['Aaron', 6, 3, 2, 9, 'red'], ['Simran', 5, 5, 2, 8, 'blue'],
        ['Brent', 4, 7, 2, 7, 'red'],
      ],
      render([name, r, g, b, w, ask]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const map = { red: r, green: g, blue: b, white: w };
        const part = map[ask];
        const total = r + g + b + w;
        const d = gcd(part, total);
        const rn = part / d, rd = total / d;
        const poss = ['Billy','Devon','Kevin','Rohan','Tariq','Liam','Andre','Marcus','Jeremy','Kyle','Sam','Omari','Noah','Kwesi','Gary','Kevon','Darius','Caleb','Micah','Jaden','Tyrese','Nikhil','Ravi','Shane','Gavin','Kieran','Malik','Stefan','Dillon','Aaron','Brent','Trevor'].includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} has ${r} red, ${g} green, ${b} blue and ${w} white spinners. What FRACTION of ${poss} spinners is ${ask}?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Total spinners = ${r} + ${g} + ${b} + ${w} = ${total}. Fraction ${ask} = ${part}/${total} = <b>${rn}/${rd}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Top-right circle (A):' },
        { key: 'b', label: 'Bottom-left circle (B):' },
      ],
      syllabusObj: [38, 43],
      variants: [
        [8, 3, 4, 1, 5, 9, 6, 7, 2], [9, 4, 5, 2, 6, 10, 7, 8, 3], [10, 5, 6, 3, 7, 11, 8, 9, 4],
        [11, 6, 7, 4, 8, 12, 9, 10, 5], [12, 7, 8, 5, 9, 13, 10, 11, 6], [16, 6, 8, 2, 10, 18, 12, 14, 4],
        [13, 8, 9, 6, 10, 14, 11, 12, 7], [14, 9, 10, 7, 11, 15, 12, 13, 8], [15, 10, 11, 8, 12, 16, 13, 14, 9],
        [6, 1, 8, 7, 5, 3, 2, 9, 4], [4, 9, 2, 3, 5, 7, 8, 1, 6], [2, 7, 6, 9, 5, 1, 4, 3, 8],
        [17, 12, 13, 10, 14, 18, 15, 16, 11], [24, 9, 12, 3, 15, 27, 18, 21, 6], [7, 2, 9, 8, 6, 4, 3, 10, 5],
        [5, 10, 3, 4, 6, 8, 9, 2, 7], [8, 1, 6, 3, 5, 7, 4, 9, 2], [10, 3, 8, 5, 7, 9, 6, 11, 4],
        [12, 5, 10, 7, 9, 11, 8, 13, 6], [14, 7, 12, 9, 11, 13, 10, 15, 8], [16, 9, 14, 11, 13, 15, 12, 17, 10],
        [9, 4, 11, 10, 8, 6, 5, 12, 7], [11, 6, 13, 12, 10, 8, 7, 14, 9], [13, 8, 15, 14, 12, 10, 9, 16, 11],
        [10, 1, 7, 3, 6, 9, 5, 11, 2], [12, 3, 9, 5, 8, 11, 7, 13, 4], [14, 5, 11, 7, 10, 13, 9, 15, 6],
        [16, 7, 13, 9, 12, 15, 11, 17, 8], [18, 9, 15, 11, 14, 17, 13, 19, 10], [8, 2, 11, 10, 7, 4, 3, 12, 6],
        [10, 4, 13, 12, 9, 6, 5, 14, 8], [12, 6, 15, 14, 11, 8, 7, 16, 10], [14, 8, 17, 16, 13, 10, 9, 18, 12],
        [9, 1, 8, 5, 6, 7, 4, 11, 3], [11, 3, 10, 7, 8, 9, 6, 13, 5], [13, 5, 12, 9, 10, 11, 8, 15, 7],
        [15, 7, 14, 11, 12, 13, 10, 17, 9], [17, 9, 16, 13, 14, 15, 12, 19, 11], [9, 2, 10, 8, 7, 6, 4, 12, 5],
        [11, 4, 12, 10, 9, 8, 6, 14, 7], [13, 6, 14, 12, 11, 10, 8, 16, 9], [15, 8, 16, 14, 13, 12, 10, 18, 11],
        [13, 1, 10, 5, 8, 11, 6, 15, 3], [15, 3, 12, 7, 10, 13, 8, 17, 5], [17, 5, 14, 9, 12, 15, 10, 19, 7],
        [19, 7, 16, 11, 14, 17, 12, 21, 9], [21, 9, 18, 13, 16, 19, 14, 23, 11], [11, 2, 14, 12, 9, 6, 4, 16, 7],
        [13, 4, 16, 14, 11, 8, 6, 18, 9], [15, 6, 18, 16, 13, 10, 8, 20, 11], [17, 8, 20, 18, 15, 12, 10, 22, 13],
        [12, 1, 11, 7, 8, 9, 5, 15, 4], [14, 3, 13, 9, 10, 11, 7, 17, 6], [16, 5, 15, 11, 12, 13, 9, 19, 8],
        [18, 7, 17, 13, 14, 15, 11, 21, 10], [20, 9, 19, 15, 16, 17, 13, 23, 12], [12, 2, 13, 10, 9, 8, 5, 16, 6],
        [14, 4, 15, 12, 11, 10, 7, 18, 8], [16, 6, 17, 14, 13, 12, 9, 20, 10], [18, 8, 19, 16, 15, 14, 11, 22, 12],
        [14, 1, 12, 7, 9, 11, 6, 17, 4],
      ],
      render(g) {
        const magic = g[3] + g[4] + g[5];
        const circles = g.map((val, i) => {
          const r = Math.floor(i / 3), c = i % 3;
          const cx = 36 + c * 68, cy = 28 + r * 50;
          const lbl = i === 2 ? 'A' : i === 6 ? 'B' : String(val);
          const style = (i === 2 || i === 6) ? 'fill="#94a3b8" font-style="italic"' : 'fill="#111" font-weight="700"';
          return `<circle cx="${cx}" cy="${cy}" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" ${style}>${lbl}</text>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">The numbers in the circles below add up to the same total vertically, horizontally and diagonally. Fill in the 2 missing numbers.</p>`,
          diagramHtml: `<svg viewBox="0 0 208 156" width="198" height="148" aria-label="Magic square circles">${circles}</svg>`,
          answer: { a: g[2], b: g[6] },
          solutionHtml: `<b>Answer: Top-right (A) = ${g[2]}, Bottom-left (B) = ${g[6]}</b> — Middle row sum = ${g[3]} + ${g[4]} + ${g[5]} = ${magic}. So A = ${magic} &minus; (${g[0]} + ${g[1]}) = <b>${g[2]}</b> and B = ${magic} &minus; (${g[7]} + ${g[8]}) = <b>${g[6]}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [43, 31],
      variants: [
        [17, 24], [19, 25], [21, 28], [15, 18],
        [23, 31], [16, 20], [25, 34], [18, 22],
        [20, 27], [22, 29], [24, 33], [14, 19],
        [26, 35], [28, 37], [30, 42], [27, 36],
        [12, 15], [13, 18], [15, 9], [16, 25],
        [17, 22], [17, 28], [18, 27], [19, 22],
        [19, 13], [20, 12], [21, 17], [22, 27],
        [22, 33], [23, 32], [24, 27], [24, 18],
        [25, 32], [25, 17], [26, 22], [27, 32],
        [27, 38], [29, 32], [29, 23], [30, 37],
        [30, 22], [31, 27], [32, 37], [32, 43],
        [33, 42], [34, 37], [34, 28], [35, 42],
        [35, 27], [36, 32], [37, 42], [37, 48],
        [38, 47], [39, 42], [39, 33], [40, 47],
        [40, 32], [41, 37], [42, 47], [42, 53],
        [43, 52],
      ],
      render([halfSum, one]) {
        const sum = halfSum * 2;
        const ans = sum - one;
        return {
          promptHtml: `<p class="q-text">Half the sum of two numbers is ${halfSum}. One of the numbers is ${one}. What is the other number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Sum of the two numbers = ${halfSum} &times; 2 = ${sum}. Other number = ${sum} &minus; ${one} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [98, 25],
      variants: [
        ['Mrs Roberts', 2, 3, 96], ['Mrs Ali', 3, 4, 84], ['Mr Singh', 2, 5, 85],
        ['Ms Gomez', 4, 3, 72], ['Mrs Charles', 3, 2, 64], ['Mr Peters', 5, 4, 92],
        ['Ms Ramkissoon', 2, 3, 78], ['Mrs Joseph', 4, 5, 95], ['Mr Baptiste', 3, 5, 90],
        ['Ms Thomas', 5, 3, 81], ['Mrs Khan', 2, 4, 100], ['Mr Lewis', 3, 4, 108],
        ['Ms Henry', 4, 3, 90], ['Mrs Mohammed', 2, 5, 115], ['Mr Grant', 5, 2, 74],
        ['Ms Edwards', 3, 2, 86], ['Mrs Maharaj', 4, 2, 28], ['Mr Persad', 5, 3, 51],
        ['Ms Williams', 6, 4, 80], ['Mrs Clarke', 2, 5, 115], ['Mr Alexander', 3, 6, 156],
        ['Ms Daniel', 4, 2, 58], ['Mrs Francis', 5, 3, 96], ['Mr George', 6, 4, 140],
        ['Ms James', 2, 5, 70], ['Mrs Phillip', 3, 6, 102], ['Mr Richards', 4, 2, 40],
        ['Ms Samuel', 5, 3, 69], ['Mrs Wilson', 6, 4, 104], ['Mr Brown', 2, 5, 145],
        ['Ms Davis', 3, 6, 192], ['Mrs Garcia', 4, 2, 70], ['Mr Hernandez', 5, 3, 42],
        ['Ms Lopez', 6, 4, 68], ['Mrs Martinez', 2, 5, 100], ['Mr Nelson', 3, 6, 138],
        ['Ms Ortiz', 4, 2, 52], ['Mrs Patel', 5, 3, 87], ['Mr Quinn', 6, 4, 128],
        ['Ms Reid', 2, 5, 175], ['Mrs Scott', 3, 6, 84], ['Mr Taylor', 4, 2, 34],
        ['Ms Vance', 5, 3, 60], ['Mrs Walker', 6, 4, 92], ['Mr Young', 2, 5, 130],
        ['Ms Adams', 3, 6, 174], ['Mrs Baker', 4, 2, 64], ['Mr Campbell', 5, 3, 105],
        ['Ms Dixon', 6, 4, 56], ['Mrs Evans', 2, 5, 85], ['Mr Foster', 3, 6, 120],
        ['Ms Green', 4, 2, 46], ['Mrs Hall', 5, 3, 78], ['Mr King', 6, 4, 116],
        ['Ms Morgan', 2, 5, 160], ['Mrs Parker', 3, 6, 210], ['Mr Ross', 4, 2, 28],
        ['Ms Stewart', 5, 3, 51], ['Mrs Turner', 6, 4, 80], ['Mr Ward', 2, 5, 115],
        ['Ms Wright', 3, 6, 156],
      ],
      render([teacher, bisc, sand, totalSand]) {
        const boxes = totalSand / sand;
        const ans = boxes * bisc;
        const pro = teacher.startsWith('Mr ') ? 'he' : 'she';
        const poss = teacher.startsWith('Mr ') ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${teacher} packs lunch for the pupils in ${poss} class. In every lunch box ${pro} puts ${bisc} chocolate biscuits and ${sand} sandwiches. Altogether ${pro} uses ${totalSand} sandwiches. How many chocolate biscuits does ${pro} use?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number of lunch boxes = ${totalSand} &divide; ${sand} = ${boxes}. Chocolate biscuits = ${boxes} &times; ${bisc} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Daily food intake:', unit: 'g' },
        { key: 'b', label: '(b) Fraction eaten by midday:' },
      ],
      syllabusObj: [89, 94],
      variants: [
        ['Grace', 35, 20, 4], ['Amina', 25, 24, 2], ['Devon', 40, 25, 3], ['Priya', 30, 30, 5],
        ['Kevin', 20, 40, 3], ['Sita', 45, 20, 4], ['Rohan', 15, 40, 2], ['Maya', 25, 32, 5],
        ['Tariq', 35, 40, 6], ['Zara', 30, 20, 4], ['Liam', 40, 30, 5], ['Nia', 50, 18, 4],
        ['Andre', 20, 35, 3], ['Chloe', 25, 36, 5], ['Omari', 30, 40, 7], ['Ria', 45, 40, 7],
        ['Jeremy', 15, 40, 2], ['Amina', 15, 60, 3], ['Kyle', 15, 80, 4], ['Nia', 20, 20, 3],
        ['Sam', 20, 25, 3], ['Tessa', 20, 30, 3], ['Omari', 20, 35, 3], ['Anika', 20, 40, 3],
        ['Noah', 20, 45, 3], ['Leah', 20, 50, 3], ['Kwesi', 20, 60, 2], ['Shreya', 20, 80, 13],
        ['Gary', 25, 16, 2], ['Kira', 25, 20, 3], ['Kevon', 25, 24, 4], ['Talia', 25, 28, 2],
        ['Darius', 25, 32, 6], ['Sasha', 25, 36, 5], ['Caleb', 25, 40, 4], ['Elena', 25, 44, 3],
        ['Micah', 25, 48, 2], ['Hana', 25, 60, 10], ['Jaden', 25, 80, 6], ['Keisha', 30, 20, 5],
        ['Tyrese', 30, 30, 5], ['Renee', 30, 40, 7], ['Nikhil', 30, 50, 2], ['Farah', 30, 60, 13],
        ['Ravi', 30, 80, 8], ['Jada', 35, 20, 6], ['Shane', 35, 40, 8], ['Mila', 35, 60, 14],
        ['Gavin', 35, 80, 8], ['Celine', 40, 20, 5], ['Kieran', 40, 25, 4], ['Arielle', 40, 30, 7],
        ['Malik', 40, 35, 2], ['Brianna', 40, 40, 11], ['Stefan', 40, 45, 8], ['Naomi', 40, 50, 5],
        ['Dillon', 40, 60, 20], ['Kendra', 45, 20, 8], ['Aaron', 45, 40, 12], ['Simran', 45, 60, 20],
        ['Brent', 50, 12, 2],
      ],
      render([name, pct, wt, midday]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const intake = (pct * wt) / 100;
        const g = gcd(midday, intake);
        const fn = midday / g, fd = intake / g;
        return {
          promptHtml: `<p class="q-text">${name}'s grasshopper eats ${pct}% of its weight in food a day. The grasshopper weighs ${wt.toFixed(1)} g.</p>
            <p class="q-text">(a) Calculate the grasshopper's daily food intake. <i>(2 marks)</i></p>
            <p class="q-text">(b) If by midday the grasshopper eats ${midday} g of food, what FRACTION of its daily food intake does it eat? <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 220 74" width="205" height="69" aria-label="Grasshopper">
            <ellipse cx="95" cy="40" rx="58" ry="11" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <ellipse cx="164" cy="36" rx="14" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="170" cy="33" r="2.2" fill="#111"/>
            <path d="M174,28 Q186,16 198,10 M176,32 Q190,22 204,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <path d="M40,36 L142,32 L132,44 L38,44 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
            <polyline points="118,46 92,16 132,64 142,64" fill="none" stroke="#111" stroke-width="1.8"/>
            <polyline points="136,46 144,64 152,64" fill="none" stroke="#111" stroke-width="1.3"/>
            <polyline points="154,45 162,64 170,64" fill="none" stroke="#111" stroke-width="1.3"/>
          </svg>`,
          answer: { a: intake, b: { str: `${fn}/${fd}`, dec: fn / fd } },
          solutionHtml: `<b>(a) ${intake} g</b> — ${pct}% of ${wt} g = (${pct}/100) &times; ${wt} = <b>${intake} g</b>.<br>
            <b>(b) ${fn}/${fd}</b> — ${midday}/${intake}${g > 1 ? ` = <b>${fn}/${fd}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', unit: 'kg',
      syllabusObj: [87, 82],
      variants: [
        [3.75, 2.5, 10], [2.45, 3.2, 10], [4.25, 1.8, 10], [3.6, 2.85, 10],
        [1.75, 2.4, 8], [2.65, 1.9, 8], [3.15, 2.75, 10], [4.5, 2.35, 12],
        [3.85, 4.2, 12], [2.25, 3.65, 9], [1.95, 2.55, 7], [4.15, 3.4, 10],
        [5.25, 2.9, 12], [2.8, 3.45, 10], [3.35, 2.25, 8], [4.75, 3.6, 15],
        [1.15, 1.3, 7], [1.5, 1.75, 8], [1.85, 2.2, 9], [2.2, 2.65, 10],
        [2.55, 3.1, 11], [2.9, 3.55, 12], [3.25, 4, 13], [3.6, 4.45, 14],
        [3.95, 4.9, 15], [4.3, 5.35, 16], [4.65, 5.8, 17], [5, 6.25, 18],
        [5.35, 6.7, 19], [5.7, 7.15, 20], [3.11, 2.28, 7], [3.04, 1.97, 8],
        [2.97, 1.66, 9], [2.9, 1.35, 10], [2.83, 5.22, 11], [2.76, 5.29, 12],
        [2.69, 5.36, 13], [2.62, 5.43, 14], [2.55, 5.5, 15], [2.48, 5.57, 16],
        [2.41, 5.64, 17], [2.34, 5.71, 18], [2.27, 5.78, 19], [2.2, 5.85, 20],
        [2.13, 3.26, 7], [1.22, 2.19, 8], [4.09, 1.12, 9], [3.6, 3.85, 10],
        [3.11, 3.16, 11], [2.62, 2.47, 12], [2.13, 1.78, 13], [1.64, 1.09, 14],
        [1.15, 6.1, 15], [7.38, 5.79, 16], [7.31, 5.48, 17], [7.24, 5.17, 18],
        [7.17, 4.86, 19], [7.1, 4.55, 20], [4.09, 1.58, 7], [2.76, 2.41, 8],
        [1.43, 4, 9],
      ],
      render([bread, cakes, bag]) {
        const used = Number((bread + cakes).toFixed(2));
        const ans = Number((bag - used).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Mother used ${bread} kg of flour to make bread and ${cakes} kg to make cakes. How much flour is left from a ${bag} kg bag of flour?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — Total used = ${bread} + ${cakes} = ${used} kg. Flour left = ${bag} &minus; ${used} = <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [99, 31],
      variants: [
        [75, 5], [90, 5], [60, 4], [105, 10],
        [120, 8], [84, 6], [96, 7], [150, 15],
        [69, 4], [114, 9], [135, 10], [108, 6],
        [126, 12], [81, 5], [165, 15], [99, 8],
        [54, 4], [96, 4], [138, 4], [180, 4],
        [78, 5], [120, 5], [162, 5], [60, 6],
        [102, 6], [144, 6], [186, 6], [84, 7],
        [126, 7], [168, 7], [66, 8], [108, 8],
        [150, 8], [192, 8], [90, 9], [132, 9],
        [174, 9], [72, 10], [114, 10], [156, 10],
        [198, 10], [99, 12], [141, 12], [183, 12],
        [84, 14], [126, 14], [168, 14], [210, 14],
        [108, 15], [192, 15], [90, 16], [132, 16],
        [174, 16], [216, 16], [117, 18], [159, 18],
        [201, 18], [102, 20], [144, 20], [186, 20],
        [228, 20],
      ],
      render([total, diff]) {
        const third = (total - 3 * diff) / 3;
        const second = third + diff;
        const first = second + diff;
        return {
          promptHtml: `<p class="q-text">$${total} is shared among 3 winners. The first place winner gets $${diff} more than the second place winner. The second place winner gets $${diff} more than the third place winner.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 78" width="168" height="73" aria-label="Winner podium">
            <polygon points="18,70 18,34 66,34 66,12 114,12 114,48 162,48 162,70" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="42" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">2nd</text>
            <text x="90" y="30" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">1st</text>
            <text x="138" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">3rd</text>
          </svg><p class="q-text" style="margin-top:4px;">How much does the first place winner get?</p>`,
          answer: first,
          solutionHtml: `<b>Answer: $${first}</b> — Remove the extra shares ($${diff} + $${2 * diff} = $${3 * diff}): $${total} &minus; $${3 * diff} = $${total - 3 * diff}. 3rd gets $${total - 3 * diff} &divide; 3 = $${third}; 2nd gets $${second}; 1st gets <b>$${first}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [150, 148],
      variants: [
        [12, 8, 9], [11, 7, 9], [14, 6, 9], [15, 7, 10],
        [10, 6, 8], [16, 5, 9], [13, 8, 10], [12, 9, 10],
        [14, 8, 11], [15, 6, 10], [18, 5, 9], [11, 9, 10],
        [16, 7, 10], [13, 6, 9], [17, 6, 10], [14, 9, 11],
        [8, 5, 6], [7, 4, 6], [10, 4, 6], [8, 4, 6],
        [11, 4, 6], [8, 6, 7], [13, 4, 6], [9, 5, 7],
        [10, 5, 7], [11, 4, 7], [11, 5, 7], [9, 6, 8],
        [13, 4, 7], [10, 5, 8], [14, 4, 7], [11, 5, 8],
        [10, 7, 8], [12, 5, 8], [11, 7, 8], [14, 4, 8],
        [13, 5, 8], [10, 7, 9], [14, 5, 8], [11, 6, 9],
        [16, 5, 8], [12, 6, 9], [12, 7, 9], [13, 7, 9],
        [15, 5, 9], [15, 6, 9], [17, 4, 9], [17, 5, 9],
        [12, 8, 10], [14, 6, 10], [13, 10, 11], [17, 5, 10],
        [15, 9, 11], [12, 9, 11], [17, 8, 11], [13, 9, 11],
        [19, 7, 11], [15, 7, 11], [15, 10, 12], [16, 7, 11],
        [17, 9, 12],
      ],
      render([rw, rh, ss]) {
        const areaR = rw * rh, areaS = ss * ss;
        const win = areaR > areaS ? 'R' : 'S';
        const accepted = win === 'R' ? ['R', 'rectangle', 'rectangle r', 'shape r'] : ['S', 'square', 'square s', 'shape s'];
        return {
          promptHtml: `<p class="q-text">Below are diagrams of a rectangle, R and a square, S.</p>`,
          diagramHtml: `<svg viewBox="0 0 330 124" width="315" height="118" aria-label="Rectangle R and Square S">
            <rect x="18" y="28" width="136" height="62" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="86" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rw} cm</text>
            <text x="162" y="63" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rh} cm</text>
            <text x="86" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">R</text>
            <rect x="220" y="26" width="88" height="88" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="264" y="19" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ss} cm</text>
            <text x="264" y="75" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">S</text>
          </svg><p class="q-text" style="margin-top:4px;">Which shape has the GREATER area? Show how you arrived at your answer.</p>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${win}</b> — Area of R = ${rw} &times; ${rh} = ${areaR} cm&sup2;. Area of S = ${ss} &times; ${ss} = ${areaS} cm&sup2;. Since ${Math.max(areaR, areaS)} &gt; ${Math.min(areaR, areaS)}, shape <b>${win}</b> has the greater area.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'm', label: 'Metres:', unit: 'm' },
        { key: 'cm', label: 'Centimetres:', unit: 'cm' },
      ],
      syllabusObj: [136, 134],
      variants: [
        [26, 54, 6, 67], [34, 42, 8, 75], [29, 35, 12, 68], [41, 28, 15, 59],
        [18, 46, 7, 83], [52, 19, 14, 64], [37, 33, 9, 78], [45, 25, 16, 87],
        [23, 41, 8, 92], [31, 52, 13, 86], [48, 14, 19, 55], [27, 38, 11, 79],
        [39, 22, 17, 65], [56, 47, 28, 89], [33, 16, 14, 48], [44, 31, 18, 74],
        [18, 11, 5, 25], [25, 22, 10, 49], [32, 33, 15, 73], [39, 44, 20, 60],
        [46, 11, 25, 77], [53, 22, 30, 42], [60, 33, 35, 77], [67, 44, 40, 75],
        [74, 11, 45, 59], [81, 22, 50, 94], [23, 33, 21, 81], [30, 44, 12, 90],
        [37, 11, 34, 41], [44, 22, 32, 87], [51, 33, 30, 85], [58, 44, 28, 68],
        [65, 11, 26, 93], [72, 22, 24, 80], [79, 33, 22, 89], [21, 44, 10, 83],
        [28, 11, 17, 75], [35, 22, 23, 73], [42, 33, 7, 93], [49, 44, 34, 61],
        [56, 11, 25, 57], [63, 22, 16, 66], [70, 33, 7, 49], [77, 44, 69, 76],
        [19, 11, 15, 39], [26, 22, 10, 59], [33, 33, 20, 53], [40, 44, 24, 91],
        [47, 11, 42, 91], [54, 22, 26, 52], [61, 33, 10, 57], [68, 44, 56, 69],
        [75, 11, 47, 73], [82, 22, 38, 45], [24, 33, 15, 61], [31, 44, 25, 84],
        [38, 11, 13, 55], [45, 22, 15, 38], [52, 33, 31, 65], [59, 44, 8, 62],
        [66, 11, 45, 37],
      ],
      render([m1, c1, m2, c2]) {
        const tot = (m1 * 100 + c1) - (m2 * 100 + c2);
        const am = Math.floor(tot / 100), ac = tot % 100;
        return {
          promptHtml: `<p class="q-text">Calculate</p>
            <table style="margin:6px 0 8px 34px;border-collapse:collapse;font-family:'Times New Roman',serif;font-size:16px;text-align:right;">
              <tr><th style="padding:2px 14px;font-weight:700;">m</th><th style="padding:2px 14px;font-weight:700;">cm</th></tr>
              <tr><td style="padding:2px 14px;">${m1}</td><td style="padding:2px 14px;">${String(c1).padStart(2, '0')}</td></tr>
              <tr style="border-bottom:1.5px solid #111;"><td style="padding:2px 14px;">&minus; ${m2}</td><td style="padding:2px 14px;">${String(c2).padStart(2, '0')}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { m: am, cm: ac },
          solutionHtml: `<b>Answer: ${am} m ${ac} cm</b> — Borrow 1 m (= 100 cm): ${m1 - 1} m ${c1 + 100} cm &minus; ${m2} m ${c2} cm = <b>${am} m ${ac} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        [20, 150], [25, 160], [10, 180], [15, 200],
        [20, 225], [25, 240], [30, 150], [10, 250],
        [20, 175], [15, 160], [25, 120], [30, 200],
        [20, 140], [15, 240], [25, 280], [30, 180],
        [5, 80], [5, 120], [5, 160], [5, 200],
        [5, 240], [5, 280], [5, 320], [5, 360],
        [5, 400], [5, 440], [5, 480], [10, 100],
        [10, 140], [10, 220], [10, 260], [10, 300],
        [10, 340], [10, 380], [10, 420], [10, 460],
        [15, 80], [15, 120], [15, 280], [15, 320],
        [15, 360], [15, 400], [15, 440], [15, 480],
        [20, 100], [20, 180], [20, 220], [20, 260],
        [20, 300], [20, 340], [20, 380], [20, 420],
        [20, 460], [25, 80], [25, 200], [25, 320],
        [25, 360], [25, 400], [25, 440], [25, 480],
        [30, 100],
      ],
      render([pct, price]) {
        const disc = (pct * price) / 100;
        const ans = price - disc;
        return {
          promptHtml: `<p class="q-text">A store offers ${pct}% discount on all items. Calculate the price a customer will pay for the pants advertised in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 186 138" width="174" height="130" aria-label="Pants priced at $${price}">
            <polygon points="36,12 96,12 108,128 76,128 66,52 56,128 24,128" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="36" y1="20" x2="96" y2="20" stroke="#111" stroke-width="1"/>
            <line x1="66" y1="20" x2="66" y2="44" stroke="#111" stroke-width="1"/>
            <line x1="90" y1="22" x2="112" y2="44" stroke="#111" stroke-width="1.1"/>
            <rect x="112" y="34" width="60" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="142" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${price}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Discount = ${pct}% of $${price} = $${disc}. Sale price = $${price} &minus; $${disc} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Frank’s wages ($):', prefix: '$' },
        { key: 'b', label: 'John’s days:' },
        { key: 'c', label: 'James’ rate per day ($):', prefix: '$' },
      ],
      syllabusObj: [25, 97],
      variants: [
        [2, 45, 5, 45, 4, 55], [3, 40, 6, 40, 5, 52], [4, 50, 5, 48, 3, 65],
        [2, 60, 4, 55, 5, 44], [3, 45, 7, 45, 4, 60], [5, 36, 4, 50, 6, 45],
        [2, 55, 6, 45, 5, 50], [4, 42, 5, 46, 3, 58], [3, 52, 5, 44, 4, 62],
        [6, 35, 4, 65, 5, 48], [2, 75, 5, 52, 4, 64], [3, 48, 6, 42, 5, 56],
        [4, 45, 3, 70, 6, 55], [5, 44, 4, 58, 3, 72], [2, 65, 7, 40, 4, 54],
        [3, 55, 5, 54, 6, 48], [2, 34, 5, 41, 6, 41], [3, 41, 6, 50, 7, 52],
        [4, 48, 7, 59, 2, 63], [5, 55, 8, 68, 3, 74], [6, 62, 3, 77, 4, 85],
        [7, 69, 4, 36, 5, 42], [2, 76, 5, 45, 6, 53], [3, 83, 6, 54, 7, 64],
        [4, 38, 7, 63, 2, 75], [5, 45, 8, 72, 3, 86], [6, 52, 3, 81, 4, 43],
        [7, 59, 4, 40, 5, 54], [2, 66, 5, 49, 6, 65], [3, 73, 6, 58, 7, 76],
        [4, 80, 7, 67, 2, 87], [5, 35, 8, 76, 3, 44], [6, 42, 3, 85, 4, 55],
        [7, 49, 4, 44, 5, 66], [2, 56, 5, 53, 6, 77], [3, 63, 6, 62, 7, 88],
        [4, 70, 7, 71, 2, 45], [5, 77, 8, 80, 3, 56], [6, 84, 3, 39, 4, 67],
        [7, 39, 4, 48, 5, 78], [2, 46, 5, 57, 6, 89], [3, 53, 6, 66, 7, 46],
        [4, 60, 7, 75, 2, 57], [5, 67, 8, 84, 3, 68], [6, 74, 3, 43, 4, 79],
        [7, 81, 4, 52, 5, 90], [2, 36, 5, 61, 6, 47], [3, 43, 6, 70, 7, 58],
        [4, 50, 7, 79, 2, 69], [5, 57, 8, 38, 3, 80], [6, 64, 3, 47, 4, 91],
        [7, 71, 4, 56, 5, 48], [2, 78, 5, 65, 6, 59], [3, 85, 6, 74, 7, 70],
        [4, 40, 7, 83, 2, 81], [5, 47, 8, 42, 3, 38], [6, 54, 3, 51, 4, 49],
        [7, 61, 4, 60, 5, 60], [2, 68, 5, 69, 6, 71], [3, 75, 6, 78, 7, 82],
        [4, 82, 7, 37, 2, 39],
      ],
      render([d1, r1, d2, r2, d3, r3]) {
        const w1 = d1 * r1, w2 = d2 * r2, w3 = d3 * r3, tot = w1 + w2 + w3;
        const box = (lbl) => `<span style="display:inline-block;min-width:34px;padding:1px 6px;border:1.4px solid #111;background:#f3f4f6;text-align:center;font-weight:700;">${lbl}</span>`;
        return {
          promptHtml: `<p class="q-text">Fill in the 3 boxes below to complete the paysheet.</p>
            <table class="exam-table" style="width:96%;text-align:left;">
              <tr><th>Name</th><th>Rate of Pay</th><th style="text-align:right;">Wages ($)</th></tr>
              <tr><td>Frank</td><td>${d1} days wages at $${r1} per day</td><td style="text-align:right;">${box('A')}</td></tr>
              <tr><td>John</td><td>${box('B')} days wages at $${r2} per day</td><td style="text-align:right;">${w2.toFixed(2)}</td></tr>
              <tr><td>James</td><td>${d3} days wages at $${box('C')} per day</td><td style="text-align:right;">${w3.toFixed(2)}</td></tr>
              <tr><td colspan="2" style="text-align:right;font-weight:700;">TOTAL</td><td style="text-align:right;font-weight:700;">${tot.toFixed(2)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: w1, b: d2, c: r3 },
          solutionHtml: `<b>Answer: Frank = $${w1.toFixed(2)}, John = ${d2} days, James = $${r3} per day</b> — Frank: ${d1} &times; $${r1} = $${w1.toFixed(2)}; John: $${w2} &divide; $${r2} = ${d2} days; James: $${w3} &divide; ${d3} = $${r3}/day.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 97],
      variants: [
        [24, 1, 2, 3], [20, 2, 2, 5], [30, 1, 3, 4.5], [16, 2.5, 2, 6],
        [40, 1, 4, 5], [18, 2, 3, 9], [24, 2, 2, 5], [30, 2, 3, 7.5],
        [20, 1.5, 2, 3.6], [12, 5, 2, 12], [36, 1, 4, 6], [25, 2, 5, 13],
        [16, 1.25, 2, 3], [24, 2.5, 3, 9], [40, 1.5, 4, 7.2], [20, 4, 2, 10],
        [14, 1, 2, 2.2], [18, 1, 2, 2.6], [22, 1, 2, 3], [18, 1, 2, 3.5],
        [27, 1, 3, 3.6], [33, 1, 3, 4.2], [12, 1, 3, 4.8], [36, 1, 4, 4.4],
        [24, 1, 4, 5], [48, 1, 4, 5.6], [20, 1, 4, 6.4], [28, 1, 4, 7.2],
        [55, 1, 5, 6], [20, 1, 5, 7], [30, 1, 5, 8], [12, 1.25, 2, 3.5],
        [20, 1.25, 2, 4.5], [21, 1.25, 3, 6], [44, 1.25, 4, 6], [16, 1.25, 4, 7],
        [24, 1.25, 4, 8], [50, 1.25, 5, 7.5], [16, 1.5, 2, 3.3], [20, 1.5, 2, 3.9],
        [24, 1.5, 2, 4.5], [18, 1.5, 3, 5.4], [30, 1.5, 3, 7.2], [44, 1.5, 4, 6.6],
        [32, 1.5, 4, 7.5], [20, 1.5, 4, 8.4], [28, 1.5, 4, 9.6], [36, 1.5, 4, 10.8],
        [55, 1.5, 5, 10.5], [30, 1.5, 5, 13.5], [20, 2, 2, 4.8], [22, 2, 2, 5.2],
        [22, 2, 2, 7], [33, 2, 3, 6.6], [24, 2, 3, 7.5], [15, 2, 3, 8.4],
        [21, 2, 3, 9.6], [27, 2, 3, 10.8], [20, 2, 4, 9.6], [24, 2, 4, 10.4],
        [32, 2, 4, 12],
      ],
      render([qty, cpEach, bundle, bundleSp]) {
        const cp = qty * cpEach;
        const sp = (qty / bundle) * bundleSp;
        const profit = sp - cp;
        const pct = Math.round((profit / cp) * 100);
        return {
          promptHtml: `<p class="q-text">${qty} drawing books were bought at $${cpEach.toFixed(2)} each and sold at ${bundle} for $${bundleSp.toFixed(2)}. What is the PERCENTAGE profit?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Cost Price = ${qty} &times; $${cpEach.toFixed(2)} = $${cp.toFixed(2)}. Selling Price = (${qty} &divide; ${bundle}) &times; $${bundleSp.toFixed(2)} = $${sp.toFixed(2)}. Profit = $${profit.toFixed(2)}. Percentage profit = (${profit.toFixed(2)} / ${cp.toFixed(2)}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [14, 88],
      variants: [
        ['Gary', 2, 3, 3, 89.6], ['Kevon', 3, 2, 2, 95.5], ['Nadia', 2, 4, 1, 92.75],
        ['Rohan', 4, 1, 3, 112.4], ['Asha', 3, 3, 2, 108.8], ['Devon', 2, 2, 4, 86.25],
        ['Maya', 3, 1, 3, 94.9], ['Liam', 4, 2, 2, 118.6], ['Sita', 2, 5, 1, 99.5],
        ['Tariq', 3, 2, 4, 104.75], ['Zara', 2, 3, 2, 87.3], ['Andre', 5, 1, 2, 125.4],
        ['Priya', 3, 4, 1, 114.2], ['Kyle', 2, 2, 3, 79.85], ['Chloe', 4, 2, 3, 121.5],
        ['Omari', 3, 3, 3, 110.95], ['Jeremy', 1, 1, 1, 43.15], ['Kyle', 1, 1, 3, 67.35],
        ['Sam', 1, 1, 5, 91.45], ['Omari', 1, 2, 2, 65.6], ['Noah', 1, 2, 4, 89.75],
        ['Kwesi', 1, 3, 1, 63.85], ['Gary', 1, 3, 3, 87.95], ['Kevon', 1, 3, 5, 111.25],
        ['Darius', 1, 4, 2, 85.4], ['Caleb', 1, 4, 4, 109.5], ['Micah', 1, 5, 1, 83.65],
        ['Jaden', 1, 5, 3, 107.8], ['Tyrese', 1, 5, 5, 131.9], ['Nikhil', 2, 1, 2, 75.15],
        ['Ravi', 2, 1, 4, 99.35], ['Shane', 2, 2, 1, 73.45], ['Gavin', 2, 2, 3, 97.6],
        ['Kieran', 2, 2, 5, 121.75], ['Malik', 2, 3, 2, 95.85], ['Stefan', 2, 3, 4, 119.95],
        ['Dillon', 2, 4, 1, 93.25], ['Aaron', 2, 4, 3, 117.4], ['Brent', 2, 4, 5, 141.5],
        ['Trevor', 2, 5, 2, 115.65], ['Billy', 2, 5, 4, 139.8], ['Devon', 3, 1, 1, 83.9],
        ['Kevin', 3, 1, 3, 107.15], ['Rohan', 3, 1, 5, 131.35], ['Tariq', 3, 2, 2, 105.45],
        ['Liam', 3, 2, 4, 129.6], ['Andre', 3, 3, 1, 103.75], ['Marcus', 3, 3, 3, 127.85],
        ['Jeremy', 3, 3, 5, 151.95], ['Kyle', 3, 4, 2, 125.25], ['Sam', 3, 4, 4, 149.4],
        ['Omari', 3, 5, 1, 123.5], ['Noah', 3, 5, 3, 147.65], ['Kwesi', 3, 5, 5, 171.8],
        ['Gary', 4, 1, 2, 115.9], ['Kevon', 4, 1, 4, 139.15], ['Darius', 4, 2, 1, 113.35],
        ['Caleb', 4, 2, 3, 137.45], ['Micah', 4, 2, 5, 161.6], ['Jaden', 4, 3, 2, 135.75],
        ['Tyrese', 4, 3, 4, 159.85],
      ],
      render([name, n20, n10, n5, price]) {
        const words = ['', 'one', 'two', 'three', 'four', 'five'];
        const has = n20 * 20 + n10 * 10 + n5 * 5;
        const ans = Number((price - has).toFixed(2));
        const pro = ['Billy','Devon','Kevin','Rohan','Tariq','Liam','Andre','Marcus','Jeremy','Kyle','Sam','Omari','Noah','Kwesi','Gary','Kevon','Darius','Caleb','Micah','Jaden','Tyrese','Nikhil','Ravi','Shane','Gavin','Kieran','Malik','Stefan','Dillon','Aaron','Brent','Trevor'].includes(name) ? 'he' : 'she';
        const poss = pro === 'he' ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} has in ${poss} pocket:</p>
            <div style="margin:4px 0 8px 34px;line-height:1.45;">
              <div>${words[n20]}&emsp;$20 note${n20 === 1 ? '' : 's'}</div>
              <div>${words[n10]}&emsp;$10 note${n10 === 1 ? '' : 's'}</div>
              <div>${words[n5]}&emsp;$5 note${n5 === 1 ? '' : 's'}</div>
            </div>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="166" height="122" aria-label="Shovel priced at $${price.toFixed(2)}">
            <polygon points="44,10 68,10 62,28 50,28" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="53" y="28" width="6" height="58" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M36,86 L76,86 L74,116 Q56,126 38,116 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="59" y1="54" x2="88" y2="54" stroke="#111" stroke-width="1.2"/>
            <rect x="88" y="42" width="76" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="126" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${price.toFixed(2)}</text>
          </svg><p class="q-text" style="margin-top:4px;">${name} wants to buy the shovel shown above. How much MORE money does ${pro} need?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Money in pocket = $${n20 * 20} + $${n10 * 10} + $${n5 * 5} = $${has.toFixed(2)}. More needed = $${price.toFixed(2)} &minus; $${has.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of the rectangle:', unit: 'cm²' },
        { key: 'b', label: '(b) Area of the unshaded region:', unit: 'cm²' },
        { key: 'c', label: '(c) Area of the shaded region:', unit: 'cm²' },
      ],
      syllabusObj: [150, 153],
      variants: [
        [12, 10, 4], [14, 8, 4], [16, 10, 6], [10, 8, 4],
        [15, 10, 5], [18, 8, 6], [12, 6, 4], [20, 10, 8],
        [14, 12, 6], [16, 8, 4], [18, 10, 6], [12, 8, 2],
        [15, 8, 5], [20, 12, 6], [16, 12, 8], [14, 10, 2],
        [10, 6, 2], [10, 10, 2], [10, 14, 2], [10, 18, 2],
        [12, 6, 8], [12, 12, 8], [12, 16, 4], [12, 18, 8],
        [14, 8, 2], [14, 10, 4], [14, 14, 8], [14, 16, 10],
        [16, 6, 2], [16, 8, 2], [16, 10, 2], [16, 12, 2],
        [16, 14, 2], [16, 16, 2], [16, 18, 2], [18, 6, 2],
        [18, 6, 14], [18, 8, 12], [18, 10, 10], [18, 12, 8],
        [18, 14, 6], [18, 16, 4], [18, 18, 2], [18, 18, 14],
        [20, 6, 12], [20, 8, 8], [20, 10, 4], [20, 10, 16],
        [20, 12, 12], [20, 14, 8], [20, 16, 4], [20, 16, 16],
        [20, 18, 12], [22, 6, 8], [22, 8, 2], [22, 8, 14],
        [22, 10, 8], [22, 12, 2], [22, 12, 14], [22, 14, 8],
        [22, 16, 2],
      ],
      render([L, H, topRight]) {
        const rectA = L * H;
        const triBase = L - topRight;
        const unshaded = (triBase * H) / 2;
        const shaded = rectA - unshaded;
        const xCut = 34 + ((L - topRight) / L) * 144;
        return {
          promptHtml: `<p class="q-text">Below is a rectangle.</p>`,
          diagramHtml: `<svg viewBox="0 0 245 138" width="232" height="130" aria-label="Rectangle with shaded trapezium">
            <defs>
              <pattern id="h35-${L}-${H}-${topRight}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#555" stroke-width="1.2"/>
              </pattern>
            </defs>
            <polygon points="${xCut.toFixed(1)},28 178,28 178,108 34,108" fill="url(#h35-${L}-${H}-${topRight})" stroke="#111" stroke-width="1.3"/>
            <rect x="34" y="28" width="144" height="80" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="34" y1="108" x2="${xCut.toFixed(1)}" y2="28" stroke="#111" stroke-width="1.5"/>
            <text x="${((xCut + 178) / 2).toFixed(1)}" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topRight} cm</text>
            <text x="186" y="72" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${H} cm</text>
            <text x="106" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} cm</text>
          </svg><p class="q-text" style="margin-top:4px;">Calculate the area of (a) the rectangle, (b) the unshaded region, and (c) the shaded region.</p>`,
          answer: { a: rectA, b: unshaded, c: shaded },
          solutionHtml: `<b>(a) ${rectA} cm&sup2;</b> (${L} &times; ${H}).<br>
            <b>(b) ${unshaded} cm&sup2;</b> — Unshaded triangle base = ${L} &minus; ${topRight} = ${triBase} cm, height = ${H} cm; Area = &frac12; &times; ${triBase} &times; ${H} = <b>${unshaded} cm&sup2;</b>.<br>
            <b>(c) ${shaded} cm&sup2;</b> — ${rectA} &minus; ${unshaded} = <b>${shaded} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [115, 109],
      variants: [
        [6, 6, 'isosceles triangle', 4, 'base of 4 units'], [6, 6, 'isosceles triangle', 2, 'base of 2 units'],
        [7, 6, 'isosceles triangle', 6, 'base of 6 units'], [6, 6, 'right-angled triangle', 4, 'base of 4 units and height of 3 units'],
        [6, 6, 'right-angled triangle', 3, 'base of 3 units and height of 4 units'], [7, 6, 'isosceles triangle', 4, 'base of 4 units and height of 5 units'],
        [6, 6, 'isosceles triangle', 4, 'base of 4 units and height of 3 units'], [6, 6, 'isosceles triangle', 2, 'base of 2 units and height of 4 units'],
        [7, 7, 'isosceles triangle', 6, 'base of 6 units and height of 4 units'], [6, 6, 'right-angled isosceles triangle', 4, 'two equal perpendicular sides of 4 units'],
        [6, 6, 'right-angled isosceles triangle', 3, 'two equal perpendicular sides of 3 units'], [7, 6, 'isosceles triangle', 4, 'base of 4 units and height of 4 units'],
        [6, 7, 'isosceles triangle', 4, 'base of 4 units and height of 5 units'], [7, 6, 'right-angled triangle', 5, 'base of 5 units and height of 3 units'],
        [6, 6, 'isosceles triangle', 2, 'base of 2 units and height of 5 units'], [7, 7, 'isosceles triangle', 4, 'base of 4 units and height of 6 units'],
        [6, 6, 'isosceles triangle', 2, 'base of 2 units and height of 2 units'], [6, 6, 'isosceles triangle', 4, 'base of 4 units and height of 2 units'],
        [6, 6, 'right-angled triangle', 2, 'base of 2 units and height of 3 units'], [6, 6, 'right-angled triangle', 4, 'base of 4 units and height of 5 units'],
        [6, 6, 'right-angled isosceles triangle', 2, 'two equal perpendicular sides of 2 units'], [7, 6, 'isosceles triangle', 2, 'base of 2 units and height of 2 units'],
        [7, 6, 'isosceles triangle', 4, 'base of 4 units and height of 2 units'], [7, 6, 'isosceles triangle', 6, 'base of 6 units and height of 2 units'],
        [7, 6, 'right-angled triangle', 2, 'base of 2 units and height of 3 units'], [7, 6, 'right-angled triangle', 3, 'base of 3 units and height of 4 units'],
        [7, 6, 'right-angled triangle', 4, 'base of 4 units and height of 5 units'], [7, 6, 'right-angled triangle', 6, 'base of 6 units and height of 2 units'],
        [7, 6, 'right-angled isosceles triangle', 2, 'two equal perpendicular sides of 2 units'], [6, 7, 'isosceles triangle', 2, 'base of 2 units and height of 2 units'],
        [6, 7, 'isosceles triangle', 2, 'base of 2 units and height of 6 units'], [6, 7, 'right-angled triangle', 2, 'base of 2 units and height of 5 units'],
        [6, 7, 'right-angled triangle', 3, 'base of 3 units and height of 5 units'], [6, 7, 'right-angled triangle', 4, 'base of 4 units and height of 5 units'],
        [6, 7, 'right-angled triangle', 5, 'base of 5 units and height of 4 units'], [6, 7, 'right-angled isosceles triangle', 4, 'two equal perpendicular sides of 4 units'],
        [7, 7, 'isosceles triangle', 2, 'base of 2 units and height of 4 units'], [7, 7, 'isosceles triangle', 4, 'base of 4 units and height of 3 units'],
        [7, 7, 'isosceles triangle', 6, 'base of 6 units and height of 2 units'], [7, 7, 'isosceles triangle', 6, 'base of 6 units and height of 6 units'],
        [7, 7, 'right-angled triangle', 2, 'base of 2 units and height of 6 units'], [7, 7, 'right-angled triangle', 3, 'base of 3 units and height of 6 units'],
        [7, 7, 'right-angled triangle', 4, 'base of 4 units and height of 6 units'], [7, 7, 'right-angled triangle', 5, 'base of 5 units and height of 6 units'],
        [7, 7, 'right-angled triangle', 6, 'base of 6 units and height of 5 units'], [7, 7, 'right-angled isosceles triangle', 5, 'two equal perpendicular sides of 5 units'],
        [8, 6, 'isosceles triangle', 2, 'base of 2 units and height of 4 units'], [8, 6, 'isosceles triangle', 4, 'base of 4 units and height of 4 units'],
        [8, 6, 'isosceles triangle', 6, 'base of 6 units and height of 4 units'], [8, 6, 'right-angled triangle', 2, 'base of 2 units and height of 5 units'],
        [8, 6, 'right-angled triangle', 4, 'base of 4 units and height of 2 units'], [8, 6, 'right-angled triangle', 5, 'base of 5 units and height of 3 units'],
        [8, 6, 'right-angled triangle', 6, 'base of 6 units and height of 4 units'], [8, 6, 'right-angled triangle', 7, 'base of 7 units and height of 4 units'],
        [8, 6, 'right-angled isosceles triangle', 4, 'two equal perpendicular sides of 4 units'], [8, 7, 'isosceles triangle', 2, 'base of 2 units and height of 4 units'],
        [8, 7, 'isosceles triangle', 4, 'base of 4 units and height of 3 units'], [8, 7, 'isosceles triangle', 6, 'base of 6 units and height of 2 units'],
        [8, 7, 'isosceles triangle', 6, 'base of 6 units and height of 6 units'], [8, 7, 'right-angled triangle', 2, 'base of 2 units and height of 6 units'],
        [8, 7, 'right-angled triangle', 3, 'base of 3 units and height of 6 units'],
      ],
      render([cols, rows, kind, base, desc]) {
        const s = 26, ox = 10, oy = 10;
        let lines = '';
        for (let c = 0; c <= cols; c++) lines += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#111" stroke-width="1" stroke-dasharray="5,3"/>`;
        for (let r = 0; r <= rows; r++) lines += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#111" stroke-width="1" stroke-dasharray="5,3"/>`;
        const hMatch = desc.match(/height of (\d+)/);
        const h = hMatch ? parseInt(hMatch[1], 10) : Math.min(rows - 2, 4);
        const isRight = kind.includes('right-angled');
        const bx1 = ox + 1 * s, bx2 = ox + (1 + base) * s, by = oy + (rows - 1) * s;
        const ax = isRight ? bx1 : (bx1 + bx2) / 2, ay = by - (kind.includes('perpendicular') ? base : h) * s;
        return {
          promptHtml: `<p class="q-text">On the grid below draw an <b>${kind}</b> with a ${desc}. (Describe the vertices or verify against the worked drawing.)</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Dashed grid">${lines}</svg>`,
          answer: null,
          solutionHtml: `<b>Example Solution:</b> Draw a horizontal base of ${base} units and place the third vertex ${isRight ? 'directly above one endpoint of the base' : 'directly above the midpoint of the base (so the two slanted sides are equal)'}.
            <div style="margin-top:6px;"><svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${Math.round((ox * 2 + cols * s) * 0.85)}" height="${Math.round((oy * 2 + rows * s) * 0.85)}">${lines}<polygon points="${bx1},${by} ${bx2},${by} ${ax},${ay}" fill="rgba(59,130,246,0.18)" stroke="#1d4ed8" stroke-width="2.2"/></svg></div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle turned:', unit: 'degrees' },
        { key: 'b', label: '(b) Approximate angle:', unit: 'degrees' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'yellow', 120, 240],
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'red', 0, 120],
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'green', 240, 360],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'ONE complete turn', 360, 'yellow', 90, 180],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a HALF turn', 180, 'green', 180, 270],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a QUARTER turn', 90, 'blue', 270, 360],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a THREE-QUARTER turn', 270, 'red', 0, 90],
        [3, ['Blue', 'Yellow', 'Red'], 'TWO complete turns', 720, 'yellow', 120, 240],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE complete turn', 360, 'yellow', 60, 120],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'a HALF turn', 180, 'green', 120, 180],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE complete turn', 360, 'blue', 180, 240],
        [4, ['Orange', 'Yellow', 'Blue', 'Green'], 'ONE complete turn', 360, 'blue', 180, 270],
        [3, ['Green', 'Yellow', 'Blue'], 'ONE complete turn', 360, 'blue', 240, 360],
        [4, ['Pink', 'Red', 'Yellow', 'Blue'], 'a HALF turn', 180, 'yellow', 180, 270],
        [3, ['Purple', 'Orange', 'Yellow'], 'ONE complete turn', 360, 'orange', 120, 240],
        [4, ['Red', 'Green', 'Yellow', 'Blue'], 'a QUARTER turn', 90, 'yellow', 180, 270],
        [3, ['Red', 'Yellow', 'Green'], 'a QUARTER turn', 90, 'red', 0, 120],
        [3, ['Red', 'Yellow', 'Green'], 'a HALF turn', 180, 'yellow', 120, 240],
        [3, ['Red', 'Yellow', 'Green'], 'a THREE-QUARTER turn', 270, 'green', 240, 360],
        [3, ['Blue', 'Orange', 'Purple'], 'ONE complete turn', 360, 'blue', 0, 120],
        [3, ['Blue', 'Orange', 'Purple'], 'ONE AND A QUARTER turns', 450, 'orange', 120, 240],
        [3, ['Blue', 'Orange', 'Purple'], 'ONE AND A HALF turns', 540, 'purple', 240, 360],
        [3, ['Green', 'Pink', 'Yellow'], 'TWO complete turns', 720, 'green', 0, 120],
        [3, ['Green', 'Pink', 'Yellow'], 'a QUARTER turn', 90, 'pink', 120, 240],
        [3, ['Green', 'Pink', 'Yellow'], 'a HALF turn', 180, 'yellow', 240, 360],
        [3, ['Purple', 'Red', 'Blue'], 'a THREE-QUARTER turn', 270, 'purple', 0, 120],
        [3, ['Purple', 'Red', 'Blue'], 'ONE complete turn', 360, 'red', 120, 240],
        [3, ['Purple', 'Red', 'Blue'], 'ONE AND A QUARTER turns', 450, 'blue', 240, 360],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'ONE AND A HALF turns', 540, 'red', 0, 90],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'TWO complete turns', 720, 'yellow', 90, 180],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a QUARTER turn', 90, 'green', 180, 270],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a HALF turn', 180, 'blue', 270, 360],
        [4, ['Orange', 'Purple', 'Green', 'Red'], 'a THREE-QUARTER turn', 270, 'orange', 0, 90],
        [4, ['Orange', 'Purple', 'Green', 'Red'], 'ONE complete turn', 360, 'purple', 90, 180],
        [4, ['Orange', 'Purple', 'Green', 'Red'], 'ONE AND A QUARTER turns', 450, 'green', 180, 270],
        [4, ['Orange', 'Purple', 'Green', 'Red'], 'ONE AND A HALF turns', 540, 'red', 270, 360],
        [4, ['Blue', 'Pink', 'Yellow', 'Green'], 'TWO complete turns', 720, 'blue', 0, 90],
        [4, ['Blue', 'Pink', 'Yellow', 'Green'], 'a QUARTER turn', 90, 'pink', 90, 180],
        [4, ['Blue', 'Pink', 'Yellow', 'Green'], 'a HALF turn', 180, 'yellow', 180, 270],
        [4, ['Blue', 'Pink', 'Yellow', 'Green'], 'a THREE-QUARTER turn', 270, 'green', 270, 360],
        [4, ['Yellow', 'Red', 'Blue', 'Orange'], 'ONE complete turn', 360, 'yellow', 0, 90],
        [4, ['Yellow', 'Red', 'Blue', 'Orange'], 'ONE AND A QUARTER turns', 450, 'red', 90, 180],
        [4, ['Yellow', 'Red', 'Blue', 'Orange'], 'ONE AND A HALF turns', 540, 'blue', 180, 270],
        [4, ['Yellow', 'Red', 'Blue', 'Orange'], 'TWO complete turns', 720, 'orange', 270, 360],
        [5, ['Red', 'Yellow', 'Green', 'Blue', 'Orange'], 'a QUARTER turn', 90, 'red', 0, 72],
        [5, ['Red', 'Yellow', 'Green', 'Blue', 'Orange'], 'a HALF turn', 180, 'yellow', 72, 144],
        [5, ['Red', 'Yellow', 'Green', 'Blue', 'Orange'], 'a THREE-QUARTER turn', 270, 'green', 144, 216],
        [5, ['Red', 'Yellow', 'Green', 'Blue', 'Orange'], 'ONE complete turn', 360, 'blue', 216, 288],
        [5, ['Red', 'Yellow', 'Green', 'Blue', 'Orange'], 'ONE AND A QUARTER turns', 450, 'orange', 288, 360],
        [5, ['Purple', 'Pink', 'Yellow', 'Green', 'Blue'], 'ONE AND A HALF turns', 540, 'purple', 0, 72],
        [5, ['Purple', 'Pink', 'Yellow', 'Green', 'Blue'], 'TWO complete turns', 720, 'pink', 72, 144],
        [5, ['Purple', 'Pink', 'Yellow', 'Green', 'Blue'], 'a QUARTER turn', 90, 'yellow', 144, 216],
        [5, ['Purple', 'Pink', 'Yellow', 'Green', 'Blue'], 'a HALF turn', 180, 'green', 216, 288],
        [5, ['Purple', 'Pink', 'Yellow', 'Green', 'Blue'], 'a THREE-QUARTER turn', 270, 'blue', 288, 360],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE complete turn', 360, 'red', 0, 60],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE AND A QUARTER turns', 450, 'yellow', 60, 120],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE AND A HALF turns', 540, 'green', 120, 180],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'TWO complete turns', 720, 'blue', 180, 240],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'a QUARTER turn', 90, 'orange', 240, 300],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'a HALF turn', 180, 'pink', 300, 360],
        [6, ['Purple', 'Blue', 'Green', 'Yellow', 'Orange', 'Red'], 'a THREE-QUARTER turn', 270, 'purple', 0, 60],
      ],
      render([parts, names, turnText, ansA, target, lo, hi]) {
        const cx = 82, cy = 84, r = 64;
        const step = 360 / parts;
        let spokes = '', labels = '';
        for (let i = 0; i < parts; i++) {
          const a = (i * step - 90) * Math.PI / 180;
          spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
          const ma = ((i + 0.5) * step - 90) * Math.PI / 180;
          labels += `<text x="${(cx + r * 0.58 * Math.cos(ma)).toFixed(1)}" y="${(cy + r * 0.58 * Math.sin(ma) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="${parts >= 8 ? 9.5 : parts > 4 ? 10.5 : 12.5}">${names[i]}</text>`;
        }
        const mid = Math.round((lo + hi) / 2);
        const valid = [];
        for (let d = lo + 1; d < hi; d++) valid.push(d);
        const patB = new RegExp(`^(${valid.join('|')})$`);
        const partWord = { 3: 'three', 4: 'four', 5: 'five', 6: 'six', 8: 'eight' }[parts] || String(parts);
        return {
          promptHtml: `<p class="q-text">In the game of spin, a circular disc divided into ${partWord} equal parts is used. The pointer always starts at 0 and turns clockwise.</p>
            <p class="q-text">(a) Kevin spins the pointer and it makes ${turnText}. Through what angle did the pointer turn? <i>(1 mark)</i></p>
            <p class="q-text">(b) Sita spins the pointer and it does not make a complete turn, <u>stopping</u> in the ${target} region. The size of the angle turned by the pointer is approximately: <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 164 160" width="154" height="150" aria-label="Circular spinner">
            <defs><marker id="sp37-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <text x="${cx}" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">0</text>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${spokes}${labels}
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r + 6}" stroke="#111" stroke-width="2" marker-end="url(#sp37-a)"/>
          </svg>`,
          answer: { a: ansA, b: [patB] },
          sampleText: { b: String(mid) },
          solutionHtml: `<b>(a) ${ansA}&deg;</b> — One full turn is 360&deg;, so ${turnText} = <b>${ansA}&deg;</b>.<br>
            <b>(b) Approximately ${mid}&deg;</b> (any angle strictly between ${lo}&deg; and ${hi}&deg; lies inside the ${target} region).`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        [[[0, 2], [2, 0], [3, 1], [5, 1], [6, 0], [7, 1], [6, 2]]], [[[0, 2], [1, 0], [3, 0], [4, 1], [6, 0], [8, 2]]],
        [[[1, 2], [1, 0], [3, 1], [5, 0], [7, 0], [8, 2]]], [[[0, 2], [2, 0], [4, 1], [5, 0], [7, 1], [7, 2]]],
        [[[1, 2], [2, 0], [4, 0], [5, 1], [6, 0], [8, 1], [8, 2]]], [[[0, 2], [1, 1], [3, 0], [5, 1], [7, 0], [9, 2]]],
        [[[0, 2], [2, 1], [3, 0], [6, 0], [7, 1], [9, 2]]], [[[1, 2], [2, 0], [3, 1], [4, 0], [6, 1], [8, 0], [8, 2]]],
        [[[0, 2], [0, 1], [2, 0], [4, 0], [5, 1], [7, 1], [8, 2]]], [[[1, 2], [3, 0], [4, 1], [6, 1], [7, 0], [9, 2]]],
        [[[0, 2], [1, 0], [2, 1], [4, 0], [6, 0], [7, 2]]], [[[2, 2], [2, 0], [4, 1], [5, 0], [7, 0], [8, 1], [8, 2]]],
        [[[0, 2], [2, 0], [3, 0], [4, 1], [6, 1], [7, 0], [9, 2]]], [[[1, 2], [1, 1], [3, 0], [5, 0], [6, 1], [8, 1], [8, 2]]],
        [[[0, 2], [1, 0], [3, 1], [5, 1], [7, 0], [8, 1], [7, 2]]], [[[1, 2], [2, 1], [3, 0], [5, 1], [6, 0], [8, 0], [9, 2]]],
        [[[0, 2], [1, 0], [3, 1], [5, 0], [7, 1], [8, 2]]], [[[0, 2], [1, 1], [3, 0], [5, 1], [7, 0], [8, 2]]],
        [[[0, 2], [1, 0], [3, 0], [5, 1], [7, 0], [8, 2]]], [[[0, 2], [1, 0], [3, 1], [5, 1], [7, 0], [8, 2]]],
        [[[0, 2], [1, 1], [3, 0], [5, 0], [7, 1], [8, 2]]], [[[0, 2], [1, 0], [3, 1], [5, 0], [7, 0], [8, 2]]],
        [[[0, 2], [1, 1], [3, 1], [5, 0], [7, 1], [8, 2]]], [[[0, 2], [1, 1], [3, 0], [5, 1], [7, 1], [8, 2]]],
        [[[1, 2], [2, 0], [4, 1], [6, 0], [8, 1], [9, 2]]], [[[1, 2], [2, 1], [4, 0], [6, 1], [8, 0], [9, 2]]],
        [[[1, 2], [2, 0], [4, 0], [6, 1], [8, 0], [9, 2]]], [[[1, 2], [2, 0], [4, 1], [6, 1], [8, 0], [9, 2]]],
        [[[1, 2], [2, 1], [4, 0], [6, 0], [8, 1], [9, 2]]], [[[1, 2], [2, 0], [4, 1], [6, 0], [8, 0], [9, 2]]],
        [[[1, 2], [2, 1], [4, 1], [6, 0], [8, 1], [9, 2]]], [[[1, 2], [2, 1], [4, 0], [6, 1], [8, 1], [9, 2]]],
        [[[0, 2], [2, 0], [3, 1], [5, 0], [6, 1], [8, 2]]], [[[0, 2], [2, 1], [3, 0], [5, 1], [6, 0], [8, 2]]],
        [[[0, 2], [2, 0], [3, 0], [5, 1], [6, 0], [8, 2]]], [[[0, 2], [2, 0], [3, 1], [5, 1], [6, 0], [8, 2]]],
        [[[0, 2], [2, 1], [3, 0], [5, 0], [6, 1], [8, 2]]], [[[0, 2], [2, 0], [3, 1], [5, 0], [6, 0], [8, 2]]],
        [[[0, 2], [2, 1], [3, 1], [5, 0], [6, 1], [8, 2]]], [[[0, 2], [2, 1], [3, 0], [5, 1], [6, 1], [8, 2]]],
        [[[1, 2], [3, 0], [4, 1], [6, 0], [7, 1], [9, 2]]], [[[1, 2], [3, 1], [4, 0], [6, 1], [7, 0], [9, 2]]],
        [[[1, 2], [3, 0], [4, 0], [6, 1], [7, 0], [9, 2]]], [[[1, 2], [3, 1], [4, 0], [6, 0], [7, 1], [9, 2]]],
        [[[1, 2], [3, 0], [4, 1], [6, 0], [7, 0], [9, 2]]], [[[1, 2], [3, 1], [4, 1], [6, 0], [7, 1], [9, 2]]],
        [[[1, 2], [3, 1], [4, 0], [6, 1], [7, 1], [9, 2]]], [[[0, 2], [0, 0], [2, 1], [4, 0], [6, 1], [7, 2]]],
        [[[0, 2], [0, 1], [2, 0], [4, 1], [6, 0], [7, 2]]], [[[0, 2], [0, 0], [2, 0], [4, 1], [6, 0], [7, 2]]],
        [[[0, 2], [0, 0], [2, 1], [4, 1], [6, 0], [7, 2]]], [[[0, 2], [0, 1], [2, 0], [4, 0], [6, 1], [7, 2]]],
        [[[0, 2], [0, 0], [2, 1], [4, 0], [6, 0], [7, 2]]], [[[0, 2], [0, 1], [2, 1], [4, 0], [6, 1], [7, 2]]],
        [[[0, 2], [0, 1], [2, 0], [4, 1], [6, 1], [7, 2]]], [[[1, 2], [1, 0], [3, 1], [5, 0], [7, 1], [8, 2]]],
        [[[1, 2], [1, 1], [3, 0], [5, 1], [7, 0], [8, 2]]], [[[1, 2], [1, 0], [3, 0], [5, 1], [7, 0], [8, 2]]],
        [[[1, 2], [1, 0], [3, 1], [5, 1], [7, 0], [8, 2]]], [[[1, 2], [1, 1], [3, 0], [5, 0], [7, 1], [8, 2]]],
        [[[1, 2], [1, 1], [3, 1], [5, 0], [7, 1], [8, 2]]],
      ],
      render([topPts]) {
        const ox = 28, oy = 18, cell = 28;
        const botPts = topPts.map(([c, r]) => [c, 4 - r]);
        const toStr = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        let dots = '';
        for (let r = 0; r <= 4; r++) {
          if (r === 2) continue;
          for (let c = 0; c <= 9; c++) {
            dots += `<circle cx="${ox + c * cell}" cy="${oy + r * cell}" r="2" fill="#111"/>`;
          }
        }
        return {
          promptHtml: `<p class="q-text">Complete the shape so that the line AB is the line of symmetry. <i>(Click dots below AB in order to plot the reflected shape.)</i></p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 390 150" width="376" height="145" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="9" data-maxr="4" aria-label="Symmetry dot grid">
            ${dots}
            <line x1="${ox - 12}" y1="${oy + 2 * cell}" x2="${ox + 9 * cell + 16}" y2="${oy + 2 * cell}" stroke="#111" stroke-width="1.5"/>
            <text x="${ox - 24}" y="${oy + 2 * cell + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
            <text x="${ox + 9 * cell + 20}" y="${oy + 2 * cell + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B  Line of symmetry</text>
            <polyline points="${toStr(topPts)}" fill="none" stroke="#111" stroke-width="2"/>
            <polyline class="sym-sol" points="${toStr(botPts)}" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="0" y="0" width="390" height="150" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: botPts,
          solutionHtml: `<b>Solution:</b> Reflect each vertex across line AB (same column, equal distance below AB). Reflected vertices: ${botPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}. Toggle <b>Show Solutions</b> to view the green dashed mirror image directly on the grid.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name of the solid:' },
        { key: 'b', label: '(b) Net completion (self-check):' },
      ],
      syllabusObj: [100, 101],
      variants: [
        ['Triangular prism', [/^triangular\s+prism$/i], 'tent', 'tri_prism', 0],
        ['Cube', [/^cube$/i], 'gift box', 'cube', 0],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'cereal box', 'cuboid', 0],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'ornament', 'sq_pyr', 0],
        ['Cylinder', [/^cylinder$/i], 'tin can', 'cylinder', 0],
        ['Triangular prism', [/^triangular\s+prism$/i], 'chocolate box', 'tri_prism', 1],
        ['Cube', [/^cube$/i], 'die', 'cube', 1],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'shoe box', 'cuboid', 1],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'roof model', 'sq_pyr', 1],
        ['Cylinder', [/^cylinder$/i], 'drum', 'cylinder', 1],
        ['Triangular prism', [/^triangular\s+prism$/i], 'wooden wedge', 'tri_prism', 2],
        ['Cube', [/^cube$/i], 'storage cube', 'cube', 2],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'tissue box', 'cuboid', 2],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'paperweight', 'tri_pyr', 0],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'monument model', 'sq_pyr', 2],
        ['Cylinder', [/^cylinder$/i], 'poster tube', 'cylinder', 2],
        ['Triangular prism', [/^triangular\s+prism$/i], 'roof truss model', 'tri_prism', 0],
        ['Triangular prism', [/^triangular\s+prism$/i], 'glass prism', 'tri_prism', 1],
        ['Triangular prism', [/^triangular\s+prism$/i], 'doorstop', 'tri_prism', 2],
        ['Triangular prism', [/^triangular\s+prism$/i], 'cheese wedge box', 'tri_prism', 3],
        ['Triangular prism', [/^triangular\s+prism$/i], 'calendar stand', 'tri_prism', 0],
        ['Triangular prism', [/^triangular\s+prism$/i], 'camping shelter', 'tri_prism', 1],
        ['Cube', [/^cube$/i], 'Rubik puzzle box', 'cube', 0],
        ['Cube', [/^cube$/i], 'ice cube mould', 'cube', 1],
        ['Cube', [/^cube$/i], 'jack-in-the-box', 'cube', 2],
        ['Cube', [/^cube$/i], 'alphabet block', 'cube', 3],
        ['Cube', [/^cube$/i], 'dice carton', 'cube', 0],
        ['Cube', [/^cube$/i], 'jewellery box', 'cube', 1],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'brick', 'cuboid', 0],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'toothpaste box', 'cuboid', 1],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'milk carton', 'cuboid', 2],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'lunch box', 'cuboid', 3],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'book parcel', 'cuboid', 0],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'soap box', 'cuboid', 1],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'Egyptian pyramid model', 'sq_pyr', 0],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'candle mould', 'sq_pyr', 1],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'glass paperweight', 'sq_pyr', 2],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'lantern cap', 'sq_pyr', 3],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'trophy stand', 'sq_pyr', 0],
        ['Cylinder', [/^cylinder$/i], 'oatmeal canister', 'cylinder', 0],
        ['Cylinder', [/^cylinder$/i], 'battery cell', 'cylinder', 1],
        ['Cylinder', [/^cylinder$/i], 'rolling pin', 'cylinder', 2],
        ['Cylinder', [/^cylinder$/i], 'soup tin', 'cylinder', 3],
        ['Cylinder', [/^cylinder$/i], 'paint bucket', 'cylinder', 0],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'juice tetra-pack', 'tri_pyr', 0],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'pyramid dice', 'tri_pyr', 1],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'crystal ornament', 'tri_pyr', 2],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'tent canopy', 'tri_pyr', 3],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'art sculpture', 'tri_pyr', 0],
        ['Cone', [/^cone$/i], 'party hat', 'cone', 0],
        ['Cone', [/^cone$/i], 'ice cream cone', 'cone', 1],
        ['Cone', [/^cone$/i], 'traffic cone', 'cone', 2],
        ['Cone', [/^cone$/i], 'paper funnel', 'cone', 3],
        ['Cone', [/^cone$/i], 'teepee model', 'cone', 0],
        ['Pentagonal prism', [/^pentagonal\s+prism$/i], 'five-sided pencil holder', 'pent_prism', 0],
        ['Pentagonal prism', [/^pentagonal\s+prism$/i], 'wooden block', 'pent_prism', 1],
        ['Pentagonal prism', [/^pentagonal\s+prism$/i], 'display column', 'pent_prism', 2],
        ['Pentagonal prism', [/^pentagonal\s+prism$/i], 'biscuit tin', 'pent_prism', 3],
        ['Pentagonal prism', [/^pentagonal\s+prism$/i], 'award pedestal', 'pent_prism', 0],
        ['Hexagonal prism', [/^hexagonal\s+prism$/i], 'unsharpened pencil', 'hex_prism', 0],
        ['Hexagonal prism', [/^hexagonal\s+prism$/i], 'honeycomb box', 'hex_prism', 1],
      ],
      render([name, pats, objLabel, kind, vStyle]) {
        const solids = {
          tri_prism: `<svg viewBox="0 0 185 112" width="175" height="106"><polygon points="34,94 60,36 146,18 146,76" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="34,94 60,36 60,94" fill="none" stroke="#111" stroke-width="1.4"/><line x1="60" y1="94" x2="146" y2="76" stroke="#111" stroke-width="1.4"/><line x1="34" y1="94" x2="120" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="120" y1="76" x2="146" y2="18" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="120" y1="76" x2="146" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          cube: `<svg viewBox="0 0 150 112" width="142" height="106"><rect x="30" y="34" width="58" height="58" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="30,34 54,14 112,14 88,34" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,34 112,14 112,72 88,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/></svg>`,
          cuboid: `<svg viewBox="0 0 180 112" width="170" height="106"><rect x="22" y="38" width="94" height="54" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="22,38 50,16 144,16 116,38" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="116,38 144,16 144,70 116,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/></svg>`,
          sq_pyr: `<svg viewBox="0 0 165 112" width="156" height="106"><polygon points="82,12 28,94 112,94" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="82,12 112,94 140,70" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><line x1="28" y1="94" x2="56" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="56" y1="70" x2="140" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="82" y1="12" x2="56" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          cylinder: `<svg viewBox="0 0 150 112" width="142" height="106"><ellipse cx="75" cy="24" rx="38" ry="12" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="37" y1="24" x2="37" y2="88" stroke="#111" stroke-width="1.4"/><line x1="113" y1="24" x2="113" y2="88" stroke="#111" stroke-width="1.4"/><path d="M37,88 A38,12 0 0,0 113,88" fill="none" stroke="#111" stroke-width="1.4"/><path d="M37,88 A38,12 0 0,1 113,88" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          tri_pyr: `<svg viewBox="0 0 165 112" width="156" height="106"><polygon points="82,12 30,92 104,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="82,12 104,98 138,76" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><line x1="30" y1="92" x2="138" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          cone: `<svg viewBox="0 0 150 112" width="142" height="106"><line x1="75" y1="14" x2="34" y2="88" stroke="#111" stroke-width="1.4"/><line x1="75" y1="14" x2="116" y2="88" stroke="#111" stroke-width="1.4"/><path d="M34,88 A41,13 0 0,0 116,88" fill="none" stroke="#111" stroke-width="1.4"/><path d="M34,88 A41,13 0 0,1 116,88" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          pent_prism: `<svg viewBox="0 0 175 112" width="166" height="106"><polygon points="48,26 88,16 128,26 116,44 60,44" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="48" y1="26" x2="48" y2="76" stroke="#111" stroke-width="1.4"/><line x1="60" y1="44" x2="60" y2="94" stroke="#111" stroke-width="1.4"/><line x1="116" y1="44" x2="116" y2="94" stroke="#111" stroke-width="1.4"/><line x1="128" y1="26" x2="128" y2="76" stroke="#111" stroke-width="1.4"/><polyline points="48,76 60,94 116,94 128,76" fill="none" stroke="#111" stroke-width="1.4"/><polyline points="48,76 88,66 128,76" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="16" x2="88" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          hex_prism: `<svg viewBox="0 0 175 112" width="166" height="106"><polygon points="56,18 118,18 136,32 118,46 56,46 38,32" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="38" y1="32" x2="38" y2="82" stroke="#111" stroke-width="1.4"/><line x1="56" y1="46" x2="56" y2="96" stroke="#111" stroke-width="1.4"/><line x1="118" y1="46" x2="118" y2="96" stroke="#111" stroke-width="1.4"/><line x1="136" y1="32" x2="136" y2="82" stroke="#111" stroke-width="1.4"/><polyline points="38,82 56,96 118,96 136,82" fill="none" stroke="#111" stroke-width="1.4"/><polyline points="38,82 56,68 118,68 136,82" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          rect_pyr: `<svg viewBox="0 0 175 112" width="166" height="106"><polygon points="88,12 22,94 126,94" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,12 126,94 152,70" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><line x1="22" y1="94" x2="48" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="48" y1="70" x2="152" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="12" x2="48" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          pent_pyr: `<svg viewBox="0 0 175 112" width="166" height="106"><polygon points="88,12 36,80 62,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,12 62,98 118,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,12 118,98 142,80" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><polyline points="36,80 88,66 142,80" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="12" x2="88" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          hex_pyr: `<svg viewBox="0 0 175 112" width="166" height="106"><polygon points="88,12 34,82 62,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,12 62,98 114,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,12 114,98 142,82" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><polyline points="34,82 62,66 114,66 142,82" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="12" x2="62" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="12" x2="114" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
        };
        const G = 'fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"';
        const W = 'fill="#fff" stroke="#111" stroke-width="1.4"';
        const netVariants = {
          tri_prism: [
            {
              inc: `<rect x="46" y="16" width="84" height="32" ${W}/><rect x="46" y="48" width="84" height="32" ${W}/><polygon points="130,48 162,64 130,80" ${W}/>`,
              add: `<rect x="46" y="80" width="84" height="32" ${G}/><polygon points="46,48 14,64 46,80" ${G}/>`,
              desc: 'Add 1 more rectangle (to make 3 rectangular faces) and 1 triangle on the opposite side (2 triangular ends).',
            },
            {
              inc: `<rect x="46" y="16" width="84" height="32" ${W}/><rect x="46" y="48" width="84" height="32" ${W}/><rect x="46" y="80" width="84" height="32" ${W}/>`,
              add: `<polygon points="46,48 14,64 46,80" ${G}/><polygon points="130,48 162,64 130,80" ${G}/>`,
              desc: 'Add 2 congruent triangular end faces on opposite edges of the middle rectangle (3 rectangles + 2 triangles).',
            },
            {
              inc: `<rect x="46" y="48" width="84" height="32" ${W}/><rect x="46" y="80" width="84" height="32" ${W}/><polygon points="46,48 14,64 46,80" ${W}/>`,
              add: `<rect x="46" y="16" width="84" height="32" ${G}/><polygon points="130,48 162,64 130,80" ${G}/>`,
              desc: 'Add the top rectangular face and the right-hand triangular end face (3 rectangles + 2 triangles).',
            },
            {
              inc: `<rect x="46" y="16" width="84" height="32" ${W}/><rect x="46" y="48" width="84" height="32" ${W}/><polygon points="46,16 14,32 46,48" ${W}/>`,
              add: `<rect x="46" y="80" width="84" height="32" ${G}/><polygon points="130,16 162,32 130,48" ${G}/>`,
              desc: 'Add the bottom rectangular face and the matching right-hand triangular end (3 rectangles + 2 triangles).',
            },
          ],
          cube: [
            {
              inc: `<rect x="46" y="42" width="28" height="28" ${W}/><rect x="74" y="42" width="28" height="28" ${W}/><rect x="102" y="42" width="28" height="28" ${W}/><rect x="74" y="14" width="28" height="28" ${W}/>`,
              add: `<rect x="130" y="42" width="28" height="28" ${G}/><rect x="74" y="70" width="28" height="28" ${G}/>`,
              desc: 'Add 2 more squares (total 6 congruent square faces).',
            },
            {
              inc: `<rect x="30" y="42" width="28" height="28" ${W}/><rect x="58" y="42" width="28" height="28" ${W}/><rect x="86" y="42" width="28" height="28" ${W}/><rect x="114" y="42" width="28" height="28" ${W}/>`,
              add: `<rect x="58" y="14" width="28" height="28" ${G}/><rect x="86" y="70" width="28" height="28" ${G}/>`,
              desc: 'Add 1 square above and 1 square below the row of four (total 6 congruent squares).',
            },
            {
              inc: `<rect x="46" y="42" width="28" height="28" ${W}/><rect x="74" y="42" width="28" height="28" ${W}/><rect x="102" y="42" width="28" height="28" ${W}/><rect x="46" y="14" width="28" height="28" ${W}/>`,
              add: `<rect x="130" y="42" width="28" height="28" ${G}/><rect x="102" y="70" width="28" height="28" ${G}/>`,
              desc: 'Add 1 square on the right of the strip and 1 square below to complete the 6-square cube net.',
            },
            {
              inc: `<rect x="32" y="18" width="28" height="28" ${W}/><rect x="60" y="18" width="28" height="28" ${W}/><rect x="60" y="46" width="28" height="28" ${W}/><rect x="88" y="46" width="28" height="28" ${W}/>`,
              add: `<rect x="88" y="74" width="28" height="28" ${G}/><rect x="116" y="74" width="28" height="28" ${G}/>`,
              desc: 'Continue the staircase pattern by adding 2 more squares (total 6 congruent squares).',
            },
          ],
          cuboid: [
            {
              inc: `<rect x="34" y="40" width="44" height="26" ${W}/><rect x="78" y="40" width="26" height="26" ${W}/><rect x="104" y="40" width="44" height="26" ${W}/><rect x="34" y="14" width="44" height="26" ${W}/>`,
              add: `<rect x="148" y="40" width="26" height="26" ${G}/><rect x="34" y="66" width="44" height="26" ${G}/>`,
              desc: 'Add the remaining 2 rectangular faces (total 6 faces in 3 opposite pairs).',
            },
            {
              inc: `<rect x="20" y="42" width="42" height="26" ${W}/><rect x="62" y="42" width="24" height="26" ${W}/><rect x="86" y="42" width="42" height="26" ${W}/><rect x="128" y="42" width="24" height="26" ${W}/>`,
              add: `<rect x="20" y="16" width="42" height="26" ${G}/><rect x="86" y="68" width="42" height="26" ${G}/>`,
              desc: 'Add the top and bottom rectangular faces (total 6 rectangular faces in 3 congruent pairs).',
            },
            {
              inc: `<rect x="34" y="40" width="44" height="26" ${W}/><rect x="78" y="40" width="26" height="26" ${W}/><rect x="104" y="40" width="44" height="26" ${W}/><rect x="104" y="66" width="44" height="26" ${W}/>`,
              add: `<rect x="148" y="40" width="26" height="26" ${G}/><rect x="104" y="14" width="44" height="26" ${G}/>`,
              desc: 'Add 1 narrow end rectangle and 1 top rectangular face (total 6 faces).',
            },
            {
              inc: `<rect x="34" y="40" width="44" height="26" ${W}/><rect x="78" y="40" width="26" height="26" ${W}/><rect x="34" y="14" width="44" height="26" ${W}/><rect x="34" y="66" width="44" height="26" ${W}/>`,
              add: `<rect x="104" y="40" width="44" height="26" ${G}/><rect x="148" y="40" width="26" height="26" ${G}/>`,
              desc: 'Add the opposite long side face and the matching narrow end face (total 6 faces).',
            },
          ],
          sq_pyr: [
            {
              inc: `<rect x="74" y="44" width="34" height="34" ${W}/><polygon points="74,44 91,12 108,44" ${W}/><polygon points="108,44 140,61 108,78" ${W}/>`,
              add: `<polygon points="74,78 91,110 108,78" ${G}/><polygon points="74,44 42,61 74,78" ${G}/>`,
              desc: 'Add 2 more triangles on the remaining two edges of the square base (1 square + 4 triangles).',
            },
            {
              inc: `<rect x="74" y="44" width="34" height="34" ${W}/><polygon points="74,44 91,12 108,44" ${W}/><polygon points="74,78 91,110 108,78" ${W}/>`,
              add: `<polygon points="74,44 42,61 74,78" ${G}/><polygon points="108,44 140,61 108,78" ${G}/>`,
              desc: 'Add 2 congruent triangular faces on the left and right edges of the square base (1 square + 4 triangles).',
            },
            {
              inc: `<rect x="74" y="44" width="34" height="34" ${W}/><polygon points="74,44 42,61 74,78" ${W}/><polygon points="74,78 91,110 108,78" ${W}/>`,
              add: `<polygon points="74,44 91,12 108,44" ${G}/><polygon points="108,44 140,61 108,78" ${G}/>`,
              desc: 'Add 2 more triangular faces on the top and right edges of the square base (1 square + 4 triangles).',
            },
            {
              inc: `<rect x="74" y="44" width="34" height="34" ${W}/><polygon points="74,44 91,12 108,44" ${W}/>`,
              add: `<polygon points="108,44 140,61 108,78" ${G}/><polygon points="74,78 91,110 108,78" ${G}/><polygon points="74,44 42,61 74,78" ${G}/>`,
              desc: 'Add 3 more triangular faces on the remaining three edges of the square base (1 square + 4 triangles).',
            },
          ],
          cylinder: [
            {
              inc: `<rect x="44" y="42" width="100" height="44" ${W}/><circle cx="94" cy="24" r="18" ${W}/>`,
              add: `<circle cx="94" cy="104" r="18" ${G}/>`,
              desc: 'Add 1 congruent circular base on the opposite edge of the rectangle (1 rectangle + 2 circles).',
            },
            {
              inc: `<rect x="44" y="42" width="100" height="44" ${W}/><circle cx="94" cy="104" r="18" ${W}/>`,
              add: `<circle cx="94" cy="24" r="18" ${G}/>`,
              desc: 'Add 1 congruent circular face along the top edge of the rectangle (1 rectangle + 2 circles).',
            },
            {
              inc: `<rect x="44" y="42" width="100" height="44" ${W}/><circle cx="64" cy="24" r="18" ${W}/>`,
              add: `<circle cx="124" cy="104" r="18" ${G}/>`,
              desc: 'Add 1 congruent circular face touching the bottom edge of the rectangle (1 rectangle + 2 circles).',
            },
            {
              inc: `<rect x="64" y="16" width="44" height="94" ${W}/><circle cx="46" cy="63" r="18" ${W}/>`,
              add: `<circle cx="126" cy="63" r="18" ${G}/>`,
              desc: 'Add 1 congruent circular base on the opposite side of the vertical rectangle (1 rectangle + 2 circles).',
            },
          ],
          tri_pyr: [
            {
              inc: `<polygon points="70,80 110,80 90,46" ${W}/><polygon points="70,80 110,80 90,114" ${W}/>`,
              add: `<polygon points="70,80 90,46 50,46" ${G}/><polygon points="110,80 90,46 130,46" ${G}/>`,
              desc: 'Add 2 more triangles attached to the other two edges of the central triangle (total 4 triangles).',
            },
            {
              inc: `<polygon points="70,80 110,80 90,46" ${W}/><polygon points="70,80 90,46 50,46" ${W}/>`,
              add: `<polygon points="70,80 110,80 90,114" ${G}/><polygon points="110,80 90,46 130,46" ${G}/>`,
              desc: 'Add 2 more equilateral triangles on the remaining two edges of the centre triangle (total 4 triangles).',
            },
            {
              inc: `<polygon points="70,80 110,80 90,46" ${W}/><polygon points="110,80 90,46 130,46" ${W}/>`,
              add: `<polygon points="70,80 110,80 90,114" ${G}/><polygon points="70,80 90,46 50,46" ${G}/>`,
              desc: 'Add 2 more triangular faces to complete the 4 triangular faces of the tetrahedron.',
            },
            {
              inc: `<polygon points="70,80 110,80 90,46" ${W}/><polygon points="70,80 110,80 90,114" ${W}/><polygon points="70,80 90,46 50,46" ${W}/>`,
              add: `<polygon points="110,80 90,46 130,46" ${G}/>`,
              desc: 'Add 1 more congruent triangle on the right edge of the centre triangle (total 4 triangles).',
            },
          ],
          cone: [
            {
              inc: `<path d="M92,16 L46,74 A58,58 0 0,0 138,74 Z" ${W}/>`,
              add: `<circle cx="92" cy="100" r="18" ${G}/>`,
              desc: 'Add 1 circular base touching the curved arc of the sector (1 sector + 1 circular base).',
            },
            {
              inc: `<path d="M30,63 L92,26 A64,64 0 0,1 92,100 Z" ${W}/>`,
              add: `<circle cx="134" cy="63" r="18" ${G}/>`,
              desc: 'Add 1 circular base tangent to the curved arc of the sector (1 sector + 1 circle).',
            },
            {
              inc: `<circle cx="92" cy="96" r="18" ${W}/>`,
              add: `<path d="M92,16 L48,72 A56,56 0 0,0 136,72 Z" ${G}/>`,
              desc: 'Add the curved lateral sector touching the circular base (1 circular base + 1 sector).',
            },
            {
              inc: `<path d="M154,63 L92,26 A64,64 0 0,0 92,100 Z" ${W}/>`,
              add: `<circle cx="50" cy="63" r="18" ${G}/>`,
              desc: 'Add 1 circular base tangent to the curved arc on the left (1 sector + 1 circle).',
            },
          ],
          pent_prism: [
            {
              inc: `<rect x="24" y="42" width="26" height="42" ${W}/><rect x="50" y="42" width="26" height="42" ${W}/><rect x="76" y="42" width="26" height="42" ${W}/><rect x="102" y="42" width="26" height="42" ${W}/><polygon points="76,42 102,42 108,24 89,12 70,24" ${W}/>`,
              add: `<rect x="128" y="42" width="26" height="42" ${G}/><polygon points="76,84 102,84 108,102 89,114 70,102" ${G}/>`,
              desc: 'Add 1 more rectangle (total 5 rectangles) and 1 pentagonal base on the bottom edge (2 pentagons).',
            },
            {
              inc: `<rect x="24" y="42" width="26" height="42" ${W}/><rect x="50" y="42" width="26" height="42" ${W}/><rect x="76" y="42" width="26" height="42" ${W}/><rect x="102" y="42" width="26" height="42" ${W}/><rect x="128" y="42" width="26" height="42" ${W}/>`,
              add: `<polygon points="76,42 102,42 108,24 89,12 70,24" ${G}/><polygon points="76,84 102,84 108,102 89,114 70,102" ${G}/>`,
              desc: 'Add 2 regular pentagonal end faces on opposite edges of the rectangular strip (5 rectangles + 2 pentagons).',
            },
            {
              inc: `<rect x="24" y="42" width="26" height="42" ${W}/><rect x="50" y="42" width="26" height="42" ${W}/><rect x="76" y="42" width="26" height="42" ${W}/><rect x="102" y="42" width="26" height="42" ${W}/><polygon points="50,84 76,84 82,102 63,114 44,102" ${W}/>`,
              add: `<rect x="128" y="42" width="26" height="42" ${G}/><polygon points="50,42 76,42 82,24 63,12 44,24" ${G}/>`,
              desc: 'Add the 5th rectangular face and the top pentagonal base (5 rectangles + 2 pentagons).',
            },
            {
              inc: `<rect x="50" y="42" width="26" height="42" ${W}/><rect x="76" y="42" width="26" height="42" ${W}/><rect x="102" y="42" width="26" height="42" ${W}/><rect x="128" y="42" width="26" height="42" ${W}/><polygon points="102,42 128,42 134,24 115,12 96,24" ${W}/>`,
              add: `<rect x="24" y="42" width="26" height="42" ${G}/><polygon points="102,84 128,84 134,102 115,114 96,102" ${G}/>`,
              desc: 'Add 1 rectangular face on the left and 1 pentagonal base at the bottom (5 rectangles + 2 pentagons).',
            },
          ],
          hex_prism: [
            {
              inc: `<rect x="18" y="44" width="24" height="38" ${W}/><rect x="42" y="44" width="24" height="38" ${W}/><rect x="66" y="44" width="24" height="38" ${W}/><rect x="90" y="44" width="24" height="38" ${W}/><rect x="114" y="44" width="24" height="38" ${W}/><polygon points="66,44 90,44 100,28 90,12 66,12 56,28" ${W}/>`,
              add: `<rect x="138" y="44" width="24" height="38" ${G}/><polygon points="66,82 90,82 100,98 90,114 66,114 56,98" ${G}/>`,
              desc: 'Add 1 more rectangle (total 6 rectangles) and 1 hexagonal base on the opposite edge (2 hexagons).',
            },
            {
              inc: `<rect x="18" y="44" width="24" height="38" ${W}/><rect x="42" y="44" width="24" height="38" ${W}/><rect x="66" y="44" width="24" height="38" ${W}/><rect x="90" y="44" width="24" height="38" ${W}/><rect x="114" y="44" width="24" height="38" ${W}/><rect x="138" y="44" width="24" height="38" ${W}/>`,
              add: `<polygon points="66,44 90,44 100,28 90,12 66,12 56,28" ${G}/><polygon points="66,82 90,82 100,98 90,114 66,114 56,98" ${G}/>`,
              desc: 'Add 2 congruent hexagonal end faces on opposite edges of the 6-rectangle strip.',
            },
            {
              inc: `<rect x="42" y="44" width="24" height="38" ${W}/><rect x="66" y="44" width="24" height="38" ${W}/><rect x="90" y="44" width="24" height="38" ${W}/><rect x="114" y="44" width="24" height="38" ${W}/><rect x="138" y="44" width="24" height="38" ${W}/><polygon points="90,82 114,82 124,98 114,114 90,114 80,98" ${W}/>`,
              add: `<rect x="18" y="44" width="24" height="38" ${G}/><polygon points="90,44 114,44 124,28 114,12 90,12 80,28" ${G}/>`,
              desc: 'Add the 6th rectangular face on the left and the top hexagonal base (6 rectangles + 2 hexagons).',
            },
            {
              inc: `<rect x="18" y="44" width="24" height="38" ${W}/><rect x="42" y="44" width="24" height="38" ${W}/><rect x="66" y="44" width="24" height="38" ${W}/><rect x="90" y="44" width="24" height="38" ${W}/><rect x="114" y="44" width="24" height="38" ${W}/><polygon points="42,44 66,44 76,28 66,12 42,12 32,28" ${W}/>`,
              add: `<rect x="138" y="44" width="24" height="38" ${G}/><polygon points="42,82 66,82 76,98 66,114 42,114 32,98" ${G}/>`,
              desc: 'Add 1 more rectangular face on the right and 1 hexagonal base on the bottom (6 rectangles + 2 hexagons).',
            },
          ],
          rect_pyr: [
            {
              inc: `<rect x="64" y="48" width="56" height="30" ${W}/><polygon points="64,48 92,14 120,48" ${W}/><polygon points="120,48 156,63 120,78" ${W}/>`,
              add: `<polygon points="64,78 92,112 120,78" ${G}/><polygon points="64,48 28,63 64,78" ${G}/>`,
              desc: 'Add 2 more triangular faces on the bottom and left edges of the rectangular base (1 rectangle + 4 triangles).',
            },
            {
              inc: `<rect x="64" y="48" width="56" height="30" ${W}/><polygon points="64,48 92,14 120,48" ${W}/><polygon points="64,78 92,112 120,78" ${W}/>`,
              add: `<polygon points="64,48 28,63 64,78" ${G}/><polygon points="120,48 156,63 120,78" ${G}/>`,
              desc: 'Add 2 triangular faces on the two shorter sides of the rectangular base (1 rectangle + 4 triangles).',
            },
            {
              inc: `<rect x="64" y="48" width="56" height="30" ${W}/><polygon points="64,48 28,63 64,78" ${W}/><polygon points="120,48 156,63 120,78" ${W}/>`,
              add: `<polygon points="64,48 92,14 120,48" ${G}/><polygon points="64,78 92,112 120,78" ${G}/>`,
              desc: 'Add 2 triangular faces on the top and bottom edges of the rectangular base (1 rectangle + 4 triangles).',
            },
            {
              inc: `<rect x="64" y="48" width="56" height="30" ${W}/><polygon points="64,78 92,112 120,78" ${W}/><polygon points="64,48 28,63 64,78" ${W}/>`,
              add: `<polygon points="64,48 92,14 120,48" ${G}/><polygon points="120,48 156,63 120,78" ${G}/>`,
              desc: 'Add 2 more triangular faces on the top and right edges of the rectangle (1 rectangle + 4 triangles).',
            },
          ],
          pent_pyr: [
            {
              inc: `<polygon points="92,42 114,58 106,84 78,84 70,58" ${W}/><polygon points="92,42 114,58 124,26" ${W}/><polygon points="114,58 106,84 142,80" ${W}/><polygon points="78,84 70,58 42,80" ${W}/>`,
              add: `<polygon points="106,84 78,84 92,116" ${G}/><polygon points="70,58 92,42 60,26" ${G}/>`,
              desc: 'Add 2 more triangular faces on the remaining edges of the pentagonal base (1 pentagon + 5 triangles).',
            },
            {
              inc: `<polygon points="92,42 114,58 106,84 78,84 70,58" ${W}/><polygon points="106,84 78,84 92,116" ${W}/><polygon points="70,58 92,42 60,26" ${W}/><polygon points="92,42 114,58 124,26" ${W}/>`,
              add: `<polygon points="114,58 106,84 142,80" ${G}/><polygon points="78,84 70,58 42,80" ${G}/>`,
              desc: 'Add 2 more triangular faces on the left and right lower edges of the pentagon (1 pentagon + 5 triangles).',
            },
            {
              inc: `<polygon points="92,42 114,58 106,84 78,84 70,58" ${W}/><polygon points="106,84 78,84 92,116" ${W}/><polygon points="114,58 106,84 142,80" ${W}/>`,
              add: `<polygon points="92,42 114,58 124,26" ${G}/><polygon points="70,58 92,42 60,26" ${G}/><polygon points="78,84 70,58 42,80" ${G}/>`,
              desc: 'Add 3 more triangular faces on the remaining edges of the pentagon (1 pentagon + 5 triangles).',
            },
            {
              inc: `<polygon points="92,42 114,58 106,84 78,84 70,58" ${W}/><polygon points="78,84 70,58 42,80" ${W}/><polygon points="70,58 92,42 60,26" ${W}/><polygon points="106,84 78,84 92,116" ${W}/>`,
              add: `<polygon points="92,42 114,58 124,26" ${G}/><polygon points="114,58 106,84 142,80" ${G}/>`,
              desc: 'Add 2 more triangular faces on the two right-hand edges of the pentagon (1 pentagon + 5 triangles).',
            },
          ],
          hex_pyr: [
            {
              inc: `<polygon points="80,44 104,44 116,64 104,84 80,84 68,64" ${W}/><polygon points="80,44 104,44 92,14" ${W}/><polygon points="104,44 116,64 138,38" ${W}/><polygon points="80,84 68,64 46,90" ${W}/><polygon points="68,64 80,44 46,38" ${W}/>`,
              add: `<polygon points="116,64 104,84 138,90" ${G}/><polygon points="104,84 80,84 92,114" ${G}/>`,
              desc: 'Add 2 more triangular faces on the remaining edges of the hexagonal base (1 hexagon + 6 triangles).',
            },
            {
              inc: `<polygon points="80,44 104,44 116,64 104,84 80,84 68,64" ${W}/><polygon points="80,44 104,44 92,14" ${W}/><polygon points="104,84 80,84 92,114" ${W}/><polygon points="104,44 116,64 138,38" ${W}/>`,
              add: `<polygon points="116,64 104,84 138,90" ${G}/><polygon points="80,84 68,64 46,90" ${G}/><polygon points="68,64 80,44 46,38" ${G}/>`,
              desc: 'Add 3 more triangular faces on the remaining edges of the hexagonal base (1 hexagon + 6 triangles).',
            },
            {
              inc: `<polygon points="80,44 104,44 116,64 104,84 80,84 68,64" ${W}/><polygon points="104,44 116,64 138,38" ${W}/><polygon points="116,64 104,84 138,90" ${W}/><polygon points="80,84 68,64 46,90" ${W}/><polygon points="68,64 80,44 46,38" ${W}/>`,
              add: `<polygon points="80,44 104,44 92,14" ${G}/><polygon points="104,84 80,84 92,114" ${G}/>`,
              desc: 'Add 2 triangular faces on the top and bottom edges of the hexagon (1 hexagon + 6 triangles).',
            },
            {
              inc: `<polygon points="80,44 104,44 116,64 104,84 80,84 68,64" ${W}/><polygon points="80,44 104,44 92,14" ${W}/><polygon points="104,84 80,84 92,114" ${W}/><polygon points="80,84 68,64 46,90" ${W}/><polygon points="116,64 104,84 138,90" ${W}/>`,
              add: `<polygon points="104,44 116,64 138,38" ${G}/><polygon points="68,64 80,44 46,38" ${G}/>`,
              desc: 'Add 2 more triangular faces on the upper-left and upper-right edges of the hexagon (1 hexagon + 6 triangles).',
            },
          ],
        };
        const nList = netVariants[kind];
        const n = nList[vStyle % nList.length];
        return {
          promptHtml: `<p class="q-text">(a) Name the shape of the solid formed by the ${objLabel}. <i>(1 mark)</i></p>
            <p class="q-text">(b) The ${objLabel} is opened to form a flat shape. Complete the diagram below to show the net of the solid. <i>(2 marks — describe the missing faces and check the completed net in the solution.)</i></p>`,
          diagramHtml: `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;justify-content:center;">
            ${solids[kind]}
            <svg viewBox="0 0 185 126" width="175" height="118" aria-label="Incomplete net of ${name}">${n.inc}</svg>
          </div>`,
          answer: { a: pats, b: null },
          sampleText: { a: name },
          solutionHtml: `<b>(a) ${name}</b>.<br><b>(b)</b> ${n.desc}
            <div style="margin-top:6px;"><svg viewBox="0 0 185 126" width="175" height="118">${n.inc}${n.add}</svg></div>`,
        };
      }},
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [30, 12, 10], [32, 14, 11], [28, 11, 9], [35, 15, 11],
        [36, 14, 13], [25, 9, 8], [40, 17, 14], [34, 13, 12],
        [29, 12, 11], [38, 16, 13], [27, 10, 11], [33, 15, 12],
        [31, 13, 9], [42, 18, 15], [26, 11, 8], [37, 16, 14],
        [24, 8, 9], [26, 11, 7], [27, 14, 7], [29, 10, 8],
        [30, 12, 8], [31, 13, 10], [32, 13, 8], [33, 10, 11],
        [33, 20, 7], [34, 15, 9], [35, 9, 14], [35, 19, 7],
        [36, 13, 11], [36, 21, 6], [37, 17, 9], [38, 10, 13],
        [38, 19, 8], [39, 11, 15], [39, 21, 8], [40, 15, 12],
        [40, 23, 7], [41, 18, 12], [42, 11, 16], [42, 20, 12],
        [43, 13, 16], [43, 22, 11], [44, 16, 13], [45, 8, 19],
        [45, 16, 14], [46, 8, 18], [46, 19, 14], [47, 10, 17],
        [47, 20, 13], [48, 13, 17], [48, 23, 13], [49, 18, 15],
        [50, 11, 19], [50, 22, 13], [51, 14, 19], [51, 23, 15],
        [52, 16, 19], [53, 12, 21], [53, 21, 17], [54, 17, 19],
        [55, 13, 22],
      ],
      render([total, fb, bb], S) {
        const cr = total - fb - bb;
        return {
          promptHtml: `<p class="q-text">The incomplete tally chart below shows the favourite sport of Standard 5 Boys.</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Game</th><th>Tally</th><th>Frequency</th></tr>
              <tr><td>Cricket</td><td>&nbsp;</td><td>&nbsp;</td></tr>
              <tr><td>Football</td><td>${S.tally(fb)}</td><td>${fb}</td></tr>
              <tr><td>Basketball</td><td>${S.tally(bb)}</td><td>${bb}</td></tr>
            </table>
            <p class="q-text">If there are ${total} boys in Standard 5, complete the tally and frequency chart above. <i>(Enter the missing Cricket frequency below.)</i></p>`,
          diagramHtml: '',
          answer: cr,
          solutionHtml: `<b>Answer: Cricket Frequency = ${cr}</b> — ${total} &minus; (${fb} + ${bb}) = <b>${cr}</b>. Tally for Cricket: ${S.tally(cr)}`,
        };
      },
    },
    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction on music and news:' },
        { key: 'b', label: '(b) Percentage on other features:', unit: '%' },
        { key: 'c', label: '(c) Is Andy correct? (Yes / No):' },
      ],
      syllabusObj: [69, 95],
      variants: [
        [1, 2, 1, 5], [2, 5, 1, 4], [1, 2, 3, 10], [1, 4, 1, 5],
        [3, 10, 1, 4], [1, 2, 1, 4], [3, 5, 1, 4], [1, 5, 3, 10],
        [2, 5, 3, 10], [1, 4, 3, 10], [3, 10, 1, 5], [1, 2, 3, 20],
        [2, 5, 3, 20], [1, 4, 2, 5], [7, 20, 1, 4], [1, 2, 7, 20],
        [1, 2, 2, 5], [1, 2, 1, 10], [1, 2, 1, 20], [1, 4, 1, 2],
        [1, 4, 1, 10], [1, 4, 3, 5], [1, 4, 9, 20], [1, 4, 1, 20],
        [1, 4, 11, 20], [1, 4, 3, 20], [3, 4, 3, 20], [1, 4, 7, 20],
        [1, 5, 1, 2], [3, 4, 1, 10], [1, 5, 3, 5], [3, 4, 1, 20],
        [1, 5, 7, 10], [1, 5, 1, 4], [1, 5, 9, 20], [1, 5, 1, 10],
        [1, 5, 11, 20], [2, 5, 1, 2], [1, 5, 1, 20], [2, 5, 7, 20],
        [1, 5, 3, 20], [2, 5, 9, 20], [1, 5, 7, 20], [3, 5, 3, 10],
        [2, 5, 1, 5], [1, 10, 1, 2], [2, 5, 1, 10], [1, 10, 3, 4],
        [2, 5, 1, 20], [1, 10, 3, 5], [1, 10, 7, 10], [3, 5, 1, 10],
        [1, 10, 11, 20], [3, 5, 1, 20], [3, 10, 1, 2], [3, 5, 3, 20],
        [3, 10, 2, 5], [1, 10, 1, 4], [3, 10, 3, 5], [1, 10, 1, 5],
        [3, 10, 9, 20],
      ],
      render([mn, md, nn, nd], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const sn = mn * nd + nn * md, sd = md * nd;
        const g = gcd(sn, sd);
        const fn = sn / g, fd = sd / g;
        const remPct = Math.round(((fd - fn) / fd) * 100);
        const newsPct = Math.round((nn / nd) * 100);
        const isMore = remPct > newsPct;
        const ansC = isMore ? [/^yes\b/i] : [/^no\b/i];
        return {
          promptHtml: `<p class="q-text">A radio station spends ${S.frac(mn, md)} of its broadcast time on music and ${S.frac(nn, nd)} of its time on news.</p>
            <p class="q-text">(a) What fraction of the total time is spent on music and news together? <i>(1 mark)</i></p>
            <p class="q-text">(b) The remaining time is spent on other features. What percentage of the time is spent on other features? <i>(2 marks)</i></p>
            <p class="q-text">(c) Andy complained to the station that they spend more time on other features than on news. Is he correct? Use calculation to support your answer. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: { str: `${fn}/${fd}`, dec: fn / fd }, b: remPct, c: ansC },
          sampleText: { c: isMore ? 'Yes' : 'No' },
          solutionHtml: `<b>(a) ${fn}/${fd}</b> — ${mn}/${md} + ${nn}/${nd} = <b>${fn}/${fd}</b>.<br>
            <b>(b) ${remPct}%</b> — Remaining fraction = 1 &minus; ${fn}/${fd} = ${fd - fn}/${fd} = <b>${remPct}%</b>.<br>
            <b>(c) ${isMore ? 'Yes' : 'No'}</b> — News = ${nn}/${nd} = ${newsPct}%, Other features = ${remPct}%. Since ${remPct}% ${isMore ? '&gt;' : (remPct === newsPct ? '=' : '&lt;')} ${newsPct}%, Andy is <b>${isMore ? 'correct' : 'incorrect'}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Calories in Brian’s meal:' },
        { key: 'b', label: '(b) Nathan’s meal (self-check):' },
      ],
      syllabusObj: [31, 180],
      variants: [
        [[200, 140, 25, 100], [1, 2, 4, 0], [2, 1, 1, 1]], [[180, 150, 30, 90], [2, 1, 3, 0], [1, 2, 2, 1]],
        [[220, 120, 20, 80], [1, 2, 3, 0], [2, 1, 2, 1]], [[210, 130, 25, 95], [1, 2, 2, 0], [1, 2, 1, 2]],
        [[190, 160, 20, 110], [2, 1, 4, 0], [2, 1, 3, 1]], [[240, 140, 30, 100], [1, 2, 2, 0], [1, 2, 1, 2]],
        [[200, 150, 25, 85], [2, 1, 2, 0], [2, 1, 3, 1]], [[175, 140, 25, 90], [2, 2, 3, 0], [2, 1, 1, 2]],
        [[230, 125, 20, 95], [1, 2, 4, 0], [1, 2, 2, 2]], [[215, 135, 30, 100], [2, 1, 3, 0], [1, 2, 3, 1]],
        [[200, 160, 35, 80], [1, 2, 2, 0], [2, 1, 1, 2]], [[250, 120, 25, 75], [1, 2, 4, 0], [1, 2, 3, 2]],
        [[195, 145, 20, 105], [2, 1, 3, 0], [2, 1, 2, 1]], [[210, 150, 30, 85], [1, 2, 3, 0], [2, 1, 2, 1]],
        [[185, 130, 25, 90], [2, 2, 2, 0], [1, 2, 3, 2]], [[225, 140, 20, 100], [1, 2, 5, 0], [2, 1, 3, 1]],
        [[160, 115, 15, 75], [1, 2, 2, 0], [3, 1, 2, 1]], [[175, 125, 20, 85], [2, 3, 3, 0], [1, 2, 3, 2]],
        [[190, 135, 25, 95], [3, 1, 4, 0], [2, 3, 4, 3]], [[205, 145, 30, 105], [1, 2, 5, 0], [3, 1, 1, 1]],
        [[220, 155, 35, 115], [2, 3, 2, 0], [1, 2, 2, 2]], [[235, 165, 15, 125], [3, 1, 3, 0], [2, 3, 3, 3]],
        [[250, 175, 20, 75], [1, 2, 4, 0], [3, 1, 4, 1]], [[265, 110, 25, 85], [2, 3, 5, 0], [1, 2, 1, 2]],
        [[170, 120, 30, 95], [3, 1, 2, 0], [2, 3, 2, 3]], [[185, 130, 35, 105], [1, 2, 3, 0], [3, 1, 3, 1]],
        [[200, 140, 15, 115], [2, 3, 4, 0], [1, 2, 4, 2]], [[215, 150, 20, 125], [3, 1, 5, 0], [2, 3, 1, 3]],
        [[230, 160, 25, 75], [1, 2, 2, 0], [3, 1, 2, 1]], [[245, 170, 30, 85], [2, 3, 3, 0], [1, 2, 3, 2]],
        [[260, 180, 35, 95], [3, 1, 4, 0], [2, 3, 4, 3]], [[165, 115, 15, 105], [1, 2, 5, 0], [3, 1, 1, 1]],
        [[180, 125, 20, 115], [2, 3, 2, 0], [1, 2, 2, 2]], [[195, 135, 25, 125], [3, 1, 3, 0], [2, 3, 3, 3]],
        [[210, 145, 30, 75], [1, 2, 4, 0], [3, 1, 4, 1]], [[225, 155, 35, 85], [2, 3, 5, 0], [1, 2, 1, 2]],
        [[240, 165, 15, 95], [3, 1, 2, 0], [2, 3, 2, 3]], [[255, 175, 20, 105], [1, 2, 3, 0], [3, 1, 3, 1]],
        [[160, 110, 25, 115], [2, 3, 4, 0], [1, 2, 4, 2]], [[175, 120, 30, 125], [3, 1, 5, 0], [2, 3, 1, 3]],
        [[190, 130, 35, 75], [1, 2, 2, 0], [3, 1, 2, 1]], [[205, 140, 15, 85], [2, 3, 3, 0], [1, 2, 3, 2]],
        [[220, 150, 20, 95], [3, 1, 4, 0], [2, 3, 4, 3]], [[235, 160, 25, 105], [1, 2, 5, 0], [3, 1, 1, 1]],
        [[250, 170, 30, 115], [2, 3, 2, 0], [1, 2, 2, 2]], [[265, 180, 35, 125], [3, 1, 3, 0], [2, 3, 3, 3]],
        [[170, 115, 15, 75], [1, 2, 4, 0], [3, 1, 4, 1]], [[185, 125, 20, 85], [2, 3, 5, 0], [1, 2, 1, 2]],
        [[200, 135, 25, 95], [3, 1, 2, 0], [2, 3, 2, 3]], [[215, 145, 30, 105], [1, 2, 3, 0], [3, 1, 3, 1]],
        [[230, 155, 35, 115], [2, 3, 4, 0], [1, 2, 4, 2]], [[245, 165, 15, 125], [3, 1, 5, 0], [2, 3, 1, 3]],
        [[260, 175, 20, 75], [1, 2, 2, 0], [3, 1, 2, 1]], [[165, 110, 25, 85], [2, 3, 3, 0], [1, 2, 3, 2]],
        [[180, 120, 30, 95], [3, 1, 4, 0], [2, 3, 4, 3]], [[195, 130, 35, 105], [1, 2, 5, 0], [3, 1, 1, 1]],
        [[210, 140, 15, 115], [2, 3, 2, 0], [1, 2, 2, 2]], [[225, 150, 20, 125], [3, 1, 3, 0], [2, 3, 3, 3]],
        [[240, 160, 25, 75], [1, 2, 4, 0], [3, 1, 4, 1]], [[255, 170, 30, 85], [2, 3, 5, 0], [1, 2, 1, 2]],
        [[160, 180, 35, 95], [3, 1, 2, 0], [2, 3, 2, 3]],
      ],
      render([cals, brian, nathan]) {
        const foods = ['Chicken', 'Rice', 'Cucumber', 'Carrot'];
        const bTotal = cals.reduce((s, c, i) => s + c * brian[i], 0);
        const nTotal = cals.reduce((s, c, i) => s + c * nathan[i], 0);
        const nRows = foods.map((f, i) => `<tr><td>${f}</td><td>${nathan[i]}</td><td>${nathan[i] * cals[i]}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The table below gives the number of calories in ONE serving of food:</p>
            <table class="exam-table" style="width:76%;">
              <tr><th colspan="2">TABLE 1</th></tr>
              <tr><th>Food</th><th>Number of Calories per serving</th></tr>
              ${foods.map((f, i) => `<tr><td>${f}</td><td>${cals[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text">(a) Brian chose a meal made up of the foods shown below. Calculate the number of calories in Brian's meal. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:68%;">
              <tr><th colspan="2">TABLE 2 — Brian's Choice</th></tr>
              <tr><th>Food</th><th>Number of Servings</th></tr>
              <tr><td>Chicken</td><td>${brian[0]}</td></tr>
              <tr><td>Rice</td><td>${brian[1]}</td></tr>
              <tr><td>Cucumber</td><td>${brian[2]}</td></tr>
            </table>
            <p class="q-text">(b) Nathan has a meal consisting of <b>${nTotal} calories</b>. Select from the foods in Table 1 above to show one possible meal that Nathan had. <i>(3 marks — enter a valid combination and check against the example in the solution.)</i></p>`,
          diagramHtml: '',
          answer: { a: bTotal, b: null },
          solutionHtml: `<b>(a) ${bTotal} calories</b> — Chicken (${brian[0]} &times; ${cals[0]} = ${brian[0] * cals[0]}) + Rice (${brian[1]} &times; ${cals[1]} = ${brian[1] * cals[1]}) + Cucumber (${brian[2]} &times; ${cals[2]} = ${brian[2] * cals[2]}) = <b>${bTotal} calories</b>.<br>
            <b>(b) One valid meal totalling ${nTotal} calories:</b>
            <table class="exam-table" style="width:72%;margin-top:6px;">
              <tr><th>Food</th><th>Servings</th><th>Calories</th></tr>
              ${nRows}
              <tr><th colspan="2">Total</th><th>${nTotal}</th></tr>
            </table>`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction shaded:' },
        { key: 'b', label: '(b) Area of square WXYZ:', unit: 'cm²' },
        { key: 'c', label: '(c) Length of ONE side:', unit: 'cm' },
        { key: 'd', label: '(d) Length of base of shaded area:', unit: 'cm' },
      ],
      syllabusObj: [44, 153],
      variants: [
        [6, 2], [8, 2], [10, 2], [12, 2],
        [14, 2], [16, 2], [18, 2], [20, 2],
        [4, 2], [22, 2], [24, 2], [8, 1],
        [12, 1], [16, 1], [20, 1], [24, 1],
        [6, 2, 'PRZ'], [8, 2, 'PRZ'], [10, 2, 'PRZ'], [12, 2, 'PRZ'],
        [14, 2, 'PRZ'], [16, 2, 'PRZ'], [18, 2, 'PRZ'], [20, 2, 'PRZ'],
        [22, 2, 'PRZ'], [24, 2, 'PRZ'], [26, 2, 'PRZ'], [28, 2, 'PRZ'],
        [30, 2, 'PRZ'], [32, 2, 'PRZ'], [34, 2, 'PRZ'], [36, 2, 'PRZ'],
        [6, 2, 'QRY'], [8, 2, 'QRY'], [10, 2, 'QRY'], [12, 2, 'QRY'],
        [14, 2, 'QRY'], [16, 2, 'QRY'], [18, 2, 'QRY'], [20, 2, 'QRY'],
        [22, 2, 'QRY'], [24, 2, 'QRY'], [26, 2, 'QRY'], [28, 2, 'QRY'],
        [30, 2, 'QRY'], [32, 2, 'QRY'], [34, 2, 'QRY'], [36, 2, 'QRY'],
        [26, 2, 'PQR'], [28, 2, 'PQR'], [30, 2, 'PQR'], [32, 2, 'PQR'],
        [34, 2, 'PQR'], [36, 2, 'PQR'], [8, 1, 'WPZ'], [12, 1, 'WPZ'],
        [16, 1, 'WPZ'], [20, 1, 'WPZ'], [24, 1, 'WPZ'], [28, 1, 'WPZ'],
        [32, 1, 'WPZ'],
      ],
      render([side, partsShaded, region]) {
        const reg = region || (partsShaded === 2 ? 'PQR' : 'PMR');
        const regMap = {
          PQR: { poly: '72,24 152,24 112,184', baseLbl: 'PQ', showM: false },
          PMR: { poly: '72,24 112,24 112,184', baseLbl: 'PM', showM: true },
          MQR: { poly: '112,24 152,24 112,184', baseLbl: 'MQ', showM: true },
          PRZ: { poly: '72,24 32,184 112,184', baseLbl: 'ZR', showM: false },
          QRY: { poly: '152,24 112,184 192,184', baseLbl: 'RY', showM: false },
          WPZ: { poly: '32,24 72,24 32,184', baseLbl: 'WP', showM: false },
          QXY: { poly: '152,24 192,24 192,184', baseLbl: 'QX', showM: false },
        };
        const info = regMap[reg];
        const sqArea = side * side;
        const shArea = (sqArea * partsShaded) / 8;
        const fracStr = partsShaded === 2 ? '1/4' : '1/8';
        const fracDec = partsShaded / 8;
        const baseLen = partsShaded === 2 ? side / 2 : side / 4;
        const baseLbl = info.baseLbl;
        const shPoly = info.poly;
        return {
          promptHtml: `<p class="q-text">The square WXYZ below has been divided into eight equal parts.</p>`,
          diagramHtml: `<svg viewBox="0 0 224 214" width="212" height="202" aria-label="Square WXYZ divided into 8 equal parts">
            <defs>
              <pattern id="h43-${side}-${partsShaded}-${reg}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#555" stroke-width="1.2"/>
              </pattern>
            </defs>
            <polygon points="${shPoly}" fill="url(#h43-${side}-${partsShaded}-${reg})"/>
            <rect x="32" y="24" width="160" height="160" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="72" y1="24" x2="72" y2="184" stroke="#111" stroke-width="1"/>
            <line x1="112" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.2"/>
            <line x1="152" y1="24" x2="152" y2="184" stroke="#111" stroke-width="1"/>
            <line x1="72" y1="24" x2="32" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="72" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="152" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="152" y1="24" x2="192" y2="184" stroke="#111" stroke-width="1.3"/>
            <text x="26" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">W</text>
            <text x="72" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">P</text>
            ${info.showM ? '<text x="112" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">M</text>' : ''}
            <text x="152" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Q</text>
            <text x="198" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">X</text>
            <text x="26" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Z</text>
            <text x="112" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">R</text>
            <text x="198" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Y</text>
          </svg>
          <p class="q-text">(a) What FRACTION of the square is shaded? <i>(1 mark)</i></p>
          <p class="q-text">(b) The shaded area is ${shArea} cm<sup>2</sup>. What is the area of the square WXYZ in cm<sup>2</sup>? <i>(1 mark)</i></p>
          <p class="q-text">(c) What is the length of ONE side of the square? <i>(1 mark)</i></p>
          <p class="q-text">(d) What is the length of the base, ${baseLbl}, of the shaded area? <i>(2 marks)</i></p>`,
          answer: { a: { str: fracStr, dec: fracDec }, b: sqArea, c: side, d: baseLen },
          solutionHtml: `<b>(a) ${fracStr}</b> (${partsShaded}/8 = ${fracStr}).<br>
            <b>(b) ${sqArea} cm&sup2;</b> — ${shArea} &times; ${8 / partsShaded} = <b>${sqArea} cm&sup2;</b>.<br>
            <b>(c) ${side} cm</b> — &radic;${sqArea} = <b>${side} cm</b>.<br>
            <b>(d) ${baseLen} cm</b> — Area of shaded triangle = &frac12; &times; ${baseLbl} &times; ${side} = ${shArea} &rArr; ${baseLbl} = (2 &times; ${shArea}) &divide; ${side} = <b>${baseLen} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Capacity when full:', unit: 'litres' },
        { key: 'b', label: '(b) Height of aquarium:', unit: 'cm' },
      ],
      syllabusObj: [158, 162],
      variants: [
        [1, 4, 9, 40, 20], [1, 4, 12, 40, 30], [1, 3, 10, 50, 20], [1, 5, 8, 40, 25],
        [1, 4, 15, 50, 30], [2, 5, 16, 40, 25], [1, 3, 12, 40, 30], [3, 4, 27, 45, 20],
        [1, 2, 18, 40, 30], [1, 5, 9, 50, 30], [2, 3, 24, 60, 20], [1, 4, 10, 50, 20],
        [3, 5, 24, 40, 25], [1, 3, 15, 50, 30], [1, 4, 14, 40, 25], [2, 5, 18, 50, 30],
        [1, 2, 6, 40, 20], [1, 2, 10, 40, 25], [1, 2, 24, 40, 30], [1, 2, 15, 50, 30],
        [1, 2, 50, 50, 40], [1, 2, 30, 60, 20], [1, 2, 20, 80, 25], [1, 2, 18, 45, 20],
        [1, 3, 10, 50, 30], [1, 3, 10, 60, 20], [1, 3, 20, 60, 25], [1, 3, 30, 60, 30],
        [2, 3, 8, 40, 20], [2, 3, 24, 40, 30], [2, 3, 20, 50, 30], [2, 3, 20, 60, 20],
        [2, 3, 40, 60, 25], [2, 3, 60, 60, 30], [1, 4, 6, 40, 20], [1, 4, 9, 40, 30],
        [1, 4, 25, 50, 40], [1, 4, 15, 80, 25], [3, 4, 24, 40, 20], [3, 4, 45, 40, 30],
        [3, 4, 36, 60, 20], [1, 5, 8, 40, 20], [1, 5, 12, 40, 30], [1, 5, 10, 50, 25],
        [1, 5, 14, 50, 40], [1, 5, 12, 60, 25], [1, 5, 16, 80, 25], [2, 5, 10, 40, 25],
        [2, 5, 6, 50, 20], [2, 5, 10, 50, 25], [2, 5, 24, 50, 40], [2, 5, 18, 60, 25],
        [2, 5, 28, 80, 25], [3, 5, 12, 40, 25], [3, 5, 36, 40, 30], [3, 5, 33, 50, 20],
        [3, 5, 30, 50, 40], [3, 5, 27, 60, 25], [3, 5, 42, 80, 25], [4, 5, 20, 40, 25],
        [4, 5, 12, 50, 20],
      ],
      render([fn, fd, partL, len, wid], S) {
        const fullL = (partL * fd) / fn;
        const volCm3 = fullL * 1000;
        const h = volCm3 / (len * wid);
        return {
          promptHtml: `<p class="q-text">An aquarium when it is ${S.frac(fn, fd)} full holds ${partL} litres of water.</p>
            <p class="q-text">(a) If 1 litre = 1000 cm<sup>3</sup>, how many litres of water will the aquarium hold when full? <i>(2 marks)</i></p>
            <p class="q-text">(b) What is the height of the aquarium if it is ${len} cm long and ${wid} cm wide? <i>(3 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: fullL, b: h },
          solutionHtml: `<b>(a) ${fullL} litres</b> — Full capacity = ${partL} &times; ${fd}${fn > 1 ? ` &divide; ${fn}` : ''} = <b>${fullL} litres</b>.<br>
            <b>(b) ${h} cm</b> — Volume = ${fullL} &times; 1000 = ${volCm3.toLocaleString('en-US')} cm<sup>3</sup>. Height = ${volCm3.toLocaleString('en-US')} &divide; (${len} &times; ${wid}) = ${volCm3.toLocaleString('en-US')} &divide; ${len * wid} = <b>${h} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a) A onto B:' },
        { key: 'a2', label: '(a) B onto C:' },
        { key: 'b', label: '(b) Next two shapes (self-check):' },
        { key: 'c', label: '(c) Pattern transformation:' },
      ],
      syllabusObj: [119, 126],
      variants: [
        ['Reflection', 'Translation', 'cw', 0, 'house'], ['Reflection', 'Translation', 'ccw', 0, 'house'],
        ['Translation', 'Reflection', 'cw', 1, 'house'], ['Reflection', 'Translation', 'cw', 2, 'arrow'],
        ['Translation', 'Reflection', 'ccw', 0, 'arrow'], ['Reflection', 'Translation', 'cw', 3, 'flag'],
        ['Translation', 'Reflection', 'cw', 1, 'flag'], ['Reflection', 'Translation', 'ccw', 2, 'house'],
        ['Translation', 'Reflection', 'ccw', 3, 'arrow'], ['Reflection', 'Translation', 'cw', 1, 'arrow'],
        ['Translation', 'Reflection', 'cw', 2, 'house'], ['Reflection', 'Translation', 'ccw', 1, 'flag'],
        ['Translation', 'Reflection', 'ccw', 2, 'flag'], ['Reflection', 'Translation', 'cw', 0, 'arrow'],
        ['Translation', 'Reflection', 'cw', 0, 'flag'], ['Reflection', 'Translation', 'ccw', 3, 'house'],
        ['Reflection', 'Translation', 'ccw', 0, 'arrow'], ['Reflection', 'Translation', 'cw', 0, 'flag'],
        ['Reflection', 'Translation', 'ccw', 0, 'flag'], ['Reflection', 'Translation', 'cw', 0, 'lblock'],
        ['Reflection', 'Translation', 'ccw', 0, 'lblock'], ['Reflection', 'Translation', 'cw', 0, 'pencil'],
        ['Reflection', 'Translation', 'ccw', 0, 'pencil'], ['Reflection', 'Translation', 'cw', 0, 'rocket'],
        ['Reflection', 'Translation', 'ccw', 0, 'rocket'], ['Reflection', 'Translation', 'cw', 0, 'chevron'],
        ['Reflection', 'Translation', 'ccw', 0, 'chevron'], ['Translation', 'Reflection', 'cw', 0, 'house'],
        ['Translation', 'Reflection', 'ccw', 0, 'house'], ['Translation', 'Reflection', 'cw', 0, 'arrow'],
        ['Translation', 'Reflection', 'ccw', 0, 'flag'], ['Translation', 'Reflection', 'cw', 0, 'lblock'],
        ['Translation', 'Reflection', 'ccw', 0, 'lblock'], ['Translation', 'Reflection', 'cw', 0, 'pencil'],
        ['Translation', 'Reflection', 'ccw', 0, 'pencil'], ['Translation', 'Reflection', 'cw', 0, 'rocket'],
        ['Translation', 'Reflection', 'ccw', 0, 'rocket'], ['Translation', 'Reflection', 'cw', 0, 'chevron'],
        ['Translation', 'Reflection', 'ccw', 0, 'chevron'], ['Rotation', 'Translation', 'cw', 0, 'house'],
        ['Rotation', 'Translation', 'ccw', 0, 'house'], ['Rotation', 'Translation', 'cw', 0, 'arrow'],
        ['Rotation', 'Translation', 'ccw', 0, 'arrow'], ['Rotation', 'Translation', 'cw', 0, 'flag'],
        ['Rotation', 'Translation', 'ccw', 0, 'flag'], ['Rotation', 'Translation', 'cw', 0, 'lblock'],
        ['Rotation', 'Translation', 'ccw', 0, 'lblock'], ['Rotation', 'Translation', 'cw', 0, 'pencil'],
        ['Rotation', 'Translation', 'ccw', 0, 'pencil'], ['Rotation', 'Translation', 'cw', 0, 'rocket'],
        ['Rotation', 'Translation', 'ccw', 0, 'rocket'], ['Rotation', 'Translation', 'cw', 0, 'chevron'],
        ['Rotation', 'Translation', 'ccw', 0, 'chevron'], ['Translation', 'Rotation', 'cw', 0, 'house'],
        ['Translation', 'Rotation', 'ccw', 0, 'house'], ['Translation', 'Rotation', 'cw', 0, 'arrow'],
        ['Translation', 'Rotation', 'ccw', 0, 'arrow'], ['Translation', 'Rotation', 'cw', 0, 'flag'],
        ['Translation', 'Rotation', 'ccw', 0, 'flag'], ['Translation', 'Rotation', 'cw', 0, 'lblock'],
        ['Translation', 'Rotation', 'ccw', 0, 'lblock'],
      ],
      render([t1, t2, dir, startRot, motif]) {
        const pats = {
          Reflection: [/^(reflection|flip|mirror)$/i],
          Translation: [/^(translation|slide|shift)$/i],
          Rotation: [/^(rotation|turn|quarter\s+turn|90\s*°?\s*(clockwise|anti-?clockwise)?\s*(turn|rotation))$/i],
        };
        const pairKey = `${t1}_${t2}`;
        const diagMap = {
          Reflection_Translation: `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="126" y1="8" x2="126" y2="148" stroke="#111" stroke-width="1.4"/>
              <polygon points="80,18 32,76 92,50" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="68" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
              <polygon points="172,18 220,76 160,50" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="184" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
              <polygon points="172,88 220,146 160,120" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="184" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
              <line x1="94" y1="36" x2="156" y2="36" stroke="#111" stroke-width="1.2" marker-end="url(#t45-a)"/>
              <text x="136" y="28" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <line x1="176" y1="62" x2="176" y2="96" stroke="#111" stroke-width="1.2" marker-end="url(#t45-a)"/>
              <text x="160" y="84" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`,
          Translation_Reflection: `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="14" y1="84" x2="246" y2="84" stroke="#111" stroke-width="1.4"/>
              <polygon points="36,18 84,66 28,58" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="50" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
              <polygon points="154,18 202,66 146,58" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="168" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
              <polygon points="154,150 202,102 146,110" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="168" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
              <line x1="88" y1="42" x2="140" y2="42" stroke="#111" stroke-width="1.2" marker-end="url(#t45-b)"/>
              <text x="114" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <line x1="176" y1="68" x2="176" y2="100" stroke="#111" stroke-width="1.2" marker-end="url(#t45-b)"/>
              <text x="190" y="88" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`,
          Rotation_Translation: `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-c" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <circle cx="96" cy="72" r="3" fill="#111"/>
              <text x="84" y="84" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">O</text>
              <polygon points="96,72 52,72 52,40 70,40 70,56 96,56" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="64" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A</text>
              <polygon points="96,72 96,28 128,28 128,46 112,46 112,72" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="104" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
              <polygon points="186,72 186,28 218,28 218,46 202,46 202,72" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="194" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">C</text>
              <path d="M72,34 Q82,18 94,24" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#t45-c)"/>
              <text x="72" y="18" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <line x1="132" y1="50" x2="178" y2="50" stroke="#111" stroke-width="1.2" marker-end="url(#t45-c)"/>
              <text x="155" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`,
          Translation_Rotation: `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-d" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <polygon points="34,74 34,30 66,30 66,48 50,48 50,74" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="42" y="44" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A</text>
              <polygon points="124,74 124,30 156,30 156,48 140,48 140,74" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="132" y="44" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
              <circle cx="156" cy="74" r="3" fill="#111"/>
              <text x="142" y="88" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">O</text>
              <polygon points="156,74 200,74 200,106 182,106 182,90 156,90" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="188" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">C</text>
              <line x1="70" y1="50" x2="116" y2="50" stroke="#111" stroke-width="1.2" marker-end="url(#t45-d)"/>
              <text x="93" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <path d="M164,46 Q186,48 188,68" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#t45-d)"/>
              <text x="186" y="44" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`,
          Reflection_Rotation: `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-e" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="106" y1="10" x2="106" y2="146" stroke="#111" stroke-width="1.4"/>
              <polygon points="82,24 44,68 90,56" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="72" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A</text>
              <polygon points="130,24 168,68 122,56" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="140" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
              <circle cx="168" cy="68" r="3" fill="#111"/>
              <text x="176" y="72" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">O</text>
              <polygon points="212,68 168,106 180,60" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="188" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">C</text>
              <line x1="88" y1="36" x2="124" y2="36" stroke="#111" stroke-width="1.2" marker-end="url(#t45-e)"/>
              <text x="114" y="26" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <path d="M168,38 Q192,38 198,56" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#t45-e)"/>
              <text x="196" y="36" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`,
        };
        const diagA = diagMap[pairKey] || diagMap.Reflection_Translation;
        const drawMotif = (cx, cy, qTurns) => {
          const deg = qTurns * 90;
          const bodies = {
            house: '<polygon points="-14,-11 4,-11 16,0 4,11 -14,11" fill="#fff" stroke="#111" stroke-width="1.4"/>',
            arrow: '<polygon points="-14,-6 2,-6 2,-12 15,0 2,12 2,6 -14,6" fill="#fff" stroke="#111" stroke-width="1.4"/>',
            flag: '<path d="M-12,13 L-12,-13 L12,-5 L-12,3" fill="#fff" stroke="#111" stroke-width="1.4"/>',
            lblock: '<polygon points="-13,-12 -3,-12 -3,3 14,3 14,12 -13,12" fill="#fff" stroke="#111" stroke-width="1.4"/>',
            pencil: '<polygon points="-14,-6 6,-6 15,0 6,6 -14,6" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="6" y1="-6" x2="6" y2="6" stroke="#111" stroke-width="1.2"/>',
            rocket: '<polygon points="-13,-7 5,-7 15,0 5,7 -13,7 -8,0" fill="#fff" stroke="#111" stroke-width="1.4"/>',
            chevron: '<polygon points="-13,-11 2,-11 14,0 2,11 -13,11 -2,0" fill="#fff" stroke="#111" stroke-width="1.4"/>',
          };
          return `<g transform="translate(${cx},${cy}) rotate(${deg})">${bodies[motif] || bodies.house}</g>`;
        };
        const step = dir === 'cw' ? 1 : -1;
        const seq = [0, 1, 2, 3, 4, 5].map((i) => (((startRot + i * step) % 4) + 4) % 4);
        const dirWords = ['pointing right', 'pointing down', 'pointing left', 'pointing up'];
        return {
          promptHtml: `<p class="q-text">(a) Identify two transformations which move A onto C. <i>(2 marks)</i></p>`,
          diagramHtml: `${diagA}
            <p class="q-text" style="margin-top:8px;">(b) Draw the NEXT TWO shapes to continue the pattern. <i>(2 marks — describe their directions and check the worked solution.)</i></p>
            <svg viewBox="0 0 320 46" width="305" height="44" aria-label="Rotating shape sequence">
              ${[0, 1, 2, 3].map((i) => drawMotif(30 + i * 48, 23, seq[i])).join('')}
              <line x1="210" y1="38" x2="250" y2="38" stroke="#111" stroke-width="1.3"/>
              <line x1="262" y1="38" x2="302" y2="38" stroke="#111" stroke-width="1.3"/>
            </svg>
            <p class="q-text">(c) What transformation moves one shape to the next one in the sequence? <i>(1 mark)</i></p>`,
          answer: { a1: pats[t1], a2: pats[t2], b: null, c: pats.Rotation },
          sampleText: { a1: t1, a2: t2, c: 'Rotation' },
          solutionHtml: `<b>(a)</b> A &rarr; B is a <b>${t1}</b>; B &rarr; C is a <b>${t2}</b>.<br>
            <b>(b)</b> Next two shapes: <b>${dirWords[seq[4]]}</b>, then <b>${dirWords[seq[5]]}</b>:
            <svg viewBox="0 0 110 42" width="106" height="40" style="vertical-align:middle;">${drawMotif(28, 21, seq[4])}${drawMotif(78, 21, seq[5])}</svg><br>
            <b>(c) Rotation</b> (quarter turn / 90&deg; ${dir === 'cw' ? 'clockwise' : 'anti-clockwise'}).`,
        };
      }},
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean score:' },
        { key: 'b', label: '(b) Runs needed in next innings:' },
      ],
      syllabusObj: [188, 189],
      variants: [
        ['Chris', 35, 22, 93, 60], ['Brian', 42, 28, 50, 50], ['Kieron', 48, 36, 66, 55],
        ['Dwayne', 30, 45, 75, 55], ['Nicholas', 24, 51, 60, 50], ['Jason', 40, 55, 85, 65],
        ['Darren', 27, 48, 69, 52], ['Sunil', 33, 29, 88, 58], ['Shai', 54, 38, 70, 62],
        ['Akeal', 26, 44, 56, 48], ['Brandon', 39, 57, 69, 60], ['Evin', 46, 32, 78, 56],
        ['Rovman', 28, 62, 60, 58], ['Romario', 45, 37, 83, 60], ['Joshua', 31, 49, 76, 58],
        ['Lendl', 52, 41, 87, 65], ['Shivnarine', 18, 25, 65, 40], ['Ramnaresh', 25, 36, 56, 44],
        ['Denesh', 39, 58, 38, 52], ['Fidel', 46, 24, 74, 56], ['Jerome', 53, 35, 65, 60],
        ['Sulieman', 60, 46, 56, 64], ['Kemar', 22, 57, 92, 68], ['Devendra', 43, 45, 110, 71],
        ['Carlos', 50, 56, 101, 75], ['Shimron', 57, 22, 35, 45], ['Alzarri', 19, 33, 71, 49],
        ['Oshane', 26, 44, 62, 53], ['Obed', 33, 55, 53, 57], ['Kyle', 40, 21, 89, 61],
        ['Jayden', 47, 32, 80, 65], ['Gudakesh', 54, 43, 71, 60], ['Hayden', 61, 54, 62, 64],
        ['Keemo', 58, 30, 41, 54], ['Chemar', 20, 41, 77, 58], ['Yannic', 27, 52, 68, 53],
        ['Kevin', 34, 63, 59, 57], ['Johnson', 41, 29, 95, 61], ['Andre', 48, 40, 86, 65],
        ['Lendl', 55, 51, 77, 69], ['Malcolm', 31, 39, 38, 47], ['Vivian', 38, 50, 29, 51],
        ['Clive', 45, 61, 20, 46], ['Garfield', 52, 27, 56, 50], ['Gordon', 59, 38, 47, 54],
        ['Desmond', 21, 49, 83, 58], ['Richie', 28, 60, 74, 62], ['Carl', 35, 26, 110, 66],
        ['Ian', 42, 37, 101, 70], ['Michael', 49, 48, 92, 74], ['Joel', 56, 59, 83, 78],
        ['Alvin', 25, 36, 53, 43], ['Larry', 32, 47, 44, 47], ['Darren', 22, 34, 76, 50],
        ['Dwayne', 25, 39, 74, 53], ['Kieron', 28, 44, 72, 56], ['Nicholas', 31, 49, 70, 59],
        ['Jason', 34, 54, 68, 62], ['Sunil', 37, 59, 66, 60], ['Shai', 40, 34, 94, 63],
        ['Akeal', 43, 39, 92, 66],
      ],
      render([name, s1, s2, s3, targetMean]) {
        const sum3 = s1 + s2 + s3;
        const mean3 = sum3 / 3;
        const sum4 = targetMean * 4;
        const need = sum4 - sum3;
        return {
          promptHtml: `<p class="q-text">In three cricket innings ${name} scores ${s1} runs, ${s2} runs and ${s3} runs respectively.</p>
            <p class="q-text">(a) ${name}'${name.endsWith('s') ? '' : 's'} mean score is? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many runs must he score in his next innings in order to raise his mean score to ${targetMean}? <i>(3 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: mean3, b: need },
          solutionHtml: `<b>(a) ${mean3} runs</b> — Total = ${s1} + ${s2} + ${s3} = ${sum3}; Mean = ${sum3} &divide; 3 = <b>${mean3}</b>.<br>
            <b>(b) ${need} runs</b> — Total needed for 4 innings = 4 &times; ${targetMean} = ${sum4}; Next innings = ${sum4} &minus; ${sum3} = <b>${need} runs</b>.`,
        };
      },
    },
  ],
};
