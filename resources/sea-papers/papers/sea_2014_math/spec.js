/**
 * ============================================================================
 * T&T SEA 2014 Mathematics (04234011/T&T SEA 2014) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2014,
  code: '04234011/T&T SEA 2014',
  title: 'T&T SEA 2014 Mathematics',
  durationMinutes: 75,
  startPageNum: 3,
  questions: [
    // ========================== SECTION 1 (Q1–Q20, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [417, 392], [524, 287], [603, 458], [712, 369],
        [835, 548], [904, 627], [516, 279], [641, 385],
        [720, 463], [813, 576], [925, 488], [614, 259],
        [532, 168], [743, 396], [851, 474], [912, 537],
        [311,127], [324,127], [350,156], [402,127], [402,214], [415,156], [441,243], [454,185], [506,359],
        [532,185], [532,388], [545,388], [571,272], [584,388], [610,185], [610,272], [610,417], [623,127],
        [623,359], [623,475], [662,185], [675,388], [701,185], [701,272], [701,417], [701,504], [714,127],
        [714,359], [714,446], [727,388], [740,243], [740,388], [740,562], [753,185], [753,475], [805,156],
        [805,417], [805,678], [831,156], [831,272], [831,446], [831,562], [844,156], [844,388], [844,649],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<div style="display:inline-block;margin:4px 0 6px 24px;font-family:'Times New Roman',serif;font-size:18px;font-weight:700;line-height:1.45;text-align:right;letter-spacing:4px;">
            <div>${a}</div>
            <div style="border-bottom:2px solid #111;padding-bottom:2px;">&minus; ${b}</div>
          </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [81],
      variants: [
        [3.49], [6.27], [4.83], [7.16], [2.64], [9.38], [5.72], [8.46],
        [1.92], [3.18], [6.75], [4.34], [7.86], [2.53], [5.28], [8.61],
        [1.04], [1.24], [1.44], [1.64], [1.84], [2.09], [2.29], [2.49], [2.69], [2.89], [3.14], [3.34],
        [3.54], [3.74], [3.94], [4.19], [4.39], [4.59], [4.79], [5.04], [5.24], [5.44], [5.64], [5.84],
        [6.09], [6.29], [6.49], [6.69], [6.89], [7.14], [7.34], [7.54], [7.74], [7.94], [8.19], [8.39],
        [8.59], [8.79], [9.04], [9.24], [9.44], [9.64], [9.84], [10.09], [10.29],
      ],
      render([n]) {
        const ans = Number(n.toFixed(1));
        const hundredths = Math.round((n * 100) % 10);
        return {
          promptHtml: `<p class="q-text">Write <b>${n.toFixed(2)}</b> to the <b>NEAREST TENTH</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(1)}</b> — The hundredths digit is ${hundredths} (${hundredths >= 5 ? '&ge; 5, so round up' : '&lt; 5, so round down'}), giving <b>${ans.toFixed(1)}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number', unit: 'slices',
      syllabusObj: [44, 58],
      variants: [
        [12, 1, 3], [12, 1, 4], [12, 2, 3], [12, 3, 4],
        [12, 1, 6], [12, 5, 6], [8, 1, 4], [8, 3, 4],
        [8, 1, 2], [10, 2, 5], [10, 3, 5], [10, 1, 2],
        [16, 1, 4], [16, 3, 8], [16, 5, 8], [9, 2, 3],
        [6,1,2], [6,1,3], [6,2,3], [6,1,6], [6,5,6], [8,1,8], [8,3,8], [8,5,8], [8,7,8], [9,1,3], [9,1,9],
        [9,2,9], [9,4,9], [9,5,9], [9,7,9], [9,8,9], [10,1,5], [10,4,5], [10,1,10], [10,3,10], [10,7,10],
        [10,9,10], [12,1,2], [12,1,12], [12,5,12], [12,7,12], [12,11,12], [14,1,2], [14,1,7], [14,2,7],
        [14,3,7], [14,4,7], [14,5,7], [14,6,7], [14,1,14], [14,3,14], [14,5,14], [14,9,14], [14,11,14],
        [14,13,14], [15,1,3], [15,2,3], [15,1,5], [15,2,5], [15,3,5],
      ],
      render([slices, num, den], S) {
        const ans = (slices * num) / den;
        return {
          promptHtml: `<p class="q-text">A pizza was cut into ${slices} equal slices as shown below. To shade ${S.frac(num, den)} of the pizza, how many slices must be shaded?</p>`,
          diagramHtml: S.fractionPie(slices, 0),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} slices</b> — ${S.frac(num, den)} &times; ${slices} = <b>${ans}</b> slices.<div style="margin-top:6px;">${S.fractionPie(slices, ans)}</div>`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [48],
      variants: [
        [3, 4, 7, 12], [2, 3, 5, 9], [1, 2, 5, 8], [3, 5, 6, 10],
        [5, 6, 7, 12], [2, 5, 7, 15], [3, 4, 9, 12], [4, 5, 7, 10],
        [1, 3, 4, 9], [5, 8, 3, 4], [2, 3, 8, 12], [7, 10, 4, 5],
        [3, 8, 1, 4], [5, 12, 1, 2], [4, 9, 2, 3], [7, 8, 11, 16],
        [1,2,2,5], [1,2,3,5], [1,2,2,4], [1,2,4,10], [1,2,6,10], [1,2,3,6], [1,2,6,14], [1,2,9,14],
        [1,2,4,8], [1,2,6,16], [1,2,9,16], [1,2,5,10], [1,3,1,5], [1,3,3,8], [1,2,6,12], [1,3,2,10],
        [1,3,5,12], [1,2,7,14], [1,3,3,14], [1,3,6,15], [1,2,8,16], [1,3,4,15], [1,3,7,16], [1,3,2,6],
        [1,3,5,16], [2,3,6,8], [1,3,3,9], [2,3,8,10], [1,3,4,12], [2,3,8,14], [2,3,11,14], [1,3,5,15],
        [2,3,9,15], [2,3,11,16], [2,3,4,6], [1,4,1,5], [1,4,1,3], [2,3,6,9], [1,4,1,9], [1,4,3,8],
        [1,4,2,10], [1,4,4,10], [2,3,10,15], [1,4,3,14], [1,4,5,14],
      ],
      render([n1, d1, n2, d2], S) {
        const lhs = n1 * d2, rhs = n2 * d1;
        const sym = lhs > rhs ? '>' : lhs < rhs ? '<' : '=';
        return {
          promptHtml: `<p class="q-text">Write ONE of the following symbols &nbsp; <b>&gt; &nbsp; = &nbsp; &lt;</b> &nbsp; in the box below so that the number sentence is correct.</p>
            <p class="q-text" style="margin-left:24px;font-size:16.5px;">${S.frac(n1, d1)} &nbsp; <span style="display:inline-block;width:28px;height:24px;border:1.5px solid #111;vertical-align:middle;"></span> &nbsp; ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: sym,
          solutionHtml: `<b>Answer: ${sym}</b> — Cross-multiplying: ${n1} &times; ${d2} = ${lhs} and ${n2} &times; ${d1} = ${rhs}, so ${S.frac(n1, d1)} <b>${sym}</b> ${S.frac(n2, d2)}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number', unit: 'm',
      syllabusObj: [55, 68],
      variants: [
        [7, 10, 2, 5], [9, 10, 1, 2], [5, 6, 1, 3], [7, 8, 1, 4],
        [11, 12, 1, 4], [7, 8, 1, 2], [5, 8, 1, 4], [11, 12, 1, 3],
        [9, 10, 2, 5], [5, 6, 1, 2], [7, 12, 1, 4], [9, 10, 3, 5],
        [11, 12, 1, 2], [7, 10, 1, 2], [5, 9, 1, 3], [7, 9, 1, 3],
        [5,6,2,3], [7,8,3,4], [7,9,2,3], [8,9,2,3], [7,10,1,5], [7,10,3,5], [9,10,4,5], [7,12,1,3],
        [11,12,2,3], [11,12,3,4], [7,12,1,6], [11,12,5,6], [11,14,1,2], [3,14,1,7], [5,14,2,7],
        [9,14,2,7], [9,14,4,7], [11,14,2,7], [11,14,4,7], [13,14,1,7], [13,14,3,7], [13,14,5,7],
        [7,15,1,3], [11,15,1,3], [13,15,1,3], [14,15,1,3], [4,15,1,5], [7,15,2,5], [8,15,2,5],
        [11,15,2,5], [13,15,1,5], [13,15,3,5], [14,15,1,5], [14,15,3,5], [9,16,1,2], [13,16,1,2],
        [5,16,1,4], [9,16,1,4], [13,16,1,4], [15,16,1,4], [3,16,1,8], [7,16,1,8], [9,16,1,8], [11,16,1,8],
        [11,16,5,8],
      ],
      render([n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const numRaw = n1 * d2 - n2 * d1;
        const denRaw = d1 * d2;
        const g = gcd(numRaw, denRaw);
        const rn = numRaw / g, rd = denRaw / g;
        return {
          promptHtml: `<p class="q-text">A piece of ribbon is ${S.frac(n1, d1)} m long. A piece measuring ${S.frac(n2, d2)} m is cut off. What is the length, in <b>metres</b>, of the remaining piece?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd} m</b> — ${S.frac(n1, d1)} &minus; ${S.frac(n2, d2)} = ${S.frac(n1 * (d1 === d2 ? 1 : 1), d1)} &minus; ${S.frac(n2 * (d1 / d2), d1)} = ${S.frac(n1 - n2 * (d1 / d2), d1)} = <b>${S.frac(rn, rd)} m</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        ['Peter', 40, 32], ['Maya', 50, 35], ['Devon', 24, 18], ['Priya', 30, 24],
        ['Kevon', 45, 36], ['Sasha', 60, 45], ['Liam', 25, 15], ['Zara', 36, 27],
        ['Tariq', 40, 28], ['Nadia', 48, 36], ['Caleb', 32, 24], ['Asha', 50, 40],
        ['Rishi', 20, 14], ['Elena', 60, 36], ['Jaden', 35, 28], ['Leah', 42, 35],
        ["Aaliyah",16,8], ["Adrian",16,10], ["Akeem",16,12], ["Alana",16,14], ["Alek",18,9],
        ["Amara",18,10], ["Andre",18,12], ["Anika",18,14], ["Aria",18,15], ["Asha",18,16],
        ["Brandon",20,10], ["Brianna",20,12], ["Camille",20,15], ["Chloe",20,16], ["Darius",20,18],
        ["Devon",24,12], ["Dylan",24,14], ["Elena",24,15], ["Elijah",24,16], ["Gabriel",24,20],
        ["Hannah",24,21], ["Jada",25,20], ["Jaden",28,14], ["Jamal",28,16], ["Jasmine",28,20],
        ["Jayden",28,21], ["Joel",28,24], ["Joshua",30,15], ["Kadeem",30,18], ["Kaila",30,20],
        ["Kayla",30,21], ["Kevon",30,25], ["Khloe",30,27], ["Kieran",32,16], ["Kyle",32,20],
        ["Liam",32,28], ["Lucas",35,20], ["Malik",35,21], ["Marcus",35,25], ["Megan",35,30],
        ["Mikayla",36,18], ["Nadia",36,20], ["Naomi",36,21], ["Nathan",36,24], ["Noah",36,28],
      ],
      render([name, total, right], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(right, total);
        const rn = right / g, rd = total / g;
        return {
          promptHtml: `<p class="q-text">In a spelling contest, ${name} was given ${total} words to spell. ${name} spelt ${right} words correctly. What fraction of the total number of words was spelt correctly?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — ${S.frac(right, total)} = <b>${S.frac(rn, rd)}</b> (dividing numerator and denominator by ${g}).`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'words',
      syllabusObj: [89, 94],
      variants: [
        ['Peter', 40, 90], ['Maya', 50, 80], ['Devon', 60, 85], ['Priya', 40, 75],
        ['Kevon', 80, 90], ['Sasha', 50, 90], ['Liam', 60, 75], ['Zara', 80, 85],
        ['Tariq', 20, 85], ['Nadia', 100, 92], ['Caleb', 40, 85], ['Asha', 50, 86],
        ['Rishi', 60, 90], ['Elena', 80, 75], ['Jaden', 25, 80], ['Leah', 40, 80],
        ["Amara",20,60], ["Andre",20,65], ["Anika",20,70], ["Aria",20,75], ["Asha",20,80],
        ["Brandon",20,90], ["Brianna",20,95], ["Caleb",25,60], ["Camille",25,72], ["Chloe",25,76],
        ["Darius",25,84], ["Devon",25,88], ["Dylan",25,92], ["Elena",30,60], ["Elijah",30,70],
        ["Faith",30,80], ["Gabriel",30,90], ["Hannah",40,60], ["Isaiah",40,65], ["Jada",40,70],
        ["Jaden",40,95], ["Jamal",50,60], ["Jasmine",50,70], ["Jayden",50,72], ["Joel",50,76],
        ["Joshua",50,82], ["Kadeem",50,84], ["Kaila",50,88], ["Kayla",50,92], ["Keisha",60,60],
        ["Kevon",60,65], ["Khloe",60,70], ["Kieran",60,80], ["Kyle",60,95], ["Leah",75,60],
        ["Liam",75,72], ["Lucas",75,76], ["Malik",75,80], ["Marcus",75,84], ["Maya",75,88],
        ["Megan",75,92], ["Mikayla",80,60], ["Nadia",80,65], ["Naomi",80,70], ["Nathan",80,80],
      ],
      render([name, total, pct]) {
        const ans = (total * pct) / 100;
        return {
          promptHtml: `<p class="q-text">In a spelling contest of ${total} words, ${name} must spell at least ${pct}% of the words correctly to qualify for a consolation prize. How many words should ${name} have spelt correctly to qualify?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} words</b> — ${pct}% of ${total} = (${pct}/100) &times; ${total} = <b>${ans} words</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'squares',
      syllabusObj: [13, 37, 119],
      variants: [
        ['sq', 6], ['sq', 5], ['sq', 7], ['sq', 8],
        ['sq', 9], ['sq', 10], ['sq', 11], ['sq', 12],
        ['rect', 5], ['rect', 6], ['rect', 7], ['rect', 8],
        ['rect', 9], ['rect', 10], ['rect', 11], ['rect', 12],
        ["sq",13], ["sq",14], ["sq",15], ["sq",16], ["rect",13], ["rect",14], ["rect",15], ["rect",16],
        ["rect2",5], ["rect2",6], ["rect2",7], ["rect2",8], ["rect2",9], ["rect2",10], ["rect2",11],
        ["rect2",12], ["rect2",13], ["rect2",14], ["rect3",5], ["rect3",6], ["rect3",7], ["rect3",8],
        ["rect3",9], ["rect3",10], ["rect3",11], ["rect3",12], ["rect3",13], ["doubleSq",5],
        ["doubleSq",6], ["doubleSq",7], ["doubleSq",8], ["doubleSq",9], ["doubleSq",10], ["doubleSq",11],
        ["doubleSq",12], ["doubleSq",13], ["stair",5], ["stair",6], ["stair",7], ["stair",8], ["stair",9],
        ["stair",10], ["stair",11], ["stair",12], ["stair",13],
      ],
      render([mode, targetN]) {
        const count = (k) => (
          mode === 'sq' ? k * k :
          mode === 'rect' ? k * (k + 1) :
          mode === 'rect2' ? k * (k + 2) :
          mode === 'rect3' ? k * (k + 3) :
          mode === 'doubleSq' ? 2 * k * k :
          (k * (k + 1)) / 2
        );
        const ord = (n) => `${n}<sup>${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}</sup>`;
        const miniGrid = (k) => {
          const s = 9;
          if (mode === 'stair') {
            const w = k * s + 2, h = k * s + 2;
            let cells = '';
            for (let r = 0; r < k; r++) {
              for (let c = 0; c <= r; c++) {
                cells += `<rect x="${1 + c * s}" y="${1 + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1"/>`;
              }
            }
            return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="vertical-align:bottom;">${cells}</svg>`;
          }
          const rows = k;
          const cols = mode === 'sq' ? k : mode === 'rect' ? k + 1 : mode === 'rect2' ? k + 2 : mode === 'rect3' ? k + 3 : 2 * k;
          const w = cols * s + 2, h = rows * s + 2;
          let cells = '';
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              cells += `<rect x="${1 + c * s}" y="${1 + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1"/>`;
            }
          }
          return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="vertical-align:bottom;">${cells}</svg>`;
        };
        const ruleStr = mode === 'sq'
          ? `n &times; n = ${targetN} &times; ${targetN}`
          : mode === 'rect'
          ? `n &times; (n + 1) = ${targetN} &times; ${targetN + 1}`
          : mode === 'rect2'
          ? `n &times; (n + 2) = ${targetN} &times; ${targetN + 2}`
          : mode === 'rect3'
          ? `n &times; (n + 3) = ${targetN} &times; ${targetN + 3}`
          : mode === 'doubleSq'
          ? `n &times; 2n = ${targetN} &times; ${2 * targetN}`
          : `n &times; (n + 1) &divide; 2 = ${targetN} &times; ${targetN + 1} &divide; 2`;
        const cols = [1, 2, 3, 4];
        const ans = count(targetN);
        return {
          promptHtml: `<p class="q-text">The first four shapes in a pattern are shown below. EACH shape is made from squares of the same size.</p>
            <table class="exam-table" style="width:92%;">
              <tr><th>Shape</th>${cols.map((k) => `<th>${ord(k)}</th>`).join('')}</tr>
              <tr><th>Pattern</th>${cols.map((k) => `<td style="vertical-align:bottom;padding:6px;">${miniGrid(k)}</td>`).join('')}</tr>
              <tr><th>Number of Squares</th>${cols.map((k) => `<td><b>${count(k)}</b></td>`).join('')}</tr>
            </table>
            <p class="q-text">How many squares would form the ${ord(targetN)} shape?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} squares</b> — Pattern rule: ${ruleStr} = <b>${ans} squares</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [158],
      variants: [
        [1], [2], [1.5], [0.5], [2.5], [3], [0.25], [0.75],
        [4], [3.5], [1.2], [0.8], [5], [1.25], [2.4], [0.6],
        [0.1], [0.15], [0.2], [0.3], [0.35], [0.4], [0.45], [0.55], [0.65], [0.7], [0.85], [0.9], [1.1],
        [1.3], [1.4], [1.6], [1.75], [1.8], [1.9], [2.1], [2.2], [2.25], [2.6], [2.75], [2.8], [3.2],
        [3.25], [3.6], [3.75], [4.2], [4.25], [4.5], [4.75], [5.2], [5.5], [6], [6.25], [6.5], [7], [7.5],
        [8], [8.5], [9], [9.5], [10],
      ],
      render([litres]) {
        const ans = Math.round(litres * 1000);
        return {
          promptHtml: `<p class="q-text">Complete the sentence correctly:<br><b>${litres} ${litres === 1 ? 'litre' : 'litres'} = ______ cm<sup>3</sup></b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — 1 litre = 1000 cm&sup3;, so ${litres} &times; 1000 = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'hours',
      syllabusObj: [173, 174],
      variants: [
        [120], [180], [240], [300], [360], [420], [480], [90],
        [150], [210], [270], [330], [540], [600], [75], [135],
        [30], [45], [60], [105], [165], [195], [225], [255], [285], [315], [345], [375], [390], [405],
        [435], [450], [465], [495], [510], [525], [555], [570], [585], [615], [630], [645], [660], [690],
        [720], [750], [780], [810], [840], [870], [900], [930], [960], [1020], [1080], [1140], [1200],
        [36], [48], [72], [84],
      ],
      render([mins]) {
        const ans = Number((mins / 60).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Complete the sentence correctly:<br><b>${mins} minutes = ______ hours</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} hours</b> — 60 minutes = 1 hour, so ${mins} &divide; 60 = <b>${ans} hours</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [5.2, 6], [4.15, 6], [3.8, 6], [4.75, 6],
        [2.85, 6], [5.7, 7], [6.2, 8], [3.2, 6],
        [6.8, 8], [7.15, 8], [4.3, 6], [5.85, 7],
        [2.25, 6], [7.75, 9], [8.2, 9], [6.3, 8],
        [2.15,6], [2.2,6], [2.3,6], [2.35,6], [2.7,6], [2.75,6], [2.8,6], [3.15,6], [3.25,6], [3.3,6],
        [3.35,6], [3.7,6], [3.75,6], [3.85,6], [4.2,6], [4.25,6], [4.35,6], [4.7,6], [4.8,6], [4.85,6],
        [5.15,6], [5.25,6], [5.3,6], [5.35,6], [5.75,6], [5.8,6], [6.15,7], [6.25,7], [6.35,7], [6.7,7],
        [6.75,7], [6.85,7], [7.2,8], [7.25,8], [7.3,8], [7.35,8], [7.7,8], [7.8,8], [7.85,8], [8.15,9],
        [8.25,9], [8.3,9], [8.35,9], [8.7,9], [8.75,9],
      ],
      render([exactLen, maxCm]) {
        const ans = Math.round(exactLen);
        const ox = 22, step = 44;
        const endX = ox + exactLen * step;
        const maxX = ox + maxCm * step;
        let ticks = '';
        for (let i = 0; i <= maxCm; i++) {
          const x = ox + i * step;
          ticks += `<line x1="${x}" y1="48" x2="${x}" y2="62" stroke="#111" stroke-width="1.4"/>`;
          ticks += `<text x="${x}" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${i}</text>`;
        }
        return {
          promptHtml: `<p class="q-text">The length of a carrot is measured below. What is its length to the <b>NEAREST centimetre</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 ${maxX + 54} 88" width="${Math.min(430, maxX + 54)}" height="88" aria-label="Carrot measured on ruler">
            <path d="M${ox + 4},16 C${ox + 28},12 ${((ox + endX) / 2).toFixed(1)},16 ${endX.toFixed(1)},28 C${endX.toFixed(1)},32 ${((ox + endX) / 2).toFixed(1)},40 ${ox + 4},38 C${ox - 1},34 ${ox - 1},20 ${ox + 4},16 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox + 18}" y1="20" x2="${ox + 18}" y2="27" stroke="#111" stroke-width="1"/>
            <line x1="${ox + 46}" y1="24" x2="${ox + 46}" y2="33" stroke="#111" stroke-width="1"/>
            <line x1="${ox + 78}" y1="21" x2="${ox + 78}" y2="28" stroke="#111" stroke-width="1"/>
            <line x1="${ox}" y1="55" x2="${maxX + 36}" y2="55" stroke="#111" stroke-width="1.5"/>
            ${ticks}
            <text x="${maxX + 26}" y="73" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">cm</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — The carrot measures about ${exactLen} cm, which rounds to <b>${ans} cm</b> to the nearest centimetre.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [150],
      variants: [
        [11], [9], [12], [8], [13], [14], [15], [7],
        [16], [10], [6], [17], [18], [19], [20], [25],
        [4], [5], [21], [22], [23], [24], [26], [27], [28], [29], [30], [31], [32], [33], [34], [35],
        [36], [37], [38], [39], [40], [41], [42], [43], [44], [45], [46], [47], [48], [49], [50], [51],
        [52], [53], [54], [55], [56], [57], [58], [59], [60], [61], [62], [63], [64],
      ],
      render([side]) {
        const ans = side * side;
        return {
          promptHtml: `<p class="q-text">A square sheet of paper has sides of ${side} cm. What is its area?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Area of square = side &times; side = ${side} &times; ${side} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [14, 15],
      variants: [
        ['Shari', 50, 10, 5, 25, 10], ['Ravi', 75, 10, 5, 50, 10], ['Keisha', 60, 25, 5, 25, 5],
        ['Devon', 90, 25, 5, 50, 10], ['Sasha', 80, 10, 10, 50, 10], ['Aiden', 45, 5, 5, 25, 10],
        ['Nadia', 65, 5, 5, 50, 5], ['Marcus', 85, 25, 5, 50, 5], ['Priya', 70, 10, 10, 25, 25],
        ['Liam', 100, 25, 25, 25, 25], ['Zara', 55, 10, 10, 25, 10], ['Caleb', 95, 10, 10, 50, 25],
        ['Tasha', 40, 5, 5, 25, 5], ['Rishi', 110, 25, 10, 50, 25], ['Maya', 60, 10, 25, 20 === 0 ? 1 : 25, 0].slice(0, 0).concat(['Maya', 35, 10, 5, 10, 10]),
        ['Elena', 125, 25, 25, 50, 25],
        ["Brandon",30,5,5,10,10], ["Brianna",70,5,5,50,10], ["Caleb",60,5,5,25,25],
        ["Camille",85,5,5,50,25], ["Chloe",110,5,5,50,50], ["Darius",30,5,10,10,5],
        ["Devon",45,5,10,25,5], ["Dylan",70,5,10,50,5], ["Elena",35,5,10,10,10], ["Elijah",50,5,10,25,10],
        ["Faith",75,5,10,50,10], ["Gabriel",65,5,10,25,25], ["Hannah",90,5,10,50,25],
        ["Isaiah",115,5,10,50,50], ["Jada",40,5,25,5,5], ["Jaden",45,5,25,10,5], ["Jamal",60,5,25,25,5],
        ["Jasmine",85,5,25,50,5], ["Jayden",50,5,25,10,10], ["Joel",65,5,25,25,10],
        ["Joshua",90,5,25,50,10], ["Kadeem",80,5,25,25,25], ["Kaila",105,5,25,50,25],
        ["Kayla",130,5,25,50,50], ["Keisha",65,5,50,5,5], ["Kevon",70,5,50,10,5], ["Khloe",85,5,50,25,5],
        ["Kieran",110,5,50,50,5], ["Kyle",75,5,50,10,10], ["Leah",90,5,50,25,10], ["Liam",115,5,50,50,10],
        ["Lucas",105,5,50,25,25], ["Malik",130,5,50,50,25], ["Marcus",155,5,50,50,50],
        ["Maya",30,10,5,10,5], ["Megan",45,10,5,25,5], ["Mikayla",70,10,5,50,5], ["Nadia",65,10,5,25,25],
        ["Naomi",90,10,5,50,25], ["Nathan",115,10,5,50,50], ["Nia",30,10,10,5,5], ["Noah",35,10,10,10,5],
        ["Omari",50,10,10,25,5], ["Priya",75,10,10,50,5], ["Rachel",40,10,10,10,10],
      ],
      render([name, total, c1, c2, a1, a2]) {
        const rem = total - (c1 + c2);
        return {
          promptHtml: `<p class="q-text">${name} has 4 coins on a desk. They have a total value of <b>${total}&cent;</b>. The value of 2 coins is shown below. Write the value (in cents) of EACH of the other 2 T&amp;T coins (using 1&cent;, 5&cent;, 10&cent;, 25&cent; or 50&cent; coins).</p>`,
          diagramHtml: `<svg viewBox="0 0 320 76" width="305" height="72" aria-label="Four coins">
            <rect x="4" y="4" width="312" height="68" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="48" cy="38" r="24" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="48" y="43" text-anchor="middle" font-size="14" font-weight="700">?</text>
            <circle cx="122" cy="38" r="24" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="122" y="43" text-anchor="middle" font-size="14" font-weight="700">${c1}&cent;</text>
            <circle cx="196" cy="38" r="24" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="196" y="43" text-anchor="middle" font-size="14" font-weight="700">${c2}&cent;</text>
            <circle cx="270" cy="38" r="24" fill="#fff" stroke="#111" stroke-width="1.4"/><text x="270" y="43" text-anchor="middle" font-size="14" font-weight="700">?</text>
          </svg>`,
          answer: [String(a1), String(a2)],
          solutionHtml: `<b>Answer: ${a1}&cent; and ${a2}&cent;</b> — Shown coins = ${c1}&cent; + ${c2}&cent; = ${c1 + c2}&cent;. Remaining = ${total}&cent; &minus; ${c1 + c2}&cent; = ${rem}&cent; = <b>${a1}&cent; + ${a2}&cent;</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['television', 1740, 174], ['laptop', 2450, 245], ['microwave', 860, 86], ['washing machine', 3200, 480],
        ['stereo', 1280, 160], ['refrigerator', 4500, 675], ['stove', 2850, 285], ['blender', 420, 63],
        ['tablet', 1600, 240], ['printer', 950, 95], ['camera', 1840, 230], ['bicycle', 1350, 270],
        ['monitor', 1120, 168], ['sofa', 3600, 540], ['fan', 380, 57], ['speaker', 640, 96],
        ["smartwatch",300,30], ["headphones",410,49], ["coffee maker",520,78], ["toaster oven",630,126],
        ["vacuum cleaner",740,185], ["air fryer",850,85], ["rice cooker",960,115],
        ["sewing machine",1070,161], ["electric kettle",1180,236], ["iron",1290,323],
        ["projector",1400,140], ["gaming console",1510,181], ["soundbar",1620,243],
        ["desk chair",1730,346], ["bookshelf",1840,460], ["dining table",1950,195],
        ["bed frame",2060,247], ["mattress",2170,326], ["dresser",2280,456], ["wardrobe",2390,598],
        ["lawn mower",2500,250], ["pressure washer",2610,313], ["drill set",2720,408],
        ["generator",2830,566], ["water cooler",2940,735], ["air purifier",3050,305],
        ["dehumidifier",3160,379], ["treadmill",3270,491], ["exercise bike",3380,676],
        ["guitar",3490,873], ["keyboard",3600,360], ["violin",3710,445], ["digital piano",3820,573],
        ["telescope",3930,786], ["microscope",4040,1010], ["scooter",4150,415], ["skateboard",4260,511],
        ["luggage set",4370,656], ["backpack",4480,896], ["watch",4590,1148], ["router",4700,470],
        ["hard drive",4810,577], ["webcam",4920,738], ["microphone",5030,1006], ["scanner",5140,1285],
      ],
      render([item, cost, disc]) {
        const ans = cost - disc;
        const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return {
          promptHtml: `<p class="q-text">A sales clerk is preparing a tag to show the selling price for a ${item}. Complete the tag below.</p>
            <table class="exam-table" style="width:68%;">
              <tr><th style="text-align:left;padding-left:12px;">Cost Price</th><td>$${fmt(cost)}</td></tr>
              <tr><th style="text-align:left;padding-left:12px;">Discount</th><td>$${fmt(disc)}</td></tr>
              <tr><th style="text-align:left;padding-left:12px;">Selling Price</th><td><b>$________</b></td></tr>
            </table>`,
          diagramHtml: `<svg viewBox="0 0 130 90" width="118" height="82" aria-label="${item}">
            <line x1="50" y1="6" x2="65" y2="24" stroke="#111" stroke-width="1.5"/>
            <line x1="80" y1="6" x2="65" y2="24" stroke="#111" stroke-width="1.5"/>
            <rect x="20" y="24" width="90" height="58" rx="4" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <rect x="29" y="32" width="72" height="36" rx="4" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <circle cx="48" cy="75" r="2.5" fill="#111"/><circle cx="65" cy="75" r="2.5" fill="#111"/><circle cx="82" cy="75" r="2.5" fill="#111"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Selling Price = Cost Price &minus; Discount = $${fmt(cost)} &minus; $${fmt(disc)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [150, 153],
      variants: [
        [10, 25], [12, 18], [6, 9], [8, 16],
        [12, 24], [15, 25], [10, 20], [12, 36],
        [14, 28], [16, 32], [9, 27], [15, 45],
        [20, 40], [18, 27], [12, 16], [20, 25],
        [6,12], [6,18], [8,32], [10,50], [12,48], [14,49], [15,75], [16,64], [18,36], [18,54], [18,81],
        [20,50], [20,80], [20,100], [21,49], [21,63], [22,44], [24,32], [24,36], [24,48], [24,64],
        [24,72], [24,96], [25,125], [26,52], [27,81], [28,49], [28,56], [28,98], [28,112], [30,36],
        [30,45], [30,50], [30,60], [30,75], [30,90], [30,100], [30,150], [32,64], [32,128], [33,99],
        [33,121], [34,68], [35,49], [35,175],
      ],
      render([s, len]) {
        const area = s * s;
        const w = area / len;
        return {
          promptHtml: `<p class="q-text">A square, labelled <b><i>S</i></b>, and a rectangle, labelled <b><i>R</i></b>, are shown below. (The shapes are not drawn to scale.) Both shapes have the <b>same area</b>. Calculate the width, <i>w</i>, of rectangle <i>R</i>.</p>`,
          diagramHtml: `<svg viewBox="0 0 330 110" width="315" height="105" aria-label="Square S and Rectangle R">
            <text x="58" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${s} cm</text>
            <rect x="26" y="26" width="64" height="64" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="58" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">S</text>
            <text x="210" y="28" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${len} cm</text>
            <rect x="136" y="34" width="148" height="44" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="210" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">R</text>
            <text x="298" y="61" text-anchor="start" font-family="Times New Roman, serif" font-size="14.5" font-style="italic" font-weight="700">w</text>
          </svg>`,
          answer: w,
          solutionHtml: `<b>Answer: ${w} cm</b> — Area of Square S = ${s} &times; ${s} = ${area} cm&sup2;. Width <i>w</i> = ${area} &divide; ${len} = <b>${w} cm</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [115, 116],
      variants: [
        ['isosceles', 'ONLY two sides of equal length', '20,16 20,92 150,54', [[20,54,1],[85,35,2],[85,73,2]], false],
        ['equilateral', 'ALL three sides of equal length', '85,14 28,96 142,96', [[56,55,1],[114,55,1],[85,96,1]], false],
        ['scalene', 'NO sides of equal length (all three sides different)', '24,88 152,88 62,18', [[43,53,1],[107,53,2],[88,88,3]], false],
        ['right-angled', 'ONE right angle (90°)', '30,18 30,92 146,92', [], true],
        ['isosceles', 'two equal base angles and ONLY two equal sides', '85,14 36,96 134,96', [[60,55,2],[110,55,2],[85,96,1]], false],
        ['equilateral', 'three equal 60° angles and three equal sides', '85,18 32,96 138,96', [[58,57,2],[112,57,2],[85,96,2]], false],
        ['scalene', 'three sides of different lengths (5 cm, 7 cm, 9 cm)', '20,90 148,90 48,22', [[34,56,1],[98,56,2],[84,90,3]], false],
        ['right-angled', 'a 90° angle between its vertical and horizontal sides', '142,20 142,92 32,92', [], true],
        ['isosceles', 'ONLY two sides measuring 8 cm and a third side of 5 cm', '85,12 42,96 128,96', [[63,54,1],[107,54,1]], false],
        ['equilateral', 'every side equal to 7 cm', '85,16 30,96 140,96', [[57,56,1],[113,56,1],[85,96,1]], false],
        ['scalene', 'sides of 4 cm, 6 cm and 8 cm (no equal sides)', '26,90 150,90 112,20', [[69,55,1],[131,55,2],[88,90,3]], false],
        ['right-angled', 'one angle equal to a quarter turn (90°)', '34,24 34,92 138,92', [], true],
        ['isosceles', 'exactly two equal sides of 10 cm each', '26,18 26,92 146,55', [[86,36,1],[86,74,1]], false],
        ['equilateral', 'all sides equal to 9 cm', '85,15 31,96 139,96', [[58,55,2],[112,55,2],[85,96,2]], false],
        ['scalene', 'all three angles and all three sides different', '18,86 154,86 106,18', [[62,52,1],[130,52,2],[86,86,3]], false],
        ['right-angled', 'two perpendicular sides forming a right angle', '28,22 28,92 140,92', [], true],
        ["isosceles","two sides measuring 9 cm each and a base of 6 cm","85,14 40,94 130,94",[[62,54,1],[108,54,1]],false,[[50,52,"9 cm"],[120,52,"9 cm"],[85,106,"6 cm"]]],
        ["isosceles","two equal angles of 70° and one angle of 40°","85,12 46,94 124,94",[[65,53,2],[105,53,2]],false,[[85,33,"40°"],[60,88,"70°"],[110,88,"70°"]]],
        ["isosceles","two equal sides of 12 cm meeting at the bottom vertex","34,16 136,16 85,96",[[59,56,1],[111,56,1]],false,[[48,60,"12 cm"],[122,60,"12 cm"],[85,12,"8 cm"]]],
        ["isosceles","ONLY two sides measuring 11 cm and a third side of 7 cm","148,18 148,92 24,55",[[86,36,2],[86,74,2]],false,[[82,28,"11 cm"],[82,88,"11 cm"],[158,58,"7 cm"]]],
        ["isosceles","two equal base angles of 55° and a top angle of 70°","85,22 24,92 146,92",[[54,57,1],[116,57,1]],false,[[85,40,"70°"],[46,86,"55°"],[124,86,"55°"]]],
        ["isosceles","two equal sides of 15 cm and a base of 10 cm","85,14 38,94 132,94",[[61,54,2],[109,54,2]],false,[[46,52,"15 cm"],[124,52,"15 cm"],[85,106,"10 cm"]]],
        ["isosceles","two equal angles of 65° and a third angle of 50°","85,14 42,94 128,94",[[63,54,1],[107,54,1]],false,[[85,35,"50°"],[57,88,"65°"],[113,88,"65°"]]],
        ["isosceles","ONLY two sides of length 7 cm and one side of 4 cm","22,22 22,88 144,55",[[83,38,1],[83,72,1]],false,[[82,30,"7 cm"],[82,86,"7 cm"],[12,58,"4 cm"]]],
        ["isosceles","two equal angles of 75° and one angle of 30°","85,10 52,96 118,96",[[68,53,2],[102,53,2]],false,[[85,34,"30°"],[64,90,"75°"],[106,90,"75°"]]],
        ["isosceles","two equal sides of 14 cm pointing downward","30,18 140,18 85,94",[[57,56,2],[113,56,2]],false,[[44,60,"14 cm"],[126,60,"14 cm"],[85,13,"9 cm"]]],
        ["isosceles","ONLY two sides equal to 13 cm and a base of 10 cm","85,18 32,94 138,94",[[58,56,1],[112,56,1]],false,[[44,54,"13 cm"],[126,54,"13 cm"],[85,106,"10 cm"]]],
        ["isosceles","two equal base angles of 50° and an apex angle of 80°","85,28 20,92 150,92",[[52,60,2],[118,60,2]],false,[[85,46,"80°"],[44,86,"50°"],[126,86,"50°"]]],
        ["equilateral","all three sides measuring 6 cm","85,16 32,94 138,94",[[58,55,1],[112,55,1],[85,94,1]],false,[[44,54,"6 cm"],[126,54,"6 cm"],[85,106,"6 cm"]]],
        ["equilateral","all three sides measuring 8 cm (pointing downward)","32,16 138,16 85,94",[[58,55,1],[112,55,1],[85,16,1]],false,[[44,58,"8 cm"],[126,58,"8 cm"],[85,12,"8 cm"]]],
        ["equilateral","three angles each measuring 60°","85,14 30,94 140,94",[[57,54,2],[113,54,2],[85,94,2]],false,[[85,34,"60°"],[50,88,"60°"],[120,88,"60°"]]],
        ["equilateral","all three sides measuring 10 cm","85,14 28,94 142,94",[[56,54,1],[114,54,1],[85,94,1]],false,[[42,54,"10 cm"],[128,54,"10 cm"],[85,106,"10 cm"]]],
        ["equilateral","all three sides measuring 5 cm (pointing right)","40,16 40,92 126,54",[[40,54,1],[83,35,1],[83,73,1]],false,[[24,58,"5 cm"],[88,28,"5 cm"],[88,88,"5 cm"]]],
        ["equilateral","all three sides measuring 12 cm","85,16 31,94 139,94",[[58,55,2],[112,55,2],[85,94,2]],false,[[42,54,"12 cm"],[128,54,"12 cm"],[85,106,"12 cm"]]],
        ["equilateral","all three sides measuring 11 cm (pointing left)","130,16 130,92 44,54",[[130,54,1],[87,35,1],[87,73,1]],false,[[146,58,"11 cm"],[82,28,"11 cm"],[82,88,"11 cm"]]],
        ["equilateral","three equal sides of 14 cm and three equal angles","85,15 30,94 140,94",[[57,54,1],[113,54,1],[85,94,1]],false,[[42,52,"14 cm"],[128,52,"14 cm"],[85,106,"14 cm"]]],
        ["equilateral","all three sides measuring 4 cm","85,20 38,94 132,94",[[61,57,2],[109,57,2],[85,94,2]],false,[[48,56,"4 cm"],[122,56,"4 cm"],[85,106,"4 cm"]]],
        ["equilateral","all three sides measuring 15 cm","85,14 29,94 141,94",[[57,54,1],[113,54,1],[85,94,1]],false,[[40,54,"15 cm"],[130,54,"15 cm"],[85,106,"15 cm"]]],
        ["equilateral","all three sides equal to 13 cm (pointing downward)","30,16 140,16 85,94",[[57,55,2],[113,55,2],[85,16,2]],false,[[42,58,"13 cm"],[128,58,"13 cm"],[85,12,"13 cm"]]],
        ["scalene","three unequal sides measuring 5 cm, 8 cm and 10 cm","22,90 148,90 56,18",[[39,54,1],[102,54,2],[85,90,3]],false,[[30,50,"5 cm"],[112,50,"8 cm"],[85,104,"10 cm"]]],
        ["scalene","three unequal sides measuring 6 cm, 9 cm and 11 cm","24,90 150,90 116,18",[[70,54,1],[133,54,2],[87,90,3]],false,[[58,50,"9 cm"],[142,50,"6 cm"],[87,104,"11 cm"]]],
        ["scalene","three different angles of 45°, 60° and 75°","20,90 148,90 68,16",[[44,53,1],[108,53,2],[84,90,3]],false,[[68,36,"75°"],[42,84,"60°"],[122,84,"45°"]]],
        ["scalene","three unequal sides measuring 7 cm, 10 cm and 12 cm","26,18 148,18 60,92",[[43,55,1],[104,55,2],[87,18,3]],false,[[34,60,"7 cm"],[114,60,"10 cm"],[87,13,"12 cm"]]],
        ["scalene","three different angles of 40°, 65° and 75°","22,88 150,88 106,16",[[64,52,1],[128,52,2],[86,88,3]],false,[[104,35,"65°"],[48,82,"40°"],[134,82,"75°"]]],
        ["scalene","three unequal sides measuring 4 cm, 7 cm and 9 cm","18,90 152,90 48,26",[[33,58,1],[100,58,2],[85,90,3]],false,[[24,54,"4 cm"],[108,52,"7 cm"],[85,104,"9 cm"]]],
        ["scalene","three unequal sides measuring 8 cm, 11 cm and 14 cm","20,90 152,90 124,22",[[72,56,1],[138,56,2],[86,90,3]],false,[[62,50,"11 cm"],[146,54,"8 cm"],[86,104,"14 cm"]]],
        ["scalene","three different angles of 35°, 65° and 80°","20,88 152,88 54,20",[[37,54,1],[103,54,2],[86,88,3]],false,[[56,38,"80°"],[38,82,"65°"],[124,82,"35°"]]],
        ["scalene","three unequal sides measuring 9 cm, 12 cm and 16 cm","22,20 150,20 118,92",[[70,56,1],[134,56,2],[86,20,3]],false,[[60,62,"12 cm"],[144,60,"9 cm"],[86,14,"16 cm"]]],
        ["scalene","three different angles of 50°, 55° and 75°","24,90 148,90 78,16",[[51,53,1],[113,53,2],[86,90,3]],false,[[78,36,"75°"],[46,84,"55°"],[124,84,"50°"]]],
        ["scalene","three unequal sides measuring 6 cm, 10 cm and 13 cm","22,90 150,90 52,24",[[37,57,1],[101,57,2],[86,90,3]],false,[[28,54,"6 cm"],[110,54,"10 cm"],[86,104,"13 cm"]]],
        ["right-angled","a 90° angle at its top-left corner","32,18 144,18 32,92",[],true,[[54,34,"90°"]],[32,18]],
        ["right-angled","a 90° angle at its top-right corner","28,18 140,18 140,92",[],true,[[118,34,"90°"]],[128,18]],
        ["right-angled","angles of 90°, 35° and 55°","30,18 30,92 146,92",[],true,[[42,38,"55°"],[118,86,"35°"]],[30,80]],
        ["right-angled","angles of 90°, 40° and 50°","140,18 140,92 26,92",[],true,[[128,38,"50°"],[54,86,"40°"]],[128,80]],
        ["right-angled","sides of 3 cm, 4 cm and 5 cm with a 90° corner","36,22 36,92 134,92",[],true,[[20,58,"3 cm"],[85,105,"4 cm"],[92,50,"5 cm"]],[36,80]],
        ["right-angled","sides of 6 cm, 8 cm and 10 cm with a 90° corner","138,20 138,92 32,92",[],true,[[154,58,"6 cm"],[85,105,"8 cm"],[78,48,"10 cm"]],[126,80]],
        ["right-angled","angles of 90°, 30° and 60°","30,20 144,20 30,92",[],true,[[44,72,"60°"],[116,34,"30°"]],[30,20]],
        ["right-angled","sides of 5 cm, 12 cm and 13 cm with a 90° corner","24,28 24,92 148,92",[],true,[[12,62,"5 cm"],[86,105,"12 cm"],[92,52,"13 cm"]],[24,80]],
        ["right-angled","angles of 90°, 45° and 45°","46,16 46,92 122,92",[],true,[[58,40,"45°"],[102,86,"45°"]],[46,80]],
        ["right-angled","angles of 90°, 25° and 65°","26,18 144,18 144,90",[],true,[[132,70,"65°"],[54,32,"25°"]],[132,18]],
        ["right-angled","sides of 9 cm, 12 cm and 15 cm with a 90° corner","34,20 34,92 138,92",[],true,[[18,58,"9 cm"],[86,105,"12 cm"],[94,50,"15 cm"]],[34,80]],
      ],
      render([type, desc, pts, ticks, isRight, labels, raPos]) {
        const accepted = type === 'isosceles'
          ? ['Isosceles', 'isosceles triangle']
          : type === 'equilateral'
          ? ['Equilateral', 'equilateral triangle']
          : type === 'scalene'
          ? ['Scalene', 'scalene triangle']
          : ['Right-angled', 'right angled', 'right', 'right triangle', 'right-angled triangle', 'right angled triangle'];
        const tickHtml = ticks.map(([x, y, cnt]) => {
          let s = '';
          for (let i = 0; i < cnt; i++) {
            const off = (i - (cnt - 1) / 2) * 5;
            s += `<line x1="${x + off - 3}" y1="${y - 5}" x2="${x + off + 3}" y2="${y + 5}" stroke="#111" stroke-width="1.4"/>`;
          }
          return s;
        }).join('');
        const raX = raPos ? raPos[0] : (pts.startsWith('142') ? 130 : pts.startsWith('30') ? 30 : pts.startsWith('34') ? 34 : 28);
        const raY = raPos ? raPos[1] : 80;
        const raHtml = isRight ? `<rect x="${raX}" y="${raY}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.3"/>` : '';
        const lblHtml = (labels || []).map(([lx, ly, txt]) => `<text x="${lx}" y="${ly}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${txt}</text>`).join('');
        return {
          promptHtml: `<p class="q-text">The triangle shown below has ${desc}. What type of triangle is it?</p>`,
          diagramHtml: `<svg viewBox="0 0 176 112" width="172" height="108" aria-label="Triangle">
            <polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${tickHtml}${raHtml}${lblHtml}
          </svg>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${accepted[0]} triangle</b> — A triangle with ${desc} is a(n) <b>${accepted[0]} triangle</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [101, 102, 104],
      variants: [
        ['triangular-based prism', 'right', 'Add 1 congruent triangle on the LEFT edge of the middle rectangle.'],
        ['triangular-based prism', 'left', 'Add 1 congruent triangle on the RIGHT edge of the middle rectangle.'],
        ['triangular-based prism', 'top', 'Add 1 congruent triangle on the BOTTOM edge of the middle rectangle (horizontal layout).'],
        ['triangular-based prism', 'missRect', 'Add the 3rd rectangular face along the bottom edge of the two rectangles.'],
        ['cube', 'cubeRight', 'Add the 6th square face on the RIGHT side of the vertical strip (e.g. next to the 2nd square).'],
        ['cube', 'cubeLeft', 'Add the 6th square face on the LEFT side of the vertical strip.'],
        ['cube', 'cubeBot', 'Add the 6th square face at the bottom of the vertical strip of 3 squares.'],
        ['square-based pyramid', 'pyrTop', 'Add the 4th triangular face on the TOP edge of the square base.'],
        ['square-based pyramid', 'pyrBot', 'Add the 4th triangular face on the BOTTOM edge of the square base.'],
        ['square-based pyramid', 'pyrLeft', 'Add the 4th triangular face on the LEFT edge of the square base.'],
        ['square-based pyramid', 'pyrRight', 'Add the 4th triangular face on the RIGHT edge of the square base.'],
        ['closed cylinder', 'cylBot', 'Add a 2nd congruent circle touching the BOTTOM edge of the rectangle.'],
        ['closed cylinder', 'cylTop', 'Add a 2nd congruent circle touching the TOP edge of the rectangle.'],
        ['cuboid', 'cuboidSide', 'Add the 6th rectangular face on the RIGHT side of the central strip.'],
        ['cuboid', 'cuboidTop', 'Add the 6th rectangular face at the TOP of the central strip.'],
        ['triangular-based pyramid', 'tetMiss', 'Add the 4th congruent triangle attached to the remaining open edge of the central triangle.'],
        ["cube","poly","Add the 6th square at the bottom-left flap to complete the 1-4-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[0,0]],"miss":[0,2]}],
        ["cube","poly","Add the 6th square at the top-left flap to complete the 1-4-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[1,2]],"miss":[0,0]}],
        ["cube","poly","Add the 6th square above the 3rd square in the horizontal row.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[1,2]],"miss":[2,0]}],
        ["cube","poly","Add the 6th square below the 4th square in the horizontal row.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[0,0]],"miss":[3,2]}],
        ["cube","poly","Add the 6th square at the right end of the horizontal strip of 3 squares.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[1,0],[2,2]],"miss":[3,1]}],
        ["cube","poly","Add the 6th square at the left end of the horizontal strip of 3 squares.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[1,1],[2,1],[3,1],[1,0],[2,2]],"miss":[0,1]}],
        ["cube","poly","Add the 6th square above the 4th square to complete the T-shaped cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[3,2]],"miss":[3,0]}],
        ["cube","poly","Add the 6th square below the 2nd square to complete the cross cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,1],[1,1],[2,1],[3,1],[1,0]],"miss":[1,2]}],
        ["cube","poly","Add the 6th square on the bottom-right to complete the 2-3-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,0],[1,0],[1,1],[2,1],[3,1]],"miss":[3,2]}],
        ["cube","poly","Add the 6th square on the top-left to complete the 2-3-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[1,0],[1,1],[2,1],[3,1],[2,2]],"miss":[0,0]}],
        ["cube","poly","Add the 6th square below the middle square to complete the 2-3-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,0],[1,0],[1,1],[2,1],[3,1]],"miss":[1,2]}],
        ["cube","poly","Add the 6th square below the 3rd column to complete the 2-3-1 cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,0],[1,0],[1,1],[2,1],[3,1]],"miss":[2,2]}],
        ["cube","poly","Add the 6th square at the bottom-right step to complete the staircase (2-2-2) cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[0,0],[1,0],[1,1],[2,1],[2,2]],"miss":[3,2]}],
        ["cube","poly","Add the 6th square at the top-left step to complete the staircase (2-2-2) cube net.",{"type":"grid","s":24,"ox":36,"oy":24,"cells":[[1,0],[1,1],[2,1],[2,2],[3,2]],"miss":[0,0]}],
        ["cube","poly","Add the 6th square at the bottom-right to complete the 3-3 cube net.",{"type":"grid","s":24,"ox":26,"oy":34,"cells":[[0,0],[1,0],[2,0],[2,1],[3,1]],"miss":[4,1]}],
        ["cube","poly","Add the 6th square at the top of the vertical strip of 3 squares.",{"type":"grid","s":24,"ox":60,"oy":12,"cells":[[1,1],[1,2],[1,3],[0,2],[2,1]],"miss":[1,0]}],
        ["cuboid","poly","Add the 6th rectangular face on the LEFT side of the central strip.",{"type":"shapes","base":[{"t":"r","x":76,"y":10,"w":40,"h":20},{"t":"r","x":76,"y":30,"w":40,"h":30},{"t":"r","x":76,"y":60,"w":40,"h":20},{"t":"r","x":76,"y":80,"w":40,"h":30},{"t":"r","x":116,"y":30,"w":20,"h":30}],"miss":{"t":"r","x":56,"y":30,"w":20,"h":30}}],
        ["cuboid","poly","Add the 6th rectangular face at the BOTTOM of the central strip.",{"type":"shapes","base":[{"t":"r","x":76,"y":10,"w":40,"h":20},{"t":"r","x":76,"y":30,"w":40,"h":30},{"t":"r","x":76,"y":60,"w":40,"h":20},{"t":"r","x":56,"y":30,"w":20,"h":30},{"t":"r","x":116,"y":30,"w":20,"h":30}],"miss":{"t":"r","x":76,"y":80,"w":40,"h":30}}],
        ["cuboid","poly","Add the 6th rectangular face on the RIGHT of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":26,"y":42,"w":36,"h":36},{"t":"r","x":62,"y":42,"w":24,"h":36},{"t":"r","x":86,"y":42,"w":36,"h":36},{"t":"r","x":26,"y":18,"w":36,"h":24},{"t":"r","x":26,"y":78,"w":36,"h":24}],"miss":{"t":"r","x":122,"y":42,"w":24,"h":36}}],
        ["cuboid","poly","Add the 6th rectangular face above the 3rd rectangle of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":26,"y":42,"w":36,"h":36},{"t":"r","x":62,"y":42,"w":24,"h":36},{"t":"r","x":86,"y":42,"w":36,"h":36},{"t":"r","x":122,"y":42,"w":24,"h":36},{"t":"r","x":86,"y":78,"w":36,"h":24}],"miss":{"t":"r","x":86,"y":18,"w":36,"h":24}}],
        ["cuboid","poly","Add the 6th rectangular face below the 1st rectangle of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":26,"y":42,"w":36,"h":36},{"t":"r","x":62,"y":42,"w":24,"h":36},{"t":"r","x":86,"y":42,"w":36,"h":36},{"t":"r","x":122,"y":42,"w":24,"h":36},{"t":"r","x":26,"y":18,"w":36,"h":24}],"miss":{"t":"r","x":26,"y":78,"w":36,"h":24}}],
        ["cuboid","poly","Add the 6th square end face on the RIGHT side of the tall cuboid net.",{"type":"shapes","base":[{"t":"r","x":74,"y":12,"w":44,"h":24},{"t":"r","x":74,"y":36,"w":44,"h":24},{"t":"r","x":74,"y":60,"w":44,"h":24},{"t":"r","x":74,"y":84,"w":44,"h":24},{"t":"r","x":50,"y":60,"w":24,"h":24}],"miss":{"t":"r","x":118,"y":60,"w":24,"h":24}}],
        ["cuboid","poly","Add the 6th square end face on the LEFT side of the tall cuboid net.",{"type":"shapes","base":[{"t":"r","x":74,"y":12,"w":44,"h":24},{"t":"r","x":74,"y":36,"w":44,"h":24},{"t":"r","x":74,"y":60,"w":44,"h":24},{"t":"r","x":74,"y":84,"w":44,"h":24},{"t":"r","x":118,"y":36,"w":24,"h":24}],"miss":{"t":"r","x":50,"y":36,"w":24,"h":24}}],
        ["cuboid","poly","Add the 6th rectangular face at the LEFT end of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":56,"y":40,"w":26,"h":40},{"t":"r","x":82,"y":40,"w":38,"h":40},{"t":"r","x":120,"y":40,"w":26,"h":40},{"t":"r","x":82,"y":14,"w":38,"h":26},{"t":"r","x":82,"y":80,"w":38,"h":26}],"miss":{"t":"r","x":18,"y":40,"w":38,"h":40}}],
        ["triangular-based prism","poly","Add the 2nd congruent triangle on the TOP edge of the horizontal middle rectangle.",{"type":"shapes","base":[{"t":"r","x":36,"y":42,"w":38,"h":34},{"t":"r","x":74,"y":42,"w":38,"h":34},{"t":"r","x":112,"y":42,"w":38,"h":34},{"t":"p","pts":"74,76 93,108 112,76"}],"miss":{"t":"p","pts":"74,42 93,10 112,42"}}],
        ["triangular-based prism","poly","Add the 3rd rectangular face along the TOP edge of the two rectangles.",{"type":"shapes","base":[{"t":"r","x":74,"y":44,"w":44,"h":28},{"t":"r","x":74,"y":72,"w":44,"h":28},{"t":"p","pts":"74,44 42,58 74,72"},{"t":"p","pts":"118,44 150,58 118,72"}],"miss":{"t":"r","x":74,"y":16,"w":44,"h":28}}],
        ["triangular-based prism","poly","Add the 3rd rectangular face on the RIGHT of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":38,"y":42,"w":38,"h":34},{"t":"r","x":76,"y":42,"w":38,"h":34},{"t":"p","pts":"76,42 95,12 114,42"},{"t":"p","pts":"76,76 95,106 114,76"}],"miss":{"t":"r","x":114,"y":42,"w":38,"h":34}}],
        ["triangular-based prism","poly","Add the 3rd rectangular face on the LEFT of the horizontal strip.",{"type":"shapes","base":[{"t":"r","x":76,"y":42,"w":38,"h":34},{"t":"r","x":114,"y":42,"w":38,"h":34},{"t":"p","pts":"76,42 95,12 114,42"},{"t":"p","pts":"76,76 95,106 114,76"}],"miss":{"t":"r","x":38,"y":42,"w":38,"h":34}}],
        ["triangular-based prism","poly","Add the 2nd triangle attached to the LEFT edge of the top rectangle.",{"type":"shapes","base":[{"t":"r","x":72,"y":16,"w":48,"h":28},{"t":"r","x":72,"y":44,"w":48,"h":28},{"t":"r","x":72,"y":72,"w":48,"h":28},{"t":"p","pts":"120,16 148,30 120,44"}],"miss":{"t":"p","pts":"72,16 44,30 72,44"}}],
        ["triangular-based prism","poly","Add the 2nd triangle attached to the RIGHT edge of the bottom rectangle.",{"type":"shapes","base":[{"t":"r","x":72,"y":16,"w":48,"h":28},{"t":"r","x":72,"y":44,"w":48,"h":28},{"t":"r","x":72,"y":72,"w":48,"h":28},{"t":"p","pts":"72,72 44,86 72,100"}],"miss":{"t":"p","pts":"120,72 148,86 120,100"}}],
        ["triangular-based prism","poly","Add the 2nd triangle on the BOTTOM edge of the first horizontal rectangle.",{"type":"shapes","base":[{"t":"r","x":38,"y":42,"w":38,"h":34},{"t":"r","x":76,"y":42,"w":38,"h":34},{"t":"r","x":114,"y":42,"w":38,"h":34},{"t":"p","pts":"38,42 57,12 76,42"}],"miss":{"t":"p","pts":"38,76 57,106 76,76"}}],
        ["square-based pyramid","poly","Add the missing 4th triangular face attached to the right side of the row of triangles.",{"type":"shapes","base":[{"t":"r","x":34,"y":58,"w":34,"h":34},{"t":"p","pts":"34,58 51,22 68,58"},{"t":"p","pts":"68,58 51,22 96,46"},{"t":"p","pts":"96,46 51,22 104,22"}],"miss":{"t":"p","pts":"34,58 51,22 6,46"}}],
        ["rectangular-based pyramid","poly","Add the 4th triangular face on the TOP edge of the rectangular base.",{"type":"shapes","base":[{"t":"r","x":68,"y":44,"w":56,"h":32},{"t":"p","pts":"68,76 96,108 124,76"},{"t":"p","pts":"68,44 38,60 68,76"},{"t":"p","pts":"124,44 154,60 124,76"}],"miss":{"t":"p","pts":"68,44 96,12 124,44"}}],
        ["rectangular-based pyramid","poly","Add the 4th triangular face on the BOTTOM edge of the rectangular base.",{"type":"shapes","base":[{"t":"r","x":68,"y":44,"w":56,"h":32},{"t":"p","pts":"68,44 96,12 124,44"},{"t":"p","pts":"68,44 38,60 68,76"},{"t":"p","pts":"124,44 154,60 124,76"}],"miss":{"t":"p","pts":"68,76 96,108 124,76"}}],
        ["rectangular-based pyramid","poly","Add the 4th triangular face on the RIGHT edge of the rectangular base.",{"type":"shapes","base":[{"t":"r","x":68,"y":44,"w":56,"h":32},{"t":"p","pts":"68,44 96,12 124,44"},{"t":"p","pts":"68,76 96,108 124,76"},{"t":"p","pts":"68,44 38,60 68,76"}],"miss":{"t":"p","pts":"124,44 154,60 124,76"}}],
        ["rectangular-based pyramid","poly","Add the 4th triangular face on the LEFT edge of the rectangular base.",{"type":"shapes","base":[{"t":"r","x":68,"y":44,"w":56,"h":32},{"t":"p","pts":"68,44 96,12 124,44"},{"t":"p","pts":"68,76 96,108 124,76"},{"t":"p","pts":"124,44 154,60 124,76"}],"miss":{"t":"p","pts":"68,44 38,60 68,76"}}],
        ["closed cylinder","poly","Add the 2nd congruent circle touching the RIGHT edge of the vertical rectangle.",{"type":"shapes","base":[{"t":"r","x":78,"y":16,"w":36,"h":88},{"t":"c","cx":60,"cy":60,"r":18}],"miss":{"t":"c","cx":132,"cy":60,"r":18}}],
        ["closed cylinder","poly","Add the 2nd congruent circle touching the LEFT edge of the vertical rectangle.",{"type":"shapes","base":[{"t":"r","x":78,"y":16,"w":36,"h":88},{"t":"c","cx":132,"cy":60,"r":18}],"miss":{"t":"c","cx":60,"cy":60,"r":18}}],
        ["closed cylinder","poly","Add a 2nd circle touching the BOTTOM-RIGHT of the curved-surface rectangle.",{"type":"shapes","base":[{"t":"r","x":44,"y":44,"w":104,"h":32},{"t":"c","cx":70,"cy":28,"r":16}],"miss":{"t":"c","cx":122,"cy":92,"r":16}}],
        ["closed cylinder","poly","Add a 2nd circle touching the TOP-LEFT of the curved-surface rectangle.",{"type":"shapes","base":[{"t":"r","x":44,"y":44,"w":104,"h":32},{"t":"c","cx":122,"cy":92,"r":16}],"miss":{"t":"c","cx":70,"cy":28,"r":16}}],
        ["closed cylinder","poly","Add the rectangular curved surface connecting the two circular ends.",{"type":"shapes","base":[{"t":"c","cx":96,"cy":24,"r":16},{"t":"c","cx":96,"cy":96,"r":16}],"miss":{"t":"r","x":48,"y":40,"w":96,"h":40}}],
        ["triangular-based pyramid","poly","Add the 4th congruent triangle attached to the TOP-LEFT edge of the central triangle.",{"type":"shapes","base":[{"t":"p","pts":"96,30 68,78 124,78"},{"t":"p","pts":"124,78 152,30 96,30"},{"t":"p","pts":"68,78 124,78 96,114"}],"miss":{"t":"p","pts":"68,78 40,30 96,30"}}],
        ["triangular-based pyramid","poly","Add the 4th congruent triangle attached to the TOP-RIGHT edge of the central triangle.",{"type":"shapes","base":[{"t":"p","pts":"96,30 68,78 124,78"},{"t":"p","pts":"68,78 40,30 96,30"},{"t":"p","pts":"68,78 124,78 96,114"}],"miss":{"t":"p","pts":"124,78 152,30 96,30"}}],
        ["pentagonal prism","poly","Add the 5th rectangular side face on the RIGHT end of the strip.",{"type":"shapes","base":[{"t":"r","x":32,"y":44,"w":24,"h":34},{"t":"r","x":56,"y":44,"w":24,"h":34},{"t":"r","x":80,"y":44,"w":24,"h":34},{"t":"r","x":104,"y":44,"w":24,"h":34},{"t":"p","pts":"80,44 104,44 111,26 92,14 73,26"},{"t":"p","pts":"80,78 104,78 111,96 92,108 73,96"}],"miss":{"t":"r","x":128,"y":44,"w":24,"h":34}}],
        ["hexagonal prism","poly","Add the 2nd hexagonal base attached to the BOTTOM edge of the strip.",{"type":"shapes","base":[{"t":"r","x":28,"y":44,"w":22,"h":32},{"t":"r","x":50,"y":44,"w":22,"h":32},{"t":"r","x":72,"y":44,"w":22,"h":32},{"t":"r","x":94,"y":44,"w":22,"h":32},{"t":"r","x":116,"y":44,"w":22,"h":32},{"t":"r","x":138,"y":44,"w":22,"h":32},{"t":"p","pts":"72,44 94,44 104,29 94,14 72,14 62,29"}],"miss":{"t":"p","pts":"72,76 94,76 104,91 94,106 72,106 62,91"}}],
      ],
      render([solid, kind, tip, cfg]) {
        let baseSvg = '', solSvg = '';
        if (kind === 'right') {
          baseSvg = `<rect x="75" y="16" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="44" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="72" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="119,44 152,58 119,72" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          solSvg = baseSvg + `<polygon points="75,44 42,58 75,72" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'left') {
          baseSvg = `<rect x="75" y="16" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="44" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="72" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,44 42,58 75,72" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          solSvg = baseSvg + `<polygon points="119,44 152,58 119,72" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'top') {
          baseSvg = `<rect x="34" y="42" width="38" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="72" y="42" width="38" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="110" y="42" width="38" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="72,42 91,12 110,42" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          solSvg = baseSvg + `<polygon points="72,78 91,108 110,78" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
        } else if (kind === 'missRect') {
          baseSvg = `<rect x="75" y="16" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="44" width="44" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="119,44 152,58 119,72" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,44 42,58 75,72" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          solSvg = baseSvg + `<rect x="75" y="72" width="44" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
        } else if (kind.startsWith('cube')) {
          const sq = (x, y) => `<rect x="${x}" y="${y}" width="24" height="24" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const sol = (x, y) => `<rect x="${x}" y="${y}" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
          if (kind === 'cubeRight') {
            baseSvg = sq(84,12)+sq(84,36)+sq(84,60)+sq(84,84)+sq(60,36);
            solSvg = baseSvg + sol(108,36);
          } else if (kind === 'cubeLeft') {
            baseSvg = sq(84,12)+sq(84,36)+sq(84,60)+sq(84,84)+sq(108,36);
            solSvg = baseSvg + sol(60,36);
          } else {
            baseSvg = sq(84,12)+sq(84,36)+sq(84,60)+sq(60,36)+sq(108,36);
            solSvg = baseSvg + sol(84,84);
          }
        } else if (kind.startsWith('pyr')) {
          const b = `<rect x="78" y="42" width="36" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const tT = `<polygon points="78,42 96,12 114,42" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const tB = `<polygon points="78,78 96,108 114,78" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const tL = `<polygon points="78,42 48,60 78,78" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const tR = `<polygon points="114,42 144,60 114,78" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const sMap = {
            pyrTop: [b+tB+tL+tR, `<polygon points="78,42 96,12 114,42" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`],
            pyrBot: [b+tT+tL+tR, `<polygon points="78,78 96,108 114,78" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`],
            pyrLeft: [b+tT+tB+tR, `<polygon points="78,42 48,60 78,78" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`],
            pyrRight: [b+tT+tB+tL, `<polygon points="114,42 144,60 114,78" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`],
          };
          baseSvg = sMap[kind][0]; solSvg = baseSvg + sMap[kind][1];
        } else if (kind.startsWith('cyl')) {
          const r = `<rect x="52" y="42" width="88" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const cT = `<circle cx="96" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          const cB = `<circle cx="96" cy="96" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          if (kind === 'cylBot') { baseSvg = r + cT; solSvg = baseSvg + `<circle cx="96" cy="96" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`; }
          else { baseSvg = r + cB; solSvg = baseSvg + `<circle cx="96" cy="24" r="18" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`; }
        } else if (kind.startsWith('cuboid')) {
          const r1 = `<rect x="76" y="10" width="40" height="22" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const r2 = `<rect x="76" y="32" width="40" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const r3 = `<rect x="76" y="62" width="40" height="22" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const r4 = `<rect x="76" y="84" width="40" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const rL = `<rect x="54" y="32" width="22" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const rR = `<rect x="116" y="32" width="22" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          if (kind === 'cuboidSide') { baseSvg = r1+r2+r3+r4+rL; solSvg = baseSvg + `<rect x="116" y="32" width="22" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`; }
          else { baseSvg = r2+r3+r4+rL+rR; solSvg = baseSvg + `<rect x="76" y="10" width="40" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`; }
        } else if (kind === 'poly' && cfg) {
          if (cfg.type === 'grid') {
            const { s, ox, oy, cells, miss } = cfg;
            baseSvg = cells.map(([c, r]) => `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.4"/>`).join('');
            solSvg = baseSvg + `<rect x="${ox + miss[0] * s}" y="${oy + miss[1] * s}" width="${s}" height="${s}" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
          } else {
            const drawP = (p, isSol) => {
              const st = isSol ? 'fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"' : 'fill="#fff" stroke="#111" stroke-width="1.5"';
              if (p.t === 'r') return `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" ${st}/>`;
              if (p.t === 'p') return `<polygon points="${p.pts}" ${st}/>`;
              return `<circle cx="${p.cx}" cy="${p.cy}" r="${p.r}" ${st}/>`;
            };
            baseSvg = cfg.base.map((p) => drawP(p, false)).join('');
            solSvg = baseSvg + drawP(cfg.miss, true);
          }
        } else {
          baseSvg = `<polygon points="96,24 68,72 124,72" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="68,72 40,24 96,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="124,72 152,24 96,24" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          solSvg = baseSvg + `<polygon points="68,72 124,72 96,114" fill="#dcfce7" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,3"/>`;
        }
        return {
          promptHtml: `<p class="q-text">Complete the drawing below to show the net of a <b>${solid}</b>. (Describe the missing face and check your sketch against the solution.)</p>`,
          diagramHtml: `<svg viewBox="0 0 192 120" width="192" height="120" aria-label="Incomplete net of ${solid}">${baseSvg}</svg>`,
          answer: null,
          solutionHtml: `<b>Model Answer:</b> ${tip}<div style="margin-top:6px;"><svg viewBox="0 0 192 120" width="180" height="112">${solSvg}</svg></div>`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [126, 127],
      variants: [
        [1, 'quarter', 'ANTI-CLOCKWISE'], [3, 'quarter', 'ANTI-CLOCKWISE'], [5, 'quarter', 'CLOCKWISE'],
        [7, 'quarter', 'CLOCKWISE'], [2, 'half', 'ANTI-CLOCKWISE'], [6, 'half', 'CLOCKWISE'],
        [0, 'three-quarter', 'CLOCKWISE'], [4, 'three-quarter', 'ANTI-CLOCKWISE'], [6, 'quarter', 'ANTI-CLOCKWISE'],
        [2, 'quarter', 'CLOCKWISE'], [3, 'half', 'CLOCKWISE'], [7, 'half', 'ANTI-CLOCKWISE'],
        [1, 'three-quarter', 'ANTI-CLOCKWISE'], [5, 'three-quarter', 'CLOCKWISE'], [0, 'quarter', 'ANTI-CLOCKWISE'],
        [4, 'quarter', 'CLOCKWISE'],
        [1,"quarter","CLOCKWISE"], [3,"quarter","CLOCKWISE"], [5,"quarter","ANTI-CLOCKWISE"],
        [7,"quarter","ANTI-CLOCKWISE"], [0,"half","CLOCKWISE"], [1,"half","ANTI-CLOCKWISE"],
        [4,"half","CLOCKWISE"], [5,"half","ANTI-CLOCKWISE"], [2,"three-quarter","CLOCKWISE"],
        [3,"three-quarter","ANTI-CLOCKWISE"], [6,"three-quarter","CLOCKWISE"],
        [7,"three-quarter","ANTI-CLOCKWISE"], [0,"quarter","CLOCKWISE"], [4,"quarter","ANTI-CLOCKWISE"],
        [2,"three-quarter","ANTI-CLOCKWISE"], [0,"one-eighth","CLOCKWISE",8,"Maya"],
        [3,"one-eighth","ANTI-CLOCKWISE",8,"Devon"], [2,"three-eighths","CLOCKWISE",8,"Priya"],
        [6,"three-eighths","ANTI-CLOCKWISE",8,"Kevon"], [1,"five-eighths","CLOCKWISE",8,"Zara"],
        [5,"five-eighths","ANTI-CLOCKWISE",8,"Liam"], [7,"three-eighths","CLOCKWISE",8,"Asha"],
        [4,"five-eighths","ANTI-CLOCKWISE",8,"Tariq"], [5,"one-eighth","CLOCKWISE",8,"Nadia"],
        [2,"five-eighths","CLOCKWISE",8,"Caleb"], [12,"quarter","CLOCKWISE",12,"Ravi"],
        [3,"quarter","CLOCKWISE",12,"Sasha"], [6,"quarter","ANTI-CLOCKWISE",12,"Marcus"],
        [9,"quarter","ANTI-CLOCKWISE",12,"Elena"], [1,"quarter","CLOCKWISE",12,"Jaden"],
        [2,"quarter","ANTI-CLOCKWISE",12,"Leah"], [5,"half","CLOCKWISE",12,"Rishi"],
        [8,"half","ANTI-CLOCKWISE",12,"Keisha"], [11,"half","CLOCKWISE",12,"Tasha"],
        [4,"three-quarter","CLOCKWISE",12,"Brandon"], [7,"three-quarter","ANTI-CLOCKWISE",12,"Chloe"],
        [10,"three-quarter","CLOCKWISE",12,"Darius"], [12,"three-quarter","ANTI-CLOCKWISE",12,"Faith"],
        [2,"three-quarter","CLOCKWISE",12,"Gabriel"], [12,"one-third","CLOCKWISE",12,"Hannah"],
        [4,"one-third","ANTI-CLOCKWISE",12,"Isaiah"], [7,"one-third","CLOCKWISE",12,"Jada"],
        [10,"one-sixth","CLOCKWISE",12,"Jamal"], [3,"one-sixth","ANTI-CLOCKWISE",12,"Jasmine"],
        [9,"two-thirds","CLOCKWISE",12,"Kyle"],
      ],
      render([startNum, turnName, dir, dialMax, personName]) {
        const nDiv = dialMax || 8;
        const who = personName || 'Sunil';
        const stepMap8 = { 'one-eighth': 1, quarter: 2, 'three-eighths': 3, half: 4, 'five-eighths': 5, 'three-quarter': 6, 'seven-eighths': 7 };
        const stepMap12 = { 'one-sixth': 2, quarter: 3, 'one-third': 4, half: 6, 'two-thirds': 8, 'three-quarter': 9, 'five-sixths': 10 };
        const steps = nDiv === 12 ? stepMap12[turnName] : stepMap8[turnName];
        const delta = dir === 'CLOCKWISE' ? steps : -steps;
        const startIdx = nDiv === 12 ? (startNum % 12) : startNum;
        let ans = ((startIdx + delta) % nDiv + nDiv) % nDiv;
        if (nDiv === 12 && ans === 0) ans = 12;
        const cx = 76, cy = 76, r = 62;
        let lines = '', labels = '';
        for (let i = 0; i < nDiv; i++) {
          const a = (i * (360 / nDiv) - 90) * Math.PI / 180;
          const lbl = nDiv === 12 ? (i === 0 ? 12 : i) : i;
          lines += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#666" stroke-width="1" stroke-dasharray="4,3"/>`;
          labels += `<text x="${(cx + (r - 12) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 12) * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="${nDiv === 12 ? 12 : 14}" font-weight="700">${lbl}</text>`;
        }
        const aS = (startIdx * (360 / nDiv) - 90) * Math.PI / 180;
        const ax = cx + 38 * Math.cos(aS), ay = cy + 38 * Math.sin(aS);
        return {
          promptHtml: `<p class="q-text">${who} changes the position of the arrow on the circular dial shown below. ${who === 'Sunil' ? 'He' : who} makes a <b>${turnName} turn ${dir}</b>. At which number is the arrow now pointing?</p>`,
          diagramHtml: `<svg viewBox="0 0 152 152" width="146" height="146" aria-label="Circular dial">
            <defs><marker id="dl-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${lines}${labels}
            <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#111" stroke-width="2.6" marker-end="url(#dl-a)"/>
            <circle cx="${cx}" cy="${cy}" r="4" fill="#111"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — On a ${nDiv}-number dial, a ${turnName} turn = ${steps} spaces. Moving ${steps} spaces ${dir.toLowerCase()} from ${startNum} lands on <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'cookies',
      syllabusObj: [187, 188],
      variants: [
        [15, 8, 10], [12, 9, 15], [14, 10, 6], [18, 7, 11],
        [20, 11, 14], [16, 8, 12], [9, 14, 13], [22, 10, 16],
        [13, 17, 15], [19, 11, 9], [24, 12, 15], [11, 16, 18],
        [25, 14, 12], [17, 9, 10], [21, 15, 18], [14, 20, 11],
        [10,7,16], [10,11,12], [10,15,11], [10,19,22], [10,23,18], [10,27,17], [13,7,10], [13,11,21],
        [13,15,20], [13,19,16], [13,23,12], [13,27,11], [16,7,19], [16,11,15], [16,15,14], [16,19,10],
        [16,23,21], [16,27,20], [19,7,13], [19,15,23], [19,23,15], [19,27,14], [22,11,18], [22,15,17],
        [22,19,13], [22,23,9], [22,27,23], [25,7,16], [25,11,12], [25,15,11], [25,19,22], [25,23,18],
        [25,27,17], [28,7,10], [28,11,21], [28,15,20], [28,19,16], [28,23,12], [28,27,11], [31,7,19],
        [31,11,15], [31,15,14], [31,19,10], [31,23,21], [31,27,20],
      ],
      render([a, b, c]) {
        const sum = a + b + c;
        const ans = sum / 3;
        const bag = (x, n) => `<g transform="translate(${x},8)">
          <path d="M22,12 L16,4 L24,6 L28,2 L32,6 L40,4 L34,12 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
          <path d="M18,16 Q28,13 38,16 L50,58 Q28,64 6,58 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="28" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${n}</text>
          <text x="28" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">cookies</text>
        </g>`;
        return {
          promptHtml: `<p class="q-text">Cookies were packaged in three bags as shown below. What is the <b>mean</b> number of cookies in a bag?</p>`,
          diagramHtml: `<svg viewBox="0 0 216 74" width="210" height="72" aria-label="Three bags of cookies">${bag(8, a)}${bag(78, b)}${bag(148, c)}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cookies</b> — Mean = (${a} + ${b} + ${c}) &divide; 3 = ${sum} &divide; 3 = <b>${ans} cookies</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'haircuts',
      syllabusObj: [179, 180],
      variants: [
        [[1, 4, 2, 2, 6], 75, 0], [[2, 3, 2, 4, 5], 80, 0], [[1, 3, 2, 3, 6], 90, 2],
        [[2, 5, 1, 2, 5], 60, 1], [[3, 2, 2, 3, 5], 105, 0], [[1, 4, 3, 2, 5], 90, 3],
        [[2, 4, 2, 1, 6], 75, 4], [[2, 3, 3, 2, 6], 96, 1], [[1, 5, 2, 3, 4], 90, 0],
        [[3, 4, 2, 1, 5], 120, 2], [[2, 2, 3, 3, 5], 75, 4], [[1, 3, 4, 2, 5], 60, 1],
        [[2, 4, 3, 2, 4], 105, 3], [[3, 3, 1, 2, 6], 90, 0], [[1, 4, 2, 3, 6], 80, 2],
        [[2, 5, 2, 3, 4], 96, 4],
        [[2,3,4,2,5],64,0], [[1,5,3,2,4],75,1], [[3,2,4,1,5],90,2], [[2,4,1,3,6],112,3],
        [[1,3,5,2,4],120,4], [[3,4,1,2,5],135,0], [[2,5,3,1,4],150,1], [[1,2,4,3,6],48,2],
        [[4,2,3,1,5],60,3], [[2,3,5,2,4],80,4], [[1,4,4,2,5],96,0], [[3,1,4,2,6],112,1],
        [[2,4,2,3,5],128,2], [[1,5,2,4,3],135,3], [[3,3,2,4,5],170,4], [[2,6,1,3,4],48,0],
        [[1,3,3,4,5],64,1], [[4,3,2,1,6],80,2], [[2,2,4,3,6],102,3], [[3,5,1,2,5],112,4],
        [[1,4,3,3,6],136,0], [[2,3,2,5,4],144,1], [[3,2,5,2,4],160,2], [[1,6,2,3,5],51,3],
        [[2,4,4,1,5],64,4], [[4,1,3,2,5],75,0], [[1,2,5,4,3],90,1], [[3,4,2,3,5],119,2],
        [[2,5,1,4,6],144,3], [[1,3,4,3,5],144,4], [[3,2,3,4,6],180,0], [[2,4,3,4,5],54,1],
        [[1,5,4,2,6],72,2], [[4,2,2,3,5],80,3], [[2,3,4,3,6],108,4], [[3,5,2,1,4],105,0],
        [[1,4,2,5,4],128,1], [[2,6,2,1,5],144,2], [[3,1,5,3,4],160,3], [[4,3,1,2,5],45,4],
        [[2,2,5,3,6],72,0], [[1,5,3,4,5],90,1], [[3,4,3,2,6],108,2], [[2,3,1,5,5],112,3],
        [[4,2,3,2,6],136,4],
      ],
      render([icons, total, askIdx]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const totalIcons = icons.reduce((s, x) => s + x, 0);
        const perIcon = total / totalIcons;
        const ans = icons[askIdx] * perIcon;
        const faceSvg = (cx, cy) => `<g>
          <circle cx="${cx}" cy="${cy}" r="9" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
          <circle cx="${cx - 3}" cy="${cy - 2}" r="1.2" fill="#111"/>
          <circle cx="${cx + 3}" cy="${cy - 2}" r="1.2" fill="#111"/>
          <path d="M${cx - 3.5},${cy + 3} Q${cx},${cy + 6} ${cx + 3.5},${cy + 3}" fill="none" stroke="#111" stroke-width="1.1"/>
        </g>`;
        const rows = days.map((d, r) => {
          const y = 32 + r * 28;
          let faces = '';
          for (let i = 0; i < icons[r]; i++) faces += faceSvg(114 + i * 26, y + 14);
          return `<rect x="4" y="${y}" width="92" height="28" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <rect x="96" y="${y}" width="176" height="28" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="50" y="${y + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${d}</text>${faces}`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">The graph below shows the number of haircuts a barber did on five days of a particular week. The total number of haircuts done in the five days is <b>${total}</b>. How many haircuts were done by the barber on <b>${days[askIdx]}</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 278 178" width="276" height="176" aria-label="Haircuts pictograph">
            <rect x="4" y="4" width="92" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.1"/>
            <rect x="96" y="4" width="176" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.1"/>
            <text x="50" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Day</text>
            <text x="184" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Number of Haircuts</text>
            ${rows}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} haircuts</b> — Total symbols = ${icons.join(' + ')} = ${totalIcons}. Each symbol = ${total} &divide; ${totalIcons} = ${perIcon} haircuts. ${days[askIdx]} = ${icons[askIdx]} &times; ${perIcon} = <b>${ans} haircuts</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40, 2 or 3 marks each) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [5, 1, 2, 2, 5, 8], [6, 1, 4, 2, 3, 4], [7, 1, 3, 3, 5, 6], [8, 1, 5, 4, 7, 10],
        [9, 1, 4, 3, 5, 8], [6, 1, 3, 2, 2, 3], [7, 1, 2, 3, 7, 8], [5, 1, 6, 1, 2, 3],
        [8, 1, 4, 5, 7, 12], [9, 1, 5, 2, 3, 5], [6, 3, 8, 2, 3, 4], [7, 2, 5, 3, 9, 10],
        [8, 1, 3, 4, 5, 9], [5, 1, 4, 2, 7, 8], [9, 1, 6, 4, 5, 12], [6, 1, 2, 3, 5, 6],
        [5,1,6,1,3,4], [5,1,8,2,3,4], [5,1,3,3,5,12], [6,1,4,1,5,6], [6,1,6,2,7,8], [6,1,3,3,5,6],
        [6,1,6,4,5,12], [7,1,4,1,5,8], [7,1,3,2,7,9], [7,3,8,3,5,6], [7,2,3,4,5,6], [7,1,3,5,7,12],
        [8,1,2,1,5,6], [8,1,5,2,7,10], [8,3,10,3,4,5], [8,2,5,4,3,4], [8,1,5,5,9,10], [8,2,9,6,2,3],
        [9,1,8,1,3,4], [9,1,3,2,5,12], [9,3,8,3,1,2], [9,1,2,4,3,4], [9,1,5,5,3,10], [9,1,4,6,11,12],
        [9,1,2,7,5,6], [10,1,6,1,7,8], [10,1,3,2,5,6], [10,1,6,3,5,12], [10,2,5,4,7,10], [10,1,4,5,7,8],
        [10,1,6,6,3,4], [10,1,8,7,3,4], [10,1,3,8,5,12], [11,1,3,1,7,9], [11,3,8,2,5,6], [11,2,3,3,5,6],
        [11,1,3,4,7,12], [11,1,2,5,7,10], [11,1,4,6,5,6], [11,1,6,7,7,8], [11,1,3,8,5,6], [11,1,6,9,5,12],
        [12,1,5,1,7,10], [12,3,10,2,4,5], [12,2,5,3,3,4],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = (w1 * d1 + n1) * d2 - (w2 * d2 + n2) * d1;
        const den = d1 * d2;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const rw = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${rw}` : `${rw} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.mixed(w1, n1, d1)} &minus; ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to common denominator and regroup: ${S.mixed(w1, n1, d1)} &minus; ${S.mixed(w2, n2, d2)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 78],
      variants: [
        [7, 5, 3], [4, 8, 6], [9, 2, 7], [6, 0, 9],
        [12, 3, 4], [5, 7, 8], [8, 0, 5], [15, 6, 2],
        [3, 9, 1], [11, 4, 7], [2, 0, 8], [14, 5, 9],
        [6, 1, 4], [10, 7, 3], [8, 9, 6], [13, 0, 4],
        [1,4,1], [1,1,9], [2,7,8], [2,8,5], [3,0,6], [3,5,1], [4,3,4], [4,2,6], [5,6,2], [5,9,2], [6,9,9],
        [6,6,7], [7,2,7], [7,3,3], [8,5,5], [8,0,8], [9,8,3], [9,7,4], [10,1,1], [10,4,9], [11,4,8],
        [11,1,5], [12,7,6], [12,8,1], [13,5,6], [14,3,2], [14,2,2], [15,6,9], [15,9,7], [16,9,7],
        [16,6,3], [17,2,5], [17,3,8], [18,5,3], [18,0,4], [19,8,1], [19,7,9], [20,1,8], [20,4,5],
        [21,4,6], [21,1,1], [22,7,4], [22,8,6], [23,0,2], [23,5,2],
      ],
      render([w, t, h], S) {
        const ans = Number((w + t / 10 + h / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Simplify, using decimal notation,<br><span style="display:inline-block;margin-left:20px;margin-top:6px;font-size:16.5px;">${w} + ${S.frac(t, 10)} + ${S.frac(h, 100)}</span></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — ${w} + ${(t / 10).toFixed(1)} + ${(h / 100).toFixed(2)} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Fraction spent' }, { key: 'b', label: '(b) Money saved', prefix: '$' }],
      syllabusObj: [57, 58, 69],
      variants: [
        ['Carrie', 60, 2, 5, 1, 4], ['Devon', 80, 1, 4, 3, 10], ['Priya', 48, 1, 3, 1, 4],
        ['Marcus', 90, 2, 5, 1, 3], ['Sasha', 72, 1, 3, 3, 8], ['Liam', 100, 3, 10, 1, 4],
        ['Zara', 60, 1, 3, 1, 5], ['Kevon', 120, 1, 4, 1, 3], ['Asha', 80, 3, 8, 1, 4],
        ['Rishi', 60, 1, 2, 1, 5], ['Nadia', 75, 1, 3, 2, 5], ['Caleb', 120, 2, 5, 1, 6],
        ['Elena', 40, 1, 4, 3, 8], ['Jaden', 96, 1, 4, 5, 12], ['Maya', 100, 2, 5, 3, 10],
        ['Tariq', 84, 1, 3, 1, 4],
        ["Aaliyah",40,1,4,1,5], ["Adrian",60,1,4,1,5], ["Akeem",80,1,4,1,5], ["Alana",100,1,4,1,5],
        ["Alek",120,1,4,1,5], ["Amara",140,1,4,1,5], ["Andre",160,1,4,1,5], ["Anika",48,1,4,1,6],
        ["Aria",60,1,4,1,6], ["Asha",72,1,4,1,6], ["Brandon",84,1,4,1,6], ["Brianna",96,1,4,1,6],
        ["Caleb",45,1,3,2,9], ["Camille",54,1,3,2,9], ["Chloe",63,1,3,2,9], ["Darius",72,1,3,2,9],
        ["Devon",40,1,4,1,8], ["Dylan",48,1,4,1,8], ["Elena",56,1,4,1,8], ["Elijah",64,1,4,1,8],
        ["Faith",48,1,6,1,4], ["Gabriel",60,1,6,1,4], ["Hannah",72,1,6,1,4], ["Isaiah",84,1,6,1,4],
        ["Jada",96,1,6,1,4], ["Jaden",40,2,5,1,4], ["Jasmine",80,2,5,1,4], ["Jayden",100,2,5,1,4],
        ["Joel",120,2,5,1,4], ["Joshua",140,2,5,1,4], ["Kadeem",160,2,5,1,4], ["Kaila",45,1,3,1,5],
        ["Keisha",75,1,3,1,5], ["Kevon",90,1,3,1,5], ["Khloe",105,1,3,1,5], ["Kieran",120,1,3,1,5],
        ["Kyle",40,1,8,1,4], ["Leah",48,1,8,1,4], ["Liam",56,1,8,1,4], ["Lucas",64,1,8,1,4],
        ["Marcus",60,1,3,1,4], ["Maya",72,1,3,1,4], ["Mikayla",96,1,3,1,4], ["Nadia",40,3,8,1,4],
        ["Naomi",48,3,8,1,4],
      ],
      render([name, allow, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const snRaw = n1 * d2 + n2 * d1, sdRaw = d1 * d2;
        const g = gcd(snRaw, sdRaw);
        const sn = snRaw / g, sd = sdRaw / g;
        const saved = allow - (allow * sn) / sd;
        return {
          promptHtml: `<p class="q-text">${name} had $${allow} as an allowance for the week. ${name} spent ${S.frac(n1, d1)} of it on snacks, ${S.frac(n2, d2)} of it on stickers and saved the remainder.<br>(a) What fraction was spent on snacks and stickers together? <i>(1 mark)</i><br>(b) How much money was saved? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: { str: `${sn}/${sd}`, dec: sn / sd }, b: saved },
          solutionHtml: `<b>Answer: (a) ${sn}/${sd}, (b) $${saved}</b> — (a) ${S.frac(n1, d1)} + ${S.frac(n2, d2)} = <b>${S.frac(sn, sd)}</b>. (b) Remainder = ${S.frac(sd - sn, sd)} &times; $${allow} = <b>$${saved}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 91, 94],
      variants: [
        [3, 5, 'blue', 'white'], [1, 4, 'red', 'silver'], [7, 10, 'black', 'white'],
        [2, 5, 'green', 'white'], [3, 4, 'blue', 'red'], [9, 20, 'grey', 'white'],
        [4, 5, 'silver', 'black'], [11, 20, 'red', 'white'], [3, 10, 'blue', 'black'],
        [13, 20, 'white', 'blue'], [17, 20, 'black', 'red'], [7, 20, 'silver', 'white'],
        [9, 10, 'red', 'white'], [1, 5, 'blue', 'silver'], [19, 25, 'black', 'white'],
        [17, 25, 'blue', 'red'],
        [1,10,"grey","gold"], [1,20,"blue","silver"], [3,20,"white","black"], [19,20,"yellow","blue"],
        [1,25,"maroon","white"], [2,25,"gold","red"], [3,25,"blue","silver"], [4,25,"white","black"],
        [6,25,"red","green"], [7,25,"silver","grey"], [8,25,"black","yellow"], [9,25,"green","maroon"],
        [11,25,"grey","gold"], [12,25,"yellow","blue"], [13,25,"maroon","white"], [14,25,"gold","red"],
        [16,25,"blue","silver"], [18,25,"red","green"], [21,25,"black","yellow"],
        [22,25,"green","maroon"], [23,25,"grey","gold"], [24,25,"yellow","blue"], [1,50,"maroon","white"],
        [3,50,"gold","red"], [7,50,"blue","silver"], [9,50,"white","black"], [11,50,"red","green"],
        [13,50,"silver","grey"], [17,50,"black","yellow"], [19,50,"green","maroon"],
        [21,50,"grey","gold"], [23,50,"yellow","blue"], [27,50,"maroon","white"], [29,50,"gold","red"],
        [31,50,"blue","silver"], [33,50,"white","black"], [37,50,"red","green"], [39,50,"silver","grey"],
        [41,50,"black","yellow"], [43,50,"green","maroon"], [47,50,"grey","gold"],
        [49,50,"yellow","blue"], [13,100,"maroon","blue"], [17,100,"gold","white"], [23,100,"blue","red"],
      ],
      render([num, den, c1, c2], S) {
        const remNum = den - num;
        const ans = (remNum * 100) / den;
        return {
          promptHtml: `<p class="q-text">In a car park, ${S.frac(num, den)} of the cars are ${c1} and the remainder are ${c2}. What percentage of the cars are ${c2}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Fraction ${c2} = 1 &minus; ${S.frac(num, den)} = ${S.frac(remNum, den)}. Percentage = ${S.frac(remNum, den)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Sunday', unit: 'seashells' }, { key: 'b', label: '(b) Percentage', unit: '%' }],
      syllabusObj: [23, 90, 95],
      variants: [
        ['Alim', 45, 3, 'three', 'Saturday'], ['Maya', 30, 4, 'four', 'Saturday'],
        ['Ravi', 25, 3, 'three', 'Sunday'], ['Keisha', 40, 4, 'four', 'Sunday'],
        ['Devon', 35, 3, 'three', 'Saturday'], ['Priya', 20, 9, 'nine', 'Saturday'],
        ['Liam', 18, 9, 'nine', 'Sunday'], ['Zara', 55, 3, 'three', 'Saturday'],
        ['Tariq', 24, 4, 'four', 'Saturday'], ['Sasha', 32, 3, 'three', 'Sunday'],
        ['Caleb', 15, 4, 'four', 'Sunday'], ['Nadia', 60, 3, 'three', 'Saturday'],
        ['Jaden', 22, 9, 'nine', 'Saturday'], ['Asha', 48, 3, 'three', 'Sunday'],
        ['Rishi', 50, 4, 'four', 'Saturday'], ['Elena', 28, 3, 'three', 'Saturday'],
        ["Akeem",14,9,"nine","Sunday"], ["Alana",16,4,"four","Saturday"], ["Alek",18,3,"three","Sunday"],
        ["Amara",22,4,"four","Sunday"], ["Andre",24,3,"three","Saturday"], ["Anika",26,9,"nine","Sunday"],
        ["Aria",28,4,"four","Saturday"], ["Asha",30,3,"three","Sunday"],
        ["Brandon",32,9,"nine","Saturday"], ["Brianna",34,4,"four","Sunday"],
        ["Caleb",36,3,"three","Saturday"], ["Camille",38,9,"nine","Sunday"],
        ["Chloe",40,4,"four","Saturday"], ["Darius",42,3,"three","Sunday"],
        ["Devon",44,9,"nine","Saturday"], ["Dylan",46,4,"four","Sunday"],
        ["Elena",48,3,"three","Saturday"], ["Elijah",50,9,"nine","Sunday"],
        ["Faith",52,4,"four","Saturday"], ["Gabriel",54,3,"three","Sunday"],
        ["Hannah",56,9,"nine","Saturday"], ["Isaiah",58,4,"four","Sunday"], ["Jada",62,9,"nine","Sunday"],
        ["Jaden",64,4,"four","Saturday"], ["Jamal",66,3,"three","Sunday"],
        ["Jasmine",68,9,"nine","Saturday"], ["Jayden",70,4,"four","Sunday"],
        ["Joel",72,3,"three","Saturday"], ["Joshua",74,9,"nine","Sunday"],
        ["Kadeem",76,4,"four","Saturday"], ["Kaila",78,3,"three","Sunday"],
        ["Kayla",80,9,"nine","Saturday"], ["Keisha",82,4,"four","Sunday"],
        ["Kevon",84,3,"three","Saturday"], ["Khloe",86,9,"nine","Sunday"],
        ["Kieran",88,4,"four","Saturday"], ["Kyle",90,3,"three","Sunday"],
        ["Leah",92,9,"nine","Saturday"], ["Liam",94,4,"four","Sunday"], ["Lucas",96,3,"three","Saturday"],
        ["Malik",19,9,"nine","Sunday"], ["Marcus",23,3,"three","Sunday"], ["Maya",27,4,"four","Sunday"],
        ["Megan",31,9,"nine","Sunday"], ["Mikayla",35,3,"three","Sunday"],
      ],
      render([name, sat, mult, multWord, askDay]) {
        const sun = sat * mult;
        const tot = sat + sun;
        const pct = ((askDay === 'Saturday' ? sat : sun) / tot) * 100;
        return {
          promptHtml: `<p class="q-text">${name} collected seashells over the weekend. ${name} collected ${sat} seashells on Saturday and ${multWord} times as many on Sunday.<br>(a) How many seashells did ${name} collect on Sunday? <i>(1 mark)</i><br>(b) What percentage of the seashells collected over the weekend did ${name} collect on <b>${askDay}</b>? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: sun, b: pct },
          solutionHtml: `<b>Answer: (a) ${sun} seashells, (b) ${pct}%</b> — (a) ${sat} &times; ${mult} = <b>${sun}</b>. (b) Total = ${sat} + ${sun} = ${tot}; (${askDay === 'Saturday' ? sat : sun} &divide; ${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number', unit: 'times',
      syllabusObj: [31, 43],
      variants: [
        ['Ana', 2, 3, 5, 4, 3, 7], ['Kevon', 2, 3, 5, 5, 4, 6], ['Priya', 2, 4, 5, 3, 5, 8],
        ['Marcus', 3, 4, 6, 4, 2, 5], ['Sasha', 2, 3, 6, 5, 3, 7], ['Liam', 2, 5, 8, 3, 4, 6],
        ['Zara', 3, 5, 7, 4, 3, 5], ['Devon', 2, 4, 6, 5, 4, 8], ['Nadia', 1, 3, 5, 6, 4, 9],
        ['Rishi', 2, 3, 4, 5, 6, 7], ['Asha', 3, 4, 5, 3, 5, 8], ['Caleb', 2, 5, 6, 4, 3, 7],
        ['Elena', 2, 4, 7, 3, 6, 5], ['Jaden', 3, 5, 8, 2, 4, 6], ['Maya', 2, 3, 5, 6, 5, 9],
        ['Tariq', 4, 5, 6, 3, 2, 8],
        ["Alana",1,2,4,2,3,4], ["Alek",1,3,6,3,5,7], ["Amara",1,4,7,4,7,10], ["Andre",2,3,7,5,2,5],
        ["Anika",2,4,8,6,4,8], ["Aria",2,5,9,7,6,11], ["Asha",2,6,10,2,8,6], ["Brandon",3,4,7,3,3,9],
        ["Brianna",3,5,9,4,5,4], ["Caleb",3,6,10,5,7,7], ["Camille",4,5,8,6,2,10], ["Chloe",4,6,9,7,4,5],
        ["Darius",1,3,5,2,6,8], ["Devon",2,3,5,3,8,11], ["Dylan",2,4,5,4,3,6], ["Elena",1,2,4,5,5,9],
        ["Elijah",1,3,6,6,7,4], ["Faith",1,4,7,7,2,7], ["Gabriel",2,3,7,2,4,10], ["Hannah",2,4,8,3,6,5],
        ["Isaiah",2,5,9,4,8,8], ["Jada",2,6,10,5,3,11], ["Jaden",3,4,7,6,5,6], ["Jamal",3,5,9,7,7,9],
        ["Jasmine",3,6,10,2,2,4], ["Jayden",4,5,8,3,4,7], ["Joel",4,6,9,4,6,10], ["Joshua",1,3,5,5,8,5],
        ["Kadeem",2,3,5,6,3,8], ["Kaila",2,4,5,7,5,11], ["Kayla",1,2,4,2,7,6], ["Keisha",1,3,6,3,2,9],
        ["Kevon",1,4,7,4,4,4], ["Khloe",2,3,7,5,6,7], ["Kieran",2,4,8,6,8,10], ["Kyle",2,5,9,7,3,5],
        ["Leah",2,6,10,2,5,8], ["Liam",3,4,7,3,7,11], ["Lucas",3,5,9,4,2,6], ["Malik",3,6,10,5,4,9],
        ["Marcus",4,5,8,6,6,4], ["Maya",4,6,9,7,8,7], ["Megan",1,3,5,2,3,10], ["Mikayla",2,3,5,3,5,5],
        ["Nadia",2,4,5,4,7,8],
      ],
      render([name, wP, bP, gP, bHit, wHit, gHit]) {
        const total = wP * wHit + bP * bHit + gP * gHit;
        return {
          promptHtml: `<p class="q-text">The table below shows the points scored for hitting three different coloured targets in a video game.</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Colour</th><th>Number of Points</th></tr>
              <tr><td>White</td><td>${wP}</td></tr>
              <tr><td>Blue</td><td>${bP}</td></tr>
              <tr><td>Gold</td><td>${gP}</td></tr>
            </table>
            <p class="q-text">${name} scored <b>${total} points</b> in playing the game. ${name} hit the blue target ${bHit} times and the white target ${wHit} times. How many times did ${name} hit the <b>GOLD</b> target?</p>`,
          diagramHtml: '',
          answer: gHit,
          solutionHtml: `<b>Answer: ${gHit} times</b> — Blue: ${bHit}&times;${bP} = ${bHit * bP}; White: ${wHit}&times;${wP} = ${wHit * wP}. Gold points = ${total} &minus; ${bHit * bP + wHit * wP} = ${gP * gHit}. Hits = ${gP * gHit} &divide; ${gP} = <b>${gHit} times</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'mangoes' }, { key: 'b', label: '(b)', unit: 'boxes' }],
      syllabusObj: [89, 95, 25],
      variants: [
        [360, 10, 12], [240, 15, 12], [400, 10, 12], [300, 20, 12],
        [480, 10, 12], [320, 25, 12], [500, 20, 16], [280, 15, 14],
        [450, 20, 15], [600, 10, 15], [360, 25, 15], [420, 10, 14],
        [540, 20, 18], [400, 25, 15], [320, 10, 16], [480, 25, 15],
        [200,5,10], [200,10,18], [200,20,16], [200,30,10], [240,10,18], [240,20,16], [240,25,15],
        [240,30,14], [250,20,20], [280,10,14], [280,20,16], [280,30,14], [300,10,18], [300,20,15],
        [300,25,15], [300,30,15], [320,10,18], [320,25,10], [320,25,20], [350,10,15], [360,5,18],
        [360,20,12], [360,25,10], [360,30,14], [400,10,10], [400,10,20], [400,20,10], [400,25,12],
        [400,30,10], [420,10,18], [420,20,24], [450,20,10], [450,20,20], [480,5,24], [480,10,24],
        [480,20,16], [480,30,12], [500,5,25], [500,10,25], [500,20,20], [500,30,10], [520,10,18],
        [520,30,14], [540,30,18], [560,10,18],
      ],
      render([total, pct, perBox]) {
        const damaged = (total * pct) / 100;
        const good = total - damaged;
        const boxes = good / perBox;
        return {
          promptHtml: `<p class="q-text">A fruit vendor transported ${total} mangoes to the market. While transporting the mangoes, ${pct}% of them were damaged.<br>(a) How many mangoes were damaged? <i>(1 mark)</i><br>(b) The mangoes that were not damaged were packed into boxes of ${perBox}. How many boxes were used to pack these mangoes? <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 210 74" width="204" height="72" aria-label="Cart of mangoes">
            <rect x="24" y="18" width="106" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <line x1="130" y1="30" x2="176" y2="20" stroke="#111" stroke-width="2"/>
            <circle cx="52" cy="54" r="14" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <circle cx="52" cy="54" r="3" fill="#111"/>
            <circle cx="104" cy="54" r="14" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <circle cx="104" cy="54" r="3" fill="#111"/>
            <text x="77" y="39" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${total} mangoes</text>
          </svg>`,
          answer: { a: damaged, b: boxes },
          solutionHtml: `<b>Answer: (a) ${damaged} mangoes, (b) ${boxes} boxes</b> — (a) ${pct}% of ${total} = <b>${damaged}</b>. (b) Undamaged = ${total} &minus; ${damaged} = ${good}; Boxes = ${good} &divide; ${perBox} = <b>${boxes}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', unit: 'years old',
      syllabusObj: [58, 69],
      variants: [
        ['Paul', 5, 3, 8, 37], ['Kevin', 4, 2, 7, 39], ['Maya', 6, 1, 3, 42],
        ['Ravi', 3, 2, 5, 38], ['Sasha', 5, 1, 4, 41], ['Devon', 4, 3, 7, 32],
        ['Priya', 6, 2, 5, 36], ['Liam', 5, 3, 7, 40], ['Zara', 3, 3, 8, 35],
        ['Tariq', 4, 1, 3, 40], ['Nadia', 6, 3, 8, 38], ['Caleb', 5, 2, 5, 45],
        ['Asha', 2, 1, 4, 38], ['Rishi', 7, 2, 5, 42], ['Elena', 4, 3, 10, 44],
        ['Jaden', 5, 4, 9, 41],
        ["Alek",2,1,3,32], ["Aria",2,1,4,34], ["Caleb",2,2,5,37], ["Devon",2,3,8,34], ["Faith",2,2,7,37],
        ["Jada",2,3,7,37], ["Jayden",2,3,10,52], ["Kaila",2,1,5,37], ["Khloe",2,1,5,57],
        ["Liam",2,3,11,35], ["Maya",2,5,12,50], ["Naomi",3,1,4,31], ["Omari",3,1,4,47],
        ["Rishi",3,3,8,43], ["Savannah",3,2,7,45], ["Sienna",3,3,10,33], ["Tristan",3,1,5,33],
        ["Aaliyah",3,1,5,53], ["Alek",3,2,9,48], ["Aria",3,3,11,58], ["Caleb",4,1,4,32],
        ["Devon",4,1,4,48], ["Faith",4,2,5,49], ["Jada",4,2,7,32], ["Jayden",4,3,7,46],
        ["Kaila",4,1,5,34], ["Khloe",4,1,5,54], ["Liam",4,2,9,58], ["Maya",5,1,3,35], ["Naomi",5,1,4,37],
        ["Omari",5,2,5,40], ["Rishi",5,2,7,47], ["Savannah",5,3,10,55], ["Sienna",5,1,5,45],
        ["Tristan",5,2,9,41], ["Aaliyah",5,5,12,41], ["Alek",6,1,4,38], ["Aria",6,1,4,54],
        ["Caleb",6,2,7,34], ["Devon",6,3,7,41], ["Faith",6,4,9,42], ["Jada",6,1,5,46],
        ["Jayden",6,2,9,42], ["Kaila",6,5,12,42], ["Khloe",7,1,4,35],
      ],
      render([name, yrsAgo, num, den, dadNow], S) {
        const dadThen = dadNow - yrsAgo;
        const kidThen = (dadThen * num) / den;
        const ans = kidThen + yrsAgo;
        return {
          promptHtml: `<p class="q-text">${yrsAgo} years ago, ${name} was ${S.frac(num, den)} his/her father&rsquo;s age. The father is now ${dadNow} years old. How old is ${name} now?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} years old</b> — ${yrsAgo} years ago, father was ${dadNow} &minus; ${yrsAgo} = ${dadThen}. ${name} was ${S.frac(num, den)} &times; ${dadThen} = ${kidThen}. Now ${name} is ${kidThen} + ${yrsAgo} = <b>${ans} years old</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [160, 162],
      variants: [
        [3, 2, 8], [4, 3, 5], [5, 2, 7], [6, 3, 4],
        [4, 2, 9], [5, 3, 6], [6, 4, 5], [7, 2, 6],
        [5, 4, 8], [8, 3, 4], [6, 2, 9], [7, 3, 5],
        [9, 2, 4], [8, 5, 3], [6, 5, 7], [4, 4, 6],
        [4,2,5], [4,2,10], [4,3,6], [4,3,11], [4,4,7], [5,2,4], [5,2,9], [5,3,5], [5,3,10], [5,4,6],
        [5,4,11], [5,5,7], [6,2,3], [6,2,8], [6,3,9], [6,4,10], [6,5,6], [6,5,11], [6,6,7], [7,2,3],
        [7,2,8], [7,3,4], [7,3,9], [7,4,5], [7,4,10], [7,5,6], [7,5,11], [7,6,7], [7,7,4], [7,7,9],
        [8,2,7], [8,3,3], [8,3,8], [8,4,4], [8,4,9], [8,5,5], [8,5,10], [8,6,6], [8,7,4], [9,2,3],
        [9,2,8], [9,3,4], [9,3,9], [9,4,5], [9,4,10],
      ],
      render([l, w, h]) {
        const vol = l * w * h;
        return {
          promptHtml: `<p class="q-text">The volume of the cuboid shown below is <b>${vol} cm<sup>3</sup></b>. The length of the cuboid is ${l} cm, the width is ${w} cm and the height is <i>h</i> cm. Calculate the value of <i>h</i>.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 120" width="204" height="116" aria-label="Cuboid">
            <polygon points="34,42 114,42 148,18 68,18" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <rect x="34" y="42" width="80" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="114,42 148,18 148,66 114,90" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>
            <line x1="68" y1="18" x2="68" y2="66" stroke="#666" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="34" y1="90" x2="68" y2="66" stroke="#666" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="68" y1="66" x2="148" y2="66" stroke="#666" stroke-width="1.1" stroke-dasharray="4,3"/>
            <text x="74" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
            <text x="142" y="92" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
            <text x="158" y="47" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>h</i> cm</text>
          </svg>`,
          answer: h,
          solutionHtml: `<b>Answer: ${h} cm</b> — Volume = l &times; w &times; h &rArr; h = ${vol} &divide; (${l} &times; ${w}) = ${vol} &divide; ${l * w} = <b>${h} cm</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [134, 135, 137],
      variants: [
        ['Burns', 3, 800, 2.75], ['Ato', 4, 500, 3.25], ['Michelle', 2, 600, 1.85],
        ['Keshorn', 5, 200, 4.45], ['Jereem', 3, 400, 2.95], ['Kelly', 6, 300, 3.85],
        ['Lalonde', 2, 900, 3.35], ['Sparkle', 4, 700, 2.55], ['Machel', 5, 600, 3.75],
        ['Semoy', 3, 250, 2.45], ['Kyle', 4, 350, 1.90], ['Alena', 2, 750, 3.60],
        ['Deon', 6, 400, 2.85], ['Reyare', 3, 650, 4.15], ['Renny', 5, 150, 2.65],
        ['Cleopatra', 4, 850, 3.40],
        ["Andre",2,150,1.45], ["Anika",3,300,2.25], ["Aria",4,450,3.45], ["Asha",5,600,4.35],
        ["Brandon",6,750,1.45], ["Brianna",7,900,2.25], ["Caleb",8,200,3.45], ["Camille",2,350,4.35],
        ["Chloe",3,500,1.45], ["Darius",4,650,2.25], ["Devon",5,800,3.45], ["Dylan",6,950,4.35],
        ["Elena",7,250,1.45], ["Elijah",8,400,2.25], ["Faith",2,550,3.45], ["Gabriel",3,700,4.35],
        ["Hannah",4,850,1.45], ["Isaiah",5,150,2.25], ["Jada",6,300,3.45], ["Jaden",7,450,4.35],
        ["Jamal",8,600,1.45], ["Jasmine",2,750,2.25], ["Jayden",3,900,3.45], ["Joel",4,200,4.35],
        ["Joshua",5,350,1.45], ["Kadeem",6,500,2.25], ["Kaila",7,650,3.45], ["Kayla",8,800,4.35],
        ["Keisha",2,950,1.45], ["Kevon",3,250,2.25], ["Khloe",4,400,3.45], ["Kieran",5,550,4.35],
        ["Kyle",6,700,1.45], ["Leah",7,850,2.25], ["Liam",8,150,3.45], ["Lucas",2,300,4.35],
        ["Malik",3,450,1.45], ["Marcus",4,600,2.25], ["Maya",5,750,3.45], ["Megan",6,900,4.35],
        ["Mikayla",7,200,1.45], ["Nadia",8,350,2.25], ["Naomi",2,500,3.45], ["Nathan",3,650,4.35],
        ["Nia",4,800,1.45],
      ],
      render([name, w1km, w1m, w2km]) {
        const w1 = w1km + w1m / 1000;
        const ans = Number((w1 + w2km).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} ran the following distances over a 2-week period while training for the Olympics.</p>
            <table class="exam-table" style="width:66%;">
              <tr><th>Week</th><th>Distance Ran</th></tr>
              <tr><td>1</td><td>${w1km} km ${w1m} m</td></tr>
              <tr><td>2</td><td>${w2km.toFixed(2)} km</td></tr>
            </table>
            <p class="q-text">What is the <b>TOTAL</b> distance, in <b>kilometres</b>, covered by ${name} over the 2 weeks?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} km</b> — Week 1 = ${w1.toFixed(2)} km; Total = ${w1.toFixed(2)} + ${w2km.toFixed(2)} = <b>${ans.toFixed(2)} km</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [96, 97],
      variants: [
        ['Mr Lee', 8000, 12, 3], ['Mrs Khan', 6000, 10, 4], ['Mr Singh', 5000, 8, 3],
        ['Ms Charles', 9000, 10, 2], ['Mr Gomez', 12000, 8, 3], ['Mrs Peters', 4500, 10, 4],
        ['Mr Ali', 7500, 12, 2], ['Ms Thomas', 10000, 9, 3], ['Mr Ram', 6500, 8, 4],
        ['Mrs Diaz', 8500, 10, 3], ['Mr Noel', 4000, 15, 2], ['Ms Lewis', 7000, 12, 3],
        ['Mr Joseph', 15000, 6, 4], ['Mrs Henry', 5500, 10, 2], ['Mr Grant', 9500, 8, 3],
        ['Ms Baptiste', 11000, 10, 4],
        ["Mr Persad",3000,4,2], ["Mr George",3000,7,2], ["Mr Paul",3000,10,2], ["Mr Nelson",3500,4,2],
        ["Mr Persad",3500,7,2], ["Mr George",3500,10,2], ["Mr Paul",4000,4,2], ["Mr Nelson",4000,7,2],
        ["Mr Persad",4000,10,2], ["Mr George",4500,4,3], ["Mr Paul",4500,7,3], ["Mr Nelson",4500,10,3],
        ["Mr Persad",5000,4,4], ["Mr George",5000,7,4], ["Mr Paul",5000,10,5], ["Mr Nelson",6000,4,5],
        ["Mr Persad",6000,7,5], ["Mr George",6000,12,2], ["Mr Paul",6500,5,2], ["Mr Nelson",6500,8,2],
        ["Mr Persad",6500,12,3], ["Mr George",7000,5,3], ["Mr Paul",7000,8,3], ["Mr Nelson",7000,12,4],
        ["Mr Persad",7500,5,4], ["Mr George",7500,8,4], ["Mr Paul",7500,12,5], ["Mr Nelson",8000,5,5],
        ["Mr Persad",8000,8,5], ["Mr George",8000,15,2], ["Mr Paul",8500,6,2], ["Mr Nelson",8500,9,2],
        ["Mr Persad",8500,15,3], ["Mr George",9000,6,3], ["Mr Paul",9000,9,3], ["Mr Nelson",9000,15,4],
        ["Mr Persad",10000,6,4], ["Mr George",10000,9,5], ["Mr Paul",10000,15,5], ["Mr Nelson",12000,6,5],
        ["Mr Persad",12000,10,2], ["Mr George",14000,4,2], ["Mr Paul",14000,7,2],
        ["Mr Nelson",14000,10,2], ["Mr Persad",15000,4,2],
      ],
      render([name, p, r, t]) {
        const ans = (p * r * t) / 100;
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${p.toLocaleString()} from the bank to buy a used car. ${name} paid simple interest at a rate of ${r}% per year for a period of ${t} years. How much simple interest did ${name} pay?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toLocaleString()}</b> — Simple Interest = (P &times; R &times; T) &divide; 100 = (${p} &times; ${r} &times; ${t}) &divide; 100 = <b>$${ans.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Total cost', prefix: '$' }, { key: 'b', label: '(b) Exact change', prefix: '$' }],
      syllabusObj: [87, 88],
      variants: [
        ['Jane', 1.90, 2.10, 3.65, 20], ['Maya', 2.40, 1.85, 4.25, 20], ['Ravi', 3.25, 2.15, 5.40, 20],
        ['Keisha', 1.75, 2.60, 3.90, 20], ['Devon', 4.50, 3.20, 6.15, 20], ['Priya', 2.80, 1.95, 4.50, 20],
        ['Liam', 3.60, 2.45, 5.35, 20], ['Zara', 2.25, 3.75, 6.40, 20], ['Tariq', 5.40, 3.85, 7.25, 50],
        ['Sasha', 4.15, 2.95, 6.30, 50], ['Caleb', 3.90, 4.25, 8.10, 50], ['Nadia', 2.65, 3.45, 5.80, 20],
        ['Asha', 6.20, 4.35, 7.95, 50], ['Rishi', 1.85, 2.55, 4.10, 20], ['Elena', 3.30, 2.80, 5.75, 20],
        ['Jaden', 4.75, 3.50, 6.65, 50],
        ["Aria",1.25,1.6,2.4,20], ["Asha",2.85,4.55,7.55,50], ["Brandon",5.7,9.1,10.15,100],
        ["Brianna",2.3,2.05,5.7,20], ["Caleb",3.9,5,5.9,50], ["Camille",6.75,9.55,13.45,100],
        ["Chloe",3.35,2.5,4.05,20], ["Darius",2.5,5.45,9.2,50], ["Devon",5.35,6.4,11.8,100],
        ["Dylan",1.95,2.95,2.4,20], ["Elena",3.55,5.9,7.55,50], ["Elijah",6.4,6.85,10.15,100],
        ["Faith",3,3.4,5.7,20], ["Gabriel",4.6,6.35,5.9,50], ["Hannah",5,7.3,13.45,100],
        ["Isaiah",1.6,3.85,4.05,20], ["Jada",3.2,3.2,9.2,50], ["Jaden",6.05,7.75,11.8,100],
        ["Jamal",2.65,4.3,2.4,20], ["Jasmine",4.25,3.65,7.55,50], ["Jayden",7.1,8.2,10.15,100],
        ["Joel",1.25,4.75,5.7,20], ["Joshua",2.85,4.1,5.9,50], ["Kadeem",5.7,8.65,13.45,100],
        ["Kaila",2.3,1.6,4.05,20], ["Kayla",3.9,4.55,9.2,50], ["Keisha",6.75,9.1,11.8,100],
        ["Kevon",3.35,2.05,2.4,20], ["Khloe",2.5,5,7.55,50], ["Kieran",5.35,9.55,10.15,100],
        ["Kyle",1.95,2.5,5.7,20], ["Leah",3.55,5.45,5.9,50], ["Liam",6.4,6.4,13.45,100],
        ["Lucas",3,2.95,4.05,20], ["Malik",4.6,5.9,9.2,50], ["Marcus",5,6.85,11.8,100],
        ["Maya",1.6,3.4,2.4,20], ["Megan",3.2,6.35,7.55,50], ["Mikayla",6.05,7.3,10.15,100],
        ["Nadia",2.65,3.85,5.7,20], ["Naomi",4.25,3.2,5.9,50], ["Nathan",7.1,7.75,13.45,100],
        ["Nia",1.25,4.3,4.05,20], ["Noah",2.85,3.65,9.2,50], ["Omari",5.7,8.2,11.8,100],
      ],
      render([name, p1, p2, p3, paid]) {
        const tot = Number((p1 + p2 + p3).toFixed(2));
        const chg = Number((paid - tot).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought the 3 items shown below at the supermarket.<br>(a) What is the <b>TOTAL</b> cost of the 3 items? <i>(1 mark)</i><br>(b) Calculate ${name}&rsquo;s <b>EXACT</b> change if ${name} paid for the items with a $${paid.toFixed(2)} bill. <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 310 92" width="302" height="90" aria-label="Three supermarket items">
            <rect x="20" y="8" width="44" height="48" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="28" y1="20" x2="56" y2="20" stroke="#666"/><line x1="28" y1="29" x2="56" y2="29" stroke="#666"/><line x1="28" y1="38" x2="56" y2="38" stroke="#666"/>
            <text x="42" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Notebook</text>
            <text x="42" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${p1.toFixed(2)}</text>

            <rect x="116" y="24" width="68" height="16" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="124" y1="32" x2="124" y2="40" stroke="#111"/><line x1="132" y1="32" x2="132" y2="40" stroke="#111"/>
            <line x1="140" y1="32" x2="140" y2="40" stroke="#111"/><line x1="148" y1="32" x2="148" y2="40" stroke="#111"/>
            <line x1="156" y1="32" x2="156" y2="40" stroke="#111"/><line x1="164" y1="32" x2="164" y2="40" stroke="#111"/>
            <line x1="172" y1="32" x2="172" y2="40" stroke="#111"/>
            <text x="150" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Comb</text>
            <text x="150" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${p2.toFixed(2)}</text>

            <line x1="240" y1="10" x2="262" y2="42" stroke="#111" stroke-width="1.8"/>
            <line x1="264" y1="10" x2="242" y2="42" stroke="#111" stroke-width="1.8"/>
            <circle cx="238" cy="48" r="7" fill="none" stroke="#111" stroke-width="1.5"/>
            <circle cx="266" cy="48" r="7" fill="none" stroke="#111" stroke-width="1.5"/>
            <text x="252" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Scissors</text>
            <text x="252" y="87" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${p3.toFixed(2)}</text>
          </svg>`,
          answer: { a: tot, b: chg },
          solutionHtml: `<b>Answer: (a) $${tot.toFixed(2)}, (b) $${chg.toFixed(2)}</b> — (a) $${p1.toFixed(2)} + $${p2.toFixed(2)} + $${p3.toFixed(2)} = <b>$${tot.toFixed(2)}</b>. (b) $${paid.toFixed(2)} &minus; $${tot.toFixed(2)} = <b>$${chg.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Clock B (correct time)' }, { key: 'b', label: '(b) Clock A (1 hr later)' }],
      syllabusObj: [171, 172, 175],
      variants: [
        [8, 15, 15, 5], [9, 20, 15, 5], [7, 25, 10, 5], [10, 30, 15, 10],
        [6, 40, 20, 5], [4, 15, 10, 5], [3, 35, 15, 10], [5, 25, 20, 5],
        [2, 45, 15, 5], [1, 30, 10, 5], [11, 20, 15, 5], [8, 35, 20, 10],
        [9, 40, 15, 5], [7, 15, 10, 5], [6, 25, 15, 10], [10, 20, 20, 5],
        [1,10,5,5], [1,15,10,10], [1,20,15,15], [1,25,20,5], [1,30,25,10], [1,35,5,15], [1,40,10,5],
        [1,45,15,10], [1,50,20,15], [2,10,20,10], [2,15,25,15], [2,20,5,5], [2,25,10,10], [2,30,15,15],
        [2,35,20,5], [2,40,25,10], [2,45,5,15], [2,50,10,5], [3,10,10,15], [3,15,15,5], [3,20,20,10],
        [3,25,25,15], [3,30,5,5], [3,35,10,10], [3,40,15,15], [3,45,20,5], [3,50,25,10], [4,10,25,5],
        [4,15,5,10], [4,20,10,15], [4,25,15,5], [4,30,20,10], [4,35,25,15], [4,40,5,5], [4,45,10,10],
        [4,50,15,15], [5,10,15,10], [5,15,20,15], [5,20,25,5], [5,25,5,10], [5,30,10,15], [5,35,15,5],
        [5,40,20,10], [5,45,25,15], [5,50,5,5],
      ],
      render([hA, mA, ahead, extra], S) {
        const fmt = (totM) => {
          const mm = ((totM % 720) + 720) % 720;
          const hh = Math.floor(mm / 60) || 12;
          const mn = mm % 60;
          const s1 = `${hh}:${String(mn).padStart(2, '0')}`;
          const s2 = `${String(hh).padStart(2, '0')}:${String(mn).padStart(2, '0')}`;
          return [s1, s2];
        };
        const aMins = (hA % 12) * 60 + mA;
        const corr = fmt(aMins - ahead);
        const laterA = fmt(aMins + 60 + extra);
        return {
          promptHtml: `<p class="q-text">The time shown on Clock A is <b>${ahead} minutes AHEAD</b> of the correct time.<br>(a) Insert the correct time on Clock B (e.g. 8:00). <i>(1 mark)</i><br>(b) At the end of the next hour, Clock A gained an additional ${extra} minutes ahead of the correct time. What time will be shown on Clock A? <i>(2 marks)</i></p>`,
          diagramHtml: `<div style="display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap;">
            <div style="text-align:center;">${S.analogClock(hA, mA)}<div style="font-weight:700;margin-top:2px;">Clock A</div></div>
            <div style="text-align:center;">
              <svg viewBox="0 0 130 92" width="126" height="90" aria-label="Digital Clock B">
                <path d="M18,22 L112,22 L120,76 L10,76 Z" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
                <rect x="26" y="34" width="78" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <text x="65" y="55" text-anchor="middle" font-family="monospace" font-size="20" font-weight="700"> : </text>
                <rect x="20" y="76" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.4"/>
                <rect x="96" y="76" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.4"/>
              </svg>
              <div style="font-weight:700;margin-top:2px;">Clock B</div>
            </div>
          </div>`,
          answer: { a: corr, b: laterA },
          solutionHtml: `<b>Answer: (a) ${corr[0]}, (b) ${laterA[0]}</b> — Clock A shows ${hA}:${String(mA).padStart(2, '0')}. (a) Subtract ${ahead} min &rArr; <b>${corr[0]}</b>. (b) One hour later, Clock A advances 1 hr ${extra} min from ${hA}:${String(mA).padStart(2, '0')} &rArr; <b>${laterA[0]}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', unit: 'metres',
      syllabusObj: [142, 144],
      variants: [
        [100, 49], [80, 42], [120, 56], [90, 35],
        [110, 28], [75, 49], [100, 63], [150, 70],
        [85, 28], [95, 42], [130, 56], [60, 21],
        [140, 35], [105, 49], [115, 42], [125, 63],
        [65,14], [80,14], [95,14], [110,14], [125,14], [140,14], [160,14], [70,21], [85,21], [100,21],
        [115,21], [130,21], [145,21], [180,21], [75,28], [90,28], [105,28], [120,28], [135,28], [150,28],
        [65,35], [80,35], [95,35], [110,35], [125,35], [160,35], [70,42], [85,42], [100,42], [130,42],
        [145,42], [180,42], [90,49], [120,49], [135,49], [150,49], [65,56], [80,56], [95,56], [110,56],
        [125,56], [140,56], [160,56], [70,63], [85,63],
      ],
      render([len, diam], S) {
        const semi = (11 * diam) / 7;
        const ans = len + semi + len;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a cycling track consisting of a rectangle and two semicircles. A cyclist starts at point <b><i>A</i></b> and cycles in the direction of the arrows to point <b><i>B</i></b>. What distance did he cover? (&pi; = ${S.frac(22, 7)})</p>`,
          diagramHtml: `<svg viewBox="0 0 320 124" width="310" height="120" aria-label="Cycling track">
            <defs><marker id="tr-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <path d="M84,26 L236,26 A36,36 0 0,1 236,98 L84,98 A36,36 0 0,1 84,26 Z" fill="#fff" stroke="#111" stroke-width="1.7"/>
            <line x1="84" y1="26" x2="84" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="236" y1="26" x2="236" y2="98" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="210" y1="108" x2="106" y2="108" stroke="#111" stroke-width="1.3" marker-end="url(#tr-a)"/>
            <line x1="106" y1="16" x2="224" y2="16" stroke="#111" stroke-width="1.3" marker-end="url(#tr-a)"/>
            <path d="M40,80 A42,42 0 0,1 48,32" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#tr-a)"/>
            <text x="92" y="67" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${diam} m</text>
            <text x="160" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${len} m</text>
            <text x="236" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">A</text>
            <text x="236" y="19" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">B</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — Path = bottom straight (${len} m) + left semicircle (&frac12; &times; 22/7 &times; ${diam} = ${semi} m) + top straight (${len} m) = <b>${ans} metres</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Profit', prefix: '$' }, { key: 'b', label: '(b) Profit %', unit: '%' }],
      syllabusObj: [25, 90, 97],
      variants: [
        [5, 15, 2], [4, 20, 2], [6, 16, 2], [3, 24, 3],
        [5, 30, 3], [4, 15, 1.5], [8, 20, 2.5], [5, 12, 1.5],
        [6, 30, 3.5], [4, 25, 2.5], [3, 40, 5], [7, 15, 2],
        [5, 40, 4], [4, 32, 4], [6, 25, 3], [8, 10, 1],
        [3,10,1], [3,12,2], [3,16,2], [3,24,2.5], [3,25,3], [3,30,4.5], [3,40,4], [3,50,4.5], [4,12,1.25],
        [4,15,2], [4,20,2.25], [4,24,4], [4,30,3], [4,36,4.5], [4,40,6], [5,10,1], [5,12,2], [5,16,2],
        [5,24,2.5], [5,25,3], [5,30,4.5], [5,50,4.5], [6,12,1.25], [6,15,2], [6,20,2.25], [6,24,4],
        [6,30,3], [6,36,4.5], [6,40,6], [7,10,1], [7,12,2], [7,16,2], [7,24,2.5], [7,25,3], [7,30,4.5],
        [7,40,4], [7,50,4.5], [8,12,1.25], [8,15,2], [8,20,2.25], [8,24,4], [8,30,3], [8,36,4.5],
        [8,40,6], [9,10,1],
      ],
      render([doz, costDoz, sellEach]) {
        const cp = doz * costDoz;
        const qty = doz * 12;
        const sp = qty * sellEach;
        const profit = sp - cp;
        const pct = Math.round((profit / cp) * 100);
        return {
          promptHtml: `<p class="q-text">The school cafeteria bought ${doz} dozen silly bands at $${costDoz} per dozen and sold them for $${Number.isInteger(sellEach) ? sellEach : sellEach.toFixed(2)} EACH.<br>(a) What was the profit, in dollars, made by the school cafeteria? <i>(2 marks)</i><br>(b) Calculate the profit as a percentage of the cost price. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: profit, b: pct },
          solutionHtml: `<b>Answer: (a) $${profit}, (b) ${pct}%</b> — Cost = ${doz}&times;$${costDoz} = $${cp}. Revenue = ${qty}&times;$${sellEach} = $${sp}. Profit = $${sp} &minus; $${cp} = <b>$${profit}</b>. Profit % = (${profit}/${cp}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 124],
      variants: [
        [[5,3],[4,2],[4,1],[3,1],[3,7],[4,7],[4,6],[5,5]],
        [[5,2],[4,1],[2,1],[2,7],[4,7],[5,6]],
        [[5,3],[3,1],[2,1],[2,7],[3,7],[5,5]],
        [[5,2],[3,2],[3,1],[2,1],[2,7],[3,7],[3,6],[5,6]],
        [[5,3],[4,3],[3,2],[3,1],[2,1],[2,7],[3,7],[3,6],[4,5],[5,5]],
        [[5,1],[3,1],[3,3],[2,3],[2,5],[3,5],[3,7],[5,7]],
        [[5,2],[4,2],[2,3],[2,5],[4,6],[5,6]],
        [[5,1],[2,1],[2,3],[4,4],[2,5],[2,7],[5,7]],
        [[5,2],[3,1],[1,1],[1,7],[3,7],[5,6]],
        [[5,3],[4,1],[2,1],[2,3],[3,4],[2,5],[2,7],[4,7],[5,5]],
        [[5,1],[4,1],[4,2],[2,2],[2,6],[4,6],[4,7],[5,7]],
        [[5,3],[3,3],[3,1],[1,1],[1,7],[3,7],[3,5],[5,5]],
        [[5,2],[4,1],[3,1],[3,3],[2,4],[3,5],[3,7],[4,7],[5,6]],
        [[5,1],[3,2],[2,2],[2,6],[3,6],[5,7]],
        [[5,3],[4,2],[2,2],[2,6],[4,6],[5,5]],
        [[5,2],[3,2],[2,3],[2,5],[3,6],[5,6]],
        [[5,1],[3,1],[2,2],[1,2],[1,4],[1,6],[2,6],[3,7],[5,7]],
        [[5,1],[4,1],[3,2],[1,2],[1,3],[2,4],[1,5],[1,6],[3,6],[4,7],[5,7]],
        [[5,1],[3,1],[3,2],[1,2],[1,4],[1,6],[3,6],[3,7],[5,7]],
        [[5,1],[2,1],[1,2],[1,3],[3,4],[1,5],[1,6],[2,7],[5,7]],
        [[5,1],[4,1],[4,3],[1,3],[1,5],[4,5],[4,7],[5,7]],
        [[5,1],[3,1],[1,3],[2,3],[2,4],[2,5],[1,5],[3,7],[5,7]],
        [[5,1],[4,2],[2,2],[1,3],[1,4],[1,5],[2,6],[4,6],[5,7]],
        [[5,1],[2,1],[2,2],[1,2],[1,3],[2,3],[2,4],[2,5],[1,5],[1,6],[2,6],[2,7],[5,7]],
        [[5,1],[4,1],[2,3],[1,3],[1,5],[2,5],[4,7],[5,7]],
        [[5,1],[3,1],[2,2],[2,3],[1,4],[2,5],[2,6],[3,7],[5,7]],
        [[5,1],[4,2],[3,2],[2,1],[1,1],[1,4],[1,7],[2,7],[3,6],[4,6],[5,7]],
        [[5,1],[3,2],[1,1],[1,3],[2,4],[1,5],[1,7],[3,6],[5,7]],
        [[5,1],[4,1],[3,3],[1,3],[1,5],[3,5],[4,7],[5,7]], [[5,1],[2,1],[1,3],[2,4],[1,5],[2,7],[5,7]],
        [[5,1],[4,2],[1,2],[1,4],[1,6],[4,6],[5,7]],
        [[5,2],[4,1],[3,1],[2,2],[1,2],[1,4],[1,6],[2,6],[3,7],[4,7],[5,6]],
        [[5,2],[4,1],[2,1],[1,2],[1,4],[1,6],[2,7],[4,7],[5,6]],
        [[5,2],[4,1],[2,1],[1,3],[2,4],[1,5],[2,7],[4,7],[5,6]],
        [[5,2],[3,1],[2,1],[1,2],[1,3],[2,4],[1,5],[1,6],[2,7],[3,7],[5,6]],
        [[5,2],[4,1],[3,2],[1,2],[1,4],[1,6],[3,6],[4,7],[5,6]],
        [[5,2],[3,1],[1,2],[1,4],[1,6],[3,7],[5,6]],
        [[5,2],[4,2],[3,1],[1,1],[1,3],[2,4],[1,5],[1,7],[3,7],[4,6],[5,6]],
        [[5,2],[4,2],[3,1],[2,1],[2,3],[1,4],[2,5],[2,7],[3,7],[4,6],[5,6]],
        [[5,2],[3,2],[2,1],[1,1],[1,4],[1,7],[2,7],[3,6],[5,6]],
        [[5,2],[4,2],[2,1],[1,2],[1,3],[3,4],[1,5],[1,6],[2,7],[4,6],[5,6]],
        [[5,2],[3,1],[2,2],[1,2],[1,3],[3,4],[1,5],[1,6],[2,6],[3,7],[5,6]],
        [[5,2],[4,1],[3,1],[3,2],[1,2],[1,4],[1,6],[3,6],[3,7],[4,7],[5,6]],
        [[5,2],[4,1],[1,1],[1,3],[3,4],[1,5],[1,7],[4,7],[5,6]],
        [[5,2],[3,2],[3,1],[1,1],[1,4],[1,7],[3,7],[3,6],[5,6]],
        [[5,2],[4,2],[4,1],[1,1],[1,3],[2,3],[2,4],[2,5],[1,5],[1,7],[4,7],[4,6],[5,6]],
        [[5,3],[4,2],[4,1],[2,1],[2,3],[1,4],[2,5],[2,7],[4,7],[4,6],[5,5]],
        [[5,3],[4,2],[3,1],[1,1],[1,4],[1,7],[3,7],[4,6],[5,5]],
        [[5,3],[4,1],[3,1],[2,2],[1,2],[1,4],[1,6],[2,6],[3,7],[4,7],[5,5]],
        [[5,3],[4,1],[2,1],[1,2],[1,4],[1,6],[2,7],[4,7],[5,5]],
        [[5,3],[3,1],[2,1],[1,3],[2,4],[1,5],[2,7],[3,7],[5,5]],
        [[5,3],[4,3],[3,1],[1,1],[1,4],[1,7],[3,7],[4,5],[5,5]],
        [[5,3],[4,3],[4,1],[2,1],[2,4],[2,7],[4,7],[4,5],[5,5]],
        [[5,3],[4,3],[2,1],[1,1],[1,3],[2,4],[1,5],[1,7],[2,7],[4,5],[5,5]],
        [[5,3],[3,2],[3,1],[1,1],[1,3],[2,4],[1,5],[1,7],[3,7],[3,6],[5,5]],
        [[5,3],[4,2],[3,2],[2,1],[1,1],[1,4],[1,7],[2,7],[3,6],[4,6],[5,5]],
        [[5,3],[4,2],[2,1],[1,1],[1,3],[3,4],[1,5],[1,7],[2,7],[4,6],[5,5]],
        [[5,3],[3,2],[2,1],[1,2],[1,4],[1,6],[2,7],[3,6],[5,5]],
        [[5,3],[4,1],[3,2],[1,2],[1,4],[1,6],[3,6],[4,7],[5,5]],
        [[5,3],[4,2],[3,3],[2,1],[1,1],[1,4],[1,7],[2,7],[3,5],[4,6],[5,5]],
        [[5,3],[3,3],[2,2],[2,1],[1,1],[1,4],[1,7],[2,7],[2,6],[3,5],[5,5]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [10 - c, r]);
        const cell = 24, ox = 16, oy = 22;
        let g = '';
        for (let c = 0; c <= 10; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 8 * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= 8; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 10 * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const rsX = ox + 5 * cell;
        const pqY = oy + 4 * cell;
        return {
          promptHtml: `<p class="q-text">The diagram below shows an incomplete plane shape and one of its lines of symmetry, <b><i>RS</i></b>.<br>(a) Complete the drawing of the shape (click grid points to the right of <i>RS</i>). <i>(1 mark)</i><br>(b) Identify another line of symmetry, <b><i>PQ</i></b>, for the completed shape (shown in worked solution). <i>(1 mark)</i></p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 10 * cell} ${oy * 2 + 8 * cell}" width="276" height="240" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="5" data-maxc="10" data-maxr="8">
            ${g}
            <polygon points="${toStr(leftPts)}" fill="#1f2937" stroke="#111" stroke-width="1.8"/>
            <line x1="${rsX}" y1="${oy}" x2="${rsX}" y2="${oy + 8 * cell}" stroke="#111" stroke-width="2.2"/>
            <text x="${rsX}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">R</text>
            <text x="${rsX}" y="${oy + 8 * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">S</text>
            <g class="sym-sol" style="display:none;">
              <polygon points="${toStr(rightPts)}" fill="rgba(22,163,74,0.28)" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5,3"/>
              <line x1="${ox}" y1="${pqY}" x2="${ox + 10 * cell}" y2="${pqY}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
              <text x="${ox - 9}" y="${pqY + 5}" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">P</text>
              <text x="${ox + 10 * cell + 4}" y="${pqY + 5}" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700" fill="#dc2626">Q</text>
            </g>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${rsX - 6}" y="${oy - 6}" width="${5 * cell + 12}" height="${8 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer:</b> (a) Reflect every corner across <i>RS</i>: ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}. (b) Another line of symmetry <b><i>PQ</i></b> is the <b>horizontal line</b> passing through the middle of the shape (row 4).`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) ONE plane shape' }, { key: 'b', label: '(b) ONE solid' }],
      syllabusObj: [100, 106],
      variants: [
        ['building', 'house', ['Rectangle', 'Triangle', 'Square', 'Pentagon'], ['Cuboid', 'Rectangular prism', 'Triangular prism', 'Triangular-based prism']],
        ['grain silo', 'silo', ['Circle', 'Rectangle', 'Triangle'], ['Cylinder', 'Cone']],
        ['monument', 'obelisk', ['Square', 'Triangle', 'Rectangle'], ['Cuboid', 'Cube', 'Square-based pyramid', 'Pyramid']],
        ['camping tent', 'tent', ['Triangle', 'Rectangle'], ['Triangular prism', 'Triangular-based prism']],
        ['castle tower', 'tower', ['Rectangle', 'Triangle', 'Circle'], ['Cylinder', 'Cone', 'Cuboid']],
        ['wooden shed', 'shed', ['Rectangle', 'Triangle', 'Square', 'Pentagon'], ['Cuboid', 'Rectangular prism', 'Triangular prism']],
        ['water tower', 'watertower', ['Circle', 'Rectangle', 'Square'], ['Cylinder', 'Cuboid']],
        ['birdhouse', 'birdhouse', ['Rectangle', 'Triangle', 'Circle', 'Pentagon'], ['Cuboid', 'Triangular prism', 'Rectangular prism']],
        ['lighthouse', 'lighthouse', ['Circle', 'Rectangle', 'Triangle'], ['Cylinder', 'Cone']],
        ['garden gazebo', 'gazebo', ['Square', 'Triangle', 'Rectangle'], ['Cube', 'Cuboid', 'Square-based pyramid', 'Pyramid']],
        ['barn', 'barn', ['Rectangle', 'Triangle', 'Square', 'Pentagon'], ['Cuboid', 'Triangular prism', 'Rectangular prism']],
        ['rocket model', 'rocket', ['Circle', 'Rectangle', 'Triangle'], ['Cylinder', 'Cone']],
        ['school hall', 'hall', ['Rectangle', 'Triangle', 'Square', 'Pentagon'], ['Cuboid', 'Triangular prism', 'Rectangular prism']],
        ['glass greenhouse', 'greenhouse', ['Rectangle', 'Triangle', 'Pentagon'], ['Cuboid', 'Triangular prism', 'Rectangular prism']],
        ['stone spire', 'spire', ['Square', 'Triangle', 'Rectangle'], ['Cuboid', 'Square-based pyramid', 'Pyramid']],
        ['mailbox', 'mailbox', ['Rectangle', 'Circle', 'Semicircle', 'Square'], ['Cuboid', 'Cylinder', 'Rectangular prism']],
        ["ice-cream cone","icecream",["Circle","Triangle","Semicircle"],["Cone","Sphere","Hemisphere"]],
        ["sharpened pencil","pencil",["Circle","Rectangle","Triangle"],["Cylinder","Cone"]],
        ["hanging lantern","lantern",["Square","Rectangle","Triangle"],["Cuboid","Cube","Square-based pyramid","Pyramid"]],
        ["toy snowman","snowman",["Circle","Rectangle","Triangle"],["Sphere","Cylinder","Cone"]],
        ["castle gatehouse","castle",["Rectangle","Triangle","Circle","Square"],["Cuboid","Cylinder","Cone"]],
        ["observatory","observatory",["Circle","Rectangle","Semicircle"],["Cylinder","Sphere","Hemisphere"]],
        ["hourglass","hourglass",["Circle","Triangle"],["Cone","Cylinder"]],
        ["table lamp","tableLamp",["Circle","Rectangle","Triangle"],["Cylinder","Cone"]],
        ["bridge pier","bridge",["Rectangle","Circle"],["Cuboid","Cylinder","Rectangular prism"]],
        ["windmill","windmill",["Rectangle","Triangle","Circle"],["Cylinder","Cone","Cuboid"]],
        ["space rocket","rocketFins",["Circle","Rectangle","Triangle"],["Cylinder","Cone"]],
        ["two-tier cake","twoTierCake",["Circle","Rectangle"],["Cylinder"]],
        ["toy train engine","trainEngine",["Circle","Rectangle","Square","Triangle"],["Cylinder","Cuboid","Cone"]],
        ["clock tower","clockTower",["Square","Rectangle","Triangle","Circle"],["Cuboid","Square-based pyramid","Pyramid"]],
        ["mushroom sculpture","mushroomHouse",["Circle","Rectangle","Semicircle"],["Cylinder","Sphere","Hemisphere"]],
        ["trophy stand","trophy",["Rectangle","Circle","Triangle","Square"],["Cuboid","Cylinder","Cone"]],
        ["kitchen funnel","funnel",["Circle","Triangle","Rectangle"],["Cone","Cylinder"]],
        ["doghouse","doghouse",["Rectangle","Triangle","Square","Pentagon"],["Cuboid","Triangular prism","Triangular-based prism"]],
        ["cottage with chimney","chimneyCottage",["Rectangle","Triangle","Square","Pentagon"],["Cuboid","Triangular prism","Rectangular prism"]],
        ["stepped monument","temple",["Rectangle","Square","Triangle"],["Cuboid","Square-based pyramid","Pyramid"]],
        ["fire hydrant","fireHydrant",["Circle","Rectangle","Semicircle"],["Cylinder","Sphere","Hemisphere"]],
        ["toy truck","toyTruck",["Rectangle","Square","Circle"],["Cuboid","Cube","Cylinder"]],
        ["toy robot","toyRobot",["Square","Rectangle","Circle"],["Cube","Cuboid","Cylinder"]],
        ["traffic cone","trafficCone",["Square","Triangle","Circle","Rectangle"],["Cuboid","Cone"]],
        ["wax crayon","crayon",["Circle","Rectangle","Triangle"],["Cylinder","Cone"]],
        ["flashlight","flashlight",["Circle","Rectangle"],["Cylinder","Cone"]],
        ["megaphone","megaphone",["Circle","Triangle","Rectangle"],["Cone","Cylinder"]],
        ["elevated water tank","waterTank",["Circle","Rectangle","Square"],["Cylinder","Cuboid"]],
        ["park pavilion","pavilion",["Circle","Rectangle","Triangle"],["Cylinder","Square-based pyramid","Pyramid"]],
        ["church belfry","bellTower",["Rectangle","Square","Triangle","Circle"],["Cuboid","Cone"]],
        ["pillar candle on stand","candleHolder",["Circle","Rectangle","Square"],["Cylinder","Cuboid"]],
        ["stacked gift boxes","giftStack",["Square","Rectangle"],["Cube","Cuboid","Rectangular prism"]],
        ["wedge of cheese","cheeseWedge",["Triangle","Rectangle"],["Triangular prism","Triangular-based prism"]],
        ["steelpan drum stand","drumSet",["Circle","Rectangle"],["Cylinder","Cuboid"]],
        ["stone archway","archBridge",["Rectangle","Semicircle","Square"],["Cuboid","Cylinder"]],
        ["garden pagoda","pagoda",["Rectangle","Triangle","Square"],["Cuboid","Triangular prism"]],
        ["wishing well","well",["Circle","Rectangle","Triangle"],["Cylinder","Triangular prism","Cuboid"]],
        ["igloo model","igloo",["Semicircle","Rectangle","Circle"],["Sphere","Hemisphere","Cuboid"]],
        ["ticket kiosk","kiosk",["Square","Triangle","Rectangle"],["Cube","Cuboid","Square-based pyramid","Pyramid"]],
        ["exercise dumbbell","dumbbell",["Circle","Rectangle"],["Cylinder"]],
        ["dry-cell battery","battery",["Circle","Rectangle"],["Cylinder"]],
        ["winners podium","podium",["Rectangle","Square"],["Cuboid","Cube","Rectangular prism"]],
        ["school bell","bell",["Circle","Triangle","Semicircle"],["Cone","Sphere","Hemisphere"]],
        ["beach watchtower","watchtower",["Rectangle","Square","Triangle"],["Cuboid","Square-based pyramid","Pyramid"]],
        ["harbour beacon","lighthouse2",["Rectangle","Triangle","Circle"],["Cylinder","Cone","Cuboid"]],
      ],
      render([label, kind, planes, solids]) {
        const extra = {
          icecream: `<path d="M76,48 A27,27 0 1,1 130,48 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="76,48 130,48 103,98" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="48" rx="27" ry="6" fill="#fff" stroke="#111" stroke-width="1.2"/>`,
          pencil: `<rect x="44" y="42" width="100" height="26" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="144,42 178,55 144,68" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><ellipse cx="44" cy="55" rx="6" ry="13" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><polygon points="166,50 178,55 166,60" fill="#111"/>`,
          lantern: `<circle cx="103" cy="14" r="6" fill="none" stroke="#111" stroke-width="1.4"/><polygon points="68,42 103,20 138,42" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="74" y="42" width="58" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="86" y="52" width="34" height="28" fill="#f8fafc" stroke="#111" stroke-width="1.2"/><rect x="68" y="90" width="70" height="8" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          snowman: `<circle cx="103" cy="76" r="22" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="103" cy="44" r="15" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="86" y="25" width="34" height="5" fill="#111"/><rect x="92" y="10" width="22" height="15" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><polygon points="103,44 126,48 103,50" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`,
          castle: `<rect x="62" y="48" width="82" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="34" y="38" width="28" height="58" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="34,38 48,14 62,38" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="144" y="38" width="28" height="58" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="144,38 158,14 172,38" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="93" y="66" width="20" height="30" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          observatory: `<path d="M58,52 A45,38 0 0,1 148,52 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="58" y="52" width="90" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="52" rx="45" ry="7" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="94" y="66" width="18" height="30" fill="#f1f5f9" stroke="#111" stroke-width="1.2"/>`,
          hourglass: `<rect x="62" y="12" width="82" height="8" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><polygon points="68,20 138,20 103,54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="103,54 68,88 138,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="62" y="88" width="82" height="8" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          tableLamp: `<polygon points="66,52 84,16 122,16 140,52" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="95" y="52" width="16" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="88" rx="32" ry="9" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          bridge: `<rect x="20" y="28" width="166" height="22" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="36" y="50" width="24" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="91" y="50" width="24" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="146" y="50" width="24" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="48" cy="96" rx="12" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/><ellipse cx="103" cy="96" rx="12" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/><ellipse cx="158" cy="96" rx="12" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/>`,
          windmill: `<polygon points="74,96 88,36 118,36 132,96" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="84,36 103,14 122,36" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><line x1="60" y1="22" x2="146" y2="66" stroke="#111" stroke-width="4"/><line x1="146" y1="22" x2="60" y2="66" stroke="#111" stroke-width="4"/><circle cx="103" cy="44" r="6" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          rocketFins: `<polygon points="84,38 103,10 122,38" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="84" y="38" width="38" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="84,68 62,92 84,90" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><polygon points="122,68 144,92 122,90" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><circle cx="103" cy="56" r="8" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>`,
          twoTierCake: `<rect x="44" y="54" width="118" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="54" rx="59" ry="10" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><path d="M44,90 A59,10 0 0,0 162,90" fill="none" stroke="#111" stroke-width="1.5"/><rect x="68" y="24" width="70" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="24" rx="35" ry="7" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          trainEngine: `<rect x="34" y="26" width="44" height="56" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="44" y="36" width="24" height="18" fill="#f8fafc" stroke="#111" stroke-width="1.2"/><rect x="78" y="44" width="84" height="38" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="134,44 142,20 154,20 148,44" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><circle cx="56" cy="86" r="12" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="106" cy="86" r="12" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="144" cy="86" r="12" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          clockTower: `<polygon points="74,40 103,10 132,40" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="74" y="40" width="58" height="56" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="103" cy="60" r="14" fill="#f8fafc" stroke="#111" stroke-width="1.4"/><line x1="103" y1="60" x2="103" y2="50" stroke="#111" stroke-width="1.4"/><line x1="103" y1="60" x2="111" y2="60" stroke="#111" stroke-width="1.4"/>`,
          mushroomHouse: `<path d="M46,56 A57,42 0 0,1 160,56 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="82" y="56" width="42" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M82,96 A21,6 0 0,0 124,96" fill="none" stroke="#111" stroke-width="1.5"/>`,
          trophy: `<polygon points="68,16 138,16 116,58 90,58" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="94" y="58" width="18" height="22" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="64" y="80" width="78" height="16" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          funnel: `<polygon points="48,18 158,18 114,62 92,62" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="18" rx="55" ry="9" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="92" y="62" width="22" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          doghouse: `<polygon points="36,52 72,20 108,52 108,94 36,94" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="72,20 144,12 174,40 108,52" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="108,52 174,40 174,80 108,94" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><path d="M58,94 L58,70 A14,14 0 0,1 86,70 L86,94 Z" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          chimneyCottage: `<rect x="114" y="14" width="16" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><polygon points="36,48 72,20 108,48 108,94 36,94" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="72,20 148,12 176,38 108,48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="108,48 176,38 176,80 108,94" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          temple: `<rect x="34" y="76" width="138" height="20" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="52" y="54" width="102" height="22" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="66,54 103,14 140,54" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          fireHydrant: `<path d="M78,34 A25,20 0 0,1 128,34 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="78" y="34" width="50" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="48" width="18" height="16" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><rect x="128" y="48" width="18" height="16" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><rect x="70" y="92" width="66" height="8" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          toyTruck: `<rect x="26" y="28" width="94" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="120" y="44" width="48" height="34" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="134" y="50" width="24" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/><circle cx="56" cy="84" r="14" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><circle cx="144" cy="84" r="14" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          toyRobot: `<rect x="82" y="12" width="42" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="94" cy="26" r="4" fill="#111"/><circle cx="112" cy="26" r="4" fill="#111"/><rect x="68" y="46" width="70" height="48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="44" y="52" width="24" height="14" rx="4" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><rect x="138" y="52" width="24" height="14" rx="4" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          trafficCone: `<polygon points="74,80 103,14 132,80" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="48,80 158,80 170,96 36,96" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          crayon: `<rect x="34" y="40" width="112" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="146,40 176,55 146,70" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><line x1="62" y1="40" x2="62" y2="70" stroke="#111" stroke-width="2"/><line x1="120" y1="40" x2="120" y2="70" stroke="#111" stroke-width="2"/>`,
          flashlight: `<rect x="30" y="44" width="96" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,44 166,30 166,82 126,68" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><ellipse cx="166" cy="56" rx="7" ry="26" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          megaphone: `<polygon points="44,44 156,16 156,82 44,58" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><ellipse cx="156" cy="49" rx="9" ry="33" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="66" y="58" width="18" height="34" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          waterTank: `<rect x="56" y="18" width="94" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="18" rx="47" ry="8" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><path d="M56,62 A47,8 0 0,0 150,62" fill="none" stroke="#111" stroke-width="1.5"/><rect x="66" y="64" width="10" height="34" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/><rect x="130" y="64" width="10" height="34" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          pavilion: `<polygon points="36,44 103,14 170,44" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="48" y="44" width="14" height="48" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="96" y="44" width="14" height="48" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="144" y="44" width="14" height="48" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="34" y="92" width="138" height="8" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/>`,
          bellTower: `<polygon points="74,44 103,10 132,44" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="44" rx="29" ry="6" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="68" y="44" width="70" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="103" cy="70" r="12" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          candleHolder: `<rect x="86" y="22" width="34" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="22" rx="17" ry="5" fill="#f8fafc" stroke="#111" stroke-width="1.3"/><rect x="52" y="76" width="102" height="20" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          giftStack: `<rect x="52" y="54" width="102" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="78" y="18" width="50" height="36" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><line x1="103" y1="18" x2="103" y2="96" stroke="#111" stroke-width="2"/>`,
          cheeseWedge: `<polygon points="34,86 156,86 156,36" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,86 72,56 176,18 156,36" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="156,36 176,18 176,68 156,86" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          drumSet: `<rect x="54" y="24" width="98" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="24" rx="49" ry="9" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><path d="M54,66 A49,9 0 0,0 152,66" fill="none" stroke="#111" stroke-width="1.5"/><rect x="66" y="70" width="10" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/><rect x="130" y="70" width="10" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          archBridge: `<rect x="34" y="42" width="38" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="134" y="42" width="38" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M34,42 A69,36 0 0,1 172,42 L134,42 A31,20 0 0,0 72,42 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`,
          pagoda: `<rect x="46" y="64" width="114" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="66" y="38" width="74" height="26" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="52,38 103,14 154,38" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          well: `<polygon points="48,38 103,14 158,38" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="64" y="38" width="8" height="26" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="134" y="38" width="8" height="26" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="58" y="64" width="90" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="64" rx="45" ry="7" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          igloo: `<path d="M38,92 A65,64 0 0,1 168,92 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="128" y="62" width="44" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M138,92 L138,74 A12,12 0 0,1 162,74 L162,92 Z" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>`,
          kiosk: `<polygon points="56,42 103,12 150,42" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="64" y="42" width="78" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="78" y="54" width="50" height="22" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>`,
          dumbbell: `<rect x="34" y="26" width="28" height="54" rx="4" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="144" y="26" width="28" height="54" rx="4" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="62" y="46" width="82" height="14" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          battery: `<rect x="66" y="26" width="74" height="68" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="103" cy="26" rx="37" ry="7" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="88" y="14" width="30" height="12" fill="#f1f5f9" stroke="#111" stroke-width="1.4"/><ellipse cx="103" cy="14" rx="15" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/>`,
          podium: `<rect x="30" y="56" width="46" height="40" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><rect x="76" y="28" width="54" height="68" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="130" y="68" width="46" height="28" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
          bell: `<path d="M74,40 A29,24 0 0,1 132,40 L148,80 L58,80 Z" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><circle cx="103" cy="86" r="9" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          watchtower: `<polygon points="62,36 103,12 144,36" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="68" y="36" width="70" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="76" y1="66" x2="62" y2="96" stroke="#111" stroke-width="2.5"/><line x1="130" y1="66" x2="144" y2="96" stroke="#111" stroke-width="2.5"/>`,
          lighthouse2: `<polygon points="44,94 56,28 84,28 96,94" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="54,28 70,10 86,28" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/><rect x="96" y="56" width="66" height="38" fill="#f8fafc" stroke="#111" stroke-width="1.5"/><polygon points="96,56 129,36 162,56" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`,
        };
        let svgBody = extra[kind] || '';
        if (!svgBody && ['house', 'shed', 'barn', 'hall', 'greenhouse', 'birdhouse'].includes(kind)) {
          svgBody = `<polygon points="32,48 64,22 96,48 96,94 32,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="64,22 148,10 176,34 96,48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="96,48 176,34 176,78 96,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="32" y1="48" x2="96" y2="48" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
            ${kind === 'birdhouse'
              ? '<circle cx="64" cy="68" r="9" fill="#fff" stroke="#111" stroke-width="1.4"/>'
              : '<rect x="38" y="64" width="12" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="58" y="66" width="12" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="76" y="66" width="12" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="108" y="60" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="132" y="55" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="156" y="50" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>'}`;
        } else if (!svgBody && ['silo', 'tower', 'lighthouse', 'rocket'].includes(kind)) {
          svgBody = `<polygon points="64,46 98,12 132,46" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <rect x="64" y="46" width="68" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="98" cy="46" rx="34" ry="8" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M64,96 A34,8 0 0,0 132,96" fill="none" stroke="#111" stroke-width="1.5"/>
            <rect x="90" y="62" width="16" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        } else if (!svgBody && ['obelisk', 'gazebo', 'spire'].includes(kind)) {
          svgBody = `<polygon points="62,48 98,12 134,48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="134,48 98,12 156,36" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>
            <rect x="62" y="48" width="72" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="134,48 156,36 156,82 134,96" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
        } else if (!svgBody && kind === 'tent') {
          svgBody = `<polygon points="34,90 74,26 114,90" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <polygon points="74,26 156,18 188,76 114,90" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>`;
        } else if (!svgBody) {
          svgBody = `<rect x="48" y="46" width="76" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="124,46 158,34 158,82 124,94" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="102" cy="36" rx="34" ry="12" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
        }
        return {
          promptHtml: `<p class="q-text">Use the diagram of the <b>${label}</b> below to answer the questions that follow.<br>State the names of:<br>(a) ONE plane shape in the diagram above <i>(1 mark)</i><br>(b) ONE solid that would be needed to make a model of the ${label} <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 206 106" width="204" height="104" aria-label="${label}">${svgBody}</svg>`,
          answer: { a: planes, b: solids },
          solutionHtml: `<b>Answer:</b> (a) Any of: <b>${planes.join(', ')}</b>. (b) Any of: <b>${solids.join(', ')}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Faces', unit: 'faces' }, { key: 'b', label: '(b) Net sketch (self-check)' }],
      syllabusObj: [101, 102],
      variants: [
        ['cylindrical package closed at both ends', 'cylClosed', 3, '1 rectangle with 2 circles (one on top edge, one on bottom edge)'],
        ['cylindrical can open at the top', 'cylOpen', 2, '1 rectangle with 1 circle attached to the bottom edge'],
        ['cuboid gift box (closed)', 'cuboid', 6, '6 rectangles arranged as a strip of 4 plus 2 side flaps'],
        ['cube box (closed)', 'cube', 6, '6 congruent squares (e.g. a T-shape or cross net)'],
        ['closed triangular-based prism box', 'triPrism', 5, '3 rectangles side by side plus 2 triangles on opposite ends'],
        ['closed square-based pyramid container', 'sqPyr', 5, '1 square base with 4 congruent triangles on its four edges'],
        ['closed triangular-based pyramid (tetrahedron)', 'triPyr', 4, '4 congruent triangles (1 central triangle + 3 attached to its sides)'],
        ['closed ice-cream cone package', 'cone', 2, '1 sector of a circle + 1 circular base'],
        ['open-top cubic storage bin', 'cubeOpen', 5, '1 square base with 4 squares folded around it'],
        ['open-top cuboid shoe box (no lid)', 'cuboidOpen', 5, '1 rectangular base with 4 side rectangles around it'],
        ['closed pentagonal prism package', 'pentPrism', 7, '5 rectangles in a row plus 2 congruent pentagons on opposite sides'],
        ['closed hexagonal prism package', 'hexPrism', 8, '6 rectangles in a row plus 2 congruent hexagons on opposite sides'],
        ['cylindrical tube open at BOTH ends', 'cylTube', 1, '1 single rectangle (the curved surface unrolled)'],
        ['tall cylindrical canister closed at both ends', 'cylTall', 3, '1 tall rectangle with 2 congruent circles on opposite edges'],
        ['wide cylindrical tin closed at both ends', 'cylWide', 3, '1 wide rectangle with 2 congruent circles on opposite edges'],
        ['closed rectangular chocolate box (cuboid)', 'cuboidFlat', 6, '6 rectangles (3 pairs of congruent opposite faces)'],
        ["closed soup can (cylinder, 10 cm tall)","cylSoup",3,"1 rectangle with 2 congruent circles on opposite edges","10 cm"],
        ["open-top oatmeal cylinder (no lid)","cylOatOpen",2,"1 tall rectangle with 1 circle at the bottom edge","12 cm"],
        ["hollow cardboard poster tube (open at both ends)","cylPoster",1,"1 long rectangle (unrolled curved surface)","15 cm"],
        ["closed flat biscuit tin (cylinder)","cylBiscuit",3,"1 short wide rectangle with 2 large congruent circles","6 cm"],
        ["open-top cylindrical flower pot","cylPot",2,"1 rectangle with 1 circular base attached","9 cm"],
        ["closed coin roll wrapper (narrow cylinder)","cylCoin",3,"1 narrow rectangle with 2 small circles","8 cm"],
        ["open-top paint tin (no lid)","cylPaint",2,"1 wide rectangle with 1 circular bottom","11 cm"],
        ["closed wooden dice box (cube, 5 cm edge)","cubeDice",6,"6 congruent 5 cm squares arranged as a cube net","5 cm"],
        ["open-top cubic planter box (no lid)","cubePlanter",5,"1 square base with 4 square side walls attached","8 cm"],
        ["hollow cubic sleeve open at front and back","cubeSleeve",4,"4 congruent squares in a single strip","6 cm"],
        ["closed jewelry gift cube (7 cm edge)","cubeJewel",6,"6 congruent 7 cm squares forming a cube net","7 cm"],
        ["open-top cubic tissue holder (missing top face)","cubeTissue",5,"5 congruent squares (base + 4 sides)","10 cm"],
        ["closed tall cereal box (cuboid)","cuboidTall",6,"6 rectangles (2 tall fronts, 2 narrow sides, 2 small ends)","20 cm"],
        ["closed flat pizza box (cuboid)","cuboidPizza",6,"6 rectangles (2 large flat faces + 4 thin side strips)","4 cm"],
        ["closed long toothpaste box (cuboid)","cuboidPaste",6,"4 long rectangles + 2 small square ends","16 cm"],
        ["open-top wooden cutlery tray (cuboid, no lid)","cuboidTray",5,"1 rectangular base with 4 rectangular walls around it","14 cm"],
        ["hollow cardboard sleeve (cuboid open at both ends)","cuboidSleeve",4,"4 rectangles joined side-by-side in a strip","12 cm"],
        ["closed shoe box with lid (cuboid)","cuboidShoe",6,"6 rectangles in 3 congruent pairs","18 cm"],
        ["open-top storage crate (cuboid, no top)","cuboidCrate",5,"1 rectangular base + 4 side rectangles","15 cm"],
        ["closed triangular chocolate bar box (triangular prism)","triChoc",5,"3 congruent rectangles + 2 equilateral triangles","18 cm"],
        ["triangular prism tunnel open at BOTH triangular ends","triTunnel",3,"3 rectangles joined along their long edges","14 cm"],
        ["triangular prism box open at ONE triangular end","triOneEnd",4,"3 rectangles + 1 triangular base","12 cm"],
        ["open-top V-shaped triangular trough (missing top rectangle)","triTrough",4,"2 rectangles + 2 triangular ends","10 cm"],
        ["closed right-angled wedge box (triangular prism)","triWedge",5,"3 rectangles + 2 right-angled triangles","9 cm"],
        ["open-base square pyramid tent (no floor)","sqPyrOpen",4,"4 congruent triangles meeting at the apex (no square base)","8 cm"],
        ["closed tall square-based pyramid ornament box","sqPyrTall",5,"1 square base + 4 tall isosceles triangles","12 cm"],
        ["closed rectangular-based pyramid display case","rectPyrClosed",5,"1 rectangular base + 2 pairs of matching triangles","10 cm"],
        ["open-base rectangular pyramid cover (no base)","rectPyrOpen",4,"4 triangles (2 opposite pairs) without the base","9 cm"],
        ["open-base triangular pyramid shade (no floor)","triPyrOpen",3,"3 congruent triangles meeting at a vertex","7 cm"],
        ["closed regular tetrahedron gift pod (4 equal triangles)","triPyrClosed",4,"4 congruent equilateral triangles","6 cm"],
        ["closed pentagonal-based pyramid box","pentPyrClosed",6,"1 regular pentagon base + 5 congruent triangles","8 cm"],
        ["open-base pentagonal pyramid tent (no floor)","pentPyrOpen",5,"5 congruent triangles meeting at the apex","8 cm"],
        ["closed hexagonal-based pyramid box","hexPyrClosed",7,"1 regular hexagon base + 6 congruent triangles","9 cm"],
        ["open-base hexagonal pyramid canopy (no floor)","hexPyrOpen",6,"6 congruent triangles without the base","9 cm"],
        ["open-top pentagonal prism pencil cup (no top)","pentPrismOpen",6,"5 rectangles in a strip + 1 pentagon base","11 cm"],
        ["hollow pentagonal prism tube (open at both ends)","pentPrismTube",5,"5 rectangles joined side-by-side","12 cm"],
        ["open-top hexagonal prism jar (no lid)","hexPrismOpen",7,"6 rectangles in a strip + 1 hexagon base","10 cm"],
        ["hollow hexagonal prism sleeve (open at both ends)","hexPrismTube",6,"6 rectangles joined side-by-side","13 cm"],
        ["closed octagonal prism gift tin","octPrismClosed",10,"8 rectangles in a strip + 2 congruent octagons","10 cm"],
        ["open-top octagonal prism bin (no lid)","octPrismOpen",9,"8 rectangles in a strip + 1 octagon base","9 cm"],
        ["closed trapezoidal prism gold-bar box","trapPrismClosed",6,"4 rectangles + 2 congruent trapezium ends","12 cm"],
        ["hollow trapezoidal prism chute (open at both ends)","trapPrismTube",4,"4 rectangles joined side-by-side","14 cm"],
        ["open-base paper party hat (cone, no base)","coneHat",1,"1 circular sector (curved surface only)","15 cm"],
        ["closed conical funnel cap (cone with circular base)","coneClosed2",2,"1 circular sector + 1 circular base","11 cm"],
        ["closed half-cylinder bread box (semicircular prism)","halfCylClosed",4,"2 semicircles + 1 flat base rectangle + 1 curved rectangle","16 cm"],
      ],
      render([desc, kind, faces, netDesc, dimLabel]) {
        let solidSvg = '', netSvg = '';
        if (kind === 'halfCylClosed') {
          solidSvg = `<path d="M36,78 A34,34 0 0,1 104,78 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M36,78 L64,58 A34,34 0 0,1 132,58 L104,78 Z" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
            <line x1="36" y1="78" x2="104" y2="78" stroke="#111" stroke-width="1.6"/>`;
          netSvg = `<rect x="44" y="34" width="62" height="18" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="44" y="52" width="62" height="26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <path d="M44,52 A16,16 0 0,0 44,78 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <path d="M106,52 A16,16 0 0,1 106,78 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (kind.startsWith('cyl')) {
          const isWide = kind === 'cylWide' || kind === 'cylBiscuit' || kind === 'cylPaint';
          const isNarrow = kind === 'cylCoin' || kind === 'cylPoster';
          const w = isWide ? 76 : isNarrow ? 30 : 46;
          const h = isWide ? 44 : isNarrow ? 86 : 78;
          const rx = w / 2, x = 75 - rx;
          const isTube = kind === 'cylTube' || kind === 'cylPoster';
          const isOpen = kind === 'cylOpen' || kind === 'cylOatOpen' || kind === 'cylPot' || kind === 'cylPaint';
          solidSvg = `<rect x="${x}" y="18" width="${w}" height="${h}" fill="#fff" stroke="none"/>
            <line x1="${x}" y1="18" x2="${x}" y2="${18 + h}" stroke="#111" stroke-width="1.6"/>
            <line x1="${x + w}" y1="18" x2="${x + w}" y2="${18 + h}" stroke="#111" stroke-width="1.6"/>
            <ellipse cx="75" cy="18" rx="${rx}" ry="8" fill="${isOpen || isTube ? '#e2e8f0' : '#f8fafc'}" stroke="#111" stroke-width="1.6"/>
            <path d="M${x},${18 + h} A${rx},8 0 0,0 ${x + w},${18 + h}" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M${x},${18 + h} A${rx},8 0 0,1 ${x + w},${18 + h}" fill="none" stroke="#666" stroke-width="1.1" stroke-dasharray="3,3"/>`;
          netSvg = `<rect x="42" y="34" width="66" height="34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            ${!isTube ? '<circle cx="75" cy="84" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' : ''}
            ${!isOpen && !isTube ? '<circle cx="75" cy="18" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' : ''}`;
        } else if (kind.startsWith('cube') || kind.startsWith('cuboid')) {
          const isCube = kind.startsWith('cube');
          const w = isCube ? 54 : kind === 'cuboidTall' ? 42 : kind === 'cuboidPaste' ? 84 : 72;
          const h = isCube ? 54 : (kind === 'cuboidFlat' || kind === 'cuboidPizza' || kind === 'cuboidPaste') ? 28 : kind === 'cuboidTall' ? 70 : 50;
          const oy = 98 - h;
          solidSvg = `<polygon points="28,${oy} ${28 + w},${oy} ${48 + w},${oy - 16} 48,${oy - 16}" fill="${faces < 6 ? '#e2e8f0' : '#f8fafc'}" stroke="#111" stroke-width="1.5"/>
            <rect x="28" y="${oy}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${28 + w},${oy} ${48 + w},${oy - 16} ${48 + w},${oy - 16 + h} ${28 + w},${oy + h}" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
          netSvg = faces === 4
            ? `<rect x="22" y="34" width="26" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="48" y="34" width="26" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="74" y="34" width="26" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="100" y="34" width="26" height="36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`
            : `<rect x="64" y="8" width="24" height="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="64" y="28" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="64" y="52" width="24" height="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               ${faces === 6 ? '<rect x="64" y="72" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' : ''}
               <rect x="40" y="28" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <rect x="88" y="28" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (kind.startsWith('tri') && !kind.includes('Pyr')) {
          const isWedge = kind === 'triWedge';
          solidSvg = isWedge
            ? `<polygon points="28,88 28,36 86,88" fill="#fff" stroke="#111" stroke-width="1.5"/>
               <polygon points="28,36 86,20 142,72 86,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`
            : `<polygon points="28,88 58,28 88,88" fill="${kind === 'triTunnel' ? '#e2e8f0' : '#fff'}" stroke="#111" stroke-width="1.5"/>
               <polygon points="58,28 118,18 142,74 88,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="52" y="16" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="52" y="38" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            ${kind !== 'triTrough' ? '<rect x="52" y="60" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' : ''}
            ${kind !== 'triTunnel' ? '<polygon points="52,38 26,49 52,60" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' : ''}
            ${kind !== 'triTunnel' && kind !== 'triOneEnd' ? '<polygon points="100,38 126,49 100,60" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' : ''}`;
        } else if (kind.includes('Pyr')) {
          solidSvg = `<polygon points="75,14 30,86 102,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,14 102,94 128,72" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
          if (kind.startsWith('sqPyr') || kind.startsWith('rectPyr')) {
            const openB = kind.endsWith('Open');
            netSvg = `${openB ? '' : '<rect x="58" y="36" width="34" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>'}
              <polygon points="58,36 75,10 92,36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <polygon points="58,66 75,92 92,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <polygon points="58,36 32,51 58,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <polygon points="92,36 118,51 92,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
          } else if (kind.startsWith('triPyr')) {
            const openB = kind.endsWith('Open');
            netSvg = `${openB ? '' : '<polygon points="75,18 48,66 102,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>'}
              <polygon points="48,66 21,18 75,18" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <polygon points="102,66 129,18 75,18" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <polygon points="48,66 102,66 75,98" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
          } else {
            const nTri = kind.startsWith('pent') ? 5 : 6;
            const openB = kind.endsWith('Open');
            netSvg = `<rect x="16" y="34" width="118" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
              <text x="75" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${openB ? `${nTri} triangles` : `1 base + ${nTri} triangles`}</text>`;
          }
        } else if (kind.startsWith('cone')) {
          const openB = kind === 'coneHat';
          solidSvg = `<polygon points="75,14 40,86 110,86" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="75" cy="86" rx="35" ry="9" fill="${openB ? '#e2e8f0' : '#f8fafc'}" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<path d="M75,12 L42,60 A44,44 0 0,0 108,60 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            ${openB ? '' : '<circle cx="75" cy="82" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>'}`;
        } else if (kind.startsWith('trapPrism')) {
          solidSvg = `<polygon points="34,88 46,42 84,42 96,88" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="46,42 92,24 128,24 84,42" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="84,42 128,24 140,70 96,88" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="20" y="36" width="110" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <text x="75" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${faces === 6 ? '4 rectangles + 2 trapeziums' : '4 rectangles (open ends)'}</text>`;
        } else {
          const isOpen = kind.endsWith('Open');
          const isTube = kind.endsWith('Tube');
          const sides = kind.startsWith('oct') ? 8 : kind.startsWith('hex') ? 6 : 5;
          solidSvg = `<polygon points="46,22 75,12 104,22 98,38 52,38" fill="${isOpen || isTube ? '#e2e8f0' : '#f8fafc'}" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="38" width="46" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="46" y1="22" x2="46" y2="76" stroke="#111" stroke-width="1.5"/>
            <line x1="104" y1="22" x2="104" y2="76" stroke="#111" stroke-width="1.5"/>`;
          const baseCnt = isTube ? 0 : isOpen ? 1 : 2;
          netSvg = `<rect x="16" y="36" width="118" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <text x="75" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">${sides} rectangles${baseCnt ? ` + ${baseCnt} base${baseCnt > 1 ? 's' : ''}` : ''}</text>`;
        }
        const dimTxt = dimLabel ? `<text x="75" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${dimLabel}</text>` : '';
        return {
          promptHtml: `<p class="q-text">The diagram below shows a <b>${desc}</b>.<br>(a) How many faces does the package have? <i>(1 mark)</i><br>(b) Draw the net of the package (self-check using Show Solutions). <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 150 116" width="144" height="112" aria-label="${desc}">${solidSvg}${dimTxt}</svg>`,
          answer: { a: faces, b: null },
          solutionHtml: `<b>Answer: (a) ${faces} faces</b>. <b>(b) Net:</b> ${netDesc}.<div style="margin-top:6px;"><svg viewBox="0 0 150 104" width="150" height="104">${netSvg}</svg></div>`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement name' },
        { key: 'b', label: '(b) Full description (self-check)' },
        { key: 'c', label: '(c) Corner behaviour (self-check)' },
      ],
      syllabusObj: [122, 125],
      variants: [
        ['ABCD', 'P', 'Q', 'flip', 'BC', 'right', 'B'],
        ['EFGH', 'P', 'Q', 'flip', 'FG', 'right', 'F'],
        ['WXYZ', 'P', 'Q', 'flip', 'XY', 'right', 'X'],
        ['KLMN', 'P', 'Q', 'flip', 'LM', 'right', 'L'],
        ['ABCD', 'R', 'S', 'flip', 'AD', 'left', 'A'],
        ['PQRS', 'M', 'N', 'flip', 'QR', 'right', 'Q'],
        ['JKLM', 'P', 'Q', 'flip', 'KL', 'right', 'K'],
        ['RSTU', 'P', 'Q', 'flip', 'ST', 'right', 'S'],
        ['ABCD', 'P', 'Q', 'slide', 'right', 'right', 'B'],
        ['EFGH', 'P', 'Q', 'slide', 'right', 'right', 'F'],
        ['WXYZ', 'P', 'Q', 'slide', 'right', 'right', 'X'],
        ['KLMN', 'P', 'Q', 'slide', 'right', 'right', 'L'],
        ['ABCD', 'M', 'N', 'flip', 'CD', 'upward', 'C'],
        ['EFGH', 'M', 'N', 'flip', 'AB', 'downward', 'E'],
        ['MNOP', 'P', 'Q', 'flip', 'NO', 'right', 'N'],
        ['TUVW', 'P', 'Q', 'flip', 'UV', 'right', 'U'],
        ["PQRS","P","Q","flip","QR","right","R"], ["ABCD","P","Q","flip","BC","right","C"],
        ["EFGH","R","S","flip","EH","left","H"], ["WXYZ","M","N","flip","WZ","left","W"],
        ["KLMN","R","S","flip","KN","left","N"], ["PQRS","M","N","flip","RS","upward","S"],
        ["WXYZ","P","Q","flip","YZ","upward","Y"], ["KLMN","P","Q","flip","MN","upward","M"],
        ["ABCD","M","N","flip","AB","downward","A"], ["PQRS","R","S","flip","PQ","downward","Q"],
        ["ABCD","P","Q","flip","BC","right","A"], ["EFGH","P","Q","flip","FG","right","H"],
        ["WXYZ","M","N","flip","XY","right","W"], ["KLMN","P","Q","flip","LM","right","N"],
        ["PQRS","R","S","flip","PS","left","Q"], ["JKLM","M","N","flip","JM","left","L"],
        ["RSTU","P","Q","flip","TU","upward","R"], ["MNOP","R","S","flip","OP","upward","N"],
        ["TUVW","M","N","flip","TU","downward","W"], ["ABCD","R","S","flip","AB","downward","C"],
        ["PQRS","P","Q","slide","right","right","R"], ["JKLM","M","N","slide","right","right","J"],
        ["RSTU","R","S","slide","right","right","T"], ["ABCD","P","Q","slide","left","left","A"],
        ["EFGH","M","N","slide","left","left","G"], ["WXYZ","R","S","slide","left","left","Y"],
        ["KLMN","P","Q","slide","left","left","L"], ["ABCD","P","Q","slide","upward","upward","D"],
        ["EFGH","R","S","slide","upward","upward","F"], ["PQRS","M","N","slide","upward","upward","P"],
        ["WXYZ","P","Q","slide","downward","downward","X"],
        ["KLMN","M","N","slide","downward","downward","K"],
        ["MNOP","R","S","slide","downward","downward","O"], ["ABCD","P","Q","turn","B","clockwise","B"],
        ["EFGH","P","Q","turn","F","clockwise","E"], ["WXYZ","M","N","turn","X","clockwise","Z"],
        ["KLMN","R","S","turn","L","clockwise","L"], ["PQRS","P","Q","turn","Q","clockwise","P"],
        ["JKLM","M","N","turn","K","clockwise","M"], ["ABCD","R","S","turn","B","anti-clockwise","B"],
        ["EFGH","M","N","turn","F","anti-clockwise","G"],
        ["WXYZ","P","Q","turn","X","anti-clockwise","Y"],
        ["KLMN","P","Q","turn","L","anti-clockwise","K"],
        ["PQRS","R","S","turn","Q","anti-clockwise","Q"],
        ["RSTU","P","Q","turn","S","anti-clockwise","T"],
      ],
      render([ltrs, pLbl, qLbl, moveType, lineName, dir, corner]) {
        const [a, b, c, d] = ltrs.split('');
        const isFlip = moveType === 'flip';
        const isTurn = moveType === 'turn';
        const ansA = isFlip ? ['Reflection', 'Flip', 'Reflect'] : isTurn ? ['Rotation', 'Turn', 'Rotate'] : ['Translation', 'Slide', 'Translate'];
        let diag = '';
        if (isFlip && dir === 'right') {
          diag = `<svg viewBox="0 0 250 116" width="242" height="112" aria-label="Reflection diagram">
            <rect x="34" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <rect x="124" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="79" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
            <text x="169" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
            <text x="26" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${d}</text>
            <text x="120" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${c}</text>
            <text x="214" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${d}&prime;</text>
            <text x="26" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${a}</text>
            <text x="120" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${b}</text>
            <text x="214" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${a}&prime;</text>
          </svg>`;
        } else if (isFlip && dir === 'left') {
          diag = `<svg viewBox="0 0 250 116" width="242" height="112" aria-label="Reflection left diagram">
            <rect x="34" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <rect x="124" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="79" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
            <text x="169" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
            <text x="26" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${c}&prime;</text>
            <text x="120" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${d}</text>
            <text x="214" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${c}</text>
            <text x="26" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${b}&prime;</text>
            <text x="120" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${a}</text>
            <text x="214" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${b}</text>
          </svg>`;
        } else if (isFlip) {
          const topIsQ = dir === 'upward';
          diag = `<svg viewBox="0 0 180 132" width="174" height="128" aria-label="Vertical reflection diagram">
            <rect x="44" y="16" width="90" height="48" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <rect x="44" y="64" width="90" height="48" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="89" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${topIsQ ? qLbl : pLbl}</text>
            <text x="89" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${topIsQ ? pLbl : qLbl}</text>
            <text x="28" y="69" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? d : a}</text>
            <text x="140" y="69" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? c : b}</text>
            <text x="28" y="22" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? `${a}&prime;` : d}</text>
            <text x="28" y="116" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? a : `${d}&prime;`}</text>
          </svg>`;
        } else if (isTurn) {
          const isCW = dir === 'clockwise';
          diag = isCW
            ? `<svg viewBox="0 0 220 132" width="212" height="126" aria-label="Clockwise rotation diagram">
                <rect x="26" y="66" width="84" height="48" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <rect x="110" y="30" width="48" height="84" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
                <text x="68" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
                <text x="134" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
                <text x="16" y="122" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${a}</text>
                <text x="108" y="126" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${b}</text>
                <text x="16" y="64" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${d}</text>
                <text x="104" y="24" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${a}&prime;</text>
                <text x="162" y="32" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${d}&prime;</text>
                <text x="162" y="120" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${c}&prime;</text>
                <circle cx="110" cy="114" r="3.5" fill="#111"/>
              </svg>`
            : `<svg viewBox="0 0 220 132" width="212" height="126" aria-label="Anti-clockwise rotation diagram">
                <rect x="110" y="66" width="84" height="48" fill="#fff" stroke="#111" stroke-width="1.6"/>
                <rect x="62" y="30" width="48" height="84" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
                <text x="152" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
                <text x="86" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
                <text x="106" y="126" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${b}</text>
                <text x="196" y="122" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${c}</text>
                <text x="196" y="64" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${d}</text>
                <text x="48" y="32" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${d}&prime;</text>
                <text x="108" y="24" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${c}&prime;</text>
                <text x="48" y="120" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${a}&prime;</text>
                <circle cx="110" cy="114" r="3.5" fill="#111"/>
              </svg>`;
        } else if (dir === 'left') {
          diag = `<svg viewBox="0 0 250 116" width="242" height="112" aria-label="Slide left diagram">
            <rect x="34" y="24" width="90" height="68" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <rect x="124" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="79" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
            <text x="169" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
            <text x="26" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${d}&prime;</text>
            <text x="112" y="18" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${d}/${c}&prime;</text>
            <text x="214" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${c}</text>
            <text x="26" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${a}&prime;</text>
            <text x="112" y="108" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${a}/${b}&prime;</text>
            <text x="214" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${b}</text>
          </svg>`;
        } else if (dir === 'upward' || dir === 'downward') {
          const topIsQ = dir === 'upward';
          diag = `<svg viewBox="0 0 180 132" width="174" height="128" aria-label="Vertical slide diagram">
            <rect x="44" y="16" width="90" height="48" fill="${topIsQ ? '#f8fafc' : '#fff'}" stroke="#111" stroke-width="1.6"/>
            <rect x="44" y="64" width="90" height="48" fill="${topIsQ ? '#fff' : '#f8fafc'}" stroke="#111" stroke-width="1.6"/>
            <text x="89" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${topIsQ ? qLbl : pLbl}</text>
            <text x="89" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${topIsQ ? pLbl : qLbl}</text>
            <text x="22" y="22" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? `${d}&prime;` : d}</text>
            <text x="140" y="22" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? `${c}&prime;` : c}</text>
            <text x="16" y="69" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">${topIsQ ? `${d}/${a}&prime;` : `${a}/${d}&prime;`}</text>
            <text x="140" y="69" font-family="Times New Roman, serif" font-size="12.5" font-style="italic" font-weight="700">${topIsQ ? `${c}/${b}&prime;` : `${b}/${c}&prime;`}</text>
            <text x="22" y="116" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? a : `${a}&prime;`}</text>
            <text x="140" y="116" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${topIsQ ? b : `${b}&prime;`}</text>
          </svg>`;
        } else {
          diag = `<svg viewBox="0 0 250 116" width="242" height="112" aria-label="Slide diagram">
            <rect x="34" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <rect x="124" y="24" width="90" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="79" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${pLbl}</text>
            <text x="169" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">${qLbl}</text>
            <text x="26" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${d}</text>
            <text x="112" y="18" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${c}/${d}&prime;</text>
            <text x="214" y="18" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${c}&prime;</text>
            <text x="26" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${a}</text>
            <text x="112" y="108" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${b}/${a}&prime;</text>
            <text x="214" y="108" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">${b}&prime;</text>
          </svg>`;
        }
        const onMirror = lineName.includes(corner) || (lineName === 'AB' && corner === 'E');
        const descText = isFlip
          ? `The shape <i>${ltrs}</i> below is moved from its position at <i>${pLbl}</i> to the position at <i>${qLbl}</i> so that opposite corners reflect across side <i>${lineName}</i>.`
          : isTurn
          ? `The shape <i>${ltrs}</i> below is turned a quarter turn (90&deg;) ${dir} about Corner <i>${lineName}</i> from position <i>${pLbl}</i> to position <i>${qLbl}</i>.`
          : dir === 'right'
          ? `The shape <i>${ltrs}</i> below is moved from its position at <i>${pLbl}</i> to the position at <i>${qLbl}</i> so that Corner <i>${a}</i> moves to <i>${a}&prime;</i> (at <i>${b}</i>) and Corner <i>${b}</i> moves to <i>${b}&prime;</i>.`
          : `The shape <i>${ltrs}</i> below is shifted straight ${dir} without turning or flipping from position <i>${pLbl}</i> to position <i>${qLbl}</i>.`;
        const solB = isFlip
          ? `A <b>flip (reflection)</b> ${dir} across the mirror line (side) <b>${lineName}</b>.`
          : isTurn
          ? `A <b>quarter turn (90&deg; rotation)</b> ${dir} about Corner <b>${lineName}</b>.`
          : `A <b>slide (translation)</b> ${dir === 'right' ? 'to the right' : dir === 'left' ? 'to the left' : dir} by one shape-${dir === 'right' || dir === 'left' ? 'width' : 'height'}.`;
        const solC = isFlip
          ? (onMirror
              ? `Corner <b>${corner}</b> stays in the <b>same position</b> (does not move) because it lies on the line of reflection.`
              : `Corner <b>${corner}</b> reflects across line <b>${lineName}</b> to its mirror image position <b>${corner}&prime;</b> on the opposite side.`)
          : isTurn
          ? (corner === lineName
              ? `Corner <b>${corner}</b> stays <b>fixed</b> at the centre of rotation (does not move).`
              : `Corner <b>${corner}</b> rotates 90&deg; ${dir} about Corner <b>${lineName}</b> to position <b>${corner}&prime;</b>.`)
          : `Corner <b>${corner}</b> slides ${dir === 'right' ? 'horizontally to the right' : dir === 'left' ? 'horizontally to the left' : dir} to the new position <b>${corner}&prime;</b>.`;
        return {
          promptHtml: `<p class="q-text">${descText}<br>(a) What is the name of this movement? <i>(1 mark)</i><br>(b) Describe the movement in (a) FULLY. <i>(1 mark)</i><br>(c) Under the same movement in (a), describe what happens to Corner <i>${corner}</i>. <i>(1 mark)</i></p>`,
          diagramHtml: diag,
          answer: { a: ansA, b: null, c: null },
          solutionHtml: `<b>Answer:</b> (a) <b>${ansA[0]}</b> (or ${ansA[1]}). (b) ${solB} (c) ${solC}`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Two equally favoured pets' }, { key: 'b', label: '(b) Missing %', unit: '%' }],
      syllabusObj: [94, 180],
      variants: [
        [15, 10, 5, 25, 'rabbits', 'goats', 'parrots'],
        [20, 10, 5, 25, 'rabbits', 'goats', 'parrots'],
        [10, 15, 10, 25, 'rabbits', 'goats', 'parrots'],
        [15, 5, 10, 25, 'rabbits', 'goats', 'parrots'],
        [20, 5, 5, 25, 'rabbits', 'goats', 'parrots'],
        [10, 10, 15, 25, 'rabbits', 'goats', 'parrots'],
        [15, 15, 5, 25, 'rabbits', 'goats', 'parrots'],
        [10, 5, 10, 25, 'rabbits', 'goats', 'parrots'],
        [12, 8, 5, 25, 'turtles', 'goats', 'parrots'],
        [18, 7, 5, 25, 'hamsters', 'goats', 'parrots'],
        [14, 11, 5, 25, 'fish', 'goats', 'parrots'],
        [16, 9, 10, 25, 'rabbits', 'ducks', 'parrots'],
        [15, 10, 10, 25, 'rabbits', 'birds', 'turtles'],
        [20, 10, 10, 25, 'rabbits', 'fish', 'parrots'],
        [12, 13, 5, 25, 'rabbits', 'goats', 'ducks'],
        [18, 12, 5, 25, 'rabbits', 'goats', 'fish'],
        [6,5,7,25,"rabbits","ducks","turtles"], [6,9,14,25,"lizards","birds","turtles"],
        [6,13,8,25,"fish","birds","hamsters"], [6,16,18,25,"fish","ponies","hamsters"],
        [6,20,9,25,"turtles","ponies","fish"], [7,8,16,25,"lizards","ponies","turtles"],
        [7,12,9,25,"lizards","ducks","turtles"], [7,15,18,25,"fish","ducks","hamsters"],
        [7,19,11,25,"turtles","ducks","fish"], [8,6,17,25,"turtles","horses","fish"],
        [8,11,12,25,"lizards","horses","turtles"], [8,14,18,25,"guinea pigs","ponies","parrots"],
        [8,18,13,25,"fish","goats","hamsters"], [9,6,8,25,"turtles","goats","fish"],
        [9,10,14,25,"rabbits","ducks","turtles"], [9,14,7,25,"lizards","birds","turtles"],
        [9,18,6,25,"fish","birds","hamsters"], [10,5,15,25,"fish","ponies","hamsters"],
        [10,9,11,25,"turtles","ponies","fish"], [10,14,5,25,"lizards","ponies","turtles"],
        [10,17,16,25,"lizards","ducks","turtles"], [11,5,14,25,"fish","ducks","hamsters"],
        [11,9,7,25,"turtles","ducks","fish"], [11,13,16,25,"turtles","horses","fish"],
        [11,17,10,25,"lizards","horses","turtles"], [12,5,14,25,"guinea pigs","ponies","parrots"],
        [12,9,8,25,"fish","goats","hamsters"], [12,13,18,25,"turtles","goats","fish"],
        [12,17,15,25,"rabbits","ducks","turtles"], [13,6,10,25,"lizards","birds","turtles"],
        [13,10,6,25,"fish","birds","hamsters"], [13,14,15,25,"fish","ponies","hamsters"],
        [13,19,8,25,"turtles","ponies","fish"], [14,7,13,25,"lizards","ponies","turtles"],
        [14,11,8,25,"lizards","ducks","turtles"], [14,16,5,25,"fish","ducks","hamsters"],
        [15,5,6,25,"turtles","ducks","fish"], [15,8,11,25,"turtles","horses","fish"],
        [15,12,7,25,"lizards","horses","turtles"], [15,17,10,25,"guinea pigs","ponies","parrots"],
        [16,6,9,25,"fish","goats","hamsters"], [16,9,18,25,"turtles","goats","fish"],
        [16,14,8,25,"rabbits","ducks","turtles"], [16,20,8,25,"lizards","birds","turtles"],
        [17,8,11,25,"fish","birds","hamsters"],
      ],
      render([dogs, sheep, cats, eqPct, raPet, eqPet, missPet]) {
        const missPct = 100 - (dogs + sheep + 25 + cats + eqPct);
        const sectors = [
          { lbl: missPet, pct: missPct, showPct: false, ra: false },
          { lbl: eqPet, pct: eqPct, showPct: true, ra: false },
          { lbl: 'cats', pct: cats, showPct: true, ra: false },
          { lbl: raPet, pct: 25, showPct: false, ra: true },
          { lbl: 'sheep', pct: sheep, showPct: true, ra: false },
          { lbl: 'dogs', pct: dogs, showPct: true, ra: false },
        ];
        const cx = 92, cy = 92, r = 78;
        let ang = -90, paths = '', labels = '', raBox = '';
        sectors.forEach((sec) => {
          const sweep = (sec.pct / 100) * 360;
          const a1 = (ang * Math.PI) / 180, a2 = ((ang + sweep) * Math.PI) / 180;
          const mid = ((ang + sweep / 2) * Math.PI) / 180;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          paths += `<path d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${sweep > 180 ? 1 : 0},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          const lr = sec.pct <= 8 ? 58 : 48;
          const lx = cx + lr * Math.cos(mid), ly = cy + lr * Math.sin(mid);
          labels += `<text x="${lx.toFixed(1)}" y="${(ly - (sec.showPct ? 2 : -4)).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${sec.lbl}</text>`;
          if (sec.showPct) labels += `<text x="${lx.toFixed(1)}" y="${(ly + 11).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${sec.pct}%</text>`;
          if (sec.ra) {
            const u1x = Math.cos(a1), u1y = Math.sin(a1), u2x = Math.cos(a2), u2y = Math.sin(a2), d = 11;
            const p1 = `${(cx + d * u1x).toFixed(1)},${(cy + d * u1y).toFixed(1)}`;
            const p2 = `${(cx + d * (u1x + u2x)).toFixed(1)},${(cy + d * (u1y + u2y)).toFixed(1)}`;
            const p3 = `${(cx + d * u2x).toFixed(1)},${(cy + d * u2y).toFixed(1)}`;
            raBox = `<polyline points="${p1} ${p2} ${p3}" fill="none" stroke="#111" stroke-width="1.3"/>`;
          }
          ang += sweep;
        });
        const cap = (s) => s[0].toUpperCase() + s.slice(1);
        const acceptedPair = [
          `${cap(raPet)} and ${cap(eqPet)}`,
          `${cap(eqPet)} and ${cap(raPet)}`,
          `${raPet}, ${eqPet}`,
          `${eqPet}, ${raPet}`,
          `${raPet} & ${eqPet}`,
          `${eqPet} & ${raPet}`,
        ];
        return {
          promptHtml: `<p class="q-text">The pie chart below shows the favourite pets of the pupils in Standard 3.<br>(a) Which TWO pets are <b>EQUALLY</b> favoured? <i>(1 mark)</i><br>(b) What percentage of the pupils in Standard 3 favour <b>${missPet}</b>? <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 184 184" width="178" height="178" aria-label="Favourite pets pie chart">${paths}${raBox}${labels}</svg>`,
          answer: { a: acceptedPair, b: missPct },
          solutionHtml: `<b>Answer: (a) ${cap(raPet)} and ${cap(eqPet)}, (b) ${missPct}%</b> — The right angle (90&deg;) shows ${raPet} = 25%, equal to ${eqPet} (25%). ${cap(missPet)} = 100% &minus; (${dogs} + ${sheep} + 25 + ${cats} + ${eqPct})% = <b>${missPct}%</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46, 5 marks each) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'mangoes' },
        { key: 'b', label: '(b) Decimal fraction' },
        { key: 'c', label: '(c)', unit: 'avocados' },
      ],
      syllabusObj: [58, 72, 92, 95],
      variants: [
        [160, 3, 8, 20], [200, 3, 8, 25], [240, 3, 8, 15], [120, 1, 4, 30],
        [180, 1, 3, 25], [160, 1, 4, 35], [200, 2, 5, 15], [320, 3, 8, 20],
        [240, 5, 12, 25], [150, 2, 5, 30], [280, 3, 7, 25], [300, 2, 5, 20],
        [160, 5, 8, 15], [200, 7, 20, 30], [240, 1, 3, 40], [400, 3, 8, 25],
        [100,1,4,10], [100,2,5,45], [100,7,20,40], [120,1,4,35], [120,2,5,30], [120,5,12,25],
        [120,7,20,20], [120,5,8,15], [120,7,12,15], [150,1,5,10], [160,2,5,30], [160,7,20,25],
        [160,5,8,20], [180,2,5,35], [180,5,12,30], [180,7,20,25], [180,2,3,20], [180,4,9,10],
        [200,1,4,45], [200,2,5,40], [200,7,20,35], [200,5,8,30], [240,3,8,40], [240,1,3,35],
        [240,3,10,30], [240,1,5,25], [240,1,6,15], [250,2,5,30], [280,1,4,35], [280,2,5,30],
        [280,7,20,25], [280,3,7,20], [300,1,4,30], [300,1,3,25], [300,3,10,20], [300,1,5,15],
        [300,1,6,30], [320,1,4,35], [320,2,5,30], [320,7,20,25], [320,5,8,20], [360,3,8,30], [360,1,3,25],
        [360,3,10,20], [360,1,5,15],
      ],
      render([total, mNum, mDen, plumPct], S) {
        const mangoes = (total * mNum) / mDen;
        const plumDec = Number((plumPct / 100).toFixed(2));
        const plums = (total * plumPct) / 100;
        const avocados = total - mangoes - plums;
        return {
          promptHtml: `<p class="q-text">A fruit vendor has ${total} fruits in his stall. Of these, ${S.frac(mNum, mDen)} are mangoes and ${plumPct}% are plums. The remainder are avocados.<br>(a) How many mangoes does he have? <i>(1 mark)</i><br>(b) Express the number of fruits that are plums as a <b>DECIMAL</b> fraction. <i>(1 mark)</i><br>(c) Calculate the number of avocados in the stall. <i>(3 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: mangoes, b: plumDec, c: avocados },
          solutionHtml: `<b>Answer: (a) ${mangoes} mangoes, (b) ${plumDec}, (c) ${avocados} avocados</b> — (a) ${S.frac(mNum, mDen)} &times; ${total} = <b>${mangoes}</b>. (b) ${plumPct}% = ${plumPct}/100 = <b>${plumDec}</b>. (c) Plums = ${plumDec} &times; ${total} = ${plums}; Avocados = ${total} &minus; (${mangoes} + ${plums}) = <b>${avocados}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'pipes' }, { key: 'b', label: '(b)', unit: 'm' }],
      syllabusObj: [23, 25, 137],
      variants: [
        [9, 144, 7], [7, 96, 6], [8, 105, 8], [10, 135, 6],
        [6, 85, 5], [11, 160, 7], [9, 120, 8], [7, 114, 5],
        [8, 126, 6], [10, 108, 9], [6, 70, 8], [9, 168, 5],
        [11, 140, 6], [8, 98, 9], [7, 132, 4], [10, 162, 7],
        [5,32,10], [5,40,5], [5,48,7], [5,56,9], [5,64,4], [5,72,6], [5,80,8], [5,88,10], [5,96,5],
        [5,104,7], [6,40,4], [6,50,6], [6,60,8], [6,70,10], [6,80,5], [6,90,7], [6,100,9], [6,110,4],
        [6,120,6], [6,130,8], [7,48,5], [7,60,7], [7,72,9], [7,84,4], [7,108,8], [7,120,10], [7,132,5],
        [7,144,7], [7,156,9], [8,56,6], [8,70,8], [8,84,10], [8,98,5], [8,112,7], [8,126,9], [8,140,4],
        [8,154,6], [8,168,8], [8,182,10], [9,64,7], [9,80,9], [9,96,4], [9,112,6], [9,128,8], [9,144,10],
      ],
      render([posts, totalPipes, pipeLen]) {
        const spaces = posts - 1;
        const perSpace = totalPipes / spaces;
        const dist = perSpace * pipeLen;
        const step = 280 / spaces;
        let postsSvg = '', pipesSvg = '';
        for (let i = 0; i < posts; i++) {
          const x = 20 + i * step;
          postsSvg += `<line x1="${x.toFixed(1)}" y1="14" x2="${x.toFixed(1)}" y2="62" stroke="#111" stroke-width="1.6"/>
            <rect x="${(x - 4).toFixed(1)}" y="8" width="8" height="6" fill="#111"/>
            <line x1="${(x - 5).toFixed(1)}" y1="22" x2="${(x + 5).toFixed(1)}" y2="22" stroke="#111" stroke-width="1.2"/>`;
          if (i < spaces) {
            pipesSvg += `<line x1="${(x + 4).toFixed(1)}" y1="60" x2="${(x + step - 4).toFixed(1)}" y2="60" stroke="#111" stroke-width="2.4" stroke-dasharray="6,2"/>`;
          }
        }
        return {
          promptHtml: `<p class="q-text">${posts} light posts are evenly spaced along a highway. A total of ${totalPipes} plastic pipes of the same length are placed <b>EQUALLY</b> between the ${posts} posts.<br>(a) How many pipes are placed between the first and second posts? <i>(3 marks)</i><br>(b) Each pipe is ${pipeLen} m long. The pipes are connected end-to-end (just touching each other) between the posts. What is the distance between the first and second posts? <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 320 72" width="310" height="70" aria-label="${posts} light posts">${postsSvg}${pipesSvg}</svg>`,
          answer: { a: perSpace, b: dist },
          solutionHtml: `<b>Answer: (a) ${perSpace} pipes, (b) ${dist} m</b> — ${posts} posts create ${posts} &minus; 1 = ${spaces} equal spaces. (a) ${totalPipes} &divide; ${spaces} = <b>${perSpace} pipes</b>. (b) ${perSpace} &times; ${pipeLen} m = <b>${dist} m</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Discounted price', prefix: '$' },
        { key: 'b', label: '(b) VAT', prefix: '$' },
        { key: 'c', label: '(c) Final cost', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['refrigerator', 8400, 1, 3, '33 1/3%', 15], ['stove', 6000, 1, 3, '33 1/3%', 15],
        ['washing machine', 7200, 1, 4, '25%', 15], ['television', 4800, 1, 3, '33 1/3%', 15],
        ['dryer', 5400, 1, 3, '33 1/3%', 15], ['freezer', 9600, 1, 4, '25%', 15],
        ['dishwasher', 7500, 1, 5, '20%', 15], ['air conditioner', 6600, 1, 3, '33 1/3%', 15],
        ['microwave', 3600, 1, 3, '33 1/3%', 15], ['sofa set', 9000, 1, 3, '33 1/3%', 15],
        ['dining set', 8000, 1, 4, '25%', 15], ['computer', 6400, 1, 4, '25%', 15],
        ['refrigerator', 9600, 1, 3, '33 1/3%', 15], ['stove', 5000, 1, 5, '20%', 15],
        ['washing machine', 4500, 1, 3, '33 1/3%', 15], ['television', 7200, 1, 3, '33 1/3%', 15],
        ["refrigerator",2400,1,3,"33 1/3%",15], ["washing machine",2400,1,5,"20%",10],
        ["dryer",2700,1,3,"33 1/3%",12], ["dishwasher",2700,2,5,"40%",15],
        ["microwave",3000,1,4,"25%",10], ["dining set",3000,1,10,"10%",12],
        ["water heater",3000,2,5,"40%",15], ["stereo system",3300,1,5,"20%",10],
        ["espresso machine",3600,1,3,"33 1/3%",12], ["refrigerator",3600,1,5,"20%",15],
        ["washing machine",3900,1,5,"20%",10], ["dryer",4200,1,3,"33 1/3%",12],
        ["dishwasher",4200,1,5,"20%",15], ["microwave",4500,1,5,"20%",10],
        ["dining set",4800,1,3,"33 1/3%",12], ["water heater",4800,1,5,"20%",15],
        ["stereo system",5100,1,5,"20%",10], ["espresso machine",5400,1,3,"33 1/3%",12],
        ["refrigerator",5400,1,5,"20%",15], ["washing machine",5700,1,5,"20%",10],
        ["dryer",6000,1,3,"33 1/3%",12], ["dishwasher",6000,1,5,"20%",15],
        ["microwave",6000,3,10,"30%",10], ["dining set",6300,1,3,"33 1/3%",12],
        ["water heater",6300,2,5,"40%",15], ["stereo system",6600,1,4,"25%",10],
        ["espresso machine",6900,1,3,"33 1/3%",12], ["refrigerator",6900,2,5,"40%",15],
        ["washing machine",7200,1,4,"25%",10], ["dryer",7500,1,3,"33 1/3%",12],
        ["dishwasher",7500,2,5,"40%",15], ["microwave",7800,1,4,"25%",10],
        ["dining set",8100,1,3,"33 1/3%",12], ["water heater",8100,2,5,"40%",15],
        ["stereo system",8400,1,4,"25%",10], ["espresso machine",8700,1,3,"33 1/3%",12],
        ["refrigerator",8700,2,5,"40%",15], ["washing machine",9000,1,4,"25%",10],
        ["dryer",9000,1,10,"10%",12], ["dishwasher",9000,2,5,"40%",15], ["microwave",9300,1,5,"20%",10],
        ["dining set",9600,1,3,"33 1/3%",12], ["water heater",9600,1,5,"20%",15],
        ["stereo system",9900,1,5,"20%",10], ["espresso machine",10200,1,3,"33 1/3%",12],
      ],
      render([item, orig, dNum, dDen, dLabel, vatPct], S) {
        const disc = (orig * dNum) / dDen;
        const discPrice = orig - disc;
        const vat = (discPrice * vatPct) / 100;
        const finalCost = discPrice + vat;
        const prettyDisc = dLabel === '33 1/3%' ? `${S.mixed(33, 1, 3)}%` : dLabel;
        return {
          promptHtml: `<p class="q-text">An appliance store offers ${prettyDisc} discount on cash purchases. The original price on a ${item} is $${orig.toLocaleString()}.<br>(a) What is the discounted price on the ${item}? <i>(2 marks)</i><br>(b) VAT at ${vatPct}% is calculated on the discounted price. How much is the VAT? <i>(1 mark)</i><br>(c) What is the <b>FINAL</b> cost of the ${item} when purchased for cash? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: discPrice, b: vat, c: finalCost },
          solutionHtml: `<b>Answer: (a) $${discPrice.toLocaleString()}, (b) $${vat.toLocaleString()}, (c) $${finalCost.toLocaleString()}</b> — Discount = ${S.frac(dNum, dDen)} &times; $${orig} = $${disc}; Discounted price = $${orig} &minus; $${disc} = <b>$${discPrice}</b>; VAT = ${vatPct}% of $${discPrice} = <b>$${vat}</b>; Final = $${discPrice} + $${vat} = <b>$${finalCost}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'hours' },
        { key: 'b', label: '(b)', prefix: '$' },
        { key: 'c', label: '(c)', unit: 'hours' },
      ],
      syllabusObj: [25, 31, 97],
      variants: [
        ['Lance', 8, 10, 15, ['Monday', 'Wednesday', 'Friday', 'Saturday'], 3, 1, 400],
        ['Devon', 8, 12, 18, ['Monday', 'Tuesday', 'Thursday', 'Saturday'], 3, 1, 528],
        ['Maya', 6, 10, 15, ['Monday', 'Wednesday', 'Friday', 'Sunday'], 3, 1, 360],
        ['Ravi', 8, 15, 20, ['Tuesday', 'Thursday', 'Saturday', 'Sunday'], 2, 2, 680],
        ['Keisha', 8, 10, 16, ['Monday', 'Tuesday', 'Wednesday', 'Saturday'], 3, 1, 496],
        ['Priya', 7, 10, 15, ['Monday', 'Wednesday', 'Thursday', 'Sunday'], 3, 1, 420],
        ['Marcus', 8, 12, 15, ['Monday', 'Friday', 'Saturday', 'Sunday'], 2, 2, 528],
        ['Sasha', 8, 10, 20, ['Monday', 'Tuesday', 'Thursday', 'Friday', 'Saturday'], 4, 1, 560],
        ['Liam', 6, 12, 18, ['Tuesday', 'Wednesday', 'Friday', 'Saturday'], 3, 1, 432],
        ['Zara', 8, 14, 20, ['Monday', 'Wednesday', 'Friday', 'Sunday'], 3, 1, 656],
        ['Tariq', 8, 10, 15, ['Tuesday', 'Wednesday', 'Thursday', 'Saturday', 'Sunday'], 3, 2, 480],
        ['Nadia', 7, 12, 16, ['Monday', 'Thursday', 'Friday', 'Saturday'], 3, 1, 464],
        ['Caleb', 8, 15, 25, ['Monday', 'Wednesday', 'Saturday', 'Sunday'], 2, 2, 760],
        ['Asha', 6, 15, 20, ['Monday', 'Tuesday', 'Thursday', 'Sunday'], 3, 1, 510],
        ['Rishi', 8, 12, 20, ['Monday', 'Tuesday', 'Friday', 'Saturday'], 3, 1, 608],
        ['Elena', 8, 10, 18, ['Wednesday', 'Thursday', 'Friday', 'Sunday'], 3, 1, 528],
        ["Caleb",6,10,15,["Monday","Tuesday","Thursday","Saturday"],3,1,280],
        ["Camille",7,10,16,["Monday","Wednesday","Friday","Saturday","Sunday"],3,2,364],
        ["Chloe",8,10,18,["Tuesday","Wednesday","Friday","Sunday"],3,1,468],
        ["Darius",9,10,20,["Monday","Thursday","Friday","Saturday"],3,1,580],
        ["Devon",6,12,15,["Tuesday","Thursday","Saturday","Sunday"],2,2,492],
        ["Dylan",7,12,18,["Monday","Friday","Sunday"],2,1,612],
        ["Elena",8,12,20,["Monday","Tuesday","Wednesday","Friday","Saturday"],4,1,440],
        ["Elijah",9,14,20,["Monday","Tuesday","Thursday","Friday","Saturday","Sunday"],4,2,556],
        ["Faith",6,14,21,["Wednesday","Thursday","Friday","Sunday"],3,1,504],
        ["Gabriel",7,15,20,["Monday","Tuesday","Thursday","Saturday"],3,1,610],
        ["Hannah",8,15,25,["Monday","Wednesday","Friday","Saturday","Sunday"],3,2,790],
        ["Isaiah",9,16,24,["Tuesday","Wednesday","Friday","Sunday"],3,1,912],
        ["Jada",6,18,25,["Monday","Thursday","Friday","Saturday"],3,1,480],
        ["Jaden",7,20,30,["Tuesday","Thursday","Saturday","Sunday"],2,2,700],
        ["Jamal",8,10,15,["Monday","Friday","Sunday"],2,1,420],
        ["Jasmine",9,10,16,["Monday","Tuesday","Wednesday","Friday","Saturday"],4,1,508],
        ["Jayden",6,10,18,["Monday","Tuesday","Thursday","Friday","Saturday","Sunday"],4,2,476],
        ["Joel",7,10,20,["Wednesday","Thursday","Friday","Sunday"],3,1,580],
        ["Joshua",8,12,15,["Monday","Tuesday","Thursday","Saturday"],3,1,360],
        ["Kadeem",9,12,18,["Monday","Wednesday","Friday","Saturday","Sunday"],3,2,492],
        ["Kaila",6,12,20,["Tuesday","Wednesday","Friday","Sunday"],3,1,456],
        ["Kayla",7,14,20,["Monday","Thursday","Friday","Saturday"],3,1,588],
        ["Keisha",8,14,21,["Tuesday","Thursday","Saturday","Sunday"],2,2,700],
        ["Kevon",9,15,20,["Monday","Friday","Sunday"],2,1,810],
        ["Khloe",6,15,25,["Monday","Tuesday","Wednesday","Friday","Saturday"],4,1,450],
        ["Kieran",7,16,24,["Monday","Tuesday","Thursday","Friday","Saturday","Sunday"],4,2,560],
        ["Kyle",8,18,25,["Wednesday","Thursday","Friday","Sunday"],3,1,724],
        ["Leah",9,20,30,["Monday","Tuesday","Thursday","Saturday"],3,1,980],
        ["Liam",6,10,15,["Monday","Wednesday","Friday","Saturday","Sunday"],3,2,440],
        ["Lucas",7,10,16,["Tuesday","Wednesday","Friday","Sunday"],3,1,524],
        ["Malik",8,10,18,["Monday","Thursday","Friday","Saturday"],3,1,388],
        ["Marcus",9,10,20,["Tuesday","Thursday","Saturday","Sunday"],2,2,500],
        ["Maya",6,12,15,["Monday","Friday","Sunday"],2,1,396],
        ["Megan",7,12,18,["Monday","Tuesday","Wednesday","Friday","Saturday"],4,1,516],
        ["Mikayla",8,12,20,["Monday","Tuesday","Thursday","Friday","Saturday","Sunday"],4,2,632],
        ["Nadia",9,14,20,["Wednesday","Thursday","Friday","Sunday"],3,1,780],
        ["Naomi",6,14,21,["Monday","Tuesday","Thursday","Saturday"],3,1,392],
        ["Nathan",7,15,20,["Monday","Wednesday","Friday","Saturday","Sunday"],3,2,490],
        ["Nia",8,15,25,["Tuesday","Wednesday","Friday","Sunday"],3,1,670],
        ["Noah",9,16,24,["Monday","Thursday","Friday","Saturday"],3,1,784],
        ["Omari",6,18,25,["Tuesday","Thursday","Saturday","Sunday"],2,2,768],
        ["Priya",7,20,30,["Monday","Friday","Sunday"],2,1,1020],
        ["Rachel",8,10,15,["Monday","Tuesday","Wednesday","Friday","Saturday"],4,1,340],
        ["Ravi",9,10,16,["Monday","Tuesday","Thursday","Friday","Saturday","Sunday"],4,2,428],
        ["Rishi",6,10,18,["Wednesday","Thursday","Friday","Sunday"],3,1,396],
      ],
      render([name, hrsDay, wkRate, weRate, dayList, wkDays, weDays, lastWage]) {
        const totHrs = (wkDays + weDays) * hrsDay;
        const wage = wkDays * hrsDay * wkRate + weDays * hrsDay * weRate;
        const wePay2 = 2 * hrsDay * weRate;
        const remWkHrs = (lastWage - wePay2) / wkRate;
        const daysText = dayList.slice(0, -1).join(', ') + ' and ' + dayList[dayList.length - 1];
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s weekly wage is calculated using the rates in the table below. ${name} works for ${hrsDay} hours daily.</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Wage Rates</th></tr>
              <tr><td>$${wkRate} per hour during the week (Monday to Friday)</td></tr>
              <tr><td>$${weRate} per hour for weekends (Saturday and Sunday)</td></tr>
            </table>
            <p class="q-text">(a) During one week, ${name} worked on ${daysText}. How many hours did ${name} work in that week? <i>(1 mark)</i><br>(b) Using the rates in the table above, calculate ${name}&rsquo;s wage for that week. <i>(2 marks)</i><br>(c) ${name}&rsquo;s wage last week was $${lastWage}. ${name} worked on Saturday and Sunday. How many <b>HOURS</b> did ${name} work from Monday to Friday? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: totHrs, b: wage, c: remWkHrs },
          solutionHtml: `<b>Answer: (a) ${totHrs} hours, (b) $${wage}, (c) ${remWkHrs} hours</b> — (a) ${wkDays + weDays} days &times; ${hrsDay} h = <b>${totHrs} h</b>. (b) (${wkDays * hrsDay}&times;$${wkRate}) + (${weDays * hrsDay}&times;$${weRate}) = <b>$${wage}</b>. (c) Weekend = 2&times;${hrsDay}&times;$${weRate} = $${wePay2}; Weekday pay = $${lastWage} &minus; $${wePay2} = $${lastWage - wePay2}; Hours = ${lastWage - wePay2} &divide; ${wkRate} = <b>${remWkHrs} hours</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle', unit: '°' },
        { key: 'b', label: '(b) Full description (self-check)' },
        { key: 'c', label: '(c) Position of M (self-check)' },
      ],
      syllabusObj: [126, 127, 130],
      variants: [
        ['Raj', 'A', 'B', 'anti-clockwise', 90, 'B', 'D', 'C', 225, 'clockwise'],
        ['Maya', 'A', 'D', 'clockwise', 90, 'A', 'C', 'D', 225, 'clockwise'],
        ['Devon', 'B', 'C', 'anti-clockwise', 90, 'C', 'A', 'A', 225, 'clockwise'],
        ['Priya', 'C', 'D', 'anti-clockwise', 90, 'D', 'B', 'B', 225, 'clockwise'],
        ['Liam', 'A', 'C', 'clockwise', 180, 'B', 'D', 'C', 135, 'clockwise'],
        ['Zara', 'D', 'B', 'anti-clockwise', 180, 'A', 'C', 'D', 135, 'clockwise'],
        ['Ravi', 'A', 'D', 'anti-clockwise', 270, 'B', 'D', 'C', 135, 'anti-clockwise'],
        ['Keisha', 'B', 'A', 'anti-clockwise', 270, 'C', 'A', 'A', 135, 'clockwise'],
        ['Marcus', 'C', 'B', 'anti-clockwise', 270, 'D', 'B', 'B', 135, 'clockwise'],
        ['Sasha', 'D', 'C', 'anti-clockwise', 270, 'A', 'C', 'C', 315, 'clockwise'],
        ['Caleb', 'A', 'B', 'clockwise', 270, 'B', 'D', 'D', 225, 'anti-clockwise'],
        ['Nadia', 'B', 'C', 'clockwise', 270, 'C', 'A', 'A', 225, 'anti-clockwise'],
        ['Asha', 'C', 'D', 'clockwise', 270, 'D', 'B', 'B', 225, 'anti-clockwise'],
        ['Rishi', 'D', 'A', 'clockwise', 270, 'A', 'C', 'C', 45, 'clockwise'],
        ['Elena', 'B', 'D', 'clockwise', 180, 'A', 'C', 'D', 315, 'clockwise'],
        ['Jaden', 'C', 'A', 'anti-clockwise', 180, 'D', 'B', 'A', 45, 'anti-clockwise'],
        ["Darius","A","B","clockwise",270,"C","A","C",45,"anti-clockwise"],
        ["Devon","B","D","anti-clockwise",180,"B","D","D",315,"clockwise"],
        ["Dylan","C","B","clockwise",90,"D","B","A",225,"anti-clockwise"],
        ["Elena","D","A","anti-clockwise",90,"A","C","B",135,"clockwise"],
        ["Elijah","A","C","clockwise",180,"C","A","C",45,"anti-clockwise"],
        ["Faith","B","A","anti-clockwise",270,"B","D","D",315,"clockwise"],
        ["Gabriel","C","D","clockwise",270,"D","B","A",225,"anti-clockwise"],
        ["Hannah","D","B","anti-clockwise",180,"A","C","B",135,"clockwise"],
        ["Isaiah","A","D","clockwise",90,"C","A","C",45,"anti-clockwise"],
        ["Jada","B","C","anti-clockwise",90,"B","D","D",315,"clockwise"],
        ["Jaden","C","A","clockwise",180,"D","B","A",225,"anti-clockwise"],
        ["Jamal","D","C","anti-clockwise",270,"A","C","B",135,"clockwise"],
        ["Jasmine","A","B","clockwise",270,"C","A","C",45,"anti-clockwise"],
        ["Jayden","B","D","anti-clockwise",180,"B","D","D",315,"clockwise"],
        ["Joel","C","B","clockwise",90,"D","B","A",225,"anti-clockwise"],
        ["Joshua","D","A","anti-clockwise",90,"A","C","B",135,"clockwise"],
        ["Kadeem","A","C","clockwise",180,"C","A","C",45,"anti-clockwise"],
        ["Kaila","B","A","anti-clockwise",270,"B","D","D",315,"clockwise"],
        ["Kayla","C","D","clockwise",270,"D","B","A",225,"anti-clockwise"],
        ["Keisha","D","B","anti-clockwise",180,"A","C","B",135,"clockwise"],
        ["Kevon","A","D","clockwise",90,"C","A","C",45,"anti-clockwise"],
        ["Khloe","B","C","anti-clockwise",90,"B","D","D",315,"clockwise"],
        ["Kieran","C","A","clockwise",180,"D","B","A",225,"anti-clockwise"],
        ["Kyle","D","C","anti-clockwise",270,"A","C","B",135,"clockwise"],
        ["Leah","A","B","clockwise",270,"C","A","C",45,"anti-clockwise"],
        ["Liam","B","D","anti-clockwise",180,"B","D","D",315,"clockwise"],
        ["Lucas","C","B","clockwise",90,"D","B","A",225,"anti-clockwise"],
        ["Malik","D","A","anti-clockwise",90,"A","C","B",135,"clockwise"],
        ["Marcus","A","C","clockwise",180,"C","A","C",45,"anti-clockwise"],
        ["Maya","B","A","anti-clockwise",270,"B","D","D",315,"clockwise"],
        ["Megan","C","D","clockwise",270,"D","B","A",225,"anti-clockwise"],
        ["Mikayla","D","B","anti-clockwise",180,"A","C","B",135,"clockwise"],
        ["Nadia","A","D","clockwise",90,"C","A","C",45,"anti-clockwise"],
        ["Naomi","B","C","anti-clockwise",90,"B","D","D",315,"clockwise"],
        ["Nathan","C","A","clockwise",180,"D","B","A",225,"anti-clockwise"],
        ["Nia","D","C","anti-clockwise",270,"A","C","B",135,"clockwise"],
        ["Noah","A","B","clockwise",270,"C","A","C",45,"anti-clockwise"],
        ["Omari","B","D","anti-clockwise",180,"B","D","D",315,"clockwise"],
        ["Priya","C","B","clockwise",90,"D","B","A",225,"anti-clockwise"],
        ["Rachel","D","A","anti-clockwise",90,"A","C","B",135,"clockwise"],
        ["Ravi","A","C","clockwise",180,"C","A","C",45,"anti-clockwise"],
        ["Rishi","B","A","anti-clockwise",270,"B","D","D",315,"clockwise"],
        ["Ryan","C","D","clockwise",270,"D","B","A",225,"anti-clockwise"],
        ["Samira","D","B","anti-clockwise",180,"A","C","B",135,"clockwise"],
        ["Sasha","A","D","clockwise",90,"C","A","C",45,"anti-clockwise"],
      ],
      render([name, aFrom, aTo, aDir, ansA, bFrom, bTo, cFrom, cDeg, cDir]) {
        // Positions in standard screen degrees (0=right/C, 90=bottom/B, 180=left/A, 270=top/D)
        const posDeg = { C: 0, B: 90, A: 180, D: 270 };
        const mDeg = ((posDeg[cFrom] + (cDir === 'clockwise' ? cDeg : -cDeg)) % 360 + 360) % 360;
        const mRad = (mDeg * Math.PI) / 180;
        const mx = 78 + 56 * Math.cos(mRad), my = 78 + 56 * Math.sin(mRad);
        const betweenMap = { 45: 'B and C', 135: 'A and B', 225: 'A and D', 315: 'C and D' };
        const mDesc = betweenMap[mDeg] || `${mDeg}°`;
        const spinnerBase = `<circle cx="78" cy="78" r="56" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="22" y1="78" x2="134" y2="78" stroke="#111" stroke-width="1.3"/>
          <line x1="78" y1="22" x2="78" y2="134" stroke="#111" stroke-width="1.3"/>
          <rect x="68" y="68" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
          <circle cx="22" cy="78" r="3" fill="#111"/><text x="10" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <circle cx="78" cy="134" r="3" fill="#111"/><text x="74" y="149" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <circle cx="134" cy="78" r="3" fill="#111"/><text x="140" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <circle cx="78" cy="22" r="3" fill="#111"/><text x="74" y="15" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="83" y="73" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">O</text>`;
        return {
          promptHtml: `<p class="q-text">Four points, <i>A</i>, <i>B</i>, <i>C</i>, <i>D</i>, are equally spaced around the edge of a circular spinner and connected to the centre <i>O</i> as shown below.<br>(a) ${name} turns the spinner so that <i>${aFrom}</i> moves in a(n) ${aDir} direction to the position of <i>${aTo}</i>. What was the size of the angle through which the spinner moved? <i>(1 mark)</i><br>(b) Describe <b>FULLY</b> how ${name} can turn the spinner so that <i>${bFrom}</i> moves to the position of <i>${bTo}</i>. <i>(2 marks)</i><br>(c) ${name} turned the spinner so that <i>${cFrom}</i> moves ${cDeg}&deg; in a(n) ${cDir} direction to a point <i>M</i>. Where is point <i>M</i> located on the circle? <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 156 156" width="152" height="152" aria-label="Circular spinner">${spinnerBase}</svg>`,
          answer: { a: ansA, b: null, c: null },
          solutionHtml: `<b>Answer:</b> (a) <b>${ansA}&deg;</b>. (b) Turn the spinner through a <b>half turn (180&deg;)</b> either clockwise or anti-clockwise. (c) Point <b><i>M</i></b> lies halfway between <b>${mDesc}</b>.<div style="margin-top:6px;"><svg viewBox="0 0 156 156" width="136" height="136">${spinnerBase}<line x1="78" y1="78" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5" fill="#dc2626"/><text x="${(78 + 68 * Math.cos(mRad)).toFixed(1)}" y="${(78 + 68 * Math.sin(mRad) + 4).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="700" fill="#dc2626">M</text></svg></div>`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'pupils' },
        { key: 'b', label: '(b)', unit: '%' },
        { key: 'c', label: '(c)', unit: 'pupils' },
        { key: 'd', label: '(d) Draw English bar (self-check)' },
      ],
      syllabusObj: [90, 179, 180],
      variants: [
        [30, 7, 3, 4, 10], [25, 8, 5, 3, 5], [20, 6, 4, 3, 4], [40, 11, 8, 6, 9],
        [30, 9, 6, 5, 6], [25, 9, 5, 4, 3], [20, 7, 2, 4, 3], [40, 12, 4, 7, 10],
        [30, 8, 3, 5, 9], [25, 7, 5, 4, 6], [20, 5, 4, 2, 6], [40, 10, 6, 8, 9],
        [30, 10, 6, 3, 7], [25, 8, 2.5 === 0 ? 1 : 5, 5, 4], [20, 8, 2, 3, 4], [30, 9, 3, 6, 7],
        [20,3,2,2,3], [20,7,2,3,5], [25,3,2,3,5], [25,4,2,6,7], [25,6,2,3,11], [25,8,2,5,7], [25,4,3,3,4],
        [25,6,3,2,4], [25,8,3,7,4], [25,6,4,2,6], [25,10,4,5,3], [25,7,6,4,5], [30,4,3,9,10],
        [30,6,3,3,9], [30,7,3,6,5], [30,9,3,2,7], [30,10,3,8,6], [30,13,3,5,4], [30,8,6,2,10],
        [30,11,6,2,7], [40,6,2,7,11], [40,9,2,8,10], [40,11,2,7,12], [40,13,2,3,9], [40,14,2,6,11],
        [40,15,2,9,4], [40,7,4,8,11], [40,9,4,8,4], [40,11,4,3,10], [40,12,4,6,12], [40,13,4,9,5],
        [40,15,4,3,4], [40,7,6,8,8], [40,9,6,4,7], [40,10,6,7,6], [40,11,6,9,9], [40,13,6,3,8],
        [40,14,6,6,4], [40,9,8,2,9], [40,10,8,5,4], [40,11,8,7,7], [40,13,8,2,8], [40,14,8,6,8],
        [40,11,10,5,5], [40,13,10,2,10],
      ],
      render([total, ss, ma, sc, ar]) {
        const eng = total - (ss + ma + sc + ar);
        const diff = ss - ma;
        const maPct = Math.round((ma / total) * 100);
        const yMax = Math.max(12, ss, ma, sc, ar, eng) + (Math.max(12, ss, ma, sc, ar, eng) % 2);
        const drawBar = (showEng) => {
          const ox = 54, oy = 18, gw = 260, gh = 156;
          let grid = '';
          const step = yMax > 12 ? 2 : 1;
          for (let v = 0; v <= yMax; v += step) {
            const y = oy + gh - (v / yMax) * gh;
            grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#bbb" stroke-width="0.8"/>`;
            grid += `<text x="${ox - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
          }
          const items = [['Social<br>Studies', ss, false], ['Maths', ma, false], ['Science', sc, false], ['English', showEng ? eng : 0, true], ['Art', ar, false]];
          const slot = gw / 5, bw = 28;
          let bars = '';
          items.forEach(([lbl, val, isEng], i) => {
            const x = ox + i * slot + (slot - bw) / 2;
            const h = (val / yMax) * gh;
            const y = oy + gh - h;
            if (val > 0) {
              bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${isEng ? '#86efac' : '#cbd5e1'}" stroke="${isEng ? '#16a34a' : '#111'}" stroke-width="1.4"/>`;
            }
            const lines = lbl.split('<br>');
            bars += lines.map((ln, li) => `<text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 14 + li * 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${ln}</text>`).join('');
          });
          return `<svg viewBox="0 0 340 218" width="332" height="212" aria-label="Favourite subjects bar graph">
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            ${bars}
            <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Number of Pupils</text>
            <text x="${ox + gw / 2}" y="${oy + gh + 40}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Subjects</text>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">The incomplete bar graph below shows the favourite subjects of the <b>${total} pupils</b> in a Standard 5 class.<br>(a) How many <b>more</b> pupils favour Social Studies than Maths? <i>(1 mark)</i><br>(b) What percentage of the class chose Maths as their favourite subject? <i>(1 mark)</i><br>(c) How many pupils chose English as their favourite subject? <i>(2 marks)</i><br>(d) Complete the graph by drawing the bar for English (check against worked solution). <i>(1 mark)</i></p>`,
          diagramHtml: drawBar(false),
          answer: { a: diff, b: maPct, c: eng, d: null },
          solutionHtml: `<b>Answer: (a) ${diff} pupils, (b) ${maPct}%, (c) ${eng} pupils</b> — (a) ${ss} &minus; ${ma} = <b>${diff}</b>. (b) (${ma}/${total}) &times; 100% = <b>${maPct}%</b>. (c) ${total} &minus; (${ss} + ${ma} + ${sc} + ${ar}) = <b>${eng}</b>. (d) Draw the English bar to height <b>${eng}</b>:<div style="margin-top:6px;">${drawBar(true)}</div>`,
        };
      },
    },
  ],
};
