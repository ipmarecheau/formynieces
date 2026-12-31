/**
 * ============================================================================
 * T&T SEA 2003 Mathematics (FORM SEA/2003-1 | TEST CODE 5103) — Declarative Spec
 * 50 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 *  - Section I:   Q1–Q13  (13 questions × 1 mark = 13 marks)
 *  - Section II:  Q14–Q37 (24 questions × 2 marks = 48 marks)
 *  - Section III: Q38–Q50 (13 questions × 3 marks = 39 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2003,
  code: 'FORM SEA/2003-1 (TEST CODE 5103)',
  title: 'T&T SEA 2003 Mathematics',
  durationMinutes: 75,
  startPageNum: 6,
  questions: [
    // ========================== SECTION I (Q1–Q13) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [3, 4, [[0,2],[0,3],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3]]],
        [3, 4, [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2]]],
        [2, 5, [[0,0],[0,1],[0,2],[1,0]]],
        [3, 5, [[0,0],[0,1],[0,2],[1,0],[1,1],[2,0]]],
        [2, 4, [[0,0],[0,1],[0,2],[1,0],[1,1]]],
        [3, 4, [[0,0],[0,3],[1,1],[1,2],[2,0]]],
        [4, 4, [[0,0],[0,1],[1,0],[1,1],[2,2],[2,3],[3,2],[3,3],[0,2],[1,2]]],
        [2, 6, [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[1,3],[1,4]]],
        [3, 3, [[0,0],[0,1],[1,1],[2,2],[2,1]]],
        [2, 5, [[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2]]],
        [3, 4, [[0,0],[0,1],[1,0],[1,1],[2,0],[2,1],[2,2],[2,3],[0,2]]],
        [4, 3, [[0,0],[1,0],[2,0],[3,0],[3,1],[3,2],[2,2]]],
        [2, 4, [[0,0],[0,1],[1,2]]],
        [3, 5, [[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]]],
        [4, 4, [[0,0],[0,1],[0,2],[1,0],[1,1],[2,0]]],
        [2, 6, [[0,0],[0,1],[0,2],[1,3],[1,4]]],
      ],
      render([rows, cols, cells]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const total = rows * cols;
        const shaded = cells.length;
        const g = gcd(shaded, total);
        const sn = shaded / g, sd = total / g;
        const set = new Set(cells.map(([r, c]) => `${r},${c}`));
        const s = 30, ox = 8, oy = 8;
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            rects += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${set.has(`${r},${c}`) ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Fraction grid ${shaded} of ${total}">${rects}</svg>`;
        const simp = g > 1 ? ` = <b>${sn}/${sd}</b>` : '';
        return {
          promptHtml: '<p class="q-text">What fraction of the whole is shaded?</p>',
          diagramHtml: svg,
          answer: { str: `${sn}/${sd}`, dec: shaded / total },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> (or ${shaded}/${total}) — ${shaded} out of ${total} equal squares are shaded: ${shaded}/${total}${simp}.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10],
      variants: [
        386, 473, 528, 645, 794, 817, 262, 938,
        154, 489, 675, 342, 864, 597, 731, 906,
      ],
      render(n) {
        const ans = Math.round(n / 10) * 10;
        const ones = n % 10;
        return {
          promptHtml: `<p class="q-text">Round off ${n} to the <b>NEAREST</b> ten.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The ones digit is ${ones} (${ones >= 5 ? '&ge; 5, so round up' : '&lt; 5, so round down'}), giving <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [82],
      variants: [
        [0.25, 0.75], [0.35, 0.65], [0.45, 0.55], [0.15, 0.85],
        [0.48, 0.52], [0.36, 0.44], [0.68, 0.57], [0.74, 0.36],
        [0.82, 0.48], [0.29, 0.71], [0.64, 0.86], [0.53, 0.47],
        [0.95, 0.35], [0.18, 0.92], [0.67, 0.73], [0.58, 0.62],
      ],
      render([a, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Add:</p><p class="q-text" style="margin-left:18px;font-size:16.5px;">${a.toFixed(2)} + ${b.toFixed(2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b>${Number.isInteger(ans) ? ` (or <b>${ans}</b>)` : ''} — Line up decimal points: ${a.toFixed(2)} + ${b.toFixed(2)} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [45, 48],
      variants: [
        [4,6,2,3], [3,4,5,8], [2,5,3,5], [6,8,3,4],
        [5,6,2,3], [1,3,3,8], [4,10,2,5], [7,8,3,4],
        [2,6,1,2], [9,12,3,4], [3,5,7,10], [5,8,1,2],
        [6,9,2,3], [4,7,3,7], [1,4,2,5], [8,10,4,5],
      ],
      render([n1, d1, n2, d2], S) {
        const lhs = n1 * d2, rhs = n2 * d1;
        const sym = lhs === rhs ? '=' : lhs > rhs ? '>' : '<';
        return {
          promptHtml: `<p class="q-text">Write ONE of the symbols, <b>&gt;</b>, <b>&lt;</b>, or <b>=</b>, in the box to complete the following statement correctly.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${S.frac(n1, d1)} &nbsp;<span style="display:inline-block;width:24px;height:24px;border:1.5px solid #111;vertical-align:middle;"></span>&nbsp; ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: sym,
          solutionHtml: `<b>Answer: ${sym}</b> — Cross-multiplying: ${n1} &times; ${d2} = ${lhs} and ${n2} &times; ${d1} = ${rhs}, so ${n1}/${d1} <b>${sym}</b> ${n2}/${d2}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [45, 46],
      variants: [
        [2, 5, 3], [3, 4, 4], [2, 7, 4], [4, 9, 3],
        [3, 5, 5], [5, 6, 3], [2, 9, 5], [3, 8, 3],
        [4, 7, 4], [5, 8, 2], [3, 7, 3], [2, 11, 3],
        [5, 9, 4], [4, 5, 6], [3, 10, 4], [7, 8, 3],
      ],
      render([n1, p, mult], S) {
        const n2 = n1 * mult, d2 = p * mult;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.frac(n1, '<i>p</i>')} = ${S.frac(n2, d2)}</p>
            <p class="q-text" style="margin-top:6px;"><i>p</i> =</p>`,
          diagramHtml: '',
          answer: p,
          solutionHtml: `<b>Answer: ${p}</b> — Numerator multiplied by ${mult} (${n1} &times; ${mult} = ${n2}), so <i>p</i> = ${d2} &divide; ${mult} = <b>${p}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [163],
      variants: [
        ['The mass of a goat', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a paper clip', ['grams','gram','g'], 'grams'],
        ['The mass of a sack of rice', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a gold ring', ['grams','gram','g'], 'grams'],
        ['The mass of a schoolboy', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a pencil', ['grams','gram','g'], 'grams'],
        ['The mass of a dog', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a letter', ['grams','gram','g'], 'grams'],
        ['The mass of a bag of cement', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a coin', ['grams','gram','g'], 'grams'],
        ['The capacity of a bucket of water', ['litres','litre','liters','liter','l'], 'litres'],
        ['The mass of a watermelon', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a biscuit', ['grams','gram','g'], 'grams'],
        ['The capacity of a petrol tank', ['litres','litre','liters','liter','l'], 'litres'],
        ['The mass of a suitcase', ['kilograms','kilogram','kg'], 'kilograms'],
        ['The mass of a feather', ['grams','gram','g'], 'grams'],
      ],
      render([item, accepted, display]) {
        return {
          promptHtml: `<p class="q-text">Select the <b>MOST</b> suitable unit of measure from the box given below to complete correctly:</p>
            <div style="border:1.4px solid #111;padding:6px 12px;display:inline-block;margin:6px 0 8px;font-weight:700;">centimetres, &nbsp;grams, &nbsp;kilograms, &nbsp;litres, &nbsp;metres</div>
            <p class="q-text">${item} is measured in ________________________.</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${display}</b> — ${item} is best measured in <b>${display}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [131],
      variants: [
        ['The length of a notebook', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The length of a football field', ['metres','metre','meters','meter','m'], 'metres'],
        ['The length of a pencil', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The height of a school building', ['metres','metre','meters','meter','m'], 'metres'],
        ['The width of a textbook', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The length of a swimming pool', ['metres','metre','meters','meter','m'], 'metres'],
        ['The length of a toothbrush', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The height of a coconut tree', ['metres','metre','meters','meter','m'], 'metres'],
        ['The width of a desk', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The length of a classroom', ['metres','metre','meters','meter','m'], 'metres'],
        ['The length of a spoon', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The width of a road', ['metres','metre','meters','meter','m'], 'metres'],
        ['The length of a shoe', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The height of a flagpole', ['metres','metre','meters','meter','m'], 'metres'],
        ['The height of a juice box', ['centimetres','centimetre','centimeters','centimeter','cm'], 'centimetres'],
        ['The length of a cricket pitch', ['metres','metre','meters','meter','m'], 'metres'],
      ],
      render([item, accepted, display]) {
        return {
          promptHtml: `<p class="q-text">Select the <b>MOST</b> suitable unit of measure from the box given below to complete correctly:</p>
            <div style="border:1.4px solid #111;padding:6px 12px;display:inline-block;margin:6px 0 8px;font-weight:700;">centimetres, &nbsp;grams, &nbsp;kilograms, &nbsp;litres, &nbsp;metres</div>
            <p class="q-text">${item} is measured in ________________________.</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${display}</b> — ${item} is best measured in <b>${display}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'm',
      syllabusObj: [134, 135],
      variants: [
        150, 250, 325, 480, 175, 240, 360, 425,
        550, 120, 275, 310, 640, 85, 725, 950,
      ],
      render(cm) {
        const ans = Number((cm / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Convert ${cm} centimetres to metres.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — 100 cm = 1 m, so ${cm} &divide; 100 = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [[1,1],[2,1],[2,2],[3,2],[3,3],[3,4],[4,3],[4,4],[4,5],[4,6]],
        [[1,1],[1,2],[2,2],[2,3],[3,3],[3,4],[3,5],[4,4],[4,5]],
        [[1,2],[1,3],[2,1],[2,2],[2,3],[2,4],[3,2],[3,3],[4,2],[4,3],[4,4]],
        [[1,1],[1,2],[1,3],[2,2],[2,3],[2,4],[3,3],[3,4],[3,5],[4,4],[4,5],[4,6]],
        [[1,2],[2,2],[2,3],[2,4],[3,2],[3,3],[3,4],[4,3]],
        [[1,1],[1,2],[2,1],[2,2],[2,3],[3,2],[3,3],[3,4],[4,3],[4,4],[4,5]],
        [[1,3],[1,4],[2,2],[2,3],[2,4],[2,5],[3,1],[3,2],[3,3],[3,4],[3,5],[3,6]],
        [[1,1],[1,2],[1,3],[1,4],[2,2],[2,3],[3,2],[3,3],[4,2],[4,3],[4,4],[4,5],[4,6]],
        [[1,2],[1,3],[1,4],[2,3],[3,2],[3,3],[3,4],[4,2],[4,4]],
        [[1,1],[2,1],[2,2],[2,3],[3,3],[3,4],[4,4],[4,5],[4,6],[3,5],[2,4]],
        [[1,4],[2,3],[2,4],[3,2],[3,3],[3,4],[4,1],[4,2],[4,3],[4,4],[4,5]],
        [[1,1],[1,2],[2,2],[3,2],[3,3],[3,4],[4,4],[4,5],[2,3],[2,4],[1,3],[1,4],[1,5],[2,5]],
        [[1,2],[1,3],[2,1],[2,2],[2,3],[3,2],[3,3],[3,4],[4,3],[4,4],[4,5],[4,6]],
        [[1,1],[1,2],[2,1],[2,2],[3,2],[3,3],[4,3],[4,4]],
        [[1,3],[2,2],[2,3],[2,4],[3,1],[3,2],[3,3],[3,4],[3,5],[4,2],[4,3],[4,4],[4,5]],
        [[1,2],[2,2],[2,3],[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[4,5],[4,6],[3,5]],
      ],
      render(cells) {
        const rows = 6, cols = 8, s = 26, ox = 10, oy = 8;
        const set = new Set(cells.map(([r, c]) => `${r},${c}`));
        let g = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            g += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${set.has(`${r},${c}`) ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1.15"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy + rows * s + 24}" width="265" height="202" aria-label="1 cm grid shaded shape">
          ${g}
          <text x="${ox + cols * s}" y="${oy + rows * s + 17}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">1 cm grid</text>
        </svg>`;
        const ans = cells.length;
        return {
          promptHtml: '<p class="q-text">What is the area, in square centimetres, of the shaded shape shown in the diagram below?</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Counting each shaded 1 cm &times; 1 cm square gives <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['Ann', 'blouse', 26, 15], ['Maya', 'shirt', 38, 12], ['Devon', 'cap', 22, 8], ['Kerry', 'dress', 64, 16],
        ['Ravi', 'jeans', 75, 20], ['Tricia', 'jacket', 85, 25], ['Sean', 'jersey', 42, 18], ['Nadia', 'skirt', 34, 11],
        ['Asha', 'bag', 58, 14], ['Kyle', 'shoes', 96, 24], ['Priya', 'sweater', 47, 13], ['Liam', 'shorts', 29, 9],
        ['Zara', 'hat', 19, 6], ['Tariq', 'belt', 31, 14], ['Sasha', 'sandals', 52, 18], ['Omari', 'shirt', 44, 16],
      ],
      render([name, item, paid, disc]) {
        const ans = paid + disc;
        const svg = `<svg viewBox="0 0 144 128" width="136" height="120" aria-label="Sale tag ${disc} dollars off">
          <rect x="6" y="6" width="132" height="116" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="72" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">SALE</text>
          <path d="M52,38 L64,34 L72,42 L80,34 L92,38 L104,52 L94,60 L88,54 L88,88 L56,88 L56,54 L50,60 L40,52 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
          <line x1="72" y1="42" x2="72" y2="66" stroke="#111" stroke-width="1.1"/>
          <text x="72" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${disc} off</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">During the sale, ${name} paid $${paid.toFixed(2)} for the ${item} shown in the diagram below. What was the price of the ${item} <b>BEFORE</b> the sale?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}.00</b> — Original price = Sale price + Discount = $${paid} + $${disc} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [127, 128],
      variants: [
        [315, 45, 160, 'P', 'Q', 'R'], [0, 90, 210, 'P', 'Q', 'R'],
        [45, 135, 250, 'P', 'Q', 'R'], [90, 180, 300, 'P', 'Q', 'R'],
        [135, 225, 340, 'P', 'Q', 'R'], [180, 270, 25, 'P', 'Q', 'R'],
        [225, 315, 70, 'P', 'Q', 'R'], [270, 0, 115, 'P', 'Q', 'R'],
        [160, 315, 45, 'P', 'Q', 'R'], [205, 0, 90, 'P', 'Q', 'R'],
        [255, 45, 135, 'P', 'Q', 'R'], [300, 90, 180, 'P', 'Q', 'R'],
        [315, 155, 45, 'P', 'Q', 'R'], [0, 200, 90, 'P', 'Q', 'R'],
        [45, 250, 135, 'P', 'Q', 'R'], [90, 295, 180, 'P', 'Q', 'R'],
      ],
      render([a1, a2, a3, l1, l2, l3]) {
        const angs = [[a1, l1], [a2, l2], [a3, l3]];
        const diff90 = (x, y) => {
          const d = Math.abs(x - y) % 360;
          return Math.min(d, 360 - d) === 90;
        };
        let pair = [l1, l2];
        for (let i = 0; i < 3; i++) {
          for (let j = i + 1; j < 3; j++) {
            if (diff90(angs[i][0], angs[j][0])) pair = [angs[i][1], angs[j][1]];
          }
        }
        const drawTicks = (cx, cy, r) => {
          let s = '';
          for (let k = 0; k < 8; k++) {
            const rad = (k * 45 - 90) * Math.PI / 180;
            s += `<line x1="${(cx + (r - 4) * Math.cos(rad)).toFixed(1)}" y1="${(cy + (r - 4) * Math.sin(rad)).toFixed(1)}" x2="${(cx + (r + 4) * Math.cos(rad)).toFixed(1)}" y2="${(cy + (r + 4) * Math.sin(rad)).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
          }
          return s;
        };
        const r = 46, cxA = 64, cy = 68, cxB = 200;
        const linesB = angs.map(([deg, lbl]) => {
          const rad = (deg - 90) * Math.PI / 180;
          const x2 = cxB + r * Math.cos(rad), y2 = cy + r * Math.sin(rad);
          const lx = cxB + (r + 14) * Math.cos(rad), ly = cy + (r + 14) * Math.sin(rad) + 4;
          return `<line x1="${cxB}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.4" stroke-dasharray="4,3"/>
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lbl}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 274 138" width="274" height="138" aria-label="Circles A and B with 90 degree angles">
          <text x="${cxA}" y="15" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <circle cx="${cxA}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${drawTicks(cxA, cy, r)}
          <line x1="${cxA}" y1="${cy}" x2="${cxA - r}" y2="${cy}" stroke="#111" stroke-width="1.5"/>
          <line x1="${cxA}" y1="${cy}" x2="${cxA}" y2="${cy + r}" stroke="#111" stroke-width="1.5"/>
          <rect x="${cxA - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${cxA - 22}" y="${cy + 20}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">90&deg;</text>
          <text x="${cxB}" y="15" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <circle cx="${cxB}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          ${drawTicks(cxB, cy, r)}
          ${linesB}
          <circle cx="${cxB}" cy="${cy}" r="2.2" fill="#111"/>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The angle in <b>A</b> is 90&deg;. Which <b>TWO</b> of the dotted lines (<b>P</b>, <b>Q</b>, or <b>R</b>) in <b>B</b> form an angle of 90&deg;?</p>',
          diagramHtml: svg,
          answer: pair,
          solutionHtml: `<b>Answer: ${pair[0]} and ${pair[1]}</b> — Each adjacent tick mark is 45&deg; apart, so 2 spaces = 90&deg;. Lines <b>${pair[0]}</b> and <b>${pair[1]}</b> are 90&deg; apart.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [126, 170],
      variants: [
        [1, 180, ''], [2, 180, ''], [3, 180, ''], [4, 180, ''],
        [5, 180, ''], [6, 180, ''], [8, 180, ''], [9, 180, ''],
        [10, 180, ''], [11, 180, ''], [12, 180, ''], [2, 90, 'clockwise'],
        [4, 90, 'clockwise'], [7, 90, 'clockwise'], [10, 90, 'clockwise'], [1, 270, 'clockwise'],
      ],
      render([start, deg, dir], S) {
        const steps = deg / 30;
        const ans = ((start - 1 + steps) % 12) + 1;
        const dirText = dir ? ` ${dir}` : '';
        return {
          promptHtml: `<p class="q-text">In the diagram below, the shorter hand is pointing to the number, ${start}. The shorter hand turns${dirText} through ${deg}&deg;. To which number is it now pointing?</p>`,
          diagramHtml: S.analogClock(start, 0),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Each hour mark is 30&deg; (360&deg; &divide; 12). Turning ${deg}&deg; moves ${steps} numbers from ${start} to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [['Black',3], ['Blue',6], ['Brown',2]],
        [['Red',4], ['Green',8], ['Yellow',3]],
        [['White',5], ['Blue',9], ['Black',4]],
        [['Pink',2], ['Purple',7], ['Orange',5]],
        [['Red',6], ['Blue',11], ['Green',3]],
        [['Yellow',4], ['Black',12], ['White',6]],
        [['Brown',3], ['Red',13], ['Blue',5]],
        [['Green',5], ['Yellow',14], ['Pink',2]],
        [['Blue',4], ['Orange',10], ['Red',7]],
        [['Black',7], ['Green',16], ['Yellow',4]],
        [['Red',3], ['Purple',15], ['Blue',6]],
        [['White',2], ['Brown',8], ['Black',5]],
        [['Orange',4], ['Red',17], ['Green',3]],
        [['Pink',5], ['Blue',18], ['Yellow',4]],
        [['Green',6], ['Black',19], ['Red',2]],
        [['Yellow',3], ['White',11], ['Brown',7]],
      ],
      render([r1, r2, r3], S) {
        return {
          promptHtml: `<p class="q-text">Complete the frequency table below by finding the missing frequency for <b>${r2[0]}</b>.</p>
            <table class="exam-table" style="width:78%;">
              <tr><th>Colour</th><th>Tally</th><th>Frequency</th></tr>
              <tr><td>${r1[0]}</td><td>${S.tally(r1[1])}</td><td>${r1[1]}</td></tr>
              <tr><td><b>${r2[0]}</b></td><td>${S.tally(r2[1])}</td><td><b>_____</b></td></tr>
              <tr><td>${r3[0]}</td><td>${S.tally(r3[1])}</td><td>${r3[1]}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: r2[1],
          solutionHtml: `<b>Answer: ${r2[1]}</b> — Each crossed bundle of tally marks equals 5: ${Math.floor(r2[1] / 5)} &times; 5 + ${r2[1] % 5} = <b>${r2[1]}</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q14–Q37) ==========================
    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [37, 16008, 765], [48, 12009, 654], [63, 14007, 845], [29, 18006, 578],
        [54, 15004, 927], [76, 11008, 439], [85, 13005, 672], [42, 17009, 386],
        [93, 19002, 548], [67, 21006, 795], [58, 24007, 684], [34, 16005, 897],
        [79, 22008, 456], [46, 14009, 938], [82, 25003, 719], [65, 18007, 569],
      ],
      render([a, b, c]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a + b + c;
        return {
          promptHtml: `<p class="q-text">Calculate the <b>SUM</b> of the three numbers: ${fmt(a)}, ${fmt(b)} and ${fmt(c)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Align by place value: ${fmt(a)} + ${fmt(b)} + ${fmt(c)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [6327, 429], [5486, 358], [7264, 589], [4839, 675],
        [8156, 487], [3748, 564], [6592, 739], [5274, 868],
        [4685, 497], [7836, 385], [6194, 648], [8427, 796],
        [3958, 476], [5673, 549], [7489, 637], [4295, 826],
      ],
      render([base, inc]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = base + inc;
        return {
          promptHtml: `<p class="q-text">The number ${fmt(base)} is increased by ${fmt(inc)}. What is the <b>NEW</b> number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(base)} + ${fmt(inc)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [2308, 589], [3405, 678], [4207, 849], [5104, 736],
        [3602, 758], [2805, 947], [4503, 689], [6201, 745],
        [5306, 879], [3104, 658], [4702, 936], [2903, 467],
        [6405, 859], [5208, 769], [3801, 924], [4106, 578],
      ],
      render([a, b]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">Calculate the <b>DIFFERENCE</b> between ${fmt(a)} and ${fmt(b)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${fmt(a)} &minus; ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [89, 94],
      variants: [
        [20, 6], [25, 9], [10, 8], [50, 17],
        [40, 12], [75, 21], [30, 15], [20, 11],
        [25, 14], [10, 13], [50, 29], [40, 18],
        [60, 24], [75, 36], [20, 17], [30, 27],
      ],
      render([pct, part]) {
        const ans = (part * 100) / pct;
        return {
          promptHtml: `<p class="q-text">${pct}% of a number is ${part}. What is the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — If ${pct}% = ${part}, then 100% = (${part} &divide; ${pct}) &times; 100 = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'f1', label: '1st (Largest)' },
        { key: 'f2', label: '2nd' },
        { key: 'f3', label: '3rd (Smallest)' },
      ],
      syllabusObj: [48],
      variants: [
        [[5,8],[1,4],[2,3]], [[3,4],[2,5],[7,10]], [[1,2],[5,6],[2,3]], [[3,8],[3,4],[1,2]],
        [[4,5],[7,10],[1,2]], [[2,3],[5,9],[5,6]], [[3,5],[7,15],[2,3]], [[5,12],[1,3],[3,4]],
        [[2,5],[3,4],[1,2]], [[7,8],[3,4],[5,6]], [[1,6],[3,4],[2,3]], [[4,9],[2,3],[1,2]],
        [[5,8],[3,4],[7,12]], [[3,5],[1,2],[9,10]], [[2,3],[7,12],[5,6]], [[3,8],[2,3],[1,4]],
      ],
      render(fracs, S) {
        const sorted = [...fracs].sort((a, b) => (b[0] / b[1]) - (a[0] / a[1]));
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (a, b) => (a * b) / gcd(a, b);
        const lcd = fracs.reduce((acc, f) => lcm(acc, f[1]), 1);
        const conv = fracs.map(([n, d]) => `${n}/${d} = ${(n * lcd) / d}/${lcd}`).join(', ');
        return {
          promptHtml: `<p class="q-text">Arrange the following fractions in order of size beginning with the <b>LARGEST</b>.</p>
            <p class="q-text" style="margin-left:20px;font-size:16.5px;">${fracs.map(([n, d]) => S.frac(n, d)).join(', &nbsp;&nbsp;')}</p>`,
          diagramHtml: '',
          answer: {
            f1: { str: `${sorted[0][0]}/${sorted[0][1]}`, dec: sorted[0][0] / sorted[0][1] },
            f2: { str: `${sorted[1][0]}/${sorted[1][1]}`, dec: sorted[1][0] / sorted[1][1] },
            f3: { str: `${sorted[2][0]}/${sorted[2][1]}`, dec: sorted[2][0] / sorted[2][1] },
          },
          solutionHtml: `<b>Answer: ${sorted.map(([n, d]) => `${n}/${d}`).join(', ')}</b> — Using LCD ${lcd}: ${conv}.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [1,1,3, 2,4,7], [2,1,4, 1,2,5], [3,1,2, 1,2,5], [1,2,3, 2,1,4],
        [2,1,5, 3,1,2], [1,3,4, 2,1,5], [2,2,3, 1,1,5], [3,1,4, 2,1,3],
        [1,2,5, 2,1,3], [2,3,7, 1,1,2], [1,1,4, 3,3,5], [2,1,6, 1,3,5],
        [3,1,3, 1,2,7], [1,3,5, 2,1,4], [2,2,5, 1,1,3], [1,1,2, 3,2,7],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = n1 * d2 + n2 * d1;
        const den = d1 * d2;
        const carry = Math.floor(num / den);
        const rem = num % den;
        const g = gcd(rem, den);
        const W = w1 + w2 + carry, N = rem / g, D = den / g;
        const str = N === 0 ? `${W}` : `${W} ${N}/${D}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: { str, dec: W + N / D },
          solutionHtml: `<b>Answer: ${str}</b> — Whole numbers: ${w1} + ${w2} = ${w1 + w2}. Fractions: ${n1 * d2}/${den} + ${n2 * d1}/${den} = ${num}/${den}. Total = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [66, 67],
      variants: [
        [4,1,2, 2,1,4], [3,1,3, 1,2,3], [6,3,4, 2,1,4], [5,1,4, 1,3,4],
        [7,1,2, 2,1,2], [4,2,3, 1,1,6], [6,2,5, 1,3,5], [5,1,3, 1,1,3],
        [8,1,4, 2,3,4], [7,1,5, 1,4,5], [9,1,3, 2,1,3], [6,1,2, 1,5,8],
        [3,3,4, 1,1,4], [5,2,5, 1,4,5], [8,2,3, 2,1,6], [7,1,2, 1,7,8],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const i1 = w1 * d1 + n1, i2 = w2 * d2 + n2;
        const ans = (i1 * d2) / (d1 * i2);
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.mixed(w1, n1, d1)} &divide; ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Convert to improper fractions: ${i1}/${d1} &divide; ${i2}/${d2} = ${i1}/${d1} &times; ${d2}/${i2} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [59, 68],
      variants: [
        ['Amy', 3, 4, 15], ['Mark', 2, 5, 14], ['Lisa', 3, 5, 18], ['Devon', 2, 3, 16],
        ['Sita', 4, 5, 24], ['Kevon', 3, 8, 12], ['Ria', 5, 6, 25], ['Tariq', 3, 7, 18],
        ['Maya', 4, 7, 20], ['Jason', 5, 8, 30], ['Nadia', 2, 3, 22], ['Asha', 3, 4, 27],
        ['Kyle', 5, 9, 35], ['Priya', 2, 7, 12], ['Sean', 7, 8, 28], ['Zara', 3, 5, 27],
      ],
      render([name, n, d, part], S) {
        const ans = (part / n) * d;
        return {
          promptHtml: `<p class="q-text">${S.frac(n, d)} of ${name}'s pocket money is $${part}. How much is <b>ALL</b> of ${name}'s pocket money?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — ${n} parts = $${part}, so 1 part = $${part / n}. All ${d} parts = ${d} &times; $${part / n} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'shells',
      syllabusObj: [17, 19],
      variants: [
        ['Ray', 'Wednesday', 'Tuesday', 156, 67], ['Kerry', 'Monday', 'Sunday', 184, 59],
        ['Ramesh', 'Friday', 'Thursday', 213, 78], ['Tanya', 'Saturday', 'Friday', 142, 65],
        ['Devon', 'Tuesday', 'Monday', 195, 86], ['Anil', 'Thursday', 'Wednesday', 173, 48],
        ['Shana', 'Sunday', 'Saturday', 225, 79], ['Marcus', 'Wednesday', 'Tuesday', 164, 57],
        ['Priya', 'Friday', 'Thursday', 241, 84], ['Kyle', 'Monday', 'Sunday', 138, 49],
        ['Nisha', 'Saturday', 'Friday', 206, 68], ['Omar', 'Thursday', 'Wednesday', 182, 95],
        ['Sasha', 'Tuesday', 'Monday', 171, 64], ['Liam', 'Wednesday', 'Tuesday', 234, 76],
        ['Zara', 'Sunday', 'Saturday', 153, 58], ['Caleb', 'Friday', 'Thursday', 218, 89],
      ],
      render([name, day1, day2, total, less]) {
        const ans = total - less;
        return {
          promptHtml: `<p class="q-text">${name} collected ${total} shells on ${day1}. ${name} collected ${less} shells <b>LESS</b> on ${day2}. How many shells were collected on ${day2}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} shells</b> — ${total} &minus; ${less} = <b>${ans} shells</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 78],
      variants: [
        [3, 7], [5, 4], [8, 2], [6, 9],
        [4, 3], [7, 5], [9, 1], [2, 8],
        [1, 6], [5, 9], [7, 2], [4, 8],
        [8, 6], [3, 4], [6, 5], [9, 7],
      ],
      render([t, h], S) {
        const ans = Number((t / 10 + h / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Write</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${S.frac(t, 10)} + ${S.frac(h, 100)}</p>
            <p class="q-text">as a single fraction using <b>DECIMAL</b> notation.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — ${t}/10 = 0.${t} and ${h}/100 = 0.0${h}; 0.${t} + 0.0${h} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: 'marbles',
      syllabusObj: [18, 19],
      variants: [
        ['Ian', 'Tim', 126, 27], ['Raj', 'Sam', 114, 32], ['Maya', 'Lia', 135, 29], ['Kev', 'Dan', 98, 24],
        ['Ria', 'Sia', 142, 35], ['Tom', 'Ben', 118, 41], ['Zoe', 'Eva', 154, 28], ['Jay', 'Max', 105, 37],
        ['Ali', 'Leo', 162, 19], ['Tia', 'Ana', 129, 34], ['Roy', 'Ned', 147, 26], ['Kim', 'Sue', 112, 39],
        ['Dev', 'Avi', 138, 45], ['Nia', 'Joy', 124, 33], ['Gus', 'Eli', 156, 22], ['Uma', 'Pia', 131, 48],
      ],
      render([n1, n2, c1, more]) {
        const c2 = c1 + more, ans = c1 + c2;
        return {
          promptHtml: `<p class="q-text">${n1} has ${c1} marbles and ${n2} has ${more} more marbles than ${n1}. <b>ALTOGETHER</b>, how many marbles do they have?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marbles</b> — ${n2} has ${c1} + ${more} = ${c2}. Altogether: ${c1} + ${c2} = <b>${ans} marbles</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'km', label: 'km', unit: 'km' }, { key: 'm', label: 'm', unit: 'm' }],
      syllabusObj: [134, 137],
      variants: [
        [16, 437, 9, 702], [12, 685, 8, 540], [18, 742, 7, 615], [24, 538, 11, 694],
        [14, 826, 9, 435], [19, 615, 13, 528], [21, 764, 6, 483], [15, 912, 8, 347],
        [27, 485, 14, 672], [13, 578, 12, 654], [22, 839, 9, 416], [17, 645, 15, 582],
        [25, 728, 8, 495], [11, 864, 14, 378], [28, 593, 7, 649], [20, 756, 16, 487],
      ],
      render([k1, m1, k2, m2]) {
        const totM = m1 + m2;
        const km = k1 + k2 + Math.floor(totM / 1000);
        const m = totM % 1000;
        return {
          promptHtml: `<p class="q-text">Add:</p>
            <table style="border-collapse:collapse;margin:6px 0 6px 24px;font-size:16px;font-family:'Times New Roman',serif;">
              <tr><th style="padding:2px 14px;text-align:right;">km</th><th style="padding:2px 14px;text-align:right;">m</th></tr>
              <tr><td style="padding:2px 14px;text-align:right;">${k1}</td><td style="padding:2px 14px;text-align:right;">${m1}</td></tr>
              <tr style="border-bottom:1.6px solid #111;"><td style="padding:2px 14px;text-align:right;">+&nbsp; ${k2}</td><td style="padding:2px 14px;text-align:right;">${m2}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { km, m },
          solutionHtml: `<b>Answer: ${km} km ${m} m</b> — Metres: ${m1} + ${m2} = ${totM} m = 1 km ${m} m. Kilometres: ${k1} + ${k2} + 1 = <b>${km} km</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'water', label: 'Missing Cups of Water' }, { key: 'flour', label: 'Missing Cups of Flour' }],
      syllabusObj: [39, 98],
      variants: [
        [3, 8], [2, 5], [4, 9], [3, 7],
        [2, 7], [5, 12], [4, 11], [3, 10],
        [2, 9], [5, 8], [4, 7], [3, 11],
        [6, 13], [5, 9], [2, 11], [4, 13],
      ],
      render([w, f]) {
        const w3 = w * 3, f5 = f * 5;
        return {
          promptHtml: `<p class="q-text">A baker wishes to complete the guide for making dough shown in the table below.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin-bottom:4px;">Baking Guide</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Cups of Water</th><td>${w}</td><td>${w * 2}</td><td><b>_____</b></td><td>${w * 4}</td><td>${w * 5}</td></tr>
              <tr><th>Cups of Flour</th><td>${f}</td><td>${f * 2}</td><td>${f * 3}</td><td>${f * 4}</td><td><b>_____</b></td></tr>
            </table>
            <p class="q-text">Find the numbers needed to complete the guide.</p>`,
          diagramHtml: '',
          answer: { water: w3, flour: f5 },
          solutionHtml: `<b>Answer: Water = ${w3}, Flour = ${f5}</b> — Cups of Water increase by ${w} (${w}, ${w * 2}, <b>${w3}</b>, ${w * 4}, ${w * 5}); Cups of Flour increase by ${f} (${f}, ${f * 2}, ${f * 3}, ${f * 4}, <b>${f5}</b>).`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 148],
      variants: [
        [[[1,2],[3,0],[4,0],[5,1],[4,2],[4,5],[3,5],[3,4],[1,4]], [[9,0],[11,0],[11,2],[13,4],[12,5],[11,4],[9,4],[8,5],[7,4],[9,2]]],
        [[[1,1],[4,1],[4,4],[1,4]], [[7,0],[10,0],[12,2],[10,4],[7,4]]],
        [[[1,0],[3,0],[5,2],[3,4],[1,4]], [[8,0],[12,0],[12,4],[8,4]]],
        [[[1,1],[4,1],[4,4],[2,4],[1,3]], [[7,0],[11,0],[11,3],[9,5],[7,3]]],
        [[[1,0],[4,0],[4,3],[2,5],[1,5]], [[8,1],[12,1],[12,4],[8,4]]],
        [[[1,2],[3,0],[5,2],[5,4],[1,4]], [[8,0],[10,0],[12,2],[12,5],[8,5]]],
        [[[1,0],[5,0],[5,3],[3,3],[3,5],[1,5]], [[8,1],[12,1],[12,3],[10,5],[8,5]]],
        [[[2,0],[4,0],[5,1],[5,4],[1,4],[1,1]], [[8,0],[11,0],[11,5],[9,5],[8,4]]],
        [[[1,1],[3,1],[5,3],[5,5],[1,5]], [[7,0],[10,0],[12,2],[12,4],[7,4]]],
        [[[1,0],[4,0],[4,2],[2,4],[1,4]], [[7,0],[11,0],[11,4],[7,4]]],
        [[[1,1],[5,1],[5,4],[3,4],[1,2]], [[7,0],[12,0],[12,3],[10,5],[7,5]]],
        [[[1,0],[3,0],[4,1],[4,5],[1,5]], [[7,1],[11,1],[13,3],[11,5],[7,5]]],
        [[[2,0],[5,0],[5,4],[1,4],[1,1]], [[8,0],[10,0],[12,2],[10,4],[8,4]]],
        [[[1,0],[4,0],[5,1],[5,3],[4,4],[1,4]], [[8,1],[12,1],[12,5],[10,5],[8,3]]],
        [[[1,1],[4,1],[5,2],[5,5],[1,5]], [[7,0],[10,0],[11,1],[11,3],[9,5],[7,5]]],
        [[[1,0],[3,0],[5,2],[5,5],[2,5],[1,4]], [[8,0],[12,0],[12,4],[10,4],[8,2]]],
      ],
      render([poly1, poly2]) {
        const area = (pts) => {
          let s = 0;
          for (let i = 0; i < pts.length; i++) {
            const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % pts.length];
            s += x1 * y2 - x2 * y1;
          }
          return Math.abs(s) / 2;
        };
        const a1 = area(poly1), a2 = area(poly2);
        const diff = Number(Math.abs(a2 - a1).toFixed(1));
        const cols = 14, rows = 5, s = 24, ox = 10, oy = 8;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#111" stroke-width="0.95"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#111" stroke-width="0.95"/>`;
        const toPts = (p) => p.map(([c, r]) => `${ox + c * s},${oy + r * s}`).join(' ');
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy + rows * s + 24}" width="376" height="158" aria-label="Two shaded shapes on 1 cm grid">
          <polygon points="${toPts(poly1)}" fill="#9ca3af"/>
          <polygon points="${toPts(poly2)}" fill="#9ca3af"/>
          ${grid}
          <polygon points="${toPts(poly1)}" fill="none" stroke="#111" stroke-width="1.6"/>
          <polygon points="${toPts(poly2)}" fill="none" stroke="#111" stroke-width="1.6"/>
          <text x="${ox + cols * s}" y="${oy + rows * s + 17}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">1 - cm grid</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Calculate the <b>DIFFERENCE</b> between the areas of the two shapes below.</p>',
          diagramHtml: svg,
          answer: diff,
          solutionHtml: `<b>Answer: ${diff} cm&sup2;</b> — Area of left shape = ${a1} cm&sup2;; area of right shape = ${a2} cm&sup2;. Difference = |${a2} &minus; ${a1}| = <b>${diff} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        ['Mr Jones', 800, 1200, 400, 800], ['Mrs Ali', 1000, 1500, 500, 1000],
        ['Mr Persad', 900, 1100, 800, 1200], ['Ms Thomas', 700, 1300, 500, 500],
        ['Mr Singh', 1200, 1400, 1000, 400], ['Mrs Khan', 600, 1000, 300, 500],
        ['Mr Joseph', 1000, 1200, 600, 1200], ['Ms Charles', 800, 1400, 1000, 800],
        ['Mr Baptiste', 1100, 1300, 600, 1000], ['Mrs Rampersad', 900, 1500, 900, 300],
        ['Mr Lewis', 1200, 1600, 800, 400], ['Ms Mohammed', 750, 1250, 500, 1500],
        ['Mr Garcia', 1000, 1400, 1200, 400], ['Mrs Francis', 850, 1150, 400, 1600],
        ['Mr Pierre', 950, 1050, 750, 250], ['Ms Maharaj', 1100, 1200, 900, 800],
      ],
      render([name, rent, food, save, other]) {
        const tot = rent + food + save + other;
        const pct = Number(((save / tot) * 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The following table shows ${name}'s budget for a total monthly salary.</p>
            <table class="exam-table" style="width:66%;">
              <tr><th colspan="2">MONTHLY BUDGET</th></tr>
              <tr><td style="text-align:left;padding-left:16px;">Rent</td><td>$${rent}</td></tr>
              <tr><td style="text-align:left;padding-left:16px;">Food</td><td>$${food}</td></tr>
              <tr><td style="text-align:left;padding-left:16px;">Savings</td><td>$${save}</td></tr>
              <tr><td style="text-align:left;padding-left:16px;">Other</td><td>$${other}</td></tr>
            </table>
            <p class="q-text">What per cent of ${name}'s salary was saved?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Total salary = $${rent} + $${food} + $${save} + $${other} = $${tot}. Savings % = ($${save} &divide; $${tot}) &times; 100 = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [150, 153],
      variants: [
        28.3, 34.5, 19.6, 42.4, 26.8, 31.7, 45.2, 23.9,
        37.6, 18.4, 51.3, 29.7, 36.2, 48.5, 21.8, 39.4,
      ],
      render(triArea) {
        const ans = Number((triArea * 2).toFixed(1));
        const svg = `<svg viewBox="0 0 250 116" width="236" height="110" aria-label="Shaded triangle inside rectangle">
          <defs><pattern id="hatch29" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="8" stroke="#444" stroke-width="1.3"/></pattern></defs>
          <rect x="20" y="12" width="210" height="92" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <polygon points="20,104 125,12 230,104" fill="url(#hatch29)" stroke="#111" stroke-width="1.6"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the diagram below, the area of the shaded triangle is ${triArea} cm&sup2;. Calculate the area of the rectangle.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — The triangle has the same base and height as the rectangle, so Rectangle Area = 2 &times; ${triArea} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 140],
      variants: [
        56, 48, 64, 72, 84, 36, 92, 68,
        52, 76, 96, 44, 60, 88, 104, 112,
      ],
      render(perim) {
        const ans = perim / 4;
        return {
          promptHtml: `<p class="q-text">The perimeter of a square is ${perim} cm. What is the length of <b>EACH</b> of its sides?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — A square has 4 equal sides, so each side = ${perim} &divide; 4 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length l', unit: 'cm' },
        { key: 'b', label: '(b) Area of shaded face', unit: 'cm²' },
      ],
      syllabusObj: [160, 150],
      variants: [
        [6, 4, 3], [8, 5, 3], [7, 4, 3], [9, 5, 4],
        [10, 4, 3], [8, 6, 4], [7, 5, 4], [12, 4, 3],
        [9, 4, 3], [11, 5, 4], [8, 5, 4], [6, 5, 4],
        [10, 6, 3], [7, 6, 5], [9, 6, 4], [12, 5, 3],
      ],
      render([l, w, h]) {
        const vol = l * w * h;
        const face = w * h;
        const svg = `<svg viewBox="0 0 264 148" width="252" height="142" aria-label="Cuboid with shaded side face">
          <defs><pattern id="hatch31" width="7" height="7" patternTransform="rotate(-45 0 0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="#444" stroke-width="1.2"/></pattern></defs>
          <polygon points="34,48 164,48 164,112 34,112" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="34,48 72,16 202,16 164,48" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="164,48 202,16 202,80 164,112" fill="url(#hatch31)" stroke="#111" stroke-width="1.5"/>
          <text x="99" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>l</i> cm</text>
          <text x="166" y="34" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
          <text x="212" y="54" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The volume of the box shown below is ${vol} cm&sup3;.</p>
            <p class="q-text">(a) Calculate the length, <i>l</i>, of the box.<br>(b) Calculate the area of the shaded face.</p>`,
          diagramHtml: svg,
          answer: { a: l, b: face },
          solutionHtml: `<b>Answer: (a) ${l} cm, (b) ${face} cm&sup2;</b> — (a) <i>l</i> = ${vol} &divide; (${w} &times; ${h}) = ${vol} &divide; ${face} = <b>${l} cm</b>. (b) Shaded face = ${w} &times; ${h} = <b>${face} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 96],
      variants: [
        [15, 400], [15, 600], [15, 800], [15, 200],
        [12.5, 400], [12.5, 800], [15, 500], [15, 1000],
        [10, 350], [15, 300], [12.5, 600], [15, 1200],
        [15, 700], [12.5, 240], [10, 680], [15, 900],
      ],
      render([rate, price]) {
        const ans = Number(((rate / 100) * price).toFixed(2));
        return {
          promptHtml: `<p class="q-text">VAT is calculated at ${rate}%. Calculate the VAT to be paid on $${price.toFixed(2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${rate}% of $${price} = (${rate} &divide; 100) &times; ${price} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        ['Chaguanas', 'San Fernando', 9, 5, 15, 30, 'a.m.'],
        ['Port of Spain', 'Arima', 8, 10, 15, 30, 'a.m.'],
        ['Arima', 'Sangre Grande', 10, 15, 20, 30, 'a.m.'],
        ['San Fernando', 'Point Fortin', 7, 25, 10, 30, 'a.m.'],
        ['Tunapuna', 'Chaguanas', 9, 20, 15, 30, 'a.m.'],
        ['Couva', 'San Fernando', 10, 5, 25, 30, 'a.m.'],
        ['Curepe', 'Arima', 8, 35, 15, 30, 'a.m.'],
        ['Princes Town', 'Rio Claro', 1, 15, 10, 30, 'p.m.'],
        ['Scarborough', 'Roxborough', 2, 10, 20, 30, 'p.m.'],
        ['Chaguanas', 'Port of Spain', 11, 10, 15, 30, 'a.m.'],
        ['Siparia', 'San Fernando', 3, 25, 15, 30, 'p.m.'],
        ['St Augustine', 'Sangre Grande', 8, 40, 10, 30, 'a.m.'],
        ['Mayaro', 'Rio Claro', 4, 5, 20, 30, 'p.m.'],
        ['Marabella', 'Chaguanas', 9, 30, 15, 30, 'a.m.'],
        ['Barataria', 'Tunapuna', 10, 20, 15, 30, 'a.m.'],
        ['Diego Martin', 'Port of Spain', 7, 15, 25, 30, 'a.m.'],
      ],
      render([t1, t2, hr, min, wait, travel, mer]) {
        const totMin = hr * 60 + min + wait + travel;
        let nh = Math.floor(totMin / 60);
        const nm = totMin % 60;
        let nMer = mer;
        if (nh >= 12 && hr < 12) {
          nMer = mer === 'a.m.' ? 'p.m.' : 'a.m.';
          if (nh > 12) nh -= 12;
        }
        const pad = (x) => (x < 10 ? `0${x}` : `${x}`);
        const pMin = pad(min), pNm = pad(nm);
        const canon = `${nh}:${pNm} ${nMer}`;
        const mShort = nMer.replace(/\./g, '');
        const rx = new RegExp(`^${nh}[:.]${pNm}\\s*(${nMer.replace(/\./g, '\\.?')}|${mShort})?$`, 'i');
        return {
          promptHtml: `<p class="q-text">A bus arrived at ${t1} at ${hr}.${pMin} ${mer}. It waited for ${wait} minutes for people to get on. Half an hour later, it arrived in ${t2}. At what time did the bus arrive in ${t2}?</p>`,
          diagramHtml: '',
          answer: [canon, `${nh}.${pNm} ${nMer}`, rx],
          solutionHtml: `<b>Answer: ${canon}</b> — ${hr}:${pMin} + ${wait} min + ${travel} min = ${hr}:${pMin} + ${wait + travel} min = <b>${canon}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [111, 112],
      variants: [
        ['C', 'ONLY ONE pair of parallel lines', ['tri','para','trap','rtri','rtri2']],
        ['B', 'ONLY ONE pair of parallel lines', ['tri','trap','para','rtri','rtri2']],
        ['D', 'ONLY ONE pair of parallel lines', ['tri','para','rtri','trap','rtri2']],
        ['E', 'ONLY ONE pair of parallel lines', ['tri','para','rtri','rtri2','trap']],
        ['A', 'ONLY ONE pair of parallel lines', ['trap','para','rtri','rtri2','tri']],
        ['B', 'TWO pairs of parallel lines', ['tri','para','trap','rtri','rtri2']],
        ['C', 'TWO pairs of parallel lines', ['tri','trap','para','rtri','rtri2']],
        ['D', 'TWO pairs of parallel lines', ['tri','rtri','trap','para','rtri2']],
        ['E', 'TWO pairs of parallel lines', ['tri','rtri','rtri2','trap','para']],
        ['A', 'TWO pairs of parallel lines', ['para','tri','trap','rtri','rtri2']],
        ['C', 'ONLY ONE pair of parallel lines', ['rtri','para','trap','tri','rtri2']],
        ['D', 'ONLY ONE pair of parallel lines', ['rtri','rtri2','para','trap','tri']],
        ['B', 'ONLY ONE pair of parallel lines', ['rtri','trap','tri','para','rtri2']],
        ['E', 'ONLY ONE pair of parallel lines', ['para','tri','rtri','rtri2','trap']],
        ['A', 'ONLY ONE pair of parallel lines', ['trap','rtri','para','tri','rtri2']],
        ['D', 'TWO pairs of parallel lines', ['trap','tri','rtri','para','rtri2']],
      ],
      render([ansLetter, criterion, types]) {
        const labels = ['A', 'B', 'C', 'D', 'E'];
        const boxes = [[10,8], [130,8], [250,8], [70,96], [190,96]];
        const shapes = {
          tri: (x, y) => `<polygon points="${x + 50},${y + 8} ${x + 6},${y + 68} ${x + 96},${y + 68}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          para: (x, y) => `<polygon points="${x + 14},${y + 8} ${x + 64},${y + 42} ${x + 64},${y + 74} ${x + 14},${y + 40}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          trap: (x, y) => `<polygon points="${x + 14},${y + 6} ${x + 86},${y + 38} ${x + 86},${y + 74} ${x + 14},${y + 74}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          rtri: (x, y) => `<polygon points="${x + 16},${y + 10} ${x + 84},${y + 10} ${x + 84},${y + 68}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          rtri2: (x, y) => `<polygon points="${x + 14},${y + 10} ${x + 86},${y + 10} ${x + 86},${y + 58}" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
        };
        const els = types.map((t, i) => {
          const [x, y] = boxes[i];
          return `${shapes[t](x, y)}<text x="${x + 52}" y="${y + 50}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${labels[i]}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 364 182" width="352" height="176" aria-label="Five plane shapes A to E">${els}</svg>`;
        return {
          promptHtml: `<p class="q-text">Five plane shapes, A, B, C, D and E, are given below. Which of the shapes has <b>${criterion}</b>?</p>`,
          diagramHtml: svg,
          answer: [ansLetter, ansLetter.toLowerCase()],
          solutionHtml: `<b>Answer: ${ansLetter}</b> — Shape <b>${ansLetter}</b> is a ${criterion.includes('ONLY ONE') ? 'trapezium (1 pair of parallel sides)' : 'parallelogram (2 pairs of parallel sides)'}.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        [8, 2, 8, 6, 'right'], [8, 2, 7, 5, 'right'], [8, 1, 7, 6, 'right'], [8, 3, 9, 5, 'right'],
        [8, 2, 8, 4, 'right'], [8, 1, 8, 5, 'right'], [8, 3, 8, 6, 'right'], [8, 2, 9, 5, 'right'],
        [8, 2, 8, 6, 'left'],  [8, 2, 7, 5, 'left'],  [8, 1, 7, 6, 'left'],  [8, 3, 9, 5, 'left'],
        [8, 2, 8, 4, 'left'],  [8, 1, 8, 5, 'left'],  [8, 3, 8, 6, 'left'],  [8, 2, 9, 5, 'left'],
      ],
      render([m, rTop, rBot, w, side]) {
        const cols = 16, rows = 10, cell = 22, ox = 14, oy = 20;
        const cOrig = side === 'right' ? m + w : m - w;
        const cRefl = side === 'right' ? m - w : m + w;
        const origPts = [[m, rTop], [m, rBot], [cOrig, rBot]];
        const reflPts = [[m, rTop], [cRefl, rBot], [m, rBot]];
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.75"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.75"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const minC = side === 'right' ? 0 : m;
        const maxC = side === 'right' ? m : cols;
        const hitX = ox + minC * cell - 6;
        const hitW = (maxC - minC) * cell + 12;
        return {
          promptHtml: '<p class="q-text">The diagram below shows the position of triangle ABC. Triangle ABC is flipped about the line <b>AB</b>. Draw the new position of the triangle by clicking the three vertices (A &rarr; C&prime; &rarr; B) on the opposite side of AB.</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="380" height="258" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="${minC}" data-maxc="${maxC}" data-maxr="${rows}">
            ${g}
            <polygon points="${toStr(origPts)}" fill="#374151" stroke="#111" stroke-width="2"/>
            <line x1="${ox + m * cell}" y1="${oy}" x2="${ox + m * cell}" y2="${oy + rows * cell}" stroke="#111" stroke-width="2.1"/>
            <text x="${ox + m * cell}" y="${oy + rTop * cell - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${ox + m * cell}" y="${oy + rBot * cell + 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <text x="${ox + cOrig * cell + (side === 'right' ? 10 : -10)}" y="${oy + rBot * cell + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
            <polyline class="sym-sol" points="${toStr(reflPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${hitX}" y="${oy - 6}" width="${hitW}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: reflPts,
          solutionHtml: `<b>Answer (2 marks):</b> Flipping about vertical line AB keeps A(${m},${rTop}) and B(${m},${rBot}) fixed and reflects C(${cOrig},${rBot}) to C&prime;(${cRefl},${rBot}) — ${w} units on the opposite side of AB.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [60, 90], [45, 90], [70, 90], [50, 110],
        [80, 90], [55, 95], [65, 85], [40, 120],
        [75, 105], [35, 90], [85, 95], [50, 90],
        [60, 120], [70, 100], [45, 135], [80, 110],
      ],
      render([a1, a2]) {
        const ans = 360 - a1 - a2;
        const cx = 78, cy = 78, r = 62;
        const rad = (deg) => (deg - 90) * Math.PI / 180;
        const p = (deg, radLen = r) => [cx + radLen * Math.cos(rad(deg)), cy + radLen * Math.sin(rad(deg))];
        const d1 = 90 - a1, d2 = 90, d3 = 90 + a2;
        const [x1, y1] = p(d1), [x2, y2] = p(d2), [x3, y3] = p(d3);
        const [lx1, ly1] = p((d1 + d2) / 2, 34);
        const [lx2, ly2] = p((d2 + d3) / 2, 34);
        const [lxA, lyA] = p((d3 + d1 + 360) / 2, 30);
        const svg = `<svg viewBox="0 0 156 156" width="148" height="148" aria-label="Angles at centre of circle">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${x3.toFixed(1)}" y2="${y3.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <circle cx="${cx}" cy="${cy}" r="14" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="${lx1.toFixed(1)}" y="${(ly1 + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a1}&deg;</text>
          <text x="${lx2.toFixed(1)}" y="${(ly2 + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a2}&deg;</text>
          <text x="${lxA.toFixed(1)}" y="${(lyA + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Calculate the size of angle <b>A</b>.</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — Angles at a point add to 360&deg;: A = 360&deg; &minus; (${a1}&deg; + ${a2}&deg;) = 360&deg; &minus; ${a1 + a2}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number', unit: 'students',
      syllabusObj: [180],
      variants: [
        [3, 5, 7, 6, 5], [4, 6, 8, 5, 4], [2, 5, 6, 7, 4], [5, 4, 8, 6, 5],
        [3, 6, 7, 5, 6], [4, 5, 6, 8, 5], [6, 3, 7, 5, 4], [3, 7, 8, 4, 6],
        [5, 6, 7, 4, 7], [2, 6, 8, 5, 3], [4, 4, 7, 6, 6], [6, 5, 8, 7, 4],
        [3, 4, 6, 7, 5], [5, 5, 7, 6, 6], [4, 7, 6, 5, 5], [2, 4, 8, 6, 7],
      ],
      render(vals, S) {
        const labels = ['Science', 'Soc. Stud.', 'Math', 'Vocab', 'Lang. Arts'];
        const cats = labels.map((l, i) => [l, vals[i]]);
        const ans = vals.reduce((a, b) => a + b, 0);
        return {
          promptHtml: '<p class="q-text">The diagram below shows the favourite subjects of the students in Class 4. Each unit represents 1 student. Each student can choose only 1 subject. How many students are in Class 4?</p>',
          diagramHtml: S.barChart('Favourite Subject', 'Subject', 'No. of students', cats, 8, 1),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — Total = ${vals.join(' + ')} = <b>${ans} students</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q38–Q50) ==========================
    {
      id: 'q38', number: 38, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'years old' },
        { key: 'b', label: '(b)', unit: 'years old' },
      ],
      syllabusObj: [31],
      variants: [
        ['Jamal', 'Malcolm', 2002, 2005, 21, 3],
        ['Kevin', 'Devon', 2001, 2005, 20, 3],
        ['Ramesh', 'Anil', 2004, 2007, 27, 3],
        ['Maya', 'Sita', 2003, 2008, 25, 3],
        ['Tariq', 'Liam', 2005, 2009, 24, 4],
        ['Asha', 'Priya', 2002, 2006, 28, 4],
        ['Sean', 'Kyle', 2000, 2004, 26, 3],
        ['Nadia', 'Zara', 2006, 2009, 33, 3],
        ['Jason', 'Marcus', 2003, 2006, 29, 4],
        ['Tricia', 'Lisa', 2001, 2006, 30, 5],
        ['Omari', 'Caleb', 2004, 2008, 26, 3],
        ['Sasha', 'Ria', 2005, 2010, 31, 4],
        ['Ravi', 'Raj', 2002, 2007, 35, 4],
        ['Kerry', 'Tanya', 2007, 2010, 21, 3],
        ['Devon', 'Ian', 2003, 2007, 32, 4],
        ['Shana', 'Nisha', 2004, 2009, 30, 5],
      ],
      render([n1, n2, y1, y2, age1, mult]) {
        const diff = y2 - y1;
        const j2 = age1 + diff;
        const m2 = j2 / mult;
        const m1 = m2 - diff;
        const words = { 3: 'three', 4: 'four', 5: 'five' };
        return {
          promptHtml: `<p class="q-text">In ${y1}, ${n1} was ${age1} years old. In ${y2}, ${n1} will be ${words[mult]} times as old as ${n2}.</p>
            <p class="q-text">(a) How old will ${n2} be in ${y2}?<br>(b) How old was ${n2} in ${y1}?</p>`,
          diagramHtml: '',
          answer: { a: m2, b: m1 },
          solutionHtml: `<b>Answer: (a) ${m2} years old, (b) ${m1} years old</b> — In ${y2}, ${n1} is ${age1} + ${diff} = ${j2}. (a) ${n2} in ${y2} = ${j2} &divide; ${mult} = <b>${m2}</b>. (b) ${n2} in ${y1} = ${m2} &minus; ${diff} = <b>${m1}</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'm1', label: '1st blank' },
        { key: 'm2', label: '2nd blank' },
        { key: 'm3', label: '3rd blank' },
        { key: 'm4', label: '4th blank' },
      ],
      syllabusObj: [35, 39],
      variants: [
        [1, 1], [2, 2], [3, 3], [4, 4],
        [5, 5], [1, 2], [2, 1], [1, 3],
        [3, 1], [2, 3], [3, 2], [1, 4],
        [4, 1], [2, 5], [5, 2], [3, 4],
      ],
      render([L, R]) {
        const rows = [[L]];
        for (let r = 1; r < 6; r++) {
          const prev = rows[r - 1];
          const cur = [L];
          for (let i = 0; i < prev.length - 1; i++) cur.push(prev[i] + prev[i + 1]);
          cur.push(R);
          rows.push(cur);
        }
        const last = rows[5];
        const htmlRows = rows.slice(0, 5).map((row) =>
          `<div style="text-align:center;letter-spacing:1px;margin:3px 0;font-weight:700;">${row.join('&nbsp;&nbsp;&nbsp;&nbsp;')}</div>`
        ).join('');
        const blankRow = `<div style="text-align:center;margin:6px 0;font-weight:700;">${last[0]}&nbsp;&nbsp;&nbsp;___&nbsp;&nbsp;&nbsp;___&nbsp;&nbsp;&nbsp;___&nbsp;&nbsp;&nbsp;___&nbsp;&nbsp;&nbsp;${last[5]}</div>`;
        return {
          promptHtml: `<div style="margin:6px 0 10px;font-size:15.5px;">${htmlRows}${blankRow}</div>
            <p class="q-text">The arrangement of the numbers above forms a pattern. Use the pattern to write the four missing numbers in the last row.</p>`,
          diagramHtml: '',
          answer: { m1: last[1], m2: last[2], m3: last[3], m4: last[4] },
          solutionHtml: `<b>Answer: ${last[1]}, ${last[2]}, ${last[3]}, ${last[4]}</b> — Each interior number is the sum of the two numbers directly above it: ${rows[4][0]}+${rows[4][1]}=<b>${last[1]}</b>, ${rows[4][1]}+${rows[4][2]}=<b>${last[2]}</b>, ${rows[4][2]}+${rows[4][3]}=<b>${last[3]}</b>, ${rows[4][3]}+${rows[4][4]}=<b>${last[4]}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'd', label: '(a) Card D' },
        { key: 'f', label: '(a) Card F' },
        { key: 'b', label: '(b) Three numbers' },
      ],
      syllabusObj: [39, 87],
      variants: [
        [12, 3, 60], [10, 2, 48], [14, 2, 60], [15, 3, 72],
        [11, 4, 69], [12, 4, 72], [16, 2, 66], [13, 3, 66],
        [20, 5, 105], [15, 5, 90], [18, 3, 81], [14, 4, 78],
        [10, 3, 57], [21, 3, 90], [12, 5, 81], [16, 4, 84],
      ],
      render([a10, d10, target10]) {
        const vals10 = [0, 1, 2, 3, 4, 5, 6].map((i) => a10 + i * d10);
        const fmt = (x10) => (x10 / 10).toFixed(1);
        const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
        const cardHtml = (idx) => {
          const blank = idx === 3 || idx === 5;
          return `<div style="display:inline-block;width:62px;height:44px;border:1.4px solid #111;margin:4px 6px;position:relative;vertical-align:top;background:#fff;">
            <span style="position:absolute;top:2px;left:4px;font-size:12px;font-weight:700;">${labels[idx]}</span>
            <span style="position:absolute;bottom:4px;right:6px;font-size:14.5px;font-weight:700;">${blank ? '' : fmt(vals10[idx])}</span>
          </div>`;
        };
        const triples = [];
        for (let i = 0; i < 7; i++) {
          for (let j = i + 1; j < 7; j++) {
            for (let k = j + 1; k < 7; k++) {
              if (vals10[i] + vals10[j] + vals10[k] === target10) {
                triples.push([fmt(vals10[i]), fmt(vals10[j]), fmt(vals10[k])]);
              }
            }
          }
        }
        const esc = (s) => s.replace('.', '\\.');
        const acceptedB = [triples[0].join(', ')];
        for (const t of triples) {
          const perms = [
            [t[0],t[1],t[2]], [t[0],t[2],t[1]], [t[1],t[0],t[2]],
            [t[1],t[2],t[0]], [t[2],t[0],t[1]], [t[2],t[1],t[0]],
          ];
          for (const p of perms) {
            acceptedB.push(new RegExp(`^${esc(p[0])}\\s*(?:,|\\+|and|\\s)\\s*${esc(p[1])}\\s*(?:,|\\+|and|\\s)\\s*${esc(p[2])}$`, 'i'));
          }
        }
        const ansD = Number((vals10[3] / 10).toFixed(1));
        const ansF = Number((vals10[5] / 10).toFixed(1));
        return {
          promptHtml: `<p class="q-text">Seven cards, A, B, C, D, E, F and G, are shown below. The numbers on the cards form a pattern.</p>
            <div style="margin:6px 0;">${[0,1,2,3].map(cardHtml).join('')}<br>${[4,5,6].map(cardHtml).join('')}</div>
            <p class="q-text">(a) Use the pattern to write the numbers on D and F.<br>(b) Write <b>THREE</b> numbers from the cards above which give a <b>TOTAL</b> of ${fmt(target10)}. Use each card <b>ONCE</b>.</p>`,
          diagramHtml: '',
          answer: { d: ansD, f: ansF, b: acceptedB },
          solutionHtml: `<b>Answer: (a) D = ${fmt(vals10[3])}, F = ${fmt(vals10[5])}; (b) e.g. ${triples[0].join(', ')}</b> — The pattern adds ${fmt(d10)} each time. Valid triples summing to ${fmt(target10)}: ${triples.map((t) => t.join(' + ')).join(' &nbsp;or&nbsp; ')}.`,
        };
      },
    },
    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [69, 90, 95],
      variants: [
        ['John', 40, 1, 2, 1, 5], ['Maya', 50, 2, 5, 1, 4], ['Devon', 60, 1, 4, 3, 10], ['Sita', 80, 1, 2, 1, 4],
        ['Ravi', 100, 3, 10, 1, 5], ['Asha', 60, 1, 5, 1, 4], ['Kyle', 40, 3, 8, 1, 4], ['Priya', 80, 2, 5, 3, 10],
        ['Sean', 50, 1, 2, 3, 10], ['Nadia', 120, 1, 4, 2, 5], ['Tariq', 80, 1, 5, 3, 10], ['Zara', 100, 3, 5, 1, 4],
        ['Liam', 60, 1, 2, 3, 20], ['Tricia', 40, 1, 4, 1, 5], ['Omari', 100, 1, 2, 1, 10], ['Lisa', 80, 3, 10, 1, 4],
      ],
      render([name, money, n1, d1, n2, d2], S) {
        const p1 = (n1 / d1) * 100, p2 = (n2 / d2) * 100;
        const saved = Number((100 - p1 - p2).toFixed(1));
        return {
          promptHtml: `<p class="q-text">${name} had $${money.toFixed(2)}. ${name} spent ${S.frac(n1, d1)} of the money on video games, ${S.frac(n2, d2)} on snacks and saved the remainder. What <b>PER CENT</b> of the money was saved?</p>`,
          diagramHtml: '',
          answer: saved,
          solutionHtml: `<b>Answer: ${saved}%</b> — Spent ${p1}% + ${p2}% = ${p1 + p2}%. Saved = 100% &minus; ${p1 + p2}% = <b>${saved}%</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'number', unit: 'seed beds',
      syllabusObj: [150, 154],
      variants: [
        [12, 8, 3, 4], [15, 8, 3, 4], [16, 9, 4, 3], [18, 10, 3, 5],
        [12, 10, 4, 2], [20, 9, 5, 3], [15, 12, 5, 3], [14, 8, 2, 4],
        [18, 8, 3, 4], [24, 10, 4, 5], [16, 12, 4, 3], [20, 12, 5, 4],
        [15, 10, 3, 5], [21, 8, 3, 4], [18, 12, 6, 4], [24, 9, 4, 3],
      ],
      render([L, W, a, b], S) {
        const opt1 = Math.floor(L / a) * Math.floor(W / b);
        const opt2 = Math.floor(L / b) * Math.floor(W / a);
        const ans = Math.max(opt1, opt2);
        return {
          promptHtml: `<p class="q-text">The rectangular garden shown below is ${L} m long and ${W} m wide. What is the <b>LARGEST</b> number of rectangular seed beds ${a} m by ${b} m that can be made in the garden?</p>`,
          diagramHtml: S.rectDim(`${L} m`, `${W} m`),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} seed beds</b> — Garden area = ${L} &times; ${W} = ${L * W} m&sup2;; each bed = ${a} &times; ${b} = ${a * b} m&sup2;. Packing ${L} m &divide; ${a} m &times; ${W} m &divide; ${b} m gives <b>${ans}</b> seed beds.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'm²',
      syllabusObj: [150, 153, 154],
      variants: [
        [5, 4, 4, 3], [6, 5, 4, 3], [7, 5, 5, 3], [8, 6, 5, 4],
        [6, 4, 4, 2], [9, 6, 6, 4], [7, 6, 5, 4], [8, 5, 6, 3],
        [10, 6, 7, 4], [9, 5, 6, 3], [8, 7, 6, 5], [10, 8, 7, 5],
        [7, 4, 5, 2], [9, 7, 6, 4], [11, 6, 8, 4], [12, 8, 9, 5],
      ],
      render([rL, rW, cL, cW], S) {
        const room = rL * rW, rug = cL * cW, ans = room - rug;
        return {
          promptHtml: `<p class="q-text">A rug is ${cL} m long and ${cW} m wide. It is placed in the centre of the floor of a room ${rL} m long and ${rW} m wide. Calculate the area of the floor that is <b>NOT</b> covered by the rug.</p>`,
          diagramHtml: S.rectDim(`${rL} m`, `${rW} m`),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Floor area = ${rL} &times; ${rW} = ${room} m&sup2;. Rug area = ${cL} &times; ${cW} = ${rug} m&sup2;. Uncovered area = ${room} &minus; ${rug} = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) t =', unit: 'cm' },
        { key: 'b', label: '(b) v =', unit: 'cm' },
        { key: 'c', label: '(c) Perimeter =', unit: 'cm' },
      ],
      syllabusObj: [115, 144],
      variants: [
        14, 7, 21, 28, 35, 42, 49, 56,
        63, 70, 77, 84, 91, 98, 105, 112,
      ],
      render(d) {
        const t = d;
        const v = (11 * d) / 7;
        const perim = d + d + v;
        const svg = `<svg viewBox="0 0 240 132" width="228" height="126" aria-label="Equilateral triangle and semicircle">
          <path d="M96,24 A42,42 0 0,0 96,108 Z" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>
          <polygon points="96,24 169,66 96,108" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>
          <line x1="96" y1="24" x2="96" y2="108" stroke="#111" stroke-width="1.4" stroke-dasharray="4,3"/>
          <text x="86" y="70" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${d} cm</text>
          <text x="44" y="70" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700"><i>v</i> cm</text>
          <text x="142" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="700"><i>t</i></text>
          <text x="142" y="106" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The shape below consists of an equilateral triangle and a semicircle (use &pi; = 22/7).</p>
            <p class="q-text">(a) Write down the value of <i>t</i>.<br>(b) The length of the curved portion is <i>v</i> cm. Find the value of <i>v</i>.<br>(c) Calculate the perimeter of the shape.</p>`,
          diagramHtml: svg,
          answer: { a: t, b: v, c: perim },
          solutionHtml: `<b>Answer: (a) ${t} cm, (b) ${v} cm, (c) ${perim} cm</b> — (a) Equilateral triangle has equal sides, so <i>t</i> = <b>${t}</b>. (b) Semicircle arc = &frac12; &times; (22/7) &times; ${d} = <b>${v}</b>. (c) Perimeter = ${d} + ${d} + ${v} = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Shaded squares in 5th shape' },
        { key: 'b', label: '(b) Area of target shape', unit: 'cm²' },
      ],
      syllabusObj: [37, 119, 150],
      variants: [
        ['sq', 1, 7], ['sq', 1, 6], ['sq', 1, 8], ['sq', 1, 9],
        ['sq', 1, 10], ['sq', 1, 11], ['sq', 1, 12], ['sq', 2, 7],
        ['sq', 2, 6], ['sq', 2, 8], ['sq', 4, 6], ['sq', 4, 7],
        ['rect', 1, 7], ['rect', 1, 6], ['rect', 1, 8], ['rect', 2, 7],
      ],
      render([kind, unitArea, targetN]) {
        const dims = (k) => (kind === 'sq' ? [k, k] : [k, k + 1]);
        const s = 13;
        let shapesSvg = '';
        let xOff = 8;
        const labels = ['1st', '2nd', '3rd', '4th'];
        for (let k = 1; k <= 4; k++) {
          const [h, w] = dims(k);
          shapesSvg += `<text x="${xOff + (w * s) / 2}" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${labels[k - 1]}</text>`;
          for (let r = 0; r < h; r++) {
            for (let c = 0; c < w; c++) {
              shapesSvg += `<rect x="${xOff + c * s}" y="${20 + r * s}" width="${s}" height="${s}" fill="#9ca3af" stroke="#111" stroke-width="1"/>`;
            }
          }
          xOff += w * s + 18;
        }
        const [h5, w5] = dims(5);
        const [hT, wT] = dims(targetN);
        const cnt5 = h5 * w5;
        const areaT = hT * wT * unitArea;
        let blankGrid = '';
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 9; c++) {
            blankGrid += `<rect x="${12 + c * 18}" y="${86 + r * 18}" width="18" height="18" fill="#fff" stroke="#111" stroke-width="0.9"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${Math.max(290, xOff)} 204" width="320" height="200" aria-label="Growing square pattern">${shapesSvg}${blankGrid}</svg>`;
        const ord = targetN === 6 ? '6th' : targetN === 7 ? '7th' : targetN === 8 ? '8th' : targetN === 9 ? '9th' : `${targetN}th`;
        return {
          promptHtml: `<p class="q-text">A pattern of shapes is formed by shading squares on a grid as shown below. Each small square has an area of ${unitArea} sq. cm.</p>
            <p class="q-text">(a) How many small squares are shaded in the 5th shape of this pattern?<br>(b) Calculate the area of the ${ord} shape when the pattern is continued.</p>`,
          diagramHtml: svg,
          answer: { a: cnt5, b: areaT },
          solutionHtml: `<b>Answer: (a) ${cnt5} squares (${h5} &times; ${w5}), (b) ${areaT} cm&sup2;</b> — The ${ord} shape is ${hT} &times; ${wT} = ${hT * wT} squares; ${hT * wT} &times; ${unitArea} cm&sup2; = <b>${areaT} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Direction' },
        { key: 'b', label: '(b) Angle', unit: '°' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [1, 'clockwise', 3, 4], [0, 'clockwise', 3, 4], [2, 'clockwise', 3, 4], [3, 'clockwise', 1, 2],
        [4, 'clockwise', 1, 4], [5, 'clockwise', 3, 4], [6, 'clockwise', 1, 2], [7, 'clockwise', 1, 4],
        [1, 'anti-clockwise', 3, 4], [0, 'anti-clockwise', 1, 4], [2, 'clockwise', 1, 4], [3, 'clockwise', 3, 4],
        [1, 'clockwise', 1, 2], [5, 'anti-clockwise', 1, 2], [7, 'clockwise', 3, 4], [4, 'anti-clockwise', 3, 4],
      ],
      render([startIdx, dir, fn, fd], S) {
        const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const steps = (fn * 8) / fd;
        const delta = dir === 'clockwise' ? steps : -steps;
        const endIdx = ((startIdx + delta) % 8 + 8) % 8;
        const nextIdx = ((startIdx + (dir === 'clockwise' ? 1 : -1)) % 8 + 8) % 8;
        const deg = (fn * 360) / fd;
        const cx = 82, cy = 82, r = 64;
        let ticks = '';
        dirs.forEach((d, i) => {
          const rad = (i * 45 - 90) * Math.PI / 180;
          ticks += `<line x1="${(cx + (r - 6) * Math.cos(rad)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(rad)).toFixed(1)}" x2="${(cx + r * Math.cos(rad)).toFixed(1)}" y2="${(cy + r * Math.sin(rad)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          ticks += `<text x="${(cx + (r - 17) * Math.cos(rad)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(rad) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${d}</text>`;
        });
        const aRad = (startIdx * 45 - 90) * Math.PI / 180;
        const ax = cx + 36 * Math.cos(aRad), ay = cy + 36 * Math.sin(aRad);
        const svg = `<svg viewBox="0 0 164 164" width="154" height="154" aria-label="8-point compass pointing to ${dirs[startIdx]}">
          <defs><marker id="cmp-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${ticks}
          <line x1="${cx}" y1="${cy}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#111" stroke-width="2.1" marker-end="url(#cmp-arr)"/>
          <circle cx="${cx}" cy="${cy}" r="3.2" fill="#111"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The arrow in the compass shown below is pointing to <b>${dirs[startIdx]}</b>. The arrow moves <b>${dir}</b> from ${dirs[startIdx]} (through ${dirs[nextIdx]}) for ${S.frac(fn, fd)} of a complete turn.</p>
            <p class="q-text">(a) To which letter(s) is the arrow now pointing?<br>(b) Through what angle, in degrees, does the arrow turn?</p>`,
          diagramHtml: svg,
          answer: { a: [dirs[endIdx], dirs[endIdx].toLowerCase()], b: deg },
          solutionHtml: `<b>Answer: (a) ${dirs[endIdx]}, (b) ${deg}&deg;</b> — ${fn}/${fd} of a complete turn = ${fn}/${fd} &times; 360&deg; = <b>${deg}&deg;</b> (${steps} eighth-turns ${dir} from ${dirs[startIdx]} to <b>${dirs[endIdx]}</b>).`,
        };
      },
    },
    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'open_rubric',
      syllabusObj: [108, 125],
      variants: [
        [2, 0, 2, 3, 'down', 3],
        [2, 3, 2, 0, 'up', 3],
        [0, 1, 3, 1, 'right', 3],
        [3, 1, 0, 1, 'left', 3],
        [1, 0, 1, 2, 'down', 2],
        [3, 0, 3, 3, 'down', 3],
        [0, 2, 4, 2, 'right', 4],
        [4, 2, 0, 2, 'left', 4],
        [1, 3, 1, 1, 'up', 2],
        [0, 0, 2, 0, 'right', 2],
        [4, 0, 4, 2, 'down', 2],
        [2, 2, 2, 0, 'up', 2],
        [1, 1, 4, 1, 'right', 3],
        [4, 1, 1, 1, 'left', 3],
        [0, 0, 0, 3, 'down', 3],
        [3, 3, 3, 0, 'up', 3],
      ],
      render([ax, ay, bx, by, dir, dist]) {
        const cols = 6, rows = 5, s = 32, ox = 14, oy = 14;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#666" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#666" stroke-width="0.9"/>`;
        const tri = (x, y, lbl) => {
          const pts = `${ox + (x + 2) * s},${oy + y * s} ${ox + x * s},${oy + (y + 2) * s} ${ox + (x + 2) * s},${oy + (y + 2) * s}`;
          return `<polygon points="${pts}" fill="#cbd5e1" stroke="#111" stroke-width="1.7"/>
            <text x="${ox + (x + 1.4) * s}" y="${oy + (y + 1.5) * s}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>`;
        };
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="224" height="190" aria-label="Triangle translation A to B">${g}${tri(ax, ay, 'A')}${tri(bx, by, 'B')}</svg>`;
        return {
          promptHtml: '<p class="q-text">The diagram below shows the positions, <b>A</b> and <b>B</b>, of a triangle on a 1-unit grid. Describe <b>COMPLETELY</b> the movement of the triangle from <b>A</b> to <b>B</b>.</p>',
          diagramHtml: svg,
          answer: null,
          solutionHtml: `<b>Model Answer (3 marks):</b> A <b>slide (translation)</b> of <b>${dist} units</b> vertically/horizontally <b>${dir}</b> (1 mark for slide/translation, 1 mark for distance = ${dist} units, 1 mark for direction = ${dir}).`,
        };
      },
    },
    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [109, 111, 112],
      variants: [
        [[5,1], [7,3], [3,4]], [[4,1], [7,2], [5,4]], [[3,1], [6,2], [4,4]], [[5,1], [7,2], [4,4]],
        [[4,0], [7,2], [5,4]], [[3,1], [7,1], [5,4]], [[2,1], [6,2], [5,4]], [[5,0], [7,2], [3,4]],
        [[4,1], [7,3], [3,4]], [[5,1], [8,3], [4,4]], [[4,0], [6,2], [3,4]], [[3,0], [6,2], [4,4]],
        [[5,1], [7,3], [2,4]], [[4,1], [6,3], [2,4]], [[6,1], [8,3], [4,4]], [[3,1], [5,3], [2,4]],
      ],
      render([P, Q, R]) {
        const Spt = [P[0] + R[0] - Q[0], P[1] + R[1] - Q[1]];
        const cols = 8, rows = 5, cell = 34, ox = 16, oy = 16;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#cbd5e1" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#cbd5e1" stroke-width="0.9"/>`;
        let dots = '';
        for (let c = 0; c <= cols; c++) {
          for (let r = 0; r <= rows; r++) {
            dots += `<circle cx="${ox + c * cell}" cy="${oy + r * cell}" r="2.2" fill="#334155"/>`;
          }
        }
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const solPts = [P, Spt, R];
        return {
          promptHtml: '<p class="q-text">The following diagram shows two sides of an incomplete shape. Complete the shape shown in the diagram by connecting suitable dots to form a <b>quadrilateral with opposite sides equal and parallel</b> (click one open endpoint, the missing 4th dot, then the other endpoint).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="310" height="206" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="${cols}" data-maxr="${rows}">
            ${g}${dots}
            <polyline points="${toStr([P, Q, R])}" fill="none" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(solPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: solPts,
          solutionHtml: `<b>Answer (3 marks):</b> To form a parallelogram, the 4th corner is at grid dot <b>(${Spt[0]}, ${Spt[1]})</b>, joining (${P[0]},${P[1]}) &rarr; (${Spt[0]},${Spt[1]}) &rarr; (${R[0]},${R[1]}).`,
        };
      },
    },
    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number', unit: 'desks',
      syllabusObj: [31, 180],
      variants: [
        ['Santa Flora Primary School', [40, 36, 38, 42, 40], 35, 2],
        ['San Juan Primary School', [38, 34, 40, 36, 42], 40, 2],
        ['Arima Boys Primary School', [44, 38, 42, 40, 36], 45, 2],
        ['Siparia Primary School', [36, 32, 38, 34, 40], 32, 2],
        ['Couva Primary School', [42, 40, 36, 44, 38], 50, 2],
        ['Chaguanas Primary School', [46, 42, 40, 38, 44], 48, 2],
        ['Rio Claro Primary School', [34, 36, 32, 38, 36], 30, 2],
        ['Mayaro Primary School', [32, 30, 36, 34, 38], 28, 2],
        ['Sangre Grande Primary School', [44, 42, 46, 40, 38], 55, 2],
        ['Point Fortin Primary School', [38, 36, 34, 40, 42], 42, 2],
        ['Tunapuna Primary School', [48, 44, 42, 46, 40], 60, 2],
        ['Princes Town Primary School', [40, 38, 44, 36, 42], 46, 2],
        ['Marabella Primary School', [36, 34, 38, 40, 32], 38, 2],
        ['Curepe Primary School', [42, 36, 40, 38, 44], 44, 2],
        ['Roxborough Primary School', [30, 32, 34, 36, 28], 25, 2],
        ['Scarborough Primary School', [45, 39, 42, 36, 48], 40, 3],
      ],
      render([school, counts, have, perDesk]) {
        const tot = counts.reduce((a, b) => a + b, 0);
        const need = tot / perDesk;
        const ans = need - have;
        return {
          promptHtml: `<p class="q-text"><b>Students in ${school}</b></p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Class</th><th>Number of Students</th></tr>
              ${counts.map((c, i) => `<tr><td>STD ${i + 1}</td><td>${c}</td></tr>`).join('')}
            </table>
            <p class="q-text">${school} has ${have} desks. Each desk can seat ${perDesk} students. How many <b>MORE</b> similar desks are needed in order to seat <b>ALL</b> the students from Standard 1 to Standard 5?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} desks</b> — Total students = ${counts.join(' + ')} = ${tot}. Desks needed = ${tot} &divide; ${perDesk} = ${need}. More desks needed = ${need} &minus; ${have} = <b>${ans} desks</b>.`,
        };
      },
    },
    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total sales', prefix: '$' },
        { key: 'b', label: '(b) March sales (height of March bar)', prefix: '$' },
      ],
      syllabusObj: [179, 188, 189],
      variants: [
        [3000, 3000, 4500, 2500], [3500, 4000, 4500, 3000], [2500, 2000, 3500, 1500], [4000, 4500, 5000, 3500],
        [3000, 2500, 4000, 2000], [3250, 3500, 4000, 2500], [2750, 3000, 3500, 2000], [3500, 3000, 5000, 2500],
        [3000, 3500, 4000, 1500], [3750, 4000, 4500, 3500], [2500, 3000, 3500, 1500], [3250, 2500, 4500, 3000],
        [3500, 4500, 4000, 2500], [2750, 2000, 4000, 2500], [3000, 4000, 3500, 2000], [3750, 3500, 5000, 4000],
      ],
      render([mean, jan, feb, apr], S) {
        const tot = mean * 4;
        const mar = tot - (jan + feb + apr);
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">The incomplete diagram below shows the monthly sales of scooters for the months January to April. The mean monthly sale for the period, January to April, is <b>$${fmt(mean)}</b>.</p>
            <p class="q-text">(a) Calculate the <b>TOTAL</b> sales for the period.<br>(b) What should be the height (in $) of the bar for the month of <b>March</b> to complete the diagram?</p>`,
          diagramHtml: S.barChart('Sales of Scooters', 'Months', 'Sales in dollars ($)', [['Jan', jan], ['Feb', feb], ['Mar', 0], ['Apr', apr]], 5000, 1000),
          answer: { a: tot, b: mar },
          solutionHtml: `<b>Answer: (a) $${fmt(tot)}, (b) $${fmt(mar)}</b> — (a) Total = 4 &times; $${fmt(mean)} = <b>$${fmt(tot)}</b>. (b) Jan + Feb + Apr = $${fmt(jan)} + $${fmt(feb)} + $${fmt(apr)} = $${fmt(jan + feb + apr)}. March = $${fmt(tot)} &minus; $${fmt(jan + feb + apr)} = <b>$${fmt(mar)}</b>.`,
        };
      },
    },
  ],
};
