/**
 * ============================================================================
 * T&T SEA 2025 Mathematics (04234011/T&T SEA 2025) — Declarative Paper Spec
 * 40 Questions | 75 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2025,
  code: '04234011/T&T SEA 2025',
  title: 'T&T SEA 2025 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [2, 1],
      variants: [
        [3,0,6,2,4,3], [4,2,0,5,1,7], [5,0,3,8,0,6], [2,7,4,0,3,5],
        [6,1,5,0,4,2], [1,0,8,3,5,4], [7,3,0,4,2,6], [8,0,2,1,6,5],
        [3,5,1,0,7,2], [9,0,4,3,1,8], [2,0,7,6,3,1], [4,6,0,2,8,3],
        [5,3,2,0,1,9], [6,0,5,4,7,1], [1,8,0,6,2,4], [7,0,1,5,3,8],
      ],
      render(digits) {
        const val = digits.reduce((acc, d) => acc * 10 + d, 0);
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const baseY = 148, rodTop = 18, step = 16;
        let rods = '';
        for (let i = 0; i < 6; i++) {
          const x = 44 + i * 52;
          rods += `<line x1="${x}" y1="${rodTop}" x2="${x}" y2="${baseY}" stroke="#111" stroke-width="2"/>`;
          for (let b = 0; b < digits[i]; b++) {
            const cy = baseY - 12 - b * step;
            rods += `<circle cx="${x}" cy="${cy}" r="6.2" fill="#111"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 348 164" width="320" height="150" aria-label="Six-rod abacus">
          ${rods}
          <line x1="44" y1="${baseY}" x2="304" y2="${baseY}" stroke="#111" stroke-width="2.4"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Write the numeral represented below.</p>`,
          diagramHtml: svg,
          answer: val,
          solutionHtml: `<b>Answer: ${fmt(val)}</b> — Count the beads on each rod from left to right (Hundred Thousands to Ones): ${digits.join(', ')} &rarr; <b>${fmt(val)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [5, 6],
      variants: [
        [101011, 101110, 101010, 101101],
        [202022, 202202, 202220, 202020],
        [303303, 303033, 303330, 303030],
        [404040, 404404, 404044, 404440],
        [505550, 505505, 505055, 505050],
        [606066, 606606, 606060, 606660],
        [707707, 707077, 707770, 707070],
        [808088, 808880, 808808, 808080],
        [909090, 909909, 909099, 909990],
        [110011, 110101, 110110, 110010],
        [212102, 212021, 212210, 212201],
        [323032, 323320, 323230, 323302],
        [414401, 414140, 414410, 414041],
        [525052, 525502, 525250, 525520],
        [616610, 616160, 616601, 616061],
        [737073, 737370, 737730, 737703],
      ],
      render(nums) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ans = Math.max(...nums);
        return {
          promptHtml: `<p class="q-text">Circle the largest number below.</p>
            <div style="display:flex;justify-content:space-around;max-width:460px;margin:18px auto 6px;font-size:15.5px;font-weight:700;">
              ${nums.map((n) => `<span>${fmt(n)}</span>`).join('')}
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Compare digits from left to right; <b>${fmt(ans)}</b> has the largest value in the hundreds/tens places.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [7],
      variants: [
        [3575, 75, 3], [2425, 75, 3], [4120, 60, 3], [1850, 50, 2],
        [5240, 80, 3], [6315, 45, 2], [2760, 120, 3], [3125, 125, 2],
        [4610, 90, 3], [7230, 70, 1], [1540, 65, 3], [8120, 85, 2],
        [2950, 150, 3], [5425, 55, 1], [6780, 40, 3], [3340, 110, 2],
      ],
      render([start, step, missIdx]) {
        const vals = [0, 1, 2, 3, 4].map((i) => start + i * step);
        const ans = vals[missIdx];
        let ticks = '';
        for (let i = 0; i < 5; i++) {
          const x = 62 + i * 84;
          ticks += `<line x1="${x}" y1="22" x2="${x}" y2="44" stroke="#111" stroke-width="1.3"/>`;
          if (i === missIdx) {
            ticks += `<rect x="${x - 32}" y="48" width="64" height="24" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          } else {
            ticks += `<text x="${x}" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vals[i]}</text>`;
          }
        }
        const svg = `<svg viewBox="0 0 460 82" width="430" height="78" aria-label="Number line with missing value">
          <defs>
            <marker id="nl-l" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="nl-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="20" y1="33" x2="440" y2="33" stroke="#111" stroke-width="1.6" marker-start="url(#nl-l)" marker-end="url(#nl-r)"/>
          ${ticks}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A number line is shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Insert the missing number in the box.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The interval between consecutive marks is <b>+${step}</b>. Therefore the missing number is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [20,3,4], [15,5,4], [25,6,3], [18,4,7], [30,5,6], [12,7,5], [40,3,6], [16,8,3],
        [24,4,5], [14,6,5], [35,2,7], [19,5,6], [22,3,8], [28,4,6], [17,7,6], [32,5,4],
      ],
      render([f, a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Complete the number sentence below.</p>
            <p class="q-text" style="text-align:center;font-size:16.5px;margin-top:14px;">
              ${f} &times; <span style="display:inline-block;width:58px;height:26px;border:1.4px solid #111;vertical-align:middle;margin:0 4px;"></span> = ${f} &times; ${a} + ${f} &times; ${b}
            </p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Using the distributive property: ${f} &times; ${a} + ${f} &times; ${b} = ${f} &times; (${a} + ${b}) = ${f} &times; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [25,48], [25,36], [25,64], [25,52], [15,44], [35,24], [45,16], [18,35],
        [24,35], [25,44], [16,75], [28,25], [32,25], [42,15], [25,56], [36,15],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">Calculate ${a} &times; ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &times; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: '¢',
      syllabusObj: [14, 15],
      variants: [
        ['Ziyad', [10,1,1,1,1], [50,25,10], 25],
        ['Amina', [20,5,1,1], [50,25,5], 10],
        ['Devon', [10,5,1,1], [25,25,10], 50],
        ['Kira', [20,1,1,1], [50,10,5], 25],
        ['Tariq', [10,5,5,1], [50,25,10], 5],
        ['Nadia', [5,5,1,1,1], [25,10,10], 50],
        ['Liam', [20,10,1,1], [50,25,25], 10],
        ['Sasha', [10,1,1,1], [25,25,5], 25],
        ['Caleb', [20,5,5,1], [50,10,10], 25],
        ['Maya', [10,5,1,1,1], [50,25,5], 50],
        ['Rohan', [20,10,5,1], [25,10,5], 10],
        ['Zoe', [5,5,5,1,1], [50,25,10], 50],
        ['Jaden', [10,10,1,1], [25,25,10], 5],
        ['Priya', [20,5,1,1,1], [50,10,5], 50],
        ['Andre', [10,5,5,1,1], [25,10,10], 25],
        ['Chloe', [20,1,1,1,1], [50,25,5], 25],
      ],
      render([name, bills, shownCoins, missingCoin]) {
        const billSum = bills.reduce((s, x) => s + x, 0);
        const shownCoinSum = shownCoins.reduce((s, x) => s + x, 0);
        const totalDollars = (billSum + (shownCoinSum + missingCoin) / 100).toFixed(2);
        const bEls = bills.map((b, i) => {
          const col = i < 4 ? i : 1;
          const row = i < 4 ? 0 : 1;
          const x = 14 + col * 72;
          const y = 14 + row * 40;
          return `<rect x="${x}" y="${y}" width="56" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${x + 28}" y="${y + 19}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${b}</text>`;
        }).join('');
        const cPositions = [[332, 28], [382, 28], [332, 74], [382, 74]];
        const cEls = cPositions.map(([cx, cy], i) => {
          const lbl = i < shownCoins.length ? `${shownCoins[i]} &cent;` : '';
          return `<circle cx="${cx}" cy="${cy}" r="20" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${lbl ? `<text x="${cx}" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>` : ''}`;
        }).join('');
        const svg = `<svg viewBox="0 0 420 104" width="405" height="100" aria-label="Bills and coins with one blank coin">
          ${bEls}${cEls}
        </svg>`;
        const shownTotal = (billSum + shownCoinSum / 100).toFixed(2);
        return {
          promptHtml: `<p class="q-text">${name} has a total of $${totalDollars} in bills and coins. The value of one of the coins is <b>not</b> shown.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What is the value of the coin that is <b>not</b> shown?</p>`,
          answer: missingCoin,
          solutionHtml: `<b>Answer: ${missingCoin} &cent;</b> — Shown bills = $${billSum.toFixed(2)}; shown coins = ${shownCoinSum}&cent; ($${(shownCoinSum / 100).toFixed(2)}). Shown total = $${shownTotal}. Missing coin = $${totalDollars} &minus; $${shownTotal} = <b>${missingCoin} &cent;</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [46, 47],
      variants: [
        [27,45,3], [24,36,2], [28,35,4], [18,42,3], [32,56,4], [21,49,3], [36,48,3], [15,40,3],
        [35,45,7], [24,54,4], [42,60,7], [16,36,4], [30,48,5], [25,45,5], [36,54,2], [28,49,4],
      ],
      render([num, den, simpNum], S) {
        const factor = num / simpNum;
        const ans = den / factor;
        const box = `<span style="display:inline-block;width:24px;height:22px;border:1.3px solid #111;vertical-align:middle;"></span>`;
        return {
          promptHtml: `<p class="q-text">What number must be placed in the box to make the number statement true?</p>
            <p class="q-text" style="text-align:center;font-size:16.5px;margin-top:14px;">
              ${S.frac(num, den)} = <span class="frac"><span class="num">${simpNum}</span><span class="den" style="padding-top:3px;">${box}</span></span>
            </p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Divide numerator and denominator by ${factor}: ${num} &divide; ${factor} = ${simpNum}, so ${den} &divide; ${factor} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [55, 56],
      variants: [
        [7,16, 3,8], [5,12, 1,4], [3,10, 2,5], [5,16, 1,4],
        [7,18, 1,3], [5,14, 2,7], [9,20, 1,4], [7,20, 2,5],
        [5,18, 4,9], [3,16, 5,8], [7,24, 3,8], [5,24, 5,12],
        [11,24, 1,4], [9,16, 1,4], [1,12, 2,3], [7,15, 1,3],
      ],
      render([n1, d1, n2, d2], S) {
        const mult = d1 / d2;
        const n2Eq = n2 * mult;
        const remNum = d1 - n1 - n2Eq;
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const g = gcd(remNum, d1);
        const rn = remNum / g, rd = d1 / g;
        const w = 300, h = 110, ox = 36, oy = 22;
        const w1 = w * (n1 / d1);
        const w2 = w * (n2Eq / d1);
        const w3 = w - w1 - w2;
        const x1 = ox + w1, x2 = x1 + w2;
        const svg = `<svg viewBox="0 0 372 148" width="350" height="140" aria-label="Rectangle ABCD divided into fractional parts">
          <defs>
            <pattern id="q8-hatch-${n1}-${d1}-${n2}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1.4"/>
            </pattern>
          </defs>
          <rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="${x2.toFixed(1)}" y="${oy}" width="${w3.toFixed(1)}" height="${h}" fill="url(#q8-hatch-${n1}-${d1}-${n2})" stroke="#111" stroke-width="1.5"/>
          <line x1="${x1.toFixed(1)}" y1="${oy}" x2="${x1.toFixed(1)}" y2="${oy + h}" stroke="#111" stroke-width="1.4"/>
          <text x="${ox - 10}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="${ox + w + 4}" y="${oy - 2}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="${ox + w + 4}" y="${oy + h + 10}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="${ox - 10}" y="${oy + h + 10}" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="${(ox + w1 / 2).toFixed(1)}" y="${oy + 49}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${n1}</text>
          <line x1="${(ox + w1 / 2 - 10).toFixed(1)}" y1="${oy + 54}" x2="${(ox + w1 / 2 + 10).toFixed(1)}" y2="${oy + 54}" stroke="#111" stroke-width="1.2"/>
          <text x="${(ox + w1 / 2).toFixed(1)}" y="${oy + 69}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d1}</text>
          <text x="${(x1 + w2 / 2).toFixed(1)}" y="${oy + 49}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${n2}</text>
          <line x1="${(x1 + w2 / 2 - 9).toFixed(1)}" y1="${oy + 54}" x2="${(x1 + w2 / 2 + 9).toFixed(1)}" y2="${oy + 54}" stroke="#111" stroke-width="1.2"/>
          <text x="${(x1 + w2 / 2).toFixed(1)}" y="${oy + 69}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${d2}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Rectangle ABCD below represents a whole.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What fraction of the rectangle is shaded?</p>`,
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Convert ${S.frac(n2, d2)} = ${S.frac(n2Eq, d1)}. Unshaded total = ${S.frac(n1, d1)} + ${S.frac(n2Eq, d1)} = ${S.frac(n1 + n2Eq, d1)}. Shaded = 1 &minus; ${S.frac(n1 + n2Eq, d1)} = ${S.frac(remNum, d1)}${g > 1 ? ` = <b>${S.frac(rn, rd)}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'seedlings',
      syllabusObj: [89, 94],
      variants: [
        ['Jose', 340, 45], ['Maria', 260, 35], ['Devon', 420, 40], ['Tessa', 360, 25],
        ['Andre', 280, 65], ['Kavita', 480, 30], ['Nolan', 320, 55], ['Sonia', 240, 75],
        ['Ravi', 460, 35], ['Gina', 380, 45], ['Kieran', 520, 25], ['Leah', 300, 64],
        ['Omar', 440, 35], ['Wendy', 220, 85], ['Shane', 540, 45], ['Tara', 400, 38],
      ],
      render([name, total, pct]) {
        const ans = Math.round((total * pct) / 100);
        return {
          promptHtml: `<p class="q-text">${name} bought ${total} seedlings. ${['Maria','Tessa','Kavita','Sonia','Gina','Leah','Wendy','Tara'].includes(name) ? 'She' : 'He'} planted ${pct}% of the seedlings.</p>
            <p class="q-text">How many seedlings did ${name} plant?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} seedlings</b> — ${pct}% of ${total} = (${pct} &divide; 100) &times; ${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [79, 80],
      variants: [
        [['Ann','Bob','Carl','Dan'], ['5.03','5.3','5.38','5.4'], 'Fay', '5.13', ['Ann','Bob']],
        [['Ann','Bob','Carl','Dan'], ['4.06','4.19','4.6','4.65'], 'Fay', '4.25', ['Bob','Carl']],
        [['Amy','Ben','Cole','Dora'], ['3.08','3.4','3.47','3.8'], 'Eve', '3.52', ['Cole','Dora']],
        [['Ava','Brad','Cara','Drew'], ['6.05','6.5','6.54','6.6'], 'Gina', '6.18', ['Ava','Brad']],
        [['Ali','Bria','Chad','Dina'], ['2.09','2.32','2.4','2.9'], 'Faye', '2.55', ['Dina','Chad']],
        [['Ana','Boyd','Cora','Dean'], ['7.04','7.2','7.28','7.4'], 'Iris', '7.14', ['Ana','Boyd']],
        [['Ada','Burt','Cleo','Dale'], ['8.02','8.15','8.2','8.5'], 'Jade', '8.18', ['Burt','Cleo']],
        [['Amir','Beth','Cruz','Dawn'], ['1.07','1.25','1.7','1.75'], 'Kaye', '1.42', ['Beth','Cruz']],
        [['Aris','Bram','Cici','Dion'], ['9.05','9.3','9.36','9.5'], 'Lina', '9.41', ['Cici','Dion']],
        [['Alba','Bret','Cami','Duke'], ['3.02','3.2','3.29','3.3'], 'Mona', '3.12', ['Alba','Bret']],
        [['Aria','Beau','Cade','Demi'], ['4.08','4.24','4.4','4.8'], 'Nora', '4.31', ['Beau','Cade']],
        [['Anya','Bart','Cyla','Dane'], ['6.01','6.1','6.19','6.9'], 'Olga', '6.45', ['Cyla','Dane']],
        [['Axel','Bess','Cory','Dara'], ['5.07','5.2','5.25','5.7'], 'Pia', '5.09', ['Axel','Bess']],
        [['Aida','Boyd','Cary','Dina'], ['2.04','2.18','2.4','2.48'], 'Ria', '2.29', ['Boyd','Cary']],
        [['Amos','Bree','Clay','Dori'], ['7.06','7.3','7.39','7.6'], 'Sia', '7.48', ['Clay','Dori']],
        [['Arlo','Bina','Clem','Davy'], ['8.09','8.2','8.27','8.9'], 'Tia', '8.11', ['Arlo','Bina']],
      ],
      render([names, vals, extraName, extraVal, ansPair]) {
        const bw = 72, bh = 58, ox = 56, oy = 32, dx = -24, dy = -20;
        let blocks = `<polygon points="${ox},${oy} ${ox + dx},${oy + dy} ${ox + 4 * bw + dx},${oy + dy} ${ox + 4 * bw},${oy}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="${ox},${oy} ${ox + dx},${oy + dy} ${ox + dx},${oy + bh + dy} ${ox},${oy + bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 0; i < 4; i++) {
          const x = ox + i * bw;
          blocks += `<rect x="${x}" y="${oy}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="${x}" y1="${oy}" x2="${x + dx}" y2="${oy + dy}" stroke="#111" stroke-width="1.2"/>
            <text x="${x + bw / 2}" y="${oy + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vals[i]}</text>
            <text x="${x + bw / 2}" y="${oy + bh + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${names[i]}</text>`;
        }
        const topSvg = `<svg viewBox="0 0 380 116" width="355" height="108" aria-label="Four ordered blocks">${blocks}</svg>`;
        const ex = 62, ey = 28;
        const singleSvg = `<svg viewBox="0 0 180 112" width="168" height="104" aria-label="Extra student block">
          <polygon points="${ex},${ey} ${ex + dx},${ey + dy} ${ex + bw + dx},${ey + dy} ${ex + bw},${ey}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="${ex},${ey} ${ex + dx},${ey + dy} ${ex + dx},${ey + bh + dy} ${ex},${ey + bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="${ex}" y="${ey}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="${ex + bw / 2}" y="${ey + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${extraVal}</text>
          <text x="${ex + bw / 2}" y="${ey + bh + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${extraName}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Some students are ordering numbered blocks.<br>The diagram below shows how 4 students ordered their blocks.</p>`,
          diagramHtml: `${topSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${extraName} chooses the block shown below.</p>
            ${singleSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Between which two students&rsquo; blocks should ${extraName} place her block?</p>`,
          answer: ansPair,
          solutionHtml: `<b>Answer: ${ansPair[0]} and ${ansPair[1]}</b> — Writing all numbers to two decimal places: ${vals.map((x) => Number(x).toFixed(2)).join(' &lt; ')}. Since ${extraVal} lies between ${ansPair[0]} and ${ansPair[1]}, ${extraName} places her block between <b>${ansPair[0]}</b> and <b>${ansPair[1]}</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text', unit: 'June',
      syllabusObj: [173, 176],
      variants: [
        [1, 'Jade', 'visited the dentist', 8, 2],
        [2, 'Kyle', 'attended swimming class', 5, 3],
        [3, 'Nia', 'had a piano lesson', 9, 2],
        [4, 'Omar', 'visited his grandparents', 6, 3],
        [5, 'Sia', 'borrowed a library book', 11, 2],
        [6, 'Liam', 'had a dental checkup', 4, 3],
        [0, 'Zara', 'went to art club', 10, 2],
        [1, 'Rico', 'planted tomato seeds', 7, 3],
        [2, 'Mila', 'went to dance practice', 12, 2],
        [3, 'Toby', 'had an eye exam', 3, 3],
        [4, 'Anya', 'visited the clinic', 13, 2],
        [5, 'Cole', 'attended karate class', 8, 3],
        [6, 'Faye', 'started a reading log', 14, 2],
        [0, 'Jude', 'went to football camp', 9, 3],
        [1, 'Kira', 'borrowed a science kit', 15, 2],
        [2, 'Noah', 'visited the optician', 16, 2],
      ],
      render([startWd, name, event, startDay, weeks]) {
        const ansDay = startDay + weeks * 7;
        const ord = (d) => {
          const s = d % 100 >= 11 && d % 100 <= 13 ? 'th' : d % 10 === 1 ? 'st' : d % 10 === 2 ? 'nd' : d % 10 === 3 ? 'rd' : 'th';
          return `${d}${s}`;
        };
        const totalSlots = startWd + 30;
        const rows = Math.ceil(totalSlots / 7);
        const colW = 48, rowH = 24, ox = 8, oy = 52;
        const days = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
        let cells = '';
        let d = 1;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < 7; c++) {
            const x = ox + c * colW, y = oy + r * rowH;
            if ((r === 0 && c < startWd) || d > 30) {
              cells += `<rect x="${x}" y="${y}" width="${colW}" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1"/>`;
            } else {
              cells += `<rect x="${x}" y="${y}" width="${colW}" height="${rowH}" fill="#fff" stroke="#111" stroke-width="1"/>
                <text x="${x + colW / 2}" y="${y + 17}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d}</text>`;
              d++;
            }
          }
        }
        const svgH = oy + rows * rowH + 8;
        const svg = `<svg viewBox="0 0 ${ox * 2 + 7 * colW} ${svgH}" width="346" height="${svgH}" aria-label="Calendar for June">
          <rect x="${ox}" y="4" width="${7 * colW}" height="24" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="${ox + 3.5 * colW}" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">JUNE</text>
          ${days.map((nm, i) => `<rect x="${ox + i * colW}" y="28" width="${colW}" height="24" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${ox + i * colW + colW / 2}" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${nm}</text>`).join('')}
          ${cells}
        </svg>`;
        const ansOrd = ord(ansDay);
        return {
          promptHtml: `<p class="q-text">The calendar below represents the month of June.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:10px;">${name} ${event} on ${ord(startDay)} June and has to return exactly ${weeks} weeks later.</p>
            <p class="q-text" style="text-align:left;">On what date should ${name} return?</p>`,
          answer: [ansOrd, String(ansDay), `${ansOrd} June`, `${ansDay} June`],
          solutionHtml: `<b>Answer: ${ansOrd} June</b> — ${weeks} weeks = ${weeks} &times; 7 = ${weeks * 7} days. ${startDay} + ${weeks * 7} = <b>${ansDay}</b> (${ansOrd} June).`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [40, 40, 22, 16, 30], // dx=24, dy=18, bc=30 (orig!)
        [30, 30, 18, 14, 20], // dx=16, dy=12, bc=20
        [35, 35, 20, 15, 25], // dx=20, dy=15, bc=25
        [25, 25, 16, 13, 15], // dx=12, dy=9, bc=15
        [32, 30, 20, 14, 20], // dx=16, dy=12, bc=20
        [45, 42, 27, 18, 30], // dx=24, dy=18, bc=30
        [28, 30, 16, 14, 20], // dx=16, dy=12, bc=20
        [36, 38, 21, 18, 25], // dx=20, dy=15, bc=25
        [42, 40, 18, 22, 30], // dx=18, dy=24, bc=30
        [26, 28, 14, 19, 15], // dx=9, dy=12, bc=15
        [34, 32, 19, 12, 25], // dx=20, dy=15, bc=25
        [48, 44, 24, 26, 30], // dx=18, dy=24, bc=30
        [38, 36, 26, 20, 20], // dx=16, dy=12, bc=20
        [29, 32, 17, 23, 15], // dx=9, dy=12, bc=15
        [50, 46, 26, 28, 30], // dx=18, dy=24, bc=30
        [44, 42, 29, 22, 25], // dx=20, dy=15, bc=25
      ],
      render([ae, ed, dc, ab, bc]) {
        const perim = ae + ed + dc + ab + bc;
        const sum4 = ae + ed + dc + ab;
        const svg = `<svg viewBox="0 0 320 205" width="300" height="192" aria-label="Pentagon ABCDE">
          <defs>
            <marker id="p-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="p-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="82,26 146,26 244,92 244,174 82,174" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <text x="68" y="28" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="150" y="26" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="250" y="94" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="248" y="182" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="68" y="182" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <line x1="72" y1="30" x2="72" y2="170" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="66" y="104" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ae} cm</text>
          <line x1="86" y1="184" x2="240" y2="184" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="163" y="198" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ed} cm</text>
          <line x1="252" y1="96" x2="252" y2="170" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="258" y="137" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${dc} cm</text>
          <line x1="86" y1="16" x2="142" y2="16" stroke="#111" stroke-width="1.1" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
          <text x="114" y="12" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ab} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The perimeter of the pentagon, ABCDE, shown below is ${perim} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What is the length of BC?</p>`,
          answer: bc,
          solutionHtml: `<b>Answer: ${bc} cm</b> — Sum of the 4 given sides = ${ae} + ${ed} + ${dc} + ${ab} = ${sum4} cm. Length of BC = ${perim} &minus; ${sum4} = <b>${bc} cm</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'mixed_number', unit: 'kg',
      syllabusObj: [165],
      variants: [
        [6, 1.5, 'fish'], [6, 2.5, 'fish'], [6, 3.5, 'fish'], [6, 4.5, 'fish'],
        [6, 0.5, 'fish'], [6, 5.5, 'fish'], [6, 2, 'melon'], [6, 4, 'melon'],
        [6, 1, 'chicken'], [6, 3, 'chicken'], [6, 5, 'pumpkin'], [8, 2.5, 'pumpkin'],
        [8, 3.5, 'fish'], [8, 4.5, 'fish'], [8, 5.5, 'fish'], [8, 6.5, 'fish'],
      ],
      render([maxKg, reading, item]) {
        const cx = 110, cy = 152, r = 46;
        let ticks = '';
        for (let i = 0; i < maxKg; i++) {
          const a = (i / maxKg) * 2 * Math.PI - Math.PI / 2;
          ticks += `<line x1="${(cx + (r - 9) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 9) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
          ticks += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${i}</text>`;
          const ah = ((i + 0.5) / maxKg) * 2 * Math.PI - Math.PI / 2;
          ticks += `<line x1="${(cx + (r - 6) * Math.cos(ah)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(ah)).toFixed(1)}" x2="${(cx + r * Math.cos(ah)).toFixed(1)}" y2="${(cy + r * Math.sin(ah)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
        }
        const ang = (reading / maxKg) * 2 * Math.PI - Math.PI / 2;
        const fishSvg = item === 'fish'
          ? `<path d="M44 44 Q82 18 134 48 Q148 56 164 42 Q158 58 174 62 Q156 64 146 70 Q100 84 44 44 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
             <circle cx="62" cy="44" r="3" fill="#111"/>
             <path d="M74 36 Q80 48 72 58" fill="none" stroke="#111" stroke-width="1.2"/>`
          : `<ellipse cx="110" cy="48" rx="46" ry="26" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
             <text x="110" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${item}</text>`;
        const svg = `<svg viewBox="0 0 220 215" width="205" height="200" aria-label="${item} on weighing scale">
          ${fishSvg}
          <path d="M62 66 L158 66 L146 88 L74 88 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="103" y="88" width="14" height="12" fill="#111"/>
          <polygon points="72,100 148,100 166,204 54,204" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          ${ticks}
          <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">kg</text>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 34 * Math.cos(ang)).toFixed(1)}" y2="${(cy + 34 * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="2.6"/>
          <circle cx="${cx}" cy="${cy}" r="4.5" fill="#111"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a ${item} on a scale.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">State the mass of the ${item}.</p>`,
          answer: { str: String(reading), dec: reading },
          solutionHtml: `<b>Answer: ${reading} kg</b> — Each whole division is 1 kg and each halfway mark is 0.5 kg. The pointer points to <b>${reading} kg</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cups',
      syllabusObj: [156, 162],
      variants: [
        ['Paul', 3, 250], ['Nadia', 4, 250], ['Devon', 2, 250], ['Sasha', 5, 250],
        ['Tariq', 3, 200], ['Maya', 4, 200], ['Liam', 2, 200], ['Zoe', 6, 250],
        ['Ravi', 3, 150], ['Kira', 4.5, 250], ['Andre', 2.5, 250], ['Priya', 3.5, 250],
        ['Caleb', 6, 200], ['Gina', 3, 300], ['Omar', 4.5, 300], ['Leah', 5, 200],
      ],
      render([name, litres, cupMl]) {
        const totalMl = Math.round(litres * 1000);
        const ans = totalMl / cupMl;
        const svg = `<svg viewBox="0 0 280 124" width="265" height="118" aria-label="Pitcher and cup">
          <path d="M74 22 C86 24 98 20 106 12 C100 32 104 42 112 56 C118 72 112 94 96 98 L68 98 C54 94 48 74 56 54 C62 42 66 32 62 22 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <path d="M58 34 C40 36 38 74 56 76" fill="none" stroke="#111" stroke-width="3"/>
          <text x="84" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${litres} litres</text>
          <path d="M180 50 L220 50 L215 96 L185 96 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <ellipse cx="200" cy="50" rx="20" ry="5" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="200" cy="96" rx="15" ry="4" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="200" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cupMl} ml</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} pours ${litres} litres of water into a number of ${cupMl} ml cups.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">How many cups can be filled completely?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cups</b> — ${litres} litres = ${totalMl} ml. Number of cups = ${totalMl} &divide; ${cupMl} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [103, 105],
      variants: [
        [['sqPyr','triPyr','cone','triPrism'], 'triangle', 'D'],
        [['triPrism','sqPyr','cone','triPyr'], 'triangle', 'A'],
        [['sqPyr','triPrism','triPyr','cone'], 'triangle', 'B'],
        [['cone','triPyr','triPrism','sqPyr'], 'triangle', 'C'],
        [['sqPyr','cylinder','cone','triPyr'], 'circle', 'B'],
        [['cone','sqPyr','triPyr','cylinder'], 'circle', 'D'],
        [['cylinder','cone','sqPyr','triPyr'], 'circle', 'A'],
        [['triPyr','sqPyr','cylinder','cone'], 'circle', 'C'],
        [['cone','cuboid','sqPyr','triPyr'], 'rectangle', 'B'],
        [['sqPyr','cone','cuboid','triPyr'], 'rectangle', 'C'],
        [['cuboid','triPyr','cone','sqPyr'], 'rectangle', 'A'],
        [['triPyr','sqPyr','cone','cuboid'], 'rectangle', 'D'],
        [['cylinder','triPyr','triPrism','cone'], 'triangle', 'C'],
        [['cuboid','sqPyr','cylinder','cone'], 'circle', 'C'],
        [['triPrism','cylinder','sqPyr','cuboid'], 'rectangle', 'D'],
        [['triPyr','triPrism','cylinder','cuboid'], 'triangle', 'B'],
      ],
      render([solids, shapeName, ansLetter]) {
        const drawSolid = (kind, ox) => {
          if (kind === 'sqPyr') {
            return `<g transform="translate(${ox},0)">
              <polygon points="44,10 6,62 42,74 82,60" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="10" x2="42" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="6" y1="62" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="82" y1="60" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="10" x2="48" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'triPyr') {
            return `<g transform="translate(${ox},0)">
              <polygon points="44,10 10,72 78,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="10" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="10" y1="72" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="78" y1="72" x2="44" y2="56" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'cone') {
            return `<g transform="translate(${ox},0)">
              <path d="M12,64 A32,10 0 0,0 76,64 L44,12 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <path d="M12,64 A32,10 0 0,1 76,64" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'triPrism') {
            return `<g transform="translate(${ox},0)">
              <polygon points="8,72 28,36 48,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <polygon points="28,36 64,12 86,48 48,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <line x1="8" y1="72" x2="44" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="48" x2="64" y2="12" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
              <line x1="44" y1="48" x2="86" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          if (kind === 'cylinder') {
            return `<g transform="translate(${ox},0)">
              <path d="M16,22 L16,66 A28,9 0 0,0 72,66 L72,22" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <ellipse cx="44" cy="22" rx="28" ry="9" fill="#fff" stroke="#111" stroke-width="1.3"/>
              <path d="M16,66 A28,9 0 0,1 72,66" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            </g>`;
          }
          return `<g transform="translate(${ox},0)">
            <rect x="10" y="28" width="52" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="10,28 28,14 80,14 62,28" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="62,28 80,14 80,58 62,72" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="10" y1="72" x2="28" y2="58" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="28" y1="58" x2="28" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="28" y1="58" x2="80" y2="58" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          </g>`;
        };
        const letters = ['A', 'B', 'C', 'D'];
        const svg = `<svg viewBox="0 0 424 102" width="415" height="100" aria-label="Four 3D solids A, B, C and D">
          ${solids.map((s, i) => `${drawSolid(s, 10 + i * 104)}
            <text x="${54 + i * 104}" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${letters[i]}</text>`).join('')}
        </svg>`;
        const names = { triPrism: 'triangular prism', cylinder: 'cylinder', cuboid: 'cuboid' };
        const ansSolid = solids[letters.indexOf(ansLetter)];
        return {
          promptHtml: `<p class="q-text">Solids A, B, C and D are shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Which solid has a uniform cross-section in the shape of a ${shapeName}?</p>`,
          answer: [ansLetter, `Solid ${ansLetter}`],
          solutionHtml: `<b>Answer: ${ansLetter}</b> — Solid <b>${ansLetter}</b> is a ${names[ansSolid]}, which has a uniform cross-section in the shape of a ${shapeName} along its length (unlike pyramids and cones, whose cross-sections taper to an apex).`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [119, 120],
      variants: [
        [1, -3], [0, 3], [2, -3], [4, 3], [7, -3], [3, 3], [5, -3], [6, 3],
        [0, -2], [1, 2], [2, 3], [5, 2], [7, 3], [4, -3], [3, -2], [6, -3],
      ],
      render([startSec, step]) {
        const mod8 = (x) => ((x % 8) + 8) % 8;
        const seq = [0, 1, 2, 3, 4].map((i) => mod8(startSec + i * step));
        const drawWheel = (cx, cy, r, shadedIdx) => {
          let s = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          if (shadedIdx >= 0) {
            const a1 = (shadedIdx * 45 - 90) * Math.PI / 180;
            const a2 = ((shadedIdx + 1) * 45 - 90) * Math.PI / 180;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            s += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#111"/>`;
          }
          for (let k = 0; k < 4; k++) {
            const a = (k * 45 - 90) * Math.PI / 180;
            s += `<line x1="${(cx - r * Math.cos(a)).toFixed(1)}" y1="${(cy - r * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
          }
          return s;
        };
        const labels = ['1st Element', '2nd Element', '3rd Element', '4th Element', '5th Element'];
        const svg = `<svg viewBox="0 0 460 112" width="445" height="108" aria-label="Five circular pattern elements">
          ${labels.map((lbl, i) => {
            const cx = 48 + i * 91;
            return `${drawWheel(cx, 46, 38, i < 4 ? seq[i] : -1)}
              <text x="${cx}" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lbl}</text>`;
          }).join('')}
        </svg>`;
        const ansSvg = `<svg viewBox="0 0 96 96" width="84" height="84" style="vertical-align:middle;margin-left:10px;">${drawWheel(48, 48, 38, seq[4])}</svg>`;
        const absStep = Math.abs(step);
        const dirText = step < 0 ? `${absStep} sectors anti-clockwise (${8 - absStep} clockwise)` : `${absStep} sectors clockwise`;
        const secDesc = ['top-right (12:00–1:30)', 'upper-right (1:30–3:00)', 'lower-right (3:00–4:30)', 'bottom-right (4:30–6:00)', 'bottom-left (6:00–7:30)', 'lower-left (7:30–9:00)', 'upper-left (9:00–10:30)', 'top-left (10:30–12:00)'];
        return {
          promptHtml: `<p class="q-text">The first 4 elements of a pattern are shown below. Complete the 5th element.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="font-size:13px;color:#475569;text-align:left;margin-top:4px;">(Describe which sector to shade on the lines below, then check your drawing against the worked solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Answer: Shade the ${secDesc[seq[4]]} sector</b> — Each step rotates the shaded sector by <b>${dirText}</b>. Completed 5th element: ${ansSvg}`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [124, 122],
      variants: [
        ['fig8'], ['rect'], ['letterH'], ['letterA'], ['letterM'], ['letterT'],
        ['equiTri'], ['square'], ['rhombus'], ['isoTrap'], ['regHex'], ['arrow'],
        ['letterX'], ['letterI'], ['oval'], ['regPent'],
      ],
      render([kind]) {
        const shapes = {
          fig8: {
            n: 2, desc: '1 vertical line down the centre and 1 horizontal line through the waist',
            body: `<circle cx="90" cy="60" r="36" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <circle cx="90" cy="124" r="36" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <path d="M68,92 L112,92" stroke="#fff" stroke-width="8"/>
              <circle cx="90" cy="60" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="90" cy="124" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: `<line x1="90" y1="12" x2="90" y2="172" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="36" y1="92" x2="144" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          rect: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<rect x="34" y="54" width="112" height="76" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="36" x2="90" y2="148" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="20" y1="92" x2="160" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterH: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<path d="M46,34 L68,34 L68,80 L112,80 L112,34 L134,34 L134,150 L112,150 L112,104 L68,104 L68,150 L46,150 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterA: {
            n: 1, desc: '1 vertical line through the apex and centre',
            body: `<polygon points="90,26 142,154 118,154 108,124 72,124 62,154 38,154" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="90,62 102,104 78,104" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            lines: `<line x1="90" y1="14" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterM: {
            n: 1, desc: '1 vertical line through the centre',
            body: `<polygon points="36,154 36,34 60,34 90,94 120,34 144,34 144,154 122,154 122,74 90,134 58,74 58,154" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterT: {
            n: 1, desc: '1 vertical line down the centre',
            body: `<polygon points="34,38 146,38 146,62 102,62 102,152 78,152 78,62 34,62" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="22" x2="90" y2="168" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          equiTri: {
            n: 3, desc: '3 lines of symmetry, one from each vertex to the midpoint of the opposite side',
            body: `<polygon points="90,32 146,130 34,130" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="146" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="158" y1="138" x2="52" y2="75" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="22" y1="138" x2="128" y2="75" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          square: {
            n: 4, desc: '4 lines of symmetry (vertical, horizontal, and both diagonals)',
            body: `<rect x="44" y="46" width="92" height="92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="28" x2="90" y2="156" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="26" y1="92" x2="154" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="32" x2="150" y2="152" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="150" y1="32" x2="30" y2="152" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          rhombus: {
            n: 2, desc: '2 lines of symmetry along its two diagonals',
            body: `<polygon points="90,26 138,92 90,158 42,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="14" x2="90" y2="170" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="26" y1="92" x2="154" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          isoTrap: {
            n: 1, desc: '1 vertical line through the midpoints of the parallel sides',
            body: `<polygon points="62,48 118,48 148,136 32,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="28" x2="90" y2="154" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          regHex: {
            n: 6, desc: '6 lines of symmetry (3 through opposite vertices and 3 through opposite edge midpoints)',
            body: `<polygon points="90,34 140,63 140,121 90,150 40,121 40,63" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="24" y1="92" x2="156" y2="92" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="30" y1="57" x2="150" y2="127" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="150" y1="57" x2="30" y2="127" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="55" y1="30" x2="125" y2="154" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="125" y1="30" x2="55" y2="154" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>`,
          },
          arrow: {
            n: 1, desc: '1 horizontal line through the tip and shaft centre',
            body: `<polygon points="28,74 96,74 96,46 152,92 96,138 96,110 28,110" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="16" y1="92" x2="164" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterX: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="44,34 68,34 90,72 112,34 136,34 104,92 136,150 112,150 90,112 68,150 44,150 76,92" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          letterI: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<polygon points="46,34 134,34 134,56 102,56 102,128 134,128 134,150 46,150 46,128 78,128 78,56 46,56" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="20" x2="90" y2="164" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="30" y1="92" x2="150" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          oval: {
            n: 2, desc: '1 vertical line and 1 horizontal line through the centre',
            body: `<ellipse cx="90" cy="92" rx="60" ry="38" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="36" x2="90" y2="148" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>
              <line x1="18" y1="92" x2="162" y2="92" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>`,
          },
          regPent: {
            n: 5, desc: '5 lines of symmetry, each from a vertex to the midpoint of the opposite side',
            body: `<polygon points="90,32 146,72 124,138 56,138 34,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`,
            lines: `<line x1="90" y1="18" x2="90" y2="152" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="156" y1="68" x2="40" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="24" y1="68" x2="140" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="132" y1="148" x2="58" y2="48" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>
              <line x1="48" y1="148" x2="122" y2="48" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>`,
          },
        };
        const sh = shapes[kind];
        const svg = `<svg viewBox="0 0 180 184" width="165" height="168" aria-label="Figure for lines of symmetry">${sh.body}</svg>`;
        const solSvg = `<svg viewBox="0 0 180 184" width="120" height="122" style="vertical-align:middle;margin-left:10px;">${sh.body}${sh.lines}</svg>`;
        return {
          promptHtml: `<p class="q-text">Draw <b>all</b> the lines of symmetry on the figure below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="font-size:13px;color:#475569;text-align:left;">(State the number and position of lines of symmetry below, then verify with the worked solution.)</p>`,
          answer: null,
          solutionHtml: `<b>Answer: ${sh.n} line${sh.n === 1 ? '' : 's'} of symmetry</b> — ${sh.desc}. ${solSvg}`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [4,3,2,5,1,0,3,2,3,1],
        [5,2,4,2,6,1,2,4,3,5],
        [7,5,6,5,8,4,5,6,7,3],
        [1,4,2,4,5,3,4,2,1,6],
        [8,6,7,8,5,8,6,4,7,5],
        [2,1,3,1,4,5,1,2,3,4],
        [6,4,5,6,3,6,5,2,4,6],
        [9,7,8,9,6,5,9,8,7,6],
        [3,5,2,5,4,1,5,3,2,5],
        [4,2,3,0,2,5,2,4,1,2],
        [7,9,8,7,6,7,8,5,9,7],
        [0,2,1,0,3,0,2,1,4,0],
        [5,7,6,8,7,4,7,5,6,7],
        [3,4,1,4,2,4,5,3,4,1],
        [8,5,6,8,7,8,5,9,6,8],
        [2,6,3,6,4,6,2,5,3,6],
      ],
      render(scores) {
        const freq = {};
        scores.forEach((s) => { freq[s] = (freq[s] || 0) + 1; });
        const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
        const mode = Number(sorted[0][0]);
        const count = sorted[0][1];
        return {
          promptHtml: `<p class="q-text">Students&rsquo; scores on a quiz are shown below.</p>
            <p class="q-text" style="text-align:center;font-size:16px;letter-spacing:0.5px;margin:14px 0;">${scores.join(',&ensp; ')}</p>
            <p class="q-text">What is the modal score?</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The score <b>${mode}</b> occurs most frequently (${count} times).`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'numbers',
      syllabusObj: [187, 189],
      variants: [
        [22, 6], [18, 7], [25, 8], [16, 9], [24, 5], [15, 8], [28, 6], [19, 7],
        [21, 9], [32, 5], [17, 8], [26, 7], [23, 6], [27, 4], [14, 9], [29, 5],
      ],
      render([mean, count]) {
        const sum = mean * count;
        return {
          promptHtml: `<p class="q-text">The mean of a set of numbers is ${mean}.</p>
            <p class="q-text">The sum of the set of numbers is ${sum}.</p>
            <p class="q-text">How many numbers are there in the set?</p>`,
          diagramHtml: '',
          answer: count,
          solutionHtml: `<b>Answer: ${count} numbers</b> — Number of values = Sum &divide; Mean = ${sum} &divide; ${mean} = <b>${count}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'minutes',
      syllabusObj: [180, 182],
      variants: [
        [['Nicolas','Devika','Indira','Lee','Keith'], [4,1,5,7,3], 5, 4],
        [['Nicolas','Devika','Indira','Lee','Keith'], [3,2,6,5,4], 4, 2],
        [['Asha','Bram','Cora','Dion','Ezra'], [5,2,4,6,3], 6, 3],
        [['Faye','Gino','Hana','Ivan','Jude'], [2,5,3,6,4], 5, 1],
        [['Kira','Liam','Maya','Noah','Omar'], [6,1,4,5,4], 3, 0],
        [['Priya','Quinn','Ravi','Sia','Toby'], [3,4,2,7,4], 8, 3],
        [['Uma','Vito','Wren','Xena','Yuri'], [4,3,5,2,6], 5, 4],
        [['Zara','Alan','Beth','Cole','Dina'], [2,6,3,5,4], 7, 1],
        [['Ella','Finn','Gina','Hugo','Iris'], [5,1,6,4,4], 6, 2],
        [['Jade','Kyle','Lina','Milo','Nora'], [4,2,3,6,5], 4, 4],
        [['Owen','Pia','Rico','Sara','Theo'], [3,5,4,6,2], 10, 2],
        [['Vera','Wade','Yara','Zane','Aida'], [6,2,5,4,3], 5, 0],
        [['Bria','Chad','Dawn','Eric','Fion'], [2,4,6,3,5], 6, 2],
        [['Gale','Hans','Ines','Joel','Kaye'], [5,3,4,7,1], 4, 3],
        [['Luka','Mona','Neil','Olga','Paul'], [3,6,2,5,4], 9, 1],
        [['Rita','Sean','Tina','Umar','Vina'], [4,5,3,6,2], 7, 3],
      ],
      render([names, blocks, unitMin, targetIdx]) {
        const totalBlocks = blocks.reduce((s, b) => s + b, 0);
        const totalMin = totalBlocks * unitMin;
        const ans = blocks[targetIdx] * unitMin;
        const maxB = Math.max(...blocks);
        const ox = 92, oy = 32, gh = 175, gw = 290;
        const bh = gh / maxB;
        let grid = '';
        for (let r = 1; r <= maxB; r++) {
          const y = oy + gh - r * bh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#999" stroke-width="0.9"/>`;
        }
        const slot = gw / 5;
        const bw = 30;
        let bars = '';
        for (let i = 0; i < 5; i++) {
          const x = ox + i * slot + (slot - bw) / 2;
          for (let b = 0; b < blocks[i]; b++) {
            const y = oy + gh - (b + 1) * bh;
            bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" fill="#c4c4c4" stroke="#111" stroke-width="1.4"/>`;
          }
          bars += `<text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${names[i]}</text>`;
        }
        const svg = `<svg viewBox="0 0 400 242" width="385" height="232" aria-label="Block graph of minutes spent playing">
          <defs>
            <marker id="bg-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Minutes Spent Playing</text>
          ${grid}${bars}
          <line x1="${ox}" y1="${oy + gh}" x2="${ox}" y2="${oy - 10}" stroke="#111" stroke-width="1.7" marker-end="url(#bg-a)"/>
          <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw + 10}" y2="${oy + gh}" stroke="#111" stroke-width="1.7" marker-end="url(#bg-a)"/>
          <text x="44" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">No. of minutes</text>
          <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Children</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The block graph below shows the number of minutes 5 children spent playing.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">The children spent a total of ${totalMin} minutes playing.</p>
            <p class="q-text" style="text-align:left;">How many minutes did ${names[targetIdx]} spend playing?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} minutes</b> — Total blocks = ${blocks.join(' + ')} = ${totalBlocks}. Each block represents ${totalMin} &divide; ${totalBlocks} = ${unitMin} minutes. ${names[targetIdx]} has ${blocks[targetIdx]} blocks = ${blocks[targetIdx]} &times; ${unitMin} = <b>${ans} minutes</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q36) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [95, 96],
      variants: [
        ['smartphone', 1200, '12 1/2', 12.5],
        ['tablet', 1600, '12 1/2', 12.5],
        ['laptop', 2400, '12 1/2', 12.5],
        ['bicycle', 800, '12 1/2', 12.5],
        ['television', 2000, '12 1/2', 12.5],
        ['speaker', 640, '12 1/2', 12.5],
        ['printer', 960, '12 1/2', 12.5],
        ['microwave', 720, '12 1/2', 12.5],
        ['camera', 1440, '12 1/2', 12.5],
        ['desk', 560, '12 1/2', 12.5],
        ['blender', 480, '12 1/2', 12.5],
        ['monitor', 1040, '12 1/2', 12.5],
        ['keyboard', 400, '15', 15],
        ['watch', 600, '15', 15],
        ['headset', 320, '12 1/2', 12.5],
        ['stove', 3200, '12 1/2', 12.5],
      ],
      render([item, price, vatLabel, vatPct], S) {
        const vat = (price * vatPct) / 100;
        const ans = price + vat;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const vatHtml = vatLabel === '12 1/2' ? `${S.mixed(12, 1, 2)}%` : `${vatLabel}%`;
        return {
          promptHtml: `<p class="q-text">The price of a ${item} is $${fmt(price)} plus VAT of ${vatHtml}.</p>
            <p class="q-text">What is the final price of the ${item}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — VAT = ${vatPct}% of $${fmt(price)} = $${fmt(vat)}. Final price = $${fmt(price)} + $${fmt(vat)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'g',
      syllabusObj: [98],
      variants: [
        ['Kamini', 10, 12, 180, 'flour', [100,100,30,180,25]],
        ['Devon', 10, 15, 160, 'flour', [90,80,40,160,20]],
        ['Tessa', 8, 12, 200, 'flour', [80,90,32,200,24]],
        ['Andre', 10, 14, 150, 'flour', [100,80,35,150,25]],
        ['Maya', 12, 18, 240, 'flour', [120,100,36,240,30]],
        ['Nolan', 10, 16, 120, 'sugar', [100,120,30,200,25]],
        ['Sasha', 8, 14, 160, 'flour', [80,100,28,160,20]],
        ['Ravi', 10, 18, 140, 'flour', [95,90,30,140,25]],
        ['Zoe', 12, 15, 180, 'sugar', [110,180,36,220,30]],
        ['Liam', 10, 13, 200, 'flour', [100,110,40,200,30]],
        ['Kira', 8, 10, 160, 'butter', [160,96,32,200,24]],
        ['Omar', 10, 15, 220, 'flour', [110,100,35,220,25]],
        ['Priya', 12, 20, 210, 'flour', [120,96,42,210,30]],
        ['Caleb', 10, 11, 190, 'flour', [100,90,30,190,25]],
        ['Gina', 8, 18, 120, 'sugar', [88,120,24,184,20]],
        ['Shane', 10, 25, 170, 'flour', [100,95,30,170,25]],
      ],
      render([name, baseCookies, wantCookies, targetAmt, targetIng, [but, sug, choc, flr, cer]]) {
        const ans = (targetAmt / baseCookies) * wantCookies;
        const pronoun = ['Kamini','Tessa','Maya','Sasha','Zoe','Kira','Priya','Gina'].includes(name) ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">A list of ingredients for ${baseCookies} cookies is shown below.</p>
            <p class="q-text" style="margin-top:8px;">Ingredients</p>
            <div style="margin:6px 0 12px 10px;line-height:1.5;font-size:14.5px;">
              ${but} g butter<br>${sug} g sugar<br>${choc} g chocolate<br>${flr} g flour<br>${cer} g cereal
            </div>
            <p class="q-text">${name} wants to make ${wantCookies} cookies. How much ${targetIng} would ${pronoun} need?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — For 1 cookie: ${targetAmt} &divide; ${baseCookies} = ${targetAmt / baseCookies} g of ${targetIng}. For ${wantCookies} cookies: ${targetAmt / baseCookies} &times; ${wantCookies} = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'unit', label: 'Unit Cost (Row 3):', prefix: '$' },
        { key: 'total', label: 'Total (Row 3):', prefix: '$' },
      ],
      syllabusObj: [18, 25],
      variants: [
        [['Cupcake',5,2], ['Currant roll',9,3], ['Doughnut',7,6]],
        [['Muffin',6,3], ['Buns',8,2], ['Patties',9,5]],
        [['Brownie',7,2], ['Scone',5,4], ['Tart',6,5]],
        [['Cookie',4,5], ['Cake slice',12,2], ['Pie',8,4]],
        [['Cupcake',6,3], ['Croissant',11,2], ['Doughnut',8,5]],
        [['Bagel',7,3], ['Roll',6,4], ['Pastry',9,4]],
        [['Muffin',8,2], ['Bread roll',5,5], ['Tart',7,6]],
        [['Biscuit',4,4], ['Currant roll',10,3], ['Doughnut',6,7]],
        [['Cupcake',5,4], ['Scone',7,3], ['Pie',11,4]],
        [['Brownie',8,3], ['Bun',6,3], ['Doughnut',5,8]],
        [['Puff',9,2], ['Muffin',7,4], ['Tart',8,5]],
        [['Cookie',3,6], ['Currant roll',8,4], ['Doughnut',7,5]],
        [['Cake slice',10,2], ['Bun',6,5], ['Patties',9,4]],
        [['Cupcake',6,4], ['Croissant',9,3], ['Doughnut',8,6]],
        [['Scone',5,3], ['Muffin',8,4], ['Pie',12,3]],
        [['Roll',4,5], ['Brownie',9,3], ['Doughnut',6,6]],
      ],
      render([[i1, u1, q1], [i2, u2, q2], [i3, u3, q3]]) {
        const t1 = u1 * q1, t2 = u2 * q2, t3 = u3 * q3;
        const grand = t1 + t2 + t3;
        const blank = `<span style="display:inline-block;width:54px;border-bottom:1.2px solid #111;">&nbsp;</span>`;
        const tbl = `<p style="text-align:center;font-weight:700;margin:4px 0 6px;">Shopping Bill</p>
          <table class="exam-table" style="width:90%;">
            <tr><th>Item</th><th>Unit Cost</th><th>Quantity</th><th>Total</th></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i1}</td><td>$${u1.toFixed(2)}</td><td>${q1}</td><td>$${t1.toFixed(2)}</td></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i2}</td><td>$${u2.toFixed(2)}</td><td>${q2}</td><td>$${t2.toFixed(2)}</td></tr>
            <tr><td style="text-align:left;padding-left:12px;">${i3}</td><td>$ ${blank}</td><td>${q3}</td><td>$ ${blank}</td></tr>
            <tr><td colspan="3" style="text-align:left;padding-left:12px;font-weight:700;">Total</td><td style="font-weight:700;">$${grand.toFixed(2)}</td></tr>
          </table>`;
        return {
          promptHtml: `<p class="q-text">Complete the shopping bill shown below.</p>`,
          diagramHtml: tbl,
          answer: { unit: u3, total: t3 },
          solutionHtml: `<b>Answer: Unit Cost = $${u3.toFixed(2)}, Total = $${t3.toFixed(2)}</b> — ${i3} total = $${grand.toFixed(2)} &minus; ($${t1.toFixed(2)} + $${t2.toFixed(2)}) = $${t3.toFixed(2)}. Unit cost = $${t3.toFixed(2)} &divide; ${q3} = <b>$${u3.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        ['Gale', 200, 160, 5, 3, 700],
        ['Marcus', 200, 150, 5, 4, 600],
        ['Sonia', 150, 120, 5, 3, 550],
        ['Derek', 250, 180, 10, 5, 650],
        ['Nadia', 100, 90, 5, 4, 450],
        ['Kyle', 200, 140, 10, 6, 800],
        ['Tessa', 300, 210, 5, 3, 750],
        ['Rohan', 200, 175, 5, 2, 650],
        ['Mila', 150, 130, 10, 7, 550],
        ['Andre', 250, 200, 5, 3, 600],
        ['Zara', 100, 85, 5, 3, 500],
        ['Liam', 200, 165, 10, 5, 900],
        ['Priya', 300, 220, 10, 6, 700],
        ['Owen', 150, 115, 5, 4, 450],
        ['Kira', 200, 180, 5, 3, 850],
        ['Caleb', 250, 190, 5, 4, 550],
      ],
      render([name, baseQty, baseCost, setSize, setCost, totalQty]) {
        const extra = totalQty - baseQty;
        const sets = extra / setSize;
        const extraCost = sets * setCost;
        const ans = baseCost + extraCost;
        const pronoun = ['Gale','Sonia','Nadia','Tessa','Mila','Zara','Priya','Kira'].includes(name) ? 'she' : 'he';
        const tbl = `<table class="exam-table" style="width:74%;">
          <tr><th>No. of Postcards</th><th>Cost</th></tr>
          <tr><td style="text-align:left;padding-left:12px;">First ${baseQty}</td><td>$${baseCost.toFixed(2)}</td></tr>
          <tr><td style="text-align:left;padding-left:12px;">Every additional set of ${setSize}</td><td>$${setCost.toFixed(2)}</td></tr>
        </table>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the cost of printing postcards at a printery.</p>`,
          diagramHtml: `${tbl}<p class="q-text" style="text-align:left;margin-top:10px;">${name} printed ${totalQty} postcards. How much did ${pronoun} pay?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Additional postcards = ${totalQty} &minus; ${baseQty} = ${extra}. Number of sets of ${setSize} = ${extra} &divide; ${setSize} = ${sets}. Extra cost = ${sets} &times; $${setCost.toFixed(2)} = $${extraCost.toFixed(2)}. Total = $${baseCost.toFixed(2)} + $${extraCost.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'balloons',
      syllabusObj: [23, 29],
      variants: [
        ['Nick', 4, 108, 14], // 432 % 14 = 12 -> need 2
        ['Sara', 5, 95, 12],  // 475 % 12 = 7 -> need 5
        ['Devon', 3, 115, 16], // 345 % 16 = 9 -> need 7
        ['Kira', 6, 84, 15],  // 504 % 15 = 9 -> need 6
        ['Tariq', 4, 124, 18], // 496 % 18 = 10 -> need 8
        ['Maya', 5, 112, 15], // 560 % 15 = 5 -> need 10
        ['Liam', 3, 130, 12], // 390 % 12 = 6 -> need 6
        ['Zoe', 4, 98, 15],   // 392 % 15 = 2 -> need 13
        ['Ravi', 6, 78, 16],  // 468 % 16 = 4 -> need 12
        ['Asha', 5, 104, 14], // 520 % 14 = 2 -> need 12
        ['Omar', 4, 116, 15], // 464 % 15 = 14 -> need 1
        ['Leah', 3, 145, 18], // 435 % 18 = 3 -> need 15
        ['Cole', 5, 86, 16],  // 430 % 16 = 14 -> need 2
        ['Nia', 6, 92, 14],   // 552 % 14 = 6 -> need 8
        ['Jude', 4, 125, 12], // 500 % 12 = 8 -> need 4
        ['Mila', 5, 94, 18],  // 470 % 18 = 2 -> need 16
      ],
      render([name, boxes, perBox, perBag]) {
        const total = boxes * perBox;
        const fullBags = Math.floor(total / perBag);
        const rem = total % perBag;
        const ans = perBag - rem;
        const pronoun = ['Sara','Kira','Maya','Zoe','Asha','Leah','Nia','Mila'].includes(name) ? 'she' : 'he';
        const capPro = pronoun === 'she' ? 'She' : 'He';
        return {
          promptHtml: `<p class="q-text">${name} has ${boxes} boxes of balloons. Each box contains ${perBox} balloons. ${name} packs the balloons into party bags. ${capPro} packs ${perBag} balloons into each party bag.</p>
            <p class="q-text">How many <b>more</b> balloons would ${pronoun} need to fill the last party bag?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} balloons</b> — Total balloons = ${boxes} &times; ${perBox} = ${total}. Dividing: ${total} &divide; ${perBag} = ${fullBags} full bags with <b>${rem}</b> balloons left over. To fill the last bag of ${perBag}: ${perBag} &minus; ${rem} = <b>${ans} more balloons</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'dots', label: 'Number of dots in the 5th element:', unit: 'dots' },
        { key: 'desc', label: 'Describe the pattern (self-checked):' },
      ],
      syllabusObj: [39, 120],
      variants: [
        [6, 7, -1, -1], // 1st: 6x7=42, 2nd: 5x6=30, 3rd: 4x5=20, 4th: 3x4=12, 5th: 2x3=6, 6th: 1x2=2 (ORIG!)
        [7, 6, -1, -1], // 42, 30, 20, 12, 6, 2 (wider orientation)
        [6, 6, -1, -1], // 36, 25, 16, 9, 4, 1 (square numbers decreasing)
        [7, 7, -1, -1], // 49, 36, 25, 16, 9, 4
        [6, 8, -1, -1], // 48, 35, 24, 15, 8, 3
        [8, 6, -1, -1], // 48, 35, 24, 15, 8, 3 (wide)
        [7, 8, -1, -1], // 56, 42, 30, 20, 12, 6
        [1, 2, 1, 1],   // increasing: 1x2=2, 2x3=6, 3x4=12, 4x5=20, 5x6=30, 6x7=42
        [1, 1, 1, 1],   // increasing squares: 1, 4, 9, 16, 25, 36
        [2, 2, 1, 1],   // 4, 9, 16, 25, 36, 49
        [1, 3, 1, 1],   // 3, 8, 15, 24, 35, 48
        [2, 3, 1, 1],   // 6, 12, 20, 30, 42, 56
        [6, 9, -1, -1], // 54, 40, 28, 18, 10, 4
        [8, 7, -1, -1], // 56, 42, 30, 20, 12, 6
        [7, 9, -1, -1], // 63, 48, 35, 24, 15, 8
        [2, 4, 1, 1],   // 8, 15, 24, 35, 48, 63
      ],
      render([c0, r0, dc, dr]) {
        const dims = [0, 1, 2, 3, 4, 5].map((i) => [c0 + i * dc, r0 + i * dr]);
        const counts = dims.map(([c, r]) => c * r);
        const [c5, r5] = dims[4];
        const ansDots = counts[4];
        const sp = 10, baseY = 102;
        let xCur = 18;
        let els = '';
        const ords = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
        for (let i = 0; i < 6; i++) {
          const [cols, rows] = dims[i];
          const w = Math.max(cols, 2) * sp;
          if (i !== 4) {
            for (let r = 0; r < rows; r++) {
              for (let c = 0; c < cols; c++) {
                els += `<circle cx="${xCur + c * sp}" cy="${baseY - r * sp}" r="2.7" fill="#111"/>`;
              }
            }
          }
          const cxLbl = xCur + ((cols - 1) * sp) / 2;
          els += `<text x="${cxLbl.toFixed(1)}" y="${baseY + 26}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${ords[i]}</text>`;
          xCur += w + 24;
        }
        const svg = `<svg viewBox="0 0 ${Math.max(460, xCur)} 148" width="445" height="142" aria-label="Dot array pattern with 5th element missing">
          ${els}
          <text x="${Math.max(460, xCur) / 2}" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Elements</text>
        </svg>`;
        let solDotsSvg = `<svg viewBox="0 0 ${c5 * 12 + 12} ${r5 * 12 + 12}" width="${c5 * 12 + 12}" height="${r5 * 12 + 12}" style="vertical-align:middle;margin-left:8px;">`;
        for (let r = 0; r < r5; r++) {
          for (let c = 0; c < c5; c++) {
            solDotsSvg += `<circle cx="${8 + c * 12}" cy="${8 + r * 12}" r="3" fill="#1d4ed8"/>`;
          }
        }
        solDotsSvg += `</svg>`;
        const dirWord = dc < 0 ? 'decreases by 1 column and 1 row' : 'increases by 1 column and 1 row';
        return {
          promptHtml: `<p class="q-text">A number pattern is shown below. The 5th element is not shown.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Draw the 5th element and describe the pattern.</p>`,
          answer: { dots: ansDots, desc: null },
          solutionHtml: `<b>Answer: ${ansDots} dots (${c5} columns &times; ${r5} rows)</b> — Each consecutive element ${dirWord} (counts: ${counts.join(', ')}). The 5th element is a ${c5} &times; ${r5} grid of <b>${ansDots} dots</b>: ${solDotsSvg}`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [99, 25],
      variants: [
        ['table', 'chair', 'chairs', 4, 3, 280],
        ['table', 'chair', 'chairs', 5, 3, 360],
        ['table', 'chair', 'chairs', 4, 4, 320],
        ['desk', 'stool', 'stools', 3, 4, 350],
        ['sofa', 'cushion', 'cushions', 5, 4, 540],
        ['table', 'chair', 'chairs', 6, 3, 450],
        ['jacket', 'shirt', 'shirts', 3, 2, 250],
        ['bed', 'pillow', 'pillows', 4, 5, 450],
        ['coat', 'hat', 'hats', 5, 2, 210],
        ['table', 'chair', 'chairs', 4, 5, 540],
        ['shelf', 'box', 'boxes', 6, 4, 300],
        ['bag', 'wallet', 'wallets', 3, 3, 240],
        ['table', 'chair', 'chairs', 5, 4, 495],
        ['lamp', 'bulb', 'bulbs', 4, 3, 175],
        ['table', 'bench', 'benches', 3, 2, 400],
        ['desk', 'chair', 'chairs', 5, 3, 440],
      ],
      render([big, small, smallPl, nSmall, mult, total]) {
        const units = mult + nSmall;
        const oneSmall = total / units;
        const ans = oneSmall * mult;
        return {
          promptHtml: `<p class="q-text">The cost of 1 ${big} and ${nSmall} ${smallPl} is $${total.toFixed(2)}.</p>
            <p class="q-text">The cost of 1 ${big} is ${mult} times the cost of 1 ${small}.</p>
            <p class="q-text">Calculate the cost of 1 ${big}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — 1 ${big} = ${mult} ${smallPl}, so total cost = ${mult} + ${nSmall} = ${units} equal parts = $${total.toFixed(2)}. Cost of 1 ${small} = $${total.toFixed(2)} &divide; ${units} = $${oneSmall.toFixed(2)}. Cost of 1 ${big} = ${mult} &times; $${oneSmall.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Top circle (A):' },
        { key: 'b', label: 'Bottom-left circle (B):' },
        { key: 'c', label: 'Bottom-middle circle (C):' },
        { key: 'd', label: 'Bottom-right circle (D):' },
      ],
      syllabusObj: [82, 86],
      variants: [
        // [sideSum, mL, mR, topA, botLeftB, botMidC, botRightD] — all 6 circles distinct tenths!
        [1.2, 0.7, 0.5, 0.3, 0.2, 0.6, 0.4], // ORIG!
        [1.5, 0.8, 0.6, 0.4, 0.3, 0.7, 0.5],
        [1.8, 0.9, 0.7, 0.5, 0.4, 0.8, 0.6],
        [1.4, 0.9, 0.6, 0.3, 0.2, 0.7, 0.5],
        [1.6, 0.9, 0.7, 0.4, 0.3, 0.8, 0.5],
        [1.5, 0.9, 0.7, 0.2, 0.4, 0.5, 0.6],
        [1.7, 0.9, 0.8, 0.5, 0.3, 1.0, 0.4],
        [1.8, 1.0, 0.8, 0.3, 0.5, 0.6, 0.7],
        [2.0, 1.1, 0.9, 0.5, 0.4, 1.0, 0.6],
        [1.7, 1.0, 0.8, 0.3, 0.4, 0.7, 0.6],
        [1.9, 1.1, 0.8, 0.5, 0.3, 1.0, 0.6],
        [2.1, 1.2, 0.9, 0.5, 0.4, 1.0, 0.7],
        [1.6, 1.1, 0.8, 0.2, 0.3, 0.7, 0.6],
        [2.2, 1.3, 1.0, 0.5, 0.4, 1.1, 0.7],
        [2.4, 1.4, 1.0, 0.6, 0.4, 1.2, 0.8],
        [2.3, 1.3, 1.0, 0.6, 0.4, 1.2, 0.7],
      ],
      render([S, mL, mR, a, b, c, d]) {
        const choices = [a, b, c, d].sort((x, y) => x - y);
        const sumChoices = Number((a + b + c + d).toFixed(1));
        const svg = `<svg viewBox="0 0 280 226" width="260" height="210" aria-label="Number triangle with circles">
          <polygon points="140,34 46,192 234,192" fill="none" stroke="#111" stroke-width="1.5"/>
          <circle cx="140" cy="34" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="140" y="39" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">A</text>
          <circle cx="93" cy="113" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="93" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${mL.toFixed(1)}</text>
          <circle cx="187" cy="113" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="187" y="118" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${mR.toFixed(1)}</text>
          <circle cx="46" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="46" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">B</text>
          <circle cx="140" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="140" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">C</text>
          <circle cx="234" cy="192" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="234" y="197" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-weight="700">D</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows a triangle. On each side of the triangle there are 3 circles. The sum of the numbers on each side is ${S.toFixed(1)}.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Use the decimals below to complete the triangle.</p>
            <div style="display:flex;justify-content:space-around;max-width:340px;margin:10px auto 4px;font-size:15px;font-weight:700;">
              ${choices.map((x) => `<span>${x.toFixed(1)}</span>`).join('')}
            </div>`,
          answer: { a, b, c, d },
          solutionHtml: `<b>Answer: A = ${a.toFixed(1)}, B = ${b.toFixed(1)}, C = ${c.toFixed(1)}, D = ${d.toFixed(1)}</b> — Sum of the 4 decimals = ${sumChoices.toFixed(1)}. Since the bottom row (B + C + D) = ${S.toFixed(1)}, top circle A = ${sumChoices.toFixed(1)} &minus; ${S.toFixed(1)} = <b>${a.toFixed(1)}</b>. Then B = ${S.toFixed(1)} &minus; ${mL.toFixed(1)} &minus; ${a.toFixed(1)} = <b>${b.toFixed(1)}</b>, D = ${S.toFixed(1)} &minus; ${mR.toFixed(1)} &minus; ${a.toFixed(1)} = <b>${d.toFixed(1)}</b>, and C = ${S.toFixed(1)} &minus; ${b.toFixed(1)} &minus; ${d.toFixed(1)} = <b>${c.toFixed(1)}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [170, 175],
      variants: [
        ['Aliya', 'mall', 3, 5, 25],
        ['Marcus', 'library', 4, 10, 35],
        ['Sasha', 'cinema', 2, 15, 40],
        ['Devon', 'park', 5, 5, 30],
        ['Nadia', 'market', 9, 20, 45],
        ['Kyle', 'stadium', 6, 10, 25],
        ['Maya', 'museum', 10, 15, 35],
        ['Ravi', 'beach', 1, 5, 20],
        ['Kira', 'zoo', 11, 10, 40],
        ['Liam', 'school', 8, 20, 35],
        ['Zara', 'clinic', 3, 15, 45],
        ['Omar', 'gym', 7, 5, 35],
        ['Tessa', 'bakery', 4, 25, 40],
        ['Andre', 'station', 12, 10, 30],
        ['Priya', 'mall', 5, 15, 50],
        ['Caleb', 'arena', 6, 20, 45],
      ],
      render([name, place, arrH, arrM, dur], S) {
        let tot = arrH * 60 + arrM - dur;
        if (tot < 60) tot += 12 * 60;
        const depH = Math.floor(tot / 60);
        const depM = tot % 60;
        const depStr = `${depH}:${String(depM).padStart(2, '0')}`;
        const arrStr = `${arrH}:${String(arrM).padStart(2, '0')}`;
        const pronoun = ['Aliya','Sasha','Nadia','Maya','Kira','Zara','Tessa','Priya'].includes(name) ? 'Her' : 'His';
        return {
          promptHtml: `<p class="q-text">The clock below shows the time ${name} arrived at the ${place}. ${pronoun} journey from home to the ${place} took ${dur} minutes.</p>`,
          diagramHtml: `${S.analogClock(arrH, arrM)}<p class="q-text" style="text-align:left;margin-top:8px;">At what time did ${name} leave home?</p>`,
          answer: [depStr, depStr.replace(':', '.'), `${depH} ${String(depM).padStart(2, '0')}`],
          solutionHtml: `<b>Answer: ${depStr}</b> — The clock shows ${arrStr}. Subtracting ${dur} minutes from ${arrStr} gives <b>${depStr}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 43],
      variants: [
        [130, 40], [150, 30], [110, 20], [140, 24], [120, 36], [160, 44], [100, 18], [170, 50],
        [124, 28], [146, 34], [116, 22], [136, 42], [154, 26], [108, 32], [164, 38], [142, 48],
      ],
      render([totalLen, overlap]) {
        const ans = (totalLen + overlap) / 2;
        const svg = `<svg viewBox="0 0 430 104" width="415" height="100" aria-label="Two overlapping pieces of cardboard">
          <defs>
            <marker id="ol-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ol-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="18" y1="16" x2="412" y2="16" stroke="#111" stroke-width="1.15" marker-start="url(#ol-s)" marker-end="url(#ol-e)"/>
          <rect x="180" y="6" width="70" height="18" fill="#fff"/>
          <text x="215" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${totalLen} cm</text>
          <rect x="18" y="30" width="234" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <rect x="178" y="26" width="234" height="46" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
          <text x="98" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Card A</text>
          <text x="295" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Card B</text>
          <line x1="178" y1="86" x2="252" y2="86" stroke="#111" stroke-width="1.15" marker-start="url(#ol-s)" marker-end="url(#ol-e)"/>
          <text x="215" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${overlap} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Two identical pieces of cardboard were stuck together as shown below. The length of the overlapping portion is ${overlap} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">What was the length of <b>each</b> piece of cardboard before they were stuck together?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Combined length of both pieces before overlapping = ${totalLen} + ${overlap} = ${totalLen + overlap} cm. Since the two pieces are identical, each piece = ${totalLen + overlap} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 3, answerType: 'number', unit: 'm',
      syllabusObj: [142, 143],
      variants: [
        ['Mr. Dawson', 100, 60, 65, 40],
        ['Mrs. Singh', 80, 50, 50, 35],
        ['Mr. Ali', 90, 55, 60, 30],
        ['Ms. Grant', 120, 70, 75, 45],
        ['Mr. Charles', 85, 45, 55, 30],
        ['Mrs. Peters', 110, 65, 70, 40],
        ['Mr. Khan', 75, 50, 45, 35],
        ['Ms. Joseph', 95, 60, 60, 35],
        ['Mr. Thomas', 105, 55, 65, 35],
        ['Mrs. Baptiste', 130, 80, 85, 50],
        ['Mr. Ramkissoon', 70, 45, 40, 25],
        ['Ms. Henry', 88, 52, 56, 36],
        ['Mr. Gomez', 115, 75, 70, 45],
        ['Mrs. Clarke', 92, 58, 58, 38],
        ['Mr. Noel', 108, 64, 68, 42],
        ['Ms. Francis', 84, 54, 52, 34],
      ],
      render([owner, totalW, leftH, rightW, rightH]) {
        const outerPerim = 2 * (totalW + leftH);
        const ans = outerPerim + rightH;
        const leftW = totalW - rightW;
        const stepH = leftH - rightH;
        const svg = `<svg viewBox="0 0 385 198" width="365" height="188" aria-label="Two rectangular gardens">
          <defs>
            <marker id="g-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="g-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="62,22 156,22 156,64 330,64 330,164 62,164" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="156" y1="64" x2="156" y2="164" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/>
          <text x="109" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Garden</text>
          <text x="109" y="109" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">1</text>
          <text x="243" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Garden</text>
          <text x="243" y="125" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">2</text>
          <line x1="50" y1="24" x2="50" y2="162" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="44" y="98" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${leftH} m</text>
          <line x1="160" y1="54" x2="328" y2="54" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="244" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightW} m</text>
          <line x1="340" y1="66" x2="340" y2="162" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="346" y="118" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightH} m</text>
          <line x1="64" y1="176" x2="328" y2="176" stroke="#111" stroke-width="1.1" marker-start="url(#g-s)" marker-end="url(#g-e)"/>
          <text x="196" y="192" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${totalW} m</text>
        </svg>`;
        const pron = owner.startsWith('Mrs.') || owner.startsWith('Ms.') ? 'her' : 'his';
        const subPron = pron === 'her' ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">${owner}&rsquo;s land is divided into 2 rectangular gardens as shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${owner} wants to build a fence around ${pron} entire land and between Garden 1 and Garden 2.</p>
            <p class="q-text" style="text-align:left;">How many metres of fence will ${subPron} need?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Outer perimeter = ${leftH} + ${leftW} + ${stepH} + ${rightW} + ${rightH} + ${totalW} = ${outerPerim} m. Fence between Garden 1 and Garden 2 = ${rightH} m. Total fence = ${outerPerim} + ${rightH} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', unit: 'cm',
      syllabusObj: [160, 162],
      variants: [
        [8, 16, 8],   // 512 / 128 = 4 (ORIG!)
        [6, 12, 6],   // 216 / 72 = 3
        [10, 20, 10], // 1000 / 200 = 5
        [12, 16, 12], // 1728 / 192 = 9
        [6, 9, 8],    // 216 / 72 = 3
        [8, 32, 8],   // 512 / 256 = 2
        [10, 25, 8],  // 1000 / 200 = 5
        [12, 18, 8],  // 1728 / 144 = 12
        [6, 18, 6],   // 216 / 108 = 2
        [9, 27, 9],   // 729 / 243 = 3
        [8, 16, 4],   // 512 / 64 = 8
        [12, 24, 12], // 1728 / 288 = 6
        [10, 20, 5],  // 1000 / 100 = 10
        [12, 36, 8],  // 1728 / 288 = 6
        [15, 25, 15], // 3375 / 375 = 9
        [12, 18, 12], // 1728 / 216 = 8
      ],
      render([sideA, lenB, widB]) {
        const vol = sideA * sideA * sideA;
        const baseB = lenB * widB;
        const ans = vol / baseB;
        const svg = `<svg viewBox="0 0 420 146" width="400" height="140" aria-label="Cube Container A and Cuboid Container B">
          <defs>
            <marker id="v-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="v-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <!-- Container A (Cube) -->
          <rect x="36" y="42" width="64" height="64" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="36,42 62,16 126,16 100,42" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="100,42 126,16 126,80 100,106" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="62" y1="16" x2="62" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="36" y1="106" x2="62" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="62" y1="80" x2="126" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="106" y1="112" x2="132" y2="86" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="128" y="108" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideA} cm</text>
          <text x="72" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <!-- Container B (Cuboid) -->
          <rect x="208" y="72" width="128" height="34" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="208,72 234,46 362,46 336,72" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="336,72 362,46 362,80 336,106" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="234" y1="46" x2="234" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="208" y1="106" x2="234" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="234" y1="80" x2="362" y2="80" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="210" y1="116" x2="334" y2="116" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="272" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lenB} cm</text>
          <line x1="342" y1="112" x2="368" y2="86" stroke="#111" stroke-width="1.1" marker-start="url(#v-s)" marker-end="url(#v-e)"/>
          <text x="364" y="108" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${widB} cm</text>
          <text x="272" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Two containers, A and B, are shown below. Container A is a cube and Container B is a cuboid.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Container A is completely filled with water and Container B is empty.</p>
            <p class="q-text" style="text-align:left;">The water from Container A is poured into Container B.</p>
            <p class="q-text" style="text-align:left;">What is the height of the water in Container B?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Volume of water in A = ${sideA} &times; ${sideA} &times; ${sideA} = ${vol} cm&sup3;. Base area of B = ${lenB} &times; ${widB} = ${baseB} cm&sup2;. Height of water = ${vol} &divide; ${baseB} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 128],
      variants: [
        // [A, B, C, D, E] on 16x10 grid — AB, BC, CD drawn; E completes 5-sided shape with 3 right angles (B, C, E)
        [[8,2],[12,2],[12,8],[8,8],[5,5]],   // ORIG!
        [[7,2],[12,2],[12,8],[7,8],[4,5]],
        [[9,2],[13,2],[13,8],[9,8],[6,5]],
        [[8,3],[13,3],[13,7],[8,7],[6,5]],
        [[7,1],[11,1],[11,9],[7,9],[3,5]],
        [[8,2],[4,2],[4,8],[8,8],[11,5]],    // mirrored pointing right
        [[9,2],[4,2],[4,8],[9,8],[12,5]],
        [[7,3],[3,3],[3,7],[7,7],[9,5]],
        [[9,1],[5,1],[5,9],[9,9],[13,5]],
        [[5,5],[5,8],[11,8],[11,5],[8,2]],   // house pointing up
        [[4,5],[4,9],[12,9],[12,5],[8,1]],
        [[6,5],[6,8],[10,8],[10,5],[8,3]],
        [[5,5],[5,2],[11,2],[11,5],[8,8]],   // house pointing down
        [[4,5],[4,1],[12,1],[12,5],[8,9]],
        [[6,5],[6,2],[10,2],[10,5],[8,7]],
        [[10,2],[14,2],[14,8],[10,8],[7,5]],
      ],
      render([A, B, C, D, E]) {
        const cols = 16, rows = 10, cell = 24, ox = 12, oy = 12;
        const pt = ([c, r]) => `${ox + c * cell},${oy + r * cell}`;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#64748b" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#64748b" stroke-width="0.8"/>`;
        const lbls = [['A', A, -10], ['B', B, -8], ['C', C, 14], ['D', D, 14]].map(([t, [c, r], dy]) =>
          `<text x="${ox + c * cell}" y="${oy + r * cell + dy}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${t}</text>`
        ).join('');
        const given = `<polyline points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)}" fill="none" stroke="#111" stroke-width="2.6" stroke-linejoin="miter"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="396" height="252" aria-label="Incomplete five-sided shape ABCDE on grid">
          ${grid}${given}${lbls}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="260" height="166" style="display:block;margin-top:6px;">
          ${grid}
          <polygon points="${pt(A)} ${pt(B)} ${pt(C)} ${pt(D)} ${pt(E)}" fill="rgba(59,130,246,0.14)" stroke="none"/>
          ${given}
          <polyline points="${pt(A)} ${pt(E)} ${pt(D)}" fill="none" stroke="#dc2626" stroke-width="2.6"/>
          <circle cx="${ox + E[0] * cell}" cy="${oy + E[1] * cell}" r="3.5" fill="#dc2626"/>
          <text x="${ox + E[0] * cell}" y="${oy + E[1] * cell - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" fill="#dc2626">E</text>
          ${lbls}
        </svg>`;
        const dx = Math.abs(E[0] - (A[0] + D[0]) / 2), dy = Math.abs(E[1] - (A[1] + D[1]) / 2);
        const dist = Math.max(dx, dy);
        return {
          promptHtml: `<p class="q-text">An incomplete five-sided shape, ABCDE, is shown on the grid below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">Three sides of the shape are shown. The completed shape must have 3 right angles.</p>
            <p class="q-text" style="text-align:left;">Complete the shape.</p>`,
          answer: null,
          solutionHtml: `<b>Answer: Place vertex E ${dist} grid units outward from the midpoint of AD (forming a 90&deg; angle at E)</b> — Angles B and C are already right angles. Placing E at (${E[0]}, ${E[1]}) forms a 45&deg;&ndash;45&deg;&ndash;90&deg; triangle on AD so that &angle;AED = 90&deg;, giving 5 sides and 3 right angles (&angle;B, &angle;C, &angle;E). ${solSvg}`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [111, 112],
      variants: [
        ['a square', 'a rhombus', 'Both are quadrilaterals with 4 equal sides (and 2 pairs of parallel sides).', 'A square has 4 right angles (and 4 lines of symmetry), while a non-square rhombus does not have right angles (and has 2 lines of symmetry).'],
        ['a rectangle', 'a parallelogram', 'Both have 2 pairs of opposite sides that are parallel and equal in length.', 'A rectangle has 4 right angles (and 2 lines of symmetry), while a non-rectangular parallelogram has no right angles (and 0 lines of symmetry).'],
        ['a square', 'a rectangle', 'Both are quadrilaterals with 4 right angles and 2 pairs of parallel sides.', 'A square has all 4 sides equal (4 lines of symmetry), while a non-square rectangle has only opposite sides equal (2 lines of symmetry).'],
        ['a cube', 'a cuboid', 'Both have 6 flat faces, 12 edges, and 8 vertices.', 'All 6 faces of a cube are congruent squares, while a cuboid has rectangular faces that are not all squares.'],
        ['a cylinder', 'a cone', 'Both have a curved surface and a circular base.', 'A cylinder has 2 flat circular faces and 0 vertices (uniform cross-section), while a cone has 1 flat circular face and 1 vertex (apex).'],
        ['a parallelogram', 'a trapezium', 'Both are four-sided plane shapes (quadrilaterals).', 'A parallelogram has 2 pairs of parallel sides, while a trapezium has only 1 pair of parallel sides.'],
        ['an equilateral triangle', 'an isosceles triangle', 'Both are triangles whose interior angles add up to 180° and have at least 2 equal sides.', 'An equilateral triangle has 3 equal sides (3 equal 60° angles, 3 lines of symmetry), while a non-equilateral isosceles triangle has only 2 equal sides (1 line of symmetry).'],
        ['a triangular prism', 'a triangular-based pyramid', 'Both are 3D solids made entirely of flat faces including triangular faces.', 'A triangular prism has 5 faces (3 rectangular, 2 triangular) and a uniform cross-section, while a triangular-based pyramid has 4 triangular faces meeting at an apex.'],
        ['a square-based pyramid', 'a cube', 'Both are 3D solids with a square base and straight edges.', 'A cube has 6 square faces and 12 edges, while a square-based pyramid has 5 faces (1 square, 4 triangular) and 8 edges.'],
        ['a rhombus', 'a kite', 'Both are quadrilaterals whose diagonals intersect at right angles (90°).', 'A rhombus has all 4 sides equal and 2 pairs of parallel sides, while a kite has 2 pairs of adjacent equal sides and no parallel sides (in general).'],
        ['a regular pentagon', 'a regular hexagon', 'Both are regular polygons with all sides and interior angles equal.', 'A regular pentagon has 5 sides (5 lines of symmetry), while a regular hexagon has 6 sides (6 lines of symmetry).'],
        ['a scalene triangle', 'a right-angled triangle', 'Both are 3-sided polygons (triangles).', 'A right-angled triangle must contain one 90° angle (and may be isosceles), while a scalene triangle has all 3 sides and all 3 angles unequal.'],
        ['a rectangle', 'a rhombus', 'Both are parallelograms (2 pairs of parallel sides, opposite sides equal, 2 lines of symmetry).', 'A rectangle has 4 right angles, while a rhombus has 4 equal sides.'],
        ['a cylinder', 'a sphere', 'Both are 3D solids that have a curved surface and can roll.', 'A cylinder has 2 flat circular faces and 2 curved edges, while a sphere has 0 flat faces and 0 edges.'],
        ['a square', 'a trapezium', 'Both are quadrilaterals with at least 1 pair of parallel sides.', 'A square has 2 pairs of parallel sides, 4 equal sides, and 4 right angles, while a trapezium has only 1 pair of parallel sides.'],
        ['a cuboid', 'a triangular prism', 'Both are prisms with a uniform cross-section and rectangular lateral faces.', 'A cuboid has 6 faces, 12 edges, and 8 vertices, while a triangular prism has 5 faces, 9 edges, and 6 vertices.'],
      ],
      render([s1, s2, sim, diff]) {
        const tbl = `<table class="exam-table" style="width:94%;">
          <tr><th style="width:50%;">Similarity</th><th style="width:50%;">Difference</th></tr>
          <tr><td style="height:68px;color:#94a3b8;font-size:13px;">(Write similarity below)</td><td style="height:68px;color:#94a3b8;font-size:13px;">(Write difference below)</td></tr>
        </table>`;
        return {
          promptHtml: `<p class="q-text">State one similarity and one difference between ${s1} and ${s2}.</p>`,
          diagramHtml: tbl,
          answer: null,
          solutionHtml: `<b>Similarity:</b> ${sim}<br><b>Difference:</b> ${diff}`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'number', unit: 'books',
      syllabusObj: [180, 182],
      variants: [
        [['Amani','Zarah','Ibby'], [7,4,6], 5],   // diff=3 -> 15 more -> Ibby=30 (ORIG!)
        [['Devon','Maya','Liam'], [8,5,7], 4],    // diff=3 -> 12 more -> 28
        [['Sasha','Ravi','Nia'], [6,2,5], 6],     // diff=4 -> 24 more -> 30
        [['Tariq','Zoe','Omar'], [9,4,7], 3],     // diff=5 -> 15 more -> 21
        [['Kira','Jude','Faye'], [7,3,5], 5],     // diff=4 -> 20 more -> 25
        [['Priya','Cole','Mila'], [8,3,6], 4],    // diff=5 -> 20 more -> 24
        [['Andre','Leah','Gina'], [6,3,8], 6],    // diff=3 -> 18 more -> 48
        [['Nolan','Tessa','Rico'], [9,5,6], 7],   // diff=4 -> 28 more -> 42
        [['Asha','Caleb','Sia'], [7,2,6], 4],     // diff=5 -> 20 more -> 24
        [['Bria','Owen','Kaye'], [8,4,7], 5],     // diff=4 -> 20 more -> 35
        [['Dion','Ines','Luka'], [6,4,9], 8],     // diff=2 -> 16 more -> 72
        [['Ella','Finn','Hugo'], [9,6,5], 6],     // diff=3 -> 18 more -> 30
        [['Jade','Kyle','Lina'], [7,4,8], 4],     // diff=3 -> 12 more -> 32
        [['Mona','Neil','Pia'], [8,5,4], 7],      // diff=3 -> 21 more -> 28
        [['Sara','Theo','Vera'], [6,2,7], 5],     // diff=4 -> 20 more -> 35
        [['Wade','Yara','Zane'], [9,4,8], 6],     // diff=5 -> 30 more -> 48
      ],
      render([names, counts, perIcon]) {
        const diffIcons = counts[0] - counts[1];
        const diffBooks = diffIcons * perIcon;
        const ans = counts[2] * perIcon;
        const bookIcon = (x, y) => `<g transform="translate(${x},${y})">
          <polygon points="0,4 16,0 16,22 0,26" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="0,4 5,6 5,28 0,26" fill="#d1d5db" stroke="#111" stroke-width="1.1"/>
          <polygon points="5,6 19,2 19,24 5,28" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <line x1="8" y1="10" x2="16" y2="8" stroke="#111" stroke-width="0.9"/>
          <line x1="8" y1="14" x2="16" y2="12" stroke="#111" stroke-width="0.9"/>
        </g>`;
        const rowsHtml = names.map((nm, r) => {
          const y = 34 + r * 42;
          let icons = '';
          for (let i = 0; i < counts[r]; i++) icons += bookIcon(106 + i * 28, y + 7);
          return `<rect x="10" y="${y}" width="86" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <rect x="96" y="${y}" width="272" height="42" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="53" y="${y + 26}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${nm}</text>${icons}`;
        }).join('');
        const svg = `<svg viewBox="0 0 380 168" width="368" height="162" aria-label="Pictograph of storybooks owned">
          <text x="190" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Storybooks Owned by Three Students</text>
          ${rowsHtml}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pictograph below represents storybooks owned by 3 students.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">${names[0]} owns ${diffBooks} <b>more</b> books than ${names[1]}.</p>
            <p class="q-text" style="text-align:left;">How many books does ${names[2]} own?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} books</b> — ${names[0]} has ${counts[0]} &minus; ${counts[1]} = ${diffIcons} more book icons than ${names[1]}. So ${diffIcons} icons = ${diffBooks} books &rarr; 1 icon = ${diffBooks} &divide; ${diffIcons} = ${perIcon} books. ${names[2]} has ${counts[2]} icons = ${counts[2]} &times; ${perIcon} = <b>${ans} books</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [189, 99],
      variants: [
        ['Asha', 54, 12], ['Devon', 62, 14], ['Maya', 75, 10], ['Liam', 48, 16],
        ['Sasha', 81, 18], ['Tariq', 66, 8], ['Kira', 58, 20], ['Nolan', 72, 12],
        ['Zara', 65, 14], ['Ravi', 78, 16], ['Priya', 52, 10], ['Omar', 84, 12],
        ['Leah', 69, 18], ['Andre', 56, 14], ['Tessa', 74, 22], ['Caleb', 63, 16],
      ],
      render([name, mean, diff]) {
        const total = mean * 2;
        const first = (total - diff) / 2;
        const second = first + diff;
        const poss = ['Asha','Maya','Sasha','Kira','Zara','Priya','Leah','Tessa'].includes(name) ? 'Her' : 'His';
        const possLow = poss.toLowerCase();
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s mean score on 2 tests was ${mean}. ${poss} score on the first test was ${diff} less than ${possLow} score on the second test.</p>
            <p class="q-text">What was ${possLow} score on the first test?</p>`,
          diagramHtml: '',
          answer: first,
          solutionHtml: `<b>Answer: ${first}</b> — Total score for 2 tests = ${mean} &times; 2 = ${total}. Removing the difference: ${total} &minus; ${diff} = ${total - diff}. First test score = ${total - diff} &divide; 2 = <b>${first}</b> (second test = ${second}; check mean: (${first} + ${second}) &divide; 2 = ${mean}).`,
        };
      },
    },

    // ========================== SECTION 3 (Q37–Q40) ==========================
    {
      id: 'q37', number: 37, section: 3, marks: 4, answerType: 'text',
      syllabusObj: [31, 42],
      variants: [
        // [firstCard, diff, repeatedA] where diff even, firstCard < repeatedA <= firstCard + diff/2, (2*repeatedA + firstCard) % 3 !== 0
        // Guarantees 100% mathematically UNIQUE solution: {repeatedA, repeatedA, firstCard + diff}
        [15, 6, 17],  // 15, 17, 17, 21; total=70 (ORIG!)
        [12, 6, 14],  // 12, 14, 14, 18; total=58
        [14, 8, 16],  // 14, 16, 16, 22; total=68
        [10, 8, 12],  // 10, 12, 12, 18; total=52
        [18, 6, 20],  // 18, 20, 20, 24; total=82
        [16, 8, 18],  // 16, 18, 18, 24; total=76
        [11, 10, 15], // 11, 15, 15, 21; total=62
        [13, 10, 17], // 13, 17, 17, 23; total=70
        [20, 8, 22],  // 20, 22, 22, 28; total=92
        [17, 8, 21],  // 17, 21, 21, 25; total=84
        [19, 10, 23], // 19, 23, 23, 29; total=94
        [21, 6, 23],  // 21, 23, 23, 27; total=94
        [22, 8, 24],  // 22, 24, 24, 30; total=100
        [15, 10, 19], // 15, 19, 19, 25; total=78
        [24, 6, 26],  // 24, 26, 26, 30; total=106
        [25, 8, 27],  // 25, 27, 27, 33; total=112
      ],
      render([c, d, a]) {
        const b = c + d;
        const total = c + 2 * a + b;
        const remSum = 2 * a + b;
        const cardsSvg = `<svg viewBox="0 0 320 64" width="300" height="60" aria-label="Four number cards">
          <rect x="20" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="44" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${c}</text>
          <rect x="96" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="172" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <rect x="248" y="10" width="48" height="44" fill="#fff" stroke="#111" stroke-width="1.4"/>
        </svg>`;
        const perms = [
          `${a}, ${a}, ${b}`, `${a}, ${b}, ${a}`, `${b}, ${a}, ${a}`,
          `${a},${a},${b}`, `${a},${b},${a}`, `${b},${a},${a}`,
          `${a} ${a} ${b}`, `${a} ${b} ${a}`, `${b} ${a} ${a}`,
        ];
        return {
          promptHtml: `<p class="q-text">Four number cards are shown below. Three numbers are missing.</p>`,
          diagramHtml: `${cardsSvg}
            <div style="text-align:left;margin-top:8px;line-height:1.85;">
              <p class="q-text">Two of the cards have the same number.</p>
              <p class="q-text">Only one number is ${d} less than another.</p>
              <p class="q-text">All missing numbers are <b>greater</b> than ${c}.</p>
              <p class="q-text">The total of the four numbers is ${total}.</p>
              <p class="q-text">Determine the missing numbers. <span style="font-size:13px;color:#475569;">(Separate with commas, e.g. ${a}, ${a}, ${b})</span></p>
            </div>`,
          answer: perms,
          solutionHtml: `<b>Answer: ${a}, ${a}, ${b}</b> — Sum of the 3 missing numbers = ${total} &minus; ${c} = ${remSum}. Since all missing numbers are greater than ${c}, the two equal cards must be among the missing numbers (say <i>a</i>, <i>a</i>, <i>b</i>). Because only one number is ${d} less than another, ${c} is ${d} less than <i>b</i>, giving <i>b</i> = ${c} + ${d} = <b>${b}</b>. Then 2<i>a</i> = ${remSum} &minus; ${b} = ${2 * a}, so <i>a</i> = <b>${a}</b>. Check: ${c} + ${a} + ${a} + ${b} = ${total}.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 3, marks: 4, answerType: 'number', unit: 'm',
      syllabusObj: [150, 134],
      variants: [
        // [rows, cols, shadedCells, heightCm, cellWcm] -> AB = cols * cellWcm / 100 (metres)
        [2, 4, [[0,0],[0,2],[1,3]], 60, 40],   // cell=30x40=1200, shaded=3600, AB=160cm=1.6m (ORIG!)
        [2, 4, [[0,1],[1,0],[1,2]], 80, 45],   // cell=40x45=1800, shaded=5400, AB=180cm=1.8m
        [2, 5, [[0,0],[0,3],[1,1],[1,4]], 60, 30], // cell=30x30=900, shaded=3600, AB=150cm=1.5m
        [2, 4, [[0,0],[1,1],[0,3]], 50, 55],   // cell=25x55=1375, shaded=4125, AB=220cm=2.2m
        [2, 5, [[0,1],[0,4],[1,2]], 80, 36],   // cell=40x36=1440, shaded=4320, AB=180cm=1.8m
        [3, 4, [[0,0],[1,2],[2,1],[0,3]], 90, 35], // cell=30x35=1050, shaded=4200, AB=140cm=1.4m
        [2, 4, [[0,1],[0,2],[1,0],[1,3]], 70, 50], // cell=35x50=1750, shaded=7000, AB=200cm=2m
        [2, 5, [[0,0],[1,2],[0,4]], 50, 48],   // cell=25x48=1200, shaded=3600, AB=240cm=2.4m
        [3, 4, [[0,1],[1,0],[1,3],[2,2],[0,2]], 60, 45], // cell=20x45=900, shaded=4500, AB=180cm=1.8m
        [2, 4, [[0,0],[1,2],[1,3]], 90, 30],   // cell=45x30=1350, shaded=4050, AB=120cm=1.2m
        [2, 5, [[0,2],[1,0],[1,3],[0,4]], 70, 40], // cell=35x40=1400, shaded=5600, AB=200cm=2m
        [2, 4, [[0,1],[1,1],[0,3]], 100, 35],  // cell=50x35=1750, shaded=5250, AB=140cm=1.4m
        [3, 5, [[0,0],[1,2],[2,4],[0,3],[2,1]], 90, 42], // cell=30x42=1260, shaded=6300, AB=210cm=2.1m
        [2, 4, [[0,0],[0,2],[1,1]], 60, 65],   // cell=30x65=1950, shaded=5850, AB=260cm=2.6m
        [2, 5, [[0,0],[0,2],[1,1],[1,4]], 80, 50], // cell=40x50=2000, shaded=8000, AB=250cm=2.5m
        [3, 4, [[0,0],[1,1],[2,3]], 75, 48],   // cell=25x48=1200, shaded=3600, AB=192cm=1.92m
      ],
      render([rows, cols, shaded, heightCm, cellW]) {
        const cellH = heightCm / rows;
        const cellArea = cellH * cellW;
        const shadedArea = cellArea * shaded.length;
        const abCm = cols * cellW;
        const ansM = Number((abCm / 100).toFixed(2));
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const ox = 28, oy = 26, cw = Math.floor(320 / cols), ch = Math.floor(96 / rows);
        const w = cw * cols, h = ch * rows;
        const isSh = (r, c) => shaded.some(([sr, sc]) => sr === r && sc === c);
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            rects += `<rect x="${ox + c * cw}" y="${oy + r * ch}" width="${cw}" height="${ch}" fill="${isSh(r, c) ? '#52525b' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox + w + 82} ${oy + h + 24}" width="415" height="146" aria-label="Rectangle ABCD divided into smaller identical rectangles">
          <defs>
            <marker id="r38-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="r38-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="${ox}" y1="12" x2="${ox + w}" y2="12" stroke="#111" stroke-width="1.1" marker-start="url(#r38-s)" marker-end="url(#r38-e)"/>
          ${rects}
          <text x="${ox - 12}" y="${oy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="${ox + w + 6}" y="${oy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="${ox + w + 6}" y="${oy + h + 6}" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="${ox - 12}" y="${oy + h + 6}" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <line x1="${ox + w + 22}" y1="${oy + 2}" x2="${ox + w + 22}" y2="${oy + h - 2}" stroke="#111" stroke-width="1.1" marker-start="url(#r38-s)" marker-end="url(#r38-e)"/>
          <text x="${ox + w + 28}" y="${oy + h / 2 + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${heightCm} cm</text>
        </svg>`;
        const totalCells = rows * cols;
        const totalArea = totalCells * cellArea;
        return {
          promptHtml: `<p class="q-text">The rectangle, ABCD, shown below is divided into smaller identical rectangles. The area of the shaded portion is ${fmt(shadedArea)} cm&sup2;.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Calculate the length of AB, in <b>metres</b>.</p>`,
          answer: ansM,
          solutionHtml: `<b>Answer: ${ansM} m</b> — Area of 1 small rectangle = ${fmt(shadedArea)} &divide; ${shaded.length} = ${fmt(cellArea)} cm&sup2;. Total area of ABCD (${totalCells} rectangles) = ${totalCells} &times; ${fmt(cellArea)} = ${fmt(totalArea)} cm&sup2;. Length AB = ${fmt(totalArea)} &divide; ${heightCm} = ${abCm} cm = <b>${ansM} m</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 3, marks: 4, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'dots' },
        { key: 'b', label: '(b)', unit: 'cubes' },
      ],
      syllabusObj: [102, 41],
      variants: [
        ['Fidel', 6, 45],  // (a)=26, (b)=10 (42<45) (ORIG!)
        ['Marcus', 5, 37], // (a)=22, (b)=8 (34<37)
        ['Nadia', 7, 50],  // (a)=30, (b)=11 (46<50)
        ['Devon', 8, 55],  // (a)=34, (b)=13 (54<55)
        ['Sasha', 4, 40],  // (a)=18, (b)=9 (38<40)
        ['Tariq', 6, 60],  // (a)=26, (b)=14 (58<60)
        ['Maya', 5, 48],   // (a)=22, (b)=11 (46<48)
        ['Liam', 7, 65],   // (a)=30, (b)=15 (62<65)
        ['Kira', 8, 52],   // (a)=34, (b)=12 (50<52)
        ['Ravi', 4, 35],   // (a)=18, (b)=8 (34<35)
        ['Zara', 6, 56],   // (a)=26, (b)=13 (54<56)
        ['Omar', 5, 44],   // (a)=22, (b)=10 (42<44)
        ['Priya', 7, 70],  // (a)=30, (b)=16 (66<70)
        ['Andre', 8, 62],  // (a)=34, (b)=14 (58<62)
        ['Tessa', 4, 49],  // (a)=18, (b)=11 (46<49)
        ['Caleb', 6, 75],  // (a)=26, (b)=18 (74<75)
      ],
      render([name, nCubes, limit]) {
        const dotsA = 4 * nCubes + 2;
        const maxCubesB = Math.floor((limit - 1 - 2) / 4);
        const pron = ['Nadia','Sasha','Maya','Kira','Zara','Priya','Tessa'].includes(name) ? 'She' : 'He';
        const drawRow = (withDots) => {
          const s = Math.min(48, Math.floor(330 / nCubes));
          const dx = 18, dy = -16, ox = 24, oy = 30;
          let g = '';
          for (let i = 0; i < nCubes; i++) {
            const x = ox + i * s;
            g += `<polygon points="${x},${oy} ${x + dx},${oy + dy} ${x + s + dx},${oy + dy} ${x + s},${oy}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
            g += `<rect x="${x}" y="${oy}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
            if (withDots) {
              g += `<ellipse cx="${(x + s / 2 + dx / 2).toFixed(1)}" cy="${(oy + dy / 2).toFixed(1)}" rx="5.5" ry="3.2" fill="#111"/>`;
              g += `<circle cx="${(x + s / 2).toFixed(1)}" cy="${(oy + s / 2).toFixed(1)}" r="5.5" fill="#111"/>`;
            }
          }
          const rx = ox + nCubes * s;
          g += `<polygon points="${rx},${oy} ${rx + dx},${oy + dy} ${rx + dx},${oy + s + dy} ${rx},${oy + s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          if (withDots) {
            g += `<ellipse cx="${(rx + dx / 2).toFixed(1)}" cy="${(oy + s / 2 + dy / 2).toFixed(1)}" rx="3.4" ry="5.5" fill="#111"/>`;
          }
          return `<svg viewBox="0 0 ${rx + dx + 24} ${oy + s + 14}" width="375" height="92" aria-label="${nCubes} cubes stuck side by side">${g}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">${name} had ${nCubes} cubes. ${pron} placed them side by side and stuck them together as shown below.</p>`,
          diagramHtml: `${drawRow(false)}
            <p class="q-text" style="text-align:left;margin:6px 0;">${name} placed 1 black dot on each face that is not stuck together.</p>
            ${drawRow(true)}
            <div style="text-align:left;margin-top:8px;">
              <p class="q-text">(a)&ensp; What was the total number of dots placed on the ${nCubes} cubes?</p>
              <p class="q-text">(b)&ensp; What is the <b>greatest</b> number of cubes that can be stuck together so that the total number of dots is <b>less than ${limit}</b>?</p>
            </div>`,
          answer: { a: dotsA, b: maxCubesB },
          solutionHtml: `<b>Answers: (a) ${dotsA} dots &nbsp;|&nbsp; (b) ${maxCubesB} cubes</b><br>(a) Each cube has 4 exposed middle faces (front, back, top, bottom) plus the 2 end faces: (4 &times; ${nCubes}) + 2 = <b>${dotsA} dots</b>.<br>(b) We need 4<i>n</i> + 2 &lt; ${limit} &rArr; 4<i>n</i> &lt; ${limit - 2} &rArr; greatest whole number <i>n</i> = <b>${maxCubesB} cubes</b> (giving ${4 * maxCubesB + 2} dots; ${maxCubesB + 1} cubes would give ${4 * (maxCubesB + 1) + 2} dots).`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 4, answerType: 'number', unit: 'students',
      syllabusObj: [179, 189],
      variants: [
        // [classSize, meanPresent, [Mon, Tue, Wed, Thu]] -> Fri = 5*(classSize - meanPresent) - sum(Mon..Thu)
        [28, 22, [8, 2, 4, 9]],   // meanAbs=6, totAbs=30, sum4=23 -> Fri=7 (ORIG!)
        [30, 24, [7, 4, 6, 5]],   // meanAbs=6, totAbs=30, sum4=22 -> Fri=8
        [25, 20, [6, 3, 5, 7]],   // meanAbs=5, totAbs=25, sum4=21 -> Fri=4
        [32, 26, [8, 5, 4, 7]],   // meanAbs=6, totAbs=30, sum4=24 -> Fri=6
        [28, 23, [6, 4, 3, 7]],   // meanAbs=5, totAbs=25, sum4=20 -> Fri=5
        [30, 25, [4, 7, 5, 3]],   // meanAbs=5, totAbs=25, sum4=19 -> Fri=6
        [26, 21, [5, 2, 7, 6]],   // meanAbs=5, totAbs=25, sum4=20 -> Fri=5
        [32, 25, [9, 6, 8, 5]],   // meanAbs=7, totAbs=35, sum4=28 -> Fri=7
        [24, 19, [4, 6, 3, 8]],   // meanAbs=5, totAbs=25, sum4=21 -> Fri=4
        [28, 21, [10, 5, 6, 8]],  // meanAbs=7, totAbs=35, sum4=29 -> Fri=6
        [30, 23, [8, 6, 7, 5]],   // meanAbs=7, totAbs=35, sum4=26 -> Fri=9
        [26, 20, [7, 5, 4, 8]],   // meanAbs=6, totAbs=30, sum4=24 -> Fri=6
        [28, 24, [5, 2, 4, 6]],   // meanAbs=4, totAbs=20, sum4=17 -> Fri=3
        [32, 24, [10, 7, 6, 9]],  // meanAbs=8, totAbs=40, sum4=32 -> Fri=8
        [24, 18, [7, 4, 5, 6]],   // meanAbs=6, totAbs=30, sum4=22 -> Fri=8
        [30, 22, [9, 6, 8, 7]],   // meanAbs=8, totAbs=40, sum4=30 -> Fri=10
      ],
      render([classSize, meanPres, monToThu]) {
        const meanAbs = classSize - meanPres;
        const totalAbs = meanAbs * 5;
        const sum4 = monToThu.reduce((s, x) => s + x, 0);
        const friAbs = totalAbs - sum4;
        const yMax = Math.ceil(classSize / 2) * 2;
        const ox = 72, oy = 32, gw = 310, gh = 224;
        let grid = '';
        for (let v = 0; v <= yMax; v += 2) {
          const y = oy + gh - (v / yMax) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#999" stroke-width="0.8"/>`;
          grid += `<line x1="${ox - 4}" y1="${y.toFixed(1)}" x2="${ox}" y2="${y.toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
          grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
        }
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const slot = gw / 5, bw = 28;
        let bars = '';
        days.forEach((d, i) => {
          const cx = ox + i * slot + slot / 2;
          if (i < 4) {
            const h = (monToThu[i] / yMax) * gh;
            bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${(oy + gh - h).toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#111"/>`;
          }
          bars += `<text x="${cx.toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${d}</text>`;
        });
        const svg = `<svg viewBox="0 0 400 295" width="390" height="288" aria-label="Incomplete bar graph of absent students">
          <defs>
            <marker id="q40-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">No. of ABSENT Students</text>
          ${grid}${bars}
          <line x1="${ox}" y1="${oy + gh}" x2="${ox}" y2="${oy - 12}" stroke="#111" stroke-width="1.6" marker-end="url(#q40-a)"/>
          <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.6"/>
          <text x="26" y="${oy + gh / 2 - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">No. of</text>
          <text x="26" y="${oy + gh / 2 + 9}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">students</text>
          <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Days</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">There are ${classSize} students in a class. The incomplete bar graph below shows the number of students who were <b>absent</b> for 5 days.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">The mean number of students <b>present</b> for 5 days was ${meanPres}. Complete the bar graph to show the number of students who were <b>absent</b> on Friday. <span style="font-size:13px;color:#475569;">(Enter the number of students absent on Friday.)</span></p>`,
          answer: friAbs,
          solutionHtml: `<b>Answer: ${friAbs} students</b> — Mean absent per day = ${classSize} &minus; ${meanPres} = ${meanAbs} students. Total absent over 5 days = ${meanAbs} &times; 5 = ${totalAbs} students. Mon&ndash;Thu absent = ${monToThu.join(' + ')} = ${sum4}. Friday absent = ${totalAbs} &minus; ${sum4} = <b>${friAbs} students</b> (draw Friday&rsquo;s bar to height ${friAbs}).`,
        };
      },
    },
  ],
};
