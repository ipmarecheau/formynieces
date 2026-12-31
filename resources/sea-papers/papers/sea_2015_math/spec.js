/**
 * ============================================================================
 * T&T SEA 2015 Mathematics (04234011/T&T SEA 2015) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 *   - Section I  : Q1–Q20  (20 × 1 mark  = 20 marks)
 *   - Section II : Q21–Q40 (10 × 2m + 10 × 3m = 50 marks)
 *   - Section III: Q41–Q46 (6 × 5 marks  = 30 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2015,
  code: '04234011/T&T SEA 2015',
  title: 'T&T SEA 2015 Mathematics',
  durationMinutes: 75,
  startPageNum: 3,
  questions: [
    // ========================== SECTION I (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [7469, 2361], [8594, 3271], [6847, 2514], [9378, 4152],
        [7685, 3423], [5946, 1724], [8739, 5316], [6495, 2183],
        [9658, 6245], [7826, 4512], [8957, 3642], [5789, 2456],
        [9486, 5173], [6758, 3425], [8397, 4163], [7964, 2831],
        [8619,1209], [6558,4926], [4050,2280], [5164,3021], [7742,5677],
        [8985,4907], [6307,2293], [7031,5320], [3652,1713], [5831,2767],
        [6411,5110], [4625,3233], [5456,1677], [4374,1829], [6975,4322],
        [5822,3966], [8610,6805], [6301,3213], [9085,3379], [3851,1316],
        [5252,2274], [6825,3656], [7949,5541], [4347,2001], [8702,2140],
        [3600,1809], [7468,1577], [9428,5287], [4601,3236], [4562,2077],
        [4847,2598], [7784,1653], [8887,2865], [8021,3329], [4090,2134],
        [8362,4826], [8844,2222], [5075,2074], [7075,4307], [8657,4244],
        [7465,1114], [6664,3325], [4556,2864], [7619,2136], [3776,1477],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<table style="border-collapse:collapse;font-family:'Times New Roman',serif;font-size:17px;margin:4px 0 8px 36px;">
              <tr><td style="width:22px;"></td><td style="text-align:right;letter-spacing:4px;padding:2px 4px;">${a}</td></tr>
              <tr><td style="padding:2px 4px;">&minus;</td><td style="text-align:right;letter-spacing:4px;padding:2px 4px;border-bottom:1.6px solid #111;">${b}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['Two hundred and five thousand and seventy-three', 205073],
        ['Three hundred and eight thousand and forty-nine', 308049],
        ['Four hundred and twelve thousand and sixty-five', 412065],
        ['Five hundred and three thousand and eighty-seven', 503087],
        ['Six hundred and forty thousand and nineteen', 640019],
        ['Seven hundred and nine thousand and fifty-four', 709054],
        ['One hundred and eighty thousand and thirty-six', 180036],
        ['Eight hundred and six thousand and ninety-two', 806092],
        ['Nine hundred and fifteen thousand and twenty-eight', 915028],
        ['Two hundred and seventy thousand and forty-one', 270041],
        ['Three hundred and four thousand and sixty-eight', 304068],
        ['Four hundred and sixty thousand and eighty-three', 460083],
        ['Five hundred and twenty-one thousand and nine', 521009],
        ['Six hundred and seven thousand and thirty-two', 607032],
        ['Seven hundred and fifty thousand and sixteen', 750016],
        ['Eight hundred and nineteen thousand and forty-five', 819045],
        ["Eight hundred and four thousand and fifty-three",804053],
        ["One hundred and fifty thousand and thirty",150030],
        ["Nine hundred and nine thousand five hundred and seven",909507],
        ["One hundred and ten thousand and seventy-six",110076],
        ["Five hundred and thirty thousand and fifty-four",530054],
        ["Eight hundred and six thousand five hundred and sixty-five",806565],
        ["Seven hundred and ten thousand and fifty-one",710051],
        ["Two hundred and thirty thousand and ninety-five",230095],
        ["Nine hundred and four thousand three hundred and fifty-eight",904358],
        ["Nine hundred and eighteen thousand and seventeen",918017],
        ["Three hundred and sixty thousand and twenty-five",360025],
        ["Nine hundred and one thousand three hundred and forty-four",901344],
        ["Eight hundred and four thousand and forty-four",804044],
        ["Five hundred and thirty thousand and sixty-one",530061],
        ["Five hundred and four thousand four hundred and sixty-nine",504469],
        ["Three hundred and thirteen thousand and seventy-seven",313077],
        ["Nine hundred and eighty thousand and nineteen",980019],
        ["Seven hundred and three thousand one hundred and eighty-nine",703189],
        ["Two hundred and nineteen thousand and eleven",219011],
        ["Eight hundred and twenty thousand and sixty-nine",820069],
        ["Seven hundred and seven thousand eight hundred and thirty-two",707832],
        ["Five hundred and ten thousand and ninety-eight",510098],
        ["Seven hundred and sixty thousand and seventeen",760017],
        ["Three hundred and four thousand one hundred and seventy-eight",304178],
        ["Four hundred and fourteen thousand and thirty-six",414036],
        ["Nine hundred and thirty thousand and twenty-two",930022],
        ["Five hundred and six thousand five hundred and thirty-one",506531],
        ["Six hundred and six thousand and forty",606040],
        ["Six hundred and twenty thousand and sixty-five",620065],
        ["Nine hundred and seven thousand seven hundred and eight",907708],
        ["Five hundred and fifteen thousand and sixty-five",515065],
        ["One hundred and twenty thousand and thirty-four",120034],
        ["Two hundred and six thousand two hundred and thirty-four",206234],
        ["Two hundred and five thousand and sixty-seven",205067],
        ["Three hundred and forty thousand and thirty-six",340036],
        ["Two hundred and four thousand four hundred and one",204401],
        ["Five hundred and fourteen thousand and twenty-one",514021],
        ["Three hundred and forty thousand and sixty-six",340066],
        ["Eight hundred and five thousand eight hundred and sixty-five",805865],
        ["Seven hundred and one thousand and ninety-eight",701098],
        ["Eight hundred and fifty thousand and thirty-seven",850037],
        ["Two hundred and seven thousand six hundred and thirty-nine",207639],
        ["Five hundred and thirteen thousand and thirty-one",513031],
        ["Five hundred and seventy thousand and fourteen",570014],
        ["Five hundred and two thousand eight hundred and three",502803],
      ],
      render([words, num]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures:</p>
            <p class="q-text" style="margin-top:6px;">${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt(num)}</b> — Write each place value group carefully with zero placeholders: <b>${fmt(num)}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [[7,5,3,2,9,1], 2], [[4,8,6,1,5,3], 1], [[9,2,7,4,6,8], 2], [[6,4,1,8,3,5], 3],
        [[8,3,5,7,2,9], 0], [[5,9,2,6,4,1], 1], [[3,7,8,5,1,6], 2], [[2,6,4,9,8,7], 4],
        [[7,1,9,3,5,4], 0], [[4,5,7,2,6,8], 3], [[8,6,2,1,9,3], 1], [[5,3,8,4,7,2], 2],
        [[9,4,6,8,1,5], 4], [[6,8,3,5,2,7], 0], [[3,2,9,7,4,1], 3], [[7,9,4,6,8,2], 1],
        [[3,9,2,6,1,7],0], [[9,6,5,3,7,4],1], [[8,3,4,5,9,1],2],
        [[8,4,6,7,1,9],3], [[7,8,5,3,2,4],4], [[5,3,4,8,6,2],5],
        [[5,3,9,1,8,6],1], [[2,7,4,3,8,6],2], [[8,5,1,4,3,2],3],
        [[9,2,3,8,1,7],4], [[2,7,4,1,9,5],0], [[7,5,2,1,9,4],5],
        [[5,1,2,9,8,7],2], [[5,9,3,1,8,2],3], [[7,8,3,9,6,1],4],
        [[5,2,7,3,9,8],0], [[5,8,1,4,7,2],1], [[9,3,5,2,8,7],5],
        [[7,3,1,4,2,5],3], [[7,9,6,5,8,4],4], [[6,4,8,7,1,9],0],
        [[3,6,8,9,2,7],1], [[4,5,6,1,7,3],2], [[1,9,7,5,2,4],5],
        [[7,8,5,6,9,2],4], [[1,7,6,9,5,8],0], [[9,2,8,5,6,1],1],
        [[5,4,3,2,6,7],2], [[2,7,1,3,8,5],3], [[3,5,8,2,9,7],5],
        [[2,3,8,7,1,4],0], [[7,6,8,5,3,9],1], [[1,2,4,7,5,6],2],
        [[4,6,2,8,1,5],3], [[8,7,4,2,5,9],4], [[4,8,7,2,1,6],5],
        [[4,3,7,1,9,6],1], [[9,7,8,1,5,6],2], [[2,9,1,4,6,8],3],
        [[2,7,8,5,6,9],4], [[2,1,9,6,4,5],0], [[8,3,9,7,1,4],5],
        [[7,9,2,3,4,5],2], [[2,4,3,5,6,8],3], [[6,3,8,5,7,1],4],
      ],
      render([digits, uIdx]) {
        const mults = [100000, 10000, 1000, 100, 10, 1];
        const places = ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
        const ans = digits[uIdx] * mults[uIdx];
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const disp = digits.map((d, i) => `${i === 3 ? ' ' : ''}${i === uIdx ? `<b class="u-digit">${d}</b>` : d}`).join('');
        return {
          promptHtml: `<p class="q-text">State the VALUE of the <u>underlined</u> digit in the following numeral.</p>
            <p class="q-text" style="margin:10px 0 6px 46px;font-size:17px;">${disp}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The underlined digit <b>${digits[uIdx]}</b> is in the ${places[uIdx]} place: ${digits[uIdx]} &times; ${fmt(mults[uIdx])} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [43, 59],
      variants: [
        [12, 20], [8, 15], [9, 12], [6, 25], [15, 10], [7, 14], [11, 12], [5, 36],
        [4, 45], [10, 28], [12, 15], [8, 25], [6, 35], [9, 18], [7, 20], [16, 10],
        [4,48], [3,47], [17,54], [7,41], [12,36],
        [3,26], [8,46], [16,12], [8,20], [6,18],
        [8,32], [11,15], [8,14], [10,27], [8,48],
        [15,20], [10,30], [7,48], [11,53], [11,43],
        [5,52], [13,41], [7,51], [13,37], [10,36],
        [18,36], [14,14], [4,38], [12,44], [3,23],
        [13,55], [16,29], [8,19], [5,33], [5,18],
        [4,11], [14,35], [5,21], [7,54], [6,34],
        [6,20], [18,34], [17,37], [10,12], [11,11],
      ],
      render([den, res], S) {
        const ans = den * res;
        return {
          promptHtml: `<p class="q-text">Write the number in the box that CORRECTLY completes the following sentence.</p>
            <p class="q-text" style="margin:10px 0 6px 36px;font-size:17px;">${S.frac(1, den)} &times; <span style="display:inline-block;width:36px;height:24px;border:1.3px solid #111;vertical-align:middle;margin:0 4px;"></span> = ${res}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply ${res} &times; ${den} = <b>${ans}</b> (check: 1/${den} of ${ans} = ${res}).`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [6],
      variants: [
        [5173, 5731, 5317], [4286, 4862, 4628], [6194, 6941, 6419], [3572, 3725, 3257],
        [7148, 7841, 7418], [8263, 8632, 8326], [2495, 2954, 2549], [9164, 9641, 9416],
        [4391, 4913, 4139], [6582, 6825, 6258], [5294, 5942, 5429], [7368, 7863, 7638],
        [3186, 3861, 3618], [8475, 8754, 8547], [2689, 2986, 2869], [9257, 9752, 9527],
        [4814,4148,4481], [7847,7478,7784], [2754,2475,2547], [3716,3167,3671], [9761,9617,9176],
        [6643,6436,6364], [8952,8529,8295], [4852,4528,4285], [7487,7874,7748], [2826,2268,2682],
        [4185,4518,4851], [8285,8528,8852], [5645,5564,5456], [9296,9629,9962], [8983,8398,8839],
        [8968,8896,8689], [6687,6768,6876], [2725,2257,2572], [3462,3246,3624], [4259,4925,4592],
        [5214,5142,5421], [4856,4685,4568], [6576,6657,6765], [6981,6198,6819], [3982,3298,3829],
        [6631,6316,6163], [3432,3324,3243], [7579,7957,7795], [5216,5621,5162], [8916,8169,8691],
        [1187,1871,1718], [1394,1943,1439], [9321,9132,9213], [1843,1438,1384], [6841,6184,6418],
        [5784,5478,5847], [8967,8679,8796], [5352,5523,5235], [6832,6283,6328], [3345,3453,3534],
        [5172,5721,5217], [3526,3652,3265], [5752,5527,5275], [4764,4647,4476], [1873,1738,1387],
      ],
      render(nums) {
        const sorted = [...nums].sort((a, b) => b - a);
        const exact = sorted.join(', ');
        const re = new RegExp(`^${sorted[0]}[\\s,;]+${sorted[1]}[\\s,;]+${sorted[2]}$`);
        return {
          promptHtml: `<p class="q-text">Write the following numbers in descending order (starting with the GREATEST in value).</p>
            <p class="q-text" style="margin:10px 0 6px 36px;letter-spacing:0.5px;">${nums.join(', &nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: [exact, re],
          solutionHtml: `<b>Answer: ${exact}</b> — Compare the hundreds digit of each number to order from greatest to least: <b>${exact}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'mixed_number', requireMixed: true,
      syllabusObj: [50],
      variants: [
        [39, 4], [29, 3], [43, 5], [53, 6], [47, 7], [61, 8], [59, 9], [31, 4],
        [37, 5], [41, 6], [51, 7], [45, 8], [23, 3], [52, 9], [33, 4], [48, 5],
        [15,4], [17,6], [44,5], [18,7], [78,7],
        [61,11], [103,11], [60,7], [28,3], [35,3],
        [55,9], [47,4], [18,5], [85,9], [46,5],
        [8,3], [29,4], [79,8], [70,9], [20,7],
        [41,11], [38,11], [13,3], [29,8], [107,10],
        [19,9], [31,7], [24,7], [9,4], [83,12],
        [52,7], [102,11], [39,11], [56,9], [100,9],
        [34,7], [93,8], [61,7], [86,11], [48,11],
        [41,4], [59,7], [112,11], [22,7], [19,4],
      ],
      render([num, den], S) {
        const w = Math.floor(num / den), r = num % den;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(num, den)} as a mixed number.</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${r}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${w} ${r}/${den}</b> — ${num} &divide; ${den} = ${w} remainder ${r}, so ${num}/${den} = <b>${w} ${r}/${den}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'bars',
      syllabusObj: [21, 23],
      variants: [
        [250, 30], [180, 40], [320, 20], [150, 50], [240, 25], [350, 20], [420, 30], [160, 40],
        [280, 30], [220, 50], [360, 25], [450, 20], [190, 30], [260, 40], [310, 30], [140, 60],
        [570,30], [320,15], [270,35], [280,40], [410,75],
        [500,30], [260,80], [480,30], [140,45], [440,45],
        [330,40], [470,25], [560,80], [300,15], [270,75],
        [270,25], [120,45], [430,25], [540,25], [250,50],
        [520,60], [510,80], [530,25], [110,25], [420,15],
        [450,25], [370,30], [110,50], [330,30], [190,45],
        [410,40], [500,60], [320,50], [300,40], [550,30],
        [280,35], [140,30], [530,35], [370,20], [190,60],
        [210,40], [530,50], [200,40], [580,50], [560,45],
      ],
      render([boxes, perBox]) {
        const ans = boxes * perBox;
        return {
          promptHtml: `<p class="q-text">A chocolate factory produces ${boxes} boxes of chocolates in a day. Each box contains ${perBox} chocolate bars. How many chocolate bars are produced in a day?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()} bars</b> — ${boxes} &times; ${perBox} = <b>${ans.toLocaleString()}</b> chocolate bars.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [35, 39],
      variants: [
        [4, 5], [2, 3], [5, 4], [1, 6], [6, 2], [3, 5], [7, 4], [10, 3],
        [8, 6], [2, 7], [9, 5], [12, 4], [5, 8], [15, 3], [6, 7], [11, 5],
        [31,10], [5,11], [23,12], [14,14], [14,13],
        [31,3], [6,11], [33,13], [33,11], [25,3],
        [23,9], [22,11], [20,7], [8,5], [6,8],
        [28,2], [35,8], [25,2], [17,8], [20,6],
        [28,6], [26,5], [17,3], [28,5], [28,10],
        [32,5], [17,7], [4,3], [11,11], [35,13],
        [2,12], [33,2], [24,11], [21,12], [12,12],
        [15,13], [3,12], [17,14], [16,2], [4,13],
        [9,8], [18,13], [13,13], [22,10], [4,4],
      ],
      render([start, d0]) {
        const seq = [start];
        for (let i = 0; i < 6; i++) seq.push(seq[seq.length - 1] + d0 + i);
        const shown = seq.slice(0, 6);
        const ans = seq[6];
        const diffs = Array.from({ length: 6 }, (_, i) => `+${d0 + i}`);
        return {
          promptHtml: `<p class="q-text">Complete the following number sequence.</p>
            <p class="q-text" style="margin:10px 0 6px 14px;">${shown.join(', &nbsp; ')}, &nbsp; ________</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Differences increase by 1 each step (${diffs.slice(0, 5).join(', ')}). Next add ${d0 + 5}: ${shown[5]} + ${d0 + 5} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [3, 40], [7, 25], [10, 15], [1, 50], [5, 35], [8, 20], [11, 45], [2, 10],
        [6, 55], [9, 30], [4, 15], [12, 20], [3, 50], [7, 40], [10, 35], [5, 25],
        [11,5], [3,25], [6,40], [8,5], [8,55],
        [4,40], [10,10], [8,30], [4,25], [4,20],
        [11,20], [10,45], [5,20], [3,10], [8,15],
        [5,40], [2,5], [11,50], [10,40], [6,15],
        [6,30], [10,55], [4,50], [9,45], [11,55],
        [9,20], [9,25], [7,50], [1,5], [1,25],
        [3,30], [1,10], [3,20], [3,35], [1,30],
        [12,5], [3,55], [9,5], [9,50], [4,10],
        [11,40], [8,10], [6,10], [9,35], [12,55],
      ],
      render([h, m], S) {
        const pad = (n) => String(n).padStart(2, '0');
        const mainStr = `${h}:${pad(m)}`;
        const padded = `${pad(h)}:${pad(m)}`;
        const h24 = h === 12 ? `00:${pad(m)}` : `${h + 12}:${pad(m)}`;
        const clockB = `<div style="display:inline-flex;flex-direction:column;align-items:center;margin-left:22px;vertical-align:middle;">
            <div style="font-weight:700;font-size:14px;margin-bottom:4px;">Clock B</div>
            <svg viewBox="0 0 130 78" width="122" height="72" aria-label="Digital clock frame">
              <polygon points="16,14 114,14 122,64 8,64" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="24" y="24" width="82" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="65" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="22" font-weight="700">:</text>
              <rect x="14" y="64" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <rect x="102" y="64" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.2"/>
            </svg>
          </div>`;
        return {
          promptHtml: '<p class="q-text">Write the time shown on Clock A, in digital notation, on Clock B.</p>',
          diagramHtml: `<div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;"><div>${S.analogClock(h, m, 'Clock A')}</div>${clockB}</div>`,
          answer: [mainStr, padded, h24],
          solutionHtml: `<b>Answer: ${mainStr}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${m} minutes), giving <b>${mainStr}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134],
      variants: [
        [2.369], [4.125], [1.758], [3.045], [5.682], [0.845], [6.204], [2.915],
        [7.350], [1.096], [8.425], [3.517], [0.628], [4.809], [9.142], [2.075],
        [4.518], [8.496], [2.544], [3.585], [3.887],
        [1.643], [7.107], [7.163], [8.132], [7.015],
        [3.531], [7.841], [4.083], [6.931], [9.728],
        [3.556], [2.563], [8.891], [2.248], [9.515],
        [8.153], [8.787], [2.005], [5.712], [7.906],
        [8.414], [5.692], [4.294], [1.237], [3.341],
        [0.157], [0.247], [2.378], [4.069], [0.735],
        [0.147], [4.666], [8.182], [6.128], [6.808],
        [9.752], [1.523], [2.116], [6.715], [3.183],
      ],
      render([km]) {
        const ans = Math.round(km * 1000);
        return {
          promptHtml: `<p class="q-text">Convert ${km.toFixed(3)} kilometres to metres.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — 1 km = 1000 m, so ${km.toFixed(3)} &times; 1000 = <b>${ans} metres</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [2, 6, 2.5, 5.5], [1, 7, 1.5, 5.6], [2, 8, 2.5, 7.4], [0, 6, 1.0, 4.8],
        [3, 9, 3.5, 6.3], [1, 8, 2.0, 6.9], [2, 9, 3.0, 8.2], [0, 7, 0.5, 5.7],
        [4, 10, 4.5, 8.4], [1, 7, 1.5, 4.3], [2, 8, 2.0, 6.2], [3, 9, 3.5, 8.6],
        [0, 8, 1.5, 7.3], [2, 7, 2.5, 6.4], [1, 9, 2.5, 8.4], [3, 8, 3.0, 7.1],
        [5,12,6.5,10.6], [0,6,0.5,2.7], [6,11,7.5,10.4], [3,8,5,7.4], [6,14,7,12.6],
        [6,14,6.5,10.2], [3,8,3.5,7.2], [4,11,5,10.6], [0,7,0.5,6.1], [4,9,4.5,7.1],
        [5,11,5.5,9.3], [3,11,3.5,8.8], [2,9,4,7.1], [1,7,1.5,6.2], [6,11,7,10.4],
        [1,9,2.5,6.8], [0,5,1,4.4], [3,11,4,10.2], [4,11,6,8.8], [2,8,3,7.1],
        [2,10,3,5.3], [1,7,2,6.2], [0,8,0.5,4.8], [4,11,5.5,10.3], [2,10,3,8.9],
        [4,11,6,9.7], [3,11,4.5,10.4], [5,11,5.5,8.1], [4,9,5.5,8.6], [1,8,1.5,6.1],
        [6,11,7,9.4], [0,7,1.5,5.8], [0,8,2,6.7], [0,6,1.5,4.8], [5,12,6.5,9.3],
        [1,8,2.5,5.8], [5,11,7,10.7], [2,10,3.5,6.8], [5,13,7,11.6], [5,13,6.5,8.7],
        [0,7,1,3.4], [0,7,0.5,3.2], [2,7,3,6.3], [3,10,4,8.2], [3,8,3.5,5.7],
      ],
      render([rStart, rEnd, pStart, pEnd]) {
        const exact = Number((pEnd - pStart).toFixed(1));
        const ans = Math.round(exact);
        const span = rEnd - rStart;
        const ox = 28, w = 360, pxPerCm = w / span;
        let ticks = '';
        for (let i = 0; i <= span * 2; i++) {
          const x = ox + (i * 0.5) * pxPerCm;
          const isWhole = i % 2 === 0;
          ticks += `<line x1="${x.toFixed(1)}" y1="${isWhole ? 28 : 35}" x2="${x.toFixed(1)}" y2="44" stroke="#111" stroke-width="${isWhole ? 1.4 : 1.0}"/>`;
          if (isWhole) ticks += `<text x="${x.toFixed(1)}" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${rStart + i / 2}</text>`;
        }
        const x1 = ox + (pStart - rStart) * pxPerCm;
        const x2 = ox + (pEnd - rStart) * pxPerCm;
        const tipEnd = x1 + 24;
        const erStart = x2 - 20;
        const svg = `<svg viewBox="0 0 435 88" width="410" height="84" aria-label="Pencil beside centimetre ruler">
          <line x1="${ox - 12}" y1="44" x2="${ox + w + 16}" y2="44" stroke="#111" stroke-width="1.5"/>
          <polyline points="${ox + w + 10},39 ${ox + w + 17},44 ${ox + w + 10},49" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="${ox + w + 26}" y="38" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">cm</text>
          ${ticks}
          <polygon points="${x1.toFixed(1)},64 ${tipEnd.toFixed(1)},57 ${tipEnd.toFixed(1)},71" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="${x1.toFixed(1)},64 ${(x1 + 8).toFixed(1)},61.7 ${(x1 + 8).toFixed(1)},66.3" fill="#111"/>
          <rect x="${tipEnd.toFixed(1)}" y="57" width="${(erStart - tipEnd).toFixed(1)}" height="14" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
          <line x1="${tipEnd.toFixed(1)}" y1="61.5" x2="${erStart.toFixed(1)}" y2="61.5" stroke="#555" stroke-width="0.9"/>
          <line x1="${tipEnd.toFixed(1)}" y1="66.5" x2="${erStart.toFixed(1)}" y2="66.5" stroke="#555" stroke-width="0.9"/>
          <rect x="${erStart.toFixed(1)}" y="57" width="9" height="14" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <rect x="${(erStart + 9).toFixed(1)}" y="57" width="11" height="14" fill="#374151" stroke="#111" stroke-width="1.2"/>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">What is the length of the pencil to the NEAREST centimetre?</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Pencil runs from ${pStart} cm to ${pEnd} cm: ${pEnd} &minus; ${pStart} = ${exact} cm, which rounds to <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 88],
      variants: [
        ['Chad', 'a bag of oranges', 9.50, 20], ['Maya', 'a box of apples', 12.75, 20],
        ['Devon', 'a bottle of juice', 6.25, 10], ['Priya', 'a bunch of bananas', 14.50, 50],
        ['Kyle', 'a loaf of bread', 11.40, 20], ['Nadia', 'a carton of milk', 16.80, 50],
        ['Tariq', 'a jar of honey', 27.50, 50], ['Asha', 'a pack of biscuits', 7.35, 20],
        ['Liam', 'a watermelon', 34.25, 50], ['Zara', 'a box of cereal', 23.60, 50],
        ['Andre', 'a bag of mangoes', 18.75, 20], ['Krystal', 'a tin of cocoa', 42.50, 100],
        ['Rohan', 'a tray of eggs', 28.90, 50], ['Sonia', 'a pack of rice', 36.40, 50],
        ['Marcus', 'a bottle of oil', 64.75, 100], ['Alana', 'a bag of grapes', 13.85, 20],
        ["Tyson","a bag of oranges",7.3,10], ["Brian","a box of apples",65.95,100],
        ["Akil","a bottle of juice",7.35,20], ["Kieran","a bunch of bananas",36.95,100],
        ["Nikhil","a loaf of bread",64.85,100], ["Malik","a carton of milk",21.3,50],
        ["Caleb","a jar of honey",84.6,100], ["Vishal","a pack of biscuits",6.2,20],
        ["Damian","a watermelon",7.95,10], ["Aaron","a box of cereal",35.8,50],
        ["Jared","a bag of mangoes",34.3,50], ["Suresh","a tin of cocoa",53.1,100],
        ["Micah","a tray of eggs",12.1,20], ["Keshav","a pack of rice",3.05,10],
        ["Dillon","a bottle of oil",32.55,50], ["Brandon","a bag of grapes",7.75,20],
        ["Jermaine","a bag of flour",53.95,100], ["Anil","a tin of milk",11.05,20],
        ["Nigel","a pack of pasta",16.15,20], ["Rajiv","a jar of peanut butter",7.7,20],
        ["Trevor","a box of tea bags",14.25,50], ["Stefon","a pack of cheese",93.5,100],
        ["Nolan","a bag of potatoes",73.3,100], ["Kareem","a bunch of plantains",5.5,20],
        ["Gavin","a pineapple",38.8,50], ["Isaiah","a bottle of ketchup",7.7,20],
        ["Adrian","a tin of sardines",7.15,20], ["Colin","a pack of oats",6.75,10],
        ["Vikas","a bag of sugar",16.9,20], ["Tristan","a box of raisins",9.9,20],
        ["Darryl","a bottle of vinegar",12.7,20], ["Emil","a bag of carrots",3.8,10],
        ["Maya","a pack of butter",33.45,50], ["Priya","a jar of jam",42.55,50],
        ["Nadia","a bag of lentils",15.2,20], ["Asha","a pack of crackers",14.7,20],
        ["Zara","a bag of oranges",33.45,50], ["Krystal","a box of apples",14.95,50],
        ["Sonia","a bottle of juice",13.4,20], ["Alana","a bunch of bananas",5.25,10],
        ["Maria","a loaf of bread",4.85,10], ["Kendra","a carton of milk",10.1,20],
        ["Tasha","a jar of honey",9.1,20], ["Nalini","a pack of biscuits",3.25,10],
        ["Rhea","a watermelon",47.95,50],
      ],
      render([name, item, cost, paid]) {
        const ans = Number((paid - cost).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} buys ${item} for $${cost.toFixed(2)}. How much change should ${['Chad','Devon','Kyle','Tariq','Liam','Andre','Rohan','Marcus','Kevon','Ravi','Shane','Jaden','Lucas','Ethan','Darius','Amir','Tyson','Brian','Akil','Kieran','Nikhil','Malik','Caleb','Vishal','Damian','Aaron','Jared','Suresh','Micah','Keshav','Dillon','Brandon','Jermaine','Anil','Nigel','Rajiv','Trevor','Stefon','Nolan','Kareem','Gavin','Isaiah','Adrian','Colin','Vikas','Tristan','Darryl','Emil'].includes(name) ? 'he' : 'she'} get if paying with a $${paid.toFixed(2)} bill?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — $${paid.toFixed(2)} &minus; $${cost.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'kg', label: 'Answer', unit: 'kg' }, { key: 'g', label: '', unit: 'g' }],
      syllabusObj: [164, 168],
      variants: [
        [6, 763, 3, 286], [5, 645, 4, 520], [7, 812, 2, 435], [4, 790, 3, 365],
        [8, 584, 5, 629], [3, 925, 6, 418], [9, 675, 2, 540], [5, 846, 7, 378],
        [6, 590, 4, 735], [7, 488, 3, 654], [4, 875, 5, 460], [8, 729, 1, 583],
        [3, 658, 4, 497], [9, 534, 6, 682], [2, 915, 5, 395], [6, 842, 2, 479],
        [6,704,4,896], [6,742,1,858], [12,488,3,584], [5,924,10,384], [7,614,7,916],
        [3,573,8,605], [5,432,5,726], [11,882,3,926], [9,692,2,781], [13,543,3,529],
        [3,737,10,815], [7,620,2,844], [7,725,1,689], [10,712,8,951], [12,829,2,929],
        [5,939,3,627], [14,931,3,571], [2,705,9,420], [3,705,2,400], [8,856,1,708],
        [8,663,6,827], [6,901,8,350], [10,711,2,580], [13,650,8,849], [2,460,5,639],
        [3,794,8,398], [7,849,7,949], [11,524,6,763], [9,707,11,812], [12,953,8,802],
        [6,547,12,807], [4,800,1,901], [6,841,5,589], [11,615,10,820], [10,598,6,593],
        [10,899,10,286], [11,463,11,806], [2,587,3,703], [2,612,11,724], [14,866,4,466],
        [10,738,7,444], [12,651,5,597], [4,738,10,711], [11,846,3,393], [12,608,5,508],
      ],
      render([k1, g1, k2, g2]) {
        const totG = g1 + g2;
        const ansKg = k1 + k2 + Math.floor(totG / 1000);
        const ansG = totG % 1000;
        return {
          promptHtml: `<table style="border-collapse:collapse;font-family:'Times New Roman',serif;font-size:16.5px;margin:4px 0 8px 36px;">
              <tr><td></td><th style="padding:2px 14px;text-align:right;">kg</th><th style="padding:2px 14px;text-align:right;">g</th></tr>
              <tr><td></td><td style="padding:2px 14px;text-align:right;">${k1}</td><td style="padding:2px 14px;text-align:right;">${g1}</td></tr>
              <tr><td style="padding:2px 6px;">+</td><td style="padding:2px 14px;text-align:right;border-bottom:1.6px solid #111;">${k2}</td><td style="padding:2px 14px;text-align:right;border-bottom:1.6px solid #111;">${g2}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { kg: ansKg, g: ansG },
          solutionHtml: `<b>Answer: ${ansKg} kg ${ansG} g</b> — ${g1} g + ${g2} g = ${totG} g = 1 kg ${ansG} g. Then ${k1} + ${k2} + 1 = ${ansKg} kg.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [89, 96],
      variants: [
        [4500, 15, 'laptop'], [3200, 15, 'tablet'], [2400, 15, 'television'], [6000, 15, 'refrigerator'],
        [4000, 12.5, 'laptop'], [5200, 15, 'washing machine'], [1800, 15, 'printer'], [3600, 15, 'stove'],
        [2800, 15, 'desktop PC'], [4800, 12.5, 'television'], [5000, 15, 'sofa set'], [6400, 12.5, 'laptop'],
        [3000, 15, 'bicycle'], [4200, 15, 'camera'], [2600, 15, 'microwave'], [5600, 15, 'laptop'],
        [2400,12.5,"laptop"], [2800,15,"tablet"],
        [6600,15,"television"], [6800,12.5,"refrigerator"],
        [7200,15,"washing machine"], [3400,15,"printer"],
        [8400,12.5,"stove"], [5400,15,"desktop PC"],
        [6600,15,"sofa set"], [8000,12.5,"bicycle"],
        [7200,15,"camera"], [5000,15,"microwave"],
        [8800,12.5,"air conditioner"], [4800,15,"dishwasher"],
        [4400,15,"smartwatch"], [2000,12.5,"speaker system"],
        [5200,15,"vacuum cleaner"], [6400,15,"freezer"],
        [6000,12.5,"projector"], [1600,15,"blender"],
        [4200,15,"treadmill"], [5600,12.5,"lawn mower"],
        [7200,15,"generator"], [3200,15,"water heater"],
        [3200,12.5,"gaming console"], [1400,15,"office chair"],
        [1600,15,"dining table"], [8800,12.5,"mattress"],
        [3600,15,"soundbar"], [3200,15,"sewing machine"],
        [2400,12.5,"drone"], [2200,15,"espresso machine"],
        [3200,15,"electric guitar"], [6800,12.5,"keyboard"],
        [2800,15,"power drill"], [4600,15,"monitor"],
        [3200,12.5,"bookshelf"], [7600,15,"study desk"],
        [1600,15,"coffee maker"], [8000,12.5,"ceiling fan"],
        [3800,15,"pressure washer"], [4200,15,"toaster oven"],
        [6400,12.5,"air fryer"], [6800,15,"wardrobe"],
        [3400,15,"stereo"],
      ],
      render([price, rate, item]) {
        const ans = Number(((price * rate) / 100).toFixed(2));
        const svg = `<svg viewBox="0 0 265 132" width="250" height="124" aria-label="${item} advertisement">
          <polygon points="22,22 126,8 140,78 36,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="29,28 119,16 131,73 41,87" fill="#f8fafc" stroke="#111" stroke-width="1.1"/>
          <polygon points="36,94 140,78 184,108 74,126" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="50,95 138,82 164,101 76,115" fill="#e5e7eb" stroke="#111" stroke-width="0.9"/>
          <rect x="108" y="103" width="20" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1" transform="rotate(-9 118 108)"/>
          <text x="206" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700">$${price}</text>
          <text x="206" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">plus</text>
          <text x="206" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="15.5" font-weight="700">${rate}% VAT</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A ${item} was advertised as shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Calculate the VAT to be paid.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — ${rate}% of $${price} = (${rate} / 100) &times; $${price} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [101, 143],
      variants: [
        [5, 0], [4, 1], [6, 2], [7, 0], [8, 1], [3, 2], [9, 0], [10, 1],
        [11, 2], [12, 0], [15, 1], [2, 2], [13, 0], [14, 1], [16, 2], [20, 0],
        [6.5,3], [3,4], [8,5], [2,6], [18,7],
        [5.5,8], [2,9], [17,10], [17,11], [4,3],
        [12.5,4], [22,5], [20,6], [21,7], [9,8],
        [9.5,9], [6,10], [23,11], [14,3], [24,4],
        [12.5,5], [24,6], [24,7], [4,8], [24,9],
        [4.5,10], [8,11], [7,3], [11,4], [12,5],
        [12.5,6], [10,7], [5,8], [4,9], [2,10],
        [5.5,11], [14,0], [5,1], [5,2], [17,3],
        [4.5,4], [17,5], [19,6], [15,7], [13,8],
      ],
      render([edge, layout]) {
        const ans = 14 * edge;
        // Twelve valid 6-face 4x3 cube nets (each has 14 outer edges)
        const nets = [
          [[0,1],[1,0],[1,1],[1,2],[2,1],[3,1]], // 0: Original cross net (2015 PDF)
          [[0,0],[1,0],[1,1],[1,2],[2,2],[3,2]], // 1: Z-net
          [[0,1],[1,1],[2,0],[2,1],[2,2],[3,1]], // 2: Shifted cross net
          [[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]], // 3: T-net left
          [[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]], // 4: 1-4-1 (0,1)
          [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]], // 5: 1-4-1 (0,2)
          [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]], // 6: 1-4-1 (0,3)
          [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]], // 7: 1-4-1 (1,2)
          [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]], // 8: 2-3-1 (1)
          [[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]], // 9: 2-3-1 (2)
          [[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]], // 10: 2-3-1 (3)
          [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], // 11: 2-2-2 staircase
        ];
        const cells = nets[layout];
        const has = (c, r) => cells.some(([x, y]) => x === c && y === r);
        const s = 34, ox = 20, oy = 12;
        let rects = '', edges = '';
        cells.forEach(([c, r]) => {
          const x = ox + c * s, y = oy + r * s;
          rects += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff"/>`;
          // Draw solid outer edge, dashed inner edge
          const dirs = [
            [c, r - 1, x, y, x + s, y],
            [c, r + 1, x, y + s, x + s, y + s],
            [c - 1, r, x, y, x, y + s],
            [c + 1, r, x + s, y, x + s, y + s],
          ];
          dirs.forEach(([nc, nr, x1, y1, x2, y2]) => {
            const inner = has(nc, nr);
            edges += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${inner ? 1.1 : 1.7}" ${inner ? 'stroke-dasharray="4,3"' : ''}/>`;
          });
        });
        const [lc, lr] = cells.reduce((best, cur) => (cur[1] > best[1] ? cur : best), cells[0]);
        const lx = ox + lc * s + s / 2, ly = oy + (lr + 1) * s + 18;
        const svg = `<svg viewBox="0 0 185 142" width="185" height="142" aria-label="Net of a cube">
          ${rects}${edges}
          <text x="${lx}" y="${ly}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${edge} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following net is for a cube with edges of ${edge} cm. Calculate the perimeter of this net.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Every cube net has <b>14</b> outer edges. Perimeter = 14 &times; ${edge} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 102],
      variants: [
        [0], [1], [2], [3], [4], [5], [6], [7],
        [8], [9], [10], [11], [12], [13], [14], [15],
        [16], [17], [18], [19], [20],
        [21], [22], [23], [24], [25],
        [26], [27], [28], [29], [30],
        [31], [32], [33], [34], [35],
        [36], [37], [38], [39], [40],
        [41], [42], [43], [44], [45],
        [46], [47], [48], [49], [50],
        [51], [52], [53], [54], [55],
        [56], [57], [58], [59], [60],
      ],
      render([idx]) {
        const solids = [
          {
            ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'],
            label: 'Triangular-based pyramid (Tetrahedron)',
            svg: '<polygon points="100,14 28,136 172,136" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="64,75 136,75 100,136" fill="none" stroke="#111" stroke-width="1.5"/>',
          },
          {
            ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'],
            label: 'Square-based pyramid',
            svg: '<rect x="76" y="54" width="48" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,54 124,54 100,12" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,102 124,102 100,144" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,54 76,102 34,78" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="124,54 124,102 166,78" fill="#fff" stroke="#111" stroke-width="1.5"/>',
          },
          {
            ans: ['cube'],
            label: 'Cube',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="34" y="56" width="32" height="32"/><rect x="66" y="24" width="32" height="32"/><rect x="66" y="56" width="32" height="32"/><rect x="66" y="88" width="32" height="32"/><rect x="98" y="56" width="32" height="32"/><rect x="130" y="56" width="32" height="32"/></g>',
          },
          {
            ans: ['triangular prism'],
            label: 'Triangular prism',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="28" width="84" height="28"/><rect x="58" y="56" width="84" height="28"/><rect x="58" y="84" width="84" height="28"/><polygon points="58,56 58,84 32,70"/><polygon points="142,56 142,84 168,70"/></g>',
          },
          {
            ans: ['cylinder'],
            label: 'Cylinder',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="36" y="52" width="128" height="48"/><circle cx="100" cy="30" r="22"/><circle cx="100" cy="122" r="22"/></g>',
          },
          {
            ans: ['cuboid', 'rectangular prism'],
            label: 'Cuboid (Rectangular prism)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="24" y="58" width="28" height="36"/><rect x="52" y="58" width="52" height="36"/><rect x="52" y="30" width="52" height="28"/><rect x="52" y="94" width="52" height="28"/><rect x="104" y="58" width="28" height="36"/><rect x="132" y="58" width="52" height="36"/></g>',
          },
          {
            ans: ['cone'],
            label: 'Cone',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M100,18 L156,92 A70,70 0 0 1 44,92 Z"/><circle cx="100" cy="124" r="22"/></g>',
          },
          {
            ans: ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid'],
            label: 'Pentagonal-based pyramid',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="100,48 128,68 117,100 83,100 72,68"/><polygon points="100,48 128,68 134,34"/><polygon points="128,68 117,100 154,96"/><polygon points="117,100 83,100 100,136"/><polygon points="83,100 72,68 46,96"/><polygon points="72,68 100,48 66,34"/></g>',
          },
          {
            ans: ['cube'],
            label: 'Cube (T-net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="52" y="18" width="32" height="32"/><rect x="84" y="18" width="32" height="32"/><rect x="116" y="18" width="32" height="32"/><rect x="84" y="50" width="32" height="32"/><rect x="84" y="82" width="32" height="32"/><rect x="84" y="114" width="32" height="32"/></g>',
          },
          {
            ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'],
            label: 'Triangular-based pyramid (strip net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="22,108 66,108 44,58"/><polygon points="66,108 44,58 88,58"/><polygon points="66,108 110,108 88,58"/><polygon points="110,108 88,58 132,58"/></g>',
          },
          {
            ans: ['triangular prism'],
            label: 'Triangular prism (vertical net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="46" y="42" width="36" height="68"/><rect x="82" y="42" width="36" height="68"/><rect x="118" y="42" width="36" height="68"/><polygon points="82,42 118,42 100,14"/><polygon points="82,110 118,110 100,138"/></g>',
          },
          {
            ans: ['cylinder'],
            label: 'Cylinder (horizontal net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="74" y="20" width="52" height="114"/><circle cx="52" cy="77" r="22"/><circle cx="148" cy="77" r="22"/></g>',
          },
          {
            ans: ['cuboid', 'rectangular prism'],
            label: 'Cuboid (vertical net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="12" width="48" height="24"/><rect x="76" y="36" width="48" height="36"/><rect x="46" y="36" width="30" height="36"/><rect x="124" y="36" width="30" height="36"/><rect x="76" y="72" width="48" height="24"/><rect x="76" y="96" width="48" height="36"/></g>',
          },
          {
            ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'],
            label: 'Square-based pyramid (strip net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="78" y="92" width="44" height="44"/><polygon points="34,92 78,92 56,42"/><polygon points="78,92 122,92 100,42"/><polygon points="122,92 166,92 144,42"/><polygon points="166,92 144,42 188,42"/></g>',
          },
          {
            ans: ['hexagonal prism'],
            label: 'Hexagonal prism',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="28" y="54" width="24" height="44"/><rect x="52" y="54" width="24" height="44"/><rect x="76" y="54" width="24" height="44"/><rect x="100" y="54" width="24" height="44"/><rect x="124" y="54" width="24" height="44"/><rect x="148" y="54" width="24" height="44"/><polygon points="76,54 100,54 112,35 100,16 76,16 64,35"/><polygon points="76,98 100,98 112,117 100,136 76,136 64,117"/></g>',
          },
          {
            ans: ['cube'],
            label: 'Cube (staircase net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="26" y="28" width="32" height="32"/><rect x="58" y="28" width="32" height="32"/><rect x="58" y="60" width="32" height="32"/><rect x="90" y="60" width="32" height="32"/><rect x="90" y="92" width="32" height="32"/><rect x="122" y="92" width="32" height="32"/></g>',
          },
        ];
        const regPolyPts = (cx, cy, r, n, rotDeg) => Array.from({ length: n }, (_, i) => {
          const a = ((rotDeg + (360 * i) / n) * Math.PI) / 180;
          return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        const cellRects = (cells, sz, ox, oy) => '<g fill="#fff" stroke="#111" stroke-width="1.5">' +
          cells.map(([c, r]) => `<rect x="${ox + c * sz}" y="${oy + r * sz}" width="${sz}" height="${sz}"/>`).join('') + '</g>';
        let s = solids[idx];
        if (!s) {
          const k = idx - 16;
          const cubeNets = [
            [[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]],
            [[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]],
            [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
            [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],
            [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
            [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]],
            [[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],
            [[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],
          ];
          const extra = [
            // 16..23: 8 distinct valid Cube nets
            ...cubeNets.map((cells, ci) => ({
              ans: ['cube'],
              label: `Cube (net layout ${ci + 4})`,
              svg: cellRects(cells, 32, 36, 28),
            })),
            // 24..30: 7 distinct Cuboid nets
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="20" y="56" width="48" height="36"/><rect x="68" y="56" width="32" height="36"/><rect x="100" y="56" width="48" height="36"/><rect x="148" y="56" width="32" height="36"/><rect x="20" y="24" width="48" height="32"/><rect x="20" y="92" width="48" height="32"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="20" y="56" width="48" height="36"/><rect x="68" y="56" width="32" height="36"/><rect x="100" y="56" width="48" height="36"/><rect x="148" y="56" width="32" height="36"/><rect x="20" y="24" width="48" height="32"/><rect x="100" y="92" width="48" height="32"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="20" y="58" width="28" height="36"/><rect x="48" y="58" width="52" height="36"/><rect x="100" y="58" width="28" height="36"/><rect x="128" y="58" width="52" height="36"/><rect x="48" y="30" width="52" height="28"/><rect x="128" y="94" width="52" height="28"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="74" y="14" width="52" height="26"/><rect x="74" y="40" width="52" height="34"/><rect x="74" y="74" width="52" height="26"/><rect x="74" y="100" width="52" height="34"/><rect x="40" y="14" width="34" height="26"/><rect x="126" y="74" width="34" height="26"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="78" y="12" width="44" height="22"/><rect x="78" y="34" width="44" height="38"/><rect x="78" y="72" width="44" height="22"/><rect x="78" y="94" width="44" height="38"/><rect x="56" y="94" width="22" height="38"/><rect x="122" y="94" width="22" height="38"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="14" width="48" height="24"/><rect x="76" y="38" width="48" height="36"/><rect x="76" y="74" width="48" height="24"/><rect x="76" y="98" width="48" height="36"/><rect x="52" y="38" width="24" height="36"/><rect x="124" y="98" width="24" height="36"/></g>',
            },
            {
              ans: ['cuboid', 'rectangular prism'], label: 'Cuboid (Rectangular prism)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="26" y="54" width="36" height="44"/><rect x="62" y="54" width="36" height="44"/><rect x="98" y="54" width="36" height="44"/><rect x="134" y="54" width="36" height="44"/><rect x="26" y="18" width="36" height="36"/><rect x="134" y="98" width="36" height="36"/></g>',
            },
            // 31..36: 6 distinct Triangular prism nets
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="28" width="84" height="30"/><rect x="58" y="58" width="84" height="30"/><rect x="58" y="88" width="84" height="30"/><polygon points="58,28 58,58 32,43"/><polygon points="142,28 142,58 168,43"/></g>',
            },
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="28" width="84" height="30"/><rect x="58" y="58" width="84" height="30"/><rect x="58" y="88" width="84" height="30"/><polygon points="58,88 58,118 32,103"/><polygon points="142,88 142,118 168,103"/></g>',
            },
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="28" width="84" height="30"/><rect x="58" y="58" width="84" height="30"/><rect x="58" y="88" width="84" height="30"/><polygon points="58,28 58,58 32,43"/><polygon points="142,88 142,118 168,103"/></g>',
            },
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="46" y="42" width="36" height="68"/><rect x="82" y="42" width="36" height="68"/><rect x="118" y="42" width="36" height="68"/><polygon points="46,42 82,42 64,14"/><polygon points="46,110 82,110 64,138"/></g>',
            },
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="46" y="42" width="36" height="68"/><rect x="82" y="42" width="36" height="68"/><rect x="118" y="42" width="36" height="68"/><polygon points="118,42 154,42 136,14"/><polygon points="118,110 154,110 136,138"/></g>',
            },
            {
              ans: ['triangular prism'], label: 'Triangular prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="46" y="42" width="36" height="68"/><rect x="82" y="42" width="36" height="68"/><rect x="118" y="42" width="36" height="68"/><polygon points="46,42 82,42 64,14"/><polygon points="118,110 154,110 136,138"/></g>',
            },
            // 37..41: 5 distinct Square-based pyramid nets
            {
              ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'], label: 'Square-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5" transform="rotate(45 100 76)"><rect x="78" y="54" width="44" height="44"/><polygon points="78,54 122,54 100,16"/><polygon points="78,98 122,98 100,136"/><polygon points="78,54 78,98 40,76"/><polygon points="122,54 122,98 160,76"/></g>',
            },
            {
              ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'], label: 'Square-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="74" y="58" width="44" height="44"/><polygon points="74,58 118,58 96,18"/><polygon points="74,102 118,102 96,142"/><polygon points="74,58 74,102 34,80"/><polygon points="118,58 96,18 140,22"/></g>',
            },
            {
              ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'], label: 'Square-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="78" y="56" width="44" height="44"/><polygon points="78,56 122,56 100,16"/><polygon points="78,100 122,100 100,140"/><polygon points="122,56 122,100 162,78"/><polygon points="78,100 100,140 56,136"/></g>',
            },
            {
              ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'], label: 'Square-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="82" y="58" width="36" height="36"/><polygon points="82,58 118,58 100,10"/><polygon points="82,94 118,94 100,142"/><polygon points="82,58 82,94 34,76"/><polygon points="118,58 118,94 166,76"/></g>',
            },
            {
              ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'], label: 'Square-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="24" y="88" width="42" height="42"/><polygon points="24,88 66,88 45,40"/><polygon points="66,88 108,88 87,40"/><polygon points="108,88 150,88 129,40"/><polygon points="150,88 129,40 171,40"/></g>',
            },
            // 42..45: 4 distinct Triangular-based pyramid (Tetrahedron) nets
            {
              ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], label: 'Triangular-based pyramid (Tetrahedron)',
              svg: '<polygon points="100,138 28,16 172,16" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="64,77 136,77 100,16" fill="none" stroke="#111" stroke-width="1.5"/>',
            },
            {
              ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], label: 'Triangular-based pyramid (Tetrahedron)',
              svg: '<polygon points="166,76 42,14 42,138" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="104,45 104,107 42,76" fill="none" stroke="#111" stroke-width="1.5"/>',
            },
            {
              ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], label: 'Triangular-based pyramid (Tetrahedron)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="78,18 122,18 100,56"/><polygon points="78,18 100,56 56,56"/><polygon points="100,56 56,56 78,94"/><polygon points="100,56 78,94 122,94"/></g>',
            },
            {
              ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], label: 'Triangular-based pyramid (Tetrahedron)',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="28,46 72,46 50,94"/><polygon points="72,46 50,94 94,94"/><polygon points="72,46 116,46 94,94"/><polygon points="116,46 94,94 138,94"/></g>',
            },
            // 46..50: 5 distinct Cylinder nets
            {
              ans: ['cylinder'], label: 'Cylinder',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="34" y="54" width="132" height="44"/><circle cx="62" cy="32" r="22"/><circle cx="138" cy="120" r="22"/></g>',
            },
            {
              ans: ['cylinder'], label: 'Cylinder',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="34" y="54" width="132" height="44"/><circle cx="58" cy="32" r="22"/><circle cx="58" cy="120" r="22"/></g>',
            },
            {
              ans: ['cylinder'], label: 'Cylinder',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="34" y="54" width="132" height="44"/><circle cx="142" cy="32" r="22"/><circle cx="142" cy="120" r="22"/></g>',
            },
            {
              ans: ['cylinder'], label: 'Cylinder',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="74" y="16" width="52" height="120"/><circle cx="52" cy="44" r="22"/><circle cx="148" cy="108" r="22"/></g>',
            },
            {
              ans: ['cylinder'], label: 'Cylinder',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="24" y="60" width="152" height="32"/><circle cx="100" cy="34" r="26"/><circle cx="100" cy="118" r="26"/></g>',
            },
            // 51..54: 4 distinct Cone nets
            {
              ans: ['cone'], label: 'Cone',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M100,136 L44,62 A70,70 0 0 1 156,62 Z"/><circle cx="100" cy="30" r="22"/></g>',
            },
            {
              ans: ['cone'], label: 'Cone',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M26,76 L106,24 A72,72 0 0 1 106,128 Z"/><circle cx="146" cy="76" r="22"/></g>',
            },
            {
              ans: ['cone'], label: 'Cone',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M174,76 L94,24 A72,72 0 0 0 94,128 Z"/><circle cx="54" cy="76" r="22"/></g>',
            },
            {
              ans: ['cone'], label: 'Cone',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M100,14 L168,78 A76,76 0 0 1 32,78 Z"/><circle cx="100" cy="120" r="26"/></g>',
            },
            // 55..56: 2 distinct Pentagonal prism nets
            {
              ans: ['pentagonal prism'], label: 'Pentagonal prism',
              svg: `<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="30" y="54" width="28" height="44"/><rect x="58" y="54" width="28" height="44"/><rect x="86" y="54" width="28" height="44"/><rect x="114" y="54" width="28" height="44"/><rect x="142" y="54" width="28" height="44"/><polygon points="86,54 114,54 123,32 100,18 77,32"/><polygon points="86,98 114,98 123,120 100,134 77,120"/></g>`,
            },
            {
              ans: ['pentagonal prism'], label: 'Pentagonal prism',
              svg: `<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="30" y="54" width="28" height="44"/><rect x="58" y="54" width="28" height="44"/><rect x="86" y="54" width="28" height="44"/><rect x="114" y="54" width="28" height="44"/><rect x="142" y="54" width="28" height="44"/><polygon points="58,54 86,54 95,32 72,18 49,32"/><polygon points="114,98 142,98 151,120 128,134 105,120"/></g>`,
            },
            // 57: Pentagonal-based pyramid (inverted)
            {
              ans: ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid'], label: 'Pentagonal-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.5" transform="rotate(180 100 76)"><polygon points="100,48 128,68 117,100 83,100 72,68"/><polygon points="100,48 128,68 134,34"/><polygon points="128,68 117,100 154,96"/><polygon points="117,100 83,100 100,136"/><polygon points="83,100 72,68 46,96"/><polygon points="72,68 100,48 66,34"/></g>',
            },
            // 58: Hexagonal prism (offset hexagons)
            {
              ans: ['hexagonal prism'], label: 'Hexagonal prism',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="28" y="54" width="24" height="44"/><rect x="52" y="54" width="24" height="44"/><rect x="76" y="54" width="24" height="44"/><rect x="100" y="54" width="24" height="44"/><rect x="124" y="54" width="24" height="44"/><rect x="148" y="54" width="24" height="44"/><polygon points="52,54 76,54 88,35 76,16 52,16 40,35"/><polygon points="124,98 148,98 160,117 148,136 124,136 112,117"/></g>',
            },
            // 59: Hexagonal-based pyramid
            {
              ans: ['hexagonal-based pyramid', 'hexagonal based pyramid', 'hexagonal pyramid'], label: 'Hexagonal-based pyramid',
              svg: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="84,50 116,50 132,76 116,102 84,102 68,76"/><polygon points="84,50 116,50 100,20"/><polygon points="116,50 132,76 154,50"/><polygon points="132,76 116,102 154,102"/><polygon points="116,102 84,102 100,132"/><polygon points="84,102 68,76 46,102"/><polygon points="68,76 84,50 46,50"/></g>',
            },
            // 60: Octagonal prism
            {
              ans: ['octagonal prism'], label: 'Octagonal prism',
              svg: `<g fill="#fff" stroke="#111" stroke-width="1.3">${Array.from({ length: 8 }, (_, i) => `<rect x="${24 + i * 19}" y="58" width="19" height="36"/>`).join('')}<polygon points="${regPolyPts(90.5, 34, 24, 8, 22.5)}"/><polygon points="${regPolyPts(90.5, 118, 24, 8, 22.5)}"/></g>`,
            },
          ];
          s = extra[k];
        }
        return {
          promptHtml: '<p class="q-text">What is the name of the solid shape that can be made with the following net?</p>',
          diagramHtml: `<svg viewBox="0 0 200 152" width="198" height="150" aria-label="Net of a solid shape">${s.svg}</svg>`,
          answer: s.ans,
          solutionHtml: `<b>Answer: ${s.label}</b> — Folding along the interior edges forms a <b>${s.label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'lines',
      syllabusObj: [124],
      variants: [
        [0, 4], [1, 2], [2, 1], [3, 3], [4, 0], [5, 2], [6, 4], [7, 1],
        [8, 6], [9, 5], [10, 2], [11, 1], [12, 0], [13, 4], [14, 2], [15, 1],
        [16,8], [17,8], [18,6], [19,6], [20,5],
        [21,5], [22,4], [23,4], [24,4], [25,4],
        [26,3], [27,3], [28,3], [29,2], [30,2],
        [31,2], [32,2], [33,2], [34,2], [35,2],
        [36,2], [37,2], [38,2], [39,1], [40,1],
        [41,1], [42,1], [43,1], [44,1], [45,1],
        [46,1], [47,1], [48,1], [49,1], [50,1],
        [51,1], [52,1], [53,1], [54,1], [55,0],
        [56,0], [57,0], [58,0], [59,0], [60,0],
      ],
      render([shapeIdx, ans]) {
        // 15x15 subgrid background (150x150, ox=10, oy=10)
        let grid = '';
        for (let i = 0; i <= 15; i++) {
          const p = 10 + i * 10;
          const major = i % 3 === 0;
          grid += `<line x1="${p}" y1="10" x2="${p}" y2="160" stroke="${major ? '#555' : '#bbb'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
          grid += `<line x1="10" y1="${p}" x2="160" y2="${p}" stroke="${major ? '#555' : '#bbb'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
        }
        const shapes = [
          // 0: Original 2015 4-pointed concave star (4 lines)
          '<path d="M40,40 Q85,68 130,40 Q102,85 130,130 Q85,102 40,130 Q68,85 40,40 Z" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 1: Rectangle 9x5 (2 lines)
          '<rect x="40" y="60" width="90" height="50" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 2: Isosceles triangle (1 line)
          '<polygon points="85,30 40,130 130,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 3: Equilateral triangle (3 lines)
          '<polygon points="85,33 35,120 135,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 4: Parallelogram (0 lines)
          '<polygon points="50,50 130,50 110,120 30,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 5: Rhombus (2 lines)
          '<polygon points="85,30 125,85 85,140 45,85" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 6: Plus / Swiss cross (4 lines)
          '<polygon points="70,30 100,30 100,70 140,70 140,100 100,100 100,140 70,140 70,100 30,100 30,70 70,70" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 7: Isosceles trapezium (1 line)
          '<polygon points="60,50 110,50 135,120 35,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 8: Regular hexagon (6 lines)
          '<polygon points="135,85 110,128 60,128 35,85 60,42 110,42" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 9: Regular pentagon (5 lines)
          '<polygon points="85,32 135,69 116,128 54,128 35,69" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 10: Hourglass / H-shape (2 lines)
          '<polygon points="40,40 130,40 100,85 130,130 40,130 70,85" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 11: Kite (1 line)
          '<polygon points="85,25 125,65 85,145 45,65" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 12: S-like Z-tetromino (0 lines)
          '<polygon points="40,40 100,40 100,70 130,70 130,130 70,130 70,100 40,100" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 13: Square (4 lines)
          '<rect x="40" y="40" width="90" height="90" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 14: Oval / Ellipse (2 lines)
          '<ellipse cx="85" cy="85" rx="55" ry="32" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 15: Arrow pointing up (1 line)
          '<polygon points="85,25 130,75 105,75 105,140 65,140 65,75 40,75" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 16: (8 lines)
          '<polygon points="136.7,106.4 106.4,136.7 63.6,136.7 33.3,106.4 33.3,63.6 63.6,33.3 106.4,33.3 136.7,63.6" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 17: (8 lines)
          '<polygon points="85,27 96.5,57.3 126,44 112.7,73.5 143,85 112.7,96.5 126,126 96.5,112.7 85,143 73.5,112.7 44,126 57.3,96.5 27,85 57.3,73.5 44,44 73.5,57.3" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 18: (6 lines)
          '<polygon points="85,27 100,59 135.2,56 115,85 135.2,114 100,111 85,143 70,111 34.8,114 55,85 34.8,56 70,59" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 19: (6 lines)
          '<polygon points="85,31 131.8,58 131.8,112 85,139 38.2,112 38.2,58" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 20: (5 lines)
          '<polygon points="85,27 99.1,65.6 140.2,67.1 107.8,92.4 119.1,131.9 85,109 50.9,131.9 62.2,92.4 29.8,67.1 70.9,65.6" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 21: (5 lines)
          '<polygon points="85,139 33.6,101.7 53.3,41.3 116.7,41.3 136.4,101.7" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 22: (4 lines)
          '<polygon points="143,85 85,143 27,85 85,27" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 23: (4 lines)
          '<polygon points="85,25 100.6,69.4 145,85 100.6,100.6 85,145 69.4,100.6 25,85 69.4,69.4" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 24: (4 lines)
          '<polygon points="127.4,42.6 109,85 127.4,127.4 85,109 42.6,127.4 61,85 42.6,42.6 85,61" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 25: (4 lines)
          '<polygon points="50,30 120,30 120,50 140,50 140,120 120,120 120,140 50,140 50,120 30,120 30,50 50,50" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 26: (3 lines)
          '<polygon points="85,25 104.1,74 137,115 85,107 33,115 65.9,74" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 27: (3 lines)
          '<polygon points="85,141 36.5,57 133.5,57" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 28: (3 lines)
          '<polygon points="141,85 57,133.5 57,36.5" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 29: (2 lines)
          '<polygon points="60,30 110,30 110,140 60,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 30: (2 lines)
          '<polygon points="40,30 65,30 65,72 105,72 105,30 130,30 130,140 105,140 105,98 65,98 65,140 40,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 31: (2 lines)
          '<polygon points="45,30 125,30 125,52 98,52 98,118 125,118 125,140 45,140 45,118 72,118 72,52 45,52" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 32: (2 lines)
          '<polygon points="25,85 55,50 55,70 115,70 115,50 145,85 115,120 115,100 55,100 55,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 33: (2 lines)
          '<polygon points="85,25 120,55 100,55 100,115 120,115 85,145 50,115 70,115 70,55 50,55" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 34: (2 lines)
          '<polygon points="25,85 85,50 145,85 85,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 35: (2 lines)
          '<polygon points="72,40 98,40 98,72 145,72 145,98 98,98 98,130 72,130 72,98 25,98 25,72 72,72" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 36: (2 lines)
          '<polygon points="50,45 120,45 145,85 120,125 50,125 25,85" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 37: (2 lines)
          '<polygon points="35,40 85,72 135,40 135,130 85,98 35,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 38: (2 lines)
          '<polygon points="55,40 115,40 140,65 140,105 115,130 55,130 30,105 30,65" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 39: (1 lines)
          '<polygon points="35,35 135,35 135,60 98,60 98,140 72,140 72,60 35,60" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 40: (1 lines)
          '<polygon points="40,35 65,35 65,112 105,112 105,35 130,35 130,138 40,138" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 41: (1 lines)
          '<polygon points="130,40 130,65 65,65 65,105 130,105 130,130 40,130 40,40" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 42: (1 lines)
          '<polygon points="45,30 128,30 128,52 70,52 70,74 116,74 116,96 70,96 70,118 128,118 128,140 45,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 43: (1 lines)
          '<polygon points="35,140 35,35 60,35 85,78 110,35 135,35 135,140 112,140 112,75 85,115 58,75 58,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 44: (1 lines)
          '<polygon points="35,35 60,35 85,102 110,35 135,35 96,140 74,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 45: (1 lines)
          '<polygon points="35,35 62,35 85,72 108,35 135,35 98,92 98,140 72,140 72,92" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 46: (1 lines)
          '<polygon points="30,65 95,65 95,40 145,85 95,130 95,105 30,105" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 47: (1 lines)
          '<polygon points="65,30 105,30 105,95 130,95 85,145 40,95 65,95" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 48: (1 lines)
          '<polygon points="85,28 135,75 135,138 35,138 35,75" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 49: (1 lines)
          '<polygon points="85,30 140,95 140,130 85,68 30,130 30,95" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 50: (1 lines)
          '<polygon points="25,85 105,45 145,85 105,125" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 51: (1 lines)
          '<polygon points="45,35 120,60 120,110 45,135" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 52: (1 lines)
          '<polygon points="40,40 70,40 70,100 130,100 130,130 40,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 53: (1 lines)
          '<polygon points="40,40 40,130 130,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 54: (1 lines)
          '<polygon points="35,130 35,55 62,85 85,40 108,85 135,55 135,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 55: (0 lines)
          '<polygon points="45,30 125,30 125,52 70,52 70,74 112,74 112,96 70,96 70,140 45,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 56: (0 lines)
          '<polygon points="45,30 70,30 70,115 125,115 125,140 45,140" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 57: (0 lines)
          '<polygon points="40,35 130,35 130,58 75,115 130,115 130,138 40,138 40,115 95,58 40,58" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 58: (0 lines)
          '<polygon points="35,45 35,130 140,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 59: (0 lines)
          '<polygon points="85,85 85,30 115,50 85,85 140,85 120,115 85,85 85,140 55,120 85,85 30,85 50,55" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 60: (0 lines)
          '<polygon points="40,35 110,35 110,60 75,60 75,85 130,85 130,135 60,135 60,110 95,110 95,100 40,100" fill="#374151" stroke="#111" stroke-width="1.6"/>',
        ];
        const descs = [
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry through the apex',
          '3 lines of symmetry (one from each vertex to the opposite midpoint)',
          'A non-rectangular parallelogram has 0 lines of symmetry',
          '2 lines of symmetry along its two diagonals',
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical line of symmetry down the middle',
          '6 lines of symmetry (3 through opposite vertices, 3 through opposite midpoints)',
          '5 lines of symmetry (one through each vertex)',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry along its main diagonal',
          'Has rotational symmetry only — 0 lines of symmetry',
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry down the centre',
          "A regular octagon has 8 lines of symmetry (4 through opposite vertices, 4 through opposite midpoints)",
          "An 8-pointed regular star has 8 lines of symmetry",
          "A 6-pointed regular star has 6 lines of symmetry",
          "A regular hexagon has 6 lines of symmetry",
          "A regular 5-pointed star has 5 lines of symmetry",
          "A regular pentagon has 5 lines of symmetry",
          "A square tilted at 45° still has 4 lines of symmetry",
          "A 4-pointed regular star has 4 lines of symmetry (vertical, horizontal, and 2 diagonals)",
          "A 4-pointed regular star has 4 lines of symmetry",
          "1 vertical, 1 horizontal, and 2 diagonal lines of symmetry",
          "A regular 3-pointed star has 3 lines of symmetry",
          "An equilateral triangle has 3 lines of symmetry",
          "An equilateral triangle has 3 lines of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "The block letter H has 1 vertical and 1 horizontal line of symmetry",
          "The block letter I has 1 vertical and 1 horizontal line of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "2 lines of symmetry along its vertical and horizontal diagonals",
          "Because horizontal arms are longer than vertical arms, there are only 2 lines of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "1 vertical and 1 horizontal line of symmetry",
          "1 vertical line of symmetry down the centre",
          "1 vertical line of symmetry down the centre",
          "1 horizontal line of symmetry through the middle",
          "1 horizontal line of symmetry through the middle bar",
          "1 vertical line of symmetry down the centre",
          "1 vertical line of symmetry down the centre",
          "1 vertical line of symmetry down the centre",
          "1 horizontal line of symmetry",
          "1 vertical line of symmetry",
          "1 vertical line of symmetry through the roof peak",
          "1 vertical line of symmetry",
          "1 horizontal line of symmetry along its main diagonal",
          "1 horizontal line of symmetry",
          "Because both outer arms have equal length, there is 1 diagonal line of symmetry",
          "An isosceles right-angled triangle has 1 diagonal line of symmetry",
          "1 vertical line of symmetry down the centre",
          "The block letter F has 0 lines of symmetry",
          "An L-shape with unequal arms has 0 lines of symmetry",
          "The letter Z has rotational symmetry only — 0 lines of symmetry",
          "A scalene right-angled triangle has 0 lines of symmetry",
          "A pinwheel has rotational symmetry only — 0 lines of symmetry",
          "No mirror line divides this shape into identical halves — 0 lines of symmetry",
        ];
        return {
          promptHtml: '<p class="q-text">How many lines of symmetry are there in the following shaded shape?</p>',
          diagramHtml: `<svg viewBox="0 0 170 170" width="168" height="168" aria-label="Shaded shape on grid">${grid}${shapes[shapeIdx]}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} lines</b> — ${descs[shapeIdx]}.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [126, 127],
      variants: [
        ['Tyson', 3, 3, true], ['Nadia', 0, 3, true], ['Devon', 1, 2, true], ['Priya', 2, 1, true],
        ['Marcus', 0, 1, false], ['Asha', 1, 3, false], ['Kyle', 2, 3, true], ['Zara', 3, 1, false],
        ['Rohan', 0, 2, false], ['Maya', 1, 1, true], ['Liam', 2, 2, true], ['Sonia', 3, 2, false],
        ['Andre', 0, 3, false], ['Krystal', 1, 2, false], ['Tariq', 2, 1, false], ['Alana', 3, 1, true],
        ["Tyson",0,1,true], ["Brian",0,2,true],
        ["Akil",1,1,false], ["Kieran",1,3,true],
        ["Nikhil",2,2,false], ["Malik",2,3,false],
        ["Caleb",3,2,true], ["Vishal",3,3,false],
        ["Damian",0,2,true,"frac"], ["Aaron",1,3,false,"frac"],
        ["Jared",2,3,true,"frac"], ["Suresh",3,2,false,"frac"],
        ["Micah",0,5,true,"frac"], ["Keshav",1,5,false,"frac"],
        ["Dillon",2,5,true,"frac"], ["Brandon",3,5,false,"frac"],
        ["Jermaine",0,6,true,"frac"], ["Anil",1,6,false,"frac"],
        ["Nigel",2,6,true,"frac"], ["Rajiv",3,3,false,"frac"],
        ["Trevor",0,1,true,"deg"], ["Stefon",0,3,false,"deg"],
        ["Nolan",1,1,false,"deg"], ["Kareem",1,2,true,"deg"],
        ["Gavin",2,1,true,"deg"], ["Isaiah",2,3,false,"deg"],
        ["Adrian",3,1,false,"deg"], ["Colin",3,2,true,"deg"],
        ["Vikas",0,2,false,"deg"], ["Tristan",1,3,true,"deg"],
        ["Darryl",2,2,false,"deg"], ["Emil",3,3,true,"deg"],
        ["Maya",0,1,true,"8pt"], ["Priya",0,3,true,"8pt"],
        ["Nadia",2,1,false,"8pt"], ["Asha",4,3,false,"8pt"],
        ["Zara",6,1,true,"8pt"], ["Krystal",1,2,true,"8pt"],
        ["Sonia",3,2,false,"8pt"], ["Alana",5,2,true,"8pt"],
        ["Maria",7,2,false,"8pt"], ["Kendra",1,3,true,"8pt"],
        ["Tasha",3,3,true,"8pt"], ["Nalini",5,3,false,"8pt"],
        ["Rhea",7,3,true,"8pt"],
      ],
      render([name, startIdx, turns, cw, mode], S) {
        const arc = cw
          ? '<path d="M108,34 Q128,42 128,62" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/><text x="128" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Clockwise</text>'
          : '<path d="M42,34 Q22,42 22,62" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/><text x="38" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Anti-clockwise</text>';
        if (mode === '8pt') {
          const dirs8 = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
          const abbr8 = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
          const alt8 = [
            ['North', 'N'], ['North-East', 'North East', 'Northeast', 'NE'],
            ['East', 'E'], ['South-East', 'South East', 'Southeast', 'SE'],
            ['South', 'S'], ['South-West', 'South West', 'Southwest', 'SW'],
            ['West', 'W'], ['North-West', 'North West', 'Northwest', 'NW'],
          ];
          const words = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE'];
          const endIdx = ((startIdx + (cw ? turns : -turns)) % 8 + 8) % 8;
          const svg = `<svg viewBox="0 0 180 162" width="176" height="158" aria-label="8-point compass directions">
            <defs><marker id="cw-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <line x1="85" y1="136" x2="85" y2="28" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/>
            <line x1="34" y1="82" x2="136" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="49" y1="46" x2="121" y2="118" stroke="#666" stroke-width="1.1" stroke-dasharray="3,2"/>
            <line x1="121" y1="46" x2="49" y2="118" stroke="#666" stroke-width="1.1" stroke-dasharray="3,2"/>
            <text x="85" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
            <text x="146" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
            <text x="85" y="152" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
            <text x="23" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
            <text x="131" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">NE</text>
            <text x="131" y="129" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">SE</text>
            <text x="39" y="129" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">SW</text>
            <text x="39" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">NW</text>
            ${arc.replace(/108/g, '118').replace(/128/g, '142')}
          </svg>`;
          return {
            promptHtml: `<p class="q-text">${name} is facing ${dirs8[startIdx]} and makes ${words[turns]} ${S.frac(1, 8)}-turn${turns > 1 ? 's' : ''} in ${cw ? 'a clockwise' : 'an anti-clockwise'} direction.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">In which direction will ${name} now be facing?</p>`,
            answer: alt8[endIdx],
            solutionHtml: `<b>Answer: ${dirs8[endIdx]} (${abbr8[endIdx]})</b> — Starting at ${dirs8[startIdx]}, ${turns} eighth-turn${turns > 1 ? 's' : ''} (${turns * 45}&deg;) ${cw ? 'clockwise' : 'anti-clockwise'} ends facing <b>${dirs8[endIdx]}</b>.`,
          };
        }
        const dirs = ['North', 'East', 'South', 'West'];
        const abbr = ['N', 'E', 'S', 'W'];
        const words = ['', 'ONE', 'TWO', 'THREE'];
        const endIdx = ((startIdx + (cw ? turns : -turns)) % 4 + 4) % 4;
        const svg = `<svg viewBox="0 0 170 154" width="166" height="150" aria-label="Compass directions">
          <defs><marker id="cw-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <line x1="75" y1="132" x2="75" y2="28" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/>
          <line x1="26" y1="78" x2="124" y2="78" stroke="#111" stroke-width="1.5"/>
          <text x="75" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
          <text x="134" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <text x="75" y="147" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="15" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
          ${arc}
        </svg>`;
        let turnPhrase = `${words[turns]} ${S.frac(1, 4)}-turn${turns > 1 ? 's' : ''}`;
        let solPhrase = `${turns} quarter-turn${turns > 1 ? 's' : ''}`;
        if (mode === 'frac') {
          const map = {
            2: [`a ${S.frac(1, 2)}-turn`, 'a 1/2-turn (2 quarter-turns)'],
            3: [`a ${S.frac(3, 4)}-turn`, 'a 3/4-turn (3 quarter-turns)'],
            5: [`${S.mixed(1, 1, 4)} turns`, '1 1/4 turns (5 quarter-turns)'],
            6: [`${S.mixed(1, 1, 2)} turns`, '1 1/2 turns (6 quarter-turns)'],
          };
          [turnPhrase, solPhrase] = map[turns];
        } else if (mode === 'deg') {
          turnPhrase = `a ${turns * 90}&deg; turn`;
          solPhrase = `a ${turns * 90}&deg; turn (${turns} quarter-turn${turns > 1 ? 's' : ''})`;
        }
        return {
          promptHtml: `<p class="q-text">${name} is facing ${dirs[startIdx]} and makes ${turnPhrase} in ${cw ? 'a clockwise' : 'an anti-clockwise'} direction.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">In which direction will ${name} now be facing?</p>`,
          answer: [dirs[endIdx], abbr[endIdx]],
          solutionHtml: `<b>Answer: ${dirs[endIdx]}</b> — Starting at ${dirs[startIdx]}, ${solPhrase} ${cw ? 'clockwise' : 'anti-clockwise'} ends facing <b>${dirs[endIdx]}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'marbles',
      syllabusObj: [179, 180],
      variants: [
        [39, 8, 4, 16], [42, 10, 7, 12], [50, 14, 9, 11], [36, 6, 8, 13],
        [45, 11, 6, 14], [48, 12, 9, 15], [40, 7, 5, 15], [54, 16, 8, 13],
        [44, 9, 7, 16], [38, 8, 6, 15], [52, 13, 11, 14], [46, 10, 8, 17],
        [41, 7, 9, 12], [49, 15, 6, 14], [35, 5, 7, 14], [55, 12, 10, 16],
        [68,19,15,17], [41,11,9,8], [43,12,5,12], [46,9,9,20], [51,17,11,13],
        [59,18,12,16], [61,11,13,19], [55,14,6,17], [56,17,7,20], [46,15,16,8],
        [42,18,8,10], [51,12,6,21], [42,15,14,7], [43,15,4,15], [50,12,5,21],
        [51,10,13,14], [55,17,12,8], [35,6,6,7], [37,5,13,13], [52,5,16,18],
        [53,10,15,17], [46,8,10,17], [35,7,9,10], [42,11,9,13], [48,15,8,19],
        [52,10,6,19], [45,19,6,12], [54,14,12,9], [42,9,15,9], [31,9,7,8],
        [59,17,13,20], [56,16,5,19], [57,9,10,21], [52,17,4,21], [56,13,10,17],
        [41,17,9,9], [45,8,6,14], [39,5,13,12], [66,15,12,21], [32,7,4,10],
        [54,9,16,15], [51,13,16,13], [45,12,7,14], [50,14,11,10], [54,18,12,9],
      ],
      render([total, raj, carla, sita], S) {
        const tom = total - (raj + carla + sita);
        return {
          promptHtml: `<p class="q-text">Altogether, four pupils own ${total} marbles. Complete the following chart to show the number and tally for Tom&rsquo;s marbles.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Marbles Owned</p>
            <table class="exam-table" style="width:84%;">
              <tr><th>Pupil</th><th>Number of Marbles</th><th>Tally</th></tr>
              <tr><td>Raj</td><td>${raj}</td><td>${S.tally(raj)}</td></tr>
              <tr><td><b>Tom</b></td><td><b>?</b></td><td></td></tr>
              <tr><td>Carla</td><td>${carla}</td><td>${S.tally(carla)}</td></tr>
              <tr><td>Sita</td><td>${sita}</td><td>${S.tally(sita)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: tom,
          solutionHtml: `<b>Answer: ${tom} marbles</b> — ${total} &minus; (${raj} + ${carla} + ${sita}) = ${total} &minus; ${raj + carla + sita} = <b>${tom}</b>. Tally: ${S.tally(tom)}`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'pupils',
      syllabusObj: [180, 182],
      variants: [
        [4, 2, 6, 5], [7, 3, 9, 6], [5, 4, 11, 8], [8, 3, 10, 6],
        [6, 2, 9, 4], [9, 5, 12, 7], [3, 2, 8, 5], [10, 4, 12, 9],
        [6, 3, 8, 7], [5, 1, 7, 4], [8, 5, 13, 9], [7, 2, 10, 6],
        [9, 4, 11, 8], [6, 5, 12, 7], [4, 1, 9, 6], [10, 6, 13, 8],
        [12,3,11,6], [6,7,14,12], [3,6,11,7], [10,3,13,12], [2,3,6,3],
        [11,3,6,8], [8,4,14,11], [6,9,13,7], [5,6,8,10], [7,3,11,10],
        [7,1,5,3], [9,8,12,8], [7,8,12,13], [2,4,11,12], [3,5,8,3],
        [2,1,8,8], [11,2,4,11], [10,6,13,2], [12,9,11,4], [9,6,14,10],
        [10,4,6,10], [2,4,8,9], [5,3,9,6], [3,3,14,8], [3,7,9,8],
        [4,3,7,11], [3,7,11,4], [2,4,12,2], [11,1,8,10], [5,8,10,10],
        [11,2,12,2], [4,1,13,8], [9,7,12,6], [2,3,14,2], [10,3,12,8],
        [3,2,4,9], [11,8,11,10], [2,9,14,5], [5,9,13,13], [7,3,9,9],
        [8,3,7,7], [4,7,14,11], [3,5,9,12], [7,2,6,6], [3,2,4,12],
      ],
      render([v1, v2, v3, v4]) {
        const ans = v3 - v2;
        const cats = [['Hey Jessie', v1], ['Smallville', v2], ['Goodluck Charlie', v3], ['Sam and Cat', v4]];
        const yMax = 14, ox = 48, oy = 28, gw = 260, gh = 168;
        let grid = '';
        for (let v = 0; v <= yMax; v++) {
          const y = oy + gh - (v / yMax) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="${v % 5 === 0 ? '#555' : '#aaa'}" stroke-width="${v % 5 === 0 ? 1.1 : 0.7}"/>`;
          if (v % 5 === 0) grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${v}</text>`;
        }
        const slot = gw / 4, bw = 34;
        const bars = cats.map(([lbl, val], i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const h = (val / yMax) * gh, y = oy + gh - h;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#4b5563" stroke="#111" stroke-width="1.3"/>
            <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 14}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(-38 ${(x + bw / 2).toFixed(1)} ${oy + gh + 14})">${lbl}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 340 278" width="330" height="270" aria-label="Popular TV Shows bar graph">
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Popular TV Shows</text>
          ${grid}
          <rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" fill="none" stroke="#111" stroke-width="1.3"/>
          ${bars}
          <text x="15" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 15 ${oy + gh / 2})">Number of Children</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The following bar graph represents some TV shows viewed by the pupils in a Standard 3 class.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many <b>more</b> pupils need to view Smallville for it to be as popular as Goodluck Charlie?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pupils</b> — Goodluck Charlie = ${v3} pupils, Smallville = ${v2} pupils; ${v3} &minus; ${v2} = <b>${ans} more pupils</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [2, 7, 8, 4, 1, 3], [3, 5, 6, 2, 1, 4], [1, 3, 4, 5, 2, 5], [4, 2, 3, 3, 3, 4],
        [2, 5, 8, 3, 2, 3], [5, 1, 2, 2, 4, 5], [3, 3, 5, 4, 2, 3], [1, 5, 6, 6, 3, 8],
        [4, 4, 5, 2, 1, 2], [2, 3, 4, 3, 5, 6], [6, 2, 3, 1, 5, 8], [3, 7, 8, 2, 1, 2],
        [5, 3, 4, 1, 2, 3], [2, 5, 6, 4, 2, 5], [3, 1, 3, 5, 5, 6], [4, 7, 10, 2, 3, 4],
        [4,1,2,2,1,4], [7,3,8,4,5,6], [3,1,2,5,5,8], [4,3,4,7,1,2], [1,3,5,6,2,3],
        [4,1,4,5,1,2], [2,5,9,5,5,6], [6,2,5,1,1,3], [3,5,12,7,1,3], [2,3,4,4,1,6],
        [3,3,5,7,1,4], [1,1,5,7,1,3], [5,1,2,7,8,9], [4,1,2,6,4,5], [1,2,3,6,1,4],
        [5,1,2,4,1,10], [3,5,6,3,1,3], [2,2,3,6,1,8], [1,3,4,4,1,2], [6,2,3,7,7,9],
        [4,2,3,6,1,4], [3,1,9,2,5,6], [3,3,4,6,1,3], [7,7,8,5,1,2], [7,5,12,5,1,2],
        [1,3,5,1,3,4], [2,11,12,4,1,6], [4,1,2,6,2,9], [2,1,2,5,1,9], [4,5,6,5,5,8],
        [6,2,5,7,2,3], [5,3,4,3,3,8], [5,2,3,2,1,5], [2,5,6,3,1,2], [3,5,9,4,1,3],
        [4,1,4,2,2,3], [5,1,4,5,3,10], [1,1,3,3,4,5], [2,7,9,5,1,3], [2,2,3,2,1,5],
        [1,7,10,6,3,4], [6,1,2,3,4,9], [1,5,12,4,1,2], [6,3,10,5,1,2], [1,5,6,7,1,2],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const numSum = n1 * (lcm / d1) + n2 * (lcm / d2);
        const extra = Math.floor(numSum / lcm);
        const rem = numSum % lcm;
        const g = gcd(rem, lcm);
        const w = w1 + w2 + extra;
        const rn = rem / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;">${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str, dec: w + rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Whole numbers: ${w1} + ${w2} = ${w1 + w2}. Fractions (LCM ${lcm}): ${n1 * (lcm / d1)}/${lcm} + ${n2 * (lcm / d2)}/${lcm} = ${numSum}/${lcm}${extra ? ` = ${extra} ${rn}/${rd}` : ''}. Total = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'stamps',
      syllabusObj: [18, 19],
      variants: [
        ['Maria', 413, 49], ['Kendra', 385, 64], ['Tasha', 520, 75], ['Nalini', 294, 58],
        ['Sonia', 462, 87], ['Rhea', 615, 96], ['Amina', 348, 45], ['Chantal', 506, 68],
        ['Priya', 429, 73], ['Anika', 376, 52], ['Shania', 584, 89], ['Keisha', 312, 47],
        ['Meera', 451, 66], ['Jada', 640, 85], ['Alisha', 287, 39], ['Dianna', 538, 79],
        ["Shania",746,57], ["Keisha",301,32], ["Meera",231,81],
        ["Jada",601,67], ["Alisha",219,77], ["Dianna",846,59],
        ["Tessa",366,100], ["Chloe",237,46], ["Nisha",724,130],
        ["Sasha",751,36], ["Tara",708,153], ["Kavita",469,82],
        ["Brianna",715,183], ["Salma",463,95], ["Leah",234,132],
        ["Ariana",464,125], ["Shantel",777,103], ["Reena",474,128],
        ["Monique",634,146], ["Savita",770,99], ["Candice",859,177],
        ["Gabrielle",695,165], ["Kamilah",791,90], ["Vani",608,127],
        ["Nadine",342,77], ["Roshni",650,181], ["Celeste",276,84],
        ["Dana",527,123], ["Farah",553,170], ["Hema",569,121],
        ["Janelle",595,137], ["Kerry",600,62], ["Latoya",426,51],
        ["Marissa",302,109], ["Neela",233,87], ["Opal",722,158],
        ["Patsy",487,94], ["Rianna",713,56], ["Simone",861,129],
        ["Tamika",382,159], ["Maya",397,84], ["Priya",537,61],
        ["Nadia",262,45], ["Asha",509,152], ["Zara",751,49],
      ],
      render([name, a, fewer]) {
        const bro = a - fewer;
        const ans = a + bro;
        return {
          promptHtml: `<p class="q-text">${name} has ${a} stamps. Her brother has ${fewer} stamps fewer than she has. How many stamps do they have ALTOGETHER?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} stamps</b> — Brother has ${a} &minus; ${fewer} = ${bro} stamps. Altogether: ${a} + ${bro} = <b>${ans} stamps</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [44, 71, 72],
      variants: [
        [4, 6, [[0,2],[0,3],[0,4],[0,5],[1,4],[1,5]]],
        [4, 5, [[0,2],[0,3],[0,4],[1,3],[1,4]]],
        [4, 5, [[0,1],[0,2],[0,3],[0,4],[1,3],[1,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]]],
        [5, 4, [[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,2],[2,3]]],
        [4, 6, [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4],[4,4],[3,3],[2,2],[1,1]]],
        [4, 5, [[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3]]],
        [5, 4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,3],[2,4]]],
        [4, 6, [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]]],
        [5, 5, [[0,3],[0,4],[1,3],[1,4],[2,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2],[2,3],[2,4],[3,0],[3,1],[3,2],[3,3],[3,4]]],
        [4,5,[[3,0],[3,1],[3,2],[3,3],[3,4],[2,0],[2,1],[2,2],[2,3],[2,4],[1,0],[1,1],[1,2],[1,3],[1,4],[0,0]]],
        [5,4,[[4,0],[4,1],[4,2],[4,3]]],
        [5,5,[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2]]],
        [4,6,[[3,0],[3,1],[3,2],[3,3],[3,4],[3,5]]],
        [4,4,[[0,3],[0,2],[1,3],[0,1],[1,2],[2,3],[0,0],[1,1],[2,2],[3,3],[1,0],[2,1]]],
        [2,5,[[0,0],[1,0],[0,1],[1,1],[0,2],[1,2]]],
        [5,2,[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0],[3,1]]],
        [4,5,[[0,0],[1,0]]],
        [5,4,[[4,0],[4,1],[4,2],[4,3],[3,0],[3,1],[3,2],[3,3],[2,0],[2,1],[2,2],[2,3],[1,0],[1,1],[1,2],[1,3],[0,0]]],
        [5,5,[[4,0],[4,1],[4,2],[4,3],[4,4],[3,0],[3,1],[3,2],[3,3],[3,4]]],
        [4,6,[[0,5],[0,4],[1,5],[0,3],[1,4],[2,5],[0,2],[1,3],[2,4],[3,5],[0,1],[1,2]]],
        [4,4,[[0,0],[1,0],[2,0],[3,0]]],
        [2,5,[[0,0],[0,1],[0,2],[0,3]]],
        [5,2,[[0,1],[0,0]]],
        [4,5,[[3,0],[3,1],[3,2],[3,3],[3,4],[2,0],[2,1],[2,2]]],
        [5,4,[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3],[3,0],[3,1],[3,2]]],
        [5,5,[[0,0],[0,1],[0,2],[0,3]]],
        [4,6,[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1]]],
        [4,4,[[0,0],[0,1],[0,2],[0,3]]],
        [2,5,[[0,0],[1,0],[0,1],[1,1],[0,2]]],
        [5,2,[[0,0],[1,0],[2,0]]],
        [4,5,[[3,0],[3,1],[3,2]]],
        [5,4,[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2]]],
        [5,5,[[4,0],[4,1],[4,2],[4,3],[4,4],[3,0],[3,1],[3,2],[3,3],[3,4],[2,0],[2,1],[2,2],[2,3],[2,4],[1,0],[1,1],[1,2],[1,3]]],
        [4,6,[[0,5],[0,4],[1,5],[0,3],[1,4],[2,5],[0,2],[1,3],[2,4],[3,5],[0,1],[1,2],[2,3],[3,4],[0,0],[1,1],[2,2],[3,3]]],
        [4,4,[[0,3],[0,2],[1,3],[0,1],[1,2],[2,3],[0,0],[1,1]]],
        [2,5,[[0,0],[0,1],[0,2]]],
        [5,2,[[0,1],[0,0],[1,1],[1,0]]],
        [4,5,[[3,0],[3,1]]],
        [5,4,[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3]]],
        [5,5,[[4,0],[4,1],[4,2],[4,3],[4,4],[3,0],[3,1],[3,2],[3,3],[3,4],[2,0],[2,1],[2,2],[2,3],[2,4],[1,0],[1,1],[1,2],[1,3],[1,4],[0,0]]],
        [4,6,[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2]]],
        [4,4,[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1]]],
        [2,5,[[0,0],[0,1],[0,2],[0,3],[0,4]]],
        [5,2,[[3,0],[3,1],[4,0],[4,1]]],
        [4,5,[[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[3,0]]],
        [5,4,[[0,0],[1,0],[2,0],[3,0],[4,0],[0,1]]],
        [5,5,[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3]]],
        [4,6,[[3,0],[3,1],[3,2],[3,3],[3,4],[3,5],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]]],
        [4,4,[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3]]],
        [2,5,[[0,4],[0,3],[1,4],[0,2],[1,3],[0,1]]],
        [5,2,[[0,1],[0,0],[1,1],[1,0],[2,1],[2,0]]],
        [4,5,[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2],[2,3],[2,4],[3,0],[3,1]]],
        [5,4,[[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3],[3,0],[3,1],[3,2],[3,3],[4,0],[4,1]]],
        [5,5,[[0,4],[0,3],[1,4]]],
      ],
      render([rows, cols, shaded]) {
        const total = rows * cols;
        const cnt = shaded.length;
        const ans = Number((cnt / total).toFixed(2));
        const set = new Set(shaded.map(([r, c]) => `${r},${c}`));
        const s = 30, ox = 8, oy = 8;
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            rects += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${set.has(`${r},${c}`) ? '#4b5563' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Tiled wall grid">${rects}</svg>`;
        return {
          promptHtml: '<p class="q-text">The following diagram shows a wall that is to be covered with identical square tiles. The shaded area is already tiled.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Express the area of the tiled portion as a <b>decimal fraction</b> of the area of the ENTIRE wall.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${cnt} out of ${total} squares are shaded: ${cnt}/${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 78],
      variants: [
        [5, 3], [7, 4], [9, 2], [4, 6], [8, 5], [3, 7], [6, 8], [2, 9],
        [1, 5], [7, 6], [9, 4], [8, 3], [6, 2], [4, 9], [5, 7], [3, 8],
        [5,6], [6,7], [9,1], [3,5], [5,4],
        [3,4], [8,1], [1,6], [9,8], [9,6],
        [4,7], [1,8], [1,4], [6,3], [9,7],
        [2,4], [2,6], [7,7], [7,1], [7,3],
        [6,4], [8,9], [4,8], [8,2], [4,1],
        [2,2], [9,9], [8,4], [8,8], [3,1],
        [6,1], [5,5], [6,9], [1,7], [5,9],
        [9,5], [1,1], [2,1], [5,2], [7,2],
        [9,3], [8,7], [1,9], [3,9], [1,2],
      ],
      render([h, t], S) {
        const ans = Number((h / 100 + t / 10).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Express as a SINGLE decimal fraction</p>
            <p class="q-text" style="margin:10px 0 6px 46px;font-size:17px;">${S.frac(h, 100)} + ${S.frac(t, 10)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — ${h}/100 = 0.0${h} and ${t}/10 = 0.${t}. Sum: 0.0${h} + 0.${t} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        ['Jerry', 40, 24], ['Amir', 50, 20], ['Tessa', 40, 16], ['Ravi', 60, 24],
        ['Chloe', 50, 30], ['Shane', 80, 32], ['Nisha', 40, 8], ['Kevon', 25, 15],
        ['Sasha', 60, 36], ['Darius', 50, 10], ['Meera', 80, 48], ['Jaden', 100, 44],
        ['Maya', 50, 40], ['Lucas', 40, 32], ['Tara', 80, 16], ['Ethan', 60, 12],
        ["Tyson",120,36], ["Brian",100,50], ["Akil",100,44],
        ["Kieran",200,80], ["Nikhil",40,8], ["Malik",100,22],
        ["Caleb",20,2], ["Vishal",25,3], ["Damian",25,19],
        ["Aaron",150,18], ["Jared",20,2], ["Suresh",25,5],
        ["Micah",50,6], ["Keshav",25,7], ["Dillon",100,48],
        ["Brandon",20,6], ["Jermaine",200,68], ["Anil",80,32],
        ["Nigel",60,18], ["Rajiv",60,24], ["Trevor",120,24],
        ["Stefon",50,32], ["Nolan",50,26], ["Kareem",150,108],
        ["Gavin",20,16], ["Isaiah",25,11], ["Adrian",200,32],
        ["Colin",25,9], ["Vikas",25,9], ["Tristan",20,6],
        ["Darryl",40,28], ["Emil",50,28], ["Maya",20,8],
        ["Priya",80,16], ["Nadia",20,4], ["Asha",25,3],
        ["Zara",100,36], ["Krystal",100,26], ["Sonia",80,56],
        ["Alana",20,2], ["Maria",100,16], ["Kendra",50,26],
        ["Tasha",100,14], ["Nalini",50,36], ["Rhea",25,13],
      ],
      render([name, total, red]) {
        const yellow = (total - red) / 2;
        const ans = Math.round((yellow / total) * 100);
        return {
          promptHtml: `<p class="q-text">${name} has ${total} stickers that are either red, yellow or blue in colour. There are ${red} red ones, and equal numbers of blue and yellow.</p>
            <p class="q-text" style="margin-top:6px;">Calculate the percentage of the stickers that are yellow.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Blue + Yellow = ${total} &minus; ${red} = ${total - red}. Yellow = ${total - red} &divide; 2 = ${yellow}. Percentage = (${yellow} / ${total}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95],
      variants: [
        ['Sasha', 55, 135, 'game'], ['Kiran', 60, 120, 'jacket'], ['Maya', 40, 180, 'bicycle'],
        ['Devon', 25, 225, 'skateboard'], ['Priya', 70, 90, 'watch'], ['Tariq', 35, 260, 'tablet'],
        ['Nadia', 45, 220, 'camera'], ['Liam', 20, 360, 'guitar'], ['Zara', 65, 140, 'speaker'],
        ['Andre', 75, 115, 'headset'], ['Asha', 30, 350, 'phone'], ['Kyle', 50, 245, 'scooter'],
        ['Sonia', 80, 110, 'backpack'], ['Rohan', 15, 340, 'bat'], ['Alana', 40, 270, 'dress'],
        ['Marcus', 60, 180, 'console'],
        ["Tyson",25,675,"game"], ["Brian",20,520,"jacket"],
        ["Akil",55,405,"bicycle"], ["Kieran",70,105,"skateboard"],
        ["Nikhil",80,130,"watch"], ["Malik",55,90,"tablet"],
        ["Caleb",45,220,"camera"], ["Vishal",40,420,"guitar"],
        ["Damian",65,140,"speaker"], ["Aaron",50,325,"headset"],
        ["Jared",20,440,"phone"], ["Suresh",15,170,"scooter"],
        ["Micah",20,600,"backpack"], ["Keshav",30,630,"bat"],
        ["Dillon",70,180,"dress"], ["Brandon",55,315,"console"],
        ["Jermaine",65,210,"sneakers"], ["Anil",70,60,"keyboard"],
        ["Nigel",30,385,"helmet"], ["Rajiv",80,150,"tent"],
        ["Trevor",80,120,"violin"], ["Stefon",40,90,"roller skates"],
        ["Nolan",30,595,"telescope"], ["Kareem",30,245,"microscope"],
        ["Gavin",50,75,"chess set"], ["Isaiah",35,325,"football"],
        ["Adrian",40,120,"sunglasses"], ["Colin",80,90,"bookcase"],
        ["Vikas",40,210,"lamp"], ["Tristan",35,520,"radio"],
        ["Darryl",35,260,"printer"], ["Emil",65,105,"suitcase"],
        ["Maya",30,385,"surfboard"], ["Priya",80,180,"fishing rod"],
        ["Nadia",25,450,"art kit"], ["Asha",80,110,"toolbox"],
        ["Zara",30,385,"game"], ["Krystal",55,270,"jacket"],
        ["Sonia",70,165,"bicycle"], ["Alana",40,540,"skateboard"],
        ["Maria",50,200,"watch"], ["Kendra",70,90,"tablet"],
        ["Tasha",60,320,"camera"], ["Nalini",30,280,"guitar"],
        ["Rhea",30,245,"speaker"],
      ],
      render([name, pctUsed, rem, item]) {
        const pctRem = 100 - pctUsed;
        const ans = Math.round((rem * 100) / pctRem);
        return {
          promptHtml: `<p class="q-text">${name} used ${pctUsed}% of savings to buy a ${item}. ${name} has $${rem} remaining. How much was the savings before buying the ${item}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Remaining percentage = 100% &minus; ${pctUsed}% = ${pctRem}%. Since ${pctRem}% = $${rem}, 100% = ($${rem} &divide; ${pctRem}) &times; 100 = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'fishes' }, { key: 'b', label: '(b)', unit: 'fishes' }],
      syllabusObj: [89, 95],
      variants: [
        ['Brian', 120, 25], ['Kevon', 80, 25], ['Ravi', 160, 25], ['Devon', 100, 20],
        ['Tariq', 150, 20], ['Andre', 200, 30], ['Kyle', 90, 10], ['Marcus', 140, 15],
        ['Liam', 180, 25], ['Rohan', 240, 25], ['Shane', 120, 15], ['Jaden', 160, 20],
        ['Lucas', 250, 20], ['Ethan', 110, 10], ['Darius', 200, 35], ['Amir', 140, 30],
        ["Tyson",170,10], ["Brian",320,45], ["Akil",180,10],
        ["Kieran",200,15], ["Nikhil",60,5], ["Malik",210,40],
        ["Caleb",300,5], ["Vishal",110,20], ["Damian",250,20],
        ["Aaron",40,10], ["Jared",210,10], ["Suresh",130,50],
        ["Micah",300,40], ["Keshav",320,20], ["Dillon",160,20],
        ["Brandon",210,30], ["Jermaine",270,50], ["Anil",220,45],
        ["Nigel",40,45], ["Rajiv",200,25], ["Trevor",320,5],
        ["Stefon",50,40], ["Nolan",290,50], ["Kareem",150,30],
        ["Gavin",180,20], ["Isaiah",200,40], ["Adrian",190,10],
        ["Colin",230,40], ["Vikas",170,10], ["Tristan",140,50],
        ["Darryl",320,45], ["Emil",240,30], ["Chad",240,15],
        ["Devon",60,10], ["Kyle",170,20], ["Tariq",120,20],
        ["Liam",100,45], ["Andre",320,35], ["Rohan",260,50],
        ["Marcus",260,20], ["Kevon",240,10], ["Ravi",240,25],
        ["Shane",100,40], ["Jaden",180,30], ["Lucas",120,35],
      ],
      render([name, sat, decPct]) {
        const dec = Math.round((sat * decPct) / 100);
        const sun = sat - dec;
        const tot = sat + sun;
        return {
          promptHtml: `<p class="q-text">${name} and his father went fishing on the weekend (Saturday and Sunday). They caught ${sat} fishes on Saturday. Their catch decreased by ${decPct}% on Sunday.</p>
            <p class="q-text" style="margin-top:6px;">(a) Calculate the number of fishes that they caught on Sunday? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:4px;">(b) How many fishes did they catch ALTOGETHER on the weekend? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: sun, b: tot },
          solutionHtml: `<b>Answer: (a) ${sun} fishes, (b) ${tot} fishes</b> — (a) ${decPct}% of ${sat} = ${dec}; Sunday = ${sat} &minus; ${dec} = <b>${sun}</b>. (b) Total = ${sat} + ${sun} = <b>${tot}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'pieces' }, { key: 'b', label: '(b)', unit: 'pieces' }],
      syllabusObj: [45, 68, 69],
      variants: [
        [8, 6, 'SIXTHS', 3, 'Kori'], [6, 8, 'EIGHTHS', 4, 'Maya'], [5, 6, 'SIXTHS', 2, 'Tyson'],
        [7, 8, 'EIGHTHS', 2, 'Nadia'], [9, 6, 'SIXTHS', 3, 'Devon'], [4, 12, 'TWELFTHS', 3, 'Priya'],
        [5, 10, 'TENTHS', 5, 'Kyle'], [6, 12, 'TWELFTHS', 4, 'Zara'], [10, 6, 'SIXTHS', 3, 'Rohan'],
        [7, 10, 'TENTHS', 2, 'Asha'], [8, 8, 'EIGHTHS', 4, 'Liam'], [5, 12, 'TWELFTHS', 6, 'Sonia'],
        [9, 8, 'EIGHTHS', 2, 'Andre'], [6, 10, 'TENTHS', 5, 'Alana'], [7, 12, 'TWELFTHS', 4, 'Tariq'],
        [11, 6, 'SIXTHS', 2, 'Marcus'],
        [9,6,"SIXTHS",2,"Tyson"], [10,6,"SIXTHS",3,"Brian"],
        [11,8,"EIGHTHS",2,"Akil"], [11,8,"EIGHTHS",4,"Kieran"],
        [11,9,"NINTHS",3,"Nikhil"], [13,10,"TENTHS",2,"Malik"],
        [5,10,"TENTHS",5,"Caleb"], [6,12,"TWELFTHS",2,"Vishal"],
        [3,12,"TWELFTHS",3,"Damian"], [6,12,"TWELFTHS",4,"Aaron"],
        [11,12,"TWELFTHS",6,"Jared"], [6,15,"FIFTEENTHS",3,"Suresh"],
        [3,15,"FIFTEENTHS",5,"Micah"], [9,16,"SIXTEENTHS",2,"Keshav"],
        [9,16,"SIXTEENTHS",4,"Dillon"], [7,16,"SIXTEENTHS",8,"Brandon"],
        [5,6,"SIXTHS",2,"Jermaine"], [12,6,"SIXTHS",3,"Anil"],
        [8,8,"EIGHTHS",2,"Nigel"], [5,8,"EIGHTHS",4,"Rajiv"],
        [4,9,"NINTHS",3,"Trevor"], [11,10,"TENTHS",2,"Stefon"],
        [3,10,"TENTHS",5,"Nolan"], [7,12,"TWELFTHS",2,"Kareem"],
        [10,12,"TWELFTHS",3,"Gavin"], [10,12,"TWELFTHS",4,"Isaiah"],
        [6,12,"TWELFTHS",6,"Adrian"], [5,15,"FIFTEENTHS",3,"Colin"],
        [13,15,"FIFTEENTHS",5,"Vikas"], [14,16,"SIXTEENTHS",2,"Tristan"],
        [11,16,"SIXTEENTHS",4,"Darryl"], [6,16,"SIXTEENTHS",8,"Emil"],
        [5,6,"SIXTHS",2,"Maya"], [3,6,"SIXTHS",3,"Priya"],
        [8,8,"EIGHTHS",2,"Nadia"], [5,8,"EIGHTHS",4,"Asha"],
        [10,9,"NINTHS",3,"Zara"], [10,10,"TENTHS",2,"Krystal"],
        [9,10,"TENTHS",5,"Sonia"], [8,12,"TWELFTHS",2,"Alana"],
        [4,12,"TWELFTHS",3,"Maria"], [14,12,"TWELFTHS",4,"Kendra"],
        [12,12,"TWELFTHS",6,"Tasha"], [5,15,"FIFTEENTHS",3,"Nalini"],
        [10,15,"FIFTEENTHS",5,"Rhea"],
      ],
      render([pizzas, den, denWord, fracDen, child], S) {
        const a = den / fracDen;
        const b = pizzas * den - a;
        return {
          promptHtml: `<p class="q-text">(a) Mummy cuts ${pizzas} pizzas into ${denWord}. ${child} gets ${S.frac(1, fracDen)} of ONE pizza. How many ${denWord} of pizza does ${child} get? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) How many ${denWord} of pizza does mummy have remaining? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a, b },
          solutionHtml: `<b>Answer: (a) ${a}, (b) ${b}</b> — (a) 1/${fracDen} = ${a}/${den}, so ${child} gets <b>${a}</b> ${denWord.toLowerCase()}. (b) Total = ${pizzas} &times; ${den} = ${pizzas * den}; remaining = ${pizzas * den} &minus; ${a} = <b>${b}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Unit' }, { key: 'b', label: '(b) Smaller area' }, { key: 'c', label: '(c) Smaller perimeter' }],
      syllabusObj: [145, 147, 148, 140],
      variants: [
        [5, 5, 3, 8, 'Library', 'Computer Room'],
        [4, 4, 2, 7, 'Library', 'Art Room'],
        [5, 4, 2, 9, 'Music Room', 'Science Lab'],
        [6, 6, 3, 11, 'Hall', 'Computer Room'],
        [5, 5, 2, 11, 'Library', 'Staff Room'],
        [4, 5, 2, 8, 'Office', 'Library'],
        [3, 8, 5, 5, 'Computer Room', 'Library'],
        [2, 7, 4, 4, 'Art Room', 'Library'],
        [2, 9, 5, 4, 'Science Lab', 'Music Room'],
        [3, 10, 6, 6, 'Reading Room', 'Hall'],
        [2, 10, 5, 5, 'Studio', 'Classroom'],
        [4, 6, 2, 10, 'Classroom', 'Studio'],
        [5, 6, 3, 9, 'Library', 'Media Room'],
        [3, 9, 5, 6, 'Media Room', 'Library'],
        [6, 5, 3, 9, 'Canteen', 'Computer Room'],
        [2, 11, 5, 6, 'Lab', 'Library'],
        [3,3,3,7,"Library","Computer Room"], [2,4,2,6,"Music Room","Art Room"],
        [6,6,5,10,"Science Lab","Hall"], [2,3,4,5,"Office","Staff Room"],
        [5,8,4,8,"Reading Room","Media Room"], [3,5,5,8,"Classroom","Studio"],
        [3,6,3,10,"Canteen","Bookshop"], [2,7,2,4,"Dance Room","Craft Room"],
        [6,6,4,7,"Gym","Auditorium"], [2,7,2,4,"Store Room","Sick Bay"],
        [2,4,7,8,"Meeting Room","Lounge"], [5,4,3,5,"Workshop","Tech Lab"],
        [5,8,2,5,"Library","Computer Room"], [7,3,7,10,"Music Room","Art Room"],
        [4,8,4,6,"Science Lab","Hall"], [3,5,3,3,"Office","Staff Room"],
        [5,3,6,3,"Reading Room","Media Room"], [5,7,6,5,"Classroom","Studio"],
        [5,8,5,6,"Canteen","Bookshop"], [3,7,6,3,"Dance Room","Craft Room"],
        [6,6,2,9,"Gym","Auditorium"], [6,3,6,9,"Store Room","Sick Bay"],
        [5,6,4,3,"Meeting Room","Lounge"], [7,4,7,5,"Workshop","Tech Lab"],
        [3,3,7,3,"Library","Computer Room"], [4,3,4,8,"Music Room","Art Room"],
        [2,8,5,7,"Science Lab","Hall"], [3,4,3,7,"Office","Staff Room"],
        [5,7,5,8,"Reading Room","Media Room"], [3,5,3,10,"Classroom","Studio"],
        [7,5,6,4,"Canteen","Bookshop"], [6,4,6,5,"Dance Room","Craft Room"],
        [3,7,2,3,"Gym","Auditorium"], [6,3,4,4,"Store Room","Sick Bay"],
        [2,4,5,10,"Meeting Room","Lounge"], [2,5,5,8,"Workshop","Tech Lab"],
        [6,8,6,7,"Library","Computer Room"], [5,3,2,8,"Music Room","Art Room"],
        [7,5,5,4,"Science Lab","Hall"], [2,4,5,7,"Office","Staff Room"],
        [2,4,4,10,"Reading Room","Media Room"], [2,3,7,10,"Classroom","Studio"],
        [5,4,5,9,"Canteen","Bookshop"], [5,5,7,10,"Dance Room","Craft Room"],
        [4,5,3,9,"Gym","Auditorium"],
      ],
      render([aw, ah, bw, bh, nameA, nameB]) {
        const cols = Math.max(aw, bw) + 2;
        const rows = ah + bh + 4;
        const cell = 17, ox = 8, oy = 8;
        const aC0 = Math.floor((cols - aw) / 2), aR0 = 1;
        const bC0 = Math.floor((cols - bw) / 2), bR0 = aR0 + ah + 2;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(180, ox * 2 + cols * cell)}" height="${Math.min(310, oy * 2 + rows * cell)}" aria-label="Floor plan grid of rooms A and B">
          <rect x="${ox + aC0 * cell}" y="${oy + aR0 * cell}" width="${aw * cell}" height="${ah * cell}" fill="#374151"/>
          <rect x="${ox + bC0 * cell}" y="${oy + bR0 * cell}" width="${bw * cell}" height="${bh * cell}" fill="#374151"/>
          ${g}
          <rect x="${ox + (aC0 + aw / 2) * cell - 8}" y="${oy + (aR0 + ah / 2) * cell - 9}" width="16" height="17" fill="#fff"/>
          <text x="${ox + (aC0 + aw / 2) * cell}" y="${oy + (aR0 + ah / 2) * cell + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
          <rect x="${ox + (bC0 + bw / 2) * cell - 8}" y="${oy + (bR0 + bh / 2) * cell - 9}" width="16" height="17" fill="#fff"/>
          <text x="${ox + (bC0 + bw / 2) * cell}" y="${oy + (bR0 + bh / 2) * cell + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
        </svg>
        <div style="font-size:13px;font-weight:700;margin-top:4px;">A &ndash; ${nameA} &nbsp;&nbsp;&nbsp; B &ndash; ${nameB}</div>`;
        const areaA = aw * ah, areaB = bw * bh;
        const perA = 2 * (aw + ah), perB = 2 * (bw + bh);
        const smallArea = areaA < areaB ? ['A', nameA, `Room A`, `A (${nameA})`] : ['B', nameB, `Room B`, `B (${nameB})`];
        const smallPer = perA < perB ? ['A', nameA, `Room A`, `A (${nameA})`] : ['B', nameB, `Room B`, `B (${nameB})`];
        return {
          promptHtml: `<p class="q-text">The following diagram represents the floor space of the ${nameA.toLowerCase()} (A) and the ${nameB.toLowerCase()} (B) at Central Government School. The diagram consists of identical squares.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) What is the MOST suitable unit for measuring the area of the floor? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Each floor space has to be covered with carpet. Which room has the SMALLER floor space to be covered? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Which room has the floor with the SMALLER perimeter? <i>(1 mark)</i></p>`,
          answer: {
            a: ['square metres', 'square meters', 'square metre', 'square meter', 'm²', 'm2', 'm^2', 'sq m', 'sq. m', 'sq metres', 'sq meters'],
            b: smallArea,
            c: smallPer,
          },
          solutionHtml: `<b>Answer: (a) square metres (m&sup2;), (b) ${smallArea[0]} (${smallArea[1]}), (c) ${smallPer[0]} (${smallPer[1]})</b> — Room A: ${aw}&times;${ah} (Area = ${areaA}, Perimeter = ${perA}). Room B: ${bw}&times;${bh} (Area = ${areaB}, Perimeter = ${perB}).`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cubes',
      syllabusObj: [159, 160],
      variants: [
        [6, 9, 18, 3], [4, 8, 12, 2], [6, 12, 15, 3], [8, 12, 16, 4],
        [10, 15, 20, 5], [4, 6, 10, 2], [9, 12, 18, 3], [8, 8, 16, 4],
        [6, 9, 12, 3], [4, 10, 14, 2], [5, 10, 25, 5], [6, 12, 18, 3],
        [8, 12, 20, 4], [4, 8, 16, 2], [9, 9, 15, 3], [10, 10, 25, 5],
        [15,20,30,5], [8,12,14,2], [10,25,40,5], [6,10,16,2], [20,30,30,5],
        [20,25,35,5], [15,30,35,5], [12,36,48,6], [12,16,16,4], [16,16,28,4],
        [10,12,12,2], [10,10,10,2], [15,15,18,3], [12,15,24,3], [8,12,28,4],
        [15,18,18,3], [18,36,48,6], [30,30,36,6], [12,16,28,4], [10,10,14,2],
        [6,9,21,3], [24,36,36,6], [8,10,10,2], [8,20,28,4], [6,15,18,3],
        [6,18,24,3], [12,20,32,4], [6,8,8,2], [6,12,14,2], [8,16,32,4],
        [25,25,30,5], [12,12,24,3], [18,36,42,6], [10,30,30,5], [6,6,14,2],
        [9,12,15,3], [12,15,15,3], [30,30,42,6], [8,24,32,4], [6,8,14,2],
        [12,12,12,4], [10,10,30,5], [30,30,30,6], [12,24,24,4], [8,16,28,4],
      ],
      render([h, w, l, s]) {
        const ans = (h / s) * (w / s) * (l / s);
        const svg = `<svg viewBox="0 0 340 124" width="320" height="118" aria-label="Rectangular box and small cube">
          <polygon points="48,20 176,20 218,46 90,46" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="90" y="46" width="128" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="48,20 90,46 90,92 48,66" fill="#f9fafb" stroke="#111" stroke-width="1.3"/>
          <line x1="48" y1="66" x2="176" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="176" y1="20" x2="176" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="176" y1="66" x2="218" y2="92" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="40" y="48" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
          <text x="64" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
          <text x="154" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
          <polygon points="264,58 290,58 302,68 276,68" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="276" y="68" width="26" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="264,58 276,68 276,92 264,82" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
          <text x="288" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${s} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following diagram shows a rectangular box with dimensions ${h} cm &times; ${w} cm &times; ${l} cm and a small cube with sides of ${s} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many small cubes are needed to completely fill the rectangular box?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cubes</b> — (${h} &divide; ${s}) &times; (${w} &divide; ${s}) &times; (${l} &divide; ${s}) = ${h / s} &times; ${w / s} &times; ${l / s} = <b>${ans} cubes</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [152, 153],
      variants: [
        [10, 3, 5, 6], [8, 4, 4, 5], [12, 3, 6, 7], [9, 4, 5, 6],
        [11, 2, 4, 8], [14, 5, 6, 4], [7, 3, 5, 6], [15, 4, 5, 6],
        [10, 5, 6, 4], [12, 4, 3, 8], [8, 3, 6, 7], [13, 3, 5, 5],
        [9, 5, 4, 7], [16, 4, 4, 5], [11, 4, 5, 6], [14, 3, 4, 6],
        [15,2,4,9], [11,4,10,8], [19,7,5,10], [10,6,11,11], [12,3,8,11],
        [19,4,5,6], [13,2,4,7], [11,6,4,5], [13,6,11,9], [17,6,6,5],
        [20,2,3,7], [11,6,3,11], [19,3,9,4], [8,6,3,4], [19,7,11,9],
        [14,3,4,4], [18,3,5,10], [16,2,8,6], [7,4,7,6], [16,6,5,6],
        [18,8,11,4], [17,2,8,9], [10,6,6,5], [8,2,6,8], [15,4,8,5],
        [18,6,4,7], [14,8,8,8], [10,3,7,9], [11,5,7,6], [6,7,9,5],
        [12,8,9,8], [20,8,9,8], [16,7,3,11], [16,4,6,4], [7,3,9,9],
        [15,3,6,6], [16,7,8,10], [13,6,10,7], [6,4,4,10], [19,5,8,6],
        [9,6,9,8], [18,5,10,6], [13,4,4,6], [10,2,8,11], [12,6,10,6],
      ],
      render([topW, stepH, stepW, rightH]) {
        const totalH = stepH + rightH;
        const leftArea = topW * totalH, rightArea = stepW * rightH;
        const ans = leftArea + rightArea;
        const svg = `<svg viewBox="0 0 280 162" width="265" height="154" aria-label="Compound L-shape">
          <polygon points="36,28 166,28 166,72 226,72 226,142 36,142" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <rect x="36" y="28" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="155" y="28" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="36" y="131" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="215" y="131" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="101" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topW} cm</text>
          <text x="174" y="55" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stepH} cm</text>
          <text x="196" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stepW} cm</text>
          <text x="234" y="112" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightH} cm</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Calculate the area of the following shape.</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Split vertically into two rectangles: Left (${topW} &times; ${totalH} = ${leftArea} cm&sup2;) + Right (${stepW} &times; ${rightH} = ${rightArea} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [96, 97],
      variants: [
        ['Mrs Chin', 6000, 3, 5], ['Mr Singh', 8000, 2, 6], ['Mrs Ali', 5000, 4, 5],
        ['Mr Baptiste', 4000, 3, 8], ['Mrs Joseph', 10000, 2, 4], ['Mr Ramdial', 7500, 4, 6],
        ['Mrs Gomez', 9000, 3, 4], ['Mr Pierre', 6500, 2, 8], ['Mrs Khan', 12000, 3, 5],
        ['Mr Thomas', 4500, 4, 6], ['Mrs Lee', 8500, 2, 4], ['Mr Maharaj', 7000, 5, 4],
        ['Mrs Lewis', 5500, 4, 5], ['Mr Charles', 9500, 2, 6], ['Mrs Persad', 3000, 5, 8],
        ['Mr Garcia', 15000, 2, 5],
        ["Mrs Williams",12000,6,9], ["Mr Mohammed",14500,6,5], ["Mrs Roberts",10500,2,9],
        ["Mr Samaroo",13000,6,10], ["Mrs Clarke",13000,5,9], ["Mr Noel",12000,6,9],
        ["Mrs De Silva",7500,4,3], ["Mr Rampersad",2500,4,3], ["Mrs Francois",17500,3,5],
        ["Mr Boodram",9000,2,7], ["Mrs Peters",4000,2,6], ["Mr Hosein",16500,3,6],
        ["Mrs James",3000,3,10], ["Mr Seepersad",6000,5,9], ["Mrs George",9500,2,8],
        ["Mr Narine",13000,2,4], ["Mrs Edwards",4500,5,7], ["Mr Richards",17000,4,7],
        ["Mrs Phillip",3000,3,8], ["Mr Ragbir",8500,2,4], ["Mrs Chin",5000,5,5],
        ["Mr Singh",10500,4,8], ["Mrs Ali",3500,4,8], ["Mr Baptiste",5500,4,8],
        ["Mrs Joseph",10500,2,9], ["Mr Ramdial",15500,2,8], ["Mrs Gomez",8500,5,8],
        ["Mr Pierre",5000,5,4], ["Mrs Khan",6000,5,9], ["Mr Thomas",2500,4,10],
        ["Mrs Lee",8000,3,3], ["Mr Maharaj",5000,6,5], ["Mrs Lewis",4500,2,7],
        ["Mr Charles",17500,5,4], ["Mrs Persad",8500,3,8], ["Mr Garcia",17500,2,8],
        ["Mrs Williams",12000,3,6], ["Mr Mohammed",16000,4,6], ["Mrs Roberts",3000,6,9],
        ["Mr Samaroo",2500,3,4], ["Mrs Clarke",9000,4,8], ["Mr Noel",14000,5,3],
        ["Mrs De Silva",16500,4,4], ["Mr Rampersad",14000,3,6], ["Mrs Francois",6000,5,5],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const ans = P + si;
        return {
          promptHtml: `<p class="q-text">${name} got a loan of $${P} from a credit union. It took ${T} years to repay the loan at the simple interest rate of ${R}% per annum. Calculate the TOTAL amount of money that ${name} repaid.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Simple Interest = ($${P} &times; ${R} &times; ${T}) / 100 = $${si}. Total repaid = $${P} + $${si} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [111, 143],
      variants: [
        [130, 660], [110, 540], [125, 610], [140, 720], [95, 470], [150, 780],
        [120, 600], [85, 430], [160, 820], [105, 510], [135, 690], [115, 590],
        [145, 750], [90, 480], [175, 850], [100, 520],
        [60,460], [80,550], [130,760], [140,760], [200,1010],
        [95,750], [140,850], [85,510], [180,1010], [205,950],
        [205,960], [140,950], [160,750], [135,670], [160,910],
        [195,1120], [175,810], [180,780], [140,910], [170,880],
        [155,800], [200,1020], [195,1030], [90,660], [210,900],
        [60,350], [105,780], [185,1070], [100,640], [150,710],
        [85,470], [190,960], [70,650], [130,920], [185,800],
        [105,660], [165,830], [70,450], [115,530], [115,770],
        [210,910], [145,810], [205,1080], [115,860], [75,620],
      ],
      render([ab, perim]) {
        const cd = (perim - 2 * ab) / 2;
        const svg = `<svg viewBox="0 0 185 186" width="175" height="176" aria-label="Kite ABCD">
          <polygon points="94,20 130,66 94,148 58,66" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="72" y1="39" x2="80" y2="47" stroke="#111" stroke-width="1.3"/>
          <line x1="116" y1="39" x2="108" y2="47" stroke="#111" stroke-width="1.3"/>
          <line x1="69" y1="103" x2="80" y2="99" stroke="#111" stroke-width="1.3"/>
          <line x1="71" y1="109" x2="82" y2="105" stroke="#111" stroke-width="1.3"/>
          <line x1="119" y1="103" x2="108" y2="99" stroke="#111" stroke-width="1.3"/>
          <line x1="117" y1="109" x2="106" y2="105" stroke="#111" stroke-width="1.3"/>
          <path d="M94,148 Q90,164 78,172" fill="none" stroke="#111" stroke-width="1.2"/>
          <polygon points="78,172 68,166 68,178" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <polygon points="78,172 88,166 88,178" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="94" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="48" y="71" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="140" y="71" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="104" y="152" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="64" y="42" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ab} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the following shape, ABCD, the sides AB and BC are both equal to ${ab} cm, and sides AD and CD are equal in length. The perimeter of the shape is ${perim} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Calculate the length of the side CD.</p>`,
          answer: cd,
          solutionHtml: `<b>Answer: CD = ${cd} cm</b> — AB + BC = 2 &times; ${ab} = ${2 * ab} cm. AD + CD = ${perim} &minus; ${2 * ab} = ${perim - 2 * ab} cm. CD = ${perim - 2 * ab} &divide; 2 = <b>${cd} cm</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) One square', unit: 'cm²' }, { key: 'b', label: '(b) Total shaded', unit: 'cm²' }],
      syllabusObj: [147, 150, 153],
      variants: [
        [3, [[2,1],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,2,'tr'],[0,4,'tr'],[1,2,'br'],[1,3,'bl']]],
        [4, [[2,1],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,2,'tr'],[1,2,'br'],[1,3,'bl']]],
        [2, [[1,0],[2,2],[2,3],[3,1],[3,4]], [[0,1,'tr'],[0,4,'tr'],[1,5,'bl'],[3,5,'tl']]],
        [5, [[1,1],[1,4],[2,2],[3,0]], [[0,0,'br'],[0,5,'bl'],[2,4,'tr'],[3,3,'tl']]],
        [3, [[0,1],[1,2],[2,3],[3,4],[3,1]], [[0,3,'tr'],[1,0,'br'],[2,5,'bl'],[3,5,'tl']]],
        [4, [[0,0],[0,5],[2,1],[2,4],[3,2]], [[1,2,'br'],[1,3,'bl'],[3,0,'tr']]],
        [6, [[1,1],[2,2],[3,3]], [[0,0,'tr'],[0,4,'tl'],[1,4,'br'],[2,0,'bl']]],
        [2, [[0,2],[1,1],[1,4],[2,0],[2,5],[3,3]], [[0,0,'br'],[0,5,'bl'],[3,1,'tr'],[3,4,'tl']]],
        [3, [[1,1],[1,2],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,3,'tr'],[0,5,'tl'],[2,1,'br'],[2,2,'bl']]],
        [5, [[0,1],[2,2],[2,3],[3,0],[3,5]], [[0,4,'bl'],[1,0,'tr'],[1,5,'tl'],[3,2,'br']]],
        [4, [[1,0],[1,5],[2,2],[2,3]], [[0,1,'tr'],[0,4,'tl'],[3,1,'br'],[3,4,'bl'],[3,2,'tr'],[3,3,'tl']]],
        [3, [[0,2],[0,3],[3,1],[3,4]], [[1,1,'br'],[1,4,'bl'],[2,2,'tr'],[2,3,'tl']]],
        [2, [[1,1],[1,2],[1,3],[2,4],[3,0],[3,2],[3,5]], [[0,0,'br'],[0,4,'bl'],[2,1,'tr']]],
        [6, [[0,1],[1,3],[2,0],[3,4]], [[0,5,'bl'],[1,1,'tr'],[2,4,'br'],[3,2,'tl']]],
        [5, [[1,2],[2,1],[2,4],[3,3]], [[0,0,'tr'],[0,2,'tr'],[0,4,'tr'],[1,5,'bl'],[3,0,'br'],[3,5,'tl']]],
        [4, [[0,2],[1,1],[1,4],[2,3],[3,0],[3,5]], [[0,0,'br'],[0,5,'bl'],[2,1,'tr'],[3,2,'tl']]],
        [7,[[1,3],[1,4],[3,0]],[[0,3,"tr"],[1,0,"tr"],[1,5,"tl"],[2,1,"tr"]]],
        [5,[[0,2],[1,1],[2,1],[2,4],[3,0],[3,1],[3,5]],[[0,1,"br"],[0,3,"br"],[0,5,"bl"],[2,5,"bl"],[3,2,"br"],[3,3,"bl"]]],
        [8,[[0,3],[1,1],[1,3],[1,4],[3,2],[3,3],[3,4],[3,5]],[[1,2,"tl"],[2,5,"tr"]]],
        [8,[[0,3],[1,1],[1,3],[1,4],[2,3],[2,5],[3,0]],[[1,2,"tr"],[2,2,"tl"],[3,3,"tl"]]],
        [4,[[0,3],[1,4],[2,4]],[[0,5,"bl"],[1,1,"tl"],[1,5,"bl"],[3,4,"tr"]]],
        [2,[[0,4],[1,2],[1,3],[1,5],[2,1],[2,4]],[[0,3,"bl"],[1,0,"tr"],[2,3,"tl"],[2,5,"bl"],[3,0,"bl"]]],
        [3,[[1,4],[1,5],[2,5]],[[0,0,"tr"],[0,3,"tr"],[1,1,"tl"],[1,2,"tl"],[2,0,"tl"],[3,2,"tr"]]],
        [9,[[0,1],[0,5],[1,1],[1,3],[2,1],[2,5],[3,3],[3,4]],[[0,0,"br"],[0,2,"br"],[1,2,"tl"],[1,4,"br"],[2,4,"bl"],[3,0,"tl"],[3,1,"br"]]],
        [5,[[0,3],[1,0],[1,1],[2,0],[2,1],[2,2],[2,5],[3,2]],[[0,1,"bl"],[0,4,"bl"],[3,0,"tr"]]],
        [6,[[3,0],[3,4],[3,5]],[[1,1,"tr"],[1,2,"tl"],[2,0,"tr"],[2,2,"tl"]]],
        [4,[[0,0],[0,4],[1,0],[2,1],[2,2],[2,3],[2,5],[3,5]],[[0,2,"br"],[0,3,"tl"],[1,1,"br"],[1,2,"tl"],[1,5,"bl"],[2,0,"tl"],[3,3,"tl"]]],
        [5,[[0,0],[0,1],[0,5],[2,0],[3,5]],[[1,0,"bl"],[1,1,"tl"],[2,2,"br"],[2,3,"bl"],[2,5,"br"]]],
        [2,[[0,2],[1,1],[3,0],[3,3],[3,4]],[[0,0,"tl"],[1,3,"tr"],[1,4,"tr"],[2,0,"tl"],[3,2,"br"]]],
        [4,[[0,0],[0,3],[0,5],[1,1],[1,3],[2,0],[2,1],[3,0]],[[0,4,"br"],[1,0,"bl"],[1,4,"bl"],[2,4,"tr"]]],
        [4,[[0,4],[1,2],[1,3],[3,1],[3,3]],[[0,0,"tl"],[0,2,"br"],[1,0,"bl"],[3,5,"br"]]],
        [4,[[0,5],[3,0],[3,2]],[[0,2,"tr"],[1,0,"bl"],[1,3,"bl"],[3,1,"tr"]]],
        [7,[[0,4],[1,2],[1,3],[1,5],[2,1],[2,3]],[[0,1,"tr"],[0,2,"br"],[0,5,"bl"],[1,1,"tr"],[2,4,"br"],[2,5,"tl"],[3,5,"tl"]]],
        [6,[[0,1],[1,0],[1,1],[2,3]],[[1,5,"tr"],[2,5,"tl"]]],
        [7,[[0,0],[1,1],[2,0],[2,1],[2,4],[2,5],[3,3],[3,5]],[[0,3,"br"],[1,0,"tl"],[1,3,"tl"],[1,4,"tl"],[2,2,"tr"],[3,0,"tr"]]],
        [6,[[0,0],[0,2],[1,0],[1,4],[2,2],[3,0],[3,3],[3,4]],[[0,3,"br"],[0,5,"tl"],[1,1,"tl"],[1,3,"tl"],[2,5,"tl"]]],
        [7,[[1,0],[1,2],[1,3]],[[0,2,"br"],[0,4,"bl"],[0,5,"tr"],[1,4,"tl"],[2,3,"br"]]],
        [7,[[0,2],[1,1],[1,2],[2,0],[2,2],[2,4],[3,4]],[[0,0,"tl"],[0,3,"tl"],[1,0,"tl"],[1,4,"tl"],[3,5,"br"]]],
        [9,[[2,4],[3,0],[3,3]],[[0,3,"tl"],[3,5,"tr"]]],
        [4,[[0,5],[1,5],[2,3],[2,4],[3,4]],[[0,3,"bl"],[3,1,"tr"]]],
        [4,[[1,0],[2,0],[2,2],[2,4]],[[0,5,"tr"],[1,2,"tl"],[2,1,"br"],[3,1,"br"],[3,4,"bl"]]],
        [2,[[0,4],[1,5],[2,4],[3,1],[3,4]],[[0,0,"br"],[0,5,"br"],[1,1,"tr"],[1,2,"br"]]],
        [5,[[1,2],[1,3],[2,2],[2,3],[2,5],[3,0],[3,1],[3,2]],[[0,3,"tr"],[0,4,"tr"],[1,0,"bl"],[2,0,"tr"],[2,1,"tr"]]],
        [5,[[0,1],[0,5],[3,3]],[[0,2,"tl"],[3,2,"br"]]],
        [3,[[0,2],[0,4],[1,0],[1,1],[1,5],[3,4]],[[2,3,"bl"],[2,4,"tl"],[3,0,"br"]]],
        [4,[[0,0],[0,1],[1,2]],[[1,3,"tl"],[1,4,"tr"]]],
        [9,[[1,1],[1,3],[1,4],[2,2]],[[0,3,"tr"],[2,3,"tl"],[2,5,"br"],[3,0,"tr"]]],
        [7,[[0,0],[0,2],[1,1],[2,0],[2,1],[2,4],[3,2]],[[0,5,"br"],[1,4,"bl"]]],
        [5,[[2,3],[2,5],[3,5]],[[2,1,"bl"],[2,2,"bl"],[3,1,"bl"]]],
        [5,[[0,3],[0,4],[1,1],[1,5],[2,0],[2,3]],[[1,4,"tr"],[3,4,"bl"]]],
        [7,[[0,0],[1,2],[2,0],[2,2],[3,0],[3,1],[3,3]],[[0,2,"tl"],[0,4,"br"],[2,3,"bl"]]],
        [4,[[0,1],[1,0],[1,2],[1,3],[3,5]],[[0,3,"br"],[1,1,"bl"],[1,4,"bl"],[2,1,"tr"],[2,4,"bl"]]],
        [2,[[0,4],[0,5],[1,2],[2,1],[2,3],[2,4],[3,1],[3,3]],[[0,2,"bl"],[1,1,"br"],[1,3,"bl"],[1,4,"tr"],[2,2,"tl"],[3,2,"tl"],[3,4,"tl"]]],
        [9,[[1,3],[2,0],[2,5],[3,2],[3,5]],[[0,0,"bl"],[1,0,"tr"],[1,4,"tr"],[2,3,"tr"],[2,4,"br"]]],
        [4,[[2,1],[2,4],[3,3],[3,5]],[[0,5,"bl"],[1,0,"br"],[1,1,"bl"],[1,5,"tl"],[2,0,"bl"]]],
        [3,[[0,2],[1,3],[3,5]],[[0,4,"tl"],[2,2,"tr"],[3,1,"tl"],[3,2,"tl"],[3,4,"bl"]]],
        [9,[[1,3],[2,2],[3,3]],[[0,1,"tr"],[2,4,"tr"],[3,1,"bl"]]],
        [2,[[0,2],[0,3],[1,3],[3,5]],[[0,1,"tr"],[0,5,"br"],[1,1,"br"],[2,1,"br"],[2,5,"tr"],[3,2,"br"],[3,3,"bl"]]],
        [6,[[0,0],[2,2],[2,3]],[[0,2,"br"],[0,5,"br"],[1,0,"tr"],[1,1,"tr"],[1,2,"tr"],[3,4,"tl"]]],
        [3,[[0,1],[0,4],[1,4],[1,5],[2,4]],[[3,0,"tl"],[3,1,"br"],[3,2,"tl"],[3,3,"bl"]]],
        [9,[[0,5],[1,0],[1,3],[1,4],[2,2],[2,5],[3,1],[3,3]],[[0,1,"bl"],[0,2,"br"],[0,4,"bl"],[1,1,"tl"],[3,2,"tl"]]],
      ],
      render([side, fulls, halves]) {
        const s = 34, ox = 8, oy = 8, cols = 6, rows = 4;
        let shapes = '';
        fulls.forEach(([r, c]) => {
          shapes += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="#111"/>`;
        });
        halves.forEach(([r, c, corner]) => {
          const x = ox + c * s, y = oy + r * s;
          const pts = corner === 'tr' ? `${x},${y} ${x + s},${y} ${x + s},${y + s}`
            : corner === 'tl' ? `${x},${y} ${x + s},${y} ${x},${y + s}`
            : corner === 'br' ? `${x + s},${y} ${x + s},${y + s} ${x},${y + s}`
            : `${x},${y} ${x + s},${y + s} ${x},${y + s}`;
          shapes += `<polygon points="${pts}" fill="#111"/>`;
        });
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#111" stroke-width="1.3"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#111" stroke-width="1.3"/>`;
        const oneSq = side * side;
        const totSq = fulls.length + halves.length * 0.5;
        const totArea = Number((totSq * oneSq).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The side of each square on the following grid is ${side} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Shaded grid area">${shapes}${grid}</svg>
            <p class="q-text" style="text-align:left;margin-top:8px;">Complete EACH of the following statements.</p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(a) The area of ONE square on the grid is ________ cm&sup2; <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) The TOTAL shaded area on the grid is ________ cm&sup2; <i>(2 marks)</i></p>`,
          answer: { a: oneSq, b: totArea },
          solutionHtml: `<b>Answer: (a) ${oneSq} cm&sup2;, (b) ${totArea} cm&sup2;</b> — (a) ${side} &times; ${side} = <b>${oneSq} cm&sup2;</b>. (b) ${fulls.length} full squares + ${halves.length} half-squares = ${totSq} squares; ${totSq} &times; ${oneSq} = <b>${totArea} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'bricks', label: '(a) Store A Bricks Price', prefix: '$' },
        { key: 'total', label: '(a) Store A Materials Total', prefix: '$' },
        { key: 'b', label: '(b) Better purchase (Store A or B)' },
      ],
      syllabusObj: [18, 25, 97],
      variants: [
        [4, 30, 700, 50, 5.00, 80, 35, 700, 6.50],
        [5, 32, 650, 40, 6.00, 90, 30, 680, 6.50],
        [6, 28, 720, 60, 4.50, 100, 30, 750, 5.00],
        [4, 35, 680, 50, 5.50, 120, 32, 700, 6.00],
        [3, 40, 600, 80, 4.00, 75, 42, 620, 4.50],
        [5, 36, 750, 40, 5.50, 110, 34, 720, 6.50],
        [4, 34, 700, 60, 5.00, 85, 38, 710, 5.50],
        [6, 30, 640, 50, 6.00, 95, 32, 680, 6.20],
        [5, 30, 720, 60, 4.00, 130, 32, 700, 5.00],
        [4, 32, 660, 80, 5.00, 70, 35, 690, 5.50],
        [3, 38, 620, 50, 6.00, 100, 36, 650, 6.20],
        [5, 28, 700, 40, 5.50, 60, 30, 720, 6.00],
        [4, 36, 680, 60, 4.50, 125, 34, 670, 5.50],
        [6, 32, 740, 50, 5.00, 80, 35, 750, 5.80],
        [5, 34, 690, 80, 4.50, 90, 36, 710, 5.00],
        [4, 30, 760, 50, 6.00, 140, 32, 750, 6.40],
        [5,28,790,60,4,90,32,810,5], [4,32,860,60,5.5,135,30,880,6.5],
        [3,34,600,40,6.5,60,38,600,8], [5,42,580,100,4.5,150,45,560,5.5],
        [4,31,650,40,4,60,29,680,5.5], [6,38,640,70,4,95,36,670,3.5],
        [5,40,790,80,4.5,110,42,810,6], [7,28,720,50,4.5,125,33,750,5],
        [6,39,730,60,5.5,100,37,770,7], [7,34,830,50,6.5,140,31,870,7.5],
        [7,35,690,70,6.5,65,39,720,8], [6,42,830,70,5.5,155,39,850,5],
        [6,35,710,40,6.5,90,37,750,8], [7,30,850,100,4.5,90,28,830,4],
        [5,37,630,80,6.5,65,41,610,8], [8,27,860,50,5.5,125,31,880,6.5],
        [4,45,750,100,6,75,50,790,6.5], [7,36,630,50,6,160,33,660,6.5],
        [4,41,720,100,6.5,70,46,690,7.5], [6,33,610,50,6,90,37,590,7],
        [7,26,800,70,6.5,115,24,840,8], [3,45,690,80,6.5,135,50,670,7],
        [4,38,580,100,6,125,42,620,7.5], [8,43,640,60,5.5,100,40,670,6.5],
        [6,45,860,80,5,105,50,900,6], [4,40,730,70,6,140,45,770,7],
        [7,43,720,80,5,120,47,720,6.5], [5,35,590,50,5.5,135,38,590,5],
        [7,35,860,100,4,90,39,890,5], [4,38,660,60,4,150,35,700,3.5],
        [7,34,790,70,6,70,37,820,6.5], [6,37,800,60,6,70,34,780,7],
        [5,42,760,80,5.5,90,46,800,7], [6,35,650,40,5.5,110,32,690,5],
        [7,38,690,100,5,90,40,690,6.5], [4,34,600,60,5.5,70,36,570,5],
        [8,37,590,50,5,85,39,630,6], [3,45,720,70,5.5,135,48,690,6.5],
        [7,38,690,100,5,105,42,710,6], [4,34,860,40,4,135,37,900,3.5],
        [7,33,680,70,4.5,70,30,680,6], [6,39,700,100,6.5,65,37,740,6],
        [8,37,720,60,6,75,40,740,7.5], [7,27,620,100,6.5,110,25,620,7.5],
        [5,31,790,80,4.5,130,33,830,6],
      ],
      render([qC, uCA, sandA, qB, uBA, transA, uCB, sandB, uBB]) {
        const cemA = qC * uCA, brkA = qB * uBA, totA = cemA + sandA + brkA, grandA = totA + transA;
        const cemB = qC * uCB, brkB = qB * uBB, totB = cemB + sandB + brkB;
        const better = grandA < totB ? ['Hardware Store A', 'Store A', 'A'] : ['Hardware Store B', 'Store B', 'B'];
        return {
          promptHtml: `<p class="q-text">Mr Lewis needs to buy some materials. He receives the following cost statements from two hardware stores, A and B, respectively.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 3px;">HARDWARE STORE A</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Quantity</th><th>Material</th><th>Unit Cost</th><th>Price</th></tr>
              <tr><td>${qC}</td><td>Bags of cement</td><td>$${uCA.toFixed(2)}</td><td>$${cemA.toFixed(2)}</td></tr>
              <tr><td>1</td><td>Load of sand</td><td>$${sandA.toFixed(2)}</td><td>$${sandA.toFixed(2)}</td></tr>
              <tr><td>${qB}</td><td>Bricks</td><td>$${uBA.toFixed(2)}</td><td>_______</td></tr>
              <tr><td colspan="2"></td><td><b>Total</b></td><td>_______</td></tr>
            </table>
            <div style="text-align:center;font-weight:700;border:1.2px solid #111;width:62%;margin:6px auto;padding:4px;">Transportation $${transA.toFixed(2)}</div>
            <p class="q-text" style="text-align:center;font-weight:700;margin:10px 0 3px;">HARDWARE STORE B</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Quantity</th><th>Material</th><th>Unit Cost</th><th>Price</th></tr>
              <tr><td>${qC}</td><td>Bags of cement</td><td>$${uCB.toFixed(2)}</td><td>$${cemB.toFixed(2)}</td></tr>
              <tr><td>1</td><td>Load of sand</td><td>$${sandB.toFixed(2)}</td><td>$${sandB.toFixed(2)}</td></tr>
              <tr><td>${qB}</td><td>Bricks</td><td>$${uBB.toFixed(2)}</td><td>$${brkB.toFixed(2)}</td></tr>
              <tr><td colspan="2"></td><td><b>Total</b></td><td>$${totB.toFixed(2)}</td></tr>
            </table>
            <div style="text-align:center;font-weight:700;border:1.2px solid #111;width:68%;margin:6px auto;padding:4px;">Transportation Free! Free! Free!</div>
            <p class="q-text" style="margin-top:8px;">(a) Complete the bill statement for the materials from Hardware Store A. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:4px;">(b) The hardware store MUST transport the materials. Which hardware store offers Mr Lewis the better purchase? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { bricks: brkA, total: totA, b: better },
          solutionHtml: `<b>Answer: (a) Bricks = $${brkA.toFixed(2)}, Total = $${totA.toFixed(2)}; (b) ${better[0]}</b> — Store A with transport: $${totA.toFixed(2)} + $${transA.toFixed(2)} = $${grandA.toFixed(2)} vs Store B: $${totB.toFixed(2)}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[1,4],[1,5],[2,5],[4,7],[6,7],[6,5],[8,4]],
        [[1,4],[2,6],[4,6],[4,7],[6,7],[7,5],[8,4]],
        [[1,4],[1,6],[3,6],[5,7],[7,5],[8,4]],
        [[2,4],[2,6],[3,6],[5,7],[6,7],[6,5],[8,4]],
        [[1,4],[2,5],[2,7],[5,7],[6,6],[7,6],[8,4]],
        [[1,4],[1,5],[3,7],[5,7],[5,5],[7,5],[8,4]],
        [[1,4],[3,6],[3,7],[6,7],[6,6],[8,4]],
        [[1,4],[2,5],[4,5],[4,7],[7,7],[7,5],[8,4]],
        [[2,4],[1,6],[3,7],[6,7],[7,5],[8,4]],
        [[1,4],[1,6],[4,6],[4,7],[6,7],[7,4]],
        [[1,4],[2,6],[3,5],[5,7],[7,6],[8,4]],
        [[1,4],[1,5],[2,5],[2,7],[5,7],[7,5],[8,4]],
        [[2,4],[2,5],[4,7],[6,6],[7,6],[8,4]],
        [[1,4],[3,5],[3,7],[5,7],[7,5],[8,4]],
        [[1,4],[1,6],[2,7],[5,7],[5,6],[7,5],[8,4]],
        [[1,4],[2,5],[3,7],[6,7],[6,5],[7,5],[8,4]],
        [[0,4],[1,7],[2,5],[4,6],[6,6],[7,5],[9,4]], [[0,4],[0,5],[1,7],[2,6],[4,5],[6,7],[9,4]],
        [[0,4],[1,7],[3,5],[5,6],[6,5],[9,4]], [[1,4],[2,5],[3,5],[5,6],[6,5],[7,4]],
        [[1,4],[1,7],[2,7],[3,6],[5,5],[7,6],[9,4]], [[0,4],[1,6],[3,6],[5,5],[6,6],[7,6],[7,4]],
        [[0,4],[1,7],[2,7],[4,5],[6,5],[8,4]], [[2,4],[3,7],[5,6],[6,7],[7,5],[8,7],[9,4]],
        [[2,4],[2,6],[3,6],[4,7],[5,5],[6,7],[7,4]], [[0,4],[1,5],[2,5],[4,6],[6,5],[9,4]],
        [[0,4],[0,7],[1,6],[3,7],[4,7],[8,4]], [[1,4],[2,7],[4,5],[5,5],[6,6],[7,4]],
        [[1,4],[2,5],[4,6],[5,6],[7,5],[9,4]], [[1,4],[2,6],[3,5],[5,6],[6,7],[8,4]],
        [[1,4],[2,7],[3,7],[4,5],[5,6],[9,4]], [[1,4],[2,5],[4,6],[5,7],[6,5],[7,6],[7,4]],
        [[2,4],[3,5],[4,5],[6,7],[7,6],[9,4]], [[2,4],[2,5],[3,7],[4,7],[5,5],[6,7],[8,4]],
        [[2,4],[3,5],[4,5],[5,6],[6,5],[7,5],[8,4]], [[1,4],[1,6],[2,6],[4,7],[5,5],[7,4]],
        [[2,4],[3,7],[4,6],[5,6],[7,5],[8,6],[8,4]], [[2,4],[3,5],[4,7],[5,7],[6,6],[9,4]],
        [[1,4],[2,5],[3,7],[4,5],[5,5],[8,4]], [[2,4],[2,6],[3,6],[5,7],[7,5],[8,6],[8,4]],
        [[1,4],[2,7],[3,5],[4,5],[6,6],[8,4]], [[2,4],[2,7],[4,7],[6,5],[7,7],[9,5],[9,4]],
        [[2,4],[3,6],[4,6],[5,7],[7,5],[9,4]], [[1,4],[2,6],[3,7],[4,6],[6,7],[7,4]],
        [[0,4],[1,7],[3,5],[5,7],[7,5],[8,5],[8,4]], [[1,4],[1,5],[2,6],[4,5],[5,5],[7,4]],
        [[2,4],[3,7],[5,7],[6,6],[6,5],[7,5],[7,4]], [[0,4],[0,5],[1,7],[2,5],[4,5],[8,4]],
        [[0,4],[0,6],[2,6],[3,5],[4,7],[8,4]], [[2,4],[3,7],[4,7],[5,5],[6,5],[7,7],[7,4]],
        [[1,4],[1,6],[3,6],[5,7],[6,7],[8,6],[8,4]], [[0,4],[0,5],[1,7],[3,6],[5,6],[7,5],[7,4]],
        [[1,4],[2,7],[3,5],[4,6],[5,6],[7,5],[9,4]], [[0,4],[0,7],[1,6],[2,7],[4,6],[9,4]],
        [[0,4],[1,7],[2,6],[4,6],[5,5],[7,4]], [[2,4],[2,5],[4,7],[6,5],[7,5],[8,4]],
        [[1,4],[1,5],[3,5],[4,7],[6,7],[9,4]], [[2,4],[3,7],[5,5],[6,7],[8,7],[8,4]],
        [[0,4],[0,6],[2,5],[4,6],[5,5],[7,4]], [[2,4],[3,5],[4,7],[6,6],[7,5],[8,5],[8,4]],
        [[0,4],[1,7],[3,7],[4,6],[6,7],[7,7],[7,4]],
      ],
      render(botPts) {
        // Horizontal line of symmetry AB at row = 4 on a 9x8 grid (cols 0..9, rows 0..8)
        const topPts = botPts.map(([c, r]) => [c, 8 - r]);
        const cell = 28, ox = 16, oy = 14, cols = 9, rows = 8;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const abY = oy + 4 * cell;
        return {
          promptHtml: '<p class="q-text">In the following diagram, the dotted line AB is a line of symmetry for the incomplete shaded shape. Complete the drawing of the shape (click grid points above line AB).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${ox * 2 + cols * cell}" height="${oy * 2 + rows * cell}" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="9" data-maxr="4">
            <polygon points="${toStr(botPts)}" fill="#6b7280"/>
            ${g}
            <line x1="${ox - 4}" y1="${abY}" x2="${ox + cols * cell + 4}" y2="${abY}" stroke="#111" stroke-width="2.2" stroke-dasharray="5,4"/>
            <text x="${ox + 4}" y="${abY - 5}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${ox + cols * cell - 14}" y="${abY - 5}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <polyline points="${toStr(botPts)}" fill="none" stroke="#111" stroke-width="2.2"/>
            <polyline class="sym-sol" points="${toStr(topPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${4 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: topPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect each vertex above the horizontal line AB (row 4): ${topPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Missing faces to draw' }, { key: 'b', label: '(b) Number of edges', unit: 'edges' }],
      syllabusObj: [101, 102],
      variants: [
        ['triangular prism', 9, 0], ['cuboid', 12, 1], ['cube', 12, 2], ['square-based pyramid', 8, 3],
        ['triangular-based pyramid', 6, 4], ['pentagonal prism', 15, 5], ['hexagonal prism', 18, 6],
        ['pentagonal-based pyramid', 10, 7], ['triangular prism', 9, 8], ['cuboid', 12, 9],
        ['cube', 12, 10], ['square-based pyramid', 8, 11], ['hexagonal-based pyramid', 12, 12],
        ['triangular prism', 9, 13], ['cuboid', 12, 14], ['cube', 12, 15],
        ["cube",12,16], ["cube",12,17],
        ["cube",12,18], ["cube",12,19],
        ["cube",12,20], ["cube",12,21],
        ["cube",12,22], ["cube",12,23],
        ["cube",12,24], ["cube",12,25],
        ["cuboid",12,26], ["cuboid",12,27],
        ["cuboid",12,28], ["cuboid",12,29],
        ["cuboid",12,30], ["cuboid",12,31],
        ["cuboid",12,32], ["cuboid",12,33],
        ["triangular prism",9,34], ["triangular prism",9,35],
        ["triangular prism",9,36], ["triangular prism",9,37],
        ["triangular prism",9,38], ["triangular prism",9,39],
        ["square-based pyramid",8,40], ["square-based pyramid",8,41],
        ["square-based pyramid",8,42], ["square-based pyramid",8,43],
        ["square-based pyramid",8,44], ["square-based pyramid",8,45],
        ["triangular-based pyramid",6,46], ["triangular-based pyramid",6,47],
        ["triangular-based pyramid",6,48], ["triangular-based pyramid",6,49],
        ["pentagonal prism",15,50], ["pentagonal prism",15,51],
        ["pentagonal prism",15,52], ["hexagonal prism",18,53],
        ["hexagonal prism",18,54], ["hexagonal prism",18,55],
        ["pentagonal-based pyramid",10,56], ["pentagonal-based pyramid",10,57],
        ["hexagonal-based pyramid",12,58], ["hexagonal-based pyramid",12,59],
        ["octagonal prism",24,60],
      ],
      render([solid, edges, idx]) {
        const nets = [
          // 0: Original 2015 triangular prism (3 rectangles, missing 2 triangles)
          {
            inc: '<rect x="58" y="22" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="50" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="78" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="58,50 58,78 30,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="168,50 168,78 196,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 congruent triangles on opposite ends (left and right of the middle rectangle)',
          },
          // 1: Cuboid missing 2 end rectangles
          {
            inc: '<rect x="58" y="12" width="100" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="36" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="64" width="100" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="88" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<rect x="34" y="36" width="24" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="158" y="36" width="24" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 rectangular end faces on opposite sides',
          },
          // 2: Cube missing 2 squares
          {
            inc: '<rect x="44" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="76" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="108" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="140" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<rect x="76" y="16" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="76" y="80" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 square faces (one above and one below the strip)',
          },
          // 3: Square-based pyramid missing 2 triangles
          {
            inc: '<rect x="88" y="44" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="88,44 132,44 110,12" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="88,88 132,88 110,120" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="88,44 88,88 56,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="132,44 132,88 164,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining left and right sides of the square base',
          },
          // 4: Triangular-based pyramid missing 1 triangle
          {
            inc: '<polygon points="82,82 138,82 110,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="82,82 110,34 54,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="138,82 110,34 166,34" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="82,82 138,82 110,126" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 equilateral triangle on the bottom edge',
          },
          // 5: Pentagonal prism missing 2 pentagons
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="35" y="42" width="30" height="46"/><rect x="65" y="42" width="30" height="46"/><rect x="95" y="42" width="30" height="46"/><rect x="125" y="42" width="30" height="46"/><rect x="155" y="42" width="30" height="46"/></g>',
            sol: '<polygon points="95,42 125,42 134,20 110,6 86,20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="95,88 125,88 134,110 110,124 86,110" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 regular pentagons (one on top and one on bottom)',
          },
          // 6: Hexagonal prism missing 2 hexagons
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="32" y="44" width="26" height="42"/><rect x="58" y="44" width="26" height="42"/><rect x="84" y="44" width="26" height="42"/><rect x="110" y="44" width="26" height="42"/><rect x="136" y="44" width="26" height="42"/><rect x="162" y="44" width="26" height="42"/></g>',
            sol: '<polygon points="84,44 110,44 122,26 110,8 84,8 72,26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="84,86 110,86 122,104 110,122 84,122 72,104" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 regular hexagons (one on top and one on bottom)',
          },
          // 7: Pentagonal-based pyramid missing 2 triangles
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="110,36 138,56 127,90 93,90 82,56"/><polygon points="110,36 138,56 144,24"/><polygon points="127,90 93,90 110,122"/><polygon points="82,56 110,36 76,24"/></g>',
            sol: '<polygon points="138,56 127,90 162,84" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="93,90 82,56 58,84" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining 2 sides of the pentagon',
          },
          // 8: Triangular prism vertical strip
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="64" y="34" width="32" height="62"/><rect x="96" y="34" width="32" height="62"/><rect x="128" y="34" width="32" height="62"/></g>',
            sol: '<polygon points="96,34 128,34 112,8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="96,96 128,96 112,122" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on top and bottom of the middle rectangle',
          },
          // 9: Cuboid missing 1 face
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="40" y="48" width="28" height="34"/><rect x="68" y="48" width="52" height="34"/><rect x="68" y="20" width="52" height="28"/><rect x="68" y="82" width="52" height="28"/><rect x="120" y="48" width="28" height="34"/></g>',
            sol: '<rect x="148" y="48" width="52" height="34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 remaining large rectangular face on the right',
          },
          // 10: Cube missing 1 square (5 squares shown)
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="44" y="48" width="32" height="32"/><rect x="76" y="16" width="32" height="32"/><rect x="76" y="48" width="32" height="32"/><rect x="76" y="80" width="32" height="32"/><rect x="108" y="48" width="32" height="32"/></g>',
            sol: '<rect x="140" y="48" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 remaining square face on the right end',
          },
          // 11: Square-based pyramid missing 1 triangle
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 132,44 110,12"/><polygon points="88,88 132,88 110,120"/><polygon points="88,44 88,88 56,66"/></g>',
            sol: '<polygon points="132,44 132,88 164,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 triangle on the right side of the square base',
          },
          // 12: Hexagonal-based pyramid missing 2 triangles
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="94,40 126,40 142,66 126,92 94,92 78,66"/><polygon points="94,40 126,40 110,12"/><polygon points="126,40 142,66 164,42"/><polygon points="126,92 94,92 110,120"/><polygon points="78,66 94,40 56,42"/></g>',
            sol: '<polygon points="142,66 126,92 164,90" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="94,92 78,66 56,90" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining 2 lower sides of the hexagon',
          },
          // 13: Triangular prism missing 1 triangle
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="22" width="106" height="28"/><rect x="58" y="50" width="106" height="28"/><rect x="58" y="78" width="106" height="28"/><polygon points="58,50 58,78 30,64"/></g>',
            sol: '<polygon points="164,50 164,78 192,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 matching triangle on the right end',
          },
          // 14: Cuboid T-net missing 1 end
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="14" width="48" height="22"/><rect x="76" y="36" width="48" height="28"/><rect x="44" y="36" width="32" height="28"/><rect x="76" y="64" width="48" height="22"/><rect x="76" y="86" width="48" height="28"/></g>',
            sol: '<rect x="124" y="36" width="32" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 rectangular end face on the right side',
          },
          // 15: Cube Z-net missing 1 square
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="40" y="20" width="32" height="32"/><rect x="72" y="20" width="32" height="32"/><rect x="72" y="52" width="32" height="32"/><rect x="72" y="84" width="32" height="32"/><rect x="104" y="84" width="32" height="32"/></g>',
            sol: '<rect x="136" y="84" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 square face on the bottom-right end',
          },
        ];
        let n = nets[idx];
        if (!n) {
          const mkCells = (arr, ox, oy, sz) => arr.map(([c, r]) => `<rect x="${ox + c * sz}" y="${oy + r * sz}" width="${sz}" height="${sz}"/>`).join('');
          const cubeDef = (incC, solC, desc) => ({
            inc: `<g fill="#fff" stroke="#111" stroke-width="1.5">${mkCells(incC, 44, 18, 30)}</g>`,
            sol: `<g fill="#dcfce7" stroke="#16a34a" stroke-width="1.8">${mkCells(solC, 44, 18, 30)}</g>`,
            desc,
          });
          const extra = [
            // 16..25: 10 Cube incomplete nets
            cubeDef([[0,0],[0,1],[1,1],[2,1],[3,1]], [[0,2]], 'Draw 1 square face below the leftmost square'),
            cubeDef([[0,0],[0,1],[1,1],[2,1],[3,1]], [[1,2]], 'Draw 1 square face below the second square'),
            cubeDef([[0,0],[0,1],[1,1],[2,1],[3,1]], [[2,2]], 'Draw 1 square face below the third square'),
            cubeDef([[0,0],[0,1],[1,1],[2,1],[3,1]], [[3,2]], 'Draw 1 square face below the rightmost square'),
            cubeDef([[0,1],[1,1],[2,0],[2,1],[3,1]], [[2,2]], 'Draw 1 square face below the third square'),
            cubeDef([[0,1],[1,1],[2,1],[2,2],[3,1]], [[1,0]], 'Draw 1 square face above the second square'),
            cubeDef([[0,0],[1,0],[1,1],[2,1],[3,1]], [[2,2]], 'Draw 1 square face below the third square'),
            cubeDef([[0,0],[1,0],[1,1],[2,1],[2,2]], [[3,2]], 'Draw 1 square face to the right of the bottom square'),
            cubeDef([[0,1],[1,1],[2,1],[3,1]], [[0,0],[3,2]], 'Draw 2 square faces (one above the first square and one below the last)'),
            cubeDef([[0,0],[1,0],[1,1],[2,1]], [[2,2],[3,2]], 'Draw 2 square faces to complete the staircase cube net'),
            // 26..33: 8 Cuboid incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="30" y="48" width="44" height="34"/><rect x="74" y="48" width="28" height="34"/><rect x="102" y="48" width="44" height="34"/><rect x="146" y="48" width="28" height="34"/><rect x="30" y="20" width="44" height="28"/></g>',
              sol: '<rect x="30" y="82" width="44" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 matching rectangular end face below the first rectangle',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="30" y="48" width="44" height="34"/><rect x="74" y="48" width="28" height="34"/><rect x="102" y="48" width="44" height="34"/><rect x="146" y="48" width="28" height="34"/></g>',
              sol: '<rect x="30" y="20" width="44" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="102" y="82" width="44" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 rectangular end faces (one above and one below the wide faces)',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="14" width="48" height="22"/><rect x="76" y="36" width="48" height="30"/><rect x="76" y="66" width="48" height="22"/><rect x="76" y="88" width="48" height="30"/><rect x="124" y="36" width="22" height="30"/></g>',
              sol: '<rect x="54" y="36" width="22" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 rectangular end face on the left side',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="14" width="48" height="22"/><rect x="76" y="36" width="48" height="30"/><rect x="76" y="66" width="48" height="22"/><rect x="76" y="88" width="48" height="30"/></g>',
              sol: '<rect x="54" y="36" width="22" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="124" y="88" width="22" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 rectangular end faces on opposite sides of the vertical strip',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="44" y="46" width="26" height="38"/><rect x="70" y="46" width="48" height="38"/><rect x="70" y="20" width="48" height="26"/><rect x="70" y="84" width="48" height="26"/><rect x="118" y="46" width="26" height="38"/></g>',
              sol: '<rect x="144" y="46" width="48" height="38" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 large rectangular face on the far right',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="70" y="46" width="48" height="38"/><rect x="70" y="20" width="48" height="26"/><rect x="70" y="84" width="48" height="26"/><rect x="118" y="46" width="26" height="38"/><rect x="144" y="46" width="48" height="38"/></g>',
              sol: '<rect x="44" y="46" width="26" height="38" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 narrow rectangular face on the far left',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="44" y="46" width="26" height="38"/><rect x="70" y="46" width="48" height="38"/><rect x="70" y="84" width="48" height="26"/><rect x="118" y="46" width="26" height="38"/><rect x="144" y="46" width="48" height="38"/></g>',
              sol: '<rect x="70" y="20" width="48" height="26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 rectangular flap above the second face',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="44" y="46" width="26" height="38"/><rect x="70" y="46" width="48" height="38"/><rect x="70" y="20" width="48" height="26"/><rect x="118" y="46" width="26" height="38"/><rect x="144" y="46" width="48" height="38"/></g>',
              sol: '<rect x="144" y="84" width="48" height="26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 rectangular flap below the fourth face',
            },
            // 34..39: 6 Triangular prism incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="22" width="106" height="28"/><rect x="58" y="50" width="106" height="28"/><rect x="58" y="78" width="106" height="28"/><polygon points="164,50 164,78 192,64"/></g>',
              sol: '<polygon points="58,50 58,78 30,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 matching triangle on the left end of the middle rectangle',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="22" width="106" height="28"/><rect x="58" y="50" width="106" height="28"/><rect x="58" y="78" width="106" height="28"/><polygon points="58,22 58,50 30,36"/></g>',
              sol: '<polygon points="164,22 164,50 192,36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 matching triangle on the right end of the top rectangle',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="64" y="34" width="32" height="62"/><rect x="96" y="34" width="32" height="62"/><rect x="128" y="34" width="32" height="62"/><polygon points="96,34 128,34 112,8"/></g>',
              sol: '<polygon points="96,96 128,96 112,122" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 matching triangle on the bottom of the middle rectangle',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="64" y="34" width="32" height="62"/><rect x="96" y="34" width="32" height="62"/><rect x="128" y="34" width="32" height="62"/><polygon points="96,96 128,96 112,122"/></g>',
              sol: '<polygon points="96,34 128,34 112,8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 matching triangle on the top of the middle rectangle',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="22" width="106" height="28"/><rect x="58" y="50" width="106" height="28"/><polygon points="58,50 58,78 30,64"/><polygon points="164,50 164,78 192,64"/></g>',
              sol: '<rect x="58" y="78" width="106" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing rectangular face along the bottom edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="64" y="34" width="32" height="62"/><rect x="96" y="34" width="32" height="62"/><polygon points="96,34 128,34 112,8"/><polygon points="96,96 128,96 112,122"/></g>',
              sol: '<rect x="128" y="34" width="32" height="62" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing rectangular face on the right side',
            },
            // 40..45: 6 Square-based pyramid incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 88,88 56,66"/><polygon points="132,44 132,88 164,66"/></g>',
              sol: '<polygon points="88,44 132,44 110,12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="88,88 132,88 110,120" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 triangles on the top and bottom edges of the square base',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 132,44 110,12"/><polygon points="132,44 132,88 164,66"/></g>',
              sol: '<polygon points="88,44 88,88 56,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="88,88 132,88 110,120" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 triangles on the left and bottom edges of the square base',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,88 132,88 110,120"/><polygon points="88,44 88,88 56,66"/><polygon points="132,44 132,88 164,66"/></g>',
              sol: '<polygon points="88,44 132,44 110,12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 triangle on the top edge of the square base',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 132,44 110,12"/><polygon points="88,44 88,88 56,66"/><polygon points="132,44 132,88 164,66"/></g>',
              sol: '<polygon points="88,88 132,88 110,120" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 triangle on the bottom edge of the square base',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 132,44 110,12"/><polygon points="88,88 132,88 110,120"/><polygon points="132,44 132,88 164,66"/></g>',
              sol: '<polygon points="88,44 88,88 56,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 triangle on the left edge of the square base',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="84" y="76" width="40" height="40"/><polygon points="44,76 84,76 64,28"/><polygon points="84,76 124,76 104,28"/><polygon points="124,76 164,76 144,28"/></g>',
              sol: '<polygon points="164,76 144,28 184,28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 remaining triangular face to complete the 4 side faces',
            },
            // 46..49: 4 Triangular-based pyramid (Tetrahedron) incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="82,82 138,82 110,34"/><polygon points="82,82 138,82 110,126"/><polygon points="138,82 110,34 166,34"/></g>',
              sol: '<polygon points="82,82 110,34 54,34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 equilateral triangle on the upper-left edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="82,82 138,82 110,34"/><polygon points="82,82 138,82 110,126"/><polygon points="82,82 110,34 54,34"/></g>',
              sol: '<polygon points="138,82 110,34 166,34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 equilateral triangle on the upper-right edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="34,94 78,94 56,44"/><polygon points="78,94 56,44 100,44"/><polygon points="78,94 122,94 100,44"/></g>',
              sol: '<polygon points="122,94 100,44 144,44" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 triangle on the right end of the strip',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="82,50 138,50 110,98"/><polygon points="82,50 138,50 110,6"/></g>',
              sol: '<polygon points="82,50 110,98 54,98" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="138,50 110,98 166,98" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 equilateral triangles on the two lower sides of the centre triangle',
            },
            // 50..52: 3 Pentagonal prism incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="35" y="42" width="30" height="46"/><rect x="65" y="42" width="30" height="46"/><rect x="95" y="42" width="30" height="46"/><rect x="125" y="42" width="30" height="46"/><rect x="155" y="42" width="30" height="46"/><polygon points="95,42 125,42 134,20 110,6 86,20"/></g>',
              sol: '<polygon points="95,88 125,88 134,110 110,124 86,110" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 regular pentagon on the bottom edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="35" y="42" width="30" height="46"/><rect x="65" y="42" width="30" height="46"/><rect x="95" y="42" width="30" height="46"/><rect x="125" y="42" width="30" height="46"/><rect x="155" y="42" width="30" height="46"/><polygon points="95,88 125,88 134,110 110,124 86,110"/></g>',
              sol: '<polygon points="95,42 125,42 134,20 110,6 86,20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 regular pentagon on the top edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="35" y="42" width="30" height="46"/><rect x="65" y="42" width="30" height="46"/><rect x="95" y="42" width="30" height="46"/><rect x="125" y="42" width="30" height="46"/><polygon points="95,42 125,42 134,20 110,6 86,20"/><polygon points="95,88 125,88 134,110 110,124 86,110"/></g>',
              sol: '<rect x="155" y="42" width="30" height="46" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing rectangular side face on the right end',
            },
            // 53..55: 3 Hexagonal prism incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="32" y="44" width="26" height="42"/><rect x="58" y="44" width="26" height="42"/><rect x="84" y="44" width="26" height="42"/><rect x="110" y="44" width="26" height="42"/><rect x="136" y="44" width="26" height="42"/><rect x="162" y="44" width="26" height="42"/><polygon points="84,44 110,44 122,26 110,8 84,8 72,26"/></g>',
              sol: '<polygon points="84,86 110,86 122,104 110,122 84,122 72,104" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 regular hexagon on the bottom edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="32" y="44" width="26" height="42"/><rect x="58" y="44" width="26" height="42"/><rect x="84" y="44" width="26" height="42"/><rect x="110" y="44" width="26" height="42"/><rect x="136" y="44" width="26" height="42"/><rect x="162" y="44" width="26" height="42"/><polygon points="84,86 110,86 122,104 110,122 84,122 72,104"/></g>',
              sol: '<polygon points="84,44 110,44 122,26 110,8 84,8 72,26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 regular hexagon on the top edge',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="32" y="44" width="26" height="42"/><rect x="58" y="44" width="26" height="42"/><rect x="84" y="44" width="26" height="42"/><rect x="110" y="44" width="26" height="42"/><rect x="136" y="44" width="26" height="42"/><polygon points="84,44 110,44 122,26 110,8 84,8 72,26"/><polygon points="84,86 110,86 122,104 110,122 84,122 72,104"/></g>',
              sol: '<rect x="162" y="44" width="26" height="42" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing rectangular side face on the right end',
            },
            // 56..57: 2 Pentagonal-based pyramid incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="110,36 138,56 127,90 93,90 82,56"/><polygon points="110,36 138,56 144,24"/><polygon points="138,56 127,90 162,84"/><polygon points="93,90 82,56 58,84"/><polygon points="82,56 110,36 76,24"/></g>',
              sol: '<polygon points="127,90 93,90 110,122" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing triangle on the bottom edge of the pentagon',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="110,36 138,56 127,90 93,90 82,56"/><polygon points="138,56 127,90 162,84"/><polygon points="127,90 93,90 110,122"/><polygon points="93,90 82,56 58,84"/></g>',
              sol: '<polygon points="110,36 138,56 144,24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="82,56 110,36 76,24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 triangles on the upper two sides of the pentagon',
            },
            // 58..59: 2 Hexagonal-based pyramid incomplete nets
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="94,40 126,40 142,66 126,92 94,92 78,66"/><polygon points="94,40 126,40 110,12"/><polygon points="126,40 142,66 164,42"/><polygon points="142,66 126,92 164,90"/><polygon points="94,92 78,66 56,90"/><polygon points="78,66 94,40 56,42"/></g>',
              sol: '<polygon points="126,92 94,92 110,120" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 1 missing triangle on the bottom edge of the hexagon',
            },
            {
              inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="94,40 126,40 142,66 126,92 94,92 78,66"/><polygon points="126,40 142,66 164,42"/><polygon points="142,66 126,92 164,90"/><polygon points="94,92 78,66 56,90"/><polygon points="78,66 94,40 56,42"/></g>',
              sol: '<polygon points="94,40 126,40 110,12" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="126,92 94,92 110,120" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 triangles on the top and bottom edges of the hexagon',
            },
            // 60: Octagonal prism incomplete net (missing 2 octagons)
            {
              inc: `<g fill="#fff" stroke="#111" stroke-width="1.3">${Array.from({ length: 8 }, (_, i) => `<rect x="${30 + i * 20}" y="48" width="20" height="36"/>`).join('')}</g>`,
              sol: '<polygon points="100,48 120,48 134,34 134,20 120,6 100,6 86,20 86,34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="100,84 120,84 134,98 134,112 120,126 100,126 86,112 86,98" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
              desc: 'Draw 2 regular octagons (one on top and one on bottom)',
            },
          ];
          n = extra[idx - 16];
        }
        return {
          promptHtml: '<p class="q-text">(a) The following diagram is incomplete.</p>',
          diagramHtml: `<svg viewBox="0 0 220 132" width="220" height="132" aria-label="Incomplete net of ${solid}">${n.inc}</svg>
            <p class="q-text" style="text-align:left;margin-top:6px;">Complete the diagram to represent the net of a ${solid}. <i>(1 mark — describe/sketch &amp; check solution)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(b) How many edges does a ${solid} have? <i>(1 mark)</i></p>`,
          answer: { a: null, b: edges },
          solutionHtml: `<b>Answer: (a)</b> ${n.desc}.<br><svg viewBox="0 0 220 132" width="190" height="114" style="margin-top:4px;">${n.inc}${n.sol}</svg><br><b>(b) ${edges} edges</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Equilateral' }, { key: 'b', label: '(b) At least 1 line of symmetry' }],
      syllabusObj: [115, 116, 124],
      variants: [
        [[12,12,10,'iso'], [12,13,5,'rgt'], [12,12,12,'equ']],
        [[9,9,9,'equ'], [8,10,6,'rgt'], [9,9,6,'iso']],
        [[15,17,8,'rgt'], [14,14,14,'equ'], [14,14,9,'iso']],
        [[10,10,7,'iso'], [10,10,10,'equ'], [12,15,9,'rgt']],
        [[8,8,8,'equ'], [11,11,7,'iso'], [12,13,5,'rgt']],
        [[4,5,3,'rgt'], [7,7,5,'iso'], [7,7,7,'equ']],
        [[15,15,11,'iso'], [15,17,8,'rgt'], [15,15,15,'equ']],
        [[11,11,11,'equ'], [6,10,8,'rgt'], [11,11,8,'iso']],
        [[24,25,7,'rgt'], [13,13,13,'equ'], [13,13,9,'iso']],
        [[16,16,10,'iso'], [16,16,16,'equ'], [15,17,8,'rgt']],
        [[6,6,6,'equ'], [9,9,5,'iso'], [8,10,6,'rgt']],
        [[12,15,9,'rgt'], [10,10,6,'iso'], [10,10,10,'equ']],
        [[18,18,12,'iso'], [12,13,5,'rgt'], [18,18,18,'equ']],
        [[14,14,14,'equ'], [4,5,3,'rgt'], [14,14,10,'iso']],
        [[8,10,6,'rgt'], [20,20,20,'equ'], [20,20,14,'iso']],
        [[13,13,8,'iso'], [13,13,13,'equ'], [24,25,7,'rgt']],
        [[9,15,12,"rgt"],[14,14,15,"iso"],[11,11,11,"equ"]],
        [[21,21,21,"equ"],[16,16,20,"iso"],[3,5,4,"rgt"]],
        [[18,18,15,"iso"],[20,29,21,"rgt"],[23,23,23,"equ"]],
        [[24,24,24,"equ"],[5,13,12,"rgt"],[15,15,9,"iso"]],
        [[12,20,16,"rgt"],[12,12,12,"equ"],[7,7,10,"iso"]],
        [[13,13,13,"equ"],[8,10,6,"rgt"],[14,14,16,"iso"]],
        [[7,25,24,"rgt"],[14,14,14,"equ"],[23,23,15,"iso"]],
        [[22,22,19,"iso"],[12,20,16,"rgt"],[9,9,9,"equ"]],
        [[16,20,12,"rgt"],[16,16,21,"iso"],[24,24,24,"equ"]],
        [[8,10,6,"rgt"],[10,10,6,"iso"],[16,16,16,"equ"]],
        [[22,22,21,"iso"],[7,25,24,"rgt"],[16,16,16,"equ"]],
        [[22,22,8,"iso"],[14,14,14,"equ"],[8,17,15,"rgt"]],
        [[6,6,6,"equ"],[14,14,18,"iso"],[16,20,12,"rgt"]],
        [[14,14,6,"iso"],[4,5,3,"rgt"],[16,16,16,"equ"]],
        [[11,11,14,"iso"],[24,24,24,"equ"],[4,5,3,"rgt"]],
        [[10,26,24,"rgt"],[12,12,7,"iso"],[21,21,21,"equ"]],
        [[12,15,9,"rgt"],[13,13,13,"equ"],[20,20,17,"iso"]],
        [[12,20,16,"rgt"],[10,10,10,"equ"],[10,10,12,"iso"]],
        [[14,14,9,"iso"],[18,30,24,"rgt"],[7,7,7,"equ"]],
        [[4,5,3,"rgt"],[12,12,21,"iso"],[22,22,22,"equ"]],
        [[12,15,9,"rgt"],[8,8,9,"iso"],[8,8,8,"equ"]],
        [[24,25,7,"rgt"],[23,23,20,"iso"],[11,11,11,"equ"]],
        [[18,18,10,"iso"],[7,7,7,"equ"],[5,13,12,"rgt"]],
        [[9,9,9,"equ"],[14,14,18,"iso"],[21,29,20,"rgt"]],
        [[18,18,21,"iso"],[9,15,12,"rgt"],[16,16,16,"equ"]],
        [[15,15,8,"iso"],[11,11,11,"equ"],[24,25,7,"rgt"]],
        [[17,17,17,"equ"],[18,30,24,"rgt"],[6,6,9,"iso"]],
        [[15,15,15,"equ"],[22,22,17,"iso"],[5,13,12,"rgt"]],
        [[24,24,24,"equ"],[10,10,6,"iso"],[3,5,4,"rgt"]],
        [[11,11,20,"iso"],[20,20,20,"equ"],[12,13,5,"rgt"]],
        [[10,10,10,"equ"],[16,20,12,"rgt"],[24,24,7,"iso"]],
        [[20,25,15,"rgt"],[13,13,13,"equ"],[9,9,11,"iso"]],
        [[8,8,7,"iso"],[20,25,15,"rgt"],[18,18,18,"equ"]],
        [[12,12,7,"iso"],[17,17,17,"equ"],[16,20,12,"rgt"]],
        [[17,17,10,"iso"],[13,13,13,"equ"],[15,25,20,"rgt"]],
        [[7,7,6,"iso"],[22,22,22,"equ"],[24,25,7,"rgt"]],
        [[17,17,17,"equ"],[10,26,24,"rgt"],[10,10,14,"iso"]],
        [[21,21,6,"iso"],[9,9,9,"equ"],[4,5,3,"rgt"]],
        [[13,13,13,"equ"],[9,9,12,"iso"],[12,15,9,"rgt"]],
        [[40,41,9,"rgt"],[14,14,14,"equ"],[17,17,15,"iso"]],
        [[15,15,15,"equ"],[19,19,7,"iso"],[9,15,12,"rgt"]],
        [[7,25,24,"rgt"],[10,10,14,"iso"],[23,23,23,"equ"]],
        [[20,20,20,"equ"],[18,30,24,"rgt"],[11,11,17,"iso"]],
        [[21,29,20,"rgt"],[22,22,15,"iso"],[14,14,14,"equ"]],
        [[11,11,11,"equ"],[18,30,24,"rgt"],[15,15,19,"iso"]],
      ],
      render([p, q, r]) {
        const list = [['P', p], ['Q', q], ['R', r]];
        const eqLbl = list.find(([, t]) => t[3] === 'equ')[0];
        const symLbls = list.filter(([, t]) => t[3] !== 'rgt').map(([l]) => l);
        const drawTri = (lbl, [a, b, c, kind]) => {
          if (kind === 'rgt') {
            return `<svg viewBox="0 0 180 118" width="166" height="108" aria-label="Triangle ${lbl}">
              <polygon points="52,14 52,92 132,92" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="52" y="80" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="76" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
              <text x="45" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a} cm</text>
              <text x="104" y="48" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b} cm</text>
              <text x="92" y="109" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c} cm</text>
            </svg>`;
          }
          const topY = kind === 'iso' ? 12 : 20;
          const xL = kind === 'iso' ? 54 : 46, xR = kind === 'iso' ? 126 : 134;
          return `<svg viewBox="0 0 180 118" width="166" height="108" aria-label="Triangle ${lbl}">
            <polygon points="90,${topY} ${xL},94 ${xR},94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="90" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
            <text x="${xL - 4}" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a} cm</text>
            <text x="${xR + 4}" y="58" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b} cm</text>
            <text x="90" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c} cm</text>
          </svg>`;
        };
        const [s1, s2] = symLbls;
        return {
          promptHtml: '<p class="q-text">Three triangles, P, Q and R are shown below.</p>',
          diagramHtml: `<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">${drawTri('P', p)}${drawTri('Q', q)}${drawTri('R', r)}</div>
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Which of the triangles is equilateral? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Which of the triangles have AT LEAST ONE line of symmetry? <i>(2 marks)</i></p>`,
          answer: {
            a: [eqLbl, `Triangle ${eqLbl}`],
            b: [`${s1} and ${s2}`, `${s2} and ${s1}`, `${s1}, ${s2}`, `${s2}, ${s1}`, `${s1}${s2}`, `${s2}${s1}`, `${s1} & ${s2}`, `${s2} & ${s1}`],
          },
          solutionHtml: `<b>Answer: (a) ${eqLbl}, (b) ${s1} and ${s2}</b> — Triangle ${eqLbl} has all 3 sides equal (equilateral, 3 lines of symmetry). The isosceles triangle has 1 line of symmetry, while the scalene right-angled triangle has 0.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle type' },
        { key: 'b', label: '(b) Parallel sides' },
        { key: 'c', label: '(c) Diagonal line' },
      ],
      syllabusObj: [111, 128, 108],
      variants: [
        ['ABCD', 2, 'Acute', 0], ['ABCD', 1, 'Obtuse', 0], ['ABCD', 0, 'Right-angled', 0], ['ABCD', 3, 'Right-angled', 0],
        ['PQRS', 2, 'Acute', 1], ['PQRS', 1, 'Obtuse', 1], ['PQRS', 0, 'Right-angled', 1], ['PQRS', 3, 'Right-angled', 1],
        ['EFGH', 2, 'Acute', 2], ['EFGH', 1, 'Obtuse', 2], ['EFGH', 0, 'Right-angled', 2], ['EFGH', 3, 'Right-angled', 2],
        ['WXYZ', 2, 'Acute', 3], ['WXYZ', 1, 'Obtuse', 3], ['WXYZ', 0, 'Right-angled', 3], ['WXYZ', 3, 'Right-angled', 3],
        ["KLMN",0,"Right-angled",4], ["KLMN",1,"Right-angled",4],
        ["KLMN",2,"Acute",4], ["KLMN",3,"Obtuse",4],
        ["RSTU",0,"Acute",5], ["RSTU",1,"Obtuse",5],
        ["RSTU",2,"Right-angled",5], ["RSTU",3,"Right-angled",5],
        ["MNPQ",0,"Right-angled",6], ["MNPQ",1,"Right-angled",6],
        ["MNPQ",2,"Obtuse",6], ["MNPQ",3,"Acute",6],
        ["DEFG",0,"Obtuse",7], ["DEFG",1,"Acute",7],
        ["DEFG",2,"Right-angled",7], ["DEFG",3,"Right-angled",7],
        ["HJKL",0,"Right-angled",8], ["HJKL",1,"Obtuse",8],
        ["HJKL",2,"Acute",8], ["HJKL",3,"Right-angled",8],
        ["STUV",0,"Right-angled",9], ["STUV",1,"Obtuse",9],
        ["STUV",2,"Acute",9], ["STUV",3,"Right-angled",9],
        ["BCDE",0,"Right-angled",10], ["BCDE",1,"Obtuse",10],
        ["BCDE",2,"Acute",10], ["BCDE",3,"Right-angled",10],
        ["FGHI",0,"Right-angled",11], ["FGHI",1,"Obtuse",11],
        ["FGHI",2,"Acute",11], ["FGHI",3,"Right-angled",11],
        ["JKLM",0,"Obtuse",12], ["JKLM",1,"Obtuse",12],
        ["JKLM",2,"Acute",12], ["JKLM",3,"Acute",12],
        ["NPQR",0,"Obtuse",13], ["NPQR",1,"Obtuse",13],
        ["NPQR",2,"Acute",13], ["NPQR",3,"Acute",13],
        ["TUVW",0,"Acute",14], ["TUVW",1,"Obtuse",14],
        ["TUVW",2,"Obtuse",14], ["TUVW",3,"Acute",14],
        ["CDEF",0,"Obtuse",15],
      ],
      render([vNames, askIdx, angAns, orient]) {
        const [v0, v1, v2, v3] = vNames.split('');
        // 4 orientations of right trapezium on 8x5 grid (cell=28)
        const cell = 28, ox = 10, oy = 10, cols = 8, rows = 5;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.9"/>`;
        const layouts = [
          // 0: Original 2015 right-trapezium: A(1,1), B(5,1), C(7,4), D(1,4); parallel: AB & DC
          { pts: [[1,1],[5,1],[7,4],[1,4]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[10,14],[-12,14]] },
          // 1: Mirrored horizontally: P(7,1), Q(3,1), R(1,4), S(7,4); parallel: PQ & SR
          { pts: [[7,1],[3,1],[1,4],[7,4]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[10,-4],[-12,-4],[-12,14],[10,14]] },
          // 2: Upside down: E(1,4), F(5,4), G(7,1), H(1,1); parallel: EF & HG
          { pts: [[1,4],[5,4],[7,1],[1,1]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[-12,14],[8,14],[10,-4],[-12,-4]] },
          // 3: Upside down mirrored: W(7,4), X(3,4), Y(1,1), Z(7,1); parallel: WX & ZY
          { pts: [[7,4],[3,4],[1,1],[7,1]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[10,14],[-12,14],[-12,-4],[10,-4]] },
          // 4:
          { pts: [[2,1],[6,1],[6,4],[2,3]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
          // 5:
          { pts: [[2,1],[6,2],[6,4],[2,4]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
          // 6:
          { pts: [[1,1],[6,1],[6,3],[1,4]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
          // 7:
          { pts: [[1,2],[6,1],[6,4],[1,4]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
          // 8:
          { pts: [[1,1],[3,1],[7,4],[1,4]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[10,14],[-12,14]] },
          // 9:
          { pts: [[7,1],[5,1],[1,4],[7,4]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[10,-4],[-12,-4],[-12,14],[10,14]] },
          // 10:
          { pts: [[1,4],[4,4],[7,1],[1,1]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,14],[8,14],[10,-4],[-12,-4]] },
          // 11:
          { pts: [[7,4],[4,4],[1,1],[7,1]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[10,14],[-12,14],[-12,-4],[10,-4]] },
          // 12:
          { pts: [[2,1],[6,1],[7,4],[1,4]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-10,-4],[8,-4],[10,14],[-12,14]] },
          // 13:
          { pts: [[2,4],[6,4],[7,1],[1,1]], par: [vNames[0] + vNames[1], vNames[3] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-10,14],[8,14],[10,-4],[-12,-4]] },
          // 14:
          { pts: [[2,1],[6,2],[6,3],[2,4]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
          // 15:
          { pts: [[2,2],[6,1],[6,4],[2,3]], par: [vNames[0] + vNames[3], vNames[1] + vNames[2]], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[8,14],[-12,14]] },
        ];
        const L = layouts[orient];
        const pStr = L.pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const lbls = L.pts.map(([c, r], i) => `<text x="${ox + c * cell + L.lblOff[i][0]}" y="${oy + r * cell + L.lblOff[i][1]}" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vNames[i]}</text>`).join('');
        const [p1, p2] = L.par;
        const rev = (s) => s[1] + s[0];
        const parRe = new RegExp(`^(${p1}|${rev(p1)})\\s*(and|&|,|\\s)+\\s*(${p2}|${rev(p2)})$|^(${p2}|${rev(p2)})\\s*(and|&|,|\\s)+\\s*(${p1}|${rev(p1)})$`, 'i');
        const [d1, d2] = L.diags;
        const diagOpts = [d1, d2, rev(d1), rev(d2), new RegExp(`\\b(${d1}|${rev(d1)}|${d2}|${rev(d2)})\\b`, 'i')];
        const angOpts = angAns === 'Right-angled' ? ['Right-angled', 'Right', 'Right angle', 'Right-angle'] : [angAns];
        const diagSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="244" height="160" aria-label="Trapezium ${vNames}">
          <polygon points="${pStr}" fill="#4b5563"/>${grid}
          <polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.8"/>${lbls}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="210" height="138">
          <polygon points="${pStr}" fill="#e5e7eb"/>${grid}
          <polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.6"/>
          <line x1="${ox + L.pts[0][0] * cell}" y1="${oy + L.pts[0][1] * cell}" x2="${ox + L.pts[2][0] * cell}" y2="${oy + L.pts[2][1] * cell}" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="5,3"/>
          ${lbls}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following diagram shows a flat shaded shape, ${vNames}.</p>`,
          diagramHtml: `${diagSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Choose the word from the following list which BEST describes the angle at ${vNames[askIdx]}: <b>Acute</b> &nbsp;&bull;&nbsp; <b>Right-angled</b> &nbsp;&bull;&nbsp; <b>Obtuse</b> &nbsp;&bull;&nbsp; <b>Reflex</b> <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Identify the TWO sides of ${vNames} which are PARALLEL to each other (e.g. ${p1} and ${p2}). <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Name ONE diagonal line that divides ${vNames} into TWO triangles (e.g. ${d1} or ${d2}). <i>(1 mark)</i></p>`,
          answer: { a: angOpts, b: [`${p1} and ${p2}`, parRe], c: diagOpts },
          solutionHtml: `<b>Answer: (a) ${angAns}, (b) ${p1} and ${p2}, (c) Diagonal ${d1} or ${d2}</b>.<br>${solSvg}`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', unit: 'pupils',
      syllabusObj: [188, 189],
      variants: [
        [17, 18, 17, 21, 19], [15, 20, 18, 22, 18], [14, 16, 19, 17, 17], [20, 24, 21, 19, 22],
        [12, 15, 16, 14, 15], [18, 22, 20, 25, 21], [16, 19, 15, 20, 18], [22, 25, 23, 21, 24],
        [13, 17, 14, 18, 16], [19, 21, 18, 24, 20], [15, 18, 17, 16, 17], [21, 23, 19, 22, 21],
        [16, 14, 18, 20, 17], [24, 20, 22, 26, 23], [11, 14, 13, 15, 14], [18, 19, 21, 22, 20],
        [24,20,24,22,24], [23,27,26,24,26], [22,23,20,21,21], [14,10,10,14,13], [20,23,21,22,21],
        [28,23,29,29,27], [17,22,16,22,18], [23,24,21,18,20], [22,20,22,27,23], [26,19,23,26,22],
        [28,21,28,24,24], [24,23,25,20,24], [13,10,11,11,14], [25,25,26,27,26], [22,18,20,24,22],
        [20,24,26,22,23], [25,26,24,19,22], [21,22,25,20,24], [28,25,23,24,25], [19,15,12,19,16],
        [16,19,22,19,19], [23,25,23,23,24], [27,27,28,25,25], [21,19,21,24,23], [16,19,16,19,18],
        [11,13,14,17,14], [20,13,19,20,17], [24,25,25,26,22], [24,19,17,19,21], [26,26,25,21,25],
        [20,25,25,25,21], [29,21,28,24,25], [19,22,18,20,22], [23,22,24,20,21], [20,14,18,13,16],
        [12,19,13,15,15], [21,21,21,27,24], [31,28,31,23,27], [30,30,24,28,26], [13,11,16,10,13],
        [17,12,13,13,14], [23,23,31,31,27], [15,16,19,17,18], [24,19,26,25,23], [14,15,13,12,16],
      ],
      render([cJ, cL, cM, cN, mean]) {
        const tot = mean * 5;
        const known = cJ + cL + cM + cN;
        const ans = tot - known;
        return {
          promptHtml: `<p class="q-text">The following incomplete table shows the number of Standard 4 pupils in a school who qualified for the Mental Mathematics Competition.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Mathematics Competition</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Standard 4</th><th>Number of Pupils who Qualified</th></tr>
              <tr><td>4J</td><td>${cJ}</td></tr>
              <tr><td><b>4K</b></td><td><b>?</b></td></tr>
              <tr><td>4L</td><td>${cL}</td></tr>
              <tr><td>4M</td><td>${cM}</td></tr>
              <tr><td>4N</td><td>${cN}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">The mean number of pupils who qualified from Standard 4 is ${mean}. How many pupils qualified from Standard 4K?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pupils</b> — Total for 5 classes = ${mean} &times; 5 = ${tot}. Sum of 4 known classes = ${cJ} + ${cL} + ${cM} + ${cN} = ${known}. Standard 4K = ${tot} &minus; ${known} = <b>${ans} pupils</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Suri\'s total', unit: 'points' },
        { key: 'bs', label: '(b) Stripes strikes' },
        { key: 'bs_pts', label: '(b) Stripes score', unit: 'points' },
        { key: 'bb', label: '(b) Black strikes' },
        { key: 'bb_pts', label: '(b) Black score', unit: 'points' },
        { key: 'c', label: '(c) Lowest possible score', unit: 'points' },
      ],
      syllabusObj: [25, 31],
      variants: [
        // [pS, pD, pB, suriS, suriD, suriB, maliS, maliD, maliB] (total strikes = 6)
        [10, 20, 30, 2, 3, 1, 1, 1, 4],
        [10, 20, 30, 3, 2, 1, 2, 1, 3],
        [10, 20, 30, 1, 3, 2, 3, 1, 2],
        [10, 20, 30, 2, 2, 2, 1, 2, 3],
        [5, 10, 15, 2, 3, 1, 1, 1, 4],
        [5, 10, 15, 1, 2, 3, 2, 1, 3],
        [10, 15, 25, 2, 2, 2, 1, 2, 3],
        [10, 25, 40, 3, 2, 1, 2, 1, 3],
        [5, 15, 25, 2, 3, 1, 1, 2, 3],
        [20, 30, 40, 2, 1, 3, 3, 1, 2],
        [10, 20, 40, 3, 1, 2, 2, 1, 3],
        [5, 15, 20, 1, 3, 2, 2, 2, 2],
        [10, 30, 50, 2, 2, 2, 1, 1, 4],
        [15, 25, 35, 3, 2, 1, 2, 1, 3],
        [10, 20, 30, 4, 1, 1, 2, 2, 2],
        [5, 10, 20, 2, 3, 1, 1, 2, 3],
        [20,30,40,1,4,1,3,1,2], [15,30,45,3,1,2,1,3,2], [5,15,25,1,2,3,3,2,1],
        [5,20,30,1,4,1,1,2,3], [10,30,50,3,1,2,1,1,4], [10,15,25,1,1,4,1,2,3],
        [5,15,25,1,3,2,1,4,1], [5,20,30,2,2,2,1,4,1], [10,20,30,4,1,1,2,1,3],
        [10,15,25,1,2,3,1,4,1], [5,15,20,1,2,3,1,3,2], [10,20,40,2,2,2,4,1,1],
        [10,25,35,2,1,3,3,1,2], [15,30,45,1,1,4,3,1,2], [15,30,45,2,2,2,4,1,1],
        [25,40,50,1,3,2,2,2,2], [5,10,15,4,1,1,3,1,2], [5,10,25,2,3,1,3,1,2],
        [25,40,50,3,1,2,1,1,4], [15,25,35,3,2,1,1,3,2], [5,15,25,1,1,4,2,2,2],
        [15,30,45,2,1,3,4,1,1], [20,40,60,1,3,2,2,1,3], [5,15,25,1,2,3,1,4,1],
        [5,15,20,1,2,3,1,1,4], [10,25,35,3,2,1,1,3,2], [5,15,20,1,1,4,3,2,1],
        [5,10,25,2,1,3,1,4,1], [10,15,25,3,2,1,1,1,4], [15,30,45,2,3,1,4,1,1],
        [10,20,40,4,1,1,3,1,2], [5,15,25,2,2,2,2,3,1], [20,35,50,2,2,2,2,3,1],
        [20,40,60,3,1,2,1,4,1], [20,40,60,3,1,2,1,2,3], [10,25,40,2,3,1,1,3,2],
        [15,25,35,3,1,2,1,1,4], [15,25,35,4,1,1,1,4,1], [10,15,30,1,1,4,3,1,2],
        [5,10,25,3,1,2,1,1,4], [10,25,40,1,3,2,1,1,4], [5,20,30,4,1,1,1,2,3],
        [5,10,20,2,2,2,1,1,4], [20,35,50,2,2,2,1,4,1], [25,40,50,1,3,2,2,3,1],
      ],
      render([pS, pD, pB, sS, sD, sB, mS, mD, mB]) {
        const words = ['zero', 'one', 'two', 'three', 'four', 'five'];
        const suriTot = sS * pS + sD * pD + sB * pB;
        const mS_pts = mS * pS, mD_pts = mD * pD, mB_pts = mB * pB;
        const maliTot = mS_pts + mD_pts + mB_pts;
        const lowest = 4 * pS + 1 * pD + 1 * pB;
        const svg = `<svg viewBox="0 0 285 112" width="280" height="110" aria-label="Dartboard">
          <defs>
            <pattern id="d-str" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#444" stroke-width="2"/>
            </pattern>
            <pattern id="d-dot" width="7" height="7" patternUnits="userSpaceOnUse">
              <circle cx="3.5" cy="3.5" r="1.5" fill="#111"/>
            </pattern>
          </defs>
          <circle cx="58" cy="56" r="50" fill="url(#d-str)" stroke="#111" stroke-width="1.5"/>
          <circle cx="58" cy="56" r="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="58" cy="56" r="32" fill="url(#d-dot)" stroke="#111" stroke-width="1.3"/>
          <circle cx="58" cy="56" r="13" fill="#111"/>
          <text x="128" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stripes = ${pS} points</text>
          <text x="128" y="60" font-family="Times New Roman, serif" font-size="14" font-weight="700">Dots = ${pD} points</text>
          <text x="128" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">Black = ${pB} points</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Suri and Mali played a game of darts. Each made six strikes. The following diagram shows the number of points earned for striking the patterns on the dart board.</p>',
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Suri made ${words[sS]} strike${sS > 1 ? 's' : ''} on stripes, ${words[sD]} on dots and ${words[sB]} on black. What is her TOTAL score? <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:8px;">(b) Mali scored ${maliTot} points by striking each pattern AT LEAST ONCE. Complete the following score sheet to show how she scored ${maliTot} points. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:72%;margin-top:6px;">
              <tr><th>Pattern</th><th>Number of Strikes</th><th>Score</th></tr>
              <tr><td>Stripes</td><td>______</td><td>______</td></tr>
              <tr><td>Dots</td><td>${mD}</td><td>${mD_pts}</td></tr>
              <tr><td>Black</td><td>______</td><td>______</td></tr>
              <tr><td><b>Total</b></td><td><b>6</b></td><td><b>${maliTot}</b></td></tr>
            </table>
            <p class="q-text" style="text-align:left;margin-top:8px;">(c) What is the LOWEST score possible if in the six strikes, a player hits EACH pattern at LEAST ONCE? <i>(1 mark)</i></p>`,
          answer: { a: suriTot, bs: mS, bs_pts: mS_pts, bb: mB, bb_pts: mB_pts, c: lowest },
          solutionHtml: `<b>Answer: (a) ${suriTot} pts; (b) Stripes: ${mS} (${mS_pts} pts), Black: ${mB} (${mB_pts} pts); (c) ${lowest} pts</b> — (a) ${sS}&times;${pS} + ${sD}&times;${pD} + ${sB}&times;${pB} = ${suriTot}. (b) Remaining ${6 - mD} strikes must total ${maliTot - mD_pts} pts &rarr; ${mS} Stripes + ${mB} Black. (c) 4 Stripes + 1 Dots + 1 Black = ${lowest}.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Square numbers' },
        { key: 'b', label: '(b) Square root' },
        { key: 'c', label: '(c) Two numbers' },
      ],
      syllabusObj: [11, 12, 13, 37],
      variants: [
        // [boxNums(6), sq1, sq2, sqrtBase, prodTargetBase, p1, p2]
        // Ensure ONLY sq1, sq2 in box are squares; ONLY p1*p2 === prodTargetBase^2!
        [[6, 36, 11, 21, 49, 24], 36, 49, 11, 12, 6, 24],
        [[5, 25, 13, 18, 64, 20], 25, 64, 13, 10, 5, 20],
        [[3, 16, 7, 15, 81, 12], 16, 81, 7, 6, 3, 12],
        [[8, 36, 14, 22, 100, 18], 36, 100, 14, 12, 8, 18],
        [[2, 49, 10, 14, 64, 32], 49, 64, 10, 8, 2, 32],
        [[6, 25, 15, 19, 121, 54], 25, 121, 15, 18, 6, 54],
        [[3, 64, 12, 17, 144, 27], 64, 144, 12, 9, 3, 27],
        [[5, 16, 8, 13, 49, 45], 16, 49, 8, 15, 5, 45],
        [[2, 81, 11, 23, 100, 50], 81, 100, 11, 10, 2, 50],
        [[6, 49, 13, 17, 121, 24], 49, 121, 13, 12, 6, 24],
        [[8, 25, 12, 21, 144, 32], 25, 144, 12, 16, 8, 32],
        [[3, 36, 10, 19, 81, 48], 36, 81, 10, 12, 3, 48],
        [[2, 16, 7, 15, 121, 18], 16, 121, 7, 6, 2, 18],
        [[5, 64, 14, 26, 81, 20], 64, 81, 14, 10, 5, 20],
        [[7, 36, 13, 19, 100, 28], 36, 100, 13, 14, 7, 28],
        [[2, 25, 6, 11, 49, 32], 25, 49, 6, 8, 2, 32],
        [[6,36,20,44,100,24],36,100,20,12,6,24], [[3,64,20,44,144,12],64,144,20,6,3,12],
        [[3,49,10,44,64,27],49,64,10,9,3,27], [[2,16,19,37,36,18],16,36,19,6,2,18],
        [[2,36,6,37,144,32],36,144,6,8,2,32], [[2,49,12,34,121,72],49,121,12,12,2,72],
        [[5,36,14,44,144,45],36,144,14,15,5,45], [[3,49,17,26,81,27],49,81,17,9,3,27],
        [[7,25,18,38,81,28],25,81,18,14,7,28], [[7,16,17,43,121,28],16,121,17,14,7,28],
        [[8,64,7,34,100,50],64,100,7,20,8,50], [[7,16,18,24,169,28],16,169,18,14,7,28],
        [[5,36,19,12,100,80],36,100,19,20,5,80], [[5,121,19,41,144,80],121,144,19,20,5,80],
        [[7,16,18,32,121,28],16,121,18,14,7,28], [[8,49,14,22,144,32],49,144,14,16,8,32],
        [[8,36,6,21,64,18],36,64,6,12,8,18], [[6,64,13,11,81,54],64,81,13,18,6,54],
        [[3,25,7,17,121,27],25,121,7,9,3,27], [[3,49,20,22,81,12],49,81,20,6,3,12],
        [[8,81,10,34,121,50],81,121,10,20,8,50], [[3,64,20,37,121,12],64,121,20,6,3,12],
        [[2,16,17,45,144,32],16,144,17,8,2,32], [[3,121,7,35,144,27],121,144,7,9,3,27],
        [[7,121,8,41,144,28],121,144,8,14,7,28], [[2,49,12,14,64,32],49,64,12,8,2,32],
        [[5,81,17,33,169,20],81,169,17,10,5,20], [[3,49,17,39,100,27],49,100,17,9,3,27],
        [[5,81,17,19,100,45],81,100,17,15,5,45], [[8,49,19,39,100,32],49,100,19,16,8,32],
        [[3,100,6,34,121,27],100,121,6,9,3,27], [[3,81,6,18,169,12],81,169,6,6,3,12],
        [[12,36,18,37,49,27],36,49,18,18,12,27], [[8,36,17,28,49,32],36,49,17,16,8,32],
        [[3,25,17,19,121,75],25,121,17,15,3,75], [[10,64,19,29,100,40],64,100,19,20,10,40],
        [[3,36,18,28,81,75],36,81,18,15,3,75], [[2,144,12,27,169,18],144,169,12,6,2,18],
        [[3,25,7,26,121,27],25,121,7,9,3,27], [[5,36,19,35,144,20],36,144,19,10,5,20],
        [[7,16,6,24,121,28],16,121,6,14,7,28], [[6,16,10,44,169,54],16,169,10,18,6,54],
        [[2,36,11,20,49,32],36,49,11,8,2,32], [[3,25,8,23,81,27],25,81,8,9,3,27],
        [[3,81,8,35,144,27],81,144,8,9,3,27],
      ],
      render([box, sq1, sq2, rb, pb, p1, p2]) {
        const pairRe = (x, y) => new RegExp(`^(${x}\\s*(and|&|,|\\s)+\\s*${y}|${y}\\s*(and|&|,|\\s)+\\s*${x})$`, 'i');
        return {
          promptHtml: `<p class="q-text">Use the numbers given in the box below to complete the statements which follow.</p>
            <div style="border:1.4px solid #111;width:190px;margin:10px auto;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center;font-weight:700;font-size:15.5px;">
              ${box.map((n) => `<span>${n}</span>`).join('')}
            </div>
            <p class="q-text" style="margin-top:8px;">(a) The SQUARE numbers in the box are ____________. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) The SQUARE ROOT of ${rb * rb} is ____________. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(c) The TWO numbers which have a product that is equal to the SQUARE of ${pb} are ______ and ______. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: [`${sq1} and ${sq2}`, pairRe(sq1, sq2)],
            b: rb,
            c: [`${p1} and ${p2}`, pairRe(p1, p2)],
          },
          solutionHtml: `<b>Answer: (a) ${sq1} and ${sq2}; (b) ${rb}; (c) ${p1} and ${p2}</b> — (a) ${Math.sqrt(sq1)}&sup2; = ${sq1} and ${Math.sqrt(sq2)}&sup2; = ${sq2}. (b) &radic;${rb * rb} = ${rb}. (c) ${pb}&sup2; = ${pb * pb} = ${p1} &times; ${p2}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'weeks' },
        { key: 'b', label: '(b)', unit: '%' },
        { key: 'c', label: '(c) Least number of bills', unit: 'bills' },
      ],
      syllabusObj: [15, 24, 90, 96],
      variants: [
        // [name, weekly, price, paid, item] (paid >= 200, (price-paid)/price*100 integer, paid multiple of 10)
        ['Akil', 50, 500, 400, 'roller skates'],
        ['Maya', 40, 400, 320, 'bicycle'],
        ['Devon', 60, 600, 480, 'skateboard'],
        ['Priya', 50, 500, 350, 'guitar'],
        ['Tariq', 80, 800, 640, 'tablet'],
        ['Nadia', 40, 400, 300, 'camera'],
        ['Kyle', 50, 600, 450, 'scooter'],
        ['Zara', 25, 300, 240, 'headphones'],
        ['Liam', 100, 800, 600, 'drum kit'],
        ['Asha', 50, 400, 360, 'roller blades'],
        ['Rohan', 60, 600, 510, 'cricket bat'],
        ['Sonia', 50, 500, 450, 'violin'],
        ['Andre', 40, 400, 280, 'keyboard'],
        ['Alana', 80, 800, 720, 'sewing machine'],
        ['Marcus', 50, 700, 560, 'gaming chair'],
        ['Krystal', 60, 600, 420, 'art easel'],
        ["Tyson",35,700,595,"roller skates"], ["Brian",80,1200,900,"bicycle"],
        ["Akil",30,300,255,"skateboard"], ["Kieran",60,1200,960,"guitar"],
        ["Nikhil",60,1200,1020,"tablet"], ["Malik",150,900,765,"camera"],
        ["Caleb",100,600,480,"scooter"], ["Vishal",80,400,320,"headphones"],
        ["Damian",50,500,425,"drum kit"], ["Aaron",50,800,640,"roller blades"],
        ["Jared",50,400,260,"cricket bat"], ["Suresh",50,800,680,"violin"],
        ["Micah",25,400,320,"keyboard"], ["Keshav",100,500,400,"sewing machine"],
        ["Dillon",100,1200,840,"gaming chair"], ["Brandon",120,600,450,"art easel"],
        ["Jermaine",80,1200,900,"telescope"], ["Anil",50,800,520,"smartwatch"],
        ["Nigel",25,300,225,"speaker"], ["Rajiv",20,400,360,"backpack"],
        ["Trevor",80,1200,960,"tent"], ["Stefon",80,400,360,"fishing rod"],
        ["Nolan",100,1200,1080,"chess table"], ["Kareem",60,600,510,"desk lamp"],
        ["Gavin",120,600,420,"helmet"], ["Isaiah",25,400,340,"football boots"],
        ["Adrian",50,500,325,"surfboard"], ["Colin",80,400,260,"microscope"],
        ["Vikas",25,400,300,"ukulele"], ["Tristan",70,700,455,"printer"],
        ["Darryl",50,600,510,"bookcase"], ["Emil",50,1000,850,"suitcase"],
        ["Maya",80,400,260,"toolbox"], ["Priya",20,300,240,"roller skates"],
        ["Nadia",80,400,280,"bicycle"], ["Asha",150,1200,1020,"skateboard"],
        ["Zara",60,300,255,"guitar"], ["Krystal",120,1200,960,"tablet"],
        ["Sonia",90,900,675,"camera"], ["Alana",120,600,510,"scooter"],
        ["Maria",100,500,400,"headphones"], ["Kendra",70,700,525,"drum kit"],
        ["Tasha",75,600,390,"roller blades"], ["Nalini",70,700,490,"cricket bat"],
        ["Rhea",100,800,600,"violin"],
      ],
      render([name, weekly, price, paid, item]) {
        // Wait: ensure paid ends in 0 or 5 for $1=5 bills! For v15 (432), let's compute exact $1 bills dynamically!
        const oneBills = (paid % 10 === 0) ? 5 : (paid % 5 === 0 ? 5 : paid % 5);
        const weeks = price / weekly;
        const pctDisc = Math.round(((price - paid) / price) * 100);
        // Must include >=1 of each of $100, $50, $20, $10, $5, and exact `oneBills` of $1
        const base = 100 + 50 + 20 + 10 + 5 + oneBills;
        let rem = paid - base;
        const add100 = Math.floor(rem / 100); rem %= 100;
        const add50 = Math.floor(rem / 50); rem %= 50;
        const add20 = Math.floor(rem / 20); rem %= 20;
        const add10 = Math.floor(rem / 10); rem %= 10;
        const add5 = Math.floor(rem / 5); rem %= 5;
        const counts = [1 + add100, 1 + add50, 1 + add20, 1 + add10, 1 + add5, oneBills];
        const leastBills = counts.reduce((a, b) => a + b, 0);
        const svg = `<svg viewBox="0 0 210 92" width="205" height="90" aria-label="Price tag for ${item}">
          <rect x="74" y="6" width="62" height="24" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="105" y="23" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">$${price}</text>
          <path d="M36,34 L62,34 L66,56 L96,62 L96,72 L34,72 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="48" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <circle cx="82" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <path d="M122,34 L148,34 L152,56 L182,62 L182,72 L120,72 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="134" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <circle cx="168" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <text x="105" y="91" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${item.toUpperCase()}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} saved $${weekly} at the end of each week to buy the ${item} shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) How many weeks did it take to save $${price}? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(b) ${name} paid in cash and received a discount. After discount, ${name} paid $${paid}. What was the percentage discount received? <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(c) ${name} paid the cashier the EXACT $${paid} which included ONE or more of EACH bill. Complete the table below to find the LEAST number of bills given to the cashier. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:90%;margin-top:6px;">
              <tr><th>Bill</th><th>$100</th><th>$50</th><th>$20</th><th>$10</th><th>$5</th><th>$1</th></tr>
              <tr><td><b>Number of Bills</b></td><td></td><td></td><td></td><td></td><td></td><td>${oneBills}</td></tr>
            </table>`,
          answer: { a: weeks, b: pctDisc, c: leastBills },
          solutionHtml: `<b>Answer: (a) ${weeks} weeks; (b) ${pctDisc}%; (c) ${leastBills} bills</b> — (a) $${price} &divide; $${weekly} = ${weeks}. (b) Discount = $${price - paid}; (${price - paid}/${price}) &times; 100% = ${pctDisc}%. (c) Bills [$100, $50, $20, $10, $5, $1] = [${counts.join(', ')}] &rarr; sum = $${paid} using <b>${leastBills} bills</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length of field', unit: 'm' },
        { key: 'b', label: '(b) Width of field', unit: 'm' },
        { key: 'c', label: '(c) Area of short mat', unit: 'm²' },
        { key: 'd', label: '(d) Short mats needed', unit: 'short mats' },
      ],
      syllabusObj: [137, 150, 153, 154],
      variants: [
        // [nL, nS, lenL, lenS, matW]
        [3, 3, 4, 2, 0.5], [4, 3, 4, 2, 0.5], [3, 4, 4, 2, 0.5], [4, 2, 5, 3, 0.5],
        [3, 3, 6, 3, 0.5], [5, 3, 4, 2, 0.5], [4, 4, 3, 2, 0.5], [3, 2, 6, 4, 0.5],
        [4, 3, 5, 2, 0.5], [3, 3, 4, 3, 1.0], [5, 2, 4, 3, 0.5], [4, 4, 5, 2, 0.5],
        [3, 4, 6, 2, 1.0], [5, 3, 3, 2, 0.5], [4, 3, 6, 2, 0.5], [3, 2, 8, 4, 1.0],
        [3,4,5,4,0.5], [4,4,7,4,1], [6,2,8,3,0.5], [6,5,10,5,1], [5,3,6,2,1],
        [6,2,8,5,1], [6,4,8,4,0.5], [4,5,4,3,0.5], [3,3,3,2,1], [4,2,5,4,1],
        [4,4,7,4,0.5], [3,2,5,4,1], [5,3,8,5,0.5], [2,4,5,4,0.5], [5,4,5,2,0.5],
        [2,3,5,4,0.5], [5,5,6,4,1], [3,4,4,2,1], [3,3,9,5,0.5], [5,4,3,2,1],
        [3,2,9,4,0.5], [6,2,7,3,0.5], [5,4,4,3,1], [5,2,6,5,0.5], [3,2,6,2,0.5],
        [6,5,7,5,0.5], [4,3,7,5,1], [2,5,4,3,0.5], [6,2,4,2,0.5], [6,5,6,3,0.5],
        [5,3,6,4,0.5], [4,5,3,2,1], [3,3,5,2,1], [3,2,8,3,1], [5,2,8,5,1],
        [6,4,7,2,1], [2,5,5,2,0.5], [5,5,6,5,0.5], [5,4,3,2,0.5], [6,3,10,5,0.5],
        [4,5,10,5,0.5], [2,3,6,3,0.5], [6,2,7,3,1], [3,2,6,4,1], [5,5,4,3,0.5],
      ],
      render([nL, nS, lenL, lenS, matW]) {
        const fieldL = nL * lenL;
        const fieldW = nS * lenS;
        const shortA = Number((lenS * matW).toFixed(2));
        const fieldA = fieldL * fieldW;
        const mats = Math.round(fieldA / shortA);
        const bw = 38, bh = 16, sw = 18, sh = 24;
        const fx = 52, fy = 26, fw = nL * bw, fh = nS * sh;
        let matsSvg = `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 0; i < nL; i++) {
          matsSvg += `<rect x="${fx + i * bw}" y="${fy - bh}" width="${bw}" height="${bh}" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + (i + 0.5) * bw}" y="${fy - 3}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L</text>
            <rect x="${fx + i * bw}" y="${fy + fh}" width="${bw}" height="${bh}" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + (i + 0.5) * bw}" y="${fy + fh + 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L</text>`;
        }
        for (let j = 0; j < nS; j++) {
          matsSvg += `<rect x="${fx - sw}" y="${fy + j * sh}" width="${sw}" height="${sh}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${fx - sw / 2}" y="${fy + (j + 0.5) * sh + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">S</text>
            <rect x="${fx + fw}" y="${fy + j * sh}" width="${sw}" height="${sh}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + fw + sw / 2}" y="${fy + (j + 0.5) * sh + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">S</text>`;
        }
        const svg = `<svg viewBox="0 0 ${fx + fw + sw + 24} ${fy + fh + bh + 66}" width="315" height="${fy + fh + bh + 62}" aria-label="Playing field bordered by mats">
          ${matsSvg}
          <text x="${fx - sw - 6}" y="${fy + sh / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lenS} m</text>
          <text x="58" y="${fy + fh + bh + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Long mat, L</text>
          <rect x="34" y="${fy + fh + bh + 28}" width="48" height="14" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <text x="88" y="${fy + fh + bh + 39}" font-family="Times New Roman, serif" font-size="12" font-weight="700">${matW} m</text>
          <text x="58" y="${fy + fh + bh + 54}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lenL} m</text>
          <text x="195" y="${fy + fh + bh + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Short mat, S</text>
          <rect x="178" y="${fy + fh + bh + 28}" width="26" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="209" y="${fy + fh + bh + 39}" font-family="Times New Roman, serif" font-size="12" font-weight="700">${matW} m</text>
          <text x="191" y="${fy + fh + bh + 54}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lenS} m</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The following diagram shows the number of long mats (L) and short mats (S) arranged around a rectangular playing field. The length and width, in metres, of each type of rectangular mat are shown below.</p>',
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">Calculate:</p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(a) The length of the playing field <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) The width of the playing field <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) The area of a short mat <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(d) The number of short mats that would be needed to cover the area of the playing field COMPLETELY <i>(2 marks)</i></p>`,
          answer: { a: fieldL, b: fieldW, c: shortA, d: mats },
          solutionHtml: `<b>Answer: (a) ${fieldL} m; (b) ${fieldW} m; (c) ${shortA} m&sup2;; (d) ${mats} short mats</b> — (a) ${nL} &times; ${lenL} = ${fieldL} m. (b) ${nS} &times; ${lenS} = ${fieldW} m. (c) ${lenS} &times; ${matW} = ${shortA} m&sup2;. (d) Field area = ${fieldL} &times; ${fieldW} = ${fieldA} m&sup2;; ${fieldA} &divide; ${shortA} = <b>${mats}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Triangle type' },
        { key: 'b', label: '(b) Type of movement' },
        { key: 'c', label: '(c) Full description' },
        { key: 'd', label: '(d) Position of Q\' (self-check)' },
      ],
      syllabusObj: [115, 116, 126, 127],
      variants: [
        // [P, Q, R, rotDeg(90|-90|180), triType] on 9x9 grid (cols 0..9, rows 0..9)
        [[5,3], [8,3], [9,1], 90, 'Scalene'],
        [[4,4], [7,4], [8,2], 90, 'Scalene'],
        [[5,5], [8,5], [9,3], -90, 'Scalene'],
        [[4,5], [7,5], [7,3], 90, 'Right-angled'],
        [[5,5], [8,5], [8,3], -90, 'Right-angled'],
        [[4,4], [8,4], [6,1], 90, 'Isosceles'],
        [[5,5], [9,5], [7,2], -90, 'Isosceles'],
        [[5,4], [8,4], [9,2], 180, 'Scalene'],
        [[4,4], [8,4], [8,2], 90, 'Right-angled'],
        [[5,5], [9,5], [9,3], -90, 'Right-angled'],
        [[4,4], [7,4], [5,1], 90, 'Scalene'],
        [[5,4], [9,4], [7,1], 180, 'Isosceles'],
        [[4,5], [8,5], [6,2], 90, 'Isosceles'],
        [[5,5], [8,5], [7,2], -90, 'Scalene'],
        [[4,4], [7,4], [7,2], 180, 'Right-angled'],
        [[4,3], [7,3], [8,1], 90, 'Scalene'],
        [[6,6],[8,6],[7,3],-90,"Isosceles"], [[3,5],[5,5],[3,4],180,"Right-angled"],
        [[5,5],[8,5],[5,4],180,"Right-angled"], [[3,6],[7,7],[3,4],-90,"Scalene"],
        [[6,5],[8,4],[7,3],-90,"Isosceles"], [[4,6],[6,5],[6,4],180,"Scalene"],
        [[4,4],[7,3],[8,1],90,"Scalene"], [[4,6],[7,6],[8,5],-90,"Scalene"],
        [[4,6],[7,5],[5,5],180,"Scalene"], [[4,5],[7,5],[8,3],-90,"Scalene"],
        [[5,4],[8,4],[8,2],90,"Right-angled"], [[5,5],[8,5],[8,4],180,"Right-angled"],
        [[4,6],[7,7],[8,3],-90,"Scalene"], [[3,6],[7,6],[5,5],-90,"Isosceles"],
        [[6,6],[8,7],[7,5],-90,"Isosceles"], [[3,6],[5,6],[4,4],-90,"Isosceles"],
        [[4,4],[7,3],[7,1],90,"Scalene"], [[4,4],[7,3],[4,2],90,"Isosceles"],
        [[3,5],[5,4],[5,2],90,"Scalene"], [[3,4],[6,4],[3,3],90,"Right-angled"],
        [[5,3],[7,2],[6,1],90,"Isosceles"], [[4,4],[6,4],[5,1],180,"Isosceles"],
        [[3,4],[5,3],[5,1],180,"Scalene"], [[5,4],[8,4],[6,3],90,"Scalene"],
        [[4,6],[8,6],[4,5],-90,"Right-angled"], [[5,4],[8,4],[8,3],180,"Right-angled"],
        [[4,5],[6,5],[7,4],90,"Scalene"], [[6,6],[8,6],[7,4],180,"Isosceles"],
        [[3,5],[7,5],[7,4],-90,"Right-angled"], [[4,5],[8,5],[7,2],-90,"Scalene"],
        [[4,5],[6,6],[7,3],180,"Scalene"], [[5,4],[8,4],[5,3],90,"Right-angled"],
        [[3,5],[6,5],[7,4],-90,"Scalene"], [[5,6],[8,6],[6,4],-90,"Scalene"],
        [[6,3],[8,2],[8,1],180,"Scalene"], [[3,3],[6,3],[4,1],90,"Scalene"],
        [[4,5],[8,4],[6,2],-90,"Scalene"], [[5,4],[7,4],[8,1],180,"Scalene"],
        [[5,6],[8,6],[8,4],-90,"Right-angled"], [[4,4],[6,4],[7,2],-90,"Scalene"],
        [[3,5],[6,5],[4,3],-90,"Scalene"], [[4,3],[6,3],[6,2],90,"Right-angled"],
        [[5,6],[7,7],[7,5],90,"Isosceles"], [[5,6],[8,5],[8,4],-90,"Scalene"],
        [[4,4],[7,3],[7,1],180,"Scalene"],
      ],
      render([P, Q, R, deg, triType]) {
        const rot = ([x, y]) => {
          const dx = x - P[0], dy = y - P[1];
          if (deg === 90) return [P[0] - dy, P[1] + dx];
          if (deg === -90) return [P[0] + dy, P[1] - dx];
          return [P[0] - dx, P[1] - dy];
        };
        const Q2 = rot(Q), R2 = rot(R);
        const cell = 24, ox = 10, oy = 10, n = 9;
        let g = '';
        for (let i = 0; i <= n; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + n * cell}" stroke="#555" stroke-width="0.9"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + n * cell}" y2="${oy + i * cell}" stroke="#555" stroke-width="0.9"/>`;
        }
        const poly = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const px = ox + P[0] * cell, py = oy + P[1] * cell;
        const qx = ox + Q[0] * cell, qy = oy + Q[1] * cell;
        const rx = ox + R[0] * cell, ry = oy + R[1] * cell;
        const q2x = ox + Q2[0] * cell, q2y = oy + Q2[1] * cell;
        const baseSvg = (showSol) => `<svg viewBox="0 0 ${ox * 2 + n * cell} ${oy * 2 + n * cell}" width="${showSol ? 210 : 236}" height="${showSol ? 210 : 236}" aria-label="Triangle PQR and its image">
          ${g}
          <polygon points="${poly([P, Q, R])}" fill="#374151" stroke="#111" stroke-width="1.5"/>
          <polygon points="${poly([P, Q2, R2])}" fill="#374151" stroke="#111" stroke-width="1.5"/>
          <text x="${px - 12}" y="${py - 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">P</text>
          <text x="${qx + 4}" y="${qy + 13}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">Q</text>
          <text x="${rx + 4}" y="${ry + 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">R</text>
          ${showSol ? `<circle cx="${q2x}" cy="${q2y}" r="4.5" fill="#16a34a"/><text x="${q2x - 18}" y="${q2y + 5}" fill="#16a34a" font-family="Times New Roman, serif" font-size="14" font-weight="700" font-style="italic">Q'</text>` : ''}
        </svg>`;
        const dirWord = deg === 90 ? 'clockwise' : deg === -90 ? 'anti-clockwise' : 'half turn (180°)';
        const fullSample = deg === 180 ? '180° (half turn) about point P' : `90° (quarter turn) ${dirWord} about point P`;
        const fullRe = deg === 180
          ? /^(?=.*(180|half|1\/2))(?=.*\bp\b)/i
          : deg === 90
            ? /^(?=.*(90|quarter|1\/4))(?=.*clockwise)(?!.*anti)(?!.*counter)(?=.*\bp\b)/i
            : /^(?=.*(90|quarter|1\/4))(?=.*(anti|counter))(?=.*\bp\b)/i;
        const triOpts = triType === 'Right-angled' ? ['Right-angled', 'Right', 'Right angle', 'Right-angle'] : [triType];
        return {
          promptHtml: '<p class="q-text">The following diagram shows a triangle, <i>PQR</i>, and the position of its image after a movement.</p>',
          diagramHtml: `${baseSvg(false)}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Choose the word from the following list which BEST describes triangle <i>PQR</i>: <b>Right-angled</b> &nbsp;&bull;&nbsp; <b>Isosceles</b> &nbsp;&bull;&nbsp; <b>Scalene</b> &nbsp;&bull;&nbsp; <b>Equilateral</b> <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Identify the type of movement. <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Describe the movement FULLY. <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(d) Label the image of Point <i>Q</i> as <i>Q&prime;</i> (check solution diagram). <i>(1 mark)</i></p>`,
          answer: {
            a: triOpts,
            b: ['Rotation', 'Turn', 'Quarter turn', 'Half turn', 'Rotated'],
            c: [fullSample, fullRe],
            d: null,
          },
          solutionHtml: `<b>Answer: (a) ${triType}; (b) Rotation (Turn); (c) ${fullSample}; (d) Q&prime; is at grid point (${Q2[0]}, ${Q2[1]}), shown in green below.</b><br>${baseSvg(true)}`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Day closest' },
        { key: 'b', label: '(b) Returned on Thursday', unit: 'chairs' },
        { key: 'c', label: '(c) Mean rented', unit: 'chairs' },
      ],
      syllabusObj: [180, 188, 189],
      variants: [
        // [rented(5), target, retMon, retWed, retFri, thurRet, mult]
        [[113, 367, 258, 969, 1083], 1000, 46, 96, 62, 34, 2],
        [[145, 412, 328, 875, 960], 1000, 52, 84, 70, 28, 2],
        [[210, 520, 435, 985, 1150], 1000, 40, 75, 65, 40, 2],
        [[180, 815, 340, 620, 545], 800, 35, 88, 57, 30, 2],
        [[225, 490, 972, 640, 1073], 1000, 60, 72, 48, 36, 2],
        [[164, 386, 515, 845, 1090], 1000, 44, 68, 56, 32, 2],
        [[130, 295, 485, 760, 930], 500, 50, 90, 64, 25, 3],
        [[240, 610, 420, 945, 1035], 1000, 38, 82, 74, 42, 2],
        [[175, 465, 310, 785, 1115], 800, 48, 76, 52, 35, 2],
        [[192, 538, 410, 978, 1062], 1000, 55, 85, 60, 38, 2],
        [[150, 390, 625, 895, 1140], 900, 42, 94, 58, 29, 2],
        [[205, 480, 365, 920, 1030], 1000, 36, 78, 66, 33, 3],
        [[128, 342, 518, 962, 1050], 1000, 45, 91, 54, 45, 2],
        [[260, 590, 440, 810, 950], 800, 58, 80, 72, 26, 2],
        [[140, 430, 290, 988, 1052], 1000, 49, 87, 64, 31, 2],
        [[185, 505, 370, 935, 1105], 1000, 41, 79, 55, 37, 2],
        [[319,570,843,702,1086],400,49,91,66,48,3],
        [[243,465,618,1115,1089],400,58,67,53,51,2],
        [[202,724,455,785,1014],800,64,91,59,35,2],
        [[124,690,339,551,871],800,55,69,47,56,2],
        [[197,284,519,779,811],700,58,75,46,43,2],
        [[269,553,753,780,690],600,33,62,70,33,2],
        [[223,349,835,1125,948],1200,46,60,51,53,2],
        [[111,572,444,872,721],400,58,71,44,50,3],
        [[195,620,566,1045,1269],1200,63,60,66,56,2],
        [[217,553,349,968,888],500,72,103,45,55,2],
        [[297,333,662,942,1311],800,39,75,60,30,2],
        [[285,327,766,966,756],700,41,87,73,50,3],
        [[166,375,733,974,1227],1000,56,92,95,18,2],
        [[152,623,373,765,842],900,71,106,93,43,3],
        [[186,449,748,895,1092],900,31,93,90,21,2],
        [[190,449,850,946,720],400,54,116,80,47,3],
        [[172,740,799,1009,1295],600,68,92,63,51,2],
        [[247,307,732,631,833],500,50,68,87,53,2],
        [[129,677,529,679,891],500,61,106,94,56,2],
        [[274,735,581,554,1106],500,69,78,69,51,3],
        [[126,316,511,741,1156],800,62,76,48,54,2],
        [[115,643,835,657,1250],500,28,68,75,22,2],
        [[307,502,572,1137,932],900,71,73,45,33,2],
        [[205,534,746,1127,1053],1200,72,115,89,56,2],
        [[148,490,661,535,1031],700,61,88,54,43,3],
        [[304,667,703,938,763],600,62,115,67,18,2],
        [[260,472,571,762,960],400,61,73,58,53,2],
        [[283,403,701,878,1070],900,71,115,91,41,2],
        [[137,478,706,621,1163],600,46,73,64,27,2],
        [[267,415,276,766,911],400,35,62,72,26,2],
        [[247,752,440,961,1305],700,65,63,79,18,2],
        [[189,653,811,951,1296],500,72,68,47,29,2],
        [[303,594,309,1117,962],1000,60,98,86,50,3],
        [[307,286,557,679,1021],900,29,101,94,39,2],
        [[190,518,405,932,800],1000,52,118,65,50,2],
        [[276,356,486,1164,1058],900,61,107,72,21,2],
        [[269,733,666,1100,887],700,52,87,52,40,3],
        [[281,530,736,1166,977],700,42,105,74,38,3],
        [[178,657,454,839,792],700,58,84,80,24,3],
        [[238,577,530,1012,953],500,71,66,77,18,2],
        [[200,387,368,793,772],400,39,64,67,44,2],
        [[116,287,761,950,1001],700,60,74,82,35,2],
        [[162,467,430,628,1053],400,39,72,43,56,2],
        [[227,451,441,1088,678],700,32,70,43,49,2],
        [[213,568,643,649,1007],900,60,110,63,35,2],
      ],
      render([rented, target, rMon, rWed, rFri, thurRet, mult]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const abbrs = [['Monday', 'Mon'], ['Tuesday', 'Tue', 'Tues'], ['Wednesday', 'Wed'], ['Thursday', 'Thur', 'Thu', 'Thurs'], ['Friday', 'Fri']];
        let bestI = 0;
        for (let i = 1; i < 5; i++) {
          if (Math.abs(rented[i] - target) < Math.abs(rented[bestI] - target)) bestI = i;
        }
        const totRet = rMon + rWed + rFri + thurRet + mult * thurRet;
        const meanRented = rented.reduce((a, b) => a + b, 0) / 5;
        const multWord = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">The following table shows the number of chairs rented and returned to Zippy Party Rentals for the period Monday to Friday of a week in May.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Chair Rentals</p>
            <table class="exam-table" style="width:94%;">
              <tr><th></th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thur</th><th>Fri</th></tr>
              <tr><td><b>Number of Chairs rented</b></td>${rented.map((x) => `<td>${x}</td>`).join('')}</tr>
              <tr><td><b>Number of Chairs returned</b></td><td>${rMon}</td><td></td><td>${rWed}</td><td></td><td>${rFri}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) On which day was the rental of chairs CLOSEST to ${target}? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) The number of chairs returned for the week was ${totRet}. Calculate the number of chairs returned on Thursday if ${multWord} as many were returned on Tuesday as returned on Thursday. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:6px;">(c) What is the mean number of chairs rented over that period in May? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: abbrs[bestI], b: thurRet, c: meanRented },
          solutionHtml: `<b>Answer: (a) ${days[bestI]}; (b) ${thurRet} chairs; (c) ${meanRented} chairs</b> — (a) |${rented[bestI]} &minus; ${target}| = ${Math.abs(rented[bestI] - target)} is smallest (${days[bestI]}). (b) Tue + Thur = ${totRet} &minus; (${rMon}+${rWed}+${rFri}) = ${totRet - rMon - rWed - rFri}; divide by ${mult + 1} &rarr; <b>${thurRet}</b>. (c) (${rented.join(' + ')}) &divide; 5 = ${rented.reduce((a, b) => a + b, 0)} &divide; 5 = <b>${meanRented}</b>.`,
        };
      },
    },
  ],
};
