/**
 * ============================================================================
 * T&T SEA 2011 Mathematics (04234011/T&T SEA 2011) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 16 Versions per Question (Original + 15 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2011,
  code: '04234011/T&T SEA 2011',
  title: 'T&T SEA 2011 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [1996, 684], [2875, 543], [3648, 427], [4792, 651], [5864, 732], [6549, 328],
        [7983, 641], [8467, 354], [2594, 481], [3786, 563], [4957, 824], [5678, 456],
        [6895, 742], [7538, 415], [8769, 637], [9485, 362],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <div style="font-family:'Times New Roman',serif;font-size:18px;font-weight:700;display:inline-block;margin-left:48px;text-align:right;line-height:1.35;">
              <div>${a}</div>
              <div style="border-bottom:2px solid #111;padding-bottom:2px;">&minus;&nbsp;&nbsp;${b}</div>
              <div style="border-bottom:2px solid #111;height:18px;"></div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [1],
      variants: [
        [12540], [14320], [23650], [31480], [45270], [56810], [64190], [72360],
        [81930], [93420], [15760], [28410], [37680], [49530], [62840], [78290],
      ],
      render([num]) {
        const ones = ['','one','two','three','four','five','six','seven','eight','nine',
          'ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
        const tens = ['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
        const sub100 = (n) => n < 20 ? ones[n] : tens[Math.floor(n / 10)] + (n % 10 ? '-' + ones[n % 10] : '');
        const sub1000 = (n) => {
          const h = Math.floor(n / 100), r = n % 100;
          return (h ? ones[h] + ' hundred' : '') + (h && r ? ' and ' : '') + (r ? sub100(r) : '');
        };
        const th = Math.floor(num / 1000), rem = num % 1000;
        const raw = `${sub1000(th)} thousand, ${sub1000(rem)}`;
        const canonical = raw.charAt(0).toUpperCase() + raw.slice(1);
        const thPat = sub100(th).replace('-', '[\\s-]+');
        const h = Math.floor(rem / 100), r = rem % 100;
        const remPat = `${ones[h]}\\s+hundred(?:\\s+and)?\\s+${sub100(r).replace('-', '[\\s-]+')}`;
        const rx = new RegExp(`^${thPat}\\s+thousand[,\\s]+(?:and\\s+)?${remPat}$`, 'i');
        const disp = String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in words:</p>
            <p class="q-text" style="margin-left:56px;font-size:18px;font-weight:700;">${disp}</p>`,
          diagramHtml: '',
          answer: [canonical, rx],
          solutionHtml: `<b>Answer: ${canonical}</b>`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number', unit: 'arms',
      syllabusObj: [21, 23],
      variants: [
        [5, 16], [5, 14], [5, 18], [5, 24], [5, 12], [5, 19], [5, 25], [5, 17],
        [6, 15], [6, 18], [6, 22], [7, 14], [7, 16], [8, 12], [8, 15], [5, 28],
      ],
      render([arms, count]) {
        const cx = 64, cy = 64, rOut = 48, rIn = 18;
        const pts = [];
        for (let i = 0; i < arms * 2; i++) {
          const r = i % 2 === 0 ? rOut : rIn;
          const ang = (i * Math.PI) / arms - Math.PI / 2;
          pts.push(`${(cx + r * Math.cos(ang)).toFixed(1)},${(cy + r * Math.sin(ang)).toFixed(1)}`);
        }
        const ans = arms * count;
        return {
          promptHtml: `<p class="q-text">A starfish has ${arms} arms as shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 128 128" width="118" height="118" aria-label="${arms}-arm starfish">
            <polygon points="${pts.join(' ')}" fill="#e5e7eb" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/>
            <circle cx="${cx}" cy="${cy}" r="4" fill="#fff" stroke="#111" stroke-width="1"/>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:6px;">How many arms will ${count} starfish have?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} arms</b> — ${count} &times; ${arms} = <b>${ans}</b> arms.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [81],
      variants: [
        [8.74], [6.38], [5.42], [9.67], [3.25], [7.83], [4.19], [2.94],
        [12.46], [15.82], [6.57], [11.34], [8.29], [4.75], [9.13], [7.68],
      ],
      render([n]) {
        const ans = Number(n.toFixed(1));
        const hDigit = Math.round(n * 100) % 10;
        return {
          promptHtml: `<p class="q-text">Write ${n.toFixed(2)} to the NEAREST tenth.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(1)}</b> — The hundredths digit is ${hDigit} (${hDigit >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), giving <b>${ans.toFixed(1)}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [48],
      variants: [
        [[1,4],[1,12],[1,3],[1,6]], [[1,5],[1,10],[1,2],[1,8]], [[1,3],[1,9],[1,6],[1,2]],
        [[1,7],[1,4],[1,14],[1,2]], [[1,8],[1,3],[1,12],[1,4]], [[1,6],[1,2],[1,10],[1,5]],
        [[1,9],[1,4],[1,12],[1,3]], [[1,5],[1,15],[1,3],[1,6]], [[1,8],[1,2],[1,16],[1,4]],
        [[1,10],[1,3],[1,5],[1,12]], [[1,4],[1,20],[1,5],[1,10]], [[1,6],[1,18],[1,3],[1,9]],
        [[1,7],[1,3],[1,21],[1,6]], [[1,12],[1,2],[1,8],[1,6]], [[1,5],[1,2],[1,20],[1,4]],
        [[1,9],[1,3],[1,15],[1,5]],
      ],
      render(fracs, S) {
        const sorted = [...fracs].sort((a, b) => a[0] / a[1] - b[0] / b[1]);
        const canonical = sorted.map(([n, d]) => `${n}/${d}`).join(', ');
        const pat = sorted.map(([n, d]) => `${n}\\s*\\/\\s*${d}`).join('[\\s,;]+');
        const rx = new RegExp(`^${pat}$`, 'i');
        return {
          promptHtml: `<p class="q-text">Arrange the fractions below in ASCENDING order. (Begin with the SMALLEST.)</p>
            <p class="q-text" style="margin-left:36px;font-size:17px;">${fracs.map(([n, d]) => S.frac(n, d)).join('&nbsp;&nbsp;,&nbsp;&nbsp;')}</p>`,
          diagramHtml: '',
          answer: [canonical, rx],
          solutionHtml: `<b>Answer: ${canonical}</b> — For unit fractions (same numerator 1), a larger denominator means a smaller fraction.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'slices',
      syllabusObj: [58, 68],
      variants: [
        ['Jamie', 12, 3, 4], ['Devon', 15, 2, 5], ['Maya', 16, 3, 4], ['Kiran', 18, 2, 3],
        ['Asha', 20, 3, 5], ['Liam', 12, 5, 6], ['Tasha', 16, 5, 8], ['Rohan', 18, 5, 6],
        ['Nadia', 20, 3, 4], ['Caleb', 15, 4, 5], ['Zara', 12, 2, 3], ['Tariq', 24, 5, 8],
        ['Priya', 18, 4, 9], ['Jaden', 16, 3, 8], ['Sonia', 20, 7, 10], ['Andre', 14, 4, 7],
      ],
      render([name, total, num, den], S) {
        const cols = total % 4 === 0 ? 4 : total % 3 === 0 ? 3 : 5;
        const rows = Math.ceil(total / cols);
        let slices = '';
        for (let i = 0; i < total; i++) {
          const c = i % cols, r = Math.floor(i / cols);
          const x = 18 + c * 48, y = 26 + r * 30;
          slices += `<g transform="translate(${x},${y})">
            <path d="M0 0 Q18 -14 36 0 Q18 14 0 0 Z" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
            <line x1="6" y1="0" x2="30" y2="0" stroke="#92400e" stroke-width="0.7"/>
          </g>`;
        }
        const ans = (total * num) / den;
        return {
          promptHtml: `<p class="q-text">${name} divides an orange into ${total} equal slices.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${cols * 48 + 26} ${rows * 30 + 20}" width="${Math.min(260, cols * 48 + 26)}" height="${rows * 30 + 20}" aria-label="${total} orange slices">${slices}</svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">${name} gives ${S.frac(num, den)} to a friend. How many slices does ${name} give to the friend?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} slices</b> — ${S.frac(num, den)} &times; ${total} = (${total} &divide; ${den}) &times; ${num} = ${total / den} &times; ${num} = <b>${ans}</b> slices.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [43, 94],
      variants: [
        [30, 10, 3], [25, 15, 3], [20, 20, 3], [40, 12, 3], [35, 17, 3], [28, 12, 3],
        [30, 22, 3], [26, 14, 4], [20, 16, 4], [36, 16, 4], [44, 16, 4], [32, 20, 4],
        [40, 10, 2], [35, 15, 2], [24, 16, 5], [15, 10, 5],
      ],
      render([p1, p2, cnt]) {
        const rem = 100 - p1 - p2;
        const xVal = rem / cnt;
        const W = 340, ox = 10, oy = 12, h = 44;
        const parts = [
          { w: (p1 / 100) * W, lbl: `${p1}%` },
          { w: (p2 / 100) * W, lbl: `${p2}%` },
          ...Array.from({ length: cnt }, () => ({ w: (xVal / 100) * W, lbl: '<i>x</i>%' })),
        ];
        let curX = ox, cells = '';
        for (const p of parts) {
          cells += `<rect x="${curX.toFixed(1)}" y="${oy}" width="${p.w.toFixed(1)}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${(curX + p.w / 2).toFixed(1)}" y="${oy + 27}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${p.lbl.replace(/<\/?i>/g, '')}</text>`;
          curX += p.w;
        }
        return {
          promptHtml: `<p class="q-text">The whole shape below is divided into the portions shown.</p>`,
          diagramHtml: `<svg viewBox="0 0 360 68" width="350" height="66" aria-label="Percentage bar">${cells}</svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">What number does <i>x</i> represent?</p>`,
          answer: xVal,
          solutionHtml: `<b>Answer: ${xVal}%</b> — Whole = 100%. Remaining = 100% &minus; (${p1}% + ${p2}%) = ${rem}%. Each <i>x</i> = ${rem}% &divide; ${cnt} = <b>${xVal}%</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94],
      variants: [
        ['Ms Mohammed', 'TV', 20, 520], ['Mr Singh', 'radio', 10, 340], ['Mrs Ali', 'bicycle', 25, 480],
        ['Mr Charles', 'microwave', 15, 400], ['Ms Persad', 'table', 20, 650], ['Mr Baptiste', 'chair', 10, 280],
        ['Mrs Ramkissoon', 'blender', 25, 240], ['Mr Thomas', 'speaker', 15, 600], ['Ms Joseph', 'fan', 20, 350],
        ['Mr Khan', 'tablet', 10, 850], ['Mrs George', 'printer', 25, 560], ['Mr Lewis', 'camera', 15, 800],
        ['Ms Peters', 'monitor', 20, 450], ['Mr Williams', 'grill', 30, 300], ['Mrs Maharaj', 'stove', 25, 960],
        ['Mr Edwards', 'guitar', 20, 740],
      ],
      render([person, item, pct, price]) {
        const ans = Number(((pct / 100) * price).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${person} is paying cash for the ${item} and receives a ${pct}% discount.</p>`,
          diagramHtml: `<svg viewBox="0 0 320 112" width="300" height="105" aria-label="${item} price tag">
            <rect x="20" y="14" width="112" height="76" rx="5" fill="#f3f4f6" stroke="#111" stroke-width="1.6"/>
            <rect x="30" y="24" width="92" height="54" rx="2" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="76" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${item.toUpperCase()}</text>
            <rect x="56" y="90" width="40" height="10" fill="#111"/>
            <line x1="132" y1="44" x2="174" y2="44" stroke="#111" stroke-width="1.2"/>
            <polygon points="174,24 306,24 306,72 174,72 162,48" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <circle cx="176" cy="48" r="3" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="242" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Cash Price</text>
            <text x="242" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="15.5" font-weight="700">$${price}</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">Calculate the amount of this discount.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2).replace(/\.00$/, '')}</b> — ${pct}% of $${price} = (${pct}/100) &times; $${price} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [134, 135],
      variants: [
        ['rope', 2.5], ['ribbon', 3.4], ['wire', 1.75], ['plank', 4.2],
        ['string', 0.85], ['pipe', 6.5], ['cloth', 2.25], ['hose', 5.8],
        ['tape', 1.4], ['chain', 3.05], ['cord', 7.2], ['pole', 2.65],
        ['fabric', 4.5], ['cable', 3.8], ['strip', 1.9], ['banner', 6.25],
      ],
      render([item, m]) {
        const ans = Math.round(m * 100);
        return {
          promptHtml: `<p class="q-text">A ${item} is ${m} m long. What is its length in centimetres?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — 1 m = 100 cm, so ${m} &times; 100 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'quarters',
      syllabusObj: [14, 15],
      variants: [
        ['Tori', 5], ['Amir', 10], ['Sasha', 20], ['Devin', 4], ['Nyla', 6], ['Kevin', 8],
        ['Rhea', 3], ['Jude', 7], ['Leah', 9], ['Omar', 12], ['Tara', 15], ['Mika', 2],
        ['Kofi', 11], ['Anya', 14], ['Rico', 25], ['Nia', 16],
      ],
      render([name, dollars]) {
        const ans = dollars * 4;
        return {
          promptHtml: `<p class="q-text">How many quarters (25&cent; coins) will ${name} get in exchange for a $${dollars}.00 note?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} quarters</b> — $1.00 = 4 quarters, so $${dollars}.00 = ${dollars} &times; 4 = <b>${ans}</b> quarters.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [88, 96],
      variants: [
        ['Sam', 'book', 3.75, 5.25], ['Rita', 'pen', 2.40, 3.85], ['Kyle', 'ball', 6.50, 9.25],
        ['Mina', 'hat', 12.25, 16.00], ['Joel', 'mug', 4.60, 7.10], ['Dina', 'toy', 8.35, 11.50],
        ['Nikhil', 'bag', 15.80, 21.00], ['Sera', 'watch', 24.50, 31.75], ['Carl', 'belt', 9.45, 13.20],
        ['Lina', 'scarf', 7.25, 10.60], ['Trey', 'cap', 5.85, 8.50], ['Gina', 'vase', 11.40, 15.75],
        ['Owen', 'lamp', 18.65, 24.00], ['Zoe', 'kite', 4.30, 6.95], ['Ian', 'puzzle', 6.75, 9.40],
        ['Faye', 'ruler', 1.85, 3.10],
      ],
      render([name, item, cost, sell]) {
        const ans = Number((sell - cost).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought a ${item} for $${cost.toFixed(2)}. ${name} sold it for $${sell.toFixed(2)}. How much profit was made?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Profit = Selling Price &minus; Cost Price = $${sell.toFixed(2)} &minus; $${cost.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [150, 153],
      variants: [
        [4, 2, 'twice'], [5, 2, 'twice'], [6, 2, 'twice'], [7, 2, 'twice'],
        [3, 2, 'twice'], [8, 2, 'twice'], [9, 2, 'twice'], [10, 2, 'twice'],
        [3, 3, 'three times'], [4, 3, 'three times'], [5, 3, 'three times'], [6, 3, 'three times'],
        [2, 4, 'four times'], [3, 4, 'four times'], [4, 4, 'four times'], [5, 4, 'four times'],
      ],
      render([w, mult, multWord], S) {
        const l = w * mult, ans = w * l;
        return {
          promptHtml: `<p class="q-text">The width of the rectangular card below is ${w} cm. The length, <i>x</i> cm, of the card is ${multWord} the width.</p>`,
          diagramHtml: S.rectDim('x cm', `${w} cm`) + `<p class="q-text" style="text-align:left;margin-top:4px;">Calculate the area of the card.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Length <i>x</i> = ${mult} &times; ${w} = ${l} cm. Area = ${l} &times; ${w} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', prefix: 'd =', unit: 'cm',
      syllabusObj: [142, 143],
      variants: [
        [40, 10, 7, 9, 6, 3], [45, 11, 8, 9, 7, 4], [50, 12, 8, 10, 8, 5], [38, 9, 6, 8, 6, 4],
        [42, 10, 7, 8, 7, 4], [48, 12, 9, 10, 6, 4], [52, 13, 8, 11, 7, 5], [36, 8, 6, 7, 6, 3],
        [44, 11, 7, 9, 6, 5], [46, 10, 9, 9, 7, 4], [54, 14, 9, 10, 8, 5], [39, 9, 7, 8, 5, 4],
        [47, 12, 7, 10, 7, 5], [51, 13, 9, 10, 7, 4], [43, 10, 8, 9, 6, 3], [49, 11, 8, 11, 7, 4],
      ],
      render([perim, sTop, sTR, sBR, sBot, sBL]) {
        const known = sTop + sTR + sBR + sBot + sBL;
        const d = perim - known;
        return {
          promptHtml: `<p class="q-text">A piece of board has the shape shown below. The perimeter of the board is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 280 156" width="265" height="148" aria-label="Hexagonal board">
            <polygon points="58,28 190,28 232,68 188,128 84,128 58,92" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="124" y="20" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sTop} cm</text>
            <text x="224" y="44" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sTR} cm</text>
            <text x="222" y="108" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sBR} cm</text>
            <text x="136" y="146" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sBot} cm</text>
            <text x="48" y="122" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sBL} cm</text>
            <text x="48" y="64" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">d cm</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">Calculate the length of the side marked <i>d</i> cm.</p>`,
          answer: d,
          solutionHtml: `<b>Answer: d = ${d} cm</b> — Known sides = ${sTop} + ${sTR} + ${sBR} + ${sBot} + ${sBL} = ${known} cm. <i>d</i> = ${perim} &minus; ${known} = <b>${d} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [170, 172],
      variants: [
        ['Indira', 'awoke', 'quarter past seven', 7, 15],
        ['Devon', 'ate breakfast', 'half past six', 6, 30],
        ['Maya', 'left home', 'quarter to eight', 7, 45],
        ['Rohan', 'reached school', 'twenty past eight', 8, 20],
        ['Asha', 'had lunch', 'quarter past twelve', 12, 15],
        ['Liam', 'started homework', 'half past four', 4, 30],
        ['Tasha', 'finished practice', 'quarter to six', 5, 45],
        ['Kiran', 'went to bed', 'ten past nine', 9, 10],
        ['Zara', 'caught the bus', 'twenty-five past seven', 7, 25],
        ['Caleb', 'met his friend', 'quarter past three', 3, 15],
        ['Nadia', 'began reading', 'half past ten', 10, 30],
        ['Tariq', 'left the library', 'quarter to five', 4, 45],
        ['Priya', 'started piano', 'five past four', 4, 5],
        ['Jaden', 'finished dinner', 'twenty to eight', 7, 40],
        ['Sonia', 'arrived at church', 'quarter past nine', 9, 15],
        ['Andre', 'walked his dog', 'half past five', 5, 30],
      ],
      render([name, verb, words, h, m], S) {
        const cx = 92, cy = 92, r = 76;
        let items = '';
        for (let hr = 1; hr <= 12; hr++) {
          const a = (hr * 30 - 90) * Math.PI / 180;
          items += `<line x1="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
          items += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 5.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${hr}</text>`;
        }
        const blankClock = `<svg viewBox="0 0 184 184" width="160" height="160" aria-label="Blank clock face">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          ${items}<circle cx="${cx}" cy="${cy}" r="4.2" fill="#111"/>
        </svg>`;
        const minMark = m / 5;
        const padM = String(m).padStart(2, '0');
        return {
          promptHtml: `<p class="q-text">${name} ${verb} at ${words}. Draw in the hands on the clock below to show the time ${name} ${verb}. <i>(Describe where each hand points below, then self-check with the solution clock.)</i></p>`,
          diagramHtml: blankClock,
          answer: null,
          solutionHtml: `<b>Answer: ${h}:${padM}</b> — Long minute hand pointing to <b>${minMark === 0 ? 12 : minMark}</b>; short hour hand ${m === 0 ? `on ${h}` : `between ${h} and ${h === 12 ? 1 : h + 1}`}.<div style="margin-top:8px;">${S.analogClock(h, m)}</div>`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text', unit: 'a.m.',
      syllabusObj: [171, 175],
      variants: [
        ['Sally', 8, 45, 30, 'half of an hour'], ['Kiran', 8, 30, 45, 'three-quarters of an hour'],
        ['Maya', 8, 15, 30, 'half of an hour'], ['Devon', 8, 50, 25, '25 minutes'],
        ['Asha', 8, 40, 35, '35 minutes'], ['Liam', 7, 55, 20, '20 minutes'],
        ['Tasha', 8, 25, 45, 'three-quarters of an hour'], ['Rohan', 8, 35, 40, '40 minutes'],
        ['Zara', 7, 45, 30, 'half of an hour'], ['Caleb', 8, 20, 50, '50 minutes'],
        ['Nadia', 8, 55, 30, 'half of an hour'], ['Tariq', 8, 10, 45, 'three-quarters of an hour'],
        ['Priya', 7, 50, 35, '35 minutes'], ['Jaden', 8, 45, 45, 'three-quarters of an hour'],
        ['Sonia', 8, 15, 55, '55 minutes'], ['Andre', 8, 30, 40, '40 minutes'],
      ],
      render([name, sh, sm, addM, delayWords]) {
        const tot = sh * 60 + sm + addM;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const sStr = `${sh}:${String(sm).padStart(2, '0')}`;
        const eStr = `${eh}:${String(em).padStart(2, '0')}`;
        const rx = new RegExp(`^0?${eh}\\s*[:.]\\s*${String(em).padStart(2, '0')}(\\s*a\\.?m\\.?)?$`, 'i');
        return {
          promptHtml: `<p class="q-text">School starts at ${sStr} a.m. ${name} arrived ${delayWords} late. What time did ${name} arrive at school?</p>`,
          diagramHtml: '',
          answer: [eStr, rx],
          solutionHtml: `<b>Answer: ${eStr} a.m.</b> — ${sStr} a.m. + ${addM} minutes = <b>${eStr} a.m.</b>`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [122, 124],
      variants: [
        ['env', '1 vertical line of symmetry'], ['iso_tri', '1 vertical line of symmetry'],
        ['rect', '2 lines of symmetry (1 vertical, 1 horizontal)'], ['sq', '4 lines of symmetry (vertical, horizontal, and 2 diagonals)'],
        ['arrow', '1 horizontal line of symmetry'], ['trap', '1 vertical line of symmetry'],
        ['kite', '1 vertical line of symmetry'], ['rhom', '2 lines of symmetry (along both diagonals)'],
        ['tshape', '1 vertical line of symmetry'], ['hshape', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['plus', '4 lines of symmetry'], ['house', '1 vertical line of symmetry'],
        ['chev', '1 vertical line of symmetry'], ['pent', '5 lines of symmetry'],
        ['hex', '6 lines of symmetry'], ['shield', '1 vertical line of symmetry'],
      ],
      render([kind, desc]) {
        const shapes = {
          env: ['<rect x="46" y="14" width="68" height="104" fill="#fff" stroke="#111" stroke-width="1.8"/><polyline points="46,14 80,66 114,14" fill="none" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="126" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri: ['<polygon points="80,14 34,114 126,114" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          rect: ['<rect x="24" y="34" width="112" height="64" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="22" x2="80" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="12" y1="66" x2="148" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          sq: ['<rect x="38" y="24" width="84" height="84" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="14" x2="80" y2="118" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="28" y1="66" x2="132" y2="66" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="30" y1="16" x2="130" y2="116" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="130" y1="16" x2="30" y2="116" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>'],
          arrow: ['<polygon points="22,48 92,48 92,28 138,66 92,104 92,84 22,84" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="12" y1="66" x2="148" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          trap: ['<polygon points="48,26 112,26 136,106 24,106" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="14" x2="80" y2="118" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          kite: ['<polygon points="80,12 120,48 80,120 40,48" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="4" x2="80" y2="128" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          rhom: ['<polygon points="80,18 132,66 80,114 28,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="18" y1="66" x2="142" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          tshape: ['<polygon points="28,22 132,22 132,48 94,48 94,114 66,114 66,48 28,48" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="12" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          hshape: ['<polygon points="34,18 58,18 58,54 102,54 102,18 126,18 126,114 102,114 102,78 58,78 58,114 34,114" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="22" y1="66" x2="138" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          plus: ['<polygon points="62,18 98,18 98,48 128,48 128,84 98,84 98,114 62,114 62,84 32,84 32,48 62,48" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="22" y1="66" x2="138" y2="66" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="30" y1="16" x2="130" y2="116" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/><line x1="130" y1="16" x2="30" y2="116" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,4"/>'],
          house: ['<polygon points="80,14 128,54 128,114 32,114 32,54" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          chev: ['<polygon points="80,16 130,66 130,114 80,68 30,114 30,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          pent: ['<polygon points="80,16 128,51 110,108 50,108 32,51" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="116" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="128" y1="51" x2="40" y2="82" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="32" y1="51" x2="120" y2="82" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="50" y1="108" x2="108" y2="30" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="110" y1="108" x2="52" y2="30" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>'],
          hex: ['<polygon points="80,16 124,41 124,91 80,116 36,91 36,41" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="28" y1="66" x2="132" y2="66" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="36" y1="41" x2="124" y2="91" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="124" y1="41" x2="36" y2="91" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="58" y1="28" x2="102" y2="104" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="102" y1="28" x2="58" y2="104" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>'],
          shield: ['<polygon points="36,18 124,18 124,74 80,116 36,74" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
        };
        const [body, symLines] = shapes[kind];
        return {
          promptHtml: `<p class="q-text">Draw the line or lines of symmetry in the plane shape below. <i>(State the number and direction of symmetry lines below, then check the solution diagram.)</i></p>`,
          diagramHtml: `<svg viewBox="0 0 160 132" width="150" height="124" aria-label="Symmetrical plane shape">${body}</svg>`,
          answer: null,
          solutionHtml: `<b>Answer: ${desc}.</b><div style="margin-top:6px;"><svg viewBox="0 0 160 132" width="140" height="116">${body}${symLines}</svg></div>`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        ['Sajani', 'North', 'CLOCKWISE', 'East'], ['Devon', 'North', 'CLOCKWISE', 'South'],
        ['Maya', 'North', 'CLOCKWISE', 'West'], ['Kiran', 'East', 'CLOCKWISE', 'South'],
        ['Asha', 'East', 'CLOCKWISE', 'West'], ['Liam', 'East', 'CLOCKWISE', 'North'],
        ['Tasha', 'South', 'CLOCKWISE', 'West'], ['Rohan', 'South', 'CLOCKWISE', 'North'],
        ['Zara', 'South', 'CLOCKWISE', 'East'], ['Caleb', 'West', 'CLOCKWISE', 'North'],
        ['Nadia', 'North', 'ANTI-CLOCKWISE', 'West'], ['Tariq', 'North', 'ANTI-CLOCKWISE', 'South'],
        ['Priya', 'North', 'ANTI-CLOCKWISE', 'East'], ['Jaden', 'East', 'ANTI-CLOCKWISE', 'North'],
        ['Sonia', 'South', 'ANTI-CLOCKWISE', 'East'], ['Andre', 'West', 'ANTI-CLOCKWISE', 'South'],
      ],
      render([name, st, dir, en]) {
        const idx = { North: 0, East: 1, South: 2, West: 3 };
        const diff = dir === 'CLOCKWISE' ? (idx[en] - idx[st] + 4) % 4 : (idx[st] - idx[en] + 4) % 4;
        const ans = diff * 90;
        return {
          promptHtml: `<p class="q-text">${name} is facing the ${st}. ${name} turns ${dir} to face the ${en}. Through how many degrees has ${name} turned?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — Turning ${dir.toLowerCase()} from ${st} to ${en} is ${diff} quarter-turn${diff === 1 ? '' : 's'} = ${diff} &times; 90&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', prefix: 'a =', unit: 'degrees',
      syllabusObj: [127, 128],
      variants: [
        [50], [40], [30], [60], [20], [46], [54], [36],
        [24], [64], [58], [32], [42], [28], [68], [48],
      ],
      render([known]) {
        const a = (90 - known) / 2;
        const ox = 48, oy = 132, len = 108;
        const ray = (deg) => {
          const rad = (deg * Math.PI) / 180;
          return [ox + len * Math.cos(rad), oy - len * Math.sin(rad)];
        };
        const r1 = ray(a), r2 = ray(2 * a);
        const lbl = (deg, dist) => {
          const rad = (deg * Math.PI) / 180;
          return [ox + dist * Math.cos(rad), oy - dist * Math.sin(rad)];
        };
        const l1 = lbl(a / 2, 74), l2 = lbl(1.5 * a, 74), l3 = lbl(2 * a + known / 2, 68);
        return {
          promptHtml: `<p class="q-text">In the diagram below, the two angles labelled &lsquo;<i>a</i>&rsquo; are equal. Calculate the value of &lsquo;<i>a</i>&rsquo;.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 150" width="200" height="142" aria-label="Right angle split into 3 angles">
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - len}" stroke="#111" stroke-width="1.6"/>
            <line x1="${ox}" y1="${oy}" x2="${ox + len}" y2="${oy}" stroke="#111" stroke-width="1.6"/>
            <line x1="${ox}" y1="${oy}" x2="${r1[0].toFixed(1)}" y2="${r1[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
            <line x1="${ox}" y1="${oy}" x2="${r2[0].toFixed(1)}" y2="${r2[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
            <rect x="${ox}" y="${oy - 15}" width="15" height="15" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="${l3[0].toFixed(1)}" y="${l3[1].toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
            <text x="${l2[0].toFixed(1)}" y="${l2[1].toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">a</text>
            <text x="${l1[0].toFixed(1)}" y="${(l1[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">a</text>
          </svg>`,
          answer: a,
          solutionHtml: `<b>Answer: a = ${a}&deg;</b> — Right angle = 90&deg;. 2<i>a</i> = 90&deg; &minus; ${known}&deg; = ${90 - known}&deg;, so <i>a</i> = ${90 - known}&deg; &divide; 2 = <b>${a}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number', unit: 'children',
      syllabusObj: [179, 180],
      variants: [
        [[5,3,2,4,1], 14, 0, 2], [[6,4,2,5,3], 12, 0, 2], [[4,5,1,3,2], 15, 1, 2], [[5,2,3,6,1], 10, 3, 1],
        [[6,3,4,2,1], 8, 0, 3], [[3,5,2,6,4], 16, 3, 2], [[5,4,1,3,2], 11, 0, 4], [[4,6,3,5,1], 9, 1, 4],
        [[6,2,5,3,1], 13, 2, 1], [[5,3,4,6,2], 12, 3, 4], [[4,5,2,6,1], 14, 3, 2], [[6,4,1,5,2], 10, 0, 2],
        [[5,2,4,3,1], 18, 0, 3], [[3,6,2,4,1], 15, 1, 4], [[6,5,3,4,2], 11, 0, 2], [[5,4,2,6,1], 16, 3, 2],
      ],
      render([cnts, scale, iA, iB]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const ox = 20, baseY = 148, bw = 20, bh = 20, gap = 48;
        let blocks = '';
        cnts.forEach((c, idx) => {
          const x = ox + idx * gap;
          for (let k = 0; k < c; k++) {
            const y = baseY - (k + 1) * bh;
            blocks += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
              <circle cx="${x + 6}" cy="${y + 6}" r="1" fill="#444"/><circle cx="${x + 14}" cy="${y + 6}" r="1" fill="#444"/>
              <circle cx="${x + 10}" cy="${y + 10}" r="1" fill="#444"/><circle cx="${x + 6}" cy="${y + 14}" r="1" fill="#444"/><circle cx="${x + 14}" cy="${y + 14}" r="1" fill="#444"/>`;
          }
          blocks += `<text x="${x + 10}" y="${baseY + 14}" text-anchor="end" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(-40 ${x + 10} ${baseY + 14})">${days[idx]}</text>`;
        });
        const diffBlocks = cnts[iA] - cnts[iB];
        const ans = diffBlocks * scale;
        return {
          promptHtml: `<p class="q-text">The graph below shows the number of children buying ice-cream from Monday to Friday.</p>`,
          diagramHtml: `<svg viewBox="0 0 380 206" width="365" height="198" aria-label="Ice cream pictograph">
            ${blocks}
            <line x1="12" y1="${baseY}" x2="256" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
            <rect x="266" y="42" width="106" height="62" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <text x="319" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">KEY</text>
            <rect x="275" y="70" width="16" height="16" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
            <text x="296" y="80" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">represents</text>
            <text x="296" y="94" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${scale} children</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">How many MORE children bought ice-cream on ${days[iA]} than on ${days[iB]}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} children</b> — Difference = (${cnts[iA]} &minus; ${cnts[iB]}) = ${diffBlocks} squares &times; ${scale} = <b>${ans}</b> children.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', prefix: 'x =', unit: 'degrees',
      syllabusObj: [126, 180],
      variants: [
        [90, 120, 85], [90, 110, 95], [90, 130, 75], [90, 105, 80], [90, 125, 70], [90, 115, 90],
        [90, 135, 65], [90, 100, 110], [90, 140, 80], [90, 95, 105], [90, 115, 85], [90, 120, 95],
        [90, 130, 85], [90, 105, 115], [90, 125, 90], [90, 110, 100],
      ],
      render([a1, a2, a3]) {
        const x = 360 - (a1 + a2 + a3);
        const cx = 104, cy = 96, r = 74;
        const angles = [a1, a2, a3, x];
        const names = ['Cricket', 'Basketball', 'Football', 'Tennis'];
        let cur = -90, lines = '', labels = '';
        angles.forEach((deg, i) => {
          const aStart = (cur * Math.PI) / 180;
          const aMid = ((cur + deg / 2) * Math.PI) / 180;
          lines += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(aStart)).toFixed(1)}" y2="${(cy + r * Math.sin(aStart)).toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
          const lx = cx + (r * 0.56) * Math.cos(aMid), ly = cy + (r * 0.56) * Math.sin(aMid);
          const dLbl = i === 0 ? '' : i === 3 ? 'x°' : `${deg}°`;
          labels += `<text x="${lx.toFixed(1)}" y="${(ly - 2).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${names[i]}</text>
            ${dLbl ? `<text x="${lx.toFixed(1)}" y="${(ly + 12).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">${dLbl}</text>` : ''}`;
          cur += deg;
        });
        return {
          promptHtml: `<p class="q-text">The pie chart below shows the favourite sports of the students of Standard 4.</p>`,
          diagramHtml: `<svg viewBox="0 0 208 192" width="198" height="184" aria-label="Sports pie chart">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${lines}
            <rect x="${cx}" y="${cy - 13}" width="13" height="13" fill="none" stroke="#111" stroke-width="1.2"/>
            ${labels}
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">The angle for tennis is <i>x</i>&deg;. Calculate the value of <i>x</i>.</p>`,
          answer: x,
          solutionHtml: `<b>Answer: x = ${x}&deg;</b> — Full circle = 360&deg;. <i>x</i> = 360&deg; &minus; (${a1}&deg; + ${a2}&deg; + ${a3}&deg;) = 360&deg; &minus; ${a1 + a2 + a3}&deg; = <b>${x}&deg;</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [51, 66, 67],
      variants: [
        [16,1,5, 2,7,10], [10,1,2, 1,3,4], [12,3,5, 2,1,10], [13,1,3, 3,1,3],
        [14,2,5, 2,2,5], [11,1,4, 2,1,4], [15,3,4, 2,5,8], [9,1,3, 2,1,3],
        [17,1,2, 3,1,2], [18,2,3, 2,1,3], [11,2,3, 1,2,3], [13,1,2, 2,1,4],
        [14,2,3, 3,2,3], [12,1,2, 2,1,2], [16,1,2, 2,3,4], [15,3,5, 3,9,10],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const imp1 = w1 * d1 + n1, imp2 = w2 * d2 + n2;
        const ans = Math.round((imp1 * d2) / (d1 * imp2));
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:40px;font-size:17.5px;">${S.mixed(w1, n1, d1)} &divide; ${S.mixed(w2, n2, d2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${S.frac(imp1, d1)} &divide; ${S.frac(imp2, d2)} = ${S.frac(imp1, d1)} &times; ${S.frac(d2, imp2)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'marbles',
      syllabusObj: [31],
      variants: [
        ['Ravi', 'Scott', 56, 2, 'half'], ['Devon', 'Kiran', 64, 2, 'half'],
        ['Maya', 'Asha', 48, 2, 'half'], ['Liam', 'Tariq', 72, 3, 'one-third'],
        ['Zara', 'Nadia', 60, 3, 'one-third'], ['Jaden', 'Andre', 80, 4, 'one-quarter'],
        ['Priya', 'Sonia', 44, 2, 'half'], ['Caleb', 'Rohan', 84, 3, 'one-third'],
        ['Tasha', 'Indira', 96, 4, 'one-quarter'], ['Omar', 'Kyle', 52, 2, 'half'],
        ['Nia', 'Leah', 75, 3, 'one-third'], ['Joel', 'Carl', 68, 2, 'half'],
        ['Rhea', 'Dina', 88, 4, 'one-quarter'], ['Sam', 'Ian', 90, 3, 'one-third'],
        ['Mina', 'Gina', 76, 2, 'half'], ['Trey', 'Owen', 64, 4, 'one-quarter'],
      ],
      render([n1, n2, cnt, den, word]) {
        const second = cnt / den, ans = cnt + second;
        return {
          promptHtml: `<p class="q-text">${n1} has ${cnt} marbles. ${n2} has ${word} as many as ${n1}. How many marbles do they have ALTOGETHER?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} marbles</b> — ${n2} has ${cnt} &divide; ${den} = ${second} marbles. Altogether = ${cnt} + ${second} = <b>${ans}</b> marbles.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'pages',
      syllabusObj: [24, 98],
      variants: [
        ['Anna', 'Kevin', 10, 7, 140], ['Maya', 'Devon', 9, 5, 125], ['Asha', 'Rohan', 8, 5, 110],
        ['Zara', 'Liam', 12, 7, 105], ['Priya', 'Caleb', 11, 6, 120], ['Nadia', 'Tariq', 9, 4, 112],
        ['Tasha', 'Jaden', 7, 4, 100], ['Sonia', 'Andre', 10, 9, 135], ['Leah', 'Omar', 12, 5, 95],
        ['Rhea', 'Joel', 8, 3, 96], ['Dina', 'Kyle', 11, 8, 128], ['Nia', 'Sam', 15, 7, 112],
        ['Gina', 'Carl', 13, 6, 108], ['Mina', 'Ian', 9, 7, 119], ['Faye', 'Trey', 14, 9, 126],
        ['Zoe', 'Owen', 10, 6, 150],
      ],
      render([n1, n2, r1, r2, kPages]) {
        const sets = kPages / r2, ans = sets * r1;
        return {
          promptHtml: `<p class="q-text">In a speed-reading competition, ${n1} read ${r1} pages for every ${r2} pages that ${n2} read. At the end of the competition, ${n2} read ${kPages} pages. How many pages did ${n1} read?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pages</b> — ${kPages} &divide; ${r2} = ${sets} groups. ${n1} read ${sets} &times; ${r1} = <b>${ans}</b> pages.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57, 69],
      variants: [
        ['Tom', 1, 3, 3, 5], ['Devon', 1, 4, 2, 5], ['Maya', 1, 3, 1, 4], ['Kiran', 2, 5, 1, 4],
        ['Asha', 1, 2, 1, 5], ['Liam', 1, 6, 3, 5], ['Tasha', 1, 4, 3, 8], ['Rohan', 2, 7, 1, 2],
        ['Zara', 1, 3, 2, 7], ['Caleb', 1, 5, 3, 8], ['Nadia', 1, 6, 5, 8], ['Tariq', 2, 9, 1, 2],
        ['Priya', 1, 4, 2, 7], ['Jaden', 1, 5, 5, 12], ['Sonia', 3, 10, 1, 4], ['Andre', 1, 3, 4, 9],
      ],
      render([name, n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const den = (d1 * d2) / gcd(d1, d2);
        const sumN = n1 * (den / d1) + n2 * (den / d2);
        const remN = den - sumN;
        const g = gcd(remN, den);
        const rn = remN / g, rd = den / g;
        return {
          promptHtml: `<p class="q-text">${name} sets out on a journey of 1 km. ${name} ran ${S.frac(n1, d1)} km and then walked ${S.frac(n2, d2)} km. What fraction of the journey did ${name} still have to travel to complete 1 km?</p>`,
          diagramHtml: '',
          answer: { str: `${rn}/${rd}`, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rn}/${rd}</b> — Travelled = ${S.frac(n1, d1)} + ${S.frac(n2, d2)} = ${S.frac(sumN, den)}. Remaining = 1 &minus; ${S.frac(sumN, den)} = <b>${S.frac(rn, rd)}</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'weeks',
      syllabusObj: [31, 41],
      variants: [
        ['Paul', 15, 2, 1], ['Devon', 12, 2, 1], ['Maya', 18, 2, 1], ['Kiran', 16, 3, 1],
        ['Asha', 20, 3, 1], ['Liam', 15, 4, 1], ['Tasha', 14, 2, 1], ['Rohan', 16, 2, 1],
        ['Zara', 20, 4, 1], ['Caleb', 15, 3, 2], ['Nadia', 18, 4, 2], ['Tariq', 13, 3, 1],
        ['Priya', 17, 2, 1], ['Jaden', 19, 3, 1], ['Sonia', 21, 2, 1], ['Andre', 14, 3, 1],
      ],
      render([name, total, pres, abs]) {
        const cycle = pres + abs;
        const full = Math.floor(total / cycle), rem = total % cycle;
        const ans = full * pres + Math.min(rem, pres);
        return {
          promptHtml: `<p class="q-text">There were ${total} weeks in the school term. ${name} went to school for the first ${pres} weeks and was absent the next ${abs === 1 ? 'week' : `${abs} weeks`}. This pattern was repeated throughout the whole term. For how many weeks was ${name} present during the term?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} weeks</b> — Each cycle is ${pres} + ${abs} = ${cycle} weeks. ${total} &divide; ${cycle} = ${full} full cycle${full === 1 ? '' : 's'}${rem ? ` + ${rem} week${rem === 1 ? '' : 's'}` : ''}. Present = ${full} &times; ${pres}${rem ? ` + ${Math.min(rem, pres)}` : ''} = <b>${ans}</b> weeks.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Sign (> or <)' },
        { key: 'b', label: '(b) Difference' },
      ],
      syllabusObj: [48, 57],
      variants: [
        [3,4, 2,3], [2,3, 3,5], [5,6, 3,4], [3,5, 2,3], [4,5, 3,4], [2,5, 1,2],
        [5,8, 1,2], [3,8, 2,5], [7,8, 5,6], [2,3, 5,8], [5,7, 3,4], [4,7, 1,2],
        [5,9, 2,3], [7,10, 2,3], [5,6, 7,9], [3,4, 4,5],
      ],
      render([n1, d1, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const a1 = n1 * (lcm / d1), a2 = n2 * (lcm / d2);
        const sign = a1 > a2 ? '>' : '<';
        const diffN = Math.abs(a1 - a2), g = gcd(diffN, lcm);
        const dn = diffN / g, dd = lcm / g;
        return {
          promptHtml: `<p class="q-text">(a) Write in the box below the sign, <b>&gt;</b> or <b>&lt;</b>, that CORRECTLY completes the number sentence.</p>
            <p class="q-text" style="margin-left:54px;font-size:17px;">${S.frac(n1, d1)} &nbsp;<span style="display:inline-block;width:28px;height:28px;border:1.5px solid #111;vertical-align:middle;"></span>&nbsp; ${S.frac(n2, d2)}</p>
            <p class="q-text">(b) Find the difference between ${S.frac(n1, d1)} and ${S.frac(n2, d2)}.</p>`,
          diagramHtml: '',
          answer: { a: sign, b: { str: `${dn}/${dd}`, dec: dn / dd } },
          solutionHtml: `<b>Answer:</b> (a) <b>${sign}</b> (${S.frac(a1, lcm)} ${sign} ${S.frac(a2, lcm)}). &nbsp; (b) Difference = ${S.frac(Math.max(a1, a2), lcm)} &minus; ${S.frac(Math.min(a1, a2), lcm)} = <b>${S.frac(dn, dd)}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Percentage', unit: '%' },
        { key: 'b', label: '(b) Fraction (lowest term)' },
      ],
      syllabusObj: [47, 72, 91],
      variants: [
        [2,3, '66 2/3', 200/3, '0.005', 1, 200], [1,3, '33 1/3', 100/3, '0.025', 1, 40],
        [1,6, '16 2/3', 50/3, '0.004', 1, 250], [5,6, '83 1/3', 250/3, '0.008', 1, 125],
        [3,8, '37.5', 37.5, '0.015', 3, 200], [5,8, '62.5', 62.5, '0.02', 1, 50],
        [7,8, '87.5', 87.5, '0.04', 1, 25], [1,8, '12.5', 12.5, '0.05', 1, 20],
        [3,4, '75', 75, '0.075', 3, 40], [2,5, '40', 40, '0.125', 1, 8],
        [4,5, '80', 80, '0.002', 1, 500], [3,5, '60', 60, '0.06', 3, 50],
        [7,20, '35', 35, '0.08', 2, 25], [9,20, '45', 45, '0.012', 3, 250],
        [3,25, '12', 12, '0.035', 7, 200], [11,20, '55', 55, '0.016', 2, 125],
      ],
      render([fn, fd, pctStr, pctDec, decStr, dn, dd], S) {
        return {
          promptHtml: `<p class="q-text">Complete the table below by writing in the CORRECT percentage at (a) and fraction at (b).</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Fraction<br>(lowest term)</th><th>Percentage</th><th>Decimal</th></tr>
              <tr><td>${S.frac(fn, fd)}</td><td>(a) ______ %</td><td style="background:#cbd5e1;"></td></tr>
              <tr><td>(b) ______</td><td style="background:#cbd5e1;"></td><td>${decStr}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: { str: pctStr, dec: pctDec }, b: { str: `${dn}/${dd}`, dec: dn / dd } },
          solutionHtml: `<b>Answer:</b> (a) ${S.frac(fn, fd)} &times; 100% = <b>${pctStr}%</b>. &nbsp; (b) ${decStr} = <b>${S.frac(dn, dd)}</b> in lowest terms.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a) 1st missing number' },
        { key: 'a2', label: '(a) 2nd missing number' },
        { key: 'b', label: '(b) Target term' },
      ],
      syllabusObj: [12, 37, 38],
      variants: [
        ['sq', 0, 1, 9, 'NINTH'], ['sq', 1, 1, 8, 'EIGHTH'], ['sq', 0, 2, 8, 'EIGHTH'],
        ['sq', 2, 1, 9, 'NINTH'], ['sq', 0, 1, 10, 'TENTH'], ['sq', 0, 1, 11, 'ELEVENTH'],
        ['sq', 0, 1, 12, 'TWELFTH'], ['sq', 3, 1, 8, 'EIGHTH'], ['sq', 5, 1, 9, 'NINTH'],
        ['sq', 0, 3, 7, 'SEVENTH'], ['sq', 1, 2, 8, 'EIGHTH'], ['sq', 4, 1, 10, 'TENTH'],
        ['sq', 10, 1, 8, 'EIGHTH'], ['sq', 2, 2, 7, 'SEVENTH'], ['sq', 0, 1, 7, 'SEVENTH'],
        ['sq', 6, 1, 9, 'NINTH'],
      ],
      render([_kind, offset, mult, targetN, targetWord]) {
        const term = (n) => mult * n * n + offset;
        const seq = [term(1), term(2), term(3), '', '', term(6)];
        const a1 = term(4), a2 = term(5), b = term(targetN);
        const ruleDesc = (mult === 1 ? 'n&sup2;' : `${mult}n&sup2;`) + (offset ? ` + ${offset}` : '');
        return {
          promptHtml: `<p class="q-text">Study the number pattern below.</p>
            <table class="exam-table" style="width:90%;">
              <tr>${seq.map((v) => `<td style="width:16.6%;font-weight:700;">${v === '' ? '&nbsp;' : v}</td>`).join('')}</tr>
            </table>
            <p class="q-text">(a) Write in the TWO missing numbers.</p>
            <p class="q-text">(b) What is the ${targetWord} number in this number pattern?</p>`,
          diagramHtml: '',
          answer: { a1, a2, b },
          solutionHtml: `<b>Answer:</b> Pattern rule is <b>${ruleDesc}</b>. (a) 4th = <b>${a1}</b>, 5th = <b>${a2}</b>. &nbsp; (b) ${targetN}th = <b>${b}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'servings',
      syllabusObj: [156, 162],
      variants: [
        ['soup', 7, 1, 2, 375], ['juice', 6, 0, 1, 250], ['soup', 4, 1, 2, 300], ['punch', 9, 0, 1, 450],
        ['soup', 5, 1, 4, 350], ['tea', 8, 1, 2, 250], ['soup', 6, 3, 4, 375], ['juice', 5, 0, 1, 200],
        ['soup', 3, 3, 4, 250], ['punch', 7, 1, 5, 400], ['soup', 8, 1, 4, 275], ['tea', 4, 1, 2, 150],
        ['soup', 9, 3, 4, 325], ['juice', 6, 1, 2, 250], ['soup', 5, 1, 2, 275], ['punch', 10, 1, 2, 350],
      ],
      render([item, w, n, d, cupMl], S) {
        const totalMl = Math.round((w + (n ? n / d : 0)) * 1000);
        const ans = Math.round(totalMl / cupMl);
        const lHtml = n ? S.mixed(w, n, d) : String(w);
        const lSvg = n ? `${w} ${n}/${d} L` : `${w} L`;
        return {
          promptHtml: `<p class="q-text">A food vendor made ${lHtml} litres of ${item} for sale. She sells the ${item} in servings of ${cupMl} ml.</p>`,
          diagramHtml: `<svg viewBox="0 0 280 96" width="265" height="92" aria-label="Pot and cup">
            <rect x="24" y="24" width="118" height="58" rx="6" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <ellipse cx="83" cy="24" rx="59" ry="9" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
            <path d="M24 34 Q10 34 10 46 Q10 58 24 58" fill="none" stroke="#111" stroke-width="1.6"/>
            <path d="M142 34 Q156 34 156 46 Q156 58 142 58" fill="none" stroke="#111" stroke-width="1.6"/>
            <text x="83" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${lSvg}</text>
            <polygon points="196,42 252,42 244,82 204,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="224" cy="42" rx="28" ry="5" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <text x="224" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${cupMl} ml</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">How many servings of ${item} can she get from the ${lHtml} litres?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} servings</b> — ${lHtml} L = ${totalMl.toLocaleString()} ml. Servings = ${totalMl.toLocaleString()} &divide; ${cupMl} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'kg',
      syllabusObj: [87, 99, 168],
      variants: [
        ['Jane', 'Nora', 51.4, 5.6], ['Maya', 'Asha', 62.8, 4.4], ['Kiran', 'Devon', 74.6, 6.2],
        ['Zara', 'Nadia', 48.2, 3.8], ['Liam', 'Tariq', 68.4, 7.6], ['Priya', 'Sonia', 55.0, 4.2],
        ['Tasha', 'Indira', 59.6, 5.2], ['Rohan', 'Caleb', 71.8, 6.8], ['Leah', 'Nia', 46.4, 3.6],
        ['Rhea', 'Dina', 53.2, 4.8], ['Jaden', 'Andre', 79.0, 8.4], ['Gina', 'Mina', 61.6, 5.0],
        ['Sam', 'Kyle', 66.2, 4.6], ['Joel', 'Carl', 73.4, 7.2], ['Faye', 'Zoe', 49.8, 3.4],
        ['Trey', 'Owen', 82.6, 6.4],
      ],
      render([n1, n2, total, diff]) {
        const ans = Number(((total - diff) / 2).toFixed(1));
        return {
          promptHtml: `<p class="q-text">The combined weight of ${n1} and ${n2} is ${total.toFixed(1)} kg. If ${n1} is ${diff.toFixed(1)} kg heavier than ${n2}, how much does ${n2} weigh?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(1)} kg</b> — Remove the extra ${diff.toFixed(1)} kg: ${total.toFixed(1)} &minus; ${diff.toFixed(1)} = ${(total - diff).toFixed(1)} kg. ${n2} = ${(total - diff).toFixed(1)} &divide; 2 = <b>${ans.toFixed(1)} kg</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length of PQ', unit: 'cm' },
        { key: 'b', label: '(b) Perimeter of new shape', unit: 'cm' },
      ],
      syllabusObj: [115, 142],
      variants: [
        [21, 2], [24, 2], [27, 2], [18, 2], [30, 2], [33, 2], [36, 2], [15, 2],
        [39, 2], [42, 2], [45, 2], [48, 2], [21, 3], [24, 3], [27, 3], [30, 3],
      ],
      render([perim, k]) {
        const s = perim / 3;
        const outerEdges = k + 2;
        const newPerim = s * outerEdges;
        const diag2 = k === 2
          ? `<polygon points="210,16 280,56 210,96" fill="none" stroke="#111" stroke-width="1.6"/>
             <polygon points="280,56 280,136 210,96" fill="none" stroke="#111" stroke-width="1.6"/>`
          : `<polygon points="184,96 224,26 264,96" fill="none" stroke="#111" stroke-width="1.6"/>
             <polygon points="224,26 304,26 264,96" fill="none" stroke="#111" stroke-width="1.6"/>
             <polygon points="264,96 304,26 344,96" fill="none" stroke="#111" stroke-width="1.6"/>`;
        return {
          promptHtml: `<p class="q-text">The sides of triangle PQR are equal in length. The perimeter of PQR is ${perim} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 360 156" width="340" height="148" aria-label="Equilateral triangle and combined shape">
            <polygon points="36,118 118,118 77,46" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="74" y1="113" x2="74" y2="123" stroke="#111" stroke-width="1.2"/><line x1="80" y1="113" x2="80" y2="123" stroke="#111" stroke-width="1.2"/>
            <line x1="52" y1="80" x2="61" y2="85" stroke="#111" stroke-width="1.2"/><line x1="55" y1="75" x2="64" y2="80" stroke="#111" stroke-width="1.2"/>
            <line x1="93" y1="85" x2="102" y2="80" stroke="#111" stroke-width="1.2"/><line x1="90" y1="80" x2="99" y2="75" stroke="#111" stroke-width="1.2"/>
            <text x="77" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">R</text>
            <text x="24" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
            <text x="130" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Q</text>
            ${diag2}
            <text x="255" y="150" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Diagram II</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) What is the length of PQ?</p>
          <p class="q-text" style="text-align:left;">(b) ${k === 2 ? 'Two' : 'Three'} triangles identical to PQR are combined as shown in Diagram II to form a new shape. Find the perimeter of the new shape.</p>`,
          answer: { a: s, b: newPerim },
          solutionHtml: `<b>Answer:</b> (a) PQ = ${perim} &divide; 3 = <b>${s} cm</b>. &nbsp; (b) The outer boundary has ${outerEdges} equal sides: ${outerEdges} &times; ${s} = <b>${newPerim} cm</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of base B', unit: 'cm²' },
        { key: 'b', label: '(b) Depth of tank', unit: 'cm' },
        { key: 'c', label: '(c) Area of side A', unit: 'cm²' },
      ],
      syllabusObj: [150, 160, 162],
      variants: [
        [60, 30, 40], [50, 20, 30], [80, 25, 40], [70, 30, 20],
        [60, 25, 30], [50, 30, 40], [80, 30, 25], [90, 20, 30],
        [40, 25, 30], [60, 40, 25], [75, 20, 40], [50, 40, 35],
        [80, 20, 45], [60, 35, 20], [50, 25, 36], [70, 40, 30],
      ],
      render([L, W, H]) {
        const vol = L * W * H, baseA = L * W, sideA = W * H;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">The volume of the cuboid fish tank shown below is ${fmt(vol)} cm&sup3;.</p>`,
          diagramHtml: `<svg viewBox="0 0 320 128" width="305" height="122" aria-label="Cuboid fish tank">
            <polygon points="28,96 76,68 258,68 210,96" fill="#9ca3af" stroke="#111" stroke-width="1.2"/>
            <polygon points="28,46 76,18 76,68 28,96" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
            <rect x="28" y="46" width="182" height="50" fill="none" stroke="#111" stroke-width="1.4"/>
            <rect x="76" y="18" width="182" height="50" fill="none" stroke="#111" stroke-width="1.1"/>
            <line x1="28" y1="46" x2="76" y2="18" stroke="#111" stroke-width="1.3"/>
            <line x1="210" y1="46" x2="258" y2="18" stroke="#111" stroke-width="1.3"/>
            <line x1="210" y1="96" x2="258" y2="68" stroke="#111" stroke-width="1.3"/>
            <text x="52" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
            <text x="145" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
            <text x="119" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${L} cm</text>
            <text x="260" y="96" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} cm</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) What is the area of its base labelled B?</p>
          <p class="q-text" style="text-align:left;">(b) How deep is the fish tank?</p>
          <p class="q-text" style="text-align:left;">(c) Calculate the area of the shaded side A.</p>`,
          answer: { a: baseA, b: H, c: sideA },
          solutionHtml: `<b>Answer:</b> (a) Base B = ${L} &times; ${W} = <b>${baseA} cm&sup2;</b>. &nbsp; (b) Depth = ${fmt(vol)} &divide; ${baseA} = <b>${H} cm</b>. &nbsp; (c) Side A = ${W} &times; ${H} = <b>${sideA} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of missing item', prefix: '$' },
        { key: 'b', label: '(b) VAT on total bill', prefix: '$' },
        { key: 'c', label: '(c) TOTAL cost after VAT', prefix: '$' },
      ],
      syllabusObj: [88, 95, 97],
      variants: [
        ['Chelsea', 'Reflex Clothing Store', 1, 'Track Pants', 55, 3, 'T-shirts', 20, 5, 'Handkerchiefs', 4, 15],
        ['Devon', 'Island Sports Store', 1, 'Shorts', 45, 4, 'T-shirts', 25, 3, 'Socks', 5, 15],
        ['Maya', 'Sunburst Boutique', 2, 'Skirts', 40, 3, 'Blouses', 30, 4, 'Ribbons', 5, 15],
        ['Kiran', 'Metro Outfitters', 1, 'Jeans', 80, 2, 'Polos', 35, 5, 'Caps', 6, 15],
        ['Asha', 'Crown Fashions', 1, 'Dress', 75, 4, 'Scarves', 15, 5, 'Hairpins', 5, 15],
        ['Liam', 'Peak Athletics', 2, 'Jerseys', 45, 3, 'Shorts', 20, 4, 'Wristbands', 5, 15],
        ['Zara', 'Trendy Wear', 1, 'Jacket', 90, 3, 'Tops', 25, 5, 'Clips', 3, 15],
        ['Rohan', 'City Style', 2, 'Shirts', 35, 3, 'Belts', 20, 5, 'Ties', 10, 15],
        ['Tasha', 'Coral Apparel', 1, 'Sweater', 65, 4, 'T-shirts', 15, 5, 'Socks', 7, 15],
        ['Caleb', 'Apex Clothing', 1, 'Trousers', 70, 3, 'Vests', 20, 2, 'Caps', 15, 15],
        ['Nadia', 'Harbour Trends', 2, 'Cardigans', 40, 3, 'Scarves', 20, 4, 'Pins', 5, 12.5],
        ['Tariq', 'Elite Sports', 1, 'Tracksuit', 85, 3, 'T-shirts', 25, 4, 'Socks', 5, 15],
        ['Priya', 'Breeze Boutique', 1, 'Blazer', 95, 2, 'Blouses', 30, 5, 'Handkerchiefs', 5, 15],
        ['Jaden', 'Metro Sports', 2, 'Shorts', 30, 4, 'T-shirts', 20, 5, 'Headbands', 4, 12.5],
        ['Sonia', 'Classic Wear', 1, 'Coat', 80, 3, 'Gloves', 20, 4, 'Socks', 5, 12.5],
        ['Andre', 'Prime Outfitters', 1, 'Jeans', 60, 5, 'T-shirts', 20, 4, 'Handkerchiefs', 5, 15],
      ],
      render([name, store, q1, i1, p1, q2, i2, p2, q3, i3, p3, vatPct]) {
        const c1 = q1 * p1, c2 = q2 * p2, c3 = q3 * p3;
        const sub = c1 + c2 + c3;
        const vat = Number(((sub * vatPct) / 100).toFixed(2));
        const tot = Number((sub + vat).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought some items at ${store}. The bill is shown below. Some values are not stated.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th colspan="4">${store}</th></tr>
              <tr><th>Quantity</th><th>Item</th><th>Unit Cost</th><th>Cost</th></tr>
              <tr><td>${q1}</td><td>${i1}</td><td>@ $${p1.toFixed(2)}</td><td>$${c1.toFixed(2)}</td></tr>
              <tr><td>${q2}</td><td>${i2}</td><td>@ $${p2.toFixed(2)}</td><td><b>[ &nbsp;&nbsp;&nbsp;&nbsp; ]</b></td></tr>
              <tr><td>${q3}</td><td>${i3}</td><td>@ $${p3.toFixed(2)}</td><td>$${c3.toFixed(2)}</td></tr>
              <tr><td colspan="3" style="text-align:right;"><b>Total before VAT</b></td><td><b>$${sub.toFixed(2)}</b></td></tr>
              <tr><td colspan="3" style="text-align:right;"><b>VAT ${vatPct}%</b></td><td><b>[ &nbsp;&nbsp;&nbsp;&nbsp; ]</b></td></tr>
              <tr><td colspan="3" style="text-align:right;"><b>Total Cost after VAT</b></td><td><b>[ &nbsp;&nbsp;&nbsp;&nbsp; ]</b></td></tr>
            </table>
            <p class="q-text">Calculate: (a) the cost of the ${q2} ${i2}, &nbsp; (b) the VAT on the total bill, &nbsp; (c) the TOTAL cost after VAT.</p>`,
          diagramHtml: '',
          answer: { a: c2, b: vat, c: tot },
          solutionHtml: `<b>Answer:</b> (a) ${q2} &times; $${p2.toFixed(2)} = <b>$${c2.toFixed(2)}</b>. &nbsp; (b) ${vatPct}% of $${sub.toFixed(2)} = <b>$${vat.toFixed(2)}</b>. &nbsp; (c) $${sub.toFixed(2)} + $${vat.toFixed(2)} = <b>$${tot.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Diameter', unit: 'cm' },
        { key: 'b', label: '(b) Length L', unit: 'cm' },
        { key: 'c', label: '(c) Circles needed', unit: 'circles' },
      ],
      syllabusObj: [108, 137],
      variants: [
        ['Shae', 20, 1.5, 18], ['Maya', 15, 2, 20], ['Devon', 24, 1.25, 15], ['Kiran', 18, 2.5, 25],
        ['Asha', 16, 1.5, 21], ['Liam', 22, 2, 24], ['Tasha', 14, 3, 24], ['Rohan', 25, 1.2, 24],
        ['Zara', 20, 2.5, 30], ['Caleb', 12, 3.5, 28], ['Nadia', 18, 1.5, 15], ['Tariq', 16, 2.25, 18],
        ['Priya', 15, 2.5, 20], ['Jaden', 20, 1.75, 21], ['Sonia', 14, 2, 16], ['Andre', 24, 1.5, 24],
      ],
      render([name, nCirc, rad, brLen]) {
        const diam = Number((2 * rad).toFixed(2));
        const chainL = Number((nCirc * diam).toFixed(2));
        const brCount = Math.round(brLen / diam);
        const drawN = Math.min(20, nCirc);
        const rPx = 8, startX = 18;
        let cs = '';
        for (let i = 0; i < drawN; i++) {
          cs += `<circle cx="${startX + i * 2 * rPx}" cy="24" r="${rPx}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        }
        const endX = startX + (drawN - 1) * 2 * rPx + rPx;
        return {
          promptHtml: `<p class="q-text">${name} designed a gold chain by using ${nCirc} thin gold circles arranged as shown below. Each circle has a radius of ${rad} cm.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${endX + 16} 66" width="${Math.min(360, endX + 16)}" height="62" aria-label="Chain of circles">
            ${cs}
            <line x1="${startX - rPx}" y1="36" x2="${startX - rPx}" y2="54" stroke="#111" stroke-width="1.1"/>
            <line x1="${endX}" y1="36" x2="${endX}" y2="54" stroke="#111" stroke-width="1.1"/>
            <line x1="${startX - rPx}" y1="48" x2="${endX}" y2="48" stroke="#111" stroke-width="1.2"/>
            <text x="${((startX - rPx + endX) / 2).toFixed(1)}" y="44" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700" font-style="italic">L cm</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) What is the diameter of EACH circle?</p>
          <p class="q-text" style="text-align:left;">(b) Calculate the length, <i>L</i> cm, of the chain.</p>
          <p class="q-text" style="text-align:left;">(c) ${name} needs a matching bracelet to measure ${brLen} cm in length. How many circles are needed?</p>`,
          answer: { a: diam, b: chainL, c: brCount },
          solutionHtml: `<b>Answer:</b> (a) Diameter = 2 &times; ${rad} = <b>${diam} cm</b>. &nbsp; (b) <i>L</i> = ${nCirc} &times; ${diam} = <b>${chainL} cm</b>. &nbsp; (c) ${brLen} &divide; ${diam} = <b>${brCount}</b> circles.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        ['cricket match', 12, 20, 3], ['football match', 14, 18, 4], ['zoo visit', 16, 24, 3],
        ['science fair', 10, 26, 5], ['school concert', 18, 22, 4], ['museum tour', 20, 15, 3],
        ['track meet', 12, 25, 4], ['play', 16, 19, 5], ['botanical garden', 14, 22, 3],
        ['aquarium', 22, 16, 4], ['cinema show', 24, 18, 2], ['puppet show', 10, 32, 4],
        ['steelband show', 18, 20, 5], ['art exhibition', 16, 21, 3], ['swimming gala', 14, 28, 4],
        ['cricket match', 20, 23, 4],
      ],
      render([event, tPrice, nStu, nTea]) {
        const sPrice = tPrice / 2;
        const ans = nTea * tPrice + nStu * sPrice;
        return {
          promptHtml: `<p class="q-text">The entrance fee to a ${event} was $${tPrice} for a teacher and half-price for a student. A group of ${nStu} students and ${nTea} teachers went to the ${event}. Calculate the TOTAL entrance fee for the group.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — Student fee = $${tPrice} &divide; 2 = $${sPrice}. Total = (${nTea} &times; $${tPrice}) + (${nStu} &times; $${sPrice}) = $${nTea * tPrice} + $${nStu * sPrice} = <b>$${ans}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Degrees turned', unit: 'degrees' },
        { key: 'b', label: '(b) New position on gauge' },
      ],
      syllabusObj: [126, 127],
      variants: [
        [8, 135], [5, 105], [7, 165], [9, 75], [4, 195], [10, 225], [6, 45], [11, 255],
        [3, 285], [8, 315], [5, 135], [7, 225], [9, 165], [10, 75], [4, 255], [11, 195],
      ],
      render([targetN, degTurn]) {
        const degA = targetN * 30;
        const posB = degTurn / 30;
        const posStr = Number.isInteger(posB) ? String(posB) : `${Math.floor(posB)}.5`;
        const cx = 104, cy = 96, r = 64;
        let ticks = '';
        for (let i = 0; i < 12; i++) {
          // 0 at bottom (90 deg in SVG), moving anti-clockwise (-30 deg per step)
          const a = ((90 - i * 30) * Math.PI) / 180;
          ticks += `<line x1="${(cx + (r - 8) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 8) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>`;
          ticks += `<text x="${(cx + (r + 14) * Math.cos(a)).toFixed(1)}" y="${(cy + (r + 14) * Math.sin(a) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${i}</text>`;
          const ah = ((90 - (i + 0.5) * 30) * Math.PI) / 180;
          ticks += `<line x1="${(cx + (r - 4) * Math.cos(ah)).toFixed(1)}" y1="${(cy + (r - 4) * Math.sin(ah)).toFixed(1)}" x2="${(cx + r * Math.cos(ah)).toFixed(1)}" y2="${(cy + r * Math.sin(ah)).toFixed(1)}" stroke="#111" stroke-width="1"/>`;
        }
        return {
          promptHtml: `<p class="q-text">The gauge needle on a welder&rsquo;s gas tank moves in the direction of the arrow shown below.</p>`,
          diagramHtml: `<svg viewBox="0 0 236 206" width="224" height="196" aria-label="Gas tank gauge">
            <defs><marker id="ga-ar" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1L9 5L0 9z" fill="#111"/></marker></defs>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${ticks}
            <polygon points="${cx - 4},${cy + 44} ${cx},${cy - 8} ${cx + 4},${cy + 44} ${cx},${cy + 50}" fill="#111"/>
            <path d="M${cx + 80} ${cy + 44} A 92 92 0 0 0 ${cx + 88} ${cy - 32}" fill="none" stroke="#111" stroke-width="1.6" marker-end="url(#ga-ar)"/>
            <text x="${cx}" y="${cy + r + 32}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">START</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) How many degrees does the needle turn through from START to ${targetN}?</p>
          <p class="q-text" style="text-align:left;">(b) The needle moves from 0 through ${degTurn} degrees. Where is the new position of the needle?</p>`,
          answer: { a: degA, b: { str: posStr, dec: posB } },
          solutionHtml: `<b>Answer:</b> Each interval = 360&deg; &divide; 12 = 30&deg;. (a) ${targetN} &times; 30&deg; = <b>${degA}&deg;</b>. &nbsp; (b) ${degTurn}&deg; &divide; 30&deg; = <b>${posStr}</b> (halfway between ${Math.floor(posB)} and ${Math.ceil(posB)}).`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Name the movement' },
        { key: 'b', label: '(b) Describe fully (e.g. 2 units left and 3 units down)' },
      ],
      syllabusObj: [108, 113],
      variants: [
        [4,2, -2,3], [4,2, -3,2], [5,2, -4,3], [3,2, -2,3], [4,3, -3,2], [5,3, -3,3],
        [1,2, 3,3], [1,2, 4,2], [2,2, 3,3], [1,3, 4,2], [2,5, 3,-3], [1,5, 4,-2],
        [4,5, -3,-3], [5,5, -4,-2], [3,6, 2,-3], [5,6, -3,-3],
      ],
      render([x0, y0, dx, dy]) {
        const cell = 28, ox = 16, oy = 18, cols = 7, rows = 6;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const pt = (c, r) => `${ox + c * cell},${oy + r * cell}`;
        const xyz = `${pt(x0, y0)} ${pt(x0 + 2, y0 - 2)} ${pt(x0 + 2, y0)}`;
        const pqr = `${pt(x0 + dx, y0 + dy)} ${pt(x0 + dx + 2, y0 + dy - 2)} ${pt(x0 + dx + 2, y0 + dy)}`;
        const hDir = dx < 0 ? 'left' : 'right', vDir = dy > 0 ? 'down' : 'up';
        const adx = Math.abs(dx), ady = Math.abs(dy);
        const canon = `${adx} units ${hDir} and ${ady} units ${vDir}`;
        const rxB = new RegExp(`(${adx}[^\\d]*${hDir}[^\\d]*${ady}[^\\d]*${vDir})|(${ady}[^\\d]*${vDir}[^\\d]*${adx}[^\\d]*${hDir})`, 'i');
        return {
          promptHtml: `<p class="q-text">The triangle XYZ is moved to the position of triangle PQR.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="232" height="206" aria-label="Translation grid">
            ${g}
            <polygon points="${xyz}" fill="rgba(156,163,175,0.45)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + x0 * cell - 8}" y="${oy + y0 * cell + 12}" font-size="13" font-weight="700">X</text>
            <text x="${ox + (x0 + 2) * cell}" y="${oy + (y0 - 2) * cell - 4}" text-anchor="middle" font-size="13" font-weight="700">Y</text>
            <text x="${ox + (x0 + 2) * cell + 5}" y="${oy + y0 * cell + 12}" font-size="13" font-weight="700">Z</text>
            <polygon points="${pqr}" fill="rgba(156,163,175,0.45)" stroke="#111" stroke-width="1.8"/>
            <text x="${ox + (x0 + dx) * cell - 8}" y="${oy + (y0 + dy) * cell + 12}" font-size="13" font-weight="700">P</text>
            <text x="${ox + (x0 + dx + 2) * cell + 4}" y="${oy + (y0 + dy - 2) * cell - 2}" font-size="13" font-weight="700">Q</text>
            <text x="${ox + (x0 + dx + 2) * cell + 4}" y="${oy + (y0 + dy) * cell + 12}" font-size="13" font-weight="700">R</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) Name the movement.</p>
          <p class="q-text" style="text-align:left;">(b) Describe this movement FULLY.</p>`,
          answer: { a: ['Translation', 'Slide', /translat|slide/i], b: [canon, rxB] },
          solutionHtml: `<b>Answer:</b> (a) <b>Translation</b> (or <b>Slide</b>). &nbsp; (b) Moved <b>${canon}</b>.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle' },
        { key: 'b', label: '(b) Angle' },
        { key: 'c', label: '(c) Pair of angles (e.g. r and t)' },
      ],
      syllabusObj: [126, 128, 129],
      variants: [
        [['p','q','r','s','t'], 'less', true], [['a','b','c','d','e'], 'less', true],
        [['k','l','m','n','w'], 'less', true], [['u','v','w','x','y'], 'less', true],
        [['e','f','g','h','j'], 'less', true], [['m','n','p','q','r'], 'less', true],
        [['p','q','r','s','t'], 'greater', true], [['a','b','c','d','e'], 'greater', true],
        [['k','l','m','n','w'], 'less', false], [['u','v','w','x','y'], 'less', false],
        [['d','e','f','g','h'], 'less', false], [['j','k','l','m','n'], 'greater', false],
        [['w','x','y','z','v'], 'less', true], [['b','c','d','f','g'], 'greater', true],
        [['h','j','k','m','n'], 'less', false], [['r','s','t','u','v'], 'greater', false],
      ],
      render([[l1, l2, l3, l4, l5], cmp, leanRight]) {
        // leanRight=true: top-left (l1) & bottom-right (l3) are acute (~60°); top-right (l2), bottom-left (l4), exterior (l5) are obtuse (~120°)
        // leanRight=false: top-left (l1) & bottom-right (l3) are obtuse (~120°); top-right (l2), bottom-left (l4), exterior (l5) are acute (~60°)
        const poly = leanRight
          ? '36,24 156,24 202,94 82,94'
          : '82,24 202,24 156,94 36,94';
        const ext = leanRight ? '<line x1="202" y1="94" x2="262" y2="94" stroke="#111" stroke-width="1.5"/>' : '<line x1="156" y1="94" x2="236" y2="94" stroke="#111" stroke-width="1.5"/>';
        const pos = leanRight
          ? [[53,39],[147,39],[182,88],[90,88],[207,88]]
          : [[86,39],[183,39],[146,88],[56,88],[172,88]];
        const acutes = leanRight ? [l1, l3] : [l2, l4, l5];
        const obtuses = leanRight ? [l2, l4, l5] : [l1, l3];
        const ansA = cmp === 'less' ? acutes : obtuses;
        const ansB = obtuses;
        const pairs = [[l3, l5], [l1, l4], [l1, l2], [l2, l3], [l4, l3]];
        const pairRx = new RegExp(`^(${pairs.map(([x, y]) => `(${x}\\s*(and|,|&|\\+)\\s*${y})|(${y}\\s*(and|,|&|\\+)\\s*${x})`).join('|')})$`, 'i');
        return {
          promptHtml: `<p class="q-text">Refer to the diagram below to answer the questions that follow.</p>`,
          diagramHtml: `<svg viewBox="0 0 280 112" width="265" height="106" aria-label="Parallelogram angles">
            <polygon points="${poly}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${ext}
            <text x="${pos[0][0]}" y="${pos[0][1]}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">${l1}</text>
            <text x="${pos[1][0]}" y="${pos[1][1]}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">${l2}</text>
            <text x="${pos[2][0]}" y="${pos[2][1]}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">${l3}</text>
            <text x="${pos[3][0]}" y="${pos[3][1]}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">${l4}</text>
            <text x="${pos[4][0]}" y="${pos[4][1]}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">${l5}</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) Name an angle ${cmp} than 90&deg;.</p>
          <p class="q-text" style="text-align:left;">(b) Which angle is APPROXIMATELY one-third of a whole turn?</p>
          <p class="q-text" style="text-align:left;">(c) Which angles TOGETHER have the SAME measure as a half turn?</p>`,
          answer: { a: ansA, b: ansB, c: [`${l3} and ${l5}`, pairRx] },
          solutionHtml: `<b>Answer:</b> (a) <b>${ansA.join(' or ')}</b>. &nbsp; (b) One-third of 360&deg; = 120&deg; (obtuse): <b>${ansB.join(', ')}</b>. &nbsp; (c) Half turn = 180&deg;: <b>${l3} and ${l5}</b> (straight line; also ${l1}&amp;${l4}, ${l1}&amp;${l2}, ${l2}&amp;${l3}, or ${l4}&amp;${l3}).`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Completed vertex D (self-check on diagram)' },
        { key: 'b', label: '(b) Term that BEST describes ABCD' },
      ],
      syllabusObj: [111, 112, 123],
      variants: [
        [1, 0,4, 6, 'Quadrilateral'], [1, 1,4, 7, 'Square'], [1, 2,4, 7, 'Rhombus'], [1, 0,3, 6, 'Quadrilateral'],
        [0, 1,3, 6, 'Square'], [1, 0,5, 6, 'Quadrilateral'], [2, 2,4, 6, 'Square'], [0, 2,3, 6, 'Rhombus'],
        [1, 1,3, 6, 'Quadrilateral'], [0, 0,3, 6, 'Rhombus'], [1, 0,4, 5, 'Quadrilateral'], [2, 1,4, 6, 'Rhombus'],
        [0, 0,2, 6, 'Quadrilateral'], [1, 2,3, 6, 'Quadrilateral'], [1, 1,5, 7, 'Quadrilateral'], [2, 0,4, 6, 'Rhombus'],
      ],
      render([rA, cB, rB, rC, bestTerm]) {
        const cell = 24, ox = 16, oy = 18, cols = 8, rows = 7, symC = 4;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const pt = (c, r) => `${ox + c * cell},${oy + r * cell}`;
        const cD = 2 * symC - cB;
        const leftTri = `${pt(symC, rA)} ${pt(cB, rB)} ${pt(symC, rC)}`;
        const rightTri = `${pt(symC, rA)} ${pt(cD, rB)} ${pt(symC, rC)}`;
        const baseSvg = (showSol) => `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${showSol ? 196 : 226}" height="${showSol ? 182 : 208}" aria-label="Symmetry grid ABCD">
          ${g}
          <line x1="${ox + symC * cell}" y1="${oy - 6}" x2="${ox + symC * cell}" y2="${oy + rows * cell + 6}" stroke="#111" stroke-width="2"/>
          <text x="${ox + symC * cell}" y="${oy - 8}" text-anchor="middle" font-size="12.5" font-weight="700">X</text>
          <text x="${ox + symC * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-size="12.5" font-weight="700">Y</text>
          <polygon points="${leftTri}" fill="rgba(156,163,175,0.45)" stroke="#111" stroke-width="1.8"/>
          ${showSol ? `<polygon points="${rightTri}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2" stroke-dasharray="5,3"/>
            <text x="${ox + cD * cell + 6}" y="${oy + rB * cell + 4}" font-size="12.5" font-weight="700" fill="#15803d">D</text>` : ''}
          <text x="${ox + symC * cell + 5}" y="${oy + rA * cell + 2}" font-size="12.5" font-weight="700">A</text>
          <text x="${ox + cB * cell - 11}" y="${oy + rB * cell + 4}" font-size="12.5" font-weight="700">B</text>
          <text x="${ox + symC * cell + 5}" y="${oy + rC * cell + 11}" font-size="12.5" font-weight="700">C</text>
        </svg>`;
        const reason = bestTerm === 'Square'
          ? 'All 4 sides are equal and both diagonals are equal (6 &times; 6 or 4 &times; 4), so all corners are 90&deg; — a <b>Square</b>.'
          : bestTerm === 'Rhombus'
            ? 'All 4 sides are equal (top and bottom halves match) with unequal diagonals — a <b>Rhombus</b>.'
            : 'AB &ne; BC, so it is a kite (not a square, rhombus, or parallelogram). From the given list, <b>Quadrilateral</b> is the best term.';
        return {
          promptHtml: `<p class="q-text">XY is a line of symmetry of the incomplete figure ABCD shown below.</p>`,
          diagramHtml: `${baseSvg(false)}
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) Complete the drawing of ABCD.</p>
          <p class="q-text" style="text-align:left;">(b) Choose the term from the list below that BEST describes ABCD:</p>
          <div style="border:1.4px solid #111;padding:8px 18px;display:inline-grid;grid-template-columns:1fr 1fr;gap:8px 28px;font-weight:700;margin-top:4px;">
            <span>Parallelogram</span><span>Square</span><span>Quadrilateral</span><span>Rhombus</span>
          </div>`,
          answer: { a: null, b: bestTerm },
          solutionHtml: `<b>Answer:</b> (a) Reflect B (${symC - cB} squares left of XY) to D (${symC - cB} squares right of XY). &nbsp; (b) <b>${bestTerm}</b> — ${reason}<div style="margin-top:6px;">${baseSvg(true)}</div>`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', unit: 'marks',
      syllabusObj: [179, 180],
      variants: [
        ['John', 25, 15, 10, 20, 80], ['Maya', 20, 15, 25, 10, 85], ['Devon', 15, 25, 20, 10, 90],
        ['Asha', 25, 20, 15, 15, 95], ['Kiran', 10, 20, 15, 25, 80], ['Liam', 20, 20, 10, 15, 85],
        ['Zara', 25, 10, 20, 15, 95], ['Rohan', 15, 15, 25, 20, 85], ['Tasha', 20, 25, 15, 10, 90],
        ['Caleb', 15, 20, 10, 25, 85], ['Nadia', 25, 25, 15, 10, 95], ['Tariq', 20, 10, 15, 20, 80],
        ['Priya', 15, 25, 10, 20, 95], ['Jaden', 25, 15, 20, 15, 90], ['Sonia', 10, 15, 25, 20, 85],
        ['Andre', 20, 25, 20, 15, 90],
      ],
      render([name, mon, tue, wed, thu, tot]) {
        const fri = tot - (mon + tue + wed + thu);
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const draw = (showFri) => {
          const vals = [mon, tue, wed, thu, showFri ? fri : 0];
          const ox = 46, oy = 14, colW = 42, gh = 100;
          let g = '';
          for (let v = 0; v <= 25; v += 5) {
            const y = oy + gh - (v / 25) * gh;
            g += `<line x1="${ox}" y1="${y}" x2="${ox + 5 * colW}" y2="${y}" stroke="#666" stroke-width="0.8"/>`;
            if (v > 0) g += `<text x="${ox - 6}" y="${y + 4}" text-anchor="end" font-size="11.5" font-weight="700">${v}</text>`;
          }
          for (let c = 0; c <= 5; c++) g += `<line x1="${ox + c * colW}" y1="${oy}" x2="${ox + c * colW}" y2="${oy + gh}" stroke="#666" stroke-width="0.8"/>`;
          vals.forEach((v, i) => {
            if (v > 0) {
              const h = (v / 25) * gh;
              g += `<rect x="${ox + i * colW}" y="${oy + gh - h}" width="${colW}" height="${h}" fill="${i === 4 ? 'rgba(22,163,74,0.38)' : 'rgba(156,163,175,0.55)'}" stroke="#111" stroke-width="1.3"/>`;
            }
            g += `<text x="${ox + i * colW + colW / 2 + 4}" y="${oy + gh + 14}" text-anchor="end" font-size="11" font-weight="700" transform="rotate(-38 ${ox + i * colW + colW / 2 + 4} ${oy + gh + 14})">${days[i]}</text>`;
          });
          return `<svg viewBox="0 0 280 168" width="${showFri ? 245 : 272}" height="${showFri ? 148 : 164}" aria-label="Weekly marks bar graph">
            <text x="20" y="24" text-anchor="middle" font-size="11" font-weight="700">Marks</text>
            ${g}
            <line x1="${ox}" y1="${oy - 6}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + 5 * colW + 8}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">The incomplete graph below shows the marks that ${name} scored in Mathematics each day during a particular week.</p>`,
          diagramHtml: `${draw(false)}<p class="q-text" style="text-align:left;margin-top:4px;">${name} scored a total of ${tot} marks for that week. How many marks did ${name} score on Friday? <i>(Also picture completing the Friday bar on the graph.)</i></p>`,
          answer: fri,
          solutionHtml: `<b>Answer: ${fri} marks</b> — Mon&ndash;Thu = ${mon} + ${tue} + ${wed} + ${thu} = ${mon + tue + wed + thu}. Friday = ${tot} &minus; ${mon + tue + wed + thu} = <b>${fri} marks</b>.<div style="margin-top:6px;">${draw(true)}</div>`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Dots in 4th pattern', unit: 'dots' },
        { key: 'b5', label: '(b) Dots in 5th pattern', unit: 'dots' },
        { key: 'b6', label: '(b) Dots in 6th pattern', unit: 'dots' },
        { key: 'c', label: '(c) Dots in target pattern', unit: 'dots' },
      ],
      syllabusObj: [34, 35, 39],
      variants: [
        ['Jamie', 'tri', 8, 'EIGHTH'], ['Devon', 'tri', 7, 'SEVENTH'], ['Maya', 'tri', 9, 'NINTH'],
        ['Kiran', 'tri', 10, 'TENTH'], ['Asha', 'sq', 8, 'EIGHTH'], ['Liam', 'sq', 7, 'SEVENTH'],
        ['Tasha', 'sq', 9, 'NINTH'], ['Rohan', 'sq', 10, 'TENTH'], ['Zara', 'rect', 8, 'EIGHTH'],
        ['Caleb', 'rect', 7, 'SEVENTH'], ['Nadia', 'rect', 9, 'NINTH'], ['Tariq', 'odd', 8, 'EIGHTH'],
        ['Priya', 'odd', 9, 'NINTH'], ['Jaden', 'odd', 10, 'TENTH'], ['Sonia', 'tri1', 8, 'EIGHTH'],
        ['Andre', 'tri1', 7, 'SEVENTH'],
      ],
      render([name, kind, targetN, targetWord]) {
        const count = (n) => kind === 'tri' ? (n * (n + 1)) / 2
          : kind === 'sq' ? n * n
          : kind === 'rect' ? n * (n + 1)
          : kind === 'odd' ? 2 * n - 1
          : (n * (n + 1)) / 2 + 1;
        const drawBoxDots = (n, x0, bw, bh) => {
          let dots = '';
          const step = Math.min(8.5, (bw - 12) / Math.max(n, 2));
          if (kind === 'tri' || kind === 'tri1') {
            for (let r = 0; r < n; r++) {
              for (let c = 0; c <= r; c++) {
                const cx = x0 + bw - 8 - (r - c) * step;
                const cy = bh - 8 - c * step;
                dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2" fill="#111"/>`;
              }
            }
            if (kind === 'tri1') dots += `<circle cx="${x0 + 8}" cy="10" r="2" fill="#111"/>`;
          } else if (kind === 'sq') {
            for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
              dots += `<circle cx="${(x0 + 10 + c * step).toFixed(1)}" cy="${(bh - 8 - r * step).toFixed(1)}" r="2" fill="#111"/>`;
            }
          } else if (kind === 'rect') {
            const st = Math.min(7.5, (bw - 10) / (n + 1));
            for (let r = 0; r < n; r++) for (let c = 0; c < n + 1; c++) {
              dots += `<circle cx="${(x0 + 8 + c * st).toFixed(1)}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.8" fill="#111"/>`;
            }
          } else {
            for (let c = 0; c < n; c++) dots += `<circle cx="${(x0 + 10 + c * step).toFixed(1)}" cy="${bh - 8}" r="2" fill="#111"/>`;
            for (let r = 1; r < n; r++) dots += `<circle cx="${x0 + 10}" cy="${(bh - 8 - r * step).toFixed(1)}" r="2" fill="#111"/>`;
          }
          return dots;
        };
        const makeSvg = (fillAll) => {
          const bw = 60, bh = 62, ord = ['1st', '2nd', '3rd', '4th', '5th', '6th'];
          let els = '';
          for (let i = 0; i < 6; i++) {
            const x = 6 + i * bw;
            els += `<rect x="${x}" y="6" width="${bw}" height="${bh}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
            if (i < 4 || fillAll) els += drawBoxDots(i + 1, x, bw, 6 + bh);
            els += `<text x="${x + bw / 2}" y="${bh + 21}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${ord[i]}</text>`;
          }
          return `<svg viewBox="0 0 ${12 + 6 * bw} ${bh + 28}" width="372" height="90" aria-label="Dot patterns">${els}</svg>`;
        };
        const a = count(4), b5 = count(5), b6 = count(6), c = count(targetN);
        return {
          promptHtml: `<p class="q-text">${name} uses dots to create a set of patterns as shown below.</p>`,
          diagramHtml: `${makeSvg(false)}
          <p class="q-text" style="text-align:left;margin-top:6px;">(a) How many dots are in the FOURTH (4th) pattern?</p>
          <p class="q-text" style="text-align:left;">(b) Draw the FIFTH and SIXTH patterns in the space on the diagram. <i>(Enter the number of dots in the 5th and 6th patterns below.)</i></p>
          <p class="q-text" style="text-align:left;">(c) How many dots are in the ${targetWord} pattern?</p>`,
          answer: { a, b5, b6, c },
          solutionHtml: `<b>Answer:</b> Sequence: ${[1,2,3,4,5,6].map(count).join(', ')}, &hellip; (a) <b>${a}</b> dots. &nbsp; (b) 5th = <b>${b5}</b> dots, 6th = <b>${b6}</b> dots. &nbsp; (c) ${targetN}th = <b>${c}</b> dots.<div style="margin-top:6px;">${makeSvg(true)}</div>`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a)(i) Number sold' },
        { key: 'a2', label: '(a)(ii) Number given away' },
        { key: 'b', label: '(b) Money made', prefix: '$' },
      ],
      syllabusObj: [89, 95, 97],
      variants: [
        ['peppers', 600, 90, 5, 8], ['mangoes', 500, 80, 4, 10], ['oranges', 800, 75, 6, 9],
        ['tomatoes', 400, 85, 5, 7], ['peppers', 700, 80, 4, 6], ['limes', 900, 90, 9, 10],
        ['mangoes', 600, 75, 5, 12], ['oranges', 500, 90, 3, 5], ['peppers', 800, 85, 4, 7],
        ['plums', 400, 75, 6, 8], ['tomatoes', 600, 80, 8, 12], ['limes', 500, 70, 5, 6],
        ['peppers', 900, 80, 6, 10], ['mangoes', 800, 90, 8, 15], ['oranges', 700, 90, 7, 12],
        ['tomatoes', 1000, 85, 5, 9],
      ],
      render([item, total, pct, grp, grpPrice]) {
        const sold = (total * pct) / 100;
        const away = total - sold;
        const money = (sold / grp) * grpPrice;
        return {
          promptHtml: `<p class="q-text">A farmer harvested ${total} ${item} from his garden. He sold ${pct}% of the ${item} and gave the remainder to a children&rsquo;s home.</p>
            <p class="q-text">(a) (i) Calculate the number of ${item} the farmer sold.</p>
            <p class="q-text">&nbsp;&nbsp;&nbsp;&nbsp;(ii) How many ${item} did he give away?</p>
            <p class="q-text">(b) The farmer sold the ${item} at ${grp} for $${grpPrice}.00. Calculate how much money he made from the ${item} sold in Part (a).</p>`,
          diagramHtml: '',
          answer: { a1: sold, a2: away, b: money },
          solutionHtml: `<b>Answer:</b> (a)(i) ${pct}% of ${total} = <b>${sold}</b> ${item}. &nbsp; (ii) ${total} &minus; ${sold} = <b>${away}</b> ${item}. &nbsp; (b) (${sold} &divide; ${grp}) &times; $${grpPrice} = ${sold / grp} &times; $${grpPrice} = <b>$${money.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Interest paid', prefix: '$' },
        { key: 'b', label: '(b) Total repaid', prefix: '$' },
        { key: 'c', label: '(c) Monthly payment', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Ms Brown', 1200, 20, 2], ['Mr Ali', 2400, 10, 2], ['Mrs Singh', 1800, 10, 2],
        ['Mr Charles', 3600, 10, 3], ['Ms Persad', 1500, 10, 2], ['Mr Joseph', 2400, 15, 2],
        ['Mrs Khan', 3000, 10, 2], ['Mr Lewis', 1200, 10, 1], ['Ms Thomas', 2400, 20, 2],
        ['Mr George', 3600, 15, 3], ['Mrs Peters', 4800, 10, 2], ['Mr Williams', 1800, 20, 3],
        ['Ms Maharaj', 2400, 25, 2], ['Mr Edwards', 2700, 20, 3], ['Mrs Baptiste', 4200, 10, 2],
        ['Mr Ramkissoon', 1200, 15, 2],
      ],
      render([name, P, r, t]) {
        const interest = (P * r * t) / 100;
        const total = P + interest;
        const months = t * 12;
        const monthly = Number((total / months).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} borrowed $${P} at ${r}% simple interest for ${t} ${t === 1 ? 'year' : 'years'}.</p>
            <p class="q-text">(a) How much interest was paid?</p>
            <p class="q-text">(b) How much money was repaid ALTOGETHER?</p>
            <p class="q-text">(c) ${name} repaid the TOTAL amount in EQUAL monthly payments. How much was paid EACH month?</p>`,
          diagramHtml: '',
          answer: { a: interest, b: total, c: monthly },
          solutionHtml: `<b>Answer:</b> (a) SI = ($${P} &times; ${r} &times; ${t}) &divide; 100 = <b>$${interest}</b>. &nbsp; (b) Total = $${P} + $${interest} = <b>$${total}</b>. &nbsp; (c) ${t} yr = ${months} months; $${total} &divide; ${months} = <b>$${monthly.toFixed(2).replace(/\.00$/, '')}</b>/month.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total Cost', prefix: '$' },
        { key: 'b', label: '(b) Number of Erasers', unit: 'erasers' },
      ],
      syllabusObj: [25, 88, 97],
      variants: [
        [1.50, 1.00, 20, 3, 6, 15, 3, 5, 15], [2.00, 1.00, 25, 4, 6, 8, 3, 4, 12],
        [1.50, 1.20, 20, 4, 5, 10, 2, 5, 15], [2.50, 1.00, 30, 2, 8, 10, 3, 6, 5],
        [1.80, 1.00, 25, 3, 4, 12, 2, 7, 8], [1.20, 0.80, 20, 5, 6, 10, 4, 5, 15],
        [2.00, 1.50, 25, 3, 4, 12, 4, 6, 8], [1.50, 1.00, 30, 4, 8, 10, 2, 9, 10],
        [2.20, 1.00, 20, 3, 6, 10, 4, 5, 15], [1.60, 1.20, 25, 5, 5, 8, 3, 5, 12],
        [2.50, 1.50, 20, 4, 6, 15, 2, 8, 10], [1.40, 1.00, 30, 5, 4, 10, 3, 6, 10],
        [1.50, 0.80, 25, 4, 5, 12, 4, 5, 8], [2.00, 1.20, 30, 3, 5, 10, 2, 5, 15],
        [1.75, 1.00, 25, 4, 6, 12, 2, 7, 10], [2.40, 1.00, 20, 3, 8, 15, 4, 6, 10],
      ],
      render([nbP, erPairP, penC, nbA, erA, penA, nbB, erB, penB]) {
        const erUnit = erPairP / 2, penP = penC / 100;
        const totA = Number((nbA * nbP + erA * erUnit + penA * penP).toFixed(2));
        const totB = Number((nbB * nbP + erB * erUnit + penB * penP).toFixed(2));
        const fixedB = Number((nbB * nbP + penB * penP).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The pictures below show the costs of notebooks, erasers and pencils.</p>`,
          diagramHtml: `<svg viewBox="0 0 340 108" width="325" height="104" aria-label="Stationery prices">
            <rect x="18" y="14" width="84" height="62" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="60" y1="14" x2="60" y2="76" stroke="#111" stroke-width="1.2"/>
            <text x="81" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Note</text>
            <text x="81" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Book</text>
            <text x="60" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${nbP.toFixed(2)} each</text>
            <polygon points="158,18 228,10 232,28 162,36" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/>
            <text x="195" y="27" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Eraser</text>
            <text x="196" y="52" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">2 for $${erPairP.toFixed(2)}</text>
            <polygon points="148,74 246,64 268,69 248,77 150,86" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="202" y="79" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Pencil</text>
            <text x="206" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${penC}&cent; each</text>
          </svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">Use the information to complete the table below.</p>
          <table class="exam-table" style="width:94%;">
            <tr><th rowspan="2"></th><th colspan="3">Number of Items</th><th rowspan="2">Total Cost</th></tr>
            <tr><th>Notebooks</th><th>Erasers</th><th>Pencils</th></tr>
            <tr><td><b>(a)</b></td><td>${nbA}</td><td>${erA}</td><td>${penA}</td><td>______</td></tr>
            <tr><td><b>(b)</b></td><td>${nbB}</td><td>______</td><td>${penB}</td><td>$${totB.toFixed(2)}</td></tr>
          </table>`,
          answer: { a: totA, b: erB },
          solutionHtml: `<b>Answer:</b> 1 eraser = $${erUnit.toFixed(2)}. (a) (${nbA}&times;$${nbP.toFixed(2)}) + (${erA}&times;$${erUnit.toFixed(2)}) + (${penA}&times;$${penP.toFixed(2)}) = <b>$${totA.toFixed(2)}</b>. &nbsp; (b) Notebooks + Pencils = $${fixedB.toFixed(2)}. Remaining = $${totB.toFixed(2)} &minus; $${fixedB.toFixed(2)} = $${(totB - fixedB).toFixed(2)}. Erasers = $${(totB - fixedB).toFixed(2)} &divide; $${erUnit.toFixed(2)} = <b>${erB}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Missing fold lines (self-check on diagram)' },
        { key: 'b', label: '(b) Name of solid' },
        { key: 'e', label: '(c) Number of edges', unit: 'edges' },
        { key: 'v', label: '(c) Number of vertices', unit: 'vertices' },
      ],
      syllabusObj: [100, 102, 104],
      variants: [
        ['cube_t', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube (or Cuboid)'],
        ['cube_l', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_r', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_s1', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_s2', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cuboid_1', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_2', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_3', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['sq_pyr1', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr2', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['tri_pr1', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr2', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr3', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tetra1', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['tetra2', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['cuboid_4', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
      ],
      render([kind, names, edges, verts, dispName]) {
        const nets = {
          cube_t: [
            '<rect x="20" y="54" width="160" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="100" y="14" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="100" y="94" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="100" y1="54" x2="100" y2="94" stroke="#111" stroke-width="1.5"/>',
            '<line x1="60" y1="54" x2="60" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="140" y1="54" x2="140" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cube_l: [
            '<rect x="20" y="54" width="160" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="20" y="14" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="94" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="60" y1="54" x2="60" y2="94" stroke="#111" stroke-width="1.5"/>',
            '<line x1="100" y1="54" x2="100" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="140" y1="54" x2="140" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cube_r: [
            '<rect x="20" y="54" width="160" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="140" y="14" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="94" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="140" y1="54" x2="140" y2="94" stroke="#111" stroke-width="1.5"/>',
            '<line x1="60" y1="54" x2="60" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="100" y1="54" x2="100" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cube_s1: [
            '<rect x="20" y="54" width="160" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="14" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="140" y="94" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="100" y1="54" x2="100" y2="94" stroke="#111" stroke-width="1.5"/>',
            '<line x1="60" y1="54" x2="60" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="140" y1="54" x2="140" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cube_s2: [
            '<rect x="20" y="54" width="160" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="14" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="60" y="94" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="140" y1="54" x2="140" y2="94" stroke="#111" stroke-width="1.5"/>',
            '<line x1="60" y1="54" x2="60" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="100" y1="54" x2="100" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cuboid_1: [
            '<rect x="16" y="48" width="176" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="68" y="14" width="36" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="68" y="100" width="36" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="104" y1="48" x2="104" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="68" y1="48" x2="68" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="156" y1="48" x2="156" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cuboid_2: [
            '<rect x="16" y="48" width="176" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="104" y="14" width="52" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="104" y="100" width="52" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="68" y1="48" x2="68" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="104" y1="48" x2="104" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="156" y1="48" x2="156" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cuboid_3: [
            '<rect x="16" y="48" width="176" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="16" y="14" width="52" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="104" y="100" width="52" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="156" y1="48" x2="156" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="68" y1="48" x2="68" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="104" y1="48" x2="104" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          cuboid_4: [
            '<rect x="16" y="48" width="176" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="156" y="14" width="36" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="68" y="100" width="36" height="34" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="104" y1="48" x2="104" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="68" y1="48" x2="68" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="156" y1="48" x2="156" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr1: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="126" y2="52" stroke="#111" stroke-width="1.5"/><line x1="82" y1="96" x2="126" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="52" x2="82" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="52" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr2: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="82" y2="96" stroke="#111" stroke-width="1.5"/><line x1="126" y1="52" x2="126" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="52" x2="126" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="82" y1="96" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr1: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,46 103,14 126,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,100 103,132 126,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr2: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,46 57,14 80,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,100 149,132 172,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr3: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,46 149,14 172,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,100 57,132 80,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra1: [
            '<polygon points="104,14 172,130 36,130" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="70" y1="72" x2="138" y2="72" stroke="#111" stroke-width="1.5"/>',
            '<line x1="70" y1="72" x2="104" y2="130" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="138" y1="72" x2="104" y2="130" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra2: [
            '<polygon points="104,14 172,130 36,130" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="70" y1="72" x2="104" y2="130" stroke="#111" stroke-width="1.5"/>',
            '<line x1="70" y1="72" x2="138" y2="72" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="138" y1="72" x2="104" y2="130" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
        };
        const [base, sol] = nets[kind];
        return {
          promptHtml: `<p class="q-text"><b>Item 45</b> refers to the figure below.</p>`,
          diagramHtml: `<svg viewBox="0 0 208 148" width="208" height="148" aria-label="Incomplete net of a solid">${base}</svg>
          <p class="q-text" style="text-align:left;margin-top:4px;">(a) Draw TWO lines on the figure above so that it forms the net of a solid.</p>
          <p class="q-text" style="text-align:left;">(b) Name the solid formed when the net is folded.</p>
          <p class="q-text" style="text-align:left;">(c) The solid formed has ______ edges and ______ vertices.</p>`,
          answer: { a: null, b: names, e: edges, v: verts },
          solutionHtml: `<b>Answer:</b> (a) See the two dashed red fold lines below. &nbsp; (b) <b>${dispName}</b>. &nbsp; (c) <b>${edges}</b> edges and <b>${verts}</b> vertices.<div style="margin-top:6px;"><svg viewBox="0 0 208 148" width="176" height="126">${base}${sol}</svg></div>`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Modal points' },
        { key: 'b', label: '(b) Mean score (5 games)' },
        { key: 'c', label: '(c) Score on Game 6' },
      ],
      syllabusObj: [185, 188, 189],
      variants: [
        ['Sam', [34,29,43,34,55], 42], ['Devon', [28,35,28,42,37], 36], ['Maya', [40,32,45,40,38], 41],
        ['Kiran', [25,31,25,39,40], 35], ['Asha', [46,52,46,38,48], 49], ['Liam', [30,24,36,30,45], 35],
        ['Tasha', [50,42,50,58,45], 51], ['Rohan', [36,28,44,36,41], 40], ['Zara', [22,30,22,34,37], 31],
        ['Caleb', [48,40,54,48,60], 52], ['Nadia', [32,26,38,32,47], 37], ['Tariq', [45,35,45,55,40], 46],
        ['Priya', [27,33,27,41,37], 36], ['Jaden', [54,48,54,62,42], 55], ['Sonia', [38,30,46,38,48], 42],
        ['Andre', [42,36,50,42,55], 48],
      ],
      render([name, sc, mean6]) {
        const sum5 = sc.reduce((a, b) => a + b, 0);
        const mean5 = sum5 / 5;
        const g6 = mean6 * 6 - sum5;
        const freq = {};
        sc.forEach((v) => { freq[v] = (freq[v] || 0) + 1; });
        const mode = Number(Object.entries(freq).sort((a, b) => b[1] - a[1])[0][0]);
        return {
          promptHtml: `<p class="q-text">The points scored by ${name} for 5 games are given in the table below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Game 1</th><th>Game 2</th><th>Game 3</th><th>Game 4</th><th>Game 5</th></tr>
              <tr>${sc.map((v) => `<td>${v}</td>`).join('')}</tr>
            </table>
            <p class="q-text">(a) What is the modal number of points scored?</p>
            <p class="q-text">(b) Calculate the mean number of points scored for a game.</p>
            <p class="q-text">(c) The mean score for 6 games was ${mean6}. Calculate the score on Game 6.</p>`,
          diagramHtml: '',
          answer: { a: mode, b: mean5, c: g6 },
          solutionHtml: `<b>Answer:</b> (a) Mode = <b>${mode}</b> (appears twice). &nbsp; (b) Mean = ${sum5} &divide; 5 = <b>${mean5}</b>. &nbsp; (c) 6-game total = 6 &times; ${mean6} = ${mean6 * 6}. Game 6 = ${mean6 * 6} &minus; ${sum5} = <b>${g6}</b>.`,
        };
      },
    },
  ],
};
