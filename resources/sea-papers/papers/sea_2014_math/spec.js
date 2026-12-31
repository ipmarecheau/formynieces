/**
 * ============================================================================
 * T&T SEA 2014 Mathematics (04234011/T&T SEA 2014) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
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
      ],
      render([mode, targetN]) {
        const count = (k) => (mode === 'sq' ? k * k : k * (k + 1));
        const ord = (n) => `${n}<sup>${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}</sup>`;
        const miniGrid = (rows, cols) => {
          const s = 9, w = cols * s + 2, h = rows * s + 2;
          let cells = '';
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              cells += `<rect x="${1 + c * s}" y="${1 + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1"/>`;
            }
          }
          return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="vertical-align:bottom;">${cells}</svg>`;
        };
        const cols = [1, 2, 3, 4];
        const ans = count(targetN);
        return {
          promptHtml: `<p class="q-text">The first four shapes in a pattern are shown below. EACH shape is made from squares of the same size.</p>
            <table class="exam-table" style="width:92%;">
              <tr><th>Shape</th>${cols.map((k) => `<th>${ord(k)}</th>`).join('')}</tr>
              <tr><th>Pattern</th>${cols.map((k) => `<td style="vertical-align:bottom;padding:6px;">${miniGrid(k, mode === 'sq' ? k : k + 1)}</td>`).join('')}</tr>
              <tr><th>Number of Squares</th>${cols.map((k) => `<td><b>${count(k)}</b></td>`).join('')}</tr>
            </table>
            <p class="q-text">How many squares would form the ${ord(targetN)} shape?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} squares</b> — Pattern rule: ${mode === 'sq' ? `n &times; n = ${targetN} &times; ${targetN}` : `n &times; (n + 1) = ${targetN} &times; ${targetN + 1}`} = <b>${ans} squares</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [158],
      variants: [
        [1], [2], [1.5], [0.5], [2.5], [3], [0.25], [0.75],
        [4], [3.5], [1.2], [0.8], [5], [1.25], [2.4], [0.6],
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
            <path d="M${ox + 4},16 C${ox + 28},12 ${(ox + endX) / 2},16 ${endX.toFixed(1)},28 C${endX.toFixed(1)},32 ${(ox + endX) / 2},40 ${ox + 4},38 C${ox - 1},34 ${ox - 1},20 ${ox + 4},16 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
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
      ],
      render([type, desc, pts, ticks, isRight]) {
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
        const raX = pts.startsWith('142') ? 130 : pts.startsWith('30') ? 30 : pts.startsWith('34') ? 34 : 28;
        const raHtml = isRight ? `<rect x="${raX}" y="80" width="12" height="12" fill="none" stroke="#111" stroke-width="1.3"/>` : '';
        return {
          promptHtml: `<p class="q-text">The triangle shown below has ${desc}. What type of triangle is it?</p>`,
          diagramHtml: `<svg viewBox="0 0 170 108" width="166" height="104" aria-label="Triangle">
            <polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${tickHtml}${raHtml}
          </svg>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${accepted[0]} triangle</b> — A triangle with ${desc} is an/a <b>${accepted[0]} triangle</b>.`,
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
      ],
      render([solid, kind, tip]) {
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
      ],
      render([startNum, turnName, dir]) {
        const steps = turnName === 'quarter' ? 2 : turnName === 'half' ? 4 : 6;
        const delta = dir === 'CLOCKWISE' ? steps : -steps;
        const ans = ((startNum + delta) % 8 + 8) % 8;
        const cx = 76, cy = 76, r = 62;
        let lines = '', labels = '';
        for (let i = 0; i < 8; i++) {
          const a = (i * 45 - 90) * Math.PI / 180;
          lines += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#666" stroke-width="1" stroke-dasharray="4,3"/>`;
          labels += `<text x="${(cx + (r - 12) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 12) * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${i}</text>`;
        }
        const aS = (startNum * 45 - 90) * Math.PI / 180;
        const ax = cx + 38 * Math.cos(aS), ay = cy + 38 * Math.sin(aS);
        return {
          promptHtml: `<p class="q-text">Sunil changes the position of the arrow on the circular dial shown below. He makes a <b>${turnName} turn ${dir}</b>. At which number is the arrow now pointing?</p>`,
          diagramHtml: `<svg viewBox="0 0 152 152" width="146" height="146" aria-label="Circular dial">
            <defs><marker id="dl-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${lines}${labels}
            <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#111" stroke-width="2.6" marker-end="url(#dl-a)"/>
            <circle cx="${cx}" cy="${cy}" r="4" fill="#111"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — On an 8-number dial, a ${turnName} turn = ${steps} spaces. Moving ${steps} spaces ${dir.toLowerCase()} from ${startNum} lands on <b>${ans}</b>.`,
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
      ],
      render([label, kind, planes, solids]) {
        let svgBody = '';
        if (['house', 'shed', 'barn', 'hall', 'greenhouse', 'birdhouse'].includes(kind)) {
          svgBody = `<polygon points="32,48 64,22 96,48 96,94 32,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="64,22 148,10 176,34 96,48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="96,48 176,34 176,78 96,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="32" y1="48" x2="96" y2="48" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
            ${kind === 'birdhouse'
              ? '<circle cx="64" cy="68" r="9" fill="#fff" stroke="#111" stroke-width="1.4"/>'
              : '<rect x="38" y="64" width="12" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="58" y="66" width="12" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="76" y="66" width="12" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="108" y="60" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="132" y="55" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="156" y="50" width="14" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>'}`;
        } else if (['silo', 'tower', 'lighthouse', 'rocket'].includes(kind)) {
          svgBody = `<polygon points="64,46 98,12 132,46" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <rect x="64" y="46" width="68" height="50" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="98" cy="46" rx="34" ry="8" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M64,96 A34,8 0 0,0 132,96" fill="none" stroke="#111" stroke-width="1.5"/>
            <rect x="90" y="62" width="16" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        } else if (['obelisk', 'gazebo', 'spire'].includes(kind)) {
          svgBody = `<polygon points="62,48 98,12 134,48" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="134,48 98,12 156,36" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>
            <rect x="62" y="48" width="72" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="134,48 156,36 156,82 134,96" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'tent') {
          svgBody = `<polygon points="34,90 74,26 114,90" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <polygon points="74,26 156,18 188,76 114,90" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>`;
        } else {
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
      ],
      render([desc, kind, faces, netDesc]) {
        let solidSvg = '', netSvg = '';
        if (kind.startsWith('cyl')) {
          const w = kind === 'cylWide' ? 74 : 44, h = kind === 'cylWide' ? 42 : 84, rx = w / 2, x = 75 - rx;
          solidSvg = `<rect x="${x}" y="20" width="${w}" height="${h}" fill="#fff" stroke="none"/>
            <line x1="${x}" y1="20" x2="${x}" y2="${20 + h}" stroke="#111" stroke-width="1.6"/>
            <line x1="${x + w}" y1="20" x2="${x + w}" y2="${20 + h}" stroke="#111" stroke-width="1.6"/>
            <ellipse cx="75" cy="20" rx="${rx}" ry="8" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
            <path d="M${x},${20 + h} A${rx},8 0 0,0 ${x + w},${20 + h}" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M${x},${20 + h} A${rx},8 0 0,1 ${x + w},${20 + h}" fill="none" stroke="#666" stroke-width="1.1" stroke-dasharray="3,3"/>`;
          netSvg = `<rect x="44" y="34" width="66" height="34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            ${kind !== 'cylTube' ? '<circle cx="77" cy="84" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' : ''}
            ${kind !== 'cylOpen' && kind !== 'cylTube' ? '<circle cx="77" cy="18" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>' : ''}`;
        } else if (kind.startsWith('cube') || kind.startsWith('cuboid')) {
          const w = kind.startsWith('cube') ? 54 : 72, h = kind === 'cuboidFlat' ? 32 : 54;
          solidSvg = `<polygon points="34,36 ${34 + w},36 ${56 + w},18 56,18" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <rect x="34" y="36" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${34 + w},36 ${56 + w},18 ${56 + w},${18 + h} ${34 + w},${36 + h}" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="64" y="10" width="24" height="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="64" y="30" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="64" y="54" width="24" height="20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            ${faces === 6 ? '<rect x="64" y="74" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>' : ''}
            <rect x="40" y="30" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="88" y="30" width="24" height="24" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (kind === 'triPrism') {
          solidSvg = `<polygon points="30,88 60,30 90,88" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="60,30 120,20 144,74 90,88" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="52" y="16" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="52" y="38" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="52" y="60" width="48" height="22" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="52,38 26,49 52,60" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="100,38 126,49 100,60" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (kind === 'sqPyr' || kind === 'triPyr') {
          solidSvg = `<polygon points="75,16 32,86 102,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,16 102,94 126,72" fill="#f1f5f9" stroke="#111" stroke-width="1.5"/>`;
          netSvg = kind === 'sqPyr'
            ? `<rect x="60" y="36" width="30" height="30" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="60,36 75,10 90,36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="60,66 75,92 90,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="60,36 34,51 60,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="90,36 116,51 90,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`
            : `<polygon points="75,18 48,66 102,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="48,66 21,18 75,18" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="102,66 129,18 75,18" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
               <polygon points="48,66 102,66 75,98" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (kind === 'cone') {
          solidSvg = `<polygon points="75,14 40,86 110,86" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="75" cy="86" rx="35" ry="9" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<path d="M75,12 L42,60 A44,44 0 0,0 108,60 Z" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
            <circle cx="75" cy="82" r="14" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>`;
        } else {
          solidSvg = `<polygon points="48,22 75,12 102,22 96,38 54,38" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <rect x="54" y="38" width="42" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="48" y1="22" x2="48" y2="76" stroke="#111" stroke-width="1.5"/>
            <line x1="102" y1="22" x2="102" y2="76" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="20" y="36" width="110" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.4"/>
            <text x="75" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">${faces - 2} rectangles + 2 bases</text>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows a <b>${desc}</b>.<br>(a) How many faces does the package have? <i>(1 mark)</i><br>(b) Draw the net of the package (self-check using Show Solutions). <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 150 116" width="144" height="112" aria-label="${desc}">${solidSvg}</svg>`,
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
      ],
      render([ltrs, pLbl, qLbl, moveType, lineName, dir, corner]) {
        const [a, b, c, d] = ltrs.split('');
        const isFlip = moveType === 'flip';
        const ansA = isFlip ? ['Reflection', 'Flip', 'Reflect'] : ['Translation', 'Slide', 'Translate'];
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
        const descText = isFlip
          ? `The shape <i>${ltrs}</i> below is moved from its position at <i>${pLbl}</i> to the position at <i>${qLbl}</i> so that opposite corners reflect across side <i>${lineName}</i>.`
          : `The shape <i>${ltrs}</i> below is moved from its position at <i>${pLbl}</i> to the position at <i>${qLbl}</i> so that Corner <i>${a}</i> moves to <i>${a}&prime;</i> (at <i>${b}</i>) and Corner <i>${b}</i> moves to <i>${b}&prime;</i>.`;
        const solB = isFlip
          ? `A <b>flip (reflection)</b> ${dir} across the mirror line (side) <b>${lineName}</b>.`
          : `A <b>slide (translation)</b> to the right by one shape-width (horizontal shift right).`;
        const solC = isFlip
          ? `Corner <b>${corner}</b> stays in the <b>same position</b> (does not move) because it lies on the line of reflection.`
          : `Corner <b>${corner}</b> slides horizontally to the right to the new position <b>${corner}&prime;</b>.`;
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
