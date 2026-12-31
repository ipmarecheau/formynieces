/**
 * ============================================================================
 * T&T SEA 2016 Mathematics (04234011/T&T SEA 2016) — Declarative Paper Spec
 * 46 Questions | 100 Marks (Sec I: 20m, Sec II: 50m, Sec III: 30m)
 * 61 Versions per Question (Original 2016 Exam + 60 Distinct Drills = 2,806)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2016,
  code: '04234011/T&T SEA 2016',
  title: 'T&T SEA 2016 Mathematics',
  durationMinutes: 75,
  startPageNum: 5,
  questions: [
    // ========================== SECTION I (Q1–Q20, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [1],
      variants: [
        [109215], [204318], [315407], [408126], [512609], [607314], [719502], [803417],
        [914208], [126503], [230419], [305712], [418206], [506813], [614905], [702316],
        [105312], [118409], [134206], [147815], [162045], [179308], [193524], [208614], [217403],
        [243915], [256082], [269713], [284106], [295340], [307821], [319405], [328617], [342095],
        [356718], [374209], [389514], [403718], [416902], [429531], [452078], [467319], [483604],
        [495217], [504916], [523708], [538412], [549063], [571824], [586309], [602719], [618450],
        [635907], [648213], [673094], [689512], [705841], [724906], [748315], [763029], [785419],
      ],
      render([n]) {
        const ones = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
        const tens = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
        const under1000 = (x) => {
          const h = Math.floor(x / 100), rem = x % 100;
          const parts = [];
          if (h) parts.push(`${ones[h]} hundred`);
          if (rem) {
            if (rem < 20) parts.push(ones[rem]);
            else {
              const t = Math.floor(rem / 10), o = rem % 10;
              parts.push(o ? `${tens[t]}-${ones[o]}` : tens[t]);
            }
          }
          return parts.length === 2 ? `${parts[0]} and ${parts[1]}` : (parts[0] || '');
        };
        const th = Math.floor(n / 1000), rest = n % 1000;
        const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
        const words = cap(`${under1000(th)} thousand, ${under1000(rest)}`);
        const buildRe = (x) => {
          const h = Math.floor(x / 100), rem = x % 100;
          let s = '';
          if (h) s += `${ones[h]}\\s+hundred`;
          if (h && rem) s += '(?:\\s+and)?\\s+';
          if (rem) {
            if (rem < 20) s += ones[rem];
            else {
              const t = Math.floor(rem / 10), o = rem % 10;
              s += o ? `${tens[t]}[\\s-]+${ones[o]}` : tens[t];
            }
          }
          return s;
        };
        const re = new RegExp(`^${buildRe(th)}\\s+thousand[,\\s]+(?:and\\s+)?${buildRe(rest)}\\.?$`, 'i');
        const fmt = `${th} ${String(rest).padStart(3, '0')}`;
        return {
          promptHtml: `<p class="q-text">Write in words <b>${fmt}</b>.</p>`,
          diagramHtml: '',
          answer: [re],
          sampleText: words,
          solutionHtml: `<b>Answer: ${words}</b> — ${th} thousand (${under1000(th)} thousand) and ${rest} (${under1000(rest)}).`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [3],
      variants: [
        ['87564', 0], ['45821', 1], ['63947', 2], ['92485', 0],
        ['71368', 3], ['58219', 1], ['34762', 2], ['86195', 0],
        ['29473', 4], ['64518', 1], ['91834', 2], ['53629', 3],
        ['78415', 0], ['42956', 1], ['36781', 2], ['85249', 3],
        ['19472', 0], ['28365', 1], ['37194', 2], ['46582', 3], ['59271', 4], ['68413', 0], ['73925', 1],
        ['84167', 2], ['95328', 3], ['16843', 4], ['27591', 0], ['38426', 1], ['49175', 2], ['54738', 3],
        ['62894', 4], ['75316', 0], ['81942', 1], ['93657', 2], ['14789', 3], ['25934', 4], ['36287', 0],
        ['47815', 1], ['58362', 2], ['69417', 3], ['72648', 4], ['83519', 0], ['94726', 1], ['15396', 2],
        ['26748', 3], ['39152', 4], ['41863', 0], ['52694', 1], ['67381', 2], ['74926', 3], ['89235', 4],
        ['96481', 0], ['18257', 1], ['24693', 2], ['35817', 3], ['48392', 4], ['56174', 0], ['61948', 1],
        ['79532', 2], ['82476', 3], ['97135', 4],
      ],
      render([numStr, idx]) {
        const names = [
          { lbl: 'Tens of Thousands', alts: ['tens of thousands','tens of thousand','ten thousands','ten thousand','10000','10 000','10,000'] },
          { lbl: 'Thousands', alts: ['thousands','thousand','1000','1 000','1,000'] },
          { lbl: 'Hundreds', alts: ['hundreds','hundred','100'] },
          { lbl: 'Tens', alts: ['tens','ten','10'] },
          { lbl: 'Ones', alts: ['ones','one','units','unit','1'] },
        ];
        const spaced = numStr.split('').map((d, i) => {
          const sp = i === 2 ? ' ' : '';
          return `${sp}${i === idx ? `<b class="u-digit">${d}</b>` : d}`;
        }).join('');
        const info = names[idx];
        return {
          promptHtml: `<p class="q-text">State the <b>place value</b> of the underlined digit.</p>
            <p class="q-text" style="margin-left:36px;font-size:17px;letter-spacing:0.5px;">${spaced}</p>`,
          diagramHtml: '',
          answer: info.alts,
          solutionHtml: `<b>Answer: ${info.lbl}</b> — The underlined digit <b>${numStr[idx]}</b> is in the <b>${info.lbl}</b> place.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [7215, 2456], [5348, 3267], [6184, 2539], [4527, 3685],
        [3469, 5248], [6275, 1947], [4836, 3578], [5194, 2869],
        [7328, 1895], [3654, 4768], [6419, 2794], [5827, 3486],
        [4295, 4837], [7146, 2389], [3875, 5468], [6538, 2679],
        [2478, 3659], [4186, 2947], [5269, 3845], [3574, 4689], [6348, 2795], [1895, 5468], [4729, 3586],
        [2864, 5378], [5637, 2894], [3948, 4276], [6175, 2948], [2759, 4683], [4387, 3765], [5492, 2639],
        [3168, 4957], [6483, 1859], [2947, 5286], [4618, 3594], [5739, 2485], [3826, 4397], [6254, 2879],
        [1968, 6347], [4573, 3648], [2689, 5734], [5384, 2958], [3479, 4865], [6192, 2939], [2548, 5674],
        [4863, 3279], [5127, 3986], [3795, 4428], [6547, 1786], [2389, 5846], [4925, 3198], [5864, 2379],
        [3257, 4869], [6379, 2745], [1746, 6589], [4489, 3627], [2837, 5496], [5518, 2794], [3684, 4539],
        [6148, 2975], [2496, 5738], [4735, 3487],
      ],
      render([a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<div style="margin-left:34px;font-size:17px;font-family:'Times New Roman',serif;line-height:1.5;display:inline-block;text-align:right;">
              <div>${String(a).split('').join('&thinsp;')}</div>
              <div style="border-bottom:1.5px solid #111;padding-bottom:2px;">+&nbsp;&nbsp;${String(b).split('').join('&thinsp;')}</div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [46],
      variants: [
        [3, 5, 3], [2, 7, 4], [4, 9, 3], [5, 6, 4],
        [3, 8, 5], [2, 5, 6], [4, 7, 4], [3, 4, 7],
        [5, 8, 3], [2, 9, 5], [7, 10, 3], [5, 9, 4],
        [3, 7, 6], [4, 5, 5], [5, 12, 3], [7, 8, 4],
        [2, 3, 3], [3, 4, 3], [2, 5, 3], [4, 5, 3], [5, 6, 3], [2, 7, 3], [3, 7, 3], [4, 7, 3], [5, 7, 3],
        [6, 7, 3], [3, 8, 3], [7, 8, 3], [2, 9, 3], [5, 9, 3], [7, 9, 3], [8, 9, 3], [3, 10, 3],
        [9, 10, 3], [2, 11, 3], [3, 11, 3], [4, 11, 3], [5, 11, 3], [7, 12, 3], [11, 12, 3], [1, 2, 4],
        [1, 3, 4], [2, 3, 4], [1, 4, 4], [3, 4, 4], [1, 5, 4], [2, 5, 4], [3, 5, 4], [4, 5, 4], [1, 6, 4],
        [1, 7, 4], [3, 7, 4], [5, 7, 4], [6, 7, 4], [1, 8, 4], [3, 8, 4], [5, 8, 4], [2, 9, 4], [4, 9, 4],
        [7, 9, 4], [8, 9, 4],
      ],
      render([n, d, k], S) {
        const top = n * k, ans = d * k;
        return {
          promptHtml: `<p class="q-text" style="margin-left:20px;font-size:17px;">${S.frac(n, d)} = ${S.frac(top, '<span style="display:inline-block;width:22px;height:22px;border:1.4px solid #111;vertical-align:middle;"></span>')}</p>
            <p class="q-text">Find the missing number in the box.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Since ${n} &times; ${k} = ${top}, multiply the denominator by ${k}: ${d} &times; ${k} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [51],
      variants: [
        [2, 1, 6], [3, 2, 5], [4, 1, 3], [2, 3, 8],
        [5, 1, 4], [3, 4, 7], [2, 5, 9], [4, 3, 5],
        [6, 1, 3], [3, 5, 6], [5, 2, 7], [2, 7, 8],
        [4, 2, 9], [3, 3, 4], [5, 3, 8], [6, 2, 5],
        [2, 1, 2], [2, 1, 3], [2, 2, 3], [2, 1, 4], [2, 3, 4], [2, 1, 5], [2, 2, 5], [2, 3, 5], [2, 4, 5],
        [2, 5, 6], [2, 1, 7], [2, 2, 7], [2, 3, 7], [2, 4, 7], [2, 5, 7], [2, 6, 7], [2, 1, 8], [2, 5, 8],
        [2, 1, 9], [2, 2, 9], [2, 4, 9], [2, 7, 9], [2, 8, 9], [2, 1, 10], [2, 3, 10], [2, 7, 10],
        [2, 9, 10], [2, 5, 12], [2, 7, 12], [3, 1, 2], [3, 1, 3], [3, 2, 3], [3, 1, 4], [3, 1, 5],
        [3, 3, 5], [3, 4, 5], [3, 1, 6], [3, 1, 7], [3, 2, 7], [3, 3, 7], [3, 5, 7], [3, 6, 7], [3, 1, 8],
        [3, 3, 8], [3, 5, 8],
      ],
      render([w, n, d], S) {
        const imp = w * d + n;
        const re = new RegExp(`^${imp}\\s*\\/\\s*${d}$`);
        return {
          promptHtml: `<p class="q-text">Write ${S.mixed(w, n, d)} as an improper fraction.</p>`,
          diagramHtml: '',
          answer: [re],
          sampleText: `${imp}/${d}`,
          solutionHtml: `<b>Answer: ${imp}/${d}</b> — (${w} &times; ${d}) + ${n} = ${w * d} + ${n} = ${imp}, giving ${S.frac(imp, d)}.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10],
      variants: [
        [2875], [3420], [5681], [7249], [4512], [6890], [8345], [1763],
        [9184], [3750], [6499], [5501], [8624], [4389], [7915], [2468],
        [1284], [1540], [1892], [2145], [2560], [2918], [3190], [3582], [3947], [4125], [4678], [4830],
        [5219], [5495], [5764], [5912], [6138], [6347], [6615], [6942], [7128], [7456], [7509], [7834],
        [8149], [8472], [8536], [8891], [9245], [9438], [1367], [1625], [2349], [2718], [3264], [3689],
        [4295], [4741], [5136], [5843], [6274], [6758], [7381], [7649], [8263],
      ],
      render([n]) {
        const ans = Math.round(n / 1000) * 1000;
        const h = Math.floor((n % 1000) / 100);
        const fmt = `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}`;
        return {
          promptHtml: `<p class="q-text">Approximate ${fmt} to the NEAREST thousand.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The hundreds digit is <b>${h}</b> (${h >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), so ${fmt} rounds to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [35, 39],
      variants: [
        [27, 9], [16, 8], [21, 7], [18, 6], [24, 12], [35, 7], [32, 8], [45, 9],
        [15, 11], [22, 13], [19, 14], [30, 15], [28, 12], [36, 9], [14, 16], [42, 7],
        [12, 6], [17, 8], [23, 9], [14, 7], [25, 11], [19, 6], [31, 12], [26, 8], [18, 9], [29, 7],
        [34, 13], [21, 11], [16, 14], [38, 9], [27, 12], [13, 15], [41, 8], [24, 14], [33, 11], [15, 13],
        [44, 12], [29, 16], [37, 8], [18, 17], [46, 9], [22, 15], [39, 13], [11, 18], [52, 7], [28, 15],
        [43, 14], [19, 16], [48, 11], [25, 17], [35, 16], [17, 19], [54, 12], [31, 18], [47, 13],
        [23, 19], [56, 14], [34, 17], [49, 15], [26, 21], [58, 13],
      ],
      render([start, step]) {
        const seq = [0, 1, 2, 3].map((i) => start + i * step);
        const ans = start + 4 * step;
        return {
          promptHtml: `<p class="q-text">Write the next term in the following sequence.</p>
            <p class="q-text" style="margin-left:24px;letter-spacing:0.5px;">${seq.join(',&nbsp;&nbsp;')},&nbsp;&nbsp;_________</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Each term increases by ${step}: ${seq[3]} + ${step} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: 'eggs',
      syllabusObj: [21, 24],
      variants: [
        [6, 9], [4, 8], [6, 7], [8, 6], [5, 9], [6, 12], [4, 11], [8, 7],
        [6, 8], [5, 12], [4, 9], [8, 9], [6, 11], [4, 7], [8, 5], [6, 15],
        [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [9, 5], [10, 5], [3, 6], [4, 6], [5, 6], [6, 6], [7, 6],
        [9, 6], [10, 6], [3, 7], [5, 7], [7, 7], [9, 7], [10, 7], [3, 8], [5, 8], [7, 8], [8, 8], [9, 8],
        [10, 8], [3, 9], [7, 9], [9, 9], [10, 9], [3, 10], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10],
        [9, 10], [10, 10], [3, 11], [5, 11], [7, 11], [8, 11], [9, 11], [10, 11], [3, 12], [4, 12],
      ],
      render([eggs, cakes]) {
        const ans = eggs * cakes;
        const cols = Math.ceil(eggs / 2);
        let eggSvg = '';
        for (let i = 0; i < eggs; i++) {
          const r = Math.floor(i / cols), c = i % cols;
          const cx = 36 + c * 32 + (r === 1 ? 8 : 0);
          const cy = 28 + r * 22;
          eggSvg += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="15" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        }
        const w = Math.max(150, cols * 32 + 52);
        const svg = `<svg viewBox="0 0 ${w} 76" width="${w}" height="74" aria-label="Egg carton with ${eggs} eggs">
          <rect x="12" y="34" width="${w - 24}" height="32" rx="8" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          ${eggSvg}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A baker uses ${eggs} eggs to make a cake.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">How many eggs will he use to make ${cakes} similar cakes?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} eggs</b> — ${eggs} &times; ${cakes} = <b>${ans}</b> eggs.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [14],
      variants: [
        [[10, 20, 50], [25, 25, 10, 5]],
        [[20, 20, 50], [25, 10, 10, 5]],
        [[10, 10, 20], [25, 25, 25, 10]],
        [[50, 20, 5], [25, 25, 10, 10]],
        [[100, 20, 10], [25, 10, 5, 5]],
        [[50, 50, 10], [25, 25, 25, 5]],
        [[20, 10, 5], [25, 25, 10, 10, 5]],
        [[50, 10, 10], [25, 10, 10, 10]],
        [[100, 50, 5], [25, 25, 5, 5]],
        [[20, 20, 10], [25, 25, 25, 10, 5]],
        [[50, 20, 20], [10, 10, 10, 5]],
        [[100, 10, 5], [25, 25, 10, 5, 5]],
        [[50, 20, 10, 5], [25, 10, 5]],
        [[20, 20, 5], [25, 25, 25, 5, 5]],
        [[100, 20, 20], [25, 10, 10, 5, 5]],
        [[50, 10, 5], [25, 25, 10, 10, 10]],
        [[100, 50, 20], [25, 25, 25, 10]], [[100, 50, 20], [25, 25, 10, 10]],
        [[100, 50, 20], [25, 25, 5, 5]], [[100, 50, 10], [25, 10, 10, 5]],
        [[100, 50, 10], [25, 25, 25, 10, 5]], [[100, 50, 10], [25, 25, 10, 5, 5]],
        [[100, 20, 5], [10, 10, 10, 5, 5]], [[100, 20, 5], [25, 10, 10]], [[100, 20, 5], [10, 10, 5]],
        [[100, 10, 10], [25, 25, 25, 5]], [[100, 10, 10], [25, 25, 10, 5]],
        [[100, 10, 10], [25, 10, 10, 10]], [[100, 5, 5], [25, 10, 5, 5]],
        [[100, 5, 5], [25, 25, 10, 10, 5]], [[100, 5, 5], [25, 10, 10, 10, 5]],
        [[50, 50, 20], [25, 25, 5]], [[50, 50, 20], [25, 10, 5]], [[50, 50, 20], [25, 25, 25, 10]],
        [[50, 50, 5], [25, 25, 10, 10]], [[50, 50, 5], [25, 25, 5, 5]], [[50, 50, 5], [25, 10, 10, 5]],
        [[50, 20, 10], [25, 25, 25, 10, 5]], [[50, 20, 10], [25, 25, 10, 5, 5]],
        [[50, 20, 10], [10, 10, 10, 5, 5]], [[50, 10, 5], [25, 10, 10]], [[50, 10, 5], [10, 10, 5]],
        [[50, 10, 5], [25, 25, 25, 5]], [[50, 5, 5], [25, 25, 10, 5]], [[50, 5, 5], [25, 10, 10, 10]],
        [[50, 5, 5], [25, 10, 5, 5]], [[20, 20, 20], [25, 25, 10, 10, 5]],
        [[20, 20, 20], [25, 10, 10, 10, 5]], [[20, 20, 20], [25, 25, 5]], [[20, 20, 10], [25, 10, 5]],
        [[20, 20, 10], [25, 25, 25, 10]], [[20, 20, 10], [25, 25, 10, 10]],
        [[20, 10, 10], [25, 25, 5, 5]], [[20, 10, 10], [25, 10, 10, 5]],
        [[20, 10, 10], [25, 25, 25, 10, 5]], [[20, 10, 1], [25, 25, 10, 5, 5]],
        [[20, 10, 1], [10, 10, 10, 5, 5]], [[20, 10, 1], [25, 10, 10]], [[20, 5, 5], [10, 10, 5]],
        [[20, 5, 5], [25, 25, 25, 5]], [[20, 5, 5], [25, 25, 10, 5]],
      ],
      render([bills, coins], S) {
        const bSum = bills.reduce((a, b) => a + b, 0);
        const cSum = coins.reduce((a, b) => a + b, 0);
        const ans = Number((bSum + cSum / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">State the TOTAL value of the bills and coins shown below.</p>`,
          diagramHtml: S.billsCoins(bills, coins),
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Bills: ${bills.map((b) => '$' + b).join(' + ')} = $${bSum}. Coins: ${coins.join('c + ')}c = ${cSum} cents ($${(cSum / 100).toFixed(2)}). Total = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [156, 162],
      variants: [
        ['volume of orange juice in the box', 'Orange\nJuice', 'Millilitre', ['Milligram','Kilogram','Millimetre','Millilitre'], ['millilitre','millilitres','milliliter','milliliters','ml']],
        ['capacity of a large water tank', 'Water\nTank', 'Litre', ['Milligram','Gram','Litre','Centimetre'], ['litre','litres','liter','liters','l']],
        ['volume of cough syrup in a teaspoon', 'Cough\nSyrup', 'Millilitre', ['Kilogram','Kilometre','Millilitre','Metre'], ['millilitre','millilitres','milliliter','milliliters','ml']],
        ['mass of a large bag of rice', 'Rice\nBag', 'Kilogram', ['Kilogram','Litre','Millimetre','Millilitre'], ['kilogram','kilograms','kg']],
        ['length of a new pencil', 'Pencil', 'Centimetre', ['Kilogram','Centimetre','Litre','Gram'], ['centimetre','centimetres','centimeter','centimeters','cm']],
        ['distance between Port of Spain and San Fernando', 'Highway', 'Kilometre', ['Millimetre','Gram','Kilometre','Millilitre'], ['kilometre','kilometres','kilometer','kilometers','km']],
        ['volume of milk in a small carton', 'Milk\nBox', 'Millilitre', ['Kilogram','Metre','Milligram','Millilitre'], ['millilitre','millilitres','milliliter','milliliters','ml']],
        ['mass of a single paper clip', 'Paper\nClip', 'Gram', ['Kilometre','Litre','Gram','Metre'], ['gram','grams','g']],
        ['capacity of a car petrol tank', 'Fuel\nTank', 'Litre', ['Litre','Milligram','Millimetre','Gram'], ['litre','litres','liter','liters','l']],
        ['length of a classroom floor', 'Classroom', 'Metre', ['Gram','Millilitre','Metre','Kilogram'], ['metre','metres','meter','meters','m']],
        ['thickness of a 25-cent coin', '25¢\nCoin', 'Millimetre', ['Kilometre','Millimetre','Litre','Kilogram'], ['millimetre','millimetres','millimeter','millimeters','mm']],
        ['volume of apple juice in a small bottle', 'Apple\nJuice', 'Millilitre', ['Millilitre','Kilometre','Kilogram','Centimetre'], ['millilitre','millilitres','milliliter','milliliters','ml']],
        ['mass of a watermelon', 'Melon', 'Kilogram', ['Millilitre','Centimetre','Kilogram','Millimetre'], ['kilogram','kilograms','kg']],
        ['capacity of a household bucket', 'Bucket', 'Litre', ['Millimetre','Litre','Milligram','Kilometre'], ['litre','litres','liter','liters','l']],
        ['mass of a loaf of bread', 'Bread', 'Gram', ['Litre','Kilometre','Gram','Millimetre'], ['gram','grams','g']],
        ['volume of water in a small cup', 'Water\nCup', 'Millilitre', ['Milligram','Kilogram','Metre','Millilitre'], ['millilitre','millilitres','milliliter','milliliters','ml']],
        ['volume of eye drops in a tiny dropper', 'Eye\nDrops', 'Millilitre', ['Kilogram', 'Metre', 'Millilitre', 'Kilometre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a swimming pool', 'Pool', 'Litre', ['Milligram', 'Litre', 'Millimetre', 'Gram'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a newborn baby', 'Baby\nScale', 'Kilogram', ['Kilogram', 'Millilitre', 'Centimetre', 'Millimetre'], ['kilogram', 'kilograms', 'kg']],
        ['length of a school ruler', 'Ruler', 'Centimetre', ['Kilometre', 'Litre', 'Centimetre', 'Kilogram'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['distance between Arima and Chaguanas', 'Road\nMap', 'Kilometre', ['Millimetre', 'Gram', 'Millilitre', 'Kilometre'], ['kilometre', 'kilometres', 'kilometer', 'kilometers', 'km']],
        ['mass of an envelope with a letter', 'Letter', 'Gram', ['Kilometre', 'Litre', 'Gram', 'Metre'], ['gram', 'grams', 'g']],
        ['height of a classroom door', 'Door', 'Metre', ['Gram', 'Millilitre', 'Metre', 'Kilogram'], ['metre', 'metres', 'meter', 'meters', 'm']],
        ['thickness of a credit card', 'Card', 'Millimetre', ['Kilometre', 'Millimetre', 'Litre', 'Kilogram'], ['millimetre', 'millimetres', 'millimeter', 'millimeters', 'mm']],
        ['volume of perfume in a small bottle', 'Perfume', 'Millilitre', ['Millilitre', 'Kilometre', 'Kilogram', 'Metre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a kitchen sink', 'Sink', 'Litre', ['Litre', 'Gram', 'Centimetre', 'Millimetre'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a sack of cement', 'Cement\nBag', 'Kilogram', ['Millilitre', 'Kilogram', 'Centimetre', 'Litre'], ['kilogram', 'kilograms', 'kg']],
        ['length of an exercise book', 'Book', 'Centimetre', ['Kilogram', 'Litre', 'Centimetre', 'Kilometre'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['distance from Trinidad to Tobago', 'Ferry\nRoute', 'Kilometre', ['Centimetre', 'Kilometre', 'Gram', 'Millilitre'], ['kilometre', 'kilometres', 'kilometer', 'kilometers', 'km']],
        ['mass of a slice of cheese', 'Cheese', 'Gram', ['Metre', 'Litre', 'Gram', 'Kilometre'], ['gram', 'grams', 'g']],
        ['length of a cricket pitch', 'Pitch', 'Metre', ['Metre', 'Milligram', 'Millilitre', 'Gram'], ['metre', 'metres', 'meter', 'meters', 'm']],
        ['width of a fingernail', 'Nail', 'Millimetre', ['Kilometre', 'Litre', 'Millimetre', 'Kilogram'], ['millimetre', 'millimetres', 'millimeter', 'millimeters', 'mm']],
        ['volume of hand sanitizer in a pocket bottle', 'Gel\nBottle', 'Millilitre', ['Kilogram', 'Millilitre', 'Metre', 'Kilometre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a fish aquarium', 'Fish\nTank', 'Litre', ['Millimetre', 'Gram', 'Litre', 'Kilometre'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a full school backpack', 'School\nBag', 'Kilogram', ['Kilogram', 'Millilitre', 'Millimetre', 'Litre'], ['kilogram', 'kilograms', 'kg']],
        ['width of a smartphone screen', 'Phone', 'Centimetre', ['Kilometre', 'Kilogram', 'Centimetre', 'Litre'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['distance flown by an aeroplane', 'Flight', 'Kilometre', ['Millimetre', 'Gram', 'Kilometre', 'Millilitre'], ['kilometre', 'kilometres', 'kilometer', 'kilometers', 'km']],
        ['mass of a single grape', 'Grape', 'Gram', ['Litre', 'Kilometre', 'Gram', 'Metre'], ['gram', 'grams', 'g']],
        ['height of a flagpole', 'Flag\nPole', 'Metre', ['Gram', 'Millilitre', 'Metre', 'Milligram'], ['metre', 'metres', 'meter', 'meters', 'm']],
        ['thickness of a textbook page cover', 'Cover', 'Millimetre', ['Kilometre', 'Millimetre', 'Litre', 'Kilogram'], ['millimetre', 'millimetres', 'millimeter', 'millimeters', 'mm']],
        ['volume of vanilla essence in a small bottle', 'Vanilla', 'Millilitre', ['Millilitre', 'Metre', 'Kilogram', 'Kilometre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a washing machine drum', 'Washer', 'Litre', ['Litre', 'Millimetre', 'Gram', 'Kilometre'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a dog', 'Pet\nDog', 'Kilogram', ['Litre', 'Millimetre', 'Kilogram', 'Millilitre'], ['kilogram', 'kilograms', 'kg']],
        ['length of a toothbrush', 'Brush', 'Centimetre', ['Kilogram', 'Centimetre', 'Kilometre', 'Litre'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['length of the Uriah Butler Highway', 'Highway', 'Kilometre', ['Gram', 'Centimetre', 'Kilometre', 'Millilitre'], ['kilometre', 'kilometres', 'kilometer', 'kilometers', 'km']],
        ['mass of a biscuit', 'Biscuit', 'Gram', ['Kilometre', 'Litre', 'Gram', 'Metre'], ['gram', 'grams', 'g']],
        ['width of a football field', 'Field', 'Metre', ['Millilitre', 'Gram', 'Metre', 'Kilogram'], ['metre', 'metres', 'meter', 'meters', 'm']],
        ['thickness of a piece of wire', 'Wire', 'Millimetre', ['Kilogram', 'Litre', 'Millimetre', 'Kilometre'], ['millimetre', 'millimetres', 'millimeter', 'millimeters', 'mm']],
        ['volume of soda in a small can', 'Soda\nCan', 'Millilitre', ['Kilogram', 'Kilometre', 'Millilitre', 'Metre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a garden watering can', 'Water\nCan', 'Litre', ['Milligram', 'Centimetre', 'Litre', 'Kilometre'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a bicycle', 'Bicycle', 'Kilogram', ['Kilogram', 'Millilitre', 'Millimetre', 'Litre'], ['kilogram', 'kilograms', 'kg']],
        ['length of a table fork', 'Fork', 'Centimetre', ['Kilometre', 'Litre', 'Centimetre', 'Kilogram'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['distance a marathon runner runs', 'Race', 'Kilometre', ['Millimetre', 'Gram', 'Millilitre', 'Kilometre'], ['kilometre', 'kilometres', 'kilometer', 'kilometers', 'km']],
        ['mass of a pencil sharpener', 'Sharp-\nener', 'Gram', ['Kilometre', 'Metre', 'Gram', 'Litre'], ['gram', 'grams', 'g']],
        ['height of a mango tree', 'Mango\nTree', 'Metre', ['Millilitre', 'Gram', 'Metre', 'Milligram'], ['metre', 'metres', 'meter', 'meters', 'm']],
        ['thickness of a wooden ruler', 'Ruler', 'Millimetre', ['Kilometre', 'Litre', 'Kilogram', 'Millimetre'], ['millimetre', 'millimetres', 'millimeter', 'millimeters', 'mm']],
        ['volume of ink in a pen cartridge', 'Ink', 'Millilitre', ['Millilitre', 'Kilometre', 'Kilogram', 'Metre'], ['millilitre', 'millilitres', 'milliliter', 'milliliters', 'ml']],
        ['capacity of a picnic cooler', 'Cooler', 'Litre', ['Gram', 'Millimetre', 'Litre', 'Kilometre'], ['litre', 'litres', 'liter', 'liters', 'l']],
        ['mass of a large pumpkin', 'Pumpkin', 'Kilogram', ['Millilitre', 'Centimetre', 'Kilogram', 'Litre'], ['kilogram', 'kilograms', 'kg']],
        ['length of a crayon', 'Crayon', 'Centimetre', ['Litre', 'Kilogram', 'Centimetre', 'Kilometre'], ['centimetre', 'centimetres', 'centimeter', 'centimeters', 'cm']],
        ['mass of a chocolate bar', 'Choco-\nlate', 'Gram', ['Metre', 'Kilometre', 'Gram', 'Litre'], ['gram', 'grams', 'g']],
      ],
      render([desc, boxLbl, correct, opts, accepts]) {
        const lines = boxLbl.split('\n');
        const iconSvg = `<svg viewBox="0 0 100 106" width="90" height="96" aria-label="${desc}">
          <polygon points="22,22 72,22 82,12 32,12" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
          <rect x="22" y="22" width="50" height="72" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polygon points="72,22 82,12 82,84 72,94" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          ${lines.map((ln, i) => `<text x="47" y="${54 + i * 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ln}</text>`).join('')}
        </svg>`;
        const optBox = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 28px;border:1.3px solid #111;padding:12px 24px;max-width:270px;margin:8px auto 0;font-size:15px;font-weight:700;text-align:center;">
          ${opts.map((o) => `<span>${o}</span>`).join('')}
        </div>`;
        return {
          promptHtml: `<p class="q-text">From the list below, write the MOST appropriate metric unit for measuring the ${desc}.</p>`,
          diagramHtml: `<div style="text-align:center;">${iconSvg}${optBox}</div>`,
          answer: accepts,
          solutionHtml: `<b>Answer: ${correct}</b> — <b>${correct}</b> is the most appropriate metric unit for measuring the ${desc}.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'm',
      syllabusObj: [138, 140],
      variants: [
        [50, 9], [46, 8], [60, 11], [54, 10], [42, 7], [64, 12], [38, 6], [58, 11],
        [48, 9], [70, 14], [44, 8], [56, 10], [62, 13], [52, 9], [68, 15], [40, 7],
        [34, 5], [34, 6], [34, 7], [36, 5], [36, 6], [36, 7], [36, 8], [38, 5], [38, 7], [38, 8], [40, 5],
        [40, 6], [40, 8], [40, 9], [42, 5], [42, 6], [42, 8], [42, 9], [44, 5], [44, 6], [44, 7], [44, 9],
        [44, 10], [46, 5], [46, 6], [46, 7], [46, 9], [46, 10], [48, 5], [48, 6], [48, 7], [48, 8],
        [48, 10], [48, 11], [50, 5], [50, 6], [50, 7], [50, 8], [50, 10], [50, 11], [52, 5], [52, 6],
        [52, 7], [52, 8], [52, 10],
      ],
      render([perim, w], S) {
        const ans = perim / 2 - w;
        return {
          promptHtml: `<p class="q-text">The perimeter of the rectangular field shown below is ${perim} m. What is the length, <i>l</i>, of this field?</p>`,
          diagramHtml: S.rectDim('<i>l</i>', `${w} m`),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Half-perimeter = ${perim} &divide; 2 = ${perim / 2} m. Length <i>l</i> = ${perim / 2} &minus; ${w} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [175, 177],
      variants: [
        ['Diego', 2014, 1, 18, 2015, 1, 11], ['Maya', 2013, 1, 14, 2014, 1, 22],
        ['Liam', 2015, 1, 25, 2016, 1, 19], ['Zara', 2012, 1, 9, 2013, 1, 15],
        ['Caleb', 2014, 1, 32, 2015, 1, 28], ['Nia', 2016, 1, 17, 2017, 1, 21],
        ['Devon', 2013, 1, 41, 2014, 1, 36], ['Sasha', 2015, 1, 12, 2016, 1, 16],
        ['Kieran', 2011, 1, 29, 2012, 1, 24], ['Amara', 2014, 1, 15, 2015, 1, 23],
        ['Tariq', 2015, 1, 34, 2016, 1, 27], ['Chloe', 2012, 1, 19, 2013, 1, 14],
        ['Jaden', 2016, 1, 22, 2017, 1, 18], ['Elena', 2013, 1, 13, 2014, 1, 20],
        ['Marcus', 2014, 1, 38, 2015, 1, 31], ['Priya', 2015, 1, 16, 2016, 1, 12],
        ['Aiden', 2010, 1, 13, 2011, 1, 10], ['Brianna', 2011, 1, 17, 2012, 1, 21],
        ['Carlos', 2012, 1, 29, 2013, 1, 24], ['Dahlia', 2013, 1, 31, 2014, 1, 37],
        ['Ethan', 2014, 1, 45, 2015, 1, 38], ['Farah', 2015, 1, 45, 2016, 1, 53],
        ['Gavin', 2016, 1, 25, 2017, 1, 16], ['Hannah', 2017, 1, 23, 2018, 1, 33],
        ['Isaac', 2018, 1, 41, 2019, 1, 30], ['Jasmine', 2019, 1, 37, 2020, 1, 40],
        ['Kofi', 2020, 1, 48, 2021, 1, 44], ['Leila', 2021, 1, 15, 2022, 1, 20],
        ['Mateo', 2022, 1, 28, 2023, 1, 22], ['Nadia', 2010, 1, 29, 2011, 1, 36],
        ['Owen', 2011, 1, 44, 2012, 1, 36], ['Paige', 2012, 1, 43, 2013, 1, 52],
        ['Quincy', 2013, 1, 24, 2014, 1, 14], ['Rhea', 2014, 1, 21, 2015, 1, 32],
        ['Shamar', 2015, 1, 31, 2016, 1, 28], ['Tessa', 2016, 1, 35, 2017, 1, 39],
        ['Umar', 2017, 1, 47, 2018, 1, 42], ['Valerie', 2018, 1, 13, 2019, 1, 19],
        ['Wesley', 2019, 1, 27, 2020, 1, 20], ['Xena', 2020, 1, 27, 2021, 1, 35],
        ['Yusuf', 2021, 1, 43, 2022, 1, 34], ['Zuri', 2022, 1, 41, 2023, 1, 51],
        ['Andre', 2010, 1, 23, 2011, 1, 12], ['Bianca', 2011, 1, 19, 2012, 1, 22],
        ['Cristian', 2012, 1, 30, 2013, 1, 26], ['Dina', 2013, 1, 33, 2014, 1, 38],
        ['Elias', 2014, 1, 46, 2015, 1, 40], ['Fiona', 2015, 1, 11, 2016, 1, 18],
        ['Garth', 2016, 1, 26, 2017, 1, 18], ['Haley', 2017, 1, 25, 2018, 1, 34],
        ['Imran', 2018, 1, 42, 2019, 1, 32], ['Jada', 2019, 1, 39, 2020, 1, 50],
        ['Kevon', 2020, 1, 13, 2021, 1, 10], ['Lana', 2021, 1, 17, 2022, 1, 21],
        ['Malik', 2022, 1, 29, 2023, 1, 24], ['Naomi', 2010, 1, 31, 2011, 1, 37],
        ['Orville', 2011, 1, 45, 2012, 1, 38], ['Petal', 2012, 1, 45, 2013, 1, 53],
        ['Rohan', 2013, 1, 25, 2014, 1, 16], ['Simone', 2014, 1, 23, 2015, 1, 33],
        ['Tyrell', 2015, 1, 41, 2016, 1, 30],
      ],
      render([name, y1, h1, m1, y2, h2, m2]) {
        const t1 = h1 * 60 + m1, t2 = h2 * 60 + m2;
        const ans = t1 < t2 ? y1 : y2;
        return {
          promptHtml: `<p class="q-text">The table below shows the time ${name} took to run the same race in ${y1} and ${y2}.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin-bottom:4px;">${name}&rsquo;s Running Times</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>${y1}</th><th>${y2}</th></tr>
              <tr><td>${h1} hour<br>${m1} minutes</td><td>${h2} hour<br>${m2} minutes</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">In which year did ${name} run the <b>faster</b> race?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — A faster race takes <b>less</b> time. ${Math.min(t1, t2) === t1 ? `${h1} hr ${m1} min (${y1})` : `${h2} hr ${m2} min (${y2})`} is shorter, so <b>${ans}</b> was faster.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 96],
      variants: [
        ['Mrs Ali', 'a laptop', 2500, 2000], ['Mr Singh', 'a tablet', 1800, 1450],
        ['Mrs Gomez', 'a bicycle', 1200, 950], ['Mr Persad', 'a television', 3400, 2850],
        ['Ms Baptiste', 'a camera', 1600, 1275], ['Mr Thomas', 'a printer', 950, 720],
        ['Mrs Khan', 'a phone', 2200, 1750], ['Mr Reid', 'a monitor', 1450, 1100],
        ['Ms Charles', 'a speaker', 840, 625], ['Mr Ramkissoon', 'a laptop', 3200, 2650],
        ['Mrs Noel', 'a microwave', 1150, 890], ['Mr James', 'a watch', 1500, 1180],
        ['Ms Pierre', 'a sewing machine', 2100, 1650], ['Mr Lewis', 'a tablet', 1950, 1520],
        ['Mrs Maharaj', 'a blender', 780, 595], ['Mr Joseph', 'a laptop', 2800, 2250],
        ['Mrs Mohammed', 'a laptop', 900, 780], ['Mr Charles', 'a tablet', 1075, 890],
        ['Ms Francis', 'a camera', 1250, 1000], ['Mr Joseph', 'a monitor', 1425, 1110],
        ['Mrs Rampersad', 'a printer', 1600, 1220], ['Mr Alexander', 'a television', 1775, 1330],
        ['Ms Williams', 'a phone', 1950, 1440], ['Mr Edwards', 'a speaker', 2125, 1550],
        ['Mrs Richards', 'a scanner', 2300, 1660], ['Mr Baptiste', 'a projector', 2475, 1770],
        ['Ms Samaroo', 'a gaming console', 2650, 2500], ['Mr Seepersad', 'a watch', 2825, 2610],
        ['Mrs Pierre', 'a laptop', 3000, 2720], ['Mr Henry', 'a tablet', 3175, 2830],
        ['Ms Phillip', 'a camera', 3350, 2940], ['Mr George', 'a monitor', 3525, 3050],
        ['Mrs Solomon', 'a printer', 3700, 3160], ['Mr Daniel', 'a television', 975, 370],
        ['Ms Roberts', 'a phone', 1150, 480], ['Mr Clarke', 'a speaker', 1325, 590],
        ['Mrs Paul', 'a scanner', 1500, 1320], ['Mr Scott', 'a projector', 1675, 1430],
        ['Ms Martin', 'a gaming console', 1850, 1540], ['Mr Peters', 'a watch', 2025, 1650],
        ['Mrs Mitchell', 'a laptop', 2200, 1760], ['Mr Stewart', 'a tablet', 2375, 1870],
        ['Ms Wilson', 'a camera', 2550, 1980], ['Mr Campbell', 'a monitor', 2725, 2090],
        ['Mrs Brown', 'a printer', 2900, 2200], ['Mr Green', 'a television', 3075, 2930],
        ['Ms Nelson', 'a phone', 3250, 3040], ['Mr Carter', 'a speaker', 3425, 3150],
        ['Mrs Adams', 'a scanner', 3600, 3260], ['Mr Baker', 'a projector', 3775, 3370],
        ['Ms Morris', 'a gaming console', 1050, 580], ['Mr Cooper', 'a watch', 1225, 690],
        ['Mrs Ward', 'a laptop', 1400, 800], ['Mr Brooks', 'a tablet', 1575, 910],
        ['Ms Grant', 'a camera', 1750, 1020], ['Mr Diaz', 'a monitor', 1925, 1750],
        ['Mrs Ramlogan', 'a printer', 2100, 1860], ['Mr Boodoo', 'a television', 2275, 1970],
        ['Ms Ragbir', 'a phone', 2450, 2080], ['Mr Harry', 'a speaker', 2625, 2190],
        ['Mrs Lutchman', 'a scanner', 2800, 2300],
      ],
      render([who, item, buy, sell]) {
        const ans = buy - sell;
        const svg = `<svg viewBox="0 0 180 112" width="160" height="100" aria-label="Laptop">
          <rect x="34" y="10" width="112" height="66" rx="3" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="42" y="17" width="96" height="52" fill="#f8fafc" stroke="#111" stroke-width="1"/>
          <polygon points="34,76 146,76 164,102 16,102" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/>
          <line x1="36" y1="84" x2="144" y2="84" stroke="#111" stroke-width="1"/>
          <line x1="28" y1="92" x2="152" y2="92" stroke="#111" stroke-width="1"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${who} bought ${item} for $${buy} and sold it for $${sell}.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">How much money did ${who.startsWith('Mr ') ? 'he' : 'she'} lose?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Loss = Cost Price &minus; Selling Price = $${buy} &minus; $${sell} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'mixed_number', unit: 'kg',
      syllabusObj: [165, 168],
      variants: [
        ['sugar', 7, 2.5, 3], ['flour', 7, 1.5, 3], ['rice', 7, 3.5, 5], ['sugar', 7, 2.5, 4],
        ['beans', 7, 1.5, 4], ['flour', 7, 4.5, 6], ['oats', 7, 0.5, 2], ['rice', 7, 3.5, 6],
        ['sugar', 7, 1.5, 2], ['cornmeal', 7, 2.5, 5], ['flour', 7, 4.5, 5], ['rice', 7, 0.5, 3],
        ['sugar', 7, 3.5, 4], ['peas', 7, 2.5, 6], ['flour', 7, 5.5, 6], ['salt', 7, 1.5, 5],
        ['sugar', 6, 0.5, 1], ['flour', 6, 0.5, 2], ['rice', 6, 0.5, 3], ['lentils', 6, 0.5, 4],
        ['potatoes', 6, 0.5, 5], ['onions', 6, 1.5, 2], ['carrots', 6, 1.5, 3], ['oats', 6, 1.5, 4],
        ['cornmeal', 6, 1.5, 5], ['peas', 6, 1.5, 6], ['beans', 6, 2.5, 3], ['cassava', 6, 2.5, 4],
        ['dasheen', 6, 2.5, 5], ['yams', 6, 2.5, 6], ['salt', 6, 3.5, 4], ['apples', 6, 3.5, 5],
        ['oranges', 6, 3.5, 6], ['bananas', 6, 4.5, 5], ['cocoa', 6, 4.5, 6], ['coffee', 7, 0.5, 1],
        ['peanuts', 7, 0.5, 2], ['tomatoes', 7, 0.5, 3], ['cabbage', 7, 0.5, 4], ['pumpkin', 7, 0.5, 5],
        ['rice', 7, 1.5, 4], ['lentils', 7, 1.5, 5], ['potatoes', 7, 1.5, 6], ['onions', 7, 2.5, 3],
        ['carrots', 7, 2.5, 4], ['oats', 7, 2.5, 5], ['cornmeal', 7, 2.5, 6], ['peas', 7, 2.5, 7],
        ['beans', 7, 3.5, 4], ['cassava', 7, 3.5, 5], ['dasheen', 7, 3.5, 6], ['yams', 7, 3.5, 7],
        ['salt', 7, 4.5, 5], ['apples', 7, 4.5, 6], ['oranges', 7, 4.5, 7], ['bananas', 7, 5.5, 6],
        ['cocoa', 7, 5.5, 7], ['coffee', 8, 0.5, 1], ['peanuts', 8, 0.5, 2], ['tomatoes', 8, 0.5, 3],
        ['cabbage', 8, 0.5, 4],
      ],
      render([item, maxKg, readKg, targetKg], S) {
        const diff = Number((targetKg - readKg).toFixed(1));
        return {
          promptHtml: `<p class="q-text">The scale below shows the mass of a bag of ${item}.</p>`,
          diagramHtml: `<div style="display:flex;flex-direction:column;align-items:center;">
            <div style="border:1.4px solid #111;border-radius:10px 10px 4px 4px;padding:6px 18px;font-weight:700;font-size:14px;background:#fff;margin-bottom:-6px;z-index:1;text-transform:capitalize;">${item}</div>
            ${S.dialScale(maxKg, readKg, 'kg')}
          </div>
          <p class="q-text" style="margin-top:6px;">How much MORE ${item} is needed to obtain a mass of ${targetKg} kg?</p>`,
          answer: { str: String(diff), dec: diff },
          solutionHtml: `<b>Answer: ${diff} kg</b> — The pointer is halfway between ${Math.floor(readKg)} and ${Math.ceil(readKg)}, showing <b>${readKg} kg</b>. More needed = ${targetKg} &minus; ${readKg} = <b>${diff} kg</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'cubes',
      syllabusObj: [159, 160],
      variants: [
        [5, 4, 3], [4, 3, 3], [5, 3, 4], [6, 4, 3], [4, 4, 3], [5, 4, 4], [6, 3, 3], [5, 5, 3],
        [4, 3, 4], [6, 4, 2], [5, 3, 3], [6, 5, 2], [4, 4, 4], [5, 4, 2], [6, 3, 4], [5, 5, 2],
        [2, 2, 2], [2, 3, 2], [2, 4, 2], [2, 5, 2], [2, 6, 2], [2, 7, 2], [3, 2, 2], [3, 3, 2], [3, 4, 2],
        [3, 5, 2], [3, 6, 2], [3, 7, 2], [4, 2, 2], [4, 3, 2], [4, 4, 2], [4, 5, 2], [4, 6, 2], [4, 7, 2],
        [5, 2, 2], [5, 3, 2], [5, 6, 2], [6, 2, 2], [6, 3, 2], [7, 2, 2], [7, 3, 2], [7, 4, 2], [2, 2, 3],
        [2, 3, 3], [2, 4, 3], [2, 5, 3], [2, 6, 3], [2, 7, 3], [3, 2, 3], [3, 3, 3], [3, 4, 3], [3, 5, 3],
        [3, 6, 3], [4, 2, 3], [4, 5, 3], [5, 2, 3], [6, 2, 3], [7, 2, 3], [2, 2, 4], [2, 3, 4], [2, 4, 4],
      ],
      render([L, W, H]) {
        const ans = L * W * H;
        const s = 22;
        const dxL = -s * 0.86, dyL = -s * 0.48;
        const dxW = s * 0.86, dyW = -s * 0.48;
        const x0 = 150, y0 = 165;
        const pt = (l, w, h) => [x0 + l * dxL + w * dxW, y0 + l * dyL + w * dyW - h * s];
        const poly = (pts) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        const drawCube = (l, w, h) => {
          const p000 = pt(l, w, h), p100 = pt(l+1, w, h), p010 = pt(l, w+1, h), p110 = pt(l+1, w+1, h);
          const p001 = pt(l, w, h+1), p101 = pt(l+1, w, h+1), p011 = pt(l, w+1, h+1), p111 = pt(l+1, w+1, h+1);
          return `<polygon points="${poly([p001,p101,p111,p011])}" fill="#e5e7eb" stroke="#111" stroke-width="1"/>
            <polygon points="${poly([p000,p100,p101,p001])}" fill="#cbd5e1" stroke="#111" stroke-width="1"/>
            <polygon points="${poly([p000,p010,p011,p001])}" fill="#d1d5db" stroke="#111" stroke-width="1"/>`;
        };
        let cubes = '';
        for (let l = L - 1; l >= 0; l--) cubes += drawCube(l, 0, 0);
        for (let w = W - 1; w >= 1; w--) cubes += drawCube(0, w, 0);
        for (let h = 1; h < H; h++) cubes += drawCube(0, W - 1, h);
        const B000 = pt(0,0,0), BL00 = pt(L,0,0), B0W0 = pt(0,W,0), BLW0 = pt(L,W,0);
        const B00H = pt(0,0,H), BL0H = pt(L,0,H), B0WH = pt(0,W,H), BLWH = pt(L,W,H);
        const ln = (a, b, dash = false) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#111" stroke-width="${dash ? 1 : 1.35}" ${dash ? 'stroke-dasharray="4,3"' : ''}/>`;
        const boxSvg = `<svg viewBox="0 0 300 185" width="285" height="175" aria-label="Box ${L} by ${W} by ${H} cubes">
          ${ln(BLW0, BL00, true)}${ln(BLW0, B0W0, true)}${ln(BLW0, BLWH, true)}
          ${cubes}
          ${ln(B000, BL00)}${ln(B000, B0W0)}${ln(B000, B00H)}${ln(BL00, BL0H)}${ln(B0W0, B0WH)}
          ${ln(B00H, BL0H)}${ln(B00H, B0WH)}${ln(BL0H, BLWH)}${ln(B0WH, BLWH)}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The box below contains cubes each of side 1 cm. The box is to be filled completely with cubes of the same size.</p>`,
          diagramHtml: `${boxSvg}<p class="q-text" style="margin-top:6px;">How many cubes can the box hold when filled completely?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cubes</b> — Count along the edges: Length = ${L} cubes, Width = ${W} cubes, Height = ${H} cubes. Total = ${L} &times; ${W} &times; ${H} = <b>${ans} cubes</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        ['Anna', 'East', 'clockwise', 'West'], ['Ben', 'North', 'clockwise', 'South'],
        ['Cara', 'North', 'clockwise', 'West'], ['Devon', 'South', 'clockwise', 'East'],
        ['Elena', 'West', 'clockwise', 'North'], ['Farid', 'East', 'anticlockwise', 'North'],
        ['Gina', 'South', 'anticlockwise', 'West'], ['Hakeem', 'North', 'anticlockwise', 'East'],
        ['Isha', 'West', 'clockwise', 'South'], ['Jaden', 'East', 'clockwise', 'North'],
        ['Kyla', 'South', 'clockwise', 'North'], ['Liam', 'West', 'anticlockwise', 'East'],
        ['Maya', 'North', 'clockwise', 'East'], ['Noah', 'South', 'anticlockwise', 'North'],
        ['Olivia', 'East', 'anticlockwise', 'South'], ['Paul', 'West', 'anticlockwise', 'South'],
        ['Asha', 'North', 'anticlockwise', 'South'], ['Brandon', 'North', 'anticlockwise', 'West'],
        ['Chloe', 'East', 'clockwise', 'South'], ['Darius', 'East', 'anticlockwise', 'West'],
        ['Erica', 'South', 'anticlockwise', 'East'], ['Frank', 'South', 'clockwise', 'West'],
        ['Grace', 'West', 'anticlockwise', 'North'], ['Henry', 'West', 'clockwise', 'East'],
        ['Imani', 'North', 'anticlockwise', 'North-West'],
        ['Jason', 'North', 'anticlockwise', 'South-West'],
        ['Keisha', 'North', 'anticlockwise', 'South-East'],
        ['Lucas', 'North', 'anticlockwise', 'North-East'], ['Mona', 'North-East', 'clockwise', 'East'],
        ['Nathan', 'North-East', 'anticlockwise', 'North-West'],
        ['Ophelia', 'North-East', 'clockwise', 'South'],
        ['Peter', 'North-East', 'anticlockwise', 'South-West'],
        ['Quinn', 'North-East', 'clockwise', 'West'],
        ['Rohan', 'North-East', 'anticlockwise', 'South-East'],
        ['Sonia', 'North-East', 'clockwise', 'North'], ['Trevor', 'East', 'anticlockwise', 'North-East'],
        ['Uma', 'East', 'anticlockwise', 'North-West'], ['Victor', 'East', 'anticlockwise', 'South-West'],
        ['Wendy', 'East', 'anticlockwise', 'South-East'], ['Xavier', 'South-East', 'clockwise', 'South'],
        ['Yolanda', 'South-East', 'anticlockwise', 'North-East'],
        ['Zane', 'South-East', 'clockwise', 'West'],
        ['Amir', 'South-East', 'anticlockwise', 'North-West'],
        ['Bella', 'South-East', 'clockwise', 'North'],
        ['Caleb', 'South-East', 'anticlockwise', 'South-West'],
        ['Dina', 'South-East', 'clockwise', 'East'], ['Eli', 'South', 'anticlockwise', 'South-East'],
        ['Fiona', 'South', 'anticlockwise', 'North-East'],
        ['Garth', 'South', 'anticlockwise', 'North-West'],
        ['Hana', 'South', 'anticlockwise', 'South-West'], ['Ivan', 'South-West', 'clockwise', 'West'],
        ['Jada', 'South-West', 'anticlockwise', 'South-East'],
        ['Kevon', 'South-West', 'clockwise', 'North'],
        ['Leah', 'South-West', 'anticlockwise', 'North-East'],
        ['Miles', 'South-West', 'clockwise', 'East'],
        ['Nora', 'South-West', 'anticlockwise', 'North-West'],
        ['Omar', 'South-West', 'clockwise', 'South'], ['Priya', 'West', 'anticlockwise', 'South-West'],
        ['Ravi', 'West', 'anticlockwise', 'South-East'], ['Sara', 'West', 'anticlockwise', 'North-East'],
        ['Toby', 'West', 'anticlockwise', 'North-West'],
      ],
      render([name, fromDir, turnDir, toDir]) {
        const is8 = fromDir.includes('-') || toDir.includes('-');
        const order = is8
          ? ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West']
          : ['North', 'East', 'South', 'West'];
        const i1 = order.indexOf(fromDir), i2 = order.indexOf(toDir);
        const n = order.length;
        const steps = turnDir === 'clockwise' ? (i2 - i1 + n) % n : (i1 - i2 + n) % n;
        const stepDeg = is8 ? 45 : 90;
        const ans = steps * stepDeg;
        const arc = turnDir === 'clockwise'
          ? '<path d="M112 78 A38 38 0 0 1 82 112" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#c16)"/>'
          : '<path d="M82 112 A38 38 0 0 1 112 78" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#c16)"/>';
        const diag8 = is8
          ? `<line x1="40" y1="40" x2="110" y2="110" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="110" y1="40" x2="40" y2="110" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/>
            <text x="118" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">NE</text>
            <text x="118" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">SE</text>
            <text x="32" y="121" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">SW</text>
            <text x="32" y="37" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">NW</text>`
          : '';
        const svg = `<svg viewBox="0 0 150 150" width="136" height="136" aria-label="Compass">
          <defs><marker id="c16" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          ${diag8}
          <line x1="75" y1="24" x2="75" y2="124" stroke="#111" stroke-width="1.4" marker-start="url(#c16)"/>
          <line x1="26" y1="75" x2="124" y2="75" stroke="#111" stroke-width="1.4"/>
          <text x="75" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
          <text x="136" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <text x="75" y="142" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="14" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
          ${arc}
        </svg>`;
        const turnLbl = is8 ? 'eighth-turn' : 'quarter-turn';
        return {
          promptHtml: `<p class="q-text">${name} is standing facing ${fromDir}. ${name} turns in ${turnDir === 'clockwise' ? 'a clockwise' : 'an anticlockwise'} direction and is now facing ${toDir}.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">Through how many degrees did ${name} turn?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} degrees</b> — Turning ${turnDir} from ${fromDir} to ${toDir} is ${steps} ${turnLbl}${steps > 1 ? 's' : ''}: ${steps} &times; ${stepDeg}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [108, 120],
      variants: [
        ['slide', 0, 0, 3, 0, 'bl', 'bl'], ['flip', 0, 0, 3, 0, 'bl', 'br'],
        ['turn', 0, 0, 3, 0, 'bl', 'tl'], ['slide', 0, 1, 2, 3, 'bl', 'bl'],
        ['flip', 1, 0, 1, 3, 'bl', 'tl'], ['turn', 0, 2, 3, 2, 'bl', 'tr'],
        ['slide', 3, 0, 0, 2, 'br', 'br'], ['flip', 0, 2, 3, 2, 'tl', 'tr'],
        ['turn', 1, 1, 3, 1, 'br', 'bl'], ['slide', 0, 3, 3, 1, 'tl', 'tl'],
        ['flip', 2, 0, 2, 3, 'tr', 'br'], ['turn', 0, 0, 2, 2, 'tl', 'br'],
        ['slide', 1, 0, 3, 3, 'tr', 'tr'], ['flip', 0, 1, 3, 1, 'br', 'bl'],
        ['turn', 2, 0, 2, 2, 'tr', 'tl'], ['slide', 0, 2, 3, 0, 'bl', 'bl'],
        ['slide', 0, 0, 2, 2, 'bl', 'bl'], ['flip', 0, 0, 2, 0, 'bl', 'br'],
        ['turn', 0, 0, 3, 3, 'bl', 'tr'], ['slide', 1, 1, 3, 3, 'br', 'br'],
        ['flip', 3, 0, 1, 0, 'br', 'bl'], ['turn', 3, 3, 0, 0, 'tr', 'bl'],
        ['slide', 0, 3, 2, 1, 'tl', 'tl'], ['flip', 0, 3, 3, 3, 'tl', 'tr'],
        ['turn', 3, 0, 0, 3, 'br', 'tl'], ['slide', 3, 3, 1, 0, 'tr', 'tr'],
        ['flip', 3, 2, 0, 2, 'tr', 'tl'], ['turn', 0, 3, 3, 0, 'tl', 'br'],
        ['slide', 0, 1, 3, 1, 'br', 'br'], ['flip', 0, 0, 0, 3, 'bl', 'tl'],
        ['turn', 0, 1, 3, 2, 'bl', 'tr'], ['slide', 2, 0, 2, 3, 'tl', 'tl'],
        ['flip', 0, 3, 0, 0, 'tl', 'bl'], ['turn', 3, 1, 0, 2, 'br', 'tl'],
        ['slide', 3, 1, 0, 3, 'bl', 'bl'], ['flip', 3, 0, 3, 3, 'br', 'tr'],
        ['turn', 1, 0, 2, 3, 'tl', 'br'], ['slide', 1, 3, 3, 0, 'tr', 'tr'],
        ['flip', 3, 3, 3, 0, 'tr', 'br'], ['turn', 2, 0, 1, 3, 'tr', 'bl'],
        ['slide', 0, 0, 0, 3, 'br', 'br'], ['flip', 1, 1, 3, 1, 'bl', 'br'],
        ['turn', 0, 0, 3, 1, 'bl', 'tr'], ['slide', 3, 2, 0, 2, 'tl', 'tl'],
        ['flip', 2, 2, 0, 2, 'br', 'bl'], ['turn', 3, 2, 0, 1, 'tr', 'bl'],
        ['slide', 1, 0, 3, 2, 'bl', 'bl'], ['flip', 1, 0, 1, 2, 'br', 'tr'],
        ['turn', 1, 3, 2, 0, 'br', 'tl'], ['slide', 2, 3, 0, 1, 'tr', 'tr'],
        ['flip', 2, 3, 2, 1, 'tl', 'bl'], ['turn', 2, 3, 1, 0, 'bl', 'tr'],
        ['slide', 0, 2, 2, 0, 'br', 'br'], ['flip', 0, 1, 2, 1, 'tl', 'tr'],
        ['turn', 0, 2, 3, 1, 'tl', 'br'], ['slide', 3, 0, 1, 3, 'tl', 'tl'],
        ['flip', 3, 3, 1, 3, 'tr', 'tl'], ['turn', 3, 0, 1, 2, 'br', 'tl'],
        ['slide', 1, 2, 3, 2, 'tr', 'tr'], ['flip', 1, 3, 1, 0, 'tr', 'br'],
        ['turn', 1, 1, 2, 2, 'bl', 'tr'],
      ],
      render([move, c1, r1, c2, r2, o1, o2]) {
        const cell = 30, ox = 10, oy = 10;
        let grid = '';
        for (let i = 0; i <= 4; i++) {
          grid += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + 4 * cell}" stroke="#111" stroke-width="1"/>`;
          grid += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + 4 * cell}" y2="${oy + i * cell}" stroke="#111" stroke-width="1"/>`;
        }
        const tri = (c, r, ori, lbl) => {
          const x = ox + c * cell, y = oy + r * cell;
          const map = {
            bl: `${x+6},${y+25} ${x+24},${y+25} ${x+6},${y+10}`,
            br: `${x+24},${y+25} ${x+6},${y+25} ${x+24},${y+10}`,
            tl: `${x+6},${y+6} ${x+24},${y+6} ${x+6},${y+21}`,
            tr: `${x+24},${y+6} ${x+6},${y+6} ${x+24},${y+21}`,
          };
          return `<polygon points="${map[ori]}" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <text x="${x + 4}" y="${y + 11}" font-family="Times New Roman, serif" font-size="11" font-weight="700">${lbl}</text>`;
        };
        const ansMap = {
          slide: { main: 'Slide (Translation)', list: ['slide', 'translation', 'a slide', 'a translation', 'sliding'] },
          flip: { main: 'Flip (Reflection)', list: ['flip', 'reflection', 'a flip', 'a reflection', 'flipping'] },
          turn: { main: 'Turn (Rotation)', list: ['turn', 'rotation', 'a turn', 'a rotation', 'turning'] },
        };
        const info = ansMap[move];
        const svg = `<svg viewBox="0 0 140 140" width="136" height="136" aria-label="Grid triangle movement">
          ${grid}${tri(c1, r1, o1, 'P')}${tri(c2, r2, o2, 'Q')}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A triangle was moved from Position <b>P</b> to Position <b>Q</b> as shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">What type of movement was used to move the triangle?</p>`,
          answer: info.list,
          solutionHtml: `<b>Answer: ${info.main}</b> — Comparing orientation from P to Q shows the movement is a <b>${info.main}</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [124],
      variants: [
        ['hourglass', 2], ['square', 4], ['rect', 2], ['isoTri', 1],
        ['cross', 4], ['parallelogram', 0], ['kite', 1], ['rhombus', 2],
        ['trapezium', 1], ['arrow', 1], ['hex', 6], ['pent', 5],
        ['letterH', 2], ['letterT', 1], ['letterZ', 0], ['oct', 8],
        ['reg', 3, [3, 0]], ['reg', 7, [7, 0]], ['reg', 9, [9, 0]], ['reg', 10, [10, 0]],
        ['reg', 12, [12, 0]], ['star', 4, [4, 0.42]], ['star', 5, [5, 0.42]], ['star', 6, [6, 0.5]],
        ['star', 8, [8, 0.48]], ['poly', 0, [[1, 2], [5, 3], [2, 7]]],
        ['poly', 1, [[1, 2], [5, 2], [1, 6]]], ['poly', 0, [[1, 1], [4, 1], [1, 7]]],
        ['poly', 1, [[3, 3], [5, 6], [1, 6]]], ['poly', 1, [[1, 1], [5, 3], [5, 5], [1, 7]]],
        ['poly', 0, [[1, 2], [4, 2], [5, 6], [1, 6]]],
        ['poly', 2, [[3, 1], [5, 3], [4, 3], [4, 5], [5, 5], [3, 7], [1, 5], [2, 5], [2, 3], [1, 3]]],
        ['poly', 1, [[1, 4], [3, 2], [3, 3], [5, 3], [5, 5], [3, 5], [3, 6]]],
        ['path', 1, 'M32, 120 A44, 44 0 0 1 120, 120 Z'],
        ['path', 1, 'M32, 130 L32, 64 A66, 66 0 0 1 98, 130 Z'],
        ['path', 2, 'M76, 42 A34, 56 0 1 0 76.1, 42 Z'],
        ['path', 2, 'M44, 76 L108, 76 A22, 22 0 0 1 108, 120 L44, 120 A22, 22 0 0 1 44, 76 Z'],
        ['path', 1, 'M98, 54 A44, 44 0 1 0 98, 142 A32, 44 0 1 1 98, 54 Z'],
        ['path', 2, 'M32, 98 Q76, 50 120, 98 Q76, 146 32, 98 Z'],
        ['path', 1, 'M76, 144 L36, 96 A24, 24 0 0 1 76, 74 A24, 24 0 0 1 116, 96 Z'],
        ['path', 1, 'M76, 42 L112, 106 A36, 36 0 1 1 40, 106 Z'],
        ['path', 1, 'M76, 98 L112, 72 A44, 44 0 1 0 112, 124 Z'],
        ['path', 1, 'M32, 120 A44, 44 0 0 1 120, 120 L100, 120 A24, 24 0 0 0 52, 120 Z'],
        ['cells', 1, [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 6], [3, 6], [4, 6]]],
        ['cells', 1, [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5]]],
        ['cells', 0, [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [1, 3], [2, 3], [3, 3], [1, 4], [1, 5], [1, 6]]],
        ['cells', 2, [[1, 1], [2, 1], [3, 1], [4, 1], [2, 2], [3, 2], [2, 3], [3, 3], [2, 4], [3, 4], [2, 5], [3, 5], [1, 6], [2, 6], [3, 6], [4, 6]]],
        ['cells', 0, [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6], [2, 6], [3, 6], [4, 6]]],
        ['cells', 1, [[1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5], [4, 5], [4, 4], [4, 3], [4, 2], [4, 1]]],
        ['cells', 0, [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [4, 2], [1, 3], [2, 3], [3, 3], [4, 3], [1, 4], [1, 5], [1, 6]]],
        ['cells', 0, [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [3, 5], [2, 5], [1, 5], [1, 4]]],
        ['cells', 1, [[2, 2], [3, 2], [1, 3], [2, 3], [3, 3], [4, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4]]],
        ['cells', 0, [[1, 2], [1, 3], [1, 4], [1, 5], [2, 5], [3, 5]]],
        ['cells', 1, [[1, 2], [2, 2], [3, 2], [4, 2], [2, 3], [3, 3], [2, 4], [3, 4], [2, 5], [3, 5]]],
        ['cells', 2, [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [3, 3], [3, 4], [4, 2], [4, 3], [4, 4], [4, 5]]],
        ['cells', 0, [[1, 2], [2, 2], [2, 3], [2, 4], [3, 4], [4, 4]]],
        ['cells', 4, [[2, 1], [1, 2], [2, 2], [3, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3], [1, 4], [2, 4], [3, 4], [2, 5]]],
        ['cells', 4, [[1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [4, 3], [1, 4], [4, 4], [1, 5], [2, 5], [3, 5], [4, 5]]],
        ['cells', 2, [[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [4, 2], [1, 3], [4, 3], [1, 4], [4, 4], [1, 5], [4, 5], [1, 6], [2, 6], [3, 6], [4, 6]]],
        ['cells', 1, [[1, 2], [2, 2], [3, 2], [1, 3], [2, 3], [1, 4]]],
        ['cells', 1, [[1, 2], [2, 2], [3, 2], [4, 2], [1, 3], [1, 4], [1, 5]]],
      ],
      render([shape, ans, extra]) {
        const cell = 22, cols = 6, rows = 8, ox = 10, oy = 10;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox+c*cell}" y1="${oy}" x2="${ox+c*cell}" y2="${oy+rows*cell}" stroke="#111" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy+r*cell}" x2="${ox+cols*cell}" y2="${oy+r*cell}" stroke="#111" stroke-width="0.9"/>`;
        const pt = (c, r) => `${(ox + c * cell).toFixed(1)},${(oy + r * cell).toFixed(1)}`;
        const regPoly = (n, cx, cy, rad, rotDeg = 0) => Array.from({ length: n }, (_, i) => {
          const a = (i * 2 * Math.PI) / n - Math.PI / 2 + (rotDeg * Math.PI) / 180;
          return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
        }).join(' ');
        const cx = ox + 3 * cell, cy = oy + 4 * cell;
        let fig = '';
        if (shape === 'hourglass') fig = `<path d="M${cx} ${cy} L${ox+cell} ${oy+cell} A60 60 0 0 1 ${ox+5*cell} ${oy+cell} Z M${cx} ${cy} L${ox+cell} ${oy+7*cell} A60 60 0 0 0 ${ox+5*cell} ${oy+7*cell} Z" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'square') fig = `<rect x="${ox+cell}" y="${oy+2*cell}" width="${4*cell}" height="${4*cell}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'rect') fig = `<rect x="${ox+cell}" y="${oy+cell}" width="${4*cell}" height="${6*cell}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'isoTri') fig = `<polygon points="${pt(3,1)} ${pt(1,7)} ${pt(5,7)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'cross') fig = `<polygon points="${pt(2,1)} ${pt(4,1)} ${pt(4,3)} ${pt(6,3)} ${pt(6,5)} ${pt(4,5)} ${pt(4,7)} ${pt(2,7)} ${pt(2,5)} ${pt(0,5)} ${pt(0,3)} ${pt(2,3)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'parallelogram') fig = `<polygon points="${pt(2,2)} ${pt(5,2)} ${pt(4,6)} ${pt(1,6)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'kite') fig = `<polygon points="${pt(3,1)} ${pt(5,3)} ${pt(3,7)} ${pt(1,3)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'rhombus') fig = `<polygon points="${pt(3,1)} ${pt(5,4)} ${pt(3,7)} ${pt(1,4)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'trapezium') fig = `<polygon points="${pt(2,2)} ${pt(4,2)} ${pt(5,6)} ${pt(1,6)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'arrow') fig = `<polygon points="${pt(3,1)} ${pt(5,3)} ${pt(4,3)} ${pt(4,7)} ${pt(2,7)} ${pt(2,3)} ${pt(1,3)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'hex') fig = `<polygon points="${regPoly(6, cx, cy, 2.4*cell)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'pent') fig = `<polygon points="${regPoly(5, cx, cy, 2.4*cell)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'letterH') fig = `<polygon points="${pt(1,1)} ${pt(2,1)} ${pt(2,3)} ${pt(4,3)} ${pt(4,1)} ${pt(5,1)} ${pt(5,7)} ${pt(4,7)} ${pt(4,5)} ${pt(2,5)} ${pt(2,7)} ${pt(1,7)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'letterT') fig = `<polygon points="${pt(1,1)} ${pt(5,1)} ${pt(5,2)} ${pt(4,2)} ${pt(4,7)} ${pt(2,7)} ${pt(2,2)} ${pt(1,2)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'letterZ') fig = `<polygon points="${pt(1,1)} ${pt(5,1)} ${pt(5,2)} ${pt(2.5,6)} ${pt(5,6)} ${pt(5,7)} ${pt(1,7)} ${pt(1,6)} ${pt(3.5,2)} ${pt(1,2)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'oct') fig = `<polygon points="${regPoly(8, cx, cy, 2.4*cell)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'reg') fig = `<polygon points="${regPoly(extra[0], cx, cy, 2.4*cell, extra[1] || 0)}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        else if (shape === 'star') {
          const [n, ratio] = extra;
          const rOut = 2.5 * cell, rIn = rOut * ratio;
          const pts = Array.from({ length: 2 * n }, (_, i) => {
            const a = (i * Math.PI) / n - Math.PI / 2;
            const r = i % 2 === 0 ? rOut : rIn;
            return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
          }).join(' ');
          fig = `<polygon points="${pts}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        } else if (shape === 'poly') {
          fig = `<polygon points="${extra.map(([c, r]) => pt(c, r)).join(' ')}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        } else if (shape === 'path') {
          fig = `<path d="${extra}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
        } else if (shape === 'cells') {
          fig = extra.map(([c, r]) => `<rect x="${ox + c * cell}" y="${oy + r * cell}" width="${cell}" height="${cell}" fill="#6b7280"/>`).join('');
        }
        const svg = `<svg viewBox="0 0 ${ox*2+cols*cell} ${oy*2+rows*cell}" width="150" height="192" aria-label="Symmetry shape">
          ${fig}${g}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">How many lines of symmetry are there in the shaded shape below?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — This shape has <b>${ans}</b> line${ans === 1 ? '' : 's'} of symmetry.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'goals',
      syllabusObj: [188],
      variants: [
        [[4, 8, 6, 3, 6, 3]], [[5, 7, 4, 8, 6, 6]], [[2, 6, 5, 3, 4, 4]], [[7, 9, 5, 8, 6, 7]],
        [[3, 5, 4, 2, 6, 4]], [[6, 8, 7, 5, 9, 7]], [[4, 6, 5, 7, 3, 5]], [[8, 6, 9, 7, 5, 7]],
        [[2, 4, 6, 3, 5, 4]], [[5, 9, 7, 4, 6, 5]], [[3, 7, 5, 6, 4, 5]], [[6, 10, 8, 5, 7, 6]],
        [[4, 5, 7, 6, 8, 6]], [[2, 8, 4, 6, 5, 5]], [[7, 5, 8, 6, 9, 7]], [[3, 6, 9, 4, 5, 3]],
        [[1, 4, 2, 0, 5, 6]], [[3, 7, 6, 2, 4, 2]], [[5, 10, 6, 4, 3, 2]], [[7, 8, 6, 6, 7, 2]],
        [[9, 11, 6, 8, 6, 2]], [[6, 9, 10, 10, 10, 3]], [[8, 12, 10, 12, 9, 3]], [[10, 15, 10, 7, 8, 10]],
        [[12, 13, 10, 9, 12, 10]], [[2, 5, 5, 4, 6, 2]], [[4, 8, 5, 6, 5, 2]], [[6, 11, 5, 8, 4, 2]],
        [[10, 12, 9, 5, 7, 5]], [[7, 10, 9, 7, 11, 10]], [[9, 13, 9, 9, 10, 10]],
        [[11, 16, 13, 11, 9, 6]], [[3, 6, 4, 8, 7, 2]], [[5, 9, 8, 3, 6, 5]], [[7, 12, 8, 5, 5, 5]],
        [[9, 10, 8, 7, 9, 5]], [[11, 13, 8, 9, 8, 5]], [[8, 11, 12, 11, 12, 6]],
        [[10, 14, 12, 13, 11, 6]], [[5, 6, 3, 1, 5, 4]], [[4, 7, 7, 5, 8, 5]], [[6, 10, 7, 7, 7, 5]],
        [[8, 13, 7, 9, 6, 5]], [[10, 11, 11, 11, 10, 1]], [[12, 14, 11, 13, 9, 1]],
        [[9, 12, 11, 8, 13, 13]], [[2, 6, 2, 1, 3, 4]], [[5, 8, 6, 9, 9, 5]], [[7, 11, 10, 11, 8, 1]],
        [[9, 14, 10, 6, 7, 8]], [[11, 12, 10, 8, 11, 8]], [[13, 15, 10, 10, 10, 8]],
        [[9, 11, 9, 4, 6, 3]], [[6, 9, 9, 6, 10, 8]], [[8, 12, 9, 8, 9, 8]], [[10, 15, 9, 10, 8, 8]],
        [[12, 13, 13, 12, 12, 4]], [[4, 8, 4, 2, 5, 7]], [[6, 11, 8, 4, 4, 3]], [[8, 9, 8, 6, 8, 3]],
        [[10, 12, 8, 8, 7, 3]],
      ],
      render([goals]) {
        const sum = goals.reduce((a, b) => a + b, 0);
        const ans = sum / goals.length;
        const ords = ['1<sup>st</sup>','2<sup>nd</sup>','3<sup>rd</sup>','4<sup>th</sup>','5<sup>th</sup>','6<sup>th</sup>'];
        return {
          promptHtml: `<p class="q-text">The table below shows the number of goals scored in six football matches.</p>
            <p class="q-text" style="text-align:center;font-weight:700;margin-bottom:4px;">Goals Scored</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Matches</th>${ords.map((o) => `<th>${o}</th>`).join('')}</tr>
              <tr><td><b>Number<br>of Goals</b></td>${goals.map((g) => `<td>${g}</td>`).join('')}</tr>
            </table>
            <p class="q-text" style="margin-top:8px;">What is the <b>mean</b> number of goals scored in a match?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} goals</b> — Total = ${goals.join(' + ')} = ${sum}. Mean = ${sum} &divide; 6 = <b>${ans} goals</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'students',
      syllabusObj: [180],
      variants: [
        [25, 6, 7, 6], [28, 7, 8, 5], [24, 5, 6, 7], [30, 8, 7, 6],
        [26, 6, 8, 5], [22, 5, 6, 4], [27, 7, 6, 8], [29, 8, 7, 7],
        [23, 5, 7, 6], [31, 8, 8, 7], [25, 7, 5, 6], [28, 6, 8, 7],
        [24, 6, 7, 5], [26, 7, 7, 5], [30, 7, 8, 6], [27, 6, 8, 5],
        [20, 4, 4, 6], [22, 4, 4, 7], [24, 4, 4, 8], [26, 4, 4, 9], [20, 4, 5, 5], [22, 4, 5, 6],
        [24, 4, 5, 7], [26, 4, 5, 8], [22, 4, 5, 9], [20, 4, 6, 4], [22, 4, 6, 5], [24, 4, 6, 6],
        [26, 4, 6, 7], [22, 4, 6, 8], [24, 4, 6, 9], [22, 4, 7, 4], [24, 4, 7, 5], [26, 4, 7, 6],
        [22, 4, 7, 7], [24, 4, 7, 8], [26, 4, 7, 9], [24, 4, 8, 4], [26, 4, 8, 5], [22, 4, 8, 6],
        [24, 4, 8, 7], [26, 4, 8, 8], [28, 4, 8, 9], [26, 4, 9, 4], [22, 4, 9, 5], [24, 4, 9, 6],
        [26, 4, 9, 7], [28, 4, 9, 8], [30, 4, 9, 9], [20, 5, 4, 5], [22, 5, 4, 6], [24, 5, 4, 7],
        [26, 5, 4, 8], [22, 5, 4, 9], [20, 5, 5, 4], [24, 5, 5, 6], [26, 5, 5, 7], [22, 5, 5, 8],
        [24, 5, 5, 9], [24, 5, 6, 5], [26, 5, 6, 6],
      ],
      render([total, m, sc, ss]) {
        const ans = total - (m + sc + ss);
        const cols = [
          { lbl: 'Maths', cnt: m },
          { lbl: 'Science', cnt: sc },
          { lbl: 'English', cnt: 0 },
          { lbl: 'Social Studies', cnt: ss },
        ];
        const maxC = Math.max(m, sc, ss, 7);
        const baseY = 30 + maxC * 24;
        const face = (cx, cy) => `<g transform="translate(${cx},${cy})">
          <circle cx="0" cy="0" r="9.5" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <circle cx="-3.2" cy="-2.2" r="1.2" fill="#111"/><circle cx="3.2" cy="-2.2" r="1.2" fill="#111"/>
          <path d="M-4.5 2.2 Q0 6.5 4.5 2.2" fill="none" stroke="#111" stroke-width="1.2"/>
        </g>`;
        let faces = '', labels = '';
        cols.forEach((c, i) => {
          const cx = 74 + i * 48;
          for (let k = 0; k < c.cnt; k++) faces += face(cx, baseY - 14 - k * 24);
          labels += `<text x="${cx}" y="${baseY + 14}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-40 ${cx} ${baseY + 14})">${c.lbl}</text>`;
        });
        const svg = `<svg viewBox="0 0 280 ${baseY + 95}" width="265" height="${baseY + 86}" aria-label="Favourite Subjects Pictograph">
          <text x="150" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Favourite Subjects</text>
          <line x1="46" y1="28" x2="46" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
          <line x1="46" y1="${baseY}" x2="255" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
          <text x="20" y="${baseY / 2 + 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700" transform="rotate(-90 20 ${baseY / 2 + 12})">Number of Students</text>
          ${faces}${labels}
          ${face(54, baseY + 76)}
          <text x="72" y="${baseY + 81}" font-family="Times New Roman, serif" font-size="13" font-weight="700">= 1 Student</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Each of the ${total} students in a class chose ONE favourite subject. The results are shown on the graph below. The number of students who chose English is not shown.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:4px;">How many students chose English as their favourite subject?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} students</b> — Shown on graph: Maths (${m}) + Science (${sc}) + Social Studies (${ss}) = ${m + sc + ss}. English = ${total} &minus; ${m + sc + ss} = <b>${ans} students</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40, 2 or 3 marks each) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [3, 5, 8, 1, 1, 4], [4, 7, 8, 2, 1, 4], [5, 5, 6, 2, 1, 3], [6, 7, 10, 3, 1, 5],
        [4, 5, 6, 1, 1, 2], [7, 7, 12, 3, 1, 4], [5, 3, 4, 2, 3, 8], [6, 5, 8, 2, 1, 2],
        [8, 9, 10, 4, 2, 5], [5, 11, 12, 2, 1, 3], [7, 5, 6, 3, 1, 2], [4, 7, 9, 1, 1, 3],
        [6, 11, 12, 2, 1, 4], [9, 7, 8, 5, 3, 4], [5, 7, 10, 1, 1, 2], [8, 5, 6, 4, 2, 3],
        [4, 1, 8, 1, 1, 4], [5, 1, 8, 2, 3, 4], [6, 3, 8, 3, 1, 4], [7, 3, 8, 1, 3, 4],
        [8, 5, 8, 2, 1, 4], [9, 5, 8, 3, 3, 4], [4, 7, 8, 1, 1, 4], [5, 7, 8, 2, 3, 4],
        [6, 1, 6, 3, 1, 3], [7, 1, 6, 1, 2, 3], [8, 5, 6, 2, 1, 3], [9, 5, 6, 3, 2, 3],
        [4, 1, 10, 1, 1, 5], [5, 1, 10, 2, 2, 5], [6, 1, 10, 3, 3, 5], [7, 1, 10, 1, 4, 5],
        [8, 3, 10, 2, 1, 5], [9, 3, 10, 3, 2, 5], [4, 3, 10, 1, 3, 5], [5, 3, 10, 2, 4, 5],
        [7, 7, 10, 1, 2, 5], [8, 7, 10, 2, 3, 5], [9, 7, 10, 3, 4, 5], [4, 9, 10, 1, 1, 5],
        [5, 9, 10, 2, 2, 5], [6, 9, 10, 3, 3, 5], [7, 9, 10, 1, 4, 5], [8, 1, 6, 2, 1, 2],
        [9, 5, 6, 3, 1, 2], [4, 1, 12, 1, 1, 4], [5, 1, 12, 2, 3, 4], [6, 5, 12, 3, 1, 4],
        [7, 5, 12, 1, 3, 4], [8, 7, 12, 2, 1, 4], [9, 7, 12, 3, 3, 4], [4, 11, 12, 1, 1, 4],
        [5, 11, 12, 2, 3, 4], [6, 1, 4, 3, 1, 8], [7, 1, 4, 1, 3, 8], [8, 1, 4, 2, 5, 8],
        [9, 1, 4, 3, 7, 8], [4, 3, 4, 1, 1, 8], [6, 3, 4, 3, 5, 8], [7, 3, 4, 1, 7, 8],
        [8, 1, 8, 2, 1, 2],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcm = (d1 * d2) / gcd(d1, d2);
        const num1 = (w1 * d1 + n1) * (lcm / d1);
        const num2 = (w2 * d2 + n2) * (lcm / d2);
        const diff = num1 - num2;
        const g = gcd(diff, lcm);
        const rn = diff / g, rd = lcm / g;
        const rw = Math.floor(rn / rd), rr = rn % rd;
        const str = rr ? `${rw} ${rr}/${rd}` : `${rw}`;
        return {
          promptHtml: `<p class="q-text" style="font-size:17px;margin-left:20px;">${S.mixed(w1, n1, d1)} &minus; ${S.mixed(w2, n2, d2)} =</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to denominator ${lcm}: ${w1} ${S.frac(n1*(lcm/d1), lcm)} &minus; ${w2} ${S.frac(n2*(lcm/d2), lcm)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a) Smallest' },
        { key: 'a2', label: '2nd' },
        { key: 'a3', label: '3rd' },
        { key: 'a4', label: 'Largest' },
        { key: 'b', label: '(b) Largest odd' },
      ],
      syllabusObj: [6],
      variants: [
        [[2716, 2617, 2167, 2176]], [[3842, 3428, 3284, 3483]], [[4915, 4195, 4592, 4519]], [[5634, 5364, 5437, 5643]],
        [[6728, 6287, 6782, 6278]], [[7514, 7154, 7451, 7541]], [[8362, 8623, 8236, 8632]], [[1948, 1498, 1849, 1984]],
        [[2854, 2584, 2485, 2845]], [[3716, 3176, 3671, 3761]], [[4628, 4268, 4682, 4285]], [[5916, 5196, 5619, 5961]],
        [[6438, 6348, 6843, 6483]], [[7294, 7924, 7429, 7942]], [[8516, 8156, 8651, 8561]], [[9426, 9246, 9623, 9462]],
        [[1742, 1427, 1274, 1724]], [[3851, 3518, 3185, 3815]], [[6941, 6419, 6194, 6914]],
        [[6532, 6325, 6253, 6523]], [[2874, 2748, 2487, 2847]], [[5982, 5829, 5298, 5928]],
        [[6743, 6437, 6374, 6734]], [[8753, 8537, 8375, 8735]], [[3986, 3869, 3698, 3968]],
        [[5874, 5748, 5487, 5847]], [[7964, 7649, 7496, 7946]], [[9865, 9658, 9586, 9856]],
        [[1852, 1528, 1285, 1825]], [[3861, 3618, 3186, 3816]], [[7841, 7418, 7184, 7814]],
        [[9751, 9517, 9175, 9715]], [[2963, 2639, 2396, 2936]], [[4952, 4529, 4295, 4925]],
        [[7962, 7629, 7296, 7926]], [[8543, 8435, 8354, 8534]], [[3965, 3659, 3596, 3956]],
        [[7983, 7839, 7398, 7938]], [[6954, 6549, 6495, 6945]], [[9874, 9748, 9487, 9847]],
        [[1762, 1627, 1276, 1726]], [[3941, 3419, 3194, 3914]], [[6851, 6518, 6185, 6815]],
        [[7432, 7324, 7243, 7423]], [[2765, 2657, 2576, 2756]], [[4983, 4839, 4398, 4938]],
        [[3821, 3218, 3182, 3812]], [[9721, 9217, 9172, 9712]], [[1873, 1738, 1387, 1837]],
        [[4651, 4516, 4165, 4615]], [[7861, 7618, 7186, 7816]], [[8732, 8327, 8273, 8723]],
        [[2964, 2649, 2496, 2946]], [[5872, 5728, 5287, 5827]], [[7943, 7439, 7394, 7934]],
        [[9854, 9548, 9485, 9845]], [[5876, 5768, 5687, 5867]], [[7986, 7869, 7698, 7968]],
        [[5631, 5316, 5163, 5613]], [[9841, 9418, 9184, 9814]], [[2953, 2539, 2395, 2935]],
      ],
      render([nums]) {
        const sorted = [...nums].sort((a, b) => a - b);
        const odds = sorted.filter((x) => x % 2 === 1);
        const maxOdd = odds[odds.length - 1];
        const fmt = (n) => `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, '0')}`;
        return {
          promptHtml: `<p class="q-text">(a) Arrange the following numbers in ASCENDING order (smallest first). <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:20px;font-weight:700;">${nums.map(fmt).join(',&nbsp;&nbsp;')}</p>
            <p class="q-text">(b) What is the LARGEST <b>odd</b> number in the list above? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a1: sorted[0], a2: sorted[1], a3: sorted[2], a4: sorted[3], b: maxOdd },
          solutionHtml: `<b>(a)</b> Ascending order: <b>${sorted.map(fmt).join(', ')}</b>.<br><b>(b)</b> Odd numbers: ${odds.map(fmt).join(', ')}. Largest odd = <b>${fmt(maxOdd)}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'weeks',
      syllabusObj: [85, 86],
      variants: [
        ['ochro', 0.25, 1], ['tomato', 0.2, 1], ['bodi', 0.25, 2], ['pepper', 0.15, 1.5],
        ['bean', 0.2, 1.6], ['corn', 0.25, 1.5], ['ochro', 0.125, 1], ['sunflower', 0.3, 1.8],
        ['tomato', 0.25, 1.75], ['bodi', 0.4, 2], ['pepper', 0.2, 1.4], ['ochro', 0.15, 1.2],
        ['corn', 0.25, 2.25], ['bean', 0.3, 1.5], ['sunflower', 0.2, 2.4], ['ochro', 0.25, 1.25],
        ['ochro', 0.2, 1], ['tomato', 0.25, 1.25], ['bodi', 0.3, 1.5], ['pepper', 0.35, 1.75],
        ['bean', 0.4, 2], ['corn', 0.5, 2.5], ['sunflower', 0.15, 0.9], ['cucumber', 0.2, 1.2],
        ['pumpkin', 0.25, 1.5], ['melon', 0.3, 1.8], ['lettuce', 0.35, 2.1], ['spinach', 0.4, 2.4],
        ['cabbage', 0.5, 3], ['celery', 0.15, 1.05], ['chive', 0.2, 1.4], ['ginger', 0.25, 1.75],
        ['marigold', 0.3, 2.1], ['hibiscus', 0.35, 2.45], ['cassava', 0.4, 2.8], ['pigeon pea', 0.5, 3.5],
        ['eggplant', 0.125, 1], ['squash', 0.15, 1.2], ['ochro', 0.2, 1.6], ['tomato', 0.25, 2],
        ['bodi', 0.3, 2.4], ['pepper', 0.35, 2.8], ['bean', 0.4, 3.2], ['corn', 0.5, 4],
        ['sunflower', 0.1, 0.9], ['cucumber', 0.125, 1.125], ['pumpkin', 0.15, 1.35], ['melon', 0.2, 1.8],
        ['lettuce', 0.25, 2.25], ['spinach', 0.3, 2.7], ['cabbage', 0.35, 3.15], ['celery', 0.4, 3.6],
        ['chive', 0.5, 4.5], ['ginger', 0.1, 1], ['marigold', 0.125, 1.25], ['hibiscus', 0.15, 1.5],
        ['cassava', 0.2, 2], ['pigeon pea', 0.25, 2.5], ['eggplant', 0.3, 3], ['squash', 0.35, 3.5],
        ['ochro', 0.4, 4],
      ],
      render([plant, rate, target]) {
        const ans = Math.round(target / rate);
        return {
          promptHtml: `<p class="q-text">Students of Standard 4 planted ${plant} plants for their CAC project. If the plants increased in height by ${rate} metres every week, how many weeks would it take for the plants to grow to a height of ${target} metre${target === 1 ? '' : 's'}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} weeks</b> — Number of weeks = ${target} &divide; ${rate} = <b>${ans} weeks</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [800, 320], [500, 225], [600, 240], [400, 140], [750, 300], [900, 360], [1000, 420], [650, 260],
        [450, 180], [800, 280], [500, 175], [600, 270], [400, 180], [850, 340], [700, 210], [1200, 480],
        [200, 140], [200, 136], [200, 130], [200, 128], [200, 124], [200, 120], [200, 116], [200, 112],
        [200, 110], [200, 108], [200, 104], [200, 96], [200, 92], [200, 90], [200, 88], [200, 84],
        [200, 80], [200, 76], [200, 72], [200, 70], [200, 64], [200, 60], [250, 175], [250, 170],
        [250, 160], [250, 155], [250, 150], [250, 145], [250, 140], [250, 135], [250, 130], [250, 120],
        [250, 115], [250, 110], [250, 105], [250, 100], [250, 95], [250, 90], [250, 80], [250, 75],
        [300, 210], [300, 204], [300, 195], [300, 192], [300, 186],
      ],
      render([tot, boys]) {
        const girls = tot - boys;
        const ans = Number(((girls / tot) * 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">There are ${tot} students in a school. If ${boys} are boys, what percentage of the students is girls?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Number of girls = ${tot} &minus; ${boys} = ${girls}. Percentage = (${girls} &divide; ${tot}) &times; 100 = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction' },
        { key: 'b', label: '(b)', unit: 'students' },
      ],
      syllabusObj: [62, 69],
      variants: [
        ['Mrs Chin', 1, 3, 1, 4, 48], ['Mr Paul', 1, 4, 1, 3, 36], ['Ms Ali', 1, 3, 1, 2, 30], ['Mrs Lee', 1, 5, 1, 4, 40],
        ['Mr Khan', 2, 5, 1, 3, 45], ['Ms Gomez', 1, 4, 2, 3, 48], ['Mrs Reid', 1, 3, 3, 4, 36], ['Mr Singh', 1, 6, 1, 5, 60],
        ['Ms James', 2, 5, 1, 2, 50], ['Mrs Noel', 1, 5, 1, 2, 40], ['Mr Diaz', 1, 4, 1, 2, 32], ['Ms Persad', 1, 3, 1, 4, 60],
        ['Mrs Charles', 2, 7, 1, 5, 35], ['Mr Thomas', 1, 5, 3, 4, 40], ['Ms Maharaj', 1, 4, 1, 3, 48], ['Mrs Lewis', 3, 8, 1, 5, 40],
        ['Mrs Mohammed', 1, 3, 1, 2, 36], ['Mr Edwards', 1, 3, 1, 2, 42], ['Ms Francis', 1, 3, 1, 2, 48],
        ['Mrs Rampersad', 1, 3, 1, 4, 24], ['Mr Clarke', 1, 3, 1, 4, 36], ['Ms Williams', 1, 3, 3, 4, 48],
        ['Mrs Alexander', 1, 3, 3, 4, 60], ['Mr Samaroo', 1, 4, 1, 3, 24],
        ['Ms Richards', 1, 4, 1, 3, 60], ['Mrs Pierre', 1, 4, 2, 3, 36], ['Mr Henry', 1, 4, 2, 3, 60],
        ['Ms Phillip', 1, 4, 1, 2, 24], ['Mrs George', 1, 4, 1, 2, 40], ['Mr Solomon', 1, 4, 1, 2, 48],
        ['Ms Roberts', 1, 4, 1, 5, 40], ['Mrs Scott', 1, 5, 1, 2, 30], ['Mr Martin', 1, 5, 1, 2, 50],
        ['Ms Peters', 1, 5, 1, 4, 20], ['Mrs Mitchell', 1, 5, 1, 4, 60], ['Mr Stewart', 1, 5, 3, 4, 60],
        ['Ms Wilson', 1, 5, 1, 3, 30], ['Mrs Campbell', 1, 5, 1, 3, 45], ['Mr Brown', 2, 5, 1, 2, 30],
        ['Ms Green', 2, 5, 1, 2, 40], ['Mrs Nelson', 2, 5, 1, 3, 30], ['Mr Carter', 2, 5, 1, 3, 60],
        ['Ms Adams', 2, 5, 2, 3, 45], ['Mrs Baker', 3, 5, 1, 2, 30], ['Mr Morris', 3, 5, 1, 2, 40],
        ['Ms Cooper', 3, 5, 1, 4, 40], ['Mrs Ward', 1, 6, 1, 5, 36], ['Mr Brooks', 1, 6, 2, 5, 36],
        ['Ms Grant', 1, 6, 3, 5, 48], ['Mrs Ramlogan', 1, 6, 1, 2, 36], ['Mr Boodoo', 1, 6, 1, 2, 48],
        ['Ms Ragbir', 1, 7, 1, 3, 42], ['Mrs Harry', 1, 7, 1, 2, 42], ['Mr Lutchman', 2, 7, 1, 5, 70],
        ['Ms Sookdeo', 3, 7, 1, 2, 42], ['Mrs Deonarine', 1, 8, 1, 7, 40], ['Mr Hosein', 1, 8, 3, 7, 48],
        ['Ms Seepersad', 3, 8, 1, 5, 48], ['Mrs Joseph', 3, 8, 2, 5, 40], ['Mr Daniel', 5, 8, 1, 3, 48],
        ['Ms Baptiste', 1, 9, 1, 4, 36],
      ],
      render([teacher, jn, jd, wn, wd, tot], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const remN = jd - jn;
        const rawWN = wn * remN, rawWD = wd * jd;
        const g = gcd(rawWN, rawWD);
        const wNum = rawWN / g, wDen = rawWD / g;
        const soft = tot - (tot * jn) / jd - (tot * wNum) / wDen;
        return {
          promptHtml: `<p class="q-text">In ${teacher}&rsquo;s class, ${S.frac(jn, jd)} of the students drank juice, ${S.frac(wn, wd)} of the remainder drank water and the others drank soft drinks.</p>
            <p class="q-text">(a) What fraction of the class drank water? <i>(1 mark)</i></p>
            <p class="q-text">(b) If there are ${tot} students in ${teacher}&rsquo;s class, how many students drank soft drinks? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: { str: `${wNum}/${wDen}`, dec: wNum / wDen }, b: soft },
          solutionHtml: `<b>(a) ${wNum}/${wDen}</b> — Remainder = 1 &minus; ${S.frac(jn, jd)} = ${S.frac(remN, jd)}. Water = ${S.frac(wn, wd)} &times; ${S.frac(remN, jd)} = <b>${S.frac(wNum, wDen)}</b>.<br><b>(b) ${soft} students</b> — Juice = ${(tot * jn) / jd}, Water = ${(tot * wNum) / wDen}, Soft drinks = ${tot} &minus; ${(tot * jn) / jd} &minus; ${(tot * wNum) / wDen} = <b>${soft} students</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'thumb tacks' },
        { key: 'b', label: '(b)', unit: 'charts' },
      ],
      syllabusObj: [25, 29],
      variants: [
        [7, 9, 3, 2], [6, 8, 4, 3], [8, 6, 3, 4], [5, 9, 4, 2],
        [9, 7, 3, 3], [6, 9, 5, 4], [8, 7, 4, 3], [7, 8, 3, 2],
        [5, 8, 5, 3], [9, 6, 4, 5], [7, 6, 4, 3], [8, 9, 3, 4],
        [6, 7, 5, 2], [9, 8, 3, 3], [5, 7, 4, 2], [8, 8, 4, 5],
        [4, 4, 2, 2], [4, 5, 2, 3], [4, 6, 2, 4], [4, 7, 2, 5], [4, 9, 2, 2], [4, 10, 2, 3], [5, 4, 2, 3],
        [5, 5, 2, 4], [5, 6, 2, 5], [5, 7, 2, 6], [5, 8, 2, 2], [5, 9, 2, 3], [5, 10, 2, 4], [6, 4, 2, 4],
        [6, 5, 2, 5], [6, 6, 2, 6], [6, 7, 2, 2], [6, 8, 2, 3], [6, 9, 2, 4], [6, 10, 2, 5], [7, 4, 2, 5],
        [7, 5, 2, 6], [7, 6, 2, 2], [7, 7, 2, 3], [7, 8, 2, 4], [7, 9, 2, 5], [7, 10, 2, 6], [8, 4, 2, 6],
        [8, 5, 2, 2], [8, 6, 2, 3], [8, 7, 2, 4], [8, 8, 2, 5], [8, 9, 2, 6], [8, 10, 2, 2], [9, 4, 2, 2],
        [9, 5, 2, 3], [9, 6, 2, 4], [9, 7, 2, 5], [9, 8, 2, 6], [9, 9, 2, 2], [9, 10, 2, 3],
        [10, 4, 2, 3], [10, 5, 2, 4], [10, 6, 2, 5], [10, 7, 2, 6],
      ],
      render([chartsPerClass, tacksPerChart, numClasses, notPlaced]) {
        const words = ['','one','two','three','four','five','six'];
        const totalCharts = chartsPerClass * numClasses;
        const needed = totalCharts * tacksPerChart;
        const have = (totalCharts - notPlaced) * tacksPerChart;
        return {
          promptHtml: `<p class="q-text">In a school, each class has ${chartsPerClass} charts to display on a notice board. Each chart must have ${tacksPerChart} thumb tacks to support it.</p>
            <p class="q-text">(a) How many thumb tacks are needed if ${words[numClasses]} classes have to display their charts on the notice board? <i>(1 mark)</i></p>
            <p class="q-text">(b) The ${words[numClasses]} classes have a total of ${have} thumb tacks. How many charts could NOT be placed on the notice board? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: needed, b: notPlaced },
          solutionHtml: `<b>(a) ${needed} thumb tacks</b> — Total charts = ${numClasses} &times; ${chartsPerClass} = ${totalCharts}. Tacks needed = ${totalCharts} &times; ${tacksPerChart} = <b>${needed}</b>.<br><b>(b) ${notPlaced} charts</b> — Charts placed = ${have} &divide; ${tacksPerChart} = ${totalCharts - notPlaced}. Not placed = ${totalCharts} &minus; ${totalCharts - notPlaced} = <b>${notPlaced} charts</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [12, 37],
      variants: [
        [28, 45, 8], [34, 27, 7], [48, 47, 9], [25, 29, 6],
        [63, 52, 10], [74, 65, 11], [85, 76, 12], [19, 17, 5],
        [37, 42, 8], [56, 38, 9], [29, 31, 7], [44, 68, 10],
        [67, 71, 11], [89, 69, 12], [22, 23, 6], [39, 38, 8],
        [18, 15, 4], [23, 17, 4], [27, 20, 4], [23, 11, 4], [24, 21, 5], [29, 23, 5], [20, 12, 5],
        [24, 15, 5], [29, 17, 5], [31, 28, 6], [36, 30, 6], [27, 19, 6], [31, 22, 6], [36, 24, 6],
        [39, 36, 7], [30, 25, 7], [35, 27, 7], [39, 30, 7], [44, 32, 7], [48, 45, 8], [39, 34, 8],
        [44, 36, 8], [48, 39, 8], [53, 41, 8], [45, 41, 9], [49, 44, 9], [54, 46, 9], [58, 49, 9],
        [49, 38, 9], [56, 52, 10], [60, 55, 10], [65, 57, 10], [69, 60, 10], [60, 49, 10], [68, 64, 11],
        [72, 67, 11], [77, 69, 11], [68, 58, 11], [72, 61, 11], [81, 77, 12], [85, 80, 12], [90, 82, 12],
        [81, 71, 12], [85, 74, 12], [95, 91, 13],
      ],
      render([a, b, root]) {
        const sum = a + b, sq = root * root, less = sum - sq;
        return {
          promptHtml: `<p class="q-text">The square of a number is ${less} less than the sum of ${a} and ${b}.</p>
            <p class="q-text">What is the number?</p>`,
          diagramHtml: '',
          answer: root,
          solutionHtml: `<b>Answer: ${root}</b> — Sum = ${a} + ${b} = ${sum}. Square of the number = ${sum} &minus; ${less} = ${sq}. Number = &radic;${sq} = <b>${root}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a)', unit: 'groups' },
        { key: 'b', label: '(b)', unit: 'balls' },
      ],
      syllabusObj: [25, 31],
      variants: [
        [50, 2, 3, 2], [40, 2, 3, 3], [60, 2, 3, 2], [45, 2, 3, 4],
        [56, 3, 4, 2], [42, 3, 4, 3], [63, 3, 4, 2], [48, 2, 4, 3],
        [54, 2, 4, 2], [72, 4, 5, 2], [45, 4, 5, 3], [55, 2, 3, 2],
        [70, 3, 4, 2], [66, 2, 4, 3], [35, 2, 3, 4], [64, 3, 5, 2],
        [30, 2, 3, 2], [35, 2, 3, 3], [40, 2, 3, 4], [45, 2, 3, 5], [55, 2, 3, 3], [60, 2, 3, 4],
        [30, 2, 4, 5], [36, 2, 4, 2], [42, 2, 4, 3], [48, 2, 4, 4], [54, 2, 4, 5], [60, 2, 4, 2],
        [72, 2, 4, 4], [35, 2, 5, 5], [42, 2, 5, 2], [49, 2, 5, 3], [56, 2, 5, 4], [63, 2, 5, 5],
        [70, 2, 5, 2], [77, 2, 5, 3], [84, 2, 5, 4], [35, 3, 4, 2], [49, 3, 4, 4], [56, 3, 4, 5],
        [70, 3, 4, 3], [77, 3, 4, 4], [84, 3, 4, 5], [32, 3, 5, 5], [40, 3, 5, 2], [48, 3, 5, 3],
        [56, 3, 5, 4], [64, 3, 5, 5], [72, 3, 5, 2], [80, 3, 5, 3], [88, 3, 5, 4], [96, 3, 5, 5],
        [36, 3, 6, 5], [45, 3, 6, 2], [54, 3, 6, 3], [63, 3, 6, 4], [72, 3, 6, 5], [81, 3, 6, 2],
        [90, 3, 6, 3], [99, 3, 6, 4], [108, 3, 6, 5],
      ],
      render([tot, g1, g2, ballsPer]) {
        const each = tot / (g1 + g2);
        const totalGroups = each * 2;
        const totalBalls = totalGroups * ballsPer;
        return {
          promptHtml: `<p class="q-text">A class of ${tot} students has to perform exercises in groups of ${g1} OR ${g2} students. The number of groups with ${g1} students is the SAME as the number of groups with ${g2} students.</p>
            <p class="q-text">(a) How many groups of ${g1} students and ${g2} students can be formed? <i>(2 marks)</i></p>
            <p class="q-text">(b) Each group must use ${ballsPer} balls to perform its exercise. What is the TOTAL number of balls needed? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: totalGroups, b: totalBalls },
          solutionHtml: `<b>(a) ${totalGroups} groups</b> — One group of ${g1} + one group of ${g2} = ${g1 + g2} students. Number of pairs = ${tot} &divide; ${g1 + g2} = ${each} (${each} groups of ${g1} and ${each} groups of ${g2}), so total groups = ${each} + ${each} = <b>${totalGroups} groups</b>.<br><b>(b) ${totalBalls} balls</b> — ${totalGroups} &times; ${ballsPer} = <b>${totalBalls} balls</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Clock time' },
        { key: 'b', label: '(b) Digital time' },
      ],
      syllabusObj: [170, 171],
      variants: [
        ['Mark', 5, 30, 15], ['Lisa', 6, 15, 20], ['Raj', 5, 45, 25], ['Nia', 6, 30, 15],
        ['Sam', 7, 10, 25], ['Tia', 5, 20, 30], ['Kyle', 6, 40, 25], ['Zoe', 5, 50, 20],
        ['Omar', 6, 25, 15], ['Amy', 7, 15, 30], ['Joel', 5, 35, 20], ['Ria', 6, 45, 20],
        ['Ian', 5, 15, 25], ['Ava', 6, 50, 15], ['Leo', 7, 20, 25], ['Mia', 5, 40, 30],
        ['Adam', 5, 10, 20], ['Beth', 6, 25, 45], ['Carl', 7, 40, 30], ['Dana', 8, 55, 15],
        ['Evan', 5, 15, 40], ['Faye', 6, 30, 25], ['Greg', 7, 45, 10], ['Hope', 8, 5, 35],
        ['Iris', 5, 20, 20], ['Jack', 6, 35, 45], ['Kara', 7, 50, 30], ['Luke', 8, 10, 15],
        ['Mona', 5, 25, 40], ['Neil', 6, 40, 25], ['Olga', 7, 55, 10], ['Paul', 8, 15, 35],
        ['Rosa', 5, 30, 20], ['Seth', 6, 45, 45], ['Tara', 7, 5, 30], ['Umar', 8, 20, 15],
        ['Vera', 5, 35, 40], ['Wade', 6, 50, 25], ['Yara', 7, 10, 10], ['Zack', 8, 25, 35],
        ['Asha', 5, 40, 20], ['Brad', 6, 55, 45], ['Cora', 7, 15, 30], ['Drew', 8, 30, 15],
        ['Ella', 5, 45, 40], ['Finn', 6, 5, 25], ['Gina', 7, 20, 10], ['Hugo', 8, 35, 35],
        ['Ines', 5, 50, 20], ['Jude', 6, 10, 45], ['Kyla', 7, 25, 30], ['Liam', 8, 40, 15],
        ['Maya', 5, 55, 40], ['Noah', 6, 15, 25], ['Orla', 7, 30, 10], ['Pete', 8, 45, 35],
        ['Rhea', 5, 5, 20], ['Sean', 6, 20, 45], ['Toby', 7, 35, 30], ['Vina', 8, 50, 15],
        ['Will', 5, 10, 40],
      ],
      render([name, hr, min, add], S) {
        const pad2 = (x) => String(x).padStart(2, '0');
        const t1 = `${hr}:${pad2(min)}`;
        const totalMin = hr * 60 + min + add;
        const hr2 = Math.floor(totalMin / 60), min2 = totalMin % 60;
        const t2 = `${hr2}:${pad2(min2)}`;
        const numWords = ['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
        let extraRe = '';
        if (min === 30) extraRe = `|half\\s+past\\s+(?:${hr}|${numWords[hr]})`;
        else if (min === 15) extraRe = `|(?:a\\s+)?quarter\\s+past\\s+(?:${hr}|${numWords[hr]})`;
        else if (min === 45) extraRe = `|(?:a\\s+)?quarter\\s+to\\s+(?:${hr + 1}|${numWords[hr + 1]})`;
        const reA = new RegExp(`^(?:0?${hr}\\s*[:.]\\s*${pad2(min)}(?:\\s*a\\.?m\\.?)?|${min}\\s*(?:minutes?\\s+)?past\\s+(?:${hr}|${numWords[hr]})${extraRe})$`, 'i');
        const reB = new RegExp(`^0?${hr2}\\s*[:.]\\s*${pad2(min2)}(?:\\s*a\\.?m\\.?)?$`, 'i');
        return {
          promptHtml: `<p class="q-text">The clock below shows the time ${name} usually wakes up.</p>`,
          diagramHtml: `${S.analogClock(hr, min)}
            <p class="q-text" style="margin-top:8px;">(a) Write the time shown on the clock. <i>(1 mark)</i></p>
            <p class="q-text">(b) ${name} slept for an additional ${add} minutes. Write the time ${name} awoke using digital notation. <i>(1 mark)</i></p>`,
          answer: { a: [reA], b: [reB] },
          sampleText: { a: t1, b: t2 },
          solutionHtml: `<b>(a) ${t1}</b> — The hour hand is past ${hr} and the minute hand points to ${min / 5} (${min} minutes), showing <b>${t1}</b>.<br><b>(b) ${t2}</b> — ${t1} + ${add} minutes = <b>${t2}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'kg',
      syllabusObj: [164, 81],
      variants: [
        ['pumpkin', 2604], ['watermelon', 3418], ['pumpkin', 4750], ['squash', 1825],
        ['melon', 5290], ['pumpkin', 6840], ['pawpaw', 1375], ['yam', 3685],
        ['pumpkin', 4215], ['watermelon', 5760], ['dasheen', 2390], ['cassava', 6180],
        ['pumpkin', 7820], ['squash', 2745], ['melon', 4460], ['yam', 3895],
        ['pumpkin', 1145], ['watermelon', 2235], ['squash', 3385], ['melon', 4455], ['pawpaw', 5580],
        ['yam', 6650], ['dasheen', 7810], ['cassava', 8865], ['breadfruit', 1920], ['cabbage', 2200],
        ['pineapple', 3335], ['jackfruit', 4705], ['christophene', 5765], ['sweet potato', 6865],
        ['eddoe', 7270], ['pumpkin', 8150], ['watermelon', 1240], ['squash', 2390], ['melon', 3460],
        ['pawpaw', 4585], ['yam', 5655], ['dasheen', 6780], ['cassava', 7870], ['breadfruit', 8925],
        ['cabbage', 1205], ['pineapple', 2340], ['jackfruit', 3710], ['christophene', 4770],
        ['sweet potato', 5835], ['eddoe', 6275], ['pumpkin', 7155], ['watermelon', 8245],
        ['squash', 1395], ['melon', 2465], ['pawpaw', 3590], ['yam', 4625], ['dasheen', 5785],
        ['cassava', 6875], ['breadfruit', 7930], ['cabbage', 8210], ['pineapple', 1345],
        ['jackfruit', 2715], ['christophene', 3740], ['sweet potato', 4840], ['eddoe', 5280],
      ],
      render([item, g]) {
        const kg = g / 1000;
        const ans = Math.round(kg);
        const cap = item.charAt(0).toUpperCase() + item.slice(1);
        const svg = `<svg viewBox="0 0 150 120" width="140" height="112" aria-label="${cap} ${g} g">
          <path d="M75 22 Q78 8 86 10 Q82 18 81 24" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="48" cy="64" rx="22" ry="34" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="102" cy="64" rx="22" ry="34" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="62" cy="64" rx="22" ry="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="88" cy="64" rx="22" ry="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <ellipse cx="75" cy="64" rx="20" ry="37" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="75" y="69" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${g} g</text>
          <text x="75" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${cap}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The ${item} shown in the diagram below has a mass of ${g} g.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:4px;">What is the mass of the ${item} to the nearest kilogram?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — ${g} g &divide; 1000 = ${kg.toFixed(3)} kg. Rounding to the nearest kilogram gives <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'kg',
      syllabusObj: [164, 166],
      variants: [
        ['Camille', 4.5, 1500, 25], ['Devon', 3.5, 2500, 18], ['Sasha', 5.2, 1800, 22], ['Andre', 6.4, 1600, 19],
        ['Priya', 4.8, 2200, 24], ['Marcus', 7.5, 1500, 21], ['Elena', 3.2, 2800, 16], ['Tariq', 5.5, 2500, 20],
        ['Kyla', 6.2, 1800, 23], ['Jaden', 4.6, 1400, 17], ['Nadia', 8.5, 1500, 26], ['Kevin', 3.8, 2200, 15],
        ['Rhea', 5.4, 1600, 28], ['Liam', 6.5, 2500, 19], ['Tessa', 4.2, 1800, 27], ['Dwayne', 7.2, 2800, 22],
        ['Aaliyah', 2.5, 1100, 14], ['Brendon', 3.2, 1400, 19], ['Candice', 3.9, 1700, 24],
        ['Darian', 4.6, 2000, 29], ['Estelle', 5.3, 2300, 15], ['Fabian', 6, 2600, 20],
        ['Gabrielle', 6.7, 2900, 25], ['Hector', 7.4, 3200, 30], ['Indira', 8.1, 3500, 16],
        ['Jermaine', 8.8, 3800, 21], ['Krystal', 3, 4100, 26], ['Lorenzo', 3.7, 4400, 31],
        ['Melinda', 4.4, 1300, 17], ['Nathaniel', 5.1, 1600, 22], ['Octavia', 5.8, 1900, 27],
        ['Patrick', 6.5, 2200, 32], ['Quinton', 7.2, 2500, 18], ['Rochelle', 7.9, 2800, 23],
        ['Sheldon', 8.6, 3100, 28], ['Tamara', 2.8, 3400, 14], ['Ulysses', 3.5, 3700, 19],
        ['Vanessa', 4.2, 4000, 24], ['Winston', 4.9, 4300, 29], ['Ximena', 5.6, 1200, 15],
        ['Yolanda', 6.3, 1500, 20], ['Zachary', 7, 1800, 25], ['Amina', 7.7, 2100, 30],
        ['Braxton', 8.4, 2400, 16], ['Celeste', 2.6, 2700, 21], ['Desmond', 3.3, 3000, 26],
        ['Elaine', 4, 3300, 31], ['Franklin', 4.7, 3600, 17], ['Giselle', 5.4, 3900, 22],
        ['Howard', 6.1, 4200, 27], ['Ivette', 6.8, 1100, 32], ['Julian', 7.5, 1400, 18],
        ['Karina', 8.2, 1700, 23], ['Leland', 8.9, 2000, 28], ['Monique', 3.1, 2300, 14],
        ['Neville', 3.8, 2600, 19], ['Opal', 4.5, 2900, 24], ['Preston', 5.2, 3200, 29],
        ['Raquel', 5.9, 3500, 15], ['Stephon', 6.6, 3800, 20], ['Trisha', 7.3, 4100, 25],
      ],
      render([name, kg1, g2, kg3]) {
        const kg2 = g2 / 1000;
        const ans = Number((kg1 + kg2 + kg3).toFixed(2));
        const svg = `<svg viewBox="0 0 320 90" width="308" height="86" aria-label="Three travel bags">
          <g transform="translate(8,14)">
            <rect x="22" y="2" width="24" height="10" rx="3" fill="none" stroke="#111" stroke-width="2"/>
            <rect x="4" y="12" width="60" height="58" rx="5" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="34" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${kg1} kg</text>
          </g>
          <g transform="translate(100,22)">
            <rect x="24" y="2" width="26" height="10" rx="3" fill="none" stroke="#111" stroke-width="2"/>
            <rect x="4" y="12" width="68" height="48" rx="6" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="38" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${g2} g</text>
          </g>
          <g transform="translate(202,16)">
            <path d="M32 14 Q52 -4 72 14" fill="none" stroke="#111" stroke-width="2"/>
            <rect x="6" y="14" width="92" height="54" rx="14" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="52" y="47" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${kg3} kg</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">At the airport check-in counter, ${name} placed the following bags on the scale.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:4px;">What is the TOTAL mass, in kilograms, of the bags?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — Convert ${g2} g to kg: ${g2} &divide; 1000 = ${kg2} kg. Total = ${kg1} + ${kg2} + ${kg3} = <b>${ans} kg</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Discount', prefix: '$' },
        { key: 'b', label: '(b) Percentage discount', unit: '%' },
        { key: 'c', label: '(c) Total paid', prefix: '$' },
      ],
      syllabusObj: [90, 95],
      variants: [
        ['television', 5000, 3500, 5], ['refrigerator', 6000, 4800, 5], ['sofa set', 4000, 3000, 10], ['washing machine', 4500, 3600, 5],
        ['stove', 3000, 2400, 10], ['television', 8000, 6000, 5], ['bedroom set', 10000, 7500, 4], ['laptop', 5000, 4000, 5],
        ['freezer', 4000, 3200, 5], ['dining table', 6000, 4500, 4], ['air conditioner', 5000, 3000, 10], ['television', 7500, 6000, 5],
        ['sofa set', 8000, 6400, 5], ['refrigerator', 5000, 4250, 4], ['washing machine', 6000, 4200, 5], ['stove', 4000, 2800, 5],
        ['television', 2000, 1800, 4], ['refrigerator', 2000, 1700, 5], ['sofa set', 2000, 1600, 6],
        ['washing machine', 2000, 1500, 8], ['stove', 2000, 1400, 10], ['laptop', 2000, 1300, 4],
        ['freezer', 2000, 1200, 5], ['dining table', 2500, 2250, 6], ['air conditioner', 2500, 2125, 8],
        ['bedroom set', 2500, 2000, 10], ['dishwasher', 2500, 1875, 4], ['dryer', 2500, 1500, 5],
        ['microwave', 3000, 2700, 6], ['sound system', 3000, 2550, 8], ['computer', 3000, 2400, 10],
        ['bed frame', 3000, 2250, 4], ['television', 3000, 2100, 5], ['refrigerator', 3000, 1950, 6],
        ['sofa set', 3000, 1800, 8], ['washing machine', 3200, 2880, 10], ['stove', 3200, 2400, 4],
        ['laptop', 3200, 2240, 5], ['freezer', 3500, 3150, 6], ['dining table', 3500, 2975, 8],
        ['air conditioner', 3500, 2800, 10], ['bedroom set', 3500, 2625, 4],
        ['dishwasher', 3500, 2100, 5], ['dryer', 4000, 3600, 6], ['microwave', 4000, 3400, 8],
        ['sound system', 4000, 3200, 10], ['computer', 4000, 3000, 4], ['bed frame', 4000, 2800, 5],
        ['television', 4000, 2600, 6], ['refrigerator', 4000, 2400, 8], ['sofa set', 4500, 4050, 10],
        ['washing machine', 4500, 3825, 4], ['stove', 4500, 3600, 5], ['laptop', 4500, 3150, 6],
        ['freezer', 4500, 2925, 8], ['dining table', 4500, 2700, 10], ['air conditioner', 4800, 3600, 4],
        ['bedroom set', 4800, 3360, 5], ['dishwasher', 5000, 4500, 6], ['dryer', 5000, 4250, 8],
        ['microwave', 5000, 4000, 10],
      ],
      render([item, orig, sale, feePct]) {
        const disc = orig - sale;
        const pct = Number(((disc / orig) * 100).toFixed(2));
        const fee = Number(((sale * feePct) / 100).toFixed(2));
        const total = Number((sale + fee).toFixed(2));
        const svg = `<svg viewBox="0 0 210 118" width="195" height="110" aria-label="${item} Sale $${sale}">
          <rect x="14" y="8" width="182" height="86" rx="5" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="24" y="16" width="162" height="66" fill="#f8fafc" stroke="#111" stroke-width="1"/>
          <rect x="86" y="94" width="38" height="8" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
          <rect x="64" y="102" width="82" height="8" rx="3" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <polygon points="122,22 162,22 174,40 162,58 122,58" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="144" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Sale</text>
          <text x="144" y="52" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">$${sale}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A ${item} costs $${orig}. During a sale, it was marked down to $${sale}.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:6px;">(a) What was the amount of the discount? <i>(1 mark)</i></p>
            <p class="q-text">(b) What was the percentage discount on the ${item}? <i>(1 mark)</i></p>
            <p class="q-text">(c) The store adds a delivery fee of ${feePct}% of the sale price. Calculate the amount that a customer would pay altogether for the ${item}. <i>(1 mark)</i></p>`,
          answer: { a: disc, b: pct, c: total },
          solutionHtml: `<b>(a) $${disc}</b> — $${orig} &minus; $${sale} = <b>$${disc}</b>.<br><b>(b) ${pct}%</b> — (${disc} &divide; ${orig}) &times; 100 = <b>${pct}%</b>.<br><b>(c) $${total}</b> — Delivery fee = ${feePct}% of $${sale} = $${fee}. Total = $${sale} + $${fee} = <b>$${total}</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area', unit: 'm²' },
        { key: 'b', label: '(b) Wire length', unit: 'm' },
      ],
      syllabusObj: [150, 155],
      variants: [
        ['Mrs Jones', 16, 12, 1, 5], ['Mr Grant', 18, 14, 2, 4], ['Ms Persad', 15, 11, 2, 4], ['Mrs Ali', 20, 15, 3, 5],
        ['Mr Singh', 14, 10, 1, 5], ['Mrs Noel', 19, 13, 2, 6], ['Ms Charles', 17, 12, 3, 5], ['Mr Khan', 22, 16, 2, 6],
        ['Mrs Reid', 13, 10, 1, 5], ['Mr Lewis', 21, 15, 4, 5], ['Ms Gomez', 16, 13, 2, 3], ['Mrs Paul', 18, 12, 3, 6],
        ['Mr James', 24, 18, 3, 6], ['Mrs Maharaj', 15, 12, 1, 6], ['Ms Baptiste', 20, 14, 4, 5], ['Mr Thomas', 17, 13, 2, 5],
        ['Mrs Mohammed', 14, 12, 1, 3], ['Mr Edwards', 14, 12, 1, 4], ['Ms Francis', 14, 12, 1, 5],
        ['Mrs Rampersad', 14, 12, 1, 6], ['Mr Clarke', 14, 12, 1, 7], ['Ms Williams', 14, 11, 2, 3],
        ['Mrs Alexander', 14, 11, 2, 4], ['Mr Samaroo', 14, 11, 2, 5], ['Ms Richards', 14, 11, 2, 6],
        ['Mrs Pierre', 14, 11, 2, 7], ['Mr Henry', 14, 10, 3, 3], ['Ms Phillip', 14, 10, 3, 4],
        ['Mrs George', 14, 10, 3, 5], ['Mr Solomon', 14, 10, 3, 6], ['Ms Roberts', 14, 13, 4, 3],
        ['Mrs Scott', 14, 8, 4, 4], ['Mr Martin', 14, 8, 4, 5], ['Ms Peters', 14, 10, 5, 3],
        ['Mrs Mitchell', 14, 10, 5, 4], ['Mr Stewart', 15, 16, 1, 4], ['Ms Wilson', 15, 11, 1, 5],
        ['Mrs Campbell', 15, 11, 1, 6], ['Mr Brown', 15, 11, 1, 7], ['Ms Green', 15, 15, 2, 3],
        ['Mrs Nelson', 15, 15, 2, 4], ['Mr Carter', 15, 10, 2, 5], ['Ms Adams', 15, 10, 2, 6],
        ['Mrs Baker', 15, 10, 2, 7], ['Mr Morris', 15, 14, 3, 3], ['Ms Cooper', 15, 14, 3, 4],
        ['Mrs Ward', 15, 9, 3, 5], ['Mr Brooks', 15, 9, 3, 6], ['Ms Grant', 15, 9, 3, 7],
        ['Mrs Ramlogan', 15, 13, 4, 3], ['Mr Boodoo', 15, 13, 4, 4], ['Ms Ragbir', 15, 8, 4, 5],
        ['Mrs Harry', 15, 8, 4, 6], ['Mr Lutchman', 15, 11, 5, 3], ['Ms Sookdeo', 15, 11, 5, 4],
        ['Mrs Deonarine', 15, 11, 5, 5], ['Mr Hosein', 16, 14, 1, 3], ['Ms Seepersad', 16, 14, 1, 4],
        ['Mrs Joseph', 16, 14, 1, 5], ['Mr Daniel', 16, 14, 1, 6], ['Ms Baptiste', 16, 14, 1, 7],
      ],
      render([who, yardW, yardH, gL, gR]) {
        const side = yardW - gL - gR;
        const area = side * side;
        const wire = side * 3;
        const scale = 190 / yardW;
        const yW = 190, yH = Math.round(yardH * scale);
        const sPx = Math.round(side * scale), lPx = Math.round(gL * scale);
        const ox = 46, oy = 32;
        const svg = `<svg viewBox="0 0 265 ${oy + yH + 34}" width="255" height="${oy + yH + 30}" aria-label="Square garden in rectangular yard">
          <defs><pattern id="hatch33" width="7" height="7" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="0" y2="7" stroke="#64748b" stroke-width="1"/></pattern></defs>
          <rect x="${ox}" y="${oy}" width="${yW}" height="${yH}" fill="url(#hatch33)" stroke="#111" stroke-width="1.4"/>
          <rect x="${ox + lPx}" y="${oy}" width="${sPx}" height="${sPx}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="${ox + lPx}" y1="${oy}" x2="${ox + lPx + sPx}" y2="${oy}" stroke="#111" stroke-width="3"/>
          <text x="${ox + lPx + sPx / 2}" y="${oy + sPx / 2 + 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Garden</text>
          <text x="${ox + lPx + sPx / 2}" y="${oy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Wall</text>
          <text x="${ox + lPx - 2}" y="${oy - 5}" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">A</text>
          <text x="${ox + lPx + sPx + 3}" y="${oy - 5}" text-anchor="start" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">B</text>
          <text x="${ox + Math.max(8, lPx / 2)}" y="${oy - 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${gL} m</text>
          <text x="${ox + lPx + sPx + (yW - lPx - sPx) / 2}" y="${oy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${gR} m</text>
          <text x="${ox - 10}" y="${oy + yH / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13" font-weight="700">${yardH} m</text>
          <text x="${ox + yW / 2}" y="${oy + yH + 20}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${yardW} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${who} built a <b>square</b> garden in ${who.startsWith('Mr ') ? 'his' : 'her'} rectangular yard as shown in the diagram below. One side of the garden, AB, is against a wall.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:6px;">(a) What is the area of the garden? <i>(2 marks)</i></p>
            <p class="q-text">(b) ${who} wants to enclose the garden with a wire fence. What length of wire, in metres, is required to fence the garden? <i>(1 mark)</i></p>`,
          answer: { a: area, b: wire },
          solutionHtml: `<b>(a) ${area} m&sup2;</b> — Side of square garden = ${yardW} &minus; (${gL} + ${gR}) = ${side} m. Area = ${side} &times; ${side} = <b>${area} m&sup2;</b>.<br><b>(b) ${wire} m</b> — Side AB is against the wall, so only 3 sides need fencing: 3 &times; ${side} = <b>${wire} m</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Side A', unit: 'm' },
        { key: 'b', label: '(b)', unit: 'times' },
      ],
      syllabusObj: [142, 125],
      variants: [
        ['Mari', 15, 8, 10, 3, 5, 6], ['Asha', 14, 7, 9, 4, 6, 5], ['Rohan', 16, 9, 10, 3, 6, 4], ['Nia', 12, 6, 8, 3, 4, 7],
        ['Devon', 18, 8, 11, 4, 6, 5], ['Chloe', 14, 6, 9, 2, 4, 8], ['Liam', 15, 7, 10, 4, 5, 6], ['Zara', 16, 8, 9, 3, 4, 7],
        ['Kyle', 13, 7, 8, 3, 5, 6], ['Maya', 17, 9, 10, 2, 5, 5], ['Tariq', 12, 8, 9, 4, 6, 5], ['Sasha', 18, 7, 10, 3, 6, 4],
        ['Omar', 15, 9, 8, 4, 5, 6], ['Priya', 14, 8, 10, 2, 4, 7], ['Jaden', 16, 6, 9, 4, 6, 5], ['Elena', 19, 8, 10, 3, 5, 4],
        ['Aidan', 12, 5, 6, 2, 4, 3], ['Brianna', 13, 7, 7, 3, 5, 6], ['Carlos', 14, 9, 8, 4, 6, 9],
        ['Dahlia', 15, 11, 9, 5, 7, 4], ['Ethan', 16, 6, 10, 2, 8, 7], ['Farah', 17, 8, 9, 3, 4, 10],
        ['Gavin', 18, 10, 10, 4, 5, 5], ['Hannah', 19, 5, 11, 5, 6, 8], ['Isaac', 20, 7, 12, 2, 7, 3],
        ['Jasmine', 21, 9, 13, 3, 8, 6], ['Kofi', 22, 11, 11, 4, 4, 9], ['Leila', 12, 6, 7, 5, 5, 4],
        ['Mateo', 13, 8, 8, 2, 6, 7], ['Nadia', 14, 10, 9, 3, 7, 10], ['Owen', 15, 5, 10, 4, 8, 5],
        ['Paige', 16, 7, 8, 5, 4, 8], ['Quincy', 17, 9, 9, 2, 5, 3], ['Rhea', 18, 11, 10, 3, 6, 6],
        ['Shamar', 19, 6, 11, 4, 7, 9], ['Tessa', 20, 8, 12, 5, 8, 4], ['Umar', 21, 10, 11, 2, 4, 7],
        ['Valerie', 22, 5, 12, 3, 5, 10], ['Wesley', 12, 7, 7, 4, 6, 5], ['Xena', 13, 9, 8, 5, 7, 8],
        ['Yusuf', 14, 11, 9, 2, 8, 3], ['Zuri', 15, 6, 8, 3, 4, 6], ['Andre', 16, 8, 9, 4, 5, 9],
        ['Bianca', 17, 10, 10, 5, 6, 4], ['Cristian', 18, 5, 11, 2, 7, 7], ['Dina', 19, 7, 12, 3, 8, 10],
        ['Elias', 20, 9, 10, 4, 4, 5], ['Fiona', 21, 11, 11, 5, 5, 8], ['Garth', 22, 6, 12, 2, 6, 3],
        ['Haley', 12, 8, 8, 3, 7, 6], ['Imran', 13, 10, 9, 4, 8, 9], ['Jada', 14, 5, 7, 5, 4, 4],
        ['Kevon', 15, 7, 8, 2, 5, 7], ['Lana', 16, 9, 9, 3, 6, 10], ['Malik', 17, 11, 10, 4, 7, 5],
        ['Naomi', 18, 6, 11, 5, 8, 8], ['Orville', 19, 8, 10, 2, 4, 3], ['Petal', 20, 10, 11, 3, 5, 6],
        ['Rohan', 21, 5, 12, 4, 6, 9], ['Simone', 22, 7, 13, 5, 7, 4], ['Tyrell', 12, 9, 8, 2, 8, 7],
      ],
      render([name, top, vert, slant, shortV, botA, laps]) {
        const known = top + 2 * vert + 2 * slant + 2 * shortV;
        const perim = known + botA;
        const dist = perim * laps;
        const svg = `<svg viewBox="0 0 210 175" width="198" height="165" aria-label="Symmetrical lawn">
          <polygon points="52,24 158,24 158,72 122,120 122,146 88,146 88,120 52,72" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="105" y="17" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${top} m</text>
          <text x="45" y="52" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${vert} m</text>
          <text x="64" y="106" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slant} m</text>
          <text x="129" y="138" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${shortV} m</text>
          <text x="105" y="165" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} walked around the symmetrical lawn shown in the diagram below. The lawn has a perimeter of ${perim} m.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:4px;">(a) Calculate the length of the side marked A. <i>(2 marks)</i></p>
            <p class="q-text">(b) How many times did ${name} walk around the lawn if ${name} walked a TOTAL distance of ${dist} m? <i>(1 mark)</i></p>`,
          answer: { a: botA, b: laps },
          solutionHtml: `<b>(a) ${botA} m</b> — By symmetry, the known sides sum to ${top} + 2(${vert}) + 2(${slant}) + 2(${shortV}) = ${known} m. Side A = ${perim} &minus; ${known} = <b>${botA} m</b>.<br><b>(b) ${laps} times</b> — ${dist} &divide; ${perim} = <b>${laps} times</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Second child', unit: 'kg' },
        { key: 'b', label: '(b) Total mass', unit: 'kg' },
      ],
      syllabusObj: [87, 168],
      variants: [
        ['Ishwar', 'Tyrece', 'Jamie', 36.4, 14, 3, 4, 3.7], ['Amina', 'Brianna', 'Chloe', 32.5, 11, 1, 4, 2.5],
        ['Devon', 'Elias', 'Farid', 40.2, 12, 1, 2, 4.4], ['Gina', 'Hannah', 'Isha', 28.6, 10, 3, 4, 3.1],
        ['Joel', 'Kevin', 'Liam', 34.8, 13, 1, 5, 2.6], ['Maya', 'Nadia', 'Olivia', 31.4, 15, 1, 4, 4.2],
        ['Paul', 'Quincy', 'Raj', 38.5, 11, 3, 4, 5.2], ['Sasha', 'Tia', 'Uma', 29.2, 12, 2, 5, 3.8],
        ['Victor', 'Wayne', 'Xavier', 42.6, 9, 1, 2, 4.5], ['Yara', 'Zoe', 'Amy', 33.8, 14, 1, 4, 3.3],
        ['Ben', 'Caleb', 'Dante', 37.5, 10, 3, 5, 2.9], ['Elena', 'Fiona', 'Grace', 30.4, 13, 3, 4, 4.6],
        ['Hakeem', 'Ivan', 'Jaden', 35.6, 12, 1, 4, 3.4], ['Kyla', 'Leah', 'Mia', 34.2, 11, 1, 2, 2.8],
        ['Noah', 'Omar', 'Peter', 39.4, 13, 2, 5, 5.1], ['Ria', 'Sara', 'Tara', 31.8, 12, 3, 4, 3.5],
        ['Aidan', 'Blake', 'Caleb', 26.2, 8, 1, 2, 2.1], ['Dahlia', 'Elena', 'Farah', 27.5, 9, 1, 4, 2.8],
        ['Gavin', 'Hector', 'Isaac', 28.8, 10, 3, 4, 3.5], ['Jada', 'Kara', 'Lana', 30.1, 11, 1, 5, 4.2],
        ['Malik', 'Nolan', 'Owen', 31.4, 12, 2, 5, 4.9], ['Paige', 'Quinn', 'Rhea', 32.7, 13, 3, 5, 5.6],
        ['Shamar', 'Trevor', 'Umar', 34, 14, 4, 5, 6.3], ['Valerie', 'Wendy', 'Xena', 35.3, 15, 1, 2, 7],
        ['Yusuf', 'Zane', 'Amir', 36.6, 16, 1, 4, 2.3], ['Bianca', 'Cora', 'Dina', 37.9, 8, 3, 4, 3],
        ['Eli', 'Finn', 'Garth', 39.2, 9, 1, 5, 3.7], ['Haley', 'Imani', 'Jocelyn', 40.5, 10, 2, 5, 4.4],
        ['Kevon', 'Lucas', 'Mateo', 41.8, 11, 3, 5, 5.1], ['Naomi', 'Orla', 'Petal', 43.1, 12, 4, 5, 5.8],
        ['Quinton', 'Rohan', 'Sean', 44.4, 13, 1, 2, 6.5],
        ['Simone', 'Toby', 'Verna', 26.7, 14, 1, 4, 7.2], ['Wesley', 'Xavier', 'Yara', 28, 15, 3, 4, 2.5],
        ['Zuri', 'Andre', 'Brandon', 29.3, 16, 1, 5, 3.2],
        ['Celeste', 'Denise', 'Estelle', 30.6, 8, 2, 5, 3.9],
        ['Fabian', 'Greg', 'Howard', 31.9, 9, 3, 5, 4.6],
        ['Indira', 'Jasmine', 'Keisha', 33.2, 10, 4, 5, 5.3],
        ['Lorenzo', 'Miles', 'Neville', 34.5, 11, 1, 2, 6],
        ['Octavia', 'Priya', 'Raquel', 35.8, 12, 1, 4, 6.7],
        ['Sheldon', 'Tyrell', 'Victor', 37.1, 13, 3, 4, 7.4],
        ['Whitney', 'Yolanda', 'Zachary', 38.4, 14, 1, 5, 2.7],
        ['Aaliyah', 'Bella', 'Candice', 39.7, 15, 2, 5, 3.4],
        ['Darian', 'Evan', 'Frank', 41, 16, 3, 5, 4.1], ['Giselle', 'Hope', 'Iris', 42.3, 8, 4, 5, 4.8],
        ['Jermaine', 'Kofi', 'Leland', 43.6, 9, 1, 2, 5.5],
        ['Melinda', 'Nora', 'Opal', 44.9, 10, 1, 4, 6.2],
        ['Patrick', 'Ravi', 'Stephon', 27.2, 11, 3, 4, 6.9],
        ['Tamara', 'Uma', 'Vanessa', 28.5, 12, 1, 5, 2.2],
        ['Winston', 'Adam', 'Brad', 29.8, 13, 2, 5, 2.9], ['Chloe', 'Dana', 'Ella', 31.1, 14, 3, 5, 3.6],
        ['Faye', 'Grace', 'Hannah', 32.4, 15, 4, 5, 4.3], ['Ivan', 'Jack', 'Karl', 33.7, 16, 1, 2, 5],
        ['Leila', 'Mona', 'Nadia', 35, 8, 1, 4, 5.7], ['Omar', 'Pete', 'Rosa', 36.3, 9, 3, 4, 6.4],
        ['Seth', 'Tara', 'Vera', 37.6, 10, 1, 5, 7.1], ['Wade', 'Zack', 'Asha', 38.9, 11, 2, 5, 2.4],
        ['Carl', 'Drew', 'Gina', 40.2, 12, 3, 5, 3.1], ['Hugo', 'Ines', 'Jude', 41.5, 13, 4, 5, 3.8],
        ['Kyla', 'Liam', 'Maya', 42.8, 14, 1, 2, 4.5], ['Noah', 'Sonia', 'Will', 44.1, 15, 1, 4, 5.2],
        ['Braxton', 'Desmond', 'Julian', 26.4, 16, 3, 4, 5.9],
      ],
      render([n1, n2, n3, m1, mw, mn, md, less], S) {
        const moreDec = mw + mn / md;
        const m2 = Number((m1 + moreDec).toFixed(2));
        const m3 = Number((m2 - less).toFixed(2));
        const tot = Number((m1 + m2 + m3).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} has a mass of ${m1} kg.</p>
            <p class="q-text">${n2}&rsquo;s mass is ${S.mixed(mw, mn, md)} kg MORE than ${n1}&rsquo;s.</p>
            <p class="q-text">${n3}&rsquo;s mass is ${less} kg LESS than ${n2}&rsquo;s.</p>
            <p class="q-text">(a) What is ${n2}&rsquo;s mass? <i>(1 mark)</i></p>
            <p class="q-text">(b) What is the TOTAL mass of the <b>three</b> children? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: m2, b: tot },
          solutionHtml: `<b>(a) ${m2} kg</b> — ${mw} ${mn}/${md} = ${moreDec}. ${n2}&rsquo;s mass = ${m1} + ${moreDec} = <b>${m2} kg</b>.<br><b>(b) ${tot} kg</b> — ${n3}&rsquo;s mass = ${m2} &minus; ${less} = ${m3} kg. Total = ${m1} + ${m2} + ${m3} = <b>${tot} kg</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'faces', label: 'Number of Faces' },
        { key: 'verts', label: 'Number of Vertices' },
      ],
      syllabusObj: [102, 104],
      variants: [
        ['a shoebox without a cover', 'open_cuboid', 12, 5, 8],
        ['a closed cube', 'cube', 12, 6, 8],
        ['a closed shoebox (cuboid)', 'cuboid', 12, 6, 8],
        ['a cube without a lid', 'open_cube', 12, 5, 8],
        ['a closed triangular prism', 'tri_prism', 9, 5, 6],
        ['a square-based pyramid', 'sq_pyr', 8, 5, 5],
        ['a triangular-based pyramid', 'tri_pyr', 6, 4, 4],
        ['a closed pentagonal prism', 'pent_prism', 15, 7, 10],
        ['a closed hexagonal prism', 'hex_prism', 18, 8, 12],
        ['a pentagonal-based pyramid', 'pent_pyr', 10, 6, 6],
        ['a hexagonal-based pyramid', 'hex_pyr', 12, 7, 7],
        ['a rectangular-based pyramid', 'rect_pyr', 8, 5, 5],
        ['a cuboid open at both top and bottom', 'tube_cuboid', 12, 4, 8],
        ['a triangular prism without one triangular end', 'open_tri_prism', 9, 4, 6],
        ['a square-based pyramid without its base', 'open_sq_pyr', 8, 4, 5],
        ['a closed octagonal prism', 'oct_prism', 24, 10, 16],
        ['a closed heptagonal prism', 'p_hept_c', 21, 9, 14, ['prism', 7, 'closed']],
        ['a closed nonagonal prism', 'p_non_c', 27, 11, 18, ['prism', 9, 'closed']],
        ['a closed decagonal prism', 'p_dec_c', 30, 12, 20, ['prism', 10, 'closed']],
        ['a closed dodecagonal prism', 'p_dodec_c', 36, 14, 24, ['prism', 12, 'closed']],
        ['a pentagonal prism without its top face', 'p_pent_ot', 15, 6, 10, ['prism', 5, 'open_top']],
        ['a hexagonal prism without its top lid', 'p_hex_ot', 18, 7, 12, ['prism', 6, 'open_top']],
        ['a heptagonal prism without its top face', 'p_hept_ot', 21, 8, 14, ['prism', 7, 'open_top']],
        ['an octagonal prism without its top lid', 'p_oct_ot', 24, 9, 16, ['prism', 8, 'open_top']],
        ['a nonagonal prism without its top face', 'p_non_ot', 27, 10, 18, ['prism', 9, 'open_top']],
        ['a decagonal prism without its top lid', 'p_dec_ot', 30, 11, 20, ['prism', 10, 'open_top']],
        ['a dodecagonal prism without its top lid', 'p_dodec_ot', 36, 13, 24, ['prism', 12, 'open_top']],
        ['a triangular prism open at both ends', 'p_tri_ob', 9, 3, 6, ['prism', 3, 'open_both']],
        ['a hollow cube open at both top and bottom', 'p_sq_ob', 12, 4, 8, ['prism', 4, 'open_both']],
        ['a pentagonal prism open at both ends', 'p_pent_ob', 15, 5, 10, ['prism', 5, 'open_both']],
        ['a hexagonal prism open at both ends', 'p_hex_ob', 18, 6, 12, ['prism', 6, 'open_both']],
        ['a heptagonal prism open at both ends', 'p_hept_ob', 21, 7, 14, ['prism', 7, 'open_both']],
        ['an octagonal prism open at both ends', 'p_oct_ob', 24, 8, 16, ['prism', 8, 'open_both']],
        ['a decagonal prism open at both ends', 'p_dec_ob', 30, 10, 20, ['prism', 10, 'open_both']],
        ['a closed heptagonal-based pyramid', 'pyr_hept_c', 14, 8, 8, ['pyramid', 7, 'closed']],
        ['a closed octagonal-based pyramid', 'pyr_oct_c', 16, 9, 9, ['pyramid', 8, 'closed']],
        ['a closed nonagonal-based pyramid', 'pyr_non_c', 18, 10, 10, ['pyramid', 9, 'closed']],
        ['a closed decagonal-based pyramid', 'pyr_dec_c', 20, 11, 11, ['pyramid', 10, 'closed']],
        ['a triangular-based pyramid without its base', 'pyr_tri_ob', 6, 3, 4, ['pyramid', 3, 'open_base']],
        ['a pentagonal-based pyramid without its base', 'pyr_pent_ob', 10, 5, 6, ['pyramid', 5, 'open_base']],
        ['a hexagonal-based pyramid without its base', 'pyr_hex_ob', 12, 6, 7, ['pyramid', 6, 'open_base']],
        ['a heptagonal-based pyramid without its base', 'pyr_hept_ob', 14, 7, 8, ['pyramid', 7, 'open_base']],
        ['an octagonal-based pyramid without its base', 'pyr_oct_ob', 16, 8, 9, ['pyramid', 8, 'open_base']],
        ['a closed triangular frustum', 'fr_tri_c', 9, 5, 6, ['frustum', 3, 'closed']],
        ['a closed square frustum (pedestal)', 'fr_sq_c', 12, 6, 8, ['frustum', 4, 'closed']],
        ['a square frustum open at the top (planter)', 'fr_sq_ot', 12, 5, 8, ['frustum', 4, 'open_top']],
        ['a square lampshade (frustum open top and bottom)', 'fr_sq_ob', 12, 4, 8, ['frustum', 4, 'open_both']],
        ['a closed pentagonal frustum', 'fr_pent_c', 15, 7, 10, ['frustum', 5, 'closed']],
        ['a pentagonal frustum open at the top', 'fr_pent_ot', 15, 6, 10, ['frustum', 5, 'open_top']],
        ['a closed hexagonal frustum', 'fr_hex_c', 18, 8, 12, ['frustum', 6, 'closed']],
        ['a hexagonal frustum open at the top', 'fr_hex_ot', 18, 7, 12, ['frustum', 6, 'open_top']],
        ['a hexagonal frustum open at top and bottom', 'fr_hex_ob', 18, 6, 12, ['frustum', 6, 'open_both']],
        ['a triangular bipyramid', 'bp_tri', 9, 6, 5, ['bipyramid', 3]],
        ['a regular octahedron (square bipyramid)', 'bp_sq', 12, 8, 6, ['bipyramid', 4]],
        ['a pentagonal bipyramid', 'bp_pent', 15, 10, 7, ['bipyramid', 5]],
        ['a hexagonal bipyramid', 'bp_hex', 18, 12, 8, ['bipyramid', 6]],
        ['a triangular prism topped with a triangular pyramid', 'ep_tri', 12, 7, 7, ['elong_pyr', 3]],
        ['a tower made of a cuboid topped with a square pyramid', 'ep_sq', 16, 9, 9, ['elong_pyr', 4]],
        ['a pentagonal prism topped with a pentagonal pyramid', 'ep_pent', 20, 11, 11, ['elong_pyr', 5]],
        ['a square antiprism', 'ap_sq', 16, 10, 8, ['antiprism', 4]],
        ['a pentagonal antiprism', 'ap_pent', 20, 12, 10, ['antiprism', 5]],
      ],
      render([desc, kind, edges, faces, verts, spec]) {
        const svgs = {
          open_cuboid: '<svg viewBox="0 0 180 100" width="168" height="94"><polygon points="24,18 124,18 156,36 56,36" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/><rect x="56" y="36" width="100" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="24,18 56,36 56,82 24,64" fill="#f8fafc" stroke="#111" stroke-width="1.4"/><line x1="24" y1="64" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="18" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="64" x2="156" y2="82" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          cuboid: '<svg viewBox="0 0 180 100" width="168" height="94"><polygon points="24,18 124,18 156,36 56,36" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="56" y="36" width="100" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="24,18 56,36 56,82 24,64" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="24" y1="64" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="18" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="64" x2="156" y2="82" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          cube: '<svg viewBox="0 0 140 110" width="132" height="104"><polygon points="36,16 96,16 116,34 56,34" fill="#fff" stroke="#111" stroke-width="1.4"/><rect x="56" y="34" width="60" height="60" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="36,16 56,34 56,94 36,76" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="36" y1="76" x2="96" y2="76" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="96" y1="16" x2="96" y2="76" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="96" y1="76" x2="116" y2="94" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          open_cube: '<svg viewBox="0 0 140 110" width="132" height="104"><polygon points="36,16 96,16 116,34 56,34" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/><rect x="56" y="34" width="60" height="60" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="36,16 56,34 56,94 36,76" fill="#f8fafc" stroke="#111" stroke-width="1.4"/><line x1="36" y1="76" x2="96" y2="76" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="96" y1="16" x2="96" y2="76" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          tube_cuboid: '<svg viewBox="0 0 180 100" width="168" height="94"><polygon points="24,18 124,18 156,36 56,36" fill="#d1d5db" stroke="#111" stroke-width="1.3"/><rect x="56" y="36" width="100" height="46" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="24,18 56,36 56,82 24,64" fill="#f8fafc" stroke="#111" stroke-width="1.4"/><line x1="24" y1="64" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="18" x2="124" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="124" y1="64" x2="156" y2="82" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          tri_prism: '<svg viewBox="0 0 170 100" width="160" height="94"><polygon points="24,82 74,82 49,28" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><polygon points="49,28 129,16 154,70 74,82" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="24" y1="82" x2="104" y2="70" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="104" y1="70" x2="154" y2="70" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="104" y1="70" x2="129" y2="16" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          open_tri_prism: '<svg viewBox="0 0 170 100" width="160" height="94"><polygon points="24,82 74,82 49,28" fill="#d1d5db" stroke="#111" stroke-width="1.4"/><polygon points="49,28 129,16 154,70 74,82" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="24" y1="82" x2="104" y2="70" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="104" y1="70" x2="154" y2="70" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="104" y1="70" x2="129" y2="16" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          sq_pyr: '<svg viewBox="0 0 150 110" width="142" height="104"><polygon points="24,88 100,88 75,14" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="100,88 130,66 75,14" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="24" y1="88" x2="54" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="54" y1="66" x2="130" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="54" y1="66" x2="75" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          rect_pyr: '<svg viewBox="0 0 170 110" width="160" height="104"><polygon points="20,88 116,88 85,14" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="116,88 148,66 85,14" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="20" y1="88" x2="52" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="52" y1="66" x2="148" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="52" y1="66" x2="85" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          open_sq_pyr: '<svg viewBox="0 0 150 110" width="142" height="104"><polygon points="24,88 100,88 130,66 54,66" fill="#d1d5db" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><polygon points="24,88 100,88 75,14" fill="none" stroke="#111" stroke-width="1.4"/><polygon points="100,88 130,66 75,14" fill="none" stroke="#111" stroke-width="1.4"/><line x1="54" y1="66" x2="75" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          tri_pyr: '<svg viewBox="0 0 140 108" width="132" height="102"><polygon points="24,86 112,86 68,14" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="112,86 90,62 68,14" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="24" y1="86" x2="90" y2="62" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          pent_prism: '<svg viewBox="0 0 160 112" width="152" height="106"><polygon points="56,12 104,12 122,28 80,40 38,28" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="38,28 80,40 80,96 38,84" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><polygon points="80,40 122,28 122,84 80,96" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="56" y1="12" x2="56" y2="68" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="104" y1="12" x2="104" y2="68" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="56" y1="68" x2="104" y2="68" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          hex_prism: '<svg viewBox="0 0 160 112" width="152" height="106"><polygon points="54,12 106,12 126,26 106,40 54,40 34,26" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="34,26 54,40 54,96 34,82" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><rect x="54" y="40" width="52" height="56" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="106,40 126,26 126,82 106,96" fill="#f8fafc" stroke="#111" stroke-width="1.4"/></svg>',
          pent_pyr: '<svg viewBox="0 0 150 110" width="142" height="104"><polygon points="30,80 60,94 102,94 126,76 75,14" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="60" y1="94" x2="75" y2="14" stroke="#111" stroke-width="1.3"/><line x1="102" y1="94" x2="75" y2="14" stroke="#111" stroke-width="1.3"/><line x1="30" y1="80" x2="75" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="126" y1="76" x2="75" y2="66" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="75" y1="66" x2="75" y2="14" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          hex_pyr: '<svg viewBox="0 0 150 110" width="142" height="104"><polygon points="24,78 52,94 98,94 126,78 75,14" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="52" y1="94" x2="75" y2="14" stroke="#111" stroke-width="1.3"/><line x1="98" y1="94" x2="75" y2="14" stroke="#111" stroke-width="1.3"/><line x1="24" y1="78" x2="52" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="52" y1="64" x2="98" y2="64" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/><line x1="98" y1="64" x2="126" y2="78" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/></svg>',
          oct_prism: '<svg viewBox="0 0 160 112" width="152" height="106"><polygon points="60,12 100,12 122,20 122,32 100,40 60,40 38,32 38,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="38,32 60,40 60,96 38,88" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><rect x="60" y="40" width="40" height="56" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="100,40 122,32 122,88 100,96" fill="#f8fafc" stroke="#111" stroke-width="1.4"/></svg>',
        };
        let figSvg = svgs[kind];
        if (!figSvg && spec) {
          const [type, n, mode = 'closed'] = spec;
          const ring = (cy, rx, ry, rot = 0) => Array.from({ length: n }, (_, i) => {
            const a = (i * 2 * Math.PI) / n + rot;
            return [80 + rx * Math.cos(a), cy + ry * Math.sin(a), Math.sin(a)];
          });
          const pStr = (arr) => arr.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          const seg = (a, b, dash = false) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#111" stroke-width="${dash ? 0.95 : 1.35}" ${dash ? 'stroke-dasharray="4,3"' : ''}/>`;
          let els = '';
          if (type === 'prism' || type === 'frustum') {
            const rxT = type === 'frustum' ? 28 : 44, ryT = type === 'frustum' ? 9 : 13;
            const rxB = type === 'frustum' ? 50 : 44, ryB = type === 'frustum' ? 15 : 13;
            const top = ring(24, rxT, ryT, Math.PI / n), bot = ring(88, rxB, ryB, Math.PI / n);
            const openFill = mode === 'open_both' ? '#d1d5db' : mode === 'open_top' ? '#e5e7eb' : '#fff';
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (bot[i][2] >= -0.05 || bot[j][2] >= -0.05) {
                els += `<polygon points="${pStr([top[i], top[j], bot[j], bot[i]])}" fill="${i % 2 === 0 ? '#fff' : '#f3f4f6'}" stroke="#111" stroke-width="1.3"/>`;
              }
            }
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (bot[i][2] < 0) els += seg(top[i], bot[i], true);
              if (bot[i][2] < 0 || bot[j][2] < 0) els += seg(bot[i], bot[j], true);
            }
            els += `<polygon points="${pStr(top)}" fill="${openFill}" stroke="#111" stroke-width="1.4"/>`;
          } else if (type === 'pyramid') {
            const base = ring(84, 48, 15, Math.PI / n), apex = [80, 14];
            if (mode === 'open_base') els += `<polygon points="${pStr(base)}" fill="#d1d5db" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (base[i][2] >= -0.05 || base[j][2] >= -0.05) {
                els += `<polygon points="${pStr([base[i], base[j], apex])}" fill="${mode === 'open_base' ? 'none' : (i % 2 === 0 ? '#fff' : '#f3f4f6')}" stroke="#111" stroke-width="1.35"/>`;
              }
            }
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (base[i][2] < 0) els += seg(base[i], apex, true);
              if (base[i][2] < 0 || base[j][2] < 0) els += seg(base[i], base[j], true);
            }
          } else if (type === 'bipyramid') {
            const eq = ring(56, 48, 14, Math.PI / n), topA = [80, 10], botA = [80, 102];
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (eq[i][2] >= -0.05 || eq[j][2] >= -0.05) {
                els += `<polygon points="${pStr([eq[i], eq[j], topA])}" fill="${i % 2 === 0 ? '#fff' : '#f3f4f6'}" stroke="#111" stroke-width="1.3"/>`;
                els += `<polygon points="${pStr([eq[i], eq[j], botA])}" fill="${i % 2 === 0 ? '#f8fafc' : '#e5e7eb'}" stroke="#111" stroke-width="1.3"/>`;
              }
            }
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (eq[i][2] < 0) { els += seg(eq[i], topA, true); els += seg(eq[i], botA, true); }
              if (eq[i][2] < 0 || eq[j][2] < 0) els += seg(eq[i], eq[j], true);
            }
          } else if (type === 'elong_pyr') {
            const top = ring(46, 44, 12, Math.PI / n), bot = ring(92, 44, 12, Math.PI / n), apex = [80, 10];
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (bot[i][2] >= -0.05 || bot[j][2] >= -0.05) {
                els += `<polygon points="${pStr([top[i], top[j], bot[j], bot[i]])}" fill="${i % 2 === 0 ? '#fff' : '#f3f4f6'}" stroke="#111" stroke-width="1.3"/>`;
                els += `<polygon points="${pStr([top[i], top[j], apex])}" fill="${i % 2 === 0 ? '#f8fafc' : '#e5e7eb'}" stroke="#111" stroke-width="1.3"/>`;
              }
            }
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (bot[i][2] < 0) { els += seg(top[i], bot[i], true); els += seg(top[i], apex, true); }
              if (bot[i][2] < 0 || bot[j][2] < 0) els += seg(bot[i], bot[j], true);
            }
          } else if (type === 'antiprism') {
            const top = ring(26, 44, 13, 0), bot = ring(88, 44, 13, Math.PI / n);
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (top[i][2] >= -0.1 || bot[i][2] >= -0.1) els += `<polygon points="${pStr([top[i], bot[i], top[j]])}" fill="#f3f4f6" stroke="#111" stroke-width="1.25"/>`;
              if (bot[i][2] >= -0.1 || bot[j][2] >= -0.1) els += `<polygon points="${pStr([bot[i], bot[j], top[j]])}" fill="#fff" stroke="#111" stroke-width="1.25"/>`;
            }
            for (let i = 0; i < n; i++) {
              const j = (i + 1) % n;
              if (bot[i][2] < 0 || bot[j][2] < 0) els += seg(bot[i], bot[j], true);
            }
            els += `<polygon points="${pStr(top)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          figSvg = `<svg viewBox="0 0 160 112" width="152" height="106" aria-label="${desc}">${els}</svg>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows ${desc}.</p>`,
          diagramHtml: `${figSvg}
            <p class="q-text" style="margin-top:6px;">Use the information above to complete the following table.</p>
            <table class="exam-table" style="width:76%;">
              <tr><th>Number of<br>Edges</th><th>Number of<br>Faces</th><th>Number of<br>Vertices</th></tr>
              <tr><td><b>${edges}</b></td><td>?</td><td>?</td></tr>
            </table>`,
          answer: { faces, verts },
          solutionHtml: `<b>Answer: Faces = ${faces}, Vertices = ${verts}</b> — ${desc.charAt(0).toUpperCase() + desc.slice(1)} has ${edges} edges, <b>${faces} faces</b>, and <b>${verts} vertices</b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Missing triangle # to shade (1–8)' },
        { key: 'b', label: '(b) Single movement' },
      ],
      syllabusObj: [119, 120],
      variants: [
        [[1,2,4,7,8], 5, 'slide'], [[1,2,5,7,8], 4, 'slide'], [[1,4,5,7,8], 2, 'slide'], [[1,2,4,5,8], 7, 'slide'],
        [[1,2,4,5,7], 8, 'slide'], [[1,3,7], 5, 'slide'], [[1,5,7], 3, 'slide'], [[1,3,5], 7, 'slide'],
        [[2,6,8], 4, 'slide'], [[2,4,8], 6, 'slide'], [[2,3,6,8], 5, 'slide'], [[2,3,5,8], 6, 'slide'],
        [[2,5,6,8], 3, 'slide'], [[1,2,3,5,7], 6, 'slide'], [[1,3,5,6,7], 2, 'slide'], [[2,3,4,6,8], 7, 'slide'],
        [[2, 4, 5, 7, 8], 1, 'slide'], [[3, 5, 6, 8], 2, 'slide'], [[2, 3, 5, 6], 8, 'slide'],
        [[3, 4, 6, 7], 1, 'slide'], [[1, 4, 6, 7], 3, 'slide'], [[1, 3, 6, 7], 4, 'slide'],
        [[1, 3, 4, 7], 6, 'slide'], [[1, 3, 4, 6], 7, 'slide'], [[1, 7], 4, 'slide'],
        [[2, 8], 5, 'slide'], [[3, 5, 7], 1, 'slide'], [[4, 6, 8], 2, 'slide'], [[2, 4, 6], 8, 'slide'],
        [[1, 2, 4, 7, 8], 5, 'slide', 'inv_tri'], [[1, 2, 5, 7, 8], 4, 'slide', 'inv_tri'],
        [[1, 3, 7], 5, 'slide', 'inv_tri'], [[2, 6, 8], 4, 'slide', 'inv_tri'],
        [[1, 2, 4, 5, 8], 7, 'slide', 'r_tri'], [[2, 3, 6, 8], 5, 'slide', 'r_tri'],
        [[1, 5, 7], 3, 'slide', 'r_tri'], [[1, 2, 3, 5, 7], 6, 'slide', 'l_tri'],
        [[2, 3, 4, 6, 8], 7, 'slide', 'l_tri'], [[1, 4, 5, 7, 8], 2, 'slide', 'l_tri'],
        [[1, 2, 4, 5, 6, 7, 8], 3, 'flip', 'flip_h'], [[1, 2, 3, 5, 6, 7, 8], 4, 'flip', 'flip_h'],
        [[1, 2, 3, 4, 6, 7, 8], 5, 'flip', 'flip_h'], [[1, 2, 3, 4, 5, 7, 8], 6, 'flip', 'flip_h'],
        [[1, 2, 3, 4, 5, 6, 8], 7, 'flip', 'flip_h'], [[1, 3, 4, 5, 6, 7, 8], 2, 'flip', 'flip_h'],
        [[1, 2, 4, 5, 6, 7, 8], 3, 'flip', 'flip_v'], [[1, 2, 3, 5, 6, 7, 8], 4, 'flip', 'flip_v'],
        [[1, 2, 3, 4, 6, 7, 8], 5, 'flip', 'flip_v'], [[1, 2, 3, 4, 5, 7, 8], 6, 'flip', 'flip_v'],
        [[1, 2, 3, 4, 5, 6, 8], 7, 'flip', 'flip_v'], [[1, 2, 3, 4, 5, 7, 8], 6, 'turn', 'turn_90'],
        [[1, 2, 3, 4, 6, 7, 8], 5, 'turn', 'turn_90'], [[1, 2, 3, 4, 5, 6, 8], 7, 'turn', 'turn_90'],
        [[1, 2, 3, 4, 5, 6, 7], 8, 'turn', 'turn_90'], [[1, 2, 3, 5, 6, 7, 8], 4, 'turn', 'turn_90'],
        [[1, 2, 4, 5, 6, 7, 8], 3, 'turn', 'turn_90'], [[1, 2, 3, 4, 5, 7, 8], 6, 'turn', 'turn_90_ccw'],
        [[1, 2, 3, 4, 6, 7, 8], 5, 'turn', 'turn_90_ccw'],
        [[1, 2, 3, 4, 5, 6, 8], 7, 'turn', 'turn_90_ccw'],
        [[1, 2, 3, 4, 5, 6, 7], 8, 'turn', 'turn_90_ccw'],
        [[1, 2, 3, 5, 6, 7, 8], 4, 'turn', 'turn_90_ccw'],
      ],
      render([shownAll, missing, move, style]) {
        const shown = shownAll.filter((x) => x !== missing);
        const full = [...new Set([...shown, missing])].sort((a, b) => a - b);
        const w = 36, h = 44, ox = 8, oy = 12;
        const drawStrip = (filledSet) => {
          let bg = `<rect x="${ox}" y="${oy}" width="${8 * w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          let tris = '';
          for (let i = 0; i < 8; i++) {
            const x = ox + i * w;
            const sh = filledSet.has(i + 1);
            const fill = sh ? '#6b7280' : '#fff';
            if (!style) {
              tris += `<polygon points="${x},${oy + h} ${x + w / 2},${oy} ${x + w},${oy + h}" fill="${fill}" stroke="#111" stroke-width="1.15"/>`;
              tris += `<line x1="${x + w / 4}" y1="${oy + h / 2}" x2="${x + w * 0.75}" y2="${oy + h / 2}" stroke="#111" stroke-width="0.9"/>`;
              tris += `<line x1="${x + w / 4}" y1="${oy + h / 2}" x2="${x + w / 2}" y2="${oy + h}" stroke="#111" stroke-width="0.9"/>`;
              tris += `<line x1="${x + w * 0.75}" y1="${oy + h / 2}" x2="${x + w / 2}" y2="${oy + h}" stroke="#111" stroke-width="0.9"/>`;
            } else {
              tris += `<rect x="${x}" y="${oy}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.1"/>`;
              let pts = '';
              if (style === 'inv_tri') pts = `${x},${oy} ${x + w},${oy} ${x + w / 2},${oy + h}`;
              else if (style === 'r_tri') pts = `${x + 4},${oy + 5} ${x + 4},${oy + h - 5} ${x + w - 4},${oy + h - 5}`;
              else if (style === 'l_tri') pts = `${x + w - 4},${oy + 5} ${x + w - 4},${oy + h - 5} ${x + 4},${oy + h - 5}`;
              else if (style === 'flip_h') {
                pts = i % 2 === 0
                  ? `${x + 4},${oy + 5} ${x + 4},${oy + h - 5} ${x + w - 4},${oy + h - 5}`
                  : `${x + w - 4},${oy + 5} ${x + w - 4},${oy + h - 5} ${x + 4},${oy + h - 5}`;
              } else if (style === 'flip_v') {
                pts = i % 2 === 0
                  ? `${x + 3},${oy + h - 4} ${x + w / 2},${oy + 4} ${x + w - 3},${oy + h - 4}`
                  : `${x + 3},${oy + 4} ${x + w - 3},${oy + 4} ${x + w / 2},${oy + h - 4}`;
              } else if (style === 'turn_90' || style === 'turn_90_ccw') {
                const dirs = style === 'turn_90'
                  ? [
                      `${x + 4},${oy + h - 4} ${x + 4},${oy + 6} ${x + w - 4},${oy + h - 4}`,
                      `${x + 4},${oy + 4} ${x + w - 4},${oy + 4} ${x + 4},${oy + h - 6}`,
                      `${x + w - 4},${oy + 4} ${x + w - 4},${oy + h - 6} ${x + 4},${oy + 4}`,
                      `${x + w - 4},${oy + h - 4} ${x + 4},${oy + h - 4} ${x + w - 4},${oy + 6}`,
                    ]
                  : [
                      `${x + 4},${oy + h - 4} ${x + 4},${oy + 6} ${x + w - 4},${oy + h - 4}`,
                      `${x + w - 4},${oy + h - 4} ${x + 4},${oy + h - 4} ${x + w - 4},${oy + 6}`,
                      `${x + w - 4},${oy + 4} ${x + w - 4},${oy + h - 6} ${x + 4},${oy + 4}`,
                      `${x + 4},${oy + 4} ${x + w - 4},${oy + 4} ${x + 4},${oy + h - 6}`,
                    ];
                pts = dirs[i % 4];
              }
              if (sh) tris += `<polygon points="${pts}" fill="#6b7280" stroke="#111" stroke-width="1.15"/>`;
            }
            tris += `<text x="${x + w / 2}" y="${oy + h + 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" fill="#475569">${i + 1}</text>`;
          }
          if (!style) tris += `<line x1="${ox}" y1="${oy + h / 2}" x2="${ox + 8 * w}" y2="${oy + h / 2}" stroke="#111" stroke-width="1"/>`;
          return `<svg viewBox="0 0 ${ox * 2 + 8 * w} ${oy + h + 18}" width="310" height="76" aria-label="Tiled corridor pattern">${bg}${tris}</svg>`;
        };
        const shownSet = new Set(shown);
        const fullSet = new Set(full);
        const moveInfo = {
          slide: { lbl: 'Slide (or Translation)', desc: 'Each shaded triangular tile keeps the exact same orientation as it shifts along the corridor.', ans: ['slide', 'translation', 'a slide', 'a translation', 'sliding', 'translating'] },
          flip: { lbl: 'Flip (or Reflection)', desc: 'Each consecutive shaded triangle is a mirror reflection of the previous tile.', ans: ['flip', 'reflection', 'a flip', 'a reflection', 'flipping', 'reflecting'] },
          turn: { lbl: 'Turn (or Rotation)', desc: 'Each consecutive shaded triangle rotates by a quarter-turn (90 degrees) from tile to tile.', ans: ['turn', 'rotation', 'a turn', 'a rotation', 'turning', 'rotating', 'quarter turn', 'quarter-turn'] },
        }[move];
        const partAText = !style
          ? '(a) Shade in the tiles to complete the pattern (enter the upright triangle position number 1–8 that should be shaded).'
          : '(a) Shade in the missing tile to complete the pattern (enter the tile position number 1–8 that should be shaded).';
        return {
          promptHtml: `<p class="q-text">The tiled corridor below shows the pattern formed by a repeated movement.</p>`,
          diagramHtml: `${drawStrip(shownSet)}
            <p class="q-text" style="margin-top:6px;">${partAText} <i>(1 mark)</i></p>
            <p class="q-text">(b) What is the name of the single movement that is used to create the pattern? <i>(1 mark)</i></p>`,
          answer: { a: missing, b: moveInfo.ans },
          solutionHtml: `<b>(a) Position ${missing}</b> — Completing the repeating pattern fills tile <b>#${missing}</b>:${drawStrip(fullSet)}<b>(b) ${moveInfo.lbl}</b> — ${moveInfo.desc}`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle type' },
        { key: 'b', label: '(b) Right angles' },
        { key: 'c', label: '(c) Total quarter-turns' },
      ],
      syllabusObj: [126, 128],
      variants: [
        ['Pete', 45, 2, 3], ['Asha', 60, 1, 2], ['Liam', 45, 1, 2], ['Zara', 135, 1, 3],
        ['Devon', 120, 1, 3], ['Maya', 45, 2, 4], ['Tariq', 30, 2, 3], ['Chloe', 135, 2, 4],
        ['Kyle', 60, 2, 3], ['Nia', 120, 2, 4], ['Omar', 45, 1, 3], ['Priya', 30, 1, 2],
        ['Jaden', 150, 1, 3], ['Sasha', 60, 1, 3], ['Raj', 45, 3, 4], ['Elena', 135, 1, 4],
        ['Aidan', 35, 1, 2], ['Brianna', 50, 1, 2], ['Carlos', 55, 1, 2], ['Dahlia', 70, 1, 2],
        ['Ethan', 25, 1, 2], ['Farah', 30, 1, 3], ['Gavin', 40, 1, 3], ['Hannah', 50, 1, 3],
        ['Isaac', 70, 1, 3], ['Jasmine', 75, 1, 3], ['Kofi', 35, 2, 3], ['Leila', 40, 2, 3],
        ['Mateo', 50, 2, 3], ['Nadia', 55, 2, 3], ['Owen', 65, 2, 3], ['Paige', 30, 2, 4],
        ['Quincy', 40, 2, 4], ['Rhea', 55, 2, 4], ['Shamar', 60, 2, 4], ['Tessa', 75, 2, 4],
        ['Umar', 30, 3, 4], ['Valerie', 40, 3, 4], ['Wesley', 50, 3, 4], ['Xena', 60, 3, 4],
        ['Yusuf', 105, 1, 3], ['Zuri', 110, 1, 3], ['Andre', 115, 1, 3], ['Bianca', 125, 1, 3],
        ['Cristian', 130, 1, 3], ['Dina', 140, 1, 3], ['Elias', 145, 1, 3], ['Fiona', 105, 1, 4],
        ['Garth', 115, 1, 4], ['Haley', 125, 1, 4], ['Imran', 145, 1, 4], ['Jada', 150, 1, 4],
        ['Kevon', 110, 2, 4], ['Lana', 125, 2, 4], ['Malik', 130, 2, 4], ['Naomi', 140, 2, 4],
        ['Orville', 200, 1, 4], ['Petal', 210, 1, 4], ['Rohan', 220, 1, 4], ['Simone', 225, 1, 4],
        ['Tyrell', 240, 1, 4],
      ],
      render([name, aDeg, bRight, cQuarters]) {
        const typeA = aDeg < 90 ? 'Acute' : aDeg < 180 ? 'Obtuse' : 'Reflex';
        const bDeg = aDeg + bRight * 90;
        const cDeg = cQuarters * 90;
        const cx = 115, cy = 100, r = 68;
        const pt = (deg, rad = r) => {
          const radA = (deg - 90) * Math.PI / 180;
          return [cx + rad * Math.cos(radA), cy + rad * Math.sin(radA)];
        };
        const pN = pt(0), pA = pt(aDeg), pB = pt(bDeg), pC = pt(cDeg);
        const lA = pt(aDeg, r + 22), lB = pt(bDeg, r + 20), lC = pt(cDeg, r + 24);
        const arcEnd = pt(aDeg > 180 ? aDeg - 10 : Math.min(aDeg, 70), r + 14);
        const arcStart = pt(8, r + 14);
        const largeArc = aDeg > 188 ? 1 : 0;
        const svg = `<svg viewBox="0 0 245 198" width="235" height="190" aria-label="Circular field targets">
          <defs><marker id="c38" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${pN[0].toFixed(1)}" y2="${pN[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${pA[0].toFixed(1)}" y2="${pA[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
          <line x1="${cx}" y1="${cy}" x2="${pB[0].toFixed(1)}" y2="${pB[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
          <line x1="${cx}" y1="${cy}" x2="${pC[0].toFixed(1)}" y2="${pC[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <path d="M${arcStart[0].toFixed(1)} ${arcStart[1].toFixed(1)} A${r + 14} ${r + 14} 0 ${largeArc} 1 ${arcEnd[0].toFixed(1)} ${arcEnd[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#c38)"/>
          <line x1="${cx}" y1="${cy + 14}" x2="${cx}" y2="${cy - 14}" stroke="#111" stroke-width="2" marker-end="url(#c38)"/>
          <text x="${cx}" y="${cy - r - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">North</text>
          <text x="${lA[0].toFixed(1)}" y="${(lA[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target A</text>
          <text x="${lB[0].toFixed(1)}" y="${(lB[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target B</text>
          <text x="${lC[0].toFixed(1)}" y="${(lC[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target C</text>
        </svg>`;
        const optBox = `<div style="display:inline-flex;gap:26px;border:1.3px solid #111;padding:7px 22px;margin:4px 0 6px 20px;font-weight:700;"><span>Obtuse</span><span>Reflex</span><span>Acute</span></div>`;
        const typeDesc = typeA === 'Acute' ? 'less than 90&deg;' : typeA === 'Obtuse' ? 'between 90&deg; and 180&deg;' : 'greater than 180&deg; and less than 360&deg;';
        return {
          promptHtml: `<p class="q-text">${name} is standing, facing north, in the middle of a circular field.</p>`,
          diagramHtml: `${svg}
            <p class="q-text">(a) ${name} turns clockwise to face Target A. From the following list, choose the type of angle through which ${name} turns: <i>(1 mark)</i></p>${optBox}
            <p class="q-text">(b) From Target A, ${name} continues to turn clockwise to face Target B (turning through ${bRight * 90}&deg;). Through how many <b>right angles</b> does ${name} turn in this single movement? <i>(1 mark)</i></p>
            <p class="q-text">(c) ${name} continues to turn clockwise to face Target C (at ${cDeg === 360 ? 'North — a full turn' : cDeg === 270 ? 'West' : 'South'}). What is the TOTAL number of <b>quarter-turns</b> that ${name} makes? <i>(1 mark)</i></p>`,
          answer: { a: [typeA.toLowerCase(), `${typeA.toLowerCase()} angle`], b: bRight, c: cQuarters },
          solutionHtml: `<b>(a) ${typeA}</b> — ${aDeg}&deg; is ${typeDesc}, so it is ${typeA === 'Reflex' ? 'a' : 'an'} <b>${typeA}</b> angle.<br><b>(b) ${bRight}</b> — ${bRight * 90}&deg; &divide; 90&deg; = <b>${bRight}</b> right angle${bRight > 1 ? 's' : ''}.<br><b>(c) ${cQuarters}</b> — Total clockwise turn from North to Target C is ${cDeg}&deg; = <b>${cQuarters} quarter-turns</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Parallel line' },
        { key: 'b', label: '(b) Length', unit: 'cm' },
      ],
      syllabusObj: [112, 142],
      variants: [
        [12, 7, 10, ['A','B','C','D','E']], [14, 6, 11, ['P','Q','R','S','T']],
        [10, 8, 9, ['A','B','C','D','E']], [16, 5, 12, ['J','K','L','M','N']],
        [12, 9, 8, ['A','B','C','D','E']], [14, 8, 10, ['V','W','X','Y','Z']],
        [10, 6, 7, ['A','B','C','D','E']], [16, 7, 11, ['F','G','H','I','J']],
        [18, 6, 13, ['A','B','C','D','E']], [12, 5, 9, ['K','L','M','N','P']],
        [14, 7, 12, ['A','B','C','D','E']], [10, 9, 8, ['R','S','T','U','V']],
        [16, 8, 10, ['A','B','C','D','E']], [12, 6, 11, ['C','D','E','F','G']],
        [18, 5, 12, ['A','B','C','D','E']], [14, 9, 10, ['M','N','P','Q','R']],
        [8, 5, 6, ['A', 'B', 'C', 'D', 'E']], [8, 6, 7, ['P', 'Q', 'R', 'S', 'T']],
        [8, 7, 8, ['J', 'K', 'L', 'M', 'N']], [8, 8, 9, ['F', 'G', 'H', 'J', 'K']],
        [8, 9, 10, ['V', 'W', 'X', 'Y', 'Z']], [8, 10, 6, ['R', 'S', 'T', 'U', 'V']],
        [8, 11, 7, ['C', 'D', 'E', 'F', 'G']], [10, 5, 9, ['M', 'N', 'P', 'Q', 'R']],
        [10, 6, 10, ['H', 'J', 'K', 'L', 'M']], [10, 7, 11, ['B', 'C', 'D', 'E', 'F']],
        [10, 8, 7, ['K', 'L', 'M', 'N', 'P']], [10, 9, 8, ['D', 'E', 'F', 'G', 'H']],
        [10, 10, 9, ['A', 'B', 'C', 'D', 'E']], [10, 11, 10, ['P', 'Q', 'R', 'S', 'T']],
        [12, 5, 12, ['J', 'K', 'L', 'M', 'N']], [12, 6, 8, ['F', 'G', 'H', 'J', 'K']],
        [12, 7, 9, ['V', 'W', 'X', 'Y', 'Z']], [12, 8, 10, ['R', 'S', 'T', 'U', 'V']],
        [12, 9, 11, ['C', 'D', 'E', 'F', 'G']], [12, 10, 12, ['M', 'N', 'P', 'Q', 'R']],
        [12, 11, 8, ['H', 'J', 'K', 'L', 'M']], [14, 5, 10, ['B', 'C', 'D', 'E', 'F']],
        [14, 6, 11, ['K', 'L', 'M', 'N', 'P']], [14, 7, 12, ['D', 'E', 'F', 'G', 'H']],
        [14, 8, 13, ['A', 'B', 'C', 'D', 'E']], [14, 9, 9, ['P', 'Q', 'R', 'S', 'T']],
        [14, 10, 10, ['J', 'K', 'L', 'M', 'N']], [14, 11, 11, ['F', 'G', 'H', 'J', 'K']],
        [16, 5, 13, ['V', 'W', 'X', 'Y', 'Z']], [16, 6, 14, ['R', 'S', 'T', 'U', 'V']],
        [16, 7, 10, ['C', 'D', 'E', 'F', 'G']], [16, 8, 11, ['M', 'N', 'P', 'Q', 'R']],
        [16, 9, 12, ['H', 'J', 'K', 'L', 'M']], [16, 10, 13, ['B', 'C', 'D', 'E', 'F']],
        [16, 11, 14, ['K', 'L', 'M', 'N', 'P']], [18, 5, 11, ['D', 'E', 'F', 'G', 'H']],
        [18, 6, 12, ['A', 'B', 'C', 'D', 'E']], [18, 7, 13, ['P', 'Q', 'R', 'S', 'T']],
        [18, 8, 14, ['J', 'K', 'L', 'M', 'N']], [18, 9, 15, ['F', 'G', 'H', 'J', 'K']],
        [18, 10, 11, ['V', 'W', 'X', 'Y', 'Z']], [18, 11, 12, ['R', 'S', 'T', 'U', 'V']],
        [20, 5, 14, ['C', 'D', 'E', 'F', 'G']], [20, 6, 15, ['M', 'N', 'P', 'Q', 'R']],
        [20, 7, 16, ['H', 'J', 'K', 'L', 'M']],
      ],
      render([base, h, side, L]) {
        const [A, B, C, D, E] = L;
        const perim = base + 2 * h + 2 * side;
        const svg = `<svg viewBox="0 0 230 185" width="215" height="174" aria-label="Composite pentagon ${L.join('')}">
          <polygon points="44,86 114,22 184,86" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <rect x="44" y="86" width="140" height="72" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="114" y1="22" x2="114" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <rect x="114" y="76" width="10" height="10" fill="none" stroke="#111" stroke-width="1.1"/>
          <line x1="74" y1="49" x2="84" y2="59" stroke="#111" stroke-width="1.4"/>
          <line x1="154" y1="49" x2="144" y2="59" stroke="#111" stroke-width="1.4"/>
          <text x="114" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${B}</text>
          <text x="34" y="90" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${A}</text>
          <text x="194" y="90" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${C}</text>
          <text x="34" y="164" text-anchor="end" font-family="Times New Roman, serif" font-size="14" font-weight="700">${E}</text>
          <text x="194" y="164" text-anchor="start" font-family="Times New Roman, serif" font-size="14" font-weight="700">${D}</text>
          <text x="114" y="177" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${base} cm</text>
          <text x="195" y="126" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
        </svg>`;
        const ac1 = `${A}${C}`.toLowerCase(), ac2 = `${C}${A}`.toLowerCase();
        return {
          promptHtml: `<p class="q-text">The shape ${L.join('')} below is made up of an isosceles triangle and a rectangle. The perimeter of ${L.join('')} is ${perim} cm.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:4px;">(a) Which line is parallel to ${E}${D}? <i>(1 mark)</i></p>
            <p class="q-text">(b) What is the length of ${A}${B}? <i>(2 marks)</i></p>`,
          answer: { a: [ac1, ac2, `line ${ac1}`, `line ${ac2}`], b: side },
          solutionHtml: `<b>(a) ${A}${C}</b> — Opposite sides of rectangle ${A}${C}${D}${E} are parallel, so <b>${A}${C}</b> is parallel to ${E}${D}.<br><b>(b) ${side} cm</b> — Outer rectangle sides = ${h} + ${base} + ${h} = ${base + 2 * h} cm. Remaining for ${A}${B} + ${B}${C} = ${perim} &minus; ${base + 2 * h} = ${2 * side} cm. Since ${A}${B} = ${B}${C}, ${A}${B} = ${2 * side} &divide; 2 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Missing tally count' },
        { key: 'b', label: '(b) Snack' },
      ],
      syllabusObj: [179, 180],
      variants: [
        [24, 'Fruit', 7, 'Cake', 9, 'Jello', 8, 'LEAST'],
        [28, 'Fruit', 11, 'Cake', 9, 'Jello', 8, 'LEAST'],
        [30, 'Fruit', 9, 'Cake', 13, 'Jello', 8, 'LEAST'],
        [25, 'Fruit', 6, 'Cake', 10, 'Jello', 9, 'LEAST'],
        [27, 'Apples', 8, 'Cookies', 12, 'Yogurt', 7, 'LEAST'],
        [26, 'Fruit', 10, 'Cake', 7, 'Jello', 9, 'LEAST'],
        [32, 'Crackers', 11, 'Cake', 12, 'Fruit', 9, 'LEAST'],
        [29, 'Fruit', 12, 'Cake', 10, 'Jello', 7, 'MOST'],
        [24, 'Fruit', 6, 'Cake', 11, 'Jello', 7, 'MOST'],
        [28, 'Bananas', 9, 'Cupcakes', 12, 'Jello', 7, 'MOST'],
        [30, 'Fruit', 8, 'Cake', 10, 'Jello', 12, 'MOST'],
        [26, 'Fruit', 7, 'Cake', 11, 'Jello', 8, 'LEAST'],
        [31, 'Chips', 13, 'Cake', 8, 'Fruit', 10, 'LEAST'],
        [25, 'Fruit', 9, 'Cake', 6, 'Jello', 10, 'LEAST'],
        [29, 'Fruit', 8, 'Cake', 11, 'Jello', 10, 'LEAST'],
        [27, 'Fruit', 11, 'Cake', 7, 'Jello', 9, 'LEAST'],
        [21, 'Fruit', 5, 'Cake', 6, 'Jello', 10, 'LEAST'],
        [22, 'Apples', 5, 'Cookies', 6, 'Yogurt', 11, 'MOST'],
        [23, 'Crackers', 5, 'Cake', 6, 'Fruit', 12, 'LEAST'],
        [24, 'Bananas', 5, 'Cupcakes', 6, 'Jello', 13, 'MOST'],
        [25, 'Chips', 5, 'Popcorn', 6, 'Fruit', 14, 'LEAST'],
        [21, 'Mango', 5, 'Plum', 7, 'Grapes', 9, 'MOST'],
        [22, 'Muffins', 5, 'Biscuits', 7, 'Yogurt', 10, 'LEAST'],
        [23, 'Peanuts', 5, 'Crackers', 7, 'Apples', 11, 'MOST'],
        [24, 'Oranges', 5, 'Brownies', 7, 'Jello', 12, 'LEAST'],
        [25, 'Pretzels', 5, 'Cookies', 7, 'Bananas', 13, 'MOST'],
        [26, 'Pears', 5, 'Cupcakes', 7, 'Chips', 14, 'LEAST'],
        [22, 'Berries', 5, 'Cake', 8, 'Popcorn', 9, 'MOST'],
        [23, 'Fruit', 5, 'Cake', 8, 'Jello', 10, 'LEAST'],
        [24, 'Apples', 5, 'Cookies', 8, 'Yogurt', 11, 'MOST'],
        [25, 'Crackers', 5, 'Cake', 8, 'Fruit', 12, 'LEAST'],
        [26, 'Bananas', 5, 'Cupcakes', 8, 'Jello', 13, 'MOST'],
        [27, 'Chips', 5, 'Popcorn', 8, 'Fruit', 14, 'LEAST'],
        [21, 'Mango', 5, 'Plum', 9, 'Grapes', 7, 'MOST'],
        [22, 'Muffins', 5, 'Biscuits', 9, 'Yogurt', 8, 'LEAST'],
        [24, 'Peanuts', 5, 'Crackers', 9, 'Apples', 10, 'MOST'],
        [25, 'Oranges', 5, 'Brownies', 9, 'Jello', 11, 'LEAST'],
        [26, 'Pretzels', 5, 'Cookies', 9, 'Bananas', 12, 'MOST'],
        [27, 'Pears', 5, 'Cupcakes', 9, 'Chips', 13, 'LEAST'],
        [28, 'Berries', 5, 'Cake', 9, 'Popcorn', 14, 'MOST'],
        [21, 'Fruit', 5, 'Cake', 10, 'Jello', 6, 'LEAST'],
        [22, 'Apples', 5, 'Cookies', 10, 'Yogurt', 7, 'MOST'],
        [23, 'Crackers', 5, 'Cake', 10, 'Fruit', 8, 'LEAST'],
        [24, 'Bananas', 5, 'Cupcakes', 10, 'Jello', 9, 'MOST'],
        [26, 'Chips', 5, 'Popcorn', 10, 'Fruit', 11, 'LEAST'],
        [27, 'Mango', 5, 'Plum', 10, 'Grapes', 12, 'MOST'],
        [28, 'Muffins', 5, 'Biscuits', 10, 'Yogurt', 13, 'LEAST'],
        [29, 'Peanuts', 5, 'Crackers', 10, 'Apples', 14, 'MOST'],
        [22, 'Oranges', 5, 'Brownies', 11, 'Jello', 6, 'LEAST'],
        [23, 'Pretzels', 5, 'Cookies', 11, 'Bananas', 7, 'MOST'],
        [24, 'Pears', 5, 'Cupcakes', 11, 'Chips', 8, 'LEAST'],
        [25, 'Berries', 5, 'Cake', 11, 'Popcorn', 9, 'MOST'],
        [26, 'Fruit', 5, 'Cake', 11, 'Jello', 10, 'LEAST'],
        [28, 'Apples', 5, 'Cookies', 11, 'Yogurt', 12, 'MOST'],
        [29, 'Crackers', 5, 'Cake', 11, 'Fruit', 13, 'LEAST'],
        [30, 'Bananas', 5, 'Cupcakes', 11, 'Jello', 14, 'MOST'],
        [23, 'Chips', 5, 'Popcorn', 12, 'Fruit', 6, 'LEAST'],
        [24, 'Mango', 5, 'Plum', 12, 'Grapes', 7, 'MOST'],
        [25, 'Muffins', 5, 'Biscuits', 12, 'Yogurt', 8, 'LEAST'],
        [26, 'Peanuts', 5, 'Crackers', 12, 'Apples', 9, 'MOST'],
        [27, 'Oranges', 5, 'Brownies', 12, 'Jello', 10, 'LEAST'],
      ],
      render([tot, s1, c1, s2, c2, s3, c3, mode], S) {
        const items = [[s1, c1], [s2, c2], [s3, c3]];
        const best = mode === 'LEAST'
          ? items.reduce((a, b) => (b[1] < a[1] ? b : a))
          : items.reduce((a, b) => (b[1] > a[1] ? b : a));
        return {
          promptHtml: `<p class="q-text">The ${tot} students in a class were asked to name their favourite snack. They chose either ${s1.toLowerCase()}, ${s2.toLowerCase()} or ${s3.toLowerCase()}.</p>
            <p class="q-text">(a) Complete the table below to show the favourite snack choices for the ${tot} students (enter the number of students for <b>${s2}</b>). <i>(1 mark)</i></p>
            <p class="q-text" style="text-align:center;font-weight:700;margin-bottom:4px;">Favourite Snacks</p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Snacks</th><th>Tally</th></tr>
              <tr><td><b>${s1}</b></td><td>${S.tally(c1)}</td></tr>
              <tr><td><b>${s2}</b></td><td><i>(missing)</i></td></tr>
              <tr><td><b>${s3}</b></td><td>${S.tally(c3)}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(b) Which snack was chosen by the <b>${mode}</b> number of students? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: c2, b: best[0] },
          solutionHtml: `<b>(a) ${c2}</b> — ${s1} = ${c1}, ${s3} = ${c3}. ${s2} = ${tot} &minus; (${c1} + ${c3}) = <b>${c2}</b> (tally: ${S.tally(c2)}).<br><b>(b) ${best[0]}</b> — Comparing ${s1} (${c1}), ${s2} (${c2}), ${s3} (${c3}), the ${mode.toLowerCase()} chosen snack is <b>${best[0]}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46, 5 marks each) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Factory B (1 day)' },
        { key: 'b', label: '(b) More in given days' },
        { key: 'c', label: '(c) New daily target' },
      ],
      syllabusObj: [18, 95],
      variants: [
        ['video games', 1650, 123, 5, 10], ['toy cars', 1400, 115, 5, 10],
        ['tablets', 1800, 142, 4, 15], ['headphones', 1200, 96, 6, 20],
        ['board games', 1500, 134, 5, 10], ['watches', 2200, 165, 4, 10],
        ['video games', 1600, 128, 5, 25], ['calculators', 1300, 87, 6, 10],
        ['backpacks', 1900, 145, 5, 10], ['cameras', 1250, 112, 4, 20],
        ['speakers', 1750, 135, 5, 10], ['video games', 2400, 184, 5, 15],
        ['smart phones', 1550, 118, 6, 10], ['toys', 2100, 156, 4, 10],
        ['keyboards', 1450, 109, 5, 20], ['video games', 1850, 147, 5, 10],
        ['video games', 1100, 75, 2, 5], ['toy cars', 1100, 98, 3, 10], ['tablets', 1100, 121, 4, 15],
        ['headphones', 1100, 144, 5, 20], ['board games', 1100, 167, 6, 25],
        ['watches', 1100, 190, 7, 30], ['calculators', 1200, 213, 2, 5], ['backpacks', 1200, 236, 3, 10],
        ['cameras', 1200, 259, 4, 15], ['speakers', 1200, 282, 5, 20], ['smart phones', 1200, 90, 6, 25],
        ['keyboards', 1200, 113, 7, 30], ['bicycles', 1300, 136, 2, 5], ['laptops', 1300, 159, 3, 10],
        ['flashlights', 1300, 182, 4, 15], ['lunch boxes', 1300, 205, 5, 20],
        ['water bottles', 1300, 228, 6, 25], ['notebooks', 1300, 251, 7, 30],
        ['earbuds', 1400, 274, 2, 5], ['chargers', 1400, 82, 3, 10], ['drones', 1400, 105, 4, 15],
        ['puzzles', 1400, 128, 5, 20], ['sneakers', 1400, 151, 6, 25], ['helmets', 1400, 174, 7, 30],
        ['video games', 1500, 197, 2, 5], ['toy cars', 1500, 220, 3, 10], ['tablets', 1500, 243, 4, 15],
        ['headphones', 1500, 266, 5, 20], ['board games', 1500, 289, 6, 25], ['watches', 1500, 97, 7, 30],
        ['calculators', 1600, 120, 2, 5], ['backpacks', 1600, 143, 3, 10], ['cameras', 1600, 166, 4, 15],
        ['speakers', 1600, 189, 5, 20], ['smart phones', 1600, 212, 6, 25],
        ['keyboards', 1600, 235, 7, 30], ['bicycles', 1700, 258, 2, 5], ['laptops', 1700, 281, 3, 10],
        ['flashlights', 1700, 89, 4, 15], ['lunch boxes', 1700, 112, 5, 20],
        ['water bottles', 1700, 135, 6, 25], ['notebooks', 1700, 158, 7, 30],
        ['earbuds', 1800, 181, 2, 5], ['chargers', 1800, 204, 3, 10], ['drones', 1800, 227, 4, 15],
      ],
      render([item, prodA, fewer, days, incPct]) {
        const dayWords = ['','','TWO','THREE','FOUR','FIVE','SIX','SEVEN'];
        const prodB = prodA - fewer;
        const diffDays = fewer * days;
        const inc = (prodA * incPct) / 100;
        const target = prodA + inc;
        return {
          promptHtml: `<p class="q-text">In one day, Factory A produces ${prodA} ${item}, while Factory B produces ${fewer} FEWER ${item} than Factory A.</p>
            <p class="q-text">(a) How many ${item} does Factory B produce in ONE day? <i>(1 mark)</i></p>
            <p class="q-text">(b) How many <b>more</b> ${item} are produced by Factory A than by Factory B in ${dayWords[days]} days? <i>(2 marks)</i></p>
            <p class="q-text">(c) Factory A wants to increase its production by ${incPct}% a day. How many ${item} should be produced to meet this target? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: prodB, b: diffDays, c: target },
          solutionHtml: `<b>(a) ${prodB}</b> — ${prodA} &minus; ${fewer} = <b>${prodB} ${item}</b>.<br><b>(b) ${diffDays}</b> — Difference per day is ${fewer}, so in ${days} days: ${fewer} &times; ${days} = <b>${diffDays}</b>.<br><b>(c) ${target}</b> — ${incPct}% of ${prodA} = ${inc}. Target = ${prodA} + ${inc} = <b>${target} ${item}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Toy won' },
        { key: 'b', label: '(b) Cup marked' },
        { key: 'c', label: '(c) Three cups (e.g. 195, 163, 261)' },
      ],
      syllabusObj: [16, 31],
      variants: [
        [[195, 163, 97, 261], ['Monkey','Bunny','Bear'], 'Tammy', 'Shana', 'Destra'],
        [[184, 152, 89, 245], ['Monkey','Bunny','Bear'], 'Asha', 'Nia', 'Kyla'],
        [[210, 145, 92, 278], ['Panda','Rabbit','Lion'], 'Maya', 'Zoe', 'Tia'],
        [[176, 138, 84, 232], ['Monkey','Bunny','Bear'], 'Chloe', 'Sasha', 'Priya'],
        [[225, 164, 98, 286], ['Tiger','Puppy','Bear'], 'Elena', 'Ria', 'Nadia'],
        [[168, 129, 75, 241], ['Monkey','Bunny','Bear'], 'Gina', 'Lisa', 'Amy'],
        [[192, 157, 88, 264], ['Koala','Bunny','Fox'], 'Tessa', 'Ava', 'Mia'],
        [[205, 148, 94, 259], ['Monkey','Bunny','Bear'], 'Sara', 'Leah', 'Isha'],
        [[187, 142, 79, 253], ['Frog','Duck','Bear'], 'Fiona', 'Grace', 'Tara'],
        [[214, 166, 91, 273], ['Monkey','Bunny','Bear'], 'Hannah', 'Yara', 'Cara'],
        [[172, 135, 86, 248], ['Monkey','Chick','Bear'], 'Olivia', 'Rhea', 'Dina'],
        [[198, 154, 83, 267], ['Monkey','Bunny','Bear'], 'Tammy', 'Maya', 'Zara'],
        [[218, 149, 95, 281], ['Panda','Bunny','Bear'], 'Shana', 'Asha', 'Nia'],
        [[165, 134, 78, 239], ['Monkey','Bunny','Lion'], 'Destra', 'Chloe', 'Kyla'],
        [[208, 161, 87, 274], ['Monkey','Bunny','Bear'], 'Priya', 'Sasha', 'Elena'],
        [[189, 146, 93, 256], ['Monkey','Puppy','Bear'], 'Nadia', 'Tia', 'Gina'],
        [[178, 122, 68, 238], ['Monkey', 'Bunny', 'Bear'], 'Aaliyah', 'Brianna', 'Candice'],
        [[191, 133, 75, 255], ['Panda', 'Rabbit', 'Lion'], 'Dahlia', 'Elaine', 'Farah'],
        [[204, 144, 82, 272], ['Tiger', 'Puppy', 'Bear'], 'Gabrielle', 'Haley', 'Indira'],
        [[217, 155, 89, 289], ['Koala', 'Bunny', 'Fox'], 'Jada', 'Karina', 'Leila'],
        [[230, 166, 96, 244], ['Frog', 'Duck', 'Bear'], 'Melinda', 'Naomi', 'Octavia'],
        [[185, 125, 68, 261], ['Monkey', 'Chick', 'Bear'], 'Paige', 'Raquel', 'Simone'],
        [[198, 136, 75, 278], ['Zebra', 'Kitten', 'Wolf'], 'Tamara', 'Valerie', 'Whitney'],
        [[211, 147, 82, 295], ['Giraffe', 'Otter', 'Eagle'], 'Ximena', 'Yolanda', 'Zuri'],
        [[224, 158, 89, 250], ['Dolphin', 'Seal', 'Whale'], 'Amina', 'Bianca', 'Celeste'],
        [[179, 169, 96, 267], ['Parrot', 'Owl', 'Hawk'], 'Denise', 'Estelle', 'Fiona'],
        [[192, 128, 68, 284], ['Turtle', 'Crab', 'Shark'], 'Giselle', 'Hannah', 'Imani'],
        [[205, 139, 75, 239], ['Pony', 'Lamb', 'Deer'], 'Jasmine', 'Keisha', 'Lana'],
        [[218, 150, 82, 256], ['Monkey', 'Bunny', 'Bear'], 'Monique', 'Nadia', 'Opal'],
        [[231, 161, 89, 273], ['Panda', 'Rabbit', 'Lion'], 'Petal', 'Rhea', 'Sara'],
        [[186, 172, 96, 290], ['Tiger', 'Puppy', 'Bear'], 'Trisha', 'Uma', 'Vanessa'],
        [[199, 131, 68, 245], ['Koala', 'Bunny', 'Fox'], 'Wendy', 'Yara', 'Zara'],
        [[212, 142, 75, 262], ['Frog', 'Duck', 'Bear'], 'Amy', 'Bella', 'Cara'],
        [[225, 153, 82, 279], ['Monkey', 'Chick', 'Bear'], 'Dina', 'Elena', 'Grace'],
        [[180, 164, 89, 296], ['Zebra', 'Kitten', 'Wolf'], 'Hope', 'Iris', 'Jocelyn'],
        [[193, 123, 96, 251], ['Giraffe', 'Otter', 'Eagle'], 'Kyla', 'Leah', 'Maya'],
        [[206, 134, 68, 268], ['Dolphin', 'Seal', 'Whale'], 'Nia', 'Olivia', 'Priya'],
        [[219, 145, 75, 285], ['Parrot', 'Owl', 'Hawk'], 'Ria', 'Sasha', 'Tessa'],
        [[232, 156, 82, 240], ['Turtle', 'Crab', 'Shark'], 'Vera', 'Xena', 'Zoe'],
        [[187, 167, 89, 257], ['Pony', 'Lamb', 'Deer'], 'Asha', 'Chloe', 'Gina'],
        [[200, 126, 96, 274], ['Monkey', 'Bunny', 'Bear'], 'Isha', 'Krystal', 'Lisa'],
        [[213, 137, 68, 291], ['Panda', 'Rabbit', 'Lion'], 'Mia', 'Nora', 'Orla'],
        [[226, 148, 75, 246], ['Tiger', 'Puppy', 'Bear'], 'Rhea', 'Shana', 'Tammy'],
        [[181, 159, 82, 263], ['Koala', 'Bunny', 'Fox'], 'Tia', 'Ava', 'Cora'],
        [[194, 170, 89, 280], ['Frog', 'Duck', 'Bear'], 'Destra', 'Ella', 'Faye'],
        [[207, 129, 96, 297], ['Monkey', 'Chick', 'Bear'], 'Ines', 'Kara', 'Mona'],
        [[220, 140, 68, 252], ['Zebra', 'Kitten', 'Wolf'], 'Rosa', 'Sonia', 'Tara'],
        [[233, 151, 75, 269], ['Giraffe', 'Otter', 'Eagle'], 'Vina', 'Aaliyah', 'Maya'],
        [[188, 162, 82, 286], ['Dolphin', 'Seal', 'Whale'], 'Brianna', 'Chloe', 'Zoe'],
        [[201, 173, 89, 241], ['Parrot', 'Owl', 'Hawk'], 'Candice', 'Elena', 'Nia'],
        [[214, 132, 96, 258], ['Turtle', 'Crab', 'Shark'], 'Dahlia', 'Grace', 'Tia'],
        [[227, 143, 68, 275], ['Pony', 'Lamb', 'Deer'], 'Farah', 'Hannah', 'Ava'],
        [[182, 154, 75, 292], ['Monkey', 'Bunny', 'Bear'], 'Haley', 'Isha', 'Mia'],
        [[195, 165, 82, 247], ['Panda', 'Rabbit', 'Lion'], 'Indira', 'Jada', 'Kyla'],
        [[208, 124, 89, 264], ['Tiger', 'Puppy', 'Bear'], 'Karina', 'Leah', 'Nora'],
        [[221, 135, 96, 281], ['Koala', 'Bunny', 'Fox'], 'Leila', 'Mona', 'Priya'],
        [[234, 146, 68, 298], ['Frog', 'Duck', 'Bear'], 'Naomi', 'Olivia', 'Ria'],
        [[189, 157, 75, 253], ['Monkey', 'Chick', 'Bear'], 'Paige', 'Sara', 'Tessa'],
        [[202, 168, 82, 270], ['Zebra', 'Kitten', 'Wolf'], 'Simone', 'Uma', 'Vera'],
        [[215, 127, 89, 287], ['Giraffe', 'Otter', 'Eagle'], 'Tamara', 'Wendy', 'Yara'],
        [[228, 138, 96, 242], ['Dolphin', 'Seal', 'Whale'], 'Valerie', 'Xena', 'Zuri'],
      ],
      render([cups, toys, p1, p2, p3]) {
        const [c0, c1, c2, c3] = cups;
        const [t0, t1, t2] = toys;
        const s0 = c1 + c2 + c3; // Monkey
        const s1 = c0 + c1 + c2; // Bunny
        const s2 = c0 + c1 + c3; // Bear
        const perms = [
          [c0,c1,c3],[c0,c3,c1],[c1,c0,c3],[c1,c3,c0],[c3,c0,c1],[c3,c1,c0],
        ];
        const reC = new RegExp(`^(?:${perms.map((p) => p.join('(?:\\s*,\\s*|\\s+and\\s+|\\s+)')).join('|')})$`, 'i');
        const cupsSvg = `<svg viewBox="0 0 320 68" width="310" height="66" aria-label="Numbered cups">
          ${cups.map((n, i) => {
            const x = 14 + i * 76;
            return `<g transform="translate(${x},6)">
              <polygon points="8,4 48,4 56,54 0,54" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <text x="28" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${n}</text>
            </g>`;
          }).join('')}
        </svg>`;
        const prizeBox = `<div style="display:flex;justify-content:center;gap:28px;margin:8px 0;">
          ${[[t0, s0], [t1, s1], [t2, s2]].map(([nm, sc]) => `<div style="border:1.3px solid #111;border-radius:10px;padding:6px 16px;text-align:center;min-width:74px;">
            <div style="font-weight:700;font-size:14px;">${nm}</div>
            <div style="font-weight:700;font-size:15px;color:#1e293b;">${sc}</div>
          </div>`).join('')}
        </div>`;
        return {
          promptHtml: `<p class="q-text">The four cups below, with numbers, are arranged in a line as shown.</p>`,
          diagramHtml: `${cupsSvg}
            <p class="q-text" style="margin-top:6px;">A person is given 3 balls to knock down any 3 cups. The numbers are added and a prize given for EXACT scores as shown below.</p>
            ${prizeBox}
            <p class="q-text">(a) ${p1} knocks down 3 cups marked ${c0}, ${c1} and ${c2}. Which toy does she win? <i>(1 mark)</i></p>
            <p class="q-text">(b) ${p2} knocks down the cups marked ${c2} and ${c3}. Which cup must she now knock down to win the ${t0.toLowerCase()}? <i>(2 marks)</i></p>
            <p class="q-text">(c) Which THREE cups must ${p3} knock down to win the ${t2.toLowerCase()}? <i>(2 marks)</i></p>`,
          answer: { a: t1, b: c1, c: [reC] },
          sampleText: { c: `${c0}, ${c1}, ${c3}` },
          solutionHtml: `<b>(a) ${t1}</b> — ${c0} + ${c1} + ${c2} = ${s1}, which wins the <b>${t1}</b>.<br><b>(b) ${c1}</b> — ${s0} &minus; (${c2} + ${c3}) = ${s0} &minus; ${c2 + c3} = <b>${c1}</b>.<br><b>(c) ${c0}, ${c1} and ${c3}</b> — ${c0} + ${c1} + ${c3} = <b>${s2}</b> (${t2}).`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Store 1 cost', prefix: '$' },
        { key: 'b', label: '(b) Store 2 cost', prefix: '$' },
        { key: 'c', label: '(c) Best buy store' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Asha', 'smart phone', 'I-Shack', 5800, 20, 'Mobile-T', 5610, 3, 'Cell-G', 3860],
        ['Devon', 'tablet', 'TechHub', 4500, 20, 'DigiZone', 4920, 4, 'ByteShop', 3550],
        ['Maya', 'smart phone', 'I-Shack', 6000, 25, 'Mobile-T', 5700, 3, 'Cell-G', 3950],
        ['Tariq', 'laptop', 'CompWorld', 5200, 15, 'TechMax', 5400, 3, 'PC-Plus', 3750],
        ['Chloe', 'smart phone', 'I-Shack', 4800, 20, 'Mobile-T', 5100, 3, 'Cell-G', 3500],
        ['Liam', 'camera', 'PhotoPro', 3600, 25, 'LensHub', 3900, 3, 'SnapIt', 2650],
        ['Zara', 'smart phone', 'I-Shack', 5500, 20, 'Mobile-T', 5400, 4, 'Cell-G', 4200],
        ['Kyle', 'smart watch', 'TimeTech', 2800, 25, 'WristPro', 3000, 3, 'WatchBox', 2050],
        ['Nia', 'smart phone', 'I-Shack', 6400, 25, 'Mobile-T', 6150, 3, 'Cell-G', 4250],
        ['Omar', 'tablet', 'TabCity', 4200, 20, 'Mobile-T', 4650, 3, 'Cell-G', 3250],
        ['Priya', 'smart phone', 'I-Shack', 5000, 30, 'Mobile-T', 5400, 3, 'Cell-G', 3650],
        ['Jaden', 'laptop', 'ByteBox', 7200, 25, 'CompHub', 7500, 3, 'TechGo', 5150],
        ['Sasha', 'smart phone', 'I-Shack', 4600, 20, 'Mobile-T', 4950, 3, 'Cell-G', 3450],
        ['Raj', 'smart phone', 'I-Shack', 5400, 25, 'Mobile-T', 5760, 4, 'Cell-G', 4150],
        ['Elena', 'tablet', 'PadZone', 3800, 20, 'Mobile-T', 4350, 3, 'Cell-G', 3000],
        ['Marcus', 'smart phone', 'I-Shack', 6200, 20, 'Mobile-T', 6300, 3, 'Cell-G', 4300],
        ['Aidan', 'smart phone', 'I-Shack', 3000, 15, 'Mobile-T', 3320, 4, 'Cell-G', 2630],
        ['Brianna', 'tablet', 'TechHub', 3200, 20, 'DigiZone', 3650, 5, 'ByteShop', 2740],
        ['Carlos', 'laptop', 'CompWorld', 3400, 25, 'TechMax', 3960, 3, 'PC-Plus', 2460],
        ['Dahlia', 'camera', 'PhotoPro', 3600, 30, 'LensHub', 4280, 4, 'SnapIt', 3290],
        ['Ethan', 'smart watch', 'TimeTech', 3800, 15, 'WristPro', 4100, 5, 'WatchBox', 3255],
        ['Farah', 'monitor', 'TabCity', 4000, 20, 'PadZone', 4440, 3, 'ScreenPro', 2910],
        ['Gavin', 'printer', 'GadgetBay', 4200, 25, 'SmartMart', 4760, 4, 'ElectroGo', 3650],
        ['Hannah', 'speaker', 'SoundWave', 4400, 30, 'AudioBox', 5100, 5, 'BeatHub', 3580],
        ['Isaac', 'smart phone', 'I-Shack', 4600, 15, 'Mobile-T', 4920, 3, 'Cell-G', 3170],
        ['Jasmine', 'tablet', 'TechHub', 4800, 20, 'DigiZone', 5240, 4, 'ByteShop', 4010],
        ['Kofi', 'laptop', 'CompWorld', 5000, 25, 'TechMax', 5550, 5, 'PC-Plus', 4095],
        ['Leila', 'camera', 'PhotoPro', 5200, 30, 'LensHub', 5880, 3, 'SnapIt', 3570],
        ['Mateo', 'smart watch', 'TimeTech', 5400, 15, 'WristPro', 5720, 4, 'WatchBox', 4670],
        ['Nadia', 'monitor', 'TabCity', 5600, 20, 'PadZone', 6050, 5, 'ScreenPro', 4660],
        ['Owen', 'printer', 'GadgetBay', 5800, 25, 'SmartMart', 6360, 3, 'ElectroGo', 4110],
        ['Paige', 'speaker', 'SoundWave', 6000, 30, 'AudioBox', 6680, 4, 'BeatHub', 5090],
        ['Quincy', 'smart phone', 'I-Shack', 6200, 15, 'Mobile-T', 6500, 5, 'Cell-G', 5235],
        ['Rhea', 'tablet', 'TechHub', 6400, 20, 'DigiZone', 6840, 3, 'ByteShop', 4470],
        ['Shamar', 'laptop', 'CompWorld', 6600, 25, 'TechMax', 7160, 4, 'PC-Plus', 5450],
        ['Tessa', 'camera', 'PhotoPro', 6800, 30, 'LensHub', 7500, 5, 'SnapIt', 5380],
        ['Umar', 'smart watch', 'TimeTech', 7000, 15, 'WristPro', 7320, 3, 'WatchBox', 4830],
        ['Valerie', 'monitor', 'TabCity', 7200, 20, 'PadZone', 7640, 4, 'ScreenPro', 5840],
        ['Wesley', 'printer', 'GadgetBay', 3000, 25, 'SmartMart', 3550, 5, 'ElectroGo', 2545],
        ['Xena', 'speaker', 'SoundWave', 3200, 30, 'AudioBox', 3870, 3, 'BeatHub', 2130],
        ['Yusuf', 'smart phone', 'I-Shack', 3400, 15, 'Mobile-T', 3720, 4, 'Cell-G', 2970],
        ['Zuri', 'tablet', 'TechHub', 3600, 20, 'DigiZone', 4050, 5, 'ByteShop', 3060],
        ['Andre', 'laptop', 'CompWorld', 3800, 25, 'TechMax', 4350, 3, 'PC-Plus', 2780],
        ['Bianca', 'camera', 'PhotoPro', 4000, 30, 'LensHub', 4680, 4, 'SnapIt', 3590],
        ['Cristian', 'smart watch', 'TimeTech', 4200, 15, 'WristPro', 4500, 5, 'WatchBox', 3585],
        ['Dina', 'monitor', 'TabCity', 4400, 20, 'PadZone', 4830, 3, 'ScreenPro', 3090],
        ['Elias', 'printer', 'GadgetBay', 4600, 25, 'SmartMart', 5160, 4, 'ElectroGo', 3950],
        ['Fiona', 'speaker', 'SoundWave', 4800, 30, 'AudioBox', 5500, 5, 'BeatHub', 3880],
        ['Garth', 'smart phone', 'I-Shack', 5000, 15, 'Mobile-T', 5310, 3, 'Cell-G', 3450],
        ['Haley', 'tablet', 'TechHub', 5200, 20, 'DigiZone', 5640, 4, 'ByteShop', 4310],
        ['Imran', 'laptop', 'CompWorld', 5400, 25, 'TechMax', 5950, 5, 'PC-Plus', 4405],
        ['Jada', 'camera', 'PhotoPro', 5600, 30, 'LensHub', 6270, 3, 'SnapIt', 3870],
        ['Kevon', 'smart watch', 'TimeTech', 5800, 15, 'WristPro', 6120, 4, 'WatchBox', 5010],
        ['Lana', 'monitor', 'TabCity', 6000, 20, 'PadZone', 6450, 5, 'ScreenPro', 4980],
        ['Malik', 'printer', 'GadgetBay', 6200, 25, 'SmartMart', 6750, 3, 'ElectroGo', 4390],
        ['Naomi', 'speaker', 'SoundWave', 6400, 30, 'AudioBox', 7080, 4, 'BeatHub', 5390],
        ['Orville', 'smart phone', 'I-Shack', 6600, 15, 'Mobile-T', 6900, 5, 'Cell-G', 5565],
        ['Petal', 'tablet', 'TechHub', 6800, 20, 'DigiZone', 7230, 3, 'ByteShop', 4750],
        ['Rohan', 'laptop', 'CompWorld', 7000, 25, 'TechMax', 7560, 4, 'PC-Plus', 5750],
        ['Simone', 'camera', 'PhotoPro', 7200, 30, 'LensHub', 7900, 5, 'SnapIt', 5680],
        ['Tyrell', 'smart watch', 'TimeTech', 3000, 15, 'WristPro', 3300, 3, 'WatchBox', 2070],
      ],
      render([buyer, item, s1, p1, pct1, s2, p2, den2, s3, p3], S) {
        const c1 = p1 - (p1 * pct1) / 100;
        const c2 = p2 - p2 / den2;
        const c3 = p3;
        const stores = [[s1, c1], [s2, c2], [s3, c3]];
        const best = stores.reduce((a, b) => (b[1] < a[1] ? b : a));
        const norm = (s) => [s.toLowerCase(), s.toLowerCase().replace(/-/g, ' '), s.toLowerCase().replace(/-/g, '')];
        const card = (name, line1, line2) => `<div style="border:1.4px solid #111;padding:8px 12px;width:136px;text-align:center;background:#fff;">
          <div style="font-weight:700;font-size:14px;margin-bottom:4px;">${name}</div>
          <div style="font-size:13px;">${line1}</div>
          <div style="margin-top:5px;border:1.1px solid #111;border-radius:12px;padding:2px 6px;font-size:12.5px;font-weight:700;">${line2}</div>
        </div>`;
        return {
          promptHtml: `<p class="q-text">${buyer} wants to buy a ${item}. Three stores have the model advertised as follows:</p>`,
          diagramHtml: `<div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap;margin:6px 0 10px;">
              ${card(s1, `Regular Price<br><b>$${p1}</b>`, `Discount ${pct1}% off`)}
              ${card(s2, `Regular Price<br><b>$${p2}</b>`, `Discount ${S.frac(1, den2)} off`)}
              ${card(s3, `Sale Price<br><b>$${p3}</b>`, 'Final Price')}
            </div>
            <p class="q-text">What is the cost of the ${item} at</p>
            <p class="q-text">(a) ${s1}? <i>(2 marks)</i></p>
            <p class="q-text">(b) ${s2}? <i>(2 marks)</i></p>
            <p class="q-text">(c) Which of the THREE stores will give ${buyer} the <b>best buy</b>? <i>(1 mark)</i></p>`,
          answer: { a: c1, b: c2, c: norm(best[0]) },
          solutionHtml: `<b>(a) $${c1}</b> — ${pct1}% of $${p1} = $${(p1 * pct1) / 100}. Cost = $${p1} &minus; $${(p1 * pct1) / 100} = <b>$${c1}</b>.<br><b>(b) $${c2}</b> — 1/${den2} of $${p2} = $${p2 / den2}. Cost = $${p2} &minus; $${p2 / den2} = <b>$${c2}</b>.<br><b>(c) ${best[0]}</b> — Comparing $${c1} (${s1}), $${c2} (${s2}), and $${c3} (${s3}), the lowest price is <b>${best[0]}</b> ($${best[1]}).`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area to be tiled', unit: 'm²' },
        { key: 'b', label: '(b) Least tiles', unit: 'tiles' },
      ],
      syllabusObj: [150, 154],
      variants: [
        ['Dan', 16, 181, 0.6], ['Ravi', 15, 145, 0.6], ['Asha', 14, 121, 0.5], ['Liam', 18, 224, 0.8],
        ['Nia', 12, 84, 0.5], ['Devon', 20, 285, 0.6], ['Maya', 16, 166, 0.6], ['Kyle', 15, 130, 0.8],
        ['Tariq', 18, 209, 0.6], ['Chloe', 14, 110, 0.6], ['Omar', 16, 155, 0.5], ['Priya', 20, 260, 0.8],
        ['Jaden', 12, 79, 0.6], ['Sasha', 15, 154, 0.5], ['Raj', 18, 214, 0.6], ['Elena', 16, 171, 0.8],
        ['Aidan', 10, 36, 0.4], ['Brianna', 10, 42, 0.6], ['Carlos', 10, 48, 0.4],
        ['Dahlia', 10, 54, 0.6], ['Ethan', 10, 60, 0.4], ['Farah', 10, 66, 0.6], ['Gavin', 11, 44, 0.6],
        ['Hannah', 11, 51, 0.4], ['Isaac', 11, 58, 0.6], ['Jasmine', 11, 65, 0.4], ['Kofi', 11, 72, 0.6],
        ['Leila', 11, 79, 0.4], ['Mateo', 12, 52, 0.4], ['Nadia', 12, 60, 0.6], ['Owen', 12, 69, 0.4],
        ['Paige', 12, 77, 0.6], ['Quincy', 12, 86, 0.4], ['Rhea', 12, 94, 0.6], ['Shamar', 13, 61, 0.6],
        ['Tessa', 13, 71, 0.4], ['Umar', 13, 81, 0.6], ['Valerie', 13, 91, 0.4], ['Wesley', 13, 101, 0.6],
        ['Xena', 13, 111, 0.4], ['Yusuf', 14, 70, 0.4], ['Zuri', 14, 82, 0.6], ['Andre', 14, 94, 0.4],
        ['Bianca', 14, 105, 0.6], ['Cristian', 14, 117, 0.4], ['Dina', 14, 129, 0.6],
        ['Elias', 15, 81, 0.6], ['Fiona', 15, 94, 0.4], ['Garth', 15, 108, 0.6], ['Haley', 15, 121, 0.4],
        ['Imran', 15, 135, 0.6], ['Jada', 15, 148, 0.4], ['Kevon', 16, 92, 0.4], ['Lana', 16, 107, 0.6],
        ['Malik', 16, 122, 0.4], ['Naomi', 16, 138, 0.6], ['Orville', 16, 153, 0.4],
        ['Petal', 16, 168, 0.6], ['Rohan', 17, 104, 0.6], ['Simone', 17, 121, 0.4],
        ['Tyrell', 17, 138, 0.6],
      ],
      render([name, side, wsArea, tileSide]) {
        const roomArea = side * side;
        const floorArea = roomArea - wsArea;
        const tileArea = Number((tileSide * tileSide).toFixed(4));
        const exact = floorArea / tileArea;
        const tiles = Math.ceil(exact - 1e-9);
        const svg = `<svg viewBox="0 0 180 156" width="166" height="144" aria-label="Square room with circular work station">
          <defs>
            <marker id="q44s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="q44e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="36" y1="20" x2="144" y2="20" stroke="#111" stroke-width="1.2" marker-start="url(#q44s)" marker-end="url(#q44e)"/>
          <rect x="66" y="10" width="48" height="18" fill="#fff"/>
          <text x="90" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${side} m</text>
          <rect x="36" y="34" width="108" height="108" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="90" cy="88" r="36" fill="#fff" stroke="#111" stroke-width="1.4"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A circular work station in a factory occupies ${wsArea} m&sup2; in the centre of a square-shaped room as shown below. A side of the room is ${side} m long.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:4px;">${name} wants to tile the floor space <b>around</b> the work station.</p>
            <p class="q-text">(a) What is the area of the floor to be tiled? <i>(2 marks)</i></p>
            <p class="q-text">(b) ${name} uses square tiles ${tileSide} m long. What is the LEAST number of tiles needed to cover the room completely? <i>(3 marks)</i></p>`,
          answer: { a: floorArea, b: tiles },
          solutionHtml: `<b>(a) ${floorArea} m&sup2;</b> — Area of room = ${side} &times; ${side} = ${roomArea} m&sup2;. Floor to tile = ${roomArea} &minus; ${wsArea} = <b>${floorArea} m&sup2;</b>.<br><b>(b) ${tiles} tiles</b> — Area of 1 tile = ${tileSide} &times; ${tileSide} = ${tileArea} m&sup2;. Tiles = ${floorArea} &divide; ${tileArea} = ${exact.toFixed(2)}. Rounding up to cover completely gives <b>${tiles} tiles</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement description' },
        { key: 'b', label: '(b) Lines of symmetry', unit: 'lines' },
        { key: 'c', label: '(c) Name of solid' },
      ],
      syllabusObj: [100, 124],
      variants: [
        ['X', 'Y', 2, 3, 'H'], ['A', 'B', 2, 3, 'V'], ['P', 'Q', 2, 4, 'H'], ['M', 'N', 2, 4, 'V'],
        ['R', 'S', 2, 2, 'H'], ['C', 'D', 2, 2, 'V'], ['E', 'F', 4, 3, 'H'], ['G', 'H', 4, 3, 'V'],
        ['J', 'K', 2, 3, 'H'], ['L', 'T', 2, 4, 'H'], ['U', 'V', 2, 2, 'V'], ['W', 'Z', 4, 2, 'H'],
        ['A', 'C', 4, 2, 'V'], ['B', 'D', 2, 3, 'V'], ['K', 'M', 2, 4, 'V'], ['N', 'P', 2, 2, 'H'],
        ['D', 'E', 2, 3, 'H', 'sq_pyr'], ['F', 'G', 2, 4, 'V', 'sq_pyr'], ['H', 'J', 4, 2, 'H', 'sq_pyr'],
        ['L', 'M', 4, 3, 'V', 'sq_pyr'], ['Q', 'R', 2, 2, 'H', 'sq_pyr'], ['S', 'T', 2, 3, 'V', 'sq_pyr'],
        ['V', 'W', 4, 2, 'V', 'sq_pyr'], ['Y', 'Z', 2, 4, 'H', 'sq_pyr'],
        ['A', 'B', 2, 3, 'NE', 'sq_pyr_half'], ['C', 'D', 2, 3, 'SE', 'sq_pyr_half'],
        ['E', 'F', 2, 3, 'SW', 'sq_pyr_half'], ['G', 'H', 2, 3, 'NW', 'sq_pyr_half'],
        ['J', 'K', 2, 4, 'NE', 'sq_pyr_half'], ['M', 'N', 4, 2, 'SE', 'sq_pyr_half'],
        ['P', 'Q', 4, 3, 'SW', 'sq_pyr_half'], ['R', 'S', 2, 2, 'NW', 'sq_pyr_half'],
        ['A', 'B', [4, 2], 3, 'NE', 'rect_pyr'], ['C', 'D', [4, 2], 3, 'NW', 'rect_pyr'],
        ['E', 'F', [6, 2], 2, 'SE', 'rect_pyr'], ['G', 'H', [2, 4], 3, 'SW', 'rect_pyr'],
        ['J', 'K', [2, 6], 2, 'NE', 'rect_pyr'], ['L', 'M', [6, 4], 2, 'SE', 'rect_pyr'],
        ['N', 'P', [4, 6], 2, 'NW', 'rect_pyr'], ['Q', 'R', [4, 2], 2, 'SW', 'rect_pyr'],
        ['S', 'T', [2, 4], 2, 'NE', 'rect_pyr'], ['A', 'B', [4, 4], 3, 'LT', 'tri_prism'],
        ['C', 'D', [4, 4], 3, 'RT', 'tri_prism'], ['E', 'F', [4, 6], 3, 'LT', 'tri_prism'],
        ['G', 'H', [4, 6], 3, 'RT', 'tri_prism'], ['J', 'K', [6, 4], 3, 'LT', 'tri_prism'],
        ['L', 'M', [6, 4], 3, 'RT', 'tri_prism'], ['P', 'Q', [4, 5], 2, 'LT', 'tri_prism'],
        ['R', 'S', [4, 5], 2, 'RT', 'tri_prism'], ['A', 'B', 2, 0, 'V_T', 'cube_flip'],
        ['C', 'D', 2, 1, 'V_B', 'cube_flip'], ['E', 'F', 2, 2, 'V_T', 'cube_flip'],
        ['G', 'H', 2, 3, 'V_B', 'cube_flip'], ['P', 'Q', 2, 1, 'H_L', 'cube_flip'],
        ['R', 'S', 2, 2, 'H_R', 'cube_flip'], ['A', 'B', 4, 0, 'U', 'tri_pyr'],
        ['C', 'D', 4, 0, 'D', 'tri_pyr'], ['E', 'F', 4, 0, 'L', 'tri_pyr'],
        ['G', 'H', 4, 0, 'R', 'tri_pyr'], ['X', 'Y', 3, 2, 'A', 'hex_pyr'],
        ['P', 'Q', 3, 2, 'B', 'hex_pyr'],
      ],
      render([ax1, ax2, sq, arm, start, kind]) {
        const mode = kind || 'sq_pyr';
        if (mode === 'sq_pyr') {
          const half = sq / 2 + arm + 1;
          const N = half * 2;
          const cell = Math.floor(200 / N);
          const ox = 24, oy = 24, cx = ox + half * cell, cy = oy + half * cell;
          let g = '';
          for (let i = 0; i <= N; i++) {
            g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + N * cell}" stroke="#94a3b8" stroke-width="0.8"/>`;
            g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + N * cell}" y2="${oy + i * cell}" stroke="#94a3b8" stroke-width="0.8"/>`;
          }
          const hs = (sq / 2) * cell, al = (sq / 2 + arm) * cell;
          const hPts = `${cx - al},${cy} ${cx - hs},${cy - hs} ${cx + hs},${cy - hs} ${cx + al},${cy} ${cx + hs},${cy + hs} ${cx - hs},${cy + hs}`;
          const vPts = `${cx},${cy - al} ${cx + hs},${cy - hs} ${cx + hs},${cy + hs} ${cx},${cy + al} ${cx - hs},${cy + hs} ${cx - hs},${cy - hs}`;
          const hShade = start === 'H';
          const svg = `<svg viewBox="0 0 ${ox * 2 + N * cell} ${oy * 2 + N * cell}" width="230" height="230" aria-label="Rotated net on grid">
            ${g}
            <polygon points="${hPts}" fill="${hShade ? '#6b7280' : 'none'}" stroke="#111" stroke-width="1.6"/>
            <polygon points="${vPts}" fill="${hShade ? 'none' : '#6b7280'}" stroke="#111" stroke-width="1.6"/>
            <rect x="${cx - hs}" y="${cy - hs}" width="${sq * cell}" height="${sq * cell}" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="3,2"/>
            <text x="${ox - 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${hShade ? ax1 : ax2}</text>
            <text x="${ox + N * cell + 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${hShade ? ax1 : ax2}</text>
            <text x="${cx}" y="${oy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${hShade ? ax2 : ax1}</text>
            <text x="${cx}" y="${oy + N * cell + 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${hShade ? ax2 : ax1}</text>
          </svg>`;
          const reA = /(?:rotat|turn|quarter|1\/4|90|right\s+angle|reflect|flip)/i;
          const reC = /^square(?:[\s-]+based)?\s+pyramid$/i;
          return {
            promptHtml: `<p class="q-text">The shaded shape shown in the diagram below is moved from its position on the line through ${ax1} to the new position (unshaded) on the line through ${ax2}.</p>`,
            diagramHtml: `${svg}
              <p class="q-text" style="margin-top:6px;">(a) Describe the movement of the shaded shape to its new position (<b>unshaded</b>). <i>(2 marks)</i></p>
              <p class="q-text">(b) The new position is combined with the original position to form a new shape. How many lines of symmetry does the new shape have? <i>(2 marks)</i></p>
              <p class="q-text">(c) The combined shape is the net of a solid. What is the name of this solid? <i>(1 mark)</i></p>`,
            answer: { a: [reA], b: 4, c: [reC] },
            sampleText: { a: 'A quarter-turn (90 degrees rotation) about the centre', c: 'Square-based pyramid' },
            solutionHtml: `<b>(a) A quarter-turn (90&deg; rotation) clockwise or anticlockwise about the centre</b> (from line ${ax1} to line ${ax2}).<br><b>(b) 4 lines</b> — The combined 4-pointed star has 4 lines of symmetry (vertical, horizontal, and two diagonals).<br><b>(c) Square-based pyramid</b> — It has a square base in the middle and 4 congruent triangular faces.`,
          };
        }

        const N = 12, cell = 16, ox = 24, oy = 24;
        const cx = ox + (N / 2) * cell, cy = oy + (N / 2) * cell;
        let g = '';
        for (let i = 0; i <= N; i++) {
          g += `<line x1="${ox + i * cell}" y1="${oy}" x2="${ox + i * cell}" y2="${oy + N * cell}" stroke="#94a3b8" stroke-width="0.8"/>`;
          g += `<line x1="${ox}" y1="${oy + i * cell}" x2="${ox + N * cell}" y2="${oy + i * cell}" stroke="#94a3b8" stroke-width="0.8"/>`;
        }
        let shapesSvg = '', promptText = '', reA, reC, symCount = 2, sampleA = '', sampleC = '', solA = '', solB = '', solC = '';

        if (mode === 'sq_pyr_half' || mode === 'rect_pyr') {
          const [rw, rh] = Array.isArray(sq) ? sq : [sq, sq];
          const hw = (rw / 2) * cell, hh = (rh / 2) * cell, al = arm * cell;
          const triN = `${cx - hw},${cy - hh} ${cx},${cy - hh - al} ${cx + hw},${cy - hh}`;
          const triS = `${cx - hw},${cy + hh} ${cx},${cy + hh + al} ${cx + hw},${cy + hh}`;
          const triE = `${cx + hw},${cy - hh} ${cx + hw + al},${cy} ${cx + hw},${cy + hh}`;
          const triW = `${cx - hw},${cy - hh} ${cx - hw - al},${cy} ${cx - hw},${cy + hh}`;
          const map = { NE: [triN, triE, triS, triW], SE: [triS, triE, triN, triW], SW: [triS, triW, triN, triE], NW: [triN, triW, triS, triE] };
          const [s1, s2, u1, u2] = map[start];
          shapesSvg = `<rect x="${cx - hw}" y="${cy - hh}" width="${2 * hw}" height="${2 * hh}" fill="#cbd5e1" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>
            <polygon points="${s1}" fill="#6b7280" stroke="#111" stroke-width="1.5"/>
            <polygon points="${s2}" fill="#6b7280" stroke="#111" stroke-width="1.5"/>
            <polygon points="${u1}" fill="none" stroke="#111" stroke-width="1.5"/>
            <polygon points="${u2}" fill="none" stroke="#111" stroke-width="1.5"/>
            <circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>
            <text x="${ox - 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
            <text x="${ox + N * cell + 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          promptText = `The shaded half-net (two triangles and the central base) is moved about its centre between ${ax1} and ${ax2} to form the unshaded position shown below.`;
          reA = /(?:rotat|turn|half|1\/2|180)/i;
          sampleA = 'A half-turn (180 degrees rotation) about the centre';
          solA = 'A half-turn (180&deg; rotation) about the centre.';
          if (mode === 'sq_pyr_half') {
            symCount = 4;
            reC = /^square(?:[\s-]+based)?\s+pyramid$/i;
            sampleC = 'Square-based pyramid';
            solB = '4 lines — A square base with 4 congruent triangles has 4 lines of symmetry (vertical, horizontal, and 2 diagonals).';
            solC = 'Square-based pyramid — Square base with 4 triangular faces.';
          } else {
            symCount = 2;
            reC = /^rectang(?:le|ular)(?:[\s-]+based)?\s+pyramid$/i;
            sampleC = 'Rectangular-based pyramid';
            solB = '2 lines — A non-square rectangular base with 4 triangles has 2 lines of symmetry (vertical and horizontal).';
            solC = 'Rectangular-based pyramid — Rectangular base with 4 triangular faces.';
          }
        } else if (mode === 'tri_prism') {
          const [w, h] = sq;
          const hw = (w / 2) * cell, hh = (h / 2) * cell, sideW = arm * cell;
          const leftRect = `<rect x="${cx - hw - sideW}" y="${cy - hh}" width="${sideW}" height="${2 * hh}" fill="${start === 'LT' ? '#6b7280' : 'none'}" stroke="#111" stroke-width="1.5"/>`;
          const rightRect = `<rect x="${cx + hw}" y="${cy - hh}" width="${sideW}" height="${2 * hh}" fill="${start === 'RT' ? '#6b7280' : 'none'}" stroke="#111" stroke-width="1.5"/>`;
          const topTri = `<polygon points="${cx - hw},${cy - hh} ${cx},${cy - hh - sideW} ${cx + hw},${cy - hh}" fill="#6b7280" stroke="#111" stroke-width="1.5"/>`;
          const botTri = `<polygon points="${cx - hw},${cy + hh} ${cx},${cy + hh + sideW} ${cx + hw},${cy + hh}" fill="none" stroke="#111" stroke-width="1.5"/>`;
          shapesSvg = `<rect x="${cx - hw}" y="${cy - hh}" width="${2 * hw}" height="${2 * hh}" fill="#cbd5e1" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>
            ${leftRect}${rightRect}${topTri}${botTri}<circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>
            <text x="${ox - 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
            <text x="${ox + N * cell + 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          promptText = `The shaded shape (one side rectangle, one end triangle and the shared central rectangle) is moved about its centre between ${ax1} and ${ax2} to the unshaded position.`;
          reA = /(?:rotat|turn|half|1\/2|180)/i;
          symCount = 2;
          reC = /^triangular\s+prism$/i;
          sampleA = 'A half-turn (180 degrees rotation) about the centre';
          sampleC = 'Triangular prism';
          solA = 'A half-turn (180&deg; rotation) about the centre.';
          solB = '2 lines — The combined net has 1 vertical and 1 horizontal line of symmetry.';
          solC = 'Triangular prism — It has 3 rectangular faces and 2 congruent triangular ends.';
        } else if (mode === 'cube_flip') {
          const s = sq * cell;
          const isVert = start.startsWith('V');
          const wingIdx = Math.max(0, Math.min(3, arm));
          let shaded = '', unshaded = '', mirror = '';
          if (isVert) {
            const topY = cy - 2 * s;
            const wy = topY + wingIdx * s;
            shaded = `<rect x="${cx - s / 2}" y="${topY}" width="${s / 2}" height="${4 * s}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>
              <rect x="${cx - 1.5 * s}" y="${wy}" width="${s}" height="${s}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
            unshaded = `<rect x="${cx}" y="${topY}" width="${s / 2}" height="${4 * s}" fill="none" stroke="#111" stroke-width="1.4"/>
              <rect x="${cx + 0.5 * s}" y="${wy}" width="${s}" height="${s}" fill="none" stroke="#111" stroke-width="1.4"/>`;
            for (let k = 1; k < 4; k++) unshaded += `<line x1="${cx - s / 2}" y1="${topY + k * s}" x2="${cx + s / 2}" y2="${topY + k * s}" stroke="#111" stroke-width="1.1"/>`;
            mirror = `<line x1="${cx}" y1="${oy}" x2="${cx}" y2="${oy + N * cell}" stroke="#111" stroke-width="1.8" stroke-dasharray="6,3"/>
              <text x="${cx}" y="${oy - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
              <text x="${cx}" y="${oy + N * cell + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          } else {
            const leftX = cx - 2 * s;
            const wx = leftX + wingIdx * s;
            shaded = `<rect x="${leftX}" y="${cy - s / 2}" width="${4 * s}" height="${s / 2}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>
              <rect x="${wx}" y="${cy - 1.5 * s}" width="${s}" height="${s}" fill="#6b7280" stroke="#111" stroke-width="1.4"/>`;
            unshaded = `<rect x="${leftX}" y="${cy}" width="${4 * s}" height="${s / 2}" fill="none" stroke="#111" stroke-width="1.4"/>
              <rect x="${wx}" y="${cy + 0.5 * s}" width="${s}" height="${s}" fill="none" stroke="#111" stroke-width="1.4"/>`;
            for (let k = 1; k < 4; k++) unshaded += `<line x1="${leftX + k * s}" y1="${cy - s / 2}" x2="${leftX + k * s}" y2="${cy + s / 2}" stroke="#111" stroke-width="1.1"/>`;
            mirror = `<line x1="${ox}" y1="${cy}" x2="${ox + N * cell}" y2="${cy}" stroke="#111" stroke-width="1.8" stroke-dasharray="6,3"/>
              <text x="${ox - 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
              <text x="${ox + N * cell + 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          }
          shapesSvg = `${shaded}${unshaded}${mirror}`;
          promptText = `The shaded shape shown below is moved across the dashed line ${ax1}${ax2} to its new position (unshaded).`;
          reA = /(?:reflect|flip|mirror)/i;
          symCount = 1;
          reC = /^cube$/i;
          sampleA = `A flip (reflection) across line ${ax1}${ax2}`;
          sampleC = 'Cube';
          solA = `A flip (reflection) across the mirror line ${ax1}${ax2}.`;
          solB = '1 line — The 1-4-1 cross net has 1 line of symmetry along the mirror line.';
          solC = 'Cube — The combined net consists of 6 congruent squares arranged in a 1-4-1 cross.';
        } else if (mode === 'tri_pyr') {
          const R = 76;
          const rot = { U: -90, D: 90, L: 180, R: 0 }[start];
          const p = (deg) => {
            const a = ((deg + rot) * Math.PI) / 180;
            return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
          };
          const v0 = p(0), v1 = p(120), v2 = p(240);
          const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          const m01 = mid(v0, v1), m12 = mid(v1, v2), m20 = mid(v2, v0);
          const f = (pt) => `${pt[0].toFixed(1)},${pt[1].toFixed(1)}`;
          shapesSvg = `<polygon points="${f(v0)} ${f(v1)} ${f(m12)}" fill="#6b7280" stroke="#111" stroke-width="1.5"/>
            <polygon points="${f(v0)} ${f(v2)} ${f(m12)}" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="${m01[0].toFixed(1)}" y1="${m01[1].toFixed(1)}" x2="${m12[0].toFixed(1)}" y2="${m12[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
            <line x1="${m12[0].toFixed(1)}" y1="${m12[1].toFixed(1)}" x2="${m20[0].toFixed(1)}" y2="${m20[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
            <line x1="${m20[0].toFixed(1)}" y1="${m20[1].toFixed(1)}" x2="${m01[0].toFixed(1)}" y2="${m01[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
            <line x1="${v0[0].toFixed(1)}" y1="${v0[1].toFixed(1)}" x2="${m12[0].toFixed(1)}" y2="${m12[1].toFixed(1)}" stroke="#111" stroke-width="1.8" stroke-dasharray="6,3"/>
            <text x="${(v0[0] + (v0[0] - cx) * 0.18).toFixed(1)}" y="${(v0[1] + (v0[1] - cy) * 0.18 + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
            <text x="${(m12[0] + (m12[0] - cx) * 0.35).toFixed(1)}" y="${(m12[1] + (m12[1] - cy) * 0.35 + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          promptText = `The shaded triangle half is moved across the dashed line ${ax1}${ax2} to form the unshaded half shown below.`;
          reA = /(?:reflect|flip|mirror)/i;
          symCount = 3;
          reC = /^(?:triangular(?:[\s-]+based)?\s+pyramid|tetrahedron)$/i;
          sampleA = `A flip (reflection) across line ${ax1}${ax2}`;
          sampleC = 'Triangular-based pyramid';
          solA = `A flip (reflection) across the mirror line ${ax1}${ax2}.`;
          solB = '3 lines — The combined equilateral triangle net has 3 lines of symmetry.';
          solC = 'Triangular-based pyramid (tetrahedron) — It consists of 4 congruent equilateral triangles.';
        } else if (mode === 'hex_pyr') {
          const rHex = 34, rTip = 78;
          const off = start === 'A' ? 0 : 30;
          const hex = Array.from({ length: 6 }, (_, i) => {
            const a = ((i * 60 + off) * Math.PI) / 180;
            return [cx + rHex * Math.cos(a), cy + rHex * Math.sin(a)];
          });
          let tris = '';
          for (let i = 0; i < 6; i++) {
            const j = (i + 1) % 6;
            const am = (((i + 0.5) * 60 + off) * Math.PI) / 180;
            const tip = [cx + rTip * Math.cos(am), cy + rTip * Math.sin(am)];
            tris += `<polygon points="${hex[i][0].toFixed(1)},${hex[i][1].toFixed(1)} ${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${hex[j][0].toFixed(1)},${hex[j][1].toFixed(1)}" fill="${i % 2 === 0 ? '#6b7280' : 'none'}" stroke="#111" stroke-width="1.5"/>`;
          }
          const hStr = hex.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
          shapesSvg = `<polygon points="${hStr}" fill="#cbd5e1" stroke="#111" stroke-width="1.3" stroke-dasharray="3,2"/>${tris}<circle cx="${cx}" cy="${cy}" r="3" fill="#111"/>
            <text x="${ox - 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax1}</text>
            <text x="${ox + N * cell + 10}" y="${cy + 4}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${ax2}</text>`;
          promptText = `The shaded shape (three alternating triangles around the regular hexagon base between ${ax1} and ${ax2}) is turned about its centre to the unshaded position.`;
          reA = /(?:rotat|turn|60|sixth|1\/6)/i;
          symCount = 6;
          reC = /^hexagonal(?:[\s-]+based)?\s+pyramid$/i;
          sampleA = 'A 60 degrees rotation (one-sixth turn) about the centre';
          sampleC = 'Hexagonal-based pyramid';
          solA = 'A 60&deg; rotation (one-sixth turn) clockwise or anticlockwise about the centre.';
          solB = '6 lines — The combined regular 6-pointed star net has 6 lines of symmetry.';
          solC = 'Hexagonal-based pyramid — Regular hexagonal base with 6 congruent triangular faces.';
        }

        const svg = `<svg viewBox="0 0 ${ox * 2 + N * cell} ${oy * 2 + N * cell}" width="230" height="230" aria-label="Transformed solid net on grid">${g}${shapesSvg}</svg>`;
        return {
          promptHtml: `<p class="q-text">${promptText}</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:6px;">(a) Describe the movement of the shaded shape to its new position (<b>unshaded</b>). <i>(2 marks)</i></p>
            <p class="q-text">(b) The new position is combined with the original position to form a new shape. How many lines of symmetry does the new shape have? <i>(2 marks)</i></p>
            <p class="q-text">(c) The combined shape is the net of a solid. What is the name of this solid? <i>(1 mark)</i></p>`,
          answer: { a: [reA], b: symCount, c: [reC] },
          sampleText: { a: sampleA, c: sampleC },
          solutionHtml: `<b>(a) ${solA}</b><br><b>(b) ${solB}</b><br><b>(c) ${solC}</b>`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Next inning score' },
        { key: 'b', label: '(b) New mean score' },
      ],
      syllabusObj: [188, 189],
      variants: [
        ['Bravo', 4, 70, 72, 0], ['Pollard', 4, 65, 68, 8], ['Pooran', 4, 50, 54, 18], ['Narine', 4, 40, 42, 0],
        ['Gayle', 4, 80, 84, 12], ['Lara', 4, 75, 78, 0], ['Hope', 4, 55, 60, 0], ['Russell', 4, 60, 63, 15],
        ['Holder', 4, 45, 48, 0], ['Chase', 4, 52, 54, 0], ['Lewis', 4, 68, 72, 0], ['Hetmyer', 4, 58, 60, 0],
        ['King', 4, 48, 51, 9], ['Sammy', 4, 35, 36, 0], ['Ramdin', 4, 42, 45, 9], ['Simmons', 4, 62, 66, 0],
        ['Ambrose', 4, 28, 30, 0], ['Walsh', 4, 33, 36, 6], ['Hooper', 4, 38, 42, 12],
        ['Chanderpaul', 4, 43, 48, 18], ['Sarwan', 4, 48, 54, 24], ['Richards', 4, 53, 60, 0],
        ['Greenidge', 4, 58, 60, 6], ['Haynes', 4, 63, 66, 12], ['Lloyd', 4, 68, 72, 18],
        ['Holding', 4, 73, 78, 24], ['Garner', 4, 78, 84, 0], ['Marshall', 4, 28, 35, 11],
        ['Roberts', 4, 33, 35, 17], ['Sobers', 4, 38, 41, 23], ['Weekes', 4, 43, 47, 29],
        ['Worrell', 4, 48, 53, 5], ['Walcott', 4, 53, 59, 11], ['Kanhai', 4, 58, 65, 17],
        ['Kallicharran', 4, 63, 65, 23], ['Gomes', 4, 68, 71, 29], ['Logie', 4, 73, 77, 5],
        ['Dujon', 4, 78, 83, 11], ['Richardson', 4, 28, 34, 16], ['Adams', 4, 33, 40, 22],
        ['Bishop', 4, 38, 40, 28], ['Benjamin', 4, 43, 46, 4], ['Dillon', 4, 48, 52, 10],
        ['Collins', 4, 53, 58, 16], ['Edwards', 4, 58, 64, 22], ['Taylor', 4, 63, 70, 28],
        ['Roach', 4, 68, 70, 4], ['Gabriel', 4, 73, 76, 10], ['Bishoo', 4, 78, 82, 16],
        ['Brathwaite', 4, 28, 33, 21], ['Blackwood', 4, 33, 39, 27], ['Dowrich', 4, 38, 45, 3],
        ['Powell', 4, 43, 45, 9], ['Mayers', 4, 48, 51, 15], ['Joseph', 4, 53, 57, 21],
        ['Seales', 4, 58, 63, 27], ['Motie', 4, 63, 69, 3], ['Hosein', 4, 68, 75, 9],
        ['Shepherd', 4, 73, 75, 15], ['Rutherford', 4, 78, 81, 21], ['Forde', 4, 28, 32, 26],
      ],
      render([player, n1, m1, m2, nextScore]) {
        const tot1 = n1 * m1;
        const tot2 = (n1 + 1) * m2;
        const fifth = tot2 - tot1;
        const newMean = (tot2 + nextScore) / (n1 + 2);
        return {
          promptHtml: `<p class="q-text">After four innings of a cricket match, ${player}&rsquo;s mean score was ${m1}. After the fifth inning, his mean score was increased to ${m2}.</p>
            <p class="q-text">(a) What was his score in the fifth inning? <i>(3 marks)</i></p>
            <p class="q-text">(b) If ${player}&rsquo;s next score in the sixth inning is ${nextScore}, what will be his <b>new</b> mean score? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: fifth, b: newMean },
          solutionHtml: `<b>(a) ${fifth}</b> — Total for 4 innings = 4 &times; ${m1} = ${tot1}. Total for 5 innings = 5 &times; ${m2} = ${tot2}. Fifth inning = ${tot2} &minus; ${tot1} = <b>${fifth}</b>.<br><b>(b) ${newMean}</b> — Total for 6 innings = ${tot2} + ${nextScore} = ${tot2 + nextScore}. New mean = ${tot2 + nextScore} &divide; 6 = <b>${newMean}</b>.`,
        };
      },
    },
  ],
};
