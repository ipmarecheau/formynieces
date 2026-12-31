/**
 * ============================================================================
 * T&T SEA 2006 Mathematics (04234011/T&T SEA 2006) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2006,
  code: '04234011/T&T SEA 2006',
  title: 'T&T SEA 2006 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [72, 47],
      variants: [
        [0.75, 3, 4], [0.25, 1, 4], [0.5, 1, 2], [0.2, 1, 5],
        [0.4, 2, 5], [0.6, 3, 5], [0.8, 4, 5], [0.125, 1, 8],
        [0.375, 3, 8], [0.625, 5, 8], [0.875, 7, 8], [0.35, 7, 20],
        [0.45, 9, 20], [0.65, 13, 20], [0.15, 3, 20], [0.85, 17, 20],
      ],
      render([dec, num, den]) {
        const s = String(dec);
        const places = s.includes('.') ? s.split('.')[1].length : 0;
        const base = Math.pow(10, places);
        const rawN = Math.round(dec * base);
        return {
          promptHtml: `<p class="q-text">Write ${s} as a common fraction.</p>`,
          diagramHtml: '',
          answer: { str: `${num}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${num}/${den}</b> — ${s} = ${rawN}/${base}, which simplifies to <b>${num}/${den}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10, 3],
      variants: [
        [2413, 'hundred', 100], [3682, 'hundred', 100], [4259, 'hundred', 100], [5841, 'hundred', 100],
        [7164, 'hundred', 100], [6328, 'hundred', 100], [8972, 'hundred', 100], [1549, 'hundred', 100],
        [4785, 'thousand', 1000], [6342, 'thousand', 1000], [8519, 'thousand', 1000], [2194, 'thousand', 1000],
        [3468, 'ten', 10], [5273, 'ten', 10], [9136, 'ten', 10], [7894, 'hundred', 100],
      ],
      render([n, placeName, factor]) {
        const ans = Math.round(n / factor) * factor;
        const fmt = (x) => x.toLocaleString('en-US');
        return {
          promptHtml: `<p class="q-text">Approximate ${fmt(n)} to the NEAREST ${placeName}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Rounding ${fmt(n)} to the nearest ${placeName} gives <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79, 80],
      variants: [
        [['0.20', '0.12', '0.21'], 'SMALLEST'], [['0.45', '0.54', '0.40'], 'SMALLEST'],
        [['0.30', '0.03', '0.33'], 'SMALLEST'], [['0.72', '0.27', '0.70'], 'SMALLEST'],
        [['0.80', '0.08', '0.81'], 'SMALLEST'], [['0.65', '0.56', '0.60'], 'SMALLEST'],
        [['0.19', '0.91', '0.90'], 'SMALLEST'], [['0.41', '0.14', '0.40'], 'SMALLEST'],
        [['0.52', '0.25', '0.50'], 'LARGEST'], [['0.68', '0.86', '0.80'], 'LARGEST'],
        [['0.39', '0.93', '0.90'], 'LARGEST'], [['0.15', '0.51', '0.50'], 'LARGEST'],
        [['0.74', '0.47', '0.70'], 'SMALLEST'], [['0.28', '0.82', '0.20'], 'SMALLEST'],
        [['0.63', '0.36', '0.60'], 'LARGEST'], [['0.49', '0.94', '0.40'], 'SMALLEST'],
      ],
      render([strs, dir]) {
        const sorted = [...strs].sort((a, b) => (dir === 'SMALLEST' ? Number(a) - Number(b) : Number(b) - Number(a)));
        const esc = (s) => {
          const n = Number(s);
          const trimmed = String(n);
          return s !== trimmed ? `(?:${s.replace('.', '\\.')}|${trimmed.replace('.', '\\.')})` : s.replace('.', '\\.');
        };
        const pat = new RegExp(`^${sorted.map(esc).join('[\\s,;<>]+')}$`);
        const canonical = sorted.join(', ');
        return {
          promptHtml: `<p class="q-text">Write the following numbers in order of size, starting with the ${dir}.</p>
            <p class="q-text" style="margin-left:28px;letter-spacing:0.5px;">${strs.join('&emsp;&emsp;')}</p>`,
          diagramHtml: '',
          answer: [pat],
          sampleText: canonical,
          solutionHtml: `<b>Answer: ${canonical}</b> — Comparing tenths then hundredths in order from the ${dir.toLowerCase()} gives <b>${canonical}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        ['3.0', '0.5'], ['4.0', '0.5'], ['4.5', '0.5'], ['3.6', '0.6'],
        ['4.2', '0.7'], ['5.6', '0.8'], ['6.3', '0.9'], ['2.4', '0.4'],
        ['2.8', '0.4'], ['3.5', '0.5'], ['4.8', '0.6'], ['5.4', '0.9'],
        ['6.4', '0.8'], ['4.9', '0.7'], ['3.2', '0.4'], ['7.2', '0.8'],
      ],
      render([a, b]) {
        const ans = Math.round(Number(a) / Number(b));
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a} &divide; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10: ${Math.round(Number(a) * 10)} &divide; ${Math.round(Number(b) * 10)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3, 6],
      variants: [
        [[9, 6, 2, 8], 2000, 3000, 'LARGEST'], [[7, 4, 3, 9], 3000, 4000, 'LARGEST'],
        [[5, 8, 4, 1], 4000, 5000, 'LARGEST'], [[6, 3, 5, 9], 5000, 6000, 'LARGEST'],
        [[2, 8, 6, 7], 6000, 7000, 'LARGEST'], [[9, 1, 7, 4], 7000, 8000, 'LARGEST'],
        [[3, 8, 5, 2], 2000, 3000, 'LARGEST'], [[4, 9, 1, 6], 4000, 5000, 'LARGEST'],
        [[8, 3, 5, 7], 5000, 6000, 'SMALLEST'], [[9, 2, 6, 4], 4000, 5000, 'SMALLEST'],
        [[7, 1, 3, 8], 3000, 4000, 'SMALLEST'], [[6, 9, 2, 5], 2000, 3000, 'SMALLEST'],
        [[8, 4, 7, 3], 7000, 8000, 'LARGEST'], [[5, 9, 1, 8], 8000, 9000, 'LARGEST'],
        [[6, 2, 9, 3], 6000, 7000, 'SMALLEST'], [[4, 7, 3, 9], 3000, 4000, 'SMALLEST'],
      ],
      render([digits, lo, hi, mode]) {
        const lead = Math.floor(lo / 1000);
        const rest = digits.filter((d) => d !== lead).sort((a, b) => (mode === 'LARGEST' ? b - a : a - b));
        const ans = Number([lead, ...rest].join(''));
        const boxes = digits.map((d) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border:1.4px solid #111;font-weight:700;margin:0 8px;">${d}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">Use ALL the digits below to make the ${mode} four digit number between ${lo} and ${hi}.</p>
            <div style="margin:12px 0 6px 24px;">${boxes}</div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The thousands digit must be <b>${lead}</b>. Arrange the remaining digits (${rest.join(', ')}) in ${mode === 'LARGEST' ? 'descending' : 'ascending'} order to get <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'prizes',
      syllabusObj: [22, 29],
      variants: [
        ['fifth', 5, 63], ['fourth', 4, 55], ['sixth', 6, 74], ['third', 3, 47],
        ['fifth', 5, 84], ['eighth', 8, 99], ['fourth', 4, 71], ['seventh', 7, 65],
        ['sixth', 6, 89], ['fifth', 5, 92], ['third', 3, 58], ['ninth', 9, 85],
        ['fourth', 4, 67], ['seventh', 7, 79], ['sixth', 6, 53], ['eighth', 8, 75],
      ],
      render([ord, step, total]) {
        const ans = Math.floor(total / step);
        const rem = total % step;
        return {
          promptHtml: `<p class="q-text">At a supermarket opening, every ${ord} customer is given a prize. If ${total} customers enter in the first hour, how many prizes would be given out?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} prizes</b> — ${total} &divide; ${step} = ${ans} remainder ${rem}, so <b>${ans}</b> prizes are given out.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [111, 222, 333, 222], [100, 200, 300, 200], [150, 300, 450, 300], [120, 240, 360, 240],
        [125, 250, 375, 250], [140, 280, 420, 280], [210, 420, 630, 420], [130, 260, 390, 260],
        [111, 222, 333, 111], [100, 200, 300, 150], [120, 240, 360, 180], [150, 300, 450, 150],
        [200, 400, 600, 300], [125, 250, 375, 125], [160, 320, 480, 240], [180, 360, 540, 270],
      ],
      render([a, b, c, div]) {
        const sum = a + b + c;
        const ans = sum / div;
        return {
          promptHtml: `<p class="q-text">Write the number in the box to complete the sentence.</p>
            <p class="q-text" style="margin-left:20px;font-size:16px;">${a} + ${b} + ${c} = ${div} &times; <span style="display:inline-block;width:44px;height:24px;border:1.4px solid #111;vertical-align:middle;"></span></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} + ${c} = ${sum}; ${sum} &divide; ${div} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [43, 30],
      variants: [
        [10, 2, 50], [8, 3, 60], [12, 2, 46], [5, 4, 68],
        [15, 2, 56], [7, 3, 57], [9, 5, 85], [14, 2, 64],
        [6, 4, 72], [11, 3, 75], [20, 2, 70], [4, 5, 95],
        [13, 3, 84], [16, 2, 62], [8, 4, 96], [12, 3, 90],
      ],
      render([add, mult, out]) {
        const ans = out / mult - add;
        return {
          promptHtml: `<p class="q-text">What number should go in the circle to make the operation correct?</p>`,
          diagramHtml: `<svg viewBox="0 0 180 210" width="168" height="196" aria-label="Function machine flowchart">
            <defs><marker id="q8-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <circle cx="90" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="90" y1="42" x2="90" y2="59" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="44" y="61" width="92" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="81" text-anchor="middle" font-family="Times New Roman, serif" font-size="14">Add ${add}</text>
            <line x1="90" y1="91" x2="90" y2="108" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="34" y="110" width="112" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="130" text-anchor="middle" font-family="Times New Roman, serif" font-size="14">Multiply by ${mult}</text>
            <line x1="90" y1="140" x2="90" y2="157" stroke="#111" stroke-width="1.3" marker-end="url(#q8-arr)"/>
            <rect x="64" y="159" width="52" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="179" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${out}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: ${out} &divide; ${mult} = ${out / mult}; ${out / mult} &minus; ${add} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [24, 21],
      variants: [
        ['Billy', 7, 6], ['Asha', 8, 5], ['Devon', 9, 7], ['Sita', 12, 4],
        ['Kevin', 15, 6], ['Maya', 11, 8], ['Rohan', 14, 5], ['Nadia', 16, 4],
        ['Tariq', 13, 6], ['Zara', 18, 5], ['Liam', 20, 7], ['Priya', 9, 8],
        ['Andre', 12, 7], ['Chloe', 15, 8], ['Marcus', 22, 4], ['Ria', 17, 5],
      ],
      render([name, rate, hrs]) {
        const ans = rate * hrs;
        return {
          promptHtml: `<p class="q-text">${name} earns $${rate} per hour. How much money will ${name === 'Billy' || name === 'Devon' || name === 'Kevin' || name === 'Rohan' || name === 'Tariq' || name === 'Liam' || name === 'Andre' || name === 'Marcus' ? 'he' : 'she'} earn in ${hrs} hours?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — $${rate} &times; ${hrs} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['bat', 300, 350], ['bicycle', 420, 500], ['watch', 180, 235], ['jacket', 250, 315],
        ['fan', 160, 205], ['bag', 120, 165], ['radio', 240, 295], ['camera', 520, 610],
        ['kettle', 140, 185], ['chair', 275, 340], ['guitar', 480, 565], ['lamp', 95, 130],
        ['helmet', 210, 260], ['speaker', 360, 445], ['printer', 450, 525], ['skateboard', 190, 248],
      ],
      render([item, cp, sp]) {
        const ans = sp - cp;
        return {
          promptHtml: `<p class="q-text">A ${item} was bought for $${cp.toFixed(2)} and sold for $${sp.toFixed(2)}. Calculate, in DOLLARS, the profit made.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Profit = Selling Price &minus; Cost Price = $${sp.toFixed(2)} &minus; $${cp.toFixed(2)} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'coins',
      syllabusObj: [14, 15],
      variants: [
        [10, 6.00], [10, 8.00], [10, 4.50], [10, 7.20],
        [25, 5.00], [25, 7.50], [25, 4.00], [25, 9.25],
        [5, 3.00], [5, 4.50], [5, 2.75], [5, 6.00],
        [10, 9.30], [25, 6.50], [5, 3.60], [10, 5.80],
      ],
      render([coin, dollars]) {
        const cents = Math.round(dollars * 100);
        const ans = cents / coin;
        return {
          promptHtml: `<p class="q-text">How many ${coin}&cent; coins can I get from $${dollars.toFixed(2)}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — $${dollars.toFixed(2)} = ${cents}&cent;; ${cents} &divide; ${coin} = <b>${ans}</b> coins.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [3, 2, 2], [4, 2, 2], [3, 3, 2], [5, 2, 2],
        [4, 3, 2], [3, 2, 3], [5, 3, 2], [4, 2, 3],
        [2, 2, 3], [3, 3, 3], [4, 3, 3], [5, 2, 3],
        [2, 3, 2], [6, 2, 2], [3, 4, 2], [4, 4, 2],
      ],
      render([W, H, D], S) {
        const ans = W * H * D;
        return {
          promptHtml: `<p class="q-text">The cuboid below is made up of blocks of volume 1 cm<sup>3</sup>. What is the volume of the cuboid?</p>`,
          diagramHtml: S.cubeBlock(W, H, D, 0),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm<sup>3</sup></b> — Volume = ${W} &times; ${H} &times; ${D} = <b>${ans} cm<sup>3</sup></b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'mixed_number', unit: 'hours',
      syllabusObj: [173, 174],
      variants: [
        ['Jeremy', 75, '1 1/4', 1.25], ['Amina', 90, '1 1/2', 1.5], ['Kyle', 105, '1 3/4', 1.75], ['Ria', 150, '2 1/2', 2.5],
        ['Devon', 135, '2 1/4', 2.25], ['Nia', 165, '2 3/4', 2.75], ['Sam', 45, '3/4', 0.75], ['Tessa', 30, '1/2', 0.5],
        ['Andre', 15, '1/4', 0.25], ['Maya', 195, '3 1/4', 3.25], ['Liam', 210, '3 1/2', 3.5], ['Zara', 225, '3 3/4', 3.75],
        ['Omari', 80, '1 1/3', 4 / 3], ['Priya', 100, '1 2/3', 5 / 3], ['Noah', 140, '2 1/3', 7 / 3], ['Chloe', 160, '2 2/3', 8 / 3],
      ],
      render([name, mins, str, dec]) {
        return {
          promptHtml: `<p class="q-text">${name} did a Maths test in ${mins} minutes. How many hours did ${['Jeremy','Kyle','Devon','Sam','Andre','Liam','Omari','Noah'].includes(name) ? 'he' : 'she'} take?</p>`,
          diagramHtml: '',
          answer: { str, dec },
          solutionHtml: `<b>Answer: ${str} hours</b> — ${mins} &divide; 60 = <b>${str} hours</b>${Number.isInteger(dec * 4) ? ` (or ${dec} hours)` : ''}.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 115],
      variants: [
        [42], [36], [48], [54], [27], [33], [39], [45],
        [51], [57], [63], [69], [72], [75], [81], [96],
      ],
      render([perim]) {
        const ans = perim / 3;
        return {
          promptHtml: `<p class="q-text">The perimeter of an equilateral triangle is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 190 138" width="180" height="130" aria-label="Equilateral triangle">
            <polygon points="95,14 28,122 162,122" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="55" y1="62" x2="68" y2="70" stroke="#111" stroke-width="1.4"/>
            <line x1="122" y1="70" x2="135" y2="62" stroke="#111" stroke-width="1.4"/>
            <line x1="95" y1="114" x2="95" y2="130" stroke="#111" stroke-width="1.4"/>
          </svg><p class="q-text" style="margin-top:4px;">What is the length of ONE side of the triangle?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — All 3 sides of an equilateral triangle are equal: ${perim} &divide; 3 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'posts',
      syllabusObj: [138, 143],
      variants: [
        [10, 10, 2], [12, 12, 2], [15, 15, 3], [16, 16, 4],
        [14, 10, 2], [18, 12, 3], [20, 16, 4], [12, 8, 2],
        [20, 20, 5], [18, 18, 3], [15, 10, 5], [24, 16, 4],
        [16, 12, 2], [21, 15, 3], [25, 15, 5], [14, 14, 2],
      ],
      render([w, h, gap]) {
        const perim = 2 * (w + h);
        const ans = perim / gap;
        const plants = [0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((c) => `<text x="${48 + c * 26}" y="${58 + r * 24}" font-size="11" fill="#333">&#9663;</text>`).join('')).join('');
        return {
          promptHtml: `<p class="q-text">Below is a diagram of Bob's vegetable garden. He constructs a fence around it by placing posts ${gap} metres apart. How many posts will he use?</p>`,
          diagramHtml: `<svg viewBox="0 0 235 162" width="220" height="152" aria-label="Garden ${w}m by ${h}m">
            <defs>
              <marker id="g15-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
              <marker id="g15-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
            </defs>
            <line x1="34" y1="22" x2="156" y2="22" stroke="#111" stroke-width="1.2" marker-start="url(#g15-s)" marker-end="url(#g15-e)"/>
            <rect x="75" y="10" width="40" height="18" fill="#fff"/>
            <text x="95" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} m</text>
            <rect x="34" y="34" width="122" height="114" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${plants}
            <line x1="172" y1="34" x2="172" y2="148" stroke="#111" stroke-width="1.2" marker-start="url(#g15-s)" marker-end="url(#g15-e)"/>
            <text x="180" y="96" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} m</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} posts</b> — Perimeter = 2 &times; (${w} + ${h}) = ${perim} m. Around a closed fence, number of posts = ${perim} &divide; ${gap} = <b>${ans} posts</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'number', unit: 'lines',
      syllabusObj: [124, 122],
      variants: [
        ['house', 1, 'pentagon (house shape)'], ['rectangle', 2, 'rectangle'],
        ['square', 4, 'square'], ['eq_tri', 3, 'equilateral triangle'],
        ['iso_tri', 1, 'isosceles triangle'], ['rhombus', 2, 'rhombus'],
        ['parallelogram', 0, 'parallelogram'], ['reg_hex', 6, 'regular hexagon'],
        ['reg_pent', 5, 'regular pentagon'], ['iso_trap', 1, 'isosceles trapezium'],
        ['kite', 1, 'kite'], ['reg_oct', 8, 'regular octagon'],
        ['arrow', 1, 'arrow shape'], ['cross', 4, 'regular cross'],
        ['scalene', 0, 'scalene triangle'], ['oval', 2, 'ellipse (oval)'],
      ],
      render([shape, ans, desc]) {
        const regPoly = (n, r, rotDeg) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = ((i * 360 / n) + rotDeg) * Math.PI / 180;
            pts.push(`${(100 + r * Math.cos(a)).toFixed(1)},${(70 + r * Math.sin(a)).toFixed(1)}`);
          }
          return `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
        };
        const shapes = {
          house: '<polygon points="100,12 162,56 162,126 38,126 38,56" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          rectangle: '<rect x="28" y="34" width="144" height="72" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          square: '<rect x="46" y="16" width="108" height="108" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          eq_tri: '<polygon points="100,14 35,126 165,126" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          iso_tri: '<polygon points="100,12 52,126 148,126" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          rhombus: '<polygon points="100,14 166,70 100,126 34,70" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          parallelogram: '<polygon points="56,30 170,30 144,112 30,112" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          reg_hex: regPoly(6, 56, 0),
          reg_pent: regPoly(5, 56, -90),
          iso_trap: '<polygon points="62,28 138,28 168,116 32,116" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          kite: '<polygon points="100,12 146,52 100,130 54,52" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          reg_oct: regPoly(8, 56, 22.5),
          arrow: '<polygon points="24,52 114,52 114,28 176,70 114,112 114,88 24,88" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          cross: '<polygon points="80,14 120,14 120,50 156,50 156,90 120,90 120,126 80,126 80,90 44,90 44,50 80,50" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          scalene: '<polygon points="40,120 170,120 74,24" fill="#fff" stroke="#111" stroke-width="1.6"/>',
          oval: '<ellipse cx="100" cy="70" rx="72" ry="42" fill="#fff" stroke="#111" stroke-width="1.6"/>',
        };
        return {
          promptHtml: `<p class="q-text">How many lines of symmetry are there in this shape?</p>`,
          diagramHtml: `<svg viewBox="0 0 200 140" width="190" height="133" aria-label="${desc}">${shapes[shape]}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} ${ans === 1 ? 'line' : 'lines'}</b> — This ${desc} has <b>${ans}</b> ${ans === 1 ? 'line' : 'lines'} of symmetry.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [114, 128],
      variants: [
        [['p', 'q', 'r'], [5, 3, 4], 'LARGEST to the SMALLEST'],
        [['a', 'b', 'c'], [10, 6, 8], 'LARGEST to the SMALLEST'],
        [['x', 'y', 'z'], [13, 5, 12], 'LARGEST to the SMALLEST'],
        [['m', 'n', 'k'], [9, 7, 5], 'LARGEST to the SMALLEST'],
        [['p', 'q', 'r'], [8, 10, 6], 'LARGEST to the SMALLEST'],
        [['a', 'b', 'c'], [5, 13, 12], 'LARGEST to the SMALLEST'],
        [['x', 'y', 'z'], [7, 4, 9], 'LARGEST to the SMALLEST'],
        [['d', 'e', 'f'], [11, 8, 6], 'LARGEST to the SMALLEST'],
        [['p', 'q', 'r'], [5, 3, 4], 'SMALLEST to the LARGEST'],
        [['a', 'b', 'c'], [10, 8, 6], 'SMALLEST to the LARGEST'],
        [['x', 'y', 'z'], [12, 13, 5], 'SMALLEST to the LARGEST'],
        [['m', 'n', 'k'], [6, 9, 11], 'SMALLEST to the LARGEST'],
        [['u', 'v', 'w'], [15, 9, 12], 'LARGEST to the SMALLEST'],
        [['g', 'h', 'j'], [8, 12, 10], 'LARGEST to the SMALLEST'],
        [['r', 's', 't'], [14, 10, 7], 'SMALLEST to the LARGEST'],
        [['a', 'b', 'c'], [15, 12, 9], 'SMALLEST to the LARGEST'],
      ],
      render([lbls, oppSides, orderText]) {
        // lbls = [top, right, left]; oppSides = [bottom (opp top), left (opp right), right (opp left)]
        const [L0, L1, L2] = lbls;
        const [sBot, sLeft, sRight] = oppSides;
        const pairs = [[L0, sBot], [L1, sLeft], [L2, sRight]];
        const asc = orderText.startsWith('SMALLEST');
        pairs.sort((a, b) => (asc ? a[1] - b[1] : b[1] - a[1]));
        const ordered = pairs.map((x) => x[0]);
        const isRightTop = sLeft * sLeft + sRight * sRight === sBot * sBot;
        const pat = new RegExp(`^${ordered.join('[\\s,<>]+')}$`, 'i');
        return {
          promptHtml: `<p class="q-text">Order the angles ${L0}, ${L1} and ${L2} according to size from the ${orderText}.</p>`,
          diagramHtml: `<svg viewBox="0 0 245 128" width="235" height="122" aria-label="Triangle with labeled sides and angles">
            <polygon points="82,18 28,104 206,104" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${isRightTop ? '<polyline points="73,32 85,40 94,26" fill="none" stroke="#111" stroke-width="1.1"/>' : ''}
            <text x="84" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L0}</text>
            <text x="45" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L2}</text>
            <text x="172" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${L1}</text>
            <text x="40" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sLeft} cm</text>
            <text x="155" y="54" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sRight} cm</text>
            <text x="117" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sBot} cm</text>
          </svg>`,
          answer: [pat],
          sampleText: ordered.join(', '),
          solutionHtml: `<b>Answer: ${ordered.join(', ')}</b> — Larger angles lie opposite longer sides (${pairs.map(([l, s]) => `${l} opp ${s} cm`).join(', ')}), so the order is <b>${ordered.join(', ')}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [119, 120],
      variants: [
        [2, [2, 3, 4, 5]], [0, [1, 2, 3, 4]], [1, [2, 3, 4, 5]], [3, [1, 2, 3, 4]],
        [4, [2, 3, 4, 5]], [5, [1, 2, 3, 4]], [6, [2, 3, 4, 5]], [7, [1, 2, 3, 4]],
        [0, [2, 2, 2, 2]], [1, [3, 3, 3, 3]], [2, [1, 1, 1, 1]], [7, [-1, -2, -3, -4]],
        [6, [-2, -3, -4, -5]], [3, [2, 2, 2, 2]], [5, [-1, -1, -1, -1]], [4, [3, 3, 3, 3]],
      ],
      render([start, steps]) {
        const seq = [start];
        for (const st of steps) seq.push(((seq[seq.length - 1] + st) % 8 + 8) % 8);
        const ansIdx = seq[4];
        const drawSq = (ox, shaded) => {
          const s = 44, cx = ox + s / 2, cy = 8 + s / 2;
          const pts = [
            [ox + s / 2, 8], [ox + s, 8], [ox + s, 8 + s / 2], [ox + s, 8 + s],
            [ox + s / 2, 8 + s], [ox, 8 + s], [ox, 8 + s / 2], [ox, 8],
          ];
          let poly = '';
          if (shaded >= 0) {
            const p1 = pts[shaded], p2 = pts[(shaded + 1) % 8];
            poly = `<polygon points="${cx},${cy} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}" fill="#222"/>`;
          }
          return `<rect x="${ox}" y="8" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${poly}
            <line x1="${ox}" y1="${cy}" x2="${ox + s}" y2="${cy}" stroke="#111" stroke-width="1"/>
            <line x1="${cx}" y1="8" x2="${cx}" y2="${8 + s}" stroke="#111" stroke-width="1"/>
            <line x1="${ox}" y1="8" x2="${ox + s}" y2="${8 + s}" stroke="#111" stroke-width="1"/>
            <line x1="${ox + s}" y1="8" x2="${ox}" y2="${8 + s}" stroke="#111" stroke-width="1"/>`;
        };
        const names = [
          'top-right (upper)', 'upper-right (side)', 'lower-right (side)', 'bottom-right (lower)',
          'bottom-left (lower)', 'lower-left (side)', 'upper-left (side)', 'top-left (upper)',
        ];
        const stepDesc = steps.map((x) => `${x > 0 ? `+${x} CW` : `${Math.abs(x)} CCW`}`).join(', ');
        return {
          promptHtml: `<p class="q-text">Study the position of the shaded triangles in the squares below.</p>`,
          diagramHtml: `<svg viewBox="0 0 306 60" width="296" height="58" aria-label="Five squares triangle pattern">
            ${[0, 1, 2, 3].map((i) => drawSq(8 + i * 60, seq[i])).join('')}
            ${drawSq(248, -1)}
          </svg><p class="q-text" style="margin-top:4px;">Complete the pattern by shading a triangle in the last square. (Describe its position below and check against the diagram in the solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Solution: Shade the ${names[ansIdx]} triangle.</b> — Movement pattern: ${stepDesc}.
            <div style="margin-top:6px;"><svg viewBox="0 0 60 60" width="58" height="58" aria-label="Completed fifth square">${drawSq(8, ansIdx)}</svg></div>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'students',
      syllabusObj: [180, 58],
      variants: [
        [20, 'yellow', 90], [24, 'yellow', 90], [32, 'yellow', 90], [40, 'yellow', 90],
        [28, 'yellow', 90], [36, 'yellow', 90], [48, 'yellow', 90], [60, 'yellow', 90],
        [44, 'yellow', 90], [52, 'yellow', 90], [80, 'yellow', 90], [100, 'yellow', 90],
        [16, 'yellow', 90], [64, 'yellow', 90], [72, 'yellow', 90], [120, 'yellow', 90],
      ],
      render([total, colour, deg]) {
        const ans = (total * deg) / 360;
        const cx = 86, cy = 82, r = 68;
        const pt = (a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
        const pTop = pt(-90), pRight = pt(0), pBL = pt(145), pTL = pt(-145);
        return {
          promptHtml: `<p class="q-text">The pie chart shows the favourite colours of ${total} students. How many students selected ${colour}?</p>`,
          diagramHtml: `<svg viewBox="0 0 176 164" width="166" height="154" aria-label="Pie chart of favourite colours">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="${cx}" y1="${cy}" x2="${pTop[0].toFixed(1)}" y2="${pTop[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pRight[0].toFixed(1)}" y2="${pRight[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pBL[0].toFixed(1)}" y2="${pBL[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${cx}" y1="${cy}" x2="${pTL[0].toFixed(1)}" y2="${pTL[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <rect x="${cx}" y="${cy - 11}" width="11" height="11" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="${cx + 28}" y="${cy - 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Yellow</text>
            <text x="${cx - 22}" y="${cy - 32}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">Red</text>
            <text x="${cx - 42}" y="${cy + 3}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">Blue</text>
            <text x="${cx + 8}" y="${cy + 38}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">Green</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — Yellow is marked with a right angle (90&deg; = 1/4 of the circle). 1/4 of ${total} = <b>${ans} students</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'children',
      syllabusObj: [180, 179],
      variants: [
        [5, 3, 2, 2, 'vanilla'], [6, 4, 3, 2, 'vanilla'], [5, 4, 3, 3, 'strawberry'], [6, 2, 4, 2, 'chocolate'],
        [4, 5, 3, 4, 'vanilla'], [5, 3, 4, 5, 'vanilla'], [7, 4, 2, 3, 'chocolate'], [6, 5, 3, 4, 'strawberry'],
        [4, 3, 5, 2, 'vanilla'], [5, 6, 2, 3, 'strawberry'], [6, 3, 4, 5, 'chocolate'], [7, 5, 3, 2, 'vanilla'],
        [4, 2, 6, 3, 'vanilla'], [5, 4, 2, 6, 'strawberry'], [6, 4, 5, 3, 'chocolate'], [3, 5, 4, 4, 'vanilla'],
      ],
      render([choc, straw, van, scale, ask]) {
        const map = { chocolate: choc, strawberry: straw, vanilla: van };
        const ans = map[ask] * scale;
        const cone = (x, y) => `<path d="M${x},${y - 7} C${x - 7},${y - 7} ${x - 7},${y + 1} ${x - 4},${y + 1} L${x},${y + 10} L${x + 4},${y + 1} C${x + 7},${y + 1} ${x + 7},${y - 7} ${x},${y - 7} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        const row = (lbl, cnt, idx) => {
          const y = 30 + idx * 32;
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += cone(126 + i * 26, y + 15);
          return `<rect x="6" y="${y}" width="102" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <rect x="108" y="${y}" width="212" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="16" y="${y + 21}" font-family="Times New Roman, serif" font-size="13.5">${lbl}</text>${icons}`;
        };
        return {
          promptHtml: `<p class="q-text">The pictograph shows the ice cream flavours chosen by a group of children.</p>`,
          diagramHtml: `<svg viewBox="0 0 326 134" width="316" height="130" aria-label="Ice cream pictograph">
            <rect x="6" y="4" width="102" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
            <rect x="108" y="4" width="212" height="26" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
            <text x="57" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Flavour</text>
            <text x="214" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Number of children</text>
            ${row('Chocolate', choc, 0)}${row('Strawberry', straw, 1)}${row('Vanilla', van, 2)}
          </svg><p class="q-text" style="margin-top:6px;">If <svg viewBox="0 0 20 22" width="16" height="18" style="vertical-align:middle;">${cone(10, 10)}</svg> represents ${scale} children, how many children chose ${ask} ice cream?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} children</b> — ${ask[0].toUpperCase() + ask.slice(1)} has ${map[ask]} cones &times; ${scale} children per cone = <b>${ans} children</b>.`,
        };
      },
    },
    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57, 55],
      variants: [
        [1, 1, 2, 3, 4], [2, 1, 2, 3, 4], [1, 1, 3, 5, 6], [2, 2, 3, 5, 6],
        [1, 3, 4, 5, 8], [2, 1, 4, 7, 8], [3, 1, 2, 5, 8], [1, 2, 5, 7, 10],
        [2, 3, 5, 9, 10], [1, 3, 4, 1, 2], [2, 5, 6, 1, 3], [3, 2, 3, 5, 6],
        [1, 5, 8, 3, 4], [2, 7, 10, 3, 5], [3, 3, 4, 7, 8], [1, 4, 5, 3, 10],
      ],
      render([w1, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = (w1 * d1 + n1) * d2 + n2 * d1;
        const den = d1 * d2;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const ww = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${ww}` : `${ww} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate the sum of ${S.mixed(w1, n1, d1)} and ${S.frac(n2, d2)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to common denominator ${den / gcd(d1, d2)}: ${w1} ${n1}/${d1} + ${n2}/${d2} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        ['Kwesi', 6, 8, 7, 3, 'red'], ['Asha', 5, 7, 4, 4, 'red'], ['Devon', 4, 6, 5, 5, 'red'],
        ['Nia', 8, 6, 7, 3, 'red'], ['Tariq', 9, 5, 8, 5, 'red'], ['Maya', 6, 9, 10, 5, 'red'],
        ['Liam', 4, 8, 3, 9, 'green'], ['Ria', 5, 6, 4, 9, 'green'], ['Sam', 7, 10, 4, 4, 'green'],
        ['Zara', 3, 4, 8, 5, 'blue'], ['Kyle', 6, 4, 9, 5, 'blue'], ['Priya', 5, 7, 6, 6, 'white'],
        ['Andre', 10, 8, 7, 5, 'red'], ['Chloe', 7, 8, 9, 8, 'green'], ['Omari', 3, 5, 6, 4, 'blue'],
        ['Tessa', 9, 7, 6, 8, 'red'],
      ],
      render([name, r, g, b, w, ask]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const map = { red: r, green: g, blue: b, white: w };
        const part = map[ask];
        const total = r + g + b + w;
        const d = gcd(part, total);
        const rn = part / d, rd = total / d;
        const poss = ['Kwesi','Devon','Tariq','Liam','Sam','Kyle','Andre','Omari'].includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} has ${r} red, ${g} green, ${b} blue and ${w} white spinners. What FRACTION of ${poss} spinners is ${ask}?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Total spinners = ${r} + ${g} + ${b} + ${w} = ${total}. Fraction ${ask} = ${part}/${total} = <b>${rn}/${rd}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Top-right circle (A):' },
        { key: 'b', label: 'Bottom-left circle (B):' },
      ],
      syllabusObj: [38, 43],
      variants: [
        [8, 3, 4, 1, 5, 9, 6, 7, 2],
        [9, 4, 5, 2, 6, 10, 7, 8, 3],
        [10, 5, 6, 3, 7, 11, 8, 9, 4],
        [11, 6, 7, 4, 8, 12, 9, 10, 5],
        [12, 7, 8, 5, 9, 13, 10, 11, 6],
        [16, 6, 8, 2, 10, 18, 12, 14, 4],
        [13, 8, 9, 6, 10, 14, 11, 12, 7],
        [14, 9, 10, 7, 11, 15, 12, 13, 8],
        [15, 10, 11, 8, 12, 16, 13, 14, 9],
        [6, 1, 8, 7, 5, 3, 2, 9, 4],
        [4, 9, 2, 3, 5, 7, 8, 1, 6],
        [2, 7, 6, 9, 5, 1, 4, 3, 8],
        [17, 12, 13, 10, 14, 18, 15, 16, 11],
        [24, 9, 12, 3, 15, 27, 18, 21, 6],
        [7, 2, 9, 8, 6, 4, 3, 10, 5],
        [5, 10, 3, 4, 6, 8, 9, 2, 7],
      ],
      render(g) {
        const magic = g[3] + g[4] + g[5];
        const circles = g.map((val, i) => {
          const r = Math.floor(i / 3), c = i % 3;
          const cx = 36 + c * 68, cy = 28 + r * 50;
          const lbl = i === 2 ? 'A' : i === 6 ? 'B' : String(val);
          const style = (i === 2 || i === 6) ? 'fill="#94a3b8" font-style="italic"' : 'fill="#111" font-weight="700"';
          return `<circle cx="${cx}" cy="${cy}" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" ${style}>${lbl}</text>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">The numbers in the circles below add up to the same total vertically, horizontally and diagonally. Fill in the 2 missing numbers.</p>`,
          diagramHtml: `<svg viewBox="0 0 208 156" width="198" height="148" aria-label="Magic square circles">${circles}</svg>`,
          answer: { a: g[2], b: g[6] },
          solutionHtml: `<b>Answer: Top-right (A) = ${g[2]}, Bottom-left (B) = ${g[6]}</b> — Middle row sum = ${g[3]} + ${g[4]} + ${g[5]} = ${magic}. So A = ${magic} &minus; (${g[0]} + ${g[1]}) = <b>${g[2]}</b> and B = ${magic} &minus; (${g[7]} + ${g[8]}) = <b>${g[6]}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [43, 31],
      variants: [
        [17, 24], [19, 25], [21, 28], [15, 18], [23, 31], [16, 20], [25, 34], [18, 22],
        [20, 27], [22, 29], [24, 33], [14, 19], [26, 35], [28, 37], [30, 42], [27, 36],
      ],
      render([halfSum, one]) {
        const sum = halfSum * 2;
        const ans = sum - one;
        return {
          promptHtml: `<p class="q-text">Half the sum of two numbers is ${halfSum}. One of the numbers is ${one}. What is the other number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Sum of the two numbers = ${halfSum} &times; 2 = ${sum}. Other number = ${sum} &minus; ${one} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [98, 25],
      variants: [
        ['Mrs Roberts', 2, 3, 96], ['Mrs Ali', 3, 4, 84], ['Mr Singh', 2, 5, 85], ['Ms Gomez', 4, 3, 72],
        ['Mrs Charles', 3, 2, 64], ['Mr Peters', 5, 4, 92], ['Ms Ramkissoon', 2, 3, 78], ['Mrs Joseph', 4, 5, 95],
        ['Mr Baptiste', 3, 5, 90], ['Ms Thomas', 5, 3, 81], ['Mrs Khan', 2, 4, 100], ['Mr Lewis', 3, 4, 108],
        ['Ms Henry', 4, 3, 90], ['Mrs Mohammed', 2, 5, 115], ['Mr Grant', 5, 2, 74], ['Ms Edwards', 3, 2, 86],
      ],
      render([teacher, bisc, sand, totalSand]) {
        const boxes = totalSand / sand;
        const ans = boxes * bisc;
        const pro = teacher.startsWith('Mr ') ? 'he' : 'she';
        const poss = teacher.startsWith('Mr ') ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${teacher} packs lunch for the pupils in ${poss} class. In every lunch box ${pro} puts ${bisc} chocolate biscuits and ${sand} sandwiches. Altogether ${pro} uses ${totalSand} sandwiches. How many chocolate biscuits does ${pro} use?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number of lunch boxes = ${totalSand} &divide; ${sand} = ${boxes}. Chocolate biscuits = ${boxes} &times; ${bisc} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Daily food intake:', unit: 'g' },
        { key: 'b', label: '(b) Fraction eaten by midday:' },
      ],
      syllabusObj: [89, 94],
      variants: [
        ['Grace', 35, 20, 4], ['Amina', 25, 24, 2], ['Devon', 40, 25, 3], ['Priya', 30, 30, 5],
        ['Kevin', 20, 40, 3], ['Sita', 45, 20, 4], ['Rohan', 15, 40, 2], ['Maya', 25, 32, 5],
        ['Tariq', 35, 40, 6], ['Zara', 30, 20, 4], ['Liam', 40, 30, 5], ['Nia', 50, 18, 4],
        ['Andre', 20, 35, 3], ['Chloe', 25, 36, 5], ['Omari', 30, 40, 7], ['Ria', 45, 40, 7],
      ],
      render([name, pct, wt, midday]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const intake = (pct * wt) / 100;
        const g = gcd(midday, intake);
        const fn = midday / g, fd = intake / g;
        return {
          promptHtml: `<p class="q-text">${name}'s grasshopper eats ${pct}% of its weight in food a day. The grasshopper weighs ${wt.toFixed(1)} g.</p>
            <p class="q-text">(a) Calculate the grasshopper's daily food intake. <i>(2 marks)</i></p>
            <p class="q-text">(b) If by midday the grasshopper eats ${midday} g of food, what FRACTION of its daily food intake does it eat? <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 220 74" width="205" height="69" aria-label="Grasshopper">
            <ellipse cx="95" cy="40" rx="58" ry="11" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <ellipse cx="164" cy="36" rx="14" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="170" cy="33" r="2.2" fill="#111"/>
            <path d="M174,28 Q186,16 198,10 M176,32 Q190,22 204,18" fill="none" stroke="#111" stroke-width="1.2"/>
            <path d="M40,36 L142,32 L132,44 L38,44 Z" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
            <polyline points="118,46 92,16 132,64 142,64" fill="none" stroke="#111" stroke-width="1.8"/>
            <polyline points="136,46 144,64 152,64" fill="none" stroke="#111" stroke-width="1.3"/>
            <polyline points="154,45 162,64 170,64" fill="none" stroke="#111" stroke-width="1.3"/>
          </svg>`,
          answer: { a: intake, b: { str: `${fn}/${fd}`, dec: fn / fd } },
          solutionHtml: `<b>(a) ${intake} g</b> — ${pct}% of ${wt} g = (${pct}/100) &times; ${wt} = <b>${intake} g</b>.<br>
            <b>(b) ${fn}/${fd}</b> — ${midday}/${intake}${g > 1 ? ` = <b>${fn}/${fd}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', unit: 'kg',
      syllabusObj: [87, 82],
      variants: [
        [3.75, 2.5, 10], [2.45, 3.2, 10], [4.25, 1.8, 10], [3.6, 2.85, 10],
        [1.75, 2.4, 8], [2.65, 1.9, 8], [3.15, 2.75, 10], [4.5, 2.35, 12],
        [3.85, 4.2, 12], [2.25, 3.65, 9], [1.95, 2.55, 7], [4.15, 3.4, 10],
        [5.25, 2.9, 12], [2.8, 3.45, 10], [3.35, 2.25, 8], [4.75, 3.6, 15],
      ],
      render([bread, cakes, bag]) {
        const used = Number((bread + cakes).toFixed(2));
        const ans = Number((bag - used).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Mother used ${bread} kg of flour to make bread and ${cakes} kg to make cakes. How much flour is left from a ${bag} kg bag of flour?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — Total used = ${bread} + ${cakes} = ${used} kg. Flour left = ${bag} &minus; ${used} = <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [99, 31],
      variants: [
        [75, 5], [90, 5], [60, 4], [105, 10], [120, 8], [84, 6], [96, 7], [150, 15],
        [69, 4], [114, 9], [135, 10], [108, 6], [126, 12], [81, 5], [165, 15], [99, 8],
      ],
      render([total, diff]) {
        const third = (total - 3 * diff) / 3;
        const second = third + diff;
        const first = second + diff;
        return {
          promptHtml: `<p class="q-text">$${total} is shared among 3 winners. The first place winner gets $${diff} more than the second place winner. The second place winner gets $${diff} more than the third place winner.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 78" width="168" height="73" aria-label="Winner podium">
            <polygon points="18,70 18,34 66,34 66,12 114,12 114,48 162,48 162,70" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="42" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">2nd</text>
            <text x="90" y="30" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">1st</text>
            <text x="138" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">3rd</text>
          </svg><p class="q-text" style="margin-top:4px;">How much does the first place winner get?</p>`,
          answer: first,
          solutionHtml: `<b>Answer: $${first}</b> — Remove the extra shares ($${diff} + $${2 * diff} = $${3 * diff}): $${total} &minus; $${3 * diff} = $${total - 3 * diff}. 3rd gets $${total - 3 * diff} &divide; 3 = $${third}; 2nd gets $${second}; 1st gets <b>$${first}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [150, 148],
      variants: [
        [12, 8, 9], [11, 7, 9], [14, 6, 9], [15, 7, 10],
        [10, 6, 8], [16, 5, 9], [13, 8, 10], [12, 9, 10],
        [14, 8, 11], [15, 6, 10], [18, 5, 9], [11, 9, 10],
        [16, 7, 10], [13, 6, 9], [17, 6, 10], [14, 9, 11],
      ],
      render([rw, rh, ss]) {
        const areaR = rw * rh, areaS = ss * ss;
        const win = areaR > areaS ? 'R' : 'S';
        const accepted = win === 'R' ? ['R', 'rectangle', 'rectangle r', 'shape r'] : ['S', 'square', 'square s', 'shape s'];
        return {
          promptHtml: `<p class="q-text">Below are diagrams of a rectangle, R and a square, S.</p>`,
          diagramHtml: `<svg viewBox="0 0 330 124" width="315" height="118" aria-label="Rectangle R and Square S">
            <rect x="18" y="28" width="136" height="62" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="86" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rw} cm</text>
            <text x="162" y="63" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rh} cm</text>
            <text x="86" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">R</text>
            <rect x="220" y="26" width="88" height="88" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="264" y="19" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ss} cm</text>
            <text x="264" y="75" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">S</text>
          </svg><p class="q-text" style="margin-top:4px;">Which shape has the GREATER area? Show how you arrived at your answer.</p>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${win}</b> — Area of R = ${rw} &times; ${rh} = ${areaR} cm&sup2;. Area of S = ${ss} &times; ${ss} = ${areaS} cm&sup2;. Since ${Math.max(areaR, areaS)} &gt; ${Math.min(areaR, areaS)}, shape <b>${win}</b> has the greater area.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'm', label: 'Metres:', unit: 'm' },
        { key: 'cm', label: 'Centimetres:', unit: 'cm' },
      ],
      syllabusObj: [136, 134],
      variants: [
        [26, 54, 6, 67], [34, 42, 8, 75], [29, 35, 12, 68], [41, 28, 15, 59],
        [18, 46, 7, 83], [52, 19, 14, 64], [37, 33, 9, 78], [45, 25, 16, 87],
        [23, 41, 8, 92], [31, 52, 13, 86], [48, 14, 19, 55], [27, 38, 11, 79],
        [39, 22, 17, 65], [56, 47, 28, 89], [33, 16, 14, 48], [44, 31, 18, 74],
      ],
      render([m1, c1, m2, c2]) {
        const tot = (m1 * 100 + c1) - (m2 * 100 + c2);
        const am = Math.floor(tot / 100), ac = tot % 100;
        return {
          promptHtml: `<p class="q-text">Calculate</p>
            <table style="margin:6px 0 8px 34px;border-collapse:collapse;font-family:'Times New Roman',serif;font-size:16px;text-align:right;">
              <tr><th style="padding:2px 14px;font-weight:700;">m</th><th style="padding:2px 14px;font-weight:700;">cm</th></tr>
              <tr><td style="padding:2px 14px;">${m1}</td><td style="padding:2px 14px;">${String(c1).padStart(2, '0')}</td></tr>
              <tr style="border-bottom:1.5px solid #111;"><td style="padding:2px 14px;">&minus; ${m2}</td><td style="padding:2px 14px;">${String(c2).padStart(2, '0')}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { m: am, cm: ac },
          solutionHtml: `<b>Answer: ${am} m ${ac} cm</b> — Borrow 1 m (= 100 cm): ${m1 - 1} m ${c1 + 100} cm &minus; ${m2} m ${c2} cm = <b>${am} m ${ac} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        [20, 150], [25, 160], [10, 180], [15, 200], [20, 225], [25, 240], [30, 150], [10, 250],
        [20, 175], [15, 160], [25, 120], [30, 200], [20, 140], [15, 240], [25, 280], [30, 180],
      ],
      render([pct, price]) {
        const disc = (pct * price) / 100;
        const ans = price - disc;
        return {
          promptHtml: `<p class="q-text">A store offers ${pct}% discount on all items. Calculate the price a customer will pay for the pants advertised in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 186 138" width="174" height="130" aria-label="Pants priced at $${price}">
            <polygon points="36,12 96,12 108,128 76,128 66,52 56,128 24,128" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="36" y1="20" x2="96" y2="20" stroke="#111" stroke-width="1"/>
            <line x1="66" y1="20" x2="66" y2="44" stroke="#111" stroke-width="1"/>
            <line x1="90" y1="22" x2="112" y2="44" stroke="#111" stroke-width="1.1"/>
            <rect x="112" y="34" width="60" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="142" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${price}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Discount = ${pct}% of $${price} = $${disc}. Sale price = $${price} &minus; $${disc} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Frank’s wages ($):', prefix: '$' },
        { key: 'b', label: 'John’s days:' },
        { key: 'c', label: 'James’ rate per day ($):', prefix: '$' },
      ],
      syllabusObj: [25, 97],
      variants: [
        [2, 45, 5, 45, 4, 55], [3, 40, 6, 40, 5, 52], [4, 50, 5, 48, 3, 65], [2, 60, 4, 55, 5, 44],
        [3, 45, 7, 45, 4, 60], [5, 36, 4, 50, 6, 45], [2, 55, 6, 45, 5, 50], [4, 42, 5, 46, 3, 58],
        [3, 52, 5, 44, 4, 62], [6, 35, 4, 65, 5, 48], [2, 75, 5, 52, 4, 64], [3, 48, 6, 42, 5, 56],
        [4, 45, 3, 70, 6, 55], [5, 44, 4, 58, 3, 72], [2, 65, 7, 40, 4, 54], [3, 55, 5, 54, 6, 48],
      ],
      render([d1, r1, d2, r2, d3, r3]) {
        const w1 = d1 * r1, w2 = d2 * r2, w3 = d3 * r3, tot = w1 + w2 + w3;
        const box = (lbl) => `<span style="display:inline-block;min-width:34px;padding:1px 6px;border:1.4px solid #111;background:#f3f4f6;text-align:center;font-weight:700;">${lbl}</span>`;
        return {
          promptHtml: `<p class="q-text">Fill in the 3 boxes below to complete the paysheet.</p>
            <table class="exam-table" style="width:96%;text-align:left;">
              <tr><th>Name</th><th>Rate of Pay</th><th style="text-align:right;">Wages ($)</th></tr>
              <tr><td>Frank</td><td>${d1} days wages at $${r1} per day</td><td style="text-align:right;">${box('A')}</td></tr>
              <tr><td>John</td><td>${box('B')} days wages at $${r2} per day</td><td style="text-align:right;">${w2.toFixed(2)}</td></tr>
              <tr><td>James</td><td>${d3} days wages at $${box('C')} per day</td><td style="text-align:right;">${w3.toFixed(2)}</td></tr>
              <tr><td colspan="2" style="text-align:right;font-weight:700;">TOTAL</td><td style="text-align:right;font-weight:700;">${tot.toFixed(2)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: w1, b: d2, c: r3 },
          solutionHtml: `<b>Answer: Frank = $${w1.toFixed(2)}, John = ${d2} days, James = $${r3} per day</b> — Frank: ${d1} &times; $${r1} = $${w1.toFixed(2)}; John: $${w2} &divide; $${r2} = ${d2} days; James: $${w3} &divide; ${d3} = $${r3}/day.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 97],
      variants: [
        [24, 1.00, 2, 3.00], [20, 2.00, 2, 5.00], [30, 1.00, 3, 4.50], [16, 2.50, 2, 6.00],
        [40, 1.00, 4, 5.00], [18, 2.00, 3, 9.00], [24, 2.00, 2, 5.00], [30, 2.00, 3, 7.50],
        [20, 1.50, 2, 3.60], [12, 5.00, 2, 12.00], [36, 1.00, 4, 6.00], [25, 2.00, 5, 13.00],
        [16, 1.25, 2, 3.00], [24, 2.50, 3, 9.00], [40, 1.50, 4, 7.20], [20, 4.00, 2, 10.00],
      ],
      render([qty, cpEach, bundle, bundleSp]) {
        const cp = qty * cpEach;
        const sp = (qty / bundle) * bundleSp;
        const profit = sp - cp;
        const pct = Math.round((profit / cp) * 100);
        return {
          promptHtml: `<p class="q-text">${qty} drawing books were bought at $${cpEach.toFixed(2)} each and sold at ${bundle} for $${bundleSp.toFixed(2)}. What is the PERCENTAGE profit?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Cost Price = ${qty} &times; $${cpEach.toFixed(2)} = $${cp.toFixed(2)}. Selling Price = (${qty} &divide; ${bundle}) &times; $${bundleSp.toFixed(2)} = $${sp.toFixed(2)}. Profit = $${profit.toFixed(2)}. Percentage profit = (${profit.toFixed(2)} / ${cp.toFixed(2)}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [14, 88],
      variants: [
        ['Gary', 2, 3, 3, 89.60], ['Kevon', 3, 2, 2, 95.50], ['Nadia', 2, 4, 1, 92.75], ['Rohan', 4, 1, 3, 112.40],
        ['Asha', 3, 3, 2, 108.80], ['Devon', 2, 2, 4, 86.25], ['Maya', 3, 1, 3, 94.90], ['Liam', 4, 2, 2, 118.60],
        ['Sita', 2, 5, 1, 99.50], ['Tariq', 3, 2, 4, 104.75], ['Zara', 2, 3, 2, 87.30], ['Andre', 5, 1, 2, 125.40],
        ['Priya', 3, 4, 1, 114.20], ['Kyle', 2, 2, 3, 79.85], ['Chloe', 4, 2, 3, 121.50], ['Omari', 3, 3, 3, 110.95],
      ],
      render([name, n20, n10, n5, price]) {
        const words = ['', 'one', 'two', 'three', 'four', 'five'];
        const has = n20 * 20 + n10 * 10 + n5 * 5;
        const ans = Number((price - has).toFixed(2));
        const pro = ['Gary','Kevon','Rohan','Devon','Liam','Tariq','Andre','Kyle','Omari'].includes(name) ? 'he' : 'she';
        const poss = pro === 'he' ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} has in ${poss} pocket:</p>
            <div style="margin:4px 0 8px 34px;line-height:1.45;">
              <div>${words[n20]}&emsp;$20 note${n20 === 1 ? '' : 's'}</div>
              <div>${words[n10]}&emsp;$10 note${n10 === 1 ? '' : 's'}</div>
              <div>${words[n5]}&emsp;$5 note${n5 === 1 ? '' : 's'}</div>
            </div>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="166" height="122" aria-label="Shovel priced at $${price.toFixed(2)}">
            <polygon points="44,10 68,10 62,28 50,28" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="53" y="28" width="6" height="58" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M36,86 L76,86 L74,116 Q56,126 38,116 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="59" y1="54" x2="88" y2="54" stroke="#111" stroke-width="1.2"/>
            <rect x="88" y="42" width="76" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="126" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${price.toFixed(2)}</text>
          </svg><p class="q-text" style="margin-top:4px;">${name} wants to buy the shovel shown above. How much MORE money does ${pro} need?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Money in pocket = $${n20 * 20} + $${n10 * 10} + $${n5 * 5} = $${has.toFixed(2)}. More needed = $${price.toFixed(2)} &minus; $${has.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of the rectangle:', unit: 'cm²' },
        { key: 'b', label: '(b) Area of the unshaded region:', unit: 'cm²' },
        { key: 'c', label: '(c) Area of the shaded region:', unit: 'cm²' },
      ],
      syllabusObj: [150, 153],
      variants: [
        [12, 10, 4], [14, 8, 4], [16, 10, 6], [10, 8, 4],
        [15, 10, 5], [18, 8, 6], [12, 6, 4], [20, 10, 8],
        [14, 12, 6], [16, 8, 4], [18, 10, 6], [12, 8, 2],
        [15, 8, 5], [20, 12, 6], [16, 12, 8], [14, 10, 2],
      ],
      render([L, H, topRight]) {
        const rectA = L * H;
        const triBase = L - topRight;
        const unshaded = (triBase * H) / 2;
        const shaded = rectA - unshaded;
        const xCut = 34 + ((L - topRight) / L) * 144;
        return {
          promptHtml: `<p class="q-text">Below is a rectangle.</p>`,
          diagramHtml: `<svg viewBox="0 0 245 138" width="232" height="130" aria-label="Rectangle with shaded trapezium">
            <defs>
              <pattern id="h35-${L}-${H}-${topRight}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#555" stroke-width="1.2"/>
              </pattern>
            </defs>
            <polygon points="${xCut.toFixed(1)},28 178,28 178,108 34,108" fill="url(#h35-${L}-${H}-${topRight})" stroke="#111" stroke-width="1.3"/>
            <rect x="34" y="28" width="144" height="80" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="34" y1="108" x2="${xCut.toFixed(1)}" y2="28" stroke="#111" stroke-width="1.5"/>
            <text x="${((xCut + 178) / 2).toFixed(1)}" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topRight} cm</text>
            <text x="186" y="72" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${H} cm</text>
            <text x="106" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} cm</text>
          </svg><p class="q-text" style="margin-top:4px;">Calculate the area of (a) the rectangle, (b) the unshaded region, and (c) the shaded region.</p>`,
          answer: { a: rectA, b: unshaded, c: shaded },
          solutionHtml: `<b>(a) ${rectA} cm&sup2;</b> (${L} &times; ${H}).<br>
            <b>(b) ${unshaded} cm&sup2;</b> — Unshaded triangle base = ${L} &minus; ${topRight} = ${triBase} cm, height = ${H} cm; Area = &frac12; &times; ${triBase} &times; ${H} = <b>${unshaded} cm&sup2;</b>.<br>
            <b>(c) ${shaded} cm&sup2;</b> — ${rectA} &minus; ${unshaded} = <b>${shaded} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [115, 109],
      variants: [
        [6, 6, 'isosceles triangle', 4, 'base of 4 units'],
        [6, 6, 'isosceles triangle', 2, 'base of 2 units'],
        [7, 6, 'isosceles triangle', 6, 'base of 6 units'],
        [6, 6, 'right-angled triangle', 4, 'base of 4 units and height of 3 units'],
        [6, 6, 'right-angled triangle', 3, 'base of 3 units and height of 4 units'],
        [7, 6, 'isosceles triangle', 4, 'base of 4 units and height of 5 units'],
        [6, 6, 'isosceles triangle', 4, 'base of 4 units and height of 3 units'],
        [6, 6, 'isosceles triangle', 2, 'base of 2 units and height of 4 units'],
        [7, 7, 'isosceles triangle', 6, 'base of 6 units and height of 4 units'],
        [6, 6, 'right-angled isosceles triangle', 4, 'two equal perpendicular sides of 4 units'],
        [6, 6, 'right-angled isosceles triangle', 3, 'two equal perpendicular sides of 3 units'],
        [7, 6, 'isosceles triangle', 4, 'base of 4 units and height of 4 units'],
        [6, 7, 'isosceles triangle', 4, 'base of 4 units and height of 5 units'],
        [7, 6, 'right-angled triangle', 5, 'base of 5 units and height of 3 units'],
        [6, 6, 'isosceles triangle', 2, 'base of 2 units and height of 5 units'],
        [7, 7, 'isosceles triangle', 4, 'base of 4 units and height of 6 units'],
      ],
      render([cols, rows, kind, base, desc]) {
        const s = 26, ox = 10, oy = 10;
        let lines = '';
        for (let c = 0; c <= cols; c++) lines += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#111" stroke-width="1" stroke-dasharray="5,3"/>`;
        for (let r = 0; r <= rows; r++) lines += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#111" stroke-width="1" stroke-dasharray="5,3"/>`;
        const h = kind.includes('height of ') ? parseInt(desc.match(/height of (\d+)/)[1], 10) : Math.min(rows - 2, 4);
        const isRight = kind.includes('right-angled');
        const bx1 = ox + 1 * s, bx2 = ox + (1 + base) * s, by = oy + (rows - 1) * s;
        const ax = isRight ? bx1 : (bx1 + bx2) / 2, ay = by - (kind.includes('perpendicular') ? base : h) * s;
        return {
          promptHtml: `<p class="q-text">On the grid below draw an <b>${kind}</b> with a ${desc}. (Describe the vertices or verify against the worked drawing.)</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Dashed grid">${lines}</svg>`,
          answer: null,
          solutionHtml: `<b>Example Solution:</b> Draw a horizontal base of ${base} units and place the third vertex ${isRight ? 'directly above one endpoint of the base' : 'directly above the midpoint of the base (so the two slanted sides are equal)'}.
            <div style="margin-top:6px;"><svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${Math.round((ox * 2 + cols * s) * 0.85)}" height="${Math.round((oy * 2 + rows * s) * 0.85)}">${lines}<polygon points="${bx1},${by} ${bx2},${by} ${ax},${ay}" fill="rgba(59,130,246,0.18)" stroke="#1d4ed8" stroke-width="2.2"/></svg></div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle turned:', unit: 'degrees' },
        { key: 'b', label: '(b) Approximate angle:', unit: 'degrees' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'yellow', 120, 240],
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'red', 0, 120],
        [3, ['Red', 'Yellow', 'Green'], 'ONE complete turn', 360, 'green', 240, 360],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'ONE complete turn', 360, 'yellow', 90, 180],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a HALF turn', 180, 'green', 180, 270],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a QUARTER turn', 90, 'blue', 270, 360],
        [4, ['Red', 'Yellow', 'Green', 'Blue'], 'a THREE-QUARTER turn', 270, 'red', 0, 90],
        [3, ['Blue', 'Yellow', 'Red'], 'TWO complete turns', 720, 'yellow', 120, 240],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE complete turn', 360, 'yellow', 60, 120],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'a HALF turn', 180, 'green', 120, 180],
        [6, ['Red', 'Yellow', 'Green', 'Blue', 'Orange', 'Pink'], 'ONE complete turn', 360, 'blue', 180, 240],
        [4, ['Orange', 'Yellow', 'Blue', 'Green'], 'ONE complete turn', 360, 'blue', 180, 270],
        [3, ['Green', 'Yellow', 'Blue'], 'ONE complete turn', 360, 'blue', 240, 360],
        [4, ['Pink', 'Red', 'Yellow', 'Blue'], 'a HALF turn', 180, 'yellow', 180, 270],
        [3, ['Purple', 'Orange', 'Yellow'], 'ONE complete turn', 360, 'orange', 120, 240],
        [4, ['Red', 'Green', 'Yellow', 'Blue'], 'a QUARTER turn', 90, 'yellow', 180, 270],
      ],
      render([parts, names, turnText, ansA, target, lo, hi]) {
        const cx = 82, cy = 84, r = 64;
        const step = 360 / parts;
        let spokes = '', labels = '';
        for (let i = 0; i < parts; i++) {
          const a = (i * step - 90) * Math.PI / 180;
          spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
          const ma = ((i + 0.5) * step - 90) * Math.PI / 180;
          labels += `<text x="${(cx + r * 0.58 * Math.cos(ma)).toFixed(1)}" y="${(cy + r * 0.58 * Math.sin(ma) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="${parts > 4 ? 11 : 12.5}">${names[i]}</text>`;
        }
        const mid = Math.round((lo + hi) / 2);
        const valid = [];
        for (let d = lo + 1; d < hi; d++) valid.push(d);
        const patB = new RegExp(`^(${valid.join('|')})$`);
        const partWord = parts === 3 ? 'three' : parts === 4 ? 'four' : 'six';
        return {
          promptHtml: `<p class="q-text">In the game of spin, a circular disc divided into ${partWord} equal parts is used. The pointer always starts at 0 and turns clockwise.</p>
            <p class="q-text">(a) Kevin spins the pointer and it makes ${turnText}. Through what angle did the pointer turn? <i>(1 mark)</i></p>
            <p class="q-text">(b) Sita spins the pointer and it does not make a complete turn, <u>stopping</u> in the ${target} region. The size of the angle turned by the pointer is approximately: <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 164 160" width="154" height="150" aria-label="Circular spinner">
            <defs><marker id="sp37-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <text x="${cx}" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">0</text>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${spokes}${labels}
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r + 6}" stroke="#111" stroke-width="2" marker-end="url(#sp37-a)"/>
          </svg>`,
          answer: { a: ansA, b: [patB] },
          sampleText: { b: String(mid) },
          solutionHtml: `<b>(a) ${ansA}&deg;</b> — One full turn is 360&deg;, so ${turnText} = <b>${ansA}&deg;</b>.<br>
            <b>(b) Approximately ${mid}&deg;</b> (any angle strictly between ${lo}&deg; and ${hi}&deg; lies inside the ${target} region).`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        [[[0,2],[2,0],[3,1],[5,1],[6,0],[7,1],[6,2]]],
        [[[0,2],[1,0],[3,0],[4,1],[6,0],[8,2]]],
        [[[1,2],[1,0],[3,1],[5,0],[7,0],[8,2]]],
        [[[0,2],[2,0],[4,1],[5,0],[7,1],[7,2]]],
        [[[1,2],[2,0],[4,0],[5,1],[6,0],[8,1],[8,2]]],
        [[[0,2],[1,1],[3,0],[5,1],[7,0],[9,2]]],
        [[[0,2],[2,1],[3,0],[6,0],[7,1],[9,2]]],
        [[[1,2],[2,0],[3,1],[4,0],[6,1],[8,0],[8,2]]],
        [[[0,2],[0,1],[2,0],[4,0],[5,1],[7,1],[8,2]]],
        [[[1,2],[3,0],[4,1],[6,1],[7,0],[9,2]]],
        [[[0,2],[1,0],[2,1],[4,0],[6,0],[7,2]]],
        [[[2,2],[2,0],[4,1],[5,0],[7,0],[8,1],[8,2]]],
        [[[0,2],[2,0],[3,0],[4,1],[6,1],[7,0],[9,2]]],
        [[[1,2],[1,1],[3,0],[5,0],[6,1],[8,1],[8,2]]],
        [[[0,2],[1,0],[3,1],[5,1],[7,0],[8,1],[7,2]]],
        [[[1,2],[2,1],[3,0],[5,1],[6,0],[8,0],[9,2]]],
      ],
      render([topPts]) {
        const ox = 28, oy = 18, cell = 28;
        const botPts = topPts.map(([c, r]) => [c, 4 - r]);
        const toStr = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        let dots = '';
        for (let r = 0; r <= 4; r++) {
          if (r === 2) continue;
          for (let c = 0; c <= 9; c++) {
            dots += `<circle cx="${ox + c * cell}" cy="${oy + r * cell}" r="2" fill="#111"/>`;
          }
        }
        return {
          promptHtml: `<p class="q-text">Complete the shape so that the line AB is the line of symmetry. <i>(Click dots below AB in order to plot the reflected shape.)</i></p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 390 150" width="376" height="145" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="9" data-maxr="4" aria-label="Symmetry dot grid">
            ${dots}
            <line x1="${ox - 12}" y1="${oy + 2 * cell}" x2="${ox + 9 * cell + 16}" y2="${oy + 2 * cell}" stroke="#111" stroke-width="1.5"/>
            <text x="${ox - 24}" y="${oy + 2 * cell + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
            <text x="${ox + 9 * cell + 20}" y="${oy + 2 * cell + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B  Line of symmetry</text>
            <polyline points="${toStr(topPts)}" fill="none" stroke="#111" stroke-width="2"/>
            <polyline class="sym-sol" points="${toStr(botPts)}" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="0" y="0" width="390" height="150" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: botPts,
          solutionHtml: `<b>Solution:</b> Reflect each vertex across line AB (same column, equal distance below AB). Reflected vertices: ${botPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}. Toggle <b>Show Solutions</b> to view the green dashed mirror image directly on the grid.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name of the solid:' },
        { key: 'b', label: '(b) Net completion (self-check):' },
      ],
      syllabusObj: [100, 101],
      variants: [
        ['Triangular prism', [/^triangular\s+prism$/i], 'tent', 'tri_prism', 0],
        ['Cube', [/^cube$/i], 'gift box', 'cube', 0],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'cereal box', 'cuboid', 0],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'ornament', 'sq_pyr', 0],
        ['Cylinder', [/^cylinder$/i], 'tin can', 'cylinder', 0],
        ['Triangular prism', [/^triangular\s+prism$/i], 'chocolate box', 'tri_prism', 1],
        ['Cube', [/^cube$/i], 'die', 'cube', 1],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'shoe box', 'cuboid', 1],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'roof model', 'sq_pyr', 1],
        ['Cylinder', [/^cylinder$/i], 'drum', 'cylinder', 1],
        ['Triangular prism', [/^triangular\s+prism$/i], 'wooden wedge', 'tri_prism', 2],
        ['Cube', [/^cube$/i], 'storage cube', 'cube', 2],
        ['Cuboid', [/^(cuboid|rectangular\s+prism)$/i], 'tissue box', 'cuboid', 2],
        ['Triangular-based pyramid', [/^(triangular[\s-]*(based\s+)?pyramid|tetrahedron)$/i], 'paperweight', 'tri_pyr', 0],
        ['Square-based pyramid', [/^square[\s-]*(based\s+)?pyramid$/i], 'monument model', 'sq_pyr', 2],
        ['Cylinder', [/^cylinder$/i], 'poster tube', 'cylinder', 2],
      ],
      render([name, pats, objLabel, kind, vStyle]) {
        const solids = {
          tri_prism: `<svg viewBox="0 0 185 112" width="175" height="106"><polygon points="34,94 60,36 146,18 146,76" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="34,94 60,36 60,94" fill="none" stroke="#111" stroke-width="1.4"/><line x1="60" y1="94" x2="146" y2="76" stroke="#111" stroke-width="1.4"/><line x1="34" y1="94" x2="120" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="120" y1="76" x2="146" y2="18" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="120" y1="76" x2="146" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          cube: `<svg viewBox="0 0 150 112" width="142" height="106"><rect x="30" y="34" width="58" height="58" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="30,34 54,14 112,14 88,34" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,34 112,14 112,72 88,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/></svg>`,
          cuboid: `<svg viewBox="0 0 180 112" width="170" height="106"><rect x="22" y="38" width="94" height="54" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="22,38 50,16 144,16 116,38" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="116,38 144,16 144,70 116,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/></svg>`,
          sq_pyr: `<svg viewBox="0 0 165 112" width="156" height="106"><polygon points="82,12 28,94 112,94" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="82,12 112,94 140,70" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><line x1="28" y1="94" x2="56" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="56" y1="70" x2="140" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="82" y1="12" x2="56" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          cylinder: `<svg viewBox="0 0 150 112" width="142" height="106"><ellipse cx="75" cy="24" rx="38" ry="12" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="37" y1="24" x2="37" y2="88" stroke="#111" stroke-width="1.4"/><line x1="113" y1="24" x2="113" y2="88" stroke="#111" stroke-width="1.4"/><path d="M37,88 A38,12 0 0,0 113,88" fill="none" stroke="#111" stroke-width="1.4"/><path d="M37,88 A38,12 0 0,1 113,88" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          tri_pyr: `<svg viewBox="0 0 165 112" width="156" height="106"><polygon points="82,12 30,92 104,98" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="82,12 104,98 138,76" fill="#f9fafb" stroke="#111" stroke-width="1.4"/><line x1="30" y1="92" x2="138" y2="76" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
        };
        const nets = {
          tri_prism: {
            inc: `<rect x="46" y="16" width="84" height="32" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="46" y="48" width="84" height="32" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="130,48 162,64 130,80" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<rect x="46" y="80" width="84" height="32" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/><polygon points="46,48 14,64 46,80" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add 1 more rectangle (to make 3 rectangular faces) and 1 triangle on the opposite side (2 triangular ends).',
          },
          cube: {
            inc: `<rect x="46" y="42" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="74" y="42" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="102" y="42" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="74" y="14" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<rect x="130" y="42" width="28" height="28" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/><rect x="74" y="70" width="28" height="28" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add 2 more squares (total 6 congruent square faces).',
          },
          cuboid: {
            inc: `<rect x="34" y="40" width="44" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="78" y="40" width="26" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="104" y="40" width="44" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="34" y="14" width="44" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<rect x="148" y="40" width="26" height="26" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/><rect x="34" y="66" width="44" height="26" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add the remaining 2 rectangular faces (total 6 faces in 3 opposite pairs).',
          },
          sq_pyr: {
            inc: `<rect x="74" y="44" width="34" height="34" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="74,44 91,12 108,44" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="108,44 140,61 108,78" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<polygon points="74,78 91,110 108,78" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/><polygon points="74,44 42,61 74,78" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add 2 more triangles on the remaining two edges of the square base (1 square + 4 triangles).',
          },
          cylinder: {
            inc: `<rect x="44" y="42" width="100" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="94" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<circle cx="94" cy="104" r="18" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add 1 congruent circular base on the opposite edge of the rectangle (1 rectangle + 2 circles).',
          },
          tri_pyr: {
            inc: `<polygon points="70,80 110,80 90,46" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="70,80 110,80 90,114" fill="#fff" stroke="#111" stroke-width="1.4"/>`,
            add: `<polygon points="70,80 90,46 50,46" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/><polygon points="110,80 90,46 130,46" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,3"/>`,
            desc: 'Add 2 more triangles attached to the other two edges of the central triangle (total 4 triangles).',
          },
        };
        const n = nets[kind];
        return {
          promptHtml: `<p class="q-text">(a) Name the shape of the solid formed by the ${objLabel}. <i>(1 mark)</i></p>
            <p class="q-text">(b) The ${objLabel} is opened to form a flat shape. Complete the diagram below to show the net of the solid. <i>(2 marks — describe the missing faces and check the completed net in the solution.)</i></p>`,
          diagramHtml: `<div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap;justify-content:center;">
            ${solids[kind]}
            <svg viewBox="0 0 185 126" width="175" height="118" aria-label="Incomplete net of ${name}" data-v="${vStyle}">${n.inc}</svg>
          </div>`,
          answer: { a: pats, b: null },
          sampleText: { a: name },
          solutionHtml: `<b>(a) ${name}</b>.<br><b>(b)</b> ${n.desc}
            <div style="margin-top:6px;"><svg viewBox="0 0 185 126" width="175" height="118">${n.inc}${n.add}</svg></div>`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [30, 12, 10], [32, 14, 11], [28, 11, 9], [35, 15, 11],
        [36, 14, 13], [25, 9, 8], [40, 17, 14], [34, 13, 12],
        [29, 12, 11], [38, 16, 13], [27, 10, 11], [33, 15, 12],
        [31, 13, 9], [42, 18, 15], [26, 11, 8], [37, 16, 14],
      ],
      render([total, fb, bb], S) {
        const cr = total - fb - bb;
        return {
          promptHtml: `<p class="q-text">The incomplete tally chart below shows the favourite sport of Standard 5 Boys.</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Game</th><th>Tally</th><th>Frequency</th></tr>
              <tr><td>Cricket</td><td>&nbsp;</td><td>&nbsp;</td></tr>
              <tr><td>Football</td><td>${S.tally(fb)}</td><td>${fb}</td></tr>
              <tr><td>Basketball</td><td>${S.tally(bb)}</td><td>${bb}</td></tr>
            </table>
            <p class="q-text">If there are ${total} boys in Standard 5, complete the tally and frequency chart above. <i>(Enter the missing Cricket frequency below.)</i></p>`,
          diagramHtml: '',
          answer: cr,
          solutionHtml: `<b>Answer: Cricket Frequency = ${cr}</b> — ${total} &minus; (${fb} + ${bb}) = <b>${cr}</b>. Tally for Cricket: ${S.tally(cr)}`,
        };
      },
    },
    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction on music and news:' },
        { key: 'b', label: '(b) Percentage on other features:', unit: '%' },
        { key: 'c', label: '(c) Is Andy correct? (Yes / No):' },
      ],
      syllabusObj: [69, 95],
      variants: [
        [1, 2, 1, 5], [2, 5, 1, 4], [1, 2, 3, 10], [1, 4, 1, 5],
        [3, 10, 1, 4], [1, 2, 1, 4], [3, 5, 1, 4], [1, 5, 3, 10],
        [2, 5, 3, 10], [1, 4, 3, 10], [3, 10, 1, 5], [1, 2, 3, 20],
        [2, 5, 3, 20], [1, 4, 2, 5], [7, 20, 1, 4], [1, 2, 7, 20],
      ],
      render([mn, md, nn, nd], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const sn = mn * nd + nn * md, sd = md * nd;
        const g = gcd(sn, sd);
        const fn = sn / g, fd = sd / g;
        const remPct = Math.round(((fd - fn) / fd) * 100);
        const newsPct = Math.round((nn / nd) * 100);
        const isMore = remPct > newsPct;
        const ansC = isMore ? [/^yes\b/i] : [/^no\b/i];
        return {
          promptHtml: `<p class="q-text">A radio station spends ${S.frac(mn, md)} of its broadcast time on music and ${S.frac(nn, nd)} of its time on news.</p>
            <p class="q-text">(a) What fraction of the total time is spent on music and news together? <i>(1 mark)</i></p>
            <p class="q-text">(b) The remaining time is spent on other features. What percentage of the time is spent on other features? <i>(2 marks)</i></p>
            <p class="q-text">(c) Andy complained to the station that they spend more time on other features than on news. Is he correct? Use calculation to support your answer. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: { str: `${fn}/${fd}`, dec: fn / fd }, b: remPct, c: ansC },
          sampleText: { c: isMore ? 'Yes' : 'No' },
          solutionHtml: `<b>(a) ${fn}/${fd}</b> — ${mn}/${md} + ${nn}/${nd} = <b>${fn}/${fd}</b>.<br>
            <b>(b) ${remPct}%</b> — Remaining fraction = 1 &minus; ${fn}/${fd} = ${fd - fn}/${fd} = <b>${remPct}%</b>.<br>
            <b>(c) ${isMore ? 'Yes' : 'No'}</b> — News = ${nn}/${nd} = ${newsPct}%, Other features = ${remPct}%. Since ${remPct}% ${isMore ? '&gt;' : (remPct === newsPct ? '=' : '&lt;')} ${newsPct}%, Andy is <b>${isMore ? 'correct' : 'incorrect'}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Calories in Brian’s meal:' },
        { key: 'b', label: '(b) Nathan’s meal (self-check):' },
      ],
      syllabusObj: [31, 180],
      variants: [
        [[200, 140, 25, 100], [1, 2, 4, 0], [2, 1, 1, 1]],
        [[180, 150, 30, 90], [2, 1, 3, 0], [1, 2, 2, 1]],
        [[220, 120, 20, 80], [1, 2, 3, 0], [2, 1, 2, 1]],
        [[210, 130, 25, 95], [1, 2, 2, 0], [1, 2, 1, 2]],
        [[190, 160, 20, 110], [2, 1, 4, 0], [2, 1, 3, 1]],
        [[240, 140, 30, 100], [1, 2, 2, 0], [1, 2, 1, 2]],
        [[200, 150, 25, 85], [2, 1, 2, 0], [2, 1, 3, 1]],
        [[175, 140, 25, 90], [2, 2, 3, 0], [2, 1, 1, 2]],
        [[230, 125, 20, 95], [1, 2, 4, 0], [1, 2, 2, 2]],
        [[215, 135, 30, 100], [2, 1, 3, 0], [1, 2, 3, 1]],
        [[200, 160, 35, 80], [1, 2, 2, 0], [2, 1, 1, 2]],
        [[250, 120, 25, 75], [1, 2, 4, 0], [1, 2, 3, 2]],
        [[195, 145, 20, 105], [2, 1, 3, 0], [2, 1, 2, 1]],
        [[210, 150, 30, 85], [1, 2, 3, 0], [2, 1, 2, 1]],
        [[185, 130, 25, 90], [2, 2, 2, 0], [1, 2, 3, 2]],
        [[225, 140, 20, 100], [1, 2, 5, 0], [2, 1, 3, 1]],
      ],
      render([cals, brian, nathan]) {
        const foods = ['Chicken', 'Rice', 'Cucumber', 'Carrot'];
        const bTotal = cals.reduce((s, c, i) => s + c * brian[i], 0);
        const nTotal = cals.reduce((s, c, i) => s + c * nathan[i], 0);
        const nRows = foods.map((f, i) => `<tr><td>${f}</td><td>${nathan[i]}</td><td>${nathan[i] * cals[i]}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The table below gives the number of calories in ONE serving of food:</p>
            <table class="exam-table" style="width:76%;">
              <tr><th colspan="2">TABLE 1</th></tr>
              <tr><th>Food</th><th>Number of Calories per serving</th></tr>
              ${foods.map((f, i) => `<tr><td>${f}</td><td>${cals[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text">(a) Brian chose a meal made up of the foods shown below. Calculate the number of calories in Brian's meal. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:68%;">
              <tr><th colspan="2">TABLE 2 — Brian's Choice</th></tr>
              <tr><th>Food</th><th>Number of Servings</th></tr>
              <tr><td>Chicken</td><td>${brian[0]}</td></tr>
              <tr><td>Rice</td><td>${brian[1]}</td></tr>
              <tr><td>Cucumber</td><td>${brian[2]}</td></tr>
            </table>
            <p class="q-text">(b) Nathan has a meal consisting of <b>${nTotal} calories</b>. Select from the foods in Table 1 above to show one possible meal that Nathan had. <i>(3 marks — enter a valid combination and check against the example in the solution.)</i></p>`,
          diagramHtml: '',
          answer: { a: bTotal, b: null },
          solutionHtml: `<b>(a) ${bTotal} calories</b> — Chicken (${brian[0]} &times; ${cals[0]} = ${brian[0] * cals[0]}) + Rice (${brian[1]} &times; ${cals[1]} = ${brian[1] * cals[1]}) + Cucumber (${brian[2]} &times; ${cals[2]} = ${brian[2] * cals[2]}) = <b>${bTotal} calories</b>.<br>
            <b>(b) One valid meal totalling ${nTotal} calories:</b>
            <table class="exam-table" style="width:72%;margin-top:6px;">
              <tr><th>Food</th><th>Servings</th><th>Calories</th></tr>
              ${nRows}
              <tr><th colspan="2">Total</th><th>${nTotal}</th></tr>
            </table>`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction shaded:' },
        { key: 'b', label: '(b) Area of square WXYZ:', unit: 'cm²' },
        { key: 'c', label: '(c) Length of ONE side:', unit: 'cm' },
        { key: 'd', label: '(d) Length of base PQ:', unit: 'cm' },
      ],
      syllabusObj: [44, 153],
      variants: [
        [6, 2], [8, 2], [10, 2], [12, 2], [14, 2], [16, 2], [18, 2], [20, 2],
        [4, 2], [22, 2], [24, 2], [8, 1], [12, 1], [16, 1], [20, 1], [24, 1],
      ],
      render([side, partsShaded]) {
        const sqArea = side * side;
        const shArea = (sqArea * partsShaded) / 8;
        const fracStr = partsShaded === 2 ? '1/4' : '1/8';
        const fracDec = partsShaded / 8;
        const baseLen = partsShaded === 2 ? side / 2 : side / 4;
        const baseLbl = partsShaded === 2 ? 'PQ' : 'PM';
        const shPoly = partsShaded === 2 ? '72,24 152,24 112,184' : '72,24 112,24 112,184';
        return {
          promptHtml: `<p class="q-text">The square WXYZ below has been divided into eight equal parts.</p>`,
          diagramHtml: `<svg viewBox="0 0 224 214" width="212" height="202" aria-label="Square WXYZ divided into 8 equal parts">
            <defs>
              <pattern id="h43-${side}-${partsShaded}" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
                <line x1="0" y1="0" x2="0" y2="7" stroke="#555" stroke-width="1.2"/>
              </pattern>
            </defs>
            <polygon points="${shPoly}" fill="url(#h43-${side}-${partsShaded})"/>
            <rect x="32" y="24" width="160" height="160" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="72" y1="24" x2="72" y2="184" stroke="#111" stroke-width="1"/>
            <line x1="112" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.2"/>
            <line x1="152" y1="24" x2="152" y2="184" stroke="#111" stroke-width="1"/>
            <line x1="72" y1="24" x2="32" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="72" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="152" y1="24" x2="112" y2="184" stroke="#111" stroke-width="1.3"/>
            <line x1="152" y1="24" x2="192" y2="184" stroke="#111" stroke-width="1.3"/>
            <text x="26" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">W</text>
            <text x="72" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">P</text>
            ${partsShaded === 1 ? '<text x="112" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">M</text>' : ''}
            <text x="152" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Q</text>
            <text x="198" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">X</text>
            <text x="26" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Z</text>
            <text x="112" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">R</text>
            <text x="198" y="200" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Y</text>
          </svg>
          <p class="q-text">(a) What FRACTION of the square is shaded? <i>(1 mark)</i></p>
          <p class="q-text">(b) The shaded area is ${shArea} cm<sup>2</sup>. What is the area of the square WXYZ in cm<sup>2</sup>? <i>(1 mark)</i></p>
          <p class="q-text">(c) What is the length of ONE side of the square? <i>(1 mark)</i></p>
          <p class="q-text">(d) What is the length of the base, ${baseLbl}, of the shaded area? <i>(2 marks)</i></p>`,
          answer: { a: { str: fracStr, dec: fracDec }, b: sqArea, c: side, d: baseLen },
          solutionHtml: `<b>(a) ${fracStr}</b> (${partsShaded}/8 = ${fracStr}).<br>
            <b>(b) ${sqArea} cm&sup2;</b> — ${shArea} &times; ${8 / partsShaded} = <b>${sqArea} cm&sup2;</b>.<br>
            <b>(c) ${side} cm</b> — &radic;${sqArea} = <b>${side} cm</b>.<br>
            <b>(d) ${baseLen} cm</b> — Area of shaded triangle = &frac12; &times; ${baseLbl} &times; ${side} = ${shArea} &rArr; ${baseLbl} = (2 &times; ${shArea}) &divide; ${side} = <b>${baseLen} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Capacity when full:', unit: 'litres' },
        { key: 'b', label: '(b) Height of aquarium:', unit: 'cm' },
      ],
      syllabusObj: [158, 162],
      variants: [
        [1, 4, 9, 40, 20], [1, 4, 12, 40, 30], [1, 3, 10, 50, 20], [1, 5, 8, 40, 25],
        [1, 4, 15, 50, 30], [2, 5, 16, 40, 25], [1, 3, 12, 40, 30], [3, 4, 27, 45, 20],
        [1, 2, 18, 40, 30], [1, 5, 9, 50, 30], [2, 3, 24, 60, 20], [1, 4, 10, 50, 20],
        [3, 5, 24, 40, 25], [1, 3, 15, 50, 30], [1, 4, 14, 40, 25], [2, 5, 18, 50, 30],
      ],
      render([fn, fd, partL, len, wid], S) {
        const fullL = (partL * fd) / fn;
        const volCm3 = fullL * 1000;
        const h = volCm3 / (len * wid);
        return {
          promptHtml: `<p class="q-text">An aquarium when it is ${S.frac(fn, fd)} full holds ${partL} litres of water.</p>
            <p class="q-text">(a) If 1 litre = 1000 cm<sup>3</sup>, how many litres of water will the aquarium hold when full? <i>(2 marks)</i></p>
            <p class="q-text">(b) What is the height of the aquarium if it is ${len} cm long and ${wid} cm wide? <i>(3 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: fullL, b: h },
          solutionHtml: `<b>(a) ${fullL} litres</b> — Full capacity = ${partL} &times; ${fd}${fn > 1 ? ` &divide; ${fn}` : ''} = <b>${fullL} litres</b>.<br>
            <b>(b) ${h} cm</b> — Volume = ${fullL} &times; 1000 = ${volCm3.toLocaleString('en-US')} cm<sup>3</sup>. Height = ${volCm3.toLocaleString('en-US')} &divide; (${len} &times; ${wid}) = ${volCm3.toLocaleString('en-US')} &divide; ${len * wid} = <b>${h} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a) A onto B:' },
        { key: 'a2', label: '(a) B onto C:' },
        { key: 'b', label: '(b) Next two shapes (self-check):' },
        { key: 'c', label: '(c) Pattern transformation:' },
      ],
      syllabusObj: [119, 126],
      variants: [
        ['Reflection', 'Translation', 'cw', 0, 'house'],
        ['Reflection', 'Translation', 'ccw', 0, 'house'],
        ['Translation', 'Reflection', 'cw', 1, 'house'],
        ['Reflection', 'Translation', 'cw', 2, 'arrow'],
        ['Translation', 'Reflection', 'ccw', 0, 'arrow'],
        ['Reflection', 'Translation', 'cw', 3, 'flag'],
        ['Translation', 'Reflection', 'cw', 1, 'flag'],
        ['Reflection', 'Translation', 'ccw', 2, 'house'],
        ['Translation', 'Reflection', 'ccw', 3, 'arrow'],
        ['Reflection', 'Translation', 'cw', 1, 'arrow'],
        ['Translation', 'Reflection', 'cw', 2, 'house'],
        ['Reflection', 'Translation', 'ccw', 1, 'flag'],
        ['Translation', 'Reflection', 'ccw', 2, 'flag'],
        ['Reflection', 'Translation', 'cw', 0, 'arrow'],
        ['Translation', 'Reflection', 'cw', 0, 'flag'],
        ['Reflection', 'Translation', 'ccw', 3, 'house'],
      ],
      render([t1, t2, dir, startRot, motif]) {
        const pats = {
          Reflection: [/^(reflection|flip|mirror)$/i],
          Translation: [/^(translation|slide|shift)$/i],
          Rotation: [/^(rotation|turn|quarter\s+turn|90\s*°?\s*(clockwise|anti-?clockwise)?\s*(turn|rotation))$/i],
        };
        // Diagram (a): either Reflection(A->B) then Translation(B->C), OR Translation(A->B) then Reflection(B->C)
        const diagA = t1 === 'Reflection'
          ? `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="126" y1="8" x2="126" y2="148" stroke="#111" stroke-width="1.4"/>
              <polygon points="80,18 32,76 92,50" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="68" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
              <polygon points="172,18 220,76 160,50" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="184" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
              <polygon points="172,88 220,146 160,120" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="184" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
              <line x1="94" y1="36" x2="156" y2="36" stroke="#111" stroke-width="1.2" marker-end="url(#t45-a)"/>
              <text x="136" y="28" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <line x1="176" y1="62" x2="176" y2="96" stroke="#111" stroke-width="1.2" marker-end="url(#t45-a)"/>
              <text x="160" y="84" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`
          : `<svg viewBox="0 0 260 156" width="246" height="148" aria-label="Transformations A to B to C">
              <defs><marker id="t45-b" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
              <line x1="14" y1="84" x2="246" y2="84" stroke="#111" stroke-width="1.4"/>
              <polygon points="36,18 84,66 28,58" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="50" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
              <polygon points="154,18 202,66 146,58" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="168" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
              <polygon points="154,150 202,102 146,110" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="168" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
              <line x1="88" y1="42" x2="140" y2="42" stroke="#111" stroke-width="1.2" marker-end="url(#t45-b)"/>
              <text x="114" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9312;</text>
              <line x1="176" y1="68" x2="176" y2="100" stroke="#111" stroke-width="1.2" marker-end="url(#t45-b)"/>
              <text x="190" y="88" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">&#9313;</text>
            </svg>`;
        const drawMotif = (cx, cy, qTurns) => {
          const deg = qTurns * 90;
          const body = motif === 'house'
            ? '<polygon points="-14,-11 4,-11 16,0 4,11 -14,11" fill="#fff" stroke="#111" stroke-width="1.4"/>'
            : motif === 'arrow'
            ? '<polygon points="-14,-6 2,-6 2,-12 15,0 2,12 2,6 -14,6" fill="#fff" stroke="#111" stroke-width="1.4"/>'
            : '<path d="M-12,13 L-12,-13 L12,-5 L-12,3" fill="#fff" stroke="#111" stroke-width="1.4"/>';
          return `<g transform="translate(${cx},${cy}) rotate(${deg})">${body}</g>`;
        };
        const step = dir === 'cw' ? 1 : -1;
        const seq = [0, 1, 2, 3, 4, 5].map((i) => (((startRot + i * step) % 4) + 4) % 4);
        const dirWords = ['pointing right', 'pointing down', 'pointing left', 'pointing up'];
        return {
          promptHtml: `<p class="q-text">(a) Identify two transformations which move A onto C. <i>(2 marks)</i></p>`,
          diagramHtml: `${diagA}
            <p class="q-text" style="margin-top:8px;">(b) Draw the NEXT TWO shapes to continue the pattern. <i>(2 marks — describe their directions and check the worked solution.)</i></p>
            <svg viewBox="0 0 320 46" width="305" height="44" aria-label="Rotating shape sequence">
              ${[0, 1, 2, 3].map((i) => drawMotif(30 + i * 48, 23, seq[i])).join('')}
              <line x1="210" y1="38" x2="250" y2="38" stroke="#111" stroke-width="1.3"/>
              <line x1="262" y1="38" x2="302" y2="38" stroke="#111" stroke-width="1.3"/>
            </svg>
            <p class="q-text">(c) What transformation moves one shape to the next one in the sequence? <i>(1 mark)</i></p>`,
          answer: { a1: pats[t1], a2: pats[t2], b: null, c: pats.Rotation },
          sampleText: { a1: t1, a2: t2, c: 'Rotation' },
          solutionHtml: `<b>(a)</b> A &rarr; B is a <b>${t1}</b>; B &rarr; C is a <b>${t2}</b>.<br>
            <b>(b)</b> Next two shapes: <b>${dirWords[seq[4]]}</b>, then <b>${dirWords[seq[5]]}</b>:
            <svg viewBox="0 0 110 42" width="106" height="40" style="vertical-align:middle;">${drawMotif(28, 21, seq[4])}${drawMotif(78, 21, seq[5])}</svg><br>
            <b>(c) Rotation</b> (quarter turn / 90&deg; ${dir === 'cw' ? 'clockwise' : 'anti-clockwise'}).`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean score:' },
        { key: 'b', label: '(b) Runs needed in next innings:' },
      ],
      syllabusObj: [188, 189],
      variants: [
        ['Chris', 35, 22, 93, 60], ['Brian', 42, 28, 50, 50], ['Kieron', 48, 36, 66, 55], ['Dwayne', 30, 45, 75, 55],
        ['Nicholas', 24, 51, 60, 50], ['Jason', 40, 55, 85, 65], ['Darren', 27, 48, 69, 52], ['Sunil', 33, 29, 88, 58],
        ['Shai', 54, 38, 70, 62], ['Akeal', 26, 44, 56, 48], ['Brandon', 39, 57, 69, 60], ['Evin', 46, 32, 78, 56],
        ['Rovman', 28, 62, 60, 58], ['Romario', 45, 37, 83, 60], ['Joshua', 31, 49, 76, 58], ['Lendl', 52, 41, 87, 65],
      ],
      render([name, s1, s2, s3, targetMean]) {
        const sum3 = s1 + s2 + s3;
        const mean3 = sum3 / 3;
        const sum4 = targetMean * 4;
        const need = sum4 - sum3;
        return {
          promptHtml: `<p class="q-text">In three cricket innings ${name} scores ${s1} runs, ${s2} runs and ${s3} runs respectively.</p>
            <p class="q-text">(a) ${name}'${name.endsWith('s') ? '' : 's'} mean score is? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many runs must he score in his next innings in order to raise his mean score to ${targetMean}? <i>(3 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: mean3, b: need },
          solutionHtml: `<b>(a) ${mean3} runs</b> — Total = ${s1} + ${s2} + ${s3} = ${sum3}; Mean = ${sum3} &divide; 3 = <b>${mean3}</b>.<br>
            <b>(b) ${need} runs</b> — Total needed for 4 innings = 4 &times; ${targetMean} = ${sum4}; Next innings = ${sum4} &minus; ${sum3} = <b>${need} runs</b>.`,
        };
      },
    },
  ],
};
