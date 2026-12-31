/**
 * ============================================================================
 * T&T SEA 2007 Mathematics (04234011/T&T SEA 2007/1) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2007,
  code: '04234011/T&T SEA 2007/1',
  title: 'T&T SEA 2007 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 91],
      variants: [
        [3,4], [1,2], [1,4], [1,5], [2,5], [3,5],
        [4,5], [3,10], [7,10], [9,10], [1,20], [3,20],
        [7,20], [9,20], [11,20], [17,25], [1,10], [13,20],
        [17,20], [19,20], [1,25], [2,25], [3,25], [4,25],
        [6,25], [7,25], [8,25], [9,25], [11,25], [12,25],
        [13,25], [14,25], [16,25], [18,25], [19,25], [21,25],
        [22,25], [23,25], [24,25], [1,50], [3,50], [7,50],
        [9,50], [11,50], [13,50], [17,50], [19,50], [21,50],
        [23,50], [27,50], [29,50], [31,50], [33,50], [37,50],
        [39,50], [41,50], [43,50], [47,50], [49,50], [1,100],
        [3,100],
      ],
      render([n, d], S) {
        const ans = Math.round((n / d) * 100);
        return {
          promptHtml: `<p class="q-text">Express ${S.frac(n, d)} as a percentage.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(n, d)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [[3,10000],[5,100],[7,10],[2,1]], [[4,10000],[6,100],[8,10],[3,1]],
        [[7,10000],[2,1000],[5,10],[9,1]], [[5,10000],[9,100],[1,10],[4,1]],
        [[2,10000],[8,1000],[3,100],[6,1]], [[6,10000],[4,100],[9,10],[5,1]],
        [[8,10000],[1,1000],[7,10],[3,1]], [[9,10000],[3,100],[4,10],[8,1]],
        [[1,10000],[7,1000],[6,100],[2,1]], [[4,10000],[2,100],[5,10],[7,1]],
        [[6,10000],[5,1000],[8,10],[1,1]], [[3,10000],[9,100],[2,10],[6,1]],
        [[7,10000],[4,100],[6,10],[9,1]], [[5,10000],[3,1000],[1,100],[8,1]],
        [[2,10000],[7,100],[3,10],[5,1]], [[8,10000],[6,100],[4,10],[2,1]],
        [[2,10000],[4,1000],[6,100],[8,10]], [[3,10000],[5,1000],[7,100],[9,1]],
        [[4,10000],[6,1000],[8,10],[1,1]], [[5,10000],[7,100],[9,10],[2,1]],
        [[6,1000],[8,100],[1,10],[3,1]], [[2,1000],[6,100],[9,10],[8,1]],
        [[6,10000],[3,100],[4,10],[7,1]], [[7,1000],[4,100],[5,10],[8,1]],
        [[8,10000],[7,1000],[6,100],[9,10]], [[9,10000],[8,1000],[7,100],[1,1]],
        [[1,10000],[9,1000],[8,10],[2,1]], [[1,10000],[4,1000],[2,100],[6,1]],
        [[2,10000],[5,1000],[6,10],[7,1]], [[3,10000],[6,100],[7,10],[8,1]],
        [[4,1000],[7,100],[8,10],[9,1]], [[1,10000],[8,1000],[5,100],[6,10]],
        [[2,10000],[1,100],[9,10],[6,1]], [[3,1000],[2,100],[1,10],[7,1]],
        [[4,10000],[5,1000],[2,100],[3,10]], [[5,10000],[6,1000],[3,100],[4,1]],
        [[6,10000],[7,1000],[4,10],[5,1]], [[7,10000],[8,100],[5,10],[6,1]],
        [[8,1000],[9,100],[6,10],[7,1]], [[9,10000],[3,1000],[7,100],[8,10]],
        [[1,10000],[4,1000],[8,100],[9,1]], [[2,10000],[5,1000],[3,10],[1,1]],
        [[3,10000],[6,100],[4,10],[2,1]], [[4,1000],[7,100],[5,10],[3,1]],
        [[5,10000],[1,1000],[6,100],[4,10]], [[6,10000],[2,1000],[7,100],[5,1]],
        [[7,10000],[3,1000],[8,10],[6,1]], [[8,10000],[4,100],[9,10],[2,1]],
        [[9,1000],[5,100],[1,10],[3,1]], [[1,10000],[8,1000],[2,100],[4,10]],
        [[2,10000],[9,1000],[6,100],[5,1]], [[3,10000],[1,1000],[7,10],[6,1]],
        [[4,10000],[2,100],[8,10],[7,1]], [[5,1000],[3,100],[9,10],[8,1]],
        [[2,10000],[4,1000],[9,100],[5,10]], [[2,1000],[6,100],[3,10],[9,1]],
        [[3,10000],[9,1000],[4,100],[1,10]], [[4,10000],[1,1000],[5,100],[2,1]],
        [[5,10000],[2,1000],[6,10],[3,1]], [[6,10000],[3,100],[7,10],[4,1]],
        [[7,1000],[4,100],[8,10],[9,1]],
      ],
      render(terms) {
        const ans = terms.reduce((a, [d, p]) => a + d * p, 0);
        const expr = terms.map(([d, p]) => `(${d} &times; ${p})`).join(' + ');
        return {
          promptHtml: `<p class="q-text">Write the numeral which represents<br>${expr}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${terms.map(([d, p]) => d * p).join(' + ')} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [587,18], [463,16], [629,14], [514,19], [738,15], [492,17],
        [645,13], [576,24], [389,23], [712,16], [534,18], [678,12],
        [459,21], [824,14], [396,25], [615,17], [234,12], [271,13],
        [308,14], [345,15], [382,16], [419,17], [456,18], [493,19],
        [530,21], [567,22], [604,23], [641,24], [678,25], [715,26],
        [752,27], [789,28], [826,29], [863,31], [900,32], [247,34],
        [284,35], [321,36], [358,37], [395,38], [432,12], [469,13],
        [506,14], [543,15], [580,16], [617,17], [654,18], [691,19],
        [728,21], [765,22], [802,23], [839,24], [876,25], [913,26],
        [260,27], [297,28], [334,29], [371,31], [408,32], [445,34],
        [482,35],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">CALCULATE: &nbsp; ${a} &times; ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [71, 72],
      variants: [
        [2,5], [1,5], [3,5], [4,5], [1,4], [3,4],
        [1,2], [3,10], [7,10], [9,10], [1,8], [3,8],
        [5,8], [7,8], [3,20], [7,20], [1,10], [1,20],
        [9,20], [11,20], [13,20], [17,20], [19,20], [1,25],
        [2,25], [3,25], [4,25], [6,25], [7,25], [8,25],
        [9,25], [11,25], [12,25], [13,25], [14,25], [16,25],
        [17,25], [18,25], [19,25], [21,25], [22,25], [23,25],
        [24,25], [1,40], [3,40], [7,40], [9,40], [11,40],
        [13,40], [17,40], [19,40], [21,40], [23,40], [27,40],
        [29,40], [31,40], [33,40], [37,40], [39,40], [1,50],
        [3,50],
      ],
      render([n, d], S) {
        const ans = Number((n / d).toFixed(3));
        return {
          promptHtml: `<p class="q-text">Express ${S.frac(n, d)} as a decimal number.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${n} &divide; ${d} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [60, 63],
      variants: [
        [8,4,1,2], [8,3,1,2], [8,5,1,4], [8,2,3,4], [6,4,1,2], [6,3,1,3],
        [6,5,2,3], [8,6,1,2], [10,3,1,2], [10,4,1,5], [12,2,1,2], [12,3,1,4],
        [8,3,3,4], [6,5,1,2], [10,2,3,5], [12,4,1,3], [6,4,5,6], [8,6,1,4],
        [8,6,1,8], [10,5,7,10], [16,3,1,2], [16,3,1,4], [16,3,1,8], [16,3,1,16],
        [16,5,15,16], [4,4,1,2], [4,4,1,4], [8,5,3,4], [8,5,3,8], [10,3,2,5],
        [10,4,9,10], [12,1,1,2], [12,1,1,3], [12,1,1,4], [12,1,1,6], [12,6,5,6],
        [12,1,1,12], [12,6,5,12], [16,2,3,4], [16,2,3,8], [16,2,3,16], [4,3,3,4],
        [6,1,2,3], [8,4,5,8], [10,6,1,2], [10,6,1,5], [10,2,4,5], [10,6,1,10],
        [12,5,7,12], [16,1,5,8], [16,1,5,16], [16,6,9,16], [6,4,1,3], [6,4,1,6],
        [8,3,7,8], [10,5,3,5], [10,5,3,10], [12,3,2,3], [16,5,11,16], [12,6,1,2],
        [12,6,1,3],
      ],
      render([slices, w, fn, fd], S) {
        const ans = Math.round((w + fn / fd) * slices);
        const cx = 60, cy = 60, r = 48;
        let wedges = '';
        for (let i = 0; i < slices; i++) {
          const a1 = (i * 2 * Math.PI) / slices - Math.PI / 2;
          const a2 = ((i + 1) * 2 * Math.PI) / slices - Math.PI / 2;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const fill = i === Math.floor(slices * 0.375) ? '#374151' : '#fff';
          wedges += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#111" stroke-width="1.3"/>`;
        }
        return {
          promptHtml: `<p class="q-text">A whole pizza is cut into ${slices} equal slices as shown in the diagram.</p>`,
          diagramHtml: `<svg viewBox="0 0 120 120" width="112" height="112" aria-label="Pizza cut into ${slices} slices">${wedges}</svg>
            <p class="q-text" style="margin-top:6px;">How many slices can be cut from ${S.mixed(w, fn, fd)} pizzas of the SAME size?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} slices</b> — ${w} &times; ${slices} = ${w * slices} slices, plus ${S.frac(fn, fd)} &times; ${slices} = ${Math.round((fn / fd) * slices)} slices; total = ${w * slices} + ${Math.round((fn / fd) * slices)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16, 19],
      variants: [
        ["Carla","brother","stickers",35,89], ["Devon","sister","marbles",42,76],
        ["Sonia","friend","stamps",28,95], ["Marcus","cousin","cards",47,68],
        ["Priya","brother","beads",53,84], ["Aiden","sister","stickers",39,92],
        ["Nadia","friend","buttons",64,79], ["Kyle","brother","marbles",29,87],
        ["Tessa","cousin","shells",45,78], ["Liam","sister","cards",56,69],
        ["Anika","friend","stickers",33,98], ["Jared","brother","coins",48,85],
        ["Maya","sister","beads",61,74], ["Rohan","cousin","stamps",37,96],
        ["Zara","friend","stickers",52,88], ["Noah","brother","marbles",44,77],
        ["Carla","brother","stickers",24,58], ["Marcus","sister","marbles",35,75],
        ["Priya","friend","stamps",46,92], ["Kyle","cousin","cards",57,109],
        ["Tessa","classmate","beads",68,126], ["Jared","neighbour","buttons",79,58],
        ["Maya","brother","shells",25,75], ["Noah","sister","coins",36,92],
        ["Chloe","friend","badges",47,109], ["Sunil","cousin","ribbons",58,126],
        ["Asha","classmate","stickers",69,58], ["Toby","neighbour","marbles",80,75],
        ["Leah","brother","stamps",26,92], ["Omar","sister","cards",37,109],
        ["Rina","friend","beads",48,126], ["Sean","cousin","buttons",59,58],
        ["Jade","classmate","shells",70,75], ["Paul","neighbour","coins",81,92],
        ["Shania","brother","badges",27,109], ["Mark","sister","ribbons",38,126],
        ["Rhea","friend","stickers",49,58], ["Raj","cousin","marbles",60,75],
        ["Sasha","classmate","stamps",71,92], ["Dave","neighbour","cards",82,109],
        ["Kayla","brother","beads",28,126], ["Carl","sister","buttons",39,58],
        ["Mala","friend","shells",50,75], ["Ben","cousin","coins",61,92],
        ["Lina","classmate","badges",72,109], ["Leo","neighbour","ribbons",83,126],
        ["Kim","brother","stickers",29,58], ["Ian","sister","marbles",40,75],
        ["Tia","friend","stamps",51,92], ["Jay","cousin","cards",62,109],
        ["Keisha","classmate","beads",73,126], ["Kevin","neighbour","buttons",84,58],
        ["Pam","brother","shells",30,75], ["Dion","sister","coins",41,92],
        ["Alana","friend","badges",52,109], ["Neil","cousin","ribbons",63,126],
        ["Marian","classmate","stickers",74,58], ["Kev","neighbour","marbles",85,75],
        ["Nora","brother","stamps",31,92], ["Benny","sister","cards",42,109],
        ["Toya","friend","beads",53,126],
      ],
      render([name, rel, item, gave, left]) {
        const ans = gave + left;
        const fem = [
          'Carla','Sonia','Priya','Nadia','Tessa','Anika','Maya','Zara','Chloe','Meera',
          'Asha','Ria','Leah','Nina','Rina','Dana','Jade','Kira','Shania','Alicia',
          'Rhea','Elena','Sasha','Tara','Kayla','Sita','Mala','Lia','Lina','Ava',
          'Kim','Mia','Tia','Zoe','Keisha','Roseanna','Pam','Sharlene','Alana','Shana',
          'Marian','Tanya','Nora','Mina','Toya','Ana','Sara','Lisa','Kerry','Amy',
        ].includes(name);
        return {
          promptHtml: `<p class="q-text">${name} gave ${fem ? 'her' : 'his'} ${rel} ${gave} ${item}. ${fem ? 'She' : 'He'} has ${left} ${item} left. How many ${item} did ${name} have at FIRST?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${gave} + ${left} = <b>${ans}</b> ${item}.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number', unit: 'kg',
      syllabusObj: [82, 87],
      variants: [
        ["Brian","Sunil",45.37,36.5], ["Alicia","Kerry",42.84,35.6], ["Derrick","Toby",51.25,43.8],
        ["Shania","Leah",38.62,29.9], ["Gavin","omar",48.15,39.4], ["Rhea","Nina",44.73,37.8],
        ["Tariq","Sean",53.46,46.7], ["Chloe","Tara",41.28,34.5], ["Dante","Paul",49.64,41.9],
        ["Meera","Sita",46.52,38.7], ["Andre","Mark",52.19,44.6], ["Kayla","Jade",39.85,32.9],
        ["Vimal","Raj",47.33,39.8], ["Elena","Rina",43.41,36.6], ["Colin","Dave",54.27,45.8],
        ["Sasha","Dana",40.96,33.4], ["Carla","Zara",32.25,28.1], ["Aiden","Sunil",34.68,29.8],
        ["Tessa","Ria",37.11,31.5], ["Rohan","Omar",39.54,33.2], ["Chloe","Dana",41.97,34.9],
        ["Leah","Alicia",46.83,38.3], ["Jade","Tara",51.69,41.7], ["Andre","Carl",54.12,43.4],
        ["Rhea","Lia",56.55,45.1], ["Colin","Leo",58.98,46.8], ["Kayla","Mia",61.41,48.5],
        ["Luke","Jay",42.84,29.2], ["Lina","Roseanna",35.47,30.9], ["Tia","Shana",40.33,34.3],
        ["Pam","Mina",45.19,37.7], ["Joel","Ravi",47.62,39.4], ["Marian","Lisa",50.05,41.1],
        ["Marc","Kieran",52.48,42.8], ["Toya","Sonia",54.91,44.5], ["Chris","Kyle",57.34,46.2],
        ["Kerry","Anika",59.77,47.9], ["Priya","Meera",43.63,30.3], ["Maya","Nina",38.69,33.7],
        ["Brian","Sean",41.12,35.4], ["Asha","Kira",43.55,37.1], ["Gavin","Mark",45.98,38.8],
        ["Rina","Elena",48.41,40.5], ["Dante","Dave",50.84,42.2], ["Shania","Sita",53.27,43.9],
        ["Sasha","Ava",58.13,47.3], ["Mala","Zoe",41.99,29.7], ["Sam","Kevin",44.42,31.4],
        ["Kim","Sharlene",46.85,33.1], ["Roy","Neil",39.48,34.8], ["Keisha","Tanya",41.91,36.5],
        ["Ryan","Benny",44.34,38.2], ["Alana","Ana",46.77,39.9], ["Nora","Amy",51.63,43.3],
        ["Sara","Nadia",56.49,46.7], ["Akil","Jared",58.92,48.4], ["Carla","Zara",40.35,29.1],
        ["Aiden","Sunil",42.78,30.8], ["Tessa","Ria",45.21,32.5], ["Rohan","Omar",47.64,34.2],
        ["Chloe","Dana",40.27,35.9],
      ],
      render([n1, n2, w1, w2]) {
        const p2 = n2.charAt(0).toUpperCase() + n2.slice(1);
        const ans = Number((w1 - w2).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} weighs ${w1.toFixed(2)} kilograms and ${p2} weighs ${w2.toFixed(1)} kilograms. How many kilograms heavier is ${n1} than ${p2}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} kg</b> — ${w1.toFixed(2)} &minus; ${w2.toFixed(2)} = <b>${ans.toFixed(2)} kg</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [12, 43],
      variants: [
        [4,12], [5,14], [6,15], [3,11], [7,16], [8,19],
        [9,21], [5,18], [6,20], [4,17], [7,22], [8,25],
        [9,17], [10,24], [3,15], [6,13], [4,10], [5,27],
        [8,20], [12,30], [4,20], [7,13], [8,30], [11,23],
        [3,13], [7,23], [10,16], [11,33], [2,6], [3,23],
        [6,16], [10,26], [2,16], [5,9], [6,26], [9,19],
        [5,19], [8,12], [9,29], [12,22], [8,22], [11,15],
        [12,32], [4,22], [7,15], [11,25], [7,25], [10,18],
        [2,8], [3,25], [6,18], [10,28], [2,18], [5,11],
        [6,28], [5,21], [8,14], [9,31], [4,14], [8,24],
        [11,17],
      ],
      render([sq, sum]) {
        const ans = sum - sq;
        return {
          promptHtml: `<p class="q-text">&#9744; and &#9651; represent 2 numbers.<br>If &#9744; &times; &#9744; = ${sq * sq} and &#9744; + &#9651; = ${sum}, what is the value of &#9651;?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Since ${sq} &times; ${sq} = ${sq * sq}, &#9744; = ${sq}. Then &#9651; = ${sum} &minus; ${sq} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cents',
      syllabusObj: [14, 15],
      variants: [
        ["Amy",[25,10,25,5,25],100], ["Ben",[25,25,10,10,5],100], ["Lina",[25,25,25,10,10],100],
        ["Sam",[25,10,10,25,5],100], ["Ria",[25,25,10,5,10],100], ["Leo",[25,10,25,25,10],100],
        ["Tia",[10,25,10,25,5],100], ["Max",[25,25,25,5,10],100], ["Zoe",[25,10,25,10,25],100],
        ["Ian",[25,5,25,10,10],100], ["Ava",[50,25,5,5,5],100], ["Roy",[50,25,10,5,5],100],
        ["Kim",[25,25,5,10,10],100], ["Jay",[50,10,5,5,5],100], ["Mia",[25,10,10,5,25],100],
        ["Eli",[50,10,10,10,10],100], ["Carla",[25,25,25,10,5],95], ["Sonia",[25,25,25,10,5],100],
        ["Priya",[25,25,25,10,5],115], ["Nadia",[25,25,25,10,5],140], ["Tessa",[25,25,10,10,25],100],
        ["Anika",[25,25,10,10,25],105], ["Maya",[25,25,10,10,25],120], ["Zara",[25,25,10,10,25],145],
        ["Chloe",[50,25,10,10,25],125], ["Meera",[50,25,10,10,25],130], ["Asha",[50,25,10,10,25],145],
        ["Ria",[50,25,10,10,25],170], ["Leah",[50,25,25,10,5],120], ["Nina",[50,25,25,10,5],125],
        ["Rina",[50,25,25,10,5],140], ["Dana",[50,25,25,10,5],165], ["Jade",[50,50,10,10,5],130],
        ["Kira",[50,50,10,10,5],135], ["Shania",[50,50,10,10,5],150], ["Alicia",[50,50,10,10,5],175],
        ["Rhea",[25,10,10,10,10],75], ["Elena",[25,10,10,10,10],90], ["Sasha",[25,10,10,10,10],115],
        ["Tara",[25,25,5,5,5],75], ["Kayla",[25,25,5,5,5],90], ["Devon",[25,25,5,5,5],115],
        ["Marcus",[50,10,10,5,5],85], ["Aiden",[50,10,10,5,5],90], ["Kyle",[50,10,10,5,5],105],
        ["Liam",[50,10,10,5,5],130], ["Jared",[50,25,10,5,25],120], ["Rohan",[50,25,10,5,25],125],
        ["Noah",[50,25,10,5,25],140], ["Brian",[50,25,10,5,25],165], ["Sunil",[50,50,25,10,5],145],
        ["Derrick",[50,50,25,10,5],150], ["Toby",[50,50,25,10,5],165], ["Gavin",[50,50,25,10,5],190],
        ["Omar",[25,25,25,25,10],115], ["Tariq",[25,25,25,25,10],120], ["Sean",[25,25,25,25,10],135],
        ["Dante",[25,25,25,25,10],160], ["Paul",[25,25,25,5,5],90], ["Andre",[25,25,25,5,5],95],
        ["Mark",[25,25,25,5,5],110],
      ],
      render([name, coins, totalCents]) {
        const sum = coins.reduce((a, b) => a + b, 0);
        const ans = totalCents - sum;
        const pos = [[55,34],[145,34],[235,34],[95,88],[195,88],[145,138]];
        const rad = (c) => (c >= 50 ? 27 : c === 25 ? 25 : c === 10 ? 21 : 23);
        const items = [coins[0], coins[1], coins[2], coins[3], null, coins[4]];
        const svgCoins = items.map((c, i) => {
          const [cx, cy] = pos[i];
          const r = c === null ? 22 : rad(c);
          return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.3"/>` +
            (c === null ? '' : `<text x="${cx}" y="${cy - 1}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${c}</text><text x="${cx}" y="${cy + 11}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">cents</text>`);
        }).join('');
        return {
          promptHtml: `<p class="q-text">${name} has the coins shown in the diagram below.</p>`,
          diagramHtml: `<svg viewBox="0 0 290 174" width="275" height="165" aria-label="Coins box">
            <rect x="6" y="4" width="278" height="166" rx="16" fill="#fff" stroke="#111" stroke-width="1.4"/>
            ${svgCoins}
          </svg>
          <p class="q-text" style="margin-top:6px;">The total value of all the coins is $${(totalCents / 100).toFixed(2)}. What is the value of the unmarked coin?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cents</b> — Known coins = ${coins.join(' + ')} = ${sum} cents. Unmarked coin = ${totalCents} &minus; ${sum} = <b>${ans} cents</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134],
      variants: [
        [2,1,4], [3,1,2], [1,3,4], [4,1,5], [2,3,4], [5,1,2],
        [3,2,5], [1,1,4], [4,3,4], [2,1,2], [3,3,5], [5,1,4],
        [1,4,5], [6,1,2], [2,3,8], [3,5,8], [4,3,5], [9,5,8],
        [6,3,10], [3,11,20], [7,17,20], [5,1,5], [7,4,5], [7,1,10],
        [4,9,20], [8,2,5], [1,7,10], [1,1,20], [5,7,20], [9,13,20],
        [1,1,8], [5,7,8], [3,19,20], [8,3,4], [1,3,5], [6,5,8],
        [3,3,10], [7,9,10], [7,3,20], [4,17,20], [9,1,4], [2,1,5],
        [4,4,5], [7,3,8], [4,1,10], [8,7,10], [8,1,20], [1,9,20],
        [5,2,5], [8,1,8], [2,7,20], [6,13,20], [8,3,5], [2,7,8],
        [7,11,20], [5,3,4], [9,1,5], [4,9,10], [4,3,20], [8,9,20],
        [1,17,20],
      ],
      render([w, fn, fd], S) {
        const ans = Math.round((w + fn / fd) * 1000);
        return {
          promptHtml: `<p class="q-text">${S.mixed(w, fn, fd)} kilometres = _________ metres</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} metres</b> — 1 km = 1000 m. ${w} km = ${w * 1000} m and ${S.frac(fn, fd)} km = ${Math.round((fn / fd) * 1000)} m; total = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [89, 96],
      variants: [
        ["television",3000,15], ["refrigerator",4000,15], ["sofa",2400,15],
        ["laptop",3600,15], ["stove",2800,15], ["washer",3200,15],
        ["television",2000,15], ["bicycle",1600,15], ["tablet",1800,15],
        ["bed",2600,15], ["stereo",1200,15], ["television",5000,12],
        ["laptop",4500,12], ["refrigerator",3500,12], ["oven",2500,12],
        ["microwave",800,15], ["television",600,10], ["refrigerator",900,10],
        ["sofa",1000,10], ["laptop",1400,10], ["stove",1500,10],
        ["washer",1700,10], ["bicycle",2100,10], ["tablet",2200,10],
        ["bed",2300,10], ["stereo",2700,10], ["oven",2900,10],
        ["microwave",3100,10], ["desk",3400,10], ["printer",3800,10],
        ["freezer",4200,10], ["blender",4400,10], ["wardrobe",4600,10],
        ["camera",4800,10], ["speaker",5200,10], ["mattress",5400,10],
        ["projector",5500,10], ["monitor",5600,10], ["dryer",6000,10],
        ["vacuum",6200,10], ["television",6400,10], ["refrigerator",6500,10],
        ["sofa",6800,10], ["laptop",7000,10], ["stove",7200,10],
        ["washer",7500,10], ["bicycle",8000,10], ["tablet",8400,10],
        ["bed",8500,10], ["stereo",9000,10], ["oven",600,12],
        ["microwave",900,12], ["desk",1000,12], ["printer",1400,12],
        ["freezer",1500,12], ["blender",1700,12], ["wardrobe",2100,12],
        ["camera",2200,12], ["speaker",2300,12], ["mattress",2700,12],
        ["projector",2900,12],
      ],
      render([item, price, vat]) {
        const ans = Number(((price * vat) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The ${item} below costs $${price.toFixed(2)}. If VAT is charged at ${vat}% of the cost, how much money will the customer pay in VAT?</p>`,
          diagramHtml: `<svg viewBox="0 0 320 120" width="300" height="112" aria-label="${item} price tag">
            <rect x="20" y="14" width="166" height="84" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <rect x="34" y="24" width="138" height="60" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="103" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700">$${price.toFixed(2)}</text>
            <polygon points="48,98 158,98 166,112 40,112" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <path d="M186,18 Q200,14 210,24" fill="none" stroke="#111" stroke-width="1.2"/>
            <rect x="210" y="18" width="82" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="251" y="38" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">VAT ${vat}%</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — ${vat}% of $${price.toFixed(2)} = (${vat}/100) &times; ${price} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [[[0,2],[1,1]],[[0,0,"bl"],[0,1,"br"],[2,0,"bl"],[2,2,"tr"]],[[1,0,"/"]]],
        [[[0,0],[1,1],[2,2]],[[0,2,"bl"],[2,0,"tr"]],[]],
        [[[0,1],[1,0],[1,2]],[[0,0,"br"],[2,1,"tl"]],[]],
        [[[0,0],[0,2],[2,0],[2,2]],[[1,1,"bl"],[1,1,"tr"]],[]],
        [[[1,0],[1,1],[1,2]],[[0,0,"br"],[0,2,"bl"],[2,0,"tr"],[2,2,"tl"]],[]],
        [[[0,1],[1,1],[2,1]],[[0,0,"br"],[2,2,"tl"]],[]],
        [[[0,0],[1,1]],[[0,1,"bl"],[1,0,"tr"],[1,2,"bl"],[2,1,"tr"],[2,2,"tl"]],[]],
        [[[0,2],[1,0],[2,1]],[[0,0,"bl"],[1,2,"tr"],[2,0,"br"]],[]],
        [[[0,0],[0,1],[2,2]],[[1,0,"br"],[1,1,"tl"],[1,2,"bl"],[2,0,"tr"]],[]],
        [[[1,1],[2,0],[2,2]],[[0,0,"br"],[0,1,"bl"],[0,2,"tr"],[1,0,"tl"]],[]],
        [[[0,0],[1,2],[2,0]],[[0,1,"br"],[1,1,"bl"],[2,1,"tl"],[2,2,"tr"]],[]],
        [[[0,2],[1,1],[2,0]],[[0,0,"br"],[0,1,"tl"],[1,2,"bl"],[2,2,"tl"]],[]],
        [[[0,1],[1,1],[1,2],[2,0]],[[0,0,"bl"],[2,2,"tr"]],[]],
        [[[0,0],[0,2],[1,1]],[[1,0,"br"],[1,2,"tl"],[2,1,"bl"]],[]],
        [[[1,0],[2,1],[2,2]],[[0,0,"br"],[0,2,"bl"],[1,1,"tr"]],[]],
        [[[0,0],[1,1],[2,1],[2,2]],[[0,2,"bl"],[1,0,"tr"],[1,2,"br"]],[]],
        [[[0,2],[1,2]],[[0,0,"tr"],[0,1,"bl"],[1,1,"tl"],[2,1,"br"],[2,2,"tr"]],[]],
        [[[2,0],[2,1],[2,2]],[[0,2,"br"],[1,0,"tr"],[1,1,"bl"],[1,2,"tl"]],[]],
        [[[0,0],[0,1],[1,2],[2,0]],[[0,2,"tl"],[2,1,"br"],[2,2,"tr"]],[]],
        [[[1,1]],[[0,2,"bl"],[2,1,"tl"]],[]],
        [[[1,1],[2,1]],[[0,0,"tr"],[0,1,"bl"],[1,0,"tl"],[2,0,"br"],[2,2,"tr"]],[]],
        [[[0,0],[0,1],[2,1],[2,2]],[[0,2,"tl"],[1,0,"br"],[1,1,"tr"]],[]],
        [[[2,1]],[[0,2,"bl"],[1,2,"tl"]],[]],
        [[[0,1],[1,1]],[[0,0,"tr"],[1,0,"bl"],[1,2,"tl"],[2,0,"br"],[2,2,"tr"]],[]],
        [[[1,1],[1,2],[2,0]],[[0,1,"br"],[0,2,"tr"],[1,0,"bl"],[2,2,"tl"]],[]],
        [[[0,0],[0,1],[0,2],[1,0]],[[1,1,"tl"],[1,2,"br"],[2,0,"tr"]],[]],
        [[[0,2]],[[1,2,"bl"],[2,2,"tl"]],[]],
        [[[0,1],[2,0]],[[0,0,"tr"],[1,0,"bl"],[1,2,"tl"],[2,1,"br"],[2,2,"tr"]],[]],
        [[[1,0],[1,1],[2,2]],[[0,1,"br"],[0,2,"tr"],[2,0,"bl"],[2,1,"tl"]],[]],
        [[[2,0]],[[0,0,"bl"],[1,0,"tl"]],[]],
        [[[0,1],[1,0]],[[0,0,"tr"],[0,2,"bl"],[1,1,"tl"],[1,2,"br"],[2,1,"tr"]],[]],
        [[[1,0],[2,1],[2,2]],[[0,1,"br"],[0,2,"tr"],[1,2,"bl"],[2,0,"tl"]],[]],
        [[[1,0]],[[0,0,"bl"],[2,1,"tl"]],[]],
        [[[0,2],[1,0],[2,1]],[[0,0,"br"],[0,1,"tr"],[1,2,"bl"],[2,0,"tl"]],[]],
        [[[2,2]],[[0,0,"bl"],[1,1,"tl"]],[]],
        [[[2,0],[2,2]],[[0,0,"tr"],[0,2,"bl"],[1,1,"tl"],[1,2,"br"],[2,1,"tr"]],[]],
        [[[0,2],[1,2],[2,0]],[[0,0,"br"],[0,1,"tr"],[1,1,"bl"],[2,2,"tl"]],[]],
        [[[1,2],[2,0],[2,1],[2,2]],[[0,2,"tl"],[1,0,"br"],[1,1,"tr"]],[]],
        [[[1,1]],[[0,0,"bl"],[1,2,"tl"]],[]],
        [[[0,2],[1,2],[2,2]],[[0,0,"br"],[0,1,"tr"],[1,1,"bl"],[2,1,"tl"]],[]],
        [[[1,2]],[[0,0,"bl"],[2,0,"tl"]],[]],
        [[[0,2],[1,1]],[[0,0,"tr"],[1,0,"bl"],[1,2,"tl"],[2,1,"br"],[2,2,"tr"]],[]],
        [[[0,1],[1,1],[2,1]],[[0,0,"br"],[1,0,"tr"],[2,0,"bl"],[2,2,"tl"]],[]],
        [[[2,1]],[[0,0,"bl"],[2,2,"tl"]],[]],
        [[[0,2],[2,1]],[[0,0,"tr"],[1,0,"bl"],[1,2,"tl"],[2,0,"br"],[2,2,"tr"]],[]],
        [[[0,1],[1,1],[2,0]],[[0,0,"br"],[1,0,"tr"],[1,2,"bl"],[2,2,"tl"]],[]],
        [[[1,0],[1,1],[1,2],[2,0]],[[0,1,"tl"],[0,2,"br"],[2,2,"tr"]],[]],
        [[[0,0]],[[0,1,"bl"],[0,2,"tl"]],[]],
        [[[0,2],[1,2]],[[0,0,"tr"],[0,1,"bl"],[1,0,"tl"],[2,0,"br"],[2,2,"tr"]],[]],
        [[[0,1],[2,0],[2,2]],[[0,0,"br"],[1,0,"tr"],[1,2,"bl"],[2,1,"tl"]],[]],
        [[[0,2],[1,0],[1,1],[2,2]],[[0,1,"tl"],[2,0,"br"],[2,1,"tr"]],[]],
        [[[1,0],[2,0]],[[0,0,"tr"],[0,1,"bl"],[1,1,"tl"],[2,1,"br"],[2,2,"tr"]],[]],
        [[[0,1],[1,0],[1,2]],[[0,0,"br"],[0,2,"tr"],[1,1,"bl"],[2,1,"tl"]],[]],
        [[[0,2],[1,0],[2,1],[2,2]],[[0,1,"tl"],[1,2,"br"],[2,0,"tr"]],[]],
        [[[1,0],[2,1]],[[0,0,"tr"],[0,1,"bl"],[1,1,"tl"],[1,2,"br"],[2,2,"tr"]],[]],
        [[[0,2],[1,0],[2,0],[2,1]],[[0,0,"tl"],[0,1,"br"],[1,2,"tr"]],[]],
        [[[1,1],[2,2]],[[0,0,"tr"],[0,1,"bl"],[0,2,"tl"],[1,2,"br"],[2,0,"tr"]],[]],
        [[[1,1],[2,0],[2,2]],[[0,0,"br"],[0,2,"tr"],[1,2,"bl"],[2,1,"tl"]],[]],
        [[[0,1],[0,2],[1,2],[2,0]],[[0,0,"tl"],[1,1,"br"],[2,2,"tr"]],[]],
        [[[2,2]],[[2,0,"bl"],[2,1,"tl"]],[]],
        [[[0,0],[1,1]],[[0,1,"tr"],[0,2,"bl"],[1,2,"tl"],[2,0,"br"],[2,1,"tr"]],[]],
      ],
      render([fulls, halves, decors]) {
        const s = 44, ox = 12, oy = 12;
        const pid = `hatch12_${fulls.length}_${halves.length}`;
        let shapes = '';
        fulls.forEach(([r, c]) => {
          shapes += `<rect x="${ox + c * s}" y="${oy + r * s}" width="${s}" height="${s}" fill="url(#${pid})" stroke="#111" stroke-width="1.2"/>`;
        });
        halves.forEach(([r, c, corner]) => {
          const x = ox + c * s, y = oy + r * s;
          let pts = '';
          if (corner === 'bl') pts = `${x},${y} ${x},${y + s} ${x + s},${y + s}`;
          if (corner === 'tr') pts = `${x},${y} ${x + s},${y} ${x + s},${y + s}`;
          if (corner === 'br') pts = `${x + s},${y} ${x + s},${y + s} ${x},${y + s}`;
          if (corner === 'tl') pts = `${x},${y} ${x + s},${y} ${x},${y + s}`;
          shapes += `<polygon points="${pts}" fill="url(#${pid})" stroke="#111" stroke-width="1.2"/>`;
        });
        decors.forEach(([r, c, dir]) => {
          const x = ox + c * s, y = oy + r * s;
          shapes += dir === '/'
            ? `<line x1="${x}" y1="${y + s}" x2="${x + s}" y2="${y}" stroke="#111" stroke-width="1.2"/>`
            : `<line x1="${x}" y1="${y}" x2="${x + s}" y2="${y + s}" stroke="#111" stroke-width="1.2"/>`;
        });
        let grid = '';
        for (let i = 0; i <= 3; i++) {
          grid += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy + 3 * s}" stroke="#111" stroke-width="1.5"/>`;
          grid += `<line x1="${ox}" y1="${oy + i * s}" x2="${ox + 3 * s}" y2="${oy + i * s}" stroke="#111" stroke-width="1.5"/>`;
        }
        const ans = Number((fulls.length + halves.length * 0.5).toFixed(1));
        return {
          promptHtml: `<p class="q-text">In the figure below EACH square represents 1 cm&sup2;.</p>`,
          diagramHtml: `<svg viewBox="0 0 156 178" width="152" height="174" aria-label="Shaded 3 by 3 grid">
            <defs><pattern id="${pid}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1.6"/></pattern></defs>
            <rect x="${ox}" y="${oy}" width="${3 * s}" height="${3 * s}" fill="#fff" stroke="#111" stroke-width="1.8"/>
            ${shapes}${grid}
            <text x="78" y="166" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Figure 1</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">The area of the shaded region is</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — ${fulls.length} whole square(s) (${fulls.length} cm&sup2;) + ${halves.length} half-square triangles (${(halves.length * 0.5).toFixed(1)} cm&sup2;) = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133, 137],
      variants: [
        [6,6,12,"Eraser"], [4,4,9.1,"Eraser"], [5,5,11.8,"Eraser"],
        [3,3,7.9,"Pencil"], [2,2,9.2,"Chalk"], [6,6.1,10.9,"Eraser"],
        [5,5.2,13,"Crayon"], [4,4,11.1,"Eraser"], [7,7,12.9,"Eraser"],
        [3,3.1,10,"Marker"], [6,6,10.2,"Eraser"], [5,5,9.8,"Chalk"],
        [2,2.1,7,"Eraser"], [4,4.2,12,"Crayon"], [3,3,11.1,"Pencil"],
        [6,6,13.9,"Ruler clip"], [1,1,4,"Eraser"], [1,1.1,5,"Pencil"],
        [1,1.2,6.3,"Chalk"], [1,2,7.8,"Crayon"], [1,1.5,8.7,"Marker"],
        [2,2,5,"Clip"], [2,2.1,6,"Stick"], [2,2.2,7.3,"Ribbon"],
        [2,3,8.8,"Brush"], [2,2.5,9.7,"Pin"], [3,3,6,"Bar"],
        [3,3.1,7,"Nail"], [3,3.2,8.3,"Eraser"], [3,4,9.8,"Pencil"],
        [3,3.5,10.7,"Chalk"], [4,4,7,"Crayon"], [4,4.1,8,"Marker"],
        [4,4.2,9.3,"Clip"], [4,5,10.8,"Stick"], [4,4.5,11.7,"Ribbon"],
        [5,5,8,"Brush"], [5,5.1,9,"Pin"], [5,5.2,10.3,"Bar"],
        [5,6,11.8,"Nail"], [5,5.5,12.7,"Eraser"], [6,6,9,"Pencil"],
        [6,6.1,10,"Chalk"], [6,6.2,11.3,"Crayon"], [6,7,12.8,"Marker"],
        [6,6.5,13.7,"Clip"], [7,7,10,"Stick"], [7,7.1,11,"Ribbon"],
        [7,7.2,12.3,"Brush"], [7,8,13.8,"Pin"], [7,7.5,14.7,"Bar"],
        [8,8,11,"Nail"], [8,8.1,12,"Eraser"], [8,8.2,13.3,"Pencil"],
        [8,9,14.8,"Chalk"], [8,8.5,15.7,"Crayon"], [9,9,12,"Marker"],
        [9,9.1,13,"Clip"], [9,9.2,14.3,"Stick"], [9,10,15.8,"Ribbon"],
        [9,9.5,16.7,"Brush"],
      ],
      render([startCm, objS, objE, label]) {
        const ans = Math.round(objE - objS);
        const pxPerCm = 30, ox = 24;
        let ticks = '', labels = '';
        for (let i = 0; i <= 16; i++) {
          const x = ox + i * (pxPerCm / 2);
          const isCm = i % 2 === 0;
          ticks += `<line x1="${x}" y1="54" x2="${x}" y2="${isCm ? 64 : 60}" stroke="#111" stroke-width="${isCm ? 1.3 : 1}"/>`;
          if (isCm) labels += `<text x="${x}" y="77" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${startCm + i / 2}</text>`;
        }
        const ex1 = ox + (objS - startCm) * pxPerCm;
        const ex2 = ox + (objE - startCm) * pxPerCm;
        return {
          promptHtml: `<p class="q-text">What is the length of the ${label.toLowerCase()} to the NEAREST cm?</p>`,
          diagramHtml: `<svg viewBox="0 0 300 106" width="290" height="102" aria-label="Centimetre rule with ${label}">
            <rect x="${ex1.toFixed(1)}" y="14" width="${(ex2 - ex1).toFixed(1)}" height="34" rx="7" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/>
            <text x="${((ex1 + ex2) / 2).toFixed(1)}" y="36" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${label}</text>
            <path d="M12,54 L286,54 L286,84 L12,84 L17,76 L11,69 L17,62 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            ${ticks}${labels}
            <text x="150" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Centimetre rule</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — From ${objS.toFixed(1)} cm to ${objE.toFixed(1)} cm is ${(objE - objS).toFixed(1)} cm, which rounds to <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [171, 177],
      variants: [
        ["Tim",7,10,"a.m.",1,20], ["Sara",7,15,"a.m.",1,25], ["Devon",6,45,"a.m.",1,30],
        ["Mina",7,20,"a.m.",1,35], ["Carl",7,35,"a.m.",1,15], ["Nia",6,50,"a.m.",1,40],
        ["Raj",7,25,"a.m.",1,45], ["Toya",8,10,"a.m.",1,35], ["Liam",7,40,"a.m.",1,25],
        ["Ana",6,30,"a.m.",1,50], ["Luke",7,5,"a.m.",1,35], ["Zara",7,50,"a.m.",1,20],
        ["Omar",6,55,"a.m.",1,30], ["Jade",7,15,"a.m.",1,55], ["Sean",8,5,"a.m.",1,40],
        ["Kira",7,30,"a.m.",1,45], ["Devon",6,0,"a.m.",2,5], ["Marcus",7,35,"a.m.",1,30],
        ["Aiden",8,10,"a.m.",1,55], ["Liam",6,20,"a.m.",1,10], ["Jared",7,55,"a.m.",1,35],
        ["Rohan",8,30,"a.m.",2,5], ["Noah",9,5,"a.m.",1,30], ["Brian",6,40,"a.m.",1,15],
        ["Sunil",7,15,"a.m.",2,40], ["Derrick",8,50,"a.m.",1,10], ["Toby",9,25,"a.m.",1,35],
        ["Gavin",6,0,"a.m.",2,20], ["Omar",7,35,"a.m.",1,45], ["Tariq",8,10,"a.m.",1,15],
        ["Dante",6,20,"a.m.",1,25], ["Paul",7,55,"a.m.",1,50], ["Andre",8,30,"a.m.",2,20],
        ["Mark",9,5,"a.m.",1,45], ["Vimal",6,40,"a.m.",1,30], ["Raj",7,15,"a.m.",2,55],
        ["Colin",8,50,"a.m.",1,25], ["Dave",9,25,"a.m.",1,50], ["Tim",6,0,"a.m.",2,35],
        ["Carla",7,35,"a.m.",1,5], ["Sonia",8,10,"a.m.",1,30], ["Nadia",6,20,"a.m.",1,40],
        ["Tessa",7,55,"a.m.",1,10], ["Anika",8,30,"a.m.",2,35], ["Maya",9,5,"a.m.",1,5],
        ["Zara",6,40,"a.m.",1,45], ["Chloe",7,15,"a.m.",2,15], ["Meera",8,50,"a.m.",1,40],
        ["Asha",9,25,"a.m.",1,10], ["Ria",6,0,"a.m.",2,50], ["Leah",7,35,"a.m.",1,20],
        ["Nina",8,10,"a.m.",1,45], ["Dana",6,20,"a.m.",1,55], ["Jade",7,55,"a.m.",1,25],
        ["Kira",8,30,"a.m.",2,50], ["Shania",9,5,"a.m.",1,20], ["Alicia",6,40,"a.m.",1,5],
        ["Rhea",7,15,"a.m.",2,30], ["Elena",8,50,"a.m.",1,55], ["Sasha",9,25,"a.m.",1,25],
        ["Tara",6,0,"a.m.",2,10],
      ],
      render([name, sh, sm, ap, dh, dm]) {
        const tot = sh * 60 + sm + dh * 60 + dm;
        const eh = Math.floor(tot / 60);
        const em = tot % 60;
        const pad = (x) => String(x).padStart(2, '0');
        const tCore = `${eh}:${pad(em)}`;
        const apNoDot = ap.replace(/\./g, '');
        const isMale = [
          'Tim','Devon','Carl','Raj','Liam','Luke','Omar','Sean','Marcus','Aiden','Kyle',
          'Jared','Rohan','Noah','Brian','Sunil','Derrick','Toby','Gavin','Tariq','Dante',
          'Paul','Andre','Mark','Vimal','Colin','Dave','Ben','Sam','Leo','Max','Ian',
          'Roy','Jay','Eli','Kevin','Ryan','Dion','Joel','Neil','Vino','Kev','Marc',
          'Benny','Kevon','Ravi','Chris','Andrew','Akil','Kieran',
        ].includes(name);
        const hrWord = dh === 1 ? 'hour' : 'hours';
        return {
          promptHtml: `<p class="q-text">${name} left for school at ${sh}:${pad(sm)} ${ap} The journey took ${dh} ${hrWord} and ${dm} minutes. At what time did ${isMale ? 'he' : 'she'} arrive at school?</p>`,
          diagramHtml: '',
          answer: [`${tCore} ${ap}`, `${tCore} ${apNoDot}`, `${tCore}${apNoDot}`, `${tCore}${ap}`, tCore],
          solutionHtml: `<b>Answer: ${tCore} ${ap}</b> — ${sh}:${pad(sm)} + ${dh} hr ${dm} min = <b>${tCore} ${ap}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text', unit: 'm',
      syllabusObj: [131, 137],
      variants: [
        [1.8,3], [1.6,3], [1.5,4],
        [1.7,3], [2,3], [1.8,4],
        [1.5,3], [1.6,4], [1.9,3],
        [1.4,4], [1.7,4], [2,4],
        [1.8,2.5], [1.6,3.5], [1.4,3],
        [1.5,5], [1.6,5], [1.9,4,"palm tree"],
        [1.9,4,"lamp post"], [1.7,3,"flagpole"], [1.8,4.5],
        [1.7,3,"palm tree"], [1.7,3,"lamp post"], [1.5,2,"flagpole"],
        [1.5,2,"palm tree"], [1.5,2,"lamp post"], [1.6,2],
        [2,2.5], [1.6,5,"flagpole"], [1.6,5,"palm tree"],
        [1.6,5,"lamp post"], [1.8,4.5,"flagpole"], [1.8,4.5,"palm tree"],
        [1.8,4.5,"lamp post"], [1.6,3.5,"flagpole"], [2,4,"flagpole"],
        [1.7,5], [1.6,3.5,"palm tree"], [2,4,"palm tree"],
        [1.6,3.5,"lamp post"], [2,4,"lamp post"], [1.8,3,"flagpole"],
        [1.8,3,"palm tree"], [1.8,3,"lamp post"], [1.6,2,"flagpole"],
        [2,2.5,"flagpole"], [1.6,2,"palm tree"], [2,2.5,"palm tree"],
        [1.6,2,"lamp post"], [2,2.5,"lamp post"], [1.7,2],
        [1.7,5,"flagpole"], [1.7,5,"palm tree"], [1.7,5,"lamp post"],
        [1.5,4,"flagpole"], [1.5,4,"palm tree"], [1.5,4,"lamp post"],
        [1.8,5], [1.9,3,"flagpole"], [2,4.5],
        [1.9,3,"palm tree"],
      ],
      render([manH, mult, obj = 'tree']) {
        const exact = Number((manH * mult).toFixed(1));
        const manPx = 42;
        const treePx = Math.round(manPx * mult);
        const baseY = treePx + 26;
        const svgH = baseY + 14;
        const crownR = Math.round(treePx * 0.24);
        const trunkTop = baseY - treePx + crownR * 1.4;
        const acc = new Set([exact.toFixed(1), String(exact), String(Math.round(exact))]);
        for (let d = -4; d <= 4; d++) acc.add((exact + d * 0.1).toFixed(1));
        let objSvg = '';
        if (obj === 'tree') {
          objSvg = `<path d="M68,${baseY} Q72,${(baseY + trunkTop) / 2} 72,${trunkTop} L80,${trunkTop} Q80,${(baseY + trunkTop) / 2} 86,${baseY} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="76" cy="${(baseY - treePx + crownR).toFixed(1)}" r="${crownR}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="${(76 - crownR * 0.65).toFixed(1)}" cy="${(baseY - treePx + crownR * 1.25).toFixed(1)}" r="${(crownR * 0.68).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <circle cx="${(76 + crownR * 0.65).toFixed(1)}" cy="${(baseY - treePx + crownR * 1.25).toFixed(1)}" r="${(crownR * 0.68).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        } else if (obj === 'palm tree') {
          const topY = baseY - treePx + 14;
          objSvg = `<path d="M72,${baseY} Q68,${(baseY + topY) / 2} 75,${topY} L81,${topY} Q75,${(baseY + topY) / 2} 80,${baseY} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M78,${topY} Q52,${topY - 14} 38,${topY + 4}" fill="none" stroke="#111" stroke-width="1.5"/>
            <path d="M78,${topY} Q104,${topY - 14} 118,${topY + 4}" fill="none" stroke="#111" stroke-width="1.5"/>
            <path d="M78,${topY} Q58,${topY - 20} 48,${topY - 10}" fill="none" stroke="#111" stroke-width="1.4"/>
            <path d="M78,${topY} Q98,${topY - 20} 108,${topY - 10}" fill="none" stroke="#111" stroke-width="1.4"/>
            <path d="M78,${topY} Q54,${topY + 2} 44,${topY + 18}" fill="none" stroke="#111" stroke-width="1.3"/>
            <path d="M78,${topY} Q102,${topY + 2} 112,${topY + 18}" fill="none" stroke="#111" stroke-width="1.3"/>`;
        } else if (obj === 'lamp post') {
          const topY = baseY - treePx;
          objSvg = `<rect x="73" y="${topY + 6}" width="6" height="${treePx - 6}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="66" y="${baseY - 8}" width="20" height="8" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
            <path d="M76,${topY + 6} Q76,${topY} 96,${topY + 4}" fill="none" stroke="#111" stroke-width="1.6"/>
            <polygon points="90,${topY + 4} 104,${topY + 4} 101,${topY + 14} 93,${topY + 14}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        } else {
          const topY = baseY - treePx;
          objSvg = `<rect x="74" y="${topY + 4}" width="4" height="${treePx - 4}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="76" cy="${topY + 3}" r="3.2" fill="#111"/>
            <polygon points="78,${topY + 8} 108,${topY + 15} 78,${topY + 24}" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows a man standing next to a ${obj}.</p>`,
          diagramHtml: `<svg viewBox="0 0 220 ${svgH}" width="210" height="${Math.min(220, svgH)}" aria-label="Man standing next to a ${obj}">
            <line x1="24" y1="${baseY}" x2="188" y2="${baseY}" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            ${objSvg}
            <!-- Man -->
            <circle cx="122" cy="${baseY - manPx + 6}" r="5.5" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="116" y="${baseY - manPx + 12}" width="12" height="16" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="116" y1="${baseY - manPx + 14}" x2="111" y2="${baseY - manPx + 26}" stroke="#111" stroke-width="1.3"/>
            <line x1="128" y1="${baseY - manPx + 14}" x2="133" y2="${baseY - manPx + 26}" stroke="#111" stroke-width="1.3"/>
            <line x1="119" y1="${baseY - manPx + 28}" x2="117" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
            <line x1="125" y1="${baseY - manPx + 28}" x2="127" y2="${baseY}" stroke="#111" stroke-width="1.4"/>
            <!-- Height bracket -->
            <line x1="138" y1="${baseY - manPx}" x2="162" y2="${baseY - manPx}" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="150" y1="${baseY - manPx}" x2="150" y2="${baseY}" stroke="#111" stroke-width="1.2"/>
            <text x="158" y="${baseY - manPx / 2 + 5}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${manH.toFixed(1)} m</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">The height of the man is ${manH.toFixed(1)} m. Estimate the height of the ${obj} in metres.</p>`,
          answer: [...acc],
          solutionHtml: `<b>Answer: ${exact.toFixed(1)} m</b> (accept about ${Math.max(1, exact - 0.4).toFixed(1)} m to ${(exact + 0.4).toFixed(1)} m) — The ${obj} is approximately ${mult} times as tall as the man: ${mult} &times; ${manH.toFixed(1)} m = <b>${exact.toFixed(1)} m</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100, 101],
      variants: [
        ["cube_t","cube",["cube"]],
        ["cube_cross","cube",["cube"]],
        ["cube_z","cube",["cube"]],
        ["cuboid_1","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["cuboid_2","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["sq_pyr_star","square-based pyramid",["square-based pyramid","square based pyramid","square pyramid","pyramid"]],
        ["sq_pyr_side","square-based pyramid",["square-based pyramid","square based pyramid","square pyramid","pyramid"]],
        ["tri_prism_1","triangular prism",["triangular prism","prism"]],
        ["tri_prism_2","triangular prism",["triangular prism","prism"]],
        ["tri_pyr","triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron","pyramid"]],
        ["cylinder_1","cylinder",["cylinder"]],
        ["cylinder_2","cylinder",["cylinder"]],
        ["cone_1","cone",["cone"]],
        ["cone_2","cone",["cone"]],
        ["cube_l","cube",["cube"]],
        ["cuboid_3","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["cube_n6","cube",["cube"]],
        ["cube_n7","cube",["cube"]],
        ["cube_n8","cube",["cube"]],
        ["cube_n9","cube",["cube"]],
        ["cube_n10","cube",["cube"]],
        ["cube_n11","cube",["cube"]],
        ["cube_n12","cube",["cube"]],
        ["cuboid_4","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["cuboid_5","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["cuboid_6","cuboid",["cuboid","rectangular prism","rectangular solid"]],
        ["tri_prism_3","triangular prism",["triangular prism","prism"]],
        ["tri_prism_4","triangular prism",["triangular prism","prism"]],
        ["tri_prism_5","triangular prism",["triangular prism","prism"]],
        ["sq_pyr_3","square-based pyramid",["square-based pyramid","square based pyramid","square pyramid","pyramid"]],
        ["sq_pyr_4","square-based pyramid",["square-based pyramid","square based pyramid","square pyramid","pyramid"]],
        ["rect_pyr_1","rectangular-based pyramid",["rectangular-based pyramid","rectangular based pyramid","rectangular pyramid","pyramid"]],
        ["rect_pyr_2","rectangular-based pyramid",["rectangular-based pyramid","rectangular based pyramid","rectangular pyramid","pyramid"]],
        ["tri_pyr_2","triangular-based pyramid",["triangular-based pyramid","triangular based pyramid","triangular pyramid","tetrahedron","pyramid"]],
        ["pent_pyr_1","pentagonal-based pyramid",["pentagonal-based pyramid","pentagonal based pyramid","pentagonal pyramid","pyramid"]],
        ["pent_pyr_2","pentagonal-based pyramid",["pentagonal-based pyramid","pentagonal based pyramid","pentagonal pyramid","pyramid"]],
        ["hex_pyr_1","hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal based pyramid","hexagonal pyramid","pyramid"]],
        ["hex_pyr_2","hexagonal-based pyramid",["hexagonal-based pyramid","hexagonal based pyramid","hexagonal pyramid","pyramid"]],
        ["pent_prism_1","pentagonal prism",["pentagonal prism","prism"]],
        ["pent_prism_2","pentagonal prism",["pentagonal prism","prism"]],
        ["hex_prism_1","hexagonal prism",["hexagonal prism","prism"]],
        ["hex_prism_2","hexagonal prism",["hexagonal prism","prism"]],
        ["cylinder_3","cylinder",["cylinder"]],
        ["cylinder_4","cylinder",["cylinder"]],
        ["cone_3","cone",["cone"]],
        ["cone_4","cone",["cone"]],
        ["cube_cross","cube",["6","6 faces"],"faces"],
        ["cube_t","cube",["12","12 edges"],"edges"],
        ["cube_z","cube",["8","8 vertices"],"vertices"],
        ["cuboid_1","cuboid",["12","12 edges"],"edges"],
        ["cuboid_2","cuboid",["8","8 vertices"],"vertices"],
        ["tri_prism_1","triangular prism",["5","5 faces"],"faces"],
        ["tri_prism_2","triangular prism",["9","9 edges"],"edges"],
        ["tri_prism_3","triangular prism",["6","6 vertices"],"vertices"],
        ["sq_pyr_star","square-based pyramid",["5","5 faces"],"faces"],
        ["sq_pyr_side","square-based pyramid",["8","8 edges"],"edges"],
        ["tri_pyr","triangular-based pyramid",["6","6 edges"],"edges"],
        ["pent_pyr_1","pentagonal-based pyramid",["6","6 faces"],"faces"],
        ["hex_pyr_1","hexagonal-based pyramid",["7","7 faces"],"faces"],
        ["pent_prism_1","pentagonal prism",["15","15 edges"],"edges"],
        ["hex_prism_1","hexagonal prism",["18","18 edges"],"edges"],
      ],
      render([kind, label, accepted, askProp]) {
        const sq = (x, y, w = 32, h = 32) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        const gridSq = (cells, ox = 36, oy = 18, s = 30) => cells.map(([c, r]) => sq(ox + c * s, oy + r * s, s, s)).join('');
        const polyPts = (cx, cy, r, n, rot = -Math.PI / 2) => {
          const pts = [];
          for (let i = 0; i < n; i++) {
            const a = rot + (i * 2 * Math.PI) / n;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
          }
          return pts;
        };
        const pyrStar = (cx, cy, r, n, tipR, rot = -Math.PI / 2) => {
          const pts = polyPts(cx, cy, r, n, rot);
          let out = `<polygon points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          for (let i = 0; i < n; i++) {
            const p1 = pts[i], p2 = pts[(i + 1) % n];
            const midA = rot + ((i + 0.5) * 2 * Math.PI) / n;
            const tx = cx + tipR * Math.cos(midA), ty = cy + tipR * Math.sin(midA);
            out += `<polygon points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          }
          return out;
        };
        const polyPrism = (n, flapTopIdx, flapBotIdx) => {
          const rw = n === 5 ? 24 : 20, rh = 38;
          const ox = 106 - (n * rw) / 2, oy = 45;
          let out = '';
          for (let i = 0; i < n; i++) out += sq(ox + i * rw, oy, rw, rh);
          const regOnEdge = (x1, x2, yEdge, dirY) => {
            const side = x2 - x1;
            const r = side / (2 * Math.sin(Math.PI / n));
            const ap = side / (2 * Math.tan(Math.PI / n));
            const cx = (x1 + x2) / 2, cy = yEdge + dirY * ap;
            const startAng = dirY < 0 ? Math.PI / 2 - Math.PI / n : -Math.PI / 2 - Math.PI / n;
            const pts = polyPts(cx, cy, r, n, startAng);
            return `<polygon points="${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          };
          out += regOnEdge(ox + flapTopIdx * rw, ox + (flapTopIdx + 1) * rw, oy, -1);
          out += regOnEdge(ox + flapBotIdx * rw, ox + (flapBotIdx + 1) * rw, oy + rh, 1);
          return out;
        };
        let body = '';
        if (kind === 'cube_t') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(136,14) + sq(136,78);
        else if (kind === 'cube_cross') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(72,14) + sq(72,78);
        else if (kind === 'cube_z') body = sq(40,14) + sq(72,14) + sq(72,46) + sq(104,46) + sq(104,78) + sq(136,78);
        else if (kind === 'cube_l') body = sq(40,46) + sq(72,46) + sq(104,46) + sq(136,46) + sq(40,14) + sq(104,78);
        else if (kind === 'cube_n6') body = gridSq([[0,1],[1,1],[2,1],[3,1],[0,0],[1,2]], 44, 18, 30);
        else if (kind === 'cube_n7') body = gridSq([[0,1],[1,1],[2,1],[3,1],[0,0],[3,2]], 44, 18, 30);
        else if (kind === 'cube_n8') body = gridSq([[0,1],[1,1],[2,1],[3,1],[1,0],[2,2]], 44, 18, 30);
        else if (kind === 'cube_n9') body = gridSq([[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]], 44, 18, 30);
        else if (kind === 'cube_n10') body = gridSq([[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]], 44, 18, 30);
        else if (kind === 'cube_n11') body = gridSq([[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]], 44, 18, 30);
        else if (kind === 'cube_n12') body = gridSq([[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]], 30, 32, 30);
        else if (kind === 'cuboid_1') body = sq(30,44,24,36) + sq(54,44,44,36) + sq(98,44,24,36) + sq(122,44,44,36) + sq(54,20,44,24) + sq(54,80,44,24);
        else if (kind === 'cuboid_2') body = sq(26,44,42,30) + sq(68,44,26,30) + sq(94,44,42,30) + sq(136,44,26,30) + sq(94,18,42,26) + sq(94,74,42,26);
        else if (kind === 'cuboid_3') body = sq(34,46,40,26) + sq(74,46,26,26) + sq(100,46,40,26) + sq(140,46,26,26) + sq(34,20,40,26) + sq(100,72,40,26);
        else if (kind === 'cuboid_4') body = sq(46,40,28,46) + sq(74,40,28,46) + sq(102,40,28,46) + sq(130,40,28,46) + sq(74,12,28,28) + sq(74,86,28,28);
        else if (kind === 'cuboid_5') body = sq(22,46,48,28) + sq(70,46,24,28) + sq(94,46,48,28) + sq(142,46,24,28) + sq(22,22,48,24) + sq(22,74,48,24);
        else if (kind === 'cuboid_6') body = sq(28,44,22,38) + sq(50,44,46,38) + sq(96,44,22,38) + sq(118,44,46,38) + sq(50,22,46,22) + sq(118,82,46,22);
        else if (kind === 'sq_pyr_star') body = sq(84,46,38,38) + `<polygon points="84,46 122,46 103,10" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,84 122,84 103,120" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,46 84,84 48,65" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="122,46 122,84 158,65" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'sq_pyr_side') body = sq(84,56,36,36) + `<polygon points="84,56 120,56 102,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="120,56 120,92 156,74" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="84,56 84,92 48,74" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="120,92 156,74 154,112" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'sq_pyr_3') body = sq(56,56,34,34) + `<polygon points="56,56 90,56 73,20" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="90,56 90,90 124,73" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="56,90 90,90 73,122" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="124,73 90,56 126,38" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'sq_pyr_4') body = sq(88,76,34,34) + `<polygon points="88,76 122,76 105,40" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="88,76 105,40 68,40" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="122,76 105,40 142,40" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="68,40 88,76 50,76" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'rect_pyr_1') body = sq(76,48,58,32) + `<polygon points="76,48 134,48 105,12" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="76,80 134,80 105,116" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="76,48 76,80 38,64" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="134,48 134,80 172,64" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'rect_pyr_2') body = sq(86,38,38,52) + `<polygon points="86,38 124,38 105,8" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="86,90 124,90 105,120" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="86,38 86,90 48,64" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="124,38 124,90 162,64" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_1') body = sq(66,42,30,44) + sq(96,42,30,44) + sq(126,42,30,44) + `<polygon points="96,42 126,42 111,16" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="96,86 126,86 111,112" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_2') body = sq(62,42,32,46) + sq(94,42,32,46) + sq(126,42,32,46) + `<polygon points="62,42 94,42 78,16" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="126,88 158,88 142,114" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_3') body = sq(68,26,76,24) + sq(68,50,76,24) + sq(68,74,76,24) + `<polygon points="68,50 68,74 44,62" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="144,50 144,74 168,62" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_4') body = sq(58,42,32,44) + sq(90,42,32,44) + sq(122,42,32,44) + `<polygon points="58,42 90,42 74,14" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="58,86 90,86 74,114" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_prism_5') body = sq(58,42,34,42) + sq(92,42,34,42) + sq(126,42,34,42) + `<polygon points="126,42 160,42 143,14" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="92,84 126,84 109,112" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'tri_pyr') body = `<polygon points="103,14 67,76 139,76" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="67,76 139,76 103,116" fill="#fff" stroke="#111" stroke-width="1.4"/><line x1="85" y1="45" x2="121" y2="45" stroke="#111" stroke-width="1.3"/><line x1="85" y1="45" x2="103" y2="76" stroke="#111" stroke-width="1.3"/><line x1="121" y1="45" x2="103" y2="76" stroke="#111" stroke-width="1.3"/>`;
        else if (kind === 'tri_pyr_2') body = `<polygon points="36,88 76,88 56,42" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="56,42 96,42 76,88" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="76,88 116,88 96,42" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="96,42 136,42 116,88" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'pent_pyr_1') body = pyrStar(106, 64, 24, 5, 56, -Math.PI / 2);
        else if (kind === 'pent_pyr_2') body = pyrStar(106, 64, 22, 5, 54, Math.PI / 2);
        else if (kind === 'hex_pyr_1') body = pyrStar(106, 64, 22, 6, 56, 0);
        else if (kind === 'hex_pyr_2') body = pyrStar(106, 64, 21, 6, 54, Math.PI / 6);
        else if (kind === 'pent_prism_1') body = polyPrism(5, 2, 2);
        else if (kind === 'pent_prism_2') body = polyPrism(5, 1, 3);
        else if (kind === 'hex_prism_1') body = polyPrism(6, 2, 2);
        else if (kind === 'hex_prism_2') body = polyPrism(6, 1, 4);
        else if (kind === 'cylinder_1') body = sq(46,44,120,40) + `<circle cx="106" cy="24" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="106" cy="104" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cylinder_2') body = sq(44,44,124,40) + `<circle cx="76" cy="24" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="136" cy="104" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cylinder_3') body = sq(86,14,40,100) + `<circle cx="66" cy="64" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="146" cy="64" r="20" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cylinder_4') body = sq(38,48,136,34) + `<circle cx="64" cy="26" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="148" cy="104" r="22" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cone_1') body = `<path d="M104,18 L52,82 A66,66 0 0 0 156,82 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="104" cy="106" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cone_3') body = `<path d="M106,14 L70,86 A56,56 0 0 0 142,86 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="106" cy="108" r="15" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else if (kind === 'cone_4') body = `<path d="M44,64 L126,26 A74,74 0 0 1 126,102 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="152" cy="64" r="18" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        else body = `<path d="M110,16 L54,78 A68,68 0 0 0 166,78 Z" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="138" cy="102" r="17" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        if (askProp === 'faces' || askProp === 'edges' || askProp === 'vertices') {
          const qLine = askProp === 'faces'
            ? 'How many <b>faces</b> does the solid formed by this net have?'
            : askProp === 'edges'
              ? 'How many <b>edges</b> will the solid have when this net is folded?'
              : 'How many <b>vertices</b> (corners) will the solid have when folded?';
          return {
            promptHtml: `<p class="q-text">The figure shows the net of a solid.</p>`,
            diagramHtml: `<svg viewBox="0 0 212 128" width="212" height="128" aria-label="Net of a solid">${body}</svg>
              <p class="q-text" style="margin-top:4px;">${qLine}</p>`,
            answer: accepted,
            solutionHtml: `<b>Answer: ${accepted[0]} ${askProp}</b> — This net folds into a <b>${label}</b>, which has <b>${accepted[0]} ${askProp}</b>.`,
          };
        }
        return {
          promptHtml: `<p class="q-text">The figure shows the net of a solid.</p>`,
          diagramHtml: `<svg viewBox="0 0 212 128" width="212" height="128" aria-label="Net of a solid">${body}</svg>
            <p class="q-text" style="margin-top:4px;">What is the name of the solid?</p>`,
          answer: accepted,
          solutionHtml: `<b>Answer: ${label}</b> — Folding the faces of this net forms a <b>${label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'symmetry_grid',
      syllabusObj: [108, 119],
      variants: [
        [0,1,6,0,"6 units to the right"], [1,1,5,0,"5 units to the right"], [0,2,7,0,"7 units to the right"],
        [2,1,4,0,"4 units to the right"], [0,3,6,0,"6 units to the right"], [1,2,6,0,"6 units to the right"],
        [7,1,-5,0,"5 units to the left"], [8,2,-6,0,"6 units to the left"], [6,3,-4,0,"4 units to the left"],
        [1,0,0,4,"4 units down"], [3,1,0,3,"3 units down"], [5,0,0,4,"4 units down"],
        [2,4,0,-3,"3 units up"], [6,4,0,-3,"3 units up"], [0,0,8,0,"8 units to the right"],
        [1,3,5,0,"5 units to the right"], [4,0,0,5,"5 units down"], [1,2,4,0,"4 units to the right"],
        [6,3,-5,0,"5 units to the left"], [3,5,4,0,"4 units to the right"], [3,5,0,-4,"4 units up"],
        [3,1,4,0,"4 units to the right"], [3,1,0,4,"4 units down"], [8,2,-5,0,"5 units to the left"],
        [0,3,3,0,"3 units to the right"], [0,3,0,-3,"3 units up"], [5,4,-4,0,"4 units to the left"],
        [5,4,0,-4,"4 units up"], [1,5,7,0,"7 units to the right"], [5,0,-4,0,"4 units to the left"],
        [1,1,7,0,"7 units to the right"], [2,2,3,0,"3 units to the right"], [2,2,0,3,"3 units down"],
        [7,3,-4,0,"4 units to the left"], [4,5,-3,0,"3 units to the left"], [4,5,3,0,"3 units to the right"],
        [4,5,0,-3,"3 units up"], [4,1,-3,0,"3 units to the left"], [4,1,3,0,"3 units to the right"],
        [4,1,0,3,"3 units down"], [0,2,6,0,"6 units to the right"], [1,3,2,0,"2 units to the right"],
        [1,3,0,-2,"2 units up"], [1,3,0,2,"2 units down"], [6,4,-3,0,"3 units to the left"],
        [2,5,6,0,"6 units to the right"], [6,0,-3,0,"3 units to the left"], [6,0,0,3,"3 units down"],
        [2,1,6,0,"6 units to the right"], [3,2,-2,0,"2 units to the left"], [3,2,2,0,"2 units to the right"],
        [3,2,0,-2,"2 units up"], [3,2,0,2,"2 units down"], [7,2,-7,0,"7 units to the left"],
        [8,3,-3,0,"3 units to the left"], [8,3,0,-3,"3 units up"], [5,5,-2,0,"2 units to the left"],
        [5,5,2,0,"2 units to the right"], [5,5,0,-2,"2 units up"], [5,1,-2,0,"2 units to the left"],
        [5,1,2,0,"2 units to the right"],
      ],
      render([sc, sr, dc, dr, desc]) {
        const cols = 10, rows = 6, cell = 28, ox = 12, oy = 12;
        const obj = [[sc, sr], [sc + 2, sr], [sc + 1, sr + 1], [sc, sr + 1]];
        const img = obj.map(([c, r]) => [c + dc, r + dr]);
        const imgClosed = [...img, img[0]];
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#333" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#333" stroke-width="0.9"/>`;
        const toPts = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        return {
          promptHtml: `<p class="q-text">The object A moves in a straight line ${desc}. Draw its image on the grid (click the 4 corners and close back to the first corner).</p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="310" height="196" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="${cols}" data-maxr="${rows}">
            ${g}
            <polygon points="${toPts(obj)}" fill="#374151" stroke="#111" stroke-width="1.5"/>
            <text x="${ox + (sc + 0.5) * cell}" y="${oy + (sr + 0.68) * cell}" text-anchor="middle" fill="#fff" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <polygon class="sym-sol" points="${toPts(img)}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5,3" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${cols * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: imgClosed,
          solutionHtml: `<b>Answer:</b> Slide every corner of A ${desc} to vertices ${img.map(([c, r]) => `(${c},${r})`).join(', ')} (shown in green dashed outline on the grid).`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [114, 128],
      variants: [
        [10,8,13,"LARGEST"], [12,7,15,"LARGEST"], [9,14,11,"LARGEST"],
        [16,9,12,"LARGEST"], [8,11,14,"LARGEST"], [13,15,9,"LARGEST"],
        [17,10,12,"LARGEST"], [7,9,12,"LARGEST"], [10,8,13,"SMALLEST"],
        [14,9,11,"SMALLEST"], [7,12,10,"SMALLEST"], [15,11,8,"SMALLEST"],
        [9,6,12,"SMALLEST"], [11,14,8,"SMALLEST"], [13,7,10,"SMALLEST"],
        [12,16,9,"LARGEST"], [6,12,10,"LARGEST"], [7,10,11,"LARGEST"],
        [7,16,12,"SMALLEST"], [8,14,13,"SMALLEST"], [8,20,14,"LARGEST"],
        [9,6,13,"LARGEST"], [9,12,14,"SMALLEST"], [9,18,15,"LARGEST"],
        [11,8,16,"SMALLEST"], [11,14,17,"LARGEST"], [11,20,18,"SMALLEST"],
        [12,6,17,"SMALLEST"], [12,11,6,"SMALLEST"], [12,17,7,"LARGEST"],
        [12,18,19,"SMALLEST"], [13,9,7,"SMALLEST"], [13,10,19,"LARGEST"],
        [13,15,8,"LARGEST"], [13,16,20,"SMALLEST"], [14,7,8,"SMALLEST"],
        [14,8,20,"LARGEST"], [14,13,9,"LARGEST"], [14,19,10,"SMALLEST"],
        [14,20,22,"LARGEST"], [15,11,10,"LARGEST"], [15,12,22,"SMALLEST"],
        [15,17,11,"SMALLEST"], [16,9,11,"LARGEST"], [16,15,12,"SMALLEST"],
        [17,7,12,"LARGEST"], [17,19,14,"LARGEST"], [18,11,14,"SMALLEST"],
        [18,17,15,"LARGEST"], [19,9,15,"SMALLEST"], [19,15,16,"LARGEST"],
        [20,7,16,"SMALLEST"], [20,13,17,"LARGEST"], [20,18,6,"LARGEST"],
        [20,19,18,"SMALLEST"], [6,13,8,"SMALLEST"], [6,20,21,"SMALLEST"],
        [7,11,9,"SMALLEST"], [7,18,22,"SMALLEST"], [8,9,10,"SMALLEST"],
        [8,15,11,"LARGEST"],
      ],
      render([sideAC, sideAB, sideBC, mode]) {
        // Vertices: A (top), B (bottom-right), C (bottom-left)
        // Side opposite A is BC (bottom), opposite B is AC (left), opposite C is AB (right)
        const pairs = [['A', sideBC], ['B', sideAC], ['C', sideAB]];
        pairs.sort((x, y) => mode === 'LARGEST' ? y[1] - x[1] : x[1] - y[1]);
        const ans = pairs[0][0];
        return {
          promptHtml: '',
          diagramHtml: `<svg viewBox="0 0 260 128" width="250" height="122" aria-label="Triangle ABC">
            <polygon points="32,106 218,106 170,22" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M56,106 A24,24 0 0 0 52,93" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M196,106 A22,22 0 0 1 206,87" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M153,33 A20,20 0 0 0 180,39" fill="none" stroke="#111" stroke-width="1.1"/>
            <text x="166" y="45" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">A</text>
            <text x="200" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">B</text>
            <text x="64" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">C</text>
            <text x="94" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideAC}</text>
            <text x="203" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideAB}</text>
            <text x="126" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${sideBC}</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">Which is the ${mode} angle in the shape above?</p>`,
          answer: [ans, `angle ${ans}`],
          solutionHtml: `<b>Answer: ${ans}</b> — The ${mode.toLowerCase()} angle is opposite the ${mode === 'LARGEST' ? 'longest' : 'shortest'} side (${pairs[0][1]}), which is angle <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 189],
      variants: [
        ["FOUR",4,7], ["FIVE",5,8], ["SIX",6,9], ["FOUR",4,12], ["SEVEN",7,6], ["FIVE",5,11],
        ["THREE",3,15], ["EIGHT",8,9], ["SIX",6,14], ["FOUR",4,19], ["FIVE",5,16], ["SEVEN",7,12],
        ["NINE",9,8], ["SIX",6,13], ["FOUR",4,23], ["EIGHT",8,15], ["SIX",6,38], ["SEVEN",7,30],
        ["EIGHT",8,22], ["NINE",9,14], ["TEN",10,6], ["SIX",6,32], ["SEVEN",7,24], ["EIGHT",8,16],
        ["FIVE",5,34], ["SIX",6,26], ["SEVEN",7,18], ["EIGHT",8,10], ["FOUR",4,36], ["FIVE",5,28],
        ["SIX",6,20], ["THREE",3,38], ["FOUR",4,30], ["FIVE",5,22], ["THREE",3,32], ["FOUR",4,24],
        ["SIX",6,8], ["THREE",3,26], ["FOUR",4,18], ["FIVE",5,10], ["THREE",3,20], ["TWELVE",12,34],
        ["THREE",3,14], ["FOUR",4,6], ["ELEVEN",11,36], ["TWELVE",12,28], ["THREE",3,8], ["TEN",10,38],
        ["ELEVEN",11,30], ["TWELVE",12,22], ["TEN",10,32], ["ELEVEN",11,24], ["TWELVE",12,16], ["NINE",9,34],
        ["TEN",10,26], ["ELEVEN",11,18], ["TWELVE",12,10], ["EIGHT",8,36], ["NINE",9,28], ["TEN",10,20],
        ["ELEVEN",11,12],
      ],
      render([word, n, mean]) {
        const ans = n * mean;
        return {
          promptHtml: `<p class="q-text">If the mean of ${word} numbers is ${mean}, what is the SUM of the numbers?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Sum = Mean &times; Count = ${mean} &times; ${n} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [180, 19],
      variants: [
        [[1,26,42,58,70,87],3], [[1,18,35,54,72,91],3], [[1,22,40,61,79,95],2],
        [[1,15,33,49,68,84],4], [[1,20,38,52,71,90],3], [[1,24,45,63,80,98],4],
        [[1,19,36,55,74,89],2], [[1,28,47,66,82,99],3], [[1,16,31,48,65,83],5],
        [[1,21,39,57,76,94],3], [[1,25,44,62,78,96],4], [[1,17,34,53,70,88],2],
        [[1,23,41,60,77,92],5], [[1,27,46,64,81,97],3], [[1,14,32,50,69,86],4],
        [[1,29,48,67,85,102],2], [[1,15,37,48,67,94],2], [[1,18,44,60,85,100],3],
        [[1,21,32,53,65,87],4], [[1,24,39,65,83,112],5], [[1,27,46,58,82,99],1],
        [[1,30,53,70,81,105],2], [[1,14,41,63,80,92],3], [[1,17,29,56,79,98],4],
        [[1,20,36,49,78,104],5], [[1,23,43,61,77,91],1], [[1,26,50,73,95,116],2],
        [[1,29,57,85,113,141],3], [[1,13,26,40,55,71],4], [[1,16,33,52,73,96],5],
        [[1,19,40,64,91,102],1], [[1,22,47,76,90,108],2], [[1,25,54,69,89,114],3],
        [[1,28,42,62,88,101],4], [[1,12,30,55,68,88],5], [[1,15,37,48,67,94],1],
        [[1,18,44,60,85,100],2], [[1,21,32,53,65,87],3], [[1,24,39,65,83,112],4],
        [[1,27,46,58,82,99],5], [[1,30,53,70,81,105],1], [[1,14,41,63,80,92],2],
        [[1,17,29,56,79,98],3], [[1,20,36,49,78,104],4], [[1,23,43,61,77,91],5],
        [[1,26,50,73,95,116],1], [[1,29,57,85,113,141],2], [[1,13,26,40,55,71],3],
        [[1,16,33,52,73,96],4], [[1,19,40,64,91,102],5], [[1,22,47,76,90,108],1],
        [[1,25,54,69,89,114],2], [[1,28,42,62,88,101],3], [[1,12,30,55,68,88],4],
        [[1,15,37,48,67,94],5], [[1,18,44,60,85,100],1], [[1,21,32,53,65,87],2],
        [[1,24,39,65,83,112],3], [[1,27,46,58,82,99],4], [[1,30,53,70,81,105],5],
        [[1,14,41,63,80,92],1],
      ],
      render([pages, ch]) {
        const titles = ['Kinds of sharks','The reef','Hunting','My enemies','My friends','My side of the story'];
        const ans = pages[ch] - pages[ch - 1];
        return {
          promptHtml: `<p class="q-text">The following table shows the chapter, content and the page number of a book.</p>
            <table class="exam-table" style="width:86%;">
              <tr><th>CHAPTER</th><th>CONTENT</th><th>Page Number</th></tr>
              ${titles.map((t, i) => `<tr><td>${i + 1}</td><td style="text-align:left;padding-left:10px;">${t}</td><td>${pages[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text" style="margin-top:8px;">How many pages are there in Chapter ${ch}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pages</b> — Chapter ${ch} runs from page ${pages[ch - 1]} to page ${pages[ch] - 1}: ${pages[ch]} &minus; ${pages[ch - 1]} = <b>${ans}</b> pages.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'mixed_number', unit: 'litres',
      syllabusObj: [60, 61],
      variants: [
        [18,1,4,"oil","frying chicken"], [14,1,4,"oil","frying fish"], [22,1,4,"oil","cooking"],
        [20,1,3,"juice","breakfast"], [15,1,4,"milk","baking"], [26,1,4,"oil","frying chicken"],
        [16,1,5,"sauce","dinner"], [10,1,4,"oil","frying plantain"], [30,1,4,"water","soup"],
        [24,1,5,"oil","frying chicken"], [18,1,5,"juice","lunch"], [12,2,5,"milk","desserts"],
        [22,1,3,"oil","frying fish"], [14,1,3,"broth","soup"], [28,1,5,"oil","cooking"],
        [16,3,5,"juice","a party"], [21,1,4,"oil","frying chicken"], [23,3,5,"juice","a party"],
        [38,4,5,"oil","cooking"], [25,5,6,"juice","a party"], [27,1,8,"milk","pancakes"],
        [28,5,8,"sauce","dinner"], [22,2,3,"sauce","dinner"], [38,1,4,"oil","frying fish"],
        [15,3,8,"milk","baking"], [26,3,4,"juice","breakfast"], [27,1,5,"oil","frying fish"],
        [13,4,5,"milk","pancakes"], [33,7,8,"vinegar","pickling"], [13,1,4,"broth","stew"],
        [16,1,6,"oil","frying fish"], [17,5,6,"juice","breakfast"], [19,1,8,"sauce","dinner"],
        [20,5,8,"syrup","desserts"], [14,2,3,"milk","pancakes"], [17,2,5,"sauce","dinner"],
        [32,3,5,"milk","baking"], [33,1,6,"milk","baking"], [34,5,6,"sauce","dinner"],
        [36,1,8,"oil","cooking"], [37,5,8,"oil","frying chicken"], [16,1,3,"sauce","dinner"],
        [31,2,3,"vinegar","pickling"], [18,3,4,"juice","a party"], [19,1,5,"oil","cooking"],
        [34,2,5,"broth","stew"], [25,7,8,"milk","baking"], [35,3,4,"syrup","desserts"],
        [36,1,5,"juice","a party"], [22,4,5,"broth","stew"], [11,1,8,"syrup","desserts"],
        [12,5,8,"juice","breakfast"], [24,3,5,"syrup","desserts"], [25,1,6,"juice","a party"],
        [26,5,6,"syrup","desserts"], [28,1,8,"oil","frying chicken"], [29,5,8,"water","soup"],
        [23,2,3,"water","soup"], [10,3,4,"juice","breakfast"], [11,1,5,"oil","frying chicken"],
        [26,2,5,"milk","pancakes"],
      ],
      render([litres, fn, fd, liq, use], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const num = litres * fn, den = fd;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const w = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? String(w) : `${w} ${rem}/${rd}`;
        const dec = num / den;
        return {
          promptHtml: `<p class="q-text">The container below holds ${litres} litres of ${liq} when full. The chef used ${S.frac(fn, fd)} of the ${liq} for ${use}. How many litres of ${liq} were used?</p>`,
          diagramHtml: `<svg viewBox="0 0 110 112" width="102" height="104" aria-label="${liq} container">
            <rect x="44" y="6" width="22" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M44,16 L24,28 L24,104 L86,104 L86,28 L66,16 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <text x="55" y="54" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${liq.charAt(0).toUpperCase() + liq.slice(1)}</text>
            <text x="55" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${litres}</text>
            <text x="55" y="92" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">litres</text>
          </svg>`,
          answer: { str, dec },
          solutionHtml: `<b>Answer: ${str} litres</b> (${Number(dec.toFixed(2))} L) — ${S.frac(fn, fd)} &times; ${litres} = ${S.frac(num, den)} = <b>${str} litres</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'mixed_number',
      syllabusObj: [57],
      variants: [
        [4,3,5,2,1,4], [3,2,5,1,1,3], [5,1,4,2,2,5], [2,3,4,3,1,5], [4,2,3,1,1,4], [6,1,5,2,1,2],
        [3,3,8,2,1,4], [5,2,5,3,1,3], [4,1,3,2,2,5], [3,4,5,1,1,2], [2,5,6,3,1,4], [4,3,4,2,2,3],
        [5,1,6,2,3,4], [3,2,3,4,1,5], [6,3,5,1,3,4], [2,3,5,5,1,2], [6,1,3,3,3,8], [7,1,2,2,1,10],
        [4,2,5,1,9,10], [6,1,3,1,7,8], [2,5,6,6,1,4], [6,1,6,1,1,5], [4,1,6,2,9,10], [5,1,2,6,7,8],
        [3,5,6,2,2,5], [6,7,8,2,1,4], [2,1,3,3,1,4], [2,1,2,4,2,5], [3,5,8,1,1,3], [3,1,10,6,2,5],
        [4,9,10,1,3,5], [5,2,5,5,1,4], [5,1,6,6,1,4], [1,5,6,6,7,10], [3,3,10,3,1,3], [1,1,3,5,3,10],
        [6,1,6,2,2,5], [2,1,4,3,1,3], [5,3,5,1,3,10], [3,5,6,3,3,5], [7,2,3,1,1,8], [1,1,3,3,7,10],
        [4,3,4,6,3,10], [7,1,4,2,1,8], [5,3,5,4,1,3], [1,7,8,4,1,6], [4,3,4,4,7,10], [2,5,8,6,1,2],
        [6,1,8,1,1,3], [3,9,10,6,3,4], [2,1,2,5,3,5], [4,2,5,5,7,10], [3,5,8,2,2,3], [1,7,8,2,5,6],
        [6,7,10,2,1,2], [4,9,10,2,4,5], [6,1,3,5,5,8], [6,3,4,1,3,5], [1,3,5,1,1,6], [4,1,6,6,7,10],
        [7,1,2,4,3,10],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcd = (d1 * d2) / gcd(d1, d2);
        const num = (w1 * d1 + n1) * (lcd / d1) + (w2 * d2 + n2) * (lcd / d2);
        const g = gcd(num, lcd);
        const rn = num / g, rd = lcd / g;
        const w = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? String(w) : `${w} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">Calculate &nbsp; ${S.mixed(w1, n1, d1)} + ${S.mixed(w2, n2, d2)}.</p>`,
          diagramHtml: '',
          answer: { str, dec: num / lcd },
          solutionHtml: `<b>Answer: ${str}</b> — LCD = ${lcd}: ${w1} ${S.frac(n1 * (lcd / d1), lcd)} + ${w2} ${S.frac(n2 * (lcd / d2), lcd)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Smallest 4-digit number' },
        { key: 'b', label: '(b) 4-digit number divisible by 5' },
      ],
      syllabusObj: [3, 6],
      variants: [
        ["Benny",[5,8,2,7]], ["Keon",[5,9,3,4]], ["Ria",[6,5,1,8]],
        ["Dion",[7,2,5,9]], ["Tanya",[4,8,5,1]], ["Marc",[9,5,6,2]],
        ["Sita",[3,7,5,8]], ["Joel",[8,1,5,6]], ["Nora",[5,4,9,2]],
        ["Vino",[6,3,5,7]], ["Lia",[2,9,5,4]], ["Kev",[8,5,3,6]],
        ["Asha",[7,4,5,1]], ["Toby",[5,6,9,3]], ["Zoe",[4,2,5,8]],
        ["Neil",[9,1,5,7]], ["Devon",[1,5,2,3]], ["Marcus",[2,1,4,5]],
        ["Aiden",[6,2,5,1]], ["Kyle",[1,5,2,7]], ["Liam",[2,1,8,5]],
        ["Jared",[9,2,5,1]], ["Rohan",[1,5,3,4]], ["Noah",[3,1,6,5]],
        ["Brian",[7,3,5,1]], ["Sunil",[1,5,3,8]], ["Derrick",[3,1,9,5]],
        ["Toby",[6,4,5,1]], ["Tariq",[9,4,5,1]], ["Sean",[1,5,6,7]],
        ["Paul",[9,6,5,1]], ["Andre",[1,5,7,8]], ["Vimal",[9,8,5,1]],
        ["Raj",[2,5,3,4]], ["Colin",[3,2,6,5]], ["Dave",[7,3,5,2]],
        ["Tim",[2,5,3,8]], ["Carl",[3,2,9,5]], ["Luke",[6,4,5,2]],
        ["Ben",[2,5,4,7]], ["Max",[2,5,6,7]], ["Ian",[6,2,8,5]],
        ["Kevin",[9,8,5,2]], ["Ryan",[3,5,4,6]], ["Dion",[4,3,7,5]],
        ["Joel",[8,4,5,3]], ["Kevon",[9,7,5,3]], ["Ravi",[3,5,8,9]],
        ["Chris",[6,4,7,5]], ["Andrew",[8,6,5,4]], ["Akil",[4,5,6,9]],
        ["Kieran",[7,4,8,5]], ["Carla",[9,7,5,4]], ["Sonia",[4,5,8,9]],
        ["Priya",[7,6,8,5]], ["Nadia",[9,7,5,6]], ["Tessa",[6,5,8,9]],
        ["Anika",[8,7,9,5]], ["Mark",[2,1,3,5]], ["Vimal",[4,2,5,1]],
        ["Raj",[5,6,1,2]],
      ],
      render([name, cards]) {
        const sorted = [...cards].sort((a, b) => a - b);
        const smallest = sorted.join('');
        const others = cards.filter((c) => c !== 5);
        const perms = [
          [others[0], others[1], others[2], 5],
          [others[0], others[2], others[1], 5],
          [others[1], others[0], others[2], 5],
          [others[1], others[2], others[0], 5],
          [others[2], others[0], others[1], 5],
          [others[2], others[1], others[0], 5],
        ].map((p) => p.join(''));
        const cardHtml = cards.map((c) => `<span style="display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border:1.4px solid #111;font-weight:700;margin-right:14px;">${c}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">${name} is playing with the FOUR cards shown below.</p>
            <div style="margin:8px 0 10px 18px;">${cardHtml}</div>
            <p class="q-text">Rearrange these FOUR cards to form<br>(a) the smallest 4-digit number that can be obtained (1 mark)<br>(b) a 4-digit number divisible by 5. (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: smallest, b: perms },
          solutionHtml: `<b>Answer: (a) ${smallest}</b> (arrange digits in ascending order); <b>(b) ${perms[0]}</b> (any arrangement ending in 5: ${perms.join(', ')}).`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Length of 1 side', unit: 'cm' },
        { key: 'b', label: '(b) Area of square', unit: 'cm²' },
      ],
      syllabusObj: [138, 150],
      variants: [
        ["Marian",48], ["Devon",36], ["Alana",40], ["Gavin",52], ["Shana",32], ["Kieran",60],
        ["Priya",28], ["Tariq",44], ["Nadia",56], ["Andre",64], ["Tessa",24], ["Rohan",68],
        ["Chloe",72], ["Dante",20], ["Meera",76], ["Colin",80], ["Carla",12], ["Sonia",16],
        ["Priya",84], ["Nadia",88], ["Tessa",92], ["Anika",96], ["Maya",100], ["Zara",104],
        ["Chloe",108], ["Meera",112], ["Asha",116], ["Ria",120], ["Leah",124], ["Nina",128],
        ["Rina",132], ["Dana",136], ["Jade",140], ["Kira",144], ["Shania",148], ["Alicia",152],
        ["Rhea",156], ["Elena",160], ["Sasha",14], ["Tara",18], ["Kayla",22], ["Sita",26],
        ["Mala",30], ["Lia",34], ["Lina",38], ["Ava",42], ["Kim",46], ["Mia",50],
        ["Tia",54], ["Zoe",58], ["Keisha",62], ["Roseanna",66], ["Pam",70], ["Sharlene",74],
        ["Alana",78], ["Shana",82], ["Marian",86], ["Tanya",90], ["Nora",94], ["Mina",98],
        ["Toya",102],
      ],
      render([name, len]) {
        const side = len / 4;
        const area = side * side;
        return {
          promptHtml: `<p class="q-text">${name} uses the piece of wire shown to form a square picture frame.</p>`,
          diagramHtml: `<svg viewBox="0 0 260 56" width="248" height="54" aria-label="Wire of length ${len} cm">
            <text x="148" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len.toFixed(1)} cm</text>
            <path d="M24,38 Q78,18 130,36 T236,30" fill="none" stroke="#111" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M24,38 Q78,18 130,36 T236,30" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) What is the length of 1 side of the square? (1 mark)<br>(b) What is the area of the square formed? (1 mark)</p>`,
          answer: { a: side, b: area },
          solutionHtml: `<b>Answer: (a) ${side} cm</b> (${len} &divide; 4 = ${side}); <b>(b) ${area} cm&sup2;</b> (${side} &times; ${side} = ${area}).`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Points earned' },
        { key: 'b', label: '(b) Number of Gold Fishes' },
      ],
      syllabusObj: [25, 31],
      variants: [
        [10,5,2,"Kevin",2,1,"Mala",1,3,6], [10,5,2,"Ryan",3,2,"Sita",2,2,4],
        [10,5,2,"Dion",2,3,"Tara",1,4,5], [10,5,2,"Kyle",4,1,"Nia",2,1,7],
        [10,5,2,"Sean",3,3,"Asha",1,2,8], [10,6,2,"Liam",2,2,"Zoe",1,3,5],
        [12,5,2,"Carl",3,1,"Ria",1,2,6], [10,4,2,"Omar",3,2,"Mia",2,3,4],
        [10,5,3,"Joel",2,2,"Ana",1,3,4], [12,6,2,"Neil",2,3,"Lia",1,2,7],
        [10,5,2,"Luke",5,1,"Jade",2,3,3], [10,5,2,"Mark",1,4,"Kira",3,1,4],
        [15,5,2,"Paul",2,3,"Dana",1,2,6], [10,6,3,"Dave",2,1,"Nina",1,2,5],
        [12,4,2,"Toby",3,2,"Leah",2,2,5], [10,5,2,"Vino",4,2,"Rina",1,5,3],
        [10,5,2,"Devon",1,3,"Carla",1,2,3], [12,6,3,"Marcus",4,2,"Sonia",2,4,6],
        [15,6,2,"Aiden",2,1,"Priya",3,1,9], [12,5,2,"Kyle",5,6,"Nadia",4,3,4],
        [10,6,2,"Liam",3,5,"Tessa",1,5,7], [14,7,2,"Jared",1,4,"Anika",2,2,2],
        [15,5,3,"Rohan",4,3,"Maya",3,4,5], [16,8,2,"Noah",2,2,"Zara",4,1,8],
        [12,4,2,"Brian",5,1,"Chloe",1,3,3], [20,8,4,"Sunil",3,6,"Meera",2,5,6],
        [10,4,2,"Derrick",1,5,"Asha",3,2,9], [18,6,3,"Toby",4,4,"Ria",4,4,4],
        [12,8,4,"Gavin",2,3,"Leah",1,1,7], [15,8,2,"Omar",5,2,"Nina",2,3,2],
        [14,5,2,"Tariq",3,1,"Rina",3,5,5], [10,5,2,"Sean",1,6,"Dana",4,2,8],
        [12,6,3,"Dante",4,5,"Jade",1,4,3], [15,6,2,"Paul",2,4,"Kira",2,1,6],
        [12,5,2,"Andre",5,3,"Shania",3,3,9], [10,6,2,"Mark",3,2,"Alicia",4,5,4],
        [14,7,2,"Vimal",1,1,"Rhea",1,2,7], [15,5,3,"Raj",4,6,"Elena",2,4,2],
        [16,8,2,"Colin",2,5,"Sasha",3,1,5], [12,4,2,"Dave",5,4,"Tara",4,3,8],
        [20,8,4,"Tim",3,3,"Kayla",1,5,3], [10,4,2,"Carl",1,2,"Sita",2,2,6],
        [18,6,3,"Luke",4,1,"Mala",3,4,9], [12,8,4,"Ben",2,6,"Lia",4,1,4],
        [15,8,2,"Sam",5,5,"Lina",1,3,7], [14,5,2,"Leo",3,4,"Ava",2,5,2],
        [10,5,2,"Max",1,3,"Kim",3,2,5], [12,6,3,"Ian",4,2,"Mia",4,4,8],
        [15,6,2,"Roy",2,1,"Tia",1,1,3], [12,5,2,"Jay",5,6,"Zoe",2,3,6],
        [10,6,2,"Eli",3,5,"Keisha",3,5,9], [14,7,2,"Kevin",1,4,"Roseanna",4,2,4],
        [15,5,3,"Ryan",4,3,"Pam",1,4,7], [16,8,2,"Dion",2,2,"Sharlene",2,1,2],
        [12,4,2,"Joel",5,1,"Alana",3,3,5], [20,8,4,"Neil",3,6,"Shana",4,5,8],
        [10,4,2,"Vino",1,5,"Marian",1,2,3], [18,6,3,"Kev",4,4,"Tanya",2,4,6],
        [12,8,4,"Marc",2,3,"Nora",3,1,9], [15,8,2,"Benny",5,2,"Mina",4,3,4],
        [14,5,2,"Kevon",3,1,"Toya",1,5,7],
      ],
      render([pC, pF, pG, n1, kF, kG, n2, mC, mF, mG]) {
        const ansA = kF * pF + kG * pG;
        const mTot = mC * pC + mF * pF + mG * pG;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of points to be earned for each type of fish caught in a game of &ldquo;Go Fish&rdquo;.</p>
            <table class="exam-table" style="width:66%;">
              <tr><th>Type of Fish</th><th>Points</th></tr>
              <tr><td>Coy</td><td>${pC}</td></tr>
              <tr><td>Fighter</td><td>${pF}</td></tr>
              <tr><td>Gold Fish</td><td>${pG}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) ${n1} caught ${kF} Fighters and ${kG} Gold Fish${kG === 1 ? '' : 'es'}. How many points did he earn? (1 mark)</p>
            <p class="q-text">(b) ${n2} earned ${mTot} points in the game. Complete the table below to show the number of gold fishes ${n2} caught. (2 marks)</p>
            <table class="exam-table" style="width:66%;">
              <tr><th>Type of Fish</th><th>Number of Fishes</th></tr>
              <tr><td>Coy</td><td>${mC}</td></tr>
              <tr><td>Fighter</td><td>${mF}</td></tr>
              <tr><td>Gold Fish</td><td><b>?</b></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: ansA, b: mG },
          solutionHtml: `<b>Answer: (a) ${ansA} points</b> (${kF}&times;${pF} + ${kG}&times;${pG} = ${ansA}); <b>(b) ${mG} Gold Fishes</b> — Coy + Fighter = ${mC}&times;${pC} + ${mF}&times;${pF} = ${mC * pC + mF * pF}; remaining = ${mTot} &minus; ${mC * pC + mF * pF} = ${mG * pG}; ${mG * pG} &divide; ${pG} = <b>${mG}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw/describe 5th pattern (self-check)' },
        { key: 'b', label: '(b) Buttons in target pattern' },
      ],
      syllabusObj: [35, 39],
      variants: [
        ["Mrs. Lal","tri",7], ["Mrs. Singh","tri",6], ["Mrs. Persad","tri",8],
        ["Mrs. Ali","tri",9], ["Mrs. James","tri",10], ["Ms. Khan","sq",6],
        ["Mrs. Peters","sq",7], ["Mrs. Ram","sq",8], ["Ms. Joseph","sq",9],
        ["Mrs. Mohammed","odd",7], ["Mrs. Lewis","odd",8], ["Ms. Thomas","odd",9],
        ["Mrs. Maharaj","rect",6], ["Mrs. Baptiste","rect",7], ["Ms. Charles","tri",11],
        ["Mrs. Sammy","sq",10], ["Mrs. Persad","odd",6], ["Mrs. Grant","plus",6],
        ["Ms. Reid","tworow",6], ["Mrs. Clarke","threerow",6], ["Ms. James","ushape",6],
        ["Mrs. Paul","sqplus",6], ["Ms. Ram","plus",7], ["Mrs. Sammy","tworow",7],
        ["Ms. Gomez","threerow",7], ["Mrs. Joseph","ushape",7], ["Ms. Charles","sqplus",7],
        ["Ms. Shaw","rect",8], ["Mrs. Barnes","plus",8], ["Ms. Vera","tworow",8],
        ["Mrs. Lal","threerow",8], ["Ms. Mohammed","ushape",8], ["Mrs. Hosein","sqplus",8],
        ["Mrs. Sookdeo","rect",9], ["Ms. Narine","plus",9], ["Mrs. Maraj","tworow",9],
        ["Ms. Baksh","threerow",9], ["Mrs. Ramdass","ushape",9], ["Ms. Dookie","sqplus",9],
        ["Mrs. Lutchman","odd",10], ["Ms. Ramlal","rect",10], ["Mrs. Sankar","plus",10],
        ["Ms. Deonarine","tworow",10], ["Mrs. Raghunanan","threerow",10], ["Ms. Gopaul","ushape",10],
        ["Mrs. Baboolal","sqplus",10], ["Mrs. Dhanraj","sq",11], ["Ms. Harripersad","odd",11],
        ["Mrs. Sookram","rect",11], ["Ms. Roopnarine","plus",11], ["Mrs. Singh","tworow",11],
        ["Ms. Ali","threerow",11], ["Mrs. Persad","ushape",11], ["Ms. Khan","sqplus",11],
        ["Mrs. Grant","tri",12], ["Ms. Reid","sq",12], ["Mrs. Clarke","odd",12],
        ["Ms. James","rect",12], ["Mrs. Paul","plus",12], ["Ms. Lewis","tworow",12],
        ["Mrs. Thomas","threerow",12],
      ],
      render([name, kind, targetN]) {
        const countOf = (k) =>
          kind === 'tri' ? (k * (k + 1)) / 2
          : kind === 'sq' ? k * k
          : kind === 'odd' ? 2 * k - 1
          : kind === 'rect' ? k * (k + 1)
          : kind === 'plus' ? 4 * k - 3
          : kind === 'tworow' ? 2 * k
          : kind === 'threerow' ? 3 * k
          : kind === 'ushape' ? 3 * k - 2
          : k * k + 1;
        const drawDots = (k, cx, topY) => {
          let s = '';
          const gap = 9;
          if (kind === 'tri') {
            for (let r = 1; r <= k; r++) {
              const startX = cx - ((r - 1) * gap) / 2;
              for (let c = 0; c < r; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + (r - 1) * gap}" r="2.7" fill="#111"/>`;
            }
          } else if (kind === 'sq') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let r = 0; r < k; r++) for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + r * gap}" r="2.6" fill="#111"/>`;
          } else if (kind === 'odd') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + (k - 1) * gap}" r="2.6" fill="#111"/>`;
            for (let r = 0; r < k - 1; r++) s += `<circle cx="${startX.toFixed(1)}" cy="${topY + r * gap}" r="2.6" fill="#111"/>`;
          } else if (kind === 'rect') {
            const startX = cx - (k * gap) / 2;
            for (let r = 0; r < k; r++) for (let c = 0; c <= k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + r * gap}" r="2.5" fill="#111"/>`;
          } else if (kind === 'plus') {
            const g = 6.5, cy = topY + 19;
            s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="#111"/>`;
            for (let d = 1; d < k; d++) {
              s += `<circle cx="${(cx + d * g).toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="#111"/>`;
              s += `<circle cx="${(cx - d * g).toFixed(1)}" cy="${cy.toFixed(1)}" r="2.4" fill="#111"/>`;
              s += `<circle cx="${cx.toFixed(1)}" cy="${(cy + d * g).toFixed(1)}" r="2.4" fill="#111"/>`;
              s += `<circle cx="${cx.toFixed(1)}" cy="${(cy - d * g).toFixed(1)}" r="2.4" fill="#111"/>`;
            }
          } else if (kind === 'tworow') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let r = 0; r < 2; r++) for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + 10 + r * gap}" r="2.7" fill="#111"/>`;
          } else if (kind === 'threerow') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let r = 0; r < 3; r++) for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + 6 + r * gap}" r="2.6" fill="#111"/>`;
          } else if (kind === 'ushape') {
            const startX = cx - ((k - 1) * gap) / 2;
            for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * gap).toFixed(1)}" cy="${topY + (k - 1) * gap}" r="2.5" fill="#111"/>`;
            for (let r = 0; r < k - 1; r++) {
              s += `<circle cx="${startX.toFixed(1)}" cy="${topY + r * gap}" r="2.5" fill="#111"/>`;
              s += `<circle cx="${(startX + (k - 1) * gap).toFixed(1)}" cy="${topY + r * gap}" r="2.5" fill="#111"/>`;
            }
          } else {
            const g = 8, startX = cx - ((k - 1) * g) / 2;
            s += `<circle cx="${cx.toFixed(1)}" cy="${topY - 4}" r="2.5" fill="#111"/>`;
            for (let r = 0; r < k; r++) for (let c = 0; c < k; c++) s += `<circle cx="${(startX + c * g).toFixed(1)}" cy="${topY + 5 + r * g}" r="2.5" fill="#111"/>`;
          }
          return s;
        };
        const widths = [32, 42, 54, 68, 92];
        let xs = [8];
        for (let i = 0; i < 5; i++) xs.push(xs[i] + widths[i]);
        const boxes = widths.map((w, i) => `<rect x="${xs[i]}" y="8" width="${w}" height="68" fill="#fff" stroke="#111" stroke-width="1.2"/>` +
          `<text x="${xs[i] + w / 2}" y="90" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${i + 1}${['st','nd','rd','th','th'][i]}</text>`).join('');
        const dots14 = [1, 2, 3, 4].map((k, i) => drawDots(k, xs[i] + widths[i] / 2, 20)).join('');
        const sol5 = drawDots(5, 46, 16);
        const ansB = countOf(targetN);
        const ord = targetN === 1 ? '1st' : targetN === 2 ? '2nd' : targetN === 3 ? '3rd' : `${targetN}th`;
        const ruleDesc =
          kind === 'tri' ? `rows of 1, 2, 3, 4, 5 (${countOf(5)} buttons)`
          : kind === 'sq' ? `a 5 &times; 5 square (${countOf(5)} buttons)`
          : kind === 'odd' ? `an L-shape of 5 across and 5 tall (${countOf(5)} buttons)`
          : kind === 'rect' ? `a 5 &times; 6 rectangle (${countOf(5)} buttons)`
          : kind === 'plus' ? `a plus shape with 4 arms of 4 around 1 centre (${countOf(5)} buttons)`
          : kind === 'tworow' ? `2 rows of 5 (${countOf(5)} buttons)`
          : kind === 'threerow' ? `3 rows of 5 (${countOf(5)} buttons)`
          : kind === 'ushape' ? `a U-shape of 5 wide and 5 tall (${countOf(5)} buttons)`
          : `a 5 &times; 5 square plus 1 top button (${countOf(5)} buttons)`;
        const seq = Array.from({ length: targetN }, (_, i) => countOf(i + 1)).join(', ');
        return {
          promptHtml: `<p class="q-text">${name} is a seamstress and puts buttons on a tablecloth to create the following pattern.</p>`,
          diagramHtml: `<svg viewBox="0 0 304 98" width="304" height="98" aria-label="Button pattern">${boxes}${dots14}</svg>
            <p class="q-text" style="margin-top:6px;">(a) Draw the 5<sup>th</sup> button pattern on the tablecloth. (2 marks)<br>(b) Write the number of buttons used in the ${ord} pattern. (1 mark)</p>`,
          answer: { a: null, b: ansB },
          solutionHtml: `<b>Answer: (a)</b> The 5<sup>th</sup> pattern has ${ruleDesc}:<br><svg viewBox="0 0 92 70" width="92" height="70" style="border:1px solid #16a34a;background:#f0fdf4;margin:4px 0;">${sol5}</svg><br><b>(b) ${ansB} buttons</b> — Sequence: ${seq}.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [57, 69],
      variants: [
        ["Ravi",1,4,1,3,"pencil","snacks"], ["Sonia",1,3,1,5,"pen","juice"],
        ["Kevon",1,4,2,5,"book","lunch"], ["Maya",1,2,1,5,"ruler","snacks"],
        ["Devon",1,3,1,6,"folder","a drink"], ["Nadia",2,5,1,4,"notebook","fruit"],
        ["Tariq",1,2,1,6,"eraser","snacks"], ["Priya",1,4,1,6,"markers","juice"],
        ["Liam",1,5,1,2,"pencil","snacks"], ["Asha",1,3,2,9,"pen","a snack"],
        ["Kyle",1,4,3,8,"book","lunch"], ["Zara",2,5,1,3,"notebook","juice"],
        ["Joel",1,6,2,5,"ruler","snacks"], ["Tessa",1,2,1,8,"pen","fruit"],
        ["Rohan",1,3,1,4,"markers","lunch"], ["Chloe",1,5,3,10,"folder","snacks"],
        ["Meera",2,3,1,12,"compass","fruit"], ["Alicia",1,4,3,10,"sharpener","lunch"],
        ["Marcus",3,4,2,9,"ruler","snacks"], ["Kyle",1,2,2,5,"ruler","snacks"],
        ["Priya",3,8,1,12,"notebook","fruit"], ["Aiden",3,4,1,10,"folder","a drink"],
        ["Sonia",1,8,5,12,"folder","a drink"], ["Omar",1,6,1,8,"ruler","snacks"],
        ["Tessa",1,9,1,12,"markers","juice"], ["Carla",1,3,5,12,"pen","juice"],
        ["Jared",1,5,1,10,"markers","juice"], ["Rhea",1,4,1,12,"crayons","a snack"],
        ["Sonia",2,3,1,4,"book","lunch"], ["Maya",2,9,1,12,"crayons","a snack"],
        ["Brian",2,5,1,10,"compass","fruit"], ["Tariq",1,6,3,8,"folder","a drink"],
        ["Sean",1,6,1,9,"notebook","fruit"], ["Nadia",3,8,5,12,"eraser","snacks"],
        ["Sean",1,3,2,5,"ruler","snacks"], ["Dante",1,6,2,9,"eraser","snacks"],
        ["Toby",3,5,1,10,"pen","juice"], ["Priya",2,3,1,5,"ruler","snacks"],
        ["Kyle",3,4,1,12,"notebook","fruit"], ["Sunil",2,5,3,10,"diary","juice"],
        ["Anika",1,9,5,12,"sharpener","lunch"], ["Dante",1,3,3,5,"folder","a drink"],
        ["Elena",1,4,5,12,"compass","fruit"], ["Paul",1,6,1,10,"markers","juice"],
        ["Gavin",3,5,3,10,"book","lunch"], ["Zara",2,9,5,12,"compass","fruit"],
        ["Nadia",2,3,1,6,"folder","a drink"], ["Asha",1,4,1,5,"diary","juice"],
        ["Andre",1,6,3,10,"sharpener","lunch"], ["Raj",5,6,1,8,"diary","juice"],
        ["Rohan",1,2,3,8,"eraser","snacks"], ["Noah",1,2,1,9,"markers","juice"],
        ["Brian",1,2,2,9,"sharpener","lunch"], ["Leah",1,4,3,5,"pen","juice"],
        ["Colin",5,6,1,9,"pencil","snacks"], ["Andre",1,3,1,8,"eraser","snacks"],
        ["Mark",1,6,1,12,"crayons","a snack"], ["Sunil",1,2,1,10,"crayons","a snack"],
        ["Sasha",3,4,1,5,"diary","juice"], ["Tessa",2,3,1,8,"notebook","fruit"],
        ["Mark",1,3,3,8,"markers","juice"],
      ],
      render([name, n1, d1, n2, d2, i1, i2], S) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const lcd = (d1 * d2) / gcd(d1, d2);
        const spent = n1 * (lcd / d1) + n2 * (lcd / d2);
        const left = lcd - spent;
        const g = gcd(left, lcd);
        const rn = left / g, rd = lcd / g;
        const str = `${rn}/${rd}`;
        const male = [
          'Ravi','Kevon','Devon','Tariq','Liam','Kyle','Joel','Rohan','Marcus','Aiden','Jared',
          'Noah','Brian','Sunil','Derrick','Toby','Gavin','Omar','Sean','Dante','Paul','Andre',
          'Mark','Vimal','Raj','Colin','Dave','Tim','Carl','Luke','Ben','Sam','Leo','Max','Ian',
          'Roy','Jay','Eli','Kevin','Ryan','Dion','Neil','Vino','Kev','Marc','Benny','Chris','Andrew','Akil','Kieran',
        ];
        const pron = male.includes(name) ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} spends ${S.frac(n1, d1)} of ${pron} money to buy a ${i1} and ${S.frac(n2, d2)} on ${i2}. What fraction of ${pron} money is left?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — Spent: ${S.frac(n1, d1)} + ${S.frac(n2, d2)} = ${S.frac(spent, lcd)}. Left: 1 &minus; ${S.frac(spent, lcd)} = ${S.frac(left, lcd)} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction walked' },
        { key: 'b', label: '(b) Distance by bus', unit: 'km' },
      ],
      syllabusObj: [72, 83],
      variants: [
        ["Chris","Andrew",0.55,30], ["Lisa","Meera",0.65,20], ["Devon","Kyle",0.45,40],
        ["Sonia","Tara",0.75,24], ["Andre","Paul",0.35,20], ["Priya","Nadia",0.85,20],
        ["Tariq","Omar",0.6,25], ["Maya","Chloe",0.4,35], ["Liam","Sean",0.7,30],
        ["Asha","Ria",0.8,15], ["Carl","Luke",0.25,36], ["Zara","Jade",0.65,40],
        ["Rohan","Raj",0.55,20], ["Tessa","Leah",0.45,20], ["Joel","Mark",0.75,28],
        ["Kira","Nina",0.35,40], ["Aiden","Toby",0.15,20], ["Amy","Chloe",0.3,40],
        ["Marc","Marcus",0.45,60], ["Sita","Keisha",0.85,16], ["Shana","Kerry",0.3,12],
        ["Sharlene","Sara",0.45,32], ["Dana","Kayla",0.8,30], ["Brian","Paul",0.6,24],
        ["Rohan","Sean",0.75,44], ["Colin","Ian",0.2,40], ["Dana","Kayla",0.35,60],
        ["Akil","Noah",0.75,16], ["Gavin","Raj",0.2,12], ["Derrick","Mark",0.35,32],
        ["Eli","Benny",0.85,50], ["Ava","Alana",0.65,44], ["Joel","Andrew",0.25,60],
        ["Elena","Kim",0.65,16], ["Andre","Ben",0.8,36], ["Zoe","Nora",0.25,32],
        ["Ria","Rhea",0.6,30], ["Zara","Jade",0.75,50], ["Lisa","Maya",0.3,35],
        ["Alicia","Lina",0.4,24], ["Aiden","Toby",0.55,44], ["Ria","Rhea",0.15,60],
        ["Kevon","Kyle",0.55,16], ["Tanya","Carla",0.7,36], ["Nina","Sasha",0.8,25],
        ["Rohan","Sean",0.15,32], ["Max","Neil",0.65,50], ["Sam","Dion",0.85,28],
        ["Vimal","Leo",0.2,35], ["Marc","Marcus",0.3,24], ["Vino","Kieran",0.45,44],
        ["Roy","Kev",0.45,16], ["Tariq","Dave",0.6,36], ["Ryan","Ravi",0.7,25],
        ["Colin","Ian",0.4,30], ["Nadia","Leah",0.55,50], ["Dana","Kayla",0.2,24],
        ["Nina","Sasha",0.35,44], ["Anika","Rina",0.35,16], ["Ana","Tessa",0.3,30],
        ["Tanya","Carla",0.45,50],
      ],
      render([n1, n2, busDec, dist]) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const walkPct = Math.round((1 - busDec) * 100);
        const g = gcd(walkPct, 100);
        const fracStr = `${walkPct / g}/${100 / g}`;
        const busDist = Number((busDec * dist).toFixed(2));
        const male = [
          'Chris','Devon','Andre','Tariq','Liam','Carl','Rohan','Joel','Marcus','Aiden','Kyle',
          'Jared','Noah','Brian','Sunil','Derrick','Toby','Gavin','Omar','Sean','Dante','Paul',
          'Mark','Vimal','Raj','Colin','Dave','Tim','Luke','Ben','Sam','Leo','Max','Ian',
          'Roy','Jay','Eli','Kevin','Ryan','Dion','Neil','Vino','Kev','Marc','Benny','Kevon','Ravi','Andrew','Akil','Kieran',
        ];
        const pron = male.includes(n1) ? 'he' : 'she';
        const poss = pron === 'he' ? 'his' : 'her';
        return {
          promptHtml: `<p class="q-text">${n1} went to ${poss} friend ${n2}&rsquo;s birthday party. ${pron.charAt(0).toUpperCase() + pron.slice(1)} travelled ${busDec} of the distance by bus and walked the rest.</p>
            <p class="q-text">(a) What fraction of the distance did ${n1} walk? (1 mark)<br>(b) If ${pron} lives ${dist} km from ${n2}, what distance did ${pron} travel by bus? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: { str: fracStr, dec: 1 - busDec }, b: busDist },
          solutionHtml: `<b>Answer: (a) ${fracStr}</b> (1 &minus; ${busDec} = ${(1 - busDec).toFixed(2)} = ${walkPct}/100 = ${fracStr}); <b>(b) ${busDist} km</b> (${busDec} &times; ${dist} = ${busDist} km).`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ["bat",600,25], ["bat",800,25], ["bat",480,25], ["bat",520,25], ["bat",700,20], ["bat",640,25],
        ["bat",500,20], ["bat",900,20], ["bat",440,25], ["bat",750,20], ["bat",560,25], ["bat",850,20],
        ["bat",400,15], ["bat",600,15], ["bat",800,15], ["bat",720,25], ["bat",960,10], ["bat",680,20],
        ["bat",420,30], ["bat",920,10], ["bat",660,20], ["bat",880,10], ["bat",620,20], ["bat",1100,25],
        ["bat",360,30], ["bat",950,30], ["bat",840,10], ["bat",580,20], ["bat",320,30], ["bat",820,10],
        ["bat",300,30], ["bat",650,40], ["bat",540,20], ["bat",280,30], ["bat",780,10], ["bat",1000,25],
        ["bat",760,10], ["bat",240,30], ["bat",1200,40], ["bat",740,10], ["bat",960,25], ["bat",1200,15],
        ["bat",460,20], ["bat",550,40], ["bat",920,25], ["bat",680,10], ["bat",420,20], ["bat",660,10],
        ["bat",880,25], ["bat",1100,40], ["bat",620,10], ["bat",1100,15], ["bat",360,20], ["bat",840,25],
        ["bat",450,40], ["bat",950,20], ["bat",820,25], ["bat",580,10], ["bat",320,20], ["bat",300,20],
        ["bat",780,25],
      ],
      render([item, price, disc]) {
        const off = Number(((price * disc) / 100).toFixed(2));
        const ans = Number((price - off).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The cost price of a ${item} is shown in the diagram below. After a ${disc}% discount, how much will a customer pay, in dollars, for the ${item}?</p>`,
          diagramHtml: `<svg viewBox="0 0 180 132" width="168" height="124" aria-label="Cricket bat with price tag $${price.toFixed(2)}">
            <rect x="46" y="8" width="8" height="28" rx="2" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <path d="M44,36 L56,36 L64,46 L62,122 Q50,126 38,122 L36,46 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polyline points="42,38 50,58 58,38" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="60" y1="36" x2="78" y2="42" stroke="#111" stroke-width="1.1"/>
            <rect x="78" y="34" width="76" height="24" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="116" y="51" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${price.toFixed(2)}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Discount = ${disc}% of $${price} = $${off.toFixed(2)}; Customer pays $${price} &minus; $${off.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', unit: 'cm',
      syllabusObj: [160, 162],
      variants: [
        [20,10,15], [25,10,12], [20,12,10], [15,10,16], [30,10,14], [20,15,12],
        [25,8,15], [16,10,15], [24,10,12], [20,8,18], [30,12,10], [25,12,8],
        [18,10,15], [20,14,10], [25,16,9], [30,8,15], [14,12,15], [18,9,8],
        [20,14,8], [22,10,10], [24,6,12], [24,15,10], [28,16,12], [30,12,14],
        [32,8,16], [36,9,18], [36,14,7], [36,18,16], [40,6,11], [40,10,20],
        [40,15,9], [16,9,15], [18,14,15], [20,6,8], [24,16,8], [25,9,20],
        [25,14,9], [25,18,18], [28,8,12], [32,9,14], [32,18,12], [35,12,15],
        [36,6,7], [36,10,16], [40,16,7], [16,10,13], [18,6,15], [18,15,13],
        [22,16,15], [24,8,8], [25,6,9], [25,10,18], [25,15,7], [28,9,10],
        [28,18,8], [30,14,10], [32,10,12], [40,8,7], [40,12,16], [14,6,11],
        [14,10,20],
      ],
      render([L, W, H]) {
        const vol = L * W * H;
        return {
          promptHtml: `<p class="q-text">The volume of the box below is ${vol} cm&sup3;. What is its height?</p>`,
          diagramHtml: `<svg viewBox="0 0 270 128" width="256" height="122" aria-label="Cuboid box">
            <polygon points="32,42 98,14 176,34 110,62" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="32,42 110,62 110,112 32,92" fill="#f9fafb" stroke="#111" stroke-width="1.4"/>
            <polygon points="110,62 176,34 176,84 110,112" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="144" y="78" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700" transform="rotate(-22 144 78)">${vol} cm&sup3;</text>
            <text x="64" y="116" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${W} cm</text>
            <text x="158" y="112" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${L} cm</text>
            <line x1="176" y1="34" x2="218" y2="18" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="176" y1="84" x2="218" y2="68" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="198" y1="26" x2="198" y2="76" stroke="#111" stroke-width="1.3"/>
            <text x="208" y="56" font-family="Times New Roman, serif" font-size="14" font-weight="700">h</text>
          </svg>`,
          answer: H,
          solutionHtml: `<b>Answer: ${H} cm</b> — Height = Volume &divide; (Length &times; Width) = ${vol} &divide; (${L} &times; ${W}) = ${vol} &divide; ${L * W} = <b>${H} cm</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        ["Mr. Barnes",7,250,150], ["Mrs. Grant",5,280,140], ["Mr. Clarke",6,240,180],
        ["Ms. Khan",8,220,160], ["Mr. Ali",4,320,130], ["Mr. Singh",9,210,175],
        ["Mrs. Reid",7,260,190], ["Mr. Thomas",5,310,125], ["Ms. Persad",6,275,150],
        ["Mr. James",8,250,210], ["Mrs. Charles",4,295,120], ["Mr. Lewis",7,230,165],
        ["Ms. Peters",6,290,140], ["Mr. Gomez",5,340,185], ["Mrs. Joseph",9,225,175],
        ["Mr. Sammy",8,240,195], ["Mr. Singh",3,190,95], ["Mrs. Ali",4,205,120],
        ["Ms. Persad",5,220,145], ["Mr. Khan",6,235,170], ["Mrs. Grant",7,250,195],
        ["Ms. Reid",8,265,220], ["Mr. Clarke",9,280,245], ["Mrs. James",10,295,270],
        ["Ms. Paul",11,310,295], ["Mr. Lewis",12,325,320], ["Mrs. Thomas",3,340,105],
        ["Ms. Maharaj",4,355,130], ["Mr. Peters",5,370,155], ["Mrs. Ram",6,385,180],
        ["Ms. Sammy",7,190,205], ["Mr. Gomez",8,205,230], ["Mrs. Joseph",9,220,255],
        ["Ms. Charles",10,235,280], ["Mr. Baptiste",11,250,305], ["Mrs. Ford",12,265,330],
        ["Ms. King",3,280,115], ["Mr. Shaw",4,295,140], ["Mrs. Barnes",5,310,165],
        ["Ms. Vera",6,325,190], ["Mr. Lal",7,340,215], ["Mrs. Mohammed",8,355,240],
        ["Ms. Hosein",9,370,265], ["Mr. Boodram",10,385,290], ["Mrs. Seepersad",11,190,315],
        ["Ms. Rampersad",12,205,100], ["Mr. Sookdeo",3,220,125], ["Mrs. Narine",4,235,150],
        ["Ms. Maraj",5,250,175], ["Mr. Baksh",6,265,200], ["Mrs. Ramdass",7,280,225],
        ["Ms. Dookie",8,295,250], ["Mr. Jagdeo",9,310,275], ["Mrs. Kalloo",10,325,300],
        ["Ms. Lutchman",11,340,325], ["Mr. Ramlal",12,355,110], ["Mrs. Sankar",3,370,135],
        ["Ms. Deonarine",4,385,160], ["Mr. Raghunanan",5,190,185], ["Mrs. Gopaul",6,205,210],
        ["Ms. Baboolal",7,220,235],
      ],
      render([name, days, rate, gas]) {
        const rent = days * rate;
        const ans = rent + gas;
        const pron = name.startsWith('Mr.') ? 'He' : 'She';
        const obj = name.startsWith('Mr.') ? 'him' : 'her';
        return {
          promptHtml: `<p class="q-text">${name} rented a car for ${days} days at $${rate.toFixed(2)} per day. ${pron} spent $${gas.toFixed(2)} for gas. How much did it cost ${obj} altogether?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Rental: ${days} &times; $${rate} = $${rent}; Total = $${rent} + $${gas} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'number', unit: 'g',
      syllabusObj: [168, 25],
      variants: [
        [50,2,7.5,"granola bars"], [40,2,8.5,"granola bars"], [25,4,6.5,"cereal bars"],
        [50,2,9.5,"oat bars"], [20,5,7.2,"biscuits"], [25,2,12.4,"granola bars"],
        [40,2,6.25,"chocolate bars"], [50,4,4.5,"wafer bars"], [30,2,11.5,"granola bars"],
        [25,4,8.2,"protein bars"], [50,2,6.4,"fruit bars"], [20,4,9.5,"granola bars"],
        [40,5,4.25,"crackers"], [25,2,15.6,"oat bars"], [50,2,8.8,"cereal bars"],
        [30,4,5.5,"granola bars"], [25,4,13.5,"protein bars"], [30,3,7.5,"fruit bars"],
        [40,2,13.5,"protein bars"], [50,6,6.8,"nut bars"], [60,3,8.4,"nut bars"],
        [20,3,12.5,"chocolate bars"], [20,4,6.8,"chocolate bars"], [20,6,11.2,"cereal bars"],
        [25,2,14.4,"biscuits"], [25,5,5.2,"nut bars"], [40,3,5.2,"biscuits"],
        [50,2,11.2,"fruit bars"], [50,3,5.5,"oat bars"], [60,6,4.5,"chocolate bars"],
        [20,5,6.4,"protein bars"], [20,6,16.5,"wafer bars"], [30,4,4.5,"wafer bars"],
        [40,3,10.5,"crackers"], [40,6,9.2,"crackers"], [50,2,16.5,"crackers"],
        [20,3,7.25,"nut bars"], [25,2,9.2,"oat bars"], [30,3,15.5,"fruit bars"],
        [30,6,6.25,"chocolate bars"], [60,2,6.25,"protein bars"], [60,3,8.5,"biscuits"],
        [25,6,7.5,"crackers"], [40,4,7.5,"protein bars"], [50,3,13.5,"protein bars"],
        [20,5,14.4,"chocolate bars"], [25,4,8.4,"wafer bars"], [30,4,12.5,"granola bars"],
        [30,5,6.8,"crackers"], [40,2,8.4,"wafer bars"], [50,4,5.2,"biscuits"],
        [60,3,11.2,"oat bars"], [60,4,5.5,"nut bars"], [30,2,5.5,"oat bars"],
        [30,6,6.4,"wafer bars"], [40,5,4.5,"fruit bars"], [50,4,10.5,"crackers"],
        [60,2,6.4,"fruit bars"], [20,2,10.5,"chocolate bars"], [20,5,9.2,"crackers"],
        [25,6,15.5,"crackers"],
      ],
      render([packs, perPack, barMass, item]) {
        const totBars = packs * perPack;
        const totMass = Math.round(totBars * barMass);
        const wNum = { 2: 'TWO', 3: 'THREE', 4: 'FOUR', 5: 'FIVE', 6: 'SIX' }[perPack] || String(perPack);
        return {
          promptHtml: `<p class="q-text">The mass of ${packs} packets of ${item} is ${totMass} grams. There are ${wNum} ${item} in ONE packet. What is the mass of ONE bar?</p>`,
          diagramHtml: '',
          answer: barMass,
          solutionHtml: `<b>Answer: ${barMass} g</b> — Total bars = ${packs} &times; ${perPack} = ${totBars}; Mass of 1 bar = ${totMass} &divide; ${totBars} = <b>${barMass} g</b>.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'number', unit: 'm²',
      syllabusObj: [152, 154],
      variants: [
        ["Mr. Shaw",13,12,3,3], ["Mrs. Ali",15,12,3,4], ["Mr. King",14,10,2,3],
        ["Ms. Khan",16,12,4,3], ["Mr. Singh",12,11,3,2], ["Mrs. Reid",18,14,4,4],
        ["Mr. Grant",15,11,3,3], ["Mr. James",16,10,2,4], ["Mrs. Paul",14,12,3,4],
        ["Mr. Clarke",17,12,3,3], ["Ms. Lewis",13,10,2,3], ["Mr. Ram",15,14,4,3],
        ["Mrs. Ford",12,10,2,2], ["Mr. Peters",18,12,3,5], ["Ms. Sammy",14,13,3,3],
        ["Mr. Gomez",16,14,4,4], ["Mrs. Charles",21,14,5,2], ["Mr. Boodram",17,12,5,2],
        ["Ms. Chadee",23,20,5,2], ["Mr. Khan",13,10,5,2], ["Ms. Boodram",22,13,3,4],
        ["Mr. Thomas",20,18,2,3], ["Mr. Reid",24,19,3,4], ["Mr. Lal",16,16,2,3],
        ["Mrs. Paul",20,16,4,5], ["Mrs. Barnes",16,14,4,5], ["Ms. Singh",19,18,4,5],
        ["Ms. Persad",12,12,4,5], ["Mrs. Lutchman",23,13,2,3], ["Ms. Lewis",20,17,5,2],
        ["Ms. Vera",16,15,5,2], ["Mr. Jagdeo",18,13,2,3], ["Mr. Ali",19,19,5,2],
        ["Ms. Jagdeo",23,11,4,5], ["Ms. Paul",14,11,2,3], ["Mr. Ford",21,16,3,4],
        ["Ms. Rampersad",17,14,3,4], ["Mrs. Ramdass",18,11,4,5], ["Ms. Reid",13,12,3,4],
        ["Mr. Kalloo",23,12,5,2], ["Ms. Dookie",18,12,5,2], ["Mrs. Persad",20,10,2,3],
        ["Mrs. Harripersad",24,11,3,4], ["Mrs. James",14,10,5,2], ["Ms. Baboolal",19,12,2,3],
        ["Ms. Sookdeo",22,16,2,3], ["Mr. Peters",15,10,2,3], ["Mr. Raghunanan",19,10,4,5],
        ["Mr. Seepersad",22,14,4,5], ["Mrs. Maharaj",20,19,3,4], ["Mrs. Clarke",24,20,4,5],
        ["Mrs. Gopaul",19,11,5,2], ["Mrs. Rampersad",22,15,5,2], ["Ms. Ramlal",23,14,3,4],
        ["Mr. Barnes",21,19,2,3], ["Ms. Maraj",17,17,2,3], ["Mrs. Kalloo",18,14,3,4],
        ["Mrs. King",21,17,4,5], ["Mr. Sookdeo",17,15,4,5], ["Mr. Clarke",13,13,4,5],
        ["Mrs. Singh",24,14,2,3],
      ],
      render([name, W, H, topS, leftS]) {
        const total = W * H;
        const poolW = W - leftS, poolH = H - topS;
        const poolA = poolW * poolH;
        const ans = total - poolA;
        return {
          promptHtml: `<p class="q-text">Below is a diagram of ${name}&rsquo;s backyard showing lawn and pool.</p>`,
          diagramHtml: `<svg viewBox="0 0 296 176" width="286" height="170" aria-label="Backyard lawn and swimming pool">
            <rect x="64" y="24" width="150" height="126" fill="#ecfdf5" stroke="#111" stroke-width="1.5"/>
            <rect x="108" y="64" width="106" height="86" fill="#e0f2fe" stroke="#111" stroke-width="1.4"/>
            <text x="139" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${W} m</text>
            <text x="54" y="92" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${H} m</text>
            <text x="224" y="48" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${topS} m</text>
            <text x="86" y="166" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${leftS} m</text>
            <text x="28" y="46" font-family="Times New Roman, serif" font-size="13" font-weight="700">Lawn</text>
            <line x1="58" y1="42" x2="78" y2="42" stroke="#111" stroke-width="1.1"/>
            <text x="161" y="104" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Swimming</text>
            <text x="161" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">pool</text>
          </svg>
          <p class="q-text" style="margin-top:4px;">Calculate the area of ${name}&rsquo;s lawn.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m&sup2;</b> — Total backyard = ${W} &times; ${H} = ${total} m&sup2;. Pool = (${W}&minus;${leftS}) &times; (${H}&minus;${topS}) = ${poolW} &times; ${poolH} = ${poolA} m&sup2;. Lawn = ${total} &minus; ${poolA} = <b>${ans} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Distance from beginning of track A', unit: 'km' },
        { key: 'b', label: '(b) Length of track B', unit: 'km' },
      ],
      syllabusObj: [137, 19],
      variants: [
        ["Keisha",25,5,15], ["Devon",30,6,14], ["Sonia",24,7,18],
        ["Tariq",28,8,12], ["Priya",20,4,16], ["Marcus",32,9,17],
        ["Nadia",26,6,19], ["Liam",35,10,15], ["Tessa",22,5,13],
        ["Rohan",40,12,18], ["Maya",27,8,16], ["Andre",36,7,11],
        ["Chloe",29,9,14], ["Dante",34,6,12], ["Meera",23,5,17],
        ["Colin",38,8,20], ["Jared",30,5,16], ["Kayla",28,3,10],
        ["Nadia",18,9,23], ["Shania",44,11,24], ["Leah",42,9,18],
        ["Carla",38,5,20], ["Maya",40,7,12], ["Nina",22,11,27],
        ["Mark",36,3,14], ["Zara",20,9,21], ["Marcus",48,7,16],
        ["Rina",44,3,18], ["Rhea",46,5,10], ["Aiden",28,9,25],
        ["Brian",30,11,17], ["Elena",26,7,19], ["Meera",22,3,21],
        ["Dana",24,5,13], ["Nadia",38,11,21], ["Dante",34,7,23],
        ["Colin",36,9,15], ["Derrick",32,5,17], ["Liam",30,3,11],
        ["Tara",46,11,25], ["Priya",18,7,18], ["Kira",44,9,19],
        ["Anika",40,5,21], ["Ria",42,7,13], ["Shania",24,11,28],
        ["Tim",38,3,15], ["Leah",22,9,22], ["Maya",20,7,16],
        ["Alicia",46,3,19], ["Devon",48,5,11], ["Noah",30,9,26],
        ["Omar",32,11,18], ["Marcus",28,7,20], ["Rhea",26,5,14],
        ["Rina",24,3,8], ["Chloe",40,11,22], ["Raj",36,7,24],
        ["Priya",38,9,16], ["Sean",34,5,18], ["Sunil",32,3,12],
        ["Kyle",48,11,26],
      ],
      render([name, lenA, fromEndA, fromEndB]) {
        const ansA = lenA - fromEndA;
        const ansB = ansA + fromEndB;
        const fem = [
          'Keisha','Sonia','Priya','Nadia','Tessa','Maya','Chloe','Meera','Carla','Anika',
          'Zara','Asha','Ria','Leah','Nina','Rina','Dana','Jade','Kira','Shania','Alicia',
          'Rhea','Elena','Sasha','Tara','Kayla','Sita','Mala','Lia','Lina','Ava','Kim','Mia',
          'Tia','Zoe','Roseanna','Pam','Sharlene','Alana','Shana','Marian','Tanya','Nora','Mina','Toya','Ana','Sara','Lisa','Kerry','Amy',
        ];
        const pron = fem.includes(name) ? 'She' : 'He';
        return {
          promptHtml: `<p class="q-text">The diagram shows TWO walking tracks, A and B. ${name} is at point <b>k</b> on track A, ${fromEndA} km from the end.</p>`,
          diagramHtml: `<svg viewBox="0 0 230 162" width="222" height="156" aria-label="Walking tracks A and B">
            <rect x="74" y="48" width="26" height="82" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <rect x="136" y="18" width="26" height="112" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="87" y="43" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">End</text>
            <text x="149" y="13" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">End</text>
            <text x="87" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Beginning</text>
            <text x="87" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Track A</text>
            <text x="149" y="143" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Beginning</text>
            <text x="149" y="156" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">Track B</text>
            <line x1="60" y1="48" x2="60" y2="130" stroke="#111" stroke-width="1.2"/>
            <text x="54" y="93" text-anchor="end" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lenA} km</text>
            <circle cx="82" cy="64" r="3" fill="#111"/>
            <text x="90" y="68" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">k</text>
            <line x1="97" y1="64" x2="146" y2="64" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <polyline points="140,60 146,64 140,68" fill="none" stroke="#111" stroke-width="1.2"/>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) How far is ${name} from the beginning of track A? (1 mark)<br>(b) ${pron} moves horizontally to track B and is now ${fromEndB} km from the end of track B. What is the length of track B? (2 marks)</p>`,
          answer: { a: ansA, b: ansB },
          solutionHtml: `<b>Answer: (a) ${ansA} km</b> (${lenA} &minus; ${fromEndA} = ${ansA} km); <b>(b) ${ansB} km</b> (still ${ansA} km from the beginning, plus ${fromEndB} km to the end = ${ansA} + ${fromEndB} = <b>${ansB} km</b>).`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of 1 kg (Vendor 1)', prefix: '$' },
        { key: 'b', label: '(b) Cheaper vendor' },
      ],
      syllabusObj: [169, 97],
      variants: [
        ["Mr. Singh",2.5,250,"Mrs. Vera",3,2,"potatoes"],
        ["Mr. Ali",2.25,250,"Mrs. Khan",4,2,"tomatoes"],
        ["Mr. Grant",3,250,"Mrs. Reid",5.5,2,"onions"],
        ["Mr. Paul",2,250,"Mrs. Charles",4.5,2,"carrots"],
        ["Mr. Clarke",2.75,250,"Mrs. Lewis",5,2,"potatoes"],
        ["Mr. James",1.8,250,"Mrs. Peters",4.2,2,"pumpkins"],
        ["Mr. Ram",3.5,250,"Mrs. Sammy",6,2,"yams"],
        ["Mr. Gomez",2.4,250,"Mrs. Ford",5.2,2,"potatoes"],
        ["Mr. Singh",2.6,250,"Mrs. Persad",4.8,2,"carrots"],
        ["Mr. Thomas",1.75,250,"Mrs. Joseph",3.9,2,"onions"],
        ["Mr. Maharaj",3.25,250,"Mrs. Ali",5.75,2,"tomatoes"],
        ["Mr. King",2.2,250,"Mrs. Grant",4.75,2,"potatoes"],
        ["Mr. Shaw",2.8,250,"Mrs. Clarke",5.1,2,"yams"],
        ["Mr. Barnes",1.9,250,"Mrs. James",4.1,2,"carrots"],
        ["Mr. Lewis",3.1,250,"Mrs. Vera",5.8,2,"potatoes"],
        ["Mr. Reid",2.1,250,"Mrs. Khan",4.6,2,"tomatoes"],
        ["Mr. Singh",2,250,"Mrs. Ram",4.25,2,"potatoes"],
        ["Mr. Ali",1.9,200,"Mrs. Sammy",1.7,5,"tomatoes"],
        ["Mr. Persad",5.5,500,"Mrs. Gomez",3.15,4,"onions"],
        ["Mr. Khan",1.1,100,"Mrs. Joseph",4.5,2,"carrots"],
        ["Mr. Grant",3.15,250,"Mrs. Charles",2.6,5,"pumpkins"],
        ["Mr. Reid",2.8,200,"Mrs. Baptiste",3.25,4,"yams"],
        ["Mr. Clarke",7,500,"Mrs. Ford",7.75,2,"dasheen"],
        ["Mr. James",0.85,100,"Mrs. King",1.3,5,"cabbage"],
        ["Mr. Paul",2.5,250,"Mrs. Shaw",2.65,4,"sweet peppers"],
        ["Mr. Lewis",2,200,"Mrs. Barnes",4.5,2,"christophene"],
        ["Mr. Thomas",5.75,500,"Mrs. Vera",2.6,5,"potatoes"],
        ["Mr. Maharaj",1.3,100,"Mrs. Lal",2.75,4,"tomatoes"],
        ["Mr. Peters",3.25,250,"Mrs. Mohammed",6.75,2,"onions"],
        ["Mr. Ram",2.9,200,"Mrs. Hosein",2.7,5,"carrots"],
        ["Mr. Sammy",4.5,500,"Mrs. Boodram",2.65,4,"pumpkins"],
        ["Mr. Gomez",0.9,100,"Mrs. Seepersad",3.5,2,"yams"],
        ["Mr. Joseph",2.65,250,"Mrs. Rampersad",2.2,5,"dasheen"],
        ["Mr. Charles",2.4,200,"Mrs. Sookdeo",2.75,4,"cabbage"],
        ["Mr. Baptiste",6,500,"Mrs. Narine",6.75,2,"sweet peppers"],
        ["Mr. Ford",1.35,100,"Mrs. Maraj",2.3,5,"christophene"],
        ["Mr. King",3.75,250,"Mrs. Baksh",3.9,4,"potatoes"],
        ["Mr. Shaw",1.6,200,"Mrs. Ramdass",3.5,2,"tomatoes"],
        ["Mr. Barnes",4.75,500,"Mrs. Dookie",2.2,5,"onions"],
        ["Mr. Vera",1.1,100,"Mrs. Jagdeo",2.25,4,"carrots"],
        ["Mr. Lal",2.75,250,"Mrs. Kalloo",5.75,2,"pumpkins"],
        ["Mr. Mohammed",2.5,200,"Mrs. Lutchman",2.3,5,"yams"],
        ["Mr. Hosein",7,500,"Mrs. Ramlal",3.9,4,"dasheen"],
        ["Mr. Boodram",1.4,100,"Mrs. Sankar",6,2,"cabbage"],
        ["Mr. Seepersad",2.15,250,"Mrs. Deonarine",1.8,5,"sweet peppers"],
        ["Mr. Rampersad",2,200,"Mrs. Raghunanan",2.25,4,"christophene"],
        ["Mr. Sookdeo",5,500,"Mrs. Gopaul",5.75,2,"potatoes"],
        ["Mr. Narine",1.15,100,"Mrs. Baboolal",1.9,5,"tomatoes"],
        ["Mr. Maraj",3.25,250,"Mrs. Chadee",3.4,4,"onions"],
        ["Mr. Baksh",2.6,200,"Mrs. Dhanraj",6,2,"carrots"],
        ["Mr. Ramdass",7.25,500,"Mrs. Harripersad",3.2,5,"pumpkins"],
        ["Mr. Dookie",0.9,100,"Mrs. Sookram",1.75,4,"yams"],
        ["Mr. Jagdeo",2.25,250,"Mrs. Roopnarine",4.75,2,"dasheen"],
        ["Mr. Kalloo",2.1,200,"Mrs. Singh",1.9,5,"cabbage"],
        ["Mr. Lutchman",6,500,"Mrs. Ali",3.4,4,"sweet peppers"],
        ["Mr. Ramlal",1.2,100,"Mrs. Persad",5,2,"christophene"],
        ["Mr. Sankar",3.4,250,"Mrs. Khan",2.8,5,"potatoes"],
        ["Mr. Deonarine",3,200,"Mrs. Grant",3.5,4,"tomatoes"],
        ["Mr. Raghunanan",4,500,"Mrs. Reid",4.75,2,"onions"],
        ["Mr. Gopaul",0.95,100,"Mrs. Clarke",1.5,5,"carrots"],
        ["Mr. Baboolal",2.75,250,"Mrs. James",2.9,4,"pumpkins"],
      ],
      render([v1, p1, g1, v2, p2, d2, veg], S) {
        const kg1 = Number(((1000 / g1) * p1).toFixed(2));
        const kg2 = Number((d2 * p2).toFixed(2));
        const cheaper = kg1 < kg2 ? v1 : v2;
        const lastWord = cheaper.split(' ').pop();
        const acc = [cheaper, cheaper.replace('.', ''), `${cheaper}'s`, `${cheaper.replace('.', '')}'s`, lastWord];
        return {
          promptHtml: `<div style="display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin:6px 0 10px;">
            <div style="border:3px double #111;padding:10px 16px;text-align:center;min-width:142px;">
              <b>${v1}&rsquo;s<br>${veg.charAt(0).toUpperCase() + veg.slice(1)}</b>
              <div style="margin-top:8px;">$${p1.toFixed(2)} per ${g1} g</div>
            </div>
            <div style="border:3px dotted #111;padding:10px 16px;text-align:center;min-width:142px;">
              <b>${v2}&rsquo;s<br>${veg.charAt(0).toUpperCase() + veg.slice(1)}</b>
              <div style="margin-top:8px;">$${p2.toFixed(2)} per ${S.frac(1, d2)} kg</div>
            </div>
          </div>
          <p class="q-text">The signs above were displayed by two vendors.<br>(a) What will be the cost of 1 kg of ${v1}&rsquo;s ${veg}? (2 marks)<br>(b) Which vendor is selling ${veg} cheaper? (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: kg1, b: acc },
          solutionHtml: `<b>Answer: (a) $${kg1.toFixed(2)}</b> (1 kg = 1000 g = ${1000 / g1} &times; ${g1} g &rarr; ${1000 / g1} &times; $${p1.toFixed(2)} = $${kg1.toFixed(2)}); <b>(b) ${cheaper}</b> (${v2}: ${d2} &times; $${p2.toFixed(2)} = $${kg2.toFixed(2)}/kg vs ${v1}: $${kg1.toFixed(2)}/kg).`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Minute hand points to number' },
        { key: 'b', label: '(b) Angle turned', unit: 'degrees' },
      ],
      syllabusObj: [171, 126],
      variants: [
        ["Roseanna",8,25], ["Devon",7,20], ["Sonia",8,35], ["Tariq",9,15], ["Priya",7,30], ["Liam",8,40],
        ["Maya",7,45], ["Kyle",8,10], ["Nadia",9,25], ["Rohan",7,50], ["Tessa",8,55], ["Andre",9,35],
        ["Chloe",7,15], ["Dante",8,30], ["Meera",9,20], ["Colin",7,40], ["Tessa",6,25], ["Chloe",6,45],
        ["Kayla",8,15], ["Sunil",9,10], ["Omar",9,30], ["Paul",9,50], ["Mark",10,5], ["Dave",10,25],
        ["Priya",10,45], ["Chloe",11,20], ["Leah",11,40], ["Sonia",6,10], ["Anika",6,30], ["Meera",6,50],
        ["Ria",7,5], ["Dana",7,25], ["Devon",8,20], ["Andre",9,55], ["Vimal",10,10], ["Tim",10,30],
        ["Nadia",10,50], ["Anika",11,5], ["Meera",11,25], ["Nina",11,45], ["Priya",6,15], ["Maya",6,35],
        ["Asha",6,55], ["Leah",7,10], ["Sasha",8,5], ["Jared",8,45], ["Sean",9,40], ["Raj",10,15],
        ["Carla",10,35], ["Tessa",10,55], ["Maya",11,10], ["Asha",11,30], ["Rina",11,50], ["Nadia",6,20],
        ["Zara",6,40], ["Kira",7,35], ["Elena",7,55], ["Rohan",8,50], ["Brian",9,5], ["Dante",9,45],
        ["Colin",10,20],
      ],
      render([name, sh, mins], S) {
        const num = mins / 5;
        const deg = mins * 6;
        const fem = [
          'Roseanna','Sonia','Priya','Maya','Nadia','Tessa','Chloe','Meera','Carla','Anika',
          'Zara','Asha','Ria','Leah','Nina','Rina','Dana','Jade','Kira','Shania','Alicia',
          'Rhea','Elena','Sasha','Tara','Kayla','Sita','Mala','Lia','Lina','Ava','Kim','Mia',
          'Tia','Zoe','Keisha','Pam','Sharlene','Alana','Shana','Marian','Tanya','Nora','Mina','Toya','Ana','Sara','Lisa','Kerry','Amy',
        ];
        const pron = fem.includes(name) ? 'She' : 'He';
        const solClock = S.analogClock(sh, mins, `Arrival time (${sh}:${String(mins).padStart(2, '0')})`);
        return {
          promptHtml: `<p class="q-text">${name} left home at the time shown on the clock below. ${pron} arrived at school ${mins} minutes later.</p>
            <p class="q-text">(a) On the same clock, draw the new position of the minute hand when ${pron.toLowerCase()} arrived at school (enter the clock number it points to). (1 mark)</p>`,
          diagramHtml: `${S.analogClock(sh, 0)}
            <p class="q-text" style="margin-top:6px;">(b) Through what angle did the minute hand turn? (1 mark)</p>`,
          answer: { a: [String(num), `${sh}:${String(mins).padStart(2, '0')}`], b: deg },
          solutionHtml: `<b>Answer: (a) ${num}</b> (at ${sh}:${String(mins).padStart(2, '0')}); <b>(b) ${deg}&deg;</b> (${mins} min = ${num} five-minute intervals &times; 30&deg; = <b>${deg}&deg;</b>).<div style="margin-top:6px;">${solClock}</div>`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [124, 125],
      variants: [
        ["equilateral triangle",10,10,3], ["equilateral triangle",8,8,3], ["equilateral triangle",12,12,3],
        ["equilateral triangle",6,6,3], ["isosceles triangle",10,6,1], ["isosceles triangle",12,8,1],
        ["isosceles triangle",9,5,1], ["square",8,8,4], ["square",10,10,4],
        ["square",12,12,4], ["rectangle",12,7,2], ["rectangle",14,8,2],
        ["rectangle",10,6,2], ["rhombus",9,9,2], ["regular pentagon",7,7,5],
        ["regular hexagon",6,6,6], ["equilateral triangle",7,7,3], ["equilateral triangle",9,9,3],
        ["equilateral triangle",11,11,3], ["equilateral triangle",14,14,3], ["isosceles triangle",8,5,1],
        ["isosceles triangle",11,7,1], ["isosceles triangle",13,8,1], ["isosceles triangle",15,10,1],
        ["square",6,6,4], ["square",9,9,4], ["square",11,11,4],
        ["square",14,14,4], ["rectangle",9,5,2], ["rectangle",11,6,2],
        ["rectangle",15,9,2], ["rectangle",16,10,2], ["rhombus",7,7,2],
        ["rhombus",11,11,2], ["rhombus",13,13,2], ["regular pentagon",5,5,5],
        ["regular pentagon",8,8,5], ["regular pentagon",10,10,5], ["regular hexagon",5,5,6],
        ["regular hexagon",8,8,6], ["regular hexagon",10,10,6], ["kite",6,10,1],
        ["kite",7,12,1], ["kite",8,13,1], ["kite",9,14,1],
        ["isosceles trapezium",7,6,1], ["isosceles trapezium",8,7,1], ["isosceles trapezium",9,8,1],
        ["isosceles trapezium",10,8,1], ["parallelogram",12,7,0], ["parallelogram",14,8,0],
        ["parallelogram",10,6,0], ["scalene triangle",7,9,0], ["scalene triangle",8,11,0],
        ["scalene triangle",6,10,0], ["semicircle",10,10,1], ["semicircle",14,14,1],
        ["semicircle",12,12,1], ["regular heptagon",6,6,7], ["regular octagon",5,5,8],
        ["regular octagon",8,8,8],
      ],
      render([shape, a, b, count]) {
        let baseSvg = '', symLines = '';
        if (shape === 'equilateral triangle') {
          baseSvg = `<polygon points="100,18 36,128 164,128" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="58" y="72" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="142" y="72" font-size="13" font-weight="700">${a} cm</text>
            <text x="100" y="146" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="8" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="28" y1="133" x2="140" y2="68" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="172" y1="133" x2="60" y2="68" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'isosceles triangle') {
          baseSvg = `<polygon points="100,16 54,128 146,128" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="68" y="74" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="132" y="74" font-size="13" font-weight="700">${a} cm</text>
            <text x="100" y="146" text-anchor="middle" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = `<line x1="100" y1="8" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'scalene triangle') {
          const c = a + b - 3;
          baseSvg = `<polygon points="74,22 34,128 172,128" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="48" y="74" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="134" y="74" font-size="13" font-weight="700">${b} cm</text>
            <text x="104" y="146" text-anchor="middle" font-size="13" font-weight="700">${c} cm</text>`;
          symLines = '';
        } else if (shape === 'square') {
          baseSvg = `<rect x="52" y="26" width="96" height="96" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="140" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>
            <text x="156" y="78" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="16" x2="100" y2="132" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="42" y1="74" x2="158" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="44" y1="18" x2="156" y2="130" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="156" y1="18" x2="44" y2="130" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'rectangle') {
          baseSvg = `<rect x="36" y="36" width="128" height="76" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="130" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>
            <text x="172" y="78" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = `<line x1="100" y1="26" x2="100" y2="122" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="26" y1="74" x2="174" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'rhombus') {
          baseSvg = `<polygon points="100,18 156,74 100,130 44,74" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="136" y="44" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="10" x2="100" y2="138" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>
            <line x1="34" y1="74" x2="166" y2="74" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'kite') {
          baseSvg = `<polygon points="100,14 148,58 100,134 52,58" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="134" y="34" font-size="13" font-weight="700">${a} cm</text>
            <text x="134" y="106" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = `<line x1="100" y1="6" x2="100" y2="144" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'isosceles trapezium') {
          baseSvg = `<polygon points="64,34 136,34 166,120 34,120" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="26" text-anchor="middle" font-size="13" font-weight="700">${b} cm</text>
            <text x="100" y="138" text-anchor="middle" font-size="13" font-weight="700">${b + 4} cm</text>
            <text x="40" y="78" text-anchor="end" font-size="13" font-weight="700">${a} cm</text>
            <text x="160" y="78" font-size="13" font-weight="700">${a} cm</text>`;
          symLines = `<line x1="100" y1="20" x2="100" y2="132" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else if (shape === 'parallelogram') {
          baseSvg = `<polygon points="56,36 168,36 144,116 32,116" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="112" y="28" text-anchor="middle" font-size="13" font-weight="700">${a} cm</text>
            <text x="164" y="82" font-size="13" font-weight="700">${b} cm</text>`;
          symLines = '';
        } else if (shape === 'semicircle') {
          baseSvg = `<path d="M40,112 A60,60 0 0 1 160,112 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="132" text-anchor="middle" font-size="13" font-weight="700">Diameter = ${a} cm</text>`;
          symLines = `<line x1="100" y1="38" x2="100" y2="122" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="5,3"/>`;
        } else {
          const sides = shape.includes('pentagon') ? 5 : shape.includes('hexagon') ? 6 : shape.includes('heptagon') ? 7 : 8;
          const pts = [];
          for (let i = 0; i < sides; i++) {
            const ang = (i * 2 * Math.PI) / sides - Math.PI / 2;
            pts.push(`${(100 + 54 * Math.cos(ang)).toFixed(1)},${(76 + 54 * Math.sin(ang)).toFixed(1)}`);
            if (sides % 2 === 1 || i < sides / 2) {
              symLines += `<line x1="${(100 + 62 * Math.cos(ang)).toFixed(1)}" y1="${(76 + 62 * Math.sin(ang)).toFixed(1)}" x2="${(100 - 62 * Math.cos(ang)).toFixed(1)}" y2="${(76 - 62 * Math.sin(ang)).toFixed(1)}" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,3"/>`;
            }
            if (sides % 2 === 0 && i < sides / 2) {
              const midAng = ang + Math.PI / sides;
              symLines += `<line x1="${(100 + 62 * Math.cos(midAng)).toFixed(1)}" y1="${(76 + 62 * Math.sin(midAng)).toFixed(1)}" x2="${(100 - 62 * Math.cos(midAng)).toFixed(1)}" y2="${(76 - 62 * Math.sin(midAng)).toFixed(1)}" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="5,3"/>`;
            }
          }
          baseSvg = `<polygon points="${pts.join(' ')}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <text x="100" y="148" text-anchor="middle" font-size="13" font-weight="700">Each side = ${a} cm</text>`;
        }
        const art = /^[aeiou]/.test(shape) ? 'an' : 'a';
        const noun = shape.includes('triangle') ? 'triangle' : 'shape';
        return {
          promptHtml: `<p class="q-text">The ${noun} below is ${art} ${shape}.</p>`,
          diagramHtml: `<svg viewBox="0 0 210 156" width="200" height="148" aria-label="${shape}">${baseSvg}</svg>
            <p class="q-text" style="margin-top:4px;">Draw (or state and describe) the lines of symmetry.</p>`,
          answer: null,
          solutionHtml: `<b>Model Answer (2 marks):</b> A ${shape} has <b>${count}</b> line${count === 1 ? '' : 's'} of symmetry:<br><svg viewBox="0 0 210 156" width="180" height="134">${baseSvg}${symLines}</svg>`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw image on grid (self-check)' },
        { key: 'b', label: '(b) Name the movement' },
      ],
      syllabusObj: [123, 125],
      variants: [
        [[[5,1],[3,2],[2,5],[5,5]]], [[[5,1],[2,2],[3,5],[5,5]]], [[[5,1],[2,3],[3,6],[5,5]]],
        [[[5,1],[3,1],[2,4],[5,5]]], [[[5,2],[2,2],[1,5],[5,5]]], [[[5,1],[2,1],[3,4],[5,6]]],
        [[[5,1],[3,2],[1,4],[4,6],[5,6]]], [[[5,1],[2,3],[2,5],[5,5]]], [[[5,2],[3,1],[1,4],[5,5]]],
        [[[5,1],[4,2],[1,3],[2,6],[5,5]]], [[[5,1],[2,2],[2,6],[5,4]]], [[[5,1],[3,3],[1,5],[5,5]]],
        [[[5,2],[1,2],[3,5],[5,6]]], [[[5,1],[3,1],[1,3],[3,6],[5,6]]], [[[5,1],[2,4],[4,6],[5,6]]],
        [[[5,1],[4,1],[2,3],[2,5],[5,5]]], [[[5,0],[1,1],[2,3],[5,4]]], [[[5,0],[1,1],[4,6],[5,7]]],
        [[[5,1],[2,2],[4,5],[5,6]]], [[[5,2],[3,3],[4,4],[5,5]]], [[[5,2],[2,3],[1,5],[5,6]]],
        [[[5,1],[4,1],[2,3],[4,6],[5,6]]], [[[5,1],[3,1],[4,3],[3,6],[5,6]]], [[[5,2],[1,3],[2,5],[5,6]]],
        [[[5,0],[4,1],[2,6],[5,7]]], [[[5,0],[3,1],[1,3],[5,4]]], [[[5,0],[3,1],[3,6],[5,7]]],
        [[[5,1],[4,2],[3,5],[5,6]]], [[[5,0],[2,1],[2,3],[5,4]]], [[[5,0],[2,1],[4,6],[5,7]]],
        [[[5,1],[3,2],[4,5],[5,6]]], [[[5,1],[2,2],[1,6],[5,7]]], [[[5,2],[4,3],[4,4],[5,5]]],
        [[[5,2],[3,3],[1,5],[5,6]]], [[[5,0],[1,1],[3,3],[5,4]]], [[[5,1],[1,2],[2,6],[5,7]]],
        [[[5,2],[2,3],[2,5],[5,6]]], [[[5,1],[4,1],[3,3],[4,6],[5,6]]], [[[5,2],[1,3],[3,5],[5,6]]],
        [[[5,0],[4,1],[1,3],[5,4]]], [[[5,0],[4,1],[3,6],[5,7]]], [[[5,0],[3,1],[2,3],[5,4]]],
        [[[5,0],[3,1],[4,6],[5,7]]], [[[5,1],[3,2],[1,6],[5,7]]], [[[5,2],[4,3],[1,5],[5,6]]],
        [[[5,0],[2,1],[3,3],[5,4]]], [[[5,2],[3,3],[2,5],[5,6]]], [[[5,0],[1,1],[4,3],[5,4]]],
        [[[5,1],[1,2],[3,6],[5,7]]], [[[5,2],[2,3],[3,5],[5,6]]], [[[5,2],[1,3],[4,5],[5,6]]],
        [[[5,0],[4,1],[2,3],[5,4]]], [[[5,0],[4,1],[4,6],[5,7]]], [[[5,1],[4,2],[1,6],[5,7]]],
        [[[5,0],[3,1],[3,3],[5,4]]], [[[5,1],[3,2],[2,6],[5,7]]], [[[5,2],[4,3],[2,5],[5,6]]],
        [[[5,0],[2,1],[4,3],[5,4]]], [[[5,0],[1,1],[1,4],[5,5]]], [[[5,1],[2,2],[1,3],[5,4]]],
        [[[5,1],[2,2],[3,6],[5,7]]],
      ],
      render([pts]) {
        const cols = 10, rows = 7, cell = 24, ox = 16, oy = 22;
        const ref = pts.map(([c, r]) => [10 - c, r]);
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toPts = (arr) => arr.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const mx = ox + 5 * cell;
        const baseSvg = (withSol) => `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell + 14}" width="272" height="222" aria-label="Mirror line reflection grid">
          ${g}
          <line x1="${mx}" y1="${oy - 10}" x2="${mx}" y2="${oy + rows * cell + 12}" stroke="#111" stroke-width="2" stroke-dasharray="6,3"/>
          <text x="${mx}" y="${oy - 12}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
          <text x="${mx}" y="${oy + rows * cell + 24}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
          <text x="${ox + 2.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Object</text>
          <text x="${ox + 7.5 * cell}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Image</text>
          <polygon points="${toPts(pts)}" fill="#d1d5db" stroke="#111" stroke-width="1.6"/>
          ${withSol ? `<polygon points="${toPts(ref)}" fill="rgba(22,163,74,0.28)" stroke="#16a34a" stroke-width="2"/>` : ''}
        </svg>`;
        return {
          promptHtml: '',
          diagramHtml: `${baseSvg(false)}
            <p class="q-text" style="margin-top:6px;">The line AB is a mirror line.<br>(a) Draw the image of the object on the grid above. (2 marks)<br>(b) Name the movement. (1 mark)</p>`,
          answer: { a: null, b: ['reflection', 'flip'] },
          solutionHtml: `<b>Answer: (a)</b> Reflected image vertices ${ref.map(([c, r]) => `(${c},${r})`).join(', ')}:<br>${baseSvg(true)}<br><b>(b) Reflection</b> (or flip).`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Draw net (self-check)' },
        { key: 'b', label: '(b) Number of faces' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ["Maya","square-based pyramid",5], ["Devon","triangular-based pyramid",4],
        ["Sonia","triangular prism",5], ["Tariq","cube",6],
        ["Priya","cuboid",6], ["Liam","pentagonal pyramid",6],
        ["Nadia","hexagonal pyramid",7], ["Kyle","pentagonal prism",7],
        ["Tessa","hexagonal prism",8], ["Rohan","square-based pyramid",5],
        ["Chloe","triangular prism",5], ["Andre","triangular-based pyramid",4],
        ["Meera","cube",6], ["Dante","cuboid",6],
        ["Zara","pentagonal pyramid",6], ["Colin","hexagonal prism",8],
        ["Jade","square-based pyramid",5,"Toy Block"], ["Kira","triangular-based pyramid",4,"Toy Block"],
        ["Shania","triangular prism",5,"Toy Block"], ["Alicia","cube",6,"Toy Block"],
        ["Rhea","cuboid",6,"Toy Block"], ["Elena","pentagonal pyramid",6,"Toy Block"],
        ["Sasha","hexagonal pyramid",7,"Toy Block"], ["Tara","pentagonal prism",7,"Toy Block"],
        ["Kayla","hexagonal prism",8,"Toy Block"], ["Devon","rectangular-based pyramid",5,"Toy Block"],
        ["Marcus","heptagonal pyramid",8,"Toy Block"], ["Aiden","octagonal pyramid",9,"Toy Block"],
        ["Kyle","heptagonal prism",9,"Toy Block"], ["Liam","octagonal prism",10,"Toy Block"],
        ["Jared","octahedron",8,"Toy Block"], ["Rohan","square-based pyramid",5,"Wooden Block"],
        ["Noah","triangular-based pyramid",4,"Wooden Block"], ["Brian","triangular prism",5,"Wooden Block"],
        ["Sunil","cube",6,"Wooden Block"], ["Derrick","cuboid",6,"Wooden Block"],
        ["Toby","pentagonal pyramid",6,"Wooden Block"], ["Gavin","hexagonal pyramid",7,"Wooden Block"],
        ["Omar","pentagonal prism",7,"Wooden Block"], ["Tariq","hexagonal prism",8,"Wooden Block"],
        ["Sean","rectangular-based pyramid",5,"Wooden Block"], ["Dante","heptagonal pyramid",8,"Wooden Block"],
        ["Paul","octagonal pyramid",9,"Wooden Block"], ["Andre","heptagonal prism",9,"Wooden Block"],
        ["Mark","octagonal prism",10,"Wooden Block"], ["Vimal","octahedron",8,"Wooden Block"],
        ["Raj","square-based pyramid",5,"Gift Box"], ["Colin","triangular-based pyramid",4,"Gift Box"],
        ["Dave","triangular prism",5,"Gift Box"], ["Tim","cube",6,"Gift Box"],
        ["Carla","cuboid",6,"Gift Box"], ["Sonia","pentagonal pyramid",6,"Gift Box"],
        ["Priya","hexagonal pyramid",7,"Gift Box"], ["Nadia","pentagonal prism",7,"Gift Box"],
        ["Tessa","hexagonal prism",8,"Gift Box"], ["Anika","rectangular-based pyramid",5,"Gift Box"],
        ["Maya","heptagonal pyramid",8,"Gift Box"], ["Zara","octagonal pyramid",9,"Gift Box"],
        ["Chloe","heptagonal prism",9,"Gift Box"], ["Meera","octagonal prism",10,"Gift Box"],
        ["Asha","octahedron",8,"Gift Box"],
      ],
      render([name, solid, faces, itemLabel = 'Toy Block']) {
        let solidSvg = '', netSvg = '';
        if (solid === 'square-based pyramid' || solid === 'rectangular-based pyramid') {
          const wide = solid === 'rectangular-based pyramid';
          solidSvg = wide
            ? `<polygon points="72,16 20,96 92,106 126,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <line x1="72" y1="16" x2="92" y2="106" stroke="#111" stroke-width="1.5"/>
              <line x1="20" y1="96" x2="54" y2="72" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
              <line x1="54" y1="72" x2="126" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
              <line x1="72" y1="16" x2="54" y2="72" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
              <text x="72" y="120" text-anchor="middle" font-size="11" font-weight="700">(rectangular base)</text>`
            : `<polygon points="72,16 32,96 86,104 114,82" fill="#fff" stroke="#111" stroke-width="1.5"/>
              <line x1="72" y1="16" x2="86" y2="104" stroke="#111" stroke-width="1.5"/>
              <line x1="32" y1="96" x2="62" y2="74" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
              <line x1="62" y1="74" x2="114" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
              <line x1="72" y1="16" x2="62" y2="74" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>`;
          const bw = wide ? 44 : 32, bx = wide ? 46 : 52;
          netSvg = `<rect x="${bx}" y="38" width="${bw}" height="32" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="${bx},38 ${bx + bw},38 68,10" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="${bx},70 ${bx + bw},70 68,98" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="${bx},38 ${bx},70 ${bx - 24},54" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="${bx + bw},38 ${bx + bw},70 ${bx + bw + 24},54" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'triangular-based pyramid') {
          solidSvg = `<polygon points="72,16 30,96 114,96" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="16" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="30" y1="96" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="114" y1="96" x2="80" y2="106" stroke="#111" stroke-width="1.5"/>
            <line x1="30" y1="96" x2="114" y2="96" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
          netSvg = `<polygon points="68,12 28,84 108,84" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="48" y1="48" x2="88" y2="48" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="48" y1="48" x2="68" y2="84" stroke="#16a34a" stroke-width="1.4"/>
            <line x1="88" y1="48" x2="68" y2="84" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'triangular prism') {
          solidSvg = `<polygon points="36,96 62,36 88,96" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="62" y1="36" x2="112" y2="26" stroke="#111" stroke-width="1.5"/>
            <line x1="88" y1="96" x2="132" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="112" y1="26" x2="132" y2="82" stroke="#111" stroke-width="1.5"/>
            <line x1="36" y1="96" x2="82" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="82" y1="82" x2="132" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="112" y1="26" x2="82" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>`;
          netSvg = `<rect x="26" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="54" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="82" y="34" width="28" height="40" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="54,34 82,34 68,12" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <polygon points="54,74 82,74 68,96" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'cube' || solid === 'cuboid') {
          const w = solid === 'cube' ? 52 : 70, h = 52;
          solidSvg = `<rect x="30" y="42" width="${w}" height="${h}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="30,42 54,22 ${54 + w},22 ${30 + w},42" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <polygon points="${30 + w},42 ${54 + w},22 ${54 + w},${22 + h} ${30 + w},${42 + h}" fill="#fff" stroke="#111" stroke-width="1.5"/>`;
          netSvg = `<rect x="16" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="68" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="94" y="38" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="10" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>
            <rect x="42" y="66" width="26" height="28" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.4"/>`;
        } else if (solid === 'octahedron') {
          solidSvg = `<polygon points="72,12 28,60 72,108 116,60" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="28" y1="60" x2="72" y2="72" stroke="#111" stroke-width="1.4"/>
            <line x1="116" y1="60" x2="72" y2="72" stroke="#111" stroke-width="1.4"/>
            <line x1="72" y1="12" x2="72" y2="108" stroke="#111" stroke-width="1.4"/>
            <line x1="28" y1="60" x2="72" y2="48" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="116" y1="60" x2="72" y2="48" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <text x="72" y="121" text-anchor="middle" font-size="11" font-weight="700">(regular octahedron)</text>`;
          netSvg = `<text x="68" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">8 equilateral triangles</text>`;
        } else if (solid.includes('pyramid')) {
          const n = solid.includes('pentagonal') ? 5 : solid.includes('hexagonal') ? 6 : solid.includes('heptagonal') ? 7 : 8;
          solidSvg = `<polygon points="72,14 26,88 54,104 96,104 120,86" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="14" x2="54" y2="104" stroke="#111" stroke-width="1.4"/>
            <line x1="72" y1="14" x2="96" y2="104" stroke="#111" stroke-width="1.4"/>
            <line x1="26" y1="88" x2="72" y2="70" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <line x1="72" y1="70" x2="120" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/>
            <text x="72" y="118" text-anchor="middle" font-size="11" font-weight="700">(${n}-sided base)</text>`;
          netSvg = `<text x="68" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">1 ${n}-sided base + ${n} triangles</text>`;
        } else {
          const n = solid.includes('pentagonal') ? 5 : solid.includes('hexagonal') ? 6 : solid.includes('heptagonal') ? 7 : 8;
          solidSvg = `<polygon points="36,36 72,22 108,36 108,92 72,106 36,92" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="72" y1="22" x2="72" y2="106" stroke="#111" stroke-width="1.3"/>
            <text x="72" y="118" text-anchor="middle" font-size="11" font-weight="700">(${n}-sided prism)</text>`;
          netSvg = `<text x="68" y="56" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">2 ${n}-sided ends + ${n} rectangles</text>`;
        }
        const lowerItem = itemLabel.toLowerCase();
        return {
          promptHtml: '',
          diagramHtml: `<div style="font-weight:700;font-size:14px;margin-bottom:4px;">${name}&rsquo;s ${itemLabel}</div>
            <svg viewBox="0 0 144 124" width="144" height="124" aria-label="${solid}">${solidSvg}</svg>
            <p class="q-text" style="margin-top:6px;">(a) Draw the net of ${name}&rsquo;s ${lowerItem}. (2 marks)<br>(b) How many faces does the ${lowerItem} have? (1 mark)</p>`,
          answer: { a: null, b: faces },
          solutionHtml: `<b>Answer: (a)</b> Net of a ${solid}:<br><svg viewBox="0 0 136 106" width="136" height="106">${netSvg}</svg><br><b>(b) ${faces} faces</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Height of bar to draw (cups)' },
        { key: 'b', label: '(b) Pupil who drank LESS than threshold' },
      ],
      syllabusObj: [179, 180],
      variants: [
        ["Wednesday",[["Jan",5],["Sam",4],["Sue",8],["Boyo",2]],"Dick","SIX",6,4],
        ["Monday",[["Ann",6],["Ben",5],["Kim",8],["Ray",3]],"Leo","SEVEN",7,4],
        ["Tuesday",[["Mia",5],["Max",3],["Zoe",7],["Ian",4]],"Roy","SIX",6,4],
        ["Thursday",[["Lia",7],["Jay",5],["Ava",2],["Eli",4]],"Tom","EIGHT",8,4],
        ["Friday",[["Ria",4],["Dan",6],["Nia",8],["Ken",1]],"Pat","FIVE",5,4],
        ["Wednesday",[["Tia",6],["Jon",2],["Sia",5],["Bob",4]],"Ned","SEVEN",7,4],
        ["Monday",[["Eva",7],["Tim",5],["Ada",6],["Gus",3]],"Hal","EIGHT",8,5],
        ["Tuesday",[["Kay",8],["Ron",6],["Mae",4],["Sid",5]],"Art","SEVEN",7,5],
        ["Thursday",[["Joy",6],["Vic",5],["Fay",2],["Ted",6]],"Wes","SEVEN",7,5],
        ["Friday",[["Bea",5],["Gil",3],["Dee",7],["Lou",5]],"Mac","SIX",6,5],
        ["Wednesday",[["Pam",7],["Jim",4],["Val",8],["Don",6]],"Cal","FIVE",5,5],
        ["Monday",[["Dot",4],["Mel",2],["Peg",6],["Hal",5]],"Rex","SEVEN",7,4],
        ["Tuesday",[["Sue",6],["Ray",5],["Jan",3],["Sam",4]],"Ben","EIGHT",8,4],
        ["Thursday",[["Kim",7],["Leo",6],["Mia",5],["Roy",2]],"Max","SIX",6,4],
        ["Friday",[["Zoe",8],["Tom",4],["Lia",6],["Eli",5]],"Jay","SEVEN",7,5],
        ["Wednesday",[["Ava",5],["Ken",4],["Nia",7],["Pat",1]],"Dan","SIX",6,4],
        ["Monday",[["Ann",1],["Ben",6],["Kim",8],["Ray",5]],"Leo","FIVE",5,4],
        ["Tuesday",[["Mia",6],["Max",2],["Zoe",6],["Ian",8]],"Roy","FIVE",5,5],
        ["Wednesday",[["Lia",8],["Jay",7],["Ava",3],["Eli",8]],"Tom","SEVEN",7,6],
        ["Thursday",[["Ria",7],["Dan",4],["Nia",6],["Ken",1]],"Pat","FOUR",4,4],
        ["Friday",[["Tia",1],["Jon",7],["Sia",5],["Bob",7]],"Ned","SIX",6,5],
        ["Monday",[["Eva",8],["Tim",1],["Ada",6],["Gus",8]],"Hal","SEVEN",7,6],
        ["Tuesday",[["Kay",5],["Ron",7],["Mae",1],["Sid",6]],"Art","EIGHT",8,4],
        ["Wednesday",[["Joy",8],["Vic",6],["Fay",8],["Ted",4]],"Wes","SEVEN",7,5],
        ["Thursday",[["Bea",4],["Gil",7],["Dee",6],["Lou",8]],"Mac","SEVEN",7,6],
        ["Friday",[["Pam",8],["Jim",1],["Val",7],["Don",4]],"Cal","SEVEN",7,4],
        ["Monday",[["Dot",7],["Mel",5],["Peg",3],["Rex",5]],"Sue","EIGHT",8,5],
        ["Tuesday",[["Jan",8],["Sam",7],["Ann",6],["Ben",2]],"Kim","SEVEN",7,6],
        ["Wednesday",[["Ray",1],["Leo",8],["Mia",5],["Max",7]],"Zoe","SIX",6,4],
        ["Thursday",[["Ian",6],["Roy",2],["Lia",6],["Jay",8]],"Ava","FIVE",5,5],
        ["Friday",[["Eli",8],["Tom",7],["Ria",5],["Dan",8]],"Nia","SEVEN",7,6],
        ["Monday",[["Ken",4],["Pat",6],["Tia",8],["Jon",1]],"Sia","FIVE",5,4],
        ["Tuesday",[["Bob",1],["Ned",7],["Eva",5],["Tim",7]],"Ada","SIX",6,5],
        ["Wednesday",[["Gus",8],["Hal",3],["Kay",6],["Ron",8]],"Mae","SEVEN",7,6],
        ["Thursday",[["Sid",7],["Art",4],["Joy",1],["Vic",8]],"Fay","FOUR",4,4],
        ["Friday",[["Ted",8],["Wes",6],["Bea",8],["Gil",4]],"Dee","SEVEN",7,5],
        ["Monday",[["Lou",1],["Mac",7],["Pam",6],["Jim",8]],"Val","SEVEN",7,6],
        ["Tuesday",[["Don",5],["Cal",1],["Dot",4],["Mel",6]],"Peg","EIGHT",8,4],
        ["Wednesday",[["Rex",7],["Sue",5],["Jan",3],["Sam",5]],"Ann","EIGHT",8,5],
        ["Thursday",[["Ben",8],["Kim",7],["Ray",6],["Leo",4]],"Mia","SEVEN",7,6],
        ["Friday",[["Max",1],["Zoe",5],["Ian",7],["Roy",4]],"Lia","SEVEN",7,4],
        ["Monday",[["Jay",6],["Ava",2],["Eli",6],["Tom",8]],"Ria","FIVE",5,5],
        ["Tuesday",[["Dan",8],["Nia",7],["Ken",2],["Pat",8]],"Tia","SEVEN",7,6],
        ["Wednesday",[["Jon",6],["Sia",8],["Bob",5],["Ned",1]],"Eva","SIX",6,4],
        ["Thursday",[["Tim",1],["Ada",7],["Gus",5],["Hal",7]],"Kay","SIX",6,5],
        ["Friday",[["Ron",8],["Mae",5],["Sid",6],["Art",8]],"Joy","SEVEN",7,6],
        ["Monday",[["Vic",4],["Fay",6],["Ted",1],["Wes",5]],"Bea","FIVE",5,4],
        ["Tuesday",[["Gil",8],["Dee",6],["Lou",8],["Mac",4]],"Pam","SEVEN",7,5],
        ["Wednesday",[["Jim",3],["Val",7],["Don",6],["Cal",8]],"Dot","SEVEN",7,6],
        ["Thursday",[["Mel",7],["Peg",1],["Rex",6],["Sue",8]],"Jan","FOUR",4,4],
        ["Friday",[["Sam",7],["Ann",5],["Ben",3],["Kim",5]],"Ray","EIGHT",8,5],
        ["Monday",[["Leo",8],["Mia",7],["Max",6],["Zoe",1]],"Ian","SEVEN",7,6],
        ["Tuesday",[["Roy",1],["Lia",7],["Jay",4],["Ava",6]],"Eli","EIGHT",8,4],
        ["Wednesday",[["Tom",6],["Ria",2],["Dan",6],["Nia",8]],"Ken","FIVE",5,5],
        ["Thursday",[["Pat",8],["Tia",7],["Jon",4],["Sia",8]],"Bob","SEVEN",7,6],
        ["Friday",[["Ned",8],["Eva",5],["Tim",7],["Ada",1]],"Gus","SEVEN",7,4],
        ["Monday",[["Hal",1],["Kay",7],["Ron",5],["Mae",7]],"Sid","SIX",6,5],
        ["Tuesday",[["Art",8],["Joy",2],["Vic",6],["Fay",8]],"Ted","SEVEN",7,6],
        ["Wednesday",[["Wes",6],["Bea",8],["Gil",1],["Dee",7]],"Lou","SIX",6,4],
        ["Thursday",[["Mac",8],["Pam",6],["Jim",8],["Val",4]],"Don","SEVEN",7,5],
        ["Friday",[["Cal",5],["Dot",7],["Mel",6],["Peg",8]],"Rex","SEVEN",7,6],
      ],
      render([day, bars4, missName, missWord, missVal, thresh]) {
        const makeGraph = (showMissing) => {
          const ox = 56, oy = 18, gw = 250, gh = 162, yMax = 9;
          let grid = '';
          for (let v = 0; v <= yMax; v++) {
            const y = oy + gh - (v / yMax) * gh;
            grid += `<line x1="${ox}" y1="${y.toFixed(1)}" x2="${ox + gw}" y2="${y.toFixed(1)}" stroke="#888" stroke-width="0.8"/>`;
            grid += `<text x="${ox - 7}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="Times New Roman, serif" font-size="12" font-weight="700">${v}</text>`;
          }
          const all = [...bars4, [missName, showMissing ? missVal : 0]];
          const slot = gw / 5, bw = 28;
          const rects = all.map(([lbl, val], i) => {
            const x = ox + i * slot + (slot - bw) / 2;
            const h = (val / yMax) * gh;
            const y = oy + gh - h;
            const fill = i === 4 && showMissing ? '#86efac' : '#cbd5e1';
            const stroke = i === 4 && showMissing ? '#16a34a' : '#111';
            return `${val > 0 ? `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${h.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>` : ''}
              <text x="${(x + bw / 2).toFixed(1)}" y="${oy + gh + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${lbl}</text>`;
          }).join('');
          return `<svg viewBox="0 0 326 218" width="320" height="214" aria-label="Bar graph of cups of water">
            ${grid}
            <line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            <line x1="${ox}" y1="${oy + gh}" x2="${ox + gw}" y2="${oy + gh}" stroke="#111" stroke-width="1.5"/>
            ${rects}
            <text x="14" y="${oy + gh / 2}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700" transform="rotate(-90 14 ${oy + gh / 2})">Number of cups of water</text>
            <text x="${ox + gw / 2}" y="${oy + gh + 34}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Pupils</text>
          </svg>`;
        };
        const lessPupil = [...bars4, [missName, missVal]].find(([, v]) => v < thresh)[0];
        return {
          promptHtml: `<p class="q-text">The incomplete bar graph below shows the number of cups of water 5 pupils drank last ${day}.</p>`,
          diagramHtml: `${makeGraph(false)}
            <p class="q-text" style="margin-top:6px;">(a) ${missName} drank ${missWord} cups of water. Complete the bar graph to show this (enter the bar height). (1 mark)<br>(b) Who drank LESS than ${thresh} glasses of water? (1 mark)</p>`,
          answer: { a: missVal, b: lessPupil },
          solutionHtml: `<b>Answer: (a)</b> Draw ${missName}&rsquo;s bar up to <b>${missVal}</b>:<br>${makeGraph(true)}<br><b>(b) ${lessPupil}</b> (the only pupil strictly below ${thresh}).`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of chicken', prefix: '$' },
        { key: 'b', label: '(b) Cost of 1 can pigeon peas', prefix: '$' },
        { key: 'c', label: '(c) Kilograms of rice', unit: 'kg' },
        { key: 'd', label: '(d) Cost for larger group', prefix: '$' },
      ],
      syllabusObj: [88, 98],
      variants: [
        ["Pam",4,1,2,12,2,7.25,5,2.4,10,15], ["Sita",3,1,2,14,2,6.5,4,2.5,10,15],
        ["Nadia",2,1,2,16,4,5.5,5,3.2,10,15], ["Priya",5,1,2,12,2,8.5,5,2.6,10,20],
        ["Tessa",4,1,2,10,3,6,6,2.5,10,15], ["Asha",3,1,2,12,4,6.25,5,2.8,10,15],
        ["Maya",2,1,2,14,2,7.5,4,2.5,10,20], ["Chloe",4,1,2,16,2,8.25,5,2.7,10,15],
        ["Meera",3,1,2,16,2,7.75,5,2.5,10,15], ["Zara",5,1,2,10,4,5.25,5,2.4,10,15],
        ["Leah",4,1,2,14,2,6.75,6,2.5,10,20], ["Nina",2,1,2,12,4,6.5,5,2.8,10,15],
        ["Rina",3,1,2,18,2,8.5,4,2.75,10,15], ["Dana",4,1,2,12,4,5.75,5,2.6,10,20],
        ["Jade",3,1,2,10,2,7.5,6,2.5,10,15], ["Kira",5,1,2,14,2,9.25,5,2.9,10,15],
        ["Carla",2,1,2,10,2,5,3,2,10,15], ["Sonia",3,1,2,12,3,5.5,4,2.5,10,20],
        ["Priya",4,1,2,14,4,6,5,3,10,25], ["Nadia",5,1,2,16,2,6.5,6,3.5,8,12],
        ["Tessa",6,1,2,18,3,7,7,4,12,18], ["Anika",2,1,2,20,4,7.5,8,2,10,30],
        ["Maya",3,1,2,10,2,8,3,2.5,8,20], ["Zara",4,1,2,12,3,8.5,4,3,15,30],
        ["Chloe",5,1,2,14,4,9,5,3.5,10,15], ["Meera",6,1,2,16,2,5,6,4,10,20],
        ["Asha",2,1,2,18,3,5.5,7,2,10,25], ["Ria",3,1,2,20,4,6,8,2.5,8,12],
        ["Leah",4,1,2,10,2,6.5,3,3,12,18], ["Nina",5,1,2,12,3,7,4,3.5,10,30],
        ["Rina",6,1,2,14,4,7.5,5,4,8,20], ["Dana",2,1,2,16,2,8,6,2,15,30],
        ["Jade",3,1,2,18,3,8.5,7,2.5,10,15], ["Kira",4,1,2,20,4,9,8,3,10,20],
        ["Shania",5,1,2,10,2,5,3,3.5,10,25], ["Alicia",6,1,2,12,3,5.5,4,4,8,12],
        ["Rhea",2,1,2,14,4,6,5,2,12,18], ["Elena",3,1,2,16,2,6.5,6,2.5,10,30],
        ["Sasha",4,1,2,18,3,7,7,3,8,20], ["Tara",5,1,2,20,4,7.5,8,3.5,15,30],
        ["Kayla",6,1,2,10,2,8,3,4,10,15], ["Sita",2,1,2,12,3,8.5,4,2,10,20],
        ["Mala",3,1,2,14,4,9,5,2.5,10,25], ["Lia",4,1,2,16,2,5,6,3,8,12],
        ["Lina",5,1,2,18,3,5.5,7,3.5,12,18], ["Ava",6,1,2,20,4,6,8,4,10,30],
        ["Kim",2,1,2,10,2,6.5,3,2,8,20], ["Mia",3,1,2,12,3,7,4,2.5,15,30],
        ["Tia",4,1,2,14,4,7.5,5,3,10,15], ["Zoe",5,1,2,16,2,8,6,3.5,10,20],
        ["Keisha",6,1,2,18,3,8.5,7,4,10,25], ["Roseanna",2,1,2,20,4,9,8,2,8,12],
        ["Pam",3,1,2,10,2,5,3,2.5,12,18], ["Sharlene",4,1,2,12,3,5.5,4,3,10,30],
        ["Alana",5,1,2,14,4,6,5,3.5,8,20], ["Shana",6,1,2,16,2,6.5,6,4,15,30],
        ["Marian",2,1,2,18,3,7,7,2,10,15], ["Tanya",3,1,2,20,4,7.5,8,2.5,10,20],
        ["Nora",4,1,2,10,2,8,3,3,10,25], ["Mina",5,1,2,12,3,8.5,4,3.5,8,12],
        ["Toya",6,1,2,14,4,9,5,4,12,18],
      ],
      render([name, cw, cn, cd, cRate, pQty, pUnit, rKg, rRate, baseP, targetP], S) {
        const chkKg = cw + cn / cd;
        const ansA = Number((chkKg * cRate).toFixed(2));
        const peasTot = Number((pQty * pUnit).toFixed(2));
        const riceTot = Number((rKg * rRate).toFixed(2));
        const billTot = Number((ansA + peasTot + riceTot).toFixed(2));
        const ansD = Number(((billTot / baseP) * targetP).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought some ingredients to make pelau. Her bill is shown below.</p>
            <table class="exam-table" style="width:92%;">
              <tr><th>Ingredient</th><th>Quantity</th><th>Unit Cost</th><th>Total Cost</th></tr>
              <tr><td>Chicken</td><td>${S.mixed(cw, cn, cd)} kg</td><td>$${cRate.toFixed(2)} per kg</td><td>&#9744;</td></tr>
              <tr><td>Pigeon Peas</td><td>${pQty} cans</td><td>$&#9744; per can</td><td>$${peasTot.toFixed(2)}</td></tr>
              <tr><td>Rice</td><td>&#9744; kg</td><td>$${rRate.toFixed(2)} per kg</td><td>$${riceTot.toFixed(2)}</td></tr>
              <tr><th colspan="3" style="text-align:right;padding-right:10px;">Total Cost</th><th>$${billTot.toFixed(2)}</th></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) Calculate the cost of ${S.mixed(cw, cn, cd)} kg chicken. (1 mark)<br>(b) What is the cost of ONE can of pigeon peas? (1 mark)<br>(c) How many kilograms of rice did she buy? (1 mark)<br>(d) These ingredients make pelau for ${baseP} persons. How much will it cost ${name} to make pelau for ${targetP} persons? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: pUnit, c: rKg, d: ansD },
          solutionHtml: `<b>Answer:</b> (a) ${chkKg} &times; $${cRate.toFixed(2)} = <b>$${ansA.toFixed(2)}</b>; (b) $${peasTot.toFixed(2)} &divide; ${pQty} = <b>$${pUnit.toFixed(2)}</b>; (c) $${riceTot.toFixed(2)} &divide; $${rRate.toFixed(2)} = <b>${rKg} kg</b>; (d) ($${billTot.toFixed(2)} &divide; ${baseP}) &times; ${targetP} = <b>$${ansD.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Games by BOTH in 1 day' },
        { key: 'b', label: '(b) More games by Factory B in 1 week', unit: 'games' },
        { key: 'c', label: '(c) Days to produce target total', unit: 'days' },
      ],
      syllabusObj: [25, 31],
      variants: [
        [10,15,5,20], [12,16,5,15], [15,10,5,18], [8,14,5,25], [20,12,5,12], [14,18,5,16],
        [16,12,5,14], [10,20,5,15], [18,14,5,12], [12,10,6,20], [15,15,5,16], [9,12,6,20],
        [11,13,5,18], [22,16,5,15], [13,17,5,14], [14,12,6,15], [7,5,5,9], [12,12,6,12],
        [17,19,7,15], [22,26,5,18], [27,11,6,21], [7,18,7,24], [12,25,5,27], [17,10,6,10],
        [22,17,7,13], [27,24,5,16], [7,9,6,19], [12,16,7,22], [17,23,5,25], [22,8,6,28],
        [27,15,7,11], [7,22,5,14], [12,7,6,17], [17,14,7,20], [22,21,5,23], [27,6,6,26],
        [7,13,7,9], [12,20,5,12], [17,5,6,15], [22,12,7,18], [27,19,5,21], [7,26,6,24],
        [12,11,7,27], [17,18,5,10], [22,25,6,13], [27,10,7,16], [7,17,5,19], [12,24,6,22],
        [17,9,7,25], [22,16,5,28], [27,23,6,11], [7,8,7,14], [12,15,5,17], [17,22,6,20],
        [22,7,7,23], [27,14,5,26], [7,21,6,9], [12,6,7,12], [17,13,5,15], [22,20,6,18],
        [27,5,7,21],
      ],
      render([prodA, extraB, daysWk, totDays]) {
        const prodB = prodA + extraB;
        const ansA = prodA + prodB;
        const ansB = extraB * daysWk;
        const totGames = ansA * totDays;
        return {
          promptHtml: `<p class="q-text">In ONE day Factory A produces ${prodA} computer games, while Factory B produces ${extraB} <b>more</b> games than Factory A.</p>
            <p class="q-text">(a) How many computer games did BOTH factories produce in ONE day? (1 mark)<br>(b) BOTH factories operate ${daysWk} days per week. How many more games were produced by Factory B than by Factory A in ONE week? (2 marks)<br>(c) BOTH factories produced a total of ${totGames} games. How many days did it take them to do so? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: ansB, c: totDays },
          solutionHtml: `<b>Answer:</b> Factory B produces ${prodA} + ${extraB} = ${prodB} games/day.<br>(a) ${prodA} + ${prodB} = <b>${ansA}</b> games/day;<br>(b) ${extraB} &times; ${daysWk} = <b>${ansB} games</b>;<br>(c) ${totGames} &divide; ${ansA} = <b>${totDays} days</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Radius of circular end', unit: 'm' },
        { key: 'b', label: '(b) Perimeter of race track', unit: 'm' },
        { key: 'c', label: '(c) Area of race track', unit: 'm²' },
      ],
      syllabusObj: [144, 155],
      variants: [
        [25,7], [30,7], [20,7], [35,7], [40,7], [28,7],
        [32,7], [45,7], [40,14], [50,14], [35,14], [60,14],
        [45,14], [30,14], [50,21], [60,21], [80,14], [52,21],
        [90,21], [64,35], [48,7], [22,21], [75,21], [100,28],
        [18,7], [58,14], [30,21], [70,28], [55,28], [42,35],
        [26,7], [80,35], [64,7], [38,21], [36,14], [34,7],
        [48,28], [46,21], [58,35], [42,7], [80,7], [52,14],
        [90,14], [24,21], [64,28], [22,14], [75,14], [36,35],
        [100,21], [34,28], [58,7], [70,21], [55,21], [42,28],
        [80,28], [38,14], [52,35], [36,7], [90,35], [48,21],
        [75,35],
      ],
      render([rectL, r], S) {
        const d = r * 2;
        const circ = 44 * (r / 7);
        const perim = 2 * rectL + circ;
        const rectA = rectL * d;
        const circA = 154 * (r / 7) * (r / 7);
        const area = rectA + circA;
        return {
          promptHtml: '',
          diagramHtml: `<svg viewBox="0 0 280 116" width="272" height="112" aria-label="Race track ${rectL} m by ${d} m">
            <text x="140" y="16" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Race track</text>
            <path d="M74,26 L206,26 A28,28 0 0 1 206,82 L74,82 A28,28 0 0 1 74,26 Z" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <line x1="74" y1="26" x2="74" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <line x1="206" y1="26" x2="206" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5,3"/>
            <line x1="140" y1="26" x2="140" y2="82" stroke="#111" stroke-width="1.2"/>
            <text x="58" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">B</text>
            <text x="108" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">A</text>
            <text x="150" y="59" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d} m</text>
            <text x="222" y="59" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">C</text>
            <line x1="74" y1="86" x2="74" y2="108" stroke="#111" stroke-width="1.1"/>
            <line x1="206" y1="86" x2="206" y2="108" stroke="#111" stroke-width="1.1"/>
            <line x1="74" y1="100" x2="206" y2="100" stroke="#111" stroke-width="1.2"/>
            <text x="140" y="96" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${rectL} m</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(Use &pi; = ${S.frac(22, 7)})<br>(a) State the radius of the circular end of the race track. (1 mark)<br>(b) Calculate the perimeter of the race track. (2 marks)<br>(c) What is the area of the race track? (2 marks)</p>`,
          answer: { a: r, b: perim, c: area },
          solutionHtml: `<b>Answer:</b> (a) Radius = ${d} &divide; 2 = <b>${r} m</b>;<br>(b) Two semicircles = 1 circle of circumference &pi;d = ${S.frac(22, 7)} &times; ${d} = ${circ} m; Perimeter = ${circ} + ${rectL} + ${rectL} = <b>${perim} m</b>;<br>(c) Rectangle = ${rectL} &times; ${d} = ${rectA} m&sup2;; Circle = ${S.frac(22, 7)} &times; ${r} &times; ${r} = ${circA} m&sup2;; Total Area = ${rectA} + ${circA} = <b>${area} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost of call', prefix: '$' },
        { key: 'b', label: '(b) Duration of call', unit: 'minutes' },
      ],
      syllabusObj: [88, 97],
      variants: [
        [1.15,0.85,1.25,0.75,"Sharlene","A","Thursday night",15,"Akil","B","10 a.m. on Monday",24],
        [1.2,0.8,1.25,0.7,"Sonia","A","Friday night",18,"Devon","B","11 a.m. on Tuesday",20],
        [1.1,0.9,1.5,0.75,"Priya","A","Wednesday night",14,"Tariq","B","2 p.m. on Monday",18],
        [1.25,0.85,1.2,0.75,"Nadia","A","Monday night",16,"Liam","B","9 a.m. on Friday",25],
        [1.15,0.75,1.25,0.65,"Tessa","A","Saturday night",20,"Rohan","B","3 p.m. on Wednesday",16],
        [1.3,0.8,1.4,0.7,"Maya","A","Tuesday night",15,"Andre","B","10 a.m. on Thursday",20],
        [1.15,0.85,1.25,0.75,"Chloe","B","Thursday night",18,"Dante","A","1 p.m. on Monday",20],
        [1.2,0.9,1.25,0.8,"Meera","B","Friday night",15,"Colin","A","11 a.m. on Tuesday",25],
        [1.1,0.85,1.5,0.7,"Zara","A","Sunday night",12,"Kyle","B","4 p.m. on Monday",22],
        [1.25,0.8,1.2,0.65,"Leah","A","Wednesday night",25,"Joel","B","10 a.m. on Friday",30],
        [1.15,0.9,1.25,0.75,"Nina","B","Monday night",16,"Mark","B","2 p.m. on Tuesday",28],
        [1.2,0.85,1.4,0.75,"Rina","A","Thursday night",20,"Luke","B","9 a.m. on Wednesday",15],
        [1.25,0.75,1.5,0.8,"Dana","A","Friday night",16,"Omar","B","11 a.m. on Thursday",24],
        [1.1,0.8,1.25,0.7,"Jade","B","Tuesday night",20,"Sean","A","3 p.m. on Monday",30],
        [1.3,0.85,1.2,0.75,"Kira","A","Saturday night",18,"Paul","B","10 a.m. on Friday",25],
        [1.15,0.8,1.5,0.75,"Asha","B","Wednesday night",24,"Carl","B","1 p.m. on Tuesday",16],
        [1.05,0.55,1.25,0.7,"Carla","A","Monday night",10,"Devon","A","9 a.m. on Monday",12],
        [1.1,0.6,1.3,0.75,"Sonia","B","Tuesday night",13,"Marcus","B","10 a.m. on Tuesday",17],
        [1.15,0.65,1.35,0.8,"Priya","A","Wednesday night",16,"Aiden","B","11 a.m. on Wednesday",22],
        [1.2,0.7,1.4,0.85,"Nadia","B","Thursday night",19,"Kyle","A","1 p.m. on Thursday",27],
        [1.25,0.75,1.45,0.9,"Tessa","A","Friday night",22,"Liam","B","2 p.m. on Friday",32],
        [1.3,0.8,1.5,0.95,"Anika","B","Saturday night",25,"Jared","B","3 p.m. on Monday",12],
        [1.35,0.85,1.6,0.55,"Maya","A","Sunday night",28,"Rohan","A","4 p.m. on Tuesday",17],
        [1.4,0.9,1.05,0.6,"Zara","B","Monday night",31,"Noah","B","10 a.m. on Wednesday",22],
        [1.45,0.95,1.1,0.65,"Chloe","A","Tuesday night",10,"Brian","B","11 a.m. on Thursday",27],
        [1.5,0.55,1.15,0.7,"Meera","B","Wednesday night",13,"Sunil","A","2 p.m. on Monday",32],
        [1.6,0.6,1.2,0.75,"Asha","A","Thursday night",16,"Derrick","B","9 a.m. on Friday",12],
        [1.05,0.65,1.25,0.8,"Ria","B","Friday night",19,"Toby","B","3 p.m. on Thursday",17],
        [1.1,0.7,1.3,0.85,"Leah","A","Saturday night",22,"Gavin","A","9 a.m. on Monday",22],
        [1.15,0.75,1.35,0.9,"Nina","B","Sunday night",25,"Omar","B","10 a.m. on Tuesday",27],
        [1.2,0.8,1.4,0.95,"Rina","A","Monday night",28,"Tariq","B","11 a.m. on Wednesday",32],
        [1.25,0.85,1.45,0.55,"Dana","B","Tuesday night",31,"Sean","A","1 p.m. on Thursday",12],
        [1.3,0.9,1.5,0.6,"Jade","A","Wednesday night",10,"Dante","B","2 p.m. on Friday",17],
        [1.35,0.95,1.6,0.65,"Kira","B","Thursday night",13,"Paul","B","3 p.m. on Monday",22],
        [1.4,0.55,1.05,0.7,"Shania","A","Friday night",16,"Andre","A","4 p.m. on Tuesday",27],
        [1.45,0.6,1.1,0.75,"Alicia","B","Saturday night",19,"Mark","B","10 a.m. on Wednesday",32],
        [1.5,0.65,1.15,0.8,"Rhea","A","Sunday night",22,"Vimal","B","11 a.m. on Thursday",12],
        [1.6,0.7,1.2,0.85,"Elena","B","Monday night",25,"Raj","A","2 p.m. on Monday",17],
        [1.05,0.75,1.25,0.9,"Sasha","A","Tuesday night",28,"Colin","B","9 a.m. on Friday",22],
        [1.1,0.8,1.3,0.95,"Tara","B","Wednesday night",31,"Dave","B","3 p.m. on Thursday",27],
        [1.15,0.85,1.35,0.55,"Kayla","A","Thursday night",10,"Tim","A","9 a.m. on Monday",32],
        [1.2,0.9,1.4,0.6,"Sita","B","Friday night",13,"Carl","B","10 a.m. on Tuesday",12],
        [1.25,0.95,1.45,0.65,"Mala","A","Saturday night",16,"Luke","B","11 a.m. on Wednesday",17],
        [1.3,0.55,1.5,0.7,"Lia","B","Sunday night",19,"Ben","A","1 p.m. on Thursday",22],
        [1.35,0.6,1.6,0.75,"Lina","A","Monday night",22,"Sam","B","2 p.m. on Friday",27],
        [1.4,0.65,1.05,0.8,"Ava","B","Tuesday night",25,"Leo","B","3 p.m. on Monday",32],
        [1.45,0.7,1.1,0.85,"Kim","A","Wednesday night",28,"Max","A","4 p.m. on Tuesday",12],
        [1.5,0.75,1.15,0.9,"Mia","B","Thursday night",31,"Ian","B","10 a.m. on Wednesday",17],
        [1.6,0.8,1.2,0.95,"Tia","A","Friday night",10,"Roy","B","11 a.m. on Thursday",22],
        [1.05,0.85,1.25,0.55,"Zoe","B","Saturday night",13,"Jay","A","2 p.m. on Monday",27],
        [1.1,0.9,1.3,0.6,"Keisha","A","Sunday night",16,"Eli","B","9 a.m. on Friday",32],
        [1.15,0.95,1.35,0.65,"Roseanna","B","Monday night",19,"Kevin","B","3 p.m. on Thursday",12],
        [1.2,0.55,1.4,0.7,"Pam","A","Tuesday night",22,"Ryan","A","9 a.m. on Monday",17],
        [1.25,0.6,1.45,0.75,"Sharlene","B","Wednesday night",25,"Dion","B","10 a.m. on Tuesday",22],
        [1.3,0.65,1.5,0.8,"Alana","A","Thursday night",28,"Joel","B","11 a.m. on Wednesday",27],
        [1.35,0.7,1.6,0.85,"Shana","B","Friday night",31,"Neil","A","1 p.m. on Thursday",32],
        [1.4,0.75,1.05,0.9,"Marian","A","Saturday night",10,"Vino","B","2 p.m. on Friday",12],
        [1.45,0.8,1.1,0.95,"Tanya","B","Sunday night",13,"Kev","B","3 p.m. on Monday",17],
        [1.5,0.85,1.15,0.55,"Nora","A","Monday night",16,"Marc","A","4 p.m. on Tuesday",22],
        [1.6,0.9,1.2,0.6,"Mina","B","Tuesday night",19,"Benny","B","10 a.m. on Wednesday",27],
        [1.05,0.95,1.25,0.65,"Toya","A","Wednesday night",22,"Kevon","B","11 a.m. on Thursday",32],
      ],
      render([dA, nA, dB, nB, p1, c1, t1, m1, p2, c2, t2, m2]) {
        const r1 = c1 === 'A' ? nA : nB;
        const ansA = Number((m1 * r1).toFixed(2));
        const r2 = c2 === 'A' ? dA : dB;
        const cost2 = Number((m2 * r2).toFixed(2));
        return {
          promptHtml: `<p class="q-text" style="text-align:center;font-weight:700;">Rates per Minute for Cellular Phone Companies</p>
            <table class="exam-table" style="width:86%;">
              <tr><th></th><th>Company A</th><th>Company B</th></tr>
              <tr><td style="text-align:left;padding-left:8px;"><b>DAY</b><br>7:00 a.m. to 7:00 p.m.</td><td>$${dA.toFixed(2)}</td><td>$${dB.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:8px;"><b>NIGHT</b><br>7:00 p.m. to 7:00 a.m.</td><td>${Math.round(nA * 100)}&cent;</td><td>${Math.round(nB * 100)}&cent;</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) ${p1} has a phone from Company ${c1}. She spent ${m1} minutes talking to her friend on ${t1}. How much does she pay for this call? (2 marks)<br>(b) ${p2} has a phone from Company ${c2}. He calls a friend at ${t2}. The call costs $${cost2.toFixed(2)}. How long did that phone call last? (3 marks)</p>`,
          diagramHtml: '',
          answer: { a: ansA, b: m2 },
          solutionHtml: `<b>Answer:</b> (a) Company ${c1} NIGHT rate = $${r1.toFixed(2)}/min &rarr; ${m1} &times; $${r1.toFixed(2)} = <b>$${ansA.toFixed(2)}</b>;<br>(b) ${t2} is DAY, Company ${c2} DAY rate = $${r2.toFixed(2)}/min &rarr; $${cost2.toFixed(2)} &divide; $${r2.toFixed(2)} = <b>${m2} minutes</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction shaded' },
        { key: 'bi', label: '(b)(i) Complete 6th & 7th (self-check)' },
        { key: 'bii', label: '(b)(ii) Explain pattern rule (self-check)' },
      ],
      syllabusObj: [119, 120],
      variants: [
        [8,7,2,1], [8,0,2,1], [8,1,2,1], [8,2,2,1], [8,7,2,-1], [8,3,3,1],
        [8,5,1,1], [8,4,3,-1], [6,0,2,1], [6,5,1,1], [6,1,2,-1], [6,3,1,-1],
        [10,9,2,1], [10,0,3,1], [12,11,3,1], [12,0,3,-1], [5,4,2,1], [8,0,1,1],
        [8,6,2,1], [9,4,3,-1], [12,0,2,-1], [12,6,3,-1], [10,3,2,1], [10,9,3,1],
        [8,7,1,-1], [9,4,3,1], [10,2,4,-1], [12,0,2,1], [12,6,3,1], [10,4,1,-1],
        [12,5,5,-1], [6,3,2,-1], [8,7,1,1], [9,5,2,-1], [10,2,4,1], [12,1,1,-1],
        [12,7,2,-1], [8,0,2,-1], [8,6,3,-1], [10,4,1,1], [12,5,5,1], [6,3,2,1],
        [9,5,2,1], [10,3,3,-1], [10,9,4,-1], [12,1,1,1], [12,7,2,1], [8,6,3,1],
        [9,4,4,-1], [12,6,4,-1], [6,4,1,-1], [9,6,1,-1], [10,3,3,1], [10,9,4,1],
        [12,8,1,-1], [8,1,1,-1], [9,4,4,1], [12,0,3,1], [12,6,4,1], [6,4,1,1],
        [9,6,1,1],
      ],
      render([parts, startSec, step, dir], S) {
        const drawCirc = (shadedIdx, lbl, r = 24) => {
          const cx = r + 4, cy = r + 4;
          let wedges = '';
          for (let i = 0; i < parts; i++) {
            const a1 = (i * 2 * Math.PI) / parts - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / parts - Math.PI / 2;
            const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
            const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
            const fill = i === shadedIdx ? '#374151' : '#fff';
            wedges += `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="#111" stroke-width="1.1"/>`;
          }
          return `<div style="display:inline-block;text-align:center;margin:0 5px;"><svg viewBox="0 0 ${(r + 4) * 2} ${(r + 4) * 2}" width="${(r + 4) * 2}" height="${(r + 4) * 2}">${wedges}</svg><div style="font-size:12px;font-weight:700;">${lbl}</div></div>`;
        };
        const idxAt = (k) => ((startSec + dir * step * k) % parts + parts) % parts;
        const topRow = ['1<sup>st</sup>','2<sup>nd</sup>','3<sup>rd</sup>','4<sup>th</sup>','5<sup>th</sup>'].map((l, k) => drawCirc(idxAt(k), l, 22)).join('');
        const blankRow = drawCirc(-1, '6<sup>th</sup>', 24) + drawCirc(-1, '7<sup>th</sup>', 24);
        const solRow = drawCirc(idxAt(5), '6<sup>th</sup>', 24) + drawCirc(idxAt(6), '7<sup>th</sup>', 24);
        const dirTxt = dir === 1 ? 'clockwise' : 'anti-clockwise';
        const deg = Math.round((step / parts) * 360);
        return {
          promptHtml: `<p class="q-text">Study the position of the shaded portion in the circles below.</p>`,
          diagramHtml: `<div style="margin:6px 0;">${topRow}</div>
            <p class="q-text">A rule was used to make the pattern of figures above.<br>(a) What FRACTION of EACH circle is shaded? (1 mark)<br>(b) (i) Complete the next TWO figures in the pattern. (2 marks)</p>
            <div style="margin:4px 0;">${blankRow}</div>
            <p class="q-text">(ii) Explain how you got your answer. (2 marks)</p>`,
          answer: { a: { str: `1/${parts}`, dec: 1 / parts }, bi: null, bii: null },
          solutionHtml: `<b>Answer: (a) ${S.frac(1, parts)}</b> (1 out of ${parts} equal sectors is shaded);<br><b>(b)(i)</b> 6<sup>th</sup> and 7<sup>th</sup> figures:<br><div style="margin:4px 0;">${solRow}</div><b>(b)(ii)</b> The shaded sector rotates <b>${dirTxt}</b> by <b>${step} sector${step === 1 ? '' : 's'}</b> (${deg}&deg; ${dirTxt}) each step.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Houses on street', unit: 'houses' },
        { key: 'b', label: '(b) More houses built', unit: 'houses' },
        { key: 'c', label: '(c) Percentage on target street', unit: '%' },
      ],
      syllabusObj: [180, 90],
      variants: [
        ["Mr. Willy's",20,[["Tamarind Terrace",1],["Pommerac Place",4],["Coconut Crescent",3],["Lemon Lane",2]],3,1,2,0],
        ["Mr. Grant's",15,[["Tamarind Terrace",2],["Pommerac Place",4],["Coconut Crescent",3],["Lemon Lane",1]],2,1,0,3],
        ["Mr. Ali's",25,[["Mango Drive",2],["Guava Gardens",4],["Coconut Crescent",1],["Lemon Lane",3]],3,1,3,0],
        ["Mr. Singh's",30,[["Tamarind Terrace",3],["Pommerac Place",4],["Cedar Court",2],["Lime Lane",1]],2,1,0,3],
        ["Ms. Khan's",10,[["Palm Place",2],["Pommerac Place",5],["Coconut Crescent",2],["Lemon Lane",1]],0,1,2,3],
        ["Mr. Reid's",20,[["Hibiscus Heights",1],["Orchid Oval",5],["Lotus Lane",2],["Rose Road",2]],2,1,3,0],
        ["Mr. James'",25,[["Tamarind Terrace",3],["Pommerac Place",5],["Coconut Crescent",1],["Lemon Lane",1]],0,1,0,2],
        ["Mr. Paul's",12,[["Cedar Street",2],["Teak Terrace",4],["Mahogany Way",3],["Pine Place",1]],3,1,2,0],
        ["Mr. Clarke's",20,[["Tamarind Terrace",2],["Pommerac Place",5],["Coconut Crescent",2],["Lemon Lane",1]],1,1,0,3],
        ["Mrs. Ford's",15,[["Mango Lane",1],["Plum Place",4],["Guava Road",3],["Cherry Close",2]],3,1,2,0],
        ["Mr. Lewis'",30,[["Tamarind Terrace",2],["Pommerac Place",3],["Coconut Crescent",4],["Lemon Lane",1]],0,2,1,3],
        ["Mr. Peters'",20,[["Bamboo Blvd",3],["Palm Court",4],["Fern Avenue",1],["Moss Lane",2]],3,1,0,2],
        ["Mr. Ram's",40,[["Tamarind Terrace",1],["Pommerac Place",4],["Coconut Crescent",2],["Lemon Lane",3]],2,1,3,0],
        ["Mrs. Shaw's",10,[["Orchid Way",2],["Tulip Terrace",5],["Lily Lane",2],["Daisy Drive",1]],0,1,2,3],
        ["Mr. Gomez'",25,[["Tamarind Terrace",2],["Pommerac Place",4],["Coconut Crescent",1],["Lemon Lane",3]],1,1,3,2],
        ["Mr. Sammy's",20,[["Cedar Lane",1],["Teak Place",5],["Pine Road",3],["Oak Close",1]],2,1,2,0],
        ["Mrs. Singh's",10,[["Tamarind Terrace",1],["Pommerac Place",4],["Coconut Crescent",3],["Lemon Lane",2]],0,3,0,2],
        ["Mr. Ali's",12,[["Mango Drive",2],["Guava Gardens",4],["Cedar Court",3],["Lime Lane",1]],1,2,3,3],
        ["Ms. Persad's",15,[["Hibiscus Heights",1],["Orchid Oval",5],["Lotus Lane",2],["Rose Road",2]],2,3,0,0],
        ["Mrs. Khan's",20,[["Bamboo Blvd",2],["Palm Court",5],["Fern Avenue",2],["Moss Lane",1]],3,2,3,1],
        ["Mr. Grant's",25,[["Cedar Street",3],["Teak Terrace",4],["Mahogany Way",2],["Pine Place",1]],0,2,3,2],
        ["Ms. Reid's",30,[["Plum Place",1],["Cherry Close",3],["Avocado Ave",4],["Papaya Path",2]],1,3,0,3],
        ["Mrs. Clarke's",35,[["Tulip Terrace",2],["Lily Lane",3],["Daisy Drive",4],["Jasmine Way",1]],2,2,3,0],
        ["Mr. James'",40,[["Poui Place",4],["Samaan Street",3],["Cyp Close",2],["Balata Blvd",1]],3,2,3,1],
        ["Ms. Paul's",50,[["Tamarind Terrace",3],["Pommerac Place",5],["Coconut Crescent",1],["Lemon Lane",1]],0,1,3,2],
        ["Mrs. Lewis'",10,[["Mango Drive",1],["Guava Gardens",2],["Cedar Court",5],["Lime Lane",2]],1,3,0,3],
        ["Mr. Thomas'",12,[["Hibiscus Heights",2],["Orchid Oval",2],["Lotus Lane",5],["Rose Road",1]],2,2,3,0],
        ["Ms. Maharaj's",15,[["Bamboo Blvd",4],["Palm Court",2],["Fern Avenue",3],["Moss Lane",1]],3,2,3,1],
        ["Mrs. Peters'",20,[["Cedar Street",3],["Teak Terrace",2],["Mahogany Way",4],["Pine Place",1]],0,2,3,2],
        ["Mr. Ram's",25,[["Plum Place",5],["Cherry Close",2],["Avocado Ave",2],["Papaya Path",1]],1,2,3,3],
        ["Ms. Sammy's",30,[["Tulip Terrace",5],["Lily Lane",3],["Daisy Drive",1],["Jasmine Way",1]],2,1,3,0],
        ["Mrs. Gomez's",35,[["Poui Place",1],["Samaan Street",4],["Cyp Close",4],["Balata Blvd",1]],3,2,3,1],
        ["Mr. Joseph's",40,[["Tamarind Terrace",2],["Pommerac Place",4],["Coconut Crescent",2],["Lemon Lane",2]],0,1,3,2],
        ["Ms. Charles'",50,[["Mango Drive",3],["Guava Gardens",3],["Cedar Court",3],["Lime Lane",1]],1,2,3,3],
        ["Mrs. Baptiste's",10,[["Hibiscus Heights",4],["Orchid Oval",4],["Lotus Lane",1],["Rose Road",1]],2,1,3,0],
        ["Mr. Ford's",12,[["Bamboo Blvd",2],["Palm Court",3],["Fern Avenue",3],["Moss Lane",2]],3,2,3,1],
        ["Ms. King's",15,[["Cedar Street",1],["Teak Terrace",4],["Mahogany Way",3],["Pine Place",2]],0,3,0,2],
        ["Mrs. Shaw's",20,[["Plum Place",2],["Cherry Close",4],["Avocado Ave",3],["Papaya Path",1]],1,2,3,3],
        ["Mr. Barnes'",25,[["Tulip Terrace",1],["Lily Lane",5],["Daisy Drive",2],["Jasmine Way",2]],2,3,0,0],
        ["Ms. Vera's",30,[["Poui Place",2],["Samaan Street",5],["Cyp Close",2],["Balata Blvd",1]],3,2,3,1],
        ["Mrs. Lal's",35,[["Tamarind Terrace",3],["Pommerac Place",4],["Coconut Crescent",2],["Lemon Lane",1]],0,2,3,2],
        ["Mr. Mohammed's",40,[["Mango Drive",1],["Guava Gardens",3],["Cedar Court",4],["Lime Lane",2]],1,3,0,3],
        ["Ms. Hosein's",50,[["Hibiscus Heights",2],["Orchid Oval",3],["Lotus Lane",4],["Rose Road",1]],2,2,3,0],
        ["Mrs. Boodram's",10,[["Bamboo Blvd",4],["Palm Court",3],["Fern Avenue",2],["Moss Lane",1]],3,2,3,1],
        ["Mr. Seepersad's",12,[["Cedar Street",3],["Teak Terrace",5],["Mahogany Way",1],["Pine Place",1]],0,1,3,2],
        ["Ms. Rampersad's",15,[["Plum Place",1],["Cherry Close",2],["Avocado Ave",5],["Papaya Path",2]],1,3,0,3],
        ["Mrs. Sookdeo's",20,[["Tulip Terrace",2],["Lily Lane",2],["Daisy Drive",5],["Jasmine Way",1]],2,2,3,0],
        ["Mr. Narine's",25,[["Poui Place",4],["Samaan Street",2],["Cyp Close",3],["Balata Blvd",1]],3,2,3,1],
        ["Ms. Maraj's",30,[["Tamarind Terrace",3],["Pommerac Place",2],["Coconut Crescent",4],["Lemon Lane",1]],0,2,3,2],
        ["Mrs. Baksh's",35,[["Mango Drive",5],["Guava Gardens",2],["Cedar Court",2],["Lime Lane",1]],1,2,3,3],
        ["Mr. Ramdass'",40,[["Hibiscus Heights",5],["Orchid Oval",3],["Lotus Lane",1],["Rose Road",1]],2,1,3,0],
        ["Ms. Dookie's",50,[["Bamboo Blvd",1],["Palm Court",4],["Fern Avenue",4],["Moss Lane",1]],3,2,3,1],
        ["Mrs. Jagdeo's",10,[["Cedar Street",2],["Teak Terrace",4],["Mahogany Way",2],["Pine Place",2]],0,1,3,2],
        ["Mr. Kalloo's",12,[["Plum Place",3],["Cherry Close",3],["Avocado Ave",3],["Papaya Path",1]],1,2,3,3],
        ["Ms. Lutchman's",15,[["Tulip Terrace",4],["Lily Lane",4],["Daisy Drive",1],["Jasmine Way",1]],2,1,3,0],
        ["Mrs. Ramlal's",20,[["Poui Place",2],["Samaan Street",3],["Cyp Close",3],["Balata Blvd",2]],3,2,3,1],
        ["Mr. Sankar's",25,[["Tamarind Terrace",1],["Pommerac Place",4],["Coconut Crescent",3],["Lemon Lane",2]],0,3,0,2],
        ["Ms. Deonarine's",30,[["Mango Drive",2],["Guava Gardens",4],["Cedar Court",3],["Lime Lane",1]],1,2,3,3],
        ["Mrs. Raghunanan's",35,[["Hibiscus Heights",1],["Orchid Oval",5],["Lotus Lane",2],["Rose Road",2]],2,3,0,0],
        ["Mr. Gopaul's",40,[["Bamboo Blvd",2],["Palm Court",5],["Fern Avenue",2],["Moss Lane",1]],3,2,3,1],
        ["Ms. Baboolal's",50,[["Cedar Street",3],["Teak Terrace",4],["Mahogany Way",2],["Pine Place",1]],0,2,3,2],
      ],
      render([co, keyVal, rows, aIdx, bHi, bLo, cIdx]) {
        const houseIcon = (x, y) => `<path d="M${x},${y + 9} L${x + 8},${y} L${x + 16},${y + 9} L${x + 13},${y + 9} L${x + 13},${y + 20} L${x + 3},${y + 20} L${x + 3},${y + 9} Z" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
        const rowH = 30, oy = 32;
        const body = rows.map(([st, cnt], r) => {
          const y = oy + r * rowH;
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += houseIcon(142 + i * 26, y + 5);
          return `<text x="14" y="${y + 20}" font-family="Times New Roman, serif" font-size="13" font-weight="700">${st}</text>${icons}`;
        }).join('');
        const totIcons = rows.reduce((a, [, c]) => a + c, 0);
        const totHouses = totIcons * keyVal;
        const ansA = rows[aIdx][1] * keyVal;
        const ansB = (rows[bHi][1] - rows[bLo][1]) * keyVal;
        const ansC = Math.round((rows[cIdx][1] / totIcons) * 100);
        return {
          promptHtml: `<p class="q-text">${co} construction company built houses on four different streets, as on the pictograph below.</p>`,
          diagramHtml: `<svg viewBox="0 0 304 190" width="300" height="186" aria-label="Pictograph of houses">
            <rect x="6" y="6" width="292" height="148" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="14" y="24" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Number of houses under construction</text>
            <line x1="6" y1="30" x2="298" y2="30" stroke="#111" stroke-width="1.1"/>
            <line x1="134" y1="30" x2="134" y2="154" stroke="#111" stroke-width="1.1"/>
            ${body}
            <text x="108" y="178" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">(</text>
            ${houseIcon(116, 162)}
            <text x="138" y="178" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">= ${keyVal} houses)</text>
          </svg>
          <p class="q-text" style="margin-top:6px;">(a) How many houses are under construction in ${rows[aIdx][0]}? (1 mark)<br>(b) How many <b>more</b> houses were built on ${rows[bHi][0]} than on ${rows[bLo][0]}? (2 marks)<br>(c) What percentage (%) of houses under construction are on ${rows[cIdx][0]}? (2 marks)</p>`,
          answer: { a: ansA, b: ansB, c: ansC },
          solutionHtml: `<b>Answer:</b> (a) ${rows[aIdx][1]} &times; ${keyVal} = <b>${ansA} houses</b>;<br>(b) (${rows[bHi][1]} &minus; ${rows[bLo][1]}) &times; ${keyVal} = <b>${ansB} houses</b>;<br>(c) Total = ${totIcons} &times; ${keyVal} = ${totHouses} houses; (${rows[cIdx][1] * keyVal} / ${totHouses}) &times; 100% = <b>${ansC}%</b>.`,
        };
      },
    },
  ],
};
