/**
 * ============================================================================
 * T&T SEA 2016 Mathematics (04234011/T&T SEA 2016) — Declarative Paper Spec
 * 46 Questions | 100 Marks (Sec I: 20m, Sec II: 50m, Sec III: 30m)
 * 16 Versions per Question (Original 2016 Exam + 15 Distinct Drills = 736)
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
      ],
      render([name, fromDir, turnDir, toDir]) {
        const order = ['North', 'East', 'South', 'West'];
        const i1 = order.indexOf(fromDir), i2 = order.indexOf(toDir);
        const steps = turnDir === 'clockwise' ? (i2 - i1 + 4) % 4 : (i1 - i2 + 4) % 4;
        const ans = steps * 90;
        const arc = turnDir === 'clockwise'
          ? '<path d="M112 78 A38 38 0 0 1 82 112" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#c16)"/>'
          : '<path d="M82 112 A38 38 0 0 1 112 78" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#c16)"/>';
        const svg = `<svg viewBox="0 0 150 150" width="136" height="136" aria-label="Compass">
          <defs><marker id="c16" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <line x1="75" y1="24" x2="75" y2="124" stroke="#111" stroke-width="1.4" marker-start="url(#c16)"/>
          <line x1="26" y1="75" x2="124" y2="75" stroke="#111" stroke-width="1.4"/>
          <text x="75" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">N</text>
          <text x="136" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">E</text>
          <text x="75" y="142" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="14" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">W</text>
          ${arc}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} is standing facing ${fromDir}. ${name} turns in ${turnDir === 'clockwise' ? 'a clockwise' : 'an anticlockwise'} direction and is now facing ${toDir}.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">Through how many degrees did ${name} turn?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} degrees</b> — Turning ${turnDir} from ${fromDir} to ${toDir} is ${steps} quarter-turn${steps > 1 ? 's' : ''}: ${steps} &times; 90&deg; = <b>${ans}&deg;</b>.`,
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
      ],
      render([shape, ans]) {
        const cell = 22, cols = 6, rows = 8, ox = 10, oy = 10;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox+c*cell}" y1="${oy}" x2="${ox+c*cell}" y2="${oy+rows*cell}" stroke="#111" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy+r*cell}" x2="${ox+cols*cell}" y2="${oy+r*cell}" stroke="#111" stroke-width="0.9"/>`;
        const pt = (c, r) => `${(ox + c * cell).toFixed(1)},${(oy + r * cell).toFixed(1)}`;
        const regPoly = (n, cx, cy, rad) => Array.from({ length: n }, (_, i) => {
          const a = (i * 2 * Math.PI) / n - Math.PI / 2;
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
      ],
      render([desc, kind, edges, faces, verts]) {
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
        return {
          promptHtml: `<p class="q-text">The diagram below shows ${desc}.</p>`,
          diagramHtml: `${svgs[kind]}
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
      ],
      render([shownAll, missing, move]) {
        // Ensure shown does NOT include missing, and full pattern includes missing
        const shown = shownAll.filter((x) => x !== missing);
        // Make sure missing is clean & unique by building explicit patterns for the 16 variants
        const full = [...new Set([...shown, missing])].sort((a, b) => a - b);
        const w = 36, h = 44, ox = 8, oy = 12;
        const drawStrip = (filledSet) => {
          let bg = `<rect x="${ox}" y="${oy}" width="${8 * w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          let tris = '';
          for (let i = 0; i < 8; i++) {
            const x = ox + i * w;
            const sh = filledSet.has(i + 1);
            tris += `<polygon points="${x},${oy + h} ${x + w / 2},${oy} ${x + w},${oy + h}" fill="${sh ? '#6b7280' : '#fff'}" stroke="#111" stroke-width="1.15"/>`;
            tris += `<line x1="${x + w / 4}" y1="${oy + h / 2}" x2="${x + w * 0.75}" y2="${oy + h / 2}" stroke="#111" stroke-width="0.9"/>`;
            tris += `<line x1="${x + w / 4}" y1="${oy + h / 2}" x2="${x + w / 2}" y2="${oy + h}" stroke="#111" stroke-width="0.9"/>`;
            tris += `<line x1="${x + w * 0.75}" y1="${oy + h / 2}" x2="${x + w / 2}" y2="${oy + h}" stroke="#111" stroke-width="0.9"/>`;
            tris += `<text x="${x + w / 2}" y="${oy + h + 13}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" fill="#475569">${i + 1}</text>`;
          }
          tris += `<line x1="${ox}" y1="${oy + h / 2}" x2="${ox + 8 * w}" y2="${oy + h / 2}" stroke="#111" stroke-width="1"/>`;
          return `<svg viewBox="0 0 ${ox * 2 + 8 * w} ${oy + h + 18}" width="310" height="76" aria-label="Tiled corridor pattern">${bg}${tris}</svg>`;
        };
        const shownSet = new Set(shown);
        const fullSet = new Set(full);
        return {
          promptHtml: `<p class="q-text">The tiled corridor below shows the pattern formed by a repeated movement.</p>`,
          diagramHtml: `${drawStrip(shownSet)}
            <p class="q-text" style="margin-top:6px;">(a) Shade in the tiles to complete the pattern (enter the upright triangle position number 1–8 that should be shaded). <i>(1 mark)</i></p>
            <p class="q-text">(b) What is the name of the single movement that is used to create the pattern? <i>(1 mark)</i></p>`,
          answer: { a: missing, b: ['slide', 'translation', 'a slide', 'a translation', 'sliding', 'translating'] },
          solutionHtml: `<b>(a) Position ${missing}</b> — Completing the repeating pattern fills triangle <b>#${missing}</b>:${drawStrip(fullSet)}<b>(b) Slide (or Translation)</b> — Each shaded triangular tile group keeps the exact same orientation as it shifts along the corridor.`,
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
        const arcEnd = pt(Math.min(aDeg, 70), r + 14);
        const arcStart = pt(8, r + 14);
        const svg = `<svg viewBox="0 0 245 198" width="235" height="190" aria-label="Circular field targets">
          <defs><marker id="c38" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${pN[0].toFixed(1)}" y2="${pN[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${pA[0].toFixed(1)}" y2="${pA[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
          <line x1="${cx}" y1="${cy}" x2="${pB[0].toFixed(1)}" y2="${pB[1].toFixed(1)}" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
          <line x1="${cx}" y1="${cy}" x2="${pC[0].toFixed(1)}" y2="${pC[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <path d="M${arcStart[0].toFixed(1)} ${arcStart[1].toFixed(1)} A${r + 14} ${r + 14} 0 0 1 ${arcEnd[0].toFixed(1)} ${arcEnd[1].toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#c38)"/>
          <line x1="${cx}" y1="${cy + 14}" x2="${cx}" y2="${cy - 14}" stroke="#111" stroke-width="2" marker-end="url(#c38)"/>
          <text x="${cx}" y="${cy - r - 8}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">North</text>
          <text x="${lA[0].toFixed(1)}" y="${(lA[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target A</text>
          <text x="${lB[0].toFixed(1)}" y="${(lB[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target B</text>
          <text x="${lC[0].toFixed(1)}" y="${(lC[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Target C</text>
        </svg>`;
        const optBox = `<div style="display:inline-flex;gap:26px;border:1.3px solid #111;padding:7px 22px;margin:4px 0 6px 20px;font-weight:700;"><span>Obtuse</span><span>Reflex</span><span>Acute</span></div>`;
        return {
          promptHtml: `<p class="q-text">${name} is standing, facing north, in the middle of a circular field.</p>`,
          diagramHtml: `${svg}
            <p class="q-text">(a) ${name} turns clockwise to face Target A. From the following list, choose the type of angle through which ${name} turns: <i>(1 mark)</i></p>${optBox}
            <p class="q-text">(b) From Target A, ${name} continues to turn clockwise to face Target B (turning through ${bRight * 90}&deg;). Through how many <b>right angles</b> does ${name} turn in this single movement? <i>(1 mark)</i></p>
            <p class="q-text">(c) ${name} continues to turn clockwise to face Target C (at ${cDeg === 360 ? 'North — a full turn' : cDeg === 270 ? 'West' : 'South'}). What is the TOTAL number of <b>quarter-turns</b> that ${name} makes? <i>(1 mark)</i></p>`,
          answer: { a: [typeA.toLowerCase(), `${typeA.toLowerCase()} angle`], b: bRight, c: cQuarters },
          solutionHtml: `<b>(a) ${typeA}</b> — ${aDeg}&deg; is ${typeA === 'Acute' ? 'less than 90&deg;' : 'between 90&deg; and 180&deg;'}, so it is an <b>${typeA}</b> angle.<br><b>(b) ${bRight}</b> — ${bRight * 90}&deg; &divide; 90&deg; = <b>${bRight}</b> right angle${bRight > 1 ? 's' : ''}.<br><b>(c) ${cQuarters}</b> — Total clockwise turn from North to Target C is ${cDeg}&deg; = <b>${cQuarters} quarter-turns</b>.`,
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
      ],
      render([ax1, ax2, sq, arm, start]) {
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
