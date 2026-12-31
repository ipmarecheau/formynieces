/**
 * ============================================================================
 * T&T SEA 2002 Mathematics (T & T - SEA/2002 - 1) — Declarative Paper Spec
 * 50 Questions | 100 Marks (Sec I: 12×1m, Sec II: 26×2m, Sec III: 12×3m)
 * 61 Versions per Question (Original 2002 Exam + 60 Distinct Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2002,
  code: 'T & T - SEA/2002 - 1',
  title: 'T&T SEA 2002 Mathematics',
  durationMinutes: 75,
  startPageNum: 1,
  questions: [
    // ========================== SECTION I (Q1–Q12, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['seven hundred and twelve thousand, three hundred and thirty-five', 712335],
        ['four hundred and twenty-five thousand, six hundred and eighteen', 425618],
        ['eight hundred and six thousand, four hundred and ninety-two', 806492],
        ['three hundred and fifty thousand, seven hundred and four', 350704],
        ['six hundred and nineteen thousand, two hundred and eighty-one', 619281],
        ['nine hundred and forty-three thousand, one hundred and sixty-seven', 943167],
        ['two hundred and eighty thousand, five hundred and thirty-nine', 280539],
        ['five hundred and seventy-four thousand, eight hundred and twelve', 574812],
        ['one hundred and sixty-eight thousand, nine hundred and forty-five', 168945],
        ['seven hundred and five thousand, two hundred and sixty-three', 705263],
        ['four hundred and ninety-one thousand, three hundred and eight', 491308],
        ['eight hundred and thirty-seven thousand, six hundred and fifty', 837650],
        ['six hundred and two thousand, four hundred and seventy-six', 602476],
        ['three hundred and eighty-nine thousand, one hundred and twenty-four', 389124],
        ['nine hundred and fifteen thousand, seven hundred and eighty-three', 915783],
        ['two hundred and forty-six thousand, nine hundred and eleven', 246911],
        ['nine hundred and six thousand, seven hundred and three', 906703],
        ['five hundred and sixteen thousand, one hundred and twenty-five', 516125],
        ['six hundred and nine thousand, four hundred and seventy-eight', 609478],
        ['three hundred and thirty-one thousand, nine hundred and six', 331906],
        ['four hundred and thirty-five thousand, seven hundred and forty-two', 435742],
        ['nine hundred and seventy-six thousand, nine hundred and sixty-nine', 976969],
        ['eight hundred and fifty-nine thousand, four hundred and twenty-three', 859423],
        ['one hundred and thirty-five thousand, five hundred and ninety-six', 135596],
        ['eight hundred and thirty-five thousand, six hundred and forty-two', 835642],
        ['four hundred and ninety-three thousand, nine hundred and eighty-one', 493981],
        ['three hundred and ninety-seven thousand, four hundred and seventy-two', 397472],
        ['two hundred and fifty thousand, four hundred and eighty-two', 250482],
        ['nine hundred and thirty-one thousand, three hundred and nineteen', 931319],
        ['seven hundred and eight thousand, six hundred and thirty', 708630],
        ['three hundred and thirty-six thousand, nine hundred and sixty-six', 336966],
        ['eight hundred and eighty-one thousand, three hundred and twenty-two', 881322],
        ['six hundred and forty-nine thousand, six hundred and eighty-five', 649685],
        ['five hundred and twenty-one thousand, five hundred and sixty-four', 521564],
        ['three hundred and sixty thousand, nine hundred and forty-eight', 360948],
        ['five hundred and seventy-three thousand, four hundred and seventy-eight', 573478],
        ['two hundred and ninety-four thousand, seven hundred and ninety-eight', 294798],
        ['five hundred and thirty-five thousand, four hundred and ninety-nine', 535499],
        ['four hundred and thirty-one thousand, three hundred and forty-three', 431343],
        ['seven hundred and forty-seven thousand, nine hundred and thirty-eight', 747938],
        ['three hundred and thirty-four thousand, six hundred and seventy-two', 334672],
        ['three hundred and sixty-three thousand, nine hundred and eighty-nine', 363989],
        ['three hundred and ninety-eight thousand, nine hundred and thirty-four', 398934],
        ['three hundred and eighty-two thousand, nine hundred and sixty-two', 382962],
        ['two hundred and ninety-nine thousand, two hundred and forty-two', 299242],
        ['one hundred and eighty-nine thousand, two hundred and twelve', 189212],
        ['seven hundred and sixty-nine thousand, two hundred and fifteen', 769215],
        ['one hundred and ninety-six thousand, two hundred and sixty-two', 196262],
        ['eight hundred and nineteen thousand, five hundred and fifty-three', 819553],
        ['two hundred and one thousand, five hundred and ninety-six', 201596],
        ['eight hundred and twenty-nine thousand, eight hundred and eleven', 829811],
        ['nine hundred and seventy-six thousand, one hundred and eighty-two', 976182],
        ['two hundred and eight thousand, one hundred and nineteen', 208119],
        ['two hundred and sixteen thousand, six hundred and five', 216605],
        ['seven hundred and fifty-three thousand, six hundred and six', 753606],
        ['seven hundred and thirty thousand, seven hundred and sixty-three', 730763],
        ['one hundred and two thousand, one hundred and twenty-six', 102126],
        ['six hundred and eighty thousand, six hundred and eighty-eight', 680688],
        ['five hundred and sixty-one thousand, two hundred and eighty-six', 561286],
        ['three hundred and ninety-three thousand, six hundred and sixty-six', 393666],
        ['two hundred and sixty-eight thousand, two hundred and eighty-nine', 268289],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures, ${words}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Thousands period + ones period = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [76],
      variants: [
        ['635.42', 4, 'tenths'],
        ['482.37', 3, 'tenths'],
        ['519.86', 6, 'hundredths'],
        ['724.59', 5, 'tenths'],
        ['361.28', 8, 'hundredths'],
        ['845.73', 7, 'tenths'],
        ['290.64', 4, 'hundredths'],
        ['157.92', 9, 'tenths'],
        ['936.15', 5, 'hundredths'],
        ['478.26', 2, 'tenths'],
        ['612.83', 3, 'hundredths'],
        ['354.61', 6, 'tenths'],
        ['783.49', 9, 'hundredths'],
        ['249.17', 1, 'tenths'],
        ['865.32', 2, 'hundredths'],
        ['528.74', 7, 'tenths'],
        ['135.49', 4, 'tenths'], ['782.39', 9, 'hundredths'], ['453.98', 9, 'tenths'], ['426.53', 3, 'hundredths'],
        ['862.79', 7, 'tenths'], ['849.15', 5, 'hundredths'], ['975.46', 4, 'tenths'], ['542.38', 8, 'hundredths'],
        ['435.81', 8, 'tenths'], ['321.94', 4, 'hundredths'], ['741.56', 5, 'tenths'], ['275.48', 8, 'hundredths'],
        ['529.76', 7, 'tenths'], ['865.74', 4, 'hundredths'], ['915.87', 8, 'tenths'], ['362.95', 5, 'hundredths'],
        ['864.27', 2, 'tenths'], ['954.18', 8, 'hundredths'], ['318.65', 6, 'tenths'], ['562.49', 9, 'hundredths'],
        ['791.28', 2, 'tenths'], ['726.14', 4, 'hundredths'], ['824.53', 5, 'tenths'], ['283.14', 4, 'hundredths'],
        ['194.85', 8, 'tenths'], ['925.38', 8, 'hundredths'], ['729.41', 4, 'tenths'], ['673.21', 1, 'hundredths'],
        ['193.76', 7, 'tenths'], ['874.91', 1, 'hundredths'], ['471.53', 5, 'tenths'], ['541.83', 3, 'hundredths'],
        ['781.49', 4, 'tenths'], ['149.25', 5, 'hundredths'], ['487.25', 2, 'tenths'], ['791.56', 6, 'hundredths'],
        ['234.51', 5, 'tenths'], ['236.58', 8, 'hundredths'], ['679.38', 3, 'tenths'], ['517.48', 8, 'hundredths'],
        ['983.47', 4, 'tenths'], ['276.59', 9, 'hundredths'], ['973.84', 8, 'tenths'], ['756.12', 2, 'hundredths'],
        ['716.38', 3, 'tenths'],
      ],
      render([numStr, digit, place], S) {
        const words = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
        const den = place === 'tenths' ? 10 : 100;
        const decStr = place === 'tenths' ? `0.${digit}` : `0.0${digit}`;
        const shortDec = decStr.slice(1);
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(digit, den);
        const red = `${digit / g}/${den / g}`;
        const singular = place === 'tenths' ? 'tenth' : 'hundredth';
        const accepted = [
          decStr, shortDec, `${digit}/${den}`, red,
          `${digit} ${place}`, `${words[digit]} ${place}`,
          `${digit} ${singular}`, `${words[digit]} ${singular}`,
        ];
        return {
          promptHtml: `<p class="q-text">What is the value of the digit ${digit} in the number ${numStr}?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${decStr}</b> (or ${S.frac(digit, den)} or ${digit} ${place}) — The digit <b>${digit}</b> is in the ${place} column.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [71, 92],
      variants: [
        [1, 4, 0.25, 25], [3, 4, 0.75, 75], [1, 2, 0.5, 50], [1, 5, 0.2, 20],
        [2, 5, 0.4, 40], [3, 5, 0.6, 60], [4, 5, 0.8, 80], [1, 10, 0.1, 10],
        [3, 10, 0.3, 30], [7, 10, 0.7, 70], [9, 10, 0.9, 90], [1, 8, 0.125, 12.5],
        [3, 8, 0.375, 37.5], [5, 8, 0.625, 62.5], [7, 8, 0.875, 87.5], [1, 20, 0.05, 5],
        [3, 20, 0.15, 15], [7, 20, 0.35, 35], [9, 20, 0.45, 45], [11, 20, 0.55, 55],
        [13, 20, 0.65, 65], [17, 20, 0.85, 85], [19, 20, 0.95, 95], [1, 25, 0.04, 4],
        [2, 25, 0.08, 8], [3, 25, 0.12, 12], [4, 25, 0.16, 16], [6, 25, 0.24, 24],
        [7, 25, 0.28, 28], [8, 25, 0.32, 32], [9, 25, 0.36, 36], [11, 25, 0.44, 44],
        [12, 25, 0.48, 48], [13, 25, 0.52, 52], [14, 25, 0.56, 56], [16, 25, 0.64, 64],
        [17, 25, 0.68, 68], [18, 25, 0.72, 72], [19, 25, 0.76, 76], [21, 25, 0.84, 84],
        [22, 25, 0.88, 88], [23, 25, 0.92, 92], [24, 25, 0.96, 96], [1, 50, 0.02, 2],
        [3, 50, 0.06, 6], [7, 50, 0.14, 14], [9, 50, 0.18, 18], [11, 50, 0.22, 22],
        [13, 50, 0.26, 26], [17, 50, 0.34, 34], [19, 50, 0.38, 38], [21, 50, 0.42, 42],
        [23, 50, 0.46, 46], [27, 50, 0.54, 54], [29, 50, 0.58, 58], [1, 40, 0.025, 2.5],
        [3, 40, 0.075, 7.5], [7, 40, 0.175, 17.5], [9, 40, 0.225, 22.5], [11, 40, 0.275, 27.5],
        [13, 40, 0.325, 32.5],
      ],
      render([num, den, dec, pct], S) {
        return {
          promptHtml: `<p class="q-text">Complete the table below.</p>
            <table class="exam-table" style="width:78%;">
              <tr><th>Common<br>Fraction</th><th>Decimal<br>Fraction</th><th>Percentage</th></tr>
              <tr><td>${S.frac(num, den)}</td><td></td><td>${pct} %</td></tr>
            </table>`,
          diagramHtml: '',
          answer: dec,
          solutionHtml: `<b>Answer: ${dec}</b> — ${num} &divide; ${den} = ${pct}% &divide; 100 = <b>${dec}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [46],
      variants: [
        [3, 4, 9], [2, 3, 8], [3, 5, 7], [5, 6, 6],
        [4, 7, 5], [5, 8, 4], [7, 9, 5], [2, 5, 9],
        [3, 8, 6], [5, 7, 6], [4, 9, 7], [7, 8, 5],
        [3, 7, 8], [5, 9, 6], [7, 10, 6], [4, 5, 8],
        [9, 11, 3], [7, 12, 5], [4, 7, 2], [2, 9, 9], [3, 4, 10], [1, 3, 7], [5, 7, 10], [11, 12, 4],
        [3, 5, 3], [8, 9, 5], [3, 10, 4], [4, 9, 2], [1, 9, 12], [4, 11, 6], [2, 11, 2], [7, 10, 3],
        [3, 7, 12], [7, 8, 2], [1, 11, 3], [3, 8, 12], [7, 12, 2], [8, 9, 7], [7, 8, 4], [5, 7, 8],
        [3, 7, 9], [5, 6, 10], [2, 7, 2], [8, 11, 2], [2, 7, 10], [8, 11, 5], [1, 9, 6], [3, 4, 6],
        [3, 11, 2], [7, 9, 9], [2, 3, 10], [4, 9, 5], [3, 8, 4], [11, 12, 5], [8, 9, 10], [1, 6, 11],
        [3, 8, 3], [1, 9, 11], [7, 12, 8], [4, 7, 11], [1, 8, 10],
      ],
      render([n, d, k], S) {
        const targetDen = d * k;
        const ans = n * k;
        const box = `<span style="display:inline-block;width:24px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.frac(n, d)} &nbsp;=&nbsp; ${S.frac(box, targetDen)}</p>
            <p class="q-text">State the value of ${box}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${targetDen} &divide; ${d} = ${k}, so ${n} &times; ${k} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [77, 75],
      variants: [
        [7, 5, 2, 1, 9, 3], [4, 8, 3, 6, 2, 4], [6, 2, 9, 4, 5, 3], [8, 3, 4, 7, 1, 4],
        [5, 9, 1, 2, 8, 0], [3, 6, 7, 5, 4, 1], [9, 1, 5, 8, 3, 3], [2, 7, 8, 3, 6, 4],
        [6, 4, 2, 9, 7, 2], [8, 5, 6, 1, 4, 3], [4, 3, 9, 7, 2, 4], [7, 8, 1, 5, 6, 0],
        [5, 2, 4, 8, 9, 1], [9, 6, 3, 4, 1, 3], [3, 7, 5, 2, 8, 4], [6, 1, 8, 9, 3, 2],
        [3, 7, 5, 2, 4, 3], [6, 7, 4, 8, 1, 4], [6, 3, 5, 4, 7, 0], [5, 1, 2, 7, 3, 1],
        [4, 6, 9, 1, 3, 2], [2, 1, 4, 9, 6, 3], [6, 9, 1, 7, 5, 4], [5, 7, 1, 2, 9, 2],
        [4, 7, 3, 2, 8, 3], [5, 6, 2, 7, 1, 4], [5, 7, 1, 9, 3, 3], [7, 6, 2, 9, 8, 4],
        [3, 5, 6, 1, 8, 0], [3, 1, 9, 5, 4, 1], [1, 4, 2, 7, 3, 2], [3, 9, 7, 1, 5, 3],
        [8, 9, 6, 4, 5, 4], [8, 5, 2, 1, 3, 2], [8, 3, 9, 6, 2, 3], [4, 7, 3, 6, 8, 4],
        [6, 2, 8, 4, 3, 3], [2, 7, 8, 3, 5, 4], [1, 7, 5, 8, 9, 0], [2, 3, 4, 7, 9, 1],
        [9, 6, 7, 3, 2, 2], [4, 1, 5, 8, 7, 3], [8, 5, 9, 3, 7, 4], [6, 7, 8, 3, 9, 2],
        [6, 2, 9, 8, 7, 3], [5, 2, 6, 4, 8, 4], [3, 5, 9, 8, 2, 3], [2, 6, 4, 9, 1, 4],
        [8, 6, 3, 1, 4, 0], [7, 2, 9, 1, 8, 1], [8, 1, 6, 5, 4, 2], [3, 1, 8, 5, 9, 3],
        [4, 1, 3, 9, 2, 4], [1, 4, 8, 2, 6, 2], [1, 4, 9, 8, 2, 3], [2, 3, 8, 4, 6, 4],
        [7, 9, 3, 2, 6, 3], [1, 4, 9, 5, 2, 4], [4, 9, 8, 2, 3, 0], [2, 6, 4, 5, 9, 1],
        [9, 1, 3, 2, 4, 2],
      ],
      render([h, t, o, th, hu, blankIdx], S) {
        const digits = [h, t, o, th, hu];
        const labels = ['100', '10', '1', S.frac(1, 10), S.frac(1, 100)];
        const ansMap = [
          { str: '100', dec: 100 },
          { str: '10', dec: 10 },
          { str: '1', dec: 1 },
          { str: '1/10', dec: 0.1 },
          { str: '1/100', dec: 0.01 },
        ];
        const box = `<span style="display:inline-block;width:28px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        const terms = digits.map((d, i) => `(${d} &times; ${i === blankIdx ? box : labels[i]})`);
        const numStr = `${h}${t}${o}.${th}${hu}`;
        const ans = ansMap[blankIdx];
        const altNote = blankIdx >= 3 ? ` (or ${ans.dec})` : '';
        return {
          promptHtml: `<p class="q-text">Write the missing value in the expanded notation below.</p>
            <p class="q-text" style="margin-left:10px;">${numStr} = ${terms.slice(0, 3).join(' + ')} +<br>
            <span style="margin-left:56px;">${terms.slice(3).join(' + ')}</span></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.str}${altNote}</b> — The digit <b>${digits[blankIdx]}</b> has place value <b>${ans.str}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [3, 45], [1, 15], [2, 30], [4, 20],
        [5, 40], [6, 10], [7, 50], [8, 25],
        [9, 35], [10, 5], [11, 55], [12, 15],
        [4, 45], [7, 20], [9, 10], [2, 50],
        [3, 35], [3, 40], [12, 20], [11, 40], [9, 5], [8, 10], [3, 30], [11, 5],
        [5, 35], [6, 40], [5, 20], [10, 45], [11, 10], [12, 25], [3, 50], [3, 55],
        [9, 25], [4, 55], [1, 10], [12, 35], [7, 55], [6, 20], [9, 40], [10, 40],
        [6, 35], [8, 20], [11, 25], [5, 15], [7, 15], [5, 10], [7, 40], [6, 30],
        [9, 30], [10, 30], [11, 50], [4, 30], [10, 20], [5, 5], [1, 35], [6, 50],
        [2, 45], [11, 20], [3, 10], [8, 5], [9, 55],
      ],
      render([h, m], S) {
        const mm = String(m).padStart(2, '0');
        const hh = String(h).padStart(2, '0');
        const h24 = h === 12 ? '00' : String(h + 12);
        const accepted = [
          `${h}:${mm}`, `${hh}:${mm}`, `${h}.${mm}`, `${hh}.${mm}`,
          `${h24}:${mm}`, `${h}:${mm} am`, `${h}:${mm} pm`,
        ];
        return {
          promptHtml: `<p class="q-text">Write, in digital notation, the time shown on the clock.</p>`,
          diagramHtml: S.analogClock(h, m),
          answer: accepted,
          solutionHtml: `<b>Answer: ${h}:${mm}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${mm} minutes).`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'km',
      syllabusObj: [134, 135],
      variants: [
        [3200], [4500], [2750], [6400], [1800], [5250], [7600], [3900],
        [8100], [2450], [4700], [9300], [1250], [6850], [5400], [3650],
        [2400], [5600], [9500], [7050], [7500], [2650], [1200], [7800],
        [2300], [8200], [9450], [8150], [4050], [4150], [4400], [7850],
        [9150], [9350], [5950], [1950], [5050], [8550], [8600], [1650],
        [8350], [7400], [8500], [1300], [6050], [2950], [4450], [1400],
        [7650], [8450], [6900], [3700], [6150], [9250], [6200], [9800],
        [4100], [5850], [1500], [9050], [4550],
      ],
      render([m]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = Number((m / 1000).toFixed(3));
        return {
          promptHtml: `<p class="q-text">Complete this statement.</p>
            <p class="q-text" style="margin-left:14px;">${fmt(m)} metres = _____________ kilometres</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — Since 1 000 m = 1 km, ${fmt(m)} &divide; 1 000 = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'm',
      syllabusObj: [150, 153],
      variants: [
        [22, 10], [18, 9], [25, 12], [16, 11],
        [24, 15], [30, 14], [15, 8], [28, 10],
        [20, 13], [32, 12], [19, 10], [26, 15],
        [21, 12], [14, 9], [35, 12], [27, 10],
        [34, 16], [25, 11], [17, 6], [25, 14], [19, 8], [21, 9], [28, 8], [22, 13],
        [32, 9], [31, 9], [39, 11], [38, 16], [25, 18], [31, 7], [25, 15], [23, 6],
        [40, 8], [34, 15], [36, 13], [27, 13], [32, 14], [24, 14], [34, 11], [30, 18],
        [37, 9], [36, 6], [24, 16], [19, 16], [28, 9], [36, 8], [33, 9], [30, 16],
        [17, 8], [40, 13], [17, 10], [37, 16], [38, 9], [26, 8], [34, 7], [39, 15],
        [34, 9], [40, 9], [17, 9], [16, 7], [39, 10],
      ],
      render([L, W]) {
        const area = L * W;
        const svg = `<svg viewBox="0 0 290 132" width="265" height="122" aria-label="Rectangular garden ${L} m by W m">
          <defs>
            <pattern id="q8-hatch-${L}-${W}" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#555" stroke-width="1"/>
            </pattern>
            <marker id="q8-a1" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q8-a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="36" y1="18" x2="226" y2="18" stroke="#111" stroke-width="1.1" marker-start="url(#q8-a1)" marker-end="url(#q8-a2)"/>
          <rect x="108" y="8" width="46" height="18" fill="#fff"/>
          <text x="131" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} m</text>
          <rect x="36" y="30" width="190" height="84" fill="url(#q8-hatch-${L}-${W})" stroke="#111" stroke-width="1.5"/>
          <rect x="36" y="30" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="217" y="30" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="36" y="105" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <rect x="217" y="105" width="9" height="9" fill="#fff" stroke="#111" stroke-width="1"/>
          <line x1="238" y1="30" x2="238" y2="114" stroke="#111" stroke-width="1.1" marker-start="url(#q8-a1)" marker-end="url(#q8-a2)"/>
          <text x="246" y="77" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>W</i> m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The length of the rectangular garden shown above is ${L} m and the area is ${area} m<sup>2</sup>. Find, in metres, the width, <i>W</i>, of the garden.</p>`,
          diagramHtml: svg,
          answer: W,
          solutionHtml: `<b>Answer: ${W} m</b> — Width = Area &divide; Length = ${area} &divide; ${L} = <b>${W} m</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [108, 137],
      variants: [
        [22], [18], [26], [14], [30], [24], [16], [28],
        [34], [20], [32], [36], [12], [38], [40], [42],
        [6], [9], [8], [11], [10], [13], [44], [15],
        [46], [17], [48], [19], [50], [21], [52], [23],
        [54], [25], [56], [27], [58], [29], [60], [31],
        [62], [33], [64], [35], [66], [37], [68], [39],
        [70], [41], [72], [43], [74], [76], [78], [80],
        [82], [84], [86], [88], [90],
      ],
      render([d]) {
        const r = d / 2;
        const svg = `<svg viewBox="0 0 156 146" width="146" height="136" aria-label="Circle with diameter ${d} cm">
          <defs>
            <marker id="q9-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q9-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <circle cx="78" cy="73" r="56" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="25" y1="90" x2="131" y2="56" stroke="#111" stroke-width="1.3" marker-start="url(#q9-s)" marker-end="url(#q9-e)"/>
          <circle cx="78" cy="73" r="3" fill="#111"/>
          <text x="78" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">O</text>
          <text x="74" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-17.8 74 64)">${d} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The centre of the circle shown below is O. What is the length of the radius?</p>`,
          diagramHtml: svg,
          answer: r,
          solutionHtml: `<b>Answer: ${r} cm</b> — Radius = Diameter &divide; 2 = ${d} &divide; 2 = <b>${r} cm</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'packets',
      syllabusObj: [64, 67],
      variants: [
        [4, 5], [2, 6], [4, 7], [5, 4], [4, 9], [2, 8], [5, 6], [8, 3],
        [4, 6], [5, 7], [2, 9], [8, 4], [4, 8], [5, 5], [2, 7], [8, 5],
        [5, 3], [8, 11], [3, 11], [3, 6], [4, 14], [5, 8], [6, 5], [4, 3],
        [6, 7], [5, 13], [8, 12], [3, 9], [5, 9], [2, 4], [10, 6], [2, 11],
        [3, 10], [5, 11], [6, 11], [8, 13], [10, 3], [5, 14], [6, 2], [10, 9],
        [5, 10], [4, 4], [6, 14], [8, 7], [2, 5], [6, 10], [8, 8], [10, 10],
        [10, 7], [4, 2], [10, 11], [4, 10], [6, 4], [4, 13], [10, 4], [3, 3],
        [10, 13], [3, 2], [8, 9], [6, 3], [2, 13],
      ],
      render([den, litres], S) {
        const ans = litres * den;
        return {
          promptHtml: `<p class="q-text">How many ${S.frac(1, den)}-litre packets of milk can be filled from a container holding ${litres} litres?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} packets</b> — ${litres} &divide; ${S.frac(1, den)} = ${litres} &times; ${den} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: '°',
      syllabusObj: [114, 129],
      variants: [
        ['tri', ['x', 'y', 'z'], 180, 'scalene'],
        ['tri', ['a', 'b', 'c'], 180, 'acute'],
        ['tri', ['p', 'q', 'r'], 180, 'isosceles'],
        ['tri', ['m', 'n', 'k'], 180, 'right'],
        ['tri', ['d', 'e', 'f'], 180, 'obtuse'],
        ['quad', ['a', 'b', 'c', 'd'], 360, 'trapezium'],
        ['quad', ['p', 'q', 'r', 's'], 360, 'irregular'],
        ['quad', ['w', 'x', 'y', 'z'], 360, 'parallelogram'],
        ['quad', ['m', 'n', 'p', 'q'], 360, 'kite'],
        ['line', ['a', 'b', 'c'], 180, 'three'],
        ['line', ['p', 'q'], 180, 'two'],
        ['line', ['m', 'n', 'r'], 180, 'three2'],
        ['point', ['a', 'b', 'c', 'd'], 360, 'four'],
        ['point', ['p', 'q', 'r'], 360, 'three'],
        ['tri', ['u', 'v', 'w'], 180, 'tall'],
        ['quad', ['e', 'f', 'g', 'h'], 360, 'quad2'],
        ['tri', ['a', 'c', 'e'], 180, 'equil'], ['tri', ['f', 'g', 'h'], 180, 'invTri'],
        ['tri', ['r', 's', 't'], 180, 'rightR'], ['tri', ['j', 'k', 'm'], 180, 'obtuseL'],
        ['tri', ['b', 'd', 'g'], 180, 'wide'], ['tri', ['h', 'k', 'p'], 180, 'tiltL'],
        ['tri', ['c', 'm', 'w'], 180, 'tiltR'], ['tri', ['n', 's', 'v'], 180, 'invIso'],
        ['tri', ['d', 'p', 't'], 180, 'equil'], ['tri', ['e', 'r', 'y'], 180, 'rightR'],
        ['quad', ['a', 'b', 'e', 'f'], 360, 'rect'], ['quad', ['c', 'd', 'g', 'h'], 360, 'rhombus'],
        ['quad', ['j', 'k', 'm', 'n'], 360, 'trapR'], ['quad', ['p', 'r', 's', 't'], 360, 'trapInv'],
        ['quad', ['u', 'v', 'w', 'x'], 360, 'paraL'], ['quad', ['a', 'c', 'e', 'g'], 360, 'quad3'],
        ['quad', ['b', 'd', 'f', 'h'], 360, 'quad4'], ['quad', ['k', 'm', 'r', 's'], 360, 'kiteH'],
        ['quad', ['d', 'f', 'p', 'q'], 360, 'trapR'], ['quad', ['g', 'h', 't', 'v'], 360, 'rhombus'],
        ['line', ['a', 'b'], 180, 'twoL'], ['line', ['x', 'y'], 180, 'twoSteep'],
        ['line', ['m', 'n'], 180, 'twoFlat'], ['line', ['c', 'd'], 180, 'twoL'],
        ['line', ['r', 's', 't'], 180, 'threeL'], ['line', ['u', 'v', 'w'], 180, 'threeR'],
        ['line', ['d', 'e', 'f'], 180, 'threeL'], ['line', ['a', 'b', 'c', 'd'], 180, 'four'],
        ['line', ['p', 'q', 'r', 's'], 180, 'fourB'], ['line', ['w', 'x', 'y', 'z'], 180, 'four'],
        ['point', ['a', 'b', 'c'], 360, 'threeB'], ['point', ['x', 'y', 'z'], 360, 'threeB'],
        ['point', ['m', 'n', 'p'], 360, 'three'], ['point', ['e', 'f', 'g', 'h'], 360, 'fourB'],
        ['point', ['r', 's', 't', 'u'], 360, 'fourB'], ['point', ['w', 'x', 'y', 'z'], 360, 'four'],
        ['point', ['a', 'b', 'c', 'd', 'e'], 360, 'five'], ['point', ['p', 'q', 'r', 's', 't'], 360, 'fiveB'],
        ['right', ['a', 'b'], 90, 'r2a'], ['right', ['x', 'y'], 90, 'r2b'],
        ['right', ['p', 'q'], 90, 'r2c'], ['right', ['m', 'n'], 90, 'r2a'],
        ['right', ['a', 'b', 'c'], 90, 'r3a'], ['right', ['p', 'q', 'r'], 90, 'r3b'],
        ['right', ['x', 'y', 'z'], 90, 'r3a'],
      ],
      render([kind, lbls, ans, style]) {
        let svg = '';
        if (kind === 'tri') {
          const shapes = {
            scalene: { pts: '30,118 228,118 76,28', pos: [[78, 49], [48, 111], [190, 112]] },
            acute: { pts: '34,118 214,118 118,22', pos: [[118, 48], [56, 110], [186, 110]] },
            isosceles: { pts: '54,118 196,118 125,20', pos: [[125, 48], [72, 110], [176, 110]] },
            right: { pts: '46,118 210,118 46,24', pos: [[58, 52], [62, 108], [176, 110]] },
            obtuse: { pts: '28,118 218,118 168,30', pos: [[160, 52], [62, 111], [196, 110]] },
            tall: { pts: '64,120 186,120 108,18', pos: [[110, 46], [80, 112], [166, 112]] },
            equil: { pts: '56,118 194,118 125,18', pos: [[125, 48], [76, 110], [174, 110]] },
            invTri: { pts: '38,24 212,24 125,120', pos: [[64, 42], [186, 42], [125, 96]] },
            rightR: { pts: '40,118 204,118 204,24', pos: [[74, 110], [186, 108], [190, 54]] },
            obtuseL: { pts: '32,118 222,118 82,30', pos: [[88, 52], [54, 110], [188, 111]] },
            wide: { pts: '20,116 230,116 125,42', pos: [[125, 64], [54, 109], [196, 109]] },
            tiltL: { pts: '42,118 206,118 74,20', pos: [[80, 48], [56, 110], [174, 110]] },
            tiltR: { pts: '44,118 208,118 176,20', pos: [[168, 48], [76, 110], [194, 110]] },
            invIso: { pts: '58,20 192,20 125,122', pos: [[76, 38], [174, 38], [125, 96]] },
          };
          const s = shapes[style] || shapes.scalene;
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Triangle angles">
            <polygon points="${s.pts}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="${s.pos[0][0]}" y="${s.pos[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
            <text x="${s.pos[1][0]}" y="${s.pos[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
            <text x="${s.pos[2][0]}" y="${s.pos[2][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>
          </svg>`;
        } else if (kind === 'quad') {
          const shapes = {
            trapezium: { pts: '64,26 184,26 220,116 32,116', pos: [[74, 46], [174, 46], [196, 108], [54, 108]] },
            irregular: { pts: '48,32 198,22 216,112 34,116', pos: [[62, 50], [182, 42], [196, 104], [52, 108]] },
            parallelogram: { pts: '74,26 222,26 180,116 32,116', pos: [[86, 46], [202, 46], [168, 108], [54, 108]] },
            kite: { pts: '126,16 206,62 126,122 46,62', pos: [[126, 40], [184, 67], [126, 108], [68, 67]] },
            quad2: { pts: '56,24 188,36 218,116 38,108', pos: [[70, 44], [174, 52], [196, 108], [56, 100]] },
            rect: { pts: '44,26 206,26 206,112 44,112', pos: [[58, 44], [192, 44], [192, 104], [58, 104]] },
            rhombus: { pts: '125,16 212,68 125,120 38,68', pos: [[125, 40], [188, 72], [125, 106], [62, 72]] },
            trapR: { pts: '48,26 170,26 212,114 48,114', pos: [[62, 44], [160, 44], [190, 106], [62, 106]] },
            trapInv: { pts: '32,26 218,26 182,114 68,114', pos: [[54, 44], [196, 44], [172, 106], [78, 106]] },
            paraL: { pts: '30,26 178,26 220,114 72,114', pos: [[50, 44], [168, 44], [198, 106], [82, 106]] },
            quad3: { pts: '54,34 196,18 214,110 42,102', pos: [[68, 52], [184, 38], [194, 102], [58, 94]] },
            quad4: { pts: '66,22 206,34 190,116 36,112', pos: [[76, 42], [190, 50], [176, 106], [56, 104]] },
            kiteH: { pts: '36,68 106,20 214,68 106,116', pos: [[62, 72], [108, 42], [184, 72], [108, 104]] },
          };
          const s = shapes[style] || shapes.trapezium;
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Quadrilateral angles">
            <polygon points="${s.pts}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${lbls.map((l, i) => `<text x="${s.pos[i][0]}" y="${s.pos[i][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${l}</i>&deg;</text>`).join('')}
          </svg>`;
        } else if (kind === 'line') {
          let rays = '';
          if (lbls.length === 2) {
            const cfg = {
              two: { rx: 178, ry: 28, p: [[108, 83], [148, 87]] },
              twoL: { rx: 72, ry: 28, p: [[100, 87], [142, 83]] },
              twoSteep: { rx: 150, ry: 20, p: [[106, 83], [146, 86]] },
              twoFlat: { rx: 198, ry: 56, p: [[112, 81], [154, 90]] },
            }[style] || { rx: 178, ry: 28, p: [[108, 83], [148, 87]] };
            rays = `<line x1="125" y1="98" x2="${cfg.rx}" y2="${cfg.ry}" stroke="#111" stroke-width="1.5"/>
               <path d="M98 98 A27 27 0 0 1 152 98" fill="none" stroke="#111" stroke-width="1.1"/>
               <text x="${cfg.p[0][0]}" y="${cfg.p[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="${cfg.p[1][0]}" y="${cfg.p[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>`;
          } else if (lbls.length === 3) {
            const cfg = {
              threeL: { r1: [62, 46], r2: [148, 22], p: [[88, 90], [112, 66], [156, 84]] },
              threeR: { r1: [102, 22], r2: [190, 48], p: [[94, 84], [138, 66], [162, 90]] },
            }[style] || { r1: [76, 30], r2: [180, 34], p: [[90, 86], [125, 64], [160, 86]] };
            rays = `<line x1="125" y1="98" x2="${cfg.r1[0]}" y2="${cfg.r1[1]}" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="98" x2="${cfg.r2[0]}" y2="${cfg.r2[1]}" stroke="#111" stroke-width="1.5"/>
               <path d="M95 98 A30 30 0 0 1 155 98" fill="none" stroke="#111" stroke-width="1.1"/>
               <text x="${cfg.p[0][0]}" y="${cfg.p[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="${cfg.p[1][0]}" y="${cfg.p[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="${cfg.p[2][0]}" y="${cfg.p[2][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          } else {
            const cfg = style === 'fourB'
              ? { rs: [[56, 54], [110, 20], [176, 32]], p: [[80, 91], [104, 68], [138, 64], [164, 88]] }
              : { rs: [[60, 48], [125, 20], [190, 48]], p: [[82, 90], [108, 66], [142, 66], [168, 90]] };
            rays = `${cfg.rs.map(([rx, ry]) => `<line x1="125" y1="98" x2="${rx}" y2="${ry}" stroke="#111" stroke-width="1.5"/>`).join('')}
               <path d="M92 98 A33 33 0 0 1 158 98" fill="none" stroke="#111" stroke-width="1.1"/>
               ${lbls.map((l, i) => `<text x="${cfg.p[i][0]}" y="${cfg.p[i][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>${l}</i>&deg;</text>`).join('')}`;
          }
          svg = `<svg viewBox="0 0 250 116" width="236" height="110" aria-label="Angles on a straight line">
            <line x1="26" y1="98" x2="224" y2="98" stroke="#111" stroke-width="1.6"/>
            ${rays}
          </svg>`;
        } else if (kind === 'right') {
          const cx = 66, cy = 110;
          let inner = '';
          if (lbls.length === 2) {
            const cfg = {
              r2a: { rx: 146, ry: 44, p: [[92, 66], [120, 96]] },
              r2b: { rx: 120, ry: 28, p: [[84, 58], [116, 92]] },
              r2c: { rx: 162, ry: 68, p: [[96, 72], [124, 102]] },
            }[style] || { rx: 146, ry: 44, p: [[92, 66], [120, 96]] };
            inner = `<line x1="${cx}" y1="${cy}" x2="${cfg.rx}" y2="${cfg.ry}" stroke="#111" stroke-width="1.4"/>
              <path d="M${cx} ${cy - 34} A34 34 0 0 1 ${cx + 34} ${cy}" fill="none" stroke="#111" stroke-width="1.05"/>
              <text x="${cfg.p[0][0]}" y="${cfg.p[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
              <text x="${cfg.p[1][0]}" y="${cfg.p[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>`;
          } else {
            const cfg = style === 'r3b'
              ? { r1: [110, 24], r2: [160, 62], p: [[82, 54], [114, 72], [128, 102]] }
              : { r1: [118, 28], r2: [154, 58], p: [[84, 56], [112, 74], [126, 100]] };
            inner = `<line x1="${cx}" y1="${cy}" x2="${cfg.r1[0]}" y2="${cfg.r1[1]}" stroke="#111" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy}" x2="${cfg.r2[0]}" y2="${cfg.r2[1]}" stroke="#111" stroke-width="1.4"/>
              <path d="M${cx} ${cy - 36} A36 36 0 0 1 ${cx + 36} ${cy}" fill="none" stroke="#111" stroke-width="1.05"/>
              <text x="${cfg.p[0][0]}" y="${cfg.p[0][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
              <text x="${cfg.p[1][0]}" y="${cfg.p[1][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
              <text x="${cfg.p[2][0]}" y="${cfg.p[2][1]}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          }
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Angles in a right angle">
            <line x1="${cx}" y1="18" x2="${cx}" y2="${cy}" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="196" y2="${cy}" stroke="#111" stroke-width="1.6"/>
            <rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.15"/>
            ${inner}
          </svg>`;
        } else {
          let rays = '';
          if (lbls.length === 4 && style === 'fourB') {
            rays = `<line x1="125" y1="68" x2="164" y2="20" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="194" y2="86" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="94" y2="118" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="58" y2="42" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="158" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="142" y="106" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="82" y="88" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>
               <text x="112" y="40" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[3]}</i>&deg;</text>`;
          } else if (lbls.length === 4) {
            rays = `<line x1="125" y1="68" x2="125" y2="14" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="188" y2="54" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="160" y2="118" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="64" y2="86" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="148" y="46" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="154" y="88" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="108" y="106" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>
               <text x="88" y="54" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[3]}</i>&deg;</text>`;
          } else if (lbls.length === 5) {
            const offset = style === 'fiveB' ? 20 : 0;
            const degs = [0, 72, 144, 216, 288].map((d) => d - 90 + offset);
            const pt = (deg, rad) => [125 + rad * Math.cos((deg * Math.PI) / 180), 68 + rad * Math.sin((deg * Math.PI) / 180)];
            rays = degs.map((d) => {
              const [rx, ry] = pt(d, 56);
              return `<line x1="125" y1="68" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
            }).join('') + `<circle cx="125" cy="68" r="20" fill="none" stroke="#111" stroke-width="1"/>` +
            degs.map((d, i) => {
              const [lx, ly] = pt(d + 36, 36);
              return `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>${lbls[i]}</i>&deg;</text>`;
            }).join('');
          } else if (style === 'threeB') {
            rays = `<line x1="125" y1="68" x2="184" y2="30" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="162" y2="118" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="56" y2="54" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="158" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="92" y="104" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="112" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          } else {
            rays = `<line x1="125" y1="68" x2="125" y2="14" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="182" y2="104" stroke="#111" stroke-width="1.5"/>
               <line x1="125" y1="68" x2="68" y2="100" stroke="#111" stroke-width="1.5"/>
               <circle cx="125" cy="68" r="22" fill="none" stroke="#111" stroke-width="1"/>
               <text x="154" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[0]}</i>&deg;</text>
               <text x="118" y="108" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[1]}</i>&deg;</text>
               <text x="84" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>${lbls[2]}</i>&deg;</text>`;
          }
          svg = `<svg viewBox="0 0 250 132" width="236" height="124" aria-label="Angles at a point">${rays}</svg>`;
        }
        const listStr = lbls.length === 2
          ? `<i>${lbls[0]}</i> and <i>${lbls[1]}</i>`
          : lbls.slice(0, -1).map((l) => `<i>${l}</i>`).join(', ') + ` and <i>${lbls[lbls.length - 1]}</i>`;
        const reason = kind === 'tri'
          ? 'The interior angles of any triangle add up to <b>180&deg;</b>.'
          : kind === 'quad'
            ? 'The interior angles of any quadrilateral add up to <b>360&deg;</b>.'
            : kind === 'line'
              ? 'Angles on a straight line add up to <b>180&deg;</b>.'
              : kind === 'right'
                ? 'Angles in a right angle add up to <b>90&deg;</b>.'
                : 'Angles around a point add up to <b>360&deg;</b>.';
        return {
          promptHtml: `<p class="q-text">What is the sum of ${listStr}?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — ${reason}`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [[7, 6, 10, 6, 8, 5, 3, 6]],
        [[4, 8, 9, 8, 6, 5, 8, 7]],
        [[9, 5, 7, 9, 10, 4, 9, 6]],
        [[3, 7, 5, 7, 8, 10, 7, 4]],
        [[5, 10, 6, 5, 8, 5, 9, 7]],
        [[8, 4, 6, 4, 9, 7, 4, 10]],
        [[10, 7, 8, 10, 6, 9, 10, 5]],
        [[6, 3, 9, 3, 7, 5, 3, 8]],
        [[8, 7, 9, 7, 5, 6, 7, 4]],
        [[5, 9, 4, 6, 9, 8, 9, 7]],
        [[7, 4, 8, 5, 8, 10, 8, 6]],
        [[9, 6, 5, 6, 4, 8, 6, 7]],
        [[4, 5, 10, 5, 7, 8, 5, 9]],
        [[8, 10, 6, 10, 7, 9, 10, 4]],
        [[6, 8, 4, 7, 4, 9, 4, 5]],
        [[10, 9, 7, 9, 6, 8, 9, 5]],
        [[4, 6, 12, 5, 7, 5, 5, 10]], [[8, 8, 8, 6, 2, 4, 9, 8]], [[12, 8, 5, 4, 9, 12, 3, 12]], [[2, 9, 11, 7, 5, 11, 4, 11]],
        [[11, 6, 4, 6, 6, 5, 6, 10]], [[3, 5, 5, 5, 2, 7, 5, 9]], [[6, 6, 8, 6, 7, 6, 9, 5]], [[10, 4, 9, 4, 2, 4, 4, 3]],
        [[10, 8, 12, 11, 5, 4, 5, 5]], [[2, 7, 7, 6, 4, 7, 3, 5]], [[3, 3, 3, 5, 9, 6, 10, 8]], [[11, 7, 11, 10, 9, 8, 11, 3]],
        [[3, 2, 4, 11, 11, 7, 5, 11]], [[12, 7, 4, 10, 7, 5, 7, 9]], [[8, 4, 5, 7, 6, 7, 7, 3]], [[8, 8, 6, 3, 8, 9, 11, 4]],
        [[10, 10, 10, 3, 11, 10, 8, 6]], [[8, 3, 10, 12, 5, 12, 12, 9]], [[3, 7, 5, 4, 5, 12, 2, 5]], [[7, 2, 5, 8, 10, 11, 7, 7]],
        [[9, 8, 11, 10, 9, 9, 5, 7]], [[11, 7, 5, 4, 7, 2, 3, 7]], [[11, 6, 10, 6, 12, 8, 7, 6]], [[3, 11, 5, 7, 2, 3, 3, 3]],
        [[4, 10, 8, 3, 10, 11, 10, 2]], [[3, 3, 11, 9, 4, 3, 8, 10]], [[12, 11, 6, 10, 9, 11, 2, 11]], [[5, 11, 9, 2, 7, 11, 12, 11]],
        [[6, 8, 10, 5, 2, 5, 3, 5]], [[5, 4, 5, 7, 10, 3, 8, 5]], [[9, 9, 4, 3, 9, 9, 10, 6]], [[3, 11, 3, 3, 7, 4, 9, 3]],
        [[6, 7, 6, 8, 6, 2, 3, 5]], [[6, 6, 7, 6, 10, 8, 3, 5]], [[9, 8, 6, 2, 3, 5, 8, 8]], [[10, 3, 4, 4, 8, 2, 9, 4]],
        [[7, 7, 7, 9, 5, 4, 11, 12]], [[5, 9, 7, 5, 8, 5, 10, 5]], [[10, 3, 7, 12, 6, 6, 6, 2]], [[8, 11, 10, 6, 6, 6, 7, 5]],
        [[11, 2, 8, 5, 10, 10, 6, 10]], [[5, 12, 5, 10, 2, 5, 8, 7]], [[7, 8, 9, 7, 2, 7, 7, 4]], [[9, 6, 3, 6, 12, 6, 8, 2]],
        [[10, 2, 7, 7, 3, 4, 7, 12]],
      ],
      render([scores]) {
        const freq = {};
        scores.forEach((s) => { freq[s] = (freq[s] || 0) + 1; });
        const mode = Number(Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0]);
        return {
          promptHtml: `<p class="q-text">The table below shows the scores of 8 friends in a Mathematics quiz.</p>
            <div class="num-box" style="padding:8px 18px;letter-spacing:0.04em;">${scores.join(', &nbsp; ')}</div>
            <p class="q-text">Write the score representing the mode.</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The score <b>${mode}</b> occurs most often (${freq[mode]} times).`,
        };
      },
    },

    // ========================== SECTION II (Q13–Q38, 2 marks each) ==========================
    {
      id: 'q13', number: 13, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [9037, 3906], [8452, 4769], [7308, 2895], [6549, 3784],
        [9216, 4897], [5874, 3658], [8093, 4568], [7625, 3489],
        [6908, 5297], [9475, 2846], [8139, 3974], [7582, 4639],
        [6347, 5865], [9164, 3758], [8726, 2597], [7904, 4398],
        [6793, 5518], [6049, 2468], [9328, 5087], [7232, 2238], [9684, 2759], [7943, 6159], [6034, 4619], [9166, 6255],
        [6515, 6319], [9631, 3069], [5768, 5508], [6944, 3979], [7497, 5166], [8409, 5008], [3589, 2803], [7467, 4114],
        [8908, 5379], [7246, 6587], [9019, 6404], [7819, 2096], [7479, 6874], [7149, 3549], [7989, 6792], [8889, 3191],
        [7776, 5574], [6407, 4626], [7274, 4999], [8635, 3556], [3898, 3815], [6385, 6068], [8419, 1916], [8269, 4982],
        [9258, 6845], [3759, 2289], [8639, 2947], [9174, 2186], [7416, 2895], [7049, 4454], [4465, 3145], [5733, 3889],
        [9768, 6706], [5129, 4907], [8649, 3058], [8889, 5182], [9449, 4077],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Find the sum of ${fmt(a)} and ${fmt(b)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(a)} + ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [900, 99], [800, 88], [700, 65], [600, 74],
        [500, 89], [1000, 145], [900, 127], [800, 136],
        [700, 98], [600, 119], [500, 67], [1000, 238],
        [900, 245], [800, 94], [700, 152], [600, 86],
        [400, 265], [700, 82], [500, 334], [1500, 348], [800, 354], [500, 245], [900, 188], [1400, 197],
        [1200, 341], [1200, 211], [900, 374], [1500, 157], [800, 185], [1400, 264], [900, 363], [1000, 251],
        [1400, 256], [800, 332], [800, 371], [1200, 273], [700, 67], [1200, 291], [1300, 392], [1500, 394],
        [600, 114], [900, 392], [600, 142], [600, 296], [1400, 346], [600, 123], [800, 241], [900, 366],
        [1400, 113], [1500, 135], [1300, 221], [800, 253], [1400, 181], [1300, 223], [1300, 286], [800, 188],
        [1400, 184], [600, 146], [1500, 357], [600, 346], [1100, 51],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">Find the difference between ${fmt(a)} and ${fmt(b)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(a)} &minus; ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [51, 63],
      variants: [
        [2, 2, 3, 5, 1, 4], [1, 1, 2, 4, 2, 3], [2, 1, 2, 3, 1, 5], [1, 2, 3, 5, 2, 5],
        [3, 1, 3, 3, 3, 5], [2, 1, 4, 4, 4, 9], [1, 3, 5, 3, 3, 4], [3, 1, 2, 4, 2, 7],
        [2, 2, 5, 4, 1, 6], [1, 4, 5, 6, 1, 9], [4, 1, 2, 3, 5, 9], [2, 3, 4, 6, 2, 11],
        [3, 1, 5, 5, 5, 8], [1, 3, 4, 7, 3, 7], [2, 1, 3, 8, 4, 7], [3, 3, 4, 6, 2, 5],
        [5, 1, 7, 4, 1, 12], [1, 1, 5, 6, 2, 3], [1, 3, 7, 5, 3, 5], [2, 2, 3, 7, 1, 2],
        [3, 5, 9, 5, 5, 8], [4, 2, 3, 7, 2, 7], [4, 2, 5, 3, 2, 11], [5, 1, 4, 6, 2, 3],
        [2, 1, 2, 4, 4, 5], [2, 2, 9, 2, 1, 4], [4, 6, 7, 3, 1, 2], [1, 3, 4, 3, 3, 7],
        [2, 2, 5, 3, 1, 3], [4, 4, 5, 2, 11, 12], [2, 4, 9, 4, 1, 2], [1, 2, 3, 6, 3, 5],
        [5, 3, 5, 1, 1, 4], [4, 4, 5, 4, 1, 6], [1, 4, 5, 6, 2, 3], [1, 1, 3, 6, 3, 4],
        [3, 1, 8, 4, 4, 5], [4, 3, 8, 4, 4, 7], [3, 4, 7, 4, 1, 5], [1, 1, 3, 3, 3, 4],
        [1, 5, 7, 2, 11, 12], [1, 3, 5, 4, 3, 8], [4, 1, 8, 6, 6, 11], [1, 5, 9, 6, 3, 7],
        [5, 5, 8, 4, 4, 5], [4, 1, 2, 2, 4, 9], [5, 5, 6, 4, 2, 7], [3, 3, 8, 5, 1, 3],
        [3, 2, 3, 5, 5, 11], [2, 1, 5, 3, 2, 11], [3, 3, 10, 2, 8, 11], [3, 3, 4, 1, 3, 5],
        [4, 1, 5, 2, 6, 7], [5, 5, 7, 3, 1, 2], [4, 2, 7, 5, 5, 6], [5, 1, 2, 4, 8, 11],
        [1, 1, 9, 5, 2, 5], [3, 5, 9, 3, 3, 8], [2, 3, 4, 2, 10, 11], [5, 5, 8, 5, 1, 3],
        [1, 1, 7, 5, 1, 4],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const i1 = w1 * d1 + n1;
        const i2 = w2 * d2 + n2;
        const ans = (i1 * i2) / (d1 * d2);
        return {
          promptHtml: `<p class="q-text">Multiply ${S.mixed(w1, n1, d1)} by ${S.mixed(w2, n2, d2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${S.frac(i1, d1)} &times; ${S.frac(i2, d2)} = ${S.frac(i1 * i2, d1 * d2)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [1728, 12], [1568, 14], [1935, 15], [2176, 16],
        [1632, 12], [2028, 13], [2448, 18], [1872, 12],
        [2205, 15], [1792, 14], [2592, 16], [1989, 13],
        [2352, 12], [2688, 14], [2145, 15], [2808, 18],
        [3315, 15], [2223, 19], [2040, 17], [3840, 16], [2010, 15], [3024, 24], [1624, 14], [2033, 19],
        [4427, 19], [2376, 11], [2318, 19], [3366, 17], [1903, 11], [3120, 24], [3519, 17], [4425, 25],
        [3048, 12], [2660, 19], [2125, 17], [2728, 22], [2340, 12], [4572, 18], [3384, 24], [3375, 25],
        [4620, 22], [4608, 18], [1802, 17], [3090, 15], [2497, 11], [3376, 16], [3408, 24], [3440, 16],
        [4012, 17], [4925, 25], [1911, 13], [1712, 16], [4466, 22], [2794, 11], [3456, 16], [2159, 17],
        [2950, 25], [4369, 17], [2299, 11], [2850, 15], [3857, 19],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a / b;
        return {
          promptHtml: `<p class="q-text">Divide ${fmt(a)} by ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${fmt(a)} &divide; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [10, 9], [12, 8], [11, 7], [9, 6],
        [12, 9], [11, 8], [10, 6], [8, 5],
        [12, 5], [11, 9], [9, 4], [10, 7],
        [12, 10], [11, 6], [8, 3], [9, 7],
        [15, 12], [14, 2], [15, 2], [10, 3], [7, 6], [7, 3], [5, 4], [13, 10],
        [14, 6], [12, 11], [13, 8], [9, 3], [15, 11], [14, 5], [15, 6], [15, 8],
        [9, 8], [15, 5], [10, 8], [13, 6], [15, 13], [15, 3], [6, 3], [14, 9],
        [13, 7], [11, 2], [15, 4], [13, 12], [8, 7], [13, 3], [9, 2], [6, 4],
        [10, 4], [13, 5], [8, 2], [8, 6], [12, 2], [7, 4], [14, 11], [15, 10],
        [5, 2], [13, 9], [14, 12], [12, 6], [12, 4],
      ],
      render([a, b]) {
        const ans = a * a - b * b;
        const box = `<span style="display:inline-block;width:26px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a}<sup>2</sup> &minus; ${b}<sup>2</sup> = ${box}</p>
            <p class="q-text">Find the value of ${box}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a}<sup>2</sup> = ${a * a}, ${b}<sup>2</sup> = ${b * b}; ${a * a} &minus; ${b * b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [94, 43],
      variants: [
        [40, 10], [25, 12], [20, 15], [50, 18],
        [30, 12], [60, 18], [75, 24], [40, 16],
        [80, 20], [15, 9], [35, 14], [45, 18],
        [25, 19], [60, 27], [75, 33], [20, 17],
        [20, 32], [50, 19], [25, 8], [12, 18], [50, 76], [75, 54], [50, 57], [70, 14],
        [30, 24], [30, 27], [50, 79], [10, 6], [45, 27], [30, 30], [50, 32], [50, 86],
        [75, 87], [40, 40], [60, 60], [10, 13], [75, 93], [80, 104], [50, 84], [90, 63],
        [25, 45], [20, 36], [60, 114], [15, 27], [40, 12], [50, 72], [80, 112], [50, 47],
        [25, 25], [30, 36], [12, 24], [75, 132], [50, 82], [35, 49], [40, 8], [60, 36],
        [20, 30], [60, 90], [20, 26], [75, 48], [50, 62],
      ],
      render([pct, val]) {
        const ans = (val * 100) / pct;
        return {
          promptHtml: `<p class="q-text">${pct} % of a number, P, is ${val}. What is the value of P?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — If ${pct}% of P = ${val}, then 100% = (${val} &times; 100) &divide; ${pct} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'mixed_number', unit: '%',
      syllabusObj: [44, 90],
      variants: [
        [8, 5, 'eight'], [8, 3, 'eight'], [8, 7, 'eight'], [8, 1, 'eight'],
        [5, 3, 'five'], [5, 2, 'five'], [5, 4, 'five'], [10, 7, 'ten'],
        [10, 3, 'ten'], [10, 9, 'ten'], [4, 3, 'four'], [4, 1, 'four'],
        [20, 7, 'twenty'], [20, 9, 'twenty'], [20, 11, 'twenty'], [20, 13, 'twenty'],
        [25, 15, 'twenty-five'], [16, 2, 'sixteen'], [25, 1, 'twenty-five'], [25, 17, 'twenty-five'],
        [12, 9, 'twelve'], [25, 11, 'twenty-five'], [20, 4, 'twenty'], [16, 12, 'sixteen'],
        [25, 5, 'twenty-five'], [8, 6, 'eight'], [25, 13, 'twenty-five'], [25, 16, 'twenty-five'],
        [25, 24, 'twenty-five'], [20, 8, 'twenty'], [25, 18, 'twenty-five'], [25, 14, 'twenty-five'],
        [20, 5, 'twenty'], [20, 6, 'twenty'], [16, 10, 'sixteen'], [16, 6, 'sixteen'],
        [25, 9, 'twenty-five'], [8, 4, 'eight'], [25, 3, 'twenty-five'], [16, 14, 'sixteen'],
        [10, 2, 'ten'], [25, 6, 'twenty-five'], [10, 8, 'ten'], [20, 3, 'twenty'],
        [20, 19, 'twenty'], [20, 10, 'twenty'], [16, 4, 'sixteen'], [12, 6, 'twelve'],
        [16, 8, 'sixteen'], [10, 1, 'ten'], [20, 12, 'twenty'], [25, 20, 'twenty-five'],
        [20, 2, 'twenty'], [25, 21, 'twenty-five'], [20, 14, 'twenty'], [20, 16, 'twenty'],
        [12, 3, 'twelve'], [25, 19, 'twenty-five'], [20, 17, 'twenty'], [5, 1, 'five'],
        [25, 10, 'twenty-five'],
      ],
      render([parts, shaded, word], S) {
        const pct = Number(((shaded / parts) * 100).toFixed(3));
        return {
          promptHtml: `<p class="q-text">The circle is divided into ${word} equal sectors. What percentage of the circle is shaded?</p>`,
          diagramHtml: S.fractionPie(parts, shaded),
          answer: { str: String(pct), dec: pct },
          solutionHtml: `<b>Answer: ${pct}%</b> — ${S.frac(shaded, parts)} &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [48],
      variants: [
        [2, 3, 3, 4], [4, 5, 3, 4], [3, 6, 1, 2], [5, 8, 2, 3],
        [7, 10, 3, 5], [2, 5, 4, 10], [3, 8, 2, 5], [5, 6, 7, 9],
        [4, 7, 3, 5], [6, 9, 2, 3], [7, 8, 5, 6], [3, 5, 5, 8],
        [4, 9, 1, 2], [5, 7, 2, 3], [3, 4, 9, 12], [5, 9, 3, 5],
        [2, 7, 3, 10], [5, 6, 1, 8], [2, 4, 4, 8], [1, 4, 4, 5], [8, 9, 1, 2], [2, 7, 7, 12], [5, 11, 1, 8], [4, 12, 3, 9],
        [1, 9, 1, 4], [2, 11, 1, 8], [2, 9, 1, 3], [7, 8, 3, 4], [3, 9, 4, 12], [6, 11, 5, 7], [5, 11, 2, 5], [7, 12, 8, 11],
        [1, 6, 1, 11], [2, 4, 1, 2], [1, 4, 5, 8], [5, 9, 3, 7], [1, 11, 3, 7], [1, 2, 4, 9], [2, 8, 3, 12], [1, 12, 2, 11],
        [5, 8, 4, 11], [2, 11, 2, 5], [3, 4, 2, 3], [2, 9, 3, 10], [7, 12, 6, 11], [2, 9, 6, 11], [4, 7, 1, 4], [8, 12, 4, 6],
        [2, 7, 3, 8], [7, 9, 3, 8], [7, 9, 7, 8], [3, 5, 1, 10], [4, 8, 6, 12], [1, 9, 11, 12], [3, 10, 1, 6], [3, 4, 10, 11],
        [5, 12, 3, 10], [1, 3, 2, 6], [3, 11, 5, 12], [2, 3, 1, 11], [3, 5, 3, 4],
      ],
      render([n1, d1, n2, d2], S) {
        const lhs = n1 * d2, rhs = n2 * d1;
        const sign = lhs < rhs ? '<' : lhs > rhs ? '>' : '=';
        const signWord = sign === '<' ? 'less than' : sign === '>' ? 'greater than' : 'equal to';
        const circle = `<span style="display:inline-block;width:24px;height:24px;border:1.3px solid #111;border-radius:50%;vertical-align:middle;margin:0 12px;"></span>`;
        return {
          promptHtml: `<p class="q-text">Which ONE of the signs, =, &gt;, &lt;, should be placed in the circle to make the statement correct?</p>
            <p class="q-text" style="margin-left:28px;font-size:17px;">${S.frac(n1, d1)} ${circle} ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: sign,
          solutionHtml: `<b>Answer: ${sign}</b> — Cross-multiplying: ${n1} &times; ${d2} = ${lhs} and ${n2} &times; ${d1} = ${rhs}, so ${S.frac(n1, d1)} is ${signWord} ${S.frac(n2, d2)} (<b>${sign}</b>).`,
        };
      },
    },
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'eggs',
      syllabusObj: [58, 68],
      variants: [
        ['Tom', 2, 1, 6], ['Ravi', 3, 1, 4], ['Asha', 2, 1, 4], ['Devon', 4, 1, 6],
        ['Kerry', 3, 1, 6], ['Maya', 2, 1, 8], ['Andre', 5, 1, 5], ['Sita', 3, 1, 9],
        ['Liam', 4, 1, 8], ['Nadia', 2, 1, 3], ['Jude', 5, 1, 6], ['Tasha', 3, 2, 9],
        ['Kyle', 4, 1, 4], ['Priya', 2, 3, 8], ['Omar', 3, 1, 3], ['Renee', 5, 1, 4],
        ['Mona', 3, 2, 9], ['Shania', 4, 5, 12], ['Kavita', 5, 1, 3], ['Nikhil', 7, 1, 4],
        ['Ivan', 7, 1, 6], ['Liam', 6, 1, 9], ['Maya', 2, 1, 6], ['Gina', 3, 1, 6],
        ['Leah', 5, 1, 10], ['Tasha', 2, 1, 12], ['Renee', 3, 1, 3], ['Nadia', 2, 3, 8],
        ['Alana', 5, 2, 5], ['Simone', 6, 1, 3], ['Elena', 4, 1, 3], ['Paul', 8, 1, 3],
        ['Rohan', 7, 1, 3], ['Farah', 4, 1, 4], ['Kieran', 8, 1, 12], ['Meera', 5, 1, 12],
        ['Kerry', 2, 1, 4], ['Sonia', 3, 1, 12], ['Helen', 4, 3, 8], ['Kyle', 6, 4, 9],
        ['Omar', 6, 1, 12], ['Betty', 4, 1, 8], ['Tom', 6, 1, 4], ['Mark', 7, 5, 12],
        ['Asha', 2, 1, 3], ['Kevon', 6, 5, 12], ['Anika', 4, 1, 12], ['Dion', 7, 1, 12],
        ['Andre', 6, 3, 8], ['Nisha', 5, 1, 4], ['Carla', 3, 1, 4], ['Devon', 6, 1, 8],
        ['Amara', 5, 3, 10], ['Neil', 8, 1, 4], ['Priya', 2, 5, 12], ['Hema', 4, 1, 6],
        ['Jada', 3, 5, 12], ['Tricia', 5, 5, 12], ['Jude', 6, 2, 9], ['Sita', 2, 1, 8],
        ['Darius', 8, 5, 12],
      ],
      render([name, dozens, num, den], S) {
        const total = dozens * 12;
        const ans = (total * num) / den;
        const female = ['Asha','Kerry','Maya','Sita','Nadia','Tasha','Priya','Renee','Carla','Gina','Lana','Mona','Paula','Sonia','Jada','Elena','Farah','Hema','Betty','Helen','Anika','Shania','Kavita','Nisha','Zara','Alana','Keisha','Leah','Amara','Meera','Tricia','Simone'];
        return {
          promptHtml: `<p class="q-text">${name} bought ${dozens} dozen eggs. ${female.includes(name) ? 'She' : 'He'} found that ${S.frac(num, den)} of them were bad. How many eggs were bad?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} eggs</b> — ${dozens} dozen = ${dozens} &times; 12 = ${total} eggs. ${S.frac(num, den)} of ${total} = <b>${ans} eggs</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 86],
      variants: [
        [50, 15], [40, 12], [25, 10], [50, 20],
        [20, 7], [40, 18], [25, 8], [50, 18],
        [20, 9], [40, 10], [50, 24], [25, 11],
        [40, 14], [20, 5], [50, 11], [25, 6],
        [50, 22], [50, 10], [50, 25], [50, 16], [20, 10], [50, 40], [25, 15], [25, 17],
        [50, 31], [40, 24], [50, 39], [20, 14], [50, 30], [40, 30], [20, 15], [50, 34],
        [50, 13], [25, 9], [20, 8], [20, 16], [20, 13], [25, 7], [50, 33], [25, 13],
        [40, 16], [40, 26], [50, 19], [50, 32], [20, 4], [40, 20], [50, 35], [50, 17],
        [25, 20], [25, 12], [20, 6], [25, 16], [50, 29], [50, 37], [50, 26], [25, 18],
        [50, 28], [40, 32], [50, 23], [25, 14], [20, 11],
      ],
      render([total, boys], S) {
        const girls = total - boys;
        const ans = Number((girls / total).toFixed(2));
        return {
          promptHtml: `<p class="q-text">In a class of ${total} pupils, there are ${boys} boys. Write the number of girls in the class as a decimal fraction.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Girls = ${total} &minus; ${boys} = ${girls}. As a decimal: ${S.frac(girls, total)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [2.82, 0.06], [3.36, 0.08], [2.45, 0.05], [4.32, 0.09],
        [2.52, 0.04], [3.78, 0.07], [2.16, 0.06], [4.48, 0.08],
        [3.15, 0.05], [5.04, 0.09], [2.94, 0.07], [3.48, 0.06],
        [1.92, 0.04], [4.16, 0.08], [3.69, 0.09], [2.66, 0.07],
        [2.88, 0.06], [3.99, 0.07], [4.24, 0.08], [2.64, 0.04], [3.12, 0.06], [3.28, 0.04], [1.95, 0.05], [3.96, 0.09],
        [4.26, 0.06], [5.46, 0.07], [5.44, 0.08], [1.84, 0.04], [4.62, 0.06], [5.67, 0.07], [4.68, 0.06], [1.62, 0.06],
        [2.22, 0.06], [6.32, 0.08], [2.64, 0.08], [1.47, 0.03], [4.68, 0.09], [3.43, 0.07], [1.38, 0.06], [2.34, 0.03],
        [4.32, 0.06], [5.04, 0.08], [3.52, 0.04], [1.76, 0.04], [1.86, 0.03], [5.76, 0.09], [1.62, 0.03], [4.96, 0.08],
        [1.55, 0.05], [2.88, 0.12], [3.48, 0.04], [1.24, 0.04], [3.72, 0.06], [3.06, 0.09], [4.08, 0.08], [2.87, 0.07],
        [3.15, 0.07], [5.04, 0.12], [6.12, 0.09], [2.07, 0.03], [2.52, 0.06],
      ],
      render([a, b]) {
        const num = Math.round(a * 100);
        const den = Math.round(b * 100);
        const ans = num / den;
        return {
          promptHtml: `<p class="q-text">Evaluate ${a.toFixed(2)} &divide; ${b.toFixed(2)} .</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both by 100: ${num} &divide; ${den} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'mixed_number', unit: 'litres',
      syllabusObj: [65, 162],
      variants: [
        ['Betty', 4, 8], ['Carla', 3, 6], ['Dion', 2, 8], ['Elena', 6, 8],
        ['Farah', 2, 5], ['Gina', 3, 5], ['Hema', 4, 5], ['Ivan', 3, 4],
        ['Jada', 1, 4], ['Kevon', 3, 8], ['Lana', 5, 8], ['Mona', 2, 4],
        ['Nikhil', 4, 10], ['Paula', 6, 10], ['Rohan', 7, 10], ['Sonia', 5, 10],
        ['Tasha', 8, 20], ['Priya', 1, 20], ['Renee', 2, 16], ['Carla', 4, 16],
        ['Gina', 8, 25], ['Lana', 13, 20], ['Mona', 3, 25], ['Paula', 7, 8],
        ['Sonia', 9, 25], ['Jada', 8, 10], ['Elena', 1, 8], ['Farah', 6, 20],
        ['Hema', 5, 25], ['Betty', 6, 15], ['Helen', 1, 25], ['Anika', 21, 25],
        ['Shania', 10, 20], ['Kavita', 11, 20], ['Nisha', 23, 25], ['Zara', 18, 20],
        ['Alana', 9, 12], ['Keisha', 5, 20], ['Leah', 19, 25], ['Amara', 22, 25],
        ['Meera', 6, 16], ['Tricia', 1, 5], ['Simone', 13, 25], ['Tom', 6, 12],
        ['Ravi', 4, 25], ['Devon', 7, 25], ['Andre', 3, 15], ['Liam', 6, 25],
        ['Jude', 9, 10], ['Kyle', 2, 20], ['Omar', 12, 20], ['Kevon', 10, 16],
        ['Rohan', 19, 20], ['Nikhil', 20, 25], ['Ivan', 7, 20], ['Dion', 14, 25],
        ['Mark', 16, 25], ['Paul', 4, 20], ['Neil', 2, 25], ['Martin', 2, 10],
        ['Surju', 8, 16],
      ],
      render([name, litres, boys], S) {
        const gcd = (x, y) => (y ? gcd(y, x % y) : x);
        const g = gcd(litres, boys);
        const n = litres / g, d = boys / g;
        const dec = Number((litres / boys).toFixed(3));
        return {
          promptHtml: `<p class="q-text">${name} shares ${litres} ${litres === 1 ? 'litre' : 'litres'} of soda equally among ${boys} boys. How much soda, in litres, does EACH boy receive?</p>`,
          diagramHtml: '',
          answer: { str: `${n}/${d}`, dec },
          solutionHtml: `<b>Answer: ${S.frac(n, d)} litre (or ${dec} L)</b> — ${litres} &divide; ${boys} = ${S.frac(litres, boys)} = <b>${S.frac(n, d)}</b> (${dec}) litre.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [98, 178],
      variants: [
        [14, 20, 1, 30], [12, 15, 1, 30], [16, 20, 1, 15], [18, 30, 1, 40],
        [10, 15, 1, 45], [20, 25, 1, 15], [15, 20, 2, 0], [18, 20, 1, 30],
        [12, 20, 2, 10], [24, 30, 1, 45], [16, 20, 1, 45], [14, 15, 1, 30],
        [22, 20, 1, 10], [18, 15, 1, 15], [20, 30, 2, 15], [12, 10, 1, 20],
        [19, 15, 2, 15], [17, 15, 1, 30], [27, 25, 1, 40], [9, 15, 3, 0],
        [24, 20, 2, 10], [30, 25, 1, 45], [26, 20, 2, 10], [13, 15, 2, 15],
        [9, 15, 1, 45], [9, 10, 2, 30], [28, 20, 1, 15], [19, 25, 1, 40],
        [12, 10, 2, 45], [31, 25, 2, 30], [21, 20, 1, 20], [18, 15, 1, 40],
        [9, 15, 1, 40], [22, 25, 1, 15], [21, 15, 1, 30], [14, 10, 1, 20],
        [23, 25, 1, 15], [23, 20, 1, 40], [30, 30, 2, 30], [28, 20, 1, 20],
        [20, 20, 2, 0], [10, 10, 3, 0], [30, 30, 1, 40], [23, 20, 2, 0],
        [21, 30, 2, 0], [28, 25, 1, 40], [30, 25, 3, 0], [9, 10, 2, 20],
        [31, 30, 3, 0], [10, 12, 2, 30], [10, 10, 2, 15], [15, 15, 1, 40],
        [15, 25, 1, 45], [10, 10, 2, 30], [14, 12, 2, 30], [15, 25, 2, 0],
        [12, 15, 3, 0], [18, 25, 2, 30], [12, 10, 1, 30], [28, 30, 1, 30],
        [30, 30, 3, 0],
      ],
      render([dist, mins, hrs, remMins]) {
        const totalMins = hrs * 60 + remMins;
        const ans = (dist * totalMins) / mins;
        const timeStr = remMins === 0 ? `${hrs} ${hrs === 1 ? 'hour' : 'hours'}` : `${hrs} ${hrs === 1 ? 'hour' : 'hours'} ${remMins} minutes`;
        return {
          promptHtml: `<p class="q-text">A car travels ${dist} km in ${mins} minutes. How many kilometres will it travel in ${timeStr}, if it travels at the same speed?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — ${timeStr} = ${totalMins} minutes. Distance = ${dist} &times; (${totalMins} &divide; ${mins}) = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [96, 95],
      variants: [
        ['Mr Singh', 'February 5, 2002', 1500, 3, 11],
        ['Ms Ali', 'March 12, 2002', 2000, 2, 9],
        ['Mr Ramkissoon', 'April 8, 2002', 1200, 4, 8],
        ['Mrs Baptiste', 'May 19, 2002', 2500, 3, 6],
        ['Mr Clarke', 'June 4, 2002', 1800, 2, 10],
        ['Ms Persad', 'July 15, 2002', 3000, 3, 7],
        ['Mr Thomas', 'August 22, 2002', 1600, 4, 5],
        ['Mrs Joseph', 'September 10, 2002', 2400, 2, 8],
        ['Mr Mohammed', 'October 3, 2002', 3500, 2, 6],
        ['Ms Charles', 'November 14, 2002', 4000, 3, 5],
        ['Mr Pierre', 'January 20, 2002', 1400, 5, 7],
        ['Mrs Khan', 'February 18, 2002', 2200, 3, 9],
        ['Mr Lewis', 'March 27, 2002', 1500, 4, 12],
        ['Ms Noel', 'April 16, 2002', 2800, 2, 5],
        ['Mr Maharaj', 'May 9, 2002', 3200, 3, 8],
        ['Mrs Gomes', 'June 25, 2002', 1800, 4, 7],
        ['Mr Singh', 'January 30, 2002', 3900, 3, 12], ['Ms Ali', 'February 5, 2002', 1900, 4, 11],
        ['Mr Ramkissoon', 'March 9, 2002', 4800, 3, 11], ['Mrs Baptiste', 'April 4, 2002', 3000, 3, 10],
        ['Mr Clarke', 'May 20, 2002', 2600, 2, 9], ['Ms Persad', 'June 3, 2002', 1700, 3, 4],
        ['Mr Thomas', 'July 27, 2002', 4300, 4, 7], ['Mrs Joseph', 'August 19, 2002', 3300, 4, 6],
        ['Mr Mohammed', 'September 11, 2002', 3800, 2, 10], ['Ms Charles', 'October 4, 2002', 3100, 5, 14],
        ['Mr Pierre', 'November 29, 2002', 2500, 2, 8], ['Mrs Khan', 'December 12, 2002', 3700, 2, 8],
        ['Mr Lewis', 'January 9, 2002', 3700, 4, 8], ['Ms Noel', 'February 25, 2002', 5900, 2, 10],
        ['Mr Maharaj', 'March 5, 2002', 1800, 4, 10], ['Mrs Gomes', 'April 24, 2002', 1400, 2, 5],
        ['Mr Rampersad', 'May 23, 2002', 5900, 5, 10], ['Ms Peters', 'June 30, 2002', 3300, 4, 8],
        ['Mr Edwards', 'July 28, 2002', 4300, 2, 7], ['Mrs Hosein', 'August 23, 2002', 2400, 3, 7],
        ['Mr Williams', 'September 18, 2002', 2800, 3, 4], ['Ms Boodoo', 'October 31, 2002', 4100, 3, 9],
        ['Mr George', 'November 22, 2002', 5300, 4, 4], ['Mrs Samuel', 'December 20, 2002', 3600, 4, 4],
        ['Mr Seecharan', 'January 29, 2002', 3800, 2, 13], ['Ms Grant', 'February 13, 2002', 2100, 5, 13],
        ['Mr Francis', 'March 4, 2002', 4600, 5, 11], ['Mrs Deonarine', 'April 22, 2002', 5700, 5, 12],
        ['Mr Alexander', 'May 26, 2002', 3600, 2, 10], ['Ms Henry', 'June 26, 2002', 1300, 4, 7],
        ['Mr Sookdeo', 'July 16, 2002', 5300, 3, 4], ['Mrs Roberts', 'August 27, 2002', 3500, 5, 14],
        ['Mr Phillip', 'September 12, 2002', 1800, 3, 14], ['Ms Jagdeo', 'October 29, 2002', 5500, 5, 10],
        ['Mr James', 'November 2, 2002', 3000, 5, 10], ['Mrs Balgobin', 'December 19, 2002', 1100, 5, 6],
        ['Mr Paul', 'January 19, 2002', 4300, 5, 8], ['Ms Antoine', 'February 4, 2002', 2300, 4, 5],
        ['Mr Narine', 'March 1, 2002', 3900, 4, 14], ['Mrs Mitchell', 'April 15, 2002', 5800, 3, 12],
        ['Mr Simon', 'May 2, 2002', 5200, 4, 10], ['Ms Seepersad', 'June 26, 2002', 2900, 2, 4],
        ['Mr Julien', 'July 30, 2002', 5400, 2, 6], ['Mrs Sammy', 'August 27, 2002', 3800, 5, 11],
        ['Mr Mendoza', 'September 14, 2002', 1100, 2, 6],
      ],
      render([name, dateStr, principal, years, rate]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const si = (principal * rate * years) / 100;
        const svg = `<svg viewBox="0 0 320 132" width="305" height="126" aria-label="Loan terms slip">
          <path d="M12,10 L308,10 L308,118 L286,106 L264,120 L240,108 L216,120 L192,108 L168,120 L144,108 L120,120 L96,108 L72,120 L48,108 L26,120 L12,110 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="160" y="29" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">CITIBANK LOANS DEPARTMENT</text>
          <text x="294" y="47" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5">${dateStr}</text>
          <text x="36" y="69" font-family="Times New Roman, serif" font-size="13.5">Loan Requested</text>
          <text x="184" y="69" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="69" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">$${fmt(principal)}</text>
          <text x="36" y="86" font-family="Times New Roman, serif" font-size="13.5">Time to repay</text>
          <text x="184" y="86" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="86" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${years} years</text>
          <text x="36" y="103" font-family="Times New Roman, serif" font-size="13.5">Rate per annum</text>
          <text x="184" y="103" font-family="Times New Roman, serif" font-size="13.5">=</text>
          <text x="210" y="103" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rate} %</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The terms for ${name}'s loan from the Citibank are shown above. Calculate the simple interest ${name} will have to pay.</p>`,
          diagramHtml: svg,
          answer: si,
          solutionHtml: `<b>Answer: $${fmt(si)}</b> — Simple Interest = (P &times; R &times; T) &divide; 100 = ($${fmt(principal)} &times; ${rate} &times; ${years}) &divide; 100 = <b>$${fmt(si)}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [134, 137],
      variants: [
        [5, 500, 3.5], [4, 750, 2.25], [6, 400, 4.6], [3, 800, 5.2],
        [7, 500, 4.5], [5, 250, 3.75], [8, 600, 2.4], [4, 500, 6.5],
        [6, 200, 3.8], [5, 700, 4.3], [9, 500, 3.5], [4, 300, 5.7],
        [7, 250, 2.75], [6, 800, 5.2], [5, 600, 4.4], [8, 500, 4.5],
        [3, 850, 5.25], [9, 700, 7.6], [4, 850, 5.55], [9, 200, 5.9], [5, 250, 3.45], [11, 950, 3.35], [9, 650, 5.45], [11, 800, 7.9],
        [5, 450, 3.65], [9, 550, 4.25], [8, 200, 3.4], [9, 150, 9.25], [10, 700, 6.7], [6, 700, 9.9], [7, 450, 7.25], [9, 550, 6.85],
        [10, 400, 3.9], [5, 550, 9.65], [4, 300, 3.3], [11, 850, 8.65], [9, 150, 4.85], [9, 900, 6.6], [2, 600, 6.2], [5, 150, 5.45],
        [2, 550, 2.45], [3, 850, 6.35], [10, 900, 5.8], [10, 350, 9.75], [7, 800, 4.3], [11, 800, 8.9], [3, 650, 3.65], [6, 500, 5.6],
        [9, 750, 3.35], [2, 200, 2.7], [9, 950, 5.65], [6, 600, 4.9], [9, 150, 2.85], [2, 900, 7.6], [7, 250, 9.25], [7, 350, 4.75],
        [4, 950, 2.35], [4, 600, 5.3], [10, 450, 2.85], [3, 500, 9.5], [10, 600, 9.8],
      ],
      render([runKm, swimM, cycKm]) {
        const swimKm = swimM / 1000;
        const ans = Number((runKm + swimKm + cycKm).toFixed(2));
        return {
          promptHtml: `<p class="q-text">In a triathlon, an athlete ran ${runKm} kilometres, swam ${swimM} metres and then cycled a further ${cycKm} kilometres. How many kilometres did the athlete cover <b>altogether</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} km</b> — ${swimM} m = ${swimKm} km. Total = ${runKm} + ${swimKm} + ${cycKm} = <b>${ans} km</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [137, 143],
      variants: [
        [77], [28], [35], [42], [49], [56], [63], [70],
        [84], [91], [98], [105], [112], [119], [126], [140],
        [14], [21], [133], [147], [154], [161], [168], [175],
        [182], [189], [196], [203], [210], [217], [224], [231],
        [238], [245], [252], [259], [266], [273], [280], [287],
        [294], [301], [308], [315], [322], [329], [336], [343],
        [350], [357], [364], [371], [378], [385], [392], [399],
        [406], [413], [420], [427], [434],
      ],
      render([d], S) {
        const c = (22 * d) / 7;
        return {
          promptHtml: `<p class="q-text">The diameter of a circular race track is ${d} metres. Calculate its circumference.</p>
            <p class="q-text" style="text-align:right;margin-right:24px;">(Use &pi; = ${S.frac(22, 7)})</p>`,
          diagramHtml: '',
          answer: c,
          solutionHtml: `<b>Answer: ${c} m</b> — Circumference = &pi; &times; d = ${S.frac(22, 7)} &times; ${d} = 22 &times; ${d / 7} = <b>${c} m</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25],
      variants: [
        [3, 4, 6], [4, 3, 5], [5, 4, 7], [3, 5, 8],
        [6, 3, 4], [4, 5, 6], [2, 6, 7], [5, 3, 6],
        [4, 4, 9], [3, 6, 5], [6, 4, 5], [5, 5, 4],
        [7, 3, 4], [4, 6, 5], [3, 7, 6], [5, 4, 8],
        [10, 6, 4], [9, 5, 9], [10, 3, 12], [11, 8, 7], [2, 3, 3], [2, 4, 12], [8, 3, 7], [4, 8, 6],
        [7, 4, 3], [8, 2, 10], [2, 7, 7], [5, 3, 10], [5, 8, 12], [5, 7, 3], [3, 3, 12], [9, 4, 9],
        [5, 6, 8], [9, 5, 11], [3, 5, 3], [5, 5, 8], [3, 2, 7], [11, 7, 11], [8, 5, 5], [2, 3, 12],
        [10, 5, 9], [2, 5, 6], [8, 6, 11], [5, 5, 6], [12, 3, 8], [9, 7, 7], [3, 8, 11], [7, 3, 6],
        [2, 4, 7], [5, 3, 5], [2, 7, 4], [12, 5, 3], [6, 4, 7], [6, 8, 7], [7, 5, 4], [7, 6, 4],
        [7, 4, 9], [5, 7, 5], [12, 3, 3], [6, 8, 12], [3, 7, 11],
      ],
      render([rate, movies, days]) {
        const ans = rate * movies * days;
        return {
          promptHtml: `<p class="q-text">A video club rents a movie for $${rate}.00 per day. What would be the cost of renting ${movies} movies for ${days} days?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}.00</b> — ${movies} movies &times; $${rate}.00/day = $${movies * rate}.00/day. For ${days} days: $${movies * rate} &times; ${days} = <b>$${ans}.00</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [175, 177],
      variants: [
        ['Mr. Gupta', 'Tunapuna', 'Couva', 35, 9, 18],
        ['Mrs. Ali', 'Arima', 'Chaguanas', 40, 8, 25],
        ['Mr. Charles', 'San Fernando', 'Couva', 25, 10, 12],
        ['Ms. Persad', 'Curepe', 'Port of Spain', 30, 8, 15],
        ['Mr. Noel', 'Sangre Grande', 'Arima', 45, 9, 20],
        ['Mrs. Khan', 'Chaguanas', 'San Fernando', 35, 11, 10],
        ['Mr. Thomas', 'Point Fortin', 'San Fernando', 50, 10, 25],
        ['Ms. Baptiste', 'Princes Town', 'San Fernando', 28, 9, 14],
        ['Mr. Maharaj', 'St. Augustine', 'Chaguanas', 32, 8, 17],
        ['Mrs. Joseph', 'Diego Martin', 'Port of Spain', 25, 7, 15],
        ['Mr. Pierre', 'Siparia', 'Marabella', 40, 10, 22],
        ['Ms. Lewis', 'Barataria', 'Tunapuna', 20, 9, 8],
        ['Mr. Mohammed', 'Rio Claro', 'Princes Town', 45, 11, 15],
        ['Mrs. Gomes', 'Penal', 'San Fernando', 38, 8, 20],
        ['Mr. Ramkissoon', 'Couva', 'Port of Spain', 55, 9, 30],
        ['Ms. Clarke', 'Arima', 'Tunapuna', 22, 10, 10],
        ['Mr. Rampersad', 'Arima', 'Port of Spain', 56, 7, 3],
        ['Mrs. Hosein', 'Chaguanas', 'Port of Spain', 21, 8, 30],
        ['Ms. Peters', 'Tunapuna', 'San Juan', 56, 7, 12],
        ['Mr. Edwards', 'San Fernando', 'Point Fortin', 58, 11, 15],
        ['Mrs. Boodoo', 'Couva', 'Chaguanas', 39, 7, 42],
        ['Mr. Williams', 'Sangre Grande', 'Valencia', 24, 9, 11],
        ['Ms. Samuel', 'Princes Town', 'Rio Claro', 53, 11, 51],
        ['Mr. Seecharan', 'Siparia', 'Penal', 45, 11, 23],
        ['Mrs. Grant', 'Diego Martin', 'St. James', 47, 9, 5],
        ['Mr. Francis', 'Curepe', 'Arouca', 21, 11, 19],
        ['Ms. Deonarine', 'Mayaro', 'Rio Claro', 19, 9, 36],
        ['Mr. Alexander', 'Marabella', 'Gasparillo', 28, 7, 48],
        ['Mrs. Henry', 'Fyzabad', 'Siparia', 56, 9, 23],
        ['Mr. Sookdeo', 'La Brea', 'Point Fortin', 18, 7, 53],
        ['Ms. Roberts', 'Tacarigua', 'Tunapuna', 53, 9, 10],
        ['Mr. Phillip', 'Barataria', 'San Juan', 33, 11, 0],
        ['Mrs. Jagdeo', 'Valsayn', 'Chaguanas', 48, 7, 53],
        ['Mr. James', 'Scarborough', 'Roxborough', 43, 10, 25],
        ['Ms. Balgobin', 'Arouca', 'Arima', 19, 11, 54],
        ['Mr. Antoine', 'Penal', 'Debe', 33, 10, 16],
        ['Mrs. Narine', 'Debe', 'San Fernando', 57, 9, 36],
        ['Mr. Mitchell', 'San Juan', 'Port of Spain', 55, 8, 38],
        ['Ms. Simon', 'St. Augustine', 'Port of Spain', 37, 10, 10],
        ['Mr. Seepersad', 'Couva', 'San Fernando', 25, 9, 36],
        ['Mrs. Julien', 'Chaguanas', 'Tunapuna', 47, 9, 39],
        ['Mr. Sammy', 'Arima', 'Port of Spain', 32, 8, 54],
        ['Ms. Mendoza', 'Chaguanas', 'Port of Spain', 38, 7, 54],
        ['Mr. Singh', 'Tunapuna', 'San Juan', 25, 10, 36],
        ['Mrs. George', 'San Fernando', 'Point Fortin', 53, 11, 31],
        ['Mr. Paul', 'Couva', 'Chaguanas', 26, 10, 28],
        ['Ms. Ali', 'Sangre Grande', 'Valencia', 44, 10, 30],
        ['Mr. Charles', 'Princes Town', 'Rio Claro', 50, 8, 47],
        ['Mrs. Persad', 'Siparia', 'Penal', 23, 9, 13],
        ['Mr. Noel', 'Diego Martin', 'St. James', 24, 9, 33],
        ['Ms. Khan', 'Curepe', 'Arouca', 25, 10, 0],
        ['Mr. Thomas', 'Mayaro', 'Rio Claro', 20, 11, 8],
        ['Mrs. Baptiste', 'Marabella', 'Gasparillo', 54, 11, 13],
        ['Mr. Maharaj', 'Fyzabad', 'Siparia', 26, 10, 37],
        ['Ms. Joseph', 'La Brea', 'Point Fortin', 37, 8, 46],
        ['Mr. Pierre', 'Tacarigua', 'Tunapuna', 48, 11, 17],
        ['Mrs. Lewis', 'Barataria', 'San Juan', 55, 8, 7],
        ['Mr. Mohammed', 'Valsayn', 'Chaguanas', 36, 8, 8],
        ['Ms. Gomes', 'Scarborough', 'Roxborough', 18, 8, 16],
        ['Mr. Clarke', 'Arouca', 'Arima', 55, 10, 3],
        ['Mrs. Ramkissoon', 'Penal', 'Debe', 30, 8, 10],
      ],
      render([name, fromP, toP, dur, arrH, arrM]) {
        const arrTot = arrH * 60 + arrM;
        const depTot = arrTot - dur;
        const depH = Math.floor(depTot / 60);
        const depM = depTot % 60;
        const pad = (n) => String(n).padStart(2, '0');
        const arrStr = `${arrH}:${pad(arrM)} am`;
        const depStr = `${depH}:${pad(depM)} am`;
        const accepted = [
          `${depH}:${pad(depM)} am`, `${depH}:${pad(depM)} a.m.`,
          `${depH}:${pad(depM)}am`, `${depH}:${pad(depM)}`,
          `${pad(depH)}:${pad(depM)}`, `${pad(depH)}:${pad(depM)} am`,
          `${depH}.${pad(depM)} am`, `${depH}.${pad(depM)}`,
        ];
        const pron = name.startsWith('Mr.') ? 'He' : 'She';
        const pronLow = pron.toLowerCase();
        return {
          promptHtml: `<p class="q-text">${name} takes ${dur} minutes to travel from ${fromP} to ${toP}. ${pron} arrives at ${toP} at ${arrStr}. At what time did ${pronLow} leave ${fromP}?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${depStr}</b> — Subtract ${dur} minutes from ${arrStr}: ${arrStr} &minus; ${dur} min = <b>${depStr}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [164, 168],
      variants: [
        [14, 7, 250], [12, 5, 400], [15, 8, 350], [16, 9, 750],
        [11, 4, 600], [13, 6, 450], [18, 10, 300], [10, 3, 850],
        [17, 9, 200], [14, 6, 550], [15, 7, 800], [12, 4, 150],
        [19, 11, 650], [13, 5, 700], [16, 8, 500], [11, 6, 250],
        [20, 10, 950], [19, 10, 200], [19, 16, 700], [11, 4, 200], [11, 3, 450], [23, 10, 600], [9, 3, 900], [16, 4, 150],
        [22, 12, 150], [17, 10, 100], [22, 9, 850], [20, 7, 650], [20, 15, 450], [21, 10, 950], [12, 8, 650], [24, 4, 850],
        [20, 9, 350], [20, 5, 550], [20, 11, 100], [16, 9, 450], [24, 19, 600], [16, 5, 600], [24, 16, 650], [21, 3, 800],
        [12, 5, 650], [23, 5, 500], [16, 9, 300], [13, 8, 250], [15, 8, 250], [16, 9, 900], [13, 7, 250], [16, 12, 950],
        [24, 6, 300], [16, 8, 600], [24, 17, 300], [18, 14, 300], [24, 8, 800], [11, 3, 800], [19, 6, 250], [9, 5, 650],
        [19, 16, 500], [24, 4, 400], [18, 7, 300], [15, 11, 250], [20, 6, 350],
      ],
      render([totKg, wKg, wG]) {
        const pG = 1000 - wG;
        const pKg = totKg - wKg - 1;
        const dec = Number((pKg + pG / 1000).toFixed(3));
        const totalGrams = pKg * 1000 + pG;
        const accepted = [
          `${pKg} kg ${pG} g`, `${pKg}kg ${pG}g`,
          `${pKg} kilograms ${pG} grams`, `${pKg} kg ${pG}g`,
          `${dec} kg`, `${dec}kg`, `${dec}`,
          `${totalGrams} g`, `${totalGrams}g`,
        ];
        return {
          promptHtml: `<p class="q-text">A pumpkin and a watermelon together weigh ${totKg} kilograms. The watermelon alone weighs ${wKg} kilograms ${wG} grams. Calculate the weight of the pumpkin.</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${pKg} kg ${pG} g</b> (or ${dec} kg) — ${totKg} kg 000 g &minus; ${wKg} kg ${wG} g = ${totKg - 1} kg 1 000 g &minus; ${wKg} kg ${wG} g = <b>${pKg} kg ${pG} g</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'packets',
      syllabusObj: [164, 166],
      variants: [
        [2, 250], [3, 250], [4, 500], [5, 250],
        [3, 500], [2, 200], [3, 200], [4, 250],
        [6, 500], [5, 500], [2, 100], [4, 200],
        [6, 250], [1.5, 250], [2.5, 250], [3.5, 500],
        [3.5, 100], [7.5, 125], [8, 200], [7, 100], [6.5, 250], [5.5, 250], [8, 800], [3, 125],
        [5.5, 125], [6.5, 125], [7, 125], [10, 400], [12, 400], [6, 200], [5, 125], [6, 100],
        [6, 125], [4, 100], [1, 250], [9, 125], [3, 750], [10, 125], [1, 200], [5.5, 500],
        [4, 125], [8, 250], [8, 400], [1.5, 100], [8, 500], [12, 750], [4.5, 250], [9, 250],
        [2.5, 125], [2.5, 500], [12, 500], [5, 200], [7, 200], [1, 125], [3.5, 125], [4.5, 750],
        [5, 100], [4.5, 500], [9, 750], [4, 800], [7.5, 250],
      ],
      render([bagKg, pktG]) {
        const bagG = bagKg * 1000;
        const ans = bagG / pktG;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const svg = `<svg viewBox="0 0 210 120" width="200" height="114" aria-label="Sugar bags ${bagKg} kg and ${pktG} g">
          <path d="M26,24 C26,18 100,18 100,24 L104,96 C104,106 22,106 22,96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="63" cy="24" rx="37" ry="5" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="63" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Sugar</text>
          <text x="63" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${bagKg} kg</text>
          <path d="M132,58 C132,54 176,54 176,58 L178,98 C178,104 130,104 130,98 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="154" cy="58" rx="22" ry="3.5" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="154" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Sugar</text>
          <text x="154" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${pktG} g</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">How many packets of sugar EACH weighing ${pktG} grams can a shopkeeper get from a bag of sugar weighing ${bagKg} kilograms?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} packets</b> — ${bagKg} kg = ${fmt(bagG)} g. Number of packets = ${fmt(bagG)} &divide; ${pktG} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [95, 97],
      variants: [
        [2100, 30], [1800, 20], [2400, 25], [1600, 15],
        [3000, 20], [2500, 10], [2000, 35], [2800, 25],
        [1500, 20], [3200, 15], [2200, 30], [1900, 10],
        [2600, 25], [3500, 20], [1400, 15], [2700, 30],
        [3400, 50], [1200, 25], [4500, 25], [3800, 40], [2600, 30], [4500, 40], [2100, 40], [4800, 5],
        [2400, 35], [2300, 30], [3700, 50], [2500, 20], [3200, 45], [3500, 35], [1500, 5], [1600, 5],
        [2900, 30], [1500, 50], [2300, 20], [2100, 45], [4700, 25], [2100, 25], [2100, 35], [1600, 40],
        [3600, 25], [3900, 50], [3100, 15], [1700, 25], [2200, 10], [4200, 20], [3100, 40], [2600, 15],
        [1400, 50], [4100, 20], [4300, 15], [1300, 10], [2700, 40], [4600, 50], [2800, 20], [4800, 20],
        [3300, 5], [4000, 5], [1800, 5], [4600, 20], [2700, 20],
      ],
      render([orig, pct]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const disc = (orig * pct) / 100;
        const sale = orig - disc;
        const svg = `<svg viewBox="0 0 260 128" width="248" height="122" aria-label="Television set with ${pct}% discount">
          <line x1="86" y1="36" x2="66" y2="10" stroke="#111" stroke-width="1.4"/>
          <line x1="86" y1="36" x2="106" y2="10" stroke="#111" stroke-width="1.4"/>
          <rect x="26" y="36" width="120" height="82" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="40" y="44" width="92" height="58" rx="8" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="62" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <circle cx="86" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <circle cx="110" cy="110" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
          <line x1="146" y1="42" x2="158" y2="42" stroke="#111" stroke-width="1.2"/>
          <rect x="158" y="24" width="88" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="202" y="39" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">SALE ${pct}%</text>
          <text x="202" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">DISCOUNT</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The original price of the TV shown in the diagram above is $${fmt(orig)}. Find the sale price.</p>`,
          diagramHtml: svg,
          answer: sale,
          solutionHtml: `<b>Answer: $${fmt(sale)}</b> — Discount = ${pct}% of $${fmt(orig)} = $${fmt(disc)}. Sale price = $${fmt(orig)} &minus; $${fmt(disc)} = <b>$${fmt(sale)}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [142, 144],
      variants: [
        [25, 12, 4, 10], [20, 10, 4, 8], [24, 14, 5, 9], [18, 12, 3, 7],
        [28, 15, 5, 11], [22, 11, 4, 9], [30, 16, 6, 12], [19, 13, 4, 8],
        [26, 14, 5, 10], [21, 10, 3, 8], [27, 15, 6, 11], [16, 12, 4, 6],
        [23, 13, 5, 9], [29, 14, 4, 12], [20, 15, 5, 7], [24, 11, 3, 10],
        [30, 17, 8, 15], [27, 18, 8, 10], [36, 14, 7, 11], [25, 20, 7, 10],
        [33, 20, 7, 15], [19, 13, 5, 8], [30, 19, 8, 15], [33, 20, 6, 17],
        [31, 16, 6, 11], [30, 21, 4, 10], [33, 18, 4, 15], [36, 22, 5, 17],
        [31, 16, 6, 15], [26, 15, 5, 9], [28, 21, 3, 13], [34, 13, 5, 18],
        [26, 21, 6, 13], [34, 19, 8, 12], [26, 18, 9, 9], [36, 15, 6, 15],
        [34, 22, 8, 12], [33, 18, 4, 13], [19, 9, 4, 8], [26, 15, 8, 8],
        [35, 21, 8, 18], [34, 21, 6, 14], [34, 17, 6, 16], [33, 10, 3, 15],
        [31, 10, 5, 16], [30, 17, 6, 10], [20, 16, 3, 7], [30, 15, 3, 9],
        [29, 19, 3, 10], [36, 22, 10, 19], [34, 17, 5, 12], [25, 17, 9, 12],
        [30, 15, 3, 15], [29, 16, 8, 9], [25, 21, 10, 10], [33, 22, 9, 17],
        [29, 20, 3, 12], [21, 11, 4, 8], [27, 20, 10, 9], [28, 19, 10, 10],
        [28, 21, 10, 10],
      ],
      render([W, H, d, f]) {
        const perim = 2 * (W + H);
        const svg = `<svg viewBox="0 0 300 156" width="286" height="148" aria-label="Compound L-shape perimeter">
          <polygon points="62,28 242,28 242,60 134,60 134,126 62,126" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="62" y="28" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="234" y="28" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="234" y="52" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <rect x="62" y="118" width="8" height="8" fill="none" stroke="#111" stroke-width="1"/>
          <text x="152" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${W} cm</text>
          <text x="250" y="49" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d} cm</text>
          <text x="54" y="82" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${H} cm</text>
          <text x="98" y="144" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${f} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the perimeter of the shape above.</p>`,
          diagramHtml: svg,
          answer: perim,
          solutionHtml: `<b>Answer: ${perim} cm</b> — Missing sides are ${W} &minus; ${f} = ${W - f} cm and ${H} &minus; ${d} = ${H - d} cm. Perimeter = ${W} + ${d} + ${W - f} + ${H - d} + ${f} + ${H} = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 129],
      variants: [
        [53], [42], [64], [38], [72], [47], [58], [35],
        [68], [51], [76], [44], [62], [29], [81], [56],
        [84], [60], [86], [36], [31], [46], [65], [63],
        [69], [82], [71], [66], [83], [40], [54], [32],
        [79], [78], [50], [67], [43], [55], [37], [52],
        [88], [61], [28], [34], [39], [75], [80], [59],
        [45], [73], [33], [48], [70], [77], [87], [74],
        [30], [85], [57], [49], [41],
      ],
      render([ang]) {
        const x = 180 - ang;
        const rad = (ang * Math.PI) / 180;
        const cx = 128, cy = 104, len = 82;
        const rx = cx + len * Math.cos(rad);
        const ry = cy - len * Math.sin(rad);
        const svg = `<svg viewBox="0 0 256 124" width="244" height="118" aria-label="Supplementary angles x and ${ang} degrees">
          <line x1="24" y1="${cy}" x2="232" y2="${cy}" stroke="#111" stroke-width="1.6"/>
          <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
          <path d="M${cx - 28} ${cy} A28 28 0 0 1 ${cx + 28} ${cy}" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${cx - 14}" y="${cy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700"><i>x</i></text>
          <text x="${cx + 25}" y="${cy - 8}" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${ang}&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the diagram above, find the value of <i>x</i> in degrees.</p>`,
          diagramHtml: svg,
          answer: x,
          solutionHtml: `<b>Answer: ${x}&deg;</b> — Angles on a straight line sum to 180&deg;: <i>x</i> = 180&deg; &minus; ${ang}&deg; = <b>${x}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [153, 150],
      variants: [
        [15, 10], [12, 8], [16, 9], [14, 12],
        [18, 10], [20, 7], [13, 8], [16, 11],
        [22, 6], [14, 9], [19, 10], [12, 11],
        [17, 12], [24, 5], [15, 8], [18, 9],
        [22, 7], [30, 8], [27, 8], [18, 15], [26, 13], [16, 12], [30, 18], [27, 16],
        [10, 5], [28, 13], [16, 15], [22, 14], [20, 8], [13, 10], [20, 9], [24, 7],
        [19, 18], [20, 12], [30, 13], [30, 12], [14, 11], [18, 6], [24, 16], [25, 14],
        [14, 13], [30, 11], [26, 9], [10, 6], [19, 16], [16, 5], [25, 10], [20, 16],
        [26, 8], [15, 12], [19, 8], [24, 13], [25, 18], [12, 5], [28, 5], [28, 20],
        [16, 16], [24, 11], [28, 17], [29, 12], [22, 5],
      ],
      render([b, h], S) {
        const area = (b * h) / 2;
        const svg = `<svg viewBox="0 0 250 156" width="236" height="148" aria-label="Triangle base ${b} cm height ${h} cm">
          <defs>
            <marker id="q36-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q36-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="48,126 176,126 112,20" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="112" y1="20" x2="112" y2="126" stroke="#111" stroke-width="1.15" stroke-dasharray="5,4"/>
          <rect x="112" y="117" width="9" height="9" fill="none" stroke="#111" stroke-width="1"/>
          <line x1="112" y1="20" x2="188" y2="20" stroke="#999" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="184" y1="22" x2="184" y2="124" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <text x="192" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">${h} cm</text>
          <line x1="48" y1="138" x2="176" y2="138" stroke="#111" stroke-width="1.1" marker-start="url(#q36-s)" marker-end="url(#q36-e)"/>
          <rect x="88" y="129" width="48" height="17" fill="#fff"/>
          <text x="112" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The base of the triangle shown above measures ${b} cm and the height measures ${h} cm. Calculate the area of the triangle.</p>`,
          diagramHtml: svg,
          answer: area,
          solutionHtml: `<b>Answer: ${area} cm<sup>2</sup></b> — Area = ${S.frac(1, 2)} &times; base &times; height = ${S.frac(1, 2)} &times; ${b} &times; ${h} = <b>${area} cm<sup>2</sup></b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        ['Martin', [40, 25, 20, 15, 10]],
        ['Devon', [35, 30, 25, 15, 10]],
        ['Kerry', [50, 30, 20, 15, 10]],
        ['Ravi', [45, 35, 25, 20, 15]],
        ['Asha', [30, 25, 20, 15, 10]],
        ['Andre', [50, 40, 30, 20, 10]],
        ['Nadia', [40, 35, 25, 20, 15]],
        ['Liam', [45, 30, 25, 15, 5]],
        ['Tasha', [35, 25, 20, 15, 15]],
        ['Kyle', [55, 35, 25, 20, 15]],
        ['Maya', [40, 30, 20, 20, 10]],
        ['Omar', [50, 35, 30, 25, 10]],
        ['Sita', [30, 25, 25, 15, 10]],
        ['Jude', [45, 40, 30, 20, 15]],
        ['Priya', [50, 25, 25, 20, 15]],
        ['Renee', [35, 30, 20, 20, 15]],
        ['Lana', [60, 50, 40, 25, 5]], ['Mona', [45, 30, 20, 5, 5]],
        ['Paula', [55, 35, 35, 15, 10]], ['Sonia', [50, 25, 25, 5, 5]],
        ['Jada', [60, 25, 15, 15, 10]], ['Elena', [60, 45, 10, 5, 5]],
        ['Farah', [60, 45, 40, 15, 10]], ['Hema', [50, 50, 30, 25, 5]],
        ['Betty', [35, 35, 25, 25, 20]], ['Helen', [55, 50, 30, 20, 15]],
        ['Anika', [55, 45, 20, 20, 5]], ['Shania', [50, 45, 40, 30, 15]],
        ['Kavita', [60, 35, 15, 10, 5]], ['Nisha', [35, 25, 25, 20, 20]],
        ['Zara', [60, 35, 25, 15, 5]], ['Alana', [45, 25, 10, 5, 5]],
        ['Keisha', [45, 40, 40, 40, 35]], ['Leah', [55, 45, 25, 25, 20]],
        ['Amara', [60, 40, 35, 30, 15]], ['Meera', [55, 40, 30, 30, 25]],
        ['Tricia', [55, 50, 40, 30, 15]], ['Simone', [60, 60, 20, 10, 5]],
        ['Tom', [60, 45, 45, 35, 10]], ['Ravi', [50, 45, 35, 35, 10]],
        ['Devon', [40, 35, 35, 25, 20]], ['Andre', [50, 45, 25, 15, 10]],
        ['Liam', [45, 35, 25, 20, 10]], ['Jude', [45, 40, 40, 35, 30]],
        ['Kyle', [30, 30, 15, 15, 10]], ['Omar', [45, 40, 30, 10, 5]],
        ['Kevon', [60, 55, 30, 15, 15]], ['Rohan', [60, 55, 50, 30, 20]],
        ['Nikhil', [60, 15, 10, 10, 5]], ['Ivan', [50, 40, 30, 15, 10]],
        ['Dion', [50, 30, 25, 20, 20]], ['Mark', [50, 45, 45, 35, 25]],
        ['Paul', [40, 40, 30, 30, 5]], ['Neil', [55, 45, 35, 10, 10]],
        ['Martin', [40, 35, 35, 25, 10]], ['Surju', [60, 50, 30, 15, 10]],
        ['Tariq', [60, 30, 20, 20, 5]], ['Kieran', [55, 50, 25, 20, 5]],
        ['Darius', [45, 45, 35, 10, 5]], ['Sanjay', [60, 35, 20, 20, 5]],
        ['Vishal', [40, 30, 30, 30, 25]],
      ],
      render([name, scores]) {
        const sum = scores.reduce((a, b) => a + b, 0);
        const mean = sum / scores.length;
        const poss = ['Kerry','Asha','Nadia','Tasha','Maya','Sita','Priya','Renee','Carla','Gina','Lana','Mona','Paula','Sonia','Jada','Elena','Farah','Hema','Betty','Helen','Anika','Shania','Kavita','Nisha','Zara','Alana','Keisha','Leah','Amara','Meera','Tricia','Simone'].includes(name) ? 'her' : 'his';
        return {
          promptHtml: `<p class="q-text"><i>Use the information below to answer questions 37 and 38.</i></p>
            <p class="q-text">${name} is playing darts. ${poss === 'his' ? 'His' : 'Her'} scores from ${poss} first five throws are given in the box below.</p>
            <div class="num-box" style="padding:8px 18px;letter-spacing:0.04em;">${scores.join(', &nbsp; ')}</div>
            <p class="q-text">Find ${poss} mean score.</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Sum = ${scores.join(' + ')} = ${sum}. Mean = ${sum} &divide; 5 = <b>${mean}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [189],
      variants: [
        ['Martin', [40, 25, 20, 15, 10], 25],
        ['Devon', [35, 30, 25, 15, 10], 25],
        ['Kerry', [50, 30, 20, 15, 10], 30],
        ['Ravi', [45, 35, 25, 20, 15], 30],
        ['Asha', [30, 25, 20, 15, 10], 24],
        ['Andre', [50, 40, 30, 20, 10], 32],
        ['Nadia', [40, 35, 25, 20, 15], 30],
        ['Liam', [45, 30, 25, 15, 5], 26],
        ['Tasha', [35, 25, 20, 15, 15], 25],
        ['Kyle', [55, 35, 25, 20, 15], 35],
        ['Maya', [40, 30, 20, 20, 10], 28],
        ['Omar', [50, 35, 30, 25, 10], 34],
        ['Sita', [30, 25, 25, 15, 10], 23],
        ['Jude', [45, 40, 30, 20, 15], 32],
        ['Priya', [50, 25, 25, 20, 15], 31],
        ['Renee', [35, 30, 20, 20, 15], 27],
        ['Lana', [60, 50, 40, 25, 5], 32], ['Mona', [45, 30, 20, 5, 5], 26],
        ['Paula', [55, 35, 35, 15, 10], 33], ['Sonia', [50, 25, 25, 5, 5], 24],
        ['Jada', [60, 25, 15, 15, 10], 29], ['Elena', [60, 45, 10, 5, 5], 24],
        ['Farah', [60, 45, 40, 15, 10], 30], ['Hema', [50, 50, 30, 25, 5], 35],
        ['Betty', [35, 35, 25, 25, 20], 26], ['Helen', [55, 50, 30, 20, 15], 30],
        ['Anika', [55, 45, 20, 20, 5], 26], ['Shania', [50, 45, 40, 30, 15], 38],
        ['Kavita', [60, 35, 15, 10, 5], 27], ['Nisha', [35, 25, 25, 20, 20], 29],
        ['Zara', [60, 35, 25, 15, 5], 27], ['Alana', [45, 25, 10, 5, 5], 17],
        ['Keisha', [45, 40, 40, 40, 35], 39], ['Leah', [55, 45, 25, 25, 20], 37],
        ['Amara', [60, 40, 35, 30, 15], 38], ['Meera', [55, 40, 30, 30, 25], 38],
        ['Tricia', [55, 50, 40, 30, 15], 39], ['Simone', [60, 60, 20, 10, 5], 32],
        ['Tom', [60, 45, 45, 35, 10], 41], ['Ravi', [50, 45, 35, 35, 10], 31],
        ['Devon', [40, 35, 35, 25, 20], 32], ['Andre', [50, 45, 25, 15, 10], 34],
        ['Liam', [45, 35, 25, 20, 10], 31], ['Jude', [45, 40, 40, 35, 30], 39],
        ['Kyle', [30, 30, 15, 15, 10], 23], ['Omar', [45, 40, 30, 10, 5], 24],
        ['Kevon', [60, 55, 30, 15, 15], 32], ['Rohan', [60, 55, 50, 30, 20], 40],
        ['Nikhil', [60, 15, 10, 10, 5], 23], ['Ivan', [50, 40, 30, 15, 10], 33],
        ['Dion', [50, 30, 25, 20, 20], 28], ['Mark', [50, 45, 45, 35, 25], 37],
        ['Paul', [40, 40, 30, 30, 5], 34], ['Neil', [55, 45, 35, 10, 10], 33],
        ['Martin', [40, 35, 35, 25, 10], 30], ['Surju', [60, 50, 30, 15, 10], 34],
        ['Tariq', [60, 30, 20, 20, 5], 32], ['Kieran', [55, 50, 25, 20, 5], 32],
        ['Darius', [45, 45, 35, 10, 5], 32], ['Sanjay', [60, 35, 20, 20, 5], 25],
        ['Vishal', [40, 30, 30, 30, 25], 30],
      ],
      render([name, scores, newMean]) {
        const sum5 = scores.reduce((a, b) => a + b, 0);
        const sum6 = newMean * 6;
        const sixth = sum6 - sum5;
        const poss = ['Kerry','Asha','Nadia','Tasha','Maya','Sita','Priya','Renee','Carla','Gina','Lana','Mona','Paula','Sonia','Jada','Elena','Farah','Hema','Betty','Helen','Anika','Shania','Kavita','Nisha','Zara','Alana','Keisha','Leah','Amara','Meera','Tricia','Simone'].includes(name) ? 'her' : 'his';
        return {
          promptHtml: `<p class="q-text" style="font-size:14px;color:#444;">(${name}'s first five dart scores: <b>${scores.join(', ')}</b>)</p>
            <p class="q-text">After 6 throws, ${name}'s mean score is now ${newMean}. What is ${poss} sixth score?</p>`,
          diagramHtml: '',
          answer: sixth,
          solutionHtml: `<b>Answer: ${sixth}</b> — Total for 6 throws = 6 &times; ${newMean} = ${sum6}. Sum of first 5 throws = ${sum5}. Sixth score = ${sum6} &minus; ${sum5} = <b>${sixth}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q39–Q50, 3 marks each) ==========================
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'number', unit: 'mangoes',
      syllabusObj: [58, 69],
      variants: [
        ['Helen', 27, 1, 3, 1, 9], ['Carla', 36, 1, 4, 1, 6], ['Asha', 40, 1, 5, 1, 8], ['Maya', 24, 1, 3, 1, 4],
        ['Sita', 30, 1, 3, 1, 5], ['Nadia', 45, 1, 5, 1, 9], ['Tasha', 32, 1, 4, 1, 8], ['Priya', 48, 1, 6, 1, 8],
        ['Renee', 36, 1, 3, 1, 9], ['Gina', 42, 1, 6, 1, 7], ['Lana', 28, 1, 4, 1, 7], ['Mona', 54, 1, 6, 1, 9],
        ['Paula', 35, 1, 5, 1, 7], ['Sonia', 40, 1, 4, 1, 5], ['Jada', 48, 1, 4, 1, 6], ['Elena', 60, 1, 5, 1, 6],
        ['Asha', 48, 1, 3, 1, 4], ['Kerry', 84, 1, 4, 1, 12], ['Maya', 60, 1, 3, 1, 4], ['Sita', 60, 2, 5, 1, 12],
        ['Nadia', 84, 1, 4, 2, 7], ['Tasha', 63, 2, 3, 2, 9], ['Priya', 60, 2, 3, 1, 12], ['Renee', 84, 2, 3, 1, 7],
        ['Carla', 24, 1, 3, 1, 12], ['Gina', 20, 1, 5, 1, 10], ['Lana', 48, 1, 6, 1, 12], ['Mona', 36, 1, 3, 1, 6],
        ['Paula', 72, 1, 4, 1, 6], ['Sonia', 60, 1, 4, 1, 6], ['Jada', 84, 2, 3, 1, 12], ['Elena', 54, 1, 3, 1, 6],
        ['Farah', 45, 2, 5, 1, 9], ['Hema', 54, 1, 3, 2, 9], ['Betty', 56, 1, 4, 1, 7], ['Helen', 36, 2, 3, 1, 6],
        ['Anika', 60, 1, 4, 1, 5], ['Shania', 24, 1, 6, 1, 8], ['Kavita', 80, 1, 8, 1, 10], ['Nisha', 35, 2, 5, 2, 7],
        ['Zara', 81, 2, 3, 1, 9], ['Alana', 70, 2, 5, 1, 10], ['Keisha', 36, 1, 6, 1, 12], ['Leah', 36, 1, 3, 1, 12],
        ['Amara', 72, 1, 6, 1, 8], ['Meera', 84, 1, 3, 2, 7], ['Tricia', 84, 1, 6, 1, 7], ['Simone', 60, 2, 3, 1, 4],
        ['Asha', 45, 1, 3, 1, 9], ['Kerry', 80, 1, 4, 2, 5], ['Maya', 78, 2, 3, 1, 6], ['Sita', 80, 2, 5, 1, 10],
        ['Nadia', 78, 1, 3, 1, 6], ['Tasha', 60, 1, 5, 1, 12], ['Priya', 72, 2, 3, 1, 6], ['Renee', 27, 1, 3, 2, 9],
        ['Carla', 36, 1, 3, 1, 4], ['Gina', 48, 2, 3, 1, 6], ['Lana', 40, 1, 4, 1, 10], ['Mona', 72, 1, 3, 1, 6],
        ['Paula', 36, 2, 3, 1, 12],
      ],
      render([name, total, n1, d1, n2, d2], S) {
        const g1 = (total * n1) / d1;
        const g2 = (total * n2) / d2;
        const kept = total - g1 - g2;
        return {
          promptHtml: `<p class="q-text">${name} had ${total} mangoes. She gave her friend ${S.frac(n1, d1)} of them and her sister ${S.frac(n2, d2)} of them. How many mangoes did ${name} keep for herself?</p>`,
          diagramHtml: '',
          answer: kept,
          solutionHtml: `<b>Answer: ${kept} mangoes</b> — Friend: ${S.frac(n1, d1)} of ${total} = ${g1}. Sister: ${S.frac(n2, d2)} of ${total} = ${g2}. Kept: ${total} &minus; (${g1} + ${g2}) = <b>${kept} mangoes</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [59, 69],
      variants: [
        ['Surju', 3, 5, 18, 1, 2], ['Ravi', 2, 5, 16, 1, 4], ['Devon', 3, 4, 27, 1, 3], ['Andre', 2, 3, 24, 1, 4],
        ['Liam', 3, 8, 18, 1, 2], ['Kyle', 4, 5, 32, 1, 4], ['Omar', 2, 7, 16, 1, 2], ['Jude', 3, 5, 24, 1, 4],
        ['Kevon', 5, 6, 30, 1, 3], ['Rohan', 3, 4, 36, 1, 6], ['Nikhil', 2, 5, 20, 1, 2], ['Ivan', 4, 7, 24, 1, 3],
        ['Dion', 3, 5, 36, 1, 3], ['Mark', 5, 8, 40, 1, 4], ['Paul', 2, 3, 30, 1, 5], ['Neil', 3, 7, 24, 1, 4],
        ['Tom', 8, 9, 40, 2, 3], ['Ravi', 2, 5, 28, 1, 5], ['Devon', 3, 8, 27, 1, 4], ['Andre', 3, 4, 27, 1, 2],
        ['Liam', 5, 9, 60, 1, 6], ['Jude', 3, 7, 30, 1, 5], ['Kyle', 5, 6, 60, 1, 8], ['Omar', 5, 7, 60, 1, 6],
        ['Kevon', 4, 9, 32, 1, 6], ['Rohan', 5, 8, 25, 3, 4], ['Nikhil', 5, 9, 55, 1, 3], ['Ivan', 3, 7, 15, 2, 5],
        ['Dion', 3, 4, 33, 1, 4], ['Mark', 4, 5, 48, 2, 5], ['Paul', 5, 9, 50, 1, 3], ['Neil', 5, 6, 60, 1, 2],
        ['Martin', 5, 6, 35, 1, 2], ['Surju', 5, 8, 20, 3, 4], ['Tariq', 5, 8, 30, 3, 4], ['Kieran', 3, 8, 30, 1, 4],
        ['Darius', 5, 6, 40, 1, 8], ['Sanjay', 3, 4, 15, 1, 4], ['Vishal', 4, 7, 48, 1, 6], ['Marcus', 5, 8, 35, 3, 4],
        ['Jason', 2, 9, 12, 1, 6], ['Brandon', 5, 9, 40, 1, 8], ['Shayne', 2, 9, 12, 2, 3], ['Ajay', 8, 9, 48, 1, 6],
        ['Caleb', 2, 7, 12, 1, 6], ['Nathan', 4, 7, 24, 1, 6], ['Justin', 7, 8, 35, 1, 8], ['Mikkel', 4, 5, 36, 2, 5],
        ['Tom', 3, 7, 18, 1, 2], ['Ravi', 4, 5, 32, 2, 5], ['Devon', 3, 5, 30, 2, 5], ['Andre', 2, 5, 16, 1, 8],
        ['Liam', 3, 8, 12, 1, 2], ['Jude', 5, 9, 20, 1, 3], ['Kyle', 3, 7, 30, 2, 5], ['Omar', 2, 5, 12, 1, 2],
        ['Kevon', 5, 6, 25, 2, 5], ['Rohan', 3, 8, 39, 1, 4], ['Nikhil', 7, 8, 28, 3, 4], ['Ivan', 4, 5, 28, 1, 5],
        ['Dion', 4, 9, 40, 2, 3],
      ],
      render([name, n1, d1, val, n2, d2], S) {
        const whole = (val / n1) * d1;
        const ans = (whole * n2) / d2;
        return {
          promptHtml: `<p class="q-text">${S.frac(n1, d1)} of ${name}'s pocket money is $${val}.00. How much is ${S.frac(n2, d2)} of his pocket money?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}.00</b> — ${S.frac(1, d1)} = $${val} &divide; ${n1} = $${val / n1}, so the whole = $${val / n1} &times; ${d1} = $${whole}. Then ${S.frac(n2, d2)} of $${whole} = <b>$${ans}.00</b>.`,
        };
      },
    },
    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', unit: 'books',
      syllabusObj: [18, 19],
      variants: [
        [3872, 1654, 918], [4250, 1385, 847], [2964, 1428, 765], [5120, 1746, 1189],
        [3415, 1290, 678], [4680, 1532, 954], [3295, 1845, 1026], [5430, 1196, 872],
        [2784, 1639, 945], [4108, 1475, 819], [3650, 1528, 793], [4892, 1340, 1125],
        [3146, 1782, 864], [5275, 1418, 936], [3920, 1265, 748], [4510, 1694, 1058],
        [6445, 1891, 949], [2522, 1678, 1441], [3884, 1911, 722], [2344, 2224, 1600],
        [6978, 2258, 1160], [4481, 1083, 763], [6113, 1430, 1130], [5380, 1978, 1170],
        [2231, 2162, 1757], [6657, 2229, 1287], [5174, 1425, 1006], [3667, 1859, 929],
        [4728, 1946, 760], [2566, 1699, 1538], [5549, 2220, 1853], [4899, 1842, 759],
        [5254, 2147, 1079], [6824, 1551, 1187], [4134, 2103, 1827], [6811, 1602, 654],
        [2458, 2085, 1235], [4674, 1004, 816], [3867, 2329, 1826], [2409, 2022, 1359],
        [2695, 2314, 1267], [3409, 1692, 652], [2928, 1717, 761], [2578, 1533, 935],
        [4273, 1673, 927], [5009, 2150, 1856], [4593, 2220, 683], [4537, 1873, 1603],
        [6654, 1739, 1217], [3004, 1135, 1019], [5448, 2071, 1002], [2371, 984, 671],
        [3674, 2056, 737], [4448, 1187, 765], [5121, 2194, 1329], [4269, 1748, 1081],
        [4774, 1799, 1649], [2247, 2048, 1898], [4123, 1834, 1034], [5744, 1328, 882],
        [5749, 1018, 758],
      ],
      render([start, ret, bor]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = start + ret - bor;
        return {
          promptHtml: `<p class="q-text">At the beginning of the week there were ${fmt(start)} books in the school library. During the week, ${fmt(ret)} books were returned and ${fmt(bor)} were borrowed. How many books were there in the library at the end of the week?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)} books</b> — ${fmt(start)} + ${fmt(ret)} = ${fmt(start + ret)}; ${fmt(start + ret)} &minus; ${fmt(bor)} = <b>${fmt(ans)} books</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [91, 95],
      variants: [
        [50, 1, 5], [40, 1, 4], [45, 1, 5], [35, 3, 10],
        [55, 1, 4], [30, 2, 5], [60, 1, 5], [25, 3, 10],
        [40, 3, 10], [50, 1, 4], [35, 1, 5], [45, 3, 10],
        [55, 1, 5], [20, 2, 5], [65, 1, 5], [30, 1, 4],
        [50, 3, 25], [60, 3, 20], [65, 1, 4], [50, 7, 20], [45, 9, 25], [40, 9, 25], [20, 1, 4], [30, 7, 25],
        [55, 6, 25], [65, 1, 10], [25, 7, 20], [30, 9, 25], [60, 1, 4], [30, 8, 25], [25, 2, 5], [65, 3, 25],
        [45, 7, 20], [40, 7, 20], [60, 1, 20], [50, 8, 25], [40, 4, 25], [40, 8, 25], [40, 1, 5], [35, 8, 25],
        [45, 4, 25], [45, 1, 10], [20, 9, 25], [55, 3, 20], [20, 3, 5], [45, 9, 20], [50, 1, 10], [30, 1, 5],
        [60, 7, 25], [65, 3, 20], [50, 4, 25], [20, 8, 25], [20, 9, 20], [35, 9, 20], [30, 9, 20], [50, 6, 25],
        [35, 1, 10], [65, 1, 20], [65, 6, 25], [55, 3, 25], [50, 7, 25],
      ],
      render([carPct, n, d], S) {
        const taxiPct = (n * 100) / d;
        const busPct = 100 - carPct - taxiPct;
        return {
          promptHtml: `<p class="q-text">In a class, ${carPct}% of the students travel to school by private car, ${S.frac(n, d)} travel by taxi and the remainder travel by bus. What percent of the students travel by bus?</p>`,
          diagramHtml: '',
          answer: busPct,
          solutionHtml: `<b>Answer: ${busPct}%</b> — ${S.frac(n, d)} = ${taxiPct}%. Car + Taxi = ${carPct}% + ${taxiPct}% = ${carPct + taxiPct}%. Bus = 100% &minus; ${carPct + taxiPct}% = <b>${busPct}%</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'm',
      syllabusObj: [81, 88],
      variants: [
        [1.6, 1.8, 7], [1.4, 1.9, 8], [1.5, 1.7, 9], [1.3, 1.8, 6],
        [1.7, 1.9, 7], [1.2, 1.6, 8], [1.8, 1.9, 9], [1.4, 1.5, 6],
        [1.6, 1.7, 8], [1.5, 1.9, 7], [1.3, 1.6, 9], [1.4, 1.8, 7],
        [1.6, 2.1, 7], [1.5, 1.8, 7], [1.9, 1.7, 8], [1.2, 1.9, 6],
        [1.9, 2, 9], [1.4, 1.3, 6], [1.1, 1.7, 7], [1.7, 1.4, 12], [2, 2.1, 7], [1.6, 1.3, 6], [1.4, 2, 6], [2.1, 1.7, 7],
        [1.9, 1.2, 12], [2, 2.2, 8], [1.9, 1.4, 7], [1.1, 1.2, 6], [1.8, 2, 8], [2, 1.4, 7], [2, 2.4, 9], [1.1, 2.1, 6],
        [1.5, 1.8, 12], [1.5, 1.6, 7], [1.2, 1.4, 9], [1.9, 2.2, 7], [1.5, 1.7, 12], [1.5, 1.6, 12], [1.2, 2.2, 6], [1.6, 2.3, 11],
        [1.9, 1.7, 9], [1.7, 1.6, 8], [2.2, 1.4, 7], [1.3, 2.4, 8], [1.2, 2.4, 9], [1.4, 2.3, 6], [2.2, 2.4, 7], [1.9, 1.3, 11],
        [2.2, 1.9, 7], [1.6, 2, 9], [2, 1.8, 7], [1.5, 1.4, 6], [1.1, 1.7, 8], [1.9, 2, 6], [1.7, 2.4, 8], [2.1, 1.5, 12],
        [1.3, 1.5, 9], [2.1, 1.5, 8], [1.8, 1.3, 12], [1.7, 2, 8], [2, 1.7, 12],
      ],
      render([skirt, blouse, girls]) {
        const each = Number((skirt + blouse).toFixed(1));
        const exact = Number((each * girls).toFixed(1));
        const ans = Math.round(exact);
        return {
          promptHtml: `<p class="q-text">A dressmaker used ${skirt.toFixed(1)} m of cloth to make a skirt and ${blouse.toFixed(1)} m of cloth to make a blouse. She made a skirt and a blouse for EACH of the ${girls} girls on a netball team. How much cloth, to the NEAREST metre, did she use?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Per girl: ${skirt.toFixed(1)} + ${blouse.toFixed(1)} = ${each.toFixed(1)} m. For ${girls} girls: ${each.toFixed(1)} &times; ${girls} = ${exact.toFixed(1)} m &asymp; <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'km²',
      syllabusObj: [143, 155],
      variants: [
        ['Tom', 3, 1], ['Ravi', 2, 2], ['Devon', 3, 2], ['Andre', 4, 2],
        ['Liam', 2, 3], ['Kyle', 3, 3], ['Omar', 4, 3], ['Jude', 2, 4],
        ['Kevon', 3, 4], ['Rohan', 5, 2], ['Nikhil', 2, 5], ['Ivan', 3, 5],
        ['Dion', 4, 1], ['Mark', 5, 1], ['Paul', 6, 2], ['Neil', 5, 3],
        ['Tom', 2, 6], ['Ravi', 7, 7], ['Devon', 3, 6], ['Andre', 9, 4], ['Liam', 7, 6], ['Jude', 6, 4], ['Kyle', 6, 5], ['Omar', 9, 6],
        ['Kevon', 4, 5], ['Rohan', 7, 8], ['Nikhil', 9, 8], ['Ivan', 7, 3], ['Dion', 8, 2], ['Mark', 8, 5], ['Paul', 5, 4], ['Neil', 2, 8],
        ['Martin', 4, 6], ['Surju', 4, 8], ['Tariq', 9, 7], ['Kieran', 6, 7], ['Darius', 4, 7], ['Sanjay', 8, 3], ['Vishal', 4, 4], ['Marcus', 8, 1],
        ['Jason', 7, 2], ['Brandon', 2, 7], ['Shayne', 5, 5], ['Ajay', 8, 4], ['Caleb', 7, 4], ['Nathan', 6, 3], ['Justin', 5, 6], ['Mikkel', 6, 8],
        ['Tom', 5, 8], ['Ravi', 3, 7], ['Devon', 9, 5], ['Andre', 8, 6], ['Liam', 5, 7], ['Jude', 7, 1], ['Kyle', 9, 2], ['Omar', 6, 6],
        ['Kevon', 8, 8], ['Rohan', 7, 5], ['Nikhil', 3, 8], ['Ivan', 8, 7], ['Dion', 6, 1],
      ],
      render([name, laps, side]) {
        const perim = 4 * side;
        const dist = laps * perim;
        const area = side * side;
        return {
          promptHtml: `<p class="q-text">${name} ran ${laps} times around a square field. He covered a distance of ${dist} km. What is the area of the field?</p>`,
          diagramHtml: '',
          answer: area,
          solutionHtml: `<b>Answer: ${area} km<sup>2</sup></b> — Perimeter = ${dist} &divide; ${laps} = ${perim} km. Side = ${perim} &divide; 4 = ${side} km. Area = ${side} &times; ${side} = <b>${area} km<sup>2</sup></b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [88, 169],
      variants: [
        [15, 2.2, 7], [12, 1.5, 8], [16, 2.5, 6], [14, 1.5, 9],
        [18, 2.5, 5], [20, 1.6, 6], [15, 1.8, 8], [12, 2.4, 9],
        [25, 1.2, 5], [16, 1.5, 7], [18, 1.5, 6], [14, 2.5, 8],
        [20, 1.4, 7], [15, 2.4, 6], [22, 1.5, 5], [12, 3.5, 9],
        [18, 2.4, 12], [13, 2.4, 14], [18, 3.2, 4], [26, 2.4, 14], [11, 3.5, 12], [15, 1.5, 7], [12, 2.6, 7], [20, 1.5, 8],
        [20, 1.4, 11], [20, 2.2, 6], [12, 2.8, 13], [26, 2.4, 6], [13, 1.6, 10], [21, 1.6, 7], [22, 2.8, 7], [17, 1.4, 7],
        [26, 2.5, 5], [15, 3.2, 12], [24, 2.8, 8], [14, 1.5, 4], [18, 1.2, 13], [16, 3.2, 9], [16, 2.4, 14], [18, 2.8, 14],
        [22, 1.8, 13], [11, 1.4, 11], [19, 3.2, 4], [27, 1.8, 12], [17, 2.4, 12], [15, 1.6, 10], [19, 1.5, 14], [28, 2.8, 14],
        [15, 1.2, 9], [26, 1.4, 12], [14, 1.5, 14], [12, 1.5, 14], [11, 2.6, 9], [28, 2.4, 13], [25, 3.2, 14], [26, 2.2, 6],
        [26, 1.6, 13], [12, 1.6, 8], [18, 3.2, 13], [15, 2.6, 4], [16, 3.5, 11],
      ],
      render([pieces, pieceKg, price]) {
        const totalKg = Number((pieces * pieceKg).toFixed(1));
        const totalMoney = pieces * price;
        return {
          promptHtml: `<p class="q-text">A block of cheese that weighs ${totalKg} kg is cut into smaller pieces. EACH piece weighs ${pieceKg.toFixed(1)} kg. How much money will a shopkeeper receive if he sells EACH piece at $${price}.00?</p>`,
          diagramHtml: '',
          answer: totalMoney,
          solutionHtml: `<b>Answer: $${totalMoney}.00</b> — Number of pieces = ${totalKg} &divide; ${pieceKg.toFixed(1)} = ${pieces}. Total money = ${pieces} &times; $${price}.00 = <b>$${totalMoney}.00</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'number', unit: 'cm',
      syllabusObj: [150, 153],
      variants: [
        [8, 1], [6, 1], [10, 1], [12, 1],
        [14, 1], [16, 1], [4, 1], [18, 1],
        [20, 1], [6, 2], [8, 2], [10, 2],
        [12, 2], [6, 3], [8, 3], [10, 3],
        [22, 1], [24, 1], [4, 2], [14, 2], [16, 2], [18, 2], [20, 2], [22, 2],
        [24, 2], [4, 3], [12, 3], [14, 3], [16, 3], [18, 3], [20, 3], [22, 3],
        [24, 3], [6, 1, 'grid4'], [8, 1, 'grid4'], [10, 1, 'grid4'], [12, 1, 'grid4'], [14, 1, 'grid4'], [16, 1, 'grid4'], [8, 2, 'grid4'],
        [10, 2, 'grid4'], [12, 2, 'grid4'], [8, 3, 'grid4'], [10, 3, 'grid4'], [12, 3, 'grid4'], [6, 1, 'half'], [8, 1, 'half'], [10, 1, 'half'],
        [12, 1, 'half'], [14, 1, 'half'], [16, 1, 'half'], [6, 1, 'strips3'], [9, 1, 'strips3'], [12, 1, 'strips3'], [15, 1, 'strips3'], [9, 2, 'strips3'],
        [12, 2, 'strips3'], [5, 2, 'strips5'], [10, 1, 'strips5'], [10, 3, 'strips5'], [15, 2, 'strips5'],
      ],
      render([side, quarters, mode], S) {
        const totalArea = side * side;
        const denom = mode === 'half' ? 2 : mode === 'strips3' ? 3 : mode === 'strips5' ? 5 : 4;
        const shadedArea = (totalArea * quarters) / denom;
        const patId = `q46-stripe-${side}-${quarters}${mode ? '-' + mode : ''}`;
        let shadedSvg = '', dividers = '';
        if (!mode) {
          const tris = [
            '24,14 134,14 79,69',
            '134,14 134,124 79,69',
            '24,124 134,124 79,69',
          ];
          shadedSvg = tris.slice(0, quarters).map((pts) => `<polygon points="${pts}" fill="url(#${patId})"/>`).join('');
          dividers = `<line x1="24" y1="14" x2="134" y2="124" stroke="#111" stroke-width="1.3"/>
            <line x1="134" y1="14" x2="24" y2="124" stroke="#111" stroke-width="1.3"/>`;
        } else if (mode === 'grid4') {
          const cells = [[24, 14], [79, 14], [24, 69]];
          shadedSvg = cells.slice(0, quarters).map(([x, y]) => `<rect x="${x}" y="${y}" width="55" height="55" fill="url(#${patId})"/>`).join('');
          dividers = `<line x1="79" y1="14" x2="79" y2="124" stroke="#111" stroke-width="1.3"/>
            <line x1="24" y1="69" x2="134" y2="69" stroke="#111" stroke-width="1.3"/>`;
        } else if (mode === 'half') {
          shadedSvg = `<polygon points="24,14 134,14 134,124" fill="url(#${patId})"/>`;
          dividers = `<line x1="24" y1="14" x2="134" y2="124" stroke="#111" stroke-width="1.3"/>`;
        } else {
          const w = 110 / denom;
          shadedSvg = `<rect x="24" y="14" width="${(w * quarters).toFixed(1)}" height="110" fill="url(#${patId})"/>`;
          for (let i = 1; i < denom; i++) {
            const lx = (24 + i * w).toFixed(1);
            dividers += `<line x1="${lx}" y1="14" x2="${lx}" y2="124" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 158 138" width="146" height="128" aria-label="Square with ${quarters}/${denom} shaded">
          <defs>
            <pattern id="${patId}" width="8" height="8" patternUnits="userSpaceOnUse">
              <line x1="4" y1="0" x2="4" y2="8" stroke="#444" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="24" y="14" width="110" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${shadedSvg}
          ${dividers}
          <rect x="24" y="14" width="110" height="110" fill="none" stroke="#111" stroke-width="1.5"/>
        </svg>`;
        const multTxt = quarters === 1
          ? `${shadedArea} &times; ${denom} = ${totalArea}`
          : denom % quarters === 0
            ? `${shadedArea} &times; ${denom / quarters} = ${totalArea}`
            : `(${shadedArea} &divide; ${quarters}) &times; ${denom} = ${totalArea}`;
        return {
          promptHtml: `<p class="q-text">The area of the shaded part of the square above is ${shadedArea} cm<sup>2</sup>. Find the length of ONE side of the square.</p>`,
          diagramHtml: svg,
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — Shaded part = ${S.frac(quarters, denom)} of the square. Area of square = ${multTxt} cm<sup>2</sup>. Side = &radic;${totalArea} = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [45], [30], [35], [40], [50], [55], [60], [65],
        [70], [75], [80], [25], [48], [52], [36], [72],
        [74], [69], [39], [57], [46], [88], [78], [73],
        [49], [84], [31], [61], [67], [53], [86], [58],
        [68], [27], [110], [51], [62], [66], [77], [85],
        [76], [105], [87], [64], [34], [38], [54], [28],
        [32], [95], [29], [83], [33], [120], [44], [43],
        [37], [59], [79], [47], [100],
      ],
      render([ang]) {
        const y = 360 - 90 - ang;
        const cx = 82, cy = 78, r = 60;
        const toRad = (deg) => (deg * Math.PI) / 180;
        // Put Ray B at 155° (down-left), Ray C at 65° (down-right, 90° CCW from B), Ray A at 155° + ang (up-left)
        const degB = 155;
        const degC = 65;
        const degA = degB + ang;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        const [ax, ay] = pt(degA, r);
        const [bx, by] = pt(degB, r);
        const [cx2, cy2] = pt(degC, r);
        // Right-angle square between degB (155°) and degC (65°)
        const s = 11;
        const [b1x, b1y] = pt(degB, s);
        const [c1x, c1y] = pt(degC, s);
        const m1x = b1x + (c1x - cx), m1y = b1y + (c1y - cy);
        // Reflex arc for y from degA clockwise through 270°, 360°/0°, to degC (angle = y > 180°)
        const ar = 17;
        const [asx, asy] = pt(degA, ar);
        const [aex, aey] = pt(degC, ar);
        const largeArc = y > 180 ? 1 : 0;
        // Label positions
        const [lx, ly] = pt(degB + ang / 2, 27);
        const [yx, yy] = pt(degC - (360 - 90 - ang) / 2, 28);
        const svg = `<svg viewBox="0 0 164 156" width="154" height="146" aria-label="Circle angles ${ang} degrees, 90 degrees, and y">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${cx}" y1="${cy}" x2="${cx2.toFixed(1)}" y2="${cy2.toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <polyline points="${b1x.toFixed(1)},${b1y.toFixed(1)} ${m1x.toFixed(1)},${m1y.toFixed(1)} ${c1x.toFixed(1)},${c1y.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.15"/>
          <path d="M${asx.toFixed(1)} ${asy.toFixed(1)} A${ar} ${ar} 0 ${largeArc} 1 ${aex.toFixed(1)} ${aey.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ang}&deg;</text>
          <text x="${yx.toFixed(1)}" y="${(yy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>y</i></text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the circle shown above, calculate the value, in degrees, of the angle marked <i>y</i>.</p>`,
          diagramHtml: svg,
          answer: y,
          solutionHtml: `<b>Answer: ${y}&deg;</b> — Angles around the centre of a circle add up to 360&deg;. <i>y</i> = 360&deg; &minus; (90&deg; + ${ang}&deg;) = 360&deg; &minus; ${90 + ang}&deg; = <b>${y}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [124, 125],
      variants: [
        ['star4', 4, 'a square with 4 identical isosceles triangles, one on each of its sides'],
        ['star3', 3, 'an equilateral triangle with 3 identical isosceles triangles, one on each of its sides'],
        ['star5', 5, 'a regular pentagon with 5 identical isosceles triangles, one on each of its sides'],
        ['star6', 6, 'a regular hexagon with 6 identical isosceles triangles, one on each of its sides'],
        ['rectTriShort', 2, 'a rectangle (not a square) with 2 identical isosceles triangles on its two shorter opposite sides'],
        ['rectTriLong', 2, 'a rectangle (not a square) with 2 identical isosceles triangles on its two longer opposite sides'],
        ['sqTri2Opp', 2, 'a square with 2 identical isosceles triangles on two opposite sides'],
        ['sqTri1', 1, 'a square with 1 isosceles triangle on its top side'],
        ['triTri1', 1, 'an equilateral triangle with 1 isosceles triangle on its bottom side'],
        ['regPent', 5, 'a regular pentagon'],
        ['regHex', 6, 'a regular hexagon'],
        ['regHept', 7, 'a regular heptagon (7 equal sides)'],
        ['regOct', 8, 'a regular octagon'],
        ['rhombus', 2, 'a rhombus (whose angles are not right angles)'],
        ['isoTrap', 1, 'an isosceles trapezium'],
        ['kite', 1, 'a kite (with two pairs of adjacent equal sides)'],
        ['regTri', 3, 'an equilateral triangle'], ['square', 4, 'a square'],
        ['regNon', 9, 'a regular nonagon (9 equal sides)'], ['regDec', 10, 'a regular decagon (10 equal sides)'],
        ['regDodec', 12, 'a regular dodecagon (12 equal sides)'], ['star7', 7, 'a regular heptagon with 7 identical isosceles triangles, one on each of its sides'],
        ['star8', 8, 'a regular octagon with 8 identical isosceles triangles, one on each of its sides'], ['star10', 10, 'a regular decagon with 10 identical isosceles triangles, one on each of its sides'],
        ['star12', 12, 'a regular dodecagon with 12 identical isosceles triangles, one on each of its sides'], ['rect', 2, 'a rectangle whose length is greater than its width'],
        ['isoTri', 1, 'an isosceles triangle with two equal sides and one shorter base'], ['scalTri', 0, 'a scalene triangle with three sides of different lengths'],
        ['rightIsoTri', 1, 'a right-angled isosceles triangle'], ['rightScalTri', 0, 'a right-angled scalene triangle with three unequal sides'],
        ['parallelogram', 0, 'a parallelogram with unequal adjacent sides and no right angles'], ['rightTrap', 0, 'a right-angled trapezium with unequal parallel sides'],
        ['arrowhead', 1, 'a symmetrical arrowhead (dart) with two pairs of equal adjacent sides'], ['sqTri2Adj', 1, 'a square with 2 identical isosceles triangles on two adjacent sides'],
        ['sqTri3', 1, 'a square with 3 identical isosceles triangles on three of its sides'], ['rectTri1Long', 1, 'a rectangle with 1 isosceles triangle on one of its longer sides'],
        ['rectTri1Short', 1, 'a rectangle with 1 isosceles triangle on one of its shorter sides'], ['rectTri4', 2, 'a rectangle (not a square) with identical isosceles triangles on each pair of opposite sides'],
        ['sqSemi4', 4, 'a square with 4 identical semicircles, one on each of its sides'], ['sqSemi2Opp', 2, 'a square with 2 identical semicircles on two opposite sides'],
        ['sqSemi2Adj', 1, 'a square with 2 identical semicircles on two adjacent sides'], ['sqSemi1', 1, 'a square with 1 semicircle on its top side'],
        ['rectSemi2Short', 2, 'a rectangle with 2 identical semicircles on its two shorter opposite sides'], ['rectSemi2Long', 2, 'a rectangle with 2 identical semicircles on its two longer opposite sides'],
        ['triSemi3', 3, 'an equilateral triangle with 3 identical semicircles, one on each of its sides'], ['pentTri1', 1, 'a regular pentagon with 1 isosceles triangle on one of its sides'],
        ['hexTri2Opp', 2, 'a regular hexagon with 2 identical isosceles triangles on two opposite sides'], ['hexTri3Alt', 3, 'a regular hexagon with 3 identical isosceles triangles on alternating sides'],
        ['hexSemi6', 6, 'a regular hexagon with 6 identical semicircles, one on each of its sides'], ['hexSemi2Opp', 2, 'a regular hexagon with 2 identical semicircles on two opposite sides'],
        ['greekCross', 4, 'a symmetrical cross made of 5 equal squares'], ['latinCross', 1, 'a cross with a longer bottom arm and three equal top, left, and right arms'],
        ['elongCross', 2, 'a cross with two longer opposite vertical arms and two shorter opposite horizontal arms'], ['hShape', 2, 'a symmetrical H-shape made of two equal vertical bars joined at their midpoints'],
        ['tShape', 1, 'a symmetrical T-shape made of a horizontal bar centred on top of a vertical bar'], ['uShape', 1, 'a symmetrical U-shape with two equal vertical arms'],
        ['lShapeEq', 1, 'an L-shape made of two equal perpendicular arms of the same width'], ['lShapeUneq', 0, 'an L-shape with one longer arm and one shorter arm'],
        ['zShape', 0, 'a symmetrical Z-shape with two equal parallel arms'], ['hourglass', 2, 'two identical equilateral triangles joined at a single vertex'],
        ['circleWithTri', 3, 'a circle with an inscribed equilateral triangle'],
      ],
      render([kind, ans, desc]) {
        const cx = 100, cy = 82;
        let shapes = '';
        const regPoly = (n, r, startDeg = -90) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = ((startDeg + (i * 360) / n) * Math.PI) / 180;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
          }
          return pts;
        };
        const pStr = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        const semiArc = (a, b) => {
          const R = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2;
          return `<path d="M${a[0].toFixed(1)},${a[1].toFixed(1)} A${R.toFixed(1)},${R.toFixed(1)} 0 0,1 ${b[0].toFixed(1)},${b[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>`;
        };
        const starN = (n, rIn, rOut = 72) => {
          const verts = regPoly(n, rIn, -90);
          let out = `<polygon points="${pStr(verts)}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          for (let i = 0; i < n; i++) {
            const a = verts[i], b = verts[(i + 1) % n];
            const midAng = (((-90 + ((i + 0.5) * 360) / n)) * Math.PI) / 180;
            const tip = [cx + rOut * Math.cos(midAng), cy + rOut * Math.sin(midAng)];
            out += `<polygon points="${pStr([a, b, tip])}" fill="none" stroke="#111" stroke-width="1.3"/>`;
          }
          return out;
        };
        if (kind === 'star4') {
          shapes = `<rect x="74" y="56" width="52" height="52" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,56 126,56 100,12" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="126,56 126,108 170,82" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,108 126,108 100,152" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="74,56 74,108 30,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'star3' || kind === 'star5' || kind === 'star6') {
          const n = kind === 'star3' ? 3 : kind === 'star5' ? 5 : 6;
          shapes = starN(n, n === 3 ? 34 : n === 5 ? 36 : 38);
        } else if (kind === 'star7' || kind === 'star8' || kind === 'star10' || kind === 'star12') {
          const n = Number(kind.slice(4));
          shapes = starN(n, n >= 10 ? 44 : 40);
        } else if (kind === 'rectTriShort') {
          shapes = `<rect x="54" y="54" width="92" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="54,54 54,110 18,82" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="146,54 146,110 182,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'rectTriLong') {
          shapes = `<rect x="52" y="58" width="96" height="48" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="52,58 148,58 100,16" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="52,106 148,106 100,148" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqTri2Opp') {
          shapes = `<rect x="72" y="54" width="56" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,54 128,54 100,12" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,110 128,110 100,152" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqTri1') {
          shapes = `<rect x="66" y="72" width="68" height="68" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="66,72 134,72 100,18" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'triTri1') {
          shapes = `<polygon points="100,20 56,94 144,94" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="56,94 144,94 100,146" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'regPent' || kind === 'regHex' || kind === 'regHept' || kind === 'regOct') {
          const n = kind === 'regPent' ? 5 : kind === 'regHex' ? 6 : kind === 'regHept' ? 7 : 8;
          shapes = `<polygon points="${pStr(regPoly(n, 62, -90))}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'regTri' || kind === 'regNon' || kind === 'regDec' || kind === 'regDodec') {
          const n = kind === 'regTri' ? 3 : kind === 'regNon' ? 9 : kind === 'regDec' ? 10 : 12;
          shapes = `<polygon points="${pStr(regPoly(n, 62, -90))}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'square') {
          shapes = `<rect x="46" y="28" width="108" height="108" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'rect') {
          shapes = `<rect x="30" y="48" width="140" height="68" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'isoTri') {
          shapes = `<polygon points="100,16 58,144 142,144" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'scalTri') {
          shapes = `<polygon points="32,136 174,136 74,26" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'rightIsoTri') {
          shapes = `<polygon points="48,134 152,134 48,30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="48" y="122" width="12" height="12" fill="none" stroke="#111" stroke-width="1.1"/>`;
        } else if (kind === 'rightScalTri') {
          shapes = `<polygon points="34,134 170,134 34,42" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="34" y="122" width="12" height="12" fill="none" stroke="#111" stroke-width="1.1"/>`;
        } else if (kind === 'parallelogram') {
          shapes = `<polygon points="58,42 174,42 142,122 26,122" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'rightTrap') {
          shapes = `<polygon points="44,36 126,36 168,128 44,128" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="44" y="36" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
            <rect x="44" y="117" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>`;
        } else if (kind === 'arrowhead') {
          shapes = `<polygon points="100,18 164,142 100,104 36,142" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'sqTri2Adj') {
          shapes = `<rect x="56" y="64" width="60" height="60" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="56,64 116,64 86,20" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="116,64 116,124 160,94" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqTri3') {
          shapes = `<rect x="72" y="62" width="56" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,62 128,62 100,18" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="128,62 128,118 172,90" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="72,62 72,118 28,90" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'rectTri1Long') {
          shapes = `<rect x="44" y="76" width="112" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="44,76 156,76 100,24" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'rectTri1Short') {
          shapes = `<rect x="34" y="54" width="100" height="56" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="134,54 134,110 176,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'rectTri4') {
          shapes = `<rect x="58" y="58" width="84" height="48" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="58,58 142,58 100,20" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="58,106 142,106 100,144" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="142,58 142,106 176,82" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="58,58 58,106 24,82" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'sqSemi4') {
          shapes = `<rect x="70" y="52" width="60" height="60" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([70, 52], [130, 52])}${semiArc([130, 52], [130, 112])}${semiArc([130, 112], [70, 112])}${semiArc([70, 112], [70, 52])}`;
        } else if (kind === 'sqSemi2Opp') {
          shapes = `<rect x="68" y="50" width="64" height="64" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([68, 50], [132, 50])}${semiArc([132, 114], [68, 114])}`;
        } else if (kind === 'sqSemi2Adj') {
          shapes = `<rect x="58" y="64" width="60" height="60" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([58, 64], [118, 64])}${semiArc([118, 64], [118, 124])}`;
        } else if (kind === 'sqSemi1') {
          shapes = `<rect x="64" y="68" width="72" height="72" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([64, 68], [136, 68])}`;
        } else if (kind === 'rectSemi2Short') {
          shapes = `<rect x="54" y="52" width="92" height="60" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([146, 52], [146, 112])}${semiArc([54, 112], [54, 52])}`;
        } else if (kind === 'rectSemi2Long') {
          shapes = `<rect x="56" y="62" width="88" height="40" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc([56, 62], [144, 62])}${semiArc([144, 102], [56, 102])}`;
        } else if (kind === 'triSemi3') {
          const v = regPoly(3, 44, -90);
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc(v[0], v[1])}${semiArc(v[1], v[2])}${semiArc(v[2], v[0])}`;
        } else if (kind === 'pentTri1') {
          const v = regPoly(5, 42, -54);
          const a = v[4], b = v[0];
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="${pStr([a, b, [100, 12]])}" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'hexTri2Opp') {
          const v = regPoly(6, 40, -60);
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="${pStr([v[5], v[0], [100, 12]])}" fill="none" stroke="#111" stroke-width="1.3"/>
            <polygon points="${pStr([v[2], v[3], [100, 152]])}" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (kind === 'hexTri3Alt') {
          const v = regPoly(6, 40, -90);
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          for (const i of [0, 2, 4]) {
            const a = v[i], b = v[(i + 1) % 6];
            const midAng = (((-90 + ((i + 0.5) * 360) / 6)) * Math.PI) / 180;
            const tip = [cx + 72 * Math.cos(midAng), cy + 72 * Math.sin(midAng)];
            shapes += `<polygon points="${pStr([a, b, tip])}" fill="none" stroke="#111" stroke-width="1.3"/>`;
          }
        } else if (kind === 'hexSemi6') {
          const v = regPoly(6, 44, -90);
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>` +
            v.map((pt, i) => semiArc(pt, v[(i + 1) % 6])).join('');
        } else if (kind === 'hexSemi2Opp') {
          const v = regPoly(6, 44, -60);
          shapes = `<polygon points="${pStr(v)}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${semiArc(v[5], v[0])}${semiArc(v[2], v[3])}`;
        } else if (kind === 'greekCross') {
          shapes = `<polygon points="80,22 120,22 120,62 160,62 160,102 120,102 120,142 80,142 80,102 40,102 40,62 80,62" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'latinCross') {
          shapes = `<polygon points="86,16 114,16 114,48 146,48 146,76 114,76 114,148 86,148 86,76 54,76 54,48 86,48" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'elongCross') {
          shapes = `<polygon points="86,14 114,14 114,68 148,68 148,96 114,96 114,150 86,150 86,96 52,96 52,68 86,68" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'hShape') {
          shapes = `<polygon points="48,24 72,24 72,70 128,70 128,24 152,24 152,140 128,140 128,94 72,94 72,140 48,140" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'tShape') {
          shapes = `<polygon points="36,28 164,28 164,56 114,56 114,142 86,142 86,56 36,56" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'uShape') {
          shapes = `<polygon points="48,24 74,24 74,116 126,116 126,24 152,24 152,140 48,140" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'lShapeEq') {
          shapes = `<polygon points="50,32 78,32 78,104 150,104 150,132 50,132" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'lShapeUneq') {
          shapes = `<polygon points="46,20 74,20 74,112 134,112 134,140 46,140" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'zShape') {
          shapes = `<polygon points="42,26 158,26 158,50 82,114 158,114 158,138 42,138 42,114 118,50 42,50" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'hourglass') {
          shapes = `<polygon points="56,22 144,22 100,82" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="56,142 144,142 100,82" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'circleWithTri') {
          const v = regPoly(3, 60, -90);
          shapes = `<circle cx="${cx}" cy="${cy}" r="60" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="${pStr(v)}" fill="none" stroke="#111" stroke-width="1.35"/>`;
        } else if (kind === 'rhombus') {
          shapes = `<polygon points="100,20 166,82 100,144 34,82" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else if (kind === 'isoTrap') {
          shapes = `<polygon points="64,36 136,36 168,128 32,128" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        } else {
          shapes = `<polygon points="100,16 148,66 100,148 52,66" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        }
        const svg = `<svg viewBox="0 0 200 164" width="188" height="154" aria-label="Symmetry shape">${shapes}</svg>`;
        const sol = ans === 0
          ? `<b>Answer: 0</b> — This figure has <b>no</b> lines of symmetry (0).`
          : `<b>Answer: ${ans}</b> — This symmetrical figure has exactly <b>${ans}</b> line${ans === 1 ? '' : 's'} of symmetry.`;
        return {
          promptHtml: `<p class="q-text">The shape shown in the figure above consists of ${desc}. How many lines of symmetry can be drawn on this shape?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: sol,
        };
      },
    },
    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [95, 180],
      variants: [
        ['Mr John', 3600, 10, 20, 10, 10, 20],
        ['Ms Ali', 4000, 10, 20, 5, 10, 20],
        ['Mr Persad', 3200, 15, 15, 10, 10, 15],
        ['Mrs Clarke', 4800, 10, 25, 5, 10, 15],
        ['Mr Khan', 4400, 10, 15, 10, 10, 15],
        ['Ms Baptiste', 2800, 5, 20, 10, 10, 20],
        ['Mr Thomas', 5200, 10, 20, 10, 5, 20],
        ['Mrs Joseph', 3600, 10, 15, 5, 15, 20],
        ['Mr Pierre', 4000, 15, 20, 5, 10, 15],
        ['Ms Noel', 4800, 5, 25, 10, 10, 15],
        ['Mr Lewis', 3200, 10, 20, 10, 15, 15],
        ['Mrs Maharaj', 5600, 10, 15, 10, 5, 20],
        ['Mr Gomes', 4400, 15, 20, 10, 5, 20],
        ['Ms Charles', 3600, 5, 20, 5, 10, 25],
        ['Mr Singh', 4000, 10, 25, 5, 5, 20],
        ['Mrs Ramkissoon', 4800, 10, 15, 10, 10, 20],
        ['Mr Rampersad', 5200, 10, 20, 10, 10, 20], ['Ms Peters', 3200, 15, 15, 5, 15, 20],
        ['Mr Edwards', 3600, 15, 20, 5, 15, 15], ['Mrs Hosein', 6800, 10, 20, 10, 5, 20],
        ['Mr Williams', 5600, 5, 15, 10, 15, 20], ['Ms Boodoo', 7600, 10, 20, 5, 10, 25],
        ['Mr George', 4800, 10, 25, 5, 15, 15], ['Mrs Samuel', 5200, 10, 15, 15, 5, 20],
        ['Mr Seecharan', 6800, 5, 20, 5, 15, 20], ['Ms Grant', 5600, 5, 20, 10, 5, 20],
        ['Mr Francis', 2400, 15, 15, 5, 10, 20], ['Mrs Deonarine', 7200, 5, 20, 5, 10, 25],
        ['Mr Alexander', 2400, 5, 20, 10, 15, 15], ['Ms Henry', 7600, 5, 15, 5, 15, 25],
        ['Mr Sookdeo', 4000, 10, 20, 5, 10, 25], ['Mrs Roberts', 4000, 15, 15, 15, 5, 15],
        ['Mr Phillip', 7200, 5, 15, 10, 5, 15], ['Ms Jagdeo', 2800, 10, 25, 5, 15, 15],
        ['Mr James', 3600, 5, 15, 5, 15, 20], ['Mrs Balgobin', 7600, 10, 25, 15, 5, 15],
        ['Mr Paul', 2400, 15, 15, 15, 5, 20], ['Ms Antoine', 7200, 5, 15, 10, 15, 15],
        ['Mr Narine', 4800, 10, 15, 15, 5, 15], ['Mrs Mitchell', 6800, 10, 20, 10, 5, 25],
        ['Mr Simon', 5200, 10, 15, 10, 5, 15], ['Ms Seepersad', 5600, 15, 15, 5, 10, 25],
        ['Mr Julien', 4400, 5, 20, 10, 15, 15], ['Mrs Sammy', 2800, 5, 25, 10, 5, 15],
        ['Mr Mendoza', 2800, 15, 15, 10, 10, 20], ['Ms Alleyne', 6400, 5, 15, 15, 5, 15],
        ['Mr Bernard', 8000, 10, 25, 5, 15, 15], ['Mrs Chin', 8000, 10, 20, 10, 5, 25],
        ['Mr Duncan', 3200, 5, 25, 10, 5, 15], ['Ms Ferguson', 8000, 10, 15, 5, 10, 25],
        ['Mr Guerra', 8000, 10, 20, 5, 10, 15], ['Mrs Herrera', 4800, 5, 20, 15, 5, 20],
        ['Mr Isaac', 4400, 15, 20, 10, 10, 15], ['Ms Jordan', 6000, 5, 25, 5, 10, 15],
        ['Mr Kalloo', 5200, 5, 15, 5, 15, 15], ['Mrs Lal', 5200, 15, 20, 5, 10, 15],
        ['Mr Maraj', 2400, 10, 20, 15, 5, 20], ['Ms Nelson', 6800, 5, 15, 10, 5, 15],
        ['Mr Ojah', 4800, 10, 20, 10, 10, 20], ['Mrs Pacheco', 4000, 15, 20, 10, 10, 15],
        ['Mr Quamina', 3200, 15, 20, 10, 5, 20],
      ],
      render([name, salary, tax, food, travel, util, rent]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const other = 100 - (25 + tax + food + travel + util + rent);
        const cx = 105, cy = 92, r = 74;
        const toRad = (deg) => (deg * Math.PI) / 180;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        // Sectors clockwise starting from 90° (bottom, 6 o'clock):
        // Savings: 90° -> 180° (90° right angle = 25%)
        // Tax, Other, Food, Travel, Utilities, Rent follow clockwise!
        const slices = [
          { lbl: 'Savings', pct: 25, showPct: false },
          { lbl: 'Tax', pct: tax, showPct: true },
          { lbl: 'Other', pct: other, showPct: false },
          { lbl: 'Food', pct: food, showPct: true },
          { lbl: 'Travel', pct: travel, showPct: true },
          { lbl: 'Utilities', pct: util, showPct: true },
          { lbl: 'Rent', pct: rent, showPct: true },
        ];
        let cur = 90;
        let lines = '', labels = '';
        slices.forEach((sl) => {
          const sweep = (sl.pct / 100) * 360;
          const [x1, y1] = pt(cur, r);
          lines += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.15"/>`;
          const mid = cur + sweep / 2;
          const lRad = sl.pct <= 10 ? 50 : 44;
          const [lx, ly] = pt(mid, lRad);
          if (sl.showPct) {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.lbl}</text>
              <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.pct}%</text>`;
          } else {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${sl.lbl}</text>`;
          }
          cur += sweep;
        });
        const svg = `<svg viewBox="0 0 210 184" width="210" height="184" aria-label="${name}'s Monthly Budget pie chart">
          <text x="105" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${name}'s Monthly Budget</text>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${lines}
          <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.15"/>
          ${labels}
        </svg>`;
        const known = 25 + tax + food + travel + util + rent;
        return {
          promptHtml: `<p class="q-text"><i>Questions 49 and 50 are based on the pie chart shown below. The chart shows the items on which ${name} spends a monthly salary of $${fmt(salary)}.00.</i></p>
            <p class="q-text">What percent of ${name}'s salary is spent on &lsquo;other&rsquo; items?</p>`,
          diagramHtml: svg,
          answer: other,
          solutionHtml: `<b>Answer: ${other}%</b> — Savings has a right angle (90&deg; = 25%). Sum of given items = 25% + ${tax}% + ${food}% + ${travel}% + ${util}% + ${rent}% = ${known}%. Other = 100% &minus; ${known}% = <b>${other}%</b>.`,
        };
      },
    },
    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95, 182],
      variants: [
        ['Mr John', 3600, 10, 20, 10, 10, 20],
        ['Ms Ali', 4000, 10, 20, 5, 10, 20],
        ['Mr Persad', 3200, 15, 15, 10, 10, 15],
        ['Mrs Clarke', 4800, 10, 25, 5, 10, 15],
        ['Mr Khan', 4400, 10, 15, 10, 10, 15],
        ['Ms Baptiste', 2800, 5, 20, 10, 10, 20],
        ['Mr Thomas', 5200, 10, 20, 10, 5, 20],
        ['Mrs Joseph', 3600, 10, 15, 5, 15, 20],
        ['Mr Pierre', 4000, 15, 20, 5, 10, 15],
        ['Ms Noel', 4800, 5, 25, 10, 10, 15],
        ['Mr Lewis', 3200, 10, 20, 10, 15, 15],
        ['Mrs Maharaj', 5600, 10, 15, 10, 5, 20],
        ['Mr Gomes', 4400, 15, 20, 10, 5, 20],
        ['Ms Charles', 3600, 5, 20, 5, 10, 25],
        ['Mr Singh', 4000, 10, 25, 5, 5, 20],
        ['Mrs Ramkissoon', 4800, 10, 15, 10, 10, 20],
        ['Mr Rampersad', 5200, 10, 20, 10, 10, 20], ['Ms Peters', 3200, 15, 15, 5, 15, 20],
        ['Mr Edwards', 3600, 15, 20, 5, 15, 15], ['Mrs Hosein', 6800, 10, 20, 10, 5, 20],
        ['Mr Williams', 5600, 5, 15, 10, 15, 20], ['Ms Boodoo', 7600, 10, 20, 5, 10, 25],
        ['Mr George', 4800, 10, 25, 5, 15, 15], ['Mrs Samuel', 5200, 10, 15, 15, 5, 20],
        ['Mr Seecharan', 6800, 5, 20, 5, 15, 20], ['Ms Grant', 5600, 5, 20, 10, 5, 20],
        ['Mr Francis', 2400, 15, 15, 5, 10, 20], ['Mrs Deonarine', 7200, 5, 20, 5, 10, 25],
        ['Mr Alexander', 2400, 5, 20, 10, 15, 15], ['Ms Henry', 7600, 5, 15, 5, 15, 25],
        ['Mr Sookdeo', 4000, 10, 20, 5, 10, 25], ['Mrs Roberts', 4000, 15, 15, 15, 5, 15],
        ['Mr Phillip', 7200, 5, 15, 10, 5, 15], ['Ms Jagdeo', 2800, 10, 25, 5, 15, 15],
        ['Mr James', 3600, 5, 15, 5, 15, 20], ['Mrs Balgobin', 7600, 10, 25, 15, 5, 15],
        ['Mr Paul', 2400, 15, 15, 15, 5, 20], ['Ms Antoine', 7200, 5, 15, 10, 15, 15],
        ['Mr Narine', 4800, 10, 15, 15, 5, 15], ['Mrs Mitchell', 6800, 10, 20, 10, 5, 25],
        ['Mr Simon', 5200, 10, 15, 10, 5, 15], ['Ms Seepersad', 5600, 15, 15, 5, 10, 25],
        ['Mr Julien', 4400, 5, 20, 10, 15, 15], ['Mrs Sammy', 2800, 5, 25, 10, 5, 15],
        ['Mr Mendoza', 2800, 15, 15, 10, 10, 20], ['Ms Alleyne', 6400, 5, 15, 15, 5, 15],
        ['Mr Bernard', 8000, 10, 25, 5, 15, 15], ['Mrs Chin', 8000, 10, 20, 10, 5, 25],
        ['Mr Duncan', 3200, 5, 25, 10, 5, 15], ['Ms Ferguson', 8000, 10, 15, 5, 10, 25],
        ['Mr Guerra', 8000, 10, 20, 5, 10, 15], ['Mrs Herrera', 4800, 5, 20, 15, 5, 20],
        ['Mr Isaac', 4400, 15, 20, 10, 10, 15], ['Ms Jordan', 6000, 5, 25, 5, 10, 15],
        ['Mr Kalloo', 5200, 5, 15, 5, 15, 15], ['Mrs Lal', 5200, 15, 20, 5, 10, 15],
        ['Mr Maraj', 2400, 10, 20, 15, 5, 20], ['Ms Nelson', 6800, 5, 15, 10, 5, 15],
        ['Mr Ojah', 4800, 10, 20, 10, 10, 20], ['Mrs Pacheco', 4000, 15, 20, 10, 10, 15],
        ['Mr Quamina', 3200, 15, 20, 10, 5, 20],
      ],
      render([name, salary, tax, food, travel, util, rent]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const other = 100 - (25 + tax + food + travel + util + rent);
        const monthlySave = salary / 4;
        const annualSave = monthlySave * 12;
        const cx = 105, cy = 92, r = 74;
        const toRad = (deg) => (deg * Math.PI) / 180;
        const pt = (deg, rad) => [cx + rad * Math.cos(toRad(deg)), cy + rad * Math.sin(toRad(deg))];
        const slices = [
          { lbl: 'Savings', pct: 25, showPct: false },
          { lbl: 'Tax', pct: tax, showPct: true },
          { lbl: 'Other', pct: other, showPct: false },
          { lbl: 'Food', pct: food, showPct: true },
          { lbl: 'Travel', pct: travel, showPct: true },
          { lbl: 'Utilities', pct: util, showPct: true },
          { lbl: 'Rent', pct: rent, showPct: true },
        ];
        let cur = 90;
        let lines = '', labels = '';
        slices.forEach((sl) => {
          const sweep = (sl.pct / 100) * 360;
          const [x1, y1] = pt(cur, r);
          lines += `<line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.15"/>`;
          const mid = cur + sweep / 2;
          const lRad = sl.pct <= 10 ? 50 : 44;
          const [lx, ly] = pt(mid, lRad);
          if (sl.showPct) {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.lbl}</text>
              <text x="${lx.toFixed(1)}" y="${(ly + 10).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">${sl.pct}%</text>`;
          } else {
            labels += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${sl.lbl}</text>`;
          }
          cur += sweep;
        });
        const svg = `<svg viewBox="0 0 210 184" width="210" height="184" aria-label="${name}'s Monthly Budget pie chart">
          <text x="105" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${name}'s Monthly Budget</text>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${lines}
          <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.15"/>
          ${labels}
        </svg>`;
        return {
          promptHtml: `<p class="q-text" style="font-size:14px;color:#444;">(Using ${name}'s Monthly Budget pie chart — monthly salary: <b>$${fmt(salary)}.00</b>)</p>
            <p class="q-text">How much money does ${name} save in ONE year?</p>`,
          diagramHtml: svg,
          answer: annualSave,
          solutionHtml: `<b>Answer: $${fmt(annualSave)}.00</b> — Savings = 90&deg; = 25% (${1}/4) of monthly salary = 25% &times; $${fmt(salary)} = $${fmt(monthlySave)} per month. In ONE year (12 months): $${fmt(monthlySave)} &times; 12 = <b>$${fmt(annualSave)}.00</b>.`,
        };
      },
    },
  ],
};
