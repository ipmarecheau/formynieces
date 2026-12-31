/**
 * ============================================================================
 * T&T SEA 2017 Mathematics (04234011/T&T SEA 2017) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2017,
  code: '04234011/T&T SEA 2017',
  title: 'T&T SEA 2017 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION I (Q1–Q20, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'multi_field',
      fields: [
        { key: 'n1', label: '1st' },
        { key: 'n2', label: '2nd' },
        { key: 'n3', label: '3rd' },
        { key: 'n4', label: '4th' },
      ],
      syllabusObj: [6],
      variants: [
        [[8372, 8273, 8237, 8327], 'ASCENDING', 'smallest first'],
        [[5491, 5194, 5419, 5149], 'ASCENDING', 'smallest first'],
        [[7624, 7246, 7642, 7264], 'ASCENDING', 'smallest first'],
        [[3851, 3518, 3815, 3581], 'ASCENDING', 'smallest first'],
        [[9163, 9631, 9136, 9613], 'DESCENDING', 'largest first'],
        [[4728, 4287, 4782, 4278], 'ASCENDING', 'smallest first'],
        [[6539, 6395, 6593, 6359], 'DESCENDING', 'largest first'],
        [[2947, 2479, 2974, 2497], 'ASCENDING', 'smallest first'],
        [[8156, 8561, 8165, 8516], 'ASCENDING', 'smallest first'],
        [[7384, 7843, 7348, 7834], 'DESCENDING', 'largest first'],
        [[5619, 5196, 5691, 5169], 'ASCENDING', 'smallest first'],
        [[9427, 9274, 9472, 9247], 'ASCENDING', 'smallest first'],
        [[4183, 4831, 4138, 4813], 'DESCENDING', 'largest first'],
        [[6275, 6752, 6257, 6725], 'ASCENDING', 'smallest first'],
        [[3962, 3629, 3926, 3692], 'ASCENDING', 'smallest first'],
        [[8419, 8194, 8491, 8149], 'DESCENDING', 'largest first'],
        // Drills 16–60
        [[7351,7153,7135,7315],"ASCENDING","smallest first"],
        [[6428,6248,6482,6284],"ASCENDING","smallest first"],
        [[4197,4791,4719,4179],"DESCENDING","largest first"],
        [[2893,2398,2389,2839],"ASCENDING","smallest first"],
        [[9216,9126,9261,9162],"ASCENDING","smallest first"],
        [[7384,7483,7438,7348],"DESCENDING","largest first"],
        [[5681,5186,5168,5618],"ASCENDING","smallest first"],
        [[2759,2579,2795,2597],"ASCENDING","smallest first"],
        [[9376,9673,9637,9367],"DESCENDING","largest first"],
        [[4381,4183,4138,4318],"ASCENDING","smallest first"],
        [[3529,3259,3592,3295],"ASCENDING","smallest first"],
        [[4596,4695,4659,4569],"DESCENDING","largest first"],
        [[8271,8172,8127,8217],"ASCENDING","smallest first"],
        [[1796,1697,1679,1769],"ASCENDING","smallest first"],
        [[8526,8256,8562,8265],"ASCENDING","smallest first"],
        [[5394,5493,5439,5349],"DESCENDING","largest first"],
        [[4681,4186,4168,4618],"ASCENDING","smallest first"],
        [[2739,2379,2793,2397],"ASCENDING","smallest first"],
        [[9476,9674,9647,9467],"DESCENDING","largest first"],
        [[6391,6193,6139,6319],"ASCENDING","smallest first"],
        [[4529,4259,4592,4295],"ASCENDING","smallest first"],
        [[3587,3785,3758,3578],"DESCENDING","largest first"],
        [[9241,9142,9124,9214],"ASCENDING","smallest first"],
        [[7659,7569,7695,7596],"ASCENDING","smallest first"],
        [[3187,3781,3718,3178],"DESCENDING","largest first"],
        [[2796,2697,2679,2769],"ASCENDING","smallest first"],
        [[8436,8346,8463,8364],"ASCENDING","smallest first"],
        [[7195,7591,7519,7159],"DESCENDING","largest first"],
        [[3682,3286,3268,3628],"ASCENDING","smallest first"],
        [[4758,4578,4785,4587],"ASCENDING","smallest first"],
        [[8152,8251,8215,8125],"DESCENDING","largest first"],
        [[8693,8396,8369,8639],"ASCENDING","smallest first"],
        [[4829,4289,4892,4298],"ASCENDING","smallest first"],
        [[1495,1594,1549,1459],"DESCENDING","largest first"],
        [[9685,9586,9568,9658],"ASCENDING","smallest first"],
        [[4329,4239,4392,4293],"ASCENDING","smallest first"],
        [[6198,6891,6819,6189],"DESCENDING","largest first"],
        [[3895,3598,3589,3859],"ASCENDING","smallest first"],
        [[9648,9468,9684,9486],"ASCENDING","smallest first"],
        [[3182,3281,3218,3128],"DESCENDING","largest first"],
        [[5892,5298,5289,5829],"ASCENDING","smallest first"],
        [[3849,3489,3894,3498],"ASCENDING","smallest first"],
        [[9485,9584,9548,9458],"DESCENDING","largest first"],
        [[8791,8197,8179,8719],"ASCENDING","smallest first"],
        [[6829,6289,6892,6298],"ASCENDING","smallest first"],
      ],
      render([nums, dir, hint]) {
        const sorted = [...nums].sort((a, b) => (dir === 'ASCENDING' ? a - b : b - a));
        return {
          promptHtml: `<p class="q-text">Arrange these numbers in <b>${dir}</b> order (${hint}).</p>
            <div class="num-box">${nums.map((n) => `<span>${n}</span>`).join('')}</div>`,
          diagramHtml: '',
          answer: { n1: sorted[0], n2: sorted[1], n3: sorted[2], n4: sorted[3] },
          solutionHtml: `<b>Answer: ${sorted.join(', ')}</b> — Compare digits from left to right (thousands, hundreds, tens, ones) in ${dir.toLowerCase()} order.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        [612903, 'six hundred and twelve thousand, nine hundred and three'],
        [408517, 'four hundred and eight thousand, five hundred and seventeen'],
        [735042, 'seven hundred and thirty-five thousand and forty-two'],
        [290608, 'two hundred and ninety thousand, six hundred and eight'],
        [514089, 'five hundred and fourteen thousand and eighty-nine'],
        [803720, 'eight hundred and three thousand, seven hundred and twenty'],
        [360405, 'three hundred and sixty thousand, four hundred and five'],
        [921016, 'nine hundred and twenty-one thousand and sixteen'],
        [145804, 'one hundred and forty-five thousand, eight hundred and four'],
        [709312, 'seven hundred and nine thousand, three hundred and twelve'],
        [482060, 'four hundred and eighty-two thousand and sixty'],
        [650109, 'six hundred and fifty thousand, one hundred and nine'],
        [317028, 'three hundred and seventeen thousand and twenty-eight'],
        [840901, 'eight hundred and forty thousand, nine hundred and one'],
        [506230, 'five hundred and six thousand, two hundred and thirty'],
        [273007, 'two hundred and seventy-three thousand and seven'],
        // Drills 16–60
        [104209,"one hundred and four thousand, two hundred and nine"],
        [215038,"two hundred and fifteen thousand and thirty-eight"],
        [340712,"three hundred and forty thousand, seven hundred and twelve"],
        [409056,"four hundred and nine thousand and fifty-six"],
        [528604,"five hundred and twenty-eight thousand, six hundred and four"],
        [603419,"six hundred and three thousand, four hundred and nineteen"],
        [719008,"seven hundred and nineteen thousand and eight"],
        [860325,"eight hundred and sixty thousand, three hundred and twenty-five"],
        [904512,"nine hundred and four thousand, five hundred and twelve"],
        [178040,"one hundred and seventy-eight thousand and forty"],
        [206815,"two hundred and six thousand, eight hundred and fifteen"],
        [391004,"three hundred and ninety-one thousand and four"],
        [450920,"four hundred and fifty thousand, nine hundred and twenty"],
        [502736,"five hundred and two thousand, seven hundred and thirty-six"],
        [684019,"six hundred and eighty-four thousand and nineteen"],
        [700485,"seven hundred thousand, four hundred and eighty-five"],
        [813062,"eight hundred and thirteen thousand and sixty-two"],
        [940207,"nine hundred and forty thousand, two hundred and seven"],
        [130690,"one hundred and thirty thousand, six hundred and ninety"],
        [267014,"two hundred and sixty-seven thousand and fourteen"],
        [305841,"three hundred and five thousand, eight hundred and forty-one"],
        [419070,"four hundred and nineteen thousand and seventy"],
        [560308,"five hundred and sixty thousand, three hundred and eight"],
        [629005,"six hundred and twenty-nine thousand and five"],
        [742810,"seven hundred and forty-two thousand, eight hundred and ten"],
        [809134,"eight hundred and nine thousand, one hundred and thirty-four"],
        [915026,"nine hundred and fifteen thousand and twenty-six"],
        [184302,"one hundred and eighty-four thousand, three hundred and two"],
        [240095,"two hundred and forty thousand and ninety-five"],
        [376508,"three hundred and seventy-six thousand, five hundred and eight"],
        [401927,"four hundred and one thousand, nine hundred and twenty-seven"],
        [538064,"five hundred and thirty-eight thousand and sixty-four"],
        [607290,"six hundred and seven thousand, two hundred and ninety"],
        [780013,"seven hundred and eighty thousand and thirteen"],
        [854609,"eight hundred and fifty-four thousand, six hundred and nine"],
        [902418,"nine hundred and two thousand, four hundred and eighteen"],
        [163057,"one hundred and sixty-three thousand and fifty-seven"],
        [295401,"two hundred and ninety-five thousand, four hundred and one"],
        [310806,"three hundred and ten thousand, eight hundred and six"],
        [468029,"four hundred and sixty-eight thousand and twenty-nine"],
        [590714,"five hundred and ninety thousand, seven hundred and fourteen"],
        [643082,"six hundred and forty-three thousand and eighty-two"],
        [705903,"seven hundred and five thousand, nine hundred and three"],
        [827045,"eight hundred and twenty-seven thousand and forty-five"],
        [960138,"nine hundred and sixty thousand, one hundred and thirty-eight"],
      ],
      render([num, words]) {
        const fmt = num.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral that represents ${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt}</b> — Write thousands period (${Math.floor(num / 1000)}) followed by the 3-digit units period (${String(num % 1000).padStart(3, '0')}).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [82],
      variants: [
        [6.94, 2.73], [8.76, 3.42], [9.85, 4.31], [7.68, 2.45],
        [5.92, 1.67], [8.43, 3.18], [9.51, 4.26], [6.84, 2.39],
        [7.35, 1.82], [9.24, 5.61], [8.16, 2.74], [6.45, 3.82],
        [9.08, 4.53], [7.52, 2.68], [8.61, 3.95], [9.37, 6.49],
        // Drills 16–60
        [7.85,3.42], [9.64,4.19], [8.53,2.87], [6.72,1.95],
        [5.84,2.38], [9.42,3.68], [8.29,4.75], [7.63,2.89],
        [6.48,3.74], [9.15,5.47], [8.74,3.96], [7.21,1.56],
        [9.83,6.29], [6.37,2.68], [8.05,3.48], [7.94,4.37],
        [9.56,2.78], [5.63,1.89], [8.41,5.67], [7.18,3.54],
        [9.72,4.85], [6.91,2.46], [8.68,3.79], [7.46,2.83],
        [9.29,5.64], [6.54,1.78], [8.32,4.59], [7.81,3.27],
        [9.04,3.67], [5.75,2.49], [8.93,6.18], [7.06,2.59],
        [9.48,4.79], [6.23,3.48], [8.57,2.94], [7.39,4.65],
        [9.61,3.84], [6.82,1.97], [8.14,5.38], [7.73,2.96],
        [9.35,6.58], [5.46,1.79], [8.86,4.29], [7.58,3.74],
        [9.19,2.65],
      ],
      render([big, small]) {
        const ans = Number((big - small).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Subtract ${small.toFixed(2)} from ${big.toFixed(2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — Align decimal points: ${big.toFixed(2)} &minus; ${small.toFixed(2)} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10, 3],
      variants: [
        [26387, 100, 'HUNDRED'], [48742, 100, 'HUNDRED'], [35651, 100, 'HUNDRED'],
        [71249, 100, 'HUNDRED'], [19863, 100, 'HUNDRED'], [54972, 100, 'HUNDRED'],
        [62438, 100, 'HUNDRED'], [83155, 100, 'HUNDRED'], [41729, 1000, 'THOUSAND'],
        [67845, 1000, 'THOUSAND'], [29514, 1000, 'THOUSAND'], [53489, 1000, 'THOUSAND'],
        [14682, 100, 'HUNDRED'], [92346, 100, 'HUNDRED'], [38961, 100, 'HUNDRED'],
        [76540, 1000, 'THOUSAND'],
        // Drills 16–60
        [18462,100,"HUNDRED"], [32749,100,"HUNDRED"], [47853,100,"HUNDRED"], [59128,100,"HUNDRED"],
        [64971,100,"HUNDRED"], [73245,100,"HUNDRED"], [81658,100,"HUNDRED"], [94319,100,"HUNDRED"],
        [23584,1000,"THOUSAND"], [38429,1000,"THOUSAND"], [51672,1000,"THOUSAND"], [66294,1000,"THOUSAND"],
        [79518,1000,"THOUSAND"], [84367,1000,"THOUSAND"], [15742,100,"HUNDRED"], [28934,100,"HUNDRED"],
        [36481,100,"HUNDRED"], [43256,100,"HUNDRED"], [57619,100,"HUNDRED"], [68374,100,"HUNDRED"],
        [75829,100,"HUNDRED"], [89163,100,"HUNDRED"], [91452,100,"HUNDRED"], [12847,1000,"THOUSAND"],
        [27391,1000,"THOUSAND"], [44615,1000,"THOUSAND"], [58482,1000,"THOUSAND"], [63729,1000,"THOUSAND"],
        [72195,1000,"THOUSAND"], [86840,1000,"THOUSAND"], [95412,1000,"THOUSAND"], [17283,100,"HUNDRED"],
        [24637,100,"HUNDRED"], [39582,100,"HUNDRED"], [46148,100,"HUNDRED"], [52964,100,"HUNDRED"],
        [61835,100,"HUNDRED"], [74591,100,"HUNDRED"], [87246,100,"HUNDRED"], [93768,100,"HUNDRED"],
        [31549,1000,"THOUSAND"], [49276,1000,"THOUSAND"], [65813,1000,"THOUSAND"], [78461,1000,"THOUSAND"],
        [82904,1000,"THOUSAND"],
      ],
      render([num, place, word]) {
        const ans = Math.round(num / place) * place;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const checkDigit = Math.floor((num % place) / (place / 10));
        return {
          promptHtml: `<p class="q-text">Approximate ${fmt(num)} to the nearest <b>${word}</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The digit to the right of the ${word.toLowerCase()}s place is <b>${checkDigit}</b> (${checkDigit >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), giving <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [8, 7, 12], [9, 6, 11], [7, 8, 10], [10, 5, 9],
        [6, 9, 11], [11, 4, 8], [12, 5, 9], [9, 8, 13],
        [8, 9, 14], [7, 11, 12], [10, 7, 13], [6, 12, 10],
        [11, 6, 12], [12, 7, 15], [9, 10, 14], [8, 13, 15],
        // Drills 16–60
        [4,4,6], [4,4,5], [4,6,8], [4,6,7],
        [4,6,5], [4,8,10], [4,8,9], [4,8,7],
        [4,8,6], [4,8,5], [4,10,12], [4,10,11],
        [4,10,9], [4,10,8], [4,10,7], [4,12,14],
        [4,12,13], [4,12,11], [4,12,10], [4,12,9],
        [4,14,16], [4,14,15], [4,14,13], [4,14,12],
        [4,14,11], [4,16,18], [4,16,17], [4,16,15],
        [4,16,14], [4,16,13], [4,18,20], [4,18,19],
        [4,18,17], [4,18,16], [4,18,15], [5,4,7],
        [5,4,6], [5,6,9], [5,6,8], [5,6,7],
        [5,8,11], [5,8,10], [5,8,9], [5,8,7],
        [5,8,6],
      ],
      render([rt, add, rhs]) {
        const sq = rt * rt;
        const lhs = rt + add;
        const ans = lhs - rhs;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${sq}</span></span> + ${add} = ${rhs} + &#9744;</p>
            <p class="q-text">Find the value of &#9744;.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${sq} = ${rt}, so ${rt} + ${add} = ${lhs}. Then &#9744; = ${lhs} &minus; ${rhs} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [3, 5, 6], [4, 2, 5], [2, 3, 4], [5, 1, 3],
        [3, 4, 7], [6, 3, 8], [4, 5, 9], [2, 7, 8],
        [5, 3, 4], [7, 2, 3], [4, 3, 5], [3, 7, 10],
        [6, 2, 7], [5, 5, 6], [8, 1, 4], [2, 5, 9],
        // Drills 16–60
        [2,1,3], [2,2,3], [2,1,4], [2,1,5],
        [2,2,5], [2,3,5], [2,4,5], [2,1,6],
        [2,5,6], [2,1,7], [2,2,7], [2,3,7],
        [2,4,7], [2,5,7], [2,6,7], [2,1,8],
        [2,3,8], [2,5,8], [2,1,9], [2,2,9],
        [2,4,9], [2,7,9], [2,8,9], [2,1,10],
        [2,3,10], [2,7,10], [2,9,10], [2,1,11],
        [2,2,11], [2,3,11], [2,4,11], [2,5,11],
        [2,6,11], [2,7,11], [2,8,11], [2,9,11],
        [2,10,11], [2,1,12], [2,5,12], [2,7,12],
        [2,11,12], [3,1,3], [3,2,3], [3,1,4],
        [3,3,4],
      ],
      render([w, n, d], S) {
        const num = w * d + n;
        const sample = `${num}/${d}`;
        return {
          promptHtml: `<p class="q-text">Change ${S.mixed(w, n, d)} to an improper fraction.</p>`,
          diagramHtml: '',
          answer: [new RegExp(`^${num}\\s*/\\s*${d}$`)],
          sampleText: sample,
          solutionHtml: `<b>Answer: ${S.frac(num, d)}</b> — (${w} &times; ${d}) + ${n} = ${w * d} + ${n} = ${num}, so ${S.mixed(w, n, d)} = <b>${num}/${d}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [34, 35],
      variants: [
        [[32, 16, 8], 4, 'divide by 2'],
        [[64, 32, 16], 8, 'divide by 2'],
        [[80, 40, 20], 10, 'divide by 2'],
        [[96, 48, 24], 12, 'divide by 2'],
        [[48, 24, 12], 6, 'divide by 2'],
        [[128, 64, 32], 16, 'divide by 2'],
        [[160, 80, 40], 20, 'divide by 2'],
        [[81, 27, 9], 3, 'divide by 3'],
        [[54, 18, 6], 2, 'divide by 3'],
        [[108, 36, 12], 4, 'divide by 3'],
        [[112, 56, 28], 14, 'divide by 2'],
        [[72, 36, 18], 9, 'divide by 2'],
        [[144, 72, 36], 18, 'divide by 2'],
        [[200, 100, 50], 25, 'divide by 2'],
        [[135, 45, 15], 5, 'divide by 3'],
        [[240, 120, 60], 30, 'divide by 2'],
        // Drills 16–60
        [[24,12,6],3,"divide by 2"], [[40,20,10],5,"divide by 2"],
        [[56,28,14],7,"divide by 2"], [[88,44,22],11,"divide by 2"],
        [[104,52,26],13,"divide by 2"], [[120,60,30],15,"divide by 2"],
        [[136,68,34],17,"divide by 2"], [[152,76,38],19,"divide by 2"],
        [[168,84,42],21,"divide by 2"], [[176,88,44],22,"divide by 2"],
        [[184,92,46],23,"divide by 2"], [[192,96,48],24,"divide by 2"],
        [[208,104,52],26,"divide by 2"], [[216,108,54],27,"divide by 2"],
        [[224,112,56],28,"divide by 2"], [[232,116,58],29,"divide by 2"],
        [[248,124,62],31,"divide by 2"], [[256,128,64],32,"divide by 2"],
        [[264,132,66],33,"divide by 2"], [[272,136,68],34,"divide by 2"],
        [[280,140,70],35,"divide by 2"], [[288,144,72],36,"divide by 2"],
        [[296,148,74],37,"divide by 2"], [[304,152,76],38,"divide by 2"],
        [[312,156,78],39,"divide by 2"], [[320,160,80],40,"divide by 2"],
        [[328,164,82],41,"divide by 2"], [[336,168,84],42,"divide by 2"],
        [[344,172,86],43,"divide by 2"], [[352,176,88],44,"divide by 2"],
        [[360,180,90],45,"divide by 2"], [[27,9,3],1,"divide by 3"],
        [[162,54,18],6,"divide by 3"], [[189,63,21],7,"divide by 3"],
        [[216,72,24],8,"divide by 3"], [[243,81,27],9,"divide by 3"],
        [[270,90,30],10,"divide by 3"], [[297,99,33],11,"divide by 3"],
        [[324,108,36],12,"divide by 3"], [[351,117,39],13,"divide by 3"],
        [[378,126,42],14,"divide by 3"], [[405,135,45],15,"divide by 3"],
        [[64,16,4],1,"divide by 4"], [[128,32,8],2,"divide by 4"],
        [[192,48,12],3,"divide by 4"],
      ],
      render([seq, ans, rule]) {
        return {
          promptHtml: `<p class="q-text">Write the next term in the sequence below.</p>
            <p class="q-text" style="margin-left:24px;font-size:16.5px;"><b>${seq.join(', ')}, ____</b></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Pattern rule: ${rule} each time. ${seq[2]} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [89],
      variants: [
        [25, 40], [25, 60], [25, 80], [25, 120],
        [20, 45], [20, 65], [20, 85], [50, 74],
        [10, 90], [10, 130], [75, 40], [75, 80],
        [40, 50], [30, 60], [60, 50], [15, 60],
        // Drills 16–60
        [15,20], [20,20], [25,20], [30,20],
        [35,20], [40,20], [45,20], [50,20],
        [60,20], [65,20], [70,20], [75,20],
        [80,20], [90,20], [10,40], [15,40],
        [20,40], [30,40], [35,40], [40,40],
        [45,40], [50,40], [60,40], [65,40],
        [70,40], [80,40], [90,40], [10,50],
        [20,50], [30,50], [50,50], [70,50],
        [80,50], [90,50], [5,60], [10,60],
        [20,60], [35,60], [40,60], [45,60],
        [50,60], [60,60], [65,60], [70,60],
        [75,60],
      ],
      render([pct, total]) {
        const ans = (pct * total) / 100;
        return {
          promptHtml: `<p class="q-text">What is ${pct}% of ${total}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — (${pct} &divide; 100) &times; ${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [8, 35], [4, 25], [10, 40], [3, 50],
        [7, 15], [11, 20], [2, 45], [6, 55],
        [9, 10], [5, 35], [1, 40], [12, 25],
        [7, 50], [3, 20], [10, 15], [4, 45],
        // Drills 16–60
        [1,20], [2,35], [4,10], [5,25],
        [6,40], [7,55], [8,15], [9,30],
        [10,45], [11,5], [12,20], [1,25],
        [2,40], [3,55], [4,15], [5,30],
        [6,45], [7,5], [8,20], [9,35],
        [10,50], [11,10], [1,30], [3,5],
        [4,20], [6,50], [7,10], [8,25],
        [9,40], [10,55], [11,15], [12,30],
        [1,35], [2,50], [3,10], [5,40],
        [8,30], [9,45], [10,5], [12,35],
        [2,55], [3,15], [4,30], [5,45],
        [6,5],
      ],
      render([hr, min], S) {
        const mm = String(min).padStart(2, '0');
        return {
          promptHtml: `<p class="q-text">A clock is shown below. Write the time shown on the clock in digital notation.</p>`,
          diagramHtml: S.analogClock(hr, min),
          answer: [new RegExp(`^0?${hr}\\s*:\\s*${mm}$`)],
          sampleText: `${hr}:${mm}`,
          solutionHtml: `<b>Answer: ${hr}:${mm}</b> — The hour hand is past <b>${hr}</b> and the minute hand points to ${min / 5} (${mm} minutes).`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [164],
      variants: [
        [2750], [3500], [4250], [1800],
        [5600], [3200], [6450], [2150],
        [4900], [7250], [1650], [5350],
        [8400], [2950], [3050], [6750],
        // Drills 16–60
        [1250], [1450], [1750], [1950],
        [2050], [2350], [2450], [2600],
        [2850], [3150], [3350], [3650],
        [3750], [3900], [4050], [4150],
        [4450], [4650], [4750], [5150],
        [5250], [5450], [5750], [5850],
        [6050], [6250], [6350], [6650],
        [6850], [7150], [7450], [7650],
        [7800], [8150], [8250], [8550],
        [8750], [8950], [9150], [9250],
        [9450], [9650], [9750], [1350],
        [2550],
      ],
      render([g]) {
        const ans = Number((g / 1000).toFixed(3));
        return {
          promptHtml: `<p class="q-text" style="font-size:16px;">${g} g = ____ kg</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — 1 000 g = 1 kg, so ${g} &divide; 1 000 = <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 153],
      variants: [
        // [areaPerSq, [[c,r], ...shaded cells], label]
        [9, [[4,2],[5,2],[6,2],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5]], 'A'],
        [4, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5]], 'A'],
        [9, [[3,2],[4,2],[5,2],[6,2],[3,3],[4,3],[3,4],[4,4],[3,5],[4,5],[5,5],[6,5]], 'B'],
        [4, [[2,2],[3,2],[4,2],[5,2],[6,2],[4,3],[5,3],[4,4],[5,4],[4,5],[5,5]], 'A'],
        [9, [[4,1],[5,1],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4],[4,5],[5,5]], 'P'],
        [16, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[3,4],[4,4],[5,4],[5,5]], 'A'],
        [9, [[2,2],[3,2],[4,2],[2,3],[3,3],[4,3],[4,4],[5,4],[6,4],[4,5],[5,5],[6,5]], 'Q'],
        [4, [[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[2,5],[3,5],[4,5],[5,5]], 'A'],
        [9, [[3,2],[4,2],[5,2],[6,2],[7,2],[3,3],[4,3],[5,3],[3,4],[4,4],[5,4]], 'R'],
        [16, [[3,2],[4,2],[5,2],[6,2],[3,3],[4,3],[5,3],[6,3],[5,4],[6,4],[5,5],[6,5]], 'A'],
        [4, [[2,2],[3,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[6,5],[7,5]], 'S'],
        [9, [[4,2],[5,2],[6,2],[7,2],[4,3],[5,3],[6,3],[7,3],[2,4],[3,4],[4,4],[5,4],[2,5],[3,5]], 'A'],
        [16, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4]], 'T'],
        [4, [[3,1],[4,1],[5,1],[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[6,3],[7,3],[6,4],[7,4],[6,5],[7,5]], 'A'],
        [9, [[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[5,3],[6,3],[2,4],[3,4],[5,4],[6,4]], 'M'],
        [16, [[4,2],[5,2],[6,2],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4]], 'A'],
        // Drills 16–60
        [4,[[2,1],[3,1],[2,2],[3,2],[2,3],[3,3],[2,4],[3,4],[4,4],[5,4],[6,4]],"A"],
        [9,[[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[2,4],[3,4],[2,5],[3,5]],"B"],
        [16,[[5,1],[6,1],[5,2],[6,2],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5]],"C"],
        [25,[[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[4,2],[5,2],[5,3],[5,4],[5,5]],"D"],
        [4,[[3,1],[4,1],[5,1],[3,2],[4,2],[5,2],[3,3],[4,3],[3,4],[4,4],[5,4],[6,4],[7,4]],"E"],
        [9,[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[4,2],[5,2],[4,3],[5,3],[4,4],[5,4]],"F"],
        [16,[[2,2],[3,2],[4,2],[5,2],[6,2],[4,3],[4,4],[4,5],[4,6]],"G"],
        [25,[[3,5],[4,5],[5,5],[6,5],[7,5],[4,2],[5,2],[4,3],[5,3],[4,4],[5,4],[2,5]],"H"],
        [4,[[2,1],[3,1],[4,1],[5,1],[6,1],[2,2],[3,2],[4,2],[5,2],[6,2],[4,3],[4,4],[4,5]],"K"],
        [9,[[3,2],[4,2],[5,2],[6,2],[7,2],[5,3],[5,4],[5,5],[4,3],[4,4]],"L"],
        [16,[[4,1],[5,1],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4]],"M"],
        [25,[[4,1],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[4,4],[5,4],[4,5]],"N"],
        [4,[[3,1],[4,1],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[3,4],[4,4],[3,5],[4,5]],"P"],
        [9,[[5,1],[5,2],[4,2],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4],[5,5]],"Q"],
        [16,[[2,2],[3,2],[6,2],[7,2],[2,3],[3,3],[6,3],[7,3],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4]],"R"],
        [25,[[2,1],[3,1],[4,1],[5,1],[6,1],[2,2],[6,2],[2,3],[6,3],[2,4],[6,4],[2,5],[6,5]],"S"],
        [4,[[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[2,4],[2,5],[3,5],[4,5],[5,5],[6,5]],"T"],
        [9,[[3,1],[4,1],[5,1],[6,1],[7,1],[7,2],[7,3],[7,4],[3,5],[4,5],[5,5],[6,5],[7,5]],"W"],
        [16,[[2,1],[2,2],[2,3],[2,4],[3,4],[4,4],[5,4],[6,4],[6,1],[6,2],[6,3]],"A"],
        [25,[[2,1],[2,2],[2,3],[2,4],[2,5],[3,3],[4,3],[5,3],[6,1],[6,2],[6,3],[6,4],[6,5]],"B"],
        [4,[[2,2],[3,2],[6,2],[7,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[2,4],[3,4],[6,4],[7,4]],"C"],
        [9,[[3,1],[3,2],[3,3],[3,4],[3,5],[4,3],[5,3],[6,1],[6,2],[6,3],[6,4],[6,5]],"D"],
        [16,[[2,2],[3,2],[4,2],[3,3],[4,3],[5,3],[4,4],[5,4],[6,4],[7,4]],"E"],
        [25,[[5,1],[6,1],[7,1],[5,2],[6,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4]],"F"],
        [4,[[2,1],[3,1],[4,1],[3,2],[4,2],[5,2],[4,3],[5,3],[6,3],[5,4],[6,4],[7,4]],"G"],
        [9,[[1,2],[2,2],[3,2],[3,3],[4,3],[5,3],[5,4],[6,4],[7,4]],"H"],
        [16,[[2,4],[3,4],[4,4],[4,3],[5,3],[6,3],[6,2],[7,2],[8,2]],"K"],
        [25,[[4,1],[5,1],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]],"L"],
        [4,[[4,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4]],"M"],
        [9,[[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4]],"N"],
        [16,[[4,1],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[3,4],[4,4],[5,4]],"P"],
        [25,[[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4]],"Q"],
        [4,[[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4]],"R"],
        [9,[[3,2],[4,2],[5,2],[6,2],[7,2],[3,3],[4,3],[5,3],[6,3],[7,3],[5,4],[6,4],[7,4]],"S"],
        [16,[[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4]],"T"],
        [25,[[3,1],[4,1],[5,1],[6,1],[3,2],[4,2],[5,2],[6,2],[4,3],[5,3],[4,4],[5,4]],"W"],
        [4,[[2,1],[3,1],[4,1],[5,1],[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[2,4],[3,4],[2,5],[3,5]],"A"],
        [9,[[4,1],[5,1],[6,1],[7,1],[4,2],[5,2],[6,2],[7,2],[6,3],[7,3],[6,4],[7,4],[6,5]],"B"],
        [16,[[2,1],[3,1],[4,1],[5,1],[6,1],[2,2],[2,3],[3,3],[4,3],[5,3],[2,4],[2,5],[3,5],[4,5],[5,5],[6,5]],"C"],
        [25,[[3,1],[4,1],[5,1],[6,1],[3,2],[3,3],[4,3],[5,3],[3,4],[3,5]],"D"],
        [4,[[4,1],[5,1],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[2,4],[3,4],[6,4],[7,4]],"E"],
        [9,[[3,2],[4,2],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4]],"F"],
        [16,[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[2,2],[7,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]],"G"],
        [25,[[2,2],[3,2],[4,2],[2,3],[4,3],[2,4],[3,4],[4,4],[5,4],[6,4],[6,3],[6,2]],"H"],
        [4,[[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[5,4],[6,4]],"K"],
      ],
      render([sqArea, cells, lbl]) {
        const cols = 10, rows = 8, s = 26, ox = 10, oy = 10;
        const set = new Set(cells.map(([c, r]) => `${c},${r}`));
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const sh = set.has(`${c},${r}`);
            rects += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${sh ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1"/>`;
          }
        }
        const mid = cells[Math.floor(cells.length / 2)];
        const count = cells.length;
        const ans = count * sqArea;
        return {
          promptHtml: `<p class="q-text">In the diagram below, each small square has an area of ${sqArea} cm&sup2;. Calculate the area of Shape ${lbl}.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="280" height="228" aria-label="Grid shape ${lbl}">
            ${rects}
            <text x="${ox + mid[0] * s + s / 2}" y="${oy + mid[1] * s + s / 2 + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700" fill="#111">${lbl}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Shape ${lbl} covers <b>${count}</b> small squares. Area = ${count} &times; ${sqArea} cm&sup2; = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'mixed_number', unit: 'kg',
      syllabusObj: [168, 57],
      variants: [
        ['Mala', ['Flour', 10, 0, 1], ['Rice', 5, 1, 4], ['Sugar', 2, 0, 1]],
        ['Ramesh', ['Flour', 8, 0, 1], ['Rice', 4, 3, 4], ['Sugar', 3, 0, 1]],
        ['Tasha', ['Flour', 12, 0, 1], ['Rice', 6, 1, 2], ['Sugar', 2, 0, 1]],
        ['Dev', ['Flour', 5, 0, 1], ['Rice', 3, 1, 4], ['Sugar', 4, 1, 2]],
        ['Sonia', ['Flour', 10, 0, 1], ['Rice', 4, 1, 2], ['Sugar', 1, 3, 4]],
        ['Kerry', ['Flour', 6, 0, 1], ['Rice', 5, 3, 4], ['Sugar', 2, 1, 4]],
        ['Nadia', ['Flour', 9, 0, 1], ['Rice', 2, 1, 2], ['Sugar', 3, 0, 1]],
        ['Andre', ['Flour', 7, 0, 1], ['Rice', 4, 1, 4], ['Sugar', 2, 0, 1]],
        ['Priya', ['Flour', 10, 0, 1], ['Rice', 3, 3, 4], ['Sugar', 4, 0, 1]],
        ['Dwayne', ['Flour', 11, 0, 1], ['Rice', 2, 1, 4], ['Sugar', 3, 1, 2]],
        ['Kavita', ['Flour', 8, 0, 1], ['Rice', 6, 1, 4], ['Sugar', 1, 1, 2]],
        ['Jermaine', ['Flour', 12, 0, 1], ['Rice', 5, 3, 4], ['Sugar', 2, 0, 1]],
        ['Shantel', ['Flour', 6, 0, 1], ['Rice', 3, 1, 2], ['Sugar', 2, 1, 4]],
        ['Ravi', ['Flour', 9, 0, 1], ['Rice', 4, 3, 4], ['Sugar', 3, 0, 1]],
        ['Celine', ['Flour', 15, 0, 1], ['Rice', 2, 1, 2], ['Sugar', 1, 3, 4]],
        ['Tariq', ['Flour', 7, 0, 1], ['Rice', 5, 1, 4], ['Sugar', 4, 0, 1]],
        // Drills 16–60
        ["Zoe",["Flour",5,1,4],["Rice",2,1,2],["Sugar",1,3,4]],
        ["Omari",["Potatoes",8,0,1],["Onions",4,3,4],["Carrots",2,0,1]],
        ["Amara",["Cornmeal",11,0,1],["Beans",6,1,4],["Peas",3,1,2]],
        ["Darius",["Flour",14,1,4],["Oats",8,1,2],["Sugar",4,0,1]],
        ["Sonia",["Rice",6,0,1],["Lentils",3,3,4],["Flour",5,1,4]],
        ["Jaden",["Flour",9,0,1],["Rice",5,1,4],["Sugar",1,0,1]],
        ["Tessa",["Potatoes",12,1,4],["Onions",7,1,2],["Carrots",2,3,4]],
        ["Kieran",["Cornmeal",15,0,1],["Beans",2,3,4],["Peas",3,0,1]],
        ["Shania",["Flour",7,0,1],["Oats",4,1,4],["Sugar",4,1,2]],
        ["Rishi",["Rice",10,1,4],["Lentils",6,1,2],["Flour",5,0,1]],
        ["Mala",["Flour",13,0,1],["Rice",8,3,4],["Sugar",1,1,4]],
        ["Brandon",["Potatoes",5,0,1],["Onions",3,1,4],["Carrots",2,0,1]],
        ["Chloe",["Cornmeal",8,1,4],["Beans",5,1,2],["Peas",3,3,4]],
        ["Akeem",["Flour",11,0,1],["Oats",7,3,4],["Sugar",4,0,1]],
        ["Leah",["Rice",14,0,1],["Lentils",2,1,4],["Flour",5,1,2]],
        ["Noah",["Flour",6,1,4],["Rice",4,1,2],["Sugar",1,0,1]],
        ["Tricia",["Potatoes",9,0,1],["Onions",6,3,4],["Carrots",2,1,4]],
        ["Ethan",["Cornmeal",12,0,1],["Beans",8,1,4],["Peas",3,0,1]],
        ["Kavita",["Flour",15,1,4],["Oats",3,1,2],["Sugar",4,3,4]],
        ["Malik",["Rice",7,0,1],["Lentils",5,3,4],["Flour",5,0,1]],
        ["Nisha",["Flour",10,0,1],["Rice",7,1,4],["Sugar",1,1,2]],
        ["Nolan",["Potatoes",13,1,4],["Onions",2,1,2],["Carrots",2,0,1]],
        ["Tasha",["Cornmeal",5,0,1],["Beans",4,3,4],["Peas",3,1,4]],
        ["Jared",["Flour",8,0,1],["Oats",6,1,4],["Sugar",4,0,1]],
        ["Anjali",["Rice",11,1,4],["Lentils",8,1,2],["Flour",5,3,4]],
        ["Suresh",["Flour",14,0,1],["Rice",3,3,4],["Sugar",1,0,1]],
        ["Serena",["Potatoes",6,0,1],["Onions",5,1,4],["Carrots",2,1,2]],
        ["Vinesh",["Cornmeal",9,1,4],["Beans",7,1,2],["Peas",3,0,1]],
        ["Reanna",["Flour",12,0,1],["Oats",2,3,4],["Sugar",4,1,4]],
        ["Kiran",["Rice",15,0,1],["Lentils",4,1,4],["Flour",5,0,1]],
        ["Mikayla",["Flour",7,1,4],["Rice",6,1,2],["Sugar",1,3,4]],
        ["Micah",["Potatoes",10,0,1],["Onions",8,3,4],["Carrots",2,0,1]],
        ["Brianna",["Cornmeal",13,0,1],["Beans",3,1,4],["Peas",3,1,2]],
        ["Zion",["Flour",5,1,4],["Oats",5,1,2],["Sugar",4,0,1]],
        ["Hannah",["Rice",8,0,1],["Lentils",7,3,4],["Flour",5,1,4]],
        ["Gideon",["Flour",11,0,1],["Rice",2,1,4],["Sugar",1,0,1]],
        ["Kira",["Potatoes",14,1,4],["Onions",4,1,2],["Carrots",2,3,4]],
        ["Simeon",["Cornmeal",6,0,1],["Beans",6,3,4],["Peas",3,0,1]],
        ["Ariana",["Flour",9,0,1],["Oats",8,1,4],["Sugar",4,1,2]],
        ["Aaron",["Rice",12,1,4],["Lentils",3,1,2],["Flour",5,0,1]],
        ["Zara",["Flour",15,0,1],["Rice",5,3,4],["Sugar",1,1,4]],
        ["Lester",["Potatoes",7,0,1],["Onions",7,1,4],["Carrots",2,0,1]],
        ["Nicole",["Cornmeal",10,1,4],["Beans",2,1,2],["Peas",3,3,4]],
        ["Keshore",["Flour",13,0,1],["Oats",4,3,4],["Sugar",4,0,1]],
        ["Simone",["Rice",5,0,1],["Lentils",6,1,4],["Flour",5,1,2]],
      ],
      render([name, b1, b2, b3]) {
        const bags = [b1, b2, b3];
        const totalQ = bags.reduce((acc, [, w, n, d]) => acc + w * 4 + (n * 4) / d, 0);
        const whole = Math.floor(totalQ / 4);
        const rem = totalQ % 4;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = rem ? gcd(rem, 4) : 1;
        const fn = rem / g, fd = 4 / g;
        const ansStr = rem ? `${whole} ${fn}/${fd}` : `${whole}`;
        const dec = totalQ / 4;
        const bagSvg = bags.map(([lbl, w, n, d], i) => {
          const x = 16 + i * 116;
          const wt = n ? `${w} ${n}/${d} kg` : `${w} kg`;
          const bh = i === 0 ? 78 : i === 1 ? 66 : 54;
          const by = 104 - bh;
          return `<g>
            <path d="M${x + 12} ${by + 10} Q${x + 48} ${by - 4} ${x + 84} ${by + 10} L${x + 92} 106 Q${x + 48} 114 ${x + 4} 106 Z" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
            <text x="${x + 48}" y="${by + bh * 0.44}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
            <text x="${x + 48}" y="${by + bh * 0.74}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${wt}</text>
          </g>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">${name} bought the items shown below. Calculate the <b>total</b> mass of the items.</p>`,
          diagramHtml: `<svg viewBox="0 0 368 124" width="350" height="118" aria-label="Grocery bags">${bagSvg}</svg>`,
          answer: { str: ansStr, dec },
          solutionHtml: `<b>Answer: ${ansStr} kg</b> (or ${dec} kg) — Sum of the three masses = <b>${ansStr} kg</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [56], [48], [64], [72], [36], [84], [92], [108],
        [44], [68], [76], [88], [96], [116], [52], [124],
        // Drills 16–60
        [20], [24], [28], [32],
        [40], [60], [80], [100],
        [104], [112], [120], [128],
        [132], [136], [140], [144],
        [148], [152], [156], [160],
        [164], [168], [172], [176],
        [180], [184], [188], [192],
        [196], [200], [204], [208],
        [212], [216], [220], [224],
        [228], [232], [236], [240],
        [244], [248], [252], [256],
        [260],
      ],
      render([p]) {
        const ans = p / 4;
        return {
          promptHtml: `<p class="q-text">The perimeter of a square is ${p} cm. What is the length of one side of the square?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — A square has 4 equal sides: ${p} &divide; 4 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'ml',
      syllabusObj: [156, 98],
      variants: [
        ['Akeem', 100, 4], ['Nisha', 120, 5], ['Marcus', 150, 4], ['Sasha', 80, 6],
        ['Kieran', 125, 4], ['Tricia', 75, 6], ['Darius', 150, 5], ['Alana', 90, 5],
        ['Brandon', 110, 6], ['Reanna', 200, 3], ['Jevon', 125, 6], ['Zara', 60, 7],
        ['Mikayla', 140, 5], ['Omari', 85, 4], ['Serena', 130, 5], ['Caleb', 175, 4],
        // Drills 16–60
        ["Zoe",65,3], ["Omari",70,3], ["Amara",80,3], ["Darius",95,3],
        ["Sonia",105,3], ["Jaden",115,3], ["Tessa",120,3], ["Kieran",125,3],
        ["Shania",135,3], ["Rishi",145,3], ["Mala",150,3], ["Brandon",160,3],
        ["Chloe",165,3], ["Akeem",175,3], ["Leah",180,3], ["Noah",190,3],
        ["Tricia",210,3], ["Ethan",220,3], ["Kavita",225,3], ["Malik",240,3],
        ["Nisha",250,3], ["Nolan",65,4], ["Tasha",70,4], ["Jared",80,4],
        ["Anjali",95,4], ["Suresh",105,4], ["Serena",115,4], ["Vinesh",120,4],
        ["Reanna",125,4], ["Kiran",135,4], ["Mikayla",145,4], ["Micah",150,4],
        ["Brianna",160,4], ["Zion",165,4], ["Hannah",175,4], ["Gideon",180,4],
        ["Kira",190,4], ["Simeon",210,4], ["Ariana",220,4], ["Aaron",225,4],
        ["Zara",240,4], ["Lester",250,4], ["Nicole",65,5], ["Keshore",70,5],
        ["Simone",80,5],
      ],
      render([name, perL, litres]) {
        const ans = perL * litres;
        return {
          promptHtml: `<p class="q-text">${name} is making juice for a class party. For every 1 litre of water, ${name} uses ${perL} ml of juice mix. If ${name} uses ${litres} litres of water, how many ml of juice mix are used?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} ml</b> — ${perL} ml &times; ${litres} = <b>${ans} ml</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        // [pencilStart, pencilEnd, penStart, penEnd]
        [3, 8, 2, 10], [2, 7, 1, 9], [4, 9, 1, 10], [1, 6, 2, 11],
        [3, 7, 1, 10], [2, 8, 1, 11], [4, 8, 2, 11], [1, 7, 2, 10],
        [3, 9, 1, 11], [5, 9, 2, 10], [2, 6, 1, 11], [4, 10, 1, 9],
        [3, 8.5, 1.5, 10], [2, 6.5, 1, 10.5], [3.5, 8, 1.5, 11], [1, 5.5, 2.5, 11],
        // Drills 16–60
        [0.5,3,1,6.5], [0.5,3.5,2.5,11.5], [0.5,4.5,1,7], [0.5,5,2,8.5],
        [0.5,5.5,3.5,11.5], [0.5,6.5,3,11.5], [1,3.5,3.5,11], [1,4.5,1.5,10.5],
        [1,5,3,10], [1,6,0.5,7.5], [1,6.5,3,10], [1,7.5,4,9.5],
        [1.5,4.5,2.5,10], [1.5,5,4.5,11], [1.5,6,1,11.5], [1.5,6.5,3.5,10],
        [1.5,7.5,3,10], [2,4.5,3.5,9.5], [2,5.5,1,8.5], [2,6,3,8.5],
        [2,6.5,4.5,11.5], [2,7.5,2.5,11], [2,8.5,3.5,9], [2.5,5.5,2,8],
        [2.5,6,4,11.5], [2.5,7,1,10.5], [2.5,7.5,3,11], [2.5,8.5,2,10.5],
        [3,5.5,2.5,10.5], [3,6.5,1,8], [3,7,2,11], [3,7.5,4.5,10],
        [3,8.5,2,10], [3,9.5,2.5,10], [3.5,6.5,2,7.5], [3.5,7,4,10],
        [3.5,8,1,9], [3.5,8.5,2.5,10], [3.5,9.5,2,9], [4,6.5,2.5,10],
        [4,7.5,0.5,10], [4,8,2,10], [4,8.5,3.5,10.5], [4,9.5,1.5,11.5],
        [4,10.5,2,11],
      ],
      render([p1, p2, n1, n2]) {
        const lenPencil = Number((p2 - p1).toFixed(1));
        const lenPen = Number((n2 - n1).toFixed(1));
        const ans = Number(Math.abs(lenPen - lenPencil).toFixed(1));
        let ticks = '', labels = '';
        for (let mm = 0; mm <= 120; mm++) {
          const x = 24 + mm * 3.5;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const y1 = isCm ? 116 : isHalf ? 122 : 128;
          ticks += `<line x1="${x.toFixed(1)}" y1="${y1}" x2="${x.toFixed(1)}" y2="138" stroke="#111" stroke-width="${isCm ? 1.25 : 0.85}"/>`;
          if (isCm) labels += `<text x="${x.toFixed(1)}" y="153" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${mm / 10}</text>`;
        }
        const xOf = (cm) => 24 + cm * 35;
        const px1 = xOf(p1), px2 = xOf(p2), nx1 = xOf(n1), nx2 = xOf(n2);
        return {
          promptHtml: `<p class="q-text">The lengths of a pencil and a pen are shown below. What is the <b>difference</b> in length between the pencil and the pen?</p>`,
          diagramHtml: `<svg viewBox="0 0 470 166" width="445" height="156" aria-label="Pencil and pen measured on centimetre ruler">
            <!-- Pencil -->
            <g>
              <rect x="${px1.toFixed(1)}" y="24" width="${(px2 - px1 - 14).toFixed(1)}" height="14" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
              <polygon points="${(px2 - 14).toFixed(1)},24 ${px2.toFixed(1)},31 ${(px2 - 14).toFixed(1)},38" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
              <polygon points="${(px2 - 5).toFixed(1)},28.5 ${px2.toFixed(1)},31 ${(px2 - 5).toFixed(1)},33.5" fill="#111"/>
              <text x="${((px1 + px2) / 2).toFixed(1)}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pencil</text>
              <line x1="${px1.toFixed(1)}" y1="38" x2="${px1.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
              <line x1="${px2.toFixed(1)}" y1="31" x2="${px2.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
            </g>
            <!-- Pen -->
            <g>
              <polygon points="${nx1.toFixed(1)},74 ${(nx1 + 14).toFixed(1)},67 ${(nx1 + 14).toFixed(1)},81" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
              <rect x="${(nx1 + 14).toFixed(1)}" y="67" width="${(nx2 - nx1 - 14).toFixed(1)}" height="14" rx="3" fill="#4b5563" stroke="#111" stroke-width="1.2"/>
              <text x="${((nx1 + nx2) / 2).toFixed(1)}" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pen</text>
              <line x1="${nx1.toFixed(1)}" y1="74" x2="${nx1.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
              <line x1="${nx2.toFixed(1)}" y1="81" x2="${nx2.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
            </g>
            <!-- Ruler -->
            <rect x="8" y="116" width="454" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="456" y="153" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">cm</text>
            ${ticks}${labels}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Pencil = ${p2} &minus; ${p1} = ${lenPencil} cm; Pen = ${n2} &minus; ${n1} = ${lenPen} cm. Difference = |${lenPen} &minus; ${lenPencil}| = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [128],
      variants: [
        // [targetWord, [angleDegA, angleDegB, angleDegC, angleDegD], ansLetter]
        ['obtuse', [250, 45, 180, 145], 'D'],
        ['acute', [135, 50, 180, 240], 'B'],
        ['obtuse', [125, 35, 260, 180], 'A'],
        ['reflex', [60, 140, 235, 90], 'C'],
        ['acute', [150, 225, 180, 40], 'D'],
        ['obtuse', [55, 130, 90, 255], 'B'],
        ['straight', [140, 45, 180, 250], 'C'],
        ['right', [120, 90, 40, 230], 'B'],
        ['reflex', [265, 145, 55, 180], 'A'],
        ['obtuse', [35, 90, 155, 240], 'C'],
        ['acute', [245, 130, 65, 180], 'C'],
        ['obtuse', [180, 50, 260, 115], 'D'],
        ['right', [145, 235, 50, 90], 'D'],
        ['reflex', [90, 220, 45, 135], 'B'],
        ['acute', [30, 120, 250, 180], 'A'],
        ['straight', [180, 135, 50, 245], 'A'],
        // Drills 16–60
        ["acute",[105,25,240,90],"B"], ["obtuse",[110,230,90,180],"A"],
        ["reflex",[90,180,58,225],"D"], ["right",[180,52,90,152],"C"],
        ["straight",[48,180,148,295],"B"], ["acute",[52,262,90,180],"A"],
        ["obtuse",[90,180,75,138],"D"], ["reflex",[180,72,262,110],"C"],
        ["right",[68,90,105,225],"B"], ["straight",[180,165,215,90],"A"],
        ["acute",[90,180,118,75],"D"], ["obtuse",[180,32,165,248],"C"],
        ["reflex",[25,205,128,90],"B"], ["right",[90,122,248,180],"A"],
        ["straight",[225,90,58,180],"D"], ["acute",[180,132,42,285],"C"],
        ["obtuse",[48,128,275,90],"B"], ["reflex",[248,142,90,180],"A"],
        ["right",[255,180,75,90],"D"], ["straight",[90,72,180,110],"C"],
        ["acute",[148,68,205,90],"B"], ["obtuse",[152,305,90,180],"A"],
        ["reflex",[90,180,38,295],"D"], ["right",[180,32,90,132],"C"],
        ["straight",[25,180,128,255],"B"], ["acute",[32,230,90,180],"A"],
        ["obtuse",[90,180,58,118],"D"], ["reflex",[180,52,230,152],"C"],
        ["right",[48,90,148,295],"B"], ["straight",[180,142,285,90],"A"],
        ["acute",[90,180,158,58],"D"], ["obtuse",[180,72,142,215],"C"],
        ["reflex",[68,275,105,90],"B"], ["right",[90,165,215,180],"A"],
        ["straight",[295,90,38,180],"D"], ["acute",[180,110,78,248],"C"],
        ["obtuse",[25,105,240,90],"B"], ["reflex",[215,122,90,180],"A"],
        ["right",[225,180,58,90],"D"], ["straight",[90,52,180,152],"C"],
        ["acute",[128,48,275,90],"B"], ["obtuse",[132,262,90,180],"A"],
        ["reflex",[90,180,75,255],"D"], ["right",[180,72,90,110],"C"],
        ["straight",[68,180,105,225],"B"],
      ],
      render([kind, degs, ans]) {
        const letters = ['A', 'B', 'C', 'D'];
        const drawAngle = (deg, idx) => {
          const cx = 64 + idx * 104, cy = 66, L = 40;
          const a1 = 0; // ray 1 along +x
          const a2 = -deg * Math.PI / 180; // CCW in math = negative y in SVG
          const x1 = cx + L * Math.cos(a1), y1 = cy + L * Math.sin(a1);
          const x2 = cx + L * Math.cos(a2), y2 = cy + L * Math.sin(a2);
          const rArc = 16;
          const ax1 = cx + rArc * Math.cos(a1), ay1 = cy + rArc * Math.sin(a1);
          const ax2 = cx + rArc * Math.cos(a2), ay2 = cy + rArc * Math.sin(a2);
          const large = deg > 180 ? 1 : 0;
          const midA = -(deg / 2) * Math.PI / 180;
          const lx = cx + 27 * Math.cos(midA), ly = cy + 27 * Math.sin(midA) + 4;
          const arcEl = deg === 90
            ? `<polyline points="${cx + 12},${cy} ${cx + 12},${cy - 12} ${cx},${cy - 12}" fill="none" stroke="#111" stroke-width="1.2"/>`
            : `<path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${rArc} ${rArc} 0 ${large} 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`;
          return `<g>
            <line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.6" marker-end="url(#ang-arr)"/>
            <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.6" marker-end="url(#ang-arr)"/>
            <circle cx="${cx}" cy="${cy}" r="2.2" fill="#111"/>
            ${arcEl}
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${letters[idx]}</text>
          </g>`;
        };
        const ruleText = kind === 'obtuse' ? 'between 90&deg; and 180&deg;'
          : kind === 'acute' ? 'less than 90&deg;'
          : kind === 'right' ? 'equal to 90&deg;'
          : kind === 'straight' ? 'equal to 180&deg;'
          : 'greater than 180&deg; and less than 360&deg;';
        return {
          promptHtml: `<p class="q-text">Which of the angles below is <b>${kind}</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 436 128" width="420" height="122" aria-label="Four angles A, B, C, D">
            <defs><marker id="ang-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker></defs>
            ${degs.map((d, i) => drawAngle(d, i)).join('')}
          </svg>`,
          answer: [ans, ans.toLowerCase(), `angle ${ans.toLowerCase()}`],
          solutionHtml: `<b>Answer: ${ans}</b> — A(n) ${kind} angle is ${ruleText}. Angle <b>${ans}</b> (${degs[letters.indexOf(ans)]}&deg;) is ${kind}.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        // 10 cols x 6 rows, mirror line AB at col 5; left-side vertex chain starting & ending on col 5
        [[[5,1],[4,1],[4,3],[3,3],[3,4],[1,5],[5,5]]],
        [[[5,1],[3,1],[3,2],[2,3],[2,5],[5,5]]],
        [[[5,1],[4,2],[2,2],[2,4],[4,4],[5,5]]],
        [[[5,1],[2,1],[3,3],[1,4],[3,5],[5,5]]],
        [[[5,1],[4,1],[3,2],[3,4],[2,5],[5,5]]],
        [[[5,1],[3,2],[1,2],[2,4],[4,5],[5,5]]],
        [[[5,1],[4,1],[4,2],[2,3],[2,5],[5,5]]],
        [[[5,1],[2,2],[2,3],[1,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[3,3],[1,3],[1,5],[5,5]]],
        [[[5,1],[4,2],[3,2],[2,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[2,2],[3,4],[1,5],[5,5]]],
        [[[5,1],[4,1],[2,3],[4,4],[2,5],[5,5]]],
        [[[5,1],[2,1],[2,2],[1,4],[4,5],[5,5]]],
        [[[5,1],[4,2],[2,3],[2,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[4,3],[2,4],[2,5],[5,5]]],
        [[[5,1],[2,2],[3,3],[1,4],[4,5],[5,5]]],
        // Drills 16–60
        [[[5,0],[4,0],[4,1],[2,2],[3,3],[1,5],[5,5]]], [[[5,0],[3,1],[4,2],[2,3],[1,5],[5,5]]],
        [[[5,0],[2,0],[4,2],[4,3],[1,3],[3,5],[5,5]]], [[[5,0],[4,0],[4,1],[1,2],[3,3],[2,5],[5,5]]],
        [[[5,0],[3,1],[1,2],[4,3],[2,5],[5,5]]], [[[5,0],[2,0],[3,2],[3,3],[1,3],[4,5],[5,5]]],
        [[[5,0],[1,0],[1,1],[3,2],[2,3],[4,5],[5,5]]], [[[5,0],[4,1],[3,2],[1,3],[2,5],[5,5]]],
        [[[5,0],[1,0],[2,2],[2,3],[4,3],[3,5],[5,5]]], [[[5,0],[2,0],[2,1],[1,2],[3,3],[4,5],[5,5]]],
        [[[5,0],[3,1],[2,2],[4,3],[1,5],[5,5]]], [[[5,0],[1,0],[4,2],[4,3],[2,3],[3,5],[5,5]]],
        [[[5,0],[4,0],[4,1],[2,2],[1,3],[3,5],[5,5]]], [[[5,0],[3,1],[4,2],[1,3],[2,5],[5,5]]],
        [[[5,0],[2,0],[3,2],[3,3],[4,3],[1,5],[5,5]]], [[[5,0],[1,0],[1,1],[3,2],[4,3],[2,5],[5,5]]],
        [[[5,0],[4,1],[2,2],[3,3],[1,6],[5,6]]], [[[5,0],[3,0],[4,2],[4,3],[2,3],[1,6],[5,6]]],
        [[[5,0],[2,0],[2,1],[4,2],[1,3],[3,6],[5,6]]], [[[5,0],[4,1],[1,2],[3,3],[2,6],[5,6]]],
        [[[5,0],[3,0],[1,2],[1,3],[4,3],[2,6],[5,6]]], [[[5,0],[2,0],[2,1],[3,2],[1,3],[4,6],[5,6]]],
        [[[5,0],[1,1],[3,2],[2,3],[4,6],[5,6]]], [[[5,0],[4,0],[3,2],[3,3],[1,3],[2,6],[5,6]]],
        [[[5,0],[1,0],[1,1],[2,2],[4,3],[3,6],[5,6]]], [[[5,0],[2,1],[1,2],[3,3],[4,6],[5,6]]],
        [[[5,0],[3,0],[2,2],[2,3],[4,3],[1,6],[5,6]]], [[[5,0],[1,0],[1,1],[4,2],[2,3],[3,6],[5,6]]],
        [[[5,0],[4,1],[2,2],[1,3],[3,6],[5,6]]], [[[5,0],[3,0],[4,2],[4,3],[1,3],[2,6],[5,6]]],
        [[[5,0],[2,0],[2,1],[3,2],[4,3],[1,6],[5,6]]], [[[5,0],[1,1],[3,2],[4,3],[2,6],[5,6]]],
        [[[5,1],[4,1],[2,3],[2,4],[3,4],[1,5],[5,5]]], [[[5,1],[3,1],[3,2],[4,3],[2,4],[1,5],[5,5]]],
        [[[5,1],[2,2],[4,3],[1,4],[3,5],[5,5]]], [[[5,1],[4,1],[1,3],[1,4],[3,4],[2,5],[5,5]]],
        [[[5,1],[3,1],[3,2],[1,3],[4,4],[2,5],[5,5]]], [[[5,1],[1,1],[3,3],[3,4],[2,4],[4,5],[5,5]]],
        [[[5,1],[4,1],[4,2],[3,3],[1,4],[2,5],[5,5]]], [[[5,1],[1,2],[2,3],[4,4],[3,5],[5,5]]],
        [[[5,1],[2,1],[1,3],[1,4],[3,4],[4,5],[5,5]]], [[[5,1],[3,1],[3,2],[2,3],[4,4],[1,5],[5,5]]],
        [[[5,1],[1,2],[4,3],[2,4],[3,5],[5,5]]], [[[5,1],[4,1],[2,3],[2,4],[1,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[3,2],[4,3],[1,4],[2,5],[5,5]]],
      ],
      render([leftPts]) {
        const cols = 10, rows = 6, cell = 30, ox = 22, oy = 26;
        const rightPts = leftPts.map(([c, r]) => [10 - c, r]);
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#94a3b8" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#94a3b8" stroke-width="0.9"/>`;
        const ptStr = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const mx = ox + 5 * cell;
        return {
          promptHtml: `<p class="q-text">Complete the shape below using <b>AB</b> as the line of symmetry. <i>(Click grid points on the right of AB in order to draw the reflected half.)</i></p>`,
          diagramHtml: `<svg class="sym-svg" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="5" data-maxc="10" data-maxr="${rows}" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="344" height="232" aria-label="Symmetry grid with line AB">
            ${g}
            <line x1="${mx}" y1="${oy - 10}" x2="${mx}" y2="${oy + rows * cell + 10}" stroke="#111" stroke-width="2" stroke-dasharray="7,4"/>
            <text x="${mx}" y="${oy - 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${mx}" y="${oy + rows * cell + 23}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <polyline points="${ptStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>
            <polyline class="sym-sol" points="${ptStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${mx - 6}" y="${oy - 6}" width="${5 * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer:</b> Reflect each vertex across line AB (distance to the right of AB equals distance to the left): ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}. (Toggle <b>Show Solutions</b> to view the green dashed mirror outline on the grid.)`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [101, 104],
      variants: [
        // [given5Squares, validMissingSquare, description]
        [[[0,2],[1,2],[1,1],[2,1],[3,0]], [2,0], 'Add one square directly above the middle-right square (or directly below the top-right square) so all 6 faces form a 2-2-2 staircase net of a cube.'],
        [[[0,1],[1,1],[2,1],[3,1],[1,0]], [1,2], 'Add one square directly below any of the 4 squares in the middle row (e.g. below column 2) to form a 1-4-1 net of a cube.'],
        [[[0,1],[1,1],[2,1],[3,1],[0,0]], [2,2], 'Add one square below the middle row (any of the 4 bottom positions) to form a valid 1-4-1 cube net.'],
        [[[1,0],[1,1],[1,2],[1,3],[0,1]], [2,2], 'Add one square to the right of the vertical 4-square strip to complete the 1-4-1 cube net.'],
        [[[0,1],[1,1],[2,1],[2,2],[3,2]], [0,0], 'Add one square above the far-left square (or below column 1) to form a 1-3-2 cube net.'],
        [[[0,0],[1,0],[1,1],[2,1],[2,2]], [3,2], 'Add one square to the right of the bottom square to complete the 2-2-2 staircase net of a cube.'],
        [[[0,1],[1,1],[2,1],[1,0],[2,2]], [3,1], 'Add one square to the right of the middle row to complete the 1-4-1 cube net.'],
        [[[0,1],[1,1],[2,1],[3,1],[2,2]], [2,0], 'Add one square above the middle row to complete the 1-4-1 cube net.'],
        [[[1,0],[1,1],[2,1],[2,2],[2,3]], [3,2], 'Add one square to the right of the 3-square column to form a 1-3-2 cube net.'],
        [[[0,2],[1,2],[2,2],[2,1],[3,1]], [1,3], 'Add one square below the middle square of the bottom row to form a 1-3-2 cube net.'],
        [[[0,1],[1,1],[2,1],[3,1],[3,0]], [0,2], 'Add one square below the middle row to complete the 1-4-1 cube net.'],
        [[[1,0],[2,0],[1,1],[1,2],[0,2]], [0,3], 'Add one square below the bottom-left square (or right of column 2) to complete the cube net.'],
        [[[0,0],[0,1],[1,1],[1,2],[2,2]], [2,3], 'Add one square below the bottom-right square to form the 2-2-2 staircase net.'],
        [[[0,1],[1,1],[2,1],[1,2],[3,1]], [1,0], 'Add one square above the middle row to form a cross-shaped 1-4-1 cube net.'],
        [[[0,2],[1,2],[1,1],[2,1],[2,0]], [3,0], 'Add one square to the right of the top square to complete the 2-2-2 staircase net.'],
        [[[0,1],[1,1],[2,1],[2,0],[3,0]], [1,2], 'Add one square below the middle square of the lower row to complete the 2-3-1 cube net.'],
        // Drills 16–60
        [[[0,0],[0,1],[1,1],[2,1],[2,2]],[3,2],"Add one square directly to the right of the square at column 3, row 3 (column 4, row 3) to form a valid 1-3-2 cube net."],
        [[[1,0],[1,1],[2,1],[2,2],[3,2]],[0,0],"Add one square directly to the left of the square at column 2, row 1 (column 1, row 1) to form a valid 2-2-2 cube net."],
        [[[0,1],[1,1],[2,1],[3,1],[0,2]],[0,0],"Add one square directly above the square at column 1, row 2 (column 1, row 1) to form a valid 1-4-1 cube net."],
        [[[1,0],[1,1],[2,1],[3,1],[3,2]],[0,0],"Add one square directly to the left of the square at column 2, row 1 (column 1, row 1) to form a valid 1-3-2 cube net."],
        [[[2,1],[1,2],[2,2],[0,3],[1,3]],[3,1],"Add one square directly to the right of the square at column 3, row 2 (column 4, row 2) to form a valid 2-2-2 cube net."],
        [[[1,0],[1,1],[1,2],[0,3],[1,3]],[2,3],"Add one square directly to the right of the square at column 2, row 4 (column 3, row 4) to form a valid 1-4-1 cube net."],
        [[[1,1],[2,1],[3,1],[0,2],[1,2]],[3,0],"Add one square directly above the square at column 4, row 2 (column 4, row 1) to form a valid 1-3-2 cube net."],
        [[[0,1],[1,1],[1,2],[2,2],[2,3]],[3,3],"Add one square directly to the right of the square at column 3, row 4 (column 4, row 4) to form a valid 2-2-2 cube net."],
        [[[3,1],[1,2],[2,2],[3,2],[3,3]],[0,2],"Add one square directly to the left of the square at column 2, row 3 (column 1, row 3) to form a valid 1-4-1 cube net."],
        [[[0,0],[1,0],[1,1],[1,2],[2,2]],[2,3],"Add one square directly below the square at column 3, row 3 (column 3, row 4) to form a valid 1-3-2 cube net."],
        [[[1,0],[2,0],[3,0],[2,1],[2,2]],[2,3],"Add one square directly below the square at column 3, row 3 (column 3, row 4) to form a valid 1-4-1 cube net."],
        [[[0,2],[1,2],[2,2],[2,3],[3,3]],[1,1],"Add one square directly above the square at column 2, row 3 (column 2, row 2) to form a valid 1-3-2 cube net."],
        [[[2,1],[3,1],[1,2],[2,2],[1,3]],[3,0],"Add one square directly above the square at column 4, row 2 (column 4, row 1) to form a valid 2-2-2 cube net."],
        [[[1,0],[1,1],[1,2],[2,2],[1,3]],[0,3],"Add one square directly to the left of the square at column 2, row 4 (column 1, row 4) to form a valid 1-4-1 cube net."],
        [[[3,0],[2,1],[3,1],[1,2],[2,2]],[2,3],"Add one square directly below the square at column 3, row 3 (column 3, row 4) to form a valid 1-3-2 cube net."],
        [[[0,2],[1,2],[2,2],[3,2],[3,3]],[2,1],"Add one square directly above the square at column 3, row 3 (column 3, row 2) to form a valid 1-4-1 cube net."],
        [[[1,0],[1,1],[0,2],[1,2],[0,3]],[2,1],"Add one square directly to the right of the square at column 2, row 2 (column 3, row 2) to form a valid 1-3-2 cube net."],
        [[[2,0],[3,0],[1,1],[2,1],[1,2]],[0,2],"Add one square directly to the left of the square at column 2, row 3 (column 1, row 3) to form a valid 2-2-2 cube net."],
        [[[2,0],[3,0],[1,1],[2,1],[2,2]],[2,3],"Add one square directly below the square at column 3, row 3 (column 3, row 4) to form a valid 1-4-1 cube net."],
        [[[1,2],[2,2],[3,2],[0,3],[1,3]],[2,1],"Add one square directly above the square at column 3, row 3 (column 3, row 2) to form a valid 1-3-2 cube net."],
        [[[1,1],[1,2],[2,2],[2,3],[3,3]],[0,1],"Add one square directly to the left of the square at column 2, row 2 (column 1, row 2) to form a valid 2-2-2 cube net."],
        [[[0,2],[1,2],[2,2],[3,2],[0,3]],[1,1],"Add one square directly above the square at column 2, row 3 (column 2, row 2) to form a valid 1-4-1 cube net."],
        [[[1,0],[2,0],[2,1],[2,2],[2,3]],[3,1],"Add one square directly to the right of the square at column 3, row 2 (column 4, row 2) to form a valid 1-4-1 cube net."],
        [[[0,0],[0,1],[1,1],[1,2],[1,3]],[2,2],"Add one square directly to the right of the square at column 2, row 3 (column 3, row 3) to form a valid 1-3-2 cube net."],
        [[[1,1],[2,1],[0,2],[1,2],[0,3]],[2,0],"Add one square directly above the square at column 3, row 2 (column 3, row 1) to form a valid 2-2-2 cube net."],
        [[[2,0],[2,1],[1,2],[2,2],[2,3]],[3,3],"Add one square directly to the right of the square at column 3, row 4 (column 4, row 4) to form a valid 1-4-1 cube net."],
        [[[2,1],[0,2],[1,2],[2,2],[2,3]],[3,3],"Add one square directly to the right of the square at column 3, row 4 (column 4, row 4) to form a valid 1-3-2 cube net."],
        [[[1,1],[2,1],[2,2],[3,2],[3,3]],[1,0],"Add one square directly above the square at column 2, row 2 (column 2, row 1) to form a valid 2-2-2 cube net."],
        [[[1,0],[1,1],[2,1],[1,2],[1,3]],[0,3],"Add one square directly to the left of the square at column 2, row 4 (column 1, row 4) to form a valid 1-4-1 cube net."],
        [[[1,0],[1,1],[2,1],[3,1],[1,2]],[0,0],"Add one square directly to the left of the square at column 2, row 1 (column 1, row 1) to form a valid 1-3-2 cube net."],
        [[[1,1],[1,2],[2,2],[3,2],[3,3]],[0,2],"Add one square directly to the left of the square at column 2, row 3 (column 1, row 3) to form a valid 1-4-1 cube net."],
        [[[3,0],[1,1],[2,1],[3,1],[1,2]],[0,1],"Add one square directly to the left of the square at column 2, row 2 (column 1, row 2) to form a valid 1-4-1 cube net."],
        [[[2,1],[3,1],[1,2],[2,2],[2,3]],[0,2],"Add one square directly to the left of the square at column 2, row 3 (column 1, row 3) to form a valid 1-3-2 cube net."],
        [[[0,1],[1,1],[2,1],[1,2],[1,3]],[0,0],"Add one square directly above the square at column 1, row 2 (column 1, row 1) to form a valid 1-3-2 cube net."],
        [[[0,1],[1,1],[2,1],[3,1],[3,2]],[0,0],"Add one square directly above the square at column 1, row 2 (column 1, row 1) to form a valid 1-4-1 cube net."],
        [[[0,1],[0,2],[1,2],[2,2],[2,3]],[3,3],"Add one square directly to the right of the square at column 3, row 4 (column 4, row 4) to form a valid 1-3-2 cube net."],
        [[[1,0],[2,0],[2,1],[2,2],[3,2]],[3,3],"Add one square directly below the square at column 4, row 3 (column 4, row 4) to form a valid 1-3-2 cube net."],
        [[[2,0],[1,1],[2,1],[3,1],[2,2]],[0,1],"Add one square directly to the left of the square at column 2, row 2 (column 1, row 2) to form a valid 1-4-1 cube net."],
        [[[1,1],[0,2],[1,2],[2,2],[2,3]],[3,3],"Add one square directly to the right of the square at column 3, row 4 (column 4, row 4) to form a valid 1-3-2 cube net."],
        [[[0,0],[1,0],[1,1],[2,1],[3,1]],[2,2],"Add one square directly below the square at column 3, row 2 (column 3, row 3) to form a valid 1-3-2 cube net."],
        [[[1,0],[1,1],[2,1],[3,1],[2,2]],[0,1],"Add one square directly to the left of the square at column 2, row 2 (column 1, row 2) to form a valid 1-4-1 cube net."],
        [[[2,1],[1,2],[2,2],[3,2],[1,3]],[0,3],"Add one square directly to the left of the square at column 2, row 4 (column 1, row 4) to form a valid 1-3-2 cube net."],
        [[[2,0],[0,1],[1,1],[2,1],[1,2]],[3,1],"Add one square directly to the right of the square at column 3, row 2 (column 4, row 2) to form a valid 1-4-1 cube net."],
        [[[1,0],[0,1],[1,1],[1,2],[2,2]],[2,3],"Add one square directly below the square at column 3, row 3 (column 3, row 4) to form a valid 1-3-2 cube net."],
        [[[0,0],[0,1],[1,1],[2,1],[0,2]],[3,1],"Add one square directly to the right of the square at column 3, row 2 (column 4, row 2) to form a valid 1-4-1 cube net."],
      ],
      render([given, missing, desc]) {
        const s = 32, ox = 24, oy = 16;
        const drawNet = (withSol) => {
          let rects = given.map(([c, r]) => `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
          if (withSol) {
            rects += `<rect x="${ox + missing[0] * s}" y="${oy + missing[1] * s}" width="${s}" height="${s}" fill="#bbf7d0" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>`;
          }
          return `<svg viewBox="0 0 180 156" width="180" height="156" aria-label="Cube net">${rects}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Complete the drawing below to show the net of a cube. <i>(Describe where to add the 6th square and check your answer against the solution diagram.)</i></p>`,
          diagramHtml: drawNet(false),
          answer: null,
          solutionHtml: `<b>Answer:</b> A cube has <b>6 square faces</b>. ${desc}<div style="margin-top:6px;">${drawNet(true)}</div>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'goals',
      syllabusObj: [180, 181],
      variants: [
        // [rows: [[name, iconCount], ...], valPerIcon]
        [[['Keshore', 3], ['Lester', 2], ['Richard', 2.5]], 2],
        [[['Keshore', 2], ['Lester', 3.5], ['Richard', 2]], 4],
        [[['Devon', 4], ['Andre', 2.5], ['Kyle', 1.5]], 2],
        [[['Suresh', 3.5], ['Marvin', 2], ['Toby', 1.5]], 4],
        [[['Akeel', 2.5], ['Jared', 3], ['Nolan', 2]], 6],
        [[['Keron', 3], ['Dillon', 1.5], ['Shaquille', 2]], 2],
        [[['Rohan', 2], ['Micah', 2.5], ['Zion', 4]], 4],
        [[['Tariq', 4], ['Omari', 3.5], ['Caleb', 1.5]], 2],
        [[['Adrian', 1.5], ['Brandon', 3], ['Shane', 2.5]], 6],
        [[['Keshore', 2.5], ['Lester', 2.5], ['Richard', 3]], 4],
        [[['Vinesh', 3], ['Rishi', 2], ['Kiran', 3.5]], 2],
        [[['Liam', 4], ['Noah', 2], ['Ethan', 1.5]], 4],
        [[['Jaden', 2.5], ['Aiden', 1.5], ['Tyler', 2]], 8],
        [[['Isaiah', 3.5], ['Josiah', 3], ['Elijah', 2]], 2],
        [[['Dante', 2], ['Kobe', 4.5], ['Malik', 1]], 4],
        [[['Simeon', 3], ['Gideon', 2.5], ['Aaron', 2]], 4],
        // Drills 16–60
        [[["Kevon",1.5],["Devon",2],["Marcus",2.5]],2], [[["Andre",1.5],["Rohan",2],["Tariq",3]],4],
        [[["Liam",1.5],["Caleb",2],["Omari",3.5]],6], [[["Darius",1.5],["Jaden",2],["Kieran",4]],8],
        [[["Rishi",1.5],["Brandon",2],["Akeem",4.5]],10], [[["Noah",1.5],["Ethan",2],["Malik",5]],2],
        [[["Nolan",1.5],["Jared",2.5],["Suresh",2]],4], [[["Vinesh",1.5],["Kiran",2.5],["Micah",3]],6],
        [[["Zion",1.5],["Gideon",2.5],["Simeon",3.5]],8], [[["Aaron",1.5],["Lester",2.5],["Keshore",4]],10],
        [[["Dillon",1.5],["Keron",2.5],["Akeel",4.5]],2], [[["Toby",1.5],["Marvin",2.5],["Dante",5]],4],
        [[["Kobe",1.5],["Tyler",3],["Shane",2]],6], [[["Adrian",1.5],["Nikhil",3],["Zane",2.5]],8],
        [[["Isaiah",1.5],["Josiah",3],["Elijah",3.5]],10], [[["Dev",1.5],["Ryan",3],["Andrew",4]],2],
        [[["Jamie",1.5],["Zack",3],["Atiba",4.5]],4], [[["Satesh",1.5],["Martin",3],["Sunil",5]],6],
        [[["Javed",1.5],["Pete",3.5],["Mark",2]],8], [[["Toro",1.5],["Barry",3.5],["Richard",2.5]],10],
        [[["Kevon",1.5],["Devon",3.5],["Marcus",3]],2], [[["Andre",1.5],["Rohan",3.5],["Tariq",4]],4],
        [[["Liam",1.5],["Caleb",3.5],["Omari",4.5]],6], [[["Darius",1.5],["Jaden",3.5],["Kieran",5]],8],
        [[["Rishi",1.5],["Brandon",4],["Akeem",2]],10], [[["Noah",1.5],["Ethan",4],["Malik",2.5]],2],
        [[["Nolan",1.5],["Jared",4],["Suresh",3]],4], [[["Vinesh",1.5],["Kiran",4],["Micah",3.5]],6],
        [[["Zion",1.5],["Gideon",4],["Simeon",4.5]],8], [[["Aaron",1.5],["Lester",4],["Keshore",5]],10],
        [[["Dillon",1.5],["Keron",4.5],["Akeel",2]],2], [[["Toby",1.5],["Marvin",4.5],["Dante",2.5]],4],
        [[["Kobe",1.5],["Tyler",4.5],["Shane",3]],6], [[["Adrian",1.5],["Nikhil",4.5],["Zane",3.5]],8],
        [[["Isaiah",1.5],["Josiah",4.5],["Elijah",4]],10], [[["Dev",1.5],["Ryan",4.5],["Andrew",5]],2],
        [[["Jamie",1.5],["Zack",5],["Atiba",2]],4], [[["Satesh",1.5],["Martin",5],["Sunil",2.5]],6],
        [[["Javed",1.5],["Pete",5],["Mark",3]],8], [[["Toro",1.5],["Barry",5],["Richard",3.5]],10],
        [[["Kevon",1.5],["Devon",5],["Marcus",4]],2], [[["Andre",1.5],["Rohan",5],["Tariq",4.5]],4],
        [[["Liam",2],["Caleb",1.5],["Omari",2.5]],6], [[["Darius",2],["Jaden",1.5],["Kieran",3]],8],
        [[["Rishi",2],["Brandon",1.5],["Akeem",3.5]],10],
      ],
      render([rows, val]) {
        const totIcons = rows.reduce((a, [, c]) => a + c, 0);
        const totalGoals = totIcons * val;
        const ball = (x, y) => `<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="8" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M-3 -7.3 Q0 0 -3 7.3 M3 -7.3 Q0 0 3 7.3" fill="none" stroke="#111" stroke-width="1"/></g>`;
        const halfBall = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 -8 A8 8 0 0 0 0 8 Z" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M-3 -7.3 Q-1 0 -3 7.3" fill="none" stroke="#111" stroke-width="1"/></g>`;
        const trs = rows.map(([nm, cnt]) => {
          const full = Math.floor(cnt), hasHalf = cnt - full >= 0.4;
          let svg = '';
          for (let i = 0; i < full; i++) svg += ball(14 + i * 24, 12);
          if (hasHalf) svg += halfBall(14 + full * 24, 12);
          return `<tr><td style="text-align:left;padding:5px 10px;">${nm}</td><td style="text-align:left;padding:4px 10px;"><svg viewBox="0 0 132 24" width="132" height="24" style="vertical-align:middle;">${svg}</svg></td></tr>`;
        }).join('');
        const inlineBall = `<svg viewBox="0 0 20 20" width="18" height="18" style="vertical-align:middle;">${ball(10, 10)}</svg>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the goals scored by 3 players in a football match. A total of ${totalGoals} goals were scored.</p>
            <table class="exam-table" style="width:70%;">
              <tr><th>Player</th><th>Number of Goals</th></tr>
              ${trs}
            </table>
            <p class="q-text" style="margin-top:8px;">How many goals does ${inlineBall} represent?</p>`,
          diagramHtml: '',
          answer: val,
          solutionHtml: `<b>Answer: ${val} goals</b> — Total icons = ${rows.map(([, c]) => c).join(' + ')} = ${totIcons}. Each ${inlineBall} represents ${totalGoals} &divide; ${totIcons} = <b>${val} goals</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'ice-cream cones',
      syllabusObj: [179, 180],
      variants: [
        // [Mon, Tue, Wed, Thur, Fri]
        [6, 12, 8, 4, 10], [8, 10, 6, 4, 12], [4, 12, 10, 6, 8], [10, 8, 6, 4, 14],
        [6, 14, 8, 6, 10], [8, 12, 4, 10, 6], [12, 6, 8, 4, 10], [4, 10, 12, 8, 6],
        [6, 8, 14, 4, 12], [10, 12, 6, 8, 4], [8, 6, 10, 12, 14], [4, 14, 8, 6, 12],
        [12, 10, 4, 6, 8], [6, 10, 12, 8, 14], [10, 4, 8, 12, 6], [8, 14, 6, 10, 12],
        // Drills 16–60
        [2,4,8,10,2], [2,4,10,2,12], [2,4,12,8,8], [2,6,4,6,14],
        [2,6,8,12,10], [2,6,10,4,6], [2,6,12,10,2], [2,6,14,2,12],
        [2,8,6,14,4], [2,8,10,6,14], [2,8,12,12,10], [2,8,14,4,6],
        [2,10,6,2,12], [2,10,12,14,4], [2,10,14,6,14], [2,12,4,12,10],
        [2,12,6,4,6], [2,12,8,10,2], [2,12,14,8,8], [2,14,8,12,10],
        [2,14,10,4,6], [2,14,12,10,2], [4,2,6,2,12], [4,2,10,14,4],
        [4,2,12,6,14], [4,2,14,12,10], [4,6,8,10,2], [4,6,10,2,12],
        [4,6,12,8,8], [4,8,2,6,14], [4,8,6,12,10], [4,8,10,4,6],
        [4,8,12,10,2], [4,8,14,2,12], [4,10,2,8,8], [4,10,6,14,4],
        [4,10,8,6,14], [4,10,14,4,6], [4,12,2,10,2], [4,12,6,2,12],
        [4,12,10,14,4], [4,12,14,6,14], [4,14,2,12,10], [4,14,8,10,2],
        [4,14,10,2,12],
      ],
      render([mon, tue, wed, thu, fri]) {
        const total = mon + tue + wed + thu + fri;
        const sum4 = mon + tue + wed + thu;
        const days = [['Mon', mon], ['Tue', tue], ['Wed', wed], ['Thur', thu], ['Fri', null]];
        const drawChart = (showFri) => {
          const ox = 52, oy = 30, gw = 260, gh = 160, yMax = 16, yStep = 2;
          let grid = '';
          for (let v = 0; v <= yMax; v += yStep) {
            const y = oy + gh - (v / yMax) * gh;
            grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#94a3b8" stroke-width="0.8"/>`;
            if (v <= 14) grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
          }
          const slot = gw / 5, bw = 28;
          const bars = days.map(([lbl, val], i) => {
            const x = ox + i * slot + (slot - bw) / 2;
            const v = i === 4 ? (showFri ? fri : 0) : val;
            const h = (v / yMax) * gh;
            const y = oy + gh - h;
            return `${v > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${i === 4 ? '#16a34a' : '#4b5563'}" stroke="#111" stroke-width="1.3"/>` : ''}
              <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbl}</text>`;
          }).join('');
          return `<svg viewBox="0 0 340 232" width="335" height="228" aria-label="Ice-cream cones bar graph">
            <text x="${ox + gw / 2}" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Ice-cream cones sold in five days</text>
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            ${bars}
            <text x="15" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 15 ${oy + gh / 2})">No. of ice-cream cones</text>
            <text x="${ox + gw / 2}" y="${oy + gh + 35}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Day</text>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">The incomplete bar graph below shows the number of ice-cream cones sold in 5 days. A total of ${total} ice-cream cones were sold. Draw the bar to show the number of ice-cream cones sold on Friday. <i>(Enter Friday's number of cones below.)</i></p>`,
          diagramHtml: drawChart(false),
          answer: fri,
          solutionHtml: `<b>Answer: ${fri} ice-cream cones</b> — Mon (${mon}) + Tue (${tue}) + Wed (${wed}) + Thur (${thu}) = ${sum4}. Friday = ${total} &minus; ${sum4} = <b>${fri}</b>.<div style="margin-top:6px;">${drawChart(true)}</div>`,
        };
      },
    },
    // ========================== SECTION II (Q21–Q40, 2 or 3 marks each) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [3, 4, 5, 2, 2, 3], [4, 3, 4, 1, 2, 3], [2, 5, 6, 3, 3, 4], [5, 2, 3, 1, 3, 5],
        [3, 5, 8, 2, 1, 2], [4, 4, 5, 2, 1, 2], [1, 7, 8, 3, 1, 4], [2, 3, 5, 4, 3, 4],
        [3, 2, 3, 2, 5, 6], [5, 3, 4, 1, 5, 8], [2, 4, 7, 3, 1, 2], [4, 5, 6, 2, 2, 3],
        [1, 3, 4, 4, 4, 5], [3, 7, 10, 2, 3, 5], [2, 5, 6, 1, 4, 9], [4, 2, 5, 3, 2, 3],
        // Drills 16–60
        [1,1,2,2,1,5], [2,1,2,4,3,8], [3,1,2,1,1,7], [4,1,2,3,5,9],
        [5,1,2,5,1,4], [1,1,2,2,5,6], [2,1,2,4,7,10], [3,1,2,1,2,9],
        [4,1,2,3,1,3], [5,1,2,5,4,5], [1,1,2,2,1,10], [2,1,2,4,4,7],
        [3,1,2,1,7,12], [4,1,2,3,2,5], [5,1,2,5,5,8], [1,1,2,2,2,7],
        [2,1,2,4,1,12], [3,1,2,1,3,4], [4,1,2,3,1,8], [5,1,2,5,9,10],
        [1,1,2,2,4,9], [2,1,2,4,2,3], [3,1,2,1,1,6], [4,1,2,3,3,10],
        [5,1,2,5,1,9], [1,1,2,2,3,5], [2,1,2,4,7,8], [3,1,2,1,3,7],
        [4,1,2,3,5,12], [5,1,3,5,4,5], [1,1,3,2,1,10], [2,1,3,4,4,7],
        [3,1,3,1,7,12], [4,1,3,3,2,5], [5,1,3,5,5,8], [1,1,3,2,2,7],
        [2,1,3,4,1,12], [3,1,3,1,3,4], [4,1,3,3,1,8], [5,1,3,5,9,10],
        [1,1,3,2,4,9], [2,1,3,4,1,6], [3,1,3,1,3,10], [4,1,3,3,1,9],
        [5,1,3,5,1,2],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcm = (d1 * d2) / gcd(d1, d2);
        const totNum = (w1 * d1 + n1) * (lcm / d1) + (w2 * d2 + n2) * (lcm / d2);
        const g = gcd(totNum, lcm);
        const sNum = totNum / g, sDen = lcm / g;
        const w = Math.floor(sNum / sDen), r = sNum % sDen;
        const ansStr = r ? `${w} ${r}/${sDen}` : `${w}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;">${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: { str: ansStr, dec: sNum / sDen },
          solutionHtml: `<b>Answer: ${r ? S.mixed(w, r, sDen) : w}</b> — Whole numbers: ${w1} + ${w2} = ${w1 + w2}. Fractions (LCM ${lcm}): ${S.frac(n1 * (lcm / d1), lcm)} + ${S.frac(n2 * (lcm / d2), lcm)} = ${S.frac(n1 * (lcm / d1) + n2 * (lcm / d2), lcm)}. Total = <b>${ansStr}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [59, 69],
      variants: [
        // [n1, d1, word1, partVal, n2, d2, word2]
        [2, 3, 'Two-thirds', 48, 3, 4, 'three-quarters'],
        [3, 4, 'Three-quarters', 36, 2, 3, 'two-thirds'],
        [2, 5, 'Two-fifths', 24, 3, 4, 'three-quarters'],
        [3, 5, 'Three-fifths', 45, 2, 3, 'two-thirds'],
        [2, 3, 'Two-thirds', 40, 4, 5, 'four-fifths'],
        [3, 4, 'Three-quarters', 60, 2, 5, 'two-fifths'],
        [4, 5, 'Four-fifths', 48, 5, 6, 'five-sixths'],
        [5, 6, 'Five-sixths', 50, 3, 5, 'three-fifths'],
        [2, 3, 'Two-thirds', 56, 3, 4, 'three-quarters'],
        [3, 5, 'Three-fifths', 36, 5, 6, 'five-sixths'],
        [3, 8, 'Three-eighths', 27, 2, 3, 'two-thirds'],
        [5, 8, 'Five-eighths', 45, 5, 6, 'five-sixths'],
        [2, 5, 'Two-fifths', 36, 5, 9, 'five-ninths'],
        [3, 4, 'Three-quarters', 42, 5, 7, 'five-sevenths'],
        [4, 7, 'Four-sevenths', 32, 3, 4, 'three-quarters'],
        [5, 6, 'Five-sixths', 40, 3, 8, 'three-eighths'],
        // Drills 16–60
        [1,2,"One-half",15,2,5,"two-fifths"], [1,2,"One-half",15,3,5,"three-fifths"],
        [1,2,"One-half",15,4,5,"four-fifths"], [1,2,"One-half",14,3,7,"three-sevenths"],
        [1,2,"One-half",21,3,7,"three-sevenths"], [1,2,"One-half",14,4,7,"four-sevenths"],
        [1,2,"One-half",21,4,7,"four-sevenths"], [1,2,"One-half",14,5,7,"five-sevenths"],
        [1,2,"One-half",21,5,7,"five-sevenths"], [1,2,"One-half",12,3,8,"three-eighths"],
        [1,2,"One-half",12,5,8,"five-eighths"], [1,2,"One-half",12,7,8,"seven-eighths"],
        [1,2,"One-half",18,4,9,"four-ninths"], [1,2,"One-half",27,4,9,"four-ninths"],
        [1,2,"One-half",18,5,9,"five-ninths"], [1,2,"One-half",27,5,9,"five-ninths"],
        [1,2,"One-half",18,7,9,"seven-ninths"], [1,2,"One-half",27,7,9,"seven-ninths"],
        [1,2,"One-half",15,3,10,"three-tenths"], [1,2,"One-half",15,7,10,"seven-tenths"],
        [1,3,"One-third",12,1,4,"one-quarter"], [1,3,"One-third",12,3,4,"three-quarters"],
        [1,3,"One-third",15,2,5,"two-fifths"], [1,3,"One-third",15,3,5,"three-fifths"],
        [1,3,"One-third",15,4,5,"four-fifths"], [1,3,"One-third",14,3,7,"three-sevenths"],
        [1,3,"One-third",21,3,7,"three-sevenths"], [1,3,"One-third",14,4,7,"four-sevenths"],
        [1,3,"One-third",21,4,7,"four-sevenths"], [1,3,"One-third",14,5,7,"five-sevenths"],
        [1,3,"One-third",21,5,7,"five-sevenths"], [1,3,"One-third",16,3,8,"three-eighths"],
        [1,3,"One-third",24,3,8,"three-eighths"], [1,3,"One-third",16,5,8,"five-eighths"],
        [1,3,"One-third",24,5,8,"five-eighths"], [1,3,"One-third",16,7,8,"seven-eighths"],
        [1,3,"One-third",24,7,8,"seven-eighths"], [1,3,"One-third",20,3,10,"three-tenths"],
        [1,3,"One-third",30,3,10,"three-tenths"], [1,3,"One-third",20,7,10,"seven-tenths"],
        [1,3,"One-third",30,7,10,"seven-tenths"], [2,3,"Two-thirds",24,1,4,"one-quarter"],
        [2,3,"Two-thirds",16,3,4,"three-quarters"], [2,3,"Two-thirds",24,3,4,"three-quarters"],
        [2,3,"Two-thirds",20,2,5,"two-fifths"],
      ],
      render([n1, d1, w1, val, n2, d2, w2]) {
        const whole = (val * d1) / n1;
        const ans = (whole * n2) / d2;
        return {
          promptHtml: `<p class="q-text">${w1} of a number is ${val}. What is ${w2} of the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n1}/${d1} = ${val}, so 1/${d1} = ${val / n1}, and the whole number = ${val / n1} &times; ${d1} = ${whole}. Then ${n2}/${d2} of ${whole} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'plums',
      syllabusObj: [23, 31],
      variants: [
        ['Ryan', 13, 6, 3], ['Devon', 14, 7, 5], ['Alicia', 12, 8, 4], ['Kevon', 15, 6, 2],
        ['Shania', 11, 9, 6], ['Jaden', 16, 5, 4], ['Maya', 13, 8, 5], ['Caleb', 17, 6, 3],
        ['Priya', 14, 9, 2], ['Omari', 18, 5, 3], ['Tessa', 12, 7, 6], ['Darius', 15, 8, 7],
        ['Zoe', 19, 4, 2], ['Nikhil', 16, 7, 5], ['Kaya', 14, 8, 3], ['Liam', 15, 9, 4],
        // Drills 16–60
        ["Zoe",9,5,1], ["Omari",12,7,2], ["Amara",15,9,3], ["Darius",18,11,4],
        ["Sonia",21,5,1], ["Jaden",10,7,6], ["Tessa",13,9,7], ["Kieran",16,11,8],
        ["Shania",19,5,1], ["Rishi",22,7,4], ["Mala",11,9,3], ["Brandon",14,11,2],
        ["Chloe",17,5,1], ["Akeem",20,7,2], ["Leah",9,9,7], ["Noah",12,11,6],
        ["Tricia",15,5,1], ["Ethan",18,7,6], ["Kavita",21,9,3], ["Malik",10,11,10],
        ["Nisha",13,5,1], ["Nolan",16,7,4], ["Tasha",19,9,7], ["Jared",22,11,4],
        ["Anjali",11,5,1], ["Suresh",14,7,2], ["Serena",17,9,3], ["Vinesh",20,11,8],
        ["Reanna",9,5,1], ["Kiran",12,7,6], ["Mikayla",15,9,7], ["Micah",18,11,2],
        ["Brianna",21,5,1], ["Zion",10,7,4], ["Hannah",13,9,3], ["Gideon",16,11,6],
        ["Kira",19,5,1], ["Simeon",22,7,2], ["Ariana",11,9,7], ["Aaron",14,11,10],
        ["Zara",17,5,1], ["Lester",20,7,6], ["Nicole",9,9,3], ["Keshore",12,11,4],
        ["Simone",15,5,1],
      ],
      render([name, heaps, perHeap, extra]) {
        const ans = heaps * perHeap + extra;
        return {
          promptHtml: `<p class="q-text">${name} picked a bucket of plums. ${name} made ${heaps} heaps. Each heap contained ${perHeap} plums and had ${extra} extra plums. How many plums did ${name} pick?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} plums</b> — (${heaps} &times; ${perHeap}) + ${extra} = ${heaps * perHeap} + ${extra} = <b>${ans} plums</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'posters' },
        { key: 'b', label: '(b) Poster' },
      ],
      syllabusObj: [22, 29],
      variants: [
        // [name, totalPics, perPoster, targetPic]
        ['Zack', 152, 8, 60], ['Nadia', 144, 6, 45], ['Kieran', 162, 9, 58], ['Sasha', 126, 7, 52],
        ['Andre', 168, 8, 75], ['Priya', 135, 9, 66], ['Marcus', 140, 7, 46], ['Talia', 156, 6, 51],
        ['Dev', 184, 8, 69], ['Celine', 171, 9, 85], ['Tariq', 132, 6, 39], ['Maya', 161, 7, 59],
        ['Brandon', 176, 8, 92], ['Alana', 153, 9, 77], ['Rohan', 168, 6, 44], ['Kaya', 147, 7, 65],
        // Drills 16–60
        ["Zoe",84,6,19], ["Omari",119,7,58], ["Amara",160,8,107], ["Darius",207,9,166],
        ["Sonia",260,10,75], ["Jaden",168,12,102], ["Tessa",102,6,44], ["Kieran",140,7,44],
        ["Shania",184,8,90], ["Rishi",234,9,146], ["Mala",140,10,32], ["Brandon",204,12,73],
        ["Chloe",120,6,93], ["Akeem",161,7,30], ["Leah",208,8,73], ["Noah",126,9,80],
        ["Tricia",170,10,58], ["Ethan",240,12,103], ["Kavita",138,6,82], ["Malik",182,7,128],
        ["Nisha",112,8,31], ["Nolan",153,9,42], ["Tasha",200,10,175], ["Jared",276,12,74],
        ["Anjali",156,6,71], ["Suresh",98,7,58], ["Serena",136,8,30], ["Vinesh",180,9,94],
        ["Reanna",230,10,152], ["Kiran",312,12,56], ["Mikayla",84,6,19], ["Micah",119,7,107],
        ["Brianna",160,8,29], ["Zion",207,9,74], ["Hannah",260,10,138], ["Gideon",168,12,99],
        ["Kira",102,6,86], ["Simeon",140,7,86], ["Ariana",184,8,140], ["Aaron",234,9,62],
        ["Zara",140,10,35], ["Lester",204,12,165], ["Nicole",120,6,33], ["Keshore",161,7,72],
        ["Simone",208,8,123],
      ],
      render([name, total, per, target]) {
        const posters = total / per;
        const q = Math.floor(target / per), r = target % per;
        const posterNum = Math.ceil(target / per);
        const ord = posterNum === 1 ? 'st' : posterNum === 2 ? 'nd' : posterNum === 3 ? 'rd' : 'th';
        return {
          promptHtml: `<p class="q-text">Pictures are numbered in sequence from 1 to ${total}. ${name} is sticking ${per} pictures in order on a bristol board to form posters.</p>
            <p class="q-text"><b>(a)</b> How many posters can ${name} make? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> On which poster will the picture numbered ${target} be found? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: posters,
            b: [new RegExp(`^(poster\\s*)?${posterNum}(${ord})?(\\s*poster)?$`, 'i')],
          },
          sampleText: { b: String(posterNum) },
          solutionHtml: `<b>(a) ${posters} posters</b> — ${total} &divide; ${per} = <b>${posters}</b>.<br><b>(b) Poster ${posterNum} (${posterNum}${ord})</b> — ${target} &divide; ${per} = ${q} remainder ${r}. The first ${q} posters hold pictures 1 to ${q * per}, so picture ${target} is on <b>Poster ${posterNum}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'years',
      syllabusObj: [12, 99],
      variants: [
        // [childName, childAge, diffFatherOlder] -> childAge^2 - diff must be even
        ['Jada', 9, 11], ['Kobe', 9, 9], ['Nadia', 9, 7], ['Liam', 9, 5],
        ['Amara', 8, 6], ['Devon', 8, 8], ['Tessa', 8, 4], ['Zane', 8, 10],
        ['Sonia', 10, 8], ['Rishi', 10, 6], ['Chloe', 10, 12], ['Tariq', 10, 10],
        ['Kaya', 9, 13], ['Ethan', 8, 12], ['Maya', 10, 4], ['Noah', 9, 3],
        // Drills 16–60
        ["Zoe",8,2], ["Omari",8,14], ["Amara",9,1], ["Darius",9,15],
        ["Sonia",9,17], ["Jaden",10,2], ["Tessa",10,14], ["Kieran",10,16],
        ["Shania",10,18], ["Rishi",11,3], ["Mala",11,5], ["Brandon",11,7],
        ["Chloe",11,9], ["Akeem",11,11], ["Leah",11,13], ["Noah",11,15],
        ["Tricia",11,17], ["Ethan",7,3], ["Kavita",7,5], ["Malik",8,4,"father"],
        ["Nisha",8,6,"father"], ["Nolan",8,8,"father"], ["Tasha",8,10,"father"], ["Jared",8,12,"father"],
        ["Anjali",8,14,"father"], ["Suresh",9,3,"father"], ["Serena",9,5,"father"], ["Vinesh",9,7,"father"],
        ["Reanna",9,9,"father"], ["Kiran",9,11,"father"], ["Mikayla",9,13,"father"], ["Micah",9,15,"father"],
        ["Brianna",10,4,"father"], ["Zion",10,6,"father"], ["Hannah",10,8,"father"], ["Gideon",10,10,"father"],
        ["Kira",10,12,"father"], ["Simeon",10,14,"father"], ["Ariana",10,16,"father"], ["Aaron",11,3,"father"],
        ["Zara",11,5,"father"], ["Lester",11,7,"father"], ["Nicole",11,9,"father"], ["Keshore",11,11,"father"],
        ["Simone",11,13,"father"],
      ],
      render([name, age, diff, askWho]) {
        const sum = age * age;
        const mother = (sum - diff) / 2;
        const father = mother + diff;
        const askingFather = askWho === 'father';
        const ans = askingFather ? father : mother;
        return {
          promptHtml: `<p class="q-text">${name} is ${age} years old. The sum of ${name}&rsquo;s parents&rsquo; ages is the square of ${name}&rsquo;s age. The father is ${diff} years older than the mother. How old is ${name}&rsquo;s ${askingFather ? 'father' : 'mother'}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: askingFather
            ? `<b>Answer: ${father} years</b> — Sum of parents&rsquo; ages = ${age}&sup2; = ${sum}. Add excess: ${sum} + ${diff} = ${sum + diff}. Father&rsquo;s age = ${sum + diff} &divide; 2 = <b>${father} years</b> (Mother = ${mother}).`
            : `<b>Answer: ${mother} years</b> — Sum of parents&rsquo; ages = ${age}&sup2; = ${sum}. Remove excess: ${sum} &minus; ${diff} = ${sum - diff}. Mother&rsquo;s age = ${sum - diff} &divide; 2 = <b>${mother} years</b> (Father = ${father}).`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', unit: 'dots',
      syllabusObj: [34, 41],
      variants: [
        // [type, targetFig]
        // 'tri2': Fig n has (n+1)(n+2)/2 dots (3,6,10,15,...)
        // 'tri1': Fig n has n(n+1)/2 dots (1,3,6,10,...)
        // 'rect': Fig n has n(n+1) dots (2,6,12,20,...)
        ['tri2', 6], ['tri2', 7], ['tri2', 5], ['tri2', 8],
        ['tri1', 6], ['tri1', 7], ['tri1', 8], ['tri1', 9],
        ['rect', 5], ['rect', 6], ['rect', 7], ['tri2', 9],
        ['tri1', 10], ['rect', 8], ['tri2', 10], ['tri1', 5],
        // Drills 16–60
        ["tri2",11], ["tri2",12], ["tri1",11], ["tri1",12],
        ["rect",9], ["rect",10], ["rect",11], ["sq",5],
        ["sq",6], ["sq",7], ["sq",8], ["sq",9],
        ["sq",10], ["sq",11], ["sq2",5], ["sq2",6],
        ["sq2",7], ["sq2",8], ["sq2",9], ["sq2",10],
        ["L",5], ["L",6], ["L",7], ["L",8],
        ["L",9], ["L",10], ["L",12], ["T",5],
        ["T",6], ["T",7], ["T",8], ["T",9],
        ["T",10], ["T",12], ["plus",5], ["plus",6],
        ["plus",7], ["plus",8], ["plus",9], ["plus",10],
        ["U",5], ["U",6], ["U",7], ["U",8],
        ["U",9],
      ],
      render([type, targetFig]) {
        const countOf = (n) => (
          type === 'tri2' ? ((n + 1) * (n + 2)) / 2
          : type === 'tri1' ? (n * (n + 1)) / 2
          : type === 'rect' ? n * (n + 1)
          : type === 'sq' ? n * n
          : type === 'sq2' ? (n + 1) * (n + 1)
          : type === 'L' ? 2 * n + 1
          : type === 'T' ? 3 * n + 1
          : type === 'plus' ? 4 * n + 1
          : type === 'U' ? 3 * n + 2
          : n * (n + 2)
        );
        const ans = countOf(targetFig);
        const drawFig = (n, ox) => {
          let dots = '';
          const sp = type === 'plus' ? 8 : type === 'sq2' || type === 'rect2' ? 9.5 : 11;
          const r = type === 'plus' ? 2.8 : 3.4;
          const baseY = 76;
          const dot = (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#111"/>`;
          if (type === 'rect' || type === 'sq' || type === 'sq2' || type === 'rect2') {
            const cols = type === 'rect' ? n + 1 : type === 'sq' ? n : type === 'sq2' ? n + 1 : n + 2;
            const rows = type === 'sq2' ? n + 1 : n;
            const w = (cols - 1) * sp;
            for (let rr = 0; rr < rows; rr++) {
              for (let cc = 0; cc < cols; cc++) {
                dots += dot(ox - w / 2 + cc * sp, baseY - rr * sp);
              }
            }
          } else if (type === 'L') {
            const w = n * sp;
            for (let cc = 0; cc <= n; cc++) dots += dot(ox - w / 2 + cc * sp, baseY);
            for (let rr = 1; rr <= n; rr++) dots += dot(ox - w / 2, baseY - rr * sp);
          } else if (type === 'T') {
            const topY = baseY - n * sp;
            for (let k = -n; k <= n; k++) dots += dot(ox + k * sp * 0.72, topY);
            for (let rr = 1; rr <= n; rr++) dots += dot(ox, topY + rr * sp);
          } else if (type === 'plus') {
            const cy = 46;
            dots += dot(ox, cy);
            for (let k = 1; k <= n; k++) {
              dots += dot(ox + k * sp, cy) + dot(ox - k * sp, cy) + dot(ox, cy + k * sp) + dot(ox, cy - k * sp);
            }
          } else if (type === 'U') {
            const cols = n + 2;
            const w = (cols - 1) * sp * 0.85;
            for (let cc = 0; cc < cols; cc++) dots += dot(ox - w / 2 + cc * sp * 0.85, baseY);
            for (let rr = 1; rr <= n; rr++) {
              dots += dot(ox - w / 2, baseY - rr * sp) + dot(ox + w / 2, baseY - rr * sp);
            }
          } else {
            const rows = type === 'tri2' ? n + 1 : n;
            for (let rr = 0; rr < rows; rr++) {
              const numInRow = rows - rr;
              const rowW = (numInRow - 1) * sp;
              for (let cc = 0; cc < numInRow; cc++) {
                dots += dot(ox - rowW / 2 + cc * sp, baseY - rr * 10);
              }
            }
          }
          return `${dots}
            <text x="${ox}" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Figure</text>
            <text x="${ox}" y="111" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${n}</text>`;
        };
        const xs = [44, 126, 220, 326];
        const seq = [1, 2, 3, 4].map(countOf);
        const diffs = [seq[1] - seq[0], seq[2] - seq[1], seq[3] - seq[2]];
        return {
          promptHtml: `<p class="q-text">A pattern is formed using dots as shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 388 122" width="380" height="118" aria-label="Dot pattern Figures 1 to 4">
            ${[1, 2, 3, 4].map((n, i) => drawFig(n, xs[i])).join('')}
          </svg>
          <p class="q-text" style="margin-top:8px;">How many dots will form Figure ${targetFig}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} dots</b> — Figures 1 to 4 have ${seq.join(', ')} dots (differences: +${diffs.join(', +')}). Continuing the pattern gives Figure ${targetFig} = <b>${ans} dots</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)' },
        { key: 'b', label: '(b)' },
      ],
      syllabusObj: [62, 69],
      variants: [
        // [owner, f1Name, n1, d1, f2Name, n2, d2]
        ['Angeni', 'Jenny', 1, 5, 'Paul', 1, 3],
        ['Sasha', 'Maya', 1, 4, 'Devon', 1, 3],
        ['Priya', 'Nadia', 1, 6, 'Kevon', 2, 5],
        ['Talia', 'Renee', 2, 5, 'Andre', 1, 3],
        ['Kaya', 'Chloe', 1, 4, 'Marcus', 2, 3],
        ['Amara', 'Zoe', 1, 3, 'Liam', 1, 4],
        ['Nisha', 'Tessa', 2, 7, 'Rohan', 2, 5],
        ['Celine', 'Alana', 1, 5, 'Tariq', 1, 2],
        ['Shania', 'Serena', 3, 8, 'Caleb', 2, 5],
        ['Kavita', 'Anjali', 1, 6, 'Dev', 3, 5],
        ['Mala', 'Reanna', 2, 5, 'Jaden', 1, 2],
        ['Sonia', 'Kira', 1, 3, 'Noah', 3, 4],
        ['Leah', 'Ariana', 1, 5, 'Omari', 3, 4],
        ['Zara', 'Hannah', 3, 7, 'Darius', 1, 2],
        ['Mikayla', 'Brianna', 1, 4, 'Kieran', 3, 5],
        ['Tricia', 'Nicole', 2, 9, 'Brandon', 3, 7],
        // Drills 16–60
        ["Tricia","Hannah",1,2,"Ethan",1,4], ["Kavita","Kira",1,3,"Malik",4,5],
        ["Nisha","Ariana",2,3,"Nolan",3,7], ["Tasha","Zara",1,4,"Jared",1,9],
        ["Anjali","Nicole",3,4,"Suresh",2,3], ["Serena","Simone",1,5,"Vinesh",3,5],
        ["Reanna","Alicia",2,5,"Kiran",2,7], ["Mikayla","Shantel",3,5,"Micah",5,8],
        ["Brianna","Renee",4,5,"Zion",1,3], ["Hannah","Angeni",1,6,"Gideon",2,5],
        ["Kira","Jenny",5,6,"Simeon",1,7], ["Ariana","Cindy",1,7,"Aaron",3,8],
        ["Zara","Wendy",2,7,"Lester",1,2], ["Nicole","Tia",3,7,"Keshore",1,5],
        ["Simone","Yvette",4,7,"Dillon",5,6], ["Alicia","Karen",1,8,"Keron",1,8],
        ["Shantel","Ria",3,8,"Akeel",4,9], ["Renee","Keisha",5,8,"Toby",3,4],
        ["Angeni","Aaliyah",1,9,"Marvin",1,6], ["Jenny","Sade",2,9,"Dante",4,7],
        ["Cindy","Chantel",4,9,"Kobe",2,9], ["Wendy","Latoya",1,2,"Tyler",1,4],
        ["Tia","Krystal",1,3,"Shane",4,5], ["Yvette","Giselle",2,3,"Adrian",3,7],
        ["Karen","Camille",1,4,"Nikhil",1,9], ["Ria","Daniella",3,4,"Zane",2,3],
        ["Keisha","Gabrielle",1,5,"Isaiah",3,5], ["Aaliyah","Kendra",2,5,"Josiah",2,7],
        ["Sade","Monique",3,5,"Elijah",5,8], ["Chantel","Nadine",4,5,"Dev",1,3],
        ["Latoya","Roshni",1,6,"Ryan",2,5], ["Krystal","Sharda",5,6,"Andrew",1,7],
        ["Giselle","Vashti",1,7,"Jamie",3,8], ["Camille","Meera",2,7,"Zack",1,2],
        ["Daniella","Deepa",3,7,"Atiba",1,5], ["Gabrielle","Sasha",4,7,"Satesh",5,6],
        ["Kendra","Priya",1,8,"Martin",1,8], ["Monique","Nadia",3,8,"Sunil",4,9],
        ["Nadine","Talia",5,8,"Javed",3,4], ["Roshni","Maya",1,9,"Pete",1,6],
        ["Sharda","Kaya",2,9,"Mark",4,7], ["Vashti","Alana",4,9,"Toro",2,9],
        ["Meera","Celine",1,2,"Barry",1,4], ["Deepa","Zoe",1,3,"Richard",4,5],
        ["Sasha","Amara",2,3,"Kevon",3,7],
      ],
      render([owner, f1, n1, d1, f2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const remN = d1 - n1;
        const pN0 = remN * n2, pD0 = d1 * d2;
        const gp = gcd(pN0, pD0);
        const pN = pN0 / gp, pD = pD0 / gp;
        const totN0 = n1 * d2 + remN * n2, totD0 = d1 * d2;
        const gt = gcd(totN0, totD0);
        const tN = totN0 / gt, tD = totD0 / gt;
        return {
          promptHtml: `<p class="q-text">${owner} shared a bag of mangoes with her friends. She gave ${S.frac(n1, d1)} to ${f1} and ${S.frac(n2, d2)} of the remainder to ${f2}.</p>
            <p class="q-text"><b>(a)</b> What fraction of the mangoes did ${f2} get? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> What fraction of the mangoes did ${owner} give her friends? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: {
            a: { str: `${pN}/${pD}`, dec: pN / pD },
            b: { str: `${tN}/${tD}`, dec: tN / tD },
          },
          solutionHtml: `<b>(a) ${S.frac(pN, pD)}</b> — Remainder = 1 &minus; ${S.frac(n1, d1)} = ${S.frac(remN, d1)}. ${f2} got ${S.frac(n2, d2)} &times; ${S.frac(remN, d1)} = <b>${pN}/${pD}</b>.<br><b>(b) ${S.frac(tN, tD)}</b> — Total given = ${S.frac(n1, d1)} + ${S.frac(pN, pD)} = <b>${tN}/${tD}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: '%' },
        { key: 'b', label: '(b)', unit: 'students' },
      ],
      syllabusObj: [90, 95],
      variants: [
        // [totalStudents, boys, leavePct]
        [300, 210, 60], [400, 260, 45], [250, 150, 40], [500, 325, 30],
        [200, 110, 65], [300, 165, 50], [400, 220, 75], [250, 175, 20],
        [500, 275, 60], [600, 390, 35], [200, 130, 55], [400, 300, 40],
        [300, 180, 70], [500, 350, 25], [250, 125, 60], [600, 450, 80],
        // Drills 16–60
        [200,70,20], [200,80,35], [200,96,80], [200,104,20],
        [200,110,35], [200,112,50], [200,116,65], [200,120,80],
        [200,124,20], [200,128,35], [200,130,50], [200,136,65],
        [200,140,80], [200,150,35], [200,152,50], [200,160,65],
        [250,100,20], [250,130,80], [250,145,50], [250,155,80],
        [250,160,20], [250,170,50], [250,200,50], [300,105,65],
        [300,120,80], [300,144,50], [300,156,65], [300,165,80],
        [300,168,20], [300,174,35], [300,180,50], [300,186,65],
        [300,192,80], [300,195,20], [300,204,35], [300,210,50],
        [300,225,80], [300,228,20], [300,240,35], [400,140,50],
        [400,160,65], [400,192,35], [400,208,50], [400,220,65],
        [400,224,80],
      ],
      render([total, boys, leavePct]) {
        const girls = total - boys;
        const girlsPct = (girls / total) * 100;
        const left = (total * (100 - leavePct)) / 100;
        return {
          promptHtml: `<p class="q-text">There are ${total} students in an auditorium. Of these, ${boys} are boys.</p>
            <p class="q-text"><b>(a)</b> What percentage of the students is girls? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> If ${leavePct}% of the students leave the auditorium, how many students are left? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: girlsPct, b: left },
          solutionHtml: `<b>(a) ${girlsPct}%</b> — Girls = ${total} &minus; ${boys} = ${girls}. Percentage = (${girls} &divide; ${total}) &times; 100% = <b>${girlsPct}%</b>.<br><b>(b) ${left} students</b> — ${100 - leavePct}% remain: ${100 - leavePct}% of ${total} = <b>${left} students</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Mrs Jones', 10000, 7, 12], ['Mr Singh', 8000, 5, 10], ['Ms Peters', 12000, 4, 8],
        ['Mr Ali', 15000, 3, 6], ['Mrs Thomas', 6000, 5, 9], ['Mr Ramkissoon', 20000, 4, 10],
        ['Mrs Clarke', 9000, 6, 8], ['Mr Baptiste', 14000, 5, 7], ['Ms Maharaj', 16000, 3, 9],
        ['Mr Lewis', 5000, 8, 11], ['Mrs Joseph', 18000, 4, 6], ['Mr Mohammed', 7500, 4, 8],
        ['Mrs Williams', 12500, 4, 10], ['Mr Gomez', 25000, 3, 8], ['Ms Pierre', 8500, 6, 10],
        ['Mr Charles', 11000, 5, 12],
        // Drills 16–60
        ["Mrs Persad",4000,2,7], ["Mr Seepersad",5000,2,10],
        ["Ms Francois",6000,2,14], ["Mr Noel",7000,2,6],
        ["Mrs Richards",7500,2,9], ["Mr Samuel",8000,2,12],
        ["Ms Antoine",9000,2,5], ["Mr Boodoo",10000,2,8],
        ["Mrs Rampersad",12000,2,11], ["Mr Hosein",12500,2,15],
        ["Ms Edwards",14000,2,7], ["Mr James",15000,2,10],
        ["Mrs George",16000,2,14], ["Mr Alexander",18000,2,6],
        ["Ms Mitchell",20000,2,9], ["Mr Paul",22000,2,12],
        ["Mrs Henry",24000,2,5], ["Mr Daniel",25000,2,8],
        ["Ms Roberts",30000,2,11], ["Mr Phillip",4000,3,15],
        ["Mrs Francis",5000,3,7], ["Mr Khan",6000,3,10],
        ["Ms Baksh",7000,3,14], ["Mr Sookram",7500,3,6],
        ["Mrs Narine",8000,3,9], ["Mr Jagdeo",9000,3,12],
        ["Ms Campbell",10000,3,5], ["Mr Stewart",12000,3,8],
        ["Mrs Grant",12500,3,11], ["Mr Reid",14000,3,15],
        ["Ms Douglas",15000,3,7], ["Mr Duncan",16000,3,10],
        ["Mrs Benjamin",18000,3,14], ["Mr Sylvester",20000,3,6],
        ["Ms Simon",22000,3,9], ["Mr Morris",24000,3,12],
        ["Mrs Gordon",25000,3,5], ["Mr Nelson",30000,3,8],
        ["Ms Alleyne",4000,4,11], ["Mr Smart",5000,4,15],
        ["Mrs Wilson",6000,4,7], ["Mr Martin",7000,4,10],
        ["Ms Taylor",7500,4,14], ["Mr Brown",8000,4,6],
        ["Mrs Green",9000,4,9],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const tot = P + si;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} borrows $${fmt(P)} from a bank and has to repay the loan in ${T} years at a rate of ${R}% interest per annum.</p>
            <p class="q-text"><b>(a)</b> Calculate the simple interest ${name} must pay. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> What is the <b>total</b> amount of money that ${name} must repay? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: si, b: tot },
          solutionHtml: `<b>(a) $${fmt(si)}</b> — SI = (P &times; R &times; T) &divide; 100 = (${fmt(P)} &times; ${R} &times; ${T}) &divide; 100 = <b>$${fmt(si)}</b>.<br><b>(b) $${fmt(tot)}</b> — Total = $${fmt(P)} + $${fmt(si)} = <b>$${fmt(tot)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'm²' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [150, 154],
      variants: [
        // [lenM, widWhole, widNum, widDen, costPerM2]
        [6, 4, 1, 2, 20], [8, 3, 1, 2, 25], [10, 5, 1, 2, 18], [4, 3, 3, 4, 24],
        [8, 4, 1, 4, 30], [6, 5, 1, 2, 16], [12, 4, 1, 2, 15], [8, 6, 1, 2, 22],
        [4, 5, 1, 4, 28], [10, 3, 1, 2, 26], [6, 3, 1, 2, 32], [8, 5, 3, 4, 20],
        [12, 3, 1, 4, 18], [6, 6, 1, 2, 24], [8, 4, 3, 4, 16], [10, 4, 1, 2, 35],
        // Drills 16–60
        [4,2,1,2,14], [4,3,1,2,15], [6,2,1,2,16], [6,3,1,2,18],
        [6,5,1,2,22], [8,2,1,2,24], [8,4,1,2,26], [8,5,1,2,28],
        [8,6,1,2,30], [8,7,1,2,32], [10,2,1,2,35], [10,3,1,2,36],
        [10,4,1,2,40], [10,5,1,2,42], [10,6,1,2,45], [10,7,1,2,14],
        [12,2,1,2,15], [12,3,1,2,16], [12,4,1,2,18], [12,5,1,2,20],
        [12,6,1,2,22], [12,7,1,2,24], [14,2,1,2,25], [14,3,1,2,26],
        [14,4,1,2,28], [14,5,1,2,30], [14,6,1,2,32], [14,7,1,2,35],
        [8,2,1,4,36], [8,3,1,4,40], [8,4,1,4,42], [8,5,1,4,45],
        [8,6,1,4,14], [8,7,1,4,15], [12,2,1,4,16], [12,4,1,4,20],
        [12,5,1,4,22], [12,6,1,4,24], [12,7,1,4,25], [16,2,1,4,26],
        [16,3,1,4,28], [16,4,1,4,30], [16,5,1,4,32], [16,6,1,4,35],
        [16,7,1,4,36],
      ],
      render([L, ww, wn, wd, rate], S) {
        const W = ww + wn / wd;
        const area = L * W;
        const cost = area * rate;
        return {
          promptHtml: `<p class="q-text">The floor shown below is to be carpeted.</p>`,
          diagramHtml: S.rectDim(`${L} m`, `${ww} ${wn}/${wd} m`, 'Floor') + `
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the area of the floor. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> If the carpet is sold at $${rate} per m&sup2;, calculate the cost of the carpet needed to cover the floor completely. <i>(1 mark)</i></p>`,
          answer: { a: area, b: cost },
          solutionHtml: `<b>(a) ${area} m&sup2;</b> — Area = ${L} &times; ${ww} ${wn}/${wd} = ${L} &times; ${W} = <b>${area} m&sup2;</b>.<br><b>(b) $${cost}</b> — Cost = ${area} &times; $${rate} = <b>$${cost}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'km', label: 'km', unit: 'km' },
        { key: 'm', label: 'm', unit: 'm' },
      ],
      syllabusObj: [134, 137],
      variants: [
        // [name, directW, directN, directD, leg1Km, leg1M, leg2Km, leg2M, finalW, finalN, finalD]
        ['Aaron', 4, 1, 8, 2, 75, 2, 48, 5, 1, 2],
        ['Kevon', 3, 1, 4, 1, 600, 1, 580, 4, 1, 2],
        ['Maya', 5, 1, 8, 2, 540, 2, 650, 3, 3, 4],
        ['Devon', 4, 3, 8, 2, 180, 2, 175, 6, 1, 4],
        ['Sasha', 3, 1, 2, 1, 720, 1, 750, 4, 1, 8],
        ['Liam', 5, 1, 4, 2, 600, 2, 710, 2, 1, 2],
        ['Priya', 4, 1, 8, 1, 950, 2, 140, 3, 3, 4],
        ['Andre', 6, 1, 4, 3, 120, 3, 115, 2, 1, 2],
        ['Talia', 3, 3, 4, 1, 890, 1, 920, 5, 1, 8],
        ['Rohan', 4, 1, 2, 2, 230, 2, 245, 3, 1, 4],
        ['Nadia', 5, 3, 8, 2, 700, 2, 650, 4, 1, 2],
        ['Caleb', 3, 5, 8, 1, 820, 1, 840, 4, 3, 4],
        ['Kaya', 4, 3, 4, 2, 340, 2, 390, 2, 1, 8],
        ['Tariq', 6, 1, 8, 3, 60, 3, 55, 3, 1, 2],
        ['Zoe', 3, 1, 8, 1, 580, 1, 570, 5, 1, 4],
        ['Marcus', 5, 1, 2, 2, 740, 2, 725, 4, 1, 8],
        // Drills 16–60
        ["Zoe",3,1,8,1,590,1,520,3,1,4], ["Omari",4,3,8,2,158,2,249,5,1,5],
        ["Amara",5,5,8,2,823,2,753,2,4,5], ["Darius",6,7,8,3,425,3,516,4,5,8],
        ["Sonia",7,1,4,3,618,3,549,6,3,4], ["Jaden",3,3,4,1,880,1,970,3,2,5],
        ["Tessa",4,1,2,2,226,2,157,5,1,8], ["Kieran",5,1,5,2,622,2,712,2,7,8],
        ["Shania",6,2,5,3,159,3,90,4,1,2], ["Rishi",7,3,5,3,839,3,929,6,3,5],
        ["Mala",3,4,5,1,922,1,853,3,3,8], ["Brandon",4,1,8,2,38,2,129,5,1,4],
        ["Chloe",5,3,8,2,693,2,623,2,1,5], ["Akeem",6,5,8,3,305,3,396,4,4,5],
        ["Leah",7,7,8,3,926,3,856,6,5,8], ["Noah",3,1,4,1,635,1,725,3,3,4],
        ["Tricia",4,3,4,2,346,2,277,5,2,5], ["Ethan",5,1,2,2,777,2,867,2,1,8],
        ["Kavita",6,1,5,3,54,2,985,4,7,8], ["Malik",7,2,5,3,664,3,754,6,1,2],
        ["Nisha",3,3,5,1,817,1,748,3,3,5], ["Nolan",4,4,5,2,381,2,471,5,3,8],
        ["Tasha",5,1,8,2,563,2,493,2,1,4], ["Jared",6,3,8,3,185,3,276,4,1,5],
        ["Anjali",7,5,8,3,796,3,726,6,4,5], ["Suresh",3,7,8,1,952,2,43,3,5,8],
        ["Vinesh",5,3,4,2,907,2,997,2,2,5], ["Reanna",6,1,2,3,199,3,130,4,1,8],
        ["Kiran",7,1,5,3,569,3,659,6,7,8], ["Mikayla",3,2,5,1,712,1,643,3,1,2],
        ["Micah",4,3,5,2,286,2,376,5,3,5], ["Brianna",5,4,5,2,895,2,826,2,3,8],
        ["Zion",6,1,8,3,65,3,156,4,1,4], ["Hannah",7,3,8,3,666,3,596,6,1,5],
        ["Gideon",3,5,8,1,832,1,923,3,4,5], ["Kira",4,7,8,2,399,2,329,5,5,8],
        ["Simeon",5,1,4,2,662,2,752,2,3,4], ["Ariana",6,3,4,3,399,3,330,4,2,5],
        ["Aaron",7,1,2,3,724,3,814,6,1,8], ["Zara",3,1,5,1,607,1,538,3,7,8],
        ["Lester",4,2,5,2,191,2,281,5,1,2], ["Nicole",5,3,5,2,790,2,721,2,3,5],
        ["Keshore",6,4,5,3,408,3,498,4,3,8], ["Simone",7,1,8,3,536,3,466,6,1,4],
        ["Dillon",3,3,8,1,712,1,803,3,1,5],
      ],
      render([name, dw, dn, dd, l1k, l1m, l2k, l2m, fw, fn, fd]) {
        const directM = dw * 1000 + (dn * 1000) / dd;
        const detourM = (l1k * 1000 + l1m) + (l2k * 1000 + l2m);
        const finalM = fw * 1000 + (fn * 1000) / fd;
        const shortest = Math.min(directM, detourM) + finalM;
        const ansKm = Math.floor(shortest / 1000);
        const ansM = shortest % 1000;
        const route1Tot = directM + finalM, route2Tot = detourM + finalM;
        const fmtKmM = (tot) => `${Math.floor(tot / 1000)} km ${tot % 1000} m`;
        const diag = `<svg viewBox="0 0 280 280" width="265" height="265" aria-label="Routes from home to school">
          <!-- Home icon -->
          <polygon points="108,26 122,14 136,26" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
          <rect x="112" y="26" width="20" height="14" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="122" y="11" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Home</text>
          <!-- Direct road: Home -> Flamingo Ave -->
          <line x1="118" y1="40" x2="96" y2="146" stroke="#111" stroke-width="5"/>
          <line x1="118" y1="40" x2="96" y2="146" stroke="#fff" stroke-width="2.4"/>
          <text x="95" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${dw} ${dn}/${dd} km</text>
          <!-- Detour road: Home -> Hibiscus Crescent -> Flamingo Ave -->
          <path d="M128,40 Q188,68 174,116 L96,146" fill="none" stroke="#111" stroke-width="5"/>
          <path d="M128,40 Q188,68 174,116 L96,146" fill="none" stroke="#fff" stroke-width="2.4"/>
          <text x="182" y="74" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${l1k} km ${l1m} m</text>
          <text x="150" y="148" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${l2k} km ${l2m} m</text>
          <!-- Hibiscus node -->
          <circle cx="174" cy="116" r="4" fill="#111"/>
          <text x="184" y="114" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Hibiscus</text>
          <text x="184" y="128" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Crescent</text>
          <!-- Flamingo -> School -->
          <path d="M96,146 Q84,218 152,250" fill="none" stroke="#111" stroke-width="5"/>
          <path d="M96,146 Q84,218 152,250" fill="none" stroke="#fff" stroke-width="2.4"/>
          <text x="86" y="212" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fw} ${fn}/${fd} km</text>
          <!-- Flamingo node -->
          <circle cx="96" cy="146" r="4" fill="#111"/>
          <text x="86" y="144" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Flamingo</text>
          <text x="86" y="158" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Avenue</text>
          <!-- School icon -->
          <rect x="152" y="240" width="46" height="18" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="148,240 175,232 202,240" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>
          <text x="175" y="273" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">School</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The routes from ${name}&rsquo;s home to school are shown below.</p>`,
          diagramHtml: diag + `<p class="q-text" style="margin-top:6px;">What is the <b>SHORTEST</b> distance from ${name}&rsquo;s home to school?</p>`,
          answer: { km: ansKm, m: ansM },
          solutionHtml: `<b>Answer: ${ansKm} km ${ansM} m</b> — Direct to Flamingo Ave = ${fmtKmM(directM)} (total ${fmtKmM(route1Tot)}). Via Hibiscus Crescent = ${l1k} km ${l1m} m + ${l2k} km ${l2m} m = ${fmtKmM(detourM)} (total ${fmtKmM(route2Tot)}). Shortest distance = <b>${ansKm} km ${ansM} m</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [83, 88],
      variants: [
        // [name, dayRate, nightRate, dayMin, nightMin]
        ['Cindy', 0.40, 0.25, 20, 50], ['Rohan', 0.50, 0.30, 18, 40],
        ['Tasha', 0.45, 0.20, 20, 35], ['Marcus', 0.60, 0.25, 15, 44],
        ['Priya', 0.35, 0.20, 30, 45], ['Kevon', 0.50, 0.25, 24, 36],
        ['Alana', 0.40, 0.30, 25, 40], ['Devon', 0.55, 0.25, 20, 32],
        ['Sonia', 0.45, 0.30, 16, 50], ['Liam', 0.60, 0.35, 15, 20],
        ['Nadia', 0.30, 0.20, 35, 45], ['Andre', 0.40, 0.15, 25, 60],
        ['Kaya', 0.50, 0.20, 22, 55], ['Tariq', 0.45, 0.25, 20, 48],
        ['Zoe', 0.35, 0.25, 40, 28], ['Caleb', 0.65, 0.30, 12, 30],
        // Drills 16–60
        ["Zoe",0.35,0.15,12,20], ["Omari",0.35,0.15,22,36],
        ["Amara",0.35,0.2,18,30], ["Darius",0.35,0.2,28,46],
        ["Sonia",0.35,0.25,24,40], ["Jaden",0.35,0.25,34,56],
        ["Tessa",0.35,0.3,30,50], ["Kieran",0.35,0.3,40,21],
        ["Shania",0.4,0.15,36,60], ["Rishi",0.4,0.15,46,31],
        ["Mala",0.4,0.2,42,25], ["Brandon",0.4,0.2,17,41],
        ["Chloe",0.4,0.25,13,35], ["Akeem",0.4,0.25,23,51],
        ["Leah",0.4,0.3,19,45], ["Noah",0.4,0.3,29,61],
        ["Tricia",0.4,0.35,25,55], ["Ethan",0.4,0.35,35,26],
        ["Kavita",0.45,0.15,31,20], ["Malik",0.45,0.15,41,36],
        ["Nisha",0.45,0.2,37,30], ["Nolan",0.45,0.2,12,46],
        ["Tasha",0.45,0.25,43,40], ["Jared",0.45,0.25,18,56],
        ["Anjali",0.45,0.3,14,50], ["Suresh",0.45,0.3,24,21],
        ["Serena",0.45,0.35,20,60], ["Vinesh",0.45,0.35,30,31],
        ["Reanna",0.45,0.4,26,25], ["Kiran",0.45,0.4,36,41],
        ["Mikayla",0.5,0.15,32,35], ["Micah",0.5,0.15,42,51],
        ["Brianna",0.5,0.2,38,45], ["Zion",0.5,0.2,13,61],
        ["Hannah",0.5,0.25,44,55], ["Gideon",0.5,0.25,19,26],
        ["Kira",0.5,0.3,15,20], ["Simeon",0.5,0.3,25,36],
        ["Ariana",0.5,0.35,21,30], ["Aaron",0.5,0.35,31,46],
        ["Zara",0.5,0.4,27,40], ["Lester",0.5,0.4,37,56],
        ["Nicole",0.55,0.15,33,50], ["Keshore",0.55,0.15,43,21],
        ["Simone",0.55,0.2,39,60],
      ],
      render([name, dr, nr, dm, nm]) {
        const dCost = Number((dr * dm).toFixed(2));
        const nCost = Number((nr * nm).toFixed(2));
        const tot = Number((dCost + nCost).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A phone company&rsquo;s rates for prepaid calls are shown below.</p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Day Rate</th><td>$${dr.toFixed(2)} per minute</td></tr>
              <tr><th>Night Rate</th><td>$${nr.toFixed(2)} per minute</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">${name} spoke to a friend for ${dm} minutes during the day and ${nm} minutes in the night. What is the <b>total</b> cost of the calls?</p>`,
          diagramHtml: '',
          answer: tot,
          solutionHtml: `<b>Answer: $${tot.toFixed(2)}</b> — Day: ${dm} &times; $${dr.toFixed(2)} = $${dCost.toFixed(2)}. Night: ${nm} &times; $${nr.toFixed(2)} = $${nCost.toFixed(2)}. Total = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', unit: 'bottles',
      syllabusObj: [156, 162],
      variants: [
        // [name, Lwhole, Lnum, Lden, bottleMl]
        ['Jamie', 2, 3, 4, 250], ['Nadia', 3, 1, 2, 250], ['Devon', 4, 1, 4, 250],
        ['Sasha', 3, 3, 4, 250], ['Kevon', 2, 1, 2, 250], ['Priya', 3, 1, 5, 200],
        ['Liam', 2, 2, 5, 200], ['Talia', 4, 1, 2, 300], ['Andre', 3, 3, 5, 200],
        ['Maya', 5, 1, 4, 250], ['Tariq', 2, 4, 5, 200], ['Celine', 3, 1, 4, 250],
        ['Rohan', 4, 1, 2, 250], ['Kaya', 3, 3, 5, 300], ['Caleb', 6, 1, 4, 250],
        ['Zoe', 4, 4, 5, 200],
        // Drills 16–60
        ["Zoe",1,1,4,125], ["Omari",1,1,2,125], ["Amara",1,1,2,150], ["Darius",1,1,2,250],
        ["Sonia",1,3,4,125], ["Jaden",1,3,4,250], ["Tessa",1,1,5,150], ["Kieran",1,1,5,200],
        ["Shania",1,2,5,200], ["Rishi",1,3,5,200], ["Mala",1,4,5,150], ["Brandon",1,4,5,200],
        ["Chloe",1,4,5,300], ["Akeem",1,1,8,125], ["Leah",1,3,8,125], ["Noah",1,5,8,125],
        ["Tricia",1,7,8,125], ["Ethan",2,1,4,125], ["Kavita",2,1,4,150], ["Malik",2,1,4,250],
        ["Nisha",2,1,2,125], ["Nolan",2,1,2,250], ["Tasha",2,3,4,125], ["Jared",2,3,4,250],
        ["Anjali",2,1,5,200], ["Suresh",2,2,5,150], ["Serena",2,2,5,200], ["Vinesh",2,2,5,300],
        ["Reanna",2,2,5,400], ["Kiran",2,3,5,200], ["Mikayla",2,4,5,200], ["Micah",2,4,5,350],
        ["Brianna",2,4,5,400], ["Zion",2,1,8,125], ["Hannah",2,3,8,125], ["Gideon",2,5,8,125],
        ["Kira",2,7,8,125], ["Simeon",3,1,4,125], ["Ariana",3,1,4,250], ["Aaron",3,1,2,125],
        ["Zara",3,1,2,250], ["Lester",3,1,2,350], ["Nicole",3,1,2,500], ["Keshore",3,3,4,125],
        ["Simone",3,3,4,150],
      ],
      render([name, lw, ln, ld, bml]) {
        const totMl = lw * 1000 + (ln * 1000) / ld;
        const ans = totMl / bml;
        const diag = `<svg viewBox="0 0 280 124" width="270" height="120" aria-label="Container and bottle">
          <!-- Cylinder container -->
          <ellipse cx="78" cy="24" rx="42" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M36 24 L36 102 A42 10 0 0 0 120 102 L120 24" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="78" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${lw} ${ln}/${ld}</text>
          <text x="78" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">litres</text>
          <!-- Bottle -->
          <rect x="178" y="54" width="12" height="10" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <path d="M174 64 L194 64 L198 72 L198 106 L170 106 L170 72 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="206" y="92" font-family="Times New Roman, serif" font-size="14" font-weight="700">${bml} ml</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A container and a bottle are shown below.</p>`,
          diagramHtml: diag + `<p class="q-text" style="margin-top:6px;">${name} is filling the container with water using the bottle. How many bottles of water are needed to fill the container completely?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} bottles</b> — ${lw} ${ln}/${ld} litres = ${totMl} ml. Number of bottles = ${totMl} &divide; ${bml} = <b>${ans} bottles</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'flags' },
        { key: 'b', label: '(b)', unit: 'sheets' },
      ],
      syllabusObj: [153, 154],
      variants: [
        // [name, sheetW, sheetH, flagB, flagH, multSheets] -> sheetW % flagB === 0 && sheetH % flagH === 0
        ['Andrew', 90, 72, 15, 12, 2], ['Kevon', 80, 60, 16, 10, 3],
        ['Sasha', 75, 48, 15, 12, 2], ['Devon', 96, 60, 12, 15, 3],
        ['Priya', 60, 48, 12, 8, 4], ['Liam', 84, 50, 14, 10, 2],
        ['Talia', 90, 60, 15, 10, 3], ['Marcus', 72, 54, 12, 9, 2],
        ['Nadia', 100, 60, 20, 12, 4], ['Andre', 80, 48, 16, 12, 3],
        ['Maya', 72, 40, 12, 10, 5], ['Rohan', 96, 48, 16, 12, 2],
        ['Kaya', 60, 45, 12, 9, 3], ['Tariq', 84, 60, 14, 12, 2],
        ['Celine', 90, 48, 15, 8, 3], ['Caleb', 75, 60, 15, 10, 4],
        // Drills 16–60
        ["Zoe",60,40,10,8,2], ["Omari",60,48,10,8,3], ["Amara",70,40,10,8,4], ["Darius",70,48,10,8,5],
        ["Sonia",60,36,10,9,6], ["Jaden",60,45,10,9,2], ["Tessa",60,54,10,9,3], ["Kieran",70,36,10,9,4],
        ["Shania",70,45,10,9,5], ["Rishi",70,54,10,9,6], ["Mala",60,48,10,12,2], ["Brandon",70,48,10,12,3],
        ["Chloe",70,60,10,12,4], ["Akeem",60,56,10,14,5], ["Leah",70,56,10,14,6], ["Noah",70,60,10,15,2],
        ["Tricia",70,64,10,16,3], ["Ethan",60,40,12,8,4], ["Kavita",60,48,12,8,5], ["Malik",72,40,12,8,6],
        ["Nisha",72,48,12,8,2], ["Nolan",84,40,12,8,3], ["Tasha",84,48,12,8,4], ["Jared",60,36,12,9,5],
        ["Anjali",60,45,12,9,6], ["Suresh",60,54,12,9,2], ["Serena",72,36,12,9,3], ["Vinesh",72,45,12,9,4],
        ["Reanna",72,54,12,9,5], ["Kiran",84,36,12,9,6], ["Mikayla",84,45,12,9,2], ["Micah",84,54,12,9,3],
        ["Brianna",60,40,12,10,4], ["Zion",60,50,12,10,5], ["Hannah",72,40,12,10,6], ["Gideon",72,50,12,10,2],
        ["Kira",72,60,12,10,3], ["Simeon",84,40,12,10,4], ["Ariana",84,50,12,10,5], ["Aaron",84,60,12,10,6],
        ["Zara",60,56,12,14,2], ["Lester",72,56,12,14,3], ["Nicole",72,70,12,14,4], ["Keshore",84,56,12,14,5],
        ["Simone",84,70,12,14,6],
      ],
      render([name, sw, sh, fb, fh, sheets]) {
        const sheetArea = sw * sh;
        const flagArea = (fb * fh) / 2;
        const maxFlags = sheetArea / flagArea;
        const targetFlags = maxFlags * sheets;
        const diag = `<svg viewBox="0 0 340 132" width="325" height="126" aria-label="Kite paper and triangular flag">
          <rect x="44" y="26" width="160" height="90" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="124" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sw} cm</text>
          <text x="36" y="75" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sh} cm</text>
          <text x="124" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Kite paper</text>
          <!-- Triangular flag -->
          <polygon points="234,112 270,112 252,70" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="280" y1="70" x2="280" y2="112" stroke="#111" stroke-width="1"/>
          <line x1="275" y1="70" x2="285" y2="70" stroke="#111" stroke-width="1"/>
          <line x1="275" y1="112" x2="285" y2="112" stroke="#111" stroke-width="1"/>
          <text x="290" y="96" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fb} cm</text>
          <text x="252" y="127" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fh} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a piece of kite paper that is to be cut into triangular flags. Each flag has a base of ${fb} cm and a height of ${fh} cm.</p>`,
          diagramHtml: diag + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> What is the <b>greatest</b> number of flags that can be made from the sheet of kite paper? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> ${name} wants to make ${targetFlags} flags. How many sheets of kite paper will be needed? <i>(1 mark)</i></p>`,
          answer: { a: maxFlags, b: sheets },
          solutionHtml: `<b>(a) ${maxFlags} flags</b> — Area of sheet = ${sw} &times; ${sh} = ${sheetArea} cm&sup2;. Area of 1 flag = &frac12; &times; ${fb} &times; ${fh} = ${flagArea} cm&sup2;. Number of flags = ${sheetArea} &divide; ${flagArea} = <b>${maxFlags}</b> (fits exactly as ${sw / fb} &times; ${sh / fh} &times; 2 = ${maxFlags}).<br><b>(b) ${sheets} sheets</b> — ${targetFlags} &divide; ${maxFlags} = <b>${sheets} sheets</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'akg', label: '(a) kg', unit: 'kg' },
        { key: 'ag', label: '(a) g', unit: 'g' },
        { key: 'bkg', label: '(b) kg', unit: 'kg' },
        { key: 'bg', label: '(b) g', unit: 'g' },
        { key: 'c', label: '(c) batches' },
      ],
      syllabusObj: [168, 29],
      variants: [
        // [name, startKg, breadG, cakeG]
        ['Wendy', 10, 2675, 1970], ['Sonia', 10, 3250, 1850], ['Nadia', 12, 3450, 2150],
        ['Tasha', 10, 2840, 1750], ['Priya', 15, 4325, 2450], ['Alana', 10, 2460, 1680],
        ['Celine', 12, 3780, 1950], ['Kaya', 10, 3120, 1640], ['Mala', 15, 4650, 2350],
        ['Tricia', 10, 2380, 1820], ['Maya', 12, 2950, 2240], ['Sasha', 10, 3410, 1590],
        ['Zoe', 14, 3860, 2180], ['Amara', 10, 2790, 1460], ['Shania', 12, 4125, 1875],
        ['Kavita', 15, 3940, 2650],
        // Drills 16–60
        ["Zoe",8,1450,1125], ["Omari",9,1685,1300], ["Amara",10,1920,1475], ["Darius",11,2155,1650],
        ["Sonia",12,2390,1825], ["Tessa",14,2860,2175], ["Kieran",15,3095,2350], ["Shania",16,3330,2525],
        ["Rishi",18,3565,2700], ["Mala",20,3800,2875], ["Chloe",9,4270,1275], ["Akeem",10,4505,1450],
        ["Leah",11,4740,1625], ["Noah",12,1575,1800], ["Tricia",13,1810,1975], ["Ethan",14,2045,2150],
        ["Kavita",15,2280,2325], ["Malik",16,2515,2500], ["Nisha",18,2750,2675], ["Nolan",20,2985,2850],
        ["Jared",9,3455,1250], ["Anjali",10,3690,1425], ["Suresh",11,3925,1600], ["Serena",12,4160,1775],
        ["Vinesh",13,4395,1950], ["Reanna",14,4630,2125], ["Kiran",15,1465,2300], ["Mikayla",16,1700,2475],
        ["Micah",18,1935,2650], ["Brianna",20,2170,2825], ["Hannah",9,2640,1225], ["Gideon",10,2875,1400],
        ["Kira",11,3110,1575], ["Simeon",12,3345,1750], ["Ariana",13,3580,1925], ["Aaron",14,3815,2100],
        ["Zara",15,4050,2275], ["Lester",16,4285,2450], ["Nicole",18,4520,2625], ["Keshore",20,4755,2800],
        ["Dillon",9,1825,1200], ["Alicia",10,2060,1375], ["Keron",11,2295,1550], ["Shantel",12,2530,1725],
        ["Akeel",13,2765,1900],
      ],
      render([name, startKg, breadG, cakeG]) {
        const usedG = breadG + cakeG;
        const remG = startKg * 1000 - usedG;
        const batches = Math.floor(remG / cakeG);
        const fmt = (g) => `${Math.floor(g / 1000)} kg ${g % 1000} g`;
        return {
          promptHtml: `<p class="q-text">${name} has ${startKg} kg of flour. ${name} uses ${fmt(breadG)} to make a batch of bread and ${fmt(cakeG)} to make a batch of cakes.</p>
            <p class="q-text"><b>(a)</b> How much flour does ${name} use altogether? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How much flour does ${name} have remaining? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> How many batches of cake can ${name} make with the remaining flour? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: {
            akg: Math.floor(usedG / 1000), ag: usedG % 1000,
            bkg: Math.floor(remG / 1000), bg: remG % 1000,
            c: batches,
          },
          solutionHtml: `<b>(a) ${fmt(usedG)}</b> — ${breadG} g + ${cakeG} g = ${usedG} g.<br><b>(b) ${fmt(remG)}</b> — ${startKg * 1000} g &minus; ${usedG} g = ${remG} g.<br><b>(c) ${batches}</b> — ${remG} &divide; ${cakeG} = ${(remG / cakeG).toFixed(2)}, so ${name} can make at most <b>${batches}</b> full batches of cake.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Solid name' },
        { key: 'b', label: '(b) Net (self-check)' },
      ],
      syllabusObj: [100, 101],
      variants: [
        // [kind, displayName, acceptedList, netDesc]
        ['sq_pyr', 'Square-based pyramid', ['square-based pyramid', 'square pyramid', 'pyramid with a square base'], '1 square base surrounded by 4 congruent isosceles triangles.'],
        ['tri_prism', 'Triangular prism', ['triangular prism'], '3 rectangles side-by-side with 2 congruent triangles on opposite edges of the middle rectangle.'],
        ['cuboid', 'Cuboid', ['cuboid', 'rectangular prism'], '6 rectangles arranged in a 1-4-1 net (opposite pairs identical).'],
        ['cylinder', 'Cylinder', ['cylinder'], '1 rectangle (curved surface) with 2 congruent circles attached to opposite edges.'],
        ['cube', 'Cube', ['cube'], '6 congruent squares arranged in a valid cube net (e.g. 1-4-1 cross).'],
        ['tri_pyr', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular pyramid', 'tetrahedron'], '4 equilateral triangles (1 central triangle with 3 triangles attached to its edges).'],
        ['cone', 'Cone', ['cone'], '1 circular base attached to a circular sector (curved surface).'],
        ['sq_pyr_rot', 'Square-based pyramid', ['square-based pyramid', 'square pyramid', 'pyramid with a square base'], '1 square base with 4 congruent triangles attached to each side.'],
        ['tri_prism_tall', 'Triangular prism', ['triangular prism'], '3 rectangular faces with 2 triangular bases attached at top and bottom.'],
        ['cuboid_tall', 'Cuboid', ['cuboid', 'rectangular prism'], '4 tall rectangles in a row with 2 congruent square/rectangular end faces.'],
        ['cylinder_wide', 'Cylinder', ['cylinder'], '1 wide rectangle with 2 equal circles on the top and bottom edges.'],
        ['pent_pyr', 'Pentagonal-based pyramid', ['pentagonal-based pyramid', 'pentagonal pyramid'], '1 pentagon base with 5 triangles attached to each side.'],
        ['hex_prism', 'Hexagonal prism', ['hexagonal prism'], '6 rectangles in a row with 2 regular hexagons on opposite edges.'],
        ['cube_big', 'Cube', ['cube'], '6 equal squares in a T-shaped or 1-4-1 net.'],
        ['tri_pyr_wide', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular pyramid', 'tetrahedron'], '4 congruent triangles folded around 1 triangular base.'],
        ['cone_wide', 'Cone', ['cone'], '1 circle touching a curved fan-shaped sector.'],
        // Drills 16–60
        ["pent_prism","Pentagonal prism",["pentagonal prism"],"5 rectangles side-by-side with 2 congruent pentagons on opposite edges.",{"dim":"base edge 4 cm, length 9 cm"}],
        ["hex_pyr","Hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal pyramid"],"1 regular hexagon base with 6 congruent triangles attached to its edges.",{"dim":"base edge 5 cm"}],
        ["rect_pyr","Rectangular-based pyramid",["rectangular-based pyramid","rectangular pyramid","pyramid with a rectangular base"],"1 rectangular base with 2 pairs of congruent triangles on opposite edges.",{"dim":"base 8 cm × 5 cm"}],
        ["oct_prism","Octagonal prism",["octagonal prism"],"8 rectangles side-by-side with 2 congruent octagons on opposite edges.",{"dim":"base edge 3 cm, height 8 cm"}],
        ["sq_pyr","Square-based pyramid",["square-based pyramid","square pyramid","pyramid with a square base"],"1 square base (6 cm × 6 cm) with 4 congruent isosceles triangles.",{"dim":"base 6 cm × 6 cm, height 8 cm","ctx":"shaped like a monument roof"}],
        ["tri_prism","Triangular prism",["triangular prism"],"3 rectangles (length 12 cm) with 2 congruent equilateral triangles at the ends.",{"dim":"length 12 cm, base 5 cm","ctx":"shaped like a camping tent"}],
        ["cuboid","Cuboid",["cuboid","rectangular prism"],"6 rectangles arranged in a 1-4-1 net (3 opposite pairs: 10×6, 10×4, 6×4 cm).",{"dim":"10 cm × 6 cm × 4 cm","ctx":"shaped like a shoebox"}],
        ["cylinder","Cylinder",["cylinder"],"1 rectangle (height 12 cm) with 2 congruent circular ends (diameter 6 cm).",{"dim":"height 12 cm, diameter 6 cm","ctx":"shaped like a soup tin"}],
        ["cube","Cube",["cube"],"6 congruent squares (5 cm × 5 cm) arranged in a valid cube net.",{"dim":"edge 5 cm","ctx":"shaped like a die"}],
        ["tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular pyramid","tetrahedron"],"4 congruent triangular faces (edge 6 cm) folded around 1 triangular base.",{"dim":"edge 6 cm"}],
        ["cone","Cone",["cone"],"1 circular base (radius 4 cm) attached to a circular sector.",{"dim":"radius 4 cm, slant 9 cm","ctx":"shaped like a party hat"}],
        ["pent_pyr","Pentagonal-based pyramid",["pentagonal-based pyramid","pentagonal pyramid"],"1 pentagon base (side 5 cm) with 5 congruent triangles attached to its sides.",{"dim":"base edge 5 cm, slant 9 cm"}],
        ["hex_prism","Hexagonal prism",["hexagonal prism"],"6 rectangles (height 10 cm) with 2 regular hexagonal bases.",{"dim":"base edge 4 cm, height 10 cm","ctx":"shaped like an unsharpened pencil"}],
        ["sq_pyr_rot","Square-based pyramid",["square-based pyramid","square pyramid","pyramid with a square base"],"1 square base (8 cm × 8 cm) surrounded by 4 equal triangles.",{"dim":"base 8 cm × 8 cm"}],
        ["tri_prism_tall","Triangular prism",["triangular prism"],"3 tall rectangles (height 14 cm) with 2 congruent triangles at top and bottom.",{"dim":"height 14 cm, base 6 cm","ctx":"shaped like a triangular gift box"}],
        ["cuboid_tall","Cuboid",["cuboid","rectangular prism"],"4 tall rectangles (15 cm × 5 cm) with 2 square ends (5 cm × 5 cm).",{"dim":"5 cm × 5 cm × 15 cm","ctx":"shaped like a juice carton"}],
        ["cylinder_wide","Cylinder",["cylinder"],"1 wide rectangle with 2 congruent circles (radius 7 cm) on opposite edges.",{"dim":"radius 7 cm, height 6 cm","ctx":"shaped like a drum"}],
        ["cube_big","Cube",["cube"],"6 congruent squares (9 cm × 9 cm) in a valid 1-4-1 or 2-2-2 cube net.",{"dim":"edge 9 cm","ctx":"shaped like a Rubik’s cube"}],
        ["tri_pyr_wide","Triangular-based pyramid",["triangular-based pyramid","triangular pyramid","tetrahedron"],"4 triangular faces arranged as 1 central triangle with 3 triangles on its sides.",{"dim":"base edge 8 cm"}],
        ["cone_wide","Cone",["cone"],"1 circular base (diameter 10 cm) touching a curved fan-shaped sector.",{"dim":"diameter 10 cm, height 7 cm","ctx":"shaped like a funnel"}],
        ["pent_prism","Pentagonal prism",["pentagonal prism"],"5 rectangular faces (length 11 cm) with 2 regular pentagons on opposite sides.",{"dim":"length 11 cm, base edge 5 cm"}],
        ["hex_pyr","Hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal pyramid"],"1 hexagonal base (side 4 cm) with 6 isosceles triangles around it.",{"dim":"base edge 4 cm, height 9 cm"}],
        ["rect_pyr","Rectangular-based pyramid",["rectangular-based pyramid","rectangular pyramid","pyramid with a rectangular base"],"1 rectangle (10 cm × 6 cm) with 4 triangular faces attached to its 4 edges.",{"dim":"base 10 cm × 6 cm"}],
        ["oct_prism","Octagonal prism",["octagonal prism"],"8 rectangular faces (height 12 cm) with 2 octagonal end faces.",{"dim":"height 12 cm, base edge 4 cm"}],
        ["cuboid","Cuboid",["cuboid","rectangular prism"],"6 rectangular faces (opposite faces congruent: 12×8, 12×5, 8×5 cm).",{"dim":"12 cm × 8 cm × 5 cm","ctx":"shaped like a brick"}],
        ["cylinder","Cylinder",["cylinder"],"1 rectangular curved surface with 2 circular bases (radius 5 cm).",{"dim":"radius 5 cm, height 14 cm","ctx":"shaped like a water pipe section"}],
        ["sq_pyr","Square-based pyramid",["square-based pyramid","square pyramid","pyramid with a square base"],"1 square base (10 cm × 10 cm) with 4 congruent triangles.",{"dim":"base 10 cm × 10 cm, slant 13 cm"}],
        ["tri_prism","Triangular prism",["triangular prism"],"3 rectangular faces (length 16 cm) and 2 congruent triangular ends.",{"dim":"length 16 cm, base 7 cm","ctx":"shaped like a chocolate bar box"}],
        ["cube","Cube",["cube"],"6 identical 7 cm × 7 cm squares joined along edges so opposite faces fold cleanly.",{"dim":"edge 7 cm","ctx":"shaped like a wooden block"}],
        ["cone","Cone",["cone"],"1 circular base (radius 6 cm) joined to a curved sector.",{"dim":"radius 6 cm, height 10 cm","ctx":"shaped like a traffic cone"}],
        ["hex_prism","Hexagonal prism",["hexagonal prism"],"6 identical rectangles (height 15 cm) with 2 regular hexagons at top and bottom.",{"dim":"height 15 cm, base edge 5 cm"}],
        ["pent_pyr","Pentagonal-based pyramid",["pentagonal-based pyramid","pentagonal pyramid"],"1 pentagon base (side 6 cm) with 5 equal triangles meeting at the apex.",{"dim":"base edge 6 cm, height 10 cm"}],
        ["cuboid_tall","Cuboid",["cuboid","rectangular prism"],"4 tall rectangles (20 cm × 6 cm) and 2 rectangular ends (6 cm × 4 cm).",{"dim":"6 cm × 4 cm × 20 cm","ctx":"shaped like a cereal box"}],
        ["tri_pyr","Triangular-based pyramid",["triangular-based pyramid","triangular pyramid","tetrahedron"],"4 equilateral triangles (side 9 cm) forming a tetrahedron net.",{"dim":"edge 9 cm","ctx":"shaped like a triangular paperweight"}],
        ["cylinder_wide","Cylinder",["cylinder"],"1 wide rectangular body with 2 congruent circular ends (diameter 14 cm).",{"dim":"diameter 14 cm, height 8 cm","ctx":"shaped like a cake tin"}],
        ["rect_pyr","Rectangular-based pyramid",["rectangular-based pyramid","rectangular pyramid","pyramid with a rectangular base"],"1 rectangular base (12 cm × 7 cm) with 4 triangular lateral faces.",{"dim":"base 12 cm × 7 cm, height 9 cm"}],
        ["pent_prism","Pentagonal prism",["pentagonal prism"],"5 congruent rectangles (height 13 cm) with 2 pentagonal bases.",{"dim":"height 13 cm, base edge 6 cm"}],
        ["hex_pyr","Hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal pyramid"],"1 hexagon base (edge 6 cm) surrounded by 6 congruent triangles.",{"dim":"base edge 6 cm, slant 11 cm"}],
        ["sq_pyr_rot","Square-based pyramid",["square-based pyramid","square pyramid","pyramid with a square base"],"1 square base (7 cm × 7 cm) with 4 equal isosceles triangles.",{"dim":"base 7 cm × 7 cm, height 11 cm"}],
        ["tri_prism_tall","Triangular prism",["triangular prism"],"3 rectangular faces (height 18 cm) with 2 triangular end faces.",{"dim":"height 18 cm, base 8 cm"}],
        ["oct_prism","Octagonal prism",["octagonal prism"],"8 equal rectangles (height 10 cm) with 2 regular octagons on opposite sides.",{"dim":"height 10 cm, base edge 5 cm"}],
        ["cube_big","Cube",["cube"],"6 equal 12 cm × 12 cm squares arranged in a valid cube net.",{"dim":"edge 12 cm","ctx":"shaped like a storage box"}],
        ["cone_wide","Cone",["cone"],"1 circular base (radius 8 cm) attached to a circular sector.",{"dim":"radius 8 cm, slant 12 cm","ctx":"shaped like a lampshade"}],
        ["cuboid","Cuboid",["cuboid","rectangular prism"],"6 rectangular faces (14×9, 14×6, 9×6 cm) arranged in a 1-4-1 net.",{"dim":"14 cm × 9 cm × 6 cm","ctx":"shaped like a tissue box"}],
        ["cylinder","Cylinder",["cylinder"],"1 rectangle with 2 equal circles (diameter 8 cm) attached to opposite edges.",{"dim":"diameter 8 cm, height 16 cm","ctx":"shaped like a thermos flask"}],
      ],
      render([kind, dispName, accepted, netDesc, opts]) {
        const solidSvgMap = {
          sq_pyr: `<svg viewBox="0 0 180 140" width="165" height="130"><polygon points="36,120 132,120 148,88 52,88" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/><polyline points="36,120 132,120 148,88" fill="none" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="36" y2="120" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="132" y2="120" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="148" y2="88" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="52" y2="88" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          sq_pyr_rot: `<svg viewBox="0 0 180 140" width="165" height="130"><polyline points="32,96 76,122 148,104" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="32,96 104,80 148,104" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="32" y2="96" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="76" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="148" y2="104" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="104" y2="80" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          rect_pyr: `<svg viewBox="0 0 190 140" width="175" height="130"><polyline points="22,120 142,120 166,90" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="22,120 46,90 166,90" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="94" y1="18" x2="22" y2="120" stroke="#111" stroke-width="1.6"/><line x1="94" y1="18" x2="142" y2="120" stroke="#111" stroke-width="1.6"/><line x1="94" y1="18" x2="166" y2="90" stroke="#111" stroke-width="1.6"/><line x1="94" y1="18" x2="46" y2="90" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          tri_prism: `<svg viewBox="0 0 180 130" width="165" height="120"><polygon points="28,106 88,106 58,46" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="58" y1="46" x2="126" y2="28" stroke="#111" stroke-width="1.6"/><line x1="88" y1="106" x2="156" y2="88" stroke="#111" stroke-width="1.6"/><line x1="126" y1="28" x2="156" y2="88" stroke="#111" stroke-width="1.6"/><line x1="28" y1="106" x2="96" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="96" y1="88" x2="156" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="96" y1="88" x2="126" y2="28" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_prism_tall: `<svg viewBox="0 0 180 136" width="165" height="125"><polygon points="48,32 132,32 90,14" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="48" y1="32" x2="48" y2="112" stroke="#111" stroke-width="1.6"/><line x1="132" y1="32" x2="132" y2="112" stroke="#111" stroke-width="1.6"/><line x1="90" y1="14" x2="90" y2="94" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="48" y1="112" x2="132" y2="112" stroke="#111" stroke-width="1.6"/><polyline points="48,112 90,94 132,112" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cuboid: `<svg viewBox="0 0 190 130" width="175" height="120"><rect x="26" y="46" width="104" height="62" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="26,46 62,22 166,22 130,46" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="166,22 166,84 130,108" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="62,22 62,84 26,108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="62" y1="84" x2="166" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cuboid_tall: `<svg viewBox="0 0 160 144" width="150" height="135"><rect x="44" y="34" width="56" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="44,34 68,16 124,16 100,34" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="124,16 124,112 100,130" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="68,16 68,112 44,130" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="68" y1="112" x2="124" y2="112" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cylinder: `<svg viewBox="0 0 160 138" width="150" height="128"><ellipse cx="80" cy="26" rx="40" ry="12" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="40" y1="26" x2="40" y2="108" stroke="#111" stroke-width="1.6"/><line x1="120" y1="26" x2="120" y2="108" stroke="#111" stroke-width="1.6"/><path d="M40 108 A40 12 0 0 0 120 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 108 A40 12 0 0 1 120 108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cylinder_wide: `<svg viewBox="0 0 180 120" width="170" height="112"><ellipse cx="90" cy="28" rx="58" ry="14" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="32" y1="28" x2="32" y2="86" stroke="#111" stroke-width="1.6"/><line x1="148" y1="28" x2="148" y2="86" stroke="#111" stroke-width="1.6"/><path d="M32 86 A58 14 0 0 0 148 86" fill="none" stroke="#111" stroke-width="1.6"/><path d="M32 86 A58 14 0 0 1 148 86" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cube: `<svg viewBox="0 0 160 136" width="150" height="128"><rect x="34" y="42" width="68" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="34,42 62,20 130,20 102,42" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="130,20 130,88 102,110" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="62,20 62,88 34,110" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="62" y1="88" x2="130" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cube_big: `<svg viewBox="0 0 160 136" width="150" height="128"><rect x="28" y="38" width="76" height="76" fill="#f8fafc" stroke="#111" stroke-width="1.6"/><polyline points="28,38 56,16 132,16 104,38" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="132,16 132,92 104,114" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="56,16 56,92 28,114" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="56" y1="92" x2="132" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_pyr: `<svg viewBox="0 0 160 136" width="150" height="128"><polygon points="80,16 28,108 134,108" fill="none" stroke="#111" stroke-width="1.6"/><line x1="80" y1="16" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="28" y1="108" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="134" y1="108" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_pyr_wide: `<svg viewBox="0 0 180 130" width="168" height="122"><polygon points="90,18 22,108 158,108" fill="none" stroke="#111" stroke-width="1.6"/><line x1="90" y1="18" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="22" y1="108" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="158" y1="108" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cone: `<svg viewBox="0 0 160 136" width="150" height="128"><line x1="80" y1="16" x2="36" y2="108" stroke="#111" stroke-width="1.6"/><line x1="80" y1="16" x2="124" y2="108" stroke="#111" stroke-width="1.6"/><path d="M36 108 A44 12 0 0 0 124 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 108 A44 12 0 0 1 124 108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cone_wide: `<svg viewBox="0 0 180 130" width="168" height="120"><line x1="90" y1="22" x2="28" y2="102" stroke="#111" stroke-width="1.6"/><line x1="90" y1="22" x2="152" y2="102" stroke="#111" stroke-width="1.6"/><path d="M28 102 A62 14 0 0 0 152 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M28 102 A62 14 0 0 1 152 102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          pent_pyr: `<svg viewBox="0 0 180 140" width="168" height="130"><polyline points="34,98 62,122 118,122 146,98" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="34,98 90,82 146,98" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="34" y2="98" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="62" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="118" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="146" y2="98" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="90" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          hex_pyr: `<svg viewBox="0 0 180 140" width="168" height="130"><polyline points="32,102 60,122 120,122 148,102" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="32,102 60,84 120,84 148,102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="32" y2="102" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="60" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="120" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="148" y2="102" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="60" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="120" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          pent_prism: `<svg viewBox="0 0 180 140" width="168" height="130"><polygon points="90,14 142,30 124,48 56,48 38,30" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="38" y1="30" x2="38" y2="102" stroke="#111" stroke-width="1.6"/><line x1="56" y1="48" x2="56" y2="120" stroke="#111" stroke-width="1.6"/><line x1="124" y1="48" x2="124" y2="120" stroke="#111" stroke-width="1.6"/><line x1="142" y1="30" x2="142" y2="102" stroke="#111" stroke-width="1.6"/><line x1="90" y1="14" x2="90" y2="86" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><polyline points="38,102 56,120 124,120 142,102" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="38,102 90,86 142,102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          hex_prism: `<svg viewBox="0 0 180 140" width="168" height="130"><polygon points="62,22 118,22 142,36 118,50 62,50 38,36" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="38" y1="36" x2="38" y2="106" stroke="#111" stroke-width="1.6"/><line x1="62" y1="50" x2="62" y2="120" stroke="#111" stroke-width="1.6"/><line x1="118" y1="50" x2="118" y2="120" stroke="#111" stroke-width="1.6"/><line x1="142" y1="36" x2="142" y2="106" stroke="#111" stroke-width="1.6"/><polyline points="38,106 62,120 118,120 142,106" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="38,106 62,92 118,92 142,106" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          oct_prism: `<svg viewBox="0 0 180 140" width="168" height="130"><polygon points="68,18 112,18 140,28 140,42 112,52 68,52 40,42 40,28" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="40" y1="28" x2="40" y2="100" stroke="#111" stroke-width="1.5"/><line x1="40" y1="42" x2="40" y2="114" stroke="#111" stroke-width="1.5"/><line x1="68" y1="52" x2="68" y2="124" stroke="#111" stroke-width="1.5"/><line x1="112" y1="52" x2="112" y2="124" stroke="#111" stroke-width="1.5"/><line x1="140" y1="42" x2="140" y2="114" stroke="#111" stroke-width="1.5"/><line x1="140" y1="28" x2="140" y2="100" stroke="#111" stroke-width="1.5"/><polyline points="40,114 68,124 112,124 140,114" fill="none" stroke="#111" stroke-width="1.5"/><polyline points="40,100 68,90 112,90 140,100" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/></svg>`,
        };
        const solidSvg = solidSvgMap[kind];
        const netSvg = kind.startsWith('sq_pyr')
          ? `<svg viewBox="0 0 150 150" width="130" height="130"><rect x="52" y="52" width="46" height="46" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,52 98,52 75,12" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,98 98,98 75,138" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,52 52,98 12,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="98,52 98,98 138,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind === 'rect_pyr'
          ? `<svg viewBox="0 0 170 150" width="145" height="128"><rect x="50" y="56" width="70" height="38" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="50,56 120,56 85,14" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="50,94 120,94 85,136" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="50,56 50,94 14,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="120,56 120,94 156,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('tri_prism')
          ? `<svg viewBox="0 0 180 120" width="150" height="100"><rect x="24" y="34" width="44" height="52" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="68" y="34" width="44" height="52" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="112" y="34" width="44" height="52" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="68,34 112,34 90,6" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="68,86 112,86 90,114" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('cylinder')
          ? `<svg viewBox="0 0 170 116" width="145" height="100"><rect x="22" y="36" width="126" height="44" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><circle cx="85" cy="20" r="16" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><circle cx="85" cy="96" r="16" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('cone')
          ? `<svg viewBox="0 0 160 126" width="140" height="110"><path d="M80 16 L32 76 A62 62 0 0 0 128 76 Z" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><circle cx="80" cy="98" r="20" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('tri_pyr')
          ? `<svg viewBox="0 0 150 130" width="130" height="112"><polygon points="75,14 20,112 130,112" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="47.5,63 102.5,63 75,112" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind === 'pent_pyr'
          ? `<svg viewBox="0 0 160 156" width="136" height="132"><polygon points="80,52 104,69 95,97 65,97 56,69" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="80,52 104,69 116,32" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="104,69 95,97 136,96" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="95,97 65,97 80,136" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="65,97 56,69 24,96" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="56,69 80,52 44,32" fill="#fff" stroke="#16a34a" stroke-width="1.4"/></svg>`
          : kind === 'hex_pyr'
          ? `<svg viewBox="0 0 160 156" width="136" height="132"><polygon points="66,54 94,54 108,78 94,102 66,102 52,78" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="66,54 94,54 80,18" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="94,54 108,78 134,50" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="108,78 94,102 134,106" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="94,102 66,102 80,138" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="66,102 52,78 26,106" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="52,78 66,54 26,50" fill="#fff" stroke="#16a34a" stroke-width="1.4"/></svg>`
          : kind === 'pent_prism'
          ? `<svg viewBox="0 0 210 130" width="180" height="110"><rect x="20" y="42" width="34" height="46" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="54" y="42" width="34" height="46" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="88" y="42" width="34" height="46" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/><rect x="122" y="42" width="34" height="46" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="156" y="42" width="34" height="46" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="88,42 122,42 130,22 105,8 80,22" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="88,88 122,88 130,108 105,122 80,108" fill="#fff" stroke="#16a34a" stroke-width="1.4"/></svg>`
          : kind === 'hex_prism'
          ? `<svg viewBox="0 0 220 132" width="185" height="112"><rect x="20" y="44" width="30" height="44" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="50" y="44" width="30" height="44" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="80" y="44" width="30" height="44" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/><rect x="110" y="44" width="30" height="44" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="140" y="44" width="30" height="44" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><rect x="170" y="44" width="30" height="44" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="80,44 110,44 120,27 110,10 80,10 70,27" fill="#fff" stroke="#16a34a" stroke-width="1.4"/><polygon points="80,88 110,88 120,105 110,122 80,122 70,105" fill="#fff" stroke="#16a34a" stroke-width="1.4"/></svg>`
          : kind === 'oct_prism'
          ? `<svg viewBox="0 0 232 132" width="196" height="112">${[0,1,2,3,4,5,6,7].map((i) => `<rect x="${16 + i * 25}" y="44" width="25" height="44" fill="${i === 3 ? '#f0fdf4' : '#fff'}" stroke="#16a34a" stroke-width="1.3"/>`).join('')}<polygon points="91,44 116,44 126,34 126,20 116,10 91,10 81,20 81,34" fill="#fff" stroke="#16a34a" stroke-width="1.3"/><polygon points="91,88 116,88 126,98 126,112 116,122 91,122 81,112 81,98" fill="#fff" stroke="#16a34a" stroke-width="1.3"/></svg>`
          : `<svg viewBox="0 0 180 120" width="150" height="100"><rect x="18" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="42" width="36" height="36" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="90" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="126" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="6" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="78" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`;
        const ctxText = opts?.ctx ? ` (${opts.ctx})` : '';
        const dimCaption = opts?.dim ? `<div style="font-size:12.5px;color:#334155;font-style:italic;margin-top:2px;">Dimensions: ${opts.dim}</div>` : '';
        return {
          promptHtml: `<p class="q-text"><b>(a)</b> Name the solid below${ctxText}. <i>(1 mark)</i></p>`,
          diagramHtml: solidSvg + dimCaption + `<p class="q-text" style="margin-top:6px;"><b>(b)</b> Draw the net of the solid. <i>(1 mark — check your sketch against the solution net.)</i></p>`,
          answer: { a: accepted, b: null },
          solutionHtml: `<b>(a) ${dispName}</b><br><b>(b) Net:</b> ${netDesc}<div style="margin-top:6px;">${netSvg}</div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Second movement' },
        { key: 'b', label: '(b) New position of E (self-check)' },
      ],
      syllabusObj: [125, 126],
      variants: [
        // [A, C, B, shiftX, shiftY, rotDir] on 10x8 grid, mirror line at c=5
        // Flip about c=5: x' = 10 - x; then slide by (shiftX, shiftY) -> D, E, F
        [[1,2],[1,5],[3,5], -2, 0, 'clockwise'],
        [[1,2],[1,5],[3,5], -1, 0, 'clockwise'],
        [[1,1],[1,4],[3,4], -2, 1, 'clockwise'],
        [[2,2],[2,5],[4,5], -1, 0, 'clockwise'],
        [[1,2],[1,4],[3,4], -2, 0, 'anticlockwise'],
        [[1,3],[1,6],[3,6], -2, 0, 'anticlockwise'],
        [[2,1],[2,4],[4,4], -1, 1, 'clockwise'],
        [[1,2],[1,5],[4,5], -1, 0, 'clockwise'],
        [[1,1],[1,4],[3,4], -2, 0, 'clockwise'],
        [[2,2],[2,5],[4,5], 0, 1, 'clockwise'],
        [[1,3],[1,5],[3,5], -2, 0, 'clockwise'],
        [[1,2],[1,5],[3,5], -2, 1, 'clockwise'],
        [[2,2],[2,4],[4,4], -1, 0, 'anticlockwise'],
        [[1,1],[1,3],[3,3], -2, 2, 'clockwise'],
        [[1,2],[1,5],[3,5], -1, 1, 'clockwise'],
        [[2,1],[2,4],[4,4], -2, 0, 'clockwise'],
        // Drills 16–60
        [[0,0],[0,2],[2,2],-2,0,"clockwise"], [[0,0],[0,2],[2,2],-2,1,"clockwise"],
        [[0,0],[0,2],[2,2],-2,2,"clockwise"], [[0,0],[0,2],[2,2],-1,0,"clockwise"],
        [[0,0],[0,2],[2,2],-1,1,"clockwise"], [[0,0],[0,2],[2,2],-1,2,"clockwise"],
        [[0,0],[0,2],[2,2],0,1,"clockwise"], [[0,0],[0,2],[2,2],0,2,"clockwise"],
        [[0,0],[0,3],[2,3],-2,0,"clockwise"], [[0,0],[0,3],[2,3],-2,1,"clockwise"],
        [[0,0],[0,3],[2,3],-2,2,"clockwise"], [[0,0],[0,3],[2,3],-1,0,"clockwise"],
        [[0,0],[0,3],[2,3],-1,1,"clockwise"], [[0,0],[0,3],[2,3],-1,2,"clockwise"],
        [[0,0],[0,3],[2,3],0,1,"clockwise"], [[0,0],[0,3],[2,3],0,2,"clockwise"],
        [[0,1],[0,3],[2,3],-2,-1,"clockwise"], [[0,1],[0,3],[2,3],-2,0,"clockwise"],
        [[0,1],[0,3],[2,3],-2,1,"clockwise"], [[0,1],[0,3],[2,3],-2,2,"clockwise"],
        [[0,1],[0,3],[2,3],-1,-1,"clockwise"], [[0,1],[0,3],[2,3],-1,0,"clockwise"],
        [[0,1],[0,3],[2,3],-1,1,"clockwise"], [[0,1],[0,3],[2,3],-1,2,"clockwise"],
        [[0,1],[0,3],[2,3],0,-1,"clockwise"], [[0,1],[0,3],[2,3],0,1,"clockwise"],
        [[0,1],[0,3],[2,3],0,2,"clockwise"], [[0,1],[0,4],[2,4],-2,-1,"clockwise"],
        [[0,1],[0,4],[2,4],-2,0,"clockwise"], [[0,1],[0,4],[2,4],-2,1,"clockwise"],
        [[0,1],[0,4],[2,4],-2,2,"clockwise"], [[0,1],[0,4],[2,4],-1,-1,"clockwise"],
        [[0,1],[0,4],[2,4],-1,0,"clockwise"], [[0,1],[0,4],[2,4],-1,1,"clockwise"],
        [[0,1],[0,4],[2,4],-1,2,"clockwise"], [[0,1],[0,4],[2,4],0,-1,"clockwise"],
        [[0,1],[0,4],[2,4],0,1,"clockwise"], [[0,1],[0,4],[2,4],0,2,"clockwise"],
        [[0,2],[0,4],[2,4],-2,-2,"clockwise"], [[0,2],[0,4],[2,4],-2,-1,"clockwise"],
        [[0,2],[0,4],[2,4],-2,0,"clockwise"], [[0,2],[0,4],[2,4],-2,1,"clockwise"],
        [[0,2],[0,4],[2,4],-2,2,"clockwise"], [[0,2],[0,4],[2,4],-1,-2,"clockwise"],
        [[0,2],[0,4],[2,4],-1,-1,"clockwise"],
      ],
      render([A, C, B, sx, sy, rotDir]) {
        const cols = 10, rows = 8, s = 26, ox = 16, oy = 14;
        const flip = ([c, r]) => [10 - c, r];
        const move = ([c, r]) => [c + sx, r + sy];
        const Af = flip(A), Cf = flip(C), Bf = flip(B);
        const D = move(Af), E = move(Cf), F = move(Bf);
        // Quarter turn of E about F: vector v = (E.x - F.x, E.y - F.y) in screen coords (x right, y down)
        // Clockwise in screen coords: (vx, vy) -> (-vy, vx); Anticlockwise: (vy, -vx)
        const vx = E[0] - F[0], vy = E[1] - F[1];
        const Ep = rotDir === 'clockwise' ? [F[0] - vy, F[1] + vx] : [F[0] + vy, F[1] - vx];

        const drawGrid = (showSol) => {
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#94a3b8" stroke-width="0.8"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#94a3b8" stroke-width="0.8"/>`;
          const px = ([c, r]) => `${ox + c * s},${oy + r * s}`;
          const mx = ox + 5 * s;
          let extra = '';
          if (showSol) {
            extra = `<polygon points="${px(Af)} ${px(Cf)} ${px(Bf)}" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
              <circle cx="${ox + Ep[0] * s}" cy="${oy + Ep[1] * s}" r="5" fill="#dc2626"/>
              <text x="${ox + Ep[0] * s + 8}" y="${oy + Ep[1] * s + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#dc2626">E&prime;</text>`;
          }
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy + rows * s + 34}" width="290" height="252" aria-label="Transformation grid">
            ${g}
            <line x1="${mx}" y1="${oy}" x2="${mx}" y2="${oy + rows * s}" stroke="#111" stroke-width="2"/>
            <text x="${mx}" y="${oy + rows * s + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Mirror line</text>
            <polygon points="${px(A)} ${px(C)} ${px(B)}" fill="rgba(0,0,0,0.04)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + A[0] * s - 4}" y="${oy + A[1] * s - 5}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
            <text x="${ox + C[0] * s - 5}" y="${oy + C[1] * s + 13}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
            <text x="${ox + B[0] * s + 5}" y="${oy + B[1] * s + 13}" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
            <polygon points="${px(D)} ${px(E)} ${px(F)}" fill="rgba(0,0,0,0.04)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + D[0] * s + 4}" y="${oy + D[1] * s - 5}" font-family="Times New Roman, serif" font-size="13" font-weight="700">D</text>
            <text x="${ox + E[0] * s + 5}" y="${oy + E[1] * s + 13}" font-family="Times New Roman, serif" font-size="13" font-weight="700">E</text>
            <text x="${ox + F[0] * s - 4}" y="${oy + F[1] * s + 13}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">F</text>
            ${extra}
          </svg>`;
        };

        const parts = [];
        const rxParts = [];
        if (sx < 0) { parts.push(`${-sx} unit${-sx > 1 ? 's' : ''} to the left`); rxParts.push(`${-sx}.*left`); }
        if (sx > 0) { parts.push(`${sx} unit${sx > 1 ? 's' : ''} to the right`); rxParts.push(`${sx}.*right`); }
        if (sy > 0) { parts.push(`${sy} unit${sy > 1 ? 's' : ''} down`); rxParts.push(`${sy}.*down`); }
        if (sy < 0) { parts.push(`${-sy} unit${-sy > 1 ? 's' : ''} up`); rxParts.push(`${-sy}.*up`); }
        const desc = `Slide ${parts.join(' and ')}`;
        const rx = new RegExp(`(slide|translat|shift|move).*${rxParts.join('.*')}|${rxParts.join('.*')}`, 'i');

        return {
          promptHtml: `<p class="q-text">The diagram below shows triangle ABC and its image DEF after two movements.</p>`,
          diagramHtml: drawGrid(false) + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> The first movement of triangle ABC is a flip about the mirror line. Describe fully the second movement. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> Triangle DEF makes a quarter turn about Point F in a${rotDir === 'anticlockwise' ? 'n' : ''} ${rotDir} direction. On the diagram, mark the new position of E. <i>(1 mark — check against solution diagram.)</i></p>`,
          answer: { a: [rx], b: null },
          sampleText: { a: desc },
          solutionHtml: `<b>(a) ${desc}</b> (translation ${parts.join(' and ')}).<br><b>(b) New position E&prime;:</b> Rotating FE (${Math.abs(vx)} units right of F) by 90&deg; ${rotDir} about F places <b>E&prime;</b> ${Math.abs(vx)} units ${rotDir === 'clockwise' ? 'directly below' : 'directly above'} F (marked in red).<div style="margin-top:6px;">${drawGrid(true)}</div>`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 111],
      variants: [
        // [givenPts, solClosePts, propertyText, shapeName]
        [[[4,2],[1,5],[5,5]], [[4,2],[7,2],[5,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[3,1],[1,4],[6,4]], [[3,1],[6,1],[6,4]], 'only one pair of parallel lines', 'trapezium'],
        [[[2,2],[2,5],[7,5]], [[2,2],[5,2],[7,5]], 'only one pair of parallel lines', 'right-angled trapezium'],
        [[[3,2],[1,5],[6,5]], [[3,2],[8,2],[6,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[2,1],[2,5],[7,5]], [[2,1],[7,1],[7,5]], 'four right angles and two pairs of parallel lines', 'rectangle'],
        [[[4,1],[2,3],[4,5]], [[4,1],[6,3],[4,5]], 'four equal sides and two pairs of parallel lines', 'rhombus'],
        [[[4,1],[2,2],[4,5]], [[4,1],[6,2],[4,5]], 'two pairs of adjacent equal sides and one line of symmetry', 'kite'],
        [[[3,2],[1,5],[8,5]], [[3,2],[6,2],[8,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[2,2],[4,5],[8,5]], [[2,2],[6,2],[8,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[3,1],[3,5],[7,5]], [[3,1],[7,1],[7,5]], 'four equal sides and four right angles', 'square'],
        [[[4,2],[2,5],[7,5]], [[4,2],[6,2],[7,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[5,1],[2,3],[5,5]], [[5,1],[8,3],[5,5]], 'four equal sides', 'rhombus'],
        [[[2,2],[1,5],[6,5]], [[2,2],[7,2],[6,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[3,2],[2,5],[7,5]], [[3,2],[8,2],[7,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[5,1],[3,2],[5,5]], [[5,1],[7,2],[5,5]], 'two pairs of adjacent equal sides and no parallel lines', 'kite'],
        [[[2,1],[1,4],[7,4]], [[2,1],[5,1],[7,4]], 'only one pair of parallel lines', 'trapezium'],
        // Drills 16–60
        [[[3,1],[1,5],[7,5]],[[3,1],[6,1],[7,5]],"only one pair of parallel lines","trapezium"],
        [[[4,1],[1,4],[8,4]],[[4,1],[7,1],[8,4]],"only one pair of parallel lines","trapezium"],
        [[[2,2],[1,6],[8,6]],[[2,2],[6,2],[8,6]],"only one pair of parallel lines","trapezium"],
        [[[3,1],[2,5],[9,5]],[[3,1],[7,1],[9,5]],"only one pair of parallel lines","trapezium"],
        [[[4,1],[2,5],[8,5]],[[4,1],[6,1],[8,5]],"only one pair of parallel lines and one line of symmetry","isosceles trapezium"],
        [[[3,2],[1,5],[9,5]],[[3,2],[7,2],[9,5]],"only one pair of parallel lines and one line of symmetry","isosceles trapezium"],
        [[[4,1],[2,4],[9,4]],[[4,1],[7,1],[9,4]],"only one pair of parallel lines and one line of symmetry","isosceles trapezium"],
        [[[3,1],[1,5],[8,5]],[[3,1],[6,1],[8,5]],"only one pair of parallel lines and one line of symmetry","isosceles trapezium"],
        [[[4,2],[2,6],[9,6]],[[4,2],[7,2],[9,6]],"only one pair of parallel lines and one line of symmetry","isosceles trapezium"],
        [[[2,1],[2,5],[8,5]],[[2,1],[6,1],[8,5]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[1,1],[1,4],[7,4]],[[1,1],[4,1],[7,4]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[3,1],[3,5],[9,5]],[[3,1],[7,1],[9,5]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[2,2],[2,6],[8,6]],[[2,2],[5,2],[8,6]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[1,2],[1,5],[6,5]],[[1,2],[4,2],[6,5]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[3,2],[3,6],[9,6]],[[3,2],[6,2],[9,6]],"only one pair of parallel lines and two right angles","right-angled trapezium"],
        [[[3,1],[1,4],[6,4]],[[3,1],[8,1],[6,4]],"two pairs of parallel lines and opposite sides equal","parallelogram"],
        [[[4,1],[2,5],[7,5]],[[4,1],[9,1],[7,5]],"two pairs of parallel lines and opposite sides equal","parallelogram"],
        [[[2,1],[1,4],[7,4]],[[2,1],[8,1],[7,4]],"two pairs of parallel lines","parallelogram"],
        [[[3,1],[1,5],[6,5]],[[3,1],[8,1],[6,5]],"two pairs of parallel lines","parallelogram"],
        [[[2,2],[4,6],[9,6]],[[2,2],[7,2],[9,6]],"two pairs of parallel lines and opposite angles equal","parallelogram"],
        [[[1,1],[3,5],[8,5]],[[1,1],[6,1],[8,5]],"two pairs of parallel lines and opposite angles equal","parallelogram"],
        [[[4,2],[2,5],[8,5]],[[4,2],[10,2],[8,5]],"two pairs of parallel lines","parallelogram"],
        [[[1,1],[1,5],[8,5]],[[1,1],[8,1],[8,5]],"four right angles and two pairs of parallel lines","rectangle"],
        [[[2,1],[2,4],[9,4]],[[2,1],[9,1],[9,4]],"four right angles and opposite sides equal","rectangle"],
        [[[1,2],[1,5],[7,5]],[[1,2],[7,2],[7,5]],"four right angles and two lines of symmetry","rectangle"],
        [[[3,1],[3,5],[9,5]],[[3,1],[9,1],[9,5]],"four right angles and two pairs of parallel lines","rectangle"],
        [[[2,2],[2,6],[9,6]],[[2,2],[9,2],[9,6]],"four right angles and opposite sides equal","rectangle"],
        [[[3,1],[3,4],[8,4]],[[3,1],[8,1],[8,4]],"four right angles and two pairs of parallel lines","rectangle"],
        [[[2,1],[2,5],[6,5]],[[2,1],[6,1],[6,5]],"four equal sides and four right angles","square"],
        [[[4,1],[4,5],[8,5]],[[4,1],[8,1],[8,5]],"four equal sides and four right angles","square"],
        [[[3,2],[3,5],[6,5]],[[3,2],[6,2],[6,5]],"four equal sides and four lines of symmetry","square"],
        [[[5,1],[5,4],[8,4]],[[5,1],[8,1],[8,4]],"four equal sides and four right angles","square"],
        [[[2,2],[2,6],[6,6]],[[2,2],[6,2],[6,6]],"four equal sides and four right angles","square"],
        [[[5,1],[3,3],[5,5]],[[5,1],[7,3],[5,5]],"four equal sides and four right angles","square"],
        [[[4,0],[2,3],[4,6]],[[4,0],[6,3],[4,6]],"four equal sides and two pairs of parallel lines","rhombus"],
        [[[6,0],[4,3],[6,6]],[[6,0],[8,3],[6,6]],"four equal sides and two lines of symmetry","rhombus"],
        [[[5,1],[1,3],[5,5]],[[5,1],[9,3],[5,5]],"four equal sides and two pairs of parallel lines","rhombus"],
        [[[4,2],[1,3],[4,4]],[[4,2],[7,3],[4,4]],"four equal sides and opposite angles equal","rhombus"],
        [[[5,2],[2,3],[5,4]],[[5,2],[8,3],[5,4]],"four equal sides and two lines of symmetry","rhombus"],
        [[[4,1],[1,5],[6,5]],[[4,1],[9,1],[6,5]],"four equal sides and two pairs of parallel lines","rhombus"],
        [[[5,0],[3,2],[5,6]],[[5,0],[7,2],[5,6]],"two pairs of adjacent equal sides and one line of symmetry","kite"],
        [[[4,0],[2,2],[4,6]],[[4,0],[6,2],[4,6]],"two pairs of adjacent equal sides and no parallel lines","kite"],
        [[[6,1],[4,2],[6,5]],[[6,1],[8,2],[6,5]],"two pairs of adjacent equal sides and one line of symmetry","kite"],
        [[[5,0],[2,2],[5,6]],[[5,0],[8,2],[5,6]],"two pairs of adjacent equal sides and no parallel lines","kite"],
        [[[5,1],[2,2],[5,5]],[[5,1],[8,2],[5,5]],"two pairs of adjacent equal sides and one line of symmetry","kite"],
      ],
      render([given, sol, prop, shapeName]) {
        const cols = 10, rows = 6, s = 26, ox = 12, oy = 12;
        const draw = (withSol) => {
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#94a3b8" stroke-width="0.9"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#94a3b8" stroke-width="0.9"/>`;
          const pts = (arr) => arr.map(([c, r]) => `${ox + c * s},${oy + r * s}`).join(' ');
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="284" height="180" aria-label="Incomplete quadrilateral grid">
            ${g}
            <polyline points="${pts(given)}" fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>
            ${withSol ? `<polyline points="${pts(sol)}" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5,3" stroke-linejoin="round"/>` : ''}
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">There is an incomplete quadrilateral on the grid below.</p>`,
          diagramHtml: draw(false) + `<p class="q-text" style="margin-top:6px;">The quadrilateral has ${prop}. Complete the shape. <i>(Name the completed shape and describe where to draw the remaining two sides, then check the solution.)</i></p>`,
          answer: null,
          solutionHtml: `<b>Answer: ${shapeName.charAt(0).toUpperCase() + shapeName.slice(1)}</b> — Draw the missing sides (green dashed lines) so the completed 4-sided figure has ${prop}.<div style="margin-top:6px;">${draw(true)}</div>`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Type of triangle' },
        { key: 'b', label: '(b) Line of symmetry (self-check)' },
        { key: 'c', label: '(c) Completed polygon (self-check)' },
      ],
      syllabusObj: [115, 124],
      variants: [
        // [studentName, sideProp, triType, acceptedList, polySides, polyName, symDesc]
        ['Tia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon (regular hexagon)', 'vertical line down the exact centre of the 3-triangle trapezium'],
        ['Maya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line through the midpoint of the top and bottom parallel sides'],
        ['Sasha', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line passing through the centre of the middle inverted triangle'],
        ['Nadia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line of symmetry dividing the trapezium into two identical halves'],
        ['Kaya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line through the middle vertex of the bottom edge'],
        ['Alana', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical mirror line right down the centre'],
        ['Talia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line bisecting the top and base edges'],
        ['Priya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical centre line cutting the middle triangle in half'],
        ['Celine', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line through the midpoint of the base'],
        ['Zoe', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line dividing the 3-triangle shape symmetrically'],
        ['Amara', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical axis down the middle of the trapezium'],
        ['Sonia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line passing through the centre of the trapezium'],
        ['Chloe', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical mirror line splitting the shape into left and right halves'],
        ['Leah', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line down the exact centre'],
        ['Shania', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical centre line of symmetry'],
        ['Mala', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line bisecting the shape'],
        // Drills 16–60
        ["Sonia","three equal sides of 4 cm","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","vertical line down the exact centre of the 3-triangle shape",{"kind":"hex","orient":"bottom","initCount":3,"addCount":3}],
        ["Jaden","three equal sides of 5 cm","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular six-sided polygon (regular hexagon)","horizontal line through the centre of the 3-triangle shape",{"kind":"hex","orient":"left","initCount":3,"addCount":3}],
        ["Tessa","three equal sides of 6 cm","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","horizontal line passing through the middle of the shape",{"kind":"hex","orient":"right","initCount":3,"addCount":3}],
        ["Kieran","three equal angles of 60°","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","vertical line bisecting the top and bottom edges",{"kind":"hex","orient":"bottom","initCount":3,"addCount":3}],
        ["Shania","three equal sides and three 60° angles","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular six-sided polygon","horizontal axis bisecting the left and right edges",{"kind":"hex","orient":"left","initCount":3,"addCount":3}],
        ["Rishi","all three sides equal in length (7 cm)","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","horizontal mirror line through the middle vertex",{"kind":"hex","orient":"right","initCount":3,"addCount":3}],
        ["Mala","three equal sides of 8 cm","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","vertical mirror line dividing the trapezium in half",{"kind":"hex","orient":"top","initCount":3,"addCount":3}],
        ["Brandon","three equal angles of 60° and equal sides","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular six-sided polygon (regular hexagon)","vertical line through the exact centre",{"kind":"hex","orient":"bottom","initCount":3,"addCount":3}],
        ["Chloe","three equal sides of 9 cm","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular hexagon","horizontal line dividing the 3 triangles into two equal halves",{"kind":"hex","orient":"left","initCount":3,"addCount":3}],
        ["Akeem","all three sides equal (3 cm each)","Equilateral triangle",["equilateral","equilateral triangle"],6,"regular six-sided polygon","horizontal centre line of symmetry",{"kind":"hex","orient":"right","initCount":3,"addCount":3}],
        ["Leah","two equal sides and one right angle (90°)","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical line down the centre through the top vertex",{"kind":"sq","orient":"top","initCount":2,"addCount":2}],
        ["Noah","two equal sides meeting at a 90° angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical line down the centre through the bottom vertex",{"kind":"sq","orient":"bottom","initCount":2,"addCount":2}],
        ["Tricia","angles of 45°, 45° and 90°","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","horizontal line through the leftmost vertex and centre",{"kind":"sq","orient":"left","initCount":2,"addCount":2}],
        ["Ethan","two equal sides of 5 cm and a right angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","horizontal line through the rightmost vertex and centre",{"kind":"sq","orient":"right","initCount":2,"addCount":2}],
        ["Kavita","two equal legs of 6 cm forming a right angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical mirror line splitting the two triangles symmetrically",{"kind":"sq","orient":"top","initCount":2,"addCount":2}],
        ["Malik","one right angle and two equal 45° angles","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical centre line dividing the shape into identical left and right halves",{"kind":"sq","orient":"bottom","initCount":2,"addCount":2}],
        ["Nisha","two equal sides of 8 cm and a 90° angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","horizontal axis splitting the shape into top and bottom halves",{"kind":"sq","orient":"left","initCount":2,"addCount":2}],
        ["Nolan","two equal sides of 7 cm and one 90° angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","horizontal mirror line bisecting the shape",{"kind":"sq","orient":"right","initCount":2,"addCount":2}],
        ["Tasha","two equal 45° angles and one 90° angle","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical symmetry axis through the centre",{"kind":"sq","orient":"top","initCount":2,"addCount":2}],
        ["Jared","two equal sides of 4 cm meeting at 90°","Right-angled isosceles triangle",["right-angled isosceles","right-angled isosceles triangle","isosceles right-angled","isosceles right-angled triangle","isosceles","isosceles triangle","right-angled","right-angled triangle"],4,"square","vertical line passing through the shared edge of the two triangles",{"kind":"sq","orient":"bottom","initCount":2,"addCount":2}],
        ["Anjali","two equal sides and a 45° angle between them","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon (regular eight-sided polygon)","vertical line down the exact centre of the 4-triangle shape",{"kind":"oct","orient":"top","initCount":4,"addCount":4}],
        ["Suresh","two equal sides of 6 cm and a 45° apex angle","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","vertical line through the middle of the 4-triangle half-octagon",{"kind":"oct","orient":"bottom","initCount":4,"addCount":4}],
        ["Serena","two equal sides of 5 cm and two equal base angles","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular eight-sided polygon (regular octagon)","horizontal line passing through the centre of the 4-triangle shape",{"kind":"oct","orient":"left","initCount":4,"addCount":4}],
        ["Vinesh","only two sides equal in length (7 cm each)","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","horizontal axis bisecting the 4-triangle shape",{"kind":"oct","orient":"right","initCount":4,"addCount":4}],
        ["Reanna","two equal sides and two equal angles of 67.5°","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","vertical mirror line dividing the 4 triangles into 2 on each side",{"kind":"oct","orient":"top","initCount":4,"addCount":4}],
        ["Kiran","two equal sides of 8 cm and a 45° angle between them","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular eight-sided polygon","vertical line splitting the lower half-octagon into two equal halves",{"kind":"oct","orient":"bottom","initCount":4,"addCount":4}],
        ["Mikayla","two equal sides of 9 cm and two equal base angles","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","horizontal line separating the top 2 and bottom 2 triangles",{"kind":"oct","orient":"left","initCount":4,"addCount":4}],
        ["Micah","exactly two equal sides of 4 cm each","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","horizontal mirror line passing through the centre",{"kind":"oct","orient":"right","initCount":4,"addCount":4}],
        ["Brianna","two equal sides of 10 cm and a 45° apex angle","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular eight-sided polygon (regular octagon)","vertical line through the centre vertex",{"kind":"oct","orient":"top","initCount":4,"addCount":4}],
        ["Zion","two equal sides and a 45° angle at the centre","Isosceles triangle",["isosceles","isosceles triangle"],8,"regular octagon","vertical centre line dividing the shape evenly",{"kind":"oct","orient":"bottom","initCount":4,"addCount":4}],
        ["Hannah","three unequal sides (3 cm, 4 cm, 5 cm) and one right angle","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","vertical line along the shared edge of the 2 triangles",{"kind":"rhomb","orient":"top","initCount":2,"addCount":2}],
        ["Gideon","sides of 6 cm, 8 cm and 10 cm with one 90° angle","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","vertical line through the centre and bottom vertex",{"kind":"rhomb","orient":"bottom","initCount":2,"addCount":2}],
        ["Kira","three different side lengths (5 cm, 12 cm, 13 cm) and one right angle","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","horizontal line along the shared edge of the 2 triangles",{"kind":"rhomb","orient":"left","initCount":2,"addCount":2}],
        ["Simeon","one right angle and three unequal sides","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","horizontal mirror line passing through the centre",{"kind":"rhomb","orient":"right","initCount":2,"addCount":2}],
        ["Ariana","angles of 30°, 60° and 90° with three different side lengths","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","vertical mirror line splitting the top half of the rhombus",{"kind":"rhomb","orient":"top","initCount":2,"addCount":2}],
        ["Aaron","one 90° angle and sides of different lengths (9 cm, 12 cm, 15 cm)","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","vertical axis along the middle vertical edge",{"kind":"rhomb","orient":"bottom","initCount":2,"addCount":2}],
        ["Zara","angles of 35°, 55° and 90°","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","horizontal line dividing the left half of the rhombus evenly",{"kind":"rhomb","orient":"left","initCount":2,"addCount":2}],
        ["Lester","one right angle and no equal sides","Right-angled scalene triangle",["right-angled scalene","right-angled scalene triangle","right-angled","right-angled triangle","scalene","scalene triangle"],4,"rhombus","horizontal line splitting the right half of the rhombus symmetrically",{"kind":"rhomb","orient":"right","initCount":2,"addCount":2}],
        ["Nicole","two equal sides and a 36° angle between them","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular decagon (regular ten-sided polygon)","vertical line down the exact centre of the 5-triangle shape",{"kind":"dec","orient":"top","initCount":5,"addCount":5}],
        ["Keshore","two equal sides of 6 cm and a 36° apex angle","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular decagon","vertical line through the middle of the 5-triangle shape",{"kind":"dec","orient":"bottom","initCount":5,"addCount":5}],
        ["Simone","two equal sides and two equal angles of 72°","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular ten-sided polygon (regular decagon)","horizontal line passing through the centre of the 5 triangles",{"kind":"dec","orient":"left","initCount":5,"addCount":5}],
        ["Dillon","two equal sides of 7 cm and angles of 72°, 72°, 36°","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular decagon","horizontal axis bisecting the 5-triangle half-decagon",{"kind":"dec","orient":"right","initCount":5,"addCount":5}],
        ["Alicia","two equal sides of 5 cm and a 36° angle at the centre","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular ten-sided polygon","vertical centre line splitting the middle triangle in half",{"kind":"dec","orient":"top","initCount":5,"addCount":5}],
        ["Keron","two equal sides of 8 cm and base angles of 72°","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular decagon","vertical mirror line through the centre",{"kind":"dec","orient":"bottom","initCount":5,"addCount":5}],
        ["Shantel","two equal sides and a 36° apex angle","Isosceles triangle",["isosceles","isosceles triangle"],10,"regular decagon","horizontal symmetry line through the middle triangle",{"kind":"dec","orient":"left","initCount":5,"addCount":5}],
      ],
      render([name, sideProp, triType, accepted, polySides, polyName, symDesc, cfg]) {
        const kind = cfg ? cfg.kind : 'hex';
        const orient = cfg ? cfg.orient : 'top';
        const initCount = cfg ? cfg.initCount : 3;
        const addCount = cfg ? cfg.addCount : 3;
        const drawShape = (mode) => {
          const cols = 9, rows = 6, s = 24, ox = 10, oy = 10;
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#cbd5e1" stroke-width="0.9"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#cbd5e1" stroke-width="0.9"/>`;
          const cx = ox + 4.5 * s, cy = oy + (cfg ? 3.0 : 2.5) * s, R = 2 * s;
          const f = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
    
          let verts;
          if (kind === 'rhomb') {
            const rx = 2.6 * s, ry = 1.6 * s;
            verts = [[cx + rx, cy], [cx, cy + ry], [cx - rx, cy], [cx, cy - ry]];
          } else {
            const nSides = kind === 'sq' ? 4 : kind === 'oct' ? 8 : kind === 'dec' ? 10 : 6;
            verts = [];
            for (let k = 0; k < nSides; k++) {
              const deg = (k * 360) / nSides;
              verts.push([cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)]);
            }
          }
          const N = verts.length;
          const half = N / 2;
          const startIdx = orient === 'top' ? half
            : orient === 'bottom' ? 0
            : orient === 'left' ? Math.round(N / 4)
            : Math.round((3 * N) / 4);
          let baseTris = '', compTris = '';
          for (let k = 0; k < half; k++) {
            const i1 = (startIdx + k) % N, i2 = (startIdx + k + 1) % N;
            baseTris += `<polygon points="${f(verts[i1])} ${f(verts[i2])} ${cx},${cy}" fill="${k % 2 === 0 ? '#d1d5db' : '#e5e7eb'}" stroke="#111" stroke-width="1.5"/>`;
          }
          if (mode === 'hex') {
            for (let k = half; k < N; k++) {
              const i1 = (startIdx + k) % N, i2 = (startIdx + k + 1) % N;
              compTris += `<polygon points="${f(verts[i1])} ${f(verts[i2])} ${cx},${cy}" fill="${k % 2 === 0 ? '#bbf7d0' : '#dcfce7'}" stroke="#16a34a" stroke-width="1.6"/>`;
            }
          }
          const isHorizSym = orient === 'left' || orient === 'right';
          const symLine = mode === 'sym'
            ? (isHorizSym
              ? `<line x1="${ox + 4}" y1="${cy}" x2="${ox + cols * s - 4}" y2="${cy}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>`
              : `<line x1="${cx}" y1="${oy + 4}" x2="${cx}" y2="${oy + rows * s - 4}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>`)
            : '';
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="230" height="158" aria-label="${triType} polygon">${g}${baseTris}${compTris}${symLine}</svg>`;
        };
        const reflDir = orient === 'top' ? 'downward across the horizontal base edge'
          : orient === 'bottom' ? 'upward across the horizontal top edge'
          : orient === 'left' ? 'rightward across the vertical edge'
          : 'leftward across the vertical edge';
        return {
          promptHtml: `<p class="q-text">${name} has ${initCount} similar triangles. Each triangle has ${sideProp}.</p>
            <p class="q-text"><b>(a)</b> Name the type of triangle that ${name} has. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> ${name} joins the ${initCount} triangles to form the shape shown below. Draw the line of symmetry on the shape. <i>(1 mark)</i></p>`,
          diagramHtml: drawShape('base') + `<p class="q-text" style="margin-top:6px;"><b>(c)</b> ${name} joins ${addCount} other similar triangles to the shape to form a ${polyName}. Complete the shape. <i>(1 mark — check against solution diagram.)</i></p>`,
          answer: { a: accepted, b: null, c: null },
          solutionHtml: `<b>(a) ${triType}</b> (${sideProp}).<br><b>(b) Line of symmetry:</b> ${symDesc}.<br><b>(c) ${polyName.charAt(0).toUpperCase() + polyName.slice(1)}:</b> Reflect the ${initCount} triangles ${reflDir} to complete the ${polySides}-sided polygon.<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;">${drawShape('sym')}${drawShape('hex')}</div>`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        // [names4, counts4 (index 2 is missing), total]
        [['Karen', 'Atiba', 'Satesh', 'Martin'], [6, 4, 7, 11]],
        [['Priya', 'Devon', 'Kevon', 'Sasha'], [8, 5, 9, 10]],
        [['Talia', 'Marcus', 'Andre', 'Maya'], [7, 6, 8, 9]],
        [['Nadia', 'Liam', 'Rohan', 'Zoe'], [5, 7, 6, 12]],
        [['Kaya', 'Tariq', 'Caleb', 'Alana'], [9, 4, 11, 8]],
        [['Amara', 'Noah', 'Dev', 'Chloe'], [6, 8, 9, 7]],
        [['Sonia', 'Brandon', 'Omari', 'Leah'], [7, 5, 12, 6]],
        [['Tessa', 'Jaden', 'Kieran', 'Mala'], [10, 6, 7, 9]],
        [['Celine', 'Darius', 'Rishi', 'Shania'], [4, 9, 8, 11]],
        [['Anjali', 'Ethan', 'Akeem', 'Serena'], [8, 7, 6, 13]],
        [['Reanna', 'Kobe', 'Tyler', 'Mikayla'], [5, 6, 10, 9]],
        [['Brianna', 'Isaiah', 'Vinesh', 'Hannah'], [11, 5, 7, 9]],
        [['Tricia', 'Dante', 'Simeon', 'Kira'], [6, 7, 9, 12]],
        [['Ariana', 'Malik', 'Nolan', 'Zara'], [8, 4, 13, 7]],
        [['Nicole', 'Gideon', 'Jared', 'Kavita'], [9, 6, 8, 11]],
        [['Simone', 'Aaron', 'Lester', 'Alicia'], [7, 8, 6, 10]],
        // Drills 16–60
        [["Sasha","Kevon","Caleb","Amara"],[4,3,5,6]], [["Nadia","Marcus","Darius","Tessa"],[7,8,12,8]],
        [["Maya","Rohan","Kieran","Mala"],[10,3,7,10]], [["Alana","Liam","Brandon","Leah"],[13,8,14,12]],
        [["Zoe","Omari","Noah","Kavita"],[5,3,9,14]], [["Sonia","Jaden","Malik","Tasha"],[8,8,16,16]],
        [["Shania","Rishi","Jared","Serena"],[11,3,11,7]], [["Chloe","Akeem","Vinesh","Mikayla"],[14,8,6,9]],
        [["Tricia","Ethan","Micah","Hannah"],[6,3,13,11]], [["Nisha","Nolan","Gideon","Ariana"],[9,8,8,13]],
        [["Anjali","Suresh","Aaron","Nicole"],[12,3,15,15]], [["Reanna","Kiran","Keshore","Alicia"],[4,8,10,6]],
        [["Brianna","Zion","Keron","Renee"],[7,3,5,8]], [["Kira","Simeon","Toby","Jenny"],[10,8,12,10]],
        [["Zara","Lester","Dante","Wendy"],[13,3,7,12]], [["Simone","Dillon","Tyler","Yvette"],[5,8,14,14]],
        [["Shantel","Akeel","Adrian","Ria"],[8,3,9,16]], [["Angeni","Marvin","Zane","Aaliyah"],[11,8,16,7]],
        [["Cindy","Kobe","Josiah","Chantel"],[14,3,11,9]], [["Tia","Shane","Dev","Krystal"],[6,8,6,11]],
        [["Karen","Nikhil","Andrew","Camille"],[9,3,13,13]], [["Keisha","Isaiah","Zack","Gabrielle"],[12,8,8,15]],
        [["Sade","Elijah","Satesh","Monique"],[4,3,15,6]], [["Latoya","Ryan","Sunil","Roshni"],[7,8,10,8]],
        [["Giselle","Jamie","Pete","Vashti"],[10,3,5,10]], [["Daniella","Atiba","Toro","Deepa"],[13,8,12,12]],
        [["Kendra","Martin","Richard","Priya"],[5,3,7,14]], [["Nadine","Javed","Devon","Talia"],[8,8,14,16]],
        [["Sharda","Mark","Andre","Kaya"],[11,3,9,7]], [["Meera","Barry","Tariq","Celine"],[14,8,16,9]],
        [["Sasha","Kevon","Caleb","Amara"],[6,3,11,11]], [["Nadia","Marcus","Darius","Tessa"],[9,8,6,13]],
        [["Maya","Rohan","Kieran","Mala"],[12,3,13,15]], [["Alana","Liam","Brandon","Leah"],[4,8,8,6]],
        [["Zoe","Omari","Noah","Kavita"],[7,3,15,8]], [["Sonia","Jaden","Malik","Tasha"],[10,8,10,10]],
        [["Shania","Rishi","Jared","Serena"],[13,3,5,12]], [["Chloe","Akeem","Vinesh","Mikayla"],[5,8,12,14]],
        [["Tricia","Ethan","Micah","Hannah"],[8,3,7,16]], [["Nisha","Nolan","Gideon","Ariana"],[11,8,14,7]],
        [["Anjali","Suresh","Aaron","Nicole"],[14,3,9,9]], [["Reanna","Kiran","Keshore","Alicia"],[6,8,16,11]],
        [["Brianna","Zion","Keron","Renee"],[9,3,11,13]], [["Kira","Simeon","Toby","Jenny"],[12,8,6,15]],
        [["Zara","Lester","Dante","Wendy"],[4,3,13,6]],
      ],
      render([names, counts], S) {
        const total = counts.reduce((a, b) => a + b, 0);
        const ans = counts[2];
        const sumOther = total - ans;
        const rowsHtml = names.map((nm, i) => `
          <tr>
            <td style="text-align:left;padding:5px 10px;">${nm}</td>
            <td style="text-align:left;padding:4px 10px;">${i === 2 ? '&nbsp;' : S.tally(counts[i])}</td>
            <td>${i === 2 ? '&nbsp;' : counts[i]}</td>
          </tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The tally chart below shows the votes obtained by 4 students for the post of class prefect.</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Student</th><th>Tally</th><th>Frequency</th></tr>
              ${rowsHtml}
            </table>
            <p class="q-text" style="margin-top:8px;">If ${total} students voted, complete the tally and frequency for <b>${names[2]}</b>. <i>(Enter ${names[2]}&rsquo;s frequency below.)</i></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> &nbsp; Tally: ${S.tally(ans)} — Other votes = ${counts[0]} + ${counts[1]} + ${counts[3]} = ${sumOther}. ${names[2]}&rsquo;s votes = ${total} &minus; ${sumOther} = <b>${ans}</b>.`,
        };
      },
    },
    // ========================== SECTION III (Q41–Q46, 5 marks each) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'seconds' },
        { key: 'b', label: '(b)', unit: 'seconds' },
        { key: 'c', label: '(c)', unit: 'seconds' },
      ],
      syllabusObj: [188, 88],
      variants: [
        // [runners5, times4 (sum*10 % 4 === 0), marginWonBy, lastYearWin]
        [['Pete', 'Mark', 'Toro', 'Sunil', 'Javed'], [16.5, 17.8, 16.9, 16.8], 0.3, 16.3],
        [['Devon', 'Andre', 'Kyle', 'Rohan', 'Tariq'], [15.4, 16.7, 15.8, 16.1], 0.2, 15.2],
        [['Liam', 'Noah', 'Caleb', 'Ethan', 'Omari'], [14.6, 15.9, 15.2, 15.5], 0.4, 14.5],
        [['Kevon', 'Marcus', 'Darius', 'Zane', 'Jaden'], [17.2, 18.6, 17.8, 17.6], 0.3, 17.0],
        [['Suresh', 'Kiran', 'Vinesh', 'Rishi', 'Nikhil'], [16.1, 17.5, 16.4, 16.8], 0.2, 16.0],
        [['Aaron', 'Brandon', 'Shane', 'Tyler', 'Dylan'], [15.8, 17.2, 16.3, 16.7], 0.5, 15.6],
        [['Micah', 'Zion', 'Josiah', 'Elijah', 'Isaiah'], [18.1, 19.4, 18.6, 18.7], 0.3, 17.9],
        [['Kobe', 'Dante', 'Malik', 'Nolan', 'Jared'], [14.8, 16.2, 15.4, 15.6], 0.2, 14.7],
        [['Akeem', 'Lester', 'Keshore', 'Richard', 'Satesh'], [16.6, 18.1, 17.2, 17.3], 0.4, 16.4],
        [['Gideon', 'Simeon', 'Martin', 'Atiba', 'Zack'], [15.2, 16.8, 15.9, 16.1], 0.3, 15.0],
        [['Toby', 'Marvin', 'Dillon', 'Keron', 'Akeel'], [17.5, 18.9, 18.0, 18.4], 0.2, 17.4],
        [['Ryan', 'Andrew', 'Paul', 'Jamie', 'David'], [13.9, 15.3, 14.4, 14.8], 0.3, 13.8],
        [['Carlos', 'Miguel', 'Diego', 'Mateo', 'Lucas'], [16.3, 17.6, 16.8, 16.9], 0.4, 16.1],
        [['Jason', 'Kevin', 'Brian', 'Justin', 'Chris'], [15.5, 16.9, 16.1, 16.3], 0.2, 15.4],
        [['Sean', 'Troy', 'Wayne', 'Nigel', 'Brent'], [17.4, 18.7, 17.9, 18.0], 0.3, 17.2],
        [['Joel', 'Adam', 'Luke', 'Mark', 'Peter'], [14.2, 15.6, 14.7, 15.1], 0.2, 14.0],
        // Drills 16–60
        [["Kevon","Devon","Marcus","Andre","Rohan"],[13.6,14.7,13.9,13.8],0.2,13.5],
        [["Tariq","Liam","Caleb","Omari","Darius"],[14.3,15.5,14.8,15],0.3,14.2],
        [["Jaden","Kieran","Rishi","Brandon","Akeem"],[15,16.3,15.7,15.8],0.4,14.9],
        [["Noah","Ethan","Malik","Nolan","Jared"],[15.7,17.1,16,16.4],0.5,15.6],
        [["Suresh","Vinesh","Kiran","Micah","Zion"],[16.4,17.9,16.9,17.2],0.2,16.3],
        [["Gideon","Simeon","Aaron","Lester","Keshore"],[17.1,18.7,17.8,17.6],0.3,17],
        [["Dillon","Keron","Akeel","Toby","Marvin"],[17.8,19.5,18.1,18.6],0.4,17.7],
        [["Dante","Kobe","Tyler","Shane","Adrian"],[13.7,15.5,14.2,14.2],0.5,13.6],
        [["Nikhil","Zane","Isaiah","Josiah","Elijah"],[14.4,15.5,15.1,15],0.2,14.3],
        [["Dev","Ryan","Andrew","Jamie","Zack"],[15.1,16.3,15.4,16],0.3,15],
        [["Atiba","Satesh","Martin","Sunil","Javed"],[15.8,17.1,16.3,16.4],0.4,15.7],
        [["Pete","Mark","Toro","Barry","Richard"],[16.5,17.9,17.2,17.2],0.5,16.4],
        [["Kevon","Devon","Marcus","Andre","Rohan"],[17.2,18.7,17.5,17.8],0.2,17.1],
        [["Tariq","Liam","Caleb","Omari","Darius"],[17.9,19.5,18.4,18.6],0.3,17.8],
        [["Jaden","Kieran","Rishi","Brandon","Akeem"],[13.8,15.5,14.5,14.2],0.4,13.7],
        [["Noah","Ethan","Malik","Nolan","Jared"],[14.5,16.3,14.8,15.2],0.5,14.4],
        [["Suresh","Vinesh","Kiran","Micah","Zion"],[15.2,16.3,15.7,16],0.2,15.1],
        [["Gideon","Simeon","Aaron","Lester","Keshore"],[15.9,17.1,16.6,16.4],0.3,15.8],
        [["Dillon","Keron","Akeel","Toby","Marvin"],[16.6,17.9,16.9,17.4],0.4,16.5],
        [["Dante","Kobe","Tyler","Shane","Adrian"],[17.3,18.7,17.8,17.8],0.5,17.2],
        [["Nikhil","Zane","Isaiah","Josiah","Elijah"],[18,19.5,18.7,18.6],0.2,17.9],
        [["Dev","Ryan","Andrew","Jamie","Zack"],[13.9,15.5,14.2,14.4],0.3,13.8],
        [["Atiba","Satesh","Martin","Sunil","Javed"],[14.6,16.3,15.1,15.2],0.4,14.5],
        [["Pete","Mark","Toro","Barry","Richard"],[15.3,17.1,16,16.4],0.5,15.2],
        [["Kevon","Devon","Marcus","Andre","Rohan"],[16,17.1,16.3,16.6],0.2,15.9],
        [["Tariq","Liam","Caleb","Omari","Darius"],[16.7,17.9,17.2,17.4],0.3,16.6],
        [["Jaden","Kieran","Rishi","Brandon","Akeem"],[17.4,18.7,18.1,17.8],0.4,17.3],
        [["Noah","Ethan","Malik","Nolan","Jared"],[18.1,19.5,18.4,18.8],0.5,18],
        [["Suresh","Vinesh","Kiran","Micah","Zion"],[14,15.5,14.5,14.4],0.2,13.9],
        [["Gideon","Simeon","Aaron","Lester","Keshore"],[14.7,16.3,15.4,15.2],0.3,14.6],
        [["Dillon","Keron","Akeel","Toby","Marvin"],[15.4,17.1,15.7,16.2],0.4,15.3],
        [["Dante","Kobe","Tyler","Shane","Adrian"],[16.1,17.9,16.6,16.6],0.5,16],
        [["Nikhil","Zane","Isaiah","Josiah","Elijah"],[16.8,17.9,17.5,17.8],0.2,16.7],
        [["Dev","Ryan","Andrew","Jamie","Zack"],[17.5,18.7,17.8,18],0.3,17.4],
        [["Atiba","Satesh","Martin","Sunil","Javed"],[18.2,19.5,18.7,18.8],0.4,18.1],
        [["Pete","Mark","Toro","Barry","Richard"],[14.1,15.5,14.8,14.4],0.5,14],
        [["Kevon","Devon","Marcus","Andre","Rohan"],[14.8,16.3,15.1,15.4],0.2,14.7],
        [["Tariq","Liam","Caleb","Omari","Darius"],[15.5,17.1,16,16.6],0.3,15.4],
        [["Jaden","Kieran","Rishi","Brandon","Akeem"],[16.2,17.9,16.9,16.6],0.4,16.1],
        [["Noah","Ethan","Malik","Nolan","Jared"],[16.9,18.7,17.2,17.6],0.5,16.8],
        [["Suresh","Vinesh","Kiran","Micah","Zion"],[17.6,18.7,18.1,18],0.2,17.5],
        [["Gideon","Simeon","Aaron","Lester","Keshore"],[18.3,19.5,19,19.2],0.3,18.2],
        [["Dillon","Keron","Akeel","Toby","Marvin"],[14.2,15.5,14.5,14.6],0.4,14.1],
        [["Dante","Kobe","Tyler","Shane","Adrian"],[14.9,16.3,15.4,15.4],0.5,14.8],
        [["Nikhil","Zane","Isaiah","Josiah","Elijah"],[15.6,17.1,16.3,16.6],0.2,15.5],
      ],
      render([names, times, margin, lastYr]) {
        const sum = Number(times.reduce((a, b) => a + b, 0).toFixed(1));
        const avg = Number((sum / 4).toFixed(1));
        const fastest = Math.min(...times);
        const winTime = Number((fastest - margin).toFixed(1));
        const targetBeat = Number((lastYr - 0.1).toFixed(1));
        const improve = Number((times[1] - targetBeat).toFixed(1));
        const rows = names.map((nm, i) => `<tr><td style="text-align:left;padding:5px 10px;">${nm}</td><td>${i < 4 ? times[i].toFixed(1) : '&nbsp;'}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">Five runners competed in a race on sports day. The table below shows the times recorded for 4 runners.</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Runner</th><th>Time (seconds)</th></tr>
              ${rows}
            </table>
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the average running time for the FOUR given runners. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> ${names[4]} won the race by ${margin.toFixed(1)} seconds. What was ${names[4]}&rsquo;s winning time? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> The winning time in last year&rsquo;s race was ${lastYr.toFixed(1)} seconds. What is the least amount of time by which ${names[1]} must improve to beat last year&rsquo;s winning time? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: avg, b: winTime, c: improve },
          solutionHtml: `<b>(a) ${avg.toFixed(1)} seconds</b> — (${times.map((t) => t.toFixed(1)).join(' + ')}) &divide; 4 = ${sum.toFixed(1)} &divide; 4 = <b>${avg.toFixed(1)} s</b>.<br><b>(b) ${winTime.toFixed(1)} seconds</b> — Fastest given runner ran ${fastest.toFixed(1)} s; winning time = ${fastest.toFixed(1)} &minus; ${margin.toFixed(1)} = <b>${winTime.toFixed(1)} s</b>.<br><b>(c) ${improve.toFixed(1)} seconds</b> — To beat ${lastYr.toFixed(1)} s (recorded to tenths of a second), ${names[1]} needs at most ${targetBeat.toFixed(1)} s. Improvement = ${times[1].toFixed(1)} &minus; ${targetBeat.toFixed(1)} = <b>${improve.toFixed(1)} s</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'oranges' },
        { key: 'b', label: '(b)', unit: 'oranges' },
        { key: 'c', label: '(c)', unit: 'boxes' },
      ],
      syllabusObj: [99, 29],
      variants: [
        // [totalFruits, mult, greenN, greenD, boxCap]
        [450, 2, 2, 3, 24], [360, 2, 3, 4, 25], [540, 2, 2, 3, 35], [480, 3, 3, 4, 25],
        [600, 2, 3, 5, 30], [420, 2, 5, 7, 25], [300, 2, 3, 5, 16], [520, 3, 3, 5, 24],
        [450, 2, 4, 5, 28], [630, 2, 4, 7, 32], [390, 2, 3, 5, 24], [560, 3, 3, 7, 25],
        [480, 2, 3, 4, 30], [330, 2, 4, 5, 18], [510, 2, 2, 5, 24], [400, 3, 3, 4, 28],
        // Drills 16–60
        [270,2,1,3,18], [315,2,1,3,24], [360,2,1,3,28], [405,2,1,3,35],
        [270,2,2,3,18], [315,2,2,3,24], [360,2,2,3,28], [405,2,2,3,35],
        [240,2,1,4,18], [300,2,1,4,24], [360,2,1,4,28], [480,2,1,4,18],
        [240,2,3,4,28], [300,2,3,4,35], [360,2,3,4,18], [420,2,3,4,24],
        [480,2,3,4,28], [540,2,3,4,35], [300,2,2,5,18], [375,2,2,5,24],
        [450,2,2,5,28], [600,2,2,5,18], [675,2,2,5,24], [300,2,3,5,28],
        [375,2,3,5,35], [450,2,3,5,18], [525,2,3,5,24], [600,2,3,5,28],
        [675,2,3,5,35], [300,2,4,5,18], [375,2,4,5,24], [600,2,4,5,18],
        [675,2,4,5,24], [270,2,5,6,28], [360,2,5,6,35], [450,2,5,6,18],
        [720,2,5,6,35], [810,2,5,6,18], [315,2,2,7,24], [630,2,2,7,18],
        [735,2,2,7,24], [420,2,3,7,18], [525,2,3,7,24], [840,2,3,7,18],
        [315,2,4,7,24],
      ],
      render([total, mult, gn, gd, cap], S) {
        const oranges = total / (mult + 1);
        const mangoes = oranges * mult;
        const ripe = (oranges * (gd - gn)) / gd;
        const fullBoxes = Math.floor(mangoes / cap);
        const rem = mangoes % cap;
        const boxes = Math.ceil(mangoes / cap);
        const multWord = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">There are ${total} mangoes and oranges in a fruit stall. There are ${multWord} as many mangoes as there are oranges.</p>
            <p class="q-text"><b>(a)</b> How many oranges are in the stall? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> ${S.frac(gn, gd)} of the oranges are green and the others are ripe. How many oranges are ripe? <i>(2 marks)</i></p>
            <p class="q-text"><b>(c)</b> A box can hold ${cap} mangoes. How many boxes are needed to pack ALL the mangoes? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: oranges, b: ripe, c: boxes },
          solutionHtml: `<b>(a) ${oranges} oranges</b> — Total parts = 1 + ${mult} = ${mult + 1}. Oranges = ${total} &divide; ${mult + 1} = <b>${oranges}</b> (Mangoes = ${mangoes}).<br><b>(b) ${ripe} oranges</b> — Fraction ripe = ${S.frac(gd - gn, gd)}. Ripe oranges = ${S.frac(gd - gn, gd)} &times; ${oranges} = <b>${ripe}</b>.<br><b>(c) ${boxes} boxes</b> — ${mangoes} &divide; ${cap} = ${fullBoxes}${rem ? ` remainder ${rem}, so 1 extra box is needed: ${fullBoxes} + 1 = <b>${boxes} boxes</b>` : ` = <b>${boxes} boxes</b>`}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
        { key: 'c', label: '(c)', prefix: '$' },
        { key: 'd', label: '(d)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        // [buyer, item, markedPrice, discPct, vatW, vatN, vatD]
        ['Mrs Brown', 'stove', 4000, 20, 12, 1, 2],
        ['Mr Singh', 'stove', 5000, 20, 12, 1, 2],
        ['Ms Peters', 'stove', 6000, 20, 12, 1, 2],
        ['Mrs Ali', 'stove', 4800, 25, 12, 1, 2],
        ['Mr Thomas', 'stove', 3200, 25, 12, 1, 2],
        ['Mrs Clarke', 'stove', 4000, 10, 12, 1, 2],
        ['Mr Lewis', 'stove', 6400, 25, 12, 1, 2],
        ['Mrs Joseph', 'stove', 5600, 25, 12, 1, 2],
        ['Mr Baptiste', 'stove', 4500, 20, 10, 0, 1],
        ['Ms Maharaj', 'stove', 3600, 25, 10, 0, 1],
        ['Mrs Williams', 'stove', 8000, 20, 12, 1, 2],
        ['Mr Mohammed', 'stove', 7000, 20, 12, 1, 2],
        ['Mrs Gomez', 'stove', 4000, 15, 10, 0, 1],
        ['Mr Charles', 'stove', 3000, 20, 12, 1, 2],
        ['Ms Pierre', 'stove', 7200, 25, 12, 1, 2],
        ['Mr Ramkissoon', 'stove', 5000, 10, 10, 0, 1],
        // Drills 16–60
        ["Mrs Persad","stove",3200,10,12,1,2], ["Mr Seepersad","stove",3200,15,10,0,1],
        ["Ms Francois","stove",3200,20,15,0,1], ["Mr Noel","stove",3200,25,12,1,2],
        ["Mrs Richards","stove",3200,30,10,0,1], ["Mr Samuel","stove",3600,10,15,0,1],
        ["Mr Boodoo","stove",3600,20,10,0,1], ["Mrs Rampersad","stove",3600,25,15,0,1],
        ["Mr Hosein","stove",3600,30,12,1,2], ["Ms Edwards","stove",4000,10,10,0,1],
        ["Mr James","stove",4000,15,15,0,1], ["Mrs George","stove",4000,20,12,1,2],
        ["Mr Alexander","stove",4000,25,10,0,1], ["Ms Mitchell","stove",4000,30,15,0,1],
        ["Mr Paul","stove",4400,10,12,1,2], ["Mrs Henry","stove",4400,15,10,0,1],
        ["Mr Daniel","stove",4400,20,15,0,1], ["Mr Phillip","stove",4400,30,10,0,1],
        ["Ms Baksh","stove",4500,20,10,0,1], ["Mr Jagdeo","stove",4800,10,10,0,1],
        ["Ms Campbell","stove",4800,15,15,0,1], ["Mr Stewart","stove",4800,20,12,1,2],
        ["Mrs Grant","stove",4800,25,10,0,1], ["Mr Reid","stove",4800,30,15,0,1],
        ["Mr Duncan","stove",5000,15,10,0,1], ["Mrs Benjamin","stove",5000,20,15,0,1],
        ["Ms Simon","stove",5000,30,10,0,1], ["Mr Morris","stove",5200,10,15,0,1],
        ["Mr Nelson","stove",5200,20,10,0,1], ["Ms Alleyne","stove",5200,25,15,0,1],
        ["Mr Smart","stove",5200,30,12,1,2], ["Mrs Wilson","stove",5600,10,10,0,1],
        ["Mr Martin","stove",5600,15,15,0,1], ["Ms Taylor","stove",5600,20,12,1,2],
        ["Mr Brown","stove",5600,25,10,0,1], ["Mrs Green","stove",5600,30,15,0,1],
        ["Mrs Jones","stove",6000,10,12,1,2], ["Mr Singh","stove",6000,15,10,0,1],
        ["Ms Peters","stove",6000,20,15,0,1], ["Mrs Thomas","stove",6000,30,10,0,1],
        ["Mr Ramkissoon","stove",6400,10,15,0,1], ["Mrs Clarke","stove",6400,15,12,1,2],
        ["Mr Baptiste","stove",6400,20,10,0,1], ["Ms Maharaj","stove",6400,25,15,0,1],
        ["Mr Lewis","stove",6400,30,12,1,2],
      ],
      render([buyer, item, price, discPct, vw, vn, vd], S) {
        const vatPct = vw + (vn ? vn / vd : 0);
        const disc = (price * discPct) / 100;
        const afterDisc = price - disc;
        const vat = (afterDisc * vatPct) / 100;
        const finalPrice = afterDisc + vat;
        const vatDisp = vn ? `${S.mixed(vw, vn, vd)}%` : `${vw}%`;
        const diag = `<svg viewBox="0 0 330 144" width="315" height="138" aria-label="Stove with discount tag">
          <!-- Stove drawing -->
          <g transform="translate(20,10)">
            <polygon points="10,16 32,6 102,6 82,16" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <ellipse cx="38" cy="11" rx="8" ry="2.5" fill="none" stroke="#111" stroke-width="1"/>
            <ellipse cx="74" cy="11" rx="8" ry="2.5" fill="none" stroke="#111" stroke-width="1"/>
            <rect x="10" y="16" width="72" height="104" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="82,16 102,6 102,106 82,120" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>
            <!-- Knobs -->
            <circle cx="24" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="38" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="52" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="66" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <line x1="10" y1="36" x2="82" y2="36" stroke="#111" stroke-width="1.2"/>
            <!-- Oven window & drawer -->
            <rect x="18" y="46" width="56" height="44" rx="2" fill="#374151" stroke="#111" stroke-width="1.2"/>
            <line x1="18" y1="42" x2="74" y2="42" stroke="#111" stroke-width="2"/>
            <rect x="16" y="98" width="60" height="16" fill="#f8fafc" stroke="#111" stroke-width="1.1"/>
          </g>
          <!-- Price tag -->
          <rect x="148" y="34" width="166" height="52" rx="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="231" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Price $${price}</text>
          <text x="231" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">less ${discPct}% discount</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${buyer} bought the ${item} shown below at a discount of ${discPct}%.</p>`,
          diagramHtml: diag + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> Calculate the discount in dollars. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> What was the cost of the ${item} after the discount? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> ${buyer} paid VAT at ${vatDisp} on the discounted price. How much VAT was paid? <i>(2 marks)</i></p>
            <p class="q-text"><b>(d)</b> Calculate the <b>final</b> price that ${buyer} paid for the ${item}. <i>(1 mark)</i></p>`,
          answer: { a: disc, b: afterDisc, c: vat, d: finalPrice },
          solutionHtml: `<b>(a) $${disc}</b> — ${discPct}% of $${price} = <b>$${disc}</b>.<br><b>(b) $${afterDisc}</b> — $${price} &minus; $${disc} = <b>$${afterDisc}</b>.<br><b>(c) $${vat}</b> — ${vatPct}% of $${afterDisc} = <b>$${vat}</b>.<br><b>(d) $${finalPrice}</b> — $${afterDisc} + $${vat} = <b>$${finalPrice}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'cm' },
        { key: 'b', label: '(b)', unit: 'cm' },
      ],
      syllabusObj: [137, 144],
      variants: [
        // [radiusCm, numSectors (even)] -> 2 * 22/7 * r is exact integer
        [21, 8], [14, 8], [28, 8], [35, 8],
        [7, 8], [42, 8], [21, 6], [14, 6],
        [28, 6], [35, 6], [21, 10], [14, 10],
        [28, 10], [49, 8], [56, 8], [10.5, 8],
        // Drills 16–60
        [7,6], [10.5,6], [17.5,6], [24.5,6],
        [31.5,6], [38.5,6], [42,6], [45.5,6],
        [49,6], [52.5,6], [56,6], [63,6],
        [70,6], [77,6], [84,6], [17.5,8],
        [24.5,8], [31.5,8], [38.5,8], [45.5,8],
        [52.5,8], [63,8], [70,8], [77,8],
        [84,8], [7,10], [10.5,10], [17.5,10],
        [24.5,10], [31.5,10], [35,10], [38.5,10],
        [42,10], [45.5,10], [49,10], [52.5,10],
        [56,10], [63,10], [70,10], [77,10],
        [84,10], [7,12], [10.5,12], [14,12],
        [17.5,12],
      ],
      render([r, sectors], S) {
        const circ = Math.round((2 * 22 * r) / 7);
        const perim = circ + 2 * r;
        // Cut circle SVG
        let spokes = '';
        for (let i = 0; i < sectors; i++) {
          const a = (i * 2 * Math.PI) / sectors;
          spokes += `<line x1="60" y1="60" x2="${(60 + 46 * Math.cos(a)).toFixed(1)}" y2="${(60 + 46 * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
        }
        // Rearranged alternating sectors SVG
        const half = sectors / 2;
        const w = 38, h = 44, ox = 18, topY = 18, botY = topY + h;
        let wave = '';
        for (let i = 0; i < half; i++) {
          const x = ox + i * w;
          // Downward sector (arc at top, apex at bottom)
          wave += `<path d="M${x} ${topY} Q${x + w / 2} ${topY - 9} ${x + w} ${topY} L${x + w / 2} ${botY} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          // Upward sector (arc at bottom, apex at top)
          wave += `<path d="M${x + w / 2} ${botY} Q${x + w} ${botY + 9} ${x + 1.5 * w} ${botY} L${x + w} ${topY} Z" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
        }
        const waveW = ox * 2 + (half + 0.5) * w;
        return {
          promptHtml: `<p class="q-text">A circle of radius ${r} cm is shown below. (&pi; = ${S.frac(22, 7)})</p>`,
          diagramHtml: `<svg viewBox="0 0 180 116" width="175" height="112" aria-label="Circle of radius ${r} cm">
            <circle cx="62" cy="58" r="46" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="62" cy="58" r="2.5" fill="#111"/>
            <line x1="62" y1="58" x2="108" y2="58" stroke="#111" stroke-width="1.2"/>
            <text x="85" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${r} cm</text>
          </svg>
          <p class="q-text"><b>(a)</b> Calculate the circumference of the circle. <i>(2 marks)</i></p>
          <p class="q-text"><b>(b)</b> The circle is cut into ${sectors} equal parts and used to form the shape below.</p>
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin:6px 0;">
            <svg viewBox="0 0 120 120" width="112" height="112" aria-label="Circle cut into ${sectors} equal sectors">
              <circle cx="60" cy="60" r="46" fill="#fff" stroke="#111" stroke-width="1.4"/>${spokes}
            </svg>
            <svg viewBox="0 0 ${waveW} 82" width="${Math.min(280, waveW)}" height="80" aria-label="Rearranged sectors shape">${wave}</svg>
          </div>
          <p class="q-text">Calculate the perimeter of the shape. <i>(3 marks)</i></p>`,
          answer: { a: circ, b: perim },
          solutionHtml: `<b>(a) ${circ} cm</b> — Circumference = 2&pi;r = 2 &times; ${S.frac(22, 7)} &times; ${r} = <b>${circ} cm</b>.<br><b>(b) ${perim} cm</b> — The boundary consists of all ${sectors} curved arcs (= circumference = ${circ} cm) plus 2 straight radii at the two ends (2 &times; ${r} = ${2 * r} cm). Perimeter = ${circ} + ${2 * r} = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a turn' },
        { key: 'b', label: '(b)', unit: 'quarter turns' },
        { key: 'c', label: '(c)', unit: '°' },
        { key: 'd', label: '(d)', unit: 'half turns' },
      ],
      syllabusObj: [126, 127],
      variants: [
        // [aFrom, aDir, aTo, bFrom, bDir, bTo, cFrom, cDir, cTo, dBlade, dWholeCm, dTargetCm]
        // Blades clockwise: A(0=top), B(1=right), C(2=bottom), D(3=left)
        ['A','clockwise','D', 'B','clockwise','D', 'C','anticlockwise','B', 'B', 200, 300],
        ['A','clockwise','C', 'B','clockwise','A', 'D','anticlockwise','C', 'A', 160, 240],
        ['B','clockwise','A', 'C','clockwise','A', 'A','anticlockwise','D', 'C', 240, 360],
        ['C','clockwise','B', 'D','clockwise','B', 'B','anticlockwise','A', 'D', 180, 450],
        ['D','clockwise','C', 'A','clockwise','C', 'C','anticlockwise','A', 'B', 200, 500],
        ['A','anticlockwise','B', 'D','clockwise','C', 'B','clockwise','D', 'A', 120, 300],
        ['B','anticlockwise','C', 'A','clockwise','D', 'C','clockwise','A', 'C', 220, 330],
        ['C','anticlockwise','D', 'B','anticlockwise','D', 'D','clockwise','C', 'D', 140, 350],
        ['D','anticlockwise','A', 'C','clockwise','B', 'A','clockwise','B', 'B', 260, 390],
        ['A','clockwise','B', 'C','anticlockwise','A', 'D','anticlockwise','B', 'A', 300, 450],
        ['B','clockwise','D', 'D','anticlockwise','A', 'A','anticlockwise','C', 'C', 160, 400],
        ['C','clockwise','A', 'A','anticlockwise','B', 'B','anticlockwise','D', 'D', 200, 700],
        ['D','clockwise','B', 'B','clockwise','C', 'C','clockwise','B', 'B', 180, 270],
        ['A','anticlockwise','C', 'C','clockwise','D', 'D','clockwise','A', 'A', 240, 600],
        ['B','clockwise','C', 'D','clockwise','A', 'A','clockwise','D', 'C', 150, 375],
        ['D','anticlockwise','B', 'A','clockwise','B', 'B','anticlockwise','C', 'D', 280, 420],
        // Drills 16–60
        ["A","clockwise","B","B","anticlockwise","C","C","clockwise","B","D",120,300],
        ["B","anticlockwise","C","C","clockwise","A","D","clockwise","A","A",140,630],
        ["C","clockwise","D","D","anticlockwise","B","A","anticlockwise","C","B",150,450],
        ["D","anticlockwise","A","A","clockwise","D","B","anticlockwise","A","C",160,400],
        ["A","clockwise","C","B","anticlockwise","A","C","clockwise","D","D",180,810],
        ["B","anticlockwise","D","C","clockwise","D","D","clockwise","B","A",200,600],
        ["C","clockwise","A","D","anticlockwise","A","A","anticlockwise","D","B",220,550],
        ["D","anticlockwise","B","A","clockwise","C","B","anticlockwise","C","C",240,1080],
        ["A","clockwise","D","B","anticlockwise","D","C","clockwise","A","D",260,780],
        ["B","anticlockwise","A","C","clockwise","B","D","clockwise","C","A",280,700],
        ["C","clockwise","B","D","anticlockwise","C","A","anticlockwise","B","B",300,1350],
        ["D","anticlockwise","C","A","clockwise","B","B","anticlockwise","D","C",320,960],
        ["A","clockwise","B","B","anticlockwise","C","C","clockwise","B","D",340,850],
        ["B","anticlockwise","C","C","clockwise","A","D","clockwise","A","A",360,1620],
        ["C","clockwise","D","D","anticlockwise","B","A","anticlockwise","C","B",120,360],
        ["D","anticlockwise","A","A","clockwise","D","B","anticlockwise","A","C",140,350],
        ["A","clockwise","C","B","anticlockwise","A","C","clockwise","D","D",150,675],
        ["B","anticlockwise","D","C","clockwise","D","D","clockwise","B","A",160,480],
        ["C","clockwise","A","D","anticlockwise","A","A","anticlockwise","D","B",180,450],
        ["D","anticlockwise","B","A","clockwise","C","B","anticlockwise","C","C",200,900],
        ["A","clockwise","D","B","anticlockwise","D","C","clockwise","A","D",220,660],
        ["B","anticlockwise","A","C","clockwise","B","D","clockwise","C","A",240,600],
        ["C","clockwise","B","D","anticlockwise","C","A","anticlockwise","B","B",260,1170],
        ["D","anticlockwise","C","A","clockwise","B","B","anticlockwise","D","C",280,840],
        ["A","clockwise","B","B","anticlockwise","C","C","clockwise","B","D",300,750],
        ["B","anticlockwise","C","C","clockwise","A","D","clockwise","A","A",320,1440],
        ["C","clockwise","D","D","anticlockwise","B","A","anticlockwise","C","B",340,1020],
        ["D","anticlockwise","A","A","clockwise","D","B","anticlockwise","A","C",360,900],
        ["A","clockwise","C","B","anticlockwise","A","C","clockwise","D","D",120,540],
        ["B","anticlockwise","D","C","clockwise","D","D","clockwise","B","A",140,420],
        ["C","clockwise","A","D","anticlockwise","A","A","anticlockwise","D","B",150,375],
        ["D","anticlockwise","B","A","clockwise","C","B","anticlockwise","C","C",160,720],
        ["A","clockwise","D","B","anticlockwise","D","C","clockwise","A","D",180,540],
        ["B","anticlockwise","A","C","clockwise","B","D","clockwise","C","A",200,500],
        ["C","clockwise","B","D","anticlockwise","C","A","anticlockwise","B","B",220,990],
        ["D","anticlockwise","C","A","clockwise","B","B","anticlockwise","D","C",240,720],
        ["A","clockwise","B","B","anticlockwise","C","C","clockwise","B","D",260,650],
        ["B","anticlockwise","C","C","clockwise","A","D","clockwise","A","A",280,1260],
        ["C","clockwise","D","D","anticlockwise","B","A","anticlockwise","C","B",300,900],
        ["D","anticlockwise","A","A","clockwise","D","B","anticlockwise","A","C",320,800],
        ["A","clockwise","C","B","anticlockwise","A","C","clockwise","D","D",340,1530],
        ["B","anticlockwise","D","C","clockwise","D","D","clockwise","B","A",360,1080],
        ["C","clockwise","A","D","anticlockwise","A","A","anticlockwise","D","B",120,300],
        ["D","anticlockwise","B","A","clockwise","C","B","anticlockwise","C","C",140,630],
        ["A","clockwise","D","B","anticlockwise","D","C","clockwise","A","D",150,450],
      ],
      render([af, ad, at, bf, bd, bt, cf, cd, ct, db, wholeCm, targetCm], S) {
        const idx = { A: 0, B: 1, C: 2, D: 3 };
        const qTurns = (from, dir, to) => {
          const diff = dir === 'clockwise' ? (idx[to] - idx[from] + 4) % 4 : (idx[from] - idx[to] + 4) % 4;
          return diff === 0 ? 4 : diff;
        };
        const aQ = qTurns(af, ad, at);
        const aFrac = aQ === 1 ? '1/4' : aQ === 2 ? '1/2' : aQ === 3 ? '3/4' : '1';
        const bQ = qTurns(bf, bd, bt);
        const cDeg = qTurns(cf, cd, ct) * 90;
        const halfCm = wholeCm / 2;
        const dAns = targetCm / halfCm;
        const fanSvg = `<svg viewBox="0 0 156 156" width="144" height="144" aria-label="Four-blade fan A, B, C, D">
          <path d="M78,78 L58,24 A56,56 0 0,1 98,24 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L132,58 A56,56 0 0,1 132,98 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L98,132 A56,56 0 0,1 58,132 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L24,98 A56,56 0 0,1 24,58 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="78" cy="78" r="3" fill="#111"/>
          <text x="78" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">A</text>
          <text x="116" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">B</text>
          <text x="78" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">C</text>
          <text x="40" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">D</text>
        </svg>`;
        const art = (d) => (d === 'anticlockwise' ? 'an' : 'a');
        return {
          promptHtml: `<p class="q-text">The diagram below shows the blades of a fan labelled A, B, C and D.</p>`,
          diagramHtml: fanSvg + `
            <p class="q-text"><b>(a)</b> What fraction of a turn does Blade ${af} make if it turns in ${art(ad)} ${ad} direction to the position of Blade ${at}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How many ${S.frac(1, 4)} turns does Blade ${bf} make if it turns in ${art(bd)} ${bd} direction to the position of Blade ${bt}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> Through how many degrees does Blade ${cf} turn in ${art(cd)} ${cd} direction to the position of Blade ${ct}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(d)</b> If Blade ${db} travels ${wholeCm} cm in 1 whole turn, how many ${S.frac(1, 2)} turns will it take to make ${targetCm} cm? <i>(2 marks)</i></p>`,
          answer: { a: { str: aFrac, dec: aQ / 4 }, b: bQ, c: cDeg, d: dAns },
          solutionHtml: `<b>(a) ${aFrac}</b> — ${aQ} quarter-turn${aQ > 1 ? 's' : ''} ${ad} = <b>${aFrac}</b>.<br><b>(b) ${bQ}</b> — From ${bf} to ${bt} ${bd} is <b>${bQ}</b> quarter turns.<br><b>(c) ${cDeg}&deg;</b> — ${qTurns(cf, cd, ct)} &times; 90&deg; = <b>${cDeg}&deg;</b>.<br><b>(d) ${dAns}</b> — 1 half-turn = ${wholeCm} &divide; 2 = ${halfCm} cm. Number of half-turns = ${targetCm} &divide; ${halfCm} = <b>${dAns}</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean mark' },
        { key: 'b', label: '(b) Music mark' },
        { key: 'c', label: '(c)', unit: 'marks' },
        { key: 'd', label: '(d)', unit: 'marks' },
      ],
      syllabusObj: [188, 189],
      variants: [
        // [st1, st2, st1Scores5 (sum%5===0), st2Scores5 (idx 2 hidden), gradeCMean, st1MoreForB]
        ['Yvette', 'Barry', [75, 60, 70, 80, 55], [63, 74, 31, 47, 25], 55, 20],
        ['Sasha', 'Devon', [80, 65, 75, 70, 60], [58, 66, 38, 52, 36], 58, 25],
        ['Priya', 'Kevon', [85, 70, 65, 75, 65], [60, 68, 42, 45, 30], 56, 15],
        ['Nadia', 'Andre', [70, 75, 60, 85, 60], [54, 62, 35, 49, 40], 54, 30],
        ['Talia', 'Marcus', [90, 70, 80, 75, 65], [65, 71, 44, 50, 35], 60, 20],
        ['Maya', 'Liam', [65, 70, 75, 80, 60], [52, 64, 37, 46, 31], 52, 25],
        ['Kaya', 'Rohan', [75, 80, 70, 65, 60], [61, 59, 43, 48, 29], 56, 30],
        ['Alana', 'Tariq', [80, 75, 65, 70, 70], [55, 67, 36, 44, 33], 55, 15],
        ['Celine', 'Caleb', [85, 65, 75, 80, 60], [64, 72, 39, 51, 34], 58, 15],
        ['Zoe', 'Noah', [70, 65, 75, 70, 50], [56, 61, 32, 43, 28], 50, 20],
        ['Amara', 'Omari', [90, 80, 70, 75, 65], [62, 70, 41, 48, 34], 60, 10],
        ['Sonia', 'Darius', [75, 70, 65, 85, 55], [59, 65, 34, 47, 30], 54, 25],
        ['Tessa', 'Jaden', [80, 60, 75, 85, 65], [66, 68, 40, 45, 31], 57, 15],
        ['Shania', 'Kieran', [70, 75, 80, 65, 55], [53, 60, 33, 46, 28], 52, 35],
        ['Mala', 'Rishi', [85, 75, 70, 75, 60], [61, 69, 45, 49, 36], 58, 20],
        ['Chloe', 'Brandon', [65, 75, 70, 80, 70], [57, 63, 38, 42, 35], 54, 20],
        // Drills 16–60
        ["Tricia","Ethan",[60,55,60,65,50],[48,52,26,40,24],42,10],
        ["Kavita","Malik",[65,58,67,69,56],[51,57,33,42,28],47,15],
        ["Nisha","Nolan",[70,61,74,73,62],[54,62,40,44,32],52,20],
        ["Tasha","Jared",[75,64,81,77,68],[57,67,47,46,36],57,25],
        ["Anjali","Suresh",[80,67,88,81,74],[60,72,28,48,40],57,30],
        ["Serena","Vinesh",[85,70,65,85,80],[63,53,35,50,24],49,35],
        ["Reanna","Kiran",[90,73,72,89,51],[66,58,42,52,28],54,10],
        ["Mikayla","Micah",[60,76,79,68,57],[69,63,49,54,32],59,15],
        ["Brianna","Zion",[65,79,86,72,63],[48,68,30,56,36],54,20],
        ["Hannah","Gideon",[70,82,63,76,69],[51,73,37,40,40],56,25],
        ["Kira","Simeon",[75,55,70,80,75],[54,54,44,42,24],47,30],
        ["Ariana","Aaron",[80,58,77,84,81],[57,59,51,44,28],52,35],
        ["Zara","Lester",[85,61,84,88,52],[60,64,32,46,32],52,10],
        ["Nicole","Keshore",[90,64,61,67,58],[63,69,39,48,36],58,15],
        ["Simone","Dillon",[60,67,68,71,64],[66,74,46,50,40],63,20],
        ["Alicia","Keron",[65,70,75,75,70],[69,55,27,52,24],49,25],
        ["Shantel","Akeel",[70,73,82,79,76],[48,60,34,54,28],49,30],
        ["Renee","Toby",[75,76,89,83,82],[51,65,41,56,32],55,35],
        ["Angeni","Marvin",[80,79,66,87,53],[54,70,48,40,36],56,10],
        ["Jenny","Dante",[85,82,73,66,59],[57,75,29,42,40],56,15],
        ["Cindy","Kobe",[90,55,80,70,65],[60,56,36,44,24],48,20],
        ["Wendy","Tyler",[60,58,87,74,71],[63,61,43,46,28],53,25],
        ["Tia","Shane",[65,61,64,78,77],[66,66,50,48,32],58,30],
        ["Yvette","Adrian",[70,64,71,82,83],[69,71,31,50,36],58,35],
        ["Karen","Nikhil",[75,67,78,86,54],[48,52,38,52,40],54,10],
        ["Ria","Zane",[80,70,85,65,60],[51,57,45,54,24],50,15],
        ["Keisha","Isaiah",[85,73,62,69,66],[54,62,26,56,28],50,20],
        ["Aaliyah","Josiah",[90,76,69,73,72],[57,67,33,40,32],51,25],
        ["Sade","Elijah",[60,79,76,77,78],[60,72,40,42,36],57,30],
        ["Chantel","Dev",[65,82,83,81,84],[63,53,47,44,40],57,35],
        ["Latoya","Ryan",[70,55,60,85,55],[66,58,28,46,24],48,10],
        ["Krystal","Andrew",[75,58,67,89,61],[69,63,35,48,28],53,15],
        ["Giselle","Jamie",[80,61,74,68,67],[48,68,42,50,32],54,20],
        ["Camille","Zack",[85,64,81,72,73],[51,73,49,52,36],59,25],
        ["Daniella","Atiba",[90,67,88,76,79],[54,54,30,54,40],54,30],
        ["Gabrielle","Satesh",[60,70,65,80,50],[57,59,37,56,24],50,35],
        ["Kendra","Martin",[65,73,72,84,56],[60,64,44,40,28],52,10],
        ["Monique","Sunil",[70,76,79,88,62],[63,69,51,42,32],57,15],
        ["Nadine","Javed",[75,79,86,67,68],[66,74,32,44,36],57,20],
        ["Roshni","Pete",[80,82,63,71,74],[69,55,39,46,40],57,25],
        ["Sharda","Mark",[85,55,70,75,80],[48,60,46,48,24],49,30],
        ["Vashti","Toro",[90,58,77,79,51],[51,65,27,50,28],49,35],
        ["Meera","Barry",[60,61,84,83,57],[54,70,34,52,32],54,10],
        ["Deepa","Richard",[65,64,61,87,63],[57,75,41,54,36],59,15],
        ["Sasha","Kevon",[70,67,68,66,69],[60,56,48,56,40],60,20],
      ],
      render([s1, s2, m1, m2, cMean, moreB]) {
        const subjs = ['Maths', 'Language Arts', 'Music', 'Art', 'Social Studies'];
        const tot1 = m1.reduce((a, b) => a + b, 0);
        const mean1 = tot1 / 5;
        const tot2 = m2.reduce((a, b) => a + b, 0);
        const music2 = m2[2];
        const sumOther2 = tot2 - music2;
        const needC = cMean * 5 - tot2;
        const gradeBMin = tot1 + moreB;
        const rows = subjs.map((sb, i) => `<tr><td style="text-align:left;padding:4px 10px;">${sb}</td><td>${m1[i]}</td><td>${i === 2 ? '&nbsp;' : m2[i]}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The table below shows the marks obtained by 2 students in 5 subjects.</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>Subject</th><th>${s1}</th><th>${s2}</th></tr>
              ${rows}
              <tr><th style="text-align:left;padding:4px 10px;">Total</th><td>&nbsp;</td><td><b>${tot2}</b></td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the mean mark obtained by ${s1}. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How many marks did ${s2} score in Music? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> A mean of ${cMean} is required to get a Grade C. How many MORE marks did ${s2} need in order to get a Grade C? <i>(2 marks)</i></p>
            <p class="q-text"><b>(d)</b> ${s1} needed ${moreB} MORE marks to get a Grade B. What is the least amount of marks required to get a Grade B? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: mean1, b: music2, c: needC, d: gradeBMin },
          solutionHtml: `<b>(a) ${mean1}</b> — ${s1}&rsquo;s total = ${m1.join(' + ')} = ${tot1}. Mean = ${tot1} &divide; 5 = <b>${mean1}</b>.<br><b>(b) ${music2}</b> — ${s2}&rsquo;s other 4 subjects = ${sumOther2}. Music = ${tot2} &minus; ${sumOther2} = <b>${music2}</b>.<br><b>(c) ${needC} marks</b> — Required total for Grade C = ${cMean} &times; 5 = ${cMean * 5}. More needed = ${cMean * 5} &minus; ${tot2} = <b>${needC}</b>.<br><b>(d) ${gradeBMin} marks</b> — Least total for Grade B = ${tot1} + ${moreB} = <b>${gradeBMin}</b>.`,
        };
      },
    },
  ],
};
