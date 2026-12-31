/**
 * ============================================================================
 * T&T SEA 2015 Mathematics (04234011/T&T SEA 2015) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 *   - Section I  : Q1–Q20  (20 × 1 mark  = 20 marks)
 *   - Section II : Q21–Q40 (10 × 2m + 10 × 3m = 50 marks)
 *   - Section III: Q41–Q46 (6 × 5 marks  = 30 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2015,
  code: '04234011/T&T SEA 2015',
  title: 'T&T SEA 2015 Mathematics',
  durationMinutes: 75,
  startPageNum: 3,
  questions: [
    // ========================== SECTION I (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [7469, 2361], [8594, 3271], [6847, 2514], [9378, 4152],
        [7685, 3423], [5946, 1724], [8739, 5316], [6495, 2183],
        [9658, 6245], [7826, 4512], [8957, 3642], [5789, 2456],
        [9486, 5173], [6758, 3425], [8397, 4163], [7964, 2831],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<table style="border-collapse:collapse;font-family:'Times New Roman',serif;font-size:17px;margin:4px 0 8px 36px;">
              <tr><td style="width:22px;"></td><td style="text-align:right;letter-spacing:4px;padding:2px 4px;">${a}</td></tr>
              <tr><td style="padding:2px 4px;">&minus;</td><td style="text-align:right;letter-spacing:4px;padding:2px 4px;border-bottom:1.6px solid #111;">${b}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['Two hundred and five thousand and seventy-three', 205073],
        ['Three hundred and eight thousand and forty-nine', 308049],
        ['Four hundred and twelve thousand and sixty-five', 412065],
        ['Five hundred and three thousand and eighty-seven', 503087],
        ['Six hundred and forty thousand and nineteen', 640019],
        ['Seven hundred and nine thousand and fifty-four', 709054],
        ['One hundred and eighty thousand and thirty-six', 180036],
        ['Eight hundred and six thousand and ninety-two', 806092],
        ['Nine hundred and fifteen thousand and twenty-eight', 915028],
        ['Two hundred and seventy thousand and forty-one', 270041],
        ['Three hundred and four thousand and sixty-eight', 304068],
        ['Four hundred and sixty thousand and eighty-three', 460083],
        ['Five hundred and twenty-one thousand and nine', 521009],
        ['Six hundred and seven thousand and thirty-two', 607032],
        ['Seven hundred and fifty thousand and sixteen', 750016],
        ['Eight hundred and nineteen thousand and forty-five', 819045],
      ],
      render([words, num]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures:</p>
            <p class="q-text" style="margin-top:6px;">${words}.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt(num)}</b> — Write each place value group carefully with zero placeholders: <b>${fmt(num)}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [[7,5,3,2,9,1], 2], [[4,8,6,1,5,3], 1], [[9,2,7,4,6,8], 2], [[6,4,1,8,3,5], 3],
        [[8,3,5,7,2,9], 0], [[5,9,2,6,4,1], 1], [[3,7,8,5,1,6], 2], [[2,6,4,9,8,7], 4],
        [[7,1,9,3,5,4], 0], [[4,5,7,2,6,8], 3], [[8,6,2,1,9,3], 1], [[5,3,8,4,7,2], 2],
        [[9,4,6,8,1,5], 4], [[6,8,3,5,2,7], 0], [[3,2,9,7,4,1], 3], [[7,9,4,6,8,2], 1],
      ],
      render([digits, uIdx]) {
        const mults = [100000, 10000, 1000, 100, 10, 1];
        const places = ['hundred thousands', 'ten thousands', 'thousands', 'hundreds', 'tens', 'ones'];
        const ans = digits[uIdx] * mults[uIdx];
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const disp = digits.map((d, i) => `${i === 3 ? ' ' : ''}${i === uIdx ? `<b class="u-digit">${d}</b>` : d}`).join('');
        return {
          promptHtml: `<p class="q-text">State the VALUE of the <u>underlined</u> digit in the following numeral.</p>
            <p class="q-text" style="margin:10px 0 6px 46px;font-size:17px;">${disp}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The underlined digit <b>${digits[uIdx]}</b> is in the ${places[uIdx]} place: ${digits[uIdx]} &times; ${fmt(mults[uIdx])} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [43, 59],
      variants: [
        [12, 20], [8, 15], [9, 12], [6, 25], [15, 10], [7, 14], [11, 12], [5, 36],
        [4, 45], [10, 28], [12, 15], [8, 25], [6, 35], [9, 18], [7, 20], [16, 10],
      ],
      render([den, res], S) {
        const ans = den * res;
        return {
          promptHtml: `<p class="q-text">Write the number in the box that CORRECTLY completes the following sentence.</p>
            <p class="q-text" style="margin:10px 0 6px 36px;font-size:17px;">${S.frac(1, den)} &times; <span style="display:inline-block;width:36px;height:24px;border:1.3px solid #111;vertical-align:middle;margin:0 4px;"></span> = ${res}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply ${res} &times; ${den} = <b>${ans}</b> (check: 1/${den} of ${ans} = ${res}).`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [6],
      variants: [
        [5173, 5731, 5317], [4286, 4862, 4628], [6194, 6941, 6419], [3572, 3725, 3257],
        [7148, 7841, 7418], [8263, 8632, 8326], [2495, 2954, 2549], [9164, 9641, 9416],
        [4391, 4913, 4139], [6582, 6825, 6258], [5294, 5942, 5429], [7368, 7863, 7638],
        [3186, 3861, 3618], [8475, 8754, 8547], [2689, 2986, 2869], [9257, 9752, 9527],
      ],
      render(nums) {
        const sorted = [...nums].sort((a, b) => b - a);
        const exact = sorted.join(', ');
        const re = new RegExp(`^${sorted[0]}[\\s,;]+${sorted[1]}[\\s,;]+${sorted[2]}$`);
        return {
          promptHtml: `<p class="q-text">Write the following numbers in descending order (starting with the GREATEST in value).</p>
            <p class="q-text" style="margin:10px 0 6px 36px;letter-spacing:0.5px;">${nums.join(', &nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: [exact, re],
          solutionHtml: `<b>Answer: ${exact}</b> — Compare the hundreds digit of each number to order from greatest to least: <b>${exact}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'mixed_number', requireMixed: true,
      syllabusObj: [50],
      variants: [
        [39, 4], [29, 3], [43, 5], [53, 6], [47, 7], [61, 8], [59, 9], [31, 4],
        [37, 5], [41, 6], [51, 7], [45, 8], [23, 3], [52, 9], [33, 4], [48, 5],
      ],
      render([num, den], S) {
        const w = Math.floor(num / den), r = num % den;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(num, den)} as a mixed number.</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${r}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${w} ${r}/${den}</b> — ${num} &divide; ${den} = ${w} remainder ${r}, so ${num}/${den} = <b>${w} ${r}/${den}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'bars',
      syllabusObj: [21, 23],
      variants: [
        [250, 30], [180, 40], [320, 20], [150, 50], [240, 25], [350, 20], [420, 30], [160, 40],
        [280, 30], [220, 50], [360, 25], [450, 20], [190, 30], [260, 40], [310, 30], [140, 60],
      ],
      render([boxes, perBox]) {
        const ans = boxes * perBox;
        return {
          promptHtml: `<p class="q-text">A chocolate factory produces ${boxes} boxes of chocolates in a day. Each box contains ${perBox} chocolate bars. How many chocolate bars are produced in a day?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()} bars</b> — ${boxes} &times; ${perBox} = <b>${ans.toLocaleString()}</b> chocolate bars.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [35, 39],
      variants: [
        [4, 5], [2, 3], [5, 4], [1, 6], [6, 2], [3, 5], [7, 4], [10, 3],
        [8, 6], [2, 7], [9, 5], [12, 4], [5, 8], [15, 3], [6, 7], [11, 5],
      ],
      render([start, d0]) {
        const seq = [start];
        for (let i = 0; i < 6; i++) seq.push(seq[seq.length - 1] + d0 + i);
        const shown = seq.slice(0, 6);
        const ans = seq[6];
        const diffs = Array.from({ length: 6 }, (_, i) => `+${d0 + i}`);
        return {
          promptHtml: `<p class="q-text">Complete the following number sequence.</p>
            <p class="q-text" style="margin:10px 0 6px 14px;">${shown.join(', &nbsp; ')}, &nbsp; ________</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Differences increase by 1 each step (${diffs.slice(0, 5).join(', ')}). Next add ${d0 + 5}: ${shown[5]} + ${d0 + 5} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [3, 40], [7, 25], [10, 15], [1, 50], [5, 35], [8, 20], [11, 45], [2, 10],
        [6, 55], [9, 30], [4, 15], [12, 20], [3, 50], [7, 40], [10, 35], [5, 25],
      ],
      render([h, m], S) {
        const pad = (n) => String(n).padStart(2, '0');
        const mainStr = `${h}:${pad(m)}`;
        const padded = `${pad(h)}:${pad(m)}`;
        const h24 = h === 12 ? `00:${pad(m)}` : `${h + 12}:${pad(m)}`;
        const clockB = `<div style="display:inline-flex;flex-direction:column;align-items:center;margin-left:22px;vertical-align:middle;">
            <div style="font-weight:700;font-size:14px;margin-bottom:4px;">Clock B</div>
            <svg viewBox="0 0 130 78" width="122" height="72" aria-label="Digital clock frame">
              <polygon points="16,14 114,14 122,64 8,64" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="24" y="24" width="82" height="30" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="65" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="22" font-weight="700">:</text>
              <rect x="14" y="64" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <rect x="102" y="64" width="14" height="8" fill="#fff" stroke="#111" stroke-width="1.2"/>
            </svg>
          </div>`;
        return {
          promptHtml: '<p class="q-text">Write the time shown on Clock A, in digital notation, on Clock B.</p>',
          diagramHtml: `<div style="display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;"><div>${S.analogClock(h, m, 'Clock A')}</div>${clockB}</div>`,
          answer: [mainStr, padded, h24],
          solutionHtml: `<b>Answer: ${mainStr}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${m} minutes), giving <b>${mainStr}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134],
      variants: [
        [2.369], [4.125], [1.758], [3.045], [5.682], [0.845], [6.204], [2.915],
        [7.350], [1.096], [8.425], [3.517], [0.628], [4.809], [9.142], [2.075],
      ],
      render([km]) {
        const ans = Math.round(km * 1000);
        return {
          promptHtml: `<p class="q-text">Convert ${km.toFixed(3)} kilometres to metres.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — 1 km = 1000 m, so ${km.toFixed(3)} &times; 1000 = <b>${ans} metres</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [2, 6, 2.5, 5.5], [1, 7, 1.5, 5.6], [2, 8, 2.5, 7.4], [0, 6, 1.0, 4.8],
        [3, 9, 3.5, 6.3], [1, 8, 2.0, 6.9], [2, 9, 3.0, 8.2], [0, 7, 0.5, 5.7],
        [4, 10, 4.5, 8.4], [1, 7, 1.5, 4.3], [2, 8, 2.0, 6.2], [3, 9, 3.5, 8.6],
        [0, 8, 1.5, 7.3], [2, 7, 2.5, 6.4], [1, 9, 2.5, 8.4], [3, 8, 3.0, 7.1],
      ],
      render([rStart, rEnd, pStart, pEnd]) {
        const exact = Number((pEnd - pStart).toFixed(1));
        const ans = Math.round(exact);
        const span = rEnd - rStart;
        const ox = 28, w = 360, pxPerCm = w / span;
        let ticks = '';
        for (let i = 0; i <= span * 2; i++) {
          const x = ox + (i * 0.5) * pxPerCm;
          const isWhole = i % 2 === 0;
          ticks += `<line x1="${x.toFixed(1)}" y1="${isWhole ? 28 : 35}" x2="${x.toFixed(1)}" y2="44" stroke="#111" stroke-width="${isWhole ? 1.4 : 1.0}"/>`;
          if (isWhole) ticks += `<text x="${x.toFixed(1)}" y="22" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${rStart + i / 2}</text>`;
        }
        const x1 = ox + (pStart - rStart) * pxPerCm;
        const x2 = ox + (pEnd - rStart) * pxPerCm;
        const tipEnd = x1 + 24;
        const erStart = x2 - 20;
        const svg = `<svg viewBox="0 0 435 88" width="410" height="84" aria-label="Pencil beside centimetre ruler">
          <line x1="${ox - 12}" y1="44" x2="${ox + w + 16}" y2="44" stroke="#111" stroke-width="1.5"/>
          <polyline points="${ox + w + 10},39 ${ox + w + 17},44 ${ox + w + 10},49" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="${ox + w + 26}" y="38" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">cm</text>
          ${ticks}
          <polygon points="${x1.toFixed(1)},64 ${tipEnd.toFixed(1)},57 ${tipEnd.toFixed(1)},71" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="${x1.toFixed(1)},64 ${(x1 + 8).toFixed(1)},61.7 ${(x1 + 8).toFixed(1)},66.3" fill="#111"/>
          <rect x="${tipEnd.toFixed(1)}" y="57" width="${(erStart - tipEnd).toFixed(1)}" height="14" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
          <line x1="${tipEnd.toFixed(1)}" y1="61.5" x2="${erStart.toFixed(1)}" y2="61.5" stroke="#555" stroke-width="0.9"/>
          <line x1="${tipEnd.toFixed(1)}" y1="66.5" x2="${erStart.toFixed(1)}" y2="66.5" stroke="#555" stroke-width="0.9"/>
          <rect x="${erStart.toFixed(1)}" y="57" width="9" height="14" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <rect x="${(erStart + 9).toFixed(1)}" y="57" width="11" height="14" fill="#374151" stroke="#111" stroke-width="1.2"/>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">What is the length of the pencil to the NEAREST centimetre?</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Pencil runs from ${pStart} cm to ${pEnd} cm: ${pEnd} &minus; ${pStart} = ${exact} cm, which rounds to <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 88],
      variants: [
        ['Chad', 'a bag of oranges', 9.50, 20], ['Maya', 'a box of apples', 12.75, 20],
        ['Devon', 'a bottle of juice', 6.25, 10], ['Priya', 'a bunch of bananas', 14.50, 50],
        ['Kyle', 'a loaf of bread', 11.40, 20], ['Nadia', 'a carton of milk', 16.80, 50],
        ['Tariq', 'a jar of honey', 27.50, 50], ['Asha', 'a pack of biscuits', 7.35, 20],
        ['Liam', 'a watermelon', 34.25, 50], ['Zara', 'a box of cereal', 23.60, 50],
        ['Andre', 'a bag of mangoes', 18.75, 20], ['Krystal', 'a tin of cocoa', 42.50, 100],
        ['Rohan', 'a tray of eggs', 28.90, 50], ['Sonia', 'a pack of rice', 36.40, 50],
        ['Marcus', 'a bottle of oil', 64.75, 100], ['Alana', 'a bag of grapes', 13.85, 20],
      ],
      render([name, item, cost, paid]) {
        const ans = Number((paid - cost).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} buys ${item} for $${cost.toFixed(2)}. How much change should ${['Chad','Devon','Kyle','Tariq','Liam','Andre','Rohan','Marcus'].includes(name) ? 'he' : 'she'} get if paying with a $${paid.toFixed(2)} bill?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — $${paid.toFixed(2)} &minus; $${cost.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'kg', label: 'Answer', unit: 'kg' }, { key: 'g', label: '', unit: 'g' }],
      syllabusObj: [164, 168],
      variants: [
        [6, 763, 3, 286], [5, 645, 4, 520], [7, 812, 2, 435], [4, 790, 3, 365],
        [8, 584, 5, 629], [3, 925, 6, 418], [9, 675, 2, 540], [5, 846, 7, 378],
        [6, 590, 4, 735], [7, 488, 3, 654], [4, 875, 5, 460], [8, 729, 1, 583],
        [3, 658, 4, 497], [9, 534, 6, 682], [2, 915, 5, 395], [6, 842, 2, 479],
      ],
      render([k1, g1, k2, g2]) {
        const totG = g1 + g2;
        const ansKg = k1 + k2 + Math.floor(totG / 1000);
        const ansG = totG % 1000;
        return {
          promptHtml: `<table style="border-collapse:collapse;font-family:'Times New Roman',serif;font-size:16.5px;margin:4px 0 8px 36px;">
              <tr><td></td><th style="padding:2px 14px;text-align:right;">kg</th><th style="padding:2px 14px;text-align:right;">g</th></tr>
              <tr><td></td><td style="padding:2px 14px;text-align:right;">${k1}</td><td style="padding:2px 14px;text-align:right;">${g1}</td></tr>
              <tr><td style="padding:2px 6px;">+</td><td style="padding:2px 14px;text-align:right;border-bottom:1.6px solid #111;">${k2}</td><td style="padding:2px 14px;text-align:right;border-bottom:1.6px solid #111;">${g2}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { kg: ansKg, g: ansG },
          solutionHtml: `<b>Answer: ${ansKg} kg ${ansG} g</b> — ${g1} g + ${g2} g = ${totG} g = 1 kg ${ansG} g. Then ${k1} + ${k2} + 1 = ${ansKg} kg.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [89, 96],
      variants: [
        [4500, 15, 'laptop'], [3200, 15, 'tablet'], [2400, 15, 'television'], [6000, 15, 'refrigerator'],
        [4000, 12.5, 'laptop'], [5200, 15, 'washing machine'], [1800, 15, 'printer'], [3600, 15, 'stove'],
        [2800, 15, 'desktop PC'], [4800, 12.5, 'television'], [5000, 15, 'sofa set'], [6400, 12.5, 'laptop'],
        [3000, 15, 'bicycle'], [4200, 15, 'camera'], [2600, 15, 'microwave'], [5600, 15, 'laptop'],
      ],
      render([price, rate, item]) {
        const ans = Number(((price * rate) / 100).toFixed(2));
        const svg = `<svg viewBox="0 0 265 132" width="250" height="124" aria-label="${item} advertisement">
          <polygon points="22,22 126,8 140,78 36,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="29,28 119,16 131,73 41,87" fill="#f8fafc" stroke="#111" stroke-width="1.1"/>
          <polygon points="36,94 140,78 184,108 74,126" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="50,95 138,82 164,101 76,115" fill="#e5e7eb" stroke="#111" stroke-width="0.9"/>
          <rect x="108" y="103" width="20" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1" transform="rotate(-9 118 108)"/>
          <text x="206" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700">$${price}</text>
          <text x="206" y="53" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">plus</text>
          <text x="206" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="15.5" font-weight="700">${rate}% VAT</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A ${item} was advertised as shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Calculate the VAT to be paid.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — ${rate}% of $${price} = (${rate} / 100) &times; $${price} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [101, 143],
      variants: [
        [5, 0], [4, 1], [6, 2], [7, 0], [8, 1], [3, 2], [9, 0], [10, 1],
        [11, 2], [12, 0], [15, 1], [2, 2], [13, 0], [14, 1], [16, 2], [20, 0],
      ],
      render([edge, layout]) {
        const ans = 14 * edge;
        // Three valid 6-face cube nets (each has 14 outer edges)
        const nets = [
          [[0,1],[1,0],[1,1],[1,2],[2,1],[3,1]], // Original cross net (2015 PDF)
          [[0,0],[1,0],[1,1],[1,2],[2,2],[3,2]], // Z-net
          [[0,1],[1,1],[2,0],[2,1],[2,2],[3,1]], // Shifted cross net
        ];
        const cells = nets[layout];
        const has = (c, r) => cells.some(([x, y]) => x === c && y === r);
        const s = 34, ox = 20, oy = 12;
        let rects = '', edges = '';
        cells.forEach(([c, r]) => {
          const x = ox + c * s, y = oy + r * s;
          rects += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="#fff"/>`;
          // Draw solid outer edge, dashed inner edge
          const dirs = [
            [c, r - 1, x, y, x + s, y],
            [c, r + 1, x, y + s, x + s, y + s],
            [c - 1, r, x, y, x, y + s],
            [c + 1, r, x + s, y, x + s, y + s],
          ];
          dirs.forEach(([nc, nr, x1, y1, x2, y2]) => {
            const inner = has(nc, nr);
            edges += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="${inner ? 1.1 : 1.7}" ${inner ? 'stroke-dasharray="4,3"' : ''}/>`;
          });
        });
        const [lc, lr] = cells.reduce((best, cur) => (cur[1] > best[1] ? cur : best), cells[0]);
        const lx = ox + lc * s + s / 2, ly = oy + (lr + 1) * s + 18;
        const svg = `<svg viewBox="0 0 185 142" width="185" height="142" aria-label="Net of a cube">
          ${rects}${edges}
          <text x="${lx}" y="${ly}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${edge} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following net is for a cube with edges of ${edge} cm. Calculate the perimeter of this net.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Every cube net has <b>14</b> outer edges. Perimeter = 14 &times; ${edge} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 102],
      variants: [
        [0], [1], [2], [3], [4], [5], [6], [7],
        [8], [9], [10], [11], [12], [13], [14], [15],
      ],
      render([idx]) {
        const solids = [
          {
            ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'],
            label: 'Triangular-based pyramid (Tetrahedron)',
            svg: '<polygon points="100,14 28,136 172,136" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="64,75 136,75 100,136" fill="none" stroke="#111" stroke-width="1.5"/>',
          },
          {
            ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'],
            label: 'Square-based pyramid',
            svg: '<rect x="76" y="54" width="48" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,54 124,54 100,12" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,102 124,102 100,144" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="76,54 76,102 34,78" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="124,54 124,102 166,78" fill="#fff" stroke="#111" stroke-width="1.5"/>',
          },
          {
            ans: ['cube'],
            label: 'Cube',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="34" y="56" width="32" height="32"/><rect x="66" y="24" width="32" height="32"/><rect x="66" y="56" width="32" height="32"/><rect x="66" y="88" width="32" height="32"/><rect x="98" y="56" width="32" height="32"/><rect x="130" y="56" width="32" height="32"/></g>',
          },
          {
            ans: ['triangular prism'],
            label: 'Triangular prism',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="28" width="84" height="28"/><rect x="58" y="56" width="84" height="28"/><rect x="58" y="84" width="84" height="28"/><polygon points="58,56 58,84 32,70"/><polygon points="142,56 142,84 168,70"/></g>',
          },
          {
            ans: ['cylinder'],
            label: 'Cylinder',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="36" y="52" width="128" height="48"/><circle cx="100" cy="30" r="22"/><circle cx="100" cy="122" r="22"/></g>',
          },
          {
            ans: ['cuboid', 'rectangular prism'],
            label: 'Cuboid (Rectangular prism)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="24" y="58" width="28" height="36"/><rect x="52" y="58" width="52" height="36"/><rect x="52" y="30" width="52" height="28"/><rect x="52" y="94" width="52" height="28"/><rect x="104" y="58" width="28" height="36"/><rect x="132" y="58" width="52" height="36"/></g>',
          },
          {
            ans: ['cone'],
            label: 'Cone',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><path d="M100,18 L156,92 A70,70 0 0 1 44,92 Z"/><circle cx="100" cy="124" r="22"/></g>',
          },
          {
            ans: ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid'],
            label: 'Pentagonal-based pyramid',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="100,48 128,68 117,100 83,100 72,68"/><polygon points="100,48 128,68 134,34"/><polygon points="128,68 117,100 154,96"/><polygon points="117,100 83,100 100,136"/><polygon points="83,100 72,68 46,96"/><polygon points="72,68 100,48 66,34"/></g>',
          },
          {
            ans: ['cube'],
            label: 'Cube (T-net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="52" y="18" width="32" height="32"/><rect x="84" y="18" width="32" height="32"/><rect x="116" y="18" width="32" height="32"/><rect x="84" y="50" width="32" height="32"/><rect x="84" y="82" width="32" height="32"/><rect x="84" y="114" width="32" height="32"/></g>',
          },
          {
            ans: ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron'],
            label: 'Triangular-based pyramid (strip net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><polygon points="22,108 66,108 44,58"/><polygon points="66,108 44,58 88,58"/><polygon points="66,108 110,108 88,58"/><polygon points="110,108 88,58 132,58"/></g>',
          },
          {
            ans: ['triangular prism'],
            label: 'Triangular prism (vertical net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="46" y="42" width="36" height="68"/><rect x="82" y="42" width="36" height="68"/><rect x="118" y="42" width="36" height="68"/><polygon points="82,42 118,42 100,14"/><polygon points="82,110 118,110 100,138"/></g>',
          },
          {
            ans: ['cylinder'],
            label: 'Cylinder (horizontal net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="74" y="20" width="52" height="114"/><circle cx="52" cy="77" r="22"/><circle cx="148" cy="77" r="22"/></g>',
          },
          {
            ans: ['cuboid', 'rectangular prism'],
            label: 'Cuboid (vertical net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="12" width="48" height="24"/><rect x="76" y="36" width="48" height="36"/><rect x="46" y="36" width="30" height="36"/><rect x="124" y="36" width="30" height="36"/><rect x="76" y="72" width="48" height="24"/><rect x="76" y="96" width="48" height="36"/></g>',
          },
          {
            ans: ['square-based pyramid', 'square based pyramid', 'square pyramid'],
            label: 'Square-based pyramid (strip net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="78" y="92" width="44" height="44"/><polygon points="34,92 78,92 56,42"/><polygon points="78,92 122,92 100,42"/><polygon points="122,92 166,92 144,42"/><polygon points="166,92 144,42 188,42"/></g>',
          },
          {
            ans: ['hexagonal prism'],
            label: 'Hexagonal prism',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="28" y="54" width="24" height="44"/><rect x="52" y="54" width="24" height="44"/><rect x="76" y="54" width="24" height="44"/><rect x="100" y="54" width="24" height="44"/><rect x="124" y="54" width="24" height="44"/><rect x="148" y="54" width="24" height="44"/><polygon points="76,54 100,54 112,35 100,16 76,16 64,35"/><polygon points="76,98 100,98 112,117 100,136 76,136 64,117"/></g>',
          },
          {
            ans: ['cube'],
            label: 'Cube (staircase net)',
            svg: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="26" y="28" width="32" height="32"/><rect x="58" y="28" width="32" height="32"/><rect x="58" y="60" width="32" height="32"/><rect x="90" y="60" width="32" height="32"/><rect x="90" y="92" width="32" height="32"/><rect x="122" y="92" width="32" height="32"/></g>',
          },
        ];
        const s = solids[idx];
        return {
          promptHtml: '<p class="q-text">What is the name of the solid shape that can be made with the following net?</p>',
          diagramHtml: `<svg viewBox="0 0 200 152" width="198" height="150" aria-label="Net of a solid shape">${s.svg}</svg>`,
          answer: s.ans,
          solutionHtml: `<b>Answer: ${s.label}</b> — Folding along the interior edges forms a <b>${s.label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'lines',
      syllabusObj: [124],
      variants: [
        [0, 4], [1, 2], [2, 1], [3, 3], [4, 0], [5, 2], [6, 4], [7, 1],
        [8, 6], [9, 5], [10, 2], [11, 1], [12, 0], [13, 4], [14, 2], [15, 1],
      ],
      render([shapeIdx, ans]) {
        // 15x15 subgrid background (150x150, ox=10, oy=10)
        let grid = '';
        for (let i = 0; i <= 15; i++) {
          const p = 10 + i * 10;
          const major = i % 3 === 0;
          grid += `<line x1="${p}" y1="10" x2="${p}" y2="160" stroke="${major ? '#555' : '#bbb'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
          grid += `<line x1="10" y1="${p}" x2="160" y2="${p}" stroke="${major ? '#555' : '#bbb'}" stroke-width="${major ? 1.1 : 0.6}"/>`;
        }
        const shapes = [
          // 0: Original 2015 4-pointed concave star (4 lines)
          '<path d="M40,40 Q85,68 130,40 Q102,85 130,130 Q85,102 40,130 Q68,85 40,40 Z" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 1: Rectangle 9x5 (2 lines)
          '<rect x="40" y="60" width="90" height="50" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 2: Isosceles triangle (1 line)
          '<polygon points="85,30 40,130 130,130" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 3: Equilateral triangle (3 lines)
          '<polygon points="85,33 35,120 135,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 4: Parallelogram (0 lines)
          '<polygon points="50,50 130,50 110,120 30,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 5: Rhombus (2 lines)
          '<polygon points="85,30 125,85 85,140 45,85" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 6: Plus / Swiss cross (4 lines)
          '<polygon points="70,30 100,30 100,70 140,70 140,100 100,100 100,140 70,140 70,100 30,100 30,70 70,70" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 7: Isosceles trapezium (1 line)
          '<polygon points="60,50 110,50 135,120 35,120" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 8: Regular hexagon (6 lines)
          '<polygon points="135,85 110,128 60,128 35,85 60,42 110,42" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 9: Regular pentagon (5 lines)
          '<polygon points="85,32 135,69 116,128 54,128 35,69" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 10: Hourglass / H-shape (2 lines)
          '<polygon points="40,40 130,40 100,85 130,130 40,130 70,85" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 11: Kite (1 line)
          '<polygon points="85,25 125,65 85,145 45,65" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 12: S-like Z-tetromino (0 lines)
          '<polygon points="40,40 100,40 100,70 130,70 130,130 70,130 70,100 40,100" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 13: Square (4 lines)
          '<rect x="40" y="40" width="90" height="90" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 14: Oval / Ellipse (2 lines)
          '<ellipse cx="85" cy="85" rx="55" ry="32" fill="#374151" stroke="#111" stroke-width="1.6"/>',
          // 15: Arrow pointing up (1 line)
          '<polygon points="85,25 130,75 105,75 105,140 65,140 65,75 40,75" fill="#374151" stroke="#111" stroke-width="1.6"/>',
        ];
        const descs = [
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry through the apex',
          '3 lines of symmetry (one from each vertex to the opposite midpoint)',
          'A non-rectangular parallelogram has 0 lines of symmetry',
          '2 lines of symmetry along its two diagonals',
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical line of symmetry down the middle',
          '6 lines of symmetry (3 through opposite vertices, 3 through opposite midpoints)',
          '5 lines of symmetry (one through each vertex)',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry along its main diagonal',
          'Has rotational symmetry only — 0 lines of symmetry',
          '1 vertical, 1 horizontal, and 2 diagonal lines of symmetry',
          '1 vertical and 1 horizontal line of symmetry',
          '1 vertical line of symmetry down the centre',
        ];
        return {
          promptHtml: '<p class="q-text">How many lines of symmetry are there in the following shaded shape?</p>',
          diagramHtml: `<svg viewBox="0 0 170 170" width="168" height="168" aria-label="Shaded shape on grid">${grid}${shapes[shapeIdx]}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} lines</b> — ${descs[shapeIdx]}.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [126, 127],
      variants: [
        ['Tyson', 3, 3, true], ['Nadia', 0, 3, true], ['Devon', 1, 2, true], ['Priya', 2, 1, true],
        ['Marcus', 0, 1, false], ['Asha', 1, 3, false], ['Kyle', 2, 3, true], ['Zara', 3, 1, false],
        ['Rohan', 0, 2, false], ['Maya', 1, 1, true], ['Liam', 2, 2, true], ['Sonia', 3, 2, false],
        ['Andre', 0, 3, false], ['Krystal', 1, 2, false], ['Tariq', 2, 1, false], ['Alana', 3, 1, true],
      ],
      render([name, startIdx, turns, cw], S) {
        const dirs = ['North', 'East', 'South', 'West'];
        const abbr = ['N', 'E', 'S', 'W'];
        const words = ['', 'ONE', 'TWO', 'THREE'];
        const endIdx = ((startIdx + (cw ? turns : -turns)) % 4 + 4) % 4;
        const arc = cw
          ? '<path d="M108,34 Q128,42 128,62" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/><text x="128" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Clockwise</text>'
          : '<path d="M42,34 Q22,42 22,62" fill="none" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/><text x="38" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Anti-clockwise</text>';
        const svg = `<svg viewBox="0 0 170 154" width="166" height="150" aria-label="Compass directions">
          <defs><marker id="cw-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <line x1="75" y1="132" x2="75" y2="28" stroke="#111" stroke-width="1.5" marker-end="url(#cw-a)"/>
          <line x1="26" y1="78" x2="124" y2="78" stroke="#111" stroke-width="1.5"/>
          <text x="75" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
          <text x="134" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <text x="75" y="147" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="15" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
          ${arc}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} is facing ${dirs[startIdx]} and makes ${words[turns]} ${S.frac(1, 4)}-turn${turns > 1 ? 's' : ''} in ${cw ? 'a clockwise' : 'an anti-clockwise'} direction.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">In which direction will ${name} now be facing?</p>`,
          answer: [dirs[endIdx], abbr[endIdx]],
          solutionHtml: `<b>Answer: ${dirs[endIdx]}</b> — Starting at ${dirs[startIdx]}, ${turns} quarter-turn${turns > 1 ? 's' : ''} ${cw ? 'clockwise' : 'anti-clockwise'} ends facing <b>${dirs[endIdx]}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'marbles',
      syllabusObj: [179, 180],
      variants: [
        [39, 8, 4, 16], [42, 10, 7, 12], [50, 14, 9, 11], [36, 6, 8, 13],
        [45, 11, 6, 14], [48, 12, 9, 15], [40, 7, 5, 15], [54, 16, 8, 13],
        [44, 9, 7, 16], [38, 8, 6, 15], [52, 13, 11, 14], [46, 10, 8, 17],
        [41, 7, 9, 12], [49, 15, 6, 14], [35, 5, 7, 14], [55, 12, 10, 16],
      ],
      render([total, raj, carla, sita], S) {
        const tom = total - (raj + carla + sita);
        return {
          promptHtml: `<p class="q-text">Altogether, four pupils own ${total} marbles. Complete the following chart to show the number and tally for Tom&rsquo;s marbles.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Marbles Owned</p>
            <table class="exam-table" style="width:84%;">
              <tr><th>Pupil</th><th>Number of Marbles</th><th>Tally</th></tr>
              <tr><td>Raj</td><td>${raj}</td><td>${S.tally(raj)}</td></tr>
              <tr><td><b>Tom</b></td><td><b>?</b></td><td></td></tr>
              <tr><td>Carla</td><td>${carla}</td><td>${S.tally(carla)}</td></tr>
              <tr><td>Sita</td><td>${sita}</td><td>${S.tally(sita)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: tom,
          solutionHtml: `<b>Answer: ${tom} marbles</b> — ${total} &minus; (${raj} + ${carla} + ${sita}) = ${total} &minus; ${raj + carla + sita} = <b>${tom}</b>. Tally: ${S.tally(tom)}`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'pupils',
      syllabusObj: [180, 182],
      variants: [
        [4, 2, 6, 5], [7, 3, 9, 6], [5, 4, 11, 8], [8, 3, 10, 6],
        [6, 2, 9, 4], [9, 5, 12, 7], [3, 2, 8, 5], [10, 4, 12, 9],
        [6, 3, 8, 7], [5, 1, 7, 4], [8, 5, 13, 9], [7, 2, 10, 6],
        [9, 4, 11, 8], [6, 5, 12, 7], [4, 1, 9, 6], [10, 6, 13, 8],
      ],
      render([v1, v2, v3, v4]) {
        const ans = v3 - v2;
        const cats = [['Hey Jessie', v1], ['Smallville', v2], ['Goodluck Charlie', v3], ['Sam and Cat', v4]];
        const yMax = 14, ox = 48, oy = 28, gw = 260, gh = 168;
        let grid = '';
        for (let v = 0; v <= yMax; v++) {
          const y = oy + gh - (v / yMax) * gh;
          grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="${v % 5 === 0 ? '#555' : '#aaa'}" stroke-width="${v % 5 === 0 ? 1.1 : 0.7}"/>`;
          if (v % 5 === 0) grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${v}</text>`;
        }
        const slot = gw / 4, bw = 34;
        const bars = cats.map(([lbl, val], i) => {
          const x = ox + i * slot + (slot - bw) / 2;
          const h = (val / yMax) * gh, y = oy + gh - h;
          return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="#4b5563" stroke="#111" stroke-width="1.3"/>
            <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 14}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(-38 ${(x + bw / 2).toFixed(1)} ${oy + gh + 14})">${lbl}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 340 278" width="330" height="270" aria-label="Popular TV Shows bar graph">
          <text x="${ox + gw / 2}" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Popular TV Shows</text>
          ${grid}
          <rect x="${ox}" y="${oy}" width="${gw}" height="${gh}" fill="none" stroke="#111" stroke-width="1.3"/>
          ${bars}
          <text x="15" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 15 ${oy + gh / 2})">Number of Children</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The following bar graph represents some TV shows viewed by the pupils in a Standard 3 class.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many <b>more</b> pupils need to view Smallville for it to be as popular as Goodluck Charlie?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pupils</b> — Goodluck Charlie = ${v3} pupils, Smallville = ${v2} pupils; ${v3} &minus; ${v2} = <b>${ans} more pupils</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [2, 7, 8, 4, 1, 3], [3, 5, 6, 2, 1, 4], [1, 3, 4, 5, 2, 5], [4, 2, 3, 3, 3, 4],
        [2, 5, 8, 3, 2, 3], [5, 1, 2, 2, 4, 5], [3, 3, 5, 4, 2, 3], [1, 5, 6, 6, 3, 8],
        [4, 4, 5, 2, 1, 2], [2, 3, 4, 3, 5, 6], [6, 2, 3, 1, 5, 8], [3, 7, 8, 2, 1, 2],
        [5, 3, 4, 1, 2, 3], [2, 5, 6, 4, 2, 5], [3, 1, 3, 5, 5, 6], [4, 7, 10, 2, 3, 4],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const numSum = n1 * (lcm / d1) + n2 * (lcm / d2);
        const extra = Math.floor(numSum / lcm);
        const rem = numSum % lcm;
        const g = gcd(rem, lcm);
        const w = w1 + w2 + extra;
        const rn = rem / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;">${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)}</p>`,
          diagramHtml: '',
          answer: { str, dec: w + rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Whole numbers: ${w1} + ${w2} = ${w1 + w2}. Fractions (LCM ${lcm}): ${n1 * (lcm / d1)}/${lcm} + ${n2 * (lcm / d2)}/${lcm} = ${numSum}/${lcm}${extra ? ` = ${extra} ${rn}/${rd}` : ''}. Total = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'stamps',
      syllabusObj: [18, 19],
      variants: [
        ['Maria', 413, 49], ['Kendra', 385, 64], ['Tasha', 520, 75], ['Nalini', 294, 58],
        ['Sonia', 462, 87], ['Rhea', 615, 96], ['Amina', 348, 45], ['Chantal', 506, 68],
        ['Priya', 429, 73], ['Anika', 376, 52], ['Shania', 584, 89], ['Keisha', 312, 47],
        ['Meera', 451, 66], ['Jada', 640, 85], ['Alisha', 287, 39], ['Dianna', 538, 79],
      ],
      render([name, a, fewer]) {
        const bro = a - fewer;
        const ans = a + bro;
        return {
          promptHtml: `<p class="q-text">${name} has ${a} stamps. Her brother has ${fewer} stamps fewer than she has. How many stamps do they have ALTOGETHER?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} stamps</b> — Brother has ${a} &minus; ${fewer} = ${bro} stamps. Altogether: ${a} + ${bro} = <b>${ans} stamps</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [44, 71, 72],
      variants: [
        [4, 6, [[0,2],[0,3],[0,4],[0,5],[1,4],[1,5]]],
        [4, 5, [[0,2],[0,3],[0,4],[1,3],[1,4]]],
        [4, 5, [[0,1],[0,2],[0,3],[0,4],[1,3],[1,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4]]],
        [5, 4, [[0,0],[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,2],[2,3]]],
        [4, 6, [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,3],[2,4],[3,4],[4,4],[3,3],[2,2],[1,1]]],
        [4, 5, [[0,2],[0,3],[0,4],[1,2],[1,3],[1,4],[2,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3]]],
        [5, 4, [[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,3],[2,4]]],
        [4, 6, [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]]],
        [5, 5, [[0,3],[0,4],[1,3],[1,4],[2,4]]],
        [4, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2]]],
        [5, 5, [[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,1],[2,2],[2,3],[2,4],[3,0],[3,1],[3,2],[3,3],[3,4]]],
      ],
      render([rows, cols, shaded]) {
        const total = rows * cols;
        const cnt = shaded.length;
        const ans = Number((cnt / total).toFixed(2));
        const set = new Set(shaded.map(([r, c]) => `${r},${c}`));
        const s = 30, ox = 8, oy = 8;
        let rects = '';
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            rects += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="${set.has(`${r},${c}`) ? '#4b5563' : '#fff'}" stroke="#111" stroke-width="1.3"/>`;
          }
        }
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Tiled wall grid">${rects}</svg>`;
        return {
          promptHtml: '<p class="q-text">The following diagram shows a wall that is to be covered with identical square tiles. The shaded area is already tiled.</p>',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:8px;">Express the area of the tiled portion as a <b>decimal fraction</b> of the area of the ENTIRE wall.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${cnt} out of ${total} squares are shaded: ${cnt}/${total} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [71, 78],
      variants: [
        [5, 3], [7, 4], [9, 2], [4, 6], [8, 5], [3, 7], [6, 8], [2, 9],
        [1, 5], [7, 6], [9, 4], [8, 3], [6, 2], [4, 9], [5, 7], [3, 8],
      ],
      render([h, t], S) {
        const ans = Number((h / 100 + t / 10).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Express as a SINGLE decimal fraction</p>
            <p class="q-text" style="margin:10px 0 6px 46px;font-size:17px;">${S.frac(h, 100)} + ${S.frac(t, 10)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — ${h}/100 = 0.0${h} and ${t}/10 = 0.${t}. Sum: 0.0${h} + 0.${t} = <b>${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        ['Jerry', 40, 24], ['Amir', 50, 20], ['Tessa', 40, 16], ['Ravi', 60, 24],
        ['Chloe', 50, 30], ['Shane', 80, 32], ['Nisha', 40, 8], ['Kevon', 25, 15],
        ['Sasha', 60, 36], ['Darius', 50, 10], ['Meera', 80, 48], ['Jaden', 100, 44],
        ['Maya', 50, 40], ['Lucas', 40, 32], ['Tara', 80, 16], ['Ethan', 60, 12],
      ],
      render([name, total, red]) {
        const yellow = (total - red) / 2;
        const ans = Math.round((yellow / total) * 100);
        return {
          promptHtml: `<p class="q-text">${name} has ${total} stickers that are either red, yellow or blue in colour. There are ${red} red ones, and equal numbers of blue and yellow.</p>
            <p class="q-text" style="margin-top:6px;">Calculate the percentage of the stickers that are yellow.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Blue + Yellow = ${total} &minus; ${red} = ${total - red}. Yellow = ${total - red} &divide; 2 = ${yellow}. Percentage = (${yellow} / ${total}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95],
      variants: [
        ['Sasha', 55, 135, 'game'], ['Kiran', 60, 120, 'jacket'], ['Maya', 40, 180, 'bicycle'],
        ['Devon', 25, 225, 'skateboard'], ['Priya', 70, 90, 'watch'], ['Tariq', 35, 260, 'tablet'],
        ['Nadia', 45, 220, 'camera'], ['Liam', 20, 360, 'guitar'], ['Zara', 65, 140, 'speaker'],
        ['Andre', 75, 115, 'headset'], ['Asha', 30, 350, 'phone'], ['Kyle', 50, 245, 'scooter'],
        ['Sonia', 80, 110, 'backpack'], ['Rohan', 15, 340, 'bat'], ['Alana', 40, 270, 'dress'],
        ['Marcus', 60, 180, 'console'],
      ],
      render([name, pctUsed, rem, item]) {
        const pctRem = 100 - pctUsed;
        const ans = Math.round((rem * 100) / pctRem);
        return {
          promptHtml: `<p class="q-text">${name} used ${pctUsed}% of savings to buy a ${item}. ${name} has $${rem} remaining. How much was the savings before buying the ${item}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Remaining percentage = 100% &minus; ${pctUsed}% = ${pctRem}%. Since ${pctRem}% = $${rem}, 100% = ($${rem} &divide; ${pctRem}) &times; 100 = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'fishes' }, { key: 'b', label: '(b)', unit: 'fishes' }],
      syllabusObj: [89, 95],
      variants: [
        ['Brian', 120, 25], ['Kevon', 80, 25], ['Ravi', 160, 25], ['Devon', 100, 20],
        ['Tariq', 150, 20], ['Andre', 200, 30], ['Kyle', 90, 10], ['Marcus', 140, 15],
        ['Liam', 180, 25], ['Rohan', 240, 25], ['Shane', 120, 15], ['Jaden', 160, 20],
        ['Lucas', 250, 20], ['Ethan', 110, 10], ['Darius', 200, 35], ['Amir', 140, 30],
      ],
      render([name, sat, decPct]) {
        const dec = Math.round((sat * decPct) / 100);
        const sun = sat - dec;
        const tot = sat + sun;
        return {
          promptHtml: `<p class="q-text">${name} and his father went fishing on the weekend (Saturday and Sunday). They caught ${sat} fishes on Saturday. Their catch decreased by ${decPct}% on Sunday.</p>
            <p class="q-text" style="margin-top:6px;">(a) Calculate the number of fishes that they caught on Sunday? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:4px;">(b) How many fishes did they catch ALTOGETHER on the weekend? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: sun, b: tot },
          solutionHtml: `<b>Answer: (a) ${sun} fishes, (b) ${tot} fishes</b> — (a) ${decPct}% of ${sat} = ${dec}; Sunday = ${sat} &minus; ${dec} = <b>${sun}</b>. (b) Total = ${sat} + ${sun} = <b>${tot}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a)', unit: 'pieces' }, { key: 'b', label: '(b)', unit: 'pieces' }],
      syllabusObj: [45, 68, 69],
      variants: [
        [8, 6, 'SIXTHS', 3, 'Kori'], [6, 8, 'EIGHTHS', 4, 'Maya'], [5, 6, 'SIXTHS', 2, 'Tyson'],
        [7, 8, 'EIGHTHS', 2, 'Nadia'], [9, 6, 'SIXTHS', 3, 'Devon'], [4, 12, 'TWELFTHS', 3, 'Priya'],
        [5, 10, 'TENTHS', 5, 'Kyle'], [6, 12, 'TWELFTHS', 4, 'Zara'], [10, 6, 'SIXTHS', 3, 'Rohan'],
        [7, 10, 'TENTHS', 2, 'Asha'], [8, 8, 'EIGHTHS', 4, 'Liam'], [5, 12, 'TWELFTHS', 6, 'Sonia'],
        [9, 8, 'EIGHTHS', 2, 'Andre'], [6, 10, 'TENTHS', 5, 'Alana'], [7, 12, 'TWELFTHS', 4, 'Tariq'],
        [11, 6, 'SIXTHS', 2, 'Marcus'],
      ],
      render([pizzas, den, denWord, fracDen, child], S) {
        const a = den / fracDen;
        const b = pizzas * den - a;
        return {
          promptHtml: `<p class="q-text">(a) Mummy cuts ${pizzas} pizzas into ${denWord}. ${child} gets ${S.frac(1, fracDen)} of ONE pizza. How many ${denWord} of pizza does ${child} get? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) How many ${denWord} of pizza does mummy have remaining? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a, b },
          solutionHtml: `<b>Answer: (a) ${a}, (b) ${b}</b> — (a) 1/${fracDen} = ${a}/${den}, so ${child} gets <b>${a}</b> ${denWord.toLowerCase()}. (b) Total = ${pizzas} &times; ${den} = ${pizzas * den}; remaining = ${pizzas * den} &minus; ${a} = <b>${b}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Unit' }, { key: 'b', label: '(b) Smaller area' }, { key: 'c', label: '(c) Smaller perimeter' }],
      syllabusObj: [145, 147, 148, 140],
      variants: [
        [5, 5, 3, 8, 'Library', 'Computer Room'],
        [4, 4, 2, 7, 'Library', 'Art Room'],
        [5, 4, 2, 9, 'Music Room', 'Science Lab'],
        [6, 6, 3, 11, 'Hall', 'Computer Room'],
        [5, 5, 2, 11, 'Library', 'Staff Room'],
        [4, 5, 2, 8, 'Office', 'Library'],
        [3, 8, 5, 5, 'Computer Room', 'Library'],
        [2, 7, 4, 4, 'Art Room', 'Library'],
        [2, 9, 5, 4, 'Science Lab', 'Music Room'],
        [3, 10, 6, 6, 'Reading Room', 'Hall'],
        [2, 10, 5, 5, 'Studio', 'Classroom'],
        [4, 6, 2, 10, 'Classroom', 'Studio'],
        [5, 6, 3, 9, 'Library', 'Media Room'],
        [3, 9, 5, 6, 'Media Room', 'Library'],
        [6, 5, 3, 9, 'Canteen', 'Computer Room'],
        [2, 11, 5, 6, 'Lab', 'Library'],
      ],
      render([aw, ah, bw, bh, nameA, nameB]) {
        const cols = Math.max(aw, bw) + 2;
        const rows = ah + bh + 4;
        const cell = 17, ox = 8, oy = 8;
        const aC0 = Math.floor((cols - aw) / 2), aR0 = 1;
        const bC0 = Math.floor((cols - bw) / 2), bR0 = aR0 + ah + 2;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(180, ox * 2 + cols * cell)}" height="${Math.min(310, oy * 2 + rows * cell)}" aria-label="Floor plan grid of rooms A and B">
          <rect x="${ox + aC0 * cell}" y="${oy + aR0 * cell}" width="${aw * cell}" height="${ah * cell}" fill="#374151"/>
          <rect x="${ox + bC0 * cell}" y="${oy + bR0 * cell}" width="${bw * cell}" height="${bh * cell}" fill="#374151"/>
          ${g}
          <rect x="${ox + (aC0 + aw / 2) * cell - 8}" y="${oy + (aR0 + ah / 2) * cell - 9}" width="16" height="17" fill="#fff"/>
          <text x="${ox + (aC0 + aw / 2) * cell}" y="${oy + (aR0 + ah / 2) * cell + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
          <rect x="${ox + (bC0 + bw / 2) * cell - 8}" y="${oy + (bR0 + bh / 2) * cell - 9}" width="16" height="17" fill="#fff"/>
          <text x="${ox + (bC0 + bw / 2) * cell}" y="${oy + (bR0 + bh / 2) * cell + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
        </svg>
        <div style="font-size:13px;font-weight:700;margin-top:4px;">A &ndash; ${nameA} &nbsp;&nbsp;&nbsp; B &ndash; ${nameB}</div>`;
        const areaA = aw * ah, areaB = bw * bh;
        const perA = 2 * (aw + ah), perB = 2 * (bw + bh);
        const smallArea = areaA < areaB ? ['A', nameA, `Room A`, `A (${nameA})`] : ['B', nameB, `Room B`, `B (${nameB})`];
        const smallPer = perA < perB ? ['A', nameA, `Room A`, `A (${nameA})`] : ['B', nameB, `Room B`, `B (${nameB})`];
        return {
          promptHtml: `<p class="q-text">The following diagram represents the floor space of the ${nameA.toLowerCase()} (A) and the ${nameB.toLowerCase()} (B) at Central Government School. The diagram consists of identical squares.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) What is the MOST suitable unit for measuring the area of the floor? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Each floor space has to be covered with carpet. Which room has the SMALLER floor space to be covered? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Which room has the floor with the SMALLER perimeter? <i>(1 mark)</i></p>`,
          answer: {
            a: ['square metres', 'square meters', 'square metre', 'square meter', 'm²', 'm2', 'm^2', 'sq m', 'sq. m', 'sq metres', 'sq meters'],
            b: smallArea,
            c: smallPer,
          },
          solutionHtml: `<b>Answer: (a) square metres (m&sup2;), (b) ${smallArea[0]} (${smallArea[1]}), (c) ${smallPer[0]} (${smallPer[1]})</b> — Room A: ${aw}&times;${ah} (Area = ${areaA}, Perimeter = ${perA}). Room B: ${bw}&times;${bh} (Area = ${areaB}, Perimeter = ${perB}).`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cubes',
      syllabusObj: [159, 160],
      variants: [
        [6, 9, 18, 3], [4, 8, 12, 2], [6, 12, 15, 3], [8, 12, 16, 4],
        [10, 15, 20, 5], [4, 6, 10, 2], [9, 12, 18, 3], [8, 8, 16, 4],
        [6, 9, 12, 3], [4, 10, 14, 2], [5, 10, 25, 5], [6, 12, 18, 3],
        [8, 12, 20, 4], [4, 8, 16, 2], [9, 9, 15, 3], [10, 10, 25, 5],
      ],
      render([h, w, l, s]) {
        const ans = (h / s) * (w / s) * (l / s);
        const svg = `<svg viewBox="0 0 340 124" width="320" height="118" aria-label="Rectangular box and small cube">
          <polygon points="48,20 176,20 218,46 90,46" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="90" y="46" width="128" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="48,20 90,46 90,92 48,66" fill="#f9fafb" stroke="#111" stroke-width="1.3"/>
          <line x1="48" y1="66" x2="176" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="176" y1="20" x2="176" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <line x1="176" y1="66" x2="218" y2="92" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="40" y="48" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
          <text x="64" y="96" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
          <text x="154" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
          <polygon points="264,58 290,58 302,68 276,68" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="276" y="68" width="26" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="264,58 276,68 276,92 264,82" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
          <text x="288" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${s} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following diagram shows a rectangular box with dimensions ${h} cm &times; ${w} cm &times; ${l} cm and a small cube with sides of ${s} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How many small cubes are needed to completely fill the rectangular box?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cubes</b> — (${h} &divide; ${s}) &times; (${w} &divide; ${s}) &times; (${l} &divide; ${s}) = ${h / s} &times; ${w / s} &times; ${l / s} = <b>${ans} cubes</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [152, 153],
      variants: [
        [10, 3, 5, 6], [8, 4, 4, 5], [12, 3, 6, 7], [9, 4, 5, 6],
        [11, 2, 4, 8], [14, 5, 6, 4], [7, 3, 5, 6], [15, 4, 5, 6],
        [10, 5, 6, 4], [12, 4, 3, 8], [8, 3, 6, 7], [13, 3, 5, 5],
        [9, 5, 4, 7], [16, 4, 4, 5], [11, 4, 5, 6], [14, 3, 4, 6],
      ],
      render([topW, stepH, stepW, rightH]) {
        const totalH = stepH + rightH;
        const leftArea = topW * totalH, rightArea = stepW * rightH;
        const ans = leftArea + rightArea;
        const svg = `<svg viewBox="0 0 280 162" width="265" height="154" aria-label="Compound L-shape">
          <polygon points="36,28 166,28 166,72 226,72 226,142 36,142" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <rect x="36" y="28" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="155" y="28" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="36" y="131" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <rect x="215" y="131" width="11" height="11" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="101" y="21" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topW} cm</text>
          <text x="174" y="55" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stepH} cm</text>
          <text x="196" y="88" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stepW} cm</text>
          <text x="234" y="112" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rightH} cm</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Calculate the area of the following shape.</p>',
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Split vertically into two rectangles: Left (${topW} &times; ${totalH} = ${leftArea} cm&sup2;) + Right (${stepW} &times; ${rightH} = ${rightArea} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [96, 97],
      variants: [
        ['Mrs Chin', 6000, 3, 5], ['Mr Singh', 8000, 2, 6], ['Mrs Ali', 5000, 4, 5],
        ['Mr Baptiste', 4000, 3, 8], ['Mrs Joseph', 10000, 2, 4], ['Mr Ramdial', 7500, 4, 6],
        ['Mrs Gomez', 9000, 3, 4], ['Mr Pierre', 6500, 2, 8], ['Mrs Khan', 12000, 3, 5],
        ['Mr Thomas', 4500, 4, 6], ['Mrs Lee', 8500, 2, 4], ['Mr Maharaj', 7000, 5, 4],
        ['Mrs Lewis', 5500, 4, 5], ['Mr Charles', 9500, 2, 6], ['Mrs Persad', 3000, 5, 8],
        ['Mr Garcia', 15000, 2, 5],
      ],
      render([name, P, T, R]) {
        const si = (P * R * T) / 100;
        const ans = P + si;
        return {
          promptHtml: `<p class="q-text">${name} got a loan of $${P} from a credit union. It took ${T} years to repay the loan at the simple interest rate of ${R}% per annum. Calculate the TOTAL amount of money that ${name} repaid.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Simple Interest = ($${P} &times; ${R} &times; ${T}) / 100 = $${si}. Total repaid = $${P} + $${si} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [111, 143],
      variants: [
        [130, 660], [110, 540], [125, 610], [140, 720], [95, 470], [150, 780],
        [120, 600], [85, 430], [160, 820], [105, 510], [135, 690], [115, 590],
        [145, 750], [90, 480], [175, 850], [100, 520],
      ],
      render([ab, perim]) {
        const cd = (perim - 2 * ab) / 2;
        const svg = `<svg viewBox="0 0 185 186" width="175" height="176" aria-label="Kite ABCD">
          <polygon points="94,20 130,66 94,148 58,66" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="72" y1="39" x2="80" y2="47" stroke="#111" stroke-width="1.3"/>
          <line x1="116" y1="39" x2="108" y2="47" stroke="#111" stroke-width="1.3"/>
          <line x1="69" y1="103" x2="80" y2="99" stroke="#111" stroke-width="1.3"/>
          <line x1="71" y1="109" x2="82" y2="105" stroke="#111" stroke-width="1.3"/>
          <line x1="119" y1="103" x2="108" y2="99" stroke="#111" stroke-width="1.3"/>
          <line x1="117" y1="109" x2="106" y2="105" stroke="#111" stroke-width="1.3"/>
          <path d="M94,148 Q90,164 78,172" fill="none" stroke="#111" stroke-width="1.2"/>
          <polygon points="78,172 68,166 68,178" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <polygon points="78,172 88,166 88,178" fill="#fff" stroke="#111" stroke-width="1.1"/>
          <text x="94" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          <text x="48" y="71" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
          <text x="140" y="71" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">C</text>
          <text x="104" y="152" font-family="Times New Roman, serif" font-size="14" font-weight="700">D</text>
          <text x="64" y="42" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ab} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In the following shape, ABCD, the sides AB and BC are both equal to ${ab} cm, and sides AD and CD are equal in length. The perimeter of the shape is ${perim} cm.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Calculate the length of the side CD.</p>`,
          answer: cd,
          solutionHtml: `<b>Answer: CD = ${cd} cm</b> — AB + BC = 2 &times; ${ab} = ${2 * ab} cm. AD + CD = ${perim} &minus; ${2 * ab} = ${perim - 2 * ab} cm. CD = ${perim - 2 * ab} &divide; 2 = <b>${cd} cm</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) One square', unit: 'cm²' }, { key: 'b', label: '(b) Total shaded', unit: 'cm²' }],
      syllabusObj: [147, 150, 153],
      variants: [
        [3, [[2,1],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,2,'tr'],[0,4,'tr'],[1,2,'br'],[1,3,'bl']]],
        [4, [[2,1],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,2,'tr'],[1,2,'br'],[1,3,'bl']]],
        [2, [[1,0],[2,2],[2,3],[3,1],[3,4]], [[0,1,'tr'],[0,4,'tr'],[1,5,'bl'],[3,5,'tl']]],
        [5, [[1,1],[1,4],[2,2],[3,0]], [[0,0,'br'],[0,5,'bl'],[2,4,'tr'],[3,3,'tl']]],
        [3, [[0,1],[1,2],[2,3],[3,4],[3,1]], [[0,3,'tr'],[1,0,'br'],[2,5,'bl'],[3,5,'tl']]],
        [4, [[0,0],[0,5],[2,1],[2,4],[3,2]], [[1,2,'br'],[1,3,'bl'],[3,0,'tr']]],
        [6, [[1,1],[2,2],[3,3]], [[0,0,'tr'],[0,4,'tl'],[1,4,'br'],[2,0,'bl']]],
        [2, [[0,2],[1,1],[1,4],[2,0],[2,5],[3,3]], [[0,0,'br'],[0,5,'bl'],[3,1,'tr'],[3,4,'tl']]],
        [3, [[1,1],[1,2],[2,4],[3,0],[3,5]], [[0,0,'tr'],[0,3,'tr'],[0,5,'tl'],[2,1,'br'],[2,2,'bl']]],
        [5, [[0,1],[2,2],[2,3],[3,0],[3,5]], [[0,4,'bl'],[1,0,'tr'],[1,5,'tl'],[3,2,'br']]],
        [4, [[1,0],[1,5],[2,2],[2,3]], [[0,1,'tr'],[0,4,'tl'],[3,1,'br'],[3,4,'bl'],[3,2,'tr'],[3,3,'tl']]],
        [3, [[0,2],[0,3],[3,1],[3,4]], [[1,1,'br'],[1,4,'bl'],[2,2,'tr'],[2,3,'tl']]],
        [2, [[1,1],[1,2],[1,3],[2,4],[3,0],[3,2],[3,5]], [[0,0,'br'],[0,4,'bl'],[2,1,'tr']]],
        [6, [[0,1],[1,3],[2,0],[3,4]], [[0,5,'bl'],[1,1,'tr'],[2,4,'br'],[3,2,'tl']]],
        [5, [[1,2],[2,1],[2,4],[3,3]], [[0,0,'tr'],[0,2,'tr'],[0,4,'tr'],[1,5,'bl'],[3,0,'br'],[3,5,'tl']]],
        [4, [[0,2],[1,1],[1,4],[2,3],[3,0],[3,5]], [[0,0,'br'],[0,5,'bl'],[2,1,'tr'],[3,2,'tl']]],
      ],
      render([side, fulls, halves]) {
        const s = 34, ox = 8, oy = 8, cols = 6, rows = 4;
        let shapes = '';
        fulls.forEach(([r, c]) => {
          shapes += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="#111"/>`;
        });
        halves.forEach(([r, c, corner]) => {
          const x = ox + c * s, y = oy + r * s;
          const pts = corner === 'tr' ? `${x},${y} ${x + s},${y} ${x + s},${y + s}`
            : corner === 'tl' ? `${x},${y} ${x + s},${y} ${x},${y + s}`
            : corner === 'br' ? `${x + s},${y} ${x + s},${y + s} ${x},${y + s}`
            : `${x},${y} ${x + s},${y + s} ${x},${y + s}`;
          shapes += `<polygon points="${pts}" fill="#111"/>`;
        });
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * s}" y1="${oy}" x2="${ox + c * s}" y2="${oy + rows * s}" stroke="#111" stroke-width="1.3"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * s}" x2="${ox + cols * s}" y2="${oy + r * s}" stroke="#111" stroke-width="1.3"/>`;
        const oneSq = side * side;
        const totSq = fulls.length + halves.length * 0.5;
        const totArea = Number((totSq * oneSq).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The side of each square on the following grid is ${side} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * s} ${oy * 2 + rows * s}" width="${ox * 2 + cols * s}" height="${oy * 2 + rows * s}" aria-label="Shaded grid area">${shapes}${grid}</svg>
            <p class="q-text" style="text-align:left;margin-top:8px;">Complete EACH of the following statements.</p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(a) The area of ONE square on the grid is ________ cm&sup2; <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) The TOTAL shaded area on the grid is ________ cm&sup2; <i>(2 marks)</i></p>`,
          answer: { a: oneSq, b: totArea },
          solutionHtml: `<b>Answer: (a) ${oneSq} cm&sup2;, (b) ${totArea} cm&sup2;</b> — (a) ${side} &times; ${side} = <b>${oneSq} cm&sup2;</b>. (b) ${fulls.length} full squares + ${halves.length} half-squares = ${totSq} squares; ${totSq} &times; ${oneSq} = <b>${totArea} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'bricks', label: '(a) Store A Bricks Price', prefix: '$' },
        { key: 'total', label: '(a) Store A Materials Total', prefix: '$' },
        { key: 'b', label: '(b) Better purchase (Store A or B)' },
      ],
      syllabusObj: [18, 25, 97],
      variants: [
        [4, 30, 700, 50, 5.00, 80, 35, 700, 6.50],
        [5, 32, 650, 40, 6.00, 90, 30, 680, 6.50],
        [6, 28, 720, 60, 4.50, 100, 30, 750, 5.00],
        [4, 35, 680, 50, 5.50, 120, 32, 700, 6.00],
        [3, 40, 600, 80, 4.00, 75, 42, 620, 4.50],
        [5, 36, 750, 40, 5.50, 110, 34, 720, 6.50],
        [4, 34, 700, 60, 5.00, 85, 38, 710, 5.50],
        [6, 30, 640, 50, 6.00, 95, 32, 680, 6.20],
        [5, 30, 720, 60, 4.00, 130, 32, 700, 5.00],
        [4, 32, 660, 80, 5.00, 70, 35, 690, 5.50],
        [3, 38, 620, 50, 6.00, 100, 36, 650, 6.20],
        [5, 28, 700, 40, 5.50, 60, 30, 720, 6.00],
        [4, 36, 680, 60, 4.50, 125, 34, 670, 5.50],
        [6, 32, 740, 50, 5.00, 80, 35, 750, 5.80],
        [5, 34, 690, 80, 4.50, 90, 36, 710, 5.00],
        [4, 30, 760, 50, 6.00, 140, 32, 750, 6.40],
      ],
      render([qC, uCA, sandA, qB, uBA, transA, uCB, sandB, uBB]) {
        const cemA = qC * uCA, brkA = qB * uBA, totA = cemA + sandA + brkA, grandA = totA + transA;
        const cemB = qC * uCB, brkB = qB * uBB, totB = cemB + sandB + brkB;
        const better = grandA < totB ? ['Hardware Store A', 'Store A', 'A'] : ['Hardware Store B', 'Store B', 'B'];
        return {
          promptHtml: `<p class="q-text">Mr Lewis needs to buy some materials. He receives the following cost statements from two hardware stores, A and B, respectively.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 3px;">HARDWARE STORE A</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Quantity</th><th>Material</th><th>Unit Cost</th><th>Price</th></tr>
              <tr><td>${qC}</td><td>Bags of cement</td><td>$${uCA.toFixed(2)}</td><td>$${cemA.toFixed(2)}</td></tr>
              <tr><td>1</td><td>Load of sand</td><td>$${sandA.toFixed(2)}</td><td>$${sandA.toFixed(2)}</td></tr>
              <tr><td>${qB}</td><td>Bricks</td><td>$${uBA.toFixed(2)}</td><td>_______</td></tr>
              <tr><td colspan="2"></td><td><b>Total</b></td><td>_______</td></tr>
            </table>
            <div style="text-align:center;font-weight:700;border:1.2px solid #111;width:62%;margin:6px auto;padding:4px;">Transportation $${transA.toFixed(2)}</div>
            <p class="q-text" style="text-align:center;font-weight:700;margin:10px 0 3px;">HARDWARE STORE B</p>
            <table class="exam-table" style="width:88%;">
              <tr><th>Quantity</th><th>Material</th><th>Unit Cost</th><th>Price</th></tr>
              <tr><td>${qC}</td><td>Bags of cement</td><td>$${uCB.toFixed(2)}</td><td>$${cemB.toFixed(2)}</td></tr>
              <tr><td>1</td><td>Load of sand</td><td>$${sandB.toFixed(2)}</td><td>$${sandB.toFixed(2)}</td></tr>
              <tr><td>${qB}</td><td>Bricks</td><td>$${uBB.toFixed(2)}</td><td>$${brkB.toFixed(2)}</td></tr>
              <tr><td colspan="2"></td><td><b>Total</b></td><td>$${totB.toFixed(2)}</td></tr>
            </table>
            <div style="text-align:center;font-weight:700;border:1.2px solid #111;width:68%;margin:6px auto;padding:4px;">Transportation Free! Free! Free!</div>
            <p class="q-text" style="margin-top:8px;">(a) Complete the bill statement for the materials from Hardware Store A. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:4px;">(b) The hardware store MUST transport the materials. Which hardware store offers Mr Lewis the better purchase? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { bricks: brkA, total: totA, b: better },
          solutionHtml: `<b>Answer: (a) Bricks = $${brkA.toFixed(2)}, Total = $${totA.toFixed(2)}; (b) ${better[0]}</b> — Store A with transport: $${totA.toFixed(2)} + $${transA.toFixed(2)} = $${grandA.toFixed(2)} vs Store B: $${totB.toFixed(2)}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[1,4],[1,5],[2,5],[4,7],[6,7],[6,5],[8,4]],
        [[1,4],[2,6],[4,6],[4,7],[6,7],[7,5],[8,4]],
        [[1,4],[1,6],[3,6],[5,7],[7,5],[8,4]],
        [[2,4],[2,6],[3,6],[5,7],[6,7],[6,5],[8,4]],
        [[1,4],[2,5],[2,7],[5,7],[6,6],[7,6],[8,4]],
        [[1,4],[1,5],[3,7],[5,7],[5,5],[7,5],[8,4]],
        [[1,4],[3,6],[3,7],[6,7],[6,6],[8,4]],
        [[1,4],[2,5],[4,5],[4,7],[7,7],[7,5],[8,4]],
        [[2,4],[1,6],[3,7],[6,7],[7,5],[8,4]],
        [[1,4],[1,6],[4,6],[4,7],[6,7],[7,4]],
        [[1,4],[2,6],[3,5],[5,7],[7,6],[8,4]],
        [[1,4],[1,5],[2,5],[2,7],[5,7],[7,5],[8,4]],
        [[2,4],[2,5],[4,7],[6,6],[7,6],[8,4]],
        [[1,4],[3,5],[3,7],[5,7],[7,5],[8,4]],
        [[1,4],[1,6],[2,7],[5,7],[5,6],[7,5],[8,4]],
        [[1,4],[2,5],[3,7],[6,7],[6,5],[7,5],[8,4]],
      ],
      render(botPts) {
        // Horizontal line of symmetry AB at row = 4 on a 9x8 grid (cols 0..9, rows 0..8)
        const topPts = botPts.map(([c, r]) => [c, 8 - r]);
        const cell = 28, ox = 16, oy = 14, cols = 9, rows = 8;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const abY = oy + 4 * cell;
        return {
          promptHtml: '<p class="q-text">In the following diagram, the dotted line AB is a line of symmetry for the incomplete shaded shape. Complete the drawing of the shape (click grid points above line AB).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${ox * 2 + cols * cell}" height="${oy * 2 + rows * cell}" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="9" data-maxr="4">
            <polygon points="${toStr(botPts)}" fill="#6b7280"/>
            ${g}
            <line x1="${ox - 4}" y1="${abY}" x2="${ox + cols * cell + 4}" y2="${abY}" stroke="#111" stroke-width="2.2" stroke-dasharray="5,4"/>
            <text x="${ox + 4}" y="${abY - 5}" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <text x="${ox + cols * cell - 14}" y="${abY - 5}" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
            <polyline points="${toStr(botPts)}" fill="none" stroke="#111" stroke-width="2.2"/>
            <polyline class="sym-sol" points="${toStr(topPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${4 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: topPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect each vertex above the horizontal line AB (row 4): ${topPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Missing faces to draw' }, { key: 'b', label: '(b) Number of edges', unit: 'edges' }],
      syllabusObj: [101, 102],
      variants: [
        ['triangular prism', 9, 0], ['cuboid', 12, 1], ['cube', 12, 2], ['square-based pyramid', 8, 3],
        ['triangular-based pyramid', 6, 4], ['pentagonal prism', 15, 5], ['hexagonal prism', 18, 6],
        ['pentagonal-based pyramid', 10, 7], ['triangular prism', 9, 8], ['cuboid', 12, 9],
        ['cube', 12, 10], ['square-based pyramid', 8, 11], ['hexagonal-based pyramid', 12, 12],
        ['triangular prism', 9, 13], ['cuboid', 12, 14], ['cube', 12, 15],
      ],
      render([solid, edges, idx]) {
        const nets = [
          // 0: Original 2015 triangular prism (3 rectangles, missing 2 triangles)
          {
            inc: '<rect x="58" y="22" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="50" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="78" width="110" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="58,50 58,78 30,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="168,50 168,78 196,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 congruent triangles on opposite ends (left and right of the middle rectangle)',
          },
          // 1: Cuboid missing 2 end rectangles
          {
            inc: '<rect x="58" y="12" width="100" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="36" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="64" width="100" height="24" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="58" y="88" width="100" height="28" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<rect x="34" y="36" width="24" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="158" y="36" width="24" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 rectangular end faces on opposite sides',
          },
          // 2: Cube missing 2 squares
          {
            inc: '<rect x="44" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="76" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="108" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="140" y="48" width="32" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<rect x="76" y="16" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><rect x="76" y="80" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 square faces (one above and one below the strip)',
          },
          // 3: Square-based pyramid missing 2 triangles
          {
            inc: '<rect x="88" y="44" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="88,44 132,44 110,12" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="88,88 132,88 110,120" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="88,44 88,88 56,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="132,44 132,88 164,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining left and right sides of the square base',
          },
          // 4: Triangular-based pyramid missing 1 triangle
          {
            inc: '<polygon points="82,82 138,82 110,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="82,82 110,34 54,34" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="138,82 110,34 166,34" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            sol: '<polygon points="82,82 138,82 110,126" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 equilateral triangle on the bottom edge',
          },
          // 5: Pentagonal prism missing 2 pentagons
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="35" y="42" width="30" height="46"/><rect x="65" y="42" width="30" height="46"/><rect x="95" y="42" width="30" height="46"/><rect x="125" y="42" width="30" height="46"/><rect x="155" y="42" width="30" height="46"/></g>',
            sol: '<polygon points="95,42 125,42 134,20 110,6 86,20" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="95,88 125,88 134,110 110,124 86,110" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 regular pentagons (one on top and one on bottom)',
          },
          // 6: Hexagonal prism missing 2 hexagons
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><rect x="32" y="44" width="26" height="42"/><rect x="58" y="44" width="26" height="42"/><rect x="84" y="44" width="26" height="42"/><rect x="110" y="44" width="26" height="42"/><rect x="136" y="44" width="26" height="42"/><rect x="162" y="44" width="26" height="42"/></g>',
            sol: '<polygon points="84,44 110,44 122,26 110,8 84,8 72,26" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="84,86 110,86 122,104 110,122 84,122 72,104" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 regular hexagons (one on top and one on bottom)',
          },
          // 7: Pentagonal-based pyramid missing 2 triangles
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="110,36 138,56 127,90 93,90 82,56"/><polygon points="110,36 138,56 144,24"/><polygon points="127,90 93,90 110,122"/><polygon points="82,56 110,36 76,24"/></g>',
            sol: '<polygon points="138,56 127,90 162,84" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="93,90 82,56 58,84" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining 2 sides of the pentagon',
          },
          // 8: Triangular prism vertical strip
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="64" y="34" width="32" height="62"/><rect x="96" y="34" width="32" height="62"/><rect x="128" y="34" width="32" height="62"/></g>',
            sol: '<polygon points="96,34 128,34 112,8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="96,96 128,96 112,122" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on top and bottom of the middle rectangle',
          },
          // 9: Cuboid missing 1 face
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="40" y="48" width="28" height="34"/><rect x="68" y="48" width="52" height="34"/><rect x="68" y="20" width="52" height="28"/><rect x="68" y="82" width="52" height="28"/><rect x="120" y="48" width="28" height="34"/></g>',
            sol: '<rect x="148" y="48" width="52" height="34" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 remaining large rectangular face on the right',
          },
          // 10: Cube missing 1 square (5 squares shown)
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="44" y="48" width="32" height="32"/><rect x="76" y="16" width="32" height="32"/><rect x="76" y="48" width="32" height="32"/><rect x="76" y="80" width="32" height="32"/><rect x="108" y="48" width="32" height="32"/></g>',
            sol: '<rect x="140" y="48" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 remaining square face on the right end',
          },
          // 11: Square-based pyramid missing 1 triangle
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="88" y="44" width="44" height="44"/><polygon points="88,44 132,44 110,12"/><polygon points="88,88 132,88 110,120"/><polygon points="88,44 88,88 56,66"/></g>',
            sol: '<polygon points="132,44 132,88 164,66" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 triangle on the right side of the square base',
          },
          // 12: Hexagonal-based pyramid missing 2 triangles
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.4"><polygon points="94,40 126,40 142,66 126,92 94,92 78,66"/><polygon points="94,40 126,40 110,12"/><polygon points="126,40 142,66 164,42"/><polygon points="126,92 94,92 110,120"/><polygon points="78,66 94,40 56,42"/></g>',
            sol: '<polygon points="142,66 126,92 164,90" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/><polygon points="94,92 78,66 56,90" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 2 triangles on the remaining 2 lower sides of the hexagon',
          },
          // 13: Triangular prism missing 1 triangle
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="58" y="22" width="106" height="28"/><rect x="58" y="50" width="106" height="28"/><rect x="58" y="78" width="106" height="28"/><polygon points="58,50 58,78 30,64"/></g>',
            sol: '<polygon points="164,50 164,78 192,64" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 matching triangle on the right end',
          },
          // 14: Cuboid T-net missing 1 end
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="76" y="14" width="48" height="22"/><rect x="76" y="36" width="48" height="28"/><rect x="44" y="36" width="32" height="28"/><rect x="76" y="64" width="48" height="22"/><rect x="76" y="86" width="48" height="28"/></g>',
            sol: '<rect x="124" y="36" width="32" height="28" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 rectangular end face on the right side',
          },
          // 15: Cube Z-net missing 1 square
          {
            inc: '<g fill="#fff" stroke="#111" stroke-width="1.5"><rect x="40" y="20" width="32" height="32"/><rect x="72" y="20" width="32" height="32"/><rect x="72" y="52" width="32" height="32"/><rect x="72" y="84" width="32" height="32"/><rect x="104" y="84" width="32" height="32"/></g>',
            sol: '<rect x="136" y="84" width="32" height="32" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>',
            desc: 'Draw 1 square face on the bottom-right end',
          },
        ];
        const n = nets[idx];
        return {
          promptHtml: '<p class="q-text">(a) The following diagram is incomplete.</p>',
          diagramHtml: `<svg viewBox="0 0 220 132" width="220" height="132" aria-label="Incomplete net of ${solid}">${n.inc}</svg>
            <p class="q-text" style="text-align:left;margin-top:6px;">Complete the diagram to represent the net of a ${solid}. <i>(1 mark — describe/sketch &amp; check solution)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(b) How many edges does a ${solid} have? <i>(1 mark)</i></p>`,
          answer: { a: null, b: edges },
          solutionHtml: `<b>Answer: (a)</b> ${n.desc}.<br><svg viewBox="0 0 220 132" width="190" height="114" style="margin-top:4px;">${n.inc}${n.sol}</svg><br><b>(b) ${edges} edges</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Equilateral' }, { key: 'b', label: '(b) At least 1 line of symmetry' }],
      syllabusObj: [115, 116, 124],
      variants: [
        [[12,12,10,'iso'], [12,13,5,'rgt'], [12,12,12,'equ']],
        [[9,9,9,'equ'], [8,10,6,'rgt'], [9,9,6,'iso']],
        [[15,17,8,'rgt'], [14,14,14,'equ'], [14,14,9,'iso']],
        [[10,10,7,'iso'], [10,10,10,'equ'], [12,15,9,'rgt']],
        [[8,8,8,'equ'], [11,11,7,'iso'], [12,13,5,'rgt']],
        [[4,5,3,'rgt'], [7,7,5,'iso'], [7,7,7,'equ']],
        [[15,15,11,'iso'], [15,17,8,'rgt'], [15,15,15,'equ']],
        [[11,11,11,'equ'], [6,10,8,'rgt'], [11,11,8,'iso']],
        [[24,25,7,'rgt'], [13,13,13,'equ'], [13,13,9,'iso']],
        [[16,16,10,'iso'], [16,16,16,'equ'], [15,17,8,'rgt']],
        [[6,6,6,'equ'], [9,9,5,'iso'], [8,10,6,'rgt']],
        [[12,15,9,'rgt'], [10,10,6,'iso'], [10,10,10,'equ']],
        [[18,18,12,'iso'], [12,13,5,'rgt'], [18,18,18,'equ']],
        [[14,14,14,'equ'], [4,5,3,'rgt'], [14,14,10,'iso']],
        [[8,10,6,'rgt'], [20,20,20,'equ'], [20,20,14,'iso']],
        [[13,13,8,'iso'], [13,13,13,'equ'], [24,25,7,'rgt']],
      ],
      render([p, q, r]) {
        const list = [['P', p], ['Q', q], ['R', r]];
        const eqLbl = list.find(([, t]) => t[3] === 'equ')[0];
        const symLbls = list.filter(([, t]) => t[3] !== 'rgt').map(([l]) => l);
        const drawTri = (lbl, [a, b, c, kind]) => {
          if (kind === 'rgt') {
            return `<svg viewBox="0 0 180 118" width="166" height="108" aria-label="Triangle ${lbl}">
              <polygon points="52,14 52,92 132,92" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="52" y="80" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="76" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
              <text x="45" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a} cm</text>
              <text x="104" y="48" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b} cm</text>
              <text x="92" y="109" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c} cm</text>
            </svg>`;
          }
          const topY = kind === 'iso' ? 12 : 20;
          const xL = kind === 'iso' ? 54 : 46, xR = kind === 'iso' ? 126 : 134;
          return `<svg viewBox="0 0 180 118" width="166" height="108" aria-label="Triangle ${lbl}">
            <polygon points="90,${topY} ${xL},94 ${xR},94" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="90" y="72" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${lbl}</text>
            <text x="${xL - 4}" y="58" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${a} cm</text>
            <text x="${xR + 4}" y="58" font-family="Times New Roman, serif" font-size="13" font-weight="700">${b} cm</text>
            <text x="90" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c} cm</text>
          </svg>`;
        };
        const [s1, s2] = symLbls;
        return {
          promptHtml: '<p class="q-text">Three triangles, P, Q and R are shown below.</p>',
          diagramHtml: `<div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;">${drawTri('P', p)}${drawTri('Q', q)}${drawTri('R', r)}</div>
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Which of the triangles is equilateral? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Which of the triangles have AT LEAST ONE line of symmetry? <i>(2 marks)</i></p>`,
          answer: {
            a: [eqLbl, `Triangle ${eqLbl}`],
            b: [`${s1} and ${s2}`, `${s2} and ${s1}`, `${s1}, ${s2}`, `${s2}, ${s1}`, `${s1}${s2}`, `${s2}${s1}`, `${s1} & ${s2}`, `${s2} & ${s1}`],
          },
          solutionHtml: `<b>Answer: (a) ${eqLbl}, (b) ${s1} and ${s2}</b> — Triangle ${eqLbl} has all 3 sides equal (equilateral, 3 lines of symmetry). The isosceles triangle has 1 line of symmetry, while the scalene right-angled triangle has 0.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle type' },
        { key: 'b', label: '(b) Parallel sides' },
        { key: 'c', label: '(c) Diagonal line' },
      ],
      syllabusObj: [111, 128, 108],
      variants: [
        ['ABCD', 2, 'Acute', 0], ['ABCD', 1, 'Obtuse', 0], ['ABCD', 0, 'Right-angled', 0], ['ABCD', 3, 'Right-angled', 0],
        ['PQRS', 2, 'Acute', 1], ['PQRS', 1, 'Obtuse', 1], ['PQRS', 0, 'Right-angled', 1], ['PQRS', 3, 'Right-angled', 1],
        ['EFGH', 2, 'Acute', 2], ['EFGH', 1, 'Obtuse', 2], ['EFGH', 0, 'Right-angled', 2], ['EFGH', 3, 'Right-angled', 2],
        ['WXYZ', 2, 'Acute', 3], ['WXYZ', 1, 'Obtuse', 3], ['WXYZ', 0, 'Right-angled', 3], ['WXYZ', 3, 'Right-angled', 3],
      ],
      render([vNames, askIdx, angAns, orient]) {
        const [v0, v1, v2, v3] = vNames.split('');
        // 4 orientations of right trapezium on 8x5 grid (cell=28)
        const cell = 28, ox = 10, oy = 10, cols = 8, rows = 5;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.9"/>`;
        const layouts = [
          // 0: Original 2015 right-trapezium: A(1,1), B(5,1), C(7,4), D(1,4); parallel: AB & DC
          { pts: [[1,1],[5,1],[7,4],[1,4]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[-12,-4],[8,-4],[10,14],[-12,14]] },
          // 1: Mirrored horizontally: P(7,1), Q(3,1), R(1,4), S(7,4); parallel: PQ & SR
          { pts: [[7,1],[3,1],[1,4],[7,4]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[10,-4],[-12,-4],[-12,14],[10,14]] },
          // 2: Upside down: E(1,4), F(5,4), G(7,1), H(1,1); parallel: EF & HG
          { pts: [[1,4],[5,4],[7,1],[1,1]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[-12,14],[8,14],[10,-4],[-12,-4]] },
          // 3: Upside down mirrored: W(7,4), X(3,4), Y(1,1), Z(7,1); parallel: WX & ZY
          { pts: [[7,4],[3,4],[1,1],[7,1]], par: [v0 + v1, v3 + v2], diags: [v0 + v2, v1 + v3], lblOff: [[10,14],[-12,14],[-12,-4],[10,-4]] },
        ];
        const L = layouts[orient];
        const pStr = L.pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const lbls = L.pts.map(([c, r], i) => `<text x="${ox + c * cell + L.lblOff[i][0]}" y="${oy + r * cell + L.lblOff[i][1]}" font-family="Times New Roman, serif" font-size="14" font-weight="700">${vNames[i]}</text>`).join('');
        const [p1, p2] = L.par;
        const rev = (s) => s[1] + s[0];
        const parRe = new RegExp(`^(${p1}|${rev(p1)})\\s*(and|&|,|\\s)+\\s*(${p2}|${rev(p2)})$|^(${p2}|${rev(p2)})\\s*(and|&|,|\\s)+\\s*(${p1}|${rev(p1)})$`, 'i');
        const [d1, d2] = L.diags;
        const diagOpts = [d1, d2, rev(d1), rev(d2), new RegExp(`\\b(${d1}|${rev(d1)}|${d2}|${rev(d2)})\\b`, 'i')];
        const angOpts = angAns === 'Right-angled' ? ['Right-angled', 'Right', 'Right angle', 'Right-angle'] : [angAns];
        const diagSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="244" height="160" aria-label="Trapezium ${vNames}">
          <polygon points="${pStr}" fill="#4b5563"/>${grid}
          <polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.8"/>${lbls}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="210" height="138">
          <polygon points="${pStr}" fill="#e5e7eb"/>${grid}
          <polygon points="${pStr}" fill="none" stroke="#111" stroke-width="1.6"/>
          <line x1="${ox + L.pts[0][0] * cell}" y1="${oy + L.pts[0][1] * cell}" x2="${ox + L.pts[2][0] * cell}" y2="${oy + L.pts[2][1] * cell}" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="5,3"/>
          ${lbls}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The following diagram shows a flat shaded shape, ${vNames}.</p>`,
          diagramHtml: `${diagSvg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Choose the word from the following list which BEST describes the angle at ${vNames[askIdx]}: <b>Acute</b> &nbsp;&bull;&nbsp; <b>Right-angled</b> &nbsp;&bull;&nbsp; <b>Obtuse</b> &nbsp;&bull;&nbsp; <b>Reflex</b> <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Identify the TWO sides of ${vNames} which are PARALLEL to each other (e.g. ${p1} and ${p2}). <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Name ONE diagonal line that divides ${vNames} into TWO triangles (e.g. ${d1} or ${d2}). <i>(1 mark)</i></p>`,
          answer: { a: angOpts, b: [`${p1} and ${p2}`, parRe], c: diagOpts },
          solutionHtml: `<b>Answer: (a) ${angAns}, (b) ${p1} and ${p2}, (c) Diagonal ${d1} or ${d2}</b>.<br>${solSvg}`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', unit: 'pupils',
      syllabusObj: [188, 189],
      variants: [
        [17, 18, 17, 21, 19], [15, 20, 18, 22, 18], [14, 16, 19, 17, 17], [20, 24, 21, 19, 22],
        [12, 15, 16, 14, 15], [18, 22, 20, 25, 21], [16, 19, 15, 20, 18], [22, 25, 23, 21, 24],
        [13, 17, 14, 18, 16], [19, 21, 18, 24, 20], [15, 18, 17, 16, 17], [21, 23, 19, 22, 21],
        [16, 14, 18, 20, 17], [24, 20, 22, 26, 23], [11, 14, 13, 15, 14], [18, 19, 21, 22, 20],
      ],
      render([cJ, cL, cM, cN, mean]) {
        const tot = mean * 5;
        const known = cJ + cL + cM + cN;
        const ans = tot - known;
        return {
          promptHtml: `<p class="q-text">The following incomplete table shows the number of Standard 4 pupils in a school who qualified for the Mental Mathematics Competition.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Mathematics Competition</p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Standard 4</th><th>Number of Pupils who Qualified</th></tr>
              <tr><td>4J</td><td>${cJ}</td></tr>
              <tr><td><b>4K</b></td><td><b>?</b></td></tr>
              <tr><td>4L</td><td>${cL}</td></tr>
              <tr><td>4M</td><td>${cM}</td></tr>
              <tr><td>4N</td><td>${cN}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">The mean number of pupils who qualified from Standard 4 is ${mean}. How many pupils qualified from Standard 4K?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pupils</b> — Total for 5 classes = ${mean} &times; 5 = ${tot}. Sum of 4 known classes = ${cJ} + ${cL} + ${cM} + ${cN} = ${known}. Standard 4K = ${tot} &minus; ${known} = <b>${ans} pupils</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Suri\'s total', unit: 'points' },
        { key: 'bs', label: '(b) Stripes strikes' },
        { key: 'bs_pts', label: '(b) Stripes score', unit: 'points' },
        { key: 'bb', label: '(b) Black strikes' },
        { key: 'bb_pts', label: '(b) Black score', unit: 'points' },
        { key: 'c', label: '(c) Lowest possible score', unit: 'points' },
      ],
      syllabusObj: [25, 31],
      variants: [
        // [pS, pD, pB, suriS, suriD, suriB, maliS, maliD, maliB] (total strikes = 6)
        [10, 20, 30, 2, 3, 1, 1, 1, 4],
        [10, 20, 30, 3, 2, 1, 2, 1, 3],
        [10, 20, 30, 1, 3, 2, 3, 1, 2],
        [10, 20, 30, 2, 2, 2, 1, 2, 3],
        [5, 10, 15, 2, 3, 1, 1, 1, 4],
        [5, 10, 15, 1, 2, 3, 2, 1, 3],
        [10, 15, 25, 2, 2, 2, 1, 2, 3],
        [10, 25, 40, 3, 2, 1, 2, 1, 3],
        [5, 15, 25, 2, 3, 1, 1, 2, 3],
        [20, 30, 40, 2, 1, 3, 3, 1, 2],
        [10, 20, 40, 3, 1, 2, 2, 1, 3],
        [5, 15, 20, 1, 3, 2, 2, 2, 2],
        [10, 30, 50, 2, 2, 2, 1, 1, 4],
        [15, 25, 35, 3, 2, 1, 2, 1, 3],
        [10, 20, 30, 4, 1, 1, 2, 2, 2],
        [5, 10, 20, 2, 3, 1, 1, 2, 3],
      ],
      render([pS, pD, pB, sS, sD, sB, mS, mD, mB]) {
        const words = ['zero', 'one', 'two', 'three', 'four', 'five'];
        const suriTot = sS * pS + sD * pD + sB * pB;
        const mS_pts = mS * pS, mD_pts = mD * pD, mB_pts = mB * pB;
        const maliTot = mS_pts + mD_pts + mB_pts;
        const lowest = 4 * pS + 1 * pD + 1 * pB;
        const svg = `<svg viewBox="0 0 285 112" width="280" height="110" aria-label="Dartboard">
          <defs>
            <pattern id="d-str" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#444" stroke-width="2"/>
            </pattern>
            <pattern id="d-dot" width="7" height="7" patternUnits="userSpaceOnUse">
              <circle cx="3.5" cy="3.5" r="1.5" fill="#111"/>
            </pattern>
          </defs>
          <circle cx="58" cy="56" r="50" fill="url(#d-str)" stroke="#111" stroke-width="1.5"/>
          <circle cx="58" cy="56" r="32" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="58" cy="56" r="32" fill="url(#d-dot)" stroke="#111" stroke-width="1.3"/>
          <circle cx="58" cy="56" r="13" fill="#111"/>
          <text x="128" y="38" font-family="Times New Roman, serif" font-size="14" font-weight="700">Stripes = ${pS} points</text>
          <text x="128" y="60" font-family="Times New Roman, serif" font-size="14" font-weight="700">Dots = ${pD} points</text>
          <text x="128" y="82" font-family="Times New Roman, serif" font-size="14" font-weight="700">Black = ${pB} points</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">Suri and Mali played a game of darts. Each made six strikes. The following diagram shows the number of points earned for striking the patterns on the dart board.</p>',
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Suri made ${words[sS]} strike${sS > 1 ? 's' : ''} on stripes, ${words[sD]} on dots and ${words[sB]} on black. What is her TOTAL score? <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:8px;">(b) Mali scored ${maliTot} points by striking each pattern AT LEAST ONCE. Complete the following score sheet to show how she scored ${maliTot} points. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:72%;margin-top:6px;">
              <tr><th>Pattern</th><th>Number of Strikes</th><th>Score</th></tr>
              <tr><td>Stripes</td><td>______</td><td>______</td></tr>
              <tr><td>Dots</td><td>${mD}</td><td>${mD_pts}</td></tr>
              <tr><td>Black</td><td>______</td><td>______</td></tr>
              <tr><td><b>Total</b></td><td><b>6</b></td><td><b>${maliTot}</b></td></tr>
            </table>
            <p class="q-text" style="text-align:left;margin-top:8px;">(c) What is the LOWEST score possible if in the six strikes, a player hits EACH pattern at LEAST ONCE? <i>(1 mark)</i></p>`,
          answer: { a: suriTot, bs: mS, bs_pts: mS_pts, bb: mB, bb_pts: mB_pts, c: lowest },
          solutionHtml: `<b>Answer: (a) ${suriTot} pts; (b) Stripes: ${mS} (${mS_pts} pts), Black: ${mB} (${mB_pts} pts); (c) ${lowest} pts</b> — (a) ${sS}&times;${pS} + ${sD}&times;${pD} + ${sB}&times;${pB} = ${suriTot}. (b) Remaining ${6 - mD} strikes must total ${maliTot - mD_pts} pts &rarr; ${mS} Stripes + ${mB} Black. (c) 4 Stripes + 1 Dots + 1 Black = ${lowest}.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Square numbers' },
        { key: 'b', label: '(b) Square root' },
        { key: 'c', label: '(c) Two numbers' },
      ],
      syllabusObj: [11, 12, 13, 37],
      variants: [
        // [boxNums(6), sq1, sq2, sqrtBase, prodTargetBase, p1, p2]
        // Ensure ONLY sq1, sq2 in box are squares; ONLY p1*p2 === prodTargetBase^2!
        [[6, 36, 11, 21, 49, 24], 36, 49, 11, 12, 6, 24],
        [[5, 25, 13, 18, 64, 20], 25, 64, 13, 10, 5, 20],
        [[3, 16, 7, 15, 81, 12], 16, 81, 7, 6, 3, 12],
        [[8, 36, 14, 22, 100, 18], 36, 100, 14, 12, 8, 18],
        [[2, 49, 10, 14, 64, 32], 49, 64, 10, 8, 2, 32],
        [[6, 25, 15, 19, 121, 54], 25, 121, 15, 18, 6, 54],
        [[3, 64, 12, 17, 144, 27], 64, 144, 12, 9, 3, 27],
        [[5, 16, 8, 13, 49, 45], 16, 49, 8, 15, 5, 45],
        [[2, 81, 11, 23, 100, 50], 81, 100, 11, 10, 2, 50],
        [[6, 49, 13, 17, 121, 24], 49, 121, 13, 12, 6, 24],
        [[8, 25, 12, 21, 144, 32], 25, 144, 12, 16, 8, 32],
        [[3, 36, 10, 19, 81, 48], 36, 81, 10, 12, 3, 48],
        [[2, 16, 7, 15, 121, 18], 16, 121, 7, 6, 2, 18],
        [[5, 64, 14, 26, 81, 20], 64, 81, 14, 10, 5, 20],
        [[7, 36, 13, 19, 100, 28], 36, 100, 13, 14, 7, 28],
        [[2, 25, 6, 11, 49, 32], 25, 49, 6, 8, 2, 32],
      ],
      render([box, sq1, sq2, rb, pb, p1, p2]) {
        const pairRe = (x, y) => new RegExp(`^(${x}\\s*(and|&|,|\\s)+\\s*${y}|${y}\\s*(and|&|,|\\s)+\\s*${x})$`, 'i');
        return {
          promptHtml: `<p class="q-text">Use the numbers given in the box below to complete the statements which follow.</p>
            <div style="border:1.4px solid #111;width:190px;margin:10px auto;padding:10px 14px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center;font-weight:700;font-size:15.5px;">
              ${box.map((n) => `<span>${n}</span>`).join('')}
            </div>
            <p class="q-text" style="margin-top:8px;">(a) The SQUARE numbers in the box are ____________. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) The SQUARE ROOT of ${rb * rb} is ____________. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(c) The TWO numbers which have a product that is equal to the SQUARE of ${pb} are ______ and ______. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: [`${sq1} and ${sq2}`, pairRe(sq1, sq2)],
            b: rb,
            c: [`${p1} and ${p2}`, pairRe(p1, p2)],
          },
          solutionHtml: `<b>Answer: (a) ${sq1} and ${sq2}; (b) ${rb}; (c) ${p1} and ${p2}</b> — (a) ${Math.sqrt(sq1)}&sup2; = ${sq1} and ${Math.sqrt(sq2)}&sup2; = ${sq2}. (b) &radic;${rb * rb} = ${rb}. (c) ${pb}&sup2; = ${pb * pb} = ${p1} &times; ${p2}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'weeks' },
        { key: 'b', label: '(b)', unit: '%' },
        { key: 'c', label: '(c) Least number of bills', unit: 'bills' },
      ],
      syllabusObj: [15, 24, 90, 96],
      variants: [
        // [name, weekly, price, paid, item] (paid >= 200, (price-paid)/price*100 integer, paid multiple of 10)
        ['Akil', 50, 500, 400, 'roller skates'],
        ['Maya', 40, 400, 320, 'bicycle'],
        ['Devon', 60, 600, 480, 'skateboard'],
        ['Priya', 50, 500, 350, 'guitar'],
        ['Tariq', 80, 800, 640, 'tablet'],
        ['Nadia', 40, 400, 300, 'camera'],
        ['Kyle', 50, 600, 450, 'scooter'],
        ['Zara', 25, 300, 240, 'headphones'],
        ['Liam', 100, 800, 600, 'drum kit'],
        ['Asha', 50, 400, 360, 'roller blades'],
        ['Rohan', 60, 600, 510, 'cricket bat'],
        ['Sonia', 50, 500, 450, 'violin'],
        ['Andre', 40, 400, 280, 'keyboard'],
        ['Alana', 80, 800, 720, 'sewing machine'],
        ['Marcus', 50, 700, 560, 'gaming chair'],
        ['Krystal', 60, 600, 420, 'art easel'],
      ],
      render([name, weekly, price, paid, item]) {
        // Wait: ensure paid ends in 0 or 5 for $1=5 bills! For v15 (432), let's compute exact $1 bills dynamically!
        const oneBills = (paid % 10 === 0) ? 5 : (paid % 5 === 0 ? 5 : paid % 5);
        const weeks = price / weekly;
        const pctDisc = Math.round(((price - paid) / price) * 100);
        // Must include >=1 of each of $100, $50, $20, $10, $5, and exact `oneBills` of $1
        const base = 100 + 50 + 20 + 10 + 5 + oneBills;
        let rem = paid - base;
        const add100 = Math.floor(rem / 100); rem %= 100;
        const add50 = Math.floor(rem / 50); rem %= 50;
        const add20 = Math.floor(rem / 20); rem %= 20;
        const add10 = Math.floor(rem / 10); rem %= 10;
        const add5 = Math.floor(rem / 5); rem %= 5;
        const counts = [1 + add100, 1 + add50, 1 + add20, 1 + add10, 1 + add5, oneBills];
        const leastBills = counts.reduce((a, b) => a + b, 0);
        const svg = `<svg viewBox="0 0 210 92" width="205" height="90" aria-label="Price tag for ${item}">
          <rect x="74" y="6" width="62" height="24" rx="3" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="105" y="23" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">$${price}</text>
          <path d="M36,34 L62,34 L66,56 L96,62 L96,72 L34,72 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="48" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <circle cx="82" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <path d="M122,34 L148,34 L152,56 L182,62 L182,72 L120,72 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <circle cx="134" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <circle cx="168" cy="78" r="7" fill="#374151" stroke="#111" stroke-width="1.2"/>
          <text x="105" y="91" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${item.toUpperCase()}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} saved $${weekly} at the end of each week to buy the ${item} shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) How many weeks did it take to save $${price}? <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(b) ${name} paid in cash and received a discount. After discount, ${name} paid $${paid}. What was the percentage discount received? <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:6px;">(c) ${name} paid the cashier the EXACT $${paid} which included ONE or more of EACH bill. Complete the table below to find the LEAST number of bills given to the cashier. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:90%;margin-top:6px;">
              <tr><th>Bill</th><th>$100</th><th>$50</th><th>$20</th><th>$10</th><th>$5</th><th>$1</th></tr>
              <tr><td><b>Number of Bills</b></td><td></td><td></td><td></td><td></td><td></td><td>${oneBills}</td></tr>
            </table>`,
          answer: { a: weeks, b: pctDisc, c: leastBills },
          solutionHtml: `<b>Answer: (a) ${weeks} weeks; (b) ${pctDisc}%; (c) ${leastBills} bills</b> — (a) $${price} &divide; $${weekly} = ${weeks}. (b) Discount = $${price - paid}; (${price - paid}/${price}) &times; 100% = ${pctDisc}%. (c) Bills [$100, $50, $20, $10, $5, $1] = [${counts.join(', ')}] &rarr; sum = $${paid} using <b>${leastBills} bills</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length of field', unit: 'm' },
        { key: 'b', label: '(b) Width of field', unit: 'm' },
        { key: 'c', label: '(c) Area of short mat', unit: 'm²' },
        { key: 'd', label: '(d) Short mats needed', unit: 'short mats' },
      ],
      syllabusObj: [137, 150, 153, 154],
      variants: [
        // [nL, nS, lenL, lenS, matW]
        [3, 3, 4, 2, 0.5], [4, 3, 4, 2, 0.5], [3, 4, 4, 2, 0.5], [4, 2, 5, 3, 0.5],
        [3, 3, 6, 3, 0.5], [5, 3, 4, 2, 0.5], [4, 4, 3, 2, 0.5], [3, 2, 6, 4, 0.5],
        [4, 3, 5, 2, 0.5], [3, 3, 4, 3, 1.0], [5, 2, 4, 3, 0.5], [4, 4, 5, 2, 0.5],
        [3, 4, 6, 2, 1.0], [5, 3, 3, 2, 0.5], [4, 3, 6, 2, 0.5], [3, 2, 8, 4, 1.0],
      ],
      render([nL, nS, lenL, lenS, matW]) {
        const fieldL = nL * lenL;
        const fieldW = nS * lenS;
        const shortA = Number((lenS * matW).toFixed(2));
        const fieldA = fieldL * fieldW;
        const mats = Math.round(fieldA / shortA);
        const bw = 38, bh = 16, sw = 18, sh = 24;
        const fx = 52, fy = 26, fw = nL * bw, fh = nS * sh;
        let matsSvg = `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        for (let i = 0; i < nL; i++) {
          matsSvg += `<rect x="${fx + i * bw}" y="${fy - bh}" width="${bw}" height="${bh}" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + (i + 0.5) * bw}" y="${fy - 3}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L</text>
            <rect x="${fx + i * bw}" y="${fy + fh}" width="${bw}" height="${bh}" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + (i + 0.5) * bw}" y="${fy + fh + 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">L</text>`;
        }
        for (let j = 0; j < nS; j++) {
          matsSvg += `<rect x="${fx - sw}" y="${fy + j * sh}" width="${sw}" height="${sh}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${fx - sw / 2}" y="${fy + (j + 0.5) * sh + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">S</text>
            <rect x="${fx + fw}" y="${fy + j * sh}" width="${sw}" height="${sh}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="${fx + fw + sw / 2}" y="${fy + (j + 0.5) * sh + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">S</text>`;
        }
        const svg = `<svg viewBox="0 0 ${fx + fw + sw + 24} ${fy + fh + bh + 66}" width="315" height="${fy + fh + bh + 62}" aria-label="Playing field bordered by mats">
          ${matsSvg}
          <text x="${fx - sw - 6}" y="${fy + sh / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lenS} m</text>
          <text x="58" y="${fy + fh + bh + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Long mat, L</text>
          <rect x="34" y="${fy + fh + bh + 28}" width="48" height="14" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
          <text x="88" y="${fy + fh + bh + 39}" font-family="Times New Roman, serif" font-size="12" font-weight="700">${matW} m</text>
          <text x="58" y="${fy + fh + bh + 54}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lenL} m</text>
          <text x="195" y="${fy + fh + bh + 22}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Short mat, S</text>
          <rect x="178" y="${fy + fh + bh + 28}" width="26" height="14" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="209" y="${fy + fh + bh + 39}" font-family="Times New Roman, serif" font-size="12" font-weight="700">${matW} m</text>
          <text x="191" y="${fy + fh + bh + 54}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${lenS} m</text>
        </svg>`;
        return {
          promptHtml: '<p class="q-text">The following diagram shows the number of long mats (L) and short mats (S) arranged around a rectangular playing field. The length and width, in metres, of each type of rectangular mat are shown below.</p>',
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">Calculate:</p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(a) The length of the playing field <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) The width of the playing field <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) The area of a short mat <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(d) The number of short mats that would be needed to cover the area of the playing field COMPLETELY <i>(2 marks)</i></p>`,
          answer: { a: fieldL, b: fieldW, c: shortA, d: mats },
          solutionHtml: `<b>Answer: (a) ${fieldL} m; (b) ${fieldW} m; (c) ${shortA} m&sup2;; (d) ${mats} short mats</b> — (a) ${nL} &times; ${lenL} = ${fieldL} m. (b) ${nS} &times; ${lenS} = ${fieldW} m. (c) ${lenS} &times; ${matW} = ${shortA} m&sup2;. (d) Field area = ${fieldL} &times; ${fieldW} = ${fieldA} m&sup2;; ${fieldA} &divide; ${shortA} = <b>${mats}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Triangle type' },
        { key: 'b', label: '(b) Type of movement' },
        { key: 'c', label: '(c) Full description' },
        { key: 'd', label: '(d) Position of Q\' (self-check)' },
      ],
      syllabusObj: [115, 116, 126, 127],
      variants: [
        // [P, Q, R, rotDeg(90|-90|180), triType] on 9x9 grid (cols 0..9, rows 0..9)
        [[5,3], [8,3], [9,1], 90, 'Scalene'],
        [[4,4], [7,4], [8,2], 90, 'Scalene'],
        [[5,5], [8,5], [9,3], -90, 'Scalene'],
        [[4,5], [7,5], [7,3], 90, 'Right-angled'],
        [[5,5], [8,5], [8,3], -90, 'Right-angled'],
        [[4,4], [8,4], [6,1], 90, 'Isosceles'],
        [[5,5], [9,5], [7,2], -90, 'Isosceles'],
        [[5,4], [8,4], [9,2], 180, 'Scalene'],
        [[4,4], [8,4], [8,2], 90, 'Right-angled'],
        [[5,5], [9,5], [9,3], -90, 'Right-angled'],
        [[4,4], [7,4], [5,1], 90, 'Scalene'],
        [[5,4], [9,4], [7,1], 180, 'Isosceles'],
        [[4,5], [8,5], [6,2], 90, 'Isosceles'],
        [[5,5], [8,5], [7,2], -90, 'Scalene'],
        [[4,4], [7,4], [7,2], 180, 'Right-angled'],
        [[4,3], [7,3], [8,1], 90, 'Scalene'],
      ],
      render([P, Q, R, deg, triType]) {
        const rot = ([x, y]) => {
          const dx = x - P[0], dy = y - P[1];
          if (deg === 90) return [P[0] - dy, P[1] + dx];
          if (deg === -90) return [P[0] + dy, P[1] - dx];
          return [P[0] - dx, P[1] - dy];
        };
        const Q2 = rot(Q), R2 = rot(R);
        const cell = 24, ox = 10, oy = 10, n = 9;
        let g = '';
        for (let i = 0; i <= n; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + n * cell}" stroke="#555" stroke-width="0.9"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + n * cell}" y2="${oy + i * cell}" stroke="#555" stroke-width="0.9"/>`;
        }
        const poly = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const px = ox + P[0] * cell, py = oy + P[1] * cell;
        const qx = ox + Q[0] * cell, qy = oy + Q[1] * cell;
        const rx = ox + R[0] * cell, ry = oy + R[1] * cell;
        const q2x = ox + Q2[0] * cell, q2y = oy + Q2[1] * cell;
        const baseSvg = (showSol) => `<svg viewBox="0 0 ${ox * 2 + n * cell} ${oy * 2 + n * cell}" width="${showSol ? 210 : 236}" height="${showSol ? 210 : 236}" aria-label="Triangle PQR and its image">
          ${g}
          <polygon points="${poly([P, Q, R])}" fill="#374151" stroke="#111" stroke-width="1.5"/>
          <polygon points="${poly([P, Q2, R2])}" fill="#374151" stroke="#111" stroke-width="1.5"/>
          <text x="${px - 12}" y="${py - 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">P</text>
          <text x="${qx + 4}" y="${qy + 13}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">Q</text>
          <text x="${rx + 4}" y="${ry + 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">R</text>
          ${showSol ? `<circle cx="${q2x}" cy="${q2y}" r="4.5" fill="#16a34a"/><text x="${q2x - 18}" y="${q2y + 5}" fill="#16a34a" font-family="Times New Roman, serif" font-size="14" font-weight="700" font-style="italic">Q'</text>` : ''}
        </svg>`;
        const dirWord = deg === 90 ? 'clockwise' : deg === -90 ? 'anti-clockwise' : 'half turn (180°)';
        const fullSample = deg === 180 ? '180° (half turn) about point P' : `90° (quarter turn) ${dirWord} about point P`;
        const fullRe = deg === 180
          ? /^(?=.*(180|half|1\/2))(?=.*\bp\b)/i
          : deg === 90
            ? /^(?=.*(90|quarter|1\/4))(?=.*clockwise)(?!.*anti)(?!.*counter)(?=.*\bp\b)/i
            : /^(?=.*(90|quarter|1\/4))(?=.*(anti|counter))(?=.*\bp\b)/i;
        const triOpts = triType === 'Right-angled' ? ['Right-angled', 'Right', 'Right angle', 'Right-angle'] : [triType];
        return {
          promptHtml: '<p class="q-text">The following diagram shows a triangle, <i>PQR</i>, and the position of its image after a movement.</p>',
          diagramHtml: `${baseSvg(false)}
            <p class="q-text" style="text-align:left;margin-top:8px;">(a) Choose the word from the following list which BEST describes triangle <i>PQR</i>: <b>Right-angled</b> &nbsp;&bull;&nbsp; <b>Isosceles</b> &nbsp;&bull;&nbsp; <b>Scalene</b> &nbsp;&bull;&nbsp; <b>Equilateral</b> <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(b) Identify the type of movement. <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(c) Describe the movement FULLY. <i>(2 marks)</i></p>
            <p class="q-text" style="text-align:left;margin-top:4px;">(d) Label the image of Point <i>Q</i> as <i>Q&prime;</i> (check solution diagram). <i>(1 mark)</i></p>`,
          answer: {
            a: triOpts,
            b: ['Rotation', 'Turn', 'Quarter turn', 'Half turn', 'Rotated'],
            c: [fullSample, fullRe],
            d: null,
          },
          solutionHtml: `<b>Answer: (a) ${triType}; (b) Rotation (Turn); (c) ${fullSample}; (d) Q&prime; is at grid point (${Q2[0]}, ${Q2[1]}), shown in green below.</b><br>${baseSvg(true)}`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Day closest' },
        { key: 'b', label: '(b) Returned on Thursday', unit: 'chairs' },
        { key: 'c', label: '(c) Mean rented', unit: 'chairs' },
      ],
      syllabusObj: [180, 188, 189],
      variants: [
        // [rented(5), target, retMon, retWed, retFri, thurRet, mult]
        [[113, 367, 258, 969, 1083], 1000, 46, 96, 62, 34, 2],
        [[145, 412, 328, 875, 960], 1000, 52, 84, 70, 28, 2],
        [[210, 520, 435, 985, 1150], 1000, 40, 75, 65, 40, 2],
        [[180, 815, 340, 620, 545], 800, 35, 88, 57, 30, 2],
        [[225, 490, 972, 640, 1073], 1000, 60, 72, 48, 36, 2],
        [[164, 386, 515, 845, 1090], 1000, 44, 68, 56, 32, 2],
        [[130, 295, 485, 760, 930], 500, 50, 90, 64, 25, 3],
        [[240, 610, 420, 945, 1035], 1000, 38, 82, 74, 42, 2],
        [[175, 465, 310, 785, 1115], 800, 48, 76, 52, 35, 2],
        [[192, 538, 410, 978, 1062], 1000, 55, 85, 60, 38, 2],
        [[150, 390, 625, 895, 1140], 900, 42, 94, 58, 29, 2],
        [[205, 480, 365, 920, 1030], 1000, 36, 78, 66, 33, 3],
        [[128, 342, 518, 962, 1050], 1000, 45, 91, 54, 45, 2],
        [[260, 590, 440, 810, 950], 800, 58, 80, 72, 26, 2],
        [[140, 430, 290, 988, 1052], 1000, 49, 87, 64, 31, 2],
        [[185, 505, 370, 935, 1105], 1000, 41, 79, 55, 37, 2],
      ],
      render([rented, target, rMon, rWed, rFri, thurRet, mult]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const abbrs = [['Monday', 'Mon'], ['Tuesday', 'Tue', 'Tues'], ['Wednesday', 'Wed'], ['Thursday', 'Thur', 'Thu', 'Thurs'], ['Friday', 'Fri']];
        let bestI = 0;
        for (let i = 1; i < 5; i++) {
          if (Math.abs(rented[i] - target) < Math.abs(rented[bestI] - target)) bestI = i;
        }
        const totRet = rMon + rWed + rFri + thurRet + mult * thurRet;
        const meanRented = rented.reduce((a, b) => a + b, 0) / 5;
        const multWord = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">The following table shows the number of chairs rented and returned to Zippy Party Rentals for the period Monday to Friday of a week in May.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin:8px 0 4px;">Chair Rentals</p>
            <table class="exam-table" style="width:94%;">
              <tr><th></th><th>Mon</th><th>Tue</th><th>Wed</th><th>Thur</th><th>Fri</th></tr>
              <tr><td><b>Number of Chairs rented</b></td>${rented.map((x) => `<td>${x}</td>`).join('')}</tr>
              <tr><td><b>Number of Chairs returned</b></td><td>${rMon}</td><td></td><td>${rWed}</td><td></td><td>${rFri}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) On which day was the rental of chairs CLOSEST to ${target}? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-top:6px;">(b) The number of chairs returned for the week was ${totRet}. Calculate the number of chairs returned on Thursday if ${multWord} as many were returned on Tuesday as returned on Thursday. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-top:6px;">(c) What is the mean number of chairs rented over that period in May? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: abbrs[bestI], b: thurRet, c: meanRented },
          solutionHtml: `<b>Answer: (a) ${days[bestI]}; (b) ${thurRet} chairs; (c) ${meanRented} chairs</b> — (a) |${rented[bestI]} &minus; ${target}| = ${Math.abs(rented[bestI] - target)} is smallest (${days[bestI]}). (b) Tue + Thur = ${totRet} &minus; (${rMon}+${rWed}+${rFri}) = ${totRet - rMon - rWed - rFri}; divide by ${mult + 1} &rarr; <b>${thurRet}</b>. (c) (${rented.join(' + ')}) &divide; 5 = ${rented.reduce((a, b) => a + b, 0)} &divide; 5 = <b>${meanRented}</b>.`,
        };
      },
    },
  ],
};
