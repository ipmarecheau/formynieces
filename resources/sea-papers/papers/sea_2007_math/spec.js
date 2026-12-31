/**
 * ============================================================================
 * T&T SEA 2007 Mathematics (04234011/T&T SEA 2007/1) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2007,
  code: '04234011/T&T SEA 2007/1',
  title: 'T&T SEA 2007 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 91],
      variants: [
        [3,4], [1,2], [1,4], [1,5], [2,5], [3,5], [4,5], [3,10],
        [7,10], [9,10], [1,20], [3,20], [7,20], [9,20], [11,20], [17,25],
      ],
      render([n, d], S) {
        const ans = Math.round((n / d) * 100);
        return {
          promptHtml: `<p class="q-text">Express ${S.frac(n, d)} as a percentage.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(n, d)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [[3,10000],[5,100],[7,10],[2,1]],
        [[4,10000],[6,100],[8,10],[3,1]],
        [[7,10000],[2,1000],[5,10],[9,1]],
        [[5,10000],[9,100],[1,10],[4,1]],
        [[2,10000],[8,1000],[3,100],[6,1]],
        [[6,10000],[4,100],[9,10],[5,1]],
        [[8,10000],[1,1000],[7,10],[3,1]],
        [[9,10000],[3,100],[4,10],[8,1]],
        [[1,10000],[7,1000],[6,100],[2,1]],
        [[4,10000],[2,100],[5,10],[7,1]],
        [[6,10000],[5,1000],[8,10],[1,1]],
        [[3,10000],[9,100],[2,10],[6,1]],
        [[7,10000],[4,100],[6,10],[9,1]],
        [[5,10000],[3,1000],[1,100],[8,1]],
        [[2,10000],[7,100],[3,10],[5,1]],
        [[8,10000],[6,100],[4,10],[2,1]],
      ],
      render(terms) {
        const ans = terms.reduce((a, [d, p]) => a + d * p, 0);
        const expr = terms.map(([d, p]) => `(${d} &times; ${p})`).join(' + ');
        return {
          promptHtml: `<p class="q-text">Write the numeral which represents<br>${expr}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${terms.map(([d, p]) => d * p).join(' + ')} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [587,18], [463,16], [629,14], [514,19], [738,15], [492,17], [645,13], [576,24],
        [389,23], [712,16], [534,18], [678,12], [459,21], [824,14], [396,25], [615,17],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">CALCULATE: &nbsp; ${a} &times; ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [71, 72],
      variants: [
        [2,5], [1,5], [3,5], [4,5], [1,4], [3,4], [1,2], [3,10],
        [7,10], [9,10], [1,8], [3,8], [5,8], [7,8], [3,20], [7,20],
      ],
      render([n, d], S) {
        const ans = Number((n / d).toFixed(3));
        return {
          promptHtml: `<p class="q-text">Express ${S.frac(n, d)} as a decimal number.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n} &divide; ${d} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [60, 63],
      variants: [
        [8,4,1,2], [8,3,1,2], [8,5,1,4], [8,2,3,4], [6,4,1,2], [6,3,1,3], [6,5,2,3], [8,6,1,2],
        [10,3,1,2], [10,4,1,5], [12,2,1,2], [12,3,1,4], [8,3,3,4], [6,5,1,2], [10,2,3,5], [12,4,1,3],
      ],
      render([slices, w, fn, fd], S) {
        const ans = Math.round((w + fn / fd) * slices);
        const cx = 60, cy = 60, r = 48;
        let wedges = '';
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
          const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const fill = i === Math.floor(slices * 0.375) ? '#374151' : '#fff';
          wedges += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#111" stroke-width="1.3"/>`;
        }
        return {
          promptHtml: `<p class="q-text">A whole pizza is cut into ${slices} equal slices as shown in the diagram.</p>`,
          diagramHtml: `<svg viewBox="0 0 120 120" width="112" height="112" aria-label="Pizza cut into ${slices} slices">${wedges}</svg>
            <p class="q-text" style="margin-top:6px;">How many slices can be cut from ${S.mixed(w, fn, fd)} pizzas of the SAME size?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} slices</b> — ${w} &times; ${slices} = ${w * slices} slices, plus ${S.frac(fn, fd)} &times; ${slices} = ${Math.round((fn / fd) * slices)} slices; total = ${w * slices} + ${Math.round((fn / fd) * slices)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16, 19],
      variants: [
        ['Carla','brother','stickers',35,89], ['Devon','sister','marbles',42,76], ['Sonia','friend','stamps',28,95],
        ['Marcus','cousin','cards',47,68], ['Priya','brother','beads',53,84], ['Aiden','sister','stickers',39,92],
        ['Nadia','friend','buttons',64,79], ['Kyle','brother','marbles',29,87], ['Tessa','cousin','shells',45,78],
        ['Liam','sister','cards',56,69], ['Anika','friend','stickers',33,98], ['Jared','brother','coins',48,85],
        ['Maya','sister','beads',61,74], ['Rohan','cousin','stamps',37,96], ['Zara','friend','stickers',52,88],
        ['Noah','brother','marbles',44,77],
      ],
      render([name, rel, item, gave, left]) {
        const ans = gave + left;
        const fem = ['Carla','Sonia','Priya','Nadia','Tessa','Anika','Maya','Zara'].includes(name);
        return {
          promptHtml: `<p class="q-text">${name} gave ${fem ? 'her' : 'his'} ${rel} ${gave} ${item}. ${fem ? 'She' : 'He'} has ${left} ${item} left. How many ${item} did ${name} have at FIRST?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${gave} + ${left} = <b>${ans}</b> ${item}.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [82, 87],
      variants: [
        ['Brian','Sunil',45.37,36.5], ['Alicia','Kerry',42.84,35.6], ['Derrick','Toby',51.25,43.8],
        ['Shania','Leah',38.62,29.9], ['Gavin','omar',48.15,39.4], ['Rhea','Nina',44.73,37.8],
        ['Tariq','Sean',53.46,46.7], ['Chloe','Tara',41.28,34.5], ['Dante','Paul',49.64,41.9],
        ['Meera','Sita',46.52,38.7], ['Andre','Mark',52.19,44.6], ['Kayla','Jade',39.85,32.9],
        ['Vimal','Raj',47.33,39.8], ['Elena','Rina',43.41,36.6], ['Colin','Dave',54.27,45.8],
        ['Sasha','Dana',40.96,33.4],
      ],
      render([n1, n2, w1, w2]) {
        const p2 = n2.charAt(0).toUpperCase() + n2.slice(1);
        const ans = Number((w1 - w2).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} weighs ${w1.toFixed(2)} kilograms and ${p2} weighs ${w2.toFixed(1)} kilograms. How many kilograms heavier is ${n1} than ${p2}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} kg</b> — ${w1.toFixed(2)} &minus; ${w2.toFixed(2)} = <b>${ans.toFixed(2)} kg</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [4,12], [5,14], [6,15], [3,11], [7,16], [8,19], [9,21], [5,18],
        [6,20], [4,17], [7,22], [8,25], [9,17], [10,24], [3,15], [6,13],
      ],
      render([sq, sum]) {
        const ans = sum - sq;
        return {
          promptHtml: `<p class="q-text">&#9744; and &#9651; represent 2 numbers.<br>If &#9744; &times; &#9744; = ${sq * sq} and &#9744; + &#9651; = ${sum}, what is the value of &#9651;?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Since ${sq} &times; ${sq} = ${sq * sq}, &#9744; = ${sq}. Then &#9651; = ${sum} &minus; ${sq} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cents',
      syllabusObj: [14, 15],
      variants: [
        ['Amy',[25,10,25,5,25],100], ['Ben',[25,25,10,10,5],100], ['Lina',[25,25,25,10,10],100],
        ['Sam',[25,10,10,25,5],100], ['Ria',[25,25,10,5,10],100], ['Leo',[25,10,25,25,10],100],
        ['Tia',[10,25,10,25,5],100], ['Max',[25,25,25,5,10],100], ['Zoe',[25,10,25,10,25],100],
        ['Ian',[25,5,25,10,10],100], ['Ava',[50,25,5,5,5],100], ['Roy',[50,25,10,5,5],100],
        ['Kim',[25,25,5,10,10],100], ['Jay',[50,10,5,5,5],100], ['Mia',[25,10,10,5,25],100],
        ['Eli',[50,10,10,10,10],100],
      ],
      render([name, coins, totalCents]) {
        const sum = coins.reduce((a, b) => a + b, 0);
        const ans = totalCents - sum;
        const pos = [[55,34],[145,34],[235,34],[95,88],[195,88],[145,138]];
        const rad = (c) => (c >= 50 ? 27 : c === 25 ? 25 : c === 10 ? 21 : 23);
        const items = [coins[0], coins[1], coins[2], coins[3], null, coins[4]];
        const svgCoins = items.map((c, i) => {
          const [cx, cy] = pos[i];
          const r = c === null ? 22 : rad(c);
          return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.3"/>` +
            (c === null ? '' : `<text x="${cx}" y="${cy - 1}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c}</text><text x="${cx}" y="${cy + 11}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">cents</text>`);
        }).join('');
        return {
          promptHtml: `<p class="q-text">${name} has the coins shown in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 290 174" width="275" height="165" aria-label="Coins box">
            <rect x="6" y="4" width="278" height="166" rx="16" fill="#fff" stroke="#111" stroke-width="1.4"/>
            ${svgCoins}
          </svg>
          <p class="q-text" style="margin-top:6px;">The total value of all the coins is $${(totalCents / 100).toFixed(2)}. What is the value of the unmarked coin?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cents</b> — Known coins = ${coins.join(' + ')} = ${sum} cents. Unmarked coin = ${totalCents} &minus; ${sum} = <b>${ans} cents</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134],
      variants: [
        [2,1,4], [3,1,2], [1,3,4], [4,1,5], [2,3,4], [5,1,2], [3,2,5], [1,1,4],
        [4,3,4], [2,1,2], [3,3,5], [5,1,4], [1,4,5], [6,1,2], [2,3,8], [3,5,8],
      ],
      render([w, fn, fd], S) {
        const ans = Math.round((w + fn / fd) * 1000);
        return {
          promptHtml: `<p class="q-text">${S.mixed(w, fn, fd)} kilometres = _________ metres</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — 1 km = 1000 m. ${w} km = ${w * 1000} m and ${S.frac(fn, fd)} km = ${Math.round((fn / fd) * 1000)} m; total = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [89, 96],
      variants: [
        ['television',3000,15], ['refrigerator',4000,15], ['sofa',2400,15], ['laptop',3600,15],
        ['stove',2800,15], ['washer',3200,15], ['television',2000,15], ['bicycle',1600,15],
        ['tablet',1800,15], ['bed',2600,15], ['stereo',1200,15], ['television',5000,12],
        ['laptop',4500,12], ['refrigerator',3500,12], ['oven',2500,12], ['microwave',800,15],
      ],
      render([item, price, vat]) {
        const ans = Number(((price * vat) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The ${item} below costs $${price.toFixed(2)}. If VAT is charged at ${vat}% of the cost, how much money will the customer pay in VAT?</p>`,
          diagramHtml: `<svg viewBox="0 0 320 120" width="300" height="112" aria-label="${item} price tag">
            <rect x="20" y="14" width="166" height="84" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="34" y="24" width="138" height="60" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="103" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700">$${price.toFixed(2)}</text>
            <polygon points="48,98 158,98 166,112 40,112" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <path d="M186,18 Q200,14 210,24" fill="none" stroke="#111" stroke-width="1.2"/>
            <rect x="210" y="18" width="82" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">VAT ${vat}%</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${vat}% of $${price.toFixed(2)} = (${vat}/100) &times; ${price} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [[[0,2],[1,1]], [[0,0,'bl'],[0,1,'br'],[2,0,'bl'],[2,2,'tr']], [[1,0,'/']]],
        [[[0,0],[1,1],[2,2]], [[0,2,'bl'],[2,0,'tr']], []],
        [[[0,1],[1,0],[1,2]], [[0,0,'br'],[2,1,'tl']], []],
        [[[0,0],[0,2],[2,0],[2,2]], [[1,1,'bl'],[1,1,'tr']], []],
        [[[1,0],[1,1],[1,2]], [[0,0,'br'],[0,2,'bl'],[2,0,'tr'],[2,2,'tl']], []],
        [[[0,1],[1,1],[2,1]], [[0,0,'br'],[2,2,'tl']], []],
        [[[0,0],[1,1]], [[0,1,'bl'],[1,0,'tr'],[1,2,'bl'],[2,1,'tr'],[2,2,'tl']], []],
        [[[0,2],[1,0],[2,1]], [[0,0,'bl'],[1,2,'tr'],[2,0,'br']], []],
        [[[0,0],[0,1],[2,2]], [[1,0,'br'],[1,1,'tl'],[1,2,'bl'],[2,0,'tr']], []],
        [[[1,1],[2,0],[2,2]], [[0,0,'br'],[0,1,'bl'],[0,2,'tr'],[1,0,'tl']], []],
        [[[0,0],[1,2],[2,0]], [[0,1,'br'],[1,1,'bl'],[2,1,'tl'],[2,2,'tr']], []],
        [[[0,2],[1,1],[2,0]], [[0,0,'br'],[0,1,'tl'],[1,2,'bl'],[2,2,'tl']], []],
        [[[0,1],[1,1],[1,2],[2,0]], [[0,0,'bl'],[2,2,'tr']], []],
        [[[0,0],[0,2],[1,1]], [[1,0,'br'],[1,2,'tl'],[2,1,'bl']], []],
        [[[1,0],[2,1],[2,2]], [[0,0,'br'],[0,2,'bl'],[1,1,'tr']], []],
        [[[0,0],[1,1],[2,1],[2,2]], [[0,2,'bl'],[1,0,'tr'],[1,2,'br']], []],
      ],
      render([fulls, halves, decors]) {
        const s = 44, ox = 12, oy = 12;
        const pid = `hatch12_${fulls.length}_${halves.length}`;
        let shapes = '';
        fulls.forEach(([r, c]) => {
          shapes += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="url(#${pid})" stroke="#111" stroke-width="1.2"/>`;
        });
        halves.forEach(([r, c, corner]) => {
          const x = ox + c * s, y = oy + r * s;
          let pts = '';
          if (corner === 'bl') pts = `${x},${y} ${x},${y + s} ${x + s},${y + s}`;
          if (corner === 'tr') pts = `${x},${y} ${x + s},${y} ${x + s},${y + s}`;
          if (corner === 'br') pts = `${x + s},${y} ${x + s},${y + s} ${x},${y + s}`;
          if (corner === 'tl') pts = `${x},${y} ${x + s},${y} ${x},${y + s}`;
          shapes += `<polygon points="${pts}" fill="url(#${pid})" stroke="#111" stroke-width="1.2"/>`;
        });
        decors.forEach(([r, c, dir]) => {
          const x = ox + c * s, y = oy + r * s;
          shapes += dir === '/'
            ? `<line x1="${x}" y1="${y + s}" x2="${x + s}" y2="${y}" stroke="#111" stroke-width="1.2"/>`
            : `<line x1="${x}" y1="${y}" x2="${x + s}" y2="${y + s}" stroke="#111" stroke-width="1.2"/>`;
        });
        let grid = '';
        for (let i = 0; i <= 3; i++) {
          grid += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy + 3 * s}" stroke="#111" stroke-width="1.5"/>`;
          grid += `<line x1="${ox}" y1="${oy + i * s}" x2="${ox + 3 * s}" y2="${oy + i * s}" stroke="#111" stroke-width="1.5"/>`;
        }
        const ans = Number((fulls.length + halves.length * 0.5).toFixed(1));
        return {
          promptHtml: `<p class="q-text">In the figure below EACH square represents 1 cm&sup2;.</p>`,
          diagramHtml: `<svg viewBox="0 0 156 178" width="152" height="174" aria-label="Shaded 3 by 3 grid">
            <defs><pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1.6"/></pattern></defs>
            <rect x="${ox}" y="${oy}" width="${3 * s}" height="${3 * s}" fill="#fff" stroke="#111" stroke-width="1.8"/>
            ${shapes}${grid}
            <text x="78" y="166" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Figure 1</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">The area of the shaded region is</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — ${fulls.length} whole square(s) (${fulls.length} cm&sup2;) + ${halves.length} half-square triangles (${(halves.length * 0.5).toFixed(1)} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [6,6.0,12.0,'Eraser'], [4,4.0,9.1,'Eraser'], [5,5.0,11.8,'Eraser'], [3,3.0,7.9,'Pencil'],
        [2,2.0,9.2,'Chalk'], [6,6.1,10.9,'Eraser'], [5,5.2,13.0,'Crayon'], [4,4.0,11.1,'Eraser'],
        [7,7.0,12.9,'Eraser'], [3,3.1,10.0,'Marker'], [6,6.0,10.2,'Eraser'], [5,5.0,9.8,'Chalk'],
        [2,2.1,7.0,'Eraser'], [4,4.2,12.0,'Crayon'], [3,3.0,11.1,'Pencil'], [6,6.0,13.9,'Ruler clip'],
      ],
      render([startCm, objS, objE, label]) {
        const ans = Math.round(objE - objS);
        const pxPerCm = 30, ox = 24;
        let ticks = '', labels = '';
        for (let i = 0; i <= 16; i++) {
          const x = ox + i * (pxPerCm / 2);
          const isCm = i % 2 === 0;
          ticks += `<line x1="${x}" y1="54" x2="${x}" y2="${isCm ? 64 : 60}" stroke="#111" stroke-width="${isCm ? 1.3 : 1}"/>`;
          if (isCm) labels += `<text x="${x}" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${startCm + i / 2}</text>`;
        }
        const ex1 = ox + (objS - startCm) * pxPerCm;
        const ex2 = ox + (objE - startCm) * pxPerCm;
        return {
          promptHtml: `<p class="q-text">What is the length of the ${label.toLowerCase()} to the NEAREST cm?</p>`,
          diagramHtml: `<svg viewBox="0 0 300 106" width="290" height="102" aria-label="Centimetre rule with ${label}">
            <rect x="${ex1.toFixed(1)}" y="14" width="${(ex2 - ex1).toFixed(1)}" height="34" rx="7" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/>
            <text x="${((ex1 + ex2) / 2).toFixed(1)}" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${label}</text>
            <path d="M12,54 L286,54 L286,84 L12,84 L17,76 L11,69 L17,62 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${ticks}${labels}
            <text x="150" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Centimetre rule</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — From ${objS.toFixed(1)} cm to ${objE.toFixed(1)} cm is ${(objE - objS).toFixed(1)} cm, which rounds to <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        ['Tim',7,10,'a.m.',1,20], ['Sara',7,15,'a.m.',1,25], ['Devon',6,45,'a.m.',1,30], ['Mina',7,20,'a.m.',1,35],
        ['Carl',7,35,'a.m.',1,15], ['Nia',6,50,'a.m.',1,40], ['Raj',7,25,'a.m.',1,45], ['Toya',8,10,'a.m.',1,35],
        ['Liam',7,40,'a.m.',1,25], ['Ana',6,30,'a.m.',1,50], ['Luke',7,5,'a.m.',1,35], ['Zara',7,50,'a.m.',1,20],
        ['Omar',6,55,'a.m.',1,30], ['Jade',7,15,'a.m.',1,55], ['Sean',8,5,'a.m.',1,40], ['Kira',7,30,'a.m.',1,45],
      ],
      render([name, sh, sm, ap, dh, dm]) {
        const tot = sh * 60 + sm + dh * 60 + dm;
        const eh = Math.floor(tot / 60);
        const em = tot % 60;
        const pad = (x) => String(x).padStart(2, '0');
        const tCore = `${eh}:${pad(em)}`;
        const apNoDot = ap.replace(/\./g, '');
        return {
          promptHtml: `<p class="q-text">${name} left for school at ${sh}:${pad(sm)} ${ap} The journey took ${dh} hour and ${dm} minutes. At what time did ${['Tim','Devon','Carl','Raj','Liam','Luke','Omar','Sean'].includes(name) ? 'he' : 'she'} arrive at school?</p>`,
          diagramHtml: '',
          answer: [`${tCore} ${ap}`, `${tCore} ${apNoDot}`, `${tCore}${apNoDot}`, `${tCore}${ap}`, tCore],
          solutionHtml: `<b>Answer: ${tCore} ${ap}</b> — ${sh}:${pad(sm)} + ${dh} hr ${dm} min = <b>${tCore} ${ap}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text', unit: 'm',
      syllabusObj: [131, 137],
      variants: [
        [1.8,3], [1.6,3], [1.5,4], [1.7,3], [2.0,3], [1.8,4], [1.5,3], [1.6,4],
        [1.9,3], [1.4,4], [1.7,4], [2.0,4], [1.8,2.5], [1.6,3.5], [1.4,3], [1.5,5],
      ],
      render([manH, mult]) {
        const exact = Number((manH * mult).toFixed(1));
        const manPx = 42;
        const treePx = Math.round(manPx * mult);
        const baseY = treePx + 26;
        const svgH = baseY + 14;
        const crownR = Math.round(treePx * 0.24);
        const trunkTop = baseY - treePx + crownR * 1.4;
        const acc = new Set([exact.toFixed(1), String(exact), String(Math.round(exact))]);
        for (let d = -4; d <= 4; d++) acc.add((exact + d * 0.1).toFixed(1));
        return {
          promptHtml: `<p class="q-text">The diagram below shows a man standing next to a tree.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 ${svgH}" width="210" height="${Math.min(220, svgH)}" aria-label="Man standing next to a tree">
            <line x1="24" y1="${baseY}" x2="188" y2="${baseY}" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <path d="M68,${baseY} Q72,${(baseY + trunkTop) / 2} 72,${trunkTop} L80,${trunkTop} Q80,${(baseY + trunkTop) / 2} 86,${baseY} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="76" cy="${(baseY - treePx + crownR).toFixed(1)}" r="${crownR}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="${(76 - crownR * 0.65).toFixed(1)}" cy="${(baseY - treePx + crownR * 1.25).toFixed(1)}" r="${(crownR * 0.68).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <circle cx="${(76 + crownR * 0.65).toFixed(1)}" cy="${(baseY - treePx + crownR * 1.25).toFixed(1)}" r="${(crownR * 0.68).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <!-- Man -->
            <circle cx="122" cy="${baseY - manPx + 6}" r="5.5" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="116" y="${baseY - manPx + 12}" width="12" height="16" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="116" y1="${baseY - manPx + 14}" x2="111" y2="${baseY - manPx + 26}" stroke="#111" stroke-width="1.3"/>
            <line x1="128" y1="${baseY - manPx + 14}" x2="133" y2="${baseY - manPx + 26}" stroke="#111" stroke-width="1.3"/>
            <line x1="119" y1="${baseY - manPx + 28}" x2="117" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
            <line x1="125" y1="${baseY - manPx + 28}" x2="127" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
            <!-- Height bracket -->
            <line x1="138" y1="${baseY - manPx}" x2="162" y2="${baseY - manPx}" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="150" y1="${baseY - manPx}" x2="150" y2="${baseY}" stroke="#111" stroke-width="1.2"/>
            <text x="158" y="${baseY - manPx / 2 + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${manH.toFixed(1)} m</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">The height of the man is ${manH.toFixed(1)} m. Estimate the height of the tree in metres.</p>`,
          answer: [...acc],
          solutionHtml: `<b>Answer: ${exact.toFixed(1)} m</b> (accept about ${Math.max(1, exact - 0.4).toFixed(1)} m to ${(exact + 0.4).toFixed(1)} m) — The tree is approximately ${mult} times as tall as the man: ${mult} &times; ${manH.toFixed(1)} m = <b>${exact.toFixed(1)} m</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['cube_t', 'cube', ['cube']],
        ['cube_cross', 'cube', ['cube']],
        ['cube_z', 'cube', ['cube']],
        ['cuboid_1', 'cuboid', ['cuboid', 'rectangular prism', 'rectangular solid']],
        ['cuboid_2', 'cuboid', ['cuboid', 'rectangular prism', 'rectangular solid']],
        ['sq_pyr_star', 'square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
        ['sq_pyr_side', 'square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
        ['tri_prism_1', 'triangular prism', ['triangular prism', 'prism']],
        ['tri_prism_2', 'triangular prism', ['triangular prism', 'prism']],
        ['tri_pyr', 'triangular-based pyramid', ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron', 'pyramid']],
        ['cylinder_1', 'cylinder', ['cylinder']],
        ['cylinder_2', 'cylinder', ['cylinder']],
        ['cone_1', 'cone', ['cone']],
        ['cone_2', 'cone', ['cone']],
        ['cube_l', 'cube', ['cube']],
        ['cuboid_3', 'cuboid', ['cuboid', 'rectangular prism', 'rectangular solid']],
      ],
      render([kind, label, accepted]) {
        const sq = (x, y, w = 32, h = 32) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        let body = '';
        if (kind === 'cube_t') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(136,14) + sq(136,78);
        else if (kind === 'cube_cross') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(72,14) + sq(72,78);
        else if (kind === 'cube_z') body = sq(40,14) + sq(72,14) + sq(72,46) + sq(104,46) + sq(104,78) + sq(136,78);
        else if (kind === 'cube_l') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(40,14) + sq(104,78);
        else if (kind === 'cuboid_1') body = sq(30,44,24,36) + sq(54,44,44,36) + sq(98,44,24,36) + sq(122,44,44,36) + sq(54,20,44,24) + sq(54,80,44,24);
        else if (kind === 'cuboid_2') body = sq(26,44,42,30) + sq(68,44,26,30) + sq(94,44,42,30) + sq(136,44,26,30) + sq(94,18,42,26) + sq(94,74,42,26);
        else if (kind === 'cuboid_3') body = sq(34,46,40,26) + sq(74,46,26,26) + sq(100,46,40,26) + sq(140,46,26,26) + sq(34,20,40,26) + sq(100,72,40,26);
        else if (kind === 'sq_pyr_star') body = sq(84,46,38,38) + `<polygon points="84,46 122,46 103,10" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,84 122,84 103,120" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,46 84,84 48,65" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="122,46 122,84 158,65" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'sq_pyr_side') body = sq(84,56,36,36) + `<polygon points="84,56 120,56 102,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="120,56 120,92 156,74" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,56 84,92 48,74" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="120,92 156,74 154,112" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_1') body = sq(66,42,30,44) + sq(96,42,30,44) + sq(126,42,30,44) + `<polygon points="96,42 126,42 111,16" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="96,86 126,86 111,112" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_2') body = sq(62,42,32,46) + sq(94,42,32,46) + sq(126,42,32,46) + `<polygon points="62,42 94,42 78,16" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="126,88 158,88 142,114" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_pyr') body = `<polygon points="103,14 67,76 139,76" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="67,76 139,76 103,116" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="85" y1="45" x2="121" y2="45" stroke="#111" stroke-width="1.3"/><line x1="85" y1="45" x2="103" y2="76" stroke="#111" stroke-width="1.3"/><line x1="121" y1="45" x2="103" y2="76" stroke="#111" stroke-width="1.3"/>`;
        else if (kind === 'cylinder_1') body = sq(46,44,120,40) + `<circle cx="106" cy="24" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="106" cy="104" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cylinder_2') body = sq(44,44,124,40) + `<circle cx="76" cy="24" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="136" cy="104" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cone_1') body = `<path d="M104,18 L52,82 A66,66 0 0 0 156,82 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="104" cy="106" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else body = `<path d="M110,16 L54,78 A68,68 0 0 0 166,78 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="138" cy="102" r="17" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        return {
          promptHtml: `<p class="q-text">The figure shows the net of a solid.</p>`,
          diagramHtml: `<svg viewBox="0 0 212 128" width="212" height="128" aria-label="Net of a solid">${body}</svg>
            <p class="q-text" style="margin-top:4px;">What is the name of the solid?</p>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${label}</b> — Folding the faces of this net forms a <b>${label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [108, 119],
      variants: [
        [0,1,6,0,'6 units to the right'], [1,1,5,0,'5 units to the right'], [0,2,7,0,'7 units to the right'],
        [2,1,4,0,'4 units to the right'], [0,3,6,0,'6 units to the right'], [1,2,6,0,'6 units to the right'],
        [7,1,-5,0,'5 units to the left'], [8,2,-6,0,'6 units to the left'], [6,3,-4,0,'4 units to the left'],
        [1,0,0,4,'4 units down'], [3,1,0,3,'3 units down'], [5,0,0,4,'4 units down'],
        [2,4,0,-3,'3 units up'], [6,4,0,-3,'3 units up'], [0,0,8,0,'8 units to the right'],
        [1,3,5,0,'5 units to the right'],
      ],
      render([sc, sr, dc, dr, desc]) {
        const cols = 10, rows = 6, cell = 28, ox = 12, oy = 12;
        const obj = [[sc, sr], [sc + 2, sr], [sc + 1, sr + 1], [sc, sr + 1]];
        const img = obj.map(([c, r]) => [c + dc, r + dr]);
        const imgClosed = [...img, img[0]];
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#333" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#333" stroke-width="0.9"/>`;
        const toPts = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        return {
          promptHtml: `<p class="q-text">The object A moves in a straight line ${desc}. Draw its image on the grid (click the 4 corners and close back to the first corner).</p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="310" height="196" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="${cols}" data-maxr="${rows}">
            ${g}
            <polygon points="${toPts(obj)}" fill="#374151" stroke="#111" stroke-width="1.5"/>
            <text x="${ox + (sc + 0.5) * cell}" y="${oy + (sr + 0.68) * cell}" text-anchor="middle" fill="#fff" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <polygon class="sym-sol" points="${toPts(img)}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: imgClosed,
          solutionHtml: `<b>Answer:</b> Slide every corner of A ${desc} to vertices ${img.map(([c, r]) => `(${c},${r})`).join(', ')} (shown in green dashed outline on the grid).`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [114, 128],
      variants: [
        [10,8,13,'LARGEST'], [12,7,15,'LARGEST'], [9,14,11,'LARGEST'], [16,9,12,'LARGEST'],
        [8,11,14,'LARGEST'], [13,15,9,'LARGEST'], [17,10,12,'LARGEST'], [7,9,12,'LARGEST'],
        [10,8,13,'SMALLEST'], [14,9,11,'SMALLEST'], [7,12,10,'SMALLEST'], [15,11,8,'SMALLEST'],
        [9,6,12,'SMALLEST'], [11,14,8,'SMALLEST'], [13,7,10,'SMALLEST'], [12,16,9,'LARGEST'],
      ],
      render([sideAC, sideAB, sideBC, mode]) {
        // Vertices: A (top), B (bottom-right), C (bottom-left)
        // Side opposite A is BC (bottom), opposite B is AC (left), opposite C is AB (right)
        const pairs = [['A', sideBC], ['B', sideAC], ['C', sideAB]];
        pairs.sort((x, y) => mode === 'LARGEST' ? y[1] - x[1] : x[1] - y[1]);
        const ans = pairs[0][0];
        return {
          promptHtml: '',
          diagramHtml: `<svg viewBox="0 0 260 128" width="250" height="122" aria-label="Triangle ABC">
            <polygon points="32,106 218,106 170,22" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M56,106 A24,24 0 0 0 52,93" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M196,106 A22,22 0 0 1 206,87" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M153,33 A20,20 0 0 0 180,39" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="166" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
            <text x="200" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
            <text x="64" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
            <text x="94" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideAC}</text>
            <text x="203" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideAB}</text>
            <text x="126" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideBC}</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">Which is the ${mode} angle in the shape above?</p>`,
          answer: [ans, `angle ${ans}`],
          solutionHtml: `<b>Answer: ${ans}</b> — The ${mode.toLowerCase()} angle is opposite the ${mode === 'LARGEST' ? 'longest' : 'shortest'} side (${pairs[0][1]}), which is angle <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 189],
      variants: [
        ['FOUR',4,7], ['FIVE',5,8], ['SIX',6,9], ['FOUR',4,12], ['SEVEN',7,6], ['FIVE',5,11],
        ['THREE',3,15], ['EIGHT',8,9], ['SIX',6,14], ['FOUR',4,19], ['FIVE',5,16], ['SEVEN',7,12],
        ['NINE',9,8], ['SIX',6,13], ['FOUR',4,23], ['EIGHT',8,15],
      ],
      render([word, n, mean]) {
        const ans = n * mean;
        return {
          promptHtml: `<p class="q-text">If the mean of ${word} numbers is ${mean}, what is the SUM of the numbers?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Sum = Mean &times; Count = ${mean} &times; ${n} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [180, 19],
      variants: [
        [[1,26,42,58,70,87], 3], [[1,18,35,54,72,91], 3], [[1,22,40,61,79,95], 2], [[1,15,33,49,68,84], 4],
        [[1,20,38,52,71,90], 3], [[1,24,45,63,80,98], 4], [[1,19,36,55,74,89], 2], [[1,28,47,66,82,99], 3],
        [[1,16,31,48,65,83], 5], [[1,21,39,57,76,94], 3], [[1,25,44,62,78,96], 4], [[1,17,34,53,70,88], 2],
        [[1,23,41,60,77,92], 5], [[1,27,46,64,81,97], 3], [[1,14,32,50,69,86], 4], [[1,29,48,67,85,102], 2],
      ],
      render([pages, ch]) {
        const titles = ['Kinds of sharks','The reef','Hunting','My enemies','My friends','My side of the story'];
        const ans = pages[ch] - pages[ch - 1];
        return {
          promptHtml: `<p class="q-text">The following table shows the chapter, content and the page number of a book.</p>
            <table class="exam-table" style="width:86%;">
              <tr><th>CHAPTER</th><th>CONTENT</th><th>Page Number</th></tr>
              ${titles.map((t, i) => `<tr><td>${i + 1}</td><td style="text-align:left;padding-left:10px;">${t}</td><td>${pages[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text" style="margin-top:8px;">How many pages are there in Chapter ${ch}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pages</b> — Chapter ${ch} runs from page ${pages[ch - 1]} to page ${pages[ch] - 1}: ${pages[ch]} &minus; ${pages[ch - 1]} = <b>${ans}</b> pages.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number', unit: 'litres',
      syllabusObj: [60, 61],
      variants: [
        [18,1,4,'oil','frying chicken'], [14,1,4,'oil','frying fish'], [22,1,4,'oil','cooking'],
        [20,1,3,'juice','breakfast'], [15,1,4,'milk','baking'], [26,1,4,'oil','frying chicken'],
        [16,1,5,'sauce','dinner'], [10,1,4,'oil','frying plantain'], [30,1,4,'water','soup'],
        [24,1,5,'oil','frying chicken'], [18,1,5,'juice','lunch'], [12,2,5,'milk','desserts'],
        [22,1,3,'oil','frying fish'], [14,1,3,'broth','soup'], [28,1,5,'oil','cooking'],
        [16,3,5,'juice','a party'],
      ],
      render([litres, fn, fd, liq, use], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const num = litres * fn, den = fd;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const w = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? String(w) : `${w} ${rem}/${rd}`;
        const dec = num / den;
        return {
          promptHtml: `<p class="q-text">The container below holds ${litres} litres of ${liq} when full. The chef used ${S.frac(fn, fd)} of the ${liq} for ${use}. How many litres of ${liq} were used?</p>`,
          diagramHtml: `<svg viewBox="0 0 110 112" width="102" height="104" aria-label="${liq} container">
            <rect x="44" y="6" width="22" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M44,16 L24,28 L24,104 L86,104 L86,28 L66,16 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="55" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${liq.charAt(0).toUpperCase() + liq.slice(1)}</text>
            <text x="55" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${litres}</text>
            <text x="55" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">litres</text>
          </svg>`,
          answer: { str, dec },
          solutionHtml: `<b>Answer: ${str} litres</b> (${Number(dec.toFixed(2))} L) — ${S.frac(fn, fd)} &times; ${litres} = ${S.frac(num, den)} = <b>${str} litres</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [4,3,5,2,1,4], [3,2,5,1,1,3], [5,1,4,2,2,5], [2,3,4,3,1,5], [4,2,3,1,1,4], [6,1,5,2,1,2],
        [3,3,8,2,1,4], [5,2,5,3,1,3], [4,1,3,2,2,5], [3,4,5,1,1,2], [2,5,6,3,1,4], [4,3,4,2,2,3],
        [5,1,6,2,3,4], [3,2,3,4,1,5], [6,3,5,1,3,4], [2,3,5,5,1,2],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcd = (d1 * d2) / gcd(d1, d2);
        const num = (w1 * d1 + n1) * (lcd / d1) + (w2 * d2 + n2) * (lcd / d2);
        const g = gcd(num, lcd);
        const rn = num / g, rd = lcd / g;
        const w = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? String(w) : `${w} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate &nbsp; ${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: num / lcd },
          solutionHtml: `<b>Answer: ${str}</b> — LCD = ${lcd}: ${w1} ${S.frac(n1 * (lcd / d1), lcd)} + ${w2} ${S.frac(n2 * (lcd / d2), lcd)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Smallest 4-digit number' },
        { key: 'b', label: '(b) 4-digit number divisible by 5' },
      ],
      syllabusObj: [3, 6],
      variants: [
        ['Benny',[5,8,2,7]], ['Keon',[5,9,3,4]], ['Ria',[6,5,1,8]], ['Dion',[7,2,5,9]],
        ['Tanya',[4,8,5,1]], ['Marc',[9,5,6,2]], ['Sita',[3,7,5,8]], ['Joel',[8,1,5,6]],
        ['Nora',[5,4,9,2]], ['Vino',[6,3,5,7]], ['Lia',[2,9,5,4]], ['Kev',[8,5,3,6]],
        ['Asha',[7,4,5,1]], ['Toby',[5,6,9,3]], ['Zoe',[4,2,5,8]], ['Neil',[9,1,5,7]],
      ],
      render([name, cards]) {
        const sorted = [...cards].sort((a, b) => a - b);
        const smallest = sorted.join('');
        const others = cards.filter((c) => c !== 5);
        const perms = [
          [others[0], others[1], others[2], 5],
          [others[0], others[2], others[1], 5],
          [others[1], others[0], others[2], 5],
          [others[1], others[2], others[0], 5],
          [others[2], others[0], others[1], 5],
          [others[2], others[1], others[0], 5],
        ].map((p) => p.join(''));
        const cardHtml = cards.map((c) => `<span style="display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border:1.4px solid #111;font-weight:700;margin-right:14px;">${c}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">${name} is playing with the FOUR cards shown below.</p>
            <div style="margin:8px 0 10px 18px;">${cardHtml}</div>
            <p class="q-text">Rearrange these FOUR cards to form<br>(a) the smallest 4-digit number that can be obtained (1 mark)<br>(b) a 4-digit number divisible by 5. (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: smallest, b: perms },
          solutionHtml: `<b>Answer: (a) ${smallest}</b> (arrange digits in ascending order); <b>(b) ${perms[0]}</b> (any arrangement ending in 5: ${perms.join(', ')}).`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length of 1 side', unit: 'cm' },
        { key: 'b', label: '(b) Area of square', unit: 'cm²' },
      ],
      syllabusObj: [138, 150],
      variants: [
        ['Marian',48], ['Devon',36], ['Alana',40], ['Gavin',52], ['Shana',32], ['Kieran',60],
        ['Priya',28], ['Tariq',44], ['Nadia',56], ['Andre',64], ['Tessa',24], ['Rohan',68],
        ['Chloe',72], ['Dante',20], ['Meera',76], ['Colin',80],
      ],
      render([name, len]) {
        const side = len / 4;
        const area = side * side;
        return {
          promptHtml: `<p class="q-text">${name} uses the piece of wire shown to form a square picture frame.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 56" width="248" height="54" aria-label="Wire of length ${len} cm">
            <text x="148" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len.toFixed(1)} cm</text>
            <path d="M24,38 Q78,18 130,36 T236,30" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M24,38 Q78,18 130,36 T236,30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) What is the length of 1 side of the square? (1 mark)<br>(b) What is the area of the square formed? (1 mark)</p>`,
          answer: { a: side, b: area },
          solutionHtml: `<b>Answer: (a) ${side} cm</b> (${len} &divide; 4 = ${side}); <b>(b) ${area} cm&sup2;</b> (${side} &times; ${side} = ${area}).`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Points earned' },
        { key: 'b', label: '(b) Number of Gold Fishes' },
      ],
      syllabusObj: [25, 31],
      variants: [
        [10,5,2,'Kevin',2,1,'Mala',1,3,6],
        [10,5,2,'Ryan',3,2,'Sita',2,2,4],
        [10,5,2,'Dion',2,3,'Tara',1,4,5],
        [10,5,2,'Kyle',4,1,'Nia',2,1,7],
        [10,5,2,'Sean',3,3,'Asha',1,2,8],
        [10,6,2,'Liam',2,2,'Zoe',1,3,5],
        [12,5,2,'Carl',3,1,'Ria',1,2,6],
        [10,4,2,'Omar',3,2,'Mia',2,3,4],
        [10,5,3,'Joel',2,2,'Ana',1,3,4],
        [12,6,2,'Neil',2,3,'Lia',1,2,7],
        [10,5,2,'Luke',5,1,'Jade',2,3,3],
        [10,5,2,'Mark',1,4,'Kira',3,1,4],
        [15,5,2,'Paul',2,3,'Dana',1,2,6],
        [10,6,3,'Dave',2,1,'Nina',1,2,5],
        [12,4,2,'Toby',3,2,'Leah',2,2,5],
        [10,5,2,'Vino',4,2,'Rina',1,5,3],
      ],
      render([pC, pF, pG, n1, kF, kG, n2, mC, mF, mG]) {
        const ansA = kF * pF + kG * pG;
        const mTot = mC * pC + mF * pF + mG * pG;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of points to be earned for each type of fish caught in a game of &ldquo;Go Fish&rdquo;.</p>
            <table class="exam-table" style="width:66%;">
              <tr><th>Type of Fish</th><th>Points</th></tr>
              <tr><td>Coy</td><td>${pC}</td></tr>
              <tr><td>Fighter</td><td>${pF}</td></tr>
              <tr><td>Gold Fish</td><td>${pG}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) ${n1} caught ${kF} Fighters and ${kG} Gold Fish${kG === 1 ? '' : 'es'}. How many points did he earn? (1 mark)</p>
            <p class="q-text">(b) ${n2} earned ${mTot} points in the game. Complete the table below to show the number of gold fishes ${n2} caught. (2 marks)</p>
            <table class="exam-table" style="width:66%;">
              <tr><th>Type of Fish</th><th>Number of Fishes</th></tr>
              <tr><td>Coy</td><td>${mC}</td></tr>
              <tr><td>Fighter</td><td>${mF}</td></tr>
              <tr><td>Gold Fish</td><td><b>?</b></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: ansA, b: mG },
          solutionHtml: `<b>Answer: (a) ${ansA} points</b> (${kF}&times;${pF} + ${kG}&times;${pG} = ${ansA}); <b>(b) ${mG} Gold Fishes</b> — Coy + Fighter = ${mC}&times;${pC} + ${mF}&times;${pF} = ${mC * pC + mF * pF}; remaining = ${mTot} &minus; ${mC * pC + mF * pF} = ${mG * pG}; ${mG * pG} &divide; ${pG} = <b>${mG}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw/describe 5th pattern (self-check)' },
        { key: 'b', label: '(b) Buttons in target pattern' },
      ],
      syllabusObj: [35, 39],
      variants: [
        ['Mrs. Lal','tri',7], ['Mrs. Singh','tri',6], ['Mrs. Persad','tri',8], ['Mrs. Ali','tri',9],
        ['Mrs. James','tri',10], ['Ms. Khan','sq',6], ['Mrs. Peters','sq',7], ['Mrs. Ram','sq',8],
        ['Ms. Joseph','sq',9], ['Mrs. Mohammed','odd',7], ['Mrs. Lewis','odd',8], ['Ms. Thomas','odd',9],
        ['Mrs. Maharaj','rect',6], ['Mrs. Baptiste','rect',7], ['Ms. Charles','tri',11], ['Mrs. Sammy','sq',10],
      ],
      render([name, kind, targetN]) {
        const countOf = (k) => kind === 'tri' ? (k * (k + 1)) / 2 : kind === 'sq' ? k * k : kind === 'odd' ? 2 * k - 1 : k * (k + 1);
        const drawDots = (k, cx, topY) => {
          let s = '';
          const gap = 9;
          if (kind === 'tri') {
            for (let r = 1; r <= k; r++) {
              const startX = cx - ((r - 1) * gap) / 2;
              for (let c = 0; c < r; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + (r - 1) * gap}" r="2.7" fill="#111"/>`;
            }
          } else if (kind === 'sq') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let r = 0; r < k; r++) for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + r * gap}" r="2.6" fill="#111"/>`;
          } else if (kind === 'odd') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + (k - 1) * gap}" r="2.6" fill="#111"/>`;
            for (let r = 0; r < k - 1; r++) s += `<circle cx="${startX.toFixed(1)}" cy="${topY + r * gap}" r="2.6" fill="#111"/>`;
          } else {
            const startX = cx - (k * gap) / 2;
            for (let r = 0; r < k; r++) for (let c = 0; c <= k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + r * gap}" r="2.5" fill="#111"/>`;
          }
          return s;
        };
        const widths = [32, 42, 54, 68, 92];
        let xs = [8];
        for (let i = 0; i < 5; i++) xs.push(xs[i] + widths[i]);
        const boxes = widths.map((w, i) => `<rect x="${xs[i]}" y="8" width="${w}" height="68" fill="#fff" stroke="#111" stroke-width="1.2"/>` +
          `<text x="${xs[i] + w / 2}" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${i + 1}${['st','nd','rd','th','th'][i]}</text>`).join('');
        const dots14 = [1, 2, 3, 4].map((k, i) => drawDots(k, xs[i] + widths[i] / 2, 20)).join('');
        const sol5 = drawDots(5, 46, 16);
        const ansB = countOf(targetN);
        const ord = targetN === 1 ? '1st' : targetN === 2 ? '2nd' : targetN === 3 ? '3rd' : `${targetN}th`;
        const ruleDesc = kind === 'tri' ? `rows of 1, 2, 3, 4, 5 (${countOf(5)} buttons)` : kind === 'sq' ? `a 5 &times; 5 square (${countOf(5)} buttons)` : kind === 'odd' ? `an L-shape of 5 across and 5 tall (${countOf(5)} buttons)` : `a 5 &times; 6 rectangle (${countOf(5)} buttons)`;
        return {
          promptHtml: `<p class="q-text">${name} is a seamstress and puts buttons on a tablecloth to create the following pattern.</p>`,
          diagramHtml: `<svg viewBox="0 0 304 98" width="304" height="98" aria-label="Button pattern">${boxes}${dots14}</svg>
            <p class="q-text" style="margin-top:6px;">(a) Draw the 5<sup>th</sup> button pattern on the tablecloth. (2 marks)<br>(b) Write the number of buttons used in the ${ord} pattern. (1 mark)</p>`,
          answer: { a: null, b: ansB },
          solutionHtml: `<b>Answer: (a)</b> The 5<sup>th</sup> pattern has ${ruleDesc}:<br><svg viewBox="0 0 92 70" width="92" height="70" style="border:1px solid #16a34a;background:#f0fdf4;margin:4px 0;">${sol5}</svg><br><b>(b) ${ansB} buttons</b> — Sequence: ${[1,2,3,4,5,6,7,8,9,10,11].slice(0, targetN).map(countOf).join(', ')}.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [57, 69],
      variants: [
        ['Ravi',1,4,1,3,'pencil','snacks'], ['Sonia',1,3,1,5,'pen','juice'], ['Kevon',1,4,2,5,'book','lunch'],
        ['Maya',1,2,1,5,'ruler','snacks'], ['Devon',1,3,1,6,'folder','a drink'], ['Nadia',2,5,1,4,'notebook','fruit'],
        ['Tariq',1,2,1,6,'eraser','snacks'], ['Priya',1,4,1,6,'markers','juice'], ['Liam',1,5,1,2,'pencil','snacks'],
        ['Asha',1,3,2,9,'pen','a snack'], ['Kyle',1,4,3,8,'book','lunch'], ['Zara',2,5,1,3,'notebook','juice'],
        ['Joel',1,6,2,5,'ruler','snacks'], ['Tessa',1,2,1,8,'pen','fruit'], ['Rohan',1,3,1,4,'markers','lunch'],
        ['Chloe',1,5,3,10,'folder','snacks'],
      ],
      render([name, n1, d1, n2, d2, i1, i2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcd = (d1 * d2) / gcd(d1, d2);
        const spent = n1 * (lcd / d1) + n2 * (lcd / d2);
        const left = lcd - spent;
        const g = gcd(left, lcd);
        const rn = left / g, rd = lcd / g;
        const str = `${rn}/${rd}`;
        const pron = ['Ravi','Kevon','Devon','Tariq','Liam','Kyle','Joel','Rohan'].includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} spends ${S.frac(n1, d1)} of ${pron} money to buy a ${i1} and ${S.frac(n2, d2)} on ${i2}. What fraction of ${pron} money is left?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Spent: ${S.frac(n1, d1)} + ${S.frac(n2, d2)} = ${S.frac(spent, lcd)}. Left: 1 &minus; ${S.frac(spent, lcd)} = ${S.frac(left, lcd)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction walked' },
        { key: 'b', label: '(b) Distance by bus', unit: 'km' },
      ],
      syllabusObj: [72, 83],
      variants: [
        ['Chris','Andrew',0.55,30], ['Lisa','Meera',0.65,20], ['Devon','Kyle',0.45,40], ['Sonia','Tara',0.75,24],
        ['Andre','Paul',0.35,20], ['Priya','Nadia',0.85,20], ['Tariq','Omar',0.6,25], ['Maya','Chloe',0.4,35],
        ['Liam','Sean',0.7,30], ['Asha','Ria',0.8,15], ['Carl','Luke',0.25,36], ['Zara','Jade',0.65,40],
        ['Rohan','Raj',0.55,20], ['Tessa','Leah',0.45,20], ['Joel','Mark',0.75,28], ['Kira','Nina',0.35,40],
      ],
      render([n1, n2, busDec, dist]) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const walkPct = Math.round((1 - busDec) * 100);
        const g = gcd(walkPct, 100);
        const fracStr = `${walkPct / g}/${100 / g}`;
        const busDist = Number((busDec * dist).toFixed(2));
        const pron = ['Chris','Devon','Andre','Tariq','Liam','Carl','Rohan','Joel'].includes(n1) ? 'he' : 'she';
        const poss = pron === 'he' ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${n1} went to ${poss} friend ${n2}&rsquo;s birthday party. ${pron.charAt(0).toUpperCase() + pron.slice(1)} travelled ${busDec} of the distance by bus and walked the rest.</p>
            <p class="q-text">(a) What fraction of the distance did ${n1} walk? (1 mark)<br>(b) If ${pron} lives ${dist} km from ${n2}, what distance did ${pron} travel by bus? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: { str: fracStr, dec: 1 - busDec }, b: busDist },
          solutionHtml: `<b>Answer: (a) ${fracStr}</b> (1 &minus; ${busDec} = ${(1 - busDec).toFixed(2)} = ${walkPct}/100 = ${fracStr}); <b>(b) ${busDist} km</b> (${busDec} &times; ${dist} = ${busDist} km).`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ['bat',600,25], ['bat',800,25], ['bat',480,25], ['bat',520,25], ['bat',700,20], ['bat',640,25],
        ['bat',500,20], ['bat',900,20], ['bat',440,25], ['bat',750,20], ['bat',560,25], ['bat',850,20],
        ['bat',400,15], ['bat',600,15], ['bat',800,15], ['bat',720,25],
      ],
      render([item, price, disc]) {
        const off = Number(((price * disc) / 100).toFixed(2));
        const ans = Number((price - off).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The cost price of a ${item} is shown in the diagram below. After a ${disc}% discount, how much will a customer pay, in dollars, for the ${item}?</p>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="168" height="124" aria-label="Cricket bat with price tag $${price.toFixed(2)}">
            <rect x="46" y="8" width="8" height="28" rx="2" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M44,36 L56,36 L64,46 L62,122 Q50,126 38,122 L36,46 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polyline points="42,38 50,58 58,38" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="60" y1="36" x2="78" y2="42" stroke="#111" stroke-width="1.1"/>
            <rect x="78" y="34" width="76" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="116" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${price.toFixed(2)}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Discount = ${disc}% of $${price} = $${off.toFixed(2)}; Customer pays $${price} &minus; $${off.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [160, 162],
      variants: [
        [20,10,15], [25,10,12], [20,12,10], [15,10,16], [30,10,14], [20,15,12], [25,8,15], [16,10,15],
        [24,10,12], [20,8,18], [30,12,10], [25,12,8], [18,10,15], [20,14,10], [25,16,9], [30,8,15],
      ],
      render([L, W, H]) {
        const vol = L * W * H;
        return {
          promptHtml: `<p class="q-text">The volume of the box below is ${vol} cm&sup3;. What is its height?</p>`,
          diagramHtml: `<svg viewBox="0 0 270 128" width="256" height="122" aria-label="Cuboid box">
            <polygon points="32,42 98,14 176,34 110,62" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="32,42 110,62 110,112 32,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/>
            <polygon points="110,62 176,34 176,84 110,112" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="144" y="78" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-22 144 78)">${vol} cm&sup3;</text>
            <text x="64" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${W} cm</text>
            <text x="158" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${L} cm</text>
            <line x1="176" y1="34" x2="218" y2="18" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="176" y1="84" x2="218" y2="68" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="198" y1="26" x2="198" y2="76" stroke="#111" stroke-width="1.3"/>
            <text x="208" y="56" font-family="Times New Roman, serif" font-size="14" font-weight="700">h</text>
          </svg>`,
          answer: H,
          solutionHtml: `<b>Answer: ${H} cm</b> — Height = Volume &divide; (Length &times; Width) = ${vol} &divide; (${L} &times; ${W}) = ${vol} &divide; ${L * W} = <b>${H} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        ['Mr. Barnes',7,250,150], ['Mrs. Grant',5,280,140], ['Mr. Clarke',6,240,180], ['Ms. Khan',8,220,160],
        ['Mr. Ali',4,320,130], ['Mr. Singh',9,210,175], ['Mrs. Reid',7,260,190], ['Mr. Thomas',5,310,125],
        ['Ms. Persad',6,275,150], ['Mr. James',8,250,210], ['Mrs. Charles',4,295,120], ['Mr. Lewis',7,230,165],
        ['Ms. Peters',6,290,140], ['Mr. Gomez',5,340,185], ['Mrs. Joseph',9,225,175], ['Mr. Sammy',8,240,195],
      ],
      render([name, days, rate, gas]) {
        const rent = days * rate;
        const ans = rent + gas;
        const pron = name.startsWith('Mr.') ? 'He' : 'She';
        const obj = name.startsWith('Mr.') ? 'him' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} rented a car for ${days} days at $${rate.toFixed(2)} per day. ${pron} spent $${gas.toFixed(2)} for gas. How much did it cost ${obj} altogether?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Rental: ${days} &times; $${rate} = $${rent}; Total = $${rent} + $${gas} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', unit: 'g',
      syllabusObj: [168, 25],
      variants: [
        [50,2,7.5,'granola bars'], [40,2,8.5,'granola bars'], [25,4,6.5,'cereal bars'], [50,2,9.5,'oat bars'],
        [20,5,7.2,'biscuits'], [25,2,12.4,'granola bars'], [40,2,6.25,'chocolate bars'], [50,4,4.5,'wafer bars'],
        [30,2,11.5,'granola bars'], [25,4,8.2,'protein bars'], [50,2,6.4,'fruit bars'], [20,4,9.5,'granola bars'],
        [40,5,4.25,'crackers'], [25,2,15.6,'oat bars'], [50,2,8.8,'cereal bars'], [30,4,5.5,'granola bars'],
      ],
      render([packs, perPack, barMass, item]) {
        const totBars = packs * perPack;
        const totMass = Math.round(totBars * barMass);
        const wNum = { 2: 'TWO', 4: 'FOUR', 5: 'FIVE' }[perPack] || String(perPack);
        return {
          promptHtml: `<p class="q-text">The mass of ${packs} packets of ${item} is ${totMass} grams. There are ${wNum} ${item} in ONE packet. What is the mass of ONE bar?</p>`,
          diagramHtml: '',
          answer: barMass,
          solutionHtml: `<b>Answer: ${barMass} g</b> — Total bars = ${packs} &times; ${perPack} = ${totBars}; Mass of 1 bar = ${totMass} &divide; ${totBars} = <b>${barMass} g</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: 'm²',
      syllabusObj: [152, 154],
      variants: [
        ['Mr. Shaw',13,12,3,3], ['Mrs. Ali',15,12,3,4], ['Mr. King',14,10,2,3], ['Ms. Khan',16,12,4,3],
        ['Mr. Singh',12,11,3,2], ['Mrs. Reid',18,14,4,4], ['Mr. Grant',15,11,3,3], ['Mr. James',16,10,2,4],
        ['Mrs. Paul',14,12,3,4], ['Mr. Clarke',17,12,3,3], ['Ms. Lewis',13,10,2,3], ['Mr. Ram',15,14,4,3],
        ['Mrs. Ford',12,10,2,2], ['Mr. Peters',18,12,3,5], ['Ms. Sammy',14,13,3,3], ['Mr. Gomez',16,14,4,4],
      ],
      render([name, W, H, topS, leftS]) {
        const total = W * H;
        const poolW = W - leftS, poolH = H - topS;
        const poolA = poolW * poolH;
        const ans = total - poolA;
        return {
          promptHtml: `<p class="q-text">Below is a diagram of ${name}&rsquo;s backyard showing lawn and pool.</p>`,
          diagramHtml: `<svg viewBox="0 0 296 176" width="286" height="170" aria-label="Backyard lawn and swimming pool">
            <rect x="64" y="24" width="150" height="126" fill="#ecfdf5" stroke="#111" stroke-width="1.5"/>
            <rect x="108" y="64" width="106" height="86" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <text x="139" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} m</text>
            <text x="54" y="92" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${H} m</text>
            <text x="224" y="48" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topS} m</text>
            <text x="86" y="166" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${leftS} m</text>
            <text x="28" y="46" font-family="Times New Roman, serif" font-size="13" font-weight="700">Lawn</text>
            <line x1="58" y1="42" x2="78" y2="42" stroke="#111" stroke-width="1.1"/>
            <text x="161" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Swimming</text>
            <text x="161" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">pool</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">Calculate the area of ${name}&rsquo;s lawn.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Total backyard = ${W} &times; ${H} = ${total} m&sup2;. Pool = (${W}&minus;${leftS}) &times; (${H}&minus;${topS}) = ${poolW} &times; ${poolH} = ${poolA} m&sup2;. Lawn = ${total} &minus; ${poolA} = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Distance from beginning of track A', unit: 'km' },
        { key: 'b', label: '(b) Length of track B', unit: 'km' },
      ],
      syllabusObj: [137, 19],
      variants: [
        ['Keisha',25,5,15], ['Devon',30,6,14], ['Sonia',24,7,18], ['Tariq',28,8,12],
        ['Priya',20,4,16], ['Marcus',32,9,17], ['Nadia',26,6,19], ['Liam',35,10,15],
        ['Tessa',22,5,13], ['Rohan',40,12,18], ['Maya',27,8,16], ['Andre',36,7,11],
        ['Chloe',29,9,14], ['Dante',34,6,12], ['Meera',23,5,17], ['Colin',38,8,20],
      ],
      render([name, lenA, fromEndA, fromEndB]) {
        const ansA = lenA - fromEndA;
        const ansB = ansA + fromEndB;
        const pron = ['Keisha','Sonia','Priya','Nadia','Tessa','Maya','Chloe','Meera'].includes(name) ? 'She' : 'He';
        return {
          promptHtml: `<p class="q-text">The diagram shows TWO walking tracks, A and B. ${name} is at point <b>k</b> on track A, ${fromEndA} km from the end.</p>`,
          diagramHtml: `<svg viewBox="0 0 230 162" width="222" height="156" aria-label="Walking tracks A and B">
            <rect x="74" y="48" width="26" height="82" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="136" y="18" width="26" height="112" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="87" y="43" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">End</text>
            <text x="149" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">End</text>
            <text x="87" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Beginning</text>
            <text x="87" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Track A</text>
            <text x="149" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Beginning</text>
            <text x="149" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Track B</text>
            <line x1="60" y1="48" x2="60" y2="130" stroke="#111" stroke-width="1.2"/>
            <text x="54" y="93" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lenA} km</text>
            <circle cx="82" cy="64" r="3" fill="#111"/>
            <text x="90" y="68" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">k</text>
            <line x1="97" y1="64" x2="146" y2="64" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <polyline points="140,60 146,64 140,68" fill="none" stroke="#111" stroke-width="1.2"/>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) How far is ${name} from the beginning of track A? (1 mark)<br>(b) ${pron} moves horizontally to track B and is now ${fromEndB} km from the end of track B. What is the length of track B? (2 marks)</p>`,
          answer: { a: ansA, b: ansB },
          solutionHtml: `<b>Answer: (a) ${ansA} km</b> (${lenA} &minus; ${fromEndA} = ${ansA} km); <b>(b) ${ansB} km</b> (still ${ansA} km from the beginning, plus ${fromEndB} km to the end = ${ansA} + ${fromEndB} = <b>${ansB} km</b>).`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of 1 kg (Vendor 1)', prefix: '$' },
        { key: 'b', label: '(b) Cheaper vendor' },
      ],
      syllabusObj: [169, 97],
      variants: [
        ['Mr. Singh',2.50,250,'Mrs. Vera',3.00,2,'potatoes'],
        ['Mr. Ali',2.25,250,'Mrs. Khan',4.00,2,'tomatoes'],
        ['Mr. Grant',3.00,250,'Mrs. Reid',5.50,2,'onions'],
        ['Mr. Paul',2.00,250,'Mrs. Charles',4.50,2,'carrots'],
        ['Mr. Clarke',2.75,250,'Mrs. Lewis',5.00,2,'potatoes'],
        ['Mr. James',1.80,250,'Mrs. Peters',4.20,2,'pumpkins'],
        ['Mr. Ram',3.50,250,'Mrs. Sammy',6.00,2,'yams'],
        ['Mr. Gomez',2.40,250,'Mrs. Ford',5.20,2,'potatoes'],
        ['Mr. Singh',2.60,250,'Mrs. Persad',4.80,2,'carrots'],
        ['Mr. Thomas',1.75,250,'Mrs. Joseph',3.90,2,'onions'],
        ['Mr. Maharaj',3.25,250,'Mrs. Ali',5.75,2,'tomatoes'],
        ['Mr. King',2.20,250,'Mrs. Grant',4.75,2,'potatoes'],
        ['Mr. Shaw',2.80,250,'Mrs. Clarke',5.10,2,'yams'],
        ['Mr. Barnes',1.90,250,'Mrs. James',4.10,2,'carrots'],
        ['Mr. Lewis',3.10,250,'Mrs. Vera',5.80,2,'potatoes'],
        ['Mr. Reid',2.10,250,'Mrs. Khan',4.60,2,'tomatoes'],
      ],
      render([v1, p1, g1, v2, p2, d2, veg], S) {
        const kg1 = Number(((1000 / g1) * p1).toFixed(2));
        const kg2 = Number((d2 * p2).toFixed(2));
        const cheaper = kg1 < kg2 ? v1 : v2;
        const lastWord = cheaper.split(' ').pop();
        const acc = [cheaper, cheaper.replace('.', ''), `${cheaper}'s`, `${cheaper.replace('.', '')}'s`, lastWord];
        return {
          promptHtml: `<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin:6px 0 10px;">
            <div style="border:3px double #111;padding:10px 16px;text-align:center;min-width:142px;">
              <b>${v1}&rsquo;s<br>${veg.charAt(0).toUpperCase() + veg.slice(1)}</b>
              <div style="margin-top:8px;">$${p1.toFixed(2)} per ${g1} g</div>
            </div>
            <div style="border:3px dotted #111;padding:10px 16px;text-align:center;min-width:142px;">
              <b>${v2}&rsquo;s<br>${veg.charAt(0).toUpperCase() + veg.slice(1)}</b>
              <div style="margin-top:8px;">$${p2.toFixed(2)} per ${S.frac(1, d2)} kg</div>
            </div>
          </div>
          <p class="q-text">The signs above were displayed by two vendors.<br>(a) What will be the cost of 1 kg of ${v1}&rsquo;s ${veg}? (2 marks)<br>(b) Which vendor is selling ${veg} cheaper? (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: kg1, b: acc },
          solutionHtml: `<b>Answer: (a) $${kg1.toFixed(2)}</b> (1 kg = 1000 g = ${1000 / g1} &times; ${g1} g &rarr; ${1000 / g1} &times; $${p1.toFixed(2)} = $${kg1.toFixed(2)}); <b>(b) ${cheaper}</b> (${v2}: ${d2} &times; $${p2.toFixed(2)} = $${kg2.toFixed(2)}/kg vs ${v1}: $${kg1.toFixed(2)}/kg).`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Minute hand points to number' },
        { key: 'b', label: '(b) Angle turned', unit: 'degrees' },
      ],
      syllabusObj: [171, 126],
      variants: [
        ['Roseanna',8,25], ['Devon',7,20], ['Sonia',8,35], ['Tariq',9,15], ['Priya',7,30], ['Liam',8,40],
        ['Maya',7,45], ['Kyle',8,10], ['Nadia',9,25], ['Rohan',7,50], ['Tessa',8,55], ['Andre',9,35],
        ['Chloe',7,15], ['Dante',8,30], ['Meera',9,20], ['Colin',7,40],
      ],
      render([name, sh, mins], S) {
        const num = mins / 5;
        const deg = mins * 6;
        const pron = ['Roseanna','Sonia','Priya','Maya','Nadia','Tessa','Chloe','Meera'].includes(name) ? 'She' : 'He';
        const solClock = S.analogClock(sh, mins, `Arrival time (${sh}:${String(mins).padStart(2, '0')})`);
        return {
          promptHtml: `<p class="q-text">${name} left home at the time shown on the clock below. ${pron} arrived at school ${mins} minutes later.</p>
            <p class="q-text">(a) On the same clock, draw the new position of the minute hand when ${pron.toLowerCase()} arrived at school (enter the clock number it points to). (1 mark)</p>`,
          diagramHtml: `${S.analogClock(sh, 0)}
            <p class="q-text" style="margin-top:6px;">(b) Through what angle did the minute hand turn? (1 mark)</p>`,
          answer: { a: [String(num), `${sh}:${String(mins).padStart(2, '0')}`], b: deg },
          solutionHtml: `<b>Answer: (a) ${num}</b> (at ${sh}:${String(mins).padStart(2, '0')}); <b>(b) ${deg}&deg;</b> (${mins} min = ${num} five-minute intervals &times; 30&deg; = <b>${deg}&deg;</b>).<div style="margin-top:6px;">${solClock}</div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [124, 125],
      variants: [
        ['equilateral triangle',10,10,3], ['equilateral triangle',8,8,3], ['equilateral triangle',12,12,3],
        ['equilateral triangle',6,6,3], ['isosceles triangle',10,6,1], ['isosceles triangle',12,8,1],
        ['isosceles triangle',9,5,1], ['square',8,8,4], ['square',10,10,4], ['square',12,12,4],
        ['rectangle',12,7,2], ['rectangle',14,8,2], ['rectangle',10,6,2], ['rhombus',9,9,2],
        ['regular pentagon',7,7,5], ['regular hexagon',6,6,6],
      ],
      render([shape, a, b, count]) {
        let baseSvg = '', symLines = '';
        if (shape === 'equilateral triangle') {
          baseSvg = `<polygon points="100,18 36,128 164,128" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="58" y="72" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="142" y="72" font-size="13" font-weight="700">${a} cm</text>
            <text x="100" y="146" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="8" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="28" y1="133" x2="140" y2="68" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="172" y1="133" x2="60" y2="68" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'isosceles triangle') {
          baseSvg = `<polygon points="100,16 54,128 146,128" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="68" y="74" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="132" y="74" font-size="13" font-weight="700">${a} cm</text>
            <text x="100" y="146" text-anchor="middle" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = `<line x1="100" y1="8" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'square') {
          baseSvg = `<rect x="52" y="26" width="96" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="140" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>
            <text x="156" y="78" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="16" x2="100" y2="132" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="42" y1="74" x2="158" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="44" y1="18" x2="156" y2="130" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="156" y1="18" x2="44" y2="130" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'rectangle') {
          baseSvg = `<rect x="36" y="36" width="128" height="76" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="130" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>
            <text x="172" y="78" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = `<line x1="100" y1="26" x2="100" y2="122" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="26" y1="74" x2="174" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'rhombus') {
          baseSvg = `<polygon points="100,18 156,74 100,130 44,74" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="136" y="44" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="10" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="34" y1="74" x2="166" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else {
          const sides = shape.includes('pentagon') ? 5 : 6;
          const pts = [];
          for (let i = 0; i < sides; i++) {
            const ang = (i * 2 * Math.PI) / sides - Math.PI / 2;
            pts.push(`${(100 + 54 * Math.cos(ang)).toFixed(1)},${(76 + 54 * Math.sin(ang)).toFixed(1)}`);
            symLines += `<line x1="${(100 + 62 * Math.cos(ang)).toFixed(1)}" y1="${(76 + 62 * Math.sin(ang)).toFixed(1)}" x2="${(100 - 62 * Math.cos(ang)).toFixed(1)}" y2="${(76 - 62 * Math.sin(ang)).toFixed(1)}" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,3"/>`;
          }
          baseSvg = `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="148" text-anchor="middle" font-size="13" font-weight="700">Each side = ${a} cm</text>`;
        }
        const art = /^[aeiou]/.test(shape) ? 'an' : 'a';
        const noun = shape.includes('triangle') ? 'triangle' : 'shape';
        return {
          promptHtml: `<p class="q-text">The ${noun} below is ${art} ${shape}.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 156" width="200" height="148" aria-label="${shape}">${baseSvg}</svg>
            <p class="q-text" style="margin-top:4px;">Draw (or state and describe) the lines of symmetry.</p>`,
          answer: null,
          solutionHtml: `<b>Model Answer (2 marks):</b> A ${shape} has <b>${count}</b> line${count === 1 ? '' : 's'} of symmetry:<br><svg viewBox="0 0 210 156" width="180" height="134">${baseSvg}${symLines}</svg>`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw image on grid (self-check)' },
        { key: 'b', label: '(b) Name the movement' },
      ],
      syllabusObj: [123, 125],
      variants: [
        [[[5,1],[3,2],[2,5],[5,5]]], [[[5,1],[2,2],[3,5],[5,5]]], [[[5,1],[2,3],[3,6],[5,5]]],
        [[[5,1],[3,1],[2,4],[5,5]]], [[[5,2],[2,2],[1,5],[5,5]]], [[[5,1],[2,1],[3,4],[5,6]]],
        [[[5,1],[3,2],[1,4],[4,6],[5,6]]], [[[5,1],[2,3],[2,5],[5,5]]], [[[5,2],[3,1],[1,4],[5,5]]],
        [[[5,1],[4,2],[1,3],[2,6],[5,5]]], [[[5,1],[2,2],[2,6],[5,4]]], [[[5,1],[3,3],[1,5],[5,5]]],
        [[[5,2],[1,2],[3,5],[5,6]]], [[[5,1],[3,1],[1,3],[3,6],[5,6]]], [[[5,1],[2,4],[4,6],[5,6]]],
        [[[5,1],[4,1],[2,3],[2,5],[5,5]]],
      ],
      render([pts]) {
        const cols = 10, rows = 7, cell = 24, ox = 16, oy = 22;
        const ref = pts.map(([c, r]) => [10 - c, r]);
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toPts = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const mx = ox + 5 * cell;
        const baseSvg = (withSol) => `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell + 14}" width="272" height="222" aria-label="Mirror line reflection grid">
          ${g}
          <line x1="${mx}" y1="${oy - 10}" x2="${mx}" y2="${oy + rows * cell + 12}" stroke="#111" stroke-width="2" stroke-dasharray="6,3"/>
          <text x="${mx}" y="${oy - 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
          <text x="${mx}" y="${oy + rows * cell + 24}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
          <text x="${ox + 2.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Object</text>
          <text x="${ox + 7.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Image</text>
          <polygon points="${toPts(pts)}" fill="#d1d5db" stroke="#111" stroke-width="1.6"/>
          ${withSol ? `<polygon points="${toPts(ref)}" fill="rgba(22,163,74,0.28)" stroke="#16a34a" stroke-width="2"/>` : ''}
        </svg>`;
        return {
          promptHtml: '',
          diagramHtml: `${baseSvg(false)}
            <p class="q-text" style="margin-top:6px;">The line AB is a mirror line.<br>(a) Draw the image of the object on the grid above. (2 marks)<br>(b) Name the movement. (1 mark)</p>`,
          answer: { a: null, b: ['reflection', 'flip'] },
          solutionHtml: `<b>Answer: (a)</b> Reflected image vertices ${ref.map(([c, r]) => `(${c},${r})`).join(', ')}:<br>${baseSvg(true)}<br><b>(b) Reflection</b> (or flip).`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw net (self-check)' },
        { key: 'b', label: '(b) Number of faces' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ['Maya','square-based pyramid',5], ['Devon','triangular-based pyramid',4], ['Sonia','triangular prism',5],
        ['Tariq','cube',6], ['Priya','cuboid',6], ['Liam','pentagonal pyramid',6], ['Nadia','hexagonal pyramid',7],
        ['Kyle','pentagonal prism',7], ['Tessa','hexagonal prism',8], ['Rohan','square-based pyramid',5],
        ['Chloe','triangular prism',5], ['Andre','triangular-based pyramid',4], ['Meera','cube',6],
        ['Dante','cuboid',6], ['Zara','pentagonal pyramid',6], ['Colin','hexagonal prism',8],
      ],
      render([name, solid, faces]) {
        let solidSvg = '', netSvg = '';
        if (solid === 'square-based pyramid') {
          solidSvg = `<polygon points="72,16 32,96 86,104 114,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="16" x2="86" y2="104" stroke="#111" stroke-width="1.5"/>
            <line x1="32" y1="96" x2="62" y2="74" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="62" y1="74" x2="114" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="72" y1="16" x2="62" y2="74" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
          netSvg = `<rect x="52" y="38" width="32" height="32" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="52,38 84,38 68,10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="52,70 84,70 68,98" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="52,38 52,70 24,54" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="84,38 84,70 112,54" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'triangular-based pyramid') {
          solidSvg = `<polygon points="72,16 30,96 114,96" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="16" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="30" y1="96" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="114" y1="96" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="30" y1="96" x2="114" y2="96" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
          netSvg = `<polygon points="68,12 28,84 108,84" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="48" y1="48" x2="88" y2="48" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="48" y1="48" x2="68" y2="84" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="88" y1="48" x2="68" y2="84" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'triangular prism') {
          solidSvg = `<polygon points="36,96 62,36 88,96" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="62" y1="36" x2="112" y2="26" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="96" x2="132" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="112" y1="26" x2="132" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="36" y1="96" x2="82" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="82" y1="82" x2="132" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="112" y1="26" x2="82" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
          netSvg = `<rect x="26" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="54" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="82" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="54,34 82,34 68,12" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="54,74 82,74 68,96" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'cube' || solid === 'cuboid') {
          const w = solid === 'cube' ? 52 : 70, h = 52;
          solidSvg = `<rect x="30" y="42" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="30,42 54,22 ${54 + w},22 ${30 + w},42" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${30 + w},42 ${54 + w},22 ${54 + w},${22 + h} ${30 + w},${42 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="16" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="68" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="94" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="10" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="66" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid.includes('pyramid')) {
          const n = solid.includes('pentagonal') ? 5 : 6;
          solidSvg = `<polygon points="72,14 26,88 54,104 96,104 120,86" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="14" x2="54" y2="104" stroke="#111" stroke-width="1.4"/>
            <line x1="72" y1="14" x2="96" y2="104" stroke="#111" stroke-width="1.4"/>
            <line x1="26" y1="88" x2="72" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="72" y1="70" x2="120" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <text x="72" y="118" text-anchor="middle" font-size="11" font-weight="700">(${n}-sided base)</text>`;
          netSvg = `<text x="68" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1 ${n}-sided base + ${n} triangles</text>`;
        } else {
          const n = solid.includes('pentagonal') ? 5 : 6;
          solidSvg = `<polygon points="36,36 72,22 108,36 108,92 72,106 36,92" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="22" x2="72" y2="106" stroke="#111" stroke-width="1.3"/>
            <text x="72" y="118" text-anchor="middle" font-size="11" font-weight="700">(${n}-sided prism)</text>`;
          netSvg = `<text x="68" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2 ${n}-sided ends + ${n} rectangles</text>`;
        }
        return {
          promptHtml: '',
          diagramHtml: `<div style="font-weight:700;font-size:14px;margin-bottom:4px;">${name}&rsquo;s Toy Block</div>
            <svg viewBox="0 0 144 124" width="144" height="124" aria-label="${solid}">${solidSvg}</svg>
            <p class="q-text" style="margin-top:6px;">(a) Draw the net of ${name}&rsquo;s toy block. (2 marks)<br>(b) How many faces does the toy block have? (1 mark)</p>`,
          answer: { a: null, b: faces },
          solutionHtml: `<b>Answer: (a)</b> Net of a ${solid}:<br><svg viewBox="0 0 136 106" width="136" height="106">${netSvg}</svg><br><b>(b) ${faces} faces</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Height of bar to draw (cups)' },
        { key: 'b', label: '(b) Pupil who drank LESS than threshold' },
      ],
      syllabusObj: [179, 180],
      variants: [
        ['Wednesday',[['Jan',5],['Sam',4],['Sue',8],['Boyo',2]],'Dick','SIX',6,4],
        ['Monday',[['Ann',6],['Ben',5],['Kim',8],['Ray',3]],'Leo','SEVEN',7,4],
        ['Tuesday',[['Mia',5],['Max',3],['Zoe',7],['Ian',4]],'Roy','SIX',6,4],
        ['Thursday',[['Lia',7],['Jay',5],['Ava',2],['Eli',4]],'Tom','EIGHT',8,4],
        ['Friday',[['Ria',4],['Dan',6],['Nia',8],['Ken',1]],'Pat','FIVE',5,4],
        ['Wednesday',[['Tia',6],['Jon',2],['Sia',5],['Bob',4]],'Ned','SEVEN',7,4],
        ['Monday',[['Eva',7],['Tim',5],['Ada',6],['Gus',3]],'Hal','EIGHT',8,5],
        ['Tuesday',[['Kay',8],['Ron',6],['Mae',4],['Sid',5]],'Art','SEVEN',7,5],
        ['Thursday',[['Joy',6],['Vic',5],['Fay',2],['Ted',6]],'Wes','SEVEN',7,5],
        ['Friday',[['Bea',5],['Gil',3],['Dee',7],['Lou',5]],'Mac','SIX',6,5],
        ['Wednesday',[['Pam',7],['Jim',4],['Val',8],['Don',6]],'Cal','FIVE',5,5],
        ['Monday',[['Dot',4],['Mel',2],['Peg',6],['Hal',5]],'Rex','SEVEN',7,4],
        ['Tuesday',[['Sue',6],['Ray',5],['Jan',3],['Sam',4]],'Ben','EIGHT',8,4],
        ['Thursday',[['Kim',7],['Leo',6],['Mia',5],['Roy',2]],'Max','SIX',6,4],
        ['Friday',[['Zoe',8],['Tom',4],['Lia',6],['Eli',5]],'Jay','SEVEN',7,5],
        ['Wednesday',[['Ava',5],['Ken',4],['Nia',7],['Pat',1]],'Dan','SIX',6,4],
      ],
      render([day, bars4, missName, missWord, missVal, thresh]) {
        const makeGraph = (showMissing) => {
          const ox = 56, oy = 18, gw = 250, gh = 162, yMax = 9;
          let grid = '';
          for (let v = 0; v <= yMax; v++) {
            const y = oy + gh - (v / yMax) * gh;
            grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#888" stroke-width="0.8"/>`;
            grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
          }
          const all = [...bars4, [missName, showMissing ? missVal : 0]];
          const slot = gw / 5, bw = 28;
          const rects = all.map(([lbl, val], i) => {
            const x = ox + i * slot + (slot - bw) / 2;
            const h = (val / yMax) * gh;
            const y = oy + gh - h;
            const fill = i === 4 && showMissing ? '#86efac' : '#cbd5e1';
            const stroke = i === 4 && showMissing ? '#16a34a' : '#111';
            return `${val > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` : ''}
              <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbl}</text>`;
          }).join('');
          return `<svg viewBox="0 0 326 218" width="320" height="214" aria-label="Bar graph of cups of water">
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            ${rects}
            <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Number of cups of water</text>
            <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pupils</text>
          </svg>`;
        };
        const lessPupil = [...bars4, [missName, missVal]].find(([, v]) => v < thresh)[0];
        return {
          promptHtml: `<p class="q-text">The incomplete bar graph below shows the number of cups of water 5 pupils drank last ${day}.</p>`,
          diagramHtml: `${makeGraph(false)}
            <p class="q-text" style="margin-top:6px;">(a) ${missName} drank ${missWord} cups of water. Complete the bar graph to show this (enter the bar height). (1 mark)<br>(b) Who drank LESS than ${thresh} glasses of water? (1 mark)</p>`,
          answer: { a: missVal, b: lessPupil },
          solutionHtml: `<b>Answer: (a)</b> Draw ${missName}&rsquo;s bar up to <b>${missVal}</b>:<br>${makeGraph(true)}<br><b>(b) ${lessPupil}</b> (the only pupil strictly below ${thresh}).`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of chicken', prefix: '$' },
        { key: 'b', label: '(b) Cost of 1 can pigeon peas', prefix: '$' },
        { key: 'c', label: '(c) Kilograms of rice', unit: 'kg' },
        { key: 'd', label: '(d) Cost for larger group', prefix: '$' },
      ],
      syllabusObj: [88, 98],
      variants: [
        ['Pam',4,1,2,12.00,2,7.25,5,2.40,10,15],
        ['Sita',3,1,2,14.00,2,6.50,4,2.50,10,15],
        ['Nadia',2,1,2,16.00,4,5.50,5,3.20,10,15],
        ['Priya',5,1,2,12.00,2,8.50,5,2.60,10,20],
        ['Tessa',4,1,2,10.00,3,6.00,6,2.50,10,15],
        ['Asha',3,1,2,12.00,4,6.25,5,2.80,10,15],
        ['Maya',2,1,2,14.00,2,7.50,4,2.50,10,20],
        ['Chloe',4,1,2,16.00,2,8.25,5,2.70,10,15],
        ['Meera',3,1,2,16.00,2,7.75,5,2.50,10,15],
        ['Zara',5,1,2,10.00,4,5.25,5,2.40,10,15],
        ['Leah',4,1,2,14.00,2,6.75,6,2.50,10,20],
        ['Nina',2,1,2,12.00,4,6.50,5,2.80,10,15],
        ['Rina',3,1,2,18.00,2,8.50,4,2.75,10,15],
        ['Dana',4,1,2,12.00,4,5.75,5,2.60,10,20],
        ['Jade',3,1,2,10.00,2,7.50,6,2.50,10,15],
        ['Kira',5,1,2,14.00,2,9.25,5,2.90,10,15],
      ],
      render([name, cw, cn, cd, cRate, pQty, pUnit, rKg, rRate, baseP, targetP], S) {
        const chkKg = cw + cn / cd;
        const ansA = Number((chkKg * cRate).toFixed(2));
        const peasTot = Number((pQty * pUnit).toFixed(2));
        const riceTot = Number((rKg * rRate).toFixed(2));
        const billTot = Number((ansA + peasTot + riceTot).toFixed(2));
        const ansD = Number(((billTot / baseP) * targetP).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought some ingredients to make pelau. Her bill is shown below.</p>
            <table class="exam-table" style="width:92%;">
              <tr><th>Ingredient</th><th>Quantity</th><th>Unit Cost</th><th>Total Cost</th></tr>
              <tr><td>Chicken</td><td>${S.mixed(cw, cn, cd)} kg</td><td>$${cRate.toFixed(2)} per kg</td><td>&#9744;</td></tr>
              <tr><td>Pigeon Peas</td><td>${pQty} cans</td><td>$&#9744; per can</td><td>$${peasTot.toFixed(2)}</td></tr>
              <tr><td>Rice</td><td>&#9744; kg</td><td>$${rRate.toFixed(2)} per kg</td><td>$${riceTot.toFixed(2)}</td></tr>
              <tr><th colspan="3" style="text-align:right;padding-right:10px;">Total Cost</th><th>$${billTot.toFixed(2)}</th></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) Calculate the cost of ${S.mixed(cw, cn, cd)} kg chicken. (1 mark)<br>(b) What is the cost of ONE can of pigeon peas? (1 mark)<br>(c) How many kilograms of rice did she buy? (1 mark)<br>(d) These ingredients make pelau for ${baseP} persons. How much will it cost ${name} to make pelau for ${targetP} persons? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: pUnit, c: rKg, d: ansD },
          solutionHtml: `<b>Answer:</b> (a) ${chkKg} &times; $${cRate.toFixed(2)} = <b>$${ansA.toFixed(2)}</b>; (b) $${peasTot.toFixed(2)} &divide; ${pQty} = <b>$${pUnit.toFixed(2)}</b>; (c) $${riceTot.toFixed(2)} &divide; $${rRate.toFixed(2)} = <b>${rKg} kg</b>; (d) ($${billTot.toFixed(2)} &divide; ${baseP}) &times; ${targetP} = <b>$${ansD.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Games by BOTH in 1 day' },
        { key: 'b', label: '(b) More games by Factory B in 1 week', unit: 'games' },
        { key: 'c', label: '(c) Days to produce target total', unit: 'days' },
      ],
      syllabusObj: [25, 31],
      variants: [
        [10,15,5,20], [12,16,5,15], [15,10,5,18], [8,14,5,25], [20,12,5,12], [14,18,5,16],
        [16,12,5,14], [10,20,5,15], [18,14,5,12], [12,10,6,20], [15,15,5,16], [9,12,6,20],
        [11,13,5,18], [22,16,5,15], [13,17,5,14], [14,12,6,15],
      ],
      render([prodA, extraB, daysWk, totDays]) {
        const prodB = prodA + extraB;
        const ansA = prodA + prodB;
        const ansB = extraB * daysWk;
        const totGames = ansA * totDays;
        return {
          promptHtml: `<p class="q-text">In ONE day Factory A produces ${prodA} computer games, while Factory B produces ${extraB} <b>more</b> games than Factory A.</p>
            <p class="q-text">(a) How many computer games did BOTH factories produce in ONE day? (1 mark)<br>(b) BOTH factories operate ${daysWk} days per week. How many more games were produced by Factory B than by Factory A in ONE week? (2 marks)<br>(c) BOTH factories produced a total of ${totGames} games. How many days did it take them to do so? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB, c: totDays },
          solutionHtml: `<b>Answer:</b> Factory B produces ${prodA} + ${extraB} = ${prodB} games/day.<br>(a) ${prodA} + ${prodB} = <b>${ansA}</b> games/day;<br>(b) ${extraB} &times; ${daysWk} = <b>${ansB} games</b>;<br>(c) ${totGames} &divide; ${ansA} = <b>${totDays} days</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Radius of circular end', unit: 'm' },
        { key: 'b', label: '(b) Perimeter of race track', unit: 'm' },
        { key: 'c', label: '(c) Area of race track', unit: 'm²' },
      ],
      syllabusObj: [144, 155],
      variants: [
        [25,7], [30,7], [20,7], [35,7], [40,7], [28,7], [32,7], [45,7],
        [40,14], [50,14], [35,14], [60,14], [45,14], [30,14], [50,21], [60,21],
      ],
      render([rectL, r], S) {
        const d = r * 2;
        const circ = 44 * (r / 7);
        const perim = 2 * rectL + circ;
        const rectA = rectL * d;
        const circA = 154 * (r / 7) * (r / 7);
        const area = rectA + circA;
        return {
          promptHtml: '',
          diagramHtml: `<svg viewBox="0 0 280 116" width="272" height="112" aria-label="Race track ${rectL} m by ${d} m">
            <text x="140" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Race track</text>
            <path d="M74,26 L206,26 A28,28 0 0 1 206,82 L74,82 A28,28 0 0 1 74,26 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="74" y1="26" x2="74" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <line x1="206" y1="26" x2="206" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <line x1="140" y1="26" x2="140" y2="82" stroke="#111" stroke-width="1.2"/>
            <text x="58" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
            <text x="108" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
            <text x="150" y="59" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d} m</text>
            <text x="222" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">C</text>
            <line x1="74" y1="86" x2="74" y2="108" stroke="#111" stroke-width="1.1"/>
            <line x1="206" y1="86" x2="206" y2="108" stroke="#111" stroke-width="1.1"/>
            <line x1="74" y1="100" x2="206" y2="100" stroke="#111" stroke-width="1.2"/>
            <text x="140" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rectL} m</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(Use &pi; = ${S.frac(22, 7)})<br>(a) State the radius of the circular end of the race track. (1 mark)<br>(b) Calculate the perimeter of the race track. (2 marks)<br>(c) What is the area of the race track? (2 marks)</p>`,
          answer: { a: r, b: perim, c: area },
          solutionHtml: `<b>Answer:</b> (a) Radius = ${d} &divide; 2 = <b>${r} m</b>;<br>(b) Two semicircles = 1 circle of circumference &pi;d = ${S.frac(22, 7)} &times; ${d} = ${circ} m; Perimeter = ${circ} + ${rectL} + ${rectL} = <b>${perim} m</b>;<br>(c) Rectangle = ${rectL} &times; ${d} = ${rectA} m&sup2;; Circle = ${S.frac(22, 7)} &times; ${r} &times; ${r} = ${circA} m&sup2;; Total Area = ${rectA} + ${circA} = <b>${area} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of call', prefix: '$' },
        { key: 'b', label: '(b) Duration of call', unit: 'minutes' },
      ],
      syllabusObj: [88, 97],
      variants: [
        [1.15,0.85,1.25,0.75,'Sharlene','A','Thursday night',15,'Akil','B','10 a.m. on Monday',24],
        [1.20,0.80,1.25,0.70,'Sonia','A','Friday night',18,'Devon','B','11 a.m. on Tuesday',20],
        [1.10,0.90,1.50,0.75,'Priya','A','Wednesday night',14,'Tariq','B','2 p.m. on Monday',18],
        [1.25,0.85,1.20,0.75,'Nadia','A','Monday night',16,'Liam','B','9 a.m. on Friday',25],
        [1.15,0.75,1.25,0.65,'Tessa','A','Saturday night',20,'Rohan','B','3 p.m. on Wednesday',16],
        [1.30,0.80,1.40,0.70,'Maya','A','Tuesday night',15,'Andre','B','10 a.m. on Thursday',20],
        [1.15,0.85,1.25,0.75,'Chloe','B','Thursday night',18,'Dante','A','1 p.m. on Monday',20],
        [1.20,0.90,1.25,0.80,'Meera','B','Friday night',15,'Colin','A','11 a.m. on Tuesday',25],
        [1.10,0.85,1.50,0.70,'Zara','A','Sunday night',12,'Kyle','B','4 p.m. on Monday',22],
        [1.25,0.80,1.20,0.65,'Leah','A','Wednesday night',25,'Joel','B','10 a.m. on Friday',30],
        [1.15,0.90,1.25,0.75,'Nina','B','Monday night',16,'Mark','B','2 p.m. on Tuesday',28],
        [1.20,0.85,1.40,0.75,'Rina','A','Thursday night',20,'Luke','B','9 a.m. on Wednesday',15],
        [1.25,0.75,1.50,0.80,'Dana','A','Friday night',16,'Omar','B','11 a.m. on Thursday',24],
        [1.10,0.80,1.25,0.70,'Jade','B','Tuesday night',20,'Sean','A','3 p.m. on Monday',30],
        [1.30,0.85,1.20,0.75,'Kira','A','Saturday night',18,'Paul','B','10 a.m. on Friday',25],
        [1.15,0.80,1.50,0.75,'Asha','B','Wednesday night',24,'Carl','B','1 p.m. on Tuesday',16],
      ],
      render([dA, nA, dB, nB, p1, c1, t1, m1, p2, c2, t2, m2]) {
        const r1 = c1 === 'A' ? nA : nB;
        const ansA = Number((m1 * r1).toFixed(2));
        const r2 = c2 === 'A' ? dA : dB;
        const cost2 = Number((m2 * r2).toFixed(2));
        return {
          promptHtml: `<p class="q-text" style="text-align:center;font-weight:700;">Rates per Minute for Cellular Phone Companies</p>
            <table class="exam-table" style="width:86%;">
              <tr><th></th><th>Company A</th><th>Company B</th></tr>
              <tr><td style="text-align:left;padding-left:8px;"><b>DAY</b><br>7:00 a.m. to 7:00 p.m.</td><td>$${dA.toFixed(2)}</td><td>$${dB.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:8px;"><b>NIGHT</b><br>7:00 p.m. to 7:00 a.m.</td><td>${Math.round(nA * 100)}&cent;</td><td>${Math.round(nB * 100)}&cent;</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) ${p1} has a phone from Company ${c1}. She spent ${m1} minutes talking to her friend on ${t1}. How much does she pay for this call? (2 marks)<br>(b) ${p2} has a phone from Company ${c2}. He calls a friend at ${t2}. The call costs $${cost2.toFixed(2)}. How long did that phone call last? (3 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: m2 },
          solutionHtml: `<b>Answer:</b> (a) Company ${c1} NIGHT rate = $${r1.toFixed(2)}/min &rarr; ${m1} &times; $${r1.toFixed(2)} = <b>$${ansA.toFixed(2)}</b>;<br>(b) ${t2} is DAY, Company ${c2} DAY rate = $${r2.toFixed(2)}/min &rarr; $${cost2.toFixed(2)} &divide; $${r2.toFixed(2)} = <b>${m2} minutes</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction shaded' },
        { key: 'bi', label: '(b)(i) Complete 6th & 7th (self-check)' },
        { key: 'bii', label: '(b)(ii) Explain pattern rule (self-check)' },
      ],
      syllabusObj: [119, 120],
      variants: [
        [8,7,2,1], [8,0,2,1], [8,1,2,1], [8,2,2,1], [8,7,2,-1], [8,3,3,1], [8,5,1,1], [8,4,3,-1],
        [6,0,2,1], [6,5,1,1], [6,1,2,-1], [6,3,1,-1], [10,9,2,1], [10,0,3,1], [12,11,3,1], [12,0,3,-1],
      ],
      render([parts, startSec, step, dir], S) {
        const drawCirc = (shadedIdx, lbl, r = 24) => {
          const cx = r + 4, cy = r + 4;
          let wedges = '';
          for (let i = 0; i < parts; i++) {
            const a1 = (i * 2 * Math.PI) / parts - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / parts - Math.PI / 2;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            const fill = i === shadedIdx ? '#374151' : '#fff';
            wedges += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#111" stroke-width="1.1"/>`;
          }
          return `<div style="display:inline-block;text-align:center;margin:0 5px;"><svg viewBox="0 0 ${(r + 4) * 2} ${(r + 4) * 2}" width="${(r + 4) * 2}" height="${(r + 4) * 2}">${wedges}</svg><div style="font-size:12px;font-weight:700;">${lbl}</div></div>`;
        };
        const idxAt = (k) => ((startSec + dir * step * k) % parts + parts) % parts;
        const topRow = ['1<sup>st</sup>','2<sup>nd</sup>','3<sup>rd</sup>','4<sup>th</sup>','5<sup>th</sup>'].map((l, k) => drawCirc(idxAt(k), l, 22)).join('');
        const blankRow = drawCirc(-1, '6<sup>th</sup>', 24) + drawCirc(-1, '7<sup>th</sup>', 24);
        const solRow = drawCirc(idxAt(5), '6<sup>th</sup>', 24) + drawCirc(idxAt(6), '7<sup>th</sup>', 24);
        const dirTxt = dir === 1 ? 'clockwise' : 'anti-clockwise';
        const deg = Math.round((step / parts) * 360);
        return {
          promptHtml: `<p class="q-text">Study the position of the shaded portion in the circles below.</p>`,
          diagramHtml: `<div style="margin:6px 0;">${topRow}</div>
            <p class="q-text">A rule was used to make the pattern of figures above.<br>(a) What FRACTION of EACH circle is shaded? (1 mark)<br>(b) (i) Complete the next TWO figures in the pattern. (2 marks)</p>
            <div style="margin:4px 0;">${blankRow}</div>
            <p class="q-text">(ii) Explain how you got your answer. (2 marks)</p>`,
          answer: { a: { str: `1/${parts}`, dec: 1 / parts }, bi: null, bii: null },
          solutionHtml: `<b>Answer: (a) ${S.frac(1, parts)}</b> (1 out of ${parts} equal sectors is shaded);<br><b>(b)(i)</b> 6<sup>th</sup> and 7<sup>th</sup> figures:<br><div style="margin:4px 0;">${solRow}</div><b>(b)(ii)</b> The shaded sector rotates <b>${dirTxt}</b> by <b>${step} sector${step === 1 ? '' : 's'}</b> (${deg}&deg; ${dirTxt}) each step.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Houses on street', unit: 'houses' },
        { key: 'b', label: '(b) More houses built', unit: 'houses' },
        { key: 'c', label: '(c) Percentage on target street', unit: '%' },
      ],
      syllabusObj: [180, 90],
      variants: [
        ["Mr. Willy's",20,[['Tamarind Terrace',1],['Pommerac Place',4],['Coconut Crescent',3],['Lemon Lane',2]],3,1,2,0],
        ["Mr. Grant's",15,[['Tamarind Terrace',2],['Pommerac Place',4],['Coconut Crescent',3],['Lemon Lane',1]],2,1,0,3],
        ["Mr. Ali's",25,[['Mango Drive',2],['Guava Gardens',4],['Coconut Crescent',1],['Lemon Lane',3]],3,1,3,0],
        ["Mr. Singh's",30,[['Tamarind Terrace',3],['Pommerac Place',4],['Cedar Court',2],['Lime Lane',1]],2,1,0,3],
        ["Ms. Khan's",10,[['Palm Place',2],['Pommerac Place',5],['Coconut Crescent',2],['Lemon Lane',1]],0,1,2,3],
        ["Mr. Reid's",20,[['Hibiscus Heights',1],['Orchid Oval',5],['Lotus Lane',2],['Rose Road',2]],2,1,3,0],
        ["Mr. James'",25,[['Tamarind Terrace',3],['Pommerac Place',5],['Coconut Crescent',1],['Lemon Lane',1]],0,1,0,2],
        ["Mr. Paul's",12,[['Cedar Street',2],['Teak Terrace',4],['Mahogany Way',3],['Pine Place',1]],3,1,2,0],
        ["Mr. Clarke's",20,[['Tamarind Terrace',2],['Pommerac Place',5],['Coconut Crescent',2],['Lemon Lane',1]],1,1,0,3],
        ["Mrs. Ford's",15,[['Mango Lane',1],['Plum Place',4],['Guava Road',3],['Cherry Close',2]],3,1,2,0],
        ["Mr. Lewis'",30,[['Tamarind Terrace',2],['Pommerac Place',3],['Coconut Crescent',4],['Lemon Lane',1]],0,2,1,3],
        ["Mr. Peters'",20,[['Bamboo Blvd',3],['Palm Court',4],['Fern Avenue',1],['Moss Lane',2]],3,1,0,2],
        ["Mr. Ram's",40,[['Tamarind Terrace',1],['Pommerac Place',4],['Coconut Crescent',2],['Lemon Lane',3]],2,1,3,0],
        ["Mrs. Shaw's",10,[['Orchid Way',2],['Tulip Terrace',5],['Lily Lane',2],['Daisy Drive',1]],0,1,2,3],
        ["Mr. Gomez'",25,[['Tamarind Terrace',2],['Pommerac Place',4],['Coconut Crescent',1],['Lemon Lane',3]],1,1,3,2],
        ["Mr. Sammy's",20,[['Cedar Lane',1],['Teak Place',5],['Pine Road',3],['Oak Close',1]],2,1,2,0],
      ],
      render([co, keyVal, rows, aIdx, bHi, bLo, cIdx]) {
        const houseIcon = (x, y) => `<path d="M${x},${y + 9} L${x + 8},${y} L${x + 16},${y + 9} L${x + 13},${y + 9} L${x + 13},${y + 20} L${x + 3},${y + 20} L${x + 3},${y + 9} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        const rowH = 30, oy = 32;
        const body = rows.map(([st, cnt], r) => {
          const y = oy + r * rowH;
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += houseIcon(142 + i * 26, y + 5);
          return `<text x="14" y="${y + 20}" font-family="Times New Roman, serif" font-size="13" font-weight="700">${st}</text>${icons}`;
        }).join('');
        const totIcons = rows.reduce((a, [, c]) => a + c, 0);
        const totHouses = totIcons * keyVal;
        const ansA = rows[aIdx][1] * keyVal;
        const ansB = (rows[bHi][1] - rows[bLo][1]) * keyVal;
        const ansC = Math.round((rows[cIdx][1] / totIcons) * 100);
        return {
          promptHtml: `<p class="q-text">${co} construction company built houses on four different streets, as on the pictograph below.</p>`,
          diagramHtml: `<svg viewBox="0 0 304 190" width="300" height="186" aria-label="Pictograph of houses">
            <rect x="6" y="6" width="292" height="148" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="14" y="24" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Number of houses under construction</text>
            <line x1="6" y1="30" x2="298" y2="30" stroke="#111" stroke-width="1.1"/>
            <line x1="134" y1="30" x2="134" y2="154" stroke="#111" stroke-width="1.1"/>
            ${body}
            <text x="108" y="178" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">(</text>
            ${houseIcon(116, 162)}
            <text x="138" y="178" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">= ${keyVal} houses)</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) How many houses are under construction in ${rows[aIdx][0]}? (1 mark)<br>(b) How many <b>more</b> houses were built on ${rows[bHi][0]} than on ${rows[bLo][0]}? (2 marks)<br>(c) What percentage (%) of houses under construction are on ${rows[cIdx][0]}? (2 marks)</p>`,
          answer: { a: ansA, b: ansB, c: ansC },
          solutionHtml: `<b>Answer:</b> (a) ${rows[aIdx][1]} &times; ${keyVal} = <b>${ansA} houses</b>;<br>(b) (${rows[bHi][1]} &minus; ${rows[bLo][1]}) &times; ${keyVal} = <b>${ansB} houses</b>;<br>(c) Total = ${totIcons} &times; ${keyVal} = ${totHouses} houses; (${rows[cIdx][1] * keyVal} / ${totHouses}) &times; 100% = <b>${ansC}%</b>.`,
        };
      },
    },
  ],
};
