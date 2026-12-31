/**
 * ============================================================================
 * T&T SEA 2019 Mathematics (04234011/T&T SEA 2019) — Declarative Paper Spec
 * 45 Questions | 90 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2019,
  code: '04234011/T&T SEA 2019',
  title: 'T&T SEA 2019 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [[6,3,8,1,9,7], 1], [[4,7,2,5,8,3], 2], [[8,5,1,9,4,6], 0], [[3,9,6,4,2,1], 3],
        [[7,2,4,8,5,9], 1], [[5,8,3,6,1,4], 4], [[9,4,7,2,6,8], 2], [[2,6,9,3,7,5], 0],
        [[6,1,5,7,3,8], 3], [[8,4,2,9,6,1], 1], [[3,7,8,5,4,2], 2], [[5,2,6,4,9,7], 4],
        [[7,9,1,3,8,4], 0], [[4,6,5,8,2,9], 1], [[9,3,4,6,7,2], 3], [[2,8,7,1,5,6], 2],
        [[5,1,7,6,4,3],1], [[1,7,4,9,5,3],3], [[7,8,2,3,4,9],1], [[8,2,6,4,5,9],4], [[8,6,1,4,3,7],5],
        [[3,7,9,2,4,8],4], [[2,5,4,8,7,6],1], [[9,8,7,4,6,1],2], [[3,7,2,4,5,1],0], [[5,6,4,1,3,8],1],
        [[2,3,9,8,7,6],0], [[7,4,8,3,9,5],0], [[8,3,7,2,1,6],5], [[7,4,5,3,8,6],0], [[3,5,1,4,9,6],0],
        [[3,6,2,5,8,9],4], [[7,6,8,4,1,2],1], [[9,2,4,6,1,5],4], [[2,1,3,5,8,6],1], [[6,4,2,3,8,7],2],
        [[8,7,5,9,4,2],5], [[7,2,8,5,1,6],4], [[3,4,5,8,9,2],5], [[2,8,1,4,6,7],5], [[2,8,6,1,7,5],2],
        [[3,6,7,4,8,1],2], [[8,9,4,1,2,7],3], [[3,7,2,8,9,1],1], [[1,6,2,3,9,5],4], [[3,6,7,5,4,9],0],
        [[4,9,5,6,7,1],0], [[9,6,3,7,2,5],3], [[1,7,9,6,3,2],5], [[8,1,2,9,3,7],3], [[1,9,5,3,6,7],1],
        [[8,1,2,5,9,7],2], [[7,9,1,5,4,2],2], [[7,5,1,3,9,4],5], [[1,9,4,3,5,8],4], [[6,4,8,9,5,2],3],
        [[5,9,8,1,2,7],0], [[3,7,4,8,5,9],1], [[7,8,2,1,4,9],3], [[2,6,3,1,8,9],1], [[5,4,6,8,7,2],2],
      ],
      render([digits, uIdx]) {
        const names = ['Hundreds of<br>Thousand','Tens of<br>Thousand','Thousand','Hundred','Tens','Ones'];
        const mults = [100000,10000,1000,100,10,1];
        const ans = digits[uIdx] * mults[uIdx];
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the <b>value</b> of the underlined digit in the place value chart.</p>
            <table class="exam-table" style="width:96%;">
              <tr>${names.map((n) => `<th>${n}</th>`).join('')}</tr>
              <tr>${digits.map((d, i) => `<td>${i === uIdx ? `<b class="u-digit">${d}</b>` : d}</td>`).join('')}</tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Underlined digit <b>${digits[uIdx]}</b> &times; ${fmt(mults[uIdx])} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [11],
      variants: [
        [[41,75,49,87,67,23],'largest'], [[31,51,63,79,45,29],'largest'], [[19,57,73,81,37,49],'largest'],
        [[23,91,53,77,61,39],'largest'], [[43,69,83,55,27,31],'largest'], [[29,87,59,63,71,51],'largest'],
        [[17,49,47,93,33,23],'smallest'], [[37,75,67,91,29,81],'smallest'], [[41,63,89,57,53,77],'largest'],
        [[19,87,43,65,59,91],'largest'], [[31,51,71,85,47,39],'smallest'], [[23,77,61,93,83,49],'largest'],
        [[29,69,73,57,41,87],'largest'], [[17,91,37,75,53,63],'smallest'], [[43,81,79,51,67,33],'largest'],
        [[19,57,61,87,73,45],'smallest'],
        [[27,25,43,69,77,73],'largest'], [[37,35,85,27,31,71],'smallest'], [[49,97,61,95,65,45],'largest'],
        [[87,89,71,67,69,93],'smallest'], [[77,13,43,25,33,21],'largest'], [[51,49,43,87,61,91],'smallest'],
        [[97,57,79,33,99,27],'largest'], [[21,25,19,69,27,41],'smallest'], [[13,81,95,41,75,63],'largest'],
        [[85,99,13,61,81,31],'smallest'], [[55,83,77,51,71,21],'largest'], [[83,53,51,63,39,59],'smallest'],
        [[45,81,91,59,97,79],'largest'], [[23,89,91,57,95,75],'smallest'], [[19,83,93,49,95,89],'largest'],
        [[91,13,99,53,59,25],'smallest'], [[71,21,91,69,57,89],'largest'], [[95,73,63,35,93,31],'smallest'],
        [[17,59,65,39,99,77],'largest'], [[85,39,75,69,47,23],'smallest'], [[37,27,65,33,71,95],'largest'],
        [[89,35,43,51,63,47],'smallest'], [[55,63,17,71,83,65],'largest'], [[73,97,77,79,25,57],'smallest'],
        [[27,57,73,81,89,33],'largest'], [[45,59,53,51,43,99],'smallest'], [[35,61,57,31,45,97],'largest'],
        [[53,35,19,83,57,45],'smallest'], [[51,21,65,13,27,59],'largest'], [[47,77,37,25,19,91],'smallest'],
        [[45,99,79,69,71,93],'largest'], [[39,85,71,17,77,55],'smallest'], [[21,51,25,73,79,57],'largest'],
        [[47,13,93,45,39,87],'smallest'], [[65,79,31,45,35,59],'largest'], [[79,53,21,33,81,83],'smallest'],
        [[35,53,75,43,69,99],'largest'], [[39,17,67,43,93,21],'smallest'], [[81,23,57,41,25,51],'largest'],
        [[13,35,29,45,77,73],'smallest'], [[29,59,69,55,25,89],'largest'], [[35,47,41,71,63,45],'smallest'],
        [[65,67,93,87,81,17],'largest'], [[17,37,31,69,45,75],'smallest'], [[29,55,49,13,61,33],'largest'],
      ],
      render([nums, mode]) {
        const isP = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
        const ps = nums.filter(isP).sort((a, b) => a - b);
        const ans = mode === 'smallest' ? ps[0] : ps[ps.length - 1];
        return {
          promptHtml: `<p class="q-text">What is the ${mode} <b>prime</b> number in the box below?</p>
            <div class="num-box">${nums.map((n) => `<span>${n}</span>`).join('')}</div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Primes in the box: ${ps.join(', ')}. The ${mode} prime is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'mixed_number', requireMixed: true,
      syllabusObj: [50],
      variants: [
        [39,5], [43,6], [29,4], [53,8], [47,7], [26,3], [41,9], [37,5],
        [55,6], [31,4], [61,8], [52,7], [34,5], [49,9], [23,3], [47,6],
        [17,7], [79,9], [62,7], [77,9], [36,7], [65,8], [44,7], [48,11], [14,3], [41,7], [22,5], [11,4],
        [88,9], [24,11], [65,9], [83,10], [56,11], [17,3], [67,7], [19,6], [45,7], [94,11], [31,12],
        [43,10], [56,9], [28,3], [29,3], [77,8], [37,7], [54,11], [52,9], [63,10], [53,10], [21,5], [46,11],
        [29,5], [20,3], [58,11], [62,11], [19,4], [9,4], [55,7], [12,5], [7,3], [53,6],
      ],
      render([num, den], S) {
        const w = Math.floor(num / den), r = num % den;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(num, den)} as a mixed number.</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${r}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${w} ${r}/${den}</b> — ${num} &divide; ${den} = ${w} remainder ${r}.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85],
      variants: [
        [36.48,6], [42.56,7], [32.72,8], [45.36,9], [24.28,4], [30.45,5], [54.42,6], [28.49,7],
        [48.56,8], [63.45,9], [36.36,4], [35.35,5], [48.54,6], [56.28,7], [64.48,8], [72.63,9],
        [55.4,5], [45.63,9], [15.25,5], [90.18,9], [81.27,9], [32.36,4], [32.4,8], [60.42,6], [77.14,7],
        [24.27,3], [70.42,7], [21.18,3], [30.4,5], [25.25,5], [15.12,3], [72.72,9], [14.42,7], [18.42,6],
        [50.45,5], [8.24,4], [18.24,3], [42.24,6], [20.2,5], [35.4,5], [6.15,3], [99.54,9], [50.4,5],
        [44.24,4], [27.45,9], [25.15,5], [44.32,4], [15.15,3], [48.24,8], [24.15,3], [8.2,4], [16.24,8],
        [12.42,6], [12.36,6], [42.14,7], [21.42,7], [33.15,3], [6.18,3], [42.42,7], [25.4,5], [30.27,3],
      ],
      render([a, b]) {
        const ans = Number((a / b).toFixed(2));
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a.toFixed(2)} &divide; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — Remember the 0 placeholder in the tenths column.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [14,10,7], [16,10,8], [18,20,6], [12,15,9], [25,10,4], [13,20,7], [15,12,8], [19,10,6],
        [22,15,5], [17,10,9], [24,20,5], [11,14,9], [21,10,8], [16,15,7], [23,10,5], [14,20,9],
        [27,19,14], [32,12,8], [27,11,4], [26,12,8], [25,12,5], [15,10,11], [20,20,11], [12,13,9],
        [16,19,7], [17,13,8], [31,15,3], [33,23,5], [29,18,8], [20,15,12], [17,30,3], [27,16,12], [32,21,7],
        [15,10,7], [17,25,14], [13,14,7], [31,12,13], [32,28,15], [14,14,3], [35,15,5], [25,27,14],
        [17,14,4], [18,28,3], [20,18,8], [34,21,10], [27,28,6], [21,27,14], [18,20,11], [25,16,6],
        [30,30,8], [17,28,10], [16,24,13], [14,14,13], [15,10,3], [29,14,13], [23,23,13], [17,27,5],
        [22,16,4], [24,17,14], [32,22,15], [35,20,14],
      ],
      render([f, a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Write the missing numeral to make the number statement correct.</p>
            <p class="q-text" style="margin-left:20px;">(${f} &times; ${a}) + (${f} &times; ${b}) = ${f} &times; &#9744;</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — By the distributive law: ${f} &times; (${a} + ${b}) = ${f} &times; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 37],
      variants: [
        [11,9], [12,7], [9,8], [10,6], [8,9], [12,8], [7,10], [11,6],
        [9,7], [13,5], [6,11], [10,8], [12,6], [8,7], [11,8], [9,10],
        [5,8], [3,8], [8,12], [4,8], [7,2], [11,7], [13,11], [6,5], [8,11], [10,11], [15,4], [7,5], [4,9],
        [5,7], [14,2], [10,2], [14,5], [8,10], [8,5], [13,8], [4,2], [6,8], [14,9], [13,4], [14,11],
        [14,10], [15,2], [15,10], [11,2], [13,10], [6,4], [5,6], [6,12], [15,7], [7,11], [3,2], [3,6],
        [10,3], [3,5], [5,10], [13,12], [13,9], [5,11], [7,3], [13,6],
      ],
      render([rb, sb]) {
        const ans = rb + sb * sb;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${rb * rb}</span></span> + ${sb}<sup>2</sup> =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${rb * rb} = ${rb} and ${sb}&sup2; = ${sb * sb}; ${rb} + ${sb * sb} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [56],
      variants: [
        [5,3,4], [6,2,5], [8,5,6], [4,3,8], [7,2,3], [9,4,5], [5,5,8], [6,1,4],
        [10,3,5], [7,5,6], [4,1,3], [8,7,8], [6,3,4], [9,1,6], [5,4,7], [7,3,5],
        [11,3,4], [14,7,12], [9,7,12], [4,3,4], [3,1,6], [11,5,6], [3,4,9], [14,3,7], [12,1,4], [8,1,3],
        [4,5,7], [8,2,7], [14,3,10], [3,3,8], [5,3,8], [12,5,12], [10,1,8], [9,1,12], [9,3,5], [10,2,5],
        [13,4,5], [4,5,9], [7,1,9], [11,2,7], [3,2,3], [5,4,5], [4,1,4], [7,2,5], [12,5,6], [13,1,4],
        [7,1,4], [4,9,10], [14,5,8], [6,2,7], [14,8,9], [9,2,5], [12,7,12], [11,1,10], [8,1,4], [14,1,5],
        [12,1,12], [3,1,12], [13,5,6], [6,2,3], [14,2,5],
      ],
      render([w, n, d], S) {
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${w} &minus; ${S.frac(n, d)} =</p>`,
          diagramHtml: '',
          answer: { str: `${w - 1} ${d - n}/${d}`, dec: w - n / d },
          solutionHtml: `<b>Answer: ${w - 1} ${d - n}/${d}</b> — Regroup ${w} as ${w - 1} ${d}/${d}, then subtract ${n}/${d}.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [14, 73],
      variants: [
        [[5,1,1],[25,25,25,5,10]], [[10,5,1],[25,25,10,10,5]], [[20,5,1],[25,25,25,10,5]],
        [[5,5,1],[25,10,10,5,5]], [[10,1,1],[25,25,25,25,10]], [[20,1,1],[25,10,5,5,10]],
        [[5,5,5],[25,25,10,5,5]], [[10,5,5],[25,25,25,5,5]], [[20,10,1],[10,10,25,5,10]],
        [[5,1,1],[25,25,10,10,10]], [[10,5,1],[25,25,25,10,10]], [[20,5,5],[25,10,10,5,10]],
        [[5,5,1],[25,25,25,5,5]], [[10,10,1],[25,10,5,10,5]], [[20,1,1],[25,25,25,10,10]],
        [[10,5,1],[25,10,5,5,5]],
        [[10,5,1],[25,10,10,5,5]], [[50,10,1],[25,25,10,10,5]], [[50,10,5],[25,25,10,10,10]],
        [[20,20,1],[25,25,10,10]], [[50,50,20],[10,10,10,5]], [[10,5,5],[25,25,5,5,5]],
        [[50,20,5],[25,10,10,5]], [[20,10,5],[25,5,5,5]], [[5,5,1],[10,10,5,5,5]], [[20,10,10],[25,10,5,5]],
        [[50,50,10],[10,10,5,5]], [[50,10,5],[25,25,10,5]], [[20,20,10],[25,10,10,5,5]],
        [[50,20,10],[25,10,10,10,10]], [[20,10,1],[10,10,10,5,5]], [[50,20,5],[25,25,10,5,5]],
        [[50,5,1],[25,10,10,5]], [[10,10,1],[25,10,5,5]], [[50,50,20],[25,10,5,5,5]], [[20,1,1],[5,5,5,5]],
        [[50,50,50],[10,10,5,5]], [[50,1,1],[25,25,25,10,5]], [[50,50,10],[25,25,10,10,5]],
        [[20,5,1],[25,10,5,5,5]], [[50,10,1],[25,10,10,10,5]], [[50,20,20],[25,25,25,10,5]],
        [[50,50,20],[25,25,25,10,5]], [[50,10,10],[25,25,25,5,5]], [[10,10,5],[25,25,25,10,5]],
        [[50,10,5],[25,25,25,25,10]], [[50,50,1],[10,10,10,10,10]], [[50,50,10],[25,25,10,10]],
        [[50,50,10],[25,10,10,5]], [[50,20,1],[25,25,10,5,5]], [[20,5,1],[25,25,10,5]],
        [[50,10,5],[25,25,25,10,10]], [[50,20,10],[25,25,25,25,10]], [[20,20,10],[25,25,10,5]],
        [[10,5,5],[25,10,10,5,5]], [[50,50,1],[25,10,5,5]], [[50,5,1],[25,25,10,10,5]],
        [[50,20,20],[10,10,10,5,5]], [[50,20,1],[10,10,5,5,5]], [[50,50,5],[25,25,25,5,5]],
        [[10,10,5],[25,25,10,10,10]],
      ],
      render([bills, coins], S) {
        const b = bills.reduce((x, y) => x + y, 0), c = coins.reduce((x, y) => x + y, 0);
        const tot = Number((b + c / 100).toFixed(2));
        return {
          promptHtml: '<p class="q-text">Write the total value of the bills and coins.</p>',
          diagramHtml: S.billsCoins(bills, coins),
          answer: tot,
          solutionHtml: `<b>Answer: $${tot.toFixed(2)}</b> — Bills: $${b}.00 + Coins: ${c}&cent; ($${(c / 100).toFixed(2)}) = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [312,15], [214,16], [425,14], [186,25], [324,18], [245,22], [178,15], [412,19],
        [264,17], [356,14], [218,24], [195,16], [432,13], [275,26], [318,21], [236,18],
        [184,26], [472,37], [173,13], [244,12], [291,21], [401,16], [351,12], [191,36], [149,31], [456,22],
        [568,27], [427,12], [572,23], [226,29], [281,18], [443,34], [284,34], [256,18], [523,25], [457,33],
        [496,19], [347,26], [295,31], [382,33], [405,31], [576,25], [292,29], [437,24], [212,13], [368,27],
        [509,15], [429,12], [439,32], [424,19], [365,13], [128,24], [459,29], [131,21], [218,21], [127,32],
        [153,27], [189,31], [232,15], [183,37], [234,22],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a} &times; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()}</b> — ${a} &times; ${b} = <b>${ans.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'top', label: 'Top box (Ones)' }, { key: 'bot', label: 'Bottom box (Tens)' }],
      syllabusObj: [16],
      variants: [
        [4,3,8, 9,0,7], [5,2,9, 7,4,6], [6,4,7, 8,1,8], [3,5,6, 8,2,9],
        [7,1,8, 6,5,5], [2,6,9, 9,1,4], [8,3,7, 5,2,6], [4,2,5, 7,3,8],
        [5,4,9, 6,1,7], [6,1,6, 8,4,8], [3,3,8, 9,2,5], [7,2,9, 4,5,4],
        [8,1,7, 6,3,9], [4,5,8, 7,0,6], [5,3,6, 8,2,7], [9,2,8, 3,4,9],
        [9,3,7,2,1,3], [9,3,5,2,8,8], [6,7,7,3,6,3], [4,6,8,9,5,4], [7,3,9,4,4,9], [6,2,9,8,6,2],
        [7,7,5,8,0,5], [6,3,5,6,6,8], [8,7,7,6,6,8], [9,0,4,8,5,6], [6,5,5,8,4,9], [6,8,3,5,4,7],
        [7,1,6,8,4,4], [3,0,8,8,4,9], [5,1,8,7,1,9], [6,5,9,3,4,7], [2,6,9,8,1,7], [8,3,7,9,5,7],
        [3,5,7,6,6,6], [4,1,9,9,5,3], [7,2,5,4,1,9], [9,1,6,3,3,6], [6,2,4,8,6,8], [5,0,8,8,8,6],
        [5,6,5,4,3,9], [4,8,5,8,0,5], [9,7,6,2,6,4], [7,5,6,8,8,6], [7,8,9,9,8,5], [8,3,2,8,2,9],
        [5,6,6,8,4,9], [8,4,5,2,1,7], [4,7,5,6,3,5], [9,3,4,2,3,9], [7,2,7,6,4,9], [4,7,7,8,4,9],
        [7,0,7,5,4,4], [7,4,2,3,2,9], [2,1,9,8,7,9], [5,5,7,6,1,4], [7,6,4,3,6,8], [5,5,9,8,2,7],
        [9,2,8,6,4,8], [6,8,4,9,0,6], [8,2,8,9,1,8],
      ],
      render([th, tt, to, bh, bt, bo]) {
        const sum = (th * 100 + tt * 10 + to) + (bh * 100 + bt * 10 + bo);
        const s = String(sum).padStart(4, ' ');
        return {
          promptHtml: `<p class="q-text">Write the missing numbers in the boxes below.</p>
            <table style="margin:10px auto;font-size:18px;border-collapse:collapse;">
              <tr><td style="width:28px;"></td><td style="width:28px;"></td><td style="width:28px;text-align:center;">${th}</td><td style="width:28px;text-align:center;">${tt}</td><td style="width:28px;text-align:center;border:1.2px solid #111;">?</td></tr>
              <tr style="border-bottom:1.4px solid #111;"><td>+</td><td></td><td style="text-align:center;">${bh}</td><td style="text-align:center;border:1.2px solid #111;">?</td><td style="text-align:center;">${bo}</td></tr>
              <tr style="border-bottom:1.4px solid #111;"><td></td><td style="text-align:center;">${s[0]}</td><td style="text-align:center;">${s[1]}</td><td style="text-align:center;">${s[2]}</td><td style="text-align:center;">${s[3]}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { top: to, bot: bt },
          solutionHtml: `<b>Answer: Top = ${to}, Bottom = ${bt}</b> — Check: ${th}${tt}${to} + ${bh}${bt}${bo} = ${sum}.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133],
      variants: [
        [14,18,24.5], [10,12,19.5], [12,15,21.5], [15,17.5,25], [11,13,20.5],
        [16,18,25.5], [10,13.5,20], [14,16,23.5], [12,14.5,22], [13,16,21.5],
        [15,18,24], [10,11.5,19], [14,17,22.5], [11,14,21.5], [12,15.5,23], [16,19,26.5],
        [1,1.5,9.5], [10,13.5,21], [16,20.5,24], [19,20,27], [10,14.5,18], [9,12.5,17.5], [8,12,17.5],
        [3,5,9], [1,4.5,12], [6,6.5,14.5], [10,14,18], [8,8.5,18], [14,17,21], [13,16.5,22.5], [13,16,20],
        [9,11.5,15.5], [9,9.5,15.5], [10,14,21.5], [15,19,25.5], [13,16,24.5], [12,14,23], [16,19,24],
        [7,8,13], [3,3.5,13], [2,6.5,12.5], [5,5.5,15], [7,8.5,12], [19,22,30], [5,5.5,11.5],
        [11,12.5,20.5], [3,5.5,14], [9,10.5,17], [13,16,24], [15,18,22], [19,21,28], [13,15,24.5],
        [15,17.5,22], [9,12.5,19.5], [12,15,21], [2,3,6.5], [5,5.5,12.5], [4,7,10.5], [13,16,23.5],
        [11,13,16.5], [5,7.5,12],
      ],
      render([st, p, q], S) {
        const ans = Number((q - p).toFixed(1));
        return {
          promptHtml: '<p class="q-text">What is the distance, in centimetres, between Point <b>P</b> and Point <b>Q</b>?</p>',
          diagramHtml: S.ruler(st, p, q),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${q} cm &minus; ${p} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'h', label: 'Hour' }, { key: 'm', label: 'Minutes' }],
      syllabusObj: [170, 172],
      variants: [
        [4,40], [7,35], [2,50], [9,45], [11,55], [3,25], [6,50], [8,40],
        [1,35], [10,45], [5,55], [12,40], [7,50], [2,35], [9,55], [3,45],
        [7,5], [5,45], [10,55], [6,55], [2,55], [5,50], [11,20], [9,10], [10,50], [6,20], [3,15], [10,15],
        [4,30], [10,35], [1,55], [9,35], [4,55], [12,30], [8,25], [5,25], [5,30], [9,25], [7,30], [6,40],
        [3,30], [3,50], [5,5], [1,45], [7,10], [7,40], [11,15], [11,5], [5,10], [2,10], [8,5], [8,30],
        [11,45], [6,45], [12,15], [2,30], [6,35], [7,45], [2,25], [1,40], [4,50],
      ],
      render([hr, min], S) {
        return {
          promptHtml: '<p class="q-text">Read the time shown on the analog clock. Write this time on the digital clock.</p>',
          diagramHtml: S.analogClock(hr, min, 'Analog clock'),
          answer: { h: hr, m: min },
          solutionHtml: `<b>Answer: ${hr}:${String(min).padStart(2, '0')}</b> — Hour hand past ${hr}; minute hand on ${min / 5} (${min} min).`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [176],
      variants: [
        ['November 2019',5,5,'Friday',5,'5th'], ['March 2024',5,6,'Saturday',5,'5th'],
        ['August 2025',5,5,'Friday',5,'5th'], ['May 2026',5,6,'Saturday',5,'5th'],
        ['October 2021',5,5,'Friday',5,'5th'], ['July 2022',5,6,'Saturday',5,'5th'],
        ['December 2023',5,5,'Friday',5,'5th'], ['January 2021',5,6,'Saturday',5,'5th'],
        ['April 2022',5,5,'Friday',5,'5th'], ['June 2023',4,4,'Thursday',5,'5th'],
        ['September 2022',4,5,'Friday',5,'5th'], ['November 2024',5,6,'Saturday',5,'5th'],
        ['March 2025',6,6,'Saturday',5,'5th'], ['August 2026',6,0,'Sunday',5,'5th'],
        ['May 2025',4,5,'Friday',5,'5th'], ['October 2026',4,4,'Thursday',5,'5th'],
        ['May 2019',3,5,'Friday',5,'5th'], ['June 2022',3,3,'Wednesday',5,'5th'],
        ['June 2033',3,4,'Thursday',5,'5th'], ['August 2028',2,2,'Tuesday',5,'5th'],
        ['May 2024',3,3,'Wednesday',5,'5th'], ['March 2018',4,6,'Saturday',5,'5th'],
        ['July 2034',6,0,'Sunday',5,'5th'], ['April 2034',6,0,'Sunday',5,'5th'],
        ['December 2028',5,5,'Friday',5,'5th'], ['December 2029',6,1,'Monday',5,'5th'],
        ['July 2030',1,1,'Monday',5,'5th'], ['November 2026',0,1,'Monday',5,'5th'],
        ['January 2028',6,6,'Saturday',5,'5th'], ['October 2028',0,1,'Monday',5,'5th'],
        ['May 2022',0,0,'Sunday',5,'5th'], ['January 2033',6,6,'Saturday',5,'5th'],
        ['June 2029',5,5,'Friday',5,'5th'], ['October 2033',6,6,'Saturday',5,'5th'],
        ['February 2024',4,4,'Thursday',5,'5th'], ['October 2022',6,0,'Sunday',5,'5th'],
        ['April 2024',1,2,'Tuesday',5,'5th'], ['June 2018',5,6,'Saturday',5,'5th'],
        ['July 2033',5,5,'Friday',5,'5th'], ['December 2018',6,6,'Saturday',5,'5th'],
        ['August 2024',4,6,'Saturday',5,'5th'], ['March 2028',3,5,'Friday',5,'5th'],
        ['September 2023',5,6,'Saturday',5,'5th'], ['September 2027',3,4,'Thursday',5,'5th'],
        ['October 2018',1,2,'Tuesday',5,'5th'], ['August 2019',4,4,'Thursday',5,'5th'],
        ['March 2027',1,2,'Tuesday',5,'5th'], ['October 2027',5,6,'Saturday',5,'5th'],
        ['July 2031',2,3,'Wednesday',5,'5th'], ['July 2025',2,2,'Tuesday',5,'5th'],
        ['October 2023',0,2,'Tuesday',5,'5th'], ['June 2019',6,6,'Saturday',5,'5th'],
        ['August 2031',5,5,'Friday',5,'5th'], ['July 2029',0,0,'Sunday',5,'5th'],
        ['January 2025',3,4,'Thursday',5,'5th'], ['June 2024',6,0,'Sunday',5,'5th'],
        ['December 2031',1,3,'Wednesday',5,'5th'], ['August 2032',0,1,'Monday',5,'5th'],
        ['August 2034',2,4,'Thursday',5,'5th'], ['December 2030',0,0,'Sunday',5,'5th'],
        ['April 2030',1,1,'Monday',5,'5th'],
      ],
      render([ml, sw, tw, dn, nth, ord], S) {
        const first = ((tw - sw + 7) % 7) + 1;
        const ans = first + (nth - 1) * 7;
        return {
          promptHtml: `<p class="q-text">The calendar below is torn. What would be the date of the ${ord} ${dn}?</p>`,
          diagramHtml: S.calendar(ml, sw, 3, true),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${dn}s: ${first}, ${first + 7}, ${first + 14}, ${first + 21}, <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [4,2,3,2], [3,2,3,2], [4,3,2,2], [5,2,2,2], [3,3,2,2], [4,2,2,3],
        [3,2,2,3], [5,2,3,2], [4,3,3,2], [3,3,3,2], [4,2,4,2], [3,2,4,2],
        [2,3,3,3], [5,3,2,2], [4,2,3,3], [3,2,3,3],
        [2,2,5,5], [3,2,4,5], [2,4,3,5], [6,3,2,2], [4,2,4,4], [5,3,4,5], [4,3,5,5], [2,2,5,3], [5,3,4,3],
        [3,2,2,2], [5,3,3,4], [4,2,3,4], [5,4,2,4], [4,2,2,4], [5,2,2,5], [2,2,3,4], [2,3,3,2], [2,2,3,5],
        [2,2,3,3], [6,3,3,3], [3,4,5,5], [3,4,4,3], [5,4,3,2], [3,4,4,2], [6,4,2,5], [6,2,4,3], [2,4,4,3],
        [6,2,5,4], [3,2,5,3], [2,2,2,4], [3,3,4,4], [6,3,3,5], [2,4,2,4], [6,4,2,3], [5,2,5,5], [3,3,4,3],
        [5,2,4,2], [2,4,3,2], [3,3,5,2], [3,2,3,5], [4,4,2,3], [3,4,2,2], [6,2,2,5], [2,2,4,3], [6,2,3,2],
      ],
      render([W, H, D, edge], S) {
        const tot = W * H * D * edge * edge * edge;
        return {
          promptHtml: '<p class="q-text">The solid below is made up of cubes of the same size. What is the total volume of the solid?</p>',
          diagramHtml: S.cubeBlock(W, H, D, edge),
          answer: tot,
          solutionHtml: `<b>Answer: ${tot} cm&sup3;</b> — (${W}&times;${D}&times;${H} = ${W * D * H} cubes) &times; (${edge}&sup3; = ${edge ** 3} cm&sup3;) = <b>${tot} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [128, 129],
      variants: [
        [[[1,6],[3,1],[11,1],[9,6]],['A','B','C','D'],'greater',['B','D']],
        [[[3,6],[1,1],[9,1],[11,6]],['A','B','C','D'],'greater',['A','C']],
        [[[1,6],[3,1],[11,1],[9,6]],['P','Q','R','S'],'less',['P','R']],
        [[[3,6],[1,1],[9,1],[11,6]],['W','X','Y','Z'],'less',['X','Z']],
        [[[1,6],[3,1],[9,1],[11,6]],['A','B','C','D'],'greater',['B','C']],
        [[[1,6],[3,1],[9,1],[11,6]],['E','F','G','H'],'less',['E','H']],
        [[[3,6],[1,1],[11,1],[9,6]],['A','B','C','D'],'greater',['A','D']],
        [[[3,6],[1,1],[11,1],[9,6]],['J','K','L','M'],'less',['K','L']],
        [[[2,6],[4,1],[10,1],[8,6]],['P','Q','R','S'],'greater',['Q','S']],
        [[[4,6],[2,1],[8,1],[10,6]],['A','B','C','D'],'greater',['A','C']],
        [[[2,6],[4,1],[10,1],[8,6]],['K','L','M','N'],'less',['K','M']],
        [[[1,5],[4,1],[11,1],[8,5]],['A','B','C','D'],'greater',['B','D']],
        [[[4,5],[1,1],[8,1],[11,5]],['P','Q','R','S'],'less',['Q','S']],
        [[[2,6],[4,2],[8,2],[10,6]],['A','B','C','D'],'greater',['B','C']],
        [[[2,6],[4,2],[8,2],[10,6]],['W','X','Y','Z'],'less',['W','Z']],
        [[[1,6],[4,1],[10,1],[7,6]],['A','B','C','D'],'greater',['B','D']],
        [[[4,6],[3,2],[8,2],[9,6]],['E','F','G','H'],'greater',['E','G']],
        [[[3,5],[2,1],[9,1],[7,5]],['T','U','V','W'],'less',['U','V']],
        [[[4,5],[5,2],[11,2],[10,5]],['K','L','M','N'],'greater',['L','N']],
        [[[2,6],[3,2],[11,2],[10,6]],['W','X','Y','Z'],'less',['W','Y']],
        [[[4,6],[1,2],[6,2],[9,6]],['K','L','M','N'],'greater',['K','M']],
        [[[3,5],[1,1],[8,1],[6,5]],['K','L','M','N'],'less',['L','M']],
        [[[3,5],[1,2],[7,2],[6,5]],['K','L','M','N'],'greater',['K','N']],
        [[[3,5],[1,1],[8,1],[10,5]],['T','U','V','W'],'less',['U','W']],
        [[[1,5],[3,1],[8,1],[9,5]],['A','B','C','D'],'greater',['B','C']],
        [[[2,6],[3,2],[10,2],[11,6]],['K','L','M','N'],'less',['K','N']],
        [[[3,6],[2,2],[9,2],[10,6]],['M','N','P','Q'],'greater',['M','P']],
        [[[1,6],[4,2],[9,2],[6,6]],['K','L','M','N'],'less',['K','M']],
        [[[3,5],[4,2],[11,2],[10,5]],['P','Q','R','S'],'greater',['Q','S']],
        [[[2,5],[1,2],[9,2],[8,5]],['P','Q','R','S'],'less',['Q','R']],
        [[[3,5],[2,1],[8,1],[9,5]],['T','U','V','W'],'greater',['T','V']],
        [[[1,5],[3,2],[7,2],[8,5]],['J','K','L','M'],'less',['J','M']],
        [[[1,5],[3,2],[10,2],[11,5]],['M','N','P','Q'],'greater',['N','P']],
        [[[1,6],[3,2],[9,2],[10,6]],['T','U','V','W'],'less',['T','W']],
        [[[1,5],[2,2],[10,2],[9,5]],['A','B','C','D'],'greater',['B','D']],
        [[[2,6],[3,2],[6,2],[8,6]],['W','X','Y','Z'],'less',['W','Z']],
        [[[3,6],[2,2],[10,2],[8,6]],['K','L','M','N'],'greater',['K','N']],
        [[[1,6],[2,1],[8,1],[9,6]],['J','K','L','M'],'less',['J','M']],
        [[[3,5],[5,1],[11,1],[9,5]],['T','U','V','W'],'greater',['U','W']],
        [[[2,5],[3,2],[10,2],[9,5]],['K','L','M','N'],'less',['K','M']],
        [[[2,6],[4,2],[10,2],[11,6]],['E','F','G','H'],'greater',['F','G']],
        [[[2,6],[4,1],[9,1],[11,6]],['W','X','Y','Z'],'less',['W','Z']],
        [[[2,6],[3,2],[9,2],[11,6]],['K','L','M','N'],'greater',['L','M']],
        [[[1,5],[2,2],[6,2],[7,5]],['E','F','G','H'],'less',['E','H']],
        [[[1,5],[4,2],[11,2],[8,5]],['K','L','M','N'],'greater',['L','N']],
        [[[1,6],[2,1],[5,1],[7,6]],['K','L','M','N'],'less',['K','N']],
        [[[2,6],[4,2],[10,2],[11,6]],['T','U','V','W'],'greater',['U','V']],
        [[[1,6],[2,1],[7,1],[6,6]],['E','F','G','H'],'less',['E','G']],
        [[[2,6],[4,2],[8,2],[9,6]],['J','K','L','M'],'greater',['K','L']],
        [[[2,6],[3,1],[6,1],[8,6]],['K','L','M','N'],'less',['K','N']],
        [[[4,6],[2,2],[7,2],[9,6]],['J','K','L','M'],'greater',['J','L']],
        [[[3,6],[2,2],[10,2],[8,6]],['K','L','M','N'],'less',['L','M']],
        [[[2,5],[1,2],[8,2],[9,5]],['T','U','V','W'],'greater',['T','V']],
        [[[2,6],[4,2],[7,2],[8,6]],['M','N','P','Q'],'less',['M','Q']],
        [[[1,6],[3,2],[9,2],[11,6]],['A','B','C','D'],'greater',['B','C']],
        [[[4,6],[3,2],[10,2],[11,6]],['J','K','L','M'],'less',['K','M']],
        [[[4,5],[2,1],[7,1],[9,5]],['E','F','G','H'],'greater',['E','G']],
        [[[2,5],[1,2],[11,2],[9,5]],['J','K','L','M'],'less',['K','L']],
        [[[3,5],[1,1],[8,1],[7,5]],['W','X','Y','Z'],'greater',['W','Z']],
        [[[2,6],[4,2],[8,2],[10,6]],['T','U','V','W'],'less',['T','W']],
        [[[5,6],[3,1],[8,1],[10,6]],['A','B','C','D'],'greater',['A','C']],
      ],
      render([verts, lbls, cmp, ans]) {
        const cell = 20, ox = 10, oy = 10;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 7 * cell}" stroke="#777" stroke-width="0.65"/>`;
        for (let r = 0; r <= 7; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#777" stroke-width="0.65"/>`;
        const pts = verts.map(([c, r]) => [ox + c * cell, oy + r * cell]);
        const lHtml = pts.map((V, i) => {
          const p = pts[(i + 3) % 4], n = pts[(i + 1) % 4];
          const u1 = [p[0] - V[0], p[1] - V[1]], l1 = Math.hypot(u1[0], u1[1]);
          const u2 = [n[0] - V[0], n[1] - V[1]], l2 = Math.hypot(u2[0], u2[1]);
          const bx = u1[0] / l1 + u2[0] / l2, by = u1[1] / l1 + u2[1] / l2, bl = Math.hypot(bx, by) || 1;
          return `<text x="${(V[0] + (bx / bl) * 15).toFixed(1)}" y="${(V[1] + (by / bl) * 15 + 4).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="700">${lbls[i]}</text>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">On the diagram below, which two angles are <b>${cmp}</b> than 90&deg;?</p>`,
          diagramHtml: `<svg viewBox="0 0 260 160" width="260" height="160">${g}<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#111" stroke-width="2"/>${lHtml}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans[0]} and ${ans[1]}</b> — Angles ${ans[0]} and ${ans[1]} are ${cmp === 'greater' ? 'obtuse (&gt; 90&deg;)' : 'acute (&lt; 90&deg;)'}.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [102, 103],
      variants: [
        ['Name one solid with a uniform cross section.', [/cube|cuboid|cylinder|prism/i], 'Cylinder'],
        ['Name one solid that has 6 identical square faces.', [/cube/i], 'Cube'],
        ['Name one solid that has 2 flat circular faces and 1 curved surface.', [/cylinder/i], 'Cylinder'],
        ['Name one solid that has 1 circular base and 1 vertex (apex).', [/cone/i], 'Cone'],
        ['Name one solid that has 0 flat faces, 0 edges, and 0 vertices.', [/sphere/i], 'Sphere'],
        ['Name one solid with 1 square base and 4 triangular faces.', [/pyramid/i], 'Square-based pyramid'],
        ['Name one solid with 2 triangular faces and 3 rectangular faces.', [/triangular prism/i], 'Triangular prism'],
        ['Name one solid that has 6 rectangular faces (not all identical squares).', [/cuboid|rectangular prism/i], 'Cuboid'],
        ['Name one solid with a triangular base and 4 faces altogether.', [/pyramid|tetrahedron/i], 'Triangular-based pyramid'],
        ['Name one solid that can roll smoothly in any direction.', [/sphere/i], 'Sphere'],
        ['Name one solid that has 12 edges and 8 vertices.', [/cube|cuboid|prism/i], 'Cube'],
        ['Name one solid that has NO uniform cross section (tapers to a point).', [/cone|pyramid/i], 'Cone'],
        ['Name one solid that has 9 edges and 6 vertices.', [/triangular prism/i], 'Triangular prism'],
        ['Name one solid that has 8 edges and 5 vertices.', [/pyramid/i], 'Square-based pyramid'],
        ['Name one solid that has 2 curved edges and 0 vertices.', [/cylinder/i], 'Cylinder'],
        ['Name one solid with 1 curved edge and 1 vertex.', [/cone/i], 'Cone'],
        ['Name the solid formed by a net of 6 identical squares.',[/cube/i],'Cube'],
        ['Name the solid formed by a net of 2 circles and 1 rectangle.',[/cylinder/i],'Cylinder'],
        ['Name the solid formed by a net of 1 square and 4 congruent triangles.',[/square[- ]?based pyramid|pyramid/i],'Square-based pyramid'],
        ['Name the solid formed by a net of 2 identical triangles and 3 rectangles.',[/triangular prism/i],'Triangular prism'],
        ['Name the solid formed by a net of 4 congruent equilateral triangles.',[/triangular[- ]?based pyramid|tetrahedron|pyramid/i],'Triangular-based pyramid'],
        ['Name the solid formed by a net of 3 pairs of opposite identical rectangles (not all squares).',[/cuboid|rectangular prism/i],'Cuboid'],
        ['Name the solid formed by a net of 1 circle and 1 curved sector.',[/cone/i],'Cone'],
        ['Name one solid that has a uniform triangular cross section.',[/triangular prism/i],'Triangular prism'],
        ['Name one solid that has a uniform circular cross section.',[/cylinder/i],'Cylinder'],
        ['Name one solid that has a uniform square cross section.',[/cube|cuboid|square prism/i],'Cube'],
        ['Name one solid that has a uniform rectangular cross section.',[/cuboid|rectangular prism|cube/i],'Cuboid'],
        ['Name one solid that has a uniform pentagonal cross section.',[/pentagonal prism/i],'Pentagonal prism'],
        ['Name one solid that has a uniform hexagonal cross section.',[/hexagonal prism/i],'Hexagonal prism'],
        ['Name the 3D solid shaped like a standard tin of condensed milk.',[/cylinder/i],'Cylinder'],
        ['Name the 3D solid shaped like a pointed party hat.',[/cone/i],'Cone'],
        ['Name the 3D solid shaped like a standard cricket ball.',[/sphere/i],'Sphere'],
        ['Name the 3D solid shaped like a standard six-sided number die.',[/cube/i],'Cube'],
        ['Name the 3D solid shaped like a closed shoebox.',[/cuboid|rectangular prism/i],'Cuboid'],
        ['Name the 3D solid shaped like a classic A-frame camping tent.',[/triangular prism/i],'Triangular prism'],
        ['Name the 3D solid shaped like an Egyptian pyramid with a square base.',[/square[- ]?based pyramid|pyramid/i],'Square-based pyramid'],
        ['Name the 3D solid shaped like a marble or globe.',[/sphere/i],'Sphere'],
        ['Name the 3D solid shaped like a brick or textbook.',[/cuboid|rectangular prism/i],'Cuboid'],
        ['Name the 3D solid shaped like a sharp ice-cream waffle cone.',[/cone/i],'Cone'],
        ['Name the 3D solid shaped like a roll of paper towels.',[/cylinder/i],'Cylinder'],
        ['Name one solid that has 5 faces, 9 edges, and 6 vertices.',[/triangular prism/i],'Triangular prism'],
        ['Name one solid that has 5 faces, 8 edges, and 5 vertices.',[/square[- ]?based pyramid|rectangular[- ]?based pyramid|pyramid/i],'Square-based pyramid'],
        ['Name one solid that has 4 triangular faces, 6 edges, and 4 vertices.',[/triangular[- ]?based pyramid|tetrahedron|pyramid/i],'Triangular-based pyramid'],
        ['Name one solid that has 7 faces, 15 edges, and 10 vertices.',[/pentagonal prism/i],'Pentagonal prism'],
        ['Name one solid that has 8 faces, 18 edges, and 12 vertices.',[/hexagonal prism/i],'Hexagonal prism'],
        ['Name one solid that has 6 faces, 10 edges, and 6 vertices.',[/pentagonal[- ]?based pyramid|pyramid/i],'Pentagonal-based pyramid'],
        ['Name one solid that has 6 flat faces, 12 equal edges, and 8 vertices.',[/cube/i],'Cube'],
        ['Name one solid that has 1 curved surface and 2 parallel circular faces.',[/cylinder/i],'Cylinder'],
        ['Name one solid that has 1 curved surface, 1 flat circular face, and 1 apex.',[/cone/i],'Cone'],
        ['Name one solid that has only 1 curved surface and cannot be stacked flat.',[/sphere/i],'Sphere'],
        ['Name one solid that can both roll on its curved side and stack flat on either end.',[/cylinder/i],'Cylinder'],
        ['Name one solid that can stand on 1 flat circular base and tapers to a single point.',[/cone/i],'Cone'],
        ['Name one prism that has 2 pentagonal ends and 5 rectangular faces.',[/pentagonal prism/i],'Pentagonal prism'],
        ['Name one prism that has 2 hexagonal ends and 6 rectangular faces.',[/hexagonal prism/i],'Hexagonal prism'],
        ['Name one solid whose faces are all triangles (4 faces altogether).',[/triangular[- ]?based pyramid|tetrahedron|pyramid/i],'Triangular-based pyramid'],
        ['Name one solid that has 1 rectangular base and 4 triangular faces meeting at an apex.',[/rectangular[- ]?based pyramid|pyramid/i],'Rectangular-based pyramid'],
        ['Name one solid that has 0 vertices, 2 flat faces, and 1 curved surface.',[/cylinder/i],'Cylinder'],
        ['Name one solid that has 12 straight edges, 8 right-angled corners, and 3 pairs of equal rectangular faces.',[/cuboid|rectangular prism|cube/i],'Cuboid'],
        ['Name one solid that has 6 edges and 4 vertices.',[/triangular[- ]?based pyramid|tetrahedron|pyramid/i],'Triangular-based pyramid'],
        ['Name one solid that has 3 faces in total (2 flat and 1 curved).',[/cylinder/i],'Cylinder'],
        ['Name one solid that has 2 faces in total (1 flat circular face and 1 curved surface).',[/cone/i],'Cone'],
      ],
      render([prompt, rxs, sample]) {
        return {
          promptHtml: `<p class="q-text">${prompt}</p>`,
          diagramHtml: '',
          answer: rxs,
          sampleText: sample,
          solutionHtml: `<b>Answer: ${sample}</b>`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [111, 112, 124],
      variants: [
        [['rect','sq_r','r_iso','trap'], 1, 1, 1, 'D'], [['trap','rect','sq_r','r_iso'], 1, 1, 1, 'A'],
        [['rect','sq_r','r_iso','trap'], 2, 2, 2, 'A'], [['r_iso','trap','rect','sq_r'], 2, 2, 2, 'C'],
        [['rect','sq_r','r_iso','trap'], 0, 1, 1, 'C'], [['r_iso','para','sq','trap'], 2, 2, 0, 'B'],
        [['para','kite','rect','trap'], 0, 2, 1, 'B'], [['trap','para','kite','sq'], 2, 2, 4, 'D'],
        [['rect','trap','para','r_iso'], 1, 1, 1, 'B'], [['sq','r_iso','para','kite'], 0, 2, 1, 'D'],
        [['para','rect','trap','r_iso'], 2, 2, 0, 'A'], [['kite','sq_r','trap','rect'], 1, 1, 1, 'C'],
        [['r_iso','rect','kite','para'], 2, 2, 2, 'B'], [['trap','kite','sq_r','para'], 0, 2, 1, 'B'],
        [['rect','para','r_iso','trap'], 0, 1, 1, 'C'], [['para','trap','rect','kite'], 1, 1, 1, 'B'],
        [['para_l','r_iso','sq','rhom'],2,2,0,'A'], [['trap_u','scal_tri','r_iso','para_l'],1,1,1,'A'],
        [['para_l','kite','sq_r','rect'],2,2,2,'D'], [['scal_tri','r_iso','kite','trap_u'],0,0,0,'A'],
        [['scal_tri','rect_v','sq_r','trap'],0,0,0,'A'], [['trap_u','kite','r_iso','sq'],0,2,1,'B'],
        [['scal_tri','r_iso','kite','rhom'],2,2,2,'D'], [['para','sq_r','r_iso','rhom'],2,2,2,'D'],
        [['para','sq_r','scal_tri','rect'],2,2,2,'D'], [['para_l','scal_tri','sq_r','r_iso'],0,1,1,'D'],
        [['trap','rect_v','r_iso','para_l'],2,2,2,'B'], [['trap','rhom','kite','para_l'],2,2,2,'B'],
        [['trap_u','kite','r_iso','para_l'],0,1,1,'C'], [['rect','sq','r_iso','kite'],2,2,4,'B'],
        [['rhom','sq_r','r_iso','trap'],0,1,1,'C'], [['rect','kite','r_iso','para'],0,1,1,'C'],
        [['trap_u','rect_v','scal_tri','para'],2,2,2,'B'], [['para_l','r_iso','sq_r','rect_v'],0,1,1,'B'],
        [['trap','kite','scal_tri','para_l'],1,1,1,'A'], [['trap_u','sq','scal_tri','rect'],1,1,1,'A'],
        [['sq_r','r_iso','scal_tri','rect_v'],2,2,2,'D'], [['sq','rhom','kite','trap'],0,2,1,'C'],
        [['trap','r_iso','rect_v','scal_tri'],0,0,0,'D'], [['scal_tri','kite','rect_v','para_l'],2,2,0,'D'],
        [['para_l','scal_tri','r_iso','kite'],0,0,0,'B'], [['para_l','sq','scal_tri','rect_v'],0,0,0,'C'],
        [['rect_v','r_iso','scal_tri','kite'],0,0,0,'C'], [['r_trap','rhom','kite','trap'],2,2,2,'B'],
        [['para','kite','scal_tri','rect_v'],0,2,1,'B'], [['para','scal_tri','rect_v','r_trap'],1,0,0,'D'],
        [['para','rhom','r_iso','sq_r'],2,2,4,'D'], [['scal_tri','r_iso','rhom','trap'],1,1,1,'D'],
        [['r_iso','kite','scal_tri','sq'],0,1,1,'A'], [['trap','rect_v','scal_tri','r_iso'],0,1,1,'D'],
        [['r_trap','rhom','sq','trap_u'],1,0,0,'A'], [['kite','r_iso','sq_r','rect_v'],0,1,1,'B'],
        [['trap_u','kite','sq','r_iso'],1,1,1,'A'], [['trap_u','r_iso','sq_r','para'],2,2,0,'D'],
        [['trap_u','sq','kite','para_l'],2,2,4,'B'], [['rhom','r_iso','scal_tri','trap'],0,1,1,'B'],
        [['r_iso','sq_r','rhom','kite'],2,2,4,'B'], [['rect_v','kite','r_iso','sq_r'],0,2,1,'B'],
        [['trap','kite','rect_v','para_l'],1,1,1,'A'], [['trap_u','sq_r','r_iso','rect_v'],2,2,2,'D'],
        [['scal_tri','r_iso','sq_r','r_trap'],1,0,0,'D'],
      ],
      render([shapes, par, eq, sym, ans]) {
        const cell = 30, ox = 6, oy = 6, p = (c, r) => `${ox + c * cell},${oy + r * cell}`;
        let g = '';
        for (let c = 0; c <= 14; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 4 * cell}" stroke="#777" stroke-width="0.7"/>`;
        for (let r = 0; r <= 4; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 14 * cell}" y2="${oy + r * cell}" stroke="#777" stroke-width="0.7"/>`;
        const slots = [0, 4, 7, 10], ltrs = ['A','B','C','D'];
        const draw = (k, c0, l) => {
          const map = {
            rect: [`${p(c0,2)} ${p(c0+3,2)} ${p(c0+3,3)} ${p(c0,3)}`, c0+1.5, 2.68],
            sq_r: [`${p(c0+1,1)} ${p(c0+2,2)} ${p(c0+1,3)} ${p(c0,2)}`, c0+1, 2.15],
            r_iso: [`${p(c0,1)} ${p(c0,3)} ${p(c0+2,3)}`, c0+0.65, 2.68],
            trap: [`${p(c0,1)} ${p(c0+3,1)} ${p(c0+2,3)} ${p(c0+1,3)}`, c0+1.5, 1.85],
            para: [`${p(c0+1,1)} ${p(c0+3,1)} ${p(c0+2,3)} ${p(c0,3)}`, c0+1.5, 2.15],
            kite: [`${p(c0+1,0)} ${p(c0+2,1)} ${p(c0+1,3)} ${p(c0,1)}`, c0+1, 1.55],
            sq: [`${p(c0,1)} ${p(c0+2,1)} ${p(c0+2,3)} ${p(c0,3)}`, c0+1, 2.15],
            rect_v: [`${p(c0,0)} ${p(c0+2,0)} ${p(c0+2,3)} ${p(c0,3)}`, c0+1, 1.65],
            rhom: [`${p(c0+1,0)} ${p(c0+2,2)} ${p(c0+1,4)} ${p(c0,2)}`, c0+1, 2.15],
            para_l: [`${p(c0,1)} ${p(c0+2,1)} ${p(c0+3,3)} ${p(c0+1,3)}`, c0+1.5, 2.15],
            trap_u: [`${p(c0+1,1)} ${p(c0+2,1)} ${p(c0+3,3)} ${p(c0,3)}`, c0+1.5, 2.45],
            r_trap: [`${p(c0,1)} ${p(c0+1,1)} ${p(c0+3,3)} ${p(c0,3)}`, c0+1, 2.45],
            scal_tri: [`${p(c0,0)} ${p(c0,3)} ${p(c0+2,3)}`, c0+0.68, 2.45],
          };
          const [pts, lx, ly] = map[k];
          return `<polygon points="${pts}" fill="none" stroke="#111" stroke-width="2.2"/><text x="${ox + lx * cell}" y="${oy + ly * cell}" text-anchor="middle" font-size="14" font-weight="700">${l}</text>`;
        };
        return {
          promptHtml: `<p class="q-text">Which plane shape (A, B, C, D) below has <b>all</b> the properties described in the table?</p>
            <table class="exam-table" style="width:90%;"><tr><th>Pairs of Parallel Sides</th><th>Pairs of Equal Sides</th><th>Lines of Symmetry</th></tr><tr><td>${par}</td><td>${eq}</td><td>${sym}</td></tr></table>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + 14 * cell} ${oy * 2 + 4 * cell}" width="440" height="136">${g}${shapes.map((s, i) => draw(s, slots[i], ltrs[i])).join('')}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Shape ${ans} matches all three properties.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'children',
      syllabusObj: [180, 181],
      variants: [
        [90,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',2.5],['Fish',3.5]]],
        [72,'PETS OWNED',[['Dog',4],['Cat',3],['Bird',2.5],['Fish',2.5]]],
        [104,'PETS OWNED',[['Dog',4],['Cat',3.5],['Bird',2],['Fish',3.5]]],
        [60,'FAVOURITE FRUITS',[['Mango',4],['Apple',2.5],['Plum',2],['Grape',1.5]]],
        [84,'FAVOURITE SPORTS',[['Cricket',4.5],['Football',3],['Track',2.5],['Swim',2]]],
        [120,'PETS OWNED',[['Dog',5],['Cat',3.5],['Bird',3],['Fish',3.5]]],
        [56,'FAVOURITE FRUITS',[['Mango',4],['Apple',3.5],['Plum',3],['Grape',3.5]]],
        [96,'FAVOURITE SPORTS',[['Cricket',5],['Football',4],['Track',3.5],['Swim',3.5]]],
        [75,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',3.5],['Fish',2.5]]],
        [108,'FAVOURITE FRUITS',[['Mango',4.5],['Apple',3],['Plum',2.5],['Grape',2]]],
        [80,'PETS OWNED',[['Dog',3.5],['Cat',2.5],['Bird',2],['Fish',2]]],
        [112,'FAVOURITE SPORTS',[['Cricket',5],['Football',3.5],['Track',3],['Swim',2.5]]],
        [64,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',3.5],['Fish',3.5]]],
        [126,'FAVOURITE FRUITS',[['Mango',5],['Apple',3.5],['Plum',3],['Grape',2.5]]],
        [88,'PETS OWNED',[['Dog',4],['Cat',2.5],['Bird',2],['Fish',2.5]]],
        [105,'FAVOURITE SPORTS',[['Cricket',5],['Football',4],['Track',2.5],['Swim',3.5]]],
        [100,'TREES PLANTED',[['Cedar',2.5],['Teak',1.5],['Mango',1.5],['Palm',4.5]]],
        [130,'PETS OWNED',[['Dog',3.5],['Cat',2],['Bird',6],['Fish',1.5]]],
        [165,'FAVOURITE SNACKS',[['Chips',2],['Nuts',2.5],['Cake',5.5],['Fruit',5]]],
        [108,'FAVOURITE SNACKS',[['Chips',1.5],['Nuts',2],['Cake',3],['Fruit',5.5]]],
        [95,'BOOKS READ',[['Maya',3.5],['Liam',5.5],['Zara',4.5],['Noah',5.5]]],
        [130,'TREES PLANTED',[['Cedar',4.5],['Teak',2],['Mango',2],['Palm',1.5]]],
        [120,'PETS OWNED',[['Dog',5],['Cat',5.5],['Bird',2],['Fish',2.5]]],
        [68,'FAVOURITE DRINKS',[['Juice',5.5],['Water',3.5],['Milk',6],['Cocoa',2]]],
        [150,'CLASS HOBBIES',[['Read',1.5],['Paint',4.5],['Dance',5.5],['Cycle',3.5]]],
        [140,'TREES PLANTED',[['Cedar',2.5],['Teak',3],['Mango',2.5],['Palm',6]]],
        [135,'FAVOURITE DRINKS',[['Juice',5.5],['Water',2],['Milk',5.5],['Cocoa',2]]],
        [132,'TREES PLANTED',[['Cedar',1.5],['Teak',3],['Mango',3.5],['Palm',3]]],
        [72,'FAVOURITE SNACKS',[['Chips',2],['Nuts',3.5],['Cake',1.5],['Fruit',5]]],
        [80,'BOOKS READ',[['Maya',3.5],['Liam',6],['Zara',2.5],['Noah',4]]],
        [126,'FAVOURITE SPORTS',[['Cricket',3.5],['Football',5.5],['Track',4.5],['Swim',4.5]]],
        [100,'BOOKS READ',[['Maya',2.5],['Liam',2.5],['Zara',1.5],['Noah',3.5]]],
        [60,'BOOKS READ',[['Maya',1.5],['Liam',4],['Zara',1.5],['Noah',3]]],
        [130,'FAVOURITE SNACKS',[['Chips',2.5],['Nuts',3],['Cake',2],['Fruit',5.5]]],
        [105,'FAVOURITE SNACKS',[['Chips',3.5],['Nuts',2],['Cake',3.5],['Fruit',6]]],
        [153,'FAVOURITE DRINKS',[['Juice',3.5],['Water',6],['Milk',3.5],['Cocoa',4]]],
        [84,'FAVOURITE SPORTS',[['Cricket',6],['Football',1.5],['Track',2],['Swim',2.5]]],
        [65,'FAVOURITE SNACKS',[['Chips',2.5],['Nuts',3.5],['Cake',4.5],['Fruit',2.5]]],
        [108,'PETS OWNED',[['Dog',5.5],['Cat',4.5],['Bird',4.5],['Fish',3.5]]],
        [80,'CLASS HOBBIES',[['Read',2.5],['Paint',2.5],['Dance',5],['Cycle',6]]],
        [96,'FAVOURITE DRINKS',[['Juice',2.5],['Water',3],['Milk',6],['Cocoa',4.5]]],
        [126,'FAVOURITE SPORTS',[['Cricket',4.5],['Football',5],['Track',2.5],['Swim',6]]],
        [169,'FAVOURITE SPORTS',[['Cricket',2.5],['Football',2.5],['Track',5],['Swim',3]]],
        [78,'CLASS HOBBIES',[['Read',3.5],['Paint',3.5],['Dance',2],['Cycle',4]]],
        [112,'FAVOURITE DRINKS',[['Juice',5.5],['Water',4],['Milk',2],['Cocoa',2.5]]],
        [130,'FAVOURITE FRUITS',[['Mango',2.5],['Apple',1.5],['Plum',4.5],['Grape',1.5]]],
        [60,'PETS OWNED',[['Dog',5],['Cat',1.5],['Bird',2.5],['Fish',6]]],
        [96,'FAVOURITE SPORTS',[['Cricket',6],['Football',3.5],['Track',4.5],['Swim',2]]],
        [60,'BOOKS READ',[['Maya',1.5],['Liam',3.5],['Zara',1.5],['Noah',5.5]]],
        [104,'FAVOURITE SPORTS',[['Cricket',6],['Football',2],['Track',3.5],['Swim',1.5]]],
        [68,'PETS OWNED',[['Dog',5],['Cat',2.5],['Bird',3.5],['Fish',6]]],
        [162,'FAVOURITE SPORTS',[['Cricket',6],['Football',3.5],['Track',5.5],['Swim',3]]],
        [144,'CLASS HOBBIES',[['Read',5],['Paint',2.5],['Dance',3],['Cycle',5.5]]],
        [176,'FAVOURITE SNACKS',[['Chips',4],['Nuts',2],['Cake',4.5],['Fruit',5.5]]],
        [84,'FAVOURITE DRINKS',[['Juice',5],['Water',1.5],['Milk',3.5],['Cocoa',2]]],
        [132,'BOOKS READ',[['Maya',2],['Liam',3],['Zara',5.5],['Noah',1.5]]],
        [156,'FAVOURITE FRUITS',[['Mango',5],['Apple',4.5],['Plum',1.5],['Grape',2]]],
        [110,'FAVOURITE SPORTS',[['Cricket',2.5],['Football',4],['Track',1.5],['Swim',3]]],
        [150,'FAVOURITE SPORTS',[['Cricket',4.5],['Football',2.5],['Track',3],['Swim',5]]],
        [102,'PETS OWNED',[['Dog',2],['Cat',6],['Bird',5.5],['Fish',3.5]]],
        [153,'FAVOURITE SNACKS',[['Chips',4.5],['Nuts',1.5],['Cake',5],['Fruit',6]]],
      ],
      render([tot, title, cats], S) {
        const syms = cats.reduce((a, c) => a + c[1], 0), ans = tot / syms;
        return {
          promptHtml: `<p class="q-text">The pictograph below represents <b>${tot} children</b>. How many children does 1 full symbol represent?</p>`,
          diagramHtml: S.pictograph(title, cats),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} children</b> — ${tot} &divide; ${syms} total symbols = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [180, 185],
      variants: [
        ['favourite colours','Colour',[['Red',8],['Blue',8],['Yellow',12],['Green',3]]],
        ['favourite colours','Colour',[['Red',13],['Blue',7],['Yellow',9],['Green',6]]],
        ['favourite colours','Colour',[['Red',5],['Blue',14],['Yellow',8],['Green',11]]],
        ['favourite colours','Colour',[['Red',6],['Blue',9],['Yellow',7],['Green',13]]],
        ['favourite fruits','Fruit',[['Mango',14],['Apple',9],['Orange',11],['Pear',4]]],
        ['favourite fruits','Fruit',[['Mango',7],['Apple',12],['Orange',8],['Pear',6]]],
        ['favourite fruits','Fruit',[['Mango',9],['Apple',6],['Orange',15],['Pear',8]]],
        ['favourite sports','Sport',[['Cricket',13],['Football',11],['Tennis',4],['Track',7]]],
        ['favourite sports','Sport',[['Cricket',8],['Football',14],['Tennis',6],['Track',9]]],
        ['favourite sports','Sport',[['Cricket',7],['Football',9],['Tennis',5],['Track',12]]],
        ['favourite snacks','Snack',[['Chips',11],['Nuts',6],['Fruit',14],['Cake',9]]],
        ['favourite snacks','Snack',[['Chips',15],['Nuts',8],['Fruit',10],['Cake',7]]],
        ['favourite colours','Colour',[['Purple',12],['Orange',7],['Pink',9],['Black',4]]],
        ['favourite colours','Colour',[['Purple',6],['Orange',13],['Pink',8],['Black',9]]],
        ['favourite drinks','Drink',[['Juice',9],['Water',14],['Milk',7],['Tea',5]]],
        ['favourite drinks','Drink',[['Juice',13],['Water',10],['Milk',8],['Tea',4]]],
        ['favourite sports','Sport',[['Cricket',18],['Football',14],['Tennis',8],['Track',8]]],
        ['favourite fruits','Fruit',[['Guava',15],['Plum',5],['Banana',13],['Melon',18]]],
        ['favourite drinks','Drink',[['Juice',5],['Water',12],['Milk',10],['Tea',13]]],
        ['favourite drinks','Drink',[['Juice',12],['Water',11],['Milk',14],['Tea',17]]],
        ['favourite sports','Sport',[['Netball',11],['Swim',3],['Cycling',12],['Chess',4]]],
        ['favourite fruits','Fruit',[['Guava',17],['Plum',11],['Banana',4],['Melon',6]]],
        ['favourite subjects','Subject',[['Maths',7],['Science',13],['Art',3],['Music',11]]],
        ['favourite sports','Sport',[['Cricket',6],['Football',16],['Tennis',13],['Track',9]]],
        ['favourite sports','Sport',[['Cricket',12],['Football',5],['Tennis',9],['Track',14]]],
        ['favourite pets','Pet',[['Dog',5],['Cat',11],['Fish',8],['Bird',13]]],
        ['favourite sports','Sport',[['Cricket',8],['Football',5],['Tennis',7],['Track',9]]],
        ['favourite fruits','Fruit',[['Guava',12],['Plum',8],['Banana',9],['Melon',11]]],
        ['favourite fruits','Fruit',[['Guava',16],['Plum',18],['Banana',13],['Melon',7]]],
        ['favourite colours','Colour',[['Red',9],['Blue',18],['Yellow',3],['Green',4]]],
        ['favourite fruits','Fruit',[['Guava',13],['Plum',18],['Banana',13],['Melon',17]]],
        ['favourite fruits','Fruit',[['Guava',9],['Plum',14],['Banana',11],['Melon',7]]],
        ['favourite colours','Colour',[['Purple',12],['Orange',9],['Pink',15],['Black',18]]],
        ['favourite colours','Colour',[['Purple',7],['Orange',17],['Pink',3],['Black',13]]],
        ['favourite colours','Colour',[['Purple',3],['Orange',7],['Pink',15],['Black',5]]],
        ['favourite snacks','Snack',[['Chips',12],['Nuts',10],['Fruit',17],['Cake',13]]],
        ['favourite fruits','Fruit',[['Guava',8],['Plum',4],['Banana',17],['Melon',8]]],
        ['favourite fruits','Fruit',[['Mango',5],['Apple',6],['Orange',13],['Pear',18]]],
        ['favourite pets','Pet',[['Dog',10],['Cat',10],['Fish',18],['Bird',9]]],
        ['favourite subjects','Subject',[['Maths',5],['Science',3],['Art',7],['Music',14]]],
        ['favourite colours','Colour',[['Red',10],['Blue',8],['Yellow',13],['Green',14]]],
        ['favourite fruits','Fruit',[['Mango',6],['Apple',11],['Orange',16],['Pear',13]]],
        ['favourite sports','Sport',[['Cricket',4],['Football',6],['Tennis',17],['Track',12]]],
        ['favourite drinks','Drink',[['Juice',12],['Water',7],['Milk',16],['Tea',6]]],
        ['favourite sports','Sport',[['Cricket',5],['Football',15],['Tennis',8],['Track',7]]],
        ['favourite subjects','Subject',[['Maths',14],['Science',6],['Art',10],['Music',7]]],
        ['favourite fruits','Fruit',[['Mango',9],['Apple',15],['Orange',3],['Pear',5]]],
        ['favourite colours','Colour',[['Red',9],['Blue',18],['Yellow',10],['Green',3]]],
        ['favourite colours','Colour',[['Purple',15],['Orange',16],['Pink',4],['Black',11]]],
        ['favourite fruits','Fruit',[['Mango',12],['Apple',8],['Orange',11],['Pear',9]]],
        ['favourite fruits','Fruit',[['Guava',6],['Plum',17],['Banana',4],['Melon',13]]],
        ['favourite colours','Colour',[['Red',14],['Blue',14],['Yellow',9],['Green',16]]],
        ['favourite subjects','Subject',[['Maths',8],['Science',7],['Art',9],['Music',4]]],
        ['favourite fruits','Fruit',[['Guava',13],['Plum',17],['Banana',13],['Melon',6]]],
        ['favourite sports','Sport',[['Netball',14],['Swim',8],['Cycling',13],['Chess',5]]],
        ['favourite pets','Pet',[['Dog',5],['Cat',16],['Fish',9],['Bird',13]]],
        ['favourite colours','Colour',[['Purple',5],['Orange',7],['Pink',10],['Black',12]]],
        ['favourite fruits','Fruit',[['Mango',3],['Apple',10],['Orange',9],['Pear',16]]],
        ['ways to school','Transport',[['Bus',18],['Car',5],['Walk',3],['Maxi',17]]],
        ['favourite snacks','Snack',[['Chips',6],['Nuts',6],['Fruit',4],['Cake',8]]],
        ['favourite fruits','Fruit',[['Mango',10],['Apple',6],['Orange',14],['Pear',4]]],
      ],
      render([topic, hdr, rows], S) {
        const top = [...rows].sort((a, b) => b[1] - a[1])[0];
        return {
          promptHtml: `<p class="q-text">The tally chart below shows the ${topic} of some students. What ${hdr.toLowerCase()} represents the mode?</p>
            <table class="exam-table" style="width:240px;"><tr><th>${hdr}</th><th>No. of Students</th></tr>
              ${rows.map(([l, c]) => `<tr><td style="text-align:left;font-weight:700;">${l}</td><td style="text-align:left;">${S.tally(c)}</td></tr>`).join('')}
            </table>`,
          diagramHtml: '',
          answer: top[0],
          solutionHtml: `<b>Answer: ${top[0]}</b> — Highest count is ${top[1]} (${top[0]}).`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [188],
      variants: [
        ['ice-cream cones',[25,18,35]], ['ice-cream cones',[24,19,29]], ['ice-cream cones',[32,26,38]],
        ['snow cones',[17,22,27]], ['doubles',[40,31,49]], ['cupcakes',[28,21,35]],
        ['ice-cream cones',[19,24,29]], ['pies',[36,27,42]], ['juice boxes',[22,16,34]],
        ['ice-cream cones',[33,28,44]], ['muffins',[15,23,28]], ['sandwiches',[30,24,39]],
        ['ice-cream cones',[42,35,46]], ['donuts',[21,17,31]], ['rotis',[27,34,41]],
        ['ice-cream cones',[29,22,36]],
        ['snow cones',[46,17,54]], ['ice-cream cones',[20,26,35]], ['donuts',[18,51,36]],
        ['rotis',[58,51,32]], ['sandwiches',[43,19,40]], ['donuts',[28,14,36]], ['empanadas',[52,29,45]],
        ['snow cones',[27,48,15]], ['sandwiches',[23,58,51]], ['cookies',[15,39,54]],
        ['doubles',[48,28,53]], ['rotis',[57,26,55]], ['smoothies',[46,58,16]], ['pies',[35,46,15]],
        ['cookies',[18,14,43]], ['pies',[37,46,34]], ['empanadas',[33,29,34]], ['smoothies',[47,22,30]],
        ['muffins',[40,58,37]], ['snow cones',[38,30,55]], ['snow cones',[21,55,44]],
        ['snow cones',[20,16,18]], ['empanadas',[27,29,58]], ['donuts',[15,23,40]], ['doubles',[18,51,27]],
        ['donuts',[44,24,31]], ['sandwiches',[23,16,39]], ['patties',[26,41,32]],
        ['ice-cream cones',[33,30,36]], ['donuts',[51,54,33]], ['muffins',[49,44,48]],
        ['empanadas',[17,21,22]], ['sandwiches',[39,23,28]], ['smoothies',[58,17,48]],
        ['donuts',[17,49,30]], ['juice boxes',[24,51,42]], ['patties',[43,45,44]], ['donuts',[39,37,23]],
        ['rotis',[40,16,31]], ['empanadas',[43,56,36]], ['juice boxes',[19,18,50]], ['rotis',[53,26,47]],
        ['cookies',[50,46,27]], ['juice boxes',[54,38,19]], ['rotis',[30,39,33]],
      ],
      render([item, vals]) {
        const sum = vals.reduce((a, b) => a + b, 0), ans = sum / 3;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of ${item} sold for <b>three</b> days. Calculate the mean number sold.</p>
            <table class="exam-table" style="width:280px;"><tr><th>Day</th><th>No. Sold</th></tr>
              <tr><td>Monday</td><td>${vals[0]}</td></tr><tr><td>Tuesday</td><td>${vals[1]}</td></tr><tr><td>Wednesday</td><td>${vals[2]}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — (${vals.join(' + ')}) &divide; 3 = ${sum} &divide; 3 = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [83],
      variants: [
        [18,2.5], [14,2.5], [16,3.5], [22,1.5], [12,2.5], [24,1.5], [15,2.4], [20,2.75],
        [16,2.25], [18,1.5], [14,3.5], [25,1.6], [12,3.25], [22,2.5], [16,1.75], [24,2.5],
        [32,2.75], [27,1.5], [29,2.5], [11,2.5], [23,2.5], [18,1.75], [14,1.5], [10,3.2], [20,1.4],
        [34,3.75], [16,2.75], [28,1.5], [34,1.25], [25,2.5], [28,2.75], [15,3.2], [18,3.5], [31,1.5],
        [30,1.4], [22,3.25], [22,3.75], [15,1.4], [32,3.75], [20,2.4], [25,1.4], [28,3.5], [30,1.6],
        [32,3.25], [14,3.75], [35,3.2], [28,3.75], [24,1.25], [13,3.5], [12,1.75], [32,1.25], [32,2.25],
        [28,1.25], [26,2.75], [33,2.5], [30,2.75], [30,1.75], [30,2.4], [10,3.5], [15,1.5], [10,1.6],
      ],
      render([cnt, len]) {
        const ans = Number((cnt * len).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${cnt} identical tables fit exactly along the length of a hall. Each table measures ${len} m in length. What is the <b>total</b> length of the hall?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — ${cnt} &times; ${len} m = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [375,225], [400,240], [300,195], [250,175], [500,325], [240,156], [360,270], [450,270],
        [200,130], [320,240], [600,450], [280,168], [350,210], [480,360], [420,294], [500,375],
        [400,164], [750,420], [150,108], [150,120], [200,104], [550,198], [360,108], [500,330], [450,198],
        [600,186], [440,176], [400,252], [600,456], [500,165], [300,237], [200,110], [400,304], [200,150],
        [250,190], [320,128], [600,336], [400,188], [550,440], [600,252], [400,156], [240,120], [800,392],
        [200,64], [320,160], [350,224], [180,81], [400,260], [450,180], [500,370], [400,292], [550,308],
        [350,161], [750,600], [750,270], [150,63], [600,192], [300,189], [450,189], [440,374], [500,265],
      ],
      render([tot, read]) {
        const left = tot - read, ans = Math.round((left / tot) * 100);
        return {
          promptHtml: `<p class="q-text">John has to do a book report on a book that contains ${tot} pages. He has finished reading ${read} pages of the book. What percent of the book does he still have to read?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Left = ${tot} &minus; ${read} = ${left}. (${left}/${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'tins',
      syllabusObj: [22, 29],
      variants: [
        [21,24,16], [19,22,14], [16,20,13], [21,25,18], [17,21,12], [20,24,15],
        [15,18,11], [22,26,19], [18,22,15], [16,19,12], [21,23,14], [19,24,17],
        [14,18,13], [20,25,16], [17,20,14], [23,26,18],
        [30,18,12], [26,24,15], [21,16,5], [19,20,15], [20,19,12], [23,19,14], [25,27,21], [23,24,17],
        [13,17,10], [20,19,6], [24,30,15], [20,17,14], [18,14,5], [29,31,6], [25,20,8], [29,21,17],
        [23,31,8], [19,24,10], [25,20,15], [28,15,12], [14,23,10], [24,21,14], [29,27,25], [22,19,7],
        [26,30,5], [28,33,19], [23,17,15], [28,31,5], [12,16,6], [26,20,15], [25,21,5], [20,22,13],
        [29,29,20], [29,33,8], [26,29,23], [22,31,20], [29,24,9], [27,15,13], [26,29,19], [24,28,8],
        [19,25,8], [26,20,13], [30,23,10], [18,27,11], [24,28,15],
      ],
      render([box, per, rem]) {
        const tot = (box - 1) * per + rem;
        return {
          promptHtml: `<p class="q-text">Darren filled boxes with tins of orange juice and numbered the boxes in the order in which they were filled. He packed the ${tot}th tin in Box ${box} then stopped for lunch. Box ${box} was not completely filled. How many tins were in Box ${box}?</p>`,
          diagramHtml: '',
          answer: rem,
          solutionHtml: `<b>Answer: ${rem} tins</b> — ${box - 1} full boxes hold &lt; ${tot} and ${box} hold &gt; ${tot} &rArr; ${per} tins/box. ${tot} &minus; (${box - 1}&times;${per}) = <b>${rem} tins</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: 'marbles',
      syllabusObj: [59, 69],
      variants: [
        [36,3,7], [24,2,5], [40,4,9], [30,3,8], [28,2,7], [45,5,8], [32,4,7], [27,3,5],
        [42,3,7], [35,5,9], [20,2,9], [48,4,7], [33,3,8], [25,5,7], [36,4,9], [42,6,11],
        [20,4,7], [56,7,8], [39,3,5], [50,5,6], [45,3,5], [30,3,10], [56,4,5], [70,7,9], [57,3,10],
        [21,3,5], [75,5,7], [40,8,9], [72,4,5], [44,4,9], [40,4,7], [28,4,7], [45,5,7], [33,3,7], [40,5,6],
        [28,2,5], [50,10,11], [88,8,11], [24,4,5], [18,3,8], [77,7,10], [72,4,11], [42,6,7], [36,4,5],
        [70,7,11], [60,6,11], [84,7,11], [48,3,10], [30,3,7], [96,6,11], [45,9,11], [60,5,8], [85,5,6],
        [90,5,6], [36,2,7], [55,5,6], [45,9,10], [24,4,7], [36,4,7], [63,7,8], [33,3,10],
      ],
      render([sita, n, d], S) {
        const diana = (sita / n) * d, ans = sita + diana;
        return {
          promptHtml: `<p class="q-text">Sita has ${sita} marbles. She has ${S.frac(n, d)} the number of marbles that Diana has. How many marbles do they have <b>altogether</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marbles</b> — 1/${d} = ${sita / n} &rArr; Diana = ${diana}; Altogether = ${sita} + ${diana} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'mixed_number', unit: 'm',
      syllabusObj: [57, 68],
      variants: [
        ['Chloe','Maria',34,1,15,3,4], ['Asha','Tia',28,3,16,1,4], ['Liam','Noah',42,2,17,3,5],
        ['Zoe','Maya',31,5,18,3,8], ['Kira','Nia',25,1,14,2,3], ['Sam','Leo',39,3,20,5,8],
        ['Chloe','Maria',46,1,13,3,4], ['Asha','Tia',33,4,16,1,5], ['Liam','Noah',29,3,15,1,4],
        ['Zoe','Maya',37,7,12,1,8], ['Kira','Nia',44,2,15,1,3], ['Sam','Leo',36,2,13,3,5],
        ['Chloe','Maria',27,3,22,5,8], ['Asha','Tia',41,1,18,3,4], ['Liam','Noah',35,3,14,2,5],
        ['Zoe','Maya',48,5,11,3,8],
        ['Asha','Tia',38,5,24,1,6], ['Liam','Noah',43,1,14,7,8], ['Asha','Tia',23,1,29,3,4],
        ['Zoe','Maya',52,3,19,1,4], ['Sita','Tara',40,1,12,2,3], ['Kira','Nia',26,2,16,1,3],
        ['Liam','Noah',54,1,18,9,10], ['Priya','Rene',26,3,16,2,5], ['Zara','Elena',24,4,14,1,5],
        ['Zoe','Maya',45,2,26,1,3], ['Sam','Leo',44,3,11,1,4], ['Owen','Luke',24,1,14,5,6],
        ['Cole','Evan',25,1,28,2,3], ['Chloe','Maria',48,1,20,2,3], ['Chloe','Maria',35,2,27,1,3],
        ['Chloe','Maria',32,4,11,1,5], ['Asha','Tia',48,1,14,3,4], ['Chloe','Maria',26,1,19,9,10],
        ['Chloe','Maria',46,1,26,2,3], ['Cole','Evan',49,1,25,9,10], ['Asha','Tia',45,3,22,5,8],
        ['Asha','Tia',54,5,26,1,6], ['Cole','Evan',35,3,29,2,5], ['Liam','Noah',24,3,21,2,5],
        ['Owen','Luke',31,2,24,1,3], ['Zoe','Maya',31,3,27,7,10], ['Zoe','Maya',46,5,27,1,6],
        ['Kira','Nia',44,1,14,4,5], ['Chloe','Maria',48,7,16,3,10], ['Zara','Elena',50,3,19,7,10],
        ['Zara','Elena',36,1,21,2,3], ['Priya','Rene',32,2,17,1,3], ['Kira','Nia',24,4,27,1,5],
        ['Zoe','Maya',39,2,27,1,3], ['Sita','Tara',42,1,11,3,4], ['Chloe','Maria',24,1,16,9,10],
        ['Devon','Kyle',29,3,24,7,10], ['Priya','Rene',39,1,24,3,4], ['Devon','Kyle',25,1,24,2,3],
        ['Sam','Leo',39,4,27,1,5], ['Cole','Evan',55,4,12,1,5], ['Owen','Luke',27,7,14,3,10],
        ['Priya','Rene',24,1,23,4,5], ['Owen','Luke',42,1,25,5,6], ['Cole','Evan',25,1,17,9,10],
      ],
      render([r1, r2, w1, n1, w2, n2, d], S) {
        const ans = w1 + w2 + (n1 + n2) / d;
        return {
          promptHtml: `<p class="q-text">${r2} is at the finish line of a race. ${r1} has run ${S.mixed(w1, n1, d)} m from the start and is ${S.mixed(w2, n2, d)} m behind ${r2}. What is the total distance from the start to the finish line?</p>`,
          diagramHtml: S.numberLine(0, Math.ceil(ans / 10) * 10, 10, [[0, 'START'], [w1 + n1 / d, r1], [ans, `${r2} (FINISH)`]]),
          answer: { str: String(ans), dec: ans },
          solutionHtml: `<b>Answer: ${ans} m</b> — ${w1} ${n1}/${d} + ${w2} ${n2}/${d} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'fc', label: 'Folder Total Cost', prefix: '$' }, { key: 'nc', label: 'Notebook Total Cost', prefix: '$' }, { key: 'nq', label: 'Notebook Quantity' }],
      syllabusObj: [25, 88],
      variants: [
        [8,30,5, 3,2,3], [6,25,4, 4,2,3], [9,20,5, 3,3,2], [12,30,6, 2,2,4],
        [7,24,5, 4,2,3], [8,25,4, 5,2,4], [10,28,6, 3,2,3], [6,30,5, 5,2,2],
        [9,25,4, 4,3,3], [11,20,5, 3,3,4], [8,35,6, 4,2,3], [7,30,4, 3,2,5],
        [12,25,5, 3,2,4], [9,30,6, 4,2,2], [8,24,5, 5,3,2], [10,32,4, 4,2,3],
        [6,29,5,2,4,4], [9,39,7,2,5,6], [13,32,3,3,5,6], [11,27,4,7,2,4], [15,33,3,5,3,3], [12,39,3,4,5,3],
        [14,33,8,3,5,3], [11,31,6,5,2,2], [6,29,7,6,2,2], [9,38,6,2,2,5], [10,32,5,3,2,5], [8,26,3,4,3,2],
        [8,25,9,7,5,4], [5,40,4,6,5,5], [5,20,4,4,5,2], [9,24,6,2,3,6], [14,26,4,5,2,6], [7,25,8,5,3,3],
        [11,21,7,3,3,3], [9,21,3,2,3,4], [6,19,5,4,4,5], [15,28,3,7,5,2], [8,26,6,5,2,5], [10,26,5,5,4,2],
        [8,40,5,2,2,6], [8,36,9,3,2,5], [11,24,7,4,2,2], [15,33,4,5,3,6], [14,36,6,4,4,5], [5,39,7,3,2,6],
        [12,26,3,7,5,6], [9,36,3,4,4,2], [14,36,9,4,2,6], [6,38,3,7,3,2], [12,27,8,5,4,5], [10,40,6,6,3,3],
        [10,19,3,2,3,3], [8,24,6,5,3,2], [5,33,9,6,3,4], [10,23,5,2,2,6], [5,23,3,4,4,5], [14,25,4,7,5,3],
        [7,21,4,2,2,6], [15,27,3,6,2,5], [5,24,8,2,5,3],
      ],
      render([nbP, fP, pP, nbQ, fQ, pQ]) {
        const fc = fP * fQ, pc = pP * pQ, nc = nbP * nbQ, tot = fc + pc + nc;
        return {
          promptHtml: `<p class="q-text">Prices: <b>Notebook $${nbP.toFixed(2)}</b>, <b>Folder $${fP.toFixed(2)}</b>, <b>Pen $${pP.toFixed(2)}</b>. Complete Erin&rsquo;s bill:</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Item</th><th>Quantity</th><th>Total Cost</th></tr>
              <tr><td>Notebook</td><td>____</td><td>____</td></tr>
              <tr><td>Folder</td><td>${fQ}</td><td>____</td></tr>
              <tr><td>Pen</td><td>${pQ}</td><td>$${pc.toFixed(2)}</td></tr>
              <tr><td colspan="2"><b>TOTAL</b></td><td><b>$${tot.toFixed(2)}</b></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { fc, nc, nq: nbQ },
          solutionHtml: `<b>Answer: Folder $${fc.toFixed(2)}, Notebook $${nc.toFixed(2)}, Qty ${nbQ}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [74, 82],
      variants: [
        ['0.8','0.2','Kate','Priya','0.1','1.0'], ['0.7','0.3','Sam','Maya','0.1','1.0'],
        ['0.6','0.4','Liam','Zara','0.1','1.0'], ['0.9','0.1','Devon','Nia','0.1','1.0'],
        ['1.8','0.2','Kyle','Asha','1.1','2.0'], ['2.7','0.3','Ryan','Tia','2.1','3.0'],
        ['0.75','0.25','Josh','Elena','0.10','1.00'], ['0.65','0.35','Mark','Sita','0.10','1.00'],
        ['0.5','0.5','Noah','Chloe','0.1','1.0'], ['3.6','0.4','Adam','Priya','3.1','4.0'],
        ['0.85','0.15','Cole','Rene','0.10','1.00'], ['1.4','0.6','Luke','Maya','1.1','2.0'],
        ['0.9','0.3','Evan','Zoe','0.12','1.2'], ['0.8','0.5','Owen','Tia','0.13','1.3'],
        ['0.7','0.6','Jake','Asha','0.13','1.3'], ['0.9','0.4','Sean','Kira','0.13','1.3'],
        ['2.75','0.25','Ryan','Mila','2.10','3.00'], ['1.5','0.9','Sam','Mila','1.14','2.4'],
        ['2.9','0.2','Liam','Celine','2.11','3.1'], ['2.9','0.8','Jake','Sita','2.17','3.7'],
        ['4.5','0.7','Noah','Rhea','4.12','5.2'], ['3.6','0.7','Evan','Maya','3.13','4.3'],
        ['1.8','0.7','Owen','Rene','1.15','2.5'], ['1.65','0.35','Cole','Chloe','1.10','2.00'],
        ['4.90','0.10','Evan','Sita','4.10','5.00'], ['2.9','0.4','Kate','Amara','2.13','3.3'],
        ['1.60','0.40','Adam','Mila','1.10','2.00'], ['0.60','0.40','Sam','Chloe','0.10','1.00'],
        ['1.6','0.8','Devon','Kira','1.14','2.4'], ['4.9','0.2','Noah','Rhea','4.11','5.1'],
        ['3.65','0.35','Tariq','Zoe','3.10','4.00'], ['5.5','0.5','Cole','Mila','5.1','6.0'],
        ['6.7','0.6','Luke','Sita','6.13','7.3'], ['0.6','0.6','Sam','Elena','0.12','1.2'],
        ['6.5','0.6','Devon','Celine','6.11','7.1'], ['6.7','0.7','Jake','Asha','6.14','7.4'],
        ['5.9','0.7','Luke','Asha','5.16','6.6'], ['0.6','0.7','Liam','Chloe','0.13','1.3'],
        ['5.7','0.7','Luke','Amara','5.14','6.4'], ['0.7','0.9','Jaden','Chloe','0.16','1.6'],
        ['2.60','0.40','Jake','Priya','2.10','3.00'], ['2.70','0.30','Josh','Celine','2.10','3.00'],
        ['2.8','0.6','Evan','Elena','2.14','3.4'], ['0.95','0.05','Darius','Celine','0.10','1.00'],
        ['1.6','0.5','Kate','Zoe','1.11','2.1'], ['1.80','0.20','Noah','Rene','1.10','2.00'],
        ['5.8','0.4','Adam','Tia','5.12','6.2'], ['5.8','0.9','Cole','Chloe','5.17','6.7'],
        ['2.9','0.6','Owen','Asha','2.15','3.5'], ['1.8','0.6','Mark','Sasha','1.14','2.4'],
        ['3.7','0.9','Jaden','Celine','3.16','4.6'], ['4.5','0.5','Jaden','Chloe','4.1','5.0'],
        ['3.75','0.25','Mikkel','Kira','3.10','4.00'], ['1.7','0.6','Adam','Asha','1.13','2.3'],
        ['4.80','0.20','Luke','Celine','4.10','5.00'], ['4.6','0.5','Jaden','Tia','4.11','5.1'],
        ['2.8','0.7','Darius','Kira','2.15','3.5'], ['0.80','0.20','Mikkel','Rene','0.10','1.00'],
        ['4.7','0.8','Evan','Leah','4.15','5.5'], ['4.70','0.30','Noah','Zoe','4.10','5.00'],
        ['5.9','0.4','Jake','Celine','5.13','6.3'],
      ],
      render([a, b, wn, rn, wa, ra]) {
        return {
          promptHtml: `<p class="q-text">Mr Lee gave the question <b>${a} + ${b} = ?</b><br>${wn} wrote <b>${wa}</b>; ${rn} wrote <b>${ra}</b>. Whose answer is correct? Explain your answer.</p>`,
          diagramHtml: '',
          answer: rn,
          solutionHtml: `<b>Model Answer (3 marks):</b> <b>${rn}</b> is correct (${a} + ${b} = <b>${ra}</b> by regrouping tenths/hundredths into ones; ${wa} is smaller than ${a}).`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [45, 48],
      variants: [
        [1,4,8], [1,3,6], [1,2,5], [2,5,10], [3,4,8], [1,5,10], [2,3,6], [1,3,9],
        [3,5,10], [1,4,12], [2,7,9], [1,6,8], [3,7,11], [4,5,9], [1,2,8], [2,5,8],
        [1,2,15], [1,6,11], [1,3,8], [2,4,5], [6,8,13], [2,6,15], [1,2,6], [1,2,14], [8,10,15], [2,3,7],
        [3,9,11], [3,5,6], [4,5,8], [1,2,9], [1,5,7], [1,2,13], [3,6,7], [3,5,15], [1,3,12], [2,7,10],
        [7,8,13], [1,5,14], [6,7,9], [2,3,8], [3,5,11], [2,3,14], [1,2,4], [1,3,4], [1,4,6], [1,10,13],
        [4,6,15], [2,7,14], [8,9,13], [7,8,10], [4,5,7], [1,3,7], [1,2,3], [1,6,12], [5,7,9], [4,5,10],
        [2,3,5], [2,5,11], [3,8,11], [3,4,12], [3,6,14],
      ],
      render([n, d1, d2], S) {
        return {
          promptHtml: `<p class="q-text">Can two fractions with the same numerators and different denominators be equal? Explain your answer using ${S.frac(n, d1)} and ${S.frac(n, d2)} as examples.</p>`,
          diagramHtml: '',
          answer: 'No',
          solutionHtml: `<b>Model Answer (3 marks):</b> <b>No</b>. Dividing the same whole into more equal parts (larger denominator) makes each part smaller, so ${n}/${d1} &gt; ${n}/${d2}.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [95],
      variants: [
        [55,40], [60,50], [50,60], [45,40], [40,30], [65,20], [50,80], [60,25],
        [40,50], [70,40], [35,60], [55,20], [45,60], [60,75], [50,40], [30,70],
        [80,70], [60,85], [80,40], [80,80], [40,20], [20,45], [25,40], [60,70], [60,55], [75,20], [30,50],
        [30,80], [20,30], [70,20], [20,60], [60,30], [80,85], [60,60], [40,70], [60,35], [25,60], [75,40],
        [50,90], [70,80], [20,15], [70,30], [20,50], [40,15], [80,50], [40,80], [40,40], [30,60], [20,80],
        [60,45], [80,20], [20,65], [40,10], [40,85], [70,70], [20,85], [60,10], [80,15], [80,75], [40,45],
        [65,80],
      ],
      render([boys, gIn]) {
        const g = 100 - boys, ans = boys + (g * gIn) / 100;
        return {
          promptHtml: `<p class="q-text">At a school, ${boys}% of the students are boys. All of the boys and ${gIn}% of the girls participated in the school&rsquo;s concert. What percentage of the students participated in the concert?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Girls = ${g}%; ${gIn}% of ${g}% = ${(g * gIn) / 100}%; Total = ${boys}% + ${(g * gIn) / 100}% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 3, answerType: 'number', unit: 'avocados',
      syllabusObj: [35, 39, 41],
      variants: [
        [60,6,1], [50,5,1], [40,4,1], [70,6,1], [45,5,1], [55,7,1], [35,4,1], [65,5,1],
        [30,6,2], [42,5,2], [52,4,2], [28,6,1], [75,5,1], [48,7,1], [36,8,1], [62,4,2],
        [22,6,1], [90,11,3], [38,6,1], [71,8,2], [18,3,3], [92,8,3], [49,11,1], [74,7,3], [50,11,3],
        [78,9,4], [62,7,3], [71,4,2], [81,3,2], [55,11,3], [67,11,4], [66,8,4], [85,4,1], [43,4,2],
        [53,7,2], [26,4,2], [25,9,2], [38,6,2], [39,9,3], [37,7,1], [38,6,3], [52,6,3], [71,6,3], [42,6,1],
        [50,7,2], [32,5,3], [62,8,4], [65,7,3], [22,9,2], [21,4,1], [89,6,1], [31,11,1], [52,9,4], [37,3,4],
        [55,5,3], [45,9,2], [63,3,4], [41,9,2], [81,5,4], [74,3,1], [29,5,3],
      ],
      render([st, fd, ds]) {
        const t = [st]; for (let i = 0; i < 5; i++) t.push(t[i] + fd + i * ds);
        const ans = t.reduce((a, b) => a + b, 0);
        return {
          promptHtml: `<p class="q-text">A farmer sold avocados over 6 days following a pattern. How many avocados were sold <b>altogether</b> for the 6 days?</p>
            <table class="exam-table" style="width:94%;"><tr><th>Day</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
            <tr><th>Avocados Sold</th><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td><td></td><td></td></tr></table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} avocados</b> — Day 5 = ${t[4]}, Day 6 = ${t[5]}; Sum = ${t.join(' + ')} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 152],
      variants: [
        [[[2,1],[8,1],[4,5],[2,3]], 2], [[[1,1],[7,1],[7,3],[3,5],[1,3]], 2],
        [[[2,1],[8,1],[6,5],[2,5]], 2], [[[1,1],[9,1],[5,5]], 2],
        [[[2,1],[7,1],[7,4],[4,4],[2,2]], 2], [[[2,1],[8,1],[8,3],[4,5],[2,5]], 2],
        [[[2,1],[8,1],[4,5],[2,3]], 3], [[[1,1],[7,1],[5,5],[1,5]], 3],
        [[[2,1],[6,1],[8,3],[6,5],[2,5]], 2], [[[3,1],[9,1],[5,5],[3,3]], 3],
        [[[1,1],[5,1],[9,5],[1,5]], 2], [[[2,1],[8,1],[8,5],[6,5]], 2],
        [[[1,2],[5,0],[9,2],[5,6]], 2], [[[2,1],[7,1],[9,3],[7,5],[2,5]], 2],
        [[[2,1],[8,1],[4,5],[2,3]], 4], [[[1,1],[9,1],[7,5],[3,5]], 2],
        [[[2,1],[8,1],[8,4],[4,4],[2,2]],3], [[[1,1],[7,1],[9,5],[3,5]],3],
        [[[1,1],[7,1],[7,5],[3,5],[1,3]],5], [[[1,2],[4,0],[8,0],[8,5],[1,5]],5],
        [[[1,1],[8,1],[6,5],[3,5]],3], [[[2,0],[7,0],[9,2],[7,5],[2,5]],4], [[[1,1],[8,1],[5,5],[1,5]],5],
        [[[2,1],[9,1],[7,5],[4,5]],3], [[[1,2],[3,0],[7,0],[9,2],[7,5],[1,5]],4],
        [[[1,2],[4,0],[8,0],[8,5],[1,5]],4], [[[1,2],[3,0],[7,0],[9,2],[7,5],[1,5]],2],
        [[[2,1],[8,1],[8,4],[4,4],[2,2]],5], [[[1,1],[5,1],[8,4],[8,5],[1,5]],2],
        [[[2,1],[9,1],[9,4],[5,4],[2,2]],4], [[[1,1],[8,1],[5,5],[1,5]],2],
        [[[1,1],[5,1],[7,3],[5,5],[1,5]],4], [[[2,0],[6,0],[8,2],[8,5],[2,5]],2],
        [[[1,1],[9,1],[9,3],[5,5],[1,3]],5], [[[2,1],[9,1],[7,5],[4,5]],4],
        [[[2,1],[8,1],[8,3],[6,5],[2,5]],4], [[[1,1],[7,1],[7,5],[3,5],[1,3]],3],
        [[[1,1],[7,1],[7,5],[3,5],[1,3]],2], [[[2,1],[6,1],[9,4],[9,5],[2,5]],2],
        [[[2,1],[8,1],[8,4],[2,4]],3], [[[1,1],[7,1],[5,3],[7,5],[1,5]],3], [[[1,1],[7,1],[9,5],[3,5]],5],
        [[[1,1],[8,1],[8,5],[3,5]],5], [[[2,1],[8,1],[6,3],[8,5],[2,5]],4], [[[1,1],[6,1],[9,4],[4,4]],4],
        [[[2,0],[6,0],[8,2],[8,5],[2,5]],3], [[[2,1],[8,1],[8,4],[4,4],[2,2]],4],
        [[[2,1],[8,1],[8,4],[4,4],[2,2]],2], [[[2,1],[8,1],[5,5],[2,5]],5],
        [[[1,1],[9,1],[9,3],[5,5],[1,3]],4], [[[1,1],[7,1],[5,3],[7,5],[1,5]],2],
        [[[2,1],[8,1],[8,4],[2,4]],5], [[[1,1],[7,1],[5,3],[7,5],[1,5]],5], [[[1,1],[9,1],[7,4],[3,4]],4],
        [[[2,1],[8,1],[6,3],[8,5],[2,5]],5], [[[1,1],[7,1],[9,5],[3,5]],4], [[[3,1],[9,1],[6,5],[1,5]],3],
        [[[2,0],[6,0],[8,2],[8,5],[2,5]],4], [[[2,0],[6,0],[8,2],[8,5],[2,5]],5],
        [[[1,1],[7,1],[7,4],[3,4],[1,2]],4], [[[3,1],[9,1],[6,5],[1,5]],2],
      ],
      render([verts, side], S) {
        let s = 0;
        for (let i = 0; i < verts.length; i++) { const [x1, y1] = verts[i], [x2, y2] = verts[(i + 1) % verts.length]; s += x1 * y2 - x2 * y1; }
        const gridSq = Math.abs(s) / 2, ans = gridSq * side * side;
        return {
          promptHtml: '<p class="q-text">What is the area of the shaded figure below?</p>',
          diagramHtml: S.shadedGrid(verts, side),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — ${gridSq} grid squares &times; (${side}&times;${side} = ${side * side} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [134, 136],
      variants: [
        [3,2,35], [4,2,75], [3,1,85], [5,3,45], [4,3,20], [3,2,15], [5,4,30], [4,2,60],
        [3,2,55], [6,4,75], [4,3,15], [5,3,80], [3,1,65], [4,2,45], [5,4,10], [6,5,25],
        [5,2,25], [8,6,30], [8,1,70], [9,6,40], [8,1,50], [3,2,70], [9,8,40], [5,4,60], [9,4,55], [9,4,60],
        [3,1,60], [7,3,25], [6,1,45], [9,8,90], [9,8,35], [5,4,85], [5,1,80], [9,3,75], [6,4,25], [9,4,70],
        [9,6,25], [7,1,80], [4,3,95], [4,3,5], [3,2,25], [8,5,65], [9,3,50], [4,1,65], [5,1,95], [6,2,25],
        [6,5,80], [6,5,40], [8,1,30], [4,2,90], [4,3,35], [8,4,10], [9,3,40], [6,4,30], [4,3,30], [3,2,90],
        [9,5,10], [3,1,55], [8,2,55], [9,2,90], [5,4,15],
      ],
      render([tm, lm, lc]) {
        const ans = tm * 100 - (lm * 100 + lc);
        return {
          promptHtml: `<p class="q-text">A kite is at the top of a tree of height <b>${tm} m</b>. A ladder beside it measures <b>${lm} m ${lc} cm</b>. By how much should the ladder be extended (in cm) to reach the kite?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${tm * 100} cm &minus; ${lm * 100 + lc} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: 'tiles',
      syllabusObj: [152, 154],
      variants: [
        [10,8,2,4,20], [10,6,2,3,20], [12,8,4,3,25], [8,6,2,2,20], [10,8,3,4,25],
        [12,6,3,2,20], [9,8,3,4,50], [10,7,2,3,25], [14,8,4,3,50], [8,8,2,4,20],
        [12,9,4,3,25], [11,6,3,2,20], [10,9,2,5,25], [12,7,4,2,20], [9,6,3,2,25], [10,10,4,4,20],
        [16,11,11,7,50], [8,12,3,4,25], [8,10,2,3,25], [13,10,10,5,20], [11,8,6,2,50], [7,12,4,6,10],
        [14,13,9,9,10], [8,8,5,3,10], [12,9,2,4,20], [7,9,4,6,20], [7,13,3,2,20], [16,9,11,4,25],
        [9,8,5,3,10], [9,11,6,4,20], [7,10,3,4,20], [10,10,2,4,50], [11,11,3,9,50], [16,7,12,5,50],
        [14,9,6,5,20], [9,11,2,4,10], [12,7,8,3,50], [9,8,3,5,50], [12,8,2,2,25], [8,11,5,8,25],
        [13,9,10,3,25], [9,8,2,6,20], [11,6,8,3,10], [10,10,6,7,50], [14,13,8,11,20], [14,11,9,3,20],
        [10,11,2,6,50], [16,10,7,7,20], [8,12,3,4,20], [14,11,4,8,25], [9,11,3,3,25], [7,6,4,2,20],
        [13,11,7,8,20], [12,7,4,3,50], [16,8,7,3,25], [15,6,2,4,25], [8,8,3,2,25], [10,9,4,4,10],
        [14,6,3,4,20], [11,7,5,3,50], [8,12,3,3,20],
      ],
      render([tw, th, cw, ch, tile], S) {
        const area = tw * th - cw * ch, perM2 = (100 / tile) ** 2, ans = area * perM2;
        return {
          promptHtml: `<p class="q-text">Mr Deo wants to tile the floor below using square tiles ${tile} cm in length. How many tiles will he need to cover the floor?</p>`,
          diagramHtml: S.lShape(tw, th, cw, ch, 'm', 'Floor'),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()} tiles</b> — Area = ${area} m&sup2; &times; ${perM2} tiles/m&sup2; = <b>${ans.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', unit: 'm²',
      syllabusObj: [150, 153, 154],
      variants: [
        [5,4,0.5,2.5], [6,5,1,3], [8,6,1,4], [6,4.5,0.5,3], [7,5.5,0.5,3], [8,6.5,0.5,4],
        [5,4,1,2], [6,5,0.5,2], [10,8,1,5], [7,6,1,3.5], [5,3.5,0.5,2.5], [8,7,1,3],
        [6,4,0.5,2.5], [9,7,1,4], [7,5,0.5,4], [10,7.5,0.5,4],
        [13,10,0.5,11], [14,12.5,2,3.5], [14,11,1,5.5], [8,5.5,1,5], [7,5.5,0.5,2.5], [8,6.5,1,7],
        [8,6,2,3.5], [11,9,2,8], [6,5,1.5,5], [7,4,0.5,2], [12,10,1.5,6.5], [11,9,1,4.5], [13,11,1.5,7],
        [13,10,2,8], [11,8,2,7.5], [10,8.5,1,8.5], [14,13,1.5,3.5], [10,7,1,3], [6,5,0.5,3.5], [10,7,1,3.5],
        [12,10,1.5,10.5], [8,5.5,0.5,3.5], [10,8,1,7.5], [12,11,1,3], [9,6,1,7.5], [11,9,1,7.5], [9,6,1,5],
        [14,11.5,2,7.5], [9,6,2,5], [12,9,1.5,9], [9,7,2,5], [7,4.5,2,5], [12,10,2,9.5], [7,5,1,2],
        [8,5.5,2,6.5], [10,8,2,3.5], [9,6.5,2,6.5], [11,8,1,6], [8,5,0.5,4], [6,5,1,4], [13,10.5,1,10],
        [7,4.5,1,3], [12,10.5,2,10], [9,8,0.5,6.5], [7,5,0.5,2.5],
      ],
      render([ys, sw, gap, gh]) {
        const gw = Number((sw - gap).toFixed(2)), gA = Number((gw * gh).toFixed(2)), ans = Number((ys * ys - gA).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A square yard of side ${ys} m is paved <b>except</b> for 2 identical rectangular patches of grass (total span ${sw} m including a ${gap} m paved gap between them; each patch is ${gh} m tall). What is the <b>total</b> area of the paved section?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 210" width="320" height="198"><rect x="30" y="10" width="280" height="180" fill="#fff" stroke="#111" stroke-width="2"/><rect x="64" y="40" width="84" height="110" fill="#eef6ee" stroke="#111" stroke-width="1.6"/><rect x="176" y="40" width="84" height="110" fill="#eef6ee" stroke="#111" stroke-width="1.6"/><text x="106" y="98" text-anchor="middle" font-weight="700">Grass</text><text x="218" y="98" text-anchor="middle" font-weight="700">Grass</text><text x="162" y="98" text-anchor="middle" font-size="12" font-weight="700">${gap}m</text><text x="284" y="98" text-anchor="middle" font-size="12.5" font-weight="700">${gh}m</text><text x="162" y="170" text-anchor="middle" font-size="13" font-weight="700">${sw} m</text><text x="170" y="204" text-anchor="middle" font-size="13.5" font-weight="700">${ys} m</text></svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Yard ${ys * ys} m&sup2; &minus; Grass (${gw}&times;${gh} = ${gA} m&sup2;) = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[9,2],[5,2],[3,4],[5,6],[3,8],[9,8]], [[9,2],[6,2],[4,4],[6,6],[4,8],[9,8]],
        [[9,2],[4,2],[6,5],[4,8],[9,8]], [[9,1],[5,1],[5,3],[3,5],[5,7],[5,9],[9,9]],
        [[9,2],[3,2],[5,5],[3,8],[9,8]], [[9,1],[6,3],[3,3],[3,7],[6,7],[9,9]],
        [[9,2],[6,2],[6,4],[3,4],[3,7],[6,7],[6,9],[9,9]], [[9,1],[4,4],[6,4],[3,7],[6,7],[6,9],[9,9]],
        [[9,2],[4,2],[2,5],[4,8],[9,8]], [[9,1],[5,3],[2,3],[5,6],[2,9],[9,9]],
        [[9,2],[7,2],[5,4],[7,6],[5,8],[9,8]], [[9,1],[4,1],[4,4],[2,6],[4,9],[9,9]],
        [[9,2],[5,2],[5,5],[2,5],[5,8],[9,8]], [[9,1],[6,1],[3,4],[6,7],[3,9],[9,9]],
        [[9,2],[3,2],[3,5],[6,5],[6,8],[9,8]], [[9,1],[5,2],[2,5],[5,8],[9,9]],
        [[9,1],[4,1],[6,4],[4,6],[5,8],[9,8]], [[9,1],[6,2],[7,3],[7,5],[3,8],[3,10],[9,10]],
        [[9,2],[3,3],[6,4],[2,6],[6,8],[9,8]], [[9,2],[3,2],[4,3],[3,5],[7,7],[7,9],[9,9]],
        [[9,2],[7,2],[2,3],[6,5],[3,8],[9,8]], [[9,2],[5,2],[3,3],[4,4],[2,6],[5,7],[4,10],[9,10]],
        [[9,1],[5,1],[4,3],[2,4],[6,6],[3,8],[7,10],[9,10]], [[9,2],[6,3],[6,6],[4,7],[5,10],[9,10]],
        [[9,1],[7,1],[4,2],[7,3],[5,6],[3,10],[9,10]], [[9,1],[4,1],[6,3],[6,6],[2,9],[9,9]],
        [[9,2],[4,2],[2,4],[3,6],[7,7],[2,9],[9,9]], [[9,1],[5,1],[4,4],[3,5],[3,8],[9,8]],
        [[9,2],[5,3],[6,4],[2,6],[4,8],[7,10],[9,10]], [[9,1],[5,2],[6,4],[2,7],[4,8],[7,10],[9,10]],
        [[9,1],[5,1],[4,2],[5,4],[6,10],[9,10]], [[9,1],[5,1],[3,3],[7,4],[4,5],[6,6],[2,10],[9,10]],
        [[9,1],[5,1],[3,2],[6,3],[4,10],[9,10]], [[9,1],[4,1],[3,2],[2,4],[3,5],[6,6],[2,8],[9,8]],
        [[9,1],[6,2],[5,4],[2,7],[4,9],[4,10],[9,10]], [[9,1],[3,1],[4,2],[6,3],[3,9],[9,9]],
        [[9,2],[7,2],[4,3],[5,4],[4,6],[5,8],[9,8]], [[9,1],[4,2],[2,4],[6,7],[7,10],[9,10]],
        [[9,2],[5,2],[2,3],[4,4],[6,6],[6,7],[7,8],[9,8]], [[9,1],[7,2],[4,3],[6,6],[5,8],[6,9],[9,9]],
        [[9,1],[4,1],[3,2],[6,3],[3,6],[4,7],[7,9],[9,9]], [[9,2],[4,2],[6,3],[3,4],[7,6],[2,8],[9,8]],
        [[9,1],[6,1],[2,4],[5,7],[4,10],[9,10]], [[9,2],[5,2],[3,4],[6,6],[7,10],[9,10]],
        [[9,1],[5,1],[4,3],[3,6],[6,9],[9,9]], [[9,1],[3,1],[2,2],[7,3],[6,5],[7,8],[4,9],[9,9]],
        [[9,2],[6,2],[3,3],[6,4],[2,6],[7,7],[4,8],[9,8]], [[9,2],[4,3],[4,4],[6,7],[5,8],[9,8]],
        [[9,2],[4,2],[5,3],[3,5],[7,8],[9,8]], [[9,1],[6,1],[7,4],[6,6],[4,9],[6,10],[9,10]],
        [[9,2],[4,2],[2,4],[5,5],[4,6],[5,9],[7,10],[9,10]], [[9,2],[4,2],[3,3],[6,4],[2,6],[7,8],[9,8]],
        [[9,1],[3,1],[6,3],[7,6],[6,8],[9,8]], [[9,1],[5,1],[2,3],[7,6],[4,9],[9,9]],
        [[9,2],[6,2],[7,3],[6,4],[7,5],[5,6],[6,8],[9,8]], [[9,1],[4,1],[2,3],[6,5],[3,8],[3,10],[9,10]],
        [[9,2],[3,2],[3,3],[5,4],[7,7],[5,8],[3,10],[9,10]], [[9,2],[6,2],[2,4],[2,5],[5,8],[7,9],[9,9]],
        [[9,2],[6,3],[5,4],[6,5],[4,6],[4,7],[6,9],[9,9]],
        [[9,1],[4,1],[7,2],[3,4],[7,5],[4,6],[2,9],[9,9]], [[9,1],[5,1],[3,4],[7,6],[5,9],[4,10],[9,10]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [18 - c, r]);
        const cell = 21, ox = 12, oy = 22;
        let g = '';
        for (let c = 0; c <= 18; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 11 * cell}" stroke="#666" stroke-width="0.7"/>`;
        for (let r = 0; r <= 11; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 18 * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.7"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 9 * cell;
        return {
          promptHtml: '<p class="q-text">Complete the shape using <b>XY</b> as the line of symmetry (click grid points to the right of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 18 * cell} ${oy * 2 + 11 * cell}" width="402" height="275" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="9" data-maxc="18" data-maxr="11">
            ${g}<line x1="${xyX}" y1="${oy}" x2="${xyX}" y2="${oy + 11 * cell}" stroke="#111" stroke-width="2.3"/>
            <text x="${xyX}" y="${oy - 6}" text-anchor="middle" font-size="14" font-weight="700">X</text>
            <text x="${xyX}" y="${oy + 11 * cell + 16}" text-anchor="middle" font-size="14" font-weight="700">Y</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${xyX - 6}" y="${oy - 6}" width="${9 * cell + 12}" height="${11 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect every corner across <b>XY</b>: ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [111, 112],
      variants: [
        ['Isosceles Trapezium','Rectangle','1 pair vs 2 pairs parallel; 0 vs 4 right angles; 1 vs 2 lines of symmetry'],
        ['Parallelogram','Rectangle','0 vs 4 right angles; 0 vs 2 lines of symmetry'],
        ['Rhombus','Square','0 vs 4 right angles; 2 vs 4 lines of symmetry'],
        ['Kite','Square','0 vs 2 pairs parallel; adjacent vs all 4 sides equal; 1 vs 4 lines of symmetry'],
        ['Isosceles Trapezium','Square','1 vs 2 pairs parallel; 0 vs 4 right angles; 1 vs 4 lines of symmetry'],
        ['Rectangle','Square','Opposite vs all 4 sides equal; 2 vs 4 lines of symmetry'],
        ['Right Trapezium','Rectangle','1 vs 2 pairs parallel; 2 vs 4 right angles; 0 vs 2 lines of symmetry'],
        ['Parallelogram','Square','Opposite vs all 4 sides equal; 0 vs 4 right angles; 0 vs 4 lines of symmetry'],
        ['Kite','Rectangle','0 vs 2 pairs parallel; 1 vs 2 lines of symmetry; 0 vs 4 right angles'],
        ['Rhombus','Rectangle','All 4 vs opposite sides equal; 0 vs 4 right angles'],
        ['Isosceles Trapezium','Parallelogram','1 vs 2 pairs parallel; 1 vs 0 lines of symmetry'],
        ['Kite','Parallelogram','0 vs 2 pairs parallel; 1 vs 0 lines of symmetry'],
        ['Right Trapezium','Square','1 vs 2 pairs parallel; 2 vs 4 right angles; 0 vs 4 lines of symmetry'],
        ['Rhombus','Isosceles Trapezium','2 vs 1 pairs parallel; all 4 equal sides vs 1 pair equal; 2 vs 1 lines of symmetry'],
        ['Rectangle','Kite','2 vs 0 pairs parallel; 4 right angles; 2 vs 1 lines of symmetry'],
        ['Square','Isosceles Trapezium','2 vs 1 pairs parallel; 4 vs 0 right angles; 4 vs 1 lines of symmetry'],
        ['Square','Parallelogram','All 4 equal sides vs opposite sides equal; 4 vs 0 right angles; 4 vs 0 lines of symmetry'],
        ['Square','Rhombus','4 vs 0 right angles; 4 vs 2 lines of symmetry'],
        ['Square','Rectangle','All 4 sides equal vs 2 pairs of opposite sides equal; 4 vs 2 lines of symmetry'],
        ['Square','Kite','2 vs 0 pairs of parallel sides; 4 vs 0 right angles; 4 vs 1 lines of symmetry'],
        ['Square','Right Trapezium','2 vs 1 pairs of parallel sides; 4 vs 2 right angles; 4 vs 0 lines of symmetry'],
        ['Rectangle','Parallelogram','4 vs 0 right angles; 2 vs 0 lines of symmetry'],
        ['Rectangle','Rhombus','4 vs 0 right angles; 2 pairs of opposite sides equal vs all 4 sides equal'],
        ['Rectangle','Isosceles Trapezium','2 vs 1 pairs of parallel sides; 4 vs 0 right angles; 2 vs 1 lines of symmetry'],
        ['Rectangle','Right Trapezium','2 vs 1 pairs of parallel sides; 4 vs 2 right angles; 2 vs 0 lines of symmetry'],
        ['Parallelogram','Isosceles Trapezium','2 vs 1 pairs of parallel sides; 0 vs 1 line of symmetry'],
        ['Parallelogram','Right Trapezium','2 vs 1 pairs of parallel sides; 0 vs 2 right angles'],
        ['Parallelogram','Kite','2 vs 0 pairs of parallel sides; opposite sides equal vs adjacent sides equal; 0 vs 1 line of symmetry'],
        ['Parallelogram','Rhombus','2 pairs of opposite sides equal vs all 4 sides equal; 0 vs 2 lines of symmetry'],
        ['Rhombus','Parallelogram','All 4 sides equal vs opposite sides equal; 2 vs 0 lines of symmetry'],
        ['Rhombus','Kite','2 vs 0 pairs of parallel sides; all 4 sides equal vs 2 pairs of adjacent sides equal; 2 vs 1 lines of symmetry'],
        ['Rhombus','Right Trapezium','2 vs 1 pairs of parallel sides; 0 vs 2 right angles; 2 vs 0 lines of symmetry'],
        ['Kite','Isosceles Trapezium','0 vs 1 pair of parallel sides; 2 pairs of adjacent equal sides vs 1 pair of opposite equal sides'],
        ['Kite','Right Trapezium','0 vs 1 pair of parallel sides; 1 vs 0 lines of symmetry; 0 vs 2 right angles'],
        ['Isosceles Trapezium','Right Trapezium','1 vs 0 lines of symmetry; 0 vs 2 right angles; 1 pair vs 0 pairs of equal non-parallel sides'],
        ['Right Trapezium','Isosceles Trapezium','2 vs 0 right angles; 0 vs 1 line of symmetry'],
        ['Scalene Trapezium','Isosceles Trapezium','0 vs 1 pair of equal sides; 0 vs 1 line of symmetry'],
        ['Scalene Trapezium','Rectangle','1 vs 2 pairs of parallel sides; 0 vs 4 right angles; 0 vs 2 lines of symmetry'],
        ['Scalene Trapezium','Square','1 vs 2 pairs of parallel sides; all sides unequal vs all 4 sides equal; 0 vs 4 lines of symmetry'],
        ['Scalene Trapezium','Parallelogram','1 vs 2 pairs of parallel sides; 0 vs 2 pairs of equal sides'],
        ['Arrowhead (Concave Kite)','Square','1 reflex angle vs 4 right angles; 0 vs 2 pairs of parallel sides; 1 vs 4 lines of symmetry'],
        ['Equilateral Triangle','Isosceles Triangle','3 vs 2 equal sides; 3 vs 1 lines of symmetry; all angles 60° vs only 2 equal angles',{ item: 'triangular flags' }],
        ['Equilateral Triangle','Scalene Triangle','3 vs 0 equal sides; 3 vs 0 lines of symmetry; all angles 60° vs all 3 angles different',{ item: 'road signs' }],
        ['Isosceles Triangle','Scalene Triangle','2 vs 0 equal sides; 1 vs 0 lines of symmetry; 2 equal angles vs all 3 angles different',{ item: 'pennants' }],
        ['Right-Angled Triangle','Equilateral Triangle','Has one 90° angle vs three 60° angles; cannot have 3 equal sides vs 3 equal sides',{ item: 'set-squares' }],
        ['Right-Angled Isosceles Triangle','Equilateral Triangle','Angles 90°, 45°, 45° vs 60°, 60°, 60°; 1 vs 3 lines of symmetry; 2 vs 3 equal sides',{ item: 'floor tiles' }],
        ['Right-Angled Scalene Triangle','Isosceles Triangle','0 vs 2 equal sides; 0 vs 1 line of symmetry; has a 90° angle vs 2 equal base angles',{ item: 'sails' }],
        ['Obtuse-Angled Triangle','Equilateral Triangle','Has 1 angle > 90° vs all angles 60°; fewer than 3 equal sides vs 3 equal sides',{ item: 'roof gables' }],
        ['Square','Equilateral Triangle','4 vs 3 sides; 4 vs 3 lines of symmetry; 2 vs 0 pairs of parallel sides; 90° vs 60° angles',{ item: 'garden tiles' }],
        ['Rectangle','Isosceles Triangle','4 vs 3 sides; 2 vs 0 pairs of parallel sides; 4 vs 0 right angles; 2 vs 1 lines of symmetry',{ item: 'window panes' }],
        ['Regular Pentagon','Square','5 vs 4 sides; 5 vs 4 lines of symmetry; 0 vs 2 pairs of parallel sides; 108° vs 90° angles',{ item: 'wall plaques' }],
        ['Regular Hexagon','Square','6 vs 4 sides; 6 vs 4 lines of symmetry; 3 vs 2 pairs of parallel sides; 120° vs 90° angles',{ item: 'mosaic tiles' }],
        ['Regular Hexagon','Regular Pentagon','6 vs 5 sides; 6 vs 5 lines of symmetry; 3 vs 0 pairs of parallel sides',{ item: 'stepping stones' }],
        ['Regular Hexagon','Equilateral Triangle','6 vs 3 sides; 6 vs 3 lines of symmetry; 3 vs 0 pairs of parallel sides',{ item: 'craft cutouts' }],
        ['Square','Rectangle','Similarity: both have 4 right angles and 2 pairs of parallel sides. Difference: a square has 4 equal sides (4 lines of symmetry) while a rectangle has opposite sides equal (2 lines of symmetry)',{ ask: 'sim_diff', item: 'posters' }],
        ['Rhombus','Square','Similarity: both have 4 equal sides and 2 pairs of parallel sides. Difference: a square has 4 right angles (4 lines of symmetry) while a rhombus has 0 right angles (2 lines of symmetry)',{ ask: 'sim_diff', item: 'kites' }],
        ['Parallelogram','Rectangle','Similarity: both have 2 pairs of parallel and equal opposite sides. Difference: a rectangle has 4 right angles and 2 lines of symmetry while a parallelogram has 0 right angles and 0 lines of symmetry',{ ask: 'sim_diff', item: 'badges' }],
        ['Isosceles Trapezium','Parallelogram','Similarity: both are quadrilaterals with at least 1 pair of parallel sides and at least 1 pair of equal opposite sides. Difference: a parallelogram has 2 pairs of parallel sides (0 lines of symmetry) while an isosceles trapezium has 1 pair (1 line of symmetry)',{ ask: 'sim_diff', item: 'tiles' }],
        ['Kite','Rhombus','Similarity: both are quadrilaterals with equal adjacent sides and perpendicular diagonals. Difference: a rhombus has all 4 sides equal and 2 pairs of parallel sides while a kite has 0 pairs of parallel sides',{ ask: 'sim_diff', item: 'kites' }],
        ['Equilateral Triangle','Isosceles Triangle','Similarity: both are triangles with at least 2 equal sides and at least 1 line of symmetry. Difference: an equilateral triangle has 3 equal sides (3 lines of symmetry) while an isosceles triangle has 2 equal sides (1 line of symmetry)',{ ask: 'sim_diff', item: 'flags' }],
        ['Right Trapezium','Rectangle','Similarity: both are quadrilaterals with at least 1 pair of parallel sides and at least 2 right angles. Difference: a rectangle has 2 pairs of parallel sides and 4 right angles while a right trapezium has 1 pair of parallel sides and 2 right angles',{ ask: 'sim_diff', item: 'frames' }],
      ],
      render([a, b, diffs, opts]) {
        if (!opts) {
          return {
            promptHtml: `<p class="q-text">Two boys have kites in the shape of quadrilaterals: <b>Kite A (${a})</b> and <b>Kite B (${b})</b>. Write <b>two</b> differences in the properties of Kite A and Kite B.</p>`,
            diagramHtml: '',
            answer: diffs,
            solutionHtml: `<b>Model Answer (2 marks):</b> ${diffs}.`,
          };
        }
        const item = opts.item || 'shapes';
        const askText = opts.ask === 'sim_diff'
          ? 'Write <b>one similarity</b> and <b>one difference</b> between Shape A and Shape B.'
          : 'Write <b>two</b> differences in the properties of Shape A and Shape B.';
        return {
          promptHtml: `<p class="q-text">Two students compare ${item}: <b>Shape A (${a})</b> and <b>Shape B (${b})</b>. ${askText}</p>`,
          diagramHtml: '',
          answer: diffs,
          solutionHtml: `<b>Model Answer (2 marks):</b> ${diffs}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'j1', label: 'Turn 1 (Joey)' }, { key: 'm2', label: 'Turn 2 (Michael)' }, { key: 'j3', label: 'Turn 3 (Joey)' }],
      syllabusObj: [126, 127],
      variants: [
        [0,true,2,1,'half turns','quarter turns'], [1,true,2,1,'half turns','quarter turns'],
        [2,true,2,1,'half turns','quarter turns'], [3,true,2,1,'half turns','quarter turns'],
        [0,false,2,1,'half turns','quarter turns'], [1,false,2,1,'half turns','quarter turns'],
        [2,false,2,1,'half turns','quarter turns'], [3,false,2,1,'half turns','quarter turns'],
        [0,true,2,3,'half turns','three-quarter turns'], [1,true,2,3,'half turns','three-quarter turns'],
        [2,true,2,3,'half turns','three-quarter turns'], [3,true,2,3,'half turns','three-quarter turns'],
        [0,true,1,2,'quarter turns','half turns'], [1,true,1,2,'quarter turns','half turns'],
        [2,false,1,2,'quarter turns','half turns'], [3,false,1,2,'quarter turns','half turns'],
        [0,true,1,3,'quarter turns','three-quarter turns'],
        [0,true,3,1,'three-quarter turns','quarter turns'], [0,true,3,2,'three-quarter turns','half turns'],
        [0,false,1,2,'quarter turns','half turns'], [0,false,1,3,'quarter turns','three-quarter turns'],
        [0,false,2,3,'half turns','three-quarter turns'],
        [0,false,3,1,'three-quarter turns','quarter turns'],
        [0,false,3,2,'three-quarter turns','half turns'],
        [1,true,1,3,'quarter turns','three-quarter turns'],
        [1,true,3,1,'three-quarter turns','quarter turns'], [1,true,3,2,'three-quarter turns','half turns'],
        [1,false,1,2,'quarter turns','half turns'], [1,false,1,3,'quarter turns','three-quarter turns'],
        [1,false,2,3,'half turns','three-quarter turns'],
        [1,false,3,1,'three-quarter turns','quarter turns'],
        [1,false,3,2,'three-quarter turns','half turns'], [2,true,1,2,'quarter turns','half turns'],
        [2,true,1,3,'quarter turns','three-quarter turns'],
        [2,true,3,1,'three-quarter turns','quarter turns'], [2,true,3,2,'three-quarter turns','half turns'],
        [2,false,1,3,'quarter turns','three-quarter turns'],
        [2,false,2,3,'half turns','three-quarter turns'],
        [2,false,3,1,'three-quarter turns','quarter turns'],
        [2,false,3,2,'three-quarter turns','half turns'], [3,true,1,2,'quarter turns','half turns'],
        [3,true,1,3,'quarter turns','three-quarter turns'],
        [3,true,3,1,'three-quarter turns','quarter turns'], [3,true,3,2,'three-quarter turns','half turns'],
        [3,false,1,3,'quarter turns','three-quarter turns'],
        [3,false,2,3,'half turns','three-quarter turns'],
        [3,false,3,1,'three-quarter turns','quarter turns'],
        [3,false,3,2,'three-quarter turns','half turns'],
        [1,false,1,3,'quarter turns','three-quarter turns',true],
        [3,false,3,1,'three-quarter turns','quarter turns',true],
        [0,false,2,3,'half turns','three-quarter turns',true],
        [3,false,1,1,'quarter turns','quarter turns',true], [2,false,2,1,'half turns','quarter turns',true],
        [3,true,3,1,'three-quarter turns','quarter turns',false],
        [0,false,2,1,'half turns','quarter turns',true],
        [0,true,1,3,'quarter turns','three-quarter turns',false],
        [2,false,3,1,'three-quarter turns','quarter turns',true],
        [0,true,2,1,'half turns','quarter turns',false], [2,true,1,1,'quarter turns','quarter turns',false],
        [2,false,1,1,'quarter turns','quarter turns',true],
        [0,false,3,1,'three-quarter turns','quarter turns',true],
      ],
      render([st, cw, ms, js, md, jd, jcw]) {
        const D = ['North','East','South','West'];
        const jDir = jcw === undefined ? cw : jcw;
        const f = (step, t, dir) => D[((st + (dir ? 1 : -1) * step * t) % 4 + 4) % 4];
        const j1 = f(js, 1, jDir), m2 = f(ms, 2, cw), j3 = f(js, 3, jDir);
        const dirTxt = jDir === cw
          ? `turned <b>${cw ? 'clockwise' : 'anti-clockwise'}</b> starting <b>facing ${D[st].toLowerCase()}</b>. Michael made ${md} and Joey made ${jd}.`
          : `started <b>facing ${D[st].toLowerCase()}</b>. Michael turned <b>${cw ? 'clockwise' : 'anti-clockwise'}</b> making ${md}, while Joey turned <b>${jDir ? 'clockwise' : 'anti-clockwise'}</b> making ${jd}.`;
        return {
          promptHtml: `<p class="q-text">Michael and Joey ${dirTxt} Complete the table:</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>Turn</th><th>Michael</th><th>Joey</th></tr>
              <tr><td><b>0 (Start)</b></td><td><b>${D[st]}</b></td><td><b>${D[st]}</b></td></tr>
              <tr><td>1</td><td>${f(ms, 1, cw)}</td><td>____</td></tr>
              <tr><td>2</td><td>____</td><td>${f(js, 2, jDir)}</td></tr>
              <tr><td>3</td><td>${f(ms, 3, cw)}</td><td>____</td></tr>
              <tr><td>4</td><td>${f(ms, 4, cw)}</td><td>${f(js, 4, jDir)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { j1, m2, j3 },
          solutionHtml: `<b>Answer:</b> Joey T1 = <b>${j1}</b>, Michael T2 = <b>${m2}</b>, Joey T3 = <b>${j3}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 180],
      variants: [
        [[5,10,15,20,25,30],[5,7,10,8,6,4],15], [[5,10,15,20,25,30],[4,6,12,10,8,10],15],
        [[5,10,15,20,25,30],[2,6,8,10,9,5],20], [[5,10,15,20,25,30],[3,5,7,12,8,5],15],
        [[5,10,15,20,25,30],[6,4,10,15,10,5],20], [[5,10,15,20,25,30],[4,8,8,10,6,4],15],
        [[5,10,15,20,25,30],[5,5,15,10,9,6],20], [[5,10,15,20,25,30],[2,4,14,10,6,4],15],
        [[5,10,15,20,25,30],[3,7,10,10,5,5],20], [[5,10,15,20,25,30],[6,6,9,9,6,4],15],
        [[5,10,15,20,25,30],[4,11,10,10,9,6],20], [[5,10,15,20,25,30],[3,3,12,8,8,6],15],
        [[5,10,15,20,25,30],[5,10,10,12,8,5],20], [[5,10,15,20,25,30],[2,8,12,8,6,4],15],
        [[5,10,15,20,25,30],[4,6,6,12,7,5],20], [[5,10,15,20,25,30],[1,5,10,10,8,6],15],
        [[4,8,12,16,20,24],[6,4,6,1,2,1],8], [[4,8,12,16,20,24],[8,12,11,16,2,1],16],
        [[4,8,12,16,20,24],[7,6,7,2,1,2],8], [[5,10,15,20,25,30],[1,2,7,7,3,5],25],
        [[4,8,12,16,20,24],[5,5,4,3,2,1],12], [[5,10,15,20,25,30],[6,12,1,9,16,6],15],
        [[4,8,12,16,20,24],[3,6,2,8,4,2],16], [[5,10,15,20,25,30],[5,3,6,1,3,2],25],
        [[5,10,15,20,25,30],[5,3,3,1,4,4],15], [[4,8,12,16,20,24],[4,7,1,5,7,1],8],
        [[5,10,15,20,25,30],[6,12,15,1,9,7],25], [[5,10,15,20,25,30],[4,2,2,16,9,17],25],
        [[5,10,15,20,25,30],[5,5,2,8,3,2],10], [[5,10,15,20,25,30],[12,4,14,12,6,2],15],
        [[4,8,12,16,20,24],[3,11,6,12,9,9],20], [[4,8,12,16,20,24],[4,4,7,15,11,9],12],
        [[10,20,30,40,50,60],[2,5,3,2,3,5],40], [[10,20,30,40,50,60],[15,1,7,10,8,9],20],
        [[5,10,15,20,25,30],[7,1,3,4,5,5],25], [[4,8,12,16,20,24],[11,2,9,9,4,5],16],
        [[5,10,15,20,25,30],[15,5,12,9,3,6],10], [[4,8,12,16,20,24],[6,4,4,4,1,1],8],
        [[10,20,30,40,50,60],[14,10,15,5,4,2],40], [[4,8,12,16,20,24],[3,2,14,1,13,7],20],
        [[10,20,30,40,50,60],[3,3,4,3,1,6],20], [[5,10,15,20,25,30],[2,4,8,3,6,2],20],
        [[10,20,30,40,50,60],[3,1,1,6,7,2],40], [[4,8,12,16,20,24],[10,12,3,4,10,1],8],
        [[5,10,15,20,25,30],[6,5,4,1,5,4],20], [[4,8,12,16,20,24],[6,6,2,3,1,7],12],
        [[10,20,30,40,50,60],[10,14,10,4,4,8],40], [[5,10,15,20,25,30],[6,1,7,7,2,2],10],
        [[10,20,30,40,50,60],[11,4,4,11,5,5],50], [[4,8,12,16,20,24],[9,3,1,6,7,14],12],
        [[4,8,12,16,20,24],[6,6,1,7,12,8],8], [[5,10,15,20,25,30],[2,2,7,4,3,2],25],
        [[10,20,30,40,50,60],[8,1,8,4,3,1],30], [[10,20,30,40,50,60],[11,4,4,7,14,10],40],
        [[4,8,12,16,20,24],[13,6,10,8,7,6],12], [[10,20,30,40,50,60],[11,14,9,10,1,5],20],
        [[10,20,30,40,50,60],[2,6,5,4,2,6],30], [[4,8,12,16,20,24],[8,14,5,13,6,4],8],
        [[4,8,12,16,20,24],[2,14,10,14,9,1],12], [[10,20,30,40,50,60],[6,6,3,2,2,1],30],
        [[5,10,15,20,25,30],[14,8,11,5,1,1],10],
      ],
      render([sc, cnt, th]) {
        const tot = cnt.reduce((a, b) => a + b, 0);
        const q = cnt.filter((_, i) => sc[i] >= th).reduce((a, b) => a + b, 0);
        const ans = Math.round((q / tot) * 100);
        return {
          promptHtml: `<p class="q-text">What percentage of the students had a score of <b>at least</b> ${th}?</p>
            <table class="exam-table" style="width:94%;"><tr><th>Score</th>${sc.map((s) => `<td>${s}</td>`).join('')}</tr><tr><th>Students</th>${cnt.map((c) => `<td>${c}</td>`).join('')}</tr></table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — (${q} / ${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [180, 182, 183],
      variants: [
        [200,[['Ian',25],['Ray',10],['Terry',55],['Eden',30],['Zac',40]]],
        [220,[['Ian',30],['Ray',15],['Terry',60],['Eden',25],['Zac',45]]],
        [180,[['Ian',20],['Ray',10],['Terry',50],['Eden',35],['Zac',30]]],
        [240,[['Ian',35],['Ray',20],['Terry',65],['Eden',40],['Zac',45]]],
        [200,[['Ian',15],['Ray',45],['Terry',30],['Eden',55],['Zac',20]]],
        [250,[['Ian',40],['Ray',25],['Terry',50],['Eden',30],['Zac',60]]],
        [190,[['Ian',25],['Ray',15],['Terry',45],['Eden',35],['Zac',30]]],
        [210,[['Ian',55],['Ray',15],['Terry',30],['Eden',40],['Zac',25]]],
        [230,[['Ian',30],['Ray',20],['Terry',60],['Eden',35],['Zac',50]]],
        [200,[['Ian',20],['Ray',15],['Terry',45],['Eden',25],['Zac',55]]],
        [260,[['Ian',35],['Ray',25],['Terry',65],['Eden',45],['Zac',40]]],
        [175,[['Ian',15],['Ray',10],['Terry',50],['Eden',25],['Zac',35]]],
        [220,[['Ian',45],['Ray',15],['Terry',35],['Eden',60],['Zac',25]]],
        [200,[['Ian',30],['Ray',10],['Terry',40],['Eden',50],['Zac',35]]],
        [240,[['Ian',25],['Ray',20],['Terry',55],['Eden',40],['Zac',65]]],
        [210,[['Ian',35],['Ray',10],['Terry',60],['Eden',30],['Zac',45]]],
        [275,[['Devon',55],['Owen',35],['Luke',60],['Ryan',10],['Sean',40]]],
        [235,[['Devon',60],['Owen',65],['Luke',10],['Ryan',15],['Sean',60]]],
        [245,[['Mark',30],['Liam',55],['Kyle',40],['Noah',65],['Cole',15]]],
        [295,[['Devon',55],['Owen',65],['Luke',15],['Ryan',50],['Sean',55]]],
        [210,[['Devon',10],['Owen',30],['Luke',65],['Ryan',60],['Sean',15]]],
        [205,[['Devon',55],['Owen',20],['Luke',60],['Ryan',20],['Sean',25]]],
        [295,[['Devon',50],['Owen',60],['Luke',55],['Ryan',65],['Sean',40]]],
        [185,[['Mark',50],['Liam',65],['Kyle',10],['Noah',20],['Cole',10]]],
        [180,[['Adam',30],['Josh',15],['Jake',25],['Evan',20],['Troy',35]]],
        [300,[['Adam',35],['Josh',25],['Jake',55],['Evan',50],['Troy',65]]],
        [130,[['Devon',35],['Owen',20],['Luke',25],['Ryan',10],['Sean',20]]],
        [265,[['Devon',25],['Owen',60],['Luke',20],['Ryan',55],['Sean',55]]],
        [255,[['Devon',65],['Owen',50],['Luke',10],['Ryan',40],['Sean',55]]],
        [235,[['Mark',20],['Liam',25],['Kyle',55],['Noah',25],['Cole',45]]],
        [290,[['Mark',55],['Liam',60],['Kyle',50],['Noah',40],['Cole',55]]],
        [205,[['Ian',40],['Ray',65],['Terry',15],['Eden',10],['Zac',40]]],
        [190,[['Adam',55],['Josh',25],['Jake',20],['Evan',20],['Troy',35]]],
        [245,[['Mark',55],['Liam',50],['Kyle',15],['Noah',40],['Cole',20]]],
        [235,[['Mark',45],['Liam',30],['Kyle',10],['Noah',45],['Cole',55]]],
        [255,[['Adam',20],['Josh',60],['Jake',50],['Evan',55],['Troy',25]]],
        [300,[['Ian',65],['Ray',10],['Terry',45],['Eden',50],['Zac',60]]],
        [230,[['Mark',20],['Liam',25],['Kyle',15],['Noah',65],['Cole',50]]],
        [225,[['Ian',20],['Ray',40],['Terry',65],['Eden',25],['Zac',15]]],
        [265,[['Ian',20],['Ray',65],['Terry',50],['Eden',15],['Zac',55]]],
        [235,[['Devon',20],['Owen',25],['Luke',50],['Ryan',55],['Sean',30]]],
        [175,[['Devon',10],['Owen',15],['Luke',40],['Ryan',25],['Sean',65]]],
        [210,[['Devon',10],['Owen',65],['Luke',35],['Ryan',25],['Sean',25]]],
        [265,[['Adam',65],['Josh',40],['Jake',15],['Evan',55],['Troy',15]]],
        [235,[['Mark',30],['Liam',15],['Kyle',50],['Noah',20],['Cole',65]]],
        [225,[['Ian',35],['Ray',10],['Terry',65],['Eden',30],['Zac',60]]],
        [260,[['Devon',35],['Owen',60],['Luke',50],['Ryan',15],['Sean',30]]],
        [235,[['Devon',45],['Owen',15],['Luke',60],['Ryan',50],['Sean',10]]],
        [220,[['Devon',10],['Owen',50],['Luke',55],['Ryan',20],['Sean',10]]],
        [250,[['Mark',35],['Liam',55],['Kyle',45],['Noah',50],['Cole',10]]],
        [225,[['Devon',30],['Owen',65],['Luke',20],['Ryan',25],['Sean',40]]],
        [265,[['Ian',35],['Ray',45],['Terry',30],['Eden',60],['Zac',50]]],
        [320,[['Adam',25],['Josh',60],['Jake',65],['Evan',60],['Troy',60]]],
        [235,[['Mark',45],['Liam',25],['Kyle',25],['Noah',55],['Cole',30]]],
        [270,[['Mark',50],['Liam',50],['Kyle',65],['Noah',45],['Cole',15]]],
        [145,[['Adam',15],['Josh',15],['Jake',25],['Evan',10],['Troy',35]]],
        [185,[['Mark',10],['Liam',60],['Kyle',10],['Noah',10],['Cole',45]]],
        [235,[['Devon',40],['Owen',60],['Luke',10],['Ryan',35],['Sean',20]]],
        [235,[['Adam',60],['Josh',20],['Jake',50],['Evan',45],['Troy',40]]],
        [190,[['Devon',35],['Owen',15],['Luke',15],['Ryan',20],['Sean',60]]],
        [220,[['Mark',50],['Liam',15],['Kyle',50],['Noah',55],['Cole',10]]],
      ],
      render([goal, boys], S) {
        const sum = boys.reduce((a, b) => a + b[1], 0), top = [...boys].sort((a, b) => b[1] - a[1])[0];
        return {
          promptHtml: `<p class="q-text">The bar graph shows raffle tickets sold by five boys. Total tickets to be sold was <b>${goal}</b>. Which boy or boys should be given more tickets to sell? Give a reason.</p>`,
          diagramHtml: S.barChart('RAFFLE TICKETS SOLD', 'Boy', 'Tickets Sold', boys, 70, 10),
          answer: top[0],
          solutionHtml: `<b>Model Answer (3 marks):</b> ${sum} sold, ${goal - sum} remaining. <b>${top[0]}</b> sold the most (${top[1]}), so giving ${top[0]} more tickets gives the best chance of selling all ${goal}.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 3, answerType: 'number', unit: 'marks',
      syllabusObj: [187, 189],
      variants: [
        [4,73,5], [4,70,4], [3,76,5], [4,75,4], [5,72,4], [3,74,6], [4,68,5], [4,74,5],
        [5,70,5], [3,78,5], [4,66,6], [4,77,4], [5,75,3], [3,72,7], [4,69,6], [4,76,4],
        [5,68,4], [4,78,3], [4,60,4], [4,73,2], [3,75,5], [5,74,2], [3,67,2], [4,60,7], [3,69,3], [5,60,3],
        [3,70,6], [4,58,6], [3,72,4], [5,76,3], [5,72,2], [5,59,6], [3,61,7], [5,69,4], [5,73,3], [5,69,3],
        [5,61,6], [3,73,4], [4,61,6], [3,74,2], [4,72,2], [4,71,5], [3,70,4], [3,72,6], [3,60,8], [3,79,4],
        [3,79,2], [4,74,4], [6,66,4], [3,73,5], [4,83,2], [5,58,5], [3,69,6], [3,68,3], [3,67,5], [3,65,4],
        [4,76,2], [3,60,4], [4,68,3], [4,60,5], [3,68,7],
      ],
      render([cnt, mean, inc]) {
        const ans = (cnt + 1) * (mean + inc) - cnt * mean;
        return {
          promptHtml: `<p class="q-text">Arnold&rsquo;s mean mark in ${cnt} tests is ${mean}. He wants to increase his mean by ${inc} marks. How many marks must he score in test #${cnt + 1}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marks</b> — (${cnt + 1}&times;${mean + inc}) &minus; (${cnt}&times;${mean}) = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q45) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 4, answerType: 'number', unit: 'magnets',
      syllabusObj: [31, 97, 99],
      variants: [
        [2,4,7,15], [3,5,6,12], [2,5,8,14], [4,6,5,11], [3,6,7,10], [2,4,9,13],
        [3,4,6,15], [2,6,5,12], [4,7,4,10], [3,5,8,11], [2,3,9,16], [5,8,4,9],
        [2,5,6,13], [3,7,5,12], [4,6,7,9], [2,4,11,14],
        [2,8,9,21], [4,10,10,22], [7,9,12,11], [5,9,9,20], [4,9,14,9], [2,4,7,11], [5,7,11,9], [4,6,5,7],
        [2,3,4,21], [4,5,6,10], [6,7,4,22], [7,13,10,13], [2,7,10,11], [5,6,12,17], [5,7,3,11], [2,3,14,11],
        [5,6,6,20], [6,7,6,7], [5,10,5,8], [2,8,9,10], [7,10,5,10], [6,11,8,15], [7,12,13,13], [3,8,3,21],
        [4,8,12,11], [5,7,12,7], [7,12,10,19], [5,10,3,18], [3,6,8,7], [7,9,14,12], [2,8,13,22],
        [3,9,14,22], [6,12,4,7], [6,11,7,15], [4,5,14,14], [3,7,5,15], [6,11,11,17], [3,5,10,12],
        [3,5,10,15], [5,10,13,13], [6,8,12,10], [7,11,14,10], [7,10,12,11], [4,10,10,11], [7,8,14,18],
      ],
      render([mC, sC, ex, sp]) {
        const tot = (sp + ex) * mC + sp * sC, ans = sp + ex;
        return {
          promptHtml: `<p class="q-text">Omari bought some magnets and spinners. Each magnet cost $${mC.toFixed(2)} and each spinner cost $${sC.toFixed(2)}. He bought ${ex} more magnets than spinners and spent a total of $${tot.toFixed(2)}. How many magnets did he buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} magnets</b> — Extra = $${ex * mC}; Remaining = $${tot - ex * mC}; Pairs = $${tot - ex * mC} &divide; $${mC + sC} = ${sp}; Magnets = ${sp} + ${ex} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'b', label: 'Burger(s)' }, { key: 's', label: 'Salad(s)' }],
      syllabusObj: [25, 31, 97],
      variants: [
        [4,8,24,21,3], [4,6,25,20,2], [5,8,24,20,3], [4,10,26,22,3], [6,8,25,21,4],
        [5,6,23,19,2], [4,7,28,23,1], [5,10,26,21,4], [4,9,24,20,3], [6,7,22,18,5],
        [5,8,27,22,3], [4,5,25,21,2], [6,10,24,20,4], [5,7,26,23,2], [4,8,29,24,3], [5,9,25,20,4],
        [8,11,27,23,4], [7,11,20,16,5], [5,6,32,26,1], [4,12,28,22,3], [4,5,32,25,1], [6,9,22,19,1],
        [8,11,26,18,3], [5,11,22,20,1], [5,6,21,17,1], [6,5,30,26,2], [6,9,32,25,3], [5,9,25,19,4],
        [9,6,31,26,4], [6,12,28,20,3], [6,10,26,22,5], [4,11,29,22,1], [7,10,23,18,3], [5,7,21,18,1],
        [4,12,22,16,2], [8,11,26,21,2], [8,9,29,27,7], [9,6,25,18,8], [8,10,24,21,3], [9,5,25,21,8],
        [9,6,21,17,5], [5,7,31,27,2], [7,8,35,27,5], [6,5,27,19,3], [9,7,31,27,6], [8,9,27,22,2],
        [9,8,30,23,4], [6,12,33,27,1], [4,10,28,23,1], [9,9,27,22,2], [5,5,20,16,1], [6,9,29,22,5],
        [9,11,27,22,6], [7,12,22,16,5], [6,9,24,19,1], [6,9,33,25,1], [9,6,23,19,8], [4,12,26,18,2],
        [5,12,31,27,1], [7,12,25,20,5], [7,7,27,19,4],
      ],
      render([ppl, pP, bP, sP, bur]) {
        const sal = ppl - bur, tot = ppl * pP + bur * bP + sal * sP;
        return {
          promptHtml: `<p class="q-text">A family of ${ppl} persons bought lunch from the menu: <b>Fruit Punch $${pP.toFixed(2)}</b>, <b>Burger $${bP.toFixed(2)}</b>, <b>Salads $${sP.toFixed(2)}</b>. The total bill was <b>$${tot.toFixed(2)}</b>. Each person&rsquo;s meal included a fruit punch. How many burger(s) and salad(s) were bought?</p>`,
          diagramHtml: '',
          answer: { b: bur, s: sal },
          solutionHtml: `<b>Answer: ${bur} burger(s), ${sal} salad(s)</b> — Punches = $${ppl * pP}; Remaining = $${tot - ppl * pP} for ${ppl} meals.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 4, answerType: 'number', unit: 'cm',
      syllabusObj: [39, 137],
      variants: [
        [3,4,3,12], [4,3,3,11], [2,5,3,12], [3,5,2,10], [4,4,3,12], [3,6,4,13],
        [2,4,3,14], [5,3,3,11], [3,3,2,12], [4,5,3,10], [2,6,4,12], [3,4,5,14],
        [4,6,3,11], [5,4,2,10], [3,5,4,15], [2,3,3,13],
        [5,3,3,9], [8,6,3,11], [7,2,3,15], [2,9,5,10], [3,3,6,19], [6,5,5,10], [6,3,6,13], [4,9,4,16],
        [7,4,5,17], [5,8,4,16], [5,6,6,17], [3,5,4,10], [7,3,2,7], [4,3,6,17], [8,9,6,13], [5,4,4,11],
        [2,7,4,13], [7,3,2,11], [8,7,3,10], [5,5,6,17], [8,5,5,13], [7,8,2,7], [8,6,5,11], [2,5,5,10],
        [7,5,6,19], [5,3,2,9], [4,2,5,18], [8,5,6,15], [5,2,6,15], [3,8,6,17], [6,2,3,9], [8,8,6,17],
        [3,4,2,10], [2,5,4,14], [6,9,5,14], [7,3,5,10], [6,5,4,15], [2,2,4,16], [8,3,5,17], [3,8,4,10],
        [5,2,3,15], [2,4,3,11], [8,5,5,11], [5,2,5,17], [7,7,2,12],
      ],
      render([cw, gap, sc, ec]) {
        const f3 = 3 * cw + 2 * gap, nC = ec - sc + 1, nG = ec - sc, ans = nC * cw + nG * gap;
        return {
          promptHtml: `<p class="q-text">Identical rectangular cards (width ${cw} cm each) are placed equally spaced on a line. The total distance from the 1st card to the 3rd card is ${f3} cm. What is the total distance from card #${sc} to card #${ec}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Gap = (${f3} &minus; ${3 * cw}) &divide; 2 = ${gap} cm. ${nC} cards + ${nG} gaps = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Cubes' }, { key: 'b', label: '(b) Steps' }],
      syllabusObj: [41, 119, 120],
      variants: [
        [3,6,9], [3,5,8], [2,6,10], [4,5,8], [3,7,10], [2,7,9], [4,6,9], [3,6,8],
        [2,5,8], [4,5,7], [3,8,10], [2,8,11], [3,5,7], [4,6,8], [2,6,9], [3,7,9],
        [6,6,9], [2,5,12], [6,8,11], [7,7,8], [6,11,14], [6,8,12], [6,8,7], [6,9,10], [5,8,13], [5,9,14],
        [3,6,14], [7,7,12], [3,11,10], [7,11,12], [4,9,12], [6,7,11], [3,10,12], [3,9,13], [3,7,12],
        [6,7,8], [3,9,8], [2,5,6], [4,8,14], [6,7,6], [3,7,8], [4,8,11], [7,10,8], [6,7,14], [2,8,6],
        [4,9,7], [5,8,7], [5,11,14], [4,11,13], [7,5,12], [7,8,10], [2,9,10], [2,5,7], [5,7,9], [7,7,13],
        [3,5,12], [5,9,7], [4,5,13], [7,5,7], [7,10,11], [6,5,12],
      ],
      render([wc, sa, sb]) {
        const ansA = wc * ((sa * (sa + 1)) / 2), cubesB = wc * ((sb * (sb + 1)) / 2);
        return {
          promptHtml: `<p class="q-text">Cubes are used to build staircases that are ${wc} cubes wide (1 step = ${wc}, 2 steps = ${wc * 3}, 3 steps = ${wc * 6}, 4 steps = ${wc * 10} cubes).<br>(a) How many cubes are needed for ${sa} steps?<br>(b) How many steps can be built with ${cubesB} cubes?</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: sb },
          solutionHtml: `<b>Answer: (a) ${ansA} cubes, (b) ${sb} steps</b> — Formula: ${wc} &times; (1 + 2 + &hellip; + n).`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'm', label: 'Maya gives', unit: 'stickers' }, { key: 'r', label: 'Rene gives', unit: 'stickers' }],
      syllabusObj: [186, 189],
      variants: [
        [285,350,175], [240,300,150], [260,310,150], [320,390,190], [215,275,140],
        [290,340,180], [250,320,150], [305,365,200], [230,295,135], [275,335,170],
        [310,380,210], [220,280,130], [265,345,170], [295,355,190], [245,315,160], [330,400,200],
        [305,345,190], [405,365,280], [320,315,160], [255,220,95], [305,345,145], [400,405,245],
        [375,395,205], [305,340,135], [215,210,85], [325,340,250], [200,220,60], [320,340,120],
        [250,240,65], [290,240,145], [410,385,240], [365,400,270], [380,340,225], [355,365,180],
        [330,315,210], [400,360,245], [295,320,195], [240,280,110], [335,325,195], [240,245,145],
        [210,235,65], [410,375,250], [215,275,125], [340,380,135], [255,270,165], [260,300,130],
        [335,355,285], [275,340,120], [315,310,200], [250,280,100], [315,295,185], [355,420,215],
        [340,310,190], [355,370,220], [215,255,115], [205,210,110], [230,220,105], [235,295,115],
        [285,305,190], [410,375,265], [315,375,150],
      ],
      render([maya, rene, zara]) {
        const avg = (maya + rene + zara) / 3, m = maya - avg, r = rene - avg;
        return {
          promptHtml: `<p class="q-text">Maya has ${maya} stickers, Rene has ${rene} stickers and Zara has ${zara} stickers. How many stickers must Rene and Maya give to Zara so that the 3 girls will have the same number of stickers?</p>`,
          diagramHtml: '',
          answer: { m, r },
          solutionHtml: `<b>Answer: Maya gives ${m}, Rene gives ${r}</b> — Equal share = (${maya}+${rene}+${zara}) &divide; 3 = ${avg}.`,
        };
      },
    },
  ],
};
