/**
 * ============================================================================
 * T&T SEA 2013 Mathematics (04234011/T&T SEA 2013) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Section I: Q1–Q20 (20 × 1m = 20m)
 * Section II: Q21–Q40 (2m or 3m each = 50m)
 * Section III: Q41–Q46 (6 × 5m = 30m)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2013,
  code: '04234011/T&T SEA 2013',
  title: 'T&T SEA 2013 Mathematics',
  durationMinutes: 75,
  startPageNum: 3,
  questions: [
    // ========================== SECTION I (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['Nine hundred and five thousand, and twelve', 905012],
        ['Four hundred and two thousand, and nineteen', 402019],
        ['Seven hundred and eight thousand, and fifteen', 708015],
        ['Six hundred and three thousand, and twenty-four', 603024],
        ['Two hundred and nine thousand, and eleven', 209011],
        ['Eight hundred and one thousand, and thirty-six', 801036],
        ['Five hundred and four thousand, and eighteen', 504018],
        ['Three hundred and seven thousand, and forty-two', 307042],
        ['One hundred and six thousand, and fifty-nine', 106059],
        ['Nine hundred and twenty thousand, and seven', 920007],
        ['Four hundred and fifty thousand, and eight', 450008],
        ['Seven hundred and twelve thousand, and five', 712005],
        ['Six hundred and eighty thousand, and fourteen', 680014],
        ['Three hundred and four thousand, and sixty-one', 304061],
        ['Eight hundred and six thousand, and twenty-nine', 806029],
        ['Five hundred and nine thousand, and thirty-three', 509033],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US');
        return {
          promptHtml: `<p class="q-text">Write in figures:</p>
            <p class="q-text" style="margin-left:16px;">${words}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> (${ans}) — Keep zero placeholders in any empty place-value columns.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [1509, 846], [1407, 654], [1608, 745], [1305, 562],
        [1704, 839], [1206, 478], [1803, 947], [1502, 685],
        [2408, 753], [2105, 648], [1906, 879], [1403, 567],
        [1604, 829], [2307, 864], [1702, 936], [1309, 754],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">SUBTRACT:</p>
            <div style="font-family:'Times New Roman',serif;font-size:17px;width:110px;margin:6px 0 8px 36px;text-align:right;line-height:1.35;">
              <div>${a}</div>
              <div style="border-bottom:1.4px solid #111;padding-bottom:2px;">&minus; &nbsp;${b}</div>
              <div style="border-bottom:1.4px solid #111;height:20px;"></div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [91, 47],
      variants: [
        [25], [50], [75], [20], [40], [60], [80], [10],
        [30], [70], [90], [5], [15], [35], [45], [65],
      ],
      render([pct]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const g = gcd(pct, 100);
        const n = pct / g, d = 100 / g;
        return {
          promptHtml: `<p class="q-text">Express ${pct}% as a fraction in its LOWEST terms.</p>`,
          diagramHtml: '',
          answer: [`${n}/${d}`, new RegExp(`^${n}\\s*/\\s*${d}$`)],
          solutionHtml: `<b>Answer: ${n}/${d}</b> — ${pct}% = ${pct}/100 = <b>${n}/${d}</b> (dividing numerator and denominator by ${g}).`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number', unit: 'squares',
      syllabusObj: [44, 45],
      variants: [
        [2, 5, 2, 5], [3, 5, 2, 5], [1, 4, 2, 4], [3, 4, 2, 4],
        [2, 3, 2, 6], [1, 3, 3, 4], [3, 4, 3, 4], [2, 5, 3, 5],
        [1, 2, 2, 5], [5, 6, 2, 6], [1, 4, 3, 4], [4, 5, 2, 5],
        [1, 3, 2, 6], [3, 5, 3, 5], [5, 8, 2, 8], [3, 8, 2, 8],
      ],
      render([num, den, rows, cols], S) {
        const total = rows * cols;
        const shaded = (total * num) / den;
        return {
          promptHtml: `<p class="q-text">Shade ${S.frac(num, den)} of the shape below. How many small squares must be shaded?</p>`,
          diagramHtml: S.fractionGrid(rows, cols, 0),
          answer: shaded,
          solutionHtml: `<b>Answer: ${shaded} squares</b> — Total squares = ${rows} &times; ${cols} = ${total}. ${num}/${den} of ${total} = <b>${shaded} squares</b>.<div style="margin-top:6px;">${S.fractionGrid(rows, cols, shaded)}</div>`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [83, 84],
      variants: [
        [6.03, 0.04], [4.02, 0.03], [5.04, 0.02], [3.05, 0.06],
        [7.02, 0.04], [8.03, 0.02], [2.06, 0.05], [9.01, 0.03],
        [4.05, 0.04], [6.02, 0.05], [3.04, 0.07], [5.03, 0.06],
        [7.04, 0.03], [8.02, 0.04], [4.06, 0.05], [9.02, 0.03],
      ],
      render([a, b]) {
        const ans = Number((a * b).toFixed(4));
        const ansStr = (a * b).toFixed(4);
        const ai = Math.round(a * 100), bi = Math.round(b * 100);
        return {
          promptHtml: `<p class="q-text">MULTIPLY:</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${a.toFixed(2)} &times; ${b.toFixed(2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ansStr}</b> — ${ai} &times; ${bi} = ${ai * bi}; place 4 decimal places to get <b>${ansStr}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10],
      variants: [
        [263], [438], [571], [849], [652], [319], [784], [925],
        [147], [368], [624], [485], [739], [856], [241], [592],
      ],
      render([n]) {
        const ans = Math.round(n / 100) * 100;
        const tens = Math.floor((n % 100) / 10);
        return {
          promptHtml: `<p class="q-text">Write the number ${n} to the NEAREST hundred.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The tens digit is ${tens} (${tens >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), so ${n} rounds to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [36, 38],
      variants: [
        [1, 2, 3, 3, 2], [1, 2, 3, 5, 2], [1, 1, 3, 2, 2], [1, 2, 5, 2, 2],
        [1, 1, 4, 3, 2], [2, 1, 5, 2, 2], [1, 3, 5, 4, 2], [1, 1, 2, 3, 2],
        [1, 2, 3, 4, 2], [2, 1, 7, 2, 2], [1, 2, 5, 3, 2], [1, 3, 5, 5, 2],
        [2, 2, 5, 4, 2], [1, 1, 5, 4, 2], [1, 2, 2, 3, 2], [2, 1, 5, 4, 2],
      ],
      render([n0, dn, d0, dd, missIdx], S) {
        const terms = [0, 1, 2, 3].map((i) => [n0 + i * dn, d0 + i * dd]);
        const [ansN, ansD] = terms[missIdx];
        const seqHtml = terms.map(([n, d], i) =>
          i === missIdx
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:48px;border:1.4px solid #111;vertical-align:middle;margin:0 4px;">&mdash;</span>`
            : S.frac(n, d)
        ).join(' , &nbsp; ');
        return {
          promptHtml: `<p class="q-text">Complete the sequence below by filling in the missing fraction in the box.</p>
            <div style="margin:10px 0 6px 18px;font-size:17px;">${seqHtml}</div>`,
          diagramHtml: '',
          answer: [`${ansN}/${ansD}`, new RegExp(`^${ansN}\\s*/\\s*${ansD}$`)],
          solutionHtml: `<b>Answer: ${ansN}/${ansD}</b> — Numerators increase by ${dn} and denominators increase by ${dd}, giving <b>${ansN}/${ansD}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        ['netball', 16, 3, 1], ['football', 20, 4, 2], ['cricket', 25, 3, 2], ['volleyball', 10, 2, 1],
        ['basketball', 20, 5, 3], ['hockey', 25, 6, 4], ['netball', 16, 6, 2], ['football', 40, 8, 2],
        ['cricket', 20, 3, 1], ['netball', 25, 5, 5], ['football', 16, 2, 2], ['basketball', 50, 12, 3],
        ['hockey', 20, 7, 2], ['volleyball', 25, 7, 3], ['cricket', 40, 6, 4], ['netball', 20, 6, 1],
      ],
      render([sport, tot, lost, drew]) {
        const won = tot - lost - drew;
        const pct = Math.round((won / tot) * 100);
        return {
          promptHtml: `<p class="q-text">A ${sport} team played ${tot} games. The team lost ${lost} games, drew ${drew} and won the others. What percentage of games did they win?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Games won = ${tot} &minus; (${lost} + ${drew}) = ${won}. Percentage won = (${won} / ${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [14, 73],
      variants: [
        ['Amy', [25, 10, 25, 5, 10, 10, 25, 5]],
        ['Devon', [25, 25, 10, 5, 25, 10, 5, 25]],
        ['Nisha', [25, 10, 10, 25, 5, 5, 10, 5]],
        ['Tariq', [25, 25, 25, 10, 10, 25, 5, 10]],
        ['Keisha', [10, 25, 10, 5, 25, 5, 10, 10]],
        ['Ryan', [25, 25, 5, 25, 10, 25, 25, 5]],
        ['Priya', [10, 10, 25, 10, 5, 25, 5, 10]],
        ['Marcus', [25, 10, 25, 25, 10, 5, 25, 25]],
        ['Sasha', [5, 25, 10, 5, 10, 25, 5, 5]],
        ['Liam', [25, 25, 10, 10, 25, 10, 25, 10]],
        ['Zara', [10, 25, 5, 10, 5, 25, 25, 10]],
        ['Joel', [25, 5, 25, 25, 5, 10, 10, 25]],
        ['Anika', [25, 10, 5, 10, 10, 5, 25, 10]],
        ['Caleb', [25, 25, 25, 5, 25, 10, 25, 25]],
        ['Maya', [10, 5, 25, 10, 25, 5, 5, 25]],
        ['Andre', [25, 25, 10, 25, 10, 10, 5, 25]],
      ],
      render([name, coins]) {
        const cents = coins.reduce((a, b) => a + b, 0);
        const dollars = Number((cents / 100).toFixed(2));
        const pos = [
          [66, 44], [150, 42], [234, 44],
          [108, 96], [192, 96],
          [66, 148], [150, 148], [234, 148],
        ];
        const rad = (c) => (c === 25 ? 27 : c === 10 ? 22 : 24);
        const circles = coins.map((c, i) => {
          const [cx, cy] = pos[i];
          const r = rad(c);
          return `<g transform="translate(${cx},${cy})">
            <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="0" y="-2" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${c}</text>
            <text x="0" y="12" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" font-weight="700">cents</text>
          </g>`;
        }).join('');
        const svg = `<svg viewBox="0 0 300 192" width="280" height="180" aria-label="Coins diagram">
          <rect x="12" y="6" width="276" height="180" rx="14" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${circles}
        </svg>`;
        const c25 = coins.filter((c) => c === 25).length;
        const c10 = coins.filter((c) => c === 10).length;
        const c5 = coins.filter((c) => c === 5).length;
        return {
          promptHtml: `<p class="q-text">${name} has the coins shown in the diagram below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">What is the TOTAL value of all the coins?</p>`,
          answer: dollars,
          solutionHtml: `<b>Answer: $${dollars.toFixed(2)}</b> — (${c25} &times; 25&cent;) + (${c10} &times; 10&cent;) + (${c5} &times; 5&cent;) = ${c25 * 25} + ${c10 * 10} + ${c5 * 5} = ${cents} cents = <b>$${dollars.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134, 135],
      variants: [
        [5.08], [3.05], [7.24], [2.09], [6.15], [4.03], [8.52], [1.07],
        [9.04], [3.62], [5.45], [2.06], [7.03], [4.85], [6.09], [8.14],
      ],
      render([km]) {
        const m = Math.round(km * 1000);
        return {
          promptHtml: `<p class="q-text" style="font-size:16px;">${km.toFixed(2)} kilometres = ____________ metres</p>`,
          diagramHtml: '',
          answer: m,
          solutionHtml: `<b>Answer: ${m} metres</b> — 1 km = 1000 m, so ${km.toFixed(2)} &times; 1000 = <b>${m} m</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text', unit: 'a.m.',
      syllabusObj: [171, 175],
      variants: [
        ['Allan', 3, 'three', 10, 15, 15], ['Brian', 4, 'four', 9, 20, 10],
        ['Carla', 3, 'three', 8, 30, 15], ['Dinesh', 5, 'five', 9, 10, 12],
        ['Elena', 4, 'four', 7, 45, 15], ['Farah', 3, 'three', 10, 0, 20],
        ['Gavin', 6, 'six', 8, 15, 10], ['Hannah', 4, 'four', 9, 30, 15],
        ['Isaac', 5, 'five', 7, 25, 15], ['Jada', 3, 'three', 10, 25, 15],
        ['Kiran', 4, 'four', 8, 10, 20], ['Leah', 5, 'five', 9, 5, 15],
        ['Malik', 3, 'three', 7, 40, 20], ['Nadia', 6, 'six', 8, 20, 15],
        ['Omar', 4, 'four', 10, 5, 15], ['Paula', 5, 'five', 8, 45, 12],
      ],
      render([name, laps, lapsW, sh, sm, lapM]) {
        const totMin = laps * lapM;
        const endTot = sh * 60 + sm + totMin;
        const eh = Math.floor(endTot / 60), em = endTot % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        const ans = fmt(eh, em);
        const accepted = [ans, `${ans} a.m.`, `${ans} am`, `${eh}.${String(em).padStart(2, '0')}`];
        if (em === 0) accepted.push(`${eh}`, `${eh} a.m.`, `${eh} am`);
        return {
          promptHtml: `<p class="q-text">${name} sets out to run ${lapsW} laps without stopping. Starting at ${fmt(sh, sm)} a.m., each lap takes ${lapM} minutes. At what time does ${name} finish?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${ans} a.m.</b> — Total running time = ${laps} &times; ${lapM} = ${totMin} minutes. ${fmt(sh, sm)} a.m. + ${totMin} minutes = <b>${ans} a.m.</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [164, 168],
      variants: [
        ['flour', 4.1, 'corn meal', 3985], ['rice', 3.2, 'sugar', 2875],
        ['sugar', 5.4, 'flour', 4950], ['oats', 2.5, 'cereal', 2180],
        ['potatoes', 6.2, 'onions', 5740], ['flour', 3.5, 'rice', 3165],
        ['beans', 4.3, 'peas', 3890], ['corn meal', 2.8, 'salt', 2455],
        ['rice', 5.1, 'lentils', 4625], ['sugar', 3.6, 'cocoa', 3240],
        ['flour', 4.5, 'oats', 4125], ['apples', 2.4, 'oranges', 1975],
        ['potatoes', 5.2, 'carrots', 4860], ['rice', 3.8, 'flour', 3495],
        ['sugar', 4.4, 'corn meal', 3965], ['beans', 2.7, 'rice', 2380],
      ],
      render([i1, kg1, i2, g2]) {
        const g1 = Math.round(kg1 * 1000);
        const diff = Math.abs(g1 - g2);
        return {
          promptHtml: `<p class="q-text">A bag of ${i1} weighs ${kg1} kg and a bag of ${i2} weighs ${g2} g. By how much is one bag heavier than the other?</p>`,
          diagramHtml: '',
          answer: diff,
          solutionHtml: `<b>Answer: ${diff} g</b> — ${kg1} kg = ${g1} g. Difference = ${g1} g &minus; ${g2} g = <b>${diff} g</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'pieces',
      syllabusObj: [134, 136],
      variants: [
        ['string', 25, 2], ['ribbon', 20, 3], ['rope', 50, 4], ['wire', 40, 2],
        ['string', 25, 3], ['ribbon', 15, 3], ['tape', 30, 3], ['wire', 20, 5],
        ['string', 50, 3.5], ['ribbon', 25, 4.5], ['rope', 40, 3.2], ['wire', 10, 1.8],
        ['string', 30, 4.5], ['ribbon', 25, 5], ['tape', 20, 4.2], ['wire', 50, 6],
      ],
      render([item, pieceCm, totalM]) {
        const totalCm = Math.round(totalM * 100);
        const ans = totalCm / pieceCm;
        return {
          promptHtml: `<p class="q-text">How many pieces of ${item} ${pieceCm} cm long can be cut from a piece of ${item} of length ${totalM} m?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pieces</b> — ${totalM} m = ${totalCm} cm. ${totalCm} &divide; ${pieceCm} = <b>${ans} pieces</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [170, 171],
      variants: [
        [2, 5, 25, 'slow'], [4, 3, 20, 'slow'], [7, 8, 15, 'slow'], [1, 4, 30, 'slow'],
        [9, 2, 25, 'slow'], [5, 7, 20, 'slow'], [3, 9, 25, 'slow'], [10, 6, 35, 'slow'],
        [6, 10, 20, 'fast'], [8, 11, 25, 'fast'], [11, 9, 15, 'fast'], [2, 8, 30, 'fast'],
        [4, 7, 25, 'fast'], [7, 3, 20, 'fast'], [9, 12, 15, 'fast'], [5, 10, 35, 'slow'],
      ],
      render([hr, startNum, diffMin, mode], S) {
        const shownMin = (startNum % 12) * 5;
        const steps = diffMin / 5;
        const raw = mode === 'slow' ? startNum + steps : startNum - steps;
        const ans = ((raw - 1) % 12 + 12) % 12 + 1;
        return {
          promptHtml: `<p class="q-text">The clock shown below is ${diffMin} minutes ${mode}.</p>`,
          diagramHtml: `${S.analogClock(hr, shownMin)}<p class="q-text" style="margin-top:8px;">To which number should the longer hand point to show the correct time?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The longer (minute) hand points to ${startNum}. Being ${diffMin} minutes ${mode} means moving ${steps} numbers ${mode === 'slow' ? 'clockwise (+' + steps + ')' : 'anti-clockwise (&minus;' + steps + ')'}, landing on <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'plums',
      syllabusObj: [25, 88],
      variants: [
        ['Maya', 2, 3, 3, 2, 4, 10], ['Sita', 2, 4, 3, 2, 4, 20],
        ['Asha', 3, 4, 4, 3, 6, 20], ['Tanya', 2, 5, 3, 2, 4, 20],
        ['Rani', 2, 3, 5, 2, 6, 15], ['Zoe', 3, 5, 4, 2, 6, 20],
        ['Kera', 2, 4, 5, 3, 4, 20], ['Nora', 4, 5, 3, 2, 8, 20],
        ['Lina', 2, 3, 4, 3, 6, 15], ['Dina', 3, 4, 5, 2, 9, 20],
        ['Gina', 2, 6, 3, 2, 4, 20], ['Sara', 2, 3, 6, 4, 4, 14],
        ['Veda', 3, 5, 2, 3, 6, 19], ['Tessa', 2, 4, 4, 2, 6, 20],
        ['Mina', 4, 6, 3, 2, 8, 20], ['Cora', 2, 3, 5, 4, 4, 18],
      ],
      render([name, aB, aP, pB, pP, aBought, bill]) {
        const aCost = (aBought / aB) * aP;
        const rem = bill - aCost;
        const plums = (rem / pP) * pB;
        const appleIcon = (x) => `<g transform="translate(${x},16)">
          <path d="M18 10 C10 6 4 14 6 26 C8 38 14 42 18 39 C22 42 28 38 30 26 C32 14 26 6 18 10 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <path d="M18 10 Q19 3 23 2" fill="none" stroke="#111" stroke-width="1.3"/>
        </g>`;
        const plumIcon = (x) => `<g transform="translate(${x},22)">
          <ellipse cx="16" cy="20" rx="14" ry="13" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <line x1="16" y1="7" x2="17" y2="1" stroke="#111" stroke-width="1.3"/>
        </g>`;
        const aIcons = Array.from({ length: aB }, (_, i) => appleIcon(10 + i * 36)).join('');
        const pStart = 32 + aB * 36;
        const pIcons = Array.from({ length: pB }, (_, i) => plumIcon(pStart + i * 34)).join('');
        const svgW = pStart + pB * 34 + 16;
        const aMid = 10 + (aB * 36) / 2;
        const pMid = pStart + (pB * 34) / 2;
        const svg = `<svg viewBox="0 0 ${svgW} 88" width="${Math.min(360, svgW)}" height="86" aria-label="Apples and plums prices">
          ${aIcons}${pIcons}
          <text x="${aMid}" y="70" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">Apples</text>
          <text x="${aMid}" y="84" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${aB} for $${aP}.00</text>
          <text x="${pMid}" y="70" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">Plums</text>
          <text x="${pMid}" y="84" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${pB} for $${pP}.00</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} buys some of the apples and plums advertised below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">She buys ${aBought} apples and pays with a $${bill} bill. How many plums can she buy with the remainder of the money?</p>`,
          answer: plums,
          solutionHtml: `<b>Answer: ${plums} plums</b> — Cost of ${aBought} apples = (${aBought} &divide; ${aB}) &times; $${aP} = $${aCost}. Remainder = $${bill} &minus; $${aCost} = $${rem}. Plums bought = ($${rem} &divide; $${pP}) &times; ${pB} = <b>${plums} plums</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ['pyramid', ['cube', 'tri_prism', 'pyramid']],
        ['cube', ['pyramid', 'cube', 'cylinder']],
        ['triangular prism', ['tri_prism', 'cone', 'cube']],
        ['cylinder', ['cone', 'pyramid', 'cylinder']],
        ['cone', ['cube', 'cone', 'tri_prism']],
        ['pyramid', ['pyramid', 'cylinder', 'cube']],
        ['cuboid', ['tri_prism', 'cuboid', 'pyramid']],
        ['cylinder', ['cylinder', 'cube', 'cone']],
        ['triangular prism', ['cube', 'pyramid', 'tri_prism']],
        ['cone', ['cone', 'cylinder', 'cuboid']],
        ['cube', ['tri_prism', 'cylinder', 'cube']],
        ['pyramid', ['cuboid', 'pyramid', 'cone']],
        ['cuboid', ['cuboid', 'cone', 'pyramid']],
        ['triangular prism', ['cylinder', 'tri_prism', 'cone']],
        ['cone', ['pyramid', 'cuboid', 'cone']],
        ['cylinder', ['cuboid', 'cylinder', 'tri_prism']],
      ],
      render([target, list]) {
        const keyMap = { cube: 'cube', tri_prism: 'triangular prism', pyramid: 'pyramid', cylinder: 'cylinder', cone: 'cone', cuboid: 'cuboid' };
        const labels = ['A', 'B', 'C'];
        const ansIdx = list.findIndex((k) => keyMap[k] === target);
        const ans = labels[ansIdx];
        const drawSolid = (k) => {
          if (k === 'cube') {
            return `<polygon points="24,62 64,74 104,62 64,50" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <rect x="24" y="22" width="0" height="0"/>
              <polygon points="24,22 64,10 104,22 104,62 64,74 24,62" fill="none" stroke="#111" stroke-width="1.3"/>
              <line x1="24" y1="22" x2="64" y2="34" stroke="#111" stroke-width="1.3"/>
              <line x1="104" y1="22" x2="64" y2="34" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="34" x2="64" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="64" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'cuboid') {
            return `<polygon points="14,62 84,74 114,60 44,48" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <polygon points="14,28 44,14 114,26 114,60 84,74 14,62" fill="none" stroke="#111" stroke-width="1.3"/>
              <line x1="14" y1="28" x2="84" y2="40" stroke="#111" stroke-width="1.3"/>
              <line x1="114" y1="26" x2="84" y2="40" stroke="#111" stroke-width="1.3"/>
              <line x1="84" y1="40" x2="84" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="14" x2="44" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'tri_prism') {
            return `<polygon points="12,60 58,74 116,62 72,48" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <line x1="12" y1="60" x2="40" y2="26" stroke="#111" stroke-width="1.3"/>
              <line x1="58" y1="74" x2="40" y2="26" stroke="#111" stroke-width="1.3"/>
              <line x1="40" y1="26" x2="96" y2="16" stroke="#111" stroke-width="1.3"/>
              <line x1="116" y1="62" x2="96" y2="16" stroke="#111" stroke-width="1.3"/>
              <line x1="72" y1="48" x2="96" y2="16" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'pyramid') {
            return `<polygon points="24,62 66,76 106,58 64,46" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <line x1="64" y1="10" x2="24" y2="62" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="66" y2="76" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="106" y2="58" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="64" y2="46" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'cylinder') {
            return `<ellipse cx="64" cy="64" rx="34" ry="11" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
              <line x1="30" y1="22" x2="30" y2="64" stroke="#111" stroke-width="1.3"/>
              <line x1="98" y1="22" x2="98" y2="64" stroke="#111" stroke-width="1.3"/>
              <ellipse cx="64" cy="22" rx="34" ry="11" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          }
          return `<ellipse cx="64" cy="64" rx="34" ry="11" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
            <line x1="64" y1="10" x2="30" y2="64" stroke="#111" stroke-width="1.3"/>
            <line x1="64" y1="10" x2="98" y2="64" stroke="#111" stroke-width="1.3"/>`;
        };
        const svg = `<svg viewBox="0 0 420 105" width="390" height="98" aria-label="Three solids A, B, C">
          ${list.map((k, i) => `<g transform="translate(${i * 140}, 4)">${drawSolid(k)}<text x="64" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="14.5" font-weight="700">${labels[i]}</text></g>`).join('')}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Identify the <b>${target}</b> from the set of solids below (write A, B, or C).</p>`,
          diagramHtml: svg,
          answer: [ans, ans.toLowerCase()],
          solutionHtml: `<b>Answer: ${ans}</b> — Solid <b>${ans}</b> is the ${target} (A = ${keyMap[list[0]]}, B = ${keyMap[list[1]]}, C = ${keyMap[list[2]]}).`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [127, 128],
      variants: [
        [36], [28], [42], [55], [32], [48], [25], [64],
        [38], [52], [22], [61], [44], [35], [58], [29],
      ],
      render([a]) {
        const p = 90 - a;
        const cx = 140, cy = 128, r = 98;
        const rad = ((90 - a) * Math.PI) / 180;
        const rx = cx + r * Math.cos(rad), ry = cy - r * Math.sin(rad);
        const midA = ((90 - a / 2) * Math.PI) / 180;
        const midP = (((90 - a) / 2) * Math.PI) / 180;
        const svg = `<svg viewBox="0 0 280 145" width="265" height="138" aria-label="Angles on a straight line">
          <line x1="22" y1="${cy}" x2="258" y2="${cy}" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r}" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.5"/>
          <rect x="${cx - 12}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="${(cx + 36 * Math.cos(midA)).toFixed(1)}" y="${(cy - 36 * Math.sin(midA)).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${a}&deg;</text>
          <text x="${(cx + 42 * Math.cos(midP)).toFixed(1)}" y="${(cy - 42 * Math.sin(midP) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">p&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows three angles.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">Calculate the value of <i>p</i>.</p>`,
          answer: p,
          solutionHtml: `<b>Answer: ${p} degrees</b> — Angles on a straight line sum to 180&deg;. Since the left angle is 90&deg;, <i>p</i> = 90&deg; &minus; ${a}&deg; = <b>${p}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [101, 150],
      variants: [
        [10, 4, 2], [12, 5, 3], [8, 5, 2], [9, 4, 3],
        [11, 6, 2], [14, 5, 3], [7, 4, 2], [15, 6, 4],
        [10, 6, 3], [12, 4, 2], [9, 5, 3], [8, 6, 2],
        [13, 4, 3], [11, 5, 2], [16, 4, 3], [10, 7, 2],
      ],
      render([L, W, H]) {
        const ans = L * W;
        const svg = `<svg viewBox="0 0 320 205" width="300" height="192" aria-label="Net of cuboid">
          <defs>
            <pattern id="hatch18" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#555" stroke-width="1.2"/>
            </pattern>
            <marker id="arr18s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="arr18e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <rect x="64" y="12" width="28" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="12" width="136" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="62" width="136" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="90" width="136" height="50" fill="url(#hatch18)" stroke="#111" stroke-width="1.3"/>
          <rect x="228" y="90" width="28" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="140" width="136" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="150" y="106" width="20" height="18" fill="#fff"/>
          <text x="160" y="120" text-anchor="middle" font-family="Times New Roman,serif" font-size="15" font-style="italic" font-weight="700">Z</text>
          <line x1="238" y1="14" x2="238" y2="60" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="246" y="42" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${W} cm</text>
          <line x1="82" y1="142" x2="82" y2="166" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="74" y="159" text-anchor="end" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${H} cm</text>
          <line x1="94" y1="178" x2="226" y2="178" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="160" y="196" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${L} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the net of a cuboid.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">What is the area of the shaded face, <i>Z</i>?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Shaded face <i>Z</i> is opposite the top ${L} cm &times; ${W} cm face, so its dimensions are ${L} cm by ${W} cm. Area = ${L} &times; ${W} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        ['Adam', [9, 11, 17, 28, 15]], ['Devon', [12, 18, 14, 21, 10]],
        ['Kieran', [8, 16, 22, 19, 25]], ['Ravi', [15, 23, 19, 27, 16]],
        ['Nathan', [10, 14, 26, 18, 22]], ['Justin', [13, 21, 17, 29, 15]],
        ['Aiden', [7, 19, 24, 15, 20]], ['Shane', [16, 24, 18, 32, 20]],
        ['Darius', [11, 15, 23, 19, 12]], ['Kyle', [14, 26, 20, 28, 17]],
        ['Suresh', [6, 18, 14, 25, 12]], ['Trevor', [19, 22, 16, 30, 18]],
        ['Liam', [12, 16, 21, 27, 19]], ['Brent', [9, 17, 25, 21, 13]],
        ['Colin', [15, 20, 28, 24, 18]], ['Omari', [11, 19, 16, 26, 23]],
      ],
      render([name, sc]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const sum = sc.reduce((a, b) => a + b, 0);
        const mean = sum / 5;
        return {
          promptHtml: `<p class="q-text">The table below shows ${name}'s cricket scores for five days in a week.</p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Days of the Week</th><th>Cricket Scores</th></tr>
              ${days.map((d, i) => `<tr><td style="text-align:left;padding-left:12px;">${d}</td><td>${sc[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text" style="margin-top:8px;">Calculate his mean score for that week.</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Total = ${sc.join(' + ')} = ${sum}. Mean = ${sum} &divide; 5 = <b>${mean}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'goals',
      syllabusObj: [179, 180],
      variants: [
        [4, [3, 3.5, 2.5], 42], [4, [2.5, 3, 2], 40], [4, [3, 2, 3.5], 44], [4, [2, 3.5, 3], 42],
        [6, [2, 2.5, 3], 54], [6, [3, 2, 1.5], 48], [6, [2.5, 3, 2], 57], [4, [4, 2.5, 2], 44],
        [8, [2, 2.5, 1.5], 60], [8, [3, 1.5, 2], 64], [4, [3.5, 2, 2.5], 42], [6, [2, 3, 2.5], 51],
        [4, [2.5, 2.5, 3], 38], [4, [3, 3, 2.5], 46], [6, [3, 2.5, 2], 60], [8, [2.5, 2, 2], 68],
      ],
      render([unit, [aI, bI, dI], total]) {
        const half = unit / 2;
        const sumABD = (aI + bI + dI) * unit;
        const cGoals = total - sumABD;
        const cFull = Math.floor(cGoals / unit);
        const cHalf = (cGoals % unit) > 0 ? 1 : 0;
        const drawBall = (x, cy, isHalf) => isHalf
          ? `<path d="M${x} ${cy - 11} A11 11 0 0 1 ${x} ${cy + 11} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>`
          : `<g><circle cx="${x}" cy="${cy}" r="11" fill="#fff" stroke="#111" stroke-width="1.3"/><line x1="${x}" y1="${cy - 11}" x2="${x}" y2="${cy + 11}" stroke="#111" stroke-width="1.1"/></g>`;
        const drawRowIcons = (cnt, cy) => {
          const full = Math.floor(cnt), hasH = cnt - full >= 0.4;
          let out = '';
          for (let i = 0; i < full; i++) out += drawBall(116 + i * 32, cy, false);
          if (hasH) out += drawBall(108 + full * 32, cy, true);
          return out;
        };
        const rows = [['A', aI], ['B', bI], ['C', null], ['D', dI]];
        const svg = `<svg viewBox="0 0 380 176" width="360" height="166" aria-label="Football goals pictograph">
          <rect x="8" y="8" width="76" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <rect x="84" y="8" width="190" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="46" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">Games</text>
          <text x="179" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">Goals Scored</text>
          ${rows.map(([lbl, cnt], r) => {
            const y = 38 + r * 32, cy = y + 16;
            return `<rect x="8" y="${y}" width="76" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <rect x="84" y="${y}" width="190" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <text x="46" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-weight="700">${lbl}</text>
              ${cnt !== null ? drawRowIcons(cnt, cy) : ''}`;
          }).join('')}
          ${drawBall(300, 56, false)}<text x="320" y="61" font-family="Times New Roman,serif" font-size="13" font-weight="700">${unit} goals</text>
          ${drawBall(296, 94, true)}<text x="320" y="99" font-family="Times New Roman,serif" font-size="13" font-weight="700">${half} goals</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of goals that a team scored in football games.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">The team scored a total of ${total} goals. How many goals were scored in Game C (to complete the table)?</p>`,
          answer: cGoals,
          solutionHtml: `<b>Answer: ${cGoals} goals</b> (draw ${cFull} whole symbol${cFull === 1 ? '' : 's'}${cHalf ? ' and 1 half symbol' : ''}) — A = ${aI * unit}, B = ${bI * unit}, D = ${dI * unit} (sum = ${sumABD}). Game C = ${total} &minus; ${sumABD} = <b>${cGoals} goals</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        ['Ian', 2, 'doubles', 'adds', 6, 24], ['Kevon', 2, 'doubles', 'adds', 8, 30],
        ['Rhea', 3, 'triples', 'adds', 5, 29], ['Lina', 2, 'doubles', 'subtracts', 7, 19],
        ['Nikhil', 3, 'triples', 'adds', 9, 42], ['Shania', 2, 'doubles', 'adds', 11, 35],
        ['Devon', 3, 'triples', 'subtracts', 6, 27], ['Amara', 2, 'doubles', 'subtracts', 5, 23],
        ['Tariq', 4, 'quadruples', 'adds', 4, 36], ['Sasha', 2, 'doubles', 'adds', 14, 48],
        ['Joel', 3, 'triples', 'adds', 7, 46], ['Priya', 2, 'doubles', 'subtracts', 9, 25],
        ['Marcus', 3, 'triples', 'subtracts', 8, 31], ['Zara', 2, 'doubles', 'adds', 15, 43],
        ['Aiden', 4, 'quadruples', 'subtracts', 7, 29], ['Keisha', 3, 'triples', 'adds', 12, 57],
      ],
      render([name, mult, mWord, op, val, res]) {
        const step = op === 'adds' ? res - val : res + val;
        const ans = step / mult;
        return {
          promptHtml: `<p class="q-text">${name} ${mWord} a certain number and then ${op} ${val}. The result is ${res}. What is the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: ${res} ${op === 'adds' ? '&minus;' : '+'} ${val} = ${step}; then ${step} &divide; ${mult} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'points',
      syllabusObj: [89, 94],
      variants: [
        ['Susan', 20, 10], ['Meera', 40, 15], ['Darius', 50, 20], ['Tessa', 60, 25],
        ['Amina', 30, 10], ['Jordan', 80, 15], ['Nadia', 40, 25], ['Caleb', 50, 12],
        ['Priya', 60, 20], ['Liam', 80, 25], ['Kera', 25, 20], ['Shane', 70, 10],
        ['Zara', 90, 20], ['Devon', 40, 30], ['Maya', 50, 16], ['Andre', 80, 35],
      ],
      render([name, pts, pct]) {
        const lost = (pts * pct) / 100;
        const left = pts - lost;
        return {
          promptHtml: `<p class="q-text">${name} had gained ${pts} points for being neat and tidy. On Friday, ${name} lost ${pct}% of these points for untidy work. How many points were left?</p>`,
          diagramHtml: '',
          answer: left,
          solutionHtml: `<b>Answer: ${left} points</b> — Points lost = ${pct}% of ${pts} = ${lost}. Points left = ${pts} &minus; ${lost} = <b>${left} points</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [31],
      variants: [
        ['Jack', 20, 5, 2, 3], ['Ravi', 25, 6, 2, 4], ['Devon', 30, 7, 3, 4], ['Liam', 24, 5, 1, 3],
        ['Sam', 28, 6, 3, 5], ['Omar', 32, 8, 3, 4], ['Kyle', 22, 4, 1, 4], ['Joel', 35, 7, 2, 5],
        ['Neil', 26, 6, 2, 3], ['Adam', 30, 5, 2, 5], ['Paul', 25, 7, 4, 4], ['Eric', 40, 9, 4, 5],
        ['Ryan', 28, 6, 1, 4], ['Sean', 34, 8, 2, 4], ['Mark', 27, 5, 2, 4], ['Carl', 36, 7, 3, 6],
      ],
      render([name, h, up, down, times]) {
        const net = up - down;
        const ans = net * times;
        return {
          promptHtml: `<p class="q-text">${name} tried to climb ${h} m up a coconut tree. For every ${up} m he climbed, he fell back ${down} m. How far up the tree would he have reached after falling ${times} times?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Net height gained per climb-and-fall = ${up} &minus; ${down} = ${net} m. After falling ${times} times: ${times} &times; ${net} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'mixed_number', unit: 'm',
      syllabusObj: [57, 68],
      variants: [
        ['Dad', 4, 3, 5, 3, 1, 2], ['Mum', 5, 3, 4, 2, 1, 3], ['Uncle', 6, 2, 3, 4, 1, 4],
        ['Dad', 7, 4, 5, 5, 1, 2], ['Grandpa', 5, 5, 6, 3, 1, 4], ['Dad', 8, 3, 4, 6, 2, 5],
        ['Aunt', 6, 7, 8, 4, 1, 2], ['Dad', 9, 2, 3, 5, 1, 6], ['Mum', 5, 3, 5, 2, 1, 4],
        ['Uncle', 7, 5, 6, 4, 1, 3], ['Dad', 6, 4, 5, 2, 1, 2], ['Mum', 8, 7, 10, 5, 1, 4],
        ['Dad', 4, 5, 6, 2, 1, 2], ['Grandpa', 9, 3, 4, 6, 1, 5], ['Uncle', 5, 7, 8, 3, 1, 4],
        ['Dad', 7, 2, 3, 3, 1, 5],
      ],
      render([who, w1, n1, d1, w2, n2, d2], S) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const num = (w1 * d1 + n1) * d2 - (w2 * d2 + n2) * d1;
        const den = d1 * d2;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const rw = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${rw}` : `${rw} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">${who} had a piece of rope that was ${S.mixed(w1, n1, d1)} m long. ${who} cut ${S.mixed(w2, n2, d2)} m of it to make a swing. What is the length of the remaining piece of rope?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str} m</b> — ${w1} ${n1}/${d1} &minus; ${w2} ${n2}/${d2} = <b>${str} m</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'weeks',
      syllabusObj: [85, 86],
      variants: [
        ['Mr Singh', 0.24, 6], ['Mrs Khan', 0.15, 4.5], ['Mr Ram', 0.36, 7.2], ['Ms Ali', 0.32, 8],
        ['Mr Joseph', 0.25, 5.5], ['Mrs Persad', 0.18, 5.4], ['Mr Thomas', 0.28, 7], ['Ms Charles', 0.16, 4.8],
        ['Mr Maharaj', 0.22, 6.6], ['Mrs Baptiste', 0.35, 7], ['Mr Gomez', 0.12, 4.2], ['Ms James', 0.24, 8.4],
        ['Mr Lewis', 0.30, 7.5], ['Mrs Paul', 0.14, 4.2], ['Mr Peters', 0.45, 9], ['Ms Francis', 0.15, 6],
      ],
      render([name, rate, target]) {
        const wks = Math.round(target / rate);
        return {
          promptHtml: `<p class="q-text">${name} planted a tree. Each week, the tree grew by ${rate.toFixed(2)} m. How many weeks did the tree take to grow to ${target} m?</p>`,
          diagramHtml: '',
          answer: wks,
          solutionHtml: `<b>Answer: ${wks} weeks</b> — ${target} &divide; ${rate.toFixed(2)} = ${Math.round(target * 100)} &divide; ${Math.round(rate * 100)} = <b>${wks} weeks</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'oranges', label: '(a)(i) Oranges' },
        { key: 'guavas', label: '(a)(ii) Guavas' },
        { key: 'pct', label: '(b) % Apples', unit: '%' },
      ],
      syllabusObj: [19, 90],
      variants: [
        ['Jasmine', 32, 6, 2], ['Asha', 40, 8, 2], ['Nisha', 25, 5, 2], ['Tanya', 50, 10, 2],
        ['Priya', 20, 4, 2], ['Sasha', 40, 10, 2], ['Maya', 50, 12, 2], ['Zara', 25, 6, 2],
        ['Keisha', 40, 6, 3], ['Amara', 50, 8, 3], ['Rhea', 20, 5, 2], ['Lina', 32, 8, 2],
        ['Nadia', 40, 5, 3], ['Hannah', 25, 4, 3], ['Elena', 50, 15, 2], ['Carla', 20, 6, 2],
      ],
      render([name, tot, apples, mult]) {
        const oranges = apples * mult;
        const guavas = tot - apples - oranges;
        const pct = (apples / tot) * 100;
        const pctStr = Number.isInteger(pct) ? String(pct) : String(Number(pct.toFixed(2)));
        const multW = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">${name} went to the market and purchased ${tot} fruits consisting of ${apples} apples, some oranges and some guavas. She purchased ${multW} as many oranges as apples.</p>
            <p class="q-text">She recorded her purchases as shown in the table below.</p>
            <p class="q-text">(a) Complete the table. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Fruit</th><th>Number Purchased</th></tr>
              <tr><td>Apples</td><td>${apples}</td></tr>
              <tr><td>(i) Oranges</td><td>&nbsp;</td></tr>
              <tr><td>(ii) Guavas</td><td>&nbsp;</td></tr>
              <tr><td><b>Total</b></td><td><b>${tot}</b></td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(b) What percentage of the fruits purchased was apples? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { oranges, guavas, pct: { str: pctStr, dec: pct } },
          solutionHtml: `<b>Answer: (a)(i) ${oranges}, (a)(ii) ${guavas}, (b) ${pctStr}%</b> — Oranges = ${mult} &times; ${apples} = ${oranges}; Guavas = ${tot} &minus; (${apples} + ${oranges}) = ${guavas}. Percentage apples = (${apples}/${tot}) &times; 100% = <b>${pctStr}%</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Smallest 4-digit' },
        { key: 'b', label: '(b) Largest 4-digit EVEN' },
      ],
      syllabusObj: [6, 11],
      variants: [
        [3, 9, 8, 7], [5, 2, 9, 7], [4, 7, 1, 9], [6, 3, 8, 5],
        [2, 8, 5, 9], [7, 4, 3, 6], [9, 1, 6, 5], [8, 2, 7, 3],
        [4, 9, 2, 7], [5, 8, 1, 6], [3, 6, 9, 4], [7, 2, 5, 8],
        [1, 8, 9, 4], [6, 5, 2, 9], [3, 4, 7, 8], [9, 6, 1, 2],
      ],
      render(digits) {
        const asc = [...digits].sort((a, b) => a - b);
        const smallest = Number(asc.join(''));
        const evens = asc.filter((d) => d % 2 === 0);
        const lastEven = evens[0]; // smallest even digit in ones place maximizes the leading digits
        const rest = [...digits];
        rest.splice(rest.indexOf(lastEven), 1);
        rest.sort((a, b) => b - a);
        const largestEven = Number([...rest, lastEven].join(''));
        const cards = digits.map((d) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:30px;border:1.3px solid #111;margin-right:16px;font-weight:700;font-size:15.5px;">${d}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">Four digits are shown below.</p>
            <div style="margin:8px 0 10px 14px;">${cards}</div>
            <p class="q-text">Using EACH digit only ONCE, write the</p>
            <p class="q-text" style="margin-left:14px;">(a) SMALLEST four-digit number <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) LARGEST four-digit EVEN number. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: smallest, b: largestEven },
          solutionHtml: `<b>Answer: (a) ${smallest}, (b) ${largestEven}</b> — (a) Arrange ascending: <b>${smallest}</b>. (b) Place the smallest even digit (${lastEven}) in the ones place and arrange the remaining digits descending: <b>${largestEven}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [64, 67],
      variants: [
        [9, 3, 3, 5], [10, 2, 1, 2], [12, 3, 1, 5], [14, 3, 1, 2],
        [15, 2, 1, 2], [12, 2, 2, 5], [18, 4, 1, 2], [15, 3, 3, 4],
        [21, 3, 1, 2], [16, 2, 2, 3], [20, 3, 1, 3], [14, 2, 4, 5],
        [18, 3, 3, 5], [25, 4, 1, 6], [11, 2, 3, 4], [24, 3, 3, 5],
      ],
      render([prod, w, n, d], S) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const imp = w * d + n;
        const num = prod * d, den = imp;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const rw = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${rw}` : `${rw} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">The product of two numbers is ${prod}. One of them is ${S.mixed(w, n, d)}. What is the other number?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — ${prod} &divide; ${w} ${n}/${d} = ${prod} &divide; ${imp}/${d} = ${prod} &times; ${d}/${imp} = ${rn}/${rd} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [18, 88],
      variants: [
        ['Sam', 2, 65, 1, 1.25, 5], ['Ria', 3, 75, 1, 1.50, 5],
        ['Dev', 2, 85, 1, 1.75, 5], ['Mia', 4, 60, 1, 1.85, 5],
        ['Ben', 3, 95, 2, 1.40, 10], ['Ava', 2, 75, 2, 1.65, 10],
        ['Leo', 4, 80, 1, 2.15, 10], ['Zoe', 3, 85, 2, 1.55, 10],
        ['Max', 2, 90, 1, 1.45, 5], ['Tia', 5, 70, 1, 2.25, 10],
        ['Jay', 3, 65, 2, 1.35, 10], ['Kay', 2, 55, 1, 1.60, 5],
        ['Eli', 4, 75, 2, 1.80, 10], ['Fay', 3, 90, 1, 1.85, 10],
        ['Ian', 2, 80, 2, 1.45, 5], ['Pia', 4, 65, 1, 2.10, 10],
      ],
      render([name, ns, sc, nd, dd, note]) {
        const sCost = Number(((ns * sc) / 100).toFixed(2));
        const dCost = Number((nd * dd).toFixed(2));
        const spent = Number((sCost + dCost).toFixed(2));
        const change = Number((note - spent).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought ${ns} snacks at ${sc}&cent; each and ${nd} drink${nd > 1 ? 's' : ''} ${nd > 1 ? 'at' : 'for'} $${dd.toFixed(2)}${nd > 1 ? ' each' : ''}. What is ${name}'s change from a $${note} note?</p>`,
          diagramHtml: '',
          answer: change,
          solutionHtml: `<b>Answer: $${change.toFixed(2)}</b> — Snacks: ${ns} &times; $${(sc / 100).toFixed(2)} = $${sCost.toFixed(2)}. Drink${nd > 1 ? 's' : ''}: $${dCost.toFixed(2)}. Total = $${spent.toFixed(2)}. Change = $${note}.00 &minus; $${spent.toFixed(2)} = <b>$${change.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'ticks', label: '(a) Small 0.2 kg marks past whole kg' },
        { key: 'grams', label: '(b) Weight in grams', unit: 'g' },
      ],
      syllabusObj: [164, 165],
      variants: [
        ['pumpkin', 2.6], ['watermelon', 3.4], ['pawpaw', 1.8], ['squash', 2.2],
        ['melon', 1.4], ['pumpkin', 3.2], ['cassava', 2.8], ['yam', 3.6],
        ['cabbage', 1.6], ['breadfruit', 2.4], ['pineapple', 1.2], ['pumpkin', 3.8],
        ['mango bag', 0.8], ['papaya', 0.6], ['coconut', 0.4], ['dasheen', 0.2],
      ],
      render([item, kg]) {
        const whole = Math.floor(kg);
        const ticksPast = Math.round((kg - whole) * 5);
        const grams = Math.round(kg * 1000);
        const drawScale = (cx, withItem, pointerKg) => {
          const r = 46, cy = 84;
          let tks = '';
          for (let i = 0; i < 20; i++) {
            const ang = (i / 20) * 2 * Math.PI - Math.PI / 2;
            const maj = i % 5 === 0;
            const r1 = maj ? r - 7 : r - 4;
            tks += `<line x1="${(cx + r1 * Math.cos(ang)).toFixed(1)}" y1="${(cy + r1 * Math.sin(ang)).toFixed(1)}" x2="${(cx + r * Math.cos(ang)).toFixed(1)}" y2="${(cy + r * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="${maj ? 1.4 : 0.9}"/>`;
            if (maj) {
              tks += `<text x="${(cx + (r - 14) * Math.cos(ang)).toFixed(1)}" y="${(cy + (r - 14) * Math.sin(ang) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="11.5" font-weight="700">${i / 5}</text>`;
            }
          }
          let ptr = '';
          if (pointerKg !== null) {
            const pAng = (pointerKg / 4) * 2 * Math.PI - Math.PI / 2;
            const col = pointerKg === 0 ? '#111' : '#dc2626';
            ptr = `<line x1="${cx}" y1="${cy}" x2="${(cx + 31 * Math.cos(pAng)).toFixed(1)}" y2="${(cy + 31 * Math.sin(pAng)).toFixed(1)}" stroke="${col}" stroke-width="2"/>`;
          }
          const topItem = withItem
            ? `<ellipse cx="${cx}" cy="24" rx="40" ry="13" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/><text x="${cx}" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="10.5" font-weight="700">${item}</text>`
            : '';
          return `<g>
            ${topItem}
            <line x1="${cx - 42}" y1="36" x2="${cx + 42}" y2="36" stroke="#111" stroke-width="1.4"/>
            <polygon points="${cx - 46},38 ${cx + 46},38 ${cx + 58},136 ${cx - 58},136" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${tks}${ptr}
            <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
            <text x="${cx + 42}" y="131" text-anchor="middle" font-family="Times New Roman,serif" font-size="11" font-weight="700">Kg</text>
          </g>`;
        };
        const svg = `<svg viewBox="0 0 320 144" width="305" height="138" aria-label="Kitchen weighing scales">
          ${drawScale(80, false, 0)}
          ${drawScale(240, true, null)}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 160 144" width="130" height="117">${drawScale(80, true, kg)}</svg>`;
        return {
          promptHtml: `<p class="q-text">A ${item} weighing ${kg.toFixed(1)} kilograms is placed on the scale below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Draw the new position of the pointer when the ${item} is placed on the scale. (Each small mark = 0.2 kg; enter how many small marks past <b>${whole} kg</b> the pointer should point.) <i>(1 mark)</i></p>
            <p class="q-text">(b) How many GRAMS does the ${item} weigh? <i>(1 mark)</i></p>`,
          answer: { ticks: ticksPast, grams },
          solutionHtml: `<b>Answer: (a) ${ticksPast} small mark${ticksPast === 1 ? '' : 's'} past ${whole} kg, (b) ${grams} g</b> — Since each subdivision is 0.2 kg, ${kg.toFixed(1)} kg is <b>${ticksPast}</b> small mark${ticksPast === 1 ? '' : 's'} past ${whole}. Also ${kg.toFixed(1)} &times; 1000 = <b>${grams} g</b>.<div style="margin-top:4px;">${solSvg}</div>`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        [4, 'four', 70, 540], [6, 'six', 65, 680], [4, 'four', 85, 620], [5, 'five', 60, 550],
        [6, 'six', 75, 790], [4, 'four', 95, 700], [5, 'five', 80, 685], [6, 'six', 55, 610],
        [4, 'four', 110, 820], [8, 'eight', 60, 840], [5, 'five', 90, 775], [6, 'six', 85, 860],
        [4, 'four', 75, 590], [5, 'five', 70, 640], [6, 'six', 90, 920], [4, 'four', 65, 480],
      ],
      render([nC, nW, cCost, tot]) {
        const chairsTot = nC * cCost;
        const table = tot - chairsTot;
        return {
          promptHtml: `<p class="q-text">A table and ${nW} chairs together cost $${tot}. The cost of each chair is $${cCost}. Calculate the cost of the table.</p>`,
          diagramHtml: '',
          answer: table,
          solutionHtml: `<b>Answer: $${table}</b> — ${nC} chairs = ${nC} &times; $${cCost} = $${chairsTot}. Table = $${tot} &minus; $${chairsTot} = <b>$${table}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total pay', prefix: '$' },
        { key: 'b', label: '(b) Saturday hourly rate', prefix: '$' },
      ],
      syllabusObj: [25, 61],
      variants: [
        ['Tom', 8, 'eight', 5, 'five', 12, 1, 1, 2], ['Mark', 7, 'seven', 5, 'five', 14, 1, 1, 2],
        ['Lisa', 8, 'eight', 4, 'four', 16, 1, 1, 2], ['Raj', 6, 'six', 5, 'five', 18, 1, 1, 2],
        ['Nia', 8, 'eight', 5, 'five', 20, 1, 1, 4], ['Ken', 7, 'seven', 4, 'four', 12, 1, 1, 2],
        ['Amy', 6, 'six', 5, 'five', 16, 1, 1, 4], ['Sam', 8, 'eight', 5, 'five', 14, 1, 1, 2],
        ['Eva', 9, 'nine', 4, 'four', 12, 1, 1, 2], ['Dan', 8, 'eight', 5, 'five', 16, 1, 1, 2],
        ['Mia', 7, 'seven', 5, 'five', 20, 1, 1, 2], ['Leo', 6, 'six', 4, 'four', 24, 1, 1, 4],
        ['Ria', 8, 'eight', 5, 'five', 18, 1, 1, 2], ['Max', 5, 'five', 5, 'five', 20, 1, 3, 4],
        ['Zoe', 8, 'eight', 4, 'four', 24, 1, 1, 2], ['Ben', 7, 'seven', 5, 'five', 16, 1, 1, 4],
      ],
      render([name, hrs, hrsW, days, daysW, rate, mw, mn, md], S) {
        const pay = hrs * days * rate;
        const satRate = rate * (mw + mn / md);
        return {
          promptHtml: `<p class="q-text">${name} works for ${hrsW} hours each day and is paid $${rate} per hour.</p>
            <p class="q-text" style="margin-left:14px;">(a) If ${name} works for ${daysW} days, calculate the total amount paid. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) When ${name} works on Saturdays, ${name} is paid per hour at ${S.mixed(mw, mn, md)} times the week-day rate. How much is ${name} paid per hour on a Saturday? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: pay, b: satRate },
          solutionHtml: `<b>Answer: (a) $${pay}, (b) $${satRate}</b> — (a) ${hrs} &times; ${days} = ${hrs * days} hours; ${hrs * days} &times; $${rate} = <b>$${pay}</b>. (b) ${mw} ${mn}/${md} &times; $${rate} = <b>$${satRate}</b> per hour.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) VAT', prefix: '$' },
        { key: 'b', label: '(b) Total customer pays', prefix: '$' },
        { key: 'c', label: '(c) Percentage loss', unit: '%' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['television', 1200, 15, 'Larry', 980, true],
        ['laptop', 2000, 15, 'Kevon', 1600, false],
        ['refrigerator', 3000, 15, 'Sita', 2400, false],
        ['bicycle', 800, 15, 'Devon', 600, false],
        ['stove', 2400, 15, 'Rani', 1800, false],
        ['tablet', 1500, 12, 'Tariq', 1200, false],
        ['washing machine', 2500, 12, 'Maya', 2000, false],
        ['microwave', 600, 15, 'Joel', 450, false],
        ['stereo', 1000, 15, 'Nisha', 750, false],
        ['camera', 1600, 15, 'Liam', 1200, false],
        ['printer', 900, 15, 'Zara', 720, false],
        ['sofa', 4000, 12, 'Marcus', 3200, false],
        ['desk', 500, 15, 'Priya', 400, false],
        ['phone', 1800, 15, 'Andre', 1440, false],
        ['dryer', 2200, 15, 'Keisha', 1650, false],
        ['speaker', 400, 15, 'Caleb', 340, false],
      ],
      render([item, cp, vatPct, buyer, sp, isOrig]) {
        const vat = Math.round((cp * vatPct) / 100);
        const total = cp + vat;
        const loss = cp - sp;
        const pctLoss = (loss / cp) * 100;
        const cAns = isOrig
          ? ['18 1/3', '18.33', '18.333', '18 1/3%', '18.33%', '33 1/3', '33.33', '33 1/3%']
          : Math.round(pctLoss);
        const cNote = isOrig
          ? `<b>18 1/3%</b> (or 18.33%): Loss on cost price = $${cp} &minus; $${sp} = $${loss}; (${loss}/${cp}) &times; 100% = <b>18 1/3%</b>. <i>(Note: Some mark schemes using total paid $${total} &minus; $${sp} = $400 as a % of $1200 also accept 33 1/3%.)</i>`
          : `<b>${Math.round(pctLoss)}%</b> — Loss = $${cp} &minus; $${sp} = $${loss}; (${loss}/${cp}) &times; 100% = <b>${Math.round(pctLoss)}%</b>.`;
        return {
          promptHtml: `<p class="q-text">The cost price of a ${item} is $${cp}. VAT is calculated at ${vatPct}% of the cost price.</p>
            <p class="q-text" style="margin-left:14px;">(a) Calculate the amount of VAT. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) Calculate the TOTAL amount that a customer pays for the ${item}. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) ${buyer} bought one of the ${item}s but later sold it for $${sp}. Calculate his loss as a percentage of the cost price. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: vat, b: total, c: cAns },
          solutionHtml: `<b>Answer: (a) $${vat}, (b) $${total}, (c) ${isOrig ? '18 1/3%' : Math.round(pctLoss) + '%'}</b> — (a) ${vatPct}% of $${cp} = <b>$${vat}</b>. (b) $${cp} + $${vat} = <b>$${total}</b>. (c) ${cNote}`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of square', unit: 'cm²' },
        { key: 'b', label: '(b) Perimeter', unit: 'cm' },
        { key: 'c', label: '(c) Area of NEW shape', unit: 'cm²' },
      ],
      syllabusObj: [138, 150, 155],
      variants: [
        [11, 3], [9, 4], [12, 5], [8, 3], [10, 4], [14, 3], [7, 5], [13, 4],
        [15, 3], [6, 4], [11, 5], [12, 3], [9, 6], [10, 7], [8, 5], [16, 4],
      ],
      render([s, ext]) {
        const area = s * s, perim = 4 * s, newArea = (s + ext) * s;
        const svg = `<svg viewBox="0 0 210 124" width="196" height="116" aria-label="Extended square">
          <rect x="28" y="24" width="90" height="90" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polyline points="118,24 152,24 152,114 118,114" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="6,4"/>
          <text x="73" y="17" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${s}</text>
          <text x="135" y="17" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${ext}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The side of a square is ${s} cm.</p>
            <p class="q-text" style="margin-left:14px;">(a) What is the area of the square? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) What is the perimeter of the same square? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Two sides of the square are extended by ${ext} cm as shown below. What is the area of the NEW shape? <i>(1 mark)</i></p>`,
          diagramHtml: svg,
          answer: { a: area, b: perim, c: newArea },
          solutionHtml: `<b>Answer: (a) ${area} cm&sup2;, (b) ${perim} cm, (c) ${newArea} cm&sup2;</b> — (a) ${s} &times; ${s} = ${area} cm&sup2;. (b) 4 &times; ${s} = ${perim} cm. (c) New rectangle is (${s} + ${ext}) &times; ${s} = ${s + ext} &times; ${s} = <b>${newArea} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Ratio (Pam : Rita)' },
        { key: 'rita', label: '(b) Rita', prefix: '$' },
        { key: 'pam', label: '(b) Pam', prefix: '$' },
      ],
      syllabusObj: [98, 99],
      variants: [
        [12, 8, 8.25], [15, 10, 12.50], [12, 6, 9.60], [14, 7, 15.75],
        [15, 9, 16.00], [16, 12, 14.00], [10, 6, 12.80], [18, 12, 17.50],
        [12, 9, 10.50], [16, 8, 13.50], [20, 12, 16.80], [14, 10, 18.00],
        [18, 6, 15.20], [15, 6, 14.70], [16, 4, 11.25], [12, 4, 13.60],
      ],
      render([pAge, rAge, total]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const g = gcd(pAge, rAge);
        const rp = pAge / g, rr = rAge / g;
        const unit = total / (rp + rr);
        const rita = Number((unit * rr).toFixed(2));
        const pam = Number((unit * rp).toFixed(2));
        return {
          promptHtml: `<p class="q-text">$${total.toFixed(2)} was shared between Pam and her sister Rita in proportion to their ages. Pam is ${pAge} years old and Rita is ${rAge} years old.</p>
            <p class="q-text" style="margin-left:14px;">(a) Express their ages as a ratio in its SIMPLEST form. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) Calculate the amount of money EACH girl receives. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: [`${rp}:${rr}`, new RegExp(`^${rp}\\s*(:|to)\\s*${rr}$`)],
            rita,
            pam,
          },
          solutionHtml: `<b>Answer: (a) ${rp} : ${rr}, (b) Rita $${rita.toFixed(2)}, Pam $${pam.toFixed(2)}</b> — (a) ${pAge}:${rAge} &divide; ${g} = <b>${rp}:${rr}</b>. (b) Total parts = ${rp} + ${rr} = ${rp + rr}; 1 part = $${total.toFixed(2)} &divide; ${rp + rr} = $${unit.toFixed(2)}. Rita = ${rr} &times; $${unit.toFixed(2)} = <b>$${rita.toFixed(2)}</b>; Pam = ${rp} &times; $${unit.toFixed(2)} = <b>$${pam.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Net description (self-check)' },
        { key: 'b', label: '(b) Missing number in table' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ['Cube', 'Edges', 12, 8, 6],
        ['Cuboid', 'Edges', 12, 8, 6],
        ['Triangular Prism', 'Edges', 9, 6, 5],
        ['Square-based Pyramid', 'Edges', 8, 5, 5],
        ['Triangular-based Pyramid', 'Edges', 6, 4, 4],
        ['Cube', 'Vertices', 12, 8, 6],
        ['Triangular Prism', 'Vertices', 9, 6, 5],
        ['Square-based Pyramid', 'Vertices', 8, 5, 5],
        ['Cube', 'Faces', 12, 8, 6],
        ['Triangular Prism', 'Faces', 9, 6, 5],
        ['Square-based Pyramid', 'Faces', 8, 5, 5],
        ['Triangular-based Pyramid', 'Vertices', 6, 4, 4],
        ['Triangular-based Pyramid', 'Faces', 6, 4, 4],
        ['Pentagonal Prism', 'Edges', 15, 10, 7],
        ['Pentagonal Pyramid', 'Edges', 10, 6, 6],
        ['Hexagonal Prism', 'Edges', 18, 12, 8],
      ],
      render([shape, blankCol, E, V, F]) {
        const ans = blankCol === 'Edges' ? E : blankCol === 'Vertices' ? V : F;
        const netHint = shape === 'Cube'
          ? `<svg viewBox="0 0 180 120" width="140" height="94" style="margin-top:4px;">
               <rect x="44" y="10" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="12" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="44" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="76" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="108" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="44" y="74" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
             </svg>`
          : shape.includes('Pyramid')
          ? `A central base polygon surrounded by triangular faces meeting at each base edge (${F} faces total).`
          : `A strip of rectangular lateral faces flanked by two congruent end-base faces (${F} faces total).`;
        return {
          promptHtml: `<p class="q-text">(a) Draw (or describe) a net of a <b>${shape.toLowerCase()}</b> in the space provided. <i>(1 mark — self-check)</i></p>
            <div style="border:1px dashed #94a3b8;height:52px;margin:6px 0 12px;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12.5px;">Sketch / describe net of a ${shape.toLowerCase()} (then verify in Solutions)</div>
            <p class="q-text">(b) Complete the table below. <i>(1 mark)</i></p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Shape</th><th>Edges</th><th>Vertices</th><th>Faces</th></tr>
              <tr>
                <td>${shape}</td>
                <td>${blankCol === 'Edges' ? '____' : E}</td>
                <td>${blankCol === 'Vertices' ? '____' : V}</td>
                <td>${blankCol === 'Faces' ? '____' : F}</td>
              </tr>
            </table>`,
          diagramHtml: '',
          answer: { a: null, b: ans },
          solutionHtml: `<b>Answer: (a) Net of ${shape}</b> (e.g., ${netHint})<br><b>(b) ${blankCol} = ${ans}</b> — A ${shape} has ${E} edges, ${V} vertices, and ${F} faces.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle type' },
        { key: 'b', label: '(b) Angle y measures', unit: 'degrees' },
      ],
      syllabusObj: [126, 128, 170],
      variants: [
        [11, 7], [12, 3], [12, 2], [12, 5], [10, 7], [11, 4], [9, 6], [12, 8],
        [1, 5], [2, 11], [10, 2], [8, 3], [12, 1], [3, 8], [11, 2], [9, 4],
      ],
      render([h1, h2]) {
        const steps = ((h2 - h1) % 12 + 12) % 12 || 12;
        const deg = steps * 30;
        const type = deg === 90 ? 'Right angled' : deg < 90 ? 'acute' : deg < 180 ? 'obtuse' : 'reflex';
        const acceptedType = deg === 90
          ? ['right angled', 'right-angled', 'right', 'right angle']
          : [type];
        const cx = 92, cy = 92, r = 74;
        let items = '';
        for (let h = 1; h <= 12; h++) {
          const a = (h * 30 - 90) * Math.PI / 180;
          items += `<line x1="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          items += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-weight="700">${h}</text>`;
        }
        const a1 = (h1 * 30 - 90) * Math.PI / 180;
        const a2 = (h2 * 30 - 90) * Math.PI / 180;
        const ar = 20;
        const ax1 = cx + ar * Math.cos(a1), ay1 = cy + ar * Math.sin(a1);
        const ax2 = cx + ar * Math.cos(a2), ay2 = cy + ar * Math.sin(a2);
        const large = deg > 180 ? 1 : 0;
        const midAng = a1 + ((deg / 2) * Math.PI) / 180;
        const lx = cx + (ar + 11) * Math.cos(midAng), ly = cy + (ar + 11) * Math.sin(midAng) + 4;
        const svg = `<svg viewBox="0 0 184 184" width="168" height="168" aria-label="Clock angle y">
          <defs><marker id="ck37" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${items}
          <path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${ar} ${ar} 0 ${large} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">y</text>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 50 * Math.cos(a1)).toFixed(1)}" y2="${(cy + 50 * Math.sin(a1)).toFixed(1)}" stroke="#111" stroke-width="1.9" marker-end="url(#ck37)"/>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 36 * Math.cos(a2)).toFixed(1)}" y2="${(cy + 36 * Math.sin(a2)).toFixed(1)}" stroke="#111" stroke-width="2.2" marker-end="url(#ck37)"/>
          <circle cx="${cx}" cy="${cy}" r="3.6" fill="#111"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The angle formed between the hands of the clock shown below is marked with &lsquo;<i>y</i>&rsquo;.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Choose the term listed below that BEST describes angle <i>y</i>: <b>Right angled; &nbsp; acute; &nbsp; obtuse; &nbsp; reflex</b> <i>(1 mark)</i></p>
            <p class="q-text">(b) Complete the following statement: Angle <i>y</i> measures _______ degrees. <i>(1 mark)</i></p>`,
          answer: { a: acceptedType, b: deg },
          solutionHtml: `<b>Answer: (a) ${type}, (b) ${deg} degrees</b> — From ${h1} clockwise to ${h2} is ${steps} hour-spaces &times; 30&deg; = <b>${deg}&deg;</b>, which is a${type === 'acute' || type === 'obtuse' ? 'n' : ''} <b>${type}</b> angle.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[6,1],[8,3],[9,6],[7,6],[7,8],[6,8]],
        [[6,1],[9,3],[8,6],[10,6],[7,9],[6,9]],
        [[6,1],[8,2],[10,5],[8,5],[8,8],[6,8]],
        [[6,2],[9,2],[7,5],[10,7],[8,9],[6,9]],
        [[6,1],[10,4],[8,4],[10,7],[7,7],[7,9],[6,9]],
        [[6,1],[8,4],[10,4],[8,7],[9,9],[6,9]],
        [[6,2],[8,2],[10,4],[9,7],[7,7],[6,9]],
        [[6,1],[9,2],[9,5],[7,6],[9,8],[6,8]],
        [[6,1],[7,3],[10,5],[8,7],[8,9],[6,9]],
        [[6,2],[10,2],[8,4],[10,6],[7,8],[6,8]],
        [[6,1],[9,4],[7,4],[9,7],[7,9],[6,9]],
        [[6,2],[8,3],[10,6],[8,6],[7,9],[6,9]],
        [[6,1],[8,1],[10,4],[8,6],[9,8],[6,8]],
        [[6,1],[10,3],[8,5],[10,8],[7,8],[6,9]],
        [[6,2],[9,3],[8,5],[10,7],[7,7],[6,9]],
        [[6,1],[8,3],[10,3],[9,6],[7,8],[6,8]],
      ],
      render(rightPts) {
        const leftPts = rightPts.map(([c, r]) => [12 - c, r]);
        const cell = 26, ox = 16, oy = 24;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 10 * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= 10; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 6 * cell;
        const labels = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
        const vLbls = rightPts.map(([c, r], i) => `<text x="${ox + c * cell + 5}" y="${oy + r * cell + (i === 0 ? -5 : 13)}" font-family="Times New Roman,serif" font-size="12" font-style="italic" font-weight="700">${labels[i] || ''}</text>`).join('');
        return {
          promptHtml: '<p class="q-text">Draw the image of the shape KLMNOP such that <b>XY</b> is a line of symmetry (click grid points on the LEFT of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 12 * cell} ${oy * 2 + 10 * cell}" width="356" height="305" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="6" data-maxr="10">
            ${g}
            <polygon points="${toStr(rightPts)}" fill="#9ca3af" fill-opacity="0.65" stroke="#111" stroke-width="2"/>
            <line x1="${xyX}" y1="${oy - 6}" x2="${xyX}" y2="${oy + 10 * cell + 6}" stroke="#111" stroke-width="2.4"/>
            <text x="${xyX}" y="${oy - 10}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">X</text>
            <text x="${xyX}" y="${oy + 10 * cell + 20}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">Y</text>
            ${vLbls}
            <polyline class="sym-sol" points="${toStr(leftPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${6 * cell + 12}" height="${10 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: leftPts,
          solutionHtml: `<b>Answer (3 marks):</b> Reflect every vertex across <b>XY</b> (column 6): ${leftPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a)(i)' },
        { key: 'a2', label: '(a)(ii)' },
        { key: 'b', label: '(b) Quadrilateral' },
      ],
      syllabusObj: [111, 115],
      variants: [
        ['rect', ['W', 'X', 'Y'], false, 'right-angled', 'equilateral'],
        ['rect', ['A', 'B', 'C'], true, 'right-angled', 'equilateral'],
        ['rect', ['P', 'Q', 'R'], false, 'equilateral', 'right-angled'],
        ['rect', ['D', 'E', 'F'], true, 'equilateral', 'right-angled'],
        ['rect', ['L', 'M', 'N'], false, 'right-angled', 'isosceles'],
        ['rect', ['G', 'H', 'K'], true, 'isosceles', 'equilateral'],
        ['rect', ['R', 'S', 'T'], false, 'equilateral', 'isosceles'],
        ['rect', ['J', 'K', 'M'], true, 'right-angled', 'isosceles'],
        ['trap', ['W', 'X', 'Y'], false, 'right-angled', 'equilateral'],
        ['trap', ['A', 'B', 'C'], true, 'right-angled', 'equilateral'],
        ['trap', ['P', 'Q', 'R'], false, 'equilateral', 'right-angled'],
        ['trap', ['D', 'E', 'F'], true, 'equilateral', 'right-angled'],
        ['rect', ['U', 'V', 'Z'], false, 'right-angled', 'equilateral'],
        ['trap', ['L', 'M', 'N'], false, 'right-angled', 'equilateral'],
        ['rect', ['E', 'F', 'G'], true, 'equilateral', 'right-angled'],
        ['trap', ['R', 'S', 'T'], true, 'equilateral', 'right-angled'],
      ],
      render([kind, [nR, nM, nE], flip, ask1, ask2]) {
        // nR = right-angled triangle, nM = middle (isosceles in rect), nE = equilateral triangle
        const mapTri = { 'right-angled': nR, equilateral: nE, isosceles: nM };
        const a1 = mapTri[ask1], a2 = mapTri[ask2];
        const quadAns = kind === 'rect' ? ['rectangle'] : ['trapezium', 'trapezoid', 'right trapezium'];
        let svg = '';
        const tx = (x) => (flip ? 260 - x : x);
        if (kind === 'rect') {
          // Exact 1 : sqrt(3) rectangle: height 100, width 173.2 -> x from 44 to 217, y from 20 to 120
          // Equilateral Y on left: (44,20), (44,120), (44+86.6, 70)=(130.6,70)
          const pTL = [tx(44), 20], pTR = [tx(217), 20], pBL = [tx(44), 120], pBR = [tx(217), 120], pMid = [tx(130.6), 70];
          const tick = (p1, p2) => {
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy);
            const ux = -dy / len, uy = dx / len, vx = dx / len, vy = dy / len;
            return `<line x1="${(mx - 2 * vx - 5 * ux).toFixed(1)}" y1="${(my - 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx - 2 * vx + 5 * ux).toFixed(1)}" y2="${(my - 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>
              <line x1="${(mx + 2 * vx - 5 * ux).toFixed(1)}" y1="${(my + 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx + 2 * vx + 5 * ux).toFixed(1)}" y2="${(my + 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          };
          const rxBox = flip ? pBR[0] : pBR[0] - 12;
          svg = `<svg viewBox="0 0 260 140" width="248" height="134" aria-label="Three triangles forming a rectangle">
            <polygon points="${pTL} ${pTR} ${pBR} ${pBL}" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="${pBL[0]}" y1="${pBL[1]}" x2="${pTR[0]}" y2="${pTR[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${pTL[0]}" y1="${pTL[1]}" x2="${pMid[0]}" y2="${pMid[1]}" stroke="#111" stroke-width="1.4"/>
            <rect x="${rxBox}" y="108" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
            ${tick(pTL, pBL)}${tick(pTL, pMid)}${tick(pBL, pMid)}
            <text x="${tx(72)}" y="74" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nE}</text>
            <text x="${tx(132)}" y="46" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nM}</text>
            <text x="${tx(166)}" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nR}</text>
          </svg>`;
        } else {
          // Exact right trapezium: bottom (34,120) to (226,120), equilateral base (34,120)-(130,120) apex (82,37), top (82,37)-(226,37), right edge vertical
          const pBL = [tx(34), 120], pBM = [tx(130), 120], pBR = [tx(226), 120], pTL = [tx(82), 37], pTR = [tx(226), 37];
          const tick = (p1, p2) => {
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy);
            const ux = -dy / len, uy = dx / len, vx = dx / len, vy = dy / len;
            return `<line x1="${(mx - 2 * vx - 5 * ux).toFixed(1)}" y1="${(my - 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx - 2 * vx + 5 * ux).toFixed(1)}" y2="${(my - 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>
              <line x1="${(mx + 2 * vx - 5 * ux).toFixed(1)}" y1="${(my + 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx + 2 * vx + 5 * ux).toFixed(1)}" y2="${(my + 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          };
          const rxBox = flip ? pBR[0] : pBR[0] - 12;
          svg = `<svg viewBox="0 0 260 140" width="248" height="134" aria-label="Three triangles forming a trapezium">
            <polygon points="${pBL} ${pBR} ${pTR} ${pTL}" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="${pTL[0]}" y1="${pTL[1]}" x2="${pBM[0]}" y2="${pBM[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${pBM[0]}" y1="${pBM[1]}" x2="${pTR[0]}" y2="${pTR[1]}" stroke="#111" stroke-width="1.4"/>
            <rect x="${rxBox}" y="108" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
            ${tick(pBL, pBM)}${tick(pBL, pTL)}${tick(pBM, pTL)}
            <text x="${tx(82)}" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nE}</text>
            <text x="${tx(144)}" y="68" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nM}</text>
            <text x="${tx(192)}" y="98" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nR}</text>
          </svg>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows three triangles labelled ${nR}, ${nM} and ${nE}. The line segments marked with the double strokes (||) are equal in length.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Which triangle is &nbsp; (i) <b>${ask1}</b>? <i>(1 mark)</i> &nbsp;&nbsp; (ii) <b>${ask2}</b>? <i>(1 mark)</i></p>
            <p class="q-text">(b) What type of quadrilateral is the whole figure (${nR}, ${nM} and ${nE} combined)? <i>(1 mark)</i></p>`,
          answer: { a1: [a1, a1.toLowerCase()], a2: [a2, a2.toLowerCase()], b: quadAns },
          solutionHtml: `<b>Answer: (a)(i) ${a1}, (a)(ii) ${a2}, (b) ${quadAns[0]}</b> — ${nR} has a right angle, ${nE} has 3 equal sides (equilateral), and together the three triangles form a <b>${quadAns[0]}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [180, 182],
      variants: [
        [540, ['Books', 'Rulers', 'Pencils', 'Pens'], [126, 54, 120]],
        [720, ['Books', 'Rulers', 'Pencils', 'Pens'], [110, 70, 100]],
        [360, ['Books', 'Paper', 'Pencils', 'Pens'], [120, 60, 105]],
        [600, ['Books', 'Rulers', 'Markers', 'Pens'], [150, 60, 90]],
        [480, ['Books', 'Glue', 'Pencils', 'Pens'], [135, 45, 90]],
        [900, ['Books', 'Rulers', 'Pencils', 'Pens'], [140, 80, 68]],
        [450, ['Books', 'Folders', 'Pencils', 'Pens'], [108, 72, 100]],
        [720, ['Books', 'Rulers', 'Crayons', 'Pens'], [130, 65, 115]],
        [540, ['Books', 'Bags', 'Pencils', 'Pens'], [140, 60, 80]],
        [360, ['Books', 'Rulers', 'Erasers', 'Pens'], [115, 55, 100]],
        [600, ['Books', 'Rulers', 'Pencils', 'Pens'], [120, 72, 96]],
        [480, ['Books', 'Charts', 'Pencils', 'Pens'], [120, 60, 120]],
        [720, ['Books', 'Rulers', 'Pencils', 'Pens'], [145, 55, 90]],
        [900, ['Books', 'Notebooks', 'Pencils', 'Pens'], [120, 76, 100]],
        [540, ['Books', 'Rulers', 'Pencils', 'Pens'], [110, 70, 100]],
        [450, ['Books', 'Rulers', 'Pencils', 'Pens'], [136, 64, 88]],
      ],
      render([budget, items, angs]) {
        const sum3 = angs[0] + angs[1] + angs[2];
        const x = 360 - sum3;
        const ans = Math.round((x / 360) * budget);
        const allAng = [angs[0], angs[1], angs[2], x];
        const cx = 110, cy = 110, r = 92;
        let cur = -95;
        const sectors = allAng.map((deg, i) => {
          const a1 = (cur * Math.PI) / 180;
          const a2 = ((cur + deg) * Math.PI) / 180;
          const mid = ((cur + deg / 2) * Math.PI) / 180;
          cur += deg;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const large = deg > 180 ? 1 : 0;
          const lx = cx + 62 * Math.cos(mid), ly = cy + 62 * Math.sin(mid) + 4;
          const ax = cx + 28 * Math.cos(mid), ay = cy + 28 * Math.sin(mid) + 4;
          return `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">${items[i]}</text>
            <text x="${ax.toFixed(1)}" y="${ay.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="11.5" font-weight="700">${i === 3 ? 'x&deg;' : deg + '&deg;'}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 220 220" width="212" height="212" aria-label="Pie chart of school supplies">${sectors}</svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below shows how a budget of $${budget} was spent on certain school supplies.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">How many dollars were spent on ${items[3].toLowerCase()}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — <i>x</i> = 360&deg; &minus; (${angs.join('&deg; + ')}&deg;) = 360&deg; &minus; ${sum3}&deg; = ${x}&deg;. Amount spent on ${items[3]} = (${x}/360) &times; $${budget} = <b>$${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Ripe mangoes', unit: 'mangoes' },
        { key: 'b', label: '(b) Thrown away', unit: 'mangoes' },
        { key: 'c', label: '(c) Money lost', prefix: '$' },
      ],
      syllabusObj: [89, 95],
      variants: [
        ['Mr Green', 300, 60, 25, 60], ['Mrs Brown', 200, 55, 30, 80],
        ['Mr Ali', 400, 50, 35, 100], ['Ms Jones', 250, 60, 20, 75],
        ['Mr Khan', 300, 65, 25, 90], ['Mrs Singh', 500, 56, 30, 150],
        ['Mr Persad', 200, 70, 20, 50], ['Ms Lewis', 400, 65, 20, 120],
        ['Mr Ram', 350, 60, 30, 70], ['Mrs Paul', 250, 52, 28, 100],
        ['Mr Charles', 300, 55, 35, 120], ['Ms Thomas', 400, 70, 15, 80],
        ['Mr James', 200, 60, 25, 40], ['Mrs Gomez', 500, 62, 26, 100],
        ['Mr Joseph', 300, 50, 30, 75], ['Ms Peters', 450, 60, 20, 90],
      ],
      render([name, tot, pRipe, pGreen, cost]) {
        const ripe = Math.round((tot * pRipe) / 100);
        const pBad = 100 - pRipe - pGreen;
        const bad = Math.round((tot * pBad) / 100);
        const lost = Number(((cost * pBad) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought a box of mangoes. ${pRipe}% were ripe, ${pGreen}% were green and the remainder had to be thrown away. The box contained ${tot} mangoes.</p>
            <p class="q-text" style="margin-left:14px;">(a) How many mangoes were ripe? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How many mangoes had to be thrown away? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) ${name} paid $${cost} for the box of mangoes. Calculate the amount of money lost. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: ripe, b: bad, c: lost },
          solutionHtml: `<b>Answer: (a) ${ripe} mangoes, (b) ${bad} mangoes, (c) $${lost}</b> — (a) ${pRipe}% of ${tot} = <b>${ripe}</b>. (b) Thrown away % = 100% &minus; (${pRipe}% + ${pGreen}%) = ${pBad}%; ${pBad}% of ${tot} = <b>${bad}</b>. (c) Money lost = ${pBad}% of $${cost} = <b>$${lost}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Girls in school', unit: 'girls' },
        { key: 'bg', label: '(b) Girls per class', unit: 'girls' },
        { key: 'bb', label: '(b) Boys per class', unit: 'boys' },
        { key: 'c', label: '(c) Boxes of apples', unit: 'boxes' },
      ],
      syllabusObj: [25, 29, 99],
      variants: [
        [168, 7], [144, 6], [180, 5], [192, 8],
        [216, 9], [240, 8], [252, 7], [264, 11],
        [288, 8], [300, 10], [180, 6], [216, 6],
        [156, 4], [204, 4], [228, 4], [324, 9],
      ],
      render([tot, cls]) {
        const boys = tot / 3, girls = 2 * boys;
        const gCls = girls / cls, bCls = boys / cls;
        const boxes = Math.ceil(tot / 12);
        return {
          promptHtml: `<p class="q-text">There are ${tot} students in a school. There are twice as many girls as there are boys.</p>
            <p class="q-text" style="margin-left:14px;">(a) Calculate the number of girls in the school. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) The students are to be divided into ${cls} classes so that each class has the same number of girls and the same number of boys. Calculate the number of girls and the number of boys in EACH class. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Apples are sold in boxes each containing one dozen. How many boxes will the teacher have to buy so that EACH student receives ONE apple? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: girls, bg: gCls, bb: bCls, c: boxes },
          solutionHtml: `<b>Answer: (a) ${girls} girls, (b) ${gCls} girls and ${bCls} boys, (c) ${boxes} boxes</b> — (a) 3 equal parts = ${tot} &rArr; Boys = ${boys}, Girls = 2 &times; ${boys} = <b>${girls}</b>. (b) Per class: ${girls} &divide; ${cls} = <b>${gCls} girls</b>, ${boys} &divide; ${cls} = <b>${bCls} boys</b>. (c) ${tot} &divide; 12 = <b>${boxes} boxes</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Left in bottle', unit: 'litres' },
        { key: 'b', label: '(b) More full glasses', unit: 'glasses' },
      ],
      syllabusObj: [156, 162, 29],
      variants: [
        ['Jita', 2, 180, 4], ['Rani', 2, 150, 3], ['Devon', 2.5, 200, 4], ['Tanya', 3, 220, 5],
        ['Sam', 2, 160, 3], ['Priya', 1.5, 140, 3], ['Kiran', 2.5, 180, 5], ['Nisha', 3, 240, 4],
        ['Liam', 2, 175, 4], ['Zara', 2.5, 160, 6], ['Asha', 3, 250, 5], ['Joel', 2, 125, 5],
        ['Maya', 1.5, 120, 4], ['Omar', 2.5, 220, 3], ['Keisha', 3, 190, 5], ['Andre', 2, 210, 3],
      ],
      render([name, bottleL, glassMl, filled]) {
        const totMl = Math.round(bottleL * 1000);
        const usedMl = filled * glassMl;
        const remMl = totMl - usedMl;
        const remL = Number((remMl / 1000).toFixed(3));
        const more = Math.floor(remMl / glassMl);
        const svg = `<svg viewBox="0 0 220 158" width="210" height="150" aria-label="Glass and soda bottle">
          <g transform="translate(34,76)">
            <path d="M8 6 L12 58 Q30 64 48 58 L52 6 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <ellipse cx="30" cy="6" rx="22" ry="5" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="30" y="34" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">${glassMl} ml</text>
            <text x="30" y="76" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">Glass</text>
          </g>
          <g transform="translate(118,8)">
            <rect x="25" y="2" width="24" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M27 12 L27 20 C12 28 8 44 8 60 L8 118 C8 128 16 130 24 126 C32 132 42 132 50 126 C58 130 66 128 66 118 L66 60 C66 44 62 28 47 20 L47 12 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="8" y1="54" x2="66" y2="54" stroke="#111" stroke-width="1.1"/>
            <line x1="8" y1="106" x2="66" y2="106" stroke="#111" stroke-width="1.1"/>
            <text x="37" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${bottleL} Litres</text>
            <text x="37" y="144" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">Bottle</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The bottle in the diagram holds ${bottleL} litres of soda when full.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">${name} fills ${filled} glasses with ${glassMl} ml of soda.</p>
            <p class="q-text" style="margin-left:14px;">(a) How many litres of soda are left in the bottle? <i>(3 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How many MORE full glasses can ${name} pour from the remaining soda? <i>(2 marks)</i></p>`,
          answer: { a: remL, b: more },
          solutionHtml: `<b>Answer: (a) ${remL} litres, (b) ${more} glasses</b> — (a) ${bottleL} L = ${totMl} ml. Poured = ${filled} &times; ${glassMl} = ${usedMl} ml. Remaining = ${totMl} &minus; ${usedMl} = ${remMl} ml = <b>${remL} litres</b>. (b) ${remMl} &divide; ${glassMl} = <b>${more}</b> full glasses (remainder ${remMl % glassMl} ml).`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total spent', prefix: '$' },
        { key: 'b', label: '(b) Difference', prefix: '$' },
        { key: 'c', label: '(c) Item(s) affordable' },
      ],
      syllabusObj: [18, 88],
      variants: [
        [5.50, 2.25, 1.75, [2, 1, 2], [1, 3, 1]],
        [6.00, 2.50, 1.50, [2, 1, 2], [1, 3, 1]],
        [5.00, 2.00, 1.50, [2, 2, 1], [1, 3, 2]],
        [6.50, 2.75, 2.00, [2, 1, 2], [1, 3, 1]],
        [5.25, 2.50, 1.75, [2, 2, 1], [1, 3, 1]],
        [7.00, 2.50, 1.75, [2, 1, 2], [1, 3, 2]],
        [5.75, 2.25, 1.50, [2, 1, 2], [1, 3, 1]],
        [6.25, 2.50, 2.00, [2, 1, 2], [1, 3, 1]],
        [4.75, 2.25, 1.50, [2, 2, 1], [1, 3, 1]],
        [5.50, 2.50, 1.75, [2, 1, 2], [1, 3, 1]],
        [6.00, 2.25, 1.75, [2, 1, 2], [1, 3, 1]],
        [5.25, 2.00, 1.50, [2, 1, 2], [1, 3, 1]],
        [6.75, 2.50, 2.00, [2, 1, 2], [1, 3, 1]],
        [5.00, 2.25, 1.75, [2, 2, 1], [1, 3, 1]],
        [6.50, 2.50, 1.75, [2, 1, 2], [1, 3, 1]],
        [5.75, 2.50, 1.75, [2, 2, 1], [1, 3, 1]],
      ],
      render([pH, pD, pA, qSean, qSade]) {
        const sean = Number((qSean[0] * pH + qSean[1] * pD + qSean[2] * pA).toFixed(2));
        const sade = Number((qSade[0] * pH + qSade[1] * pD + qSade[2] * pA).toFixed(2));
        const total = Number((sean + sade).toFixed(2));
        const diff = Number((sean - sade).toFixed(2));
        const canDrink = diff >= pD - 1e-6;
        const canApple = diff >= pA - 1e-6;
        const cLabel = canDrink && canApple ? 'drink or apple' : 'apple';
        const cAns = canDrink && canApple
          ? ['drink or apple', /^(a\s+)?(drink|1\s*drink|apple|an\s*apple|1\s*apple)(\s*(or|and|,|\/)\s*(a\s+|an\s+|1\s*)?(drink|apple))?$/i]
          : ['apple', /^(an?\s+|1\s*)?apple$/i];
        const qtyStr = ([h, d, a]) => `${h === 1 ? 'a hot dog' : h + ' hot dogs'}, ${d === 1 ? 'a drink' : d + ' drinks'} and ${a === 1 ? 'an apple' : a + ' apples'}`;
        return {
          promptHtml: `<p class="q-text">The price list in a cafeteria is shown below.</p>
            <table class="exam-table" style="width:52%;">
              <tr><th colspan="2">Price List</th></tr>
              <tr><td style="text-align:left;padding-left:12px;">Hot dog</td><td>$${pH.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Drink</td><td>$${pD.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Apple</td><td>$${pA.toFixed(2)}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">Sean bought ${qtyStr(qSean)}.<br>Sade bought ${qtyStr(qSade)}.</p>
            <p class="q-text" style="margin-left:14px;">(a) What is the TOTAL amount spent by Sean and Sade? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How much more than Sade did Sean spend? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Which item(s) can be bought with the difference in the amount spent by Sean and Sade? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: total, b: diff, c: cAns },
          solutionHtml: `<b>Answer: (a) $${total.toFixed(2)}, (b) $${diff.toFixed(2)}, (c) ${canDrink ? 'A drink or an apple' : 'An apple'}</b> — Sean spent $${sean.toFixed(2)}; Sade spent $${sade.toFixed(2)}. (a) Total = $${sean.toFixed(2)} + $${sade.toFixed(2)} = <b>$${total.toFixed(2)}</b>. (b) Difference = $${sean.toFixed(2)} &minus; $${sade.toFixed(2)} = <b>$${diff.toFixed(2)}</b>. (c) With $${diff.toFixed(2)}, one can buy <b>${cLabel}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement ABC → FEC' },
        { key: 'b', label: '(b) Full description ABC → BDC' },
        { key: 'c', label: '(c) Type of triangle ADC' },
      ],
      syllabusObj: [115, 116, 123, 126],
      variants: [
        [60, 'X', 'Y', false], [45, 'X', 'Y', false], [55, 'P', 'Q', false], [70, 'M', 'N', false],
        [60, 'P', 'Q', true],  [50, 'X', 'Y', false], [65, 'R', 'S', false], [45, 'M', 'N', true],
        [72, 'K', 'L', false], [60, 'M', 'N', false], [40, 'X', 'Y', false], [75, 'P', 'Q', false],
        [52, 'R', 'S', true],  [60, 'K', 'L', true],  [68, 'U', 'V', false], [45, 'R', 'S', false],
      ],
      render([ang, lx1, lx2, flipRot]) {
        const lineName = `${lx1}${lx2}`;
        const cell = 28, ox = 20, oy = 24;
        const cxG = 4, cyG = 5, hG = 4;
        const rad = (ang * Math.PI) / 180;
        const wG = Math.min(3.5, Math.max(1.1, hG / Math.tan(rad)));
        const pt = (c, r) => [ox + c * cell, oy + r * cell];
        const B = pt(cxG, cyG - hG), C = pt(cxG, cyG);
        const A = pt(cxG - wG, cyG - hG), D = pt(cxG + wG, cyG - hG);
        const E = flipRot ? pt(cxG + hG, cyG) : pt(cxG - hG, cyG);
        const F = flipRot ? pt(cxG + hG, cyG + wG) : pt(cxG - hG, cyG + wG);
        let grid = '';
        const cols = 8, rows = 8;
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.7"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.7"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="272" height="278" aria-label="Triangles ABC, DBC and FEC">
          <defs>
            <pattern id="dots45" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="#111"/></pattern>
            <pattern id="hatch45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1"/></pattern>
          </defs>
          ${grid}
          <polygon points="${A} ${B} ${C}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <polygon points="${B} ${D} ${C}" fill="url(#dots45)" stroke="#111" stroke-width="1.6"/>
          <polygon points="${F} ${E} ${C}" fill="url(#hatch45)" stroke="#111" stroke-width="1.6"/>
          <line x1="${B[0]}" y1="${oy}" x2="${B[0]}" y2="${oy + rows * cell}" stroke="#111" stroke-width="1.8"/>
          <text x="${B[0]}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">${lx1}</text>
          <text x="${B[0]}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">${lx2}</text>
          <text x="${A[0] - 10}" y="${A[1] + 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">A</text>
          <text x="${B[0] + 4}" y="${B[1] - 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">B</text>
          <text x="${D[0] + 4}" y="${D[1] + 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">D</text>
          <text x="${C[0] + (flipRot ? -12 : 5)}" y="${C[1] + 14}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">C</text>
          <text x="${E[0] + (flipRot ? 4 : -4)}" y="${E[1] - 5}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">E</text>
          <text x="${F[0] + (flipRot ? 4 : -4)}" y="${F[1] + 14}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">F</text>
          <text x="${(A[0] + 17).toFixed(1)}" y="${(A[1] + 16).toFixed(1)}" font-family="Times New Roman,serif" font-size="11.5" font-weight="700">${ang}&deg;</text>
        </svg>`;
        const triType = ang === 60
          ? ['equilateral', /equilateral/i]
          : ang === 45
          ? ['right-angled isosceles', /(right[\s-]?angled|isosceles)/i]
          : ['isosceles', /isosceles/i];
        const triSol = ang === 60
          ? 'Equilateral triangle (angles are 60&deg;, 60&deg;, and 60&deg;)'
          : ang === 45
          ? 'Right-angled isosceles triangle (angles are 45&deg;, 45&deg;, and 90&deg;)'
          : `Isosceles triangle (base angles are ${ang}&deg; and ${ang}&deg;, apex ${180 - 2 * ang}&deg;)`;
        const bRegex = new RegExp(`(reflect|flip).*\\b(${lineName.toLowerCase()}|${lx2.toLowerCase()}${lx1.toLowerCase()}|bc|cb|mirror|symmetry)`, 'i');
        return {
          promptHtml: `<p class="q-text">The positions of triangles ABC, DBC and FEC are shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) What term is used to describe the movement of triangle ABC to the position of triangle FEC? <i>(1 mark)</i></p>
            <p class="q-text">(b) The triangle ABC moves to the position of triangle BDC. Describe the movement FULLY. <i>(2 marks)</i></p>
            <p class="q-text">(c) What type of triangle is the combined shape, triangle ADC? <i>(2 marks)</i></p>`,
          answer: {
            a: ['Rotation', /^(a\s+)?(rotat|turn|quarter\s*turn)/i],
            b: [`Reflection in the line ${lineName}`, bRegex],
            c: triType,
          },
          solutionHtml: `<b>Answer: (a) Rotation</b> (90&deg; ${flipRot ? 'clockwise' : 'anti-clockwise'} about C), <b>(b) Reflection (flip) in the line ${lineName}</b> (or line BC), <b>(c) ${triSol}</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Modal height', unit: 'cm' },
        { key: 'b', label: '(b) Mean height', unit: 'cm' },
        { key: 'c', label: '(c) New mean height', unit: 'cm' },
      ],
      syllabusObj: [185, 188, 189],
      variants: [
        [['Amina','Betty','Jon','Avi','Ela','Sunil'], [75, 64, 84, 86, 47, 64], 0],
        [['Amina','Betty','Jon','Avi','Ela','Sunil'], [82, 72, 68, 72, 64, 74], 0],
        [['Kiran','Maya','Ravi','Tia','Sam','Zara'], [90, 76, 82, 76, 68, 88], 0],
        [['Liam','Nia','Omar','Pia','Raj','Sita'], [84, 70, 78, 70, 62, 80], 0],
        [['Asha','Ben','Cora','Dev','Eva','Fay'], [79, 66, 74, 66, 58, 71], 0],
        [['Gina','Ian','Jada','Ken','Leo','Mia'], [88, 74, 80, 74, 66, 86], 0],
        [['Nora','Paul','Rhea','Sean','Tessa','Veda'], [86, 75, 81, 75, 63, 76], 0],
        [['Amy','Carl','Dina','Eli','Gavin','Hannah'], [92, 80, 84, 80, 68, 88], 0],
        [['Isaac','Joel','Kera','Lina','Max','Nadia'], [74, 68, 72, 68, 56, 76], 0],
        [['Adam','Brian','Carla','Dinesh','Elena','Farah'], [85, 73, 79, 73, 62, 78], 0],
        [['Amina','Devon','Keisha','Liam','Priya','Tariq'], [81, 69, 77, 69, 57, 73], 0],
        [['Sasha','Marcus','Anika','Caleb','Maya','Andre'], [94, 82, 86, 82, 70, 90], 0],
        [['Betty','Jon','Avi','Ela','Sunil','Rani'], [75, 62, 70, 62, 54, 67], 0],
        [['Zoe','Ryan','Nisha','Shane','Tanya','Kyle'], [89, 77, 84, 77, 65, 82], 0],
        [['Aiden','Brent','Colin','Darius','Justin','Omari'], [90, 78, 85, 78, 67, 82], 0],
        [['Meera','Jordan','Suresh','Trevor','Kevon','Shania'], [79, 65, 73, 65, 60, 72], 0],
      ],
      render([names, hts, leaveIdx]) {
        const counts = {};
        hts.forEach((h) => { counts[h] = (counts[h] || 0) + 1; });
        const mode = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
        const sum6 = hts.reduce((a, b) => a + b, 0);
        const mean6 = Number((sum6 / 6).toFixed(2));
        const sum5 = sum6 - hts[leaveIdx];
        const mean5 = Number((sum5 / 5).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The heights of a group of students in Standard 1 are given in the table below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Name of Student</th>${names.map((n) => `<td>${n}</td>`).join('')}</tr>
              <tr><th>Height (cm)</th>${hts.map((h) => `<td>${h}</td>`).join('')}</tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) What is the modal height? <i>(1 mark)</i></p>
            <p class="q-text">(b) Calculate the mean height of the group. <i>(2 marks)</i></p>
            <p class="q-text">(c) ${names[leaveIdx]} left the group. What is the mean height of the new group? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: mode, b: mean6, c: mean5 },
          solutionHtml: `<b>Answer: (a) ${mode} cm, (b) ${mean6} cm, (c) ${mean5} cm</b> — (a) ${mode} cm appears twice (most frequent). (b) Total = ${hts.join(' + ')} = ${sum6} cm; Mean = ${sum6} &divide; 6 = <b>${mean6} cm</b>. (c) New total = ${sum6} &minus; ${hts[leaveIdx]} = ${sum5} cm; New mean = ${sum5} &divide; 5 = <b>${mean5} cm</b>.`,
        };
      },
    },
  ],
};
