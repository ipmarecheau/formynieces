/**
 * ============================================================================
 * T&T SEA 2004 Mathematics (043401/T&T SEA 2004) — Declarative Paper Spec
 * 50 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 *   - Section I:   Q1–Q13  (13 questions × 1 mark = 13 marks)
 *   - Section II:  Q14–Q37 (24 questions × 2 marks = 48 marks)
 *   - Section III: Q38–Q50 (13 questions × 3 marks = 39 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2004,
  code: '043401/T&T SEA 2004',
  title: 'T&T SEA 2004 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION I (Q1–Q13, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [2978, 1404], [3869, 1524], [4795, 2361], [5687, 3245],
        [6958, 2716], [7846, 3523], [8974, 4632], [4865, 1742],
        [5979, 2635], [6784, 3451], [7968, 4236], [8597, 5163],
        [9685, 4352], [3986, 1643], [5498, 2175], [7695, 3482],
      ],
      render([a, b]) {
        const ans = a - b;
        const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return {
          promptHtml: `<div style="font-family:'Times New Roman',serif;font-size:17px;line-height:1.4;margin-left:18px;display:inline-block;text-align:right;">
            <div>${fmt(a)}</div>
            <div style="border-bottom:1.4px solid #111;padding-bottom:2px;">&minus; ${fmt(b)}</div>
            <div style="border-bottom:1.4px solid #111;height:16px;"></div>
          </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Subtract column by column: ${fmt(a)} &minus; ${fmt(b)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['ten thousand and twelve', 10012],
        ['twenty thousand and fifteen', 20015],
        ['thirty thousand and eight', 30008],
        ['forty thousand and twenty-four', 40024],
        ['fifty thousand and six', 50006],
        ['sixty thousand and nineteen', 60019],
        ['seventy thousand and thirty-five', 70035],
        ['eighty thousand and four', 80004],
        ['ninety thousand and forty-two', 90042],
        ['twelve thousand and seven', 12007],
        ['fifteen thousand and thirty', 15030],
        ['twenty-five thousand and nine', 25009],
        ['thirty-four thousand and sixteen', 34016],
        ['forty-eight thousand and five', 48005],
        ['sixty-two thousand and eighty', 62080],
        ['eighty-one thousand and eleven', 81011],
      ],
      render([words, num]) {
        const fmt = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures: ${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt(num)}</b> — "${words}" is written in figures as <b>${fmt(num)}</b> (mind the zero placeholders).`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [6, 3],
      variants: [
        [[2, 3, 4, 6], 'LARGEST'], [[1, 5, 3, 8], 'LARGEST'], [[4, 0, 7, 2], 'LARGEST'],
        [[3, 9, 1, 5], 'LARGEST'], [[6, 2, 8, 4], 'LARGEST'], [[5, 7, 0, 9], 'LARGEST'],
        [[1, 4, 6, 9], 'LARGEST'], [[2, 7, 3, 8], 'LARGEST'], [[3, 5, 1, 7], 'SMALLEST'],
        [[6, 2, 9, 4], 'SMALLEST'], [[8, 1, 5, 3], 'SMALLEST'], [[7, 4, 2, 9], 'SMALLEST'],
        [[5, 8, 3, 6], 'LARGEST'], [[9, 1, 4, 7], 'SMALLEST'], [[2, 6, 5, 9], 'LARGEST'],
        [[4, 8, 1, 6], 'SMALLEST'],
      ],
      render([digits, mode]) {
        const sorted = [...digits].sort((a, b) => (mode === 'LARGEST' ? b - a : a - b));
        const ans = Number(sorted.join(''));
        return {
          promptHtml: `<p class="q-text">What is the <b>${mode}</b> number that can be formed using the digits ${digits.slice(0, 3).join(', ')} and ${digits[3]}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Arrange the digits in ${mode === 'LARGEST' ? 'descending' : 'ascending'} order: ${sorted.join(', ')} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79],
      variants: [
        ['0.12', '1.20'], ['2.05', '0.25'], ['0.34', '0.43'], ['1.50', '1.05'],
        ['0.08', '0.80'], ['3.14', '3.41'], ['0.75', '0.57'], ['2.60', '2.06'],
        ['0.19', '0.91'], ['4.02', '4.20'], ['0.63', '0.36'], ['1.08', '1.80'],
        ['5.10', '5.01'], ['0.45', '0.54'], ['2.30', '2.03'], ['0.09', '0.90'],
      ],
      render([a, b]) {
        const ans = Number(a) > Number(b) ? '>' : '<';
        return {
          promptHtml: `<p class="q-text">Write the symbol, <b>&gt;</b> or <b>&lt;</b>, in the box below to complete the statement correctly.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${a} <span style="display:inline-block;width:28px;height:22px;border:1.3px solid #111;vertical-align:middle;margin:0 6px;"></span> ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans === '<' ? '&lt;' : '&gt;'}</b> — Comparing place values, ${a} is ${ans === '<' ? 'less than' : 'greater than'} ${b}, so ${a} <b>${ans === '<' ? '&lt;' : '&gt;'}</b> ${b}.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [53, 57],
      variants: [
        [5, 3, 7, 1, 9], [4, 2, 6, 3, 7], [3, 1, 8, 4, 7], [6, 2, 5, 1, 5],
        [2, 3, 9, 4, 8], [7, 1, 4, 2, 5], [5, 2, 6, 5, 9], [3, 3, 4, 2, 7],
        [8, 1, 3, 3, 5], [4, 4, 5, 1, 7], [6, 1, 2, 4, 9], [9, 2, 3, 3, 8],
        [5, 1, 6, 3, 7], [2, 2, 7, 5, 9], [4, 3, 8, 2, 11], [6, 4, 5, 3, 11],
      ],
      render([w1, n1, w2, n2, d], S) {
        const w = w1 + w2, n = n1 + n2;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(n, d);
        const sn = n / g, sd = d / g;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${S.mixed(w1, n1, d)} + ${S.mixed(w2, n2, d)} =</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${sn}/${sd}`, dec: w + sn / sd },
          solutionHtml: `<b>Answer: ${w} ${sn}/${sd}</b> — Add whole numbers (${w1} + ${w2} = ${w}) and numerators (${n1}/${d} + ${n2}/${d} = ${n}/${d}${g > 1 ? ` = ${sn}/${sd}` : ''}).`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 143],
      variants: [
        [2, 4, 3, 5], [3, 5, 4, 6], [4, 6, 5, 7], [2, 6, 4, 7],
        [3, 7, 4, 8], [5, 6, 4, 9], [3, 8, 5, 9], [4, 7, 6, 8],
        [2, 5, 3, 6], [5, 8, 6, 10], [4, 9, 5, 11], [3, 6, 5, 8],
        [6, 7, 5, 9], [4, 8, 7, 10], [5, 7, 4, 8], [3, 9, 6, 10],
      ],
      render([l, t, r, b]) {
        const ans = l + t + r + b;
        return {
          promptHtml: '<p class="q-text">Calculate the perimeter of the shape below.</p>',
          diagramHtml: `<svg viewBox="0 0 280 156" width="265" height="148" aria-label="Quadrilateral perimeter">
            <polygon points="74,48 206,24 226,112 76,132" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="58" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${l} cm</text>
            <text x="136" y="25" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${t} cm</text>
            <text x="234" y="72" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${r} cm</text>
            <text x="152" y="146" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b} cm</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Perimeter = ${l} + ${t} + ${r} + ${b} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [10, 20, ['4:10', '10:20', '4:30', '10:04']],
        [2, 35, ['7:10', '2:35', '7:35', '2:07']],
        [8, 15, ['3:40', '8:03', '8:15', '3:15']],
        [5, 40, ['8:25', '5:08', '5:40', '8:40']],
        [11, 25, ['5:55', '11:05', '11:25', '5:25']],
        [3, 50, ['10:15', '3:10', '3:50', '10:50']],
        [7, 10, ['2:35', '7:02', '7:10', '2:10']],
        [9, 25, ['5:45', '9:05', '9:25', '5:25']],
        [1, 45, ['9:05', '1:09', '1:45', '9:45']],
        [6, 20, ['4:30', '6:04', '6:20', '4:20']],
        [4, 55, ['11:20', '4:11', '4:55', '11:55']],
        [12, 15, ['3:00', '12:03', '12:15', '3:15']],
        [8, 35, ['7:40', '8:07', '8:35', '7:35']],
        [2, 50, ['10:10', '2:10', '2:50', '10:50']],
        [10, 5, ['1:50', '10:01', '10:05', '1:05']],
        [5, 15, ['3:25', '5:03', '5:15', '3:15']],
      ],
      render([h, m, opts], S) {
        const ans = `${h}:${String(m).padStart(2, '0')}`;
        return {
          promptHtml: `<p class="q-text">Choose from the box below, the time shown on the clock.</p>`,
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            ${S.analogClock(h, m)}
            <div style="border:1.3px solid #111;padding:6px 14px;display:inline-flex;gap:18px;font-weight:700;font-size:15px;">
              ${opts.map((o) => `<span>${o}</span>`).join('')}
            </div>
          </div>`,
          answer: [ans, ans.replace(':', '.')],
          solutionHtml: `<b>Answer: ${ans}</b> — The shorter hour hand is past <b>${h}</b> and the longer minute hand points to <b>${m / 5}</b> (${m} minutes) &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [150, 37],
      variants: [
        [6], [7], [8], [9], [10], [11], [12], [5],
        [4], [13], [14], [15], [3], [16], [20], [25],
      ],
      render([s]) {
        const area = s * s;
        return {
          promptHtml: `<p class="q-text">The area of the square below is ${area} cm&sup2;.</p>`,
          diagramHtml: `<svg viewBox="0 0 150 130" width="142" height="122" aria-label="Square with area ${area} cm squared">
            <rect x="20" y="10" width="110" height="110" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="75" y="70" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Area = ${area} cm&sup2;</text>
          </svg><p class="q-text" style="margin-top:6px;">What is the length of EACH side?</p>`,
          answer: s,
          solutionHtml: `<b>Answer: ${s} cm</b> — Area of a square = side &times; side. Since ${s} &times; ${s} = ${area}, each side is &radic;${area} = <b>${s} cm</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 135],
      variants: [
        [4.2], [3.6], [4.8], [2.7], [3.4], [4.5], [2.9], [3.8],
        [4.1], [3.2], [4.6], [2.4], [3.9], [4.4], [2.6], [3.5],
      ],
      render([len]) {
        let ticks = '', labels = '';
        for (let mm = 0; mm <= 52; mm++) {
          const x = 24 + mm * 6;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const y2 = isCm ? 62 : isHalf ? 56 : 51;
          ticks += `<line x1="${x}" y1="42" x2="${x}" y2="${y2}" stroke="#111" stroke-width="${isCm ? 1.3 : 0.9}"/>`;
          if (isCm) labels += `<text x="${x}" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${mm / 10}</text>`;
        }
        const tipX = 24 + len * 60;
        return {
          promptHtml: '<p class="q-text">State the length of the needle shown below.</p>',
          diagramHtml: `<svg viewBox="0 0 365 104" width="345" height="98" aria-label="Needle on centimetre ruler">
            <line x1="24" y1="14" x2="24" y2="42" stroke="#111" stroke-width="1.2"/>
            <line x1="${tipX.toFixed(1)}" y1="14" x2="${tipX.toFixed(1)}" y2="42" stroke="#111" stroke-width="1.2"/>
            <path d="M24,25 Q32,16 58,19 L${tipX.toFixed(1)},25 L58,31 Q32,34 24,25 Z" fill="#4b5563" stroke="#111" stroke-width="1.1"/>
            <ellipse cx="42" cy="25" rx="9" ry="2.6" fill="#fff" stroke="#111" stroke-width="0.9"/>
            <path d="M12,42 L344,42 L338,52 L345,62 L338,72 L345,82 L338,94 L12,94 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            ${ticks}${labels}
            <text x="108" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">cm</text>
          </svg>`,
          answer: len,
          solutionHtml: `<b>Answer: ${len.toFixed(1)} cm</b> — The needle starts at 0 cm and its tip aligns with <b>${len.toFixed(1)} cm</b> (${Math.round(len * 10) % 10} mm past ${Math.floor(len)} cm).`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [164, 58],
      variants: [
        [1, 8], [3, 8], [5, 8], [7, 8], [1, 4], [3, 4], [1, 5], [2, 5],
        [3, 5], [4, 5], [1, 2], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20],
      ],
      render([n, d], S) {
        const ans = (1000 * n) / d;
        return {
          promptHtml: `<p class="q-text">Complete the statement below.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${S.frac(n, d)} kg = _____ g</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Since 1 kg = 1000 g, ${n}/${d} &times; 1000 g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [109, 108],
      variants: [
        ['AB', 'GH', 0], ['CD', 'GH', 1], ['EF', 'IJ', 2], ['AB', 'IJ', 3],
        ['CD', 'EF', 4], ['GH', 'AB', 0], ['GH', 'CD', 1], ['IJ', 'EF', 2],
        ['IJ', 'AB', 3], ['EF', 'CD', 4], ['AB', 'EF', 5], ['CD', 'IJ', 6],
        ['GH', 'EF', 7], ['EF', 'AB', 5], ['IJ', 'CD', 6], ['EF', 'GH', 7],
      ],
      render([target, match, cfg]) {
        // 8 distinct line configurations on an 8x8 grid where ONLY (target, match) share the same slope
        const configs = [
          { AB: [1,5,4,2], CD: [1,2,4,5], EF: [6,2,6,6], GH: [2,7,5,4], IJ: [3,7,7,7] }, // AB || GH (+1)
          { AB: [1,4,4,2], CD: [1,1,4,4], EF: [6,2,6,6], GH: [2,4,5,7], IJ: [2,7,7,7] }, // CD || GH (-1)
          { AB: [1,5,4,2], CD: [1,2,4,5], EF: [6,1,6,5], GH: [1,7,4,6], IJ: [3,2,3,6] }, // EF || IJ (vert)
          { AB: [1,2,6,2], CD: [1,3,4,6], EF: [6,3,6,7], GH: [1,7,4,4], IJ: [2,6,7,6] }, // AB || IJ (horiz)
          { AB: [1,5,4,3], CD: [2,1,2,5], EF: [6,2,6,6], GH: [2,7,5,4], IJ: [3,7,7,7] }, // CD || EF (vert)
          { AB: [1,6,5,4], CD: [1,1,4,4], EF: [3,3,7,1], GH: [6,4,6,7], IJ: [2,7,7,7] }, // AB || EF (+1/2)
          { AB: [1,5,4,2], CD: [1,2,6,2], EF: [6,3,6,7], GH: [2,7,4,4], IJ: [2,6,7,6] }, // CD || IJ (horiz)
          { AB: [1,4,4,2], CD: [1,1,3,4], EF: [6,1,6,5], GH: [2,3,2,7], IJ: [3,7,7,7] }, // GH || EF (vert)
        ];
        const segs = configs[cfg];
        const cell = 28, ox = 14, oy = 14;
        let g = '';
        for (let i = 0; i <= 8; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + 8 * cell}" stroke="#9ca3af" stroke-width="0.9"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + 8 * cell}" y2="${oy + i * cell}" stroke="#9ca3af" stroke-width="0.9"/>`;
        }
        const lines = Object.entries(segs).map(([name, [x1, y1, x2, y2]]) => {
          const px1 = ox + x1 * cell, py1 = oy + y1 * cell, px2 = ox + x2 * cell, py2 = oy + y2 * cell;
          return `<line x1="${px1}" y1="${py1}" x2="${px2}" y2="${py2}" stroke="#111" stroke-width="2.1"/>
            <rect x="${px1 - 9}" y="${py1 - 9}" width="18" height="16" fill="#fff"/>
            <text x="${px1}" y="${py1 + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${name[0]}</text>
            <rect x="${px2 - 9}" y="${py2 - 9}" width="18" height="16" fill="#fff"/>
            <text x="${px2}" y="${py2 + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${name[1]}</text>`;
        }).join('');
        const rev = match[1] + match[0];
        return {
          promptHtml: '<p class="q-text">The diagram below shows five lines, AB, CD, EF, GH and IJ.</p>',
          diagramHtml: `<svg viewBox="0 0 252 252" width="236" height="236" aria-label="Five lines on a grid">
            <rect x="${ox}" y="${oy}" width="${8 * cell}" height="${8 * cell}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${g}${lines}
          </svg><p class="q-text" style="margin-top:6px;">Which of the lines is <b>PARALLEL</b> to ${target}?</p>`,
          answer: [match, rev],
          solutionHtml: `<b>Answer: ${match}</b> — Line <b>${match}</b> runs in the exact same direction (same slope, never meeting) as line <b>${target}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        ['makes a complete turn', 12, 12, 360],
        ['makes a half turn', 12, 6, 180],
        ['makes a quarter turn', 12, 3, 90],
        ['makes a three-quarter turn', 12, 9, 270],
        ['turns clockwise from 12 to 2', 12, 2, 60],
        ['turns clockwise from 12 to 4', 12, 4, 120],
        ['turns clockwise from 12 to 5', 12, 5, 150],
        ['turns clockwise from 12 to 7', 12, 7, 210],
        ['turns clockwise from 12 to 8', 12, 8, 240],
        ['turns clockwise from 12 to 10', 12, 10, 300],
        ['turns clockwise from 12 to 1', 12, 1, 30],
        ['turns clockwise from 12 to 11', 12, 11, 330],
        ['turns clockwise from 3 to 6', 3, 6, 90],
        ['turns clockwise from 2 to 6', 2, 6, 120],
        ['turns clockwise from 1 to 7', 1, 7, 180],
        ['turns clockwise from 3 to 8', 3, 8, 150],
      ],
      render([desc, startH, endH, deg]) {
        const cx = 72, cy = 72, r = 52;
        const ang = (h) => ((h % 12) * 30 - 90) * Math.PI / 180;
        const a1 = ang(startH);
        return {
          promptHtml: `<p class="q-text">The long hand on the clock ${desc}. It turns through _______ degrees.</p>`,
          diagramHtml: `<svg viewBox="0 0 144 144" width="132" height="132" aria-label="Clock face">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="${cx}" y="15" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">12</text>
            <text x="133" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">3</text>
            <text x="${cx}" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">6</text>
            <text x="11" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">9</text>
            <line x1="${cx}" y1="${cy - r}" x2="${cx}" y2="${cy - r + 6}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx + r}" y1="${cy}" x2="${cx + r - 6}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy + r}" x2="${cx}" y2="${cy + r - 6}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx - r}" y1="${cy}" x2="${cx - r + 6}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(a1)).toFixed(1)}" y2="${(cy + 38 * Math.sin(a1)).toFixed(1)}" stroke="#111" stroke-width="1.8"/>
            <line x1="${cx}" y1="${cy}" x2="${cx + 26}" y2="${cy}" stroke="#111" stroke-width="2.1"/>
            <circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>
          </svg>`,
          answer: deg,
          solutionHtml: `<b>Answer: ${deg} degrees</b> — A full turn is 360&deg; (30&deg; per hour interval). Here the hand turns through <b>${deg}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [179, 180],
      variants: [
        [4, 8, 11, 1], [6, 9, 13, 1], [5, 12, 7, 1], [3, 14, 9, 1],
        [7, 6, 12, 0], [8, 13, 10, 1], [4, 7, 16, 2], [9, 11, 6, 0],
        [5, 15, 8, 1], [6, 17, 11, 1], [3, 10, 14, 2], [8, 7, 12, 1],
        [4, 16, 9, 1], [7, 13, 18, 2], [5, 9, 14, 0], [6, 19, 12, 1],
      ],
      render([v1, v2, v3, missIdx], S) {
        const rows = [
          ['Vanilla', v1],
          ['Rum and raisin', v2],
          ['Chocolate', v3],
        ];
        const ans = rows[missIdx][1];
        return {
          promptHtml: `<p class="q-text">What number is missing from the table below?</p>
            <table class="exam-table" style="width:82%;">
              <tr><th>FLAVOUR</th><th>TALLY</th><th>FREQUENCY</th></tr>
              ${rows.map(([name, val], i) => `<tr><td style="text-align:left;padding-left:10px;"><b>${name}</b></td><td>${S.tally(val)}</td><td>${i === missIdx ? '' : val}</td></tr>`).join('')}
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Count the tally marks for <b>${rows[missIdx][0]}</b>: ${Math.floor(ans / 5)} group(s) of 5 + ${ans % 5} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q14–Q37, 2 marks each) ==========================
    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [1, 3, 1, 4], [1, 2, 1, 3], [1, 4, 1, 5], [1, 3, 1, 5],
        [1, 2, 1, 5], [2, 3, 1, 4], [1, 3, 2, 5], [3, 4, 1, 5],
        [1, 4, 1, 6], [1, 3, 1, 6], [2, 5, 1, 4], [1, 2, 2, 5],
        [1, 5, 1, 6], [2, 3, 1, 5], [3, 5, 1, 4], [1, 4, 2, 7],
      ],
      render([n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const rawN = n1 * d2 + n2 * d1, rawD = d1 * d2;
        const g = gcd(rawN, rawD);
        const sn = rawN / g, sd = rawD / g;
        return {
          promptHtml: `<p class="q-text">Add ${S.frac(n1, d1)} and ${S.frac(n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: sn / sd },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Common denominator ${rawD}: ${n1 * d2}/${rawD} + ${n2 * d1}/${rawD} = ${rawN}/${rawD}${g > 1 ? ` = <b>${sn}/${sd}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'mixed_number', unit: 'minutes',
      syllabusObj: [57, 68],
      variants: [
        [5, 6, 3, 4], [4, 7, 1, 2], [6, 9, 2, 3], [3, 5, 3, 5],
        [7, 10, 1, 4], [8, 11, 2, 5], [5, 8, 5, 6], [4, 6, 3, 8],
        [9, 12, 1, 3], [6, 8, 4, 5], [3, 7, 1, 4], [5, 9, 1, 2],
        [7, 9, 5, 8], [4, 8, 2, 3], [6, 10, 3, 4], [8, 12, 1, 5],
      ],
      render([t1, w2, n2, d2], S) {
        const diffW = w2 - t1;
        return {
          promptHtml: `<p class="q-text">Emile took ${t1} minutes to solve a problem. Kwame took ${S.mixed(w2, n2, d2)} minutes to solve the same problem. How much MORE time than Emile did Kwame take?</p>`,
          diagramHtml: '',
          answer: { str: `${diffW} ${n2}/${d2}`, dec: diffW + n2 / d2 },
          solutionHtml: `<b>Answer: ${diffW} ${n2}/${d2} minutes</b> — Subtract: ${w2} ${n2}/${d2} &minus; ${t1} = <b>${diffW} ${n2}/${d2} minutes</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [24, 15], [30, 18], [20, 12], [25, 10], [32, 20], [18, 12],
        [28, 16], [36, 21], [40, 25], [24, 16], [30, 12], [35, 21],
        [27, 18], [32, 12], [45, 27], [20, 15],
      ],
      render([total, girls]) {
        const boys = total - girls;
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const g = gcd(boys, total);
        const sn = boys / g, sd = total / g;
        return {
          promptHtml: `<p class="q-text">In a class of ${total} pupils, there are ${girls} girls. What fraction are boys?</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: sn / sd },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Number of boys = ${total} &minus; ${girls} = ${boys}. Fraction = ${boys}/${total} = <b>${sn}/${sd}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [18, 180],
      variants: [
        [600, 102, 215, 172], [500, 95, 180, 134], [750, 145, 260, 198], [650, 120, 235, 165],
        [800, 164, 285, 210], [450, 88, 162, 115], [700, 135, 240, 189], [550, 105, 195, 142],
        [900, 185, 310, 245], [620, 114, 226, 158], [480, 92, 174, 128], [720, 140, 255, 190],
        [560, 112, 188, 146], [840, 175, 295, 220], [680, 128, 242, 175], [520, 98, 184, 136],
      ],
      render([tot, bus, maxi, car]) {
        const sum = bus + maxi + car;
        const ans = tot - sum;
        return {
          promptHtml: `<p class="q-text">The table below shows how pupils get to school.</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>How pupils get to school</th><th>No. of pupils</th></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Bus</b></td><td>${bus}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Maxi-Taxi</b></td><td>${maxi}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Private Cars</b></td><td>${car}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;"><b>Walk</b></td><td>_____</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">There are ${tot} pupils in the school. How many pupils walk to school?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Other modes = ${bus} + ${maxi} + ${car} = ${sum}. Walk = ${tot} &minus; ${sum} = <b>${ans}</b> pupils.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'f1', label: '1st (Smallest)' },
        { key: 'f2', label: '2nd' },
        { key: 'f3', label: '3rd (Largest)' },
      ],
      syllabusObj: [48],
      variants: [
        [[3, 4], [2, 5], [1, 2]], [[5, 6], [1, 2], [2, 3]], [[3, 5], [1, 4], [1, 2]],
        [[7, 8], [1, 2], [3, 4]], [[2, 3], [1, 4], [5, 12]], [[4, 5], [1, 2], [7, 10]],
        [[3, 4], [1, 3], [5, 12]], [[5, 8], [1, 4], [1, 2]], [[2, 5], [3, 10], [1, 2]],
        [[5, 6], [1, 3], [1, 2]], [[7, 10], [2, 5], [1, 2]], [[3, 4], [1, 6], [1, 2]],
        [[4, 5], [3, 10], [1, 2]], [[7, 12], [1, 3], [3, 4]], [[5, 8], [3, 4], [1, 2]],
        [[2, 3], [3, 5], [4, 5]],
      ],
      render(fracs, S) {
        const sorted = [...fracs].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
        const mk = ([n, d]) => ({ str: `${n}/${d}`, dec: n / d });
        return {
          promptHtml: `<p class="q-text">Write the following fractions in order of size beginning with the <b>SMALLEST</b>.</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${fracs.map(([n, d]) => S.frac(n, d)).join(' , &nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: { f1: mk(sorted[0]), f2: mk(sorted[1]), f3: mk(sorted[2]) },
          solutionHtml: `<b>Answer: ${sorted.map(([n, d]) => `${n}/${d}`).join(', ')}</b> — Converting to decimals: ${sorted.map(([n, d]) => `${n}/${d} = ${(n / d).toFixed(3).replace(/0+$/, '')}`).join(' &lt; ')}.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [82, 87],
      variants: [
        [4.50, 2.75], [5.25, 3.60], [6.40, 3.85], [4.80, 2.95],
        [7.20, 4.45], [5.60, 2.85], [6.15, 3.70], [8.30, 5.65],
        [4.90, 2.35], [5.40, 3.75], [6.75, 4.90], [7.50, 4.85],
        [5.10, 2.65], [6.30, 3.95], [8.10, 5.45], [4.65, 2.80],
      ],
      render([a, b]) {
        const ans = Number((a - b).toFixed(2));
        const wA = 270, wB = Math.round(270 * (b / a));
        const xB = 20 + Math.round((wA - wB) / 2);
        return {
          promptHtml: '<p class="q-text">A plumber bought 2 lengths of pipes, A and B, as shown below.</p>',
          diagramHtml: `<svg viewBox="0 0 310 108" width="300" height="104" aria-label="Pipes A and B">
            <text x="155" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${a.toFixed(2)} m</text>
            <rect x="20" y="23" width="${wA}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="155" y="48" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="155" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b.toFixed(2)} m</text>
            <rect x="${xB}" y="77" width="${wB}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="155" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          </svg><p class="q-text" style="margin-top:6px;">How much longer is A than B?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} m</b> — Subtract: ${a.toFixed(2)} m &minus; ${b.toFixed(2)} m = <b>${ans.toFixed(2)} m</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '6th term' }, { key: 'b', label: '7th term' }],
      syllabusObj: [35, 39],
      variants: [
        [2, 1, 1], [1, 1, 1], [3, 1, 1], [5, 1, 1],
        [4, 2, 1], [2, 2, 2], [1, 2, 2], [3, 2, 2],
        [6, 1, 1], [10, 1, 1], [5, 2, 2], [7, 1, 1],
        [1, 3, 2], [4, 1, 2], [2, 3, 3], [8, 2, 1],
      ],
      render([start, d0, step]) {
        const seq = [start];
        for (let i = 0; i < 6; i++) seq.push(seq[i] + d0 + i * step);
        const diffs = Array.from({ length: 6 }, (_, i) => d0 + i * step);
        return {
          promptHtml: `<p class="q-text">Complete the following sequence.</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${seq.slice(0, 5).join(', &nbsp;')}, &nbsp;_____, &nbsp;_____.</p>`,
          diagramHtml: '',
          answer: { a: seq[5], b: seq[6] },
          solutionHtml: `<b>Answer: ${seq[5]}, ${seq[6]}</b> — Differences increase by +${step}: (+${diffs.slice(0, 4).join(', +')}). Next: ${seq[4]} + ${diffs[4]} = <b>${seq[5]}</b>, then ${seq[5]} + ${diffs[5]} = <b>${seq[6]}</b>.`,
        };
      },
    },
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94],
      variants: [
        [40, 60], [50, 40], [80, 25], [60, 30], [120, 35], [75, 20],
        [90, 40], [150, 30], [45, 20], [80, 45], [60, 75], [200, 15],
        [50, 70], [120, 25], [80, 65], [100, 35],
      ],
      render([amt, pct]) {
        const ans = (amt * pct) / 100;
        return {
          promptHtml: `<p class="q-text">Lee had $${amt.toFixed(2)}. He gave his sister ${pct}% of the amount. How much money did Lee&rsquo;s sister receive?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${pct}% of $${amt.toFixed(2)} = (${pct}/100) &times; $${amt} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        [20, 6, 6], [25, 10, 5], [20, 8, 5], [25, 12, 7],
        [40, 16, 10], [50, 22, 13], [20, 9, 6], [25, 8, 7],
        [40, 18, 12], [50, 20, 12], [20, 5, 4], [25, 11, 8],
        [40, 15, 9], [50, 24, 15], [20, 7, 7], [25, 9, 6],
      ],
      render([tot, won, drew]) {
        const lost = tot - won - drew;
        const pct = Math.round((lost * 100) / tot);
        return {
          promptHtml: `<p class="q-text">Julia played ${tot} tennis matches. She won ${won}, drew ${drew} and lost all of the others. What <b>percentage</b> of the matches did she lose?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Matches lost = ${tot} &minus; (${won} + ${drew}) = ${lost}. Percentage = (${lost}/${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [82, 87],
      variants: [
        [0.70, 0.50], [0.85, 0.45], [0.65, 0.75], [0.90, 0.40],
        [1.25, 0.65], [0.80, 0.55], [0.95, 0.35], [1.15, 0.75],
        [0.60, 0.85], [1.30, 0.45], [0.75, 0.95], [1.40, 0.80],
        [0.55, 0.90], [1.10, 0.65], [0.85, 0.70], [1.20, 0.95],
      ],
      render([a, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Kim has a ribbon ${a.toFixed(2)} m long. Terry has a ribbon ${b.toFixed(2)} m long. What is the <b>TOTAL</b> length of the TWO girls&rsquo; ribbons?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} m</b> — Add: ${a.toFixed(2)} m + ${b.toFixed(2)} m = <b>${ans.toFixed(2)} m</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 44],
      variants: [
        [3, 4, 3], [4, 5, 6], [2, 5, 4], [4, 5, 8],
        [3, 4, 6], [3, 4, 9], [4, 5, 5], [4, 5, 12],
        [4, 5, 15], [2, 5, 3], [2, 5, 7], [5, 4, 7],
        [5, 4, 9], [5, 4, 11], [4, 4, 4], [4, 4, 12],
      ],
      render([rows, cols, shaded], S) {
        const tot = rows * cols;
        const pct = Math.round((shaded * 100) / tot);
        return {
          promptHtml: '<p class="q-text">The shaded portion of the wall shown below is tiled. What <b>percentage</b> of the wall is tiled?</p>',
          diagramHtml: S.fractionGrid(rows, cols, shaded),
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — ${shaded} out of ${tot} equal parts are shaded: (${shaded}/${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [73, 88],
      variants: [
        [34, 25], [26, 25], [42, 25], [38, 25],
        [46, 25], [22, 25], [54, 25], [30, 25],
        [35, 25], [27, 25], [45, 10], [65, 10],
        [38, 50], [29, 25], [47, 25], [58, 25],
      ],
      render([cnt, coin]) {
        const words = coin === 25 ? 'twenty-five-cent' : coin === 10 ? 'ten-cent' : 'fifty-cent';
        const ans = Number(((cnt * coin) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A worker from the telephone company collected ${cnt} ${words} coins from a pay phone. Write the <b>TOTAL</b> amount collected in dollars and cents.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${cnt} &times; ${coin}&cent; = ${cnt * coin}&cent; = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'm', label: 'Metres', unit: 'm' }, { key: 'cm', label: 'Centimetres', unit: 'cm' }],
      syllabusObj: [134, 136],
      variants: [
        [5, 98, 6, 42], [4, 75, 3, 68], [7, 84, 5, 59], [6, 92, 4, 38],
        [8, 65, 7, 78], [3, 89, 8, 46], [9, 54, 6, 87], [5, 76, 8, 64],
        [4, 95, 7, 35], [6, 68, 9, 57], [7, 49, 4, 83], [8, 86, 5, 49],
        [3, 72, 6, 68], [9, 88, 4, 54], [5, 67, 7, 75], [6, 94, 8, 29],
      ],
      render([m1, c1, m2, c2]) {
        const totCm = c1 + c2;
        const carry = Math.floor(totCm / 100);
        const remCm = totCm % 100;
        const totM = m1 + m2 + carry;
        return {
          promptHtml: `<table style="border-collapse:collapse;margin-left:20px;font-family:'Times New Roman',serif;font-size:16.5px;">
            <tr><th style="padding:2px 10px;"></th><th style="padding:2px 10px;text-align:right;">m</th><th style="padding:2px 10px;text-align:right;">cm</th></tr>
            <tr><td></td><td style="padding:2px 10px;text-align:right;">${m1}</td><td style="padding:2px 10px;text-align:right;">${c1}</td></tr>
            <tr style="border-bottom:1.4px solid #111;"><td style="padding:2px 6px;">+</td><td style="padding:2px 10px;text-align:right;">${m2}</td><td style="padding:2px 10px;text-align:right;">${c2}</td></tr>
          </table>`,
          diagramHtml: '',
          answer: { m: totM, cm: remCm },
          solutionHtml: `<b>Answer: ${totM} m ${remCm} cm</b> — ${c1} cm + ${c2} cm = ${totCm} cm = ${carry} m ${remCm} cm. Then ${m1} + ${m2} + ${carry} = <b>${totM} m</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [115, 137],
      variants: [
        [26, 6], [30, 8], [24, 6], [32, 10], [28, 6], [34, 8],
        [36, 10], [22, 4], [40, 12], [38, 10], [42, 14], [28, 8],
        [30, 6], [36, 12], [44, 10], [32, 8],
      ],
      render([perim, base]) {
        const side = (perim - base) / 2;
        return {
          promptHtml: `<p class="q-text">The perimeter of the <b>isosceles</b> triangle below is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="172" height="126" aria-label="Isosceles triangle">
            <polygon points="90,14 34,104 146,104" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="56" y1="54" x2="68" y2="62" stroke="#111" stroke-width="1.5"/>
            <line x1="124" y1="54" x2="112" y2="62" stroke="#111" stroke-width="1.5"/>
            <text x="90" y="123" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${base} cm</text>
          </svg><p class="q-text" style="margin-top:4px;">What is the length of ONE of the marked sides?</p>`,
          answer: side,
          solutionHtml: `<b>Answer: ${side} cm</b> — The two marked sides are equal: (${perim} &minus; ${base}) &divide; 2 = ${perim - base} &divide; 2 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'number', unit: 'm²',
      syllabusObj: [150, 83],
      variants: [
        [4.5, 3], [5.5, 4], [6.5, 3], [3.5, 4], [4.2, 5], [7.5, 4],
        [5.2, 3], [6.4, 5], [8.5, 4], [3.6, 5], [4.8, 3], [7.2, 4],
        [5.6, 5], [6.2, 4], [9.5, 3], [4.4, 6],
      ],
      render([l, w]) {
        const ans = Number((l * w).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A rectangular table top is ${l} m long and ${w} m wide. Calculate its area.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Area = Length &times; Width = ${l} m &times; ${w} m = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'cups',
      syllabusObj: [98, 25],
      variants: [
        [3, 15, 45], [2, 10, 40], [4, 12, 36], [3, 12, 48],
        [2, 14, 42], [5, 15, 60], [3, 18, 54], [4, 16, 48],
        [2, 12, 60], [3, 9, 36], [5, 20, 80], [4, 10, 50],
        [3, 15, 60], [2, 8, 40], [4, 20, 60], [5, 12, 36],
      ],
      render([cups, bakes1, bakes2]) {
        const mult = bakes2 / bakes1;
        const ans = cups * mult;
        return {
          promptHtml: `<p class="q-text">${cups} cups of flour-mix can make ${bakes1} fried bakes of the same size. How many cups of flour will make ${bakes2} of these fried bakes?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 120" width="328" height="116" aria-label="Flour cups to fried bakes proportion">
            <rect x="14" y="10" width="110" height="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="69" y="31" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${cups} cups Flour</text>
            <line x1="69" y1="44" x2="69" y2="68" stroke="#111" stroke-width="1.4"/>
            <polygon points="69,72 64,63 74,63" fill="#111"/>
            <rect x="24" y="76" width="90" height="30" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <text x="69" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bakes1} Bakes</text>
            <rect x="186" y="10" width="130" height="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="31" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">? Cups Flour</text>
            <line x1="251" y1="44" x2="251" y2="68" stroke="#111" stroke-width="1.4"/>
            <polygon points="251,72 246,63 256,63" fill="#111"/>
            <rect x="196" y="76" width="110" height="30" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bakes2} Bakes</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cups</b> — ${bakes2} &divide; ${bakes1} = ${mult} times as many bakes, so ${cups} &times; ${mult} = <b>${ans} cups</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [137, 43],
      variants: [
        [25, 5, 3, 2], [28, 6, 4, 2], [32, 7, 4, 3], [30, 6, 3, 3],
        [36, 8, 5, 3], [27, 5, 4, 2], [34, 7, 5, 3], [29, 6, 4, 2],
        [38, 8, 6, 3], [26, 4, 4, 2], [35, 7, 4, 4], [40, 9, 5, 4],
        [31, 6, 5, 2], [33, 5, 5, 3], [42, 8, 6, 4], [24, 4, 3, 2],
      ],
      render([perim, top, slant, vert]) {
        const known = top + 2 * slant + 2 * vert;
        const x = perim - known;
        return {
          promptHtml: `<p class="q-text">The perimeter of the given polygon is ${perim} cm. Find the length of the side marked <i>x</i>.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 124" width="248" height="118" aria-label="Hexagon perimeter with unknown side x">
            <polygon points="88,24 172,24 214,62 214,96 46,96 46,62" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="130" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${top} cm</text>
            <text x="58" y="42" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slant} cm</text>
            <text x="202" y="42" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slant} cm</text>
            <text x="38" y="84" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vert} cm</text>
            <text x="222" y="84" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vert} cm</text>
            <text x="130" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-style="italic" font-weight="700">x</text>
          </svg>`,
          answer: x,
          solutionHtml: `<b>Answer: ${x} cm</b> — Sum of known sides = ${vert} + ${slant} + ${top} + ${slant} + ${vert} = ${known} cm. So <i>x</i> = ${perim} &minus; ${known} = <b>${x} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [5], [4], [6], [3], [7], [8], [9], [10],
        [2], [11], [12], [15], [20], [1.5], [2.5], [3.5],
      ],
      render([s]) {
        const vol = Number((s * s * s).toFixed(3));
        return {
          promptHtml: '<p class="q-text">Find the volume of the cube below.</p>',
          diagramHtml: `<svg viewBox="0 0 180 144" width="168" height="134" aria-label="Cube of edge ${s} cm">
            <rect x="28" y="28" width="76" height="76" fill="none" stroke="#111" stroke-width="1.3"/>
            <rect x="64" y="56" width="76" height="76" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="28" y1="28" x2="64" y2="56" stroke="#111" stroke-width="1.4"/>
            <line x1="104" y1="28" x2="140" y2="56" stroke="#111" stroke-width="1.4"/>
            <line x1="28" y1="104" x2="64" y2="132" stroke="#111" stroke-width="1.4"/>
            <line x1="104" y1="104" x2="140" y2="132" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/>
            <text x="66" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${s} cm</text>
          </svg>`,
          answer: vol,
          solutionHtml: `<b>Answer: ${vol} cm&sup3;</b> — Volume of cube = side &times; side &times; side = ${s} &times; ${s} &times; ${s} = <b>${vol} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [152],
      variants: [
        [8, 4, 4, 5], [10, 4, 5, 6], [9, 3, 4, 5], [12, 5, 6, 4],
        [10, 3, 6, 7], [8, 5, 3, 4], [11, 4, 5, 6], [9, 4, 3, 5],
        [12, 4, 7, 5], [14, 5, 8, 6], [7, 3, 3, 5], [10, 6, 4, 5],
        [12, 3, 5, 8], [9, 5, 4, 6], [11, 3, 6, 7], [8, 3, 5, 6],
      ],
      render([H, topW, dropH, stepW]) {
        const botH = H - dropH;
        const area = topW * H + stepW * botH;
        return {
          promptHtml: '<p class="q-text">Find the area of the figure below.</p>',
          diagramHtml: `<svg viewBox="0 0 240 164" width="228" height="156" aria-label="L-shape area">
            <polygon points="62,24 126,24 126,86 196,86 196,148 62,148" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="52" y="92" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${H} cm</text>
            <text x="94" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${topW} cm</text>
            <text x="134" y="60" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${dropH} cm</text>
            <text x="164" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${stepW} cm</text>
          </svg>`,
          answer: area,
          solutionHtml: `<b>Answer: ${area} cm&sup2;</b> — Split vertically: Left rectangle = ${topW} &times; ${H} = ${topW * H} cm&sup2;; Right rectangle = ${stepW} &times; (${H} &minus; ${dropH}) = ${stepW} &times; ${botH} = ${stepW * botH} cm&sup2;. Total = <b>${area} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'text', unit: 'pm',
      syllabusObj: [171, 177],
      variants: [
        [3, 20, 2, 30, 'two hours and thirty minutes'],
        [2, 15, 2, 40, 'two hours and forty minutes'],
        [4, 10, 1, 45, 'one hour and forty-five minutes'],
        [1, 35, 3, 20, 'three hours and twenty minutes'],
        [3, 45, 2, 30, 'two hours and thirty minutes'],
        [2, 50, 1, 25, 'one hour and twenty-five minutes'],
        [4, 30, 2, 45, 'two hours and forty-five minutes'],
        [5, 15, 1, 50, 'one hour and fifty minutes'],
        [1, 40, 2, 35, 'two hours and thirty-five minutes'],
        [3, 15, 3, 35, 'three hours and thirty-five minutes'],
        [2, 25, 2, 45, 'two hours and forty-five minutes'],
        [6, 10, 2, 35, 'two hours and thirty-five minutes'],
        [4, 45, 1, 35, 'one hour and thirty-five minutes'],
        [5, 20, 2, 50, 'two hours and fifty minutes'],
        [1, 55, 3, 25, 'three hours and twenty-five minutes'],
        [3, 40, 2, 35, 'two hours and thirty-five minutes'],
      ],
      render([sh, sm, dh, dm, words]) {
        const tot = sh * 60 + sm + dh * 60 + dm;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const ans = `${eh}:${String(em).padStart(2, '0')}`;
        return {
          promptHtml: `<p class="q-text">A radio programme starts at ${sh}:${String(sm).padStart(2, '0')} p.m. and ends ${words} later. At what time does the programme end?</p>`,
          diagramHtml: '',
          answer: [ans, `${ans} pm`, `${ans} p.m.`, `${ans}pm`, `${ans}p.m.`],
          solutionHtml: `<b>Answer: ${ans} p.m.</b> — ${sh}:${String(sm).padStart(2, '0')} + ${dh} h ${dm} min = <b>${ans} p.m.</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Movement' }, { key: 'b', label: '(b) Number of triangles' }],
      syllabusObj: [108, 147],
      variants: [
        [6, 4, 2, 'slide'], [8, 4, 2, 'slide'], [6, 6, 2, 'slide'], [8, 6, 2, 'slide'],
        [6, 4, 2, 'flip'], [8, 4, 2, 'flip'], [6, 6, 2, 'flip'], [9, 6, 3, 'slide'],
        [6, 4, 2, 'turn'], [8, 4, 2, 'turn'], [10, 4, 2, 'slide'], [10, 6, 2, 'slide'],
        [9, 6, 3, 'flip'], [6, 6, 2, 'turn'], [12, 6, 3, 'slide'], [8, 6, 2, 'flip'],
      ],
      render([W, H, tri, move]) {
        const cell = Math.min(26, Math.floor(240 / W));
        const ox = 24, oy = 24;
        let g = '';
        for (let c = 0; c <= W + 2; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + (H + 2) * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        for (let r = 0; r <= H + 2; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + (W + 2) * cell}" y2="${oy + r * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        const pt = (c, r) => `${ox + (c + 1) * cell},${oy + (r + 1) * cell}`;
        // Triangle P at top-left (0,0)-(tri,0)-(0,tri)
        const pPts = `${pt(0, 0)} ${pt(tri, 0)} ${pt(0, tri)}`;
        const rx = tri + 1;
        let rPts = `${pt(rx, 0)} ${pt(rx + tri, 0)} ${pt(rx, tri)}`; // slide
        if (move === 'flip') rPts = `${pt(rx, 0)} ${pt(rx + tri, 0)} ${pt(rx + tri, tri)}`; // horizontal flip
        if (move === 'turn') rPts = `${pt(rx + tri, 0)} ${pt(rx + tri, tri)} ${pt(rx, tri)}`; // 180-deg turn
        const count = (2 * W * H) / (tri * tri);
        const accepted = move === 'slide'
          ? ['slide', 'translation', 'sliding', 'a slide', 'a translation']
          : move === 'flip'
            ? ['flip', 'reflection', 'flipping', 'a flip', 'a reflection']
            : ['turn', 'rotation', 'half turn', 'turning', 'a turn', 'a rotation'];
        return {
          promptHtml: '<p class="q-text">The diagram below shows triangle <b>P</b> and triangle <b>R</b>.</p>',
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + (W + 2) * cell} ${oy * 2 + (H + 2) * cell}" width="320" height="220" aria-label="Triangles P and R inside rectangle ABCD">
            ${g}
            <rect x="${ox + cell}" y="${oy + cell}" width="${W * cell}" height="${H * cell}" fill="none" stroke="#111" stroke-width="2"/>
            <polygon points="${pPts}" fill="#cbd5e1" stroke="#111" stroke-width="1.6"/>
            <polygon points="${rPts}" fill="#cbd5e1" stroke="#111" stroke-width="1.6"/>
            <text x="${ox + cell}" y="${oy + cell - 4}" text-anchor="middle" font-size="13" font-weight="700">A</text>
            <text x="${ox + (W + 1) * cell}" y="${oy + cell - 4}" text-anchor="middle" font-size="13" font-weight="700">B</text>
            <text x="${ox + (W + 1) * cell}" y="${oy + (H + 1) * cell + 14}" text-anchor="middle" font-size="13" font-weight="700">C</text>
            <text x="${ox + cell}" y="${oy + (H + 1) * cell + 14}" text-anchor="middle" font-size="13" font-weight="700">D</text>
            <text x="${(ox + (1 + tri * 0.32) * cell).toFixed(1)}" y="${(oy + (1 + tri * 0.42) * cell).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">P</text>
            <text x="${(ox + (1 + rx + tri * (move === 'slide' ? 0.32 : 0.68)) * cell).toFixed(1)}" y="${(oy + (1 + tri * (move === 'turn' ? 0.72 : 0.42)) * cell).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="700">R</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) The triangle was moved from position P to position R. What type of movement was used?</p>
          <p class="q-text">(b) How many of the triangles are needed to cover the rectangle ABCD completely?</p>`,
          answer: { a: accepted, b: count },
          solutionHtml: `<b>Answer: (a) ${move} (${move === 'slide' ? 'translation' : move === 'flip' ? 'reflection' : 'rotation'}), (b) ${count}</b> — Rectangle ABCD = ${W} &times; ${H} = ${W * H} squares. Each triangle = &frac12; &times; ${tri} &times; ${tri} = ${(tri * tri) / 2} squares. ${W * H} &divide; ${(tri * tri) / 2} = <b>${count}</b> triangles.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 125],
      variants: [
        // Original: T-shape touching horizontal line AC (r=4)
        [[5,4],[5,1],[3,1],[3,0],[8,0],[8,1],[6,1],[6,4]],
        // 15 distinct polygons above horizontal line AC (r=4)
        [[4,4],[4,1],[2,1],[2,0],[7,0],[7,1],[5,1],[5,4]],
        [[4,4],[4,1],[9,1],[9,2],[5,2],[5,4]],
        [[3,4],[3,1],[8,1],[8,4],[7,4],[7,2],[4,2],[4,4]],
        [[3,4],[3,0],[5,0],[5,3],[9,3],[9,4]],
        [[5,4],[5,2],[3,2],[6,0],[9,2],[7,2],[7,4]],
        [[4,4],[4,1],[7,1],[7,2],[5,2],[5,3],[8,3],[8,4]],
        [[3,4],[5,1],[7,1],[9,4]],
        [[4,4],[4,2],[6,2],[6,0],[8,0],[8,4]],
        [[2,4],[2,2],[5,2],[5,1],[8,1],[8,4]],
        [[3,4],[3,1],[6,1],[6,2],[9,2],[9,4]],
        [[4,4],[4,0],[6,0],[6,2],[8,2],[8,4]],
        [[3,4],[6,0],[9,4]],
        [[2,4],[4,1],[8,1],[10,4]],
        [[4,4],[4,1],[5,1],[5,2],[7,2],[7,1],[8,1],[8,4]],
        [[3,4],[3,2],[5,0],[7,0],[9,2],[9,4]],
      ],
      render(topPts) {
        const botPts = topPts.map(([c, r]) => [c, 8 - r]);
        const cell = 24, ox = 16, oy = 16;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 8 * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        for (let r = 0; r <= 8; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const acY = oy + 4 * cell;
        return {
          promptHtml: '<p class="q-text">Flip the shaded shape below about the dotted line, <b>AC</b>. Show the result on the grid provided below (click grid corners below AC).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 12 * cell} ${oy * 2 + 8 * cell}" width="320" height="224" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="12" data-maxr="8">
            <rect x="${ox}" y="${oy}" width="${12 * cell}" height="${8 * cell}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${g}
            <polygon points="${toStr(topPts)}" fill="#4b5563" stroke="#111" stroke-width="1.6"/>
            <line x1="${ox}" y1="${acY}" x2="${ox + 12 * cell}" y2="${acY}" stroke="#111" stroke-width="2" stroke-dasharray="7,4"/>
            <rect x="${ox + 14}" y="${acY - 9}" width="16" height="16" fill="#fff"/>
            <text x="${ox + 22}" y="${acY + 4}" text-anchor="middle" font-size="13.5" font-weight="700">A</text>
            <rect x="${ox + 12 * cell - 30}" y="${acY - 9}" width="16" height="16" fill="#fff"/>
            <text x="${ox + 12 * cell - 22}" y="${acY + 4}" text-anchor="middle" font-size="13.5" font-weight="700">C</text>
            <polygon class="sym-sol" points="${toStr(botPts)}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.3"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${acY - 6}" width="${12 * cell + 12}" height="${4 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: botPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect every corner vertically across line <b>AC</b> (row 4 &rarr; equal distance below AC): ${botPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [8, 7, 5], [8, 0, 3], [8, 0, 5], [8, 1, 6],
        [8, 2, 7], [8, 6, 3], [8, 7, 3], [8, 1, 4],
        [6, 0, 2], [6, 0, 4], [6, 1, 5], [8, 0, 7],
        [10, 0, 3], [10, 0, 7], [12, 0, 5], [12, 0, 7],
      ],
      render([parts, startTick, span]) {
        const cx = 76, cy = 76, r = 56;
        const step = 360 / parts;
        const deg = Math.round(span * step);
        const toRad = (d) => (d - 90) * Math.PI / 180;
        const a1 = startTick * step, a2 = a1 + deg;
        const r1 = toRad(a1), r2 = toRad(a2);
        const arcR = 20;
        const ax1 = cx + arcR * Math.cos(r1), ay1 = cy + arcR * Math.sin(r1);
        const ax2 = cx + arcR * Math.cos(r2), ay2 = cy + arcR * Math.sin(r2);
        const large = deg > 180 ? 1 : 0;
        const midR = toRad(a1 + deg / 2);
        let ticks = '';
        for (let i = 0; i < parts; i++) {
          const a = toRad(i * step);
          ticks += `<line x1="${(cx + (r - 4) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 4) * Math.sin(a)).toFixed(1)}" x2="${(cx + (r + 4) * Math.cos(a)).toFixed(1)}" y2="${(cy + (r + 4) * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
        }
        const words = { 6: 'six', 8: 'eight', 10: 'ten', 12: 'twelve' }[parts] || String(parts);
        return {
          promptHtml: `<p class="q-text">The circle below is divided into ${words} <b>EQUAL</b> parts.</p>`,
          diagramHtml: `<svg viewBox="0 0 152 152" width="144" height="144" aria-label="Circle divided into ${parts} equal parts">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${ticks}
            <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(r1)).toFixed(1)}" y2="${(cy + r * Math.sin(r1)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
            <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(r2)).toFixed(1)}" y2="${(cy + r * Math.sin(r2)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
            <path d="M${ax1.toFixed(1)},${ay1.toFixed(1)} A${arcR},${arcR} 0 ${large},1 ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>
            <text x="${(cx + 32 * Math.cos(midR)).toFixed(1)}" y="${(cy + 32 * Math.sin(midR) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">K</text>
          </svg><p class="q-text" style="margin-top:4px;">What is the size of the angle labelled K?</p>`,
          answer: deg,
          solutionHtml: `<b>Answer: ${deg}&deg;</b> — Each equal part = 360&deg; &divide; ${parts} = ${step}&deg;. Angle K spans ${span} parts: ${span} &times; ${step}&deg; = <b>${deg}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number', unit: 'fishes',
      syllabusObj: [180],
      variants: [
        [3, 5, 3, 2, 3], [4, 6, 2, 3, 4], [2, 5, 4, 3, 5], [3, 4, 5, 2, 6],
        [5, 3, 4, 2, 3], [4, 5, 3, 4, 4], [2, 6, 3, 4, 5], [3, 6, 4, 2, 3],
        [4, 3, 5, 3, 6], [5, 6, 2, 3, 2], [3, 4, 6, 2, 5], [4, 5, 4, 3, 3],
        [2, 4, 5, 3, 4], [6, 4, 3, 2, 5], [3, 5, 4, 4, 6], [5, 4, 3, 5, 4],
      ],
      render([b1, b2, b3, b4, scale]) {
        const cats = [['Goldfish', b1], ['Guppies', b2], ['Angelfish', b3], ['Fighters', b4]];
        const blocks = b1 + b2 + b3 + b4;
        const ans = blocks * scale;
        const bw = 22, bh = 18, base = 132;
        const cols = cats.map(([lbl, cnt], i) => {
          const x = 44 + i * 74;
          let rects = '';
          for (let k = 0; k < cnt; k++) {
            rects += `<rect x="${x}" y="${base - (k + 1) * bh}" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          }
          return `${rects}<text x="${x + bw / 2}" y="${base + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${lbl}</text>`;
        }).join('');
        return {
          promptHtml: '<p class="q-text">The graph below shows Brandon&rsquo;s fish collection.</p>',
          diagramHtml: `<svg viewBox="0 0 340 190" width="328" height="184" aria-label="Brandon's Fish Collection block graph">
            <text x="170" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">Brandon&rsquo;s Fish Collection</text>
            <rect x="14" y="26" width="312" height="106" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${cols}
            <rect x="44" y="164" width="16" height="16" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="68" y="177" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">represents ${scale} fishes</text>
          </svg><p class="q-text" style="margin-top:6px;">What is the <b>TOTAL</b> number of fishes in Brandon&rsquo;s collection?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} fishes</b> — Total blocks = ${b1} + ${b2} + ${b3} + ${b4} = ${blocks}. Each block = ${scale} fishes, so ${blocks} &times; ${scale} = <b>${ans} fishes</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q38–Q50, 3 marks each) ==========================
    {
      id: 'q38', number: 38, section: 3, marks: 3, answerType: 'number', unit: 'cases',
      syllabusObj: [22, 29],
      variants: [
        [495, 24], [370, 24], [512, 24], [425, 24],
        [315, 18], [460, 20], [545, 24], [390, 16],
        [440, 24], [610, 24], [355, 15], [485, 20],
        [530, 24], [295, 12], [412, 18], [585, 24],
      ],
      render([kids, perCase]) {
        const full = Math.floor(kids / perCase);
        const rem = kids % perCase;
        const ans = rem === 0 ? full : full + 1;
        return {
          promptHtml: `<p class="q-text">A school has ${kids} children. The Principal wants to give EACH child a drink. There are ${perCase} drinks in one case. How many cases should she buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cases</b> — ${kids} &divide; ${perCase} = ${full} remainder ${rem}. ${rem > 0 ? `Since ${rem} children still need a drink, she must buy ${full} + 1 = <b>${ans} cases</b>.` : `Exact division: <b>${ans} cases</b>.`}`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'r3', label: '3rd term (inside √):', prefix: '√' },
        { key: 'a3', label: '3rd term (+):', prefix: '+' },
        { key: 'r5', label: '5th term (inside √):', prefix: '√' },
      ],
      syllabusObj: [37, 38],
      variants: [
        [9, 3], [10, 2], [11, 1], [12, 0],
        [8, 4], [10, 5], [11, 3], [12, 2],
        [9, 5], [8, 2], [10, 4], [11, 4],
        [12, 3], [9, 6], [8, 5], [10, 1],
      ],
      render([b1, a1]) {
        const rad = (n) => `<span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${n * n}</span></span>`;
        const b2 = b1 - 1, b3 = b1 - 2, b4 = b1 - 3, b5 = b1 - 4;
        const a2 = a1 + 1, a3 = a1 + 2, a4 = a1 + 3, a5 = a1 + 4;
        return {
          promptHtml: `<p class="q-text">Write the missing terms in the sequence below.</p>
            <p class="q-text" style="margin-left:14px;font-size:16px;">${rad(b1)} + ${a1}, &nbsp; ${rad(b2)} + ${a2}, &nbsp; _________, &nbsp; ${rad(b4)} + ${a4}, &nbsp; ______ + ${a5}</p>`,
          diagramHtml: '',
          answer: { r3: b3 * b3, a3, r5: b5 * b5 },
          solutionHtml: `<b>Answer: &radic;${b3 * b3} + ${a3} and &radic;${b5 * b5}</b> — The square roots decrease by 1 (${b1}, ${b2}, <b>${b3}</b>, ${b4}, <b>${b5}</b>) while the added number increases by 1 (${a1}, ${a2}, <b>${a3}</b>, ${a4}, ${a5}). Thus 3rd term = <b>&radic;${b3 * b3} + ${a3}</b> and 5th term starts with <b>&radic;${b5 * b5}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Circle A (Top)' },
        { key: 'b', label: 'Circle B (Bottom-Left)' },
        { key: 'c', label: 'Circle C (Bottom-Mid)' },
        { key: 'd', label: 'Circle D (Bottom-Right)' },
      ],
      syllabusObj: [82, 86],
      variants: [
        // [u, c, swapLR] -> unique affine transformation of original {0.1,0.2,0.3,0.6} with midpoints 0.4, 0.5
        [0.1, 0.0, false], [0.1, 0.1, false], [0.1, 0.2, false], [0.1, 0.3, false],
        [0.1, 0.4, false], [0.2, 0.0, false], [0.2, 0.1, false], [0.2, 0.2, false],
        [0.1, 0.5, false], [0.1, 0.6, false], [0.1, 0.7, false], [0.1, 0.0, true],
        [0.1, 0.1, true], [0.1, 0.2, true], [0.2, 0.0, true], [0.1, 0.3, true],
      ],
      render([u, c, swap]) {
        const r1 = (x) => Number(x.toFixed(1));
        const top = r1(3 * u + c);
        const bl0 = r1(2 * u + c), br0 = r1(1 * u + c), bm = r1(6 * u + c);
        const lm0 = r1(4 * u + c), rm0 = r1(5 * u + c);
        const bl = swap ? br0 : bl0;
        const br = swap ? bl0 : br0;
        const lm = swap ? rm0 : lm0;
        const rm = swap ? lm0 : rm0;
        const total = r1(9 * u + 3 * c);
        const list = [top, bl, bm, br].sort((x, y) => x - y).map((x) => x.toFixed(1));
        return {
          promptHtml: `<p class="q-text">Write the numbers ${list[0]}, ${list[1]}, ${list[2]} and ${list[3]} in the empty circles (A, B, C, D) on the sides of the triangle below. The sum of the numbers on <b>EACH</b> side of the triangle MUST total <b>${total.toFixed(1)}</b>.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 176" width="212" height="170" aria-label="Magic triangle puzzle">
            <line x1="110" y1="28" x2="42" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="110" y1="28" x2="178" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <line x1="42" y1="146" x2="178" y2="146" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
            <circle cx="110" cy="28" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="110" y="33" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">A</text>
            <circle cx="76" cy="87" r="20" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <text x="76" y="92" text-anchor="middle" font-size="14" font-weight="700">${lm.toFixed(1)}</text>
            <circle cx="144" cy="87" r="20" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/>
            <text x="144" y="92" text-anchor="middle" font-size="14" font-weight="700">${rm.toFixed(1)}</text>
            <circle cx="42" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="42" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">B</text>
            <circle cx="110" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="110" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">C</text>
            <circle cx="178" cy="146" r="20" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="178" y="151" text-anchor="middle" font-size="13.5" font-weight="700" fill="#64748b">D</text>
          </svg>`,
          answer: { a: top, b: bl, c: bm, d: br },
          solutionHtml: `<b>Answer: A = ${top.toFixed(1)}, B = ${bl.toFixed(1)}, C = ${bm.toFixed(1)}, D = ${br.toFixed(1)}</b> — Check sides: Left (${top.toFixed(1)}+${lm.toFixed(1)}+${bl.toFixed(1)} = ${total.toFixed(1)}), Right (${top.toFixed(1)}+${rm.toFixed(1)}+${br.toFixed(1)} = ${total.toFixed(1)}), Bottom (${bl.toFixed(1)}+${bm.toFixed(1)}+${br.toFixed(1)} = ${total.toFixed(1)}).`,
        };
      },
    },
    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95, 97],
      variants: [
        [100, 10], [200, 10], [300, 10], [400, 10],
        [500, 10], [150, 10], [250, 10], [100, 20],
        [200, 20], [150, 20], [250, 20], [300, 20],
        [80, 10], [120, 10], [160, 25], [200, 25],
      ],
      render([price, pct]) {
        const after1 = price - (price * pct) / 100;
        const after2 = Number((after1 - (after1 * pct) / 100).toFixed(2));
        return {
          promptHtml: `<div style="border:2px double #111;padding:8px 16px;text-align:center;max-width:340px;margin:0 auto 10px;">
            <div style="font-weight:700;font-size:15px;border-bottom:1px solid #111;padding-bottom:4px;margin-bottom:5px;">Smart Stores</div>
            <div style="font-weight:700;font-size:14.5px;">DOUBLE &ldquo;${pct}&rdquo; SALE!</div>
            <div style="font-size:14px;"><b>${pct}% off the marked price and<br>another ${pct}% off the reduced price!</b></div>
          </div>
          <p class="q-text">Smart Stores offer the discount as shown above. Before the discount, the cost of a book is $${price}. How much does the book cost after the discount?</p>`,
          diagramHtml: '',
          answer: after2,
          solutionHtml: `<b>Answer: $${after2.toFixed(2)}</b> — 1st discount: ${pct}% of $${price} = $${((price * pct) / 100).toFixed(2)} &rarr; reduced price $${after1.toFixed(2)}. 2nd discount: ${pct}% of $${after1.toFixed(2)} = $${((after1 * pct) / 100).toFixed(2)} &rarr; final cost = <b>$${after2.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'h', label: 'Hours', unit: 'hours' }, { key: 'm', label: 'Minutes', unit: 'minutes' }],
      syllabusObj: [175, 177],
      variants: [
        [3, 30, 6, 20], [2, 45, 5, 15], [1, 40, 4, 10], [4, 50, 7, 25],
        [3, 35, 7, 15], [2, 20, 6, 5], [1, 55, 5, 20], [4, 25, 8, 10],
        [3, 45, 6, 30], [2, 50, 7, 15], [1, 30, 5, 10], [4, 40, 8, 5],
        [3, 55, 7, 25], [2, 35, 5, 10], [5, 45, 9, 20], [1, 25, 4, 5],
      ],
      render([sh, sm, eh, em]) {
        const diff = (eh * 60 + em) - (sh * 60 + sm);
        const h = Math.floor(diff / 60), m = diff % 60;
        return {
          promptHtml: `<p class="q-text">Dave left home at ${sh}:${String(sm).padStart(2, '0')} p.m. and returned at ${eh}:${String(em).padStart(2, '0')} p.m. How much time, in hours and minutes, was he away from home?</p>`,
          diagramHtml: '',
          answer: { h, m },
          solutionHtml: `<b>Answer: ${h} hours ${m} minutes</b> — From ${sh}:${String(sm).padStart(2, '0')} to ${eh}:${String(em).padStart(2, '0')} is ${diff} minutes = <b>${h} hours ${m} minutes</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'ml',
      syllabusObj: [162, 31],
      variants: [
        [250, 2, 5, 5], [300, 3, 5, 5], [200, 2, 6, 5], [250, 3, 4, 5],
        [350, 2, 7, 5], [400, 3, 6, 5], [240, 2, 5, 10], [300, 2, 7, 10],
        [500, 3, 5, 10], [250, 4, 3, 5], [320, 2, 6, 10], [180, 3, 4, 5],
        [360, 3, 6, 10], [225, 3, 5, 5], [450, 2, 8, 10], [280, 4, 5, 5],
      ],
      render([bottle, dosesPerDay, days, mlPerDose]) {
        const used = dosesPerDay * days * mlPerDose;
        const rem = bottle - used;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a bottle containing ${bottle} millilitres (ml) of cough syrup.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 120" width="210" height="114" aria-label="Cough syrup bottle and dose cup">
            <rect x="46" y="8" width="28" height="18" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="53" y1="8" x2="53" y2="26" stroke="#111" stroke-width="0.9"/>
            <line x1="60" y1="8" x2="60" y2="26" stroke="#111" stroke-width="0.9"/>
            <line x1="67" y1="8" x2="67" y2="26" stroke="#111" stroke-width="0.9"/>
            <rect x="26" y="26" width="68" height="86" rx="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="60" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Cough</text>
            <text x="60" y="74" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">syrup</text>
            <text x="60" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bottle} ml</text>
            <polygon points="134,72 168,72 164,96 138,96" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="151" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${mlPerDose} ml</text>
            <text x="151" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">1 dose</text>
          </svg><p class="q-text" style="margin-top:4px;">Don took ${dosesPerDay} doses per day for ${days} days. If each dose is ${mlPerDose} ml, how many millilitres of the cough syrup remained?</p>`,
          answer: rem,
          solutionHtml: `<b>Answer: ${rem} ml</b> — Total taken = ${dosesPerDay} &times; ${days} &times; ${mlPerDose} ml = ${used} ml. Remaining = ${bottle} &minus; ${used} = <b>${rem} ml</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'g',
      syllabusObj: [167, 43],
      variants: [
        [4, 7, 8], [3, 8, 6], [2, 7, 9], [5, 9, 7],
        [4, 9, 5], [3, 6, 12], [2, 8, 6], [5, 8, 10],
        [4, 10, 7], [3, 9, 8], [6, 10, 9], [2, 6, 11],
        [4, 8, 12], [5, 11, 6], [3, 7, 15], [6, 11, 8],
      ],
      render([leftB, rightB, w]) {
        const diff = rightB - leftB;
        const ans = diff * w;
        const drawBeans = (n, x0) => Array.from({ length: n }, (_, i) =>
          `<ellipse cx="${x0 + i * 11}" cy="58" rx="3.5" ry="6" fill="#fff" stroke="#111" stroke-width="1.2"/>`
        ).join('');
        return {
          promptHtml: '<p class="q-text">The diagram below shows a balanced scale with some jelly beans and a packet of nuts.</p>',
          diagramHtml: `<svg viewBox="0 0 320 106" width="308" height="102" aria-label="Balanced scale with nuts and jelly beans">
            <rect x="24" y="42" width="24" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="36" y="57" text-anchor="middle" font-size="8.5" font-weight="700">Nuts</text>
            ${drawBeans(leftB, 58)}
            <line x1="18" y1="68" x2="128" y2="68" stroke="#111" stroke-width="1.8"/>
            <line x1="18" y1="52" x2="18" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="128" y1="52" x2="128" y2="68" stroke="#111" stroke-width="1.3"/>
            ${drawBeans(rightB, 184)}
            <line x1="174" y1="68" x2="${Math.max(284, 184 + rightB * 11)}" y2="68" stroke="#111" stroke-width="1.8"/>
            <line x1="174" y1="52" x2="174" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="${Math.max(284, 184 + rightB * 11)}" y1="52" x2="${Math.max(284, 184 + rightB * 11)}" y2="68" stroke="#111" stroke-width="1.3"/>
            <line x1="73" y1="68" x2="73" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="230" y1="68" x2="230" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="73" y1="82" x2="230" y2="82" stroke="#111" stroke-width="1.8"/>
            <polygon points="152,82 140,102 164,102" fill="#fff" stroke="#111" stroke-width="1.5"/>
          </svg><p class="q-text" style="margin-top:4px;">Each jelly bean weighs ${w} grams. What is the mass of the packet of nuts?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Remove ${leftB} jelly beans from both sides: 1 packet of nuts balances ${rightB} &minus; ${leftB} = ${diff} jelly beans. Mass = ${diff} &times; ${w} g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Side of small square', unit: 'cm' },
        { key: 'b', label: '(b) Width W', unit: 'cm' },
        { key: 'c', label: '(c) Area of ABCD', unit: 'cm²' },
      ],
      syllabusObj: [150, 154],
      variants: [
        [6, 2, 3], [12, 2, 3], [18, 2, 3], [24, 2, 3],
        [12, 3, 4], [24, 3, 4], [10, 2, 5], [20, 2, 5],
        [15, 3, 5], [30, 3, 5], [12, 2, 4], [16, 2, 4],
        [20, 4, 5], [18, 3, 6], [24, 4, 6], [30, 2, 3],
      ],
      render([ab, nBig, nSmall]) {
        const bigS = ab / nBig;
        const smallS = ab / nSmall;
        const W = bigS + smallS;
        const area = ab * W;
        const pxW = 180;
        const pxBig = pxW / nBig, pxSmall = pxW / nSmall;
        const pxH = pxBig + pxSmall;
        let bigLines = '', smallLines = '';
        for (let i = 1; i < nBig; i++) bigLines += `<line x1="${52 + i * pxBig}" y1="30" x2="${52 + i * pxBig}" y2="${30 + pxBig}" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 1; i < nSmall; i++) smallLines += `<line x1="${52 + i * pxSmall}" y1="${30 + pxBig}" x2="${52 + i * pxSmall}" y2="${30 + pxH}" stroke="#111" stroke-width="1.3"/>`;
        const wNum = { 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six' };
        return {
          promptHtml: `<p class="q-text">Rectangle ABCD below is made with ${wNum[nBig]} large identical squares and ${wNum[nSmall]} small identical squares as shown in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 264 ${Math.round(pxH + 62)}" width="256" height="${Math.round(pxH + 58)}" aria-label="Rectangle ABCD of squares">
            <text x="${52 + pxW / 2}" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${ab} cm</text>
            <rect x="52" y="30" width="${pxW}" height="${pxH}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <line x1="52" y1="${30 + pxBig}" x2="${52 + pxW}" y2="${30 + pxBig}" stroke="#111" stroke-width="1.4"/>
            ${bigLines}${smallLines}
            <text x="44" y="34" text-anchor="end" font-size="13.5" font-weight="700">A</text>
            <text x="${58 + pxW}" y="34" font-size="13.5" font-weight="700">B</text>
            <text x="${58 + pxW}" y="${36 + pxH}" font-size="13.5" font-weight="700">C</text>
            <text x="44" y="${36 + pxH}" text-anchor="end" font-size="13.5" font-weight="700">D</text>
            <text x="26" y="${34 + pxH / 2}" text-anchor="middle" font-size="14" font-weight="700">W</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">(a) Calculate the length of EACH of the sides of the small squares.</p>
          <p class="q-text">(b) What is the width, <b>W</b>, of the rectangle ABCD?</p>
          <p class="q-text">(c) Calculate the area of the rectangle ABCD.</p>`,
          answer: { a: smallS, b: W, c: area },
          solutionHtml: `<b>Answer: (a) ${smallS} cm, (b) ${W} cm, (c) ${area} cm&sup2;</b> — Large square side = ${ab} &divide; ${nBig} = ${bigS} cm. Small square side = ${ab} &divide; ${nSmall} = <b>${smallS} cm</b>. Width W = ${bigS} + ${smallS} = <b>${W} cm</b>. Area = ${ab} &times; ${W} = <b>${area} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Type of angle' }, { key: 'b', label: '(b) Size of angle A', unit: '°' }],
      syllabusObj: [128, 127],
      variants: [
        [160], [150], [140], [130], [120], [110], [100], [170],
        [190], [200], [210], [220], [230], [180], [80], [70],
      ],
      render([topDeg]) {
        const degA = 360 - 90 - topDeg;
        const type = degA < 90 ? 'acute' : degA === 90 ? 'right angle' : degA < 180 ? 'obtuse' : 'reflex';
        const accepted = type === 'right angle' ? ['right angle', 'right'] : [type, `${type} angle`];
        const cx = 82, cy = 82, r = 64;
        // Left ray at 180 deg (9 o'clock), Bottom ray at 90 deg (6 o'clock) -> 90 deg right angle at bottom-left
        // Third ray at clockwise topDeg from left ray (180 deg) => math angle = 180 + topDeg
        const rad3 = ((180 + topDeg) * Math.PI) / 180;
        const x3 = cx + r * Math.cos(rad3), y3 = cy + r * Math.sin(rad3);
        const midTop = ((180 + topDeg / 2) * Math.PI) / 180;
        const midA = ((90 - degA / 2) * Math.PI) / 180;
        return {
          promptHtml: '<p class="q-text">The angle A is marked in the diagram below.</p>',
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <svg viewBox="0 0 164 164" width="154" height="154" aria-label="Angles around a point">
              <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <line x1="${cx}" y1="${cy}" x2="${cx - r}" y2="${cy}" stroke="#111" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + r}" stroke="#111" stroke-width="1.4"/>
              <line x1="${cx}" y1="${cy}" x2="${x3.toFixed(1)}" y2="${y3.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
              <rect x="${cx - 10}" y="${cy}" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="${(cx + 26 * Math.cos(midTop)).toFixed(1)}" y="${(cy + 26 * Math.sin(midTop) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topDeg}&deg;</text>
              <text x="${(cx + 24 * Math.cos(midA)).toFixed(1)}" y="${(cy + 24 * Math.sin(midA) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A&deg;</text>
            </svg>
            <div style="border:1.3px solid #111;padding:5px 14px;font-size:14.5px;font-weight:700;">acute, right angle, obtuse, reflex</div>
          </div>
          <p class="q-text" style="margin-top:6px;">(a) Choose the term from the box that best describes angle A.</p>
          <p class="q-text">(b) Calculate the size of angle A.</p>`,
          answer: { a: accepted, b: degA },
          solutionHtml: `<b>Answer: (a) ${type}, (b) ${degA}&deg;</b> — Angles around a point sum to 360&deg;. A = 360&deg; &minus; (90&deg; + ${topDeg}&deg;) = <b>${degA}&deg;</b>, which is ${type === 'acute' || type === 'obtuse' ? 'an' : 'a'} <b>${type}</b>.`,
        };
      },
    },
    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Sketch check (self-check)' },
        { key: 'b', label: '(b) Size of turn', unit: '°' },
      ],
      syllabusObj: [126, 130],
      variants: [
        [45, 135], [30, 120], [45, 180], [60, 150],
        [30, 90], [45, 90], [60, 120], [30, 150],
        [40, 130], [50, 140], [25, 115], [35, 125],
        [45, 150], [60, 180], [30, 135], [50, 170],
      ],
      render([startDeg, endDeg]) {
        const turn = endDeg - startDeg;
        const stickSvg = (deg, showB) => {
          const ox = 110, oy = 84, L = 66;
          const rad = ((180 + deg) * Math.PI) / 180;
          const bx = ox + L * Math.cos(rad), by = oy + L * Math.sin(rad);
          return `<svg viewBox="0 0 210 104" width="202" height="100" aria-label="Palette sticks angle ${deg} degrees">
            <rect x="${ox - L}" y="${oy - 5}" width="${L + 5}" height="10" rx="5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="${ox - 34}" y="${oy + 4}" text-anchor="middle" font-size="11.5" font-weight="700">A</text>
            ${showB ? `<line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#111" stroke-width="8" stroke-linecap="round"/>
              <line x1="${ox}" y1="${oy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="#f8fafc" stroke-width="5.5" stroke-linecap="round"/>
              <text x="${(ox + (L * 0.56) * Math.cos(rad) + 10).toFixed(1)}" y="${(oy + (L * 0.56) * Math.sin(rad)).toFixed(1)}" font-size="12" font-weight="700">B</text>
              <text x="${ox - 28}" y="${oy - 14}" text-anchor="middle" font-size="13" font-weight="700">${deg}&deg;</text>` : ''}
            <circle cx="${ox}" cy="${oy}" r="4" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${ox + 12}" y="${oy + 5}" font-size="13.5" font-weight="700">O</text>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Jagdeo used two palette sticks, A and B, to form the angle shown below.</p>
            <div style="text-align:center;">${stickSvg(startDeg, true)}</div>
            <p class="q-text">He turns stick B about O so that a new angle is formed.</p>
            <p class="q-text">(a) Complete the diagram below by drawing the new position of stick B when the size of the angle reaches ${endDeg}&deg; (verify your sketch in the solution).</p>
            <div style="text-align:center;">${stickSvg(endDeg, false)}</div>
            <p class="q-text">(b) What is the size of the turn, in degrees, made by stick B?</p>`,
          diagramHtml: '',
          answer: { a: null, b: turn },
          solutionHtml: `<b>Answer: (a) Stick B drawn at ${endDeg}&deg; from Stick A (see diagram), (b) ${turn}&deg;</b> — Size of turn = ${endDeg}&deg; &minus; ${startDeg}&deg; = <b>${turn}&deg;</b>.<div style="margin-top:6px;">${stickSvg(endDeg, true)}</div>`,
        };
      },
    },
    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'm1', label: '(a) Movement 1' },
        { key: 'm2', label: '(a) Movement 2' },
        { key: 'b', label: '(b) Shape name' },
      ],
      syllabusObj: [112, 106],
      variants: [
        ['kite', 'turn', 'slide', 'quadrilateral'],
        ['kite2', 'turn', 'slide', 'quadrilateral'],
        ['trap', 'turn', 'slide', 'quadrilateral'],
        ['trap2', 'flip', 'slide', 'quadrilateral'],
        ['dart', 'turn', 'slide', 'quadrilateral'],
        ['dart2', 'flip', 'slide', 'quadrilateral'],
        ['rect', 'turn', 'slide', 'rectangle'],
        ['rect2', 'turn', 'slide', 'rectangle'],
        ['para', 'flip', 'slide', 'parallelogram'],
        ['para2', 'turn', 'slide', 'parallelogram'],
        ['kite3', 'flip', 'slide', 'quadrilateral'],
        ['trap3', 'turn', 'slide', 'quadrilateral'],
        ['rect3', 'turn', 'slide', 'rectangle'],
        ['para3', 'flip', 'slide', 'parallelogram'],
        ['dart3', 'turn', 'slide', 'quadrilateral'],
        ['quad', 'turn', 'slide', 'quadrilateral'],
      ],
      render([kind, mv1, mv2, shapeAns]) {
        const shapes = {
          kite:  { P: [[2,1],[3,2],[2,6],[1,2]], Q: [[9,6],[8,7],[4,6],[8,5]] },
          kite2: { P: [[2,1],[3,3],[2,6],[1,3]], Q: [[9,5],[7,6],[4,5],[7,4]] },
          trap:  { P: [[1,1],[3,1],[4,4],[1,4]], Q: [[8,5],[8,7],[5,8],[5,5]] },
          trap2: { P: [[1,1],[3,1],[4,3],[1,3]], Q: [[9,6],[7,6],[6,8],[9,8]] },
          dart:  { P: [[2,1],[4,4],[2,3],[1,4]], Q: [[9,6],[6,8],[7,6],[6,5]] },
          dart2: { P: [[2,1],[4,3],[2,2],[1,3]], Q: [[8,8],[6,6],[8,7],[9,6]] },
          rect:  { P: [[1,1],[3,1],[3,5],[1,5]], Q: [[5,6],[9,6],[9,8],[5,8]] },
          rect2: { P: [[1,1],[2,1],[2,5],[1,5]], Q: [[5,6],[9,6],[9,7],[5,7]] },
          para:  { P: [[2,1],[4,1],[3,4],[1,4]], Q: [[6,5],[8,5],[9,8],[7,8]] },
          para2: { P: [[1,2],[2,1],[2,4],[1,5]], Q: [[5,6],[8,6],[9,7],[6,7]] },
          kite3: { P: [[1,1],[3,2],[2,5],[1,3]], Q: [[9,5],[7,6],[8,9],[9,7]] },
          trap3: { P: [[1,1],[4,1],[3,3],[1,3]], Q: [[8,5],[8,8],[6,7],[6,5]] },
          rect3: { P: [[1,1],[4,1],[4,3],[1,3]], Q: [[7,5],[9,5],[9,8],[7,8]] },
          para3: { P: [[1,1],[3,1],[4,3],[2,3]], Q: [[9,6],[7,6],[6,8],[8,8]] },
          dart3: { P: [[2,1],[3,5],[2,4],[1,5]], Q: [[9,6],[5,7],[6,6],[5,5]] },
          quad:  { P: [[1,1],[3,1],[4,4],[2,5]], Q: [[9,5],[9,7],[6,8],[5,6]] },
        };
        const { P, Q } = shapes[kind];
        const cell = 22, ox = 12, oy = 12;
        let g = '';
        for (let i = 0; i <= 10; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + 10 * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + 10 * cell}" y2="${oy + i * cell}" stroke="#9ca3af" stroke-width="0.8"/>`;
        }
        const poly = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const m1Acc = [mv1, mv2, mv1 === 'turn' ? 'rotation' : 'reflection', 'translation'];
        const m2Acc = [mv2, mv1, 'translation', mv1 === 'turn' ? 'rotation' : 'reflection'];
        return {
          promptHtml: '<p class="q-text">The diagram below shows the positions P and Q of a shaded figure.</p>',
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
            <svg viewBox="0 0 244 244" width="232" height="232" aria-label="Shaded figure moved from P to Q">
              <rect x="${ox}" y="${oy}" width="${10 * cell}" height="${10 * cell}" fill="#fff" stroke="#111" stroke-width="1.2"/>
              ${g}
              <polygon points="${poly(P)}" fill="#374151" stroke="#111" stroke-width="1.4"/>
              <polygon points="${poly(Q)}" fill="#374151" stroke="#111" stroke-width="1.4"/>
              <text x="${ox + P[0][0] * cell}" y="${oy + P[0][1] * cell - 4}" text-anchor="middle" font-size="13" font-weight="700">P</text>
              <text x="${ox + Q[0][0] * cell}" y="${oy + Q[0][1] * cell + 15}" text-anchor="middle" font-size="13" font-weight="700">Q</text>
            </svg>
            <div style="border:1.3px solid #111;padding:6px 16px;display:grid;grid-template-columns:1fr 1fr;gap:2px 24px;font-size:14px;font-weight:700;">
              <span>flip</span><span>rectangle</span>
              <span>slide</span><span>parallelogram</span>
              <span>turn</span><span>quadrilateral</span>
              <span>mirror</span><span></span>
            </div>
          </div>
          <p class="q-text" style="margin-top:6px;">Choose the correct terms from the box above to complete EACH statement below.</p>
          <p class="q-text">(a) Sue moves the figure from its position at P to the position Q using TWO movements. The two movements are ________ and ________.</p>
          <p class="q-text">(b) The figure has four sides as shown in the diagram. The figure is a ______________.</p>`,
          answer: { m1: m1Acc, m2: m2Acc, b: shapeAns },
          solutionHtml: `<b>Answer: (a) ${mv1} and ${mv2}, (b) ${shapeAns}</b> — The figure changes orientation by a <b>${mv1}</b> and shifts position by a <b>${mv2}</b>. Based on its 4 sides and properties, it is a <b>${shapeAns}</b>.`,
        };
      },
    },
    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [180, 182],
      variants: [
        [75, [0, 10, 5, 12, 15, 18, 0]],
        [80, [0, 12, 8, 10, 14, 16, 0]],
        [90, [0, 15, 6, 12, 18, 14, 0]],
        [70, [0, 8, 5, 11, 14, 17, 0]],
        [85, [0, 10, 7, 15, 12, 19, 0]],
        [100, [0, 14, 10, 16, 12, 18, 0]],
        [65, [0, 6, 8, 10, 12, 15, 0]],
        [95, [0, 12, 9, 15, 18, 20, 0]],
        [75, [0, 9, 6, 14, 11, 16, 0]],
        [80, [0, 11, 7, 13, 15, 17, 0]],
        [90, [0, 10, 12, 14, 16, 18, 0]],
        [60, [0, 5, 7, 9, 11, 13, 0]],
        [85, [0, 13, 5, 12, 16, 19, 0]],
        [70, [0, 8, 10, 6, 14, 15, 0]],
        [100, [0, 16, 8, 14, 19, 15, 0]],
        [80, [0, 7, 9, 12, 16, 14, 0]],
      ],
      render([startAmt, vals]) {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thur', 'Fri', 'Sat'];
        const spent = vals.reduce((a, b) => a + b, 0);
        const left = startAmt - spent;
        const ox = 46, oy = 18, gw = 266, gh = 160;
        let grid = '';
        for (let v = 0; v <= 20; v++) {
          const y = oy + gh - (v / 20) * gh;
          const major = v % 5 === 0;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="${major ? '#6b7280' : '#d1d5db'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
          if (major) grid += `<text x="${ox - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
        }
        const slot = gw / 7, bw = 22;
        const bars = days.map((d, i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const h = (vals[i] / 20) * gh;
          const y = oy + gh - h;
          return `${vals[i] > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#9ca3af" stroke="#111" stroke-width="1.3"/>` : ''}
            <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${d}</text>`;
        }).join('');
        return {
          promptHtml: '<p class="q-text">The bar chart below represents the amount of money Carmen spends in a week.</p>',
          diagramHtml: `<svg viewBox="0 0 330 206" width="320" height="200" aria-label="Weekly spending bar chart">
            <rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${grid}${bars}
            <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Money in dollars</text>
          </svg><p class="q-text" style="margin-top:6px;">At the beginning of the week, Carmen had $${startAmt.toFixed(2)}. How much money did she have left at the end of the week?</p>`,
          answer: left,
          solutionHtml: `<b>Answer: $${left.toFixed(2)}</b> — Total spent = ${vals.filter((v) => v > 0).map((v) => `$${v}`).join(' + ')} = $${spent}. Money left = $${startAmt} &minus; $${spent} = <b>$${left.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', unit: 'years',
      syllabusObj: [188, 189],
      variants: [
        [3, 12, 8], [3, 14, 10], [3, 15, 11], [3, 10, 6],
        [4, 11, 16], [4, 13, 8], [4, 15, 10], [3, 16, 12],
        [4, 12, 17], [5, 14, 8], [3, 13, 9], [4, 14, 9],
        [5, 12, 18], [3, 11, 7], [4, 16, 11], [5, 15, 9],
      ],
      render([n, mean1, sharon]) {
        const sum1 = n * mean1;
        const sum2 = sum1 + sharon;
        const mean2 = sum2 / (n + 1);
        const wNum = { 3: 'three', 4: 'four', 5: 'five' }[n];
        return {
          promptHtml: `<p class="q-text">The mean age of a group of ${wNum} friends is ${mean1}. Sharon, age ${sharon}, joins the group. What is the mean age of the group now?</p>`,
          diagramHtml: '',
          answer: mean2,
          solutionHtml: `<b>Answer: ${mean2} years</b> — Total age of ${wNum} friends = ${n} &times; ${mean1} = ${sum1}. With Sharon: ${sum1} + ${sharon} = ${sum2}. New mean = ${sum2} &divide; ${n + 1} = <b>${mean2}</b>.`,
        };
      },
    },
  ],
};
