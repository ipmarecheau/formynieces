/**
 * ============================================================================
 * T&T SEA 2009 Mathematics (04234011/T&T SEA 2009) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 *   - Section I:   Q1–Q20  (20 × 1 mark  = 20 marks)
 *   - Section II:  Q21–Q40 (2–3 marks ea = 50 marks)
 *   - Section III: Q41–Q46 (6 × 5 marks  = 30 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2009,
  code: '04234011/T&T SEA 2009',
  title: 'T&T SEA 2009 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [71463, 'TENS', 1],
        [48295, 'HUNDREDS', 2],
        [63518, 'THOUSANDS', 3],
        [92741, 'TENS OF THOUSANDS', 4],
        [35826, 'ONES', 0],
        [84672, 'TENS', 1],
        [59314, 'HUNDREDS', 2],
        [27953, 'THOUSANDS', 3],
        [61489, 'TENS', 1],
        [43728, 'HUNDREDS', 2],
        [89531, 'THOUSANDS', 3],
        [52864, 'TENS OF THOUSANDS', 4],
        [76349, 'TENS', 1],
        [38157, 'HUNDREDS', 2],
        [94286, 'THOUSANDS', 3],
        [65712, 'TENS', 1],
      ],
      render([num, placeName, pow10]) {
        const s = String(num);
        const fmt = s.length > 3 ? `${s.slice(0, s.length - 3)} ${s.slice(-3)}` : s;
        const ans = Math.floor(num / Math.pow(10, pow10)) % 10;
        return {
          promptHtml: `<p class="q-text">Which digit in the numeral <b>${fmt}</b> represents ${placeName}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — In <b>${fmt}</b>, the digit in the ${placeName.toLowerCase()} place is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        [1203004, 'one million two hundred and three thousand and four'],
        [1405008, 'one million four hundred and five thousand and eight'],
        [2306009, 'two million three hundred and six thousand and nine'],
        [1050012, 'one million fifty thousand and twelve'],
        [3104007, 'three million one hundred and four thousand and seven'],
        [1600025, 'one million six hundred thousand and twenty-five'],
        [2080015, 'two million eighty thousand and fifteen'],
        [1702006, 'one million seven hundred and two thousand and six'],
        [4501003, 'four million five hundred and one thousand and three'],
        [1009040, 'one million nine thousand and forty'],
        [2904002, 'two million nine hundred and four thousand and two'],
        [1308019, 'one million three hundred and eight thousand and nineteen'],
        [5200008, 'five million two hundred thousand and eight'],
        [1807030, 'one million eight hundred and seven thousand and thirty'],
        [3040006, 'three million forty thousand and six'],
        [1506001, 'one million five hundred and six thousand and one'],
      ],
      render([num, words]) {
        const fmt = num.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral for the number <b>${words}</b>.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt}</b> — Write each place-value period carefully with zero placeholders: <b>${fmt}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [568, 15], [436, 14], [625, 16], [348, 18],
        [714, 12], [529, 15], [483, 17], [654, 13],
        [376, 19], [812, 14], [495, 16], [537, 13],
        [642, 15], [389, 14], [728, 12], [465, 18],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${a} &times; ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString('en-US')}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = <b>${ans.toLocaleString('en-US')}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [2.4, 0.8], [3.6, 0.9], [4.2, 0.6], [3.5, 0.7],
        [4.8, 0.8], [5.4, 0.6], [6.3, 0.9], [3.2, 0.4],
        [4.5, 0.5], [2.8, 0.7], [5.6, 0.8], [4.9, 0.7],
        [7.2, 0.9], [2.7, 0.3], [6.4, 0.8], [3.6, 0.4],
      ],
      render([a, b]) {
        const ans = Math.round((a / b) * 1000) / 1000;
        const a10 = Math.round(a * 10), b10 = Math.round(b * 10);
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${a.toFixed(1)} &divide; ${b.toFixed(1)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10 to clear the decimal: ${a10} &divide; ${b10} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90],
      variants: [
        ['Carla', 60, 75, 'Mathematics'],
        ['Devon', 36, 45, 'Mathematics'],
        ['Asha', 42, 60, 'Science'],
        ['Marcus', 18, 25, 'Spelling'],
        ['Nadia', 39, 50, 'Mathematics'],
        ['Kieran', 27, 30, 'English'],
        ['Tasha', 28, 40, 'Mathematics'],
        ['Ravi', 48, 80, 'Social Studies'],
        ['Sonia', 54, 60, 'Mathematics'],
        ['Liam', 21, 35, 'Science'],
        ['Priya', 63, 75, 'Mathematics'],
        ['Andre', 32, 50, 'English'],
        ['Zara', 45, 75, 'Mathematics'],
        ['Caleb', 34, 40, 'Science'],
        ['Maya', 56, 80, 'Mathematics'],
        ['Joel', 19, 25, 'Mathematics'],
      ],
      render([name, got, tot, subj], S) {
        const ans = Math.round((got / tot) * 100);
        return {
          promptHtml: `<p class="q-text">${name} scored ${got} marks out of ${tot} on a ${subj} test. Express ${name}'s score as a <b>percentage</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(got, tot)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [79],
      variants: [
        [['0.43', '0.6', '0.079'], 'LARGEST'],
        [['0.52', '0.7', '0.089'], 'LARGEST'],
        [['0.38', '0.095', '0.4'], 'LARGEST'],
        [['0.65', '0.8', '0.199'], 'LARGEST'],
        [['0.29', '0.3', '0.098'], 'LARGEST'],
        [['0.48', '0.5', '0.084'], 'LARGEST'],
        [['0.17', '0.2', '0.096'], 'LARGEST'],
        [['0.74', '0.9', '0.088'], 'LARGEST'],
        [['0.56', '0.068', '0.6'], 'SMALLEST'],
        [['0.34', '0.4', '0.049'], 'SMALLEST'],
        [['0.81', '0.9', '0.099'], 'LARGEST'],
        [['0.45', '0.075', '0.5'], 'SMALLEST'],
        [['0.62', '0.7', '0.074'], 'LARGEST'],
        [['0.23', '0.3', '0.087'], 'SMALLEST'],
        [['0.78', '0.8', '0.092'], 'LARGEST'],
        [['0.19', '0.2', '0.065'], 'SMALLEST'],
      ],
      render([strs, mode]) {
        const vals = strs.map(Number);
        const ans = mode === 'LARGEST' ? Math.max(...vals) : Math.min(...vals);
        const padded = strs.map((s) => Number(s).toFixed(3)).join(', ');
        return {
          promptHtml: `<p class="q-text">Write the ${mode} decimal fraction in the set below.</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;letter-spacing:1px;">${strs.join(' &nbsp;,&nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Rewrite with 3 decimal places: ${padded}. The ${mode.toLowerCase()} is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [34, 38],
      variants: [
        [57896, 'tens'],
        [43682, 'tens'],
        [81945, 'tens'],
        [62739, 'tens'],
        [34571, 'tens'],
        [91864, 'tens'],
        [72483, 'tens'],
        [25697, 'tens'],
        [86321, 'tens'],
        [49175, 'tens'],
        [68429, 'tens'],
        [37954, 'tens'],
        [54268, 'tens'],
        [92713, 'tens'],
        [75346, 'tens'],
        [41892, 'tens'],
      ],
      render([start]) {
        const s = String(start);
        // Remove the tens digit (second from right) at each step
        const r1 = s;
        const r2 = r1.slice(0, -2) + r1.slice(-1);
        const r3 = r2.slice(0, -2) + r2.slice(-1);
        const r4 = r3.slice(0, -2) + r3.slice(-1);
        const fmt = (str) => (str.length > 3 ? `${str.slice(0, str.length - 3)} ${str.slice(-3)}` : str);
        const ans = Number(r4);
        return {
          promptHtml: `<p class="q-text">Each number in the pattern below is formed by removing 1 digit from the number above it.</p>
            <table class="exam-table" style="width:180px;margin:8px 0 8px 36px;">
              <tr><td style="font-size:15.5px;">${fmt(r1)}</td></tr>
              <tr><td style="font-size:15.5px;">${fmt(r2)}</td></tr>
              <tr><td style="font-size:15.5px;">${fmt(r3)}</td></tr>
              <tr><td style="height:28px;">&nbsp;</td></tr>
            </table>
            <p class="q-text">Fill in the box to complete the pattern.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Each step removes the <b>tens</b> digit (second from the right): ${fmt(r1)} &rarr; ${fmt(r2)} &rarr; ${fmt(r3)} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [[0, 2, 3, 4, 16]],
        [[0, 1, 2, 6, 7, 12]],
        [[0, 2, 3, 6, 8, 12, 14]],
        [[0, 1, 2, 3, 4, 5, 12, 13]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8]],
        [[0, 2, 4, 12]],
        [[0, 2, 4, 6, 8, 10, 12, 14, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]],
        [[1, 3, 5]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]],
        [[0, 4]],
        [[0, 2, 3, 4, 5, 15, 16]],
        [[0, 1, 2, 6, 7, 8, 12, 13, 14, 15]],
      ],
      render([shadedIdx], S) {
        const total = 18;
        const shadedSet = new Set(shadedIdx);
        const s = 30;
        const h = s * Math.sqrt(3) / 2;
        const centers = [
          [56, 44],                 // Hex 1: top-left (indices 0..5)
          [56 + 1.5 * s, 44 + h],   // Hex 2: right (indices 6..11)
          [56, 44 + 2 * h],         // Hex 3: bottom-left (indices 12..17)
        ];
        let tris = '';
        let idx = 0;
        centers.forEach(([cx, cy]) => {
          const verts = [
            [cx + s, cy],
            [cx + s / 2, cy - h],
            [cx - s / 2, cy - h],
            [cx - s, cy],
            [cx - s / 2, cy + h],
            [cx + s / 2, cy + h],
          ];
          for (let i = 0; i < 6; i++) {
            const p1 = verts[i], p2 = verts[(i + 1) % 6];
            const pts = `${cx.toFixed(1)},${cy.toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
            const fill = shadedSet.has(idx) ? 'url(#q8-hatch)' : '#ffffff';
            tris += `<polygon points="${pts}" fill="${fill}" stroke="#111" stroke-width="1.25"/>`;
            idx++;
          }
        });
        const svg = `<svg viewBox="0 0 185 162" width="185" height="162" aria-label="Three hexagons divided into 18 equal triangles">
          <defs>
            <pattern id="q8-hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#e5e7eb"/>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.4"/>
            </pattern>
          </defs>
          ${tris}
        </svg>`;
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const cnt = shadedIdx.length;
        const g = gcd(cnt, total);
        const rn = cnt / g, rd = total / g;
        return {
          promptHtml: `<p class="q-text">What FRACTION of the entire shape below is shaded?</p>`,
          diagramHtml: svg,
          answer: { str: `${rn}/${rd}`, dec: cnt / total },
          solutionHtml: `<b>Answer: ${S.frac(rn, rd)}</b>${g > 1 ? ` (or ${S.frac(cnt, total)})` : ''} — The 3 hexagons contain 3 &times; 6 = 18 equal triangles, and <b>${cnt}</b> are shaded: ${S.frac(cnt, total)}${g > 1 ? ` = ${S.frac(rn, rd)}` : ''}.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [132, 133],
      variants: [
        ['John', 'Jeff', 4.5, 2.0, 6],
        ['Mark', 'Paul', 5.0, 2.5, 6],
        ['Lisa', 'Tara', 5.5, 3.0, 6],
        ['Sam', 'Kyle', 4.8, 2.3, 6],
        ['Anna', 'Sara', 5.2, 1.7, 6],
        ['Devon', 'Ryan', 4.6, 1.5, 6],
        ['Nia', 'Zoe', 5.4, 2.2, 6],
        ['Adam', 'Ben', 4.9, 2.4, 6],
        ['Jade', 'Maya', 5.8, 2.6, 6],
        ['Owen', 'Noah', 4.7, 1.9, 6],
        ['Ria', 'Kira', 5.3, 2.8, 6],
        ['Luke', 'Sean', 4.4, 1.6, 6],
        ['Tina', 'Gina', 5.6, 3.1, 6],
        ['Liam', 'Troy', 5.1, 2.0, 6],
        ['Cora', 'Ella', 4.3, 1.8, 6],
        ['Omar', 'Carl', 5.7, 2.5, 6],
      ],
      render([n1, n2, l1, l2, maxCm]) {
        const ox = 24, pxPerCm = 48;
        let ticks = '';
        for (let mm = 0; mm <= maxCm * 10; mm++) {
          const x = ox + (mm / 10) * pxPerCm;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const yTop = isCm ? 24 : isHalf ? 29 : 33;
          ticks += `<line x1="${x.toFixed(1)}" y1="${yTop}" x2="${x.toFixed(1)}" y2="42" stroke="#111" stroke-width="${isCm ? 1.3 : 0.85}"/>`;
          if (isCm) ticks += `<text x="${x.toFixed(1)}" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${mm / 10}</text>`;
        }
        const drawPencil = (len, y, label) => {
          const tipX = ox + len * pxPerCm;
          const bodyEnd = tipX - 18;
          return `
            <rect x="${ox}" y="${y}" width="8" height="12" rx="3" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
            <rect x="${ox + 8}" y="${y}" width="${Math.max(10, bodyEnd - ox - 8).toFixed(1)}" height="12" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <polygon points="${bodyEnd.toFixed(1)},${y} ${tipX.toFixed(1)},${y + 6} ${bodyEnd.toFixed(1)},${y + 12}" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
            <polygon points="${(tipX - 5).toFixed(1)},${y + 4.3} ${tipX.toFixed(1)},${y + 6} ${(tipX - 5).toFixed(1)},${y + 7.7}" fill="#111"/>
            <text x="${(tipX + 12).toFixed(1)}" y="${y + 10}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${label}'s pencil</text>`;
        };
        const svg = `<svg viewBox="0 0 430 118" width="415" height="114" aria-label="Centimetre ruler with two pencils">
          <line x1="${ox}" y1="38" x2="${ox + maxCm * pxPerCm}" y2="38" stroke="#111" stroke-width="1.2"/>
          ${ticks}
          <text x="${ox + maxCm * pxPerCm + 10}" y="42" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">cm</text>
          ${drawPencil(l1, 56, n1)}
          ${drawPencil(l2, 86, n2)}
        </svg>`;
        const ans = Number((l1 - l2).toFixed(1));
        return {
          promptHtml: `<p class="q-text">How many centimetres LONGER is ${n1}'s pencil than ${n2}'s pencil?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${n1}'s pencil = ${l1.toFixed(1)} cm, ${n2}'s pencil = ${l2.toFixed(1)} cm. Difference = ${l1.toFixed(1)} &minus; ${l2.toFixed(1)} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [25, 10], [18, 12], [30, 8], [24, 15],
        [16, 11], [35, 6], [28, 9], [20, 14],
        [32, 7], [15, 16], [40, 8], [22, 10],
        [27, 6], [36, 5], [19, 10], [45, 4],
      ],
      render([area, len]) {
        const ans = area * len;
        const svg = `<svg viewBox="0 0 260 112" width="248" height="108" aria-label="Cuboid with shaded end face">
          <defs>
            <pattern id="q10-h" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#f3f4f6"/>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1"/>
            </pattern>
          </defs>
          <!-- Hidden dashed edges -->
          <line x1="154" y1="16" x2="154" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="36" y1="84" x2="154" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="154" y1="66" x2="210" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <!-- Shaded front face -->
          <rect x="36" y="34" width="56" height="50" fill="url(#q10-h)" stroke="#111" stroke-width="1.4"/>
          <rect x="40" y="50" width="48" height="18" fill="#fff"/>
          <text x="64" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${area} cm&sup2;</text>
          <!-- Top & right faces -->
          <polygon points="36,34 154,16 210,16 92,34" fill="none" stroke="#111" stroke-width="1.4"/>
          <polygon points="92,34 210,16 210,66 92,84" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="158" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The length of the cuboid below is ${len} cm. The area of the shaded face is ${area} cm&sup2;.</p>
            <p class="q-text">Calculate the volume of the cuboid.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Volume = Area of cross-section &times; Length = ${area} &times; ${len} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [87, 88],
      variants: [
        ['football', 199.00, 'cricket ball', 72.50],
        ['basketball', 215.00, 'tennis ball', 48.50],
        ['volleyball', 175.00, 'badminton shuttle', 36.25],
        ['football', 240.00, 'baseball', 84.75],
        ['rugby ball', 188.00, 'squash ball', 52.50],
        ['netball', 165.00, 'cricket ball', 68.25],
        ['football', 225.00, 'softball', 79.50],
        ['basketball', 250.00, 'hockey ball', 64.75],
        ['volleyball', 148.00, 'tennis ball', 42.50],
        ['football', 195.00, 'cricket ball', 67.25],
        ['basketball', 230.00, 'ping-pong set', 54.50],
        ['netball', 156.00, 'softball', 61.75],
        ['football', 210.00, 'baseball', 75.50],
        ['rugby ball', 182.00, 'tennis ball', 49.25],
        ['volleyball', 160.00, 'cricket ball', 73.50],
        ['basketball', 205.00, 'hockey ball', 58.25],
      ],
      render([item1, p1, item2, p2]) {
        const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
        const ans = Number((p1 - p2).toFixed(2));
        const svg = `<svg viewBox="0 0 320 132" width="305" height="126" aria-label="${item1} and ${item2}">
          <text x="90" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cap(item1)}</text>
          <circle cx="90" cy="64" r="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="90,50 103,60 98,75 82,75 77,60" fill="#374151" stroke="#111" stroke-width="1"/>
          <line x1="90" y1="50" x2="90" y2="28" stroke="#111" stroke-width="1.1"/>
          <line x1="103" y1="60" x2="124" y2="54" stroke="#111" stroke-width="1.1"/>
          <line x1="98" y1="75" x2="112" y2="93" stroke="#111" stroke-width="1.1"/>
          <line x1="82" y1="75" x2="68" y2="93" stroke="#111" stroke-width="1.1"/>
          <line x1="77" y1="60" x2="56" y2="54" stroke="#111" stroke-width="1.1"/>
          <text x="90" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${p1.toFixed(2)}</text>

          <text x="232" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cap(item2)}</text>
          <circle cx="232" cy="74" r="20" fill="#4b5563" stroke="#111" stroke-width="1.4"/>
          <path d="M225 56 Q232 74 225 92 M239 56 Q232 74 239 92" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="232" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${p2.toFixed(2)}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The costs of a ${item1} and a ${item2} are shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How much MORE does the ${item1} cost than the ${item2}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — $${p1.toFixed(2)} &minus; $${p2.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'multi_field',
      fields: [
        { key: 'hrs', label: 'Hours:', unit: 'hrs' },
        { key: 'mins', label: 'Minutes:', unit: 'mins' },
      ],
      syllabusObj: [175],
      variants: [
        ['Kyle', '9:45 a.m.', '11:30 a.m.', 1, 45],
        ['Asha', '8:35 a.m.', '10:20 a.m.', 1, 45],
        ['Devon', '9:20 a.m.', '11:05 a.m.', 1, 45],
        ['Nadia', '8:50 a.m.', '11:15 a.m.', 2, 25],
        ['Ryan', '10:15 a.m.', '12:40 p.m.', 2, 25],
        ['Zara', '9:30 a.m.', '11:50 a.m.', 2, 20],
        ['Liam', '8:40 a.m.', '10:15 a.m.', 1, 35],
        ['Maya', '1:25 p.m.', '3:10 p.m.', 1, 45],
        ['Caleb', '9:55 a.m.', '11:25 a.m.', 1, 30],
        ['Priya', '8:15 a.m.', '10:50 a.m.', 2, 35],
        ['Andre', '2:45 p.m.', '4:20 p.m.', 1, 35],
        ['Sonia', '9:10 a.m.', '11:45 a.m.', 2, 35],
        ['Joel', '8:25 a.m.', '10:05 a.m.', 1, 40],
        ['Tasha', '10:35 a.m.', '12:15 p.m.', 1, 40],
        ['Omar', '1:50 p.m.', '3:35 p.m.', 1, 45],
        ['Jade', '9:40 a.m.', '11:10 a.m.', 1, 30],
      ],
      render([name, tStart, tEnd, h, m]) {
        return {
          promptHtml: `<p class="q-text">${name} started a test at ${tStart} and finished at ${tEnd}. How long did ${name} take to complete the test?</p>`,
          diagramHtml: '',
          answer: { hrs: h, mins: m },
          solutionHtml: `<b>Answer: ${h} hr${h === 1 ? '' : 's'} ${m} mins</b> — From ${tStart} to ${tEnd} is <b>${h} hr${h === 1 ? '' : 's'} ${m} mins</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [4, 4, 4], [3, 3, 3], [5, 5, 5], [2, 2, 2],
        [4, 3, 3], [5, 3, 2], [4, 4, 2], [5, 4, 2],
        [3, 4, 2], [4, 3, 2], [5, 3, 3], [4, 4, 3],
        [3, 3, 2], [5, 4, 3], [6, 3, 2], [4, 2, 2],
      ],
      render([W, H, D], S) {
        const isCube = W === H && H === D;
        const ans = W * H * D;
        return {
          promptHtml: `<p class="q-text">The large ${isCube ? 'cube' : 'cuboid'} below is built with small 1 cm&sup3; blocks.</p>`,
          diagramHtml: `${S.cubeBlock(W, H, D, 0)}<p class="q-text" style="text-align:left;margin-top:4px;">What is the volume of the ${isCube ? 'cube' : 'cuboid'}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Count the blocks along each edge: ${W} &times; ${H} &times; ${D} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [106, 137],
      variants: [
        [28, 'a'], [36, 'a'], [42, 'b'], [24, 'r'],
        [32, 'a'], [48, 'x'], [20, 'a'], [54, 'p'],
        [38, 'a'], [44, 'k'], [26, 'a'], [50, 'm'],
        [34, 'a'], [46, 's'], [30, 'a'], [56, 'a'],
      ],
      render([diam, lbl]) {
        const ans = diam / 2;
        const svg = `<svg viewBox="0 0 180 130" width="168" height="122" aria-label="Quarter circle sector">
          <path d="M36 20 L36 104 L120 104 A84 84 0 0 0 36 20 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <text x="22" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700" font-style="italic">${lbl}</text>
          <text x="78" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700" font-style="italic">${lbl}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A piece of paper in the shape of a circle has a diameter of ${diam} cm. The paper is folded equally 2 times to form the shape below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">What is the length of the side <b>${lbl}</b>?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Folding a circle in half twice creates a quarter-circle whose straight edges equal the radius: ${diam} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [167, 168],
      variants: [
        [9, 2, 120, 'orange', 'pineapple'],
        [8, 2, 150, 'apple', 'melon'],
        [10, 3, 110, 'orange', 'papaya'],
        [7, 1, 140, 'mango', 'pineapple'],
        [9, 3, 125, 'orange', 'watermelon'],
        [11, 2, 100, 'apple', 'pineapple'],
        [8, 3, 160, 'peach', 'melon'],
        [10, 2, 130, 'orange', 'pineapple'],
        [9, 4, 180, 'pear', 'papaya'],
        [7, 2, 150, 'orange', 'pineapple'],
        [12, 3, 90, 'plum', 'melon'],
        [8, 1, 120, 'apple', 'pineapple'],
        [10, 4, 140, 'orange', 'papaya'],
        [9, 1, 115, 'mango', 'watermelon'],
        [11, 3, 125, 'orange', 'pineapple'],
        [6, 1, 175, 'apple', 'melon'],
      ],
      render([leftCnt, rightCnt, eachG, smallFruit, bigFruit]) {
        const diff = leftCnt - rightCnt;
        const ans = diff * eachG;
        // Stack small fruits neatly on left pan (up to 4 per row)
        let leftIcons = '';
        let rem = leftCnt, row = 0;
        const rowCaps = [4, 3, 3, 2];
        while (rem > 0) {
          const n = Math.min(rem, rowCaps[row] || 3);
          const startX = 95 - (n - 1) * 12;
          const cy = 78 - row * 19;
          for (let i = 0; i < n; i++) {
            leftIcons += `<circle cx="${(startX + i * 24).toFixed(1)}" cy="${cy}" r="10.5" fill="#fed7aa" stroke="#111" stroke-width="1.2"/>`;
          }
          rem -= n;
          row++;
        }
        let rightIcons = '';
        for (let i = 0; i < rightCnt; i++) {
          const rx = 224 + (i % 2) * 23;
          const ry = 78 - Math.floor(i / 2) * 19;
          rightIcons += `<circle cx="${rx}" cy="${ry}" r="10.5" fill="#fed7aa" stroke="#111" stroke-width="1.2"/>`;
        }
        // Pineapple / big fruit on right pan
        rightIcons += `
          <ellipse cx="290" cy="64" rx="18" ry="24" fill="#fde68a" stroke="#111" stroke-width="1.3"/>
          <path d="M282 42 L276 26 L287 38 L290 22 L294 38 L304 26 L298 42" fill="#d1fae5" stroke="#111" stroke-width="1.1"/>
          <text x="290" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="9.5" font-weight="700">${bigFruit.slice(0, 5)}</text>`;
        const svg = `<svg viewBox="0 0 365 136" width="350" height="130" aria-label="Balanced scale with ${smallFruit}s and ${bigFruit}">
          <!-- Fulcrum & beam -->
          <polygon points="182,94 166,124 198,124" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
          <line x1="78" y1="94" x2="286" y2="94" stroke="#111" stroke-width="2.4"/>
          <!-- Left pan -->
          <line x1="95" y1="88" x2="95" y2="94" stroke="#111" stroke-width="2"/>
          <path d="M36 88 L154 88 L144 96 L46 96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${leftIcons}
          <!-- Right pan -->
          <line x1="268" y1="88" x2="268" y2="94" stroke="#111" stroke-width="2"/>
          <path d="M208 88 L328 88 L318 96 L218 96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${rightIcons}
          <text x="95" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${leftCnt} ${smallFruit}s</text>
          <text x="268" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${rightCnt} ${smallFruit}${rightCnt === 1 ? '' : 's'} + 1 ${bigFruit}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The scale below is balanced. EACH ${smallFruit} weighs exactly ${eachG} g.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">What is the weight of the ${bigFruit}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Remove ${rightCnt} ${smallFruit}${rightCnt === 1 ? '' : 's'} from each side: 1 ${bigFruit} balances ${leftCnt} &minus; ${rightCnt} = ${diff} ${smallFruit}s. Weight = ${diff} &times; ${eachG} g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [122, 124],
      variants: [
        ['X', 'Y', 'A', 'B', 'P', -20],
        ['M', 'N', 'C', 'D', 'E', 15],
        ['P', 'Q', 'R', 'S', 'T', -35],
        ['C', 'D', 'A', 'B', 'E', 30],
        ['E', 'F', 'G', 'H', 'K', -10],
        ['J', 'K', 'L', 'M', 'N', 45],
        ['R', 'S', 'U', 'V', 'W', -50],
        ['A', 'B', 'C', 'D', 'F', 0],
        ['G', 'H', 'J', 'K', 'M', 60],
        ['U', 'V', 'P', 'Q', 'R', -70],
        ['S', 'T', 'A', 'B', 'C', 25],
        ['W', 'Z', 'D', 'E', 'F', -40],
        ['K', 'L', 'M', 'N', 'P', 75],
        ['D', 'E', 'G', 'H', 'J', -15],
        ['B', 'C', 'R', 'S', 'T', 50],
        ['H', 'J', 'X', 'Y', 'Z', -60],
      ],
      render([d1, d2, c1, c2, c3, deg]) {
        const cx = 92, cy = 78, r = 54;
        const pt = (aDeg, rad = r) => {
          const a = (aDeg * Math.PI) / 180;
          return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
        };
        const pD1 = pt(deg + 180), pD2 = pt(deg);
        const lD1 = pt(deg + 180, r + 13), lD2 = pt(deg, r + 13);
        const pC1 = pt(deg + 205), pC2 = pt(deg - 65), pC3 = pt(deg + 75);
        const lC1 = pt(deg + 205, r + 13), lC2 = pt(deg - 65, r + 13), lC3 = pt(deg + 75, r + 13);
        const svg = `<svg viewBox="0 0 184 156" width="176" height="150" aria-label="Circle with centre O">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${pD1[0].toFixed(1)}" y1="${pD1[1].toFixed(1)}" x2="${pD2[0].toFixed(1)}" y2="${pD2[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${pC1[0].toFixed(1)}" y1="${pC1[1].toFixed(1)}" x2="${pC2[0].toFixed(1)}" y2="${pC2[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${pC2[0].toFixed(1)}" y1="${pC2[1].toFixed(1)}" x2="${pC3[0].toFixed(1)}" y2="${pC3[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
          <text x="${cx + 3}" y="${cy + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">O</text>
          <text x="${lD1[0].toFixed(1)}" y="${(lD1[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d1}</text>
          <text x="${lD2[0].toFixed(1)}" y="${(lD2[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d2}</text>
          <text x="${lC1[0].toFixed(1)}" y="${(lC1[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c1}</text>
          <text x="${lC2[0].toFixed(1)}" y="${(lC2[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c2}</text>
          <text x="${lC3[0].toFixed(1)}" y="${(lC3[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c3}</text>
        </svg>`;
        const ansList = [`${d1}${d2}`, `${d2}${d1}`, `line ${d1}${d2}`, `line ${d2}${d1}`];
        return {
          promptHtml: `<p class="q-text">The diagram below shows a circle with centre O.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Identify the line of symmetry shown in the circle.</p>`,
          answer: ansList,
          solutionHtml: `<b>Answer: ${d1}${d2}</b> (or ${d2}${d1}) — A line of symmetry of a circle must pass through its centre O (a diameter). Only <b>${d1}${d2}</b> passes through O.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [102],
      variants: [
        ['square', 4, 3, 6, 3],
        ['square', 4, 5, 9, 5],
        ['square', 4, 4, 8, 8],
        ['triangular', 3, 4, 7, 4],
        ['triangular', 3, 5, 9, 9],
        ['square', 4, 6, 10, 6],
        ['pentagonal', 5, 4, 8, 4],
        ['pentagonal', 5, 3, 7, 7],
        ['hexagonal', 6, 3, 8, 3],
        ['hexagonal', 6, 4, 9, 9],
        ['square', 4, 7, 12, 7],
        ['triangular', 3, 6, 11, 6],
        ['pentagonal', 5, 5, 10, 5],
        ['hexagonal', 6, 5, 11, 5],
        ['square', 4, 8, 15, 15],
        ['triangular', 3, 3, 8, 3],
      ],
      render([baseName, nSides, baseLen, slantLen, askLen]) {
        const apex = [100, 16];
        let basePts = [];
        if (nSides === 3) basePts = [[44, 122], [156, 122], [112, 98]];
        else if (nSides === 4) basePts = [[40, 110], [74, 128], [160, 126], [126, 106]];
        else if (nSides === 5) basePts = [[42, 112], [68, 128], [134, 128], [160, 112], [100, 98]];
        else basePts = [[38, 114], [64, 128], [136, 128], [162, 114], [136, 100], [64, 100]];
        const hiddenIdx = nSides === 3 ? new Set([2]) : nSides === 4 ? new Set([3]) : nSides === 5 ? new Set([4]) : new Set([4, 5]);
        let edges = '';
        for (let i = 0; i < nSides; i++) {
          const p1 = basePts[i], p2 = basePts[(i + 1) % nSides];
          const isBackBase = hiddenIdx.has(i) || hiddenIdx.has((i + 1) % nSides);
          edges += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#111" stroke-width="1.35"${isBackBase ? ' stroke-dasharray="4 3"' : ''}/>`;
          const isBackSlant = hiddenIdx.has(i);
          edges += `<line x1="${apex[0]}" y1="${apex[1]}" x2="${p1[0]}" y2="${p1[1]}" stroke="#111" stroke-width="1.35"${isBackSlant ? ' stroke-dasharray="4 3"' : ''}/>`;
        }
        const svg = `<svg viewBox="0 0 212 150" width="202" height="144" aria-label="Pyramid with ${baseName} base">
          ${edges}
          <text x="150" y="72" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slantLen} cm</text>
          <text x="114" y="144" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${baseLen} cm</text>
        </svg>`;
        const ans = nSides;
        const which = askLen === baseLen ? 'base' : 'sloping';
        return {
          promptHtml: `<p class="q-text">A solid with a ${baseName} base is shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many edges measure ${askLen} cm?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — A pyramid with a regular ${baseName} base has <b>${nSides}</b> equal ${which} edges measuring ${askLen} cm.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        [8, 0, 'LARGER'],
        [4, 0, 'LARGER'],
        [10, 0, 'LARGER'],
        [2, 0, 'LARGER'],
        [9, 0, 'LARGER'],
        [3, 0, 'LARGER'],
        [7, 0, 'LARGER'],
        [5, 0, 'LARGER'],
        [11, 0, 'LARGER'],
        [1, 0, 'LARGER'],
        [8, 0, 'SMALLER'],
        [4, 0, 'SMALLER'],
        [10, 0, 'SMALLER'],
        [5, 0, 'SMALLER'],
        [7, 0, 'SMALLER'],
        [2, 0, 'SMALLER'],
      ],
      render([hr, min, which], S) {
        const small = Math.min(hr * 30, 360 - hr * 30);
        const large = 360 - small;
        const ans = which === 'LARGER' ? large : small;
        return {
          promptHtml: `<p class="q-text">What is the size of the ${which} angle formed between the hands on the clockface shown below?</p>`,
          diagramHtml: S.analogClock(hr, min),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — Each hour spacing on a clock is 360&deg; &divide; 12 = 30&deg;. At ${hr}:00, the smaller angle is ${small}&deg; and the larger (reflex) angle is 360&deg; &minus; ${small}&deg; = ${large}&deg;. Thus the ${which.toLowerCase()} angle is <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [180],
      variants: [
        [['First', 3], ['Second', 6], ['Third', 4], 5],
        [['First', 4], ['Second', 5], ['Third', 3], 6],
        [['King', 2], ['Queen', 7], ['Prince', 5], 4],
        [['North', 5], ['South', 4], ['East', 6], 5],
        [['Palm', 3], ['Cedar', 5], ['Mango', 4], 8],
        [['First', 6], ['Second', 3], ['Third', 5], 4],
        [['High', 4], ['Main', 7], ['Park', 2], 6],
        [['Bay', 5], ['Hill', 6], ['River', 3], 5],
        [['First', 2], ['Second', 5], ['Third', 6], 7],
        [['Oak', 3], ['Pine', 4], ['Teak', 5], 9],
        [['East', 6], ['West', 4], ['Central', 5], 4],
        [['First', 5], ['Second', 7], ['Third', 3], 6],
        [['Church', 4], ['School', 6], ['Market', 2], 5],
        [['Green', 3], ['Blue', 6], ['Red', 5], 8],
        [['First', 4], ['Second', 4], ['Third', 5], 7],
        [['Main', 7], ['Cross', 3], ['Lane', 4], 5],
      ],
      render([r1, r2, r3, keyVal]) {
        const rows = [r1, r2, r3];
        const houseIcon = (x, y) => `<g transform="translate(${x},${y})">
          <polygon points="10,0 0,9 20,9" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <rect x="3" y="9" width="14" height="11" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <rect x="8" y="13" width="4" height="7" fill="#fff" stroke="#111" stroke-width="0.8"/>
        </g>`;
        const trs = rows.map(([st, cnt]) => {
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += houseIcon(i * 26, 2);
          return `<tr>
            <td style="font-weight:700;">${st}</td>
            <td style="text-align:left;padding:6px 10px;"><svg viewBox="0 0 ${cnt * 26 + 4} 24" width="${cnt * 26 + 4}" height="24">${icons}</svg></td>
          </tr>`;
        }).join('');
        const keySvg = `<svg viewBox="0 0 24 22" width="22" height="20" style="vertical-align:middle;">${houseIcon(2, 1)}</svg>`;
        const totalIcons = r1[1] + r2[1] + r3[1];
        const ans = totalIcons * keyVal;
        return {
          promptHtml: `<p class="q-text">The pictograph below shows the number of houses on three streets in a village.</p>`,
          diagramHtml: `<table class="exam-table" style="width:88%;margin:6px auto;">
              <tr><th style="width:32%;">Streets</th><th>Number of Houses</th></tr>
              ${trs}
            </table>
            <p class="q-text" style="text-align:center;margin:6px 0;">${keySvg} = ${keyVal} houses</p>
            <p class="q-text" style="text-align:left;">Calculate the TOTAL number of houses on the three streets.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total house symbols = ${r1[1]} + ${r2[1]} + ${r3[1]} = ${totalIcons}. Total houses = ${totalIcons} &times; ${keyVal} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [59, 180],
      variants: [
        ['Jim', 'comic books', 'Comics', 12, 90],
        ['Sara', 'comic books', 'Comics', 15, 90],
        ['Devon', 'comic books', 'Comics', 9, 90],
        ['Maya', 'comic books', 'Comics', 14, 90],
        ['Kyle', 'comic books', 'Comics', 18, 90],
        ['Asha', 'comic books', 'Comics', 11, 90],
        ['Liam', 'comic books', 'Comics', 16, 90],
        ['Zara', 'comic books', 'Comics', 7, 90],
        ['Mark', 'fiction books', 'Fiction', 24, 180],
        ['Nadia', 'fiction books', 'Fiction', 30, 180],
        ['Ravi', 'comic books', 'Comics', 13, 90],
        ['Tasha', 'comic books', 'Comics', 20, 90],
        ['Andre', 'fiction books', 'Fiction', 18, 180],
        ['Priya', 'comic books', 'Comics', 8, 90],
        ['Omar', 'comic books', 'Comics', 25, 90],
        ['Jade', 'fiction books', 'Fiction', 22, 180],
      ],
      render([name, bookPlural, sliceLbl, count, deg]) {
        const mult = 360 / deg;
        const ans = count * mult;
        const svg = `<svg viewBox="0 0 210 170" width="200" height="162" aria-label="Pie chart of books read">
          <circle cx="105" cy="85" r="70" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Horizontal diameter -->
          <line x1="35" y1="85" x2="175" y2="85" stroke="#111" stroke-width="1.3"/>
          <!-- Bottom vertical radius -->
          <line x1="105" y1="85" x2="105" y2="155" stroke="#111" stroke-width="1.3"/>
          <!-- Split bottom-left quarter into Non-Fiction & Cartoons -->
          <line x1="105" y1="85" x2="55.5" y2="134.5" stroke="#111" stroke-width="1.3"/>
          <!-- 90° right-angle mark in Comics sector -->
          <rect x="105" y="85" width="12" height="12" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="105" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Fiction</text>
          <text x="140" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Comics</text>
          <text x="128" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">90&deg;</text>
          <text x="64" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">Non-Fiction</text>
          <text x="84" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">Cartoons</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below represents the types of books that ${name} reads in a month.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">If ${name} reads ${count} ${bookPlural}, how many books does ${name} read ALTOGETHER?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${sliceLbl} occupies ${deg}&deg; out of 360&deg; (which is 1/${mult} of the circle). Total books = ${count} &times; ${mult} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'cans',
      syllabusObj: [21, 23],
      variants: [
        ['Mr Chin', 15, 25, 'peas'],
        ['Mrs Singh', 18, 24, 'corn'],
        ['Mr Ali', 14, 32, 'beans'],
        ['Ms Jones', 16, 28, 'tuna'],
        ['Mr Persad', 19, 25, 'peas'],
        ['Mrs Brown', 12, 35, 'soup'],
        ['Mr Khan', 22, 18, 'corn'],
        ['Ms Peters', 17, 26, 'beans'],
        ['Mr Gomez', 15, 34, 'peas'],
        ['Mrs Clarke', 24, 16, 'sardines'],
        ['Mr Ram', 13, 28, 'corn'],
        ['Ms Lewis', 21, 19, 'peas'],
        ['Mr Thomas', 16, 35, 'beans'],
        ['Mrs Scott', 18, 27, 'soup'],
        ['Mr Baptiste', 25, 19, 'peas'],
        ['Ms Charles', 14, 36, 'corn'],
      ],
      render([owner, rows, perRow, item]) {
        const ans = rows * perRow;
        return {
          promptHtml: `<p class="q-text">${owner}'s supermarket has ${rows} rows of canned ${item}. Each row has ${perRow} cans. Calculate the TOTAL number of cans of ${item} in the supermarket.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cans</b> — Total cans = ${rows} &times; ${perRow} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [55, 57],
      variants: [
        // [all4Fractions, good3Indices, excludedIndex, wholeSum] — every set has a UNIQUE 3-fraction subset summing to a whole number!
        [[[1,3], [1,4], [5,6], [5,12]], [0, 1, 3], 2, 1],
        [[[1,2], [1,6], [2,3], [1,3]], [0, 1, 3], 2, 1],
        [[[1,2], [1,5], [3,4], [3,10]], [0, 1, 3], 2, 1],
        [[[1,4], [1,8], [3,4], [5,8]], [0, 1, 3], 2, 1],
        [[[2,5], [1,10], [1,2], [4,5]], [0, 1, 2], 3, 1],
        [[[1,3], [1,6], [1,2], [5,6]], [0, 1, 2], 3, 1],
        [[[3,8], [1,2], [1,8], [3,4]], [0, 1, 2], 3, 1],
        [[[1,3], [2,5], [4,15], [3,5]], [0, 1, 2], 3, 1],
        [[[1,5], [3,10], [1,2], [7,10]], [0, 1, 2], 3, 1],
        [[[1,4], [5,12], [1,3], [7,12]], [0, 1, 2], 3, 1],
        [[[1,4], [2,5], [7,20], [3,5]], [0, 1, 2], 3, 1],
        [[[5,6], [2,3], [1,2], [3,4]], [0, 1, 2], 3, 2],
        [[[2,3], [1,5], [2,15], [4,5]], [0, 1, 2], 3, 1],
        [[[3,4], [1,6], [1,12], [1,2]], [0, 1, 2], 3, 1],
        [[[5,8], [1,4], [1,8], [3,4]], [0, 1, 2], 3, 1],
        [[[7,12], [1,4], [1,6], [5,6]], [0, 1, 2], 3, 1],
      ],
      render([fracs, goodIdx, badIdx, wholeSum], S) {
        const goodFracs = goodIdx.map((i) => fracs[i]);
        const badFrac = fracs[badIdx];
        const sample = goodFracs.map(([n, d]) => `${n}/${d}`).join(', ');
        // Match all 3 chosen fractions in any order and exclude the 4th fraction
        const counts = {};
        goodFracs.forEach(([n, d]) => {
          const k = `${n}/${d}`;
          counts[k] = (counts[k] || 0) + 1;
        });
        let lookaheads = '';
        Object.entries(counts).forEach(([k, c]) => {
          const [n, d] = k.split('/');
          const pat = `\\b${n}\\s*\\/\\s*${d}\\b`;
          if (c === 1) lookaheads += `(?=.*${pat})`;
          else lookaheads += `(?=.*${pat}.*${pat})`;
        });
        const badPat = `\\b${badFrac[0]}\\s*\\/\\s*${badFrac[1]}\\b`;
        const rx = new RegExp(`^${lookaheads}(?!.*${badPat}).*$`);
        return {
          promptHtml: `<p class="q-text">Four fractions are given below.</p>
            <p class="q-text" style="text-align:center;font-size:17px;margin:10px 0;">
              ${fracs.map(([n, d]) => S.frac(n, d)).join(' &nbsp;,&nbsp;&nbsp; ')}
            </p>
            <p class="q-text">Which THREE of these fractions when added result in a whole number? <span style="font-size:12.5px;color:#475569;">(e.g. 1/3, 1/4, 5/12)</span></p>`,
          diagramHtml: '',
          answer: [rx],
          sampleText: sample,
          solutionHtml: `<b>Answer: ${goodFracs.map(([n, d]) => S.frac(n, d)).join(', ')}</b> — Adding them: ${goodFracs.map(([n, d]) => S.frac(n, d)).join(' + ')} = <b>${wholeSum}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'packs',
      syllabusObj: [23, 29],
      variants: [
        [6, 879, 100], [5, 745, 100], [8, 634, 100], [7, 518, 100],
        [4, 926, 100], [9, 462, 100], [6, 785, 100], [5, 837, 100],
        [7, 649, 100], [8, 523, 100], [4, 768, 100], [6, 914, 100],
        [9, 378, 100], [5, 692, 100], [7, 815, 100], [8, 459, 100],
      ],
      render([houses, sticksEach, perPack]) {
        const total = houses * sticksEach;
        const packs = Math.ceil(total / perPack);
        const full = Math.floor(total / perPack), rem = total % perPack;
        return {
          promptHtml: `<p class="q-text">A class is building ${houses} model houses with lollipop sticks. Each house requires ${sticksEach} lollipop sticks. Lollipop sticks are sold in packs of ${perPack}. How many packs of sticks are needed to build these houses?</p>`,
          diagramHtml: '',
          answer: packs,
          solutionHtml: `<b>Answer: ${packs} packs</b> — Total sticks = ${houses} &times; ${sticksEach} = ${total.toLocaleString('en-US')}. ${total.toLocaleString('en-US')} &divide; ${perPack} = ${full} packs remainder ${rem} sticks, so <b>${packs} packs</b> are needed.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [40, 16], [50, 18], [25, 11], [30, 12],
        [40, 22], [50, 23], [20, 7], [60, 24],
        [40, 14], [50, 17], [25, 9], [80, 36],
        [40, 18], [50, 21], [25, 13], [30, 18],
      ],
      render([total, boys], S) {
        const girls = total - boys;
        const ans = Math.round((girls / total) * 100);
        return {
          promptHtml: `<p class="q-text">A class has ${total} students. If ${boys} students are boys, what PERCENTAGE of the class is girls?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Number of girls = ${total} &minus; ${boys} = ${girls}. Percentage of girls = ${S.frac(girls, total)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'mixed_number', unit: 'km',
      syllabusObj: [57, 68],
      variants: [
        ['Moe', [2, 2, 3], [3, 4, 5]],
        ['Ken', [2, 1, 2], [4, 3, 4]],
        ['Lisa', [1, 3, 4], [3, 5, 6]],
        ['Sam', [2, 1, 3], [4, 1, 2]],
        ['Nia', [1, 2, 5], [3, 3, 4]],
        ['Ravi', [2, 3, 8], [4, 3, 4]],
        ['Tina', [1, 5, 6], [3, 1, 4]],
        ['Liam', [2, 1, 4], [3, 5, 6]],
        ['Asha', [1, 2, 3], [3, 1, 4]],
        ['Joel', [2, 3, 5], [4, 1, 2]],
        ['Zara', [1, 3, 5], [3, 7, 10]],
        ['Mark', [2, 1, 6], [3, 3, 4]],
        ['Maya', [1, 4, 5], [4, 1, 3]],
        ['Omar', [2, 5, 8], [4, 1, 2]],
        ['Jade', [1, 1, 3], [2, 5, 6]],
        ['Kyle', [2, 3, 4], [4, 2, 5]],
      ],
      render([name, [wa, na, da], [wb, nb, db]], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const numA = wa * da + na, numB = wb * db + nb;
        const diffNum = numB * da - numA * db;
        const diffDen = da * db;
        const g = gcd(diffNum, diffDen);
        const rn = diffNum / g, rd = diffDen / g;
        const rw = Math.floor(rn / rd), rr = rn % rd;
        const ansStr = rr === 0 ? `${rw}` : rw === 0 ? `${rr}/${rd}` : `${rw} ${rr}/${rd}`;
        const svg = `<svg viewBox="0 0 330 148" width="320" height="144" aria-label="Two routes from School to Home">
          <!-- School house -->
          <polygon points="44,44 20,62 68,62" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <rect x="25" y="62" width="38" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="44" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">School</text>
          <!-- Home house -->
          <polygon points="286,44 262,62 310,62" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <rect x="267" y="62" width="38" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="286" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Home</text>
          <!-- Route A (top arc) -->
          <path d="M68,64 Q165,12 262,64" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="165" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Route A: ${wa} ${na}/${da} km</text>
          <!-- Route B (bottom arc) -->
          <path d="M68,78 Q165,138 262,78" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="165" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Route B: ${wb} ${nb}/${db} km</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows two routes that ${name} can walk to get from school to home. (Route A = ${S.mixed(wa, na, da)} km, Route B = ${S.mixed(wb, nb, db)} km)</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How much LONGER is Route B than Route A?</p>`,
          answer: { str: ansStr, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rw ? S.mixed(rw, rr, rd) : S.frac(rr, rd)} km</b> — ${S.mixed(wb, nb, db)} &minus; ${S.mixed(wa, na, da)} = <b>${ansStr} km</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Susie has:', prefix: '$' },
        { key: 'b', label: '(b) Fraction of money:', prefix: '$' },
      ],
      syllabusObj: [58, 69],
      variants: [
        ['Mary', 'Susie', 40, [1, 2], [2, 3], [3, 8]],
        ['Anna', 'Beth', 48, [1, 2], [3, 4], [5, 8]],
        ['Carla', 'Dina', 60, [1, 2], [2, 3], [3, 5]],
        ['Elena', 'Fay', 56, [1, 2], [2, 3], [3, 7]],
        ['Gina', 'Hana', 72, [1, 2], [3, 4], [5, 9]],
        ['Jade', 'Kira', 80, [1, 2], [4, 5], [3, 8]],
        ['Lisa', 'Maya', 36, [1, 2], [2, 3], [5, 6]],
        ['Nia', 'Olga', 64, [1, 2], [4, 5], [3, 8]],
        ['Priya', 'Rita', 96, [1, 2], [3, 4], [5, 8]],
        ['Sara', 'Tina', 45, [2, 3], [3, 4], [2, 5]],
        ['Vera', 'Wendy', 50, [1, 2], [5, 6], [3, 5]],
        ['Zara', 'Asha', 84, [1, 2], [3, 5], [5, 7]],
        ['Tasha', 'Nadia', 32, [1, 2], [2, 3], [5, 8]],
        ['Sonia', 'Cora', 90, [1, 3], [2, 3], [4, 9]],
        ['Ella', 'Lana', 100, [1, 2], [5, 6], [3, 10]],
        ['Ria', 'Dora', 48, [1, 3], [2, 5], [5, 6]],
      ],
      render([n1, n2, m1, [f1n, f1d], [f2n, f2d], [f3n, f3d]], S) {
        const part = (m1 * f1n) / f1d;
        const m2 = (part * f2d) / f2n;
        const partB = (m1 * f3n) / f3d;
        return {
          promptHtml: `<p class="q-text">${n1} has $${m1.toFixed(2)}. ${S.frac(f1n, f1d)} of ${n1}'s money is equal to ${S.frac(f2n, f2d)} of ${n2}'s money.</p>
            <p class="q-text">(a) How much money does ${n2} have? <span class="marks">(2 marks)</span></p>
            <p class="q-text">(b) How much is ${S.frac(f3n, f3d)} of ${n1}'s money? <span class="marks">(1 mark)</span></p>`,
          diagramHtml: '',
          answer: { a: m2, b: partB },
          solutionHtml: `<b>(a) $${m2.toFixed(2)}</b> — ${S.frac(f1n, f1d)} of $${m1} = $${part}. Since ${S.frac(f2n, f2d)} of ${n2}'s money = $${part}, ${n2} has $${part} &times; ${f2d} &divide; ${f2n} = <b>$${m2.toFixed(2)}</b>.<br>
            <b>(b) $${partB.toFixed(2)}</b> — ${S.frac(f3n, f3d)} &times; $${m1} = <b>$${partB.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', unit: 'girls',
      syllabusObj: [89, 95],
      variants: [
        [3000, 40, 70], [4000, 35, 60], [2500, 40, 65], [5000, 30, 55],
        [2000, 45, 60], [3500, 40, 75], [6000, 25, 60], [4500, 40, 80],
        [3000, 50, 65], [2400, 25, 70], [5000, 36, 50], [3200, 50, 75],
        [4000, 45, 60], [2800, 25, 55], [6000, 35, 70], [3600, 50, 60],
      ],
      render([pop, pctChild, pctBoys]) {
        const children = (pop * pctChild) / 100;
        const pctGirls = 100 - pctBoys;
        const girls = (children * pctGirls) / 100;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">In a town of ${fmt(pop)} people, ${pctChild}% are children. ${pctBoys}% of the children are boys, how many girls are there in the town?</p>`,
          diagramHtml: '',
          answer: girls,
          solutionHtml: `<b>Answer: ${girls} girls</b> — Children = ${pctChild}% of ${fmt(pop)} = ${children}. Girls = (100% &minus; ${pctBoys}%) = ${pctGirls}% of ${children} = <b>${girls}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Magazines:', unit: 'magazines' },
        { key: 'b', label: '(b) Text books:', unit: 'text books' },
      ],
      syllabusObj: [58, 69],
      variants: [
        [1200, [1, 4], [2, 5]],
        [1500, [1, 5], [1, 3]],
        [1800, [1, 6], [2, 5]],
        [2000, [1, 4], [3, 10]],
        [1600, [1, 8], [3, 5]],
        [2400, [1, 6], [3, 8]],
        [1000, [1, 5], [1, 4]],
        [1400, [1, 7], [3, 10]],
        [1800, [1, 9], [1, 3]],
        [2100, [1, 7], [2, 5]],
        [1200, [1, 6], [3, 8]],
        [1600, [1, 4], [3, 8]],
        [2500, [1, 5], [2, 5]],
        [1800, [1, 4], [1, 3]],
        [3000, [1, 6], [2, 5]],
        [2400, [1, 8], [5, 12]],
      ],
      render([total, [mn, md], [sn, sd]], S) {
        const mags = (total * mn) / md;
        const stories = (total * sn) / sd;
        const texts = total - mags - stories;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">A library has ${fmt(total)} books. Of these, ${S.frac(mn, md)} are magazines and ${S.frac(sn, sd)} are story books. The remainder are text books.</p>
            <p class="q-text">(a) How many magazines are there in the library? <span class="marks">(1 mark)</span></p>
            <p class="q-text">(b) How many text books are there in the library? <span class="marks">(2 marks)</span></p>`,
          diagramHtml: '',
          answer: { a: mags, b: texts },
          solutionHtml: `<b>(a) ${mags}</b> — ${S.frac(mn, md)} &times; ${fmt(total)} = <b>${mags}</b> magazines.<br>
            <b>(b) ${texts}</b> — Story books = ${S.frac(sn, sd)} &times; ${fmt(total)} = ${stories}. Text books = ${fmt(total)} &minus; (${mags} + ${stories}) = <b>${texts}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'litres',
      syllabusObj: [156, 162],
      variants: [
        [20, 250, 'lemonade'], [16, 250, 'orange juice'], [24, 250, 'fruit punch'],
        [30, 200, 'lemonade'], [15, 400, 'sorrel'], [25, 200, 'apple juice'],
        [18, 250, 'lemonade'], [12, 500, 'mauby'], [28, 250, 'fruit punch'],
        [35, 200, 'lemonade'], [22, 250, 'mango juice'], [14, 500, 'orange juice'],
        [40, 200, 'lemonade'], [15, 300, 'fruit punch'], [32, 250, 'lemonade'],
        [25, 300, 'pineapple juice'],
      ],
      render([kids, ml, drink]) {
        const totalMl = kids * ml;
        const litres = Number((totalMl / 1000).toFixed(2));
        return {
          promptHtml: `<p class="q-text">At a party ${kids} children each drank ${ml} millilitres (ml) of ${drink}. How many LITRES of ${drink} did they drink ALTOGETHER?</p>`,
          diagramHtml: '',
          answer: litres,
          solutionHtml: `<b>Answer: ${litres} litres</b> — Total = ${kids} &times; ${ml} ml = ${totalMl.toLocaleString('en-US')} ml. Since 1 000 ml = 1 litre, ${totalMl.toLocaleString('en-US')} &divide; 1 000 = <b>${litres} litres</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ['Jenny', 200, 50], ['Paula', 240, 50], ['Devon', 180, 50], ['Asha', 320, 25],
        ['Marcus', 280, 50], ['Nadia', 160, 25], ['Liam', 300, 40], ['Zara', 220, 50],
        ['Caleb', 400, 25], ['Priya', 250, 20], ['Andre', 360, 50], ['Sonia', 150, 40],
        ['Joel', 260, 50], ['Tasha', 340, 50], ['Omar', 200, 30], ['Jade', 420, 50],
      ],
      render([name, price, pctOff]) {
        const second = price * (1 - pctOff / 100);
        const total = price + second;
        const svg = `<svg viewBox="0 0 320 120" width="310" height="116" aria-label="Shoe sale sign">
          <rect x="6" y="8" width="164" height="72" rx="4" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="88" y="28" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">SALE</text>
          <text x="88" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">Buy 1 pair of shoes and</text>
          <text x="88" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">get <b>${pctOff}% off</b> the</text>
          <text x="88" y="75" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">second pair.</text>
          <!-- Price tag -->
          <polygon points="196,26 244,26 254,38 244,50 196,50" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
          <text x="222" y="43" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${price}</text>
          <!-- Pair of simple shoes -->
          <path d="M196,86 L220,86 L228,74 L248,86 L264,90 L264,98 L196,98 Z" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <path d="M236,96 L260,96 L268,84 L288,96 L304,100 L304,108 L236,108 Z" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>
        </svg>`;
        return {
          promptHtml: '',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">${name} bought 2 pairs of the shoes shown above at the sale. How much did ${name} pay in all for BOTH pairs?</p>`,
          answer: total,
          solutionHtml: `<b>Answer: $${total.toFixed(2)}</b> — 1st pair = $${price}. Discount on 2nd pair = ${pctOff}% of $${price} = $${(price * pctOff) / 100}, so 2nd pair = $${second}. Total = $${price} + $${second} = <b>$${total.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'minutes',
      syllabusObj: [98, 178],
      variants: [
        ['Michael', 60, 3, 2], ['Sara', 75, 5, 3], ['Devon', 80, 4, 3], ['Asha', 90, 6, 5],
        ['Kyle', 48, 4, 3], ['Nadia', 72, 6, 4], ['Liam', 84, 7, 5], ['Maya', 54, 3, 2],
        ['Ravi', 100, 5, 4], ['Zara', 96, 8, 5], ['Andre', 64, 4, 3], ['Tasha', 45, 3, 2],
        ['Joel', 105, 7, 4], ['Priya', 120, 8, 5], ['Omar', 63, 7, 4], ['Jade', 88, 4, 3],
      ],
      render([name, pages, pRate, mins]) {
        const groups = pages / pRate;
        const ans = groups * mins;
        return {
          promptHtml: `<p class="q-text">A book has ${pages} pages. ${name} reads ${pRate} pages in ${mins} minutes. How long will it take ${name} to finish the book?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} minutes</b> — Number of ${pRate}-page groups = ${pages} &divide; ${pRate} = ${groups}. Total time = ${groups} &times; ${mins} = <b>${ans} minutes</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost:', prefix: '$' },
        { key: 'b', label: '(b) Number of Piglets:', unit: 'Piglets' },
      ],
      syllabusObj: [25, 29],
      variants: [
        [45, 40, 30, 200, 2, 1],
        [50, 35, 25, 200, 2, 1],
        [48, 42, 24, 210, 2, 1],
        [55, 45, 20, 220, 2, 1],
        [40, 38, 28, 200, 2, 1],
        [60, 45, 30, 250, 2, 1],
        [35, 40, 25, 195, 2, 1],
        [52, 44, 32, 240, 2, 1],
        [46, 36, 22, 185, 2, 1],
        [58, 40, 26, 225, 2, 1],
        [42, 34, 24, 190, 2, 1],
        [65, 50, 35, 280, 2, 1],
        [44, 38, 25, 215, 2, 1],
        [54, 46, 28, 245, 2, 1],
        [48, 35, 20, 190, 2, 1],
        [56, 42, 30, 235, 2, 1],
      ],
      render([pPooh, pTigger, pPiglet, budget, nTig, nPooh]) {
        const costA = nTig * pTigger + nPooh * pPooh;
        const rem = budget - costA;
        const pigCount = Math.floor(rem / pPiglet);
        const svg = `<svg viewBox="0 0 360 112" width="348" height="108" aria-label="Three stuffed toys with prices">
          <!-- Pooh Bear -->
          <rect x="8" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <circle cx="46" cy="24" r="6" fill="#fde68a" stroke="#111" stroke-width="1.1"/>
          <circle cx="74" cy="24" r="6" fill="#fde68a" stroke="#111" stroke-width="1.1"/>
          <circle cx="60" cy="36" r="14" fill="#fde68a" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="60" cy="60" rx="15" ry="12" fill="#fca5a5" stroke="#111" stroke-width="1.1"/>
          <text x="60" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">POOH BEAR</text>
          <text x="60" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pPooh.toFixed(2)}</text>
          <!-- Tigger -->
          <rect x="128" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <circle cx="166" cy="24" r="6" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <circle cx="194" cy="24" r="6" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <circle cx="180" cy="36" r="14" fill="#fdba74" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="180" cy="60" rx="13" ry="12" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <text x="180" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">TIGGER</text>
          <text x="180" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pTigger.toFixed(2)}</text>
          <!-- Piglet -->
          <rect x="248" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="288,16 294,30 282,30" fill="#fbcfe8" stroke="#111" stroke-width="1.1"/>
          <polygon points="312,16 318,30 306,30" fill="#fbcfe8" stroke="#111" stroke-width="1.1"/>
          <circle cx="300" cy="38" r="12" fill="#fbcfe8" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="300" cy="60" rx="11" ry="12" fill="#f9a8d4" stroke="#111" stroke-width="1.1"/>
          <text x="300" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">PIGLET</text>
          <text x="300" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pPiglet.toFixed(2)}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the cost of three stuffed toys.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Grandma has $${budget}. She buys stuffed toys for her grandchildren.</p>
            <p class="q-text" style="text-align:left;">(a) How much does Grandma pay for ${nTig} Tiggers and ${nPooh} Pooh Bear? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) How many Piglets can she purchase with the REMAINING money? <span class="marks">(2 marks)</span></p>`,
          answer: { a: costA, b: pigCount },
          solutionHtml: `<b>(a) $${costA.toFixed(2)}</b> — (${nTig} &times; $${pTigger}) + $${pPooh} = $${nTig * pTigger} + $${pPooh} = <b>$${costA.toFixed(2)}</b>.<br>
            <b>(b) ${pigCount}</b> — Remaining money = $${budget} &minus; $${costA} = $${rem}. $${rem} &divide; $${pPiglet} = <b>${pigCount}</b> (with $${rem % pPiglet} change).`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of square:', unit: 'cm' },
        { key: 'b', label: '(b) Length of one side:', unit: 'cm' },
      ],
      syllabusObj: [138, 140],
      variants: [
        [8, 4, 2], [9, 5, 2], [10, 6, 2], [7, 5, 2],
        [11, 5, 2], [12, 4, 2], [9, 3, 2], [10, 4, 2],
        [14, 6, 2], [8, 6, 2], [13, 5, 2], [15, 7, 2],
        [6, 4, 2], [11, 7, 2], [12, 6, 2], [14, 4, 2],
      ],
      render([l, w, mult]) {
        const pRect = 2 * (l + w);
        const pSq = mult * pRect;
        const side = pSq / 4;
        const svg = `<svg viewBox="0 0 330 112" width="318" height="108" aria-label="Square and rectangle">
          <rect x="20" y="14" width="84" height="84" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="62" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Square</text>
          <rect x="152" y="34" width="120" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="212" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Rectangle</text>
          <text x="212" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
          <text x="280" y="64" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A square and a rectangle are shown below. The perimeter of the square is twice the perimeter of the rectangle.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the perimeter of the square. <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) Calculate the length of ONE side of the square. <span class="marks">(1 mark)</span></p>`,
          answer: { a: pSq, b: side },
          solutionHtml: `<b>(a) ${pSq} cm</b> — Perimeter of rectangle = 2 &times; (${l} + ${w}) = ${pRect} cm. Perimeter of square = 2 &times; ${pRect} = <b>${pSq} cm</b>.<br>
            <b>(b) ${side} cm</b> — Side of square = ${pSq} &divide; 4 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total mass of mangoes:', unit: 'g' },
        { key: 'b', label: '(b) Number of oranges:', unit: 'oranges' },
      ],
      syllabusObj: [164, 168],
      variants: [
        [2, 50, 200, 6], [3, 100, 250, 8], [2.5, 50, 250, 7], [3, 75, 300, 6],
        [2, 40, 200, 6], [4, 100, 250, 10], [2.5, 100, 300, 5], [3, 60, 240, 5],
        [2, 80, 150, 8], [3.5, 50, 250, 9], [2.4, 60, 200, 6], [3, 50, 250, 8],
        [2.6, 50, 225, 8], [4, 100, 250, 12], [2.2, 50, 200, 7], [3.2, 80, 200, 8],
      ],
      render([totKg, gOrange, gMango, nMango]) {
        const totG = Math.round(totKg * 1000);
        const massMangoes = nMango * gMango;
        const massOranges = totG - massMangoes;
        const nOranges = massOranges / gOrange;
        return {
          promptHtml: `<p class="q-text">The total mass of mangoes and oranges in a bag is ${totKg} kg. Each orange has a mass of ${gOrange} g and each mango has a mass of ${gMango} g. The bag contains ${nMango} mangoes.</p>
            <p class="q-text">(a) Calculate the TOTAL mass of the mangoes. <span class="marks">(1 mark)</span></p>
            <p class="q-text">(b) Calculate the number of oranges in the bag. <span class="marks">(2 marks)</span></p>`,
          diagramHtml: '',
          answer: { a: massMangoes, b: nOranges },
          solutionHtml: `<b>(a) ${massMangoes} g</b> — ${nMango} &times; ${gMango} g = <b>${massMangoes} g</b>.<br>
            <b>(b) ${nOranges}</b> — ${totKg} kg = ${totG} g. Mass of oranges = ${totG} &minus; ${massMangoes} = ${massOranges} g. Number of oranges = ${massOranges} &divide; ${gOrange} = <b>${nOranges}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of entire yard:', unit: 'm²' },
        { key: 'b', label: '(b) Area of lawn:', unit: 'm²' },
      ],
      syllabusObj: [150, 154],
      variants: [
        ['Mr Jerry', 9, 8, [1, 3]],
        ['Mrs Ali', 12, 8, [1, 4]],
        ['Mr Khan', 10, 9, [1, 3]],
        ['Ms Singh', 12, 10, [1, 5]],
        ['Mr Peters', 15, 8, [1, 4]],
        ['Mrs Brown', 11, 6, [1, 3]],
        ['Mr Gomez', 14, 9, [1, 3]],
        ['Ms Clarke', 12, 7, [1, 4]],
        ['Mr Ram', 15, 6, [2, 5]],
        ['Mrs Lewis', 16, 9, [1, 4]],
        ['Mr Chin', 10, 8, [1, 4]],
        ['Ms Scott', 18, 8, [1, 3]],
        ['Mr Thomas', 12, 9, [1, 3]],
        ['Mrs Persad', 15, 10, [2, 5]],
        ['Mr Baptiste', 14, 6, [1, 3]],
        ['Ms Charles', 16, 10, [3, 8]],
      ],
      render([owner, l, w, [pn, pd]], S) {
        const yardArea = l * w;
        const poolArea = (yardArea * pn) / pd;
        const lawnArea = yardArea - poolArea;
        const svg = `<svg viewBox="0 0 290 148" width="278" height="142" aria-label="Yard with pool and lawn">
          <text x="128" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${l} m</text>
          <rect x="24" y="26" width="208" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="128" cy="81" r="40" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <text x="128" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Pool</text>
          <text x="206" y="126" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Lawn</text>
          <text x="244" y="86" font-family="Times New Roman, serif" font-size="14" font-weight="700">${w} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In ${owner}'s yard there is a pool with a lawn around it. The yard is ${l} metres long and ${w} metres wide as shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the area of the entire yard. <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) The area of the pool is ${S.frac(pn, pd)} of the area of the yard. Calculate the area of the lawn. <span class="marks">(2 marks)</span></p>`,
          answer: { a: yardArea, b: lawnArea },
          solutionHtml: `<b>(a) ${yardArea} m&sup2;</b> — Area = ${l} &times; ${w} = <b>${yardArea} m&sup2;</b>.<br>
            <b>(b) ${lawnArea} m&sup2;</b> — Pool = ${S.frac(pn, pd)} &times; ${yardArea} = ${poolArea} m&sup2;. Lawn = ${yardArea} &minus; ${poolArea} = <b>${lawnArea} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 115],
      variants: [
        [6, 6, 4, null],
        [6, 6, 3, null],
        [6, 6, 5, null],
        [6, 6, 2, null],
        [6, 6, 4, 4],
        [6, 6, 3, 4],
        [6, 6, 5, 4],
        [6, 6, 4, 2],
        [6, 6, 3, 2],
        [6, 6, 5, 2],
        [6, 6, 4, 6],
        [6, 6, 3, 6],
        [6, 6, 5, 6],
        [7, 6, 4, 4],
        [7, 6, 5, 6],
        [8, 6, 4, 6],
      ],
      render([cols, rows, height, baseReq]) {
        const cell = 30, ox = 16, oy = 14;
        const makeGrid = (withSol) => {
          let lines = '';
          for (let c = 0; c <= cols; c++) {
            lines += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="1" stroke-dasharray="4 3"/>`;
          }
          for (let r = 0; r <= rows; r++) {
            lines += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="1" stroke-dasharray="4 3"/>`;
          }
          let solTri = '';
          if (withSol) {
            const b = baseReq || 4;
            const cMid = Math.floor(cols / 2);
            const cL = cMid - b / 2, cR = cMid + b / 2;
            const rBot = rows - 1, rTop = rBot - height;
            const pts = `${ox + cL * cell},${oy + rBot * cell} ${ox + cR * cell},${oy + rBot * cell} ${ox + cMid * cell},${oy + rTop * cell}`;
            solTri = `<polygon points="${pts}" fill="rgba(59,130,246,0.18)" stroke="#1d4ed8" stroke-width="2.2"/>
              <line x1="${ox + cMid * cell}" y1="${oy + rTop * cell}" x2="${ox + cMid * cell}" y2="${oy + rBot * cell}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2"/>
              <text x="${ox + cMid * cell + 6}" y="${oy + (rTop + rBot) * cell / 2 + 4}" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="#dc2626">${height} cm</text>`;
          }
          return `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(260, ox * 2 + cols * cell)}" height="${oy * 2 + rows * cell}" aria-label="1 cm square grid">${lines}${solTri}</svg>`;
        };
        const reqText = baseReq
          ? `Draw an isosceles triangle with a BASE of ${baseReq} cm and a HEIGHT of ${height} cm on the grid.`
          : `Draw an isosceles triangle with a HEIGHT of ${height} cm on the grid.`;
        return {
          promptHtml: `<p class="q-text">The grid below is made up of 1 cm squares. ${reqText}</p>`,
          diagramHtml: makeGrid(false),
          answer: null,
          solutionHtml: `<b>Self-check (2 marks):</b> Your triangle must have <b>two equal slant sides</b> (symmetric about a vertical midline) and a perpendicular height of <b>${height} cm</b> (${height} grid squares)${baseReq ? ` with a base of <b>${baseReq} cm</b>` : ''}. Example:<br>${makeGrid(true)}`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement:' },
        { key: 'b', label: '(b) Position 6 (self-check):' },
      ],
      syllabusObj: [119, 120],
      variants: [
        ['quarter', 'flip', 6],
        ['rtri', 'flip', 6],
        ['flag', 'flip', 6],
        ['lshape', 'flip', 6],
        ['quarter', 'flip', 5],
        ['rtri', 'flip', 5],
        ['arrow', 'turn', 6],
        ['flag', 'turn', 6],
        ['lshape', 'turn', 6],
        ['arrow', 'flip', 6],
        ['trapez', 'flip', 6],
        ['crescent', 'flip', 6],
        ['quarter', 'turn', 6],
        ['rtri', 'turn', 6],
        ['lshape', 'flip', 5],
        ['flag', 'flip', 5],
      ],
      render([shape, move, askPos]) {
        const drawOne = (idx, cx, cy) => {
          let tr = '';
          if (move === 'flip') {
            tr = idx % 2 === 1 ? `translate(${cx},${cy}) scale(-1,1)` : `translate(${cx},${cy})`;
          } else {
            tr = `translate(${cx},${cy}) rotate(${(idx % 4) * 90})`;
          }
          let body = '';
          if (shape === 'quarter') body = `<path d="M-14,14 L-14,-14 A28,28 0 0 1 14,14 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else if (shape === 'rtri') body = `<polygon points="-14,14 -14,-14 14,14" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else if (shape === 'flag') body = `<line x1="-10" y1="15" x2="-10" y2="-15" stroke="#111" stroke-width="1.8"/><polygon points="-10,-15 14,-7 -10,1" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'lshape') body = `<polygon points="-12,-14 -4,-14 -4,6 12,6 12,14 -12,14" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'arrow') body = `<polygon points="-12,-5 2,-5 2,-12 14,0 2,12 2,5 -12,5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'trapez') body = `<polygon points="-14,14 -14,-14 4,-14 14,14" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else body = `<path d="M-10,-14 A15,15 0 1 1 -10,14 A10,10 0 1 0 -10,-14 Z" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>`;
          return `<g transform="${tr}">${body}</g>`;
        };
        let cells = '';
        for (let i = 0; i < 6; i++) {
          const cx = 30 + i * 50;
          if (i < 4) cells += drawOne(i, cx, 26);
          else cells += `<line x1="${cx - 16}" y1="40" x2="${cx + 16}" y2="40" stroke="#111" stroke-width="1.3"/>`;
          cells += `<text x="${cx}" y="58" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${i + 1}</text>`;
        }
        const svg = `<svg viewBox="0 0 315 68" width="310" height="66" aria-label="Repeating transformation pattern">${cells}</svg>`;
        const solSvg = `<svg viewBox="0 0 60 52" width="56" height="48" style="vertical-align:middle;">${drawOne(askPos - 1, 30, 26)}</svg>`;
        const ansRx = move === 'flip' ? [/(flip|reflect|mirror)/i] : [/(turn|rotat)/i];
        const sample = move === 'flip' ? 'Flip' : 'Turn';
        const matchPos = move === 'flip' ? (askPos % 2 === 0 ? 2 : 1) : ((askPos - 1) % 4) + 1;
        return {
          promptHtml: `<p class="q-text">Study the pattern below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Which movement transforms EACH shape to the next? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Complete the shape that should appear in Position ${askPos}. <span class="marks">(1 mark)</span></p>`,
          answer: { a: ansRx, b: null },
          sampleText: { a: sample },
          solutionHtml: `<b>(a) ${move === 'flip' ? 'Flip (Reflection)' : 'Quarter turn (Rotation)'}</b> — Each shape is ${move === 'flip' ? 'flipped (reflected horizontally)' : 'rotated 90&deg; clockwise'} to form the next.<br>
            <b>(b) Position ${askPos}</b> matches Position ${matchPos}: ${solSvg}`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a complete turn:' },
        { key: 'b', label: '(b) Degrees turned:', unit: 'degrees' },
        { key: 'c', label: '(c) New position (self-check):' },
      ],
      syllabusObj: [126, 127],
      variants: [
        // [startDeg (0=up,90=right,180=down,270=left), turnSteps (1=90°,2=180°,3=270°), dir (1=CW,-1=CCW), extraDeg]
        [0, 3, 1, 180],
        [0, 1, 1, 180],
        [0, 3, -1, 180],
        [90, 3, 1, 180],
        [90, 1, 1, 90],
        [180, 3, 1, 180],
        [180, 1, -1, 180],
        [270, 3, 1, 180],
        [0, 2, 1, 90],
        [90, 2, 1, 90],
        [270, 1, 1, 180],
        [0, 1, -1, 180],
        [90, 3, -1, 180],
        [180, 2, 1, 90],
        [270, 3, -1, 180],
        [180, 1, 1, 90],
      ],
      render([startDeg, steps, dir, extraDeg], S) {
        const cx = 110, cy = 92, L = 60;
        const endDeg = (startDeg + dir * steps * 90 + 360) % 360;
        const newDeg = (endDeg + extraDeg) % 360;
        const drawFlag = (deg, lbl, color = '#111') => {
          return `<g transform="translate(${cx},${cy}) rotate(${deg})">
            <line x1="0" y1="0" x2="0" y2="${-L}" stroke="${color}" stroke-width="1.8"/>
            <rect x="0" y="${-L}" width="32" height="18" fill="#fff" stroke="${color}" stroke-width="1.4"/>
            <line x1="0" y1="${-L}" x2="32" y2="${-L + 18}" stroke="${color}" stroke-width="1"/>
            <line x1="32" y1="${-L}" x2="0" y2="${-L + 18}" stroke="${color}" stroke-width="1"/>
            <text x="16" y="${-L - 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="${color}">${lbl}</text>
          </g>`;
        };
        // Arc arrow from startDeg to endDeg in direction dir
        const rArc = 30;
        const a1 = ((startDeg - 90 + dir * 12) * Math.PI) / 180;
        const a2 = ((startDeg - 90 + dir * (steps * 90 - 14)) * Math.PI) / 180;
        const x1 = cx + rArc * Math.cos(a1), y1 = cy + rArc * Math.sin(a1);
        const x2 = cx + rArc * Math.cos(a2), y2 = cy + rArc * Math.sin(a2);
        const largeArc = steps * 90 > 180 ? 1 : 0;
        const sweep = dir === 1 ? 1 : 0;
        // 90° indicator when steps is 1 or 3
        let sqBox = '';
        if (steps === 1 || steps === 3) {
          const midA = steps === 1 ? startDeg + dir * 45 : startDeg - dir * 45;
          const mRad = ((midA - 90) * Math.PI) / 180;
          const lx = cx + 18 * Math.cos(mRad), ly = cy + 18 * Math.sin(mRad);
          sqBox = `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">90&deg;</text>`;
        }
        const makeSvg = (showNew) => `<svg viewBox="0 0 220 184" width="212" height="178" aria-label="Flag rotation diagram">
          <defs><marker id="q38-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          ${drawFlag(startDeg, 'A')}
          ${drawFlag(endDeg, 'B')}
          ${showNew ? drawFlag(newDeg, 'NEW', '#1d4ed8') : ''}
          <path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${rArc} ${rArc} 0 ${largeArc} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.35" marker-end="url(#q38-arr)"/>
          ${sqBox}
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="#111"/>
        </svg>`;
        const fracMap = { 1: ['1/4', 0.25], 2: ['1/2', 0.5], 3: ['3/4', 0.75] };
        const [fStr, fDec] = fracMap[steps];
        const degAns = steps * 90;
        const dirName = { 0: 'pointing UP (12 o\'clock)', 90: 'pointing RIGHT (3 o\'clock)', 180: 'pointing DOWN (6 o\'clock)', 270: 'pointing LEFT (9 o\'clock)' }[newDeg];
        return {
          promptHtml: `<p class="q-text">The flag below was moved from Position A to Position B in the direction of the arrow.</p>`,
          diagramHtml: `${makeSvg(false)}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What FRACTION of a complete turn was made? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Through how many degrees was the flag turned? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) The flag is moved ${extraDeg === 180 ? '180&deg;' : `${extraDeg}&deg; clockwise`} from Position B, draw its NEW position on the diagram above. <span class="marks">(1 mark)</span></p>`,
          answer: { a: { str: fStr, dec: fDec }, b: degAns, c: null },
          solutionHtml: `<b>(a) ${fStr}</b> — The arrow sweeps ${steps} right angles out of 4 = <b>${fStr}</b> of a complete turn.<br>
            <b>(b) ${degAns}&deg;</b> — ${steps} &times; 90&deg; = <b>${degAns}&deg;</b>.<br>
            <b>(c) New position (blue):</b> Turning ${extraDeg}&deg; from Position B moves the flag to <b>${dirName}</b>:<br>${makeSvg(true)}`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Number of faces:', unit: 'faces' },
        { key: 'b', label: '(b) Net drawing (self-check):' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ['cube', 'paper toy', 'a square', 6],
        ['cuboid', 'gift box', 'a rectangle', 6],
        ['sqpyr', 'paper tent', 'a square', 5],
        ['triprism', 'chocolate box', 'a rectangle', 5],
        ['tripyr', 'paper ornament', 'a triangle', 4],
        ['cube', 'cardboard block', 'a square', 6],
        ['cuboid', 'cereal box', 'a rectangle', 6],
        ['sqpyr', 'paper pyramid', 'a square', 5],
        ['triprism', 'wooden wedge', 'a rectangle', 5],
        ['tripyr', 'craft lantern', 'a triangle', 4],
        ['pentprism', 'storage box', 'a pentagon', 7],
        ['hexprism', 'pencil holder', 'a hexagon', 8],
        ['cube', 'dice model', 'a square', 6],
        ['cuboid', 'shoe box', 'a rectangle', 6],
        ['sqpyr', 'gift box', 'a square', 5],
        ['triprism', 'roof model', 'a rectangle', 5],
      ],
      render([solid, objName, baseDesc, faces]) {
        const names = {
          cube: 'cube', cuboid: 'cuboid', sqpyr: 'square-based pyramid',
          triprism: 'triangular prism', tripyr: 'triangular-based pyramid',
          pentprism: 'pentagonal prism', hexprism: 'hexagonal prism',
        };
        let solidSvg = '', netSvg = '';
        if (solid === 'cube') {
          solidSvg = `<svg viewBox="0 0 160 140" width="150" height="132"><rect x="26" y="42" width="76" height="76" fill="none" stroke="#111" stroke-width="1.5"/><line x1="26" y1="42" x2="54" y2="18" stroke="#111" stroke-width="1.5"/><line x1="102" y1="42" x2="130" y2="18" stroke="#111" stroke-width="1.5"/><line x1="102" y1="118" x2="130" y2="94" stroke="#111" stroke-width="1.5"/><line x1="54" y1="18" x2="130" y2="18" stroke="#111" stroke-width="1.5"/><line x1="130" y1="18" x2="130" y2="94" stroke="#111" stroke-width="1.5"/><line x1="54" y1="18" x2="54" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="118" x2="54" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="54" y1="94" x2="130" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 120" width="144" height="108"><rect x="46" y="10" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="18" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="46" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="74" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="102" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="46" y="66" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'cuboid') {
          solidSvg = `<svg viewBox="0 0 190 130" width="178" height="122"><rect x="20" y="44" width="110" height="62" fill="none" stroke="#111" stroke-width="1.5"/><line x1="20" y1="44" x2="54" y2="20" stroke="#111" stroke-width="1.5"/><line x1="130" y1="44" x2="164" y2="20" stroke="#111" stroke-width="1.5"/><line x1="130" y1="106" x2="164" y2="82" stroke="#111" stroke-width="1.5"/><line x1="54" y1="20" x2="164" y2="20" stroke="#111" stroke-width="1.5"/><line x1="164" y1="20" x2="164" y2="82" stroke="#111" stroke-width="1.5"/><line x1="54" y1="20" x2="54" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="20" y1="106" x2="54" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="54" y1="82" x2="164" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 180 116" width="164" height="106"><rect x="52" y="10" width="38" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="14" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="52" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="90" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="128" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="52" y="70" width="38" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'sqpyr') {
          solidSvg = `<svg viewBox="0 0 160 140" width="150" height="132"><polygon points="80,14 26,108 66,126 138,120" fill="none" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="66" y2="126" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="100" y2="100" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="108" x2="100" y2="100" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="100" y1="100" x2="138" y2="120" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 140 140" width="128" height="128"><rect x="50" y="50" width="40" height="40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,50 90,50 70,12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="90,50 90,90 128,70" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,90 90,90 70,128" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,50 50,90 12,70" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'triprism') {
          solidSvg = `<svg viewBox="0 0 185 128" width="174" height="120"><polygon points="24,104 68,36 100,104" fill="none" stroke="#111" stroke-width="1.5"/><line x1="68" y1="36" x2="140" y2="20" stroke="#111" stroke-width="1.5"/><line x1="100" y1="104" x2="170" y2="86" stroke="#111" stroke-width="1.5"/><line x1="140" y1="20" x2="170" y2="86" stroke="#111" stroke-width="1.5"/><line x1="24" y1="104" x2="98" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="98" y1="86" x2="170" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="140" y1="20" x2="98" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 120" width="146" height="110"><rect x="30" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="62" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="94" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="62,34 94,34 78,8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="62,86 94,86 78,112" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'tripyr') {
          solidSvg = `<svg viewBox="0 0 160 136" width="150" height="128"><polygon points="80,14 26,112 134,112" fill="none" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="112" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="134" y1="112" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 140 122" width="130" height="112"><polygon points="70,12 18,104 122,104" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="44,58 96,58 70,104" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'pentprism') {
          solidSvg = `<svg viewBox="0 0 170 138" width="160" height="130"><polygon points="85,14 134,36 116,62 54,62 36,36" fill="none" stroke="#111" stroke-width="1.5"/><line x1="36" y1="36" x2="36" y2="96" stroke="#111" stroke-width="1.5"/><line x1="54" y1="62" x2="54" y2="122" stroke="#111" stroke-width="1.5"/><line x1="116" y1="62" x2="116" y2="122" stroke="#111" stroke-width="1.5"/><line x1="134" y1="36" x2="134" y2="96" stroke="#111" stroke-width="1.5"/><polyline points="36,96 54,122 116,122 134,96" fill="none" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="85" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><polyline points="36,96 85,74 134,96" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 190 120" width="176" height="110">${[0,1,2,3,4].map((i) => `<rect x="${20 + i * 28}" y="38" width="28" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`).join('')}<polygon points="76,38 104,38 112,20 90,8 68,20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="76,82 104,82 112,100 90,112 68,100" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        } else {
          solidSvg = `<svg viewBox="0 0 170 138" width="160" height="130"><polygon points="56,16 114,16 138,40 114,64 56,64 32,40" fill="none" stroke="#111" stroke-width="1.5"/><line x1="32" y1="40" x2="32" y2="98" stroke="#111" stroke-width="1.5"/><line x1="56" y1="64" x2="56" y2="122" stroke="#111" stroke-width="1.5"/><line x1="114" y1="64" x2="114" y2="122" stroke="#111" stroke-width="1.5"/><line x1="138" y1="40" x2="138" y2="98" stroke="#111" stroke-width="1.5"/><polyline points="32,98 56,122 114,122 138,98" fill="none" stroke="#111" stroke-width="1.5"/><polyline points="32,98 56,74 114,74 138,98" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 210 120" width="196" height="110">${[0,1,2,3,4,5].map((i) => `<rect x="${18 + i * 26}" y="38" width="26" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`).join('')}<polygon points="70,38 96,38 106,24 96,10 70,10 60,24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="70,82 96,82 106,96 96,110 70,110 60,96" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows a ${objName} in the shape of a ${names[solid]}. The base is ${baseDesc}.</p>`,
          diagramHtml: `${solidSvg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) How many faces does the ${objName} have? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Draw the net of the ${objName}. <span class="marks">(2 marks)</span></p>`,
          answer: { a: faces, b: null },
          solutionHtml: `<b>(a) ${faces} faces</b> — A ${names[solid]} has <b>${faces}</b> faces.<br>
            <b>(b) Example valid net:</b><br>${netSvg}`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [188, 189],
      variants: [
        ['Pat', [77, 74, 81, 78], 80],
        ['Asha', [82, 76, 85, 79], 82],
        ['Kyle', [68, 74, 72, 76], 75],
        ['Nadia', [88, 84, 79, 85], 86],
        ['Devon', [71, 69, 75, 73], 74],
        ['Maya', [90, 82, 86, 84], 87],
        ['Ryan', [65, 70, 74, 68], 72],
        ['Zara', [79, 83, 81, 77], 81],
        ['Liam', [84, 78, 80, 82], 83],
        ['Priya', [92, 86, 88, 90], 90],
        ['Andre', [72, 76, 68, 74], 75],
        ['Sonia', [85, 81, 79, 83], 84],
        ['Joel', [66, 72, 70, 74], 73],
        ['Tasha', [80, 84, 76, 82], 82],
        ['Omar', [75, 79, 83, 77], 80],
        ['Jade', [87, 85, 89, 83], 88],
      ],
      render([name, [s1, s2, s3, s4], avg]) {
        const total = avg * 5;
        const known = s1 + s2 + s3 + s4;
        const ans = total - known;
        return {
          promptHtml: `<p class="q-text">The table below shows ${name}'s scores on four of ${name}'s class tests.</p>
            <table class="exam-table" style="width:240px;margin:8px 0 8px 36px;">
              <tr><th>Subject</th><th>Scores</th></tr>
              <tr><td style="text-align:left;padding-left:12px;">Social Studies</td><td>${s1}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Art</td><td>${s2}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Science</td><td>${s3}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Maths</td><td>${s4}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">English</td><td><span style="display:inline-block;width:44px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span></td></tr>
            </table>
            <p class="q-text">${name}'s average score on all five tests is ${avg}. How much did ${name} score in English?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total for 5 tests = 5 &times; ${avg} = ${total}. Sum of 4 tests = ${s1} + ${s2} + ${s3} + ${s4} = ${known}. English score = ${total} &minus; ${known} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Distance:', unit: 'm' },
        { key: 'b', label: '(b) Total palm trees:', unit: 'palm trees' },
      ],
      syllabusObj: [31, 143],
      variants: [
        [20, 10, 'tenth', 10, 100, 60],
        [25, 9, 'ninth', 10, 120, 80],
        [15, 12, 'twelfth', 5, 80, 50],
        [30, 8, 'eighth', 10, 90, 50],
        [18, 11, 'eleventh', 12, 120, 60],
        [24, 10, 'tenth', 8, 80, 48],
        [16, 9, 'ninth', 10, 110, 70],
        [20, 13, 'thirteenth', 15, 150, 90],
        [22, 11, 'eleventh', 10, 140, 60],
        [35, 7, 'seventh', 5, 75, 45],
        [12, 15, 'fifteenth', 8, 96, 64],
        [25, 12, 'twelfth', 10, 130, 70],
        [15, 14, 'fourteenth', 12, 108, 72],
        [20, 16, 'sixteenth', 10, 150, 80],
        [30, 11, 'eleventh', 5, 90, 60],
        [18, 10, 'tenth', 10, 110, 50],
      ],
      render([lightGap, nLights, ordWord, treeGap, parkL, parkW]) {
        const distA = (nLights - 1) * lightGap;
        const pathLen = 2 * parkL + parkW;
        const treesB = pathLen / treeGap + 1;
        const svg = `<svg viewBox="0 0 290 124" width="280" height="120" aria-label="Open 3-sided path around rectangular park">
          <polyline points="56,34 226,34 226,94 56,94" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="56" cy="34" r="5" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="56" cy="94" r="5" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="48" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">First</text>
          <text x="48" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">hole</text>
          <text x="48" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Last</text>
          <text x="48" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">hole</text>
          <text x="144" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkL} m</text>
          <text x="236" y="68" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkW} m</text>
          <text x="144" y="111" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkL} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">(a) Street lights along a straight road are ${lightGap} m apart. What is the distance between the first street light and the ${ordWord} street light? <span class="marks">(2 marks)</span></p>
            <p class="q-text">(b) A gardener decides to plant palm trees ${treeGap} m apart around a rectangular park. The park is ${parkL} m long and ${parkW} m wide. The diagram below shows where he digs the first and last holes for the first and last palm trees.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many palm trees does he plant ALTOGETHER? <span class="marks">(3 marks)</span></p>`,
          answer: { a: distA, b: treesB },
          solutionHtml: `<b>(a) ${distA} m</b> — Between the 1st and ${ordWord} light there are ${nLights} &minus; 1 = ${nLights - 1} spaces. Distance = ${nLights - 1} &times; ${lightGap} m = <b>${distA} m</b>.<br>
            <b>(b) ${treesB} palm trees</b> — Total path along the 3 sides = ${parkL} + ${parkW} + ${parkL} = ${pathLen} m. Spaces = ${pathLen} &divide; ${treeGap} = ${pathLen / treeGap}. Since it is an open path with a tree at both ends, total trees = ${pathLen / treeGap} + 1 = <b>${treesB}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total score:', unit: 'points' },
        { key: 'b_blue_n', label: '(b) Blue — Number of times:' },
        { key: 'b_blue_s', label: '(b) Blue — Score:' },
        { key: 'b_green_n', label: '(b) Green — Number of times:' },
        { key: 'b_green_s', label: '(b) Green — Score:' },
      ],
      syllabusObj: [31, 43],
      variants: [
        // [pB, pG, pR, nameA, gA, rA, nameB, redN, totalB, ansBlueN, ansGreenN]
        // Every variant has a UNIQUE positive integer solution (b >= 1, g >= 1) to b*pB + g*pG = totalB - redN*pR!
        [10, 20, 30, 'Tommy', 2, 1, 'Harry', 2, 100, 2, 1],
        [10, 20, 30, 'Devon', 3, 1, 'Kyle', 3, 120, 1, 1],
        [5, 10, 20, 'Mark', 2, 2, 'Paul', 3, 80, 2, 1],
        [5, 15, 25, 'Sam', 2, 1, 'Liam', 2, 75, 2, 1],
        [5, 15, 25, 'Ryan', 3, 1, 'Joel', 3, 105, 3, 1],
        [10, 25, 40, 'Omar', 2, 1, 'Carl', 2, 125, 2, 1],
        [10, 25, 40, 'Luke', 1, 2, 'Noah', 2, 135, 3, 1],
        [10, 30, 50, 'Ben', 2, 1, 'Owen', 2, 150, 2, 1],
        [10, 30, 50, 'Adam', 1, 2, 'Sean', 1, 110, 3, 1],
        [4, 8, 15, 'Ravi', 3, 2, 'Andre', 4, 76, 2, 1],
        [6, 12, 20, 'Caleb', 2, 2, 'Troy', 3, 84, 2, 1],
        [8, 16, 25, 'Ken', 2, 1, 'Rob', 2, 82, 2, 1],
        [10, 20, 40, 'John', 3, 1, 'Jeff', 2, 110, 1, 1],
        [15, 30, 50, 'Max', 2, 1, 'Leo', 2, 160, 2, 1],
        [5, 15, 30, 'Ian', 2, 2, 'Neil', 2, 80, 1, 1],
        [10, 25, 35, 'Eric', 2, 2, 'Alan', 2, 140, 2, 2],
      ],
      render([pB, pG, pR, nameA, gA, rA, nameB, redN, totalB, blueN, greenN]) {
        const ansA = gA * pG + rA * pR;
        const redS = redN * pR;
        const blueS = blueN * pB;
        const greenS = greenN * pG;
        const timesWord = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
        const svg = `<svg viewBox="0 0 320 144" width="308" height="138" aria-label="Dartboard with Blue, Green and Red rings">
          <defs><marker id="q42-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="84" cy="72" r="62" fill="#eff6ff" stroke="#111" stroke-width="1.4"/>
          <circle cx="84" cy="72" r="42" fill="#ecfdf5" stroke="#111" stroke-width="1.4"/>
          <circle cx="84" cy="72" r="21" fill="#fef2f2" stroke="#111" stroke-width="1.4"/>
          <line x1="184" y1="24" x2="108" y2="24" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="28" font-family="Times New Roman, serif" font-size="13" font-weight="700">Blue (${pB} points)</text>
          <line x1="184" y1="54" x2="118" y2="54" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="58" font-family="Times New Roman, serif" font-size="13" font-weight="700">Green (${pG} points)</text>
          <line x1="184" y1="84" x2="96" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="88" font-family="Times New Roman, serif" font-size="13" font-weight="700">Red (${pR} points)</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the number of points awarded for striking the colours on a dartboard.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) ${nameA} threw darts and struck green ${timesWord(gA)} and red ${timesWord(rA)}. What was ${nameA}'s TOTAL score? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) ${nameB} scored ${totalB} points by striking each colour <b>at least once</b>. Complete the score sheet below to show how ${nameB} scored the ${totalB} points. <span class="marks">(3 marks)</span></p>
            <table class="exam-table" style="width:310px;margin:8px 0 6px 24px;">
              <tr><th>Colour</th><th>Number of times</th><th>Score</th></tr>
              <tr><td>Blue</td><td>?</td><td>?</td></tr>
              <tr><td>Green</td><td>?</td><td>?</td></tr>
              <tr><td>Red</td><td>${redN}</td><td>${redS}</td></tr>
              <tr><th colspan="2" style="text-align:left;padding-left:10px;">Total</th><th>${totalB} points</th></tr>
            </table>`,
          answer: { a: ansA, b_blue_n: blueN, b_blue_s: blueS, b_green_n: greenN, b_green_s: greenS },
          solutionHtml: `<b>(a) ${ansA} points</b> — (${gA} &times; ${pG}) + (${rA} &times; ${pR}) = ${gA * pG} + ${rA * pR} = <b>${ansA} points</b>.<br>
            <b>(b)</b> Remaining points after Red = ${totalB} &minus; ${redS} = ${totalB - redS}. With at least 1 Blue (${pB}) and 1 Green (${pG}), the unique combination is: <b>Blue: ${blueN} times (${blueS})</b> and <b>Green: ${greenN} time${greenN === 1 ? '' : 's'} (${greenS})</b>. Check: ${blueS} + ${greenS} + ${redS} = ${totalB}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of hexagon:', unit: 'cm' },
        { key: 'b', label: '(b) Difference in perimeter:', unit: 'cm' },
      ],
      syllabusObj: [108, 142],
      variants: [
        ['Ken', 'Rob', 7], ['Mark', 'Paul', 5], ['Lisa', 'Tara', 6], ['Sam', 'Kyle', 8],
        ['Anna', 'Sara', 9], ['Devon', 'Ryan', 10], ['Nia', 'Zoe', 11], ['Adam', 'Ben', 12],
        ['Jade', 'Maya', 4], ['Owen', 'Noah', 13], ['Ria', 'Kira', 14], ['Luke', 'Sean', 15],
        ['Tina', 'Gina', 3], ['Liam', 'Troy', 16], ['Cora', 'Ella', 18], ['Omar', 'Carl', 20],
      ],
      render([n1, n2, side]) {
        const pHex = 6 * side;
        const pStrip = 8 * side;
        const diff = pStrip - pHex;
        // Hexagon (6 equilateral triangles) + Parallelogram strip (6 alternating equilateral triangles)
        const s = 30, h = s * Math.sqrt(3) / 2;
        const hx = 56, hy = 52;
        const hexVerts = [
          [hx + s, hy], [hx + s / 2, hy - h], [hx - s / 2, hy - h],
          [hx - s, hy], [hx - s / 2, hy + h], [hx + s / 2, hy + h],
        ];
        let hexSvg = `<polygon points="${hexVerts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        for (let i = 0; i < 6; i++) {
          hexSvg += `<line x1="${hx}" y1="${hy}" x2="${hexVerts[i][0].toFixed(1)}" y2="${hexVerts[i][1].toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
        }
        // Strip of 6 triangles (3 up, 3 down): bottom from x0 to x0 + 3s, top from x0 + s/2 to x0 + 3.5s
        const sx = 148, sy = 70;
        const bPts = [0, 1, 2, 3].map((i) => [sx + i * s, sy]);
        const tPts = [0, 1, 2, 3].map((i) => [sx + s / 2 + i * s, sy - h]);
        let stripSvg = `<polygon points="${bPts[0][0]},${bPts[0][1]} ${bPts[3][0]},${bPts[3][1]} ${tPts[3][0]},${tPts[3][1]} ${tPts[0][0]},${tPts[0][1]}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        for (let i = 0; i < 3; i++) {
          stripSvg += `<line x1="${bPts[i + 1][0]}" y1="${bPts[i + 1][1]}" x2="${tPts[i][0]}" y2="${tPts[i][1]}" stroke="#111" stroke-width="1.2"/>`;
          if (i < 2) stripSvg += `<line x1="${bPts[i + 1][0]}" y1="${bPts[i + 1][1]}" x2="${tPts[i + 1][0]}" y2="${tPts[i + 1][1]}" stroke="#111" stroke-width="1.2"/>`;
        }
        const svg = `<svg viewBox="0 0 296 108" width="288" height="105" aria-label="${n1} and ${n2} equilateral triangle shapes">
          ${hexSvg}
          <text x="${hx}" y="${(hy - h - 7).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${side} cm</text>
          <text x="${hx}" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${n1}</text>
          ${stripSvg}
          <text x="${(tPts[3][0] + 6).toFixed(1)}" y="${(sy - h / 2 + 4).toFixed(1)}" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${side} cm</text>
          <text x="${(sx + 1.75 * s).toFixed(1)}" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${n2}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${n1} and ${n2} each use six <b>equilateral</b> triangles to make the two shapes below. The triangles have sides which are ${side} cm long.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What is the perimeter of ${n1}'s shape? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) How much longer is the perimeter of ${n2}'s shape than ${n1}'s shape? <span class="marks">(3 marks)</span></p>`,
          answer: { a: pHex, b: diff },
          solutionHtml: `<b>(a) ${pHex} cm</b> — ${n1}'s hexagon has 6 outer sides: 6 &times; ${side} cm = <b>${pHex} cm</b>.<br>
            <b>(b) ${diff} cm</b> — ${n2}'s parallelogram has 8 outer sides (3 top + 3 bottom + 2 ends): 8 &times; ${side} = ${pStrip} cm. Difference = ${pStrip} &minus; ${pHex} = <b>${diff} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Discount:', prefix: '$' },
        { key: 'b', label: '(b) Selling price after discount:', prefix: '$' },
        { key: 'c', label: '(c) VAT paid:', prefix: '$' },
        { key: 'd', label: '(d) Final price:', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Mr John', 2000, 25, 15],
        ['Mrs Singh', 2400, 25, 15],
        ['Mr Ali', 3000, 20, 15],
        ['Ms Jones', 1600, 25, 15],
        ['Mr Persad', 4000, 15, 15],
        ['Mrs Brown', 2500, 20, 12],
        ['Mr Khan', 3200, 25, 15],
        ['Ms Peters', 1800, 10, 15],
        ['Mr Gomez', 2800, 25, 15],
        ['Mrs Clarke', 3600, 25, 15],
        ['Mr Ram', 2000, 20, 12.5],
        ['Ms Lewis', 4500, 20, 15],
        ['Mr Chin', 1500, 20, 15],
        ['Mrs Scott', 3500, 20, 15],
        ['Mr Thomas', 2200, 10, 15],
        ['Ms Charles', 4800, 25, 15],
      ],
      render([buyer, origPrice, discPct, vatPct]) {
        const discount = Number(((origPrice * discPct) / 100).toFixed(2));
        const selling = Number((origPrice - discount).toFixed(2));
        const vat = Number(((selling * vatPct) / 100).toFixed(2));
        const finalP = Number((selling + vat).toFixed(2));
        const svg = `<svg viewBox="0 0 280 124" width="268" height="118" aria-label="Television set with discount tag">
          <rect x="26" y="14" width="136" height="90" rx="10" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
          <rect x="36" y="24" width="116" height="66" rx="5" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="94" cy="97" r="3" fill="#111"/>
          <line x1="78" y1="104" x2="72" y2="114" stroke="#111" stroke-width="2"/>
          <line x1="110" y1="104" x2="116" y2="114" stroke="#111" stroke-width="2"/>
          <line x1="60" y1="114" x2="128" y2="114" stroke="#111" stroke-width="2"/>
          <!-- Discount banner -->
          <rect x="176" y="14" width="96" height="44" rx="4" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
          <text x="224" y="33" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">DISCOUNT</text>
          <text x="224" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${discPct}% OFF</text>
          <!-- Original price -->
          <rect x="176" y="66" width="96" height="40" rx="4" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="224" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">Original price</text>
          <text x="224" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${origPrice}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${buyer} bought the television set shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the discount in dollars. <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) What was the selling price of the television set AFTER the discount was given? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) After the discount was given, ${buyer} paid VAT at ${vatPct}%. How much VAT was paid? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(d) What was the FINAL price of the television set? <span class="marks">(1 mark)</span></p>`,
          answer: { a: discount, b: selling, c: vat, d: finalP },
          solutionHtml: `<b>(a) $${discount.toFixed(2)}</b> — ${discPct}% of $${origPrice} = <b>$${discount.toFixed(2)}</b>.<br>
            <b>(b) $${selling.toFixed(2)}</b> — $${origPrice} &minus; $${discount.toFixed(2)} = <b>$${selling.toFixed(2)}</b>.<br>
            <b>(c) $${vat.toFixed(2)}</b> — ${vatPct}% of $${selling.toFixed(2)} = <b>$${vat.toFixed(2)}</b>.<br>
            <b>(d) $${finalP.toFixed(2)}</b> — $${selling.toFixed(2)} + $${vat.toFixed(2)} = <b>$${finalP.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a)(i) Triangular faces:' },
        { key: 'a2', label: '(a)(ii) Rectangular faces:' },
        { key: 'b', label: '(b) Edges of given length:' },
        { key: 'c', label: '(c) Length of each smaller prism:', unit: 'cm' },
      ],
      syllabusObj: [102, 162],
      variants: [
        [45, 90, 10], [36, 72, 12], [48, 96, 16], [40, 120, 15],
        [60, 150, 25], [42, 84, 14], [54, 108, 12], [32, 80, 10],
        [50, 100, 20], [64, 128, 16], [35, 105, 15], [56, 112, 14],
        [72, 144, 18], [30, 90, 15], [44, 88, 22], [63, 126, 18],
      ],
      render([len, vol, smallVol]) {
        const pieces = vol / smallVol;
        const smallLen = len / pieces;
        const svg = `<svg viewBox="0 0 265 112" width="256" height="108" aria-label="Triangular prism of length ${len} cm">
          <!-- Front triangle -->
          <polygon points="22,82 54,32 82,82" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
          <!-- Visible edges to back -->
          <line x1="54" y1="32" x2="206" y2="16" stroke="#111" stroke-width="1.5"/>
          <line x1="82" y1="82" x2="234" y2="66" stroke="#111" stroke-width="1.5"/>
          <line x1="206" y1="16" x2="234" y2="66" stroke="#111" stroke-width="1.5"/>
          <!-- Hidden dashed edges -->
          <line x1="22" y1="82" x2="174" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="174" y1="66" x2="234" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="206" y1="16" x2="174" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <text x="168" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a triangular prism.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) How many faces of the prism are: (i) triangular? <span class="marks">(1 mark)</span> &nbsp; (ii) rectangular? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) How many edges have a length of ${len} cm? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) The volume of the prism is ${vol} cm&sup3;. It is cut into <b>identical</b> prisms each of volume ${smallVol} cm&sup3;. What is the length of EACH of the smaller prisms? <span class="marks">(2 marks)</span></p>`,
          answer: { a1: 2, a2: 3, b: 3, c: smallLen },
          solutionHtml: `<b>(a)(i) 2</b> triangular faces (the two ends); <b>(a)(ii) 3</b> rectangular faces.<br>
            <b>(b) 3</b> — There are 3 parallel edges running the ${len} cm length of the prism.<br>
            <b>(c) ${smallLen} cm</b> — Number of smaller prisms = ${vol} &divide; ${smallVol} = ${pieces}. Length of each = ${len} &divide; ${pieces} = <b>${smallLen} cm</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean age:', unit: 'years' },
        { key: 'b', label: '(b) Year born:' },
      ],
      syllabusObj: [180, 188],
      variants: [
        // [[n1,a1], [n2,a2], [n3,a3], [n4,a4], month, refYear, refAgeOfN2] -> n4 is older than n2
        [['Stacy', 6], ['Lauren', 8], ['Jessica', 6], ['Roshan', 12], 'May', 2006, 6],
        [['Asha', 7], ['Kira', 9], ['Maya', 6], ['Devon', 14], 'April', 2008, 7],
        [['Lisa', 5], ['Nadia', 8], ['Zara', 7], ['Kyle', 12], 'June', 2007, 5],
        [['Sara', 8], ['Tasha', 10], ['Priya', 6], ['Liam', 16], 'March', 2009, 8],
        [['Cora', 4], ['Jade', 7], ['Ella', 7], ['Andre', 14], 'July', 2005, 4],
        [['Ria', 6], ['Sonia', 9], ['Tina', 5], ['Marcus', 12], 'August', 2008, 6],
        [['Gina', 8], ['Anna', 6], ['Beth', 8], ['Joel', 10], 'February', 2006, 5],
        [['Dina', 9], ['Fay', 7], ['Hana', 6], ['Omar', 14], 'October', 2007, 6],
        [['Lana', 5], ['Rita', 8], ['Vera', 9], ['Caleb', 14], 'May', 2009, 7],
        [['Nia', 7], ['Zoe', 6], ['Mia', 7], ['Ryan', 12], 'January', 2006, 4],
        [['Kaye', 10], ['Pia', 8], ['Sia', 6], ['Noah', 12], 'September', 2008, 7],
        [['Eva', 6], ['Amy', 9], ['Joy', 7], ['Luke', 14], 'November', 2007, 6],
        [['Kim', 8], ['Sue', 7], ['Bea', 9], ['Sam', 12], 'March', 2005, 5],
        [['Ada', 5], ['May', 9], ['Ivy', 6], ['Carl', 16], 'April', 2008, 8],
        [['Una', 7], ['Lea', 8], ['Fae', 9], ['Owen', 12], 'June', 2006, 6],
        [['Roe', 4], ['Liv', 10], ['Rae', 8], ['Sean', 14], 'July', 2009, 8],
      ],
      render([c1, c2, c3, c4, month, refYear, refAge], S) {
        const cats = [c1, c2, c3, c4];
        const sumAges = c1[1] + c2[1] + c3[1] + c4[1];
        const meanAge = sumAges / 4;
        const maxAge = Math.max(c1[1], c2[1], c3[1], c4[1]);
        const yMax = Math.ceil((maxAge + 2) / 2) * 2;
        const ageDiff = c4[1] - c2[1];
        const n2Born = refYear - refAge;
        const n4Born = n2Born - ageDiff;
        return {
          promptHtml: `<p class="q-text">The bar graph below shows the ages of four cousins.</p>`,
          diagramHtml: `${S.barChart('Ages of Four Cousins', 'Names of Cousins', 'Ages (years)', cats, yMax, 2)}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What is the mean age of the four children, in years? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) Both ${c2[0]} and ${c4[0]} were born in ${month}. In ${month} ${refYear} ${c2[0]} was ${refAge} years old. In what year was ${c4[0]} born? <span class="marks">(3 marks)</span></p>`,
          answer: { a: meanAge, b: n4Born },
          solutionHtml: `<b>(a) ${meanAge} years</b> — Mean = (${c1[1]} + ${c2[1]} + ${c3[1]} + ${c4[1]}) &divide; 4 = ${sumAges} &divide; 4 = <b>${meanAge} years</b>.<br>
            <b>(b) ${n4Born}</b> — In ${month} ${refYear}, ${c2[0]} was ${refAge}, so ${c2[0]} was born in ${refYear} &minus; ${refAge} = ${n2Born}. From the graph, ${c4[0]} is ${c4[1]} &minus; ${c2[1]} = ${ageDiff} years older than ${c2[0]}, so ${c4[0]} was born in ${n2Born} &minus; ${ageDiff} = <b>${n4Born}</b>.`,
        };
      },
    },
  ],
};
