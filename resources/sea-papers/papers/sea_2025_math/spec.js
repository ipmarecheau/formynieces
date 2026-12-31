/**
 * ============================================================================
 * T&T SEA 2025 Mathematics (04234011/T&T SEA 2025) — Declarative Paper Spec
 * 40 Questions | 75 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2025,
  code: '04234011/T&T SEA 2025',
  title: 'T&T SEA 2025 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [2, 1],
      variants: [
        [3,0,6,2,4,3], [4,2,0,5,1,7], [5,0,3,8,0,6], [2,7,4,0,3,5],
        [6,1,5,0,4,2], [1,0,8,3,5,4], [7,3,0,4,2,6], [8,0,2,1,6,5],
        [3,5,1,0,7,2], [9,0,4,3,1,8], [2,0,7,6,3,1], [4,6,0,2,8,3],
        [5,3,2,0,1,9], [6,0,5,4,7,1], [1,8,0,6,2,4], [7,0,1,5,3,8],
        [7,4,0,4,7,3], [4,4,4,4,6,6], [7,1,0,6,4,1], [7,1,3,3,1,7],
        [5,5,1,0,6,8], [6,1,7,8,0,6], [8,4,5,1,0,4], [5,1,8,0,0,8],
        [1,3,4,0,5,7], [8,2,6,8,0,7], [3,2,0,5,5,0], [6,4,6,0,7,3],
        [2,0,4,5,0,2], [4,6,6,5,0,5], [4,8,2,1,0,5], [1,2,3,0,8,3],
        [1,0,8,3,2,8], [6,5,0,7,4,4], [8,0,0,6,5,6], [3,7,5,1,8,0],
        [1,0,8,6,3,8], [1,0,2,0,4,3], [4,2,2,5,0,3], [7,7,4,2,0,5],
        [4,6,2,2,8,3], [4,0,7,4,2,8], [4,1,5,0,3,4], [2,4,0,6,8,5],
        [8,0,5,0,4,3], [1,1,5,2,8,7], [3,0,2,0,0,5], [1,0,0,3,1,8],
        [3,5,0,6,2,5], [6,4,0,6,6,1], [7,8,0,0,3,6], [7,3,6,7,0,6],
        [2,7,7,0,8,8], [4,7,5,5,5,0], [8,0,1,8,7,0], [1,0,0,4,1,2],
        [1,1,0,6,6,0], [4,8,0,0,6,2], [5,1,0,1,5,1], [1,1,8,1,0,1],
        [1,5,1,0,5,0],
      ],
      render(digits) {
        const val = digits.reduce((acc, d) => acc * 10 + d, 0);
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const baseY = 148, rodTop = 18, step = 16;
        let rods = '';
        for (let i = 0; i < 6; i++) {
          const x = 44 + i * 52;
          rods += `<line x1="${x}" y1="${rodTop}" x2="${x}" y2="${baseY}" stroke="#111" stroke-width="2"/>`;
          for (let b = 0; b < digits[i]; b++) {
            const cy = baseY - 12 - b * step;
            rods += `<circle cx="${x}" cy="${cy}" r="6.2" fill="#111"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 348 164" width="320" height="150" aria-label="Six-rod abacus">
          ${rods}
          <line x1="44" y1="${baseY}" x2="304" y2="${baseY}" stroke="#111" stroke-width="2.4"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Write the numeral represented below.</p>`,
          diagramHtml: svg,
          answer: val,
          solutionHtml: `<b>Answer: ${fmt(val)}</b> — Count the beads on each rod from left to right (Hundred Thousands to Ones): ${digits.join(', ')} &rarr; <b>${fmt(val)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [5, 6],
      variants: [
        [101011,101110,101010,101101], [202022,202202,202220,202020],
        [303303,303033,303330,303030], [404040,404404,404044,404440],
        [505550,505505,505055,505050], [606066,606606,606060,606660],
        [707707,707077,707770,707070], [808088,808880,808808,808080],
        [909090,909909,909099,909990], [110011,110101,110110,110010],
        [212102,212021,212210,212201], [323032,323320,323230,323302],
        [414401,414140,414410,414041], [525052,525502,525250,525520],
        [616610,616160,616601,616061], [737073,737370,737730,737703],
        [141101,141004,141444,141041], [303030,303220,303203,303230],
        [505056,505500,505606,505600], [838131,838111,838381,838113],
        [414141,414041,414101,414014], [848441,848418,848818,848888],
        [282284,282444,282244,282888], [313613,313163,313316,313666],
        [585533,585833,585838,585835], [212611,212216,212211,212616],
        [686556,686558,686888,686655], [565566,565588,565668,565585],
        [161621,161262,161611,161166], [101011,101010,101190,101111],
        [484994,484984,484849,484884], [838328,838282,838332,838322],
        [151585,151811,151851,151181], [848418,848448,848114,848484],
        [808809,808009,808808,808090], [808830,808803,808808,808383],
        [707977,707097,707009,707770], [494491,494991,494441,494944],
        [707000,707077,707700,707017], [282833,282323,282388,282828],
        [202255,202555,202250,202000], [606662,606260,606022,606262],
        [282080,282208,282008,282082], [636633,636667,636366,636763],
        [484888,484228,484244,484248], [515113,515351,515313,515535],
        [969996,969999,969995,969959], [424421,424124,424122,424144],
        [202626,202066,202262,202660], [828887,828888,828872,828777],
        [303103,303010,303111,303310], [606666,606200,606622,606002],
        [747454,747474,747457,747475], [262464,262446,262262,262664],
        [909990,909303,909999,909390], [121717,121277,121721,121727],
        [373770,373737,373730,373307], [797070,797909,797979,797709],
        [686668,686855,686586,686688], [707600,707607,707667,707767],
        [808888,808088,808008,808228],
      ],
      render(nums) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = Math.max(...nums);
        return {
          promptHtml: `<p class="q-text">Circle the largest number below.</p>
            <div style="display:flex;justify-content:space-around;max-width:460px;margin:18px auto 6px;font-size:15.5px;font-weight:700;">
              ${nums.map((n) => `<span>${fmt(n)}</span>`).join('')}
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Compare digits from left to right; <b>${fmt(ans)}</b> has the largest value in the hundreds/tens places.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [7],
      variants: [
        [3575,75,3], [2425,75,3], [4120,60,3], [1850,50,2],
        [5240,80,3], [6315,45,2], [2760,120,3], [3125,125,2],
        [4610,90,3], [7230,70,1], [1540,65,3], [8120,85,2],
        [2950,150,3], [5425,55,1], [6780,40,3], [3340,110,2],
        [1940,150,1], [6815,130,1], [2415,30,2], [3830,250,1],
        [2845,75,1], [7715,80,1], [1340,225,3], [3150,125,3],
        [5160,45,1], [6200,50,2], [4210,175,3], [4435,150,3],
        [4645,125,1], [5735,25,1], [2680,95,3], [7415,180,2],
        [7440,50,3], [2115,125,2], [1620,115,1], [1775,200,1],
        [6560,120,1], [5540,25,1], [6540,90,2], [3915,50,2],
        [1210,45,1], [4330,120,1], [3575,150,3], [2520,60,1],
        [1405,120,3], [4260,125,1], [6640,80,3], [8200,35,1],
        [3210,75,1], [4925,85,3], [8130,200,3], [4825,90,3],
        [4350,65,3], [1425,120,3], [8160,80,2], [7420,120,2],
        [4805,70,1], [5760,75,3], [7200,130,2], [7935,115,1],
        [2305,160,2],
      ],
      render([start, step, missIdx]) {
        const vals = [0, 1, 2, 3, 4].map((i) => start + i * step);
        const ans = vals[missIdx];
        let ticks = '';
        for (let i = 0; i < 5; i++) {
          const x = 62 + i * 84;
          ticks += `<line x1="${x}" y1="22" x2="${x}" y2="44" stroke="#111" stroke-width="1.3"/>`;
          if (i === missIdx) {
            ticks += `<rect x="${x - 32}" y="48" width="64" height="24" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          } else {
            ticks += `<text x="${x}" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vals[i]}</text>`;
          }
        }
        const svg = `<svg viewBox="0 0 460 82" width="430" height="78" aria-label="Number line with missing value">
          <defs>
            <marker id="nl-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="nl-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="20" y1="33" x2="440" y2="33" stroke="#111" stroke-width="1.6" marker-start="url(#nl-l)" marker-end="url(#nl-r)"/>
          ${ticks}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A number line is shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Insert the missing number in the box.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The interval between consecutive marks is <b>+${step}</b>. Therefore the missing number is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [20,3,4], [15,5,4], [25,6,3], [18,4,7],
        [30,5,6], [12,7,5], [40,3,6], [16,8,3],
        [24,4,5], [14,6,5], [35,2,7], [19,5,6],
        [22,3,8], [28,4,6], [17,7,6], [32,5,4],
        [35,4,8], [33,7,11], [31,6,5], [48,6,9],
        [33,6,10], [27,5,11], [15,3,9], [41,3,2],
        [20,7,6], [37,7,8], [43,8,3], [29,2,4],
        [30,11,8], [26,2,11], [39,5,2], [35,3,2],
        [11,3,11], [31,10,5], [38,11,2], [19,2,9],
        [49,2,8], [47,9,2], [24,9,6], [11,2,9],
        [14,7,6], [17,7,2], [29,11,6], [29,3,10],
        [27,9,4], [18,4,10], [48,7,10], [12,3,4],
        [49,3,7], [33,3,11], [18,11,2], [14,8,4],
        [25,3,2], [30,9,5], [38,11,8], [30,4,10],
        [33,6,5], [33,3,2], [26,3,9], [44,6,10],
        [16,8,4],
      ],
      render([f, a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Complete the number sentence below.</p>
            <p class="q-text" style="text-align:center;font-size:16.5px;margin-top:14px;">
              ${f} &times; <span style="display:inline-block;width:58px;height:26px;border:1.4px solid #111;vertical-align:middle;margin:0 4px;"></span> = ${f} &times; ${a} + ${f} &times; ${b}
            </p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Using the distributive property: ${f} &times; ${a} + ${f} &times; ${b} = ${f} &times; (${a} + ${b}) = ${f} &times; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [25,48], [25,36], [25,64], [25,52],
        [15,44], [35,24], [45,16], [18,35],
        [24,35], [25,44], [16,75], [28,25],
        [32,25], [42,15], [25,56], [36,15],
        [61,68], [58,68], [23,76], [21,55],
        [25,74], [15,76], [29,63], [32,42],
        [51,38], [17,38], [26,39], [35,75],
        [24,27], [51,65], [28,63], [33,42],
        [28,68], [37,22], [22,18], [33,68],
        [29,49], [19,38], [59,45], [49,18],
        [58,78], [18,24], [37,24], [61,67],
        [26,36], [58,51], [18,45], [42,54],
        [38,36], [64,25], [54,61], [63,43],
        [31,57], [25,72], [26,31], [24,34],
        [66,51], [42,55], [39,71], [65,31],
        [35,68],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">Calculate ${a} &times; ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &times; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: '¢',
      syllabusObj: [14, 15],
      variants: [
        ["Ziyad",[10,1,1,1,1],[50,25,10],25],
        ["Amina",[20,5,1,1],[50,25,5],10],
        ["Devon",[10,5,1,1],[25,25,10],50],
        ["Kira",[20,1,1,1],[50,10,5],25],
        ["Tariq",[10,5,5,1],[50,25,10],5],
        ["Nadia",[5,5,1,1,1],[25,10,10],50],
        ["Liam",[20,10,1,1],[50,25,25],10],
        ["Sasha",[10,1,1,1],[25,25,5],25],
        ["Caleb",[20,5,5,1],[50,10,10],25],
        ["Maya",[10,5,1,1,1],[50,25,5],50],
        ["Rohan",[20,10,5,1],[25,10,5],10],
        ["Zoe",[5,5,5,1,1],[50,25,10],50],
        ["Jaden",[10,10,1,1],[25,25,10],5],
        ["Priya",[20,5,1,1,1],[50,10,5],50],
        ["Andre",[10,5,5,1,1],[25,10,10],25],
        ["Chloe",[20,1,1,1,1],[50,25,5],25],
        ["Amina",[50,50,20,1,1],[25,25,5],25],
        ["Aaron",[50,50,10,5],[25,5,5],10],
        ["Amara",[50,50,50,10,1],[25,25,10],25],
        ["Adam",[10,5,1,1],[10,10,5],25],
        ["Anika",[50,50,50,50,10],[25,25,5],25],
        ["Aiden",[50,20,10,5],[25,10,10],5],
        ["Anya",[50,10,5,5,1],[25,10,5],5],
        ["Alan",[50,20,20,10],[25,10,5],10],
        ["Aria",[20,20,10,10,5],[25,10,10],10],
        ["Alex",[10,1,1,1,1],[25,25,10],10],
        ["Ava",[50,50,50,1],[25,5,5],5],
        ["Amir",[50,10,10,5,1],[5,5,5],25],
        ["Beth",[50,20,20,1],[25,10,10],10],
        ["Andre",[50,50,50,10],[10,5,5],5],
        ["Bria",[20,20,5,1,1],[10,5,5],25],
        ["Arlo",[50,50,20,10,1],[10,10,5],5],
        ["Cara",[50,5,1,1],[10,10,5],10],
        ["Axel",[50,20,20,1],[25,10,10],5],
        ["Chloe",[50,5,5,1],[25,10,10],10],
        ["Ben",[50,50,50,5,1],[10,10,10],5],
        ["Cora",[50,50,20,5,1],[25,10,10],25],
        ["Boyd",[50,50,5,1,1],[25,10,10],25],
        ["Dina",[50,5,5,1,1],[25,25,10],5],
        ["Brad",[50,20,10,1,1],[25,10,5],25],
        ["Elena",[50,50,20,10],[25,10,10],5],
        ["Bram",[50,20,5,5,1],[25,10,5],25],
        ["Ella",[50,10,5,5,1],[25,25,25],5],
        ["Bret",[50,50,20,1],[10,5,5],10],
        ["Eva",[50,50,10,5,5],[10,10,5],5],
        ["Cade",[20,20,10,5,1],[5,5,5],25],
        ["Faye",[50,50,20,5],[25,10,10],10],
        ["Caleb",[20,10,10,5,5],[25,25,5],25],
        ["Grace",[50,20,5,5,1],[10,10,5],5],
        ["Carl",[50,10,5,5,5],[25,10,10],25],
        ["Hana",[50,20,20,10],[25,5,5],25],
        ["Chad",[50,20,20,10,1],[25,10,10],10],
        ["Ines",[50,20,10,10,5],[25,25,10],5],
        ["Clay",[20,10,10,10,5],[25,10,5],25],
        ["Iris",[20,5,5,1],[10,5,5],5],
        ["Cole",[50,50,20,20],[25,10,5],5],
        ["Jade",[10,5,5,1],[25,5,5],10],
        ["Cory",[20,20,5,5,5],[25,10,10],25],
        ["Jana",[50,10,5,1,1],[25,10,10],5],
        ["Cruz",[50,50,5,1],[25,25,5],10],
        ["Kaye",[50,20,10,10,10],[25,10,10],25],
      ],
      render([name, bills, shownCoins, missingCoin]) {
        const billSum = bills.reduce((s, x) => s + x, 0);
        const shownCoinSum = shownCoins.reduce((s, x) => s + x, 0);
        const totalDollars = (billSum + (shownCoinSum + missingCoin) / 100).toFixed(2);
        const bEls = bills.map((b, i) => {
          const col = i < 4 ? i : 1;
          const row = i < 4 ? 0 : 1;
          const x = 14 + col * 72;
          const y = 14 + row * 40;
          return `<rect x="${x}" y="${y}" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${x + 28}" y="${y + 19}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${b}</text>`;
        }).join('');
        const cPositions = [[332, 28], [382, 28], [332, 74], [382, 74]];
        const cEls = cPositions.map(([cx, cy], i) => {
          const lbl = i < shownCoins.length ? `${shownCoins[i]} &cent;` : '';
          return `<circle cx="${cx}" cy="${cy}" r="20" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${lbl ? `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>` : ''}`;
        }).join('');
        const svg = `<svg viewBox="0 0 420 104" width="405" height="100" aria-label="Bills and coins with one blank coin">
          ${bEls}${cEls}
        </svg>`;
        const shownTotal = (billSum + shownCoinSum / 100).toFixed(2);
        return {
          promptHtml: `<p class="q-text">${name} has a total of $${totalDollars} in bills and coins. The value of one of the coins is <b>not</b> shown.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What is the value of the coin that is <b>not</b> shown?</p>`,
          answer: missingCoin,
          solutionHtml: `<b>Answer: ${missingCoin} &cent;</b> — Shown bills = $${billSum.toFixed(2)}; shown coins = ${shownCoinSum}&cent; ($${(shownCoinSum / 100).toFixed(2)}). Shown total = $${shownTotal}. Missing coin = $${totalDollars} &minus; $${shownTotal} = <b>${missingCoin} &cent;</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [46, 47],
      variants: [
        [27,45,3], [24,36,2], [28,35,4], [18,42,3],
        [32,56,4], [21,49,3], [36,48,3], [15,40,3],
        [35,45,7], [24,54,4], [42,60,7], [16,36,4],
        [30,48,5], [25,45,5], [36,54,2], [28,49,4],
        [18,24,3], [18,33,6], [56,77,8], [9,12,3],
        [16,72,2], [10,14,5], [6,22,3], [88,96,11],
        [9,90,1], [8,40,1], [81,90,9], [6,66,1],
        [66,72,11], [7,35,1], [49,77,7], [15,25,3],
        [36,44,9], [9,72,1], [56,96,7], [28,40,7],
        [6,60,1], [10,12,5], [55,60,11], [24,30,4],
        [20,35,4], [15,50,3], [6,8,3], [40,45,8],
        [12,40,3], [6,15,2], [8,12,2], [12,20,3],
        [6,20,3], [12,18,2], [54,60,9], [12,32,3],
        [80,88,10], [36,45,4], [9,54,1], [49,70,7],
        [7,56,1], [6,27,2], [24,64,3], [14,16,7],
        [45,50,9],
      ],
      render([num, den, simpNum], S) {
        const factor = num / simpNum;
        const ans = den / factor;
        const box = `<span style="display:inline-block;width:24px;height:22px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text">What number must be placed in the box to make the number statement true?</p>
            <p class="q-text" style="text-align:center;font-size:16.5px;margin-top:14px;">
              ${S.frac(num, den)} = <span class="frac"><span class="num">${simpNum}</span><span class="den" style="padding-top:3px;">${box}</span></span>
            </p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Divide numerator and denominator by ${factor}: ${num} &divide; ${factor} = ${simpNum}, so ${den} &divide; ${factor} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [55, 56],
      variants: [
        [7,16,3,8], [5,12,1,4], [3,10,2,5], [5,16,1,4],
        [7,18,1,3], [5,14,2,7], [9,20,1,4], [7,20,2,5],
        [5,18,4,9], [3,16,5,8], [7,24,3,8], [5,24,5,12],
        [11,24,1,4], [9,16,1,4], [1,12,2,3], [7,15,1,3],
        [8,25,2,5], [5,21,2,7], [11,30,7,15], [5,28,1,4],
        [5,12,1,3], [13,30,2,5], [10,21,1,3], [13,30,1,3],
        [7,25,2,5], [8,25,1,5], [3,14,1,2], [11,30,1,3],
        [13,30,4,15], [5,21,4,7], [7,24,7,12], [2,15,2,5],
        [8,21,3,7], [11,18,1,6], [3,16,1,2], [9,28,1,2],
        [12,25,1,5], [3,25,3,5], [7,18,1,2], [3,14,2,7],
        [11,28,1,2], [7,20,1,2], [5,21,1,3], [4,15,1,5],
        [11,30,2,5], [17,30,1,5], [7,30,1,3], [7,30,7,15],
        [9,20,2,5], [5,24,1,6], [6,25,3,5], [13,24,1,6],
        [3,14,3,7], [15,28,3,14], [11,21,2,7], [11,25,2,5],
        [7,12,1,6], [2,15,1,5], [17,30,4,15], [13,28,3,14],
        [15,28,5,14],
      ],
      render([n1, d1, n2, d2], S) {
        const mult = d1 / d2;
        const n2Eq = n2 * mult;
        const remNum = d1 - n1 - n2Eq;
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(remNum, d1);
        const rn = remNum / g, rd = d1 / g;
        const w = 300, h = 110, ox = 36, oy = 22;
        const w1 = w * (n1 / d1);
        const w2 = w * (n2Eq / d1);
        const w3 = w - w1 - w2;
        const x1 = ox + w1, x2 = x1 + w2;
        const svg = `<svg viewBox="0 0 372 148" width="350" height="140" aria-label="Rectangle ABCD divided into fractional parts">
          <defs>
            <pattern id="q8-hatch-${n1}-${d1}-${n2}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1.4"/>
            </pattern>
          </defs>
          <rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="${x2.toFixed(1)}" y="${oy}" width="${w3.toFixed(1)}" height="${h}" fill="url(#q8-hatch-${n1}-${d1}-${n2})" stroke="#111" stroke-width="1.5"/>
          <line x1="${x1.toFixed(1)}" y1="${oy}" x2="${x1.toFixed(1)}" y2="${oy + h}" stroke="#111" stroke-width="1.4"/>
          <text x="${ox - 10}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="${ox + w + 4}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="${ox + w + 4}" y="${oy + h + 10}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="${ox - 10}" y="${oy + h + 10}" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="${(ox + w1 / 2).toFixed(1)}" y="${oy + 49}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${n1}</text>
          <line x1="${(ox + w1 / 2 - 10).toFixed(1)}" y1="${oy + 54}" x2="${(ox + w1 / 2 + 10).toFixed(1)}" y2="${oy + 54}" stroke="#111" stroke-width="1.2"/>
          <text x="${(ox + w1 / 2).toFixed(1)}" y="${oy + 69}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d1}</text>
          <text x="${(x1 + w2 / 2).toFixed(1)}" y="${oy + 49}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${n2}</text>
          <line x1="${(x1 + w2 / 2 - 9).toFixed(1)}" y1="${oy + 54}" x2="${(x1 + w2 / 2 + 9).toFixed(1)}" y2="${oy + 54}" stroke="#111" stroke-width="1.2"/>
          <text x="${(x1 + w2 / 2).toFixed(1)}" y="${oy + 69}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d2}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Rectangle ABCD below represents a whole.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What fraction of the rectangle is shaded?</p>`,
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Convert ${S.frac(n2, d2)} = ${S.frac(n2Eq, d1)}. Unshaded total = ${S.frac(n1, d1)} + ${S.frac(n2Eq, d1)} = ${S.frac(n1 + n2Eq, d1)}. Shaded = 1 &minus; ${S.frac(n1 + n2Eq, d1)} = ${S.frac(remNum, d1)}${g > 1 ? ` = <b>${S.frac(rn, rd)}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'seedlings',
      syllabusObj: [89, 94],
      variants: [
        ["Jose",340,45], ["Maria",260,35], ["Devon",420,40], ["Tessa",360,25],
        ["Andre",280,65], ["Kavita",480,30], ["Nolan",320,55], ["Sonia",240,75],
        ["Ravi",460,35], ["Gina",380,45], ["Kieran",520,25], ["Leah",300,64],
        ["Omar",440,35], ["Wendy",220,85], ["Shane",540,45], ["Tara",400,38],
        ["Amina",575,72], ["Aaron",590,40], ["Amara",550,48], ["Adam",500,44],
        ["Anika",440,85], ["Aiden",175,48], ["Anya",576,25], ["Alan",510,70],
        ["Aria",275,48], ["Alex",400,62], ["Ava",205,40], ["Amir",530,70],
        ["Beth",250,44], ["Andre",450,32], ["Bria",380,80], ["Arlo",484,75],
        ["Cara",600,36], ["Axel",595,80], ["Chloe",380,60], ["Ben",170,20],
        ["Cora",575,36], ["Boyd",225,36], ["Dina",580,65], ["Brad",240,30],
        ["Elena",300,35], ["Bram",600,44], ["Ella",580,65], ["Bret",325,48],
        ["Eva",200,36], ["Cade",636,75], ["Faye",360,60], ["Caleb",575,72],
        ["Grace",550,62], ["Carl",615,60], ["Hana",540,15], ["Chad",440,65],
        ["Ines",675,68], ["Clay",185,80], ["Iris",625,68], ["Cole",180,65],
        ["Jade",600,68], ["Cory",250,20], ["Jana",160,55], ["Cruz",260,55],
        ["Kaye",275,32],
      ],
      render([name, total, pct]) {
        const ans = Math.round((total * pct) / 100);
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        return {
          promptHtml: `<p class="q-text">${name} bought ${total} seedlings. ${fem.includes(name) ? 'She' : 'He'} planted ${pct}% of the seedlings.</p>
            <p class="q-text">How many seedlings did ${name} plant?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} seedlings</b> — ${pct}% of ${total} = (${pct} &divide; 100) &times; ${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [79, 80],
      variants: [
        [["Ann","Bob","Carl","Dan"],["5.03","5.3","5.38","5.4"],"Fay","5.13",["Ann","Bob"]],
        [["Ann","Bob","Carl","Dan"],["4.06","4.19","4.6","4.65"],"Fay","4.25",["Bob","Carl"]],
        [["Amy","Ben","Cole","Dora"],["3.08","3.4","3.47","3.8"],"Eve","3.52",["Cole","Dora"]],
        [["Ava","Brad","Cara","Drew"],["6.05","6.5","6.54","6.6"],"Gina","6.18",["Ava","Brad"]],
        [["Ali","Bria","Chad","Dina"],["2.09","2.32","2.4","2.9"],"Faye","2.55",["Dina","Chad"]],
        [["Ana","Boyd","Cora","Dean"],["7.04","7.2","7.28","7.4"],"Iris","7.14",["Ana","Boyd"]],
        [["Ada","Burt","Cleo","Dale"],["8.02","8.15","8.2","8.5"],"Jade","8.18",["Burt","Cleo"]],
        [["Amir","Beth","Cruz","Dawn"],["1.07","1.25","1.7","1.75"],"Kaye","1.42",["Beth","Cruz"]],
        [["Aris","Bram","Cici","Dion"],["9.05","9.3","9.36","9.5"],"Lina","9.41",["Cici","Dion"]],
        [["Alba","Bret","Cami","Duke"],["3.02","3.2","3.29","3.3"],"Mona","3.12",["Alba","Bret"]],
        [["Aria","Beau","Cade","Demi"],["4.08","4.24","4.4","4.8"],"Nora","4.31",["Beau","Cade"]],
        [["Anya","Bart","Cyla","Dane"],["6.01","6.1","6.19","6.9"],"Olga","6.45",["Cyla","Dane"]],
        [["Axel","Bess","Cory","Dara"],["5.07","5.2","5.25","5.7"],"Pia","5.09",["Axel","Bess"]],
        [["Aida","Boyd","Cary","Dina"],["2.04","2.18","2.4","2.48"],"Ria","2.29",["Boyd","Cary"]],
        [["Amos","Bree","Clay","Dori"],["7.06","7.3","7.39","7.6"],"Sia","7.48",["Clay","Dori"]],
        [["Arlo","Bina","Clem","Davy"],["8.09","8.2","8.27","8.9"],"Tia","8.11",["Arlo","Bina"]],
        [["Cleo","Lola","Nora","Mona"],["6.02","6.6","6.62","6.8"],"Amina","6.72",["Nora","Mona"]],
        [["Bria","Cyla","Rhea","Theo"],["5.01","5.6","5.67","5.8"],"Amara","5.66",["Cyla","Rhea"]],
        [["Aria","Bess","Rico","Ines"],["4.01","4.3","4.34","4.7"],"Anika","4.03",["Aria","Bess"]],
        [["Zane","Paul","Vera","Amir"],["3.03","3.6","3.65","3.9"],"Anya","3.63",["Paul","Vera"]],
        [["Cary","Kira","Dina","Cara"],["8.05","8.4","8.47","8.8"],"Aria","8.44",["Kira","Dina"]],
        [["Dawn","Axel","Dori","Vina"],["5.05","5.5","5.58","5.6"],"Ava","5.57",["Axel","Dori"]],
        [["Cole","Amos","Chad","Ezra"],["5.05","5.1","5.13","5.2"],"Beth","5.09",["Cole","Amos"]],
        [["Ava","Noah","Tara","Finn"],["1.06","1.5","1.56","1.6"],"Bria","1.42",["Ava","Noah"]],
        [["Dean","Clem","Maya","Ana"],["5.03","5.5","5.54","5.6"],"Cara","5.56",["Maya","Ana"]],
        [["Beth","Finn","Dara","Leah"],["3.06","3.4","3.44","3.6"],"Chloe","3.53",["Dara","Leah"]],
        [["Neil","Ella","Dale","Lana"],["3.02","3.6","3.64","3.7"],"Cora","3.41",["Neil","Ella"]],
        [["Bina","Lisa","Rita","Luka"],["7.03","7.4","7.45","7.6"],"Dina","7.17",["Bina","Lisa"]],
        [["Maya","Jade","Dale","Eva"],["6.07","6.6","6.64","6.7"],"Elena","6.16",["Maya","Jade"]],
        [["Ria","Dean","Bram","Amy"],["9.06","9.1","9.15","9.9"],"Ella","9.09",["Ria","Dean"]],
        [["Amy","Maya","Mila","Bob"],["7.03","7.5","7.58","7.7"],"Eva","7.31",["Amy","Maya"]],
        [["Lana","Milo","Cory","Eva"],["9.07","9.3","9.32","9.5"],"Faye","9.43",["Cory","Eva"]],
        [["Uma","Amos","Zane","Eva"],["2.05","2.4","2.41","2.5"],"Grace","2.07",["Uma","Amos"]],
        [["Rico","Rhea","Lina","Olga"],["7.08","7.6","7.63","7.7"],"Hana","7.66",["Lina","Olga"]],
        [["Nia","Carl","Finn","Cora"],["1.04","1.4","1.47","1.7"],"Ines","1.58",["Finn","Cora"]],
        [["Bree","Nia","Neil","Dean"],["3.05","3.4","3.44","3.8"],"Iris","3.24",["Bree","Nia"]],
        [["Milo","Lana","Ana","Owen"],["9.07","9.5","9.58","9.6"],"Jade","9.34",["Milo","Lana"]],
        [["Cara","Wade","Bree","Cole"],["3.01","3.5","3.58","3.6"],"Jana","3.59",["Bree","Cole"]],
        [["Vina","Ezra","Cora","Cici"],["8.06","8.1","8.18","8.6"],"Kaye","8.09",["Vina","Ezra"]],
        [["Cole","Axel","Anya","Eric"],["6.03","6.1","6.17","6.3"],"Lana","6.23",["Anya","Eric"]],
        [["Carl","Amir","Nora","Clay"],["5.01","5.5","5.57","5.7"],"Lila","5.56",["Amir","Nora"]],
        [["Owen","Mila","Axel","Bram"],["4.06","4.6","4.65","4.9"],"Lina","4.14",["Owen","Mila"]],
        [["Neil","Amir","Cora","Bram"],["6.03","6.5","6.55","6.7"],"Lisa","6.69",["Cora","Bram"]],
        [["Noah","Jude","Ana","Dawn"],["8.03","8.1","8.12","8.2"],"Lola","8.11",["Jude","Ana"]],
        [["Burt","Paul","Cary","Bree"],["5.03","5.2","5.25","5.8"],"Mina","5.05",["Burt","Paul"]],
        [["Dawn","Lola","Cami","Rico"],["8.02","8.6","8.68","8.9"],"Mona","8.35",["Dawn","Lola"]],
        [["Chad","Vito","Rico","Zoe"],["8.08","8.5","8.54","8.6"],"Naomi","8.51",["Vito","Rico"]],
        [["Amir","Pia","Luka","Eva"],["5.03","5.6","5.66","5.7"],"Nina","5.67",["Luka","Eva"]],
        [["Davy","Mila","Aris","Kyle"],["8.01","8.3","8.34","8.9"],"Nora","8.62",["Aris","Kyle"]],
        [["Ann","Duke","Nina","Hugo"],["4.03","4.6","4.64","4.8"],"Olga","4.61",["Duke","Nina"]],
        [["Bria","Nia","Dina","Davy"],["9.07","9.1","9.18","9.9"],"Pia","9.11",["Nia","Dina"]],
        [["Boyd","Cara","Dawn","Bob"],["5.01","5.6","5.63","5.8"],"Rhea","5.40",["Boyd","Cara"]],
        [["Eli","Vina","Cole","Dina"],["9.08","9.3","9.36","9.5"],"Ria","9.40",["Cole","Dina"]],
        [["Dane","Sia","Rico","Finn"],["5.01","5.2","5.22","5.3"],"Rita","5.21",["Sia","Rico"]],
        [["Eric","Paul","Bess","Clem"],["6.04","6.2","6.25","6.9"],"Rosa","6.23",["Paul","Bess"]],
        [["Beth","Gina","Owen","Pia"],["7.04","7.6","7.64","7.8"],"Sia","7.71",["Owen","Pia"]],
        [["Lila","Gina","Lana","Ada"],["8.03","8.1","8.15","8.9"],"Simone","8.04",["Lila","Gina"]],
        [["Dara","Vito","Tara","Owen"],["4.04","4.6","4.61","4.9"],"Tina","4.35",["Dara","Vito"]],
        [["Bina","Carl","Cruz","Joel"],["8.04","8.3","8.32","8.7"],"Uma","8.31",["Carl","Cruz"]],
        [["Gina","Carl","Bart","Nina"],["7.03","7.5","7.57","7.6"],"Vera","7.48",["Gina","Carl"]],
        [["Kaye","Luka","Pia","Ali"],["8.06","8.4","8.46","8.5"],"Vina","8.43",["Luka","Pia"]],
      ],
      render([names, vals, extraName, extraVal, ansPair]) {
        const bw = 72, bh = 58, ox = 56, oy = 32, dx = -24, dy = -20;
        let blocks = `<polygon points="${ox},${oy} ${ox + dx},${oy + dy} ${ox + 4 * bw + dx},${oy + dy} ${ox + 4 * bw},${oy}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="${ox},${oy} ${ox + dx},${oy + dy} ${ox + dx},${oy + bh + dy} ${ox},${oy + bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 0; i < 4; i++) {
          const x = ox + i * bw;
          blocks += `<rect x="${x}" y="${oy}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="${x}" y1="${oy}" x2="${x + dx}" y2="${oy + dy}" stroke="#111" stroke-width="1.2"/>
            <text x="${x + bw / 2}" y="${oy + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vals[i]}</text>
            <text x="${x + bw / 2}" y="${oy + bh + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${names[i]}</text>`;
        }
        const topSvg = `<svg viewBox="0 0 380 116" width="355" height="108" aria-label="Four ordered blocks">${blocks}</svg>`;
        const ex = 62, ey = 28;
        const singleSvg = `<svg viewBox="0 0 180 112" width="168" height="104" aria-label="Extra student block">
          <polygon points="${ex},${ey} ${ex + dx},${ey + dy} ${ex + bw + dx},${ey + dy} ${ex + bw},${ey}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="${ex},${ey} ${ex + dx},${ey + dy} ${ex + dx},${ey + bh + dy} ${ex},${ey + bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="${ex}" y="${ey}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="${ex + bw / 2}" y="${ey + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${extraVal}</text>
          <text x="${ex + bw / 2}" y="${ey + bh + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${extraName}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Some students are ordering numbered blocks.<br>The diagram below shows how 4 students ordered their blocks.</p>`,
          diagramHtml: `${topSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${extraName} chooses the block shown below.</p>
            ${singleSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Between which two students&rsquo; blocks should ${extraName} place her block?</p>`,
          answer: ansPair,
          solutionHtml: `<b>Answer: ${ansPair[0]} and ${ansPair[1]}</b> — Writing all numbers to two decimal places: ${vals.map((x) => Number(x).toFixed(2)).join(' &lt; ')}. Since ${extraVal} lies between ${ansPair[0]} and ${ansPair[1]}, ${extraName} places her block between <b>${ansPair[0]}</b> and <b>${ansPair[1]}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text', unit: 'June',
      syllabusObj: [173, 176],
      variants: [
        [1,"Jade","visited the dentist",8,2],
        [2,"Kyle","attended swimming class",5,3],
        [3,"Nia","had a piano lesson",9,2],
        [4,"Omar","visited his grandparents",6,3],
        [5,"Sia","borrowed a library book",11,2],
        [6,"Liam","had a dental checkup",4,3],
        [0,"Zara","went to art club",10,2],
        [1,"Rico","planted tomato seeds",7,3],
        [2,"Mila","went to dance practice",12,2],
        [3,"Toby","had an eye exam",3,3],
        [4,"Anya","visited the clinic",13,2],
        [5,"Cole","attended karate class",8,3],
        [6,"Faye","started a reading log",14,2],
        [0,"Jude","went to football camp",9,3],
        [1,"Kira","borrowed a science kit",15,2],
        [2,"Noah","visited the optician",16,2],
        [4,"Amina","visited a clinic",6,3],
        [5,"Aaron","went to art club",10,2],
        [2,"Amara","had an eye exam",11,2],
        [5,"Adam","went to football camp",7,3],
        [3,"Anika","attended coding club",6,2],
        [0,"Aiden","started a garden journal",3,3],
        [2,"Anya","borrowed an atlas",11,2],
        [6,"Alan","visited the museum",1,2],
        [3,"Aria","started a scrapbook",5,2],
        [1,"Alex","had a piano lesson",9,3],
        [3,"Ava","had a dental checkup",9,2],
        [0,"Amir","went to dance practice",13,2],
        [0,"Beth","started a reading log",16,2],
        [4,"Andre","visited the optician",9,2],
        [3,"Bria","went to chess club",3,2],
        [2,"Arlo","went to athletics training",1,2],
        [6,"Cara","attended robotics club",16,2],
        [4,"Axel","had a tennis lesson",3,3],
        [2,"Chloe","attended swimming class",3,3],
        [3,"Ben","borrowed a library book",6,2],
        [3,"Cora","planted pepper seeds",2,3],
        [6,"Boyd","attended karate class",6,2],
        [5,"Dina","borrowed a science kit",6,2],
        [3,"Brad","had a violin lesson",12,2],
        [3,"Elena","attended steelpan practice",4,3],
        [2,"Bram","had a cricket clinic",10,2],
        [1,"Ella","joined drama club",5,2],
        [6,"Bret","visited the dentist",11,2],
        [6,"Eva","visited a clinic",14,2],
        [3,"Cade","went to art club",5,2],
        [0,"Faye","had an eye exam",8,2],
        [0,"Caleb","went to football camp",5,3],
        [4,"Grace","attended coding club",12,2],
        [1,"Carl","started a garden journal",15,2],
        [5,"Hana","borrowed an atlas",1,2],
        [3,"Chad","visited the museum",3,3],
        [6,"Ines","started a scrapbook",5,2],
        [6,"Clay","had a piano lesson",10,2],
        [4,"Iris","had a dental checkup",10,2],
        [0,"Cole","went to dance practice",6,2],
        [6,"Jade","started a reading log",13,2],
        [2,"Cory","visited the optician",9,2],
        [4,"Jana","went to chess club",2,3],
        [1,"Cruz","went to athletics training",11,2],
        [5,"Kaye","attended robotics club",3,2],
      ],
      render([startWd, name, event, startDay, weeks]) {
        const ansDay = startDay + weeks * 7;
        const ord = (d) => {
          const s = d % 100 >= 11 && d % 100 <= 13 ? 'th' : d % 10 === 1 ? 'st' : d % 10 === 2 ? 'nd' : d % 10 === 3 ? 'rd' : 'th';
          return `${d}${s}`;
        };
        const totalSlots = startWd + 30;
        const rows = Math.ceil(totalSlots / 7);
        const colW = 48, rowH = 24, ox = 8, oy = 52;
        const days = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
        let cells = '';
        let d = 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < 7; c++) {
            const x = ox + c * colW, y = oy + r * rowH;
            if ((r === 0 && c < startWd) || d > 30) {
              cells += `<rect x="${x}" y="${y}" width="${colW}" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1"/>`;
            } else {
              cells += `<rect x="${x}" y="${y}" width="${colW}" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1"/>
                <text x="${x + colW / 2}" y="${y + 17}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d}</text>`;
              d++;
            }
          }
        }
        const svgH = oy + rows * rowH + 8;
        const svg = `<svg viewBox="0 0 ${ox * 2 + 7 * colW} ${svgH}" width="346" height="${svgH}" aria-label="Calendar for June">
          <rect x="${ox}" y="4" width="${7 * colW}" height="24" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="${ox + 3.5 * colW}" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">JUNE</text>
          ${days.map((nm, i) => `<rect x="${ox + i * colW}" y="28" width="${colW}" height="24" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${ox + i * colW + colW / 2}" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${nm}</text>`).join('')}
          ${cells}
        </svg>`;
        const ansOrd = ord(ansDay);
        return {
          promptHtml: `<p class="q-text">The calendar below represents the month of June.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:10px;">${name} ${event} on ${ord(startDay)} June and has to return exactly ${weeks} weeks later.</p>
            <p class="q-text" style="text-align:left;">On what date should ${name} return?</p>`,
          answer: [ansOrd, String(ansDay), `${ansOrd} June`, `${ansDay} June`],
          solutionHtml: `<b>Answer: ${ansOrd} June</b> — ${weeks} weeks = ${weeks} &times; 7 = ${weeks * 7} days. ${startDay} + ${weeks * 7} = <b>${ansDay}</b> (${ansOrd} June).`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [40,40,22,16,30], [30,30,18,14,20], [35,35,20,15,25], [25,25,16,13,15],
        [32,30,20,14,20], [45,42,27,18,30], [28,30,16,14,20], [36,38,21,18,25],
        [42,40,18,22,30], [26,28,14,19,15], [34,32,19,12,25], [48,44,24,26,30],
        [38,36,26,20,20], [29,32,17,23,15], [50,46,26,28,30], [44,42,29,22,25],
        [50,49,22,28,35], [22,40,17,28,13], [27,39,20,15,25], [53,36,23,20,34],
        [25,32,20,20,13], [34,25,14,10,25], [27,26,21,18,10], [45,55,24,27,35],
        [31,29,26,17,13], [34,29,26,23,10], [37,33,13,26,25], [32,34,17,14,25],
        [35,35,19,23,20], [21,33,13,27,10], [31,38,26,26,13], [50,34,26,27,25],
        [46,47,25,19,35], [32,29,26,21,10], [44,24,20,14,26], [54,39,26,18,35],
        [43,29,28,21,17], [19,25,10,13,15], [21,42,14,18,25], [18,39,13,27,13],
        [45,24,21,14,26], [35,38,26,26,15], [37,33,28,21,15], [39,30,27,14,20],
        [50,52,18,28,40], [29,36,24,24,13], [33,34,26,10,25], [35,21,27,15,10],
        [32,39,27,27,13], [45,42,24,22,29], [17,49,10,25,25], [28,28,19,16,15],
        [27,32,19,17,17], [38,51,22,21,34], [29,31,23,23,10], [29,29,14,21,17],
        [42,34,14,13,35], [22,34,12,10,26], [43,28,13,12,34], [29,32,20,20,15],
        [38,21,23,13,17],
      ],
      render([ae, ed, dc, ab, bc]) {
        const perim = ae + ed + dc + ab + bc;
        const sum4 = ae + ed + dc + ab;
        const svg = `<svg viewBox="0 0 320 205" width="300" height="192" aria-label="Pentagon ABCDE">
          <defs>
            <marker id="p-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="p-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="82,26 146,26 244,92 244,174 82,174" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <text x="68" y="28" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="150" y="26" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="250" y="94" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="248" y="182" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="68" y="182" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <line x1="72" y1="30" x2="72" y2="170" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="66" y="104" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ae} cm</text>
          <line x1="86" y1="184" x2="240" y2="184" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="163" y="198" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ed} cm</text>
          <line x1="252" y1="96" x2="252" y2="170" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="258" y="137" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${dc} cm</text>
          <line x1="86" y1="16" x2="142" y2="16" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="114" y="12" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ab} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The perimeter of the pentagon, ABCDE, shown below is ${perim} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What is the length of BC?</p>`,
          answer: bc,
          solutionHtml: `<b>Answer: ${bc} cm</b> — Sum of the 4 given sides = ${ae} + ${ed} + ${dc} + ${ab} = ${sum4} cm. Length of BC = ${perim} &minus; ${sum4} = <b>${bc} cm</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'mixed_number', unit: 'kg',
      syllabusObj: [165],
      variants: [
        [6,1.5,"fish"], [6,2.5,"fish"], [6,3.5,"fish"], [6,4.5,"fish"],
        [6,0.5,"fish"], [6,5.5,"fish"], [6,2,"melon"], [6,4,"melon"],
        [6,1,"chicken"], [6,3,"chicken"], [6,5,"pumpkin"], [8,2.5,"pumpkin"],
        [8,3.5,"fish"], [8,4.5,"fish"], [8,5.5,"fish"], [8,6.5,"fish"],
        [9,6,"fish"], [10,3,"melon"], [7,3,"chicken"], [7,5.5,"pumpkin"],
        [10,6,"yam"], [5,4.5,"dasheen"], [10,4.5,"cassava"], [9,0.5,"breadfruit"],
        [4,3.5,"pawpaw"], [8,6,"pineapple"], [5,3.5,"cabbage"], [5,4,"plantains"],
        [5,3,"watermelon"], [9,7,"tomatoes"], [10,8,"potatoes"], [10,5.5,"mangoes"],
        [9,1.5,"oranges"], [9,4.5,"rice"], [10,2.5,"flour"], [9,6.5,"carrots"],
        [7,6.5,"onions"], [10,3.5,"sweet potatoes"], [10,9.5,"coconuts"], [10,4,"bananas"],
        [4,3,"fish"], [5,2,"melon"], [8,3,"chicken"], [10,8.5,"pumpkin"],
        [10,0.5,"yam"], [9,4,"dasheen"], [4,2,"cassava"], [5,2.5,"breadfruit"],
        [7,2,"pawpaw"], [5,1.5,"pineapple"], [4,2.5,"cabbage"], [9,2,"plantains"],
        [9,7.5,"watermelon"], [4,0.5,"tomatoes"], [7,1.5,"potatoes"], [4,1.5,"mangoes"],
        [7,4,"oranges"], [9,8.5,"rice"], [7,2.5,"flour"], [5,1,"carrots"],
        [4,1,"onions"],
      ],
      render([maxKg, reading, item]) {
        const cx = 110, cy = 152, r = 46;
        let ticks = '';
        for (let i = 0; i < maxKg; i++) {
          const a = (i / maxKg) * 2 * Math.PI - Math.PI / 2;
          ticks += `<line x1="${(cx + (r - 9) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 9) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
          ticks += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${i}</text>`;
          const ah = ((i + 0.5) / maxKg) * 2 * Math.PI - Math.PI / 2;
          ticks += `<line x1="${(cx + (r - 6) * Math.cos(ah)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(ah)).toFixed(1)}" x2="${(cx + r * Math.cos(ah)).toFixed(1)}" y2="${(cy + r * Math.sin(ah)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
        }
        const ang = (reading / maxKg) * 2 * Math.PI - Math.PI / 2;
        const fishSvg = item === 'fish'
          ? `<path d="M44 44 Q82 18 134 48 Q148 56 164 42 Q158 58 174 62 Q156 64 146 70 Q100 84 44 44 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
             <circle cx="62" cy="44" r="3" fill="#111"/>
             <path d="M74 36 Q80 48 72 58" fill="none" stroke="#111" stroke-width="1.2"/>`
          : `<ellipse cx="110" cy="48" rx="46" ry="26" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
             <text x="110" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${item}</text>`;
        const svg = `<svg viewBox="0 0 220 215" width="205" height="200" aria-label="${item} on weighing scale">
          ${fishSvg}
          <path d="M62 66 L158 66 L146 88 L74 88 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="103" y="88" width="14" height="12" fill="#111"/>
          <polygon points="72,100 148,100 166,204 54,204" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          ${ticks}
          <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">kg</text>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 34 * Math.cos(ang)).toFixed(1)}" y2="${(cy + 34 * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="2.6"/>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#111"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a ${item} on a scale.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">State the mass of the ${item}.</p>`,
          answer: { str: String(reading), dec: reading },
          solutionHtml: `<b>Answer: ${reading} kg</b> — Each whole division is 1 kg and each halfway mark is 0.5 kg. The pointer points to <b>${reading} kg</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cups',
      syllabusObj: [156, 162],
      variants: [
        ["Paul",3,250], ["Nadia",4,250], ["Devon",2,250], ["Sasha",5,250],
        ["Tariq",3,200], ["Maya",4,200], ["Liam",2,200], ["Zoe",6,250],
        ["Ravi",3,150], ["Kira",4.5,250], ["Andre",2.5,250], ["Priya",3.5,250],
        ["Caleb",6,200], ["Gina",3,300], ["Omar",4.5,300], ["Leah",5,200],
        ["Amina",3.2,100], ["Aaron",3.2,400], ["Amara",6.4,400], ["Adam",3.75,150],
        ["Anika",3.6,300], ["Aiden",3.6,200], ["Anya",1.5,125], ["Alan",2.7,150],
        ["Aria",5.5,125], ["Alex",3.6,300], ["Ava",3.2,400], ["Amir",9,250],
        ["Beth",3.6,400], ["Andre",9,500], ["Bria",4.5,125], ["Arlo",3,150],
        ["Cara",7,200], ["Axel",3.75,150], ["Chloe",6.5,500], ["Ben",7.2,300],
        ["Cora",3.5,125], ["Boyd",3.6,200], ["Dina",3.6,100], ["Brad",2.5,250],
        ["Elena",3.6,400], ["Bram",3,125], ["Ella",5.25,150], ["Bret",3,300],
        ["Eva",3.6,300], ["Cade",2,200], ["Faye",4.2,300], ["Caleb",3,500],
        ["Grace",4,400], ["Carl",6.5,250], ["Hana",4.2,100], ["Chad",8,500],
        ["Ines",3,300], ["Clay",5.4,300], ["Iris",7.5,500], ["Cole",3.6,400],
        ["Jade",3,150], ["Cory",2.5,100], ["Jana",3,150], ["Cruz",4,500],
        ["Kaye",5,250],
      ],
      render([name, litres, cupMl]) {
        const totalMl = Math.round(litres * 1000);
        const ans = totalMl / cupMl;
        const svg = `<svg viewBox="0 0 280 124" width="265" height="118" aria-label="Pitcher and cup">
          <path d="M74 22 C86 24 98 20 106 12 C100 32 104 42 112 56 C118 72 112 94 96 98 L68 98 C54 94 48 74 56 54 C62 42 66 32 62 22 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <path d="M58 34 C40 36 38 74 56 76" fill="none" stroke="#111" stroke-width="3"/>
          <text x="84" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${litres} litres</text>
          <path d="M180 50 L220 50 L215 96 L185 96 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <ellipse cx="200" cy="50" rx="20" ry="5" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="200" cy="96" rx="15" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="200" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cupMl} ml</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} pours ${litres} litres of water into a number of ${cupMl} ml cups.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">How many cups can be filled completely?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cups</b> — ${litres} litres = ${totalMl} ml. Number of cups = ${totalMl} &divide; ${cupMl} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [103, 105],
      variants: [
        [["sqPyr","triPyr","cone","triPrism"],"triangle","D"],
        [["triPrism","sqPyr","cone","triPyr"],"triangle","A"],
        [["sqPyr","triPrism","triPyr","cone"],"triangle","B"],
        [["cone","triPyr","triPrism","sqPyr"],"triangle","C"],
        [["sqPyr","cylinder","cone","triPyr"],"circle","B"],
        [["cone","sqPyr","triPyr","cylinder"],"circle","D"],
        [["cylinder","cone","sqPyr","triPyr"],"circle","A"],
        [["triPyr","sqPyr","cylinder","cone"],"circle","C"],
        [["cone","cuboid","sqPyr","triPyr"],"rectangle","B"],
        [["sqPyr","cone","cuboid","triPyr"],"rectangle","C"],
        [["cuboid","triPyr","cone","sqPyr"],"rectangle","A"],
        [["triPyr","sqPyr","cone","cuboid"],"rectangle","D"],
        [["cylinder","triPyr","triPrism","cone"],"triangle","C"],
        [["cuboid","sqPyr","cylinder","cone"],"circle","C"],
        [["triPrism","cylinder","sqPyr","cuboid"],"rectangle","D"],
        [["triPyr","triPrism","cylinder","cuboid"],"triangle","B"],
        [["pentPrism","cone","cube","cuboid"],1,"B","vertices"],
        [["cube","triPrism","hexPrism","pentPrism"],"pentagon","D"],
        [["cone","cylinder","cube","hexPrism"],6,"C","faces"],
        [["cone","triPrism","pentPrism","triPyr"],9,"B","edges"],
        [["sphere","triPyr","cylinder","pentPrism"],"only 1 curved surface and no flat faces","A","desc"],
        [["cube","triPyr","hexPrism","sphere"],6,"B","edges"],
        [["triPrism","pentPrism","cube","sphere"],"square","C"],
        [["triPyr","hexPrism","cuboid","triPrism"],4,"A","vertices"],
        [["hexPrism","cone","cylinder","sphere"],"1 curved surface and 1 flat circular face","B","desc"],
        [["cone","cube","hexPrism","cylinder"],8,"C","faces"],
        [["hexPrism","cone","triPyr","sqPyr"],"hexagon","A"],
        [["cuboid","cylinder","triPyr","triPrism"],"rectangle","A"],
        [["pentPrism","cube","cylinder","sphere"],12,"B","edges"],
        [["cylinder","triPrism","cuboid","cube"],"circle","A"],
        [["pentPrism","sqPyr","cylinder","hexPrism"],5,"B","vertices"],
        [["cone","cuboid","triPyr","hexPrism"],"rectangle","B"],
        [["pentPrism","triPrism","cuboid","sphere"],5,"B","faces"],
        [["pentPrism","cube","cone","triPyr"],"4 triangular faces and no other faces","D","desc"],
        [["sqPyr","sphere","cube","triPrism"],0,"B","faces"],
        [["triPrism","triPyr","hexPrism","cylinder"],"1 curved surface and 2 flat circular faces","D","desc"],
        [["cylinder","triPrism","cone","pentPrism"],"2 triangular faces and 3 rectangular faces","B","desc"],
        [["triPyr","cuboid","sqPyr","cylinder"],5,"C","faces"],
        [["hexPrism","triPyr","cube","triPrism"],18,"A","edges"],
        [["cylinder","cuboid","cube","cone"],"circle","A"],
        [["triPrism","sqPyr","triPyr","cone"],"triangle","A"],
        [["cube","triPrism","triPyr","cone"],6,"B","vertices"],
        [["cuboid","triPyr","cone","hexPrism"],6,"A","faces"],
        [["sphere","triPyr","cuboid","hexPrism"],4,"B","faces"],
        [["pentPrism","sphere","triPrism","cube"],"pentagon","A"],
        [["cuboid","triPrism","sqPyr","hexPrism"],12,"A","edges"],
        [["cylinder","cube","triPrism","cone"],2,"A","faces"],
        [["sqPyr","triPrism","sphere","cuboid"],"triangle","B"],
        [["triPrism","hexPrism","cuboid","sqPyr"],"hexagon","B"],
        [["triPyr","cuboid","sqPyr","cone"],"rectangle","B"],
        [["pentPrism","sphere","sqPyr","cube"],"1 square face and 4 triangular faces","C","desc"],
        [["triPrism","cone","cuboid","cylinder"],8,"C","vertices"],
        [["sqPyr","cube","pentPrism","hexPrism"],"2 pentagonal faces and 5 rectangular faces","C","desc"],
        [["sqPyr","hexPrism","triPyr","sphere"],8,"A","edges"],
        [["triPrism","cuboid","hexPrism","sqPyr"],"6 rectangular faces that are not all squares","B","desc"],
        [["triPrism","triPyr","hexPrism","cone"],"2 hexagonal faces and 6 rectangular faces","C","desc"],
        [["cone","cylinder","cube","cuboid"],"6 congruent square faces","C","desc"],
        [["sqPyr","pentPrism","hexPrism","cube"],8,"D","vertices"],
        [["cuboid","cube","sphere","cone"],1,"D","faces"],
        [["cylinder","triPyr","pentPrism","hexPrism"],"hexagon","D"],
        [["pentPrism","hexPrism","cylinder","sqPyr"],10,"A","vertices"],
      ],
      render([solids, shapeName, ansLetter, qMode]) {
        const drawSolid = (kind, ox) => {
          if (kind === 'sqPyr') {
            return `<g transform="translate(${ox},0)">
              <polygon points="44,10 6,62 42,74 82,60" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="10" x2="42" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="6" y1="62" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="82" y1="60" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="10" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'triPyr') {
            return `<g transform="translate(${ox},0)">
              <polygon points="44,10 10,72 78,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="10" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="10" y1="72" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="78" y1="72" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'cone') {
            return `<g transform="translate(${ox},0)">
              <path d="M12,64 A32,10 0 0,0 76,64 L44,12 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <path d="M12,64 A32,10 0 0,1 76,64" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'triPrism') {
            return `<g transform="translate(${ox},0)">
              <polygon points="8,72 28,36 48,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="28,36 64,12 86,48 48,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="8" y1="72" x2="44" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="48" x2="64" y2="12" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="48" x2="86" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'cylinder') {
            return `<g transform="translate(${ox},0)">
              <path d="M16,22 L16,66 A28,9 0 0,0 72,66 L72,22" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <ellipse cx="44" cy="22" rx="28" ry="9" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <path d="M16,66 A28,9 0 0,1 72,66" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'cube') {
            return `<g transform="translate(${ox},0)">
              <rect x="16" y="32" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="16,32 32,16 72,16 56,32" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="56,32 72,16 72,56 56,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="16" y1="72" x2="32" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="32" y1="56" x2="32" y2="16" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="32" y1="56" x2="72" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'pentPrism') {
            return `<g transform="translate(${ox},0)">
              <polygon points="13,45 34,30 58,12 37,27" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="34,30 55,45 79,27 58,12" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="55,45 47,70 71,52 79,27" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="34,30 55,45 47,70 21,70 13,45" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="21" y1="70" x2="45" y2="52" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="45" y1="52" x2="37" y2="27" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="45" y1="52" x2="71" y2="52" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'hexPrism') {
            return `<g transform="translate(${ox},0)">
              <polygon points="23,33 45,17 67,17 45,33" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="45,33 67,17 78,36 56,52" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="56,52 78,36 67,55 45,71" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="23,33 45,33 56,52 45,71 23,71 12,52" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="23" y1="71" x2="45" y2="55" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="12" y1="52" x2="34" y2="36" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="45" y1="55" x2="34" y2="36" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="34" y1="36" x2="45" y2="17" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="45" y1="55" x2="67" y2="55" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'sphere') {
            return `<g transform="translate(${ox},0)">
              <circle cx="44" cy="44" r="29" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <path d="M15,44 A29,10 0 0,0 73,44" fill="none" stroke="#111" stroke-width="1.2"/>
              <path d="M15,44 A29,10 0 0,1 73,44" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          return `<g transform="translate(${ox},0)">
            <rect x="10" y="28" width="52" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="10,28 28,14 80,14 62,28" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="62,28 80,14 80,58 62,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="10" y1="72" x2="28" y2="58" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="28" y1="58" x2="28" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="28" y1="58" x2="80" y2="58" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          </g>`;
        };
        const letters = ['A', 'B', 'C', 'D'];
        const svg = `<svg viewBox="0 0 424 102" width="415" height="100" aria-label="Four 3D solids A, B, C and D">
          ${solids.map((s, i) => `${drawSolid(s, 10 + i * 104)}
            <text x="${54 + i * 104}" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${letters[i]}</text>`).join('')}
        </svg>`;
        const names = {
          sqPyr: 'square-based pyramid', triPyr: 'triangular-based pyramid', cone: 'cone',
          triPrism: 'triangular prism', cylinder: 'cylinder', cuboid: 'cuboid',
          cube: 'cube', pentPrism: 'pentagonal prism', hexPrism: 'hexagonal prism', sphere: 'sphere',
        };
        const ansSolid = solids[letters.indexOf(ansLetter)];
        let qLine, solText;
        if (!qMode || qMode === 'crossSection') {
          qLine = `Which solid has a uniform cross-section in the shape of a ${shapeName}?`;
          solText = `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has a uniform cross-section in the shape of a ${shapeName} along its length (unlike pyramids and cones, whose cross-sections taper to an apex).`;
        } else if (qMode === 'faces') {
          qLine = `Which solid has exactly ${shapeName} flat face${shapeName === 1 ? '' : 's'}?`;
          solText = `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has exactly <b>${shapeName}</b> flat face${shapeName === 1 ? '' : 's'}.`;
        } else if (qMode === 'edges') {
          qLine = `Which solid has exactly ${shapeName} straight edges?`;
          solText = `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has exactly <b>${shapeName}</b> straight edges.`;
        } else if (qMode === 'vertices') {
          qLine = `Which solid has exactly ${shapeName} ${shapeName === 1 ? 'vertex' : 'vertices'}?`;
          solText = `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has exactly <b>${shapeName}</b> ${shapeName === 1 ? 'vertex' : 'vertices'}.`;
        } else {
          qLine = `Which solid has ${shapeName}?`;
          solText = `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has ${shapeName}.`;
        }
        return {
          promptHtml: `<p class="q-text">Solids A, B, C and D are shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">${qLine}</p>`,
          answer: [ansLetter, `Solid ${ansLetter}`],
          solutionHtml: solText,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [119, 120],
      variants: [
        [1,-3], [0,3], [2,-3], [4,3],
        [7,-3], [3,3], [5,-3], [6,3],
        [0,-2], [1,2], [2,3], [5,2],
        [7,3], [4,-3], [3,-2], [6,-3],
        [4,2], [6,2], [4,1], [5,-1],
        [3,1], [0,-3], [1,-2], [1,-1],
        [1,3], [2,-2], [7,2], [3,-3],
        [3,2], [4,-1], [4,-2], [6,1],
        [6,-1], [0,-1], [7,-1], [7,1],
        [6,-2], [5,-2], [5,3], [0,2],
        [1,1], [0,1,6], [4,-1,6], [2,1,6],
        [4,1,6], [2,-2,6], [5,-1,6], [3,1,6],
        [1,1,6], [4,2,6], [4,-2,6], [10,-3,12],
        [3,5,12], [0,-2,12], [1,-2,12], [4,-3,12],
        [4,2,12], [2,-4,12], [8,5,12], [4,-5,12],
        [9,-2,12],
      ],
      render([startSec, step, nSectors = 8]) {
        const modN = (x) => ((x % nSectors) + nSectors) % nSectors;
        const seq = [0, 1, 2, 3, 4].map((i) => modN(startSec + i * step));
        const deg = 360 / nSectors;
        const drawWheel = (cx, cy, r, shadedIdx) => {
          let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          if (shadedIdx >= 0) {
            const a1 = (shadedIdx * deg - 90) * Math.PI / 180;
            const a2 = ((shadedIdx + 1) * deg - 90) * Math.PI / 180;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            s += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#111"/>`;
          }
          for (let k = 0; k < nSectors / 2; k++) {
            const a = (k * deg - 90) * Math.PI / 180;
            s += `<line x1="${(cx - r * Math.cos(a)).toFixed(1)}" y1="${(cy - r * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
          }
          return s;
        };
        const labels = ['1st Element', '2nd Element', '3rd Element', '4th Element', '5th Element'];
        const svg = `<svg viewBox="0 0 460 112" width="445" height="108" aria-label="Five circular pattern elements">
          ${labels.map((lbl, i) => {
            const cx = 48 + i * 91;
            return `${drawWheel(cx, 46, 38, i < 4 ? seq[i] : -1)}
              <text x="${cx}" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lbl}</text>`;
          }).join('')}
        </svg>`;
        const ansSvg = `<svg viewBox="0 0 96 96" width="84" height="84" style="vertical-align:middle;margin-left:10px;">${drawWheel(48, 48, 38, seq[4])}</svg>`;
        const absStep = Math.abs(step);
        const sWord = absStep === 1 ? 'sector' : 'sectors';
        const dirText = step < 0 ? `${absStep} ${sWord} anti-clockwise (${nSectors - absStep} clockwise)` : `${absStep} ${sWord} clockwise`;
        const secDescMap = {
          6: ['top-right (12:00–2:00)', 'middle-right (2:00–4:00)', 'bottom-right (4:00–6:00)', 'bottom-left (6:00–8:00)', 'middle-left (8:00–10:00)', 'top-left (10:00–12:00)'],
          8: ['top-right (12:00–1:30)', 'upper-right (1:30–3:00)', 'lower-right (3:00–4:30)', 'bottom-right (4:30–6:00)', 'bottom-left (6:00–7:30)', 'lower-left (7:30–9:00)', 'upper-left (9:00–10:30)', 'top-left (10:30–12:00)'],
          12: ['12:00–1:00', '1:00–2:00', '2:00–3:00', '3:00–4:00', '4:00–5:00', '5:00–6:00', '6:00–7:00', '7:00–8:00', '8:00–9:00', '9:00–10:00', '10:00–11:00', '11:00–12:00'],
        };
        const secDesc = secDescMap[nSectors];
        return {
          promptHtml: `<p class="q-text">The first 4 elements of a pattern are shown below. Complete the 5th element.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="font-size:13px;color:#475569;text-align:left;margin-top:4px;">(Describe which sector to shade on the lines below, then check your drawing against the worked solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Answer: Shade the ${secDesc[seq[4]]} sector</b> — Each step rotates the shaded sector by <b>${dirText}</b>. Completed 5th element: ${ansSvg}`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [124, 122],
      variants: [
        ["fig8"], ["rect"], ["letterH"], ["letterA"],
        ["letterM"], ["letterT"], ["equiTri"], ["square"],
        ["rhombus"], ["isoTrap"], ["regHex"], ["arrow"],
        ["letterX"], ["letterI"], ["oval"], ["regPent"],
        ["letterB"], ["letterC"], ["letterD"], ["letterE"],
        ["letterK"], ["letterO"], ["letterU"], ["letterV"],
        ["letterW"], ["letterY"], ["isoTriUp"], ["isoTriDown"],
        ["isoTriRight"], ["isoTriLeft"], ["rightIsoTri"], ["kiteVert"],
        ["kiteHoriz"], ["rectTall"], ["diamondSq"], ["isoTrapDown"],
        ["isoTrapRight"], ["ovalVert"], ["regOct"], ["star4"],
        ["star5"], ["star6"], ["plusCross"], ["rectCross"],
        ["latinCross"], ["heart"], ["chevronUp"], ["chevronRight"],
        ["hourglass"], ["bowtie"], ["semicircle"], ["semicircleRight"],
        ["crescent"], ["house"], ["shield"], ["arrowUp"],
        ["doubleArrowH"], ["doubleArrowV"], ["archWindow"], ["stadium"],
        ["lShapeSym"],
      ],
      render([kind]) {
        const shapes = {
          fig8: {
            n: 2, desc: '1 vertical line down the centre and 1 horizontal line through the waist',
            body: `<circle cx="90" cy="60" r="36" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <circle cx="90" cy="124" r="36" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <path d="M68,92 L112,92" stroke="#fff" stroke-width="8"/>
              <circle cx="90" cy="60" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="90" cy="124" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: `<line x1="90" y1="12" x2="90" y2="172" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="36" y1="92" x2="144" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          rect: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<rect x="34" y="54" width="112" height="76" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="36" x2="90" y2="148" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="20" y1="92" x2="160" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterH: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<path d="M46,34 L68,34 L68,80 L112,80 L112,34 L134,34 L134,150 L112,150 L112,104 L68,104 L68,150 L46,150 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterA: {
            n: 1, desc: '1 vertical line through the apex and centre',
            body: `<polygon points="90,26 142,154 118,154 108,124 72,124 62,154 38,154" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="90,62 102,104 78,104" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: `<line x1="90" y1="14" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterM: {
            n: 1, desc: '1 vertical line through the centre',
            body: `<polygon points="36,154 36,34 60,34 90,94 120,34 144,34 144,154 122,154 122,74 90,134 58,74 58,154" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterT: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<polygon points="34,38 146,38 146,62 102,62 102,152 78,152 78,62 34,62" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="22" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          equiTri: {
            n: 3, desc: '3 lines of symmetry, one from each vertex to the midpoint of the opposite side',
            body: `<polygon points="90,32 146,130 34,130" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="146" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="158" y1="138" x2="52" y2="75" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="22" y1="138" x2="128" y2="75" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          square: {
            n: 4, desc: '4 lines of symmetry (vertical, horizontal, and both diagonals)',
            body: `<rect x="44" y="46" width="92" height="92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="28" x2="90" y2="156" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="26" y1="92" x2="154" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="32" x2="150" y2="152" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="150" y1="32" x2="30" y2="152" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          rhombus: {
            n: 2, desc: '2 lines of symmetry along its two diagonals',
            body: `<polygon points="90,26 138,92 90,158 42,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="14" x2="90" y2="170" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="26" y1="92" x2="154" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          isoTrap: {
            n: 1, desc: '1 vertical line through the midpoints of the parallel sides',
            body: `<polygon points="62,48 118,48 148,136 32,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="28" x2="90" y2="154" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          regHex: {
            n: 6, desc: '6 lines of symmetry (3 through opposite vertices and 3 through opposite edge midpoints)',
            body: `<polygon points="90,34 140,63 140,121 90,150 40,121 40,63" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="24" y1="92" x2="156" y2="92" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="30" y1="57" x2="150" y2="127" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="150" y1="57" x2="30" y2="127" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="55" y1="30" x2="125" y2="154" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="125" y1="30" x2="55" y2="154" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>`,
          },
          arrow: {
            n: 1, desc: '1 horizontal line through the tip and shaft centre',
            body: `<polygon points="28,74 96,74 96,46 152,92 96,138 96,110 28,110" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="16" y1="92" x2="164" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterX: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="44,34 68,34 90,72 112,34 136,34 104,92 136,150 112,150 90,112 68,150 44,150 76,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterI: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="46,34 134,34 134,56 102,56 102,128 134,128 134,150 46,150 46,128 78,128 78,56 46,56" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          oval: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<ellipse cx="90" cy="92" rx="60" ry="38" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="36" x2="90" y2="148" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="18" y1="92" x2="162" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          regPent: {
            n: 5, desc: '5 lines of symmetry, each from a vertex to the midpoint of the opposite side',
            body: `<polygon points="90,32 146,72 124,138 56,138 34,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="152" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="156" y1="68" x2="40" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="24" y1="68" x2="140" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="132" y1="148" x2="58" y2="48" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="48" y1="148" x2="122" y2="48" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>`,
          },
        };
        const vL = `<line x1="90" y1="14" x2="90" y2="170" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`;
        const hL = `<line x1="16" y1="92" x2="164" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`;
        const d1L = `<line x1="24" y1="26" x2="156" y2="158" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`;
        const d2L = `<line x1="156" y1="26" x2="24" y2="158" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`;
        const radL = (k, startDeg = -90) => {
          let out = '';
          for (let i = 0; i < k; i++) {
            const a = (startDeg + i * (180 / k)) * Math.PI / 180;
            const dx = 74 * Math.cos(a), dy = 74 * Math.sin(a);
            out += `<line x1="${(90 - dx).toFixed(1)}" y1="${(92 - dy).toFixed(1)}" x2="${(90 + dx).toFixed(1)}" y2="${(92 + dy).toFixed(1)}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>`;
          }
          return out;
        };
        const regPolyPts = (sides, r, startDeg = -90) => Array.from({ length: sides }, (_, i) => {
          const a = (startDeg + i * (360 / sides)) * Math.PI / 180;
          return `${(90 + r * Math.cos(a)).toFixed(1)},${(92 + r * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        const starPts = (pts, rOut, rIn, startDeg = -90) => Array.from({ length: pts * 2 }, (_, i) => {
          const r = i % 2 === 0 ? rOut : rIn;
          const a = (startDeg + i * (180 / pts)) * Math.PI / 180;
          return `${(90 + r * Math.cos(a)).toFixed(1)},${(92 + r * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        Object.assign(shapes, {
          letterB: {
            n: 1, desc: '1 horizontal line through the middle',
            body: `<path d="M48,32 L98,32 A28,30 0 0,1 98,92 A28,30 0 0,1 98,152 L48,152 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <path d="M68,48 L94,48 A14,14 0 0,1 94,76 L68,76 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <path d="M68,108 L94,108 A14,14 0 0,1 94,136 L68,136 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: hL,
          },
          letterC: {
            n: 1, desc: '1 horizontal line through the centre',
            body: `<path d="M132,52 A56,56 0 1,0 132,132 L114,116 A34,34 0 1,1 114,68 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          letterD: {
            n: 1, desc: '1 horizontal line through the centre',
            body: `<path d="M46,32 L90,32 A56,60 0 0,1 90,152 L46,152 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <path d="M68,52 L88,52 A36,40 0 0,1 88,132 L68,132 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: hL,
          },
          letterE: {
            n: 1, desc: '1 horizontal line through the middle bar',
            body: `<polygon points="46,32 136,32 136,52 68,52 68,82 122,82 122,102 68,102 68,132 136,132 136,152 46,152" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          letterK: {
            n: 1, desc: '1 horizontal line through the centre',
            body: `<polygon points="46,32 68,32 68,84 114,32 140,32 88,92 140,152 114,152 68,100 68,152 46,152" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          letterO: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<ellipse cx="90" cy="92" rx="44" ry="60" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <ellipse cx="90" cy="92" rx="22" ry="38" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: vL + hL,
          },
          letterU: {
            n: 1, desc: '1 vertical line through the centre',
            body: `<path d="M44,34 L66,34 L66,104 A24,24 0 0,0 114,104 L114,34 L136,34 L136,104 A46,46 0 0,1 44,104 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          letterV: {
            n: 1, desc: '1 vertical line through the centre',
            body: `<polygon points="36,34 60,34 90,124 120,34 144,34 102,152 78,152" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          letterW: {
            n: 1, desc: '1 vertical line through the centre',
            body: `<polygon points="34,34 56,34 66,112 90,62 114,112 124,34 146,34 128,152 106,152 90,114 74,152 52,152" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          letterY: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<polygon points="38,34 62,34 90,82 118,34 142,34 102,100 102,152 78,152 78,100" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          isoTriUp: {
            n: 1, desc: '1 vertical line from the apex to the midpoint of the base',
            body: `<polygon points="90,22 136,154 44,154" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          isoTriDown: {
            n: 1, desc: '1 vertical line from the midpoint of the top base to the bottom vertex',
            body: `<polygon points="44,30 136,30 90,162" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          isoTriRight: {
            n: 1, desc: '1 horizontal line from the midpoint of the left side to the right vertex',
            body: `<polygon points="30,44 158,92 30,140" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          isoTriLeft: {
            n: 1, desc: '1 horizontal line from the left vertex to the midpoint of the right side',
            body: `<polygon points="150,44 22,92 150,140" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          rightIsoTri: {
            n: 1, desc: '1 diagonal line from the right-angle vertex to the midpoint of the hypotenuse',
            body: `<polygon points="38,144 38,40 142,144" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: d2L,
          },
          kiteVert: {
            n: 1, desc: '1 vertical line along the main diagonal',
            body: `<polygon points="90,22 136,72 90,162 44,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          kiteHoriz: {
            n: 1, desc: '1 horizontal line along the main diagonal',
            body: `<polygon points="22,92 72,46 162,92 72,138" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          rectTall: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<rect x="52" y="30" width="76" height="124" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          diamondSq: {
            n: 4, desc: '4 lines of symmetry (vertical, horizontal, and both 45° diagonals through opposite side midpoints)',
            body: `<polygon points="90,28 154,92 90,156 26,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL + d1L + d2L,
          },
          isoTrapDown: {
            n: 1, desc: '1 vertical line through the midpoints of the parallel sides',
            body: `<polygon points="32,48 148,48 118,136 62,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          isoTrapRight: {
            n: 1, desc: '1 horizontal line through the midpoints of the parallel sides',
            body: `<polygon points="46,34 134,64 134,120 46,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          ovalVert: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<ellipse cx="90" cy="92" rx="38" ry="62" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          regOct: {
            n: 8, desc: '8 lines of symmetry (4 through opposite vertices and 4 through opposite side midpoints)',
            body: `<polygon points="${regPolyPts(8, 58, 22.5)}" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: radL(8, 0),
          },
          star4: {
            n: 4, desc: '4 lines of symmetry (vertical, horizontal, and both diagonals)',
            body: `<polygon points="${starPts(4, 62, 22, -90)}" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL + d1L + d2L,
          },
          star5: {
            n: 5, desc: '5 lines of symmetry, each through a point and the opposite inner vertex',
            body: `<polygon points="${starPts(5, 62, 25, -90)}" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: radL(5, -90),
          },
          star6: {
            n: 6, desc: '6 lines of symmetry (3 through opposite outer points and 3 through opposite inner vertices)',
            body: `<polygon points="${starPts(6, 62, 32, -90)}" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: radL(6, -90),
          },
          plusCross: {
            n: 4, desc: '4 lines of symmetry (vertical, horizontal, and both diagonals)',
            body: `<polygon points="72,36 108,36 108,74 146,74 146,110 108,110 108,148 72,148 72,110 34,110 34,74 72,74" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL + d1L + d2L,
          },
          rectCross: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="74,46 106,46 106,76 154,76 154,108 106,108 106,138 74,138 74,108 26,108 26,76 74,76" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          latinCross: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<polygon points="76,26 104,26 104,68 136,68 136,96 104,96 104,162 76,162 76,96 44,96 44,68 76,68" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          heart: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<path d="M90,152 C34,116 26,64 56,42 C72,30 84,42 90,56 C96,42 108,30 124,42 C154,64 146,116 90,152 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          chevronUp: {
            n: 1, desc: '1 vertical line through the peak',
            body: `<polygon points="90,34 148,110 148,144 90,68 32,144 32,110" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          chevronRight: {
            n: 1, desc: '1 horizontal line through the tip',
            body: `<polygon points="38,34 72,34 144,92 72,150 38,150 110,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          hourglass: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="44,32 136,32 90,92" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="44,152 136,152 90,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          bowtie: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="30,44 30,140 90,92" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="150,44 150,140 90,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          semicircle: {
            n: 1, desc: '1 vertical line through the centre of the straight edge',
            body: `<path d="M30,120 A60,60 0 0,1 150,120 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          semicircleRight: {
            n: 1, desc: '1 horizontal line through the centre of the straight edge',
            body: `<path d="M62,32 A60,60 0 0,1 62,152 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          crescent: {
            n: 1, desc: '1 horizontal line through the centre',
            body: `<path d="M118,36 A58,58 0 1,0 118,148 A44,44 0 1,1 118,36 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: hL,
          },
          house: {
            n: 1, desc: '1 vertical line through the roof peak and centre of the base',
            body: `<polygon points="90,26 144,74 144,154 36,154 36,74" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          shield: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<path d="M40,34 L140,34 L140,94 Q140,138 90,156 Q40,138 40,94 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          arrowUp: {
            n: 1, desc: '1 vertical line through the tip and shaft centre',
            body: `<polygon points="90,26 138,82 110,82 110,156 70,156 70,82 42,82" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          doubleArrowH: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="20,92 56,56 56,76 124,76 124,56 160,92 124,128 124,108 56,108 56,128" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          doubleArrowV: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="90,22 126,58 106,58 106,126 126,126 90,162 54,126 74,126 74,58 54,58" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          archWindow: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<path d="M46,154 L46,84 A44,44 0 0,1 134,84 L134,154 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL,
          },
          stadium: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<path d="M56,56 L124,56 A36,36 0 0,1 124,128 L56,128 A36,36 0 0,1 56,56 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: vL + hL,
          },
          lShapeSym: {
            n: 1, desc: '1 diagonal line through the outer and inner corners',
            body: `<polygon points="38,40 68,40 68,114 142,114 142,144 38,144" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: d2L,
          },
        });
        const sh = shapes[kind];
        const svg = `<svg viewBox="0 0 180 184" width="165" height="168" aria-label="Figure for lines of symmetry">${sh.body}</svg>`;
        const solSvg = `<svg viewBox="0 0 180 184" width="120" height="122" style="vertical-align:middle;margin-left:10px;">${sh.body}${sh.lines}</svg>`;
        return {
          promptHtml: `<p class="q-text">Draw <b>all</b> the lines of symmetry on the figure below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="font-size:13px;color:#475569;text-align:left;">(State the number and position of lines of symmetry below, then verify with the worked solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Answer: ${sh.n} line${sh.n === 1 ? '' : 's'} of symmetry</b> — ${sh.desc}. ${solSvg}`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [4,3,2,5,1,0,3,2,3,1], [5,2,4,2,6,1,2,4,3,5],
        [7,5,6,5,8,4,5,6,7,3], [1,4,2,4,5,3,4,2,1,6],
        [8,6,7,8,5,8,6,4,7,5], [2,1,3,1,4,5,1,2,3,4],
        [6,4,5,6,3,6,5,2,4,6], [9,7,8,9,6,5,9,8,7,6],
        [3,5,2,5,4,1,5,3,2,5], [4,2,3,0,2,5,2,4,1,2],
        [7,9,8,7,6,7,8,5,9,7], [0,2,1,0,3,0,2,1,4,0],
        [5,7,6,8,7,4,7,5,6,7], [3,4,1,4,2,4,5,3,4,1],
        [8,5,6,8,7,8,5,9,6,8], [2,6,3,6,4,6,2,5,3,6],
        [2,3,3,3,1,2,0,3,4,7], [10,10,6,2,8,6,2,6,5,6],
        [5,2,4,2,2,2,5,4,4,0], [2,4,3,0,3,4,5,2,1,4],
        [9,12,6,9,5,9,5,8,9,10], [9,9,8,12,12,10,11,11,12,8],
        [2,4,4,8,4,7,4,3,3,5], [9,8,9,9,6,6,6,11,11,9],
        [1,3,2,0,1,0,3,0,0,3], [4,8,4,3,5,10,6,7,6,6],
        [4,4,5,4,2,2,4,8,6,7], [9,7,10,8,9,6,9,7,9,12],
        [5,9,9,12,8,10,9,5,9,12], [7,9,6,9,8,10,12,5,9,12],
        [7,11,5,8,4,7,11,7,3,7], [12,12,8,9,12,12,11,9,9,11],
        [10,9,7,10,10,6,11,10,9,11], [0,0,3,1,1,4,3,2,2,0],
        [2,1,0,0,3,1,4,2,5,1], [5,2,4,6,1,8,8,1,4,4],
        [10,11,12,8,9,8,12,12,10,9], [9,8,9,6,6,8,6,10,2,7],
        [4,5,2,3,6,6,10,9,2,6], [6,8,5,9,7,7,7,4,11,7],
        [9,12,9,8,5,12,11,11,9,7], [11,10,7,12,12,8,7,11,11,8],
        [3,5,5,3,9,1,5,4,1,7], [3,1,2,3,0,3,0,3,2,1],
        [8,6,7,5,5,6,5,9,1,5], [1,0,1,2,5,1,3,5,1,2],
        [5,4,4,5,2,9,8,5,5,7], [4,0,2,3,3,5,2,5,3,3],
        [9,12,8,8,11,11,9,7,10,11], [8,7,4,7,4,6,8,6,6,5],
        [12,9,12,9,11,8,9,12,11,12], [1,5,6,5,6,5,5,8,3,3],
        [6,4,6,6,5,9,6,5,7,5], [5,8,11,9,8,10,9,8,6,6],
        [12,11,6,9,9,12,9,6,7,5], [6,7,4,5,6,7,7,5,5,7],
        [8,8,12,11,12,7,11,8,11,11], [5,3,5,4,8,5,2,4,7,5],
        [8,9,6,9,9,12,10,6,11,8], [9,9,8,8,7,11,11,10,11,7],
        [7,11,6,5,7,7,4,10,10,3],
      ],
      render(scores) {
        const freq = {};
        scores.forEach((s) => { freq[s] = (freq[s] || 0) + 1; });
        const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
        const mode = Number(sorted[0][0]);
        const count = sorted[0][1];
        return {
          promptHtml: `<p class="q-text">Students&rsquo; scores on a quiz are shown below.</p>
            <p class="q-text" style="text-align:center;font-size:16px;letter-spacing:0.5px;margin:14px 0;">${scores.join(',&ensp; ')}</p>
            <p class="q-text">What is the modal score?</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The score <b>${mode}</b> occurs most frequently (${count} times).`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'numbers',
      syllabusObj: [187, 189],
      variants: [
        [22,6], [18,7], [25,8], [16,9],
        [24,5], [15,8], [28,6], [19,7],
        [21,9], [32,5], [17,8], [26,7],
        [23,6], [27,4], [14,9], [29,5],
        [48,4], [19,10], [31,6], [45,5],
        [15,10], [28,8], [30,4], [15,4],
        [40,9], [30,10], [35,5], [30,12],
        [37,4], [45,9], [41,4], [48,8],
        [38,10], [42,5], [17,7], [33,6],
        [39,12], [20,6], [42,7], [14,11],
        [15,12], [34,5], [34,7], [29,11],
        [32,12], [17,6], [47,8], [38,8],
        [16,6], [44,4], [40,4], [18,9],
        [37,12], [18,4], [45,11], [44,12],
        [36,8], [37,5], [13,10], [41,7],
        [30,6],
      ],
      render([mean, count]) {
        const sum = mean * count;
        return {
          promptHtml: `<p class="q-text">The mean of a set of numbers is ${mean}.</p>
            <p class="q-text">The sum of the set of numbers is ${sum}.</p>
            <p class="q-text">How many numbers are there in the set?</p>`,
          diagramHtml: '',
          answer: count,
          solutionHtml: `<b>Answer: ${count} numbers</b> — Number of values = Sum &divide; Mean = ${sum} &divide; ${mean} = <b>${count}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'minutes',
      syllabusObj: [180, 182],
      variants: [
        [["Nicolas","Devika","Indira","Lee","Keith"],[4,1,5,7,3],5,4],
        [["Nicolas","Devika","Indira","Lee","Keith"],[3,2,6,5,4],4,2],
        [["Asha","Bram","Cora","Dion","Ezra"],[5,2,4,6,3],6,3],
        [["Faye","Gino","Hana","Ivan","Jude"],[2,5,3,6,4],5,1],
        [["Kira","Liam","Maya","Noah","Omar"],[6,1,4,5,4],3,0],
        [["Priya","Quinn","Ravi","Sia","Toby"],[3,4,2,7,4],8,3],
        [["Uma","Vito","Wren","Xena","Yuri"],[4,3,5,2,6],5,4],
        [["Zara","Alan","Beth","Cole","Dina"],[2,6,3,5,4],7,1],
        [["Ella","Finn","Gina","Hugo","Iris"],[5,1,6,4,4],6,2],
        [["Jade","Kyle","Lina","Milo","Nora"],[4,2,3,6,5],4,4],
        [["Owen","Pia","Rico","Sara","Theo"],[3,5,4,6,2],10,2],
        [["Vera","Wade","Yara","Zane","Aida"],[6,2,5,4,3],5,0],
        [["Bria","Chad","Dawn","Eric","Fion"],[2,4,6,3,5],6,2],
        [["Gale","Hans","Ines","Joel","Kaye"],[5,3,4,7,1],4,3],
        [["Luka","Mona","Neil","Olga","Paul"],[3,6,2,5,4],9,1],
        [["Rita","Sean","Tina","Umar","Vina"],[4,5,3,6,2],7,3],
        [["Sia","Evan","Vera","Marco","Ben"],[3,2,8,5,5],7,2],
        [["Yara","Olga","Jude","Lila","Cole"],[5,6,5,4,6],3,0],
        [["Eli","Lola","Cade","Lila","Cara"],[8,3,1,6,1],5,0],
        [["Rhea","Caleb","Nadia","Faye","Sara"],[8,8,7,2,3],6,4],
        [["Sasha","Cole","Tariq","Gina","Bret"],[2,7,5,6,2],12,0],
        [["Dale","Kavita","Theo","Iris","Alex"],[7,2,8,4,5],8,4],
        [["Alex","Sean","Mina","Milo","Dion"],[4,5,7,3,3],8,0],
        [["Neil","Nora","Kyle","Shane","Nolan"],[7,8,4,5,8],5,0],
        [["Vera","Zara","Kaye","Finn","Theo"],[5,5,6,3,4],8,3],
        [["Kavita","Hugo","Adam","Ella","Davy"],[8,8,4,1,4],3,0],
        [["Luka","Maya","Sam","Nadia","Leo"],[8,7,6,8,5],7,4],
        [["Faye","Lisa","Naomi","Nadia","Kira"],[8,7,1,8,3],12,3],
        [["Rosa","Tessa","Eli","Shane","Bret"],[8,7,2,3,3],5,3],
        [["Adam","Ria","Boyd","Bria","Zane"],[3,4,7,5,6],5,2],
        [["Kyle","Alex","Lola","Marco","Jude"],[7,7,8,1,7],12,1],
        [["Ava","Jude","Anya","Rhea","Chloe"],[3,6,1,7,7],10,3],
        [["Gina","Boyd","Jude","Rosa","Gavin"],[7,6,1,6,4],4,2],
        [["Rosa","Simone","Sonia","Rohan","Ezra"],[4,1,5,1,2],9,1],
        [["Adam","Hugo","Pia","Derek","Ria"],[6,7,8,5,5],6,1],
        [["Rohan","Nadia","Aria","Ian","Duke"],[8,7,8,4,1],9,0],
        [["Alan","Jade","Dean","Lisa","Rico"],[4,1,7,5,5],10,2],
        [["Umar","Arlo","Davy","Neil","Dean"],[3,5,5,1,6],7,1],
        [["Cade","Vera","Alan","Naomi","Hugo"],[8,5,7,8,4],9,3],
        [["Omar","Sonia","Clay","Mateo","Bram"],[2,7,5,2,2],3,0],
        [["Chad","Alan","Ian","Iris","Jude"],[8,4,5,1,8],9,0],
        [["Davy","Amir","Mina","Lina","Nora"],[2,6,1,1,8],7,2],
        [["Boyd","Cole","Uma","Theo","Dan"],[8,1,5,8,1],5,2],
        [["Dane","Tessa","Neil","Dina","Olga"],[7,2,8,8,8],5,2],
        [["Marco","Theo","Sam","Lila","Amara"],[6,4,1,7,5],12,4],
        [["Tessa","Jaden","Elena","Drew","Olga"],[2,6,4,5,8],3,0],
        [["Cara","Aiden","Naomi","Hugo","Leah"],[7,8,5,5,2],8,2],
        [["Marco","Nia","Hans","Anya","Rhea"],[2,2,3,6,7],7,2],
        [["Kavita","Kira","Drew","Jade","Gavin"],[8,4,3,3,1],6,3],
        [["Andre","Wendy","Toby","Kira","Mona"],[6,5,6,1,3],10,4],
        [["Eva","Rohan","Owen","Luka","Bria"],[8,2,1,7,6],8,4],
        [["Gina","Yara","Sia","Naomi","Mona"],[6,1,6,2,2],6,2],
        [["Nolan","Vina","Gina","Tariq","Marcus"],[8,5,2,1,8],9,4],
        [["Vina","Jaden","Keith","Dan","Sara"],[3,6,5,8,2],3,0],
        [["Rhea","Tariq","Bret","Iris","Anya"],[6,6,5,1,3],7,2],
        [["Gino","Umar","Bria","Clay","Quinn"],[8,1,2,6,3],5,2],
        [["Chloe","Kira","Brad","Nora","Gina"],[8,5,8,8,1],10,0],
        [["Tina","Cole","Finn","Jade","Kaye"],[8,3,7,7,1],5,4],
        [["Paul","Lila","Rita","Aiden","Ines"],[4,2,5,1,7],12,1],
        [["Alex","Iris","Anika","Mona","Lisa"],[1,8,5,7,5],7,4],
        [["Iris","Chloe","Alan","Yara","Wendy"],[5,4,1,4,1],6,2],
      ],
      render([names, blocks, unitMin, targetIdx]) {
        const totalBlocks = blocks.reduce((s, b) => s + b, 0);
        const totalMin = totalBlocks * unitMin;
        const ans = blocks[targetIdx] * unitMin;
        const maxB = Math.max(...blocks);
        const ox = 92, oy = 32, gh = 175, gw = 290;
        const bh = gh / maxB;
        let grid = '';
        for (let r = 1; r <= maxB; r++) {
          const y = oy + gh - r * bh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#999" stroke-width="0.9"/>`;
        }
        const slot = gw / 5;
        const bw = 30;
        let bars = '';
        for (let i = 0; i < 5; i++) {
          const x = ox + i * slot + (slot - bw) / 2;
          for (let b = 0; b < blocks[i]; b++) {
            const y = oy + gh - (b + 1) * bh;
            bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" fill="#c4c4c4" stroke="#111" stroke-width="1.4"/>`;
          }
          bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${names[i]}</text>`;
        }
        const svg = `<svg viewBox="0 0 400 242" width="385" height="232" aria-label="Block graph of minutes spent playing">
          <defs>
            <marker id="bg-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Minutes Spent Playing</text>
          ${grid}${bars}
          <line x1="${ox}" y1="${oy + gh}" x2="${ox}" y2="${oy - 10}" stroke="#111" stroke-width="1.7" marker-end="url(#bg-a)"/>
          <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw + 10}" y2="${oy + gh}" stroke="#111" stroke-width="1.7" marker-end="url(#bg-a)"/>
          <text x="44" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">No. of minutes</text>
          <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Children</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The block graph below shows the number of minutes 5 children spent playing.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">The children spent a total of ${totalMin} minutes playing.</p>
            <p class="q-text" style="text-align:left;">How many minutes did ${names[targetIdx]} spend playing?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} minutes</b> — Total blocks = ${blocks.join(' + ')} = ${totalBlocks}. Each block represents ${totalMin} &divide; ${totalBlocks} = ${unitMin} minutes. ${names[targetIdx]} has ${blocks[targetIdx]} blocks = ${blocks[targetIdx]} &times; ${unitMin} = <b>${ans} minutes</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q36) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [95, 96],
      variants: [
        ["smartphone",1200,"12 1/2",12.5], ["tablet",1600,"12 1/2",12.5],
        ["laptop",2400,"12 1/2",12.5], ["bicycle",800,"12 1/2",12.5],
        ["television",2000,"12 1/2",12.5], ["speaker",640,"12 1/2",12.5],
        ["printer",960,"12 1/2",12.5], ["microwave",720,"12 1/2",12.5],
        ["camera",1440,"12 1/2",12.5], ["desk",560,"12 1/2",12.5],
        ["blender",480,"12 1/2",12.5], ["monitor",1040,"12 1/2",12.5],
        ["keyboard",400,"15",15], ["watch",600,"15",15],
        ["headset",320,"12 1/2",12.5], ["stove",3200,"12 1/2",12.5],
        ["refrigerator",3040,"12 1/2",12.5], ["washing machine",3280,"12 1/2",12.5],
        ["headphones",960,"12 1/2",12.5], ["soundbar",1920,"12 1/2",12.5],
        ["sofa",3200,"12 1/2",12.5], ["dining table",1360,"12 1/2",12.5],
        ["mattress",960,"12 1/2",12.5], ["sewing machine",3360,"12 1/2",12.5],
        ["air fryer",880,"12 1/2",12.5], ["espresso maker",1260,"15",15],
        ["lawn mower",3280,"12 1/2",12.5], ["vacuum cleaner",1920,"12 1/2",12.5],
        ["projector",1680,"12 1/2",12.5], ["smartwatch",240,"12 1/2",12.5],
        ["gaming console",3600,"12 1/2",12.5], ["guitar",2320,"12 1/2",12.5],
        ["treadmill",820,"20",20], ["water heater",360,"15",15],
        ["generator",720,"12 1/2",12.5], ["fan",720,"12 1/2",12.5],
        ["bookshelf",2960,"12 1/2",12.5], ["office chair",1200,"20",20],
        ["wardrobe",900,"20",20], ["dresser",3200,"12 1/2",12.5],
        ["oven",2480,"12 1/2",12.5], ["freezer",3040,"12 1/2",12.5],
        ["rice cooker",2320,"12 1/2",12.5], ["toaster",3440,"12 1/2",12.5],
        ["drone",2640,"12 1/2",12.5], ["power drill",3280,"12 1/2",12.5],
        ["tool chest",1580,"20",20], ["scooter",2880,"12 1/2",12.5],
        ["skateboard",2000,"12 1/2",12.5], ["kayak",720,"12 1/2",12.5],
        ["tent",480,"12 1/2",12.5], ["backpack",400,"12 1/2",12.5],
        ["luggage set",2000,"12 1/2",12.5], ["suit",640,"12 1/2",12.5],
        ["handbag",2720,"12 1/2",12.5], ["necklace",1280,"12 1/2",12.5],
        ["iron",1120,"12 1/2",12.5], ["kettle",1360,"12 1/2",12.5],
        ["juicer",300,"20",20], ["mixer",2160,"12 1/2",12.5],
        ["grill",640,"12 1/2",12.5],
      ],
      render([item, price, vatLabel, vatPct], S) {
        const vat = (price * vatPct) / 100;
        const ans = price + vat;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const vatHtml = vatLabel === '12 1/2' ? `${S.mixed(12, 1, 2)}%` : `${vatLabel}%`;
        return {
          promptHtml: `<p class="q-text">The price of a ${item} is $${fmt(price)} plus VAT of ${vatHtml}.</p>
            <p class="q-text">What is the final price of the ${item}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — VAT = ${vatPct}% of $${fmt(price)} = $${fmt(vat)}. Final price = $${fmt(price)} + $${fmt(vat)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'g',
      syllabusObj: [98],
      variants: [
        ["Kamini",10,12,180,"flour",[100,100,30,180,25]],
        ["Devon",10,15,160,"flour",[90,80,40,160,20]],
        ["Tessa",8,12,200,"flour",[80,90,32,200,24]],
        ["Andre",10,14,150,"flour",[100,80,35,150,25]],
        ["Maya",12,18,240,"flour",[120,100,36,240,30]],
        ["Nolan",10,16,120,"sugar",[100,120,30,200,25]],
        ["Sasha",8,14,160,"flour",[80,100,28,160,20]],
        ["Ravi",10,18,140,"flour",[95,90,30,140,25]],
        ["Zoe",12,15,180,"sugar",[110,180,36,220,30]],
        ["Liam",10,13,200,"flour",[100,110,40,200,30]],
        ["Kira",8,10,160,"butter",[160,96,32,200,24]],
        ["Omar",10,15,220,"flour",[110,100,35,220,25]],
        ["Priya",12,20,210,"flour",[120,96,42,210,30]],
        ["Caleb",10,11,190,"flour",[100,90,30,190,25]],
        ["Gina",8,18,120,"sugar",[88,120,24,184,20]],
        ["Shane",10,25,170,"flour",[100,95,30,170,25]],
        ["Amina",15,30,390,"flour",[150,195,60,390,60]],
        ["Amara",12,15,228,"flour",[144,168,48,228,36]],
        ["Adam",12,30,228,"flour",[120,156,48,228,24]],
        ["Anika",12,29,180,"sugar",[96,180,48,264,24]],
        ["Aiden",8,20,104,"sugar",[88,104,40,136,32]],
        ["Anya",8,10,112,"flour",[104,120,32,112,24]],
        ["Alan",10,20,250,"flour",[110,80,40,250,30]],
        ["Aria",8,19,96,"butter",[96,72,24,176,40]],
        ["Alex",6,12,42,"chocolate",[78,78,42,120,24]],
        ["Ava",6,16,54,"butter",[54,54,36,126,24]],
        ["Amir",12,20,216,"flour",[132,108,72,216,60]],
        ["Beth",8,14,96,"butter",[96,96,40,120,16]],
        ["Andre",10,18,180,"butter",[180,90,30,150,30]],
        ["Bria",6,11,114,"flour",[78,48,24,114,18]],
        ["Arlo",10,15,120,"butter",[120,130,60,220,30]],
        ["Cara",6,11,60,"butter",[60,54,24,132,18]],
        ["Chloe",15,34,330,"flour",[120,150,60,330,30]],
        ["Ben",8,13,168,"flour",[80,112,48,168,32]],
        ["Cora",8,13,144,"butter",[144,120,24,168,32]],
        ["Boyd",8,16,136,"flour",[112,64,32,136,32]],
        ["Dina",6,12,132,"flour",[72,60,30,132,12]],
        ["Brad",12,24,228,"flour",[168,168,36,228,36]],
        ["Bram",8,18,200,"flour",[88,88,48,200,40]],
        ["Ella",10,28,160,"flour",[120,80,50,160,50]],
        ["Eva",12,18,72,"chocolate",[156,168,72,264,60]],
        ["Cade",6,8,48,"butter",[48,72,36,96,24]],
        ["Caleb",15,24,240,"flour",[120,150,90,240,75]],
        ["Grace",10,30,80,"cereal",[100,130,30,160,80]],
        ["Carl",8,15,160,"flour",[80,104,48,160,16]],
        ["Hana",10,23,80,"cereal",[90,130,60,180,80]],
        ["Chad",15,20,45,"cereal",[135,165,75,315,45]],
        ["Ines",10,25,150,"sugar",[110,150,40,220,20]],
        ["Clay",12,19,192,"flour",[144,156,72,192,60]],
        ["Iris",15,18,165,"sugar",[165,165,75,300,75]],
        ["Cole",8,20,120,"sugar",[80,120,48,168,16]],
        ["Jade",6,11,84,"flour",[60,54,36,84,24]],
        ["Cory",8,24,160,"flour",[72,80,48,160,32]],
        ["Jana",15,32,345,"flour",[150,210,60,345,60]],
        ["Cruz",15,27,360,"flour",[135,150,60,360,45]],
        ["Kaye",6,9,90,"sugar",[66,90,18,84,18]],
        ["Dale",6,15,114,"flour",[60,48,30,114,12]],
        ["Lana",6,16,30,"cereal",[54,60,30,132,30]],
        ["Dan",8,21,64,"cereal",[88,80,24,184,64]],
        ["Lila",12,18,120,"sugar",[108,120,72,168,24]],
        ["Dane",6,16,90,"butter",[90,72,18,144,18]],
      ],
      render([name, baseCookies, wantCookies, targetAmt, targetIng, [but, sug, choc, flr, cer]]) {
        const ans = (targetAmt / baseCookies) * wantCookies;
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const pronoun = fem.includes(name) ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">A list of ingredients for ${baseCookies} cookies is shown below.</p>
            <p class="q-text" style="margin-top:8px;">Ingredients</p>
            <div style="margin:6px 0 12px 10px;line-height:1.5;font-size:14.5px;">
              ${but} g butter<br>${sug} g sugar<br>${choc} g chocolate<br>${flr} g flour<br>${cer} g cereal
            </div>
            <p class="q-text">${name} wants to make ${wantCookies} cookies. How much ${targetIng} would ${pronoun} need?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — For 1 cookie: ${targetAmt} &divide; ${baseCookies} = ${targetAmt / baseCookies} g of ${targetIng}. For ${wantCookies} cookies: ${targetAmt / baseCookies} &times; ${wantCookies} = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'unit', label: 'Unit Cost (Row 3):', prefix: '$' },
        { key: 'total', label: 'Total (Row 3):', prefix: '$' },
      ],
      syllabusObj: [18, 25],
      variants: [
        [["Cupcake",5,2],["Currant roll",9,3],["Doughnut",7,6]],
        [["Muffin",6,3],["Buns",8,2],["Patties",9,5]],
        [["Brownie",7,2],["Scone",5,4],["Tart",6,5]],
        [["Cookie",4,5],["Cake slice",12,2],["Pie",8,4]],
        [["Cupcake",6,3],["Croissant",11,2],["Doughnut",8,5]],
        [["Bagel",7,3],["Roll",6,4],["Pastry",9,4]],
        [["Muffin",8,2],["Bread roll",5,5],["Tart",7,6]],
        [["Biscuit",4,4],["Currant roll",10,3],["Doughnut",6,7]],
        [["Cupcake",5,4],["Scone",7,3],["Pie",11,4]],
        [["Brownie",8,3],["Bun",6,3],["Doughnut",5,8]],
        [["Puff",9,2],["Muffin",7,4],["Tart",8,5]],
        [["Cookie",3,6],["Currant roll",8,4],["Doughnut",7,5]],
        [["Cake slice",10,2],["Bun",6,5],["Patties",9,4]],
        [["Cupcake",6,4],["Croissant",9,3],["Doughnut",8,6]],
        [["Scone",5,3],["Muffin",8,4],["Pie",12,3]],
        [["Roll",4,5],["Brownie",9,3],["Doughnut",6,6]],
        [["Eclair",12,3],["Patties",9,9],["Waffle",12,8]],
        [["Cinnamon roll",16,8],["Pastry",16,9],["Pie",9,6]],
        [["Pie",8,2],["Coconut bake",3,2],["Scone",12,3]],
        [["Tart",14,9],["Croissant",15,3],["Pancake",11,6]],
        [["Scone",6,8],["Doughnut",8,2],["Eclair",15,7]],
        [["Patties",8,3],["Apple turnover",11,8],["Cupcake",16,5]],
        [["Danishes",7,2],["Cupcake",10,3],["Sweet bread",6,4]],
        [["Coconut bake",11,7],["Doughnut",5,5],["Eclair",13,3]],
        [["Bagel",11,4],["Biscuit",14,7],["Waffle",10,4]],
        [["Danishes",9,2],["Coconut bake",3,9],["Croissant",7,2]],
        [["Pie",8,5],["Doughnut",13,8],["Croissant",7,6]],
        [["Patties",15,2],["Pie",5,4],["Coconut bake",10,2]],
        [["Cake slice",13,4],["Cookie",16,8],["Patties",6,2]],
        [["Brownie",5,8],["Sweet bread",14,3],["Bread roll",9,6]],
        [["Puff",7,2],["Cookie",12,9],["Brownie",16,4]],
        [["Sweet bread",14,7],["Cheese pie",14,6],["Waffle",12,9]],
        [["Cake slice",10,5],["Apple turnover",12,3],["Sweet bread",3,2]],
        [["Muffin",13,4],["Cheesecake",11,8],["Danishes",4,8]],
        [["Brownie",13,7],["Cheesecake",13,8],["Bagel",16,9]],
        [["Apple turnover",5,2],["Cupcake",9,6],["Pastry",7,9]],
        [["Pastry",15,5],["Croissant",14,9],["Brownie",4,9]],
        [["Muffin",12,3],["Cookie",5,9],["Cinnamon roll",9,2]],
        [["Biscuit",4,2],["Cinnamon roll",6,3],["Coconut bake",4,6]],
        [["Croissant",12,3],["Pine tart",15,7],["Eclair",9,2]],
        [["Patties",14,5],["Bread roll",3,7],["Cinnamon roll",6,2]],
        [["Croissant",8,2],["Cinnamon roll",3,9],["Cookie",4,3]],
        [["Cheesecake",13,6],["Danishes",16,9],["Pine tart",5,3]],
        [["Pie",4,5],["Bagel",14,5],["Brownie",7,7]],
        [["Doughnut",11,7],["Muffin",11,3],["Eclair",6,3]],
        [["Cupcake",3,7],["Cheese pie",5,6],["Tart",15,7]],
        [["Cake slice",14,9],["Pine tart",8,9],["Danishes",16,5]],
        [["Tart",4,7],["Pine tart",8,9],["Apple turnover",11,2]],
        [["Brownie",9,4],["Apple turnover",12,3],["Croissant",8,7]],
        [["Bagel",8,9],["Cupcake",16,4],["Biscuit",14,4]],
        [["Brownie",14,8],["Eclair",4,8],["Cheesecake",5,9]],
        [["Apple turnover",16,2],["Muffin",16,5],["Cake slice",3,6]],
        [["Sweet bread",9,9],["Currant roll",12,9],["Cheesecake",6,4]],
        [["Pine tart",7,7],["Bread roll",14,6],["Apple turnover",10,7]],
        [["Apple turnover",3,9],["Cookie",10,5],["Currant roll",13,5]],
        [["Waffle",8,2],["Bread roll",3,7],["Bagel",9,2]],
        [["Doughnut",5,7],["Bread roll",10,6],["Cheese pie",6,6]],
        [["Scone",4,9],["Cupcake",12,2],["Pancake",6,6]],
        [["Cake slice",4,2],["Croissant",9,4],["Danishes",10,7]],
        [["Croissant",9,8],["Tart",15,3],["Cake slice",7,2]],
        [["Cake slice",11,4],["Cupcake",4,5],["Muffin",11,2]],
      ],
      render([[i1, u1, q1], [i2, u2, q2], [i3, u3, q3]]) {
        const t1 = u1 * q1, t2 = u2 * q2, t3 = u3 * q3;
        const grand = t1 + t2 + t3;
        const blank = `<span style="display:inline-block;width:54px;border-bottom:1.2px solid #111;">&nbsp;</span>`;
        const tbl = `<p style="text-align:center;font-weight:700;margin:4px 0 6px;">Shopping Bill</p>
          <table class="exam-table" style="width:90%;">
            <tr><th>Item</th><th>Unit Cost</th><th>Quantity</th><th>Total</th></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i1}</td><td>$${u1.toFixed(2)}</td><td>${q1}</td><td>$${t1.toFixed(2)}</td></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i2}</td><td>$${u2.toFixed(2)}</td><td>${q2}</td><td>$${t2.toFixed(2)}</td></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i3}</td><td>$ ${blank}</td><td>${q3}</td><td>$ ${blank}</td></tr>
            <tr><td colspan="3" style="text-align:left;padding-left:12px;font-weight:700;">Total</td><td style="font-weight:700;">$${grand.toFixed(2)}</td></tr>
          </table>`;
        return {
          promptHtml: `<p class="q-text">Complete the shopping bill shown below.</p>`,
          diagramHtml: tbl,
          answer: { unit: u3, total: t3 },
          solutionHtml: `<b>Answer: Unit Cost = $${u3.toFixed(2)}, Total = $${t3.toFixed(2)}</b> — ${i3} total = $${grand.toFixed(2)} &minus; ($${t1.toFixed(2)} + $${t2.toFixed(2)}) = $${t3.toFixed(2)}. Unit cost = $${t3.toFixed(2)} &divide; ${q3} = <b>$${u3.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        ["Gale",200,160,5,3,700], ["Marcus",200,150,5,4,600],
        ["Sonia",150,120,5,3,550], ["Derek",250,180,10,5,650],
        ["Nadia",100,90,5,4,450], ["Kyle",200,140,10,6,800],
        ["Tessa",300,210,5,3,750], ["Rohan",200,175,5,2,650],
        ["Mila",150,130,10,7,550], ["Andre",250,200,5,3,600],
        ["Zara",100,85,5,3,500], ["Liam",200,165,10,5,900],
        ["Priya",300,220,10,6,700], ["Owen",150,115,5,4,450],
        ["Kira",200,180,5,3,850], ["Caleb",250,190,5,4,550],
        ["Amina",150,250,5,7,560], ["Aaron",100,126,20,8,980],
        ["Amara",150,136,20,3,1430], ["Adam",100,154,20,6,1500],
        ["Anika",100,238,5,3,405], ["Aiden",250,166,20,2,890],
        ["Anya",150,253,20,6,1230], ["Aria",300,235,25,5,725],
        ["Amir",100,148,5,5,540], ["Andre",200,147,10,7,910],
        ["Bria",150,212,10,8,600], ["Arlo",100,139,5,2,470],
        ["Cara",300,176,5,12,600], ["Axel",200,120,25,7,850],
        ["Chloe",200,212,10,5,340], ["Ben",200,153,20,10,1080],
        ["Cora",100,137,25,3,875], ["Boyd",100,167,20,11,1020],
        ["Dina",250,140,20,8,1370], ["Brad",100,165,10,8,220],
        ["Elena",300,133,5,8,710], ["Bram",150,83,10,5,460],
        ["Eva",100,98,25,8,1100], ["Cade",250,209,10,2,800],
        ["Faye",100,104,5,5,345], ["Caleb",100,175,5,5,480],
        ["Grace",200,245,20,11,500], ["Carl",250,224,5,3,685],
        ["Hana",100,146,20,10,740], ["Chad",250,162,5,4,640],
        ["Ines",250,133,5,5,595], ["Clay",100,231,10,4,870],
        ["Iris",300,112,20,9,1000], ["Cole",150,179,5,3,485],
        ["Jade",150,249,10,8,1050], ["Jana",150,208,5,6,560],
        ["Cruz",200,221,5,4,495], ["Kaye",100,180,10,3,220],
        ["Dale",100,116,5,6,350], ["Lana",300,242,25,4,1025],
        ["Lila",250,256,25,9,1375], ["Dane",200,143,5,6,290],
        ["Lina",100,133,10,8,410], ["Davy",300,177,20,7,1160],
        ["Lisa",250,162,5,5,525],
      ],
      render([name, baseQty, baseCost, setSize, setCost, totalQty]) {
        const extra = totalQty - baseQty;
        const sets = extra / setSize;
        const extraCost = sets * setCost;
        const ans = baseCost + extraCost;
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const pronoun = fem.includes(name) ? 'she' : 'he';
        const tbl = `<table class="exam-table" style="width:74%;">
          <tr><th>No. of Postcards</th><th>Cost</th></tr>
          <tr><td style="text-align:left;padding-left:12px;">First ${baseQty}</td><td>$${baseCost.toFixed(2)}</td></tr>
          <tr><td style="text-align:left;padding-left:12px;">Every additional set of ${setSize}</td><td>$${setCost.toFixed(2)}</td></tr>
        </table>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the cost of printing postcards at a printery.</p>`,
          diagramHtml: `${tbl}<p class="q-text" style="text-align:left;margin-top:10px;">${name} printed ${totalQty} postcards. How much did ${pronoun} pay?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Additional postcards = ${totalQty} &minus; ${baseQty} = ${extra}. Number of sets of ${setSize} = ${extra} &divide; ${setSize} = ${sets}. Extra cost = ${sets} &times; $${setCost.toFixed(2)} = $${extraCost.toFixed(2)}. Total = $${baseCost.toFixed(2)} + $${extraCost.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'balloons',
      syllabusObj: [23, 29],
      variants: [
        ["Nick",4,108,14], ["Sara",5,95,12], ["Devon",3,115,16], ["Kira",6,84,15],
        ["Tariq",4,124,18], ["Maya",5,112,15], ["Liam",3,130,12], ["Zoe",4,98,15],
        ["Ravi",6,78,16], ["Asha",5,104,14], ["Omar",4,116,15], ["Leah",3,145,18],
        ["Cole",5,86,16], ["Nia",6,92,14], ["Jude",4,125,12], ["Mila",5,94,18],
        ["Amina",4,131,10], ["Aaron",3,143,15], ["Amara",7,67,24], ["Aiden",7,127,17],
        ["Anya",8,65,23], ["Alan",5,135,19], ["Aria",6,88,15], ["Alex",4,113,21],
        ["Ava",8,83,21], ["Beth",5,93,17], ["Andre",5,145,13], ["Bria",8,124,23],
        ["Arlo",4,124,21], ["Cara",6,150,23], ["Axel",3,134,14], ["Ben",3,68,19],
        ["Cora",8,100,24], ["Boyd",3,106,13], ["Brad",4,67,18], ["Elena",5,151,19],
        ["Bram",6,131,18], ["Ella",3,120,21], ["Bret",4,112,23], ["Eva",4,92,13],
        ["Cade",6,123,15], ["Faye",6,121,17], ["Caleb",8,79,10], ["Grace",7,79,20],
        ["Carl",3,135,21], ["Hana",3,105,16], ["Chad",6,64,18], ["Ines",3,86,23],
        ["Clay",3,97,16], ["Iris",6,136,21], ["Cole",7,122,22], ["Jade",7,90,22],
        ["Cory",5,106,21], ["Jana",3,87,16], ["Cruz",6,131,20], ["Kaye",7,117,10],
        ["Dale",5,103,24], ["Dan",4,106,17], ["Lila",8,78,21], ["Dane",6,142,21],
        ["Lina",7,118,24],
      ],
      render([name, boxes, perBox, perBag]) {
        const total = boxes * perBox;
        const fullBags = Math.floor(total / perBag);
        const rem = total % perBag;
        const ans = perBag - rem;
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const pronoun = fem.includes(name) ? 'she' : 'he';
        const capPro = pronoun === 'she' ? 'She' : 'He';
        return {
          promptHtml: `<p class="q-text">${name} has ${boxes} boxes of balloons. Each box contains ${perBox} balloons. ${name} packs the balloons into party bags. ${capPro} packs ${perBag} balloons into each party bag.</p>
            <p class="q-text">How many <b>more</b> balloons would ${pronoun} need to fill the last party bag?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} balloons</b> — Total balloons = ${boxes} &times; ${perBox} = ${total}. Dividing: ${total} &divide; ${perBag} = ${fullBags} full bags with <b>${rem}</b> balloons left over. To fill the last bag of ${perBag}: ${perBag} &minus; ${rem} = <b>${ans} more balloons</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'dots', label: 'Number of dots in the 5th element:', unit: 'dots' },
        { key: 'desc', label: 'Describe the pattern (self-checked):' },
      ],
      syllabusObj: [39, 120],
      variants: [
        [6,7,-1,-1], [7,6,-1,-1], [6,6,-1,-1], [7,7,-1,-1],
        [6,8,-1,-1], [8,6,-1,-1], [7,8,-1,-1], [1,2,1,1],
        [1,1,1,1], [2,2,1,1], [1,3,1,1], [2,3,1,1],
        [6,9,-1,-1], [8,7,-1,-1], [7,9,-1,-1], [2,4,1,1],
        [9,8,-1,0], [1,8,1,0], [9,8,0,-1], [3,1,0,1],
        [6,2,-1,0], [3,8,1,-1], [8,4,-1,0], [10,2,0,1],
        [3,10,1,-1], [5,6,0,-1], [1,4,1,0], [7,10,-1,-1],
        [6,2,0,1], [2,7,0,-1], [7,9,0,-1], [10,7,0,-1],
        [10,10,-1,0], [1,8,1,-1], [10,3,0,1], [2,3,0,1],
        [5,5,1,0], [7,6,0,-1], [6,9,-1,0], [8,5,-1,1],
        [1,7,1,0], [3,6,1,-1], [7,5,0,1], [6,10,-1,-1],
        [4,8,1,0], [3,2,1,0], [4,3,1,1], [4,5,1,0],
        [10,3,-1,1], [9,9,0,-1], [9,1,-1,1], [5,5,1,1],
        [2,6,1,-1], [8,5,0,1], [10,2,-1,0], [5,9,1,-1],
        [5,2,1,1], [3,9,1,0], [5,4,1,1], [6,4,-1,0],
        [7,3,-1,1],
      ],
      render([c0, r0, dc, dr]) {
        const dims = [0, 1, 2, 3, 4, 5].map((i) => [c0 + i * dc, r0 + i * dr]);
        const counts = dims.map(([c, r]) => c * r);
        const [c5, r5] = dims[4];
        const ansDots = counts[4];
        const sp = 10, baseY = 102;
        let xCur = 18;
        let els = '';
        const ords = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
        for (let i = 0; i < 6; i++) {
          const [cols, rows] = dims[i];
          const w = Math.max(cols, 2) * sp;
          if (i !== 4) {
            for (let r = 0; r < rows; r++) {
              for (let c = 0; c < cols; c++) {
                els += `<circle cx="${xCur + c * sp}" cy="${baseY - r * sp}" r="2.7" fill="#111"/>`;
              }
            }
          }
          const cxLbl = xCur + ((cols - 1) * sp) / 2;
          els += `<text x="${cxLbl.toFixed(1)}" y="${baseY + 26}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${ords[i]}</text>`;
          xCur += w + 24;
        }
        const svg = `<svg viewBox="0 0 ${Math.max(460, xCur)} 148" width="445" height="142" aria-label="Dot array pattern with 5th element missing">
          ${els}
          <text x="${Math.max(460, xCur) / 2}" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Elements</text>
        </svg>`;
        let solDotsSvg = `<svg viewBox="0 0 ${c5 * 12 + 12} ${r5 * 12 + 12}" width="${c5 * 12 + 12}" height="${r5 * 12 + 12}" style="vertical-align:middle;margin-left:8px;">`;
        for (let r = 0; r < r5; r++) {
          for (let c = 0; c < c5; c++) {
            solDotsSvg += `<circle cx="${8 + c * 12}" cy="${8 + r * 12}" r="3" fill="#1d4ed8"/>`;
          }
        }
        solDotsSvg += `</svg>`;
        const part = (d, noun) => `${Math.abs(d)} ${noun}${Math.abs(d) === 1 ? '' : 's'}`;
        let dirWord;
        if (dc !== 0 && dr !== 0 && Math.sign(dc) === Math.sign(dr)) {
          dirWord = `${dc < 0 ? 'decreases' : 'increases'} by ${part(dc, 'column')} and ${part(dr, 'row')}`;
        } else if (dc !== 0 && dr !== 0) {
          dirWord = `${dc < 0 ? 'decreases' : 'increases'} by ${part(dc, 'column')} and ${dr < 0 ? 'decreases' : 'increases'} by ${part(dr, 'row')}`;
        } else if (dc !== 0) {
          dirWord = `${dc < 0 ? 'decreases' : 'increases'} by ${part(dc, 'column')} while keeping ${r0} row${r0 === 1 ? '' : 's'}`;
        } else {
          dirWord = `keeps ${c0} column${c0 === 1 ? '' : 's'} while ${dr < 0 ? 'decreasing' : 'increasing'} by ${part(dr, 'row')}`;
        }
        return {
          promptHtml: `<p class="q-text">A number pattern is shown below. The 5th element is not shown.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Draw the 5th element and describe the pattern.</p>`,
          answer: { dots: ansDots, desc: null },
          solutionHtml: `<b>Answer: ${ansDots} dots (${c5} columns &times; ${r5} rows)</b> — Each consecutive element ${dirWord} (counts: ${counts.join(', ')}). The 5th element is a ${c5} &times; ${r5} grid of <b>${ansDots} dots</b>: ${solDotsSvg}`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [99, 25],
      variants: [
        ["table","chair","chairs",4,3,280], ["table","chair","chairs",5,3,360],
        ["table","chair","chairs",4,4,320], ["desk","stool","stools",3,4,350],
        ["sofa","cushion","cushions",5,4,540], ["table","chair","chairs",6,3,450],
        ["jacket","shirt","shirts",3,2,250], ["bed","pillow","pillows",4,5,450],
        ["coat","hat","hats",5,2,210], ["table","chair","chairs",4,5,540],
        ["shelf","box","boxes",6,4,300], ["bag","wallet","wallets",3,3,240],
        ["table","chair","chairs",5,4,495], ["lamp","bulb","bulbs",4,3,175],
        ["table","bench","benches",3,2,400], ["desk","chair","chairs",5,3,440],
        ["jacket","shirt","shirts",5,4,702], ["dress","scarf","scarves",6,5,649],
        ["jacket","shirt","shirts",4,5,810], ["sofa","cushion","cushions",2,6,344],
        ["dress","scarf","scarves",2,6,760], ["jacket","shirt","shirts",3,6,729],
        ["coat","hat","hats",7,5,912], ["table","chair","chairs",2,2,288],
        ["desk","stool","stools",3,3,300], ["desk","stool","stools",7,2,351],
        ["bag","wallet","wallets",2,4,114], ["grill","tongs","tongs",5,2,315],
        ["jacket","shirt","shirts",4,5,675], ["bag","wallet","wallets",2,5,154],
        ["bag","wallet","wallets",5,4,594], ["sofa","cushion","cushions",7,2,540],
        ["blender","jar","jars",3,4,231], ["coat","hat","hats",3,4,546],
        ["table","bench","benches",7,3,450], ["blender","jar","jars",5,2,147],
        ["desk","chair","chairs",5,3,400], ["tent","lantern","lanterns",3,5,712],
        ["blender","jar","jars",2,2,356], ["cabinet","tray","trays",6,5,572],
        ["sofa","cushion","cushions",4,5,360], ["dress","scarf","scarves",7,4,418],
        ["bike","helmet","helmets",2,3,180], ["dress","scarf","scarves",3,3,276],
        ["jacket","shirt","shirts",3,3,426], ["desk","chair","chairs",2,2,316],
        ["desk","chair","chairs",6,2,680], ["bed","pillow","pillows",5,3,736],
        ["blender","jar","jars",2,2,224], ["bike","helmet","helmets",4,3,168],
        ["sofa","cushion","cushions",5,6,440], ["lamp","bulb","bulbs",5,5,740],
        ["jacket","shirt","shirts",3,4,245], ["lamp","bulb","bulbs",6,2,456],
        ["jacket","shirt","shirts",5,4,459], ["laptop","mouse","mice",6,5,275],
        ["dress","scarf","scarves",2,5,518], ["blender","jar","jars",5,3,256],
        ["bag","wallet","wallets",4,2,408], ["blender","jar","jars",4,5,846],
        ["lamp","bulb","bulbs",7,2,801],
      ],
      render([big, small, smallPl, nSmall, mult, total]) {
        const units = mult + nSmall;
        const oneSmall = total / units;
        const ans = oneSmall * mult;
        return {
          promptHtml: `<p class="q-text">The cost of 1 ${big} and ${nSmall} ${smallPl} is $${total.toFixed(2)}.</p>
            <p class="q-text">The cost of 1 ${big} is ${mult} times the cost of 1 ${small}.</p>
            <p class="q-text">Calculate the cost of 1 ${big}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — 1 ${big} = ${mult} ${smallPl}, so total cost = ${mult} + ${nSmall} = ${units} equal parts = $${total.toFixed(2)}. Cost of 1 ${small} = $${total.toFixed(2)} &divide; ${units} = $${oneSmall.toFixed(2)}. Cost of 1 ${big} = ${mult} &times; $${oneSmall.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Top circle (A):' },
        { key: 'b', label: 'Bottom-left circle (B):' },
        { key: 'c', label: 'Bottom-middle circle (C):' },
        { key: 'd', label: 'Bottom-right circle (D):' },
      ],
      syllabusObj: [82, 86],
      variants: [
        [1.2,0.7,0.5,0.3,0.2,0.6,0.4], [1.5,0.8,0.6,0.4,0.3,0.7,0.5],
        [1.8,0.9,0.7,0.5,0.4,0.8,0.6], [1.4,0.9,0.6,0.3,0.2,0.7,0.5],
        [1.6,0.9,0.7,0.4,0.3,0.8,0.5], [1.5,0.9,0.7,0.2,0.4,0.5,0.6],
        [1.7,0.9,0.8,0.5,0.3,1,0.4], [1.8,1,0.8,0.3,0.5,0.6,0.7],
        [2,1.1,0.9,0.5,0.4,1,0.6], [1.7,1,0.8,0.3,0.4,0.7,0.6],
        [1.9,1.1,0.8,0.5,0.3,1,0.6], [2.1,1.2,0.9,0.5,0.4,1,0.7],
        [1.6,1.1,0.8,0.2,0.3,0.7,0.6], [2.2,1.3,1,0.5,0.4,1.1,0.7],
        [2.4,1.4,1,0.6,0.4,1.2,0.8], [2.3,1.3,1,0.6,0.4,1.2,0.7],
        [2.2,1.1,0.5,0.8,0.3,1,0.9], [2.7,1.4,1.2,0.5,0.8,0.9,1],
        [2.3,1.4,1,0.7,0.2,1.5,0.6], [1.5,1.2,1,0.1,0.2,0.9,0.4],
        [1.6,1,0.7,0.1,0.5,0.3,0.8], [2.6,1.4,0.7,1.1,0.1,1.7,0.8],
        [2.9,1.8,1.5,0.5,0.6,1.4,0.9], [2.2,1.1,0.5,0.9,0.2,1.2,0.8],
        [2.3,1.7,1.4,0.5,0.1,1.8,0.4], [2.3,1.7,1.2,0.2,0.4,1,0.9],
        [2.8,1.3,1.1,0.5,1,0.6,1.2], [1.6,0.9,0.1,0.4,0.3,0.2,1.1],
        [2.2,1,0.4,0.7,0.5,0.6,1.1], [1.9,0.8,0.4,0.9,0.2,1.1,0.6],
        [2.7,1.5,1.3,0.5,0.7,1.1,0.9], [2.6,1,0.6,1.2,0.4,1.4,0.8],
        [2.2,0.4,0.2,1.1,0.7,0.6,0.9], [2.7,1.8,1.6,0.1,0.8,0.9,1],
        [1.6,1,0.8,0.5,0.1,1.2,0.3], [1.8,1,0.2,0.5,0.3,0.4,1.1],
        [2.4,1.8,1.6,0.2,0.4,1.4,0.6], [1.9,1.2,0.7,0.2,0.5,0.4,1],
        [2.8,1.5,0.9,0.8,0.5,1.2,1.1], [2.4,1.6,1.2,0.2,0.6,0.8,1],
        [2.2,1.4,0.7,0.6,0.2,1.1,0.9], [2.5,1.8,1.5,0.1,0.6,1,0.9],
        [3.1,1.7,1.3,0.8,0.6,1.5,1], [2.5,1.8,1.4,0.5,0.2,1.7,0.6],
        [2.2,1.3,0.4,0.6,0.3,0.7,1.2], [2.4,1.2,0.8,0.7,0.5,1,0.9],
        [2.6,0.5,0.3,1.1,1,0.4,1.2], [1.9,1,0.7,0.8,0.1,1.4,0.4],
        [2.3,1.4,1,0.6,0.3,1.3,0.7], [2.6,1.8,0.9,0.7,0.1,1.5,1],
        [1.6,0.4,0.1,0.9,0.3,0.7,0.6], [2.8,1.4,1,1.1,0.3,1.8,0.7],
        [3,1.4,1.3,0.9,0.7,1.5,0.8], [1.5,0.9,0.3,0.2,0.4,0.1,1],
        [2.5,1.5,1.1,0.8,0.2,1.7,0.6], [2.4,0.8,0.7,1.2,0.4,1.5,0.5],
        [3.1,1.8,1.6,0.5,0.8,1.3,1], [1.9,1,0.3,0.7,0.2,0.8,0.9],
        [2.6,0.4,0.3,1.2,1,0.5,1.1], [2.7,1.7,1.1,0.4,0.6,0.9,1.2],
        [2.3,1.1,1,0.9,0.3,1.6,0.4],
      ],
      render([S, mL, mR, a, b, c, d]) {
        const choices = [a, b, c, d].sort((x, y) => x - y);
        const sumChoices = Number((a + b + c + d).toFixed(1));
        const svg = `<svg viewBox="0 0 280 226" width="260" height="210" aria-label="Number triangle with circles">
          <polygon points="140,34 46,192 234,192" fill="none" stroke="#111" stroke-width="1.5"/>
          <circle cx="140" cy="34" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="140" y="39" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">A</text>
          <circle cx="93" cy="113" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="93" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${mL.toFixed(1)}</text>
          <circle cx="187" cy="113" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="187" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${mR.toFixed(1)}</text>
          <circle cx="46" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="46" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">B</text>
          <circle cx="140" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="140" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">C</text>
          <circle cx="234" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="234" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">D</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows a triangle. On each side of the triangle there are 3 circles. The sum of the numbers on each side is ${S.toFixed(1)}.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Use the decimals below to complete the triangle.</p>
            <div style="display:flex;justify-content:space-around;max-width:340px;margin:10px auto 4px;font-size:15px;font-weight:700;">
              ${choices.map((x) => `<span>${x.toFixed(1)}</span>`).join('')}
            </div>`,
          answer: { a, b, c, d },
          solutionHtml: `<b>Answer: A = ${a.toFixed(1)}, B = ${b.toFixed(1)}, C = ${c.toFixed(1)}, D = ${d.toFixed(1)}</b> — Sum of the 4 decimals = ${sumChoices.toFixed(1)}. Since the bottom row (B + C + D) = ${S.toFixed(1)}, top circle A = ${sumChoices.toFixed(1)} &minus; ${S.toFixed(1)} = <b>${a.toFixed(1)}</b>. Then B = ${S.toFixed(1)} &minus; ${mL.toFixed(1)} &minus; ${a.toFixed(1)} = <b>${b.toFixed(1)}</b>, D = ${S.toFixed(1)} &minus; ${mR.toFixed(1)} &minus; ${a.toFixed(1)} = <b>${d.toFixed(1)}</b>, and C = ${S.toFixed(1)} &minus; ${b.toFixed(1)} &minus; ${d.toFixed(1)} = <b>${c.toFixed(1)}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [170, 175],
      variants: [
        ["Aliya","mall",3,5,25], ["Marcus","library",4,10,35],
        ["Sasha","cinema",2,15,40], ["Devon","park",5,5,30],
        ["Nadia","market",9,20,45], ["Kyle","stadium",6,10,25],
        ["Maya","museum",10,15,35], ["Ravi","beach",1,5,20],
        ["Kira","zoo",11,10,40], ["Liam","school",8,20,35],
        ["Zara","clinic",3,15,45], ["Omar","gym",7,5,35],
        ["Tessa","bakery",4,25,40], ["Andre","station",12,10,30],
        ["Priya","mall",5,15,50], ["Caleb","arena",6,20,45],
        ["Amina","stadium",3,0,30], ["Aaron","clinic",1,30,40],
        ["Amara","theatre",10,20,55], ["Adam","harbour",4,30,30],
        ["Anika","pool",10,5,15], ["Aiden","cinema",7,40,25],
        ["Anya","beach",10,40,30], ["Alan","bakery",11,35,15],
        ["Aria","supermarket",9,30,45], ["Alex","plaza",5,20,55],
        ["Ava","studio",5,45,55], ["Amir","market",8,50,50],
        ["Beth","school",1,45,55], ["Andre","arena",3,45,30],
        ["Bria","airport",8,0,50], ["Arlo","bookstore",1,5,15],
        ["Cara","library",11,40,25], ["Axel","museum",8,45,35],
        ["Chloe","gym",5,35,50], ["Ben","pharmacy",7,20,35],
        ["Cora","garden",7,10,55], ["Boyd","rink",2,5,50],
        ["Dina","park",10,50,15], ["Brad","zoo",3,35,20],
        ["Elena","station",12,55,40], ["Bram","office",10,20,50],
        ["Ella","arcade",8,5,30], ["Bret","mall",12,10,50],
        ["Eva","stadium",7,50,20], ["Cade","clinic",8,30,30],
        ["Faye","theatre",4,55,40], ["Caleb","harbour",3,45,50],
        ["Grace","pool",4,0,50], ["Carl","cinema",1,45,55],
        ["Hana","beach",9,20,25], ["Chad","bakery",9,0,25],
        ["Ines","supermarket",8,5,50], ["Clay","plaza",9,30,55],
        ["Iris","studio",7,0,35], ["Cole","market",2,5,50],
        ["Jade","school",5,25,20], ["Cory","arena",10,0,40],
        ["Jana","airport",2,35,15], ["Cruz","bookstore",8,50,15],
        ["Kaye","library",2,50,20],
      ],
      render([name, place, arrH, arrM, dur], S) {
        let tot = arrH * 60 + arrM - dur;
        if (tot < 60) tot += 12 * 60;
        const depH = Math.floor(tot / 60);
        const depM = tot % 60;
        const depStr = `${depH}:${String(depM).padStart(2, '0')}`;
        const arrStr = `${arrH}:${String(arrM).padStart(2, '0')}`;
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const pronoun = fem.includes(name) ? 'Her' : 'His';
        return {
          promptHtml: `<p class="q-text">The clock below shows the time ${name} arrived at the ${place}. ${pronoun} journey from home to the ${place} took ${dur} minutes.</p>`,
          diagramHtml: `${S.analogClock(arrH, arrM)}<p class="q-text" style="text-align:left;margin-top:8px;">At what time did ${name} leave home?</p>`,
          answer: [depStr, depStr.replace(':', '.'), `${depH} ${String(depM).padStart(2, '0')}`],
          solutionHtml: `<b>Answer: ${depStr}</b> — The clock shows ${arrStr}. Subtracting ${dur} minutes from ${arrStr} gives <b>${depStr}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 43],
      variants: [
        [130,40], [150,30], [110,20], [140,24],
        [120,36], [160,44], [100,18], [170,50],
        [124,28], [146,34], [116,22], [136,42],
        [154,26], [108,32], [164,38], [142,48],
        [232,24], [230,32], [221,35], [142,52],
        [174,52], [184,28], [84,18], [145,49],
        [97,15], [137,39], [221,21], [200,68],
        [227,17], [218,30], [149,31], [83,21],
        [140,34], [228,50], [117,37], [216,60],
        [148,40], [211,35], [76,20], [109,35],
        [224,14], [124,14], [122,40], [235,39],
        [161,39], [129,23], [234,44], [189,33],
        [200,20], [184,42], [125,17], [146,36],
        [173,35], [91,15], [198,18], [194,62],
        [112,18], [212,14], [193,61], [159,37],
        [204,70],
      ],
      render([totalLen, overlap]) {
        const ans = (totalLen + overlap) / 2;
        const svg = `<svg viewBox="0 0 430 104" width="415" height="100" aria-label="Two overlapping pieces of cardboard">
          <defs>
            <marker id="ol-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ol-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="18" y1="16" x2="412" y2="16" stroke="#111" stroke-width="1.15" marker-start="url(#ol-s)" marker-end="url(#ol-e)"/>
          <rect x="180" y="6" width="70" height="18" fill="#fff"/>
          <text x="215" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${totalLen} cm</text>
          <rect x="18" y="30" width="234" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <rect x="178" y="26" width="234" height="46" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
          <text x="98" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Card A</text>
          <text x="295" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Card B</text>
          <line x1="178" y1="86" x2="252" y2="86" stroke="#111" stroke-width="1.15" marker-start="url(#ol-s)" marker-end="url(#ol-e)"/>
          <text x="215" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${overlap} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Two identical pieces of cardboard were stuck together as shown below. The length of the overlapping portion is ${overlap} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What was the length of <b>each</b> piece of cardboard before they were stuck together?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Combined length of both pieces before overlapping = ${totalLen} + ${overlap} = ${totalLen + overlap} cm. Since the two pieces are identical, each piece = ${totalLen + overlap} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 3, answerType: 'number', unit: 'm',
      syllabusObj: [142, 143],
      variants: [
        ["Mr. Dawson",100,60,65,40], ["Mrs. Singh",80,50,50,35],
        ["Mr. Ali",90,55,60,30], ["Ms. Grant",120,70,75,45],
        ["Mr. Charles",85,45,55,30], ["Mrs. Peters",110,65,70,40],
        ["Mr. Khan",75,50,45,35], ["Ms. Joseph",95,60,60,35],
        ["Mr. Thomas",105,55,65,35], ["Mrs. Baptiste",130,80,85,50],
        ["Mr. Ramkissoon",70,45,40,25], ["Ms. Henry",88,52,56,36],
        ["Mr. Gomez",115,75,70,45], ["Mrs. Clarke",92,58,58,38],
        ["Mr. Noel",108,64,68,42], ["Ms. Francis",84,54,52,34],
        ["Mr. Maharaj",145,66,79,38], ["Mrs. Mohammed",95,76,55,47],
        ["Ms. Williams",124,81,84,59], ["Mr. Persad",145,92,79,57],
        ["Mrs. Rampersad",128,88,79,63], ["Ms. Lewis",95,64,48,31],
        ["Mr. Campbell",101,70,47,41], ["Mrs. Brown",71,64,33,49],
        ["Ms. George",73,58,35,43], ["Mr. Seepersad",127,58,86,37],
        ["Mrs. Edwards",78,47,56,23], ["Ms. Roberts",70,64,36,49],
        ["Mr. Hosein",84,71,50,39], ["Mrs. Alexander",73,93,51,70],
        ["Ms. Pierre",89,93,49,59], ["Mr. Smith",107,44,62,24],
        ["Mrs. Reyes",123,86,66,47], ["Ms. Julien",121,78,87,60],
        ["Mr. Boodoo",81,90,44,53], ["Mrs. Narine",60,82,27,53],
        ["Ms. Wilson",129,42,87,28], ["Mr. Taylor",61,51,37,26],
        ["Mrs. Garcia",139,41,64,24], ["Ms. Mitchell",78,87,56,54],
        ["Mr. Samaroo",80,90,42,66], ["Mrs. Phillips",61,44,32,28],
        ["Ms. Martin",123,87,70,63], ["Mr. Sammy",117,72,58,37],
        ["Mrs. Antoine",129,70,65,46], ["Ms. Nelson",63,45,41,23],
        ["Mr. Davis",142,78,87,42], ["Mrs. Solomon",67,55,46,29],
        ["Ms. Fraser",121,68,78,43], ["Mr. Ramlogan",148,95,75,55],
        ["Mrs. Stewart",119,57,68,36], ["Ms. Brooks",83,57,54,33],
        ["Mr. Ragoonanan",83,54,55,33], ["Mrs. Douglas",141,59,80,38],
        ["Ms. Morris",64,69,33,41], ["Mr. Baksh",98,41,68,22],
        ["Mrs. Richards",141,82,67,44], ["Ms. Simon",141,59,92,42],
        ["Mr. Lalla",75,67,37,38], ["Mrs. Paul",94,45,61,29],
        ["Ms. Scott",150,95,70,69],
      ],
      render([owner, totalW, leftH, rightW, rightH]) {
        const outerPerim = 2 * (totalW + leftH);
        const ans = outerPerim + rightH;
        const leftW = totalW - rightW;
        const stepH = leftH - rightH;
        const svg = `<svg viewBox="0 0 385 198" width="365" height="188" aria-label="Two rectangular gardens">
          <defs>
            <marker id="g-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="g-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="62,22 156,22 156,64 330,64 330,164 62,164" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="156" y1="64" x2="156" y2="164" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/>
          <text x="109" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Garden</text>
          <text x="109" y="109" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">1</text>
          <text x="243" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Garden</text>
          <text x="243" y="125" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">2</text>
          <line x1="50" y1="24" x2="50" y2="162" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="44" y="98" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${leftH} m</text>
          <line x1="160" y1="54" x2="328" y2="54" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="244" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightW} m</text>
          <line x1="340" y1="66" x2="340" y2="162" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="346" y="118" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightH} m</text>
          <line x1="64" y1="176" x2="328" y2="176" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="196" y="192" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${totalW} m</text>
        </svg>`;
        const pron = owner.startsWith('Mrs.') || owner.startsWith('Ms.') ? 'her' : 'his';
        const subPron = pron === 'her' ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">${owner}&rsquo;s land is divided into 2 rectangular gardens as shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${owner} wants to build a fence around ${pron} entire land and between Garden 1 and Garden 2.</p>
            <p class="q-text" style="text-align:left;">How many metres of fence will ${subPron} need?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Outer perimeter = ${leftH} + ${leftW} + ${stepH} + ${rightW} + ${rightH} + ${totalW} = ${outerPerim} m. Fence between Garden 1 and Garden 2 = ${rightH} m. Total fence = ${outerPerim} + ${rightH} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', unit: 'cm',
      syllabusObj: [160, 162],
      variants: [
        [8,16,8], [6,12,6], [10,20,10], [12,16,12],
        [6,9,8], [8,32,8], [10,25,8], [12,18,8],
        [6,18,6], [9,27,9], [8,16,4], [12,24,12],
        [10,20,5], [12,36,8], [15,25,15], [12,18,12],
        [12,36,6], [4,8,4], [12,36,12], [12,18,16],
        [18,36,27], [10,25,10], [22,44,22], [12,18,6],
        [24,48,18], [15,25,9], [12,24,4], [12,12,8],
        [24,32,27], [10,25,5], [10,25,4], [18,36,18],
        [12,24,9], [20,40,10], [12,36,4], [12,12,9],
        [6,12,9], [14,28,14], [15,27,25], [10,40,5],
        [24,48,16], [18,27,24], [12,24,8], [12,48,18],
        [18,27,27], [24,36,24], [12,27,8], [24,48,36],
        [12,27,16], [14,28,7], [20,25,20], [12,24,24],
        [12,32,9], [24,48,32], [18,27,18], [6,6,4],
        [15,45,5], [20,40,20], [12,16,6], [12,48,6],
        [12,48,12],
      ],
      render([sideA, lenB, widB]) {
        const vol = sideA * sideA * sideA;
        const baseB = lenB * widB;
        const ans = vol / baseB;
        const svg = `<svg viewBox="0 0 420 146" width="400" height="140" aria-label="Cube Container A and Cuboid Container B">
          <defs>
            <marker id="v-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="v-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <!-- Container A (Cube) -->
          <rect x="36" y="42" width="64" height="64" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="36,42 62,16 126,16 100,42" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="100,42 126,16 126,80 100,106" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="62" y1="16" x2="62" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="36" y1="106" x2="62" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="62" y1="80" x2="126" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="106" y1="112" x2="132" y2="86" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="128" y="108" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideA} cm</text>
          <text x="72" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <!-- Container B (Cuboid) -->
          <rect x="208" y="72" width="128" height="34" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="208,72 234,46 362,46 336,72" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="336,72 362,46 362,80 336,106" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="234" y1="46" x2="234" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="208" y1="106" x2="234" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="234" y1="80" x2="362" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="210" y1="116" x2="334" y2="116" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="272" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lenB} cm</text>
          <line x1="342" y1="112" x2="368" y2="86" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="364" y="108" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${widB} cm</text>
          <text x="272" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Two containers, A and B, are shown below. Container A is a cube and Container B is a cuboid.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Container A is completely filled with water and Container B is empty.</p>
            <p class="q-text" style="text-align:left;">The water from Container A is poured into Container B.</p>
            <p class="q-text" style="text-align:left;">What is the height of the water in Container B?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Volume of water in A = ${sideA} &times; ${sideA} &times; ${sideA} = ${vol} cm&sup3;. Base area of B = ${lenB} &times; ${widB} = ${baseB} cm&sup2;. Height of water = ${vol} &divide; ${baseB} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 128],
      variants: [
        [[8,2],[12,2],[12,8],[8,8],[5,5]], [[7,2],[12,2],[12,8],[7,8],[4,5]],
        [[9,2],[13,2],[13,8],[9,8],[6,5]], [[8,3],[13,3],[13,7],[8,7],[6,5]],
        [[7,1],[11,1],[11,9],[7,9],[3,5]], [[8,2],[4,2],[4,8],[8,8],[11,5]],
        [[9,2],[4,2],[4,8],[9,8],[12,5]], [[7,3],[3,3],[3,7],[7,7],[9,5]],
        [[9,1],[5,1],[5,9],[9,9],[13,5]], [[5,5],[5,8],[11,8],[11,5],[8,2]],
        [[4,5],[4,9],[12,9],[12,5],[8,1]], [[6,5],[6,8],[10,8],[10,5],[8,3]],
        [[5,5],[5,2],[11,2],[11,5],[8,8]], [[4,5],[4,1],[12,1],[12,5],[8,9]],
        [[6,5],[6,2],[10,2],[10,5],[8,7]], [[10,2],[14,2],[14,8],[10,8],[7,5]],
        [[10,4],[12,4],[12,8],[10,8],[8,6]], [[5,4],[5,2],[11,2],[11,4],[8,7]],
        [[3,4],[3,2],[7,2],[7,4],[5,6]], [[5,5],[5,3],[13,3],[13,5],[9,9]],
        [[8,1],[10,1],[10,9],[8,9],[4,5]], [[10,7],[10,5],[14,5],[14,7],[12,9]],
        [[10,2],[15,2],[15,6],[10,6],[8,4]], [[11,3],[11,5],[15,5],[15,3],[13,1]],
        [[8,3],[5,3],[5,9],[8,9],[11,6]], [[3,1],[8,1],[8,5],[3,5],[1,3]],
        [[4,5],[4,8],[8,8],[8,5],[6,3]], [[5,1],[8,1],[8,9],[5,9],[1,5]],
        [[12,3],[15,3],[15,7],[12,7],[10,5]], [[10,1],[5,1],[5,9],[10,9],[14,5]],
        [[4,1],[2,1],[2,9],[4,9],[8,5]], [[10,3],[10,7],[14,7],[14,3],[12,1]],
        [[9,3],[4,3],[4,9],[9,9],[12,6]], [[3,4],[7,4],[7,8],[3,8],[1,6]],
        [[9,1],[3,1],[3,5],[9,5],[11,3]], [[11,1],[15,1],[15,7],[11,7],[8,4]],
        [[7,1],[9,1],[9,9],[7,9],[3,5]], [[9,2],[14,2],[14,6],[9,6],[7,4]],
        [[2,5],[2,1],[6,1],[6,5],[4,7]], [[7,5],[7,3],[13,3],[13,5],[10,8]],
        [[8,6],[8,9],[12,9],[12,6],[10,4]], [[2,6],[2,9],[10,9],[10,6],[6,2]],
        [[5,3],[5,6],[9,6],[9,3],[7,1]], [[9,1],[15,1],[15,7],[9,7],[6,4]],
        [[6,6],[6,3],[12,3],[12,6],[9,9]], [[9,3],[9,1],[13,1],[13,3],[11,5]],
        [[1,6],[1,9],[7,9],[7,6],[4,3]], [[12,2],[9,2],[9,8],[12,8],[15,5]],
        [[7,3],[2,3],[2,9],[7,9],[10,6]], [[4,2],[6,2],[6,6],[4,6],[2,4]],
        [[10,3],[10,5],[14,5],[14,3],[12,1]], [[13,1],[7,1],[7,5],[13,5],[15,3]],
        [[4,5],[4,7],[12,7],[12,5],[8,1]], [[6,7],[6,9],[14,9],[14,7],[10,3]],
        [[4,4],[2,4],[2,8],[4,8],[6,6]], [[8,4],[12,4],[12,8],[8,8],[6,6]],
        [[7,6],[7,9],[11,9],[11,6],[9,4]], [[5,5],[5,9],[11,9],[11,5],[8,2]],
        [[10,1],[15,1],[15,7],[10,7],[7,4]], [[7,1],[13,1],[13,7],[7,7],[4,4]],
        [[9,4],[6,4],[6,8],[9,8],[11,6]],
      ],
      render([A, B, C, D, E]) {
        const cols = 16, rows = 10, cell = 24, ox = 12, oy = 12;
        const pt = ([c, r]) => `${ox + c * cell},${oy + r * cell}`;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#64748b" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#64748b" stroke-width="0.8"/>`;
        const lbls = [['A', A, -10], ['B', B, -8], ['C', C, 14], ['D', D, 14]].map(([t, [c, r], dy]) =>
          `<text x="${ox + c * cell}" y="${oy + r * cell + dy}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${t}</text>`
        ).join('');
        const given = `<polyline points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}" fill="none" stroke="#111" stroke-width="2.6" stroke-linejoin="miter"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="396" height="252" aria-label="Incomplete five-sided shape ABCDE on grid">
          ${grid}${given}${lbls}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="260" height="166" style="display:block;margin-top:6px;">
          ${grid}
          <polygon points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)} ${pt(E)}" fill="rgba(59,130,246,0.14)" stroke="none"/>
          ${given}
          <polyline points="${pt(A)} ${pt(E)} ${pt(D)}" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <circle cx="${ox + E[0] * cell}" cy="${oy + E[1] * cell}" r="3.5" fill="#dc2626"/>
          <text x="${ox + E[0] * cell}" y="${oy + E[1] * cell - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" fill="#dc2626">E</text>
          ${lbls}
        </svg>`;
        const dx = Math.abs(E[0] - (A[0] + D[0]) / 2), dy = Math.abs(E[1] - (A[1] + D[1]) / 2);
        const dist = Math.max(dx, dy);
        return {
          promptHtml: `<p class="q-text">An incomplete five-sided shape, ABCDE, is shown on the grid below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Three sides of the shape are shown. The completed shape must have 3 right angles.</p>
            <p class="q-text" style="text-align:left;">Complete the shape.</p>`,
          answer: null,
          solutionHtml: `<b>Answer: Place vertex E ${dist} grid units outward from the midpoint of AD (forming a 90&deg; angle at E)</b> — Angles B and C are already right angles. Placing E at (${E[0]}, ${E[1]}) forms a 45&deg;&ndash;45&deg;&ndash;90&deg; triangle on AD so that &angle;AED = 90&deg;, giving 5 sides and 3 right angles (&angle;B, &angle;C, &angle;E). ${solSvg}`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [111, 112],
      variants: [
        ["a square","a rhombus","Both are quadrilaterals with 4 equal sides (and 2 pairs of parallel sides).","A square has 4 right angles (and 4 lines of symmetry), while a non-square rhombus does not have right angles (and has 2 lines of symmetry)."],
        ["a rectangle","a parallelogram","Both have 2 pairs of opposite sides that are parallel and equal in length.","A rectangle has 4 right angles (and 2 lines of symmetry), while a non-rectangular parallelogram has no right angles (and 0 lines of symmetry)."],
        ["a square","a rectangle","Both are quadrilaterals with 4 right angles and 2 pairs of parallel sides.","A square has all 4 sides equal (4 lines of symmetry), while a non-square rectangle has only opposite sides equal (2 lines of symmetry)."],
        ["a cube","a cuboid","Both have 6 flat faces, 12 edges, and 8 vertices.","All 6 faces of a cube are congruent squares, while a cuboid has rectangular faces that are not all squares."],
        ["a cylinder","a cone","Both have a curved surface and a circular base.","A cylinder has 2 flat circular faces and 0 vertices (uniform cross-section), while a cone has 1 flat circular face and 1 vertex (apex)."],
        ["a parallelogram","a trapezium","Both are four-sided plane shapes (quadrilaterals).","A parallelogram has 2 pairs of parallel sides, while a trapezium has only 1 pair of parallel sides."],
        ["an equilateral triangle","an isosceles triangle","Both are triangles whose interior angles add up to 180° and have at least 2 equal sides.","An equilateral triangle has 3 equal sides (3 equal 60° angles, 3 lines of symmetry), while a non-equilateral isosceles triangle has only 2 equal sides (1 line of symmetry)."],
        ["a triangular prism","a triangular-based pyramid","Both are 3D solids made entirely of flat faces including triangular faces.","A triangular prism has 5 faces (3 rectangular, 2 triangular) and a uniform cross-section, while a triangular-based pyramid has 4 triangular faces meeting at an apex."],
        ["a square-based pyramid","a cube","Both are 3D solids with a square base and straight edges.","A cube has 6 square faces and 12 edges, while a square-based pyramid has 5 faces (1 square, 4 triangular) and 8 edges."],
        ["a rhombus","a kite","Both are quadrilaterals whose diagonals intersect at right angles (90°).","A rhombus has all 4 sides equal and 2 pairs of parallel sides, while a kite has 2 pairs of adjacent equal sides and no parallel sides (in general)."],
        ["a regular pentagon","a regular hexagon","Both are regular polygons with all sides and interior angles equal.","A regular pentagon has 5 sides (5 lines of symmetry), while a regular hexagon has 6 sides (6 lines of symmetry)."],
        ["a scalene triangle","a right-angled triangle","Both are 3-sided polygons (triangles).","A right-angled triangle must contain one 90° angle (and may be isosceles), while a scalene triangle has all 3 sides and all 3 angles unequal."],
        ["a rectangle","a rhombus","Both are parallelograms (2 pairs of parallel sides, opposite sides equal, 2 lines of symmetry).","A rectangle has 4 right angles, while a rhombus has 4 equal sides."],
        ["a cylinder","a sphere","Both are 3D solids that have a curved surface and can roll.","A cylinder has 2 flat circular faces and 2 curved edges, while a sphere has 0 flat faces and 0 edges."],
        ["a square","a trapezium","Both are quadrilaterals with at least 1 pair of parallel sides.","A square has 2 pairs of parallel sides, 4 equal sides, and 4 right angles, while a trapezium has only 1 pair of parallel sides."],
        ["a cuboid","a triangular prism","Both are prisms with a uniform cross-section and rectangular lateral faces.","A cuboid has 6 faces, 12 edges, and 8 vertices, while a triangular prism has 5 faces, 9 edges, and 6 vertices."],
        ["a square","a parallelogram","Both are quadrilaterals with 2 pairs of parallel opposite sides and opposite angles equal.","A square has 4 equal sides and 4 right angles (4 lines of symmetry), while a general parallelogram does not have right angles or all sides equal."],
        ["a square","a kite","Both are quadrilaterals whose diagonals intersect at right angles (90°).","A square has 4 equal sides, 4 right angles, and 2 pairs of parallel sides, while a kite has 2 pairs of adjacent equal sides and no parallel sides in general."],
        ["a rectangle","a trapezium","Both are four-sided plane shapes (quadrilaterals) with at least 1 pair of parallel sides.","A rectangle has 2 pairs of parallel sides and 4 right angles, while a trapezium has only 1 pair of parallel sides."],
        ["a rectangle","a kite","Both are quadrilaterals (4-sided polygons whose interior angles sum to 360°).","A rectangle has 4 right angles and 2 pairs of parallel opposite sides, while a kite has 2 pairs of adjacent equal sides and perpendicular diagonals."],
        ["a rhombus","a parallelogram","Both are quadrilaterals with 2 pairs of parallel opposite sides and equal opposite angles.","A rhombus has all 4 sides equal and 2 lines of symmetry, while a general parallelogram has only opposite sides equal and 0 lines of symmetry."],
        ["a rhombus","a trapezium","Both are quadrilaterals with at least 1 pair of parallel sides.","A rhombus has 4 equal sides and 2 pairs of parallel sides, while a trapezium has only 1 pair of parallel sides."],
        ["a parallelogram","a kite","Both are quadrilaterals with 4 sides and interior angles summing to 360°.","A parallelogram has 2 pairs of parallel opposite sides, while a kite has 2 pairs of adjacent equal sides and 1 line of symmetry."],
        ["a trapezium","a kite","Both are quadrilaterals (4-sided plane shapes).","A trapezium has exactly 1 pair of parallel sides, while a kite has 2 pairs of adjacent equal sides and perpendicular diagonals."],
        ["an isosceles trapezium","a rectangle","Both are quadrilaterals with at least 1 pair of parallel sides and equal-length diagonals.","A rectangle has 4 right angles and 2 pairs of parallel sides (2 lines of symmetry), while an isosceles trapezium has only 1 pair of parallel sides (1 line of symmetry)."],
        ["an isosceles trapezium","a parallelogram","Both are quadrilaterals with 4 sides whose interior angles add up to 360°.","An isosceles trapezium has 1 pair of parallel sides and 1 line of symmetry, while a non-rectangular parallelogram has 2 pairs of parallel sides and 0 lines of symmetry."],
        ["an equilateral triangle","a scalene triangle","Both are 3-sided polygons (triangles) whose interior angles add up to 180°.","An equilateral triangle has 3 equal sides and 3 equal 60° angles (3 lines of symmetry), while a scalene triangle has 3 unequal sides and 0 lines of symmetry."],
        ["an equilateral triangle","a right-angled triangle","Both are triangles with 3 straight sides and an interior angle sum of 180°.","An equilateral triangle has three 60° angles (all acute) and 3 equal sides, while a right-angled triangle has one 90° angle and its sides cannot all be equal."],
        ["an isosceles triangle","a scalene triangle","Both are 3-sided polygons whose interior angles sum to 180°.","An isosceles triangle has at least 2 equal sides and 2 equal angles (at least 1 line of symmetry), while a scalene triangle has no equal sides and 0 lines of symmetry."],
        ["an isosceles triangle","a right-angled triangle","Both are triangles with 3 sides and 3 angles summing to 180°.","An isosceles triangle must have at least 2 equal sides and 2 equal base angles, while a right-angled triangle must contain one 90° angle (and may be scalene)."],
        ["an acute-angled triangle","an obtuse-angled triangle","Both are 3-sided polygons (triangles) with interior angles summing to 180°.","All 3 angles of an acute-angled triangle are less than 90°, while an obtuse-angled triangle has 1 angle greater than 90°."],
        ["a right-angled triangle","an obtuse-angled triangle","Both are triangles with 3 straight sides and an angle sum of 180°.","A right-angled triangle has one angle equal to 90°, while an obtuse-angled triangle has one angle greater than 90° (between 90° and 180°)."],
        ["a square","an equilateral triangle","Both are regular polygons with all sides equal and all interior angles equal.","A square has 4 sides, 90° angles, and 4 lines of symmetry, while an equilateral triangle has 3 sides, 60° angles, and 3 lines of symmetry."],
        ["a square","a regular pentagon","Both are regular polygons whose sides are all equal in length.","A square has 4 sides (4 right angles, 4 lines of symmetry), while a regular pentagon has 5 sides (5 obtuse angles of 108°, 5 lines of symmetry)."],
        ["a square","a regular hexagon","Both are regular polygons with equal sides, equal interior angles, and pairs of parallel opposite sides.","A square has 4 sides and 4 lines of symmetry, while a regular hexagon has 6 sides and 6 lines of symmetry."],
        ["a regular hexagon","a regular octagon","Both are regular polygons with all sides equal, all angles equal, and parallel opposite sides.","A regular hexagon has 6 sides (6 lines of symmetry), while a regular octagon has 8 sides (8 lines of symmetry)."],
        ["a regular pentagon","a regular octagon","Both are regular polygons with all sides and interior angles equal.","A regular pentagon has 5 sides (5 lines of symmetry, no parallel sides), while a regular octagon has 8 sides (8 lines of symmetry, 4 pairs of parallel sides)."],
        ["a regular pentagon","an equilateral triangle","Both are regular polygons with an odd number of equal sides and equal interior angles.","An equilateral triangle has 3 sides (60° angles, 3 lines of symmetry), while a regular pentagon has 5 sides (108° angles, 5 lines of symmetry)."],
        ["a regular hexagon","an equilateral triangle","Both are regular polygons with equal sides and equal interior angles.","A regular hexagon has 6 sides (120° angles, 6 lines of symmetry), while an equilateral triangle has 3 sides (60° angles, 3 lines of symmetry)."],
        ["a circle","a semicircle","Both are 2D shapes bounded by a circular curved edge.","A circle has no straight edges and infinite lines of symmetry, while a semicircle has 1 straight edge (the diameter) and only 1 line of symmetry."],
        ["a circle","an oval","Both are closed 2D shapes bounded entirely by a single curved edge with no vertices.","A circle has the same distance (radius) from the centre to every point on its edge (infinite lines of symmetry), while a non-circular oval has only 2 lines of symmetry."],
        ["a semicircle","a triangle","Both are closed 2D plane shapes with at least 1 straight side.","A triangle has 3 straight sides and 3 vertices, while a semicircle has 1 straight side and 1 curved edge."],
        ["a rectangle","a regular hexagon","Both are closed 2D polygons with parallel opposite sides.","A rectangle has 4 sides with 4 right angles (2 lines of symmetry), while a regular hexagon has 6 equal sides with 120° angles (6 lines of symmetry)."],
        ["a cube","a triangular prism","Both are 3D prisms made entirely of flat faces with a uniform cross-section.","A cube has 6 square faces, 12 edges, and 8 vertices, while a triangular prism has 5 faces (2 triangular, 3 rectangular), 9 edges, and 6 vertices."],
        ["a cube","a cylinder","Both are 3D solids with a uniform cross-section along their length.","A cube has 6 flat square faces, 12 straight edges, and 8 vertices, while a cylinder has 2 flat circular faces, 1 curved surface, and 0 vertices."],
        ["a cube","a cone","Both are 3D solid shapes that can stand flat on a base.","A cube has 6 flat faces, 12 straight edges, and 8 vertices, while a cone has 1 flat circular face, 1 curved surface, and 1 apex (vertex)."],
        ["a cube","a triangular-based pyramid","Both are 3D solids (polyhedra) made entirely of flat faces and straight edges.","A cube has 6 square faces, 12 edges, and 8 vertices, while a triangular-based pyramid has 4 triangular faces, 6 edges, and 4 vertices."],
        ["a cuboid","a cylinder","Both are 3D solids with a uniform cross-section and parallel congruent end faces.","A cuboid has 6 flat rectangular faces and 8 vertices, while a cylinder has 2 flat circular faces, 1 curved surface, and 0 vertices."],
        ["a cuboid","a square-based pyramid","Both are 3D solids made entirely of flat faces and straight edges.","A cuboid has 6 faces, 12 edges, and 8 vertices (uniform cross-section), while a square-based pyramid has 5 faces, 8 edges, and 5 vertices (tapers to an apex)."],
        ["a cuboid","a triangular-based pyramid","Both are 3D solids made exclusively of flat faces with no curved surfaces.","A cuboid has 6 rectangular faces, 12 edges, and 8 vertices, while a triangular-based pyramid has 4 triangular faces, 6 edges, and 4 vertices."],
        ["a cuboid","a cone","Both are 3D solid shapes with at least 1 flat face.","A cuboid has 6 flat rectangular faces and 8 vertices (no curved surface), while a cone has 1 flat circular face, 1 curved surface, and 1 vertex."],
        ["a square-based pyramid","a triangular-based pyramid","Both are pyramids with triangular lateral faces that meet at a single apex.","A square-based pyramid has 5 faces (square base), 8 edges, and 5 vertices, while a triangular-based pyramid has 4 faces (triangular base), 6 edges, and 4 vertices."],
        ["a square-based pyramid","a cone","Both are 3D solids that taper from a flat base to a single apex (point).","A square-based pyramid has 5 flat faces, 8 straight edges, and 5 vertices, while a cone has 1 flat circular face, 1 curved surface, and 1 apex."],
        ["a square-based pyramid","a triangular prism","Both are 3D solids with exactly 5 flat faces (and triangular faces).","A square-based pyramid has 1 square and 4 triangular faces, 8 edges, and 5 vertices, while a triangular prism has 2 triangular and 3 rectangular faces, 9 edges, and 6 vertices."],
        ["a triangular-based pyramid","a cone","Both are 3D solids that taper to a single apex at the top.","A triangular-based pyramid has 4 flat triangular faces, 6 straight edges, and 4 vertices, while a cone has 1 flat circular face, 1 curved surface, and 1 vertex."],
        ["a cone","a sphere","Both are 3D solids that have a curved surface and can roll.","A cone has 1 flat circular face, 1 curved edge, and 1 apex, while a sphere has 0 flat faces, 0 edges, and 0 vertices."],
        ["a cylinder","a triangular prism","Both are 3D solids with a uniform cross-section and 2 parallel congruent end faces.","A cylinder has 2 circular faces, 1 curved surface, and 0 vertices, while a triangular prism has 5 flat faces (2 triangles, 3 rectangles), 9 edges, and 6 vertices."],
        ["a pentagonal prism","a hexagonal prism","Both are prisms with a uniform cross-section and rectangular lateral faces.","A pentagonal prism has 7 faces, 15 edges, and 10 vertices, while a hexagonal prism has 8 faces, 18 edges, and 12 vertices."],
        ["a triangular prism","a pentagonal prism","Both are 3D prisms with rectangular side faces and a uniform cross-section.","A triangular prism has 5 faces, 9 edges, and 6 vertices, while a pentagonal prism has 7 faces, 15 edges, and 10 vertices."],
        ["a cuboid","a hexagonal prism","Both are 3D prisms with rectangular lateral faces and a uniform cross-section.","A cuboid has 6 faces, 12 edges, and 8 vertices, while a hexagonal prism has 8 faces, 18 edges, and 12 vertices."],
        ["a sphere","a hemisphere","Both are 3D solids with a curved surface.","A sphere has 0 flat faces and 0 edges, while a hemisphere has 1 flat circular face and 1 curved edge."],
      ],
      render([s1, s2, sim, diff]) {
        const tbl = `<table class="exam-table" style="width:94%;">
          <tr><th style="width:50%;">Similarity</th><th style="width:50%;">Difference</th></tr>
          <tr><td style="height:68px;color:#94a3b8;font-size:13px;">(Write similarity below)</td><td style="height:68px;color:#94a3b8;font-size:13px;">(Write difference below)</td></tr>
        </table>`;
        return {
          promptHtml: `<p class="q-text">State one similarity and one difference between ${s1} and ${s2}.</p>`,
          diagramHtml: tbl,
          answer: null,
          solutionHtml: `<b>Similarity:</b> ${sim}<br><b>Difference:</b> ${diff}`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'number', unit: 'books',
      syllabusObj: [180, 182],
      variants: [
        [["Amani","Zarah","Ibby"],[7,4,6],5],
        [["Devon","Maya","Liam"],[8,5,7],4],
        [["Sasha","Ravi","Nia"],[6,2,5],6],
        [["Tariq","Zoe","Omar"],[9,4,7],3],
        [["Kira","Jude","Faye"],[7,3,5],5],
        [["Priya","Cole","Mila"],[8,3,6],4],
        [["Andre","Leah","Gina"],[6,3,8],6],
        [["Nolan","Tessa","Rico"],[9,5,6],7],
        [["Asha","Caleb","Sia"],[7,2,6],4],
        [["Bria","Owen","Kaye"],[8,4,7],5],
        [["Dion","Ines","Luka"],[6,4,9],8],
        [["Ella","Finn","Hugo"],[9,6,5],6],
        [["Jade","Kyle","Lina"],[7,4,8],4],
        [["Mona","Neil","Pia"],[8,5,4],7],
        [["Sara","Theo","Vera"],[6,2,7],5],
        [["Wade","Yara","Zane"],[9,4,8],6],
        [["Marcus","Zane","Maria"],[4,1,5],12],
        [["Ravi","Nolan","Dale"],[6,2,3],3],
        [["Devon","Vera","Uma"],[8,5,8],7],
        [["Jana","Kavita","Zoe"],[9,2,8],12],
        [["Finn","Bria","Lina"],[7,1,5],6],
        [["Noah","Jaden","Cory"],[9,6,4],6],
        [["Gina","Faye","Rohan"],[5,3,7],6],
        [["Dean","Mila","Ines"],[7,5,4],8],
        [["Wendy","Cruz","Sonia"],[7,1,6],6],
        [["Jaden","Asha","Noah"],[7,1,3],4],
        [["Amara","Rohan","Lina"],[6,3,4],5],
        [["Eva","Quinn","Jaden"],[5,3,3],7],
        [["Joel","Anika","Milo"],[7,5,3],8],
        [["Boyd","Pia","Omar"],[9,6,7],10],
        [["Vera","Dane","Ivan"],[9,6,9],11],
        [["Vera","Sam","Milo"],[6,3,8],6],
        [["Hana","Mila","Keith"],[8,6,7],12],
        [["Eli","Dale","Sean"],[6,4,9],5],
        [["Anya","Gavin","Cole"],[9,3,6],7],
        [["Gavin","Duke","Ivan"],[8,2,6],7],
        [["Theo","Tariq","Lola"],[8,6,5],10],
        [["Ella","Bret","Ravi"],[4,1,8],10],
        [["Quinn","Hana","Kieran"],[8,5,5],12],
        [["Alex","Gina","Nora"],[8,5,3],4],
        [["Asha","Kaye","Cole"],[8,4,4],5],
        [["Lila","Anika","Arlo"],[9,6,4],11],
        [["Lisa","Anya","Eva"],[9,3,8],5],
        [["Iris","Neil","Rita"],[5,3,4],3],
        [["Priya","Vina","Noah"],[5,2,8],3],
        [["Caleb","Sonia","Wendy"],[5,1,8],5],
        [["Jaden","Aiden","Duke"],[8,6,3],10],
        [["Pia","Ben","Toby"],[9,2,8],10],
        [["Boyd","Tessa","Anika"],[9,5,4],11],
        [["Evan","Devon","Dina"],[6,2,5],3],
        [["Anika","Sonia","Dane"],[9,1,4],4],
        [["Rohan","Uma","Dan"],[7,3,4],4],
        [["Nolan","Leah","Yara"],[9,6,3],3],
        [["Tessa","Liam","Tariq"],[8,2,6],3],
        [["Elena","Kira","Sia"],[9,5,9],10],
        [["Lisa","Ava","Devon"],[6,3,8],11],
        [["Zara","Eli","Duke"],[9,4,9],9],
        [["Cara","Lola","Jaden"],[8,1,9],12],
        [["Evan","Rhea","Lila"],[8,4,3],6],
        [["Marco","Hans","Kira"],[5,3,5],4],
        [["Zane","Zoe","Gavin"],[7,5,6],9],
      ],
      render([names, counts, perIcon]) {
        const diffIcons = counts[0] - counts[1];
        const diffBooks = diffIcons * perIcon;
        const ans = counts[2] * perIcon;
        const bookIcon = (x, y) => `<g transform="translate(${x},${y})">
          <polygon points="0,4 16,0 16,22 0,26" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="0,4 5,6 5,28 0,26" fill="#d1d5db" stroke="#111" stroke-width="1.1"/>
          <polygon points="5,6 19,2 19,24 5,28" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <line x1="8" y1="10" x2="16" y2="8" stroke="#111" stroke-width="0.9"/>
          <line x1="8" y1="14" x2="16" y2="12" stroke="#111" stroke-width="0.9"/>
        </g>`;
        const rowsHtml = names.map((nm, r) => {
          const y = 34 + r * 42;
          let icons = '';
          for (let i = 0; i < counts[r]; i++) icons += bookIcon(106 + i * 28, y + 7);
          return `<rect x="10" y="${y}" width="86" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <rect x="96" y="${y}" width="272" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="53" y="${y + 26}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${nm}</text>${icons}`;
        }).join('');
        const svg = `<svg viewBox="0 0 380 168" width="368" height="162" aria-label="Pictograph of storybooks owned">
          <text x="190" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Storybooks Owned by Three Students</text>
          ${rowsHtml}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pictograph below represents storybooks owned by 3 students.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${names[0]} owns ${diffBooks} <b>more</b> books than ${names[1]}.</p>
            <p class="q-text" style="text-align:left;">How many books does ${names[2]} own?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} books</b> — ${names[0]} has ${counts[0]} &minus; ${counts[1]} = ${diffIcons} more book icons than ${names[1]}. So ${diffIcons} icons = ${diffBooks} books &rarr; 1 icon = ${diffBooks} &divide; ${diffIcons} = ${perIcon} books. ${names[2]} has ${counts[2]} icons = ${counts[2]} &times; ${perIcon} = <b>${ans} books</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [189, 99],
      variants: [
        ["Asha",54,12], ["Devon",62,14], ["Maya",75,10], ["Liam",48,16],
        ["Sasha",81,18], ["Tariq",66,8], ["Kira",58,20], ["Nolan",72,12],
        ["Zara",65,14], ["Ravi",78,16], ["Priya",52,10], ["Omar",84,12],
        ["Leah",69,18], ["Andre",56,14], ["Tessa",74,22], ["Caleb",63,16],
        ["Amina",47,14], ["Aaron",50,16], ["Amara",75,16], ["Adam",65,12],
        ["Anika",61,18], ["Aiden",59,14], ["Anya",84,12], ["Alan",45,20],
        ["Aria",71,12], ["Alex",64,20], ["Ava",66,26], ["Amir",47,8],
        ["Beth",67,12], ["Andre",46,12], ["Bria",45,16], ["Arlo",60,18],
        ["Cara",50,22], ["Axel",53,6], ["Chloe",51,14], ["Ben",44,12],
        ["Cora",70,10], ["Boyd",70,10], ["Dina",65,24], ["Brad",83,12],
        ["Elena",46,12], ["Bram",53,20], ["Ella",76,14], ["Bret",52,26],
        ["Eva",45,26], ["Cade",50,24], ["Faye",53,12], ["Caleb",65,6],
        ["Grace",75,18], ["Carl",66,20], ["Hana",51,16], ["Chad",66,16],
        ["Ines",58,20], ["Clay",60,12], ["Iris",56,20], ["Cole",49,24],
        ["Jade",83,26], ["Cory",68,10], ["Jana",46,8], ["Cruz",68,8],
        ["Kaye",54,26],
      ],
      render([name, mean, diff]) {
        const total = mean * 2;
        const first = (total - diff) / 2;
        const second = first + diff;
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const poss = fem.includes(name) ? 'Her' : 'His';
        const possLow = poss.toLowerCase();
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s mean score on 2 tests was ${mean}. ${poss} score on the first test was ${diff} less than ${possLow} score on the second test.</p>
            <p class="q-text">What was ${possLow} score on the first test?</p>`,
          diagramHtml: '',
          answer: first,
          solutionHtml: `<b>Answer: ${first}</b> — Total score for 2 tests = ${mean} &times; 2 = ${total}. Removing the difference: ${total} &minus; ${diff} = ${total - diff}. First test score = ${total - diff} &divide; 2 = <b>${first}</b> (second test = ${second}; check mean: (${first} + ${second}) &divide; 2 = ${mean}).`,
        };
      },
    },

    // ========================== SECTION 3 (Q37–Q40) ==========================
    {
      id: 'q37', number: 37, section: 3, marks: 4, answerType: 'text',
      syllabusObj: [31, 42],
      variants: [
        [15,6,17], [12,6,14], [14,8,16], [10,8,12],
        [18,6,20], [16,8,18], [11,10,15], [13,10,17],
        [20,8,22], [17,8,21], [19,10,23], [21,6,23],
        [22,8,24], [15,10,19], [24,6,26], [25,8,27],
        [35,8,37], [19,12,20], [30,14,31], [28,14,29],
        [36,10,38], [9,10,10], [9,14,10], [13,14,20],
        [20,14,25], [27,14,28], [20,10,24], [9,8,10],
        [24,8,26], [9,12,13], [20,10,25], [36,14,43],
        [37,14,41], [33,14,40], [16,14,20], [24,10,28],
        [22,14,26], [32,14,34], [25,14,27], [24,14,31],
        [29,8,30], [16,12,17], [27,10,29], [11,12,12],
        [12,6,13], [38,14,43], [20,14,21], [20,12,24],
        [9,12,10], [18,14,25], [28,10,33], [17,14,19],
        [36,10,41], [31,8,33], [15,14,19], [24,10,26],
        [34,14,39], [16,10,18], [16,8,20], [38,12,42],
        [14,10,15],
      ],
      render([c, d, a]) {
        const b = c + d;
        const total = c + 2 * a + b;
        const remSum = 2 * a + b;
        const cardsSvg = `<svg viewBox="0 0 320 64" width="300" height="60" aria-label="Four number cards">
          <rect x="20" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="44" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${c}</text>
          <rect x="96" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="172" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="248" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
        </svg>`;
        const perms = [
          `${a}, ${a}, ${b}`, `${a}, ${b}, ${a}`, `${b}, ${a}, ${a}`,
          `${a},${a},${b}`, `${a},${b},${a}`, `${b},${a},${a}`,
          `${a} ${a} ${b}`, `${a} ${b} ${a}`, `${b} ${a} ${a}`,
        ];
        return {
          promptHtml: `<p class="q-text">Four number cards are shown below. Three numbers are missing.</p>`,
          diagramHtml: `${cardsSvg}
            <div style="text-align:left;margin-top:8px;line-height:1.85;">
              <p class="q-text">Two of the cards have the same number.</p>
              <p class="q-text">Only one number is ${d} less than another.</p>
              <p class="q-text">All missing numbers are <b>greater</b> than ${c}.</p>
              <p class="q-text">The total of the four numbers is ${total}.</p>
              <p class="q-text">Determine the missing numbers. <span style="font-size:13px;color:#475569;">(Separate with commas, e.g. ${a}, ${a}, ${b})</span></p>
            </div>`,
          answer: perms,
          solutionHtml: `<b>Answer: ${a}, ${a}, ${b}</b> — Sum of the 3 missing numbers = ${total} &minus; ${c} = ${remSum}. Since all missing numbers are greater than ${c}, the two equal cards must be among the missing numbers (say <i>a</i>, <i>a</i>, <i>b</i>). Because only one number is ${d} less than another, ${c} is ${d} less than <i>b</i>, giving <i>b</i> = ${c} + ${d} = <b>${b}</b>. Then 2<i>a</i> = ${remSum} &minus; ${b} = ${2 * a}, so <i>a</i> = <b>${a}</b>. Check: ${c} + ${a} + ${a} + ${b} = ${total}.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 3, marks: 4, answerType: 'number', unit: 'm',
      syllabusObj: [150, 134],
      variants: [
        [2,4,[[0,0],[0,2],[1,3]],60,40], [2,4,[[0,1],[1,0],[1,2]],80,45],
        [2,5,[[0,0],[0,3],[1,1],[1,4]],60,30], [2,4,[[0,0],[1,1],[0,3]],50,55],
        [2,5,[[0,1],[0,4],[1,2]],80,36], [3,4,[[0,0],[1,2],[2,1],[0,3]],90,35],
        [2,4,[[0,1],[0,2],[1,0],[1,3]],70,50], [2,5,[[0,0],[1,2],[0,4]],50,48],
        [3,4,[[0,1],[1,0],[1,3],[2,2],[0,2]],60,45], [2,4,[[0,0],[1,2],[1,3]],90,30],
        [2,5,[[0,2],[1,0],[1,3],[0,4]],70,40], [2,4,[[0,1],[1,1],[0,3]],100,35],
        [3,5,[[0,0],[1,2],[2,4],[0,3],[2,1]],90,42], [2,4,[[0,0],[0,2],[1,1]],60,65],
        [2,5,[[0,0],[0,2],[1,1],[1,4]],80,50], [3,4,[[0,0],[1,1],[2,3]],75,48],
        [2,5,[[0,2],[0,3],[1,0],[0,4]],96,25], [3,5,[[0,4],[0,0],[1,0],[1,4],[2,1],[2,3]],84,45],
        [4,4,[[1,1],[2,1],[2,0]],92,55], [2,6,[[1,4],[1,2],[0,5],[1,3],[1,0],[1,5]],66,50],
        [2,5,[[1,3],[0,3],[1,2],[0,0]],40,65], [2,5,[[1,2],[0,4],[1,0],[0,1],[1,4],[0,3]],92,24],
        [3,5,[[0,2],[1,4],[2,2],[2,4],[1,0]],75,70], [2,5,[[1,2],[0,0],[0,2],[1,1]],82,45],
        [3,5,[[0,1],[1,3],[1,4],[1,1],[0,2]],54,42], [2,5,[[0,3],[1,3],[0,2]],50,34],
        [2,6,[[1,1],[1,3],[0,3],[1,5],[0,2]],42,30], [2,6,[[0,1],[0,0],[0,3],[1,2],[1,3],[0,4]],70,25],
        [2,5,[[1,2],[0,0],[0,3],[0,4]],78,47], [4,5,[[3,4],[1,0],[3,2],[0,4],[2,1],[1,2]],92,62],
        [3,4,[[2,0],[2,3],[2,1],[1,1]],84,70], [2,5,[[0,1],[1,2],[1,1],[0,4]],68,64],
        [2,5,[[0,2],[1,0],[0,1]],58,49], [2,5,[[1,2],[0,1],[0,0],[1,4],[0,4],[1,0]],58,35],
        [3,6,[[0,5],[1,1],[2,3],[2,2]],111,50], [4,5,[[2,3],[0,0],[3,0],[1,1]],60,55],
        [4,5,[[2,0],[2,4],[3,3],[0,1],[1,0],[2,3]],92,45], [4,5,[[3,1],[2,1],[3,2],[0,0],[0,2],[0,3]],72,62],
        [2,5,[[1,3],[0,1],[0,2],[1,4],[0,0]],72,25], [4,5,[[1,4],[3,2],[0,3],[3,1],[0,1],[1,3]],68,41],
        [2,5,[[0,2],[0,0],[0,3],[1,2],[1,4]],54,53], [3,5,[[1,4],[2,3],[0,1],[1,1]],48,66],
        [2,5,[[0,2],[1,1],[1,4],[0,0],[1,3]],80,57], [3,6,[[1,0],[0,5],[1,2],[2,2]],66,50],
        [3,5,[[1,1],[0,1],[1,3],[0,0],[2,1],[2,3]],99,45], [2,5,[[0,3],[1,1],[1,0],[1,2],[0,2],[0,0]],94,51],
        [2,5,[[1,3],[0,3],[1,2],[1,0],[1,1]],48,36], [2,5,[[0,4],[1,1],[0,3],[1,3],[1,2],[1,0]],88,52],
        [3,5,[[2,3],[1,1],[1,0]],105,30], [3,5,[[1,3],[0,3],[0,4],[0,2],[2,0],[2,1]],48,58],
        [2,5,[[1,0],[0,2],[1,3],[0,1]],76,68], [2,5,[[0,1],[0,2],[0,4],[1,2],[1,4]],56,49],
        [2,5,[[0,3],[1,2],[1,1],[0,0],[0,4]],80,24], [2,5,[[0,1],[0,3],[1,2],[1,0]],84,44],
        [2,4,[[0,1],[1,2],[0,2],[0,3]],68,60], [4,5,[[2,0],[2,2],[3,0],[1,2]],72,24],
        [2,5,[[1,4],[0,2],[1,1],[1,3],[0,4],[1,2]],40,55], [4,5,[[0,3],[0,0],[2,3]],104,55],
        [2,5,[[1,2],[1,4],[1,1]],92,34], [2,5,[[0,4],[1,2],[0,3],[0,0],[1,0]],50,61],
        [2,5,[[1,1],[0,3],[1,4],[0,1]],74,66],
      ],
      render([rows, cols, shaded, heightCm, cellW]) {
        const cellH = heightCm / rows;
        const cellArea = cellH * cellW;
        const shadedArea = cellArea * shaded.length;
        const abCm = cols * cellW;
        const ansM = Number((abCm / 100).toFixed(2));
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ox = 28, oy = 26, cw = Math.floor(320 / cols), ch = Math.floor(96 / rows);
        const w = cw * cols, h = ch * rows;
        const isSh = (r, c) => shaded.some(([sr, sc]) => sr === r && sc === c);
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            rects += `<rect x="${ox + c * cw}" y="${oy + r * ch}" width="${cw}" height="${ch}" fill="${isSh(r, c) ? '#52525b' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox + w + 82} ${oy + h + 24}" width="415" height="146" aria-label="Rectangle ABCD divided into smaller identical rectangles">
          <defs>
            <marker id="r38-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="r38-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="${ox}" y1="12" x2="${ox + w}" y2="12" stroke="#111" stroke-width="1.1" marker-start="url(#r38-s)" marker-end="url(#r38-e)"/>
          ${rects}
          <text x="${ox - 12}" y="${oy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="${ox + w + 6}" y="${oy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="${ox + w + 6}" y="${oy + h + 6}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="${ox - 12}" y="${oy + h + 6}" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <line x1="${ox + w + 22}" y1="${oy + 2}" x2="${ox + w + 22}" y2="${oy + h - 2}" stroke="#111" stroke-width="1.1" marker-start="url(#r38-s)" marker-end="url(#r38-e)"/>
          <text x="${ox + w + 28}" y="${oy + h / 2 + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${heightCm} cm</text>
        </svg>`;
        const totalCells = rows * cols;
        const totalArea = totalCells * cellArea;
        return {
          promptHtml: `<p class="q-text">The rectangle, ABCD, shown below is divided into smaller identical rectangles. The area of the shaded portion is ${fmt(shadedArea)} cm&sup2;.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Calculate the length of AB, in <b>metres</b>.</p>`,
          answer: ansM,
          solutionHtml: `<b>Answer: ${ansM} m</b> — Area of 1 small rectangle = ${fmt(shadedArea)} &divide; ${shaded.length} = ${fmt(cellArea)} cm&sup2;. Total area of ABCD (${totalCells} rectangles) = ${totalCells} &times; ${fmt(cellArea)} = ${fmt(totalArea)} cm&sup2;. Length AB = ${fmt(totalArea)} &divide; ${heightCm} = ${abCm} cm = <b>${ansM} m</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 3, marks: 4, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'dots' },
        { key: 'b', label: '(b)', unit: 'cubes' },
      ],
      syllabusObj: [102, 41],
      variants: [
        ["Fidel",6,45], ["Marcus",5,37], ["Nadia",7,50], ["Devon",8,55],
        ["Sasha",4,40], ["Tariq",6,60], ["Maya",5,48], ["Liam",7,65],
        ["Kira",8,52], ["Ravi",4,35], ["Zara",6,56], ["Omar",5,44],
        ["Priya",7,70], ["Andre",8,62], ["Tessa",4,49], ["Caleb",6,75],
        ["Amina",6,90], ["Aaron",5,32], ["Amara",6,89], ["Adam",9,96],
        ["Anika",5,38], ["Aiden",8,70], ["Anya",7,72], ["Alan",4,55],
        ["Aria",7,43], ["Alex",6,97], ["Ava",4,76], ["Amir",9,57],
        ["Beth",5,48], ["Andre",8,48], ["Bria",8,58], ["Arlo",5,44],
        ["Cara",7,48], ["Axel",7,91], ["Chloe",7,60], ["Ben",7,52],
        ["Cora",4,66], ["Boyd",7,50], ["Dina",7,78], ["Brad",6,98],
        ["Elena",4,48], ["Bram",5,41], ["Ella",5,56], ["Bret",5,44],
        ["Eva",9,96], ["Cade",8,75], ["Faye",7,74], ["Caleb",8,81],
        ["Grace",5,81], ["Carl",9,84], ["Hana",6,91], ["Chad",9,96],
        ["Ines",8,99], ["Clay",9,46], ["Iris",8,40], ["Cole",6,97],
        ["Jade",7,86], ["Cory",5,76], ["Jana",7,90], ["Cruz",8,57],
        ["Kaye",5,53],
      ],
      render([name, nCubes, limit]) {
        const dotsA = 4 * nCubes + 2;
        const maxCubesB = Math.floor((limit - 1 - 2) / 4);
        const fem = ['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara','Kamini','Maya','Sasha','Zoe','Kira','Priya','Gale','Nadia','Mila','Zara','Sara','Asha','Nia','Aliya','Amina','Amara','Anika','Anya','Aria','Ava','Beth','Bria','Cara','Chloe','Cora','Dina','Elena','Ella','Eva','Faye','Grace','Hana','Ines','Iris','Jade','Jana','Kaye','Lana','Lila','Lina','Lisa','Lola','Mina','Mona','Naomi','Nina','Nora','Olga','Pia','Rhea','Ria','Rita','Rosa','Sia','Simone','Tina','Uma','Vera','Vina','Yara'];
        const pron = fem.includes(name) ? 'She' : 'He';
        const drawRow = (withDots) => {
          const s = Math.min(48, Math.floor(330 / nCubes));
          const dx = 18, dy = -16, ox = 24, oy = 30;
          let g = '';
          for (let i = 0; i < nCubes; i++) {
            const x = ox + i * s;
            g += `<polygon points="${x},${oy} ${x + dx},${oy + dy} ${x + s + dx},${oy + dy} ${x + s},${oy}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
            g += `<rect x="${x}" y="${oy}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
            if (withDots) {
              g += `<ellipse cx="${(x + s / 2 + dx / 2).toFixed(1)}" cy="${(oy + dy / 2).toFixed(1)}" rx="5.5" ry="3.2" fill="#111"/>`;
              g += `<circle cx="${(x + s / 2).toFixed(1)}" cy="${(oy + s / 2).toFixed(1)}" r="5.5" fill="#111"/>`;
            }
          }
          const rx = ox + nCubes * s;
          g += `<polygon points="${rx},${oy} ${rx + dx},${oy + dy} ${rx + dx},${oy + s + dy} ${rx},${oy + s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          if (withDots) {
            g += `<ellipse cx="${(rx + dx / 2).toFixed(1)}" cy="${(oy + s / 2 + dy / 2).toFixed(1)}" rx="3.4" ry="5.5" fill="#111"/>`;
          }
          return `<svg viewBox="0 0 ${rx + dx + 24} ${oy + s + 14}" width="375" height="92" aria-label="${nCubes} cubes stuck side by side">${g}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">${name} had ${nCubes} cubes. ${pron} placed them side by side and stuck them together as shown below.</p>`,
          diagramHtml: `${drawRow(false)}
            <p class="q-text" style="text-align:left;margin:6px 0;">${name} placed 1 black dot on each face that is not stuck together.</p>
            ${drawRow(true)}
            <div style="text-align:left;margin-top:8px;">
              <p class="q-text">(a)&ensp; What was the total number of dots placed on the ${nCubes} cubes?</p>
              <p class="q-text">(b)&ensp; What is the <b>greatest</b> number of cubes that can be stuck together so that the total number of dots is <b>less than ${limit}</b>?</p>
            </div>`,
          answer: { a: dotsA, b: maxCubesB },
          solutionHtml: `<b>Answers: (a) ${dotsA} dots &nbsp;|&nbsp; (b) ${maxCubesB} cubes</b><br>(a) Each cube has 4 exposed middle faces (front, back, top, bottom) plus the 2 end faces: (4 &times; ${nCubes}) + 2 = <b>${dotsA} dots</b>.<br>(b) We need 4<i>n</i> + 2 &lt; ${limit} &rArr; 4<i>n</i> &lt; ${limit - 2} &rArr; greatest whole number <i>n</i> = <b>${maxCubesB} cubes</b> (giving ${4 * maxCubesB + 2} dots; ${maxCubesB + 1} cubes would give ${4 * (maxCubesB + 1) + 2} dots).`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 4, answerType: 'number', unit: 'students',
      syllabusObj: [179, 189],
      variants: [
        [28,22,[8,2,4,9]], [30,24,[7,4,6,5]], [25,20,[6,3,5,7]], [32,26,[8,5,4,7]],
        [28,23,[6,4,3,7]], [30,25,[4,7,5,3]], [26,21,[5,2,7,6]], [32,25,[9,6,8,5]],
        [24,19,[4,6,3,8]], [28,21,[10,5,6,8]], [30,23,[8,6,7,5]], [26,20,[7,5,4,8]],
        [28,24,[5,2,4,6]], [32,24,[10,7,6,9]], [24,18,[7,4,5,6]], [30,22,[9,6,8,7]],
        [29,21,[7,10,7,10]], [34,27,[6,7,6,5]], [27,21,[11,1,5,6]], [36,30,[10,1,4,3]],
        [28,22,[6,3,3,12]], [25,19,[7,9,8,2]], [24,17,[9,2,7,11]], [35,29,[4,3,12,4]],
        [33,26,[9,6,2,10]], [34,27,[12,2,5,11]], [35,30,[2,1,8,10]], [26,18,[6,9,4,9]],
        [33,28,[3,9,2,3]], [32,24,[12,7,5,3]], [29,21,[8,7,5,11]], [33,26,[6,3,8,7]],
        [33,25,[5,9,4,10]], [30,22,[11,10,4,7]], [36,28,[11,10,2,10]], [28,20,[8,9,7,7]],
        [26,19,[7,9,7,5]], [35,29,[3,8,6,4]], [35,27,[8,2,12,9]], [24,17,[5,5,6,7]],
        [36,28,[5,10,6,6]], [35,28,[3,5,9,12]], [24,17,[8,6,6,5]], [35,28,[10,1,9,8]],
        [27,22,[9,2,6,5]], [31,24,[9,7,3,5]], [36,32,[4,7,3,3]], [33,27,[5,9,7,2]],
        [32,28,[3,5,6,3]], [26,18,[12,2,7,7]], [27,20,[8,9,2,9]], [36,30,[3,5,11,4]],
        [31,25,[4,6,7,4]], [28,22,[10,2,7,2]], [26,18,[11,7,5,9]], [36,29,[4,6,4,8]],
        [24,17,[8,7,3,12]], [31,25,[5,5,10,8]], [30,22,[9,11,8,5]], [32,25,[2,10,9,4]],
        [36,29,[9,1,5,8]],
      ],
      render([classSize, meanPres, monToThu]) {
        const meanAbs = classSize - meanPres;
        const totalAbs = meanAbs * 5;
        const sum4 = monToThu.reduce((s, x) => s + x, 0);
        const friAbs = totalAbs - sum4;
        const yMax = Math.ceil(classSize / 2) * 2;
        const ox = 72, oy = 32, gw = 310, gh = 224;
        let grid = '';
        for (let v = 0; v <= yMax; v += 2) {
          const y = oy + gh - (v / yMax) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#999" stroke-width="0.8"/>`;
          grid += `<line x1="${ox - 4}" y1="${y.toFixed(1)}" x2="${ox}" y2="${y.toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
          grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
        }
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const slot = gw / 5, bw = 28;
        let bars = '';
        days.forEach((d, i) => {
          const cx = ox + i * slot + slot / 2;
          if (i < 4) {
            const h = (monToThu[i] / yMax) * gh;
            bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(oy + gh - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#111"/>`;
          }
          bars += `<text x="${cx.toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${d}</text>`;
        });
        const svg = `<svg viewBox="0 0 400 295" width="390" height="288" aria-label="Incomplete bar graph of absent students">
          <defs>
            <marker id="q40-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">No. of ABSENT Students</text>
          ${grid}${bars}
          <line x1="${ox}" y1="${oy + gh}" x2="${ox}" y2="${oy - 12}" stroke="#111" stroke-width="1.6" marker-end="url(#q40-a)"/>
          <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.6"/>
          <text x="26" y="${oy + gh / 2 - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">No. of</text>
          <text x="26" y="${oy + gh / 2 + 9}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">students</text>
          <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Days</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">There are ${classSize} students in a class. The incomplete bar graph below shows the number of students who were <b>absent</b> for 5 days.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">The mean number of students <b>present</b> for 5 days was ${meanPres}. Complete the bar graph to show the number of students who were <b>absent</b> on Friday. <span style="font-size:13px;color:#475569;">(Enter the number of students absent on Friday.)</span></p>`,
          answer: friAbs,
          solutionHtml: `<b>Answer: ${friAbs} students</b> — Mean absent per day = ${classSize} &minus; ${meanPres} = ${meanAbs} students. Total absent over 5 days = ${meanAbs} &times; 5 = ${totalAbs} students. Mon&ndash;Thu absent = ${monToThu.join(' + ')} = ${sum4}. Friday absent = ${totalAbs} &minus; ${sum4} = <b>${friAbs} students</b> (draw Friday&rsquo;s bar to height ${friAbs}).`,
        };
      },
    },
  ],
};
