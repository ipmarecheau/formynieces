/**
 * ============================================================================
 * T&T SEA 2009 Mathematics (04234011/T&T SEA 2009) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 *   - Section I:   Q1–Q20  (20 × 1 mark  = 20 marks)
 *   - Section II:  Q21–Q40 (2–3 marks ea = 50 marks)
 *   - Section III: Q41–Q46 (6 × 5 marks  = 30 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2009,
  code: '04234011/T&T SEA 2009',
  title: 'T&T SEA 2009 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION 1 (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [3],
      variants: [
        [71463, 'TENS', 1],
        [48295, 'HUNDREDS', 2],
        [63518, 'THOUSANDS', 3],
        [92741, 'TENS OF THOUSANDS', 4],
        [35826, 'ONES', 0],
        [84672, 'TENS', 1],
        [59314, 'HUNDREDS', 2],
        [27953, 'THOUSANDS', 3],
        [61489, 'TENS', 1],
        [43728, 'HUNDREDS', 2],
        [89531, 'THOUSANDS', 3],
        [52864, 'TENS OF THOUSANDS', 4],
        [76349, 'TENS', 1],
        [38157, 'HUNDREDS', 2],
        [94286, 'THOUSANDS', 3],
        [65712, 'TENS', 1],
        [42875, 'ONES', 0],
        [38176, 'TENS', 1],
        [13452, 'HUNDREDS', 2],
        [18256, 'THOUSANDS', 3],
        [65987, 'TENS OF THOUSANDS', 4],
        [18926, 'ONES', 0],
        [98645, 'TENS', 1],
        [58264, 'HUNDREDS', 2],
        [32154, 'THOUSANDS', 3],
        [27436, 'TENS OF THOUSANDS', 4],
        [59476, 'ONES', 0],
        [28963, 'TENS', 1],
        [26513, 'HUNDREDS', 2],
        [13867, 'THOUSANDS', 3],
        [75234, 'TENS OF THOUSANDS', 4],
        [94657, 'ONES', 0],
        [48315, 'TENS', 1],
        [85149, 'HUNDREDS', 2],
        [63152, 'THOUSANDS', 3],
        [49218, 'TENS OF THOUSANDS', 4],
        [16395, 'ONES', 0],
        [47921, 'TENS', 1],
        [85971, 'HUNDREDS', 2],
        [29765, 'THOUSANDS', 3],
        [28546, 'TENS OF THOUSANDS', 4],
        [86723, 'ONES', 0],
        [98241, 'TENS', 1],
        [41826, 'HUNDREDS', 2],
        [51376, 'THOUSANDS', 3],
        [85261, 'TENS OF THOUSANDS', 4],
        [67941, 'ONES', 0],
        [74618, 'TENS', 1],
        [85732, 'HUNDREDS', 2],
        [96412, 'THOUSANDS', 3],
        [28731, 'TENS OF THOUSANDS', 4],
        [34621, 'ONES', 0],
        [62814, 'TENS', 1],
        [28316, 'HUNDREDS', 2],
        [16853, 'THOUSANDS', 3],
        [79651, 'TENS OF THOUSANDS', 4],
        [72459, 'ONES', 0],
        [41769, 'TENS', 1],
        [43759, 'HUNDREDS', 2],
        [97265, 'THOUSANDS', 3],
        [13496, 'TENS OF THOUSANDS', 4],
      ],
      render([num, placeName, pow10]) {
        const s = String(num);
        const fmt = s.length > 3 ? `${s.slice(0, s.length - 3)} ${s.slice(-3)}` : s;
        const ans = Math.floor(num / Math.pow(10, pow10)) % 10;
        return {
          promptHtml: `<p class="q-text">Which digit in the numeral <b>${fmt}</b> represents ${placeName}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — In <b>${fmt}</b>, the digit in the ${placeName.toLowerCase()} place is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        [1203004, 'one million two hundred and three thousand and four'],
        [1405008, 'one million four hundred and five thousand and eight'],
        [2306009, 'two million three hundred and six thousand and nine'],
        [1050012, 'one million fifty thousand and twelve'],
        [3104007, 'three million one hundred and four thousand and seven'],
        [1600025, 'one million six hundred thousand and twenty-five'],
        [2080015, 'two million eighty thousand and fifteen'],
        [1702006, 'one million seven hundred and two thousand and six'],
        [4501003, 'four million five hundred and one thousand and three'],
        [1009040, 'one million nine thousand and forty'],
        [2904002, 'two million nine hundred and four thousand and two'],
        [1308019, 'one million three hundred and eight thousand and nineteen'],
        [5200008, 'five million two hundred thousand and eight'],
        [1807030, 'one million eight hundred and seven thousand and thirty'],
        [3040006, 'three million forty thousand and six'],
        [1506001, 'one million five hundred and six thousand and one'],
        [1102005, 'one million one hundred and two thousand and five'],
        [1304009, 'one million three hundred and four thousand and nine'],
        [2105003, 'two million one hundred and five thousand and three'],
        [2407006, 'two million four hundred and seven thousand and six'],
        [3208004, 'three million two hundred and eight thousand and four'],
        [3501009, 'three million five hundred and one thousand and nine'],
        [4106002, 'four million one hundred and six thousand and two'],
        [4302007, 'four million three hundred and two thousand and seven'],
        [5109004, 'five million one hundred and nine thousand and four'],
        [5403006, 'five million four hundred and three thousand and six'],
        [6204008, 'six million two hundred and four thousand and eight'],
        [6507001, 'six million five hundred and seven thousand and one'],
        [7103005, 'seven million one hundred and three thousand and five'],
        [7408002, 'seven million four hundred and eight thousand and two'],
        [8201009, 'eight million two hundred and one thousand and nine'],
        [8305004, 'eight million three hundred and five thousand and four'],
        [9104007, 'nine million one hundred and four thousand and seven'],
        [9206003, 'nine million two hundred and six thousand and three'],
        [1020014, 'one million twenty thousand and fourteen'],
        [1070018, 'one million seventy thousand and eighteen'],
        [2030016, 'two million thirty thousand and sixteen'],
        [2060024, 'two million sixty thousand and twenty-four'],
        [3090011, 'three million ninety thousand and eleven'],
        [4050027, 'four million fifty thousand and twenty-seven'],
        [5040013, 'five million forty thousand and thirteen'],
        [6080019, 'six million eighty thousand and nineteen'],
        [7020035, 'seven million twenty thousand and thirty-five'],
        [8070042, 'eight million seventy thousand and forty-two'],
        [9030017, 'nine million thirty thousand and seventeen'],
        [1004050, 'one million four thousand and fifty'],
        [2007060, 'two million seven thousand and sixty'],
        [3005080, 'three million five thousand and eighty'],
        [4008020, 'four million eight thousand and twenty'],
        [5006070, 'five million six thousand and seventy'],
        [6003090, 'six million three thousand and ninety'],
        [7009015, 'seven million nine thousand and fifteen'],
        [8002028, 'eight million two thousand and twenty-eight'],
        [9004036, 'nine million four thousand and thirty-six'],
        [1700014, 'one million seven hundred thousand and fourteen'],
        [2800032, 'two million eight hundred thousand and thirty-two'],
        [3400045, 'three million four hundred thousand and forty-five'],
        [4900018, 'four million nine hundred thousand and eighteen'],
        [5600027, 'five million six hundred thousand and twenty-seven'],
        [6300051, 'six million three hundred thousand and fifty-one'],
        [7500064, 'seven million five hundred thousand and sixty-four'],
      ],
      render([num, words]) {
        const fmt = num.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the numeral for the number <b>${words}</b>.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt}</b> — Write each place-value period carefully with zero placeholders: <b>${fmt}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [21],
      variants: [
        [568, 15], [436, 14], [625, 16], [348, 18],
        [714, 12], [529, 15], [483, 17], [654, 13],
        [376, 19], [812, 14], [495, 16], [537, 13],
        [642, 15], [389, 14], [728, 12], [465, 18],
        [214, 12],
        [228, 13],
        [242, 14],
        [256, 15],
        [270, 16],
        [279, 17],
        [293, 18],
        [307, 19],
        [321, 23],
        [335, 24],
        [344, 25],
        [358, 26],
        [372, 27],
        [386, 28],
        [400, 29],
        [409, 32],
        [423, 34],
        [437, 35],
        [451, 36],
        [465, 12],
        [474, 13],
        [488, 14],
        [502, 15],
        [516, 16],
        [530, 17],
        [539, 18],
        [553, 19],
        [567, 23],
        [581, 24],
        [595, 25],
        [604, 26],
        [618, 27],
        [632, 28],
        [646, 29],
        [660, 32],
        [669, 34],
        [683, 35],
        [697, 36],
        [711, 12],
        [725, 13],
        [734, 14],
        [748, 15],
        [762, 16],
        [776, 17],
        [790, 18],
      ],
      render([a, b]) {
        const ans = a * b;
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${a} &times; ${b}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toLocaleString('en-US')}</b> — ${a} &times; ${b} = (${a} &times; ${Math.floor(b / 10) * 10}) + (${a} &times; ${b % 10}) = ${a * Math.floor(b / 10) * 10} + ${a * (b % 10)} = <b>${ans.toLocaleString('en-US')}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [85, 86],
      variants: [
        [2.4, 0.8], [3.6, 0.9], [4.2, 0.6], [3.5, 0.7],
        [4.8, 0.8], [5.4, 0.6], [6.3, 0.9], [3.2, 0.4],
        [4.5, 0.5], [2.8, 0.7], [5.6, 0.8], [4.9, 0.7],
        [7.2, 0.9], [2.7, 0.3], [6.4, 0.8], [3.6, 0.4],
        [0.6, 0.3],
        [0.9, 0.3],
        [1.2, 0.3],
        [1.5, 0.3],
        [1.8, 0.3],
        [2.1, 0.3],
        [2.4, 0.3],
        [3.3, 0.3],
        [3.6, 0.3],
        [3.9, 0.3],
        [4.2, 0.3],
        [4.5, 0.3],
        [0.8, 0.4],
        [1.2, 0.4],
        [1.6, 0.4],
        [2.4, 0.4],
        [2.8, 0.4],
        [4.4, 0.4],
        [4.8, 0.4],
        [5.2, 0.4],
        [5.6, 0.4],
        [1.2, 0.6],
        [1.8, 0.6],
        [2.4, 0.6],
        [3.6, 0.6],
        [4.8, 0.6],
        [6.6, 0.6],
        [7.2, 0.6],
        [7.8, 0.6],
        [8.4, 0.6],
        [1.4, 0.7],
        [2.1, 0.7],
        [4.2, 0.7],
        [5.6, 0.7],
        [6.3, 0.7],
        [7.7, 0.7],
        [8.4, 0.7],
        [9.1, 0.7],
        [9.8, 0.7],
        [10.5, 0.7],
        [1.6, 0.8],
        [3.2, 0.8],
        [7.2, 0.8],
        [8.8, 0.8],
        [9.6, 0.8],
      ],
      render([a, b]) {
        const ans = Math.round((a / b) * 1000) / 1000;
        const a10 = Math.round(a * 10), b10 = Math.round(b * 10);
        return {
          promptHtml: `<p class="q-text">Calculate:</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;">${a.toFixed(1)} &divide; ${b.toFixed(1)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Multiply both numbers by 10 to clear the decimal: ${a10} &divide; ${b10} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90],
      variants: [
        ['Carla', 60, 75, 'Mathematics'],
        ['Devon', 36, 45, 'Mathematics'],
        ['Asha', 42, 60, 'Science'],
        ['Marcus', 18, 25, 'Spelling'],
        ['Nadia', 39, 50, 'Mathematics'],
        ['Kieran', 27, 30, 'English'],
        ['Tasha', 28, 40, 'Mathematics'],
        ['Ravi', 48, 80, 'Social Studies'],
        ['Sonia', 54, 60, 'Mathematics'],
        ['Liam', 21, 35, 'Science'],
        ['Priya', 63, 75, 'Mathematics'],
        ['Andre', 32, 50, 'English'],
        ['Zara', 45, 75, 'Mathematics'],
        ['Caleb', 34, 40, 'Science'],
        ['Maya', 56, 80, 'Mathematics'],
        ['Joel', 19, 25, 'Mathematics'],
        ['Shania', 12, 20, 'Mathematics'],
        ['Darius', 15, 20, 'Science'],
        ['Anjali', 17, 20, 'English'],
        ['Shaquille', 19, 20, 'Social Studies'],
        ['Savitri', 14, 25, 'Spelling'],
        ['Jaden', 16, 25, 'Reading'],
        ['Brianna', 21, 25, 'Grammar'],
        ['Stefan', 22, 25, 'Mathematics'],
        ['Hannah', 23, 25, 'Science'],
        ['Akash', 18, 30, 'English'],
        ['Gabrielle', 21, 30, 'Social Studies'],
        ['Brandon', 24, 30, 'Spelling'],
        ['Simone', 14, 35, 'Reading'],
        ['Josiah', 28, 35, 'Grammar'],
        ['Keisha', 18, 40, 'Mathematics'],
        ['Elijah', 22, 40, 'Science'],
        ['Avril', 26, 40, 'English'],
        ['Trevor', 30, 40, 'Social Studies'],
        ['Renee', 36, 40, 'Spelling'],
        ['Curtis', 38, 40, 'Reading'],
        ['Amara', 18, 45, 'Grammar'],
        ['Jabari', 27, 45, 'Mathematics'],
        ['Imani', 29, 50, 'Science'],
        ['Saeed', 31, 50, 'English'],
        ['Serena', 33, 50, 'Social Studies'],
        ['Arjun', 37, 50, 'Spelling'],
        ['Naomi', 41, 50, 'Reading'],
        ['Nikhil', 43, 50, 'Grammar'],
        ['Esther', 46, 50, 'Mathematics'],
        ['Lucas', 47, 50, 'Science'],
        ['Leah', 33, 60, 'English'],
        ['Gideon', 39, 60, 'Social Studies'],
        ['Shalini', 45, 60, 'Spelling'],
        ['Keston', 48, 60, 'Reading'],
        ['Varsha', 51, 60, 'Grammar'],
        ['Rondell', 21, 70, 'Mathematics'],
        ['Nisha', 35, 70, 'Science'],
        ['Kadeem', 49, 70, 'English'],
        ['Pooja', 56, 70, 'Social Studies'],
        ['Dinesh', 63, 70, 'Spelling'],
        ['Tanya', 36, 75, 'Reading'],
        ['Suresh', 42, 75, 'Grammar'],
        ['Kendra', 48, 75, 'Mathematics'],
        ['Ramesh', 51, 75, 'Science'],
        ['Rochelle', 54, 75, 'English'],
      ],
      render([name, got, tot, subj], S) {
        const ans = Math.round((got / tot) * 100);
        return {
          promptHtml: `<p class="q-text">${name} scored ${got} marks out of ${tot} on a ${subj} test. Express ${name}'s score as a <b>percentage</b>.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — ${S.frac(got, tot)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [79],
      variants: [
        [['0.43', '0.6', '0.079'], 'LARGEST'],
        [['0.52', '0.7', '0.089'], 'LARGEST'],
        [['0.38', '0.095', '0.4'], 'LARGEST'],
        [['0.65', '0.8', '0.199'], 'LARGEST'],
        [['0.29', '0.3', '0.098'], 'LARGEST'],
        [['0.48', '0.5', '0.084'], 'LARGEST'],
        [['0.17', '0.2', '0.096'], 'LARGEST'],
        [['0.74', '0.9', '0.088'], 'LARGEST'],
        [['0.56', '0.068', '0.6'], 'SMALLEST'],
        [['0.34', '0.4', '0.049'], 'SMALLEST'],
        [['0.81', '0.9', '0.099'], 'LARGEST'],
        [['0.45', '0.075', '0.5'], 'SMALLEST'],
        [['0.62', '0.7', '0.074'], 'LARGEST'],
        [['0.23', '0.3', '0.087'], 'SMALLEST'],
        [['0.78', '0.8', '0.092'], 'LARGEST'],
        [['0.19', '0.2', '0.065'], 'SMALLEST'],
        [['0.22', '0.1', '0.034'], 'LARGEST'],
        [['0.219', '0.25', '0.2'], 'SMALLEST'],
        [['0.3', '0.085', '0.38'], 'LARGEST'],
        [['0.32', '0.4', '0.061'], 'SMALLEST'],
        [['0.546', '0.55', '0.5'], 'LARGEST'],
        [['0.6', '0.022', '0.68'], 'SMALLEST'],
        [['0.62', '0.7', '0.097'], 'LARGEST'],
        [['0.873', '0.85', '0.8'], 'SMALLEST'],
        [['0.1', '0.059', '0.21'], 'LARGEST'],
        [['0.14', '0.2', '0.035'], 'SMALLEST'],
        [['0.311', '0.37', '0.3'], 'LARGEST'],
        [['0.4', '0.086', '0.41'], 'SMALLEST'],
        [['0.44', '0.5', '0.062'], 'LARGEST'],
        [['0.647', '0.67', '0.6'], 'SMALLEST'],
        [['0.7', '0.023', '0.71'], 'LARGEST'],
        [['0.74', '0.8', '0.098'], 'SMALLEST'],
        [['0.115', '0.29', '0.1'], 'LARGEST'],
        [['0.2', '0.081', '0.23'], 'SMALLEST'],
        [['0.26', '0.3', '0.066'], 'LARGEST'],
        [['0.442', '0.49', '0.4'], 'SMALLEST'],
        [['0.5', '0.027', '0.53'], 'LARGEST'],
        [['0.56', '0.6', '0.093'], 'SMALLEST'],
        [['0.778', '0.79', '0.7'], 'LARGEST'],
        [['0.8', '0.054', '0.83'], 'SMALLEST'],
        [['0.28', '0.1', '0.031'], 'LARGEST'],
        [['0.216', '0.22', '0.2'], 'SMALLEST'],
        [['0.3', '0.082', '0.35'], 'LARGEST'],
        [['0.38', '0.4', '0.067'], 'SMALLEST'],
        [['0.543', '0.52', '0.5'], 'LARGEST'],
        [['0.6', '0.028', '0.65'], 'SMALLEST'],
        [['0.68', '0.7', '0.094'], 'LARGEST'],
        [['0.879', '0.82', '0.8'], 'SMALLEST'],
        [['0.1', '0.086', '0.27'], 'LARGEST'],
        [['0.11', '0.2', '0.062'], 'SMALLEST'],
        [['0.347', '0.34', '0.3'], 'LARGEST'],
        [['0.4', '0.023', '0.47'], 'SMALLEST'],
        [['0.41', '0.5', '0.098'], 'LARGEST'],
        [['0.674', '0.64', '0.6'], 'SMALLEST'],
        [['0.7', '0.059', '0.77'], 'LARGEST'],
        [['0.71', '0.8', '0.035'], 'SMALLEST'],
        [['0.112', '0.26', '0.1'], 'LARGEST'],
        [['0.2', '0.087', '0.29'], 'SMALLEST'],
        [['0.23', '0.3', '0.063'], 'LARGEST'],
        [['0.448', '0.46', '0.4'], 'SMALLEST'],
        [['0.5', '0.024', '0.59'], 'LARGEST'],
      ],
      render([strs, mode]) {
        const vals = strs.map(Number);
        const ans = mode === 'LARGEST' ? Math.max(...vals) : Math.min(...vals);
        const padded = strs.map((s) => Number(s).toFixed(3)).join(', ');
        return {
          promptHtml: `<p class="q-text">Write the ${mode} decimal fraction in the set below.</p>
            <p class="q-text" style="margin-left:24px;font-size:17px;letter-spacing:1px;">${strs.join(' &nbsp;,&nbsp;&nbsp; ')}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Rewrite with 3 decimal places: ${padded}. The ${mode.toLowerCase()} is <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [34, 38],
      variants: [
        [57896, 'tens'],
        [43682, 'tens'],
        [81945, 'tens'],
        [62739, 'tens'],
        [34571, 'tens'],
        [91864, 'tens'],
        [72483, 'tens'],
        [25697, 'tens'],
        [86321, 'tens'],
        [49175, 'tens'],
        [68429, 'tens'],
        [37954, 'tens'],
        [54268, 'tens'],
        [92713, 'tens'],
        [75346, 'tens'],
        [41892, 'tens'],
        [53789, 'tens'],
        [91847, 'tens'],
        [18765, 'tens'],
        [84362, 'tens'],
        [84795, 'tens'],
        [43562, 'tens'],
        [83725, 'tens'],
        [23941, 'tens'],
        [13742, 'tens'],
        [91285, 'tens'],
        [92836, 'tens'],
        [18293, 'tens'],
        [23658, 'tens'],
        [83796, 'tens'],
        [78196, 'tens'],
        [23146, 'tens'],
        [31492, 'tens'],
        [74215, 'tens'],
        [49587, 'tens'],
        [57983, 'tens'],
        [56328, 'tens'],
        [78324, 'tens'],
        [31546, 'tens'],
        [51378, 'tens'],
        [32618, 'tens'],
        [34298, 'tens'],
        [51384, 'tens'],
        [54697, 'tens'],
        [42653, 'tens'],
        [98512, 'tens'],
        [63584, 'tens'],
        [48697, 'tens'],
        [94231, 'tens'],
        [78125, 'tens'],
        [26487, 'tens'],
        [34217, 'tens'],
        [19782, 'tens'],
        [12456, 'tens'],
        [69751, 'tens'],
        [98253, 'tens'],
        [47369, 'tens'],
        [37169, 'tens'],
        [26534, 'tens'],
        [18456, 'tens'],
        [34629, 'tens'],
      ],
      render([start]) {
        const s = String(start);
        // Remove the tens digit (second from right) at each step
        const r1 = s;
        const r2 = r1.slice(0, -2) + r1.slice(-1);
        const r3 = r2.slice(0, -2) + r2.slice(-1);
        const r4 = r3.slice(0, -2) + r3.slice(-1);
        const fmt = (str) => (str.length > 3 ? `${str.slice(0, str.length - 3)} ${str.slice(-3)}` : str);
        const ans = Number(r4);
        return {
          promptHtml: `<p class="q-text">Each number in the pattern below is formed by removing 1 digit from the number above it.</p>
            <table class="exam-table" style="width:180px;margin:8px 0 8px 36px;">
              <tr><td style="font-size:15.5px;">${fmt(r1)}</td></tr>
              <tr><td style="font-size:15.5px;">${fmt(r2)}</td></tr>
              <tr><td style="font-size:15.5px;">${fmt(r3)}</td></tr>
              <tr><td style="height:28px;">&nbsp;</td></tr>
            </table>
            <p class="q-text">Fill in the box to complete the pattern.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Each step removes the <b>tens</b> digit (second from the right): ${fmt(r1)} &rarr; ${fmt(r2)} &rarr; ${fmt(r3)} &rarr; <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        [[0, 2, 3, 4, 16]],
        [[0, 1, 2, 6, 7, 12]],
        [[0, 2, 3, 6, 8, 12, 14]],
        [[0, 1, 2, 3, 4, 5, 12, 13]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8]],
        [[0, 2, 4, 12]],
        [[0, 2, 4, 6, 8, 10, 12, 14, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]],
        [[1, 3, 5]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]],
        [[0, 4]],
        [[0, 2, 3, 4, 5, 15, 16]],
        [[0, 1, 2, 6, 7, 8, 12, 13, 14, 15]],
        [[0, 1]],
        [[4, 5, 6]],
        [[8, 9, 10, 11]],
        [[12, 13, 14, 15, 16]],
        [[0, 1, 2, 3, 16, 17]],
        [[2, 3, 4, 5, 6, 7, 8]],
        [[6, 7, 8, 9, 10, 11, 12, 13]],
        [[0, 10, 11, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 14, 15, 16, 17]],
        [[4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]],
        [[0, 1, 2, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 16, 17]],
        [[2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]],
        [[9, 11]],
        [[13, 15, 17]],
        [[1, 3, 5, 17]],
        [[3, 5, 7, 9, 11]],
        [[7, 9, 11, 13, 15, 17]],
        [[1, 3, 5, 11, 13, 15, 17]],
        [[1, 3, 5, 7, 9, 11, 15, 17]],
        [[1, 3, 5, 7, 9, 11, 13, 15, 17]],
        [[1, 3, 5, 6, 7, 9, 11, 13, 15, 17]],
        [[1, 3, 5, 7, 9, 10, 11, 12, 13, 15, 17]],
        [[0, 1, 3, 5, 7, 9, 11, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 13, 15, 17]],
        [[1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 17]],
        [[0, 1, 3, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 9, 11, 12, 13, 14, 15, 16, 17]],
        [[0, 3]],
        [[4, 7, 10]],
        [[8, 11, 14, 17]],
        [[0, 3, 6, 12, 15]],
        [[1, 4, 7, 10, 13, 16]],
        [[2, 3, 5, 8, 11, 14, 17]],
        [[0, 3, 6, 7, 8, 9, 12, 15]],
        [[1, 4, 7, 10, 11, 12, 13, 14, 16]],
        [[0, 1, 2, 5, 8, 11, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 9, 12, 15]],
        [[1, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16]],
        [[0, 2, 5, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 9, 12, 13, 14, 15, 16, 17]],
        [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 16, 17]],
        [[9, 14]],
        [[0, 5, 13]],
      ],
      render([shadedIdx], S) {
        const total = 18;
        const shadedSet = new Set(shadedIdx);
        const s = 30;
        const h = s * Math.sqrt(3) / 2;
        const centers = [
          [56, 44],                 // Hex 1: top-left (indices 0..5)
          [56 + 1.5 * s, 44 + h],   // Hex 2: right (indices 6..11)
          [56, 44 + 2 * h],         // Hex 3: bottom-left (indices 12..17)
        ];
        let tris = '';
        let idx = 0;
        centers.forEach(([cx, cy]) => {
          const verts = [
            [cx + s, cy],
            [cx + s / 2, cy - h],
            [cx - s / 2, cy - h],
            [cx - s, cy],
            [cx - s / 2, cy + h],
            [cx + s / 2, cy + h],
          ];
          for (let i = 0; i < 6; i++) {
            const p1 = verts[i], p2 = verts[(i + 1) % 6];
            const pts = `${cx.toFixed(1)},${cy.toFixed(1)} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
            const fill = shadedSet.has(idx) ? 'url(#q8-hatch)' : '#ffffff';
            tris += `<polygon points="${pts}" fill="${fill}" stroke="#111" stroke-width="1.25"/>`;
            idx++;
          }
        });
        const svg = `<svg viewBox="0 0 185 162" width="185" height="162" aria-label="Three hexagons divided into 18 equal triangles">
          <defs>
            <pattern id="q8-hatch" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#e5e7eb"/>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#222" stroke-width="1.4"/>
            </pattern>
          </defs>
          ${tris}
        </svg>`;
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const cnt = shadedIdx.length;
        const g = gcd(cnt, total);
        const rn = cnt / g, rd = total / g;
        return {
          promptHtml: `<p class="q-text">What FRACTION of the entire shape below is shaded?</p>`,
          diagramHtml: svg,
          answer: { str: `${rn}/${rd}`, dec: cnt / total },
          solutionHtml: `<b>Answer: ${S.frac(rn, rd)}</b>${g > 1 ? ` (or ${S.frac(cnt, total)})` : ''} — The 3 hexagons contain 3 &times; 6 = 18 equal triangles, and <b>${cnt}</b> are shaded: ${S.frac(cnt, total)}${g > 1 ? ` = ${S.frac(rn, rd)}` : ''}.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [132, 133],
      variants: [
        ['John', 'Jeff', 4.5, 2.0, 6],
        ['Mark', 'Paul', 5.0, 2.5, 6],
        ['Lisa', 'Tara', 5.5, 3.0, 6],
        ['Sam', 'Kyle', 4.8, 2.3, 6],
        ['Anna', 'Sara', 5.2, 1.7, 6],
        ['Devon', 'Ryan', 4.6, 1.5, 6],
        ['Nia', 'Zoe', 5.4, 2.2, 6],
        ['Adam', 'Ben', 4.9, 2.4, 6],
        ['Jade', 'Maya', 5.8, 2.6, 6],
        ['Owen', 'Noah', 4.7, 1.9, 6],
        ['Ria', 'Kira', 5.3, 2.8, 6],
        ['Luke', 'Sean', 4.4, 1.6, 6],
        ['Tina', 'Gina', 5.6, 3.1, 6],
        ['Liam', 'Troy', 5.1, 2.0, 6],
        ['Cora', 'Ella', 4.3, 1.8, 6],
        ['Omar', 'Carl', 5.7, 2.5, 6],
        ['Kevon', 'Shania', 2.3, 1.2, 6],
        ['Darius', 'Kavita', 3.5, 1.7, 6],
        ['Rohan', 'Anjali', 4.7, 2.2, 6],
        ['Shaquille', 'Meera', 5.9, 2.7, 6],
        ['Tariq', 'Savitri', 4.7, 3.2, 6],
        ['Jaden', 'Krystal', 3.5, 1.3, 6],
        ['Malik', 'Brianna', 4.7, 1.8, 6],
        ['Stefan', 'Chloe', 3.5, 2.3, 6],
        ['Vishal', 'Hannah', 4.7, 2.8, 6],
        ['Akash', 'Alyssa', 5.9, 3.3, 6],
        ['Navin', 'Gabrielle', 4.7, 1.4, 6],
        ['Brandon', 'Danielle', 3.5, 1.9, 6],
        ['Isaiah', 'Simone', 4.7, 2.4, 6],
        ['Josiah', 'Monique', 5.9, 2.9, 6],
        ['Micah', 'Keisha', 4.7, 3.4, 6],
        ['Elijah', 'Tricia', 3.5, 1.5, 6],
        ['Gavin', 'Avril', 4.7, 2, 6],
        ['Trevor', 'Chantal', 5.9, 2.5, 6],
        ['Darren', 'Renee', 4.7, 3, 6],
        ['Curtis', 'Celeste', 5.9, 3.5, 6],
        ['Keon', 'Amara', 4.7, 1.6, 6],
        ['Jabari', 'Zuri', 3.5, 2.1, 6],
        ['Kofi', 'Imani', 4.7, 2.6, 6],
        ['Saeed', 'Nyla', 5.9, 3.1, 6],
        ['Imran', 'Serena', 2.3, 1.2, 6],
        ['Arjun', 'Camille', 3.5, 1.7, 6],
        ['Vikas', 'Naomi', 4.7, 2.2, 6],
        ['Nikhil', 'Miriam', 5.9, 2.7, 6],
        ['Ethan', 'Esther', 4.7, 3.2, 6],
        ['Lucas', 'Rachel', 3.5, 1.3, 6],
        ['Dylan', 'Leah', 4.7, 1.8, 6],
        ['Gideon', 'Rebecca', 3.5, 2.3, 6],
        ['Xavier', 'Shalini', 4.7, 2.8, 6],
        ['Keston', 'Devi', 5.9, 3.3, 6],
        ['Akeem', 'Varsha', 4.7, 1.4, 6],
        ['Rondell', 'Deepa', 3.5, 1.9, 6],
        ['Stefon', 'Nisha', 4.7, 2.4, 6],
        ['Kadeem', 'Roshni', 5.9, 2.9, 6],
        ['Shamir', 'Pooja', 4.7, 3.4, 6],
        ['Dinesh', 'Karishma', 3.5, 1.5, 6],
        ['Rajesh', 'Tanya', 4.7, 2, 6],
        ['Suresh', 'Alana', 5.9, 2.5, 6],
        ['Anil', 'Kendra', 4.7, 3, 6],
        ['Ramesh', 'Alicia', 5.9, 3.5, 6],
        ['Sunil', 'Rochelle', 4.7, 1.6, 6],
      ],
      render([n1, n2, l1, l2, maxCm]) {
        const ox = 24, pxPerCm = 48;
        let ticks = '';
        for (let mm = 0; mm <= maxCm * 10; mm++) {
          const x = ox + (mm / 10) * pxPerCm;
          const isCm = mm % 10 === 0, isHalf = mm % 5 === 0;
          const yTop = isCm ? 24 : isHalf ? 29 : 33;
          ticks += `<line x1="${x.toFixed(1)}" y1="${yTop}" x2="${x.toFixed(1)}" y2="42" stroke="#111" stroke-width="${isCm ? 1.3 : 0.85}"/>`;
          if (isCm) ticks += `<text x="${x.toFixed(1)}" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${mm / 10}</text>`;
        }
        const drawPencil = (len, y, label) => {
          const tipX = ox + len * pxPerCm;
          const bodyEnd = tipX - 18;
          return `
            <rect x="${ox}" y="${y}" width="8" height="12" rx="3" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
            <rect x="${ox + 8}" y="${y}" width="${Math.max(10, bodyEnd - ox - 8).toFixed(1)}" height="12" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <polygon points="${bodyEnd.toFixed(1)},${y} ${tipX.toFixed(1)},${y + 6} ${bodyEnd.toFixed(1)},${y + 12}" fill="#f3f4f6" stroke="#111" stroke-width="1.2"/>
            <polygon points="${(tipX - 5).toFixed(1)},${y + 4.3} ${tipX.toFixed(1)},${y + 6} ${(tipX - 5).toFixed(1)},${y + 7.7}" fill="#111"/>
            <text x="${(tipX + 12).toFixed(1)}" y="${y + 10}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${label}'s pencil</text>`;
        };
        const svg = `<svg viewBox="0 0 430 118" width="415" height="114" aria-label="Centimetre ruler with two pencils">
          <line x1="${ox}" y1="38" x2="${ox + maxCm * pxPerCm}" y2="38" stroke="#111" stroke-width="1.2"/>
          ${ticks}
          <text x="${ox + maxCm * pxPerCm + 10}" y="42" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">cm</text>
          ${drawPencil(l1, 56, n1)}
          ${drawPencil(l2, 86, n2)}
        </svg>`;
        const ans = Number((l1 - l2).toFixed(1));
        return {
          promptHtml: `<p class="q-text">How many centimetres LONGER is ${n1}'s pencil than ${n2}'s pencil?</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — ${n1}'s pencil = ${l1.toFixed(1)} cm, ${n2}'s pencil = ${l2.toFixed(1)} cm. Difference = ${l1.toFixed(1)} &minus; ${l2.toFixed(1)} = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [25, 10], [18, 12], [30, 8], [24, 15],
        [16, 11], [35, 6], [28, 9], [20, 14],
        [32, 7], [15, 16], [40, 8], [22, 10],
        [27, 6], [36, 5], [19, 10], [45, 4],
        [12, 5],
        [16, 6],
        [21, 7],
        [25, 8],
        [30, 9],
        [35, 10],
        [40, 11],
        [45, 12],
        [52, 13],
        [60, 14],
        [15, 15],
        [20, 16],
        [24, 18],
        [28, 20],
        [14, 7],
        [18, 8],
        [22, 9],
        [26, 10],
        [32, 11],
        [36, 12],
        [42, 13],
        [48, 14],
        [54, 15],
        [12, 16],
        [16, 18],
        [21, 20],
        [25, 5],
        [30, 6],
        [15, 9],
        [20, 10],
        [24, 11],
        [28, 12],
        [34, 13],
        [38, 14],
        [44, 15],
        [50, 16],
        [56, 18],
        [14, 20],
        [18, 5],
        [22, 6],
        [26, 7],
        [32, 8],
        [21, 12],
        [25, 13],
        [30, 14],
      ],
      render([area, len]) {
        const ans = area * len;
        const svg = `<svg viewBox="0 0 260 112" width="248" height="108" aria-label="Cuboid with shaded end face">
          <defs>
            <pattern id="q10-h" width="6" height="6" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <rect width="6" height="6" fill="#f3f4f6"/>
              <line x1="0" y1="0" x2="0" y2="6" stroke="#333" stroke-width="1"/>
            </pattern>
          </defs>
          <!-- Hidden dashed edges -->
          <line x1="154" y1="16" x2="154" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="36" y1="84" x2="154" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="154" y1="66" x2="210" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <!-- Shaded front face -->
          <rect x="36" y="34" width="56" height="50" fill="url(#q10-h)" stroke="#111" stroke-width="1.4"/>
          <rect x="40" y="50" width="48" height="18" fill="#fff"/>
          <text x="64" y="63" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${area} cm&sup2;</text>
          <!-- Top & right faces -->
          <polygon points="36,34 154,16 210,16 92,34" fill="none" stroke="#111" stroke-width="1.4"/>
          <polygon points="92,34 210,16 210,66 92,84" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="158" y="93" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The length of the cuboid below is ${len} cm. The area of the shaded face is ${area} cm&sup2;.</p>
            <p class="q-text">Calculate the volume of the cuboid.</p>`,
          diagramHtml: svg,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Volume = Area of cross-section &times; Length = ${area} &times; ${len} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [87, 88],
      variants: [
        ['football', 199.00, 'cricket ball', 72.50],
        ['basketball', 215.00, 'tennis ball', 48.50],
        ['volleyball', 175.00, 'badminton shuttle', 36.25],
        ['football', 240.00, 'baseball', 84.75],
        ['rugby ball', 188.00, 'squash ball', 52.50],
        ['netball', 165.00, 'cricket ball', 68.25],
        ['football', 225.00, 'softball', 79.50],
        ['basketball', 250.00, 'hockey ball', 64.75],
        ['volleyball', 148.00, 'tennis ball', 42.50],
        ['football', 195.00, 'cricket ball', 67.25],
        ['basketball', 230.00, 'ping-pong set', 54.50],
        ['netball', 156.00, 'softball', 61.75],
        ['football', 210.00, 'baseball', 75.50],
        ['rugby ball', 182.00, 'tennis ball', 49.25],
        ['volleyball', 160.00, 'cricket ball', 73.50],
        ['basketball', 205.00, 'hockey ball', 58.25],
        ['football', 140, 'tennis ball', 28.25],
        ['basketball', 151, 'hockey ball', 35.5],
        ['volleyball', 162.5, 'baseball', 42.75],
        ['netball', 173.25, 'ping-pong set', 49.5],
        ['rugby ball', 184, 'cricket ball', 56.25],
        ['cricket bat', 195, 'softball', 63.5],
        ['tennis racket', 206.5, 'squash ball', 70.75],
        ['hockey stick', 217.25, 'badminton shuttle', 77.5],
        ['baseball glove', 228, 'whistle', 84.25],
        ['football', 239, 'tennis ball', 91.5],
        ['basketball', 250.5, 'hockey ball', 98.75],
        ['volleyball', 261.25, 'baseball', 30.5],
        ['netball', 272, 'ping-pong set', 37.25],
        ['rugby ball', 283, 'cricket ball', 44.5],
        ['cricket bat', 294.5, 'softball', 51.75],
        ['tennis racket', 305.25, 'squash ball', 58.5],
        ['hockey stick', 316, 'badminton shuttle', 65.25],
        ['baseball glove', 147, 'whistle', 72.5],
        ['football', 158.5, 'tennis ball', 79.75],
        ['basketball', 169.25, 'hockey ball', 86.5],
        ['volleyball', 180, 'baseball', 93.25],
        ['netball', 191, 'ping-pong set', 100.5],
        ['rugby ball', 202.5, 'cricket ball', 32.75],
        ['cricket bat', 213.25, 'softball', 39.5],
        ['tennis racket', 224, 'squash ball', 46.25],
        ['hockey stick', 235, 'badminton shuttle', 53.5],
        ['baseball glove', 246.5, 'whistle', 60.75],
        ['football', 257.25, 'tennis ball', 67.5],
        ['basketball', 268, 'hockey ball', 74.25],
        ['volleyball', 279, 'baseball', 81.5],
        ['netball', 290.5, 'ping-pong set', 88.75],
        ['rugby ball', 301.25, 'cricket ball', 95.5],
        ['cricket bat', 312, 'softball', 102.25],
        ['tennis racket', 143, 'squash ball', 34.5],
        ['hockey stick', 154.5, 'badminton shuttle', 41.75],
        ['baseball glove', 165.25, 'whistle', 48.5],
        ['football', 176, 'tennis ball', 55.25],
        ['basketball', 187, 'hockey ball', 62.5],
        ['volleyball', 198.5, 'baseball', 69.75],
        ['netball', 209.25, 'ping-pong set', 76.5],
        ['rugby ball', 220, 'cricket ball', 83.25],
        ['cricket bat', 231, 'softball', 90.5],
        ['tennis racket', 242.5, 'squash ball', 97.75],
        ['hockey stick', 253.25, 'badminton shuttle', 29.5],
        ['baseball glove', 264, 'whistle', 36.25],
      ],
      render([item1, p1, item2, p2]) {
        const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
        const ans = Number((p1 - p2).toFixed(2));
        const svg = `<svg viewBox="0 0 320 132" width="305" height="126" aria-label="${item1} and ${item2}">
          <text x="90" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cap(item1)}</text>
          <circle cx="90" cy="64" r="36" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <polygon points="90,50 103,60 98,75 82,75 77,60" fill="#374151" stroke="#111" stroke-width="1"/>
          <line x1="90" y1="50" x2="90" y2="28" stroke="#111" stroke-width="1.1"/>
          <line x1="103" y1="60" x2="124" y2="54" stroke="#111" stroke-width="1.1"/>
          <line x1="98" y1="75" x2="112" y2="93" stroke="#111" stroke-width="1.1"/>
          <line x1="82" y1="75" x2="68" y2="93" stroke="#111" stroke-width="1.1"/>
          <line x1="77" y1="60" x2="56" y2="54" stroke="#111" stroke-width="1.1"/>
          <text x="90" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${p1.toFixed(2)}</text>

          <text x="232" y="42" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${cap(item2)}</text>
          <circle cx="232" cy="74" r="20" fill="#4b5563" stroke="#111" stroke-width="1.4"/>
          <path d="M225 56 Q232 74 225 92 M239 56 Q232 74 239 92" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="3 2"/>
          <text x="232" y="120" text-anchor="middle" font-family="Times New Roman, serif" font-size="14.5" font-weight="700">$${p2.toFixed(2)}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The costs of a ${item1} and a ${item2} are shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">How much MORE does the ${item1} cost than the ${item2}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — $${p1.toFixed(2)} &minus; $${p2.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'multi_field',
      fields: [
        { key: 'hrs', label: 'Hours:', unit: 'hrs' },
        { key: 'mins', label: 'Minutes:', unit: 'mins' },
      ],
      syllabusObj: [175],
      variants: [
        ['Kyle', '9:45 a.m.', '11:30 a.m.', 1, 45],
        ['Asha', '8:35 a.m.', '10:20 a.m.', 1, 45],
        ['Devon', '9:20 a.m.', '11:05 a.m.', 1, 45],
        ['Nadia', '8:50 a.m.', '11:15 a.m.', 2, 25],
        ['Ryan', '10:15 a.m.', '12:40 p.m.', 2, 25],
        ['Zara', '9:30 a.m.', '11:50 a.m.', 2, 20],
        ['Liam', '8:40 a.m.', '10:15 a.m.', 1, 35],
        ['Maya', '1:25 p.m.', '3:10 p.m.', 1, 45],
        ['Caleb', '9:55 a.m.', '11:25 a.m.', 1, 30],
        ['Priya', '8:15 a.m.', '10:50 a.m.', 2, 35],
        ['Andre', '2:45 p.m.', '4:20 p.m.', 1, 35],
        ['Sonia', '9:10 a.m.', '11:45 a.m.', 2, 35],
        ['Joel', '8:25 a.m.', '10:05 a.m.', 1, 40],
        ['Tasha', '10:35 a.m.', '12:15 p.m.', 1, 40],
        ['Omar', '1:50 p.m.', '3:35 p.m.', 1, 45],
        ['Jade', '9:40 a.m.', '11:10 a.m.', 1, 30],
        ['Shania', '8:05 a.m.', '9:15 a.m.', 1, 10],
        ['Darius', '8:15 a.m.', '9:40 a.m.', 1, 25],
        ['Anjali', '8:20 a.m.', '10:05 a.m.', 1, 45],
        ['Shaquille', '8:30 a.m.', '10:35 a.m.', 2, 5],
        ['Savitri', '8:40 a.m.', '11:00 a.m.', 2, 20],
        ['Jaden', '8:45 a.m.', '11:20 a.m.', 2, 35],
        ['Brianna', '8:55 a.m.', '11:45 a.m.', 2, 50],
        ['Stefan', '9:05 a.m.', '10:20 a.m.', 1, 15],
        ['Hannah', '9:10 a.m.', '10:45 a.m.', 1, 35],
        ['Akash', '9:20 a.m.', '11:10 a.m.', 1, 50],
        ['Gabrielle', '9:30 a.m.', '11:40 a.m.', 2, 10],
        ['Brandon', '9:40 a.m.', '12:05 p.m.', 2, 25],
        ['Simone', '9:50 a.m.', '12:30 p.m.', 2, 40],
        ['Josiah', '10:05 a.m.', '1:00 p.m.', 2, 55],
        ['Keisha', '10:15 a.m.', '11:35 a.m.', 1, 20],
        ['Elijah', '10:25 a.m.', '12:05 p.m.', 1, 40],
        ['Avril', '10:35 a.m.', '12:30 p.m.', 1, 55],
        ['Trevor', '10:45 a.m.', '1:00 p.m.', 2, 15],
        ['Renee', '11:05 a.m.', '1:35 p.m.', 2, 30],
        ['Curtis', '12:15 p.m.', '3:00 p.m.', 2, 45],
        ['Amara', '12:35 p.m.', '1:45 p.m.', 1, 10],
        ['Jabari', '12:55 p.m.', '2:20 p.m.', 1, 25],
        ['Imani', '1:15 p.m.', '3:00 p.m.', 1, 45],
        ['Saeed', '1:35 p.m.', '3:40 p.m.', 2, 5],
        ['Serena', '1:55 p.m.', '4:15 p.m.', 2, 20],
        ['Arjun', '2:15 p.m.', '4:50 p.m.', 2, 35],
        ['Naomi', '2:35 p.m.', '5:25 p.m.', 2, 50],
        ['Nikhil', '2:55 p.m.', '4:10 p.m.', 1, 15],
        ['Esther', '8:05 a.m.', '9:45 a.m.', 1, 40],
        ['Lucas', '8:15 a.m.', '10:10 a.m.', 1, 55],
        ['Leah', '8:20 a.m.', '10:35 a.m.', 2, 15],
        ['Gideon', '8:30 a.m.', '11:00 a.m.', 2, 30],
        ['Shalini', '8:40 a.m.', '11:25 a.m.', 2, 45],
        ['Keston', '8:45 a.m.', '9:55 a.m.', 1, 10],
        ['Varsha', '8:55 a.m.', '10:20 a.m.', 1, 25],
        ['Rondell', '9:05 a.m.', '10:50 a.m.', 1, 45],
        ['Nisha', '9:10 a.m.', '11:15 a.m.', 2, 5],
        ['Kadeem', '9:20 a.m.', '11:40 a.m.', 2, 20],
        ['Pooja', '9:30 a.m.', '12:05 p.m.', 2, 35],
        ['Dinesh', '9:40 a.m.', '12:30 p.m.', 2, 50],
        ['Tanya', '9:50 a.m.', '11:05 a.m.', 1, 15],
        ['Suresh', '10:05 a.m.', '11:40 a.m.', 1, 35],
        ['Kendra', '10:15 a.m.', '12:05 p.m.', 1, 50],
        ['Ramesh', '10:25 a.m.', '12:35 p.m.', 2, 10],
        ['Rochelle', '10:35 a.m.', '1:00 p.m.', 2, 25],
      ],
      render([name, tStart, tEnd, h, m]) {
        return {
          promptHtml: `<p class="q-text">${name} started a test at ${tStart} and finished at ${tEnd}. How long did ${name} take to complete the test?</p>`,
          diagramHtml: '',
          answer: { hrs: h, mins: m },
          solutionHtml: `<b>Answer: ${h} hr${h === 1 ? '' : 's'} ${m} mins</b> — From ${tStart} to ${tEnd} is <b>${h} hr${h === 1 ? '' : 's'} ${m} mins</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [159, 160],
      variants: [
        [4, 4, 4], [3, 3, 3], [5, 5, 5], [2, 2, 2],
        [4, 3, 3], [5, 3, 2], [4, 4, 2], [5, 4, 2],
        [3, 4, 2], [4, 3, 2], [5, 3, 3], [4, 4, 3],
        [3, 3, 2], [5, 4, 3], [6, 3, 2], [4, 2, 2],
        [3, 5, 2],
        [3, 4, 5],
        [6, 2, 3],
        [3, 2, 2],
        [5, 3, 5],
        [4, 5, 4],
        [2, 3, 4],
        [6, 4, 4],
        [4, 2, 4],
        [3, 4, 3],
        [2, 5, 5],
        [4, 5, 2],
        [2, 3, 2],
        [4, 4, 5],
        [2, 2, 5],
        [6, 4, 2],
        [6, 3, 5],
        [5, 5, 4],
        [3, 3, 4],
        [2, 5, 3],
        [5, 2, 4],
        [2, 2, 3],
        [3, 5, 5],
        [6, 3, 3],
        [5, 5, 2],
        [5, 4, 5],
        [3, 2, 5],
        [2, 4, 4],
        [5, 2, 2],
        [6, 5, 4],
        [4, 3, 4],
        [3, 5, 3],
        [6, 2, 4],
        [3, 2, 3],
        [2, 4, 2],
        [4, 5, 5],
        [2, 3, 5],
        [6, 5, 2],
        [6, 4, 5],
        [4, 2, 5],
        [3, 4, 4],
        [6, 2, 2],
        [5, 3, 4],
        [4, 5, 3],
        [2, 3, 3],
      ],
      render([W, H, D], S) {
        const isCube = W === H && H === D;
        const ans = W * H * D;
        return {
          promptHtml: `<p class="q-text">The large ${isCube ? 'cube' : 'cuboid'} below is built with small 1 cm&sup3; blocks.</p>`,
          diagramHtml: `${S.cubeBlock(W, H, D, 0)}<p class="q-text" style="text-align:left;margin-top:4px;">What is the volume of the ${isCube ? 'cube' : 'cuboid'}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Count the blocks along each edge: ${W} &times; ${H} &times; ${D} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [106, 137],
      variants: [
        [28, 'a'], [36, 'a'], [42, 'b'], [24, 'r'],
        [32, 'a'], [48, 'x'], [20, 'a'], [54, 'p'],
        [38, 'a'], [44, 'k'], [26, 'a'], [50, 'm'],
        [34, 'a'], [46, 's'], [30, 'a'], [56, 'a'],
        [12, 'a'],
        [14, 'b'],
        [16, 'c'],
        [18, 'd'],
        [20, 'e'],
        [22, 'f'],
        [24, 'g'],
        [26, 'h'],
        [28, 'k'],
        [30, 'm'],
        [32, 'n'],
        [34, 'p'],
        [36, 'q'],
        [38, 'r'],
        [40, 's'],
        [42, 't'],
        [44, 'u'],
        [46, 'v'],
        [48, 'w'],
        [50, 'x'],
        [52, 'y'],
        [54, 'z'],
        [58, 'b'],
        [60, 'c'],
        [62, 'd'],
        [64, 'e'],
        [66, 'f'],
        [68, 'g'],
        [70, 'h'],
        [72, 'k'],
        [74, 'm'],
        [76, 'n'],
        [78, 'p'],
        [80, 'q'],
        [82, 'r'],
        [84, 's'],
        [86, 't'],
        [88, 'u'],
        [90, 'v'],
        [92, 'w'],
        [94, 'x'],
        [96, 'y'],
        [98, 'z'],
        [100, 'a'],
        [102, 'b'],
      ],
      render([diam, lbl]) {
        const ans = diam / 2;
        const svg = `<svg viewBox="0 0 180 130" width="168" height="122" aria-label="Quarter circle sector">
          <path d="M36 20 L36 104 L120 104 A84 84 0 0 0 36 20 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <text x="22" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700" font-style="italic">${lbl}</text>
          <text x="78" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="16" font-weight="700" font-style="italic">${lbl}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A piece of paper in the shape of a circle has a diameter of ${diam} cm. The paper is folded equally 2 times to form the shape below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">What is the length of the side <b>${lbl}</b>?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — Folding a circle in half twice creates a quarter-circle whose straight edges equal the radius: ${diam} &divide; 2 = <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [167, 168],
      variants: [
        [9, 2, 120, 'orange', 'pineapple'],
        [8, 2, 150, 'apple', 'melon'],
        [10, 3, 110, 'orange', 'papaya'],
        [7, 1, 140, 'mango', 'pineapple'],
        [9, 3, 125, 'orange', 'watermelon'],
        [11, 2, 100, 'apple', 'pineapple'],
        [8, 3, 160, 'peach', 'melon'],
        [10, 2, 130, 'orange', 'pineapple'],
        [9, 4, 180, 'pear', 'papaya'],
        [7, 2, 150, 'orange', 'pineapple'],
        [12, 3, 90, 'plum', 'melon'],
        [8, 1, 120, 'apple', 'pineapple'],
        [10, 4, 140, 'orange', 'papaya'],
        [9, 1, 115, 'mango', 'watermelon'],
        [11, 3, 125, 'orange', 'pineapple'],
        [6, 1, 175, 'apple', 'melon'],
        [4, 1, 85, 'orange', 'melon'],
        [7, 2, 100, 'apple', 'watermelon'],
        [10, 3, 115, 'mango', 'coconut'],
        [7, 4, 130, 'peach', 'pineapple'],
        [6, 1, 145, 'pear', 'papaya'],
        [9, 2, 160, 'plum', 'pumpkin'],
        [6, 3, 175, 'guava', 'breadfruit'],
        [9, 4, 200, 'lime', 'melon'],
        [8, 1, 85, 'lemon', 'watermelon'],
        [5, 2, 100, 'kiwi', 'coconut'],
        [8, 3, 115, 'orange', 'pineapple'],
        [11, 4, 130, 'apple', 'papaya'],
        [4, 1, 145, 'mango', 'pumpkin'],
        [7, 2, 160, 'peach', 'breadfruit'],
        [10, 3, 175, 'pear', 'melon'],
        [7, 4, 200, 'plum', 'watermelon'],
        [6, 1, 85, 'guava', 'coconut'],
        [9, 2, 100, 'lime', 'pineapple'],
        [6, 3, 115, 'lemon', 'papaya'],
        [9, 4, 130, 'kiwi', 'pumpkin'],
        [8, 1, 145, 'orange', 'breadfruit'],
        [5, 2, 160, 'apple', 'melon'],
        [8, 3, 175, 'mango', 'watermelon'],
        [11, 4, 200, 'peach', 'coconut'],
        [4, 1, 85, 'pear', 'pineapple'],
        [7, 2, 100, 'plum', 'papaya'],
        [10, 3, 115, 'guava', 'pumpkin'],
        [7, 4, 130, 'lime', 'breadfruit'],
        [6, 1, 145, 'lemon', 'melon'],
        [9, 2, 160, 'kiwi', 'watermelon'],
        [6, 3, 175, 'orange', 'coconut'],
        [9, 4, 200, 'apple', 'pineapple'],
        [8, 1, 85, 'mango', 'papaya'],
        [5, 2, 100, 'peach', 'pumpkin'],
        [8, 3, 115, 'pear', 'breadfruit'],
        [11, 4, 130, 'plum', 'melon'],
        [4, 1, 145, 'guava', 'watermelon'],
        [7, 2, 160, 'lime', 'coconut'],
        [10, 3, 175, 'lemon', 'pineapple'],
        [7, 4, 200, 'kiwi', 'papaya'],
        [6, 1, 85, 'orange', 'pumpkin'],
        [9, 2, 100, 'apple', 'breadfruit'],
        [6, 3, 115, 'mango', 'melon'],
        [9, 4, 130, 'peach', 'watermelon'],
        [8, 1, 145, 'pear', 'coconut'],
      ],
      render([leftCnt, rightCnt, eachG, smallFruit, bigFruit]) {
        const diff = leftCnt - rightCnt;
        const ans = diff * eachG;
        // Stack small fruits neatly on left pan (up to 4 per row)
        let leftIcons = '';
        let rem = leftCnt, row = 0;
        const rowCaps = [4, 3, 3, 2];
        while (rem > 0) {
          const n = Math.min(rem, rowCaps[row] || 3);
          const startX = 95 - (n - 1) * 12;
          const cy = 78 - row * 19;
          for (let i = 0; i < n; i++) {
            leftIcons += `<circle cx="${(startX + i * 24).toFixed(1)}" cy="${cy}" r="10.5" fill="#fed7aa" stroke="#111" stroke-width="1.2"/>`;
          }
          rem -= n;
          row++;
        }
        let rightIcons = '';
        for (let i = 0; i < rightCnt; i++) {
          const rx = 224 + (i % 2) * 23;
          const ry = 78 - Math.floor(i / 2) * 19;
          rightIcons += `<circle cx="${rx}" cy="${ry}" r="10.5" fill="#fed7aa" stroke="#111" stroke-width="1.2"/>`;
        }
        // Pineapple / big fruit on right pan
        rightIcons += `
          <ellipse cx="290" cy="64" rx="18" ry="24" fill="#fde68a" stroke="#111" stroke-width="1.3"/>
          <path d="M282 42 L276 26 L287 38 L290 22 L294 38 L304 26 L298 42" fill="#d1fae5" stroke="#111" stroke-width="1.1"/>
          <text x="290" y="68" text-anchor="middle" font-family="Times New Roman, serif" font-size="9.5" font-weight="700">${bigFruit.slice(0, 5)}</text>`;
        const svg = `<svg viewBox="0 0 365 136" width="350" height="130" aria-label="Balanced scale with ${smallFruit}s and ${bigFruit}">
          <!-- Fulcrum & beam -->
          <polygon points="182,94 166,124 198,124" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
          <line x1="78" y1="94" x2="286" y2="94" stroke="#111" stroke-width="2.4"/>
          <!-- Left pan -->
          <line x1="95" y1="88" x2="95" y2="94" stroke="#111" stroke-width="2"/>
          <path d="M36 88 L154 88 L144 96 L46 96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${leftIcons}
          <!-- Right pan -->
          <line x1="268" y1="88" x2="268" y2="94" stroke="#111" stroke-width="2"/>
          <path d="M208 88 L328 88 L318 96 L218 96 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${rightIcons}
          <text x="95" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${leftCnt} ${smallFruit}s</text>
          <text x="268" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${rightCnt} ${smallFruit}${rightCnt === 1 ? '' : 's'} + 1 ${bigFruit}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The scale below is balanced. EACH ${smallFruit} weighs exactly ${eachG} g.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">What is the weight of the ${bigFruit}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — Remove ${rightCnt} ${smallFruit}${rightCnt === 1 ? '' : 's'} from each side: 1 ${bigFruit} balances ${leftCnt} &minus; ${rightCnt} = ${diff} ${smallFruit}s. Weight = ${diff} &times; ${eachG} g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [122, 124],
      variants: [
        ['X', 'Y', 'A', 'B', 'P', -20],
        ['M', 'N', 'C', 'D', 'E', 15],
        ['P', 'Q', 'R', 'S', 'T', -35],
        ['C', 'D', 'A', 'B', 'E', 30],
        ['E', 'F', 'G', 'H', 'K', -10],
        ['J', 'K', 'L', 'M', 'N', 45],
        ['R', 'S', 'U', 'V', 'W', -50],
        ['A', 'B', 'C', 'D', 'F', 0],
        ['G', 'H', 'J', 'K', 'M', 60],
        ['U', 'V', 'P', 'Q', 'R', -70],
        ['S', 'T', 'A', 'B', 'C', 25],
        ['W', 'Z', 'D', 'E', 'F', -40],
        ['K', 'L', 'M', 'N', 'P', 75],
        ['D', 'E', 'G', 'H', 'J', -15],
        ['B', 'C', 'R', 'S', 'T', 50],
        ['H', 'J', 'X', 'Y', 'Z', -60],
        ['A', 'E', 'I', 'M', 'R', -75],
        ['G', 'K', 'P', 'T', 'X', -64],
        ['M', 'R', 'V', 'Z', 'D', -53],
        ['Q', 'U', 'Y', 'C', 'G', -42],
        ['W', 'A', 'E', 'I', 'M', -31],
        ['C', 'G', 'K', 'P', 'T', -20],
        ['F', 'J', 'N', 'S', 'W', -9],
        ['L', 'Q', 'U', 'Y', 'C', 2],
        ['S', 'W', 'A', 'E', 'I', 13],
        ['V', 'Z', 'D', 'H', 'L', 24],
        ['B', 'F', 'J', 'N', 'S', 35],
        ['H', 'L', 'Q', 'U', 'Y', 46],
        ['K', 'P', 'T', 'X', 'B', 57],
        ['R', 'V', 'Z', 'D', 'H', 68],
        ['X', 'B', 'F', 'J', 'N', -71],
        ['A', 'E', 'I', 'M', 'R', -60],
        ['G', 'K', 'P', 'T', 'X', -49],
        ['M', 'R', 'V', 'Z', 'D', -38],
        ['Q', 'U', 'Y', 'C', 'G', -27],
        ['W', 'A', 'E', 'I', 'M', -16],
        ['C', 'G', 'K', 'P', 'T', -5],
        ['F', 'J', 'N', 'S', 'W', 6],
        ['L', 'Q', 'U', 'Y', 'C', 17],
        ['S', 'W', 'A', 'E', 'I', 28],
        ['V', 'Z', 'D', 'H', 'L', 39],
        ['B', 'F', 'J', 'N', 'S', 50],
        ['H', 'L', 'Q', 'U', 'Y', 61],
        ['K', 'P', 'T', 'X', 'B', 72],
        ['R', 'V', 'Z', 'D', 'H', -67],
        ['X', 'B', 'F', 'J', 'N', -56],
        ['A', 'E', 'I', 'M', 'R', -45],
        ['G', 'K', 'P', 'T', 'X', -34],
        ['M', 'R', 'V', 'Z', 'D', -23],
        ['Q', 'U', 'Y', 'C', 'G', -12],
        ['W', 'A', 'E', 'I', 'M', -1],
        ['C', 'G', 'K', 'P', 'T', 10],
        ['F', 'J', 'N', 'S', 'W', 21],
        ['L', 'Q', 'U', 'Y', 'C', 32],
        ['S', 'W', 'A', 'E', 'I', 43],
        ['V', 'Z', 'D', 'H', 'L', 54],
        ['B', 'F', 'J', 'N', 'S', 65],
        ['H', 'L', 'Q', 'U', 'Y', -74],
        ['K', 'P', 'T', 'X', 'B', -63],
        ['R', 'V', 'Z', 'D', 'H', -52],
        ['X', 'B', 'F', 'J', 'N', -41],
      ],
      render([d1, d2, c1, c2, c3, deg]) {
        const cx = 92, cy = 78, r = 54;
        const pt = (aDeg, rad = r) => {
          const a = (aDeg * Math.PI) / 180;
          return [cx + rad * Math.cos(a), cy + rad * Math.sin(a)];
        };
        const pD1 = pt(deg + 180), pD2 = pt(deg);
        const lD1 = pt(deg + 180, r + 13), lD2 = pt(deg, r + 13);
        const pC1 = pt(deg + 205), pC2 = pt(deg - 65), pC3 = pt(deg + 75);
        const lC1 = pt(deg + 205, r + 13), lC2 = pt(deg - 65, r + 13), lC3 = pt(deg + 75, r + 13);
        const svg = `<svg viewBox="0 0 184 156" width="176" height="150" aria-label="Circle with centre O">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <line x1="${pD1[0].toFixed(1)}" y1="${pD1[1].toFixed(1)}" x2="${pD2[0].toFixed(1)}" y2="${pD2[1].toFixed(1)}" stroke="#111" stroke-width="1.4"/>
          <line x1="${pC1[0].toFixed(1)}" y1="${pC1[1].toFixed(1)}" x2="${pC2[0].toFixed(1)}" y2="${pC2[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <line x1="${pC2[0].toFixed(1)}" y1="${pC2[1].toFixed(1)}" x2="${pC3[0].toFixed(1)}" y2="${pC3[1].toFixed(1)}" stroke="#111" stroke-width="1.3"/>
          <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
          <text x="${cx + 3}" y="${cy + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">O</text>
          <text x="${lD1[0].toFixed(1)}" y="${(lD1[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d1}</text>
          <text x="${lD2[0].toFixed(1)}" y="${(lD2[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${d2}</text>
          <text x="${lC1[0].toFixed(1)}" y="${(lC1[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c1}</text>
          <text x="${lC2[0].toFixed(1)}" y="${(lC2[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c2}</text>
          <text x="${lC3[0].toFixed(1)}" y="${(lC3[1] + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${c3}</text>
        </svg>`;
        const ansList = [`${d1}${d2}`, `${d2}${d1}`, `line ${d1}${d2}`, `line ${d2}${d1}`];
        return {
          promptHtml: `<p class="q-text">The diagram below shows a circle with centre O.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">Identify the line of symmetry shown in the circle.</p>`,
          answer: ansList,
          solutionHtml: `<b>Answer: ${d1}${d2}</b> (or ${d2}${d1}) — A line of symmetry of a circle must pass through its centre O (a diameter). Only <b>${d1}${d2}</b> passes through O.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [102],
      variants: [
        ['square', 4, 3, 6, 3],
        ['square', 4, 5, 9, 5],
        ['square', 4, 4, 8, 8],
        ['triangular', 3, 4, 7, 4],
        ['triangular', 3, 5, 9, 9],
        ['square', 4, 6, 10, 6],
        ['pentagonal', 5, 4, 8, 4],
        ['pentagonal', 5, 3, 7, 7],
        ['hexagonal', 6, 3, 8, 3],
        ['hexagonal', 6, 4, 9, 9],
        ['square', 4, 7, 12, 7],
        ['triangular', 3, 6, 11, 6],
        ['pentagonal', 5, 5, 10, 5],
        ['hexagonal', 6, 5, 11, 5],
        ['square', 4, 8, 15, 15],
        ['triangular', 3, 3, 8, 3],
        ['hexagonal', 6, 7, 13, 13],
        ['pentagonal', 5, 9, 12, 9],
        ['square', 4, 10, 16, 16],
        ['triangular', 3, 12, 15, 12],
        ['hexagonal', 6, 3, 10, 3],
        ['square', 4, 5, 12, 12],
        ['square', 4, 6, 13, 6],
        ['pentagonal', 5, 4, 7, 7],
        ['triangular', 3, 7, 10, 10],
        ['hexagonal', 6, 11, 14, 11],
        ['pentagonal', 5, 12, 18, 18],
        ['square', 4, 4, 10, 4],
        ['pentagonal', 5, 7, 14, 14],
        ['pentagonal', 5, 8, 15, 8],
        ['triangular', 3, 10, 17, 17],
        ['triangular', 3, 11, 18, 11],
        ['hexagonal', 6, 6, 9, 9],
        ['square', 4, 9, 12, 12],
        ['pentagonal', 5, 6, 12, 6],
        ['triangular', 3, 9, 15, 9],
        ['hexagonal', 6, 9, 16, 16],
        ['hexagonal', 6, 10, 17, 10],
        ['square', 4, 12, 19, 19],
        ['pentagonal', 5, 11, 14, 14],
        ['pentagonal', 5, 4, 9, 4],
        ['pentagonal', 5, 6, 10, 10],
        ['triangular', 3, 7, 12, 7],
        ['hexagonal', 6, 8, 14, 8],
        ['triangular', 3, 9, 13, 13],
        ['square', 4, 11, 17, 11],
        ['triangular', 3, 4, 9, 9],
        ['triangular', 3, 5, 9, 5],
        ['hexagonal', 6, 6, 11, 6],
        ['hexagonal', 6, 8, 12, 12],
        ['square', 4, 9, 14, 9],
        ['square', 4, 11, 15, 15],
        ['hexagonal', 6, 3, 8, 8],
        ['square', 4, 6, 11, 11],
        ['triangular', 3, 3, 6, 3],
        ['hexagonal', 6, 4, 8, 4],
        ['square', 4, 7, 11, 7],
        ['pentagonal', 5, 11, 16, 11],
        ['pentagonal', 5, 8, 13, 13],
        ['triangular', 3, 11, 16, 16],
        ['pentagonal', 5, 3, 9, 9],
      ],
      render([baseName, nSides, baseLen, slantLen, askLen]) {
        const apex = [100, 16];
        let basePts = [];
        if (nSides === 3) basePts = [[44, 122], [156, 122], [112, 98]];
        else if (nSides === 4) basePts = [[40, 110], [74, 128], [160, 126], [126, 106]];
        else if (nSides === 5) basePts = [[42, 112], [68, 128], [134, 128], [160, 112], [100, 98]];
        else basePts = [[38, 114], [64, 128], [136, 128], [162, 114], [136, 100], [64, 100]];
        const hiddenIdx = nSides === 3 ? new Set([2]) : nSides === 4 ? new Set([3]) : nSides === 5 ? new Set([4]) : new Set([4, 5]);
        let edges = '';
        for (let i = 0; i < nSides; i++) {
          const p1 = basePts[i], p2 = basePts[(i + 1) % nSides];
          const isBackBase = hiddenIdx.has(i) || hiddenIdx.has((i + 1) % nSides);
          edges += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#111" stroke-width="1.35"${isBackBase ? ' stroke-dasharray="4 3"' : ''}/>`;
          const isBackSlant = hiddenIdx.has(i);
          edges += `<line x1="${apex[0]}" y1="${apex[1]}" x2="${p1[0]}" y2="${p1[1]}" stroke="#111" stroke-width="1.35"${isBackSlant ? ' stroke-dasharray="4 3"' : ''}/>`;
        }
        const svg = `<svg viewBox="0 0 212 150" width="202" height="144" aria-label="Pyramid with ${baseName} base">
          ${edges}
          <text x="150" y="72" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${slantLen} cm</text>
          <text x="114" y="144" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${baseLen} cm</text>
        </svg>`;
        const ans = nSides;
        const which = askLen === baseLen ? 'base' : 'sloping';
        return {
          promptHtml: `<p class="q-text">A solid with a ${baseName} base is shown below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many edges measure ${askLen} cm?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — A pyramid with a regular ${baseName} base has <b>${nSides}</b> equal ${which} edges measuring ${askLen} cm.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        [8, 0, 'LARGER'],
        [4, 0, 'LARGER'],
        [10, 0, 'LARGER'],
        [2, 0, 'LARGER'],
        [9, 0, 'LARGER'],
        [3, 0, 'LARGER'],
        [7, 0, 'LARGER'],
        [5, 0, 'LARGER'],
        [11, 0, 'LARGER'],
        [1, 0, 'LARGER'],
        [8, 0, 'SMALLER'],
        [4, 0, 'SMALLER'],
        [10, 0, 'SMALLER'],
        [5, 0, 'SMALLER'],
        [7, 0, 'SMALLER'],
        [2, 0, 'SMALLER'],
        [1, 0, 'SMALLER'],
        [3, 0, 'SMALLER'],
        [9, 0, 'SMALLER'],
        [11, 0, 'SMALLER'],
        [1, 30, 'LARGER'],
        [1, 30, 'SMALLER'],
        [2, 30, 'LARGER'],
        [2, 30, 'SMALLER'],
        [3, 30, 'LARGER'],
        [3, 30, 'SMALLER'],
        [4, 30, 'LARGER'],
        [4, 30, 'SMALLER'],
        [5, 30, 'LARGER'],
        [5, 30, 'SMALLER'],
        [6, 30, 'LARGER'],
        [6, 30, 'SMALLER'],
        [7, 30, 'LARGER'],
        [7, 30, 'SMALLER'],
        [8, 30, 'LARGER'],
        [8, 30, 'SMALLER'],
        [9, 30, 'LARGER'],
        [9, 30, 'SMALLER'],
        [10, 30, 'LARGER'],
        [10, 30, 'SMALLER'],
        [11, 30, 'LARGER'],
        [11, 30, 'SMALLER'],
        [12, 30, 'LARGER'],
        [12, 30, 'SMALLER'],
        [1, 20, 'LARGER'],
        [1, 20, 'SMALLER'],
        [2, 20, 'LARGER'],
        [2, 20, 'SMALLER'],
        [3, 20, 'LARGER'],
        [3, 20, 'SMALLER'],
        [4, 20, 'LARGER'],
        [4, 20, 'SMALLER'],
        [5, 20, 'LARGER'],
        [5, 20, 'SMALLER'],
        [6, 20, 'LARGER'],
        [6, 20, 'SMALLER'],
        [7, 20, 'LARGER'],
        [7, 20, 'SMALLER'],
        [8, 20, 'LARGER'],
        [8, 20, 'SMALLER'],
        [9, 20, 'LARGER'],
      ],
      render([hr, min, which], S) {
        const hDeg = (hr % 12) * 30 + min * 0.5;
        const mDeg = min * 6;
        const rawDiff = Math.abs(hDeg - mDeg);
        const small = Math.min(rawDiff, 360 - rawDiff);
        const large = 360 - small;
        const ans = which === 'LARGER' ? large : small;
        const timeStr = `${hr}:${String(min).padStart(2, '0')}`;
        const detail = min === 0
          ? `Each hour spacing on a clock is 360&deg; &divide; 12 = 30&deg;. At ${timeStr}, the smaller angle is ${small}&deg; and the larger (reflex) angle is 360&deg; &minus; ${small}&deg; = ${large}&deg;. Thus the ${which.toLowerCase()} angle is <b>${ans}&deg;</b>.`
          : `At ${timeStr}, the minute hand is at ${mDeg}&deg; from 12 and the hour hand is at ${hDeg}&deg; from 12. The smaller angle is ${small}&deg; and the larger (reflex) angle is 360&deg; &minus; ${small}&deg; = ${large}&deg;. Thus the ${which.toLowerCase()} angle is <b>${ans}&deg;</b>.`;
        return {
          promptHtml: `<p class="q-text">What is the size of the ${which} angle formed between the hands on the clockface shown below?</p>`,
          diagramHtml: S.analogClock(hr, min),
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}&deg;</b> — ${detail}`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [180],
      variants: [
        [['First', 3], ['Second', 6], ['Third', 4], 5],
        [['First', 4], ['Second', 5], ['Third', 3], 6],
        [['King', 2], ['Queen', 7], ['Prince', 5], 4],
        [['North', 5], ['South', 4], ['East', 6], 5],
        [['Palm', 3], ['Cedar', 5], ['Mango', 4], 8],
        [['First', 6], ['Second', 3], ['Third', 5], 4],
        [['High', 4], ['Main', 7], ['Park', 2], 6],
        [['Bay', 5], ['Hill', 6], ['River', 3], 5],
        [['First', 2], ['Second', 5], ['Third', 6], 7],
        [['Oak', 3], ['Pine', 4], ['Teak', 5], 9],
        [['East', 6], ['West', 4], ['Central', 5], 4],
        [['First', 5], ['Second', 7], ['Third', 3], 6],
        [['Church', 4], ['School', 6], ['Market', 2], 5],
        [['Green', 3], ['Blue', 6], ['Red', 5], 8],
        [['First', 4], ['Second', 4], ['Third', 5], 7],
        [['Main', 7], ['Cross', 3], ['Lane', 4], 5],
        [['Fourth', 2], ['Fifth', 4], ['Sixth', 6], 3],
        [['Cedar', 5], ['Teak', 3], ['Mahogany', 7], 5],
        [['Rose', 2], ['Lily', 2], ['Orchid', 2], 7],
        [['Sun', 5], ['Moon', 7], ['Star', 3], 9],
        [['Coral', 2], ['Pearl', 6], ['Shell', 4], 11],
        [['Hibiscus', 5], ['Jasmine', 5], ['Ixora', 5], 3],
        [['Maple', 2], ['Birch', 4], ['Willow', 6], 5],
        [['King', 5], ['Duke', 3], ['Earl', 7], 7],
        [['North', 2], ['West', 2], ['South', 2], 9],
        [['Spring', 5], ['Summer', 7], ['Autumn', 3], 11],
        [['Gold', 2], ['Silver', 6], ['Bronze', 4], 3],
        [['Ruby', 5], ['Jade', 5], ['Amber', 5], 5],
        [['Hill', 2], ['Valley', 4], ['Ridge', 6], 7],
        [['Lake', 5], ['Pond', 3], ['Creek', 7], 9],
        [['Bridge', 2], ['Tower', 2], ['Gate', 2], 11],
        [['Fourth', 5], ['Fifth', 7], ['Sixth', 3], 4],
        [['Cedar', 2], ['Teak', 6], ['Mahogany', 4], 6],
        [['Rose', 5], ['Lily', 5], ['Orchid', 5], 8],
        [['Sun', 2], ['Moon', 4], ['Star', 6], 10],
        [['Coral', 5], ['Pearl', 3], ['Shell', 7], 12],
        [['Hibiscus', 2], ['Jasmine', 2], ['Ixora', 2], 4],
        [['Maple', 5], ['Birch', 7], ['Willow', 3], 6],
        [['King', 2], ['Duke', 6], ['Earl', 4], 8],
        [['North', 5], ['West', 5], ['South', 5], 10],
        [['Spring', 2], ['Summer', 4], ['Autumn', 6], 12],
        [['Gold', 5], ['Silver', 3], ['Bronze', 7], 4],
        [['Ruby', 2], ['Jade', 2], ['Amber', 2], 6],
        [['Hill', 5], ['Valley', 7], ['Ridge', 3], 8],
        [['Lake', 2], ['Pond', 6], ['Creek', 4], 10],
        [['Bridge', 5], ['Tower', 5], ['Gate', 5], 12],
        [['Fourth', 2], ['Fifth', 4], ['Sixth', 6], 5],
        [['Cedar', 5], ['Teak', 3], ['Mahogany', 7], 7],
        [['Rose', 2], ['Lily', 2], ['Orchid', 2], 9],
        [['Sun', 5], ['Moon', 7], ['Star', 3], 11],
        [['Coral', 2], ['Pearl', 6], ['Shell', 4], 3],
        [['Hibiscus', 5], ['Jasmine', 5], ['Ixora', 5], 5],
        [['Maple', 2], ['Birch', 4], ['Willow', 6], 7],
        [['King', 5], ['Duke', 3], ['Earl', 7], 9],
        [['North', 2], ['West', 2], ['South', 2], 11],
        [['Spring', 5], ['Summer', 7], ['Autumn', 3], 3],
        [['Gold', 2], ['Silver', 6], ['Bronze', 4], 5],
        [['Ruby', 5], ['Jade', 5], ['Amber', 5], 7],
        [['Hill', 2], ['Valley', 4], ['Ridge', 6], 9],
        [['Lake', 5], ['Pond', 3], ['Creek', 7], 11],
        [['Bridge', 2], ['Tower', 2], ['Gate', 2], 3],
      ],
      render([r1, r2, r3, keyVal]) {
        const rows = [r1, r2, r3];
        const houseIcon = (x, y) => `<g transform="translate(${x},${y})">
          <polygon points="10,0 0,9 20,9" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <rect x="3" y="9" width="14" height="11" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <rect x="8" y="13" width="4" height="7" fill="#fff" stroke="#111" stroke-width="0.8"/>
        </g>`;
        const trs = rows.map(([st, cnt]) => {
          let icons = '';
          for (let i = 0; i < cnt; i++) icons += houseIcon(i * 26, 2);
          return `<tr>
            <td style="font-weight:700;">${st}</td>
            <td style="text-align:left;padding:6px 10px;"><svg viewBox="0 0 ${cnt * 26 + 4} 24" width="${cnt * 26 + 4}" height="24">${icons}</svg></td>
          </tr>`;
        }).join('');
        const keySvg = `<svg viewBox="0 0 24 22" width="22" height="20" style="vertical-align:middle;">${houseIcon(2, 1)}</svg>`;
        const totalIcons = r1[1] + r2[1] + r3[1];
        const ans = totalIcons * keyVal;
        return {
          promptHtml: `<p class="q-text">The pictograph below shows the number of houses on three streets in a village.</p>`,
          diagramHtml: `<table class="exam-table" style="width:88%;margin:6px auto;">
              <tr><th style="width:32%;">Streets</th><th>Number of Houses</th></tr>
              ${trs}
            </table>
            <p class="q-text" style="text-align:center;margin:6px 0;">${keySvg} = ${keyVal} houses</p>
            <p class="q-text" style="text-align:left;">Calculate the TOTAL number of houses on the three streets.</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total house symbols = ${r1[1]} + ${r2[1]} + ${r3[1]} = ${totalIcons}. Total houses = ${totalIcons} &times; ${keyVal} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [59, 180],
      variants: [
        ['Jim', 'comic books', 'Comics', 12, 90],
        ['Sara', 'comic books', 'Comics', 15, 90],
        ['Devon', 'comic books', 'Comics', 9, 90],
        ['Maya', 'comic books', 'Comics', 14, 90],
        ['Kyle', 'comic books', 'Comics', 18, 90],
        ['Asha', 'comic books', 'Comics', 11, 90],
        ['Liam', 'comic books', 'Comics', 16, 90],
        ['Zara', 'comic books', 'Comics', 7, 90],
        ['Mark', 'fiction books', 'Fiction', 24, 180],
        ['Nadia', 'fiction books', 'Fiction', 30, 180],
        ['Ravi', 'comic books', 'Comics', 13, 90],
        ['Tasha', 'comic books', 'Comics', 20, 90],
        ['Andre', 'fiction books', 'Fiction', 18, 180],
        ['Priya', 'comic books', 'Comics', 8, 90],
        ['Omar', 'comic books', 'Comics', 25, 90],
        ['Jade', 'fiction books', 'Fiction', 22, 180],
        ['Shania', 'comic books', 'Comics', 5, 90],
        ['Darius', 'comic books', 'Comics', 6, 90],
        ['Anjali', 'fiction books', 'Fiction', 16, 180],
        ['Shaquille', 'comic books', 'Comics', 8, 90],
        ['Savitri', 'comic books', 'Comics', 9, 90],
        ['Jaden', 'fiction books', 'Fiction', 19, 180],
        ['Brianna', 'comic books', 'Comics', 11, 90],
        ['Stefan', 'comic books', 'Comics', 12, 90],
        ['Hannah', 'fiction books', 'Fiction', 22, 180],
        ['Akash', 'comic books', 'Comics', 14, 90],
        ['Gabrielle', 'comic books', 'Comics', 15, 90],
        ['Brandon', 'fiction books', 'Fiction', 25, 180],
        ['Simone', 'comic books', 'Comics', 17, 90],
        ['Josiah', 'comic books', 'Comics', 18, 90],
        ['Keisha', 'fiction books', 'Fiction', 28, 180],
        ['Elijah', 'comic books', 'Comics', 20, 90],
        ['Avril', 'comic books', 'Comics', 21, 90],
        ['Trevor', 'fiction books', 'Fiction', 31, 180],
        ['Renee', 'comic books', 'Comics', 23, 90],
        ['Curtis', 'comic books', 'Comics', 24, 90],
        ['Amara', 'fiction books', 'Fiction', 34, 180],
        ['Jabari', 'comic books', 'Comics', 26, 90],
        ['Imani', 'comic books', 'Comics', 27, 90],
        ['Saeed', 'fiction books', 'Fiction', 37, 180],
        ['Serena', 'comic books', 'Comics', 29, 90],
        ['Arjun', 'comic books', 'Comics', 30, 90],
        ['Naomi', 'fiction books', 'Fiction', 40, 180],
        ['Nikhil', 'comic books', 'Comics', 32, 90],
        ['Esther', 'comic books', 'Comics', 33, 90],
        ['Lucas', 'fiction books', 'Fiction', 43, 180],
        ['Leah', 'comic books', 'Comics', 35, 90],
        ['Gideon', 'comic books', 'Comics', 36, 90],
        ['Shalini', 'fiction books', 'Fiction', 46, 180],
        ['Keston', 'comic books', 'Comics', 38, 90],
        ['Varsha', 'comic books', 'Comics', 39, 90],
        ['Rondell', 'fiction books', 'Fiction', 49, 180],
        ['Nisha', 'comic books', 'Comics', 41, 90],
        ['Kadeem', 'comic books', 'Comics', 42, 90],
        ['Pooja', 'fiction books', 'Fiction', 52, 180],
        ['Dinesh', 'comic books', 'Comics', 44, 90],
        ['Tanya', 'comic books', 'Comics', 45, 90],
        ['Suresh', 'fiction books', 'Fiction', 55, 180],
        ['Kendra', 'comic books', 'Comics', 47, 90],
        ['Ramesh', 'comic books', 'Comics', 48, 90],
        ['Rochelle', 'fiction books', 'Fiction', 58, 180],
      ],
      render([name, bookPlural, sliceLbl, count, deg]) {
        const mult = 360 / deg;
        const ans = count * mult;
        const svg = `<svg viewBox="0 0 210 170" width="200" height="162" aria-label="Pie chart of books read">
          <circle cx="105" cy="85" r="70" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Horizontal diameter -->
          <line x1="35" y1="85" x2="175" y2="85" stroke="#111" stroke-width="1.3"/>
          <!-- Bottom vertical radius -->
          <line x1="105" y1="85" x2="105" y2="155" stroke="#111" stroke-width="1.3"/>
          <!-- Split bottom-left quarter into Non-Fiction & Cartoons -->
          <line x1="105" y1="85" x2="55.5" y2="134.5" stroke="#111" stroke-width="1.3"/>
          <!-- 90° right-angle mark in Comics sector -->
          <rect x="105" y="85" width="12" height="12" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="105" y="56" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Fiction</text>
          <text x="140" y="114" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">Comics</text>
          <text x="128" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">90&deg;</text>
          <text x="64" y="106" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">Non-Fiction</text>
          <text x="84" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">Cartoons</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below represents the types of books that ${name} reads in a month.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">If ${name} reads ${count} ${bookPlural}, how many books does ${name} read ALTOGETHER?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${sliceLbl} occupies ${deg}&deg; out of 360&deg; (which is 1/${mult} of the circle). Total books = ${count} &times; ${mult} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 2 (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number', unit: 'cans',
      syllabusObj: [21, 23],
      variants: [
        ['Mr Chin', 15, 25, 'peas'],
        ['Mrs Singh', 18, 24, 'corn'],
        ['Mr Ali', 14, 32, 'beans'],
        ['Ms Jones', 16, 28, 'tuna'],
        ['Mr Persad', 19, 25, 'peas'],
        ['Mrs Brown', 12, 35, 'soup'],
        ['Mr Khan', 22, 18, 'corn'],
        ['Ms Peters', 17, 26, 'beans'],
        ['Mr Gomez', 15, 34, 'peas'],
        ['Mrs Clarke', 24, 16, 'sardines'],
        ['Mr Ram', 13, 28, 'corn'],
        ['Ms Lewis', 21, 19, 'peas'],
        ['Mr Thomas', 16, 35, 'beans'],
        ['Mrs Scott', 18, 27, 'soup'],
        ['Mr Baptiste', 25, 19, 'peas'],
        ['Ms Charles', 14, 36, 'corn'],
        ['Mr Mohammed', 11, 18, 'peas'],
        ['Mrs Maharaj', 14, 23, 'corn'],
        ['Mr Seepersad', 17, 28, 'beans'],
        ['Ms Joseph', 20, 33, 'tuna'],
        ['Mr Williams', 23, 38, 'soup'],
        ['Mrs Sammy', 26, 15, 'sardines'],
        ['Mr Deonarine', 29, 20, 'peaches'],
        ['Ms Phillip', 32, 25, 'pineapples'],
        ['Mr Edwards', 11, 30, 'tomatoes'],
        ['Mrs Rampersad', 14, 35, 'chickpeas'],
        ['Mr Garcia', 17, 40, 'peas'],
        ['Ms Francois', 20, 17, 'corn'],
        ['Mr Henry', 23, 22, 'beans'],
        ['Mrs Charles', 26, 27, 'tuna'],
        ['Mr Boodram', 29, 32, 'soup'],
        ['Ms Alexander', 32, 37, 'sardines'],
        ['Mr Hosein', 11, 42, 'peaches'],
        ['Mrs Baksh', 14, 19, 'pineapples'],
        ['Mr Ragbir', 17, 24, 'tomatoes'],
        ['Ms Daniel', 20, 29, 'chickpeas'],
        ['Mr George', 23, 34, 'peas'],
        ['Mrs Pierre', 26, 39, 'corn'],
        ['Mr Noel', 29, 16, 'beans'],
        ['Ms Richards', 32, 21, 'tuna'],
        ['Mr Jagdeo', 11, 26, 'soup'],
        ['Mrs Maraj', 14, 31, 'sardines'],
        ['Mr Sookram', 17, 36, 'peaches'],
        ['Ms Francis', 20, 41, 'pineapples'],
        ['Mr Martin', 23, 18, 'tomatoes'],
        ['Mrs Samuel', 26, 23, 'chickpeas'],
        ['Mr Lutchman', 29, 28, 'peas'],
        ['Ms Roberts', 32, 33, 'corn'],
        ['Mr Gopaul', 11, 38, 'beans'],
        ['Mrs Wilson', 14, 15, 'tuna'],
        ['Mr John', 17, 20, 'soup'],
        ['Ms Taylor', 20, 25, 'sardines'],
        ['Mr Moore', 23, 30, 'peaches'],
        ['Mrs Davis', 26, 35, 'pineapples'],
        ['Mr Clark', 29, 40, 'tomatoes'],
        ['Ms Walker', 32, 17, 'chickpeas'],
        ['Mr Young', 11, 22, 'peas'],
        ['Mrs King', 14, 27, 'corn'],
        ['Mr Wright', 17, 32, 'beans'],
        ['Ms Green', 20, 37, 'tuna'],
        ['Mr Baker', 23, 42, 'soup'],
      ],
      render([owner, rows, perRow, item]) {
        const ans = rows * perRow;
        return {
          promptHtml: `<p class="q-text">${owner}'s supermarket has ${rows} rows of canned ${item}. Each row has ${perRow} cans. Calculate the TOTAL number of cans of ${item} in the supermarket.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cans</b> — Total cans = ${rows} &times; ${perRow} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [55, 57],
      variants: [
        // [all4Fractions, good3Indices, excludedIndex, wholeSum] — every set has a UNIQUE 3-fraction subset summing to a whole number!
        [[[1,3], [1,4], [5,6], [5,12]], [0, 1, 3], 2, 1],
        [[[1,2], [1,6], [2,3], [1,3]], [0, 1, 3], 2, 1],
        [[[1,2], [1,5], [3,4], [3,10]], [0, 1, 3], 2, 1],
        [[[1,4], [1,8], [3,4], [5,8]], [0, 1, 3], 2, 1],
        [[[2,5], [1,10], [1,2], [4,5]], [0, 1, 2], 3, 1],
        [[[1,3], [1,6], [1,2], [5,6]], [0, 1, 2], 3, 1],
        [[[3,8], [1,2], [1,8], [3,4]], [0, 1, 2], 3, 1],
        [[[1,3], [2,5], [4,15], [3,5]], [0, 1, 2], 3, 1],
        [[[1,5], [3,10], [1,2], [7,10]], [0, 1, 2], 3, 1],
        [[[1,4], [5,12], [1,3], [7,12]], [0, 1, 2], 3, 1],
        [[[1,4], [2,5], [7,20], [3,5]], [0, 1, 2], 3, 1],
        [[[5,6], [2,3], [1,2], [3,4]], [0, 1, 2], 3, 2],
        [[[2,3], [1,5], [2,15], [4,5]], [0, 1, 2], 3, 1],
        [[[3,4], [1,6], [1,12], [1,2]], [0, 1, 2], 3, 1],
        [[[5,8], [1,4], [1,8], [3,4]], [0, 1, 2], 3, 1],
        [[[7,12], [1,4], [1,6], [5,6]], [0, 1, 2], 3, 1],
        [[[2, 3], [1, 2], [1, 3], [1, 6]], [1, 2, 3], 0, 1],
        [[[1, 2], [1, 3], [2, 3], [5, 6]], [0, 2, 3], 1, 2],
        [[[1, 2], [1, 5], [1, 3], [3, 10]], [0, 1, 3], 2, 1],
        [[[1, 2], [2, 5], [1, 10], [1, 3]], [0, 1, 2], 3, 1],
        [[[1, 3], [1, 2], [3, 5], [9, 10]], [1, 2, 3], 0, 2],
        [[[1, 2], [1, 3], [4, 5], [7, 10]], [0, 2, 3], 1, 2],
        [[[1, 2], [1, 8], [1, 3], [3, 8]], [0, 1, 3], 2, 1],
        [[[1, 2], [5, 8], [7, 8], [1, 3]], [0, 1, 2], 3, 2],
        [[[1, 3], [1, 2], [1, 9], [7, 18]], [1, 2, 3], 0, 1],
        [[[1, 2], [1, 3], [2, 9], [5, 18]], [0, 2, 3], 1, 1],
        [[[1, 2], [4, 9], [1, 3], [1, 18]], [0, 1, 3], 2, 1],
        [[[1, 2], [5, 9], [17, 18], [1, 3]], [0, 1, 2], 3, 2],
        [[[1, 3], [1, 2], [7, 9], [13, 18]], [1, 2, 3], 0, 2],
        [[[1, 2], [1, 3], [8, 9], [11, 18]], [0, 2, 3], 1, 2],
        [[[1, 2], [1, 12], [1, 3], [5, 12]], [0, 1, 3], 2, 1],
        [[[1, 2], [7, 12], [11, 12], [1, 3]], [0, 1, 2], 3, 2],
        [[[1, 2], [1, 3], [1, 4], [5, 12]], [1, 2, 3], 0, 1],
        [[[1, 3], [1, 2], [3, 4], [11, 12]], [0, 2, 3], 1, 2],
        [[[1, 3], [1, 5], [1, 2], [7, 15]], [0, 1, 3], 2, 1],
        [[[1, 3], [2, 5], [4, 15], [1, 2]], [0, 1, 2], 3, 1],
        [[[1, 2], [1, 3], [3, 5], [1, 15]], [1, 2, 3], 0, 1],
        [[[1, 3], [1, 2], [4, 5], [13, 15]], [0, 2, 3], 1, 2],
        [[[1, 3], [1, 9], [1, 2], [5, 9]], [0, 1, 3], 2, 1],
        [[[1, 3], [2, 9], [4, 9], [1, 2]], [0, 1, 2], 3, 1],
        [[[1, 2], [1, 3], [7, 9], [8, 9]], [1, 2, 3], 0, 2],
        [[[1, 3], [1, 2], [1, 12], [7, 12]], [0, 2, 3], 1, 1],
        [[[1, 3], [2, 15], [1, 2], [8, 15]], [0, 1, 3], 2, 1],
        [[[1, 3], [11, 15], [14, 15], [1, 2]], [0, 1, 2], 3, 2],
        [[[1, 2], [2, 3], [1, 4], [1, 12]], [1, 2, 3], 0, 1],
        [[[2, 3], [1, 2], [3, 4], [7, 12]], [0, 2, 3], 1, 2],
        [[[2, 3], [1, 5], [1, 2], [2, 15]], [0, 1, 3], 2, 1],
        [[[2, 3], [2, 5], [14, 15], [1, 2]], [0, 1, 2], 3, 2],
        [[[1, 2], [2, 3], [3, 5], [11, 15]], [1, 2, 3], 0, 2],
        [[[2, 3], [1, 2], [4, 5], [8, 15]], [0, 2, 3], 1, 2],
        [[[2, 3], [1, 9], [1, 2], [2, 9]], [0, 1, 3], 2, 1],
        [[[2, 3], [4, 9], [8, 9], [1, 2]], [0, 1, 2], 3, 2],
        [[[1, 2], [2, 3], [5, 9], [7, 9]], [1, 2, 3], 0, 2],
        [[[2, 3], [1, 2], [5, 12], [11, 12]], [0, 2, 3], 1, 2],
        [[[2, 3], [1, 15], [1, 2], [4, 15]], [0, 1, 3], 2, 1],
        [[[2, 3], [7, 15], [13, 15], [1, 2]], [0, 1, 2], 3, 2],
        [[[1, 2], [1, 4], [1, 5], [11, 20]], [1, 2, 3], 0, 1],
        [[[1, 4], [1, 2], [2, 5], [7, 20]], [0, 2, 3], 1, 1],
        [[[1, 4], [3, 5], [1, 2], [3, 20]], [0, 1, 3], 2, 1],
        [[[1, 4], [4, 5], [19, 20], [1, 2]], [0, 1, 2], 3, 2],
        [[[1, 2], [1, 4], [1, 6], [7, 12]], [1, 2, 3], 0, 1],
      ],
      render([fracs, goodIdx, badIdx, wholeSum], S) {
        const goodFracs = goodIdx.map((i) => fracs[i]);
        const badFrac = fracs[badIdx];
        const sample = goodFracs.map(([n, d]) => `${n}/${d}`).join(', ');
        // Match all 3 chosen fractions in any order and exclude the 4th fraction
        const counts = {};
        goodFracs.forEach(([n, d]) => {
          const k = `${n}/${d}`;
          counts[k] = (counts[k] || 0) + 1;
        });
        let lookaheads = '';
        Object.entries(counts).forEach(([k, c]) => {
          const [n, d] = k.split('/');
          const pat = `\\b${n}\\s*\\/\\s*${d}\\b`;
          if (c === 1) lookaheads += `(?=.*${pat})`;
          else lookaheads += `(?=.*${pat}.*${pat})`;
        });
        const badPat = `\\b${badFrac[0]}\\s*\\/\\s*${badFrac[1]}\\b`;
        const rx = new RegExp(`^${lookaheads}(?!.*${badPat}).*$`);
        return {
          promptHtml: `<p class="q-text">Four fractions are given below.</p>
            <p class="q-text" style="text-align:center;font-size:17px;margin:10px 0;">
              ${fracs.map(([n, d]) => S.frac(n, d)).join(' &nbsp;,&nbsp;&nbsp; ')}
            </p>
            <p class="q-text">Which THREE of these fractions when added result in a whole number? <span style="font-size:12.5px;color:#475569;">(e.g. 1/3, 1/4, 5/12)</span></p>`,
          diagramHtml: '',
          answer: [rx],
          sampleText: sample,
          solutionHtml: `<b>Answer: ${goodFracs.map(([n, d]) => S.frac(n, d)).join(', ')}</b> — Adding them: ${goodFracs.map(([n, d]) => S.frac(n, d)).join(' + ')} = <b>${wholeSum}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'packs',
      syllabusObj: [23, 29],
      variants: [
        [6, 879, 100], [5, 745, 100], [8, 634, 100], [7, 518, 100],
        [4, 926, 100], [9, 462, 100], [6, 785, 100], [5, 837, 100],
        [7, 649, 100], [8, 523, 100], [4, 768, 100], [6, 914, 100],
        [9, 378, 100], [5, 692, 100], [7, 815, 100], [8, 459, 100],
        [4, 287, 100],
        [5, 307, 100],
        [6, 327, 100],
        [7, 347, 50],
        [8, 367, 200],
        [9, 387, 150],
        [10, 407, 120],
        [11, 420, 100],
        [12, 440, 100],
        [4, 460, 100],
        [7, 520, 150],
        [9, 553, 100],
        [10, 573, 100],
        [11, 593, 100],
        [12, 613, 50],
        [4, 633, 200],
        [5, 653, 150],
        [6, 673, 120],
        [7, 686, 100],
        [8, 706, 100],
        [9, 726, 100],
        [10, 746, 50],
        [11, 766, 200],
        [12, 786, 150],
        [4, 806, 120],
        [5, 819, 100],
        [6, 839, 100],
        [7, 859, 100],
        [8, 879, 50],
        [9, 899, 200],
        [10, 919, 150],
        [11, 939, 120],
        [12, 952, 100],
        [4, 972, 100],
        [5, 992, 100],
        [6, 1012, 50],
        [7, 1032, 200],
        [8, 1052, 150],
        [9, 1072, 120],
        [10, 1085, 100],
        [11, 1105, 100],
        [4, 1145, 50],
        [5, 1165, 200],
        [6, 1185, 150],
        [7, 1205, 120],
      ],
      render([houses, sticksEach, perPack]) {
        const total = houses * sticksEach;
        const packs = Math.ceil(total / perPack);
        const full = Math.floor(total / perPack), rem = total % perPack;
        return {
          promptHtml: `<p class="q-text">A class is building ${houses} model houses with lollipop sticks. Each house requires ${sticksEach} lollipop sticks. Lollipop sticks are sold in packs of ${perPack}. How many packs of sticks are needed to build these houses?</p>`,
          diagramHtml: '',
          answer: packs,
          solutionHtml: `<b>Answer: ${packs} packs</b> — Total sticks = ${houses} &times; ${sticksEach} = ${total.toLocaleString('en-US')}. ${total.toLocaleString('en-US')} &divide; ${perPack} = ${full} packs remainder ${rem} sticks, so <b>${packs} packs</b> are needed.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        [40, 16], [50, 18], [25, 11], [30, 12],
        [40, 22], [50, 23], [20, 7], [60, 24],
        [40, 14], [50, 17], [25, 9], [80, 36],
        [40, 18], [50, 21], [25, 13], [30, 18],
        [100, 91],
        [20, 5],
        [20, 12],
        [40, 10],
        [50, 9],
        [75, 57],
        [100, 4],
        [50, 16],
        [60, 15],
        [100, 11],
        [40, 24],
        [80, 20],
        [100, 18],
        [50, 30],
        [100, 25],
        [50, 37],
        [60, 36],
        [100, 32],
        [50, 44],
        [100, 39],
        [25, 3],
        [80, 48],
        [100, 46],
        [25, 10],
        [60, 57],
        [100, 53],
        [25, 17],
        [75, 12],
        [100, 60],
        [100, 67],
        [80, 76],
        [100, 74],
        [75, 33],
        [100, 81],
        [100, 88],
        [100, 95],
        [20, 9],
        [50, 6],
        [75, 54],
        [20, 16],
        [50, 13],
        [60, 12],
        [100, 8],
        [50, 20],
        [100, 15],
      ],
      render([total, boys], S) {
        const girls = total - boys;
        const ans = Math.round((girls / total) * 100);
        return {
          promptHtml: `<p class="q-text">A class has ${total} students. If ${boys} students are boys, what PERCENTAGE of the class is girls?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Number of girls = ${total} &minus; ${boys} = ${girls}. Percentage of girls = ${S.frac(girls, total)} &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'mixed_number', unit: 'km',
      syllabusObj: [57, 68],
      variants: [
        ['Moe', [2, 2, 3], [3, 4, 5]],
        ['Ken', [2, 1, 2], [4, 3, 4]],
        ['Lisa', [1, 3, 4], [3, 5, 6]],
        ['Sam', [2, 1, 3], [4, 1, 2]],
        ['Nia', [1, 2, 5], [3, 3, 4]],
        ['Ravi', [2, 3, 8], [4, 3, 4]],
        ['Tina', [1, 5, 6], [3, 1, 4]],
        ['Liam', [2, 1, 4], [3, 5, 6]],
        ['Asha', [1, 2, 3], [3, 1, 4]],
        ['Joel', [2, 3, 5], [4, 1, 2]],
        ['Zara', [1, 3, 5], [3, 7, 10]],
        ['Mark', [2, 1, 6], [3, 3, 4]],
        ['Maya', [1, 4, 5], [4, 1, 3]],
        ['Omar', [2, 5, 8], [4, 1, 2]],
        ['Jade', [1, 1, 3], [2, 5, 6]],
        ['Kyle', [2, 3, 4], [4, 2, 5]],
        ['Shania', [1, 1, 2], [2, 3, 4]],
        ['Darius', [2, 1, 4], [3, 1, 6]],
        ['Anjali', [3, 2, 5], [5, 7, 8]],
        ['Shaquille', [1, 1, 6], [3, 1, 3]],
        ['Savitri', [2, 3, 8], [5, 2, 5]],
        ['Jaden', [3, 3, 10], [6, 1, 8]],
        ['Brianna', [1, 1, 2], [2, 7, 10]],
        ['Akash', [1, 1, 6], [3, 5, 8]],
        ['Gabrielle', [2, 3, 8], [5, 1, 2]],
        ['Brandon', [3, 3, 10], [6, 1, 5]],
        ['Simone', [1, 1, 2], [2, 5, 6]],
        ['Josiah', [2, 1, 4], [3, 3, 10]],
        ['Keisha', [3, 2, 5], [5, 2, 3]],
        ['Elijah', [1, 1, 6], [3, 3, 5]],
        ['Renee', [1, 1, 2], [2, 3, 4]],
        ['Curtis', [2, 1, 4], [3, 1, 6]],
        ['Amara', [3, 2, 5], [5, 7, 8]],
        ['Jabari', [1, 1, 6], [3, 1, 3]],
        ['Imani', [2, 3, 8], [5, 2, 5]],
        ['Saeed', [3, 3, 10], [6, 1, 8]],
        ['Serena', [1, 1, 2], [2, 7, 10]],
        ['Nikhil', [1, 1, 6], [3, 5, 8]],
        ['Esther', [2, 3, 8], [5, 1, 2]],
        ['Lucas', [3, 3, 10], [6, 1, 5]],
        ['Leah', [1, 1, 2], [2, 5, 6]],
        ['Gideon', [2, 1, 4], [3, 3, 10]],
        ['Shalini', [3, 2, 5], [5, 2, 3]],
        ['Keston', [1, 1, 6], [3, 3, 5]],
        ['Nisha', [1, 1, 2], [2, 3, 4]],
        ['Kadeem', [2, 1, 4], [3, 1, 6]],
        ['Pooja', [3, 2, 5], [5, 7, 8]],
        ['Dinesh', [1, 1, 6], [3, 1, 3]],
        ['Tanya', [2, 3, 8], [5, 2, 5]],
        ['Suresh', [3, 3, 10], [6, 1, 8]],
        ['Kendra', [1, 1, 2], [2, 7, 10]],
        ['Shania', [1, 1, 6], [3, 5, 8]],
        ['Darius', [2, 3, 8], [5, 1, 2]],
        ['Anjali', [3, 3, 10], [6, 1, 5]],
        ['Shaquille', [1, 1, 2], [2, 5, 6]],
        ['Savitri', [2, 1, 4], [3, 3, 10]],
        ['Jaden', [3, 2, 5], [5, 2, 3]],
        ['Brianna', [1, 1, 6], [3, 3, 5]],
        ['Akash', [1, 1, 2], [2, 3, 4]],
        ['Gabrielle', [2, 1, 4], [3, 1, 6]],
        ['Brandon', [3, 2, 5], [5, 7, 8]],
      ],
      render([name, [wa, na, da], [wb, nb, db]], S) {
        const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
        const numA = wa * da + na, numB = wb * db + nb;
        const diffNum = numB * da - numA * db;
        const diffDen = da * db;
        const g = gcd(diffNum, diffDen);
        const rn = diffNum / g, rd = diffDen / g;
        const rw = Math.floor(rn / rd), rr = rn % rd;
        const ansStr = rr === 0 ? `${rw}` : rw === 0 ? `${rr}/${rd}` : `${rw} ${rr}/${rd}`;
        const svg = `<svg viewBox="0 0 330 148" width="320" height="144" aria-label="Two routes from School to Home">
          <!-- School house -->
          <polygon points="44,44 20,62 68,62" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <rect x="25" y="62" width="38" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="44" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">School</text>
          <!-- Home house -->
          <polygon points="286,44 262,62 310,62" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <rect x="267" y="62" width="38" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <text x="286" y="80" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">Home</text>
          <!-- Route A (top arc) -->
          <path d="M68,64 Q165,12 262,64" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="165" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Route A: ${wa} ${na}/${da} km</text>
          <!-- Route B (bottom arc) -->
          <path d="M68,78 Q165,138 262,78" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="165" y="138" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Route B: ${wb} ${nb}/${db} km</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows two routes that ${name} can walk to get from school to home. (Route A = ${S.mixed(wa, na, da)} km, Route B = ${S.mixed(wb, nb, db)} km)</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How much LONGER is Route B than Route A?</p>`,
          answer: { str: ansStr, dec: rn / rd },
          solutionHtml: `<b>Answer: ${rw ? S.mixed(rw, rr, rd) : S.frac(rr, rd)} km</b> — ${S.mixed(wb, nb, db)} &minus; ${S.mixed(wa, na, da)} = <b>${ansStr} km</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Susie has:', prefix: '$' },
        { key: 'b', label: '(b) Fraction of money:', prefix: '$' },
      ],
      syllabusObj: [58, 69],
      variants: [
        ['Mary', 'Susie', 40, [1, 2], [2, 3], [3, 8]],
        ['Anna', 'Beth', 48, [1, 2], [3, 4], [5, 8]],
        ['Carla', 'Dina', 60, [1, 2], [2, 3], [3, 5]],
        ['Elena', 'Fay', 56, [1, 2], [2, 3], [3, 7]],
        ['Gina', 'Hana', 72, [1, 2], [3, 4], [5, 9]],
        ['Jade', 'Kira', 80, [1, 2], [4, 5], [3, 8]],
        ['Lisa', 'Maya', 36, [1, 2], [2, 3], [5, 6]],
        ['Nia', 'Olga', 64, [1, 2], [4, 5], [3, 8]],
        ['Priya', 'Rita', 96, [1, 2], [3, 4], [5, 8]],
        ['Sara', 'Tina', 45, [2, 3], [3, 4], [2, 5]],
        ['Vera', 'Wendy', 50, [1, 2], [5, 6], [3, 5]],
        ['Zara', 'Asha', 84, [1, 2], [3, 5], [5, 7]],
        ['Tasha', 'Nadia', 32, [1, 2], [2, 3], [5, 8]],
        ['Sonia', 'Cora', 90, [1, 3], [2, 3], [4, 9]],
        ['Ella', 'Lana', 100, [1, 2], [5, 6], [3, 10]],
        ['Ria', 'Dora', 48, [1, 3], [2, 5], [5, 6]],
        ['Anjali', 'Celeste', 24, [1, 2], [3, 5], [3, 8]],
        ['Brianna', 'Nyla', 24, [1, 4], [3, 4], [5, 8]],
        ['Alyssa', 'Naomi', 40, [3, 4], [5, 6], [5, 8]],
        ['Keisha', 'Rebecca', 48, [1, 2], [3, 5], [3, 8]],
        ['Tricia', 'Shalini', 24, [1, 3], [2, 3], [3, 4]],
        ['Chantal', 'Varsha', 24, [2, 3], [4, 5], [3, 4]],
        ['Renee', 'Deepa', 48, [1, 4], [3, 4], [5, 8]],
        ['Amara', 'Roshni', 30, [2, 5], [3, 4], [3, 5]],
        ['Zuri', 'Pooja', 80, [3, 4], [5, 6], [5, 8]],
        ['Naomi', 'Alicia', 72, [1, 2], [3, 5], [3, 8]],
        ['Miriam', 'Rochelle', 36, [1, 3], [2, 3], [3, 4]],
        ['Rachel', 'Melissa', 36, [2, 3], [4, 5], [3, 4]],
        ['Leah', 'Vanessa', 72, [1, 4], [3, 4], [5, 8]],
        ['Rebecca', 'Shania', 24, [1, 2], [4, 5], [7, 8]],
        ['Shalini', 'Kavita', 45, [2, 5], [3, 4], [3, 5]],
        ['Devi', 'Anjali', 120, [3, 4], [5, 6], [5, 8]],
        ['Varsha', 'Meera', 27, [1, 3], [3, 5], [5, 9]],
        ['Deepa', 'Savitri', 30, [1, 2], [5, 8], [3, 5]],
        ['Roshni', 'Brianna', 24, [1, 2], [3, 4], [5, 6]],
        ['Pooja', 'Chloe', 96, [1, 2], [3, 5], [3, 8]],
        ['Karishma', 'Hannah', 48, [1, 3], [2, 3], [3, 4]],
        ['Tanya', 'Alyssa', 24, [1, 3], [2, 5], [5, 6]],
        ['Alana', 'Gabrielle', 48, [2, 3], [4, 5], [3, 4]],
        ['Kendra', 'Danielle', 96, [1, 4], [3, 4], [5, 8]],
        ['Alicia', 'Simone', 32, [1, 2], [4, 5], [7, 8]],
        ['Rochelle', 'Monique', 60, [2, 5], [3, 4], [3, 5]],
        ['Candice', 'Keisha', 160, [3, 4], [5, 6], [5, 8]],
        ['Melissa', 'Tricia', 36, [1, 3], [3, 5], [5, 9]],
        ['Vanessa', 'Avril', 40, [1, 2], [5, 8], [3, 5]],
        ['Kavita', 'Renee', 30, [1, 2], [3, 4], [5, 6]],
        ['Anjali', 'Celeste', 120, [1, 2], [3, 5], [3, 8]],
        ['Meera', 'Amara', 60, [1, 3], [2, 3], [3, 4]],
        ['Savitri', 'Zuri', 30, [1, 3], [2, 5], [5, 6]],
        ['Krystal', 'Imani', 60, [2, 3], [4, 5], [3, 4]],
        ['Brianna', 'Nyla', 120, [1, 4], [3, 4], [5, 8]],
        ['Chloe', 'Serena', 40, [1, 2], [4, 5], [7, 8]],
        ['Hannah', 'Camille', 75, [2, 5], [3, 4], [3, 5]],
        ['Alyssa', 'Naomi', 200, [3, 4], [5, 6], [5, 8]],
        ['Gabrielle', 'Miriam', 45, [1, 3], [3, 5], [5, 9]],
        ['Danielle', 'Esther', 50, [1, 2], [5, 8], [3, 5]],
        ['Simone', 'Rachel', 24, [1, 2], [2, 3], [3, 4]],
        ['Monique', 'Leah', 36, [1, 2], [3, 4], [5, 6]],
        ['Keisha', 'Rebecca', 144, [1, 2], [3, 5], [3, 8]],
        ['Tricia', 'Shalini', 72, [1, 3], [2, 3], [3, 4]],
        ['Avril', 'Devi', 36, [1, 3], [2, 5], [5, 6]],
      ],
      render([n1, n2, m1, [f1n, f1d], [f2n, f2d], [f3n, f3d]], S) {
        const part = (m1 * f1n) / f1d;
        const m2 = (part * f2d) / f2n;
        const partB = (m1 * f3n) / f3d;
        return {
          promptHtml: `<p class="q-text">${n1} has $${m1.toFixed(2)}. ${S.frac(f1n, f1d)} of ${n1}'s money is equal to ${S.frac(f2n, f2d)} of ${n2}'s money.</p>
            <p class="q-text">(a) How much money does ${n2} have? <span class="marks">(2 marks)</span></p>
            <p class="q-text">(b) How much is ${S.frac(f3n, f3d)} of ${n1}'s money? <span class="marks">(1 mark)</span></p>`,
          diagramHtml: '',
          answer: { a: m2, b: partB },
          solutionHtml: `<b>(a) $${m2.toFixed(2)}</b> — ${S.frac(f1n, f1d)} of $${m1} = $${part}. Since ${S.frac(f2n, f2d)} of ${n2}'s money = $${part}, ${n2} has $${part} &times; ${f2d} &divide; ${f2n} = <b>$${m2.toFixed(2)}</b>.<br>
            <b>(b) $${partB.toFixed(2)}</b> — ${S.frac(f3n, f3d)} &times; $${m1} = <b>$${partB.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'number', unit: 'girls',
      syllabusObj: [89, 95],
      variants: [
        [3000, 40, 70], [4000, 35, 60], [2500, 40, 65], [5000, 30, 55],
        [2000, 45, 60], [3500, 40, 75], [6000, 25, 60], [4500, 40, 80],
        [3000, 50, 65], [2400, 25, 70], [5000, 36, 50], [3200, 50, 75],
        [4000, 45, 60], [2800, 25, 55], [6000, 35, 70], [3600, 50, 60],
        [1600, 20, 45],
        [1800, 35, 70],
        [2000, 50, 50],
        [2200, 20, 75],
        [2400, 35, 55],
        [2500, 50, 80],
        [2600, 20, 60],
        [2800, 35, 40],
        [3200, 20, 45],
        [3400, 35, 70],
        [3500, 50, 50],
        [3600, 20, 75],
        [4000, 35, 55],
        [4200, 50, 80],
        [4400, 20, 60],
        [4500, 35, 40],
        [4800, 50, 65],
        [5000, 20, 45],
        [6000, 50, 50],
        [6400, 20, 75],
        [7500, 50, 80],
        [8000, 20, 60],
        [1600, 40, 40],
        [2000, 25, 45],
        [2200, 40, 70],
        [2400, 55, 50],
        [2600, 40, 55],
        [2800, 55, 80],
        [3000, 25, 60],
        [3200, 40, 40],
        [3600, 40, 70],
        [4000, 55, 50],
        [4400, 40, 55],
        [4500, 55, 80],
        [4800, 25, 60],
        [5000, 40, 40],
        [6000, 25, 45],
        [6400, 40, 70],
        [7000, 55, 50],
        [8000, 40, 55],
        [1600, 60, 80],
        [1800, 30, 60],
        [2000, 45, 40],
        [2200, 60, 65],
        [2400, 30, 45],
      ],
      render([pop, pctChild, pctBoys]) {
        const children = (pop * pctChild) / 100;
        const pctGirls = 100 - pctBoys;
        const girls = (children * pctGirls) / 100;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">In a town of ${fmt(pop)} people, ${pctChild}% are children. ${pctBoys}% of the children are boys, how many girls are there in the town?</p>`,
          diagramHtml: '',
          answer: girls,
          solutionHtml: `<b>Answer: ${girls} girls</b> — Children = ${pctChild}% of ${fmt(pop)} = ${children}. Girls = (100% &minus; ${pctBoys}%) = ${pctGirls}% of ${children} = <b>${girls}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Magazines:', unit: 'magazines' },
        { key: 'b', label: '(b) Text books:', unit: 'text books' },
      ],
      syllabusObj: [58, 69],
      variants: [
        [1200, [1, 4], [2, 5]],
        [1500, [1, 5], [1, 3]],
        [1800, [1, 6], [2, 5]],
        [2000, [1, 4], [3, 10]],
        [1600, [1, 8], [3, 5]],
        [2400, [1, 6], [3, 8]],
        [1000, [1, 5], [1, 4]],
        [1400, [1, 7], [3, 10]],
        [1800, [1, 9], [1, 3]],
        [2100, [1, 7], [2, 5]],
        [1200, [1, 6], [3, 8]],
        [1600, [1, 4], [3, 8]],
        [2500, [1, 5], [2, 5]],
        [1800, [1, 4], [1, 3]],
        [3000, [1, 6], [2, 5]],
        [2400, [1, 8], [5, 12]],
        [900, [1, 4], [1, 3]],
        [1040, [1, 4], [2, 5]],
        [1016, [1, 4], [3, 8]],
        [1320, [1, 4], [3, 10]],
        [1012, [1, 4], [1, 2]],
        [1600, [1, 5], [1, 4]],
        [1530, [1, 5], [1, 3]],
        [1080, [1, 5], [3, 8]],
        [955, [1, 5], [2, 5]],
        [1080, [1, 5], [1, 2]],
        [1200, [1, 6], [1, 4]],
        [1092, [1, 6], [1, 3]],
        [2070, [1, 6], [2, 5]],
        [936, [1, 6], [3, 8]],
        [996, [1, 6], [5, 12]],
        [1024, [1, 8], [1, 4]],
        [1440, [1, 8], [1, 3]],
        [2080, [1, 8], [2, 5]],
        [1192, [1, 8], [3, 8]],
        [1248, [1, 8], [1, 2]],
        [950, [1, 10], [2, 5]],
        [1140, [1, 10], [1, 4]],
        [1680, [1, 10], [3, 8]],
        [1212, [1, 3], [1, 4]],
        [1395, [1, 3], [2, 5]],
        [1380, [1, 4], [1, 3]],
        [940, [1, 4], [2, 5]],
        [976, [1, 4], [3, 8]],
        [1220, [1, 4], [3, 10]],
        [992, [1, 4], [1, 2]],
        [1500, [1, 5], [1, 4]],
        [1455, [1, 5], [1, 3]],
        [2680, [1, 5], [3, 8]],
        [930, [1, 5], [2, 5]],
        [1030, [1, 5], [1, 2]],
        [1140, [1, 6], [1, 4]],
        [1062, [1, 6], [1, 3]],
        [1920, [1, 6], [2, 5]],
        [1896, [1, 6], [3, 8]],
        [936, [1, 6], [5, 12]],
        [984, [1, 8], [1, 4]],
        [1320, [1, 8], [1, 3]],
        [1880, [1, 8], [2, 5]],
        [1152, [1, 8], [3, 8]],
        [1208, [1, 8], [1, 2]],
      ],
      render([total, [mn, md], [sn, sd]], S) {
        const mags = (total * mn) / md;
        const stories = (total * sn) / sd;
        const texts = total - mags - stories;
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">A library has ${fmt(total)} books. Of these, ${S.frac(mn, md)} are magazines and ${S.frac(sn, sd)} are story books. The remainder are text books.</p>
            <p class="q-text">(a) How many magazines are there in the library? <span class="marks">(1 mark)</span></p>
            <p class="q-text">(b) How many text books are there in the library? <span class="marks">(2 marks)</span></p>`,
          diagramHtml: '',
          answer: { a: mags, b: texts },
          solutionHtml: `<b>(a) ${mags}</b> — ${S.frac(mn, md)} &times; ${fmt(total)} = <b>${mags}</b> magazines.<br>
            <b>(b) ${texts}</b> — Story books = ${S.frac(sn, sd)} &times; ${fmt(total)} = ${stories}. Text books = ${fmt(total)} &minus; (${mags} + ${stories}) = <b>${texts}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'litres',
      syllabusObj: [156, 162],
      variants: [
        [20, 250, 'lemonade'], [16, 250, 'orange juice'], [24, 250, 'fruit punch'],
        [30, 200, 'lemonade'], [15, 400, 'sorrel'], [25, 200, 'apple juice'],
        [18, 250, 'lemonade'], [12, 500, 'mauby'], [28, 250, 'fruit punch'],
        [35, 200, 'lemonade'], [22, 250, 'mango juice'], [14, 500, 'orange juice'],
        [40, 200, 'lemonade'], [15, 300, 'fruit punch'], [32, 250, 'lemonade'],
        [25, 300, 'pineapple juice'],
        [10, 150, 'lemonade'],
        [15, 200, 'orange juice'],
        [20, 250, 'fruit punch'],
        [25, 300, 'sorrel'],
        [30, 350, 'apple juice'],
        [35, 400, 'mauby'],
        [40, 450, 'mango juice'],
        [45, 500, 'pineapple juice'],
        [23, 250, 'coconut water'],
        [10, 500, 'apple juice'],
        [26, 250, 'pineapple juice'],
        [13, 500, 'orange juice'],
        [29, 250, 'apple juice'],
        [16, 500, 'passion fruit juice'],
        [32, 250, 'orange juice'],
        [19, 500, 'mango juice'],
        [25, 150, 'pineapple juice'],
        [30, 200, 'guava juice'],
        [35, 250, 'passion fruit juice'],
        [40, 300, 'coconut water'],
        [45, 350, 'lemonade'],
        [22, 500, 'sorrel'],
        [38, 250, 'mango juice'],
        [10, 350, 'guava juice'],
        [15, 400, 'passion fruit juice'],
        [20, 450, 'coconut water'],
        [25, 500, 'lemonade'],
        [41, 250, 'sorrel'],
        [28, 500, 'guava juice'],
        [44, 250, 'lemonade'],
        [31, 500, 'mauby'],
        [47, 250, 'guava juice'],
        [34, 500, 'fruit punch'],
        [40, 150, 'sorrel'],
        [45, 200, 'apple juice'],
        [12, 250, 'mauby'],
        [37, 500, 'coconut water'],
        [10, 200, 'orange juice'],
        [15, 250, 'fruit punch'],
        [20, 300, 'sorrel'],
        [25, 350, 'apple juice'],
        [30, 400, 'mauby'],
        [35, 450, 'mango juice'],
        [40, 500, 'pineapple juice'],
        [18, 250, 'coconut water'],
      ],
      render([kids, ml, drink]) {
        const totalMl = kids * ml;
        const litres = Number((totalMl / 1000).toFixed(2));
        return {
          promptHtml: `<p class="q-text">At a party ${kids} children each drank ${ml} millilitres (ml) of ${drink}. How many LITRES of ${drink} did they drink ALTOGETHER?</p>`,
          diagramHtml: '',
          answer: litres,
          solutionHtml: `<b>Answer: ${litres} litres</b> — Total = ${kids} &times; ${ml} ml = ${totalMl.toLocaleString('en-US')} ml. Since 1 000 ml = 1 litre, ${totalMl.toLocaleString('en-US')} &divide; 1 000 = <b>${litres} litres</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [94, 96],
      variants: [
        ['Jenny', 200, 50], ['Paula', 240, 50], ['Devon', 180, 50], ['Asha', 320, 25],
        ['Marcus', 280, 50], ['Nadia', 160, 25], ['Liam', 300, 40], ['Zara', 220, 50],
        ['Caleb', 400, 25], ['Priya', 250, 20], ['Andre', 360, 50], ['Sonia', 150, 40],
        ['Joel', 260, 50], ['Tasha', 340, 50], ['Omar', 200, 30], ['Jade', 420, 50],
        ['Shania', 120, 10],
        ['Darius', 140, 20],
        ['Anjali', 150, 30],
        ['Shaquille', 160, 50],
        ['Savitri', 180, 15],
        ['Jaden', 200, 25],
        ['Brianna', 220, 40],
        ['Stefan', 240, 10],
        ['Hannah', 250, 20],
        ['Akash', 260, 30],
        ['Gabrielle', 280, 50],
        ['Brandon', 300, 15],
        ['Simone', 320, 25],
        ['Josiah', 340, 40],
        ['Keisha', 350, 10],
        ['Elijah', 360, 20],
        ['Avril', 380, 30],
        ['Trevor', 400, 50],
        ['Renee', 440, 15],
        ['Amara', 480, 40],
        ['Jabari', 500, 10],
        ['Imani', 120, 25],
        ['Saeed', 140, 40],
        ['Serena', 150, 10],
        ['Arjun', 160, 20],
        ['Naomi', 180, 30],
        ['Nikhil', 200, 50],
        ['Esther', 220, 15],
        ['Lucas', 240, 25],
        ['Leah', 250, 40],
        ['Gideon', 260, 10],
        ['Shalini', 280, 20],
        ['Keston', 300, 30],
        ['Varsha', 320, 50],
        ['Rondell', 340, 15],
        ['Kadeem', 360, 40],
        ['Pooja', 380, 10],
        ['Dinesh', 400, 20],
        ['Tanya', 440, 30],
        ['Suresh', 450, 50],
        ['Kendra', 480, 15],
        ['Ramesh', 500, 25],
        ['Rochelle', 120, 50],
        ['Shania', 140, 15],
        ['Anjali', 160, 40],
      ],
      render([name, price, pctOff]) {
        const disc = (price * pctOff) / 100;
        const second = price - disc;
        const total = price + second;
        const svg = `<svg viewBox="0 0 320 120" width="310" height="116" aria-label="Shoe sale sign">
          <rect x="6" y="8" width="164" height="72" rx="4" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <text x="88" y="28" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">SALE</text>
          <text x="88" y="46" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">Buy 1 pair of shoes and</text>
          <text x="88" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">get <b>${pctOff}% off</b> the</text>
          <text x="88" y="75" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">second pair.</text>
          <!-- Price tag -->
          <polygon points="196,26 244,26 254,38 244,50 196,50" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
          <text x="222" y="43" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${price}</text>
          <!-- Pair of simple shoes -->
          <path d="M196,86 L220,86 L228,74 L248,86 L264,90 L264,98 L196,98 Z" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
          <path d="M236,96 L260,96 L268,84 L288,96 L304,100 L304,108 L236,108 Z" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>
        </svg>`;
        return {
          promptHtml: '',
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">${name} bought 2 pairs of the shoes shown above at the sale. How much did ${name} pay in all for BOTH pairs?</p>`,
          answer: total,
          solutionHtml: `<b>Answer: $${total.toFixed(2)}</b> — 1st pair = $${price}. Discount on 2nd pair = ${pctOff}% of $${price} = $${(price * pctOff) / 100}, so 2nd pair = $${second}. Total = $${price} + $${second} = <b>$${total.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'minutes',
      syllabusObj: [98, 178],
      variants: [
        ['Michael', 60, 3, 2], ['Sara', 75, 5, 3], ['Devon', 80, 4, 3], ['Asha', 90, 6, 5],
        ['Kyle', 48, 4, 3], ['Nadia', 72, 6, 4], ['Liam', 84, 7, 5], ['Maya', 54, 3, 2],
        ['Ravi', 100, 5, 4], ['Zara', 96, 8, 5], ['Andre', 64, 4, 3], ['Tasha', 45, 3, 2],
        ['Joel', 105, 7, 4], ['Priya', 120, 8, 5], ['Omar', 63, 7, 4], ['Jade', 88, 4, 3],
        ['Shania', 24, 3, 2],
        ['Darius', 44, 4, 3],
        ['Anjali', 70, 5, 3],
        ['Shaquille', 85, 5, 4],
        ['Savitri', 120, 6, 5],
        ['Jaden', 138, 6, 4],
        ['Brianna', 56, 7, 4],
        ['Stefan', 77, 7, 5],
        ['Hannah', 112, 8, 5],
        ['Akash', 153, 9, 5],
        ['Gabrielle', 80, 4, 5],
        ['Brandon', 115, 5, 2],
        ['Simone', 64, 8, 3],
        ['Josiah', 99, 9, 4],
        ['Keisha', 42, 3, 2],
        ['Elijah', 68, 4, 3],
        ['Avril', 100, 5, 3],
        ['Trevor', 115, 5, 4],
        ['Renee', 48, 6, 5],
        ['Curtis', 66, 6, 4],
        ['Amara', 98, 7, 4],
        ['Jabari', 119, 7, 5],
        ['Imani', 160, 8, 5],
        ['Saeed', 207, 9, 5],
        ['Serena', 32, 4, 5],
        ['Arjun', 55, 5, 2],
        ['Naomi', 112, 8, 3],
        ['Nikhil', 153, 9, 4],
        ['Esther', 60, 3, 2],
        ['Lucas', 92, 4, 3],
        ['Leah', 40, 5, 3],
        ['Gideon', 55, 5, 4],
        ['Shalini', 84, 6, 5],
        ['Keston', 102, 6, 4],
        ['Varsha', 140, 7, 4],
        ['Rondell', 161, 7, 5],
        ['Nisha', 64, 8, 5],
        ['Kadeem', 99, 9, 5],
        ['Pooja', 56, 4, 5],
        ['Dinesh', 85, 5, 2],
        ['Tanya', 160, 8, 3],
        ['Suresh', 207, 9, 4],
        ['Kendra', 24, 3, 2],
        ['Ramesh', 44, 4, 3],
        ['Rochelle', 70, 5, 3],
      ],
      render([name, pages, pRate, mins]) {
        const groups = pages / pRate;
        const ans = groups * mins;
        return {
          promptHtml: `<p class="q-text">A book has ${pages} pages. ${name} reads ${pRate} pages in ${mins} minutes. How long will it take ${name} to finish the book?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} minutes</b> — Number of ${pRate}-page groups = ${pages} &divide; ${pRate} = ${groups}. Total time = ${groups} &times; ${mins} = <b>${ans} minutes</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Cost:', prefix: '$' },
        { key: 'b', label: '(b) Number of Piglets:', unit: 'Piglets' },
      ],
      syllabusObj: [25, 29],
      variants: [
        [45, 40, 30, 200, 2, 1],
        [50, 35, 25, 200, 2, 1],
        [48, 42, 24, 210, 2, 1],
        [55, 45, 20, 220, 2, 1],
        [40, 38, 28, 200, 2, 1],
        [60, 45, 30, 250, 2, 1],
        [35, 40, 25, 195, 2, 1],
        [52, 44, 32, 240, 2, 1],
        [46, 36, 22, 185, 2, 1],
        [58, 40, 26, 225, 2, 1],
        [42, 34, 24, 190, 2, 1],
        [65, 50, 35, 280, 2, 1],
        [44, 38, 25, 215, 2, 1],
        [54, 46, 28, 245, 2, 1],
        [48, 35, 20, 190, 2, 1],
        [56, 42, 30, 235, 2, 1],
        [32, 32, 19, 166, 3, 1],
        [35, 37, 21, 175, 2, 1],
        [38, 42, 23, 220, 2, 1],
        [41, 47, 25, 316, 3, 1],
        [44, 52, 27, 214, 2, 1],
        [47, 57, 29, 263, 2, 1],
        [50, 30, 31, 282, 3, 1],
        [53, 35, 33, 309, 2, 1],
        [56, 40, 35, 230, 2, 1],
        [59, 45, 37, 332, 3, 1],
        [62, 50, 19, 249, 2, 1],
        [65, 55, 21, 292, 2, 1],
        [68, 28, 23, 211, 3, 1],
        [33, 33, 25, 188, 2, 1],
        [36, 38, 27, 235, 2, 1],
        [39, 43, 29, 329, 3, 1],
        [42, 48, 31, 217, 2, 1],
        [45, 53, 33, 268, 2, 1],
        [48, 58, 35, 381, 3, 1],
        [51, 31, 37, 318, 2, 1],
        [54, 36, 19, 167, 2, 1],
        [57, 41, 21, 243, 3, 1],
        [60, 46, 23, 264, 2, 1],
        [63, 51, 25, 309, 2, 1],
        [66, 56, 27, 306, 3, 1],
        [69, 29, 29, 231, 2, 1],
        [34, 34, 31, 242, 2, 1],
        [37, 39, 33, 334, 3, 1],
        [40, 44, 35, 212, 2, 1],
        [43, 49, 37, 265, 2, 1],
        [46, 54, 19, 298, 3, 1],
        [49, 59, 21, 281, 2, 1],
        [52, 32, 23, 166, 2, 1],
        [55, 37, 25, 265, 3, 1],
        [58, 42, 27, 271, 2, 1],
        [61, 47, 29, 318, 2, 1],
        [64, 52, 31, 297, 3, 1],
        [67, 57, 33, 292, 2, 1],
        [32, 30, 35, 241, 2, 1],
        [35, 35, 37, 331, 3, 1],
        [38, 40, 19, 162, 2, 1],
        [41, 45, 21, 212, 2, 1],
        [44, 50, 23, 297, 3, 1],
        [47, 55, 25, 286, 2, 1],
        [50, 28, 27, 184, 2, 1],
      ],
      render([pPooh, pTigger, pPiglet, budget, nTig, nPooh]) {
        const costA = nTig * pTigger + nPooh * pPooh;
        const rem = budget - costA;
        const pigCount = Math.floor(rem / pPiglet);
        const svg = `<svg viewBox="0 0 360 112" width="348" height="108" aria-label="Three stuffed toys with prices">
          <!-- Pooh Bear -->
          <rect x="8" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <circle cx="46" cy="24" r="6" fill="#fde68a" stroke="#111" stroke-width="1.1"/>
          <circle cx="74" cy="24" r="6" fill="#fde68a" stroke="#111" stroke-width="1.1"/>
          <circle cx="60" cy="36" r="14" fill="#fde68a" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="60" cy="60" rx="15" ry="12" fill="#fca5a5" stroke="#111" stroke-width="1.1"/>
          <text x="60" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">POOH BEAR</text>
          <text x="60" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pPooh.toFixed(2)}</text>
          <!-- Tigger -->
          <rect x="128" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <circle cx="166" cy="24" r="6" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <circle cx="194" cy="24" r="6" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <circle cx="180" cy="36" r="14" fill="#fdba74" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="180" cy="60" rx="13" ry="12" fill="#fdba74" stroke="#111" stroke-width="1.1"/>
          <text x="180" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">TIGGER</text>
          <text x="180" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pTigger.toFixed(2)}</text>
          <!-- Piglet -->
          <rect x="248" y="8" width="104" height="96" rx="6" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <polygon points="288,16 294,30 282,30" fill="#fbcfe8" stroke="#111" stroke-width="1.1"/>
          <polygon points="312,16 318,30 306,30" fill="#fbcfe8" stroke="#111" stroke-width="1.1"/>
          <circle cx="300" cy="38" r="12" fill="#fbcfe8" stroke="#111" stroke-width="1.2"/>
          <ellipse cx="300" cy="60" rx="11" ry="12" fill="#f9a8d4" stroke="#111" stroke-width="1.1"/>
          <text x="300" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="11.5" font-weight="700">PIGLET</text>
          <text x="300" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">$${pPiglet.toFixed(2)}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the cost of three stuffed toys.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:6px;">Grandma has $${budget}. She buys stuffed toys for her grandchildren.</p>
            <p class="q-text" style="text-align:left;">(a) How much does Grandma pay for ${nTig} Tiggers and ${nPooh} Pooh Bear? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) How many Piglets can she purchase with the REMAINING money? <span class="marks">(2 marks)</span></p>`,
          answer: { a: costA, b: pigCount },
          solutionHtml: `<b>(a) $${costA.toFixed(2)}</b> — (${nTig} &times; $${pTigger}) + $${pPooh} = $${nTig * pTigger} + $${pPooh} = <b>$${costA.toFixed(2)}</b>.<br>
            <b>(b) ${pigCount}</b> — Remaining money = $${budget} &minus; $${costA} = $${rem}. $${rem} &divide; $${pPiglet} = <b>${pigCount}</b> (with $${rem % pPiglet} change).`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of square:', unit: 'cm' },
        { key: 'b', label: '(b) Length of one side:', unit: 'cm' },
      ],
      syllabusObj: [138, 140],
      variants: [
        [8, 4, 2], [9, 5, 2], [10, 6, 2], [7, 5, 2],
        [11, 5, 2], [12, 4, 2], [9, 3, 2], [10, 4, 2],
        [14, 6, 2], [8, 6, 2], [13, 5, 2], [15, 7, 2],
        [6, 4, 2], [11, 7, 2], [12, 6, 2], [14, 4, 2],
        [5, 3, 2],
        [15, 9, 2],
        [20, 12, 2],
        [25, 15, 2],
        [7, 2, 2],
        [12, 5, 2],
        [17, 8, 2],
        [22, 11, 2],
        [19, 7, 2],
        [26, 23, 2],
        [18, 16, 2],
        [23, 19, 2],
        [28, 22, 2],
        [15, 12, 2],
        [20, 15, 2],
        [25, 18, 2],
        [12, 8, 2],
        [17, 11, 2],
        [22, 14, 2],
        [27, 17, 2],
        [9, 4, 2],
        [14, 7, 2],
        [19, 10, 2],
        [24, 13, 2],
        [11, 3, 2],
        [16, 6, 2],
        [21, 9, 2],
        [13, 2, 2],
        [28, 25, 2],
        [20, 18, 2],
        [25, 21, 2],
        [17, 14, 2],
        [22, 17, 2],
        [27, 20, 2],
        [9, 7, 2],
        [14, 10, 2],
        [19, 13, 2],
        [24, 16, 2],
        [6, 3, 2],
        [11, 6, 2],
        [16, 9, 2],
        [21, 12, 2],
        [26, 15, 2],
        [8, 2, 2],
        [18, 8, 2],
      ],
      render([l, w, mult]) {
        const pRect = 2 * (l + w);
        const pSq = mult * pRect;
        const side = pSq / 4;
        const svg = `<svg viewBox="0 0 330 112" width="318" height="108" aria-label="Square and rectangle">
          <rect x="20" y="14" width="84" height="84" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="62" y="60" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Square</text>
          <rect x="152" y="34" width="120" height="52" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="212" y="64" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Rectangle</text>
          <text x="212" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${l} cm</text>
          <text x="280" y="64" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${w} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">A square and a rectangle are shown below. The perimeter of the square is twice the perimeter of the rectangle.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the perimeter of the square. <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) Calculate the length of ONE side of the square. <span class="marks">(1 mark)</span></p>`,
          answer: { a: pSq, b: side },
          solutionHtml: `<b>(a) ${pSq} cm</b> — Perimeter of rectangle = 2 &times; (${l} + ${w}) = ${pRect} cm. Perimeter of square = 2 &times; ${pRect} = <b>${pSq} cm</b>.<br>
            <b>(b) ${side} cm</b> — Side of square = ${pSq} &divide; 4 = <b>${side} cm</b>.`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total mass of mangoes:', unit: 'g' },
        { key: 'b', label: '(b) Number of oranges:', unit: 'oranges' },
      ],
      syllabusObj: [164, 168],
      variants: [
        [2, 50, 200, 6], [3, 100, 250, 8], [2.5, 50, 250, 7], [3, 75, 300, 6],
        [2, 40, 200, 6], [4, 100, 250, 10], [2.5, 100, 300, 5], [3, 60, 240, 5],
        [2, 80, 150, 8], [3.5, 50, 250, 9], [2.4, 60, 200, 6], [3, 50, 250, 8],
        [2.6, 50, 225, 8], [4, 100, 250, 12], [2.2, 50, 200, 7], [3.2, 80, 200, 8],
        [1.6, 100, 150, 6],
        [2.7, 50, 225, 8],
        [4.2, 75, 350, 9],
        [2.4, 75, 240, 5],
        [2.1, 100, 150, 6],
        [3.8, 80, 300, 10],
        [2.7, 100, 150, 6],
        [2.3, 50, 225, 8],
        [3.6, 75, 350, 9],
        [4.5, 100, 250, 10],
        [3, 120, 320, 6],
        [3.2, 100, 150, 6],
        [4.3, 125, 275, 7],
        [3.2, 100, 250, 10],
        [3.6, 120, 320, 6],
        [1.8, 60, 180, 8],
        [2.4, 125, 275, 6],
        [2.8, 50, 225, 8],
        [3.7, 100, 250, 10],
        [4.2, 120, 320, 6],
        [1.8, 80, 200, 5],
        [4.2, 100, 250, 10],
        [3.4, 75, 350, 8],
        [2, 80, 200, 4],
        [2.4, 80, 200, 4],
        [1.8, 60, 180, 7],
        [2.1, 60, 180, 7],
        [3.2, 80, 300, 8],
        [2.3, 100, 150, 4],
        [3, 125, 275, 5],
        [3.8, 125, 180, 10],
        [2.4, 60, 180, 7],
        [3.6, 80, 300, 8],
        [2.8, 100, 150, 4],
        [3.2, 75, 350, 7],
        [1.9, 40, 250, 6],
        [4, 80, 300, 8],
        [1.5, 100, 150, 4],
        [2.3, 50, 225, 6],
        [3.2, 100, 250, 8],
        [2.1, 40, 250, 6],
        [2, 100, 150, 4],
        [3.2, 80, 200, 12],
        [3.7, 100, 250, 8],
        [2, 120, 320, 4],
      ],
      render([totKg, gOrange, gMango, nMango]) {
        const totG = Math.round(totKg * 1000);
        const massMangoes = nMango * gMango;
        const massOranges = totG - massMangoes;
        const nOranges = massOranges / gOrange;
        return {
          promptHtml: `<p class="q-text">The total mass of mangoes and oranges in a bag is ${totKg} kg. Each orange has a mass of ${gOrange} g and each mango has a mass of ${gMango} g. The bag contains ${nMango} mangoes.</p>
            <p class="q-text">(a) Calculate the TOTAL mass of the mangoes. <span class="marks">(1 mark)</span></p>
            <p class="q-text">(b) Calculate the number of oranges in the bag. <span class="marks">(2 marks)</span></p>`,
          diagramHtml: '',
          answer: { a: massMangoes, b: nOranges },
          solutionHtml: `<b>(a) ${massMangoes} g</b> — ${nMango} &times; ${gMango} g = <b>${massMangoes} g</b>.<br>
            <b>(b) ${nOranges}</b> — ${totKg} kg = ${totG} g. Mass of oranges = ${totG} &minus; ${massMangoes} = ${massOranges} g. Number of oranges = ${massOranges} &divide; ${gOrange} = <b>${nOranges}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of entire yard:', unit: 'm²' },
        { key: 'b', label: '(b) Area of lawn:', unit: 'm²' },
      ],
      syllabusObj: [150, 154],
      variants: [
        ['Mr Jerry', 9, 8, [1, 3]],
        ['Mrs Ali', 12, 8, [1, 4]],
        ['Mr Khan', 10, 9, [1, 3]],
        ['Ms Singh', 12, 10, [1, 5]],
        ['Mr Peters', 15, 8, [1, 4]],
        ['Mrs Brown', 11, 6, [1, 3]],
        ['Mr Gomez', 14, 9, [1, 3]],
        ['Ms Clarke', 12, 7, [1, 4]],
        ['Mr Ram', 15, 6, [2, 5]],
        ['Mrs Lewis', 16, 9, [1, 4]],
        ['Mr Chin', 10, 8, [1, 4]],
        ['Ms Scott', 18, 8, [1, 3]],
        ['Mr Thomas', 12, 9, [1, 3]],
        ['Mrs Persad', 15, 10, [2, 5]],
        ['Mr Baptiste', 14, 6, [1, 3]],
        ['Ms Charles', 16, 10, [3, 8]],
        ['Mr Mohammed', 8, 6, [1, 3]],
        ['Mrs Maharaj', 11, 8, [1, 4]],
        ['Mr Seepersad', 14, 10, [1, 5]],
        ['Ms Joseph', 17, 12, [1, 6]],
        ['Mr Williams', 20, 14, [2, 5]],
        ['Mr Deonarine', 9, 8, [1, 8]],
        ['Mr Edwards', 15, 12, [3, 10]],
        ['Mrs Rampersad', 18, 14, [1, 3]],
        ['Mr Boodram', 16, 14, [3, 8]],
        ['Ms Alexander', 20, 6, [1, 8]],
        ['Mrs Pierre', 21, 8, [1, 6]],
        ['Mr Noel', 24, 10, [2, 5]],
        ['Mr Lutchman', 15, 6, [1, 6]],
        ['Mrs Wilson', 24, 12, [1, 8]],
        ['Mrs King', 14, 8, [3, 8]],
        ['Mr Mohammed', 10, 6, [1, 3]],
        ['Mrs Maharaj', 13, 8, [1, 4]],
        ['Mr Seepersad', 16, 10, [1, 5]],
        ['Ms Joseph', 19, 12, [1, 6]],
        ['Mrs Sammy', 8, 6, [3, 8]],
        ['Mr Deonarine', 11, 8, [1, 8]],
        ['Ms Phillip', 14, 10, [2, 7]],
        ['Mr Henry', 12, 10, [1, 6]],
        ['Mrs Charles', 15, 12, [2, 5]],
        ['Mrs Baksh', 11, 10, [3, 10]],
        ['Mr Ragbir', 14, 12, [1, 3]],
        ['Mr George', 20, 6, [1, 5]],
        ['Ms Francis', 24, 10, [1, 3]],
        ['Mr Lutchman', 17, 6, [1, 6]],
        ['Ms Roberts', 20, 8, [2, 5]],
        ['Ms Taylor', 15, 6, [3, 10]],
        ['Mr Moore', 18, 8, [1, 3]],
        ['Mrs King', 16, 8, [3, 8]],
        ['Mr Mohammed', 12, 6, [1, 3]],
        ['Mrs Maharaj', 15, 8, [1, 4]],
        ['Mr Seepersad', 18, 10, [1, 5]],
        ['Ms Joseph', 21, 12, [1, 6]],
        ['Mr Deonarine', 13, 8, [1, 8]],
        ['Mr Garcia', 8, 6, [1, 4]],
        ['Mr Boodram', 20, 14, [3, 8]],
        ['Ms Alexander', 24, 6, [1, 8]],
        ['Mrs Baksh', 13, 10, [3, 10]],
        ['Mr Ragbir', 16, 12, [1, 3]],
        ['Mr Noel', 11, 10, [2, 5]],
        ['Ms Richards', 14, 12, [3, 8]],
      ],
      render([owner, l, w, [pn, pd]], S) {
        const yardArea = l * w;
        const poolArea = (yardArea * pn) / pd;
        const lawnArea = yardArea - poolArea;
        const svg = `<svg viewBox="0 0 290 148" width="278" height="142" aria-label="Yard with pool and lawn">
          <text x="128" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${l} m</text>
          <rect x="24" y="26" width="208" height="110" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="128" cy="81" r="40" fill="#f8fafc" stroke="#111" stroke-width="1.4"/>
          <text x="128" y="86" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Pool</text>
          <text x="206" y="126" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Lawn</text>
          <text x="244" y="86" font-family="Times New Roman, serif" font-size="14" font-weight="700">${w} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">In ${owner}'s yard there is a pool with a lawn around it. The yard is ${l} metres long and ${w} metres wide as shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the area of the entire yard. <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) The area of the pool is ${S.frac(pn, pd)} of the area of the yard. Calculate the area of the lawn. <span class="marks">(2 marks)</span></p>`,
          answer: { a: yardArea, b: lawnArea },
          solutionHtml: `<b>(a) ${yardArea} m&sup2;</b> — Area = ${l} &times; ${w} = <b>${yardArea} m&sup2;</b>.<br>
            <b>(b) ${lawnArea} m&sup2;</b> — Pool = ${S.frac(pn, pd)} &times; ${yardArea} = ${poolArea} m&sup2;. Lawn = ${yardArea} &minus; ${poolArea} = <b>${lawnArea} m&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'open_rubric',
      syllabusObj: [109, 115],
      variants: [
        [6, 6, 4, null],
        [6, 6, 3, null],
        [6, 6, 5, null],
        [6, 6, 2, null],
        [6, 6, 4, 4],
        [6, 6, 3, 4],
        [6, 6, 5, 4],
        [6, 6, 4, 2],
        [6, 6, 3, 2],
        [6, 6, 5, 2],
        [6, 6, 4, 6],
        [6, 6, 3, 6],
        [6, 6, 5, 6],
        [7, 6, 4, 4],
        [7, 6, 5, 6],
        [8, 6, 4, 6],
        [6, 7, 2, 4],
        [6, 8, 4, 6],
        [9, 6, 2, 2],
        [9, 7, 4, 4],
        [9, 8, 6, 6],
        [6, 5, 3, 6],
        [7, 7, 2, 2],
        [7, 8, 4, 4],
        [7, 5, 3, 4],
        [8, 7, 2, null],
        [8, 8, 4, 2],
        [6, 8, 2, null],
        [8, 5, 3, 2],
        [8, 6, 5, 4],
        [9, 8, 4, null],
        [6, 7, 5, 4],
        [6, 8, 7, 6],
        [9, 5, 3, null],
        [9, 6, 5, 2],
        [7, 6, 3, null],
        [7, 7, 5, 2],
        [7, 8, 7, 4],
        [8, 7, 5, null],
        [8, 8, 7, 2],
        [9, 8, 3, 8],
        [6, 8, 5, null],
        [9, 5, 2, 8],
        [9, 8, 7, null],
        [6, 5, 4, null],
        [8, 6, 2, 6],
        [8, 7, 4, 8],
        [6, 7, 2, 6],
        [9, 6, 2, 4],
        [9, 7, 4, 6],
        [9, 8, 6, 8],
        [7, 7, 2, 4],
        [7, 8, 4, 6],
        [7, 5, 3, 6],
        [8, 7, 2, 2],
        [8, 8, 4, 4],
        [6, 8, 2, 2],
        [8, 5, 3, 4],
        [8, 6, 5, 6],
        [9, 7, 2, null],
        [9, 8, 4, 2],
      ],
      render([cols, rows, height, baseReq]) {
        const cell = 30, ox = 16, oy = 14;
        const makeGrid = (withSol) => {
          let lines = '';
          for (let c = 0; c <= cols; c++) {
            lines += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="1" stroke-dasharray="4 3"/>`;
          }
          for (let r = 0; r <= rows; r++) {
            lines += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="1" stroke-dasharray="4 3"/>`;
          }
          let solTri = '';
          if (withSol) {
            const b = baseReq || 4;
            const cMid = Math.floor(cols / 2);
            const cL = cMid - b / 2, cR = cMid + b / 2;
            const rBot = rows - 1, rTop = rBot - height;
            const pts = `${ox + cL * cell},${oy + rBot * cell} ${ox + cR * cell},${oy + rBot * cell} ${ox + cMid * cell},${oy + rTop * cell}`;
            solTri = `<polygon points="${pts}" fill="rgba(59,130,246,0.18)" stroke="#1d4ed8" stroke-width="2.2"/>
              <line x1="${ox + cMid * cell}" y1="${oy + rTop * cell}" x2="${ox + cMid * cell}" y2="${oy + rBot * cell}" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4 2"/>
              <text x="${ox + cMid * cell + 6}" y="${oy + (rTop + rBot) * cell / 2 + 4}" font-family="Times New Roman, serif" font-size="12" font-weight="700" fill="#dc2626">${height} cm</text>`;
          }
          return `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="${Math.min(260, ox * 2 + cols * cell)}" height="${oy * 2 + rows * cell}" aria-label="1 cm square grid">${lines}${solTri}</svg>`;
        };
        const reqText = baseReq
          ? `Draw an isosceles triangle with a BASE of ${baseReq} cm and a HEIGHT of ${height} cm on the grid.`
          : `Draw an isosceles triangle with a HEIGHT of ${height} cm on the grid.`;
        return {
          promptHtml: `<p class="q-text">The grid below is made up of 1 cm squares. ${reqText}</p>`,
          diagramHtml: makeGrid(false),
          answer: null,
          solutionHtml: `<b>Self-check (2 marks):</b> Your triangle must have <b>two equal slant sides</b> (symmetric about a vertical midline) and a perpendicular height of <b>${height} cm</b> (${height} grid squares)${baseReq ? ` with a base of <b>${baseReq} cm</b>` : ''}. Example:<br>${makeGrid(true)}`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement:' },
        { key: 'b', label: '(b) Position 6 (self-check):' },
      ],
      syllabusObj: [119, 120],
      variants: [
        ['quarter', 'flip', 6],
        ['rtri', 'flip', 6],
        ['flag', 'flip', 6],
        ['lshape', 'flip', 6],
        ['quarter', 'flip', 5],
        ['rtri', 'flip', 5],
        ['arrow', 'turn', 6],
        ['flag', 'turn', 6],
        ['lshape', 'turn', 6],
        ['arrow', 'flip', 6],
        ['trapez', 'flip', 6],
        ['crescent', 'flip', 6],
        ['quarter', 'turn', 6],
        ['rtri', 'turn', 6],
        ['lshape', 'flip', 5],
        ['flag', 'flip', 5],
        ['pennant', 'flip', 5],
        ['crescent', 'turn_ccw', 6],
        ['flag', 'turn', 5],
        ['boat', 'turn_ccw', 6],
        ['jshape', 'turn', 5],
        ['quarter', 'turn_ccw', 5],
        ['fshape', 'turn_ccw', 5],
        ['pennant', 'flip', 6],
        ['keyshape', 'turn_ccw', 5],
        ['jshape', 'turn', 6],
        ['trapez', 'flip', 5],
        ['quarter', 'turn_ccw', 6],
        ['house', 'flip', 5],
        ['fshape', 'turn_ccw', 6],
        ['lshape', 'turn', 5],
        ['keyshape', 'turn_ccw', 6],
        ['step', 'turn', 5],
        ['rtri', 'turn_ccw', 5],
        ['pshape', 'turn_ccw', 5],
        ['house', 'flip', 6],
        ['boot', 'turn_ccw', 5],
        ['step', 'turn', 6],
        ['crescent', 'flip', 5],
        ['rtri', 'turn_ccw', 6],
        ['boat', 'flip', 5],
        ['pshape', 'turn_ccw', 6],
        ['arrow', 'turn', 5],
        ['boot', 'turn_ccw', 6],
        ['pennant', 'turn', 5],
        ['flag', 'turn_ccw', 5],
        ['jshape', 'turn_ccw', 5],
        ['boat', 'flip', 6],
        ['pennant', 'turn', 6],
        ['fshape', 'flip', 5],
        ['flag', 'turn_ccw', 6],
        ['keyshape', 'flip', 5],
        ['jshape', 'turn_ccw', 6],
        ['trapez', 'turn', 5],
        ['house', 'turn', 5],
        ['lshape', 'turn_ccw', 5],
        ['fshape', 'flip', 6],
        ['step', 'turn_ccw', 5],
        ['keyshape', 'flip', 6],
        ['trapez', 'turn', 6],
        ['house', 'turn', 6],
      ],
      render([shape, move, askPos]) {
        const drawOne = (idx, cx, cy) => {
          let tr = '';
          if (move === 'flip') {
            tr = idx % 2 === 1 ? `translate(${cx},${cy}) scale(-1,1)` : `translate(${cx},${cy})`;
          } else if (move === 'turn_ccw') {
            tr = `translate(${cx},${cy}) rotate(${-((idx % 4) * 90)})`;
          } else {
            tr = `translate(${cx},${cy}) rotate(${(idx % 4) * 90})`;
          }
          let body = '';
          if (shape === 'quarter') body = `<path d="M-14,14 L-14,-14 A28,28 0 0 1 14,14 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else if (shape === 'rtri') body = `<polygon points="-14,14 -14,-14 14,14" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else if (shape === 'flag') body = `<line x1="-10" y1="15" x2="-10" y2="-15" stroke="#111" stroke-width="1.8"/><polygon points="-10,-15 14,-7 -10,1" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'lshape') body = `<polygon points="-12,-14 -4,-14 -4,6 12,6 12,14 -12,14" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'arrow') body = `<polygon points="-12,-5 2,-5 2,-12 14,0 2,12 2,5 -12,5" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'trapez') body = `<polygon points="-14,14 -14,-14 4,-14 14,14" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
          else if (shape === 'fshape') body = `<polygon points="-10,-14 12,-14 12,-8 -3,-8 -3,-2 8,-2 8,4 -3,4 -3,14 -10,14" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'pshape') body = `<path d="M-10,14 L-10,-14 L4,-14 A8,8 0 0 1 4,2 L-3,2 L-3,14 Z" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'jshape') body = `<polygon points="4,-14 11,-14 11,14 -11,14 -11,6 -4,6 -4,8 4,8" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'step') body = `<polygon points="-14,14 -14,-12 -5,-12 -5,-3 4,-3 4,5 14,5 14,14" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          else if (shape === 'pennant') body = `<line x1="-11" y1="15" x2="-11" y2="-15" stroke="#111" stroke-width="1.8"/><polygon points="-11,-14 13,-14 7,-6 13,2 -11,2" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>`;
          else if (shape === 'house') body = `<polygon points="-12,14 -12,-2 0,-13 12,-2 12,14" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="-9" y="-13" width="4" height="8" fill="#9ca3af" stroke="#111" stroke-width="1.1"/><rect x="3" y="4" width="5" height="10" fill="#d1d5db" stroke="#111" stroke-width="1.1"/>`;
          else if (shape === 'boat') body = `<polygon points="-14,8 14,8 9,14 -10,14" fill="#d1d5db" stroke="#111" stroke-width="1.2"/><line x1="-4" y1="8" x2="-4" y2="-14" stroke="#111" stroke-width="1.5"/><polygon points="-4,-14 12,5 -4,5" fill="#fff" stroke="#111" stroke-width="1.2"/>`;
          else if (shape === 'keyshape') body = `<circle cx="-8" cy="-4" r="6" fill="#fff" stroke="#111" stroke-width="1.3"/><path d="M-2,-4 L13,-4 L13,4 L9,4 L9,-1 L5,-1 L5,6 L2,6 L2,-1 L-2,-1 Z" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>`;
          else if (shape === 'boot') body = `<polygon points="-10,-14 1,-14 1,4 13,4 13,14 -10,14" fill="#fff" stroke="#111" stroke-width="1.3"/><line x1="-10" y1="9" x2="13" y2="9" stroke="#111" stroke-width="1.1"/>`;
          else body = `<path d="M-10,-14 A15,15 0 1 1 -10,14 A10,10 0 1 0 -10,-14 Z" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>`;
          return `<g transform="${tr}">${body}</g>`;
        };
        let cells = '';
        for (let i = 0; i < 6; i++) {
          const cx = 30 + i * 50;
          if (i < 4) cells += drawOne(i, cx, 26);
          else cells += `<line x1="${cx - 16}" y1="40" x2="${cx + 16}" y2="40" stroke="#111" stroke-width="1.3"/>`;
          cells += `<text x="${cx}" y="58" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${i + 1}</text>`;
        }
        const svg = `<svg viewBox="0 0 315 68" width="310" height="66" aria-label="Repeating transformation pattern">${cells}</svg>`;
        const solSvg = `<svg viewBox="0 0 60 52" width="56" height="48" style="vertical-align:middle;">${drawOne(askPos - 1, 30, 26)}</svg>`;
        const ansRx = move === 'flip' ? [/(flip|reflect|mirror)/i] : [/(turn|rotat)/i];
        const sample = move === 'flip' ? 'Flip' : 'Turn';
        const matchPos = move === 'flip' ? (askPos % 2 === 0 ? 2 : 1) : ((askPos - 1) % 4) + 1;
        const moveDesc = move === 'flip'
          ? 'flipped (reflected horizontally)'
          : move === 'turn_ccw'
            ? 'rotated 90&deg; anticlockwise'
            : 'rotated 90&deg; clockwise';
        return {
          promptHtml: `<p class="q-text">Study the pattern below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Which movement transforms EACH shape to the next? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Complete the shape that should appear in Position ${askPos}. <span class="marks">(1 mark)</span></p>`,
          answer: { a: ansRx, b: null },
          sampleText: { a: sample },
          solutionHtml: `<b>(a) ${move === 'flip' ? 'Flip (Reflection)' : 'Quarter turn (Rotation)'}</b> — Each shape is ${moveDesc} to form the next.<br>
            <b>(b) Position ${askPos}</b> matches Position ${matchPos}: ${solSvg}`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Fraction of a complete turn:' },
        { key: 'b', label: '(b) Degrees turned:', unit: 'degrees' },
        { key: 'c', label: '(c) New position (self-check):' },
      ],
      syllabusObj: [126, 127],
      variants: [
        // [startDeg (0=up,90=right,180=down,270=left), turnSteps (1=90°,2=180°,3=270°), dir (1=CW,-1=CCW), extraDeg]
        [0, 3, 1, 180],
        [0, 1, 1, 180],
        [0, 3, -1, 180],
        [90, 3, 1, 180],
        [90, 1, 1, 90],
        [180, 3, 1, 180],
        [180, 1, -1, 180],
        [270, 3, 1, 180],
        [0, 2, 1, 90],
        [90, 2, 1, 90],
        [270, 1, 1, 180],
        [0, 1, -1, 180],
        [90, 3, -1, 180],
        [180, 2, 1, 90],
        [270, 3, -1, 180],
        [180, 1, 1, 90],
        [270, 2, 1, 270],
        [270, 2, -1, 90],
        [90, 2, 1, 270],
        [90, 2, -1, 90],
        [225, 3, 1, 270],
        [225, 3, -1, 90],
        [270, 1, 1, 90],
        [45, 3, 1, 270],
        [45, 3, -1, 90],
        [225, 2, 1, 90],
        [225, 1, -1, 270],
        [315, 1, 1, 180],
        [45, 2, 1, 90],
        [180, 2, -1, 270],
        [45, 1, -1, 270],
        [135, 1, 1, 180],
        [0, 2, -1, 270],
        [225, 3, 1, 180],
        [315, 2, 1, 270],
        [315, 2, -1, 90],
        [45, 3, 1, 180],
        [270, 3, 1, 270],
        [270, 3, -1, 90],
        [135, 2, 1, 270],
        [135, 2, -1, 90],
        [225, 1, -1, 180],
        [315, 1, 1, 90],
        [90, 3, 1, 270],
        [90, 3, -1, 90],
        [270, 2, 1, 90],
        [45, 1, -1, 180],
        [135, 1, 1, 90],
        [315, 3, -1, 180],
        [270, 1, -1, 270],
        [135, 3, -1, 180],
        [90, 1, -1, 270],
        [180, 1, 1, 180],
        [225, 2, -1, 270],
        [45, 2, -1, 270],
        [180, 2, 1, 270],
        [180, 2, -1, 90],
        [315, 3, 1, 270],
        [315, 3, -1, 90],
        [270, 1, -1, 180],
        [0, 2, 1, 270],
      ],
      render([startDeg, steps, dir, extraDeg], S) {
        const cx = 110, cy = 92, L = 60;
        const endDeg = (startDeg + dir * steps * 90 + 360) % 360;
        const newDeg = (endDeg + extraDeg) % 360;
        const drawFlag = (deg, lbl, color = '#111') => {
          return `<g transform="translate(${cx},${cy}) rotate(${deg})">
            <line x1="0" y1="0" x2="0" y2="${-L}" stroke="${color}" stroke-width="1.8"/>
            <rect x="0" y="${-L}" width="32" height="18" fill="#fff" stroke="${color}" stroke-width="1.4"/>
            <line x1="0" y1="${-L}" x2="32" y2="${-L + 18}" stroke="${color}" stroke-width="1"/>
            <line x1="32" y1="${-L}" x2="0" y2="${-L + 18}" stroke="${color}" stroke-width="1"/>
            <text x="16" y="${-L - 5}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700" fill="${color}">${lbl}</text>
          </g>`;
        };
        // Arc arrow from startDeg to endDeg in direction dir
        const rArc = 30;
        const a1 = ((startDeg - 90 + dir * 12) * Math.PI) / 180;
        const a2 = ((startDeg - 90 + dir * (steps * 90 - 14)) * Math.PI) / 180;
        const x1 = cx + rArc * Math.cos(a1), y1 = cy + rArc * Math.sin(a1);
        const x2 = cx + rArc * Math.cos(a2), y2 = cy + rArc * Math.sin(a2);
        const largeArc = steps * 90 > 180 ? 1 : 0;
        const sweep = dir === 1 ? 1 : 0;
        // 90° indicator when steps is 1 or 3
        let sqBox = '';
        if (steps === 1 || steps === 3) {
          const midA = steps === 1 ? startDeg + dir * 45 : startDeg - dir * 45;
          const mRad = ((midA - 90) * Math.PI) / 180;
          const lx = cx + 18 * Math.cos(mRad), ly = cy + 18 * Math.sin(mRad);
          sqBox = `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="10.5" font-weight="700">90&deg;</text>`;
        }
        const makeSvg = (showNew) => `<svg viewBox="0 0 220 184" width="212" height="178" aria-label="Flag rotation diagram">
          <defs><marker id="q38-arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          ${drawFlag(startDeg, 'A')}
          ${drawFlag(endDeg, 'B')}
          ${showNew ? drawFlag(newDeg, 'NEW', '#1d4ed8') : ''}
          <path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${rArc} ${rArc} 0 ${largeArc} ${sweep} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.35" marker-end="url(#q38-arr)"/>
          ${sqBox}
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="#111"/>
        </svg>`;
        const fracMap = { 1: ['1/4', 0.25], 2: ['1/2', 0.5], 3: ['3/4', 0.75] };
        const [fStr, fDec] = fracMap[steps];
        const degAns = steps * 90;
        const dirName = {
          0: 'pointing UP (12 o\'clock)',
          45: 'pointing UP-RIGHT (North-East)',
          90: 'pointing RIGHT (3 o\'clock)',
          135: 'pointing DOWN-RIGHT (South-East)',
          180: 'pointing DOWN (6 o\'clock)',
          225: 'pointing DOWN-LEFT (South-West)',
          270: 'pointing LEFT (9 o\'clock)',
          315: 'pointing UP-LEFT (North-West)',
        }[newDeg];
        return {
          promptHtml: `<p class="q-text">The flag below was moved from Position A to Position B in the direction of the arrow.</p>`,
          diagramHtml: `${makeSvg(false)}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What FRACTION of a complete turn was made? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Through how many degrees was the flag turned? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) The flag is moved ${extraDeg === 180 ? '180&deg;' : `${extraDeg}&deg; clockwise`} from Position B, draw its NEW position on the diagram above. <span class="marks">(1 mark)</span></p>`,
          answer: { a: { str: fStr, dec: fDec }, b: degAns, c: null },
          solutionHtml: `<b>(a) ${fStr}</b> — The arrow sweeps ${steps} right angles out of 4 = <b>${fStr}</b> of a complete turn.<br>
            <b>(b) ${degAns}&deg;</b> — ${steps} &times; 90&deg; = <b>${degAns}&deg;</b>.<br>
            <b>(c) New position (blue):</b> Turning ${extraDeg}&deg; from Position B moves the flag to <b>${dirName}</b>:<br>${makeSvg(true)}`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Number of faces:', unit: 'faces' },
        { key: 'b', label: '(b) Net drawing (self-check):' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ['cube', 'paper toy', 'a square', 6],
        ['cuboid', 'gift box', 'a rectangle', 6],
        ['sqpyr', 'paper tent', 'a square', 5],
        ['triprism', 'chocolate box', 'a rectangle', 5],
        ['tripyr', 'paper ornament', 'a triangle', 4],
        ['cube', 'cardboard block', 'a square', 6],
        ['cuboid', 'cereal box', 'a rectangle', 6],
        ['sqpyr', 'paper pyramid', 'a square', 5],
        ['triprism', 'wooden wedge', 'a rectangle', 5],
        ['tripyr', 'craft lantern', 'a triangle', 4],
        ['pentprism', 'storage box', 'a pentagon', 7],
        ['hexprism', 'pencil holder', 'a hexagon', 8],
        ['cube', 'dice model', 'a square', 6],
        ['cuboid', 'shoe box', 'a rectangle', 6],
        ['sqpyr', 'gift box', 'a square', 5],
        ['triprism', 'roof model', 'a rectangle', 5],
        ['cube', 'jewelry box', 'a square', 6, '4 cm'],
        ['cuboid', 'tissue box', 'a rectangle', 6, '8 cm × 5 cm'],
        ['sqpyr', 'souvenir model', 'a square', 5, '6 cm'],
        ['triprism', 'camping tent', 'a rectangle', 5, '10 cm'],
        ['tripyr', 'juice carton', 'a triangle', 4, '5 cm'],
        ['pentprism', 'trophy box', 'a pentagon', 7, '6 cm'],
        ['hexprism', 'crayon box', 'a hexagon', 8, '5 cm'],
        ['pentpyr', 'tent canopy', 'a pentagon', 6, '6 cm'],
        ['hexpyr', 'gazebo roof', 'a hexagon', 7, '5 cm'],
        ['rectpyr', 'skylight frame', 'a rectangle', 5, '8 cm × 5 cm'],
        ['octprism', 'cookie tin', 'an octagon', 10, '4 cm'],
        ['trapprism', 'gold bar model', 'a trapezium', 6, '12 cm'],
        ['sqprism', 'milk carton', 'a square', 6, '5 cm × 12 cm'],
        ['cube', 'storage cube', 'a square', 6, '5 cm'],
        ['cuboid', 'biscuit tin', 'a rectangle', 6, '10 cm × 4 cm'],
        ['sqpyr', 'desk paperweight', 'a square', 5, '8 cm'],
        ['triprism', 'cheese wedge', 'a rectangle', 5, '12 cm'],
        ['tripyr', 'tea bag pyramid', 'a triangle', 4, '6 cm'],
        ['pentprism', 'chalk container', 'a pentagon', 7, '8 cm'],
        ['hexprism', 'honeycomb box', 'a hexagon', 8, '7 cm'],
        ['pentpyr', 'decorative finial', 'a pentagon', 6, '8 cm'],
        ['hexpyr', 'steeple model', 'a hexagon', 7, '7 cm'],
        ['rectpyr', 'packaging box', 'a rectangle', 5, '10 cm × 6 cm'],
        ['octprism', 'hat box', 'an octagon', 10, '6 cm'],
        ['trapprism', 'plant trough', 'a trapezium', 6, '15 cm'],
        ['sqprism', 'tower block', 'a square', 6, '6 cm × 14 cm'],
        ['cube', 'rubik model', 'a square', 6, '6 cm'],
        ['cuboid', 'book box', 'a rectangle', 6, '12 cm × 6 cm'],
        ['sqpyr', 'lamp shade', 'a square', 5, '10 cm'],
        ['triprism', 'door stop', 'a rectangle', 5, '14 cm'],
        ['tripyr', 'kite frame', 'a triangle', 4, '8 cm'],
        ['pentprism', 'gift tube', 'a pentagon', 7, '10 cm'],
        ['hexprism', 'candle box', 'a hexagon', 8, '9 cm'],
        ['pentpyr', 'paper lantern', 'a pentagon', 6, '10 cm'],
        ['hexpyr', 'gem display', 'a hexagon', 7, '9 cm'],
        ['rectpyr', 'roof cap', 'a rectangle', 5, '9 cm × 4 cm'],
        ['octprism', 'music box', 'an octagon', 10, '8 cm'],
        ['trapprism', 'roof beam', 'a trapezium', 6, '10 cm'],
        ['sqprism', 'candle box', 'a square', 6, '4 cm × 10 cm'],
        ['cube', 'wooden die', 'a square', 6, '7 cm'],
        ['cuboid', 'delivery carton', 'a rectangle', 6, '9 cm × 5 cm'],
        ['sqpyr', 'garden cap', 'a square', 5, '7 cm'],
        ['triprism', 'display stand', 'a rectangle', 5, '9 cm'],
        ['tripyr', 'paper weight', 'a triangle', 4, '7 cm'],
        ['pentprism', 'craft lantern', 'a pentagon', 7, '7 cm'],
      ],
      render([solid, objName, baseDesc, faces, dimLabel]) {
        const names = {
          cube: 'cube', cuboid: 'cuboid', sqpyr: 'square-based pyramid',
          triprism: 'triangular prism', tripyr: 'triangular-based pyramid',
          pentprism: 'pentagonal prism', hexprism: 'hexagonal prism',
          pentpyr: 'pentagonal-based pyramid', hexpyr: 'hexagonal-based pyramid',
          rectpyr: 'rectangular-based pyramid', octprism: 'octagonal prism',
          trapprism: 'trapezoidal prism', sqprism: 'square-based prism',
        };
        let solidSvg = '', netSvg = '';
        if (solid === 'cube') {
          solidSvg = `<svg viewBox="0 0 160 140" width="150" height="132"><rect x="26" y="42" width="76" height="76" fill="none" stroke="#111" stroke-width="1.5"/><line x1="26" y1="42" x2="54" y2="18" stroke="#111" stroke-width="1.5"/><line x1="102" y1="42" x2="130" y2="18" stroke="#111" stroke-width="1.5"/><line x1="102" y1="118" x2="130" y2="94" stroke="#111" stroke-width="1.5"/><line x1="54" y1="18" x2="130" y2="18" stroke="#111" stroke-width="1.5"/><line x1="130" y1="18" x2="130" y2="94" stroke="#111" stroke-width="1.5"/><line x1="54" y1="18" x2="54" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="118" x2="54" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="54" y1="94" x2="130" y2="94" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 120" width="144" height="108"><rect x="46" y="10" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="18" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="46" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="74" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="102" y="38" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="46" y="66" width="28" height="28" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'cuboid') {
          solidSvg = `<svg viewBox="0 0 190 130" width="178" height="122"><rect x="20" y="44" width="110" height="62" fill="none" stroke="#111" stroke-width="1.5"/><line x1="20" y1="44" x2="54" y2="20" stroke="#111" stroke-width="1.5"/><line x1="130" y1="44" x2="164" y2="20" stroke="#111" stroke-width="1.5"/><line x1="130" y1="106" x2="164" y2="82" stroke="#111" stroke-width="1.5"/><line x1="54" y1="20" x2="164" y2="20" stroke="#111" stroke-width="1.5"/><line x1="164" y1="20" x2="164" y2="82" stroke="#111" stroke-width="1.5"/><line x1="54" y1="20" x2="54" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="20" y1="106" x2="54" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="54" y1="82" x2="164" y2="82" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 180 116" width="164" height="106"><rect x="52" y="10" width="38" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="14" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="52" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="90" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="128" y="34" width="38" height="36" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="52" y="70" width="38" height="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'sqprism') {
          solidSvg = `<svg viewBox="0 0 150 148" width="142" height="140"><rect x="34" y="34" width="54" height="96" fill="none" stroke="#111" stroke-width="1.5"/><line x1="34" y1="34" x2="60" y2="14" stroke="#111" stroke-width="1.5"/><line x1="88" y1="34" x2="114" y2="14" stroke="#111" stroke-width="1.5"/><line x1="88" y1="130" x2="114" y2="110" stroke="#111" stroke-width="1.5"/><line x1="60" y1="14" x2="114" y2="14" stroke="#111" stroke-width="1.5"/><line x1="114" y1="14" x2="114" y2="110" stroke="#111" stroke-width="1.5"/><line x1="60" y1="14" x2="60" y2="110" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="34" y1="130" x2="60" y2="110" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="60" y1="110" x2="114" y2="110" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 170 124" width="156" height="114"><rect x="54" y="8" width="26" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="28" y="34" width="26" height="54" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="54" y="34" width="26" height="54" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="80" y="34" width="26" height="54" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="106" y="34" width="26" height="54" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="54" y="88" width="26" height="26" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'sqpyr') {
          solidSvg = `<svg viewBox="0 0 160 140" width="150" height="132"><polygon points="80,14 26,108 66,126 138,120" fill="none" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="66" y2="126" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="100" y2="100" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="108" x2="100" y2="100" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="100" y1="100" x2="138" y2="120" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 140 140" width="128" height="128"><rect x="50" y="50" width="40" height="40" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,50 90,50 70,12" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="90,50 90,90 128,70" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,90 90,90 70,128" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="50,50 50,90 12,70" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'rectpyr') {
          solidSvg = `<svg viewBox="0 0 185 138" width="174" height="130"><polygon points="92,14 22,108 58,126 164,122" fill="none" stroke="#111" stroke-width="1.5"/><line x1="92" y1="14" x2="58" y2="126" stroke="#111" stroke-width="1.5"/><line x1="92" y1="14" x2="128" y2="98" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="22" y1="108" x2="128" y2="98" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="128" y1="98" x2="164" y2="122" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 132" width="146" height="120"><rect x="52" y="48" width="56" height="34" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="52,48 108,48 80,10" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="108,48 108,82 146,65" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="52,82 108,82 80,120" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="52,48 52,82 14,65" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'triprism') {
          solidSvg = `<svg viewBox="0 0 185 128" width="174" height="120"><polygon points="24,104 68,36 100,104" fill="none" stroke="#111" stroke-width="1.5"/><line x1="68" y1="36" x2="140" y2="20" stroke="#111" stroke-width="1.5"/><line x1="100" y1="104" x2="170" y2="86" stroke="#111" stroke-width="1.5"/><line x1="140" y1="20" x2="170" y2="86" stroke="#111" stroke-width="1.5"/><line x1="24" y1="104" x2="98" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="98" y1="86" x2="170" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="140" y1="20" x2="98" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 120" width="146" height="110"><rect x="30" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="62" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><rect x="94" y="34" width="32" height="52" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="62,34 94,34 78,8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="62,86 94,86 78,112" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'tripyr') {
          solidSvg = `<svg viewBox="0 0 160 136" width="150" height="128"><polygon points="80,14 26,112 134,112" fill="none" stroke="#111" stroke-width="1.5"/><line x1="80" y1="14" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="26" y1="112" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="134" y1="112" x2="92" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 140 122" width="130" height="112"><polygon points="70,12 18,104 122,104" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/><polygon points="44,58 96,58 70,104" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.4"/></svg>`;
        } else if (solid === 'pentprism') {
          solidSvg = `<svg viewBox="0 0 170 138" width="160" height="130"><polygon points="85,14 134,36 116,62 54,62 36,36" fill="none" stroke="#111" stroke-width="1.5"/><line x1="36" y1="36" x2="36" y2="96" stroke="#111" stroke-width="1.5"/><line x1="54" y1="62" x2="54" y2="122" stroke="#111" stroke-width="1.5"/><line x1="116" y1="62" x2="116" y2="122" stroke="#111" stroke-width="1.5"/><line x1="134" y1="36" x2="134" y2="96" stroke="#111" stroke-width="1.5"/><polyline points="36,96 54,122 116,122 134,96" fill="none" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="85" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><polyline points="36,96 85,74 134,96" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 190 120" width="176" height="110">${[0,1,2,3,4].map((i) => `<rect x="${20 + i * 28}" y="38" width="28" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`).join('')}<polygon points="76,38 104,38 112,20 90,8 68,20" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="76,82 104,82 112,100 90,112 68,100" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        } else if (solid === 'pentpyr') {
          solidSvg = `<svg viewBox="0 0 170 142" width="160" height="134"><polyline points="26,106 54,126 116,126 144,106" fill="none" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="26" y2="106" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="54" y2="126" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="116" y2="126" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="144" y2="106" stroke="#111" stroke-width="1.5"/><line x1="85" y1="14" x2="85" y2="88" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><polyline points="26,106 85,88 144,106" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 150 146" width="138" height="134"><polygon points="75,46 98,63 89,90 61,90 52,63" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="75,46 98,63 114,34" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="98,63 89,90 128,88" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="89,90 61,90 75,130" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="61,90 52,63 22,88" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="52,63 75,46 36,34" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        } else if (solid === 'hexpyr') {
          solidSvg = `<svg viewBox="0 0 176 142" width="166" height="134"><polyline points="24,106 54,126 122,126 152,106" fill="none" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="24" y2="106" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="54" y2="126" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="122" y2="126" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="152" y2="106" stroke="#111" stroke-width="1.5"/><line x1="88" y1="14" x2="56" y2="90" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="88" y1="14" x2="120" y2="90" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><polyline points="24,106 56,90 120,90 152,106" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 160 148" width="146" height="136"><polygon points="65,52 95,52 110,74 95,96 65,96 50,74" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="65,52 95,52 80,18" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="95,52 110,74 138,48" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="110,74 95,96 138,100" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="95,96 65,96 80,130" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="65,96 50,74 22,100" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="50,74 65,52 22,48" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        } else if (solid === 'octprism') {
          solidSvg = `<svg viewBox="0 0 176 138" width="166" height="130"><polygon points="64,14 112,14 138,30 138,52 112,68 64,68 38,52 38,30" fill="none" stroke="#111" stroke-width="1.5"/><line x1="38" y1="52" x2="38" y2="106" stroke="#111" stroke-width="1.5"/><line x1="64" y1="68" x2="64" y2="122" stroke="#111" stroke-width="1.5"/><line x1="112" y1="68" x2="112" y2="122" stroke="#111" stroke-width="1.5"/><line x1="138" y1="52" x2="138" y2="106" stroke="#111" stroke-width="1.5"/><polyline points="38,106 64,122 112,122 138,106" fill="none" stroke="#111" stroke-width="1.5"/><polyline points="38,106 38,84 64,74 112,74 138,84 138,106" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 212 122" width="198" height="112">${[0,1,2,3,4,5,6,7].map((i) => `<rect x="${12 + i * 23}" y="40" width="23" height="42" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.2"/>`).join('')}<polygon points="81,40 104,40 116,28 116,18 104,6 81,6 69,18 69,28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/><polygon points="81,82 104,82 116,94 116,104 104,116 81,116 69,104 69,94" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.2"/></svg>`;
        } else if (solid === 'trapprism') {
          solidSvg = `<svg viewBox="0 0 194 128" width="182" height="120"><polygon points="20,104 42,50 86,50 108,104" fill="none" stroke="#111" stroke-width="1.5"/><line x1="42" y1="50" x2="108" y2="24" stroke="#111" stroke-width="1.5"/><line x1="86" y1="50" x2="152" y2="24" stroke="#111" stroke-width="1.5"/><line x1="108" y1="104" x2="174" y2="78" stroke="#111" stroke-width="1.5"/><line x1="108" y1="24" x2="152" y2="24" stroke="#111" stroke-width="1.5"/><line x1="152" y1="24" x2="174" y2="78" stroke="#111" stroke-width="1.5"/><line x1="20" y1="104" x2="86" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="86" y1="78" x2="174" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/><line x1="108" y1="24" x2="86" y2="78" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 190 120" width="176" height="110"><rect x="16" y="38" width="32" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><rect x="48" y="38" width="44" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><rect x="92" y="38" width="32" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><rect x="124" y="38" width="24" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="48,38 92,38 82,12 58,12" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="48,82 92,82 82,108 58,108" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        } else {
          solidSvg = `<svg viewBox="0 0 170 138" width="160" height="130"><polygon points="56,16 114,16 138,40 114,64 56,64 32,40" fill="none" stroke="#111" stroke-width="1.5"/><line x1="32" y1="40" x2="32" y2="98" stroke="#111" stroke-width="1.5"/><line x1="56" y1="64" x2="56" y2="122" stroke="#111" stroke-width="1.5"/><line x1="114" y1="64" x2="114" y2="122" stroke="#111" stroke-width="1.5"/><line x1="138" y1="40" x2="138" y2="98" stroke="#111" stroke-width="1.5"/><polyline points="32,98 56,122 114,122 138,98" fill="none" stroke="#111" stroke-width="1.5"/><polyline points="32,98 56,74 114,74 138,98" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/></svg>`;
          netSvg = `<svg viewBox="0 0 210 120" width="196" height="110">${[0,1,2,3,4,5].map((i) => `<rect x="${18 + i * 26}" y="38" width="26" height="44" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>`).join('')}<polygon points="70,38 96,38 106,24 96,10 70,10 60,24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/><polygon points="70,82 96,82 106,96 96,110 70,110 60,96" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/></svg>`;
        }
        const dimHtml = dimLabel ? `<div style="font-size:12.5px;font-weight:700;margin-top:2px;">Base / edge size: ${dimLabel}</div>` : '';
        return {
          promptHtml: `<p class="q-text">The diagram below shows a ${objName} in the shape of a ${names[solid]}. The base is ${baseDesc}.</p>`,
          diagramHtml: `${solidSvg}${dimHtml}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) How many faces does the ${objName} have? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) Draw the net of the ${objName}. <span class="marks">(2 marks)</span></p>`,
          answer: { a: faces, b: null },
          solutionHtml: `<b>(a) ${faces} faces</b> — A ${names[solid]} has <b>${faces}</b> faces.<br>
            <b>(b) Example valid net:</b><br>${netSvg}`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [188, 189],
      variants: [
        ['Pat', [77, 74, 81, 78], 80],
        ['Asha', [82, 76, 85, 79], 82],
        ['Kyle', [68, 74, 72, 76], 75],
        ['Nadia', [88, 84, 79, 85], 86],
        ['Devon', [71, 69, 75, 73], 74],
        ['Maya', [90, 82, 86, 84], 87],
        ['Ryan', [65, 70, 74, 68], 72],
        ['Zara', [79, 83, 81, 77], 81],
        ['Liam', [84, 78, 80, 82], 83],
        ['Priya', [92, 86, 88, 90], 90],
        ['Andre', [72, 76, 68, 74], 75],
        ['Sonia', [85, 81, 79, 83], 84],
        ['Joel', [66, 72, 70, 74], 73],
        ['Tasha', [80, 84, 76, 82], 82],
        ['Omar', [75, 79, 83, 77], 80],
        ['Jade', [87, 85, 89, 83], 88],
        ['Shania', [66, 73, 65, 72], 70],
        ['Darius', [68, 72, 69, 69], 71],
        ['Anjali', [70, 71, 73, 71], 72],
        ['Shaquille', [72, 76, 70, 73], 73],
        ['Savitri', [74, 75, 74, 75], 74],
        ['Jaden', [71, 74, 71, 77], 75],
        ['Brianna', [73, 79, 75, 74], 76],
        ['Stefan', [75, 78, 72, 76], 77],
        ['Hannah', [77, 77, 76, 78], 78],
        ['Akash', [79, 82, 80, 80], 79],
        ['Gabrielle', [76, 81, 77, 82], 80],
        ['Brandon', [78, 80, 81, 79], 81],
        ['Simone', [80, 85, 78, 81], 82],
        ['Josiah', [82, 84, 82, 83], 83],
        ['Keisha', [84, 83, 79, 85], 84],
        ['Elijah', [81, 88, 83, 87], 85],
        ['Avril', [83, 87, 87, 84], 86],
        ['Trevor', [85, 86, 84, 86], 87],
        ['Renee', [87, 91, 88, 88], 88],
        ['Curtis', [89, 90, 85, 90], 89],
        ['Amara', [86, 89, 89, 92], 90],
        ['Jabari', [67, 73, 65, 68], 70],
        ['Imani', [69, 72, 69, 70], 71],
        ['Saeed', [71, 71, 73, 72], 72],
        ['Serena', [73, 76, 70, 74], 73],
        ['Arjun', [70, 75, 74, 76], 74],
        ['Naomi', [72, 74, 71, 73], 75],
        ['Nikhil', [74, 79, 75, 75], 76],
        ['Esther', [76, 78, 72, 77], 77],
        ['Lucas', [78, 77, 76, 79], 78],
        ['Leah', [75, 82, 80, 81], 79],
        ['Gideon', [77, 81, 77, 78], 80],
        ['Shalini', [79, 80, 81, 80], 81],
        ['Keston', [81, 85, 78, 82], 82],
        ['Varsha', [83, 84, 82, 84], 83],
        ['Rondell', [80, 83, 79, 86], 84],
        ['Nisha', [82, 88, 83, 83], 85],
        ['Kadeem', [84, 87, 87, 85], 86],
        ['Pooja', [86, 86, 84, 87], 87],
        ['Dinesh', [88, 91, 88, 89], 88],
        ['Tanya', [85, 90, 85, 91], 89],
        ['Suresh', [87, 89, 89, 88], 90],
        ['Kendra', [68, 73, 65, 69], 70],
        ['Ramesh', [70, 72, 69, 71], 71],
        ['Rochelle', [72, 71, 73, 73], 72],
      ],
      render([name, [s1, s2, s3, s4], avg]) {
        const total = avg * 5;
        const known = s1 + s2 + s3 + s4;
        const ans = total - known;
        return {
          promptHtml: `<p class="q-text">The table below shows ${name}'s scores on four of ${name}'s class tests.</p>
            <table class="exam-table" style="width:240px;margin:8px 0 8px 36px;">
              <tr><th>Subject</th><th>Scores</th></tr>
              <tr><td style="text-align:left;padding-left:12px;">Social Studies</td><td>${s1}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Art</td><td>${s2}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Science</td><td>${s3}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Maths</td><td>${s4}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">English</td><td><span style="display:inline-block;width:44px;height:18px;border:1.3px solid #111;vertical-align:middle;"></span></td></tr>
            </table>
            <p class="q-text">${name}'s average score on all five tests is ${avg}. How much did ${name} score in English?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Total for 5 tests = 5 &times; ${avg} = ${total}. Sum of 4 tests = ${s1} + ${s2} + ${s3} + ${s4} = ${known}. English score = ${total} &minus; ${known} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION 3 (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Distance:', unit: 'm' },
        { key: 'b', label: '(b) Total palm trees:', unit: 'palm trees' },
      ],
      syllabusObj: [31, 143],
      variants: [
        [20, 10, 'tenth', 10, 100, 60],
        [25, 9, 'ninth', 10, 120, 80],
        [15, 12, 'twelfth', 5, 80, 50],
        [30, 8, 'eighth', 10, 90, 50],
        [18, 11, 'eleventh', 12, 120, 60],
        [24, 10, 'tenth', 8, 80, 48],
        [16, 9, 'ninth', 10, 110, 70],
        [20, 13, 'thirteenth', 15, 150, 90],
        [22, 11, 'eleventh', 10, 140, 60],
        [35, 7, 'seventh', 5, 75, 45],
        [12, 15, 'fifteenth', 8, 96, 64],
        [25, 12, 'twelfth', 10, 130, 70],
        [15, 14, 'fourteenth', 12, 108, 72],
        [20, 16, 'sixteenth', 10, 150, 80],
        [30, 11, 'eleventh', 5, 90, 60],
        [18, 10, 'tenth', 10, 110, 50],
        [12, 8, 'eighth', 6, 42, 24],
        [14, 11, 'eleventh', 10, 80, 50],
        [15, 14, 'fourteenth', 15, 135, 90],
        [16, 17, 'seventeenth', 6, 60, 42],
        [18, 20, 'twentieth', 10, 110, 80],
        [20, 8, 'eighth', 15, 180, 60],
        [22, 11, 'eleventh', 6, 78, 30],
        [24, 14, 'fourteenth', 10, 140, 60],
        [25, 17, 'seventeenth', 15, 225, 105],
        [30, 8, 'eighth', 10, 80, 40],
        [32, 11, 'eleventh', 15, 135, 75],
        [35, 14, 'fourteenth', 6, 60, 36],
        [40, 17, 'seventeenth', 10, 110, 70],
        [12, 20, 'twentieth', 15, 180, 120],
        [14, 8, 'eighth', 6, 78, 24],
        [15, 11, 'eleventh', 10, 140, 50],
        [16, 14, 'fourteenth', 15, 225, 90],
        [22, 8, 'eighth', 15, 135, 60],
        [24, 11, 'eleventh', 6, 60, 30],
        [25, 14, 'fourteenth', 10, 110, 60],
        [28, 17, 'seventeenth', 15, 180, 105],
        [30, 20, 'twentieth', 6, 78, 48],
        [32, 8, 'eighth', 10, 140, 40],
        [35, 11, 'eleventh', 15, 225, 75],
        [40, 14, 'fourteenth', 6, 42, 36],
        [12, 17, 'seventeenth', 10, 80, 70],
        [14, 20, 'twentieth', 15, 135, 120],
        [15, 8, 'eighth', 6, 60, 24],
        [16, 11, 'eleventh', 10, 110, 50],
        [18, 14, 'fourteenth', 15, 180, 90],
        [20, 17, 'seventeenth', 6, 78, 42],
        [22, 20, 'twentieth', 10, 140, 80],
        [24, 8, 'eighth', 15, 225, 60],
        [25, 11, 'eleventh', 6, 42, 30],
        [28, 14, 'fourteenth', 10, 80, 60],
        [30, 17, 'seventeenth', 15, 135, 105],
        [32, 20, 'twentieth', 6, 60, 48],
        [35, 8, 'eighth', 10, 110, 40],
        [40, 11, 'eleventh', 15, 180, 75],
        [12, 14, 'fourteenth', 6, 78, 36],
        [14, 17, 'seventeenth', 10, 140, 70],
        [15, 20, 'twentieth', 15, 225, 120],
        [16, 8, 'eighth', 6, 42, 24],
        [18, 11, 'eleventh', 10, 80, 50],
        [20, 14, 'fourteenth', 15, 135, 90],
      ],
      render([lightGap, nLights, ordWord, treeGap, parkL, parkW]) {
        const distA = (nLights - 1) * lightGap;
        const pathLen = 2 * parkL + parkW;
        const treesB = pathLen / treeGap + 1;
        const svg = `<svg viewBox="0 0 290 124" width="280" height="120" aria-label="Open 3-sided path around rectangular park">
          <polyline points="56,34 226,34 226,94 56,94" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="56" cy="34" r="5" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="56" cy="94" r="5" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="48" y="14" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">First</text>
          <text x="48" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">hole</text>
          <text x="48" y="110" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">Last</text>
          <text x="48" y="122" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">hole</text>
          <text x="144" y="26" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkL} m</text>
          <text x="236" y="68" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkW} m</text>
          <text x="144" y="111" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${parkL} m</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">(a) Street lights along a straight road are ${lightGap} m apart. What is the distance between the first street light and the ${ordWord} street light? <span class="marks">(2 marks)</span></p>
            <p class="q-text">(b) A gardener decides to plant palm trees ${treeGap} m apart around a rectangular park. The park is ${parkL} m long and ${parkW} m wide. The diagram below shows where he digs the first and last holes for the first and last palm trees.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="text-align:left;margin-top:4px;">How many palm trees does he plant ALTOGETHER? <span class="marks">(3 marks)</span></p>`,
          answer: { a: distA, b: treesB },
          solutionHtml: `<b>(a) ${distA} m</b> — Between the 1st and ${ordWord} light there are ${nLights} &minus; 1 = ${nLights - 1} spaces. Distance = ${nLights - 1} &times; ${lightGap} m = <b>${distA} m</b>.<br>
            <b>(b) ${treesB} palm trees</b> — Total path along the 3 sides = ${parkL} + ${parkW} + ${parkL} = ${pathLen} m. Spaces = ${pathLen} &divide; ${treeGap} = ${pathLen / treeGap}. Since it is an open path with a tree at both ends, total trees = ${pathLen / treeGap} + 1 = <b>${treesB}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total score:', unit: 'points' },
        { key: 'b_blue_n', label: '(b) Blue — Number of times:' },
        { key: 'b_blue_s', label: '(b) Blue — Score:' },
        { key: 'b_green_n', label: '(b) Green — Number of times:' },
        { key: 'b_green_s', label: '(b) Green — Score:' },
      ],
      syllabusObj: [31, 43],
      variants: [
        // [pB, pG, pR, nameA, gA, rA, nameB, redN, totalB, ansBlueN, ansGreenN]
        // Every variant has a UNIQUE positive integer solution (b >= 1, g >= 1) to b*pB + g*pG = totalB - redN*pR!
        [10, 20, 30, 'Tommy', 2, 1, 'Harry', 2, 100, 2, 1],
        [10, 20, 30, 'Devon', 3, 1, 'Kyle', 3, 120, 1, 1],
        [5, 10, 20, 'Mark', 2, 2, 'Paul', 3, 80, 2, 1],
        [5, 15, 25, 'Sam', 2, 1, 'Liam', 2, 75, 2, 1],
        [5, 15, 25, 'Ryan', 3, 1, 'Joel', 3, 105, 3, 1],
        [10, 25, 40, 'Omar', 2, 1, 'Carl', 2, 125, 2, 1],
        [10, 25, 40, 'Luke', 1, 2, 'Noah', 2, 135, 3, 1],
        [10, 30, 50, 'Ben', 2, 1, 'Owen', 2, 150, 2, 1],
        [10, 30, 50, 'Adam', 1, 2, 'Sean', 1, 110, 3, 1],
        [4, 8, 15, 'Ravi', 3, 2, 'Andre', 4, 76, 2, 1],
        [6, 12, 20, 'Caleb', 2, 2, 'Troy', 3, 84, 2, 1],
        [8, 16, 25, 'Ken', 2, 1, 'Rob', 2, 82, 2, 1],
        [10, 20, 40, 'John', 3, 1, 'Jeff', 2, 110, 1, 1],
        [15, 30, 50, 'Max', 2, 1, 'Leo', 2, 160, 2, 1],
        [5, 15, 30, 'Ian', 2, 2, 'Neil', 2, 80, 1, 1],
        [10, 25, 35, 'Eric', 2, 2, 'Alan', 2, 140, 2, 2],
        [10, 20, 30, 'Kevon', 1, 2, 'Shania', 1, 60, 1, 1],
        [5, 10, 20, 'Darius', 2, 3, 'Kavita', 2, 60, 2, 1],
        [5, 15, 25, 'Rohan', 3, 1, 'Anjali', 3, 105, 3, 1],
        [10, 25, 40, 'Shaquille', 4, 2, 'Meera', 4, 220, 1, 2],
        [8, 16, 25, 'Stefan', 4, 3, 'Chloe', 4, 124, 1, 1],
        [10, 20, 40, 'Vishal', 1, 1, 'Hannah', 1, 80, 2, 1],
        [10, 25, 35, 'Brandon', 4, 1, 'Danielle', 4, 210, 2, 2],
        [4, 10, 18, 'Isaiah', 1, 2, 'Simone', 1, 44, 4, 1],
        [6, 15, 25, 'Josiah', 2, 3, 'Monique', 2, 98, 3, 2],
        [8, 20, 35, 'Micah', 3, 1, 'Keisha', 3, 133, 1, 1],
        [12, 24, 40, 'Elijah', 4, 2, 'Tricia', 4, 208, 2, 1],
        [10, 35, 50, 'Gavin', 1, 3, 'Avril', 1, 115, 3, 1],
        [10, 20, 30, 'Keon', 1, 1, 'Amara', 1, 60, 1, 1],
        [5, 10, 20, 'Jabari', 2, 2, 'Zuri', 2, 60, 2, 1],
        [5, 15, 25, 'Kofi', 3, 3, 'Imani', 3, 105, 3, 1],
        [10, 25, 40, 'Saeed', 4, 1, 'Nyla', 4, 220, 1, 2],
        [8, 16, 25, 'Nikhil', 4, 2, 'Miriam', 4, 124, 1, 1],
        [10, 20, 40, 'Ethan', 1, 3, 'Esther', 1, 80, 2, 1],
        [10, 25, 35, 'Gideon', 4, 3, 'Rebecca', 4, 210, 2, 2],
        [4, 10, 18, 'Xavier', 1, 1, 'Shalini', 1, 44, 4, 1],
        [6, 15, 25, 'Keston', 2, 2, 'Devi', 2, 98, 3, 2],
        [8, 20, 35, 'Akeem', 3, 3, 'Varsha', 3, 133, 1, 1],
        [12, 24, 40, 'Rondell', 4, 1, 'Deepa', 4, 208, 2, 1],
        [10, 35, 50, 'Stefon', 1, 2, 'Nisha', 1, 115, 3, 1],
        [10, 20, 30, 'Rajesh', 1, 3, 'Tanya', 1, 60, 1, 1],
        [5, 10, 20, 'Suresh', 2, 1, 'Alana', 2, 60, 2, 1],
        [5, 15, 25, 'Anil', 3, 2, 'Kendra', 3, 105, 3, 1],
        [10, 25, 40, 'Ramesh', 4, 3, 'Alicia', 4, 220, 1, 2],
        [8, 16, 25, 'Wayne', 4, 1, 'Vanessa', 4, 124, 1, 1],
        [10, 20, 40, 'Kevon', 1, 2, 'Shania', 1, 80, 2, 1],
        [10, 25, 35, 'Shaquille', 4, 2, 'Meera', 4, 210, 2, 2],
        [4, 10, 18, 'Tariq', 1, 3, 'Savitri', 1, 44, 4, 1],
        [6, 15, 25, 'Jaden', 2, 1, 'Krystal', 2, 98, 3, 2],
        [8, 20, 35, 'Malik', 3, 2, 'Brianna', 3, 133, 1, 1],
        [12, 24, 40, 'Stefan', 4, 3, 'Chloe', 4, 208, 2, 1],
        [10, 35, 50, 'Vishal', 1, 1, 'Hannah', 1, 115, 3, 1],
        [10, 20, 30, 'Isaiah', 1, 2, 'Simone', 1, 60, 1, 1],
        [5, 10, 20, 'Josiah', 2, 3, 'Monique', 2, 60, 2, 1],
        [5, 15, 25, 'Micah', 3, 1, 'Keisha', 3, 105, 3, 1],
        [10, 25, 40, 'Elijah', 4, 2, 'Tricia', 4, 220, 1, 2],
        [8, 16, 25, 'Curtis', 4, 3, 'Celeste', 4, 124, 1, 1],
        [10, 20, 40, 'Keon', 1, 1, 'Amara', 1, 80, 2, 1],
        [10, 25, 35, 'Saeed', 4, 1, 'Nyla', 4, 210, 2, 2],
        [4, 10, 18, 'Imran', 1, 2, 'Serena', 1, 44, 4, 1],
        [6, 15, 25, 'Arjun', 2, 3, 'Camille', 2, 98, 3, 2],
      ],
      render([pB, pG, pR, nameA, gA, rA, nameB, redN, totalB, blueN, greenN]) {
        const ansA = gA * pG + rA * pR;
        const redS = redN * pR;
        const blueS = blueN * pB;
        const greenS = greenN * pG;
        const timesWord = (n) => (n === 1 ? 'once' : n === 2 ? 'twice' : `${n} times`);
        const svg = `<svg viewBox="0 0 320 144" width="308" height="138" aria-label="Dartboard with Blue, Green and Red rings">
          <defs><marker id="q42-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="84" cy="72" r="62" fill="#eff6ff" stroke="#111" stroke-width="1.4"/>
          <circle cx="84" cy="72" r="42" fill="#ecfdf5" stroke="#111" stroke-width="1.4"/>
          <circle cx="84" cy="72" r="21" fill="#fef2f2" stroke="#111" stroke-width="1.4"/>
          <line x1="184" y1="24" x2="108" y2="24" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="28" font-family="Times New Roman, serif" font-size="13" font-weight="700">Blue (${pB} points)</text>
          <line x1="184" y1="54" x2="118" y2="54" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="58" font-family="Times New Roman, serif" font-size="13" font-weight="700">Green (${pG} points)</text>
          <line x1="184" y1="84" x2="96" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#q42-a)"/>
          <text x="190" y="88" font-family="Times New Roman, serif" font-size="13" font-weight="700">Red (${pR} points)</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the number of points awarded for striking the colours on a dartboard.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) ${nameA} threw darts and struck green ${timesWord(gA)} and red ${timesWord(rA)}. What was ${nameA}'s TOTAL score? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) ${nameB} scored ${totalB} points by striking each colour <b>at least once</b>. Complete the score sheet below to show how ${nameB} scored the ${totalB} points. <span class="marks">(3 marks)</span></p>
            <table class="exam-table" style="width:310px;margin:8px 0 6px 24px;">
              <tr><th>Colour</th><th>Number of times</th><th>Score</th></tr>
              <tr><td>Blue</td><td>?</td><td>?</td></tr>
              <tr><td>Green</td><td>?</td><td>?</td></tr>
              <tr><td>Red</td><td>${redN}</td><td>${redS}</td></tr>
              <tr><th colspan="2" style="text-align:left;padding-left:10px;">Total</th><th>${totalB} points</th></tr>
            </table>`,
          answer: { a: ansA, b_blue_n: blueN, b_blue_s: blueS, b_green_n: greenN, b_green_s: greenS },
          solutionHtml: `<b>(a) ${ansA} points</b> — (${gA} &times; ${pG}) + (${rA} &times; ${pR}) = ${gA * pG} + ${rA * pR} = <b>${ansA} points</b>.<br>
            <b>(b)</b> Remaining points after Red = ${totalB} &minus; ${redS} = ${totalB - redS}. With at least 1 Blue (${pB}) and 1 Green (${pG}), the unique combination is: <b>Blue: ${blueN} times (${blueS})</b> and <b>Green: ${greenN} time${greenN === 1 ? '' : 's'} (${greenS})</b>. Check: ${blueS} + ${greenS} + ${redS} = ${totalB}.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Perimeter of hexagon:', unit: 'cm' },
        { key: 'b', label: '(b) Difference in perimeter:', unit: 'cm' },
      ],
      syllabusObj: [108, 142],
      variants: [
        ['Ken', 'Rob', 7], ['Mark', 'Paul', 5], ['Lisa', 'Tara', 6], ['Sam', 'Kyle', 8],
        ['Anna', 'Sara', 9], ['Devon', 'Ryan', 10], ['Nia', 'Zoe', 11], ['Adam', 'Ben', 12],
        ['Jade', 'Maya', 4], ['Owen', 'Noah', 13], ['Ria', 'Kira', 14], ['Luke', 'Sean', 15],
        ['Tina', 'Gina', 3], ['Liam', 'Troy', 16], ['Cora', 'Ella', 18], ['Omar', 'Carl', 20],
        ['Kevon', 'Shania', 21],
        ['Darius', 'Kavita', 22],
        ['Rohan', 'Anjali', 23],
        ['Shaquille', 'Meera', 24],
        ['Tariq', 'Savitri', 25],
        ['Jaden', 'Krystal', 26],
        ['Malik', 'Brianna', 27],
        ['Stefan', 'Chloe', 28],
        ['Vishal', 'Hannah', 29],
        ['Akash', 'Alyssa', 30],
        ['Navin', 'Gabrielle', 31],
        ['Brandon', 'Danielle', 32],
        ['Isaiah', 'Simone', 33],
        ['Josiah', 'Monique', 34],
        ['Micah', 'Keisha', 35],
        ['Elijah', 'Tricia', 36],
        ['Gavin', 'Avril', 37],
        ['Trevor', 'Chantal', 38],
        ['Darren', 'Renee', 39],
        ['Curtis', 'Celeste', 40],
        ['Keon', 'Amara', 41],
        ['Jabari', 'Zuri', 42],
        ['Kofi', 'Imani', 43],
        ['Saeed', 'Nyla', 44],
        ['Imran', 'Serena', 45],
        ['Arjun', 'Camille', 46],
        ['Vikas', 'Naomi', 47],
        ['Nikhil', 'Miriam', 48],
        ['Ethan', 'Esther', 49],
        ['Lucas', 'Rachel', 50],
        ['Dylan', 'Leah', 51],
        ['Gideon', 'Rebecca', 52],
        ['Xavier', 'Shalini', 53],
        ['Keston', 'Devi', 54],
        ['Akeem', 'Varsha', 55],
        ['Rondell', 'Deepa', 56],
        ['Stefon', 'Nisha', 57],
        ['Kadeem', 'Roshni', 58],
        ['Shamir', 'Pooja', 59],
        ['Dinesh', 'Karishma', 60],
        ['Rajesh', 'Tanya', 61],
        ['Suresh', 'Alana', 62],
        ['Anil', 'Kendra', 63],
        ['Ramesh', 'Alicia', 64],
        ['Sunil', 'Rochelle', 65],
      ],
      render([n1, n2, side]) {
        const pHex = 6 * side;
        const pStrip = 8 * side;
        const diff = pStrip - pHex;
        // Hexagon (6 equilateral triangles) + Parallelogram strip (6 alternating equilateral triangles)
        const s = 30, h = s * Math.sqrt(3) / 2;
        const hx = 56, hy = 52;
        const hexVerts = [
          [hx + s, hy], [hx + s / 2, hy - h], [hx - s / 2, hy - h],
          [hx - s, hy], [hx - s / 2, hy + h], [hx + s / 2, hy + h],
        ];
        let hexSvg = `<polygon points="${hexVerts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        for (let i = 0; i < 6; i++) {
          hexSvg += `<line x1="${hx}" y1="${hy}" x2="${hexVerts[i][0].toFixed(1)}" y2="${hexVerts[i][1].toFixed(1)}" stroke="#111" stroke-width="1.2"/>`;
        }
        // Strip of 6 triangles (3 up, 3 down): bottom from x0 to x0 + 3s, top from x0 + s/2 to x0 + 3.5s
        const sx = 148, sy = 70;
        const bPts = [0, 1, 2, 3].map((i) => [sx + i * s, sy]);
        const tPts = [0, 1, 2, 3].map((i) => [sx + s / 2 + i * s, sy - h]);
        let stripSvg = `<polygon points="${bPts[0][0]},${bPts[0][1]} ${bPts[3][0]},${bPts[3][1]} ${tPts[3][0]},${tPts[3][1]} ${tPts[0][0]},${tPts[0][1]}" fill="#fff" stroke="#111" stroke-width="1.4"/>`;
        for (let i = 0; i < 3; i++) {
          stripSvg += `<line x1="${bPts[i + 1][0]}" y1="${bPts[i + 1][1]}" x2="${tPts[i][0]}" y2="${tPts[i][1]}" stroke="#111" stroke-width="1.2"/>`;
          if (i < 2) stripSvg += `<line x1="${bPts[i + 1][0]}" y1="${bPts[i + 1][1]}" x2="${tPts[i + 1][0]}" y2="${tPts[i + 1][1]}" stroke="#111" stroke-width="1.2"/>`;
        }
        const svg = `<svg viewBox="0 0 296 108" width="288" height="105" aria-label="${n1} and ${n2} equilateral triangle shapes">
          ${hexSvg}
          <text x="${hx}" y="${(hy - h - 7).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${side} cm</text>
          <text x="${hx}" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${n1}</text>
          ${stripSvg}
          <text x="${(tPts[3][0] + 6).toFixed(1)}" y="${(sy - h / 2 + 4).toFixed(1)}" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${side} cm</text>
          <text x="${(sx + 1.75 * s).toFixed(1)}" y="98" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${n2}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${n1} and ${n2} each use six <b>equilateral</b> triangles to make the two shapes below. The triangles have sides which are ${side} cm long.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What is the perimeter of ${n1}'s shape? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) How much longer is the perimeter of ${n2}'s shape than ${n1}'s shape? <span class="marks">(3 marks)</span></p>`,
          answer: { a: pHex, b: diff },
          solutionHtml: `<b>(a) ${pHex} cm</b> — ${n1}'s hexagon has 6 outer sides: 6 &times; ${side} cm = <b>${pHex} cm</b>.<br>
            <b>(b) ${diff} cm</b> — ${n2}'s parallelogram has 8 outer sides (3 top + 3 bottom + 2 ends): 8 &times; ${side} = ${pStrip} cm. Difference = ${pStrip} &minus; ${pHex} = <b>${diff} cm</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Discount:', prefix: '$' },
        { key: 'b', label: '(b) Selling price after discount:', prefix: '$' },
        { key: 'c', label: '(c) VAT paid:', prefix: '$' },
        { key: 'd', label: '(d) Final price:', prefix: '$' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['Mr John', 2000, 25, 15],
        ['Mrs Singh', 2400, 25, 15],
        ['Mr Ali', 3000, 20, 15],
        ['Ms Jones', 1600, 25, 15],
        ['Mr Persad', 4000, 15, 15],
        ['Mrs Brown', 2500, 20, 12],
        ['Mr Khan', 3200, 25, 15],
        ['Ms Peters', 1800, 10, 15],
        ['Mr Gomez', 2800, 25, 15],
        ['Mrs Clarke', 3600, 25, 15],
        ['Mr Ram', 2000, 20, 12.5],
        ['Ms Lewis', 4500, 20, 15],
        ['Mr Chin', 1500, 20, 15],
        ['Mrs Scott', 3500, 20, 15],
        ['Mr Thomas', 2200, 10, 15],
        ['Ms Charles', 4800, 25, 15],
        ['Mr Mohammed', 1200, 10, 15],
        ['Mrs Maharaj', 1400, 15, 15],
        ['Mr Seepersad', 1600, 20, 15],
        ['Ms Joseph', 1800, 25, 15],
        ['Mr Williams', 2000, 30, 15],
        ['Ms Phillip', 2600, 25, 12],
        ['Mr Edwards', 2800, 20, 12.5],
        ['Mrs Rampersad', 3000, 25, 12.5],
        ['Mr Garcia', 3200, 10, 10],
        ['Ms Francois', 3400, 15, 10],
        ['Mr Henry', 3600, 20, 10],
        ['Mrs Charles', 3800, 25, 10],
        ['Mr Boodram', 4000, 30, 10],
        ['Ms Alexander', 4200, 10, 15],
        ['Mr Hosein', 4400, 15, 15],
        ['Mrs Baksh', 4600, 20, 15],
        ['Mr Ragbir', 4800, 25, 15],
        ['Ms Daniel', 5000, 30, 15],
        ['Mr Noel', 6000, 25, 12],
        ['Ms Richards', 1200, 15, 10],
        ['Mr Jagdeo', 1400, 20, 10],
        ['Mrs Maraj', 1600, 25, 10],
        ['Mr Sookram', 1800, 30, 10],
        ['Ms Francis', 2000, 10, 15],
        ['Mr Martin', 2200, 15, 15],
        ['Mrs Samuel', 2400, 20, 15],
        ['Mr Lutchman', 2600, 25, 15],
        ['Ms Roberts', 2800, 30, 15],
        ['Mr Gopaul', 3000, 10, 12],
        ['Mr John', 3400, 25, 12],
        ['Ms Taylor', 3600, 20, 12.5],
        ['Mr Moore', 3800, 25, 12.5],
        ['Mrs Davis', 4000, 10, 10],
        ['Mr Clark', 4200, 15, 10],
        ['Ms Walker', 4400, 20, 10],
        ['Mr Young', 4600, 25, 10],
        ['Mrs King', 4800, 30, 10],
        ['Mr Wright', 5000, 10, 15],
        ['Ms Green', 5200, 15, 15],
        ['Mr Baker', 5600, 20, 15],
        ['Mr Mohammed', 6000, 25, 15],
        ['Mrs Maharaj', 1200, 25, 12],
        ['Mr Seepersad', 1400, 20, 12.5],
        ['Ms Joseph', 1600, 25, 12.5],
        ['Mr Williams', 1800, 10, 10],
      ],
      render([buyer, origPrice, discPct, vatPct]) {
        const discount = Number(((origPrice * discPct) / 100).toFixed(2));
        const selling = Number((origPrice - discount).toFixed(2));
        const vat = Number(((selling * vatPct) / 100).toFixed(2));
        const finalP = Number((selling + vat).toFixed(2));
        const svg = `<svg viewBox="0 0 280 124" width="268" height="118" aria-label="Television set with discount tag">
          <rect x="26" y="14" width="136" height="90" rx="10" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/>
          <rect x="36" y="24" width="116" height="66" rx="5" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="94" cy="97" r="3" fill="#111"/>
          <line x1="78" y1="104" x2="72" y2="114" stroke="#111" stroke-width="2"/>
          <line x1="110" y1="104" x2="116" y2="114" stroke="#111" stroke-width="2"/>
          <line x1="60" y1="114" x2="128" y2="114" stroke="#111" stroke-width="2"/>
          <!-- Discount banner -->
          <rect x="176" y="14" width="96" height="44" rx="4" fill="#fef3c7" stroke="#111" stroke-width="1.2"/>
          <text x="224" y="33" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">DISCOUNT</text>
          <text x="224" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${discPct}% OFF</text>
          <!-- Original price -->
          <rect x="176" y="66" width="96" height="40" rx="4" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="224" y="83" text-anchor="middle" font-family="Times New Roman, serif" font-size="12">Original price</text>
          <text x="224" y="100" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">$${origPrice}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${buyer} bought the television set shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) Calculate the discount in dollars. <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) What was the selling price of the television set AFTER the discount was given? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) After the discount was given, ${buyer} paid VAT at ${vatPct}%. How much VAT was paid? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(d) What was the FINAL price of the television set? <span class="marks">(1 mark)</span></p>`,
          answer: { a: discount, b: selling, c: vat, d: finalP },
          solutionHtml: `<b>(a) $${discount.toFixed(2)}</b> — ${discPct}% of $${origPrice} = <b>$${discount.toFixed(2)}</b>.<br>
            <b>(b) $${selling.toFixed(2)}</b> — $${origPrice} &minus; $${discount.toFixed(2)} = <b>$${selling.toFixed(2)}</b>.<br>
            <b>(c) $${vat.toFixed(2)}</b> — ${vatPct}% of $${selling.toFixed(2)} = <b>$${vat.toFixed(2)}</b>.<br>
            <b>(d) $${finalP.toFixed(2)}</b> — $${selling.toFixed(2)} + $${vat.toFixed(2)} = <b>$${finalP.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a)(i) Triangular faces:' },
        { key: 'a2', label: '(a)(ii) Rectangular faces:' },
        { key: 'b', label: '(b) Edges of given length:' },
        { key: 'c', label: '(c) Length of each smaller prism:', unit: 'cm' },
      ],
      syllabusObj: [102, 162],
      variants: [
        [45, 90, 10], [36, 72, 12], [48, 96, 16], [40, 120, 15],
        [60, 150, 25], [42, 84, 14], [54, 108, 12], [32, 80, 10],
        [50, 100, 20], [64, 128, 16], [35, 105, 15], [56, 112, 14],
        [72, 144, 18], [30, 90, 15], [44, 88, 22], [63, 126, 18],
        [66, 330, 55],
        [70, 280, 40],
        [42, 168, 56],
        [32, 96, 24],
        [48, 144, 36],
        [55, 275, 55],
        [88, 352, 44],
        [65, 260, 52],
        [44, 220, 55],
        [24, 72, 24],
        [33, 165, 55],
        [42, 84, 12],
        [80, 320, 32],
        [45, 225, 25],
        [81, 243, 27],
        [36, 108, 36],
        [25, 50, 10],
        [88, 264, 33],
        [70, 210, 21],
        [36, 144, 16],
        [52, 208, 52],
        [48, 240, 40],
        [49, 196, 28],
        [91, 273, 39],
        [24, 120, 30],
        [50, 250, 50],
        [70, 280, 56],
        [80, 320, 40],
        [84, 168, 24],
        [88, 176, 22],
        [54, 216, 24],
        [27, 135, 45],
        [36, 144, 24],
        [56, 168, 21],
        [84, 168, 28],
        [63, 189, 27],
        [45, 135, 15],
        [39, 156, 52],
        [44, 176, 44],
        [40, 200, 20],
        [42, 84, 28],
        [54, 108, 18],
        [66, 198, 33],
        [42, 210, 30],
        [72, 288, 32],
      ],
      render([len, vol, smallVol]) {
        const pieces = vol / smallVol;
        const smallLen = len / pieces;
        const svg = `<svg viewBox="0 0 265 112" width="256" height="108" aria-label="Triangular prism of length ${len} cm">
          <!-- Front triangle -->
          <polygon points="22,82 54,32 82,82" fill="#f8fafc" stroke="#111" stroke-width="1.5"/>
          <!-- Visible edges to back -->
          <line x1="54" y1="32" x2="206" y2="16" stroke="#111" stroke-width="1.5"/>
          <line x1="82" y1="82" x2="234" y2="66" stroke="#111" stroke-width="1.5"/>
          <line x1="206" y1="16" x2="234" y2="66" stroke="#111" stroke-width="1.5"/>
          <!-- Hidden dashed edges -->
          <line x1="22" y1="82" x2="174" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="174" y1="66" x2="234" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <line x1="206" y1="16" x2="174" y2="66" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
          <text x="168" y="94" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${len} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows a triangular prism.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) How many faces of the prism are: (i) triangular? <span class="marks">(1 mark)</span> &nbsp; (ii) rectangular? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(b) How many edges have a length of ${len} cm? <span class="marks">(1 mark)</span></p>
            <p class="q-text" style="text-align:left;">(c) The volume of the prism is ${vol} cm&sup3;. It is cut into <b>identical</b> prisms each of volume ${smallVol} cm&sup3;. What is the length of EACH of the smaller prisms? <span class="marks">(2 marks)</span></p>`,
          answer: { a1: 2, a2: 3, b: 3, c: smallLen },
          solutionHtml: `<b>(a)(i) 2</b> triangular faces (the two ends); <b>(a)(ii) 3</b> rectangular faces.<br>
            <b>(b) 3</b> — There are 3 parallel edges running the ${len} cm length of the prism.<br>
            <b>(c) ${smallLen} cm</b> — Number of smaller prisms = ${vol} &divide; ${smallVol} = ${pieces}. Length of each = ${len} &divide; ${pieces} = <b>${smallLen} cm</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Mean age:', unit: 'years' },
        { key: 'b', label: '(b) Year born:' },
      ],
      syllabusObj: [180, 188],
      variants: [
        // [[n1,a1], [n2,a2], [n3,a3], [n4,a4], month, refYear, refAgeOfN2] -> n4 is older than n2
        [['Stacy', 6], ['Lauren', 8], ['Jessica', 6], ['Roshan', 12], 'May', 2006, 6],
        [['Asha', 7], ['Kira', 9], ['Maya', 6], ['Devon', 14], 'April', 2008, 7],
        [['Lisa', 5], ['Nadia', 8], ['Zara', 7], ['Kyle', 12], 'June', 2007, 5],
        [['Sara', 8], ['Tasha', 10], ['Priya', 6], ['Liam', 16], 'March', 2009, 8],
        [['Cora', 4], ['Jade', 7], ['Ella', 7], ['Andre', 14], 'July', 2005, 4],
        [['Ria', 6], ['Sonia', 9], ['Tina', 5], ['Marcus', 12], 'August', 2008, 6],
        [['Gina', 8], ['Anna', 6], ['Beth', 8], ['Joel', 10], 'February', 2006, 5],
        [['Dina', 9], ['Fay', 7], ['Hana', 6], ['Omar', 14], 'October', 2007, 6],
        [['Lana', 5], ['Rita', 8], ['Vera', 9], ['Caleb', 14], 'May', 2009, 7],
        [['Nia', 7], ['Zoe', 6], ['Mia', 7], ['Ryan', 12], 'January', 2006, 4],
        [['Kaye', 10], ['Pia', 8], ['Sia', 6], ['Noah', 12], 'September', 2008, 7],
        [['Eva', 6], ['Amy', 9], ['Joy', 7], ['Luke', 14], 'November', 2007, 6],
        [['Kim', 8], ['Sue', 7], ['Bea', 9], ['Sam', 12], 'March', 2005, 5],
        [['Ada', 5], ['May', 9], ['Ivy', 6], ['Carl', 16], 'April', 2008, 8],
        [['Una', 7], ['Lea', 8], ['Fae', 9], ['Owen', 12], 'June', 2006, 6],
        [['Roe', 4], ['Liv', 10], ['Rae', 8], ['Sean', 14], 'July', 2009, 8],
        [['Shania', 4], ['Kavita', 6], ['Anjali', 6], ['Kevon', 8], 'January', 2004, 4],
        [['Meera', 5], ['Savitri', 8], ['Krystal', 8], ['Darius', 11], 'February', 2005, 5],
        [['Brianna', 6], ['Chloe', 10], ['Hannah', 6], ['Rohan', 14], 'March', 2006, 6],
        [['Alyssa', 7], ['Gabrielle', 6], ['Danielle', 8], ['Shaquille', 11], 'April', 2007, 4],
        [['Simone', 8], ['Monique', 8], ['Keisha', 6], ['Tariq', 14], 'May', 2008, 5],
        [['Tricia', 9], ['Avril', 10], ['Chantal', 5], ['Jaden', 12], 'June', 2009, 6],
        [['Renee', 10], ['Celeste', 6], ['Amara', 7], ['Malik', 9], 'July', 2010, 4],
        [['Zuri', 4], ['Imani', 8], ['Nyla', 8], ['Stefan', 12], 'August', 2011, 5],
        [['Serena', 5], ['Camille', 10], ['Naomi', 6], ['Vishal', 15], 'September', 2012, 6],
        [['Miriam', 6], ['Esther', 6], ['Rachel', 8], ['Akash', 12], 'October', 2013, 4],
        [['Leah', 7], ['Rebecca', 8], ['Shalini', 7], ['Navin', 10], 'November', 2004, 5],
        [['Devi', 8], ['Varsha', 10], ['Deepa', 5], ['Brandon', 13], 'December', 2005, 6],
        [['Nisha', 9], ['Roshni', 6], ['Pooja', 7], ['Isaiah', 10], 'January', 2006, 4],
        [['Karishma', 10], ['Tanya', 8], ['Alana', 5], ['Josiah', 13], 'February', 2007, 5],
        [['Kendra', 4], ['Alicia', 10], ['Rochelle', 6], ['Micah', 16], 'March', 2008, 6],
        [['Candice', 5], ['Melissa', 6], ['Vanessa', 5], ['Elijah', 8], 'April', 2009, 4],
        [['Shania', 6], ['Kavita', 8], ['Anjali', 7], ['Gavin', 11], 'May', 2010, 5],
        [['Meera', 7], ['Savitri', 10], ['Krystal', 5], ['Trevor', 14], 'June', 2011, 6],
        [['Brianna', 8], ['Chloe', 6], ['Hannah', 7], ['Darren', 11], 'July', 2012, 4],
        [['Alyssa', 9], ['Gabrielle', 8], ['Danielle', 5], ['Curtis', 14], 'August', 2013, 5],
        [['Simone', 10], ['Monique', 10], ['Keisha', 8], ['Keon', 12], 'September', 2004, 6],
        [['Tricia', 4], ['Avril', 6], ['Chantal', 5], ['Jabari', 9], 'October', 2005, 4],
        [['Renee', 5], ['Celeste', 8], ['Amara', 7], ['Kofi', 12], 'November', 2006, 5],
        [['Zuri', 6], ['Imani', 10], ['Nyla', 5], ['Saeed', 15], 'December', 2007, 6],
        [['Serena', 7], ['Camille', 6], ['Naomi', 7], ['Imran', 12], 'January', 2008, 4],
        [['Miriam', 8], ['Esther', 8], ['Rachel', 6], ['Arjun', 10], 'February', 2009, 5],
        [['Leah', 9], ['Rebecca', 10], ['Shalini', 8], ['Vikas', 13], 'March', 2010, 6],
        [['Devi', 10], ['Varsha', 6], ['Deepa', 6], ['Nikhil', 10], 'April', 2011, 4],
        [['Nisha', 4], ['Roshni', 8], ['Pooja', 7], ['Ethan', 13], 'May', 2012, 5],
        [['Karishma', 5], ['Tanya', 10], ['Alana', 5], ['Lucas', 16], 'June', 2013, 6],
        [['Kendra', 6], ['Alicia', 6], ['Rochelle', 12], ['Dylan', 8], 'July', 2004, 4],
        [['Candice', 7], ['Melissa', 8], ['Vanessa', 6], ['Gideon', 11], 'August', 2005, 5],
        [['Shania', 8], ['Kavita', 10], ['Anjali', 8], ['Xavier', 14], 'September', 2006, 6],
        [['Meera', 9], ['Savitri', 6], ['Krystal', 6], ['Keston', 11], 'October', 2007, 4],
        [['Brianna', 10], ['Chloe', 8], ['Hannah', 8], ['Akeem', 14], 'November', 2008, 5],
        [['Alyssa', 4], ['Gabrielle', 10], ['Danielle', 6], ['Rondell', 12], 'December', 2009, 6],
        [['Simone', 5], ['Monique', 6], ['Keisha', 8], ['Stefon', 9], 'January', 2010, 4],
        [['Tricia', 6], ['Avril', 8], ['Chantal', 6], ['Kadeem', 12], 'February', 2011, 5],
        [['Renee', 7], ['Celeste', 10], ['Amara', 8], ['Shamir', 15], 'March', 2012, 6],
        [['Zuri', 8], ['Imani', 6], ['Nyla', 6], ['Dinesh', 12], 'April', 2013, 4],
        [['Serena', 9], ['Camille', 8], ['Naomi', 5], ['Rajesh', 10], 'May', 2004, 5],
        [['Miriam', 10], ['Esther', 10], ['Rachel', 7], ['Suresh', 13], 'June', 2005, 6],
        [['Leah', 4], ['Rebecca', 6], ['Shalini', 8], ['Anil', 10], 'July', 2006, 4],
        [['Devi', 5], ['Varsha', 8], ['Deepa', 6], ['Ramesh', 13], 'August', 2007, 5],
        [['Nisha', 6], ['Roshni', 10], ['Pooja', 8], ['Sunil', 16], 'September', 2008, 6],
      ],
      render([c1, c2, c3, c4, month, refYear, refAge], S) {
        const cats = [c1, c2, c3, c4];
        const sumAges = c1[1] + c2[1] + c3[1] + c4[1];
        const meanAge = sumAges / 4;
        const maxAge = Math.max(c1[1], c2[1], c3[1], c4[1]);
        const yMax = Math.ceil((maxAge + 2) / 2) * 2;
        const ageDiff = c4[1] - c2[1];
        const n2Born = refYear - refAge;
        const n4Born = n2Born - ageDiff;
        return {
          promptHtml: `<p class="q-text">The bar graph below shows the ages of four cousins.</p>`,
          diagramHtml: `${S.barChart('Ages of Four Cousins', 'Names of Cousins', 'Ages (years)', cats, yMax, 2)}
            <p class="q-text" style="text-align:left;margin-top:6px;">(a) What is the mean age of the four children, in years? <span class="marks">(2 marks)</span></p>
            <p class="q-text" style="text-align:left;">(b) Both ${c2[0]} and ${c4[0]} were born in ${month}. In ${month} ${refYear} ${c2[0]} was ${refAge} years old. In what year was ${c4[0]} born? <span class="marks">(3 marks)</span></p>`,
          answer: { a: meanAge, b: n4Born },
          solutionHtml: `<b>(a) ${meanAge} years</b> — Mean = (${c1[1]} + ${c2[1]} + ${c3[1]} + ${c4[1]}) &divide; 4 = ${sumAges} &divide; 4 = <b>${meanAge} years</b>.<br>
            <b>(b) ${n4Born}</b> — In ${month} ${refYear}, ${c2[0]} was ${refAge}, so ${c2[0]} was born in ${refYear} &minus; ${refAge} = ${n2Born}. From the graph, ${c4[0]} is ${c4[1]} &minus; ${c2[1]} = ${ageDiff} years older than ${c2[0]}, so ${c4[0]} was born in ${n2Born} &minus; ${ageDiff} = <b>${n4Born}</b>.`,
        };
      },
    },
  ],
};
