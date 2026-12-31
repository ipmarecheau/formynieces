/**
 * ============================================================================
 * T&T SEA 2019 Mathematics (04234011/T&T SEA 2019) — Declarative Paper Spec
 * 45 Questions | 90 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2019,
  code: '04234011/T&T SEA 2019',
  title: 'T&T SEA 2019 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [[6,3,8,1,9,7], 1], [[4,7,2,5,8,3], 2], [[8,5,1,9,4,6], 0], [[3,9,6,4,2,1], 3],
        [[7,2,4,8,5,9], 1], [[5,8,3,6,1,4], 4], [[9,4,7,2,6,8], 2], [[2,6,9,3,7,5], 0],
        [[6,1,5,7,3,8], 3], [[8,4,2,9,6,1], 1], [[3,7,8,5,4,2], 2], [[5,2,6,4,9,7], 4],
        [[7,9,1,3,8,4], 0], [[4,6,5,8,2,9], 1], [[9,3,4,6,7,2], 3], [[2,8,7,1,5,6], 2],
      ],
      render([digits, uIdx]) {
        const names = ['Hundreds of<br>Thousand','Tens of<br>Thousand','Thousand','Hundred','Tens','Ones'];
        const mults = [100000,10000,1000,100,10,1];
        const ans = digits[uIdx] * mults[uIdx];
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the <b>value</b> of the underlined digit in the place value chart.</p>
            <table class="exam-table" style="width:96%;">
              <tr>${names.map((n) => `<th>${n}</th>`).join('')}</tr>
              <tr>${digits.map((d, i) => `<td>${i === uIdx ? `<b class="u-digit">${d}</b>` : d}</td>`).join('')}</tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Underlined digit <b>${digits[uIdx]}</b> &times; ${fmt(mults[uIdx])} = <b>${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [11],
      variants: [
        [[41,75,49,87,67,23],'largest'], [[31,51,63,79,45,29],'largest'], [[19,57,73,81,37,49],'largest'],
        [[23,91,53,77,61,39],'largest'], [[43,69,83,55,27,31],'largest'], [[29,87,59,63,71,51],'largest'],
        [[17,49,47,93,33,23],'smallest'], [[37,75,67,91,29,81],'smallest'], [[41,63,89,57,53,77],'largest'],
        [[19,87,43,65,59,91],'largest'], [[31,51,71,85,47,39],'smallest'], [[23,77,61,93,83,49],'largest'],
        [[29,69,73,57,41,87],'largest'], [[17,91,37,75,53,63],'smallest'], [[43,81,79,51,67,33],'largest'],
        [[19,57,61,87,73,45],'smallest'],
      ],
      render([nums, mode]) {
        const isP = (n) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
        const ps = nums.filter(isP).sort((a, b) => a - b);
        const ans = mode === 'smallest' ? ps[0] : ps[ps.length - 1];
        return {
          promptHtml: `<p class="q-text">What is the ${mode} <b>prime</b> number in the box below?</p>
            <div class="num-box">${nums.map((n) => `<span>${n}</span>`).join('')}</div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Primes in the box: ${ps.join(', ')}. The ${mode} prime is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'mixed_number', requireMixed: true,
      syllabusObj: [50],
      variants: [
        [39,5], [43,6], [29,4], [53,8], [47,7], [26,3], [41,9], [37,5],
        [55,6], [31,4], [61,8], [52,7], [34,5], [49,9], [23,3], [47,6],
      ],
      render([num, den], S) {
        const w = Math.floor(num / den), r = num % den;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(num, den)} as a mixed number.</p>`,
          diagramHtml: '',
          answer: { str: `${w} ${r}/${den}`, dec: num / den },
          solutionHtml: `<b>Answer: ${w} ${r}/${den}</b> — ${num} &divide; ${den} = ${w} remainder ${r}.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85],
      variants: [
        [36.48,6], [42.56,7], [32.72,8], [45.36,9], [24.28,4], [30.45,5], [54.42,6], [28.49,7],
        [48.56,8], [63.45,9], [36.36,4], [35.35,5], [48.54,6], [56.28,7], [64.48,8], [72.63,9],
      ],
      render([a, b]) {
        const ans = Number((a / b).toFixed(2));
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a.toFixed(2)} &divide; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)}</b> — Remember the 0 placeholder in the tenths column.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        [14,10,7], [16,10,8], [18,20,6], [12,15,9], [25,10,4], [13,20,7], [15,12,8], [19,10,6],
        [22,15,5], [17,10,9], [24,20,5], [11,14,9], [21,10,8], [16,15,7], [23,10,5], [14,20,9],
      ],
      render([f, a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">Write the missing numeral to make the number statement correct.</p>
            <p class="q-text" style="margin-left:20px;">(${f} &times; ${a}) + (${f} &times; ${b}) = ${f} &times; &#9744;</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — By the distributive law: ${f} &times; (${a} + ${b}) = ${f} &times; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 37],
      variants: [
        [11,9], [12,7], [9,8], [10,6], [8,9], [12,8], [7,10], [11,6],
        [9,7], [13,5], [6,11], [10,8], [12,6], [8,7], [11,8], [9,10],
      ],
      render([rb, sb]) {
        const ans = rb + sb * sb;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${rb * rb}</span></span> + ${sb}<sup>2</sup> =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${rb * rb} = ${rb} and ${sb}&sup2; = ${sb * sb}; ${rb} + ${sb * sb} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [56],
      variants: [
        [5,3,4], [6,2,5], [8,5,6], [4,3,8], [7,2,3], [9,4,5], [5,5,8], [6,1,4],
        [10,3,5], [7,5,6], [4,1,3], [8,7,8], [6,3,4], [9,1,6], [5,4,7], [7,3,5],
      ],
      render([w, n, d], S) {
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${w} &minus; ${S.frac(n, d)} =</p>`,
          diagramHtml: '',
          answer: { str: `${w - 1} ${d - n}/${d}`, dec: w - n / d },
          solutionHtml: `<b>Answer: ${w - 1} ${d - n}/${d}</b> — Regroup ${w} as ${w - 1} ${d}/${d}, then subtract ${n}/${d}.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [14, 73],
      variants: [
        [[5,1,1],[25,25,25,5,10]], [[10,5,1],[25,25,10,10,5]], [[20,5,1],[25,25,25,10,5]],
        [[5,5,1],[25,10,10,5,5]], [[10,1,1],[25,25,25,25,10]], [[20,1,1],[25,10,5,5,10]],
        [[5,5,5],[25,25,10,5,5]], [[10,5,5],[25,25,25,5,5]], [[20,10,1],[10,10,25,5,10]],
        [[5,1,1],[25,25,10,10,10]], [[10,5,1],[25,25,25,10,10]], [[20,5,5],[25,10,10,5,10]],
        [[5,5,1],[25,25,25,5,5]], [[10,10,1],[25,10,5,10,5]], [[20,1,1],[25,25,25,10,10]],
        [[10,5,1],[25,10,5,5,5]],
      ],
      render([bills, coins], S) {
        const b = bills.reduce((x, y) => x + y, 0), c = coins.reduce((x, y) => x + y, 0);
        const tot = Number((b + c / 100).toFixed(2));
        return {
          promptHtml: '<p class="q-text">Write the total value of the bills and coins.</p>',
          diagramHtml: S.billsCoins(bills, coins),
          answer: tot,
          solutionHtml: `<b>Answer: $${tot.toFixed(2)}</b> — Bills: $${b}.00 + Coins: ${c}&cent; ($${(c / 100).toFixed(2)}) = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [312,15], [214,16], [425,14], [186,25], [324,18], [245,22], [178,15], [412,19],
        [264,17], [356,14], [218,24], [195,16], [432,13], [275,26], [318,21], [236,18],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;">${a} &times; ${b} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()}</b> — ${a} &times; ${b} = <b>${ans.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'top', label: 'Top box (Ones)' }, { key: 'bot', label: 'Bottom box (Tens)' }],
      syllabusObj: [16],
      variants: [
        [4,3,8, 9,0,7], [5,2,9, 7,4,6], [6,4,7, 8,1,8], [3,5,6, 8,2,9],
        [7,1,8, 6,5,5], [2,6,9, 9,1,4], [8,3,7, 5,2,6], [4,2,5, 7,3,8],
        [5,4,9, 6,1,7], [6,1,6, 8,4,8], [3,3,8, 9,2,5], [7,2,9, 4,5,4],
        [8,1,7, 6,3,9], [4,5,8, 7,0,6], [5,3,6, 8,2,7], [9,2,8, 3,4,9],
      ],
      render([th, tt, to, bh, bt, bo]) {
        const sum = (th * 100 + tt * 10 + to) + (bh * 100 + bt * 10 + bo);
        const s = String(sum).padStart(4, ' ');
        return {
          promptHtml: `<p class="q-text">Write the missing numbers in the boxes below.</p>
            <table style="margin:10px auto;font-size:18px;border-collapse:collapse;">
              <tr><td style="width:28px;"></td><td style="width:28px;"></td><td style="width:28px;text-align:center;">${th}</td><td style="width:28px;text-align:center;">${tt}</td><td style="width:28px;text-align:center;border:1.2px solid #111;">?</td></tr>
              <tr style="border-bottom:1.4px solid #111;"><td>+</td><td></td><td style="text-align:center;">${bh}</td><td style="text-align:center;border:1.2px solid #111;">?</td><td style="text-align:center;">${bo}</td></tr>
              <tr style="border-bottom:1.4px solid #111;"><td></td><td style="text-align:center;">${s[0]}</td><td style="text-align:center;">${s[1]}</td><td style="text-align:center;">${s[2]}</td><td style="text-align:center;">${s[3]}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { top: to, bot: bt },
          solutionHtml: `<b>Answer: Top = ${to}, Bottom = ${bt}</b> — Check: ${th}${tt}${to} + ${bh}${bt}${bo} = ${sum}.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133],
      variants: [
        [14,18,24.5], [10,12,19.5], [12,15,21.5], [15,17.5,25], [11,13,20.5],
        [16,18,25.5], [10,13.5,20], [14,16,23.5], [12,14.5,22], [13,16,21.5],
        [15,18,24], [10,11.5,19], [14,17,22.5], [11,14,21.5], [12,15.5,23], [16,19,26.5],
      ],
      render([st, p, q], S) {
        const ans = Number((q - p).toFixed(1));
        return {
          promptHtml: '<p class="q-text">What is the distance, in centimetres, between Point <b>P</b> and Point <b>Q</b>?</p>',
          diagramHtml: S.ruler(st, p, q),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${q} cm &minus; ${p} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'multi_field',
      fields: [{ key: 'h', label: 'Hour' }, { key: 'm', label: 'Minutes' }],
      syllabusObj: [170, 172],
      variants: [
        [4,40], [7,35], [2,50], [9,45], [11,55], [3,25], [6,50], [8,40],
        [1,35], [10,45], [5,55], [12,40], [7,50], [2,35], [9,55], [3,45],
      ],
      render([hr, min], S) {
        return {
          promptHtml: '<p class="q-text">Read the time shown on the analog clock. Write this time on the digital clock.</p>',
          diagramHtml: S.analogClock(hr, min, 'Analog clock'),
          answer: { h: hr, m: min },
          solutionHtml: `<b>Answer: ${hr}:${String(min).padStart(2, '0')}</b> — Hour hand past ${hr}; minute hand on ${min / 5} (${min} min).`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [176],
      variants: [
        ['November 2019',5,5,'Friday',5,'5th'], ['March 2024',5,6,'Saturday',5,'5th'],
        ['August 2025',5,5,'Friday',5,'5th'], ['May 2026',5,6,'Saturday',5,'5th'],
        ['October 2021',5,5,'Friday',5,'5th'], ['July 2022',5,6,'Saturday',5,'5th'],
        ['December 2023',5,5,'Friday',5,'5th'], ['January 2021',5,6,'Saturday',5,'5th'],
        ['April 2022',5,5,'Friday',5,'5th'], ['June 2023',4,4,'Thursday',5,'5th'],
        ['September 2022',4,5,'Friday',5,'5th'], ['November 2024',5,6,'Saturday',5,'5th'],
        ['March 2025',6,6,'Saturday',5,'5th'], ['August 2026',6,0,'Sunday',5,'5th'],
        ['May 2025',4,5,'Friday',5,'5th'], ['October 2026',4,4,'Thursday',5,'5th'],
      ],
      render([ml, sw, tw, dn, nth, ord], S) {
        const first = ((tw - sw + 7) % 7) + 1;
        const ans = first + (nth - 1) * 7;
        return {
          promptHtml: `<p class="q-text">The calendar below is torn. What would be the date of the ${ord} ${dn}?</p>`,
          diagramHtml: S.calendar(ml, sw, 3, true),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${dn}s: ${first}, ${first + 7}, ${first + 14}, ${first + 21}, <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [4,2,3,2], [3,2,3,2], [4,3,2,2], [5,2,2,2], [3,3,2,2], [4,2,2,3],
        [3,2,2,3], [5,2,3,2], [4,3,3,2], [3,3,3,2], [4,2,4,2], [3,2,4,2],
        [2,3,3,3], [5,3,2,2], [4,2,3,3], [3,2,3,3],
      ],
      render([W, H, D, edge], S) {
        const tot = W * H * D * edge * edge * edge;
        return {
          promptHtml: '<p class="q-text">The solid below is made up of cubes of the same size. What is the total volume of the solid?</p>',
          diagramHtml: S.cubeBlock(W, H, D, edge),
          answer: tot,
          solutionHtml: `<b>Answer: ${tot} cm&sup3;</b> — (${W}&times;${D}&times;${H} = ${W * D * H} cubes) &times; (${edge}&sup3; = ${edge ** 3} cm&sup3;) = <b>${tot} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [128, 129],
      variants: [
        [[[1,6],[3,1],[11,1],[9,6]],['A','B','C','D'],'greater',['B','D']],
        [[[3,6],[1,1],[9,1],[11,6]],['A','B','C','D'],'greater',['A','C']],
        [[[1,6],[3,1],[11,1],[9,6]],['P','Q','R','S'],'less',['P','R']],
        [[[3,6],[1,1],[9,1],[11,6]],['W','X','Y','Z'],'less',['X','Z']],
        [[[1,6],[3,1],[9,1],[11,6]],['A','B','C','D'],'greater',['B','C']],
        [[[1,6],[3,1],[9,1],[11,6]],['E','F','G','H'],'less',['E','H']],
        [[[3,6],[1,1],[11,1],[9,6]],['A','B','C','D'],'greater',['A','D']],
        [[[3,6],[1,1],[11,1],[9,6]],['J','K','L','M'],'less',['K','L']],
        [[[2,6],[4,1],[10,1],[8,6]],['P','Q','R','S'],'greater',['Q','S']],
        [[[4,6],[2,1],[8,1],[10,6]],['A','B','C','D'],'greater',['A','C']],
        [[[2,6],[4,1],[10,1],[8,6]],['K','L','M','N'],'less',['K','M']],
        [[[1,5],[4,1],[11,1],[8,5]],['A','B','C','D'],'greater',['B','D']],
        [[[4,5],[1,1],[8,1],[11,5]],['P','Q','R','S'],'less',['Q','S']],
        [[[2,6],[4,2],[8,2],[10,6]],['A','B','C','D'],'greater',['B','C']],
        [[[2,6],[4,2],[8,2],[10,6]],['W','X','Y','Z'],'less',['W','Z']],
        [[[1,6],[4,1],[10,1],[7,6]],['A','B','C','D'],'greater',['B','D']],
      ],
      render([verts, lbls, cmp, ans]) {
        const cell = 20, ox = 10, oy = 10;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 7 * cell}" stroke="#777" stroke-width="0.65"/>`;
        for (let r = 0; r <= 7; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#777" stroke-width="0.65"/>`;
        const pts = verts.map(([c, r]) => [ox + c * cell, oy + r * cell]);
        const lHtml = pts.map((V, i) => {
          const p = pts[(i + 3) % 4], n = pts[(i + 1) % 4];
          const u1 = [p[0] - V[0], p[1] - V[1]], l1 = Math.hypot(u1[0], u1[1]);
          const u2 = [n[0] - V[0], n[1] - V[1]], l2 = Math.hypot(u2[0], u2[1]);
          const bx = u1[0] / l1 + u2[0] / l2, by = u1[1] / l1 + u2[1] / l2, bl = Math.hypot(bx, by) || 1;
          return `<text x="${(V[0] + (bx / bl) * 15).toFixed(1)}" y="${(V[1] + (by / bl) * 15 + 4).toFixed(1)}" text-anchor="middle" font-size="13.5" font-weight="700">${lbls[i]}</text>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">On the diagram below, which two angles are <b>${cmp}</b> than 90&deg;?</p>`,
          diagramHtml: `<svg viewBox="0 0 260 160" width="260" height="160">${g}<polygon points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="#111" stroke-width="2"/>${lHtml}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans[0]} and ${ans[1]}</b> — Angles ${ans[0]} and ${ans[1]} are ${cmp === 'greater' ? 'obtuse (&gt; 90&deg;)' : 'acute (&lt; 90&deg;)'}.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [102, 103],
      variants: [
        ['Name one solid with a uniform cross section.', [/cube|cuboid|cylinder|prism/i], 'Cylinder'],
        ['Name one solid that has 6 identical square faces.', [/cube/i], 'Cube'],
        ['Name one solid that has 2 flat circular faces and 1 curved surface.', [/cylinder/i], 'Cylinder'],
        ['Name one solid that has 1 circular base and 1 vertex (apex).', [/cone/i], 'Cone'],
        ['Name one solid that has 0 flat faces, 0 edges, and 0 vertices.', [/sphere/i], 'Sphere'],
        ['Name one solid with 1 square base and 4 triangular faces.', [/pyramid/i], 'Square-based pyramid'],
        ['Name one solid with 2 triangular faces and 3 rectangular faces.', [/triangular prism/i], 'Triangular prism'],
        ['Name one solid that has 6 rectangular faces (not all identical squares).', [/cuboid|rectangular prism/i], 'Cuboid'],
        ['Name one solid with a triangular base and 4 faces altogether.', [/pyramid|tetrahedron/i], 'Triangular-based pyramid'],
        ['Name one solid that can roll smoothly in any direction.', [/sphere/i], 'Sphere'],
        ['Name one solid that has 12 edges and 8 vertices.', [/cube|cuboid|prism/i], 'Cube'],
        ['Name one solid that has NO uniform cross section (tapers to a point).', [/cone|pyramid/i], 'Cone'],
        ['Name one solid that has 9 edges and 6 vertices.', [/triangular prism/i], 'Triangular prism'],
        ['Name one solid that has 8 edges and 5 vertices.', [/pyramid/i], 'Square-based pyramid'],
        ['Name one solid that has 2 curved edges and 0 vertices.', [/cylinder/i], 'Cylinder'],
        ['Name one solid with 1 curved edge and 1 vertex.', [/cone/i], 'Cone'],
      ],
      render([prompt, rxs, sample]) {
        return {
          promptHtml: `<p class="q-text">${prompt}</p>`,
          diagramHtml: '',
          answer: rxs,
          sampleText: sample,
          solutionHtml: `<b>Answer: ${sample}</b>`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [111, 112, 124],
      variants: [
        [['rect','sq_r','r_iso','trap'], 1, 1, 1, 'D'], [['trap','rect','sq_r','r_iso'], 1, 1, 1, 'A'],
        [['rect','sq_r','r_iso','trap'], 2, 2, 2, 'A'], [['r_iso','trap','rect','sq_r'], 2, 2, 2, 'C'],
        [['rect','sq_r','r_iso','trap'], 0, 1, 1, 'C'], [['r_iso','para','sq','trap'], 2, 2, 0, 'B'],
        [['para','kite','rect','trap'], 0, 2, 1, 'B'], [['trap','para','kite','sq'], 2, 2, 4, 'D'],
        [['rect','trap','para','r_iso'], 1, 1, 1, 'B'], [['sq','r_iso','para','kite'], 0, 2, 1, 'D'],
        [['para','rect','trap','r_iso'], 2, 2, 0, 'A'], [['kite','sq_r','trap','rect'], 1, 1, 1, 'C'],
        [['r_iso','rect','kite','para'], 2, 2, 2, 'B'], [['trap','kite','sq_r','para'], 0, 2, 1, 'B'],
        [['rect','para','r_iso','trap'], 0, 1, 1, 'C'], [['para','trap','rect','kite'], 1, 1, 1, 'B'],
      ],
      render([shapes, par, eq, sym, ans]) {
        const cell = 30, ox = 6, oy = 6, p = (c, r) => `${ox + c * cell},${oy + r * cell}`;
        let g = '';
        for (let c = 0; c <= 14; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 4 * cell}" stroke="#777" stroke-width="0.7"/>`;
        for (let r = 0; r <= 4; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 14 * cell}" y2="${oy + r * cell}" stroke="#777" stroke-width="0.7"/>`;
        const slots = [0, 4, 7, 10], ltrs = ['A','B','C','D'];
        const draw = (k, c0, l) => {
          const map = {
            rect: [`${p(c0,2)} ${p(c0+3,2)} ${p(c0+3,3)} ${p(c0,3)}`, c0+1.5, 2.68],
            sq_r: [`${p(c0+1,1)} ${p(c0+2,2)} ${p(c0+1,3)} ${p(c0,2)}`, c0+1, 2.15],
            r_iso: [`${p(c0,1)} ${p(c0,3)} ${p(c0+2,3)}`, c0+0.65, 2.68],
            trap: [`${p(c0,1)} ${p(c0+3,1)} ${p(c0+2,3)} ${p(c0+1,3)}`, c0+1.5, 1.85],
            para: [`${p(c0+1,1)} ${p(c0+3,1)} ${p(c0+2,3)} ${p(c0,3)}`, c0+1.5, 2.15],
            kite: [`${p(c0+1,0)} ${p(c0+2,1)} ${p(c0+1,3)} ${p(c0,1)}`, c0+1, 1.55],
            sq: [`${p(c0,1)} ${p(c0+2,1)} ${p(c0+2,3)} ${p(c0,3)}`, c0+1, 2.15],
          };
          const [pts, lx, ly] = map[k];
          return `<polygon points="${pts}" fill="none" stroke="#111" stroke-width="2.2"/><text x="${ox + lx * cell}" y="${oy + ly * cell}" text-anchor="middle" font-size="14" font-weight="700">${l}</text>`;
        };
        return {
          promptHtml: `<p class="q-text">Which plane shape (A, B, C, D) below has <b>all</b> the properties described in the table?</p>
            <table class="exam-table" style="width:90%;"><tr><th>Pairs of Parallel Sides</th><th>Pairs of Equal Sides</th><th>Lines of Symmetry</th></tr><tr><td>${par}</td><td>${eq}</td><td>${sym}</td></tr></table>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + 14 * cell} ${oy * 2 + 4 * cell}" width="440" height="136">${g}${shapes.map((s, i) => draw(s, slots[i], ltrs[i])).join('')}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Shape ${ans} matches all three properties.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'children',
      syllabusObj: [180, 181],
      variants: [
        [90,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',2.5],['Fish',3.5]]],
        [72,'PETS OWNED',[['Dog',4],['Cat',3],['Bird',2.5],['Fish',2.5]]],
        [104,'PETS OWNED',[['Dog',4],['Cat',3.5],['Bird',2],['Fish',3.5]]],
        [60,'FAVOURITE FRUITS',[['Mango',4],['Apple',2.5],['Plum',2],['Grape',1.5]]],
        [84,'FAVOURITE SPORTS',[['Cricket',4.5],['Football',3],['Track',2.5],['Swim',2]]],
        [120,'PETS OWNED',[['Dog',5],['Cat',3.5],['Bird',3],['Fish',3.5]]],
        [56,'FAVOURITE FRUITS',[['Mango',4],['Apple',3.5],['Plum',3],['Grape',3.5]]],
        [96,'FAVOURITE SPORTS',[['Cricket',5],['Football',4],['Track',3.5],['Swim',3.5]]],
        [75,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',3.5],['Fish',2.5]]],
        [108,'FAVOURITE FRUITS',[['Mango',4.5],['Apple',3],['Plum',2.5],['Grape',2]]],
        [80,'PETS OWNED',[['Dog',3.5],['Cat',2.5],['Bird',2],['Fish',2]]],
        [112,'FAVOURITE SPORTS',[['Cricket',5],['Football',3.5],['Track',3],['Swim',2.5]]],
        [64,'PETS OWNED',[['Dog',5],['Cat',4],['Bird',3.5],['Fish',3.5]]],
        [126,'FAVOURITE FRUITS',[['Mango',5],['Apple',3.5],['Plum',3],['Grape',2.5]]],
        [88,'PETS OWNED',[['Dog',4],['Cat',2.5],['Bird',2],['Fish',2.5]]],
        [105,'FAVOURITE SPORTS',[['Cricket',5],['Football',4],['Track',2.5],['Swim',3.5]]],
      ],
      render([tot, title, cats], S) {
        const syms = cats.reduce((a, c) => a + c[1], 0), ans = tot / syms;
        return {
          promptHtml: `<p class="q-text">The pictograph below represents <b>${tot} children</b>. How many children does 1 full symbol represent?</p>`,
          diagramHtml: S.pictograph(title, cats),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} children</b> — ${tot} &divide; ${syms} total symbols = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [180, 185],
      variants: [
        ['favourite colours','Colour',[['Red',8],['Blue',8],['Yellow',12],['Green',3]]],
        ['favourite colours','Colour',[['Red',13],['Blue',7],['Yellow',9],['Green',6]]],
        ['favourite colours','Colour',[['Red',5],['Blue',14],['Yellow',8],['Green',11]]],
        ['favourite colours','Colour',[['Red',6],['Blue',9],['Yellow',7],['Green',13]]],
        ['favourite fruits','Fruit',[['Mango',14],['Apple',9],['Orange',11],['Pear',4]]],
        ['favourite fruits','Fruit',[['Mango',7],['Apple',12],['Orange',8],['Pear',6]]],
        ['favourite fruits','Fruit',[['Mango',9],['Apple',6],['Orange',15],['Pear',8]]],
        ['favourite sports','Sport',[['Cricket',13],['Football',11],['Tennis',4],['Track',7]]],
        ['favourite sports','Sport',[['Cricket',8],['Football',14],['Tennis',6],['Track',9]]],
        ['favourite sports','Sport',[['Cricket',7],['Football',9],['Tennis',5],['Track',12]]],
        ['favourite snacks','Snack',[['Chips',11],['Nuts',6],['Fruit',14],['Cake',9]]],
        ['favourite snacks','Snack',[['Chips',15],['Nuts',8],['Fruit',10],['Cake',7]]],
        ['favourite colours','Colour',[['Purple',12],['Orange',7],['Pink',9],['Black',4]]],
        ['favourite colours','Colour',[['Purple',6],['Orange',13],['Pink',8],['Black',9]]],
        ['favourite drinks','Drink',[['Juice',9],['Water',14],['Milk',7],['Tea',5]]],
        ['favourite drinks','Drink',[['Juice',13],['Water',10],['Milk',8],['Tea',4]]],
      ],
      render([topic, hdr, rows], S) {
        const top = [...rows].sort((a, b) => b[1] - a[1])[0];
        return {
          promptHtml: `<p class="q-text">The tally chart below shows the ${topic} of some students. What ${hdr.toLowerCase()} represents the mode?</p>
            <table class="exam-table" style="width:240px;"><tr><th>${hdr}</th><th>No. of Students</th></tr>
              ${rows.map(([l, c]) => `<tr><td style="text-align:left;font-weight:700;">${l}</td><td style="text-align:left;">${S.tally(c)}</td></tr>`).join('')}
            </table>`,
          diagramHtml: '',
          answer: top[0],
          solutionHtml: `<b>Answer: ${top[0]}</b> — Highest count is ${top[1]} (${top[0]}).`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [188],
      variants: [
        ['ice-cream cones',[25,18,35]], ['ice-cream cones',[24,19,29]], ['ice-cream cones',[32,26,38]],
        ['snow cones',[17,22,27]], ['doubles',[40,31,49]], ['cupcakes',[28,21,35]],
        ['ice-cream cones',[19,24,29]], ['pies',[36,27,42]], ['juice boxes',[22,16,34]],
        ['ice-cream cones',[33,28,44]], ['muffins',[15,23,28]], ['sandwiches',[30,24,39]],
        ['ice-cream cones',[42,35,46]], ['donuts',[21,17,31]], ['rotis',[27,34,41]],
        ['ice-cream cones',[29,22,36]],
      ],
      render([item, vals]) {
        const sum = vals.reduce((a, b) => a + b, 0), ans = sum / 3;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of ${item} sold for <b>three</b> days. Calculate the mean number sold.</p>
            <table class="exam-table" style="width:280px;"><tr><th>Day</th><th>No. Sold</th></tr>
              <tr><td>Monday</td><td>${vals[0]}</td></tr><tr><td>Tuesday</td><td>${vals[1]}</td></tr><tr><td>Wednesday</td><td>${vals[2]}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — (${vals.join(' + ')}) &divide; 3 = ${sum} &divide; 3 = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [83],
      variants: [
        [18,2.5], [14,2.5], [16,3.5], [22,1.5], [12,2.5], [24,1.5], [15,2.4], [20,2.75],
        [16,2.25], [18,1.5], [14,3.5], [25,1.6], [12,3.25], [22,2.5], [16,1.75], [24,2.5],
      ],
      render([cnt, len]) {
        const ans = Number((cnt * len).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${cnt} identical tables fit exactly along the length of a hall. Each table measures ${len} m in length. What is the <b>total</b> length of the hall?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — ${cnt} &times; ${len} m = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [375,225], [400,240], [300,195], [250,175], [500,325], [240,156], [360,270], [450,270],
        [200,130], [320,240], [600,450], [280,168], [350,210], [480,360], [420,294], [500,375],
      ],
      render([tot, read]) {
        const left = tot - read, ans = Math.round((left / tot) * 100);
        return {
          promptHtml: `<p class="q-text">John has to do a book report on a book that contains ${tot} pages. He has finished reading ${read} pages of the book. What percent of the book does he still have to read?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Left = ${tot} &minus; ${read} = ${left}. (${left}/${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'tins',
      syllabusObj: [22, 29],
      variants: [
        [21,24,16], [19,22,14], [16,20,13], [21,25,18], [17,21,12], [20,24,15],
        [15,18,11], [22,26,19], [18,22,15], [16,19,12], [21,23,14], [19,24,17],
        [14,18,13], [20,25,16], [17,20,14], [23,26,18],
      ],
      render([box, per, rem]) {
        const tot = (box - 1) * per + rem;
        return {
          promptHtml: `<p class="q-text">Darren filled boxes with tins of orange juice and numbered the boxes in the order in which they were filled. He packed the ${tot}th tin in Box ${box} then stopped for lunch. Box ${box} was not completely filled. How many tins were in Box ${box}?</p>`,
          diagramHtml: '',
          answer: rem,
          solutionHtml: `<b>Answer: ${rem} tins</b> — ${box - 1} full boxes hold &lt; ${tot} and ${box} hold &gt; ${tot} &rArr; ${per} tins/box. ${tot} &minus; (${box - 1}&times;${per}) = <b>${rem} tins</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: 'marbles',
      syllabusObj: [59, 69],
      variants: [
        [36,3,7], [24,2,5], [40,4,9], [30,3,8], [28,2,7], [45,5,8], [32,4,7], [27,3,5],
        [42,3,7], [35,5,9], [20,2,9], [48,4,7], [33,3,8], [25,5,7], [36,4,9], [42,6,11],
      ],
      render([sita, n, d], S) {
        const diana = (sita / n) * d, ans = sita + diana;
        return {
          promptHtml: `<p class="q-text">Sita has ${sita} marbles. She has ${S.frac(n, d)} the number of marbles that Diana has. How many marbles do they have <b>altogether</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marbles</b> — 1/${d} = ${sita / n} &rArr; Diana = ${diana}; Altogether = ${sita} + ${diana} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'mixed_number', unit: 'm',
      syllabusObj: [57, 68],
      variants: [
        ['Chloe','Maria',34,1,15,3,4], ['Asha','Tia',28,3,16,1,4], ['Liam','Noah',42,2,17,3,5],
        ['Zoe','Maya',31,5,18,3,8], ['Kira','Nia',25,1,14,2,3], ['Sam','Leo',39,3,20,5,8],
        ['Chloe','Maria',46,1,13,3,4], ['Asha','Tia',33,4,16,1,5], ['Liam','Noah',29,3,15,1,4],
        ['Zoe','Maya',37,7,12,1,8], ['Kira','Nia',44,2,15,1,3], ['Sam','Leo',36,2,13,3,5],
        ['Chloe','Maria',27,3,22,5,8], ['Asha','Tia',41,1,18,3,4], ['Liam','Noah',35,3,14,2,5],
        ['Zoe','Maya',48,5,11,3,8],
      ],
      render([r1, r2, w1, n1, w2, n2, d], S) {
        const ans = w1 + w2 + (n1 + n2) / d;
        return {
          promptHtml: `<p class="q-text">${r2} is at the finish line of a race. ${r1} has run ${S.mixed(w1, n1, d)} m from the start and is ${S.mixed(w2, n2, d)} m behind ${r2}. What is the total distance from the start to the finish line?</p>`,
          diagramHtml: S.numberLine(0, Math.ceil(ans / 10) * 10, 10, [[0, 'START'], [w1 + n1 / d, r1], [ans, `${r2} (FINISH)`]]),
          answer: { str: String(ans), dec: ans },
          solutionHtml: `<b>Answer: ${ans} m</b> — ${w1} ${n1}/${d} + ${w2} ${n2}/${d} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'fc', label: 'Folder Total Cost', prefix: '$' }, { key: 'nc', label: 'Notebook Total Cost', prefix: '$' }, { key: 'nq', label: 'Notebook Quantity' }],
      syllabusObj: [25, 88],
      variants: [
        [8,30,5, 3,2,3], [6,25,4, 4,2,3], [9,20,5, 3,3,2], [12,30,6, 2,2,4],
        [7,24,5, 4,2,3], [8,25,4, 5,2,4], [10,28,6, 3,2,3], [6,30,5, 5,2,2],
        [9,25,4, 4,3,3], [11,20,5, 3,3,4], [8,35,6, 4,2,3], [7,30,4, 3,2,5],
        [12,25,5, 3,2,4], [9,30,6, 4,2,2], [8,24,5, 5,3,2], [10,32,4, 4,2,3],
      ],
      render([nbP, fP, pP, nbQ, fQ, pQ]) {
        const fc = fP * fQ, pc = pP * pQ, nc = nbP * nbQ, tot = fc + pc + nc;
        return {
          promptHtml: `<p class="q-text">Prices: <b>Notebook $${nbP.toFixed(2)}</b>, <b>Folder $${fP.toFixed(2)}</b>, <b>Pen $${pP.toFixed(2)}</b>. Complete Erin&rsquo;s bill:</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Item</th><th>Quantity</th><th>Total Cost</th></tr>
              <tr><td>Notebook</td><td>____</td><td>____</td></tr>
              <tr><td>Folder</td><td>${fQ}</td><td>____</td></tr>
              <tr><td>Pen</td><td>${pQ}</td><td>$${pc.toFixed(2)}</td></tr>
              <tr><td colspan="2"><b>TOTAL</b></td><td><b>$${tot.toFixed(2)}</b></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { fc, nc, nq: nbQ },
          solutionHtml: `<b>Answer: Folder $${fc.toFixed(2)}, Notebook $${nc.toFixed(2)}, Qty ${nbQ}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [74, 82],
      variants: [
        ['0.8','0.2','Kate','Priya','0.1','1.0'], ['0.7','0.3','Sam','Maya','0.1','1.0'],
        ['0.6','0.4','Liam','Zara','0.1','1.0'], ['0.9','0.1','Devon','Nia','0.1','1.0'],
        ['1.8','0.2','Kyle','Asha','1.1','2.0'], ['2.7','0.3','Ryan','Tia','2.1','3.0'],
        ['0.75','0.25','Josh','Elena','0.10','1.00'], ['0.65','0.35','Mark','Sita','0.10','1.00'],
        ['0.5','0.5','Noah','Chloe','0.1','1.0'], ['3.6','0.4','Adam','Priya','3.1','4.0'],
        ['0.85','0.15','Cole','Rene','0.10','1.00'], ['1.4','0.6','Luke','Maya','1.1','2.0'],
        ['0.9','0.3','Evan','Zoe','0.12','1.2'], ['0.8','0.5','Owen','Tia','0.13','1.3'],
        ['0.7','0.6','Jake','Asha','0.13','1.3'], ['0.9','0.4','Sean','Kira','0.13','1.3'],
      ],
      render([a, b, wn, rn, wa, ra]) {
        return {
          promptHtml: `<p class="q-text">Mr Lee gave the question <b>${a} + ${b} = ?</b><br>${wn} wrote <b>${wa}</b>; ${rn} wrote <b>${ra}</b>. Whose answer is correct? Explain your answer.</p>`,
          diagramHtml: '',
          answer: rn,
          solutionHtml: `<b>Model Answer (3 marks):</b> <b>${rn}</b> is correct (${a} + ${b} = <b>${ra}</b> by regrouping tenths/hundredths into ones; ${wa} is smaller than ${a}).`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [45, 48],
      variants: [
        [1,4,8], [1,3,6], [1,2,5], [2,5,10], [3,4,8], [1,5,10], [2,3,6], [1,3,9],
        [3,5,10], [1,4,12], [2,7,9], [1,6,8], [3,7,11], [4,5,9], [1,2,8], [2,5,8],
      ],
      render([n, d1, d2], S) {
        return {
          promptHtml: `<p class="q-text">Can two fractions with the same numerators and different denominators be equal? Explain your answer using ${S.frac(n, d1)} and ${S.frac(n, d2)} as examples.</p>`,
          diagramHtml: '',
          answer: 'No',
          solutionHtml: `<b>Model Answer (3 marks):</b> <b>No</b>. Dividing the same whole into more equal parts (larger denominator) makes each part smaller, so ${n}/${d1} &gt; ${n}/${d2}.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [95],
      variants: [
        [55,40], [60,50], [50,60], [45,40], [40,30], [65,20], [50,80], [60,25],
        [40,50], [70,40], [35,60], [55,20], [45,60], [60,75], [50,40], [30,70],
      ],
      render([boys, gIn]) {
        const g = 100 - boys, ans = boys + (g * gIn) / 100;
        return {
          promptHtml: `<p class="q-text">At a school, ${boys}% of the students are boys. All of the boys and ${gIn}% of the girls participated in the school&rsquo;s concert. What percentage of the students participated in the concert?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Girls = ${g}%; ${gIn}% of ${g}% = ${(g * gIn) / 100}%; Total = ${boys}% + ${(g * gIn) / 100}% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 3, answerType: 'number', unit: 'avocados',
      syllabusObj: [35, 39, 41],
      variants: [
        [60,6,1], [50,5,1], [40,4,1], [70,6,1], [45,5,1], [55,7,1], [35,4,1], [65,5,1],
        [30,6,2], [42,5,2], [52,4,2], [28,6,1], [75,5,1], [48,7,1], [36,8,1], [62,4,2],
      ],
      render([st, fd, ds]) {
        const t = [st]; for (let i = 0; i < 5; i++) t.push(t[i] + fd + i * ds);
        const ans = t.reduce((a, b) => a + b, 0);
        return {
          promptHtml: `<p class="q-text">A farmer sold avocados over 6 days following a pattern. How many avocados were sold <b>altogether</b> for the 6 days?</p>
            <table class="exam-table" style="width:94%;"><tr><th>Day</th><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td></tr>
            <tr><th>Avocados Sold</th><td>${t[0]}</td><td>${t[1]}</td><td>${t[2]}</td><td>${t[3]}</td><td></td><td></td></tr></table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} avocados</b> — Day 5 = ${t[4]}, Day 6 = ${t[5]}; Sum = ${t.join(' + ')} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [147, 152],
      variants: [
        [[[2,1],[8,1],[4,5],[2,3]], 2], [[[1,1],[7,1],[7,3],[3,5],[1,3]], 2],
        [[[2,1],[8,1],[6,5],[2,5]], 2], [[[1,1],[9,1],[5,5]], 2],
        [[[2,1],[7,1],[7,4],[4,4],[2,2]], 2], [[[2,1],[8,1],[8,3],[4,5],[2,5]], 2],
        [[[2,1],[8,1],[4,5],[2,3]], 3], [[[1,1],[7,1],[5,5],[1,5]], 3],
        [[[2,1],[6,1],[8,3],[6,5],[2,5]], 2], [[[3,1],[9,1],[5,5],[3,3]], 3],
        [[[1,1],[5,1],[9,5],[1,5]], 2], [[[2,1],[8,1],[8,5],[6,5]], 2],
        [[[1,2],[5,0],[9,2],[5,6]], 2], [[[2,1],[7,1],[9,3],[7,5],[2,5]], 2],
        [[[2,1],[8,1],[4,5],[2,3]], 4], [[[1,1],[9,1],[7,5],[3,5]], 2],
      ],
      render([verts, side], S) {
        let s = 0;
        for (let i = 0; i < verts.length; i++) { const [x1, y1] = verts[i], [x2, y2] = verts[(i + 1) % verts.length]; s += x1 * y2 - x2 * y1; }
        const gridSq = Math.abs(s) / 2, ans = gridSq * side * side;
        return {
          promptHtml: '<p class="q-text">What is the area of the shaded figure below?</p>',
          diagramHtml: S.shadedGrid(verts, side),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — ${gridSq} grid squares &times; (${side}&times;${side} = ${side * side} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [134, 136],
      variants: [
        [3,2,35], [4,2,75], [3,1,85], [5,3,45], [4,3,20], [3,2,15], [5,4,30], [4,2,60],
        [3,2,55], [6,4,75], [4,3,15], [5,3,80], [3,1,65], [4,2,45], [5,4,10], [6,5,25],
      ],
      render([tm, lm, lc]) {
        const ans = tm * 100 - (lm * 100 + lc);
        return {
          promptHtml: `<p class="q-text">A kite is at the top of a tree of height <b>${tm} m</b>. A ladder beside it measures <b>${lm} m ${lc} cm</b>. By how much should the ladder be extended (in cm) to reach the kite?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${tm * 100} cm &minus; ${lm * 100 + lc} cm = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: 'tiles',
      syllabusObj: [152, 154],
      variants: [
        [10,8,2,4,20], [10,6,2,3,20], [12,8,4,3,25], [8,6,2,2,20], [10,8,3,4,25],
        [12,6,3,2,20], [9,8,3,4,50], [10,7,2,3,25], [14,8,4,3,50], [8,8,2,4,20],
        [12,9,4,3,25], [11,6,3,2,20], [10,9,2,5,25], [12,7,4,2,20], [9,6,3,2,25], [10,10,4,4,20],
      ],
      render([tw, th, cw, ch, tile], S) {
        const area = tw * th - cw * ch, perM2 = (100 / tile) ** 2, ans = area * perM2;
        return {
          promptHtml: `<p class="q-text">Mr Deo wants to tile the floor below using square tiles ${tile} cm in length. How many tiles will he need to cover the floor?</p>`,
          diagramHtml: S.lShape(tw, th, cw, ch, 'm', 'Floor'),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString()} tiles</b> — Area = ${area} m&sup2; &times; ${perM2} tiles/m&sup2; = <b>${ans.toLocaleString()}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', unit: 'm²',
      syllabusObj: [150, 153, 154],
      variants: [
        [5,4,0.5,2.5], [6,5,1,3], [8,6,1,4], [6,4.5,0.5,3], [7,5.5,0.5,3], [8,6.5,0.5,4],
        [5,4,1,2], [6,5,0.5,2], [10,8,1,5], [7,6,1,3.5], [5,3.5,0.5,2.5], [8,7,1,3],
        [6,4,0.5,2.5], [9,7,1,4], [7,5,0.5,4], [10,7.5,0.5,4],
      ],
      render([ys, sw, gap, gh]) {
        const gw = Number((sw - gap).toFixed(2)), gA = Number((gw * gh).toFixed(2)), ans = Number((ys * ys - gA).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A square yard of side ${ys} m is paved <b>except</b> for 2 identical rectangular patches of grass (total span ${sw} m including a ${gap} m paved gap between them; each patch is ${gh} m tall). What is the <b>total</b> area of the paved section?</p>`,
          diagramHtml: `<svg viewBox="0 0 340 210" width="320" height="198"><rect x="30" y="10" width="280" height="180" fill="#fff" stroke="#111" stroke-width="2"/><rect x="64" y="40" width="84" height="110" fill="#eef6ee" stroke="#111" stroke-width="1.6"/><rect x="176" y="40" width="84" height="110" fill="#eef6ee" stroke="#111" stroke-width="1.6"/><text x="106" y="98" text-anchor="middle" font-weight="700">Grass</text><text x="218" y="98" text-anchor="middle" font-weight="700">Grass</text><text x="162" y="98" text-anchor="middle" font-size="12" font-weight="700">${gap}m</text><text x="284" y="98" text-anchor="middle" font-size="12.5" font-weight="700">${gh}m</text><text x="162" y="170" text-anchor="middle" font-size="13" font-weight="700">${sw} m</text><text x="170" y="204" text-anchor="middle" font-size="13.5" font-weight="700">${ys} m</text></svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Yard ${ys * ys} m&sup2; &minus; Grass (${gw}&times;${gh} = ${gA} m&sup2;) = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[9,2],[5,2],[3,4],[5,6],[3,8],[9,8]], [[9,2],[6,2],[4,4],[6,6],[4,8],[9,8]],
        [[9,2],[4,2],[6,5],[4,8],[9,8]], [[9,1],[5,1],[5,3],[3,5],[5,7],[5,9],[9,9]],
        [[9,2],[3,2],[5,5],[3,8],[9,8]], [[9,1],[6,3],[3,3],[3,7],[6,7],[9,9]],
        [[9,2],[6,2],[6,4],[3,4],[3,7],[6,7],[6,9],[9,9]], [[9,1],[4,4],[6,4],[3,7],[6,7],[6,9],[9,9]],
        [[9,2],[4,2],[2,5],[4,8],[9,8]], [[9,1],[5,3],[2,3],[5,6],[2,9],[9,9]],
        [[9,2],[7,2],[5,4],[7,6],[5,8],[9,8]], [[9,1],[4,1],[4,4],[2,6],[4,9],[9,9]],
        [[9,2],[5,2],[5,5],[2,5],[5,8],[9,8]], [[9,1],[6,1],[3,4],[6,7],[3,9],[9,9]],
        [[9,2],[3,2],[3,5],[6,5],[6,8],[9,8]], [[9,1],[5,2],[2,5],[5,8],[9,9]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [18 - c, r]);
        const cell = 21, ox = 12, oy = 22;
        let g = '';
        for (let c = 0; c <= 18; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 11 * cell}" stroke="#666" stroke-width="0.7"/>`;
        for (let r = 0; r <= 11; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 18 * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.7"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 9 * cell;
        return {
          promptHtml: '<p class="q-text">Complete the shape using <b>XY</b> as the line of symmetry (click grid points to the right of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 18 * cell} ${oy * 2 + 11 * cell}" width="402" height="275" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="9" data-maxc="18" data-maxr="11">
            ${g}<line x1="${xyX}" y1="${oy}" x2="${xyX}" y2="${oy + 11 * cell}" stroke="#111" stroke-width="2.3"/>
            <text x="${xyX}" y="${oy - 6}" text-anchor="middle" font-size="14" font-weight="700">X</text>
            <text x="${xyX}" y="${oy + 11 * cell + 16}" text-anchor="middle" font-size="14" font-weight="700">Y</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4"/>
            <polyline class="sym-sol" points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${xyX - 6}" y="${oy - 6}" width="${9 * cell + 12}" height="${11 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answer (2 marks):</b> Reflect every corner across <b>XY</b>: ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [111, 112],
      variants: [
        ['Isosceles Trapezium','Rectangle','1 pair vs 2 pairs parallel; 0 vs 4 right angles; 1 vs 2 lines of symmetry'],
        ['Parallelogram','Rectangle','0 vs 4 right angles; 0 vs 2 lines of symmetry'],
        ['Rhombus','Square','0 vs 4 right angles; 2 vs 4 lines of symmetry'],
        ['Kite','Square','0 vs 2 pairs parallel; adjacent vs all 4 sides equal; 1 vs 4 lines of symmetry'],
        ['Isosceles Trapezium','Square','1 vs 2 pairs parallel; 0 vs 4 right angles; 1 vs 4 lines of symmetry'],
        ['Rectangle','Square','Opposite vs all 4 sides equal; 2 vs 4 lines of symmetry'],
        ['Right Trapezium','Rectangle','1 vs 2 pairs parallel; 2 vs 4 right angles; 0 vs 2 lines of symmetry'],
        ['Parallelogram','Square','Opposite vs all 4 sides equal; 0 vs 4 right angles; 0 vs 4 lines of symmetry'],
        ['Kite','Rectangle','0 vs 2 pairs parallel; 1 vs 2 lines of symmetry; 0 vs 4 right angles'],
        ['Rhombus','Rectangle','All 4 vs opposite sides equal; 0 vs 4 right angles'],
        ['Isosceles Trapezium','Parallelogram','1 vs 2 pairs parallel; 1 vs 0 lines of symmetry'],
        ['Kite','Parallelogram','0 vs 2 pairs parallel; 1 vs 0 lines of symmetry'],
        ['Right Trapezium','Square','1 vs 2 pairs parallel; 2 vs 4 right angles; 0 vs 4 lines of symmetry'],
        ['Rhombus','Isosceles Trapezium','2 vs 1 pairs parallel; all 4 equal sides vs 1 pair equal; 2 vs 1 lines of symmetry'],
        ['Rectangle','Kite','2 vs 0 pairs parallel; 4 right angles; 2 vs 1 lines of symmetry'],
        ['Square','Isosceles Trapezium','2 vs 1 pairs parallel; 4 vs 0 right angles; 4 vs 1 lines of symmetry'],
      ],
      render([a, b, diffs]) {
        return {
          promptHtml: `<p class="q-text">Two boys have kites in the shape of quadrilaterals: <b>Kite A (${a})</b> and <b>Kite B (${b})</b>. Write <b>two</b> differences in the properties of Kite A and Kite B.</p>`,
          diagramHtml: '',
          answer: diffs,
          solutionHtml: `<b>Model Answer (2 marks):</b> ${diffs}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 3, answerType: 'multi_field',
      fields: [{ key: 'j1', label: 'Turn 1 (Joey)' }, { key: 'm2', label: 'Turn 2 (Michael)' }, { key: 'j3', label: 'Turn 3 (Joey)' }],
      syllabusObj: [126, 127],
      variants: [
        [0,true,2,1,'half turns','quarter turns'], [1,true,2,1,'half turns','quarter turns'],
        [2,true,2,1,'half turns','quarter turns'], [3,true,2,1,'half turns','quarter turns'],
        [0,false,2,1,'half turns','quarter turns'], [1,false,2,1,'half turns','quarter turns'],
        [2,false,2,1,'half turns','quarter turns'], [3,false,2,1,'half turns','quarter turns'],
        [0,true,2,3,'half turns','three-quarter turns'], [1,true,2,3,'half turns','three-quarter turns'],
        [2,true,2,3,'half turns','three-quarter turns'], [3,true,2,3,'half turns','three-quarter turns'],
        [0,true,1,2,'quarter turns','half turns'], [1,true,1,2,'quarter turns','half turns'],
        [2,false,1,2,'quarter turns','half turns'], [3,false,1,2,'quarter turns','half turns'],
      ],
      render([st, cw, ms, js, md, jd]) {
        const D = ['North','East','South','West'];
        const f = (step, t) => D[((st + (cw ? 1 : -1) * step * t) % 4 + 4) % 4];
        const j1 = f(js, 1), m2 = f(ms, 2), j3 = f(js, 3);
        return {
          promptHtml: `<p class="q-text">Michael and Joey turned <b>${cw ? 'clockwise' : 'anti-clockwise'}</b> starting <b>facing ${D[st].toLowerCase()}</b>. Michael made ${md} and Joey made ${jd}. Complete the table:</p>
            <table class="exam-table" style="width:74%;">
              <tr><th>Turn</th><th>Michael</th><th>Joey</th></tr>
              <tr><td><b>0 (Start)</b></td><td><b>${D[st]}</b></td><td><b>${D[st]}</b></td></tr>
              <tr><td>1</td><td>${f(ms, 1)}</td><td>____</td></tr>
              <tr><td>2</td><td>____</td><td>${f(js, 2)}</td></tr>
              <tr><td>3</td><td>${f(ms, 3)}</td><td>____</td></tr>
              <tr><td>4</td><td>${f(ms, 4)}</td><td>${f(js, 4)}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { j1, m2, j3 },
          solutionHtml: `<b>Answer:</b> Joey T1 = <b>${j1}</b>, Michael T2 = <b>${m2}</b>, Joey T3 = <b>${j3}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 180],
      variants: [
        [[5,10,15,20,25,30],[5,7,10,8,6,4],15], [[5,10,15,20,25,30],[4,6,12,10,8,10],15],
        [[5,10,15,20,25,30],[2,6,8,10,9,5],20], [[5,10,15,20,25,30],[3,5,7,12,8,5],15],
        [[5,10,15,20,25,30],[6,4,10,15,10,5],20], [[5,10,15,20,25,30],[4,8,8,10,6,4],15],
        [[5,10,15,20,25,30],[5,5,15,10,9,6],20], [[5,10,15,20,25,30],[2,4,14,10,6,4],15],
        [[5,10,15,20,25,30],[3,7,10,10,5,5],20], [[5,10,15,20,25,30],[6,6,9,9,6,4],15],
        [[5,10,15,20,25,30],[4,11,10,10,9,6],20], [[5,10,15,20,25,30],[3,3,12,8,8,6],15],
        [[5,10,15,20,25,30],[5,10,10,12,8,5],20], [[5,10,15,20,25,30],[2,8,12,8,6,4],15],
        [[5,10,15,20,25,30],[4,6,6,12,7,5],20], [[5,10,15,20,25,30],[1,5,10,10,8,6],15],
      ],
      render([sc, cnt, th]) {
        const tot = cnt.reduce((a, b) => a + b, 0);
        const q = cnt.filter((_, i) => sc[i] >= th).reduce((a, b) => a + b, 0);
        const ans = Math.round((q / tot) * 100);
        return {
          promptHtml: `<p class="q-text">What percentage of the students had a score of <b>at least</b> ${th}?</p>
            <table class="exam-table" style="width:94%;"><tr><th>Score</th>${sc.map((s) => `<td>${s}</td>`).join('')}</tr><tr><th>Students</th>${cnt.map((c) => `<td>${c}</td>`).join('')}</tr></table>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — (${q} / ${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'open_rubric',
      syllabusObj: [180, 182, 183],
      variants: [
        [200,[['Ian',25],['Ray',10],['Terry',55],['Eden',30],['Zac',40]]],
        [220,[['Ian',30],['Ray',15],['Terry',60],['Eden',25],['Zac',45]]],
        [180,[['Ian',20],['Ray',10],['Terry',50],['Eden',35],['Zac',30]]],
        [240,[['Ian',35],['Ray',20],['Terry',65],['Eden',40],['Zac',45]]],
        [200,[['Ian',15],['Ray',45],['Terry',30],['Eden',55],['Zac',20]]],
        [250,[['Ian',40],['Ray',25],['Terry',50],['Eden',30],['Zac',60]]],
        [190,[['Ian',25],['Ray',15],['Terry',45],['Eden',35],['Zac',30]]],
        [210,[['Ian',55],['Ray',15],['Terry',30],['Eden',40],['Zac',25]]],
        [230,[['Ian',30],['Ray',20],['Terry',60],['Eden',35],['Zac',50]]],
        [200,[['Ian',20],['Ray',15],['Terry',45],['Eden',25],['Zac',55]]],
        [260,[['Ian',35],['Ray',25],['Terry',65],['Eden',45],['Zac',40]]],
        [175,[['Ian',15],['Ray',10],['Terry',50],['Eden',25],['Zac',35]]],
        [220,[['Ian',45],['Ray',15],['Terry',35],['Eden',60],['Zac',25]]],
        [200,[['Ian',30],['Ray',10],['Terry',40],['Eden',50],['Zac',35]]],
        [240,[['Ian',25],['Ray',20],['Terry',55],['Eden',40],['Zac',65]]],
        [210,[['Ian',35],['Ray',10],['Terry',60],['Eden',30],['Zac',45]]],
      ],
      render([goal, boys], S) {
        const sum = boys.reduce((a, b) => a + b[1], 0), top = [...boys].sort((a, b) => b[1] - a[1])[0];
        return {
          promptHtml: `<p class="q-text">The bar graph shows raffle tickets sold by five boys. Total tickets to be sold was <b>${goal}</b>. Which boy or boys should be given more tickets to sell? Give a reason.</p>`,
          diagramHtml: S.barChart('RAFFLE TICKETS SOLD', 'Boy', 'Tickets Sold', boys, 70, 10),
          answer: top[0],
          solutionHtml: `<b>Model Answer (3 marks):</b> ${sum} sold, ${goal - sum} remaining. <b>${top[0]}</b> sold the most (${top[1]}), so giving ${top[0]} more tickets gives the best chance of selling all ${goal}.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 3, answerType: 'number', unit: 'marks',
      syllabusObj: [187, 189],
      variants: [
        [4,73,5], [4,70,4], [3,76,5], [4,75,4], [5,72,4], [3,74,6], [4,68,5], [4,74,5],
        [5,70,5], [3,78,5], [4,66,6], [4,77,4], [5,75,3], [3,72,7], [4,69,6], [4,76,4],
      ],
      render([cnt, mean, inc]) {
        const ans = (cnt + 1) * (mean + inc) - cnt * mean;
        return {
          promptHtml: `<p class="q-text">Arnold&rsquo;s mean mark in ${cnt} tests is ${mean}. He wants to increase his mean by ${inc} marks. How many marks must he score in test #${cnt + 1}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marks</b> — (${cnt + 1}&times;${mean + inc}) &minus; (${cnt}&times;${mean}) = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q45) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 4, answerType: 'number', unit: 'magnets',
      syllabusObj: [31, 97, 99],
      variants: [
        [2,4,7,15], [3,5,6,12], [2,5,8,14], [4,6,5,11], [3,6,7,10], [2,4,9,13],
        [3,4,6,15], [2,6,5,12], [4,7,4,10], [3,5,8,11], [2,3,9,16], [5,8,4,9],
        [2,5,6,13], [3,7,5,12], [4,6,7,9], [2,4,11,14],
      ],
      render([mC, sC, ex, sp]) {
        const tot = (sp + ex) * mC + sp * sC, ans = sp + ex;
        return {
          promptHtml: `<p class="q-text">Omari bought some magnets and spinners. Each magnet cost $${mC.toFixed(2)} and each spinner cost $${sC.toFixed(2)}. He bought ${ex} more magnets than spinners and spent a total of $${tot.toFixed(2)}. How many magnets did he buy?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} magnets</b> — Extra = $${ex * mC}; Remaining = $${tot - ex * mC}; Pairs = $${tot - ex * mC} &divide; $${mC + sC} = ${sp}; Magnets = ${sp} + ${ex} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'b', label: 'Burger(s)' }, { key: 's', label: 'Salad(s)' }],
      syllabusObj: [25, 31, 97],
      variants: [
        [4,8,24,21,3], [4,6,25,20,2], [5,8,24,20,3], [4,10,26,22,3], [6,8,25,21,4],
        [5,6,23,19,2], [4,7,28,23,1], [5,10,26,21,4], [4,9,24,20,3], [6,7,22,18,5],
        [5,8,27,22,3], [4,5,25,21,2], [6,10,24,20,4], [5,7,26,23,2], [4,8,29,24,3], [5,9,25,20,4],
      ],
      render([ppl, pP, bP, sP, bur]) {
        const sal = ppl - bur, tot = ppl * pP + bur * bP + sal * sP;
        return {
          promptHtml: `<p class="q-text">A family of ${ppl} persons bought lunch from the menu: <b>Fruit Punch $${pP.toFixed(2)}</b>, <b>Burger $${bP.toFixed(2)}</b>, <b>Salads $${sP.toFixed(2)}</b>. The total bill was <b>$${tot.toFixed(2)}</b>. Each person&rsquo;s meal included a fruit punch. How many burger(s) and salad(s) were bought?</p>`,
          diagramHtml: '',
          answer: { b: bur, s: sal },
          solutionHtml: `<b>Answer: ${bur} burger(s), ${sal} salad(s)</b> — Punches = $${ppl * pP}; Remaining = $${tot - ppl * pP} for ${ppl} meals.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 4, answerType: 'number', unit: 'cm',
      syllabusObj: [39, 137],
      variants: [
        [3,4,3,12], [4,3,3,11], [2,5,3,12], [3,5,2,10], [4,4,3,12], [3,6,4,13],
        [2,4,3,14], [5,3,3,11], [3,3,2,12], [4,5,3,10], [2,6,4,12], [3,4,5,14],
        [4,6,3,11], [5,4,2,10], [3,5,4,15], [2,3,3,13],
      ],
      render([cw, gap, sc, ec]) {
        const f3 = 3 * cw + 2 * gap, nC = ec - sc + 1, nG = ec - sc, ans = nC * cw + nG * gap;
        return {
          promptHtml: `<p class="q-text">Identical rectangular cards (width ${cw} cm each) are placed equally spaced on a line. The total distance from the 1st card to the 3rd card is ${f3} cm. What is the total distance from card #${sc} to card #${ec}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Gap = (${f3} &minus; ${3 * cw}) &divide; 2 = ${gap} cm. ${nC} cards + ${nG} gaps = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'a', label: '(a) Cubes' }, { key: 'b', label: '(b) Steps' }],
      syllabusObj: [41, 119, 120],
      variants: [
        [3,6,9], [3,5,8], [2,6,10], [4,5,8], [3,7,10], [2,7,9], [4,6,9], [3,6,8],
        [2,5,8], [4,5,7], [3,8,10], [2,8,11], [3,5,7], [4,6,8], [2,6,9], [3,7,9],
      ],
      render([wc, sa, sb]) {
        const ansA = wc * ((sa * (sa + 1)) / 2), cubesB = wc * ((sb * (sb + 1)) / 2);
        return {
          promptHtml: `<p class="q-text">Cubes are used to build staircases that are ${wc} cubes wide (1 step = ${wc}, 2 steps = ${wc * 3}, 3 steps = ${wc * 6}, 4 steps = ${wc * 10} cubes).<br>(a) How many cubes are needed for ${sa} steps?<br>(b) How many steps can be built with ${cubesB} cubes?</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: sb },
          solutionHtml: `<b>Answer: (a) ${ansA} cubes, (b) ${sb} steps</b> — Formula: ${wc} &times; (1 + 2 + &hellip; + n).`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 4, answerType: 'multi_field',
      fields: [{ key: 'm', label: 'Maya gives', unit: 'stickers' }, { key: 'r', label: 'Rene gives', unit: 'stickers' }],
      syllabusObj: [186, 189],
      variants: [
        [285,350,175], [240,300,150], [260,310,150], [320,390,190], [215,275,140],
        [290,340,180], [250,320,150], [305,365,200], [230,295,135], [275,335,170],
        [310,380,210], [220,280,130], [265,345,170], [295,355,190], [245,315,160], [330,400,200],
      ],
      render([maya, rene, zara]) {
        const avg = (maya + rene + zara) / 3, m = maya - avg, r = rene - avg;
        return {
          promptHtml: `<p class="q-text">Maya has ${maya} stickers, Rene has ${rene} stickers and Zara has ${zara} stickers. How many stickers must Rene and Maya give to Zara so that the 3 girls will have the same number of stickers?</p>`,
          diagramHtml: '',
          answer: { m, r },
          solutionHtml: `<b>Answer: Maya gives ${m}, Rene gives ${r}</b> — Equal share = (${maya}+${rene}+${zara}) &divide; 3 = ${avg}.`,
        };
      },
    },
  ],
};
