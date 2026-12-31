/**
 * ============================================================================
 * T&T SEA 2017 Mathematics (04234011/T&T SEA 2017) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2017,
  code: '04234011/T&T SEA 2017',
  title: 'T&T SEA 2017 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION I (Q1–Q20, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'multi_field',
      fields: [
        { key: 'n1', label: '1st' },
        { key: 'n2', label: '2nd' },
        { key: 'n3', label: '3rd' },
        { key: 'n4', label: '4th' },
      ],
      syllabusObj: [6],
      variants: [
        [[8372, 8273, 8237, 8327], 'ASCENDING', 'smallest first'],
        [[5491, 5194, 5419, 5149], 'ASCENDING', 'smallest first'],
        [[7624, 7246, 7642, 7264], 'ASCENDING', 'smallest first'],
        [[3851, 3518, 3815, 3581], 'ASCENDING', 'smallest first'],
        [[9163, 9631, 9136, 9613], 'DESCENDING', 'largest first'],
        [[4728, 4287, 4782, 4278], 'ASCENDING', 'smallest first'],
        [[6539, 6395, 6593, 6359], 'DESCENDING', 'largest first'],
        [[2947, 2479, 2974, 2497], 'ASCENDING', 'smallest first'],
        [[8156, 8561, 8165, 8516], 'ASCENDING', 'smallest first'],
        [[7384, 7843, 7348, 7834], 'DESCENDING', 'largest first'],
        [[5619, 5196, 5691, 5169], 'ASCENDING', 'smallest first'],
        [[9427, 9274, 9472, 9247], 'ASCENDING', 'smallest first'],
        [[4183, 4831, 4138, 4813], 'DESCENDING', 'largest first'],
        [[6275, 6752, 6257, 6725], 'ASCENDING', 'smallest first'],
        [[3962, 3629, 3926, 3692], 'ASCENDING', 'smallest first'],
        [[8419, 8194, 8491, 8149], 'DESCENDING', 'largest first'],
      ],
      render([nums, dir, hint]) {
        const sorted = [...nums].sort((a, b) => (dir === 'ASCENDING' ? a - b : b - a));
        return {
          promptHtml: `<p class="q-text">Arrange these numbers in <b>${dir}</b> order (${hint}).</p>
            <div class="num-box">${nums.map((n) => `<span>${n}</span>`).join('')}</div>`,
          diagramHtml: '',
          answer: { n1: sorted[0], n2: sorted[1], n3: sorted[2], n4: sorted[3] },
          solutionHtml: `<b>Answer: ${sorted.join(', ')}</b> — Compare digits from left to right (thousands, hundreds, tens, ones) in ${dir.toLowerCase()} order.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        [612903, 'six hundred and twelve thousand, nine hundred and three'],
        [408517, 'four hundred and eight thousand, five hundred and seventeen'],
        [735042, 'seven hundred and thirty-five thousand and forty-two'],
        [290608, 'two hundred and ninety thousand, six hundred and eight'],
        [514089, 'five hundred and fourteen thousand and eighty-nine'],
        [803720, 'eight hundred and three thousand, seven hundred and twenty'],
        [360405, 'three hundred and sixty thousand, four hundred and five'],
        [921016, 'nine hundred and twenty-one thousand and sixteen'],
        [145804, 'one hundred and forty-five thousand, eight hundred and four'],
        [709312, 'seven hundred and nine thousand, three hundred and twelve'],
        [482060, 'four hundred and eighty-two thousand and sixty'],
        [650109, 'six hundred and fifty thousand, one hundred and nine'],
        [317028, 'three hundred and seventeen thousand and twenty-eight'],
        [840901, 'eight hundred and forty thousand, nine hundred and one'],
        [506230, 'five hundred and six thousand, two hundred and thirty'],
        [273007, 'two hundred and seventy-three thousand and seven'],
      ],
      render([num, words]) {
        const fmt = num.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral that represents ${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt}</b> — Write thousands period (${Math.floor(num / 1000)}) followed by the 3-digit units period (${String(num % 1000).padStart(3, '0')}).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [82],
      variants: [
        [6.94, 2.73], [8.76, 3.42], [9.85, 4.31], [7.68, 2.45],
        [5.92, 1.67], [8.43, 3.18], [9.51, 4.26], [6.84, 2.39],
        [7.35, 1.82], [9.24, 5.61], [8.16, 2.74], [6.45, 3.82],
        [9.08, 4.53], [7.52, 2.68], [8.61, 3.95], [9.37, 6.49],
      ],
      render([big, small]) {
        const ans = Number((big - small).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Subtract ${small.toFixed(2)} from ${big.toFixed(2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — Align decimal points: ${big.toFixed(2)} &minus; ${small.toFixed(2)} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10, 3],
      variants: [
        [26387, 100, 'HUNDRED'], [48742, 100, 'HUNDRED'], [35651, 100, 'HUNDRED'],
        [71249, 100, 'HUNDRED'], [19863, 100, 'HUNDRED'], [54972, 100, 'HUNDRED'],
        [62438, 100, 'HUNDRED'], [83155, 100, 'HUNDRED'], [41729, 1000, 'THOUSAND'],
        [67845, 1000, 'THOUSAND'], [29514, 1000, 'THOUSAND'], [53489, 1000, 'THOUSAND'],
        [14682, 100, 'HUNDRED'], [92346, 100, 'HUNDRED'], [38961, 100, 'HUNDRED'],
        [76540, 1000, 'THOUSAND'],
      ],
      render([num, place, word]) {
        const ans = Math.round(num / place) * place;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const checkDigit = Math.floor((num % place) / (place / 10));
        return {
          promptHtml: `<p class="q-text">Approximate ${fmt(num)} to the nearest <b>${word}</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The digit to the right of the ${word.toLowerCase()}s place is <b>${checkDigit}</b> (${checkDigit >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), giving <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [8, 7, 12], [9, 6, 11], [7, 8, 10], [10, 5, 9],
        [6, 9, 11], [11, 4, 8], [12, 5, 9], [9, 8, 13],
        [8, 9, 14], [7, 11, 12], [10, 7, 13], [6, 12, 10],
        [11, 6, 12], [12, 7, 15], [9, 10, 14], [8, 13, 15],
      ],
      render([rt, add, rhs]) {
        const sq = rt * rt;
        const lhs = rt + add;
        const ans = lhs - rhs;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${sq}</span></span> + ${add} = ${rhs} + &#9744;</p>
            <p class="q-text">Find the value of &#9744;.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${sq} = ${rt}, so ${rt} + ${add} = ${lhs}. Then &#9744; = ${lhs} &minus; ${rhs} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [3, 5, 6], [4, 2, 5], [2, 3, 4], [5, 1, 3],
        [3, 4, 7], [6, 3, 8], [4, 5, 9], [2, 7, 8],
        [5, 3, 4], [7, 2, 3], [4, 3, 5], [3, 7, 10],
        [6, 2, 7], [5, 5, 6], [8, 1, 4], [2, 5, 9],
      ],
      render([w, n, d], S) {
        const num = w * d + n;
        const sample = `${num}/${d}`;
        return {
          promptHtml: `<p class="q-text">Change ${S.mixed(w, n, d)} to an improper fraction.</p>`,
          diagramHtml: '',
          answer: [new RegExp(`^${num}\\s*/\\s*${d}$`)],
          sampleText: sample,
          solutionHtml: `<b>Answer: ${S.frac(num, d)}</b> — (${w} &times; ${d}) + ${n} = ${w * d} + ${n} = ${num}, so ${S.mixed(w, n, d)} = <b>${num}/${d}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [34, 35],
      variants: [
        [[32, 16, 8], 4, 'divide by 2'],
        [[64, 32, 16], 8, 'divide by 2'],
        [[80, 40, 20], 10, 'divide by 2'],
        [[96, 48, 24], 12, 'divide by 2'],
        [[48, 24, 12], 6, 'divide by 2'],
        [[128, 64, 32], 16, 'divide by 2'],
        [[160, 80, 40], 20, 'divide by 2'],
        [[81, 27, 9], 3, 'divide by 3'],
        [[54, 18, 6], 2, 'divide by 3'],
        [[108, 36, 12], 4, 'divide by 3'],
        [[112, 56, 28], 14, 'divide by 2'],
        [[72, 36, 18], 9, 'divide by 2'],
        [[144, 72, 36], 18, 'divide by 2'],
        [[200, 100, 50], 25, 'divide by 2'],
        [[135, 45, 15], 5, 'divide by 3'],
        [[240, 120, 60], 30, 'divide by 2'],
      ],
      render([seq, ans, rule]) {
        return {
          promptHtml: `<p class="q-text">Write the next term in the sequence below.</p>
            <p class="q-text" style="margin-left:24px;font-size:16.5px;"><b>${seq.join(', ')}, ____</b></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Pattern rule: ${rule} each time. ${seq[2]} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [89],
      variants: [
        [25, 40], [25, 60], [25, 80], [25, 120],
        [20, 45], [20, 65], [20, 85], [50, 74],
        [10, 90], [10, 130], [75, 40], [75, 80],
        [40, 50], [30, 60], [60, 50], [15, 60],
      ],
      render([pct, total]) {
        const ans = (pct * total) / 100;
        return {
          promptHtml: `<p class="q-text">What is ${pct}% of ${total}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — (${pct} &divide; 100) &times; ${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [8, 35], [4, 25], [10, 40], [3, 50],
        [7, 15], [11, 20], [2, 45], [6, 55],
        [9, 10], [5, 35], [1, 40], [12, 25],
        [7, 50], [3, 20], [10, 15], [4, 45],
      ],
      render([hr, min], S) {
        const mm = String(min).padStart(2, '0');
        return {
          promptHtml: `<p class="q-text">A clock is shown below. Write the time shown on the clock in digital notation.</p>`,
          diagramHtml: S.analogClock(hr, min),
          answer: [new RegExp(`^0?${hr}\\s*:\\s*${mm}$`)],
          sampleText: `${hr}:${mm}`,
          solutionHtml: `<b>Answer: ${hr}:${mm}</b> — The hour hand is past <b>${hr}</b> and the minute hand points to ${min / 5} (${mm} minutes).`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [164],
      variants: [
        [2750], [3500], [4250], [1800],
        [5600], [3200], [6450], [2150],
        [4900], [7250], [1650], [5350],
        [8400], [2950], [3050], [6750],
      ],
      render([g]) {
        const ans = Number((g / 1000).toFixed(3));
        return {
          promptHtml: `<p class="q-text" style="font-size:16px;">${g} g = ____ kg</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — 1 000 g = 1 kg, so ${g} &divide; 1 000 = <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 153],
      variants: [
        // [areaPerSq, [[c,r], ...shaded cells], label]
        [9, [[4,2],[5,2],[6,2],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5]], 'A'],
        [4, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5]], 'A'],
        [9, [[3,2],[4,2],[5,2],[6,2],[3,3],[4,3],[3,4],[4,4],[3,5],[4,5],[5,5],[6,5]], 'B'],
        [4, [[2,2],[3,2],[4,2],[5,2],[6,2],[4,3],[5,3],[4,4],[5,4],[4,5],[5,5]], 'A'],
        [9, [[4,1],[5,1],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3],[4,4],[5,4],[4,5],[5,5]], 'P'],
        [16, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[3,4],[4,4],[5,4],[5,5]], 'A'],
        [9, [[2,2],[3,2],[4,2],[2,3],[3,3],[4,3],[4,4],[5,4],[6,4],[4,5],[5,5],[6,5]], 'Q'],
        [4, [[2,2],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[2,5],[3,5],[4,5],[5,5]], 'A'],
        [9, [[3,2],[4,2],[5,2],[6,2],[7,2],[3,3],[4,3],[5,3],[3,4],[4,4],[5,4]], 'R'],
        [16, [[3,2],[4,2],[5,2],[6,2],[3,3],[4,3],[5,3],[6,3],[5,4],[6,4],[5,5],[6,5]], 'A'],
        [4, [[2,2],[3,2],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[6,5],[7,5]], 'S'],
        [9, [[4,2],[5,2],[6,2],[7,2],[4,3],[5,3],[6,3],[7,3],[2,4],[3,4],[4,4],[5,4],[2,5],[3,5]], 'A'],
        [16, [[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4]], 'T'],
        [4, [[3,1],[4,1],[5,1],[3,2],[4,2],[5,2],[3,3],[4,3],[5,3],[6,3],[7,3],[6,4],[7,4],[6,5],[7,5]], 'A'],
        [9, [[2,2],[3,2],[4,2],[5,2],[6,2],[2,3],[3,3],[5,3],[6,3],[2,4],[3,4],[5,4],[6,4]], 'M'],
        [16, [[4,2],[5,2],[6,2],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4]], 'A'],
      ],
      render([sqArea, cells, lbl]) {
        const cols = 10, rows = 8, s = 26, ox = 10, oy = 10;
        const set = new Set(cells.map(([c, r]) => `${c},${r}`));
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const sh = set.has(`${c},${r}`);
            rects += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${sh ? '#9ca3af' : '#fff'}" stroke="#111" stroke-width="1"/>`;
          }
        }
        const mid = cells[Math.floor(cells.length / 2)];
        const count = cells.length;
        const ans = count * sqArea;
        return {
          promptHtml: `<p class="q-text">In the diagram below, each small square has an area of ${sqArea} cm&sup2;. Calculate the area of Shape ${lbl}.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="280" height="228" aria-label="Grid shape ${lbl}">
            ${rects}
            <text x="${ox + mid[0] * s + s / 2}" y="${oy + mid[1] * s + s / 2 + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700" fill="#111">${lbl}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Shape ${lbl} covers <b>${count}</b> small squares. Area = ${count} &times; ${sqArea} cm&sup2; = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'mixed_number', unit: 'kg',
      syllabusObj: [168, 57],
      variants: [
        ['Mala', ['Flour', 10, 0, 1], ['Rice', 5, 1, 4], ['Sugar', 2, 0, 1]],
        ['Ramesh', ['Flour', 8, 0, 1], ['Rice', 4, 3, 4], ['Sugar', 3, 0, 1]],
        ['Tasha', ['Flour', 12, 0, 1], ['Rice', 6, 1, 2], ['Sugar', 2, 0, 1]],
        ['Dev', ['Flour', 5, 0, 1], ['Rice', 3, 1, 4], ['Sugar', 4, 1, 2]],
        ['Sonia', ['Flour', 10, 0, 1], ['Rice', 4, 1, 2], ['Sugar', 1, 3, 4]],
        ['Kerry', ['Flour', 6, 0, 1], ['Rice', 5, 3, 4], ['Sugar', 2, 1, 4]],
        ['Nadia', ['Flour', 9, 0, 1], ['Rice', 2, 1, 2], ['Sugar', 3, 0, 1]],
        ['Andre', ['Flour', 7, 0, 1], ['Rice', 4, 1, 4], ['Sugar', 2, 0, 1]],
        ['Priya', ['Flour', 10, 0, 1], ['Rice', 3, 3, 4], ['Sugar', 4, 0, 1]],
        ['Dwayne', ['Flour', 11, 0, 1], ['Rice', 2, 1, 4], ['Sugar', 3, 1, 2]],
        ['Kavita', ['Flour', 8, 0, 1], ['Rice', 6, 1, 4], ['Sugar', 1, 1, 2]],
        ['Jermaine', ['Flour', 12, 0, 1], ['Rice', 5, 3, 4], ['Sugar', 2, 0, 1]],
        ['Shantel', ['Flour', 6, 0, 1], ['Rice', 3, 1, 2], ['Sugar', 2, 1, 4]],
        ['Ravi', ['Flour', 9, 0, 1], ['Rice', 4, 3, 4], ['Sugar', 3, 0, 1]],
        ['Celine', ['Flour', 15, 0, 1], ['Rice', 2, 1, 2], ['Sugar', 1, 3, 4]],
        ['Tariq', ['Flour', 7, 0, 1], ['Rice', 5, 1, 4], ['Sugar', 4, 0, 1]],
      ],
      render([name, b1, b2, b3]) {
        const bags = [b1, b2, b3];
        const totalQ = bags.reduce((acc, [, w, n, d]) => acc + w * 4 + (n * 4) / d, 0);
        const whole = Math.floor(totalQ / 4);
        const rem = totalQ % 4;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = rem ? gcd(rem, 4) : 1;
        const fn = rem / g, fd = 4 / g;
        const ansStr = rem ? `${whole} ${fn}/${fd}` : `${whole}`;
        const dec = totalQ / 4;
        const bagSvg = bags.map(([lbl, w, n, d], i) => {
          const x = 16 + i * 116;
          const wt = n ? `${w} ${n}/${d} kg` : `${w} kg`;
          const bh = i === 0 ? 78 : i === 1 ? 66 : 54;
          const by = 104 - bh;
          return `<g>
            <path d="M${x + 12} ${by + 10} Q${x + 48} ${by - 4} ${x + 84} ${by + 10} L${x + 92} 106 Q${x + 48} 114 ${x + 4} 106 Z" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
            <text x="${x + 48}" y="${by + bh * 0.44}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
            <text x="${x + 48}" y="${by + bh * 0.74}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${wt}</text>
          </g>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">${name} bought the items shown below. Calculate the <b>total</b> mass of the items.</p>`,
          diagramHtml: `<svg viewBox="0 0 368 124" width="350" height="118" aria-label="Grocery bags">${bagSvg}</svg>`,
          answer: { str: ansStr, dec },
          solutionHtml: `<b>Answer: ${ansStr} kg</b> (or ${dec} kg) — Sum of the three masses = <b>${ansStr} kg</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [138, 143],
      variants: [
        [56], [48], [64], [72], [36], [84], [92], [108],
        [44], [68], [76], [88], [96], [116], [52], [124],
      ],
      render([p]) {
        const ans = p / 4;
        return {
          promptHtml: `<p class="q-text">The perimeter of a square is ${p} cm. What is the length of one side of the square?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — A square has 4 equal sides: ${p} &divide; 4 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'ml',
      syllabusObj: [156, 98],
      variants: [
        ['Akeem', 100, 4], ['Nisha', 120, 5], ['Marcus', 150, 4], ['Sasha', 80, 6],
        ['Kieran', 125, 4], ['Tricia', 75, 6], ['Darius', 150, 5], ['Alana', 90, 5],
        ['Brandon', 110, 6], ['Reanna', 200, 3], ['Jevon', 125, 6], ['Zara', 60, 7],
        ['Mikayla', 140, 5], ['Omari', 85, 4], ['Serena', 130, 5], ['Caleb', 175, 4],
      ],
      render([name, perL, litres]) {
        const ans = perL * litres;
        return {
          promptHtml: `<p class="q-text">${name} is making juice for a class party. For every 1 litre of water, ${name} uses ${perL} ml of juice mix. If ${name} uses ${litres} litres of water, how many ml of juice mix are used?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} ml</b> — ${perL} ml &times; ${litres} = <b>${ans} ml</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        // [pencilStart, pencilEnd, penStart, penEnd]
        [3, 8, 2, 10], [2, 7, 1, 9], [4, 9, 1, 10], [1, 6, 2, 11],
        [3, 7, 1, 10], [2, 8, 1, 11], [4, 8, 2, 11], [1, 7, 2, 10],
        [3, 9, 1, 11], [5, 9, 2, 10], [2, 6, 1, 11], [4, 10, 1, 9],
        [3, 8.5, 1.5, 10], [2, 6.5, 1, 10.5], [3.5, 8, 1.5, 11], [1, 5.5, 2.5, 11],
      ],
      render([p1, p2, n1, n2]) {
        const lenPencil = Number((p2 - p1).toFixed(1));
        const lenPen = Number((n2 - n1).toFixed(1));
        const ans = Number(Math.abs(lenPen - lenPencil).toFixed(1));
        let ticks = '', labels = '';
        for (let mm = 0; mm <= 120; mm++) {
          const x = 24 + mm * 3.5;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const y1 = isCm ? 116 : isHalf ? 122 : 128;
          ticks += `<line x1="${x.toFixed(1)}" y1="${y1}" x2="${x.toFixed(1)}" y2="138" stroke="#111" stroke-width="${isCm ? 1.25 : 0.85}"/>`;
          if (isCm) labels += `<text x="${x.toFixed(1)}" y="153" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${mm / 10}</text>`;
        }
        const xOf = (cm) => 24 + cm * 35;
        const px1 = xOf(p1), px2 = xOf(p2), nx1 = xOf(n1), nx2 = xOf(n2);
        return {
          promptHtml: `<p class="q-text">The lengths of a pencil and a pen are shown below. What is the <b>difference</b> in length between the pencil and the pen?</p>`,
          diagramHtml: `<svg viewBox="0 0 470 166" width="445" height="156" aria-label="Pencil and pen measured on centimetre ruler">
            <!-- Pencil -->
            <g>
              <rect x="${px1.toFixed(1)}" y="24" width="${(px2 - px1 - 14).toFixed(1)}" height="14" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
              <polygon points="${(px2 - 14).toFixed(1)},24 ${px2.toFixed(1)},31 ${(px2 - 14).toFixed(1)},38" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
              <polygon points="${(px2 - 5).toFixed(1)},28.5 ${px2.toFixed(1)},31 ${(px2 - 5).toFixed(1)},33.5" fill="#111"/>
              <text x="${((px1 + px2) / 2).toFixed(1)}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pencil</text>
              <line x1="${px1.toFixed(1)}" y1="38" x2="${px1.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
              <line x1="${px2.toFixed(1)}" y1="31" x2="${px2.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
            </g>
            <!-- Pen -->
            <g>
              <polygon points="${nx1.toFixed(1)},74 ${(nx1 + 14).toFixed(1)},67 ${(nx1 + 14).toFixed(1)},81" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
              <rect x="${(nx1 + 14).toFixed(1)}" y="67" width="${(nx2 - nx1 - 14).toFixed(1)}" height="14" rx="3" fill="#4b5563" stroke="#111" stroke-width="1.2"/>
              <text x="${((nx1 + nx2) / 2).toFixed(1)}" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pen</text>
              <line x1="${nx1.toFixed(1)}" y1="74" x2="${nx1.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
              <line x1="${nx2.toFixed(1)}" y1="81" x2="${nx2.toFixed(1)}" y2="116" stroke="#64748b" stroke-width="0.9" stroke-dasharray="3,3"/>
            </g>
            <!-- Ruler -->
            <rect x="8" y="116" width="454" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="456" y="153" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">cm</text>
            ${ticks}${labels}
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Pencil = ${p2} &minus; ${p1} = ${lenPencil} cm; Pen = ${n2} &minus; ${n1} = ${lenPen} cm. Difference = |${lenPen} &minus; ${lenPencil}| = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [128],
      variants: [
        // [targetWord, [angleDegA, angleDegB, angleDegC, angleDegD], ansLetter]
        ['obtuse', [250, 45, 180, 145], 'D'],
        ['acute', [135, 50, 180, 240], 'B'],
        ['obtuse', [125, 35, 260, 180], 'A'],
        ['reflex', [60, 140, 235, 90], 'C'],
        ['acute', [150, 225, 180, 40], 'D'],
        ['obtuse', [55, 130, 90, 255], 'B'],
        ['straight', [140, 45, 180, 250], 'C'],
        ['right', [120, 90, 40, 230], 'B'],
        ['reflex', [265, 145, 55, 180], 'A'],
        ['obtuse', [35, 90, 155, 240], 'C'],
        ['acute', [245, 130, 65, 180], 'C'],
        ['obtuse', [180, 50, 260, 115], 'D'],
        ['right', [145, 235, 50, 90], 'D'],
        ['reflex', [90, 220, 45, 135], 'B'],
        ['acute', [30, 120, 250, 180], 'A'],
        ['straight', [180, 135, 50, 245], 'A'],
      ],
      render([kind, degs, ans]) {
        const letters = ['A', 'B', 'C', 'D'];
        const drawAngle = (deg, idx) => {
          const cx = 64 + idx * 104, cy = 66, L = 40;
          const a1 = 0; // ray 1 along +x
          const a2 = -deg * Math.PI / 180; // CCW in math = negative y in SVG
          const x1 = cx + L * Math.cos(a1), y1 = cy + L * Math.sin(a1);
          const x2 = cx + L * Math.cos(a2), y2 = cy + L * Math.sin(a2);
          const rArc = 16;
          const ax1 = cx + rArc * Math.cos(a1), ay1 = cy + rArc * Math.sin(a1);
          const ax2 = cx + rArc * Math.cos(a2), ay2 = cy + rArc * Math.sin(a2);
          const large = deg > 180 ? 1 : 0;
          const midA = -(deg / 2) * Math.PI / 180;
          const lx = cx + 27 * Math.cos(midA), ly = cy + 27 * Math.sin(midA) + 4;
          const arcEl = deg === 90
            ? `<polyline points="${cx + 12},${cy} ${cx + 12},${cy - 12} ${cx},${cy - 12}" fill="none" stroke="#111" stroke-width="1.2"/>`
            : `<path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${rArc} ${rArc} 0 ${large} 0 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`;
          return `<g>
            <line x1="${cx}" y1="${cy}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#111" stroke-width="1.6" marker-end="url(#ang-arr)"/>
            <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#111" stroke-width="1.6" marker-end="url(#ang-arr)"/>
            <circle cx="${cx}" cy="${cy}" r="2.2" fill="#111"/>
            ${arcEl}
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${letters[idx]}</text>
          </g>`;
        };
        const ruleText = kind === 'obtuse' ? 'between 90&deg; and 180&deg;'
          : kind === 'acute' ? 'less than 90&deg;'
          : kind === 'right' ? 'equal to 90&deg;'
          : kind === 'straight' ? 'equal to 180&deg;'
          : 'greater than 180&deg; and less than 360&deg;';
        return {
          promptHtml: `<p class="q-text">Which of the angles below is <b>${kind}</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 436 128" width="420" height="122" aria-label="Four angles A, B, C, D">
            <defs><marker id="ang-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 2L9 5L1 8z" fill="#111"/></marker></defs>
            ${degs.map((d, i) => drawAngle(d, i)).join('')}
          </svg>`,
          answer: [ans, ans.toLowerCase(), `angle ${ans.toLowerCase()}`],
          solutionHtml: `<b>Answer: ${ans}</b> — A(n) ${kind} angle is ${ruleText}. Angle <b>${ans}</b> (${degs[letters.indexOf(ans)]}&deg;) is ${kind}.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        // 10 cols x 6 rows, mirror line AB at col 5; left-side vertex chain starting & ending on col 5
        [[[5,1],[4,1],[4,3],[3,3],[3,4],[1,5],[5,5]]],
        [[[5,1],[3,1],[3,2],[2,3],[2,5],[5,5]]],
        [[[5,1],[4,2],[2,2],[2,4],[4,4],[5,5]]],
        [[[5,1],[2,1],[3,3],[1,4],[3,5],[5,5]]],
        [[[5,1],[4,1],[3,2],[3,4],[2,5],[5,5]]],
        [[[5,1],[3,2],[1,2],[2,4],[4,5],[5,5]]],
        [[[5,1],[4,1],[4,2],[2,3],[2,5],[5,5]]],
        [[[5,1],[2,2],[2,3],[1,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[3,3],[1,3],[1,5],[5,5]]],
        [[[5,1],[4,2],[3,2],[2,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[2,2],[3,4],[1,5],[5,5]]],
        [[[5,1],[4,1],[2,3],[4,4],[2,5],[5,5]]],
        [[[5,1],[2,1],[2,2],[1,4],[4,5],[5,5]]],
        [[[5,1],[4,2],[2,3],[2,4],[3,5],[5,5]]],
        [[[5,1],[3,1],[4,3],[2,4],[2,5],[5,5]]],
        [[[5,1],[2,2],[3,3],[1,4],[4,5],[5,5]]],
      ],
      render([leftPts]) {
        const cols = 10, rows = 6, cell = 30, ox = 22, oy = 26;
        const rightPts = leftPts.map(([c, r]) => [10 - c, r]);
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#94a3b8" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#94a3b8" stroke-width="0.9"/>`;
        const ptStr = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const mx = ox + 5 * cell;
        return {
          promptHtml: `<p class="q-text">Complete the shape below using <b>AB</b> as the line of symmetry. <i>(Click grid points on the right of AB in order to draw the reflected half.)</i></p>`,
          diagramHtml: `<svg class="sym-svg" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="5" data-maxc="10" data-maxr="${rows}" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="344" height="232" aria-label="Symmetry grid with line AB">
            ${g}
            <line x1="${mx}" y1="${oy - 10}" x2="${mx}" y2="${oy + rows * cell + 10}" stroke="#111" stroke-width="2" stroke-dasharray="7,4"/>
            <text x="${mx}" y="${oy - 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${mx}" y="${oy + rows * cell + 23}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <polyline points="${ptStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>
            <polyline class="sym-sol" points="${ptStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4" stroke-linejoin="round"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${mx - 6}" y="${oy - 6}" width="${5 * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer:</b> Reflect each vertex across line AB (distance to the right of AB equals distance to the left): ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}. (Toggle <b>Show Solutions</b> to view the green dashed mirror outline on the grid.)`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [101, 104],
      variants: [
        // [given5Squares, validMissingSquare, description]
        [[[0,2],[1,2],[1,1],[2,1],[3,0]], [2,0], 'Add one square directly above the middle-right square (or directly below the top-right square) so all 6 faces form a 2-2-2 staircase net of a cube.'],
        [[[0,1],[1,1],[2,1],[3,1],[1,0]], [1,2], 'Add one square directly below any of the 4 squares in the middle row (e.g. below column 2) to form a 1-4-1 net of a cube.'],
        [[[0,1],[1,1],[2,1],[3,1],[0,0]], [2,2], 'Add one square below the middle row (any of the 4 bottom positions) to form a valid 1-4-1 cube net.'],
        [[[1,0],[1,1],[1,2],[1,3],[0,1]], [2,2], 'Add one square to the right of the vertical 4-square strip to complete the 1-4-1 cube net.'],
        [[[0,1],[1,1],[2,1],[2,2],[3,2]], [0,0], 'Add one square above the far-left square (or below column 1) to form a 1-3-2 cube net.'],
        [[[0,0],[1,0],[1,1],[2,1],[2,2]], [3,2], 'Add one square to the right of the bottom square to complete the 2-2-2 staircase net of a cube.'],
        [[[0,1],[1,1],[2,1],[1,0],[2,2]], [3,1], 'Add one square to the right of the middle row to complete the 1-4-1 cube net.'],
        [[[0,1],[1,1],[2,1],[3,1],[2,2]], [2,0], 'Add one square above the middle row to complete the 1-4-1 cube net.'],
        [[[1,0],[1,1],[2,1],[2,2],[2,3]], [3,2], 'Add one square to the right of the 3-square column to form a 1-3-2 cube net.'],
        [[[0,2],[1,2],[2,2],[2,1],[3,1]], [1,3], 'Add one square below the middle square of the bottom row to form a 1-3-2 cube net.'],
        [[[0,1],[1,1],[2,1],[3,1],[3,0]], [0,2], 'Add one square below the middle row to complete the 1-4-1 cube net.'],
        [[[1,0],[2,0],[1,1],[1,2],[0,2]], [0,3], 'Add one square below the bottom-left square (or right of column 2) to complete the cube net.'],
        [[[0,0],[0,1],[1,1],[1,2],[2,2]], [2,3], 'Add one square below the bottom-right square to form the 2-2-2 staircase net.'],
        [[[0,1],[1,1],[2,1],[1,2],[3,1]], [1,0], 'Add one square above the middle row to form a cross-shaped 1-4-1 cube net.'],
        [[[0,2],[1,2],[1,1],[2,1],[2,0]], [3,0], 'Add one square to the right of the top square to complete the 2-2-2 staircase net.'],
        [[[0,1],[1,1],[2,1],[2,0],[3,0]], [1,2], 'Add one square below the middle square of the lower row to complete the 2-3-1 cube net.'],
      ],
      render([given, missing, desc]) {
        const s = 32, ox = 24, oy = 16;
        const drawNet = (withSol) => {
          let rects = given.map(([c, r]) => `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
          if (withSol) {
            rects += `<rect x="${ox + missing[0] * s}" y="${oy + missing[1] * s}" width="${s}" height="${s}" fill="#bbf7d0" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>`;
          }
          return `<svg viewBox="0 0 180 156" width="180" height="156" aria-label="Cube net">${rects}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Complete the drawing below to show the net of a cube. <i>(Describe where to add the 6th square and check your answer against the solution diagram.)</i></p>`,
          diagramHtml: drawNet(false),
          answer: null,
          solutionHtml: `<b>Answer:</b> A cube has <b>6 square faces</b>. ${desc}<div style="margin-top:6px;">${drawNet(true)}</div>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'goals',
      syllabusObj: [180, 181],
      variants: [
        // [rows: [[name, iconCount], ...], valPerIcon]
        [[['Keshore', 3], ['Lester', 2], ['Richard', 2.5]], 2],
        [[['Keshore', 2], ['Lester', 3.5], ['Richard', 2]], 4],
        [[['Devon', 4], ['Andre', 2.5], ['Kyle', 1.5]], 2],
        [[['Suresh', 3.5], ['Marvin', 2], ['Toby', 1.5]], 4],
        [[['Akeel', 2.5], ['Jared', 3], ['Nolan', 2]], 6],
        [[['Keron', 3], ['Dillon', 1.5], ['Shaquille', 2]], 2],
        [[['Rohan', 2], ['Micah', 2.5], ['Zion', 4]], 4],
        [[['Tariq', 4], ['Omari', 3.5], ['Caleb', 1.5]], 2],
        [[['Adrian', 1.5], ['Brandon', 3], ['Shane', 2.5]], 6],
        [[['Keshore', 2.5], ['Lester', 2.5], ['Richard', 3]], 4],
        [[['Vinesh', 3], ['Rishi', 2], ['Kiran', 3.5]], 2],
        [[['Liam', 4], ['Noah', 2], ['Ethan', 1.5]], 4],
        [[['Jaden', 2.5], ['Aiden', 1.5], ['Tyler', 2]], 8],
        [[['Isaiah', 3.5], ['Josiah', 3], ['Elijah', 2]], 2],
        [[['Dante', 2], ['Kobe', 4.5], ['Malik', 1]], 4],
        [[['Simeon', 3], ['Gideon', 2.5], ['Aaron', 2]], 4],
      ],
      render([rows, val]) {
        const totIcons = rows.reduce((a, [, c]) => a + c, 0);
        const totalGoals = totIcons * val;
        const ball = (x, y) => `<g transform="translate(${x},${y})"><circle cx="0" cy="0" r="8" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M-3 -7.3 Q0 0 -3 7.3 M3 -7.3 Q0 0 3 7.3" fill="none" stroke="#111" stroke-width="1"/></g>`;
        const halfBall = (x, y) => `<g transform="translate(${x},${y})"><path d="M0 -8 A8 8 0 0 0 0 8 Z" fill="#fff" stroke="#111" stroke-width="1.2"/><path d="M-3 -7.3 Q-1 0 -3 7.3" fill="none" stroke="#111" stroke-width="1"/></g>`;
        const trs = rows.map(([nm, cnt]) => {
          const full = Math.floor(cnt), hasHalf = cnt - full >= 0.4;
          let svg = '';
          for (let i = 0; i < full; i++) svg += ball(14 + i * 24, 12);
          if (hasHalf) svg += halfBall(14 + full * 24, 12);
          return `<tr><td style="text-align:left;padding:5px 10px;">${nm}</td><td style="text-align:left;padding:4px 10px;"><svg viewBox="0 0 132 24" width="132" height="24" style="vertical-align:middle;">${svg}</svg></td></tr>`;
        }).join('');
        const inlineBall = `<svg viewBox="0 0 20 20" width="18" height="18" style="vertical-align:middle;">${ball(10, 10)}</svg>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the goals scored by 3 players in a football match. A total of ${totalGoals} goals were scored.</p>
            <table class="exam-table" style="width:70%;">
              <tr><th>Player</th><th>Number of Goals</th></tr>
              ${trs}
            </table>
            <p class="q-text" style="margin-top:8px;">How many goals does ${inlineBall} represent?</p>`,
          diagramHtml: '',
          answer: val,
          solutionHtml: `<b>Answer: ${val} goals</b> — Total icons = ${rows.map(([, c]) => c).join(' + ')} = ${totIcons}. Each ${inlineBall} represents ${totalGoals} &divide; ${totIcons} = <b>${val} goals</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'ice-cream cones',
      syllabusObj: [179, 180],
      variants: [
        // [Mon, Tue, Wed, Thur, Fri]
        [6, 12, 8, 4, 10], [8, 10, 6, 4, 12], [4, 12, 10, 6, 8], [10, 8, 6, 4, 14],
        [6, 14, 8, 6, 10], [8, 12, 4, 10, 6], [12, 6, 8, 4, 10], [4, 10, 12, 8, 6],
        [6, 8, 14, 4, 12], [10, 12, 6, 8, 4], [8, 6, 10, 12, 14], [4, 14, 8, 6, 12],
        [12, 10, 4, 6, 8], [6, 10, 12, 8, 14], [10, 4, 8, 12, 6], [8, 14, 6, 10, 12],
      ],
      render([mon, tue, wed, thu, fri]) {
        const total = mon + tue + wed + thu + fri;
        const sum4 = mon + tue + wed + thu;
        const days = [['Mon', mon], ['Tue', tue], ['Wed', wed], ['Thur', thu], ['Fri', null]];
        const drawChart = (showFri) => {
          const ox = 52, oy = 30, gw = 260, gh = 160, yMax = 16, yStep = 2;
          let grid = '';
          for (let v = 0; v <= yMax; v += yStep) {
            const y = oy + gh - (v / yMax) * gh;
            grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#94a3b8" stroke-width="0.8"/>`;
            if (v <= 14) grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${v}</text>`;
          }
          const slot = gw / 5, bw = 28;
          const bars = days.map(([lbl, val], i) => {
            const x = ox + i * slot + (slot - bw) / 2;
            const v = i === 4 ? (showFri ? fri : 0) : val;
            const h = (v / yMax) * gh;
            const y = oy + gh - h;
            return `${v > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${i === 4 ? '#16a34a' : '#4b5563'}" stroke="#111" stroke-width="1.3"/>` : ''}
              <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbl}</text>`;
          }).join('');
          return `<svg viewBox="0 0 340 232" width="335" height="228" aria-label="Ice-cream cones bar graph">
            <text x="${ox + gw / 2}" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Ice-cream cones sold in five days</text>
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            ${bars}
            <text x="15" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 15 ${oy + gh / 2})">No. of ice-cream cones</text>
            <text x="${ox + gw / 2}" y="${oy + gh + 35}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Day</text>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">The incomplete bar graph below shows the number of ice-cream cones sold in 5 days. A total of ${total} ice-cream cones were sold. Draw the bar to show the number of ice-cream cones sold on Friday. <i>(Enter Friday's number of cones below.)</i></p>`,
          diagramHtml: drawChart(false),
          answer: fri,
          solutionHtml: `<b>Answer: ${fri} ice-cream cones</b> — Mon (${mon}) + Tue (${tue}) + Wed (${wed}) + Thur (${thu}) = ${sum4}. Friday = ${total} &minus; ${sum4} = <b>${fri}</b>.<div style="margin-top:6px;">${drawChart(true)}</div>`,
        };
      },
    },
    // ========================== SECTION II (Q21–Q40, 2 or 3 marks each) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [3, 4, 5, 2, 2, 3], [4, 3, 4, 1, 2, 3], [2, 5, 6, 3, 3, 4], [5, 2, 3, 1, 3, 5],
        [3, 5, 8, 2, 1, 2], [4, 4, 5, 2, 1, 2], [1, 7, 8, 3, 1, 4], [2, 3, 5, 4, 3, 4],
        [3, 2, 3, 2, 5, 6], [5, 3, 4, 1, 5, 8], [2, 4, 7, 3, 1, 2], [4, 5, 6, 2, 2, 3],
        [1, 3, 4, 4, 4, 5], [3, 7, 10, 2, 3, 5], [2, 5, 6, 1, 4, 9], [4, 2, 5, 3, 2, 3],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcm = (d1 * d2) / gcd(d1, d2);
        const totNum = (w1 * d1 + n1) * (lcm / d1) + (w2 * d2 + n2) * (lcm / d2);
        const g = gcd(totNum, lcm);
        const sNum = totNum / g, sDen = lcm / g;
        const w = Math.floor(sNum / sDen), r = sNum % sDen;
        const ansStr = r ? `${w} ${r}/${sDen}` : `${w}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;">${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: { str: ansStr, dec: sNum / sDen },
          solutionHtml: `<b>Answer: ${r ? S.mixed(w, r, sDen) : w}</b> — Whole numbers: ${w1} + ${w2} = ${w1 + w2}. Fractions (LCM ${lcm}): ${S.frac(n1 * (lcm / d1), lcm)} + ${S.frac(n2 * (lcm / d2), lcm)} = ${S.frac(n1 * (lcm / d1) + n2 * (lcm / d2), lcm)}. Total = <b>${ansStr}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [59, 69],
      variants: [
        // [n1, d1, word1, partVal, n2, d2, word2]
        [2, 3, 'Two-thirds', 48, 3, 4, 'three-quarters'],
        [3, 4, 'Three-quarters', 36, 2, 3, 'two-thirds'],
        [2, 5, 'Two-fifths', 24, 3, 4, 'three-quarters'],
        [3, 5, 'Three-fifths', 45, 2, 3, 'two-thirds'],
        [2, 3, 'Two-thirds', 40, 4, 5, 'four-fifths'],
        [3, 4, 'Three-quarters', 60, 2, 5, 'two-fifths'],
        [4, 5, 'Four-fifths', 48, 5, 6, 'five-sixths'],
        [5, 6, 'Five-sixths', 50, 3, 5, 'three-fifths'],
        [2, 3, 'Two-thirds', 56, 3, 4, 'three-quarters'],
        [3, 5, 'Three-fifths', 36, 5, 6, 'five-sixths'],
        [3, 8, 'Three-eighths', 27, 2, 3, 'two-thirds'],
        [5, 8, 'Five-eighths', 45, 5, 6, 'five-sixths'],
        [2, 5, 'Two-fifths', 36, 5, 9, 'five-ninths'],
        [3, 4, 'Three-quarters', 42, 5, 7, 'five-sevenths'],
        [4, 7, 'Four-sevenths', 32, 3, 4, 'three-quarters'],
        [5, 6, 'Five-sixths', 40, 3, 8, 'three-eighths'],
      ],
      render([n1, d1, w1, val, n2, d2, w2]) {
        const whole = (val * d1) / n1;
        const ans = (whole * n2) / d2;
        return {
          promptHtml: `<p class="q-text">${w1} of a number is ${val}. What is ${w2} of the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n1}/${d1} = ${val}, so 1/${d1} = ${val / n1}, and the whole number = ${val / n1} &times; ${d1} = ${whole}. Then ${n2}/${d2} of ${whole} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'plums',
      syllabusObj: [23, 31],
      variants: [
        ['Ryan', 13, 6, 3], ['Devon', 14, 7, 5], ['Alicia', 12, 8, 4], ['Kevon', 15, 6, 2],
        ['Shania', 11, 9, 6], ['Jaden', 16, 5, 4], ['Maya', 13, 8, 5], ['Caleb', 17, 6, 3],
        ['Priya', 14, 9, 2], ['Omari', 18, 5, 3], ['Tessa', 12, 7, 6], ['Darius', 15, 8, 7],
        ['Zoe', 19, 4, 2], ['Nikhil', 16, 7, 5], ['Kaya', 14, 8, 3], ['Liam', 15, 9, 4],
      ],
      render([name, heaps, perHeap, extra]) {
        const ans = heaps * perHeap + extra;
        return {
          promptHtml: `<p class="q-text">${name} picked a bucket of plums. ${name} made ${heaps} heaps. Each heap contained ${perHeap} plums and had ${extra} extra plums. How many plums did ${name} pick?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} plums</b> — (${heaps} &times; ${perHeap}) + ${extra} = ${heaps * perHeap} + ${extra} = <b>${ans} plums</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'posters' },
        { key: 'b', label: '(b) Poster' },
      ],
      syllabusObj: [22, 29],
      variants: [
        // [name, totalPics, perPoster, targetPic]
        ['Zack', 152, 8, 60], ['Nadia', 144, 6, 45], ['Kieran', 162, 9, 58], ['Sasha', 126, 7, 52],
        ['Andre', 168, 8, 75], ['Priya', 135, 9, 66], ['Marcus', 140, 7, 46], ['Talia', 156, 6, 51],
        ['Dev', 184, 8, 69], ['Celine', 171, 9, 85], ['Tariq', 132, 6, 39], ['Maya', 161, 7, 59],
        ['Brandon', 176, 8, 92], ['Alana', 153, 9, 77], ['Rohan', 168, 6, 44], ['Kaya', 147, 7, 65],
      ],
      render([name, total, per, target]) {
        const posters = total / per;
        const q = Math.floor(target / per), r = target % per;
        const posterNum = Math.ceil(target / per);
        const ord = posterNum === 1 ? 'st' : posterNum === 2 ? 'nd' : posterNum === 3 ? 'rd' : 'th';
        return {
          promptHtml: `<p class="q-text">Pictures are numbered in sequence from 1 to ${total}. ${name} is sticking ${per} pictures in order on a bristol board to form posters.</p>
            <p class="q-text"><b>(a)</b> How many posters can ${name} make? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> On which poster will the picture numbered ${target} be found? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: posters,
            b: [new RegExp(`^(poster\\s*)?${posterNum}(${ord})?(\\s*poster)?$`, 'i')],
          },
          sampleText: { b: String(posterNum) },
          solutionHtml: `<b>(a) ${posters} posters</b> — ${total} &divide; ${per} = <b>${posters}</b>.<br><b>(b) Poster ${posterNum} (${posterNum}${ord})</b> — ${target} &divide; ${per} = ${q} remainder ${r}. The first ${q} posters hold pictures 1 to ${q * per}, so picture ${target} is on <b>Poster ${posterNum}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'years',
      syllabusObj: [12, 99],
      variants: [
        // [childName, childAge, diffFatherOlder] -> childAge^2 - diff must be even
        ['Jada', 9, 11], ['Kobe', 9, 9], ['Nadia', 9, 7], ['Liam', 9, 5],
        ['Amara', 8, 6], ['Devon', 8, 8], ['Tessa', 8, 4], ['Zane', 8, 10],
        ['Sonia', 10, 8], ['Rishi', 10, 6], ['Chloe', 10, 12], ['Tariq', 10, 10],
        ['Kaya', 9, 13], ['Ethan', 8, 12], ['Maya', 10, 4], ['Noah', 9, 3],
      ],
      render([name, age, diff]) {
        const sum = age * age;
        const mother = (sum - diff) / 2;
        const father = mother + diff;
        return {
          promptHtml: `<p class="q-text">${name} is ${age} years old. The sum of ${name}&rsquo;s parents&rsquo; ages is the square of ${name}&rsquo;s age. The father is ${diff} years older than the mother. How old is ${name}&rsquo;s mother?</p>`,
          diagramHtml: '',
          answer: mother,
          solutionHtml: `<b>Answer: ${mother} years</b> — Sum of parents&rsquo; ages = ${age}&sup2; = ${sum}. Remove excess: ${sum} &minus; ${diff} = ${sum - diff}. Mother&rsquo;s age = ${sum - diff} &divide; 2 = <b>${mother} years</b> (Father = ${father}).`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', unit: 'dots',
      syllabusObj: [34, 41],
      variants: [
        // [type, targetFig]
        // 'tri2': Fig n has (n+1)(n+2)/2 dots (3,6,10,15,...)
        // 'tri1': Fig n has n(n+1)/2 dots (1,3,6,10,...)
        // 'rect': Fig n has n(n+1) dots (2,6,12,20,...)
        ['tri2', 6], ['tri2', 7], ['tri2', 5], ['tri2', 8],
        ['tri1', 6], ['tri1', 7], ['tri1', 8], ['tri1', 9],
        ['rect', 5], ['rect', 6], ['rect', 7], ['tri2', 9],
        ['tri1', 10], ['rect', 8], ['tri2', 10], ['tri1', 5],
      ],
      render([type, targetFig]) {
        const countOf = (n) => (type === 'tri2' ? ((n + 1) * (n + 2)) / 2 : type === 'tri1' ? (n * (n + 1)) / 2 : n * (n + 1));
        const ans = countOf(targetFig);
        const drawFig = (n, ox) => {
          let dots = '';
          const sp = 11, baseY = 76;
          if (type === 'rect') {
            const cols = n + 1, rows = n;
            const w = (cols - 1) * sp;
            for (let r = 0; r < rows; r++) {
              for (let c = 0; c < cols; c++) {
                dots += `<circle cx="${(ox - w / 2 + c * sp).toFixed(1)}" cy="${(baseY - r * sp).toFixed(1)}" r="3.4" fill="#111"/>`;
              }
            }
          } else {
            const rows = type === 'tri2' ? n + 1 : n;
            for (let r = 0; r < rows; r++) {
              const numInRow = rows - r;
              const rowW = (numInRow - 1) * sp;
              for (let c = 0; c < numInRow; c++) {
                dots += `<circle cx="${(ox - rowW / 2 + c * sp).toFixed(1)}" cy="${(baseY - r * 10).toFixed(1)}" r="3.4" fill="#111"/>`;
              }
            }
          }
          return `${dots}
            <text x="${ox}" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Figure</text>
            <text x="${ox}" y="111" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${n}</text>`;
        };
        const xs = [44, 126, 220, 326];
        const seq = [1, 2, 3, 4].map(countOf);
        const diffs = [seq[1] - seq[0], seq[2] - seq[1], seq[3] - seq[2]];
        return {
          promptHtml: `<p class="q-text">A pattern is formed using dots as shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 388 122" width="380" height="118" aria-label="Dot pattern Figures 1 to 4">
            ${[1, 2, 3, 4].map((n, i) => drawFig(n, xs[i])).join('')}
          </svg>
          <p class="q-text" style="margin-top:8px;">How many dots will form Figure ${targetFig}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} dots</b> — Figures 1 to 4 have ${seq.join(', ')} dots (differences: +${diffs.join(', +')}). Continuing the pattern gives Figure ${targetFig} = <b>${ans} dots</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)' },
        { key: 'b', label: '(b)' },
      ],
      syllabusObj: [62, 69],
      variants: [
        // [owner, f1Name, n1, d1, f2Name, n2, d2]
        ['Angeni', 'Jenny', 1, 5, 'Paul', 1, 3],
        ['Sasha', 'Maya', 1, 4, 'Devon', 1, 3],
        ['Priya', 'Nadia', 1, 6, 'Kevon', 2, 5],
        ['Talia', 'Renee', 2, 5, 'Andre', 1, 3],
        ['Kaya', 'Chloe', 1, 4, 'Marcus', 2, 3],
        ['Amara', 'Zoe', 1, 3, 'Liam', 1, 4],
        ['Nisha', 'Tessa', 2, 7, 'Rohan', 2, 5],
        ['Celine', 'Alana', 1, 5, 'Tariq', 1, 2],
        ['Shania', 'Serena', 3, 8, 'Caleb', 2, 5],
        ['Kavita', 'Anjali', 1, 6, 'Dev', 3, 5],
        ['Mala', 'Reanna', 2, 5, 'Jaden', 1, 2],
        ['Sonia', 'Kira', 1, 3, 'Noah', 3, 4],
        ['Leah', 'Ariana', 1, 5, 'Omari', 3, 4],
        ['Zara', 'Hannah', 3, 7, 'Darius', 1, 2],
        ['Mikayla', 'Brianna', 1, 4, 'Kieran', 3, 5],
        ['Tricia', 'Nicole', 2, 9, 'Brandon', 3, 7],
      ],
      render([owner, f1, n1, d1, f2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const remN = d1 - n1;
        const pN0 = remN * n2, pD0 = d1 * d2;
        const gp = gcd(pN0, pD0);
        const pN = pN0 / gp, pD = pD0 / gp;
        const totN0 = n1 * d2 + remN * n2, totD0 = d1 * d2;
        const gt = gcd(totN0, totD0);
        const tN = totN0 / gt, tD = totD0 / gt;
        return {
          promptHtml: `<p class="q-text">${owner} shared a bag of mangoes with her friends. She gave ${S.frac(n1, d1)} to ${f1} and ${S.frac(n2, d2)} of the remainder to ${f2}.</p>
            <p class="q-text"><b>(a)</b> What fraction of the mangoes did ${f2} get? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> What fraction of the mangoes did ${owner} give her friends? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: {
            a: { str: `${pN}/${pD}`, dec: pN / pD },
            b: { str: `${tN}/${tD}`, dec: tN / tD },
          },
          solutionHtml: `<b>(a) ${S.frac(pN, pD)}</b> — Remainder = 1 &minus; ${S.frac(n1, d1)} = ${S.frac(remN, d1)}. ${f2} got ${S.frac(n2, d2)} &times; ${S.frac(remN, d1)} = <b>${pN}/${pD}</b>.<br><b>(b) ${S.frac(tN, tD)}</b> — Total given = ${S.frac(n1, d1)} + ${S.frac(pN, pD)} = <b>${tN}/${tD}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: '%' },
        { key: 'b', label: '(b)', unit: 'students' },
      ],
      syllabusObj: [90, 95],
      variants: [
        // [totalStudents, boys, leavePct]
        [300, 210, 60], [400, 260, 45], [250, 150, 40], [500, 325, 30],
        [200, 110, 65], [300, 165, 50], [400, 220, 75], [250, 175, 20],
        [500, 275, 60], [600, 390, 35], [200, 130, 55], [400, 300, 40],
        [300, 180, 70], [500, 350, 25], [250, 125, 60], [600, 450, 80],
      ],
      render([total, boys, leavePct]) {
        const girls = total - boys;
        const girlsPct = (girls / total) * 100;
        const left = (total * (100 - leavePct)) / 100;
        return {
          promptHtml: `<p class="q-text">There are ${total} students in an auditorium. Of these, ${boys} are boys.</p>
            <p class="q-text"><b>(a)</b> What percentage of the students is girls? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> If ${leavePct}% of the students leave the auditorium, how many students are left? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: girlsPct, b: left },
          solutionHtml: `<b>(a) ${girlsPct}%</b> — Girls = ${total} &minus; ${boys} = ${girls}. Percentage = (${girls} &divide; ${total}) &times; 100% = <b>${girlsPct}%</b>.<br><b>(b) ${left} students</b> — ${100 - leavePct}% remain: ${100 - leavePct}% of ${total} = <b>${left} students</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Mrs Jones', 10000, 7, 12], ['Mr Singh', 8000, 5, 10], ['Ms Peters', 12000, 4, 8],
        ['Mr Ali', 15000, 3, 6], ['Mrs Thomas', 6000, 5, 9], ['Mr Ramkissoon', 20000, 4, 10],
        ['Mrs Clarke', 9000, 6, 8], ['Mr Baptiste', 14000, 5, 7], ['Ms Maharaj', 16000, 3, 9],
        ['Mr Lewis', 5000, 8, 11], ['Mrs Joseph', 18000, 4, 6], ['Mr Mohammed', 7500, 4, 8],
        ['Mrs Williams', 12500, 4, 10], ['Mr Gomez', 25000, 3, 8], ['Ms Pierre', 8500, 6, 10],
        ['Mr Charles', 11000, 5, 12],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const tot = P + si;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} borrows $${fmt(P)} from a bank and has to repay the loan in ${T} years at a rate of ${R}% interest per annum.</p>
            <p class="q-text"><b>(a)</b> Calculate the simple interest ${name} must pay. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> What is the <b>total</b> amount of money that ${name} must repay? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: si, b: tot },
          solutionHtml: `<b>(a) $${fmt(si)}</b> — SI = (P &times; R &times; T) &divide; 100 = (${fmt(P)} &times; ${R} &times; ${T}) &divide; 100 = <b>$${fmt(si)}</b>.<br><b>(b) $${fmt(tot)}</b> — Total = $${fmt(P)} + $${fmt(si)} = <b>$${fmt(tot)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'm²' },
        { key: 'b', label: '(b)', prefix: '$' },
      ],
      syllabusObj: [150, 154],
      variants: [
        // [lenM, widWhole, widNum, widDen, costPerM2]
        [6, 4, 1, 2, 20], [8, 3, 1, 2, 25], [10, 5, 1, 2, 18], [4, 3, 3, 4, 24],
        [8, 4, 1, 4, 30], [6, 5, 1, 2, 16], [12, 4, 1, 2, 15], [8, 6, 1, 2, 22],
        [4, 5, 1, 4, 28], [10, 3, 1, 2, 26], [6, 3, 1, 2, 32], [8, 5, 3, 4, 20],
        [12, 3, 1, 4, 18], [6, 6, 1, 2, 24], [8, 4, 3, 4, 16], [10, 4, 1, 2, 35],
      ],
      render([L, ww, wn, wd, rate], S) {
        const W = ww + wn / wd;
        const area = L * W;
        const cost = area * rate;
        return {
          promptHtml: `<p class="q-text">The floor shown below is to be carpeted.</p>`,
          diagramHtml: S.rectDim(`${L} m`, `${ww} ${wn}/${wd} m`, 'Floor') + `
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the area of the floor. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> If the carpet is sold at $${rate} per m&sup2;, calculate the cost of the carpet needed to cover the floor completely. <i>(1 mark)</i></p>`,
          answer: { a: area, b: cost },
          solutionHtml: `<b>(a) ${area} m&sup2;</b> — Area = ${L} &times; ${ww} ${wn}/${wd} = ${L} &times; ${W} = <b>${area} m&sup2;</b>.<br><b>(b) $${cost}</b> — Cost = ${area} &times; $${rate} = <b>$${cost}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'km', label: 'km', unit: 'km' },
        { key: 'm', label: 'm', unit: 'm' },
      ],
      syllabusObj: [134, 137],
      variants: [
        // [name, directW, directN, directD, leg1Km, leg1M, leg2Km, leg2M, finalW, finalN, finalD]
        ['Aaron', 4, 1, 8, 2, 75, 2, 48, 5, 1, 2],
        ['Kevon', 3, 1, 4, 1, 600, 1, 580, 4, 1, 2],
        ['Maya', 5, 1, 8, 2, 540, 2, 650, 3, 3, 4],
        ['Devon', 4, 3, 8, 2, 180, 2, 175, 6, 1, 4],
        ['Sasha', 3, 1, 2, 1, 720, 1, 750, 4, 1, 8],
        ['Liam', 5, 1, 4, 2, 600, 2, 710, 2, 1, 2],
        ['Priya', 4, 1, 8, 1, 950, 2, 140, 3, 3, 4],
        ['Andre', 6, 1, 4, 3, 120, 3, 115, 2, 1, 2],
        ['Talia', 3, 3, 4, 1, 890, 1, 920, 5, 1, 8],
        ['Rohan', 4, 1, 2, 2, 230, 2, 245, 3, 1, 4],
        ['Nadia', 5, 3, 8, 2, 700, 2, 650, 4, 1, 2],
        ['Caleb', 3, 5, 8, 1, 820, 1, 840, 4, 3, 4],
        ['Kaya', 4, 3, 4, 2, 340, 2, 390, 2, 1, 8],
        ['Tariq', 6, 1, 8, 3, 60, 3, 55, 3, 1, 2],
        ['Zoe', 3, 1, 8, 1, 580, 1, 570, 5, 1, 4],
        ['Marcus', 5, 1, 2, 2, 740, 2, 725, 4, 1, 8],
      ],
      render([name, dw, dn, dd, l1k, l1m, l2k, l2m, fw, fn, fd]) {
        const directM = dw * 1000 + (dn * 1000) / dd;
        const detourM = (l1k * 1000 + l1m) + (l2k * 1000 + l2m);
        const finalM = fw * 1000 + (fn * 1000) / fd;
        const shortest = Math.min(directM, detourM) + finalM;
        const ansKm = Math.floor(shortest / 1000);
        const ansM = shortest % 1000;
        const route1Tot = directM + finalM, route2Tot = detourM + finalM;
        const fmtKmM = (tot) => `${Math.floor(tot / 1000)} km ${tot % 1000} m`;
        const diag = `<svg viewBox="0 0 280 280" width="265" height="265" aria-label="Routes from home to school">
          <!-- Home icon -->
          <polygon points="108,26 122,14 136,26" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
          <rect x="112" y="26" width="20" height="14" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="122" y="11" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Home</text>
          <!-- Direct road: Home -> Flamingo Ave -->
          <line x1="118" y1="40" x2="96" y2="146" stroke="#111" stroke-width="5"/>
          <line x1="118" y1="40" x2="96" y2="146" stroke="#fff" stroke-width="2.4"/>
          <text x="95" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${dw} ${dn}/${dd} km</text>
          <!-- Detour road: Home -> Hibiscus Crescent -> Flamingo Ave -->
          <path d="M128,40 Q188,68 174,116 L96,146" fill="none" stroke="#111" stroke-width="5"/>
          <path d="M128,40 Q188,68 174,116 L96,146" fill="none" stroke="#fff" stroke-width="2.4"/>
          <text x="182" y="74" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${l1k} km ${l1m} m</text>
          <text x="150" y="148" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${l2k} km ${l2m} m</text>
          <!-- Hibiscus node -->
          <circle cx="174" cy="116" r="4" fill="#111"/>
          <text x="184" y="114" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Hibiscus</text>
          <text x="184" y="128" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Crescent</text>
          <!-- Flamingo -> School -->
          <path d="M96,146 Q84,218 152,250" fill="none" stroke="#111" stroke-width="5"/>
          <path d="M96,146 Q84,218 152,250" fill="none" stroke="#fff" stroke-width="2.4"/>
          <text x="86" y="212" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fw} ${fn}/${fd} km</text>
          <!-- Flamingo node -->
          <circle cx="96" cy="146" r="4" fill="#111"/>
          <text x="86" y="144" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Flamingo</text>
          <text x="86" y="158" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Avenue</text>
          <!-- School icon -->
          <rect x="152" y="240" width="46" height="18" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="148,240 175,232 202,240" fill="#e2e8f0" stroke="#111" stroke-width="1.2"/>
          <text x="175" y="273" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">School</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The routes from ${name}&rsquo;s home to school are shown below.</p>`,
          diagramHtml: diag + `<p class="q-text" style="margin-top:6px;">What is the <b>SHORTEST</b> distance from ${name}&rsquo;s home to school?</p>`,
          answer: { km: ansKm, m: ansM },
          solutionHtml: `<b>Answer: ${ansKm} km ${ansM} m</b> — Direct to Flamingo Ave = ${fmtKmM(directM)} (total ${fmtKmM(route1Tot)}). Via Hibiscus Crescent = ${l1k} km ${l1m} m + ${l2k} km ${l2m} m = ${fmtKmM(detourM)} (total ${fmtKmM(route2Tot)}). Shortest distance = <b>${ansKm} km ${ansM} m</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [83, 88],
      variants: [
        // [name, dayRate, nightRate, dayMin, nightMin]
        ['Cindy', 0.40, 0.25, 20, 50], ['Rohan', 0.50, 0.30, 18, 40],
        ['Tasha', 0.45, 0.20, 20, 35], ['Marcus', 0.60, 0.25, 15, 44],
        ['Priya', 0.35, 0.20, 30, 45], ['Kevon', 0.50, 0.25, 24, 36],
        ['Alana', 0.40, 0.30, 25, 40], ['Devon', 0.55, 0.25, 20, 32],
        ['Sonia', 0.45, 0.30, 16, 50], ['Liam', 0.60, 0.35, 15, 20],
        ['Nadia', 0.30, 0.20, 35, 45], ['Andre', 0.40, 0.15, 25, 60],
        ['Kaya', 0.50, 0.20, 22, 55], ['Tariq', 0.45, 0.25, 20, 48],
        ['Zoe', 0.35, 0.25, 40, 28], ['Caleb', 0.65, 0.30, 12, 30],
      ],
      render([name, dr, nr, dm, nm]) {
        const dCost = Number((dr * dm).toFixed(2));
        const nCost = Number((nr * nm).toFixed(2));
        const tot = Number((dCost + nCost).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A phone company&rsquo;s rates for prepaid calls are shown below.</p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Day Rate</th><td>$${dr.toFixed(2)} per minute</td></tr>
              <tr><th>Night Rate</th><td>$${nr.toFixed(2)} per minute</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">${name} spoke to a friend for ${dm} minutes during the day and ${nm} minutes in the night. What is the <b>total</b> cost of the calls?</p>`,
          diagramHtml: '',
          answer: tot,
          solutionHtml: `<b>Answer: $${tot.toFixed(2)}</b> — Day: ${dm} &times; $${dr.toFixed(2)} = $${dCost.toFixed(2)}. Night: ${nm} &times; $${nr.toFixed(2)} = $${nCost.toFixed(2)}. Total = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', unit: 'bottles',
      syllabusObj: [156, 162],
      variants: [
        // [name, Lwhole, Lnum, Lden, bottleMl]
        ['Jamie', 2, 3, 4, 250], ['Nadia', 3, 1, 2, 250], ['Devon', 4, 1, 4, 250],
        ['Sasha', 3, 3, 4, 250], ['Kevon', 2, 1, 2, 250], ['Priya', 3, 1, 5, 200],
        ['Liam', 2, 2, 5, 200], ['Talia', 4, 1, 2, 300], ['Andre', 3, 3, 5, 200],
        ['Maya', 5, 1, 4, 250], ['Tariq', 2, 4, 5, 200], ['Celine', 3, 1, 4, 250],
        ['Rohan', 4, 1, 2, 250], ['Kaya', 3, 3, 5, 300], ['Caleb', 6, 1, 4, 250],
        ['Zoe', 4, 4, 5, 200],
      ],
      render([name, lw, ln, ld, bml]) {
        const totMl = lw * 1000 + (ln * 1000) / ld;
        const ans = totMl / bml;
        const diag = `<svg viewBox="0 0 280 124" width="270" height="120" aria-label="Container and bottle">
          <!-- Cylinder container -->
          <ellipse cx="78" cy="24" rx="42" ry="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M36 24 L36 102 A42 10 0 0 0 120 102 L120 24" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="78" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">${lw} ${ln}/${ld}</text>
          <text x="78" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">litres</text>
          <!-- Bottle -->
          <rect x="178" y="54" width="12" height="10" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <path d="M174 64 L194 64 L198 72 L198 106 L170 106 L170 72 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="206" y="92" font-family="Times New Roman, serif" font-size="14" font-weight="700">${bml} ml</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A container and a bottle are shown below.</p>`,
          diagramHtml: diag + `<p class="q-text" style="margin-top:6px;">${name} is filling the container with water using the bottle. How many bottles of water are needed to fill the container completely?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} bottles</b> — ${lw} ${ln}/${ld} litres = ${totMl} ml. Number of bottles = ${totMl} &divide; ${bml} = <b>${ans} bottles</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'flags' },
        { key: 'b', label: '(b)', unit: 'sheets' },
      ],
      syllabusObj: [153, 154],
      variants: [
        // [name, sheetW, sheetH, flagB, flagH, multSheets] -> sheetW % flagB === 0 && sheetH % flagH === 0
        ['Andrew', 90, 72, 15, 12, 2], ['Kevon', 80, 60, 16, 10, 3],
        ['Sasha', 75, 48, 15, 12, 2], ['Devon', 96, 60, 12, 15, 3],
        ['Priya', 60, 48, 12, 8, 4], ['Liam', 84, 50, 14, 10, 2],
        ['Talia', 90, 60, 15, 10, 3], ['Marcus', 72, 54, 12, 9, 2],
        ['Nadia', 100, 60, 20, 12, 4], ['Andre', 80, 48, 16, 12, 3],
        ['Maya', 72, 40, 12, 10, 5], ['Rohan', 96, 48, 16, 12, 2],
        ['Kaya', 60, 45, 12, 9, 3], ['Tariq', 84, 60, 14, 12, 2],
        ['Celine', 90, 48, 15, 8, 3], ['Caleb', 75, 60, 15, 10, 4],
      ],
      render([name, sw, sh, fb, fh, sheets]) {
        const sheetArea = sw * sh;
        const flagArea = (fb * fh) / 2;
        const maxFlags = sheetArea / flagArea;
        const targetFlags = maxFlags * sheets;
        const diag = `<svg viewBox="0 0 340 132" width="325" height="126" aria-label="Kite paper and triangular flag">
          <rect x="44" y="26" width="160" height="90" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="124" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sw} cm</text>
          <text x="36" y="75" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sh} cm</text>
          <text x="124" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Kite paper</text>
          <!-- Triangular flag -->
          <polygon points="234,112 270,112 252,70" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="280" y1="70" x2="280" y2="112" stroke="#111" stroke-width="1"/>
          <line x1="275" y1="70" x2="285" y2="70" stroke="#111" stroke-width="1"/>
          <line x1="275" y1="112" x2="285" y2="112" stroke="#111" stroke-width="1"/>
          <text x="290" y="96" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fb} cm</text>
          <text x="252" y="127" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${fh} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a piece of kite paper that is to be cut into triangular flags. Each flag has a base of ${fb} cm and a height of ${fh} cm.</p>`,
          diagramHtml: diag + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> What is the <b>greatest</b> number of flags that can be made from the sheet of kite paper? <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> ${name} wants to make ${targetFlags} flags. How many sheets of kite paper will be needed? <i>(1 mark)</i></p>`,
          answer: { a: maxFlags, b: sheets },
          solutionHtml: `<b>(a) ${maxFlags} flags</b> — Area of sheet = ${sw} &times; ${sh} = ${sheetArea} cm&sup2;. Area of 1 flag = &frac12; &times; ${fb} &times; ${fh} = ${flagArea} cm&sup2;. Number of flags = ${sheetArea} &divide; ${flagArea} = <b>${maxFlags}</b> (fits exactly as ${sw / fb} &times; ${sh / fh} &times; 2 = ${maxFlags}).<br><b>(b) ${sheets} sheets</b> — ${targetFlags} &divide; ${maxFlags} = <b>${sheets} sheets</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'akg', label: '(a) kg', unit: 'kg' },
        { key: 'ag', label: '(a) g', unit: 'g' },
        { key: 'bkg', label: '(b) kg', unit: 'kg' },
        { key: 'bg', label: '(b) g', unit: 'g' },
        { key: 'c', label: '(c) batches' },
      ],
      syllabusObj: [168, 29],
      variants: [
        // [name, startKg, breadG, cakeG]
        ['Wendy', 10, 2675, 1970], ['Sonia', 10, 3250, 1850], ['Nadia', 12, 3450, 2150],
        ['Tasha', 10, 2840, 1750], ['Priya', 15, 4325, 2450], ['Alana', 10, 2460, 1680],
        ['Celine', 12, 3780, 1950], ['Kaya', 10, 3120, 1640], ['Mala', 15, 4650, 2350],
        ['Tricia', 10, 2380, 1820], ['Maya', 12, 2950, 2240], ['Sasha', 10, 3410, 1590],
        ['Zoe', 14, 3860, 2180], ['Amara', 10, 2790, 1460], ['Shania', 12, 4125, 1875],
        ['Kavita', 15, 3940, 2650],
      ],
      render([name, startKg, breadG, cakeG]) {
        const usedG = breadG + cakeG;
        const remG = startKg * 1000 - usedG;
        const batches = Math.floor(remG / cakeG);
        const fmt = (g) => `${Math.floor(g / 1000)} kg ${g % 1000} g`;
        return {
          promptHtml: `<p class="q-text">${name} has ${startKg} kg of flour. ${name} uses ${fmt(breadG)} to make a batch of bread and ${fmt(cakeG)} to make a batch of cakes.</p>
            <p class="q-text"><b>(a)</b> How much flour does ${name} use altogether? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How much flour does ${name} have remaining? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> How many batches of cake can ${name} make with the remaining flour? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: {
            akg: Math.floor(usedG / 1000), ag: usedG % 1000,
            bkg: Math.floor(remG / 1000), bg: remG % 1000,
            c: batches,
          },
          solutionHtml: `<b>(a) ${fmt(usedG)}</b> — ${breadG} g + ${cakeG} g = ${usedG} g.<br><b>(b) ${fmt(remG)}</b> — ${startKg * 1000} g &minus; ${usedG} g = ${remG} g.<br><b>(c) ${batches}</b> — ${remG} &divide; ${cakeG} = ${(remG / cakeG).toFixed(2)}, so ${name} can make at most <b>${batches}</b> full batches of cake.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Solid name' },
        { key: 'b', label: '(b) Net (self-check)' },
      ],
      syllabusObj: [100, 101],
      variants: [
        // [kind, displayName, acceptedList, netDesc]
        ['sq_pyr', 'Square-based pyramid', ['square-based pyramid', 'square pyramid', 'pyramid with a square base'], '1 square base surrounded by 4 congruent isosceles triangles.'],
        ['tri_prism', 'Triangular prism', ['triangular prism'], '3 rectangles side-by-side with 2 congruent triangles on opposite edges of the middle rectangle.'],
        ['cuboid', 'Cuboid', ['cuboid', 'rectangular prism'], '6 rectangles arranged in a 1-4-1 net (opposite pairs identical).'],
        ['cylinder', 'Cylinder', ['cylinder'], '1 rectangle (curved surface) with 2 congruent circles attached to opposite edges.'],
        ['cube', 'Cube', ['cube'], '6 congruent squares arranged in a valid cube net (e.g. 1-4-1 cross).'],
        ['tri_pyr', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular pyramid', 'tetrahedron'], '4 equilateral triangles (1 central triangle with 3 triangles attached to its edges).'],
        ['cone', 'Cone', ['cone'], '1 circular base attached to a circular sector (curved surface).'],
        ['sq_pyr_rot', 'Square-based pyramid', ['square-based pyramid', 'square pyramid', 'pyramid with a square base'], '1 square base with 4 congruent triangles attached to each side.'],
        ['tri_prism_tall', 'Triangular prism', ['triangular prism'], '3 rectangular faces with 2 triangular bases attached at top and bottom.'],
        ['cuboid_tall', 'Cuboid', ['cuboid', 'rectangular prism'], '4 tall rectangles in a row with 2 congruent square/rectangular end faces.'],
        ['cylinder_wide', 'Cylinder', ['cylinder'], '1 wide rectangle with 2 equal circles on the top and bottom edges.'],
        ['pent_pyr', 'Pentagonal-based pyramid', ['pentagonal-based pyramid', 'pentagonal pyramid'], '1 pentagon base with 5 triangles attached to each side.'],
        ['hex_prism', 'Hexagonal prism', ['hexagonal prism'], '6 rectangles in a row with 2 regular hexagons on opposite edges.'],
        ['cube_big', 'Cube', ['cube'], '6 equal squares in a T-shaped or 1-4-1 net.'],
        ['tri_pyr_wide', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular pyramid', 'tetrahedron'], '4 congruent triangles folded around 1 triangular base.'],
        ['cone_wide', 'Cone', ['cone'], '1 circle touching a curved fan-shaped sector.'],
      ],
      render([kind, dispName, accepted, netDesc]) {
        const solidSvg = {
          sq_pyr: `<svg viewBox="0 0 180 140" width="165" height="130"><polygon points="36,120 132,120 148,88 52,88" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/><polyline points="36,120 132,120 148,88" fill="none" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="36" y2="120" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="132" y2="120" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="148" y2="88" stroke="#111" stroke-width="1.6"/><line x1="92" y1="18" x2="52" y2="88" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          sq_pyr_rot: `<svg viewBox="0 0 180 140" width="165" height="130"><polyline points="32,96 76,122 148,104" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="32,96 104,80 148,104" fill="none" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="32" y2="96" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="76" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="148" y2="104" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="104" y2="80" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/></svg>`,
          tri_prism: `<svg viewBox="0 0 180 130" width="165" height="120"><polygon points="28,106 88,106 58,46" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="58" y1="46" x2="126" y2="28" stroke="#111" stroke-width="1.6"/><line x1="88" y1="106" x2="156" y2="88" stroke="#111" stroke-width="1.6"/><line x1="126" y1="28" x2="156" y2="88" stroke="#111" stroke-width="1.6"/><line x1="28" y1="106" x2="96" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="96" y1="88" x2="156" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="96" y1="88" x2="126" y2="28" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_prism_tall: `<svg viewBox="0 0 180 136" width="165" height="125"><polygon points="48,32 132,32 90,14" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="48" y1="32" x2="48" y2="112" stroke="#111" stroke-width="1.6"/><line x1="132" y1="32" x2="132" y2="112" stroke="#111" stroke-width="1.6"/><line x1="90" y1="14" x2="90" y2="94" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="48" y1="112" x2="132" y2="112" stroke="#111" stroke-width="1.6"/><polyline points="48,112 90,94 132,112" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cuboid: `<svg viewBox="0 0 190 130" width="175" height="120"><rect x="26" y="46" width="104" height="62" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="26,46 62,22 166,22 130,46" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="166,22 166,84 130,108" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="62,22 62,84 26,108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="62" y1="84" x2="166" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cuboid_tall: `<svg viewBox="0 0 160 144" width="150" height="135"><rect x="44" y="34" width="56" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="44,34 68,16 124,16 100,34" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="124,16 124,112 100,130" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="68,16 68,112 44,130" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="68" y1="112" x2="124" y2="112" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cylinder: `<svg viewBox="0 0 160 138" width="150" height="128"><ellipse cx="80" cy="26" rx="40" ry="12" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="40" y1="26" x2="40" y2="108" stroke="#111" stroke-width="1.6"/><line x1="120" y1="26" x2="120" y2="108" stroke="#111" stroke-width="1.6"/><path d="M40 108 A40 12 0 0 0 120 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M40 108 A40 12 0 0 1 120 108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cylinder_wide: `<svg viewBox="0 0 180 120" width="170" height="112"><ellipse cx="90" cy="28" rx="58" ry="14" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="32" y1="28" x2="32" y2="86" stroke="#111" stroke-width="1.6"/><line x1="148" y1="28" x2="148" y2="86" stroke="#111" stroke-width="1.6"/><path d="M32 86 A58 14 0 0 0 148 86" fill="none" stroke="#111" stroke-width="1.6"/><path d="M32 86 A58 14 0 0 1 148 86" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cube: `<svg viewBox="0 0 160 136" width="150" height="128"><rect x="34" y="42" width="68" height="68" fill="#fff" stroke="#111" stroke-width="1.6"/><polyline points="34,42 62,20 130,20 102,42" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="130,20 130,88 102,110" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="62,20 62,88 34,110" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="62" y1="88" x2="130" y2="88" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cube_big: `<svg viewBox="0 0 160 136" width="150" height="128"><rect x="28" y="38" width="76" height="76" fill="#f8fafc" stroke="#111" stroke-width="1.6"/><polyline points="28,38 56,16 132,16 104,38" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="132,16 132,92 104,114" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="56,16 56,92 28,114" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="56" y1="92" x2="132" y2="92" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_pyr: `<svg viewBox="0 0 160 136" width="150" height="128"><polygon points="80,16 28,108 134,108" fill="none" stroke="#111" stroke-width="1.6"/><line x1="80" y1="16" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="28" y1="108" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="134" y1="108" x2="94" y2="84" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          tri_pyr_wide: `<svg viewBox="0 0 180 130" width="168" height="122"><polygon points="90,18 22,108 158,108" fill="none" stroke="#111" stroke-width="1.6"/><line x1="90" y1="18" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="22" y1="108" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="158" y1="108" x2="104" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cone: `<svg viewBox="0 0 160 136" width="150" height="128"><line x1="80" y1="16" x2="36" y2="108" stroke="#111" stroke-width="1.6"/><line x1="80" y1="16" x2="124" y2="108" stroke="#111" stroke-width="1.6"/><path d="M36 108 A44 12 0 0 0 124 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M36 108 A44 12 0 0 1 124 108" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          cone_wide: `<svg viewBox="0 0 180 130" width="168" height="120"><line x1="90" y1="22" x2="28" y2="102" stroke="#111" stroke-width="1.6"/><line x1="90" y1="22" x2="152" y2="102" stroke="#111" stroke-width="1.6"/><path d="M28 102 A62 14 0 0 0 152 102" fill="none" stroke="#111" stroke-width="1.6"/><path d="M28 102 A62 14 0 0 1 152 102" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          pent_pyr: `<svg viewBox="0 0 180 140" width="168" height="130"><polyline points="34,98 62,122 118,122 146,98" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="34,98 90,82 146,98" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/><line x1="90" y1="16" x2="34" y2="98" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="62" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="118" y2="122" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="146" y2="98" stroke="#111" stroke-width="1.6"/><line x1="90" y1="16" x2="90" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
          hex_prism: `<svg viewBox="0 0 180 140" width="168" height="130"><polygon points="62,22 118,22 142,36 118,50 62,50 38,36" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="38" y1="36" x2="38" y2="106" stroke="#111" stroke-width="1.6"/><line x1="62" y1="50" x2="62" y2="120" stroke="#111" stroke-width="1.6"/><line x1="118" y1="50" x2="118" y2="120" stroke="#111" stroke-width="1.6"/><line x1="142" y1="36" x2="142" y2="106" stroke="#111" stroke-width="1.6"/><polyline points="38,106 62,120 118,120 142,106" fill="none" stroke="#111" stroke-width="1.6"/><polyline points="38,106 62,92 118,92 142,106" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="5,4"/></svg>`,
        }[kind];
        const netSvg = kind.startsWith('sq_pyr')
          ? `<svg viewBox="0 0 150 150" width="130" height="130"><rect x="52" y="52" width="46" height="46" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,52 98,52 75,12" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,98 98,98 75,138" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="52,52 52,98 12,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="98,52 98,98 138,75" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('tri_prism')
          ? `<svg viewBox="0 0 180 120" width="150" height="100"><rect x="24" y="34" width="44" height="52" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="68" y="34" width="44" height="52" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="112" y="34" width="44" height="52" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="68,34 112,34 90,6" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="68,86 112,86 90,114" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('cylinder')
          ? `<svg viewBox="0 0 170 116" width="145" height="100"><rect x="22" y="36" width="126" height="44" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><circle cx="85" cy="20" r="16" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><circle cx="85" cy="96" r="16" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('cone')
          ? `<svg viewBox="0 0 160 126" width="140" height="110"><path d="M80 16 L32 76 A62 62 0 0 0 128 76 Z" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><circle cx="80" cy="98" r="20" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : kind.startsWith('tri_pyr')
          ? `<svg viewBox="0 0 150 130" width="130" height="112"><polygon points="75,14 20,112 130,112" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><polygon points="47.5,63 102.5,63 75,112" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/></svg>`
          : `<svg viewBox="0 0 180 120" width="150" height="100"><rect x="18" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="42" width="36" height="36" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/><rect x="90" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="126" y="42" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="6" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/><rect x="54" y="78" width="36" height="36" fill="#fff" stroke="#16a34a" stroke-width="1.5"/></svg>`;
        return {
          promptHtml: `<p class="q-text"><b>(a)</b> Name the solid below. <i>(1 mark)</i></p>`,
          diagramHtml: solidSvg + `<p class="q-text" style="margin-top:6px;"><b>(b)</b> Draw the net of the solid. <i>(1 mark — check your sketch against the solution net.)</i></p>`,
          answer: { a: accepted, b: null },
          solutionHtml: `<b>(a) ${dispName}</b><br><b>(b) Net:</b> ${netDesc}<div style="margin-top:6px;">${netSvg}</div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Second movement' },
        { key: 'b', label: '(b) New position of E (self-check)' },
      ],
      syllabusObj: [125, 126],
      variants: [
        // [A, C, B, shiftX, shiftY, rotDir] on 10x8 grid, mirror line at c=5
        // Flip about c=5: x' = 10 - x; then slide by (shiftX, shiftY) -> D, E, F
        [[1,2],[1,5],[3,5], -2, 0, 'clockwise'],
        [[1,2],[1,5],[3,5], -1, 0, 'clockwise'],
        [[1,1],[1,4],[3,4], -2, 1, 'clockwise'],
        [[2,2],[2,5],[4,5], -1, 0, 'clockwise'],
        [[1,2],[1,4],[3,4], -2, 0, 'anticlockwise'],
        [[1,3],[1,6],[3,6], -2, 0, 'anticlockwise'],
        [[2,1],[2,4],[4,4], -1, 1, 'clockwise'],
        [[1,2],[1,5],[4,5], -1, 0, 'clockwise'],
        [[1,1],[1,4],[3,4], -2, 0, 'clockwise'],
        [[2,2],[2,5],[4,5], 0, 1, 'clockwise'],
        [[1,3],[1,5],[3,5], -2, 0, 'clockwise'],
        [[1,2],[1,5],[3,5], -2, 1, 'clockwise'],
        [[2,2],[2,4],[4,4], -1, 0, 'anticlockwise'],
        [[1,1],[1,3],[3,3], -2, 2, 'clockwise'],
        [[1,2],[1,5],[3,5], -1, 1, 'clockwise'],
        [[2,1],[2,4],[4,4], -2, 0, 'clockwise'],
      ],
      render([A, C, B, sx, sy, rotDir]) {
        const cols = 10, rows = 8, s = 26, ox = 16, oy = 14;
        const flip = ([c, r]) => [10 - c, r];
        const move = ([c, r]) => [c + sx, r + sy];
        const Af = flip(A), Cf = flip(C), Bf = flip(B);
        const D = move(Af), E = move(Cf), F = move(Bf);
        // Quarter turn of E about F: vector v = (E.x - F.x, E.y - F.y) in screen coords (x right, y down)
        // Clockwise in screen coords: (vx, vy) -> (-vy, vx); Anticlockwise: (vy, -vx)
        const vx = E[0] - F[0], vy = E[1] - F[1];
        const Ep = rotDir === 'clockwise' ? [F[0] - vy, F[1] + vx] : [F[0] + vy, F[1] - vx];

        const drawGrid = (showSol) => {
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#94a3b8" stroke-width="0.8"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#94a3b8" stroke-width="0.8"/>`;
          const px = ([c, r]) => `${ox + c * s},${oy + r * s}`;
          const mx = ox + 5 * s;
          let extra = '';
          if (showSol) {
            extra = `<polygon points="${px(Af)} ${px(Cf)} ${px(Bf)}" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
              <circle cx="${ox + Ep[0] * s}" cy="${oy + Ep[1] * s}" r="5" fill="#dc2626"/>
              <text x="${ox + Ep[0] * s + 8}" y="${oy + Ep[1] * s + 4}" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="#dc2626">E&prime;</text>`;
          }
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy + rows * s + 34}" width="290" height="252" aria-label="Transformation grid">
            ${g}
            <line x1="${mx}" y1="${oy}" x2="${mx}" y2="${oy + rows * s}" stroke="#111" stroke-width="2"/>
            <text x="${mx}" y="${oy + rows * s + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Mirror line</text>
            <polygon points="${px(A)} ${px(C)} ${px(B)}" fill="rgba(0,0,0,0.04)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + A[0] * s - 4}" y="${oy + A[1] * s - 5}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
            <text x="${ox + C[0] * s - 5}" y="${oy + C[1] * s + 13}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
            <text x="${ox + B[0] * s + 5}" y="${oy + B[1] * s + 13}" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
            <polygon points="${px(D)} ${px(E)} ${px(F)}" fill="rgba(0,0,0,0.04)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + D[0] * s + 4}" y="${oy + D[1] * s - 5}" font-family="Times New Roman, serif" font-size="13" font-weight="700">D</text>
            <text x="${ox + E[0] * s + 5}" y="${oy + E[1] * s + 13}" font-family="Times New Roman, serif" font-size="13" font-weight="700">E</text>
            <text x="${ox + F[0] * s - 4}" y="${oy + F[1] * s + 13}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">F</text>
            ${extra}
          </svg>`;
        };

        const parts = [];
        const rxParts = [];
        if (sx < 0) { parts.push(`${-sx} unit${-sx > 1 ? 's' : ''} to the left`); rxParts.push(`${-sx}.*left`); }
        if (sx > 0) { parts.push(`${sx} unit${sx > 1 ? 's' : ''} to the right`); rxParts.push(`${sx}.*right`); }
        if (sy > 0) { parts.push(`${sy} unit${sy > 1 ? 's' : ''} down`); rxParts.push(`${sy}.*down`); }
        if (sy < 0) { parts.push(`${-sy} unit${-sy > 1 ? 's' : ''} up`); rxParts.push(`${-sy}.*up`); }
        const desc = `Slide ${parts.join(' and ')}`;
        const rx = new RegExp(`(slide|translat|shift|move).*${rxParts.join('.*')}|${rxParts.join('.*')}`, 'i');

        return {
          promptHtml: `<p class="q-text">The diagram below shows triangle ABC and its image DEF after two movements.</p>`,
          diagramHtml: drawGrid(false) + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> The first movement of triangle ABC is a flip about the mirror line. Describe fully the second movement. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> Triangle DEF makes a quarter turn about Point F in a${rotDir === 'anticlockwise' ? 'n' : ''} ${rotDir} direction. On the diagram, mark the new position of E. <i>(1 mark — check against solution diagram.)</i></p>`,
          answer: { a: [rx], b: null },
          sampleText: { a: desc },
          solutionHtml: `<b>(a) ${desc}</b> (translation ${parts.join(' and ')}).<br><b>(b) New position E&prime;:</b> Rotating FE (${Math.abs(vx)} units right of F) by 90&deg; ${rotDir} about F places <b>E&prime;</b> ${Math.abs(vx)} units ${rotDir === 'clockwise' ? 'directly below' : 'directly above'} F (marked in red).<div style="margin-top:6px;">${drawGrid(true)}</div>`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 111],
      variants: [
        // [givenPts, solClosePts, propertyText, shapeName]
        [[[4,2],[1,5],[5,5]], [[4,2],[7,2],[5,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[3,1],[1,4],[6,4]], [[3,1],[6,1],[6,4]], 'only one pair of parallel lines', 'trapezium'],
        [[[2,2],[2,5],[7,5]], [[2,2],[5,2],[7,5]], 'only one pair of parallel lines', 'right-angled trapezium'],
        [[[3,2],[1,5],[6,5]], [[3,2],[8,2],[6,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[2,1],[2,5],[7,5]], [[2,1],[7,1],[7,5]], 'four right angles and two pairs of parallel lines', 'rectangle'],
        [[[4,1],[2,3],[4,5]], [[4,1],[6,3],[4,5]], 'four equal sides and two pairs of parallel lines', 'rhombus'],
        [[[4,1],[2,2],[4,5]], [[4,1],[6,2],[4,5]], 'two pairs of adjacent equal sides and one line of symmetry', 'kite'],
        [[[3,2],[1,5],[8,5]], [[3,2],[6,2],[8,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[2,2],[4,5],[8,5]], [[2,2],[6,2],[8,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[3,1],[3,5],[7,5]], [[3,1],[7,1],[7,5]], 'four equal sides and four right angles', 'square'],
        [[[4,2],[2,5],[7,5]], [[4,2],[6,2],[7,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[5,1],[2,3],[5,5]], [[5,1],[8,3],[5,5]], 'four equal sides', 'rhombus'],
        [[[2,2],[1,5],[6,5]], [[2,2],[7,2],[6,5]], 'only one pair of parallel lines', 'trapezium'],
        [[[3,2],[2,5],[7,5]], [[3,2],[8,2],[7,5]], 'two pairs of parallel lines', 'parallelogram'],
        [[[5,1],[3,2],[5,5]], [[5,1],[7,2],[5,5]], 'two pairs of adjacent equal sides and no parallel lines', 'kite'],
        [[[2,1],[1,4],[7,4]], [[2,1],[5,1],[7,4]], 'only one pair of parallel lines', 'trapezium'],
      ],
      render([given, sol, prop, shapeName]) {
        const cols = 10, rows = 6, s = 26, ox = 12, oy = 12;
        const draw = (withSol) => {
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#94a3b8" stroke-width="0.9"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#94a3b8" stroke-width="0.9"/>`;
          const pts = (arr) => arr.map(([c, r]) => `${ox + c * s},${oy + r * s}`).join(' ');
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="284" height="180" aria-label="Incomplete quadrilateral grid">
            ${g}
            <polyline points="${pts(given)}" fill="none" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>
            ${withSol ? `<polyline points="${pts(sol)}" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5,3" stroke-linejoin="round"/>` : ''}
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">There is an incomplete quadrilateral on the grid below.</p>`,
          diagramHtml: draw(false) + `<p class="q-text" style="margin-top:6px;">The quadrilateral has ${prop}. Complete the shape. <i>(Name the completed shape and describe where to draw the remaining two sides, then check the solution.)</i></p>`,
          answer: null,
          solutionHtml: `<b>Answer: ${shapeName.charAt(0).toUpperCase() + shapeName.slice(1)}</b> — Draw the missing sides (green dashed lines) so the completed 4-sided figure has ${prop}.<div style="margin-top:6px;">${draw(true)}</div>`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Type of triangle' },
        { key: 'b', label: '(b) Line of symmetry (self-check)' },
        { key: 'c', label: '(c) Completed polygon (self-check)' },
      ],
      syllabusObj: [115, 124],
      variants: [
        // [studentName, sideProp, triType, acceptedList, polySides, polyName, symDesc]
        ['Tia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon (regular hexagon)', 'vertical line down the exact centre of the 3-triangle trapezium'],
        ['Maya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line through the midpoint of the top and bottom parallel sides'],
        ['Sasha', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line passing through the centre of the middle inverted triangle'],
        ['Nadia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line of symmetry dividing the trapezium into two identical halves'],
        ['Kaya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line through the middle vertex of the bottom edge'],
        ['Alana', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical mirror line right down the centre'],
        ['Talia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line bisecting the top and base edges'],
        ['Priya', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical centre line cutting the middle triangle in half'],
        ['Celine', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical line through the midpoint of the base'],
        ['Zoe', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line dividing the 3-triangle shape symmetrically'],
        ['Amara', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical axis down the middle of the trapezium'],
        ['Sonia', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line passing through the centre of the trapezium'],
        ['Chloe', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical mirror line splitting the shape into left and right halves'],
        ['Leah', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line down the exact centre'],
        ['Shania', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular six-sided polygon', 'vertical centre line of symmetry'],
        ['Mala', 'three equal sides', 'Equilateral triangle', ['equilateral', 'equilateral triangle'], 6, 'regular hexagon', 'vertical line bisecting the shape'],
      ],
      render([name, sideProp, triType, accepted, polySides, polyName, symDesc]) {
        const drawShape = (mode) => {
          // 9x6 grid, 3 equilateral-style triangles forming top half of regular hexagon
          const cols = 9, rows = 6, s = 24, ox = 10, oy = 10;
          let g = '';
          for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#cbd5e1" stroke-width="0.9"/>`;
          for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#cbd5e1" stroke-width="0.9"/>`;
          const cx = ox + 4.5 * s, cy = oy + 2.5 * s, R = 2 * s;
          const pt = (deg) => [cx + R * Math.cos((deg * Math.PI) / 180), cy + R * Math.sin((deg * Math.PI) / 180)];
          const p0 = pt(180), p1 = pt(240), p2 = pt(300), p3 = pt(0), p4 = pt(60), p5 = pt(120);
          const f = (p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
          const topTris = `
            <polygon points="${f(p0)} ${f(p1)} ${cx},${cy}" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>
            <polygon points="${f(p1)} ${f(p2)} ${cx},${cy}" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
            <polygon points="${f(p2)} ${f(p3)} ${cx},${cy}" fill="#d1d5db" stroke="#111" stroke-width="1.5"/>`;
          const symLine = mode === 'sym' ? `<line x1="${cx}" y1="${oy + 4}" x2="${cx}" y2="${oy + rows * s - 4}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>` : '';
          const botTris = mode === 'hex' ? `
            <polygon points="${f(p0)} ${f(p5)} ${cx},${cy}" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.6"/>
            <polygon points="${f(p5)} ${f(p4)} ${cx},${cy}" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
            <polygon points="${f(p4)} ${f(p3)} ${cx},${cy}" fill="#bbf7d0" stroke="#16a34a" stroke-width="1.6"/>` : '';
          return `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="230" height="158" aria-label="Equilateral triangles polygon">${g}${topTris}${botTris}${symLine}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">${name} has 3 similar triangles. Each triangle has ${sideProp}.</p>
            <p class="q-text"><b>(a)</b> Name the type of triangle that ${name} has. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> ${name} joins the 3 triangles to form the shape shown below. Draw the line of symmetry on the shape. <i>(1 mark)</i></p>`,
          diagramHtml: drawShape('base') + `<p class="q-text" style="margin-top:6px;"><b>(c)</b> ${name} joins 3 other similar triangles to the shape to form a ${polyName}. Complete the shape. <i>(1 mark — check against solution diagram.)</i></p>`,
          answer: { a: accepted, b: null, c: null },
          solutionHtml: `<b>(a) ${triType}</b> (all 3 sides are equal).<br><b>(b) Line of symmetry:</b> ${symDesc}.<br><b>(c) Regular hexagon:</b> Reflect the 3 triangles downward across the bottom horizontal edge to complete the 6-sided regular hexagon.<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:6px;">${drawShape('sym')}${drawShape('hex')}</div>`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        // [names4, counts4 (index 2 is missing), total]
        [['Karen', 'Atiba', 'Satesh', 'Martin'], [6, 4, 7, 11]],
        [['Priya', 'Devon', 'Kevon', 'Sasha'], [8, 5, 9, 10]],
        [['Talia', 'Marcus', 'Andre', 'Maya'], [7, 6, 8, 9]],
        [['Nadia', 'Liam', 'Rohan', 'Zoe'], [5, 7, 6, 12]],
        [['Kaya', 'Tariq', 'Caleb', 'Alana'], [9, 4, 11, 8]],
        [['Amara', 'Noah', 'Dev', 'Chloe'], [6, 8, 9, 7]],
        [['Sonia', 'Brandon', 'Omari', 'Leah'], [7, 5, 12, 6]],
        [['Tessa', 'Jaden', 'Kieran', 'Mala'], [10, 6, 7, 9]],
        [['Celine', 'Darius', 'Rishi', 'Shania'], [4, 9, 8, 11]],
        [['Anjali', 'Ethan', 'Akeem', 'Serena'], [8, 7, 6, 13]],
        [['Reanna', 'Kobe', 'Tyler', 'Mikayla'], [5, 6, 10, 9]],
        [['Brianna', 'Isaiah', 'Vinesh', 'Hannah'], [11, 5, 7, 9]],
        [['Tricia', 'Dante', 'Simeon', 'Kira'], [6, 7, 9, 12]],
        [['Ariana', 'Malik', 'Nolan', 'Zara'], [8, 4, 13, 7]],
        [['Nicole', 'Gideon', 'Jared', 'Kavita'], [9, 6, 8, 11]],
        [['Simone', 'Aaron', 'Lester', 'Alicia'], [7, 8, 6, 10]],
      ],
      render([names, counts], S) {
        const total = counts.reduce((a, b) => a + b, 0);
        const ans = counts[2];
        const sumOther = total - ans;
        const rowsHtml = names.map((nm, i) => `
          <tr>
            <td style="text-align:left;padding:5px 10px;">${nm}</td>
            <td style="text-align:left;padding:4px 10px;">${i === 2 ? '&nbsp;' : S.tally(counts[i])}</td>
            <td>${i === 2 ? '&nbsp;' : counts[i]}</td>
          </tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The tally chart below shows the votes obtained by 4 students for the post of class prefect.</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Student</th><th>Tally</th><th>Frequency</th></tr>
              ${rowsHtml}
            </table>
            <p class="q-text" style="margin-top:8px;">If ${total} students voted, complete the tally and frequency for <b>${names[2]}</b>. <i>(Enter ${names[2]}&rsquo;s frequency below.)</i></p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> &nbsp; Tally: ${S.tally(ans)} — Other votes = ${counts[0]} + ${counts[1]} + ${counts[3]} = ${sumOther}. ${names[2]}&rsquo;s votes = ${total} &minus; ${sumOther} = <b>${ans}</b>.`,
        };
      },
    },
    // ========================== SECTION III (Q41–Q46, 5 marks each) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'seconds' },
        { key: 'b', label: '(b)', unit: 'seconds' },
        { key: 'c', label: '(c)', unit: 'seconds' },
      ],
      syllabusObj: [188, 88],
      variants: [
        // [runners5, times4 (sum*10 % 4 === 0), marginWonBy, lastYearWin]
        [['Pete', 'Mark', 'Toro', 'Sunil', 'Javed'], [16.5, 17.8, 16.9, 16.8], 0.3, 16.3],
        [['Devon', 'Andre', 'Kyle', 'Rohan', 'Tariq'], [15.4, 16.7, 15.8, 16.1], 0.2, 15.2],
        [['Liam', 'Noah', 'Caleb', 'Ethan', 'Omari'], [14.6, 15.9, 15.2, 15.5], 0.4, 14.5],
        [['Kevon', 'Marcus', 'Darius', 'Zane', 'Jaden'], [17.2, 18.6, 17.8, 17.6], 0.3, 17.0],
        [['Suresh', 'Kiran', 'Vinesh', 'Rishi', 'Nikhil'], [16.1, 17.5, 16.4, 16.8], 0.2, 16.0],
        [['Aaron', 'Brandon', 'Shane', 'Tyler', 'Dylan'], [15.8, 17.2, 16.3, 16.7], 0.5, 15.6],
        [['Micah', 'Zion', 'Josiah', 'Elijah', 'Isaiah'], [18.1, 19.4, 18.6, 18.7], 0.3, 17.9],
        [['Kobe', 'Dante', 'Malik', 'Nolan', 'Jared'], [14.8, 16.2, 15.4, 15.6], 0.2, 14.7],
        [['Akeem', 'Lester', 'Keshore', 'Richard', 'Satesh'], [16.6, 18.1, 17.2, 17.3], 0.4, 16.4],
        [['Gideon', 'Simeon', 'Martin', 'Atiba', 'Zack'], [15.2, 16.8, 15.9, 16.1], 0.3, 15.0],
        [['Toby', 'Marvin', 'Dillon', 'Keron', 'Akeel'], [17.5, 18.9, 18.0, 18.4], 0.2, 17.4],
        [['Ryan', 'Andrew', 'Paul', 'Jamie', 'David'], [13.9, 15.3, 14.4, 14.8], 0.3, 13.8],
        [['Carlos', 'Miguel', 'Diego', 'Mateo', 'Lucas'], [16.3, 17.6, 16.8, 16.9], 0.4, 16.1],
        [['Jason', 'Kevin', 'Brian', 'Justin', 'Chris'], [15.5, 16.9, 16.1, 16.3], 0.2, 15.4],
        [['Sean', 'Troy', 'Wayne', 'Nigel', 'Brent'], [17.4, 18.7, 17.9, 18.0], 0.3, 17.2],
        [['Joel', 'Adam', 'Luke', 'Mark', 'Peter'], [14.2, 15.6, 14.7, 15.1], 0.2, 14.0],
      ],
      render([names, times, margin, lastYr]) {
        const sum = Number(times.reduce((a, b) => a + b, 0).toFixed(1));
        const avg = Number((sum / 4).toFixed(1));
        const fastest = Math.min(...times);
        const winTime = Number((fastest - margin).toFixed(1));
        const targetBeat = Number((lastYr - 0.1).toFixed(1));
        const improve = Number((times[1] - targetBeat).toFixed(1));
        const rows = names.map((nm, i) => `<tr><td style="text-align:left;padding:5px 10px;">${nm}</td><td>${i < 4 ? times[i].toFixed(1) : '&nbsp;'}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">Five runners competed in a race on sports day. The table below shows the times recorded for 4 runners.</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Runner</th><th>Time (seconds)</th></tr>
              ${rows}
            </table>
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the average running time for the FOUR given runners. <i>(2 marks)</i></p>
            <p class="q-text"><b>(b)</b> ${names[4]} won the race by ${margin.toFixed(1)} seconds. What was ${names[4]}&rsquo;s winning time? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> The winning time in last year&rsquo;s race was ${lastYr.toFixed(1)} seconds. What is the least amount of time by which ${names[1]} must improve to beat last year&rsquo;s winning time? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: avg, b: winTime, c: improve },
          solutionHtml: `<b>(a) ${avg.toFixed(1)} seconds</b> — (${times.map((t) => t.toFixed(1)).join(' + ')}) &divide; 4 = ${sum.toFixed(1)} &divide; 4 = <b>${avg.toFixed(1)} s</b>.<br><b>(b) ${winTime.toFixed(1)} seconds</b> — Fastest given runner ran ${fastest.toFixed(1)} s; winning time = ${fastest.toFixed(1)} &minus; ${margin.toFixed(1)} = <b>${winTime.toFixed(1)} s</b>.<br><b>(c) ${improve.toFixed(1)} seconds</b> — To beat ${lastYr.toFixed(1)} s (recorded to tenths of a second), ${names[1]} needs at most ${targetBeat.toFixed(1)} s. Improvement = ${times[1].toFixed(1)} &minus; ${targetBeat.toFixed(1)} = <b>${improve.toFixed(1)} s</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'oranges' },
        { key: 'b', label: '(b)', unit: 'oranges' },
        { key: 'c', label: '(c)', unit: 'boxes' },
      ],
      syllabusObj: [99, 29],
      variants: [
        // [totalFruits, mult, greenN, greenD, boxCap]
        [450, 2, 2, 3, 24], [360, 2, 3, 4, 25], [540, 2, 2, 3, 35], [480, 3, 3, 4, 25],
        [600, 2, 3, 5, 30], [420, 2, 5, 7, 25], [300, 2, 3, 5, 16], [520, 3, 3, 5, 24],
        [450, 2, 4, 5, 28], [630, 2, 4, 7, 32], [390, 2, 3, 5, 24], [560, 3, 3, 7, 25],
        [480, 2, 3, 4, 30], [330, 2, 4, 5, 18], [510, 2, 2, 5, 24], [400, 3, 3, 4, 28],
      ],
      render([total, mult, gn, gd, cap], S) {
        const oranges = total / (mult + 1);
        const mangoes = oranges * mult;
        const ripe = (oranges * (gd - gn)) / gd;
        const fullBoxes = Math.floor(mangoes / cap);
        const rem = mangoes % cap;
        const boxes = Math.ceil(mangoes / cap);
        const multWord = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">There are ${total} mangoes and oranges in a fruit stall. There are ${multWord} as many mangoes as there are oranges.</p>
            <p class="q-text"><b>(a)</b> How many oranges are in the stall? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> ${S.frac(gn, gd)} of the oranges are green and the others are ripe. How many oranges are ripe? <i>(2 marks)</i></p>
            <p class="q-text"><b>(c)</b> A box can hold ${cap} mangoes. How many boxes are needed to pack ALL the mangoes? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: oranges, b: ripe, c: boxes },
          solutionHtml: `<b>(a) ${oranges} oranges</b> — Total parts = 1 + ${mult} = ${mult + 1}. Oranges = ${total} &divide; ${mult + 1} = <b>${oranges}</b> (Mangoes = ${mangoes}).<br><b>(b) ${ripe} oranges</b> — Fraction ripe = ${S.frac(gd - gn, gd)}. Ripe oranges = ${S.frac(gd - gn, gd)} &times; ${oranges} = <b>${ripe}</b>.<br><b>(c) ${boxes} boxes</b> — ${mangoes} &divide; ${cap} = ${fullBoxes}${rem ? ` remainder ${rem}, so 1 extra box is needed: ${fullBoxes} + 1 = <b>${boxes} boxes</b>` : ` = <b>${boxes} boxes</b>`}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', prefix: '$' },
        { key: 'b', label: '(b)', prefix: '$' },
        { key: 'c', label: '(c)', prefix: '$' },
        { key: 'd', label: '(d)', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        // [buyer, item, markedPrice, discPct, vatW, vatN, vatD]
        ['Mrs Brown', 'stove', 4000, 20, 12, 1, 2],
        ['Mr Singh', 'stove', 5000, 20, 12, 1, 2],
        ['Ms Peters', 'stove', 6000, 20, 12, 1, 2],
        ['Mrs Ali', 'stove', 4800, 25, 12, 1, 2],
        ['Mr Thomas', 'stove', 3200, 25, 12, 1, 2],
        ['Mrs Clarke', 'stove', 4000, 10, 12, 1, 2],
        ['Mr Lewis', 'stove', 6400, 25, 12, 1, 2],
        ['Mrs Joseph', 'stove', 5600, 25, 12, 1, 2],
        ['Mr Baptiste', 'stove', 4500, 20, 10, 0, 1],
        ['Ms Maharaj', 'stove', 3600, 25, 10, 0, 1],
        ['Mrs Williams', 'stove', 8000, 20, 12, 1, 2],
        ['Mr Mohammed', 'stove', 7000, 20, 12, 1, 2],
        ['Mrs Gomez', 'stove', 4000, 15, 10, 0, 1],
        ['Mr Charles', 'stove', 3000, 20, 12, 1, 2],
        ['Ms Pierre', 'stove', 7200, 25, 12, 1, 2],
        ['Mr Ramkissoon', 'stove', 5000, 10, 10, 0, 1],
      ],
      render([buyer, item, price, discPct, vw, vn, vd], S) {
        const vatPct = vw + (vn ? vn / vd : 0);
        const disc = (price * discPct) / 100;
        const afterDisc = price - disc;
        const vat = (afterDisc * vatPct) / 100;
        const finalPrice = afterDisc + vat;
        const vatDisp = vn ? `${S.mixed(vw, vn, vd)}%` : `${vw}%`;
        const diag = `<svg viewBox="0 0 330 144" width="315" height="138" aria-label="Stove with discount tag">
          <!-- Stove drawing -->
          <g transform="translate(20,10)">
            <polygon points="10,16 32,6 102,6 82,16" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
            <ellipse cx="38" cy="11" rx="8" ry="2.5" fill="none" stroke="#111" stroke-width="1"/>
            <ellipse cx="74" cy="11" rx="8" ry="2.5" fill="none" stroke="#111" stroke-width="1"/>
            <rect x="10" y="16" width="72" height="104" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="82,16 102,6 102,106 82,120" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>
            <!-- Knobs -->
            <circle cx="24" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="38" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="52" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <circle cx="66" cy="27" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <line x1="10" y1="36" x2="82" y2="36" stroke="#111" stroke-width="1.2"/>
            <!-- Oven window & drawer -->
            <rect x="18" y="46" width="56" height="44" rx="2" fill="#374151" stroke="#111" stroke-width="1.2"/>
            <line x1="18" y1="42" x2="74" y2="42" stroke="#111" stroke-width="2"/>
            <rect x="16" y="98" width="60" height="16" fill="#f8fafc" stroke="#111" stroke-width="1.1"/>
          </g>
          <!-- Price tag -->
          <rect x="148" y="34" width="166" height="52" rx="10" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="231" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Price $${price}</text>
          <text x="231" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">less ${discPct}% discount</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${buyer} bought the ${item} shown below at a discount of ${discPct}%.</p>`,
          diagramHtml: diag + `
            <p class="q-text" style="margin-top:6px;"><b>(a)</b> Calculate the discount in dollars. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> What was the cost of the ${item} after the discount? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> ${buyer} paid VAT at ${vatDisp} on the discounted price. How much VAT was paid? <i>(2 marks)</i></p>
            <p class="q-text"><b>(d)</b> Calculate the <b>final</b> price that ${buyer} paid for the ${item}. <i>(1 mark)</i></p>`,
          answer: { a: disc, b: afterDisc, c: vat, d: finalPrice },
          solutionHtml: `<b>(a) $${disc}</b> — ${discPct}% of $${price} = <b>$${disc}</b>.<br><b>(b) $${afterDisc}</b> — $${price} &minus; $${disc} = <b>$${afterDisc}</b>.<br><b>(c) $${vat}</b> — ${vatPct}% of $${afterDisc} = <b>$${vat}</b>.<br><b>(d) $${finalPrice}</b> — $${afterDisc} + $${vat} = <b>$${finalPrice}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'cm' },
        { key: 'b', label: '(b)', unit: 'cm' },
      ],
      syllabusObj: [137, 144],
      variants: [
        // [radiusCm, numSectors (even)] -> 2 * 22/7 * r is exact integer
        [21, 8], [14, 8], [28, 8], [35, 8],
        [7, 8], [42, 8], [21, 6], [14, 6],
        [28, 6], [35, 6], [21, 10], [14, 10],
        [28, 10], [49, 8], [56, 8], [10.5, 8],
      ],
      render([r, sectors], S) {
        const circ = Math.round((2 * 22 * r) / 7);
        const perim = circ + 2 * r;
        // Cut circle SVG
        let spokes = '';
        for (let i = 0; i < sectors; i++) {
          const a = (i * 2 * Math.PI) / sectors;
          spokes += `<line x1="60" y1="60" x2="${(60 + 46 * Math.cos(a)).toFixed(1)}" y2="${(60 + 46 * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
        }
        // Rearranged alternating sectors SVG
        const half = sectors / 2;
        const w = 38, h = 44, ox = 18, topY = 18, botY = topY + h;
        let wave = '';
        for (let i = 0; i < half; i++) {
          const x = ox + i * w;
          // Downward sector (arc at top, apex at bottom)
          wave += `<path d="M${x} ${topY} Q${x + w / 2} ${topY - 9} ${x + w} ${topY} L${x + w / 2} ${botY} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          // Upward sector (arc at bottom, apex at top)
          wave += `<path d="M${x + w / 2} ${botY} Q${x + w} ${botY + 9} ${x + 1.5 * w} ${botY} L${x + w} ${topY} Z" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>`;
        }
        const waveW = ox * 2 + (half + 0.5) * w;
        return {
          promptHtml: `<p class="q-text">A circle of radius ${r} cm is shown below. (&pi; = ${S.frac(22, 7)})</p>`,
          diagramHtml: `<svg viewBox="0 0 180 116" width="175" height="112" aria-label="Circle of radius ${r} cm">
            <circle cx="62" cy="58" r="46" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="62" cy="58" r="2.5" fill="#111"/>
            <line x1="62" y1="58" x2="108" y2="58" stroke="#111" stroke-width="1.2"/>
            <text x="85" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${r} cm</text>
          </svg>
          <p class="q-text"><b>(a)</b> Calculate the circumference of the circle. <i>(2 marks)</i></p>
          <p class="q-text"><b>(b)</b> The circle is cut into ${sectors} equal parts and used to form the shape below.</p>
          <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin:6px 0;">
            <svg viewBox="0 0 120 120" width="112" height="112" aria-label="Circle cut into ${sectors} equal sectors">
              <circle cx="60" cy="60" r="46" fill="#fff" stroke="#111" stroke-width="1.4"/>${spokes}
            </svg>
            <svg viewBox="0 0 ${waveW} 82" width="${Math.min(280, waveW)}" height="80" aria-label="Rearranged sectors shape">${wave}</svg>
          </div>
          <p class="q-text">Calculate the perimeter of the shape. <i>(3 marks)</i></p>`,
          answer: { a: circ, b: perim },
          solutionHtml: `<b>(a) ${circ} cm</b> — Circumference = 2&pi;r = 2 &times; ${S.frac(22, 7)} &times; ${r} = <b>${circ} cm</b>.<br><b>(b) ${perim} cm</b> — The boundary consists of all ${sectors} curved arcs (= circumference = ${circ} cm) plus 2 straight radii at the two ends (2 &times; ${r} = ${2 * r} cm). Perimeter = ${circ} + ${2 * r} = <b>${perim} cm</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a turn' },
        { key: 'b', label: '(b)', unit: 'quarter turns' },
        { key: 'c', label: '(c)', unit: '°' },
        { key: 'd', label: '(d)', unit: 'half turns' },
      ],
      syllabusObj: [126, 127],
      variants: [
        // [aFrom, aDir, aTo, bFrom, bDir, bTo, cFrom, cDir, cTo, dBlade, dWholeCm, dTargetCm]
        // Blades clockwise: A(0=top), B(1=right), C(2=bottom), D(3=left)
        ['A','clockwise','D', 'B','clockwise','D', 'C','anticlockwise','B', 'B', 200, 300],
        ['A','clockwise','C', 'B','clockwise','A', 'D','anticlockwise','C', 'A', 160, 240],
        ['B','clockwise','A', 'C','clockwise','A', 'A','anticlockwise','D', 'C', 240, 360],
        ['C','clockwise','B', 'D','clockwise','B', 'B','anticlockwise','A', 'D', 180, 450],
        ['D','clockwise','C', 'A','clockwise','C', 'C','anticlockwise','A', 'B', 200, 500],
        ['A','anticlockwise','B', 'D','clockwise','C', 'B','clockwise','D', 'A', 120, 300],
        ['B','anticlockwise','C', 'A','clockwise','D', 'C','clockwise','A', 'C', 220, 330],
        ['C','anticlockwise','D', 'B','anticlockwise','D', 'D','clockwise','C', 'D', 140, 350],
        ['D','anticlockwise','A', 'C','clockwise','B', 'A','clockwise','B', 'B', 260, 390],
        ['A','clockwise','B', 'C','anticlockwise','A', 'D','anticlockwise','B', 'A', 300, 450],
        ['B','clockwise','D', 'D','anticlockwise','A', 'A','anticlockwise','C', 'C', 160, 400],
        ['C','clockwise','A', 'A','anticlockwise','B', 'B','anticlockwise','D', 'D', 200, 700],
        ['D','clockwise','B', 'B','clockwise','C', 'C','clockwise','B', 'B', 180, 270],
        ['A','anticlockwise','C', 'C','clockwise','D', 'D','clockwise','A', 'A', 240, 600],
        ['B','clockwise','C', 'D','clockwise','A', 'A','clockwise','D', 'C', 150, 375],
        ['D','anticlockwise','B', 'A','clockwise','B', 'B','anticlockwise','C', 'D', 280, 420],
      ],
      render([af, ad, at, bf, bd, bt, cf, cd, ct, db, wholeCm, targetCm], S) {
        const idx = { A: 0, B: 1, C: 2, D: 3 };
        const qTurns = (from, dir, to) => {
          const diff = dir === 'clockwise' ? (idx[to] - idx[from] + 4) % 4 : (idx[from] - idx[to] + 4) % 4;
          return diff === 0 ? 4 : diff;
        };
        const aQ = qTurns(af, ad, at);
        const aFrac = aQ === 1 ? '1/4' : aQ === 2 ? '1/2' : aQ === 3 ? '3/4' : '1';
        const bQ = qTurns(bf, bd, bt);
        const cDeg = qTurns(cf, cd, ct) * 90;
        const halfCm = wholeCm / 2;
        const dAns = targetCm / halfCm;
        const fanSvg = `<svg viewBox="0 0 156 156" width="144" height="144" aria-label="Four-blade fan A, B, C, D">
          <path d="M78,78 L58,24 A56,56 0 0,1 98,24 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L132,58 A56,56 0 0,1 132,98 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L98,132 A56,56 0 0,1 58,132 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <path d="M78,78 L24,98 A56,56 0 0,1 24,58 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="78" cy="78" r="3" fill="#111"/>
          <text x="78" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">A</text>
          <text x="116" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">B</text>
          <text x="78" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">C</text>
          <text x="40" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">D</text>
        </svg>`;
        const art = (d) => (d === 'anticlockwise' ? 'an' : 'a');
        return {
          promptHtml: `<p class="q-text">The diagram below shows the blades of a fan labelled A, B, C and D.</p>`,
          diagramHtml: fanSvg + `
            <p class="q-text"><b>(a)</b> What fraction of a turn does Blade ${af} make if it turns in ${art(ad)} ${ad} direction to the position of Blade ${at}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How many ${S.frac(1, 4)} turns does Blade ${bf} make if it turns in ${art(bd)} ${bd} direction to the position of Blade ${bt}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> Through how many degrees does Blade ${cf} turn in ${art(cd)} ${cd} direction to the position of Blade ${ct}? <i>(1 mark)</i></p>
            <p class="q-text"><b>(d)</b> If Blade ${db} travels ${wholeCm} cm in 1 whole turn, how many ${S.frac(1, 2)} turns will it take to make ${targetCm} cm? <i>(2 marks)</i></p>`,
          answer: { a: { str: aFrac, dec: aQ / 4 }, b: bQ, c: cDeg, d: dAns },
          solutionHtml: `<b>(a) ${aFrac}</b> — ${aQ} quarter-turn${aQ > 1 ? 's' : ''} ${ad} = <b>${aFrac}</b>.<br><b>(b) ${bQ}</b> — From ${bf} to ${bt} ${bd} is <b>${bQ}</b> quarter turns.<br><b>(c) ${cDeg}&deg;</b> — ${qTurns(cf, cd, ct)} &times; 90&deg; = <b>${cDeg}&deg;</b>.<br><b>(d) ${dAns}</b> — 1 half-turn = ${wholeCm} &divide; 2 = ${halfCm} cm. Number of half-turns = ${targetCm} &divide; ${halfCm} = <b>${dAns}</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean mark' },
        { key: 'b', label: '(b) Music mark' },
        { key: 'c', label: '(c)', unit: 'marks' },
        { key: 'd', label: '(d)', unit: 'marks' },
      ],
      syllabusObj: [188, 189],
      variants: [
        // [st1, st2, st1Scores5 (sum%5===0), st2Scores5 (idx 2 hidden), gradeCMean, st1MoreForB]
        ['Yvette', 'Barry', [75, 60, 70, 80, 55], [63, 74, 31, 47, 25], 55, 20],
        ['Sasha', 'Devon', [80, 65, 75, 70, 60], [58, 66, 38, 52, 36], 58, 25],
        ['Priya', 'Kevon', [85, 70, 65, 75, 65], [60, 68, 42, 45, 30], 56, 15],
        ['Nadia', 'Andre', [70, 75, 60, 85, 60], [54, 62, 35, 49, 40], 54, 30],
        ['Talia', 'Marcus', [90, 70, 80, 75, 65], [65, 71, 44, 50, 35], 60, 20],
        ['Maya', 'Liam', [65, 70, 75, 80, 60], [52, 64, 37, 46, 31], 52, 25],
        ['Kaya', 'Rohan', [75, 80, 70, 65, 60], [61, 59, 43, 48, 29], 56, 30],
        ['Alana', 'Tariq', [80, 75, 65, 70, 70], [55, 67, 36, 44, 33], 55, 15],
        ['Celine', 'Caleb', [85, 65, 75, 80, 60], [64, 72, 39, 51, 34], 58, 15],
        ['Zoe', 'Noah', [70, 65, 75, 70, 50], [56, 61, 32, 43, 28], 50, 20],
        ['Amara', 'Omari', [90, 80, 70, 75, 65], [62, 70, 41, 48, 34], 60, 10],
        ['Sonia', 'Darius', [75, 70, 65, 85, 55], [59, 65, 34, 47, 30], 54, 25],
        ['Tessa', 'Jaden', [80, 60, 75, 85, 65], [66, 68, 40, 45, 31], 57, 15],
        ['Shania', 'Kieran', [70, 75, 80, 65, 55], [53, 60, 33, 46, 28], 52, 35],
        ['Mala', 'Rishi', [85, 75, 70, 75, 60], [61, 69, 45, 49, 36], 58, 20],
        ['Chloe', 'Brandon', [65, 75, 70, 80, 70], [57, 63, 38, 42, 35], 54, 20],
      ],
      render([s1, s2, m1, m2, cMean, moreB]) {
        const subjs = ['Maths', 'Language Arts', 'Music', 'Art', 'Social Studies'];
        const tot1 = m1.reduce((a, b) => a + b, 0);
        const mean1 = tot1 / 5;
        const tot2 = m2.reduce((a, b) => a + b, 0);
        const music2 = m2[2];
        const sumOther2 = tot2 - music2;
        const needC = cMean * 5 - tot2;
        const gradeBMin = tot1 + moreB;
        const rows = subjs.map((sb, i) => `<tr><td style="text-align:left;padding:4px 10px;">${sb}</td><td>${m1[i]}</td><td>${i === 2 ? '&nbsp;' : m2[i]}</td></tr>`).join('');
        return {
          promptHtml: `<p class="q-text">The table below shows the marks obtained by 2 students in 5 subjects.</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>Subject</th><th>${s1}</th><th>${s2}</th></tr>
              ${rows}
              <tr><th style="text-align:left;padding:4px 10px;">Total</th><td>&nbsp;</td><td><b>${tot2}</b></td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;"><b>(a)</b> Calculate the mean mark obtained by ${s1}. <i>(1 mark)</i></p>
            <p class="q-text"><b>(b)</b> How many marks did ${s2} score in Music? <i>(1 mark)</i></p>
            <p class="q-text"><b>(c)</b> A mean of ${cMean} is required to get a Grade C. How many MORE marks did ${s2} need in order to get a Grade C? <i>(2 marks)</i></p>
            <p class="q-text"><b>(d)</b> ${s1} needed ${moreB} MORE marks to get a Grade B. What is the least amount of marks required to get a Grade B? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: mean1, b: music2, c: needC, d: gradeBMin },
          solutionHtml: `<b>(a) ${mean1}</b> — ${s1}&rsquo;s total = ${m1.join(' + ')} = ${tot1}. Mean = ${tot1} &divide; 5 = <b>${mean1}</b>.<br><b>(b) ${music2}</b> — ${s2}&rsquo;s other 4 subjects = ${sumOther2}. Music = ${tot2} &minus; ${sumOther2} = <b>${music2}</b>.<br><b>(c) ${needC} marks</b> — Required total for Grade C = ${cMean} &times; 5 = ${cMean * 5}. More needed = ${cMean * 5} &minus; ${tot2} = <b>${needC}</b>.<br><b>(d) ${gradeBMin} marks</b> — Least total for Grade B = ${tot1} + ${moreB} = <b>${gradeBMin}</b>.`,
        };
      },
    },
  ],
};
