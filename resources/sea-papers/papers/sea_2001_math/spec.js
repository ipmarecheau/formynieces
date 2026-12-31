/**
 * ============================================================================
 * T&T SEA 2001 Mathematics (T&T SEA 2001) — Declarative Paper Spec
 * 44 Available Questions (Q1–Q29, Q36–Q50; Q30–Q35 unavailable in source PDF)
 * 88 Marks Available (Sec I: 12×1m = 12m, Sec II: 20×2m = 40m, Sec III: 12×3m = 36m)
 * 16 Versions per Question (Original 2001 Exam + 15 Distinct Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2001,
  code: 'T&T SEA 2001 Mathematics',
  title: 'T&T SEA 2001 Mathematics',
  durationMinutes: 75,
  startPageNum: 1,
  questions: [
    // ========================== SECTION I (Q1–Q12, 1 mark each) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['five hundred and three thousand, one hundred and fifty six', 503156],
        ['four hundred and twelve thousand, two hundred and thirty-eight', 412238],
        ['seven hundred and five thousand, three hundred and forty-one', 705341],
        ['six hundred and eighty thousand, four hundred and nine', 680409],
        ['two hundred and nineteen thousand, five hundred and sixty-two', 219562],
        ['eight hundred and four thousand, six hundred and seventy-five', 804675],
        ['three hundred and forty-six thousand, one hundred and twenty-eight', 346128],
        ['nine hundred and seven thousand, eight hundred and thirteen', 907813],
        ['one hundred and sixty-two thousand, nine hundred and forty-five', 162945],
        ['five hundred and forty thousand, seven hundred and nineteen', 540719],
        ['seven hundred and thirty-one thousand, two hundred and six', 731206],
        ['four hundred and nine thousand, five hundred and eighty-four', 409584],
        ['eight hundred and twenty-five thousand, three hundred and seventy', 825370],
        ['six hundred and fifteen thousand, four hundred and ninety-two', 615492],
        ['three hundred and eight thousand, seven hundred and sixty-four', 308764],
        ['nine hundred and fifty-two thousand, one hundred and eight', 952108],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write in figures, ${words}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — Thousands period (${Math.floor(ans / 1000)}) followed by ones period (${String(ans % 1000).padStart(3, '0')}) = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [1048736, 4], [2356184, 5], [1729405, 7], [3084291, 8],
        [4512673, 1], [1930582, 3], [2607419, 6], [5148920, 4],
        [1283764, 2], [3791056, 9], [2465831, 5], [1809342, 9],
        [4072518, 7], [3216945, 6], [1538274, 3], [2941807, 4],
      ],
      render([num, digit]) {
        const s = String(num);
        const idx = s.indexOf(String(digit));
        const mult = Math.pow(10, s.length - 1 - idx);
        const ans = digit * mult;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">What is the value of the digit ${digit} in the number ${fmt(num)}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — The digit ${digit} is in the ${fmt(mult)}s place, so its value is ${digit} &times; ${fmt(mult)} = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 91],
      variants: [
        [3, 100], [7, 100], [19, 100], [27, 100], [43, 100], [9, 100], [61, 100], [85, 100],
        [1, 4], [3, 4], [2, 5], [3, 5], [7, 10], [9, 20], [11, 25], [17, 50],
      ],
      render([n, d], S) {
        const ans = (n * 100) / d;
        return {
          promptHtml: `<p class="q-text">Write ${S.frac(n, d)} as a percentage.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(n, d)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [45, 46],
      variants: [
        [15, 60, 4], [12, 48, 4], [18, 45, 5], [24, 36, 3],
        [21, 28, 4], [16, 40, 5], [20, 50, 5], [14, 42, 3],
        [27, 36, 4], [18, 54, 3], [25, 40, 8], [30, 48, 8],
        [28, 35, 5], [36, 45, 5], [24, 64, 8], [35, 42, 6],
      ],
      render([num, den, targetDen], S) {
        const ans = (num * targetDen) / den;
        const factor = den / targetDen;
        return {
          promptHtml: `<p class="q-text">${S.frac(num, den)} = ${S.frac('N', targetDen)}</p>
            <p class="q-text" style="margin-top:8px;">What is N?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Divide both numerator and denominator by ${factor}: ${num} &divide; ${factor} = <b>${ans}</b> (and ${den} &divide; ${factor} = ${targetDen}).`,
        };
      },
    },

    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [8, 9],
      variants: [
        [9618, 1], [7425, 0], [5839, 2], [6347, 1],
        [8294, 0], [4756, 2], [3912, 1], [6583, 0],
        [7164, 2], [8439, 1], [5271, 0], [9385, 2],
        [4628, 1], [7893, 0], [3546, 2], [8172, 1],
      ],
      render([num, blankPos]) {
        const digs = String(num).split('').map(Number);
        const mults = [1000, 100, 10, 1];
        const ans = mults[blankPos];
        const terms = digs.map((d, i) => `(${d} &times; ${i === blankPos ? '&#9744;' : mults[i]})`).join(' + ');
        return {
          promptHtml: `<p class="q-text">What number is missing from the box below?</p>
            <p class="q-text" style="margin-top:6px;">${num} = ${terms}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The digit ${digs[blankPos]} in ${num} is in the ${ans}s place, so the missing number is <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [108, 137],
      variants: [
        [24, 'radius'], [18, 'radius'], [30, 'radius'], [16, 'radius'],
        [42, 'radius'], [28, 'radius'], [36, 'radius'], [50, 'radius'],
        [14, 'radius'], [22, 'radius'], [46, 'radius'], [34, 'radius'],
        [26, 'radius'], [38, 'radius'], [54, 'radius'], [44, 'radius'],
      ],
      render([diam]) {
        const ans = diam / 2;
        return {
          promptHtml: `<p class="q-text">If the diameter of a circle is ${diam} cm, calculate the radius.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Radius = Diameter &divide; 2 = ${diam} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },

    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'm²',
      syllabusObj: [150],
      variants: [
        [4, 3], [6, 4], [7, 3], [8, 5], [9, 4], [5, 3], [11, 4], [12, 5],
        [9, 6], [10, 7], [8, 6], [13, 4], [15, 3], [14, 5], [12, 7], [11, 6],
      ],
      render([len, wid]) {
        const ans = len * wid;
        const pid = `hatch-q7-${len}-${wid}`;
        const svg = `<svg viewBox="0 0 250 142" width="235" height="134" aria-label="Rectangle ${len} m by ${wid} m">
          <defs>
            <pattern id="${pid}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="12" stroke="#111" stroke-width="1.3"/>
            </pattern>
            <marker id="ar-s-${len}-${wid}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ar-e-${len}-${wid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <line x1="34" y1="22" x2="88" y2="22" stroke="#111" stroke-width="1.2" marker-start="url(#ar-s-${len}-${wid})"/>
          <text x="110" y="27" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} m</text>
          <line x1="132" y1="22" x2="186" y2="22" stroke="#111" stroke-width="1.2" marker-end="url(#ar-e-${len}-${wid})"/>
          <rect x="34" y="34" width="152" height="92" fill="url(#${pid})" stroke="#111" stroke-width="1.6"/>
          <line x1="202" y1="36" x2="202" y2="66" stroke="#111" stroke-width="1.2" marker-start="url(#ar-s-${len}-${wid})"/>
          <text x="202" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${wid} m</text>
          <line x1="202" y1="92" x2="202" y2="124" stroke="#111" stroke-width="1.2" marker-end="url(#ar-e-${len}-${wid})"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the area of the rectangle shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Area = Length &times; Width = ${len} m &times; ${wid} m = <b>${ans} m&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [170, 172],
      variants: [
        [9, 25], [3, 15], [7, 40], [11, 10], [2, 35], [5, 50], [8, 20], [10, 45],
        [1, 55], [4, 30], [6, 15], [12, 25], [3, 45], [7, 10], [9, 50], [11, 35],
      ],
      render([h, m], S) {
        const mm = String(m).padStart(2, '0');
        const hh = String(h).padStart(2, '0');
        const canon = `${h}:${mm}`;
        return {
          promptHtml: `<p class="q-text">State the time on the clock in digital notation.</p>`,
          diagramHtml: S.analogClock(h, m),
          answer: [canon, `${hh}:${mm}`, `${h}.${mm}`, `${hh}.${mm}`],
          solutionHtml: `<b>Answer: ${canon}</b> — The hour hand is past ${h} and the minute hand points to ${m / 5} (${m} minutes), giving <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [164, 166],
      variants: [
        [7500], [4500], [3250], [6750], [8200], [2400], [5600], [9100],
        [1750], [3800], [6250], [4900], [8750], [2350], [5125], [9650],
      ],
      render([grams]) {
        const ans = grams / 1000;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">1 000 grams = 1 kg<br>Convert ${fmt(grams)} grams to kilograms.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} kg</b> — Divide by 1 000: ${fmt(grams)} &divide; 1 000 = <b>${ans} kg</b>.`,
        };
      },
    },

    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [64, 162],
      variants: [
        [12, 1, 2], [9, 1, 2], [15, 1, 2], [8, 1, 4], [10, 1, 4], [6, 1, 3],
        [14, 1, 2], [7, 1, 4], [12, 1, 3], [9, 1, 4], [15, 3, 4], [12, 3, 4],
        [10, 2, 5], [16, 1, 2], [18, 3, 4], [14, 2, 7],
      ],
      render([litres, num, den], S) {
        const ans = (litres * den) / num;
        return {
          promptHtml: `<p class="q-text">A bucket contains ${litres} litres of water. How many containers each having a capacity ${S.frac(num, den)} litre can be filled from this bucket?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number of containers = ${litres} &divide; ${num}/${den} = ${litres} &times; ${den}/${num} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ['sq_pyr', 'Square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
        ['cube_t', 'Cube', ['cube']],
        ['tri_prism', 'Triangular prism', ['triangular prism', 'prism']],
        ['tri_pyr', 'Triangular-based pyramid', ['triangular-based pyramid', 'triangular based pyramid', 'triangular pyramid', 'tetrahedron']],
        ['cylinder', 'Cylinder', ['cylinder']],
        ['cuboid', 'Cuboid', ['cuboid', 'rectangular prism']],
        ['cone', 'Cone', ['cone']],
        ['cube_cross', 'Cube', ['cube']],
        ['pent_pyr', 'Pentagonal-based pyramid', ['pentagonal-based pyramid', 'pentagonal based pyramid', 'pentagonal pyramid']],
        ['hex_pyr', 'Hexagonal-based pyramid', ['hexagonal-based pyramid', 'hexagonal based pyramid', 'hexagonal pyramid']],
        ['cube_z', 'Cube', ['cube']],
        ['rect_pyr', 'Rectangular-based pyramid', ['rectangular-based pyramid', 'rectangular based pyramid', 'rectangular pyramid', 'pyramid']],
        ['tri_prism_v', 'Triangular prism', ['triangular prism']],
        ['cuboid_h', 'Cuboid', ['cuboid', 'rectangular prism']],
        ['cyl_v', 'Cylinder', ['cylinder']],
        ['sq_pyr_rot', 'Square-based pyramid', ['square-based pyramid', 'square based pyramid', 'square pyramid', 'pyramid']],
      ],
      render([kind, canon, accepted]) {
        let shapes = '';
        if (kind === 'sq_pyr') {
          shapes = `<rect x="82" y="72" width="46" height="46" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 128,72 105,14" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,118 128,118 105,176" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 82,118 24,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="128,72 128,118 186,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'sq_pyr_rot') {
          shapes = `<rect x="82" y="72" width="46" height="46" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 128,72 105,22" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,118 128,118 105,168" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="82,72 82,118 32,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="128,72 128,118 178,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cube_t') {
          const sqs = [[25,75],[65,75],[105,75],[145,75],[65,35],[65,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'cube_cross') {
          const sqs = [[25,75],[65,75],[105,75],[145,75],[105,35],[105,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'cube_z') {
          const sqs = [[25,35],[65,35],[65,75],[105,75],[105,115],[145,115]];
          shapes = sqs.map(([x,y]) => `<rect x="${x}" y="${y}" width="40" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>`).join('');
        } else if (kind === 'tri_prism') {
          shapes = `<rect x="75" y="25" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="69" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="113" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,69 75,113 37,91" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="135,69 135,113 173,91" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'tri_prism_v') {
          shapes = `<rect x="35" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="79" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="123" y="62" width="44" height="64" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="79,62 123,62 101,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="79,126 123,126 101,164" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'tri_pyr') {
          shapes = `<polygon points="105,22 35,156 175,156" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="70,89 140,89 105,156" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cylinder') {
          shapes = `<rect x="40" y="68" width="130" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="44" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="146" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cyl_v') {
          shapes = `<rect x="76" y="30" width="58" height="130" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="52" cy="95" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="158" cy="95" r="24" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cuboid') {
          shapes = `<rect x="20" y="75" width="32" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="75" width="56" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="108" y="75" width="32" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="140" y="75" width="56" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="43" width="56" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="52" y="115" width="56" height="32" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cuboid_h') {
          shapes = `<rect x="75" y="16" width="60" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="46" width="60" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="94" width="60" height="30" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="75" y="124" width="60" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="45" y="46" width="30" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="135" y="46" width="30" height="48" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'cone') {
          shapes = `<path d="M105,112 L48,54 A80,80 0 0,1 162,54 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <circle cx="105" cy="142" r="30" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        } else if (kind === 'pent_pyr') {
          const pts = [];
          for (let i = 0; i < 5; i++) {
            const a = (i * 72 - 90) * Math.PI / 180;
            pts.push([105 + 34 * Math.cos(a), 95 + 34 * Math.sin(a)]);
          }
          let tris = '';
          for (let i = 0; i < 5; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 5];
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = mx - 105, dy = my - 95;
            const len = Math.hypot(dx, dy);
            const ax = mx + (dx / len) * 44, ay = my + (dy / len) * 44;
            tris += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          shapes = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>${tris}`;
        } else if (kind === 'hex_pyr') {
          const pts = [];
          for (let i = 0; i < 6; i++) {
            const a = (i * 60 - 90) * Math.PI / 180;
            pts.push([105 + 32 * Math.cos(a), 95 + 32 * Math.sin(a)]);
          }
          let tris = '';
          for (let i = 0; i < 6; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % 6];
            const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
            const dx = mx - 105, dy = my - 95;
            const len = Math.hypot(dx, dy);
            const ax = mx + (dx / len) * 42, ay = my + (dy / len) * 42;
            tris += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${ax.toFixed(1)},${ay.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          shapes = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>${tris}`;
        } else {
          shapes = `<rect x="75" y="76" width="60" height="38" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,76 135,76 105,18" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,114 135,114 105,172" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="75,76 75,114 25,95" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="135,76 135,114 185,95" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
        }
        return {
          promptHtml: `<p class="q-text">What is the name given to the shape that can be formed by the net above?</p>`,
          diagramHtml: `<svg viewBox="0 0 210 190" width="200" height="182" aria-label="Net of a 3D solid">${shapes}</svg>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${canon}</b> — Folding the faces along the edges forms a <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [185],
      variants: [
        [[3, 3, 6, 5, 4, 3]],
        [[4, 2, 4, 7, 5, 4]],
        [[5, 6, 2, 5, 8, 5]],
        [[2, 7, 4, 2, 6, 2]],
        [[6, 3, 6, 1, 5, 6]],
        [[7, 4, 7, 3, 7, 2]],
        [[1, 4, 3, 1, 5, 1]],
        [[8, 5, 8, 4, 6, 8]],
        [[4, 9, 4, 3, 6, 4]],
        [[2, 5, 3, 5, 7, 5]],
        [[6, 2, 4, 6, 8, 6]],
        [[3, 7, 3, 5, 2, 3]],
        [[9, 4, 9, 6, 5, 9]],
        [[5, 1, 4, 5, 3, 5]],
        [[7, 6, 2, 7, 4, 7]],
        [[4, 8, 5, 8, 3, 8]],
      ],
      render([scores]) {
        const freq = {};
        scores.forEach((n) => { freq[n] = (freq[n] || 0) + 1; });
        let mode = scores[0], best = 0;
        Object.entries(freq).forEach(([k, v]) => { if (v > best) { best = v; mode = Number(k); } });
        return {
          promptHtml: `<p class="q-text"><u>Item 12</u> refers to the information given below.</p>
            <div class="num-box" style="margin:8px auto;">${scores.map((n) => `<span>${n}</span>`).join(', ')}</div>
            <p class="q-text">The numbers above represent the goals scored by a team in ${scores.length} different matches.</p>
            <p class="q-text" style="margin-top:6px;">What is the mode of the scores above?</p>`,
          diagramHtml: '',
          answer: mode,
          solutionHtml: `<b>Answer: ${mode}</b> — The mode is the number that appears most often; <b>${mode}</b> appears ${best} times.`,
        };
      },
    },

    // ========================== SECTION II (Q13–Q29, Q36–Q38; 2 marks each) ==========================
    {
      id: 'q13', number: 13, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [875, 261], [748, 385], [694, 427], [586, 659],
        [937, 284], [468, 753], [829, 396], [645, 578],
        [793, 468], [527, 694], [864, 359], [718, 495],
        [956, 378], [673, 489], [842, 569], [789, 634],
      ],
      render([a, b]) {
        const ans = a + b;
        return {
          promptHtml: `<p class="q-text">What is the sum of ${a} and ${b}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} + ${b} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q14', number: 14, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [2082, 3614], [1475, 4231], [2368, 5142], [1894, 4520],
        [3056, 6423], [1647, 5012], [2785, 6241], [1539, 4305],
        [3468, 7124], [2195, 5630], [1748, 4823], [2659, 6104],
        [3284, 7051], [1927, 5413], [2476, 6320], [1685, 4532],
      ],
      render([a, b]) {
        const hi = Math.max(a, b), lo = Math.min(a, b);
        const ans = hi - lo;
        return {
          promptHtml: `<p class="q-text">Find the difference between ${a} and ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${hi} &minus; ${lo} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q15', number: 15, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [638, 24], [527, 23], [468, 32], [715, 26],
        [384, 25], [642, 34], [519, 28], [476, 35],
        [683, 27], [594, 31], [429, 36], [736, 22],
        [548, 29], [617, 33], [485, 38], [724, 25],
      ],
      render([a, b]) {
        const ans = a * b;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">What is the product of ${a} and ${b}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${fmt(a * Math.floor(b / 10) * 10)} + ${fmt(a * (b % 10))} = <b>${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q16', number: 16, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [22],
      variants: [
        [824, 8], [618, 6], [728, 7], [936, 9],
        [428, 4], [535, 5], [642, 6], [856, 8],
        [749, 7], [954, 9], [832, 8], [636, 6],
        [545, 5], [763, 7], [927, 9], [848, 8],
      ],
      render([a, b]) {
        const ans = a / b;
        return {
          promptHtml: `<p class="q-text">Divide ${a} by ${b}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &divide; ${b} = <b>${ans}</b> (remember the 0 placeholder in the tens place).`,
        };
      },
    },

    {
      id: 'q17', number: 17, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [37],
      variants: [
        [10, 7], [9, 8], [12, 5], [8, 9], [11, 6], [7, 13], [6, 15], [10, 14],
        [12, 9], [9, 11], [11, 8], [8, 12], [7, 9], [12, 13], [10, 16], [9, 15],
      ],
      render([root, add]) {
        const sq = root * root;
        const ans = root + add;
        return {
          promptHtml: `<p class="q-text" style="font-size:16.5px;"><span class="sqrt"><span class="rad">&radic;</span><span class="rad-bar">${sq}</span></span> + ${add} =</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — &radic;${sq} = ${root}; ${root} + ${add} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q18', number: 18, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [55, 57],
      variants: [
        [4, 1, 5, 2, 3, 10],
        [3, 1, 4, 2, 3, 8],
        [5, 1, 3, 1, 1, 6],
        [2, 2, 5, 3, 1, 10],
        [4, 1, 6, 3, 5, 12],
        [6, 1, 4, 2, 5, 8],
        [3, 2, 3, 1, 1, 6],
        [5, 3, 5, 2, 1, 10],
        [2, 1, 2, 4, 1, 8],
        [3, 3, 4, 1, 1, 8],
        [4, 2, 5, 1, 3, 10],
        [6, 1, 3, 2, 1, 9],
        [5, 1, 4, 3, 3, 12],
        [2, 5, 6, 3, 1, 12],
        [4, 1, 2, 2, 3, 10],
        [3, 2, 5, 4, 2, 15],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (d1 * d2) / gcd(d1, d2);
        const totalNum = (w1 * d1 + n1) * (lcm / d1) + (w2 * d2 + n2) * (lcm / d2);
        const w = Math.floor(totalNum / lcm);
        const r = totalNum % lcm;
        const g = gcd(r, lcm);
        const rn = r / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text">What is the sum of ${S.mixed(w1, n1, d1)} and ${S.mixed(w2, n2, d2)}?</p>`,
          diagramHtml: '',
          answer: { str, dec: totalNum / lcm },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to denominator ${lcm}: ${w1} ${n1 * (lcm / d1)}/${lcm} + ${w2} ${n2 * (lcm / d2)}/${lcm} = ${w1 + w2} ${n1 * (lcm / d1) + n2 * (lcm / d2)}/${lcm} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q19', number: 19, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [7, 1, 2, 8, 2, 3],
        [4, 1, 3, 6, 3, 4],
        [5, 1, 4, 7, 2, 3],
        [3, 2, 5, 5, 1, 2],
        [6, 1, 2, 9, 4, 5],
        [2, 1, 3, 5, 3, 5],
        [4, 1, 4, 8, 5, 6],
        [5, 1, 5, 7, 3, 4],
        [3, 1, 2, 6, 5, 6],
        [7, 1, 4, 9, 1, 2],
        [2, 2, 3, 5, 5, 6],
        [4, 1, 5, 6, 7, 10],
        [6, 1, 3, 8, 3, 4],
        [3, 1, 4, 7, 2, 5],
        [5, 1, 6, 8, 3, 4],
        [4, 3, 5, 9, 7, 8],
      ],
      render([wa, na, da, wb, nb, db], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const lcm = (da * db) / gcd(da, db);
        const diffNum = (wb * db + nb) * (lcm / db) - (wa * da + na) * (lcm / da);
        const w = Math.floor(diffNum / lcm);
        const r = diffNum % lcm;
        const g = gcd(r, lcm);
        const rn = r / g, rd = lcm / g;
        const str = rn === 0 ? `${w}` : `${w} ${rn}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Take ${S.mixed(wa, na, da)} from ${S.mixed(wb, nb, db)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: diffNum / lcm },
          solutionHtml: `<b>Answer: ${str}</b> — ${wb} ${nb}/${db} &minus; ${wa} ${na}/${da} = ${wb} ${nb * (lcm / db)}/${lcm} &minus; ${wa} ${na * (lcm / da)}/${lcm} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q20', number: 20, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [63],
      variants: [
        [1, 7, 8, 1, 3],
        [1, 3, 5, 1, 4],
        [2, 1, 4, 1, 3],
        [1, 2, 3, 1, 5],
        [2, 2, 5, 1, 4],
        [1, 4, 5, 1, 3],
        [2, 1, 2, 1, 5],
        [1, 5, 7, 1, 4],
        [2, 1, 3, 2, 7],
        [1, 5, 9, 3, 7],
        [1, 3, 7, 1, 5],
        [2, 2, 3, 1, 4],
        [1, 3, 4, 2, 7],
        [3, 1, 3, 1, 5],
        [2, 1, 6, 3, 13],
        [1, 5, 6, 3, 11],
      ],
      render([w, n, d, mn, md], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const imp = w * d + n;
        const pNum = imp * mn, pDen = d * md;
        const g = gcd(pNum, pDen);
        const sn = pNum / g, sd = pDen / g;
        const str = sn >= sd ? (sn % sd === 0 ? `${sn / sd}` : `${Math.floor(sn / sd)} ${sn % sd}/${sd}`) : `${sn}/${sd}`;
        return {
          promptHtml: `<p class="q-text">Multiply ${S.mixed(w, n, d)} by ${S.frac(mn, md)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: pNum / pDen },
          solutionHtml: `<b>Answer: ${str}</b> — Convert to improper fraction: ${imp}/${d} &times; ${mn}/${md} = ${pNum}/${pDen} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [64],
      variants: [
        [8, 2, 3], [6, 3, 4], [10, 2, 5], [9, 3, 5],
        [12, 3, 4], [15, 5, 6], [14, 2, 3], [16, 4, 5],
        [12, 2, 5], [18, 3, 4], [20, 4, 7], [10, 5, 8],
        [9, 3, 8], [15, 3, 5], [14, 7, 9], [16, 2, 3],
      ],
      render([whole, num, den], S) {
        const ans = (whole * den) / num;
        return {
          promptHtml: `<p class="q-text">Divide ${whole} by ${S.frac(num, den)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${whole} &divide; ${num}/${den} = ${whole} &times; ${den}/${num} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'km',
      syllabusObj: [82, 87],
      variants: [
        ['Kyle', 'Kareem', 2.5, 1.35],
        ['Maya', 'Sasha', 3.4, 1.75],
        ['Devon', 'Tariq', 4.2, 2.45],
        ['Asha', 'Priya', 1.8, 1.65],
        ['Liam', 'Noah', 5.6, 1.85],
        ['Zara', 'Nadia', 2.9, 1.45],
        ['Rohan', 'Ravi', 3.7, 2.15],
        ['Chloe', 'Amara', 4.5, 1.95],
        ['Jaden', 'Caleb', 2.3, 1.85],
        ['Tessa', 'Leah', 6.1, 2.35],
        ['Marcus', 'Andre', 3.8, 1.55],
        ['Krystal', 'Renee', 4.9, 2.25],
        ['Nikhil', 'Sunil', 2.7, 1.95],
        ['Dante', 'Kevon', 5.2, 2.65],
        ['Shania', 'Mikaela', 3.6, 1.85],
        ['Elijah', 'Isaiah', 4.4, 2.75],
      ],
      render([n1, n2, d1, more]) {
        const ans = Number((d1 + more).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} ran ${d1} km. ${n2} ran ${more.toFixed(2)} km more than ${n1}. What distance in kilometres did ${n2} run?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} km</b> — ${d1.toFixed(2)} km + ${more.toFixed(2)} km = <b>${ans.toFixed(2)} km</b>.`,
        };
      },
    },

    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [9.44, 0.2], [8.64, 0.2], [7.38, 0.3], [6.48, 0.4],
        [9.25, 0.5], [8.46, 0.6], [7.56, 0.3], [6.72, 0.4],
        [8.75, 0.5], [9.12, 0.8], [5.84, 0.2], [7.92, 0.6],
        [6.93, 0.3], [9.36, 0.4], [8.25, 0.5], [9.68, 0.8],
      ],
      render([a, b]) {
        const ans = Number((a / b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">Divide ${a.toFixed(2)} by ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10: ${(a * 10).toFixed(1)} &divide; ${Math.round(b * 10)} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [89, 94],
      variants: [
        [12, 50], [15, 40], [20, 65], [25, 84],
        [10, 95], [16, 50], [18, 50], [30, 70],
        [15, 60], [24, 50], [35, 40], [40, 75],
        [12, 75], [25, 64], [15, 80], [20, 85],
      ],
      render([pct, amt]) {
        const ans = (pct * amt) / 100;
        return {
          promptHtml: `<p class="q-text">Calculate ${pct}% of $${amt.toFixed(2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — (${pct} &divide; 100) &times; $${amt.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q25', number: 25, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [4, 4, [[2,0],[4,2],[2,4],[0,2]], 1],
        [6, 4, [[3,0],[6,2],[3,4],[0,2]], 1],
        [4, 6, [[2,0],[4,3],[2,6],[0,3]], 1],
        [6, 6, [[3,0],[6,3],[3,6],[0,3]], 1],
        [5, 4, [[1,0],[4,0],[5,4],[0,4]], 1],
        [6, 4, [[1,0],[5,0],[6,4],[0,4]], 1],
        [4, 4, [[0,0],[4,2],[2,4],[0,2]], 1],
        [6, 4, [[0,4],[3,0],[6,4]], 1],
        [5, 4, [[0,4],[2,0],[5,4]], 1],
        [6, 4, [[1,1],[5,1],[5,3],[1,3]], 1],
        [6, 4, [[2,0],[5,0],[6,2],[5,4],[2,4],[1,2]], 1],
        [4, 4, [[1,0],[3,0],[4,2],[3,4],[1,4],[0,2]], 1],
        [6, 4, [[0,0],[4,0],[6,4],[2,4]], 1],
        [5, 4, [[1,0],[5,0],[4,4],[0,4]], 1],
        [6, 4, [[0,2],[2,0],[6,2],[2,4]], 1],
        [4, 4, [[0,4],[2,0],[4,4]], 1],
      ],
      render([cols, rows, verts, sqArea]) {
        // Exact shoelace formula for polygon area in grid squares
        let s = 0;
        for (let i = 0; i < verts.length; i++) {
          const [x1, y1] = verts[i], [x2, y2] = verts[(i + 1) % verts.length];
          s += x1 * y2 - x2 * y1;
        }
        const sqs = Math.abs(s) / 2;
        const ans = sqs * sqArea;
        const cell = 30, ox = 12, oy = 12;
        let grid = '';
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#111" stroke-width="1.15"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#111" stroke-width="1.15"/>`;
        const pts = verts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(260, ox * 2 + cols * cell)}" height="${oy * 2 + rows * cell}" aria-label="Shaded region on grid">
          <polygon points="${pts}" fill="#6b7280"/>
          ${grid}
          <polygon points="${pts}" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">If each small square has an area of ${sqArea} cm<sup>2</sup>, find the area of the shaded region.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Counting full squares and combining partial triangles gives ${sqs} small squares &times; ${sqArea} cm&sup2; = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q26', number: 26, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [137],
      variants: [
        [14], [7], [21], [28], [35], [42], [49], [56],
        [63], [70], [3.5], [10.5], [17.5], [24.5], [31.5], [38.5],
      ],
      render([r], S) {
        const ans = Number(((2 * 22 * r) / 7).toFixed(2));
        const svg = `<svg viewBox="0 0 160 150" width="150" height="140" aria-label="Circle with radius ${r} m">
          <circle cx="80" cy="75" r="56" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <circle cx="80" cy="75" r="2.8" fill="#111"/>
          <line x1="80" y1="75" x2="122" y2="38" stroke="#111" stroke-width="1.4"/>
          <text x="95" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-41 95 50)">${r} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">What is the circumference of a circular race track whose radius is ${r} m?</p>
            <p class="q-text" style="margin-top:4px;">(Use &pi; = ${S.frac(22, 7)}.)</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — C = 2 &times; &pi; &times; r = 2 &times; 22/7 &times; ${r} = <b>${ans} m</b>.`,
        };
      },
    },

    {
      id: 'q27', number: 27, section: 2, marks: 2, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [10.5, 8, 2], [12.5, 6, 4], [8.5, 4, 3], [9.5, 6, 2],
        [7.5, 8, 4], [11.5, 6, 2], [6.5, 8, 3], [14.5, 4, 2],
        [10.5, 6, 4], [12.5, 8, 3], [8.5, 6, 4], [9.5, 4, 5],
        [7.5, 6, 2], [11.5, 4, 6], [6.5, 4, 5], [15.5, 4, 2],
      ],
      render([l, w, h]) {
        const ans = Number((l * w * h).toFixed(2));
        const svg = `<svg viewBox="0 0 240 112" width="225" height="105" aria-label="Cuboid ${l} cm by ${w} cm by ${h} cm">
          <polygon points="32,68 122,68 178,34 88,34" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="32,68 122,68 122,94 32,94" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="122,68 178,34 178,60 122,94" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
          <text x="52" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-31 52 42)">${l} cm</text>
          <text x="133" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
          <text x="186" y="52" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${h} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">What is the volume of a cuboid of length ${l} cm, width ${w} cm and height ${h} cm?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Volume = L &times; W &times; H = ${l} &times; ${w} &times; ${h} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },

    {
      id: 'q28', number: 28, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        ['John', 8, 30, 45, 'a.m.'],
        ['Maya', 8, 15, 35, 'a.m.'],
        ['David', 8, 40, 35, 'a.m.'],
        ['Sarah', 9, 25, 50, 'a.m.'],
        ['Kevin', 7, 45, 30, 'a.m.'],
        ['Priya', 8, 50, 25, 'a.m.'],
        ['Andre', 9, 35, 40, 'a.m.'],
        ['Renee', 8, 20, 55, 'a.m.'],
        ['Tariq', 7, 50, 35, 'a.m.'],
        ['Chloe', 8, 45, 40, 'a.m.'],
        ['Liam', 9, 15, 50, 'a.m.'],
        ['Asha', 8, 35, 45, 'a.m.'],
        ['Ravi', 7, 40, 50, 'a.m.'],
        ['Nadia', 8, 55, 30, 'a.m.'],
        ['Devon', 9, 45, 35, 'a.m.'],
        ['Zara', 8, 25, 50, 'a.m.'],
      ],
      render([name, sh, sm, late, ap]) {
        const tot = sh * 60 + sm + late;
        const eh = Math.floor(tot / 60), em = tot % 60;
        const mm = String(em).padStart(2, '0');
        const hh = String(eh).padStart(2, '0');
        const apClean = ap.replace(/\./g, '');
        const canon = `${eh}:${mm} ${ap}`;
        return {
          promptHtml: `<p class="q-text">School started at ${sh}:${String(sm).padStart(2, '0')} ${ap} and ${name} arrived ${late} minutes late. At what time did ${name} get to school?</p>`,
          diagramHtml: '',
          answer: [canon, `${eh}:${mm} ${apClean}`, `${eh}:${mm}${ap}`, `${eh}:${mm}${apClean}`, `${hh}:${mm} ${ap}`, `${hh}:${mm} ${apClean}`, `${eh}:${mm}`],
          solutionHtml: `<b>Answer: ${canon}</b> — ${sh}:${String(sm).padStart(2, '0')} ${ap} + ${late} minutes = <b>${canon}</b>.`,
        };
      },
    },

    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [83, 97],
      variants: [
        [34.50, 5, 2], [42.50, 5, 2], [28.75, 4, 2], [55.25, 4, 3],
        [36.50, 6, 2], [48.20, 5, 2], [62.50, 4, 2], [45.75, 4, 3],
        [38.40, 5, 3], [52.50, 6, 2], [64.25, 4, 2], [72.50, 5, 2],
        [39.50, 4, 3], [46.80, 5, 2], [58.50, 5, 3], [84.25, 4, 2],
      ],
      render([daily, daysPerWk, weeks]) {
        const totalDays = daysPerWk * weeks;
        const ans = Number((daily * totalDays).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A man&rsquo;s daily wage is $${daily.toFixed(2)}. If he worked ${daysPerWk} days a week for ${weeks} weeks, what was his total wage?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Total days = ${daysPerWk} &times; ${weeks} = ${totalDays} days. Total wage = ${totalDays} &times; $${daily.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },

    // NOTE: In the original 2001 Mathematics archive PDF, Page 8 states:
    // "Questions 30 to 35 are unavailable". Question numbering resumes directly at Q36.
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [122, 124],
      variants: [
        ['prism_net', 2, '1 vertical line through the middle of the 3 rectangles and 1 horizontal line through both triangle vertices'],
        ['square', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals'],
        ['rectangle', 2, '2 lines: 1 vertical and 1 horizontal through the midpoints of opposite sides'],
        ['eq_tri', 3, '3 lines: each from a vertex to the midpoint of the opposite side'],
        ['iso_tri', 1, '1 vertical line from the top vertex to the midpoint of the base'],
        ['rhombus', 2, '2 diagonal lines joining opposite vertices'],
        ['kite', 1, '1 vertical line joining the top and bottom vertices'],
        ['iso_trap', 1, '1 vertical line joining the midpoints of the parallel sides'],
        ['pentagon', 5, '5 lines: each from a vertex to the midpoint of the opposite side'],
        ['hexagon', 6, '6 lines: 3 joining opposite vertices and 3 joining midpoints of opposite sides'],
        ['plus', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals'],
        ['letter_h', 2, '2 lines: 1 vertical through the crossbar midpoint and 1 horizontal along the crossbar'],
        ['arrow', 1, '1 horizontal line from the tail midpoint to the tip'],
        ['bowtie', 2, '2 lines: 1 vertical and 1 horizontal through the centre vertex'],
        ['sq_pyr_net', 4, '4 lines: 1 vertical, 1 horizontal, and 2 diagonals through the centre square'],
        ['octagon', 8, '8 lines: 4 joining opposite vertices and 4 joining midpoints of opposite sides'],
      ],
      render([kind, count, desc]) {
        const makeSvg = (showLines) => {
          let shape = '', lines = '';
          const L = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>`;
          if (kind === 'prism_net') {
            shape = `<rect x="70" y="24" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="70" y="68" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <rect x="70" y="112" width="60" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="70,68 70,112 30,90" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="130,68 130,112 170,90" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            lines = L(100, 12, 100, 168) + L(18, 90, 182, 90);
          } else if (kind === 'square') {
            shape = `<rect x="52" y="42" width="96" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 154) + L(36, 90, 164, 90) + L(40, 30, 160, 150) + L(160, 30, 40, 150);
          } else if (kind === 'rectangle') {
            shape = `<rect x="34" y="54" width="132" height="72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 38, 100, 142) + L(20, 90, 180, 90);
          } else if (kind === 'eq_tri') {
            shape = `<polygon points="100,26 42,138 158,138" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 150) + L(34, 142, 138, 72) + L(166, 142, 62, 72);
          } else if (kind === 'iso_tri') {
            shape = `<polygon points="100,22 58,148 142,148" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 162);
          } else if (kind === 'rhombus') {
            shape = `<polygon points="100,26 164,90 100,154 36,90" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 14, 100, 166) + L(22, 90, 178, 90);
          } else if (kind === 'kite') {
            shape = `<polygon points="100,22 146,72 100,158 54,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 10, 100, 170);
          } else if (kind === 'iso_trap') {
            shape = `<polygon points="66,46 134,46 164,134 36,134" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 30, 100, 150);
          } else if (kind === 'pentagon') {
            const pts = Array.from({ length: 5 }, (_, i) => {
              const a = (i * 72 - 90) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 94 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 5 }, (_, i) => {
              const a = (i * 72 - 90) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (94 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (94 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'hexagon') {
            const pts = Array.from({ length: 6 }, (_, i) => {
              const a = (i * 60) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 90 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 6 }, (_, i) => {
              const a = (i * 30) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (90 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (90 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          } else if (kind === 'plus') {
            shape = `<polygon points="82,30 118,30 118,72 160,72 160,108 118,108 118,150 82,150 82,108 40,108 40,72 82,72" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 16, 100, 164) + L(26, 90, 174, 90) + L(42, 32, 158, 148) + L(158, 32, 42, 148);
          } else if (kind === 'letter_h') {
            shape = `<polygon points="50,30 76,30 76,76 124,76 124,30 150,30 150,150 124,150 124,104 76,104 76,150 50,150" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 18, 100, 162) + L(36, 90, 164, 90);
          } else if (kind === 'arrow') {
            shape = `<polygon points="32,72 114,72 114,44 168,90 114,136 114,108 32,108" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(18, 90, 184, 90);
          } else if (kind === 'bowtie') {
            shape = `<polygon points="38,44 100,90 38,136" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <polygon points="162,44 100,90 162,136" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = L(100, 26, 100, 154) + L(22, 90, 178, 90);
          } else if (kind === 'sq_pyr_net') {
            shape = `<rect x="78" y="68" width="44" height="44" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,68 122,68 100,24" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,112 122,112 100,156" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="78,68 78,112 34,90" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <polygon points="122,68 122,112 166,90" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
            lines = L(100, 14, 100, 166) + L(24, 90, 176, 90) + L(46, 36, 154, 144) + L(154, 36, 46, 144);
          } else {
            const pts = Array.from({ length: 8 }, (_, i) => {
              const a = (i * 45 + 22.5) * Math.PI / 180;
              return [100 + 58 * Math.cos(a), 90 + 58 * Math.sin(a)];
            });
            shape = `<polygon points="${pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>`;
            lines = Array.from({ length: 8 }, (_, i) => {
              const a = (i * 22.5) * Math.PI / 180;
              return L((100 + 70 * Math.cos(a)).toFixed(1), (90 + 70 * Math.sin(a)).toFixed(1), (100 - 70 * Math.cos(a)).toFixed(1), (90 - 70 * Math.sin(a)).toFixed(1));
            }).join('');
          }
          return `<svg viewBox="0 0 200 180" width="190" height="172" aria-label="Symmetry shape">${shape}${showLines ? lines : ''}</svg>`;
        };
        return {
          promptHtml: `<p class="q-text">Draw <b>ALL</b> the lines of symmetry on the shape above. <span style="font-size:12px;color:#475569;">(Note: Questions 30&ndash;35 were unavailable in the 2001 archive scan.)</span></p>`,
          diagramHtml: makeSvg(false),
          answer: null,
          solutionHtml: `<b>Answer: ${count} line${count === 1 ? '' : 's'} of symmetry</b> &mdash; ${desc}.<div style="margin-top:6px;">${makeSvg(true)}</div>`,
        };
      },
    },

    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        [[2, 6, 2, 7, 1, 7, 7, 6, 6, 6]],
        [[4, 8, 5, 7, 6, 4, 8, 6, 7, 5]],
        [[3, 5, 4, 6, 2, 5, 3, 4, 5, 3]],
        [[7, 9, 6, 8, 5, 7, 9, 6, 8, 5]],
        [[5, 8, 7, 9, 6, 8, 7, 9, 5, 6]],
        [[2, 4, 3, 5, 1, 4, 3, 2, 3, 3]],
        [[6, 8, 9, 7, 8, 9, 7, 8, 9, 9]],
        [[3, 6, 4, 7, 5, 6, 4, 5, 6, 4]],
        [[4, 7, 6, 8, 5, 7, 6, 8, 4, 5]],
        [[8, 9, 7, 10, 6, 8, 9, 7, 8, 8]],
        [[2, 5, 4, 6, 3, 5, 4, 3, 4, 4]],
        [[5, 9, 7, 8, 6, 9, 7, 8, 5, 6]],
        [[6, 7, 5, 8, 4, 7, 6, 5, 6, 6]],
        [[3, 8, 5, 7, 6, 8, 5, 7, 6, 5]],
        [[4, 6, 5, 7, 3, 6, 5, 4, 5, 5]],
        [[7, 8, 6, 9, 5, 8, 7, 6, 7, 7]],
      ],
      render([scores]) {
        const sum = scores.reduce((a, b) => a + b, 0);
        const mean = sum / scores.length;
        return {
          promptHtml: `<div class="num-box" style="margin:6px auto 10px;">${scores.map((n) => `<span>${n}</span>`).join(', ')}</div>
            <p class="q-text">The above numbers are the scores in a game of darts.</p>
            <p class="q-text" style="margin-top:6px;">What is the mean score?</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Sum = ${scores.join(' + ')} = ${sum}. Mean = ${sum} &divide; ${scores.length} = <b>${mean}</b>.`,
        };
      },
    },

    {
      id: 'q38', number: 38, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [180, 182],
      variants: [
        [['BATMAN', 20], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 15], 1, 3],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 15], ['RUGRATS', 20], 1, 2],
        [['BATMAN', 30], ['XENA', 20], ['POKEMON', 10], ['RUGRATS', 25], 0, 2],
        [['BATMAN', 15], ['XENA', 25], ['POKEMON', 30], ['RUGRATS', 10], 2, 3],
        [['BATMAN', 20], ['XENA', 15], ['POKEMON', 25], ['RUGRATS', 30], 3, 1],
        [['BATMAN', 25], ['XENA', 10], ['POKEMON', 20], ['RUGRATS', 15], 0, 1],
        [['BATMAN', 10], ['XENA', 30], ['POKEMON', 25], ['RUGRATS', 20], 1, 0],
        [['BATMAN', 30], ['XENA', 25], ['POKEMON', 15], ['RUGRATS', 10], 0, 3],
        [['BATMAN', 15], ['XENA', 20], ['POKEMON', 30], ['RUGRATS', 25], 2, 0],
        [['BATMAN', 20], ['XENA', 30], ['POKEMON', 15], ['RUGRATS', 25], 1, 2],
        [['BATMAN', 25], ['XENA', 15], ['POKEMON', 30], ['RUGRATS', 10], 2, 1],
        [['BATMAN', 10], ['XENA', 20], ['POKEMON', 15], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 30], ['XENA', 15], ['POKEMON', 25], ['RUGRATS', 20], 0, 1],
        [['BATMAN', 20], ['XENA', 25], ['POKEMON', 10], ['RUGRATS', 30], 3, 2],
        [['BATMAN', 25], ['XENA', 30], ['POKEMON', 20], ['RUGRATS', 15], 1, 3],
        [['BATMAN', 15], ['XENA', 10], ['POKEMON', 25], ['RUGRATS', 20], 2, 1],
      ],
      render([c0, c1, c2, c3, hiIdx, loIdx], S) {
        const cats = [c0, c1, c2, c3];
        const ans = cats[hiIdx][1] - cats[loIdx][1];
        return {
          promptHtml: `<p class="q-text"><u>Item 38</u> refers to the following diagram.</p>
            <p class="q-text" style="margin-top:6px;">Use the information on the graph to answer the following question.</p>
            <p class="q-text" style="margin-top:6px;">How many more children prefer watching ${cats[hiIdx][0]} to ${cats[loIdx][0]}?</p>`,
          diagramHtml: S.barChart('FAVOURITE T.V. SHOWS', 'T.V. Shows', 'NUMBER OF CHILDREN', cats, 30, 5),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${cats[hiIdx][0]} = ${cats[hiIdx][1]} children; ${cats[loIdx][0]} = ${cats[loIdx][1]} children. Difference = ${cats[hiIdx][1]} &minus; ${cats[loIdx][1]} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q39–Q50, 3 marks each) ==========================
    {
      id: 'q39', number: 39, section: 3, marks: 3, answerType: 'number', unit: '%',
      syllabusObj: [90, 95],
      variants: [
        [22, 16, 2], [24, 13, 3], [18, 10, 2], [27, 19, 4],
        [15, 7, 3], [21, 12, 2], [28, 10, 2], [16, 12, 4],
        [26, 11, 3], [16, 7, 2], [25, 20, 5], [14, 9, 2],
        [30, 17, 3], [20, 16, 4], [24, 14, 2], [12, 6, 2],
      ],
      render([boys, girls, added]) {
        const newGirls = girls + added;
        const total = boys + newGirls;
        const ans = Number(((newGirls / total) * 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A Standard V class has ${boys} boys and ${girls} girls. If ${added} girls are added to the class what percentage of the class will be girls?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — New number of girls = ${girls} + ${added} = ${newGirls}. Total students = ${boys} + ${newGirls} = ${total}. Percentage girls = (${newGirls} &divide; ${total}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },

    {
      id: 'q40', number: 40, section: 3, marks: 3, answerType: 'mixed_number',
      syllabusObj: [58, 69],
      variants: [
        ['Adrian', 'He', 'his', 'himself', 'plums', 30, 3, 4],
        ['Kevin', 'He', 'his', 'himself', 'mangoes', 24, 3, 4],
        ['Priya', 'She', 'her', 'herself', 'oranges', 36, 3, 4],
        ['Maya', 'She', 'her', 'herself', 'marbles', 20, 4, 3],
        ['Tariq', 'He', 'his', 'himself', 'sweets', 40, 4, 5],
        ['Sasha', 'She', 'her', 'herself', 'cherries', 30, 5, 4],
        ['Liam', 'He', 'his', 'himself', 'apples', 45, 5, 4],
        ['Zara', 'She', 'her', 'herself', 'beads', 24, 4, 3],
        ['Rohan', 'He', 'his', 'himself', 'pencils', 36, 4, 3],
        ['Nadia', 'She', 'her', 'herself', 'stickers', 30, 3, 5],
        ['Devon', 'He', 'his', 'himself', 'plums', 42, 3, 4],
        ['Asha', 'She', 'her', 'herself', 'cards', 32, 4, 3],
        ['Caleb', 'He', 'his', 'himself', 'grapes', 48, 3, 4],
        ['Chloe', 'She', 'her', 'herself', 'mangoes', 35, 5, 4],
        ['Andre', 'He', 'his', 'himself', 'pears', 50, 5, 4],
        ['Renee', 'She', 'her', 'herself', 'sweets', 40, 5, 4],
      ],
      render([name, subj, poss, refl, item, total, d1, d2], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const sis = total / d1;
        const rem = total - sis;
        const fr = rem / d2;
        const kept = rem - fr;
        const g = gcd(kept, total);
        const sn = kept / g, sd = total / g;
        const str = `${sn}/${sd}`;
        return {
          promptHtml: `<p class="q-text">${name} bought ${total} ${item}. ${subj} gave ${poss} sister ${S.frac(1, d1)} of them and then gave ${poss} friend ${S.frac(1, d2)} of the remainder. What fraction of the ${item} did ${name} keep for ${refl}?</p>`,
          diagramHtml: '',
          answer: { str, dec: kept / total },
          solutionHtml: `<b>Answer: ${str}</b> — Sister received ${sis} (remainder = ${rem}). Friend received 1/${d2} of ${rem} = ${fr}. Kept = ${rem} &minus; ${fr} = ${kept}. Fraction kept = ${kept}/${total} = <b>${str}</b>.`,
        };
      },
    },

    {
      id: 'q41', number: 41, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [25, 98],
      variants: [
        ['Mike', 'shirts', 15, 1200, 4],
        ['Anna', 'dresses', 12, 1080, 5],
        ['Ravi', 'books', 14, 840, 6],
        ['Tessa', 'bags', 16, 1440, 7],
        ['Jaden', 'caps', 18, 900, 5],
        ['Leah', 'blouses', 15, 1350, 4],
        ['Marcus', 'jerseys', 12, 960, 7],
        ['Sasha', 'scarves', 20, 1500, 6],
        ['Kevon', 'trousers', 14, 1540, 5],
        ['Priya', 'skirts', 16, 1280, 9],
        ['Devon', 'belts', 18, 1080, 7],
        ['Zara', 'shoes', 12, 1560, 5],
        ['Rohan', 'ties', 15, 975, 8],
        ['Nadia', 'hats', 20, 1300, 7],
        ['Liam', 'jackets', 14, 1680, 6],
        ['Maya', 'sweaters', 16, 1600, 5],
      ],
      render([name, item, qty, cost, targetQty]) {
        const unit = cost / qty;
        const ans = unit * targetQty;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} buys ${qty} ${item} for $${fmt(cost)}.</p>
            <p class="q-text" style="margin-top:6px;">How much would ${targetQty} such ${item} cost?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Cost of 1 item = $${fmt(cost)} &divide; ${qty} = $${unit}. Cost of ${targetQty} items = ${targetQty} &times; $${unit} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },

    {
      id: 'q42', number: 42, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [25, 31],
      variants: [
        [5, 48, 8], [6, 36, 9], [4, 54, 6], [7, 32, 8],
        [5, 42, 7], [8, 45, 9], [6, 56, 8], [9, 40, 6],
        [4, 63, 7], [5, 56, 7], [6, 48, 9], [8, 35, 7],
        [7, 48, 6], [9, 32, 8], [5, 72, 9], [6, 45, 5],
      ],
      render([b1, perBox, b2]) {
        const total = b1 * perBox;
        const ans = total / b2;
        return {
          promptHtml: `<p class="q-text">${b1} boxes each containing ${perBox} marbles were repacked into ${b2} smaller boxes. How many marbles were in each of the ${b2} boxes?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total marbles = ${b1} &times; ${perBox} = ${total}. Each smaller box = ${total} &divide; ${b2} = <b>${ans} marbles</b>.`,
        };
      },
    },

    {
      id: 'q43', number: 43, section: 3, marks: 3, answerType: 'number', unit: 'cm²',
      syllabusObj: [152, 153],
      variants: [
        [5, 10, 4, 3, 4],
        [6, 9, 3, 4, 5],
        [4, 8, 5, 3, 4],
        [7, 10, 3, 2, 5],
        [5, 12, 4, 4, 3],
        [6, 8, 4, 5, 4],
        [8, 9, 3, 3, 4],
        [5, 11, 2, 4, 6],
        [4, 10, 6, 3, 5],
        [7, 8, 4, 3, 4],
        [6, 11, 3, 5, 3],
        [5, 9, 5, 2, 6],
        [8, 10, 4, 2, 5],
        [4, 12, 3, 5, 4],
        [6, 10, 5, 4, 4],
        [7, 9, 2, 4, 5],
      ],
      render([stemW, stemH, leftW, rightW, baseH]) {
        const baseW = leftW + stemW + rightW;
        const aTop = stemW * stemH;
        const aBot = baseW * baseH;
        const ans = aTop + aBot;
        const pid = `ht43-${stemW}-${stemH}-${leftW}-${rightW}-${baseH}`;
        const sc = 10;
        const ox = 56, oy = 32;
        const x1 = ox, x2 = ox + leftW * sc, x3 = x2 + stemW * sc, x4 = x3 + rightW * sc;
        const y1 = oy, y2 = oy + stemH * sc, y3 = y2 + baseH * sc;
        const svg = `<svg viewBox="0 0 ${x4 + 78} ${y3 + 22}" width="${Math.min(310, x4 + 78)}" height="${Math.min(230, y3 + 22)}" aria-label="Compound T-shape">
          <defs>
            <pattern id="${pid}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#111" stroke-width="1.2"/>
            </pattern>
            <marker id="as-${pid}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="ae-${pid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <polygon points="${x2},${y1} ${x3},${y1} ${x3},${y2} ${x4},${y2} ${x4},${y3} ${x1},${y3} ${x1},${y2} ${x2},${y2}" fill="url(#${pid})" stroke="#111" stroke-width="1.6"/>
          <line x1="${x2}" y1="${y1 - 10}" x2="${x3}" y2="${y1 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x2 + x3) / 2}" y="${y1 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stemW} cm</text>
          <line x1="${x2 - 14}" y1="${y1}" x2="${x2 - 14}" y2="${y2}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${x2 - 19}" y="${(y1 + y2) / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${stemH} cm</text>
          <line x1="${x1}" y1="${y2 - 10}" x2="${x2 - 2}" y2="${y2 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x1 + x2) / 2 - 4}" y="${y2 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${leftW} cm</text>
          <line x1="${x3 + 2}" y1="${y2 - 10}" x2="${x4}" y2="${y2 - 10}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${(x3 + x4) / 2 + 2}" y="${y2 - 15}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${rightW} cm</text>
          <line x1="${x4 + 12}" y1="${y2}" x2="${x4 + 12}" y2="${y3}" stroke="#111" stroke-width="1.2" marker-start="url(#as-${pid})" marker-end="url(#ae-${pid})"/>
          <text x="${x4 + 18}" y="${(y2 + y3) / 2 + 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${baseH} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the area, in cm<sup>2</sup>, of the figure shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Split into two rectangles: Top = ${stemW} &times; ${stemH} = ${aTop} cm&sup2;; Bottom base width = ${leftW} + ${stemW} + ${rightW} = ${baseW} cm, Area = ${baseW} &times; ${baseH} = ${aBot} cm&sup2;. Total = ${aTop} + ${aBot} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },

    {
      id: 'q44', number: 44, section: 3, marks: 3, answerType: 'number', unit: 'days',
      syllabusObj: [25, 88],
      variants: [
        [50, 3, 9.00], [50, 4, 10.00], [25, 4, 7.00], [40, 3, 6.00],
        [50, 2, 7.00], [25, 6, 9.00], [60, 3, 9.00], [50, 5, 15.00],
        [30, 4, 9.60], [25, 3, 6.00], [40, 5, 14.00], [50, 4, 14.00],
        [75, 2, 12.00], [20, 5, 9.00], [50, 3, 12.00], [25, 4, 11.00],
      ],
      render([cents, books, paid]) {
        const perDay = (cents / 100) * books;
        const ans = Math.round(paid / perDay);
        return {
          promptHtml: `<p class="q-text">A library charges ${cents}&cent; per book per day for returning books late. A student paid $${paid.toFixed(2)} for returning ${books} books late. The books were all borrowed on the same day. Calculate the number of days the books were overdue.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} days</b> — Daily fine for ${books} books = ${books} &times; $${(cents / 100).toFixed(2)} = $${perDay.toFixed(2)}. Days overdue = $${paid.toFixed(2)} &divide; $${perDay.toFixed(2)} = <b>${ans} days</b>.`,
        };
      },
    },

    {
      id: 'q45', number: 45, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [25, 97],
      variants: [
        ['T.V. set', 1500, 160, 1],
        ['refrigerator', 2400, 240, 1],
        ['washing machine', 1800, 185, 1],
        ['laptop', 3200, 310, 1],
        ['bicycle', 950, 95, 1],
        ['stove', 2100, 215, 1],
        ['sofa set', 3600, 350, 1],
        ['stereo', 1250, 130, 1],
        ['microwave', 840, 85, 1],
        ['computer', 2800, 275, 1],
        ['dining set', 4200, 410, 1],
        ['bed frame', 1650, 170, 1],
        ['air conditioner', 2600, 260, 1],
        ['camera', 1100, 115, 1],
        ['tablet', 1400, 145, 1],
        ['freezer', 2950, 290, 1],
      ],
      render([item, cash, monthly, yrs]) {
        const months = yrs * 12;
        const hp = monthly * months;
        const saved = hp - cash;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">The cash price of a ${item} was $${fmt(cash)}. The hire purchase price was $${monthly} per month for ${yrs} year${yrs > 1 ? 's' : ''}. How much was saved by paying the cash price?</p>`,
          diagramHtml: '',
          answer: saved,
          solutionHtml: `<b>Answer: $${fmt(saved)}</b> — Hire purchase = $${monthly} &times; ${months} = $${fmt(hp)}. Savings = $${fmt(hp)} &minus; $${fmt(cash)} = <b>$${fmt(saved)}</b>.`,
        };
      },
    },

    {
      id: 'q46', number: 46, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [88, 97],
      variants: [
        [6, 30.00, 6, 7.50],
        [8, 40.00, 6, 7.00],
        [5, 25.00, 6, 8.00],
        [10, 50.00, 6, 6.80],
        [7, 36.00, 6, 7.40],
        [6, 32.00, 6, 8.20],
        [9, 45.00, 6, 6.60],
        [8, 42.00, 6, 7.60],
        [5, 24.00, 6, 7.20],
        [10, 55.00, 6, 7.40],
        [6, 28.00, 6, 7.00],
        [8, 38.00, 6, 6.80],
        [7, 35.00, 6, 7.80],
        [9, 48.00, 6, 7.20],
        [6, 33.00, 6, 8.40],
        [10, 52.00, 6, 7.00],
      ],
      render([doz, cp, broken, spPerDoz]) {
        const remDoz = doz - broken / 12;
        const sp = Number((remDoz * spPerDoz).toFixed(2));
        const profit = Number((sp - cp).toFixed(2));
        return {
          promptHtml: `<p class="q-text">A vendor bought ${doz} dozen eggs for $${cp.toFixed(2)}. While transporting, ${broken} eggs were broken. The remainder was sold at $${spPerDoz.toFixed(2)} per dozen. What was the profit?</p>`,
          diagramHtml: '',
          answer: profit,
          solutionHtml: `<b>Answer: $${profit.toFixed(2)}</b> — Remainder = ${doz} dozen &minus; ${broken} eggs = ${remDoz} dozen. Selling price = ${remDoz} &times; $${spPerDoz.toFixed(2)} = $${sp.toFixed(2)}. Profit = $${sp.toFixed(2)} &minus; $${cp.toFixed(2)} = <b>$${profit.toFixed(2)}</b>.`,
        };
      },
    },

    {
      id: 'q47', number: 47, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [115, 116],
      variants: [
        [52], [40], [46], [64], [70], [36], [58], [74],
        [44], [68], [32], [80], [48], [62], [54], [76],
      ],
      render([apex]) {
        const ans = (180 - apex) / 2;
        const svg = `<svg viewBox="0 0 210 156" width="195" height="145" aria-label="Isosceles triangle with apex angle ${apex} degrees">
          <polygon points="105,18 42,138 168,138" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <line x1="65" y1="74" x2="79" y2="82" stroke="#111" stroke-width="1.5"/>
          <line x1="67" y1="78" x2="81" y2="86" stroke="#111" stroke-width="1.5"/>
          <line x1="145" y1="74" x2="131" y2="82" stroke="#111" stroke-width="1.5"/>
          <line x1="143" y1="78" x2="129" y2="86" stroke="#111" stroke-width="1.5"/>
          <path d="M92,43 A28,28 0 0,0 118,43" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="105" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${apex}&deg;</text>
          <path d="M54,116 A25,25 0 0,1 67,138" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="61" y="133" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">x&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Calculate the size of the angle marked <i>x</i> in the triangle shown above.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — The triangle is isosceles, so the two base angles are equal: <i>x</i> = (180&deg; &minus; ${apex}&deg;) &divide; 2 = ${180 - apex}&deg; &divide; 2 = <b>${ans}&deg;</b>.`,
        };
      },
    },

    {
      id: 'q48', number: 48, section: 3, marks: 3, answerType: 'number', unit: '°',
      syllabusObj: [126, 127],
      variants: [
        [125], [110], [135], [140], [95], [105], [130], [115],
        [145], [120], [100], [150], [85], [138], [112], [128],
      ],
      render([minor]) {
        const ans = 360 - minor;
        const cx = 92, cy = 86, r = 58;
        // Place P near 11 o'clock (-115 deg) and S at (-115 - minor) deg
        const radP = (-115) * Math.PI / 180;
        const radS = (-115 - minor) * Math.PI / 180;
        const px = cx + r * Math.cos(radP), py = cy + r * Math.sin(radP);
        const sx = cx + r * Math.cos(radS), sy = cy + r * Math.sin(radS);
        const ar = 16;
        const ax1 = cx + ar * Math.cos(radP), ay1 = cy + ar * Math.sin(radP);
        const ax2 = cx + ar * Math.cos(radS), ay2 = cy + ar * Math.sin(radS);
        const midMinor = (-115 - minor / 2) * Math.PI / 180;
        const lx = cx + 31 * Math.cos(midMinor), ly = cy + 31 * Math.sin(midMinor);
        // Outer clockwise turn arrow from P toward 2 o'clock
        const arrR = r + 9;
        const aStart = (-112) * Math.PI / 180, aEnd = (-35) * Math.PI / 180;
        const ux1 = cx + arrR * Math.cos(aStart), uy1 = cy + arrR * Math.sin(aStart);
        const ux2 = cx + arrR * Math.cos(aEnd), uy2 = cy + arrR * Math.sin(aEnd);
        const svg = `<svg viewBox="0 0 185 170" width="176" height="162" aria-label="Circle turn diagram">
          <defs>
            <marker id="turn-a-${minor}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M1 1.5L9 5L1 8.5z" fill="#111"/>
            </marker>
          </defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${cx}" y1="${cy}" x2="${sx.toFixed(1)}" y2="${sy.toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <path d="M${ax1.toFixed(1)},${ay1.toFixed(1)} A${ar},${ar} 0 0,0 ${ax2.toFixed(1)},${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
          <path d="M${ux1.toFixed(1)},${uy1.toFixed(1)} A${arrR},${arrR} 0 0,1 ${ux2.toFixed(1)},${uy2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.4" marker-end="url(#turn-a-${minor})"/>
          <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
          <text x="${(cx + (r + 14) * Math.cos(radP)).toFixed(1)}" y="${(cy + (r + 14) * Math.sin(radP) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">P</text>
          <text x="${(cx + (r + 15) * Math.cos(radS)).toFixed(1)}" y="${(cy + (r + 15) * Math.sin(radS) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">S</text>
          <text x="${cx + 12}" y="${cy + 4}" font-family="Times New Roman, serif" font-size="14" font-weight="700">O</text>
          <text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${minor}&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows a circle with centre O. P turns about the point O, in the direction of the arrow, to take the position S. Through what size angle, in degrees, does P turn?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — A full turn is 360&deg;. Turning in the direction of the arrow = 360&deg; &minus; ${minor}&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },

    {
      id: 'q49', number: 49, section: 3, marks: 3, answerType: 'number',
      syllabusObj: [188, 189],
      variants: [
        [4, 56, 71], [4, 48, 63], [4, 62, 82], [4, 45, 70],
        [4, 52, 67], [4, 38, 58], [4, 64, 79], [4, 50, 75],
        [4, 42, 62], [4, 58, 78], [4, 36, 51], [4, 66, 86],
        [4, 54, 69], [4, 44, 64], [4, 60, 85], [4, 46, 76],
      ],
      render([n, avg, nextScore]) {
        const prevTot = n * avg;
        const newTot = prevTot + nextScore;
        const ans = newTot / (n + 1);
        return {
          promptHtml: `<p class="q-text">After playing four test matches a batsman&rsquo;s average was ${avg}. If he made ${nextScore} runs in the fifth test match, what would be his average now?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total in ${n} matches = ${n} &times; ${avg} = ${prevTot}. New total = ${prevTot} + ${nextScore} = ${newTot}. New average = ${newTot} &divide; ${n + 1} = <b>${ans}</b>.`,
        };
      },
    },

    {
      id: 'q50', number: 50, section: 3, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [58, 180],
      variants: [
        ['Mary', 3000], ['Sarah', 2400], ['Priya', 3200], ['Nadia', 4000],
        ['Renee', 2800], ['Asha', 3600], ['Maya', 4800], ['Zara', 5600],
        ['Tessa', 2000], ['Leah', 4400], ['Chloe', 5200], ['Sasha', 6000],
        ['Krystal', 6400], ['Amara', 7200], ['Shania', 8000], ['Mikaela', 1600],
      ],
      render([name, salary]) {
        const food = salary / 4;
        const rent = salary / 8;
        const ans = food - rent;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        const svg = `<svg viewBox="0 0 190 190" width="182" height="182" aria-label="${name}'s monthly budget pie chart">
          <circle cx="95" cy="95" r="76" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="95" y1="19" x2="95" y2="171" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="171" y2="95" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="148.7" y2="148.7" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="54" y2="31" stroke="#111" stroke-width="1.35"/>
          <line x1="95" y1="95" x2="21.5" y2="114" stroke="#111" stroke-width="1.35"/>
          <rect x="95" y="83" width="12" height="12" fill="none" stroke="#111" stroke-width="1.15"/>
          <rect x="95" y="95" width="12" height="12" fill="none" stroke="#111" stroke-width="1.15"/>
          <text x="130" y="65" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Food</text>
          <text x="140" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Travel</text>
          <text x="115" y="150" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Rent</text>
          <text x="64" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Clothes</text>
          <text x="50" y="82" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(-64 50 82)">Entertainment</text>
          <text x="76" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700" transform="rotate(56 76 54)">Savings</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart above shows how ${name} uses her monthly salary of $${fmt(salary)}.</p>
            <p class="q-text" style="margin-top:6px;">${name} spends the same for rent as she does for travel.</p>
            <p class="q-text" style="margin-top:6px;">How much more money, in dollars, does ${name} spend on <b>food</b> than on <b>rent</b>?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Food is a right angle (90&deg; = 1/4 of salary) = $${fmt(salary)} &divide; 4 = $${fmt(food)}. Rent + Travel is also 90&deg; ($${fmt(food)}), split equally so Rent = $${fmt(food)} &divide; 2 = $${fmt(rent)}. Difference = $${fmt(food)} &minus; $${fmt(rent)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
  ],
};
