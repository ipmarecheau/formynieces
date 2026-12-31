/**
 * ============================================================================
 * T&T SEA 2011 Mathematics (04234011/T&T SEA 2011) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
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
        [1393, 214], [1590, 287], [1787, 360], [1984, 433], [2181, 506], [2378, 579], [2575, 652],
        [2772, 725], [2969, 798], [3166, 871], [3363, 944], [3560, 227], [3757, 300], [3954, 373],
        [4151, 446], [4348, 519], [4545, 592], [4742, 665], [4939, 738], [5136, 811], [5333, 884],
        [5530, 957], [5727, 240], [5924, 313], [6121, 386], [6318, 459], [6515, 532], [6712, 605],
        [6909, 678], [7106, 751], [7303, 824], [7500, 897], [7697, 970], [7894, 253], [8091, 326],
        [8288, 399], [8485, 472], [8682, 545], [8879, 618], [9076, 691], [9273, 764], [9470, 837],
        [9667, 910], [1464, 193], [1661, 266],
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
        [16319], [23632], [30945], [37358], [44671], [51984], [58397], [65624], [72937], [79350],
        [86663], [93976], [12389], [19616], [26929], [33342], [40655], [47968], [54381], [61694],
        [68921], [75334], [82647], [89960], [96373], [15686], [22913], [29326], [36639], [43952],
        [50365], [57678], [64991], [71318], [78631], [85944], [92357], [11670], [18983], [25396],
        [32623], [39936], [46349], [53662], [60975],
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
        [6, 11], [7, 12], [8, 11], [9, 12], [10, 11], [6, 13], [8, 13], [9, 14], [10, 13], [9, 16],
        [10, 15], [6, 17], [7, 18], [8, 17], [9, 18], [10, 17], [5, 20], [6, 19], [7, 20], [8, 19],
        [9, 20], [10, 19], [5, 22], [6, 21], [7, 22], [8, 21], [9, 22], [10, 21], [6, 23], [7, 24],
        [8, 23], [9, 24], [10, 23], [5, 26], [6, 25], [7, 26], [8, 25], [9, 26], [10, 25], [6, 27],
        [7, 28], [8, 27], [9, 28], [10, 27], [5, 30],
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
        [3.14], [8.41], [13.77], [18.03], [23.39], [4.66], [9.92], [14.28], [19.54], [24.81], [5.17],
        [10.43], [15.79], [20.06], [1.32], [6.68], [11.94], [16.21], [21.57], [2.83], [7.19], [17.72],
        [22.08], [3.34], [8.61], [13.97], [18.23], [23.59], [4.86], [9.12], [14.48], [19.74], [24.01],
        [5.37], [10.63], [15.99], [20.26], [1.52], [6.88], [11.14], [16.41], [21.77], [2.03], [7.39],
        [12.66],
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
        [[1, 4], [1, 6], [1, 2], [1, 5]], [[1, 4], [1, 10], [1, 2], [1, 5]],
        [[1, 4], [1, 15], [1, 2], [1, 5]], [[1, 4], [1, 24], [1, 2], [1, 5]],
        [[1, 4], [1, 9], [1, 2], [1, 8]], [[1, 4], [1, 14], [1, 2], [1, 8]],
        [[1, 4], [1, 20], [1, 2], [1, 8]], [[1, 4], [1, 12], [1, 2], [1, 11]],
        [[1, 4], [1, 18], [1, 2], [1, 11]], [[1, 4], [1, 16], [1, 2], [1, 15]],
        [[1, 4], [1, 24], [1, 2], [1, 20]], [[1, 6], [1, 8], [1, 2], [1, 7]],
        [[1, 6], [1, 12], [1, 2], [1, 7]], [[1, 6], [1, 18], [1, 2], [1, 7]],
        [[1, 6], [1, 11], [1, 2], [1, 10]], [[1, 6], [1, 16], [1, 2], [1, 10]],
        [[1, 6], [1, 15], [1, 2], [1, 14]], [[1, 6], [1, 24], [1, 2], [1, 14]],
        [[1, 6], [1, 20], [1, 2], [1, 18]], [[1, 8], [1, 10], [1, 2], [1, 9]],
        [[1, 8], [1, 15], [1, 2], [1, 9]], [[1, 8], [1, 24], [1, 2], [1, 9]],
        [[1, 8], [1, 14], [1, 2], [1, 12]], [[1, 8], [1, 20], [1, 2], [1, 12]],
        [[1, 8], [1, 18], [1, 2], [1, 16]], [[1, 10], [1, 12], [1, 2], [1, 11]],
        [[1, 10], [1, 18], [1, 2], [1, 11]], [[1, 10], [1, 16], [1, 2], [1, 15]],
        [[1, 10], [1, 24], [1, 2], [1, 20]], [[1, 12], [1, 15], [1, 2], [1, 14]],
        [[1, 12], [1, 24], [1, 2], [1, 14]], [[1, 12], [1, 20], [1, 2], [1, 18]],
        [[1, 15], [1, 18], [1, 2], [1, 16]], [[1, 18], [1, 24], [1, 2], [1, 20]],
        [[1, 5], [1, 7], [1, 3], [1, 6]], [[1, 5], [1, 11], [1, 3], [1, 6]],
        [[1, 5], [1, 16], [1, 3], [1, 6]], [[1, 5], [1, 10], [1, 3], [1, 9]],
        [[1, 5], [1, 15], [1, 3], [1, 9]], [[1, 5], [1, 24], [1, 3], [1, 9]],
        [[1, 5], [1, 14], [1, 3], [1, 12]], [[1, 5], [1, 20], [1, 3], [1, 12]],
        [[1, 5], [1, 18], [1, 3], [1, 16]], [[1, 7], [1, 9], [1, 3], [1, 8]],
        [[1, 7], [1, 14], [1, 3], [1, 8]],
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
        ['Marcus', 10, 2, 5], ['Keisha', 10, 3, 5], ['Darius', 10, 4, 5], ['Shania', 10, 3, 10],
        ['Malik', 10, 7, 10], ['Brianna', 10, 9, 10], ['Isaiah', 12, 2, 3], ['Anjali', 12, 3, 4],
        ['Kevon', 12, 5, 6], ['Rehana', 12, 5, 12], ['Dillon', 12, 7, 12], ['Tiana', 12, 11, 12],
        ['Sheldon', 14, 2, 7], ['Krystal', 14, 3, 7], ['Justin', 14, 4, 7], ['Alana', 14, 5, 7],
        ['Akeem', 14, 6, 7], ['Shenelle', 15, 2, 3], ['Brandon', 15, 2, 5], ['Kavita', 15, 3, 5],
        ['Nolan', 15, 4, 5], ['Malia', 16, 3, 4], ['Trevor', 16, 3, 8], ['Saffiya', 16, 5, 8],
        ['Damian', 16, 7, 8], ['Nadine', 18, 2, 3], ['Kieran', 18, 5, 6], ['Roshni', 18, 2, 9],
        ['Gavin', 18, 4, 9], ['Selena', 18, 5, 9], ['Micah', 18, 7, 9], ['Talia', 18, 8, 9],
        ['Elijah', 20, 3, 4], ['Amara', 20, 2, 5], ['Jordan', 20, 3, 5], ['Priyanka', 20, 4, 5],
        ['Xavier', 20, 3, 10], ['Renata', 20, 7, 10], ['Colin', 20, 9, 10], ['Vani', 21, 2, 3],
        ['Aaron', 21, 2, 7], ['Cherise', 21, 3, 7], ['Darren', 21, 4, 7], ['Farah', 21, 5, 7],
        ['Nathan', 21, 6, 7],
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
        [12, 58, 3], [17, 53, 3], [22, 48, 3], [27, 43, 3], [32, 38, 3], [37, 33, 3], [42, 28, 3],
        [47, 23, 3], [52, 18, 3], [57, 13, 3], [17, 47, 3], [22, 42, 3], [27, 37, 3], [32, 32, 3],
        [37, 27, 3], [42, 22, 3], [47, 17, 3], [12, 46, 3], [17, 41, 3], [22, 36, 3], [27, 31, 3],
        [32, 26, 3], [37, 21, 3], [42, 16, 3], [47, 11, 3], [12, 40, 3], [17, 35, 3], [22, 30, 3],
        [27, 25, 3], [32, 20, 3], [37, 15, 3], [42, 10, 3], [12, 34, 3], [17, 29, 3], [22, 24, 3],
        [27, 19, 3], [32, 14, 3], [12, 28, 3], [17, 23, 3], [22, 18, 3], [27, 13, 3], [17, 17, 3],
        [12, 16, 3], [17, 11, 3], [12, 48, 4],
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
        ['Mr Mohammed', 'laptop', 5, 200], ['Ms Singh', 'watch', 10, 240],
        ['Mrs Baptiste', 'kettle', 15, 440], ['Mr Maharaj', 'mixer', 20, 360],
        ['Ms Charles', 'sofa', 25, 680], ['Mrs Lewis', 'clock', 30, 480],
        ['Mr Thomas', 'desk', 35, 920], ['Ms George', 'oven', 40, 600],
        ['Mrs Williams', 'phone', 5, 200], ['Mr Khan', 'lamp', 10, 240],
        ['Ms Joseph', 'mirror', 15, 440], ['Mrs Peters', 'toaster', 20, 360],
        ['Mr Ramkissoon', 'dryer', 25, 680], ['Ms Edwards', 'bench', 30, 480],
        ['Mrs Persad', 'iron', 35, 920], ['Mr Ali', 'shelf', 40, 600], ['Ms Brown', 'drone', 5, 200],
        ['Mrs Clarke', 'stool', 10, 240], ['Mr Hosein', 'fridge', 15, 440],
        ['Ms Phillip', 'heater', 20, 360], ['Mrs Samaroo', 'cooker', 25, 680],
        ['Mr Richards', 'stereo', 30, 480], ['Ms Narine', 'router', 35, 920],
        ['Mrs James', 'screen', 40, 600], ['Mr Balkaran', 'cooler', 5, 200],
        ['Ms Henry', 'juicer', 10, 240], ['Mrs Rampersad', 'mower', 15, 440],
        ['Mr Alexander', 'drill', 20, 360], ['Ms Noel', 'helmet', 25, 680],
        ['Mrs Deonarine', 'tent', 30, 480], ['Mr Pierre', 'jacket', 35, 920],
        ['Ms Francois', 'violin', 40, 600], ['Mrs Seepersad', 'piano', 5, 200],
        ['Mr Julien', 'kayak', 10, 240], ['Ms Douglas', 'wagon', 15, 440],
        ['Mrs Bissoon', 'bench', 20, 360], ['Mr Ragoonath', 'sofa', 25, 680],
        ['Ms Grant', 'table', 30, 480], ['Mrs Lalla', 'lamp', 35, 920],
        ['Mr Antoine', 'radio', 40, 600], ['Ms Vincent', 'chair', 5, 200],
        ['Mrs Sammy', 'fan', 10, 240], ['Mr Paul', 'stove', 15, 440],
        ['Ms Francis', 'grill', 20, 360], ['Mrs Sookdeo', 'bike', 25, 680],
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
        ['rope', 0.45], ['ribbon', 0.6], ['wire', 0.75], ['plank', 0.95], ['string', 1.15],
        ['pipe', 1.25], ['cloth', 1.35], ['hose', 1.5], ['tape', 1.65], ['chain', 1.85],
        ['cord', 2.05], ['pole', 2.15], ['fabric', 2.35], ['cable', 2.45], ['strip', 2.75],
        ['banner', 2.85], ['beam', 2.95], ['scarf', 3.15], ['belt', 3.25], ['lace', 3.55],
        ['thread', 3.65], ['track', 3.75], ['gutter', 3.95], ['fence', 4.05], ['board', 4.15],
        ['rail', 4.35], ['hedge', 4.65], ['carpet', 4.75], ['curtain', 4.85], ['trim', 5.15],
        ['braid', 5.25], ['twine', 5.45], ['sash', 5.6], ['mat', 5.75], ['rod', 6.15], ['tube', 6.4],
        ['plank', 6.75], ['wire', 7.05], ['cord', 7.45], ['ribbon', 7.8], ['hose', 8.25],
        ['chain', 8.6], ['rope', 9.15], ['cloth', 9.5], ['banner', 10.25],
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
        ['Marcus', 1, 'a $1.00 note'], ['Keisha', 50, 'a $50.00 note'],
        ['Darius', 100, 'a $100.00 note'], ['Shania', 2, 'two $1.00 notes'],
        ['Malik', 3, 'three $1.00 notes'], ['Brianna', 4, 'four $1.00 notes'],
        ['Isaiah', 6, 'a $5.00 note and a $1.00 note'],
        ['Anjali', 7, 'a $5.00 note and two $1.00 notes'],
        ['Kevon', 8, 'a $5.00 note and three $1.00 notes'],
        ['Rehana', 9, 'a $5.00 note and four $1.00 notes'],
        ['Dillon', 11, 'a $10.00 note and a $1.00 note'],
        ['Tiana', 12, 'a $10.00 note and two $1.00 notes'],
        ['Sheldon', 13, 'a $10.00 note and three $1.00 notes'],
        ['Krystal', 15, 'a $10.00 note and a $5.00 note'],
        ['Justin', 16, 'a $10.00 note, a $5.00 note and a $1.00 note'],
        ['Alana', 17, 'a $10.00 note, a $5.00 note and two $1.00 notes'],
        ['Akeem', 21, 'a $20.00 note and a $1.00 note'],
        ['Shenelle', 22, 'a $20.00 note and two $1.00 notes'],
        ['Brandon', 25, 'a $20.00 note and a $5.00 note'],
        ['Kavita', 26, 'a $20.00 note, a $5.00 note and a $1.00 note'],
        ['Nolan', 30, 'a $20.00 note and a $10.00 note'],
        ['Malia', 35, 'a $20.00 note, a $10.00 note and a $5.00 note'],
        ['Trevor', 40, 'two $20.00 notes'], ['Saffiya', 45, 'two $20.00 notes and a $5.00 note'],
        ['Damian', 55, 'a $50.00 note and a $5.00 note'],
        ['Nadine', 60, 'a $50.00 note and a $10.00 note'],
        ['Kieran', 65, 'a $50.00 note, a $10.00 note and a $5.00 note'],
        ['Roshni', 70, 'a $50.00 note and a $20.00 note'],
        ['Gavin', 75, 'a $50.00 note, a $20.00 note and a $5.00 note'],
        ['Selena', 80, 'a $50.00 note, a $20.00 note and a $10.00 note'],
        ['Micah', 15, 'three $5.00 notes'], ['Talia', 20, 'four $5.00 notes'],
        ['Elijah', 30, 'three $10.00 notes'], ['Amara', 40, 'four $10.00 notes'],
        ['Jordan', 60, 'three $20.00 notes'], ['Priyanka', 80, 'four $20.00 notes'],
        ['Xavier', 90, 'a $50.00 note and two $20.00 notes'], ['Renata', 25, 'five $5.00 notes'],
        ['Colin', 50, 'five $10.00 notes'], ['Vani', 100, 'two $50.00 notes'],
        ['Aaron', 100, 'five $20.00 notes'], ['Cherise', 110, 'a $100.00 note and a $10.00 note'],
        ['Darren', 120, 'a $100.00 note and a $20.00 note'],
        ['Farah', 125, 'a $100.00 note, a $20.00 note and a $5.00 note'],
        ['Nathan', 150, 'a $100.00 note and a $50.00 note'],
      ],
      render([name, dollars, noteDesc]) {
        const ans = dollars * 4;
        const exchangeText = noteDesc || `a $${dollars}.00 note`;
        return {
          promptHtml: `<p class="q-text">How many quarters (25&cent; coins) will ${name} get in exchange for ${exchangeText}?</p>`,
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
        ['Marcus', 'notebook', 2.25, 3.4], ['Keisha', 'pencil case', 3.05, 4.57],
        ['Darius', 'shirt', 3.85, 5.74], ['Shania', 'wallet', 4.65, 6.91],
        ['Malik', 'umbrella', 4.85, 7.48], ['Brianna', 'flask', 5.65, 8.65],
        ['Isaiah', 'towel', 6.45, 9.82], ['Anjali', 'keychain', 7.25, 10.99],
        ['Kevon', 'bracelet', 7.45, 11.56], ['Rehana', 'sandal', 8.25, 12.73],
        ['Dillon', 'frame', 9.05, 13.9], ['Tiana', 'clock', 9.85, 15.07],
        ['Sheldon', 'candle', 10.05, 15.64], ['Krystal', 'pouch', 10.85, 16.81],
        ['Justin', 'sunglasses', 11.65, 17.98], ['Alana', 'gloves', 12.45, 19.15],
        ['Akeem', 'pillow', 12.65, 13.87], ['Shenelle', 'blanket', 13.45, 15.04],
        ['Brandon', 'bowl', 14.25, 16.21], ['Kavita', 'plate', 15.05, 17.38],
        ['Nolan', 'jar', 15.25, 17.95], ['Malia', 'basket', 16.05, 19.12],
        ['Trevor', 'mirror', 16.85, 20.29], ['Saffiya', 'comb', 17.65, 21.46],
        ['Damian', 'brush', 17.85, 22.03], ['Nadine', 'diary', 18.65, 23.2],
        ['Kieran', 'folder', 19.45, 24.37], ['Roshni', 'binder', 20.25, 25.54],
        ['Gavin', 'stapler', 20.45, 26.11], ['Selena', 'marker', 21.25, 27.28],
        ['Micah', 'sketchpad', 22.05, 28.45], ['Talia', 'paint set', 22.85, 29.62],
        ['Elijah', 'chess set', 23.05, 24.34], ['Amara', 'domino set', 23.85, 25.51],
        ['Jordan', 'frisbee', 24.65, 26.68], ['Priyanka', 'whistle', 25.45, 27.85],
        ['Xavier', 'jump rope', 25.65, 28.42], ['Renata', 'jersey', 26.45, 29.59],
        ['Colin', 'visor', 27.25, 30.76], ['Vani', 'thermos', 28.05, 31.93],
        ['Aaron', 'lunchbox', 28.25, 32.5], ['Cherise', 'slipper', 29.05, 33.67],
        ['Darren', 'apron', 29.85, 34.84], ['Farah', 'planter', 30.65, 36.01],
        ['Nathan', 'lantern', 30.85, 36.58],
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
        [2, 2, 'twice'], [11, 2, 'twice'], [12, 2, 'twice'], [13, 2, 'twice'], [14, 2, 'twice'],
        [15, 2, 'twice'], [16, 2, 'twice'], [2, 3, 'three times'], [7, 3, 'three times'],
        [8, 3, 'three times'], [9, 3, 'three times'], [10, 3, 'three times'], [11, 3, 'three times'],
        [12, 3, 'three times'], [13, 3, 'three times'], [14, 3, 'three times'],
        [15, 3, 'three times'], [16, 3, 'three times'], [6, 4, 'four times'], [7, 4, 'four times'],
        [8, 4, 'four times'], [9, 4, 'four times'], [10, 4, 'four times'], [11, 4, 'four times'],
        [12, 4, 'four times'], [13, 4, 'four times'], [14, 4, 'four times'], [15, 4, 'four times'],
        [2, 5, 'five times'], [3, 5, 'five times'], [4, 5, 'five times'], [5, 5, 'five times'],
        [6, 5, 'five times'], [7, 5, 'five times'], [8, 5, 'five times'], [9, 5, 'five times'],
        [10, 5, 'five times'], [11, 5, 'five times'], [12, 5, 'five times'], [2, 6, 'six times'],
        [3, 6, 'six times'], [4, 6, 'six times'], [5, 6, 'six times'], [6, 6, 'six times'],
        [7, 6, 'six times'],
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
        [38, 9, 5, 7, 7, 4], [51, 10, 8, 12, 9, 3], [61, 11, 11, 9, 11, 7], [43, 12, 7, 6, 6, 6],
        [56, 13, 10, 11, 8, 5], [54, 14, 6, 8, 10, 4], [51, 15, 9, 13, 5, 3], [54, 16, 5, 10, 7, 7],
        [59, 17, 8, 7, 9, 6], [63, 18, 11, 12, 11, 5], [44, 9, 7, 9, 6, 4], [49, 10, 10, 6, 8, 3],
        [51, 11, 6, 11, 10, 7], [49, 12, 9, 8, 5, 6], [55, 13, 5, 13, 7, 5], [51, 14, 8, 10, 9, 4],
        [56, 15, 11, 7, 11, 3], [60, 16, 7, 12, 6, 7], [56, 17, 10, 9, 8, 6], [54, 18, 6, 6, 10, 5],
        [50, 9, 9, 11, 5, 4], [39, 10, 5, 8, 7, 3], [57, 11, 8, 13, 9, 7], [62, 12, 11, 10, 11, 6],
        [44, 13, 7, 7, 6, 5], [57, 14, 10, 12, 8, 4], [55, 15, 6, 9, 10, 3], [49, 16, 9, 6, 5, 7],
        [55, 17, 5, 11, 7, 6], [60, 18, 8, 8, 9, 5], [54, 9, 11, 13, 11, 4], [45, 10, 7, 10, 6, 3],
        [55, 11, 10, 7, 8, 7], [52, 12, 6, 12, 10, 6], [50, 13, 9, 9, 5, 5], [48, 14, 5, 6, 7, 4],
        [52, 15, 8, 11, 9, 3], [62, 16, 11, 8, 11, 7], [61, 17, 7, 13, 6, 6], [57, 18, 10, 10, 8, 5],
        [45, 9, 6, 7, 10, 4], [51, 10, 9, 12, 5, 3], [45, 11, 5, 9, 7, 7], [50, 12, 8, 6, 9, 6],
        [63, 13, 11, 11, 11, 5],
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
        ['Marcus', 'woke up', 'ten past four', 4, 10],
        ['Keisha', 'ate breakfast', 'quarter to ten', 9, 45],
        ['Darius', 'left for school', 'twenty past two', 2, 20],
        ['Shania', 'arrived at school', 'five to eight', 7, 55],
        ['Malik', 'started class', 'half past twelve', 12, 30],
        ['Brianna', 'went to recess', 'five past five', 5, 5],
        ['Isaiah', 'had lunch', 'twenty to eleven', 10, 40],
        ['Anjali', 'left school', 'quarter past three', 3, 15],
        ['Kevon', 'reached home', 'ten to nine', 8, 50],
        ['Rehana', 'started chores', 'twenty-five past one', 1, 25],
        ['Dillon', 'began homework', 'six o\'clock', 6, 0],
        ['Tiana', 'played cricket', 'twenty-five to twelve', 11, 35],
        ['Sheldon', 'practised football', 'ten past four', 4, 10],
        ['Krystal', 'had dinner', 'quarter to ten', 9, 45],
        ['Justin', 'read a book', 'twenty past two', 2, 20],
        ['Alana', 'took a bath', 'five to eight', 7, 55],
        ['Akeem', 'watched the news', 'half past twelve', 12, 30],
        ['Shenelle', 'fed the dog', 'five past five', 5, 5],
        ['Brandon', 'watered the plants', 'twenty to eleven', 10, 40],
        ['Kavita', 'called grandmother', 'quarter past three', 3, 15],
        ['Nolan', 'rode a bicycle', 'ten to nine', 8, 50],
        ['Malia', 'went to music class', 'twenty-five past one', 1, 25],
        ['Trevor', 'left the park', 'six o\'clock', 6, 0],
        ['Saffiya', 'started swimming', 'twenty-five to twelve', 11, 35],
        ['Damian', 'finished art class', 'ten past four', 4, 10],
        ['Nadine', 'went to the market', 'quarter to ten', 9, 45],
        ['Kieran', 'boarded the maxi', 'twenty past two', 2, 20],
        ['Roshni', 'arrived at church', 'five to eight', 7, 55],
        ['Gavin', 'left the clinic', 'half past twelve', 12, 30],
        ['Selena', 'opened the shop', 'five past five', 5, 5],
        ['Micah', 'started baking', 'twenty to eleven', 10, 40],
        ['Talia', 'finished studying', 'quarter past three', 3, 15],
        ['Elijah', 'cleaned the room', 'ten to nine', 8, 50],
        ['Amara', 'went to choir', 'twenty-five past one', 1, 25],
        ['Jordan', 'started chess club', 'six o\'clock', 6, 0],
        ['Priyanka', 'visited a cousin', 'twenty-five to twelve', 11, 35],
        ['Xavier', 'packed the school bag', 'ten past four', 4, 10],
        ['Renata', 'finished lunch', 'quarter to ten', 9, 45],
        ['Colin', 'began painting', 'twenty past two', 2, 20],
        ['Vani', 'left the gym', 'five to eight', 7, 55],
        ['Aaron', 'started dance class', 'half past twelve', 12, 30],
        ['Cherise', 'finished piano', 'five past five', 5, 5],
        ['Darren', 'went to bed', 'twenty to eleven', 10, 40],
        ['Farah', 'ate a snack', 'quarter past three', 3, 15],
        ['Nathan', 'left the beach', 'ten to nine', 8, 50],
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
        ['Marcus', 7, 40, 20, '20 minutes'], ['Keisha', 8, 5, 40, '40 minutes'],
        ['Darius', 8, 30, 15, 'a quarter of an hour'], ['Shania', 8, 55, 35, '35 minutes'],
        ['Malik', 9, 30, 55, '55 minutes'], ['Brianna', 7, 50, 30, 'half of an hour'],
        ['Isaiah', 8, 15, 50, '50 minutes'], ['Anjali', 8, 40, 25, '25 minutes'],
        ['Kevon', 9, 10, 45, 'three-quarters of an hour'], ['Rehana', 7, 35, 20, '20 minutes'],
        ['Dillon', 8, 0, 40, '40 minutes'], ['Tiana', 8, 25, 15, 'a quarter of an hour'],
        ['Sheldon', 8, 50, 35, '35 minutes'], ['Krystal', 9, 20, 55, '55 minutes'],
        ['Justin', 7, 45, 30, 'half of an hour'], ['Alana', 8, 10, 50, '50 minutes'],
        ['Akeem', 8, 35, 25, '25 minutes'], ['Shenelle', 9, 0, 45, 'three-quarters of an hour'],
        ['Brandon', 7, 30, 20, '20 minutes'], ['Kavita', 7, 55, 40, '40 minutes'],
        ['Nolan', 8, 20, 15, 'a quarter of an hour'], ['Malia', 8, 45, 35, '35 minutes'],
        ['Trevor', 9, 15, 55, '55 minutes'], ['Saffiya', 7, 40, 30, 'half of an hour'],
        ['Damian', 8, 5, 50, '50 minutes'], ['Nadine', 8, 30, 25, '25 minutes'],
        ['Kieran', 8, 55, 45, 'three-quarters of an hour'], ['Roshni', 9, 30, 20, '20 minutes'],
        ['Gavin', 7, 50, 40, '40 minutes'], ['Selena', 8, 15, 15, 'a quarter of an hour'],
        ['Micah', 8, 40, 35, '35 minutes'], ['Talia', 9, 10, 55, '55 minutes'],
        ['Elijah', 7, 35, 30, 'half of an hour'], ['Amara', 8, 0, 50, '50 minutes'],
        ['Jordan', 8, 25, 25, '25 minutes'], ['Priyanka', 8, 50, 45, 'three-quarters of an hour'],
        ['Xavier', 9, 20, 20, '20 minutes'], ['Renata', 7, 45, 40, '40 minutes'],
        ['Colin', 8, 10, 15, 'a quarter of an hour'], ['Vani', 8, 35, 35, '35 minutes'],
        ['Aaron', 9, 0, 55, '55 minutes'], ['Cherise', 7, 30, 30, 'half of an hour'],
        ['Darren', 7, 55, 50, '50 minutes'], ['Farah', 8, 20, 25, '25 minutes'],
        ['Nathan', 8, 45, 45, 'three-quarters of an hour'],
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
        ['eq_tri', '3 lines of symmetry'], ['oct', '8 lines of symmetry'],
        ['star4', '4 lines of symmetry (vertical, horizontal, and 2 diagonals)'],
        ['star5', '5 lines of symmetry'], ['star6', '6 lines of symmetry'],
        ['star8', '8 lines of symmetry'], ['env_h', '1 horizontal line of symmetry'],
        ['iso_tri_r', '1 horizontal line of symmetry'],
        ['iso_tri_l', '1 horizontal line of symmetry'], ['iso_tri_d', '1 vertical line of symmetry'],
        ['iso_tri_diag', '1 diagonal line of symmetry'],
        ['iso_tri_diag2', '1 diagonal line of symmetry'], ['arrow_up', '1 vertical line of symmetry'],
        ['arrow_left', '1 horizontal line of symmetry'],
        ['arrow_down', '1 vertical line of symmetry'],
        ['arrow_dbl', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['arrow_dbl_v', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['trap_h', '1 horizontal line of symmetry'], ['trap_inv', '1 vertical line of symmetry'],
        ['kite_h', '1 horizontal line of symmetry'],
        ['rect_v', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['cross_x', '4 lines of symmetry (vertical, horizontal, and 2 diagonals)'],
        ['letter_A', '1 vertical line of symmetry'], ['letter_C', '1 horizontal line of symmetry'],
        ['letter_D', '1 horizontal line of symmetry'], ['letter_E', '1 horizontal line of symmetry'],
        ['letter_I', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['letter_M', '1 vertical line of symmetry'], ['letter_U', '1 vertical line of symmetry'],
        ['letter_V', '1 vertical line of symmetry'], ['letter_W', '1 vertical line of symmetry'],
        ['letter_Y', '1 vertical line of symmetry'],
        ['letter_X', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['oval', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['house_r', '1 horizontal line of symmetry'], ['chev_r', '1 horizontal line of symmetry'],
        ['chev_d', '1 vertical line of symmetry'],
        ['bowtie', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['hourglass', '2 lines of symmetry (1 vertical, 1 horizontal)'],
        ['crown', '1 vertical line of symmetry'], ['cross_tall', '1 vertical line of symmetry'],
        ['semicircle', '1 vertical line of symmetry'],
        ['semicircle_r', '1 horizontal line of symmetry'],
        ['quarter_circ', '1 diagonal line of symmetry'],
        ['hex_wide', '2 lines of symmetry (1 vertical, 1 horizontal)'],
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
          env_h: ['<rect x="28" y="32" width="104" height="68" fill="#fff" stroke="#111" stroke-width="1.8"/><polyline points="28,32 80,66 28,100" fill="none" stroke="#111" stroke-width="1.8"/>', '<line x1="16" y1="66" x2="144" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri_r: ['<polygon points="134,66 34,20 34,112" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="20" y1="66" x2="146" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri_l: ['<polygon points="26,66 126,20 126,112" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="14" y1="66" x2="140" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri_d: ['<polygon points="34,20 126,20 80,118" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="126" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri_diag: ['<polygon points="36,22 124,22 36,110" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="28" y1="14" x2="94" y2="80" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          iso_tri_diag2: ['<polygon points="36,110 36,22 124,110" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="28" y1="118" x2="94" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          arrow_up: ['<polygon points="80,14 118,56 98,56 98,118 62,118 62,56 42,56" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="126" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          arrow_left: ['<polygon points="22,66 68,28 68,48 138,48 138,84 68,84 68,104" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="12" y1="66" x2="148" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          arrow_down: ['<polygon points="62,14 98,14 98,76 118,76 80,118 42,76 62,76" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="126" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          arrow_dbl: ['<polygon points="18,66 48,34 48,52 112,52 112,34 142,66 112,98 112,80 48,80 48,98" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="22" x2="80" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="10" y1="66" x2="150" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          arrow_dbl_v: ['<polygon points="80,12 112,42 94,42 94,90 112,90 80,120 48,90 66,90 66,42 48,42" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="4" x2="80" y2="128" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="36" y1="66" x2="124" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          trap_h: ['<polygon points="38,22 122,42 122,90 38,110" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="24" y1="66" x2="136" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          trap_inv: ['<polygon points="24,26 136,26 112,106 48,106" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="14" x2="80" y2="118" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          kite_h: ['<polygon points="20,66 60,26 140,66 60,106" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="10" y1="66" x2="150" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          rect_v: ['<rect x="48" y="16" width="64" height="100" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="36" y1="66" x2="124" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_A: ['<polygon points="80,16 124,114 102,114 93,92 67,92 58,114 36,114" fill="#fff" stroke="#111" stroke-width="1.8"/><polygon points="80,44 88,74 72,74" fill="#fff" stroke="#111" stroke-width="1.6"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_C: ['<polygon points="118,22 42,22 42,110 118,110 118,90 62,90 62,42 118,42" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="28" y1="66" x2="132" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_D: ['<path d="M 42,20 L 82,20 A 46,46 0 0 1 82,112 L 42,112 Z" fill="#fff" stroke="#111" stroke-width="1.8"/><path d="M 60,38 L 80,38 A 28,28 0 0 1 80,94 L 60,94 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>', '<line x1="28" y1="66" x2="140" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_E: ['<polygon points="116,20 44,20 44,112 116,112 116,94 64,94 64,74 104,74 104,58 64,58 64,38 116,38" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="30" y1="66" x2="130" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_I: ['<polygon points="44,20 116,20 116,38 90,38 90,94 116,94 116,112 44,112 44,94 70,94 70,38 44,38" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="32" y1="66" x2="128" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_M: ['<polygon points="32,114 32,18 52,18 80,68 108,18 128,18 128,114 108,114 108,56 80,104 52,56 52,114" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_U: ['<polygon points="42,20 62,20 62,90 98,90 98,20 118,20 118,110 42,110" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_V: ['<polygon points="34,20 56,20 80,82 104,20 126,20 90,112 70,112" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_W: ['<polygon points="26,18 46,18 58,82 72,36 88,36 102,82 114,18 134,18 112,114 94,114 80,66 66,114 48,114" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_Y: ['<polygon points="36,20 58,20 80,54 102,20 124,20 90,72 90,112 70,112 70,72" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="10" x2="80" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          letter_X: ['<polygon points="42,18 64,18 80,46 96,18 118,18 92,66 118,114 96,114 80,86 64,114 42,114 68,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="30" y1="66" x2="130" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          oval: ['<ellipse cx="80" cy="66" rx="56" ry="34" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="22" x2="80" y2="110" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="14" y1="66" x2="146" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          house_r: ['<polygon points="28,28 88,28 132,66 88,104 28,104" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="16" y1="66" x2="144" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          chev_r: ['<polygon points="34,22 82,22 130,66 82,110 34,110 80,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="22" y1="66" x2="142" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          chev_d: ['<polygon points="30,22 80,68 130,22 130,64 80,112 30,64" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="12" x2="80" y2="122" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          bowtie: ['<polygon points="26,24 80,54 134,24 134,108 80,78 26,108" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="14" x2="80" y2="118" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="16" y1="66" x2="144" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          hourglass: ['<polygon points="38,16 122,16 92,66 122,116 38,116 68,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="8" x2="80" y2="124" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="28" y1="66" x2="132" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          crown: ['<polygon points="26,104 26,34 56,64 80,22 104,64 134,34 134,104" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="12" x2="80" y2="116" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          cross_tall: ['<polygon points="68,14 92,14 92,42 122,42 122,64 92,64 92,118 68,118 68,64 38,64 38,42 68,42" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="6" x2="80" y2="126" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          semicircle: ['<path d="M 28,92 A 52,52 0 0 1 132,92 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="28" x2="80" y2="106" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          semicircle_r: ['<path d="M 54,16 A 50,50 0 0 1 54,116 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="40" y1="66" x2="118" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          quarter_circ: ['<path d="M 36,108 L 36,24 A 84,84 0 0 1 120,108 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="28" y1="116" x2="106" y2="38" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
          hex_wide: ['<polygon points="46,28 114,28 140,66 114,104 46,104 20,66" fill="#fff" stroke="#111" stroke-width="1.8"/>', '<line x1="80" y1="16" x2="80" y2="116" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/><line x1="10" y1="66" x2="150" y2="66" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>'],
        };
        let entry = shapes[kind];
        if (!entry) {
          const cx = 80, cy = 66;
          const axes = (n, rad, startDeg = -90) => Array.from({ length: n }, (_, k) => {
            const a = ((startDeg + (k * 180) / n) * Math.PI) / 180;
            return `<line x1="${(cx - rad * Math.cos(a)).toFixed(1)}" y1="${(cy - rad * Math.sin(a)).toFixed(1)}" x2="${(cx + rad * Math.cos(a)).toFixed(1)}" y2="${(cy + rad * Math.sin(a)).toFixed(1)}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>`;
          }).join('');
          if (kind === 'eq_tri') {
            const ty = 74, R = 52;
            const pts = [0, 1, 2].map((i) => {
              const a = ((-90 + i * 120) * Math.PI) / 180;
              return `${(cx + R * Math.cos(a)).toFixed(1)},${(ty + R * Math.sin(a)).toFixed(1)}`;
            }).join(' ');
            const syms = [0, 1, 2].map((i) => {
              const a = ((-90 + i * 120) * Math.PI) / 180;
              return `<line x1="${(cx + 58 * Math.cos(a)).toFixed(1)}" y1="${(ty + 58 * Math.sin(a)).toFixed(1)}" x2="${(cx - 36 * Math.cos(a)).toFixed(1)}" y2="${(ty - 36 * Math.sin(a)).toFixed(1)}" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,3"/>`;
            }).join('');
            entry = [`<polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.8"/>`, syms];
          } else if (kind === 'oct') {
            const pts = Array.from({ length: 8 }, (_, i) => {
              const a = ((22.5 + i * 45) * Math.PI) / 180;
              return `${(cx + 48 * Math.cos(a)).toFixed(1)},${(cy + 48 * Math.sin(a)).toFixed(1)}`;
            }).join(' ');
            entry = [`<polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.8"/>`, axes(8, 56, 0)];
          } else if (kind === 'cross_x') {
            const raw = [[-14,-46],[14,-46],[14,-14],[46,-14],[46,14],[14,14],[14,46],[-14,46],[-14,14],[-46,14],[-46,-14],[-14,-14]];
            const c45 = Math.SQRT1_2;
            const pts = raw.map(([x, y]) => `${(cx + (x - y) * c45).toFixed(1)},${(cy + (x + y) * c45).toFixed(1)}`).join(' ');
            entry = [`<polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.8"/>`, axes(4, 56, 0)];
          } else {
            const cfg = { star4: [4, 50, 18], star5: [5, 50, 20], star6: [6, 50, 26], star8: [8, 50, 28] }[kind];
            const [n, rO, rI] = cfg;
            const pts = Array.from({ length: 2 * n }, (_, i) => {
              const r = i % 2 === 0 ? rO : rI;
              const a = ((-90 + (i * 180) / n) * Math.PI) / 180;
              return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
            }).join(' ');
            entry = [`<polygon points="${pts}" fill="#fff" stroke="#111" stroke-width="1.8"/>`, axes(n, 56, -90)];
          }
        }
        const [body, symLines] = entry;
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
        ['Marcus', 'West', 'CLOCKWISE', 'East'], ['Keisha', 'West', 'CLOCKWISE', 'South'],
        ['Darius', 'East', 'ANTI-CLOCKWISE', 'South'], ['Shania', 'East', 'ANTI-CLOCKWISE', 'West'],
        ['Malik', 'South', 'ANTI-CLOCKWISE', 'North'], ['Brianna', 'South', 'ANTI-CLOCKWISE', 'West'],
        ['Isaiah', 'West', 'ANTI-CLOCKWISE', 'North'], ['Anjali', 'West', 'ANTI-CLOCKWISE', 'East'],
        ['Kevon', 'North', 'ANTI-CLOCKWISE', 'North-West'],
        ['Rehana', 'North-East', 'CLOCKWISE', 'East'],
        ['Dillon', 'East', 'ANTI-CLOCKWISE', 'North-East'],
        ['Tiana', 'South-East', 'CLOCKWISE', 'South'],
        ['Sheldon', 'South', 'ANTI-CLOCKWISE', 'South-East'],
        ['Krystal', 'South-West', 'CLOCKWISE', 'West'],
        ['Justin', 'West', 'ANTI-CLOCKWISE', 'South-West'],
        ['Alana', 'North-West', 'CLOCKWISE', 'North'],
        ['Akeem', 'North-East', 'ANTI-CLOCKWISE', 'North-West'],
        ['Shenelle', 'South-East', 'ANTI-CLOCKWISE', 'North-East'],
        ['Brandon', 'South-West', 'ANTI-CLOCKWISE', 'South-East'],
        ['Kavita', 'North-West', 'ANTI-CLOCKWISE', 'South-West'],
        ['Nolan', 'North', 'ANTI-CLOCKWISE', 'South-West'],
        ['Malia', 'North-East', 'CLOCKWISE', 'South'],
        ['Trevor', 'East', 'ANTI-CLOCKWISE', 'North-West'],
        ['Saffiya', 'South-East', 'CLOCKWISE', 'West'],
        ['Damian', 'South', 'ANTI-CLOCKWISE', 'North-East'],
        ['Nadine', 'South-West', 'CLOCKWISE', 'North'],
        ['Kieran', 'West', 'ANTI-CLOCKWISE', 'South-East'],
        ['Roshni', 'North-West', 'CLOCKWISE', 'East'],
        ['Gavin', 'North-East', 'ANTI-CLOCKWISE', 'South-West'],
        ['Selena', 'South-East', 'ANTI-CLOCKWISE', 'North-West'],
        ['Micah', 'South-West', 'ANTI-CLOCKWISE', 'North-East'],
        ['Talia', 'North-West', 'ANTI-CLOCKWISE', 'South-East'],
        ['Elijah', 'North', 'ANTI-CLOCKWISE', 'South-East'],
        ['Amara', 'North-East', 'CLOCKWISE', 'West'],
        ['Jordan', 'East', 'ANTI-CLOCKWISE', 'South-West'],
        ['Priyanka', 'South-East', 'CLOCKWISE', 'North'],
        ['Xavier', 'South', 'ANTI-CLOCKWISE', 'North-West'],
        ['Renata', 'South-West', 'CLOCKWISE', 'East'],
        ['Colin', 'West', 'ANTI-CLOCKWISE', 'North-East'],
        ['Vani', 'North-West', 'CLOCKWISE', 'South'],
        ['Aaron', 'North-East', 'ANTI-CLOCKWISE', 'South-East'],
        ['Cherise', 'South-East', 'ANTI-CLOCKWISE', 'South-West'],
        ['Darren', 'South-West', 'ANTI-CLOCKWISE', 'North-West'],
        ['Farah', 'North-West', 'ANTI-CLOCKWISE', 'North-East'],
        ['Nathan', 'North', 'ANTI-CLOCKWISE', 'North-East'],
      ],
      render([name, st, dir, en]) {
        const idx = { North: 0, 'North-East': 1, East: 2, 'South-East': 3, South: 4, 'South-West': 5, West: 6, 'North-West': 7 };
        const diff = dir === 'CLOCKWISE' ? (idx[en] - idx[st] + 8) % 8 : (idx[st] - idx[en] + 8) % 8;
        const ans = diff * 45;
        const stepDesc = diff % 2 === 0
          ? `${diff / 2} quarter-turn${diff / 2 === 1 ? '' : 's'} = ${diff / 2} &times; 90&deg;`
          : `${diff} eighth-turn${diff === 1 ? '' : 's'} = ${diff} &times; 45&deg;`;
        return {
          promptHtml: `<p class="q-text">${name} is facing the ${st}. ${name} turns ${dir} to face the ${en}. Through how many degrees has ${name} turned?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — Turning ${dir.toLowerCase()} from ${st} to ${en} is ${stepDesc} = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', prefix: 'a =', unit: 'degrees',
      syllabusObj: [127, 128],
      variants: [
        [50], [40], [30], [60], [20], [46], [54], [36],
        [24], [64], [58], [32], [42], [28], [68], [48],
        [18], [22], [26], [34], [38], [44], [52], [56], [62], [66], [70], [72], [15, 90, 3],
        [18, 90, 3], [21, 90, 3], [24, 90, 3], [27, 90, 3], [30, 90, 3], [33, 90, 3], [36, 90, 3],
        [42, 90, 3], [45, 90, 3], [36, 180, 2], [44, 180, 2], [50, 180, 2], [56, 180, 2],
        [64, 180, 2], [70, 180, 2], [76, 180, 2], [84, 180, 2], [92, 180, 2], [100, 180, 2],
        [108, 180, 2], [114, 180, 2], [120, 180, 2], [128, 180, 2], [132, 180, 2], [30, 180, 3],
        [36, 180, 3], [45, 180, 3], [54, 180, 3], [60, 180, 3], [75, 180, 3], [90, 180, 3],
        [105, 180, 3],
      ],
      render(v) {
        const known = v[0], totalDeg = v[1] || 90, cntA = v[2] || 2;
        const a = (totalDeg - known) / cntA;
        const countWord = cntA === 2 ? 'two' : 'three';
        if (totalDeg === 90) {
          const ox = 48, oy = 132, len = 108;
          const ray = (deg) => {
            const rad = (deg * Math.PI) / 180;
            return [ox + len * Math.cos(rad), oy - len * Math.sin(rad)];
          };
          const lbl = (deg, dist) => {
            const rad = (deg * Math.PI) / 180;
            return [ox + dist * Math.cos(rad), oy - dist * Math.sin(rad)];
          };
          let rays = '', aLbls = '';
          for (let i = 1; i <= cntA; i++) {
            const r = ray(i * a);
            rays += `<line x1="${ox}" y1="${oy}" x2="${r[0].toFixed(1)}" y2="${r[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
            const lp = lbl((i - 0.5) * a, cntA === 3 ? 82 : 74);
            aLbls += `<text x="${lp[0].toFixed(1)}" y="${(lp[1] + (i === 1 ? 4 : 0)).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">a</text>`;
          }
          const lk = lbl(cntA * a + known / 2, 68);
          return {
            promptHtml: `<p class="q-text">In the diagram below, the ${countWord} angles labelled &lsquo;<i>a</i>&rsquo; are equal. Calculate the value of &lsquo;<i>a</i>&rsquo;.</p>`,
            diagramHtml: `<svg viewBox="0 0 210 150" width="200" height="142" aria-label="Right angle split into angles">
              <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy - len}" stroke="#111" stroke-width="1.6"/>
              <line x1="${ox}" y1="${oy}" x2="${ox + len}" y2="${oy}" stroke="#111" stroke-width="1.6"/>
              ${rays}
              <rect x="${ox}" y="${oy - 15}" width="15" height="15" fill="none" stroke="#111" stroke-width="1.2"/>
              <text x="${lk[0].toFixed(1)}" y="${lk[1].toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
              ${aLbls}
            </svg>`,
            answer: a,
            solutionHtml: `<b>Answer: a = ${a}&deg;</b> — Right angle = 90&deg;. ${cntA}<i>a</i> = 90&deg; &minus; ${known}&deg; = ${90 - known}&deg;, so <i>a</i> = ${90 - known}&deg; &divide; ${cntA} = <b>${a}&deg;</b>.`,
          };
        }
        const ox = 130, oy = 128, len = 104;
        const ray = (deg) => {
          const rad = (deg * Math.PI) / 180;
          return [ox + len * Math.cos(rad), oy - len * Math.sin(rad)];
        };
        const lbl = (deg, dist) => {
          const rad = (deg * Math.PI) / 180;
          return [ox + dist * Math.cos(rad), oy - dist * Math.sin(rad)];
        };
        let rays = '', aLbls = '';
        for (let i = 1; i <= cntA; i++) {
          const r = ray(i * a);
          rays += `<line x1="${ox}" y1="${oy}" x2="${r[0].toFixed(1)}" y2="${r[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
          const lp = lbl((i - 0.5) * a, 68);
          aLbls += `<text x="${lp[0].toFixed(1)}" y="${(lp[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" font-style="italic">a</text>`;
        }
        const lk = lbl(cntA * a + known / 2, 64);
        return {
          promptHtml: `<p class="q-text">In the diagram below, the angles lie on a straight line and the ${countWord} angles labelled &lsquo;<i>a</i>&rsquo; are equal. Calculate the value of &lsquo;<i>a</i>&rsquo;.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 144" width="248" height="138" aria-label="Straight angle split into angles">
            <line x1="${ox - len}" y1="${oy}" x2="${ox + len}" y2="${oy}" stroke="#111" stroke-width="1.6"/>
            <path d="M ${ox - 24},${oy} A 24,24 0 0 1 ${ox + 24},${oy}" fill="none" stroke="#111" stroke-width="1.1"/>
            ${rays}
            <text x="${lk[0].toFixed(1)}" y="${(lk[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${known}&deg;</text>
            ${aLbls}
          </svg>`,
          answer: a,
          solutionHtml: `<b>Answer: a = ${a}&deg;</b> — Straight angle = 180&deg;. ${cntA}<i>a</i> = 180&deg; &minus; ${known}&deg; = ${180 - known}&deg;, so <i>a</i> = ${180 - known}&deg; &divide; ${cntA} = <b>${a}&deg;</b>.`,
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
        [[2, 3, 4, 5, 6], 6, 4, 0], [[4, 6, 3, 3, 1], 7, 1, 0], [[6, 3, 2, 1, 2], 8, 0, 3],
        [[2, 6, 1, 5, 3], 9, 1, 2], [[4, 3, 6, 3, 4], 10, 2, 0], [[6, 6, 5, 1, 5], 11, 0, 3],
        [[2, 3, 4, 5, 6], 12, 4, 0], [[4, 6, 3, 3, 1], 13, 0, 4], [[6, 3, 2, 1, 2], 14, 0, 3],
        [[2, 6, 1, 5, 3], 15, 1, 2], [[4, 3, 6, 3, 4], 16, 2, 3], [[6, 6, 5, 1, 5], 18, 0, 3],
        [[2, 3, 4, 5, 6], 20, 4, 0], [[4, 6, 3, 3, 1], 22, 3, 4], [[6, 3, 2, 1, 2], 24, 0, 3],
        [[2, 6, 1, 5, 3], 25, 1, 2], [[4, 3, 6, 3, 4], 6, 2, 0], [[6, 6, 5, 1, 5], 7, 0, 3],
        [[2, 3, 4, 5, 6], 8, 4, 0], [[4, 6, 3, 3, 1], 9, 2, 4], [[6, 3, 2, 1, 2], 10, 0, 3],
        [[2, 6, 1, 5, 3], 11, 1, 2], [[4, 3, 6, 3, 4], 12, 2, 3], [[6, 6, 5, 1, 5], 13, 0, 3],
        [[2, 3, 4, 5, 6], 14, 4, 0], [[4, 6, 3, 3, 1], 15, 1, 4], [[6, 3, 2, 1, 2], 16, 0, 3],
        [[2, 6, 1, 5, 3], 18, 1, 2], [[4, 3, 6, 3, 4], 20, 2, 0], [[6, 6, 5, 1, 5], 22, 0, 3],
        [[2, 3, 4, 5, 6], 24, 4, 0], [[4, 6, 3, 3, 1], 25, 1, 3], [[6, 3, 2, 1, 2], 6, 0, 3],
        [[2, 6, 1, 5, 3], 7, 1, 2], [[4, 3, 6, 3, 4], 8, 2, 3], [[6, 6, 5, 1, 5], 9, 0, 3],
        [[2, 3, 4, 5, 6], 10, 4, 0], [[4, 6, 3, 3, 1], 11, 1, 2], [[6, 3, 2, 1, 2], 12, 0, 3],
        [[2, 6, 1, 5, 3], 13, 1, 2], [[4, 3, 6, 3, 4], 14, 2, 0], [[6, 6, 5, 1, 5], 15, 0, 3],
        [[2, 3, 4, 5, 6], 16, 4, 0], [[4, 6, 3, 3, 1], 18, 1, 0], [[6, 3, 2, 1, 2], 20, 0, 3],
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
        [90, 60, 80], [90, 60, 95], [90, 60, 115], [90, 60, 130], [90, 65, 75], [90, 65, 90],
        [90, 65, 105], [90, 65, 120], [90, 65, 135], [90, 70, 85], [90, 70, 105], [90, 70, 120],
        [90, 70, 140], [90, 75, 80], [90, 75, 95], [90, 75, 110], [90, 75, 130], [90, 80, 60],
        [90, 80, 75], [90, 80, 100], [90, 80, 120], [90, 80, 135], [90, 85, 60], [90, 85, 75],
        [90, 85, 95], [90, 85, 115], [90, 85, 130], [90, 90, 60], [90, 90, 75], [90, 90, 95],
        [90, 90, 110], [90, 90, 125], [90, 95, 60], [90, 95, 75], [90, 95, 100], [90, 95, 115],
        [90, 100, 55], [90, 100, 75], [90, 100, 95], [90, 100, 115], [90, 105, 65], [90, 105, 95],
        [90, 110, 65], [90, 110, 85], [90, 115, 60],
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
        [7, 1, 2, 1, 1, 2], [10, 1, 2, 3, 1, 2], [10, 2, 3, 1, 1, 3], [16, 1, 3, 2, 1, 3],
        [16, 2, 3, 3, 1, 3], [21, 2, 3, 4, 1, 3], [8, 3, 4, 1, 3, 4], [15, 3, 4, 2, 1, 4],
        [9, 3, 4, 3, 1, 4], [26, 1, 4, 3, 3, 4], [7, 1, 5, 1, 1, 5], [12, 3, 5, 1, 2, 5],
        [10, 4, 5, 1, 4, 5], [15, 2, 5, 2, 1, 5], [19, 1, 5, 2, 2, 5], [23, 2, 5, 2, 3, 5],
        [9, 3, 5, 3, 1, 5], [13, 3, 5, 3, 2, 5], [25, 1, 5, 3, 3, 5], [16, 4, 5, 4, 1, 5],
        [27, 3, 5, 4, 3, 5], [7, 1, 3, 1, 5, 6], [10, 5, 6, 2, 1, 6], [19, 5, 6, 2, 5, 6],
        [25, 1, 3, 3, 1, 6], [16, 2, 3, 4, 1, 6], [10, 1, 8, 1, 1, 8], [9, 3, 4, 1, 5, 8],
        [16, 7, 8, 1, 7, 8], [7, 1, 8, 2, 3, 8], [10, 1, 2, 2, 5, 8], [14, 3, 8, 2, 7, 8],
        [18, 3, 4, 3, 1, 8], [23, 5, 8, 3, 3, 8], [15, 1, 2, 3, 7, 8], [24, 3, 4, 4, 1, 8],
        [18, 1, 2, 4, 5, 8], [7, 7, 9, 1, 1, 9], [8, 2, 3, 1, 4, 9], [12, 4, 9, 1, 5, 9],
        [9, 4, 9, 1, 8, 9], [12, 2, 3, 2, 1, 9], [15, 5, 9, 2, 2, 9], [19, 5, 9, 2, 4, 9],
        [8, 1, 3, 2, 7, 9],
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
        ['Marcus', 'Alana', 20, 2, 'half'], ['Keisha', 'Akeem', 33, 3, 'one-third'],
        ['Darius', 'Shenelle', 48, 4, 'one-quarter'], ['Shania', 'Brandon', 50, 5, 'one-fifth'],
        ['Malik', 'Kavita', 66, 6, 'one-sixth'], ['Brianna', 'Nolan', 30, 2, 'half'],
        ['Isaiah', 'Malia', 39, 3, 'one-third'], ['Anjali', 'Trevor', 56, 4, 'one-quarter'],
        ['Kevon', 'Saffiya', 75, 5, 'one-fifth'], ['Rehana', 'Damian', 78, 6, 'one-sixth'],
        ['Dillon', 'Nadine', 34, 2, 'half'], ['Tiana', 'Kieran', 54, 3, 'one-third'],
        ['Sheldon', 'Roshni', 64, 4, 'one-quarter'], ['Krystal', 'Gavin', 85, 5, 'one-fifth'],
        ['Justin', 'Selena', 108, 6, 'one-sixth'], ['Alana', 'Micah', 38, 2, 'half'],
        ['Akeem', 'Talia', 60, 3, 'one-third'], ['Shenelle', 'Elijah', 84, 4, 'one-quarter'],
        ['Brandon', 'Amara', 95, 5, 'one-fifth'], ['Kavita', 'Jordan', 120, 6, 'one-sixth'],
        ['Nolan', 'Priyanka', 48, 2, 'half'], ['Malia', 'Xavier', 66, 3, 'one-third'],
        ['Trevor', 'Renata', 92, 4, 'one-quarter'], ['Saffiya', 'Colin', 120, 5, 'one-fifth'],
        ['Damian', 'Vani', 132, 6, 'one-sixth'], ['Nadine', 'Aaron', 52, 2, 'half'],
        ['Kieran', 'Cherise', 81, 3, 'one-third'], ['Roshni', 'Darren', 100, 4, 'one-quarter'],
        ['Gavin', 'Farah', 130, 5, 'one-fifth'], ['Selena', 'Nathan', 162, 6, 'one-sixth'],
        ['Micah', 'Hema', 56, 2, 'half'], ['Talia', 'Wesley', 87, 3, 'one-third'],
        ['Elijah', 'Kendra', 120, 4, 'one-quarter'], ['Amara', 'Shane', 140, 5, 'one-fifth'],
        ['Jordan', 'Lydia', 174, 6, 'one-sixth'], ['Priyanka', 'Derrick', 66, 2, 'half'],
        ['Xavier', 'Meera', 93, 3, 'one-third'], ['Renata', 'Ethan', 128, 4, 'one-quarter'],
        ['Colin', 'Nisha', 165, 5, 'one-fifth'], ['Vani', 'Jason', 186, 6, 'one-sixth'],
        ['Aaron', 'Riana', 70, 2, 'half'], ['Cherise', 'Lucas', 108, 3, 'one-third'],
        ['Darren', 'Simone', 136, 4, 'one-quarter'], ['Farah', 'Victor', 175, 5, 'one-fifth'],
        ['Nathan', 'Yasmine', 216, 6, 'one-sixth'],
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
        ['Marcus', 'Nolan', 5, 3, 39], ['Keisha', 'Malia', 7, 4, 64], ['Darius', 'Trevor', 8, 5, 95],
        ['Shania', 'Saffiya', 9, 4, 88], ['Malik', 'Damian', 11, 5, 125],
        ['Brianna', 'Nadine', 13, 7, 196], ['Isaiah', 'Kieran', 7, 3, 39],
        ['Anjali', 'Roshni', 9, 5, 80], ['Kevon', 'Gavin', 11, 6, 114],
        ['Rehana', 'Selena', 12, 7, 154], ['Dillon', 'Micah', 13, 8, 200],
        ['Tiana', 'Talia', 14, 9, 252], ['Sheldon', 'Elijah', 15, 8, 104],
        ['Krystal', 'Amara', 16, 9, 144], ['Justin', 'Jordan', 10, 3, 57],
        ['Alana', 'Priyanka', 11, 4, 88], ['Akeem', 'Xavier', 13, 5, 125],
        ['Shenelle', 'Renata', 14, 5, 140], ['Brandon', 'Colin', 15, 4, 52],
        ['Kavita', 'Vani', 16, 7, 112], ['Nolan', 'Aaron', 17, 6, 114],
        ['Malia', 'Cherise', 17, 8, 176], ['Trevor', 'Darren', 18, 7, 175],
        ['Saffiya', 'Farah', 19, 8, 224], ['Damian', 'Nathan', 5, 2, 26],
        ['Nadine', 'Hema', 7, 2, 32], ['Kieran', 'Wesley', 9, 2, 38], ['Roshni', 'Kendra', 11, 3, 66],
        ['Gavin', 'Shane', 13, 4, 100], ['Selena', 'Lydia', 15, 7, 196],
        ['Micah', 'Derrick', 17, 9, 117], ['Talia', 'Meera', 19, 6, 96],
        ['Elijah', 'Ethan', 8, 7, 133], ['Amara', 'Nisha', 10, 7, 154],
        ['Jordan', 'Jason', 12, 5, 125], ['Priyanka', 'Riana', 14, 3, 84],
        ['Xavier', 'Lucas', 16, 5, 65], ['Renata', 'Simone', 17, 5, 80],
        ['Colin', 'Victor', 18, 5, 95], ['Vani', 'Yasmine', 19, 5, 110],
        ['Aaron', 'Marcus', 6, 5, 125], ['Cherise', 'Keisha', 7, 6, 168],
        ['Darren', 'Darius', 9, 8, 104], ['Farah', 'Shania', 11, 9, 144],
        ['Nathan', 'Malik', 13, 9, 171],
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
        ['Marcus', 1, 2, 1, 3], ['Keisha', 1, 2, 1, 7], ['Darius', 1, 2, 1, 9],
        ['Shania', 1, 2, 1, 11], ['Malik', 1, 2, 1, 12], ['Brianna', 1, 3, 3, 5],
        ['Isaiah', 1, 3, 4, 7], ['Anjali', 1, 3, 2, 9], ['Kevon', 1, 3, 1, 11],
        ['Rehana', 1, 3, 6, 11], ['Dillon', 2, 3, 1, 4], ['Tiana', 2, 3, 1, 8],
        ['Sheldon', 2, 3, 1, 11], ['Krystal', 1, 4, 2, 3], ['Justin', 1, 4, 1, 7],
        ['Alana', 1, 4, 1, 8], ['Akeem', 1, 4, 4, 9], ['Shenelle', 1, 4, 1, 12],
        ['Brandon', 3, 4, 1, 7], ['Kavita', 3, 4, 1, 12], ['Nolan', 1, 5, 1, 6],
        ['Malia', 1, 5, 5, 7], ['Trevor', 1, 5, 3, 10], ['Saffiya', 2, 5, 1, 7],
        ['Damian', 2, 5, 3, 8], ['Nadine', 3, 5, 1, 6], ['Kieran', 3, 5, 1, 10],
        ['Roshni', 4, 5, 1, 10], ['Gavin', 1, 6, 1, 5], ['Selena', 1, 6, 3, 8], ['Micah', 1, 6, 5, 9],
        ['Talia', 1, 6, 1, 12], ['Elijah', 5, 6, 1, 10], ['Amara', 1, 7, 3, 4],
        ['Jordan', 2, 7, 1, 3], ['Priyanka', 2, 7, 3, 5], ['Xavier', 4, 7, 1, 3],
        ['Renata', 5, 7, 1, 5], ['Colin', 1, 8, 1, 5], ['Vani', 1, 8, 5, 6], ['Aaron', 1, 8, 5, 12],
        ['Cherise', 3, 8, 2, 5], ['Darren', 3, 8, 1, 12], ['Farah', 5, 8, 1, 5],
        ['Nathan', 7, 8, 1, 10],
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
        ['Marcus', 15, 2, 1], ['Keisha', 17, 3, 1], ['Darius', 19, 4, 1], ['Shania', 21, 3, 2],
        ['Malik', 23, 4, 2], ['Brianna', 25, 5, 1], ['Isaiah', 27, 5, 2], ['Anjali', 29, 2, 2],
        ['Kevon', 12, 3, 3], ['Rehana', 14, 2, 1], ['Dillon', 16, 3, 1], ['Tiana', 18, 4, 1],
        ['Sheldon', 20, 3, 2], ['Krystal', 22, 4, 2], ['Justin', 24, 5, 1], ['Alana', 26, 5, 2],
        ['Akeem', 28, 2, 2], ['Shenelle', 30, 3, 3], ['Brandon', 13, 2, 1], ['Kavita', 15, 3, 1],
        ['Nolan', 17, 4, 1], ['Malia', 19, 3, 2], ['Trevor', 21, 4, 2], ['Saffiya', 23, 5, 1],
        ['Damian', 25, 5, 2], ['Nadine', 27, 2, 2], ['Kieran', 29, 3, 3], ['Roshni', 12, 2, 1],
        ['Gavin', 14, 3, 1], ['Selena', 16, 4, 1], ['Micah', 18, 3, 2], ['Talia', 20, 4, 2],
        ['Elijah', 22, 5, 1], ['Amara', 24, 5, 2], ['Jordan', 26, 2, 2], ['Priyanka', 28, 3, 3],
        ['Xavier', 30, 2, 1], ['Renata', 13, 3, 1], ['Colin', 15, 4, 1], ['Vani', 17, 3, 2],
        ['Aaron', 19, 4, 2], ['Cherise', 21, 5, 1], ['Darren', 23, 5, 2], ['Farah', 25, 2, 2],
        ['Nathan', 27, 3, 3],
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
        [1, 4, 1, 2], [1, 2, 4, 5], [3, 7, 1, 2], [1, 2, 3, 8], [4, 9, 1, 2], [1, 2, 3, 10],
        [3, 11, 1, 2], [1, 2, 8, 11], [7, 12, 1, 2], [3, 4, 1, 3], [1, 3, 1, 6], [4, 7, 1, 3],
        [1, 3, 5, 8], [5, 9, 1, 3], [1, 3, 7, 10], [4, 11, 1, 3], [1, 3, 9, 11], [11, 12, 1, 3],
        [1, 5, 2, 3], [2, 3, 5, 6], [5, 7, 2, 3], [2, 3, 7, 8], [7, 9, 2, 3], [2, 3, 9, 10],
        [5, 11, 2, 3], [2, 3, 10, 11], [2, 5, 1, 4], [1, 4, 1, 7], [6, 7, 1, 4], [1, 4, 1, 9],
        [8, 9, 1, 4], [1, 4, 1, 11], [6, 11, 1, 4], [1, 4, 1, 12], [3, 5, 3, 4], [3, 4, 2, 7],
        [1, 8, 3, 4], [3, 4, 2, 9], [1, 10, 3, 4], [3, 4, 2, 11], [7, 11, 3, 4], [3, 4, 5, 12],
        [1, 5, 3, 7], [3, 8, 1, 5], [1, 5, 4, 9],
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
        [1, 4, '25', 25, '0.006', 3, 500], [1, 5, '20', 20, '0.014', 7, 500],
        [1, 2, '50', 50, '0.018', 9, 500], [1, 10, '10', 10, '0.024', 3, 125],
        [3, 10, '30', 30, '0.028', 7, 250], [7, 10, '70', 70, '0.032', 4, 125],
        [9, 10, '90', 90, '0.036', 9, 250], [1, 20, '5', 5, '0.044', 11, 250],
        [3, 20, '15', 15, '0.045', 9, 200], [13, 20, '65', 65, '0.048', 6, 125],
        [17, 20, '85', 85, '0.055', 11, 200], [19, 20, '95', 95, '0.064', 8, 125],
        [1, 25, '4', 4, '0.065', 13, 200], [2, 25, '8', 8, '0.072', 9, 125],
        [4, 25, '16', 16, '0.085', 17, 200], [6, 25, '24', 24, '0.095', 19, 200],
        [7, 25, '28', 28, '0.12', 3, 25], [8, 25, '32', 32, '0.14', 7, 50],
        [9, 25, '36', 36, '0.15', 3, 20], [11, 25, '44', 44, '0.16', 4, 25],
        [12, 25, '48', 48, '0.175', 7, 40], [13, 25, '52', 52, '0.18', 9, 50],
        [14, 25, '56', 56, '0.22', 11, 50], [16, 25, '64', 64, '0.225', 9, 40],
        [17, 25, '68', 68, '0.24', 6, 25], [18, 25, '72', 72, '0.26', 13, 50],
        [19, 25, '76', 76, '0.275', 11, 40], [21, 25, '84', 84, '0.28', 7, 25],
        [22, 25, '88', 88, '0.32', 8, 25], [23, 25, '92', 92, '0.325', 13, 40],
        [24, 25, '96', 96, '0.34', 17, 50], [1, 40, '2.5', 2.5, '0.35', 7, 20],
        [3, 40, '7.5', 7.5, '0.36', 9, 25], [7, 40, '17.5', 17.5, '0.375', 3, 8],
        [9, 40, '22.5', 22.5, '0.38', 19, 50], [11, 40, '27.5', 27.5, '0.42', 21, 50],
        [13, 40, '32.5', 32.5, '0.44', 11, 25], [17, 40, '42.5', 42.5, '0.45', 9, 20],
        [19, 40, '47.5', 47.5, '0.48', 12, 25], [1, 12, '8 1/3', 8.333333333333334, '0.55', 11, 20],
        [5, 12, '41 2/3', 41.666666666666664, '0.625', 5, 8],
        [7, 12, '58 1/3', 58.333333333333336, '0.64', 16, 25],
        [11, 12, '91 2/3', 91.66666666666667, '0.65', 13, 20], [1, 16, '6.25', 6.25, '0.72', 18, 25],
        [3, 16, '18.75', 18.75, '0.875', 7, 8],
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
        ['sq', 1, 1, 9, 'NINTH'], ['sq', 2, 1, 7, 'SEVENTH'], ['sq', 2, 1, 11, 'ELEVENTH'],
        ['sq', 3, 1, 9, 'NINTH'], ['sq', 4, 1, 7, 'SEVENTH'], ['sq', 4, 1, 11, 'ELEVENTH'],
        ['sq', 6, 1, 7, 'SEVENTH'], ['sq', 6, 1, 11, 'ELEVENTH'], ['sq', 7, 1, 9, 'NINTH'],
        ['sq', 8, 1, 7, 'SEVENTH'], ['sq', 8, 1, 11, 'ELEVENTH'], ['sq', 9, 1, 9, 'NINTH'],
        ['sq', 10, 1, 7, 'SEVENTH'], ['sq', 10, 1, 11, 'ELEVENTH'], ['sq', 12, 1, 9, 'NINTH'],
        ['sq', 15, 1, 7, 'SEVENTH'], ['sq', 15, 1, 11, 'ELEVENTH'], ['sq', 20, 1, 9, 'NINTH'],
        ['sq', 0, 2, 7, 'SEVENTH'], ['sq', 0, 2, 11, 'ELEVENTH'], ['sq', 1, 2, 9, 'NINTH'],
        ['sq', 2, 2, 11, 'ELEVENTH'], ['sq', 3, 2, 9, 'NINTH'], ['sq', 4, 2, 7, 'SEVENTH'],
        ['sq', 4, 2, 11, 'ELEVENTH'], ['sq', 5, 2, 9, 'NINTH'], ['sq', 6, 2, 7, 'SEVENTH'],
        ['sq', 6, 2, 11, 'ELEVENTH'], ['sq', 7, 2, 9, 'NINTH'], ['sq', 8, 2, 7, 'SEVENTH'],
        ['sq', 8, 2, 11, 'ELEVENTH'], ['sq', 9, 2, 9, 'NINTH'], ['sq', 10, 2, 7, 'SEVENTH'],
        ['sq', 10, 2, 11, 'ELEVENTH'], ['sq', 12, 2, 9, 'NINTH'], ['sq', 15, 2, 7, 'SEVENTH'],
        ['sq', 15, 2, 11, 'ELEVENTH'], ['sq', 20, 2, 9, 'NINTH'], ['sq', 1, 3, 7, 'SEVENTH'],
        ['sq', 2, 3, 7, 'SEVENTH'], ['sq', 3, 3, 7, 'SEVENTH'], ['sq', 4, 3, 7, 'SEVENTH'],
        ['sq', 5, 3, 7, 'SEVENTH'], ['sq', 6, 3, 7, 'SEVENTH'], ['sq', 7, 3, 7, 'SEVENTH'],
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
        ['soup', 3, 1, 2, 125], ['juice', 3, 1, 2, 175], ['punch', 3, 1, 2, 250],
        ['tea', 3, 1, 2, 350], ['broth', 4, 0, 1, 125], ['sorrel', 4, 0, 1, 200],
        ['mauby', 4, 0, 1, 250], ['cocoa', 4, 0, 1, 400], ['lemonade', 4, 0, 1, 500],
        ['milk', 4, 1, 4, 125], ['soup', 4, 1, 4, 250], ['juice', 4, 1, 4, 425],
        ['punch', 4, 3, 4, 125], ['tea', 4, 3, 4, 250], ['broth', 5, 1, 2, 125],
        ['sorrel', 5, 1, 2, 250], ['mauby', 5, 1, 2, 275], ['cocoa', 5, 1, 2, 500],
        ['lemonade', 5, 3, 4, 125], ['milk', 5, 3, 4, 250], ['soup', 6, 1, 4, 250],
        ['juice', 6, 2, 5, 200], ['punch', 6, 2, 5, 400], ['tea', 7, 0, 1, 175],
        ['broth', 7, 0, 1, 200], ['sorrel', 7, 0, 1, 250], ['mauby', 7, 0, 1, 350],
        ['cocoa', 7, 0, 1, 500], ['lemonade', 7, 1, 4, 250], ['milk', 7, 3, 4, 250],
        ['soup', 8, 0, 1, 200], ['juice', 8, 0, 1, 250], ['punch', 8, 0, 1, 400],
        ['tea', 8, 0, 1, 500], ['broth', 8, 2, 5, 175], ['sorrel', 8, 2, 5, 200],
        ['mauby', 8, 2, 5, 300], ['cocoa', 8, 2, 5, 350], ['lemonade', 8, 2, 5, 400],
        ['milk', 8, 3, 4, 250], ['soup', 8, 3, 4, 350], ['juice', 9, 1, 2, 250],
        ['punch', 9, 1, 2, 500], ['tea', 9, 1, 4, 250], ['broth', 10, 0, 1, 250],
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
        ['Marcus', 'Brandon', 45.9, 2.9], ['Keisha', 'Kavita', 49, 4], ['Darius', 'Nolan', 52.1, 5.1],
        ['Shania', 'Malia', 55.2, 6.2], ['Malik', 'Trevor', 58.3, 7.3],
        ['Brianna', 'Saffiya', 58.4, 8.4], ['Isaiah', 'Damian', 54.7, 2.7],
        ['Anjali', 'Nadine', 57.8, 3.8], ['Kevon', 'Kieran', 60.9, 4.9], ['Rehana', 'Roshni', 64, 6],
        ['Dillon', 'Gavin', 64.1, 7.1], ['Tiana', 'Selena', 67.2, 8.2],
        ['Sheldon', 'Micah', 63.5, 2.5], ['Krystal', 'Talia', 66.6, 3.6],
        ['Justin', 'Elijah', 69.7, 4.7], ['Alana', 'Amara', 69.8, 5.8],
        ['Akeem', 'Jordan', 72.9, 6.9], ['Shenelle', 'Priyanka', 76, 8],
        ['Brandon', 'Xavier', 79.1, 9.1], ['Kavita', 'Renata', 75.4, 3.4],
        ['Nolan', 'Colin', 75.5, 4.5], ['Malia', 'Vani', 78.6, 5.6], ['Trevor', 'Aaron', 81.7, 6.7],
        ['Saffiya', 'Cherise', 84.8, 7.8], ['Damian', 'Darren', 87.9, 8.9],
        ['Nadine', 'Farah', 81.2, 3.2], ['Kieran', 'Nathan', 84.3, 4.3],
        ['Roshni', 'Hema', 87.4, 5.4], ['Gavin', 'Wesley', 90.5, 6.5],
        ['Selena', 'Kendra', 93.6, 7.6], ['Micah', 'Shane', 93.7, 8.7], ['Talia', 'Lydia', 90, 3],
        ['Elijah', 'Derrick', 93.1, 4.1], ['Amara', 'Meera', 96.2, 5.2],
        ['Jordan', 'Ethan', 99.3, 6.3], ['Priyanka', 'Nisha', 99.4, 7.4],
        ['Xavier', 'Jason', 102.5, 8.5], ['Renata', 'Riana', 98.8, 2.8],
        ['Colin', 'Lucas', 101.9, 3.9], ['Vani', 'Simone', 105, 5], ['Aaron', 'Victor', 105.1, 6.1],
        ['Cherise', 'Yasmine', 108.2, 7.2], ['Darren', 'Marcus', 111.3, 8.3],
        ['Farah', 'Keisha', 107.6, 2.6], ['Nathan', 'Darius', 110.7, 3.7],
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
        [9, 2], [9, 3], [9, 4], [9, 5], [12, 2], [12, 3], [12, 4], [12, 5], [15, 3], [15, 4], [15, 5],
        [18, 3], [18, 4], [18, 5], [21, 4], [21, 5], [24, 4], [24, 5], [27, 4], [27, 5], [30, 4],
        [30, 5], [33, 3], [33, 4], [33, 5], [36, 3], [36, 4], [36, 5], [39, 3], [39, 4], [39, 5],
        [42, 3], [42, 4], [42, 5], [45, 3], [45, 4], [45, 5], [48, 3], [48, 4], [48, 5], [51, 2],
        [51, 3], [51, 4], [51, 5], [54, 2],
      ],
      render([perim, k]) {
        const s = perim / 3;
        const outerEdges = k + 2;
        const newPerim = s * outerEdges;
        const kWords = { 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five' };
        const diag2 = k === 2
          ? `<polygon points="210,16 280,56 210,96" fill="none" stroke="#111" stroke-width="1.6"/>
             <polygon points="280,56 280,136 210,96" fill="none" stroke="#111" stroke-width="1.6"/>`
          : k === 3
            ? `<polygon points="184,96 224,26 264,96" fill="none" stroke="#111" stroke-width="1.6"/>
               <polygon points="224,26 304,26 264,96" fill="none" stroke="#111" stroke-width="1.6"/>
               <polygon points="264,96 304,26 344,96" fill="none" stroke="#111" stroke-width="1.6"/>`
            : Array.from({ length: k }, (_, i) => {
                const side = k === 4 ? 58 : 50, h = k === 4 ? 50 : 43, bx = k === 4 ? 176 : 168, by = 104;
                const x1 = bx + i * (side / 2);
                const pts = i % 2 === 0
                  ? `${x1},${by} ${x1 + side / 2},${by - h} ${x1 + side},${by}`
                  : `${x1},${by - h} ${x1 + side},${by - h} ${x1 + side / 2},${by}`;
                return `<polygon points="${pts}" fill="none" stroke="#111" stroke-width="1.6"/>`;
              }).join('');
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
          <p class="q-text" style="text-align:left;">(b) ${kWords[k]} triangles identical to PQR are combined as shown in Diagram II to form a new shape. Find the perimeter of the new shape.</p>`,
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
        [45, 24, 24], [65, 32, 35], [85, 40, 50], [110, 15, 25], [70, 35, 18], [90, 45, 28],
        [120, 20, 40], [55, 30, 20], [75, 36, 30], [95, 50, 42], [40, 24, 22], [60, 32, 32],
        [80, 40, 45], [100, 15, 24], [45, 25, 35], [65, 35, 50], [85, 45, 25], [110, 20, 36],
        [50, 30, 18], [70, 36, 28], [90, 50, 40], [120, 24, 20], [55, 32, 30], [75, 40, 42],
        [95, 15, 22], [40, 25, 32], [60, 35, 45], [80, 45, 24], [100, 20, 35], [45, 30, 50],
        [65, 36, 25], [85, 50, 36], [110, 24, 18], [50, 32, 28], [70, 40, 40], [90, 15, 20],
        [120, 25, 30], [55, 35, 42], [75, 45, 22], [95, 20, 32], [60, 36, 24], [80, 50, 35],
        [100, 24, 50], [45, 32, 25], [65, 40, 36],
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
        ['Marcus', 'Trini Threads', 1, 'Track Pants', 154, 2, 'T-shirts', 15, 4, 'Socks', 4, 12.5],
        ['Keisha', 'Port Style', 1, 'Jeans', 100, 4, 'Polos', 20, 4, 'Caps', 5, 15],
        ['Darius', 'Island Wear', 1, 'Skirts', 120, 5, 'Blouses', 20, 4, 'Ribbons', 5, 10],
        ['Shania', 'Bayview Fashions', 1, 'Shorts', 200, 3, 'Jerseys', 20, 4, 'Wristbands', 5, 12.5],
        ['Malik', 'Palm Boutique', 1, 'Dresses', 178, 2, 'Scarves', 35, 4, 'Hairpins', 8, 15],
        ['Brianna', 'Caribbean Outfitters', 2, 'Jackets', 155, 3, 'Tops', 15, 5, 'Belts', 9, 10],
        ['Isaiah', 'Soca Sports', 1, 'Trousers', 320, 3, 'Shirts', 20, 4, 'Ties', 5, 12.5],
        ['Anjali', 'Savannah Apparel', 2, 'Cardigans', 41, 5, 'Vests', 25, 3, 'Gloves', 11, 15],
        ['Kevon', 'Maracas Wear', 1, 'Sweaters', 80, 5, 'T-shirts', 20, 4, 'Headbands', 5, 10],
        ['Rehana', 'Gulf City Styles', 2, 'Track Pants', 175, 3, 'T-shirts', 35, 5, 'Socks', 5, 12.5],
        ['Dillon', 'Chaguanas Trends', 1, 'Jeans', 128, 4, 'Polos', 15, 2, 'Caps', 6, 15],
        ['Tiana', 'San Fernando Sports', 1, 'Skirts', 200, 5, 'Blouses', 20, 4, 'Ribbons', 5, 10],
        ['Sheldon', 'Arima Clothing', 1, 'Shorts', 280, 3, 'Jerseys', 20, 4, 'Wristbands', 5, 12.5],
        ['Krystal', 'Tobago Breeze', 1, 'Dresses', 300, 4, 'Scarves', 20, 4, 'Hairpins', 5, 15],
        ['Justin', 'Scarborough Wear', 1, 'Jackets', 120, 4, 'Tops', 35, 2, 'Belts', 10, 10],
        ['Alana', 'Crown Point Apparel', 2, 'Trousers', 146, 5, 'Shirts', 15, 3, 'Ties', 11, 12.5],
        ['Akeem', 'Point Lisas Outfitters', 1, 'Cardigans', 140, 4, 'Vests', 20, 4, 'Gloves', 5, 15],
        ['Shenelle', 'Couva Fashions', 2, 'Sweaters', 70, 3, 'T-shirts', 25, 5, 'Headbands', 5, 10],
        ['Brandon', 'Tunapuna Styles', 1, 'Track Pants', 240, 3, 'T-shirts', 20, 4, 'Socks', 5, 12.5],
        ['Kavita', 'Sangre Grande Wear', 2, 'Jeans', 142, 5, 'Polos', 35, 3, 'Caps', 7, 15],
        ['Nolan', 'Rio Claro Boutique', 1, 'Skirts', 138, 2, 'Blouses', 15, 4, 'Ribbons', 8, 10],
        ['Malia', 'Siparia Clothing', 1, 'Shorts', 80, 3, 'Jerseys', 20, 4, 'Wristbands', 5, 12.5],
        ['Trevor', 'Mayaro Trends', 1, 'Dresses', 100, 4, 'Scarves', 20, 4, 'Hairpins', 5, 15],
        ['Saffiya', 'Princes Town Wear', 1, 'Jackets', 120, 5, 'Tops', 20, 4, 'Belts', 5, 10],
        ['Damian', 'Diego Martin Sports', 1, 'Trousers', 200, 3, 'Shirts', 20, 4, 'Ties', 5, 12.5],
        ['Nadine', 'St James Apparel', 2, 'Cardigans', 165, 3, 'Vests', 15, 5, 'Gloves', 5, 15],
        ['Kieran', 'Woodbrook Styles', 1, 'Sweaters', 240, 5, 'T-shirts', 20, 4, 'Headbands', 5, 10],
        ['Roshni', 'Maraval Boutique', 2, 'Track Pants', 47, 5, 'T-shirts', 25, 3, 'Socks', 7, 12.5],
        ['Gavin', 'Barataria Outfitters', 1, 'Jeans', 60, 4, 'Polos', 20, 4, 'Caps', 5, 15],
        ['Selena', 'Curepe Fashions', 2, 'Skirts', 165, 3, 'Blouses', 35, 5, 'Ribbons', 9, 10],
        ['Micah', 'St Augustine Wear', 1, 'Shorts', 120, 4, 'Jerseys', 15, 2, 'Wristbands', 10, 12.5],
        ['Talia', 'Arouca Trends', 1, 'Dresses', 180, 4, 'Scarves', 20, 4, 'Hairpins', 5, 15],
        ['Elijah', 'Trincity Sports', 1, 'Jackets', 200, 5, 'Tops', 20, 4, 'Belts', 5, 10],
        ['Amara', 'Piarco Apparel', 1, 'Trousers', 280, 3, 'Shirts', 20, 4, 'Ties', 5, 12.5],
        ['Jordan', 'Fyzabad Clothing', 1, 'Cardigans', 128, 4, 'Vests', 35, 2, 'Gloves', 6, 15],
        ['Priyanka', 'Penal Styles', 2, 'Sweaters', 152, 5, 'T-shirts', 15, 3, 'Headbands', 7, 10],
        ['Xavier', 'Debe Boutique', 1, 'Track Pants', 120, 3, 'T-shirts', 20, 4, 'Socks', 5, 12.5],
        ['Renata', 'Gasparillo Wear', 2, 'Jeans', 60, 3, 'Polos', 25, 5, 'Caps', 9, 15],
        ['Colin', 'Claxton Bay Sports', 1, 'Skirts', 160, 5, 'Blouses', 20, 4, 'Ribbons', 5, 10],
        ['Vani', 'Caroni Outfitters', 2, 'Shorts', 136, 5, 'Jerseys', 35, 3, 'Wristbands', 11, 12.5],
        ['Aaron', 'Cunupia Trends', 1, 'Dresses', 154, 2, 'Scarves', 15, 4, 'Hairpins', 4, 15],
        ['Cherise', 'Freeport Fashions', 1, 'Jackets', 280, 5, 'Tops', 20, 4, 'Belts', 5, 10],
        ['Darren', 'Valencia Styles', 1, 'Trousers', 80, 3, 'Shirts', 20, 4, 'Ties', 5, 12.5],
        ['Farah', 'Toco Breeze', 1, 'Cardigans', 100, 4, 'Vests', 20, 4, 'Gloves', 5, 15],
        ['Nathan', 'La Brea Apparel', 1, 'Sweaters', 178, 2, 'T-shirts', 35, 4, 'Headbands', 8, 10],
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
        ['Marcus', 14, 1, 10], ['Keisha', 17, 1.2, 24], ['Darius', 20, 1.25, 15],
        ['Shania', 23, 1.5, 33], ['Malik', 26, 1.75, 24.5], ['Brianna', 12, 2, 48],
        ['Isaiah', 15, 2.25, 36], ['Anjali', 18, 2.5, 20], ['Kevon', 21, 3, 54],
        ['Rehana', 24, 3.5, 35], ['Dillon', 27, 4, 80], ['Tiana', 13, 1, 12],
        ['Sheldon', 16, 1.2, 26.4], ['Krystal', 19, 1.25, 17.5], ['Justin', 22, 1.5, 36],
        ['Alana', 25, 1.75, 28], ['Akeem', 28, 2, 16], ['Shenelle', 14, 2.25, 40.5],
        ['Brandon', 17, 2.5, 25], ['Kavita', 20, 3, 60], ['Nolan', 23, 3.5, 42], ['Malia', 26, 4, 88],
        ['Trevor', 12, 1, 14], ['Saffiya', 15, 1.2, 28.8], ['Damian', 18, 1.25, 20],
        ['Nadine', 21, 1.5, 12], ['Kieran', 24, 1.75, 31.5], ['Roshni', 27, 2, 20],
        ['Gavin', 13, 2.25, 45], ['Selena', 16, 2.5, 30], ['Micah', 19, 3, 66],
        ['Talia', 22, 3.5, 49], ['Elijah', 25, 4, 96], ['Amara', 28, 1, 16], ['Jordan', 14, 1.2, 9.6],
        ['Priyanka', 17, 1.25, 22.5], ['Xavier', 20, 1.5, 15], ['Renata', 23, 1.75, 35],
        ['Colin', 26, 2, 24], ['Vani', 12, 2.25, 49.5], ['Aaron', 15, 2.5, 35],
        ['Cherise', 18, 3, 72], ['Darren', 21, 3.5, 56], ['Farah', 24, 4, 32], ['Nathan', 27, 1, 18],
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
        ['cricket match', 10, 17, 2], ['football match', 14, 24, 3], ['zoo visit', 18, 31, 4],
        ['science fair', 22, 38, 5], ['school concert', 26, 14, 6], ['museum tour', 30, 21, 7],
        ['track meet', 34, 28, 8], ['stage play', 38, 35, 2], ['botanical garden', 10, 42, 3],
        ['aquarium', 14, 18, 4], ['cinema show', 18, 25, 5], ['puppet show', 22, 32, 6],
        ['steelband show', 26, 39, 7], ['art exhibition', 30, 15, 8], ['swimming gala', 34, 22, 2],
        ['cycling race', 38, 29, 3], ['chess tournament', 10, 36, 4], ['robotics expo', 14, 43, 5],
        ['bird sanctuary', 18, 19, 6], ['heritage tour', 22, 26, 7], ['music festival', 26, 33, 8],
        ['drama show', 30, 40, 2], ['water park', 34, 16, 3], ['craft fair', 38, 23, 4],
        ['basketball game', 10, 30, 5], ['netball match', 14, 37, 6], ['volleyball match', 18, 44, 7],
        ['kite festival', 22, 20, 8], ['cultural show', 26, 27, 2], ['planetarium', 30, 34, 3],
        ['nature reserve', 34, 41, 4], ['history exhibit', 38, 17, 5], ['dance recital', 10, 24, 6],
        ['book fair', 14, 31, 7], ['magic show', 18, 38, 8], ['talent show', 22, 14, 2],
        ['hockey match', 26, 21, 3], ['tennis match', 30, 28, 4], ['choir concert', 34, 35, 5],
        ['flower show', 38, 42, 6], ['garden tour', 10, 18, 7], ['film screening', 14, 25, 8],
        ['wildlife park', 18, 32, 2], ['pottery workshop', 22, 39, 3], ['band showcase', 26, 15, 4],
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
        [1, 15], [1, 105], [1, 165], [1, 225], [1, 285], [2, 15], [2, 105], [2, 165], [2, 225],
        [2, 285], [3, 15], [3, 75], [3, 165], [3, 225], [4, 15], [4, 75], [4, 165], [4, 225],
        [4, 285], [5, 15], [5, 75], [5, 225], [5, 285], [6, 15], [6, 75], [6, 135], [6, 225],
        [6, 285], [7, 15], [7, 75], [7, 135], [7, 195], [7, 285], [8, 15], [8, 75], [8, 195],
        [8, 285], [9, 15], [9, 135], [9, 195], [9, 255], [10, 15], [10, 135], [10, 195], [10, 255],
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
          solutionHtml: `<b>Answer:</b> Each interval = 360&deg; &divide; 12 = 30&deg;. (a) ${targetN} &times; 30&deg; = <b>${degA}&deg;</b>. &nbsp; (b) ${degTurn}&deg; &divide; 30&deg; = <b>${posStr}</b>${Number.isInteger(posB) ? '' : ` (halfway between ${Math.floor(posB)} and ${Math.ceil(posB) % 12})`}.`,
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
        [0, 2, 2, 2], [0, 3, 2, 3], [0, 5, 2, -2], [0, 2, 3, 2], [0, 3, 3, 3], [0, 5, 3, -2],
        [0, 2, 4, 2], [0, 3, 4, 3], [0, 5, 4, -2], [0, 2, 5, 2], [0, 3, 5, 3], [0, 5, 5, -2],
        [1, 2, 2, 2], [1, 3, 2, 3], [1, 5, 2, -2], [1, 2, 3, 2], [1, 3, 3, 3], [1, 5, 3, -2],
        [1, 3, 4, 3], [2, 2, -2, 2], [2, 3, -2, 3], [2, 5, -2, -2], [2, 2, 2, 2], [2, 3, 2, 3],
        [2, 5, 2, -2], [2, 2, 3, 2], [2, 3, 3, 3], [2, 5, 3, -2], [3, 2, -3, 2], [3, 3, -3, 3],
        [3, 5, -3, -2], [3, 2, -2, 2], [3, 3, -2, 3], [3, 5, -2, -2], [3, 2, 2, 2], [3, 3, 2, 3],
        [3, 5, 2, -2], [4, 2, -4, 2], [4, 3, -4, 3], [4, 5, -4, -2], [4, 3, -3, 3], [4, 5, -3, -2],
        [4, 2, -2, 2], [4, 3, -2, 3], [4, 5, -2, -2],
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
        [['d', 'f', 'h', 'k', 'n'], 'greater', true], [['g', 'k', 'p', 's', 'v'], 'less', false],
        [['k', 'q', 'u', 'y', 'c'], 'greater', false], [['s', 'u', 'w', 'y', 'a'], 'greater', true],
        [['v', 'y', 'b', 'e', 'h'], 'less', false], [['y', 'c', 'g', 'm', 'r'], 'greater', false],
        [['b', 'c', 'd', 'e', 'f'], 'less', true], [['e', 'g', 'j', 'm', 'p'], 'greater', true],
        [['h', 'm', 'q', 't', 'w'], 'less', false], [['m', 'r', 'v', 'z', 'd'], 'greater', false],
        [['q', 'r', 's', 't', 'u'], 'less', true], [['t', 'v', 'x', 'z', 'b'], 'greater', true],
        [['w', 'z', 'c', 'f', 'j'], 'less', false], [['z', 'd', 'h', 'n', 's'], 'greater', false],
        [['c', 'd', 'e', 'f', 'g'], 'less', true], [['f', 'h', 'k', 'n', 'q'], 'greater', true],
        [['j', 'n', 'r', 'u', 'x'], 'less', false], [['n', 's', 'w', 'a', 'e'], 'greater', false],
        [['r', 's', 't', 'u', 'v'], 'less', true], [['u', 'w', 'y', 'a', 'c'], 'greater', true],
        [['x', 'a', 'd', 'g', 'k'], 'less', false], [['a', 'e', 'j', 'p', 't'], 'greater', false],
        [['d', 'e', 'f', 'g', 'h'], 'less', true], [['g', 'j', 'm', 'p', 'r'], 'greater', true],
        [['k', 'p', 's', 'v', 'y'], 'less', false], [['p', 't', 'x', 'b', 'f'], 'greater', false],
        [['s', 't', 'u', 'v', 'w'], 'less', true], [['v', 'x', 'z', 'b', 'd'], 'greater', true],
        [['y', 'b', 'e', 'h', 'm'], 'less', false], [['b', 'f', 'k', 'q', 'u'], 'greater', false],
        [['h', 'k', 'n', 'q', 's'], 'greater', true], [['m', 'q', 't', 'w', 'z'], 'less', false],
        [['q', 'u', 'y', 'c', 'g'], 'greater', false], [['t', 'u', 'v', 'w', 'x'], 'less', true],
        [['w', 'y', 'a', 'c', 'e'], 'greater', true], [['z', 'c', 'f', 'j', 'n'], 'less', false],
        [['c', 'g', 'm', 'r', 'v'], 'greater', false], [['f', 'g', 'h', 'j', 'k'], 'less', true],
        [['j', 'm', 'p', 'r', 't'], 'greater', true], [['n', 'r', 'u', 'x', 'a'], 'less', false],
        [['r', 'v', 'z', 'd', 'h'], 'greater', false], [['x', 'z', 'b', 'd', 'f'], 'greater', true],
        [['a', 'd', 'g', 'k', 'p'], 'less', false], [['d', 'h', 'n', 's', 'w'], 'greater', false],
        [['g', 'h', 'j', 'k', 'm'], 'less', true],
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
        [0, 2, 2, 4, 'Square'], [0, 0, 1, 2, 'Rhombus'], [0, 0, 1, 4, 'Quadrilateral'],
        [1, 2, 3, 5, 'Square'], [0, 0, 2, 4, 'Rhombus'], [0, 0, 2, 7, 'Quadrilateral'],
        [3, 2, 5, 7, 'Square'], [1, 0, 3, 5, 'Rhombus'], [0, 0, 4, 6, 'Quadrilateral'],
        [0, 3, 1, 2, 'Square'], [2, 0, 3, 4, 'Rhombus'], [1, 0, 2, 5, 'Quadrilateral'],
        [1, 3, 2, 3, 'Square'], [3, 0, 4, 5, 'Rhombus'], [1, 0, 6, 7, 'Quadrilateral'],
        [2, 3, 3, 4, 'Square'], [4, 0, 5, 6, 'Rhombus'], [2, 0, 6, 7, 'Quadrilateral'],
        [3, 3, 4, 5, 'Square'], [0, 1, 1, 2, 'Rhombus'], [0, 1, 1, 6, 'Quadrilateral'],
        [4, 3, 5, 6, 'Square'], [1, 1, 2, 3, 'Rhombus'], [0, 1, 3, 4, 'Quadrilateral'],
        [5, 3, 6, 7, 'Square'], [1, 1, 3, 5, 'Rhombus'], [0, 1, 4, 7, 'Quadrilateral'],
        [3, 1, 4, 5, 'Rhombus'], [1, 1, 2, 7, 'Quadrilateral'], [4, 1, 5, 6, 'Rhombus'],
        [1, 1, 6, 7, 'Quadrilateral'], [5, 1, 6, 7, 'Rhombus'], [2, 1, 5, 7, 'Quadrilateral'],
        [1, 2, 2, 3, 'Rhombus'], [0, 2, 1, 5, 'Quadrilateral'], [3, 2, 4, 5, 'Rhombus'],
        [0, 2, 2, 7, 'Quadrilateral'], [5, 2, 6, 7, 'Rhombus'], [0, 2, 4, 7, 'Quadrilateral'],
        [0, 3, 2, 4, 'Rhombus'], [1, 2, 2, 6, 'Quadrilateral'], [1, 3, 3, 5, 'Rhombus'],
        [1, 2, 5, 6, 'Quadrilateral'], [2, 3, 4, 6, 'Rhombus'], [2, 2, 4, 7, 'Quadrilateral'],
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
          ? `All 4 sides are equal and both diagonals are equal (${2 * (symC - cB)} &times; ${rC - rA}), so all corners are 90&deg; — a <b>Square</b>.`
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
        ['Marcus', 10, 15, 20, 25, 90], ['Keisha', 20, 5, 15, 5, 50], ['Darius', 5, 20, 10, 10, 60],
        ['Shania', 15, 10, 5, 15, 70], ['Malik', 25, 25, 25, 20, 105],
        ['Brianna', 10, 15, 20, 25, 90], ['Isaiah', 20, 5, 15, 5, 50], ['Anjali', 5, 20, 10, 10, 60],
        ['Kevon', 15, 10, 5, 15, 70], ['Rehana', 25, 25, 25, 20, 105], ['Dillon', 10, 15, 20, 25, 90],
        ['Tiana', 20, 5, 15, 5, 50], ['Sheldon', 5, 20, 10, 10, 60], ['Krystal', 15, 10, 5, 15, 70],
        ['Justin', 25, 25, 25, 20, 105], ['Alana', 10, 15, 20, 25, 90], ['Akeem', 20, 5, 15, 5, 50],
        ['Shenelle', 5, 20, 10, 10, 60], ['Brandon', 15, 10, 5, 15, 70],
        ['Kavita', 25, 25, 25, 20, 105], ['Nolan', 10, 15, 20, 25, 90], ['Malia', 20, 5, 15, 5, 50],
        ['Trevor', 5, 20, 10, 10, 60], ['Saffiya', 15, 10, 5, 15, 70],
        ['Damian', 25, 25, 25, 20, 105], ['Nadine', 10, 15, 20, 25, 90], ['Kieran', 20, 5, 15, 5, 50],
        ['Roshni', 5, 20, 10, 10, 60], ['Gavin', 15, 10, 5, 15, 70], ['Selena', 25, 25, 25, 20, 105],
        ['Micah', 10, 15, 20, 25, 90], ['Talia', 20, 5, 15, 5, 50], ['Elijah', 5, 20, 10, 10, 60],
        ['Amara', 15, 10, 5, 15, 70], ['Jordan', 25, 25, 25, 20, 105],
        ['Priyanka', 10, 15, 20, 25, 90], ['Xavier', 20, 5, 15, 5, 50], ['Renata', 5, 20, 10, 10, 60],
        ['Colin', 15, 10, 5, 15, 70], ['Vani', 25, 25, 25, 20, 105], ['Aaron', 10, 15, 20, 25, 90],
        ['Cherise', 20, 5, 15, 5, 50], ['Darren', 5, 20, 10, 10, 60], ['Farah', 15, 10, 5, 15, 70],
        ['Nathan', 25, 25, 25, 20, 105],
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
        ['Marcus', 'cross', 7, 'SEVENTH'], ['Keisha', 'tpat', 7, 'SEVENTH'],
        ['Darius', 'sq1', 7, 'SEVENTH'], ['Shania', 'dbl_row', 7, 'SEVENTH'],
        ['Malik', 'tri_row', 7, 'SEVENTH'], ['Brianna', 'stair2', 7, 'SEVENTH'],
        ['Isaiah', 'u_pat', 7, 'SEVENTH'], ['Anjali', 'rect2', 7, 'SEVENTH'],
        ['Kevon', 'odd', 7, 'SEVENTH'], ['Rehana', 'cross', 8, 'EIGHTH'],
        ['Dillon', 'tpat', 8, 'EIGHTH'], ['Tiana', 'sq1', 8, 'EIGHTH'],
        ['Sheldon', 'dbl_row', 8, 'EIGHTH'], ['Krystal', 'tri_row', 8, 'EIGHTH'],
        ['Justin', 'stair2', 8, 'EIGHTH'], ['Alana', 'u_pat', 8, 'EIGHTH'],
        ['Akeem', 'rect2', 8, 'EIGHTH'], ['Shenelle', 'cross', 9, 'NINTH'],
        ['Brandon', 'tpat', 9, 'NINTH'], ['Kavita', 'sq1', 9, 'NINTH'],
        ['Nolan', 'dbl_row', 9, 'NINTH'], ['Malia', 'tri_row', 9, 'NINTH'],
        ['Trevor', 'stair2', 9, 'NINTH'], ['Saffiya', 'u_pat', 9, 'NINTH'],
        ['Damian', 'rect2', 9, 'NINTH'], ['Nadine', 'tri1', 9, 'NINTH'],
        ['Kieran', 'cross', 10, 'TENTH'], ['Roshni', 'tpat', 10, 'TENTH'],
        ['Gavin', 'sq1', 10, 'TENTH'], ['Selena', 'dbl_row', 10, 'TENTH'],
        ['Micah', 'tri_row', 10, 'TENTH'], ['Talia', 'stair2', 10, 'TENTH'],
        ['Elijah', 'u_pat', 10, 'TENTH'], ['Amara', 'rect2', 10, 'TENTH'],
        ['Jordan', 'rect', 10, 'TENTH'], ['Priyanka', 'tri1', 10, 'TENTH'],
        ['Xavier', 'cross', 11, 'ELEVENTH'], ['Renata', 'tpat', 11, 'ELEVENTH'],
        ['Colin', 'sq1', 11, 'ELEVENTH'], ['Vani', 'dbl_row', 11, 'ELEVENTH'],
        ['Aaron', 'tri_row', 11, 'ELEVENTH'], ['Cherise', 'stair2', 11, 'ELEVENTH'],
        ['Darren', 'u_pat', 11, 'ELEVENTH'], ['Farah', 'rect2', 11, 'ELEVENTH'],
        ['Nathan', 'tri', 11, 'ELEVENTH'],
      ],
      render([name, kind, targetN, targetWord]) {
        const count = (n) => kind === 'tri' ? (n * (n + 1)) / 2
          : kind === 'sq' ? n * n
          : kind === 'rect' ? n * (n + 1)
          : kind === 'odd' ? 2 * n - 1
          : kind === 'tri1' ? (n * (n + 1)) / 2 + 1
          : kind === 'cross' ? 4 * n - 3
          : kind === 'tpat' ? 3 * n - 2
          : kind === 'sq1' ? n * n + 1
          : kind === 'dbl_row' ? 2 * n
          : kind === 'tri_row' ? 3 * n
          : kind === 'stair2' ? 2 * n + 1
          : kind === 'u_pat' ? 3 * n - 1
          : n * (n + 2);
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
          } else if (kind === 'sq' || kind === 'sq1') {
            for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
              dots += `<circle cx="${(x0 + 9 + c * step).toFixed(1)}" cy="${(bh - 8 - r * step).toFixed(1)}" r="1.9" fill="#111"/>`;
            }
            if (kind === 'sq1') dots += `<circle cx="${x0 + bw - 7}" cy="13" r="1.9" fill="#111"/>`;
          } else if (kind === 'rect') {
            const st = Math.min(7.5, (bw - 10) / (n + 1));
            for (let r = 0; r < n; r++) for (let c = 0; c < n + 1; c++) {
              dots += `<circle cx="${(x0 + 8 + c * st).toFixed(1)}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.8" fill="#111"/>`;
            }
          } else if (kind === 'rect2') {
            const st = Math.min(6.4, (bw - 10) / (n + 1.5));
            for (let r = 0; r < n; r++) for (let c = 0; c < n + 2; c++) {
              dots += `<circle cx="${(x0 + 7 + c * st).toFixed(1)}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.6" fill="#111"/>`;
            }
          } else if (kind === 'cross') {
            const cx = x0 + bw / 2, cy = (6 + bh) / 2;
            const st = Math.min(7.5, 21 / Math.max(n - 1, 1));
            dots += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="1.9" fill="#111"/>`;
            for (let k = 1; k < n; k++) {
              dots += `<circle cx="${(cx + k * st).toFixed(1)}" cy="${cy.toFixed(1)}" r="1.9" fill="#111"/>`;
              dots += `<circle cx="${(cx - k * st).toFixed(1)}" cy="${cy.toFixed(1)}" r="1.9" fill="#111"/>`;
              dots += `<circle cx="${cx.toFixed(1)}" cy="${(cy + k * st).toFixed(1)}" r="1.9" fill="#111"/>`;
              dots += `<circle cx="${cx.toFixed(1)}" cy="${(cy - k * st).toFixed(1)}" r="1.9" fill="#111"/>`;
            }
          } else if (kind === 'tpat') {
            const cx = x0 + bw / 2, topY = 15;
            const sx = Math.min(7, 46 / Math.max(2 * n - 2, 1));
            const sy = Math.min(8, 42 / Math.max(n - 1, 1));
            for (let k = -(n - 1); k <= n - 1; k++) {
              dots += `<circle cx="${(cx + k * sx).toFixed(1)}" cy="${topY}" r="1.8" fill="#111"/>`;
            }
            for (let r = 1; r < n; r++) {
              dots += `<circle cx="${cx.toFixed(1)}" cy="${(topY + r * sy).toFixed(1)}" r="1.8" fill="#111"/>`;
            }
          } else if (kind === 'dbl_row' || kind === 'tri_row') {
            const rows = kind === 'dbl_row' ? 2 : 3;
            const st = Math.min(8.5, (bw - 14) / Math.max(n - 1, 1));
            const startX = x0 + (bw - (n - 1) * st) / 2;
            const y0 = rows === 2 ? 30 : 24;
            for (let r = 0; r < rows; r++) for (let c = 0; c < n; c++) {
              dots += `<circle cx="${(startX + c * st).toFixed(1)}" cy="${y0 + r * 13}" r="2" fill="#111"/>`;
            }
          } else if (kind === 'stair2') {
            const st = Math.min(7.5, 44 / Math.max(n, 1));
            for (let c = 0; c <= n; c++) dots += `<circle cx="${(x0 + 8 + c * st).toFixed(1)}" cy="${bh - 8}" r="1.9" fill="#111"/>`;
            for (let r = 1; r <= n; r++) dots += `<circle cx="${x0 + 8}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.9" fill="#111"/>`;
          } else if (kind === 'u_pat') {
            const st = Math.min(7.5, 44 / Math.max(n, 1));
            for (let c = 0; c <= n; c++) dots += `<circle cx="${(x0 + 8 + c * st).toFixed(1)}" cy="${bh - 8}" r="1.9" fill="#111"/>`;
            for (let r = 1; r < n; r++) {
              dots += `<circle cx="${x0 + 8}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.9" fill="#111"/>`;
              dots += `<circle cx="${(x0 + 8 + n * st).toFixed(1)}" cy="${(bh - 8 - r * st).toFixed(1)}" r="1.9" fill="#111"/>`;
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
        ['peppers', 300, 60, 3, 7], ['mangoes', 300, 70, 5, 10], ['oranges', 300, 75, 9, 13],
        ['tomatoes', 300, 80, 6, 16], ['limes', 300, 85, 3, 5], ['plums', 300, 90, 3, 8],
        ['avocados', 400, 60, 12, 11], ['guavas', 400, 70, 10, 14], ['bananas', 400, 75, 5, 17],
        ['cucumbers', 400, 80, 5, 6], ['melons', 400, 85, 5, 9], ['pawpaws', 400, 90, 6, 12],
        ['peppers', 500, 60, 3, 15], ['mangoes', 500, 70, 10, 18], ['oranges', 500, 75, 3, 7],
        ['tomatoes', 500, 80, 10, 10], ['limes', 500, 85, 5, 13], ['plums', 500, 90, 6, 16],
        ['avocados', 600, 60, 5, 5], ['guavas', 600, 70, 4, 8], ['bananas', 600, 75, 3, 11],
        ['cucumbers', 600, 80, 3, 14], ['melons', 600, 85, 6, 17], ['pawpaws', 600, 90, 5, 6],
        ['peppers', 700, 60, 3, 9], ['mangoes', 700, 70, 10, 12], ['oranges', 700, 75, 3, 15],
        ['tomatoes', 700, 80, 10, 18], ['limes', 700, 85, 5, 7], ['plums', 700, 90, 10, 10],
        ['avocados', 800, 60, 5, 13], ['guavas', 800, 70, 10, 16], ['bananas', 800, 75, 8, 5],
        ['cucumbers', 800, 80, 5, 8], ['melons', 800, 85, 8, 11], ['pawpaws', 800, 90, 6, 14],
        ['peppers', 900, 60, 4, 17], ['mangoes', 900, 70, 6, 6], ['oranges', 900, 75, 9, 9],
        ['tomatoes', 900, 80, 12, 12], ['limes', 900, 85, 5, 15], ['plums', 900, 90, 5, 18],
        ['avocados', 1000, 60, 3, 7], ['guavas', 1000, 70, 5, 10], ['bananas', 1000, 75, 3, 13],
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
        ['Mr Mohammed', 1200, 5, 1], ['Ms Charles', 6000, 5, 1], ['Mrs Williams', 1800, 8, 1],
        ['Mr Ramkissoon', 3000, 8, 1], ['Ms Brown', 4200, 8, 1], ['Mrs Samaroo', 5400, 8, 1],
        ['Mr Balkaran', 6600, 8, 1], ['Ms Noel', 1800, 10, 1], ['Mrs Seepersad', 4200, 10, 1],
        ['Mr Ragoonath', 6600, 10, 1], ['Ms Vincent', 1800, 12, 1], ['Mrs Sookdeo', 3000, 12, 1],
        ['Mr Maharaj', 4200, 12, 1], ['Ms George', 5400, 12, 1], ['Mrs Peters', 6600, 12, 1],
        ['Mr Ali', 2400, 15, 1], ['Ms Phillip', 7200, 15, 1], ['Mrs James', 2100, 20, 1],
        ['Mr Alexander', 3300, 20, 1], ['Ms Francois', 4500, 20, 1], ['Mrs Bissoon', 5700, 20, 1],
        ['Mr Antoine', 6900, 20, 1], ['Ms Francis', 3600, 25, 1], ['Mrs Baptiste', 1200, 5, 2],
        ['Mr Thomas', 6000, 5, 2], ['Ms Joseph', 2400, 8, 2], ['Mrs Persad', 4800, 8, 2],
        ['Mr Hosein', 7200, 8, 2], ['Ms Narine', 2100, 10, 2], ['Mrs Rampersad', 3300, 10, 2],
        ['Mr Pierre', 4500, 10, 2], ['Ms Douglas', 5700, 10, 2], ['Mrs Lalla', 6900, 10, 2],
        ['Mr Paul', 2400, 12, 2], ['Ms Singh', 4800, 12, 2], ['Mrs Lewis', 7200, 12, 2],
        ['Mr Khan', 4800, 15, 2], ['Ms Edwards', 1800, 20, 2], ['Mrs Clarke', 4200, 20, 2],
        ['Mr Richards', 6600, 20, 2], ['Ms Henry', 3600, 25, 2], ['Mrs Deonarine', 3600, 5, 3],
        ['Mr Julien', 3600, 8, 3], ['Ms Grant', 7200, 8, 3], ['Mrs Sammy', 7200, 10, 3],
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
        [1.2, 0.8, 25, 2, 3, 6, 4, 4, 7], [1.4, 1.2, 40, 3, 5, 9, 5, 7, 11],
        [1.5, 1.5, 15, 4, 7, 12, 6, 10, 15], [1.6, 1.8, 30, 5, 9, 15, 2, 5, 7],
        [1.75, 0.6, 45, 6, 4, 7, 3, 8, 11], [1.8, 1, 20, 2, 6, 10, 4, 3, 15],
        [2, 1.4, 35, 3, 8, 13, 5, 6, 7], [2.2, 1.6, 50, 4, 3, 16, 6, 9, 11],
        [2.25, 2, 25, 5, 5, 8, 2, 4, 15], [2.4, 0.8, 40, 6, 7, 11, 3, 7, 7],
        [2.5, 1.2, 15, 2, 9, 14, 4, 10, 11], [2.6, 1.5, 30, 3, 4, 6, 5, 5, 15],
        [2.8, 1.8, 45, 4, 6, 9, 6, 8, 7], [3, 0.6, 20, 5, 8, 12, 2, 3, 11],
        [3.2, 1, 35, 6, 3, 15, 3, 6, 15], [1.2, 1.4, 50, 2, 5, 7, 4, 9, 7],
        [1.4, 1.6, 25, 3, 7, 10, 5, 4, 11], [1.5, 2, 40, 4, 9, 13, 6, 7, 15],
        [1.6, 0.8, 15, 5, 4, 16, 2, 10, 7], [1.75, 1.2, 30, 6, 6, 8, 3, 5, 11],
        [1.8, 1.5, 45, 2, 8, 11, 4, 8, 15], [2, 1.8, 20, 3, 3, 14, 5, 3, 7],
        [2.2, 0.6, 35, 4, 5, 6, 6, 6, 11], [2.25, 1, 50, 5, 7, 9, 2, 9, 15],
        [2.4, 1.4, 25, 6, 9, 12, 3, 4, 7], [2.5, 1.6, 40, 2, 4, 15, 4, 7, 11],
        [2.6, 2, 15, 3, 6, 7, 5, 10, 15], [2.8, 0.8, 30, 4, 8, 10, 6, 5, 7],
        [3, 1.2, 45, 5, 3, 13, 2, 8, 11], [3.2, 1.5, 20, 6, 5, 16, 3, 3, 15],
        [1.2, 1.8, 35, 2, 7, 8, 4, 6, 7], [1.4, 0.6, 50, 3, 9, 11, 5, 9, 11],
        [1.5, 1, 25, 4, 4, 14, 6, 4, 15], [1.6, 1.4, 40, 5, 6, 6, 2, 7, 7],
        [1.75, 1.6, 15, 6, 8, 9, 3, 10, 11], [1.8, 2, 30, 2, 3, 12, 4, 5, 15],
        [2, 0.8, 45, 3, 5, 15, 5, 8, 7], [2.2, 1.2, 20, 4, 7, 7, 6, 3, 11],
        [2.25, 1.5, 35, 5, 9, 10, 2, 6, 15], [2.4, 1.8, 50, 6, 4, 13, 3, 9, 7],
        [2.5, 0.6, 25, 2, 6, 16, 4, 4, 11], [2.6, 1, 40, 3, 8, 8, 5, 7, 15],
        [2.8, 1.4, 15, 4, 3, 11, 6, 10, 7], [3, 1.6, 30, 5, 5, 14, 2, 5, 11],
        [3.2, 2, 45, 6, 7, 6, 3, 8, 15],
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
        ['cube_n1', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n2', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n3', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n4', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n5', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n6', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n7', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n8', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n9', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n10', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n11', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n12', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n13', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n14', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cube_n15', ['Cube', 'Cuboid', 'Rectangular prism'], 12, 8, 'Cube'],
        ['cuboid_n1', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n2', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n3', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n4', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n5', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n6', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n7', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n8', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n9', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n10', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['cuboid_n11', ['Cuboid', 'Rectangular prism'], 12, 8, 'Cuboid'],
        ['sq_pyr3', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr4', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr5', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr6', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr7', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['sq_pyr8', ['Square-based pyramid', 'Square pyramid', /square.*pyramid/i], 8, 5, 'Square-based pyramid'],
        ['tri_pr4', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr5', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr6', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr7', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr8', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr9', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr10', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tri_pr11', ['Triangular prism', /triangular\s+prism/i], 9, 6, 'Triangular prism'],
        ['tetra3', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['tetra4', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['tetra5', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['tetra6', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
        ['tetra7', ['Triangular-based pyramid', 'Triangular pyramid', 'Tetrahedron', /triangular.*pyramid|tetrahedron/i], 6, 4, 'Triangular-based pyramid'],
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
          sq_pyr3: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="126" y1="52" x2="126" y2="96" stroke="#111" stroke-width="1.5"/><line x1="82" y1="96" x2="126" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="52" x2="126" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="82" y1="52" x2="82" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr4: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="82" y2="96" stroke="#111" stroke-width="1.5"/><line x1="82" y1="96" x2="126" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="52" x2="126" y2="52" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="52" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr5: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="126" y2="52" stroke="#111" stroke-width="1.5"/><line x1="126" y1="52" x2="126" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="96" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="82" y1="52" x2="82" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr6: [
            '<polygon points="104,10 126,52 168,74 126,96 104,138 82,96 40,74 82,52" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="126" y2="52" stroke="#111" stroke-width="1.5"/><line x1="82" y1="52" x2="82" y2="96" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="96" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="52" x2="126" y2="96" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr7: [
            '<polygon points="56,26 104,42 152,26 136,74 152,122 104,106 56,122 72,74" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="104" y1="42" x2="136" y2="74" stroke="#111" stroke-width="1.5"/><line x1="72" y1="74" x2="104" y2="106" stroke="#111" stroke-width="1.5"/>',
            '<line x1="104" y1="42" x2="72" y2="74" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="136" y1="74" x2="104" y2="106" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          sq_pyr8: [
            '<polygon points="56,26 104,42 152,26 136,74 152,122 104,106 56,122 72,74" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="104" y1="42" x2="72" y2="74" stroke="#111" stroke-width="1.5"/><line x1="136" y1="74" x2="104" y2="106" stroke="#111" stroke-width="1.5"/>',
            '<line x1="104" y1="42" x2="136" y2="74" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="72" y1="74" x2="104" y2="106" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr4: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,46 57,14 80,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,100 57,132 80,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr5: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,46 149,14 172,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,100 149,132 172,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr6: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="34,46 57,14 80,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,100 103,132 126,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr7: [
            '<rect x="34" y="46" width="138" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="80,46 103,14 126,46" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="126,100 149,132 172,100" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr8: [
            '<polygon points="34,46 80,46 103,14 126,46 172,46 172,100 126,100 103,132 80,100 34,100" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="126" y1="46" x2="126" y2="100" stroke="#111" stroke-width="1.5"/><line x1="80" y1="100" x2="126" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="80" y1="46" x2="80" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="80" y1="46" x2="126" y2="46" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr9: [
            '<polygon points="34,46 80,46 103,14 126,46 172,46 172,100 126,100 103,132 80,100 34,100" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="80" y1="46" x2="80" y2="100" stroke="#111" stroke-width="1.5"/><line x1="80" y1="46" x2="126" y2="46" stroke="#111" stroke-width="1.5"/>',
            '<line x1="126" y1="46" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="80" y1="100" x2="126" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr10: [
            '<rect x="74" y="14" width="60" height="120" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="74,54 42,74 74,94" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="134,54 166,74 134,94" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="74" y1="54" x2="134" y2="54" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="74" y1="94" x2="134" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tri_pr11: [
            '<rect x="74" y="14" width="60" height="120" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="74,14 42,34 74,54" fill="#fff" stroke="#111" stroke-width="1.5"/><polygon points="134,94 166,114 134,134" fill="#fff" stroke="#111" stroke-width="1.5"/>',
            '<line x1="74" y1="54" x2="134" y2="54" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="74" y1="94" x2="134" y2="94" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra3: [
            '<polygon points="104,14 172,130 36,130" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="138" y1="72" x2="104" y2="130" stroke="#111" stroke-width="1.5"/>',
            '<line x1="70" y1="72" x2="138" y2="72" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="70" y1="72" x2="104" y2="130" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra4: [
            '<polygon points="36,18 172,18 104,134" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="70" y1="76" x2="138" y2="76" stroke="#111" stroke-width="1.5"/>',
            '<line x1="104" y1="18" x2="70" y2="76" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="104" y1="18" x2="138" y2="76" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra5: [
            '<polygon points="36,18 172,18 104,134" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="104" y1="18" x2="70" y2="76" stroke="#111" stroke-width="1.5"/>',
            '<line x1="70" y1="76" x2="138" y2="76" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="104" y1="18" x2="138" y2="76" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra6: [
            '<polygon points="54,42 166,42 138,100 26,100" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="82" y1="100" x2="110" y2="42" stroke="#111" stroke-width="1.5"/>',
            '<line x1="54" y1="42" x2="82" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="110" y1="42" x2="138" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
          tetra7: [
            '<polygon points="54,42 166,42 138,100 26,100" fill="#fff" stroke="#111" stroke-width="1.5"/><line x1="54" y1="42" x2="82" y2="100" stroke="#111" stroke-width="1.5"/>',
            '<line x1="82" y1="100" x2="110" y2="42" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="110" y1="42" x2="138" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>',
          ],
        };
        let entry = nets[kind];
        if (!entry) {
          const buildRectNet = (rects, hidePair) => {
            const edgeMap = new Map();
            const addEdge = (x1, y1, x2, y2) => {
              const a = x1 < x2 || (x1 === x2 && y1 < y2) ? [x1, y1, x2, y2] : [x2, y2, x1, y1];
              const k = a.join(',');
              const prev = edgeMap.get(k);
              edgeMap.set(k, { pts: a, count: prev ? prev.count + 1 : 1 });
            };
            let bg = '';
            for (const [x, y, w, h] of rects) {
              bg += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="none"/>`;
              addEdge(x, y, x + w, y);
              addEdge(x + w, y, x + w, y + h);
              addEdge(x, y + h, x + w, y + h);
              addEdge(x, y, x, y + h);
            }
            const outer = [], inner = [];
            for (const e of edgeMap.values()) (e.count === 1 ? outer : inner).push(e.pts);
            let base = bg + outer.map(([x1, y1, x2, y2]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="1.5"/>`).join('');
            let sol = '';
            inner.forEach(([x1, y1, x2, y2], idx) => {
              if (hidePair.includes(idx)) {
                sol += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>`;
              } else {
                base += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#111" stroke-width="1.5"/>`;
              }
            });
            return [base, sol];
          };
          const cubeDefs = {
            cube_n1: [[[0,1],[1,1],[2,1],[3,1],[0,0],[3,2]], [0, 2], 34],
            cube_n2: [[[0,1],[1,1],[2,1],[3,1],[0,0],[2,2]], [1, 2], 34],
            cube_n3: [[[0,1],[1,1],[2,1],[3,1],[1,0],[2,2]], [0, 2], 34],
            cube_n4: [[[0,1],[1,1],[2,1],[3,1],[0,0],[0,2]], [1, 2], 34],
            cube_n5: [[[0,1],[1,1],[2,1],[3,1],[3,0],[3,2]], [0, 1], 34],
            cube_n6: [[[0,1],[1,1],[2,1],[3,1],[2,0],[2,2]], [0, 3], 34],
            cube_n7: [[[1,0],[1,1],[1,2],[1,3],[0,1],[2,1]], [0, 2], 30],
            cube_n8: [[[1,0],[1,1],[1,2],[1,3],[0,0],[2,2]], [0, 2], 30],
            cube_n9: [[[1,0],[1,1],[1,2],[1,3],[0,2],[2,3]], [0, 1], 30],
            cube_n10: [[[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]], [1, 3], 34],
            cube_n11: [[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]], [1, 2], 34],
            cube_n12: [[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]], [1, 3], 34],
            cube_n13: [[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], [1, 3], 34],
            cube_n14: [[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]], [1, 3], 32],
            cube_n15: [[[0,0],[0,1],[1,1],[1,2],[1,3],[2,2]], [1, 3], 30],
          };
          const cuboidDefs = {
            cuboid_n1: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[32,21,42,30],[32,97,42,30]], [0, 2]],
            cuboid_n2: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[32,21,42,30],[104,97,42,30]], [1, 2]],
            cuboid_n3: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[104,21,42,30],[32,97,42,30]], [0, 1]],
            cuboid_n4: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[74,9,30,42],[146,97,30,42]], [0, 2]],
            cuboid_n5: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[146,9,30,42],[146,97,30,42]], [0, 1]],
            cuboid_n6: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[104,21,42,30],[104,97,42,30]], [0, 3]],
            cuboid_n7: [[[32,51,42,46],[74,51,30,46],[104,51,42,46],[146,51,30,46],[74,9,30,42],[74,97,30,42]], [1, 4]],
            cuboid_n8: [[[80,14,48,36],[80,50,48,24],[80,74,48,36],[80,110,48,24],[56,14,24,36],[128,14,24,36]], [0, 2]],
            cuboid_n9: [[[80,14,48,36],[80,50,48,24],[80,74,48,36],[80,110,48,24],[56,14,24,36],[128,74,24,36]], [0, 2]],
            cuboid_n10: [[[80,14,48,36],[80,50,48,24],[80,74,48,36],[80,110,48,24],[44,50,36,24],[128,50,36,24]], [0, 2]],
            cuboid_n11: [[[80,14,48,36],[80,50,48,24],[80,74,48,36],[80,110,48,24],[44,50,36,24],[128,110,36,24]], [0, 1]],
          };
          if (cubeDefs[kind]) {
            const [cells, hide, s] = cubeDefs[kind];
            const maxC = Math.max(...cells.map(([c]) => c)) + 1;
            const maxR = Math.max(...cells.map(([, r]) => r)) + 1;
            const ox = Math.round((208 - maxC * s) / 2);
            const oy = Math.round((148 - maxR * s) / 2);
            entry = buildRectNet(cells.map(([c, r]) => [ox + c * s, oy + r * s, s, s]), hide);
          } else {
            const [rects, hide] = cuboidDefs[kind];
            entry = buildRectNet(rects, hide);
          }
        }
        const [base, sol] = entry;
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
        ['Marcus', [27, 23, 32, 27, 36], 30], ['Keisha', [27, 32, 40, 32, 39], 32],
        ['Darius', [46, 31, 37, 49, 37], 43], ['Shania', [42, 35, 53, 42, 58], 42],
        ['Malik', [39, 47, 60, 47, 52], 54], ['Brianna', [59, 43, 52, 69, 52], 54],
        ['Isaiah', [57, 47, 66, 57, 73], 62], ['Anjali', [58, 62, 75, 62, 73], 63],
        ['Dillon', [26, 33, 51, 33, 42], 38], ['Tiana', [49, 30, 38, 45, 38], 38],
        ['Sheldon', [43, 34, 48, 43, 52], 47], ['Krystal', [38, 48, 56, 48, 55], 45],
        ['Justin', [62, 49, 53, 68, 53], 62], ['Alana', [58, 53, 69, 58, 72], 61],
        ['Akeem', [57, 63, 79, 63, 68], 68], ['Brandon', [29, 21, 38, 29, 48], 37],
        ['Nolan', [44, 29, 39, 59, 39], 43], ['Malia', [44, 40, 51, 44, 61], 46],
        ['Trevor', [44, 49, 55, 49, 58], 54], ['Saffiya', [65, 48, 54, 64, 54], 53],
        ['Nadine', [56, 64, 75, 64, 71], 65], ['Kieran', [34, 16, 25, 35, 25], 29],
        ['Gavin', [31, 35, 54, 35, 40], 43], ['Micah', [45, 39, 54, 45, 62], 50],
        ['Talia', [43, 50, 66, 50, 61], 52], ['Elijah', [60, 47, 55, 73, 55], 61],
        ['Amara', [60, 51, 67, 60, 72], 58], ['Priyanka', [37, 22, 26, 39, 26], 29],
        ['Xavier', [31, 26, 36, 31, 41], 35], ['Renata', [30, 36, 45, 36, 43], 35],
        ['Colin', [50, 34, 41, 59, 41], 49], ['Vani', [46, 38, 57, 46, 63], 45],
        ['Aaron', [42, 51, 65, 51, 56], 54], ['Cherise', [63, 46, 56, 74, 56], 57],
        ['Darren', [61, 57, 70, 61, 76], 68], ['Farah', [61, 66, 85, 66, 77], 67],
        ['Nathan', [32, 21, 27, 38, 27], 34], ['Hema', [32, 25, 39, 32, 42], 33],
        ['Wesley', [29, 37, 51, 37, 46], 42], ['Kendra', [53, 33, 42, 50, 42], 41],
        ['Shane', [47, 37, 52, 47, 62], 53], ['Lydia', [48, 52, 69, 52, 59], 51],
        ['Derrick', [66, 52, 57, 73, 57], 62], ['Meera', [62, 56, 73, 62, 77], 64],
        ['Ethan', [60, 67, 84, 67, 72], 73],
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
