/**
 * ============================================================================
 * T&T SEA 2012 Mathematics (04234011/T&T SEA 2012) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2012,
  code: '04234011/T&T SEA 2012',
  title: 'T&T SEA 2012 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [847, 502], [635, 423], [758, 341], [914, 265],
        [562, 716], [829, 450], [673, 514], [946, 321],
        [485, 604], [738, 541], [864, 315], [592, 607],
        [719, 470], [853, 624], [648, 731], [925, 463],
      ],
      render([a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text"><b>ADD:</b></p>
            <div style="font-family:'Times New Roman',serif;font-size:18px;font-weight:700;display:inline-block;margin:6px 0 6px 48px;text-align:right;line-height:1.5;">
              <div>${a}</div>
              <div style="border-bottom:1.6px solid #111;padding-bottom:2px;">+ &nbsp;${b}</div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [816, 4], [615, 3], [520, 5], [624, 6],
        [721, 7], [832, 8], [927, 9], [828, 4],
        [918, 3], [630, 6], [735, 7], [848, 8],
        [936, 9], [545, 5], [428, 4], [924, 3],
      ],
      render([dividend, divisor]) {
        const ans = dividend / divisor;
        return {
          promptHtml: `<p class="q-text"><b>DIVIDE:</b></p>
            <div style="font-family:'Times New Roman',serif;font-size:18px;font-weight:700;display:inline-flex;align-items:center;margin:8px 0 6px 36px;">
              <span style="padding-right:6px;">${divisor}</span>
              <span style="border-left:1.6px solid #111;border-top:1.6px solid #111;padding:2px 14px 2px 8px;letter-spacing:3px;">${dividend}</span>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${dividend} &divide; ${divisor} = <b>${ans}</b> (remember the 0 placeholder in the tens column).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [2, 6, 0, 3, 7], [4, 5, 0, 8, 2], [3, 0, 7, 4, 9], [5, 8, 0, 6, 1],
        [7, 2, 0, 5, 4], [6, 0, 4, 3, 8], [8, 3, 0, 9, 5], [1, 9, 0, 7, 6],
        [9, 4, 0, 2, 3], [4, 0, 8, 5, 1], [6, 7, 0, 1, 9], [3, 5, 0, 4, 8],
        [5, 0, 9, 6, 2], [7, 1, 0, 8, 5], [8, 6, 0, 3, 4], [2, 9, 0, 5, 7],
      ],
      render([d4, d3, d2, d1, d0]) {
        const places = [
          [d4, '10 000', 10000],
          [d3, '1000', 1000],
          [d2, '100', 100],
          [d1, '10', 10],
          [d0, '1', 1],
        ];
        const expr = places
          .filter(([d]) => d > 0)
          .map(([d, lbl]) => `(${d} &times; ${lbl})`)
          .join(' + ');
        const ans = d4 * 10000 + d3 * 1000 + d2 * 100 + d1 * 10 + d0;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral which represents</p>
            <p class="q-text" style="margin-left:14px;">${expr}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Sum each place value (keeping 0 for any omitted place): <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [8, [0, 3, 7]], [8, [0, 2, 5, 7]], [8, [1, 4, 6]], [8, [0, 1, 3, 5, 6]],
        [6, [0, 3]], [6, [0, 2, 5]], [6, [1, 2, 4, 5]], [6, [0, 4, 5]],
        [10, [0, 3, 6]], [10, [0, 2, 5, 8]], [10, [1, 3, 5, 7, 9]], [10, [0, 1, 4, 7, 8, 9]],
        [8, [2, 6]], [8, [0, 1, 2, 4, 5, 7]], [10, [0, 4, 7, 9]], [6, [0, 1, 3, 4, 5]],
      ],
      render([total, shaded]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const num = shaded.length;
        const g = gcd(num, total);
        const rn = num / g, rd = total / g;
        const w = 44, h = 44, ox = 20, oy = 12;
        const shadedSet = new Set(shaded);
        let polys = '';
        for (let i = 0; i < total; i++) {
          const k = Math.floor(i / 2);
          let pts;
          if (i % 2 === 0) {
            // Upward triangle: bottom-left, top, bottom-right
            const x1 = ox + k * w, x2 = ox + k * w + w / 2, x3 = ox + (k + 1) * w;
            pts = `${x1},${oy + h} ${x2},${oy} ${x3},${oy + h}`;
          } else {
            // Downward triangle: top-left, top-right, bottom
            const x1 = ox + k * w + w / 2, x2 = ox + (k + 1) * w + w / 2, x3 = ox + (k + 1) * w;
            pts = `${x1},${oy} ${x2},${oy} ${x3},${oy + h}`;
          }
          const fill = shadedSet.has(i) ? 'url(#hatch-q4)' : '#fff';
          polys += `<polygon points="${pts}" fill="${fill}" stroke="#111" stroke-width="1.4"/>`;
        }
        const svgW = ox * 2 + (total / 2) * w + w / 2;
        const simpNote = g > 1 ? ` = <b>${rn}/${rd}</b>` : '';
        return {
          promptHtml: '<p class="q-text">What <b>FRACTION</b> of the whole shape is shaded?</p>',
          diagramHtml: `<svg viewBox="0 0 ${svgW} ${oy * 2 + h}" width="${Math.min(340, svgW * 1.15)}" height="76" aria-label="Shaded triangles fraction">
            <defs>
              <pattern id="hatch-q4" width="6" height="6" patternTransform="rotate(28 0 0)" patternUnits="userSpaceOnUse">
                <rect width="6" height="6" fill="#e5e7eb"/>
                <line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1.1"/>
              </pattern>
            </defs>
            ${polys}
          </svg>`,
          answer: { str: `${rn}/${rd}`, dec: num / total },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — ${num} out of ${total} equal triangles are shaded: ${num}/${total}${simpNote}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [5, 3, 4], [4, 2, 3], [6, 1, 5], [3, 5, 8],
        [7, 2, 5], [4, 5, 6], [8, 1, 3], [5, 3, 7],
        [6, 5, 9], [9, 1, 4], [3, 4, 5], [7, 3, 8],
        [4, 3, 5], [8, 2, 7], [5, 5, 6], [6, 3, 4],
      ],
      render([w, n, d], S) {
        const imp = w * d + n;
        return {
          promptHtml: `<p class="q-text">Express ${S.mixed(w, n, d)} as an <b>IMPROPER</b> fraction.</p>`,
          diagramHtml: '',
          answer: [`${imp}/${d}`, new RegExp(`^\\s*${imp}\\s*/\\s*${d}\\s*$`)],
          solutionHtml: `<b>Answer: ${imp}/${d}</b> — (${w} &times; ${d}) + ${n} = ${imp}, giving <b>${imp}/${d}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'oranges',
      syllabusObj: [58, 60],
      variants: [
        ['Kerry', 120, 5, 8], ['Ria', 96, 3, 8], ['Devon', 140, 3, 7],
        ['Nadia', 150, 2, 5], ['Tariq', 108, 5, 9], ['Sonia', 84, 5, 6],
        ['Kevin', 160, 3, 8], ['Priya', 135, 4, 9], ['Marcus', 112, 3, 7],
        ['Alicia', 125, 3, 5], ['Kyle', 144, 7, 12], ['Dana', 105, 2, 7],
        ['Rohan', 132, 5, 12], ['Meera', 90, 4, 9], ['Liam', 128, 5, 8],
        ['Tessa', 117, 4, 9],
      ],
      render([name, total, n, d], S) {
        const ans = (total / d) * n;
        const pron = ['Kerry', 'Devon', 'Tariq', 'Kevin', 'Marcus', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} has ${total} oranges. ${pron} sells ${S.frac(n, d)} of them.<br>How many oranges does ${name} sell?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} oranges</b> — ${n}/${d} &times; ${total} = ${n} &times; ${total / d} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [13, 37, 38],
      variants: [
        [[1, 4, 9, 16], 25, 'Square numbers: 1², 2², 3², 4², 5² = 25'],
        [[4, 9, 16, 25], 36, 'Square numbers: 2², 3², 4², 5², 6² = 36'],
        [[9, 16, 25, 36], 49, 'Square numbers: 3², 4², 5², 6², 7² = 49'],
        [[16, 25, 36, 49], 64, 'Square numbers: 4², 5², 6², 7², 8² = 64'],
        [[25, 36, 49, 64], 81, 'Square numbers: 5², 6², 7², 8², 9² = 81'],
        [[36, 49, 64, 81], 100, 'Square numbers: 6², 7², 8², 9², 10² = 100'],
        [[49, 64, 81, 100], 121, 'Square numbers: 7², 8², 9², 10², 11² = 121'],
        [[64, 81, 100, 121], 144, 'Square numbers: 8², 9², 10², 11², 12² = 144'],
        [[1, 3, 6, 10], 15, 'Triangular numbers (+2, +3, +4, +5): 10 + 5 = 15'],
        [[3, 6, 10, 15], 21, 'Triangular numbers (+3, +4, +5, +6): 15 + 6 = 21'],
        [[2, 5, 10, 17], 26, 'n² + 1 (+3, +5, +7, +9): 17 + 9 = 26'],
        [[3, 6, 11, 18], 27, 'n² + 2 (+3, +5, +7, +9): 18 + 9 = 27'],
        [[2, 6, 12, 20], 30, 'n(n+1) (+4, +6, +8, +10): 20 + 10 = 30'],
        [[5, 8, 13, 20], 29, 'Add consecutive odd numbers (+3, +5, +7, +9): 20 + 9 = 29'],
        [[2, 8, 18, 32], 50, '2 × n² (2×1, 2×4, 2×9, 2×16, 2×25 = 50)'],
        [[4, 16, 36, 64], 100, 'Even square numbers: 2², 4², 6², 8², 10² = 100'],
      ],
      render([seq, ans, reason]) {
        const bw = 64, bh = 24, stepX = 32, stepY = 24;
        let boxes = '';
        for (let i = 0; i < 5; i++) {
          const x = 16 + i * stepX;
          const y = 114 - i * stepY;
          const val = i < 4 ? seq[i] : '';
          boxes += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.35"/>`;
          if (val !== '') {
            boxes += `<text x="${x + bw / 2}" y="${y + 17}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${val}</text>`;
          }
        }
        return {
          promptHtml: '<p class="q-text">Complete the number pattern below.</p>',
          diagramHtml: `<svg viewBox="0 0 240 148" width="225" height="138" aria-label="Number pattern staircase">${boxes}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${reason}.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [3, 'Add', 12, 42], [4, 'Add', 15, 47], [5, 'Add', 18, 63], [3, 'Subtract', 9, 33],
        [6, 'Add', 14, 62], [4, 'Subtract', 12, 36], [7, 'Add', 11, 60], [5, 'Subtract', 15, 50],
        [8, 'Add', 16, 72], [3, 'Add', 21, 57], [6, 'Subtract', 18, 48], [9, 'Add', 13, 67],
        [4, 'Add', 24, 80], [5, 'Add', 25, 95], [7, 'Subtract', 14, 49], [8, 'Subtract', 20, 60],
      ],
      render([mult, op, num, res]) {
        const mid = op === 'Add' ? res - num : res + num;
        const ans = mid / mult;
        const invOp = op === 'Add' ? '&minus;' : '+';
        return {
          promptHtml: '<p class="q-text">Write the correct number in the circle to give the result shown.</p>',
          diagramHtml: `<svg viewBox="0 0 150 245" width="142" height="232" aria-label="Function machine flowchart">
            <circle cx="75" cy="24" r="18" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M70 48 L80 48 L80 62 L86 62 L75 73 L64 62 L70 62 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <rect x="38" y="76" width="74" height="36" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Multiply</text>
            <text x="75" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">by ${mult}</text>
            <path d="M70 116 L80 116 L80 128 L86 128 L75 139 L64 128 L70 128 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <polygon points="44,142 106,142 75,186" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="158" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${op}</text>
            <text x="75" y="171" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${num}</text>
            <path d="M70 189 L80 189 L80 200 L86 200 L75 210 L64 200 L70 200 Z" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
            <rect x="38" y="213" width="74" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="75" y="232" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${res}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: (${res} ${invOp} ${num}) &divide; ${mult} = ${mid} &divide; ${mult} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'coins',
      syllabusObj: [14, 15, 88],
      variants: [
        ['Nikki', 7.00, 25], ['Maya', 9.00, 25], ['Toby', 6.50, 25], ['Zara', 8.25, 25],
        ['Ravi', 4.50, 10], ['Sasha', 6.00, 25], ['Andre', 5.75, 25], ['Leah', 11.00, 25],
        ['Kiran', 3.80, 10], ['Chloe', 12.50, 25], ['Joel', 4.25, 25], ['Nia', 10.75, 25],
        ['Shane', 5.40, 10], ['Rhea', 13.00, 25], ['Devon', 9.50, 25], ['Anya', 7.75, 25],
      ],
      render([name, total, coin]) {
        const cents = Math.round(total * 100);
        const ans = cents / coin;
        const pron = ['Toby', 'Ravi', 'Andre', 'Kiran', 'Joel', 'Shane', 'Devon'].includes(name) ? ['his', 'he'] : ['her', 'she'];
        return {
          promptHtml: `<p class="q-text">${name} has a total of $${total.toFixed(2)} in ${pron[0]} piggy bank. If ${pron[1]} only saves ${coin}&cent; coins, how many ${coin}&cent; coins does ${pron[1]} have?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} coins</b> — $${total.toFixed(2)} = ${cents}&cent;; ${cents} &divide; ${coin} = <b>${ans}</b> coins.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 140],
      variants: [
        [4, 15], [4, 18], [4, 22], [4, 13],
        [4, 25], [3, 19], [5, 14], [6, 12],
        [4, 27], [3, 24], [5, 17], [6, 15],
        [4, 32], [5, 11], [6, 18], [4, 19],
      ],
      render([sides, len]) {
        const ans = sides * len;
        let shapeSvg;
        if (sides === 4) {
          shapeSvg = `<polygon points="36,104 66,24 174,24 144,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="184" y1="26" x2="154" y2="104" stroke="#111" stroke-width="1.2" marker-start="url(#p-s)" marker-end="url(#p-e)"/>
            <text x="176" y="70" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else if (sides === 3) {
          shapeSvg = `<polygon points="105,18 46,110 164,110" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="150" y="64" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else if (sides === 5) {
          shapeSvg = `<polygon points="105,16 164,56 142,114 68,114 46,56" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="164" y="92" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        } else {
          shapeSvg = `<polygon points="75,20 135,20 165,66 135,112 75,112 45,66" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="164" y="46" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>`;
        }
        return {
          promptHtml: '<p class="q-text">The shape below has sides that are all equal.<br>What is the perimeter of this shape?</p>',
          diagramHtml: `<svg viewBox="0 0 240 124" width="225" height="116" aria-label="Equal-sided polygon">
            <defs>
              <marker id="p-s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
              <marker id="p-e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
            </defs>
            ${shapeSvg}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${sides} equal sides &times; ${len} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [12, 37, 150],
      variants: [
        [11], [9], [12], [8], [7], [13], [14], [15],
        [6], [10], [16], [17], [18], [19], [20], [5],
      ],
      render([side]) {
        const area = side * side;
        return {
          promptHtml: `<p class="q-text">The area of a square is ${area} cm<sup>2</sup>. Calculate the length of <b>ONE</b> of its sides.</p>`,
          diagramHtml: '',
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — Side = &radic;${area} = <b>${side} cm</b> (since ${side} &times; ${side} = ${area}).`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'mixed_number', unit: 'hours',
      syllabusObj: [173, 174],
      variants: [
        ['Karen', 'Rio Claro', 'Port-of-Spain', 205],
        ['Marcus', 'San Fernando', 'Arima', 150],
        ['Priya', 'Point Fortin', 'Chaguanas', 165],
        ['Devon', 'Sangre Grande', 'Couva', 195],
        ['Sasha', 'Mayaro', 'Port-of-Spain', 210],
        ['Ravi', 'Princes Town', 'Tunapuna', 135],
        ['Nadia', 'Siparia', 'San Juan', 140],
        ['Kevin', 'Toco', 'Arima', 170],
        ['Alicia', 'Penal', 'Port-of-Spain', 225],
        ['Tariq', 'La Brea', 'Chaguanas', 155],
        ['Meera', 'Cedros', 'San Fernando', 190],
        ['Kyle', 'Maracas', 'Couva', 160],
        ['Tessa', 'Blanchisseuse', 'Arima', 145],
        ['Rohan', 'Guayaguayare', 'Chaguanas', 230],
        ['Chloe', 'Scarborough', 'Charlotteville', 105],
        ['Liam', 'Fyzabad', 'Port-of-Spain', 185],
      ],
      render([name, from, to, mins]) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const h = Math.floor(mins / 60);
        const rem = mins % 60;
        const g = gcd(rem, 60);
        const rn = rem / g, rd = 60 / g;
        const str = rem === 0 ? `${h}` : `${h} ${rn}/${rd}`;
        const pron = ['Marcus', 'Devon', 'Ravi', 'Kevin', 'Tariq', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s journey from ${from} to ${to} took ${mins} minutes. How many <b>HOURS</b> did ${pron} journey take?</p>`,
          diagramHtml: '',
          answer: { str, dec: mins / 60 },
          solutionHtml: `<b>Answer: ${str} hours</b> — ${mins} &divide; 60 = ${h} remainder ${rem} = ${h} ${rem}/60 = <b>${str} hours</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'pencils',
      syllabusObj: [29, 88],
      variants: [
        ['Lisle', 6.00, 1.25], ['Amir', 8.00, 1.50], ['Sonia', 10.00, 1.75],
        ['Jaden', 9.00, 1.25], ['Kira', 7.50, 1.20], ['Omar', 11.00, 1.50],
        ['Leah', 12.00, 2.25], ['Dane', 8.50, 1.25], ['Nia', 15.00, 2.40],
        ['Caleb', 14.00, 2.50], ['Zoe', 9.50, 1.75], ['Ryan', 13.00, 2.25],
        ['Talia', 7.00, 1.30], ['Evan', 16.00, 2.75], ['Mina', 10.50, 1.60],
        ['Seth', 18.00, 3.25],
      ],
      render([name, cash, price]) {
        const ans = Math.floor(cash / price + 1e-9);
        const spent = ans * price;
        const left = cash - spent;
        return {
          promptHtml: `<p class="q-text">${name} has $${cash.toFixed(2)}. Pencils are sold at $${price.toFixed(2)} each. What is the <b>GREATEST</b> number of pencils that ${name} can buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pencils</b> — ${ans} &times; $${price.toFixed(2)} = $${spent.toFixed(2)} (change $${left.toFixed(2)}, which is less than $${price.toFixed(2)}).`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [24, 88, 96],
      variants: [
        ['Ron', 'Mac', 4, 3.00, 5, 4.00],
        ['Sam', 'Leo', 4, 3.60, 5, 4.00],
        ['Ava', 'Mia', 3, 2.40, 4, 3.00],
        ['Ben', 'Dan', 5, 3.50, 4, 3.20],
        ['Zoe', 'Kim', 6, 4.80, 5, 4.50],
        ['Ian', 'Roy', 4, 5.00, 5, 6.00],
        ['Joy', 'Fay', 3, 3.30, 5, 5.00],
        ['Max', 'Eli', 5, 4.50, 6, 6.00],
        ['Nia', 'Tia', 4, 2.80, 3, 2.40],
        ['Jay', 'Ray', 6, 5.40, 4, 3.20],
        ['Eva', 'Lia', 5, 6.25, 4, 5.20],
        ['Ned', 'Ted', 3, 2.70, 5, 4.00],
        ['Amy', 'Bea', 4, 4.40, 6, 7.20],
        ['Ken', 'Rex', 5, 3.75, 4, 3.40],
        ['Sue', 'Pam', 6, 7.50, 5, 6.00],
        ['Gus', 'Hal', 3, 4.20, 4, 5.20],
      ],
      render([pA, pB, qA, cA, qB, cB]) {
        const uA = cA / qA, uB = cB / qB;
        const winner = uA < uB ? pA : pB;
        const winStall = uA < uB ? 'Stall A' : 'Stall B';
        const drawMangoes = (n, x0) => {
          let s = '';
          for (let i = 0; i < n; i++) {
            const cx = x0 + 24 + (i % 4) * 24 + (i >= 4 ? 12 : 0);
            const cy = i < 4 ? 32 : 16;
            s += `<ellipse cx="${cx}" cy="${cy}" rx="8.5" ry="11" transform="rotate(14 ${cx} ${cy})" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          }
          return s;
        };
        return {
          promptHtml: `<p class="q-text">${pA} purchased ${qA} mangoes from Stall A and ${pB} purchased ${qB} mangoes from Stall B.<br>Who bought the mangoes at a cheaper rate?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 116" width="320" height="110" aria-label="Mango stalls comparison">
            ${drawMangoes(qA, 16)}
            <path d="M12 104 L20 46 Q85 40 144 46 L152 104 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="82" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stall A</text>
            <text x="82" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${qA} for $${cA.toFixed(2)}</text>
            ${drawMangoes(qB, 184)}
            <path d="M180 104 L188 46 Q253 40 312 46 L320 104 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="250" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stall B</text>
            <text x="250" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${qB} for $${cB.toFixed(2)}</text>
          </svg>`,
          answer: [winner, winStall],
          solutionHtml: `<b>Answer: ${winner}</b> — ${pA} paid $${cA.toFixed(2)} &divide; ${qA} = $${uA.toFixed(2)}/mango; ${pB} paid $${cB.toFixed(2)} &divide; ${qB} = $${uB.toFixed(2)}/mango. <b>${winner}</b> (${winStall}) paid less per mango.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [156, 162],
      variants: [
        ['Soft Drink', 1, 4, 'Orange Juice', 275],
        ['Soft Drink', 1, 2, 'Orange Juice', 450],
        ['Water', 3, 4, 'Apple Juice', 800],
        ['Milk', 1, 4, 'Grape Juice', 220],
        ['Soft Drink', 2, 5, 'Mango Juice', 425],
        ['Water', 3, 5, 'Orange Juice', 550],
        ['Lemonade', 1, 2, 'Pineapple Juice', 525],
        ['Soft Drink', 3, 4, 'Apple Juice', 720],
        ['Milk', 1, 5, 'Orange Juice', 240],
        ['Water', 2, 5, 'Berry Juice', 380],
        ['Soft Drink', 4, 5, 'Mango Juice', 850],
        ['Lemonade', 1, 4, 'Guava Juice', 210],
        ['Milk', 3, 5, 'Apple Juice', 625],
        ['Water', 1, 2, 'Orange Juice', 480],
        ['Soft Drink', 3, 4, 'Pineapple Juice', 775],
        ['Milk', 4, 5, 'Grape Juice', 760],
      ],
      render([bName, n, d, cName, cMl]) {
        const bMl = (1000 * n) / d;
        const win = cMl > bMl ? cName : bName;
        const bWords = bName.split(' '), cWords = cName.split(' ');
        return {
          promptHtml: '<p class="q-text">Two containers are shown below. Which container holds more?</p>',
          diagramHtml: `<svg viewBox="0 0 280 156" width="265" height="148" aria-label="Liquid containers">
            <rect x="64" y="10" width="22" height="10" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <path d="M67 20 L67 34 L50 56 L50 136 Q50 144 62 144 L88 144 Q100 144 100 136 L100 56 L83 34 L83 20 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="50" y="70" width="50" height="32" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="75" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${bWords[0]}</text>
            <text x="75" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${bWords[1] || ''}</text>
            <text x="64" y="119" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${n}</text>
            <line x1="58" y1="122" x2="70" y2="122" stroke="#111" stroke-width="1.1"/>
            <text x="64" y="133" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${d}</text>
            <text x="84" y="126" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Litre</text>

            <ellipse cx="196" cy="52" rx="34" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M162 52 L162 136 A34 10 0 0 0 230 136 L230 52" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="162" y1="76" x2="230" y2="76" stroke="#111" stroke-width="1.1"/>
            <line x1="162" y1="108" x2="230" y2="108" stroke="#111" stroke-width="1.1"/>
            <text x="196" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${cWords[0]}</text>
            <text x="196" y="103" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${cWords[1] || ''}</text>
            <text x="196" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${cMl} ml</text>
          </svg>`,
          answer: [win, `${win} container`, win.split(' ')[0]],
          solutionHtml: `<b>Answer: ${win}</b> — ${n}/${d} Litre = ${bMl} ml vs ${cMl} ml. Since ${Math.max(bMl, cMl)} ml &gt; ${Math.min(bMl, cMl)} ml, <b>${win}</b> holds more.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['sq_pyr_star'], ['cube_cross'], ['cuboid_std'], ['tri_prism_1'],
        ['cylinder_1'], ['tetrahedron'], ['cone_net'], ['cube_t'],
        ['cube_z'], ['sq_pyr_fan'], ['cuboid_tall'], ['tri_prism_2'],
        ['cylinder_2'], ['rect_pyr'], ['cube_stair'], ['tri_prism_3'],
      ],
      render([kind]) {
        const map = {
          sq_pyr_star: {
            ans: ['Square-based pyramid', 'Square pyramid', 'Pyramid'],
            svg: `<rect x="85" y="55" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,55 125,55 105,15" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="125,55 125,95 165,75" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,95 125,95 105,135" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="85,55 85,95 45,75" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: 'A square base with 4 congruent triangular faces folds into a <b>square-based pyramid</b>.',
          },
          cube_cross: {
            ans: ['Cube'],
            svg: `<rect x="90" y="15" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="58" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="122" y="47" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="79" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="90" y="111" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a cross net fold into a <b>cube</b>.',
          },
          cuboid_std: {
            ans: ['Cuboid', 'Rectangular prism'],
            svg: `<rect x="85" y="16" width="44" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="61" y="40" width="24" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="40" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="129" y="40" width="24" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="84" width="44" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="85" y="108" width="44" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 rectangular faces fold into a <b>cuboid</b> (rectangular prism).',
          },
          tri_prism_1: {
            ans: ['Triangular prism'],
            svg: `<rect x="46" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="86" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="126" y="54" width="40" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="86,54 126,54 106,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="86,98 126,98 106,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangular faces and 2 triangular bases fold into a <b>triangular prism</b>.',
          },
          cylinder_1: {
            ans: ['Cylinder'],
            svg: `<rect x="48" y="52" width="114" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="31" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="119" r="21" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 curved rectangular body and 2 circular ends fold into a <b>cylinder</b>.',
          },
          tetrahedron: {
            ans: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'],
            svg: `<polygon points="105,24 55,112 155,112" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="80,68 130,68 105,112" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '4 equilateral triangular faces fold into a <b>triangular-based pyramid</b> (tetrahedron).',
          },
          cone_net: {
            ans: ['Cone'],
            svg: `<path d="M105 92 L58 34 A74 74 0 0 1 152 34 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="105" cy="116" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: 'A circular sector and 1 circular base fold into a <b>cone</b>.',
          },
          cube_t: {
            ans: ['Cube'],
            svg: `<rect x="50" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="110" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="140" y="34" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="64" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="80" y="94" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a T-net fold into a <b>cube</b>.',
          },
          cube_z: {
            ans: ['Cube'],
            svg: `<rect x="44" y="42" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="74" y="42" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="74" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="104" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="104" y="102" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="134" y="72" width="30" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares fold into a <b>cube</b>.',
          },
          sq_pyr_fan: {
            ans: ['Square-based pyramid', 'Square pyramid', 'Pyramid'],
            svg: `<rect x="76" y="76" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="76,76 120,76 98,32" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="76,76 98,32 52,44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="120,76 98,32 144,44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="120,76 120,120 162,98" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 square base and 4 congruent triangles fold into a <b>square-based pyramid</b>.',
          },
          cuboid_tall: {
            ans: ['Cuboid', 'Rectangular prism'],
            svg: `<rect x="38" y="46" width="34" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="72" y="46" width="24" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="46" width="34" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="130" y="46" width="24" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="38" y="22" width="34" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="104" width="34" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 rectangular faces fold into a <b>cuboid</b> (rectangular prism).',
          },
          tri_prism_2: {
            ans: ['Triangular prism'],
            svg: `<rect x="52" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="88" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="124" y="48" width="36" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="52,48 88,48 70,16" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="124,102 160,102 142,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangles and 2 triangles fold into a <b>triangular prism</b>.',
          },
          cylinder_2: {
            ans: ['Cylinder'],
            svg: `<rect x="44" y="54" width="122" height="42" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="72" cy="34" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <circle cx="138" cy="116" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 rectangle and 2 congruent circles fold into a <b>cylinder</b>.',
          },
          rect_pyr: {
            ans: ['Rectangular-based pyramid', 'Rectangular pyramid', 'Pyramid'],
            svg: `<rect x="74" y="58" width="62" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,58 136,58 105,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,94 136,94 105,134" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="74,58 74,94 34,76" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="136,58 136,94 176,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '1 rectangular base and 4 triangular faces fold into a <b>rectangular-based pyramid</b>.',
          },
          cube_stair: {
            ans: ['Cube'],
            svg: `<rect x="40" y="28" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="68" y="28" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="68" y="56" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="56" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="96" y="84" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="124" y="84" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '6 congruent squares in a staircase net fold into a <b>cube</b>.',
          },
          tri_prism_3: {
            ans: ['Triangular prism'],
            svg: `<rect x="46" y="52" width="42" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="88" y="52" width="32" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="120" y="52" width="42" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="88,52 120,52 104,16" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="88,98 120,98 104,134" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
            sol: '3 rectangular faces and 2 isosceles triangular bases fold into a <b>triangular prism</b>.',
          },
        };
        const info = map[kind];
        return {
          promptHtml: '<p class="q-text">What is the name of the solid that will be formed when the net below is folded?</p>',
          diagramHtml: `<svg viewBox="0 0 210 150" width="198" height="142" aria-label="Net of solid">${info.svg}</svg>`,
          answer: info.ans,
          solutionHtml: `<b>Answer: ${info.ans[0]}</b> — ${info.sol}`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[3,1],[2,1],[2,2],[1,2],[1,4],[2,4],[2,5],[3,5]],
        [[3,1],[1,1],[1,3],[2,3],[2,5],[3,5]],
        [[3,1],[2,1],[1,3],[2,5],[3,5]],
        [[3,0],[2,0],[2,2],[1,2],[1,4],[2,4],[2,6],[3,6]],
        [[3,1],[1,1],[2,3],[1,5],[3,5]],
        [[3,1],[2,2],[1,2],[1,4],[2,4],[3,5]],
        [[3,1],[1,2],[1,4],[3,5]],
        [[3,0],[2,1],[2,3],[1,4],[1,5],[3,5]],
        [[3,1],[2,1],[2,3],[1,3],[1,5],[3,5]],
        [[3,1],[1,1],[1,2],[2,2],[2,4],[1,4],[1,5],[3,5]],
        [[3,1],[2,1],[1,2],[1,4],[2,5],[3,5]],
        [[3,0],[1,2],[2,2],[2,4],[1,4],[3,6]],
        [[3,1],[2,1],[2,2],[1,3],[2,4],[2,5],[3,5]],
        [[3,1],[1,1],[1,4],[2,4],[2,5],[3,5]],
        [[3,0],[2,0],[1,3],[2,6],[3,6]],
        [[3,1],[2,1],[2,2],[1,2],[1,5],[3,5]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [6 - c, r]);
        const cell = 30, ox = 20, oy = 24;
        let g = '';
        for (let c = 0; c <= 6; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 6 * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= 6; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 6 * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 3 * cell;
        return {
          promptHtml: '<p class="q-text">Complete the shape below so that <b>XY</b> is a line of symmetry (click grid points to the right of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 6 * cell} ${oy * 2 + 6 * cell}" width="220" height="228" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="3" data-maxc="6" data-maxr="6">
            <polygon points="${toStr(leftPts)}" fill="#d1d5db"/>
            ${g}
            <line x1="${xyX}" y1="${oy - 8}" x2="${xyX}" y2="${oy + 6 * cell + 8}" stroke="#111" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="${xyX - 10}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">X</text>
            <text x="${xyX - 10}" y="${oy + 6 * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Y</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${xyX - 6}" y="${oy - 6}" width="${3 * cell + 12}" height="${6 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer:</b> Reflect every corner across <b>XY</b>: ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: '°',
      syllabusObj: [127, 128],
      variants: [
        [58], [52], [64], [37], [48], [62], [35], [54],
        [41], [67], [29], [56], [44], [61], [38], [53],
      ],
      render([known]) {
        const ans = 90 - known;
        const cx = 120, cy = 112, len = 84;
        const rad = (known * Math.PI) / 180;
        const rx = cx + len * Math.cos(rad);
        const ry = cy - len * Math.sin(rad);
        const arcR = 32;
        const ax = cx + arcR * Math.cos(rad);
        const ay = cy - arcR * Math.sin(rad);
        return {
          promptHtml: '<p class="q-text">The diagram below shows an angle labelled <i>x</i>&deg;. <b>PQ</b> is a straight line.<br>Calculate the value of <i>x</i>.</p>',
          diagramHtml: `<svg viewBox="0 0 250 136" width="240" height="130" aria-label="Angles on a straight line">
            <line x1="20" y1="${cy}" x2="230" y2="${cy}" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - len}" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.6"/>
            <rect x="${cx - 12}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
            <path d="M${cx} ${cy - arcR} A${arcR} ${arcR} 0 0 1 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M${ax.toFixed(1)} ${ay.toFixed(1)} A${arcR} ${arcR} 0 0 1 ${cx + arcR} ${cy}" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="${cx + 12}" y="${cy - 40}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">x&deg;</text>
            <text x="${cx + 38}" y="${cy - 12}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
            <text x="16" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="224" y="${cy + 18}" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: <i>x</i> = ${ans}&deg;</b> — Angles on a straight line sum to 180&deg;; since the left angle is 90&deg;, <i>x</i> = 90&deg; &minus; ${known}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'stick figures',
      syllabusObj: [179, 180],
      variants: [
        [30, 2, 'MOTOROLA', 4, 'NOKIA', 'SONY', 5],
        [36, 2, 'MOTOROLA', 5, 'NOKIA', 'SONY', 6],
        [28, 2, 'MOTOROLA', 3, 'NOKIA', 'SONY', 6],
        [32, 2, 'SAMSUNG', 5, 'NOKIA', 'SONY', 4],
        [40, 4, 'MOTOROLA', 3, 'NOKIA', 'SONY', 2],
        [34, 2, 'MOTOROLA', 6, 'NOKIA', 'SONY', 4],
        [45, 3, 'SAMSUNG', 4, 'NOKIA', 'SONY', 5],
        [26, 2, 'MOTOROLA', 4, 'NOKIA', 'SONY', 4],
        [38, 2, 'MOTOROLA', 5, 'NOKIA', 'SONY', 6],
        [48, 4, 'SAMSUNG', 4, 'NOKIA', 'SONY', 3],
        [24, 2, 'MOTOROLA', 3, 'NOKIA', 'SONY', 4],
        [42, 3, 'MOTOROLA', 5, 'NOKIA', 'SONY', 4],
        [36, 3, 'SAMSUNG', 3, 'NOKIA', 'SONY', 5],
        [44, 2, 'MOTOROLA', 7, 'NOKIA', 'SONY', 6],
        [50, 5, 'MOTOROLA', 3, 'NOKIA', 'SONY', 4],
        [32, 2, 'SAMSUNG', 6, 'NOKIA', 'SONY', 5],
      ],
      render([total, scale, b1, c1, b2, b3, c3]) {
        const remStudents = total - (c1 + c3) * scale;
        const ans = remStudents / scale;
        const fig = (x, y) => `<g transform="translate(${x},${y})">
          <circle cx="0" cy="-10" r="3.8" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="-6" x2="0" y2="5" stroke="#111" stroke-width="1.2"/>
          <line x1="-5" y1="-2" x2="5" y2="-2" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="5" x2="-4" y2="12" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="5" x2="4" y2="12" stroke="#111" stroke-width="1.2"/>
        </g>`;
        let row1 = '', row3 = '';
        for (let i = 0; i < c1; i++) row1 += fig(118 + i * 24, 26);
        for (let i = 0; i < c3; i++) row3 += fig(118 + i * 24, 96);
        const keyFig = `<svg viewBox="0 0 16 28" width="12" height="22" style="vertical-align:middle;"><circle cx="8" cy="5" r="3.5" fill="none" stroke="#111" stroke-width="1.2"/><line x1="8" y1="8.5" x2="8" y2="18" stroke="#111" stroke-width="1.2"/><line x1="3" y1="12" x2="13" y2="12" stroke="#111" stroke-width="1.2"/><line x1="8" y1="18" x2="4" y2="25" stroke="#111" stroke-width="1.2"/><line x1="8" y1="18" x2="12" y2="25" stroke="#111" stroke-width="1.2"/></svg>`;
        return {
          promptHtml: `<p class="q-text">The pictograph below is to be completed to show the favourite brand of cellphones for ${total} students in a class.<br>If ${keyFig} represents ${scale} students, how many ${keyFig} symbols must be drawn to show how many students prefer <b>${b2}</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 320 124" width="305" height="118" aria-label="Cellphone pictograph">
            <line x1="98" y1="8" x2="98" y2="114" stroke="#111" stroke-width="1.4"/>
            <line x1="98" y1="114" x2="310" y2="114" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="30" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b1}</text>
            <text x="90" y="65" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b2}</text>
            <text x="90" y="100" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b3}</text>
            ${row1}
            <text x="114" y="65" font-family="Times New Roman, serif" font-size="13" fill="#64748b" font-style="italic">(to be completed)</text>
            ${row3}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} stick figures</b> — ${b1} = ${c1}&times;${scale} = ${c1 * scale}, ${b3} = ${c3}&times;${scale} = ${c3 * scale}. Remaining for ${b2} = ${total} &minus; ${c1 * scale + c3 * scale} = ${remStudents} students = ${remStudents} &divide; ${scale} = <b>${ans} stick figures</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 188, 189],
      variants: [
        [20, 10, 16], [24, 12, 20], [18, 14, 19], [30, 16, 25],
        [22, 14, 15], [26, 10, 21], [28, 12, 17], [34, 16, 28],
        [19, 13, 18], [25, 15, 23], [32, 18, 29], [21, 11, 14],
        [27, 13, 22], [36, 14, 27], [23, 17, 16], [40, 12, 31],
      ],
      render([a, b, c]) {
        const sum = a + b;
        const mean = sum / 2;
        const ans = sum - c;
        return {
          promptHtml: `<p class="q-text">The mean of ${a} and ${b} is the same as the mean of ${c} and &#9744;.<br>What number does &#9744; represent?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Mean of ${a} and ${b} is (${a} + ${b}) &divide; 2 = ${mean} (sum = ${sum}). Therefore ${c} + &#9744; = ${sum} &rArr; &#9744; = ${sum} &minus; ${c} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'pieces',
      syllabusObj: [85, 88],
      variants: [
        [10.5, 0.3], [12.8, 0.4], [14.5, 0.5], [13.2, 0.6],
        [11.2, 0.4], [9.6, 0.3], [16.8, 0.6], [15.4, 0.7],
        [14.4, 0.8], [13.5, 0.5], [12.6, 0.3], [18.4, 0.4],
        [17.5, 0.7], [16.2, 0.9], [15.6, 0.6], [19.2, 0.8],
      ],
      render([total, piece]) {
        const ans = Math.round(total / piece);
        return {
          promptHtml: `<p class="q-text">How many pieces of string of length ${piece.toFixed(1)} m can be cut from a piece ${total.toFixed(1)} m long?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pieces</b> — ${total.toFixed(1)} &divide; ${piece.toFixed(1)} = ${Math.round(total * 10)} &divide; ${Math.round(piece * 10)} = <b>${ans}</b> pieces.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [58, 59, 69],
      variants: [
        ['Three-quarters', 3, 4, 60, 1, 5],
        ['Two-thirds', 2, 3, 40, 1, 4],
        ['Three-fifths', 3, 5, 45, 1, 3],
        ['Four-fifths', 4, 5, 72, 1, 6],
        ['Two-fifths', 2, 5, 36, 1, 9],
        ['Three-quarters', 3, 4, 90, 1, 6],
        ['Five-sixths', 5, 6, 75, 1, 5],
        ['Three-eighths', 3, 8, 42, 1, 7],
        ['Two-thirds', 2, 3, 64, 1, 8],
        ['Five-eighths', 5, 8, 60, 1, 6],
        ['Three-fifths', 3, 5, 72, 1, 8],
        ['Four-sevenths', 4, 7, 48, 1, 6],
        ['Three-quarters', 3, 4, 75, 1, 5],
        ['Two-fifths', 2, 5, 48, 1, 6],
        ['Five-sixths', 5, 6, 90, 1, 9],
        ['Three-eighths', 3, 8, 54, 1, 9],
      ],
      render([wordFrac, n1, d1, partVal, n2, d2], S) {
        const whole = (partVal / n1) * d1;
        const ans = (whole / d2) * n2;
        return {
          promptHtml: `<p class="q-text">${wordFrac} of a number is ${partVal}.<br>What is ${S.frac(n2, d2)} of the <b>SAME</b> number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n1}/${d1} of the number = ${partVal} &rArr; 1/${d1} = ${partVal / n1} &rArr; Number = ${whole}. Then ${n2}/${d2} of ${whole} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [48],
      variants: [
        [[5, 8], [2, 3], [7, 12]],
        [[3, 4], [7, 10], [4, 5]],
        [[5, 6], [7, 9], [13, 18]],
        [[3, 5], [7, 12], [2, 3]],
        [[5, 8], [3, 5], [7, 10]],
        [[2, 3], [5, 9], [11, 15]],
        [[4, 7], [1, 2], [9, 14]],
        [[7, 8], [5, 6], [19, 24]],
        [[3, 4], [5, 6], [7, 9]],
        [[5, 12], [1, 2], [4, 9]],
        [[7, 10], [3, 4], [11, 15]],
        [[5, 6], [4, 5], [23, 30]],
        [[2, 3], [7, 10], [11, 15]],
        [[3, 8], [2, 5], [7, 20]],
        [[4, 5], [7, 8], [3, 4]],
        [[5, 9], [7, 12], [1, 2]],
      ],
      render(fracs, S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (a, b) => (a * b) / gcd(a, b);
        const lcd = fracs.reduce((acc, [, d]) => lcm(acc, d), 1);
        const best = fracs.reduce((a, b) => (a[0] / a[1] > b[0] / b[1] ? a : b));
        const conv = fracs.map(([n, d]) => `${n}/${d} = ${(n * lcd) / d}/${lcd}`).join(', ');
        return {
          promptHtml: `<p class="q-text">Which of the following fractions is the <b>LARGEST</b>?</p>
            <p class="q-text" style="margin-left:28px;font-size:16.5px;">${fracs.map(([n, d]) => S.frac(n, d)).join(', &nbsp;&nbsp;')}</p>`,
          diagramHtml: '',
          answer: { str: `${best[0]}/${best[1]}`, dec: best[0] / best[1] },
          solutionHtml: `<b>Answer: ${best[0]}/${best[1]}</b> — Using LCD = ${lcd}: ${conv}. The largest fraction is <b>${best[0]}/${best[1]}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'n1', label: '5th number' }, { key: 'n2', label: '6th number' }],
      syllabusObj: [35, 38, 39],
      variants: [
        [16, 3, 1], [12, 2, 1], [10, 4, 1], [20, 3, 2],
        [15, 2, 2], [8, 5, 1], [25, 4, 2], [11, 3, 1],
        [18, 5, 2], [14, 4, 1], [22, 2, 1], [9, 6, 1],
        [30, 3, 2], [17, 5, 1], [13, 4, 2], [24, 6, 2],
      ],
      render([start, d0, step]) {
        const seq = [start];
        for (let i = 0; i < 5; i++) seq.push(seq[seq.length - 1] + d0 + i * step);
        const shown = seq.slice(0, 4);
        const n1 = seq[4], n2 = seq[5];
        const diffs = [d0, d0 + step, d0 + 2 * step, d0 + 3 * step, d0 + 4 * step];
        return {
          promptHtml: `<p class="q-text">What are the next <b>TWO</b> numbers in the sequence ${shown.join(', ')}, _____, _____?</p>`,
          diagramHtml: '',
          answer: { n1, n2 },
          solutionHtml: `<b>Answer: ${n1} and ${n2}</b> — Differences increase by ${step} each time (+${diffs.slice(0, 3).join(', +')}, so next add +${diffs[3]} and +${diffs[4]}): ${shown[3]} + ${diffs[3]} = <b>${n1}</b>, ${n1} + ${diffs[4]} = <b>${n2}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Student\'s answer' },
        { key: 'b', label: '(b) Missing number in box' },
        { key: 'c', label: '(c) Correct required answer' },
      ],
      syllabusObj: [21, 25, 42],
      variants: [
        ['Tia', 579, 31, 21], ['Kev', 468, 32, 22], ['Ria', 385, 41, 31], ['Sam', 624, 35, 25],
        ['Nia', 437, 29, 19], ['Dan', 512, 43, 33], ['Zoe', 645, 34, 24], ['Leo', 394, 52, 42],
        ['Mia', 728, 28, 18], ['Ben', 456, 36, 26], ['Eva', 583, 44, 34], ['Ian', 619, 37, 27],
        ['Ava', 475, 46, 36], ['Max', 534, 38, 28], ['Joy', 682, 27, 17], ['Ray', 429, 45, 35],
      ],
      render([name, base, reqM, wrongM]) {
        const ansA = base * wrongM;
        const ansB = reqM - wrongM;
        const ansC = base * reqM;
        const pron = ['Tia', 'Ria', 'Nia', 'Zoe', 'Mia', 'Eva', 'Ava', 'Joy'].includes(name) ? 'she' : 'he';
        return {
          promptHtml: `<p class="q-text">${name} is required to multiply ${base} by ${reqM}. Instead ${pron} multiplies ${base} by ${wrongM} correctly.</p>
            <p class="q-text">(a) What is ${name}&rsquo;s answer? <i>(1 mark)</i></p>
            <p class="q-text">(b) Complete the statement below: The difference between the required answer and ${name}&rsquo;s answer is equal to <b>${base} &times; &#9744;</b>. <i>(1 mark)</i></p>
            <p class="q-text">(c) What is the <b>CORRECT</b> answer that was required of ${name}? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB, c: ansC },
          solutionHtml: `<b>Answer: (a) ${ansA.toLocaleString()}, (b) ${ansB}, (c) ${ansC.toLocaleString()}</b> — (a) ${base} &times; ${wrongM} = ${ansA.toLocaleString()}; (b) ${reqM} &minus; ${wrongM} = ${ansB}; (c) ${ansA.toLocaleString()} + (${base} &times; ${ansB}) = <b>${ansC.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'sweets' },
        { key: 'b', label: '(b)', unit: 'bags' },
      ],
      syllabusObj: [23, 29, 31],
      variants: [
        ['Lisa', 20, 14, 10, 12], ['Tara', 18, 15, 8, 12], ['Mark', 24, 12, 11, 15], ['Nina', 16, 15, 14, 12],
        ['Kyle', 22, 13, 9, 14], ['Sana', 25, 12, 15, 16], ['Owen', 19, 14, 12, 15], ['Gina', 21, 16, 8, 14],
        ['Rudy', 15, 18, 10, 12], ['Mona', 24, 14, 6, 16], ['Carl', 18, 16, 11, 15], ['Dina', 20, 17, 13, 15],
        ['Paul', 22, 15, 7, 14], ['Kira', 16, 19, 12, 14], ['Joel', 25, 14, 10, 16], ['Lana', 20, 16, 9, 15],
      ],
      render([name, bags1, per1, left, per2]) {
        const total = bags1 * per1 + left;
        const bags2 = Math.floor(total / per2);
        const rem2 = total % per2;
        const pron = ['Mark', 'Kyle', 'Owen', 'Rudy', 'Carl', 'Paul', 'Joel'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} buys some sweets for a party. ${pron} fills ${bags1} bags with ${per1} sweets each. ${pron} has ${left} sweets left over.</p>
            <p class="q-text">(a) How many sweets did ${name} buy? <i>(2 marks)</i></p>
            <p class="q-text">(b) How many bags could ${pron.toLowerCase()} fill if ${pron.toLowerCase()} puts ${per2} sweets in <b>EACH</b> bag? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: total, b: bags2 },
          solutionHtml: `<b>Answer: (a) ${total} sweets, (b) ${bags2} bags</b> — (a) (${bags1} &times; ${per1}) + ${left} = ${bags1 * per1} + ${left} = <b>${total}</b>; (b) ${total} &divide; ${per2} = <b>${bags2}</b> remainder ${rem2}, so ${bags2} full bags.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [51, 66, 67],
      variants: [
        [3, 2, 3, 5, 6], [2, 1, 2, 5, 8], [4, 1, 2, 3, 4], [3, 1, 3, 5, 9],
        [2, 3, 4, 5, 8], [4, 2, 3, 7, 9], [3, 3, 5, 3, 4], [2, 4, 5, 7, 10],
        [5, 1, 4, 3, 4], [3, 1, 2, 7, 10], [4, 1, 6, 5, 6], [2, 2, 5, 3, 5],
        [3, 3, 4, 5, 6], [4, 2, 5, 4, 5], [2, 5, 6, 2, 3], [5, 1, 3, 4, 9],
      ],
      render([w, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const imp = w * d1 + n1;
        const rn0 = imp * d2, rd0 = d1 * n2;
        const g = gcd(rn0, rd0);
        const rn = rn0 / g, rd = rd0 / g;
        const whole = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${whole}` : `${whole} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${S.mixed(w, n1, d1)} &divide; ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — ${imp}/${d1} &divide; ${n2}/${d2} = ${imp}/${d1} &times; ${d2}/${n2} = ${rn}/${rd} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'number', unit: 'games',
      syllabusObj: [25, 31, 180],
      variants: [
        [2, 1, 16, 10, 25], [2, 1, 18, 8, 24], [3, 1, 21, 9, 22], [2, 1, 14, 11, 26],
        [3, 1, 27, 6, 20], [2, 1, 20, 7, 25], [3, 1, 18, 10, 24], [2, 1, 22, 9, 28],
        [3, 1, 24, 8, 23], [2, 1, 12, 10, 21], [3, 1, 30, 5, 22], [2, 1, 24, 6, 27],
        [3, 1, 15, 11, 25], [2, 1, 18, 12, 30], [3, 1, 27, 7, 24], [2, 1, 16, 9, 23],
      ],
      render([winPts, drawPts, wonTotal, drawTotal, games]) {
        const wins = wonTotal / winPts;
        const draws = drawTotal / drawPts;
        const losses = games - wins - draws;
        return {
          promptHtml: `<p class="q-text">A team earns ${winPts} points for a win, ${drawPts} point for a draw and no points for a loss.<br>The table below shows the points earned by the team.</p>
            <table class="exam-table" style="width:58%;margin:8px auto;">
              <tr><th>Results</th><th>Points</th></tr>
              <tr><td>Won</td><td>${wonTotal}</td></tr>
              <tr><td>Draw</td><td>${drawTotal}</td></tr>
              <tr><td>Loss</td><td>0</td></tr>
            </table>
            <p class="q-text">The team played ${games} games. How many games did the team lose?</p>`,
          diagramHtml: '',
          answer: losses,
          solutionHtml: `<b>Answer: ${losses} games</b> — Wins = ${wonTotal} &divide; ${winPts} = ${wins}; Draws = ${drawTotal} &divide; ${drawPts} = ${draws}; Losses = ${games} &minus; (${wins} + ${draws}) = <b>${losses}</b> games.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94, 96],
      variants: [
        ['Gina', 'blouse', 180, 15], ['Ria', 'dress', 240, 20], ['Tasha', 'jacket', 320, 25], ['Maya', 'blouse', 160, 15],
        ['Sonia', 'sweater', 220, 10], ['Nadia', 'skirt', 140, 20], ['Priya', 'blouse', 200, 15], ['Chloe', 'coat', 360, 25],
        ['Leah', 'shirt', 150, 20], ['Zara', 'dress', 280, 15], ['Meera', 'blouse', 260, 10], ['Tessa', 'jacket', 300, 20],
        ['Alicia', 'blouse', 120, 25], ['Dana', 'dress', 250, 20], ['Kira', 'shirt', 180, 10], ['Anya', 'blouse', 240, 15],
      ],
      render([name, item, price, disc]) {
        const off = (price * disc) / 100;
        const ans = price - off;
        return {
          promptHtml: `<p class="q-text">${name} buys the ${item} below which is priced at $${price.toFixed(2)}.<br>After discount, how much money does she pay for the ${item}?</p>`,
          diagramHtml: `<svg viewBox="0 0 280 132" width="265" height="124" aria-label="Discounted garment">
            <path d="M58 14 L78 24 L98 14 L118 24 L132 54 L114 64 L106 46 L106 118 L50 118 L50 46 L42 64 L24 54 L38 24 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polyline points="58,14 78,42 98,14" fill="none" stroke="#111" stroke-width="1.3"/>
            <line x1="78" y1="42" x2="78" y2="118" stroke="#111" stroke-width="1.1"/>
            <circle cx="78" cy="56" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="70" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="84" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <circle cx="78" cy="98" r="2.2" fill="#fff" stroke="#111" stroke-width="1"/>
            <line x1="106" y1="74" x2="152" y2="56" stroke="#111" stroke-width="1.3"/>
            <polygon points="152,56 172,38 256,38 256,82 172,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="210" y="57" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">DISCOUNT</text>
            <text x="210" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${disc}%</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Discount = ${disc}% of $${price.toFixed(2)} = $${off.toFixed(2)}. Final price = $${price.toFixed(2)} &minus; $${off.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [171, 175, 177],
      variants: [
        [8, 30, 1, 50, 1, 15, 20],
        [8, 15, 1, 40, 1, 20, 15],
        [9, 0, 1, 35, 1, 10, 25],
        [8, 45, 1, 25, 1, 15, 20],
        [8, 20, 1, 45, 1, 10, 15],
        [9, 10, 1, 20, 1, 0, 25],
        [8, 35, 1, 30, 1, 25, 15],
        [8, 0, 1, 50, 1, 30, 20],
        [8, 40, 1, 15, 1, 20, 25],
        [9, 15, 1, 10, 1, 15, 15],
        [8, 25, 1, 40, 1, 25, 20],
        [8, 10, 1, 55, 1, 15, 15],
        [8, 50, 1, 20, 1, 15, 25],
        [8, 5, 1, 45, 1, 35, 20],
        [9, 5, 1, 25, 1, 10, 15],
        [8, 30, 1, 35, 1, 25, 20],
      ],
      render([sh, sm, h1, m1, h2, m2, brk]) {
        const startMins = sh * 60 + sm;
        const dur = (h1 * 60 + m1) + brk + (h2 * 60 + m2);
        const endMins = startMins + dur;
        const eh24 = Math.floor(endMins / 60);
        const em = endMins % 60;
        const eh = eh24 > 12 ? eh24 - 12 : eh24;
        const mer = eh24 >= 12 ? 'p.m.' : 'a.m.';
        const merRe = eh24 >= 12 ? 'p\\.?m\\.?' : 'a\\.?m\\.?';
        const pad = (n) => String(n).padStart(2, '0');
        const stStr = `${sh}:${pad(sm)} a.m.`;
        const endStr = `${eh}:${pad(em)} ${mer}`;
        const re = new RegExp(`^\\s*${eh}[:.]${pad(em)}(\\s*${merRe})?\\s*$`, 'i');
        return {
          promptHtml: `<p class="q-text">An examination began at ${stStr} and was done in two parts. The first part lasted for ${h1} hour ${m1} minutes. The second part lasted for ${h2} hour${m2 ? ` ${m2} minutes` : ''}. At what time did the examination finish if there was a ${brk}-minute break after the first part?</p>`,
          diagramHtml: '',
          answer: [endStr, re],
          solutionHtml: `<b>Answer: ${endStr}</b> — Total time = ${h1} h ${m1} min + ${brk} min + ${h2} h ${m2} min = ${Math.floor(dur / 60)} h ${dur % 60} min. ${stStr} + ${Math.floor(dur / 60)} h ${dur % 60} min = <b>${endStr}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [7], [5], [6], [8], [9], [10], [11], [12],
        [4], [14], [15], [13], [16], [18], [20], [21],
      ],
      render([r]) {
        const len = 2 * r;
        const perim = 2 * (len + r);
        return {
          promptHtml: `<p class="q-text">The semicircle <b>PQRT</b> with radius ${r} cm fits inside the rectangle <b>PRSU</b> as shown in the diagram below.<br>Calculate the perimeter of the rectangle <b>PRSU</b>.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 144" width="248" height="136" aria-label="Semicircle inside rectangle">
            <defs>
              <marker id="q31s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 2L1 5L9 8z" fill="#111"/></marker>
              <marker id="q31e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker>
            </defs>
            <rect x="44" y="26" width="172" height="86" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M44 112 A86 86 0 0 1 216 112" fill="none" stroke="#111" stroke-width="1.6"/>
            <circle cx="130" cy="112" r="3" fill="#111"/>
            <text x="44" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">U</text>
            <text x="130" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">T</text>
            <text x="216" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
            <text x="32" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="130" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            <text x="228" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            <line x1="46" y1="124" x2="128" y2="124" stroke="#111" stroke-width="1.15" marker-start="url(#q31s)" marker-end="url(#q31e)"/>
            <rect x="68" y="115" width="38" height="16" fill="#fff"/>
            <text x="87" y="128" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${r} cm</text>
          </svg>`,
          answer: perim,
          solutionHtml: `<b>Answer: ${perim} cm</b> — Length PR = diameter = 2 &times; ${r} = ${len} cm; Width RS = radius = ${r} cm. Perimeter = 2 &times; (${len} + ${r}) = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of garden', unit: 'm²' },
        { key: 'b', label: '(b) Area of path', unit: 'm²' },
      ],
      syllabusObj: [150, 152, 154],
      variants: [
        ['Ram', 12, 8, 1], ['dev', 10, 6, 1], ['Ali', 14, 9, 1], ['Sita', 15, 10, 2],
        ['Ravi', 11, 7, 1], ['Maya', 16, 10, 1], ['Paul', 12, 9, 2], ['Nia', 18, 12, 1],
        ['Mark', 14, 8, 2], ['Tara', 10, 8, 1], ['Joel', 13, 7, 1], ['Gina', 16, 12, 2],
        ['Rohan', 15, 9, 1], ['Ria', 20, 12, 1], ['Sam', 11, 9, 2], ['Kira', 14, 10, 2],
      ],
      render([rawName, L, W, p]) {
        const name = rawName[0].toUpperCase() + rawName.slice(1);
        const areaA = L * W;
        const outL = L + 2 * p, outW = W + 2 * p;
        const areaB = outL * outW - areaA;
        return {
          promptHtml: `<p class="q-text">(a) ${name}&rsquo;s garden plot is ${L} m long and ${W} m wide. What is the area of the garden? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} makes a path ${p} m wide around the garden as shown below. Calculate the area of the path (shaded). <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 280 150" width="268" height="142" aria-label="Garden with surrounding path">
            <rect x="44" y="26" width="196" height="106" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>
            <rect x="64" y="44" width="156" height="70" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="142" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} m</text>
            <text x="206" y="84" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} m</text>
            <text x="208" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${p} m</text>
            <line x1="208" y1="22" x2="208" y2="44" stroke="#111" stroke-width="1.1"/>
            <text x="22" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${p} m</text>
            <line x1="36" y1="102" x2="64" y2="102" stroke="#111" stroke-width="1.1"/>
          </svg>`,
          answer: { a: areaA, b: areaB },
          solutionHtml: `<b>Answer: (a) ${areaA} m&sup2;, (b) ${areaB} m&sup2;</b> — (a) ${L} &times; ${W} = <b>${areaA} m&sup2;</b>; (b) Outer dimensions = (${L}+${2 * p}) &times; (${W}+${2 * p}) = ${outL} &times; ${outW} = ${outL * outW} m&sup2;; Path = ${outL * outW} &minus; ${areaA} = <b>${areaB} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Least amount', prefix: '$' },
        { key: 'b', label: '(b) Each type of bill', unit: 'bills' },
      ],
      syllabusObj: [15, 24, 31],
      variants: [
        ['Jane', [20, 10, 5, 1], 4], ['Nadia', [20, 10, 5, 1], 6], ['Kevin', [20, 10, 5, 1], 5], ['Sasha', [20, 10, 5, 1], 7],
        ['Ravi', [20, 10, 5, 1], 3], ['Priya', [20, 10, 5, 1], 8], ['Andre', [50, 20, 10, 5], 4], ['Maya', [50, 20, 10, 1], 3],
        ['Devon', [20, 10, 1], 5], ['Chloe', [20, 5, 1], 6], ['Tariq', [50, 10, 5, 1], 4], ['Leah', [20, 10, 5], 7],
        ['Shane', [50, 20, 5, 1], 5], ['Rhea', [20, 10, 5, 1], 9], ['Joel', [50, 20, 10, 5], 6], ['Anya', [20, 10, 5, 1], 10],
      ],
      render([name, bills, count]) {
        const least = bills.reduce((a, b) => a + b, 0);
        const total = least * count;
        const billStr = bills.slice(0, -1).map((b) => `$${b}`).join(', ') + ` and $${bills[bills.length - 1]}`;
        const pron = ['Kevin', 'Ravi', 'Andre', 'Devon', 'Tariq', 'Shane', 'Joel'].includes(name) ? 'he' : 'she';
        return {
          promptHtml: `<p class="q-text">${name} has an <b>EQUAL</b> number of ${billStr} bills.</p>
            <p class="q-text">(a) What is the <b>LEAST</b> amount of money that ${name} could have? <i>(1 mark)</i></p>
            <p class="q-text">(b) If ${name} has $${total.toFixed(2)}, how many of <b>EACH</b> type of bill does ${pron} have? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: least, b: count },
          solutionHtml: `<b>Answer: (a) $${least.toFixed(2)}, (b) ${count} bills</b> — (a) 1 of each = ${bills.map((b) => `$${b}`).join(' + ')} = <b>$${least}</b>; (b) $${total} &divide; $${least} = <b>${count}</b> of each bill.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Simple interest', prefix: '$' },
        { key: 'b', label: '(b) Total amount to repay', prefix: '$' },
      ],
      syllabusObj: [94, 96, 97],
      variants: [
        ['Ali', 5000, 3, 8], ['Ria', 4000, 2, 6], ['Devon', 6000, 4, 5], ['Maya', 3000, 3, 7],
        ['Ravi', 8000, 2, 9], ['Sonia', 2500, 4, 6], ['Kevin', 4500, 2, 8], ['Priya', 7000, 3, 5],
        ['Marcus', 6000, 3, 9], ['Nadia', 3500, 2, 6], ['Tariq', 5000, 4, 7], ['Chloe', 9000, 2, 5],
        ['Kyle', 4000, 3, 10], ['Leah', 2000, 5, 8], ['Rohan', 7500, 2, 4], ['Tessa', 6500, 4, 6],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const tot = P + si;
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${P.toFixed(2)} from the bank for a period of ${T} years at a rate of ${R}% per annum.</p>
            <p class="q-text">(a) Calculate the simple interest that ${name} must repay. <i>(2 marks)</i></p>
            <p class="q-text">(b) How much money must ${name} repay the bank at the end of ${T} years? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: si, b: tot },
          solutionHtml: `<b>Answer: (a) $${si.toFixed(2)}, (b) $${tot.toFixed(2)}</b> — (a) SI = (${P} &times; ${R} &times; ${T}) &divide; 100 = <b>$${si.toFixed(2)}</b>; (b) Total = $${P.toFixed(2)} + $${si.toFixed(2)} = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Father gives', prefix: '$' },
        { key: 'b', label: '(b) Total altogether', prefix: '$' },
      ],
      syllabusObj: [24, 25, 98],
      variants: [
        ['Karie', 4, 10, 60], ['Sasha', 3, 10, 80], ['Devon', 5, 10, 70], ['Maya', 6, 10, 50],
        ['Ravi', 4, 20, 120], ['Nadia', 3, 15, 90], ['Kyle', 5, 20, 140], ['Priya', 2, 5, 45],
        ['Marcus', 7, 10, 90], ['Chloe', 4, 10, 110], ['Tariq', 6, 15, 105], ['Leah', 3, 10, 120],
        ['Shane', 5, 10, 90], ['Rhea', 8, 20, 160], ['Joel', 3, 5, 65], ['Anya', 4, 10, 80],
      ],
      render([name, bonus, perSave, saved]) {
        const groups = saved / perSave;
        const dad = groups * bonus;
        const tot = saved + dad;
        const isMale = ['Devon', 'Ravi', 'Kyle', 'Marcus', 'Tariq', 'Shane', 'Joel'].includes(name);
        const pronObj = isMale ? 'him' : 'her';
        const pronSub = isMale ? 'he' : 'she';
        const pronPos = isMale ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s father promised to give ${pronObj} $${bonus.toFixed(2)} for every $${perSave.toFixed(2)} ${pronSub} saved. ${name} saved $${saved.toFixed(2)}.</p>
            <p class="q-text">(a) How much money does ${pronPos} father have to give ${pronObj}? <i>(2 marks)</i></p>
            <p class="q-text">(b) How much money would ${pronSub} have <b>ALTOGETHER</b>? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: dad, b: tot },
          solutionHtml: `<b>Answer: (a) $${dad.toFixed(2)}, (b) $${tot.toFixed(2)}</b> — (a) $${saved} &divide; $${perSave} = ${groups} groups &rArr; ${groups} &times; $${bonus} = <b>$${dad.toFixed(2)}</b>; (b) $${saved.toFixed(2)} + $${dad.toFixed(2)} = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [106, 108, 113],
      variants: [
        ['Sheldon', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 66, 44, 96, 'rect2tri'],
        ['Nadia', 'two congruent right-angled triangles and a square', 'a new rectangle', 52, 52, 52, 'rect2tri'],
        ['Devon', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 56, 40, 84, 'rect2tri'],
        ['Priya', 'a right-angled triangle and a trapezium', 'a new rectangle', 50, 46, 90, 'trap1tri'],
        ['Kyle', 'two congruent right-angled triangles and a square', 'a new rectangle', 48, 48, 48, 'rect2tri'],
        ['Maya', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 70, 42, 80, 'rect2tri'],
        ['Ravi', 'a right-angled triangle and a trapezium', 'a new rectangle', 44, 50, 96, 'trap1tri'],
        ['Sonia', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 60, 46, 76, 'rect2tri'],
        ['Tariq', 'two congruent right-angled triangles and a square', 'a new rectangle', 58, 44, 44, 'rect2tri'],
        ['Chloe', 'a right-angled triangle and a trapezium', 'a new rectangle', 54, 48, 86, 'trap1tri'],
        ['Marcus', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 64, 38, 92, 'rect2tri'],
        ['Leah', 'two congruent right-angled triangles and a square', 'a new rectangle', 46, 54, 54, 'rect2tri'],
        ['Shane', 'a right-angled triangle and a trapezium', 'a new rectangle', 48, 44, 100, 'trap1tri'],
        ['Rhea', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 68, 40, 88, 'rect2tri'],
        ['Joel', 'two congruent right-angled triangles and a square', 'a new rectangle', 54, 50, 50, 'rect2tri'],
        ['Anya', 'two congruent right-angled triangles and a rectangle', 'a new rectangle', 62, 42, 94, 'rect2tri'],
      ],
      render([name, desc, target, tw, h, rw, mode]) {
        const y0 = 16;
        let piecesSvg, solSvg, solTxt;
        if (mode === 'rect2tri') {
          const x1 = 14, x2 = x1 + tw + 16, x3 = x2 + rw + 16;
          piecesSvg = `<svg viewBox="0 0 ${x3 + tw + 14} ${h + 32}" width="320" height="76" aria-label="Plane shapes to combine">
            <polygon points="${x1},${y0 + h} ${x1 + tw},${y0 + h} ${x1 + tw},${y0}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="${x2}" y="${y0}" width="${rw}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x3},${y0} ${x3 + tw},${y0} ${x3},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + tw + 36} ${h + 24}" width="210" height="64" style="vertical-align:middle;margin-top:6px;">
            <rect x="18" y="10" width="${rw}" height="${h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw},10 ${18 + rw + tw},10 ${18 + rw},${10 + h}" fill="#fef3c7" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw},${10 + h} ${18 + rw + tw},${10 + h} ${18 + rw + tw},10" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = `Join the two right-angled triangles along their slanted edges (hypotenuses) to form a rectangle of height equal to the given ${rw === h ? 'square' : 'rectangle'}, then attach it flush beside the ${rw === h ? 'square' : 'rectangle'} to form one larger rectangle.`;
        } else {
          const x1 = 18, x2 = x1 + tw + 22;
          piecesSvg = `<svg viewBox="0 0 ${x2 + rw + 24} ${h + 32}" width="300" height="76" aria-label="Trapezium and right triangle">
            <polygon points="${x1},${y0 + h} ${x1 + tw},${y0 + h} ${x1 + tw},${y0}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${x2},${y0} ${x2 + rw},${y0} ${x2 + rw - tw},${y0 + h} ${x2},${y0 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg>`;
          solSvg = `<svg viewBox="0 0 ${rw + 36} ${h + 24}" width="190" height="64" style="vertical-align:middle;margin-top:6px;">
            <polygon points="18,10 ${18 + rw},10 ${18 + rw - tw},${10 + h} 18,${10 + h}" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <polygon points="${18 + rw - tw},${10 + h} ${18 + rw},${10 + h} ${18 + rw},10" fill="#dcfce7" stroke="#111" stroke-width="1.4"/>
          </svg>`;
          solTxt = 'Slide the right-angled triangle against the slanted edge of the trapezium so their diagonals match, forming a complete rectangle.';
        }
        return {
          promptHtml: `<p class="q-text">${name} has the following plane shapes (${desc}).<br>Draw or describe a diagram to show how ${name} can fit the shapes together to form ${target}.</p>`,
          diagramHtml: piecesSvg,
          answer: null,
          solutionHtml: `<b>Model Answer (2 marks):</b> ${solTxt}<br>${solSvg}`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a whole turn' },
        { key: 'b', label: '(b) More degrees', unit: '°' },
      ],
      syllabusObj: [126, 127],
      variants: [
        ['Sasha', 3, 7, 'clockwise', 0],
        ['Devon', 1, 5, 'clockwise', 6],
        ['Priya', 2, 6, 'clockwise', 0],
        ['Kevin', 4, 6, 'clockwise', 0],
        ['Maya', 0, 2, 'clockwise', 4],
        ['Ravi', 6, 0, 'clockwise', 2],
        ['Nadia', 1, 3, 'clockwise', 4],
        ['Marcus', 5, 7, 'clockwise', 1],
        ['Chloe', 2, 4, 'clockwise', 7],
        ['Tariq', 3, 5, 'clockwise', 0],
        ['Leah', 7, 3, 'clockwise', 4],
        ['Kyle', 4, 2, 'clockwise', 3],
        ['Zara', 6, 2, 'clockwise', 4],
        ['Rohan', 0, 6, 'clockwise', 7],
        ['Tessa', 5, 1, 'clockwise', 2],
        ['Liam', 1, 7, 'clockwise', 0],
      ],
      render([name, startIdx, midIdx, dir, endIdx]) {
        const D = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
        const FULL = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const step1 = (midIdx - startIdx + 8) % 8;
        const step2 = (endIdx - midIdx + 8) % 8;
        const g = gcd(step1, 8);
        const fracStr = `${step1 / g}/${8 / g}`;
        const deg2 = step2 * 45;
        const pron = ['Devon', 'Kevin', 'Ravi', 'Marcus', 'Tariq', 'Kyle', 'Rohan', 'Liam'].includes(name) ? 'He' : 'She';
        return {
          promptHtml: `<p class="q-text">${name} is facing <b>${D[startIdx]}</b>. ${pron} turns in a ${dir} direction to face <b>${D[midIdx]}</b>.</p>
            <p class="q-text">(a) What fraction of a whole turn does ${name} make? <i>(1 mark)</i></p>
            <p class="q-text">(b) How many <b>MORE</b> degrees must ${pron.toLowerCase()} turn (${dir}) in order to face <b>${FULL[endIdx]}</b>? <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 180 180" width="166" height="166" aria-label="8-point compass rose">
            <defs><marker id="c37" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <line x1="90" y1="90" x2="90" y2="28" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="134" y2="46" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="152" y2="90" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="134" y2="134" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="90" y2="152" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="46" y2="134" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="28" y2="90" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <line x1="90" y1="90" x2="46" y2="46" stroke="#111" stroke-width="1.4" marker-end="url(#c37)"/>
            <text x="90" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">N</text>
            <text x="148" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">NE</text>
            <text x="166" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">E</text>
            <text x="148" y="148" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">SE</text>
            <text x="90" y="170" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">S</text>
            <text x="32" y="148" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">SW</text>
            <text x="14" y="95" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">W</text>
            <text x="32" y="40" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">NW</text>
            <text x="80" y="106" font-family="Times New Roman, serif" font-size="12" font-weight="700">O</text>
          </svg>`,
          answer: { a: { str: fracStr, dec: step1 / 8 }, b: deg2 },
          solutionHtml: `<b>Answer: (a) ${fracStr}, (b) ${deg2}&deg;</b> — (a) ${D[startIdx]} to ${D[midIdx]} (${dir}) = ${step1}/8 = <b>${fracStr}</b> turn; (b) ${D[midIdx]} to ${D[endIdx]} = ${step2} &times; 45&deg; = <b>${deg2}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name of Solid' },
        { key: 'b', label: '(b) Number of Faces' },
        { key: 'c', label: '(c) Number of Corners' },
      ],
      syllabusObj: [100, 102],
      variants: [
        ['cone'], ['cylinder'], ['cube'], ['cuboid'],
        ['tri_prism'], ['sq_pyramid'], ['tri_pyramid'], ['sphere'],
        ['pent_prism'], ['hex_prism'], ['pent_pyramid'], ['hex_pyramid'],
        ['cone_wide'], ['cuboid_wide'], ['cylinder_wide'], ['tri_prism_tall'],
      ],
      render([solid]) {
        const S = {
          cone: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<path d="M50 14 L22 80 A28 9 0 0 0 78 80 Z" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M22 80 A28 9 0 0 1 78 80" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cone_wide: {
            names: ['Cone'], faces: 2, corners: 1,
            svg: `<path d="M50 26 L16 80 A34 10 0 0 0 84 80 Z" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M16 80 A34 10 0 0 1 84 80" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cylinder: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="24" rx="26" ry="9" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M24 24 L24 78 A26 9 0 0 0 76 78 L76 24" fill="none" stroke="#111" stroke-width="1.5"/><path d="M24 78 A26 9 0 0 1 76 78" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cylinder_wide: {
            names: ['Cylinder'], faces: 3, corners: 0,
            svg: `<ellipse cx="50" cy="30" rx="32" ry="10" fill="#fff" stroke="#111" stroke-width="1.5"/><path d="M18 30 L18 76 A32 10 0 0 0 82 76 L82 30" fill="none" stroke="#111" stroke-width="1.5"/><path d="M18 76 A32 10 0 0 1 82 76" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          cube: {
            names: ['Cube'], faces: 6, corners: 8,
            svg: `<rect x="22" y="34" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="22,34 38,20 82,20 66,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="66,34 82,20 82,64 66,78" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="14" y="40" width="54" height="36" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="14,40 32,24 86,24 68,40" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="68,40 86,24 86,60 68,76" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          cuboid_wide: {
            names: ['Cuboid', 'Rectangular prism'], faces: 6, corners: 8,
            svg: `<rect x="24" y="24" width="38" height="58" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="24,24 40,12 78,12 62,24" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="62,24 78,12 78,70 62,82" fill="#fff" stroke="#111" stroke-width="1.5"/>`,
          },
          tri_prism: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="16,78 46,32 62,78" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="46,32 70,18 86,64 62,78" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="16" y1="78" x2="40" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="40" y1="64" x2="70" y2="18" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="40" y1="64" x2="86" y2="64" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_prism_tall: {
            names: ['Triangular prism'], faces: 5, corners: 6,
            svg: `<polygon points="20,24 52,12 80,26" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="20" y1="24" x2="20" y2="74" stroke="#111" stroke-width="1.5"/><line x1="80" y1="26" x2="80" y2="76" stroke="#111" stroke-width="1.5"/><line x1="52" y1="12" x2="52" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="20" y1="74" x2="80" y2="76" stroke="#111" stroke-width="1.5"/>`,
          },
          sq_pyramid: {
            names: ['Square-based pyramid', 'Square pyramid'], faces: 5, corners: 5,
            svg: `<polygon points="50,14 18,76 66,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,14 66,84 84,66" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="76" x2="38" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="38" y1="60" x2="84" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="14" x2="38" y2="60" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          tri_pyramid: {
            names: ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron'], faces: 4, corners: 4,
            svg: `<polygon points="50,14 18,78 58,84" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="50,14 58,84 84,68" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="18" y1="78" x2="84" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          sphere: {
            names: ['Sphere'], faces: 1, corners: 0,
            svg: `<circle cx="50" cy="50" r="34" fill="#fff" stroke="#111" stroke-width="1.5"/><ellipse cx="50" cy="50" rx="34" ry="11" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          pent_prism: {
            names: ['Pentagonal prism'], faces: 7, corners: 10,
            svg: `<polygon points="50,12 78,24 68,40 32,40 22,24" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="22" y1="24" x2="22" y2="68" stroke="#111" stroke-width="1.5"/><line x1="32" y1="40" x2="32" y2="84" stroke="#111" stroke-width="1.5"/><line x1="68" y1="40" x2="68" y2="84" stroke="#111" stroke-width="1.5"/><line x1="78" y1="24" x2="78" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="22,68 32,84 68,84 78,68" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          hex_prism: {
            names: ['Hexagonal prism'], faces: 8, corners: 12,
            svg: `<polygon points="36,14 64,14 80,26 64,38 36,38 20,26" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="20" y1="26" x2="20" y2="70" stroke="#111" stroke-width="1.5"/><line x1="36" y1="38" x2="36" y2="82" stroke="#111" stroke-width="1.5"/><line x1="64" y1="38" x2="64" y2="82" stroke="#111" stroke-width="1.5"/><line x1="80" y1="26" x2="80" y2="70" stroke="#111" stroke-width="1.5"/><polyline points="20,70 36,82 64,82 80,70" fill="none" stroke="#111" stroke-width="1.5"/>`,
          },
          pent_pyramid: {
            names: ['Pentagonal pyramid', 'Pentagonal-based pyramid'], faces: 6, corners: 6,
            svg: `<polygon points="50,12 18,68 36,84 68,84 82,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="36" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="68" y2="84" stroke="#111" stroke-width="1.5"/><line x1="18" y1="68" x2="50" y2="56" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="56" x2="82" y2="68" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/><line x1="50" y1="12" x2="50" y2="56" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
          hex_pyramid: {
            names: ['Hexagonal pyramid', 'Hexagonal-based pyramid'], faces: 7, corners: 7,
            svg: `<polyline points="18,68 34,84 66,84 82,68" fill="none" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="18" y2="68" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="34" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="66" y2="84" stroke="#111" stroke-width="1.5"/><line x1="50" y1="12" x2="82" y2="68" stroke="#111" stroke-width="1.5"/><polyline points="18,68 34,56 66,56 82,68" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,3"/>`,
          },
        };
        const info = S[solid];
        return {
          promptHtml: `<p class="q-text">Complete the table below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Diagram of Solid</th><th>Name of Solid</th><th>Number of Faces</th><th>Number of Corners</th></tr>
              <tr>
                <td><svg viewBox="0 0 100 96" width="84" height="80">${info.svg}</svg></td>
                <td>(a)<br><i>(1 mark)</i></td>
                <td>(b)<br><i>(1 mark)</i></td>
                <td>(c)<br><i>(1 mark)</i></td>
              </tr>
            </table>`,
          diagramHtml: '',
          answer: { a: info.names, b: info.faces, c: info.corners },
          solutionHtml: `<b>Answer: (a) ${info.names[0]}, (b) ${info.faces}, (c) ${info.corners}</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'q', label: '(a) q =', unit: '°' },
        { key: 'r', label: '(a) r =', unit: '°' },
        { key: 'type', label: '(b) Triangle type' },
      ],
      syllabusObj: [115, 116, 128],
      variants: [
        [55, 55, 'Isosceles'], [60, 60, 'Equilateral'], [48, 62, 'Scalene'], [50, 40, 'Right-angled'],
        [65, 65, 'Isosceles'], [52, 74, 'Scalene'], [35, 55, 'Right-angled'], [70, 70, 'Isosceles'],
        [42, 68, 'Scalene'], [62, 62, 'Isosceles'], [45, 45, 'Right-angled'], [56, 66, 'Scalene'],
        [72, 72, 'Isosceles'], [38, 52, 'Right-angled'], [54, 70, 'Scalene'], [68, 68, 'Isosceles'],
      ],
      render([angP, angR, triType]) {
        const q = 180 - angP - angR;
        const r = 180 - angR;
        const acceptedTypes = triType === 'Right-angled' && angP === angR
          ? ['Right-angled', 'Right angled', 'Isosceles', 'Right-angled isosceles']
          : triType === 'Right-angled'
            ? ['Right-angled', 'Right angled', 'Right']
            : [triType];
        return {
          promptHtml: `<p class="q-text">Study the diagram below and answer the questions that follow.</p>
            <p class="q-text">(a) Calculate the value of <i>q</i> and <i>r</i>. <i>(2 marks)</i></p>
            <p class="q-text">(b) Choose the term which <b>BEST</b> describes the triangle <b>PQR</b>: <b>Equilateral</b> &nbsp;|&nbsp; <b>Right-angled</b> &nbsp;|&nbsp; <b>Isosceles</b> &nbsp;|&nbsp; <b>Scalene</b>. <i>(1 mark)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 280 144" width="265" height="136" aria-label="Triangle PQR on a straight line">
            <line x1="16" y1="118" x2="264" y2="118" stroke="#111" stroke-width="1.5"/>
            <polygon points="72,118 194,118 133,24" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M96 118 A24 24 0 0 0 85 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M170 118 A24 24 0 0 1 181 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M218 118 A24 24 0 0 0 181 98" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M120 44 A24 24 0 0 0 146 44" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="133" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            <text x="72" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="194" y="136" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            <text x="133" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">q&deg;</text>
            <text x="98" y="113" font-family="Times New Roman, serif" font-size="13" font-weight="700">${angP}&deg;</text>
            <text x="150" y="113" font-family="Times New Roman, serif" font-size="13" font-weight="700">${angR}&deg;</text>
            <text x="200" y="111" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">r&deg;</text>
          </svg>`,
          answer: { q, r, type: acceptedTypes },
          solutionHtml: `<b>Answer: (a) q = ${q}&deg;, r = ${r}&deg;; (b) ${triType}</b> — <i>q</i> = 180&deg; &minus; (${angP}&deg; + ${angR}&deg;) = <b>${q}&deg;</b>; <i>r</i> = 180&deg; &minus; ${angR}&deg; = <b>${r}&deg;</b>. Angles are ${angP}&deg;, ${angR}&deg;, ${q}&deg; &rArr; <b>${triType}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [59, 68, 180],
      variants: [
        ['Mr Samuel', 'FOOD', 'food', 90, 1800],
        ['Mrs Khan', 'FOOD', 'food', 90, 1500],
        ['Mr Ali', 'RENT', 'rent', 120, 2400],
        ['Ms Jones', 'FOOD', 'food', 90, 2200],
        ['Mr Singh', 'SAVINGS', 'savings', 72, 1400],
        ['Mrs Pierre', 'FOOD', 'food', 90, 1650],
        ['Mr Persad', 'RENT', 'rent', 180, 3800],
        ['Ms Clarke', 'FOOD', 'food', 90, 2500],
        ['Mr Charles', 'FOOD', 'food', 60, 1300],
        ['Mrs Rampersad', 'RENT', 'rent', 120, 2700],
        ['Mr Joseph', 'FOOD', 'food', 90, 1950],
        ['Ms Mohammed', 'SAVINGS', 'savings', 72, 1600],
        ['Mr Thomas', 'FOOD', 'food', 90, 2100],
        ['Mrs Baptiste', 'RENT', 'rent', 180, 4200],
        ['Mr Maharaj', 'FOOD', 'food', 90, 1750],
        ['Ms Peters', 'FOOD', 'food', 60, 1500],
      ],
      render([name, catUp, catLow, deg, amt]) {
        const mult = 360 / deg;
        const salary = amt * mult;
        const cx = 92, cy = 86, r = 68;
        const a1 = -Math.PI / 2;
        const a2 = a1 + (deg * Math.PI) / 180;
        const a3 = a2 + ((360 - deg) * 0.58 * Math.PI) / 180;
        const pt = (a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        const mid1 = (a1 + a2) / 2;
        const mid2 = (a2 + a3) / 2;
        const mid3 = (a3 + a1 + 2 * Math.PI) / 2;
        const lx = (a, d) => (cx + d * Math.cos(a)).toFixed(1);
        const ly = (a, d) => (cy + d * Math.sin(a) + 4).toFixed(1);
        const sec2Lbl = catUp === 'RENT' ? 'FOOD' : 'RENT';
        const mark = deg === 90
          ? `<rect x="${cx}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>`
          : `<text x="${lx(mid1, 24)}" y="${ly(mid1, 24)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${deg}&deg;</text>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below shows how ${name} spends ${name.startsWith('Mr ') ? 'his' : 'her'} salary for the month.<br>Calculate ${name.startsWith('Mr ') ? 'his' : 'her'} monthly salary if ${name.startsWith('Mr ') ? 'he' : 'she'} spends $${amt.toFixed(2)} on ${catLow}.</p>`,
          diagramHtml: `<svg viewBox="0 0 184 172" width="174" height="162" aria-label="Salary pie chart">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a1).split(',')[0]}" y2="${pt(a1).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a2).split(',')[0]}" y2="${pt(a2).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${pt(a3).split(',')[0]}" y2="${pt(a3).split(',')[1]}" stroke="#111" stroke-width="1.4"/>
            ${mark}
            <text x="${lx(mid1, 44)}" y="${ly(mid1, 44)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${catUp}</text>
            <text x="${lx(mid2, 40)}" y="${ly(mid2, 40)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${sec2Lbl}</text>
            <text x="${lx(mid3, 40)}" y="${ly(mid3, 40)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">OTHER</text>
          </svg>`,
          answer: salary,
          solutionHtml: `<b>Answer: $${salary.toFixed(2)}</b> — ${catUp} is ${deg}&deg;/360&deg; = 1/${mult} of the salary. Monthly salary = ${mult} &times; $${amt.toFixed(2)} = <b>$${salary.toFixed(2)}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total marks', unit: 'marks' },
        { key: 'b', label: '(b) Percentage', unit: '%' },
        { key: 'c', label: '(c) More marks needed', unit: 'marks' },
      ],
      syllabusObj: [16, 90, 95, 180],
      variants: [
        ['Richie', 70, 80, 60, 80], ['Sasha', 65, 85, 75, 85], ['Devon', 55, 75, 65, 75], ['Priya', 72, 84, 69, 85],
        ['Kevin', 60, 78, 57, 80], ['Maya', 68, 82, 72, 84], ['Ravi', 58, 76, 61, 75], ['Nadia', 74, 86, 65, 85],
        ['Marcus', 62, 79, 54, 75], ['Chloe', 71, 83, 74, 86], ['Tariq', 66, 72, 60, 80], ['Leah', 75, 81, 69, 90],
        ['Kyle', 54, 70, 62, 72], ['Zara', 69, 87, 66, 84], ['Rohan', 64, 77, 57, 78], ['Tessa', 73, 85, 70, 88],
      ],
      render([name, m1, m2, m3, targetPct]) {
        const tot = m1 + m2 + m3;
        const pct = tot / 3;
        const targetMarks = (targetPct / 100) * 300;
        const more = targetMarks - tot;
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s marks for the three subjects in an examination are shown on ${['Sasha', 'Priya', 'Maya', 'Nadia', 'Chloe', 'Leah', 'Zara', 'Tessa'].includes(name) ? 'her' : 'his'} report below.</p>
            <div style="text-align:center;font-weight:700;margin-bottom:4px;">${name}&rsquo;s Report</div>
            <table class="exam-table" style="width:76%;margin:0 auto 10px;">
              <tr><th>Subject</th><th>Maximum Marks</th><th>Marks Obtained</th></tr>
              <tr><td>Essay</td><td>100</td><td>${m1}</td></tr>
              <tr><td>Mathematics</td><td>100</td><td>${m2}</td></tr>
              <tr><td>Language Arts</td><td>100</td><td>${m3}</td></tr>
              <tr><td><b>Total</b></td><td><b>300</b></td><td></td></tr>
            </table>
            <p class="q-text">(a) Calculate the <b>TOTAL</b> marks ${name} obtained for the examination. <i>(1 mark)</i></p>
            <p class="q-text">(b) Express the total marks that ${name} obtained as a percentage of the maximum marks for the test. <i>(2 marks)</i></p>
            <p class="q-text">(c) How many <b>MORE</b> marks did ${name} need in order to get ${targetPct}% on the test? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: tot, b: pct, c: more },
          solutionHtml: `<b>Answer: (a) ${tot} marks, (b) ${pct}%, (c) ${more} marks</b> — (a) ${m1}+${m2}+${m3} = <b>${tot}</b>; (b) (${tot}/300)&times;100% = <b>${pct}%</b>; (c) ${targetPct}% of 300 = ${targetMarks}, so ${targetMarks} &minus; ${tot} = <b>${more}</b> more marks.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Toy won' },
        { key: 'b', label: '(b) Three bottles (e.g. 9, 18, 19)' },
        { key: 'c', label: '(c) Toy she/he CANNOT win' },
      ],
      syllabusObj: [16, 19, 31],
      variants: [
        ['Candy', [9, 19, 12, 18]], ['Ria', [8, 17, 11, 16]], ['Sam', [7, 18, 10, 15]], ['Nia', [10, 21, 13, 19]],
        ['Leo', [6, 16, 9, 14]], ['Zoe', [11, 22, 14, 20]], ['Ben', [8, 19, 12, 17]], ['Mia', [9, 20, 13, 17]],
        ['Dan', [7, 16, 11, 14]], ['Ava', [12, 23, 15, 21]], ['Ian', [5, 15, 8, 13]], ['Eva', [10, 19, 14, 17]],
        ['Max', [9, 21, 11, 18]], ['Joy', [6, 17, 10, 15]], ['Ray', [11, 20, 15, 18]], ['Tia', [8, 18, 13, 16]],
      ],
      render([name, bottles]) {
        const sorted = [...bottles].sort((a, b) => a - b); // [s0 < s1 < s2 < s3]
        const sumAll = sorted[0] + sorted[1] + sorted[2] + sorted[3];
        // Scores in descending order: omit s0 (Rabbit), omit s1 (Bear), omit s2 (Parrot), omit s3 (Monkey)
        const rabbit = sumAll - sorted[0];
        const bear = sumAll - sorted[1];
        const parrot = sumAll - sorted[2];
        const monkey = sumAll - sorted[3];
        // (a) knocks down s2, s0, s1 -> sum = monkey!
        const aList = [sorted[2], sorted[0], sorted[1]];
        // (b) Bear -> omit sorted[1], so [sorted[0], sorted[2], sorted[3]]
        const bNeed = [sorted[0], sorted[2], sorted[3]];
        const perms = [
          [bNeed[0], bNeed[1], bNeed[2]], [bNeed[0], bNeed[2], bNeed[1]],
          [bNeed[1], bNeed[0], bNeed[2]], [bNeed[1], bNeed[2], bNeed[0]],
          [bNeed[2], bNeed[0], bNeed[1]], [bNeed[2], bNeed[1], bNeed[0]],
        ];
        const bRegex = new RegExp('^\\s*(' + perms.map((p) => `${p[0]}[\\s,]+(?:and\\s+)?${p[1]}[\\s,]+(?:and\\s+)?${p[2]}`).join('|') + ')\\s*$', 'i');
        // (c) knocks down sorted[0] -> CANNOT get Rabbit!
        const pron = ['Sam', 'Leo', 'Ben', 'Dan', 'Ian', 'Max', 'Ray'].includes(name) ? 'he' : 'she';
        const bottleSvg = bottles.map((num, i) => {
          const x = 22 + i * 64;
          return `<g transform="translate(${x},8)">
            <rect x="14" y="0" width="16" height="8" rx="2" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <path d="M16 8 L16 16 L4 30 L4 74 Q4 80 12 80 L32 80 Q40 80 40 74 L40 30 L28 16 L28 8 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="22" y="55" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${num}</text>
          </g>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">At a fair, four plastic bottles with numbers on them are lined up as shown below.</p>
            <div style="text-align:center;margin:4px 0;"><svg viewBox="0 0 280 96" width="268" height="92" aria-label="Numbered bottles">${bottleSvg}</svg></div>
            <p class="q-text">For every turn, a person is given three balls to knock down three bottles. The numbers are added and a toy is given for some <b>EXACT</b> scores as shown on the table below.</p>
            <table class="exam-table" style="width:46%;margin:6px auto 10px;">
              <tr><th>Toy</th><th>Score</th></tr>
              <tr><td>Rabbit</td><td>${rabbit}</td></tr>
              <tr><td>Bear</td><td>${bear}</td></tr>
              <tr><td>Parrot</td><td>${parrot}</td></tr>
              <tr><td>Monkey</td><td>${monkey}</td></tr>
            </table>
            <p class="q-text">(a) ${name} knocks down three bottles marked ${aList[0]}, ${aList[1]} and ${aList[2]}. Which toy does ${pron} win? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} wants to win the bear. Which <b>THREE</b> bottles should ${pron} knock down? <i>(2 marks)</i></p>
            <p class="q-text">(c) ${name} knocks down the bottle marked ${sorted[0]}. Which toy will ${pron} <b>NOT</b> be able to win? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: 'Monkey', b: [bNeed.join(', '), bRegex], c: 'Rabbit' },
          solutionHtml: `<b>Answer: (a) Monkey, (b) ${bNeed.join(', ')}, (c) Rabbit</b> — (a) ${aList.join('+')} = ${monkey} (Monkey); (b) ${bNeed.join('+')} = ${bear} (Bear); (c) Rabbit (${rabbit}) requires the 3 largest bottles (${sorted[1]}+${sorted[2]}+${sorted[3]}), which excludes ${sorted[0]}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of floor', unit: 'm' },
        { key: 'bi', label: '(b)(i) Area of B', unit: 'm²' },
        { key: 'bii', label: '(b)(ii) Tiles needed', unit: 'tiles' },
        { key: 'biii', label: '(b)(iii) Total cost', prefix: '$' },
      ],
      syllabusObj: [134, 142, 150, 154],
      variants: [
        [12, 30, 4, 10], [10, 25, 5, 12], [9, 30, 4, 15], [15, 50, 6, 10],
        [8, 20, 3, 14], [12, 40, 5, 8], [6, 30, 4, 10], [14, 20, 2, 15],
        [10, 50, 7, 12], [15, 30, 3, 20], [12, 25, 3, 16], [16, 40, 5, 10],
        [8, 40, 6, 8], [18, 30, 2, 12], [9, 25, 4, 11], [20, 50, 5, 15],
      ],
      render([sideM, tileCm, costPerTile, extra]) {
        const perim = 5 * sideM;
        const areaB = sideM * sideM;
        const tilesPerSide = (sideM * 100) / tileCm;
        const tiles = tilesPerSide * tilesPerSide;
        const totalCost = (tiles + extra) * costPerTile;
        return {
          promptHtml: `<p class="q-text">The shape of a floor shown below has two portions, an equilateral triangle (<b>A</b>) attached to one side of a square (<b>B</b>) with sides of ${sideM} m.</p>
            <div style="text-align:center;margin:4px 0;"><svg viewBox="0 0 160 156" width="142" height="138" aria-label="Floor with triangle A and square B">
              <polygon points="80,12 40,72 120,72" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="40" y="72" width="80" height="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <text x="80" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
              <text x="80" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
              <text x="128" y="114" font-family="Times New Roman, serif" font-size="13" font-weight="700">${sideM} m</text>
            </svg></div>
            <p class="q-text">(a) The perimeter of the <b>ENTIRE</b> floor is _____ m. <i>(1 mark)</i></p>
            <p class="q-text">(b) The square portion (<b>B</b>) <b>ONLY</b> is to be covered with tiles:<br>
            &nbsp;&nbsp;(i) The area of B is _____ m<sup>2</sup>. <i>(1 mark)</i><br>
            &nbsp;&nbsp;(ii) B is to be covered using square tiles with sides measuring ${tileCm} cm. How many tiles are needed? <i>(1 mark)</i><br>
            &nbsp;&nbsp;(iii) One of the tiles to be used for covering B costs $${costPerTile.toFixed(2)}. How much will the tiles cost if ${extra} extra ones are added in case any break? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: perim, bi: areaB, bii: tiles, biii: totalCost },
          solutionHtml: `<b>Answer: (a) ${perim} m, (b)(i) ${areaB} m&sup2;, (b)(ii) ${tiles.toLocaleString()} tiles, (b)(iii) $${totalCost.toLocaleString()}.00</b> — (a) 5 outer sides &times; ${sideM} m = ${perim} m; (b)(i) ${sideM}&times;${sideM} = ${areaB} m&sup2;; (b)(ii) (${sideM * 100}&divide;${tileCm})&sup2; = ${tilesPerSide}&sup2; = ${tiles.toLocaleString()}; (b)(iii) (${tiles.toLocaleString()}+${extra}) &times; $${costPerTile} = <b>$${totalCost.toLocaleString()}.00</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Crayons amount', prefix: '$' },
        { key: 'b_qty', label: '(b) Stickers quantity' },
        { key: 'b_amt', label: '(b) Stickers amount', prefix: '$' },
        { key: 'c', label: '(c) VAT', prefix: '$' },
      ],
      syllabusObj: [88, 94, 97],
      variants: [
        ['Akeem', 3, 4.50, 20, 40, 10],
        ['Sasha', 4, 3.50, 15, 40, 10],
        ['Devon', 5, 4.20, 20, 50, 10],
        ['Priya', 3, 5.50, 15, 60, 10],
        ['Kevin', 4, 4.50, 25, 40, 10],
        ['Maya', 6, 3.25, 16, 50, 10],
        ['Ravi', 2, 6.50, 30, 30, 10],
        ['Nadia', 4, 5.25, 20, 45, 10],
        ['Marcus', 3, 6.50, 25, 40, 10],
        ['Chloe', 5, 3.60, 18, 50, 10],
        ['Tariq', 4, 4.25, 20, 35, 10],
        ['Leah', 3, 7.50, 15, 50, 10],
        ['Kyle', 5, 4.50, 25, 30, 10],
        ['Zara', 2, 8.50, 20, 60, 10],
        ['Rohan', 4, 6.25, 14, 50, 10],
        ['Tessa', 3, 5.20, 20, 45, 10],
      ],
      render([name, cQty, cPrice, sQty, sCents, vatPct]) {
        const cAmt = Number((cQty * cPrice).toFixed(2));
        const sAmt = Number(((sQty * sCents) / 100).toFixed(2));
        const total = Number((cAmt + sAmt).toFixed(2));
        const vat = Number(((total * vatPct) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Complete ${name}&rsquo;s shopping bill below.</p>
            <table class="exam-table" style="width:88%;margin:8px auto;">
              <tr><th></th><th>Item</th><th>Quantity</th><th>Cost</th><th>Amount Paid</th></tr>
              <tr><td>(a)</td><td>Crayons</td><td>${cQty} boxes</td><td>$${cPrice.toFixed(2)} per box</td><td><b>[a]</b> <i>(1 mark)</i></td></tr>
              <tr><td>(b)</td><td>Stickers</td><td><b>[qty]</b> <i>(2 marks)</i></td><td>${sCents}&cent; each</td><td><b>[amt]</b> <i>(1 mark)</i></td></tr>
              <tr><td></td><td><b>Total</b></td><td style="background:#e5e7eb;"></td><td style="background:#e5e7eb;"></td><td><b>$${total.toFixed(2)}</b></td></tr>
              <tr><td>(c)</td><td>VAT</td><td style="background:#e5e7eb;"></td><td>${vatPct}%</td><td><b>[c]</b> <i>(1 mark)</i></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: cAmt, b_qty: sQty, b_amt: sAmt, c: vat },
          solutionHtml: `<b>Answer: (a) $${cAmt.toFixed(2)}, (b) Qty = ${sQty}, Amt = $${sAmt.toFixed(2)}, (c) VAT = $${vat.toFixed(2)}</b> — (a) ${cQty}&times;$${cPrice.toFixed(2)} = $${cAmt.toFixed(2)}; (b) Stickers = $${total.toFixed(2)}&minus;$${cAmt.toFixed(2)} = $${sAmt.toFixed(2)}, Qty = ${Math.round(sAmt * 100)}&cent;&divide;${sCents}&cent; = ${sQty}; (c) ${vatPct}% of $${total.toFixed(2)} = <b>$${vat.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'open_rubric',
      syllabusObj: [108, 122, 125],
      variants: [
        [3, 2, 4, 1], [4, 2, 4, 1], [2, 2, 4, 1], [3, 1, 4, 1],
        [4, 1, 4, 1], [2, 1, 4, 1], [3, 2, 3, 1], [4, 2, 3, 1],
        [5, 2, 3, 1], [3, 1, 3, 1], [4, 1, 3, 1], [5, 1, 3, 1],
        [2, 2, 3, 1], [3, 2, 4, 2], [4, 1, 4, 2], [2, 2, 4, 2],
      ],
      render([dx, dy, baseW, apexOff]) {
        // Coordinates relative to origin O at grid column 1, row 4 (y goes up)
        const cell = 28, ox = 16, oy = 14;
        const cols = 9, rows = 7;
        const toSvg = (x, y) => [ox + (1 + x) * cell, oy + (4 - y) * cell];
        const poly = (pts) => pts.map(([x, y]) => toSvg(x, y).join(',')).join(' ');
        // P sits 1 unit above OX: (0,1), (apexOff,2), (baseW,1)
        const P = [[0, 1], [apexOff, 2], [baseW, 1]];
        const Q = P.map(([x, y]) => [x + dx, y + dy]);
        const R = P.map(([x, y]) => [x, -y]); // Reflection in OX
        // S is 180-deg rotation of R about (baseW, -1)
        const S = R.map(([x, y]) => [2 * baseW - x, -2 - y]);
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.9"/>`;
        const [oxX, oxY] = toSvg(0, 0);
        const [endX, endY] = toSvg(8, 0);
        const ctr = (pts) => {
          const sx = pts.reduce((a, p) => a + toSvg(p[0], p[1])[0], 0) / 3;
          const sy = pts.reduce((a, p) => a + toSvg(p[0], p[1])[1], 0) / 3;
          return [sx, sy];
        };
        const [pCx, pCy] = ctr(P), [qCx, qCy] = ctr(Q), [rCx, rCy] = ctr(R), [sCx, sCy] = ctr(S);
        return {
          promptHtml: `<p class="q-text">The shaded triangle at <b>P</b> is moved to various positions, <b>Q</b>, <b>R</b> and <b>S</b>.<br>Describe <b>CLEARLY</b> the movements in <b>EACH</b> of the following (use lines 1, 2, 3 below):<br>(a) <b>P to Q</b> <i>(2 marks)</i> &nbsp;&nbsp;|&nbsp;&nbsp; (b) <b>R to S</b> <i>(1 mark)</i> &nbsp;&nbsp;|&nbsp;&nbsp; (c) <b>P to S</b> <i>(2 marks)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * cell + 14} ${oy * 2 + rows * cell}" width="290" height="225" aria-label="Transformations grid">
            <defs>
              <pattern id="hatch-q45" width="5" height="5" patternTransform="rotate(35 0 0)" patternUnits="userSpaceOnUse">
                <rect width="5" height="5" fill="#e5e7eb"/>
                <line x1="0" y1="0" x2="0" y2="5" stroke="#333" stroke-width="1"/>
              </pattern>
            </defs>
            ${grid}
            <line x1="${oxX}" y1="${oy}" x2="${oxX}" y2="${oy + rows * cell}" stroke="#111" stroke-width="2"/>
            <line x1="${oxX}" y1="${oxY}" x2="${endX}" y2="${endY}" stroke="#111" stroke-width="2"/>
            <polyline points="${endX - 7},${endY - 5} ${endX},${endY} ${endX - 7},${endY + 5}" fill="none" stroke="#111" stroke-width="2"/>
            <text x="${oxX - 10}" y="${oxY + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700">O</text>
            <text x="${endX + 4}" y="${endY + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700">X</text>
            <polygon points="${poly(P)}" fill="url(#hatch-q45)" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(Q)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(R)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <polygon points="${poly(S)}" fill="none" stroke="#111" stroke-width="1.8"/>
            <text x="${pCx.toFixed(1)}" y="${(pCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">P</text>
            <text x="${qCx.toFixed(1)}" y="${(qCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Q</text>
            <text x="${rCx.toFixed(1)}" y="${(rCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">R</text>
            <text x="${sCx.toFixed(1)}" y="${(sCy + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">S</text>
          </svg>`,
          answer: null,
          solutionHtml: `<b>Model Answer (5 marks):</b><br>
            (a) <b>P to Q:</b> A <b>slide (translation)</b> of <b>${dx} units to the right</b> and <b>${dy} units up</b>.<br>
            (b) <b>R to S:</b> A <b>half-turn (180&deg; rotation)</b> about the shared right corner of R.<br>
            (c) <b>P to S:</b> First <b>flip (reflect) P</b> across the line <b>OX</b> to position R, then make a <b>half-turn (180&deg; rotation)</b> to position S (or equivalently: flip horizontally across the vertical line at ${baseW} units right of O, then slide 2 units down).`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Winner' },
        { key: 'b', label: '(b) Tied position' },
        { key: 'c', label: '(c) Slowest runner' },
        { key: 'd', label: '(d) Race duration', unit: 'seconds' },
        { key: 'e', label: '(e) Difference (slowest − 1st)', unit: 'seconds' },
      ],
      syllabusObj: [180, 182],
      variants: [
        [['Al',11],['Ben',12],['Che',14],['Don',12],['Eze',10],['Fred',13]],
        [['Al',12],['Ben',10],['Che',11],['Don',13],['Eze',11],['Fred',14]],
        [['Al',13],['Ben',11],['Che',12],['Don',9],['Eze',12],['Fred',14]],
        [['Al',10],['Ben',13],['Che',11],['Don',13],['Eze',12],['Fred',15]],
        [['Al',14],['Ben',12],['Che',10],['Don',11],['Eze',13],['Fred',12]],
        [['Al',11],['Ben',14],['Che',13],['Don',11],['Eze',12],['Fred',10]],
        [['Al',12],['Ben',13],['Che',15],['Don',11],['Eze',13],['Fred',10]],
        [['Al',15],['Ben',12],['Che',11],['Don',10],['Eze',12],['Fred',14]],
        [['Al',13],['Ben',10],['Che',12],['Don',14],['Eze',11],['Fred',12]],
        [['Al',11],['Ben',12],['Che',10],['Don',13],['Eze',15],['Fred',13]],
        [['Al',10],['Ben',12],['Che',14],['Don',12],['Eze',13],['Fred',11]],
        [['Al',14],['Ben',11],['Che',13],['Don',11],['Eze',15],['Fred',10]],
        [['Al',12],['Ben',15],['Che',11],['Don',13],['Eze',10],['Fred',13]],
        [['Al',13],['Ben',11],['Che',9],['Don',12],['Eze',14],['Fred',11]],
        [['Al',11],['Ben',13],['Che',12],['Don',14],['Eze',12],['Fred',9]],
        [['Al',12],['Ben',14],['Che',11],['Don',10],['Eze',13],['Fred',13]],
      ],
      render(runners, S) {
        const sorted = [...runners].sort((a, b) => a[1] - b[1]);
        const winner = sorted[0][0], fastTime = sorted[0][1];
        const slowest = sorted[sorted.length - 1][0], slowTime = sorted[sorted.length - 1][1];
        // Find tied rank (1-indexed)
        let tieRank = 0, tieTime = 0, tieNames = [];
        for (let i = 0; i < sorted.length - 1; i++) {
          if (sorted[i][1] === sorted[i + 1][1]) {
            tieRank = i + 1;
            tieTime = sorted[i][1];
            tieNames = [sorted[i][0], sorted[i + 1][0]];
            break;
          }
        }
        const ordMap = {
          1: ['1st', 'first', '1', '1st place', 'first place'],
          2: ['2nd', 'second', '2', '2nd place', 'second place'],
          3: ['3rd', 'third', '3', '3rd place', 'third place'],
          4: ['4th', 'fourth', '4', '4th place', 'fourth place'],
          5: ['5th', 'fifth', '5', '5th place', 'fifth place'],
        };
        const yMax = slowTime <= 14 ? 14 : 16;
        const diff = slowTime - fastTime;
        return {
          promptHtml: `<p class="q-text">Six boys ran the 100 m race. The time (in seconds) taken by each boy is shown in the graph below.</p>
            <p class="q-text">(a) Who won the race? <i>(1 mark)</i><br>
            (b) For which position were two boys tied? <i>(1 mark)</i><br>
            (c) Who was the <b>SLOWEST</b> runner? <i>(1 mark)</i><br>
            (d) How long did the race last? <i>(1 mark)</i><br>
            (e) How much longer than the first-place runner did the <b>slowest</b> boy take to run the race? <i>(1 mark)</i></p>`,
          diagramHtml: S.barChart('Time taken to run 100 m', 'Boys', 'Time (seconds)', runners, yMax, 2),
          answer: { a: winner, b: ordMap[tieRank], c: slowest, d: slowTime, e: diff },
          solutionHtml: `<b>Answer: (a) ${winner}, (b) ${ordMap[tieRank][0]}, (c) ${slowest}, (d) ${slowTime} s, (e) ${diff} s</b> — Fastest (lowest time): ${winner} (${fastTime} s); Tied at ${tieTime} s (${tieNames.join(' &amp; ')}) for <b>${ordMap[tieRank][0]}</b> place; Slowest: ${slowest} (${slowTime} s), so the race lasted ${slowTime} s; Difference = ${slowTime} &minus; ${fastTime} = <b>${diff} seconds</b>.`,
        };
      },
    },
  ],
};
