/**
 * ============================================================================
 * T&T SEA 2010 Mathematics (FORM SEA/2010 — MARCH 2010) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2010,
  code: 'FORM SEA/2010 (MARCH 2010)',
  title: 'T&T SEA 2010 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['One million, two thousand and three', 1002003],
        ['One million, five thousand and nine', 1005009],
        ['One million, twelve thousand and four', 1012004],
        ['Two million, three thousand and seven', 2003007],
        ['One million, forty thousand and six', 1040006],
        ['Three million, eight thousand and two', 3008002],
        ['One million, sixty thousand and fifteen', 1060015],
        ['Four million, one thousand and eight', 4001008],
        ['One million, nine thousand and twenty', 1009020],
        ['Five million, seven thousand and one', 5007001],
        ['One million, thirty thousand and five', 1030005],
        ['Two million, four hundred and nine', 2000409],
        ['One million, eighty thousand and four', 1080004],
        ['Six million, two thousand and eleven', 6002011],
        ['One million, seven hundred and six', 1000706],
        ['One million, fifty thousand and eight', 1050008],
        ['One million,  three thousand and five', 1003005],
        ['One million,  four thousand and twelve', 1004012],
        ['One million,  seven thousand and eight', 1007008],
        ['One million,  eight thousand and nineteen', 1008019],
        ['One million,  eleven thousand and six', 1011006],
        ['One million,  fifteen thousand and three', 1015003],
        ['One million,  eighteen thousand and seven', 1018007],
        ['One million,  twenty thousand and nine', 1020009],
        ['One million,  twenty-five thousand and four', 1025004],
        ['One million,  thirty-four thousand and two', 1034002],
        ['One million,  forty-five thousand and eight', 1045008],
        ['One million,  fifty-two thousand and one', 1052001],
        ['One million,  seventy thousand and thirteen', 1070013],
        ['One million,  ninety thousand and five', 1090005],
        ['One million,  two hundred and seven', 1000207],
        ['One million,  five hundred and four', 1000504],
        ['One million,  eight hundred and nine', 1000809],
        ['Two million,  one thousand and six', 2001006],
        ['Two million,  four thousand and fifteen', 2004015],
        ['Two million,  seven thousand and three', 2007003],
        ['Two million,  ten thousand and eight', 2010008],
        ['Two million,  sixteen thousand and four', 2016004],
        ['Two million,  thirty thousand and nine', 2030009],
        ['Two million,  fifty thousand and twelve', 2050012],
        ['Two million,  eighty thousand and seven', 2080007],
        ['Two million,  three hundred and five', 2000305],
        ['Two million,  nine hundred and two', 2000902],
        ['Three million,  two thousand and nine', 3002009],
        ['Three million,  five thousand and fourteen', 3005014],
        ['Three million,  nine thousand and one', 3009001],
        ['Three million,  fourteen thousand and six', 3014006],
        ['Three million,  forty thousand and eight', 3040008],
        ['Three million,  seventy thousand and three', 3070003],
        ['Three million,  six hundred and eight', 3000608],
        ['Four million,  three thousand and seven', 4003007],
        ['Four million,  six thousand and eighteen', 4006018],
        ['Four million,  twelve thousand and five', 4012005],
        ['Four million,  fifty thousand and two', 4050002],
        ['Four million,  one hundred and nine', 4000109],
        ['Five million,  two thousand and eight', 5002008],
        ['Five million,  nine thousand and sixteen', 5009016],
        ['Five million,  twenty thousand and four', 5020004],
        ['Five million,  sixty thousand and three', 5060003],
        ['Six million,  four thousand and nine', 6004009],
        ['Six million,  fifteen thousand and two', 6015002],
      ],
      render([words, num]) {
        const fmt = num.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures:</p><p class="q-text" style="margin-left:16px;"><b>${words}</b></p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt}</b> — Write each period carefully using zero placeholders: <b>${fmt}</b> (or ${num.toLocaleString('en-US')}).`,
        };
      },
    },

    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        // [rows, cols, shadedPositions (indices 0..r*c-1)]
        [3, 5, [1, 3, 5, 7, 9, 11, 13]],         // Original: 7/15 checkerboard
        [3, 5, [0, 2, 4, 6, 8, 10, 12, 14]],     // 8/15
        [3, 4, [0, 2, 5, 7, 8]],                 // 5/12
        [3, 4, [1, 3, 4, 6, 9, 10, 11]],         // 7/12
        [2, 5, [0, 3, 6]],                       // 3/10
        [2, 5, [0, 2, 4, 5, 7, 8, 9]],           // 7/10
        [4, 4, [0, 3, 5, 10, 12]],               // 5/16
        [4, 4, [1, 2, 4, 7, 9, 11, 14]],         // 7/16
        [3, 5, [0, 4, 7, 10]],                   // 4/15
        [3, 5, [0, 1, 3, 5, 6, 8, 10, 11, 13, 14, 2]], // 11/15
        [2, 4, [0, 3, 5]],                       // 3/8
        [2, 4, [1, 2, 4, 6, 7]],                 // 5/8
        [3, 3, [0, 2, 4, 7]],                    // 4/9
        [3, 3, [1, 3, 5, 6, 8]],                 // 5/9
        [4, 5, [0, 4, 6, 8, 11, 13, 15, 17, 19]],// 9/20
        [4, 5, [1, 3, 5, 7, 9, 10, 12, 14, 16, 18, 2]], // 11/20
        [2, 3, [1, 5]],
        [2, 4, [1, 2, 5]],
        [2, 5, [2, 6, 7, 9]],
        [2, 6, [1, 2, 3, 7, 8]],
        [3, 3, [0, 2, 3, 5, 7, 8]],
        [3, 4, [1, 2, 6, 7, 8, 9, 11]],
        [3, 5, [2, 4, 5, 6, 7, 11, 12, 14]],
        [3, 6, [1, 2, 3, 4, 5, 8, 10, 12, 13]],
        [4, 3, [1, 2, 3, 4, 6, 7, 8, 9, 10, 11]],
        [4, 4, [0, 1, 3, 4, 5, 6, 7, 9, 10, 13, 14]],
        [4, 5, [0, 1, 2, 3, 4, 5, 6, 11, 16, 17, 18, 19]],
        [4, 6, [1, 3, 4, 5, 8, 9, 10, 11, 12, 13, 16, 19, 20]],
        [5, 3, [3, 5]],
        [5, 4, [0, 1, 2, 3, 5, 7, 8, 9, 10, 11, 12, 15, 16, 18, 19]],
        [5, 5, [1, 2, 3, 4, 6, 8, 10, 11, 14, 15, 16, 18, 20, 21, 22, 23]],
        [2, 3, [0, 4]],
        [2, 4, [0, 4, 6]],
        [2, 5, [3, 4, 6, 7, 9]],
        [2, 6, [0, 5]],
        [3, 3, [4, 6, 7]],
        [3, 4, [3, 4, 8, 11]],
        [3, 5, [0, 3, 4, 6, 8, 9, 10, 11, 12, 13, 14]],
        [3, 6, [1, 3, 4, 8, 9, 10, 12, 15, 16]],
        [4, 3, [1, 3, 4, 5, 6, 9, 11]],
        [4, 4, [0, 1, 2, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15]],
        [4, 5, [0, 2, 7, 8, 10, 11, 12, 15, 16, 17]],
        [4, 6, [0, 3, 8, 17, 18, 20, 22]],
        [5, 3, [0, 4, 5, 12, 14]],
        [5, 4, [0, 1, 2, 3, 4, 5, 7, 9, 11, 13, 14, 16, 19]],
        [5, 5, [2, 8, 10, 11, 12, 17, 18, 19, 21]],
        [2, 3, [0, 3]],
        [2, 4, [0, 1, 7]],
        [2, 5, [4, 5, 6, 7, 8, 9]],
        [2, 6, [0, 1, 3, 4, 5, 6, 7, 10]],
        [3, 3, [0, 1, 4, 5, 6, 7]],
        [3, 4, [0, 1, 2, 4, 6, 7, 8, 9, 10, 11]],
        [3, 5, [5, 7]],
        [3, 6, [1, 2, 5, 7, 8, 11, 12, 13, 16]],
        [4, 3, [4, 5, 6, 9]],
        [4, 4, [3, 13]],
        [4, 5, [3, 4, 6, 7, 11, 12, 14, 19]],
        [4, 6, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17, 18, 19, 21, 22, 23]],
        [5, 3, [3, 5, 6, 7, 9, 10, 12, 13]],
        [5, 4, [0, 1, 3, 4, 6, 7, 8, 12, 13, 17, 19]],
        [5, 5, [5, 24]],
      ],
      render([rows, cols, shaded]) {
        const total = rows * cols;
        const cnt = shaded.length;
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(cnt, total);
        const sn = cnt / g, sd = total / g;
        const cw = 42, ch = 34, ox = 8, oy = 8;
        const set = new Set(shaded);
        let cells = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            const x = ox + c * cw, y = oy + r * ch;
            cells += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" fill="${set.has(idx) ? 'url(#q2-hatch)' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const w = ox * 2 + cols * cw, h = oy * 2 + rows * ch;
        const svg = `<svg viewBox="0 0 ${w} ${h}" width="${Math.min(260, w)}" height="${Math.min(180, h)}" aria-label="Shaded fraction grid">
          <defs><pattern id="q2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#222" stroke-width="1.6"/>
          </pattern></defs>${cells}</svg>`;
        return {
          promptHtml: '<p class="q-text">Express the SHADED PART as a COMMON FRACTION of the whole shape.</p>',
          diagramHtml: svg,
          answer: { str: `${sn}/${sd}`, dec: cnt / total },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Total equal parts = ${rows} &times; ${cols} = ${total}. Shaded parts = ${cnt}. Fraction = ${cnt}/${total}${g > 1 ? ` = <b>${sn}/${sd}</b>` : ''}.`,
        };
      },
    },

    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [91, 47],
      variants: [
        // [targetPct, exNum, exDen, exPct]
        [15, 3, 5, 60], [35, 3, 5, 60], [45, 3, 5, 60], [65, 2, 5, 40],
        [85, 2, 5, 40], [25, 4, 5, 80], [75, 1, 5, 20], [5, 3, 4, 75],
        [55, 1, 4, 25], [95, 3, 5, 60], [12, 3, 5, 60], [28, 2, 5, 40],
        [36, 1, 4, 25], [44, 3, 4, 75], [64, 4, 5, 80], [84, 1, 5, 20],
        [4, 1, 2, 50],
        [6, 1, 4, 25],
        [8, 3, 4, 75],
        [10, 1, 5, 20],
        [14, 2, 5, 40],
        [16, 3, 5, 60],
        [18, 4, 5, 80],
        [20, 1, 10, 10],
        [22, 3, 10, 30],
        [24, 7, 10, 70],
        [26, 9, 10, 90],
        [30, 1, 2, 50],
        [32, 1, 4, 25],
        [34, 3, 4, 75],
        [38, 1, 5, 20],
        [40, 3, 5, 60],
        [42, 3, 5, 60],
        [46, 4, 5, 80],
        [48, 1, 10, 10],
        [50, 3, 10, 30],
        [52, 7, 10, 70],
        [54, 9, 10, 90],
        [56, 1, 2, 50],
        [58, 1, 4, 25],
        [60, 3, 4, 75],
        [62, 1, 5, 20],
        [66, 2, 5, 40],
        [68, 3, 5, 60],
        [70, 4, 5, 80],
        [72, 1, 10, 10],
        [74, 3, 10, 30],
        [76, 7, 10, 70],
        [78, 9, 10, 90],
        [80, 1, 2, 50],
        [82, 1, 4, 25],
        [86, 3, 4, 75],
        [88, 1, 5, 20],
        [90, 2, 5, 40],
        [92, 3, 5, 60],
        [94, 4, 5, 80],
        [96, 1, 10, 10],
        [98, 3, 10, 30],
        [2, 7, 10, 70],
        [7, 9, 10, 90],
        [13, 1, 2, 50],
      ],
      render([pct, en, ed, ep], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(pct, 100);
        const n = pct / g, d = 100 / g;
        return {
          promptHtml: `<p class="q-text">Complete the table below.</p>
            <table class="exam-table" style="width:58%;">
              <tr><th>Common Fraction</th><th>Percentage</th></tr>
              <tr><td>&nbsp;</td><td>${pct}%</td></tr>
              <tr><td>${S.frac(en, ed)}</td><td>${ep}%</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { str: `${n}/${d}`, dec: pct / 100 },
          solutionHtml: `<b>Answer: ${n}/${d}</b> — ${pct}% = ${pct}/100 = <b>${n}/${d}</b>.`,
        };
      },
    },

    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        // [op1Type, op1Val, op2Type, op2Val, outVal]
        ['Subtract', 8, 'Divide by', 4, 8],    // Original: (N - 8) / 4 = 8 => 40
        ['Subtract', 6, 'Divide by', 5, 7],    // 41
        ['Subtract', 9, 'Divide by', 3, 12],   // 45
        ['Subtract', 12, 'Divide by', 6, 5],   // 42
        ['Add', 7, 'Divide by', 4, 9],         // 29
        ['Add', 5, 'Divide by', 3, 11],        // 28
        ['Add', 10, 'Divide by', 5, 8],        // 30
        ['Subtract', 15, 'Divide by', 4, 6],   // 39
        ['Subtract', 4, 'Multiply by', 3, 27], // 13
        ['Subtract', 7, 'Multiply by', 4, 36], // 16
        ['Add', 6, 'Multiply by', 5, 65],      // 7
        ['Add', 8, 'Multiply by', 3, 45],      // 7 -> wait avoid duplicate N? Fine, prompt differs!
        ['Subtract', 11, 'Divide by', 7, 5],   // 46
        ['Subtract', 5, 'Divide by', 8, 6],    // 53
        ['Add', 9, 'Divide by', 6, 7],         // 33
        ['Subtract', 14, 'Divide by', 5, 9],   // 59
        ['Subtract', 13, 'Divide by', 2, 4],
        ['Subtract', 14, 'Multiply by', 2, 24],
        ['Subtract', 16, 'Divide by', 2, 7],
        ['Subtract', 17, 'Multiply by', 2, 30],
        ['Subtract', 3, 'Multiply by', 2, 32],
        ['Add', 4, 'Divide by', 2, 10],
        ['Add', 5, 'Divide by', 2, 11],
        ['Add', 6, 'Divide by', 2, 12],
        ['Add', 7, 'Divide by', 2, 13],
        ['Add', 8, 'Divide by', 2, 14],
        ['Subtract', 16, 'Multiply by', 3, 36],
        ['Subtract', 3, 'Divide by', 3, 6],
        ['Add', 3, 'Multiply by', 3, 42],
        ['Subtract', 4, 'Multiply by', 3, 45],
        ['Add', 5, 'Divide by', 3, 8],
        ['Subtract', 6, 'Divide by', 3, 9],
        ['Subtract', 7, 'Divide by', 3, 10],
        ['Subtract', 8, 'Divide by', 3, 11],
        ['Subtract', 10, 'Divide by', 3, 13],
        ['Subtract', 11, 'Divide by', 3, 14],
        ['Subtract', 4, 'Divide by', 4, 4],
        ['Add', 4, 'Multiply by', 4, 52],
        ['Subtract', 5, 'Multiply by', 4, 56],
        ['Add', 6, 'Divide by', 4, 6],
        ['Subtract', 7, 'Divide by', 4, 7],
        ['Add', 7, 'Multiply by', 4, 64],
        ['Subtract', 8, 'Multiply by', 4, 20],
        ['Subtract', 9, 'Multiply by', 4, 24],
        ['Subtract', 10, 'Multiply by', 4, 28],
        ['Subtract', 11, 'Multiply by', 4, 32],
        ['Subtract', 12, 'Multiply by', 4, 36],
        ['Subtract', 13, 'Multiply by', 4, 40],
        ['Subtract', 14, 'Multiply by', 4, 44],
        ['Subtract', 7, 'Multiply by', 5, 70],
        ['Add', 8, 'Divide by', 5, 5],
        ['Subtract', 9, 'Divide by', 5, 6],
        ['Add', 9, 'Multiply by', 5, 80],
        ['Subtract', 10, 'Multiply by', 5, 25],
        ['Subtract', 11, 'Multiply by', 5, 30],
        ['Subtract', 12, 'Multiply by', 5, 35],
        ['Subtract', 13, 'Multiply by', 5, 40],
        ['Subtract', 14, 'Multiply by', 5, 45],
        ['Subtract', 15, 'Multiply by', 5, 50],
        ['Subtract', 16, 'Multiply by', 5, 55],
        ['Subtract', 17, 'Multiply by', 5, 60],
      ],
      render([op1, v1, op2, v2, out]) {
        const mid = op2 === 'Divide by' ? out * v2 : out / v2;
        const ans = op1 === 'Subtract' ? mid + v1 : mid - v1;
        const inv2 = op2 === 'Divide by' ? `${out} &times; ${v2} = ${mid}` : `${out} &divide; ${v2} = ${mid}`;
        const inv1 = op1 === 'Subtract' ? `${mid} + ${v1} = <b>${ans}</b>` : `${mid} &minus; ${v1} = <b>${ans}</b>`;
        const svg = `<svg viewBox="0 0 180 176" width="168" height="164" aria-label="Number flowchart">
          <defs><marker id="fc-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker></defs>
          <circle cx="90" cy="20" r="16" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="90" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700">N</text>
          <line x1="90" y1="36" x2="90" y2="52" stroke="#111" stroke-width="1.3" marker-end="url(#fc-a)"/>
          <rect x="30" y="54" width="120" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="90" y="71" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${op1} ${v1}</text>
          <line x1="90" y1="78" x2="90" y2="94" stroke="#111" stroke-width="1.3" marker-end="url(#fc-a)"/>
          <rect x="30" y="96" width="120" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="90" y="113" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${op2} ${v2}</text>
          <line x1="90" y1="120" x2="90" y2="136" stroke="#111" stroke-width="1.3" marker-end="url(#fc-a)"/>
          <rect x="30" y="138" width="120" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="90" y="155" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${out}</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">What number, <b>N</b>, should go in the circle to make the operation CORRECT?</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: N = ${ans}</b> — Work backwards: ${inv2}; then ${inv1}.`,
        };
      },
    },

    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [45, 46],
      variants: [
        [2, 3, 12], [3, 4, 16], [2, 5, 15], [3, 5, 20],
        [4, 5, 25], [5, 6, 18], [3, 8, 24], [5, 8, 32],
        [2, 7, 21], [4, 7, 28], [5, 9, 27], [7, 8, 24],
        [3, 4, 28], [5, 6, 30], [2, 3, 18], [3, 7, 35],
        [1, 4, 8],
        [3, 4, 8],
        [1, 5, 10],
        [2, 5, 10],
        [3, 5, 10],
        [4, 5, 10],
        [1, 6, 12],
        [5, 6, 12],
        [1, 7, 14],
        [2, 7, 14],
        [3, 7, 14],
        [4, 7, 14],
        [5, 7, 14],
        [6, 7, 14],
        [1, 8, 16],
        [3, 8, 16],
        [5, 8, 16],
        [7, 8, 16],
        [2, 9, 18],
        [4, 9, 18],
        [5, 9, 18],
        [7, 9, 18],
        [8, 9, 18],
        [3, 10, 20],
        [7, 10, 20],
        [9, 10, 20],
        [5, 12, 24],
        [7, 12, 24],
        [11, 12, 24],
        [1, 3, 9],
        [2, 3, 9],
        [1, 4, 12],
        [3, 4, 12],
        [1, 5, 15],
        [3, 5, 15],
        [4, 5, 15],
        [1, 6, 18],
        [1, 7, 21],
        [3, 7, 21],
        [4, 7, 21],
        [5, 7, 21],
        [6, 7, 21],
        [1, 8, 24],
        [5, 8, 24],
        [2, 9, 27],
      ],
      render([n, d, d2], S) {
        const mult = d2 / d, ans = n * mult;
        return {
          promptHtml: `<p class="q-text">Write in the box the number that CORRECTLY completes the number sentence.</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${S.frac(n, d)} &nbsp;=&nbsp; ${S.frac('<span style="display:inline-block;width:24px;height:20px;border:1.4px solid #111;vertical-align:middle;"></span>', d2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${d} &times; ${mult} = ${d2}, so ${n} &times; ${mult} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        // [n1, f1, n2, f2, n3, f3, targetIdx]
        [3, 'oranges', 4, 'pears', 5, 'mangoes', 1],    // Original: 4/12 = 1/3
        [5, 'oranges', 3, 'pears', 7, 'mangoes', 0],    // 5/15 = 1/3
        [4, 'apples', 6, 'plums', 5, 'mangoes', 1],     // 6/15 = 2/5
        [3, 'apples', 5, 'pears', 8, 'oranges', 2],     // 8/16 = 1/2
        [6, 'mangoes', 4, 'pears', 10, 'plums', 0],     // 6/20 = 3/10
        [2, 'oranges', 7, 'apples', 9, 'pears', 2],     // 9/18 = 1/2
        [4, 'plums', 5, 'pears', 6, 'apples', 1],       // 5/15 = 1/3
        [7, 'oranges', 3, 'mangoes', 4, 'pears', 0],    // 7/14 = 1/2
        [5, 'pears', 8, 'oranges', 7, 'mangoes', 0],    // 5/20 = 1/4
        [3, 'mangoes', 6, 'apples', 9, 'oranges', 1],   // 6/18 = 1/3
        [6, 'pears', 5, 'plums', 4, 'oranges', 0],      // 6/15 = 2/5
        [4, 'oranges', 3, 'apples', 5, 'pears', 2],     // 5/12
        [8, 'plums', 7, 'mangoes', 5, 'pears', 0],      // 8/20 = 2/5
        [2, 'pears', 6, 'oranges', 8, 'apples', 1],     // 6/16 = 3/8
        [5, 'apples', 4, 'mangoes', 9, 'pears', 1],     // 4/18 = 2/9
        [6, 'oranges', 8, 'pears', 10, 'mangoes', 1],   // 8/24 = 1/3
        [2, 'oranges', 3, 'pears', 7, 'mangoes', 0],
        [2, 'apples', 4, 'plums', 6, 'pears', 1],
        [2, 'bananas', 6, 'oranges', 4, 'mangoes', 2],
        [2, 'guavas', 7, 'plums', 3, 'apples', 0],
        [3, 'mangoes', 2, 'peaches', 7, 'pears', 1],
        [3, 'cherries', 4, 'apples', 5, 'oranges', 2],
        [3, 'limes', 5, 'mangoes', 4, 'plums', 0],
        [3, 'pears', 7, 'bananas', 2, 'apples', 1],
        [4, 'plums', 2, 'oranges', 6, 'guavas', 2],
        [4, 'oranges', 3, 'pears', 5, 'mangoes', 0],
        [4, 'apples', 5, 'plums', 3, 'pears', 1],
        [4, 'bananas', 6, 'oranges', 2, 'mangoes', 2],
        [5, 'guavas', 3, 'plums', 4, 'apples', 0],
        [5, 'mangoes', 4, 'peaches', 3, 'pears', 1],
        [2, 'cherries', 3, 'apples', 9, 'oranges', 2],
        [2, 'limes', 4, 'mangoes', 8, 'plums', 0],
        [2, 'pears', 5, 'bananas', 7, 'apples', 1],
        [2, 'plums', 7, 'oranges', 5, 'guavas', 2],
        [2, 'oranges', 8, 'pears', 4, 'mangoes', 0],
        [2, 'apples', 9, 'plums', 3, 'pears', 1],
        [3, 'bananas', 2, 'oranges', 9, 'mangoes', 2],
        [3, 'guavas', 4, 'plums', 7, 'apples', 0],
        [3, 'mangoes', 5, 'peaches', 6, 'pears', 1],
        [3, 'cherries', 6, 'apples', 5, 'oranges', 2],
        [3, 'limes', 7, 'mangoes', 4, 'plums', 0],
        [3, 'pears', 9, 'bananas', 2, 'apples', 1],
        [4, 'plums', 2, 'oranges', 8, 'guavas', 2],
        [4, 'oranges', 3, 'pears', 7, 'mangoes', 0],
        [4, 'apples', 7, 'plums', 3, 'pears', 1],
        [4, 'bananas', 8, 'oranges', 2, 'mangoes', 2],
        [5, 'guavas', 2, 'plums', 7, 'apples', 0],
        [5, 'mangoes', 3, 'peaches', 6, 'pears', 1],
        [5, 'cherries', 6, 'apples', 3, 'oranges', 2],
        [5, 'limes', 7, 'mangoes', 2, 'plums', 0],
        [6, 'pears', 3, 'bananas', 5, 'apples', 1],
        [6, 'plums', 5, 'oranges', 3, 'guavas', 2],
        [2, 'oranges', 3, 'pears', 11, 'mangoes', 0],
        [2, 'apples', 4, 'plums', 10, 'pears', 1],
        [2, 'bananas', 5, 'oranges', 9, 'mangoes', 2],
        [2, 'guavas', 6, 'plums', 8, 'apples', 0],
        [2, 'mangoes', 8, 'peaches', 6, 'pears', 1],
        [2, 'cherries', 9, 'apples', 5, 'oranges', 2],
        [2, 'limes', 10, 'mangoes', 4, 'plums', 0],
        [2, 'pears', 11, 'bananas', 3, 'apples', 1],
        [3, 'plums', 2, 'oranges', 11, 'guavas', 2],
      ],
      render([n1, f1, n2, f2, n3, f3, tIdx]) {
        const counts = [n1, n2, n3], names = [f1, f2, f3];
        const total = n1 + n2 + n3, num = counts[tIdx];
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(num, total);
        const sn = num / g, sd = total / g;
        return {
          promptHtml: `<p class="q-text">At the market, a mother bought some fruits: ${n1} ${f1}, ${n2} ${f2} and ${n3} ${f3}. What FRACTION of the fruits was ${names[tIdx]}?</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: num / total },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Total fruits = ${n1} + ${n2} + ${n3} = ${total}. Fraction of ${names[tIdx]} = ${num}/${total}${g > 1 ? ` = <b>${sn}/${sd}</b>` : ''}.`,
        };
      },
    },

    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'plums',
      syllabusObj: [23, 173],
      variants: [
        ['Ken', 4, 'TWO', 2], ['Maya', 3, 'THREE', 3], ['Tariq', 5, 'TWO', 2], ['Ria', 6, 'TWO', 2],
        ['Devon', 4, 'THREE', 3], ['Lia', 7, 'TWO', 2], ['Kevon', 3, 'FOUR', 4], ['Nadia', 5, 'THREE', 3],
        ['Aron', 6, 'THREE', 3], ['Zara', 8, 'TWO', 2], ['Dion', 2, 'FIVE', 5], ['Sasha', 4, 'FOUR', 4],
        ['Ravi', 5, 'FOUR', 4], ['Tessa', 9, 'TWO', 2], ['Joel', 7, 'THREE', 3], ['Kira', 3, 'FIVE', 5],
        ['Kevon', 2, 'TWO', 2],
        ['Aaliyah', 3, 'TWO', 2],
        ['Shane', 4, 'TWO', 2],
        ['Priya', 5, 'TWO', 2],
        ['Darius', 6, 'TWO', 2],
        ['Rihanna', 7, 'TWO', 2],
        ['Caleb', 8, 'TWO', 2],
        ['Shania', 9, 'TWO', 2],
        ['Jaden', 10, 'TWO', 2],
        ['Kavita', 11, 'TWO', 2],
        ['Malik', 2, 'THREE', 3],
        ['Savitri', 3, 'THREE', 3],
        ['Isaiah', 4, 'THREE', 3],
        ['Anika', 5, 'THREE', 3],
        ['Gabriel', 6, 'THREE', 3],
        ['Meera', 7, 'THREE', 3],
        ['Nathan', 8, 'THREE', 3],
        ['Reshma', 9, 'THREE', 3],
        ['Tristan', 10, 'THREE', 3],
        ['Amira', 11, 'THREE', 3],
        ['Kieran', 2, 'FOUR', 4],
        ['Renuka', 3, 'FOUR', 4],
        ['Micah', 4, 'FOUR', 4],
        ['Selena', 5, 'FOUR', 4],
        ['Elijah', 6, 'FOUR', 4],
        ['Devin', 7, 'FOUR', 4],
        ['Lana', 8, 'FOUR', 4],
        ['Keshav', 9, 'FOUR', 4],
        ['Talia', 10, 'FOUR', 4],
        ['Rondell', 11, 'FOUR', 4],
        ['Nalini', 2, 'FIVE', 5],
        ['Aidan', 3, 'FIVE', 5],
        ['Farah', 4, 'FIVE', 5],
        ['Dillon', 5, 'FIVE', 5],
        ['Vani', 6, 'FIVE', 5],
        ['Quincy', 7, 'FIVE', 5],
        ['Malia', 8, 'FIVE', 5],
        ['Suresh', 9, 'FIVE', 5],
        ['Bianca', 10, 'FIVE', 5],
        ['Andre', 11, 'FIVE', 5],
        ['Chantal', 2, 'SIX', 6],
        ['Varun', 3, 'SIX', 6],
        ['Simone', 4, 'SIX', 6],
        ['Kadeem', 5, 'SIX', 6],
        ['Alisha', 6, 'SIX', 6],
      ],
      render([name, perDay, wWord, weeks]) {
        const days = weeks * 7, ans = perDay * days;
        return {
          promptHtml: `<p class="q-text">${name} eats ${perDay} plums each day. How many plums would ${name} eat in ${wWord} weeks?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} plums</b> — ${weeks} weeks = ${weeks} &times; 7 = ${days} days; ${perDay} &times; ${days} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'students',
      syllabusObj: [22, 29],
      variants: [
        ['seventh', 7, 46], ['sixth', 6, 50], ['fifth', 5, 43], ['eighth', 8, 59],
        ['fourth', 4, 35], ['ninth', 9, 68], ['seventh', 7, 60], ['sixth', 6, 47],
        ['fifth', 5, 58], ['eighth', 8, 75], ['fourth', 4, 51], ['ninth', 9, 50],
        ['seventh', 7, 39], ['sixth', 6, 55], ['fifth', 5, 64], ['eighth', 8, 45],
        ['sixth', 6, 28],
        ['seventh', 7, 33],
        ['eighth', 8, 38],
        ['ninth', 9, 43],
        ['tenth', 10, 48],
        ['eleventh', 11, 53],
        ['twelfth', 12, 58],
        ['fifth', 5, 26],
        ['sixth', 6, 34],
        ['seventh', 7, 38],
        ['eighth', 8, 42],
        ['ninth', 9, 46],
        ['tenth', 10, 59],
        ['eleventh', 11, 64],
        ['twelfth', 12, 69],
        ['fourth', 4, 25],
        ['fifth', 5, 33],
        ['sixth', 6, 40],
        ['seventh', 7, 43],
        ['eighth', 8, 53],
        ['ninth', 9, 57],
        ['tenth', 10, 61],
        ['eleventh', 11, 75],
        ['twelfth', 12, 80],
        ['fourth', 4, 30],
        ['fifth', 5, 36],
        ['sixth', 6, 46],
        ['seventh', 7, 54],
        ['eighth', 8, 57],
        ['tenth', 10, 72],
        ['eleventh', 11, 86],
        ['twelfth', 12, 91],
        ['third', 3, 25],
        ['sixth', 6, 52],
        ['seventh', 7, 59],
        ['eighth', 8, 68],
        ['ninth', 9, 79],
        ['tenth', 10, 83],
        ['eleventh', 11, 97],
        ['twelfth', 12, 102],
        ['third', 3, 28],
        ['fourth', 4, 37],
        ['fifth', 5, 46],
        ['sixth', 6, 58],
        ['seventh', 7, 64],
      ],
      render([ord, step, total]) {
        const ans = Math.floor(total / step), rem = total % step;
        return {
          promptHtml: `<p class="q-text">At a school bazaar, every ${ord} student who entered in the first hour was admitted free.<br>If ${total} students entered in the first hour, how many of them entered free?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — ${total} &divide; ${step} = ${ans} remainder ${rem}, so <b>${ans}</b> students entered free.`,
        };
      },
    },

    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [164, 165],
      variants: [
        ['SUGAR', 1.7, 'FLOUR', 1690, 'SMALLER'],   // Original: 1700g vs 1690g -> Flour
        ['SUGAR', 1.5, 'FLOUR', 1520, 'SMALLER'],   // Sugar
        ['RICE', 2.4, 'FLOUR', 2350, 'SMALLER'],    // Flour
        ['SUGAR', 2.1, 'RICE', 2180, 'SMALLER'],    // Sugar
        ['FLOUR', 1.8, 'SUGAR', 1750, 'SMALLER'],   // Sugar
        ['RICE', 3.2, 'SUGAR', 3250, 'SMALLER'],    // Rice
        ['SUGAR', 1.4, 'FLOUR', 1380, 'SMALLER'],   // Flour
        ['FLOUR', 2.6, 'RICE', 2540, 'SMALLER'],    // Rice
        ['SUGAR', 1.9, 'FLOUR', 1940, 'LARGER'],    // Flour
        ['RICE', 2.3, 'SUGAR', 2270, 'LARGER'],     // Rice
        ['FLOUR', 1.6, 'RICE', 1650, 'LARGER'],     // Rice
        ['SUGAR', 2.8, 'FLOUR', 2760, 'LARGER'],    // Sugar
        ['RICE', 1.3, 'FLOUR', 1290, 'SMALLER'],    // Flour
        ['SUGAR', 3.5, 'RICE', 3540, 'SMALLER'],    // Sugar
        ['FLOUR', 2.2, 'SUGAR', 2150, 'SMALLER'],   // Sugar
        ['RICE', 1.7, 'SUGAR', 1730, 'LARGER'],     // Sugar
        ['SUGAR', 1.1, 'FLOUR', 1010, 'SMALLER'],
        ['RICE', 1.4, 'FLOUR', 1325, 'LARGER'],
        ['SUGAR', 1.7, 'RICE', 1640, 'SMALLER'],
        ['FLOUR', 2, 'SUGAR', 1955, 'LARGER'],
        ['RICE', 2.3, 'SUGAR', 2265, 'SMALLER'],
        ['FLOUR', 2.6, 'RICE', 2575, 'LARGER'],
        ['CORN', 2.9, 'RICE', 2885, 'SMALLER'],
        ['OATS', 3.2, 'FLOUR', 3215, 'LARGER'],
        ['BEANS', 3.5, 'RICE', 3525, 'SMALLER'],
        ['PEAS', 3.8, 'SUGAR', 3835, 'LARGER'],
        ['SALT', 4.1, 'FLOUR', 4145, 'SMALLER'],
        ['WHEAT', 4.4, 'CORN', 4460, 'LARGER'],
        ['MAIZE', 1.2, 'OATS', 1275, 'SMALLER'],
        ['RICE', 1.5, 'BEANS', 1590, 'LARGER'],
        ['FLOUR', 1.8, 'OATS', 1920, 'SMALLER'],
        ['SUGAR', 2.1, 'SALT', 1980, 'LARGER'],
        ['SUGAR', 2.4, 'FLOUR', 2310, 'SMALLER'],
        ['RICE', 2.7, 'FLOUR', 2625, 'LARGER'],
        ['SUGAR', 3, 'RICE', 2940, 'SMALLER'],
        ['FLOUR', 3.3, 'SUGAR', 3255, 'LARGER'],
        ['RICE', 3.6, 'SUGAR', 3565, 'SMALLER'],
        ['FLOUR', 3.9, 'RICE', 3875, 'LARGER'],
        ['CORN', 4.2, 'RICE', 4185, 'SMALLER'],
        ['OATS', 4.5, 'FLOUR', 4515, 'LARGER'],
        ['BEANS', 1.3, 'RICE', 1325, 'SMALLER'],
        ['PEAS', 1.6, 'SUGAR', 1635, 'LARGER'],
        ['SALT', 1.9, 'FLOUR', 1945, 'SMALLER'],
        ['WHEAT', 2.2, 'CORN', 2260, 'LARGER'],
        ['MAIZE', 2.5, 'OATS', 2575, 'SMALLER'],
        ['RICE', 2.8, 'BEANS', 2890, 'LARGER'],
        ['FLOUR', 3.1, 'OATS', 3220, 'SMALLER'],
        ['SUGAR', 3.4, 'SALT', 3280, 'LARGER'],
        ['SUGAR', 3.7, 'FLOUR', 3610, 'SMALLER'],
        ['RICE', 4, 'FLOUR', 3925, 'LARGER'],
        ['SUGAR', 4.3, 'RICE', 4240, 'SMALLER'],
        ['FLOUR', 1.1, 'SUGAR', 1055, 'LARGER'],
        ['RICE', 1.4, 'SUGAR', 1365, 'SMALLER'],
        ['FLOUR', 1.7, 'RICE', 1675, 'LARGER'],
        ['CORN', 2, 'RICE', 1985, 'SMALLER'],
        ['OATS', 2.3, 'FLOUR', 2315, 'LARGER'],
        ['BEANS', 2.6, 'RICE', 2625, 'SMALLER'],
        ['PEAS', 2.9, 'SUGAR', 2935, 'LARGER'],
        ['SALT', 3.2, 'FLOUR', 3245, 'SMALLER'],
        ['WHEAT', 3.5, 'CORN', 3560, 'LARGER'],
        ['MAIZE', 3.8, 'OATS', 3875, 'SMALLER'],
      ],
      render([item1, kg1, item2, g2, mode]) {
        const g1 = Math.round(kg1 * 1000);
        const pick1 = mode === 'SMALLER' ? g1 < g2 : g1 > g2;
        const winName = pick1 ? item1 : item2;
        const winCap = winName.charAt(0) + winName.slice(1).toLowerCase();
        const winMass = pick1 ? `${kg1} kg` : `${g2} g`;
        const svg = `<svg viewBox="0 0 280 110" width="262" height="104" aria-label="Two sacks">
          <g transform="translate(18, 28)">
            <path d="M6 12 Q4 26 6 48 Q56 44 106 48 Q108 26 106 12 Q56 16 6 12 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="12" y1="13" x2="12" y2="47" stroke="#111" stroke-width="1"/>
            <line x1="100" y1="13" x2="100" y2="47" stroke="#111" stroke-width="1"/>
            <text x="56" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${item1}</text>
            <text x="56" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${kg1} kg</text>
          </g>
          <g transform="translate(174, 8)">
            <path d="M12 12 L48 6 L64 12 L60 72 Q36 78 10 72 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="12" y1="12" x2="64" y2="12" stroke="#111" stroke-width="1.1"/>
            <text x="36" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700" transform="rotate(-48 36 48)">${item2}</text>
            <text x="36" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${g2} g</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Which of the two sacks has the ${mode} mass?</p>`,
          diagramHtml: svg,
          answer: [winCap, winName.toLowerCase(), `sack of ${winName.toLowerCase()}`, `the ${winName.toLowerCase()}`, `the ${winName.toLowerCase()} sack`, winMass, winMass.replace(' ', '')],
          solutionHtml: `<b>Answer: ${winCap}</b> — ${kg1} kg = ${g1} g. Comparing ${g1} g and ${g2} g, <b>${winCap}</b> (${winMass}) has the ${mode.toLowerCase()} mass.`,
        };
      },
    },

    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['ball', 35, 48], ['bat', 42, 60], ['shirt', 55, 72], ['book', 28, 45],
        ['bag', 65, 89], ['hat', 24, 39], ['watch', 85, 112], ['lamp', 46, 65],
        ['kite', 18, 31], ['mug', 22, 37], ['belt', 38, 54], ['toy', 29, 44],
        ['pen', 16, 25], ['vase', 52, 71], ['cap', 27, 43], ['mat', 48, 67],
        ['clock', 22, 33],
        ['radio', 33, 49],
        ['fan', 44, 65],
        ['jug', 55, 81],
        ['bowl', 66, 97],
        ['cup', 77, 113],
        ['coat', 88, 129],
        ['tie', 99, 145],
        ['vest', 110, 161],
        ['pan', 121, 132],
        ['pot', 132, 148],
        ['jar', 143, 164],
        ['rug', 154, 180],
        ['chair', 25, 56],
        ['stool', 36, 72],
        ['desk', 47, 88],
        ['shelf', 58, 104],
        ['frame', 69, 120],
        ['mirror', 80, 91],
        ['chain', 91, 107],
        ['ring', 102, 123],
        ['broom', 113, 139],
        ['mop', 124, 155],
        ['pail', 135, 171],
        ['brush', 146, 187],
        ['rake', 17, 63],
        ['spade', 28, 79],
        ['hose', 39, 50],
        ['net', 50, 66],
        ['scarf', 61, 82],
        ['glove', 72, 98],
        ['boot', 83, 114],
        ['drum', 94, 130],
        ['flute', 105, 146],
        ['bike', 116, 162],
        ['skate', 127, 178],
        ['doll', 138, 149],
        ['kettle', 149, 165],
        ['plate', 20, 41],
        ['tray', 31, 57],
        ['pillow', 42, 73],
        ['towel', 53, 89],
        ['sheet', 64, 105],
        ['blanket', 75, 121],
        ['curtain', 86, 137],
      ],
      render([item, buy, sell]) {
        const ans = sell - buy;
        return {
          promptHtml: `<p class="q-text">A ${item} is bought for $${buy.toFixed(2)} and sold for $${sell.toFixed(2)}. Calculate the profit made in dollars.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Profit = Selling Price &minus; Cost Price = $${sell.toFixed(2)} &minus; $${buy.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [110, 143],
      variants: [
        // [sides, perimeter]
        [6, 72], [6, 54], [6, 84], [5, 65],
        [5, 85], [5, 45], [8, 96], [8, 72],
        [8, 64], [4, 68], [4, 92], [3, 57],
        [3, 81], [6, 96], [5, 75], [8, 88],
        [3, 18],
        [4, 24],
        [5, 30],
        [6, 36],
        [7, 42],
        [8, 48],
        [9, 54],
        [10, 60],
        [3, 21],
        [4, 28],
        [5, 35],
        [6, 42],
        [7, 49],
        [8, 56],
        [9, 63],
        [10, 70],
        [3, 24],
        [4, 32],
        [5, 40],
        [6, 48],
        [7, 56],
        [9, 72],
        [10, 80],
        [3, 27],
        [4, 36],
        [7, 63],
        [9, 81],
        [10, 90],
        [3, 30],
        [4, 40],
        [5, 50],
        [6, 60],
        [7, 70],
        [8, 80],
        [9, 90],
        [10, 100],
        [3, 33],
        [4, 44],
        [5, 55],
        [6, 66],
        [7, 77],
        [9, 99],
        [10, 110],
        [3, 36],
        [4, 48],
      ],
      render([sides, perim]) {
        const ans = perim / sides;
        const cx = 74, cy = 70, r = 52;
        const pts = [];
        for (let i = 0; i < sides; i++) {
          const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
          pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        let ticks = '';
        for (let i = 0; i < sides; i++) {
          const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % sides];
          const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
          const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
          const nx = (-dy / len) * 7, ny = (dx / len) * 7;
          ticks += `<line x1="${(mx - nx).toFixed(1)}" y1="${(my - ny).toFixed(1)}" x2="${(mx + nx).toFixed(1)}" y2="${(my + ny).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
        }
        const poly = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        const svg = `<svg viewBox="0 0 148 140" width="142" height="134" aria-label="Regular ${sides}-sided polygon">
          <polygon points="${poly}" fill="#fff" stroke="#111" stroke-width="1.5"/>${ticks}</svg>`;
        return {
          promptHtml: `<p class="q-text">A garden has the shape shown below with all its sides of equal length. The perimeter is ${perim} metres.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the length of ONE side of the garden?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — The polygon has ${sides} equal sides: ${perim} &divide; ${sides} = <b>${ans} metres</b>.`,
        };
      },
    },

    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'text', unit: 'p.m.',
      syllabusObj: [171, 177],
      variants: [
        // [name, startH, startM, durText, durMin]
        ['Sally', 8, 17, 'half of an hour', 30],      // Original: 8:47 p.m.
        ['Maya', 7, 25, 'half of an hour', 30],       // 7:55
        ['Ria', 6, 40, 'half of an hour', 30],        // 7:10
        ['Kiran', 8, 45, 'half of an hour', 30],      // 9:15
        ['Liam', 5, 18, 'a quarter of an hour', 15],  // 5:33
        ['Zoe', 7, 50, 'a quarter of an hour', 15],   // 8:05
        ['Toby', 6, 35, 'three-quarters of an hour', 45], // 7:20
        ['Nia', 8, 12, 'three-quarters of an hour', 45],  // 8:57
        ['Omar', 4, 28, 'half of an hour', 30],       // 4:58
        ['Gina', 7, 42, 'half of an hour', 30],       // 8:12
        ['Carl', 5, 55, 'a quarter of an hour', 15],  // 6:10
        ['Tara', 6, 22, 'three-quarters of an hour', 45], // 7:07
        ['Joel', 8, 38, 'half of an hour', 30],       // 9:08
        ['Dana', 4, 48, 'a quarter of an hour', 15],  // 5:03
        ['Rohan', 7, 15, 'three-quarters of an hour', 45], // 8:00
        ['Sita', 3, 52, 'half of an hour', 30],       // 4:22
        ['Kevon', 1, 5, 'a quarter of an hour', 15],
        ['Aaliyah', 2, 12, 'half of an hour', 30],
        ['Shane', 3, 19, 'three-quarters of an hour', 45],
        ['Priya', 4, 26, 'one-third of an hour', 20],
        ['Darius', 5, 33, 'two-thirds of an hour', 40],
        ['Rihanna', 6, 40, 'one and a quarter hours', 75],
        ['Caleb', 7, 47, 'one and a half hours', 90],
        ['Shania', 8, 54, 'a quarter of an hour', 15],
        ['Jaden', 9, 3, 'half of an hour', 30],
        ['Kavita', 1, 10, 'three-quarters of an hour', 45],
        ['Malik', 2, 17, 'one-third of an hour', 20],
        ['Savitri', 3, 24, 'two-thirds of an hour', 40],
        ['Isaiah', 4, 31, 'one and a quarter hours', 75],
        ['Anika', 5, 38, 'one and a half hours', 90],
        ['Gabriel', 6, 45, 'a quarter of an hour', 15],
        ['Meera', 7, 52, 'half of an hour', 30],
        ['Nathan', 8, 1, 'three-quarters of an hour', 45],
        ['Reshma', 9, 8, 'one-third of an hour', 20],
        ['Tristan', 1, 15, 'two-thirds of an hour', 40],
        ['Amira', 2, 22, 'one and a quarter hours', 75],
        ['Kieran', 3, 29, 'one and a half hours', 90],
        ['Renuka', 4, 36, 'a quarter of an hour', 15],
        ['Micah', 5, 43, 'half of an hour', 30],
        ['Selena', 6, 50, 'three-quarters of an hour', 45],
        ['Elijah', 7, 57, 'one-third of an hour', 20],
        ['Devin', 8, 6, 'two-thirds of an hour', 40],
        ['Lana', 9, 13, 'one and a quarter hours', 75],
        ['Keshav', 1, 20, 'one and a half hours', 90],
        ['Talia', 2, 27, 'a quarter of an hour', 15],
        ['Rondell', 3, 34, 'half of an hour', 30],
        ['Nalini', 4, 41, 'three-quarters of an hour', 45],
        ['Aidan', 5, 48, 'one-third of an hour', 20],
        ['Farah', 6, 55, 'two-thirds of an hour', 40],
        ['Dillon', 7, 4, 'one and a quarter hours', 75],
        ['Vani', 8, 11, 'one and a half hours', 90],
        ['Quincy', 9, 18, 'a quarter of an hour', 15],
        ['Malia', 1, 25, 'half of an hour', 30],
        ['Suresh', 2, 32, 'three-quarters of an hour', 45],
        ['Bianca', 3, 39, 'one-third of an hour', 20],
        ['Andre', 4, 46, 'two-thirds of an hour', 40],
        ['Chantal', 5, 53, 'one and a quarter hours', 75],
        ['Varun', 6, 2, 'one and a half hours', 90],
        ['Simone', 7, 9, 'a quarter of an hour', 15],
        ['Kadeem', 8, 16, 'half of an hour', 30],
        ['Alisha', 9, 23, 'three-quarters of an hour', 45],
      ],
      render([name, sh, sm, durText, durMin]) {
        const tot = sh * 60 + sm + durMin;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const pad = (m) => (m < 10 ? '0' + m : String(m));
        const tStr = `${eh}:${pad(em)}`;
        return {
          promptHtml: `<p class="q-text">${name} began reading a book at ${sh}:${pad(sm)} p.m. ${name} took a break after reading for ${durText}. At what time did ${name} take a break?</p>`,
          diagramHtml: '',
          answer: [tStr, `${tStr} p.m.`, `${tStr} pm`, `0${tStr}`, `0${tStr} p.m.`],
          solutionHtml: `<b>Answer: ${tStr} p.m.</b> — ${sh}:${pad(sm)} p.m. + ${durMin} minutes = <b>${tStr} p.m.</b>`,
        };
      },
    },

    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'metres (m)',
      syllabusObj: [150, 153],
      variants: [
        [5, 18], [5, 22], [4, 15], [5, 24],
        [8, 28], [4, 18], [5, 16], [8, 36],
        [5, 27], [4, 22], [5, 14], [8, 20],
        [4, 26], [5, 32], [8, 44], [5, 19],
        [4, 6],
        [5, 7],
        [8, 10],
        [10, 12],
        [12, 15],
        [15, 18],
        [16, 20],
        [20, 24],
        [6, 9],
        [4, 7],
        [5, 8],
        [8, 12],
        [10, 13],
        [12, 18],
        [15, 21],
        [16, 24],
        [20, 25],
        [6, 12],
        [4, 8],
        [5, 9],
        [8, 14],
        [10, 14],
        [12, 21],
        [15, 24],
        [16, 28],
        [20, 26],
        [6, 15],
        [4, 9],
        [5, 10],
        [8, 16],
        [10, 15],
        [12, 24],
        [15, 27],
        [16, 32],
        [20, 27],
        [6, 18],
        [4, 10],
        [5, 11],
        [8, 18],
        [10, 16],
        [12, 27],
        [15, 30],
        [16, 36],
        [20, 28],
        [6, 21],
      ],
      render([len, area]) {
        const ans = Number((area / len).toFixed(2));
        const svg = `<svg viewBox="0 0 240 124" width="228" height="118" aria-label="Rectangular garden bed">
          <defs>
            <marker id="q13-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q13-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <rect x="30" y="12" width="176" height="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polyline points="30,24 42,24 42,12" fill="none" stroke="#111" stroke-width="1.2"/>
          <polyline points="194,88 194,76 206,76" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="34" y1="104" x2="202" y2="104" stroke="#111" stroke-width="1.2" marker-start="url(#q13-s)" marker-end="url(#q13-e)"/>
          <rect x="96" y="94" width="44" height="20" fill="#fff"/>
          <text x="118" y="109" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A rectangular garden bed is ${len} metres long and has an area of ${area} square metres.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How wide is the garden bed?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — Width = Area &divide; Length = ${area} &divide; ${len} = <b>${ans} m</b>.`,
        };
      },
    },

    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cubes',
      syllabusObj: [159, 160],
      variants: [
        // [w, l, d, edge]
        [18, 24, 6, 6], [12, 20, 4, 4], [15, 25, 5, 5], [16, 24, 8, 8],
        [12, 18, 6, 6], [10, 20, 5, 5], [14, 21, 7, 7], [18, 30, 6, 6],
        [16, 20, 4, 4], [15, 20, 10, 5], [12, 24, 12, 6], [8, 16, 8, 4],
        [9, 15, 6, 3], [20, 30, 10, 10], [12, 16, 8, 4], [15, 18, 6, 3],
        [4, 6, 2, 2],
        [4, 8, 4, 2],
        [4, 10, 6, 2],
        [6, 8, 2, 2],
        [6, 10, 4, 2],
        [6, 12, 6, 2],
        [8, 12, 2, 2],
        [10, 12, 4, 2],
        [6, 9, 9, 3],
        [6, 15, 3, 3],
        [6, 18, 6, 3],
        [9, 12, 9, 3],
        [9, 18, 3, 3],
        [12, 15, 6, 3],
        [12, 18, 9, 3],
        [8, 12, 4, 4],
        [8, 20, 12, 4],
        [12, 16, 4, 4],
        [12, 20, 8, 4],
        [12, 24, 12, 4],
        [16, 24, 4, 4],
        [20, 24, 8, 4],
        [10, 15, 15, 5],
        [10, 25, 5, 5],
        [10, 30, 10, 5],
        [15, 20, 15, 5],
        [15, 30, 5, 5],
        [20, 25, 10, 5],
        [20, 30, 15, 5],
        [12, 30, 18, 6],
        [18, 30, 12, 6],
        [18, 36, 18, 6],
        [24, 36, 6, 6],
        [30, 36, 12, 6],
        [14, 21, 21, 7],
        [14, 35, 7, 7],
        [14, 42, 14, 7],
        [21, 28, 21, 7],
        [21, 42, 7, 7],
        [28, 35, 14, 7],
        [28, 42, 21, 7],
        [16, 32, 16, 8],
        [16, 40, 24, 8],
        [24, 32, 8, 8],
        [24, 40, 16, 8],
      ],
      render([w, l, d, e]) {
        const ans = (w / e) * (l / e) * (d / e);
        const svg = `<svg viewBox="0 0 340 120" width="326" height="114" aria-label="Rectangular box and small cube">
          <g transform="translate(8, 10)">
            <polygon points="10,24 100,6 205,12 115,30" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="10,24 115,30 115,70 10,64" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="115,30 205,12 205,52 115,70" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <line x1="100" y1="6" x2="100" y2="46" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
            <line x1="10" y1="64" x2="100" y2="46" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
            <line x1="100" y1="46" x2="205" y2="52" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
            <text x="58" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${w} cm</text>
            <text x="168" y="78" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${l} cm</text>
            <text x="226" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${d} cm</text>
          </g>
          <g transform="translate(262, 34)">
            <polygon points="6,14 26,4 60,4 40,14" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="6" y="14" width="34" height="34" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="40,14 60,4 60,38 40,48" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <text x="23" y="62" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${e} cm</text>
            <text x="58" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${e} cm</text>
            <text x="68" y="26" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${e} cm</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A rectangular box is ${w} cm wide, ${l} cm long and ${d} cm deep. How many cubes with edges of ${e} cm will completely fill the box?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cubes</b> — (${w}&divide;${e}) &times; (${l}&divide;${e}) &times; (${d}&divide;${e}) = ${w / e} &times; ${l / e} &times; ${d / e} = <b>${ans} cubes</b>.`,
        };
      },
    },

    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 96],
      variants: [
        ['Jessica', 'blouse', 80, 60], ['Tanya', 'dress', 100, 85], ['Mark', 'jacket', 120, 96],
        ['Ria', 'bag', 50, 42], ['Kevin', 'watch', 200, 170], ['Sonia', 'scarf', 40, 30],
        ['Devon', 'shirt', 60, 48], ['Nadia', 'skirt', 75, 60], ['Aron', 'cap', 25, 20],
        ['Lia', 'pair of shoes', 150, 120], ['Carl', 'belt', 50, 35], ['Zara', 'hat', 80, 68],
        ['Ravi', 'jersey', 160, 120], ['Maya', 'sweater', 125, 100], ['Joel', 'backpack', 90, 72],
        ['Tessa', 'coat', 250, 200],
        ['Kevon', 'shirt', 20, 19],
        ['Aaliyah', 'pair of jeans', 40, 38],
        ['Shane', 'dress', 60, 57],
        ['Priya', 'jacket', 80, 76],
        ['Darius', 'bag', 100, 95],
        ['Rihanna', 'watch', 120, 114],
        ['Caleb', 'hat', 160, 152],
        ['Shania', 'scarf', 200, 190],
        ['Jaden', 'sweater', 300, 285],
        ['Kavita', 'coat', 400, 380],
        ['Malik', 'belt', 500, 475],
        ['Savitri', 'backpack', 20, 18],
        ['Isaiah', 'pair of boots', 40, 36],
        ['Anika', 'jersey', 50, 45],
        ['Gabriel', 'blouse', 60, 54],
        ['Meera', 'umbrella', 80, 72],
        ['Nathan', 'wallet', 100, 90],
        ['Reshma', 'sunglasses', 120, 108],
        ['Tristan', 'pair of sneakers', 150, 135],
        ['Amira', 'tracksuit', 160, 144],
        ['Kieran', 'cardigan', 200, 180],
        ['Renuka', 'hoodie', 250, 225],
        ['Micah', 'blazer', 300, 270],
        ['Selena', 'vest', 400, 360],
        ['Elijah', 'raincoat', 500, 450],
        ['Devin', 'cap', 25, 22],
        ['Lana', 'handbag', 50, 44],
        ['Keshav', 'suitcase', 75, 66],
        ['Talia', 'helmet', 100, 88],
        ['Rondell', 'gloves', 125, 110],
        ['Nalini', 'bicycle', 150, 132],
        ['Aidan', 'skateboard', 200, 176],
        ['Farah', 'guitar', 250, 220],
        ['Dillon', 'radio', 300, 264],
        ['Vani', 'clock', 400, 352],
        ['Quincy', 'lamp', 500, 440],
        ['Malia', 'kettle', 20, 17],
        ['Suresh', 'toaster', 40, 34],
        ['Bianca', 'blender', 60, 51],
        ['Andre', 'fan', 80, 68],
        ['Chantal', 'iron', 100, 85],
        ['Varun', 'chair', 120, 102],
        ['Simone', 'mirror', 160, 136],
        ['Kadeem', 'rug', 200, 170],
        ['Alisha', 'painting', 300, 255],
      ],
      render([name, item, cp, sp]) {
        const loss = cp - sp, ans = Math.round((loss / cp) * 100);
        return {
          promptHtml: `<p class="q-text">${name} bought a ${item} for $${cp.toFixed(2)} and sold it for $${sp.toFixed(2)}.<br>Calculate the percentage loss on the sale.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Loss = $${cp} &minus; $${sp} = $${loss}. Percentage loss = (${loss} &divide; ${cp}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ['cyl_h'], ['cube_1'], ['cuboid_h'], ['cone_u'],
        ['sphere_h'], ['tprism_h'], ['sqpyr_1'], ['tripyr_1'],
        ['cyl_v'], ['cuboid_v'], ['cone_d'], ['tprism_v'],
        ['sphere_v'], ['cube_2'], ['sqpyr_2'], ['tripyr_2'],
        ['cyl_t', 'name'],
        ['cube_3', 'name'],
        ['cuboid_3', 'name'],
        ['cone_l', 'name'],
        ['hemi', 'name'],
        ['tprism_3', 'name'],
        ['pprism', 'name'],
        ['hprism', 'name'],
        ['sqpyr_3', 'name'],
        ['rectpyr', 'name'],
        ['ppyr', 'name'],
        ['hpyr', 'name'],
        ['cube_1', 'faces'],
        ['cuboid_h', 'faces'],
        ['tprism_h', 'faces'],
        ['pprism', 'faces'],
        ['hprism', 'faces'],
        ['sqpyr_1', 'faces'],
        ['rectpyr', 'faces'],
        ['tripyr_1', 'faces'],
        ['ppyr', 'faces'],
        ['hpyr', 'faces'],
        ['cube_2', 'edges'],
        ['cuboid_v', 'edges'],
        ['tprism_v', 'edges'],
        ['pprism', 'edges'],
        ['hprism', 'edges'],
        ['sqpyr_2', 'edges'],
        ['tripyr_2', 'edges'],
        ['ppyr', 'edges'],
        ['hpyr', 'edges'],
        ['cube_3', 'vertices'],
        ['cuboid_3', 'vertices'],
        ['tprism_3', 'vertices'],
        ['pprism', 'vertices'],
        ['hprism', 'vertices'],
        ['sqpyr_3', 'vertices'],
        ['tripyr_1', 'vertices'],
        ['ppyr', 'vertices'],
        ['hpyr', 'vertices'],
        ['cyl_h', 'flat'],
        ['cone_u', 'flat'],
        ['sphere_h', 'flat'],
        ['hemi', 'flat'],
        ['cyl_v', 'curved'],
      ],
      render([kind, mode]) {
        const defs = {
          cyl_h: {
            ans: ['Cylinder', 'circular cylinder'], flat: 2, curved: 1, base: 'Circle', cross: 'Circle',
            svg: `<svg viewBox="0 0 260 90" width="246" height="84"><ellipse cx="36" cy="45" rx="16" ry="30" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="36" y1="15" x2="216" y2="15" stroke="#111" stroke-width="1.5"/><line x1="36" y1="75" x2="216" y2="75" stroke="#111" stroke-width="1.5"/><path d="M216 15 A16 30 0 0 1 216 75" fill="none" stroke="#111" stroke-width="1.5"/><path d="M216 15 A16 30 0 0 0 216 75" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          },
          cyl_v: {
            ans: ['Cylinder', 'circular cylinder'], flat: 2, curved: 1, base: 'Circle', cross: 'Circle',
            svg: `<svg viewBox="0 0 140 130" width="132" height="122"><ellipse cx="70" cy="24" rx="34" ry="12" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="36" y1="24" x2="36" y2="104" stroke="#111" stroke-width="1.5"/><line x1="104" y1="24" x2="104" y2="104" stroke="#111" stroke-width="1.5"/><path d="M36 104 A34 12 0 0 0 104 104" fill="none" stroke="#111" stroke-width="1.5"/><path d="M36 104 A34 12 0 0 1 104 104" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          },
          cyl_t: {
            ans: ['Cylinder', 'circular cylinder'], flat: 2, curved: 1, base: 'Circle', cross: 'Circle',
            svg: `<svg viewBox="0 0 130 136" width="122" height="128"><ellipse cx="65" cy="18" rx="22" ry="9" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="43" y1="18" x2="43" y2="114" stroke="#111" stroke-width="1.5"/><line x1="87" y1="18" x2="87" y2="114" stroke="#111" stroke-width="1.5"/><path d="M43 114 A22 9 0 0 0 87 114" fill="none" stroke="#111" stroke-width="1.5"/><path d="M43 114 A22 9 0 0 1 87 114" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          },
          cube_1: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, base: 'Square', cross: 'Square',
            svg: `<svg viewBox="0 0 140 120" width="132" height="112"><rect x="24" y="34" width="66" height="66" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="24,34 48,14 114,14 90,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="90,34 114,14 114,80 90,100" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="48" y1="14" x2="48" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="24" y1="100" x2="48" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="48" y1="80" x2="114" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          cube_2: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, base: 'Square', cross: 'Square',
            svg: `<svg viewBox="0 0 140 120" width="132" height="112"><polygon points="70,12 118,34 70,56 22,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="22,34 70,56 70,108 22,86" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="70,56 118,34 118,86 70,108" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/></svg>`,
          },
          cube_3: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, base: 'Square', cross: 'Square',
            svg: `<svg viewBox="0 0 140 120" width="132" height="112"><rect x="46" y="34" width="66" height="66" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="46,34 22,14 88,14 112,34" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="22,14 46,34 46,100 22,80" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="88" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="22" y1="80" x2="88" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="88" y1="80" x2="112" y2="100" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          cuboid_h: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, base: 'Rectangle', cross: 'Rectangle',
            svg: `<svg viewBox="0 0 220 105" width="210" height="100"><rect x="18" y="34" width="146" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="18,34 48,14 194,14 164,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="164,34 194,14 194,68 164,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="48" y1="14" x2="48" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="18" y1="88" x2="48" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="48" y1="68" x2="194" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          cuboid_v: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, base: 'Rectangle', cross: 'Rectangle',
            svg: `<svg viewBox="0 0 130 136" width="124" height="128"><rect x="28" y="28" width="48" height="96" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="28,28 52,12 100,12 76,28" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,28 100,12 100,108 76,124" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="52" y1="12" x2="52" y2="108" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="28" y1="124" x2="52" y2="108" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="52" y1="108" x2="100" y2="108" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          cuboid_3: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, base: 'Rectangle', cross: 'Rectangle',
            svg: `<svg viewBox="0 0 220 96" width="210" height="90"><rect x="16" y="42" width="144" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="16,42 54,14 198,14 160,42" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="160,42 198,14 198,50 160,78" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><line x1="54" y1="14" x2="54" y2="50" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="16" y1="78" x2="54" y2="50" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="54" y1="50" x2="198" y2="50" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          cone_u: {
            ans: ['Cone', 'circular cone'], flat: 1, curved: 1, base: 'Circle',
            svg: `<svg viewBox="0 0 140 128" width="132" height="120"><line x1="70" y1="14" x2="26" y2="100" stroke="#111" stroke-width="1.5"/><line x1="70" y1="14" x2="114" y2="100" stroke="#111" stroke-width="1.5"/><path d="M26 100 A44 14 0 0 0 114 100" fill="none" stroke="#111" stroke-width="1.5"/><path d="M26 100 A44 14 0 0 1 114 100" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          },
          cone_d: {
            ans: ['Cone', 'circular cone'], flat: 1, curved: 1, base: 'Circle',
            svg: `<svg viewBox="0 0 140 128" width="132" height="120"><ellipse cx="70" cy="28" rx="44" ry="14" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="26" y1="28" x2="70" y2="114" stroke="#111" stroke-width="1.5"/><line x1="114" y1="28" x2="70" y2="114" stroke="#111" stroke-width="1.5"/></svg>`,
          },
          cone_l: {
            ans: ['Cone', 'circular cone'], flat: 1, curved: 1, base: 'Circle',
            svg: `<svg viewBox="0 0 210 100" width="200" height="94"><ellipse cx="42" cy="50" rx="16" ry="36" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="42" y1="14" x2="188" y2="50" stroke="#111" stroke-width="1.5"/><line x1="42" y1="86" x2="188" y2="50" stroke="#111" stroke-width="1.5"/></svg>`,
          },
          sphere_h: {
            ans: ['Sphere'], flat: 0, curved: 1,
            svg: `<svg viewBox="0 0 130 120" width="122" height="112"><circle cx="65" cy="60" r="46" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M19 60 A46 15 0 0 0 111 60" fill="none" stroke="#111" stroke-width="1.3"/><path d="M19 60 A46 15 0 0 1 111 60" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          },
          sphere_v: {
            ans: ['Sphere'], flat: 0, curved: 1,
            svg: `<svg viewBox="0 0 130 120" width="122" height="112"><circle cx="65" cy="60" r="46" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M65 14 A16 46 0 0 1 65 106" fill="none" stroke="#111" stroke-width="1.3"/><path d="M65 14 A16 46 0 0 0 65 106" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          },
          hemi: {
            ans: ['Hemisphere', 'half sphere'], flat: 1, curved: 1, base: 'Circle',
            svg: `<svg viewBox="0 0 150 100" width="142" height="94"><path d="M22 72 A53 53 0 0 1 128 72" fill="#fff" stroke="#111" stroke-width="1.6"/><path d="M22 72 A53 15 0 0 0 128 72" fill="none" stroke="#111" stroke-width="1.5"/><path d="M22 72 A53 15 0 0 1 128 72" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          },
          tprism_h: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, base: 'Triangle', cross: 'Triangle',
            svg: `<svg viewBox="0 0 210 110" width="198" height="104"><polygon points="20,90 58,24 96,90" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="58" y1="24" x2="152" y2="14" stroke="#111" stroke-width="1.5"/><line x1="96" y1="90" x2="190" y2="80" stroke="#111" stroke-width="1.5"/><line x1="152" y1="14" x2="190" y2="80" stroke="#111" stroke-width="1.5"/><line x1="20" y1="90" x2="114" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="114" y1="80" x2="152" y2="14" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="114" y1="80" x2="190" y2="80" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          tprism_v: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, base: 'Triangle', cross: 'Triangle',
            svg: `<svg viewBox="0 0 140 132" width="132" height="124"><polygon points="28,34 72,14 112,34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="28" y1="34" x2="28" y2="108" stroke="#111" stroke-width="1.5"/><line x1="112" y1="34" x2="112" y2="108" stroke="#111" stroke-width="1.5"/><line x1="28" y1="108" x2="112" y2="108" stroke="#111" stroke-width="1.5"/><line x1="72" y1="14" x2="72" y2="88" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="28" y1="108" x2="72" y2="88" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="112" y1="108" x2="72" y2="88" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          tprism_3: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, base: 'Triangle', cross: 'Triangle',
            svg: `<svg viewBox="0 0 210 106" width="198" height="100"><polygon points="22,88 22,26 84,88" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="22,26 126,16 188,78 84,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="22" y1="88" x2="126" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="126" y1="16" x2="126" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="126" y1="78" x2="188" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          pprism: {
            ans: ['Pentagonal prism', 'pentagonal-based prism'], faces: 7, edges: 15, vertices: 10, base: 'Pentagon', cross: 'Pentagon',
            svg: `<svg viewBox="0 0 210 120" width="198" height="114"><polygon points="56,22 92,46 78,94 34,94 20,46" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="56" y1="22" x2="146" y2="14" stroke="#111" stroke-width="1.5"/><line x1="92" y1="46" x2="182" y2="38" stroke="#111" stroke-width="1.5"/><line x1="78" y1="94" x2="168" y2="86" stroke="#111" stroke-width="1.5"/><line x1="146" y1="14" x2="182" y2="38" stroke="#111" stroke-width="1.5"/><line x1="182" y1="38" x2="168" y2="86" stroke="#111" stroke-width="1.5"/><line x1="20" y1="46" x2="110" y2="38" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="34" y1="94" x2="124" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="146" y1="14" x2="110" y2="38" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="110" y1="38" x2="124" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="124" y1="86" x2="168" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          hprism: {
            ans: ['Hexagonal prism', 'hexagonal-based prism'], faces: 8, edges: 18, vertices: 12, base: 'Hexagon', cross: 'Hexagon',
            svg: `<svg viewBox="0 0 156 132" width="148" height="124"><polygon points="48,14 108,14 128,28 108,42 48,42 28,28" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="28" y1="28" x2="28" y2="98" stroke="#111" stroke-width="1.5"/><line x1="48" y1="42" x2="48" y2="112" stroke="#111" stroke-width="1.5"/><line x1="108" y1="42" x2="108" y2="112" stroke="#111" stroke-width="1.5"/><line x1="128" y1="28" x2="128" y2="98" stroke="#111" stroke-width="1.5"/><polyline points="28,98 48,112 108,112 128,98" fill="none" stroke="#111" stroke-width="1.5"/><line x1="48" y1="14" x2="48" y2="84" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="108" y1="14" x2="108" y2="84" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><polyline points="28,98 48,84 108,84 128,98" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>`,
          },
          sqpyr_1: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, base: 'Square',
            svg: `<svg viewBox="0 0 150 124" width="142" height="118"><polygon points="75,14 24,104 94,104" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="75,14 94,104 128,82" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="24" y1="104" x2="58" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="58" y1="82" x2="128" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="75" y1="14" x2="58" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          sqpyr_2: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, base: 'Square',
            svg: `<svg viewBox="0 0 160 110" width="152" height="104"><polygon points="80,12 18,94 102,94" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,12 102,94 142,72" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="18" y1="94" x2="58" y2="72" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="58" y1="72" x2="142" y2="72" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="80" y1="12" x2="58" y2="72" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          sqpyr_3: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, base: 'Square',
            svg: `<svg viewBox="0 0 140 132" width="132" height="124"><polygon points="70,10 26,112 88,112" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="70,10 88,112 118,94" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="26" y1="112" x2="56" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="56" y1="94" x2="118" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="70" y1="10" x2="56" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          rectpyr: {
            ans: ['Rectangular-based pyramid', 'Rectangular pyramid', 'rectangular based pyramid'], faces: 5, edges: 8, vertices: 5, base: 'Rectangle',
            svg: `<svg viewBox="0 0 200 120" width="190" height="114"><polygon points="100,12 18,102 138,102" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="100,12 138,102 182,78" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="18" y1="102" x2="62" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="62" y1="78" x2="182" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="100" y1="12" x2="62" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          tripyr_1: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'triangular based pyramid', 'Tetrahedron'], faces: 4, edges: 6, vertices: 4, base: 'Triangle',
            svg: `<svg viewBox="0 0 140 120" width="132" height="114"><polygon points="70,12 22,98 84,106" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="70,12 84,106 122,82" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="22" y1="98" x2="122" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          tripyr_2: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'triangular based pyramid', 'Tetrahedron'], faces: 4, edges: 6, vertices: 4, base: 'Triangle',
            svg: `<svg viewBox="0 0 150 112" width="142" height="106"><polygon points="64,12 18,92 92,100" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="64,12 92,100 132,74" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="18" y1="92" x2="132" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          ppyr: {
            ans: ['Pentagonal-based pyramid', 'Pentagonal pyramid', 'pentagonal based pyramid'], faces: 6, edges: 10, vertices: 6, base: 'Pentagon',
            svg: `<svg viewBox="0 0 160 126" width="152" height="120"><polygon points="80,12 20,90 54,112" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,12 54,112 110,112" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="80,12 110,112 140,88" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><line x1="20" y1="90" x2="80" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="140" y1="88" x2="80" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="80" y1="12" x2="80" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
          hpyr: {
            ans: ['Hexagonal-based pyramid', 'Hexagonal pyramid', 'hexagonal based pyramid'], faces: 7, edges: 12, vertices: 7, base: 'Hexagon',
            svg: `<svg viewBox="0 0 160 126" width="152" height="120"><polygon points="80,12 18,90 48,112" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,12 48,112 112,112" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="80,12 112,112 142,90" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><polyline points="18,90 48,74 112,74 142,90" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="80" y1="12" x2="48" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="80" y1="12" x2="112" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          },
        };
        const numWords = { 0: 'zero', 1: 'one', 2: 'two', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve', 15: 'fifteen', 18: 'eighteen' };
        const item = defs[kind];
        if (!mode || mode === 'name') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the name of the solid?</p>`,
            answer: item.ans,
            solutionHtml: `<b>Answer: ${item.ans[0]}</b>.`,
          };
        }
        const numAns = (n, unit) => [String(n), numWords[n], `${n} ${unit}`, `${numWords[n]} ${unit}`].filter(Boolean);
        if (mode === 'faces') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many faces does this solid have?</p>`,
            answer: numAns(item.faces, 'faces'),
            solutionHtml: `<b>Answer: ${item.faces}</b> — A ${item.ans[0].toLowerCase()} has <b>${item.faces} faces</b>.`,
          };
        }
        if (mode === 'edges') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many edges does this solid have?</p>`,
            answer: numAns(item.edges, 'edges'),
            solutionHtml: `<b>Answer: ${item.edges}</b> — A ${item.ans[0].toLowerCase()} has <b>${item.edges} edges</b>.`,
          };
        }
        if (mode === 'vertices') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many vertices does this solid have?</p>`,
            answer: numAns(item.vertices, 'vertices'),
            solutionHtml: `<b>Answer: ${item.vertices}</b> — A ${item.ans[0].toLowerCase()} has <b>${item.vertices} vertices</b>.`,
          };
        }
        if (mode === 'flat') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many flat faces does this solid have?</p>`,
            answer: numAns(item.flat, item.flat === 1 ? 'flat face' : 'flat faces'),
            solutionHtml: `<b>Answer: ${item.flat}</b> — A ${item.ans[0].toLowerCase()} has <b>${item.flat}</b> flat face${item.flat === 1 ? '' : 's'}.`,
          };
        }
        if (mode === 'curved') {
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many curved surfaces does this solid have?</p>`,
            answer: numAns(item.curved, 'curved surface'),
            solutionHtml: `<b>Answer: ${item.curved}</b> — A ${item.ans[0].toLowerCase()} has <b>${item.curved}</b> curved surface.`,
          };
        }
        if (mode === 'base') {
          const b = item.base;
          return {
            promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the shape of the base of this solid?</p>`,
            answer: [b, b.toLowerCase(), `a ${b.toLowerCase()}`],
            solutionHtml: `<b>Answer: ${b}</b> — The base of a ${item.ans[0].toLowerCase()} is a <b>${b.toLowerCase()}</b>.`,
          };
        }
        // mode === 'cross'
        const cr = item.cross;
        return {
          promptHtml: '<p class="q-text">A picture of a solid is shown below.</p>',
          diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the shape of the uniform cross-section of this solid?</p>`,
          answer: [cr, cr.toLowerCase(), `a ${cr.toLowerCase()}`],
          solutionHtml: `<b>Answer: ${cr}</b> — A ${item.ans[0].toLowerCase()} has a uniform <b>${cr.toLowerCase()}</b> cross-section.`,
        };
      },
    },

    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['tripyr_1'], ['sqpyr_1'], ['cube_1'], ['cuboid_1'],
        ['tprism_1'], ['cyl_1'], ['cone_1'], ['cube_2'],
        ['cube_3'], ['tripyr_2'], ['sqpyr_2'], ['tprism_2'],
        ['cuboid_2'], ['cyl_2'], ['cube_4'], ['cube_5'],
        ['sqpyr_3', 'name'],
        ['rectpyr_1', 'name'],
        ['cube_6', 'name'],
        ['cube_7', 'name'],
        ['cube_8', 'name'],
        ['cube_9', 'name'],
        ['cube_10', 'name'],
        ['cube_11', 'name'],
        ['cuboid_3', 'name'],
        ['cuboid_4', 'name'],
        ['tprism_3', 'name'],
        ['tprism_4', 'name'],
        ['cyl_3', 'name'],
        ['cyl_4', 'name'],
        ['cone_2', 'name'],
        ['pprism_1', 'name'],
        ['hprism_1', 'name'],
        ['ppyr_1', 'name'],
        ['hpyr_1', 'name'],
        ['tripyr_1', 'faces'],
        ['sqpyr_1', 'faces'],
        ['tprism_1', 'faces'],
        ['pprism_1', 'faces'],
        ['hprism_1', 'faces'],
        ['ppyr_1', 'faces'],
        ['hpyr_1', 'faces'],
        ['cuboid_1', 'edges'],
        ['tprism_2', 'edges'],
        ['sqpyr_2', 'edges'],
        ['pprism_1', 'edges'],
        ['hprism_1', 'edges'],
        ['ppyr_1', 'edges'],
        ['hpyr_1', 'edges'],
        ['tripyr_2', 'vertices'],
        ['rectpyr_1', 'vertices'],
        ['tprism_3', 'vertices'],
        ['pprism_1', 'vertices'],
        ['hprism_1', 'vertices'],
        ['ppyr_1', 'vertices'],
        ['hpyr_1', 'vertices'],
        ['sqpyr_3', 'tri_faces'],
        ['tprism_4', 'tri_faces'],
        ['ppyr_1', 'tri_faces'],
        ['hpyr_1', 'tri_faces'],
        ['cuboid_3', 'rect_faces'],
      ],
      render([kind, mode, labels, targetIdx]) {
        const cubeCells = {
          cube_1: { cells: [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]], opp: [5,3,4,1,2,0] },
          cube_2: { cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]], opp: [5,3,4,1,2,0] },
          cube_3: { cells: [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], opp: [3,4,5,0,1,2] },
          cube_4: { cells: [[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]], opp: [2,4,0,5,1,3] },
          cube_5: { cells: [[2,0],[0,1],[1,1],[2,1],[3,1],[1,2]], opp: [5,3,4,1,2,0] },
          cube_6: { cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]], opp: [5,3,4,1,2,0] },
          cube_7: { cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]], opp: [5,3,4,1,2,0] },
          cube_8: { cells: [[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]], opp: [5,3,4,1,2,0] },
          cube_9: { cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]], opp: [3,5,4,0,2,1] },
          cube_10: { cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]], opp: [3,5,4,0,2,1] },
          cube_11: { cells: [[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]], opp: [3,5,4,0,2,1] },
        };
        const buildCubeSvg = (key, lbls) => {
          const cells = cubeCells[key].cells;
          const sz = 30, ox = 14, oy = 12;
          const maxC = Math.max(...cells.map((c) => c[0])) + 1;
          const maxR = Math.max(...cells.map((c) => c[1])) + 1;
          const w = ox * 2 + maxC * sz, h = oy * 2 + maxR * sz;
          const rects = cells.map(([c, r], i) => {
            const x = ox + c * sz, y = oy + r * sz;
            const txt = lbls ? `<text x="${x + sz / 2}" y="${y + sz / 2 + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700" fill="#111">${lbls[i]}</text>` : '';
            return `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" fill="#fff" stroke="#111" stroke-width="1.4"/>${txt}`;
          }).join('');
          return `<svg viewBox="0 0 ${w} ${h}" width="${Math.min(180, w)}" height="${Math.min(126, h)}">${rects}</svg>`;
        };
        const defs = {
          tripyr_1: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'triangular based pyramid', 'Tetrahedron', 'pyramid'], faces: 4, edges: 6, vertices: 4, tri: 4, rect: 0,
            svg: `<svg viewBox="0 0 140 120" width="132" height="114"><polygon points="70,10 16,106 124,106" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="43,58 97,58 70,106" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          tripyr_2: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'triangular based pyramid', 'Tetrahedron', 'pyramid'], faces: 4, edges: 6, vertices: 4, tri: 4, rect: 0,
            svg: `<svg viewBox="0 0 190 96" width="180" height="90"><polygon points="16,80 46,20 76,80" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="46,20 76,80 106,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="76,80 106,20 136,80" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="106,20 136,80 166,20" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          sqpyr_1: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, tri: 4, rect: 0,
            svg: `<svg viewBox="0 0 140 140" width="132" height="132"><rect x="46" y="46" width="48" height="48" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="46,46 94,46 70,10" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="46,94 94,94 70,130" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="46,46 46,94 10,70" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="94,46 94,94 130,70" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          sqpyr_2: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, tri: 4, rect: 0,
            svg: `<svg viewBox="0 0 170 130" width="160" height="122"><rect x="52" y="44" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,44 96,44 74,10" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,88 96,88 74,122" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,44 52,88 18,66" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="96,44 96,88 134,66" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          sqpyr_3: {
            ans: ['Square-based pyramid', 'Square pyramid', 'square based pyramid'], faces: 5, edges: 8, vertices: 5, tri: 4, rect: 0,
            svg: `<svg viewBox="0 0 180 124" width="170" height="118"><rect x="64" y="66" width="42" height="42" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="64,66 106,66 85,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="64,66 64,108 20,87" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="106,66 106,108 150,87" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="106,66 85,20 134,36" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          rectpyr_1: {
            ans: ['Rectangular-based pyramid', 'Rectangular pyramid', 'rectangular based pyramid'], faces: 5, edges: 8, vertices: 5, tri: 4, rect: 1,
            svg: `<svg viewBox="0 0 176 136" width="166" height="128"><rect x="52" y="48" width="72" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,48 124,48 88,10" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,88 124,88 88,126" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="52,48 52,88 12,68" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="124,48 124,88 164,68" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cube_1: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 0,
            svg: `<svg viewBox="0 0 160 120" width="152" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="44" y="10" width="32" height="32"/><rect x="12" y="42" width="32" height="32"/><rect x="44" y="42" width="32" height="32"/><rect x="76" y="42" width="32" height="32"/><rect x="108" y="42" width="32" height="32"/><rect x="44" y="74" width="32" height="32"/></g></svg>`,
          },
          cube_2: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 0,
            svg: `<svg viewBox="0 0 160 120" width="152" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="12" y="10" width="32" height="32"/><rect x="12" y="42" width="32" height="32"/><rect x="44" y="42" width="32" height="32"/><rect x="76" y="42" width="32" height="32"/><rect x="108" y="42" width="32" height="32"/><rect x="108" y="74" width="32" height="32"/></g></svg>`,
          },
          cube_3: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 0,
            svg: `<svg viewBox="0 0 160 120" width="152" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="16" y="10" width="30" height="30"/><rect x="46" y="10" width="30" height="30"/><rect x="46" y="40" width="30" height="30"/><rect x="76" y="40" width="30" height="30"/><rect x="76" y="70" width="30" height="30"/><rect x="106" y="70" width="30" height="30"/></g></svg>`,
          },
          cube_4: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 0,
            svg: `<svg viewBox="0 0 180 94" width="170" height="88"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="12" y="14" width="30" height="30"/><rect x="42" y="14" width="30" height="30"/><rect x="72" y="14" width="30" height="30"/><rect x="72" y="44" width="30" height="30"/><rect x="102" y="44" width="30" height="30"/><rect x="132" y="44" width="30" height="30"/></g></svg>`,
          },
          cube_5: {
            ans: ['Cube'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 0,
            svg: `<svg viewBox="0 0 160 120" width="152" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="76" y="10" width="32" height="32"/><rect x="12" y="42" width="32" height="32"/><rect x="44" y="42" width="32" height="32"/><rect x="76" y="42" width="32" height="32"/><rect x="108" y="42" width="32" height="32"/><rect x="44" y="74" width="32" height="32"/></g></svg>`,
          },
          cube_6: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_6') },
          cube_7: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_7') },
          cube_8: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_8') },
          cube_9: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_9') },
          cube_10: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_10') },
          cube_11: { ans: ['Cube'], faces: 6, edges: 12, vertices: 8, svg: buildCubeSvg('cube_11') },
          cuboid_1: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 6,
            svg: `<svg viewBox="0 0 200 120" width="188" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="52" y="10" width="48" height="24"/><rect x="12" y="34" width="40" height="50"/><rect x="52" y="34" width="48" height="50"/><rect x="100" y="34" width="40" height="50"/><rect x="140" y="34" width="48" height="50"/><rect x="52" y="84" width="48" height="24"/></g></svg>`,
          },
          cuboid_2: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 6,
            svg: `<svg viewBox="0 0 200 120" width="188" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="140" y="10" width="48" height="24"/><rect x="12" y="34" width="40" height="50"/><rect x="52" y="34" width="48" height="50"/><rect x="100" y="34" width="40" height="50"/><rect x="140" y="34" width="48" height="50"/><rect x="52" y="84" width="48" height="24"/></g></svg>`,
          },
          cuboid_3: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 6,
            svg: `<svg viewBox="0 0 180 132" width="170" height="124"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="60" y="8" width="60" height="24"/><rect x="30" y="32" width="30" height="44"/><rect x="60" y="32" width="60" height="44"/><rect x="120" y="32" width="30" height="44"/><rect x="60" y="76" width="60" height="24"/><rect x="60" y="100" width="60" height="24"/></g></svg>`,
          },
          cuboid_4: {
            ans: ['Cuboid', 'Rectangular prism', 'rectangular cuboid'], faces: 6, edges: 12, vertices: 8, tri: 0, rect: 6,
            svg: `<svg viewBox="0 0 200 116" width="188" height="110"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="12" y="10" width="38" height="24"/><rect x="12" y="34" width="38" height="48"/><rect x="50" y="34" width="52" height="48"/><rect x="102" y="34" width="38" height="48"/><rect x="140" y="34" width="52" height="48"/><rect x="102" y="82" width="38" height="24"/></g></svg>`,
          },
          tprism_1: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, tri: 2, rect: 3,
            svg: `<svg viewBox="0 0 180 120" width="170" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="24" y="38" width="44" height="44"/><rect x="68" y="38" width="44" height="44"/><rect x="112" y="38" width="44" height="44"/><polygon points="68,38 112,38 90,8"/><polygon points="68,82 112,82 90,112"/></g></svg>`,
          },
          tprism_2: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, tri: 2, rect: 3,
            svg: `<svg viewBox="0 0 160 126" width="152" height="120"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="48" y="14" width="64" height="32"/><rect x="48" y="46" width="64" height="32"/><rect x="48" y="78" width="64" height="32"/><polygon points="48,46 48,78 16,62"/><polygon points="112,46 112,78 144,62"/></g></svg>`,
          },
          tprism_3: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, tri: 2, rect: 3,
            svg: `<svg viewBox="0 0 180 120" width="170" height="114"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="24" y="38" width="44" height="44"/><rect x="68" y="38" width="44" height="44"/><rect x="112" y="38" width="44" height="44"/><polygon points="24,38 68,38 46,8"/><polygon points="112,82 156,82 134,112"/></g></svg>`,
          },
          tprism_4: {
            ans: ['Triangular prism', 'triangular-based prism', 'prism'], faces: 5, edges: 9, vertices: 6, tri: 2, rect: 3,
            svg: `<svg viewBox="0 0 160 126" width="152" height="120"><g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="48" y="14" width="64" height="32"/><rect x="48" y="46" width="64" height="32"/><rect x="48" y="78" width="64" height="32"/><polygon points="48,14 48,46 16,30"/><polygon points="112,78 112,110 144,94"/></g></svg>`,
          },
          cyl_1: {
            ans: ['Cylinder', 'circular cylinder'], faces: 3, edges: 2, vertices: 0,
            svg: `<svg viewBox="0 0 170 126" width="160" height="120"><rect x="20" y="44" width="130" height="38" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="85" cy="25" r="19" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="85" cy="101" r="19" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cyl_2: {
            ans: ['Cylinder', 'circular cylinder'], faces: 3, edges: 2, vertices: 0,
            svg: `<svg viewBox="0 0 160 124" width="152" height="118"><rect x="58" y="12" width="44" height="100" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="38" cy="62" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="122" cy="62" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cyl_3: {
            ans: ['Cylinder', 'circular cylinder'], faces: 3, edges: 2, vertices: 0,
            svg: `<svg viewBox="0 0 170 126" width="160" height="120"><rect x="20" y="44" width="130" height="38" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="48" cy="25" r="19" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="122" cy="101" r="19" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cyl_4: {
            ans: ['Cylinder', 'circular cylinder'], faces: 3, edges: 2, vertices: 0,
            svg: `<svg viewBox="0 0 160 124" width="152" height="118"><rect x="58" y="12" width="44" height="100" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="38" cy="34" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="122" cy="90" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cone_1: {
            ans: ['Cone', 'circular cone'], faces: 2, edges: 1, vertices: 1,
            svg: `<svg viewBox="0 0 160 124" width="152" height="118"><path d="M80 12 L26 76 A78 78 0 0 0 134 76 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="80" cy="101" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cone_2: {
            ans: ['Cone', 'circular cone'], faces: 2, edges: 1, vertices: 1,
            svg: `<svg viewBox="0 0 160 124" width="152" height="118"><path d="M22 62 L92 22 A76 76 0 0 1 92 102 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="124" cy="62" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          pprism_1: {
            ans: ['Pentagonal prism', 'pentagonal-based prism'], faces: 7, edges: 15, vertices: 10, tri: 0, rect: 5,
            svg: `<svg viewBox="0 0 190 128" width="180" height="120"><g fill="#fff" stroke="#111" stroke-width="1.3"><rect x="20" y="46" width="30" height="36"/><rect x="50" y="46" width="30" height="36"/><rect x="80" y="46" width="30" height="36"/><rect x="110" y="46" width="30" height="36"/><rect x="140" y="46" width="30" height="36"/><polygon points="80,46 110,46 119,24 95,8 71,24"/><polygon points="80,82 110,82 119,104 95,120 71,104"/></g></svg>`,
          },
          hprism_1: {
            ans: ['Hexagonal prism', 'hexagonal-based prism'], faces: 8, edges: 18, vertices: 12, tri: 0, rect: 6,
            svg: `<svg viewBox="0 0 200 128" width="188" height="120"><g fill="#fff" stroke="#111" stroke-width="1.3"><rect x="16" y="46" width="28" height="36"/><rect x="44" y="46" width="28" height="36"/><rect x="72" y="46" width="28" height="36"/><rect x="100" y="46" width="28" height="36"/><rect x="128" y="46" width="28" height="36"/><rect x="156" y="46" width="28" height="36"/><polygon points="72,46 100,46 112,28 100,10 72,10 60,28"/><polygon points="72,82 100,82 112,100 100,118 72,118 60,100"/></g></svg>`,
          },
          ppyr_1: {
            ans: ['Pentagonal-based pyramid', 'Pentagonal pyramid', 'pentagonal based pyramid'], faces: 6, edges: 10, vertices: 6, tri: 5, rect: 0,
            svg: `<svg viewBox="0 0 156 146" width="148" height="138"><g fill="#fff" stroke="#111" stroke-width="1.3"><polygon points="78,44 106,64 95,96 61,96 50,64"/><polygon points="78,44 106,64 116,28"/><polygon points="106,64 95,96 136,92"/><polygon points="95,96 61,96 78,136"/><polygon points="61,96 50,64 20,92"/><polygon points="50,64 78,44 40,28"/></g></svg>`,
          },
          hpyr_1: {
            ans: ['Hexagonal-based pyramid', 'Hexagonal pyramid', 'hexagonal based pyramid'], faces: 7, edges: 12, vertices: 7, tri: 6, rect: 0,
            svg: `<svg viewBox="0 0 160 152" width="150" height="142"><g fill="#fff" stroke="#111" stroke-width="1.3"><polygon points="64,48 96,48 112,76 96,104 64,104 48,76"/><polygon points="64,48 96,48 80,14"/><polygon points="96,48 112,76 138,44"/><polygon points="112,76 96,104 138,108"/><polygon points="96,104 64,104 80,138"/><polygon points="64,104 48,76 22,108"/><polygon points="48,76 64,48 22,44"/></g></svg>`,
          },
        };
        const numWords = { 0: 'zero', 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve', 15: 'fifteen', 18: 'eighteen' };
        if (mode === 'opp') {
          const svg = buildCubeSvg(kind, labels);
          const oppIdx = cubeCells[kind].opp[targetIdx];
          const tLbl = labels[targetIdx], oLbl = labels[oppIdx];
          return {
            promptHtml: '<p class="q-text">A net of a cube is shown below.</p>',
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">When this net is folded into a cube, which face is OPPOSITE face <b>${tLbl}</b>?</p>`,
            answer: [oLbl, `face ${oLbl}`],
            solutionHtml: `<b>Answer: ${oLbl}</b> — When folded into a cube, face <b>${oLbl}</b> lies directly opposite face <b>${tLbl}</b>.`,
          };
        }
        const item = defs[kind];
        if (!mode || mode === 'name') {
          return {
            promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the name of the solid formed when the net is folded?</p>`,
            answer: item.ans,
            solutionHtml: `<b>Answer: ${item.ans[0]}</b>.`,
          };
        }
        const numAns = (n, u) => [String(n), numWords[n], `${n} ${u}`, `${numWords[n]} ${u}`].filter(Boolean);
        if (mode === 'faces') {
          return {
            promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many faces will the solid formed by this net have?</p>`,
            answer: numAns(item.faces, 'faces'),
            solutionHtml: `<b>Answer: ${item.faces}</b> — Folding this net forms a ${item.ans[0].toLowerCase()} with <b>${item.faces} faces</b>.`,
          };
        }
        if (mode === 'edges') {
          return {
            promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many edges will the solid formed by this net have?</p>`,
            answer: numAns(item.edges, 'edges'),
            solutionHtml: `<b>Answer: ${item.edges}</b> — Folding this net forms a ${item.ans[0].toLowerCase()} with <b>${item.edges} edges</b>.`,
          };
        }
        if (mode === 'vertices') {
          return {
            promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many vertices will the solid formed by this net have?</p>`,
            answer: numAns(item.vertices, 'vertices'),
            solutionHtml: `<b>Answer: ${item.vertices}</b> — Folding this net forms a ${item.ans[0].toLowerCase()} with <b>${item.vertices} vertices</b>.`,
          };
        }
        if (mode === 'tri_faces') {
          return {
            promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
            diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many triangular faces will the solid formed by this net have?</p>`,
            answer: numAns(item.tri, 'triangular faces'),
            solutionHtml: `<b>Answer: ${item.tri}</b> — The net shows <b>${item.tri}</b> triangular faces.`,
          };
        }
        // mode === 'rect_faces'
        return {
          promptHtml: '<p class="q-text">A net of a solid is shown below.</p>',
          diagramHtml: `${item.svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many rectangular faces will the solid formed by this net have?</p>`,
          answer: numAns(item.rect, 'rectangular faces'),
          solutionHtml: `<b>Answer: ${item.rect}</b> — The net shows <b>${item.rect}</b> rectangular face${item.rect === 1 ? '' : 's'}.`,
        };
      },
    },

    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [122, 124],
      variants: [
        // [A, B, C, D, E, F, G, H] clockwise starting top-left corner, midpoints at B, D, F, H
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], // Original: midlines BF, HD
        ['P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W'],
        ['J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R'],
        ['M', 'N', 'P', 'Q', 'R', 'S', 'T', 'U'],
        ['A', 'M', 'B', 'N', 'C', 'P', 'D', 'Q'],
        ['E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'],
        ['W', 'X', 'Y', 'Z', 'A', 'B', 'C', 'D'],
        ['K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S'],
        ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'J'],
        ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'],
        ['D', 'E', 'F', 'G', 'H', 'J', 'K', 'L'],
        ['F', 'G', 'H', 'J', 'K', 'L', 'M', 'N'],
        ['G', 'H', 'J', 'K', 'L', 'M', 'N', 'P'],
        ['H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q'],
        ['L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T'],
        ['N', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'vrect'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'rhombus'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'isotrap'],
        ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'kite'],
        ['A', 'D', 'G', 'K', 'N', 'R', 'U', 'X', 'vrect'],
        ['A', 'D', 'G', 'K', 'N', 'R', 'U', 'X', 'rhombus'],
        ['A', 'D', 'G', 'K', 'N', 'R', 'U', 'X', 'isotrap'],
        ['A', 'D', 'G', 'K', 'N', 'R', 'U', 'X', 'kite'],
        ['A', 'D', 'G', 'K', 'N', 'R', 'U', 'X'],
        ['A', 'F', 'L', 'R', 'W', 'B', 'G', 'M', 'vrect'],
        ['A', 'F', 'L', 'R', 'W', 'B', 'G', 'M', 'rhombus'],
        ['A', 'F', 'L', 'R', 'W', 'B', 'G', 'M', 'isotrap'],
        ['A', 'F', 'L', 'R', 'W', 'B', 'G', 'M', 'kite'],
        ['A', 'F', 'L', 'R', 'W', 'B', 'G', 'M'],
        ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'vrect'],
        ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'rhombus'],
        ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'isotrap'],
        ['B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'kite'],
        ['B', 'E', 'H', 'L', 'P', 'S', 'V', 'Y', 'vrect'],
        ['B', 'E', 'H', 'L', 'P', 'S', 'V', 'Y', 'rhombus'],
        ['B', 'E', 'H', 'L', 'P', 'S', 'V', 'Y', 'isotrap'],
        ['B', 'E', 'H', 'L', 'P', 'S', 'V', 'Y', 'kite'],
        ['B', 'E', 'H', 'L', 'P', 'S', 'V', 'Y'],
        ['B', 'G', 'M', 'S', 'X', 'C', 'H', 'N', 'vrect'],
        ['B', 'G', 'M', 'S', 'X', 'C', 'H', 'N', 'rhombus'],
        ['B', 'G', 'M', 'S', 'X', 'C', 'H', 'N', 'isotrap'],
        ['B', 'G', 'M', 'S', 'X', 'C', 'H', 'N', 'kite'],
        ['B', 'G', 'M', 'S', 'X', 'C', 'H', 'N'],
        ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'vrect'],
        ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'rhombus'],
        ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'isotrap'],
        ['C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'kite'],
        ['C', 'F', 'J', 'M', 'Q', 'T', 'W', 'Z', 'vrect'],
        ['C', 'F', 'J', 'M', 'Q', 'T', 'W', 'Z', 'rhombus'],
        ['C', 'F', 'J', 'M', 'Q', 'T', 'W', 'Z', 'isotrap'],
        ['C', 'F', 'J', 'M', 'Q', 'T', 'W', 'Z', 'kite'],
        ['C', 'F', 'J', 'M', 'Q', 'T', 'W', 'Z'],
        ['C', 'H', 'N', 'T', 'Y', 'D', 'J', 'P', 'vrect'],
        ['C', 'H', 'N', 'T', 'Y', 'D', 'J', 'P', 'rhombus'],
        ['C', 'H', 'N', 'T', 'Y', 'D', 'J', 'P', 'isotrap'],
        ['C', 'H', 'N', 'T', 'Y', 'D', 'J', 'P', 'kite'],
        ['C', 'H', 'N', 'T', 'Y', 'D', 'J', 'P'],
        ['D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'vrect'],
        ['D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'rhombus'],
        ['D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'isotrap'],
      ],
      render([A, B, C, D, E, F, G, H, shape]) {
        const pairAns = (p1, p2) => [
          `${p1}${p2}`, `${p2}${p1}`, `line ${p1}${p2}`, `line ${p2}${p1}`, `${p1}-${p2}`, `${p2}-${p1}`,
        ];
        if (!shape) {
          const svg = `<svg viewBox="0 0 210 120" width="198" height="114" aria-label="Rectangle with lines">
            <rect x="28" y="24" width="154" height="72" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="105" y1="24" x2="105" y2="96" stroke="#111" stroke-width="1.2"/>
            <line x1="28" y1="60" x2="182" y2="60" stroke="#111" stroke-width="1.2"/>
            <line x1="28" y1="24" x2="182" y2="96" stroke="#111" stroke-width="1.2"/>
            <line x1="28" y1="96" x2="182" y2="24" stroke="#111" stroke-width="1.2"/>
            <g font-family="Times New Roman, serif" font-size="13.5" font-weight="700" text-anchor="middle">
              <text x="19" y="22">${A}</text><text x="105" y="17">${B}</text><text x="191" y="22">${C}</text>
              <text x="194" y="65">${D}</text><text x="191" y="109">${E}</text><text x="105" y="112">${F}</text>
              <text x="19" y="109">${G}</text><text x="16" y="65">${H}</text>
            </g>
          </svg>`;
          const ans = [
            `${B}${F}`, `${F}${B}`, `${H}${D}`, `${D}${H}`,
            `line ${B}${F}`, `line ${F}${B}`, `line ${H}${D}`, `line ${D}${H}`,
            `${B}-${F}`, `${H}-${D}`,
          ];
          return {
            promptHtml: `<p class="q-text">The diagram below is a rectangle. The points ${B}, ${D}, ${F} and ${H} are midpoints of its sides.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Name ONE line of symmetry of the rectangle.</p>`,
            answer: ans,
            solutionHtml: `<b>Answer: ${B}${F} (or ${H}${D})</b> — A rectangle has 2 lines of symmetry joining opposite midpoints: <b>${B}${F}</b> and <b>${H}${D}</b>. (Diagonals ${A}${E} and ${C}${G} are NOT lines of symmetry of a non-square rectangle.)`,
          };
        }
        if (shape === 'vrect') {
          const svg = `<svg viewBox="0 0 156 160" width="148" height="150" aria-label="Vertical rectangle with lines">
            <rect x="38" y="20" width="80" height="120" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="78" y1="20" x2="78" y2="140" stroke="#111" stroke-width="1.2"/>
            <line x1="38" y1="80" x2="118" y2="80" stroke="#111" stroke-width="1.2"/>
            <line x1="38" y1="20" x2="118" y2="140" stroke="#111" stroke-width="1.2"/>
            <line x1="38" y1="140" x2="118" y2="20" stroke="#111" stroke-width="1.2"/>
            <g font-family="Times New Roman, serif" font-size="13.5" font-weight="700" text-anchor="middle">
              <text x="28" y="18">${A}</text><text x="78" y="14">${B}</text><text x="128" y="18">${C}</text>
              <text x="130" y="84">${D}</text><text x="128" y="152">${E}</text><text x="78" y="155">${F}</text>
              <text x="28" y="152">${G}</text><text x="26" y="84">${H}</text>
            </g>
          </svg>`;
          return {
            promptHtml: `<p class="q-text">The diagram below is a rectangle. The points ${B}, ${D}, ${F} and ${H} are midpoints of its sides.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Name ONE line of symmetry of the rectangle.</p>`,
            answer: [...pairAns(B, F), ...pairAns(H, D)],
            solutionHtml: `<b>Answer: ${B}${F} (or ${H}${D})</b> — The 2 lines of symmetry of a rectangle join opposite midpoints: <b>${B}${F}</b> and <b>${H}${D}</b>.`,
          };
        }
        if (shape === 'rhombus') {
          const svg = `<svg viewBox="0 0 210 132" width="198" height="124" aria-label="Rhombus with lines">
            <polygon points="105,18 182,66 105,114 28,66" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="105" y1="18" x2="105" y2="114" stroke="#111" stroke-width="1.2"/>
            <line x1="28" y1="66" x2="182" y2="66" stroke="#111" stroke-width="1.2"/>
            <line x1="143.5" y1="42" x2="66.5" y2="90" stroke="#111" stroke-width="1.1"/>
            <line x1="66.5" y1="42" x2="143.5" y2="90" stroke="#111" stroke-width="1.1"/>
            <g font-family="Times New Roman, serif" font-size="13.5" font-weight="700" text-anchor="middle">
              <text x="105" y="13">${A}</text><text x="154" y="38">${B}</text><text x="194" y="70">${C}</text>
              <text x="154" y="102">${D}</text><text x="105" y="128">${E}</text><text x="56" y="102">${F}</text>
              <text x="16" y="70">${G}</text><text x="56" y="38">${H}</text>
            </g>
          </svg>`;
          return {
            promptHtml: `<p class="q-text">The diagram below is a rhombus. The points ${B}, ${D}, ${F} and ${H} are midpoints of its sides.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Name ONE line of symmetry of the rhombus.</p>`,
            answer: [...pairAns(A, E), ...pairAns(C, G)],
            solutionHtml: `<b>Answer: ${A}${E} (or ${C}${G})</b> — A rhombus has 2 lines of symmetry along its diagonals: <b>${A}${E}</b> and <b>${C}${G}</b>.`,
          };
        }
        if (shape === 'isotrap') {
          const svg = `<svg viewBox="0 0 210 124" width="198" height="118" aria-label="Isosceles trapezium with lines">
            <polygon points="58,24 152,24 184,98 26,98" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="105" y1="24" x2="105" y2="98" stroke="#111" stroke-width="1.2"/>
            <line x1="42" y1="61" x2="168" y2="61" stroke="#111" stroke-width="1.1"/>
            <line x1="58" y1="24" x2="184" y2="98" stroke="#111" stroke-width="1.1"/>
            <line x1="152" y1="24" x2="26" y2="98" stroke="#111" stroke-width="1.1"/>
            <g font-family="Times New Roman, serif" font-size="13.5" font-weight="700" text-anchor="middle">
              <text x="52" y="18">${A}</text><text x="105" y="17">${B}</text><text x="158" y="18">${C}</text>
              <text x="180" y="64">${D}</text><text x="192" y="111">${E}</text><text x="105" y="114">${F}</text>
              <text x="18" y="111">${G}</text><text x="30" y="64">${H}</text>
            </g>
          </svg>`;
          return {
            promptHtml: `<p class="q-text">The diagram below is an isosceles trapezium. The points ${B}, ${D}, ${F} and ${H} are midpoints of its sides.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Name the line of symmetry of the isosceles trapezium.</p>`,
            answer: pairAns(B, F),
            solutionHtml: `<b>Answer: ${B}${F}</b> — An isosceles trapezium has exactly 1 line of symmetry joining the midpoints of its parallel sides: <b>${B}${F}</b>.`,
          };
        }
        // shape === 'kite'
        const svg = `<svg viewBox="0 0 180 144" width="170" height="136" aria-label="Kite with lines">
          <polygon points="90,16 146,56 90,128 34,56" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="90" y1="16" x2="90" y2="128" stroke="#111" stroke-width="1.2"/>
          <line x1="34" y1="56" x2="146" y2="56" stroke="#111" stroke-width="1.1"/>
          <line x1="118" y1="36" x2="62" y2="92" stroke="#111" stroke-width="1.1"/>
          <line x1="62" y1="36" x2="118" y2="92" stroke="#111" stroke-width="1.1"/>
          <g font-family="Times New Roman, serif" font-size="13.5" font-weight="700" text-anchor="middle">
            <text x="90" y="12">${A}</text><text x="128" y="34">${B}</text><text x="158" y="60">${C}</text>
            <text x="128" y="98">${D}</text><text x="90" y="141">${E}</text><text x="52" y="98">${F}</text>
            <text x="22" y="60">${G}</text><text x="52" y="34">${H}</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below is a kite. The points ${B}, ${D}, ${F} and ${H} are midpoints of its sides.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Name the line of symmetry of the kite.</p>`,
          answer: pairAns(A, E),
          solutionHtml: `<b>Answer: ${A}${E}</b> — A kite has 1 line of symmetry along its main diagonal joining the vertices between equal adjacent sides: <b>${A}${E}</b>.`,
        };
      },
    },

    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'marbles',
      syllabusObj: [180],
      variants: [
        // [names, vals (null for missing), total]
        [['Sam', 'Tim', 'Sid', 'Roy'], [6, null, 11, 8], 30],   // Original: Tim = 5
        [['Sam', 'Tim', 'Sid', 'Roy'], [8, null, 10, 6], 32],   // 8
        [['Ben', 'Leo', 'Max', 'Ray'], [5, 9, null, 7], 28],    // 7
        [['Ian', 'Jon', 'Dan', 'Zac'], [10, null, 7, 9], 35],   // 9
        [['Sam', 'Tim', 'Sid', 'Roy'], [7, null, 12, 5], 30],   // 6
        [['Ali', 'Ken', 'Raj', 'Tom'], [9, 6, null, 8], 34],    // 11
        [['Jay', 'Ned', 'Bob', 'Eli'], [4, null, 11, 9], 32],   // 8
        [['Sam', 'Tim', 'Sid', 'Roy'], [11, null, 9, 6], 36],   // 10
        [['Leo', 'Max', 'Sid', 'Roy'], [6, 8, null, 10], 31],   // 7
        [['Ben', 'Tim', 'Jon', 'Ray'], [5, null, 12, 9], 30],   // 4
        [['Ian', 'Dan', 'Raj', 'Tom'], [7, 11, 6, null], 33],   // 9
        [['Sam', 'Tim', 'Sid', 'Roy'], [9, null, 8, 7], 35],    // 11
        [['Ali', 'Ken', 'Max', 'Zac'], [10, null, 5, 8], 30],   // 7
        [['Jay', 'Bob', 'Eli', 'Ned'], [8, 12, null, 6], 31],   // 5
        [['Ben', 'Leo', 'Sid', 'Roy'], [6, null, 10, 11], 36],  // 9
        [['Sam', 'Tim', 'Sid', 'Roy'], [4, null, 9, 11], 30],   // 6
        [['Sam', 'Tim', 'Sid', 'Roy'], [null, 8, 12, 9], 37],
        [['Ben', 'Leo', 'Max', 'Ray'], [10, null, 8, 4], 31],
        [['Ian', 'Jon', 'Dan', 'Zac'], [3, 5, null, 12], 25],
        [['Ali', 'Ken', 'Raj', 'Tom'], [10, 9, 6, null], 30],
        [['Jay', 'Ned', 'Bob', 'Eli'], [null, 11, 11, 11], 37],
        [['Cal', 'Gus', 'Hal', 'Jed'], [7, null, 11, 3], 26],
        [['Kip', 'Lou', 'Mac', 'Oll'], [10, 12, null, 4], 37],
        [['Pat', 'Rex', 'Stu', 'Ted'], [6, 9, 3, null], 23],
        [['Vic', 'Wes', 'Art', 'Dev'], [null, 10, 5, 8], 31],
        [['Sam', 'Tim', 'Sid', 'Roy'], [3, null, 8, 9], 28],
        [['Ben', 'Leo', 'Max', 'Ray'], [10, 11, null, 5], 37],
        [['Ian', 'Jon', 'Dan', 'Zac'], [11, 7, 12, null], 34],
        [['Ali', 'Ken', 'Raj', 'Tom'], [null, 5, 3, 7], 26],
        [['Jay', 'Ned', 'Bob', 'Eli'], [3, null, 12, 5], 24],
        [['Cal', 'Gus', 'Hal', 'Jed'], [6, 9, null, 8], 33],
        [['Kip', 'Lou', 'Mac', 'Oll'], [11, 9, 9, null], 32],
        [['Pat', 'Rex', 'Stu', 'Ted'], [null, 3, 12, 12], 32],
        [['Vic', 'Wes', 'Art', 'Dev'], [5, null, 5, 7], 28],
        [['Sam', 'Tim', 'Sid', 'Roy'], [3, 3, null, 6], 16],
        [['Ben', 'Leo', 'Max', 'Ray'], [8, 12, 7, null], 33],
        [['Ian', 'Jon', 'Dan', 'Zac'], [null, 9, 7, 3], 25],
        [['Ali', 'Ken', 'Raj', 'Tom'], [10, null, 11, 4], 32],
        [['Jay', 'Ned', 'Bob', 'Eli'], [9, 8, null, 9], 36],
        [['Cal', 'Gus', 'Hal', 'Jed'], [7, 7, 5, null], 22],
        [['Kip', 'Lou', 'Mac', 'Oll'], [null, 8, 5, 12], 31],
        [['Pat', 'Rex', 'Stu', 'Ted'], [11, null, 3, 12], 34],
        [['Vic', 'Wes', 'Art', 'Dev'], [8, 8, null, 3], 23],
        [['Sam', 'Tim', 'Sid', 'Roy'], [11, 9, 7, null], 37],
        [['Ben', 'Leo', 'Max', 'Ray'], [null, 11, 6, 4], 30],
        [['Ian', 'Jon', 'Dan', 'Zac'], [7, null, 12, 6], 28],
        [['Ali', 'Ken', 'Raj', 'Tom'], [10, 8, null, 3], 24],
        [['Jay', 'Ned', 'Bob', 'Eli'], [8, 7, 12, null], 30],
        [['Cal', 'Gus', 'Hal', 'Jed'], [null, 12, 9, 9], 42],
        [['Kip', 'Lou', 'Mac', 'Oll'], [8, null, 8, 5], 28],
        [['Pat', 'Rex', 'Stu', 'Ted'], [5, 3, null, 12], 26],
        [['Vic', 'Wes', 'Art', 'Dev'], [9, 5, 10, null], 29],
        [['Sam', 'Tim', 'Sid', 'Roy'], [null, 11, 5, 3], 29],
        [['Ben', 'Leo', 'Max', 'Ray'], [8, null, 9, 5], 32],
        [['Ian', 'Jon', 'Dan', 'Zac'], [10, 12, null, 3], 29],
        [['Ali', 'Ken', 'Raj', 'Tom'], [5, 4, 7, null], 21],
        [['Jay', 'Ned', 'Bob', 'Eli'], [null, 5, 3, 4], 22],
        [['Cal', 'Gus', 'Hal', 'Jed'], [6, null, 11, 3], 23],
        [['Kip', 'Lou', 'Mac', 'Oll'], [11, 3, null, 4], 28],
        [['Pat', 'Rex', 'Stu', 'Ted'], [10, 6, 6, null], 30],
        [['Vic', 'Wes', 'Art', 'Dev'], [null, 9, 10, 9], 35],
      ],
      render([names, vals, total]) {
        const missIdx = vals.indexOf(null);
        const knownSum = vals.reduce((a, b) => a + (b || 0), 0);
        const ans = total - knownSum;
        const ox = 46, oy = 18, gw = 224, gh = 120, yMax = 12;
        let grid = '';
        for (let v = 2; v <= yMax; v += 2) {
          const y = oy + gh - (v / yMax) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#444" stroke-width="0.8"/>`;
          grid += `<text x="${ox - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
        }
        const slot = gw / 4, bw = 34;
        const bars = names.map((nm, i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const v = vals[i];
          const bar = v !== null
            ? `<rect x="${x.toFixed(1)}" y="${(oy + gh - (v / yMax) * gh).toFixed(1)}" width="${bw}" height="${((v / yMax) * gh).toFixed(1)}" fill="url(#q19-h)" stroke="#111" stroke-width="1.3"/>`
            : '';
          return `${bar}<text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${nm}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 290 172" width="278" height="164" aria-label="Incomplete bar graph">
          <defs><pattern id="q19-h" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#222" stroke-width="1.3"/></pattern></defs>
          ${grid}
          <line x1="${ox}" y1="${oy - 10}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.4"/>
          <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.4"/>
          ${bars}
          <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Number of marbles</text>
          <text x="${ox + gw / 2}" y="${oy + gh + 32}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Boy</text>
        </svg>`;
        const shownList = names.map((nm, i) => (vals[i] !== null ? `${nm} (${vals[i]})` : null)).filter(Boolean).join(' + ');
        return {
          promptHtml: '<p class="q-text">The incomplete bar graph shows the number of marbles owned by 3 of 4 boys in a club.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Together the 4 boys owned ${total} marbles. How many marbles did ${names[missIdx]} own?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marbles</b> — Known marbles: ${shownList} = ${knownSum}. ${names[missIdx]} = ${total} &minus; ${knownSum} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [[3, 1, 4, 6, 4, 2, 4, 1, 3]],       // Original: mode = 4
        [[2, 5, 3, 2, 6, 1, 2, 4, 5]],       // 2
        [[5, 2, 5, 1, 3, 5, 4, 2, 6]],       // 5
        [[1, 3, 2, 3, 5, 3, 4, 1, 6]],       // 3
        [[6, 4, 2, 6, 1, 3, 6, 2, 5]],       // 6
        [[2, 1, 4, 1, 5, 1, 3, 2, 6]],       // 1
        [[4, 7, 2, 7, 5, 3, 7, 4, 1]],       // 7
        [[3, 2, 5, 4, 2, 6, 2, 3, 1]],       // 2
        [[5, 3, 4, 3, 6, 2, 3, 5, 1]],       // 3
        [[1, 4, 6, 4, 2, 5, 4, 1, 3]],       // 4
        [[6, 3, 5, 5, 2, 1, 5, 6, 4]],       // 5
        [[2, 6, 1, 6, 3, 4, 6, 2, 5]],       // 6
        [[0, 2, 3, 0, 4, 1, 0, 2, 5]],       // 0
        [[4, 1, 3, 1, 5, 2, 1, 4, 6]],       // 1
        [[3, 5, 2, 4, 5, 1, 5, 3, 2]],       // 5
        [[2, 4, 3, 4, 1, 6, 4, 2, 5]],       // 4
        [[0, 7, 0, 3, 6, 1, 0, 7]],
        [[7, 1, 2, 7, 8, 1, 6, 4, 1]],
        [[6, 2, 8, 7, 2, 2, 0, 3, 2, 7]],
        [[6, 3, 2, 3, 3, 8, 3, 2, 2, 6, 5]],
        [[4, 2, 0, 5, 4, 2, 4, 8]],
        [[6, 5, 4, 5, 5, 0, 1, 1, 0]],
        [[1, 6, 7, 6, 8, 0, 0, 6, 6, 0]],
        [[2, 7, 6, 1, 7, 8, 7, 5, 7, 1, 2]],
        [[2, 0, 8, 2, 7, 8, 0, 8]],
        [[2, 3, 1, 0, 4, 7, 3, 0, 0]],
        [[1, 1, 4, 5, 3, 4, 0, 1, 8, 1]],
        [[8, 3, 0, 8, 1, 3, 2, 2, 2, 2, 7]],
        [[2, 3, 7, 6, 8, 3, 1, 3]],
        [[2, 2, 4, 4, 0, 8, 4, 3, 3]],
        [[1, 3, 6, 5, 5, 0, 5, 3, 8, 5]],
        [[6, 7, 6, 6, 5, 3, 4, 6, 3, 1, 3]],
        [[7, 7, 8, 0, 1, 7, 5, 6]],
        [[6, 8, 8, 4, 3, 8, 5, 5, 3]],
        [[2, 0, 7, 1, 3, 0, 5, 3, 0, 0]],
        [[8, 4, 1, 2, 1, 7, 4, 1, 1, 5, 6]],
        [[6, 2, 6, 2, 2, 7, 3, 5]],
        [[3, 3, 7, 8, 5, 8, 4, 1, 3]],
        [[6, 7, 4, 4, 1, 7, 4, 4, 1, 2]],
        [[8, 1, 7, 5, 1, 6, 4, 1, 5, 5, 5]],
        [[4, 6, 6, 1, 1, 6, 8, 3]],
        [[8, 5, 7, 7, 2, 5, 4, 0, 7]],
        [[8, 6, 4, 3, 8, 3, 8, 1, 2, 8]],
        [[0, 0, 7, 5, 0, 1, 0, 8, 8, 7, 2]],
        [[5, 7, 5, 1, 1, 8, 8, 1]],
        [[3, 6, 2, 1, 2, 7, 3, 2, 8]],
        [[0, 4, 8, 3, 4, 3, 8, 3, 1, 3]],
        [[4, 2, 4, 4, 2, 1, 6, 3, 5, 4, 2]],
        [[1, 6, 1, 5, 5, 4, 4, 5]],
        [[1, 4, 6, 0, 6, 5, 2, 6, 2]],
        [[8, 7, 8, 6, 5, 7, 7, 7, 6, 6]],
        [[0, 0, 3, 8, 6, 0, 3, 3, 8, 8, 8]],
        [[6, 2, 0, 0, 3, 4, 0, 8]],
        [[3, 0, 4, 0, 5, 8, 1, 1, 1]],
        [[1, 2, 2, 6, 4, 6, 2, 1, 2, 7]],
        [[7, 8, 3, 3, 1, 4, 6, 3, 8, 6, 3]],
        [[1, 4, 6, 4, 4, 7, 3, 3]],
        [[7, 7, 5, 5, 1, 8, 5, 6, 1]],
        [[2, 2, 7, 6, 8, 1, 6, 6, 7, 6]],
        [[7, 6, 1, 0, 7, 3, 7, 8, 4, 7, 8]],
        [[2, 5, 8, 1, 1, 8, 8, 6]],
      ],
      render([arr]) {
        const freq = {};
        arr.forEach((x) => { freq[x] = (freq[x] || 0) + 1; });
        const best = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
        const ans = Number(best[0]);
        return {
          promptHtml: `<p class="q-text">A bowler obtained the following number of wickets in ${arr.length} matches:</p>
            <p class="q-text" style="text-align:center;font-size:16px;">${arr.join(', ')}</p>
            <p class="q-text">What is the MODAL number of wickets?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The number <b>${ans}</b> occurs most frequently (${best[1]} times).`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40, 2 or 3 marks each) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [60, 'Eighteen', 18], [50, 'Fifteen', 15], [40, 'Twelve', 12], [80, 'Twenty', 20],
        [50, 'Twenty-two', 22], [60, 'Twenty-four', 24], [80, 'Thirty-two', 32], [40, 'Sixteen', 16],
        [25, 'Nine', 9], [100, 'Thirty-five', 35], [60, 'Twelve', 12], [80, 'Twelve', 12],
        [40, 'Eighteen', 18], [50, 'Nineteen', 19], [20, 'Seven', 7], [60, 'Twenty-seven', 27],
        [20, 'Three', 3],
        [25, 'Four', 4],
        [40, 'Six', 6],
        [50, 'Eight', 8],
        [60, 'Nine', 9],
        [75, 'Twelve', 12],
        [100, 'Fifteen', 15],
        [120, 'Eighteen', 18],
        [150, 'Twenty-four', 24],
        [200, 'Thirty', 30],
        [20, 'Four', 4],
        [25, 'Five', 5],
        [40, 'Eight', 8],
        [50, 'Nine', 9],
        [75, 'Fifteen', 15],
        [80, 'Sixteen', 16],
        [100, 'Sixteen', 16],
        [120, 'Twenty-four', 24],
        [150, 'Twenty-seven', 27],
        [200, 'Thirty-two', 32],
        [20, 'Five', 5],
        [25, 'Six', 6],
        [40, 'Ten', 10],
        [50, 'Ten', 10],
        [60, 'Fifteen', 15],
        [75, 'Eighteen', 18],
        [100, 'Seventeen', 17],
        [120, 'Thirty', 30],
        [150, 'Thirty', 30],
        [200, 'Thirty-four', 34],
        [20, 'Six', 6],
        [25, 'Seven', 7],
        [50, 'Eleven', 11],
        [75, 'Twenty-one', 21],
        [80, 'Twenty-four', 24],
        [100, 'Eighteen', 18],
        [120, 'Thirty-six', 36],
        [150, 'Thirty-three', 33],
        [200, 'Thirty-six', 36],
        [25, 'Eight', 8],
        [40, 'Fourteen', 14],
        [50, 'Twelve', 12],
        [60, 'Twenty-one', 21],
        [75, 'Twenty-four', 24],
        [80, 'Twenty-eight', 28],
      ],
      render([tot, chocWord, choc]) {
        const notChoc = tot - choc, ans = Math.round((notChoc / tot) * 100);
        return {
          promptHtml: `<p class="q-text">There are ${tot} donuts in a glass case. ${chocWord} of them are chocolate coated. What percentage of donuts is NOT chocolate coated?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Not chocolate coated = ${tot} &minus; ${choc} = ${notChoc}. Percentage = (${notChoc} &divide; ${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'students',
      syllabusObj: [89, 94],
      variants: [
        [75, 32], [80, 35], [85, 40], [75, 28],
        [90, 30], [80, 25], [60, 30], [70, 40],
        [75, 36], [85, 20], [90, 40], [80, 45],
        [65, 20], [75, 44], [60, 35], [80, 30],
        [50, 20],
        [60, 20],
        [70, 20],
        [80, 20],
        [90, 20],
        [60, 25],
        [50, 30],
        [70, 30],
        [55, 40],
        [65, 40],
        [75, 40],
        [95, 40],
        [60, 50],
        [80, 50],
        [60, 55],
        [50, 60],
        [60, 60],
        [70, 60],
        [80, 60],
        [90, 60],
        [25, 24],
        [75, 24],
        [50, 28],
        [25, 32],
        [50, 36],
        [25, 44],
        [50, 48],
        [25, 52],
        [75, 52],
        [50, 56],
        [55, 20],
        [60, 40],
        [80, 40],
        [55, 60],
        [85, 60],
        [75, 20],
        [95, 20],
        [50, 40],
        [60, 45],
        [50, 50],
        [70, 50],
        [90, 50],
        [80, 55],
        [65, 60],
        [75, 60],
      ],
      render([pct, cls]) {
        const absPct = 100 - pct, ans = Math.round((absPct / 100) * cls);
        return {
          promptHtml: `<p class="q-text">If ${pct}% of a class of ${cls} students are present, how many students are absent from the class?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — Absent = 100% &minus; ${pct}% = ${absPct}%. ${absPct}% of ${cls} = <b>${ans} students</b>.`,
        };
      },
    },

    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'n1', label: '1st (in order shown)' },
        { key: 'n2', label: '2nd' },
        { key: 'n3', label: '3rd' },
      ],
      syllabusObj: [57, 69],
      variants: [
        // 4 mixed numbers [w, n, d], plus index of outlier (0..3)
        [[[3, 1, 2], [1, 1, 8], [2, 7, 12], [4, 3, 8]], 2],     // Original: 3 1/2, 1 1/8, 4 3/8 => 9
        [[[2, 1, 4], [3, 5, 12], [1, 1, 2], [5, 1, 4]], 1],     // 2 1/4, 1 1/2, 5 1/4 => 9
        [[[1, 3, 10], [4, 1, 2], [2, 1, 5], [3, 5, 6]], 3],     // 1 3/10, 4 1/2, 2 1/5 => 8
        [[[5, 2, 9], [2, 1, 3], [3, 1, 6], [1, 1, 2]], 0],      // 2 1/3, 3 1/6, 1 1/2 => 7
        [[[2, 1, 6], [4, 5, 12], [3, 7, 8], [1, 5, 12]], 2],    // 2 1/6, 4 5/12, 1 5/12 => 8
        [[[3, 3, 8], [1, 1, 4], [2, 3, 8], [4, 5, 9]], 3],      // 3 3/8, 1 1/4, 2 3/8 => 7
        [[[1, 1, 5], [2, 7, 10], [3, 1, 10], [4, 2, 7]], 3],    // 1 1/5, 2 7/10, 3 1/10 => 7
        [[[4, 2, 5], [1, 3, 8], [2, 3, 10], [3, 3, 10]], 1],    // 4 2/5, 2 3/10, 3 3/10 => 10
        [[[2, 5, 8], [3, 1, 7], [1, 1, 8], [4, 1, 4]], 1],      // 2 5/8, 1 1/8, 4 1/4 => 8
        [[[3, 1, 12], [2, 1, 4], [1, 5, 7], [4, 2, 3]], 2],     // 3 1/12, 2 1/4, 4 2/3 => 10
        [[[1, 3, 4], [2, 1, 8], [3, 1, 8], [5, 2, 9]], 3],      // 1 3/4, 2 1/8, 3 1/8 => 7
        [[[2, 1, 3], [5, 3, 8], [1, 1, 6], [3, 1, 2]], 1],      // 2 1/3, 1 1/6, 3 1/2 => 7
        [[[4, 1, 5], [1, 1, 2], [2, 3, 10], [3, 5, 11]], 3],    // 4 1/5, 1 1/2, 2 3/10 => 8
        [[[3, 5, 12], [1, 1, 3], [2, 1, 4], [4, 2, 5]], 3],     // 3 5/12, 1 1/3, 2 1/4 => 7
        [[[2, 7, 10], [3, 1, 6], [1, 1, 5], [5, 1, 10]], 1],    // 2 7/10, 1 1/5, 5 1/10 => 9
        [[[1, 5, 12], [4, 1, 4], [2, 1, 3], [3, 3, 7]], 3],     // 1 5/12, 4 1/4, 2 1/3 => 8
        [[[1, 2, 7], [3, 1, 2], [3, 1, 3], [5, 1, 6]], 0],
        [[[2, 1, 2], [4, 3, 7], [4, 1, 4], [2, 1, 4]], 1],
        [[[3, 1, 2], [5, 1, 5], [5, 4, 7], [3, 3, 10]], 2],
        [[[4, 1, 2], [2, 1, 6], [1, 1, 3], [4, 5, 7]], 3],
        [[[1, 5, 9], [3, 1, 2], [2, 1, 8], [5, 3, 8]], 0],
        [[[2, 1, 2], [4, 7, 9], [3, 1, 10], [2, 2, 5]], 1],
        [[[3, 1, 2], [5, 1, 12], [4, 5, 11], [3, 5, 12]], 2],
        [[[4, 1, 3], [2, 1, 4], [5, 5, 12], [4, 4, 9]], 3],
        [[[1, 7, 11], [3, 1, 3], [1, 1, 6], [5, 1, 2]], 0],
        [[[2, 1, 3], [4, 3, 11], [2, 2, 9], [2, 4, 9]], 1],
        [[[3, 1, 3], [5, 1, 12], [3, 5, 8], [3, 7, 12]], 2],
        [[[4, 1, 4], [2, 1, 5], [4, 11, 20], [4, 7, 8]], 3],
        [[[1, 5, 6], [3, 1, 4], [5, 3, 10], [5, 9, 20]], 0],
        [[[2, 1, 4], [4, 11, 12], [1, 3, 8], [2, 3, 8]], 1],
        [[[3, 1, 4], [5, 1, 8], [2, 7, 10], [3, 5, 8]], 2],
        [[[4, 1, 4], [2, 1, 12], [3, 2, 3], [4, 9, 10]], 3],
        [[[1, 2, 7], [3, 1, 5], [4, 3, 10], [5, 1, 2]], 0],
        [[[2, 1, 5], [4, 3, 7], [5, 1, 10], [2, 7, 10]], 1],
        [[[3, 2, 5], [5, 1, 10], [1, 4, 7], [3, 1, 2]], 2],
        [[[4, 2, 5], [2, 3, 10], [2, 3, 10], [4, 5, 7]], 3],
        [[[1, 5, 9], [3, 1, 6], [3, 1, 4], [5, 7, 12]], 0],
        [[[2, 1, 6], [4, 7, 9], [4, 5, 12], [2, 5, 12]], 1],
        [[[3, 1, 8], [5, 1, 8], [5, 5, 11], [3, 3, 4]], 2],
        [[[4, 1, 8], [2, 3, 8], [1, 1, 2], [4, 4, 9]], 3],
        [[[1, 7, 11], [3, 2, 3], [2, 1, 6], [5, 1, 6]], 0],
        [[[2, 2, 3], [4, 3, 11], [3, 1, 9], [2, 2, 9]], 1],
        [[[3, 3, 5], [5, 1, 5], [4, 5, 8], [3, 1, 5]], 2],
        [[[4, 3, 5], [2, 3, 10], [5, 1, 10], [4, 7, 8]], 3],
        [[[1, 5, 6], [3, 3, 8], [1, 3, 8], [5, 1, 4]], 0],
        [[[2, 5, 12], [4, 11, 12], [2, 1, 4], [2, 1, 3]], 1],
        [[[3, 1, 2], [5, 1, 3], [3, 7, 10], [3, 1, 6]], 2],
        [[[4, 1, 2], [2, 1, 4], [4, 1, 4], [4, 9, 10]], 3],
        [[[1, 2, 7], [3, 1, 2], [5, 1, 5], [5, 3, 10]], 0],
        [[[2, 1, 2], [4, 3, 7], [1, 1, 6], [2, 1, 3]], 1],
        [[[3, 1, 2], [5, 1, 8], [2, 4, 7], [3, 3, 8]], 2],
        [[[4, 1, 2], [2, 1, 10], [3, 2, 5], [4, 5, 7]], 3],
        [[[1, 5, 9], [3, 1, 2], [4, 1, 12], [5, 5, 12]], 0],
        [[[2, 1, 3], [4, 7, 9], [5, 1, 4], [2, 5, 12]], 1],
        [[[3, 1, 3], [5, 1, 6], [1, 5, 11], [3, 1, 2]], 2],
        [[[1, 7, 11], [3, 1, 3], [3, 1, 12], [5, 7, 12]], 0],
        [[[2, 1, 4], [4, 3, 11], [4, 1, 5], [2, 11, 20]], 1],
        [[[3, 1, 4], [5, 3, 10], [5, 5, 8], [3, 9, 20]], 2],
        [[[4, 1, 4], [2, 3, 8], [1, 3, 8], [4, 7, 8]], 3],
        [[[1, 5, 6], [3, 1, 4], [2, 1, 8], [5, 5, 8]], 0],
        [[[2, 1, 4], [4, 11, 12], [3, 1, 12], [2, 2, 3]], 1],
      ],
      render([nums, outIdx], S) {
        const chosen = nums.filter((_, i) => i !== outIdx);
        const sum = Math.round(chosen.reduce((a, [w, n, d]) => a + w + n / d, 0));
        const toAns = ([w, n, d]) => ({ str: `${w} ${n}/${d}`, dec: w + n / d });
        const cells = nums.map(([w, n, d]) => `<td style="padding:8px 14px;font-size:16px;">${S.mixed(w, n, d)}</td>`).join('');
        return {
          promptHtml: `<p class="q-text">Three mixed numbers from the set given below will produce a WHOLE number when added.</p>
            <table class="exam-table" style="width:76%;"><tr>${cells}</tr></table>
            <p class="q-text">What are the THREE numbers? (Enter them in the order shown from left to right.)</p>`,
          diagramHtml: '',
          answer: { n1: toAns(chosen[0]), n2: toAns(chosen[1]), n3: toAns(chosen[2]) },
          solutionHtml: `<b>Answer: ${chosen.map(([w, n, d]) => `${w} ${n}/${d}`).join(', ')}</b> — Their fractional parts add up to 1, giving an exact whole-number sum of <b>${sum}</b>.`,
        };
      },
    },

    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '7th term' }, { key: 'b', label: '8th term' }],
      syllabusObj: [35, 39],
      variants: [
        [1, 2], [1, 3], [2, 3], [2, 4],
        [1, 4], [2, 5], [3, 4], [3, 5],
        [1, 5], [2, 6], [3, 6], [4, 5],
        [1, 6], [2, 7], [4, 6], [3, 7],
        [1, 1],
        [1, 7],
        [1, 8],
        [1, 9],
        [1, 10],
        [2, 1],
        [2, 2],
        [2, 8],
        [2, 9],
        [2, 10],
        [3, 1],
        [3, 2],
        [3, 3],
        [3, 8],
        [3, 9],
        [3, 10],
        [4, 1],
        [4, 2],
        [4, 3],
        [4, 4],
        [4, 7],
        [4, 8],
        [4, 9],
        [4, 10],
        [5, 1],
        [5, 2],
        [5, 3],
        [5, 4],
        [5, 5],
        [5, 6],
        [5, 7],
        [5, 8],
        [5, 9],
        [5, 10],
        [6, 1],
        [6, 2],
        [6, 3],
        [6, 4],
        [6, 5],
        [6, 6],
        [6, 7],
        [6, 8],
        [6, 9],
        [6, 10],
        [7, 1],
      ],
      render([t1, t2]) {
        const seq = [t1, t2];
        for (let i = 2; i < 8; i++) seq.push(seq[i - 1] + seq[i - 2]);
        const boxes = seq.slice(0, 6).map((x) => `<td style="width:42px;">${x}</td>`).join('') + '<td style="width:42px;"></td><td style="width:42px;"></td>';
        return {
          promptHtml: `<p class="q-text">The same pattern is followed throughout in the sequence below.</p>
            <table class="exam-table" style="width:78%;"><tr>${boxes}</tr></table>
            <p class="q-text">What are the next TWO numbers in the sequence?</p>`,
          diagramHtml: '',
          answer: { a: seq[6], b: seq[7] },
          solutionHtml: `<b>Answer: ${seq[6]} and ${seq[7]}</b> — Add the previous two numbers: ${seq[4]} + ${seq[5]} = <b>${seq[6]}</b>; ${seq[5]} + ${seq[6]} = <b>${seq[7]}</b>.`,
        };
      },
    },

    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Don' },
        { key: 'b', label: '(b) Linda' },
        { key: 'c', label: '(c) Altogether' },
      ],
      syllabusObj: [18, 19],
      variants: [
        [526, 98, 49], [412, 85, 37], [364, 76, 42], [618, 94, 56],
        [285, 67, 38], [540, 88, 52], [475, 95, 60], [392, 78, 45],
        [630, 84, 49], [514, 72, 36], [448, 96, 58], [356, 89, 44],
        [580, 75, 40], [425, 83, 51], [318, 92, 47], [605, 69, 34],
        [215, 42, 23],
        [224, 55, 34],
        [233, 68, 45],
        [242, 81, 56],
        [251, 94, 67],
        [260, 107, 78],
        [269, 120, 89],
        [278, 133, 32],
        [287, 51, 43],
        [296, 64, 54],
        [305, 77, 65],
        [314, 90, 76],
        [323, 103, 87],
        [332, 116, 30],
        [341, 129, 41],
        [350, 47, 52],
        [359, 60, 63],
        [368, 73, 74],
        [377, 86, 85],
        [386, 99, 28],
        [395, 112, 39],
        [404, 125, 50],
        [413, 43, 61],
        [422, 56, 72],
        [431, 69, 83],
        [440, 82, 26],
        [449, 95, 37],
        [458, 108, 48],
        [467, 121, 59],
        [476, 134, 70],
        [485, 52, 81],
        [494, 65, 24],
        [503, 78, 35],
        [512, 91, 46],
        [521, 104, 57],
        [530, 117, 68],
        [539, 130, 79],
        [548, 48, 90],
        [557, 61, 33],
        [566, 74, 44],
        [575, 87, 55],
        [584, 100, 66],
        [593, 113, 77],
        [602, 126, 88],
        [611, 44, 31],
      ],
      render([sammy, moreSammy, moreLinda]) {
        const don = sammy + moreSammy;
        const linda = don - moreLinda;
        const total = sammy + don + linda;
        return {
          promptHtml: `<p class="q-text">Sammy planted ${sammy} heads of lettuce. Don planted ${moreSammy} more than Sammy and ${moreLinda} more than Linda.</p>
            <p class="q-text">(a) How many heads of lettuce did Don plant? <em>(1 mark)</em><br>
            (b) How many heads of lettuce did Linda plant? <em>(1 mark)</em><br>
            (c) Calculate the number of heads of lettuce planted ALTOGETHER. <em>(1 mark)</em></p>`,
          diagramHtml: '',
          answer: { a: don, b: linda, c: total },
          solutionHtml: `<b>Answer: (a) ${don}, (b) ${linda}, (c) ${total}</b> — Don = ${sammy} + ${moreSammy} = <b>${don}</b>; Linda = ${don} &minus; ${moreLinda} = <b>${linda}</b>; Total = ${sammy} + ${don} + ${linda} = <b>${total}</b>.`,
        };
      },
    },

    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number', unit: 'pencils',
      syllabusObj: [23, 25],
      variants: [
        [25, 36, 9], [24, 30, 8], [18, 45, 9], [20, 42, 7],
        [32, 24, 8], [15, 48, 6], [28, 36, 12], [21, 32, 8],
        [30, 28, 7], [22, 45, 9], [16, 54, 12], [27, 40, 9],
        [35, 24, 10], [18, 56, 8], [24, 42, 9], [25, 48, 12],
        [12, 20, 5],
        [15, 40, 5],
        [21, 20, 5],
        [30, 24, 5],
        [39, 20, 5],
        [12, 40, 6],
        [15, 28, 6],
        [15, 56, 6],
        [18, 44, 6],
        [21, 32, 6],
        [24, 20, 6],
        [24, 48, 6],
        [27, 36, 6],
        [30, 28, 6],
        [33, 24, 6],
        [36, 24, 6],
        [39, 28, 6],
        [12, 28, 7],
        [21, 24, 7],
        [21, 52, 7],
        [30, 56, 7],
        [42, 32, 7],
        [12, 36, 8],
        [15, 32, 8],
        [18, 32, 8],
        [21, 24, 8],
        [24, 28, 8],
        [24, 56, 8],
        [30, 24, 8],
        [30, 52, 8],
        [36, 20, 8],
        [36, 48, 8],
        [42, 24, 8],
        [12, 36, 9],
        [18, 28, 9],
        [18, 56, 9],
        [27, 20, 9],
        [27, 48, 9],
        [33, 36, 9],
        [36, 40, 9],
        [39, 48, 9],
        [15, 28, 10],
        [15, 56, 10],
        [27, 20, 10],
        [30, 40, 10],
      ],
      render([boxes, perBox, classes]) {
        const total = boxes * perBox, ans = total / classes;
        return {
          promptHtml: `<p class="q-text">A school received ${boxes} boxes of pencils. Each box contained ${perBox} pencils. The pencils were distributed EQUALLY among ${classes} classes. How many pencils did EACH class receive?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pencils</b> — Total pencils = ${boxes} &times; ${perBox} = ${total}. Each class receives ${total} &divide; ${classes} = <b>${ans} pencils</b>.`,
        };
      },
    },

    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        // [w1, n1, d1, w2, n2, d2]
        [7, 2, 5, 2, 1, 4], [8, 3, 4, 3, 1, 5], [6, 5, 6, 2, 1, 4], [9, 3, 5, 4, 1, 3],
        [5, 3, 4, 1, 2, 3], [8, 4, 5, 3, 1, 2], [7, 5, 8, 2, 1, 3], [6, 2, 3, 1, 1, 4],
        [9, 4, 5, 5, 1, 4], [7, 7, 8, 3, 1, 5], [6, 3, 5, 2, 1, 6], [8, 5, 6, 4, 3, 8],
        [5, 4, 5, 2, 1, 3], [9, 2, 3, 3, 2, 5], [7, 3, 4, 4, 2, 5], [8, 7, 10, 3, 1, 4],
        [3, 1, 2, 1, 1, 3],
        [9, 1, 2, 4, 2, 5],
        [6, 1, 2, 2, 3, 8],
        [8, 1, 2, 5, 1, 12],
        [5, 1, 3, 3, 1, 5],
        [6, 1, 3, 1, 1, 10],
        [8, 2, 3, 4, 1, 2],
        [5, 2, 3, 2, 2, 5],
        [7, 2, 3, 5, 1, 8],
        [8, 2, 3, 3, 1, 10],
        [5, 2, 3, 1, 5, 12],
        [7, 1, 4, 4, 1, 6],
        [4, 1, 4, 2, 1, 12],
        [10, 3, 4, 5, 2, 3],
        [7, 3, 4, 3, 3, 5],
        [4, 3, 4, 1, 3, 8],
        [6, 3, 4, 4, 3, 10],
        [7, 3, 4, 2, 5, 12],
        [9, 1, 5, 5, 1, 8],
        [6, 2, 5, 3, 1, 4],
        [3, 2, 5, 1, 3, 8],
        [9, 3, 5, 4, 1, 2],
        [8, 3, 5, 5, 1, 10],
        [5, 4, 5, 3, 1, 3],
        [6, 4, 5, 1, 3, 4],
        [8, 4, 5, 4, 3, 8],
        [5, 4, 5, 2, 3, 10],
        [7, 1, 6, 5, 1, 10],
        [8, 5, 6, 3, 1, 3],
        [5, 5, 6, 1, 3, 4],
        [7, 5, 6, 4, 3, 5],
        [4, 5, 6, 2, 3, 8],
        [10, 5, 6, 5, 3, 10],
        [7, 5, 6, 3, 5, 12],
        [4, 1, 8, 1, 1, 12],
        [6, 3, 8, 4, 1, 5],
        [7, 3, 8, 2, 3, 10],
        [9, 5, 8, 5, 1, 3],
        [6, 5, 8, 3, 2, 5],
        [3, 5, 8, 1, 1, 10],
        [9, 5, 8, 4, 5, 12],
        [6, 7, 8, 2, 1, 3],
        [8, 7, 8, 5, 3, 4],
        [5, 7, 8, 3, 3, 5],
        [6, 7, 8, 1, 5, 6],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const a1 = n1 * (lcm / d1), a2 = n2 * (lcm / d2);
        const numDiff = a1 - a2, wDiff = w1 - w2;
        const g = gcd(numDiff, lcm);
        const rn = numDiff / g, rd = lcm / g;
        return {
          promptHtml: `<p class="q-text">Calculate:</p><p class="q-text" style="margin-left:36px;font-size:17px;">${S.mixed(w1, n1, d1)} &minus; ${S.mixed(w2, n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str: `${wDiff} ${rn}/${rd}`, dec: wDiff + rn / rd },
          solutionHtml: `<b>Answer: ${wDiff} ${rn}/${rd}</b> — Common denominator = ${lcm}: ${w1} ${a1}/${lcm} &minus; ${w2} ${a2}/${lcm} = <b>${wDiff} ${rn}/${rd}</b>.`,
        };
      },
    },

    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', unit: 'items',
      syllabusObj: [31, 43],
      variants: [
        // [name, mA, mB, mC, cA, cB, targetScore]
        ['Jessica', 1, 3, 5, 16, 8, 50], ['Marcus', 1, 3, 5, 14, 7, 55],
        ['Anjali', 1, 3, 5, 12, 6, 50], ['Devon', 1, 2, 5, 15, 10, 60],
        ['Kira', 1, 3, 4, 18, 6, 52], ['Tariq', 1, 3, 5, 11, 8, 60],
        ['Sasha', 1, 2, 4, 14, 9, 48], ['Nadia', 1, 3, 5, 13, 9, 65],
        ['Liam', 1, 3, 5, 17, 6, 55], ['Zara', 2, 3, 5, 8, 8, 60],
        ['Rohan', 1, 4, 5, 14, 6, 58], ['Tessa', 1, 3, 5, 15, 10, 70],
        ['Joel', 1, 2, 5, 16, 7, 50], ['Maya', 1, 3, 4, 14, 8, 54],
        ['Carl', 1, 3, 5, 10, 10, 65], ['Lia', 1, 3, 5, 19, 7, 60],
        ['Aaliyah', 1, 2, 5, 9, 8, 40],
        ['Shane', 1, 3, 4, 10, 11, 59],
        ['Priya', 1, 3, 5, 11, 6, 54],
        ['Darius', 1, 3, 6, 12, 9, 75],
        ['Rihanna', 1, 4, 5, 13, 12, 96],
        ['Caleb', 2, 3, 5, 14, 7, 89],
        ['Shania', 2, 4, 6, 15, 10, 82],
        ['Kavita', 1, 2, 5, 17, 8, 53],
        ['Malik', 1, 3, 4, 18, 11, 71],
        ['Savitri', 1, 3, 5, 19, 6, 67],
        ['Isaiah', 1, 3, 6, 8, 9, 77],
        ['Anika', 1, 4, 5, 9, 12, 97],
        ['Gabriel', 2, 3, 5, 10, 7, 51],
        ['Meera', 2, 4, 6, 11, 10, 80],
        ['Reshma', 1, 2, 5, 13, 8, 54],
        ['Tristan', 1, 3, 4, 14, 11, 71],
        ['Amira', 1, 3, 5, 15, 6, 68],
        ['Kieran', 1, 3, 6, 16, 9, 91],
        ['Renuka', 1, 4, 5, 17, 12, 75],
        ['Micah', 2, 3, 5, 18, 7, 72],
        ['Devin', 1, 2, 5, 9, 8, 55],
        ['Lana', 1, 3, 4, 10, 11, 71],
        ['Keshav', 1, 3, 5, 11, 6, 69],
        ['Talia', 1, 3, 6, 12, 9, 51],
        ['Rondell', 1, 4, 5, 13, 12, 76],
        ['Nalini', 2, 3, 5, 14, 7, 69],
        ['Aidan', 2, 4, 6, 15, 10, 100],
        ['Farah', 1, 2, 4, 16, 5, 50],
        ['Dillon', 1, 2, 5, 17, 8, 68],
        ['Vani', 1, 3, 4, 18, 11, 83],
        ['Quincy', 1, 3, 5, 19, 6, 47],
        ['Malia', 1, 3, 6, 8, 9, 53],
        ['Suresh', 1, 4, 5, 9, 12, 77],
        ['Bianca', 2, 3, 5, 10, 7, 66],
        ['Andre', 2, 4, 6, 11, 10, 98],
        ['Chantal', 1, 2, 4, 12, 5, 50],
        ['Varun', 1, 2, 5, 13, 8, 69],
        ['Simone', 1, 3, 4, 14, 11, 55],
        ['Kadeem', 1, 3, 5, 15, 6, 48],
        ['Alisha', 1, 3, 6, 16, 9, 67],
        ['Ramesh', 1, 4, 5, 17, 12, 90],
        ['Jada', 2, 3, 5, 18, 7, 87],
        ['Sunita', 1, 2, 4, 8, 5, 50],
        ['Shreya', 1, 3, 4, 10, 11, 55],
        ['Keston', 1, 3, 5, 11, 6, 49],
      ],
      render([name, mA, mB, mC, cA, cB, target]) {
        const sA = cA * mA, sB = cB * mB, rem = target - sA - sB, ans = rem / mC;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of marks awarded for EACH correct answer in Sections A, B and C of a test.</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>Section</th><th>Number of Marks for Each Correct Answer</th></tr>
              <tr><td>A</td><td>${mA} mark${mA > 1 ? 's' : ''}</td></tr>
              <tr><td>B</td><td>${mB} marks</td></tr>
              <tr><td>C</td><td>${mC} marks</td></tr>
            </table>
            <p class="q-text">${name} got ${cA} items correct in Section A and ${cB} items correct in Section B.<br>How many items must ${name} get correct in Section C to earn a score of ${target} on the test?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} items</b> — Section A = ${cA}&times;${mA} = ${sA}; Section B = ${cB}&times;${mB} = ${sB}; Needed from Section C = ${target} &minus; ${sA + sB} = ${rem}; Items = ${rem} &divide; ${mC} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ['Derrick', 15, 600], ['Amara', 20, 450], ['Kevin', 10, 380], ['Nadia', 25, 520],
        ['Ravi', 15, 400], ['Tanya', 20, 550], ['Joel', 12, 500], ['Sonia', 25, 640],
        ['Marcus', 10, 720], ['Lia', 15, 800], ['Carl', 30, 400], ['Zara', 20, 650],
        ['Devon', 15, 300], ['Maya', 25, 480], ['Aron', 10, 540], ['Kira', 20, 750],
        ['Kevon', 5, 200],
        ['Priya', 5, 300],
        ['Caleb', 5, 400],
        ['Kavita', 5, 480],
        ['Isaiah', 5, 560],
        ['Meera', 5, 680],
        ['Tristan', 5, 800],
        ['Renuka', 5, 1000],
        ['Elijah', 10, 250],
        ['Keshav', 10, 320],
        ['Nalini', 10, 400],
        ['Dillon', 10, 450],
        ['Malia', 10, 520],
        ['Andre', 10, 600],
        ['Simone', 10, 700],
        ['Ramesh', 10, 800],
        ['Sunita', 10, 960],
        ['Keston', 12, 250],
        ['Brianna', 12, 400],
        ['Aaliyah', 12, 550],
        ['Darius', 12, 750],
        ['Shania', 12, 900],
        ['Malik', 15, 240],
        ['Anika', 15, 320],
        ['Nathan', 15, 420],
        ['Amira', 15, 500],
        ['Micah', 15, 600],
        ['Devin', 15, 700],
        ['Talia', 15, 900],
        ['Aidan', 20, 200],
        ['Vani', 20, 280],
        ['Suresh', 20, 350],
        ['Chantal', 20, 420],
        ['Kadeem', 20, 480],
        ['Jada', 20, 550],
        ['Brandon', 20, 640],
        ['Celine', 20, 720],
        ['Tyrone', 20, 850],
        ['Shane', 20, 1000],
        ['Rihanna', 25, 280],
        ['Jaden', 25, 360],
        ['Savitri', 25, 440],
        ['Gabriel', 25, 520],
        ['Reshma', 25, 640],
        ['Kieran', 25, 720],
      ],
      render([name, disc, price]) {
        const off = (disc / 100) * price, ans = price - off;
        return {
          promptHtml: `<p class="q-text">A discount of ${disc}% was given for each cash purchase at a shoe store. How much will ${name} pay cash for a pair of shoes marked at $${price.toFixed(2)}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Discount = ${disc}% of $${price} = $${off}. Cash price = $${price} &minus; $${off} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [150, 153],
      variants: [
        [36, 48], [28, 60], [42, 36], [54, 72],
        [24, 52], [45, 40], [32, 64], [50, 44],
        [38, 56], [48, 32], [29, 68], [62, 46],
        [35, 58], [44, 38], [27, 70], [56, 50],
        [15, 25],
        [16, 32],
        [17, 39],
        [18, 46],
        [19, 53],
        [20, 60],
        [21, 67],
        [22, 74],
        [23, 29],
        [24, 36],
        [25, 43],
        [26, 50],
        [27, 57],
        [28, 64],
        [29, 71],
        [30, 26],
        [31, 33],
        [32, 40],
        [33, 47],
        [34, 54],
        [35, 61],
        [36, 68],
        [37, 75],
        [38, 30],
        [39, 37],
        [40, 44],
        [41, 51],
        [42, 58],
        [43, 65],
        [44, 72],
        [45, 27],
        [46, 34],
        [47, 41],
        [48, 48],
        [49, 55],
        [50, 62],
        [51, 69],
        [52, 24],
        [53, 31],
        [54, 38],
        [55, 45],
        [56, 52],
        [57, 59],
        [58, 66],
        [59, 73],
      ],
      render([triArea, apexX]) {
        const ans = triArea * 2;
        const ax = 20 + Math.round((apexX / 100) * 160);
        const svg = `<svg viewBox="0 0 200 100" width="192" height="96" aria-label="Rectangle with shaded triangle">
          <defs><pattern id="q30-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.3"/></pattern></defs>
          <rect x="20" y="12" width="160" height="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="20,88 ${ax},12 180,88" fill="url(#q30-h)" stroke="#111" stroke-width="1.4"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the diagram below, the area of the shaded triangle is ${triArea} cm&sup2;.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">What is the area of the rectangle?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — The triangle has the same base and height as the rectangle, so Area of rectangle = 2 &times; ${triArea} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'kilometres',
      syllabusObj: [134, 137],
      variants: [
        ['David', 600, 6.5, 8], ['Kiran', 800, 7.5, 6], ['Maya', 500, 8.2, 5], ['Tariq', 750, 9.5, 7],
        ['Ria', 400, 5.8, 6], ['Devon', 900, 10.5, 8], ['Zara', 650, 7.2, 5], ['Liam', 450, 8.4, 9],
        ['Sasha', 700, 6.8, 4], ['Aron', 850, 11.2, 6], ['Nadia', 350, 9.4, 7], ['Joel', 550, 7.6, 8],
        ['Tessa', 950, 6.2, 5], ['Carl', 300, 12.5, 9], ['Lia', 250, 8.75, 6], ['Ravi', 750, 10.25, 7],
        ['Kevon', 200, 4.5, 3],
        ['Aaliyah', 250, 6.4, 4],
        ['Shane', 300, 7.5, 5],
        ['Priya', 350, 8.75, 6],
        ['Darius', 400, 10.4, 7],
        ['Rihanna', 450, 12.25, 8],
        ['Caleb', 500, 14.2, 9],
        ['Shania', 550, 5.2, 10],
        ['Jaden', 600, 6.8, 11],
        ['Kavita', 650, 8.2, 12],
        ['Malik', 700, 9.2, 3],
        ['Savitri', 750, 10.8, 4],
        ['Isaiah', 800, 12.6, 5],
        ['Anika', 850, 15.5, 6],
        ['Gabriel', 900, 5.5, 7],
        ['Meera', 950, 7.25, 8],
        ['Nathan', 1200, 8.5, 9],
        ['Reshma', 1250, 9.6, 10],
        ['Tristan', 1400, 11.5, 11],
        ['Amira', 1500, 13.5, 12],
        ['Kieran', 200, 4.5, 3],
        ['Renuka', 250, 6.4, 4],
        ['Micah', 300, 7.5, 5],
        ['Selena', 350, 8.75, 6],
        ['Elijah', 400, 10.4, 7],
        ['Devin', 450, 12.25, 8],
        ['Lana', 500, 14.2, 9],
        ['Keshav', 550, 5.2, 10],
        ['Talia', 600, 6.8, 11],
        ['Rondell', 650, 8.2, 12],
        ['Nalini', 700, 9.2, 3],
        ['Aidan', 750, 10.8, 4],
        ['Farah', 800, 12.6, 5],
        ['Dillon', 850, 15.5, 6],
        ['Vani', 900, 5.5, 7],
        ['Quincy', 950, 7.25, 8],
        ['Malia', 1200, 8.5, 9],
        ['Suresh', 1250, 9.6, 10],
        ['Bianca', 1400, 11.5, 11],
        ['Andre', 1500, 13.5, 12],
        ['Chantal', 200, 4.5, 3],
        ['Varun', 250, 6.4, 4],
        ['Simone', 300, 7.5, 5],
        ['Kadeem', 350, 8.75, 6],
        ['Alisha', 400, 10.4, 7],
      ],
      render([name, swimM, cycKm, runKm]) {
        const swimKm = swimM / 1000;
        const ans = Number((swimKm + cycKm + runKm).toFixed(2));
        const svg = `<svg viewBox="0 0 340 116" width="328" height="112" aria-label="Triathlon distances">
          <rect x="4" y="4" width="332" height="108" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="14" y="22" font-family="Times New Roman, serif" font-size="13.5">Name: <tspan text-decoration="underline" font-weight="700">${name}</tspan></text>
          <g transform="translate(56, 56)">
            <circle cx="14" cy="-6" r="5" fill="#111"/>
            <path d="M-24 10 Q-12 4 0 10 T24 10" fill="none" stroke="#111" stroke-width="2.4"/>
            <path d="M-12 4 L4 -4 L16 6" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
            <text x="0" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${swimM} metres</text>
          </g>
          <g transform="translate(170, 56)">
            <circle cx="-18" cy="10" r="11" fill="none" stroke="#111" stroke-width="2"/>
            <circle cx="18" cy="10" r="11" fill="none" stroke="#111" stroke-width="2"/>
            <polyline points="-18,10 -4,-6 12,-6 18,10 -2,10 -4,-6" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="0" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${cycKm} kilometres</text>
          </g>
          <g transform="translate(282, 56)">
            <circle cx="4" cy="-16" r="5" fill="#111"/>
            <path d="M2 -10 L-2 4 L12 14 M-2 4 L-14 14 M-10 -4 L2 -6 L14 -12" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round"/>
            <text x="0" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${runKm} kilometres</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the distances that ${name} covered in a triathlon.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many kilometres did ${name} cover during the entire event?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kilometres</b> — ${swimM} m = ${swimKm} km. Total = ${swimKm} + ${cycKm} + ${runKm} = <b>${ans} km</b>.`,
        };
      },
    },

    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Simple interest', prefix: '$' },
        { key: 'b', label: '(b) Total to repay', prefix: '$' },
      ],
      syllabusObj: [96, 97],
      variants: [
        ['Tony', 12000, 8, 2], ['Asha', 10000, 6, 3], ['Devon', 15000, 5, 2], ['Kira', 8000, 9, 3],
        ['Ravi', 20000, 7, 2], ['Maya', 6000, 8, 4], ['Joel', 14000, 5, 3], ['Nadia', 9000, 6, 2],
        ['Carl', 16000, 7, 3], ['Zara', 5000, 10, 3], ['Liam', 18000, 6, 2], ['Sasha', 11000, 8, 3],
        ['Omar', 25000, 4, 3], ['Tessa', 7500, 8, 2], ['Ben', 12500, 6, 2], ['Ria', 15000, 8, 3],
        ['Kevon', 4000, 3, 2],
        ['Kavita', 14000, 3, 2],
        ['Tristan', 5000, 4, 2],
        ['Keshav', 15000, 4, 2],
        ['Malia', 6000, 5, 2],
        ['Ramesh', 16000, 5, 2],
        ['Brianna', 7500, 6, 2],
        ['Shania', 18000, 6, 2],
        ['Nathan', 8000, 7, 2],
        ['Devin', 20000, 7, 2],
        ['Vani', 9000, 8, 2],
        ['Kadeem', 24000, 8, 2],
        ['Celine', 10000, 9, 2],
        ['Rihanna', 25000, 9, 2],
        ['Gabriel', 12000, 10, 2],
        ['Selena', 30000, 10, 2],
        ['Farah', 12500, 12, 2],
        ['Varun', 4000, 3, 3],
        ['Shreya', 14000, 3, 3],
        ['Priya', 5000, 4, 3],
        ['Isaiah', 15000, 4, 3],
        ['Renuka', 6000, 5, 3],
        ['Nalini', 16000, 5, 3],
        ['Andre', 7500, 6, 3],
        ['Sunita', 18000, 6, 3],
        ['Aaliyah', 8000, 7, 3],
        ['Malik', 20000, 7, 3],
        ['Amira', 9000, 8, 3],
        ['Talia', 24000, 8, 3],
        ['Suresh', 10000, 9, 3],
        ['Jada', 25000, 9, 3],
        ['Tyrone', 12000, 10, 3],
        ['Jaden', 30000, 10, 3],
        ['Reshma', 12500, 12, 3],
        ['Lana', 4000, 3, 4],
        ['Quincy', 14000, 3, 4],
        ['Alisha', 5000, 4, 4],
        ['Vishal', 15000, 4, 4],
        ['Caleb', 6000, 5, 4],
        ['Meera', 16000, 5, 4],
        ['Elijah', 7500, 6, 4],
        ['Dillon', 18000, 6, 4],
        ['Simone', 8000, 7, 4],
        ['Keston', 20000, 7, 4],
        ['Darius', 9000, 8, 4],
      ],
      render([name, p, r, t]) {
        const si = (p * r * t) / 100, tot = p + si;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${fmt(p)} from a bank at a rate of ${r}% per annum.<br>
            (a) Calculate the simple interest if ${name} agreed to repay the loan in ${t} years.<br>
            (b) How much will ${name} have to repay the bank?</p>`,
          diagramHtml: '',
          answer: { a: si, b: tot },
          solutionHtml: `<b>Answer: (a) $${fmt(si)}, (b) $${fmt(tot)}</b> — SI = (${fmt(p)} &times; ${r} &times; ${t}) &divide; 100 = <b>$${fmt(si)}</b>. Amount = $${fmt(p)} + $${fmt(si)} = <b>$${fmt(tot)}</b>.`,
        };
      },
    },

    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        // [name, lh, lm, travelMin, beforeBell]
        ['Michael', 7, 37, 43, 5],   // Original: 7:37 + 43 = 8:20 + 5 = 8:25 a.m.
        ['Sonia', 7, 25, 38, 7],     // 8:10 a.m.
        ['Kevin', 7, 42, 35, 8],     // 8:25 a.m.
        ['Asha', 7, 18, 47, 10],     // 8:15 a.m.
        ['Devon', 7, 32, 44, 9],     // 8:25 a.m.
        ['Lia', 7, 15, 50, 5],       // 8:10 a.m.
        ['Tariq', 7, 28, 39, 8],     // 8:15 a.m.
        ['Zara', 7, 46, 34, 10],     // 8:30 a.m.
        ['Ravi', 7, 22, 45, 8],      // 8:15 a.m.
        ['Maya', 7, 35, 42, 6],      // 8:23 a.m.
        ['Joel', 7, 19, 48, 7],      // 8:14 a.m.
        ['Nadia', 7, 41, 36, 9],     // 8:26 a.m.
        ['Carl', 7, 27, 49, 4],      // 8:20 a.m.
        ['Tessa', 7, 33, 38, 12],    // 8:23 a.m.
        ['Liam', 7, 14, 52, 9],      // 8:15 a.m.
        ['Kira', 7, 39, 46, 5],      // 8:30 a.m.
        ['Kevon', 6, 5, 22, 4],
        ['Aaliyah', 7, 16, 29, 5],
        ['Shane', 8, 27, 36, 6],
        ['Priya', 6, 38, 43, 7],
        ['Darius', 7, 49, 50, 8],
        ['Rihanna', 8, 10, 57, 9],
        ['Caleb', 6, 21, 28, 10],
        ['Shania', 7, 32, 35, 11],
        ['Jaden', 8, 43, 42, 12],
        ['Kavita', 6, 54, 49, 13],
        ['Malik', 7, 15, 56, 14],
        ['Savitri', 8, 26, 27, 15],
        ['Isaiah', 6, 37, 34, 4],
        ['Anika', 7, 48, 41, 5],
        ['Gabriel', 8, 9, 48, 6],
        ['Meera', 6, 20, 55, 7],
        ['Nathan', 7, 31, 26, 8],
        ['Reshma', 8, 42, 33, 9],
        ['Tristan', 6, 53, 40, 10],
        ['Amira', 7, 14, 47, 11],
        ['Kieran', 8, 25, 54, 12],
        ['Renuka', 6, 36, 25, 13],
        ['Micah', 7, 47, 32, 14],
        ['Selena', 8, 8, 39, 15],
        ['Elijah', 6, 19, 46, 4],
        ['Devin', 7, 30, 53, 5],
        ['Lana', 8, 41, 24, 6],
        ['Keshav', 6, 52, 31, 7],
        ['Talia', 7, 13, 38, 8],
        ['Rondell', 8, 24, 45, 9],
        ['Nalini', 6, 35, 52, 10],
        ['Aidan', 7, 46, 23, 11],
        ['Farah', 8, 7, 30, 12],
        ['Dillon', 6, 18, 37, 13],
        ['Vani', 7, 29, 44, 14],
        ['Quincy', 8, 40, 51, 15],
        ['Malia', 6, 51, 22, 4],
        ['Suresh', 7, 12, 29, 5],
        ['Bianca', 8, 23, 36, 6],
        ['Andre', 6, 34, 43, 7],
        ['Chantal', 7, 45, 50, 8],
        ['Varun', 8, 6, 57, 9],
        ['Simone', 6, 17, 28, 10],
        ['Kadeem', 7, 28, 35, 11],
        ['Alisha', 8, 39, 42, 12],
      ],
      render([name, lh, lm, tr, bf]) {
        const pad = (m) => (m < 10 ? '0' + m : String(m));
        const arrTot = lh * 60 + lm + tr;
        const bellTot = arrTot + bf;
        const ah = Math.floor(arrTot / 60), am = arrTot % 60;
        const bh = Math.floor(bellTot / 60), bm = bellTot % 60;
        const bStr = `${bh}:${pad(bm)}`;
        return {
          promptHtml: `<p class="q-text">${name} left home at ${lh}:${pad(lm)} a.m. and arrived at school ${tr} minutes later. ${name} reached school ${bf} minutes before the bell rang. At what time did the bell ring?</p>`,
          diagramHtml: '',
          answer: [`${bStr} a.m.`, `${bStr} am`, bStr, `0${bStr} a.m.`, `0${bStr} am`, `0${bStr}`],
          solutionHtml: `<b>Answer: ${bStr} a.m.</b> — Arrival = ${lh}:${pad(lm)} + ${tr} min = ${ah}:${pad(am)} a.m. Bell rang ${bf} min later at <b>${bStr} a.m.</b>`,
        };
      },
    },

    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total time', unit: 'minutes' },
        { key: 'b', label: '(b) Latest time' },
      ],
      syllabusObj: [175, 177],
      variants: [
        // [name, workH, workM, dress, eat, walk]
        ['Mr. Ben', 9, 0, 15, 20, 35],   // Original: 70 min (1 hr 10 min), 7:50 a.m.
        ['Ms. Roy', 8, 30, 20, 15, 40],  // 75 min, 7:15 a.m.
        ['Mr. Ali', 9, 0, 18, 22, 45],   // 85 min, 7:35 a.m.
        ['Mrs. Deo', 8, 0, 15, 25, 30],  // 70 min, 6:50 a.m.
        ['Mr. Paul', 8, 45, 20, 20, 25], // 65 min, 7:40 a.m.
        ['Ms. Singh', 9, 15, 25, 15, 40],// 80 min, 7:55 a.m.
        ['Mr. Lee', 8, 30, 12, 18, 35],  // 65 min, 7:25 a.m.
        ['Mrs. Khan', 9, 0, 25, 20, 30], // 75 min, 7:45 a.m.
        ['Mr. Sam', 8, 15, 15, 20, 45],  // 80 min, 6:55 a.m.
        ['Ms. Cruz', 9, 30, 20, 25, 35], // 80 min, 8:10 a.m.
        ['Mr. Ram', 8, 0, 18, 17, 40],   // 75 min, 6:45 a.m.
        ['Mrs. Gill', 9, 0, 20, 15, 50], // 85 min, 7:35 a.m.
        ['Mr. Ford', 8, 45, 15, 25, 35], // 75 min, 7:30 a.m.
        ['Ms. John', 9, 15, 10, 20, 35], // 65 min, 8:10 a.m.
        ['Mr. Dass', 8, 30, 22, 18, 45], // 85 min, 7:05 a.m.
        ['Mrs. Noel', 9, 0, 15, 30, 40], // 85 min, 7:35 a.m.
        ['Ms. Persad', 8, 15, 15, 20, 32],
        ['Mrs. James', 8, 30, 18, 25, 39],
        ['Mr. Hosein', 8, 45, 21, 30, 46],
        ['Ms. Gomez', 9, 0, 24, 17, 53],
        ['Mrs. Mohammed', 9, 15, 27, 22, 28],
        ['Mr. Charles', 9, 30, 12, 27, 35],
        ['Ms. Baptiste', 9, 45, 15, 32, 42],
        ['Mrs. Rampersad', 10, 0, 18, 19, 49],
        ['Mr. Lewis', 8, 0, 21, 24, 56],
        ['Ms. Francis', 8, 15, 24, 29, 31],
        ['Mrs. Maharaj', 8, 30, 27, 16, 38],
        ['Mr. Joseph', 8, 45, 12, 21, 45],
        ['Ms. Samaroo', 9, 0, 15, 26, 52],
        ['Mrs. Williams', 9, 15, 18, 31, 27],
        ['Mr. Seepersad', 9, 30, 21, 18, 34],
        ['Ms. Pierre', 9, 45, 24, 23, 41],
        ['Mrs. Thomas', 10, 0, 27, 28, 48],
        ['Mr. Garcia', 8, 0, 12, 15, 55],
        ['Ms. Richards', 8, 15, 15, 20, 30],
        ['Mrs. Narine', 8, 30, 18, 25, 37],
        ['Mr. Henry', 8, 45, 21, 30, 44],
        ['Ms. Julien', 9, 0, 24, 17, 51],
        ['Mrs. Baksh', 9, 15, 27, 22, 26],
        ['Mr. Mitchell', 9, 30, 12, 27, 33],
        ['Ms. Ramlogan', 9, 45, 15, 32, 40],
        ['Mrs. George', 10, 0, 18, 19, 47],
        ['Mr. Edwards', 8, 0, 21, 24, 54],
        ['Ms. Beharry', 8, 15, 24, 29, 29],
        ['Mrs. Phillip', 8, 30, 27, 16, 36],
        ['Mr. Alexander', 8, 45, 12, 21, 43],
        ['Ms. Sookdeo', 9, 0, 15, 26, 50],
        ['Mrs. Grant', 9, 15, 18, 31, 25],
        ['Mr. Brown', 9, 30, 21, 18, 32],
        ['Ms. Kissoon', 9, 45, 24, 23, 39],
        ['Mrs. Peters', 10, 0, 27, 28, 46],
        ['Mr. Martin', 8, 0, 12, 15, 53],
        ['Ms. Boodoo', 8, 15, 15, 20, 28],
        ['Mrs. Scott', 8, 30, 18, 25, 35],
        ['Mr. Roberts', 8, 45, 21, 30, 42],
        ['Ms. Ragbir', 9, 0, 24, 17, 49],
        ['Mrs. Wilson', 9, 15, 27, 22, 56],
        ['Mr. Smith', 9, 30, 12, 27, 31],
        ['Ms. Dookeran', 9, 45, 15, 32, 38],
        ['Mrs. David', 10, 0, 18, 19, 45],
        ['Mr. Reyes', 8, 0, 21, 24, 52],
      ],
      render([name, wh, wm, d, e, wk]) {
        const pad = (m) => (m < 10 ? '0' + m : String(m));
        const totMin = d + e + wk;
        const hrs = Math.floor(totMin / 60), mins = totMin % 60;
        const wakeTot = wh * 60 + wm - totMin;
        const wakeH = Math.floor(wakeTot / 60), wakeM = wakeTot % 60;
        const wStr = `${wakeH}:${pad(wakeM)}`;
        const hrLabel = `${hrs} hour ${mins} minutes`;
        const ansA = [
          String(totMin), `${totMin} minutes`, `${totMin} mins`, `${totMin} min`,
          hrLabel, `${hrs} hr ${mins} min`, `${hrs} h ${mins} min`, `${hrs} hr ${mins} mins`, `${hrs} hour ${mins} mins`, `${hrs} hour ${mins} min`,
        ];
        const ansB = [`${wStr} a.m.`, `${wStr} am`, wStr, `0${wStr} a.m.`, `0${wStr} am`, `0${wStr}`];
        return {
          promptHtml: `<p class="q-text">${name} has to be at work at ${wh}:${pad(wm)} a.m. After getting out of bed, it takes ${d} minutes to get dressed, then ${e} minutes to eat, and a further ${wk} minutes to walk to work.<br>
            (a) How long does it take ${name} to get dressed, eat and walk to work? <em>(1 mark)</em><br>
            (b) What is the LATEST time ${name} should get out of bed in order to get to work on time? <em>(2 marks)</em></p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB },
          solutionHtml: `<b>Answer: (a) ${totMin} minutes (${hrLabel}), (b) ${wStr} a.m.</b> — Total = ${d} + ${e} + ${wk} = ${totMin} min (${hrLabel}). ${wh}:${pad(wm)} a.m. &minus; ${hrLabel} = <b>${wStr} a.m.</b>`,
        };
      },
    },

    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Volume', unit: 'litres' },
        { key: 'b', label: '(b) Full containers' },
      ],
      syllabusObj: [158, 160, 162],
      variants: [
        // [L, W, H, containerDen (1/den litre)]
        [60, 20, 25, 4], [50, 20, 20, 4], [40, 25, 30, 2], [50, 30, 20, 5],
        [60, 25, 20, 4], [80, 25, 20, 4], [40, 20, 25, 2], [50, 20, 30, 5],
        [60, 30, 25, 2], [45, 20, 20, 4], [50, 25, 24, 4], [60, 20, 30, 4],
        [75, 20, 20, 5], [40, 30, 25, 2], [50, 40, 20, 4], [60, 25, 24, 5],
        [40, 20, 15, 2],
        [40, 20, 25, 5],
        [40, 20, 35, 10],
        [40, 25, 15, 4],
        [40, 25, 24, 8],
        [40, 25, 40, 5],
        [40, 30, 20, 10],
        [40, 30, 30, 4],
        [40, 30, 40, 8],
        [40, 35, 20, 2],
        [40, 35, 30, 5],
        [40, 35, 40, 10],
        [45, 20, 30, 4],
        [45, 25, 24, 8],
        [45, 30, 20, 2],
        [45, 35, 40, 5],
        [45, 40, 20, 10],
        [45, 40, 30, 4],
        [45, 40, 40, 8],
        [50, 20, 20, 2],
        [50, 20, 25, 5],
        [50, 20, 35, 10],
        [50, 25, 20, 4],
        [50, 25, 40, 8],
        [50, 30, 24, 2],
        [50, 30, 40, 5],
        [50, 35, 24, 10],
        [50, 40, 15, 4],
        [50, 40, 24, 8],
        [50, 40, 30, 2],
        [50, 40, 40, 5],
        [60, 20, 20, 10],
        [60, 20, 40, 8],
        [60, 25, 24, 2],
        [60, 25, 40, 5],
        [60, 30, 20, 10],
        [60, 30, 30, 4],
        [60, 30, 40, 8],
        [60, 35, 30, 2],
        [60, 40, 15, 5],
        [60, 40, 25, 10],
        [60, 40, 35, 4],
        [75, 20, 20, 8],
        [75, 20, 30, 2],
        [75, 25, 24, 5],
      ],
      render([l, w, h, den], S) {
        const cm3 = l * w * h, litres = cm3 / 1000, containers = litres * den;
        const svg = `<svg viewBox="0 0 330 124" width="318" height="120" aria-label="Container and fish tank">
          <g transform="translate(10, 26)">
            <ellipse cx="32" cy="10" rx="24" ry="7" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="8" y1="10" x2="8" y2="66" stroke="#111" stroke-width="1.3"/>
            <line x1="56" y1="10" x2="56" y2="66" stroke="#111" stroke-width="1.3"/>
            <path d="M8 66 A24 7 0 0 0 56 66" fill="none" stroke="#111" stroke-width="1.3"/>
            <text x="32" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">1/${den} litre</text>
            <text x="32" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Container</text>
          </g>
          <g transform="translate(108, 12)">
            <polygon points="8,24 36,6 176,6 148,24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="8" y="24" width="140" height="58" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="148,24 176,6 176,64 148,82" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <text x="78" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${l} cm</text>
            <text x="184" y="42" font-family="Times New Roman, serif" font-size="13" font-weight="700">${h} cm</text>
            <text x="172" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${w} cm</text>
            <text x="78" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Fish Tank</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The container shown below (${S.frac(1, den)} litre) is used to fill the fish tank next to it.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">(a) What is the volume, in LITRES, of the fish tank? (1000 cm&sup3; = 1 litre) <em>(2 marks)</em><br>(b) How many full containers are needed to fill the tank completely? <em>(1 mark)</em></p>`,
          answer: { a: litres, b: containers },
          solutionHtml: `<b>Answer: (a) ${litres} litres, (b) ${containers} containers</b> — Volume = ${l} &times; ${w} &times; ${h} = ${cm3.toLocaleString()} cm&sup3; = <b>${litres} litres</b>. Containers = ${litres} &divide; 1/${den} = ${litres} &times; ${den} = <b>${containers}</b>.`,
        };
      },
    },

    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [127, 128],
      variants: [
        // [rightAngle, knownAngle, countX] -> (360 - rightAngle - knownAngle) / countX = x
        [90, 45, 3], [90, 60, 3], [90, 30, 3], [90, 75, 3],
        [90, 54, 3], [90, 36, 3], [90, 66, 3], [90, 48, 3],
        [90, 70, 4], [90, 50, 4], [90, 30, 4], [90, 90, 3],
        [90, 42, 3], [90, 84, 3], [90, 78, 3], [90, 110, 4],
        [90, 30, 2],
        [90, 24, 3],
        [90, 26, 4],
        [90, 30, 5],
        [90, 32, 2],
        [90, 40, 5],
        [90, 34, 2],
        [90, 34, 4],
        [90, 50, 5],
        [90, 36, 2],
        [90, 38, 4],
        [90, 60, 5],
        [90, 38, 2],
        [90, 42, 4],
        [90, 70, 5],
        [90, 40, 2],
        [90, 46, 4],
        [90, 80, 5],
        [90, 42, 2],
        [90, 90, 5],
        [90, 44, 2],
        [90, 54, 4],
        [90, 100, 5],
        [90, 46, 2],
        [90, 72, 3],
        [90, 58, 4],
        [90, 110, 5],
        [90, 48, 2],
        [90, 62, 4],
        [90, 120, 5],
        [90, 50, 2],
        [90, 66, 4],
        [90, 130, 5],
        [90, 52, 2],
        [90, 140, 5],
        [90, 54, 2],
        [90, 96, 3],
        [90, 74, 4],
        [90, 56, 2],
        [90, 102, 3],
        [90, 78, 4],
        [90, 58, 2],
        [90, 108, 3],
        [90, 82, 4],
        [90, 60, 2],
      ],
      render([ra, ka, nX]) {
        const xVal = (360 - ra - ka) / nX;
        const cx = 86, cy = 86, r = 68;
        // Start from left (180°), go counter-clockwise: 90° (bottom-left), ka° (bottom-right), then nX equal angles!
        const angles = [ra, ka];
        for (let i = 0; i < nX; i++) angles.push(xVal);
        let cur = 180; // degrees (standard screen coords: 0=right, 90=down, 180=left, 270=up)
        let lines = '', labels = '';
        angles.forEach((ang, idx) => {
          const rad = (cur * Math.PI) / 180;
          lines += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(rad)).toFixed(1)}" y2="${(cy + r * Math.sin(rad)).toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
          const mid = ((cur - ang / 2) * Math.PI) / 180;
          const lr = idx < 2 ? 32 : 28;
          const lbl = idx === 0 ? `${ra}&deg;` : idx === 1 ? `${ka}&deg;` : 'x&deg;';
          labels += `<text x="${(cx + lr * Math.cos(mid)).toFixed(1)}" y="${(cy + lr * Math.sin(mid) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>`;
          cur -= ang;
        });
        const svg = `<svg viewBox="0 0 172 172" width="160" height="160" aria-label="Angles around a point">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
          ${lines}${labels}</svg>`;
        const countWord = { 2: 'two', 3: 'three', 4: 'four', 5: 'five' }[nX] || String(nX);
        return {
          promptHtml: `<p class="q-text">The ${countWord} angles labelled <i>x</i>&deg; in the diagram below are equal in size.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Calculate the value of <i>x</i>.</p>`,
          answer: xVal,
          solutionHtml: `<b>Answer: ${xVal}&deg;</b> — Angles around a point sum to 360&deg;. ${nX}<i>x</i> = 360 &minus; (${ra} + ${ka}) = ${360 - ra - ka}; <i>x</i> = ${360 - ra - ka} &divide; ${nX} = <b>${xVal}</b>.`,
        };
      },
    },

    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        // [fromH, toH, cw (true=clockwise)]
        [9, 2, true], [12, 5, true], [3, 10, true], [6, 1, true],
        [8, 12, true], [10, 4, true], [7, 1, true], [11, 6, true],
        [9, 4, true], [2, 9, true], [4, 11, true], [5, 1, true],
        [3, 11, false], [12, 7, false], [9, 3, false], [6, 11, false],
        [1, 3, true],
        [3, 5, true],
        [5, 7, true],
        [7, 9, true],
        [9, 11, true],
        [11, 1, true],
        [1, 4, true],
        [3, 6, true],
        [5, 8, true],
        [7, 10, true],
        [9, 12, true],
        [11, 2, true],
        [1, 5, true],
        [3, 7, true],
        [5, 9, true],
        [7, 11, true],
        [9, 1, true],
        [11, 3, true],
        [1, 6, true],
        [3, 8, true],
        [5, 10, true],
        [7, 12, true],
        [11, 4, true],
        [1, 7, true],
        [3, 9, true],
        [5, 11, true],
        [9, 3, true],
        [11, 5, true],
        [1, 8, true],
        [5, 12, true],
        [7, 2, true],
        [1, 9, true],
        [3, 11, true],
        [7, 3, true],
        [9, 5, true],
        [11, 7, true],
        [1, 10, true],
        [3, 12, true],
        [5, 2, true],
        [7, 4, true],
        [9, 6, true],
        [11, 8, true],
        [1, 11, true],
        [3, 1, true],
        [5, 3, true],
      ],
      render([fromH, toH, cw]) {
        const steps = cw ? ((toH - fromH + 12) % 12 || 12) : ((fromH - toH + 12) % 12 || 12);
        const ans = steps * 30;
        const cx = 86, cy = 86, r = 56;
        let items = '';
        for (let h = 1; h <= 12; h++) {
          const a = (h * 30 - 90) * Math.PI / 180;
          items += `<line x1="${(cx + (r - 5) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 5) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          items += `<text x="${(cx + (r - 15) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 15) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${h}</text>`;
        }
        const hAng = (fromH * 30 - 90) * Math.PI / 180;
        const arcR = r + 13;
        const a1 = hAng;
        const a2 = a1 + (cw ? 1 : -1) * (Math.PI * 0.45);
        const x1 = cx + arcR * Math.cos(a1), y1 = cy + arcR * Math.sin(a1);
        const x2 = cx + arcR * Math.cos(a2), y2 = cy + arcR * Math.sin(a2);
        const svg = `<svg viewBox="0 0 172 172" width="160" height="160" aria-label="Clock angle turn">
          <defs><marker id="q37-ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${items}
          <line x1="${cx}" y1="${cy}" x2="${(cx + 34 * Math.cos(hAng)).toFixed(1)}" y2="${(cy + 34 * Math.sin(hAng)).toFixed(1)}" stroke="#111" stroke-width="2"/>
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="#111"/>
          <path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${arcR} ${arcR} 0 0 ${cw ? 1 : 0} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#q37-ar)"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The minute hand of a clock moved from ${fromH} to ${toH} in the direction of the arrow shown (${cw ? 'clockwise' : 'anti-clockwise'}).</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Through how many degrees did the minute hand move?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — Each 5-minute interval = 360&deg; &divide; 12 = 30&deg;. Moving ${cw ? 'clockwise' : 'anti-clockwise'} from ${fromH} to ${toH} is ${steps} intervals = ${steps} &times; 30&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },

    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement' },
        { key: 'b', label: '(b) Triangles to cover ABCD' },
        { key: 'c', label: '(c) Combined triangle type' },
      ],
      syllabusObj: [115, 125],
      variants: [
        // [cols, rows, triW, triH, moveType ('flip'|'slide'), combinedType]
        [4, 4, 2, 2, 'flip', 'Isosceles'],    // Original: 16 sq / 2 sq = 8 triangles, Flip/Reflection, Isosceles
        [6, 4, 2, 2, 'flip', 'Isosceles'],    // 24 / 2 = 12
        [4, 6, 2, 2, 'flip', 'Isosceles'],    // 24 / 2 = 12
        [6, 4, 3, 2, 'flip', 'Isosceles'],    // 24 / 3 = 8
        [4, 4, 2, 1, 'flip', 'Isosceles'],    // 16 / 1 = 16
        [6, 6, 3, 2, 'flip', 'Isosceles'],    // 36 / 3 = 12
        [4, 6, 2, 3, 'flip', 'Isosceles'],    // 24 / 3 = 8
        [6, 6, 3, 3, 'flip', 'Isosceles'],    // 36 / 4.5 = 8
        [8, 4, 2, 2, 'flip', 'Isosceles'],    // 32 / 2 = 16
        [4, 8, 2, 2, 'flip', 'Isosceles'],    // 32 / 2 = 16
        [6, 4, 2, 4, 'flip', 'Isosceles'],    // 24 / 4 = 6
        [8, 4, 4, 2, 'flip', 'Isosceles'],    // 32 / 4 = 8
        [6, 6, 2, 3, 'flip', 'Isosceles'],    // 36 / 3 = 12
        [4, 6, 2, 1, 'flip', 'Isosceles'],    // 24 / 1 = 24
        [8, 6, 4, 3, 'flip', 'Isosceles'],    // 48 / 6 = 8
        [6, 8, 3, 2, 'flip', 'Isosceles'],    // 48 / 3 = 16
        [4, 2, 1, 2, 'flip', 'Isosceles'],
        [4, 2, 2, 1, 'flip', 'Isosceles'],
        [4, 3, 1, 3, 'flip', 'Isosceles'],
        [4, 3, 2, 1, 'flip', 'Isosceles'],
        [4, 3, 2, 3, 'flip', 'Isosceles'],
        [4, 4, 1, 2, 'flip', 'Isosceles'],
        [4, 4, 1, 4, 'flip', 'Isosceles'],
        [4, 4, 2, 4, 'flip', 'Isosceles'],
        [4, 5, 1, 5, 'flip', 'Isosceles'],
        [4, 5, 2, 1, 'flip', 'Isosceles'],
        [4, 5, 2, 5, 'flip', 'Isosceles'],
        [4, 6, 1, 2, 'flip', 'Isosceles'],
        [4, 6, 1, 3, 'flip', 'Isosceles'],
        [4, 6, 1, 6, 'flip', 'Isosceles'],
        [4, 6, 2, 6, 'flip', 'Isosceles'],
        [4, 7, 1, 7, 'flip', 'Isosceles'],
        [4, 7, 2, 7, 'flip', 'Isosceles'],
        [4, 8, 1, 2, 'flip', 'Isosceles'],
        [4, 8, 1, 4, 'flip', 'Isosceles'],
        [4, 8, 1, 8, 'flip', 'Isosceles'],
        [4, 8, 2, 4, 'flip', 'Isosceles'],
        [4, 8, 2, 8, 'flip', 'Isosceles'],
        [5, 2, 1, 2, 'flip', 'Isosceles'],
        [5, 3, 1, 3, 'flip', 'Isosceles'],
        [5, 4, 1, 2, 'flip', 'Isosceles'],
        [5, 4, 1, 4, 'flip', 'Isosceles'],
        [5, 5, 1, 5, 'flip', 'Isosceles'],
        [5, 6, 1, 2, 'flip', 'Isosceles'],
        [5, 6, 1, 3, 'flip', 'Isosceles'],
        [5, 6, 1, 6, 'flip', 'Isosceles'],
        [5, 7, 1, 7, 'flip', 'Isosceles'],
        [5, 8, 1, 2, 'flip', 'Isosceles'],
        [5, 8, 1, 4, 'flip', 'Isosceles'],
        [5, 8, 1, 8, 'flip', 'Isosceles'],
        [6, 2, 1, 2, 'flip', 'Isosceles'],
        [6, 2, 2, 1, 'flip', 'Isosceles'],
        [6, 2, 3, 1, 'flip', 'Isosceles'],
        [6, 2, 3, 2, 'flip', 'Isosceles'],
        [6, 3, 1, 3, 'flip', 'Isosceles'],
        [6, 3, 2, 1, 'flip', 'Isosceles'],
        [6, 3, 2, 3, 'flip', 'Isosceles'],
        [6, 3, 3, 1, 'flip', 'Isosceles'],
        [6, 4, 1, 2, 'flip', 'Isosceles'],
        [6, 4, 1, 4, 'flip', 'Isosceles'],
        [6, 4, 2, 1, 'flip', 'Isosceles'],
      ],
      render([cols, rows, tw, th, mv, triType]) {
        const cw = Math.round(168 / cols), ch = Math.round(112 / rows), ox = 24, oy = 20;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cw}" y1="${oy}" x2="${ox + c * cw}" y2="${oy + rows * ch}" stroke="#111" stroke-width="1"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * ch}" x2="${ox + cols * cw}" y2="${oy + r * ch}" stroke="#111" stroke-width="1"/>`;
        const tPts = `${ox},${oy + th * ch} ${ox + tw * cw},${oy} ${ox + tw * cw},${oy + th * ch}`;
        const sPts = `${ox + tw * cw},${oy} ${ox + 2 * tw * cw},${oy + th * ch} ${ox + tw * cw},${oy + th * ch}`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cw} ${oy * 2 + rows * ch}" width="218" height="156" aria-label="Grid rectangle ABCD with triangles T and S">
          <defs><pattern id="q38-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.3"/></pattern></defs>
          <polygon points="${tPts}" fill="url(#q38-h)" stroke="#111" stroke-width="1.6"/>
          <polygon points="${sPts}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          ${g}
          <polygon points="${tPts}" fill="none" stroke="#111" stroke-width="1.8"/>
          <polygon points="${sPts}" fill="none" stroke="#111" stroke-width="1.8"/>
          <text x="${ox + tw * cw * 0.68}" y="${oy + th * ch * 0.78}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">T</text>
          <text x="${ox + tw * cw * 1.32}" y="${oy + th * ch * 0.78}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="${ox - 10}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
          <text x="${ox + cols * cw + 4}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
          <text x="${ox + cols * cw + 4}" y="${oy + rows * ch + 14}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">C</text>
          <text x="${ox - 10}" y="${oy + rows * ch + 14}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">D</text>
        </svg>`;
        const coverCount = (cols * rows) / ((tw * th) / 2);
        return {
          promptHtml: '<p class="q-text">The shaded triangle <b>T</b> below was moved to the position of triangle <b>S</b>.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">
            (a) Name the movement. <em>(1 mark)</em><br>
            (b) How many shaded triangles EXACTLY like T would completely cover the rectangle ABCD? <em>(1 mark)</em><br>
            (c) Choose the term from the list below which BEST describes the triangle formed when T and S are combined as shown above: <b>Right-angled &nbsp;&nbsp; Isosceles &nbsp;&nbsp; Equilateral</b> <em>(1 mark)</em></p>`,
          answer: {
            a: ['Flip', 'Reflection', 'reflect', 'reflected', 'flipped'],
            b: coverCount,
            c: [triType, `${triType.toLowerCase()} triangle`],
          },
          solutionHtml: `<b>Answer: (a) Flip (or Reflection), (b) ${coverCount}, (c) ${triType}</b> — Area of ABCD = ${cols * rows} grid squares; Area of T = (${tw}&times;${th})&divide;2 = ${(tw * th) / 2} squares; ${cols * rows} &divide; ${(tw * th) / 2} = <b>${coverCount}</b> triangles. T and S share a vertical line of symmetry so the two slanted sides are equal (<b>${triType}</b>).`,
        };
      },
    },

    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        // 6 cols (0..6) x 7 rows (0..7), XY at c=3; left polyline from E to A
        [[3, 1], [1, 1], [2, 3], [2, 4], [3, 5]], // Original: E(3,1)-D(1,1)-C(2,3)-B(2,4)-A(3,5)
        [[3, 1], [1, 1], [1, 3], [2, 4], [3, 6]],
        [[3, 1], [2, 1], [1, 3], [2, 5], [3, 5]],
        [[3, 1], [1, 2], [2, 3], [1, 5], [3, 6]],
        [[3, 1], [0, 2], [2, 3], [1, 4], [3, 6]],
        [[3, 1], [1, 1], [2, 2], [1, 4], [3, 5]],
        [[3, 1], [2, 2], [1, 2], [1, 5], [3, 6]],
        [[3, 1], [1, 1], [0, 3], [2, 4], [3, 6]],
        [[3, 1], [1, 2], [1, 4], [2, 5], [3, 6]],
        [[3, 1], [2, 1], [1, 2], [2, 4], [3, 5]],
        [[3, 1], [1, 1], [2, 3], [1, 5], [3, 6]],
        [[3, 1], [0, 1], [1, 3], [2, 4], [3, 5]],
        [[3, 2], [1, 1], [2, 3], [1, 4], [3, 6]],
        [[3, 1], [1, 2], [2, 4], [2, 5], [3, 6]],
        [[3, 1], [2, 2], [0, 3], [2, 5], [3, 6]],
        [[3, 1], [1, 1], [1, 4], [2, 4], [3, 5]],
        [[3, 0], [0, 0], [1, 1], [0, 2], [3, 5]],
        [[3, 0], [2, 0], [0, 1], [1, 3], [3, 5]],
        [[3, 0], [0, 0], [2, 1], [0, 5], [3, 5]],
        [[3, 0], [2, 0], [0, 2], [2, 3], [3, 5]],
        [[3, 0], [1, 0], [2, 2], [0, 5], [3, 5]],
        [[3, 0], [0, 0], [1, 3], [2, 5], [3, 5]],
        [[3, 0], [2, 1], [0, 2], [2, 3], [3, 5]],
        [[3, 0], [2, 1], [0, 2], [1, 5], [3, 5]],
        [[3, 0], [2, 1], [1, 3], [2, 5], [3, 5]],
        [[3, 0], [2, 2], [1, 3], [2, 5], [3, 5]],
        [[3, 0], [1, 0], [2, 1], [0, 3], [3, 6]],
        [[3, 0], [2, 0], [1, 1], [2, 4], [3, 6]],
        [[3, 0], [1, 0], [0, 1], [1, 6], [3, 6]],
        [[3, 0], [2, 0], [0, 2], [2, 3], [3, 6]],
        [[3, 0], [1, 0], [0, 2], [2, 5], [3, 6]],
        [[3, 0], [2, 0], [1, 2], [0, 6], [3, 6]],
        [[3, 0], [1, 0], [2, 3], [0, 5], [3, 6]],
        [[3, 0], [0, 0], [2, 4], [1, 5], [3, 6]],
        [[3, 0], [2, 0], [0, 4], [2, 6], [3, 6]],
        [[3, 0], [1, 1], [2, 2], [0, 4], [3, 6]],
        [[3, 0], [0, 1], [2, 2], [1, 6], [3, 6]],
        [[3, 0], [0, 1], [2, 3], [0, 5], [3, 6]],
        [[3, 0], [0, 1], [2, 4], [0, 5], [3, 6]],
        [[3, 0], [2, 1], [0, 4], [1, 6], [3, 6]],
        [[3, 0], [2, 2], [0, 3], [1, 5], [3, 6]],
        [[3, 0], [1, 2], [0, 4], [2, 5], [3, 6]],
        [[3, 0], [1, 0], [0, 1], [1, 2], [3, 7]],
        [[3, 0], [0, 0], [1, 1], [0, 4], [3, 7]],
        [[3, 0], [2, 0], [0, 1], [1, 5], [3, 7]],
        [[3, 0], [0, 0], [2, 1], [0, 7], [3, 7]],
        [[3, 0], [1, 0], [2, 2], [1, 3], [3, 7]],
        [[3, 0], [0, 0], [2, 2], [0, 5], [3, 7]],
        [[3, 0], [1, 0], [2, 2], [1, 6], [3, 7]],
        [[3, 0], [0, 0], [1, 3], [0, 4], [3, 7]],
        [[3, 0], [1, 0], [2, 3], [0, 5], [3, 7]],
        [[3, 0], [0, 0], [2, 3], [0, 7], [3, 7]],
        [[3, 0], [2, 0], [0, 4], [2, 5], [3, 7]],
        [[3, 0], [1, 0], [0, 4], [1, 7], [3, 7]],
        [[3, 0], [2, 0], [1, 5], [0, 6], [3, 7]],
        [[3, 0], [1, 1], [0, 2], [2, 3], [3, 7]],
        [[3, 0], [0, 1], [2, 2], [0, 5], [3, 7]],
        [[3, 0], [2, 1], [0, 2], [2, 6], [3, 7]],
        [[3, 0], [1, 1], [2, 3], [0, 4], [3, 7]],
        [[3, 0], [1, 1], [2, 3], [0, 6], [3, 7]],
        [[3, 0], [0, 1], [2, 4], [1, 5], [3, 7]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [6 - c, r]);
        const cell = 32, ox = 20, oy = 24;
        let g = '';
        for (let c = 0; c <= 6; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 7 * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= 7; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 6 * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 3 * cell;
        const lbls = ['E', 'D', 'C', 'B', 'A'];
        const vLbls = leftPts.map(([c, r], i) => `<text x="${ox + c * cell - 8}" y="${oy + r * cell + (i === 4 ? 12 : -4)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbls[i]}</text>`).join('');
        return {
          promptHtml: '<p class="q-text">The diagram below shows an incomplete shape. Complete the shape so that <b>XY</b> is a line of symmetry (click grid intersections on the right of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 6 * cell} ${oy * 2 + 7 * cell}" width="240" height="278" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="3" data-maxc="6" data-maxr="7">
            <defs><pattern id="q39-h" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.2"/></pattern></defs>
            <polygon points="${toStr(leftPts)}" fill="url(#q39-h)"/>
            ${g}
            <line x1="${xyX}" y1="${oy}" x2="${xyX}" y2="${oy + 7 * cell}" stroke="#111" stroke-width="2.2"/>
            <text x="${xyX}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">X</text>
            <text x="${xyX}" y="${oy + 7 * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Y</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.2"/>
            ${vLbls}
            <polyline class="sym-sol" points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${xyX - 8}" y="${oy - 8}" width="${3 * cell + 16}" height="${7 * cell + 16}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer (3 marks):</b> Reflect every vertex across <b>XY</b> (column 3): ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },

    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', unit: 'boys',
      syllabusObj: [180, 181],
      variants: [
        // [vCnt, fCnt, cCnt, keyVal]
        [4.5, 5.5, 6.5, 10], [3.5, 4.5, 5.5, 10], [4, 5.5, 6, 10], [3.5, 6, 4.5, 10],
        [5, 4.5, 5.5, 8], [3.5, 5.5, 4, 8], [4.5, 6, 5.5, 12], [2.5, 4.5, 5, 10],
        [4, 4.5, 6.5, 6], [5.5, 4, 4.5, 10], [3, 5.5, 6.5, 8], [4.5, 5, 5.5, 12],
        [3.5, 4, 6.5, 10], [5, 5.5, 4.5, 6], [4.5, 3.5, 6, 10], [2.5, 5.5, 6.5, 8],
        [2, 3, 4, 4],
        [2.5, 4.5, 6.5, 6],
        [3, 6, 4, 8],
        [3.5, 2.5, 6.5, 10],
        [4.5, 5.5, 6.5, 14],
        [5, 2, 4, 16],
        [5.5, 3.5, 6.5, 18],
        [6, 5, 4, 20],
        [2, 3, 4, 6],
        [2.5, 4.5, 6.5, 8],
        [3, 6, 4, 10],
        [3.5, 2.5, 6.5, 12],
        [4.5, 5.5, 6.5, 16],
        [5, 2, 4, 18],
        [5.5, 3.5, 6.5, 20],
        [6, 5, 4, 4],
        [2, 3, 4, 8],
        [2.5, 4.5, 6.5, 10],
        [3, 6, 4, 12],
        [3.5, 2.5, 6.5, 14],
        [4.5, 5.5, 6.5, 18],
        [5, 2, 4, 20],
        [5.5, 3.5, 6.5, 4],
        [6, 5, 4, 6],
        [2, 3, 4, 10],
        [2.5, 4.5, 6.5, 12],
        [3, 6, 4, 14],
        [3.5, 2.5, 6.5, 16],
        [4.5, 5.5, 6.5, 20],
        [5, 2, 4, 4],
        [5.5, 3.5, 6.5, 6],
        [6, 5, 4, 8],
        [2, 3, 4, 12],
        [2.5, 4.5, 6.5, 14],
        [3, 6, 4, 16],
        [3.5, 2.5, 6.5, 18],
        [4.5, 5.5, 6.5, 4],
        [5, 2, 4, 6],
        [5.5, 3.5, 6.5, 8],
        [6, 5, 4, 10],
        [2, 3, 4, 14],
        [2.5, 4.5, 6.5, 16],
        [3, 6, 4, 18],
        [3.5, 2.5, 6.5, 20],
        [4.5, 5.5, 6.5, 6],
      ],
      render([v, f, c, key]) {
        const rows = [['Volleyball', v], ['Football', f], ['Cricket', c]];
        const total = Math.round((v + f + c) * key);
        const stick = (x, y, half) => half
          ? `<g transform="translate(${x},${y})"><path d="M0 -10 A4.5 4.5 0 0 0 0 -1" fill="none" stroke="#111" stroke-width="1.3"/><line x1="0" y1="-1" x2="0" y2="7" stroke="#111" stroke-width="1.3"/><line x1="-5" y1="2" x2="0" y2="2" stroke="#111" stroke-width="1.3"/><line x1="0" y1="7" x2="-4" y2="14" stroke="#111" stroke-width="1.3"/></g>`
          : `<g transform="translate(${x},${y})"><circle cx="0" cy="-5.5" r="4.5" fill="#fff" stroke="#111" stroke-width="1.3"/><line x1="0" y1="-1" x2="0" y2="7" stroke="#111" stroke-width="1.3"/><line x1="-5" y1="2" x2="5" y2="2" stroke="#111" stroke-width="1.3"/><line x1="0" y1="7" x2="-4" y2="14" stroke="#111" stroke-width="1.3"/><line x1="0" y1="7" x2="4" y2="14" stroke="#111" stroke-width="1.3"/></g>`;
        const rowH = 38;
        const body = rows.map(([lbl, cnt], r) => {
          const y = 8 + r * rowH;
          const full = Math.floor(cnt), hasHalf = cnt - full >= 0.4;
          let figs = '';
          for (let i = 0; i < full; i++) figs += stick(108 + i * 24, y + 18, false);
          if (hasHalf) figs += stick(108 + full * 24, y + 18, true);
          return `<rect x="8" y="${y}" width="84" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <rect x="92" y="${y}" width="176" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="50" y="${y + 23}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lbl}</text>${figs}`;
        }).join('');
        const svg = `<svg viewBox="0 0 368 132" width="356" height="128" aria-label="Sports pictograph">
          ${body}
          ${stick(286, 26, false)}
          <text x="298" y="30" font-family="Times New Roman, serif" font-size="13" font-weight="700">= ${key} boys</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The pictograph shows the first choice of sports for boys in Standard 5.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many boys indicated their choice of sports?</p>`,
          answer: total,
          solutionHtml: `<b>Answer: ${total} boys</b> — Volleyball = ${v * key}, Football = ${f * key}, Cricket = ${c * key}. Total = ${v * key} + ${f * key} + ${c * key} = <b>${total} boys</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46, 5 marks each) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Potato pies', unit: '%' },
        { key: 'b', label: '(b) Total pies sold' },
        { key: 'c', label: '(c) More cheese than beef' },
      ],
      syllabusObj: [90, 95],
      variants: [
        // [cheesePct, beefPct, totalPies] (ensure cheesePct > beefPct and potatoCount integer)
        [30, 25, 200], [35, 20, 200], [40, 25, 200], [35, 25, 300],
        [45, 20, 200], [30, 15, 200], [40, 30, 300], [35, 15, 240],
        [50, 25, 160], [40, 20, 250], [30, 20, 180], [45, 30, 200],
        [35, 20, 160], [40, 15, 200], [30, 25, 400], [50, 30, 250],
        [30, 15, 100],
        [30, 15, 360],
        [30, 20, 120],
        [30, 20, 200],
        [30, 20, 320],
        [30, 25, 100],
        [30, 25, 360],
        [35, 10, 120],
        [35, 10, 240],
        [35, 10, 400],
        [35, 15, 160],
        [35, 15, 300],
        [35, 15, 500],
        [35, 20, 180],
        [35, 20, 320],
        [35, 25, 100],
        [35, 25, 200],
        [35, 25, 360],
        [35, 30, 120],
        [35, 30, 240],
        [35, 30, 400],
        [40, 10, 150],
        [40, 10, 240],
        [40, 10, 360],
        [40, 15, 120],
        [40, 15, 240],
        [40, 15, 400],
        [40, 20, 150],
        [40, 20, 240],
        [40, 20, 360],
        [40, 25, 120],
        [40, 25, 240],
        [40, 25, 400],
        [40, 30, 150],
        [40, 30, 240],
        [40, 30, 360],
        [40, 35, 120],
        [40, 35, 240],
        [40, 35, 400],
        [45, 10, 160],
        [45, 10, 300],
        [45, 10, 500],
        [45, 15, 180],
        [45, 15, 320],
        [45, 20, 100],
      ],
      render([chP, bfP, tot]) {
        const potP = 100 - chP - bfP;
        const potCnt = Math.round((potP / 100) * tot);
        const chCnt = Math.round((chP / 100) * tot);
        const bfCnt = Math.round((bfP / 100) * tot);
        const diff = chCnt - bfCnt;
        return {
          promptHtml: `<p class="q-text">At a school fair, ${chP}% of the pies sold had cheese filling, ${bfP}% had beef filling and the remaining ${potCnt} pies had potato filling.</p>
            <p class="q-text">(a) What percentage of pies had potato filling? <em>(1 mark)</em><br>
            (b) How many pies were sold at the fair? <em>(2 marks)</em><br>
            (c) How many MORE cheese pies than beef pies were sold at the fair? <em>(2 marks)</em></p>`,
          diagramHtml: '',
          answer: { a: potP, b: tot, c: diff },
          solutionHtml: `<b>Answer: (a) ${potP}%, (b) ${tot} pies, (c) ${diff} pies</b> — (a) 100% &minus; (${chP}% + ${bfP}%) = <b>${potP}%</b>. (b) ${potP}% = ${potCnt} pies &rArr; 100% = (${potCnt} &divide; ${potP}) &times; 100 = <b>${tot} pies</b>. (c) Cheese (${chCnt}) &minus; Beef (${bfCnt}) = <b>${diff}</b>.`,
        };
      },
    },

    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Largest number of pupils' },
        { key: 'b', label: '(b) Smallest number of three-seaters' },
        { key: 'c4', label: '(c) Four-seaters' },
        { key: 'c3', label: '(c) Three-seaters' },
      ],
      syllabusObj: [23, 31, 97],
      variants: [
        // [max4, max3, tuePupils, thuPupils] — EVERY variant verified to have a UNIQUE (x, y) for 4x+3y=thu with 1<=x<=max4, 1<=y<=max3!
        [5, 15, 38, 48],  // Original: (a)20, (b)6, (c)3 four-seaters & 12 three-seaters
        [5, 15, 35, 42],  // (a)20, (b)5, (c)3 & 10
        [5, 15, 41, 45],  // (a)20, (b)7, (c)3 & 11
        [5, 16, 44, 51],  // (a)20, (b)8, (c)3 & 13
        [5, 18, 32, 54],  // (a)20, (b)4, (c)3 & 14
        [5, 14, 29, 39],  // (a)20, (b)3, (c)3 & 9
        [4, 15, 34, 41],  // (a)16, (b)6, (c)2 & 11 (4*2+3*11=41; x=5>4 so UNIQUE!)
        [4, 15, 31, 38],  // (a)16, (b)5, (c)2 & 10
        [4, 15, 37, 44],  // (a)16, (b)7, (c)2 & 12
        [4, 16, 40, 47],  // (a)16, (b)8, (c)2 & 13
        [4, 14, 28, 36],  // (a)16, (b)4, (c)3 & 8
        [4, 15, 35, 42],  // (a)16, (b)7 (ceil 19/3=7), (c)3 & 10
        [5, 15, 36, 36],  // (a)20, (b)6 (ceil 16/3=6), (c)3 & 8
        [5, 16, 40, 57],  // (a)20, (b)7 (ceil 20/3=7), (c)3 & 15
        [4, 15, 33, 39],  // (a)16, (b)6 (ceil 17/3=6), (c)3 & 9
        [5, 14, 34, 33],  // (a)20, (b)5 (ceil 14/3=5), (c)3 & 7
        [3, 10, 32, 25],
        [3, 11, 31, 30],
        [3, 12, 27, 32],
        [3, 13, 20, 31],
        [3, 14, 42, 27],
        [3, 14, 29, 46],
        [3, 15, 16, 39],
        [3, 16, 38, 29],
        [3, 16, 19, 48],
        [3, 17, 41, 35],
        [3, 17, 19, 54],
        [3, 18, 41, 38],
        [3, 18, 16, 57],
        [3, 19, 38, 38],
        [3, 19, 57, 57],
        [3, 20, 32, 35],
        [3, 20, 51, 54],
        [4, 10, 30, 32],
        [4, 11, 28, 39],
        [4, 12, 23, 43],
        [4, 13, 45, 45],
        [4, 14, 38, 44],
        [4, 15, 27, 39],
        [4, 16, 52, 32],
        [4, 16, 40, 58],
        [4, 17, 26, 50],
        [4, 18, 50, 36],
        [4, 18, 33, 63],
        [4, 19, 59, 48],
        [4, 20, 37, 29],
        [4, 20, 65, 57],
        [5, 10, 29, 40],
        [5, 11, 26, 49],
        [5, 13, 44, 33],
        [5, 14, 47, 42],
        [5, 15, 47, 48],
        [5, 17, 38, 51],
        [5, 18, 29, 48],
        [5, 19, 64, 42],
        [5, 20, 52, 33],
        [5, 20, 45, 76],
        [6, 11, 37, 49],
        [6, 13, 45, 52],
        [6, 15, 62, 52],
        [6, 16, 32, 66],
      ],
      render([max4, max3, tue, thu]) {
        const a = max4 * 4;
        const b = Math.ceil((tue - a) / 3);
        let c4 = 0, c3 = 0;
        for (let x = 1; x <= max4; x++) {
          const rem = thu - 4 * x;
          if (rem > 0 && rem % 3 === 0 && rem / 3 <= max3) { c4 = x; c3 = rem / 3; break; }
        }
        const words = {
          3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine',
          10: 'ten', 11: 'eleven', 12: 'twelve', 13: 'thirteen', 14: 'fourteen',
          15: 'fifteen', 16: 'sixteen', 17: 'seventeen', 18: 'eighteen', 19: 'nineteen', 20: 'twenty',
        };
        return {
          promptHtml: `<p class="q-text">The pupils in Standard Five are seated on benches which can seat either 4 pupils (four-seaters) or 3 pupils (three-seaters). ${words[max4]} four-seaters and ${words[max3]} three-seaters are available.</p>
            <p class="q-text">(a) What is the LARGEST number of pupils that can be seated if ONLY the four-seaters are used? <em>(1 mark)</em><br>
            (b) On Tuesday, ${tue} pupils are to be seated and ALL the four-seaters MUST be used. What is the SMALLEST number of three-seaters that are needed? <em>(2 marks)</em><br>
            (c) On Thursday, ${thu} pupils are to be seated. How many of EACH type of benches are needed so that ALL seats are occupied and BOTH types of benches are used? <em>(2 marks)</em></p>`,
          diagramHtml: '',
          answer: { a, b, c4, c3 },
          solutionHtml: `<b>Answer: (a) ${a}, (b) ${b}, (c) ${c4} four-seaters and ${c3} three-seaters</b> — (a) ${max4} &times; 4 = <b>${a}</b>. (b) Remaining = ${tue} &minus; ${a} = ${tue - a} pupils &rArr; &lceil;${tue - a} &divide; 3&rceil; = <b>${b}</b> three-seaters. (c) 4(${c4}) + 3(${c3}) = ${4 * c4} + ${3 * c3} = ${thu}.`,
        };
      },
    },

    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of one sheet', unit: 'cm²' },
        { key: 'b', label: '(b) Largest number of tickets' },
        { key: 'c', label: '(c) Sheets of bristol board' },
      ],
      syllabusObj: [150, 154, 25],
      variants: [
        // [name, sheetL, sheetW, ticL, ticW, price, sheetsUsed]
        ['Daniel', 60, 45, 9, 3, 10, 5],  // Original: 2700, 100, $5000 -> 5 sheets
        ['Kiran', 60, 40, 8, 5, 10, 4],   // 2400, 60, $2400 -> 4
        ['Maya', 50, 36, 9, 5, 10, 6],    // 1800, 40, $2400 -> 6
        ['Tariq', 72, 40, 8, 6, 15, 5],   // 2880, 60, $4500 -> 5
        ['Ria', 60, 42, 7, 4, 10, 4],     // 2520, 90, $3600 -> 4
        ['Devon', 54, 40, 9, 4, 12, 5],   // 2160, 60, $3600 -> 5
        ['Zara', 64, 45, 9, 4, 10, 6],    // 2880, 80, $4800 -> 6
        ['Liam', 48, 35, 7, 4, 10, 7],    // 1680, 60, $4200 -> 7
        ['Sasha', 70, 48, 8, 5, 10, 5],   // 3360, 84, $4200 -> 5
        ['Aron', 60, 36, 9, 4, 15, 4],    // 2160, 60, $3600 -> 4
        ['Nadia', 56, 45, 9, 4, 10, 5],   // 2520, 70, $3500 -> 5
        ['Joel', 75, 40, 10, 5, 12, 6],   // 3000, 60, $4320 -> 6
        ['Tessa', 60, 48, 8, 6, 10, 8],   // 2880, 60, $4800 -> 8
        ['Carl', 80, 45, 9, 5, 10, 5],    // 3600, 80, $4000 -> 5
        ['Lia', 50, 42, 7, 5, 15, 4],     // 2100, 60, $3600 -> 4
        ['Ravi', 64, 36, 8, 4, 10, 5],    // 2304, 72, $3600 -> 5
        ['Kevon', 30, 28, 6, 4, 5, 3],
        ['Darius', 36, 28, 6, 4, 15, 7],
        ['Jaden', 42, 32, 6, 4, 10, 4],
        ['Isaiah', 48, 32, 6, 4, 5, 8],
        ['Nathan', 54, 32, 6, 4, 15, 5],
        ['Kieran', 60, 32, 6, 4, 10, 9],
        ['Elijah', 40, 32, 8, 4, 5, 6],
        ['Talia', 48, 36, 8, 4, 15, 3],
        ['Farah', 56, 36, 8, 4, 10, 7],
        ['Malia', 64, 36, 8, 4, 5, 4],
        ['Chantal', 72, 36, 8, 4, 15, 8],
        ['Alisha', 80, 36, 8, 4, 10, 5],
        ['Sunita', 45, 40, 8, 5, 5, 9],
        ['Celine', 48, 40, 8, 5, 15, 6],
        ['Kevon', 56, 35, 8, 5, 10, 3],
        ['Darius', 64, 30, 8, 5, 5, 7],
        ['Jaden', 64, 50, 8, 5, 15, 4],
        ['Isaiah', 72, 45, 8, 5, 10, 8],
        ['Nathan', 80, 40, 8, 5, 5, 5],
        ['Kieran', 54, 30, 9, 3, 15, 9],
        ['Elijah', 90, 30, 9, 3, 10, 6],
        ['Talia', 45, 40, 9, 4, 5, 3],
        ['Farah', 54, 40, 9, 4, 15, 7],
        ['Malia', 63, 40, 9, 4, 10, 4],
        ['Chantal', 72, 40, 9, 4, 5, 8],
        ['Alisha', 81, 40, 9, 4, 15, 5],
        ['Sunita', 90, 40, 9, 4, 10, 9],
        ['Celine', 50, 45, 9, 5, 5, 6],
        ['Kevon', 54, 45, 9, 5, 15, 3],
        ['Darius', 63, 40, 9, 5, 10, 7],
        ['Jaden', 72, 35, 9, 5, 5, 4],
        ['Isaiah', 81, 30, 9, 5, 15, 8],
        ['Nathan', 81, 50, 9, 5, 10, 5],
        ['Kieran', 90, 45, 9, 5, 5, 9],
        ['Elijah', 50, 36, 10, 4, 15, 6],
        ['Talia', 60, 36, 10, 4, 10, 3],
        ['Farah', 70, 36, 10, 4, 5, 7],
        ['Malia', 80, 36, 10, 4, 15, 4],
        ['Chantal', 90, 36, 10, 4, 10, 8],
        ['Alisha', 50, 40, 10, 5, 5, 5],
        ['Sunita', 60, 40, 10, 5, 15, 9],
        ['Celine', 70, 35, 10, 5, 10, 6],
        ['Kevon', 80, 30, 10, 5, 5, 3],
        ['Darius', 80, 50, 10, 5, 15, 7],
        ['Jaden', 90, 45, 10, 5, 10, 4],
      ],
      render([name, sl, sw, tl, tw, price, sheets]) {
        const area = sl * sw;
        const opt1 = Math.floor(sl / tl) * Math.floor(sw / tw);
        const opt2 = Math.floor(sl / tw) * Math.floor(sw / tl);
        const perSheet = Math.max(opt1, opt2);
        const collected = sheets * perSheet * price;
        return {
          promptHtml: `<p class="q-text">${name} is making tickets for the drama club from sheets of bristol board measuring ${sl} cm by ${sw} cm.</p>
            <p class="q-text">(a) Calculate the area of ONE sheet of bristol board. <em>(1 mark)</em><br>
            (b) What is the LARGEST number of tickets measuring ${tl} cm by ${tw} cm that ${name} can make from ONE sheet of bristol board? <em>(2 marks)</em><br>
            (c) A ticket cost $${price.toFixed(2)}. ${name} collected $${collected.toFixed(2)} when all the tickets were sold. How many sheets of bristol board were used? <em>(2 marks)</em></p>`,
          diagramHtml: '',
          answer: { a: area, b: perSheet, c: sheets },
          solutionHtml: `<b>Answer: (a) ${area} cm&sup2;, (b) ${perSheet} tickets, (c) ${sheets} sheets</b> — (a) ${sl} &times; ${sw} = <b>${area} cm&sup2;</b>. (b) Best layout gives <b>${perSheet}</b> tickets per sheet (${area} &divide; ${tl * tw} = ${perSheet}). (c) Tickets sold = $${collected} &divide; $${price} = ${sheets * perSheet}; Sheets = ${sheets * perSheet} &divide; ${perSheet} = <b>${sheets}</b>.`,
        };
      },
    },

    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of meal', prefix: '$' },
        { key: 'b_tot', label: '(b) Total spent', prefix: '$' },
        { key: 'b_combo', label: '(b) Combination (pizza, ice cream, drink)' },
      ],
      syllabusObj: [18, 25, 97],
      variants: [
        // [pPrice, iPrice, dPrice, mP, mI, mD, note, change]
        [8, 5, 4, 3, 2, 1, 50, 20],  // Original: Mark = $38; Sandy spends $30 (1,2,3 or 2,2,1)
        [9, 5, 4, 2, 2, 1, 50, 18],  // Mark = $32; spends $32 (2,2,1 -> wait 18+10+4=32)
        [8, 6, 4, 3, 1, 2, 50, 16],  // Mark = $38; spends $34 (2,1,3 or 1,3,2)
        [10, 5, 4, 2, 2, 1, 50, 17], // Mark = $34; spends $33 (2,1,2 or 1,3,2)
        [8, 5, 3, 3, 2, 2, 50, 19],  // Mark = $40; spends $31 (2,1,3 or 1,3,2)
        [7, 5, 4, 3, 2, 1, 50, 22],  // Mark = $35; spends $28 (2,2,1)
        [9, 6, 4, 2, 2, 1, 50, 16],  // Mark = $34; spends $34 (2,2,1)
        [8, 4, 3, 3, 2, 2, 50, 21],  // Mark = $38; spends $29 (2,1,3 or 1,3,3)
        [10, 6, 4, 2, 1, 2, 50, 14], // Mark = $34; spends $36 (2,2,1 or 1,3,2)
        [8, 5, 5, 3, 1, 2, 50, 19],  // Mark = $39; spends $31 (2,1,2 or 2,2,1)
        [9, 5, 3, 2, 3, 1, 50, 18],  // Mark = $36; spends $32 (2,1,3 or 1,4,1)
        [7, 6, 4, 3, 2, 1, 50, 19],  // Mark = $37; spends $31 (1,2,3 or 3,1,1)
        [10, 5, 3, 2, 2, 2, 50, 14], // Mark = $36; spends $36 (2,2,2 or 1,4,2)
        [8, 6, 5, 3, 2, 1, 50, 15],  // Mark = $41; spends $35 (2,1,3 or 1,2,3)
        [9, 4, 3, 3, 2, 1, 50, 21],  // Mark = $38; spends $29 (2,2,1 or 1,2,4)
        [12, 5, 4, 2, 2, 1, 50, 13], // Mark = $38; spends $37 (2,1,2 or 1,3,2 -> 12+15+8=35; wait 24+5+8=37!)
        [7, 4, 2, 2, 2, 3, 50, 26],
        [8, 7, 2, 3, 3, 1, 100, 63],
        [9, 5, 3, 4, 1, 2, 50, 24],
        [10, 7, 2, 2, 2, 3, 100, 61],
        [11, 9, 8, 3, 3, 1, 50, 22],
        [12, 11, 9, 4, 1, 2, 100, 59],
        [14, 5, 4, 3, 3, 1, 100, 57],
        [7, 4, 2, 4, 1, 2, 50, 18],
        [9, 4, 2, 3, 3, 1, 50, 16],
        [11, 5, 2, 2, 2, 3, 50, 14],
        [12, 11, 4, 3, 3, 1, 100, 51],
        [14, 9, 7, 2, 2, 3, 100, 49],
        [13, 7, 2, 3, 3, 1, 50, 22],
        [7, 4, 2, 2, 2, 3, 50, 20],
        [9, 7, 2, 4, 1, 2, 50, 18],
        [11, 4, 2, 3, 3, 1, 50, 16],
        [12, 11, 3, 4, 1, 2, 100, 63],
        [13, 4, 2, 2, 2, 3, 50, 14],
        [14, 7, 2, 3, 3, 1, 100, 61],
        [9, 6, 4, 3, 3, 1, 50, 10],
        [10, 7, 2, 4, 1, 2, 100, 57],
        [11, 7, 2, 2, 2, 3, 50, 26],
        [14, 11, 8, 2, 2, 3, 100, 53],
        [7, 4, 2, 3, 3, 1, 50, 22],
        [9, 5, 2, 2, 2, 3, 50, 20],
        [12, 11, 2, 2, 2, 3, 100, 47],
        [13, 7, 2, 3, 3, 1, 50, 16],
        [14, 5, 3, 4, 1, 2, 100, 45],
        [9, 4, 2, 4, 1, 2, 50, 12],
        [11, 6, 2, 3, 3, 1, 50, 10],
        [14, 9, 4, 3, 3, 1, 100, 37],
        [7, 4, 2, 4, 1, 2, 50, 24],
        [8, 7, 2, 2, 2, 3, 100, 63],
        [10, 7, 2, 4, 1, 2, 100, 61],
        [7, 4, 2, 3, 3, 1, 50, 16],
        [9, 7, 2, 2, 2, 3, 50, 14],
        [11, 5, 3, 4, 1, 2, 50, 12],
        [12, 11, 5, 2, 2, 3, 100, 51],
        [13, 7, 2, 3, 3, 1, 50, 10],
        [14, 11, 10, 3, 3, 1, 100, 41],
        [9, 5, 4, 3, 3, 1, 50, 16],
        [11, 4, 2, 2, 2, 3, 50, 14],
        [14, 5, 2, 2, 2, 3, 100, 61],
        [9, 4, 2, 2, 2, 3, 50, 26],
        [10, 7, 2, 3, 3, 1, 100, 57],
      ],
      render([pP, iP, dP, mP, mI, mD, note, chg]) {
        const markCost = mP * pP + mI * iP + mD * dP;
        const spend = note - chg;
        const combos = [];
        for (let p = 1; p * pP < spend; p++) {
          for (let i = 1; p * pP + i * iP < spend; i++) {
            const rem = spend - p * pP - i * iP;
            if (rem > 0 && rem % dP === 0) combos.push(`${p} pizza ($${p * pP}), ${i} ice cream ($${i * iP}), ${rem / dP} drink ($${rem})`);
          }
        }
        const svg = `<svg viewBox="0 0 340 104" width="328" height="100" aria-label="Menu items">
          <g transform="translate(54, 42)">
            <path d="M-36 -8 Q-12 -28 8 -18 L34 24 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="-8" cy="-4" r="4" fill="none" stroke="#111" stroke-width="1.1"/>
            <circle cx="6" cy="4" r="3.5" fill="none" stroke="#111" stroke-width="1.1"/>
            <circle cx="-18" cy="2" r="3" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="0" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${pP.toFixed(2)} per slice</text>
          </g>
          <g transform="translate(174, 42)">
            <polygon points="-14,0 14,0 0,32" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="0" cy="-14" r="14" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="0" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${iP.toFixed(2)} per scoop</text>
          </g>
          <g transform="translate(284, 42)">
            <polygon points="-16,-8 16,-8 11,30 -11,30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <ellipse cx="0" cy="-8" rx="16" ry="5" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="4" y1="-8" x2="18" y2="-28" stroke="#111" stroke-width="2.4"/>
            <text x="0" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${dP.toFixed(2)}</text>
          </g>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The diagrams below show the cost of a slice of pizza, a scoop of ice cream and a drink.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">
            (a) Mark has ${mP} slices of pizza, ${mD} drink${mD > 1 ? 's' : ''} and ${mI} scoop${mI > 1 ? 's' : ''} of ice cream. Calculate the cost of his meal. <em>(2 marks)</em><br>
            (b) Sandy wishes to get exactly $${chg.toFixed(2)} in change from a $${note.toFixed(2)} note after purchasing a meal. Suggest a possible combination of the THREE items that she can buy, and state the Total spent. <em>(3 marks)</em></p>`,
          answer: { a: markCost, b_tot: spend, b_combo: null },
          solutionHtml: `<b>Answer: (a) $${markCost.toFixed(2)}, (b) Total = $${spend.toFixed(2)}</b> — (a) (${mP}&times;$${pP}) + (${mD}&times;$${dP}) + (${mI}&times;$${iP}) = $${mP * pP} + $${mD * dP} + $${mI * iP} = <b>$${markCost.toFixed(2)}</b>. (b) Sandy spends $${note} &minus; $${chg} = <b>$${spend.toFixed(2)}</b>. Valid combinations (at least 1 of each): ${combos.join(' <b>OR</b> ')}.`,
        };
      },
    },

    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Units triangle A slid', unit: 'units' },
        { key: 'c', label: '(c) Name of combined shape' },
        { key: 'd', label: '(d) Number of right angles' },
      ],
      syllabusObj: [106, 111, 128],
      variants: [
        // [aLeft, aTopX, aRightP, bLeft, bRightR, h, shapeName, acceptedNames, rightAngles]
        [1, 3, 7, 9, 13, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],  // Original: slide=6, Trapezium, 2 right angles
        [1, 3, 6, 8, 11, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],  // slide=5
        [2, 4, 8, 10, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=6
        [1, 3, 5, 9, 11, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],  // slide=6
        [1, 2, 6, 8, 12, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],  // slide=6
        [2, 3, 7, 10, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=7
        [1, 1, 5, 9, 13, 2, 'Rectangle', ['Rectangle'], 4],       // A right triangle (1,3)-(1,1)-(5,3) + B (9,1)-(13,1)-(13,3) => slide=8, 4x2 Rectangle, 4 right angles!
        [2, 2, 6, 9, 13, 2, 'Rectangle', ['Rectangle'], 4],       // slide=7, Rectangle, 4 right angles
        [1, 1, 4, 9, 12, 2, 'Rectangle', ['Rectangle'], 4],       // slide=8, 3x2 Rectangle, 4 right angles
        [2, 2, 5, 8, 11, 2, 'Rectangle', ['Rectangle'], 4],       // slide=6, 3x2 Rectangle, 4 right angles
        [1, 1, 4, 10, 13, 3, 'Square', ['Square', 'Rectangle'], 4], // slide=9, 3x3 Square, 4 right angles
        [2, 2, 4, 9, 11, 2, 'Square', ['Square', 'Rectangle'], 4],  // slide=7, 2x2 Square, 4 right angles
        [1, 3, 7, 10, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=7
        [1, 4, 7, 10, 13, 3, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=6
        [2, 4, 7, 11, 14, 3, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=7
        [1, 2, 5, 10, 13, 3, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2], // slide=8
        [1, 2, 4, 5, 7, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 4, 5, 8, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 4, 6, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 2, 4, 12, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 4, 8, 11, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 5, 7, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 2, 5, 11, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 4, 11, 14, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 6, 8, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 2, 6, 11, 15, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 5, 6, 10, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 7, 9, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 2, 7, 12, 17, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 3, 8, 10, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 3, 5, 11, 13, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 5, 12, 16, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 9, 11, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 3, 6, 11, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 6, 8, 13, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 10, 12, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 3, 7, 12, 16, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [1, 1, 6, 11, 16, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 11, 13, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 4, 6, 7, 9, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 5, 6, 9, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 12, 14, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 4, 7, 8, 11, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 5, 9, 12, 2, 'Rectangle', ['Rectangle'], 4],
        [1, 1, 3, 13, 15, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 4, 8, 10, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 5, 12, 15, 2, 'Rectangle', ['Rectangle'], 4],
        [2, 2, 4, 5, 7, 2, 'Square', ['Square', 'Rectangle'], 4],
        [1, 4, 9, 13, 18, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 6, 8, 12, 2, 'Rectangle', ['Rectangle'], 4],
        [2, 2, 4, 6, 8, 2, 'Square', ['Square', 'Rectangle'], 4],
        [2, 3, 5, 12, 14, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 6, 11, 15, 2, 'Rectangle', ['Rectangle'], 4],
        [2, 2, 4, 7, 9, 2, 'Square', ['Square', 'Rectangle'], 4],
        [2, 3, 6, 12, 15, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 7, 8, 13, 2, 'Rectangle', ['Rectangle'], 4],
        [2, 2, 4, 8, 10, 2, 'Square', ['Square', 'Rectangle'], 4],
        [2, 3, 7, 13, 17, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [2, 2, 7, 11, 16, 2, 'Rectangle', ['Rectangle'], 4],
        [2, 4, 6, 8, 10, 2, 'Trapezium', ['Trapezium', 'Right-angled trapezium', 'Right trapezium', 'Trapezoid', 'Right trapezoid'], 2],
        [3, 3, 6, 7, 10, 2, 'Rectangle', ['Rectangle'], 4],
      ],
      render([aL, aT, aP, bL, bR, h, shName, shAcc, rAng]) {
        const slide = bR - aP;
        const cols = 19, rows = 5, c = 18, ox = 8, oy = 8;
        const topR = 1, botR = 1 + h;
        const drawGrid = (showA, shifted) => {
          let g = '';
          for (let i = 0; i <= cols; i++) g += `<line x1="${ox + i * c}" y1="${oy}" x2="${ox + i * c}" y2="${oy + rows * c}" stroke="#666" stroke-width="0.8"/>`;
          for (let j = 0; j <= rows; j++) g += `<line x1="${ox}" y1="${oy + j * c}" x2="${ox + cols * c}" y2="${oy + j * c}" stroke="#666" stroke-width="0.8"/>`;
          const dx = shifted ? slide : 0;
          const aPts = `${ox + (aL + dx) * c},${oy + botR * c} ${ox + (aT + dx) * c},${oy + topR * c} ${ox + (aP + dx) * c},${oy + botR * c}`;
          const bPts = `${ox + bL * c},${oy + topR * c} ${ox + bR * c},${oy + topR * c} ${ox + bR * c},${oy + botR * c}`;
          const aHtml = showA
            ? `<polygon points="${aPts}" fill="${shifted ? 'rgba(59,130,246,0.18)' : 'none'}" stroke="${shifted ? '#1d4ed8' : '#111'}" stroke-width="2.1"/>
               <text x="${ox + ((aL + aT + aP) / 3 + dx) * c}" y="${oy + (topR + h * 0.72) * c}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="${shifted ? '#1d4ed8' : '#111'}">A</text>
               ${shifted ? '' : `<text x="${ox + aP * c - 4}" y="${oy + botR * c + 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">P</text>`}`
            : '';
          return `<svg viewBox="0 0 ${ox * 2 + cols * c} ${oy * 2 + rows * c}" width="352" height="106" aria-label="Grid with triangles A and B">
            ${g}${aHtml}
            <polygon points="${bPts}" fill="none" stroke="#111" stroke-width="2.1"/>
            <text x="${ox + (bR - 0.55) * c}" y="${oy + (topR + 0.72) * c}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">B</text>
            ${showA && !shifted ? `<text x="${ox + bR * c + 5}" y="${oy + botR * c + 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">R</text>` : ''}
          </svg>`;
        };
        return {
          promptHtml: '<p class="q-text">On the grid below are 2 triangles labelled <b>A</b> and <b>B</b>.</p>',
          diagramHtml: `${drawGrid(true, false)}
            <p class="q-text" style="text-align:left;margin-top:6px;">Triangle A slides to the right until the corner at <b>P</b> touches the corner <b>R</b>.<br>
            (a) How many units did triangle A slide? <em>(1 mark)</em><br>
            (b) Sketch the combined shape on the grid below (Triangle B is drawn in position for you; check against the solution diagram). <em>(2 marks)</em></p>
            ${drawGrid(false, false)}
            <p class="q-text" style="text-align:left;margin-top:6px;">(c) What is the name given to the combined shape of the two triangles? <em>(1 mark)</em><br>
            (d) How many right angles are there in the combined shape? <em>(1 mark)</em></p>`,
          answer: { a: slide, c: shAcc, d: rAng },
          solutionHtml: `<b>Answer: (a) ${slide} units, (c) ${shName}, (d) ${rAng} right angles</b> — Sliding P from column ${aP} to R at column ${bR} moves A <b>${slide} units</b> right so its sloping edge matches B&rsquo;s hypotenuse, forming a <b>${shName}</b> with <b>${rAng}</b> right angles.<div style="margin-top:6px;">${drawGrid(true, true)}</div>`,
        };
      },
    },

    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Missing frequency (2 points)' },
        { key: 'b', label: '(b) Modal points scored' },
        { key: 'c', label: '(c) Total points (20 spins)' },
        { key: 'd', label: '(d) Mean points' },
      ],
      syllabusObj: [179, 180, 185, 188],
      variants: [
        // [name, f1, f2, f3, f4] — sum = 20, unique mode, clean terminating mean!
        ['Jeff', 1, 7, 3, 9],    // Original: tot=1+14+9+36=60, mean=3, mode=4
        ['Mark', 2, 6, 4, 8],    // tot=2+12+12+32=58, mean=2.9, mode=4
        ['Ria', 3, 5, 2, 10],    // tot=3+10+6+40=59, mean=2.95, mode=4
        ['Kiran', 4, 8, 5, 3],   // tot=4+16+15+12=47, mean=2.35, mode=2
        ['Maya', 2, 4, 9, 5],    // tot=2+8+27+20=57, mean=2.85, mode=3
        ['Devon', 1, 5, 6, 8],   // tot=1+10+18+32=61, mean=3.05, mode=4
        ['Tariq', 3, 8, 4, 5],   // tot=3+16+12+20=51, mean=2.55, mode=2
        ['Lia', 2, 6, 8, 4],     // tot=2+12+24+16=54, mean=2.7, mode=3
        ['Joel', 1, 6, 4, 9],    // tot=1+12+12+36=61, mean=3.05, mode=4
        ['Zara', 3, 4, 8, 5],    // tot=3+8+24+20=55, mean=2.75, mode=3
        ['Ravi', 2, 9, 3, 6],    // tot=2+18+9+24=53, mean=2.65, mode=2
        ['Nadia', 1, 4, 5, 10],  // tot=1+8+15+40=64, mean=3.2, mode=4
        ['Carl', 4, 5, 9, 2],    // tot=4+10+27+8=49, mean=2.45, mode=3
        ['Sasha', 2, 7, 2, 9],   // tot=2+14+6+36=58, mean=2.9, mode=4
        ['Liam', 3, 9, 5, 3],    // tot=3+18+15+12=48, mean=2.4, mode=2
        ['Tessa', 1, 6, 5, 8],   // tot=1+12+15+32=60, mean=3, mode=4
        ['Tristan', 6, 4, 5, 5],
        ['Dillon', 1, 7, 6, 6],
        ['Aaliyah', 1, 1, 10, 8],
        ['Kevon', 1, 1, 8, 10],
        ['Priya', 7, 2, 6, 5],
        ['Ramesh', 1, 9, 2, 8],
        ['Anika', 1, 4, 8, 7],
        ['Malik', 1, 4, 5, 10],
        ['Nathan', 7, 4, 4, 5],
        ['Shreya', 1, 9, 7, 3],
        ['Renuka', 1, 5, 10, 4],
        ['Tristan', 1, 5, 6, 8],
        ['Micah', 7, 5, 4, 4],
        ['Tyrone', 1, 10, 4, 5],
        ['Vani', 1, 7, 8, 4],
        ['Nalini', 1, 7, 2, 10],
        ['Keshav', 7, 6, 3, 4],
        ['Kadeem', 2, 7, 5, 6],
        ['Caleb', 2, 1, 9, 8],
        ['Darius', 2, 1, 7, 10],
        ['Kadeem', 8, 1, 5, 6],
        ['Celine', 2, 8, 6, 4],
        ['Nathan', 2, 3, 9, 6],
        ['Anika', 2, 3, 6, 9],
        ['Keston', 8, 2, 5, 5],
        ['Shane', 2, 9, 4, 5],
        ['Talia', 2, 5, 7, 6],
        ['Elijah', 2, 5, 3, 10],
        ['Aaliyah', 8, 3, 4, 5],
        ['Shania', 2, 10, 1, 7],
        ['Suresh', 2, 6, 8, 4],
        ['Dillon', 2, 6, 3, 9],
        ['Caleb', 8, 4, 2, 6],
        ['Isaiah', 2, 10, 6, 2],
        ['Nigel', 2, 7, 10, 1],
        ['Simone', 2, 7, 3, 8],
        ['Savitri', 8, 4, 7, 1],
        ['Rihanna', 3, 8, 2, 7],
        ['Micah', 3, 2, 9, 6],
        ['Amira', 3, 2, 6, 9],
        ['Nathan', 8, 5, 5, 2],
        ['Malik', 3, 8, 7, 2],
        ['Vani', 3, 4, 7, 6],
        ['Nalini', 3, 4, 3, 10],
        ['Renuka', 8, 6, 4, 2],
      ],
      render([name, f1, f2, f3, f4], S) {
        const p1 = f1 * 1, p2 = f2 * 2, p3 = f3 * 3, p4 = f4 * 4;
        const tot = p1 + p2 + p3 + p4;
        const mean = Number((tot / 20).toFixed(2));
        const freqs = [f1, f2, f3, f4];
        const mode = freqs.indexOf(Math.max(...freqs)) + 1;
        const pinwheel = `<svg viewBox="0 0 120 112" width="112" height="104" aria-label="Pinwheel spinner">
          <g transform="translate(60, 56)" stroke="#111" stroke-width="1.4" fill="#fff">
            <polygon points="0,0 0,-26 -38,-26"/>
            <polygon points="0,0 26,0 26,-38"/>
            <polygon points="0,0 0,26 38,26"/>
            <polygon points="0,0 -26,0 -26,38"/>
            <circle cx="0" cy="0" r="2.5" fill="#111"/>
          </g>
          <g font-family="Times New Roman, serif" font-size="13" font-weight="700" text-anchor="middle">
            <text x="48" y="42">1</text><text x="77" y="38">2</text>
            <text x="72" y="78">3</text><text x="43" y="76">4</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} is playing a game in which points are scored by spinning a pinwheel similar to the one shown below. It is possible to score 1, 2, 3 or 4 points.</p>`,
          diagramHtml: `${pinwheel}
            <p class="q-text" style="text-align:left;margin-top:4px;">${name} spins the pinwheel twenty times and records the scores in the tally chart below. The tally chart is incomplete.</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Points Scored</th><th>Tally</th><th>Frequency</th><th>Total Points</th></tr>
              <tr><td>1</td><td>${S.tally(f1)}</td><td>${f1}</td><td>${p1}</td></tr>
              <tr><td>2</td><td>&nbsp;</td><td>&nbsp;</td><td>${p2}</td></tr>
              <tr><td>3</td><td>${S.tally(f3)}</td><td>${f3}</td><td>${p3}</td></tr>
              <tr><td>4</td><td>&nbsp;</td><td>${f4}</td><td>${p4}</td></tr>
            </table>
            <p class="q-text" style="text-align:left;margin-top:6px;">
            (a) Complete the tally chart above (enter the missing frequency for 2 points). <em>(2 marks)</em><br>
            (b) What is the modal points scored? <em>(1 mark)</em><br>
            (c) How many points did ${name} score for the twenty spins? <em>(1 mark)</em><br>
            (d) Calculate the mean number of points ${name} scored for the twenty spins. <em>(1 mark)</em></p>`,
          answer: { a: f2, b: mode, c: tot, d: mean },
          solutionHtml: `<b>Answer: (a) Frequency = ${f2}, (b) ${mode}, (c) ${tot}, (d) ${mean}</b> — (a) Frequency for 2 points = ${p2} &divide; 2 = <b>${f2}</b> (Tally for 2: ${S.tally(f2)}; Tally for 4: ${S.tally(f4)}). (b) Highest frequency is ${Math.max(...freqs)} for <b>${mode}</b> points. (c) Total = ${p1} + ${p2} + ${p3} + ${p4} = <b>${tot}</b>. (d) Mean = ${tot} &divide; 20 = <b>${mean}</b>.`,
        };
      },
    },
  ],
};
