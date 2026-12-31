/**
 * ============================================================================
 * T&T SEA 2018 Mathematics (04234011/T&T SEA 2018) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2018,
  code: '04234011/T&T SEA 2018',
  title: 'T&T SEA 2018 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [[2,3,4,1,6],0], [[5,8,2,4,9],1], [[7,4,6,3,1],2], [[3,9,1,8,5],0],
        [[6,2,5,7,4],3], [[8,1,9,4,2],1], [[4,7,3,6,8],2], [[9,5,2,1,7],0],
        [[1,6,8,3,5],1], [[5,3,7,9,2],2], [[7,8,4,2,6],3], [[6,4,1,5,9],0],
        [[2,9,6,8,3],1], [[8,7,5,4,1],2], [[4,2,9,7,3],0], [[3,5,8,6,4],3],
        [[1,7,3,9,6],3], [[4,5,1,8,6],3], [[4,8,7,5,2],3], [[7,5,6,4,9],3],
        [[1,3,2,7,8],3], [[2,4,1,8,7],1], [[9,5,6,3,4],0], [[9,3,1,2,5],0],
        [[8,6,2,3,1],2], [[6,3,5,7,9],1], [[6,2,5,9,8],2], [[7,3,2,1,6],2],
        [[1,3,8,2,6],1], [[9,3,2,1,5],3], [[2,1,9,7,6],3], [[9,3,2,7,4],0],
        [[3,6,5,2,4],0], [[6,1,8,7,2],1], [[8,5,1,3,4],3], [[5,2,4,9,1],1],
        [[7,2,4,6,1],1], [[1,2,9,3,6],1], [[6,4,8,2,7],1], [[6,5,8,7,2],1],
        [[7,3,6,5,4],1], [[9,4,6,3,1],2], [[5,1,8,6,7],2], [[7,2,1,5,9],1],
        [[7,8,6,5,9],2], [[7,9,4,3,6],1], [[4,8,6,9,7],2], [[1,6,2,4,9],1],
        [[8,2,1,7,4],1], [[6,5,2,1,7],2], [[3,6,4,8,2],0], [[3,1,8,5,2],3],
        [[8,2,9,3,5],3], [[2,7,1,4,5],0], [[3,4,6,9,2],1], [[8,2,9,1,3],2],
        [[7,4,6,2,1],2], [[8,5,1,4,2],3], [[3,8,4,2,5],3], [[4,9,5,8,2],1],
        [[4,9,8,6,2],2],
      ],
      render([digits, uIdx]) {
        const mults = [10000, 1000, 100, 10, 1];
        const ans = digits[uIdx] * mults[uIdx];
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const disp = digits.map((d, i) => {
          const sp = i === 1 ? '&nbsp;' : '';
          const tok = i === uIdx ? `<b class="u-digit">${d}</b>` : `${d}`;
          return tok + sp;
        }).join('');
        return {
          promptHtml: `<p class="q-text">State the value of the underlined digit in the number below.</p>
            <p class="q-text" style="text-align:center;font-size:18px;letter-spacing:1px;margin:10px 0;">${disp}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The underlined digit <b>${digits[uIdx]}</b> is in the ${fmt(mults[uIdx])}s place, so its value is ${digits[uIdx]} &times; ${fmt(mults[uIdx])} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [44, 90],
      variants: [
        [10,[1,3,5,7,9]],
        [10,[0,2,4]],
        [10,[0,1,3,5,7,8,9]],
        [10,[1,2,4,6]],
        [10,[0,2,3,5,7,9]],
        [10,[0,1,2,4,5,6,8,9]],
        [10,[2,7]],
        [10,[0,1,2,3,4,5,6,7,8]],
        [5,[0,2]],
        [5,[1,2,4]],
        [5,[0,1,3,4]],
        [5,[2]],
        [8,[0,3]],
        [8,[1,2,4,5,6,7]],
        [20,[0,2,4,6,8,10,12]],
        [20,[1,3,5,7,9,11,13,15,17]],
        [8,[0,4]],
        [20,[0,2,3,4,5,6,7,10,11,12,13,14,15,16,18,19]],
        [20,[1,2,3,4,7,10,11,12,13,14,15,17,18]],
        [5,[1,2]],
        [8,[0,3,4,5,6,7]],
        [10,[1,3,6,9]],
        [5,[2,4]],
        [8,[0,4,5,6]],
        [5,[0,1,2,4]],
        [20,[0,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,19]],
        [20,[0,1,2,3,4,5,6,7,8,9,10,12,13,14,15,17,18,19]],
        [10,[0,1,2,3,4,7,8,9]],
        [10,[1,8]],
        [5,[2,3,4]],
        [5,[1]],
        [5,[0,2,3]],
        [10,[0,1,2]],
        [8,[2,6]],
        [8,[0,1,4,5]],
        [8,[0,1,2,3]],
        [8,[0,1,2,3,5,6]],
        [8,[1,3,4,5,6,7]],
        [10,[0,2,4,5,6,8,9]],
        [8,[0,1,3,4,5,7]],
        [8,[1,3]],
        [10,[0,1,8]],
        [20,[1,3,4,5,6,7,9,10,11,12,13,15,16,18]],
        [5,[0,2,3,4]],
        [20,[0,1,2,3,5,6,7,8,9,10,12,13,14,15,17,18,19]],
        [10,[3,9]],
        [8,[0,1,2,4,6,7]],
        [20,[0,1,4,8,9,10,11,14,15,18]],
        [8,[1,2,5,7]],
        [8,[1,2,6,7]],
        [10,[0,3,4,5,6,7,8,9]],
        [8,[0,2,3,5,6,7]],
        [20,[3,8,14]],
        [20,[2,3,5,6,8,11,12,13,15,17,18,19]],
        [10,[3,4,6,7,9]],
        [5,[4]],
        [8,[2,7]],
        [8,[4,7]],
        [8,[2,3,5,7]],
        [8,[0,1,2,3,6,7]],
        [10,[0,1,2,3,4,7,9]],
      ],
      render([total, shadedIdx]) {
        const w = 280, x0 = 16, segW = w / total;
        const wave = (x) => 34 + 14 * Math.sin(((x - x0) / w) * 2 * Math.PI - Math.PI / 2);
        const h = 30;
        let paths = '';
        for (let i = 0; i < total; i++) {
          const xa = x0 + i * segW, xb = x0 + (i + 1) * segW, xm = (xa + xb) / 2;
          const ya = wave(xa), ym = wave(xm), yb = wave(xb);
          const isSh = shadedIdx.includes(i);
          const d = `M${xa.toFixed(1)},${ya.toFixed(1)} Q${xm.toFixed(1)},${ym.toFixed(1)} ${xb.toFixed(1)},${yb.toFixed(1)} L${xb.toFixed(1)},${(yb + h).toFixed(1)} Q${xm.toFixed(1)},${(ym + h).toFixed(1)} ${xa.toFixed(1)},${(ya + h).toFixed(1)} Z`;
          paths += `<path d="${d}" fill="${isSh ? 'url(#q2-hatch)' : '#fff'}" stroke="#111" stroke-width="1.2"/>`;
        }
        const ans = (shadedIdx.length / total) * 100;
        return {
          promptHtml: '<p class="q-text">What percentage of the shape below is shaded?</p>',
          diagramHtml: `<svg viewBox="0 0 312 96" width="300" height="92" aria-label="Wavy shaded ribbon">
            <defs><pattern id="q2-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#e5e7eb"/><line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1.4"/>
            </pattern></defs>
            ${paths}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${shadedIdx.length} out of ${total} equal parts are shaded: (${shadedIdx.length}/${total}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        ["Subtract",3,"Multiply",6,54], ["Subtract",5,"Multiply",4,36],
        ["Add",4,"Multiply",5,65], ["Subtract",7,"Multiply",8,72],
        ["Add",6,"Multiply",3,45], ["Subtract",4,"Multiply",9,63],
        ["Add",8,"Multiply",7,98], ["Subtract",9,"Multiply",5,55],
        ["Add",5,"Multiply",6,78], ["Subtract",6,"Multiply",7,56],
        ["Add",3,"Multiply",8,96], ["Subtract",8,"Multiply",4,48],
        ["Add",7,"Multiply",9,108], ["Subtract",2,"Multiply",11,99],
        ["Add",9,"Multiply",4,84], ["Subtract",5,"Multiply",12,84],
        ["Subtract",8,"Multiply",9,72], ["Add",8,"Multiply",4,44],
        ["Add",4,"Multiply",11,143], ["Subtract",4,"Multiply",10,130],
        ["Subtract",9,"Multiply",6,30], ["Add",9,"Multiply",9,117],
        ["Subtract",12,"Multiply",3,39], ["Subtract",3,"Multiply",9,144],
        ["Add",7,"Multiply",4,64], ["Add",2,"Multiply",5,35],
        ["Subtract",12,"Multiply",4,60], ["Add",2,"Multiply",6,42],
        ["Subtract",2,"Multiply",3,36], ["Add",4,"Multiply",5,80],
        ["Add",11,"Multiply",5,75], ["Subtract",9,"Multiply",7,63],
        ["Add",7,"Multiply",7,77], ["Subtract",4,"Multiply",7,84],
        ["Add",4,"Multiply",6,96], ["Subtract",2,"Multiply",7,77],
        ["Subtract",2,"Multiply",11,143], ["Subtract",2,"Multiply",5,65],
        ["Subtract",9,"Multiply",4,48], ["Subtract",3,"Multiply",10,90],
        ["Add",2,"Multiply",9,54], ["Add",4,"Multiply",8,112],
        ["Subtract",12,"Multiply",3,48], ["Subtract",6,"Multiply",6,90],
        ["Subtract",6,"Multiply",9,135], ["Subtract",5,"Multiply",7,98],
        ["Subtract",5,"Multiply",7,112], ["Subtract",4,"Multiply",5,80],
        ["Add",4,"Multiply",9,135], ["Add",2,"Multiply",4,40],
        ["Subtract",3,"Multiply",10,140], ["Add",5,"Multiply",8,128],
        ["Subtract",3,"Multiply",8,112], ["Subtract",6,"Multiply",3,39],
        ["Add",12,"Multiply",8,136], ["Subtract",10,"Multiply",8,64],
        ["Add",3,"Multiply",12,108], ["Subtract",8,"Multiply",4,32],
        ["Add",8,"Multiply",7,91], ["Subtract",8,"Multiply",12,108],
        ["Subtract",10,"Multiply",9,81],
      ],
      render([op1, n1, op2, n2, out]) {
        const mid = out / n2;
        const ans = op1 === 'Subtract' ? mid + n1 : mid - n1;
        return {
          promptHtml: '<p class="q-text">What number must be placed in the circle to give the result shown?</p>',
          diagramHtml: `<svg viewBox="0 0 180 185" width="170" height="175" aria-label="Number machine flowchart">
            <defs><marker id="q3-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker></defs>
            <circle cx="90" cy="22" r="17" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="90" y1="39" x2="90" y2="54" stroke="#111" stroke-width="1.4" marker-end="url(#q3-arr)"/>
            <rect x="40" y="56" width="100" height="24" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${op1} ${n1}</text>
            <line x1="90" y1="80" x2="90" y2="95" stroke="#111" stroke-width="1.4" marker-end="url(#q3-arr)"/>
            <polygon points="34,97 146,97 90,141" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${op2}</text>
            <text x="90" y="126" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">by ${n2}</text>
            <line x1="90" y1="141" x2="90" y2="155" stroke="#111" stroke-width="1.4" marker-end="url(#q3-arr)"/>
            <rect x="72" y="157" width="36" height="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="173" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${out}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: ${out} &divide; ${n2} = ${mid}, then ${mid} ${op1 === 'Subtract' ? '+' : '&minus;'} ${n1} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ["nine hundred and five thousand, four hundred and twelve",905412],
        ["seven hundred and four thousand, two hundred and eighteen",704218],
        ["six hundred and twelve thousand, three hundred and five",612305],
        ["four hundred and eight thousand, nine hundred and forty",408940],
        ["eight hundred and thirty thousand, one hundred and seven",830107],
        ["five hundred and two thousand, six hundred and nineteen",502619],
        ["three hundred and fifteen thousand, eight hundred and four",315804],
        ["two hundred and nine thousand, five hundred and thirty-six",209536],
        ["nine hundred and forty thousand, seven hundred and eleven",940711],
        ["one hundred and six thousand, four hundred and eighty-two",106482],
        ["seven hundred and eighty thousand, nine hundred and three",780903],
        ["four hundred and fifty-two thousand, one hundred and six",452106],
        ["six hundred and seven thousand, eight hundred and fifteen",607815],
        ["eight hundred and one thousand, two hundred and ninety",801290],
        ["three hundred and sixty thousand, four hundred and nine",360409],
        ["five hundred and ninety thousand, seven hundred and fourteen",590714],
        ["eight hundred and thirty-nine thousand, seven hundred and forty-nine",839749],
        ["three hundred and eighty-two thousand, eight hundred and seventy-nine",382879],
        ["four hundred and forty-four thousand, eight hundred and forty-seven",444847],
        ["two hundred and sixteen thousand, eight hundred and three",216803],
        ["six hundred and forty-five thousand, eight hundred and seventy-six",645876],
        ["two hundred and seven thousand, eight hundred and twenty-eight",207828],
        ["five hundred and thirty-two thousand, one hundred and seventy-four",532174],
        ["seven hundred and twenty-three thousand, eight hundred and twenty-nine",723829],
        ["two hundred and fifty-one thousand, eight hundred and ninety-nine",251899],
        ["three hundred and forty-seven thousand, nine hundred and fifty-three",347953],
        ["one hundred and sixty-two thousand, five hundred and forty",162540],
        ["six hundred and fifty-six thousand, nine hundred and fourteen",656914],
        ["nine hundred and eighty-six thousand, six hundred and fourteen",986614],
        ["four hundred and sixty-two thousand, two hundred and twenty-eight",462228],
        ["three hundred and seventy thousand, six hundred and eighty-four",370684],
        ["four hundred and thirty-four thousand, five hundred and seventy-six",434576],
        ["six hundred and sixty thousand, two hundred and forty-three",660243],
        ["eight hundred and twelve thousand, eight hundred and four",812804],
        ["four hundred and ten thousand, two hundred and twenty-three",410223],
        ["six hundred and sixty-four thousand, one hundred and fifty-nine",664159],
        ["three hundred and twenty-one thousand, four hundred and two",321402],
        ["six hundred and forty-three thousand, one hundred and thirty-eight",643138],
        ["one hundred and nine thousand, five hundred and eighty-three",109583],
        ["five hundred and ninety-three thousand, seven hundred and twenty-four",593724],
        ["nine hundred and eighty-six thousand, five hundred and thirty-one",986531],
        ["five hundred and eighty-six thousand, two hundred and ninety-seven",586297],
        ["eight hundred and seventy-seven thousand, three hundred and forty-four",877344],
        ["three hundred and thirty-five thousand, three hundred and fifty-three",335353],
        ["four hundred and thirty-one thousand, nine hundred and fourteen",431914],
        ["two hundred and sixty-two thousand, nine hundred and nineteen",262919],
        ["three hundred and six thousand, two hundred and ninety-nine",306299],
        ["six hundred and twenty-eight thousand, nine hundred and forty-one",628941],
        ["three hundred and seventy-eight thousand, seven hundred and eighty-eight",378788],
        ["eight hundred and forty-nine thousand, four hundred and seventy-eight",849478],
        ["one hundred and thirty-four thousand, five hundred and sixty-two",134562],
        ["five hundred and eight thousand, six hundred and four",508604],
        ["three hundred and sixty-four thousand, five hundred and fifty-four",364554],
        ["three hundred and four thousand, three hundred and seventy-one",304371],
        ["nine hundred and four thousand, one hundred and two",904102],
        ["three hundred and ninety thousand, seven hundred",390700],
        ["four hundred and twenty-nine thousand, two hundred and fourteen",429214],
        ["seven hundred and thirty-three thousand, eight hundred and seven",733807],
        ["seven hundred and thirty-eight thousand, six hundred and forty-five",738645],
        ["one hundred and thirty-six thousand, five hundred and seven",136507],
        ["five hundred and forty-five thousand, seven hundred and sixteen",545716],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral that represents ${words}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Thousands period + ones period = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number', requireMixed: true,
      syllabusObj: [50],
      variants: [
        [22,5], [27,4], [31,6], [19,3],
        [37,8], [29,7], [43,5], [25,4],
        [41,6], [35,8], [26,7], [38,9],
        [34,5], [23,3], [47,8], [50,9],
        [55,6], [34,7], [29,8], [65,7],
        [54,7], [60,7], [49,8], [66,7],
        [19,8], [29,6], [53,12], [17,4],
        [21,8], [54,11], [20,3], [29,12],
        [67,8], [25,3], [47,12], [41,12],
        [29,9], [28,3], [32,9], [80,9],
        [17,7], [78,11], [55,7], [53,6],
        [49,5], [49,6], [32,5], [69,10],
        [47,5], [22,3], [31,5], [88,9],
        [46,11], [44,9], [89,9], [33,8],
        [63,10], [25,7], [37,6], [47,6],
        [40,11],
      ],
      render([num, den], S) {
        const w = Math.floor(num / den), r = num % den;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(num, den)} as a mixed number.</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${r}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${w} ${r}/${den}</b> — ${num} &divide; ${den} = ${w} remainder ${r}, giving <b>${w} ${r}/${den}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [6],
      variants: [
        [3165,3651,3561,3156], [4287,4872,4782,4278], [5149,5941,5491,5194], [2638,2863,2683,2368],
        [6314,6431,6143,6341], [7253,7532,7325,7235], [8419,8914,8491,8149], [1954,1495,1945,1594],
        [3728,3827,3287,3782], [4615,4561,4651,4165], [5832,5382,5823,5283], [6924,6492,6942,6294],
        [7461,7641,7416,7164], [8357,8753,8537,8375], [9246,9642,9462,9264], [2574,2745,2547,2475],
        [8165,8156,8651,8516], [5398,5938,5893,5983], [3921,3912,3291,3192], [4819,4918,4981,4891],
        [8324,8234,8432,8342], [5419,5914,5149,5194], [3796,3697,3769,3976], [9514,9451,9415,9541],
        [9361,9316,9163,9631], [2493,2943,2394,2349], [5732,5372,5237,5327], [6124,6421,6214,6241],
        [1326,1236,1623,1632], [1762,1276,1726,1672], [8123,8213,8321,8132], [7853,7358,7538,7385],
        [5723,5327,5372,5273], [9784,9748,9478,9487], [5827,5728,5287,5278], [9425,9542,9524,9245],
        [7825,7258,7582,7528], [2168,2618,2816,2681], [6497,6479,6947,6974], [1345,1534,1543,1354],
        [7236,7362,7326,7623], [9753,9357,9537,9375], [5184,5148,5481,5814], [1845,1854,1584,1458],
        [5437,5734,5374,5347], [7631,7163,7613,7316], [1692,1269,1926,1629], [2893,2938,2983,2389],
        [5921,5129,5192,5219], [7864,7468,7648,7486], [9483,9843,9438,9834], [7581,7185,7158,7518],
        [5261,5612,5621,5216], [9371,9137,9317,9713], [1275,1572,1725,1527], [5312,5321,5132,5123],
        [7584,7854,7458,7548], [8576,8756,8675,8567], [4186,4168,4681,4618], [1362,1632,1236,1263],
        [2913,2319,2931,2193],
      ],
      render(nums) {
        const sorted = [...nums].sort((a, b) => a - b);
        const re = new RegExp('^' + sorted.join('[\\s,;<]+') + '$');
        return {
          promptHtml: `<p class="q-text">Arrange the numbers below in ascending order.</p>
            <p class="q-text" style="text-align:center;font-size:16px;letter-spacing:0.5px;margin:8px 0;">${nums.join('&emsp;&emsp;')}</p>`,
          diagramHtml: '',
          answer: [re],
          sampleText: sorted.join(', '),
          solutionHtml: `<b>Answer: ${sorted.join(', ')}</b> — Compare digits from left to right (thousands, hundreds, tens, ones) from smallest to largest.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [82],
      variants: [
        [4.75,2.16], [5.84,3.27], [6.49,2.85], [3.68,4.57],
        [7.36,1.89], [8.54,2.68], [2.95,6.48], [9.17,3.94],
        [5.63,4.78], [3.89,5.46], [6.72,3.59], [4.48,7.85],
        [8.27,4.96], [7.65,2.47], [3.54,8.79], [6.93,5.28],
        [2.39,2.93], [2.69,1.93], [6.09,4.86], [6.19,8.79],
        [3.28,7.57], [8.79,4.75], [4.98,1.95], [1.89,1.51],
        [7.47,7.57], [8.08,7.36], [3.82,1.28], [1.35,1.57],
        [6.12,1.29], [8.56,2.54], [6.84,9.47], [4.94,4.19],
        [7.79,2.08], [7.59,8.35], [9.77,1.17], [6.58,4.85],
        [9.43,3.79], [8.49,7.26], [6.08,3.43], [7.14,9.26],
        [7.84,9.86], [5.38,3.98], [5.87,1.88], [2.45,9.76],
        [9.46,7.96], [7.48,1.52], [4.68,8.54], [2.96,8.37],
        [4.67,5.63], [6.84,8.07], [2.79,5.27], [9.94,5.99],
        [6.29,9.01], [7.59,1.23], [5.36,7.95], [7.57,9.16],
        [3.26,6.68], [9.66,1.67], [1.59,7.87], [2.88,6.87],
        [1.64,2.08],
      ],
      render([a, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Add ${a.toFixed(2)} and ${b.toFixed(2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — Align decimal points: ${a.toFixed(2)} + ${b.toFixed(2)} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'small squares',
      syllabusObj: [44, 45],
      variants: [
        [2,2,2,4,4], [2,2,1,4,4], [2,2,3,4,4], [1,4,1,3,4],
        [1,3,1,3,4], [1,3,2,3,4], [2,3,1,3,4], [2,3,5,3,4],
        [1,5,2,3,5], [1,5,3,4,5], [2,4,3,4,4], [2,4,5,4,4],
        [2,5,3,4,5], [2,5,7,4,5], [1,4,3,4,5], [2,3,2,3,5],
        [4,2,4,4,5], [2,4,2,4,3], [2,5,2,5,5], [2,2,3,4,5],
        [2,2,3,2,4], [3,2,4,3,5], [4,3,3,5,4], [1,5,2,5,4],
        [3,4,3,4,5], [3,4,3,4,4], [2,2,3,4,2], [4,2,4,2,5],
        [4,3,9,5,4], [2,2,1,4,2], [2,3,2,3,3], [1,4,3,4,4],
        [2,5,5,4,3], [3,3,3,3,4], [2,4,2,5,4], [1,3,1,3,5],
        [1,4,1,5,4], [1,5,1,2,5], [2,3,4,3,4], [1,5,3,5,3],
        [2,2,2,5,2], [2,5,5,5,4], [3,4,6,4,4], [2,5,4,5,5],
        [1,4,2,2,3], [2,5,6,5,4], [2,3,4,3,3], [2,2,3,5,4],
        [2,5,8,5,3], [2,4,4,5,2], [2,2,2,4,3], [2,2,2,4,2],
        [4,3,9,4,5], [2,5,9,4,5], [2,5,4,4,5], [1,4,3,4,3],
        [4,2,4,4,4], [1,5,2,4,5], [2,5,2,3,5], [2,4,6,5,4],
        [1,4,2,4,3],
      ],
      render([r1, c1, sh1, r2, c2]) {
        const tot1 = r1 * c1, tot2 = r2 * c2;
        const ans = Math.round((1 - sh1 / tot1) * tot2);
        const drawSq = (rows, cols, shCount, ox) => {
          const sz = 68, cw = sz / cols, ch = sz / rows;
          let g = '';
          let k = 0;
          for (let c = cols - 1; c >= 0; c--) {
            for (let r = 0; r < rows; r++) {
              const fill = k < shCount ? 'url(#q8-hatch)' : '#fff';
              g += `<rect x="${(ox + c * cw).toFixed(1)}" y="${(10 + r * ch).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${fill}" stroke="#111" stroke-width="1.15"/>`;
              k++;
            }
          }
          return g;
        };
        return {
          promptHtml: '<p class="q-text">Shade the fraction of the second shape to complete the statement below. <i>(Enter how many small squares must be shaded.)</i></p>',
          diagramHtml: `<svg viewBox="0 0 300 88" width="290" height="86" aria-label="Fraction addition diagram">
            <defs><pattern id="q8-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#e5e7eb"/><line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1.3"/>
            </pattern></defs>
            ${drawSq(r1, c1, sh1, 10)}
            <text x="95" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="20" font-weight="700">+</text>
            ${drawSq(r2, c2, 0, 114)}
            <text x="199" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="20" font-weight="700">=</text>
            <rect x="218" y="10" width="68" height="68" fill="url(#q8-hatch)" stroke="#111" stroke-width="1.3"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} small squares</b> — The first shape has ${sh1}/${tot1} shaded, so we need 1 &minus; ${sh1}/${tot1} = ${tot1 - sh1}/${tot1} = ${ans}/${tot2}, which is <b>${ans}</b> of the ${tot2} small squares.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [7,15], [3,45], [10,20], [2,35],
        [8,50], [4,10], [11,25], [6,40],
        [1,55], [9,5], [5,30], [12,15],
        [3,20], [10,45], [8,10], [6,25],
        [2,10], [11,5], [6,10], [10,25],
        [4,50], [11,35], [9,55], [9,40],
        [8,45], [4,25], [8,40], [12,55],
        [11,10], [3,15], [10,30], [7,40],
        [1,50], [7,35], [5,5], [1,35],
        [1,25], [8,15], [10,50], [5,10],
        [11,45], [4,35], [6,30], [9,35],
        [9,20], [2,55], [7,20], [3,10],
        [9,30], [2,20], [6,45], [6,15],
        [7,55], [12,5], [1,20], [11,20],
        [2,5], [3,35], [9,50], [8,55],
        [5,20],
      ],
      render([h, m], S) {
        const mm = String(m).padStart(2, '0');
        const hh = String(h).padStart(2, '0');
        const nextH = (h % 12) + 1;
        const accepts = [`${h}:${mm}`, `${hh}:${mm}`, `${h}.${mm}`, `${hh}.${mm}`, `${m} minutes past ${h}`, `${m} mins past ${h}`, `${m} past ${h}`];
        if (m === 15) accepts.push(`quarter past ${h}`, `a quarter past ${h}`);
        if (m === 30) accepts.push(`half past ${h}`);
        if (m === 45) accepts.push(`quarter to ${nextH}`, `a quarter to ${nextH}`, `15 minutes to ${nextH}`);
        if (m > 30) accepts.push(`${60 - m} minutes to ${nextH}`, `${60 - m} to ${nextH}`);
        return {
          promptHtml: '<p class="q-text">Write the time shown on the clock below.</p>',
          diagramHtml: S.analogClock(h, m),
          answer: accepts,
          solutionHtml: `<b>Answer: ${h}:${mm}</b> — The hour hand is past ${h} and the minute hand points to ${m === 0 ? 12 : m / 5} (${mm} minutes), so the time is <b>${h}:${mm}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 153],
      variants: [
        [5,5,1], [6,4,1], [7,4,1], [6,5,1],
        [8,5,1], [4,3,1], [7,5,1], [8,6,1],
        [5,4,1], [6,6,1], [7,6,1], [5,3,1],
        [8,4,1], [4,4,2], [5,4,2], [6,5,2],
        [8,3,4], [7,3,4], [5,8,1], [8,4,3],
        [5,8,4], [8,5,2], [8,8,3], [5,7,1],
        [6,4,3], [8,7,2], [3,6,3], [4,5,3],
        [5,3,2], [4,5,1], [7,8,3], [5,3,4],
        [4,6,1], [5,6,1], [4,7,1], [8,3,3],
        [6,5,4], [8,5,4], [4,5,2], [3,7,4],
        [5,6,3], [6,3,3], [4,8,3], [6,7,4],
        [7,6,4], [7,8,2], [7,4,4], [4,6,2],
        [7,7,4], [3,3,2], [6,7,1], [3,7,3],
        [5,5,3], [7,6,2], [7,4,2], [7,3,3],
        [5,5,2], [3,7,2], [4,8,4], [4,4,4],
        [8,6,2],
      ],
      render([bSq, hSq, sqCm]) {
        const cols = 10, rows = 10, cell = 22, ox = 36, oy = 12;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const ax = ox + 1 * cell, ay = oy + 1 * cell;
        const bx = ox + (1 + bSq) * cell, by = ay;
        const cx = ax, cy = oy + (1 + hSq) * cell;
        const base = bSq * sqCm, height = hSq * sqCm;
        const ans = (base * height) / 2;
        return {
          promptHtml: `<p class="q-text">In the diagram below, the length of each square is ${sqCm} cm. What is the area of triangle ABC?</p>`,
          diagramHtml: `<svg viewBox="0 0 272 256" width="256" height="240" aria-label="Triangle ABC on centimetre grid">
            ${g}
            <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="rgba(148,163,184,0.18)" stroke="#111" stroke-width="2.2"/>
            <text x="${ax - 11}" y="${ay - 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${bx + 4}" y="${by - 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <text x="${cx - 12}" y="${cy + 14}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
            <text x="${ox - 6}" y="${oy + (rows - 0.3) * cell}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${sqCm} cm</text>
            <text x="${ox + 0.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${sqCm} cm</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Base AB = ${bSq} &times; ${sqCm} = ${base} cm; Height AC = ${hSq} &times; ${sqCm} = ${height} cm; Area = &frac12; &times; ${base} &times; ${height} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [12,12.5,17], [10,11,14.5], [14,14.5,18], [8,9.5,13.5],
        [5,5.5,10], [11,12,16.5], [15,15.5,20.5], [7,8.5,12],
        [9,9.5,14.5], [13,14,17.5], [6,6.5,11.5], [16,17.5,21],
        [4,4.5,9.5], [12,13.5,17.5], [10,10.5,15], [14,15,19.5],
        [13,15,17.5], [17,18,20.5], [16,16.5,19.5], [19,19.5,22.5],
        [19,20,24], [11,12,14.5], [12,13.5,16.5], [4,6,9.5],
        [1,2.5,5], [4,5,7.5], [14,15.5,17.5], [3,3.5,6],
        [1,2.5,5.5], [6,8,10], [11,13,16.5], [18,19.5,23],
        [2,2.5,7.5], [18,18.5,23], [19,20,24.5], [9,9.5,11.5],
        [6,7,10], [17,18.5,22.5], [17,18,21], [19,21,24.5],
        [20,20.5,22.5], [18,19,22.5], [12,14,16], [11,13,16],
        [12,13,16.5], [20,20.5,25], [7,7.5,10], [1,1.5,4],
        [5,7,10], [4,5,7], [15,15.5,18], [3,5,8],
        [3,3.5,5.5], [2,3,6.5], [17,17.5,20.5], [7,8,12],
        [6,7.5,10], [2,2.5,5], [19,20.5,24], [20,22,25.5],
        [7,7.5,12.5],
      ],
      render([startCm, eStart, eEnd]) {
        const span = 6, ox = 24, pxPerCm = 46;
        let ticks = '', labels = '';
        for (let mm = 0; mm <= span * 10; mm++) {
          const x = ox + mm * (pxPerCm / 10);
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const y2 = isCm ? 72 : isHalf ? 68 : 64;
          ticks += `<line x1="${x.toFixed(1)}" y1="58" x2="${x.toFixed(1)}" y2="${y2}" stroke="#111" stroke-width="${isCm ? 1.25 : 0.85}"/>`;
          if (isCm) labels += `<text x="${x.toFixed(1)}" y="85" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${startCm + mm / 10}</text>`;
        }
        const ex1 = ox + (eStart - startCm) * pxPerCm;
        const ex2 = ox + (eEnd - startCm) * pxPerCm;
        const ans = Number((eEnd - eStart).toFixed(1));
        return {
          promptHtml: '<p class="q-text">What is the length of the eraser?</p>',
          diagramHtml: `<svg viewBox="0 0 326 112" width="316" height="108" aria-label="Eraser measured against centimetre ruler">
            <polygon points="${ex1.toFixed(1)},22 ${(ex1 + 8).toFixed(1)},14 ${(ex2 - 8).toFixed(1)},14 ${ex2.toFixed(1)},22" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
            <rect x="${ex1.toFixed(1)}" y="22" width="${(ex2 - ex1).toFixed(1)}" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${((ex1 + ex2) / 2).toFixed(1)}" y="41" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Eraser</text>
            <rect x="10" y="58" width="306" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${ticks}${labels}
            <text x="16" y="98" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">cm</text>
            <text x="308" y="98" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">cm</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Eraser starts at ${eStart} cm and ends at ${eEnd} cm: ${eEnd} &minus; ${eStart} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'glasses',
      syllabusObj: [156, 162],
      variants: [
        [1,1,4,125], [1,1,2,150], [2,1,4,250], [1,3,4,250],
        [2,1,2,125], [1,1,2,250], [3,1,4,250], [1,3,4,125],
        [2,1,4,150], [2,1,2,250], [1,1,5,200], [1,4,5,150],
        [2,2,5,200], [3,1,2,250], [1,3,5,200], [2,3,4,250],
        [4,1,2,250], [1,1,5,100], [3,3,5,300], [3,5,8,125],
        [1,3,5,100], [3,3,8,125], [3,1,8,125], [2,1,10,300],
        [2,4,5,100], [3,3,4,250], [4,1,5,300], [2,4,5,400],
        [4,1,4,250], [5,2,5,200], [5,1,2,250], [3,1,5,200],
        [3,3,10,300], [1,3,4,350], [2,1,2,500], [2,3,8,125],
        [3,1,2,125], [5,3,4,250], [5,3,5,400], [3,1,2,500],
        [2,3,10,100], [5,1,10,300], [1,1,2,300], [3,3,5,150],
        [3,7,8,125], [1,1,8,125], [5,3,5,350], [2,1,5,100],
        [4,1,5,150], [2,7,8,125], [4,3,4,250], [1,5,8,125],
        [3,1,2,350], [2,4,5,350], [5,1,4,350], [3,1,10,100],
        [2,7,10,150], [4,4,5,200], [5,4,5,200], [4,9,10,350],
        [1,7,8,125],
      ],
      render([w, n, d, gMl], S) {
        const jarMl = Math.round((w + n / d) * 1000);
        const ans = jarMl / gMl;
        return {
          promptHtml: '<p class="q-text">A glass and a jar are shown below. If the jar is full of water, how many glasses of water can be filled from the jar?</p>',
          diagramHtml: `<div style="display:flex;align-items:flex-end;justify-content:center;gap:28px;margin:8px 0;">
            <div style="text-align:center;">
              <div style="border:1.5px solid #111;border-radius:10px;width:96px;height:96px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14.5px;position:relative;background:#fff;">
                <div style="position:absolute;top:-8px;width:54px;height:8px;border:1.5px solid #111;background:#e5e7eb;"></div>
                <span>${S.mixed(w, n, d)} litres</span>
              </div>
              <div style="font-weight:700;margin-top:4px;">Jar</div>
            </div>
            <div style="text-align:center;">
              <svg viewBox="0 0 70 64" width="66" height="60" aria-label="Glass">
                <polygon points="8,6 62,6 54,58 16,58" fill="#fff" stroke="#111" stroke-width="1.5"/>
                <text x="35" y="30" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${gMl}</text>
                <text x="35" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">ml</text>
              </svg>
              <div style="font-weight:700;margin-top:2px;">Glass</div>
            </div>
          </div>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} glasses</b> — ${w} ${n}/${d} litres = ${jarMl} ml. Number of glasses = ${jarMl} &divide; ${gMl} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [142, 143],
      variants: [
        [4,4,7,2], [3,4,6,2], [5,4,8,2], [2,4,5,2],
        [4,4,7,3], [3,4,6,3], [5,4,8,1], [2,4,5,3],
        [3,3,7,2], [4,3,8,2], [2,3,6,2], [3,3,7,3],
        [4,3,8,3], [2,3,6,3], [4,4,7,4], [3,4,6,4],
        [7,4,10,2], [7,4,10,6], [3,3,7,5], [4,3,8,1],
        [8,4,11,5], [7,4,10,5], [7,4,10,3], [6,3,10,1],
        [7,3,11,5], [3,3,7,4], [8,4,11,3], [7,4,10,4],
        [4,3,8,6], [7,3,11,3], [5,3,9,2], [6,3,10,4],
        [6,3,10,2], [8,4,11,1], [3,3,7,6], [8,3,12,2],
        [2,3,6,5], [6,4,9,4], [6,4,9,2], [5,3,9,1],
        [6,4,9,6], [8,3,12,4], [6,4,9,5], [7,3,11,2],
        [5,3,9,6], [4,4,7,5], [6,3,10,6], [8,3,12,6],
        [7,4,10,1], [8,4,11,6], [8,3,12,1], [7,3,11,6],
        [5,4,8,4], [3,4,6,1], [4,4,7,1], [7,3,11,1],
        [7,3,11,4], [3,4,6,5], [3,4,6,6], [3,3,7,1],
        [2,4,5,5],
      ],
      render([abSq, bcSq, cdSq, sqCm]) {
        const dxSq = cdSq - abSq;
        const adSq = Math.round(Math.hypot(dxSq, bcSq));
        const ab = abSq * sqCm, bc = bcSq * sqCm, cd = cdSq * sqCm, ad = adSq * sqCm;
        const perim = ab + bc + cd + ad;
        const cols = cdSq + 2, rows = bcSq + 3, cell = 24, ox = 36, oy = 12;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const dx = ox + 1 * cell, dy = oy + (1 + bcSq) * cell;
        const ax = ox + (1 + dxSq) * cell, ay = oy + 1 * cell;
        const bx = ox + (1 + cdSq) * cell, by = ay;
        const cx = bx, cy = dy;
        return {
          promptHtml: `<p class="q-text">In the diagram below, the length of each square is ${sqCm} cm. The perimeter of the shape is ${perim} cm. What is the length of the side AD?</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox + cols * cell + 16} ${oy + rows * cell + 24}" width="290" height="215" aria-label="Trapezium ABCD on grid">
            ${g}
            <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy} ${dx},${dy}" fill="rgba(148,163,184,0.14)" stroke="#111" stroke-width="2.1"/>
            <text x="${ax - 12}" y="${ay - 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${bx + 4}" y="${by - 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <text x="${cx + 4}" y="${cy + 14}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
            <text x="${dx - 13}" y="${dy + 14}" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
            <text x="${ox - 6}" y="${oy + (rows - 0.3) * cell}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${sqCm} cm</text>
            <text x="${ox + 0.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${sqCm} cm</text>
          </svg>`,
          answer: ad,
          solutionHtml: `<b>Answer: ${ad} cm</b> — AB = ${ab} cm, BC = ${bc} cm, CD = ${cd} cm. Sum of known sides = ${ab + bc + cd} cm. AD = ${perim} &minus; ${ab + bc + cd} = <b>${ad} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [165, 167],
      variants: [
        [1100,1500], [800,1400], [950,1350], [1200,1700],
        [750,1250], [1300,2100], [600,1100], [1400,2000],
        [850,1550], [1050,1650], [900,1800], [1150,1750],
        [700,1300], [1250,1950], [1500,2300], [650,1450],
        [1200,2400], [400,1400], [1600,2100], [1100,2500],
        [1450,2550], [1600,1800], [1500,2400], [1850,3250],
        [1550,2650], [600,900], [1150,2050], [450,1650],
        [1800,2500], [600,1400], [1100,1300], [400,1200],
        [1450,1950], [1750,3250], [850,1850], [950,1850],
        [1100,2600], [450,1350], [1650,2750], [850,1050],
        [1950,2950], [1000,2400], [1400,1900], [400,1100],
        [1300,1700], [1800,3000], [400,1000], [1050,1750],
        [1550,2150], [1550,1750], [1000,2300], [1550,2950],
        [1000,1700], [550,1550], [800,2000], [650,1050],
        [1800,2200], [750,1850], [1250,2050], [450,1250],
        [1900,3400],
      ],
      render([lMass, rMass]) {
        const diff = rMass - lMass, ans = diff / 2, bal = (lMass + rMass) / 2;
        return {
          promptHtml: '<p class="q-text">How many grams must be removed from <b>R</b> and placed on <b>L</b>, to balance the scale?</p>',
          diagramHtml: `<svg viewBox="0 0 320 132" width="300" height="124" aria-label="Tilted balance scale">
            <polygon points="160,84 138,120 182,120" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/>
            <g transform="rotate(9 160 84)">
              <line x1="60" y1="84" x2="260" y2="84" stroke="#111" stroke-width="2.2"/>
              <line x1="68" y1="68" x2="68" y2="84" stroke="#111" stroke-width="1.8"/>
              <line x1="252" y1="68" x2="252" y2="84" stroke="#111" stroke-width="1.8"/>
              <rect x="28" y="42" width="80" height="26" fill="#d1d5db" stroke="#111" stroke-width="1.4"/>
              <text x="68" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lMass} g</text>
              <text x="34" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">L</text>
              <rect x="212" y="42" width="80" height="26" fill="#d1d5db" stroke="#111" stroke-width="1.4"/>
              <text x="252" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rMass} g</text>
              <text x="286" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            </g>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Difference = ${rMass} &minus; ${lMass} = ${diff} g. Move half the difference: ${diff} &divide; 2 = <b>${ans} g</b> (each side becomes ${bal} g).`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [87, 88],
      variants: [
        [2.6,4.25,1.25,1.75], [3.5,2.75,1.6,2.15], [4.2,3.15,1.85,2.3], [1.95,4.5,2.1,1.45],
        [2.8,3.4,1.55,2.25], [5.1,2.65,1.4,1.85], [3.25,4.1,1.9,2.75], [2.45,3.8,1.35,2.4],
        [4.6,2.95,1.75,1.7], [3.15,5.2,2.05,1.6], [2.3,4.45,1.5,2.75], [5.4,3.1,1.65,2.35],
        [3.75,2.85,1.45,2.95], [4.15,3.6,2.2,1.55], [2.9,4.75,1.8,2.55], [3.4,5.15,1.95,2.5],
        [3.4,3.65,1,2.8], [5.25,5.3,3.35,3.7], [5.95,2.95,2.95,2.75], [4.45,4.8,2.45,2.8],
        [3.1,6.7,3.15,1.9], [5.95,6.15,1.25,3.7], [5.2,5.65,2.55,4], [3.35,3.05,1.8,3],
        [5.55,3.85,3.7,3.2], [3.8,5.25,3.5,4.15], [4.5,2.35,2.05,4.45], [3.45,4.7,2.2,2.6],
        [2.85,4,3.75,1.5], [4.95,3.1,3.05,3.85], [2.05,4.15,2.2,2.1], [4.65,5.4,1.5,2.3],
        [4.1,5.65,1.85,3.6], [5.2,3.95,2.15,1.65], [2.7,4.25,1.9,4.25], [5.15,2.2,1.4,3.7],
        [4.05,3.7,1,4.05], [5.65,4.9,3.25,2.45], [2.1,3.65,3.1,2.3], [6.35,2.1,1.25,4],
        [6.05,6.65,1.1,1.5], [6.15,4.3,1.1,1.95], [1.8,4.4,2.35,2.35], [4.3,3.3,1.45,1.95],
        [1.75,3.25,2,1.65], [5.55,2.35,1.5,1.95], [2.05,3.95,1.25,1.85], [4,2.85,2.4,2.8],
        [2.45,2.4,3.7,3.55], [3.45,5.15,3.25,2.85], [6.25,3.85,2.8,3.6], [3.55,2.65,2.45,1.9],
        [1.95,5,1.65,2.5], [3.4,5.25,2.4,3.7], [1.8,3.8,3.2,2.2], [3.15,4.95,2.4,3.75],
        [6.05,4.75,2.65,3.75], [2.05,2.65,1.95,3.4], [2.35,2.45,1.3,4.2], [5.2,6.25,3.05,2.3],
        [4.55,2.45,2.65,2.15],
      ],
      render([p1, p2, p3, p4]) {
        const tot = Number((p1 + p2 + p3 + p4).toFixed(2));
        const known = Number((p1 + p2 + p4).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Complete the bill shown below.</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Item</th><th>Price</th></tr>
              <tr><td>Milk Carton</td><td>$${p1.toFixed(2)}</td></tr>
              <tr><td>Apple</td><td>$${p2.toFixed(2)}</td></tr>
              <tr><td>Lollipop</td><td>$_____</td></tr>
              <tr><td>Cookies</td><td>$${p4.toFixed(2)}</td></tr>
              <tr><th>Total</th><th>$${tot.toFixed(2)}</th></tr>
            </table>`,
          diagramHtml: '',
          answer: p3,
          solutionHtml: `<b>Answer: $${p3.toFixed(2)}</b> — Known items = $${p1.toFixed(2)} + $${p2.toFixed(2)} + $${p4.toFixed(2)} = $${known.toFixed(2)}. Missing price = $${tot.toFixed(2)} &minus; $${known.toFixed(2)} = <b>$${p3.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ["tri_prism_h","Triangular prism",["triangular prism"]],
        ["cube","Cube",["cube"]],
        ["cuboid_h","Cuboid",["cuboid","rectangular prism","rectangular-based prism"]],
        ["cylinder_v","Cylinder",["cylinder"]],
        ["cone_v","Cone",["cone"]],
        ["sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"]],
        ["tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"]],
        ["sphere","Sphere",["sphere"]],
        ["tri_prism_v","Triangular prism",["triangular prism"]],
        ["cuboid_v","Cuboid",["cuboid","rectangular prism"]],
        ["cylinder_h","Cylinder",["cylinder"]],
        ["cone_inv","Cone",["cone"]],
        ["pent_prism","Pentagonal prism",["pentagonal prism"]],
        ["hex_prism","Hexagonal prism",["hexagonal prism"]],
        ["sq_pyr_tall","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"]],
        ["pent_pyr","Pentagonal-based pyramid",["pentagonal-based pyramid","pentagonal based pyramid","pentagonal pyramid"]],
        ["hex_pyr","Hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal based pyramid","hexagonal pyramid"]],
        ["oct_prism","Octagonal prism",["octagonal prism"]],
        ["oct_pyr","Octagonal-based pyramid",["octagonal-based pyramid","octagonal based pyramid","octagonal pyramid"]],
        ["hemi","Hemisphere",["hemisphere"]],
        ["cube","6",["6","six"],"How many faces does the solid shown below have?","A cube has <b>6</b> square faces"],
        ["cuboid_h","6",["6","six"],"How many faces does the solid shown below have?","A cuboid has <b>6</b> rectangular faces"],
        ["tri_prism_h","5",["5","five"],"How many faces does the solid shown below have?","A triangular prism has <b>5</b> faces (2 triangular + 3 rectangular)"],
        ["sq_pyr","5",["5","five"],"How many faces does the solid shown below have?","A square-based pyramid has <b>5</b> faces (1 square + 4 triangular)"],
        ["tri_pyr","4",["4","four"],"How many faces does the solid shown below have?","A triangular-based pyramid has <b>4</b> triangular faces"],
        ["pent_prism","7",["7","seven"],"How many faces does the solid shown below have?","A pentagonal prism has <b>7</b> faces (2 pentagonal + 5 rectangular)"],
        ["hex_prism","8",["8","eight"],"How many faces does the solid shown below have?","A hexagonal prism has <b>8</b> faces (2 hexagonal + 6 rectangular)"],
        ["pent_pyr","6",["6","six"],"How many faces does the solid shown below have?","A pentagonal-based pyramid has <b>6</b> faces (1 pentagon + 5 triangles)"],
        ["hex_pyr","7",["7","seven"],"How many faces does the solid shown below have?","A hexagonal-based pyramid has <b>7</b> faces (1 hexagon + 6 triangles)"],
        ["oct_prism","10",["10","ten"],"How many faces does the solid shown below have?","An octagonal prism has <b>10</b> faces (2 octagons + 8 rectangles)"],
        ["cylinder_v","2",["2","two"],"How many <b>flat</b> faces does the solid shown below have?","A cylinder has <b>2</b> flat circular faces"],
        ["cone_v","1",["1","one"],"How many <b>flat</b> faces does the solid shown below have?","A cone has <b>1</b> flat circular face"],
        ["cube","12",["12","twelve"],"How many edges does the solid shown below have?","A cube has <b>12</b> edges"],
        ["cuboid_v","12",["12","twelve"],"How many edges does the solid shown below have?","A cuboid has <b>12</b> edges"],
        ["tri_prism_v","9",["9","nine"],"How many edges does the solid shown below have?","A triangular prism has <b>9</b> edges"],
        ["sq_pyr_tall","8",["8","eight"],"How many edges does the solid shown below have?","A square-based pyramid has <b>8</b> edges"],
        ["tri_pyr","6",["6","six"],"How many edges does the solid shown below have?","A triangular-based pyramid has <b>6</b> edges"],
        ["pent_prism","15",["15","fifteen"],"How many edges does the solid shown below have?","A pentagonal prism has <b>15</b> edges"],
        ["hex_prism","18",["18","eighteen"],"How many edges does the solid shown below have?","A hexagonal prism has <b>18</b> edges"],
        ["pent_pyr","10",["10","ten"],"How many edges does the solid shown below have?","A pentagonal-based pyramid has <b>10</b> edges"],
        ["hex_pyr","12",["12","twelve"],"How many edges does the solid shown below have?","A hexagonal-based pyramid has <b>12</b> edges"],
        ["oct_pyr","16",["16","sixteen"],"How many edges does the solid shown below have?","An octagonal-based pyramid has <b>16</b> edges"],
        ["cylinder_h","2",["2","two"],"How many curved edges does the solid shown below have?","A cylinder has <b>2</b> circular (curved) edges"],
        ["cone_inv","1",["1","one"],"How many curved edges does the solid shown below have?","A cone has <b>1</b> circular (curved) edge"],
        ["cube","8",["8","eight"],"How many vertices does the solid shown below have?","A cube has <b>8</b> vertices"],
        ["cuboid_h","8",["8","eight"],"How many vertices does the solid shown below have?","A cuboid has <b>8</b> vertices"],
        ["tri_prism_h","6",["6","six"],"How many vertices does the solid shown below have?","A triangular prism has <b>6</b> vertices"],
        ["sq_pyr","5",["5","five"],"How many vertices does the solid shown below have?","A square-based pyramid has <b>5</b> vertices"],
        ["tri_pyr","4",["4","four"],"How many vertices does the solid shown below have?","A triangular-based pyramid has <b>4</b> vertices"],
        ["pent_prism","10",["10","ten"],"How many vertices does the solid shown below have?","A pentagonal prism has <b>10</b> vertices"],
        ["hex_prism","12",["12","twelve"],"How many vertices does the solid shown below have?","A hexagonal prism has <b>12</b> vertices"],
        ["pent_pyr","6",["6","six"],"How many vertices does the solid shown below have?","A pentagonal-based pyramid has <b>6</b> vertices"],
        ["oct_pyr","9",["9","nine"],"How many vertices does the solid shown below have?","An octagonal-based pyramid has <b>9</b> vertices"],
        ["sq_pyr","Square",["square","a square"],"What is the shape of the base of the solid shown below?","The base of a square-based pyramid is a <b>square</b>"],
        ["pent_pyr","Pentagon",["pentagon","a pentagon"],"What is the shape of the base of the solid shown below?","The base of a pentagonal-based pyramid is a <b>pentagon</b>"],
        ["hex_pyr","Hexagon",["hexagon","a hexagon"],"What is the shape of the base of the solid shown below?","The base of a hexagonal-based pyramid is a <b>hexagon</b>"],
        ["cone_v","Circle",["circle","a circle"],"What is the shape of the flat base of the solid shown below?","The flat base of a cone is a <b>circle</b>"],
        ["cylinder_v","1",["1","one"],"How many <b>curved surfaces</b> does the solid shown below have?","A cylinder has <b>1</b> curved surface"],
        ["sphere","1",["1","one"],"How many <b>curved surfaces</b> does the solid shown below have?","A sphere has <b>1</b> curved surface"],
        ["hemi","1",["1","one"],"How many <b>flat faces</b> does the solid shown below have?","A hemisphere has <b>1</b> flat circular face"],
        ["oct_prism","Octagon",["octagon","an octagon"],"What is the shape of the two parallel end faces of the solid shown below?","An octagonal prism has two parallel <b>octagon</b> end faces"],
      ],
      render([kind, label, accepts, customPrompt, customSol]) {
        let svgBody = '';
        if (kind === 'tri_prism_h') {
          svgBody = `<polygon points="34,116 116,116 74,40" fill="none" stroke="#111" stroke-width="1.6"/>
            <polyline points="74,40 168,26 212,102 116,116" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="34" y1="116" x2="128" y2="102" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="128" y1="102" x2="168" y2="26" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="128" y1="102" x2="212" y2="102" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'tri_prism_v') {
          svgBody = `<polygon points="78,34 166,34 122,18" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <polyline points="78,34 78,118 166,118 166,34" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="122" y1="18" x2="122" y2="102" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="78" y1="118" x2="122" y2="102" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="166" y1="118" x2="122" y2="102" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cube') {
          svgBody = `<rect x="66" y="42" width="76" height="76" fill="none" stroke="#111" stroke-width="1.6"/>
            <polyline points="66,42 96,18 172,18 172,94 142,118" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="142" y1="42" x2="172" y2="18" stroke="#111" stroke-width="1.6"/>
            <line x1="96" y1="18" x2="96" y2="94" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="66" y1="118" x2="96" y2="94" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="96" y1="94" x2="172" y2="94" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cuboid_h') {
          svgBody = `<rect x="42" y="54" width="124" height="62" fill="none" stroke="#111" stroke-width="1.6"/>
            <polyline points="42,54 78,28 202,28 202,90 166,116" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="166" y1="54" x2="202" y2="28" stroke="#111" stroke-width="1.6"/>
            <line x1="78" y1="28" x2="78" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="42" y1="116" x2="78" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="78" y1="90" x2="202" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cuboid_v') {
          svgBody = `<rect x="82" y="34" width="60" height="90" fill="none" stroke="#111" stroke-width="1.6"/>
            <polyline points="82,34 110,16 170,16 170,106 142,124" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="142" y1="34" x2="170" y2="16" stroke="#111" stroke-width="1.6"/>
            <line x1="110" y1="16" x2="110" y2="106" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="82" y1="124" x2="110" y2="106" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="110" y1="106" x2="170" y2="106" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cylinder_v') {
          svgBody = `<ellipse cx="122" cy="30" rx="46" ry="14" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <line x1="76" y1="30" x2="76" y2="110" stroke="#111" stroke-width="1.6"/>
            <line x1="168" y1="30" x2="168" y2="110" stroke="#111" stroke-width="1.6"/>
            <path d="M76,110 A46,14 0 0,0 168,110" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M76,110 A46,14 0 0,1 168,110" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cylinder_h') {
          svgBody = `<ellipse cx="64" cy="72" rx="16" ry="38" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <line x1="64" y1="34" x2="184" y2="34" stroke="#111" stroke-width="1.6"/>
            <line x1="64" y1="110" x2="184" y2="110" stroke="#111" stroke-width="1.6"/>
            <path d="M184,34 A16,38 0 0,1 184,110" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M184,34 A16,38 0 0,0 184,110" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cone_v') {
          svgBody = `<line x1="122" y1="18" x2="72" y2="112" stroke="#111" stroke-width="1.6"/>
            <line x1="122" y1="18" x2="172" y2="112" stroke="#111" stroke-width="1.6"/>
            <path d="M72,112 A50,15 0 0,0 172,112" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M72,112 A50,15 0 0,1 172,112" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>`;
        } else if (kind === 'cone_inv') {
          svgBody = `<ellipse cx="122" cy="28" rx="48" ry="14" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <line x1="74" y1="28" x2="122" y2="122" stroke="#111" stroke-width="1.6"/>
            <line x1="170" y1="28" x2="122" y2="122" stroke="#111" stroke-width="1.6"/>`;
        } else if (kind === 'sphere') {
          svgBody = `<circle cx="122" cy="70" r="50" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <path d="M72,70 A50,16 0 0,0 172,70" fill="none" stroke="#111" stroke-width="1.3"/>
            <path d="M72,70 A50,16 0 0,1 172,70" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>`;
        } else if (kind === 'hemi') {
          svgBody = `<path d="M68,96 A54,54 0 0,1 176,96" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <path d="M68,96 A54,16 0 0,0 176,96" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M68,96 A54,16 0 0,1 176,96" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>`;
        } else if (kind === 'sq_pyr' || kind === 'sq_pyr_tall') {
          const ay = kind === 'sq_pyr_tall' ? 14 : 26;
          svgBody = `<polyline points="56,112 138,118 184,96" fill="none" stroke="#111" stroke-width="1.6"/>
            <polyline points="56,112 102,90 184,96" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="120" y1="${ay}" x2="56" y2="112" stroke="#111" stroke-width="1.6"/>
            <line x1="120" y1="${ay}" x2="138" y2="118" stroke="#111" stroke-width="1.6"/>
            <line x1="120" y1="${ay}" x2="184" y2="96" stroke="#111" stroke-width="1.6"/>
            <line x1="120" y1="${ay}" x2="102" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'tri_pyr') {
          svgBody = `<polygon points="122,18 64,112 142,120 180,96" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="122" y1="18" x2="142" y2="120" stroke="#111" stroke-width="1.6"/>
            <line x1="64" y1="112" x2="180" y2="96" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>`;
        } else if (kind === 'pent_prism') {
          svgBody = `<polygon points="122,16 164,28 148,44 96,44 80,28" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polyline points="80,28 80,104 96,120 148,120 164,104 164,28" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="96" y1="44" x2="96" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="148" y1="44" x2="148" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="122" y1="16" x2="122" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="80" y1="104" x2="122" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="164" y1="104" x2="122" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        } else if (kind === 'hex_prism') {
          svgBody = `<polygon points="94,18 150,18 172,32 150,46 94,46 72,32" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polyline points="72,32 72,106 94,120 150,120 172,106 172,32" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="94" y1="46" x2="94" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="150" y1="46" x2="150" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="94" y1="18" x2="94" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="150" y1="18" x2="150" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <polyline points="72,106 94,92 150,92 172,106" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        } else if (kind === 'hex_pyr' || kind === 'oct_pyr' || kind === 'oct_prism') {
          const sides = kind.startsWith('hex') ? 6 : 8;
          const isPrism = kind.endsWith('prism');
          const pts = [];
          for (let i = 0; i < sides; i++) {
            const a = (i / sides) * 2 * Math.PI + (sides === 8 ? Math.PI / 8 : 0);
            pts.push([122 + 56 * Math.cos(a), (isPrism ? 108 : 104) + 17 * Math.sin(a)]);
          }
          if (isPrism) {
            const topPts = pts.map(([x, y]) => [x, y - 74]);
            svgBody = `<polygon points="${topPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
              ${pts.map(([x, y], i) => {
                const nxt = pts[(i + 1) % sides];
                const back = y < 108 && nxt[1] < 108;
                return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${nxt[0].toFixed(1)}" y2="${nxt[1].toFixed(1)}" stroke="#111" stroke-width="${back ? 1.15 : 1.5}" ${back ? 'stroke-dasharray="4,4"' : ''}/>
                  <line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${topPts[i][0].toFixed(1)}" y2="${topPts[i][1].toFixed(1)}" stroke="#111" stroke-width="${y < 108 ? 1.15 : 1.5}" ${y < 108 ? 'stroke-dasharray="4,4"' : ''}/>`;
              }).join('')}`;
          } else {
            svgBody = pts.map(([x, y], i) => {
              const nxt = pts[(i + 1) % sides];
              const back = y < 104 && nxt[1] < 104;
              return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${nxt[0].toFixed(1)}" y2="${nxt[1].toFixed(1)}" stroke="#111" stroke-width="${back ? 1.15 : 1.5}" ${back ? 'stroke-dasharray="4,4"' : ''}/>
                <line x1="122" y1="18" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#111" stroke-width="${y < 104 ? 1.15 : 1.5}" ${y < 104 ? 'stroke-dasharray="4,4"' : ''}/>`;
            }).join('');
          }
        } else {
          svgBody = `<polyline points="62,102 88,120 154,120 182,102" fill="none" stroke="#111" stroke-width="1.5"/>
            <polyline points="62,102 122,86 182,102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="122" y1="18" x2="62" y2="102" stroke="#111" stroke-width="1.5"/>
            <line x1="122" y1="18" x2="88" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="122" y1="18" x2="154" y2="120" stroke="#111" stroke-width="1.5"/>
            <line x1="122" y1="18" x2="182" y2="102" stroke="#111" stroke-width="1.5"/>
            <line x1="122" y1="18" x2="122" y2="86" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        }
        return {
          promptHtml: `<p class="q-text">${customPrompt || 'What is the name of the solid shown below?'}</p>`,
          diagramHtml: `<svg viewBox="0 0 244 138" width="234" height="132" aria-label="3D solid">${svgBody}</svg>`,
          answer: accepts,
          solutionHtml: customSol ? `<b>Answer: ${label}</b> — ${customSol}.` : `<b>Answer: ${label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [128],
      variants: [
        ["greater than","B",0,["A","B","C","D"]], ["smaller than","C",0,["A","B","C","D"]],
        ["greater than","A",1,["A","B","C","D"]], ["smaller than","D",1,["A","B","C","D"]],
        ["greater than","C",2,["A","B","C","D"]], ["smaller than","B",2,["A","B","C","D"]],
        ["greater than","D",3,["A","B","C","D"]], ["smaller than","A",3,["A","B","C","D"]],
        ["greater than","Q",0,["P","Q","R","S"]], ["smaller than","R",0,["P","Q","R","S"]],
        ["greater than","P",1,["P","Q","R","S"]], ["smaller than","S",1,["P","Q","R","S"]],
        ["greater than","W",0,["V","W","X","Y"]], ["smaller than","X",0,["V","W","X","Y"]],
        ["greater than","N",2,["L","M","N","K"]], ["smaller than","M",2,["L","M","N","K"]],
        ["greater than","Q",6,["N","P","Q","R"]], ["smaller than","J",4,["J","K","L","M"]],
        ["smaller than","F",5,["E","F","G","H"]], ["greater than","R",2,["P","Q","R","S"]],
        ["smaller than","Y",0,["W","X","Y","Z"]], ["greater than","R",6,["P","Q","R","S"]],
        ["greater than","X",0,["W","X","Y","Z"]], ["greater than","G",4,["F","G","H","J"]],
        ["greater than","L",4,["K","L","M","N"]], ["smaller than","Q",0,["N","P","Q","R"]],
        ["greater than","U",3,["R","S","T","U"]], ["greater than","F",4,["E","F","G","H"]],
        ["greater than","Y",2,["W","X","Y","Z"]], ["smaller than","H",1,["E","F","G","H"]],
        ["smaller than","G",0,["E","F","G","H"]], ["smaller than","L",2,["K","L","M","N"]],
        ["smaller than","F",3,["F","G","H","J"]], ["smaller than","K",4,["K","L","M","N"]],
        ["smaller than","G",2,["F","G","H","J"]], ["greater than","F",6,["D","E","F","G"]],
        ["smaller than","L",0,["J","K","L","M"]], ["greater than","N",1,["N","P","Q","R"]],
        ["greater than","H",6,["F","G","H","J"]], ["smaller than","T",3,["T","U","V","W"]],
        ["greater than","J",1,["J","K","L","M"]], ["smaller than","R",3,["R","S","T","U"]],
        ["smaller than","D",4,["D","E","F","G"]], ["greater than","M",2,["K","L","M","N"]],
        ["smaller than","S",6,["P","Q","R","S"]], ["smaller than","P",4,["P","Q","R","S"]],
        ["greater than","T",2,["R","S","T","U"]], ["greater than","K",5,["K","L","M","N"]],
        ["smaller than","K",5,["J","K","L","M"]], ["greater than","A",5,["A","B","C","D"]],
        ["greater than","Z",3,["W","X","Y","Z"]], ["greater than","W",3,["T","U","V","W"]],
        ["greater than","E",4,["D","E","F","G"]], ["greater than","V",2,["T","U","V","W"]],
        ["smaller than","Z",6,["W","X","Y","Z"]], ["smaller than","V",7,["T","U","V","W"]],
        ["smaller than","P",2,["N","P","Q","R"]], ["smaller than","R",1,["N","P","Q","R"]],
        ["smaller than","B",5,["A","B","C","D"]], ["smaller than","P",5,["N","P","Q","R"]],
        ["smaller than","N",3,["N","P","Q","R"]],
      ],
      render([cmp, ansLbl, orient, L]) {
        const shapes = [
          { pts: '40,24 146,24 206,96 40,96', rts: [[40,24,14,14],[40,82,14,14]], lbls: [[52,42],[138,42],[184,90],[52,90]] },
          { pts: '94,24 200,24 200,96 34,96', rts: [[186,24,14,14],[186,82,14,14]], lbls: [[102,42],[188,42],[188,90],[58,90]] },
          { pts: '40,24 206,24 146,96 40,96', rts: [[40,24,14,14],[40,82,14,14]], lbls: [[52,42],[184,42],[138,90],[52,90]] },
          { pts: '34,24 200,24 200,96 94,96', rts: [[186,24,14,14],[186,82,14,14]], lbls: [[58,42],[188,42],[188,90],[102,90]] },
          { pts: '48,18 192,58 192,98 48,98', rts: [[178,84,14,14],[48,84,14,14]], lbls: [[62,40],[178,70],[180,92],[60,92]] },
          { pts: '48,58 192,18 192,98 48,98', rts: [[178,84,14,14],[48,84,14,14]], lbls: [[62,70],[178,40],[180,92],[60,92]] },
          { pts: '48,18 192,18 192,58 48,98', rts: [[48,18,14,14],[178,18,14,14]], lbls: [[60,36],[180,36],[178,52],[62,84]] },
          { pts: '48,18 192,18 192,98 48,58', rts: [[48,18,14,14],[178,18,14,14]], lbls: [[60,36],[180,36],[178,84],[62,52]] },
        ];
        const s = shapes[orient];
        return {
          promptHtml: `<p class="q-text">Which angle in the shape below is <b>${cmp}</b> a right angle?</p>`,
          diagramHtml: `<svg viewBox="0 0 240 116" width="230" height="110" aria-label="Right trapezium angles">
            <polygon points="${s.pts}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${s.rts.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="1.1"/>`).join('')}
            ${s.lbls.map(([x, y], i) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L[i]}</text>`).join('')}
          </svg>`,
          answer: [ansLbl, `angle ${ansLbl}`, `∠${ansLbl}`],
          solutionHtml: `<b>Answer: ${ansLbl}</b> — Two corners are marked with right-angle squares (90&deg;). Angle <b>${ansLbl}</b> is ${cmp === 'greater than' ? 'an obtuse angle (greater than 90&deg;)' : 'an acute angle (smaller than 90&deg;)'}.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [122, 124],
      variants: [
        ["W","vertical"],
        ["A","vertical"],
        ["M","vertical"],
        ["T","vertical"],
        ["U","vertical"],
        ["V","vertical"],
        ["Y","vertical"],
        ["B","horizontal"],
        ["C","horizontal"],
        ["D","horizontal"],
        ["E","horizontal"],
        ["K","horizontal"],
        ["H","both"],
        ["I","both"],
        ["O","both"],
        ["X","both"],
        ["shape","iso_up","v","isosceles triangle","one vertical line of symmetry down the centre"],
        ["shape","iso_down","v","inverted isosceles triangle","one vertical line of symmetry down the centre"],
        ["shape","iso_right","h","right-pointing isosceles triangle","one horizontal line of symmetry across the middle"],
        ["shape","iso_left","h","left-pointing isosceles triangle","one horizontal line of symmetry across the middle"],
        ["shape","eq_up","eq_up","equilateral triangle","3 lines of symmetry (each from a vertex to the midpoint of the opposite side)"],
        ["shape","eq_down","eq_down","inverted equilateral triangle","3 lines of symmetry (each from a vertex to the midpoint of the opposite side)"],
        ["shape","eq_right","eq_right","right-pointing equilateral triangle","3 lines of symmetry (each from a vertex to the midpoint of the opposite side)"],
        ["shape","sq_up","4","square","4 lines of symmetry (vertical, horizontal, and both diagonals)"],
        ["shape","sq_dia","4","rotated square","4 lines of symmetry (vertical, horizontal, and both diagonals)"],
        ["shape","rect_w","vh","wide rectangle","2 lines of symmetry (one vertical and one horizontal through the midpoints of opposite sides)"],
        ["shape","rect_t","vh","tall rectangle","2 lines of symmetry (one vertical and one horizontal through the midpoints of opposite sides)"],
        ["shape","rhom_v","vh","vertical rhombus","2 lines of symmetry (along its vertical and horizontal diagonals)"],
        ["shape","rhom_h","vh","horizontal rhombus","2 lines of symmetry (along its vertical and horizontal diagonals)"],
        ["shape","kite_up","v","upright kite","one vertical line of symmetry joining the top and bottom vertices"],
        ["shape","kite_down","v","inverted kite","one vertical line of symmetry joining the top and bottom vertices"],
        ["shape","kite_right","h","horizontal kite","one horizontal line of symmetry joining the left and right vertices"],
        ["shape","kite_left","h","left-pointing kite","one horizontal line of symmetry joining the left and right vertices"],
        ["shape","trap_up","v","isosceles trapezium","one vertical line of symmetry joining the midpoints of the parallel sides"],
        ["shape","trap_down","v","inverted isosceles trapezium","one vertical line of symmetry joining the midpoints of the parallel sides"],
        ["shape","trap_right","h","sideways isosceles trapezium","one horizontal line of symmetry joining the midpoints of the parallel sides"],
        ["shape","trap_left","h","left-facing isosceles trapezium","one horizontal line of symmetry joining the midpoints of the parallel sides"],
        ["shape","pent_up","pent_up","regular pentagon","5 lines of symmetry (each from a vertex to the midpoint of the opposite side)"],
        ["shape","pent_down","pent_down","inverted regular pentagon","5 lines of symmetry (each from a vertex to the midpoint of the opposite side)"],
        ["shape","hex_flat","hex_flat","regular hexagon","6 lines of symmetry (3 through opposite vertices and 3 through midpoints of opposite sides)"],
        ["shape","hex_point","hex_point","upright regular hexagon","6 lines of symmetry (3 through opposite vertices and 3 through midpoints of opposite sides)"],
        ["shape","arr_up","v","upward arrow","one vertical line of symmetry down the centre"],
        ["shape","arr_down","v","downward arrow","one vertical line of symmetry down the centre"],
        ["shape","arr_right","h","rightward arrow","one horizontal line of symmetry across the middle"],
        ["shape","arr_left","h","leftward arrow","one horizontal line of symmetry across the middle"],
        ["shape","semi_up","v","semicircle","one vertical line of symmetry perpendicular to the diameter"],
        ["shape","semi_down","v","inverted semicircle","one vertical line of symmetry perpendicular to the diameter"],
        ["shape","semi_right","h","right-facing semicircle","one horizontal line of symmetry perpendicular to the diameter"],
        ["shape","semi_left","h","left-facing semicircle","one horizontal line of symmetry perpendicular to the diameter"],
        ["shape","star4","4","4-pointed star","4 lines of symmetry (vertical, horizontal, and both diagonals)"],
        ["shape","plus","4","cross shape","4 lines of symmetry (vertical, horizontal, and both diagonals)"],
        ["shape","oval_h","vh","horizontal oval","2 lines of symmetry (one vertical and one horizontal)"],
        ["shape","oval_v","vh","vertical oval","2 lines of symmetry (one vertical and one horizontal)"],
        ["shape","house_up","v","pentagon house shape","one vertical line of symmetry down the centre"],
        ["shape","house_right","h","sideways pentagon shape","one horizontal line of symmetry across the middle"],
        ["shape","hour_v","vh","hourglass shape","2 lines of symmetry (one vertical and one horizontal)"],
        ["shape","ehex_h","vh","elongated horizontal hexagon","2 lines of symmetry (one vertical and one horizontal)"],
        ["shape","rt_bl","d1","right-angled isosceles triangle","one diagonal line of symmetry from the right-angle corner to the midpoint of the hypotenuse"],
        ["shape","rt_br","d2","right-angled isosceles triangle","one diagonal line of symmetry from the right-angle corner to the midpoint of the hypotenuse"],
        ["shape","rt_tl","d2","right-angled isosceles triangle","one diagonal line of symmetry from the right-angle corner to the midpoint of the hypotenuse"],
        ["shape","chev_up","v","chevron shape","one vertical line of symmetry down the centre"],
      ],
      render(v) {
        if (v[0] !== 'shape') {
          const [ch, sym] = v;
          const promptWord = sym === 'both' ? 'lines' : 'line';
          const lineSvg = (show) => {
            if (!show) return '';
            let s = '';
            if (sym === 'vertical' || sym === 'both') s += '<line x1="70" y1="8" x2="70" y2="122" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,4"/>';
            if (sym === 'horizontal' || sym === 'both') s += '<line x1="12" y1="65" x2="128" y2="65" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="6,4"/>';
            return s;
          };
          const mkSvg = (show) => `<svg viewBox="0 0 140 130" width="132" height="122" aria-label="Block letter ${ch}">
            <text x="70" y="102" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="102" font-weight="900" fill="#fff" stroke="#111" stroke-width="2">${ch}</text>
            ${lineSvg(show)}
          </svg>`;
          const desc = sym === 'both' ? 'one vertical line down the centre and one horizontal line across the middle' : sym === 'vertical' ? 'a vertical line straight down the centre of the letter' : 'a horizontal line straight across the middle of the letter';
          return {
            promptHtml: `<p class="q-text">Draw the ${promptWord} of symmetry on the letter below. <i>(Self-check by describing the direction and comparing with the worked solution.)</i></p>`,
            diagramHtml: mkSvg(false),
            answer: desc,
            solutionHtml: `<b>Model Answer (1 mark):</b> Draw <b>${desc}</b>.<div style="margin-top:6px;">${mkSvg(true)}</div>`,
          };
        }
        const [, sid, symType, title, desc] = v;
        const regPoly = (n, r, rotDeg) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = ((rotDeg + (360 * i) / n) * Math.PI) / 180;
            pts.push(`${(70 + r * Math.cos(a)).toFixed(1)},${(65 + r * Math.sin(a)).toFixed(1)}`);
          }
          return `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="2"/>`;
        };
        const regAxes = (n, rotDeg) => {
          let s = '';
          const step = n % 2 === 0 ? 180 / n : 360 / n;
          for (let i = 0; i < n; i++) {
            const a = ((rotDeg + i * step) * Math.PI) / 180;
            const x1 = 70 + 56 * Math.cos(a), y1 = 65 + 56 * Math.sin(a);
            const x2 = 70 - 56 * Math.cos(a), y2 = 65 - 56 * Math.sin(a);
            s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,4"/>`;
          }
          return s;
        };
        const shapesMap = {
          iso_up: '<polygon points="70,18 116,108 24,108" fill="#fff" stroke="#111" stroke-width="2"/>',
          iso_down: '<polygon points="70,112 116,22 24,22" fill="#fff" stroke="#111" stroke-width="2"/>',
          iso_right: '<polygon points="118,65 26,20 26,110" fill="#fff" stroke="#111" stroke-width="2"/>',
          iso_left: '<polygon points="22,65 114,20 114,110" fill="#fff" stroke="#111" stroke-width="2"/>',
          eq_up: regPoly(3, 48, -90),
          eq_down: regPoly(3, 48, 90),
          eq_right: regPoly(3, 48, 0),
          sq_up: '<rect x="32" y="27" width="76" height="76" fill="#fff" stroke="#111" stroke-width="2"/>',
          sq_dia: '<polygon points="70,15 120,65 70,115 20,65" fill="#fff" stroke="#111" stroke-width="2"/>',
          rect_w: '<rect x="20" y="38" width="100" height="54" fill="#fff" stroke="#111" stroke-width="2"/>',
          rect_t: '<rect x="43" y="17" width="54" height="96" fill="#fff" stroke="#111" stroke-width="2"/>',
          rhom_v: '<polygon points="70,14 104,65 70,116 36,65" fill="#fff" stroke="#111" stroke-width="2"/>',
          rhom_h: '<polygon points="70,32 122,65 70,98 18,65" fill="#fff" stroke="#111" stroke-width="2"/>',
          kite_up: '<polygon points="70,14 108,48 70,116 32,48" fill="#fff" stroke="#111" stroke-width="2"/>',
          kite_down: '<polygon points="70,116 108,82 70,14 32,82" fill="#fff" stroke="#111" stroke-width="2"/>',
          kite_right: '<polygon points="122,65 86,26 18,65 86,104" fill="#fff" stroke="#111" stroke-width="2"/>',
          kite_left: '<polygon points="18,65 54,26 122,65 54,104" fill="#fff" stroke="#111" stroke-width="2"/>',
          trap_up: '<polygon points="46,32 94,32 118,98 22,98" fill="#fff" stroke="#111" stroke-width="2"/>',
          trap_down: '<polygon points="22,32 118,32 94,98 46,98" fill="#fff" stroke="#111" stroke-width="2"/>',
          trap_right: '<polygon points="34,20 106,42 106,88 34,110" fill="#fff" stroke="#111" stroke-width="2"/>',
          trap_left: '<polygon points="106,20 34,42 34,88 106,110" fill="#fff" stroke="#111" stroke-width="2"/>',
          pent_up: regPoly(5, 48, -90),
          pent_down: regPoly(5, 48, 90),
          hex_flat: regPoly(6, 48, 0),
          hex_point: regPoly(6, 48, -90),
          arr_up: '<polygon points="70,16 112,56 88,56 88,112 52,112 52,56 28,56" fill="#fff" stroke="#111" stroke-width="2"/>',
          arr_down: '<polygon points="70,114 112,74 88,74 88,18 52,18 52,74 28,74" fill="#fff" stroke="#111" stroke-width="2"/>',
          arr_right: '<polygon points="122,65 82,25 82,47 20,47 20,83 82,83 82,105" fill="#fff" stroke="#111" stroke-width="2"/>',
          arr_left: '<polygon points="18,65 58,25 58,47 120,47 120,83 58,83 58,105" fill="#fff" stroke="#111" stroke-width="2"/>',
          semi_up: '<path d="M24,88 A46,46 0 0,1 116,88 Z" fill="#fff" stroke="#111" stroke-width="2"/>',
          semi_down: '<path d="M24,42 A46,46 0 0,0 116,42 Z" fill="#fff" stroke="#111" stroke-width="2"/>',
          semi_right: '<path d="M48,19 A46,46 0 0,1 48,111 Z" fill="#fff" stroke="#111" stroke-width="2"/>',
          semi_left: '<path d="M92,19 A46,46 0 0,0 92,111 Z" fill="#fff" stroke="#111" stroke-width="2"/>',
          star4: '<polygon points="70,15 83,52 120,65 83,78 70,115 57,78 20,65 57,52" fill="#fff" stroke="#111" stroke-width="2"/>',
          plus: '<polygon points="54,19 86,19 86,49 116,49 116,81 86,81 86,111 54,111 54,81 24,81 24,49 54,49" fill="#fff" stroke="#111" stroke-width="2"/>',
          oval_h: '<ellipse cx="70" cy="65" rx="52" ry="32" fill="#fff" stroke="#111" stroke-width="2"/>',
          oval_v: '<ellipse cx="70" cy="65" rx="32" ry="50" fill="#fff" stroke="#111" stroke-width="2"/>',
          house_up: '<polygon points="70,18 112,56 112,110 28,110 28,56" fill="#fff" stroke="#111" stroke-width="2"/>',
          house_right: '<polygon points="120,65 82,25 26,25 26,105 82,105" fill="#fff" stroke="#111" stroke-width="2"/>',
          hour_v: '<polygon points="30,20 110,20 82,65 110,110 30,110 58,65" fill="#fff" stroke="#111" stroke-width="2"/>',
          ehex_h: '<polygon points="42,32 98,32 122,65 98,98 42,98 18,65" fill="#fff" stroke="#111" stroke-width="2"/>',
          rt_bl: '<polygon points="26,109 26,21 114,109" fill="#fff" stroke="#111" stroke-width="2"/><rect x="26" y="95" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/>',
          rt_br: '<polygon points="114,109 114,21 26,109" fill="#fff" stroke="#111" stroke-width="2"/><rect x="100" y="95" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/>',
          rt_tl: '<polygon points="26,21 114,21 26,109" fill="#fff" stroke="#111" stroke-width="2"/><rect x="26" y="21" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/>',
          chev_up: '<polygon points="70,22 116,74 116,106 70,54 24,106 24,74" fill="#fff" stroke="#111" stroke-width="2"/>',
        };
        const ax = (show) => {
          if (!show) return '';
          const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#16a34a" stroke-width="2.1" stroke-dasharray="6,4"/>`;
          if (symType === 'v') return L(70, 8, 70, 122);
          if (symType === 'h') return L(12, 65, 128, 65);
          if (symType === 'vh') return L(70, 8, 70, 122) + L(12, 65, 128, 65);
          if (symType === '4') return L(70, 8, 70, 122) + L(12, 65, 128, 65) + L(18, 13, 122, 117) + L(18, 117, 122, 13);
          if (symType === 'd1') return L(18, 117, 122, 13);
          if (symType === 'd2') return L(18, 13, 122, 117);
          if (symType === 'eq_up') return regAxes(3, -90);
          if (symType === 'eq_down') return regAxes(3, 90);
          if (symType === 'eq_right') return regAxes(3, 0);
          if (symType === 'pent_up') return regAxes(5, -90);
          if (symType === 'pent_down') return regAxes(5, 90);
          if (symType === 'hex_flat') return regAxes(6, 0);
          if (symType === 'hex_point') return regAxes(6, -90);
          return '';
        };
        const isMulti = !['v', 'h', 'd1', 'd2'].includes(symType);
        const mkSvg = (show) => `<svg viewBox="0 0 140 130" width="132" height="122" aria-label="Symmetric ${title}">${shapesMap[sid]}${ax(show)}</svg>`;
        return {
          promptHtml: `<p class="q-text">Draw ${isMulti ? 'all the lines' : 'the line'} of symmetry on the ${title} below. <i>(Self-check by describing the line(s) and comparing with the worked solution.)</i></p>`,
          diagramHtml: mkSvg(false),
          answer: desc,
          solutionHtml: `<b>Model Answer (1 mark):</b> Draw <b>${desc}</b>.<div style="margin-top:6px;">${mkSvg(true)}</div>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [188, 189],
      variants: [
        [6,12,30,15], [8,14,26,11], [5,13,27,10], [9,15,24,12],
        [4,16,28,13], [10,14,36,18], [7,11,24,9], [12,18,33,19],
        [6,15,36,14], [9,12,27,11], [8,16,30,13], [11,17,26,15],
        [5,14,29,12], [10,20,33,17], [7,13,34,16], [12,15,39,20],
        [10,20,39,38], [24,33,42,54], [9,21,57,47], [13,25,28,34],
        [15,18,45,16], [9,17,64,25], [23,28,51,57], [4,18,47,8],
        [15,17,22,6], [6,8,19,14], [14,20,35,27], [10,14,54,36],
        [10,14,54,35], [5,16,48,9], [3,33,60,25], [16,18,47,32],
        [16,28,58,6], [15,17,22,21], [3,7,74,45], [3,15,18,16],
        [7,16,73,38], [13,28,37,36], [5,23,32,5], [12,26,55,39],
        [3,7,56,7], [14,30,46,8], [6,35,58,25], [20,22,54,34],
        [5,24,43,22], [24,27,36,5], [5,14,32,11], [3,13,38,29],
        [16,27,41,48], [5,28,51,46], [17,21,28,27], [7,14,18,8],
        [7,13,16,8], [7,9,44,33], [5,24,34,26], [3,6,75,26],
        [6,10,35,14], [12,24,45,16], [5,31,51,28], [5,15,49,13],
        [3,12,45,27],
      ],
      render([a, b, c, d]) {
        const mean = (a + b + c) / 3;
        const ans = 2 * mean - d;
        return {
          promptHtml: `<p class="q-text">The mean of ${a}, ${b} and ${c} is the same as the mean of ${d} and &#9744;.<br>What number does &#9744; represent?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Mean of ${a}, ${b}, ${c} = (${a}+${b}+${c}) &divide; 3 = ${a + b + c} &divide; 3 = ${mean}. Sum of ${d} and &#9744; = ${mean} &times; 2 = ${2 * mean}. So &#9744; = ${2 * mean} &minus; ${d} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'students',
      syllabusObj: [179, 180],
      variants: [
        [25,"Coconut",11,"Mango","Soursop",8],
        [30,"Coconut",12,"Mango","Soursop",9],
        [28,"Vanilla",13,"Chocolate","Strawberry",7],
        [24,"Coconut",9,"Mango","Soursop",10],
        [32,"Vanilla",14,"Chocolate","Strawberry",11],
        [26,"Coconut",10,"Mango","Soursop",9],
        [35,"Banana",16,"Mango","Soursop",11],
        [27,"Coconut",12,"Mango","Soursop",6],
        [29,"Vanilla",11,"Chocolate","Strawberry",12],
        [31,"Coconut",15,"Mango","Soursop",8],
        [22,"Banana",8,"Mango","Soursop",9],
        [34,"Coconut",13,"Mango","Soursop",12],
        [26,"Vanilla",14,"Chocolate","Strawberry",5],
        [33,"Coconut",16,"Mango","Soursop",9],
        [28,"Banana",9,"Mango","Soursop",13],
        [36,"Coconut",17,"Mango","Soursop",11],
        [27,"Guava",6,"Passionfruit","Barbadine",9],
        [33,"Banana",15,"Mango","Soursop",13],
        [33,"Vanilla",18,"Chocolate","Strawberry",11],
        [33,"Coconut",7,"Mango","Soursop",16],
        [39,"Cookies & Cream",14,"Pistachio","Cherry",13],
        [35,"Strawberry",16,"Vanilla","Chocolate",13],
        [34,"Cookies & Cream",11,"Pistachio","Cherry",13],
        [26,"Guava",16,"Passionfruit","Barbadine",6],
        [41,"Banana",13,"Mango","Soursop",15],
        [29,"Vanilla",8,"Chocolate","Strawberry",5],
        [29,"Banana",6,"Mango","Soursop",14],
        [40,"Pineapple",17,"Coconut","Mango",16],
        [32,"Cookies & Cream",17,"Pistachio","Cherry",11],
        [36,"Strawberry",9,"Vanilla","Chocolate",10],
        [30,"Vanilla",16,"Chocolate","Strawberry",5],
        [36,"Banana",10,"Mango","Soursop",15],
        [25,"Pineapple",9,"Coconut","Mango",8],
        [39,"Strawberry",18,"Vanilla","Chocolate",4],
        [25,"Guava",11,"Passionfruit","Barbadine",8],
        [35,"Coconut",10,"Mango","Soursop",13],
        [33,"Banana",15,"Mango","Soursop",7],
        [28,"Guava",10,"Passionfruit","Barbadine",8],
        [27,"Guava",5,"Passionfruit","Barbadine",7],
        [25,"Cookies & Cream",12,"Pistachio","Cherry",6],
        [40,"Cookies & Cream",14,"Pistachio","Cherry",16],
        [33,"Pineapple",14,"Coconut","Mango",6],
        [31,"Cookies & Cream",14,"Pistachio","Cherry",10],
        [29,"Coconut",10,"Mango","Soursop",8],
        [37,"Vanilla",17,"Chocolate","Strawberry",5],
        [34,"Pineapple",11,"Coconut","Mango",10],
        [33,"Strawberry",12,"Vanilla","Chocolate",16],
        [33,"Guava",10,"Passionfruit","Barbadine",15],
        [25,"Vanilla",5,"Chocolate","Strawberry",5],
        [29,"Pineapple",5,"Coconut","Mango",15],
        [25,"Pineapple",5,"Coconut","Mango",5],
        [34,"Vanilla",14,"Chocolate","Strawberry",16],
        [40,"Pineapple",15,"Coconut","Mango",13],
        [32,"Strawberry",13,"Vanilla","Chocolate",13],
        [36,"Banana",16,"Mango","Soursop",15],
        [33,"Cookies & Cream",7,"Pistachio","Cherry",9],
        [24,"Vanilla",11,"Chocolate","Strawberry",8],
        [34,"Pineapple",8,"Coconut","Mango",9],
        [35,"Guava",12,"Passionfruit","Barbadine",10],
        [31,"Coconut",9,"Mango","Soursop",14],
        [25,"Coconut",9,"Mango","Soursop",8],
      ],
      render([tot, f1, c1, f2, f3, c3], S) {
        const ans = tot - (c1 + c3);
        return {
          promptHtml: `<p class="q-text">There are ${tot} students in a class. The incomplete tally chart below shows the ice cream flavours chosen by some of the students.</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Ice Cream Flavours</th><th>Number of Students</th></tr>
              <tr><td><b>${f1}</b></td><td>${S.tally(c1)}</td></tr>
              <tr><td><b>${f2}</b></td><td>&nbsp;</td></tr>
              <tr><td><b>${f3}</b></td><td>${S.tally(c3)}</td></tr>
            </table>
            <p class="q-text">How many students chose ${f2.toLowerCase()}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — ${f1} = ${c1}, ${f3} = ${c3}. ${f2} = ${tot} &minus; (${c1} + ${c3}) = ${tot} &minus; ${c1 + c3} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [55, 57],
      variants: [
        [2,3,4,1,1,2], [3,5,6,1,1,3], [4,7,8,2,1,4], [5,4,5,2,3,10],
        [3,7,10,1,1,5], [4,5,8,1,1,2], [6,5,6,3,1,2], [5,9,10,2,2,5],
        [4,7,12,1,1,4], [3,5,8,1,1,4], [5,7,8,3,1,2], [6,11,12,2,1,3],
        [4,9,10,1,1,2], [5,5,6,2,1,3], [7,7,8,4,1,4], [3,11,12,1,1,6],
        [7,3,5,4,1,10], [8,2,3,1,3,5], [4,2,3,1,3,8], [7,4,5,3,1,10],
        [8,3,8,7,1,4], [7,1,6,3,1,12], [6,2,3,5,1,8], [4,1,2,1,1,6],
        [7,1,6,4,1,9], [6,1,2,4,1,8], [8,1,3,3,2,9], [8,9,10,5,2,5],
        [5,7,8,3,1,4], [8,2,3,4,1,9], [7,3,4,1,1,5], [8,1,4,3,1,12],
        [7,11,12,5,5,6], [7,7,8,3,1,4], [8,1,2,5,1,9], [4,7,9,3,1,2],
        [7,5,6,3,1,2], [5,11,12,1,1,6], [8,2,3,5,2,5], [6,3,4,5,3,10],
        [4,3,5,2,1,4], [8,5,6,4,1,8], [8,7,10,6,1,2], [7,2,3,5,1,5],
        [4,7,12,1,1,2], [8,1,5,2,1,10], [7,7,10,5,3,5], [8,3,4,3,7,10],
        [5,3,8,4,1,3], [6,1,2,2,1,12], [8,4,5,1,1,10], [6,3,5,4,1,4],
        [4,3,5,1,1,2], [7,8,9,1,5,6], [5,1,2,1,1,6], [3,5,8,1,1,12],
        [6,5,8,4,1,4], [8,5,12,4,1,6], [8,3,10,5,1,4], [5,1,2,2,1,6],
        [6,5,12,4,1,3],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcm = (d1 * d2) / gcd(d1, d2);
        const num = (w1 * lcm + n1 * (lcm / d1)) - (w2 * lcm + n2 * (lcm / d2));
        const g = gcd(num, lcm), sn = num / g, sd = lcm / g;
        const w = Math.floor(sn / sd), r = sn % sd;
        const str = r === 0 ? `${w}` : w > 0 ? `${w} ${r}/${sd}` : `${r}/${sd}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;">${S.mixed(w1, n1, d1)} &minus; ${S.mixed(w2, n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str, dec: sn / sd },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to common denominator ${lcm}: ${w1} ${n1 * (lcm / d1)}/${lcm} &minus; ${w2} ${n2 * (lcm / d2)}/${lcm} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [59, 69],
      variants: [
        ["Two-fifths",2,5,36,"half",1,2],
        ["Three-fifths",3,5,48,"half",1,2],
        ["Two-thirds",2,3,40,"half",1,2],
        ["Three-quarters",3,4,45,"one-third",1,3],
        ["Two-fifths",2,5,28,"half",1,2],
        ["Three-eighths",3,8,30,"one-quarter",1,4],
        ["Four-fifths",4,5,64,"half",1,2],
        ["Two-sevenths",2,7,24,"half",1,2],
        ["Three-fifths",3,5,54,"one-third",1,3],
        ["Five-sixths",5,6,60,"one-quarter",1,4],
        ["Two-fifths",2,5,44,"half",1,2],
        ["Three-quarters",3,4,54,"half",1,2],
        ["Two-thirds",2,3,56,"one-quarter",1,4],
        ["Four-sevenths",4,7,48,"half",1,2],
        ["Three-tenths",3,10,36,"one-third",1,3],
        ["Five-eighths",5,8,60,"half",1,2],
        ["Seven-tenths",7,10,42,"one-quarter",1,4],
        ["Three-tenths",3,10,42,"three-quarters",3,4],
        ["Five-sixths",5,6,80,"half",1,2],
        ["Three-quarters",3,4,60,"half",1,2],
        ["Four-fifths",4,5,68,"one-fifth",1,5],
        ["Five-sixths",5,6,55,"half",1,2],
        ["Four-sevenths",4,7,48,"two-thirds",2,3],
        ["Five-sixths",5,6,20,"one-quarter",1,4],
        ["Two-sevenths",2,7,16,"three-quarters",3,4],
        ["Two-fifths",2,5,54,"one-third",1,3],
        ["Three-tenths",3,10,45,"two-fifths",2,5],
        ["Five-sixths",5,6,90,"three-quarters",3,4],
        ["Three-quarters",3,4,36,"half",1,2],
        ["Two-thirds",2,3,26,"one-third",1,3],
        ["Three-quarters",3,4,63,"one-quarter",1,4],
        ["Four-ninths",4,9,80,"half",1,2],
        ["Three-fifths",3,5,24,"one-fifth",1,5],
        ["Three-quarters",3,4,30,"one-fifth",1,5],
        ["Two-thirds",2,3,20,"half",1,2],
        ["Three-quarters",3,4,21,"one-quarter",1,4],
        ["Three-fifths",3,5,81,"two-fifths",2,5],
        ["Three-sevenths",3,7,42,"half",1,2],
        ["Four-fifths",4,5,80,"half",1,2],
        ["Five-sixths",5,6,65,"one-third",1,3],
        ["Three-eighths",3,8,33,"half",1,2],
        ["Three-fifths",3,5,18,"two-fifths",2,5],
        ["Seven-tenths",7,10,63,"two-thirds",2,3],
        ["Five-sixths",5,6,80,"one-third",1,3],
        ["Five-sixths",5,6,80,"three-quarters",3,4],
        ["Five-sixths",5,6,90,"two-thirds",2,3],
        ["Seven-tenths",7,10,77,"half",1,2],
        ["Three-fifths",3,5,78,"half",1,2],
        ["Four-fifths",4,5,56,"half",1,2],
        ["Three-fifths",3,5,66,"half",1,2],
        ["Five-sixths",5,6,35,"half",1,2],
        ["Three-eighths",3,8,66,"one-quarter",1,4],
        ["Five-sixths",5,6,75,"half",1,2],
        ["Three-quarters",3,4,51,"one-quarter",1,4],
        ["Three-quarters",3,4,54,"one-quarter",1,4],
        ["Three-sevenths",3,7,30,"two-fifths",2,5],
        ["Three-tenths",3,10,21,"half",1,2],
        ["Three-fifths",3,5,36,"one-quarter",1,4],
        ["Three-eighths",3,8,63,"three-quarters",3,4],
        ["Two-thirds",2,3,24,"half",1,2],
        ["Three-fifths",3,5,72,"two-fifths",2,5],
      ],
      render([fName, n, d, part, tName, tn, td]) {
        const unit = part / n, whole = unit * d, ans = (whole * tn) / td;
        return {
          promptHtml: `<p class="q-text">${fName} of a number is ${part}. What is <b>${tName}</b> of the same number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — 1/${d} = ${part} &divide; ${n} = ${unit}. Whole number = ${unit} &times; ${d} = ${whole}. ${tName.charAt(0).toUpperCase() + tName.slice(1)} of ${whole} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 3, answerType: 'number', unit: 'trays',
      syllabusObj: [25, 31],
      variants: [
        [3,4,3,2,12], [3,4,2,3,15], [4,3,2,4,11], [3,5,3,3,10],
        [4,4,2,4,9], [3,4,2,2,14], [3,5,2,3,12], [4,4,3,2,13],
        [3,3,2,3,16], [4,3,2,3,14], [3,6,3,2,11], [4,5,2,5,8],
        [3,4,2,4,13], [3,5,3,2,15], [4,3,3,3,12], [4,4,2,3,10],
        [4,4,2,5,15], [4,5,2,5,15], [5,4,3,4,12], [4,4,3,5,13],
        [4,6,2,2,16], [4,4,2,3,12], [3,3,3,2,14], [3,5,2,2,7],
        [3,6,2,2,13], [5,3,4,2,10], [4,5,2,2,17], [4,4,2,2,8],
        [5,3,3,3,12], [4,6,4,3,18], [3,4,4,2,13], [4,5,3,5,13],
        [5,3,2,2,17], [5,4,2,4,10], [4,5,3,5,14], [5,4,3,2,11],
        [4,4,4,2,9], [5,3,4,3,16], [3,6,3,2,8], [5,6,2,3,17],
        [3,5,2,3,11], [5,4,2,3,18], [3,3,2,4,9], [3,4,3,2,13],
        [4,6,3,3,18], [5,6,4,3,11], [5,4,4,2,10], [5,3,2,4,11],
        [5,3,2,5,16], [4,4,3,2,6], [4,5,4,4,16], [3,3,4,2,8],
        [5,5,2,4,13], [5,5,3,2,16], [4,5,4,2,7], [4,6,2,2,14],
        [3,5,3,4,8], [4,4,2,5,16], [5,6,3,4,8], [4,4,2,5,13],
        [4,3,2,2,9],
      ],
      render([r1, c1, r2, c2, pairs]) {
        const cap1 = r1 * c1, cap2 = r2 * c2, tot = (cap1 + cap2) * pairs;
        const drawTray = (rows, cols, ox) => {
          const sp = 20, pad = 12, w = cols * sp + pad, h = rows * sp + pad;
          let s = `<rect x="${ox}" y="12" width="${w}" height="${h}" rx="8" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              s += `<circle cx="${ox + pad / 2 + sp / 2 + c * sp}" cy="${12 + pad / 2 + sp / 2 + r * sp}" r="7.2" fill="#fff" stroke="#111" stroke-width="1.15"/>`;
            }
          }
          return { svg: s, w, h };
        };
        const t1 = drawTray(r1, c1, 14);
        const t2 = drawTray(r2, c2, 14 + t1.w + 34);
        const W = 14 + t1.w + 34 + t2.w + 14;
        const H = Math.max(t1.h, t2.h) + 24;
        return {
          promptHtml: `<p class="q-text">A bakery has two types of cupcake trays as shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${W} ${H}" width="${Math.min(340, W)}" height="${H}" aria-label="Two cupcake trays">${t1.svg}${t2.svg}</svg>
            <p class="q-text" style="margin-top:6px;">The bakery uses the same number of each type of tray to make ${tot} cupcakes. How many of each type of tray are used?</p>`,
          answer: pairs,
          solutionHtml: `<b>Answer: ${pairs} trays</b> — One large tray holds ${cap1} and one small tray holds ${cap2}. One pair holds ${cap1} + ${cap2} = ${cap1 + cap2} cupcakes. Number of each type = ${tot} &divide; ${cap1 + cap2} = <b>${pairs}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: 'seats',
      syllabusObj: [31],
      variants: [
        [7,20,5], [8,25,7], [9,18,6], [6,24,9],
        [10,22,8], [8,16,5], [7,25,11], [9,20,4],
        [11,15,6], [6,30,12], [8,24,10], [10,18,7],
        [7,28,9], [9,25,13], [12,20,8], [8,22,6],
        [7,31,21], [11,24,18], [5,29,18], [12,17,4],
        [13,28,16], [5,29,9], [16,14,6], [11,18,4],
        [5,32,13], [14,32,28], [14,28,13], [14,27,7],
        [16,19,5], [15,26,8], [7,27,11], [5,15,3],
        [15,33,28], [11,33,8], [5,26,21], [10,15,10],
        [9,25,14], [8,17,6], [10,27,6], [11,23,3],
        [5,26,19], [11,31,21], [7,27,19], [6,16,4],
        [16,20,9], [6,14,4], [15,14,7], [15,29,5],
        [6,15,8], [10,20,11], [14,31,12], [14,29,9],
        [16,20,3], [9,31,3], [8,23,11], [7,18,4],
        [10,17,10], [14,33,4], [13,23,15], [16,19,12],
        [13,17,7],
      ],
      render([rows, perRow, unocc]) {
        const full = rows - 1, ans = full * perRow + (perRow - unocc);
        const ord = (n) => n + (n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th');
        return {
          promptHtml: `<p class="q-text">A cinema has ${rows} rows. Each row has ${perRow} seats. All of the seats in ${full} rows were completely occupied while ${unocc} seats in the ${ord(rows)} row were <b>not</b> occupied.<br>How many seats were occupied altogether?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} seats</b> — ${full} full rows = ${full} &times; ${perRow} = ${full * perRow}. Occupied in ${ord(rows)} row = ${perRow} &minus; ${unocc} = ${perRow - unocc}. Total = ${full * perRow} + ${perRow - unocc} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', unit: 'triangles',
      syllabusObj: [39, 120],
      variants: [
        [1,7], [1,6], [1,8], [1,9],
        [1,10], [1,11], [1,12], [1,5],
        [2,6], [2,7], [2,8], [2,9],
        [2,10], [2,5], [2,11], [2,12],
        [3,13], [1,8,2], [2,21], [1,10,2],
        [2,16], [1,20], [2,7,2], [1,22],
        [1,14], [2,12,2], [3,16], [2,20],
        [2,13], [1,9,2], [1,13], [1,12,2],
        [3,15], [2,19], [1,6,2], [2,9,2],
        [1,7,2], [2,5,2], [3,10], [1,11,2],
        [3,12], [1,18], [2,14], [2,11,2],
        [1,21], [1,5,2], [3,14], [2,15,2],
        [2,14,2], [1,13,2], [2,15], [2,10,2],
        [3,5], [1,16], [3,6], [2,8,2],
        [3,8], [2,17], [3,7], [3,9],
        [1,15],
      ],
      render([topRow, targetN, step = 1]) {
        const countFor = (k) => {
          let s = 0;
          for (let r = 0; r < k; r++) s += topRow + r * step;
          return s;
        };
        const ans = countFor(targetN);
        const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th');
        const tw = step === 2 ? (topRow === 1 ? 10.5 : 9.2) : topRow >= 3 ? 12.2 : 14;
        const th = step === 2 ? 11 : 12;
        const drawPat = (k, cx) => {
          const baseY = 66;
          let s = '';
          for (let row = 0; row < k; row++) {
            const cnt = topRow + (k - 1 - row) * step;
            const y = baseY - row * th;
            const startX = cx - (cnt * tw) / 2;
            for (let i = 0; i < cnt; i++) {
              const x = startX + i * tw;
              s += `<polygon points="${(x + 1).toFixed(1)},${y} ${(x + tw - 1).toFixed(1)},${y} ${(x + tw / 2).toFixed(1)},${y - th + 1}" fill="#fff" stroke="#111" stroke-width="1"/>`;
            }
          }
          s += `<text x="${cx}" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${ord(k)}</text>`;
          return s;
        };
        const cxs = [36, 98, 174, 268];
        const svg = `<svg viewBox="0 0 330 94" width="320" height="92" aria-label="Triangle growing pattern">
          <rect x="4" y="4" width="322" height="86" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${[1,2,3,4].map((k, i) => drawPat(k, cxs[i])).join('')}
        </svg>`;
        const seq = Array.from({ length: targetN }, (_, i) => countFor(i + 1)).join(', ');
        return {
          promptHtml: `<p class="q-text">A pattern is formed using triangles as shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">How many triangles will form the <b>${ord(targetN)}</b> pattern?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} triangles</b> — Pattern sequence: ${seq}. The ${ord(targetN)} pattern has <b>${ans}</b> triangles.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        ["Paula",125,45], ["Ria",150,42], ["Nadia",200,64], ["Sonia",120,36],
        ["Asha",160,48], ["Maya",100,34], ["Tessa",250,70], ["Keisha",80,24],
        ["Rhea",140,28], ["Priya",180,54], ["Lana",200,52], ["Dina",125,25],
        ["Zara",150,60], ["Krystal",160,32], ["Nisha",250,90], ["Alana",120,48],
        ["Rhea",80,16], ["Keisha",125,75], ["Nia",125,65], ["Simone",100,32],
        ["Chloe",250,50], ["Paula",100,68], ["Chloe",400,136], ["Tessa",200,104],
        ["Nia",100,64], ["Rhea",400,248], ["Paula",160,112], ["Alana",180,36],
        ["Ria",200,40], ["Shania",300,108], ["Chloe",100,36], ["Maya",125,85],
        ["Priya",300,132], ["Sara",300,48], ["Ria",200,100], ["Ria",100,30],
        ["Nisha",100,20], ["Ria",200,36], ["Kayla",150,102], ["Kavita",80,40],
        ["Sonia",100,56], ["Brianna",300,90], ["Nia",100,42], ["Rhea",160,96],
        ["Keisha",250,100], ["Nia",400,248], ["Kavita",100,48], ["Sara",300,156],
        ["Priya",150,78], ["Leah",300,204], ["Kayla",50,12], ["Rhea",300,96],
        ["Sara",250,50], ["Nisha",150,78], ["Rachel",80,24], ["Leah",240,168],
        ["Chloe",240,72], ["Krystal",250,60], ["Sara",200,72], ["Rachel",150,48],
        ["Asha",125,35],
      ],
      render([name, tot, straw]) {
        const rem = tot - straw, van = rem / 2, ans = Number(((van / tot) * 100).toFixed(2));
        const cup = (lbl, cx) => `<g transform="translate(${cx},8)">
          <path d="M10,28 C6,20 14,10 24,10 C34,10 42,20 38,28 Z" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
          <circle cx="24" cy="7" r="3.5" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="10,28 38,28 34,50 14,50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <line x1="17" y1="28" x2="19" y2="50" stroke="#111" stroke-width="0.9"/>
          <line x1="24" y1="28" x2="24" y2="50" stroke="#111" stroke-width="0.9"/>
          <line x1="31" y1="28" x2="29" y2="50" stroke="#111" stroke-width="0.9"/>
          <text x="24" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>
        </g>`;
        return {
          promptHtml: `<p class="q-text">${name} has ${tot} cupcakes of three different flavours: chocolate, strawberry and vanilla. There are ${straw} strawberry cupcakes, and an equal number of vanilla and chocolate cupcakes.</p>`,
          diagramHtml: `<svg viewBox="0 0 280 82" width="270" height="78" aria-label="Three cupcake flavours">
            ${cup('Chocolate', 18)}${cup('Strawberry', 116)}${cup('Vanilla', 214)}
          </svg>
          <p class="q-text" style="margin-top:4px;">What percentage of the cupcakes are vanilla flavoured?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Vanilla + Chocolate = ${tot} &minus; ${straw} = ${rem}. Vanilla = ${rem} &divide; 2 = ${van}. Percentage = (${van} / ${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Harry’s age', unit: 'years' }, { key: 'b', label: '(b) Celina’s age', unit: 'years' }],
      syllabusObj: [99],
      variants: [
        [6,12,15], [7,9,14], [8,10,16], [5,11,17],
        [9,8,13], [10,7,14], [11,6,15], [6,10,18],
        [8,12,14], [7,11,16], [9,10,17], [12,8,13],
        [5,14,19], [10,9,15], [8,7,19], [11,10,16],
        [13,9,5], [10,4,19], [16,6,8], [15,13,20],
        [13,18,13], [12,8,17], [8,13,18], [11,16,19],
        [8,6,22], [14,17,10], [8,8,13], [14,8,19],
        [8,15,18], [11,17,21], [8,7,18], [17,17,10],
        [11,13,17], [17,17,20], [5,10,5], [14,9,8],
        [5,17,5], [16,8,10], [10,16,19], [10,15,22],
        [4,18,21], [9,14,22], [11,6,9], [17,14,20],
        [6,6,19], [15,4,18], [16,10,9], [16,18,11],
        [12,5,20], [11,17,9], [12,4,21], [14,11,8],
        [14,10,15], [6,9,8], [11,15,22], [15,9,5],
        [10,17,11], [16,10,5], [9,12,9], [6,6,13],
        [7,12,7],
      ],
      render([h, dP, dC]) {
        const sum = 3 * h + dP + dC, celina = h + dC;
        return {
          promptHtml: `<p class="q-text">The sum of Harry, Peter and Celina&rsquo;s ages is ${sum}. Peter is ${dP} years older than Harry, and Celina is ${dC} years older than Harry.<br>
            (a) What is Harry&rsquo;s age? <i>(2 marks)</i><br>
            (b) What is Celina&rsquo;s age? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: h, b: celina },
          solutionHtml: `<b>Answer: (a) ${h} years, (b) ${celina} years</b> — Remove extras: ${sum} &minus; (${dP} + ${dC}) = ${3 * h}. Harry = ${3 * h} &divide; 3 = <b>${h}</b>. Celina = ${h} + ${dC} = <b>${celina}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'sA', label: 'Position A Score' },
        { key: 'sB', label: 'Position B Score' },
        { key: 'gC', label: 'Position C No. of Goals' },
        { key: 'sC', label: 'Position C Score' },
      ],
      syllabusObj: [31, 43],
      variants: [
        [5,10,15,3,4,5], [5,10,15,4,5,6], [5,10,20,4,3,4], [5,10,15,6,3,4],
        [4,8,12,5,4,6], [5,10,20,2,6,5], [6,12,18,3,4,5], [5,10,15,5,6,3],
        [4,10,15,5,4,6], [5,10,25,4,5,4], [5,15,20,4,3,5], [6,10,15,5,3,6],
        [5,10,15,2,5,7], [4,8,16,6,5,4], [5,10,20,6,4,3], [5,10,15,7,3,6],
        [8,12,20,7,8,2], [5,15,20,8,5,3], [4,8,12,5,6,5], [5,15,20,5,6,7],
        [4,8,12,3,2,5], [4,10,15,6,6,3], [4,10,15,6,2,3], [5,15,25,7,3,2],
        [4,8,16,6,8,8], [5,10,20,3,5,5], [8,12,20,8,4,7], [6,10,15,5,2,2],
        [5,15,25,7,6,7], [5,15,25,5,2,2], [4,8,12,7,7,6], [6,12,18,3,6,5],
        [8,12,20,7,3,6], [3,6,9,4,6,3], [4,8,12,3,3,6], [5,10,15,5,8,2],
        [5,15,20,7,4,6], [5,10,25,7,6,2], [5,15,25,2,2,5], [5,15,25,3,7,5],
        [6,12,24,8,3,8], [6,12,18,2,4,4], [6,12,18,7,3,4], [4,8,12,7,5,3],
        [5,15,20,2,7,2], [4,8,16,3,3,6], [5,10,25,5,5,6], [5,10,15,3,8,6],
        [8,12,20,8,2,8], [5,10,25,7,3,2], [5,10,25,8,5,5], [6,10,15,3,8,4],
        [5,10,25,4,3,7], [4,8,12,2,2,6], [5,15,25,8,7,6], [5,15,25,2,6,3],
        [4,8,12,3,6,2], [4,10,15,2,2,2], [5,10,15,3,2,7], [4,10,15,4,3,4],
        [4,10,15,2,7,2],
      ],
      render([pA, pB, pC, gA, gB, gC]) {
        const sA = pA * gA, sB = pB * gB, sC = pC * gC, tot = sA + sB + sC;
        return {
          promptHtml: `<p class="q-text">Tylon kicks a football into a goal post from three different positions, A, B, C, and earns the points as shown on the diagram.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 132" width="248" height="126" aria-label="Football goal post scoring zones">
            <rect x="108" y="8" width="54" height="22" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <polygon points="48,30 222,30 198,122 24,122" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="88,30 182,30 170,66 76,66" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <polygon points="70,30 200,30 182,92 52,92" fill="none" stroke="#111" stroke-width="1.2"/>
            <circle cx="132" cy="58" r="3" fill="#111"/>
            <text x="135" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${pA} pts</text>
            <text x="139" y="61" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A</text>
            <circle cx="118" cy="84" r="3" fill="#111"/>
            <text x="98" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${pB} pts</text>
            <text x="126" y="85" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
            <circle cx="104" cy="110" r="3" fill="#111"/>
            <text x="80" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${pC} pts</text>
            <text x="112" y="111" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">C</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">Complete the table below to show how Tylon earns a total of ${tot} points.</p>
          <table class="exam-table" style="width:68%;">
            <tr><th>Position</th><th>No. of Goals</th><th>Score</th></tr>
            <tr><td>A (${pA} pts)</td><td>${gA}</td><td>____</td></tr>
            <tr><td>B (${pB} pts)</td><td>${gB}</td><td>____</td></tr>
            <tr><td>C (${pC} pts)</td><td>____</td><td>____</td></tr>
            <tr><td>&nbsp;</td><th>Total</th><th>${tot}</th></tr>
          </table>`,
          answer: { sA, sB, gC, sC },
          solutionHtml: `<b>Answer:</b> Score A = ${gA}&times;${pA} = <b>${sA}</b>; Score B = ${gB}&times;${pB} = <b>${sB}</b>; Score C = ${tot} &minus; (${sA}+${sB}) = <b>${sC}</b>; Goals C = ${sC} &divide; ${pC} = <b>${gC}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ["cellphone",880,12.5,"12 1/2"], ["cellphone",960,12.5,"12 1/2"],
        ["tablet",1200,12.5,"12 1/2"], ["television",1600,12.5,"12 1/2"],
        ["cellphone",720,12.5,"12 1/2"], ["bicycle",640,12.5,"12 1/2"],
        ["camera",800,15,"15"], ["laptop",2400,12.5,"12 1/2"],
        ["printer",560,12.5,"12 1/2"], ["microwave",840,15,"15"],
        ["cellphone",1040,12.5,"12 1/2"], ["speaker",480,12.5,"12 1/2"],
        ["watch",600,15,"15"], ["tablet",1120,12.5,"12 1/2"],
        ["blender",400,12.5,"12 1/2"], ["radio",680,15,"15"],
        ["television",390,20,"20"], ["keyboard",1300,10,"10"],
        ["camera",1340,20,"20"], ["keyboard",400,12.5,"12 1/2"],
        ["toaster",2010,20,"20"], ["toaster",2360,10,"10"],
        ["tablet",1380,15,"15"], ["refrigerator",1760,12.5,"12 1/2"],
        ["cellphone",1660,10,"10"], ["printer",1650,10,"10"],
        ["camera",1280,15,"15"], ["kettle",1530,20,"20"],
        ["microwave",980,15,"15"], ["refrigerator",2130,20,"20"],
        ["cellphone",460,10,"10"], ["cellphone",2080,12.5,"12 1/2"],
        ["keyboard",2290,20,"20"], ["television",1090,20,"20"],
        ["headset",1120,12.5,"12 1/2"], ["refrigerator",770,10,"10"],
        ["speaker",2190,20,"20"], ["cellphone",2240,12.5,"12 1/2"],
        ["stove",1940,15,"15"], ["monitor",330,20,"20"],
        ["bicycle",2020,15,"15"], ["fan",340,10,"10"],
        ["toaster",1510,10,"10"], ["microwave",1710,10,"10"],
        ["fan",2360,15,"15"], ["keyboard",870,20,"20"],
        ["tablet",1480,15,"15"], ["fan",960,12.5,"12 1/2"],
        ["watch",320,15,"15"], ["laptop",1300,15,"15"],
        ["camera",1360,12.5,"12 1/2"], ["refrigerator",600,15,"15"],
        ["monitor",850,20,"20"], ["microwave",1950,10,"10"],
        ["tablet",780,15,"15"], ["bicycle",1070,20,"20"],
        ["television",480,12.5,"12 1/2"], ["headset",1550,10,"10"],
        ["laptop",1360,15,"15"], ["refrigerator",1210,20,"20"],
        ["tablet",2460,15,"15"],
      ],
      render([item, cost, rate, rateLbl], S) {
        const vat = Number(((cost * rate) / 100).toFixed(2));
        const tot = Number((cost + vat).toFixed(2));
        const rateHtml = rateLbl === '12 1/2' ? `${S.mixed(12, 1, 2)}%` : `${rateLbl}%`;
        return {
          promptHtml: `<p class="q-text">The cost of a ${item} is $${cost} plus ${rateHtml} VAT.<br>What is the <b>total</b> cost of the ${item}?</p>`,
          diagramHtml: '',
          answer: tot,
          solutionHtml: `<b>Answer: $${tot}</b> — VAT = ${rate}% of $${cost} = $${vat}. Total cost = $${cost} + $${vat} = <b>$${tot}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'pieces',
      syllabusObj: [134, 136],
      variants: [
        [25,6,3,4], [25,5,1,4], [25,7,1,2], [20,4,3,5],
        [30,7,1,2], [25,8,1,4], [50,9,1,2], [20,6,2,5],
        [25,4,3,4], [15,3,3,4], [25,9,1,4], [30,5,2,5],
        [40,7,1,5], [25,5,3,4], [20,8,1,5], [35,6,3,10],
        [20,5,1,5], [40,6,4,5], [40,3,3,5], [20,6,1,5],
        [50,11,1,2], [15,5,1,10], [60,10,1,5], [15,4,4,5],
        [60,4,1,5], [35,5,3,5], [20,7,3,5], [25,8,3,4],
        [15,4,1,2], [45,6,3,10], [40,8,4,5], [60,7,4,5],
        [25,6,1,4], [35,8,2,5], [30,10,1,5], [40,11,3,5],
        [30,6,9,10], [15,4,1,5], [60,9,3,5], [40,4,2,5],
        [45,5,2,5], [20,7,2,5], [25,4,1,4], [30,2,2,5],
        [40,7,3,5], [30,3,9,10], [30,10,4,5], [25,2,3,4],
        [30,6,3,10], [25,9,3,4], [30,9,9,10], [30,11,1,10],
        [45,6,3,4], [60,10,4,5], [35,11,9,10], [40,11,1,5],
        [60,3,3,5], [30,9,3,5], [35,9,4,5], [35,5,1,4],
        [40,6,2,5],
      ],
      render([pCm, w, n, d], S) {
        const rollCm = Math.round((w + n / d) * 100);
        const ans = rollCm / pCm;
        return {
          promptHtml: `<p class="q-text">How many pieces of ribbon, each of length ${pCm} cm, can be cut from a ${S.mixed(w, n, d)} m roll of ribbon?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pieces</b> — ${w} ${n}/${d} m = ${rollCm} cm. Pieces = ${rollCm} &divide; ${pCm} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mass of the fish', unit: 'kg' },
        { key: 'b', label: '(b) Difference in mass', unit: 'kg' },
      ],
      syllabusObj: [165, 168],
      variants: [
        [2.5,4], [1.5,3.5], [3.5,5], [2,4.5],
        [1.5,4], [2.5,5.5], [3,4.5], [1,3.5],
        [2.5,4.5], [3.5,5.5], [2,3.5], [4.5,2],
        [5,2.5], [4,1.5], [3.5,1.5], [5.5,3],
        [5.5,1], [4.5,1.5], [3,1.5], [2,4],
        [5,3], [1,3], [5.5,4], [3,5.5],
        [1,1.5], [4.5,3.5], [2.5,5], [3,2.5],
        [5,3.5], [5,2], [1,4], [1,4.5],
        [0.5,2.5], [2,5], [4,2], [4,4.5],
        [1.5,5.5], [3.5,1], [5.5,3.5], [4.5,4],
        [2.5,3.5], [4.5,0.5], [4.5,5.5], [3.5,2],
        [5.5,2.5], [2.5,1], [3.5,0.5], [1,2],
        [5.5,4.5], [3.5,4.5], [0.5,4], [3,3.5],
        [0.5,3], [4,3.5], [5.5,1.5], [0.5,1.5],
        [4,1], [2.5,0.5], [2,1], [4.5,2.5],
        [2,1.5],
      ],
      render([fish, chick]) {
        const diff = Number(Math.abs(chick - fish).toFixed(1));
        const drawScale = (val, lbl, ox) => {
          const cx = ox + 74, cy = 74, r = 60, maxKg = 6;
          let ticks = '';
          for (let i = 0; i < 60; i++) {
            const a = (i / 60) * 2 * Math.PI - Math.PI / 2;
            const isKg = i % 10 === 0, isHalf = i % 5 === 0;
            const len = isKg ? 9 : isHalf ? 6.5 : 4;
            ticks += `<line x1="${(cx + (r - len) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - len) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="${isKg ? 1.5 : isHalf ? 1.15 : 0.7}"/>`;
            if (isKg) {
              ticks += `<text x="${(cx + (r - 18) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 18) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${i / 10}</text>`;
            }
          }
          const ang = (val / maxKg) * 2 * Math.PI - Math.PI / 2;
          return `<g>
            <circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${ticks}
            <text x="${cx}" y="${cy - 24}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">kg</text>
            <line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(ang)).toFixed(1)}" y2="${(cy + 38 * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="2.2" marker-end="url(#q31-arr)"/>
            <circle cx="${cx}" cy="${cy}" r="3.5" fill="#111"/>
            <line x1="${cx}" y1="${cy + r + 4}" x2="${cx - 48}" y2="170" stroke="#111" stroke-width="1.2"/>
            <line x1="${cx}" y1="${cy + r + 4}" x2="${cx}" y2="170" stroke="#111" stroke-width="1.2"/>
            <line x1="${cx}" y1="${cy + r + 4}" x2="${cx + 48}" y2="170" stroke="#111" stroke-width="1.2"/>
            <path d="M${cx - 48},170 Q${cx},202 ${cx + 48},170 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <ellipse cx="${cx}" cy="170" rx="48" ry="8" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${cx}" y="185" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lbl}</text>
          </g>`;
        };
        return {
          promptHtml: `<p class="q-text">The scales below show the mass of fish and the mass of chicken.</p>`,
          diagramHtml: `<svg viewBox="0 0 320 202" width="310" height="196" aria-label="Hanging scales showing fish and chicken mass">
            <defs><marker id="q31-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            ${drawScale(fish, 'Fish', 8)}${drawScale(chick, 'Chicken', 164)}
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) What is the mass of the fish? <i>(1 mark)</i><br>(b) What is the <b>difference</b> in mass between the fish and the chicken? <i>(1 mark)</i></p>`,
          answer: { a: fish, b: diff },
          solutionHtml: `<b>Answer: (a) ${fish} kg, (b) ${diff} kg</b> — Fish = <b>${fish} kg</b>, Chicken = ${chick} kg. Difference = |${chick} &minus; ${fish}| = <b>${diff} kg</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Volume', unit: 'cm³' },
        { key: 'b', label: '(b) Water held', unit: 'litres' },
      ],
      syllabusObj: [158, 160],
      variants: [
        [60,50,40,"half-filled",0.5], [80,50,40,"half-filled",0.5],
        [50,40,30,"half-filled",0.5], [60,40,50,"quarter-filled",0.25],
        [80,40,25,"half-filled",0.5], [70,50,40,"half-filled",0.5],
        [60,50,30,"half-filled",0.5], [100,40,30,"quarter-filled",0.25],
        [80,50,30,"half-filled",0.5], [50,40,40,"three-quarters filled",0.75],
        [60,40,30,"half-filled",0.5], [90,50,40,"half-filled",0.5],
        [80,40,50,"quarter-filled",0.25], [50,50,40,"half-filled",0.5],
        [75,40,40,"three-quarters filled",0.75], [100,50,30,"half-filled",0.5],
        [50,40,40,"two-fifths filled",0.4], [90,60,20,"three-quarters filled",0.75],
        [100,40,60,"quarter-filled",0.25], [75,40,40,"quarter-filled",0.25],
        [60,50,60,"quarter-filled",0.25], [60,50,40,"three-quarters filled",0.75],
        [40,30,20,"half-filled",0.5], [100,60,50,"two-fifths filled",0.4],
        [100,60,30,"one-fifth filled",0.2], [60,30,60,"quarter-filled",0.25],
        [50,40,20,"two-fifths filled",0.4], [40,25,60,"half-filled",0.5],
        [60,50,30,"two-fifths filled",0.4], [100,40,60,"half-filled",0.5],
        [40,25,40,"quarter-filled",0.25], [80,50,25,"one-fifth filled",0.2],
        [120,30,50,"half-filled",0.5], [70,30,40,"half-filled",0.5],
        [60,50,40,"one-fifth filled",0.2], [120,40,25,"two-fifths filled",0.4],
        [50,50,30,"two-fifths filled",0.4], [100,50,50,"two-fifths filled",0.4],
        [100,40,60,"two-fifths filled",0.4], [120,40,50,"one-fifth filled",0.2],
        [40,25,50,"one-fifth filled",0.2], [80,50,20,"quarter-filled",0.25],
        [100,40,60,"three-quarters filled",0.75], [80,50,30,"one-fifth filled",0.2],
        [90,50,20,"half-filled",0.5], [100,60,50,"one-fifth filled",0.2],
        [40,25,30,"two-fifths filled",0.4], [80,40,20,"quarter-filled",0.25],
        [120,25,30,"half-filled",0.5], [120,60,30,"three-quarters filled",0.75],
        [120,50,40,"quarter-filled",0.25], [50,40,30,"two-fifths filled",0.4],
        [120,50,60,"three-quarters filled",0.75], [60,25,20,"two-fifths filled",0.4],
        [90,50,60,"two-fifths filled",0.4], [40,40,50,"quarter-filled",0.25],
        [120,25,60,"half-filled",0.5], [75,40,20,"three-quarters filled",0.75],
        [80,25,20,"three-quarters filled",0.75], [80,30,30,"three-quarters filled",0.75],
        [90,50,40,"three-quarters filled",0.75],
      ],
      render([l, w, h, fillLbl, frac]) {
        const vol = l * w * h, litres = (vol / 1000) * frac;
        return {
          promptHtml: `<p class="q-text">The diagram below represents an aquarium.</p>`,
          diagramHtml: `<svg viewBox="0 0 270 132" width="258" height="126" aria-label="Aquarium dimensions">
            <rect x="34" y="24" width="136" height="46" fill="none" stroke="#111" stroke-width="1.3"/>
            <rect x="64" y="54" width="136" height="46" fill="#fff" fill-opacity="0.7" stroke="#111" stroke-width="1.5"/>
            <line x1="34" y1="24" x2="64" y2="54" stroke="#111" stroke-width="1.4"/>
            <line x1="170" y1="24" x2="200" y2="54" stroke="#111" stroke-width="1.4"/>
            <line x1="34" y1="70" x2="64" y2="100" stroke="#111" stroke-width="1.4"/>
            <line x1="170" y1="70" x2="200" y2="100" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
            <line x1="34" y1="70" x2="170" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
            <line x1="170" y1="24" x2="170" y2="70" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/>
            <text x="102" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
            <text x="192" y="36" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
            <text x="208" y="82" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">(a) Calculate the volume of the aquarium. <i>(1 mark)</i><br>
          (b) How many litres of water will the aquarium hold when it is ${fillLbl}? (1000 cm&sup3; = 1 L) <i>(2 marks)</i></p>`,
          answer: { a: vol, b: litres },
          solutionHtml: `<b>Answer: (a) ${vol.toLocaleString()} cm&sup3;, (b) ${litres} litres</b> — Volume = ${l}&times;${w}&times;${h} = ${vol.toLocaleString()} cm&sup3; = ${vol / 1000} L. When ${fillLbl}: ${vol / 1000} &times; ${frac} = <b>${litres} litres</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Wire needed', unit: 'm' },
        { key: 'b', label: '(b) Poles needed', unit: 'poles' },
      ],
      syllabusObj: [138, 143],
      variants: [
        [30,24,3], [36,24,4], [40,25,5], [28,20,4],
        [45,30,5], [32,18,2], [42,24,6], [35,20,5],
        [36,18,3], [48,32,4], [30,15,3], [50,30,5],
        [27,18,3], [40,24,4], [36,27,3], [44,28,4],
        [62,52,6], [52,32,3], [60,40,4], [58,28,4],
        [68,52,10], [46,34,4], [60,54,4], [50,12,4],
        [56,20,4], [50,38,4], [48,42,5], [54,26,4],
        [62,38,4], [52,20,3], [24,12,3], [44,16,5],
        [68,58,6], [60,20,10], [52,38,5], [66,34,10],
        [56,44,10], [44,12,8], [70,34,4], [46,14,2],
        [64,44,8], [44,20,8], [70,26,8], [70,40,4],
        [58,26,3], [68,62,10], [58,18,4], [48,38,4],
        [28,12,5], [54,22,8], [48,36,3], [32,16,3],
        [70,34,8], [58,12,4], [66,14,4], [54,42,8],
        [40,14,2], [40,20,6], [48,42,3], [56,14,5],
        [36,26,4],
      ],
      render([l, w, sp]) {
        const perim = 2 * (l + w), poles = perim / sp;
        return {
          promptHtml: `<p class="q-text">A farmer wants to fence a rectangular plot of land that is ${l} metres long and ${w} metres wide.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 140" width="248" height="132" aria-label="Rectangular plot of land">
            <g transform="rotate(-24 126 70)">
              <rect x="64" y="34" width="124" height="72" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <text x="126" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} m</text>
              <text x="196" y="75" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} m</text>
            </g>
          </svg>
          <p class="q-text">(a) What length of wire is needed to completely fence the land? <i>(2 marks)</i><br>
          (b) To fence the land, poles are placed ${sp} metres apart. How many poles are needed? <i>(1 mark)</i></p>`,
          answer: { a: perim, b: poles },
          solutionHtml: `<b>Answer: (a) ${perim} m, (b) ${poles} poles</b> — Perimeter = 2 &times; (${l} + ${w}) = <b>${perim} m</b>. For a closed perimeter: ${perim} &divide; ${sp} = <b>${poles} poles</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total area', unit: 'm²' },
        { key: 'b', label: '(b) Border area', unit: 'm²' },
      ],
      syllabusObj: [150, 154],
      variants: [
        [5,4,0.5,"1/2"], [6,4,0.5,"1/2"], [7,5,0.5,"1/2"], [8,5,0.5,"1/2"],
        [6,5,1,"1"], [8,6,1,"1"], [7,4,1,"1"], [9,6,0.5,"1/2"],
        [5,3,0.5,"1/2"], [10,6,1,"1"], [8,4,0.5,"1/2"], [9,5,1,"1"],
        [6,3,0.5,"1/2"], [7,6,0.5,"1/2"], [10,8,0.5,"1/2"], [5,4,1,"1"],
        [15,11,1,"1"], [11,7,1,"1"], [13,3,2,"2"], [11,3,1,"1"],
        [15,5,1,"1"], [9,5,0.5,"1/2"], [11,5,2,"2"], [13,11,2,"2"],
        [14,13,0.5,"1/2"], [11,3,2,"2"], [15,4,1,"1"], [13,10,1,"1"],
        [12,9,2,"2"], [9,4,2,"2"], [5,4,2,"2"], [9,5,2,"2"],
        [5,3,2,"2"], [15,12,2,"2"], [13,6,0.5,"1/2"], [13,10,0.5,"1/2"],
        [13,3,1,"1"], [11,5,0.5,"1/2"], [9,8,0.5,"1/2"], [14,10,1,"1"],
        [6,4,1,"1"], [14,8,2,"2"], [15,6,0.5,"1/2"], [12,3,2,"2"],
        [14,12,0.5,"1/2"], [12,5,2,"2"], [14,11,2,"2"], [10,3,2,"2"],
        [14,6,2,"2"], [13,11,0.5,"1/2"], [12,10,1,"1"], [12,11,2,"2"],
        [13,4,1,"1"], [15,7,1,"1"], [8,7,1,"1"], [12,11,1,"1"],
        [13,6,1,"1"], [14,12,2,"2"], [12,4,1,"1"], [9,3,2,"2"],
        [8,6,2,"2"],
      ],
      render([inL, inW, bVal, bStr], S) {
        const outL = inL + 2 * bVal, outW = inW + 2 * bVal;
        const totArea = Number((outL * outW).toFixed(2));
        const inArea = Number((inL * inW).toFixed(2));
        const borArea = Number((totArea - inArea).toFixed(2));
        const bHtml = bStr === '1/2' ? S.frac(1, 2) : bStr;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a tablecloth with a shaded border. The border is ${bHtml} m wide on all sides.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 166" width="212" height="160" aria-label="Tablecloth with shaded border">
            <defs>
              <marker id="q34-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
              <marker id="q34-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
            </defs>
            <rect x="20" y="12" width="180" height="142" fill="#6b7280" stroke="#111" stroke-width="1.4"/>
            <rect x="34" y="26" width="152" height="114" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="48" y1="30" x2="48" y2="136" stroke="#111" stroke-width="1.1" marker-start="url(#q34-s)" marker-end="url(#q34-e)"/>
            <rect x="38" y="72" width="26" height="18" fill="#fff"/>
            <text x="51" y="85" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${inW} m</text>
            <line x1="38" y1="126" x2="182" y2="126" stroke="#111" stroke-width="1.1" marker-start="url(#q34-s)" marker-end="url(#q34-e)"/>
            <rect x="94" y="116" width="32" height="18" fill="#fff"/>
            <text x="110" y="130" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${inL} m</text>
          </svg>
          <p class="q-text">(a) What is the <b>total</b> area of the tablecloth? <i>(2 marks)</i><br>(b) What is the area of the border? <i>(1 mark)</i></p>`,
          answer: { a: totArea, b: borArea },
          solutionHtml: `<b>Answer: (a) ${totArea} m&sup2;, (b) ${borArea} m&sup2;</b> — Outer dimensions = (${inL} + ${2 * bVal}) &times; (${inW} + ${2 * bVal}) = ${outL} m &times; ${outW} m = <b>${totArea} m&sup2;</b>. Inner area = ${inL}&times;${inW} = ${inArea} m&sup2;. Border = ${totArea} &minus; ${inArea} = <b>${borArea} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Interest paid', prefix: '$' },
        { key: 'b', label: '(b) Monthly payment', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ["Mr Khan",6000,8,2], ["Mrs Singh",4800,10,2],
        ["Mr Ali",7200,5,2], ["Ms Paul",9600,5,2],
        ["Mr Persad",3600,10,2], ["Mrs John",12000,8,2],
        ["Mr Hosein",7200,10,3], ["Ms Lewis",9000,8,3],
        ["Mr Ram",4800,5,2], ["Mrs Diaz",7200,10,2],
        ["Mr Peters",8400,10,2], ["Ms Thomas",6000,6,2],
        ["Mr Mohammed",3600,8,3], ["Mrs Clarke",10800,5,3],
        ["Mr Grant",7200,6,2], ["Ms Sammy",9600,10,2],
        ["Ms Alexander",13200,10,4], ["Mr Khan",14400,6,3],
        ["Ms Thomas",7800,12,2], ["Mr Ram",9600,8,2],
        ["Mrs Diaz",6600,6,2], ["Mr Williams",6000,8,4],
        ["Mrs Maharaj",9000,12,3], ["Mr Edwards",15600,10,2],
        ["Mr Charles",12600,10,2], ["Mr Khan",13200,6,2],
        ["Mr Persad",13200,12,2], ["Mr Ram",7800,6,2],
        ["Mr Persad",12000,5,4], ["Mr James",2400,8,2],
        ["Mrs Diaz",5400,6,3], ["Mr Persad",7800,6,2],
        ["Ms Sammy",13200,8,2], ["Ms Francis",7800,8,2],
        ["Mr James",13200,5,2], ["Mr Ram",18000,6,4],
        ["Mrs Diaz",3600,12,3], ["Mr Ramkissoon",7800,5,4],
        ["Mrs George",3600,8,3], ["Mr Seepersad",3600,12,2],
        ["Mr Khan",9000,8,2], ["Ms Paul",15600,5,2],
        ["Mr Mohammed",16200,8,2], ["Mrs John",13200,8,2],
        ["Ms Thomas",3600,12,2], ["Mrs Phillip",5400,12,2],
        ["Mr Persad",4800,12,4], ["Mr Seepersad",16800,10,2],
        ["Mr Mohammed",2400,6,2], ["Mrs Singh",7200,5,3],
        ["Mr Williams",10800,10,4], ["Mr Hosein",12000,6,2],
        ["Ms Thomas",18000,10,3], ["Mr Williams",7800,12,2],
        ["Mr Persad",7200,5,2], ["Ms Lewis",14400,5,2],
        ["Mr Edwards",12000,6,2], ["Ms Thomas",4200,5,4],
        ["Mr Charles",3600,12,4], ["Ms Thomas",18000,8,3],
        ["Mr Joseph",2400,6,2],
      ],
      render([name, p, r, t]) {
        const interest = (p * r * t) / 100;
        const total = p + interest;
        const months = t * 12;
        const monthly = total / months;
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${p} from the bank at ${r}% interest per annum for ${t} years.<br>
            (a) How much interest did ${name.startsWith('Mrs') || name.startsWith('Ms') ? 'she' : 'he'} pay? <i>(1 mark)</i><br>
            (b) ${name} repaid the loan in <b>equal</b> monthly payments. Calculate ${name.startsWith('Mrs') || name.startsWith('Ms') ? 'her' : 'his'} monthly payment. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: interest, b: monthly },
          solutionHtml: `<b>Answer: (a) $${interest}, (b) $${monthly}</b> — Interest = ($${p} &times; ${r} &times; ${t}) / 100 = <b>$${interest}</b>. Total = $${total}. Monthly = $${total} &divide; ${months} months = <b>$${monthly}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Complete drawing (self-check — name solid / missing edges)' },
        { key: 'b', label: '(b) Number of edges' },
      ],
      syllabusObj: [102, 104],
      variants: [
        ["sq_pyr_a",5,8,"Square-based pyramid","Draw the 2 missing slant edges from the apex to the left and back vertices of the square base"],
        ["tri_pyr_a",4,6,"Triangular-based pyramid","Draw the missing edge from the apex to the back-left base vertex"],
        ["tri_prism_a",6,9,"Triangular prism","Draw the 2 missing edges of the back triangular face and top ridge"],
        ["cuboid_a",8,12,"Cuboid","Draw the 3 missing vertical and top edges to close the box"],
        ["cube_a",8,12,"Cube","Draw the missing back and right edges of the cube"],
        ["pent_pyr",6,10,"Pentagonal-based pyramid","Draw the 3 missing slant edges from the apex to the remaining base vertices"],
        ["hex_pyr",7,12,"Hexagonal-based pyramid","Draw the missing slant edges from the apex to the back hexagonal vertices"],
        ["pent_prism",10,15,"Pentagonal prism","Draw the missing vertical and bottom edges of the pentagonal prism"],
        ["hex_prism",12,18,"Hexagonal prism","Draw the missing vertical and bottom edges of the hexagonal prism"],
        ["sq_pyr_b",5,8,"Square-based pyramid","Draw the 2 missing slant edges from the apex to the right base vertices"],
        ["tri_pyr_b",4,6,"Triangular-based pyramid","Draw the 2 missing slant edges from the apex to the base vertices"],
        ["tri_prism_b",6,9,"Triangular prism","Draw the missing edges of the upper triangular face"],
        ["cuboid_b",8,12,"Cuboid","Draw the missing top and right edges of the cuboid"],
        ["oct_pyr",9,16,"Octagonal-based pyramid","Draw the missing slant edges from the apex to the 8-sided base"],
        ["hep_pyr",8,14,"Heptagonal-based pyramid","Draw the missing slant edges from the apex to the 7-sided base"],
        ["cube_b",8,12,"Cube","Draw the missing front-right and top-right edges of the cube"],
        ["param","pyr",4,"miss_front",5,8,"Square-based pyramid","Draw the 2 missing front slant edges from the apex to the front vertices of the square base","5 faces"],
        ["param","pyr",4,"miss_3",5,8,"Square-based pyramid","Draw the 3 missing slant edges from the apex to the remaining square base vertices","5 vertices"],
        ["param","pyr",4,"inv_left",5,8,"Inverted square-based pyramid","Draw the 2 missing slant edges from the bottom apex to the left and back vertices","5 vertices"],
        ["param","pyr",4,"inv_right",5,8,"Inverted square-based pyramid","Draw the 2 missing slant edges from the bottom apex to the right vertices","5 faces"],
        ["param","pyr",3,"miss_2",4,6,"Triangular-based pyramid","Draw the 2 missing slant edges from the apex to the remaining base corners","4 faces"],
        ["param","pyr",3,"inv_a",4,6,"Inverted triangular-based pyramid","Draw the missing slant edge from the bottom apex to the back corner","4 vertices"],
        ["param","pyr",3,"inv_b",4,6,"Inverted triangular-based pyramid","Draw the 2 missing slant edges from the bottom apex to the top triangle","4 faces"],
        ["param","pyr",5,"miss_2",6,10,"Pentagonal-based pyramid","Draw the 2 missing back slant edges from the apex to the pentagon base","6 faces"],
        ["param","pyr",5,"miss_4",6,10,"Pentagonal-based pyramid","Draw the 4 missing slant edges from the apex to the pentagon base","6 vertices"],
        ["param","pyr",5,"inv_a",6,10,"Inverted pentagonal-based pyramid","Draw the 3 missing slant edges from the bottom apex to the pentagonal base","6 vertices"],
        ["param","pyr",5,"inv_b",6,10,"Inverted pentagonal-based pyramid","Draw the 2 missing slant edges from the bottom apex to the pentagonal base","6 faces"],
        ["param","pyr",6,"miss_2",7,12,"Hexagonal-based pyramid","Draw the 2 missing slant edges from the apex to the hexagonal base","7 faces"],
        ["param","pyr",6,"miss_3",7,12,"Hexagonal-based pyramid","Draw the 3 missing slant edges from the apex to the hexagonal base","7 vertices"],
        ["param","pyr",6,"inv_a",7,12,"Inverted hexagonal-based pyramid","Draw the 4 missing slant edges from the bottom apex to the hexagonal base","7 vertices"],
        ["param","pyr",6,"inv_b",7,12,"Inverted hexagonal-based pyramid","Draw the 3 missing slant edges from the bottom apex to the hexagonal base","7 faces"],
        ["param","pyr",7,"miss_3",8,14,"Heptagonal-based pyramid","Draw the 3 missing slant edges from the apex to the 7-sided base","8 faces"],
        ["param","pyr",7,"miss_4",8,14,"Heptagonal-based pyramid","Draw the 4 missing slant edges from the apex to the 7-sided base","8 vertices"],
        ["param","pyr",7,"inv_a",8,14,"Inverted heptagonal-based pyramid","Draw the 4 missing slant edges from the bottom apex to the 7-sided base","8 vertices"],
        ["param","pyr",8,"miss_3",9,16,"Octagonal-based pyramid","Draw the 3 missing slant edges from the apex to the octagonal base","9 faces"],
        ["param","pyr",8,"miss_5",9,16,"Octagonal-based pyramid","Draw the 5 missing slant edges from the apex to the octagonal base","9 vertices"],
        ["param","pyr",8,"inv_a",9,16,"Inverted octagonal-based pyramid","Draw the 5 missing slant edges from the bottom apex to the octagonal base","9 vertices"],
        ["param","pyr",9,"miss_4",10,18,"Nonagonal-based pyramid","Draw the 4 missing slant edges from the apex to the 9-sided base","10 vertices"],
        ["param","pyr",9,"miss_5",10,18,"Nonagonal-based pyramid","Draw the 5 missing slant edges from the apex to the 9-sided base","10 faces"],
        ["param","pyr",10,"miss_5",11,20,"Decagonal-based pyramid","Draw the 5 missing slant edges from the apex to the 10-sided base","11 vertices"],
        ["param","pyr",10,"miss_6",11,20,"Decagonal-based pyramid","Draw the 6 missing slant edges from the apex to the 10-sided base","11 faces"],
        ["param","prism",3,"upright_a",6,9,"Upright triangular prism","Draw the 2 missing vertical edges connecting the triangular faces","5 faces"],
        ["param","prism",3,"upright_b",6,9,"Upright triangular prism","Draw the missing top triangular face edges and vertical edge","6 vertices"],
        ["param","prism",3,"horiz_l",6,9,"Triangular prism","Draw the 3 missing back edges of the horizontal triangular prism","5 faces"],
        ["param","box",4,"cube_left",8,12,"Cube","Draw the missing left-back and top edges of the cube","6 square faces"],
        ["param","box",4,"cube_deep",8,12,"Cube","Draw the 4 missing back edges of the cube","8 vertices"],
        ["param","box",4,"tall_a",8,12,"Tall cuboid","Draw the 4 missing back and top edges of the tall cuboid","6 faces"],
        ["param","box",4,"tall_b",8,12,"Tall cuboid","Draw the missing right-side edges of the tall cuboid","8 vertices"],
        ["param","box",4,"flat_a",8,12,"Flat cuboid","Draw the 4 missing top and back edges of the flat cuboid","6 rectangular faces"],
        ["param","box",4,"wide_l",8,12,"Wide cuboid","Draw the 4 missing back-left edges of the wide cuboid","8 vertices"],
        ["param","prism",5,"miss_2",10,15,"Pentagonal prism","Draw the 2 missing vertical edges of the pentagonal prism","7 faces"],
        ["param","prism",5,"miss_4",10,15,"Pentagonal prism","Draw the 4 missing vertical edges of the pentagonal prism","10 vertices"],
        ["param","prism",6,"miss_2",12,18,"Hexagonal prism","Draw the 2 missing vertical edges of the hexagonal prism","8 faces"],
        ["param","prism",6,"miss_3",12,18,"Hexagonal prism","Draw the 3 missing vertical edges of the hexagonal prism","12 vertices"],
        ["param","prism",7,"miss_3",14,21,"Heptagonal prism","Draw the 3 missing vertical edges of the heptagonal prism","14 vertices"],
        ["param","prism",7,"miss_4",14,21,"Heptagonal prism","Draw the 4 missing vertical edges of the heptagonal prism","9 faces"],
        ["param","prism",8,"miss_4",16,24,"Octagonal prism","Draw the 4 missing vertical edges of the octagonal prism","16 vertices"],
        ["param","prism",8,"miss_5",16,24,"Octagonal prism","Draw the 5 missing vertical edges of the octagonal prism","10 faces"],
        ["param","prism",9,"miss_5",18,27,"Nonagonal prism","Draw the 5 missing vertical edges of the nonagonal prism","18 vertices"],
        ["param","prism",10,"miss_6",20,30,"Decagonal prism","Draw the 6 missing vertical edges of the decagonal prism","20 vertices"],
        ["param","prism",10,"miss_5",20,30,"Decagonal prism","Draw the 5 missing vertical edges of the decagonal prism","12 faces"],
      ],
      render(v) {
        if (v[0] !== 'param') {
          const [kind, verts, edges, solidName, hint] = v;
          const mk = (complete) => {
            const miss = complete ? 'stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"' : 'stroke="none"';
            let b = '';
            if (kind === 'sq_pyr_a' || kind === 'sq_pyr_b') {
              const p = kind === 'sq_pyr_a';
              b = `<polygon points="48,110 92,94 176,104 132,122" fill="none" stroke="#111" stroke-width="1.4"/>
                <line x1="110" y1="22" x2="132" y2="122" stroke="#111" stroke-width="1.4"/>
                <line x1="110" y1="22" x2="${p ? 176 : 48}" y2="${p ? 104 : 110}" stroke="#111" stroke-width="1.4"/>
                <line x1="110" y1="22" x2="${p ? 48 : 176}" y2="${p ? 110 : 104}" ${miss}/>
                <line x1="110" y1="22" x2="92" y2="94" ${miss}/>`;
            } else if (kind === 'tri_pyr_a' || kind === 'tri_pyr_b') {
              b = `<polygon points="56,112 132,122 178,96" fill="none" stroke="#111" stroke-width="1.4"/>
                <line x1="118" y1="22" x2="132" y2="122" stroke="#111" stroke-width="1.4"/>
                <line x1="118" y1="22" x2="${kind === 'tri_pyr_a' ? 178 : 56}" y2="${kind === 'tri_pyr_a' ? 96 : 112}" stroke="#111" stroke-width="1.4"/>
                <line x1="118" y1="22" x2="${kind === 'tri_pyr_a' ? 56 : 178}" y2="${kind === 'tri_pyr_a' ? 112 : 96}" ${miss}/>`;
            } else if (kind === 'tri_prism_a' || kind === 'tri_prism_b') {
              b = `<polygon points="44,116 116,116 80,44" fill="none" stroke="#111" stroke-width="1.4"/>
                <line x1="116" y1="116" x2="188" y2="98" stroke="#111" stroke-width="1.4"/>
                <line x1="44" y1="116" x2="116" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
                <line x1="116" y1="98" x2="188" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
                <line x1="80" y1="44" x2="152" y2="26" ${miss}/>
                <line x1="152" y1="26" x2="188" y2="98" ${miss}/>
                <line x1="152" y1="26" x2="116" y2="98" ${miss}/>`;
            } else if (kind.startsWith('cub')) {
              const w = kind.startsWith('cube') ? 68 : 104, h = kind.endsWith('_a') ? 64 : 52;
              const x = 48, y = 50, dx = 28, dy = -22;
              b = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="1.4"/>
                <line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="#111" stroke-width="1.4"/>
                <line x1="${x + dx}" y1="${y + dy}" x2="${x + dx + w}" y2="${y + dy}" ${miss}/>
                <line x1="${x + w}" y1="${y}" x2="${x + dx + w}" y2="${y + dy}" ${miss}/>
                <line x1="${x + dx + w}" y1="${y + dy}" x2="${x + dx + w}" y2="${y + dy + h}" ${miss}/>
                <line x1="${x + w}" y1="${y + h}" x2="${x + dx + w}" y2="${y + dy + h}" ${miss}/>`;
            } else {
              const sides = kind.startsWith('pent') ? 5 : kind.startsWith('hex') ? 6 : kind.startsWith('hep') ? 7 : 8;
              const isPrism = kind.endsWith('prism');
              const pts = [];
              for (let i = 0; i < sides; i++) {
                const a = (i / sides) * 2 * Math.PI + 0.3;
                pts.push([115 + 58 * Math.cos(a), (isPrism ? 104 : 106) + 18 * Math.sin(a)]);
              }
              const pStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
              if (isPrism) {
                const topPts = pts.map(([x, y]) => [x, y - 66]);
                b = `<polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.3"/>
                  <polygon points="${topPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="#111" stroke-width="1.3"/>
                  <line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${topPts[0][0].toFixed(1)}" y2="${topPts[0][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                  <line x1="${pts[1][0].toFixed(1)}" y1="${pts[1][1].toFixed(1)}" x2="${topPts[1][0].toFixed(1)}" y2="${topPts[1][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                  ${pts.slice(2).map(([x, y], i) => `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${topPts[i + 2][0].toFixed(1)}" y2="${topPts[i + 2][1].toFixed(1)}" ${miss}/>`).join('')}`;
              } else {
                b = `<polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.3"/>
                  <line x1="115" y1="20" x2="${pts[0][0].toFixed(1)}" y2="${pts[0][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                  <line x1="115" y1="20" x2="${pts[1][0].toFixed(1)}" y2="${pts[1][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                  ${pts.slice(2).map(([x, y]) => `<line x1="115" y1="20" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" ${miss}/>`).join('')}`;
              }
            }
            return `<svg viewBox="0 0 230 138" width="220" height="132" aria-label="Partial solid diagram">${b}</svg>`;
          };
          return {
            promptHtml: `<p class="q-text">A solid has ${verts} vertices. A part of the solid is drawn below.</p>`,
            diagramHtml: `${mk(false)}<p class="q-text">(a) Complete the drawing. <i>(1 mark — self-check against solution)</i><br>(b) How many edges are there in the solid? <i>(1 mark)</i></p>`,
            answer: { a: null, b: edges },
            solutionHtml: `<b>Answer: (a) ${solidName} (${hint}), (b) ${edges} edges</b>.<div style="margin-top:6px;">${mk(true)}</div>`,
          };
        }
        const [, shapeType, sides, style, , edges, solidName, hint, clueText] = v;
        const mk = (complete) => {
          const miss = complete ? 'stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"' : 'stroke="none"';
          let b = '';
          if (shapeType === 'pyr') {
            const isInv = style.startsWith('inv');
            const baseY = isInv ? 36 : 106;
            const apexY = isInv ? 122 : 18;
            const pts = [];
            for (let i = 0; i < sides; i++) {
              const a = (i / sides) * 2 * Math.PI + (style.endsWith('b') ? 0.55 : 0.25);
              pts.push([115 + 58 * Math.cos(a), baseY + 17 * Math.sin(a)]);
            }
            const missCnt = style === 'miss_2' || style === 'inv_b' || style === 'inv_left' || style === 'inv_right' || style === 'miss_front' ? 2
              : style === 'miss_3' ? 3 : style === 'miss_4' ? 4 : style === 'miss_5' ? 5 : style === 'miss_6' ? 6 : Math.max(1, sides - 2);
            const keepCnt = Math.max(1, sides - missCnt);
            const shift = style === 'miss_front' || style === 'inv_right' ? 2 : style === 'inv_a' ? 1 : 0;
            const pStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
            b = `<polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.35"/>`;
            for (let i = 0; i < sides; i++) {
              const idx = (i + shift) % sides;
              const [x, y] = pts[idx];
              b += `<line x1="115" y1="${apexY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" ${i < keepCnt ? 'stroke="#111" stroke-width="1.4"' : miss}/>`;
            }
          } else if (shapeType === 'box') {
            const cfgs = {
              cube_left:  { x: 76, y: 50, w: 66, h: 66, dx: -28, dy: -22 },
              cube_deep:  { x: 52, y: 48, w: 68, h: 68, dx: 36, dy: -24 },
              tall_a:     { x: 72, y: 36, w: 54, h: 86, dx: 28, dy: -18 },
              tall_b:     { x: 84, y: 38, w: 50, h: 84, dx: -28, dy: -18 },
              flat_a:     { x: 36, y: 68, w: 120, h: 42, dx: 30, dy: -26 },
              wide_l:     { x: 72, y: 58, w: 112, h: 56, dx: -30, dy: -24 },
            };
            const { x, y, w, h, dx, dy } = cfgs[style];
            b = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#111" stroke-width="1.4"/>
              <line x1="${x}" y1="${y}" x2="${x + dx}" y2="${y + dy}" stroke="#111" stroke-width="1.4"/>
              <line x1="${x + dx}" y1="${y + dy}" x2="${x + dx + w}" y2="${y + dy}" ${miss}/>
              <line x1="${x + w}" y1="${y}" x2="${x + dx + w}" y2="${y + dy}" ${miss}/>
              <line x1="${x + dx + w}" y1="${y + dy}" x2="${x + dx + w}" y2="${y + dy + h}" ${miss}/>
              <line x1="${x + w}" y1="${y + h}" x2="${x + dx + w}" y2="${y + dy + h}" ${miss}/>`;
          } else if (sides === 3 && style === 'horiz_l') {
            b = `<polygon points="186,116 114,116 150,44" fill="none" stroke="#111" stroke-width="1.4"/>
              <line x1="114" y1="116" x2="42" y2="98" stroke="#111" stroke-width="1.4"/>
              <line x1="186" y1="116" x2="114" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
              <line x1="114" y1="98" x2="42" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
              <line x1="150" y1="44" x2="78" y2="26" ${miss}/>
              <line x1="78" y1="26" x2="42" y2="98" ${miss}/>
              <line x1="78" y1="26" x2="114" y2="98" ${miss}/>`;
          } else {
            const pts = [];
            for (let i = 0; i < sides; i++) {
              const a = (i / sides) * 2 * Math.PI + (style.endsWith('b') ? 0.55 : 0.2);
              pts.push([115 + 56 * Math.cos(a), 106 + 17 * Math.sin(a)]);
            }
            const topPts = pts.map(([x, y]) => [x, y - 68]);
            const missCnt = style === 'miss_2' || style === 'upright_a' ? 2 : style === 'miss_3' ? 3 : style === 'miss_4' ? 4 : style === 'miss_5' ? 5 : style === 'miss_6' ? 6 : 2;
            const keepCnt = Math.max(1, sides - missCnt);
            b = `<polygon points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="#111" stroke-width="1.35"/>`;
            if (style === 'upright_b') {
              b += `<line x1="${topPts[0][0].toFixed(1)}" y1="${topPts[0][1].toFixed(1)}" x2="${topPts[1][0].toFixed(1)}" y2="${topPts[1][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                <line x1="${topPts[1][0].toFixed(1)}" y1="${topPts[1][1].toFixed(1)}" x2="${topPts[2][0].toFixed(1)}" y2="${topPts[2][1].toFixed(1)}" ${miss}/>
                <line x1="${topPts[2][0].toFixed(1)}" y1="${topPts[2][1].toFixed(1)}" x2="${topPts[0][0].toFixed(1)}" y2="${topPts[0][1].toFixed(1)}" ${miss}/>
                <line x1="${pts[0][0].toFixed(1)}" y1="${pts[0][1].toFixed(1)}" x2="${topPts[0][0].toFixed(1)}" y2="${topPts[0][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                <line x1="${pts[1][0].toFixed(1)}" y1="${pts[1][1].toFixed(1)}" x2="${topPts[1][0].toFixed(1)}" y2="${topPts[1][1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
                <line x1="${pts[2][0].toFixed(1)}" y1="${pts[2][1].toFixed(1)}" x2="${topPts[2][0].toFixed(1)}" y2="${topPts[2][1].toFixed(1)}" ${miss}/>`;
            } else {
              b += `<polygon points="${topPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="none" stroke="#111" stroke-width="1.35"/>`;
              for (let i = 0; i < sides; i++) {
                b += `<line x1="${pts[i][0].toFixed(1)}" y1="${pts[i][1].toFixed(1)}" x2="${topPts[i][0].toFixed(1)}" y2="${topPts[i][1].toFixed(1)}" ${i < keepCnt ? 'stroke="#111" stroke-width="1.4"' : miss}/>`;
              }
            }
          }
          return `<svg viewBox="0 0 230 138" width="220" height="132" aria-label="Partial solid diagram">${b}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">A solid has ${clueText}. A part of the solid is drawn below.</p>`,
          diagramHtml: `${mk(false)}<p class="q-text">(a) Complete the drawing. <i>(1 mark — self-check against solution)</i><br>(b) How many edges are there in the solid? <i>(1 mark)</i></p>`,
          answer: { a: null, b: edges },
          solutionHtml: `<b>Answer: (a) ${solidName} (${hint}), (b) ${edges} edges</b>.<div style="margin-top:6px;">${mk(true)}</div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name of solid' },
        { key: 'b', label: '(b) Total length of edges', unit: 'cm' },
        { key: 'c', label: '(c) Total stars', unit: 'stars' },
      ],
      syllabusObj: [102, 104],
      variants: [
        ["Donna","cube","Cube",["cube"],12,6,9,7],
        ["Asha","cube","Cube",["cube"],12,6,8,5],
        ["Liam","cube","Cube",["cube"],12,6,11,6],
        ["Zoe","cube","Cube",["cube"],12,6,7,9],
        ["Kyle","cube","Cube",["cube"],12,6,12,8],
        ["Maya","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,10,6],
        ["Noah","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,9,8],
        ["Ria","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,12,7],
        ["Tariq","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,11,9],
        ["Sita","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,15,6],
        ["Devon","tri_prism","Triangular prism",["triangular prism"],9,5,8,7],
        ["Elena","tri_prism","Triangular prism",["triangular prism"],9,5,10,9],
        ["Marcus","cube","Cube",["cube"],12,6,15,4],
        ["Priya","cube","Cube",["cube"],12,6,6,11],
        ["Jada","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,14,5],
        ["Rohan","tri_prism","Triangular prism",["triangular prism"],9,5,12,6],
        ["Sonia","cube","Cube",["cube"],12,6,7,9],
        ["Sita","cube","Cube",["cube"],12,6,12,9],
        ["Dina","tri_prism","Triangular prism",["triangular prism"],9,5,19,14],
        ["Sunil","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,21,8],
        ["Nadia","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,22,9],
        ["Liam","cube","Cube",["cube"],12,6,7,13],
        ["Andre","tri_prism","Triangular prism",["triangular prism"],9,5,16,12],
        ["Maya","tri_prism","Triangular prism",["triangular prism"],9,5,6,6],
        ["Sita","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,9,9],
        ["Nadia","tri_prism","Triangular prism",["triangular prism"],9,5,19,14],
        ["Rhea","tri_prism","Triangular prism",["triangular prism"],9,5,19,14],
        ["Shane","cube","Cube",["cube"],12,6,5,13],
        ["Sita","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,8,11],
        ["Ryan","tri_prism","Triangular prism",["triangular prism"],9,5,15,12],
        ["Tessa","tri_prism","Triangular prism",["triangular prism"],9,5,18,6],
        ["Kevin","tri_prism","Triangular prism",["triangular prism"],9,5,12,9],
        ["Keisha","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,18,7],
        ["Dina","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,11,5],
        ["Andre","tri_prism","Triangular prism",["triangular prism"],9,5,17,5],
        ["Jada","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,19,7],
        ["Zoe","tri_prism","Triangular prism",["triangular prism"],9,5,18,15],
        ["Ryan","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,7,14],
        ["Elena","tri_prism","Triangular prism",["triangular prism"],9,5,16,14],
        ["Omar","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,12,3],
        ["Sunil","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,15,11],
        ["Colin","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,13,3],
        ["Brian","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,14,5],
        ["Marcus","tri_prism","Triangular prism",["triangular prism"],9,5,17,3],
        ["Liam","cube","Cube",["cube"],12,6,10,13],
        ["Zara","tri_prism","Triangular prism",["triangular prism"],9,5,6,4],
        ["David","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,9,4],
        ["Kevin","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,6,14],
        ["Sean","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,22,11],
        ["Brian","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,12,8],
        ["Rhea","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,20,14],
        ["Tariq","cube","Cube",["cube"],12,6,18,4],
        ["Sita","cube","Cube",["cube"],12,6,22,14],
        ["Keisha","tri_prism","Triangular prism",["triangular prism"],9,5,16,9],
        ["Andre","tri_prism","Triangular prism",["triangular prism"],9,5,10,4],
        ["Noah","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,16,8],
        ["Kyle","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,17,12],
        ["Colin","tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron"],6,4,7,12],
        ["Kyle","sq_pyr","Square-based pyramid",["square-based pyramid","square based pyramid","square pyramid"],8,5,9,10],
        ["Keisha","cube","Cube",["cube"],12,6,11,11],
        ["Jason","tri_prism","Triangular prism",["triangular prism"],9,5,20,3],
      ],
      render([name, kind, solidLbl, accepts, edges, faces, edgeLen, starsPerFace]) {
        const totEdge = edges * edgeLen, totStars = faces * starsPerFace;
        const pro = ['Donna','Asha','Zoe','Maya','Ria','Sita','Elena','Priya','Jada','Nadia','Tessa','Sonia','Zara','Lana','Dina','Nisha','Rhea','Keisha','Alana','Krystal'].includes(name) ? 'she' : 'he';
        let body = '';
        if (kind === 'cube') {
          body = `<rect x="40" y="34" width="66" height="66" fill="none" stroke="#111" stroke-width="1.5"/>
            <polyline points="40,34 62,14 128,14 128,80 106,100" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="106" y1="34" x2="128" y2="14" stroke="#111" stroke-width="1.5"/>
            <line x1="62" y1="14" x2="62" y2="80" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="40" y1="100" x2="62" y2="80" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="62" y1="80" x2="128" y2="80" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        } else if (kind === 'sq_pyr') {
          body = `<polyline points="34,94 102,102 142,80" fill="none" stroke="#111" stroke-width="1.5"/>
            <polyline points="34,94 74,72 142,80" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="88" y1="14" x2="34" y2="94" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="14" x2="102" y2="102" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="14" x2="142" y2="80" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="14" x2="74" y2="72" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        } else if (kind === 'tri_pyr') {
          body = `<polygon points="88,14 40,94 104,104 138,80" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="14" x2="104" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="40" y1="94" x2="138" y2="80" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        } else {
          body = `<polygon points="28,98 86,98 57,34" fill="none" stroke="#111" stroke-width="1.5"/>
            <polyline points="57,34 128,22 157,86 86,98" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="28" y1="98" x2="99" y2="86" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="99" y1="86" x2="128" y2="22" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
            <line x1="99" y1="86" x2="157" y2="86" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>`;
        }
        return {
          promptHtml: `<p class="q-text">${name} has the solid shown below. Each edge measures ${edgeLen} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 176 112" width="170" height="108" aria-label="Solid diagram">${body}</svg>
          <p class="q-text">(a) What is the name of the solid? <i>(1 mark)</i><br>
          (b) What is the total length of <b>all</b> the edges? <i>(1 mark)</i><br>
          (c) ${name} stuck ${starsPerFace} stars on EACH face. How many stars did ${pro} use? <i>(1 mark)</i></p>`,
          answer: { a: accepts, b: totEdge, c: totStars },
          solutionHtml: `<b>Answer: (a) ${solidLbl}, (b) ${totEdge} cm, (c) ${totStars} stars</b> — A ${solidLbl.toLowerCase()} has ${edges} edges (${edges}&times;${edgeLen} = <b>${totEdge} cm</b>) and ${faces} faces (${faces}&times;${starsPerFace} = <b>${totStars} stars</b>).`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Sketch / describe drawing (self-check)' },
        { key: 'b', label: '(b) Name of quadrilateral' },
      ],
      syllabusObj: [109, 111],
      variants: [
        ["<b>one pair</b> of parallel sides and <b>no</b> right angles","Trapezium",["trapezium","trapezoid"],"56,24 144,24 176,84 24,84"],
        ["<b>two pairs</b> of parallel sides, opposite sides equal, and <b>no</b> right angles","Parallelogram",["parallelogram"],"56,24 176,24 144,84 24,84"],
        ["<b>four equal</b> sides, two pairs of parallel sides, and <b>no</b> right angles","Rhombus",["rhombus"],"62,24 142,24 118,84 38,84"],
        ["<b>two pairs</b> of parallel sides, opposite sides equal (not all equal), and <b>four</b> right angles","Rectangle",["rectangle"],"34,24 166,24 166,84 34,84"],
        ["<b>four equal</b> sides and <b>four</b> right angles","Square",["square"],"66,18 134,18 134,86 66,86"],
        ["<b>two pairs</b> of equal adjacent sides and <b>no</b> parallel sides","Kite",["kite"],"100,12 142,42 100,92 58,42"],
        ["<b>one pair</b> of parallel sides and <b>two</b> right angles","Right-angled trapezium",["right-angled trapezium","right angled trapezium","right trapezium","trapezium","trapezoid"],"40,24 134,24 174,84 40,84"],
        ["<b>only one pair</b> of parallel sides and two equal non-parallel sides (no right angles)","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"56,24 144,24 174,84 26,84"],
        ["<b>four</b> sides of equal length and <b>four</b> 90&deg; angles","Square",["square"],"66,18 134,18 134,86 66,86"],
        ["<b>two pairs</b> of opposite parallel sides where adjacent sides are unequal and <b>no</b> right angles","Parallelogram",["parallelogram"],"52,24 174,24 148,84 26,84"],
        ["<b>exactly one pair</b> of parallel sides and <b>no</b> 90&deg; angles","Trapezium",["trapezium","trapezoid"],"46,24 136,24 178,84 26,84"],
        ["<b>all four</b> sides equal, opposite angles equal, and <b>zero</b> right angles","Rhombus",["rhombus"],"100,14 152,52 100,90 48,52"],
        ["<b>four</b> right angles and <b>two</b> lines of symmetry (longer than it is wide)","Rectangle",["rectangle"],"30,26 170,26 170,82 30,82"],
        ["<b>no</b> parallel sides, <b>one</b> line of symmetry, and two pairs of adjacent equal sides","Kite",["kite"],"100,12 140,38 100,92 60,38"],
        ["<b>two pairs</b> of parallel sides, <b>all</b> sides equal, and <b>two</b> lines of symmetry","Rhombus",["rhombus"],"100,16 156,52 100,88 44,52"],
        ["<b>one pair</b> of parallel opposite sides and <b>four</b> non-right angles","Trapezium",["trapezium","trapezoid"],"60,24 146,24 176,84 24,84"],
        ["<b>four equal</b> sides of 6 cm each and <b>four</b> right angles","Square",["square"],"68,18 132,18 132,82 68,82"],
        ["<b>four equal</b> sides of 9 cm each, <b>four</b> lines of symmetry, and <b>four</b> 90&deg; angles","Square",["square"],"64,16 136,16 136,88 64,88"],
        ["<b>two pairs</b> of parallel sides, <b>equal</b> diagonals that bisect each other at <b>right angles</b>, and all sides equal","Square",["square"],"65,17 135,17 135,87 65,87"],
        ["<b>four</b> right angles and <b>four</b> lines of symmetry","Square",["square"],"67,19 133,19 133,85 67,85"],
        ["all sides measuring <b>7 cm</b> and all angles measuring <b>90&deg;</b>","Square",["square"],"66,18 134,18 134,86 66,86"],
        ["opposite sides measuring <b>9 cm</b> and <b>4 cm</b>, and <b>four</b> right angles","Rectangle",["rectangle"],"28,26 172,26 172,82 28,82"],
        ["opposite sides measuring <b>12 cm</b> and <b>5 cm</b>, two pairs of parallel sides, and <b>four</b> 90&deg; angles","Rectangle",["rectangle"],"24,28 176,28 176,80 24,80"],
        ["<b>two</b> lines of symmetry, <b>four</b> 90&deg; angles, and <b>unequal</b> adjacent sides","Rectangle",["rectangle"],"36,24 164,24 164,84 36,84"],
        ["<b>equal</b> diagonals that bisect each other (not at right angles) and <b>four</b> right angles","Rectangle",["rectangle"],"32,25 168,25 168,83 32,83"],
        ["a length of <b>10 cm</b>, a width of <b>6 cm</b>, and <b>four</b> right angles","Rectangle",["rectangle"],"38,22 162,22 162,86 38,86"],
        ["<b>four equal</b> sides of 8 cm, two angles of <b>60&deg;</b>, and two angles of <b>120&deg;</b>","Rhombus",["rhombus"],"64,22 144,22 116,84 36,84"],
        ["<b>four equal</b> sides of 5 cm, two angles of <b>70&deg;</b>, and two angles of <b>110&deg;</b>","Rhombus",["rhombus"],"60,24 140,24 120,84 40,84"],
        ["<b>four equal</b> sides, diagonals that bisect each other at <b>right angles</b>, and <b>no</b> right-angle corners","Rhombus",["rhombus"],"100,14 154,52 100,90 46,52"],
        ["<b>four equal</b> sides of 10 cm, <b>two</b> lines of symmetry, and <b>zero</b> right angles","Rhombus",["rhombus"],"100,16 158,52 100,88 42,52"],
        ["<b>two pairs</b> of parallel sides, all sides measuring <b>6 cm</b>, and opposite angles of <b>50&deg;</b> and <b>130&deg;</b>","Rhombus",["rhombus"],"68,24 148,24 112,84 32,84"],
        ["all <b>four</b> sides equal in length, <b>two</b> acute angles, and <b>two</b> obtuse angles","Rhombus",["rhombus"],"100,15 150,52 100,89 50,52"],
        ["opposite sides measuring <b>10 cm</b> and <b>6 cm</b>, two pairs of parallel sides, and angles of <b>70&deg;</b> and <b>110&deg;</b>","Parallelogram",["parallelogram"],"54,24 174,24 146,84 26,84"],
        ["opposite sides measuring <b>8 cm</b> and <b>5 cm</b>, <b>no</b> lines of symmetry, and <b>two pairs</b> of parallel sides","Parallelogram",["parallelogram"],"58,24 172,24 142,84 28,84"],
        ["<b>two pairs</b> of parallel sides, <b>zero</b> lines of symmetry, and <b>two</b> acute and <b>two</b> obtuse angles","Parallelogram",["parallelogram"],"60,24 178,24 140,84 22,84"],
        ["opposite sides parallel and equal (<b>11 cm</b> and <b>7 cm</b>), and opposite angles of <b>65&deg;</b> and <b>115&deg;</b>","Parallelogram",["parallelogram"],"50,24 176,24 150,84 24,84"],
        ["diagonals that bisect each other, unequal adjacent sides, <b>two pairs</b> of parallel sides, and <b>no</b> right angles","Parallelogram",["parallelogram"],"52,22 170,22 148,86 30,86"],
        ["opposite sides equal (<b>9 cm</b> and <b>4 cm</b>), opposite angles equal, and <b>no</b> 90&deg; angles","Parallelogram",["parallelogram"],"48,26 178,26 152,82 22,82"],
        ["<b>two pairs</b> of equal adjacent sides measuring <b>5 cm</b> and <b>9 cm</b>, and <b>no</b> parallel sides","Kite",["kite"],"100,10 140,40 100,92 60,40"],
        ["<b>two pairs</b> of equal adjacent sides measuring <b>4 cm</b> and <b>8 cm</b>, and <b>one</b> line of symmetry","Kite",["kite"],"100,12 138,38 100,90 62,38"],
        ["<b>no</b> parallel sides, perpendicular diagonals where only one diagonal is bisected, and <b>one</b> pair of equal opposite angles","Kite",["kite"],"100,14 144,44 100,90 56,44"],
        ["adjacent equal sides of <b>6 cm</b> and <b>10 cm</b>, <b>zero</b> parallel sides, and <b>one</b> pair of equal opposite angles","Kite",["kite"],"100,12 142,40 100,92 58,40"],
        ["<b>one</b> line of symmetry along a diagonal, <b>no</b> parallel sides, and unequal pairs of adjacent sides","Kite",["kite"],"100,10 144,42 100,92 56,42"],
        ["<b>one pair</b> of parallel sides (<b>5 cm</b> and <b>11 cm</b>), equal non-parallel sides of <b>5 cm</b>, and <b>one</b> line of symmetry","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"58,24 142,24 176,84 24,84"],
        ["<b>only one pair</b> of parallel sides (<b>6 cm</b> and <b>14 cm</b>), equal slant sides of <b>5 cm</b>, and <b>two</b> pairs of equal base angles","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"54,26 146,26 178,84 22,84"],
        ["<b>one pair</b> of parallel sides, <b>one</b> line of symmetry, equal diagonals, and <b>no</b> right angles","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"52,24 148,24 174,84 26,84"],
        ["<b>exactly one pair</b> of parallel sides (<b>4 cm</b> and <b>10 cm</b>) and two equal slanted sides of <b>5 cm</b>","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"60,24 140,24 172,84 28,84"],
        ["<b>one pair</b> of parallel sides, <b>two</b> equal acute base angles, and <b>two</b> equal obtuse angles","Isosceles trapezium",["isosceles trapezium","trapezium","trapezoid","isosceles trapezoid"],"56,22 144,22 178,86 22,86"],
        ["<b>only one pair</b> of parallel sides (<b>5 cm</b> and <b>9 cm</b>) and <b>two</b> right angles","Right-angled trapezium",["right-angled trapezium","right angled trapezium","right trapezium","trapezium","trapezoid"],"42,24 130,24 172,84 42,84"],
        ["<b>one pair</b> of parallel sides (<b>6 cm</b> and <b>10 cm</b>), a vertical side of <b>3 cm</b>, and <b>two</b> 90&deg; angles","Right-angled trapezium",["right-angled trapezium","right angled trapezium","right trapezium","trapezium","trapezoid"],"38,26 134,26 174,84 38,84"],
        ["<b>exactly one pair</b> of parallel sides, <b>two</b> right angles, <b>one</b> acute angle, and <b>one</b> obtuse angle","Right-angled trapezium",["right-angled trapezium","right angled trapezium","right trapezium","trapezium","trapezoid"],"40,22 128,22 174,86 40,86"],
        ["<b>one pair</b> of parallel sides (<b>4 cm</b> and <b>10 cm</b>), <b>two</b> right angles, and a slanted side of <b>10 cm</b>","Right-angled trapezium",["right-angled trapezium","right angled trapezium","right trapezium","trapezium","trapezoid"],"44,20 120,20 170,86 44,86"],
        ["<b>only one pair</b> of parallel sides (<b>4 cm</b> and <b>10 cm</b>), unequal slant sides (<b>5 cm</b> and <b>7 cm</b>), and <b>no</b> right angles","Trapezium",["trapezium","trapezoid"],"54,24 128,24 178,84 24,84"],
        ["<b>one pair</b> of parallel sides (<b>6 cm</b> and <b>12 cm</b>), <b>no</b> lines of symmetry, and <b>no</b> right angles","Trapezium",["trapezium","trapezoid"],"48,24 134,24 178,84 24,84"],
        ["<b>exactly one pair</b> of parallel sides and <b>four</b> unequal sides (<b>no</b> right angles)","Trapezium",["trapezium","trapezoid"],"50,24 130,24 178,84 22,84"],
        ["<b>only one pair</b> of parallel sides, <b>zero</b> lines of symmetry, and <b>zero</b> right angles","Trapezium",["trapezium","trapezoid"],"58,24 136,24 180,84 22,84"],
        ["<b>one pair</b> of parallel sides (<b>5 cm</b> and <b>12 cm</b>) and two unequal non-parallel sides (<b>6 cm</b> and <b>8 cm</b>)","Trapezium",["trapezium","trapezoid"],"52,24 126,24 178,84 26,84"],
        ["<b>four</b> equal sides of <b>12 cm</b> and diagonals of <b>equal</b> length","Square",["square"],"66,18 134,18 134,86 66,86"],
        ["<b>two pairs</b> of parallel sides, adjacent sides of <b>14 cm</b> and <b>7 cm</b>, and <b>four</b> right angles","Rectangle",["rectangle"],"26,28 174,28 174,80 26,80"],
        ["<b>four</b> equal sides of <b>7 cm</b> and opposite angles of <b>80&deg;</b> and <b>100&deg;</b>","Rhombus",["rhombus"],"58,24 138,24 122,84 42,84"],
        ["opposite sides of <b>12 cm</b> and <b>7 cm</b>, <b>two pairs</b> of parallel sides, and opposite angles of <b>55&deg;</b> and <b>125&deg;</b>","Parallelogram",["parallelogram"],"62,24 178,24 138,84 22,84"],
      ],
      render([propsHtml, label, accepts, polyPts]) {
        return {
          promptHtml: `<p class="q-text">(a) Draw a quadrilateral with ${propsHtml}. <i>(2 marks — self-check against solution)</i><br>(b) Write the name of the quadrilateral. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: null, b: accepts },
          solutionHtml: `<b>Answer: (b) ${label}</b>.<div style="margin-top:6px;"><svg viewBox="0 0 200 100" width="190" height="95"><polygon points="${polyPts}" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/></svg></div>`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[7,6],[7,7],[5,10],[10,10],[10,6]],
        [[6,6],[6,8],[4,10],[11,10],[11,6]],
        [[5,6],[5,9],[8,11],[11,9],[11,6]],
        [[6,6],[4,9],[6,11],[10,11],[10,6]],
        [[5,6],[7,8],[5,10],[11,10],[11,6]],
        [[4,6],[4,8],[7,8],[7,11],[11,11],[11,6]],
        [[6,6],[6,10],[9,10],[12,8],[12,6]],
        [[5,6],[3,9],[8,9],[8,11],[11,11],[11,6]],
        [[7,6],[5,8],[7,10],[11,10],[11,6]],
        [[4,6],[6,10],[10,10],[12,6]],
        [[6,6],[6,7],[4,9],[6,11],[11,11],[11,6]],
        [[5,6],[5,10],[9,10],[9,8],[12,8],[12,6]],
        [[7,6],[4,10],[9,10],[11,8],[11,6]],
        [[5,6],[5,8],[3,10],[10,10],[10,6]],
        [[6,6],[8,8],[6,11],[11,11],[11,6]],
        [[4,6],[4,10],[8,10],[11,7],[11,6]],
        [[3,6],[3,9],[6,9],[6,11],[10,11],[10,6]],
        [[4,6],[4,11],[8,11],[8,8],[12,8],[12,6]],
        [[5,6],[2,9],[5,11],[11,11],[11,6]],
        [[4,6],[4,8],[2,10],[7,10],[7,11],[12,11],[12,6]],
        [[3,6],[5,9],[3,11],[10,11],[10,8],[13,8],[13,6]],
        [[6,6],[3,8],[6,10],[9,10],[12,8],[12,6]],
        [[4,6],[4,9],[7,11],[11,11],[11,9],[13,9],[13,6]],
        [[5,6],[5,10],[8,8],[11,10],[11,6]],
        [[3,6],[3,10],[7,10],[9,11],[12,11],[12,6]],
        [[4,6],[6,8],[4,10],[8,10],[10,11],[12,11],[12,6]],
        [[6,6],[6,9],[3,9],[3,11],[11,11],[11,6]],
        [[3,6],[6,11],[9,8],[12,11],[13,6]],
        [[5,6],[2,8],[5,8],[5,11],[10,11],[10,8],[13,8],[13,6]],
        [[4,6],[4,10],[6,10],[6,11],[10,11],[10,10],[12,10],[12,6]],
        [[5,6],[3,10],[7,11],[11,10],[13,6]],
        [[6,6],[4,8],[4,11],[9,11],[12,8],[12,6]],
        [[3,6],[3,8],[5,8],[5,10],[9,10],[9,11],[12,11],[12,6]],
        [[4,6],[7,9],[4,11],[11,11],[13,9],[13,6]],
        [[5,6],[5,9],[2,11],[9,11],[12,9],[12,6]],
        [[3,6],[5,10],[9,10],[9,11],[12,11],[12,8],[14,8],[14,6]],
        [[6,6],[6,8],[3,11],[10,11],[10,8],[13,6]],
        [[4,6],[2,9],[6,9],[8,11],[12,11],[12,6]],
        [[5,6],[7,9],[5,11],[9,11],[11,9],[11,6]],
        [[3,6],[3,11],[6,9],[9,11],[12,11],[12,6]],
        [[4,6],[4,7],[2,9],[5,11],[11,11],[11,6]],
        [[6,6],[3,10],[7,10],[10,11],[13,8],[13,6]],
        [[5,6],[5,7],[8,7],[8,10],[12,10],[12,6]],
        [[3,6],[3,9],[7,11],[11,9],[11,6]],
        [[4,6],[4,10],[7,10],[7,8],[11,8],[11,11],[13,11],[13,6]],
        [[6,6],[4,9],[7,11],[11,11],[13,8],[13,6]],
        [[3,6],[6,8],[6,11],[10,11],[13,8],[13,6]],
        [[5,6],[3,9],[5,9],[5,11],[12,11],[12,6]],
        [[4,6],[4,9],[6,11],[9,9],[12,11],[12,6]],
        [[6,6],[6,10],[4,10],[4,11],[12,11],[12,6]],
        [[3,6],[3,8],[6,11],[10,11],[10,9],[13,9],[13,6]],
        [[5,6],[2,10],[8,10],[11,11],[11,6]],
        [[4,6],[6,10],[8,8],[10,10],[12,6]],
        [[6,6],[3,7],[3,10],[8,10],[11,7],[11,6]],
        [[3,6],[3,10],[6,10],[8,8],[11,10],[13,10],[13,6]],
        [[5,6],[5,8],[8,11],[12,11],[12,8],[14,6]],
        [[4,6],[4,11],[7,11],[10,9],[13,9],[13,6]],
        [[6,6],[4,7],[4,10],[9,10],[9,11],[12,11],[12,6]],
        [[3,6],[5,8],[5,11],[11,11],[13,8],[13,6]],
        [[5,6],[2,9],[6,11],[10,9],[13,9],[13,6]],
        [[4,6],[4,8],[7,11],[10,8],[12,10],[12,6]],
      ],
      render(botPts) {
        const topPts = botPts.map(([c, r]) => [c, 12 - r]);
        const cell = 21, ox = 24, oy = 14, cols = 16, rows = 12;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.7"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.7"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyY = oy + 6 * cell;
        return {
          promptHtml: '<p class="q-text">Complete the shape below using the line <b>XY</b> as the line of symmetry. <i>(Click grid points above XY to trace the reflected shape.)</i></p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="384" height="280" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="${cols}" data-maxr="6">
            <defs><pattern id="q39-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#e5e7eb"/><line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1.2"/>
            </pattern></defs>
            ${g}
            <polygon points="${toStr(botPts)}" fill="url(#q39-hatch)" stroke="#111" stroke-width="2"/>
            <line x1="${ox - 10}" y1="${xyY}" x2="${ox + cols * cell + 10}" y2="${xyY}" stroke="#111" stroke-width="2.2"/>
            <text x="${ox - 16}" y="${xyY + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700" font-style="italic">X</text>
            <text x="${ox + cols * cell + 16}" y="${xyY + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700" font-style="italic">Y</text>
            <polyline class="sym-sol" points="${toStr(topPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${6 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: topPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect every corner vertically across horizontal line <b>XY</b>: ${topPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', unit: 'boys',
      syllabusObj: [180, 181],
      variants: [
        [6,[["Football",4],["Cricket",3.5],["Tennis",2.5],["Basketball",2.5]],3],
        [8,[["Football",4],["Cricket",3],["Tennis",2.5],["Basketball",2]],3],
        [4,[["Football",5],["Cricket",4.5],["Tennis",3],["Basketball",3.5]],3],
        [6,[["Football",4.5],["Cricket",3],["Tennis",2],["Basketball",3.5]],2],
        [10,[["Football",3.5],["Cricket",4],["Tennis",2],["Basketball",2.5]],3],
        [8,[["Football",4.5],["Cricket",3.5],["Tennis",1.5],["Basketball",3]],1],
        [6,[["Football",5],["Cricket",3.5],["Tennis",2.5],["Basketball",3]],0],
        [12,[["Football",3],["Cricket",2.5],["Tennis",2],["Basketball",2.5]],3],
        [4,[["Football",4.5],["Cricket",4],["Tennis",3.5],["Basketball",2.5]],2],
        [8,[["Football",5],["Cricket",2.5],["Tennis",3],["Basketball",3.5]],3],
        [6,[["Football",3.5],["Cricket",4.5],["Tennis",2],["Basketball",4]],1],
        [10,[["Football",4],["Cricket",3.5],["Tennis",2.5],["Basketball",3]],3],
        [4,[["Football",5],["Cricket",3.5],["Tennis",4],["Basketball",3]],1],
        [6,[["Football",4.5],["Cricket",4],["Tennis",3],["Basketball",2.5]],3],
        [8,[["Football",3.5],["Cricket",4],["Tennis",2.5],["Basketball",4.5]],3],
        [10,[["Football",4.5],["Cricket",3],["Tennis",2.5],["Basketball",3.5]],2],
        [10,[["Football",4.5],["Cricket",4],["Swimming",1.5],["Basketball",3]],3],
        [16,[["Football",2.5],["Cricket",2],["Swimming",2],["Basketball",3]],2],
        [16,[["Football",4],["Cricket",1.5],["Tennis",4.5],["Basketball",4]],1],
        [4,[["Football",4],["Track",2],["Tennis",2],["Volleyball",2.5]],0],
        [6,[["Football",3.5],["Cricket",1.5],["Tennis",4.5],["Basketball",2.5]],0],
        [12,[["Football",1.5],["Track",3.5],["Tennis",3],["Volleyball",4]],1],
        [10,[["Football",1.5],["Cricket",5],["Swimming",4.5],["Basketball",2]],2],
        [14,[["Football",5],["Track",2],["Tennis",4],["Volleyball",2.5]],0],
        [10,[["Football",4],["Track",2.5],["Tennis",2],["Volleyball",3.5]],3],
        [4,[["Cricket",1.5],["Hockey",4],["Tennis",4.5],["Basketball",3]],3],
        [10,[["Football",2.5],["Cricket",3.5],["Tennis",5],["Basketball",5]],2],
        [12,[["Cricket",2],["Hockey",5],["Tennis",1.5],["Basketball",3.5]],2],
        [12,[["Football",3.5],["Cricket",4.5],["Tennis",3.5],["Basketball",5]],3],
        [16,[["Cricket",3.5],["Hockey",3.5],["Tennis",2.5],["Basketball",5]],1],
        [10,[["Football",4],["Cricket",3],["Tennis",4.5],["Basketball",3]],3],
        [12,[["Football",3.5],["Cricket",3.5],["Swimming",2],["Basketball",2.5]],3],
        [6,[["Football",4],["Track",3.5],["Tennis",2.5],["Volleyball",3]],1],
        [8,[["Football",3],["Cricket",1.5],["Tennis",3.5],["Basketball",4]],1],
        [14,[["Cricket",2.5],["Hockey",4],["Tennis",4.5],["Basketball",4]],2],
        [8,[["Cricket",5],["Hockey",4],["Tennis",2],["Basketball",1.5]],3],
        [14,[["Football",2],["Cricket",2],["Swimming",4.5],["Basketball",3]],2],
        [14,[["Football",4],["Track",2],["Tennis",4.5],["Volleyball",4.5]],1],
        [8,[["Football",2.5],["Cricket",5],["Tennis",4],["Basketball",2]],1],
        [14,[["Football",2],["Cricket",5],["Swimming",1.5],["Basketball",2.5]],3],
        [10,[["Football",5],["Track",3],["Tennis",1.5],["Volleyball",3.5]],3],
        [4,[["Football",4.5],["Cricket",3.5],["Swimming",3.5],["Basketball",4]],2],
        [12,[["Football",1.5],["Track",5],["Tennis",3],["Volleyball",5]],1],
        [12,[["Football",3],["Cricket",1.5],["Swimming",5],["Basketball",4]],2],
        [14,[["Football",4.5],["Cricket",4],["Swimming",4.5],["Basketball",2]],2],
        [12,[["Football",1.5],["Cricket",2],["Tennis",4],["Basketball",4.5]],0],
        [12,[["Football",2],["Cricket",3.5],["Tennis",3],["Basketball",1.5]],0],
        [16,[["Cricket",2],["Hockey",2.5],["Tennis",2.5],["Basketball",2.5]],0],
        [8,[["Football",5],["Track",3.5],["Tennis",5],["Volleyball",2.5]],2],
        [8,[["Football",4.5],["Cricket",2.5],["Swimming",3],["Basketball",3.5]],0],
        [12,[["Football",3.5],["Cricket",1.5],["Tennis",2],["Basketball",1.5]],3],
        [12,[["Football",4],["Cricket",3.5],["Swimming",5],["Basketball",5]],0],
        [10,[["Football",2.5],["Track",2.5],["Tennis",1.5],["Volleyball",3]],0],
        [8,[["Cricket",3],["Hockey",1.5],["Tennis",4.5],["Basketball",2.5]],0],
        [8,[["Cricket",2.5],["Hockey",4.5],["Tennis",4],["Basketball",5]],3],
        [10,[["Football",4.5],["Track",4],["Tennis",1.5],["Volleyball",4.5]],3],
        [8,[["Football",3.5],["Cricket",2.5],["Swimming",1.5],["Basketball",3]],0],
        [8,[["Cricket",5],["Hockey",3.5],["Tennis",3],["Basketball",2.5]],3],
        [14,[["Football",4.5],["Cricket",4],["Swimming",4],["Basketball",1.5]],3],
        [6,[["Football",4.5],["Cricket",1.5],["Tennis",5],["Basketball",4.5]],3],
        [16,[["Football",4.5],["Track",4],["Tennis",2.5],["Volleyball",2]],1],
      ],
      render([perIcon, rows, askIdx], S) {
        const sumIcons = rows.reduce((a, r) => a + r[1], 0);
        const totBoys = Math.round(sumIcons * perIcon);
        const [askName, askCnt] = rows[askIdx];
        const ans = Math.round(askCnt * perIcon);
        return {
          promptHtml: `<p class="q-text">The pictograph below shows the sports played by ${totBoys} boys.</p>`,
          diagramHtml: `${S.pictograph('', rows)}<p class="q-text" style="margin-top:6px;">How many boys play ${askName.toLowerCase()}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} boys</b> — Total symbols = ${sumIcons}. Each full circle = ${totBoys} &divide; ${sumIcons} = ${perIcon} boys. ${askName} = ${askCnt} &times; ${perIcon} = <b>${ans} boys</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Pattern rule (self-check)' },
        { key: 'b', label: '(b) Sticks for target item', unit: 'sticks' },
        { key: 'c', label: '(c) Item number' },
        { key: 'd1', label: '(d) Smaller item', unit: 'sticks' },
        { key: 'd2', label: '(d) Larger item', unit: 'sticks' },
      ],
      syllabusObj: [37, 39],
      variants: [
        [3,7,8,11,12,100], [3,6,9,11,13,100], [3,8,10,12,13,100], [3,9,7,11,14,100],
        [2,7,9,12,14,100], [2,8,10,13,14,100], [2,6,8,11,15,100], [2,9,11,12,15,100],
        [4,6,8,10,11,80], [4,7,9,10,12,80], [4,8,7,10,13,80], [1,8,10,9,10,64],
        [1,9,11,9,11,64], [1,7,12,9,12,64], [3,10,9,13,15,100], [2,10,12,14,15,100],
        [5,9,8,13,14,120], [2,12,11,10,15,64], [5,10,13,14,18,120], [2,10,13,9,11,80],
        [4,11,6,11,14,80], [4,9,8,11,15,64], [1,6,9,11,15,80], [5,11,8,13,16,100],
        [3,11,8,9,14,80], [3,7,8,9,11,64], [5,7,8,13,14,100], [2,6,7,9,10,64],
        [1,6,7,11,12,80], [2,9,8,12,14,80], [5,10,11,9,18,64], [4,7,6,11,16,64],
        [1,11,7,13,18,100], [4,8,10,9,17,64], [4,6,10,11,17,120], [4,7,8,11,16,80],
        [1,7,13,11,18,80], [4,7,10,9,17,64], [3,7,9,12,18,100], [1,11,9,12,18,64],
        [5,12,6,13,14,144], [1,12,9,12,14,80], [2,8,13,11,13,64], [3,10,6,10,18,80],
        [2,7,9,13,18,144], [5,7,12,11,18,80], [5,11,6,11,14,80], [1,11,7,11,13,80],
        [3,9,10,9,13,80], [4,11,8,9,13,64], [4,7,9,12,16,80], [5,10,7,11,16,80],
        [2,10,8,12,17,100], [5,10,6,11,12,64], [3,10,9,9,18,80], [5,11,7,10,14,64],
        [2,10,6,11,13,64], [3,10,13,13,15,120], [2,11,9,12,17,64], [5,10,8,10,15,80],
        [2,10,11,9,17,64],
      ],
      render([sh, bItem, cItem, k1, k2, minCut]) {
        const val = (n) => (n + sh) * (n + sh);
        const ansB = val(bItem), cSticks = val(cItem);
        const s1 = k1 * k1, s2 = k2 * k2, sumSticks = s1 + s2;
        return {
          promptHtml: `<p class="q-text">A group of students uses sticks to create craft items. The number of sticks form a pattern as shown below.</p>
            <table class="exam-table" style="width:58%;">
              <tr><th>Item Number</th><th>Number of Sticks Used</th></tr>
              ${[1,2,3,4,5].map((i) => `<tr><td>${i}</td><td>${val(i)}</td></tr>`).join('')}
            </table>
            <p class="q-text">(a) What is the pattern rule for the number of sticks used? <i>(1 mark — self-check)</i><br>
            (b) Using the same rule, how many sticks will be used to make Item number ${bItem}? <i>(1 mark)</i><br>
            (c) For which item number will ${cSticks} sticks be used? <i>(1 mark)</i><br>
            (d) The group decides to use ${sumSticks} sticks to make two items, with each item being made from <b>more than</b> ${minCut} sticks. How many sticks will be used for <b>each</b> item? <i>(2 marks — enter smaller then larger)</i></p>`,
          diagramHtml: '',
          answer: { a: null, b: ansB, c: cItem, d1: s1, d2: s2 },
          solutionHtml: `<b>Answer:</b> (a) Add ${sh} to the item number and square it: (Item Number + ${sh})&sup2;; (b) (${bItem}+${sh})&sup2; = <b>${ansB} sticks</b>; (c) &radic;${cSticks} &minus; ${sh} = <b>Item ${cItem}</b>; (d) Square numbers &gt; ${minCut} that sum to ${sumSticks}: <b>${s1} sticks</b> and <b>${s2} sticks</b> (${k1}&sup2; + ${k2}&sup2; = ${sumSticks}).`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Winston’s points', unit: 'points' },
        { key: 'b', label: '(b) Ricardo’s position', unit: 'position' },
        { key: 'c', label: '(c) Khadija’s next score', unit: 'points' },
      ],
      syllabusObj: [18, 94],
      variants: [
        [820,46,68,5,3,5], [760,38,54,4,2,5], [640,42,58,3,4,5], [900,55,75,6,3,10],
        [720,35,62,5,4,5], [840,48,72,2,5,5], [680,34,56,4,3,5], [960,64,82,7,2,5],
        [780,44,66,3,5,10], [860,52,74,5,2,5], [740,36,64,6,4,5], [880,58,62,4,5,5],
        [620,28,48,2,3,10], [920,66,84,8,3,5], [700,45,55,3,2,10], [800,54,66,5,5,10],
        [820,28,39,7,6,15], [960,42,81,1,4,5], [860,26,79,5,2,5], [700,57,82,2,5,15],
        [500,34,75,6,2,10], [900,26,84,2,6,15], [670,45,91,4,6,10], [715,64,54,7,6,20],
        [528,73,73,5,3,25], [732,63,94,3,5,25], [780,48,92,10,3,15], [592,78,87,7,1,25],
        [640,25,90,4,5,15], [600,75,87,6,4,15], [780,24,90,2,5,20], [850,63,40,3,2,10],
        [740,39,36,8,5,25], [520,49,78,10,4,15], [972,29,82,2,3,25], [600,36,78,8,5,5],
        [580,31,87,4,1,15], [960,31,61,9,1,5], [690,71,78,10,6,20], [960,39,64,6,3,25],
        [605,72,88,8,2,20], [720,52,76,5,1,10], [740,69,39,9,5,10], [980,50,87,7,3,5],
        [985,29,76,4,4,20], [640,75,88,5,1,15], [770,52,82,2,2,10], [880,66,58,5,2,15],
        [960,41,94,6,3,15], [620,47,54,8,2,5], [730,62,95,5,1,10], [540,60,94,9,4,5],
        [755,30,63,8,3,20], [740,56,46,3,3,5], [632,48,56,9,5,25], [640,52,57,7,2,5],
        [680,55,43,7,1,5], [880,50,71,1,6,5], [700,43,68,1,6,5], [600,38,89,10,6,10],
        [835,53,59,8,3,20],
      ],
      render([kPts, fewerR, moreW, kPos, betw, pct]) {
        const ric = kPts - fewerR, win = ric - moreW;
        const rPos = kPos + betw + 1;
        const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th');
        const nextK = kPts + (kPts * pct) / 100;
        const words = ['zero','one','two','three','four','five','six'];
        return {
          promptHtml: `<p class="q-text">Khadija scored ${kPts} points in a mathematics competition. Ricardo scored ${fewerR} fewer points than Khadija and ${moreW} more than Winston.<br>
            (a) How many points did Winston score? <i>(2 marks)</i><br>
            (b) Khadija placed ${ord(kPos)} in the competition and there were ${words[betw]} students between her and Ricardo. At what position did Ricardo place? <i>(1 mark)</i><br>
            (c) Khadija wants to increase her score by ${pct}% in her next competition. How many points should she obtain in her next competition? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: win, b: [ord(rPos), String(rPos)], c: nextK },
          solutionHtml: `<b>Answer: (a) ${win} points, (b) ${ord(rPos)}, (c) ${nextK} points</b> — Ricardo = ${kPts} &minus; ${fewerR} = ${ric}; Winston = ${ric} &minus; ${moreW} = <b>${win}</b>. Position = ${kPos} + ${betw} + 1 = <b>${ord(rPos)}</b>. Next score = ${kPts} + (${pct}% of ${kPts} = ${(kPts * pct) / 100}) = <b>${nextK}</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Remaining to pay', prefix: '$' },
        { key: 'b', label: '(b) New balance', prefix: '$' },
        { key: 'c', label: '(c) Paid in second year', prefix: '$' },
      ],
      syllabusObj: [95, 99],
      variants: [
        ["Sita",4065,1385,20,3], ["Asha",3850,1250,20,3],
        ["Ria",4500,1500,20,3], ["Maya",5200,1600,20,3],
        ["Nadia",3600,1200,25,4], ["Priya",4200,1400,20,3],
        ["Tessa",4850,1250,10,3], ["Krystal",3920,1120,20,3],
        ["Sonia",5150,1550,25,4], ["Zara",4400,1600,10,3],
        ["Elena",3760,1360,20,3], ["Lana",5400,1800,20,3],
        ["Dina",4620,1420,15,3], ["Nisha",4100,1300,25,4],
        ["Rhea",4960,1360,20,3], ["Jada",4320,1520,15,3],
        ["Rachel",2800,1100,10,4], ["Sara",3850,2150,10,4],
        ["Jada",4750,2150,25,4], ["Rhea",3850,1950,20,2],
        ["Ria",4050,2150,20,4], ["Leah",6600,1800,10,2],
        ["Alana",6600,1800,10,2], ["Rhea",6450,1650,15,4],
        ["Rachel",6050,1750,20,2], ["Hannah",6500,2100,15,4],
        ["Rachel",6500,2000,15,2], ["Sita",3700,1500,20,3],
        ["Simone",4950,1050,25,2], ["Ria",3750,1550,10,4],
        ["Asha",3750,1250,15,4], ["Priya",5500,2100,20,4],
        ["Camille",5750,1950,15,4], ["Sara",5950,1150,25,3],
        ["Kavita",4300,1800,20,3], ["Leah",3400,1500,20,3],
        ["Nia",4200,1600,25,4], ["Camille",5650,1850,25,4],
        ["Sita",5150,1250,15,2], ["Nia",4100,2100,20,4],
        ["Hannah",4600,1500,20,3], ["Lana",5000,1700,25,2],
        ["Simone",5300,1300,20,2], ["Rachel",3500,1600,20,4],
        ["Asha",3600,1700,25,4], ["Simone",3050,1250,15,4],
        ["Nisha",5600,1700,10,2], ["Leah",4750,2050,15,4],
        ["Tessa",4000,1400,15,4], ["Kayla",6750,2050,25,4],
        ["Sita",5200,2000,20,3], ["Elena",4200,2000,15,4],
        ["Hannah",4000,1200,10,3], ["Tessa",6400,1900,25,4],
        ["Sita",4650,2050,20,4], ["Asha",5250,1050,25,2],
        ["Dina",4500,1700,15,4], ["Shania",4200,1300,20,2],
        ["Mala",5650,1950,20,4], ["Elena",5850,1650,15,4],
        ["Kayla",3300,1400,20,3],
      ],
      render([name, price, down, rate, mult]) {
        const rem = price - down;
        const interest = (rem * rate) / 100;
        const bal = rem + interest;
        const yr2 = bal / (mult + 1);
        const multWords = { 2: 'twice', 3: 'three times', 4: 'four times' };
        return {
          promptHtml: `<p class="q-text">${name} bought the washing machine shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 112" width="200" height="108" aria-label="Washing machine with price tag">
            <rect x="24" y="10" width="84" height="94" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="24" y1="28" x2="108" y2="28" stroke="#111" stroke-width="1.2"/>
            <circle cx="38" cy="19" r="3.5" fill="none" stroke="#111" stroke-width="1.1"/>
            <circle cx="50" cy="19" r="3.5" fill="none" stroke="#111" stroke-width="1.1"/>
            <circle cx="62" cy="19" r="3.5" fill="none" stroke="#111" stroke-width="1.1"/>
            <circle cx="92" cy="19" r="5" fill="none" stroke="#111" stroke-width="1.1"/>
            <line x1="92" y1="14" x2="92" y2="24" stroke="#111" stroke-width="1.1"/>
            <circle cx="66" cy="64" r="22" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
            <line x1="108" y1="54" x2="132" y2="54" stroke="#111" stroke-width="1.1"/>
            <polygon points="132,54 142,42 196,42 196,66 142,66" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="141" cy="54" r="2.2" fill="#111"/>
            <text x="169" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${price}</text>
          </svg>
          <p class="q-text">(a) She made a first payment of $${down}. How much money does she still have to pay? <i>(1 mark)</i><br>
          (b) ${name} was charged ${rate}% interest on the remaining money. Calculate her new balance. <i>(2 marks)</i><br>
          (c) ${name} paid the balance in 2 years. The amount paid in the first year was <b>${multWords[mult]}</b> the amount paid in the second year. Calculate the amount of money ${name} paid in the second year. <i>(2 marks)</i></p>`,
          answer: { a: rem, b: bal, c: yr2 },
          solutionHtml: `<b>Answer: (a) $${rem}, (b) $${bal}, (c) $${yr2}</b> — (a) $${price} &minus; $${down} = <b>$${rem}</b>; (b) ${rate}% of $${rem} = $${interest}, New balance = $${rem} + $${interest} = <b>$${bal}</b>; (c) ${mult} + 1 = ${mult + 1} equal parts &rarr; $${bal} &divide; ${mult + 1} = <b>$${yr2}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'ah', label: '(a) WA 23 hours', unit: 'hours' },
        { key: 'am', label: '(a) WA 23 minutes', unit: 'minutes' },
        { key: 'b', label: '(b) FI 27 arrival', unit: 'p.m.' },
        { key: 'c', label: '(c) BV 25 departure', unit: 'p.m.' },
        { key: 'd', label: '(d) Delayed flight arrival', unit: 'p.m.' },
      ],
      syllabusObj: [175, 177],
      variants: [
        [6,30,10,40,11,45,2,5,21,45,1,35,1,40,10,0,2,30,"2 1/2"],
        [7,15,11,35,11,20,2,25,20,50,1,25,1,50,9,30,2,30,"2 1/2"],
        [6,45,10,20,11,30,2,15,21,30,1,45,1,35,10,15,2,30,"2 1/2"],
        [7,10,11,50,11,50,2,20,22,15,1,40,1,45,9,45,2,30,"2 1/2"],
        [6,20,9,55,11,15,2,35,20,40,1,50,1,30,10,30,2,30,"2 1/2"],
        [7,25,11,10,11,40,2,10,21,20,1,35,1,55,10,0,1,30,"1 1/2"],
        [6,50,11,15,11,25,2,40,22,10,1,25,1,40,10,20,1,30,"1 1/2"],
        [7,35,11,55,11,55,2,15,21,55,1,40,1,25,9,50,2,30,"2 1/2"],
        [6,15,10,5,11,35,2,50,20,25,1,30,1,45,10,10,2,30,"2 1/2"],
        [7,40,11,25,11,10,2,30,21,40,1,55,1,50,10,5,1,30,"1 1/2"],
        [6,35,10,50,11,45,2,25,22,20,1,35,1,35,9,40,2,30,"2 1/2"],
        [7,5,11,40,11,20,2,45,20,35,1,20,1,40,10,25,1,30,"1 1/2"],
        [6,55,10,30,11,50,2,5,21,15,1,45,1,55,9,35,2,30,"2 1/2"],
        [7,20,11,5,11,30,2,35,22,5,1,50,1,30,10,15,2,30,"2 1/2"],
        [6,40,11,20,11,15,2,55,20,55,1,30,1,45,9,55,1,30,"1 1/2"],
        [7,30,11,45,11,40,2,20,21,35,1,25,1,35,10,10,2,30,"2 1/2"],
        [6,10,9,35,11,10,3,10,22,25,1,20,1,40,10,45,1,30,"1 1/2"],
        [7,35,11,25,10,50,3,35,21,25,1,55,1,30,11,20,1,30,"1 1/2"],
        [6,40,10,25,10,15,2,30,18,5,2,55,1,35,10,30,1,30,"1 1/2"],
        [6,55,9,50,10,40,2,35,22,35,2,10,1,45,11,35,1,30,"1 1/2"],
        [6,35,9,55,11,5,3,20,18,55,1,45,1,50,9,50,2,30,"2 1/2"],
        [6,40,10,55,10,10,2,15,19,35,1,25,1,35,11,30,1,30,"1 1/2"],
        [7,15,10,25,10,25,2,50,20,20,2,10,1,25,10,50,1,30,"1 1/2"],
        [7,30,11,10,10,25,3,15,20,10,2,50,1,40,10,40,2,30,"2 1/2"],
        [7,10,11,40,11,5,3,15,20,35,1,20,1,25,10,30,1,30,"1 1/2"],
        [7,25,11,35,11,50,2,55,20,20,2,55,1,55,10,50,2,30,"2 1/2"],
        [6,15,9,50,11,5,2,35,19,55,2,40,1,50,9,35,2,30,"2 1/2"],
        [6,5,10,30,10,35,3,50,21,25,2,55,1,40,11,15,1,30,"1 1/2"],
        [6,30,10,50,10,50,3,40,19,25,2,40,1,35,11,20,1,30,"1 1/2"],
        [6,35,11,10,11,55,3,15,20,55,1,45,1,45,11,40,1,30,"1 1/2"],
        [6,15,11,5,11,5,3,20,21,5,1,5,1,40,11,40,1,30,"1 1/2"],
        [6,5,10,35,10,15,3,50,22,55,2,30,1,50,10,50,2,30,"2 1/2"],
        [7,10,9,50,10,55,2,15,20,55,2,50,1,55,10,20,2,30,"2 1/2"],
        [7,10,9,50,10,25,3,15,22,45,2,30,1,45,11,25,1,30,"1 1/2"],
        [6,50,10,40,10,40,3,10,21,20,1,45,1,30,9,30,2,30,"2 1/2"],
        [7,15,11,10,11,35,3,10,21,40,2,30,1,40,10,35,2,30,"2 1/2"],
        [6,25,10,20,10,10,3,20,18,20,2,20,1,45,9,35,2,30,"2 1/2"],
        [7,40,10,35,11,30,2,30,22,25,2,15,1,45,9,45,2,30,"2 1/2"],
        [7,5,10,25,11,55,3,30,19,10,1,45,1,25,10,40,2,30,"2 1/2"],
        [7,20,11,30,10,5,2,5,21,30,2,10,1,45,9,55,2,30,"2 1/2"],
        [6,45,9,35,11,55,3,55,21,45,1,30,1,50,11,35,1,30,"1 1/2"],
        [6,25,11,35,11,30,3,15,18,55,2,5,1,55,10,35,2,30,"2 1/2"],
        [7,35,11,50,11,35,2,10,19,10,1,45,1,50,10,40,2,30,"2 1/2"],
        [6,30,11,20,10,25,3,40,19,15,2,20,1,45,11,15,1,30,"1 1/2"],
        [7,5,11,45,10,50,2,40,18,55,2,5,1,55,10,0,2,30,"2 1/2"],
        [7,45,10,25,11,10,3,50,20,5,1,10,1,25,9,55,2,30,"2 1/2"],
        [6,15,10,5,11,15,3,30,20,50,1,5,1,30,10,5,2,30,"2 1/2"],
        [7,30,10,45,10,30,3,10,19,5,1,15,1,30,10,45,1,30,"1 1/2"],
        [7,45,10,55,11,55,3,50,19,25,1,15,1,30,11,20,1,30,"1 1/2"],
        [6,15,11,25,10,40,3,15,22,30,1,55,1,50,9,35,2,30,"2 1/2"],
        [7,50,11,40,11,5,3,45,22,35,1,20,1,35,10,45,1,30,"1 1/2"],
        [6,20,9,50,10,45,2,45,19,30,1,10,1,45,10,0,2,30,"2 1/2"],
        [6,40,11,45,11,25,2,45,19,35,1,30,1,40,9,40,2,30,"2 1/2"],
        [6,15,11,25,10,5,3,45,20,45,2,45,1,50,10,55,1,30,"1 1/2"],
        [7,50,11,35,11,35,2,50,20,5,2,50,1,50,11,15,1,30,"1 1/2"],
        [7,15,10,10,11,35,2,40,21,10,2,50,1,25,10,45,1,30,"1 1/2"],
        [6,5,11,50,10,45,2,35,19,10,1,20,1,35,10,0,2,30,"2 1/2"],
        [6,25,10,45,10,55,2,30,18,5,2,20,1,55,9,30,2,30,"2 1/2"],
        [6,50,9,20,10,5,2,25,21,35,2,45,1,25,10,55,1,30,"1 1/2"],
        [6,50,11,20,10,20,3,5,18,20,2,35,1,35,10,45,2,30,"2 1/2"],
        [6,35,10,55,11,30,3,15,21,20,1,20,1,40,10,35,1,30,"1 1/2"],
      ],
      render([w1h,w1m, w2h,w2m, f1h,f1m, fdh,fdm, b2h,b2m, bdh,bdm, ddh,ddm, dsh,dsm, dlh,dlm, dlLbl], S) {
        const fmt12 = (totMin) => {
          const h24 = Math.floor(totMin / 60) % 24, m = totMin % 60;
          const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
          return `${h12}:${String(m).padStart(2, '0')}`;
        };
        const mkAcc = (tStr) => [tStr, `${tStr} p.m.`, `${tStr} pm`, `${tStr}pm`, `0${tStr}`];
        const aDiff = (w2h * 60 + w2m) - (w1h * 60 + w1m);
        const ah = Math.floor(aDiff / 60), am = aDiff % 60;
        const bStr = fmt12(f1h * 60 + f1m + fdh * 60 + fdm);
        const cStr = fmt12(b2h * 60 + b2m - (bdh * 60 + bdm));
        const dStr = fmt12(dsh * 60 + dsm + dlh * 60 + dlm + ddh * 60 + ddm);
        const dlHtml = dlLbl === '2 1/2' ? S.mixed(2, 1, 2) : S.mixed(1, 1, 2);
        return {
          promptHtml: `<p class="q-text">The chart below shows the departure and arrival times of three flights, WA 23, FI 27 and BV 25.</p>
            <table class="exam-table" style="width:98%;font-size:13.5px;">
              <tr><th rowspan="2">Flight</th><th colspan="2">Departure</th><th colspan="2">Arrival</th><th colspan="2">Time Taken</th></tr>
              <tr><th>From</th><th>Time</th><th>At</th><th>Time</th><th>Hours</th><th>Minutes</th></tr>
              <tr><td><b>WA 23</b></td><td>Piarco</td><td>${fmt12(w1h * 60 + w1m)} a.m.</td><td>Miami</td><td>${fmt12(w2h * 60 + w2m)} a.m.</td><td></td><td></td></tr>
              <tr><td><b>FI 27</b></td><td>Miami</td><td>${fmt12(f1h * 60 + f1m)} a.m.</td><td>New York</td><td></td><td>${fdh}</td><td>${String(fdm).padStart(2, '0')}</td></tr>
              <tr><td><b>BV 25</b></td><td>New York</td><td></td><td>Boston</td><td>${fmt12(b2h * 60 + b2m)} p.m.</td><td>${bdh}</td><td>${String(bdm).padStart(2, '0')}</td></tr>
            </table>
            <p class="q-text">(a) How long was flight WA 23 from Piarco to Miami? <i>(1 mark)</i><br>
            (b) At what time will flight FI 27 arrive in New York? <i>(1 mark)</i><br>
            (c) At what time did flight BV 25 depart New York? <i>(1 mark)</i><br>
            (d) The flying time from Miami to Boston is ${ddh} hour and ${ddm} minutes. A flight was scheduled to depart Miami at ${fmt12(dsh * 60 + dsm)} a.m. The flight left ${dlHtml} hours late. At what time did the flight arrive in Boston? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { ah, am, b: mkAcc(bStr), c: mkAcc(cStr), d: mkAcc(dStr) },
          solutionHtml: `<b>Answer: (a) ${ah} h ${am} min, (b) ${bStr} p.m., (c) ${cStr} p.m., (d) ${dStr} p.m.</b> — (d) Actual departure = ${fmt12(dsh * 60 + dsm + dlh * 60 + dlm)} p.m. + ${ddh} h ${ddm} min = <b>${dStr} p.m.</b>`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Quarter turns', unit: 'quarter turns' },
        { key: 'b', label: '(b) Sally’s direction' },
        { key: 'c1', label: '(c) Option 1: Hit, ___' },
        { key: 'c2', label: '(c) Option 2: Miss, ___' },
        { key: 'd', label: '(d) Least throws', unit: 'throw(s)' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [3,2,0,3,2,0,3,1,0], [2,1,0,2,3,0,1,3,0], [1,0,2,3,1,1,0,2,1], [0,3,1,4,2,1,2,0,3],
        [3,1,0,4,1,2,1,0,2], [1,3,3,3,2,2,3,1,3], [2,0,1,2,4,3,2,3,2], [0,2,2,4,1,3,0,2,0],
        [3,0,0,5,2,0,1,1,2], [1,2,3,4,1,0,3,3,1], [2,3,1,5,2,1,0,0,1], [0,1,2,3,2,1,2,2,3],
        [3,2,1,3,1,2,1,1,0], [1,0,0,4,3,2,3,3,0], [2,1,3,5,2,3,2,0,2], [0,3,2,2,3,3,0,1,2],
        [3,0,2,7,1,1,2,3,0], [2,1,1,3,1,3,0,3,2], [2,1,2,7,4,3,0,0,2], [2,1,2,2,4,1,2,3,2],
        [1,0,2,7,2,2,1,1,0], [2,0,3,2,4,1,0,3,0], [3,0,1,7,2,0,3,2,3], [1,3,0,2,1,1,0,1,0],
        [3,1,3,7,5,2,1,0,1], [1,0,3,4,5,0,3,1,3], [2,3,2,6,1,3,0,0,2], [2,3,0,2,3,3,0,1,3],
        [0,1,1,2,3,2,1,2,3], [1,0,3,2,5,3,2,0,3], [2,0,2,6,3,2,3,3,1], [2,3,0,4,5,1,0,2,1],
        [0,3,0,5,2,3,2,2,1], [2,0,1,7,2,1,0,3,1], [1,3,3,4,1,2,3,0,2], [2,0,2,3,5,0,3,3,1],
        [0,1,1,6,3,2,3,0,2], [0,3,3,3,4,3,2,2,1], [1,2,0,3,5,2,1,1,3], [2,1,3,7,2,1,0,0,3],
        [2,0,1,7,5,1,0,2,3], [3,0,1,5,3,0,1,3,1], [2,3,0,4,2,0,1,0,3], [3,0,1,5,3,2,3,0,2],
        [3,1,3,2,5,1,2,1,0], [2,1,1,2,3,0,3,2,1], [1,3,2,2,3,0,1,3,0], [2,0,0,2,4,1,2,1,0],
        [0,2,1,5,3,0,1,3,2], [3,0,1,5,2,0,1,2,1], [3,1,3,6,4,2,3,3,0], [2,1,3,6,2,2,3,3,2],
        [2,3,0,4,5,1,2,0,2], [2,3,0,5,2,3,2,2,3], [3,2,2,5,3,0,3,2,3], [0,1,3,3,4,0,3,0,2],
        [1,3,2,4,3,0,1,2,1], [1,0,1,6,5,0,3,3,2], [1,3,0,5,1,1,2,2,3], [0,2,0,3,5,1,2,1,0],
        [1,0,2,2,1,0,3,3,1],
      ],
      render([aSt, aEn, bSt, bH, bM, cSt, cEn, dSt, dEn], S) {
        const D = ['North','East','South','West'];
        const ansA = (aEn - aSt + 4) % 4;
        const ansB = D[((bSt + bH - bM) % 4 + 4) % 4];
        const cDiff = (cEn - cSt + 4) % 4; // 1 (+1 cw) or 3 (-1 ccw)
        // If cDiff === 3 (like N->W): Hit + (Hit,Hit | Miss,Miss); Miss + (Hit,Miss | Miss,Hit)
        // If cDiff === 1 (like N->E): Hit + (Hit,Miss | Miss,Hit); Miss + (Hit,Hit | Miss,Miss)
        const reSame = /^(?:hit[\s,]+hit|miss[\s,]+miss)$/i;
        const reDiff = /^(?:hit[\s,]+miss|miss[\s,]+hit)$/i;
        const c1Re = cDiff === 3 ? reSame : reDiff;
        const c2Re = cDiff === 3 ? reDiff : reSame;
        const c1Sample = cDiff === 3 ? 'Hit, Hit' : 'Hit, Miss';
        const c2Sample = cDiff === 3 ? 'Hit, Miss' : 'Miss, Miss';
        const dCw = (dEn - dSt + 4) % 4, dCcw = (dSt - dEn + 4) % 4;
        const ansD = Math.min(dCw, dCcw);
        return {
          promptHtml: `<p class="q-text">The diagram below shows a circular target labelled North, South, East and West, and an arrow pointing North. The target is used to play a game.<br>
            <u>Rules of the game</u>: If the target is hit, the arrow moves ${S.frac(1, 4)} turn clockwise. If the target is missed, the arrow moves ${S.frac(1, 4)} turn anticlockwise.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 176" width="198" height="166" aria-label="Circular target with compass directions">
            <rect x="14" y="4" width="182" height="168" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <circle cx="105" cy="88" r="54" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <circle cx="105" cy="88" r="41" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="105" cy="88" r="28" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
            <circle cx="105" cy="88" r="15" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="105" cy="88" r="6" fill="#6b7280"/>
            <line x1="105" y1="88" x2="105" y2="44" stroke="#111" stroke-width="4.5"/>
            <polygon points="105,34 96,49 114,49" fill="#111"/>
            <text x="105" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">North</text>
            <text x="105" y="160" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">South</text>
            <text x="176" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">East</text>
            <text x="34" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">West</text>
          </svg>
          <p class="q-text">(a) How many ${S.frac(1, 4)} turns does the arrow move from ${D[aSt]} to ${D[aEn]} in a clockwise direction? <i>(1 mark)</i><br>
          (b) Sally starts her game with the arrow pointing ${D[bSt]}. She has ${bH} hits followed by ${bM} misses. In what direction is the arrow now pointing? <i>(1 mark)</i><br>
          (c) Richard starts his game with the arrow pointing ${D[cSt]}. After 3 throws, the arrow points ${D[cEn]}. Using <b>hit</b> or <b>miss</b>, complete the two lists (enter the remaining 2 throws separated by a comma):<br>
          &emsp;Hit, ____, ____ &emsp;|&emsp; Miss, ____, ____ <i>(2 marks)</i><br>
          (d) At the start of another game, the arrow is pointing ${D[dSt]}. What is the <b>least</b> number of throws a player can make for the arrow to point ${D[dEn]}? <i>(1 mark)</i></p>`,
          answer: { a: ansA, b: ansB, c1: [c1Re], c2: [c2Re], d: ansD },
          sampleText: { c1: c1Sample, c2: c2Sample },
          solutionHtml: `<b>Answer: (a) ${ansA}, (b) ${ansB}, (c) Hit, ${c1Sample} &amp; Miss, ${c2Sample}, (d) ${ansD}</b> — (b) Net turn = ${bH} &minus; ${bM} = ${bH - bM} quarter turn(s) clockwise from ${D[bSt]} &rarr; <b>${ansB}</b>. (d) Shortest turn from ${D[dSt]} to ${D[dEn]} is <b>${ansD}</b> quarter turn(s).`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fruit sold most' },
        { key: 'b', label: '(b) Total fruits sold', unit: 'fruits' },
        { key: 'c', label: '(c) Difference sold', unit: 'fruits' },
      ],
      syllabusObj: [180, 182],
      variants: [
        [100,[["Mango",30],["Banana",50],["Orange",30],["Pineapple",10],["Sapodilla",20]],0,1],
        [100,[["Mango",20],["Banana",60],["Orange",40],["Pineapple",30],["Sapodilla",10]],0,1],
        [100,[["Mango",40],["Banana",20],["Orange",10],["Pineapple",50],["Sapodilla",30]],1,0],
        [100,[["Mango",10],["Banana",40],["Orange",50],["Pineapple",20],["Sapodilla",30]],0,2],
        [100,[["Mango",30],["Banana",10],["Orange",40],["Pineapple",60],["Sapodilla",20]],4,2],
        [80,[["Mango",20],["Banana",40],["Orange",30],["Pineapple",10],["Sapodilla",30]],0,1],
        [120,[["Mango",40],["Banana",70],["Orange",50],["Pineapple",20],["Sapodilla",30]],0,1],
        [100,[["Mango",25],["Banana",55],["Orange",35],["Pineapple",15],["Sapodilla",45]],0,1],
        [100,[["Mango",50],["Banana",20],["Orange",30],["Pineapple",40],["Sapodilla",10]],1,3],
        [100,[["Mango",20],["Banana",45],["Orange",15],["Pineapple",35],["Sapodilla",25]],0,1],
        [90,[["Mango",30],["Banana",50],["Orange",40],["Pineapple",10],["Sapodilla",20]],0,1],
        [100,[["Mango",35],["Banana",65],["Orange",25],["Pineapple",45],["Sapodilla",15]],2,1],
        [100,[["Mango",15],["Banana",40],["Orange",30],["Pineapple",25],["Sapodilla",50]],0,4],
        [80,[["Mango",10],["Banana",35],["Orange",25],["Pineapple",20],["Sapodilla",30]],0,1],
        [100,[["Mango",40],["Banana",60],["Orange",20],["Pineapple",10],["Sapodilla",30]],2,1],
        [120,[["Mango",30],["Banana",60],["Orange",40],["Pineapple",50],["Sapodilla",10]],0,1],
        [120,[["Mango",10],["Banana",45],["Orange",45],["Pineapple",40],["Sapodilla",65]],0,2],
        [80,[["Mango",15],["Banana",5],["Orange",65],["Pineapple",40],["Sapodilla",45]],0,4],
        [120,[["Mango",90],["Banana",45],["Orange",30],["Pineapple",80],["Sapodilla",80]],3,0],
        [110,[["Mango",80],["Banana",55],["Orange",90],["Pineapple",35],["Sapodilla",55]],4,2],
        [100,[["Mango",75],["Banana",55],["Orange",65],["Pineapple",10],["Sapodilla",20]],3,0],
        [80,[["Mango",40],["Banana",65],["Orange",65],["Pineapple",10],["Sapodilla",25]],4,2],
        [100,[["Mango",85],["Banana",45],["Orange",85],["Pineapple",70],["Sapodilla",20]],4,0],
        [100,[["Mango",85],["Banana",70],["Orange",85],["Pineapple",45],["Sapodilla",15]],4,1],
        [80,[["Mango",30],["Banana",5],["Orange",30],["Pineapple",10],["Sapodilla",60]],0,4],
        [100,[["Mango",25],["Banana",85],["Orange",50],["Pineapple",65],["Sapodilla",45]],0,2],
        [100,[["Mango",75],["Banana",20],["Orange",10],["Pineapple",65],["Sapodilla",50]],2,4],
        [100,[["Mango",55],["Banana",70],["Orange",30],["Pineapple",50],["Sapodilla",55]],4,1],
        [110,[["Mango",65],["Banana",55],["Orange",60],["Pineapple",80],["Sapodilla",70]],4,3],
        [80,[["Mango",5],["Banana",15],["Orange",60],["Pineapple",35],["Sapodilla",60]],3,2],
        [110,[["Mango",35],["Banana",45],["Orange",30],["Pineapple",15],["Sapodilla",95]],2,4],
        [120,[["Mango",30],["Banana",105],["Orange",10],["Pineapple",15],["Sapodilla",105]],2,0],
        [120,[["Mango",45],["Banana",65],["Orange",50],["Pineapple",30],["Sapodilla",105]],3,2],
        [90,[["Mango",70],["Banana",20],["Orange",40],["Pineapple",15],["Sapodilla",65]],1,4],
        [110,[["Mango",75],["Banana",55],["Orange",55],["Pineapple",35],["Sapodilla",20]],3,2],
        [100,[["Mango",15],["Banana",45],["Orange",45],["Pineapple",70],["Sapodilla",10]],0,3],
        [100,[["Mango",25],["Banana",80],["Orange",20],["Pineapple",5],["Sapodilla",80]],3,1],
        [100,[["Mango",55],["Banana",60],["Orange",15],["Pineapple",45],["Sapodilla",35]],3,1],
        [100,[["Mango",70],["Banana",35],["Orange",15],["Pineapple",80],["Sapodilla",60]],2,1],
        [80,[["Mango",65],["Banana",25],["Orange",10],["Pineapple",15],["Sapodilla",50]],2,1],
        [120,[["Mango",80],["Banana",70],["Orange",65],["Pineapple",105],["Sapodilla",60]],0,3],
        [110,[["Mango",5],["Banana",80],["Orange",65],["Pineapple",25],["Sapodilla",40]],3,4],
        [120,[["Mango",50],["Banana",45],["Orange",10],["Pineapple",85],["Sapodilla",20]],0,3],
        [90,[["Mango",40],["Banana",50],["Orange",15],["Pineapple",45],["Sapodilla",10]],4,1],
        [100,[["Mango",45],["Banana",10],["Orange",25],["Pineapple",75],["Sapodilla",25]],1,4],
        [80,[["Mango",35],["Banana",5],["Orange",35],["Pineapple",20],["Sapodilla",60]],1,4],
        [90,[["Mango",70],["Banana",60],["Orange",75],["Pineapple",35],["Sapodilla",20]],4,2],
        [110,[["Mango",90],["Banana",95],["Orange",55],["Pineapple",50],["Sapodilla",10]],4,1],
        [100,[["Mango",60],["Banana",70],["Orange",45],["Pineapple",15],["Sapodilla",80]],3,4],
        [90,[["Mango",15],["Banana",25],["Orange",10],["Pineapple",70],["Sapodilla",5]],0,3],
        [110,[["Mango",50],["Banana",10],["Orange",30],["Pineapple",5],["Sapodilla",55]],2,0],
        [80,[["Mango",20],["Banana",20],["Orange",45],["Pineapple",15],["Sapodilla",30]],1,4],
        [100,[["Mango",85],["Banana",45],["Orange",40],["Pineapple",55],["Sapodilla",15]],4,3],
        [80,[["Mango",10],["Banana",55],["Orange",15],["Pineapple",35],["Sapodilla",15]],0,3],
        [100,[["Mango",65],["Banana",45],["Orange",40],["Pineapple",85],["Sapodilla",45]],1,3],
        [80,[["Mango",10],["Banana",50],["Orange",40],["Pineapple",60],["Sapodilla",50]],2,3],
        [100,[["Mango",30],["Banana",80],["Orange",10],["Pineapple",35],["Sapodilla",85]],3,4],
        [90,[["Mango",40],["Banana",35],["Orange",75],["Pineapple",70],["Sapodilla",30]],1,2],
        [110,[["Mango",65],["Banana",25],["Orange",40],["Pineapple",50],["Sapodilla",80]],2,0],
        [110,[["Mango",55],["Banana",25],["Orange",95],["Pineapple",10],["Sapodilla",95]],1,0],
        [90,[["Mango",40],["Banana",60],["Orange",70],["Pineapple",55],["Sapodilla",25]],0,2],
      ],
      render([stock, notSold, i1, i2]) {
        const plur = { Mango: 'mangoes', Banana: 'bananas', Orange: 'oranges', Pineapple: 'pineapples', Sapodilla: 'sapodillas' };
        const soldList = notSold.map(([f, ns]) => [f, stock - ns]);
        const best = [...soldList].sort((a, b) => b[1] - a[1])[0][0];
        const totNot = notSold.reduce((a, b) => a + b[1], 0);
        const totSold = stock * notSold.length - totNot;
        const diff = soldList[i1][1] - soldList[i2][1];
        const ox = 56, oy = 30, gw = 290, gh = 176, yStep = 10;
        let grid = '';
        for (let v = 0; v <= stock; v += yStep) {
          const y = oy + gh - (v / stock) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#bbb" stroke-width="0.8"/>`;
          grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
        }
        const slot = gw / notSold.length, bw = 24;
        const bars = notSold.map(([lbl, val], i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const h = (val / stock) * gh, y = oy + gh - h;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#6b7280" stroke="#111" stroke-width="1.2"/>
            <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 15}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-38 ${(x + bw / 2).toFixed(1)} ${oy + gh + 15})">${lbl}</text>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">A vendor had ${stock} of each fruit to sell. The bar graph below shows the fruits that were <b>not</b> sold.</p>`,
          diagramHtml: `<svg viewBox="0 0 366 266" width="354" height="258" aria-label="Fruits NOT Sold bar graph">
            <rect x="4" y="4" width="358" height="258" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="${ox + gw / 2}" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Fruits NOT Sold</text>
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.4"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.4"/>
            ${bars}
            <text x="18" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 18 ${oy + gh / 2})">No. of fruits not sold</text>
            <text x="${ox + gw / 2}" y="255" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Fruit</text>
          </svg>
          <p class="q-text">(a) Which fruit was sold the most? <i>(1 mark)</i><br>
          (b) How many fruits were sold <b>altogether</b>? <i>(2 marks)</i><br>
          (c) How many <b>more</b> ${plur[notSold[i1][0]]} than ${plur[notSold[i2][0]]} were sold? <i>(2 marks)</i></p>`,
          answer: { a: [best, plur[best]], b: totSold, c: diff },
          solutionHtml: `<b>Answer: (a) ${best}, (b) ${totSold}, (c) ${diff}</b> — Sold counts: ${soldList.map(([f, s]) => `${f} ${s}`).join(', ')}. Most sold = <b>${best}</b>. Total sold = ${stock * notSold.length} &minus; ${totNot} = <b>${totSold}</b>. Difference = ${soldList[i1][1]} &minus; ${soldList[i2][1]} = <b>${diff}</b>.`,
        };
      },
    },
  ],
};
