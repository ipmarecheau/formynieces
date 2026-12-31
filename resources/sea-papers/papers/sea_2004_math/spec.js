/**
 * ============================================================================
 * T&T SEA 2004 Mathematics (043401/T&T SEA 2004) — Declarative Paper Spec
 * 50 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 *   - Section I:   Q1–Q13  (13 questions × 1 mark = 13 marks)
 *   - Section II:  Q14–Q37 (24 questions × 2 marks = 48 marks)
 *   - Section III: Q38–Q50 (13 questions × 3 marks = 39 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2004,
  code: '043401/T&T SEA 2004',
  title: 'T&T SEA 2004 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION I (Q1–Q13, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [2978, 1404], [3869, 1524], [4795, 2361], [5687, 3245], [6958, 2716], [7846, 3523],
        [8974, 4632], [4865, 1742], [5979, 2635], [6784, 3451], [7968, 4236], [8597, 5163],
        [9685, 4352], [3986, 1643], [5498, 2175], [7695, 3482], [6527, 5911], [6469, 3613],
        [7453, 4931], [9850, 4734], [4843, 1263], [6808, 1960], [8113, 4655], [2924, 1985],
        [8559, 1386], [3229, 1253], [3851, 2498], [6011, 3305], [9060, 6804], [4650, 4198],
        [2606, 1625], [2688, 1873], [2527, 1918], [9888, 2408], [6722, 3131], [6176, 3726],
        [8948, 4725], [2422, 1892], [7120, 6474], [3345, 2401], [2762, 1771], [8470, 6546],
        [4475, 2035], [7215, 3853], [4545, 3625], [5694, 2929], [2808, 1356], [8840, 5771],
        [3910, 2510], [9665, 2479], [8288, 2434], [7799, 6214], [6663, 2829], [4883, 1210],
        [7794, 1544], [8439, 7141], [4166, 3022], [3888, 2795], [3908, 2415], [9874, 4578],
        [6466, 2155],
      ],
      render([a, b]) {
        const ans = a - b;
        const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return {
          promptHtml: `<div style="font-family:'Times New Roman',serif;font-size:17px;line-height:1.4;margin-left:18px;display:inline-block;text-align:right;">
            <div>${fmt(a)}</div>
            <div style="border-bottom:1.4px solid #111;padding-bottom:2px;">&minus; ${fmt(b)}</div>
            <div style="border-bottom:1.4px solid #111;height:16px;"></div>
          </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Subtract column by column: ${fmt(a)} &minus; ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['ten thousand and twelve', 10012], ['twenty thousand and fifteen', 20015],
        ['thirty thousand and eight', 30008], ['forty thousand and twenty-four', 40024],
        ['fifty thousand and six', 50006], ['sixty thousand and nineteen', 60019],
        ['seventy thousand and thirty-five', 70035], ['eighty thousand and four', 80004],
        ['ninety thousand and forty-two', 90042], ['twelve thousand and seven', 12007],
        ['fifteen thousand and thirty', 15030], ['twenty-five thousand and nine', 25009],
        ['thirty-four thousand and sixteen', 34016], ['forty-eight thousand and five', 48005],
        ['sixty-two thousand and eighty', 62080], ['eighty-one thousand and eleven', 81011],
        ['ten thousand and five', 10005], ['ten thousand and eighteen', 10018],
        ['ten thousand and forty-five', 10045], ['ten thousand,  two hundred and seven', 10207],
        ['eleven thousand and nine', 11009], ['thirteen thousand and four', 13004],
        ['fourteen thousand and twenty-six', 14026], ['sixteen thousand and eight', 16008],
        ['seventeen thousand and fifty', 17050], ['eighteen thousand and thirteen', 18013],
        ['nineteen thousand and two', 19002], ['twenty thousand and seven', 20007],
        ['twenty thousand and thirty-eight', 20038], ['twenty-one thousand and four', 21004],
        ['twenty-two thousand and nineteen', 22019], ['twenty-three thousand and sixty', 23060],
        ['twenty-four thousand and five', 24005], ['twenty-six thousand and fourteen', 26014],
        ['twenty-seven thousand and three', 27003], ['twenty-eight thousand and forty', 28040],
        ['twenty-nine thousand and eleven', 29011], ['thirty thousand and fourteen', 30014],
        ['thirty thousand and fifty-two', 30052], ['thirty-one thousand and six', 31006],
        ['thirty-two thousand and eighteen', 32018], ['thirty-five thousand and seven', 35007],
        ['thirty-six thousand and twenty-five', 36025], ['thirty-seven thousand and nine', 37009],
        ['thirty-eight thousand and forty', 38040], ['thirty-nine thousand and fifteen', 39015],
        ['forty thousand and nine', 40009], ['forty-one thousand and twelve', 41012],
        ['forty-two thousand and six', 42006], ['forty-three thousand and seventy', 43070],
        ['forty-five thousand and eighteen', 45018], ['forty-six thousand and three', 46003],
        ['forty-seven thousand and twenty-nine', 47029], ['forty-nine thousand and eight', 49008],
        ['fifty thousand and seventeen', 50017], ['fifty-one thousand and four', 51004],
        ['fifty-two thousand and thirty-six', 52036], ['fifty-three thousand and nine', 53009],
        ['fifty-four thousand and eighty', 54080], ['fifty-six thousand and twelve', 56012],
        ['fifty-seven thousand and five', 57005],
      ],
      render([words, num]) {
        const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures: ${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt(num)}</b> — "${words}" is written in figures as <b>${fmt(num)}</b> (mind the zero placeholders).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [6, 3],
      variants: [
        [[2, 3, 4, 6], 'LARGEST'], [[1, 5, 3, 8], 'LARGEST'], [[4, 0, 7, 2], 'LARGEST'],
        [[3, 9, 1, 5], 'LARGEST'], [[6, 2, 8, 4], 'LARGEST'], [[5, 7, 0, 9], 'LARGEST'],
        [[1, 4, 6, 9], 'LARGEST'], [[2, 7, 3, 8], 'LARGEST'], [[3, 5, 1, 7], 'SMALLEST'],
        [[6, 2, 9, 4], 'SMALLEST'], [[8, 1, 5, 3], 'SMALLEST'], [[7, 4, 2, 9], 'SMALLEST'],
        [[5, 8, 3, 6], 'LARGEST'], [[9, 1, 4, 7], 'SMALLEST'], [[2, 6, 5, 9], 'LARGEST'],
        [[4, 8, 1, 6], 'SMALLEST'], [[9, 6, 1, 4], 'LARGEST'], [[4, 3, 1, 6], 'SMALLEST'],
        [[3, 5, 2, 7], 'LARGEST'], [[6, 1, 8, 5], 'LARGEST'], [[6, 9, 3, 2], 'SMALLEST'],
        [[0, 1, 8, 2], 'LARGEST'], [[6, 2, 4, 3], 'SMALLEST'], [[0, 6, 4, 2], 'LARGEST'],
        [[3, 6, 5, 2], 'SMALLEST'], [[8, 0, 2, 4], 'LARGEST'], [[6, 5, 4, 3], 'SMALLEST'],
        [[6, 0, 4, 5], 'LARGEST'], [[9, 5, 1, 2], 'SMALLEST'], [[0, 5, 7, 9], 'LARGEST'],
        [[5, 2, 4, 3], 'SMALLEST'], [[6, 3, 7, 9], 'LARGEST'], [[3, 8, 9, 6], 'SMALLEST'],
        [[5, 2, 6, 7], 'LARGEST'], [[9, 8, 6, 7], 'SMALLEST'], [[4, 2, 7, 1], 'LARGEST'],
        [[7, 6, 3, 9], 'SMALLEST'], [[1, 9, 8, 0], 'LARGEST'], [[2, 9, 8, 7], 'SMALLEST'],
        [[4, 8, 5, 6], 'LARGEST'], [[7, 2, 6, 9], 'SMALLEST'], [[6, 4, 7, 5], 'LARGEST'],
        [[8, 2, 6, 9], 'SMALLEST'], [[5, 4, 9, 7], 'LARGEST'], [[8, 5, 2, 1], 'SMALLEST'],
        [[6, 9, 2, 5], 'LARGEST'], [[7, 8, 2, 1], 'SMALLEST'], [[1, 0, 7, 2], 'LARGEST'],
        [[5, 1, 9, 4], 'SMALLEST'], [[4, 1, 8, 6], 'LARGEST'], [[8, 7, 3, 9], 'SMALLEST'],
        [[0, 1, 2, 3], 'LARGEST'], [[7, 2, 8, 6], 'SMALLEST'], [[8, 4, 5, 3], 'SMALLEST'],
        [[2, 4, 5, 1], 'LARGEST'], [[8, 3, 2, 1], 'SMALLEST'], [[7, 0, 9, 6], 'LARGEST'],
        [[5, 4, 8, 9], 'SMALLEST'], [[9, 5, 6, 8], 'LARGEST'], [[9, 8, 3, 4], 'SMALLEST'],
        [[3, 9, 1, 7], 'LARGEST'],
      ],
      render([digits, mode]) {
        const sorted = [...digits].sort((a, b) => (mode === 'LARGEST' ? b - a : a - b));
        const ans = Number(sorted.join(''));
        return {
          promptHtml: `<p class="q-text">What is the <b>${mode}</b> number that can be formed using the digits ${digits.slice(0, 3).join(', ')} and ${digits[3]}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Arrange the digits in ${mode === 'LARGEST' ? 'descending' : 'ascending'} order: ${sorted.join(', ')} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79],
      variants: [
        ['0.12', '1.20'], ['2.05', '0.25'], ['0.34', '0.43'], ['1.50', '1.05'], ['0.08', '0.80'],
        ['3.14', '3.41'], ['0.75', '0.57'], ['2.60', '2.06'], ['0.19', '0.91'], ['4.02', '4.20'],
        ['0.63', '0.36'], ['1.08', '1.80'], ['5.10', '5.01'], ['0.45', '0.54'], ['2.30', '2.03'],
        ['0.09', '0.90'], ['0.14', '0.41'], ['0.52', '0.25'], ['1.06', '1.60'], ['2.40', '2.04'],
        ['0.07', '0.70'], ['3.09', '3.90'], ['0.83', '0.38'], ['4.50', '4.05'], ['0.29', '0.92'],
        ['1.35', '1.53'], ['5.04', '5.40'], ['0.68', '0.86'], ['2.17', '2.71'], ['0.40', '0.04'],
        ['6.02', '6.20'], ['0.74', '0.47'], ['3.60', '3.06'], ['0.15', '0.51'], ['7.08', '7.80'],
        ['1.24', '1.42'], ['0.89', '0.98'], ['4.10', '4.01'], ['0.32', '0.23'], ['2.09', '2.90'],
        ['8.03', '8.30'], ['0.56', '0.65'], ['3.28', '3.82'], ['0.06', '0.60'], ['5.70', '5.07'],
        ['1.49', '1.94'], ['0.71', '0.17'], ['6.30', '6.03'], ['0.28', '0.82'], ['2.45', '2.54'],
        ['9.01', '9.10'], ['0.94', '0.49'], ['4.80', '4.08'], ['0.13', '0.31'], ['7.20', '7.02'],
        ['1.67', '1.76'], ['0.58', '0.85'], ['3.05', '3.50'], ['0.46', '0.64'], ['8.40', '8.04'],
        ['0.37', '0.73'],
      ],
      render([a, b]) {
        const ans = Number(a) > Number(b) ? '>' : '<';
        return {
          promptHtml: `<p class="q-text">Write the symbol, <b>&gt;</b> or <b>&lt;</b>, in the box below to complete the statement correctly.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${a} <span style="display:inline-block;width:28px;height:22px;border:1.3px solid #111;vertical-align:middle;margin:0 6px;"></span> ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans === '<' ? '&lt;' : '&gt;'}</b> — Comparing place values, ${a} is ${ans === '<' ? 'less than' : 'greater than'} ${b}, so ${a} <b>${ans === '<' ? '&lt;' : '&gt;'}</b> ${b}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [53, 57],
      variants: [
        [5, 3, 7, 1, 9], [4, 2, 6, 3, 7], [3, 1, 8, 4, 7], [6, 2, 5, 1, 5], [2, 3, 9, 4, 8],
        [7, 1, 4, 2, 5], [5, 2, 6, 5, 9], [3, 3, 4, 2, 7], [8, 1, 3, 3, 5], [4, 4, 5, 1, 7],
        [6, 1, 2, 4, 9], [9, 2, 3, 3, 8], [5, 1, 6, 3, 7], [2, 2, 7, 5, 9], [4, 3, 8, 2, 11],
        [6, 4, 5, 3, 11], [6, 3, 8, 1, 7], [2, 1, 3, 3, 8], [8, 4, 8, 4, 9], [5, 7, 4, 1, 12],
        [6, 3, 6, 1, 11], [8, 3, 8, 3, 7], [4, 1, 4, 1, 5], [6, 4, 8, 3, 11], [3, 3, 9, 2, 7],
        [4, 5, 8, 1, 9], [4, 2, 9, 4, 9], [2, 1, 7, 2, 5], [3, 1, 8, 5, 8], [7, 1, 3, 7, 12],
        [7, 4, 6, 2, 7], [2, 2, 5, 1, 5], [7, 3, 6, 1, 7], [5, 1, 3, 3, 5], [9, 1, 5, 1, 12],
        [8, 1, 7, 1, 7], [3, 3, 2, 1, 10], [4, 1, 9, 7, 10], [5, 7, 7, 1, 10], [5, 4, 6, 2, 9],
        [4, 1, 7, 1, 8], [3, 1, 2, 4, 11], [4, 1, 6, 3, 10], [2, 3, 2, 1, 10], [8, 1, 5, 2, 9],
        [3, 1, 9, 9, 11], [6, 1, 8, 1, 12], [8, 1, 8, 1, 12], [6, 3, 7, 3, 10], [2, 5, 4, 1, 8],
        [7, 3, 9, 1, 5], [6, 5, 7, 1, 7], [9, 5, 3, 1, 11], [7, 3, 2, 1, 7], [9, 3, 9, 1, 8],
        [9, 9, 3, 1, 11], [8, 1, 6, 2, 9], [5, 5, 7, 1, 11], [9, 1, 4, 1, 12], [5, 2, 8, 2, 7],
        [2, 3, 3, 3, 10],
      ],
      render([w1, n1, w2, n2, d], S) {
        const w = w1 + w2, n = n1 + n2;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(n, d);
        const sn = n / g, sd = d / g;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.mixed(w1, n1, d)} + ${S.mixed(w2, n2, d)} =</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${sn}/${sd}`, dec: w + sn / sd },
          solutionHtml: `<b>Answer: ${w} ${sn}/${sd}</b> — Add whole numbers (${w1} + ${w2} = ${w}) and numerators (${n1}/${d} + ${n2}/${d} = ${n}/${d}${g > 1 ? ` = ${sn}/${sd}` : ''}).`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 143],
      variants: [
        [2, 4, 3, 5], [3, 5, 4, 6], [4, 6, 5, 7], [2, 6, 4, 7], [3, 7, 4, 8], [5, 6, 4, 9],
        [3, 8, 5, 9], [4, 7, 6, 8], [2, 5, 3, 6], [5, 8, 6, 10], [4, 9, 5, 11], [3, 6, 5, 8],
        [6, 7, 5, 9], [4, 8, 7, 10], [5, 7, 4, 8], [3, 9, 6, 10], [2, 4, 3, 6], [3, 10, 6, 12],
        [5, 10, 9, 12], [2, 8, 4, 9], [6, 13, 8, 17], [6, 10, 9, 13], [2, 8, 6, 11], [4, 10, 5, 13],
        [3, 8, 6, 9], [6, 12, 7, 13], [7, 12, 11, 13], [2, 8, 4, 11], [5, 14, 9, 18], [2, 7, 4, 11],
        [2, 7, 6, 10], [2, 7, 5, 9], [2, 8, 5, 10], [6, 14, 10, 16], [7, 13, 8, 14], [5, 7, 6, 9],
        [2, 7, 4, 9], [5, 11, 6, 15], [4, 8, 7, 11], [6, 13, 10, 16], [3, 7, 5, 9], [6, 10, 7, 13],
        [3, 10, 6, 13], [3, 8, 4, 9], [6, 11, 10, 12], [5, 12, 8, 13], [7, 10, 9, 12], [7, 14, 10, 17],
        [5, 11, 8, 13], [5, 10, 6, 12], [3, 9, 4, 11], [7, 16, 11, 19], [7, 14, 10, 16], [7, 11, 8, 14],
        [2, 8, 3, 11], [7, 15, 10, 16], [4, 8, 7, 12], [4, 11, 7, 14], [6, 11, 10, 14], [7, 13, 10, 16],
        [5, 8, 7, 12],
      ],
      render([l, t, r, b]) {
        const ans = l + t + r + b;
        return {
          promptHtml: '<p class="q-text">Calculate the perimeter of the shape below.</p>',
          diagramHtml: `<svg viewBox="0 0 280 156" width="265" height="148" aria-label="Quadrilateral perimeter">
            <polygon points="74,48 206,24 226,112 76,132" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="58" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${l} cm</text>
            <text x="136" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${t} cm</text>
            <text x="234" y="72" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${r} cm</text>
            <text x="152" y="146" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b} cm</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Perimeter = ${l} + ${t} + ${r} + ${b} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [10, 20, ['4:10', '10:20', '4:30', '10:04']], [2, 35, ['7:10', '2:35', '7:35', '2:07']],
        [8, 15, ['3:40', '8:03', '8:15', '3:15']], [5, 40, ['8:25', '5:08', '5:40', '8:40']],
        [11, 25, ['5:55', '11:05', '11:25', '5:25']], [3, 50, ['10:15', '3:10', '3:50', '10:50']],
        [7, 10, ['2:35', '7:02', '7:10', '2:10']], [9, 25, ['5:45', '9:05', '9:25', '5:25']],
        [1, 45, ['9:05', '1:09', '1:45', '9:45']], [6, 20, ['4:30', '6:04', '6:20', '4:20']],
        [4, 55, ['11:20', '4:11', '4:55', '11:55']], [12, 15, ['3:00', '12:03', '12:15', '3:15']],
        [8, 35, ['7:40', '8:07', '8:35', '7:35']], [2, 50, ['10:10', '2:10', '2:50', '10:50']],
        [10, 5, ['1:50', '10:01', '10:05', '1:05']], [5, 15, ['3:25', '5:03', '5:15', '3:15']],
        [6, 30, ['6:30', '6:35', '6:06', '7:30']], [9, 30, ['9:06', '6:45', '9:30', '6:30']],
        [6, 40, ['6:40', '6:08', '8:30', '8:40']], [5, 10, ['2:25', '5:02', '2:10', '5:10']],
        [2, 45, ['9:10', '2:09', '9:45', '2:45']], [8, 40, ['8:45', '8:40', '9:40', '8:08']],
        [10, 35, ['10:07', '7:35', '7:50', '10:35']], [5, 45, ['5:09', '9:25', '9:45', '5:45']],
        [1, 50, ['10:05', '1:50', '10:50', '1:10']], [3, 20, ['4:20', '4:15', '3:04', '3:20']],
        [8, 45, ['8:09', '9:40', '8:45', '9:45']], [9, 55, ['11:55', '9:55', '9:11', '11:45']],
        [10, 40, ['10:08', '8:40', '8:50', '10:40']], [4, 35, ['4:07', '4:35', '7:20', '7:35']],
        [2, 15, ['2:03', '3:15', '3:10', '2:15']], [1, 10, ['1:02', '2:05', '1:10', '2:10']],
        [9, 50, ['10:50', '9:10', '9:50', '10:45']], [2, 40, ['8:10', '8:40', '2:40', '2:08']],
        [1, 40, ['1:40', '8:05', '8:40', '1:08']], [12, 40, ['12:08', '8:40', '12:40', '8:00']],
        [4, 45, ['9:20', '9:45', '4:09', '4:45']], [5, 20, ['5:04', '5:20', '4:25', '4:20']],
        [4, 15, ['3:15', '3:20', '4:03', '4:15']], [2, 30, ['6:10', '2:30', '6:30', '2:06']],
        [8, 30, ['8:30', '6:30', '8:06', '6:40']], [6, 50, ['6:10', '10:30', '6:50', '10:50']],
        [8, 5, ['8:05', '1:05', '1:40', '8:01']], [10, 30, ['10:06', '6:50', '10:30', '6:30']],
        [5, 30, ['6:30', '5:06', '6:25', '5:30']], [12, 5, ['12:05', '12:01', '1:00', '1:05']],
        [2, 55, ['11:10', '2:55', '11:55', '2:11']], [11, 45, ['9:45', '9:55', '11:09', '11:45']],
        [6, 5, ['1:05', '6:05', '6:01', '1:30']], [9, 40, ['8:45', '9:40', '9:08', '8:40']],
        [11, 40, ['8:55', '8:40', '11:08', '11:40']], [9, 5, ['1:05', '1:45', '9:01', '9:05']],
        [3, 25, ['5:15', '5:25', '3:25', '3:05']], [4, 10, ['4:10', '4:02', '2:10', '2:20']],
        [3, 35, ['7:15', '7:35', '3:35', '3:07']], [4, 20, ['4:20', '4:25', '5:20', '4:04']],
        [4, 5, ['1:05', '4:01', '4:05', '1:20']], [5, 50, ['10:50', '10:25', '5:10', '5:50']],
        [4, 25, ['4:25', '5:25', '5:20', '4:05']], [11, 15, ['11:15', '3:15', '11:03', '3:55']],
        [10, 25, ['10:05', '5:25', '5:50', '10:25']],
      ],
      render([h, m, opts], S) {
        const ans = `${h}:${String(m).padStart(2, '0')}`;
        return {
          promptHtml: `<p class="q-text">Choose from the box below, the time shown on the clock.</p>`,
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            ${S.analogClock(h, m)}
            <div style="border:1.3px solid #111;padding:6px 14px;display:inline-flex;gap:18px;font-weight:700;font-size:15px;">
              ${opts.map((o) => `<span>${o}</span>`).join('')}
            </div>
          </div>`,
          answer: [ans, ans.replace(':', '.')],
          solutionHtml: `<b>Answer: ${ans}</b> — The shorter hour hand is past <b>${h}</b> and the longer minute hand points to <b>${m / 5}</b> (${m} minutes) &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [150, 37],
      variants: [
        [6], [7], [8], [9], [10], [11], [12], [5], [4], [13], [14], [15], [3], [16], [20], [25], [2],
        [17], [18], [19], [21], [22], [23], [24], [30], [40], [50], [60], [70], [80], [90], [100],
        [0.5], [1.5], [2.5], [3.5], [4.5], [5.5], [6.5], [7.5], [8.5], [9.5], [6, 'square tile'],
        [8, 'square handkerchief'], [9, 'square card'], [10, 'square coaster'], [12, 'square mat'],
        [14, 'square mirror'], [15, 'square picture frame'], [7, 'square napkin'], [11, 'square tray'],
        [13, 'square board'], [5, 'square sticker'], [4, 'square stamp'], [16, 'square cushion cover'],
        [20, 'square windowpane'], [25, 'square table mat'], [30, 'square floor tile'],
        [40, 'square poster'], [50, 'square carpet'], [18, 'square box lid'],
      ],
      render([s, item = null]) {
        const area = Number((s * s).toFixed(2));
        const obj = item || 'square';
        return {
          promptHtml: `<p class="q-text">The area of the ${obj} below is ${area} cm&sup2;.</p>`,
          diagramHtml: `<svg viewBox="0 0 150 130" width="142" height="122" aria-label="${obj} with area ${area} cm squared">
            <rect x="20" y="10" width="110" height="110" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="75" y="70" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Area = ${area} cm&sup2;</text>
          </svg><p class="q-text" style="margin-top:6px;">What is the length of EACH side?</p>`,
          answer: s,
          solutionHtml: `<b>Answer: ${s} cm</b> — Area of a square = side &times; side. Since ${s} &times; ${s} = ${area}, each side is &radic;${area} = <b>${s} cm</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 135],
      variants: [
        [4.2], [3.6], [4.8], [2.7], [3.4], [4.5], [2.9], [3.8], [4.1], [3.2], [4.6], [2.4], [3.9],
        [4.4], [2.6], [3.5], [1.3], [1.4], [1.5], [1.6], [1.7], [1.8], [1.9], [2.1], [2.2], [2.3],
        [2.5], [2.8], [3.1], [3.3], [3.7], [4.3], [4.7], [4.9], [2.5, 1, 0], [3.2, 1, 0], [2.8, 1.5, 0],
        [3.4, 1, 0], [2.3, 1.5, 0], [3.1, 1.2, 0], [2.6, 1.4, 0], [2.9, 1.3, 0], [2.4, 2, 0],
        [2.7, 1.8, 0], [3.5, 0.5, 1], [4.1, 0.5, 1], [3.8, 0.5, 2], [4.3, 0.5, 2], [3.6, 1, 2],
        [2.9, 1, 3], [3.3, 1, 3], [3.7, 0.8, 3], [2.8, 1.2, 4], [3.4, 1, 4], [3.9, 0.6, 4],
        [2.6, 1.5, 5], [3.1, 1, 5], [3.5, 1.2, 5], [2.7, 1.4, 6], [3.2, 1.3, 6], [2.9, 1.5, 7],
      ],
      render([len, start = 0, rulerStart = 0]) {
        let ticks = '', labels = '';
        for (let mm = 0; mm <= 52; mm++) {
          const x = 24 + mm * 6;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const y2 = isCm ? 62 : isHalf ? 56 : 51;
          ticks += `<line x1="${x}" y1="42" x2="${x}" y2="${y2}" stroke="#111" stroke-width="${isCm ? 1.3 : 0.9}"/>`;
          if (isCm) labels += `<text x="${x}" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${rulerStart + mm / 10}</text>`;
        }
        const x1 = 24 + start * 60;
        const tipX = 24 + (start + len) * 60;
        const startRead = Number((rulerStart + start).toFixed(1));
        const endRead = Number((rulerStart + start + len).toFixed(1));
        const solText = startRead === 0
          ? `The needle starts at 0 cm and its tip aligns with <b>${len.toFixed(1)} cm</b> (${Math.round(len * 10) % 10} mm past ${Math.floor(len)} cm).`
          : `The needle starts at ${startRead.toFixed(1)} cm and ends at ${endRead.toFixed(1)} cm: ${endRead.toFixed(1)} &minus; ${startRead.toFixed(1)} = <b>${len.toFixed(1)} cm</b>.`;
        return {
          promptHtml: '<p class="q-text">State the length of the needle shown below.</p>',
          diagramHtml: `<svg viewBox="0 0 365 104" width="345" height="98" aria-label="Needle on centimetre ruler">
            <line x1="${x1.toFixed(1)}" y1="14" x2="${x1.toFixed(1)}" y2="42" stroke="#111" stroke-width="1.2"/>
            <line x1="${tipX.toFixed(1)}" y1="14" x2="${tipX.toFixed(1)}" y2="42" stroke="#111" stroke-width="1.2"/>
            <path d="M${x1.toFixed(1)},25 Q${(x1 + 8).toFixed(1)},16 ${(x1 + 34).toFixed(1)},19 L${tipX.toFixed(1)},25 L${(x1 + 34).toFixed(1)},31 Q${(x1 + 8).toFixed(1)},34 ${x1.toFixed(1)},25 Z" fill="#4b5563" stroke="#111" stroke-width="1.1"/>
            <ellipse cx="${(x1 + 18).toFixed(1)}" cy="25" rx="9" ry="2.6" fill="#fff" stroke="#111" stroke-width="0.9"/>
            <path d="M12,42 L344,42 L338,52 L345,62 L338,72 L345,82 L338,94 L12,94 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            ${ticks}${labels}
            <text x="108" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">cm</text>
          </svg>`,
          answer: len,
          solutionHtml: `<b>Answer: ${len.toFixed(1)} cm</b> — ${solText}`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [164, 58],
      variants: [
        [1, 8], [3, 8], [5, 8], [7, 8], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 2], [3, 10],
        [7, 10], [9, 10], [1, 20], [3, 20], [1, 10], [7, 20], [9, 20], [11, 20], [13, 20], [17, 20],
        [19, 20], [1, 25], [2, 25], [3, 25], [4, 25], [6, 25], [7, 25], [8, 25], [9, 25], [11, 25],
        [12, 25], [1, 40], [3, 40], [7, 40], [9, 40], [1, 50], [3, 50], [7, 50], [1, 2, 1], [1, 4, 1],
        [3, 4, 1], [1, 5, 1], [2, 5, 1], [3, 5, 1], [4, 5, 1], [1, 8, 1], [3, 8, 1], [5, 8, 1],
        [7, 8, 1], [3, 10, 1], [7, 10, 1], [1, 2, 2], [1, 4, 2], [3, 4, 2], [1, 5, 2], [2, 5, 2],
        [3, 5, 2], [1, 8, 2], [3, 8, 2],
      ],
      render([n, d, w = 0], S) {
        const fracG = (1000 * n) / d;
        const ans = w * 1000 + fracG;
        const expr = w > 0 ? S.mixed(w, n, d) : S.frac(n, d);
        const sol = w > 0
          ? `Since 1 kg = 1000 g, ${w} kg = ${w * 1000} g and ${n}/${d} &times; 1000 g = ${fracG} g. Total = <b>${ans} g</b>.`
          : `Since 1 kg = 1000 g, ${n}/${d} &times; 1000 g = <b>${ans} g</b>.`;
        return {
          promptHtml: `<p class="q-text">Complete the statement below.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${expr} kg = _____ g</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — ${sol}`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [109, 108],
      variants: [
        ['AB', 'GH', 0], ['CD', 'GH', 1], ['EF', 'IJ', 2], ['AB', 'IJ', 3], ['CD', 'EF', 4],
        ['GH', 'AB', 0], ['GH', 'CD', 1], ['IJ', 'EF', 2], ['IJ', 'AB', 3], ['EF', 'CD', 4],
        ['AB', 'EF', 5], ['CD', 'IJ', 6], ['GH', 'EF', 7], ['EF', 'AB', 5], ['IJ', 'CD', 6],
        ['EF', 'GH', 7], ['AB', 'CD', 8], ['CD', 'AB', 8], ['AB', 'EF', 9], ['EF', 'AB', 9],
        ['AB', 'GH', 10], ['GH', 'AB', 10], ['AB', 'IJ', 11], ['IJ', 'AB', 11], ['CD', 'EF', 12],
        ['EF', 'CD', 12], ['CD', 'GH', 13], ['GH', 'CD', 13], ['CD', 'IJ', 14], ['IJ', 'CD', 14],
        ['EF', 'GH', 15], ['GH', 'EF', 15], ['EF', 'IJ', 16], ['IJ', 'EF', 16], ['GH', 'IJ', 17],
        ['IJ', 'GH', 17], ['AB', 'CD', 18], ['CD', 'AB', 18], ['AB', 'EF', 19], ['EF', 'AB', 19],
        ['AB', 'GH', 20], ['GH', 'AB', 20], ['AB', 'IJ', 21], ['IJ', 'AB', 21], ['CD', 'EF', 22],
        ['EF', 'CD', 22], ['CD', 'GH', 23], ['GH', 'CD', 23], ['CD', 'IJ', 24], ['IJ', 'CD', 24],
        ['EF', 'GH', 25], ['GH', 'EF', 25], ['EF', 'IJ', 26], ['IJ', 'EF', 26], ['GH', 'IJ', 27],
        ['IJ', 'GH', 27], ['AB', 'CD', 28], ['CD', 'AB', 28], ['AB', 'EF', 29], ['EF', 'AB', 29],
        ['AB', 'GH', 30],
      ],
      render([target, match, cfg]) {
        // 8 distinct line configurations on an 8x8 grid where ONLY (target, match) share the same slope
        const configs = [
          { AB: [1,5,4,2], CD: [1,2,4,5], EF: [6,2,6,6], GH: [2,7,5,4], IJ: [3,7,7,7] }, // AB || GH (+1)
          { AB: [1,4,4,2], CD: [1,1,4,4], EF: [6,2,6,6], GH: [2,4,5,7], IJ: [2,7,7,7] }, // CD || GH (-1)
          { AB: [1,5,4,2], CD: [1,2,4,5], EF: [6,1,6,5], GH: [1,7,4,6], IJ: [3,2,3,6] }, // EF || IJ (vert)
          { AB: [1,2,6,2], CD: [1,3,4,6], EF: [6,3,6,7], GH: [1,7,4,4], IJ: [2,6,7,6] }, // AB || IJ (horiz)
          { AB: [1,5,4,3], CD: [2,1,2,5], EF: [6,2,6,6], GH: [2,7,5,4], IJ: [3,7,7,7] }, // CD || EF (vert)
          { AB: [1,6,5,4], CD: [1,1,4,4], EF: [3,3,7,1], GH: [6,4,6,7], IJ: [2,7,7,7] }, // AB || EF (+1/2)
          { AB: [1,5,4,2], CD: [1,2,6,2], EF: [6,3,6,7], GH: [2,7,4,4], IJ: [2,6,7,6] }, // CD || IJ (horiz)
          { AB: [1,4,4,2], CD: [1,1,3,4], EF: [6,1,6,5], GH: [2,3,2,7], IJ: [3,7,7,7] }, // GH || EF (vert)
          { AB: [3,4,7,2], CD: [1,6,5,4], EF: [2,2,4,5], GH: [1,5,4,6], IJ: [5,1,7,5] },
          { AB: [5,3,6,6], CD: [1,4,3,1], EF: [6,4,7,7], GH: [3,2,6,2], IJ: [1,1,4,3] },
          { AB: [4,2,7,3], CD: [3,6,7,4], EF: [2,6,5,4], GH: [1,3,4,4], IJ: [1,4,4,1] },
          { AB: [1,3,3,6], CD: [4,5,7,3], EF: [4,6,6,3], GH: [3,3,6,4], IJ: [4,4,6,7] },
          { AB: [1,6,4,7], CD: [4,1,4,4], EF: [6,2,6,6], GH: [2,6,5,4], IJ: [1,7,3,3] },
          { AB: [4,7,7,4], CD: [2,3,6,1], EF: [4,5,7,3], GH: [1,3,5,1], IJ: [4,3,7,2] },
          { AB: [3,3,5,6], CD: [3,7,7,3], EF: [1,1,2,4], GH: [4,1,7,2], IJ: [3,6,5,4] },
          { AB: [6,4,7,7], CD: [3,4,5,6], EF: [3,7,5,4], GH: [1,6,3,3], IJ: [1,2,4,3] },
          { AB: [3,4,7,6], CD: [3,1,6,3], EF: [4,6,6,2], GH: [1,4,2,7], IJ: [1,6,3,2] },
          { AB: [3,7,6,6], CD: [2,3,6,1], EF: [1,2,4,3], GH: [3,4,5,6], IJ: [3,3,5,5] },
          { AB: [1,5,5,3], CD: [2,4,6,2], EF: [4,6,7,6], GH: [2,2,4,5], IJ: [6,4,7,1] },
          { AB: [1,1,5,3], CD: [6,4,7,7], EF: [1,3,5,5], GH: [4,5,7,4], IJ: [3,1,3,5] },
          { AB: [5,3,7,7], CD: [3,5,6,6], EF: [1,3,3,6], GH: [3,3,5,7], IJ: [1,5,3,2] },
          { AB: [1,5,4,6], CD: [2,5,5,2], EF: [1,6,4,5], GH: [4,7,5,4], IJ: [4,2,7,3] },
          { AB: [4,5,7,3], CD: [1,3,3,7], EF: [1,2,3,6], GH: [1,7,4,6], IJ: [3,4,4,1] },
          { AB: [5,7,7,3], CD: [1,6,5,6], EF: [5,5,7,7], GH: [1,5,4,5], IJ: [3,3,7,1] },
          { AB: [2,4,5,6], CD: [5,5,7,2], EF: [3,5,5,1], GH: [3,7,6,5], IJ: [4,5,6,2] },
          { AB: [3,3,7,1], CD: [4,4,6,1], EF: [2,5,5,4], GH: [1,2,4,1], IJ: [2,3,4,7] },
          { AB: [4,4,7,1], CD: [2,4,6,6], EF: [3,3,6,1], GH: [2,2,5,1], IJ: [4,7,7,5] },
          { AB: [1,7,5,5], CD: [2,3,4,5], EF: [4,1,7,3], GH: [6,2,7,5], IJ: [4,4,5,7] },
          { AB: [1,3,4,2], CD: [1,5,4,4], EF: [3,3,3,6], GH: [5,4,7,6], IJ: [5,1,6,4] },
          { AB: [6,4,7,1], CD: [2,5,5,4], EF: [4,5,5,2], GH: [6,2,7,5], IJ: [2,7,5,7] },
          { AB: [2,7,4,3], CD: [1,4,3,2], EF: [1,2,5,4], GH: [5,7,7,3], IJ: [1,3,4,1] },
        ];
        const segs = configs[cfg];
        const cell = 28, ox = 14, oy = 14;
        let g = '';
        for (let i = 0; i <= 8; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + 8 * cell}" stroke="#9ca3af" stroke-width="0.9"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + 8 * cell}" y2="${oy + i * cell}" stroke="#9ca3af" stroke-width="0.9"/>`;
        }
        const lines = Object.entries(segs).map(([name, [x1, y1, x2, y2]]) => {
          const px1 = ox + x1 * cell, py1 = oy + y1 * cell, px2 = ox + x2 * cell, py2 = oy + y2 * cell;
          return `<line x1="${px1}" y1="${py1}" x2="${px2}" y2="${py2}" stroke="#111" stroke-width="2.1"/>
            <rect x="${px1 - 9}" y="${py1 - 9}" width="18" height="16" fill="#fff"/>
            <text x="${px1}" y="${py1 + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${name[0]}</text>
            <rect x="${px2 - 9}" y="${py2 - 9}" width="18" height="16" fill="#fff"/>
            <text x="${px2}" y="${py2 + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${name[1]}</text>`;
        }).join('');
        const rev = match[1] + match[0];
        return {
          promptHtml: '<p class="q-text">The diagram below shows five lines, AB, CD, EF, GH and IJ.</p>',
          diagramHtml: `<svg viewBox="0 0 252 252" width="236" height="236" aria-label="Five lines on a grid">
            <rect x="${ox}" y="${oy}" width="${8 * cell}" height="${8 * cell}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${g}${lines}
          </svg><p class="q-text" style="margin-top:6px;">Which of the lines is <b>PARALLEL</b> to ${target}?</p>`,
          answer: [match, rev],
          solutionHtml: `<b>Answer: ${match}</b> — Line <b>${match}</b> runs in the exact same direction (same slope, never meeting) as line <b>${target}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        ['makes a complete turn', 12, 12, 360], ['makes a half turn', 12, 6, 180],
        ['makes a quarter turn', 12, 3, 90], ['makes a three-quarter turn', 12, 9, 270],
        ['turns clockwise from 12 to 2', 12, 2, 60], ['turns clockwise from 12 to 4', 12, 4, 120],
        ['turns clockwise from 12 to 5', 12, 5, 150], ['turns clockwise from 12 to 7', 12, 7, 210],
        ['turns clockwise from 12 to 8', 12, 8, 240], ['turns clockwise from 12 to 10', 12, 10, 300],
        ['turns clockwise from 12 to 1', 12, 1, 30], ['turns clockwise from 12 to 11', 12, 11, 330],
        ['turns clockwise from 3 to 6', 3, 6, 90], ['turns clockwise from 2 to 6', 2, 6, 120],
        ['turns clockwise from 1 to 7', 1, 7, 180], ['turns clockwise from 3 to 8', 3, 8, 150],
        ['turns clockwise from 1 to 3', 1, 3, 60], ['turns clockwise from 1 to 4', 1, 4, 90],
        ['turns clockwise from 1 to 5', 1, 5, 120], ['turns clockwise from 1 to 6', 1, 6, 150],
        ['turns clockwise from 1 to 8', 1, 8, 210], ['turns clockwise from 1 to 9', 1, 9, 240],
        ['turns clockwise from 1 to 10', 1, 10, 270], ['turns clockwise from 2 to 4', 2, 4, 60],
        ['turns clockwise from 2 to 5', 2, 5, 90], ['turns clockwise from 2 to 7', 2, 7, 150],
        ['turns clockwise from 2 to 8', 2, 8, 180], ['turns clockwise from 2 to 9', 2, 9, 210],
        ['turns clockwise from 2 to 11', 2, 11, 270], ['turns clockwise from 3 to 5', 3, 5, 60],
        ['turns clockwise from 3 to 7', 3, 7, 120], ['turns clockwise from 3 to 9', 3, 9, 180],
        ['turns clockwise from 3 to 10', 3, 10, 210], ['turns clockwise from 3 to 11', 3, 11, 240],
        ['turns clockwise from 3 to 12', 3, 12, 270], ['turns clockwise from 4 to 6', 4, 6, 60],
        ['turns clockwise from 4 to 7', 4, 7, 90], ['turns clockwise from 4 to 8', 4, 8, 120],
        ['turns clockwise from 4 to 10', 4, 10, 180], ['turns clockwise from 4 to 11', 4, 11, 210],
        ['turns clockwise from 4 to 1', 4, 1, 270], ['turns clockwise from 5 to 8', 5, 8, 90],
        ['turns clockwise from 5 to 9', 5, 9, 120], ['turns clockwise from 5 to 11', 5, 11, 180],
        ['turns clockwise from 5 to 12', 5, 12, 210], ['turns clockwise from 5 to 2', 5, 2, 270],
        ['turns clockwise from 6 to 8', 6, 8, 60], ['turns clockwise from 6 to 9', 6, 9, 90],
        ['turns clockwise from 6 to 10', 6, 10, 120], ['turns clockwise from 6 to 12', 6, 12, 180],
        ['turns clockwise from 6 to 1', 6, 1, 210], ['turns anti-clockwise from 12 to 9', 12, 9, 90],
        ['turns anti-clockwise from 12 to 6', 12, 6, 180],
        ['turns anti-clockwise from 12 to 8', 12, 8, 120],
        ['turns anti-clockwise from 12 to 10', 12, 10, 60],
        ['turns anti-clockwise from 12 to 3', 12, 3, 270],
        ['turns anti-clockwise from 6 to 3', 6, 3, 90], ['turns anti-clockwise from 6 to 2', 6, 2, 120],
        ['turns anti-clockwise from 9 to 6', 9, 6, 90], ['turns anti-clockwise from 9 to 5', 9, 5, 120],
        ['turns anti-clockwise from 3 to 12', 3, 12, 90],
      ],
      render([desc, startH, endH, deg]) {
        const cx = 72, cy = 72, r = 52;
        const ang = (h) => ((h % 12) * 30 - 90) * Math.PI / 180;
        const a1 = ang(startH);
        return {
          promptHtml: `<p class="q-text">The long hand on the clock ${desc}. It turns through _______ degrees.</p>`,
          diagramHtml: `<svg viewBox="0 0 144 144" width="132" height="132" aria-label="Clock face">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="${cx}" y="15" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">12</text>
            <text x="133" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">3</text>
            <text x="${cx}" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">6</text>
            <text x="11" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">9</text>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy - r + 6}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx + r}" y1="${cy}" x2="${cx + r - 6}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy + r}" x2="${cx}" y2="${cy + r - 6}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx - r + 6}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(a1)).toFixed(1)}" y2="${(cy + 38 * Math.sin(a1)).toFixed(1)}" stroke="#111" stroke-width="1.8"/>
            <line x1="${cx}" y1="${cy}" x2="${cx + 26}" y2="${cy}" stroke="#111" stroke-width="2.1"/>
            <circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>
          </svg>`,
          answer: deg,
          solutionHtml: `<b>Answer: ${deg} degrees</b> — A full turn is 360&deg; (30&deg; per hour interval). Here the hand turns through <b>${deg}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [4, 8, 11, 1], [6, 9, 13, 1], [5, 12, 7, 1], [3, 14, 9, 1], [7, 6, 12, 0], [8, 13, 10, 1],
        [4, 7, 16, 2], [9, 11, 6, 0], [5, 15, 8, 1], [6, 17, 11, 1], [3, 10, 14, 2], [8, 7, 12, 1],
        [4, 16, 9, 1], [7, 13, 18, 2], [5, 9, 14, 0], [6, 19, 12, 1], [13, 11, 12, 0], [7, 20, 10, 1],
        [14, 21, 18, 2], [20, 5, 7, 0], [4, 20, 18, 1], [17, 7, 14, 0], [3, 4, 15, 0], [15, 19, 13, 1],
        [7, 4, 15, 0], [6, 18, 19, 2], [20, 11, 7, 0], [10, 18, 15, 2], [20, 10, 17, 0], [3, 16, 8, 1],
        [10, 7, 9, 2], [18, 9, 16, 1], [20, 8, 3, 2], [19, 10, 13, 0], [17, 10, 18, 1], [16, 11, 13, 2],
        [10, 12, 9, 0], [3, 20, 10, 1], [18, 14, 16, 2], [15, 8, 14, 0], [13, 10, 18, 1],
        [18, 12, 4, 2], [19, 13, 16, 0], [11, 10, 8, 1], [7, 19, 11, 2], [20, 18, 19, 0],
        [15, 13, 7, 2], [20, 21, 12, 0], [16, 20, 12, 1], [16, 13, 17, 0], [18, 10, 14, 1],
        [8, 15, 19, 2], [14, 6, 8, 0], [6, 9, 16, 1], [6, 19, 9, 2], [10, 15, 12, 0], [19, 15, 13, 1],
        [20, 15, 10, 2], [18, 8, 9, 0], [17, 12, 14, 2], [18, 17, 11, 0],
      ],
      render([v1, v2, v3, missIdx], S) {
        const rows = [
          ['Vanilla', v1],
          ['Rum and raisin', v2],
          ['Chocolate', v3],
        ];
        const ans = rows[missIdx][1];
        return {
          promptHtml: `<p class="q-text">What number is missing from the table below?</p>
            <table class="exam-table" style="width:82%;">
              <tr><th>FLAVOUR</th><th>TALLY</th><th>FREQUENCY</th></tr>
              ${rows.map(([name, val], i) => `<tr><td style="text-align:left;padding-left:10px;"><b>${name}</b></td><td>${S.tally(val)}</td><td>${i === missIdx ? '' : val}</td></tr>`).join('')}
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Count the tally marks for <b>${rows[missIdx][0]}</b>: ${Math.floor(ans / 5)} group(s) of 5 + ${ans % 5} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q14–Q37, 2 marks each) ==========================
    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [1, 3, 1, 4], [1, 2, 1, 3], [1, 4, 1, 5], [1, 3, 1, 5], [1, 2, 1, 5], [2, 3, 1, 4],
        [1, 3, 2, 5], [3, 4, 1, 5], [1, 4, 1, 6], [1, 3, 1, 6], [2, 5, 1, 4], [1, 2, 2, 5],
        [1, 5, 1, 6], [2, 3, 1, 5], [3, 5, 1, 4], [1, 4, 2, 7], [7, 12, 1, 3], [2, 3, 3, 10],
        [4, 9, 5, 12], [1, 5, 2, 3], [2, 9, 1, 4], [1, 3, 1, 7], [3, 10, 2, 3], [1, 12, 1, 3],
        [3, 4, 1, 9], [1, 12, 7, 8], [1, 4, 1, 12], [5, 6, 1, 9], [4, 7, 1, 3], [3, 10, 1, 6],
        [1, 4, 2, 9], [1, 12, 1, 6], [2, 7, 2, 3], [2, 7, 1, 5], [2, 3, 1, 10], [1, 6, 7, 10],
        [1, 12, 1, 8], [1, 10, 5, 6], [1, 8, 5, 6], [1, 9, 5, 12], [1, 4, 1, 9], [8, 9, 1, 12],
        [3, 10, 1, 3], [5, 12, 4, 9], [5, 8, 1, 12], [1, 7, 3, 4], [3, 10, 1, 5], [2, 5, 4, 7],
        [2, 7, 1, 4], [1, 10, 1, 6], [2, 9, 1, 2], [7, 9, 1, 12], [1, 6, 5, 8], [1, 12, 5, 8],
        [1, 10, 1, 3], [4, 9, 1, 4], [1, 4, 5, 9], [1, 3, 1, 9], [1, 8, 2, 3], [1, 2, 1, 6],
        [7, 10, 1, 6],
      ],
      render([n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const rawN = n1 * d2 + n2 * d1, rawD = d1 * d2;
        const g = gcd(rawN, rawD);
        const sn = rawN / g, sd = rawD / g;
        return {
          promptHtml: `<p class="q-text">Add ${S.frac(n1, d1)} and ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: sn / sd },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Common denominator ${rawD}: ${n1 * d2}/${rawD} + ${n2 * d1}/${rawD} = ${rawN}/${rawD}${g > 1 ? ` = <b>${sn}/${sd}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'mixed_number', unit: 'minutes',
      syllabusObj: [57, 68],
      variants: [
        [5, 6, 3, 4], [4, 7, 1, 2], [6, 9, 2, 3], [3, 5, 3, 5], [7, 10, 1, 4], [8, 11, 2, 5],
        [5, 8, 5, 6], [4, 6, 3, 8], [9, 12, 1, 3], [6, 8, 4, 5], [3, 7, 1, 4], [5, 9, 1, 2],
        [7, 9, 5, 8], [4, 8, 2, 3], [6, 10, 3, 4], [8, 12, 1, 5], [7, 10, 1, 3], [5, 10, 3, 10],
        [4, 5, 1, 4], [8, 13, 1, 5], [6, 10, 1, 5], [7, 11, 5, 6], [2, 3, 1, 6], [8, 12, 1, 4],
        [7, 9, 7, 8], [3, 4, 7, 8], [8, 12, 5, 6], [5, 6, 1, 4], [6, 7, 3, 8], [10, 14, 1, 5],
        [3, 5, 1, 3], [5, 7, 5, 6], [7, 8, 3, 8], [9, 13, 3, 4], [9, 12, 2, 5], [11, 15, 3, 4],
        [7, 8, 4, 5], [6, 11, 3, 5], [10, 12, 3, 4], [5, 10, 1, 6], [11, 13, 3, 4], [11, 16, 4, 5],
        [3, 5, 5, 8], [6, 9, 1, 2], [11, 16, 3, 5], [7, 8, 1, 6], [7, 9, 1, 6], [7, 11, 1, 8],
        [4, 6, 1, 8], [11, 16, 3, 4], [9, 14, 4, 5], [6, 7, 4, 5], [11, 16, 5, 8], [8, 10, 3, 4],
        [11, 12, 2, 3], [5, 8, 3, 4], [9, 13, 1, 6], [7, 10, 1, 2], [5, 8, 7, 10], [7, 10, 1, 5],
        [10, 11, 1, 5],
      ],
      render([t1, w2, n2, d2], S) {
        const diffW = w2 - t1;
        return {
          promptHtml: `<p class="q-text">Emile took ${t1} minutes to solve a problem. Kwame took ${S.mixed(w2, n2, d2)} minutes to solve the same problem. How much MORE time than Emile did Kwame take?</p>`,
          diagramHtml: '',
          answer: { str: `${diffW} ${n2}/${d2}`, dec: diffW + n2 / d2 },
          solutionHtml: `<b>Answer: ${diffW} ${n2}/${d2} minutes</b> — Subtract: ${w2} ${n2}/${d2} &minus; ${t1} = <b>${diffW} ${n2}/${d2} minutes</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [24, 15], [30, 18], [20, 12], [25, 10], [32, 20], [18, 12], [28, 16], [36, 21], [40, 25],
        [24, 16], [30, 12], [35, 21], [27, 18], [32, 12], [45, 27], [20, 15], [32, 24], [28, 12],
        [18, 9], [50, 35], [28, 8], [42, 12], [40, 15], [48, 8], [18, 6], [35, 25], [60, 18], [18, 10],
        [21, 15], [60, 25], [20, 4], [27, 21], [40, 24], [45, 40], [16, 4], [28, 20], [24, 14],
        [16, 10], [32, 16], [24, 8], [48, 40], [32, 8], [20, 8], [35, 7], [24, 6], [40, 16], [36, 20],
        [35, 10], [21, 9], [60, 50], [45, 30], [27, 9], [20, 5], [24, 4], [45, 10], [40, 4], [48, 30],
        [36, 6], [24, 9], [30, 24], [42, 24],
      ],
      render([total, girls]) {
        const boys = total - girls;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(boys, total);
        const sn = boys / g, sd = total / g;
        return {
          promptHtml: `<p class="q-text">In a class of ${total} pupils, there are ${girls} girls. What fraction are boys?</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: sn / sd },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Number of boys = ${total} &minus; ${girls} = ${boys}. Fraction = ${boys}/${total} = <b>${sn}/${sd}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [18, 180],
      variants: [
        [600, 102, 215, 172], [500, 95, 180, 134], [750, 145, 260, 198], [650, 120, 235, 165],
        [800, 164, 285, 210], [450, 88, 162, 115], [700, 135, 240, 189], [550, 105, 195, 142],
        [900, 185, 310, 245], [620, 114, 226, 158], [480, 92, 174, 128], [720, 140, 255, 190],
        [560, 112, 188, 146], [840, 175, 295, 220], [680, 128, 242, 175], [520, 98, 184, 136],
        [470, 93, 162, 109], [470, 75, 139, 116], [800, 151, 280, 204], [630, 152, 180, 163],
        [510, 82, 185, 126], [490, 118, 180, 108], [800, 126, 274, 180], [800, 177, 268, 195],
        [890, 163, 305, 250], [770, 126, 243, 198], [810, 121, 233, 234], [460, 75, 171, 110],
        [510, 113, 158, 153], [790, 134, 239, 191], [760, 153, 274, 189], [880, 135, 265, 217],
        [630, 110, 181, 163], [840, 196, 281, 209], [440, 93, 158, 129], [680, 102, 210, 179],
        [600, 90, 222, 172], [500, 95, 173, 153], [440, 95, 147, 116], [510, 94, 148, 131],
        [780, 135, 255, 194], [450, 106, 162, 106], [490, 79, 172, 155], [640, 156, 196, 174],
        [880, 135, 328, 202], [850, 193, 269, 256], [830, 157, 248, 212], [790, 195, 222, 228],
        [910, 216, 338, 285], [820, 178, 295, 204], [670, 151, 192, 172], [820, 137, 234, 257],
        [840, 137, 291, 236], [410, 101, 115, 112], [570, 132, 180, 135], [430, 96, 131, 114],
        [550, 119, 195, 132], [510, 78, 151, 119], [880, 176, 319, 202], [520, 78, 176, 164],
        [920, 217, 291, 294],
      ],
      render([tot, bus, maxi, car]) {
        const sum = bus + maxi + car;
        const ans = tot - sum;
        return {
          promptHtml: `<p class="q-text">The table below shows how pupils get to school.</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>How pupils get to school</th><th>No. of pupils</th></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Bus</b></td><td>${bus}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Maxi-Taxi</b></td><td>${maxi}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Private Cars</b></td><td>${car}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Walk</b></td><td>_____</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">There are ${tot} pupils in the school. How many pupils walk to school?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Other modes = ${bus} + ${maxi} + ${car} = ${sum}. Walk = ${tot} &minus; ${sum} = <b>${ans}</b> pupils.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'f1', label: '1st (Smallest)' },
        { key: 'f2', label: '2nd' },
        { key: 'f3', label: '3rd (Largest)' },
      ],
      syllabusObj: [48],
      variants: [
        [[3, 4], [2, 5], [1, 2]], [[5, 6], [1, 2], [2, 3]], [[3, 5], [1, 4], [1, 2]],
        [[7, 8], [1, 2], [3, 4]], [[2, 3], [1, 4], [5, 12]], [[4, 5], [1, 2], [7, 10]],
        [[3, 4], [1, 3], [5, 12]], [[5, 8], [1, 4], [1, 2]], [[2, 5], [3, 10], [1, 2]],
        [[5, 6], [1, 3], [1, 2]], [[7, 10], [2, 5], [1, 2]], [[3, 4], [1, 6], [1, 2]],
        [[4, 5], [3, 10], [1, 2]], [[7, 12], [1, 3], [3, 4]], [[5, 8], [3, 4], [1, 2]],
        [[2, 3], [3, 5], [4, 5]], [[9, 10], [7, 8], [7, 10]], [[2, 5], [1, 4], [11, 12]],
        [[7, 8], [4, 5], [5, 6]], [[2, 3], [1, 4], [7, 12]], [[3, 8], [9, 10], [7, 10]],
        [[7, 10], [1, 6], [3, 4]], [[1, 6], [7, 8], [2, 3]], [[4, 5], [5, 12], [3, 10]],
        [[3, 4], [7, 10], [5, 8]], [[7, 8], [4, 5], [11, 12]], [[9, 10], [2, 3], [1, 4]],
        [[7, 12], [7, 8], [4, 5]], [[11, 12], [1, 2], [1, 4]], [[5, 6], [7, 10], [3, 5]],
        [[4, 5], [5, 6], [5, 12]], [[1, 4], [5, 6], [1, 5]], [[1, 3], [1, 4], [9, 10]],
        [[7, 8], [3, 4], [1, 2]], [[7, 10], [1, 3], [2, 5]], [[1, 5], [5, 6], [3, 5]],
        [[1, 5], [5, 6], [1, 4]], [[1, 4], [4, 5], [5, 12]], [[7, 8], [5, 8], [7, 10]],
        [[5, 8], [4, 5], [3, 4]], [[1, 2], [11, 12], [4, 5]], [[4, 5], [5, 8], [5, 6]],
        [[2, 3], [5, 8], [5, 12]], [[7, 10], [2, 3], [1, 6]], [[7, 12], [5, 6], [2, 5]],
        [[5, 6], [9, 10], [1, 4]], [[2, 3], [5, 6], [3, 10]], [[5, 6], [3, 10], [3, 8]],
        [[2, 5], [7, 10], [5, 8]], [[5, 12], [7, 10], [1, 2]], [[7, 12], [3, 8], [3, 5]],
        [[5, 12], [1, 6], [7, 12]], [[1, 4], [1, 5], [7, 12]], [[5, 6], [5, 12], [1, 6]],
        [[9, 10], [1, 4], [1, 3]], [[3, 8], [11, 12], [2, 3]], [[5, 8], [7, 10], [3, 10]],
        [[5, 6], [2, 3], [3, 8]], [[9, 10], [5, 6], [5, 12]], [[5, 6], [1, 3], [5, 8]],
        [[7, 8], [4, 5], [2, 3]],
      ],
      render(fracs, S) {
        const sorted = [...fracs].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
        const mk = ([n, d]) => ({ str: `${n}/${d}`, dec: n / d });
        return {
          promptHtml: `<p class="q-text">Write the following fractions in order of size beginning with the <b>SMALLEST</b>.</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${fracs.map(([n, d]) => S.frac(n, d)).join(' , &nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: { f1: mk(sorted[0]), f2: mk(sorted[1]), f3: mk(sorted[2]) },
          solutionHtml: `<b>Answer: ${sorted.map(([n, d]) => `${n}/${d}`).join(', ')}</b> — Converting to decimals: ${sorted.map(([n, d]) => `${n}/${d} = ${(n / d).toFixed(3).replace(/0+$/, '')}`).join(' &lt; ')}.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [82, 87],
      variants: [
        [4.5, 2.75], [5.25, 3.6], [6.4, 3.85], [4.8, 2.95], [7.2, 4.45], [5.6, 2.85], [6.15, 3.7],
        [8.3, 5.65], [4.9, 2.35], [5.4, 3.75], [6.75, 4.9], [7.5, 4.85], [5.1, 2.65], [6.3, 3.95],
        [8.1, 5.45], [4.65, 2.8], [6.25, 3.4], [3.4, 2.6], [6.85, 2.95], [4.5, 1.95], [7.25, 4.3],
        [5.5, 3.8], [4.1, 2.8], [4.45, 2.7], [7.2, 3.65], [8.3, 3.85], [4.35, 1.75], [5.05, 3.35],
        [6.3, 3.75], [8.2, 3.45], [8.55, 3.95], [8.3, 4.85], [8.25, 4.45], [9, 4.15], [8.15, 6.3],
        [3.2, 1.3], [9.2, 4.75], [9.25, 3.9], [7.7, 5.8], [6.35, 2.7], [4, 3.05], [7, 3.1], [7.3, 3.65],
        [8.55, 4.8], [4.05, 1.95], [5.35, 3.8], [5.45, 3.6], [4, 1.8], [4.3, 2.8], [5.05, 2.75],
        [9.55, 6.8], [6.05, 3.1], [9.2, 4.4], [6.3, 3.6], [4.3, 2.95], [8, 3.35], [5.4, 3.5],
        [8.05, 5.6], [7.75, 4.85], [5.75, 3.95], [4.4, 1.95],
      ],
      render([a, b]) {
        const ans = Number((a - b).toFixed(2));
        const wA = 270, wB = Math.round(270 * (b / a));
        const xB = 20 + Math.round((wA - wB) / 2);
        return {
          promptHtml: '<p class="q-text">A plumber bought 2 lengths of pipes, A and B, as shown below.</p>',
          diagramHtml: `<svg viewBox="0 0 310 108" width="300" height="104" aria-label="Pipes A and B">
            <text x="155" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${a.toFixed(2)} m</text>
            <rect x="20" y="23" width="${wA}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="155" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="155" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b.toFixed(2)} m</text>
            <rect x="${xB}" y="77" width="${wB}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="155" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          </svg><p class="q-text" style="margin-top:6px;">How much longer is A than B?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} m</b> — Subtract: ${a.toFixed(2)} m &minus; ${b.toFixed(2)} m = <b>${ans.toFixed(2)} m</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '6th term' }, { key: 'b', label: '7th term' }],
      syllabusObj: [35, 39],
      variants: [
        [2, 1, 1], [1, 1, 1], [3, 1, 1], [5, 1, 1], [4, 2, 1], [2, 2, 2], [1, 2, 2], [3, 2, 2],
        [6, 1, 1], [10, 1, 1], [5, 2, 2], [7, 1, 1], [1, 3, 2], [4, 1, 2], [2, 3, 3], [8, 2, 1],
        [14, 1, 2], [10, 3, 1], [13, 2, 3], [10, 4, 3], [2, 5, 1], [4, 2, 3], [8, 4, 1], [15, 2, 4],
        [4, 3, 3], [4, 4, 1], [15, 2, 2], [9, 1, 2], [14, 2, 3], [2, 5, 4], [9, 2, 3], [13, 2, 2],
        [9, 2, 1], [2, 3, 4], [3, 1, 4], [4, 3, 4], [9, 3, 4], [15, 3, 1], [11, 4, 1], [5, 3, 1],
        [12, 5, 3], [7, 3, 3], [6, 1, 2], [3, 4, 1], [12, 2, 3], [14, 5, 2], [14, 3, 1], [1, 5, 4],
        [7, 4, 3], [15, 1, 2], [12, 4, 2], [5, 2, 1], [12, 3, 4], [6, 3, 2], [7, 2, 2], [9, 1, 4],
        [1, 4, 2], [15, 4, 4], [10, 3, 2], [15, 4, 2], [6, 5, 3],
      ],
      render([start, d0, step]) {
        const seq = [start];
        for (let i = 0; i < 6; i++) seq.push(seq[i] + d0 + i * step);
        const diffs = Array.from({ length: 6 }, (_, i) => d0 + i * step);
        return {
          promptHtml: `<p class="q-text">Complete the following sequence.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${seq.slice(0, 5).join(', &nbsp;')}, &nbsp;_____, &nbsp;_____.</p>`,
          diagramHtml: '',
          answer: { a: seq[5], b: seq[6] },
          solutionHtml: `<b>Answer: ${seq[5]}, ${seq[6]}</b> — Differences increase by +${step}: (+${diffs.slice(0, 4).join(', +')}). Next: ${seq[4]} + ${diffs[4]} = <b>${seq[5]}</b>, then ${seq[5]} + ${diffs[5]} = <b>${seq[6]}</b>.`,
        };
      },
    },
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94],
      variants: [
        [40, 60], [50, 40], [80, 25], [60, 30], [120, 35], [75, 20], [90, 40], [150, 30], [45, 20],
        [80, 45], [60, 75], [200, 15], [50, 70], [120, 25], [80, 65], [100, 35], [40, 30], [40, 80],
        [120, 65], [80, 55], [400, 10], [160, 85], [200, 60], [70, 80], [400, 65], [320, 10], [180, 5],
        [180, 45], [80, 35], [320, 45], [140, 70], [45, 80], [400, 90], [160, 45], [40, 10], [320, 75],
        [240, 30], [240, 65], [160, 80], [50, 80], [160, 20], [120, 70], [180, 40], [320, 35],
        [100, 90], [75, 60], [120, 40], [320, 65], [80, 60], [25, 60], [60, 90], [40, 75], [320, 90],
        [320, 5], [90, 10], [320, 40], [80, 20], [30, 80], [240, 55], [240, 75], [200, 85],
      ],
      render([amt, pct]) {
        const ans = (amt * pct) / 100;
        return {
          promptHtml: `<p class="q-text">Lee had $${amt.toFixed(2)}. He gave his sister ${pct}% of the amount. How much money did Lee&rsquo;s sister receive?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${pct}% of $${amt.toFixed(2)} = (${pct}/100) &times; $${amt} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        [20, 6, 6], [25, 10, 5], [20, 8, 5], [25, 12, 7], [40, 16, 10], [50, 22, 13], [20, 9, 6],
        [25, 8, 7], [40, 18, 12], [50, 20, 12], [20, 5, 4], [25, 11, 8], [40, 15, 9], [50, 24, 15],
        [20, 7, 7], [25, 9, 6], [20, 9, 3], [40, 21, 13], [40, 18, 8], [100, 43, 31], [20, 8, 6],
        [40, 23, 11], [20, 4, 5], [100, 50, 27], [40, 17, 9], [40, 18, 10], [40, 17, 15], [80, 18, 14],
        [25, 16, 7], [50, 17, 19], [40, 23, 13], [25, 6, 5], [20, 6, 4], [25, 7, 8], [40, 10, 10],
        [20, 11, 4], [50, 24, 11], [25, 15, 5], [50, 12, 8], [20, 7, 3], [100, 37, 29], [50, 24, 12],
        [50, 10, 10], [25, 13, 6], [25, 6, 3], [80, 40, 28], [25, 5, 7], [50, 22, 7], [50, 12, 10],
        [100, 61, 27], [50, 10, 16], [40, 11, 15], [40, 8, 14], [50, 28, 14], [40, 23, 9], [25, 11, 4],
        [40, 22, 4], [25, 12, 2], [40, 12, 6], [25, 5, 6], [100, 61, 10],
      ],
      render([tot, won, drew]) {
        const lost = tot - won - drew;
        const pct = Math.round((lost * 100) / tot);
        return {
          promptHtml: `<p class="q-text">Julia played ${tot} tennis matches. She won ${won}, drew ${drew} and lost all of the others. What <b>percentage</b> of the matches did she lose?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Matches lost = ${tot} &minus; (${won} + ${drew}) = ${lost}. Percentage = (${lost}/${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [82, 87],
      variants: [
        [0.7, 0.5], [0.85, 0.45], [0.65, 0.75], [0.9, 0.4], [1.25, 0.65], [0.8, 0.55], [0.95, 0.35],
        [1.15, 0.75], [0.6, 0.85], [1.3, 0.45], [0.75, 0.95], [1.4, 0.8], [0.55, 0.9], [1.1, 0.65],
        [0.85, 0.7], [1.2, 0.95], [0.75, 0.5], [0.65, 1.65], [2.05, 0.4], [1.15, 1.5], [1.45, 2],
        [1.1, 0.55], [0.35, 1.95], [1, 0.6], [1, 1.6], [0.65, 1.6], [1.7, 0.6], [1.1, 0.95], [0.7, 1.4],
        [1.45, 1.5], [0.4, 2.05], [0.85, 1.6], [1.35, 0.35], [0.55, 1.75], [2.05, 0.45], [0.45, 0.5],
        [0.35, 1.6], [0.7, 0.55], [1.35, 1.15], [1.1, 1.95], [0.65, 1.55], [0.7, 1.45], [1.75, 0.4],
        [1.45, 0.45], [1.75, 1.3], [2.05, 0.65], [0.75, 0.45], [1.4, 0.35], [1.2, 1.65], [1.7, 1.6],
        [1.95, 1.1], [0.75, 1.25], [0.85, 1.1], [0.45, 0.55], [1.45, 1.05], [1.25, 0.9], [1, 1.5],
        [0.9, 1.45], [1.65, 0.5], [0.4, 0.8], [0.9, 1.2],
      ],
      render([a, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Kim has a ribbon ${a.toFixed(2)} m long. Terry has a ribbon ${b.toFixed(2)} m long. What is the <b>TOTAL</b> length of the TWO girls&rsquo; ribbons?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} m</b> — Add: ${a.toFixed(2)} m + ${b.toFixed(2)} m = <b>${ans.toFixed(2)} m</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 44],
      variants: [
        [3, 4, 3], [4, 5, 6], [2, 5, 4], [4, 5, 8], [3, 4, 6], [3, 4, 9], [4, 5, 5], [4, 5, 12],
        [4, 5, 15], [2, 5, 3], [2, 5, 7], [5, 4, 7], [5, 4, 9], [5, 4, 11], [4, 4, 4], [4, 4, 12],
        [5, 8, 26], [2, 10, 17], [5, 10, 8], [2, 10, 16], [5, 4, 1], [5, 10, 4], [5, 10, 48],
        [5, 10, 10], [5, 10, 6], [5, 10, 35], [5, 10, 18], [2, 10, 11], [5, 2, 8], [5, 10, 5],
        [5, 10, 27], [5, 10, 30], [2, 10, 4], [4, 5, 4], [4, 10, 26], [2, 5, 2], [4, 10, 24],
        [4, 10, 14], [2, 10, 1], [5, 5, 23], [4, 5, 18], [5, 2, 5], [4, 4, 8], [5, 10, 7], [4, 3, 3],
        [2, 5, 8], [4, 10, 30], [5, 5, 3], [5, 5, 11], [2, 10, 12], [5, 10, 49], [2, 10, 10],
        [4, 10, 2], [5, 5, 1], [5, 8, 20], [5, 8, 38], [5, 10, 14], [2, 5, 6], [5, 8, 34], [5, 2, 1],
        [5, 10, 22],
      ],
      render([rows, cols, shaded], S) {
        const tot = rows * cols;
        const pct = Math.round((shaded * 100) / tot);
        return {
          promptHtml: '<p class="q-text">The shaded portion of the wall shown below is tiled. What <b>percentage</b> of the wall is tiled?</p>',
          diagramHtml: S.fractionGrid(rows, cols, shaded),
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — ${shaded} out of ${tot} equal parts are shaded: (${shaded}/${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [73, 88],
      variants: [
        [34, 25], [26, 25], [42, 25], [38, 25], [46, 25], [22, 25], [54, 25], [30, 25], [35, 25],
        [27, 25], [45, 10], [65, 10], [38, 50], [29, 25], [47, 25], [58, 25], [93, 10], [85, 25],
        [73, 25], [94, 10], [61, 25], [78, 10], [80, 25], [44, 25], [86, 25], [55, 10], [87, 25],
        [23, 25], [48, 25], [29, 10], [37, 25], [51, 25], [27, 10], [71, 25], [43, 25], [24, 10],
        [24, 25], [52, 25], [36, 10], [75, 25], [82, 25], [32, 10], [77, 25], [25, 25], [63, 10],
        [64, 10], [56, 25], [16, 25], [31, 10], [41, 25], [92, 10], [39, 25], [38, 10], [45, 25],
        [63, 25], [48, 10], [67, 25], [71, 10], [64, 25], [82, 10], [50, 25],
      ],
      render([cnt, coin]) {
        const words = coin === 25 ? 'twenty-five-cent' : coin === 10 ? 'ten-cent' : 'fifty-cent';
        const ans = Number(((cnt * coin) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A worker from the telephone company collected ${cnt} ${words} coins from a pay phone. Write the <b>TOTAL</b> amount collected in dollars and cents.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${cnt} &times; ${coin}&cent; = ${cnt * coin}&cent; = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'm', label: 'Metres', unit: 'm' }, { key: 'cm', label: 'Centimetres', unit: 'cm' }],
      syllabusObj: [134, 136],
      variants: [
        [5, 98, 6, 42], [4, 75, 3, 68], [7, 84, 5, 59], [6, 92, 4, 38], [8, 65, 7, 78], [3, 89, 8, 46],
        [9, 54, 6, 87], [5, 76, 8, 64], [4, 95, 7, 35], [6, 68, 9, 57], [7, 49, 4, 83], [8, 86, 5, 49],
        [3, 72, 6, 68], [9, 88, 4, 54], [5, 67, 7, 75], [6, 94, 8, 29], [6, 58, 7, 57], [7, 88, 8, 51],
        [6, 79, 11, 89], [8, 77, 6, 66], [13, 79, 11, 55], [9, 56, 5, 53], [2, 39, 13, 70],
        [5, 71, 2, 51], [3, 93, 12, 80], [11, 74, 5, 60], [10, 53, 10, 69], [11, 50, 12, 96],
        [12, 81, 11, 71], [8, 97, 6, 53], [8, 77, 3, 67], [10, 98, 8, 81], [6, 45, 3, 83],
        [6, 64, 7, 81], [11, 61, 9, 48], [2, 57, 5, 97], [4, 60, 3, 48], [9, 76, 11, 96],
        [5, 37, 4, 77], [2, 38, 13, 69], [8, 77, 10, 96], [13, 55, 6, 88], [5, 88, 13, 41],
        [8, 46, 5, 59], [4, 95, 11, 91], [5, 67, 11, 44], [12, 63, 8, 65], [8, 53, 3, 87],
        [8, 82, 12, 85], [7, 76, 4, 63], [2, 56, 3, 63], [3, 77, 5, 64], [6, 74, 11, 65],
        [2, 57, 4, 50], [8, 64, 12, 87], [10, 42, 8, 79], [5, 74, 11, 65], [9, 42, 11, 85],
        [9, 77, 9, 79], [12, 97, 13, 79], [10, 80, 3, 97],
      ],
      render([m1, c1, m2, c2]) {
        const totCm = c1 + c2;
        const carry = Math.floor(totCm / 100);
        const remCm = totCm % 100;
        const totM = m1 + m2 + carry;
        return {
          promptHtml: `<table style="border-collapse:collapse;margin-left:20px;font-family:'Times New Roman',serif;font-size:16.5px;">
            <tr><th style="padding:2px 10px;"></th><th style="padding:2px 10px;text-align:right;">m</th><th style="padding:2px 10px;text-align:right;">cm</th></tr>
            <tr><td></td><td style="padding:2px 10px;text-align:right;">${m1}</td><td style="padding:2px 10px;text-align:right;">${c1}</td></tr>
            <tr style="border-bottom:1.4px solid #111;"><td style="padding:2px 6px;">+</td><td style="padding:2px 10px;text-align:right;">${m2}</td><td style="padding:2px 10px;text-align:right;">${c2}</td></tr>
          </table>`,
          diagramHtml: '',
          answer: { m: totM, cm: remCm },
          solutionHtml: `<b>Answer: ${totM} m ${remCm} cm</b> — ${c1} cm + ${c2} cm = ${totCm} cm = ${carry} m ${remCm} cm. Then ${m1} + ${m2} + ${carry} = <b>${totM} m</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [115, 137],
      variants: [
        [26, 6], [30, 8], [24, 6], [32, 10], [28, 6], [34, 8], [36, 10], [22, 4], [40, 12], [38, 10],
        [42, 14], [28, 8], [30, 6], [36, 12], [44, 10], [32, 8], [60, 10], [50, 10], [38, 16], [40, 8],
        [20, 6], [50, 12], [52, 6], [40, 10], [56, 22], [58, 12], [18, 4], [62, 16], [38, 4], [58, 22],
        [44, 12], [52, 4], [46, 6], [60, 22], [50, 14], [50, 4], [66, 18], [46, 12], [20, 4], [44, 16],
        [40, 14], [42, 10], [68, 14], [34, 4], [60, 4], [20, 8], [46, 18], [56, 20], [60, 16], [52, 20],
        [48, 22], [38, 8], [60, 6], [62, 18], [66, 12], [34, 14], [48, 8], [40, 4], [62, 20], [58, 8],
        [58, 6],
      ],
      render([perim, base]) {
        const side = (perim - base) / 2;
        return {
          promptHtml: `<p class="q-text">The perimeter of the <b>isosceles</b> triangle below is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="172" height="126" aria-label="Isosceles triangle">
            <polygon points="90,14 34,104 146,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="56" y1="54" x2="68" y2="62" stroke="#111" stroke-width="1.5"/>
            <line x1="124" y1="54" x2="112" y2="62" stroke="#111" stroke-width="1.5"/>
            <text x="90" y="123" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${base} cm</text>
          </svg><p class="q-text" style="margin-top:4px;">What is the length of ONE of the marked sides?</p>`,
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — The two marked sides are equal: (${perim} &minus; ${base}) &divide; 2 = ${perim - base} &divide; 2 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'number', unit: 'm²',
      syllabusObj: [150, 83],
      variants: [
        [4.5, 3], [5.5, 4], [6.5, 3], [3.5, 4], [4.2, 5], [7.5, 4], [5.2, 3], [6.4, 5], [8.5, 4],
        [3.6, 5], [4.8, 3], [7.2, 4], [5.6, 5], [6.2, 4], [9.5, 3], [4.4, 6], [10.7, 5], [5.3, 2],
        [8.3, 3], [11.1, 5], [8.7, 8], [9.5, 4], [9.7, 6], [6.3, 4], [7.1, 3], [7.9, 4], [10.4, 6],
        [6.3, 2], [10.1, 7], [6.4, 4], [8.4, 3], [10.2, 6], [6.6, 6], [10.4, 4], [11.5, 4], [4.7, 4],
        [6.3, 5], [9.1, 7], [8.9, 6], [6.8, 3], [7.8, 2], [3.8, 2], [11.1, 3], [7.7, 7], [10.5, 8],
        [4.3, 3], [8.2, 8], [5.9, 5], [11.2, 6], [8.6, 8], [10.9, 4], [10.3, 2], [6.9, 2], [10.7, 6],
        [7.5, 7], [11.2, 3], [10.2, 8], [10.7, 7], [10.2, 4], [7.3, 3], [11.3, 7],
      ],
      render([l, w]) {
        const ans = Number((l * w).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A rectangular table top is ${l} m long and ${w} m wide. Calculate its area.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Area = Length &times; Width = ${l} m &times; ${w} m = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'cups',
      syllabusObj: [98, 25],
      variants: [
        [3, 15, 45], [2, 10, 40], [4, 12, 36], [3, 12, 48], [2, 14, 42], [5, 15, 60], [3, 18, 54],
        [4, 16, 48], [2, 12, 60], [3, 9, 36], [5, 20, 80], [4, 10, 50], [3, 15, 60], [2, 8, 40],
        [4, 20, 60], [5, 12, 36], [2, 6, 30], [5, 8, 48], [5, 10, 60], [6, 11, 66], [2, 22, 110],
        [5, 11, 55], [5, 17, 68], [4, 13, 52], [7, 18, 36], [6, 8, 16], [3, 7, 42], [7, 9, 27],
        [2, 20, 120], [6, 7, 42], [2, 18, 36], [6, 12, 60], [3, 21, 63], [5, 12, 72], [7, 14, 84],
        [3, 15, 90], [7, 14, 42], [7, 12, 60], [4, 13, 65], [6, 24, 72], [2, 15, 45], [6, 24, 48],
        [2, 12, 72], [7, 15, 90], [7, 15, 60], [5, 13, 52], [5, 22, 66], [2, 12, 48], [2, 8, 16],
        [5, 20, 100], [3, 14, 84], [4, 18, 108], [7, 20, 60], [2, 20, 40], [7, 13, 78], [2, 9, 18],
        [5, 17, 102], [3, 20, 80], [3, 13, 39], [2, 21, 63], [6, 14, 42],
      ],
      render([cups, bakes1, bakes2]) {
        const mult = bakes2 / bakes1;
        const ans = cups * mult;
        return {
          promptHtml: `<p class="q-text">${cups} cups of flour-mix can make ${bakes1} fried bakes of the same size. How many cups of flour will make ${bakes2} of these fried bakes?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 120" width="328" height="116" aria-label="Flour cups to fried bakes proportion">
            <rect x="14" y="10" width="110" height="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="69" y="31" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cups} cups Flour</text>
            <line x1="69" y1="44" x2="69" y2="68" stroke="#111" stroke-width="1.4"/>
            <polygon points="69,72 64,63 74,63" fill="#111"/>
            <rect x="24" y="76" width="90" height="30" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <text x="69" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bakes1} Bakes</text>
            <rect x="186" y="10" width="130" height="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="31" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">? Cups Flour</text>
            <line x1="251" y1="44" x2="251" y2="68" stroke="#111" stroke-width="1.4"/>
            <polygon points="251,72 246,63 256,63" fill="#111"/>
            <rect x="196" y="76" width="110" height="30" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bakes2} Bakes</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cups</b> — ${bakes2} &divide; ${bakes1} = ${mult} times as many bakes, so ${cups} &times; ${mult} = <b>${ans} cups</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 43],
      variants: [
        [25, 5, 3, 2], [28, 6, 4, 2], [32, 7, 4, 3], [30, 6, 3, 3], [36, 8, 5, 3], [27, 5, 4, 2],
        [34, 7, 5, 3], [29, 6, 4, 2], [38, 8, 6, 3], [26, 4, 4, 2], [35, 7, 4, 4], [40, 9, 5, 4],
        [31, 6, 5, 2], [33, 5, 5, 3], [42, 8, 6, 4], [24, 4, 3, 2], [38, 6, 8, 3], [41, 5, 8, 4],
        [38, 5, 6, 4], [31, 4, 6, 2], [36, 5, 5, 4], [29, 7, 3, 2], [41, 10, 7, 3], [32, 5, 5, 4],
        [43, 11, 4, 3], [36, 6, 4, 5], [34, 6, 5, 5], [42, 9, 4, 5], [44, 9, 6, 2], [52, 11, 8, 4],
        [39, 10, 5, 4], [26, 6, 3, 3], [28, 6, 4, 3], [41, 8, 5, 6], [43, 7, 7, 6], [46, 6, 8, 6],
        [35, 5, 4, 6], [38, 10, 3, 4], [41, 8, 4, 5], [25, 5, 3, 3], [31, 5, 8, 2], [40, 11, 4, 3],
        [46, 8, 7, 3], [36, 7, 5, 3], [43, 9, 8, 2], [52, 8, 8, 5], [50, 7, 8, 5], [61, 11, 8, 4],
        [41, 9, 6, 3], [53, 9, 8, 3], [41, 7, 6, 3], [39, 6, 4, 6], [40, 8, 5, 5], [29, 9, 3, 2],
        [47, 10, 5, 5], [35, 8, 5, 2], [36, 4, 6, 4], [32, 7, 3, 4], [32, 4, 4, 6], [32, 10, 3, 2],
        [41, 4, 7, 6],
      ],
      render([perim, top, slant, vert]) {
        const known = top + 2 * slant + 2 * vert;
        const x = perim - known;
        return {
          promptHtml: `<p class="q-text">The perimeter of the given polygon is ${perim} cm. Find the length of the side marked <i>x</i>.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 124" width="248" height="118" aria-label="Hexagon perimeter with unknown side x">
            <polygon points="88,24 172,24 214,62 214,96 46,96 46,62" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="130" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${top} cm</text>
            <text x="58" y="42" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slant} cm</text>
            <text x="202" y="42" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slant} cm</text>
            <text x="38" y="84" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vert} cm</text>
            <text x="222" y="84" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vert} cm</text>
            <text x="130" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">x</text>
          </svg>`,
          answer: x,
          solutionHtml: `<b>Answer: ${x} cm</b> — Sum of known sides = ${vert} + ${slant} + ${top} + ${slant} + ${vert} = ${known} cm. So <i>x</i> = ${perim} &minus; ${known} = <b>${x} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [5], [4], [6], [3], [7], [8], [9], [10], [2], [11], [12], [15], [20], [1.5], [2.5], [3.5], [13],
        [14], [16], [17], [18], [19], [21], [22], [24], [25], [30], [40], [50], [60], [70], [80], [90],
        [100], [0.5], [4.5], [5.5], [6.5], [7.5], [8.5], [9.5], [3, 'wooden cube'], [4, 'toy cube'],
        [5, 'metal cube'], [6, 'plastic cube'], [7, 'foam cube'], [8, 'cardboard cube'],
        [9, 'stone cube'], [10, 'glass cube'], [11, 'marble cube'], [12, 'ceramic cube'],
        [15, 'storage cube'], [20, 'shipping cube'], [2, 'sugar cube'], [2.5, 'ice cube'],
        [3.5, 'butter cube'], [4.5, 'soap cube'], [6, 'gift cube'], [8, 'display cube'],
        [10, 'puzzle cube'], [12, 'building block cube'],
      ],
      render([s, item = null]) {
        const vol = Number((s * s * s).toFixed(3));
        const obj = item || 'cube';
        return {
          promptHtml: `<p class="q-text">Find the volume of the ${obj} below.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 144" width="168" height="134" aria-label="${obj} of edge ${s} cm">
            <rect x="28" y="28" width="76" height="76" fill="none" stroke="#111" stroke-width="1.3"/>
            <rect x="64" y="56" width="76" height="76" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="28" y1="28" x2="64" y2="56" stroke="#111" stroke-width="1.4"/>
            <line x1="104" y1="28" x2="140" y2="56" stroke="#111" stroke-width="1.4"/>
            <line x1="28" y1="104" x2="64" y2="132" stroke="#111" stroke-width="1.4"/>
            <line x1="104" y1="104" x2="140" y2="132" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>
            <text x="66" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${s} cm</text>
          </svg>`,
          answer: vol,
          solutionHtml: `<b>Answer: ${vol} cm&sup3;</b> — Volume of cube = side &times; side &times; side = ${s} &times; ${s} &times; ${s} = <b>${vol} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [152],
      variants: [
        [8, 4, 4, 5], [10, 4, 5, 6], [9, 3, 4, 5], [12, 5, 6, 4], [10, 3, 6, 7], [8, 5, 3, 4],
        [11, 4, 5, 6], [9, 4, 3, 5], [12, 4, 7, 5], [14, 5, 8, 6], [7, 3, 3, 5], [10, 6, 4, 5],
        [12, 3, 5, 8], [9, 5, 4, 6], [11, 3, 6, 7], [8, 3, 5, 6], [16, 9, 10, 8], [8, 6, 4, 9],
        [10, 9, 3, 6], [10, 6, 7, 7], [12, 8, 7, 9], [10, 3, 7, 7], [11, 4, 4, 9], [7, 7, 4, 4],
        [11, 9, 3, 5], [16, 3, 11, 9], [8, 9, 5, 9], [11, 6, 4, 4], [8, 9, 2, 3], [8, 6, 4, 7],
        [17, 6, 10, 8], [9, 7, 4, 3], [7, 6, 4, 5], [15, 9, 8, 8], [7, 4, 2, 7], [16, 9, 6, 10],
        [16, 6, 11, 6], [17, 3, 6, 6], [10, 5, 3, 7], [13, 7, 9, 7], [12, 6, 7, 3], [11, 3, 8, 8],
        [15, 4, 3, 3], [10, 8, 6, 5], [15, 6, 2, 5], [12, 4, 9, 3], [11, 7, 2, 5], [15, 5, 9, 10],
        [9, 4, 4, 6], [17, 5, 7, 10], [8, 8, 5, 3], [11, 7, 4, 7], [15, 5, 11, 5], [12, 6, 2, 10],
        [8, 5, 3, 3], [12, 8, 6, 9], [16, 3, 3, 8], [9, 5, 6, 6], [11, 4, 3, 10], [9, 6, 3, 5],
        [10, 9, 6, 4],
      ],
      render([H, topW, dropH, stepW]) {
        const botH = H - dropH;
        const area = topW * H + stepW * botH;
        return {
          promptHtml: '<p class="q-text">Find the area of the figure below.</p>',
          diagramHtml: `<svg viewBox="0 0 240 164" width="228" height="156" aria-label="L-shape area">
            <polygon points="62,24 126,24 126,86 196,86 196,148 62,148" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="52" y="92" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${H} cm</text>
            <text x="94" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${topW} cm</text>
            <text x="134" y="60" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${dropH} cm</text>
            <text x="164" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${stepW} cm</text>
          </svg>`,
          answer: area,
          solutionHtml: `<b>Answer: ${area} cm&sup2;</b> — Split vertically: Left rectangle = ${topW} &times; ${H} = ${topW * H} cm&sup2;; Right rectangle = ${stepW} &times; (${H} &minus; ${dropH}) = ${stepW} &times; ${botH} = ${stepW * botH} cm&sup2;. Total = <b>${area} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'text', unit: 'pm',
      syllabusObj: [171, 177],
      variants: [
        [3, 20, 2, 30, 'two hours and thirty minutes'], [2, 15, 2, 40, 'two hours and forty minutes'],
        [4, 10, 1, 45, 'one hour and forty-five minutes'],
        [1, 35, 3, 20, 'three hours and twenty minutes'],
        [3, 45, 2, 30, 'two hours and thirty minutes'],
        [2, 50, 1, 25, 'one hour and twenty-five minutes'],
        [4, 30, 2, 45, 'two hours and forty-five minutes'],
        [5, 15, 1, 50, 'one hour and fifty minutes'],
        [1, 40, 2, 35, 'two hours and thirty-five minutes'],
        [3, 15, 3, 35, 'three hours and thirty-five minutes'],
        [2, 25, 2, 45, 'two hours and forty-five minutes'],
        [6, 10, 2, 35, 'two hours and thirty-five minutes'],
        [4, 45, 1, 35, 'one hour and thirty-five minutes'],
        [5, 20, 2, 50, 'two hours and fifty minutes'],
        [1, 55, 3, 25, 'three hours and twenty-five minutes'],
        [3, 40, 2, 35, 'two hours and thirty-five minutes'],
        [2, 50, 2, 45, 'two hours and forty-five minutes'],
        [5, 45, 2, 45, 'two hours and forty-five minutes'],
        [5, 40, 4, 30, 'four hours and thirty minutes'],
        [4, 50, 4, 25, 'four hours and twenty-five minutes'],
        [2, 20, 2, 20, 'two hours and twenty minutes'],
        [5, 25, 2, 35, 'two hours and thirty-five minutes'],
        [6, 25, 2, 40, 'two hours and forty minutes'], [6, 5, 2, 5, 'two hours and five minutes'],
        [5, 15, 2, 20, 'two hours and twenty minutes'], [5, 40, 2, 20, 'two hours and twenty minutes'],
        [2, 35, 3, 40, 'three hours and forty minutes'], [2, 10, 2, 10, 'two hours and ten minutes'],
        [3, 50, 4, 35, 'four hours and thirty-five minutes'],
        [4, 55, 1, 25, 'one hour and twenty-five minutes'],
        [3, 30, 4, 10, 'four hours and ten minutes'],
        [1, 25, 1, 55, 'one hour and fifty-five minutes'],
        [6, 55, 3, 5, 'three hours and five minutes'],
        [1, 35, 3, 55, 'three hours and fifty-five minutes'],
        [5, 30, 1, 25, 'one hour and twenty-five minutes'],
        [7, 30, 3, 5, 'three hours and five minutes'],
        [3, 5, 2, 25, 'two hours and twenty-five minutes'],
        [2, 20, 1, 5, 'one hour and five minutes'], [1, 10, 1, 5, 'one hour and five minutes'],
        [7, 55, 2, 15, 'two hours and fifteen minutes'],
        [7, 25, 2, 25, 'two hours and twenty-five minutes'],
        [7, 10, 4, 15, 'four hours and fifteen minutes'],
        [3, 40, 4, 50, 'four hours and fifty minutes'], [1, 25, 3, 40, 'three hours and forty minutes'],
        [3, 55, 3, 30, 'three hours and thirty minutes'],
        [4, 45, 3, 40, 'three hours and forty minutes'], [3, 20, 4, 50, 'four hours and fifty minutes'],
        [4, 5, 2, 10, 'two hours and ten minutes'], [4, 15, 3, 30, 'three hours and thirty minutes'],
        [2, 5, 1, 15, 'one hour and fifteen minutes'],
        [7, 40, 1, 45, 'one hour and forty-five minutes'],
        [4, 5, 1, 40, 'one hour and forty minutes'], [3, 15, 1, 30, 'one hour and thirty minutes'],
        [3, 15, 1, 35, 'one hour and thirty-five minutes'],
        [3, 30, 4, 35, 'four hours and thirty-five minutes'],
        [7, 35, 1, 55, 'one hour and fifty-five minutes'],
        [5, 55, 4, 25, 'four hours and twenty-five minutes'],
        [5, 45, 3, 45, 'three hours and forty-five minutes'],
        [5, 5, 1, 5, 'one hour and five minutes'], [5, 10, 1, 10, 'one hour and ten minutes'],
        [1, 15, 3, 40, 'three hours and forty minutes'],
      ],
      render([sh, sm, dh, dm, words]) {
        const tot = sh * 60 + sm + dh * 60 + dm;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const ans = `${eh}:${String(em).padStart(2, '0')}`;
        return {
          promptHtml: `<p class="q-text">A radio programme starts at ${sh}:${String(sm).padStart(2, '0')} p.m. and ends ${words} later. At what time does the programme end?</p>`,
          diagramHtml: '',
          answer: [ans, `${ans} pm`, `${ans} p.m.`, `${ans}pm`, `${ans}p.m.`],
          solutionHtml: `<b>Answer: ${ans} p.m.</b> — ${sh}:${String(sm).padStart(2, '0')} + ${dh} h ${dm} min = <b>${ans} p.m.</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Movement' }, { key: 'b', label: '(b) Number of triangles' }],
      syllabusObj: [108, 147],
      variants: [
        [6, 4, 2, 'slide'], [8, 4, 2, 'slide'], [6, 6, 2, 'slide'], [8, 6, 2, 'slide'],
        [6, 4, 2, 'flip'], [8, 4, 2, 'flip'], [6, 6, 2, 'flip'], [9, 6, 3, 'slide'], [6, 4, 2, 'turn'],
        [8, 4, 2, 'turn'], [10, 4, 2, 'slide'], [10, 6, 2, 'slide'], [9, 6, 3, 'flip'],
        [6, 6, 2, 'turn'], [12, 6, 3, 'slide'], [8, 6, 2, 'flip'], [14, 4, 2, 'slide'],
        [12, 6, 3, 'flip'], [12, 10, 2, 'slide'], [12, 8, 4, 'flip'], [12, 4, 4, 'turn'],
        [14, 8, 2, 'flip'], [12, 9, 3, 'turn'], [8, 10, 2, 'flip'], [12, 6, 2, 'slide'],
        [9, 9, 3, 'turn'], [8, 10, 2, 'turn'], [6, 10, 2, 'flip'], [12, 8, 2, 'turn'],
        [15, 3, 3, 'flip'], [10, 8, 2, 'slide'], [15, 3, 3, 'slide'], [10, 6, 2, 'turn'],
        [12, 6, 2, 'flip'], [12, 10, 2, 'turn'], [14, 6, 2, 'turn'], [6, 10, 2, 'turn'],
        [12, 8, 2, 'flip'], [10, 8, 2, 'flip'], [12, 6, 3, 'turn'], [14, 4, 2, 'flip'],
        [14, 6, 2, 'slide'], [9, 3, 3, 'slide'], [6, 8, 2, 'flip'], [8, 6, 2, 'turn'],
        [10, 10, 2, 'flip'], [6, 8, 2, 'turn'], [10, 6, 2, 'flip'], [14, 10, 2, 'slide'],
        [14, 4, 2, 'turn'], [6, 8, 2, 'slide'], [8, 8, 2, 'slide'], [12, 10, 2, 'flip'],
        [14, 8, 2, 'turn'], [12, 4, 4, 'slide'], [10, 4, 2, 'turn'], [9, 3, 3, 'turn'],
        [8, 10, 2, 'slide'], [9, 9, 3, 'slide'], [12, 9, 3, 'flip'], [10, 10, 2, 'turn'],
      ],
      render([W, H, tri, move]) {
        const cell = Math.min(26, Math.floor(240 / W));
        const ox = 24, oy = 24;
        let g = '';
        for (let c = 0; c <= W + 2; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + (H + 2) * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        for (let r = 0; r <= H + 2; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + (W + 2) * cell}" y2="${oy + r * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        const pt = (c, r) => `${ox + (c + 1) * cell},${oy + (r + 1) * cell}`;
        // Triangle P at top-left (0,0)-(tri,0)-(0,tri)
        const pPts = `${pt(0, 0)} ${pt(tri, 0)} ${pt(0, tri)}`;
        const rx = tri + 1;
        let rPts = `${pt(rx, 0)} ${pt(rx + tri, 0)} ${pt(rx, tri)}`; // slide
        if (move === 'flip') rPts = `${pt(rx, 0)} ${pt(rx + tri, 0)} ${pt(rx + tri, tri)}`; // horizontal flip
        if (move === 'turn') rPts = `${pt(rx + tri, 0)} ${pt(rx + tri, tri)} ${pt(rx, tri)}`; // 180-deg turn
        const count = (2 * W * H) / (tri * tri);
        const accepted = move === 'slide'
          ? ['slide', 'translation', 'sliding', 'a slide', 'a translation']
          : move === 'flip'
            ? ['flip', 'reflection', 'flipping', 'a flip', 'a reflection']
            : ['turn', 'rotation', 'half turn', 'turning', 'a turn', 'a rotation'];
        return {
          promptHtml: '<p class="q-text">The diagram below shows triangle <b>P</b> and triangle <b>R</b>.</p>',
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + (W + 2) * cell} ${oy * 2 + (H + 2) * cell}" width="320" height="220" aria-label="Triangles P and R inside rectangle ABCD">
            ${g}
            <rect x="${ox + cell}" y="${oy + cell}" width="${W * cell}" height="${H * cell}" fill="none" stroke="#111" stroke-width="2"/>
            <polygon points="${pPts}" fill="#cbd5e1" stroke="#111" stroke-width="1.6"/>
            <polygon points="${rPts}" fill="#cbd5e1" stroke="#111" stroke-width="1.6"/>
            <text x="${ox + cell}" y="${oy + cell - 4}" text-anchor="middle" font-size="13" font-weight="700">A</text>
            <text x="${ox + (W + 1) * cell}" y="${oy + cell - 4}" text-anchor="middle" font-size="13" font-weight="700">B</text>
            <text x="${ox + (W + 1) * cell}" y="${oy + (H + 1) * cell + 14}" text-anchor="middle" font-size="13" font-weight="700">C</text>
            <text x="${ox + cell}" y="${oy + (H + 1) * cell + 14}" text-anchor="middle" font-size="13" font-weight="700">D</text>
            <text x="${(ox + (1 + tri * 0.32) * cell).toFixed(1)}" y="${(oy + (1 + tri * 0.42) * cell).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">P</text>
            <text x="${(ox + (1 + rx + tri * (move === 'slide' ? 0.32 : 0.68)) * cell).toFixed(1)}" y="${(oy + (1 + tri * (move === 'turn' ? 0.72 : 0.42)) * cell).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">R</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) The triangle was moved from position P to position R. What type of movement was used?</p>
          <p class="q-text">(b) How many of the triangles are needed to cover the rectangle ABCD completely?</p>`,
          answer: { a: accepted, b: count },
          solutionHtml: `<b>Answer: (a) ${move} (${move === 'slide' ? 'translation' : move === 'flip' ? 'reflection' : 'rotation'}), (b) ${count}</b> — Rectangle ABCD = ${W} &times; ${H} = ${W * H} squares. Each triangle = &frac12; &times; ${tri} &times; ${tri} = ${(tri * tri) / 2} squares. ${W * H} &divide; ${(tri * tri) / 2} = <b>${count}</b> triangles.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        [[5, 4], [5, 1], [3, 1], [3, 0], [8, 0], [8, 1], [6, 1], [6, 4]],
        [[4, 4], [4, 1], [2, 1], [2, 0], [7, 0], [7, 1], [5, 1], [5, 4]],
        [[4, 4], [4, 1], [9, 1], [9, 2], [5, 2], [5, 4]],
        [[3, 4], [3, 1], [8, 1], [8, 4], [7, 4], [7, 2], [4, 2], [4, 4]],
        [[3, 4], [3, 0], [5, 0], [5, 3], [9, 3], [9, 4]],
        [[5, 4], [5, 2], [3, 2], [6, 0], [9, 2], [7, 2], [7, 4]],
        [[4, 4], [4, 1], [7, 1], [7, 2], [5, 2], [5, 3], [8, 3], [8, 4]],
        [[3, 4], [5, 1], [7, 1], [9, 4]], [[4, 4], [4, 2], [6, 2], [6, 0], [8, 0], [8, 4]],
        [[2, 4], [2, 2], [5, 2], [5, 1], [8, 1], [8, 4]],
        [[3, 4], [3, 1], [6, 1], [6, 2], [9, 2], [9, 4]],
        [[4, 4], [4, 0], [6, 0], [6, 2], [8, 2], [8, 4]], [[3, 4], [6, 0], [9, 4]],
        [[2, 4], [4, 1], [8, 1], [10, 4]],
        [[4, 4], [4, 1], [5, 1], [5, 2], [7, 2], [7, 1], [8, 1], [8, 4]],
        [[3, 4], [3, 2], [5, 0], [7, 0], [9, 2], [9, 4]], [[2, 4], [2, 1], [5, 1], [5, 4]],
        [[3, 4], [3, 2], [9, 2], [9, 4]], [[2, 4], [2, 0], [4, 0], [4, 4]],
        [[5, 4], [5, 0], [8, 0], [8, 4]], [[2, 4], [4, 0], [6, 4]], [[4, 4], [7, 1], [10, 4]],
        [[2, 4], [5, 1], [8, 4]], [[1, 4], [4, 0], [7, 4]], [[4, 4], [4, 1], [8, 4]],
        [[3, 4], [7, 1], [7, 4]], [[2, 4], [2, 0], [7, 4]], [[5, 4], [10, 0], [10, 4]],
        [[2, 4], [3, 1], [7, 1], [8, 4]], [[3, 4], [4, 0], [8, 0], [9, 4]],
        [[1, 4], [3, 2], [9, 2], [11, 4]], [[2, 4], [5, 0], [8, 0], [10, 4]],
        [[2, 4], [2, 2], [4, 2], [4, 0], [6, 0], [6, 2], [8, 2], [8, 4]],
        [[3, 4], [3, 2], [5, 2], [5, 1], [7, 1], [7, 2], [9, 2], [9, 4]],
        [[2, 4], [2, 1], [4, 1], [4, 3], [8, 3], [8, 1], [10, 1], [10, 4]],
        [[3, 4], [3, 0], [5, 0], [5, 2], [7, 2], [7, 0], [9, 0], [9, 4]],
        [[2, 4], [2, 1], [4, 1], [4, 2], [6, 2], [6, 3], [9, 3], [9, 4]],
        [[3, 4], [3, 3], [5, 3], [5, 2], [7, 2], [7, 1], [9, 1], [9, 4]],
        [[2, 4], [2, 3], [4, 3], [4, 1], [6, 1], [6, 0], [8, 0], [8, 4]],
        [[3, 4], [3, 0], [6, 0], [6, 1], [8, 1], [8, 3], [10, 3], [10, 4]],
        [[4, 4], [4, 2], [2, 2], [5, 0], [8, 2], [6, 2], [6, 4]],
        [[5, 4], [5, 2], [3, 2], [6, 1], [9, 2], [7, 2], [7, 4]],
        [[4, 4], [4, 3], [2, 3], [6, 0], [10, 3], [8, 3], [8, 4]],
        [[3, 4], [3, 2], [6, 0], [9, 2], [9, 4]], [[2, 4], [2, 1], [6, 0], [10, 1], [10, 4]],
        [[4, 4], [4, 1], [6, 0], [8, 1], [8, 4]],
        [[2, 4], [2, 2], [4, 0], [8, 0], [10, 2], [10, 4]],
        [[3, 4], [3, 1], [5, 0], [7, 0], [9, 1], [9, 4]],
        [[2, 4], [4, 2], [4, 0], [8, 0], [8, 2], [10, 4]],
        [[3, 4], [5, 2], [5, 1], [7, 1], [7, 2], [9, 4]],
        [[2, 4], [2, 1], [6, 1], [6, 3], [9, 3], [9, 4]],
        [[3, 4], [3, 3], [6, 3], [6, 1], [10, 1], [10, 4]],
        [[2, 4], [2, 0], [4, 0], [4, 2], [10, 2], [10, 4]],
        [[2, 4], [2, 2], [8, 2], [8, 0], [10, 0], [10, 4]],
        [[4, 4], [4, 1], [2, 1], [2, 0], [6, 0], [6, 4]],
        [[6, 4], [6, 0], [10, 0], [10, 1], [8, 1], [8, 4]],
        [[3, 4], [3, 1], [7, 1], [7, 3], [5, 3], [5, 4]],
        [[5, 4], [5, 1], [9, 1], [9, 3], [7, 3], [7, 4]], [[2, 4], [4, 1], [6, 2], [8, 1], [10, 4]],
        [[2, 4], [3, 0], [6, 2], [9, 0], [10, 4]], [[3, 4], [4, 1], [6, 3], [8, 1], [9, 4]],
      ],
      render(topPts) {
        const botPts = topPts.map(([c, r]) => [c, 8 - r]);
        const cell = 24, ox = 16, oy = 16;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 8 * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        for (let r = 0; r <= 8; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const acY = oy + 4 * cell;
        return {
          promptHtml: '<p class="q-text">Flip the shaded shape below about the dotted line, <b>AC</b>. Show the result on the grid provided below (click grid corners below AC).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 12 * cell} ${oy * 2 + 8 * cell}" width="320" height="224" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="12" data-maxr="8">
            <rect x="${ox}" y="${oy}" width="${12 * cell}" height="${8 * cell}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${g}
            <polygon points="${toStr(topPts)}" fill="#4b5563" stroke="#111" stroke-width="1.6"/>
            <line x1="${ox}" y1="${acY}" x2="${ox + 12 * cell}" y2="${acY}" stroke="#111" stroke-width="2" stroke-dasharray="7,4"/>
            <rect x="${ox + 14}" y="${acY - 9}" width="16" height="16" fill="#fff"/>
            <text x="${ox + 22}" y="${acY + 4}" text-anchor="middle" font-size="13.5" font-weight="700">A</text>
            <rect x="${ox + 12 * cell - 30}" y="${acY - 9}" width="16" height="16" fill="#fff"/>
            <text x="${ox + 12 * cell - 22}" y="${acY + 4}" text-anchor="middle" font-size="13.5" font-weight="700">C</text>
            <polygon class="sym-sol" points="${toStr(botPts)}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${acY - 6}" width="${12 * cell + 12}" height="${4 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: botPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect every corner vertically across line <b>AC</b> (row 4 &rarr; equal distance below AC): ${botPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [8, 7, 5], [8, 0, 3], [8, 0, 5], [8, 1, 6], [8, 2, 7], [8, 6, 3], [8, 7, 3], [8, 1, 4],
        [6, 0, 2], [6, 0, 4], [6, 1, 5], [8, 0, 7], [10, 0, 3], [10, 0, 7], [12, 0, 5], [12, 0, 7],
        [18, 0, 13], [15, 12, 9], [10, 8, 6], [15, 9, 7], [8, 6, 2], [8, 0, 2], [18, 4, 5], [6, 3, 5],
        [15, 12, 10], [15, 6, 6], [9, 0, 6], [10, 2, 2], [12, 3, 2], [18, 12, 15], [18, 16, 6],
        [4, 1, 3], [12, 6, 7], [12, 9, 6], [6, 2, 2], [5, 2, 1], [18, 0, 8], [18, 4, 14], [10, 6, 8],
        [18, 4, 10], [9, 2, 5], [18, 12, 2], [10, 4, 3], [18, 12, 11], [18, 4, 13], [5, 3, 1],
        [8, 0, 6], [18, 4, 8], [10, 6, 4], [8, 4, 2], [9, 4, 2], [18, 16, 2], [15, 3, 12], [6, 4, 3],
        [15, 12, 12], [18, 16, 7], [9, 2, 6], [18, 8, 5], [6, 2, 4], [18, 8, 12], [15, 6, 3],
      ],
      render([parts, startTick, span]) {
        const cx = 76, cy = 76, r = 56;
        const step = 360 / parts;
        const deg = Math.round(span * step);
        const toRad = (d) => (d - 90) * Math.PI / 180;
        const a1 = startTick * step, a2 = a1 + deg;
        const r1 = toRad(a1), r2 = toRad(a2);
        const arcR = 20;
        const ax1 = cx + arcR * Math.cos(r1), ay1 = cy + arcR * Math.sin(r1);
        const ax2 = cx + arcR * Math.cos(r2), ay2 = cy + arcR * Math.sin(r2);
        const large = deg > 180 ? 1 : 0;
        const midR = toRad(a1 + deg / 2);
        let ticks = '';
        for (let i = 0; i < parts; i++) {
          const a = toRad(i * step);
          ticks += `<line x1="${(cx + (r - 4) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 4) * Math.sin(a)).toFixed(1)}" x2="${(cx + (r + 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (r + 4) * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
        }
        const words = { 4: 'four', 5: 'five', 6: 'six', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve', 15: 'fifteen', 18: 'eighteen' }[parts] || String(parts);
        return {
          promptHtml: `<p class="q-text">The circle below is divided into ${words} <b>EQUAL</b> parts.</p>`,
          diagramHtml: `<svg viewBox="0 0 152 152" width="144" height="144" aria-label="Circle divided into ${parts} equal parts">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${ticks}
            <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(r1)).toFixed(1)}" y2="${(cy + r * Math.sin(r1)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(r2)).toFixed(1)}" y2="${(cy + r * Math.sin(r2)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
            <path d="M${ax1.toFixed(1)},${ay1.toFixed(1)} A${arcR},${arcR} 0 ${large},1 ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>
            <text x="${(cx + 32 * Math.cos(midR)).toFixed(1)}" y="${(cy + 32 * Math.sin(midR) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">K</text>
          </svg><p class="q-text" style="margin-top:4px;">What is the size of the angle labelled K?</p>`,
          answer: deg,
          solutionHtml: `<b>Answer: ${deg}&deg;</b> — Each equal part = 360&deg; &divide; ${parts} = ${step}&deg;. Angle K spans ${span} parts: ${span} &times; ${step}&deg; = <b>${deg}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number', unit: 'fishes',
      syllabusObj: [180],
      variants: [
        [3, 5, 3, 2, 3], [4, 6, 2, 3, 4], [2, 5, 4, 3, 5], [3, 4, 5, 2, 6], [5, 3, 4, 2, 3],
        [4, 5, 3, 4, 4], [2, 6, 3, 4, 5], [3, 6, 4, 2, 3], [4, 3, 5, 3, 6], [5, 6, 2, 3, 2],
        [3, 4, 6, 2, 5], [4, 5, 4, 3, 3], [2, 4, 5, 3, 4], [6, 4, 3, 2, 5], [3, 5, 4, 4, 6],
        [5, 4, 3, 5, 4], [3, 3, 1, 4, 9], [6, 1, 5, 3, 5], [5, 3, 4, 5, 2], [6, 5, 4, 2, 2],
        [3, 5, 5, 5, 4], [3, 5, 2, 1, 3], [3, 1, 2, 3, 5], [2, 4, 1, 2, 8], [3, 4, 3, 2, 2],
        [3, 4, 6, 3, 8], [4, 3, 3, 2, 2], [3, 6, 1, 6, 4], [4, 3, 1, 3, 3], [2, 6, 5, 2, 5],
        [6, 3, 2, 6, 8], [1, 3, 5, 4, 4], [2, 1, 4, 5, 6], [3, 6, 1, 4, 6], [3, 3, 1, 4, 4],
        [2, 1, 5, 1, 2], [6, 3, 2, 4, 9], [4, 2, 5, 5, 7], [3, 3, 3, 4, 9], [4, 5, 6, 1, 2],
        [5, 4, 6, 5, 2], [2, 1, 2, 4, 3], [1, 5, 5, 6, 5], [3, 3, 5, 3, 2], [4, 2, 4, 2, 8],
        [1, 4, 1, 2, 9], [2, 6, 6, 2, 6], [3, 5, 2, 2, 8], [5, 6, 6, 2, 4], [3, 1, 5, 3, 3],
        [6, 5, 6, 1, 5], [4, 5, 4, 2, 4], [1, 3, 2, 4, 6], [3, 2, 1, 5, 2], [2, 4, 5, 6, 7],
        [3, 5, 5, 2, 4], [1, 4, 3, 1, 8], [5, 3, 5, 1, 3], [5, 6, 3, 3, 8], [6, 4, 5, 1, 3],
        [4, 6, 4, 2, 8],
      ],
      render([b1, b2, b3, b4, scale]) {
        const cats = [['Goldfish', b1], ['Guppies', b2], ['Angelfish', b3], ['Fighters', b4]];
        const blocks = b1 + b2 + b3 + b4;
        const ans = blocks * scale;
        const bw = 22, bh = 18, base = 132;
        const cols = cats.map(([lbl, cnt], i) => {
          const x = 44 + i * 74;
          let rects = '';
          for (let k = 0; k < cnt; k++) {
            rects += `<rect x="${x}" y="${base - (k + 1) * bh}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          }
          return `${rects}<text x="${x + bw / 2}" y="${base + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>`;
        }).join('');
        return {
          promptHtml: '<p class="q-text">The graph below shows Brandon&rsquo;s fish collection.</p>',
          diagramHtml: `<svg viewBox="0 0 340 190" width="328" height="184" aria-label="Brandon's Fish Collection block graph">
            <text x="170" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Brandon&rsquo;s Fish Collection</text>
            <rect x="14" y="26" width="312" height="106" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${cols}
            <rect x="44" y="164" width="16" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="68" y="177" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">represents ${scale} fishes</text>
          </svg><p class="q-text" style="margin-top:6px;">What is the <b>TOTAL</b> number of fishes in Brandon&rsquo;s collection?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} fishes</b> — Total blocks = ${b1} + ${b2} + ${b3} + ${b4} = ${blocks}. Each block = ${scale} fishes, so ${blocks} &times; ${scale} = <b>${ans} fishes</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q38–Q50, 3 marks each) ==========================
    {
      id: 'q38', number: 38, section: 3, marks: 3, answerType: 'number', unit: 'cases',
      syllabusObj: [22, 29],
      variants: [
        [495, 24], [370, 24], [512, 24], [425, 24], [315, 18], [460, 20], [545, 24], [390, 16],
        [440, 24], [610, 24], [355, 15], [485, 20], [530, 24], [295, 12], [412, 18], [585, 24],
        [212, 20], [330, 25], [324, 20], [706, 12], [663, 30], [496, 18], [701, 18], [620, 18],
        [302, 24], [488, 36], [722, 25], [468, 30], [470, 36], [685, 30], [337, 18], [407, 15],
        [466, 32], [366, 32], [337, 25], [886, 18], [644, 36], [316, 36], [544, 12], [292, 30],
        [373, 32], [895, 30], [522, 36], [589, 36], [274, 20], [725, 36], [359, 30], [611, 15],
        [580, 25], [458, 30], [465, 24], [409, 24], [245, 12], [839, 18], [391, 16], [532, 16],
        [460, 36], [398, 15], [478, 24], [893, 18], [436, 18],
      ],
      render([kids, perCase]) {
        const full = Math.floor(kids / perCase);
        const rem = kids % perCase;
        const ans = rem === 0 ? full : full + 1;
        return {
          promptHtml: `<p class="q-text">A school has ${kids} children. The Principal wants to give EACH child a drink. There are ${perCase} drinks in one case. How many cases should she buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cases</b> — ${kids} &divide; ${perCase} = ${full} remainder ${rem}. ${rem > 0 ? `Since ${rem} children still need a drink, she must buy ${full} + 1 = <b>${ans} cases</b>.` : `Exact division: <b>${ans} cases</b>.`}`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'r3', label: '3rd term (inside √):', prefix: '√' },
        { key: 'a3', label: '3rd term (+):', prefix: '+' },
        { key: 'r5', label: '5th term (inside √):', prefix: '√' },
      ],
      syllabusObj: [37, 38],
      variants: [
        [9, 3], [10, 2], [11, 1], [12, 0], [8, 4], [10, 5], [11, 3], [12, 2], [9, 5], [8, 2], [10, 4],
        [11, 4], [12, 3], [9, 6], [8, 5], [10, 1], [13, 9], [11, 6], [12, 8], [7, 5], [6, 5], [14, 4],
        [14, 3], [14, 2], [9, 8], [11, 2], [15, 5], [10, 3], [6, 8], [14, 6], [8, 7], [13, 8], [10, 6],
        [13, 5], [14, 1], [14, 5], [14, 0], [9, 4], [7, 1], [14, 8], [13, 4], [14, 7], [9, 1], [13, 6],
        [12, 7], [11, 7], [6, 9], [15, 1], [13, 3], [8, 0], [15, 8], [6, 3], [14, 9], [13, 1], [13, 2],
        [10, 8], [6, 1], [12, 1], [15, 6], [7, 0], [7, 7],
      ],
      render([b1, a1]) {
        const rad = (n) => `<span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${n * n}</span></span>`;
        const b2 = b1 - 1, b3 = b1 - 2, b4 = b1 - 3, b5 = b1 - 4;
        const a2 = a1 + 1, a3 = a1 + 2, a4 = a1 + 3, a5 = a1 + 4;
        return {
          promptHtml: `<p class="q-text">Write the missing terms in the sequence below.</p>
            <p class="q-text" style="margin-left:14px;font-size:16px;">${rad(b1)} + ${a1}, &nbsp; ${rad(b2)} + ${a2}, &nbsp; _________, &nbsp; ${rad(b4)} + ${a4}, &nbsp; ______ + ${a5}</p>`,
          diagramHtml: '',
          answer: { r3: b3 * b3, a3, r5: b5 * b5 },
          solutionHtml: `<b>Answer: &radic;${b3 * b3} + ${a3} and &radic;${b5 * b5}</b> — The square roots decrease by 1 (${b1}, ${b2}, <b>${b3}</b>, ${b4}, <b>${b5}</b>) while the added number increases by 1 (${a1}, ${a2}, <b>${a3}</b>, ${a4}, ${a5}). Thus 3rd term = <b>&radic;${b3 * b3} + ${a3}</b> and 5th term starts with <b>&radic;${b5 * b5}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Circle A (Top)' },
        { key: 'b', label: 'Circle B (Bottom-Left)' },
        { key: 'c', label: 'Circle C (Bottom-Mid)' },
        { key: 'd', label: 'Circle D (Bottom-Right)' },
      ],
      syllabusObj: [82, 86],
      variants: [
        [0.1, 0, false], [0.1, 0.1, false], [0.1, 0.2, false], [0.1, 0.3, false], [0.1, 0.4, false],
        [0.2, 0, false], [0.2, 0.1, false], [0.2, 0.2, false], [0.1, 0.5, false], [0.1, 0.6, false],
        [0.1, 0.7, false], [0.1, 0, true], [0.1, 0.1, true], [0.1, 0.2, true], [0.2, 0, true],
        [0.1, 0.3, true], [0.2, 0.9, false], [0.4, 0, false], [0.1, 1, true], [0.4, 0.7, true],
        [0.4, 0.4, false], [0.5, 1.1, true], [0.2, 1, true], [0.1, 0.4, true], [0.5, 0.2, false],
        [0.5, 1.2, true], [0.3, 0.6, false], [0.1, 0.6, true], [0.5, 0.1, true], [0.5, 0.9, true],
        [0.3, 1.2, true], [0.5, 1, false], [0.3, 0, false], [0.3, 1.1, true], [0.4, 0.1, false],
        [0.5, 0.4, true], [0.1, 1.2, false], [0.2, 1.2, true], [0.3, 0.8, false], [0.4, 0.9, false],
        [0.5, 0.4, false], [0.3, 1, true], [0.2, 1.1, false], [0.2, 0.3, true], [0.5, 1.1, false],
        [0.3, 1, false], [0.2, 0.6, true], [0.5, 0.5, true], [0.4, 0.5, false], [0.3, 0.4, false],
        [0.2, 0.6, false], [0.1, 1, false], [0.3, 0.1, true], [0.5, 0.7, true], [0.3, 0.6, true],
        [0.2, 0.4, true], [0.5, 0.8, false], [0.4, 0.3, false], [0.4, 0.4, true], [0.4, 0.6, false],
        [0.4, 0.8, false],
      ],
      render([u, c, swap]) {
        const r1 = (x) => Number(x.toFixed(1));
        const top = r1(3 * u + c);
        const bl0 = r1(2 * u + c), br0 = r1(1 * u + c), bm = r1(6 * u + c);
        const lm0 = r1(4 * u + c), rm0 = r1(5 * u + c);
        const bl = swap ? br0 : bl0;
        const br = swap ? bl0 : br0;
        const lm = swap ? rm0 : lm0;
        const rm = swap ? lm0 : rm0;
        const total = r1(9 * u + 3 * c);
        const list = [top, bl, bm, br].sort((x, y) => x - y).map((x) => x.toFixed(1));
        return {
          promptHtml: `<p class="q-text">Write the numbers ${list[0]}, ${list[1]}, ${list[2]} and ${list[3]} in the empty circles (A, B, C, D) on the sides of the triangle below. The sum of the numbers on <b>EACH</b> side of the triangle MUST total <b>${total.toFixed(1)}</b>.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 176" width="212" height="170" aria-label="Magic triangle puzzle">
            <line x1="110" y1="28" x2="42" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="110" y1="28" x2="178" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="42" y1="146" x2="178" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <circle cx="110" cy="28" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="110" y="33" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">A</text>
            <circle cx="76" cy="87" r="20" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <text x="76" y="92" text-anchor="middle" font-size="14" font-weight="700">${lm.toFixed(1)}</text>
            <circle cx="144" cy="87" r="20" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <text x="144" y="92" text-anchor="middle" font-size="14" font-weight="700">${rm.toFixed(1)}</text>
            <circle cx="42" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="42" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">B</text>
            <circle cx="110" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="110" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">C</text>
            <circle cx="178" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="178" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">D</text>
          </svg>`,
          answer: { a: top, b: bl, c: bm, d: br },
          solutionHtml: `<b>Answer: A = ${top.toFixed(1)}, B = ${bl.toFixed(1)}, C = ${bm.toFixed(1)}, D = ${br.toFixed(1)}</b> — Check sides: Left (${top.toFixed(1)}+${lm.toFixed(1)}+${bl.toFixed(1)} = ${total.toFixed(1)}), Right (${top.toFixed(1)}+${rm.toFixed(1)}+${br.toFixed(1)} = ${total.toFixed(1)}), Bottom (${bl.toFixed(1)}+${bm.toFixed(1)}+${br.toFixed(1)} = ${total.toFixed(1)}).`,
        };
      },
    },
    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95, 97],
      variants: [
        [100, 10], [200, 10], [300, 10], [400, 10], [500, 10], [150, 10], [250, 10], [100, 20],
        [200, 20], [150, 20], [250, 20], [300, 20], [80, 10], [120, 10], [160, 25], [200, 25],
        [280, 10], [140, 15], [740, 5], [280, 15], [730, 20], [440, 40], [240, 15], [660, 20],
        [230, 30], [420, 40], [720, 50], [80, 20], [320, 40], [790, 30], [640, 25], [50, 20], [330, 30],
        [310, 50], [660, 30], [800, 10], [300, 15], [610, 30], [300, 50], [580, 20], [710, 20],
        [350, 10], [400, 25], [520, 50], [480, 40], [80, 30], [420, 15], [580, 15], [600, 30],
        [390, 50], [110, 20], [730, 10], [670, 20], [620, 20], [340, 30], [620, 50], [350, 30],
        [590, 30], [430, 50], [540, 20], [630, 10],
      ],
      render([price, pct]) {
        const after1 = price - (price * pct) / 100;
        const after2 = Number((after1 - (after1 * pct) / 100).toFixed(2));
        return {
          promptHtml: `<div style="border:2px double #111;padding:8px 16px;text-align:center;max-width:340px;margin:0 auto 10px;">
            <div style="font-weight:700;font-size:15px;border-bottom:1px solid #111;padding-bottom:4px;margin-bottom:5px;">Smart Stores</div>
            <div style="font-weight:700;font-size:14.5px;">DOUBLE &ldquo;${pct}&rdquo; SALE!</div>
            <div style="font-size:14px;"><b>${pct}% off the marked price and<br>another ${pct}% off the reduced price!</b></div>
          </div>
          <p class="q-text">Smart Stores offer the discount as shown above. Before the discount, the cost of a book is $${price}. How much does the book cost after the discount?</p>`,
          diagramHtml: '',
          answer: after2,
          solutionHtml: `<b>Answer: $${after2.toFixed(2)}</b> — 1st discount: ${pct}% of $${price} = $${((price * pct) / 100).toFixed(2)} &rarr; reduced price $${after1.toFixed(2)}. 2nd discount: ${pct}% of $${after1.toFixed(2)} = $${((after1 * pct) / 100).toFixed(2)} &rarr; final cost = <b>$${after2.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'h', label: 'Hours', unit: 'hours' }, { key: 'm', label: 'Minutes', unit: 'minutes' }],
      syllabusObj: [175, 177],
      variants: [
        [3, 30, 6, 20], [2, 45, 5, 15], [1, 40, 4, 10], [4, 50, 7, 25], [3, 35, 7, 15], [2, 20, 6, 5],
        [1, 55, 5, 20], [4, 25, 8, 10], [3, 45, 6, 30], [2, 50, 7, 15], [1, 30, 5, 10], [4, 40, 8, 5],
        [3, 55, 7, 25], [2, 35, 5, 10], [5, 45, 9, 20], [1, 25, 4, 5], [1, 35, 5, 20], [2, 55, 7, 30],
        [3, 40, 8, 15], [6, 35, 9, 10], [3, 55, 8, 5], [5, 45, 7, 15], [2, 55, 7, 10], [3, 50, 8, 10],
        [2, 30, 6, 25], [1, 50, 6, 5], [3, 35, 7, 5], [6, 55, 11, 25], [3, 45, 8, 5], [2, 40, 5, 25],
        [2, 50, 4, 15], [5, 35, 10, 15], [1, 55, 5, 10], [7, 40, 9, 30], [6, 30, 10, 25],
        [2, 20, 6, 10], [5, 20, 10, 10], [6, 55, 9, 10], [1, 50, 3, 15], [1, 30, 5, 5], [4, 55, 7, 30],
        [1, 55, 4, 30], [3, 50, 8, 20], [1, 50, 3, 20], [5, 40, 10, 30], [2, 45, 6, 35], [3, 45, 5, 25],
        [7, 30, 9, 10], [6, 50, 9, 5], [7, 40, 9, 35], [3, 55, 6, 20], [5, 55, 9, 25], [4, 35, 6, 10],
        [4, 50, 8, 30], [4, 50, 6, 30], [7, 40, 10, 20], [5, 55, 7, 20], [5, 35, 8, 10],
        [7, 40, 11, 35], [3, 40, 7, 5], [1, 50, 3, 35],
      ],
      render([sh, sm, eh, em]) {
        const diff = (eh * 60 + em) - (sh * 60 + sm);
        const h = Math.floor(diff / 60), m = diff % 60;
        return {
          promptHtml: `<p class="q-text">Dave left home at ${sh}:${String(sm).padStart(2, '0')} p.m. and returned at ${eh}:${String(em).padStart(2, '0')} p.m. How much time, in hours and minutes, was he away from home?</p>`,
          diagramHtml: '',
          answer: { h, m },
          solutionHtml: `<b>Answer: ${h} hours ${m} minutes</b> — From ${sh}:${String(sm).padStart(2, '0')} to ${eh}:${String(em).padStart(2, '0')} is ${diff} minutes = <b>${h} hours ${m} minutes</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'ml',
      syllabusObj: [162, 31],
      variants: [
        [250, 2, 5, 5], [300, 3, 5, 5], [200, 2, 6, 5], [250, 3, 4, 5], [350, 2, 7, 5], [400, 3, 6, 5],
        [240, 2, 5, 10], [300, 2, 7, 10], [500, 3, 5, 10], [250, 4, 3, 5], [320, 2, 6, 10],
        [180, 3, 4, 5], [360, 3, 6, 10], [225, 3, 5, 5], [450, 2, 8, 10], [280, 4, 5, 5],
        [350, 4, 5, 15], [320, 3, 9, 5], [240, 4, 4, 5], [240, 2, 5, 15], [450, 3, 8, 5],
        [300, 3, 6, 10], [240, 2, 3, 5], [450, 3, 7, 5], [360, 3, 6, 15], [320, 3, 4, 15],
        [280, 2, 6, 5], [300, 3, 8, 5], [200, 4, 4, 5], [200, 2, 8, 10], [350, 3, 9, 5],
        [320, 4, 5, 10], [500, 3, 8, 10], [450, 4, 5, 10], [360, 2, 3, 10], [200, 2, 5, 5],
        [300, 4, 6, 5], [280, 2, 4, 15], [280, 3, 3, 10], [450, 2, 6, 5], [250, 2, 7, 10],
        [600, 3, 9, 10], [250, 4, 9, 5], [280, 2, 3, 15], [240, 2, 6, 10], [250, 3, 8, 5],
        [600, 3, 7, 10], [450, 3, 7, 15], [300, 4, 5, 10], [600, 4, 8, 15], [250, 3, 5, 5],
        [600, 2, 4, 10], [300, 4, 6, 10], [500, 4, 9, 10], [240, 3, 4, 10], [240, 3, 6, 10],
        [320, 2, 9, 10], [250, 3, 3, 15], [300, 3, 6, 5], [400, 2, 7, 15], [350, 2, 7, 10],
      ],
      render([bottle, dosesPerDay, days, mlPerDose]) {
        const used = dosesPerDay * days * mlPerDose;
        const rem = bottle - used;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a bottle containing ${bottle} millilitres (ml) of cough syrup.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 120" width="210" height="114" aria-label="Cough syrup bottle and dose cup">
            <rect x="46" y="8" width="28" height="18" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="53" y1="8" x2="53" y2="26" stroke="#111" stroke-width="0.9"/>
            <line x1="60" y1="8" x2="60" y2="26" stroke="#111" stroke-width="0.9"/>
            <line x1="67" y1="8" x2="67" y2="26" stroke="#111" stroke-width="0.9"/>
            <rect x="26" y="26" width="68" height="86" rx="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="60" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Cough</text>
            <text x="60" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">syrup</text>
            <text x="60" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bottle} ml</text>
            <polygon points="134,72 168,72 164,96 138,96" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="151" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${mlPerDose} ml</text>
            <text x="151" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">1 dose</text>
          </svg><p class="q-text" style="margin-top:4px;">Don took ${dosesPerDay} doses per day for ${days} days. If each dose is ${mlPerDose} ml, how many millilitres of the cough syrup remained?</p>`,
          answer: rem,
          solutionHtml: `<b>Answer: ${rem} ml</b> — Total taken = ${dosesPerDay} &times; ${days} &times; ${mlPerDose} ml = ${used} ml. Remaining = ${bottle} &minus; ${used} = <b>${rem} ml</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'g',
      syllabusObj: [167, 43],
      variants: [
        [4, 7, 8], [3, 8, 6], [2, 7, 9], [5, 9, 7], [4, 9, 5], [3, 6, 12], [2, 8, 6], [5, 8, 10],
        [4, 10, 7], [3, 9, 8], [6, 10, 9], [2, 6, 11], [4, 8, 12], [5, 11, 6], [3, 7, 15], [6, 11, 8],
        [3, 5, 20], [6, 9, 14], [5, 7, 11], [3, 9, 17], [4, 6, 10], [5, 8, 12], [3, 5, 15], [4, 8, 11],
        [6, 8, 11], [1, 8, 5], [1, 10, 16], [5, 11, 11], [3, 8, 10], [3, 10, 13], [4, 7, 13],
        [3, 9, 14], [5, 11, 4], [5, 10, 19], [5, 9, 10], [3, 10, 7], [1, 11, 14], [5, 10, 10],
        [2, 11, 7], [2, 10, 13], [6, 10, 19], [1, 11, 5], [4, 10, 12], [5, 9, 6], [3, 6, 15], [4, 9, 9],
        [6, 11, 17], [6, 11, 6], [3, 5, 5], [5, 7, 18], [1, 9, 11], [5, 10, 8], [5, 10, 12], [3, 5, 4],
        [4, 11, 19], [5, 9, 11], [5, 10, 7], [6, 10, 5], [4, 11, 11], [1, 9, 12], [2, 5, 16],
      ],
      render([leftB, rightB, w]) {
        const diff = rightB - leftB;
        const ans = diff * w;
        const drawBeans = (n, x0) => Array.from({ length: n }, (_, i) =>
          `<ellipse cx="${x0 + i * 11}" cy="58" rx="3.5" ry="6" fill="#fff" stroke="#111" stroke-width="1.2"/>`
        ).join('');
        return {
          promptHtml: '<p class="q-text">The diagram below shows a balanced scale with some jelly beans and a packet of nuts.</p>',
          diagramHtml: `<svg viewBox="0 0 320 106" width="308" height="102" aria-label="Balanced scale with nuts and jelly beans">
            <rect x="24" y="42" width="24" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="36" y="57" text-anchor="middle" font-size="8.5" font-weight="700">Nuts</text>
            ${drawBeans(leftB, 58)}
            <line x1="18" y1="68" x2="128" y2="68" stroke="#111" stroke-width="1.8"/>
            <line x1="18" y1="52" x2="18" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="128" y1="52" x2="128" y2="68" stroke="#111" stroke-width="1.3"/>
            ${drawBeans(rightB, 184)}
            <line x1="174" y1="68" x2="${Math.max(284, 184 + rightB * 11)}" y2="68" stroke="#111" stroke-width="1.8"/>
            <line x1="174" y1="52" x2="174" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="${Math.max(284, 184 + rightB * 11)}" y1="52" x2="${Math.max(284, 184 + rightB * 11)}" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="73" y1="68" x2="73" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="230" y1="68" x2="230" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="73" y1="82" x2="230" y2="82" stroke="#111" stroke-width="1.8"/>
            <polygon points="152,82 140,102 164,102" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg><p class="q-text" style="margin-top:4px;">Each jelly bean weighs ${w} grams. What is the mass of the packet of nuts?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Remove ${leftB} jelly beans from both sides: 1 packet of nuts balances ${rightB} &minus; ${leftB} = ${diff} jelly beans. Mass = ${diff} &times; ${w} g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Side of small square', unit: 'cm' },
        { key: 'b', label: '(b) Width W', unit: 'cm' },
        { key: 'c', label: '(c) Area of ABCD', unit: 'cm²' },
      ],
      syllabusObj: [150, 154],
      variants: [
        [6, 2, 3], [12, 2, 3], [18, 2, 3], [24, 2, 3], [12, 3, 4], [24, 3, 4], [10, 2, 5], [20, 2, 5],
        [15, 3, 5], [30, 3, 5], [12, 2, 4], [16, 2, 4], [20, 4, 5], [18, 3, 6], [24, 4, 6], [30, 2, 3],
        [66, 3, 6], [70, 2, 5], [90, 2, 3], [84, 2, 3], [12, 3, 6], [4, 2, 4], [50, 2, 5], [30, 2, 5],
        [80, 4, 5], [36, 3, 4], [60, 2, 6], [88, 2, 4], [60, 3, 4], [76, 2, 4], [48, 3, 4], [54, 2, 3],
        [56, 2, 4], [90, 3, 5], [80, 2, 5], [12, 4, 6], [20, 2, 4], [40, 2, 4], [24, 2, 6], [48, 2, 3],
        [40, 2, 5], [48, 2, 4], [60, 3, 6], [42, 3, 6], [84, 3, 4], [60, 4, 5], [60, 2, 3], [12, 2, 6],
        [8, 2, 4], [6, 3, 6], [66, 2, 6], [36, 3, 6], [40, 4, 5], [72, 2, 3], [32, 2, 4], [60, 2, 5],
        [68, 2, 4], [78, 2, 6], [44, 2, 4], [64, 2, 4], [75, 3, 5],
      ],
      render([ab, nBig, nSmall]) {
        const bigS = ab / nBig;
        const smallS = ab / nSmall;
        const W = bigS + smallS;
        const area = ab * W;
        const pxW = 180;
        const pxBig = pxW / nBig, pxSmall = pxW / nSmall;
        const pxH = pxBig + pxSmall;
        let bigLines = '', smallLines = '';
        for (let i = 1; i < nBig; i++) bigLines += `<line x1="${52 + i * pxBig}" y1="30" x2="${52 + i * pxBig}" y2="${30 + pxBig}" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 1; i < nSmall; i++) smallLines += `<line x1="${52 + i * pxSmall}" y1="${30 + pxBig}" x2="${52 + i * pxSmall}" y2="${30 + pxH}" stroke="#111" stroke-width="1.3"/>`;
        const wNum = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' };
        return {
          promptHtml: `<p class="q-text">Rectangle ABCD below is made with ${wNum[nBig]} large identical squares and ${wNum[nSmall]} small identical squares as shown in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 264 ${Math.round(pxH + 62)}" width="256" height="${Math.round(pxH + 58)}" aria-label="Rectangle ABCD of squares">
            <text x="${52 + pxW / 2}" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${ab} cm</text>
            <rect x="52" y="30" width="${pxW}" height="${pxH}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="52" y1="${30 + pxBig}" x2="${52 + pxW}" y2="${30 + pxBig}" stroke="#111" stroke-width="1.4"/>
            ${bigLines}${smallLines}
            <text x="44" y="34" text-anchor="end" font-size="13.5" font-weight="700">A</text>
            <text x="${58 + pxW}" y="34" font-size="13.5" font-weight="700">B</text>
            <text x="${58 + pxW}" y="${36 + pxH}" font-size="13.5" font-weight="700">C</text>
            <text x="44" y="${36 + pxH}" text-anchor="end" font-size="13.5" font-weight="700">D</text>
            <text x="26" y="${34 + pxH / 2}" text-anchor="middle" font-size="14" font-weight="700">W</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">(a) Calculate the length of EACH of the sides of the small squares.</p>
          <p class="q-text">(b) What is the width, <b>W</b>, of the rectangle ABCD?</p>
          <p class="q-text">(c) Calculate the area of the rectangle ABCD.</p>`,
          answer: { a: smallS, b: W, c: area },
          solutionHtml: `<b>Answer: (a) ${smallS} cm, (b) ${W} cm, (c) ${area} cm&sup2;</b> — Large square side = ${ab} &divide; ${nBig} = ${bigS} cm. Small square side = ${ab} &divide; ${nSmall} = <b>${smallS} cm</b>. Width W = ${bigS} + ${smallS} = <b>${W} cm</b>. Area = ${ab} &times; ${W} = <b>${area} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Type of angle' }, { key: 'b', label: '(b) Size of angle A', unit: '°' }],
      syllabusObj: [128, 127],
      variants: [
        [160], [150], [140], [130], [120], [110], [100], [170], [190], [200], [210], [220], [230],
        [180], [80], [70], [30], [35], [40], [45], [50], [55], [60], [65], [75], [85], [95], [105],
        [115], [125], [135], [145], [155], [165], [175], [185], [195], [205], [215], [225], [235],
        [240], [245], [64], [68], [72], [76], [84], [96], [104], [108], [112], [116], [124], [128],
        [132], [136], [144], [148], [152], [156],
      ],
      render([topDeg]) {
        const degA = 360 - 90 - topDeg;
        const type = degA < 90 ? 'acute' : degA === 90 ? 'right angle' : degA < 180 ? 'obtuse' : 'reflex';
        const accepted = type === 'right angle' ? ['right angle', 'right'] : [type, `${type} angle`];
        const cx = 82, cy = 82, r = 64;
        // Left ray at 180 deg (9 o'clock), Bottom ray at 90 deg (6 o'clock) -> 90 deg right angle at bottom-left
        // Third ray at clockwise topDeg from left ray (180 deg) => math angle = 180 + topDeg
        const rad3 = ((180 + topDeg) * Math.PI) / 180;
        const x3 = cx + r * Math.cos(rad3), y3 = cy + r * Math.sin(rad3);
        const midTop = ((180 + topDeg / 2) * Math.PI) / 180;
        const midA = ((90 - degA / 2) * Math.PI) / 180;
        return {
          promptHtml: '<p class="q-text">The angle A is marked in the diagram below.</p>',
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <svg viewBox="0 0 164 164" width="154" height="154" aria-label="Angles around a point">
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <line x1="${cx}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + r}" stroke="#111" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy}" x2="${x3.toFixed(1)}" y2="${y3.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
              <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="${(cx + 26 * Math.cos(midTop)).toFixed(1)}" y="${(cy + 26 * Math.sin(midTop) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topDeg}&deg;</text>
              <text x="${(cx + 24 * Math.cos(midA)).toFixed(1)}" y="${(cy + 24 * Math.sin(midA) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A&deg;</text>
            </svg>
            <div style="border:1.3px solid #111;padding:5px 14px;font-size:14.5px;font-weight:700;">acute, right angle, obtuse, reflex</div>
          </div>
          <p class="q-text" style="margin-top:6px;">(a) Choose the term from the box that best describes angle A.</p>
          <p class="q-text">(b) Calculate the size of angle A.</p>`,
          answer: { a: accepted, b: degA },
          solutionHtml: `<b>Answer: (a) ${type}, (b) ${degA}&deg;</b> — Angles around a point sum to 360&deg;. A = 360&deg; &minus; (90&deg; + ${topDeg}&deg;) = <b>${degA}&deg;</b>, which is ${type === 'acute' || type === 'obtuse' ? 'an' : 'a'} <b>${type}</b>.`,
        };
      },
    },
    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Sketch check (self-check)' },
        { key: 'b', label: '(b) Size of turn', unit: '°' },
      ],
      syllabusObj: [126, 130],
      variants: [
        [45, 135], [30, 120], [45, 180], [60, 150], [30, 90], [45, 90], [60, 120], [30, 150], [40, 130],
        [50, 140], [25, 115], [35, 125], [45, 150], [60, 180], [30, 135], [50, 170], [15, 110],
        [25, 145], [40, 160], [45, 125], [50, 160], [50, 80], [35, 90], [20, 95], [80, 120], [30, 105],
        [55, 115], [25, 90], [70, 180], [85, 140], [75, 180], [65, 135], [80, 140], [50, 145],
        [20, 140], [55, 175], [45, 85], [30, 180], [45, 140], [15, 75], [60, 145], [50, 90], [30, 175],
        [20, 110], [60, 170], [55, 155], [30, 100], [30, 145], [35, 95], [40, 80], [15, 125], [65, 160],
        [20, 120], [55, 85], [50, 175], [25, 180], [60, 125], [20, 80], [40, 105], [35, 120], [25, 135],
      ],
      render([startDeg, endDeg]) {
        const turn = endDeg - startDeg;
        const stickSvg = (deg, showB) => {
          const ox = 110, oy = 84, L = 66;
          const rad = ((180 + deg) * Math.PI) / 180;
          const bx = ox + L * Math.cos(rad), by = oy + L * Math.sin(rad);
          return `<svg viewBox="0 0 210 104" width="202" height="100" aria-label="Palette sticks angle ${deg} degrees">
            <rect x="${ox - L}" y="${oy - 5}" width="${L + 5}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="${ox - 34}" y="${oy + 4}" text-anchor="middle" font-size="11.5" font-weight="700">A</text>
            ${showB ? `<line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#111" stroke-width="8" stroke-linecap="round"/>
              <line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f8fafc" stroke-width="5.5" stroke-linecap="round"/>
              <text x="${(ox + (L * 0.56) * Math.cos(rad) + 10).toFixed(1)}" y="${(oy + (L * 0.56) * Math.sin(rad)).toFixed(1)}" font-size="12" font-weight="700">B</text>
              <text x="${ox - 28}" y="${oy - 14}" text-anchor="middle" font-size="13" font-weight="700">${deg}&deg;</text>` : ''}
            <circle cx="${ox}" cy="${oy}" r="4" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${ox + 12}" y="${oy + 5}" font-size="13.5" font-weight="700">O</text>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Jagdeo used two palette sticks, A and B, to form the angle shown below.</p>
            <div style="text-align:center;">${stickSvg(startDeg, true)}</div>
            <p class="q-text">He turns stick B about O so that a new angle is formed.</p>
            <p class="q-text">(a) Complete the diagram below by drawing the new position of stick B when the size of the angle reaches ${endDeg}&deg; (verify your sketch in the solution).</p>
            <div style="text-align:center;">${stickSvg(endDeg, false)}</div>
            <p class="q-text">(b) What is the size of the turn, in degrees, made by stick B?</p>`,
          diagramHtml: '',
          answer: { a: null, b: turn },
          solutionHtml: `<b>Answer: (a) Stick B drawn at ${endDeg}&deg; from Stick A (see diagram), (b) ${turn}&deg;</b> — Size of turn = ${endDeg}&deg; &minus; ${startDeg}&deg; = <b>${turn}&deg;</b>.<div style="margin-top:6px;">${stickSvg(endDeg, true)}</div>`,
        };
      },
    },
    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'm1', label: '(a) Movement 1' },
        { key: 'm2', label: '(a) Movement 2' },
        { key: 'b', label: '(b) Shape name' },
      ],
      syllabusObj: [112, 106],
      variants: [
        ['kite', 'turn', 'slide', 'quadrilateral'], ['kite2', 'turn', 'slide', 'quadrilateral'],
        ['trap', 'turn', 'slide', 'quadrilateral'], ['trap2', 'flip', 'slide', 'quadrilateral'],
        ['dart', 'turn', 'slide', 'quadrilateral'], ['dart2', 'flip', 'slide', 'quadrilateral'],
        ['rect', 'turn', 'slide', 'rectangle'], ['rect2', 'turn', 'slide', 'rectangle'],
        ['para', 'flip', 'slide', 'parallelogram'], ['para2', 'turn', 'slide', 'parallelogram'],
        ['kite3', 'flip', 'slide', 'quadrilateral'], ['trap3', 'turn', 'slide', 'quadrilateral'],
        ['rect3', 'turn', 'slide', 'rectangle'], ['para3', 'flip', 'slide', 'parallelogram'],
        ['dart3', 'turn', 'slide', 'quadrilateral'], ['quad', 'turn', 'slide', 'quadrilateral'],
        ['v16', 'turn', 'slide', 'rectangle', [[1, 1], [3, 1], [3, 4], [1, 4]], [[8, 5], [8, 7], [5, 7], [5, 5]]],
        ['v17', 'turn', 'slide', 'rectangle', [[1, 1], [3, 1], [3, 4], [1, 4]], [[5, 7], [5, 5], [8, 5], [8, 7]]],
        ['v18', 'turn', 'slide', 'rectangle', [[1, 1], [2, 1], [2, 4], [1, 4]], [[8, 5], [8, 6], [5, 6], [5, 5]]],
        ['v19', 'turn', 'slide', 'rectangle', [[1, 1], [2, 1], [2, 4], [1, 4]], [[5, 6], [5, 5], [8, 5], [8, 6]]],
        ['v20', 'turn', 'slide', 'rectangle', [[1, 1], [2, 1], [2, 5], [1, 5]], [[9, 5], [9, 6], [5, 6], [5, 5]]],
        ['v21', 'turn', 'slide', 'rectangle', [[1, 1], [2, 1], [2, 5], [1, 5]], [[5, 6], [5, 5], [9, 5], [9, 6]]],
        ['v22', 'turn', 'slide', 'rectangle', [[1, 1], [3, 1], [3, 5], [1, 5]], [[9, 5], [9, 7], [5, 7], [5, 5]]],
        ['v23', 'turn', 'slide', 'rectangle', [[1, 1], [3, 1], [3, 5], [1, 5]], [[5, 7], [5, 5], [9, 5], [9, 7]]],
        ['v24', 'turn', 'slide', 'rectangle', [[1, 1], [4, 1], [4, 2], [1, 2]], [[6, 5], [6, 8], [5, 8], [5, 5]]],
        ['v25', 'turn', 'slide', 'rectangle', [[1, 1], [4, 1], [4, 2], [1, 2]], [[5, 8], [5, 5], [6, 5], [6, 8]]],
        ['v26', 'turn', 'slide', 'rectangle', [[1, 1], [5, 1], [5, 2], [1, 2]], [[6, 5], [6, 9], [5, 9], [5, 5]]],
        ['v27', 'turn', 'slide', 'rectangle', [[1, 1], [5, 1], [5, 2], [1, 2]], [[6, 8], [6, 4], [7, 4], [7, 8]]],
        ['v28', 'turn', 'slide', 'rectangle', [[1, 1], [5, 1], [5, 3], [1, 3]], [[7, 5], [7, 9], [5, 9], [5, 5]]],
        ['v29', 'turn', 'slide', 'rectangle', [[1, 1], [5, 1], [5, 3], [1, 3]], [[6, 8], [6, 4], [8, 4], [8, 8]]],
        ['v30', 'turn', 'slide', 'rectangle', [[1, 1], [4, 1], [4, 3], [1, 3]], [[7, 5], [7, 8], [5, 8], [5, 5]]],
        ['v31', 'turn', 'slide', 'rectangle', [[1, 1], [4, 1], [4, 3], [1, 3]], [[5, 8], [5, 5], [7, 5], [7, 8]]],
        ['v32', 'flip', 'slide', 'parallelogram', [[2, 1], [4, 1], [3, 3], [1, 3]], [[7, 5], [5, 5], [6, 7], [8, 7]]],
        ['v33', 'turn', 'slide', 'parallelogram', [[2, 1], [4, 1], [3, 3], [1, 3]], [[7, 6], [7, 8], [5, 7], [5, 5]]],
        ['v34', 'turn', 'slide', 'parallelogram', [[2, 1], [4, 1], [3, 3], [1, 3]], [[5, 7], [5, 5], [7, 6], [7, 8]]],
        ['v35', 'flip', 'slide', 'parallelogram', [[2, 1], [5, 1], [4, 3], [1, 3]], [[8, 5], [5, 5], [6, 7], [9, 7]]],
        ['v36', 'turn', 'slide', 'parallelogram', [[2, 1], [5, 1], [4, 3], [1, 3]], [[7, 6], [7, 9], [5, 8], [5, 5]]],
        ['v37', 'turn', 'slide', 'parallelogram', [[2, 1], [5, 1], [4, 3], [1, 3]], [[5, 8], [5, 5], [7, 6], [7, 9]]],
        ['v38', 'flip', 'slide', 'parallelogram', [[1, 1], [3, 1], [4, 3], [2, 3]], [[8, 5], [6, 5], [5, 7], [7, 7]]],
        ['v39', 'turn', 'slide', 'parallelogram', [[1, 1], [3, 1], [4, 3], [2, 3]], [[7, 5], [7, 7], [5, 8], [5, 6]]],
        ['v40', 'turn', 'slide', 'parallelogram', [[1, 1], [3, 1], [4, 3], [2, 3]], [[5, 8], [5, 6], [7, 5], [7, 7]]],
        ['v41', 'flip', 'slide', 'parallelogram', [[1, 1], [4, 1], [5, 3], [2, 3]], [[9, 5], [6, 5], [5, 7], [8, 7]]],
        ['v42', 'turn', 'slide', 'parallelogram', [[1, 1], [4, 1], [5, 3], [2, 3]], [[7, 5], [7, 8], [5, 9], [5, 6]]],
        ['v43', 'turn', 'slide', 'parallelogram', [[1, 1], [4, 1], [5, 3], [2, 3]], [[6, 8], [6, 5], [8, 4], [8, 7]]],
        ['v44', 'flip', 'slide', 'parallelogram', [[2, 1], [4, 1], [3, 4], [1, 4]], [[7, 5], [5, 5], [6, 8], [8, 8]]],
        ['v45', 'turn', 'slide', 'parallelogram', [[2, 1], [4, 1], [3, 4], [1, 4]], [[8, 6], [8, 8], [5, 7], [5, 5]]],
        ['v46', 'flip', 'slide', 'parallelogram', [[1, 1], [3, 1], [4, 4], [2, 4]], [[8, 5], [6, 5], [5, 8], [7, 8]]],
        ['v47', 'turn', 'slide', 'parallelogram', [[1, 1], [3, 1], [4, 4], [2, 4]], [[5, 8], [5, 6], [8, 5], [8, 7]]],
        ['v48', 'flip', 'slide', 'parallelogram', [[3, 1], [5, 1], [3, 3], [1, 3]], [[7, 5], [5, 5], [7, 7], [9, 7]]],
        ['v49', 'turn', 'slide', 'parallelogram', [[3, 1], [5, 1], [3, 3], [1, 3]], [[7, 7], [7, 9], [5, 7], [5, 5]]],
        ['v50', 'flip', 'slide', 'parallelogram', [[1, 2], [3, 1], [3, 3], [1, 4]], [[5, 7], [7, 8], [7, 6], [5, 5]]],
        ['v51', 'turn', 'slide', 'parallelogram', [[1, 2], [3, 1], [3, 3], [1, 4]], [[7, 5], [8, 7], [6, 7], [5, 5]]],
        ['v52', 'flip', 'slide', 'quadrilateral', [[1, 1], [3, 1], [4, 3], [1, 3]], [[8, 5], [6, 5], [5, 7], [8, 7]]],
        ['v53', 'flip', 'slide', 'quadrilateral', [[1, 1], [3, 1], [4, 3], [1, 3]], [[5, 7], [7, 7], [8, 5], [5, 5]]],
        ['v54', 'turn', 'slide', 'quadrilateral', [[1, 1], [3, 1], [4, 3], [1, 3]], [[7, 5], [7, 7], [5, 8], [5, 5]]],
        ['v55', 'turn', 'slide', 'quadrilateral', [[1, 1], [3, 1], [4, 3], [1, 3]], [[5, 8], [5, 6], [7, 5], [7, 8]]],
        ['v56', 'flip', 'slide', 'quadrilateral', [[1, 1], [4, 1], [3, 3], [1, 3]], [[8, 5], [5, 5], [6, 7], [8, 7]]],
        ['v57', 'flip', 'slide', 'quadrilateral', [[1, 1], [4, 1], [3, 3], [1, 3]], [[5, 7], [8, 7], [7, 5], [5, 5]]],
        ['v58', 'turn', 'slide', 'quadrilateral', [[1, 1], [4, 1], [3, 3], [1, 3]], [[7, 5], [7, 8], [5, 7], [5, 5]]],
        ['v59', 'turn', 'slide', 'quadrilateral', [[1, 1], [4, 1], [3, 3], [1, 3]], [[5, 8], [5, 5], [7, 6], [7, 8]]],
        ['v60', 'flip', 'slide', 'quadrilateral', [[1, 1], [3, 1], [4, 4], [1, 4]], [[8, 5], [6, 5], [5, 8], [8, 8]]],
      ],
      render([kind, mv1, mv2, shapeAns, customP = null, customQ = null]) {
        const shapes = {
          kite:  { P: [[2,1],[3,2],[2,6],[1,2]], Q: [[9,6],[8,7],[4,6],[8,5]] },
          kite2: { P: [[2,1],[3,3],[2,6],[1,3]], Q: [[9,5],[7,6],[4,5],[7,4]] },
          trap:  { P: [[1,1],[3,1],[4,4],[1,4]], Q: [[8,5],[8,7],[5,8],[5,5]] },
          trap2: { P: [[1,1],[3,1],[4,3],[1,3]], Q: [[9,6],[7,6],[6,8],[9,8]] },
          dart:  { P: [[2,1],[4,4],[2,3],[1,4]], Q: [[9,6],[6,8],[7,6],[6,5]] },
          dart2: { P: [[2,1],[4,3],[2,2],[1,3]], Q: [[8,8],[6,6],[8,7],[9,6]] },
          rect:  { P: [[1,1],[3,1],[3,5],[1,5]], Q: [[5,6],[9,6],[9,8],[5,8]] },
          rect2: { P: [[1,1],[2,1],[2,5],[1,5]], Q: [[5,6],[9,6],[9,7],[5,7]] },
          para:  { P: [[2,1],[4,1],[3,4],[1,4]], Q: [[6,5],[8,5],[9,8],[7,8]] },
          para2: { P: [[1,2],[2,1],[2,4],[1,5]], Q: [[5,6],[8,6],[9,7],[6,7]] },
          kite3: { P: [[1,1],[3,2],[2,5],[1,3]], Q: [[9,5],[7,6],[8,9],[9,7]] },
          trap3: { P: [[1,1],[4,1],[3,3],[1,3]], Q: [[8,5],[8,8],[6,7],[6,5]] },
          rect3: { P: [[1,1],[4,1],[4,3],[1,3]], Q: [[7,5],[9,5],[9,8],[7,8]] },
          para3: { P: [[1,1],[3,1],[4,3],[2,3]], Q: [[9,6],[7,6],[6,8],[8,8]] },
          dart3: { P: [[2,1],[3,5],[2,4],[1,5]], Q: [[9,6],[5,7],[6,6],[5,5]] },
          quad:  { P: [[1,1],[3,1],[4,4],[2,5]], Q: [[9,5],[9,7],[6,8],[5,6]] },
        };
        const { P, Q } = customP ? { P: customP, Q: customQ } : shapes[kind];
        const cell = 22, ox = 12, oy = 12;
        let g = '';
        for (let i = 0; i <= 10; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + 10 * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + 10 * cell}" y2="${oy + i * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        }
        const poly = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const m1Acc = [mv1, mv2, mv1 === 'turn' ? 'rotation' : 'reflection', 'translation'];
        const m2Acc = [mv2, mv1, 'translation', mv1 === 'turn' ? 'rotation' : 'reflection'];
        return {
          promptHtml: '<p class="q-text">The diagram below shows the positions P and Q of a shaded figure.</p>',
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <svg viewBox="0 0 244 244" width="232" height="232" aria-label="Shaded figure moved from P to Q">
              <rect x="${ox}" y="${oy}" width="${10 * cell}" height="${10 * cell}" fill="#fff" stroke="#111" stroke-width="1.2"/>
              ${g}
              <polygon points="${poly(P)}" fill="#374151" stroke="#111" stroke-width="1.4"/>
              <polygon points="${poly(Q)}" fill="#374151" stroke="#111" stroke-width="1.4"/>
              <text x="${ox + P[0][0] * cell}" y="${oy + P[0][1] * cell - 4}" text-anchor="middle" font-size="13" font-weight="700">P</text>
              <text x="${ox + Q[0][0] * cell}" y="${oy + Q[0][1] * cell + 15}" text-anchor="middle" font-size="13" font-weight="700">Q</text>
            </svg>
            <div style="border:1.3px solid #111;padding:6px 16px;display:grid;grid-template-columns:1fr 1fr;gap:2px 24px;font-size:14px;font-weight:700;">
              <span>flip</span><span>rectangle</span>
              <span>slide</span><span>parallelogram</span>
              <span>turn</span><span>quadrilateral</span>
              <span>mirror</span><span></span>
            </div>
          </div>
          <p class="q-text" style="margin-top:6px;">Choose the correct terms from the box above to complete EACH statement below.</p>
          <p class="q-text">(a) Sue moves the figure from its position at P to the position Q using TWO movements. The two movements are ________ and ________.</p>
          <p class="q-text">(b) The figure has four sides as shown in the diagram. The figure is a ______________.</p>`,
          answer: { m1: m1Acc, m2: m2Acc, b: shapeAns },
          solutionHtml: `<b>Answer: (a) ${mv1} and ${mv2}, (b) ${shapeAns}</b> — The figure changes orientation by a <b>${mv1}</b> and shifts position by a <b>${mv2}</b>. Based on its 4 sides and properties, it is a <b>${shapeAns}</b>.`,
        };
      },
    },
    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [180, 182],
      variants: [
        [75, [0, 10, 5, 12, 15, 18, 0]], [80, [0, 12, 8, 10, 14, 16, 0]],
        [90, [0, 15, 6, 12, 18, 14, 0]], [70, [0, 8, 5, 11, 14, 17, 0]],
        [85, [0, 10, 7, 15, 12, 19, 0]], [100, [0, 14, 10, 16, 12, 18, 0]],
        [65, [0, 6, 8, 10, 12, 15, 0]], [95, [0, 12, 9, 15, 18, 20, 0]], [75, [0, 9, 6, 14, 11, 16, 0]],
        [80, [0, 11, 7, 13, 15, 17, 0]], [90, [0, 10, 12, 14, 16, 18, 0]],
        [60, [0, 5, 7, 9, 11, 13, 0]], [85, [0, 13, 5, 12, 16, 19, 0]], [70, [0, 8, 10, 6, 14, 15, 0]],
        [100, [0, 16, 8, 14, 19, 15, 0]], [80, [0, 7, 9, 12, 16, 14, 0]],
        [100, [4, 18, 9, 17, 14, 18, 12]], [70, [0, 12, 4, 6, 13, 9, 0]], [70, [0, 8, 5, 9, 14, 11, 0]],
        [65, [0, 6, 11, 11, 7, 12, 0]], [100, [0, 15, 9, 18, 10, 11, 11]],
        [115, [11, 18, 8, 13, 15, 15, 0]], [80, [0, 16, 18, 11, 7, 11, 0]],
        [80, [0, 17, 9, 13, 12, 20, 0]], [65, [0, 7, 5, 7, 7, 17, 10]],
        [110, [0, 13, 18, 7, 15, 20, 0]], [100, [7, 9, 15, 8, 19, 18, 0]],
        [70, [0, 6, 6, 12, 16, 12, 0]], [90, [0, 15, 8, 9, 17, 9, 10]],
        [90, [0, 18, 11, 13, 16, 11, 0]], [70, [0, 13, 13, 18, 13, 8, 0]],
        [85, [10, 17, 12, 9, 10, 15, 0]], [90, [0, 8, 6, 19, 8, 18, 11]],
        [95, [0, 15, 5, 10, 16, 12, 0]], [90, [0, 6, 16, 15, 7, 12, 0]],
        [95, [0, 18, 15, 10, 18, 16, 0]], [105, [8, 5, 15, 19, 8, 18, 14]],
        [90, [0, 15, 16, 10, 15, 13, 0]], [60, [0, 9, 9, 16, 9, 12, 0]], [85, [0, 8, 4, 17, 10, 19, 0]],
        [100, [0, 16, 10, 12, 11, 13, 7]], [110, [9, 14, 15, 19, 19, 13, 0]],
        [110, [0, 18, 16, 19, 18, 11, 0]], [70, [0, 14, 13, 13, 11, 12, 0]],
        [125, [0, 18, 18, 18, 9, 16, 9]], [90, [0, 10, 13, 8, 15, 11, 0]],
        [90, [5, 10, 9, 19, 11, 18, 0]], [70, [0, 11, 13, 14, 8, 17, 0]],
        [105, [0, 12, 10, 12, 15, 17, 11]], [95, [0, 14, 18, 8, 8, 14, 0]],
        [55, [0, 6, 9, 15, 7, 13, 0]], [80, [3, 8, 9, 8, 16, 20, 0]], [75, [0, 13, 12, 6, 14, 13, 10]],
        [60, [0, 7, 4, 8, 7, 15, 0]], [105, [0, 16, 12, 18, 7, 18, 0]],
        [100, [0, 11, 16, 8, 18, 10, 0]], [120, [6, 12, 4, 19, 15, 20, 11]],
        [85, [0, 7, 14, 8, 15, 14, 0]], [85, [0, 10, 18, 13, 7, 12, 0]], [70, [0, 8, 14, 9, 16, 15, 0]],
        [85, [0, 9, 4, 17, 16, 18, 5]],
      ],
      render([startAmt, vals]) {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
        const spent = vals.reduce((a, b) => a + b, 0);
        const left = startAmt - spent;
        const ox = 46, oy = 18, gw = 266, gh = 160;
        let grid = '';
        for (let v = 0; v <= 20; v++) {
          const y = oy + gh - (v / 20) * gh;
          const major = v % 5 === 0;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="${major ? '#6b7280' : '#d1d5db'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
          if (major) grid += `<text x="${ox - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
        }
        const slot = gw / 7, bw = 22;
        const bars = days.map((d, i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const h = (vals[i] / 20) * gh;
          const y = oy + gh - h;
          return `${vals[i] > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#9ca3af" stroke="#111" stroke-width="1.3"/>` : ''}
            <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${d}</text>`;
        }).join('');
        return {
          promptHtml: '<p class="q-text">The bar chart below represents the amount of money Carmen spends in a week.</p>',
          diagramHtml: `<svg viewBox="0 0 330 206" width="320" height="200" aria-label="Weekly spending bar chart">
            <rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${grid}${bars}
            <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Money in dollars</text>
          </svg><p class="q-text" style="margin-top:6px;">At the beginning of the week, Carmen had $${startAmt.toFixed(2)}. How much money did she have left at the end of the week?</p>`,
          answer: left,
          solutionHtml: `<b>Answer: $${left.toFixed(2)}</b> — Total spent = ${vals.filter((v) => v > 0).map((v) => `$${v}`).join(' + ')} = $${spent}. Money left = $${startAmt} &minus; $${spent} = <b>$${left.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', unit: 'years',
      syllabusObj: [188, 189],
      variants: [
        [3, 12, 8], [3, 14, 10], [3, 15, 11], [3, 10, 6], [4, 11, 16], [4, 13, 8], [4, 15, 10],
        [3, 16, 12], [4, 12, 17], [5, 14, 8], [3, 13, 9], [4, 14, 9], [5, 12, 18], [3, 11, 7],
        [4, 16, 11], [5, 15, 9], [4, 10, 15], [3, 16, 8], [5, 11, 5], [5, 17, 11], [4, 9, 14],
        [4, 13, 18], [3, 12, 20], [5, 10, 16], [5, 16, 10], [3, 18, 14], [3, 12, 16], [3, 17, 5],
        [5, 12, 6], [3, 11, 19], [5, 14, 20], [3, 18, 10], [3, 9, 17], [4, 14, 24], [5, 19, 13],
        [3, 10, 14], [5, 19, 7], [5, 9, 21], [3, 19, 11], [5, 18, 12], [4, 9, 19], [4, 15, 5],
        [3, 19, 7], [3, 15, 7], [5, 17, 23], [3, 14, 18], [4, 15, 20], [4, 10, 20], [3, 13, 5],
        [3, 19, 15], [4, 19, 24], [5, 11, 17], [4, 12, 22], [3, 12, 24], [3, 9, 5], [4, 9, 24],
        [5, 17, 5], [3, 14, 22], [3, 16, 24], [4, 16, 6], [5, 15, 21],
      ],
      render([n, mean1, sharon]) {
        const sum1 = n * mean1;
        const sum2 = sum1 + sharon;
        const mean2 = sum2 / (n + 1);
        const wNum = { 3: 'three', 4: 'four', 5: 'five' }[n];
        return {
          promptHtml: `<p class="q-text">The mean age of a group of ${wNum} friends is ${mean1}. Sharon, age ${sharon}, joins the group. What is the mean age of the group now?</p>`,
          diagramHtml: '',
          answer: mean2,
          solutionHtml: `<b>Answer: ${mean2} years</b> — Total age of ${wNum} friends = ${n} &times; ${mean1} = ${sum1}. With Sharon: ${sum1} + ${sharon} = ${sum2}. New mean = ${sum2} &divide; ${n + 1} = <b>${mean2}</b>.`,
        };
      },
    },
  ],
};
