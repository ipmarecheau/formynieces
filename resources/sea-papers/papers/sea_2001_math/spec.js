/**
 * ============================================================================
 * T&T SEA 2001 Mathematics (T&T SEA 2001) — Declarative Paper Spec
 * 44 Available Questions (Q1–Q29, Q36–Q50; Q30–Q35 unavailable in source PDF)
 * 88 Marks Available (Sec I: 12×1m = 12m, Sec II: 20×2m = 40m, Sec III: 12×3m = 36m)
 * 61 Versions per Question (Original 2001 Exam + 60 Distinct Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2001,
  code: 'T&T SEA 2001 Mathematics',
  title: 'T&T SEA 2001 Mathematics',
  durationMinutes: 75,
  startPageNum: 1,
  questions: [
    // ========================== SECTION I (Q1–Q12, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['five hundred and three thousand, one hundred and fifty six', 503156],
        ['four hundred and twelve thousand, two hundred and thirty-eight', 412238],
        ['seven hundred and five thousand, three hundred and forty-one', 705341],
        ['six hundred and eighty thousand, four hundred and nine', 680409],
        ['two hundred and nineteen thousand, five hundred and sixty-two', 219562],
        ['eight hundred and four thousand, six hundred and seventy-five', 804675],
        ['three hundred and forty-six thousand, one hundred and twenty-eight', 346128],
        ['nine hundred and seven thousand, eight hundred and thirteen', 907813],
        ['one hundred and sixty-two thousand, nine hundred and forty-five', 162945],
        ['five hundred and forty thousand, seven hundred and nineteen', 540719],
        ['seven hundred and thirty-one thousand, two hundred and six', 731206],
        ['four hundred and nine thousand, five hundred and eighty-four', 409584],
        ['eight hundred and twenty-five thousand, three hundred and seventy', 825370],
        ['six hundred and fifteen thousand, four hundred and ninety-two', 615492],
        ['three hundred and eight thousand, seven hundred and sixty-four', 308764],
        ['nine hundred and fifty-two thousand, one hundred and eight', 952108],
        ['one hundred and four thousand, two hundred and eighteen', 104218],
        ['two hundred and seven thousand, three hundred and forty-five', 207345],
        ['three hundred and fifteen thousand, six hundred and nine', 315609],
        ['four hundred and twenty-eight thousand, seven hundred and fourteen', 428714],
        ['five hundred and thirty-six thousand, eight hundred and two', 536802],
        ['six hundred and forty-one thousand, nine hundred and twenty-seven', 641927],
        ['seven hundred and fifty-three thousand and forty-eight', 753048],
        ['eight hundred and sixty-two thousand, one hundred and ninety-three', 862193],
        ['nine hundred and seventy-four thousand, five hundred and six', 974506],
        ['one hundred and eighteen thousand, four hundred and thirty-two', 118432],
        ['two hundred and twenty-six thousand, nine hundred and seven', 226907],
        ['three hundred and thirty-four thousand, one hundred and eighty-five', 334185],
        ['four hundred and forty-five thousand, six hundred and twenty', 445620],
        ['five hundred and fifty-nine thousand and fourteen', 559014],
        ['six hundred and sixty-three thousand, seven hundred and eighty-one', 663781],
        ['seven hundred and seventy-two thousand, four hundred and nine', 772409],
        ['eight hundred and eighty-one thousand, five hundred and thirty-six', 881536],
        ['nine hundred and ninety thousand, six hundred and forty-two', 990642],
        ['one hundred and twenty-seven thousand, eight hundred and fifty', 127850],
        ['two hundred and thirty-nine thousand, four hundred and sixteen', 239416],
        ['three hundred and fifty-eight thousand and seventy-four', 358074],
        ['four hundred and sixty-seven thousand, two hundred and ninety-one', 467291],
        ['five hundred and seventy-one thousand, eight hundred and thirty-five', 571835],
        ['six hundred and eighty-nine thousand and forty-three', 689043],
        ['seven hundred and ninety-four thousand, six hundred and twelve', 794612],
        ['eight hundred and thirteen thousand, five hundred and seven', 813507],
        ['nine hundred and twenty-six thousand, three hundred and eighty-four', 926384],
        ['one hundred and forty-three thousand, nine hundred and eight', 143908],
        ['two hundred and fifty-four thousand, seven hundred and sixty-one', 254761],
        ['three hundred and sixty-two thousand, eight hundred and nineteen', 362819],
        ['four hundred and seventy-eight thousand and thirty-five', 478035],
        ['five hundred and eighty-four thousand, six hundred and twenty-nine', 584629],
        ['six hundred and ninety-five thousand, one hundred and forty', 695140],
        ['seven hundred and eighteen thousand, three hundred and sixty-five', 718365],
        ['eight hundred and thirty-seven thousand, four hundred and ninety-two', 837492],
        ['nine hundred and forty-one thousand and fifty-eight', 941058],
        ['one hundred and fifty-nine thousand, seven hundred and twenty-four', 159724],
        ['two hundred and sixty-eight thousand, three hundred and five', 268305],
        ['three hundred and seventy-nine thousand, four hundred and twelve', 379412],
        ['four hundred and eighty-three thousand, six hundred and fifty', 483650],
        ['five hundred and ninety-two thousand, one hundred and seventy-eight', 592178],
        ['six hundred and seven thousand, eight hundred and forty-three', 607843],
        ['seven hundred and twenty-four thousand, nine hundred and sixteen', 724916],
        ['eight hundred and forty-six thousand, two hundred and nine', 846209],
        ['nine hundred and sixty-three thousand, five hundred and seventeen', 963517],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures, ${words}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Thousands period (${Math.floor(ans / 1000)}) followed by ones period (${String(ans % 1000).padStart(3, '0')}) = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [1048736, 4], [2356184, 5], [1729405, 7], [3084291, 8],
        [4512673, 1], [1930582, 3], [2607419, 6], [5148920, 4],
        [1283764, 2], [3791056, 9], [2465831, 5], [1809342, 9],
        [4072518, 7], [3216945, 6], [1538274, 3], [2941807, 4],
        [1352894, 5], [2468137, 8], [3579204, 9], [4681352, 6], [5792461, 7], [6813540, 3],
        [7924618, 2], [8135726, 5], [9246831, 4], [1472953, 7], [2583169, 8], [3694275, 9],
        [4715386, 1], [5826493, 6], [6937514, 3], [7148629, 4], [8259734, 9], [9361842, 6],
        [1592478, 9], [2613584, 3], [3724691, 2], [4835719, 5], [5946827, 8], [6157932, 7],
        [7268145, 6], [8379251, 7], [9481365, 8], [1628495, 6], [2739518, 3], [3841629, 4],
        [4952736, 5], [5163849, 1], [6274958, 7], [7385164, 8], [8496273, 9], [9517384, 1],
        [1749263, 4], [2851376, 5], [3962485, 6], [4173598, 7], [5284617, 8], [6395724, 9],
        [7416835, 6], [8527941, 2], [9638152, 3],
      ],
      render([num, digit]) {
        const s = String(num);
        const idx = s.indexOf(String(digit));
        const mult = Math.pow(10, s.length - 1 - idx);
        const ans = digit * mult;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">What is the value of the digit ${digit} in the number ${fmt(num)}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The digit ${digit} is in the ${fmt(mult)}s place, so its value is ${digit} &times; ${fmt(mult)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 91],
      variants: [
        [3, 100], [7, 100], [19, 100], [27, 100], [43, 100], [9, 100], [61, 100], [85, 100],
        [1, 4], [3, 4], [2, 5], [3, 5], [7, 10], [9, 20], [11, 25], [17, 50],
        [1, 2], [1, 100], [11, 100], [13, 100], [1, 5], [17, 100],
        [21, 100], [23, 100], [4, 5], [29, 100], [1, 10], [31, 100],
        [3, 10], [33, 100], [37, 100], [9, 10], [39, 100], [1, 20],
        [41, 100], [3, 20], [47, 100], [7, 20], [49, 100], [51, 100],
        [11, 20], [53, 100], [13, 20], [57, 100], [17, 20], [59, 100],
        [19, 20], [63, 100], [1, 25], [67, 100], [2, 25], [69, 100],
        [3, 25], [71, 100], [4, 25], [73, 100], [6, 25], [77, 100],
        [7, 25], [79, 100], [8, 25],
      ],
      render([n, d], S) {
        const ans = (n * 100) / d;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(n, d)} as a percentage.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(n, d)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [45, 46],
      variants: [
        [15, 60, 4], [12, 48, 4], [18, 45, 5], [24, 36, 3],
        [21, 28, 4], [16, 40, 5], [20, 50, 5], [14, 42, 3],
        [27, 36, 4], [18, 54, 3], [25, 40, 8], [30, 48, 8],
        [28, 35, 5], [36, 45, 5], [24, 64, 8], [35, 42, 6],
        [6, 8, 4], [12, 14, 7], [16, 18, 9], [6, 9, 3], [9, 21, 7], [6, 27, 9],
        [27, 30, 10], [12, 20, 5], [24, 28, 7], [28, 36, 9], [44, 48, 12], [10, 35, 7],
        [35, 40, 8], [35, 50, 10], [6, 24, 4], [30, 36, 6], [6, 48, 8], [30, 54, 9],
        [6, 72, 12], [7, 49, 7], [21, 56, 8], [49, 63, 9], [35, 84, 12], [8, 40, 5],
        [16, 56, 7], [40, 64, 8], [64, 72, 9], [56, 96, 12], [27, 63, 7], [63, 72, 8],
        [9, 90, 10], [10, 12, 6], [14, 16, 8], [18, 20, 10], [9, 15, 5], [18, 21, 7],
        [21, 27, 9], [33, 36, 12], [8, 28, 7], [28, 32, 8], [28, 40, 10], [10, 25, 5],
        [25, 35, 7], [25, 45, 9], [35, 60, 12],
      ],
      render([num, den, targetDen], S) {
        const ans = (num * targetDen) / den;
        const factor = den / targetDen;
        return {
          promptHtml: `<p class="q-text">${S.frac(num, den)} = ${S.frac('N', targetDen)}</p>
            <p class="q-text" style="margin-top:8px;">What is N?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Divide both numerator and denominator by ${factor}: ${num} &divide; ${factor} = <b>${ans}</b> (and ${den} &divide; ${factor} = ${targetDen}).`,
        };
      },
    },

    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [8, 9],
      variants: [
        [9618, 1], [7425, 0], [5839, 2], [6347, 1],
        [8294, 0], [4756, 2], [3912, 1], [6583, 0],
        [7164, 2], [8439, 1], [5271, 0], [9385, 2],
        [4628, 1], [7893, 0], [3546, 2], [8172, 1],
        [1234, 0], [2345, 1], [3456, 2], [4567, 0], [5678, 1], [6789, 2],
        [7891, 0], [8912, 1], [9123, 2], [1357, 0], [2468, 1], [3579, 2],
        [4681, 0], [5792, 1], [6813, 2], [7924, 0], [8135, 1], [9246, 2],
        [1472, 0], [2583, 1], [3694, 2], [4715, 0], [5826, 1], [6937, 2],
        [7148, 0], [8259, 1], [9361, 2], [1593, 0], [2614, 1], [3725, 2],
        [4836, 0], [5947, 1], [6158, 2], [7269, 0], [8371, 1], [9482, 2],
        [1628, 0], [2739, 1], [3841, 2], [4952, 0], [5163, 1], [6274, 2],
        [7385, 0], [8496, 1], [9517, 2],
      ],
      render([num, blankPos]) {
        const digs = String(num).split('').map(Number);
        const mults = [1000, 100, 10, 1];
        const ans = mults[blankPos];
        const terms = digs.map((d, i) => `(${d} &times; ${i === blankPos ? '&#9744;' : mults[i]})`).join(' + ');
        return {
          promptHtml: `<p class="q-text">What number is missing from the box below?</p>
            <p class="q-text" style="margin-top:6px;">${num} = ${terms}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The digit ${digs[blankPos]} in ${num} is in the ${ans}s place, so the missing number is <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [108, 137],
      variants: [
        [24, 'radius'], [18, 'radius'], [30, 'radius'], [16, 'radius'],
        [42, 'radius'], [28, 'radius'], [36, 'radius'], [50, 'radius'],
        [14, 'radius'], [22, 'radius'], [46, 'radius'], [34, 'radius'],
        [26, 'radius'], [38, 'radius'], [54, 'radius'], [44, 'radius'],
        [6, 'radius'], [8, 'radius'], [10, 'radius'], [12, 'radius'],
        [20, 'radius'], [32, 'radius'], [40, 'radius'], [48, 'radius'],
        [52, 'radius'], [56, 'radius'], [58, 'radius'], [60, 'radius'],
        [62, 'radius'], [64, 'radius'], [66, 'radius'], [68, 'radius'],
        [70, 'radius'], [72, 'radius'], [74, 'radius'], [76, 'radius'],
        [78, 'radius'], [80, 'radius'], [82, 'radius'], [84, 'radius'],
        [86, 'radius'], [88, 'radius'], [90, 'radius'], [92, 'radius'],
        [94, 'radius'], [96, 'radius'], [98, 'radius'], [100, 'radius'],
        [102, 'radius'], [104, 'radius'], [106, 'radius'], [108, 'radius'],
        [110, 'radius'], [112, 'radius'], [114, 'radius'], [116, 'radius'],
        [118, 'radius'], [120, 'radius'], [122, 'radius'], [124, 'radius'],
        [126, 'radius'],
      ],
      render([diam]) {
        const ans = diam / 2;
        return {
          promptHtml: `<p class="q-text">If the diameter of a circle is ${diam} cm, calculate the radius.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Radius = Diameter &divide; 2 = ${diam} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },

    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'm²',
      syllabusObj: [150],
      variants: [
        [4, 3], [6, 4], [7, 3], [8, 5], [9, 4], [5, 3], [11, 4], [12, 5],
        [9, 6], [10, 7], [8, 6], [13, 4], [15, 3], [14, 5], [12, 7], [11, 6],
        [4, 2], [16, 2], [10, 3], [22, 3], [17, 4], [13, 5],
        [10, 6], [22, 6], [20, 7], [19, 8], [19, 9], [20, 10],
        [5, 2], [17, 2], [11, 3], [18, 4], [9, 7], [21, 7],
        [20, 8], [20, 9], [21, 10], [6, 2], [18, 2], [12, 3],
        [7, 4], [19, 4], [15, 5], [12, 6], [22, 7], [21, 8],
        [21, 9], [22, 10], [7, 2], [19, 2], [13, 3], [8, 4],
        [20, 4], [16, 5], [13, 6], [11, 7], [10, 8], [22, 8],
        [22, 9], [13, 11], [8, 2],
      ],
      render([len, wid]) {
        const ans = len * wid;
        const pid = `hatch-q7-${len}-${wid}`;
        const svg = `<svg viewBox="0 0 250 142" width="235" height="134" aria-label="Rectangle ${len} m by ${wid} m">
          <defs>
            <pattern id="${pid}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#111" stroke-width="1.3"/>
            </pattern>
            <marker id="ar-s-${len}-${wid}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ar-e-${len}-${wid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="34" y1="22" x2="88" y2="22" stroke="#111" stroke-width="1.2" marker-start="url(#ar-s-${len}-${wid})"/>
          <text x="110" y="27" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} m</text>
          <line x1="132" y1="22" x2="186" y2="22" stroke="#111" stroke-width="1.2" marker-end="url(#ar-e-${len}-${wid})"/>
          <rect x="34" y="34" width="152" height="92" fill="url(#${pid})" stroke="#111" stroke-width="1.6"/>
          <line x1="202" y1="36" x2="202" y2="66" stroke="#111" stroke-width="1.2" marker-start="url(#ar-s-${len}-${wid})"/>
          <text x="202" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${wid} m</text>
          <line x1="202" y1="92" x2="202" y2="124" stroke="#111" stroke-width="1.2" marker-end="url(#ar-e-${len}-${wid})"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the area of the rectangle shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Area = Length &times; Width = ${len} m &times; ${wid} m = <b>${ans} m&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [9, 25], [3, 15], [7, 40], [11, 10], [2, 35], [5, 50], [8, 20], [10, 45],
        [1, 55], [4, 30], [6, 15], [12, 25], [3, 45], [7, 10], [9, 50], [11, 35],
        [1, 5], [6, 10], [11, 15], [4, 25], [9, 30], [2, 40],
        [7, 45], [12, 50], [5, 5], [10, 10], [3, 20], [8, 25],
        [1, 35], [6, 40], [11, 45], [4, 55], [9, 5], [2, 15],
        [7, 20], [5, 35], [10, 40], [3, 50], [8, 55], [1, 10],
        [11, 20], [9, 35], [2, 45], [7, 50], [12, 55], [5, 10],
        [10, 15], [3, 25], [8, 30], [1, 40], [6, 45], [11, 50],
        [4, 5], [9, 10], [2, 20], [7, 25], [12, 30], [5, 40],
        [3, 55], [8, 5], [1, 15],
      ],
      render([h, m], S) {
        const mm = String(m).padStart(2, '0');
        const hh = String(h).padStart(2, '0');
        const canon = `${h}:${mm}`;
        return {
          promptHtml: `<p class="q-text">State the time on the clock in digital notation.</p>`,
          diagramHtml: S.analogClock(h, m),
          answer: [canon, `${hh}:${mm}`, `${h}.${mm}`, `${hh}.${mm}`],
          solutionHtml: `<b>Answer: ${canon}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${m} minutes), giving <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [164, 166],
      variants: [
        [7500], [4500], [3250], [6750], [8200], [2400], [5600], [9100],
        [1750], [3800], [6250], [4900], [8750], [2350], [5125], [9650],
        [1200], [1500], [1600], [2100], [2250], [2500],
        [2750], [2800], [3100], [3400], [3500], [3600],
        [3750], [4100], [4200], [4250], [4600], [4750],
        [5200], [5250], [5400], [5500], [5750], [5800],
        [6100], [6400], [6500], [6600], [6800], [7100],
        [7250], [7400], [7600], [7750], [8100], [8400],
        [8500], [8600], [9250], [9500], [10250], [10500],
        [11750], [12400], [13250],
      ],
      render([grams]) {
        const ans = grams / 1000;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">1 000 grams = 1 kg<br>Convert ${fmt(grams)} grams to kilograms.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — Divide by 1 000: ${fmt(grams)} &divide; 1 000 = <b>${ans} kg</b>.`,
        };
      },
    },

    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [64, 162],
      variants: [
        [12, 1, 2], [9, 1, 2], [15, 1, 2], [8, 1, 4], [10, 1, 4], [6, 1, 3],
        [14, 1, 2], [7, 1, 4], [12, 1, 3], [9, 1, 4], [15, 3, 4], [12, 3, 4],
        [10, 2, 5], [16, 1, 2], [18, 3, 4], [14, 2, 7],
        [4, 1, 2], [5, 1, 5], [6, 3, 5], [8, 1, 5], [9, 1, 8], [10, 5, 6],
        [12, 1, 8], [13, 1, 5], [15, 1, 5], [16, 2, 5], [18, 2, 5], [20, 2, 3],
        [22, 1, 2], [24, 2, 5], [26, 2, 3], [28, 4, 5], [5, 1, 3], [6, 2, 5],
        [8, 1, 3], [9, 1, 5], [10, 2, 3], [12, 1, 5], [13, 1, 3], [15, 1, 3],
        [16, 1, 6], [18, 1, 5], [20, 1, 3], [21, 3, 8], [24, 1, 4], [26, 1, 2],
        [28, 2, 3], [4, 4, 7], [6, 1, 8], [7, 1, 8], [9, 1, 3], [10, 1, 6],
        [12, 4, 7], [16, 1, 4], [18, 1, 3], [19, 1, 5], [21, 3, 4], [24, 1, 2],
        [25, 1, 3], [28, 1, 2], [4, 2, 5],
      ],
      render([litres, num, den], S) {
        const ans = (litres * den) / num;
        return {
          promptHtml: `<p class="q-text">A bucket contains ${litres} litres of water. How many containers each having a capacity ${S.frac(num, den)} litre can be filled from this bucket?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number of containers = ${litres} &divide; ${num}/${den} = ${litres} &times; ${den}/${num} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['sq_pyr', 'Square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
        ['cube_t', 'Cube', ['cube']],
        ['tri_prism', 'Triangular prism', ['triangular prism', 'prism']],
        ['tri_pyr', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron']],
        ['cylinder', 'Cylinder', ['cylinder']],
        ['cuboid', 'Cuboid', ['cuboid', 'rectangular prism']],
        ['cone', 'Cone', ['cone']],
        ['cube_cross', 'Cube', ['cube']],
        ['pent_pyr', 'Pentagonal-based pyramid', ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid']],
        ['hex_pyr', 'Hexagonal-based pyramid', ['hexagonal-based pyramid', 'hexagonal based pyramid', 'hexagonal pyramid']],
        ['cube_z', 'Cube', ['cube']],
        ['rect_pyr', 'Rectangular-based pyramid', ['rectangular-based pyramid', 'rectangular based pyramid', 'rectangular pyramid', 'pyramid']],
        ['tri_prism_v', 'Triangular prism', ['triangular prism']],
        ['cuboid_h', 'Cuboid', ['cuboid', 'rectangular prism']],
        ['cyl_v', 'Cylinder', ['cylinder']],
        ['sq_pyr_rot', 'Square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [0, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [1, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [2, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [0, 0], [3, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [1, 0], [2, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 1], [1, 1], [2, 1], [3, 1], [3, 0], [3, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [2, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [3, 2]]],
        ['cube_grid', 'Cube', ['cube'], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]],
        ['cube_grid', 'Cube', ['cube'], [[1, 0], [1, 1], [1, 2], [1, 3], [0, 1], [2, 1]]],
        ['cube_grid', 'Cube', ['cube'], [[1, 0], [1, 1], [1, 2], [1, 3], [0, 0], [2, 3]]],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'h', a: 28, b: 50, c: 38, t: 0, bt: 0 }],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'h', a: 28, b: 50, c: 38, t: 1, bt: 3 }],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'h', a: 28, b: 50, c: 38, t: 0, bt: 2 }],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'h', a: 30, b: 46, c: 42, t: 3, bt: 3 }],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'v', a: 26, b: 44, c: 56, t: 0, bt: 0 }],
        ['cuboid_net', 'Cuboid', ['cuboid', 'rectangular prism'], { o: 'v', a: 26, b: 44, c: 56, t: 1, bt: 3 }],
        ['cyl_net', 'Cylinder', ['cylinder'], { o: 'h', w: 126, h: 48, p1: 0.25, p2: 0.25 }],
        ['cyl_net', 'Cylinder', ['cylinder'], { o: 'h', w: 126, h: 48, p1: 0.75, p2: 0.75 }],
        ['cyl_net', 'Cylinder', ['cylinder'], { o: 'h', w: 126, h: 48, p1: 0.25, p2: 0.75 }],
        ['cyl_net', 'Cylinder', ['cylinder'], { o: 'v', w: 50, h: 124, p1: 0.25, p2: 0.75 }],
        ['cyl_net', 'Cylinder', ['cylinder'], { o: 'v', w: 46, h: 128, p1: 0.75, p2: 0.25 }],
        ['cone_net', 'Cone', ['cone'], { deg: 120, rot: 0 }],
        ['cone_net', 'Cone', ['cone'], { deg: 150, rot: 180 }],
        ['cone_net', 'Cone', ['cone'], { deg: 180, rot: 90 }],
        ['cone_net', 'Cone', ['cone'], { deg: 140, rot: 270 }],
        ['tri_prism_net', 'Triangular prism', ['triangular prism', 'prism'], { o: 'v', t1: 0, t2: 0 }],
        ['tri_prism_net', 'Triangular prism', ['triangular prism', 'prism'], { o: 'v', t1: 2, t2: 2 }],
        ['tri_prism_net', 'Triangular prism', ['triangular prism', 'prism'], { o: 'v', t1: 0, t2: 2 }],
        ['tri_prism_net', 'Triangular prism', ['triangular prism', 'prism'], { o: 'h', t1: 0, t2: 0 }],
        ['tri_prism_net', 'Triangular prism', ['triangular prism', 'prism'], { o: 'h', t1: 0, t2: 2 }],
        ['poly_prism_net', 'Pentagonal prism', ['pentagonal prism'], { n: 5, o: 'h', p1: 2, p2: 2 }],
        ['poly_prism_net', 'Pentagonal prism', ['pentagonal prism'], { n: 5, o: 'h', p1: 1, p2: 3 }],
        ['poly_prism_net', 'Pentagonal prism', ['pentagonal prism'], { n: 5, o: 'h', p1: 0, p2: 4 }],
        ['poly_prism_net', 'Pentagonal prism', ['pentagonal prism'], { n: 5, o: 'v', p1: 2, p2: 2 }],
        ['poly_prism_net', 'Hexagonal prism', ['hexagonal prism'], { n: 6, o: 'h', p1: 2, p2: 2 }],
        ['poly_prism_net', 'Hexagonal prism', ['hexagonal prism'], { n: 6, o: 'h', p1: 1, p2: 4 }],
        ['poly_prism_net', 'Hexagonal prism', ['hexagonal prism'], { n: 6, o: 'h', p1: 0, p2: 5 }],
        ['poly_prism_net', 'Hexagonal prism', ['hexagonal prism'], { n: 6, o: 'v', p1: 2, p2: 3 }],
        ['tri_pyr_strip', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], { rot: 0 }],
        ['tri_pyr_strip', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'], { rot: 90 }],
        ['sq_pyr_45', 'Square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid'], { rot: 45 }],
        ['rect_pyr_v', 'Rectangular-based pyramid', ['rectangular-based pyramid', 'rectangular based pyramid', 'rectangular pyramid', 'pyramid'], { rot: 90 }],
        ['oct_pyr', 'Octagonal-based pyramid', ['octagonal-based pyramid', 'octagonal based pyramid', 'octagonal pyramid'], { n: 8 }],
      ],
      render([kind, canon, accepted, cfg]) {
        let shapes = '';
        if (kind === 'sq_pyr') {
          shapes = `<rect x="82" y="72" width="46" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 128,72 105,14" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,118 128,118 105,176" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 82,118 24,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="128,72 128,118 186,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'sq_pyr_rot') {
          shapes = `<rect x="82" y="72" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 128,72 105,22" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,118 128,118 105,168" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 82,118 32,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="128,72 128,118 178,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cube_t') {
          const sqs = [[25,75],[65,75],[105,75],[145,75],[65,35],[65,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'cube_cross') {
          const sqs = [[25,75],[65,75],[105,75],[145,75],[105,35],[105,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'cube_z') {
          const sqs = [[25,35],[65,35],[65,75],[105,75],[105,115],[145,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'tri_prism') {
          shapes = `<rect x="75" y="25" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="69" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="113" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,69 75,113 37,91" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="135,69 135,113 173,91" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'tri_prism_v') {
          shapes = `<rect x="35" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="79" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="123" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="79,62 123,62 101,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="79,126 123,126 101,164" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'tri_pyr') {
          shapes = `<polygon points="105,22 35,156 175,156" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="70,89 140,89 105,156" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cylinder') {
          shapes = `<rect x="40" y="68" width="130" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="44" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="146" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cyl_v') {
          shapes = `<rect x="76" y="30" width="58" height="130" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="52" cy="95" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="158" cy="95" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cuboid') {
          shapes = `<rect x="20" y="75" width="32" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="75" width="56" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="108" y="75" width="32" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="140" y="75" width="56" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="43" width="56" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="115" width="56" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cuboid_h') {
          shapes = `<rect x="75" y="16" width="60" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="46" width="60" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="94" width="60" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="124" width="60" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="45" y="46" width="30" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="135" y="46" width="30" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cone') {
          shapes = `<path d="M105,112 L48,54 A80,80 0 0,1 162,54 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="142" r="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'pent_pyr') {
          const pts = [];
          for (let i = 0; i < 5; i++) {
            const a = (i * 72 - 90) * Math.PI / 180;
            pts.push([105 + 34 * Math.cos(a), 95 + 34 * Math.sin(a)]);
          }
          let tris = '';
          for (let i = 0; i < 5; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 5];
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = mx - 105, dy = my - 95;
            const len = Math.hypot(dx, dy);
            const ax = mx + (dx / len) * 44, ay = my + (dy / len) * 44;
            tris += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          shapes = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>${tris}`;
        } else if (kind === 'hex_pyr') {
          const pts = [];
          for (let i = 0; i < 6; i++) {
            const a = (i * 60 - 90) * Math.PI / 180;
            pts.push([105 + 32 * Math.cos(a), 95 + 32 * Math.sin(a)]);
          }
          let tris = '';
          for (let i = 0; i < 6; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 6];
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = mx - 105, dy = my - 95;
            const len = Math.hypot(dx, dy);
            const ax = mx + (dx / len) * 42, ay = my + (dy / len) * 42;
            tris += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          shapes = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>${tris}`;
        } else if (kind === 'rect_pyr') {
          shapes = `<rect x="75" y="76" width="60" height="38" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,76 135,76 105,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,114 135,114 105,172" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,76 75,114 25,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="135,76 135,114 185,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cube_grid') {
          const cs = cfg.map(([c]) => c), rs = cfg.map(([, r]) => r);
          const minC = Math.min(...cs), maxC = Math.max(...cs);
          const minR = Math.min(...rs), maxR = Math.max(...rs);
          const cols = maxC - minC + 1, rows = maxR - minR + 1;
          const sz = Math.min(36, Math.floor(176 / cols), Math.floor(156 / rows));
          const ox = 105 - (cols * sz) / 2, oy = 95 - (rows * sz) / 2;
          shapes = cfg.map(([c, r]) => `<rect x="${(ox + (c - minC) * sz).toFixed(1)}" y="${(oy + (r - minR) * sz).toFixed(1)}" width="${sz}" height="${sz}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'cuboid_net') {
          const { o, a, b, c, t, bt } = cfg;
          const dims = [a, b, a, b], other = [b, a, b, a];
          const offs = [0, a, a + b, 2 * a + b];
          if (o === 'h') {
            const ox = (210 - 2 * (a + b)) / 2, sy = 95 - c / 2;
            shapes = dims.map((w, i) => `<rect x="${(ox + offs[i]).toFixed(1)}" y="${sy.toFixed(1)}" width="${w}" height="${c}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('')
              + `<rect x="${(ox + offs[t]).toFixed(1)}" y="${(sy - other[t]).toFixed(1)}" width="${dims[t]}" height="${other[t]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
              + `<rect x="${(ox + offs[bt]).toFixed(1)}" y="${(sy + c).toFixed(1)}" width="${dims[bt]}" height="${other[bt]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          } else {
            const oy = (190 - 2 * (a + b)) / 2, sx = 105 - c / 2;
            shapes = dims.map((h, i) => `<rect x="${sx.toFixed(1)}" y="${(oy + offs[i]).toFixed(1)}" width="${c}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('')
              + `<rect x="${(sx - other[t]).toFixed(1)}" y="${(oy + offs[t]).toFixed(1)}" width="${other[t]}" height="${dims[t]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
              + `<rect x="${(sx + c).toFixed(1)}" y="${(oy + offs[bt]).toFixed(1)}" width="${other[bt]}" height="${dims[bt]}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          }
        } else if (kind === 'cyl_net') {
          const { o, w, h, p1, p2 } = cfg;
          const r = 22, rx = 105 - w / 2, ry = 95 - h / 2;
          if (o === 'h') {
            shapes = `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="${(rx + w * p1).toFixed(1)}" cy="${(ry - r).toFixed(1)}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="${(rx + w * p2).toFixed(1)}" cy="${(ry + h + r).toFixed(1)}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          } else {
            shapes = `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="${(rx - r).toFixed(1)}" cy="${(ry + h * p1).toFixed(1)}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="${(rx + w + r).toFixed(1)}" cy="${(ry + h * p2).toFixed(1)}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          }
        } else if (kind === 'cone_net') {
          const { deg, rot } = cfg;
          const R = deg >= 160 ? 54 : 62;
          const br = (R * deg) / 360;
          const ay = 95 - (R + 2 * br) / 2;
          const a1 = ((90 - deg / 2) * Math.PI) / 180;
          const a2 = ((90 + deg / 2) * Math.PI) / 180;
          const x1 = 105 + R * Math.cos(a1), y1 = ay + R * Math.sin(a1);
          const x2 = 105 + R * Math.cos(a2), y2 = ay + R * Math.sin(a2);
          const la = deg > 180 ? 1 : 0;
          shapes = `<g transform="rotate(${rot} 105 95)">
            <path d="M105,${ay.toFixed(1)} L${x1.toFixed(1)},${y1.toFixed(1)} A${R},${R} 0 ${la},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="${(ay + R + br).toFixed(1)}" r="${br.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </g>`;
        } else if (kind === 'tri_prism_net') {
          const { o, t1, t2 } = cfg;
          const th = 36.4;
          if (o === 'v') {
            const rx = 73, ry = (i) => 32 + i * 42;
            shapes = [0, 1, 2].map((i) => `<rect x="${rx}" y="${ry(i)}" width="64" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('')
              + `<polygon points="${rx},${ry(t1)} ${rx},${ry(t1) + 42} ${(rx - th).toFixed(1)},${ry(t1) + 21}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
              + `<polygon points="${rx + 64},${ry(t2)} ${rx + 64},${ry(t2) + 42} ${(rx + 64 + th).toFixed(1)},${ry(t2) + 21}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          } else {
            const rx = (i) => 42 + i * 42, ry = 63;
            shapes = [0, 1, 2].map((i) => `<rect x="${rx(i)}" y="${ry}" width="42" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('')
              + `<polygon points="${rx(t1)},${ry} ${rx(t1) + 42},${ry} ${rx(t1) + 21},${(ry - th).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`
              + `<polygon points="${rx(t2)},${ry + 64} ${rx(t2) + 42},${ry + 64} ${rx(t2) + 21},${(ry + 64 + th).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          }
        } else if (kind === 'poly_prism_net') {
          const { n, o, p1, p2 } = cfg;
          const s = n === 5 ? 28 : 24, L = n === 5 ? 52 : 50;
          const ox = 105 - (n * s) / 2, ry = 95 - L / 2;
          const ap = s / (2 * Math.tan(Math.PI / n)), R = s / (2 * Math.sin(Math.PI / n));
          const makeCap = (idx, dir) => {
            const cx = ox + idx * s + s / 2;
            const edgeY = dir < 0 ? ry : ry + L;
            const cy = edgeY + dir * ap;
            const startA = dir < 0 ? (Math.PI / 2 + Math.PI / n) : (-Math.PI / 2 - Math.PI / n);
            const pts = Array.from({ length: n }, (_, k) => {
              const a = startA + k * ((2 * Math.PI) / n);
              return `${(cx + R * Math.cos(a)).toFixed(1)},${(cy + R * Math.sin(a)).toFixed(1)}`;
            }).join(' ');
            return `<polygon points="${pts}" fill="#f8fafc" stroke="#111" stroke-width="1.45"/>`;
          };
          const inner = Array.from({ length: n }, (_, i) => `<rect x="${(ox + i * s).toFixed(1)}" y="${ry.toFixed(1)}" width="${s}" height="${L}" fill="#fff" stroke="#111" stroke-width="1.45"/>`).join('')
            + makeCap(p1, -1) + makeCap(p2, 1);
          shapes = o === 'v' ? `<g transform="rotate(90 105 95)">${inner}</g>` : inner;
        } else if (kind === 'tri_pyr_strip') {
          const inner = `<polygon points="37.5,118.4 91.5,118.4 64.5,71.6" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="64.5,71.6 91.5,118.4 118.5,71.6" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="91.5,118.4 145.5,118.4 118.5,71.6" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="118.5,71.6 145.5,118.4 172.5,71.6" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          shapes = cfg.rot ? `<g transform="rotate(${cfg.rot} 105 95)">${inner}</g>` : inner;
        } else if (kind === 'sq_pyr_45') {
          shapes = `<g transform="rotate(45 105 95)">
            <rect x="84" y="74" width="42" height="42" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="84,74 126,74 105,30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="84,116 126,116 105,160" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="84,74 84,116 40,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="126,74 126,116 170,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </g>`;
        } else if (kind === 'rect_pyr_v') {
          shapes = `<rect x="86" y="65" width="38" height="60" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="86,65 124,65 105,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="86,125 124,125 105,172" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="86,65 86,125 34,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="124,65 124,125 176,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'oct_pyr') {
          const pts = [];
          for (let i = 0; i < 8; i++) {
            const a = ((i * 45 + 22.5) * Math.PI) / 180;
            pts.push([105 + 32 * Math.cos(a), 95 + 32 * Math.sin(a)]);
          }
          let tris = '';
          for (let i = 0; i < 8; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 8];
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = mx - 105, dy = my - 95;
            const len = Math.hypot(dx, dy);
            const ax = mx + (dx / len) * 38, ay = my + (dy / len) * 38;
            tris += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.35"/>`;
          }
          shapes = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.45"/>${tris}`;
        }
        return {
          promptHtml: `<p class="q-text">What is the name given to the shape that can be formed by the net above?</p>`,
          diagramHtml: `<svg viewBox="0 0 210 190" width="200" height="182" aria-label="Net of a 3D solid">${shapes}</svg>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${canon}</b> — Folding the faces along the edges forms a <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [[3, 3, 6, 5, 4, 3]],
        [[4, 2, 4, 7, 5, 4]],
        [[5, 6, 2, 5, 8, 5]],
        [[2, 7, 4, 2, 6, 2]],
        [[6, 3, 6, 1, 5, 6]],
        [[7, 4, 7, 3, 7, 2]],
        [[1, 4, 3, 1, 5, 1]],
        [[8, 5, 8, 4, 6, 8]],
        [[4, 9, 4, 3, 6, 4]],
        [[2, 5, 3, 5, 7, 5]],
        [[6, 2, 4, 6, 8, 6]],
        [[3, 7, 3, 5, 2, 3]],
        [[9, 4, 9, 6, 5, 9]],
        [[5, 1, 4, 5, 3, 5]],
        [[7, 6, 2, 7, 4, 7]],
        [[4, 8, 5, 8, 3, 8]],
        [[1, 0, 4, 0, 7, 0]], [[0, 3, 6, 0, 9, 0, 11]], [[5, 0, 8, 0, 11, 0]],
        [[0, 7, 10, 0, 1, 0, 3]], [[9, 0, 12, 0, 3, 0]], [[5, 1, 8, 1, 11, 1]],
        [[1, 7, 10, 1, 2, 1, 4]], [[9, 1, 12, 1, 4, 1]], [[1, 11, 3, 1, 6, 1, 8]],
        [[2, 1, 5, 1, 8, 1]], [[8, 2, 11, 2, 3, 2]], [[2, 10, 1, 2, 5, 2, 7]],
        [[12, 2, 4, 2, 7, 2]], [[2, 3, 6, 2, 9, 2, 11]], [[5, 2, 8, 2, 11, 2]],
        [[11, 3, 2, 3, 6, 3]], [[3, 1, 5, 3, 8, 3, 10]], [[4, 3, 7, 3, 10, 3]],
        [[3, 6, 9, 3, 12, 3, 2]], [[8, 3, 11, 3, 2, 3]], [[2, 4, 6, 4, 9, 4]],
        [[4, 5, 8, 4, 11, 4, 1]], [[7, 4, 10, 4, 1, 4]], [[4, 9, 12, 4, 3, 4, 6]],
        [[11, 4, 2, 4, 6, 4]], [[6, 5, 9, 5, 12, 5]], [[5, 8, 11, 5, 2, 5, 4]],
        [[10, 5, 1, 5, 4, 5]], [[5, 12, 3, 5, 7, 5, 9]], [[2, 5, 6, 5, 9, 5]],
        [[9, 6, 12, 6, 3, 6]], [[6, 11, 2, 6, 5, 6, 8]], [[1, 6, 4, 6, 8, 6]],
        [[6, 3, 7, 6, 10, 6, 12]], [[5, 6, 9, 6, 12, 6]], [[12, 7, 3, 7, 6, 7]],
        [[7, 2, 5, 7, 9, 7, 11]], [[4, 7, 8, 7, 11, 7]], [[7, 6, 10, 7, 1, 7, 3]],
        [[9, 7, 12, 7, 3, 7]], [[3, 8, 6, 8, 10, 8]], [[8, 5, 9, 8, 12, 8, 2]],
        [[7, 8, 11, 8, 2, 8]], [[8, 10, 1, 8, 4, 8, 6]], [[12, 8, 3, 8, 6, 8]],
      ],
      render([scores]) {
        const freq = {};
        scores.forEach((n) => { freq[n] = (freq[n] || 0) + 1; });
        let mode = scores[0], best = 0;
        Object.entries(freq).forEach(([k, v]) => { if (v > best) { best = v; mode = Number(k); } });
        return {
          promptHtml: `<p class="q-text"><u>Item 12</u> refers to the information given below.</p>
            <div class="num-box" style="margin:8px auto;">${scores.map((n) => `<span>${n}</span>`).join(', ')}</div>
            <p class="q-text">The numbers above represent the goals scored by a team in ${scores.length} different matches.</p>
            <p class="q-text" style="margin-top:6px;">What is the mode of the scores above?</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The mode is the number that appears most often; <b>${mode}</b> appears ${best} times.`,
        };
      },
    },

    // ========================== SECTION II (Q13–Q29, Q36–Q38; 2 marks each) ==========================
    {
      id: 'q13', number: 13, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [875, 261], [748, 385], [694, 427], [586, 659],
        [937, 284], [468, 753], [829, 396], [645, 578],
        [793, 468], [527, 694], [864, 359], [718, 495],
        [956, 378], [673, 489], [842, 569], [789, 634],
        [317, 186], [354, 239], [391, 292], [428, 345], [465, 398], [502, 451],
        [539, 504], [576, 557], [613, 610], [650, 663], [687, 716], [724, 769],
        [761, 822], [798, 875], [835, 238], [872, 291], [909, 344], [946, 397],
        [333, 450], [370, 503], [407, 556], [444, 609], [481, 662], [518, 715],
        [555, 768], [592, 821], [629, 874], [666, 237], [703, 290], [740, 343],
        [777, 396], [814, 449], [851, 502], [888, 555], [925, 608], [962, 661],
        [349, 714], [386, 767], [423, 820], [460, 873], [497, 236], [534, 289],
        [571, 342], [608, 395], [645, 448],
      ],
      render([a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">What is the sum of ${a} and ${b}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [2082, 3614], [1475, 4231], [2368, 5142], [1894, 4520],
        [3056, 6423], [1647, 5012], [2785, 6241], [1539, 4305],
        [3468, 7124], [2195, 5630], [1748, 4823], [2659, 6104],
        [3284, 7051], [1927, 5413], [2476, 6320], [1685, 4532],
        [1143, 2377], [1340, 2837], [1537, 3297], [1734, 3757], [1931, 4217], [2128, 4677],
        [2325, 5137], [2522, 5597], [2719, 6057], [2916, 6517], [3113, 6977], [3310, 7437],
        [3507, 7897], [3704, 8357], [3901, 8817], [1298, 6477], [1495, 2837], [1692, 3297],
        [1889, 3757], [2086, 4217], [2283, 4677], [2480, 5137], [2677, 5597], [2874, 6057],
        [3071, 6517], [3268, 6977], [3465, 7437], [3662, 7897], [3859, 8357], [1256, 6017],
        [1453, 6477], [1650, 6937], [1847, 3297], [2044, 3757], [2241, 4217], [2438, 4677],
        [2635, 5137], [2832, 5597], [3029, 6057], [3226, 6517], [3423, 6977], [3620, 7437],
        [3817, 7897], [1214, 5557], [1411, 6017],
      ],
      render([a, b]) {
        const hi = Math.max(a, b), lo = Math.min(a, b);
        const ans = hi - lo;
        return {
          promptHtml: `<p class="q-text">Find the difference between ${a} and ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${hi} &minus; ${lo} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [638, 24], [527, 23], [468, 32], [715, 26],
        [384, 25], [642, 34], [519, 28], [476, 35],
        [683, 27], [594, 31], [429, 36], [736, 22],
        [548, 29], [617, 33], [485, 38], [724, 25],
        [214, 12], [261, 13], [308, 14], [355, 15], [402, 16], [449, 17],
        [496, 18], [543, 19], [590, 21], [637, 22], [684, 23], [731, 24],
        [778, 25], [825, 26], [872, 27], [249, 28], [296, 29], [343, 31],
        [390, 32], [437, 33], [484, 34], [531, 35], [578, 36], [625, 37],
        [672, 38], [719, 39], [766, 41], [813, 42], [860, 43], [237, 44],
        [284, 45], [331, 46], [378, 47], [425, 48], [472, 12], [519, 13],
        [566, 14], [613, 15], [660, 16], [707, 17], [754, 18], [801, 19],
        [848, 21], [225, 22], [272, 23],
      ],
      render([a, b]) {
        const ans = a * b;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">What is the product of ${a} and ${b}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${fmt(a * Math.floor(b / 10) * 10)} + ${fmt(a * (b % 10))} = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [824, 8], [618, 6], [728, 7], [936, 9],
        [428, 4], [535, 5], [642, 6], [856, 8],
        [749, 7], [954, 9], [832, 8], [636, 6],
        [545, 5], [763, 7], [927, 9], [848, 8],
        [210, 2], [318, 3], [424, 4], [525, 5], [624, 6], [721, 7],
        [816, 8], [872, 8], [972, 9], [612, 3], [816, 4], [612, 2],
        [921, 3], [818, 2], [315, 3], [420, 4], [520, 5], [714, 7],
        [864, 8], [963, 9], [418, 2], [812, 4], [610, 2], [918, 3],
        [816, 2], [312, 3], [416, 4], [515, 5], [612, 6], [654, 6],
        [756, 7], [416, 2], [627, 3], [836, 4], [915, 3], [814, 2],
        [218, 2], [412, 4], [510, 5], [648, 6], [945, 9], [414, 2],
        [624, 3], [832, 4], [912, 3],
      ],
      render([a, b]) {
        const ans = a / b;
        return {
          promptHtml: `<p class="q-text">Divide ${a} by ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &divide; ${b} = <b>${ans}</b> (remember the 0 placeholder in the tens place).`,
        };
      },
    },

    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [37],
      variants: [
        [10, 7], [9, 8], [12, 5], [8, 9], [11, 6], [7, 13], [6, 15], [10, 14],
        [12, 9], [9, 11], [11, 8], [8, 12], [7, 9], [12, 13], [10, 16], [9, 15],
        [4, 4], [5, 6], [6, 8], [7, 11], [8, 13], [10, 17],
        [11, 19], [12, 23], [14, 5], [15, 7], [4, 9], [5, 12],
        [6, 14], [7, 16], [8, 18], [9, 21], [11, 4], [12, 6],
        [13, 8], [14, 11], [15, 13], [4, 15], [5, 17], [6, 19],
        [7, 23], [9, 5], [11, 9], [12, 12], [13, 14], [14, 16],
        [15, 18], [4, 21], [6, 4], [7, 6], [8, 8], [10, 13],
        [11, 15], [12, 17], [13, 19], [14, 23], [4, 5], [5, 7],
        [6, 9], [7, 12], [8, 14],
      ],
      render([root, add]) {
        const sq = root * root;
        const ans = root + add;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${sq}</span></span> + ${add} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${sq} = ${root}; ${root} + ${add} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [55, 57],
      variants: [
        [4, 1, 5, 2, 3, 10],
        [3, 1, 4, 2, 3, 8],
        [5, 1, 3, 1, 1, 6],
        [2, 2, 5, 3, 1, 10],
        [4, 1, 6, 3, 5, 12],
        [6, 1, 4, 2, 5, 8],
        [3, 2, 3, 1, 1, 6],
        [5, 3, 5, 2, 1, 10],
        [2, 1, 2, 4, 1, 8],
        [3, 3, 4, 1, 1, 8],
        [4, 2, 5, 1, 3, 10],
        [6, 1, 3, 2, 1, 9],
        [5, 1, 4, 3, 3, 12],
        [2, 5, 6, 3, 1, 12],
        [4, 1, 2, 2, 3, 10],
        [3, 2, 5, 4, 2, 15],
        [1, 1, 2, 2, 1, 4], [1, 2, 3, 3, 8, 9], [1, 2, 5, 2, 7, 10], [1, 3, 5, 3, 11, 15],
        [1, 2, 3, 2, 1, 5], [2, 2, 3, 5, 2, 9], [2, 1, 5, 4, 7, 10], [2, 3, 5, 5, 2, 15],
        [2, 1, 3, 4, 1, 5], [3, 1, 3, 2, 5, 9], [3, 3, 4, 5, 7, 12], [3, 2, 5, 2, 11, 15],
        [3, 1, 2, 5, 1, 5], [4, 2, 3, 3, 5, 6], [4, 1, 4, 2, 7, 12], [4, 2, 5, 4, 2, 15],
        [4, 1, 3, 1, 1, 4], [5, 1, 2, 4, 11, 12], [5, 3, 4, 3, 5, 8], [5, 1, 5, 1, 11, 15],
        [5, 5, 6, 2, 1, 12], [6, 1, 2, 5, 9, 10], [6, 1, 4, 5, 5, 8], [6, 1, 5, 3, 2, 15],
        [6, 1, 6, 4, 1, 12], [1, 1, 2, 4, 7, 8], [1, 2, 3, 4, 7, 12], [1, 4, 5, 2, 3, 10],
        [1, 4, 5, 3, 8, 15], [2, 1, 2, 5, 5, 6], [2, 1, 3, 1, 7, 12], [2, 3, 5, 4, 3, 10],
        [2, 4, 5, 5, 1, 15], [2, 2, 3, 4, 4, 5], [3, 2, 3, 2, 7, 9], [3, 2, 5, 1, 3, 10],
        [3, 3, 5, 2, 8, 15], [3, 1, 3, 1, 4, 5], [4, 2, 3, 4, 1, 9], [4, 1, 5, 3, 3, 10],
        [4, 3, 5, 4, 1, 15], [4, 1, 2, 2, 4, 5], [5, 1, 3, 1, 4, 9], [5, 3, 4, 4, 5, 12],
        [5, 2, 5, 1, 8, 15],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const totalNum = (w1 * d1 + n1) * (lcm / d1) + (w2 * d2 + n2) * (lcm / d2);
        const w = Math.floor(totalNum / lcm);
        const r = totalNum % lcm;
        const g = gcd(r, lcm);
        const rn = r / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text">What is the sum of ${S.mixed(w1, n1, d1)} and ${S.mixed(w2, n2, d2)}?</p>`,
          diagramHtml: '',
          answer: { str, dec: totalNum / lcm },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to denominator ${lcm}: ${w1} ${n1 * (lcm / d1)}/${lcm} + ${w2} ${n2 * (lcm / d2)}/${lcm} = ${w1 + w2} ${n1 * (lcm / d1) + n2 * (lcm / d2)}/${lcm} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [7, 1, 2, 8, 2, 3],
        [4, 1, 3, 6, 3, 4],
        [5, 1, 4, 7, 2, 3],
        [3, 2, 5, 5, 1, 2],
        [6, 1, 2, 9, 4, 5],
        [2, 1, 3, 5, 3, 5],
        [4, 1, 4, 8, 5, 6],
        [5, 1, 5, 7, 3, 4],
        [3, 1, 2, 6, 5, 6],
        [7, 1, 4, 9, 1, 2],
        [2, 2, 3, 5, 5, 6],
        [4, 1, 5, 6, 7, 10],
        [6, 1, 3, 8, 3, 4],
        [3, 1, 4, 7, 2, 5],
        [5, 1, 6, 8, 3, 4],
        [4, 3, 5, 9, 7, 8],
        [2, 1, 2, 3, 2, 3], [2, 1, 5, 5, 3, 8], [3, 1, 3, 5, 4, 5], [3, 2, 3, 7, 7, 8],
        [4, 2, 3, 7, 5, 6], [4, 3, 5, 7, 5, 6], [5, 1, 4, 6, 4, 5], [6, 1, 2, 7, 3, 5],
        [6, 4, 5, 9, 7, 8], [7, 3, 5, 11, 3, 4], [7, 1, 6, 9, 7, 8], [2, 3, 5, 6, 9, 10],
        [3, 1, 4, 6, 1, 3], [3, 2, 5, 6, 5, 8], [4, 3, 4, 7, 5, 6], [4, 1, 4, 5, 7, 8],
        [5, 1, 5, 9, 9, 10], [5, 1, 2, 9, 7, 8], [6, 1, 6, 8, 3, 4], [7, 1, 3, 9, 3, 5],
        [7, 1, 3, 11, 7, 8], [2, 1, 3, 5, 5, 6], [2, 2, 5, 5, 5, 6], [3, 1, 4, 4, 3, 5],
        [4, 2, 5, 8, 1, 2], [4, 3, 5, 7, 7, 8], [5, 2, 5, 9, 3, 4], [5, 1, 6, 7, 5, 8],
        [6, 3, 5, 10, 7, 10], [7, 2, 3, 9, 3, 4], [7, 1, 5, 10, 7, 8], [2, 1, 4, 5, 5, 6],
        [2, 1, 4, 3, 5, 8], [3, 1, 5, 7, 7, 10], [3, 1, 2, 7, 5, 8], [4, 1, 6, 6, 1, 4],
        [5, 1, 3, 7, 2, 5], [5, 1, 3, 9, 5, 8], [6, 1, 4, 8, 1, 2], [6, 1, 5, 9, 5, 6],
        [7, 1, 4, 8, 2, 5], [2, 1, 5, 6, 1, 2], [2, 3, 5, 5, 5, 8], [3, 1, 5, 7, 3, 4],
        [3, 1, 6, 5, 3, 8],
      ],
      render([wa, na, da, wb, nb, db], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (da * db) / gcd(da, db);
        const diffNum = (wb * db + nb) * (lcm / db) - (wa * da + na) * (lcm / da);
        const w = Math.floor(diffNum / lcm);
        const r = diffNum % lcm;
        const g = gcd(r, lcm);
        const rn = r / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Take ${S.mixed(wa, na, da)} from ${S.mixed(wb, nb, db)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: diffNum / lcm },
          solutionHtml: `<b>Answer: ${str}</b> — ${wb} ${nb}/${db} &minus; ${wa} ${na}/${da} = ${wb} ${nb * (lcm / db)}/${lcm} &minus; ${wa} ${na * (lcm / da)}/${lcm} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [63],
      variants: [
        [1, 7, 8, 1, 3],
        [1, 3, 5, 1, 4],
        [2, 1, 4, 1, 3],
        [1, 2, 3, 1, 5],
        [2, 2, 5, 1, 4],
        [1, 4, 5, 1, 3],
        [2, 1, 2, 1, 5],
        [1, 5, 7, 1, 4],
        [2, 1, 3, 2, 7],
        [1, 5, 9, 3, 7],
        [1, 3, 7, 1, 5],
        [2, 2, 3, 1, 4],
        [1, 3, 4, 2, 7],
        [3, 1, 3, 1, 5],
        [2, 1, 6, 3, 13],
        [1, 5, 6, 3, 11],
        [1, 1, 2, 1, 3], [1, 1, 3, 7, 12], [1, 3, 4, 8, 11], [1, 4, 5, 2, 3],
        [1, 1, 7, 5, 8], [1, 4, 7, 10, 11], [1, 3, 8, 9, 11], [1, 5, 9, 1, 2],
        [2, 1, 2, 3, 5], [2, 2, 3, 3, 10], [2, 1, 5, 5, 9], [2, 4, 5, 2, 7],
        [2, 3, 7, 7, 9], [2, 3, 8, 2, 3], [2, 4, 9, 3, 11], [2, 7, 10, 4, 9],
        [3, 1, 3, 9, 10], [3, 3, 4, 8, 9], [3, 3, 5, 10, 11], [3, 3, 7, 1, 3],
        [3, 6, 7, 7, 12], [3, 4, 9, 9, 11], [3, 3, 10, 9, 11], [4, 1, 3, 6, 11],
        [4, 1, 5, 1, 7], [4, 4, 5, 5, 7], [4, 2, 7, 7, 8], [4, 6, 7, 7, 10],
        [4, 1, 9, 3, 4], [4, 8, 9, 9, 11], [1, 1, 3, 3, 5], [1, 1, 4, 7, 10],
        [1, 2, 5, 10, 11], [1, 5, 6, 6, 7], [1, 3, 7, 7, 10], [1, 1, 8, 4, 9],
        [1, 1, 9, 9, 11], [1, 1, 10, 4, 11], [2, 1, 3, 9, 10], [2, 3, 4, 4, 7],
        [2, 2, 5, 1, 12], [2, 1, 7, 7, 9], [2, 6, 7, 1, 5], [2, 2, 9, 1, 5],
        [2, 1, 10, 1, 7],
      ],
      render([w, n, d, mn, md], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const imp = w * d + n;
        const pNum = imp * mn, pDen = d * md;
        const g = gcd(pNum, pDen);
        const sn = pNum / g, sd = pDen / g;
        const str = sn >= sd ? (sn % sd === 0 ? `${sn / sd}` : `${Math.floor(sn / sd)} ${sn % sd}/${sd}`) : `${sn}/${sd}`;
        return {
          promptHtml: `<p class="q-text">Multiply ${S.mixed(w, n, d)} by ${S.frac(mn, md)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: pNum / pDen },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to improper fraction: ${imp}/${d} &times; ${mn}/${md} = ${pNum}/${pDen} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [64],
      variants: [
        [8, 2, 3], [6, 3, 4], [10, 2, 5], [9, 3, 5],
        [12, 3, 4], [15, 5, 6], [14, 2, 3], [16, 4, 5],
        [12, 2, 5], [18, 3, 4], [20, 4, 7], [10, 5, 8],
        [9, 3, 8], [15, 3, 5], [14, 7, 9], [16, 2, 3],
        [4, 2, 3], [24, 3, 4], [21, 3, 5], [4, 2, 7], [24, 3, 7], [28, 7, 8],
        [28, 4, 9], [18, 3, 10], [16, 2, 5], [28, 4, 5], [6, 3, 7], [10, 5, 7],
        [15, 5, 8], [16, 2, 9], [21, 7, 9], [6, 2, 3], [4, 2, 5], [24, 3, 5],
        [6, 2, 7], [8, 4, 7], [12, 3, 8], [4, 2, 9], [10, 5, 9], [21, 3, 10],
        [9, 3, 4], [6, 3, 5], [10, 5, 6], [9, 3, 7], [15, 5, 7], [20, 5, 8],
        [8, 4, 9], [28, 7, 9], [6, 2, 5], [8, 4, 5], [8, 2, 7], [12, 4, 7],
        [15, 3, 8], [6, 2, 9], [15, 5, 9], [24, 3, 10], [12, 3, 7], [20, 5, 7],
        [25, 5, 8], [12, 4, 9], [6, 3, 10],
      ],
      render([whole, num, den], S) {
        const ans = (whole * den) / num;
        return {
          promptHtml: `<p class="q-text">Divide ${whole} by ${S.frac(num, den)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${whole} &divide; ${num}/${den} = ${whole} &times; ${den}/${num} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [82, 87],
      variants: [
        ['Kyle', 'Kareem', 2.5, 1.35],
        ['Maya', 'Sasha', 3.4, 1.75],
        ['Devon', 'Tariq', 4.2, 2.45],
        ['Asha', 'Priya', 1.8, 1.65],
        ['Liam', 'Noah', 5.6, 1.85],
        ['Zara', 'Nadia', 2.9, 1.45],
        ['Rohan', 'Ravi', 3.7, 2.15],
        ['Chloe', 'Amara', 4.5, 1.95],
        ['Jaden', 'Caleb', 2.3, 1.85],
        ['Tessa', 'Leah', 6.1, 2.35],
        ['Marcus', 'Andre', 3.8, 1.55],
        ['Krystal', 'Renee', 4.9, 2.25],
        ['Nikhil', 'Sunil', 2.7, 1.95],
        ['Dante', 'Kevon', 5.2, 2.65],
        ['Shania', 'Mikaela', 3.6, 1.85],
        ['Elijah', 'Isaiah', 4.4, 2.75],
        ['Aiden', 'Malik', 1.4, 1.15], ['Brianna', 'Kayla', 2.1, 2.25], ['Darius', 'Jerome', 2.8, 3.35],
        ['Elena', 'Sofia', 3.5, 4.45], ['Gavin', 'Kieran', 4.2, 2.15], ['Hannah', 'Naomi', 4.9, 3.25],
        ['Isaac', 'Micah', 5.6, 4.35], ['Jasmine', 'Talia', 6.3, 2.05], ['Kieran', 'Tristan', 7, 3.15],
        ['Laila', 'Samira', 1.9, 4.25], ['Mateo', 'Lucas', 2.6, 1.95], ['Nia', 'Zuri', 3.3, 3.05],
        ['Omar', 'Yusuf', 4, 4.15], ['Paige', 'Claire', 4.7, 1.85], ['Quentin', 'Xavier', 5.4, 2.95],
        ['Rachel', 'Miriam', 6.1, 4.05], ['Sanjay', 'Vikram', 6.8, 1.75], ['Tiana', 'Keisha', 1.7, 2.85],
        ['Umar', 'Zaid', 2.4, 3.95], ['Vanessa', 'Alana', 3.1, 1.65], ['Wesley', 'Nathan', 3.8, 2.75],
        ['Yara', 'Selena', 4.5, 3.85], ['Zion', 'Micah', 5.2, 1.55], ['Anika', 'Meera', 5.9, 2.65],
        ['Brandon', 'Justin', 6.6, 3.75], ['Camila', 'Valeria', 1.5, 1.45], ['Damian', 'Adrian', 2.2, 2.55],
        ['Faith', 'Grace', 2.9, 3.65], ['Hector', 'Carlos', 3.6, 1.35], ['Imani', 'Kendra', 4.3, 2.45],
        ['Jordan', 'Taylor', 5, 3.55], ['Kendra', 'Simone', 5.7, 1.25], ['Landon', 'Owen', 6.4, 2.35],
        ['Melissa', 'Natalie', 7.1, 3.45], ['Nolan', 'Ethan', 2, 1.15], ['Olivia', 'Emily', 2.7, 2.25],
        ['Preston', 'Dylan', 3.4, 3.35], ['Rebekah', 'Esther', 4.1, 4.45], ['Samuel', 'Daniel', 4.8, 2.15],
        ['Trinity', 'Ariana', 5.5, 3.25], ['Victor', 'Julian', 6.2, 4.35], ['Willow', 'Autumn', 6.9, 2.05],
        ['Xavier', 'Dominic', 1.8, 3.15], ['Yasmin', 'Farah', 2.5, 4.25], ['Zachary', 'Gabriel', 3.2, 1.95],
      ],
      render([n1, n2, d1, more]) {
        const ans = Number((d1 + more).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} ran ${d1} km. ${n2} ran ${more.toFixed(2)} km more than ${n1}. What distance in kilometres did ${n2} run?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} km</b> — ${d1.toFixed(2)} km + ${more.toFixed(2)} km = <b>${ans.toFixed(2)} km</b>.`,
        };
      },
    },

    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [9.44, 0.2], [8.64, 0.2], [7.38, 0.3], [6.48, 0.4],
        [9.25, 0.5], [8.46, 0.6], [7.56, 0.3], [6.72, 0.4],
        [8.75, 0.5], [9.12, 0.8], [5.84, 0.2], [7.92, 0.6],
        [6.93, 0.3], [9.36, 0.4], [8.25, 0.5], [9.68, 0.8],
        [3.02, 0.2], [3.94, 0.2], [4.86, 0.2], [5.78, 0.2], [6.72, 0.2], [7.64, 0.2],
        [8.56, 0.2], [9.48, 0.2], [3.84, 0.3], [5.07, 0.3], [6.33, 0.3], [8.79, 0.3],
        [10.02, 0.3], [11.25, 0.3], [12.48, 0.3], [13.71, 0.3], [14.94, 0.3], [6.16, 0.4],
        [8.04, 0.4], [9.88, 0.4], [11.72, 0.4], [13.56, 0.4], [15.44, 0.4], [17.28, 0.4],
        [19.12, 0.4], [7.45, 0.5], [11.15, 0.5], [14.85, 0.5], [18.55, 0.5], [8.28, 0.6],
        [11.04, 0.6], [13.86, 0.6], [16.62, 0.6], [19.38, 0.6], [9.94, 0.7], [12.81, 0.7],
        [15.68, 0.7], [18.55, 0.7], [10.64, 0.8], [14.32, 0.8], [18.08, 0.8], [11.61, 0.9],
        [15.39, 0.9], [19.08, 0.9], [3.68, 0.2],
      ],
      render([a, b]) {
        const ans = Number((a / b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Divide ${a.toFixed(2)} by ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10: ${(a * 10).toFixed(1)} &divide; ${Math.round(b * 10)} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94],
      variants: [
        [12, 50], [15, 40], [20, 65], [25, 84],
        [10, 95], [16, 50], [18, 50], [30, 70],
        [15, 60], [24, 50], [35, 40], [40, 75],
        [12, 75], [25, 64], [15, 80], [20, 85],
        [5, 20], [8, 300], [12, 125], [16, 100], [20, 90], [25, 60],
        [30, 150], [35, 120], [40, 250], [50, 75], [60, 125], [80, 25],
        [5, 90], [10, 60], [15, 30], [18, 25], [20, 200], [25, 160],
        [32, 25], [35, 300], [45, 60], [50, 150], [60, 300], [80, 80],
        [5, 240], [10, 125], [15, 100], [18, 200], [24, 75], [30, 25],
        [32, 200], [40, 60], [45, 160], [60, 20], [75, 80], [80, 160],
        [8, 100], [10, 300], [15, 250], [20, 40], [24, 300], [30, 80],
        [35, 50], [40, 125], [50, 25],
      ],
      render([pct, amt]) {
        const ans = (pct * amt) / 100;
        return {
          promptHtml: `<p class="q-text">Calculate ${pct}% of $${amt.toFixed(2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — (${pct} &divide; 100) &times; $${amt.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [4, 4, [[2,0],[4,2],[2,4],[0,2]], 1],
        [6, 4, [[3,0],[6,2],[3,4],[0,2]], 1],
        [4, 6, [[2,0],[4,3],[2,6],[0,3]], 1],
        [6, 6, [[3,0],[6,3],[3,6],[0,3]], 1],
        [5, 4, [[1,0],[4,0],[5,4],[0,4]], 1],
        [6, 4, [[1,0],[5,0],[6,4],[0,4]], 1],
        [4, 4, [[0,0],[4,2],[2,4],[0,2]], 1],
        [6, 4, [[0,4],[3,0],[6,4]], 1],
        [5, 4, [[0,4],[2,0],[5,4]], 1],
        [6, 4, [[1,1],[5,1],[5,3],[1,3]], 1],
        [6, 4, [[2,0],[5,0],[6,2],[5,4],[2,4],[1,2]], 1],
        [4, 4, [[1,0],[3,0],[4,2],[3,4],[1,4],[0,2]], 1],
        [6, 4, [[0,0],[4,0],[6,4],[2,4]], 1],
        [5, 4, [[1,0],[5,0],[4,4],[0,4]], 1],
        [6, 4, [[0,2],[2,0],[6,2],[2,4]], 1],
        [4, 4, [[0,4],[2,0],[4,4]], 1],
        [6, 5, [[3, 0], [6, 2], [3, 5], [0, 2]], 1],
        [6, 5, [[0, 5], [2, 0], [6, 5]], 1],
        [6, 5, [[1, 0], [5, 0], [6, 5], [0, 5]], 1],
        [6, 5, [[0, 0], [4, 0], [6, 5], [2, 5]], 1],
        [6, 5, [[2, 0], [6, 0], [4, 5], [0, 5]], 1],
        [5, 5, [[2, 0], [5, 2], [3, 5], [0, 3]], 1],
        [5, 5, [[0, 0], [5, 1], [4, 5], [1, 4]], 1],
        [5, 5, [[1, 0], [4, 0], [5, 3], [2, 5], [0, 3]], 1],
        [6, 4, [[0, 2], [3, 0], [6, 1], [4, 4], [1, 4]], 1],
        [6, 4, [[0, 0], [6, 0], [4, 4], [2, 4]], 1],
        [6, 4, [[0, 4], [1, 1], [5, 1], [6, 4]], 1],
        [6, 4, [[0, 0], [3, 2], [6, 0], [6, 4], [0, 4]], 1],
        [6, 4, [[0, 0], [6, 0], [6, 4], [3, 2], [0, 4]], 1],
        [6, 4, [[0, 2], [2, 0], [4, 0], [6, 2], [4, 4], [2, 4]], 1],
        [6, 4, [[0, 1], [3, 0], [6, 1], [6, 3], [3, 4], [0, 3]], 1],
        [5, 4, [[0, 0], [3, 0], [5, 2], [3, 4], [0, 4]], 1],
        [5, 4, [[2, 0], [5, 0], [5, 4], [2, 4], [0, 2]], 1],
        [6, 5, [[1, 0], [5, 0], [5, 2], [6, 2], [3, 5], [0, 2], [1, 2]], 1],
        [6, 5, [[3, 0], [6, 3], [5, 3], [5, 5], [1, 5], [1, 3], [0, 3]], 1],
        [6, 5, [[0, 0], [6, 0], [6, 2], [4, 2], [4, 5], [2, 5], [2, 2], [0, 2]], 1],
        [6, 5, [[2, 0], [4, 0], [4, 3], [6, 3], [6, 5], [0, 5], [0, 3], [2, 3]], 1],
        [6, 4, [[0, 0], [2, 0], [2, 2], [6, 2], [6, 4], [0, 4]], 1],
        [6, 4, [[4, 0], [6, 0], [6, 4], [0, 4], [0, 2], [4, 2]], 1],
        [5, 5, [[1, 0], [4, 0], [4, 2], [5, 2], [5, 5], [0, 5], [0, 2], [1, 2]], 1],
        [5, 5, [[2, 0], [3, 0], [3, 2], [5, 2], [5, 3], [3, 3], [3, 5], [2, 5], [2, 3], [0, 3], [0, 2], [2, 2]], 1],
        [6, 6, [[2, 0], [4, 0], [4, 2], [6, 2], [6, 4], [4, 4], [4, 6], [2, 6], [2, 4], [0, 4], [0, 2], [2, 2]], 1],
        [6, 6, [[1, 0], [5, 0], [6, 3], [5, 6], [1, 6], [0, 3]], 1],
        [6, 6, [[0, 3], [3, 0], [6, 3], [3, 5]], 1],
        [6, 6, [[0, 6], [3, 0], [6, 6], [3, 4]], 1],
        [6, 6, [[0, 0], [6, 0], [3, 6]], 1],
        [5, 4, [[0, 4], [1, 0], [4, 0], [5, 4]], 2],
        [4, 4, [[2, 0], [4, 2], [2, 4], [0, 2]], 2],
        [6, 4, [[3, 0], [6, 2], [3, 4], [0, 2]], 2],
        [4, 4, [[1, 0], [3, 0], [4, 2], [3, 4], [1, 4], [0, 2]], 2],
        [6, 4, [[1, 0], [5, 0], [6, 4], [0, 4]], 2],
        [6, 4, [[0, 4], [3, 0], [6, 4]], 2],
        [5, 4, [[0, 0], [4, 0], [5, 4], [1, 4]], 2],
        [6, 4, [[0, 0], [2, 0], [2, 2], [4, 2], [4, 0], [6, 0], [6, 4], [0, 4]], 2],
        [6, 4, [[0, 0], [6, 0], [6, 4], [4, 4], [4, 2], [2, 2], [2, 4], [0, 4]], 2],
        [5, 4, [[0, 2], [2, 0], [5, 2], [2, 4]], 2],
        [4, 4, [[2, 0], [4, 2], [2, 4], [0, 2]], 4],
        [6, 4, [[0, 4], [3, 0], [6, 4]], 4],
        [5, 4, [[1, 0], [4, 0], [5, 4], [0, 4]], 4],
        [6, 4, [[1, 1], [5, 1], [5, 3], [1, 3]], 4],
        [4, 4, [[0, 0], [4, 0], [4, 4], [2, 4], [2, 2], [0, 2]], 4],
      ],
      render([cols, rows, verts, sqArea]) {
        // Exact shoelace formula for polygon area in grid squares
        let s = 0;
        for (let i = 0; i < verts.length; i++) {
          const [x1, y1] = verts[i], [x2, y2] = verts[(i + 1) % verts.length];
          s += x1 * y2 - x2 * y1;
        }
        const sqs = Math.abs(s) / 2;
        const ans = sqs * sqArea;
        const cell = 30, ox = 12, oy = 12;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#111" stroke-width="1.15"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#111" stroke-width="1.15"/>`;
        const pts = verts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(260, ox * 2 + cols * cell)}" height="${oy * 2 + rows * cell}" aria-label="Shaded region on grid">
          <polygon points="${pts}" fill="#6b7280"/>
          ${grid}
          <polygon points="${pts}" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">If each small square has an area of ${sqArea} cm<sup>2</sup>, find the area of the shaded region.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Counting full squares and combining partial triangles gives ${sqs} small squares &times; ${sqArea} cm&sup2; = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [137],
      variants: [
        [14], [7], [21], [28], [35], [42], [49], [56],
        [63], [70], [3.5], [10.5], [17.5], [24.5], [31.5], [38.5],
        [45.5], [52.5], [59.5], [66.5], [73.5], [77],
        [80.5], [84], [87.5], [91], [94.5], [98],
        [101.5], [105], [108.5], [112], [115.5], [119],
        [122.5], [126], [129.5], [133], [136.5], [140],
        [143.5], [147], [150.5], [154], [157.5], [161],
        [164.5], [168], [171.5], [175], [178.5], [182],
        [185.5], [189], [192.5], [196], [199.5], [203],
        [206.5], [210], [213.5],
      ],
      render([r], S) {
        const ans = Number(((2 * 22 * r) / 7).toFixed(2));
        const svg = `<svg viewBox="0 0 160 150" width="150" height="140" aria-label="Circle with radius ${r} m">
          <circle cx="80" cy="75" r="56" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <circle cx="80" cy="75" r="2.8" fill="#111"/>
          <line x1="80" y1="75" x2="122" y2="38" stroke="#111" stroke-width="1.4"/>
          <text x="95" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-41 95 50)">${r} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">What is the circumference of a circular race track whose radius is ${r} m?</p>
            <p class="q-text" style="margin-top:4px;">(Use &pi; = ${S.frac(22, 7)}.)</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — C = 2 &times; &pi; &times; r = 2 &times; 22/7 &times; ${r} = <b>${ans} m</b>.`,
        };
      },
    },

    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [10.5, 8, 2], [12.5, 6, 4], [8.5, 4, 3], [9.5, 6, 2],
        [7.5, 8, 4], [11.5, 6, 2], [6.5, 8, 3], [14.5, 4, 2],
        [10.5, 6, 4], [12.5, 8, 3], [8.5, 6, 4], [9.5, 4, 5],
        [7.5, 6, 2], [11.5, 4, 6], [6.5, 4, 5], [15.5, 4, 2],
        [5.5, 4, 2], [7.5, 4, 4], [8.5, 6, 6], [9.5, 6, 5], [10.5, 10, 6], [11.5, 8, 5],
        [12.5, 6, 3], [12.5, 10, 5], [13.5, 6, 3], [13.5, 10, 5], [14.5, 6, 3], [14.5, 10, 5],
        [15.5, 6, 3], [15.5, 10, 5], [16.5, 6, 3], [16.5, 10, 5], [17.5, 6, 3], [17.5, 10, 5],
        [18.5, 6, 3], [18.5, 10, 5], [20.5, 6, 3], [20.5, 10, 5], [6.5, 4, 3], [7.5, 6, 5],
        [8.5, 8, 5], [9.5, 8, 4], [10.5, 8, 3], [11.5, 4, 4], [11.5, 10, 3], [12.5, 8, 2],
        [12.5, 12, 3], [13.5, 8, 2], [13.5, 12, 3], [14.5, 8, 2], [14.5, 12, 3], [15.5, 8, 2],
        [15.5, 12, 3], [16.5, 8, 2], [16.5, 12, 3], [17.5, 8, 2], [17.5, 12, 3], [18.5, 8, 2],
        [18.5, 12, 3], [20.5, 8, 2], [20.5, 12, 3],
      ],
      render([l, w, h]) {
        const ans = Number((l * w * h).toFixed(2));
        const svg = `<svg viewBox="0 0 240 112" width="225" height="105" aria-label="Cuboid ${l} cm by ${w} cm by ${h} cm">
          <polygon points="32,68 122,68 178,34 88,34" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="32,68 122,68 122,94 32,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="122,68 178,34 178,60 122,94" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
          <text x="52" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-31 52 42)">${l} cm</text>
          <text x="133" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
          <text x="186" y="52" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">What is the volume of a cuboid of length ${l} cm, width ${w} cm and height ${h} cm?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Volume = L &times; W &times; H = ${l} &times; ${w} &times; ${h} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },

    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        ['John', 8, 30, 45, 'a.m.'],
        ['Maya', 8, 15, 35, 'a.m.'],
        ['David', 8, 40, 35, 'a.m.'],
        ['Sarah', 9, 25, 50, 'a.m.'],
        ['Kevin', 7, 45, 30, 'a.m.'],
        ['Priya', 8, 50, 25, 'a.m.'],
        ['Andre', 9, 35, 40, 'a.m.'],
        ['Renee', 8, 20, 55, 'a.m.'],
        ['Tariq', 7, 50, 35, 'a.m.'],
        ['Chloe', 8, 45, 40, 'a.m.'],
        ['Liam', 9, 15, 50, 'a.m.'],
        ['Asha', 8, 35, 45, 'a.m.'],
        ['Ravi', 7, 40, 50, 'a.m.'],
        ['Nadia', 8, 55, 30, 'a.m.'],
        ['Devon', 9, 45, 35, 'a.m.'],
        ['Zara', 8, 25, 50, 'a.m.'],
        ['Kyle', 7, 5, 25, 'a.m.'], ['Kareem', 8, 20, 50, 'a.m.'], ['Sasha', 9, 35, 20, 'a.m.'],
        ['Rohan', 10, 50, 45, 'a.m.'], ['Amara', 7, 10, 15, 'a.m.'], ['Jaden', 8, 25, 40, 'a.m.'],
        ['Caleb', 9, 40, 70, 'a.m.'], ['Tessa', 10, 55, 35, 'a.m.'], ['Leah', 7, 15, 65, 'a.m.'],
        ['Marcus', 8, 30, 30, 'a.m.'], ['Krystal', 9, 45, 55, 'a.m.'], ['Nikhil', 10, 5, 25, 'a.m.'],
        ['Sunil', 7, 20, 50, 'a.m.'], ['Dante', 8, 35, 20, 'a.m.'], ['Kevon', 9, 50, 45, 'a.m.'],
        ['Shania', 10, 10, 15, 'a.m.'], ['Mikaela', 7, 25, 40, 'a.m.'], ['Elijah', 8, 40, 70, 'a.m.'],
        ['Isaiah', 9, 55, 35, 'a.m.'], ['Malik', 10, 15, 65, 'a.m.'], ['Brianna', 7, 30, 30, 'a.m.'],
        ['Darius', 8, 45, 55, 'a.m.'], ['Elena', 9, 5, 25, 'a.m.'], ['Gavin', 10, 20, 50, 'a.m.'],
        ['Hannah', 7, 35, 20, 'a.m.'], ['Isaac', 8, 50, 45, 'a.m.'], ['Jasmine', 9, 10, 15, 'a.m.'],
        ['Kieran', 10, 25, 40, 'a.m.'], ['Laila', 7, 40, 70, 'a.m.'], ['Mateo', 8, 55, 35, 'a.m.'],
        ['Nia', 9, 15, 65, 'a.m.'], ['Omar', 10, 30, 30, 'a.m.'], ['Paige', 7, 45, 55, 'a.m.'],
        ['Rachel', 8, 5, 25, 'a.m.'], ['Sanjay', 9, 20, 50, 'a.m.'], ['Tiana', 10, 35, 20, 'a.m.'],
        ['Vanessa', 7, 50, 45, 'a.m.'], ['Wesley', 8, 10, 15, 'a.m.'], ['Yara', 9, 25, 40, 'a.m.'],
        ['Zion', 10, 40, 70, 'a.m.'], ['Anika', 7, 55, 35, 'a.m.'], ['Brandon', 8, 15, 65, 'a.m.'],
        ['Camila', 9, 30, 30, 'a.m.'], ['Damian', 10, 45, 55, 'a.m.'], ['Faith', 7, 5, 25, 'a.m.'],
      ],
      render([name, sh, sm, late, ap]) {
        const tot = sh * 60 + sm + late;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const mm = String(em).padStart(2, '0');
        const hh = String(eh).padStart(2, '0');
        const apClean = ap.replace(/\./g, '');
        const canon = `${eh}:${mm} ${ap}`;
        return {
          promptHtml: `<p class="q-text">School started at ${sh}:${String(sm).padStart(2, '0')} ${ap} and ${name} arrived ${late} minutes late. At what time did ${name} get to school?</p>`,
          diagramHtml: '',
          answer: [canon, `${eh}:${mm} ${apClean}`, `${eh}:${mm}${ap}`, `${eh}:${mm}${apClean}`, `${hh}:${mm} ${ap}`, `${hh}:${mm} ${apClean}`, `${eh}:${mm}`],
          solutionHtml: `<b>Answer: ${canon}</b> — ${sh}:${String(sm).padStart(2, '0')} ${ap} + ${late} minutes = <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [83, 97],
      variants: [
        [34.50, 5, 2], [42.50, 5, 2], [28.75, 4, 2], [55.25, 4, 3],
        [36.50, 6, 2], [48.20, 5, 2], [62.50, 4, 2], [45.75, 4, 3],
        [38.40, 5, 3], [52.50, 6, 2], [64.25, 4, 2], [72.50, 5, 2],
        [39.50, 4, 3], [46.80, 5, 2], [58.50, 5, 3], [84.25, 4, 2],
        [24.5, 4, 3], [26.25, 5, 4], [27.5, 6, 2], [29.5, 4, 3], [31.25, 5, 4], [32.5, 6, 2],
        [33.75, 4, 3], [35.5, 5, 4], [37.25, 6, 2], [40.5, 4, 3], [41.75, 5, 4], [43.5, 6, 2],
        [44.25, 4, 3], [47.5, 5, 4], [49.25, 6, 2], [51.5, 4, 3], [53.75, 5, 4], [54.5, 6, 2],
        [56.25, 4, 3], [57.5, 5, 4], [59.5, 6, 2], [61.25, 4, 3], [63.5, 5, 4], [65.75, 6, 2],
        [66.5, 4, 3], [68.25, 5, 4], [70.5, 6, 2], [74.25, 4, 3], [75.5, 5, 4], [76.75, 6, 2],
        [78.5, 4, 3], [80.25, 5, 4], [82.5, 6, 2], [85.5, 4, 3], [86.75, 5, 4], [88.5, 6, 2],
        [90.25, 4, 3], [92.5, 5, 4], [94.75, 6, 2], [95.5, 4, 3], [96.25, 5, 4], [98.5, 6, 2],
        [102.5, 4, 3], [105.75, 5, 4], [110.5, 6, 2],
      ],
      render([daily, daysPerWk, weeks]) {
        const totalDays = daysPerWk * weeks;
        const ans = Number((daily * totalDays).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A man&rsquo;s daily wage is $${daily.toFixed(2)}. If he worked ${daysPerWk} days a week for ${weeks} weeks, what was his total wage?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Total days = ${daysPerWk} &times; ${weeks} = ${totalDays} days. Total wage = ${totalDays} &times; $${daily.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    // NOTE: In the original 2001 Mathematics archive PDF, Page 8 states:
    // "Questions 30 to 35 are unavailable". Question numbering resumes directly at Q36.
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [122, 124],
      variants: [
        ['prism_net', 2, '1 vertical line through the middle of the 3 rectangles and 1 horizontal line through both triangle vertices'],
        ['square', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals'],
        ['rectangle', 2, '2 lines: 1 vertical and 1 horizontal through the midpoints of opposite sides'],
        ['eq_tri', 3, '3 lines: each from a vertex to the midpoint of the opposite side'],
        ['iso_tri', 1, '1 vertical line from the top vertex to the midpoint of the base'],
        ['rhombus', 2, '2 diagonal lines joining opposite vertices'],
        ['kite', 1, '1 vertical line joining the top and bottom vertices'],
        ['iso_trap', 1, '1 vertical line joining the midpoints of the parallel sides'],
        ['pentagon', 5, '5 lines: each from a vertex to the midpoint of the opposite side'],
        ['hexagon', 6, '6 lines: 3 joining opposite vertices and 3 joining midpoints of opposite sides'],
        ['plus', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals'],
        ['letter_h', 2, '2 lines: 1 vertical through the crossbar midpoint and 1 horizontal along the crossbar'],
        ['arrow', 1, '1 horizontal line from the tail midpoint to the tip'],
        ['bowtie', 2, '2 lines: 1 vertical and 1 horizontal through the centre vertex'],
        ['sq_pyr_net', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals through the centre square'],
        ['octagon', 8, '8 lines: 4 joining opposite vertices and 4 joining midpoints of opposite sides'],
        ['reg_poly', 7, '7 lines: each joining a vertex to the midpoint of the opposite side', { n: 7 }],
        ['reg_poly', 9, '9 lines: each joining a vertex to the midpoint of the opposite side', { n: 9 }],
        ['reg_poly', 10, '10 lines: 5 joining opposite vertices and 5 joining midpoints of opposite sides', { n: 10 }],
        ['reg_poly', 12, '12 lines: 6 joining opposite vertices and 6 joining midpoints of opposite sides', { n: 12 }],
        ['star', 3, '3 lines: each from a star tip through the centre to the opposite inner corner', { n: 3 }],
        ['star', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals through the centre', { n: 4 }],
        ['star', 5, '5 lines: each from a star tip through the centre to the opposite inner corner', { n: 5 }],
        ['star', 6, '6 lines: 3 joining opposite tips and 3 joining opposite inner corners', { n: 6 }],
        ['star', 8, '8 lines: 4 joining opposite tips and 4 joining opposite inner corners', { n: 8 }],
        ['rect_vert', 2, '2 lines: 1 vertical and 1 horizontal through the midpoints of opposite sides'],
        ['rect_rot45', 2, '2 diagonal lines perpendicular to and bisecting opposite sides'],
        ['letter_x', 2, '2 lines: 1 vertical and 1 horizontal through the centre of the letter X'],
        ['eq_tri_down', 3, '3 lines: each from a vertex to the midpoint of the opposite side'],
        ['iso_tri_down', 1, '1 vertical line from the bottom vertex to the midpoint of the top side'],
        ['iso_tri_right', 1, '1 horizontal line from the right vertex to the midpoint of the left side'],
        ['iso_tri_left', 1, '1 horizontal line from the left vertex to the midpoint of the right side'],
        ['right_iso_tri', 1, '1 diagonal line from the right-angle corner to the midpoint of the hypotenuse'],
        ['kite_horiz', 1, '1 horizontal line joining the left and right vertices'],
        ['kite_rot45', 1, '1 diagonal line joining the top-left and bottom-right vertices'],
        ['iso_trap_down', 1, '1 vertical line joining the midpoints of the two parallel horizontal sides'],
        ['iso_trap_right', 1, '1 horizontal line joining the midpoints of the two parallel vertical sides'],
        ['rhombus_tall', 2, '2 diagonal lines: 1 vertical and 1 horizontal joining opposite vertices'],
        ['arrow_up', 1, '1 vertical line from the base midpoint to the arrow tip'],
        ['arrow_double', 2, '2 lines: 1 horizontal through both tips and 1 vertical through the shaft midpoint'],
        ['chevron_right', 1, '1 horizontal line through the inner and outer tips'],
        ['chevron_up', 1, '1 vertical line through the inner and outer peaks'],
        ['house', 1, '1 vertical line from the roof peak to the midpoint of the base'],
        ['shield', 1, '1 vertical line from the top midpoint to the bottom point'],
        ['crown', 1, '1 vertical line through the centre peak to the base midpoint'],
        ['hourglass', 2, '2 lines: 1 vertical and 1 horizontal through the centre vertex'],
        ['oval_horiz', 2, '2 lines: 1 horizontal major axis and 1 vertical minor axis'],
        ['oval_vert', 2, '2 lines: 1 vertical major axis and 1 horizontal minor axis'],
        ['semicircle', 1, '1 vertical line perpendicular to the diameter at its midpoint'],
        ['quarter_circle', 1, '1 diagonal line from the right-angle corner bisecting the curved arc'],
        ['stadium', 2, '2 lines: 1 horizontal through the centres of the rounded ends and 1 vertical through the middle'],
        ['lens', 2, '2 lines: 1 horizontal joining the two tips and 1 vertical bisecting both arcs'],
        ['latin_cross', 1, '1 vertical line down the centre of the upright bar'],
        ['wide_cross', 2, '2 lines: 1 vertical and 1 horizontal through the centre'],
        ['letter_a', 1, '1 vertical line from the top apex through the midpoint of the crossbar'],
        ['letter_c', 1, '1 horizontal line through the middle of the letter C'],
        ['letter_e', 1, '1 horizontal line along the middle arm of the letter E'],
        ['letter_i', 2, '2 lines: 1 vertical down the stem and 1 horizontal across the middle'],
        ['letter_m', 1, '1 vertical line through the central valley of the letter M'],
        ['letter_t', 1, '1 vertical line down the centre of the stem'],
        ['letter_u', 1, '1 vertical line through the centre of the U'],
      ],
      render([kind, count, desc, cfg]) {
        const makeSvg = (showLines) => {
          let shape = '', lines = '';
          const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>`;
          if (kind === 'prism_net') {
            shape = `<rect x="70" y="24" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="70" y="68" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="70" y="112" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="70,68 70,112 30,90" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="130,68 130,112 170,90" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            lines = L(100, 12, 100, 168) + L(18, 90, 182, 90);
          } else if (kind === 'square') {
            shape = `<rect x="52" y="42" width="96" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 154) + L(36, 90, 164, 90) + L(40, 30, 160, 150) + L(160, 30, 40, 150);
          } else if (kind === 'rectangle') {
            shape = `<rect x="34" y="54" width="132" height="72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 38, 100, 142) + L(20, 90, 180, 90);
          } else if (kind === 'eq_tri') {
            shape = `<polygon points="100,26 42,138 158,138" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 150) + L(34, 142, 138, 72) + L(166, 142, 62, 72);
          } else if (kind === 'iso_tri') {
            shape = `<polygon points="100,22 58,148 142,148" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 162);
          } else if (kind === 'rhombus') {
            shape = `<polygon points="100,26 164,90 100,154 36,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 166) + L(22, 90, 178, 90);
          } else if (kind === 'kite') {
            shape = `<polygon points="100,22 146,72 100,158 54,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 170);
          } else if (kind === 'iso_trap') {
            shape = `<polygon points="66,46 134,46 164,134 36,134" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 30, 100, 150);
          } else if (kind === 'pentagon') {
            const pts = Array.from({ length: 5 }, (_, i) => {
              const a = (i * 72 - 90) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 94 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 5 }, (_, i) => {
              const a = (i * 72 - 90) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (94 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (94 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'hexagon') {
            const pts = Array.from({ length: 6 }, (_, i) => {
              const a = (i * 60) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 90 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 6 }, (_, i) => {
              const a = (i * 30) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (90 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (90 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'plus') {
            shape = `<polygon points="82,30 118,30 118,72 160,72 160,108 118,108 118,150 82,150 82,108 40,108 40,72 82,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 164) + L(26, 90, 174, 90) + L(42, 32, 158, 148) + L(158, 32, 42, 148);
          } else if (kind === 'letter_h') {
            shape = `<polygon points="50,30 76,30 76,76 124,76 124,30 150,30 150,150 124,150 124,104 76,104 76,150 50,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 18, 100, 162) + L(36, 90, 164, 90);
          } else if (kind === 'arrow') {
            shape = `<polygon points="32,72 114,72 114,44 168,90 114,136 114,108 32,108" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(18, 90, 184, 90);
          } else if (kind === 'bowtie') {
            shape = `<polygon points="38,44 100,90 38,136" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="162,44 100,90 162,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 154) + L(22, 90, 178, 90);
          } else if (kind === 'sq_pyr_net') {
            shape = `<rect x="78" y="68" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,68 122,68 100,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,112 122,112 100,156" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,68 78,112 34,90" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="122,68 122,112 166,90" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            lines = L(100, 14, 100, 166) + L(24, 90, 176, 90) + L(46, 36, 154, 144) + L(154, 36, 46, 144);
          } else if (kind === 'octagon') {
            const pts = Array.from({ length: 8 }, (_, i) => {
              const a = (i * 45 + 22.5) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 90 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 8 }, (_, i) => {
              const a = (i * 22.5) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (90 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (90 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'reg_poly') {
            const n = cfg.n;
            const pts = Array.from({ length: n }, (_, i) => {
              const a = (i * (360 / n) - 90) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 90 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: n }, (_, i) => {
              const a = (i * (180 / n) - 90) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (90 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (90 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'star') {
            const n = cfg.n, R = 62, r = n === 3 ? 22 : n === 4 ? 24 : 28;
            const pts = Array.from({ length: 2 * n }, (_, i) => {
              const rad = i % 2 === 0 ? R : r;
              const a = (i * (180 / n) - 90) * Math.PI / 180;
              return [100 + rad * Math.cos(a), 90 + rad * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            lines = Array.from({ length: n }, (_, i) => {
              const a = (i * (180 / n) - 90) * Math.PI / 180;
              return L((100 + 72 * Math.cos(a)).toFixed(1), (90 + 72 * Math.sin(a)).toFixed(1), (100 - 72 * Math.cos(a)).toFixed(1), (90 - 72 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'rect_vert') {
            shape = `<rect x="64" y="28" width="72" height="124" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 166) + L(46, 90, 154, 90);
          } else if (kind === 'rect_rot45') {
            shape = `<g transform="rotate(45 100 90)"><rect x="44" y="58" width="112" height="64" fill="#fff" stroke="#111" stroke-width="1.6"/></g>`;
            lines = `<g transform="rotate(45 100 90)">${L(100, 38, 100, 142) + L(28, 90, 172, 90)}</g>`;
          } else if (kind === 'eq_tri_down') {
            shape = `<polygon points="42,42 158,42 100,142.5" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 158) + L(34, 37, 136, 106) + L(166, 37, 64, 106);
          } else if (kind === 'iso_tri_down') {
            shape = `<polygon points="56,32 144,32 100,156" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 168);
          } else if (kind === 'iso_tri_right') {
            shape = `<polygon points="36,46 36,134 164,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(20, 90, 180, 90);
          } else if (kind === 'iso_tri_left') {
            shape = `<polygon points="164,46 164,134 36,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(20, 90, 180, 90);
          } else if (kind === 'right_iso_tri') {
            shape = `<polygon points="45,145 155,145 45,35" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <rect x="45" y="131" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/>`;
            lines = L(30, 160, 130, 60);
          } else if (kind === 'kite_horiz') {
            shape = `<polygon points="28,90 78,44 172,90 78,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(14, 90, 186, 90);
          } else if (kind === 'kite_rot45') {
            shape = `<g transform="rotate(45 100 90)"><polygon points="100,24 142,72 100,156 58,72" fill="#fff" stroke="#111" stroke-width="1.6"/></g>`;
            lines = `<g transform="rotate(45 100 90)">${L(100, 12, 100, 168)}</g>`;
          } else if (kind === 'iso_trap_down') {
            shape = `<polygon points="36,46 164,46 134,134 66,134" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 30, 100, 150);
          } else if (kind === 'iso_trap_right') {
            shape = `<polygon points="56,28 144,58 144,122 56,152" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(36, 90, 164, 90);
          } else if (kind === 'rhombus_tall') {
            shape = `<polygon points="100,20 140,90 100,160 60,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 170) + L(42, 90, 158, 90);
          } else if (kind === 'arrow_up') {
            shape = `<polygon points="100,22 146,76 118,76 118,156 82,156 82,76 54,76" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 170);
          } else if (kind === 'arrow_double') {
            shape = `<polygon points="24,90 62,56 62,74 138,74 138,56 176,90 138,124 138,106 62,106 62,124" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(12, 90, 188, 90) + L(100, 42, 100, 138);
          } else if (kind === 'chevron_right') {
            shape = `<polygon points="44,40 112,40 162,90 112,140 44,140 94,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(26, 90, 178, 90);
          } else if (kind === 'chevron_up') {
            shape = `<polygon points="46,144 46,84 100,32 154,84 154,144 100,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 162);
          } else if (kind === 'house') {
            shape = `<polygon points="100,24 156,74 156,150 44,150 44,74" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 164);
          } else if (kind === 'shield') {
            shape = `<polygon points="48,30 152,30 152,104 100,156 48,104" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 170);
          } else if (kind === 'crown') {
            shape = `<polygon points="34,136 34,54 70,90 100,38 130,90 166,54 166,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 22, 100, 152);
          } else if (kind === 'hourglass') {
            shape = `<polygon points="52,30 148,30 100,90" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="52,150 148,150 100,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 164) + L(34, 90, 166, 90);
          } else if (kind === 'oval_horiz') {
            shape = `<ellipse cx="100" cy="90" rx="68" ry="40" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(20, 90, 180, 90) + L(100, 36, 100, 144);
          } else if (kind === 'oval_vert') {
            shape = `<ellipse cx="100" cy="90" rx="40" ry="64" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 166) + L(46, 90, 154, 90);
          } else if (kind === 'semicircle') {
            shape = `<path d="M36,120 A64,64 0 0,1 164,120 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 42, 100, 138);
          } else if (kind === 'quarter_circle') {
            shape = `<path d="M48,142 L48,42 A100,100 0 0,1 148,142 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <rect x="48" y="128" width="14" height="14" fill="none" stroke="#111" stroke-width="1.2"/>`;
            lines = L(34, 156, 132, 58);
          } else if (kind === 'stadium') {
            shape = `<rect x="34" y="56" width="132" height="68" rx="34" ry="34" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(20, 90, 180, 90) + L(100, 40, 100, 140);
          } else if (kind === 'lens') {
            shape = `<path d="M34,90 Q100,26 166,90 Q100,154 34,90 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(20, 90, 180, 90) + L(100, 42, 100, 138);
          } else if (kind === 'latin_cross') {
            shape = `<polygon points="84,22 116,22 116,58 156,58 156,88 116,88 116,158 84,158 84,88 44,88 44,58 84,58" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 170);
          } else if (kind === 'wide_cross') {
            shape = `<polygon points="84,42 116,42 116,74 170,74 170,106 116,106 116,138 84,138 84,106 30,106 30,74 84,74" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 154) + L(16, 90, 184, 90);
          } else if (kind === 'letter_a') {
            shape = `<path d="M100,24 L154,152 L130,152 L119,124 L81,124 L70,152 L46,152 Z M100,66 L88,102 L112,102 Z" fill="#fff" fill-rule="evenodd" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 12, 100, 166);
          } else if (kind === 'letter_c') {
            shape = `<polygon points="148,34 52,34 52,146 148,146 148,120 78,120 78,60 148,60" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(34, 90, 164, 90);
          } else if (kind === 'letter_e') {
            shape = `<polygon points="54,30 146,30 146,54 80,54 80,78 134,78 134,102 80,102 80,126 146,126 146,150 54,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(36, 90, 164, 90);
          } else if (kind === 'letter_i') {
            shape = `<polygon points="56,30 144,30 144,54 114,54 114,126 144,126 144,150 56,150 56,126 86,126 86,54 56,54" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 164) + L(40, 90, 160, 90);
          } else if (kind === 'letter_m') {
            shape = `<polygon points="38,150 38,30 62,30 100,88 138,30 162,30 162,150 138,150 138,74 100,128 62,74 62,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 164);
          } else if (kind === 'letter_t') {
            shape = `<polygon points="40,32 160,32 160,58 114,58 114,150 86,150 86,58 40,58" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 18, 100, 166);
          } else if (kind === 'letter_u') {
            shape = `<polygon points="48,32 74,32 74,124 126,124 126,32 152,32 152,150 48,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 18, 100, 166);
          } else if (kind === 'letter_x') {
            shape = `<polygon points="56,28 82,28 100,66 118,28 144,28 114,90 144,152 118,152 100,114 82,152 56,152 86,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 166) + L(40, 90, 160, 90);
          }
          return `<svg viewBox="0 0 200 180" width="190" height="172" aria-label="Symmetry shape">${shape}${showLines ? lines : ''}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Draw <b>ALL</b> the lines of symmetry on the shape above. <span style="font-size:12px;color:#475569;">(Note: Questions 30&ndash;35 were unavailable in the 2001 archive scan.)</span></p>`,
          diagramHtml: makeSvg(false),
          answer: null,
          solutionHtml: `<b>Answer: ${count} line${count === 1 ? '' : 's'} of symmetry</b> &mdash; ${desc}.<div style="margin-top:6px;">${makeSvg(true)}</div>`,
        };
      },
    },

    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        [[2, 6, 2, 7, 1, 7, 7, 6, 6, 6]],
        [[4, 8, 5, 7, 6, 4, 8, 6, 7, 5]],
        [[3, 5, 4, 6, 2, 5, 3, 4, 5, 3]],
        [[7, 9, 6, 8, 5, 7, 9, 6, 8, 5]],
        [[5, 8, 7, 9, 6, 8, 7, 9, 5, 6]],
        [[2, 4, 3, 5, 1, 4, 3, 2, 3, 3]],
        [[6, 8, 9, 7, 8, 9, 7, 8, 9, 9]],
        [[3, 6, 4, 7, 5, 6, 4, 5, 6, 4]],
        [[4, 7, 6, 8, 5, 7, 6, 8, 4, 5]],
        [[8, 9, 7, 10, 6, 8, 9, 7, 8, 8]],
        [[2, 5, 4, 6, 3, 5, 4, 3, 4, 4]],
        [[5, 9, 7, 8, 6, 9, 7, 8, 5, 6]],
        [[6, 7, 5, 8, 4, 7, 6, 5, 6, 6]],
        [[3, 8, 5, 7, 6, 8, 5, 7, 6, 5]],
        [[4, 6, 5, 7, 3, 6, 5, 4, 5, 5]],
        [[7, 8, 6, 9, 5, 8, 7, 6, 7, 7]],
        [[1, 5, 2, 4, 1, 5, 2, 4, 3, 3]], [[3, 6, 1, 5, 4, 2, 5, 3, 4, 2]], [[5, 2, 6, 3, 5, 2, 5, 4, 3, 5]],
        [[2, 5, 7, 4, 2, 7, 6, 3, 6, 3]], [[3, 7, 4, 6, 3, 7, 4, 6, 5, 5]], [[4, 8, 3, 6, 6, 5, 7, 5, 7, 4]],
        [[7, 4, 8, 5, 7, 4, 7, 6, 5, 7]], [[5, 7, 8, 6, 4, 8, 8, 6, 8, 5]], [[5, 9, 6, 8, 5, 9, 6, 8, 7, 7]],
        [[6, 10, 6, 8, 7, 7, 9, 6, 9, 7]], [[9, 6, 10, 7, 9, 6, 9, 8, 7, 9]], [[7, 10, 10, 8, 7, 10, 9, 8, 10, 6]],
        [[7, 11, 8, 10, 7, 11, 8, 10, 9, 9]], [[8, 11, 8, 11, 9, 9, 12, 8, 10, 9]], [[11, 8, 12, 9, 11, 8, 11, 10, 9, 11]],
        [[1, 4, 5, 2, 1, 5, 4, 2, 5, 1]], [[1, 5, 3, 4, 1, 6, 3, 4, 4, 4]], [[3, 6, 2, 5, 4, 3, 6, 3, 5, 3]],
        [[6, 3, 6, 3, 6, 2, 5, 5, 4, 5]], [[3, 6, 7, 4, 3, 7, 6, 4, 7, 3]], [[4, 7, 5, 7, 3, 7, 5, 6, 5, 6]],
        [[5, 8, 4, 7, 6, 5, 8, 5, 7, 5]], [[7, 5, 9, 5, 8, 5, 7, 6, 6, 7]], [[5, 8, 9, 6, 5, 9, 8, 6, 9, 5]],
        [[6, 9, 6, 9, 6, 9, 7, 9, 7, 7]], [[7, 10, 6, 9, 8, 7, 10, 7, 9, 7]], [[9, 6, 11, 7, 9, 7, 10, 8, 8, 10]],
        [[7, 10, 11, 8, 7, 11, 10, 8, 11, 7]], [[8, 12, 8, 10, 8, 11, 8, 11, 10, 9]], [[9, 12, 8, 11, 10, 9, 12, 9, 11, 9]],
        [[4, 1, 5, 2, 4, 1, 4, 3, 2, 4]], [[2, 5, 5, 3, 2, 5, 4, 3, 5, 1]], [[2, 6, 3, 5, 2, 6, 3, 5, 4, 4]],
        [[3, 6, 3, 6, 4, 4, 7, 3, 5, 4]], [[6, 3, 7, 4, 6, 3, 6, 5, 4, 6]], [[3, 7, 7, 4, 4, 8, 6, 5, 8, 3]],
        [[4, 8, 5, 7, 4, 8, 5, 7, 6, 6]], [[6, 8, 4, 8, 6, 5, 9, 6, 7, 6]], [[8, 5, 9, 6, 8, 5, 8, 7, 6, 8]],
        [[5, 9, 10, 6, 5, 10, 8, 6, 10, 6]], [[6, 10, 7, 9, 6, 10, 7, 9, 8, 8]], [[8, 11, 6, 10, 9, 7, 10, 8, 9, 7]],
        [[10, 7, 11, 8, 10, 7, 10, 9, 8, 10]], [[7, 10, 12, 9, 7, 12, 11, 8, 11, 8]], [[8, 12, 9, 11, 8, 12, 9, 11, 10, 10]],
      ],
      render([scores]) {
        const sum = scores.reduce((a, b) => a + b, 0);
        const mean = sum / scores.length;
        return {
          promptHtml: `<div class="num-box" style="margin:6px auto 10px;">${scores.map((n) => `<span>${n}</span>`).join(', ')}</div>
            <p class="q-text">The above numbers are the scores in a game of darts.</p>
            <p class="q-text" style="margin-top:6px;">What is the mean score?</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Sum = ${scores.join(' + ')} = ${sum}. Mean = ${sum} &divide; ${scores.length} = <b>${mean}</b>.`,
        };
      },
    },

    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [180, 182],
      variants: [
        [['BATMAN', 20], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 15], 1, 3],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 15], ['RUGRATS', 20], 1, 2],
        [['BATMAN', 30], ['XENA', 20], ['POKEMON', 10], ['RUGRATS', 25], 0, 2],
        [['BATMAN', 15], ['XENA', 25], ['POKEMON', 30], ['RUGRATS', 10], 2, 3],
        [['BATMAN', 20], ['XENA', 15], ['POKEMON', 25], ['RUGRATS', 30], 3, 1],
        [['BATMAN', 25], ['XENA', 10], ['POKEMON', 20], ['RUGRATS', 15], 0, 1],
        [['BATMAN', 10], ['XENA', 30], ['POKEMON', 25], ['RUGRATS', 20], 1, 0],
        [['BATMAN', 30], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 10], 0, 3],
        [['BATMAN', 15], ['XENA', 20], ['POKEMON', 30], ['RUGRATS', 25], 2, 0],
        [['BATMAN', 20], ['XENA', 30], ['POKEMON', 15], ['RUGRATS', 25], 1, 2],
        [['BATMAN', 25], ['XENA', 15], ['POKEMON', 30], ['RUGRATS', 10], 2, 1],
        [['BATMAN', 10], ['XENA', 20], ['POKEMON', 15], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 30], ['XENA', 15], ['POKEMON', 25], ['RUGRATS', 20], 0, 1],
        [['BATMAN', 20], ['XENA', 25], ['POKEMON', 10], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 20], ['RUGRATS', 15], 1, 3],
        [['BATMAN', 15], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 20], 2, 1],
        [['BATMAN', 5], ['XENA', 10], ['POKEMON', 15], ['RUGRATS', 20], 1, 0],
        [['BATMAN', 5], ['XENA', 15], ['POKEMON', 30], ['RUGRATS', 25], 3, 1],
        [['BATMAN', 5], ['XENA', 25], ['POKEMON', 30], ['RUGRATS', 15], 2, 3],
        [['BATMAN', 10], ['XENA', 5], ['POKEMON', 30], ['RUGRATS', 15], 2, 3],
        [['BATMAN', 10], ['XENA', 20], ['POKEMON', 25], ['RUGRATS', 30], 2, 1],
        [['BATMAN', 10], ['XENA', 30], ['POKEMON', 20], ['RUGRATS', 15], 1, 2],
        [['BATMAN', 15], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 5], 0, 1],
        [['BATMAN', 15], ['XENA', 25], ['POKEMON', 10], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 20], ['XENA', 5], ['POKEMON', 15], ['RUGRATS', 25], 3, 1],
        [['BATMAN', 20], ['XENA', 15], ['POKEMON', 10], ['RUGRATS', 5], 1, 2],
        [['BATMAN', 20], ['XENA', 30], ['POKEMON', 5], ['RUGRATS', 25], 1, 2],
        [['BATMAN', 25], ['XENA', 10], ['POKEMON', 5], ['RUGRATS', 20], 0, 2],
        [['BATMAN', 25], ['XENA', 20], ['POKEMON', 5], ['RUGRATS', 10], 0, 1],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 20], ['RUGRATS', 15], 2, 3],
        [['BATMAN', 30], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 15], 2, 3],
        [['BATMAN', 30], ['XENA', 20], ['POKEMON', 25], ['RUGRATS', 5], 1, 3],
        [['BATMAN', 5], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 30], 2, 1],
        [['BATMAN', 5], ['XENA', 20], ['POKEMON', 25], ['RUGRATS', 15], 1, 3],
        [['BATMAN', 5], ['XENA', 30], ['POKEMON', 20], ['RUGRATS', 10], 1, 0],
        [['BATMAN', 10], ['XENA', 15], ['POKEMON', 20], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 10], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 20], 3, 0],
        [['BATMAN', 15], ['XENA', 5], ['POKEMON', 20], ['RUGRATS', 10], 2, 1],
        [['BATMAN', 15], ['XENA', 20], ['POKEMON', 5], ['RUGRATS', 30], 1, 2],
        [['BATMAN', 15], ['XENA', 30], ['POKEMON', 5], ['RUGRATS', 20], 1, 0],
        [['BATMAN', 20], ['XENA', 10], ['POKEMON', 5], ['RUGRATS', 15], 0, 1],
        [['BATMAN', 20], ['XENA', 15], ['POKEMON', 30], ['RUGRATS', 25], 3, 1],
        [['BATMAN', 20], ['XENA', 30], ['POKEMON', 25], ['RUGRATS', 10], 2, 0],
        [['BATMAN', 25], ['XENA', 10], ['POKEMON', 30], ['RUGRATS', 5], 2, 0],
        [['BATMAN', 25], ['XENA', 20], ['POKEMON', 15], ['RUGRATS', 30], 1, 2],
        [['BATMAN', 30], ['XENA', 5], ['POKEMON', 20], ['RUGRATS', 15], 0, 2],
        [['BATMAN', 30], ['XENA', 15], ['POKEMON', 20], ['RUGRATS', 5], 0, 1],
        [['BATMAN', 30], ['XENA', 25], ['POKEMON', 10], ['RUGRATS', 20], 3, 2],
        [['BATMAN', 5], ['XENA', 15], ['POKEMON', 20], ['RUGRATS', 25], 3, 1],
        [['BATMAN', 5], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 10], 2, 0],
        [['BATMAN', 10], ['XENA', 5], ['POKEMON', 15], ['RUGRATS', 30], 2, 1],
        [['BATMAN', 10], ['XENA', 20], ['POKEMON', 5], ['RUGRATS', 25], 1, 0],
        [['BATMAN', 10], ['XENA', 30], ['POKEMON', 5], ['RUGRATS', 15], 0, 2],
        [['BATMAN', 15], ['XENA', 5], ['POKEMON', 30], ['RUGRATS', 25], 3, 1],
        [['BATMAN', 15], ['XENA', 20], ['POKEMON', 30], ['RUGRATS', 10], 2, 1],
        [['BATMAN', 15], ['XENA', 30], ['POKEMON', 25], ['RUGRATS', 5], 1, 3],
        [['BATMAN', 20], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 30], 2, 1],
        [['BATMAN', 20], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 10], 0, 3],
        [['BATMAN', 25], ['XENA', 5], ['POKEMON', 20], ['RUGRATS', 10], 0, 1],
        [['BATMAN', 25], ['XENA', 15], ['POKEMON', 10], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 10], ['RUGRATS', 15], 1, 3],
      ],
      render([c0, c1, c2, c3, hiIdx, loIdx], S) {
        const cats = [c0, c1, c2, c3];
        const ans = cats[hiIdx][1] - cats[loIdx][1];
        return {
          promptHtml: `<p class="q-text"><u>Item 38</u> refers to the following diagram.</p>
            <p class="q-text" style="margin-top:6px;">Use the information on the graph to answer the following question.</p>
            <p class="q-text" style="margin-top:6px;">How many more children prefer watching ${cats[hiIdx][0]} to ${cats[loIdx][0]}?</p>`,
          diagramHtml: S.barChart('FAVOURITE T.V. SHOWS', 'T.V. Shows', 'NUMBER OF CHILDREN', cats, 30, 5),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${cats[hiIdx][0]} = ${cats[hiIdx][1]} children; ${cats[loIdx][0]} = ${cats[loIdx][1]} children. Difference = ${cats[hiIdx][1]} &minus; ${cats[loIdx][1]} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q39–Q50, 3 marks each) ==========================
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        [22, 16, 2], [24, 13, 3], [18, 10, 2], [27, 19, 4],
        [15, 7, 3], [21, 12, 2], [28, 10, 2], [16, 12, 4],
        [26, 11, 3], [16, 7, 2], [25, 20, 5], [14, 9, 2],
        [30, 17, 3], [20, 16, 4], [24, 14, 2], [12, 6, 2],
        [14, 4, 2], [9, 7, 4], [6, 8, 6], [14, 8, 3], [11, 9, 5], [7, 16, 2],
        [30, 5, 5], [16, 20, 4], [10, 24, 6], [41, 7, 2], [38, 7, 5], [34, 14, 2],
        [31, 15, 4], [28, 16, 6], [24, 23, 3], [21, 24, 5], [17, 31, 2], [14, 32, 4],
        [11, 33, 6], [7, 40, 3], [11, 5, 4], [7, 11, 2], [16, 6, 3], [13, 6, 6],
        [9, 13, 3], [6, 14, 5], [20, 15, 5], [12, 26, 2], [6, 30, 4], [40, 4, 6],
        [36, 11, 3], [33, 12, 5], [29, 19, 2], [26, 20, 4], [23, 21, 6], [19, 28, 3],
        [16, 29, 5], [12, 36, 2], [9, 37, 4], [6, 38, 6], [9, 8, 3], [6, 9, 5],
        [11, 10, 4], [8, 11, 6], [30, 6, 4],
      ],
      render([boys, girls, added]) {
        const newGirls = girls + added;
        const total = boys + newGirls;
        const ans = Number(((newGirls / total) * 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A Standard V class has ${boys} boys and ${girls} girls. If ${added} girls are added to the class what percentage of the class will be girls?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — New number of girls = ${girls} + ${added} = ${newGirls}. Total students = ${boys} + ${newGirls} = ${total}. Percentage girls = (${newGirls} &divide; ${total}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'mixed_number',
      syllabusObj: [58, 69],
      variants: [
        ['Adrian', 'He', 'his', 'himself', 'plums', 30, 3, 4],
        ['Kevin', 'He', 'his', 'himself', 'mangoes', 24, 3, 4],
        ['Priya', 'She', 'her', 'herself', 'oranges', 36, 3, 4],
        ['Maya', 'She', 'her', 'herself', 'marbles', 20, 4, 3],
        ['Tariq', 'He', 'his', 'himself', 'sweets', 40, 4, 5],
        ['Sasha', 'She', 'her', 'herself', 'cherries', 30, 5, 4],
        ['Liam', 'He', 'his', 'himself', 'apples', 45, 5, 4],
        ['Zara', 'She', 'her', 'herself', 'beads', 24, 4, 3],
        ['Rohan', 'He', 'his', 'himself', 'pencils', 36, 4, 3],
        ['Nadia', 'She', 'her', 'herself', 'stickers', 30, 3, 5],
        ['Devon', 'He', 'his', 'himself', 'plums', 42, 3, 4],
        ['Asha', 'She', 'her', 'herself', 'cards', 32, 4, 3],
        ['Caleb', 'He', 'his', 'himself', 'grapes', 48, 3, 4],
        ['Chloe', 'She', 'her', 'herself', 'mangoes', 35, 5, 4],
        ['Andre', 'He', 'his', 'himself', 'pears', 50, 5, 4],
        ['Renee', 'She', 'her', 'herself', 'sweets', 40, 5, 4],
        ['Kyle', 'He', 'his', 'himself', 'plums', 18, 3, 4],
        ['Kareem', 'He', 'his', 'himself', 'mangoes', 24, 3, 2],
        ['Tessa', 'She', 'her', 'herself', 'oranges', 30, 3, 2],
        ['Leah', 'She', 'her', 'herself', 'marbles', 36, 3, 6],
        ['Marcus', 'He', 'his', 'himself', 'sweets', 42, 3, 2],
        ['Krystal', 'She', 'her', 'herself', 'cherries', 54, 3, 4],
        ['Nikhil', 'He', 'his', 'himself', 'apples', 16, 4, 3],
        ['Sunil', 'He', 'his', 'himself', 'beads', 28, 4, 3],
        ['Dante', 'He', 'his', 'himself', 'pencils', 40, 4, 3],
        ['Kevon', 'He', 'his', 'himself', 'stickers', 44, 4, 3],
        ['Shania', 'She', 'her', 'herself', 'cards', 48, 4, 3],
        ['Mikaela', 'She', 'her', 'herself', 'grapes', 52, 4, 3],
        ['Elijah', 'He', 'his', 'himself', 'pears', 20, 5, 4],
        ['Isaiah', 'He', 'his', 'himself', 'guavas', 25, 5, 4],
        ['Malik', 'He', 'his', 'himself', 'biscuits', 55, 5, 4],
        ['Brianna', 'She', 'her', 'herself', 'plums', 60, 5, 4],
        ['Darius', 'He', 'his', 'himself', 'mangoes', 15, 5, 4],
        ['Elena', 'She', 'her', 'herself', 'oranges', 30, 5, 3],
        ['Gavin', 'He', 'his', 'himself', 'marbles', 45, 5, 3],
        ['Hannah', 'She', 'her', 'herself', 'sweets', 60, 5, 3],
        ['Isaac', 'He', 'his', 'himself', 'cherries', 24, 6, 5],
        ['Jasmine', 'She', 'her', 'herself', 'apples', 30, 6, 5],
        ['Kieran', 'He', 'his', 'himself', 'beads', 36, 6, 5],
        ['Laila', 'She', 'her', 'herself', 'pencils', 42, 6, 5],
        ['Mateo', 'He', 'his', 'himself', 'stickers', 48, 6, 5],
        ['Nia', 'She', 'her', 'herself', 'cards', 54, 6, 5],
        ['Omar', 'He', 'his', 'himself', 'grapes', 18, 6, 5],
        ['Paige', 'She', 'her', 'herself', 'pears', 21, 7, 3],
        ['Rachel', 'She', 'her', 'herself', 'guavas', 28, 7, 3],
        ['Sanjay', 'He', 'his', 'himself', 'biscuits', 35, 7, 3],
        ['Tiana', 'She', 'her', 'herself', 'plums', 42, 7, 3],
        ['Vanessa', 'She', 'her', 'herself', 'mangoes', 49, 7, 3],
        ['Wesley', 'He', 'his', 'himself', 'oranges', 21, 7, 6],
        ['Yara', 'She', 'her', 'herself', 'marbles', 28, 7, 6],
        ['Zion', 'He', 'his', 'himself', 'sweets', 35, 7, 6],
        ['Anika', 'She', 'her', 'herself', 'cherries', 42, 7, 6],
        ['Brandon', 'He', 'his', 'himself', 'apples', 24, 8, 7],
        ['Camila', 'She', 'her', 'herself', 'beads', 32, 8, 7],
        ['Damian', 'He', 'his', 'himself', 'pencils', 40, 8, 7],
        ['Faith', 'She', 'her', 'herself', 'stickers', 48, 8, 7],
        ['Hector', 'He', 'his', 'himself', 'cards', 18, 2, 3],
        ['Imani', 'She', 'her', 'herself', 'grapes', 24, 2, 3],
        ['Jordan', 'He', 'his', 'himself', 'pears', 30, 2, 3],
        ['Kendra', 'She', 'her', 'herself', 'guavas', 36, 2, 3],
        ['Landon', 'He', 'his', 'himself', 'biscuits', 20, 2, 5],
      ],
      render([name, subj, poss, refl, item, total, d1, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const sis = total / d1;
        const rem = total - sis;
        const fr = rem / d2;
        const kept = rem - fr;
        const g = gcd(kept, total);
        const sn = kept / g, sd = total / g;
        const str = `${sn}/${sd}`;
        return {
          promptHtml: `<p class="q-text">${name} bought ${total} ${item}. ${subj} gave ${poss} sister ${S.frac(1, d1)} of them and then gave ${poss} friend ${S.frac(1, d2)} of the remainder. What fraction of the ${item} did ${name} keep for ${refl}?</p>`,
          diagramHtml: '',
          answer: { str, dec: kept / total },
          solutionHtml: `<b>Answer: ${str}</b> — Sister received ${sis} (remainder = ${rem}). Friend received 1/${d2} of ${rem} = ${fr}. Kept = ${rem} &minus; ${fr} = ${kept}. Fraction kept = ${kept}/${total} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [25, 98],
      variants: [
        ['Mike', 'shirts', 15, 1200, 4],
        ['Anna', 'dresses', 12, 1080, 5],
        ['Ravi', 'books', 14, 840, 6],
        ['Tessa', 'bags', 16, 1440, 7],
        ['Jaden', 'caps', 18, 900, 5],
        ['Leah', 'blouses', 15, 1350, 4],
        ['Marcus', 'jerseys', 12, 960, 7],
        ['Sasha', 'scarves', 20, 1500, 6],
        ['Kevon', 'trousers', 14, 1540, 5],
        ['Priya', 'skirts', 16, 1280, 9],
        ['Devon', 'belts', 18, 1080, 7],
        ['Zara', 'shoes', 12, 1560, 5],
        ['Rohan', 'ties', 15, 975, 8],
        ['Nadia', 'hats', 20, 1300, 7],
        ['Liam', 'jackets', 14, 1680, 6],
        ['Maya', 'sweaters', 16, 1600, 5],
        ['Kyle', 'shirts', 8, 280, 3], ['Kareem', 'dresses', 9, 450, 5], ['Amara', 'books', 10, 650, 7],
        ['Caleb', 'bags', 12, 960, 9], ['Krystal', 'caps', 14, 1330, 11], ['Nikhil', 'blouses', 15, 1650, 4],
        ['Sunil', 'jerseys', 16, 2000, 6], ['Dante', 'scarves', 18, 2520, 8], ['Shania', 'trousers', 20, 800, 10],
        ['Mikaela', 'skirts', 24, 1320, 3], ['Elijah', 'belts', 8, 560, 5], ['Isaiah', 'shoes', 9, 765, 7],
        ['Malik', 'ties', 10, 1000, 9], ['Brianna', 'hats', 12, 1380, 11], ['Darius', 'jackets', 14, 1820, 4],
        ['Elena', 'sweaters', 15, 2175, 6], ['Gavin', 'notebooks', 16, 720, 8], ['Hannah', 'backpacks', 18, 1080, 10],
        ['Isaac', 'shirts', 20, 1500, 3], ['Jasmine', 'dresses', 24, 2160, 5], ['Kieran', 'books', 8, 840, 7],
        ['Laila', 'bags', 9, 1080, 10], ['Mateo', 'caps', 10, 1350, 11], ['Nia', 'blouses', 12, 420, 4],
        ['Omar', 'jerseys', 14, 700, 6], ['Paige', 'scarves', 15, 975, 8], ['Rachel', 'trousers', 16, 1280, 10],
        ['Sanjay', 'skirts', 18, 1710, 3], ['Tiana', 'belts', 20, 2200, 5], ['Vanessa', 'shoes', 24, 3000, 7],
        ['Wesley', 'ties', 8, 1120, 9], ['Yara', 'hats', 9, 360, 11], ['Zion', 'jackets', 10, 550, 4],
        ['Anika', 'sweaters', 12, 840, 6], ['Brandon', 'notebooks', 14, 1190, 8], ['Camila', 'backpacks', 15, 1500, 10],
        ['Damian', 'shirts', 16, 1840, 3], ['Faith', 'dresses', 18, 2340, 5], ['Hector', 'books', 20, 2900, 7],
        ['Imani', 'bags', 24, 1080, 9], ['Jordan', 'caps', 8, 480, 11], ['Kendra', 'blouses', 9, 675, 4],
        ['Landon', 'jerseys', 10, 900, 6], ['Melissa', 'scarves', 12, 1260, 8], ['Nolan', 'trousers', 14, 1680, 10],
      ],
      render([name, item, qty, cost, targetQty]) {
        const unit = cost / qty;
        const ans = unit * targetQty;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} buys ${qty} ${item} for $${fmt(cost)}.</p>
            <p class="q-text" style="margin-top:6px;">How much would ${targetQty} such ${item} cost?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Cost of 1 item = $${fmt(cost)} &divide; ${qty} = $${unit}. Cost of ${targetQty} items = ${targetQty} &times; $${unit} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [25, 31],
      variants: [
        [5, 48, 8], [6, 36, 9], [4, 54, 6], [7, 32, 8],
        [5, 42, 7], [8, 45, 9], [6, 56, 8], [9, 40, 6],
        [4, 63, 7], [5, 56, 7], [6, 48, 9], [8, 35, 7],
        [7, 48, 6], [9, 32, 8], [5, 72, 9], [6, 45, 5],
        [3, 20, 4], [3, 36, 6], [3, 56, 7], [3, 40, 10], [4, 27, 6], [4, 36, 8],
        [4, 63, 9], [4, 66, 12], [5, 45, 9], [5, 72, 10], [6, 48, 8], [6, 65, 10],
        [6, 64, 12], [7, 24, 12], [8, 48, 12], [3, 32, 4], [3, 42, 6], [3, 77, 7],
        [3, 70, 10], [4, 36, 6], [4, 42, 8], [4, 30, 10], [4, 75, 12], [5, 78, 10],
        [6, 60, 8], [6, 22, 11], [6, 70, 12], [7, 60, 12], [8, 57, 12], [3, 44, 4],
        [3, 48, 6], [3, 40, 8], [3, 55, 11], [4, 45, 6], [4, 48, 8], [4, 45, 10],
        [4, 84, 12], [5, 26, 10], [5, 84, 10], [6, 27, 9], [6, 55, 11], [6, 76, 12],
        [8, 36, 9], [8, 66, 12], [3, 56, 4],
      ],
      render([b1, perBox, b2]) {
        const total = b1 * perBox;
        const ans = total / b2;
        return {
          promptHtml: `<p class="q-text">${b1} boxes each containing ${perBox} marbles were repacked into ${b2} smaller boxes. How many marbles were in each of the ${b2} boxes?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total marbles = ${b1} &times; ${perBox} = ${total}. Each smaller box = ${total} &divide; ${b2} = <b>${ans} marbles</b>.`,
        };
      },
    },

    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'cm²',
      syllabusObj: [152, 153],
      variants: [
        [5, 10, 4, 3, 4],
        [6, 9, 3, 4, 5],
        [4, 8, 5, 3, 4],
        [7, 10, 3, 2, 5],
        [5, 12, 4, 4, 3],
        [6, 8, 4, 5, 4],
        [8, 9, 3, 3, 4],
        [5, 11, 2, 4, 6],
        [4, 10, 6, 3, 5],
        [7, 8, 4, 3, 4],
        [6, 11, 3, 5, 3],
        [5, 9, 5, 2, 6],
        [8, 10, 4, 2, 5],
        [4, 12, 3, 5, 4],
        [6, 10, 5, 4, 4],
        [7, 9, 2, 4, 5],
        [4, 7, 2, 2, 3], [4, 7, 6, 6, 4], [4, 8, 6, 5, 5], [4, 9, 6, 4, 6],
        [4, 10, 6, 4, 3], [4, 11, 6, 3, 4], [4, 12, 6, 2, 5], [4, 13, 5, 6, 6],
        [5, 7, 5, 6, 3], [5, 8, 5, 5, 4], [5, 9, 5, 4, 5], [5, 10, 5, 3, 6],
        [5, 11, 5, 3, 3], [5, 12, 5, 2, 4], [5, 13, 4, 6, 5], [6, 7, 4, 5, 6],
        [6, 8, 4, 6, 3], [6, 9, 4, 6, 4], [6, 10, 4, 6, 5], [6, 11, 4, 6, 6],
        [6, 12, 5, 2, 3], [6, 13, 5, 2, 4], [7, 7, 5, 2, 5], [7, 8, 5, 4, 6],
        [7, 9, 6, 3, 3], [7, 11, 2, 2, 4], [7, 12, 2, 4, 5], [7, 13, 2, 6, 6],
        [8, 7, 3, 4, 3], [8, 8, 4, 4, 4], [8, 9, 6, 2, 5], [8, 11, 2, 5, 6],
        [8, 12, 3, 6, 3], [8, 13, 5, 2, 4], [9, 8, 2, 6, 5], [9, 9, 5, 3, 6],
        [9, 11, 3, 5, 3], [9, 13, 2, 4, 4], [4, 7, 4, 3, 5], [4, 8, 4, 2, 6],
        [4, 9, 4, 2, 3], [4, 10, 3, 6, 4], [4, 11, 3, 5, 5], [4, 12, 3, 4, 6],
        [4, 13, 3, 4, 3],
      ],
      render([stemW, stemH, leftW, rightW, baseH]) {
        const baseW = leftW + stemW + rightW;
        const aTop = stemW * stemH;
        const aBot = baseW * baseH;
        const ans = aTop + aBot;
        const pid = `ht43-${stemW}-${stemH}-${leftW}-${rightW}-${baseH}`;
        const sc = 10;
        const ox = 56, oy = 32;
        const x1 = ox, x2 = ox + leftW * sc, x3 = x2 + stemW * sc, x4 = x3 + rightW * sc;
        const y1 = oy, y2 = oy + stemH * sc, y3 = y2 + baseH * sc;
        const svg = `<svg viewBox="0 0 ${x4 + 78} ${y3 + 22}" width="${Math.min(310, x4 + 78)}" height="${Math.min(230, y3 + 22)}" aria-label="Compound T-shape">
          <defs>
            <pattern id="${pid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#111" stroke-width="1.2"/>
            </pattern>
            <marker id="as-${pid}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ae-${pid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="${x2},${y1} ${x3},${y1} ${x3},${y2} ${x4},${y2} ${x4},${y3} ${x1},${y3} ${x1},${y2} ${x2},${y2}" fill="url(#${pid})" stroke="#111" stroke-width="1.6"/>
          <line x1="${x2}" y1="${y1 - 10}" x2="${x3}" y2="${y1 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x2 + x3) / 2}" y="${y1 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stemW} cm</text>
          <line x1="${x2 - 14}" y1="${y1}" x2="${x2 - 14}" y2="${y2}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${x2 - 19}" y="${(y1 + y2) / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stemH} cm</text>
          <line x1="${x1}" y1="${y2 - 10}" x2="${x2 - 2}" y2="${y2 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x1 + x2) / 2 - 4}" y="${y2 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${leftW} cm</text>
          <line x1="${x3 + 2}" y1="${y2 - 10}" x2="${x4}" y2="${y2 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x3 + x4) / 2 + 2}" y="${y2 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${rightW} cm</text>
          <line x1="${x4 + 12}" y1="${y2}" x2="${x4 + 12}" y2="${y3}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${x4 + 18}" y="${(y2 + y3) / 2 + 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${baseH} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the area, in cm<sup>2</sup>, of the figure shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Split into two rectangles: Top = ${stemW} &times; ${stemH} = ${aTop} cm&sup2;; Bottom base width = ${leftW} + ${stemW} + ${rightW} = ${baseW} cm, Area = ${baseW} &times; ${baseH} = ${aBot} cm&sup2;. Total = ${aTop} + ${aBot} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'days',
      syllabusObj: [25, 88],
      variants: [
        [50, 3, 9.00], [50, 4, 10.00], [25, 4, 7.00], [40, 3, 6.00],
        [50, 2, 7.00], [25, 6, 9.00], [60, 3, 9.00], [50, 5, 15.00],
        [30, 4, 9.60], [25, 3, 6.00], [40, 5, 14.00], [50, 4, 14.00],
        [75, 2, 12.00], [20, 5, 9.00], [50, 3, 12.00], [25, 4, 11.00],
        [15, 2, 3], [15, 6, 10.8], [20, 4, 7.2], [20, 6, 9.6], [25, 4, 10], [30, 3, 3.6],
        [30, 5, 18], [40, 2, 9.6], [40, 4, 17.6], [40, 6, 24], [50, 4, 12], [60, 2, 7.2],
        [60, 4, 12], [75, 2, 15], [80, 2, 16], [80, 5, 24], [15, 6, 3.6], [20, 4, 4],
        [20, 6, 4.8], [25, 4, 6], [30, 2, 5.4], [30, 5, 6], [40, 2, 6.4], [40, 4, 11.2],
        [40, 6, 14.4], [50, 3, 18], [50, 6, 24], [60, 3, 19.8], [60, 6, 21.6], [80, 2, 9.6],
        [80, 4, 22.4], [15, 4, 7.2], [20, 3, 6], [20, 5, 10], [25, 3, 9], [30, 2, 3],
        [30, 4, 10.8], [40, 2, 3.2], [40, 4, 4.8], [40, 5, 24], [50, 3, 6], [50, 6, 12],
        [60, 3, 12.6], [60, 5, 24], [75, 6, 18],
      ],
      render([cents, books, paid]) {
        const perDay = (cents / 100) * books;
        const ans = Math.round(paid / perDay);
        return {
          promptHtml: `<p class="q-text">A library charges ${cents}&cent; per book per day for returning books late. A student paid $${paid.toFixed(2)} for returning ${books} books late. The books were all borrowed on the same day. Calculate the number of days the books were overdue.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} days</b> — Daily fine for ${books} books = ${books} &times; $${(cents / 100).toFixed(2)} = $${perDay.toFixed(2)}. Days overdue = $${paid.toFixed(2)} &divide; $${perDay.toFixed(2)} = <b>${ans} days</b>.`,
        };
      },
    },

    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [25, 97],
      variants: [
        ['T.V. set', 1500, 160, 1],
        ['refrigerator', 2400, 240, 1],
        ['washing machine', 1800, 185, 1],
        ['laptop', 3200, 310, 1],
        ['bicycle', 950, 95, 1],
        ['stove', 2100, 215, 1],
        ['sofa set', 3600, 350, 1],
        ['stereo', 1250, 130, 1],
        ['microwave', 840, 85, 1],
        ['computer', 2800, 275, 1],
        ['dining set', 4200, 410, 1],
        ['bed frame', 1650, 170, 1],
        ['air conditioner', 2600, 260, 1],
        ['camera', 1100, 115, 1],
        ['tablet', 1400, 145, 1],
        ['freezer', 2950, 290, 1],
        ['television', 700, 70, 1], ['smart TV', 850, 85, 1], ['blender', 900, 55, 2],
        ['printer', 1050, 115, 1], ['speaker system', 1100, 105, 1], ['monitor', 1250, 65, 2],
        ['sofa', 1300, 135, 1], ['wardrobe', 1450, 155, 1], ['bookcase', 1500, 75, 2],
        ['desk', 1650, 160, 1], ['gaming console', 1700, 170, 1], ['vacuum cleaner', 1850, 105, 2],
        ['dish washer', 1900, 180, 1], ['water cooler', 2050, 200, 1], ['sewing machine', 2100, 110, 2],
        ['electric fan', 2250, 230, 1], ['toaster oven', 2300, 215, 1], ['air fryer', 2450, 120, 2],
        ['coffee maker', 2500, 245, 1], ['projector', 2650, 265, 1], ['soundbar', 2700, 130, 2],
        ['electric scooter', 2850, 275, 1], ['treadmill', 2900, 285, 1], ['exercise bike', 3050, 160, 2],
        ['lawn mower', 3100, 290, 1], ['pressure washer', 3250, 310, 1], ['drill set', 3300, 165, 2],
        ['generator', 3450, 340, 1], ['mattress', 700, 70, 1], ['recliner', 850, 45, 2],
        ['dresser', 900, 95, 1], ['nightstand', 1050, 115, 1], ['barbecue grill', 1100, 55, 2],
        ['patio set', 1250, 125, 1], ['guitar', 1300, 135, 1], ['keyboard', 1450, 85, 2],
        ['violin', 1500, 145, 1], ['smartphone', 1650, 160, 1], ['smartwatch', 1700, 90, 2],
        ['headphones', 1850, 190, 1], ['home theatre', 1900, 180, 1], ['food processor', 2050, 105, 2],
        ['rice cooker', 2100, 210, 1], ['dehumidifier', 2250, 230, 1], ['ceiling fan', 2300, 110, 2],
      ],
      render([item, cash, monthly, yrs]) {
        const months = yrs * 12;
        const hp = monthly * months;
        const saved = hp - cash;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">The cash price of a ${item} was $${fmt(cash)}. The hire purchase price was $${monthly} per month for ${yrs} year${yrs > 1 ? 's' : ''}. How much was saved by paying the cash price?</p>`,
          diagramHtml: '',
          answer: saved,
          solutionHtml: `<b>Answer: $${fmt(saved)}</b> — Hire purchase = $${monthly} &times; ${months} = $${fmt(hp)}. Savings = $${fmt(hp)} &minus; $${fmt(cash)} = <b>$${fmt(saved)}</b>.`,
        };
      },
    },

    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [88, 97],
      variants: [
        [6, 30.00, 6, 7.50],
        [8, 40.00, 6, 7.00],
        [5, 25.00, 6, 8.00],
        [10, 50.00, 6, 6.80],
        [7, 36.00, 6, 7.40],
        [6, 32.00, 6, 8.20],
        [9, 45.00, 6, 6.60],
        [8, 42.00, 6, 7.60],
        [5, 24.00, 6, 7.20],
        [10, 55.00, 6, 7.40],
        [6, 28.00, 6, 7.00],
        [8, 38.00, 6, 6.80],
        [7, 35.00, 6, 7.80],
        [9, 48.00, 6, 7.20],
        [6, 33.00, 6, 8.40],
        [10, 52.00, 6, 7.00],
        [5, 26, 3, 6.4], [6, 32, 6, 6.8], [7, 39, 9, 7.2], [8, 46, 12, 7.6],
        [9, 52, 18, 8], [10, 72, 3, 8.4], [11, 82, 6, 8.8], [12, 92, 9, 9.2],
        [13, 103, 12, 9.6], [14, 112, 18, 10], [5, 35, 3, 10.4], [6, 20, 6, 6.4],
        [7, 38, 9, 6.8], [8, 45, 12, 7.2], [9, 51, 18, 7.6], [10, 71, 3, 8],
        [11, 80, 6, 8.4], [12, 90, 9, 8.8], [13, 100, 12, 9.2], [14, 109, 18, 9.6],
        [5, 35, 3, 10], [6, 44, 6, 10.4], [7, 26, 9, 6.4], [8, 32, 12, 6.8],
        [9, 50, 18, 7.2], [10, 69, 3, 7.6], [11, 78, 6, 8], [12, 87, 9, 8.4],
        [13, 97, 12, 8.8], [14, 106, 18, 9.2], [5, 35, 3, 9.6], [6, 44, 6, 10],
        [7, 53, 9, 10.4], [8, 31, 12, 6.4], [9, 37, 18, 6.8], [10, 55, 3, 7.2],
        [11, 75, 6, 7.6], [12, 85, 9, 8], [13, 94, 12, 8.4], [14, 103, 18, 8.8],
        [5, 35, 3, 9.2], [6, 43, 6, 9.6], [7, 52, 9, 10], [8, 61, 12, 10.4],
        [9, 36, 18, 6.4],
      ],
      render([doz, cp, broken, spPerDoz]) {
        const remDoz = doz - broken / 12;
        const sp = Number((remDoz * spPerDoz).toFixed(2));
        const profit = Number((sp - cp).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A vendor bought ${doz} dozen eggs for $${cp.toFixed(2)}. While transporting, ${broken} eggs were broken. The remainder was sold at $${spPerDoz.toFixed(2)} per dozen. What was the profit?</p>`,
          diagramHtml: '',
          answer: profit,
          solutionHtml: `<b>Answer: $${profit.toFixed(2)}</b> — Remainder = ${doz} dozen &minus; ${broken} eggs = ${remDoz} dozen. Selling price = ${remDoz} &times; $${spPerDoz.toFixed(2)} = $${sp.toFixed(2)}. Profit = $${sp.toFixed(2)} &minus; $${cp.toFixed(2)} = <b>$${profit.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [115, 116],
      variants: [
        [52], [40], [46], [64], [70], [36], [58], [74],
        [44], [68], [32], [80], [48], [62], [54], [76],
        [14], [16], [18], [20], [22], [24],
        [26], [28], [30], [34], [38], [42],
        [50], [56], [66], [72], [78], [82],
        [84], [86], [88], [90], [92], [94],
        [96], [98], [100], [102], [104], [106],
        [108], [110], [112], [114], [116], [118],
        [120], [122], [124], [126], [128], [130],
        [132], [134], [136],
      ],
      render([apex]) {
        const ans = (180 - apex) / 2;
        const svg = `<svg viewBox="0 0 210 156" width="195" height="145" aria-label="Isosceles triangle with apex angle ${apex} degrees">
          <polygon points="105,18 42,138 168,138" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="65" y1="74" x2="79" y2="82" stroke="#111" stroke-width="1.5"/>
          <line x1="67" y1="78" x2="81" y2="86" stroke="#111" stroke-width="1.5"/>
          <line x1="145" y1="74" x2="131" y2="82" stroke="#111" stroke-width="1.5"/>
          <line x1="143" y1="78" x2="129" y2="86" stroke="#111" stroke-width="1.5"/>
          <path d="M92,43 A28,28 0 0,0 118,43" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="105" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${apex}&deg;</text>
          <path d="M54,116 A25,25 0 0,1 67,138" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="61" y="133" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">x&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the size of the angle marked <i>x</i> in the triangle shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — The triangle is isosceles, so the two base angles are equal: <i>x</i> = (180&deg; &minus; ${apex}&deg;) &divide; 2 = ${180 - apex}&deg; &divide; 2 = <b>${ans}&deg;</b>.`,
        };
      },
    },

    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [125], [110], [135], [140], [95], [105], [130], [115],
        [145], [120], [100], [150], [85], [138], [112], [128],
        [42], [44], [46], [48], [50], [52],
        [54], [56], [58], [60], [62], [64],
        [66], [68], [70], [72], [74], [76],
        [78], [80], [82], [84], [86], [88],
        [90], [92], [94], [96], [98], [102],
        [104], [106], [108], [114], [116], [118],
        [122], [124], [126], [132], [134], [136],
        [142], [144], [146],
      ],
      render([minor]) {
        const ans = 360 - minor;
        const cx = 92, cy = 86, r = 58;
        // Place P near 11 o'clock (-115 deg) and S at (-115 - minor) deg
        const radP = (-115) * Math.PI / 180;
        const radS = (-115 - minor) * Math.PI / 180;
        const px = cx + r * Math.cos(radP), py = cy + r * Math.sin(radP);
        const sx = cx + r * Math.cos(radS), sy = cy + r * Math.sin(radS);
        const ar = 16;
        const ax1 = cx + ar * Math.cos(radP), ay1 = cy + ar * Math.sin(radP);
        const ax2 = cx + ar * Math.cos(radS), ay2 = cy + ar * Math.sin(radS);
        const midMinor = (-115 - minor / 2) * Math.PI / 180;
        const lx = cx + 31 * Math.cos(midMinor), ly = cy + 31 * Math.sin(midMinor);
        // Outer clockwise turn arrow from P toward 2 o'clock
        const arrR = r + 9;
        const aStart = (-112) * Math.PI / 180, aEnd = (-35) * Math.PI / 180;
        const ux1 = cx + arrR * Math.cos(aStart), uy1 = cy + arrR * Math.sin(aStart);
        const ux2 = cx + arrR * Math.cos(aEnd), uy2 = cy + arrR * Math.sin(aEnd);
        const svg = `<svg viewBox="0 0 185 170" width="176" height="162" aria-label="Circle turn diagram">
          <defs>
            <marker id="turn-a-${minor}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1.5L9 5L1 8.5z" fill="#111"/>
            </marker>
          </defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <path d="M${ax1.toFixed(1)},${ay1.toFixed(1)} A${ar},${ar} 0 0,0 ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M${ux1.toFixed(1)},${uy1.toFixed(1)} A${arrR},${arrR} 0 0,1 ${ux2.toFixed(1)},${uy2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#turn-a-${minor})"/>
          <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
          <text x="${(cx + (r + 14) * Math.cos(radP)).toFixed(1)}" y="${(cy + (r + 14) * Math.sin(radP) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
          <text x="${(cx + (r + 15) * Math.cos(radS)).toFixed(1)}" y="${(cy + (r + 15) * Math.sin(radS) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="${cx + 12}" y="${cy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">O</text>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${minor}&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows a circle with centre O. P turns about the point O, in the direction of the arrow, to take the position S. Through what size angle, in degrees, does P turn?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — A full turn is 360&deg;. Turning in the direction of the arrow = 360&deg; &minus; ${minor}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },

    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [188, 189],
      variants: [
        [4, 56, 71], [4, 48, 63], [4, 62, 82], [4, 45, 70],
        [4, 52, 67], [4, 38, 58], [4, 64, 79], [4, 50, 75],
        [4, 42, 62], [4, 58, 78], [4, 36, 51], [4, 66, 86],
        [4, 54, 69], [4, 44, 64], [4, 60, 85], [4, 46, 76],
        [4, 24, 39], [4, 28, 48], [4, 32, 52], [4, 38, 18], [4, 42, 67], [4, 44, 84],
        [4, 48, 33], [4, 52, 72], [4, 54, 89], [4, 58, 88], [4, 62, 77], [4, 64, 44],
        [4, 68, 93], [4, 70, 110], [4, 74, 59], [4, 78, 98], [4, 26, 41], [4, 30, 50],
        [4, 34, 49], [4, 36, 71], [4, 40, 70], [4, 44, 59], [4, 46, 26], [4, 52, 92],
        [4, 56, 41], [4, 60, 80], [4, 62, 97], [4, 66, 96], [4, 70, 85], [4, 72, 52],
        [4, 76, 101], [4, 78, 118], [4, 28, 43], [4, 32, 47], [4, 34, 74], [4, 38, 23],
        [4, 44, 79], [4, 48, 78], [4, 54, 34], [4, 58, 83], [4, 60, 100], [4, 64, 49],
        [4, 68, 88], [4, 70, 105], [4, 74, 104],
      ],
      render([n, avg, nextScore]) {
        const prevTot = n * avg;
        const newTot = prevTot + nextScore;
        const ans = newTot / (n + 1);
        return {
          promptHtml: `<p class="q-text">After playing four test matches a batsman&rsquo;s average was ${avg}. If he made ${nextScore} runs in the fifth test match, what would be his average now?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total in ${n} matches = ${n} &times; ${avg} = ${prevTot}. New total = ${prevTot} + ${nextScore} = ${newTot}. New average = ${newTot} &divide; ${n + 1} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [58, 180],
      variants: [
        ['Mary', 3000], ['Sarah', 2400], ['Priya', 3200], ['Nadia', 4000],
        ['Renee', 2800], ['Asha', 3600], ['Maya', 4800], ['Zara', 5600],
        ['Tessa', 2000], ['Leah', 4400], ['Chloe', 5200], ['Sasha', 6000],
        ['Krystal', 6400], ['Amara', 7200], ['Shania', 8000], ['Mikaela', 1600],
        ['Hannah', 1200], ['Naomi', 1400], ['Jasmine', 1800], ['Talia', 2200],
        ['Laila', 2600], ['Samira', 3400], ['Nia', 3800], ['Zuri', 4200],
        ['Paige', 4600], ['Claire', 5000], ['Rachel', 5400], ['Miriam', 5800],
        ['Tiana', 6200], ['Keisha', 6600], ['Vanessa', 6800], ['Alana', 7000],
        ['Yara', 7400], ['Selena', 7600], ['Anika', 7800], ['Meera', 8200],
        ['Camila', 8400], ['Valeria', 8600], ['Faith', 8800], ['Grace', 9000],
        ['Imani', 9200], ['Kendra', 9400], ['Simone', 9600], ['Melissa', 9800],
        ['Natalie', 10000], ['Olivia', 10200], ['Emily', 10400], ['Rebekah', 10600],
        ['Esther', 10800], ['Trinity', 11000], ['Ariana', 11200], ['Willow', 11400],
        ['Autumn', 11600], ['Yasmin', 11800], ['Farah', 12000], ['Aaliyah', 12200],
        ['Brielle', 12400], ['Brianna', 12600], ['Kayla', 12800], ['Elena', 13000],
        ['Sofia', 13200],
      ],
      render([name, salary]) {
        const food = salary / 4;
        const rent = salary / 8;
        const ans = food - rent;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const svg = `<svg viewBox="0 0 190 190" width="182" height="182" aria-label="${name}'s monthly budget pie chart">
          <circle cx="95" cy="95" r="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="95" y1="19" x2="95" y2="171" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="171" y2="95" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="148.7" y2="148.7" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="54" y2="31" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="21.5" y2="114" stroke="#111" stroke-width="1.35"/>
          <rect x="95" y="83" width="12" height="12" fill="none" stroke="#111" stroke-width="1.15"/>
          <rect x="95" y="95" width="12" height="12" fill="none" stroke="#111" stroke-width="1.15"/>
          <text x="130" y="65" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Food</text>
          <text x="140" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Travel</text>
          <text x="115" y="150" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Rent</text>
          <text x="64" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Clothes</text>
          <text x="50" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(-64 50 82)">Entertainment</text>
          <text x="76" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(56 76 54)">Savings</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart above shows how ${name} uses her monthly salary of $${fmt(salary)}.</p>
            <p class="q-text" style="margin-top:6px;">${name} spends the same for rent as she does for travel.</p>
            <p class="q-text" style="margin-top:6px;">How much more money, in dollars, does ${name} spend on <b>food</b> than on <b>rent</b>?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Food is a right angle (90&deg; = 1/4 of salary) = $${fmt(salary)} &divide; 4 = $${fmt(food)}. Rent + Travel is also 90&deg; ($${fmt(food)}), split equally so Rent = $${fmt(food)} &divide; 2 = $${fmt(rent)}. Difference = $${fmt(food)} &minus; $${fmt(rent)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
  ],
};
