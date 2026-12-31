/**
 * ============================================================================
 * T&T SEA 2005 Mathematics (04234011/T&T SEA 2005) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 *   - Section I:   Q1–Q20  (20 × 1 mark  = 20 marks)
 *   - Section II:  Q21–Q40 (20 questions = 50 marks)
 *   - Section III: Q41–Q46 (6 × 5 marks  = 30 marks)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2005,
  code: '04234011/T&T SEA 2005',
  title: 'T&T SEA 2005 Mathematics',
  durationMinutes: 75,
  startPageNum: 4,
  questions: [
    // ========================== SECTION I (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['one million, eight hundred and five thousand and seventy-seven', 1805077],
        ['two million, four hundred and three thousand and nineteen', 2403019],
        ['one million, fifty-six thousand, three hundred and eight', 1056308],
        ['three million, seven hundred and twenty thousand and forty-five', 3720045],
        ['four million, nine thousand, six hundred and twelve', 4009612],
        ['five million, three hundred and eight thousand and sixty', 5308060],
        ['one million, two hundred and ninety thousand, four hundred and three', 1290403],
        ['six million, forty thousand and eighty-nine', 6040089],
        ['two million, eight hundred and seven thousand, one hundred and four', 2807104],
        ['seven million, sixty-two thousand and fifty-one', 7062051],
        ['one million, nine hundred thousand, five hundred and thirty-six', 1900536],
        ['three million, eighteen thousand and twenty-four', 3018024],
        ['eight million, five hundred and four thousand, two hundred and seven', 8504207],
        ['four million, seven hundred and thirty thousand and nine', 4730009],
        ['nine million, sixty thousand, eight hundred and fifteen', 9060815],
        ['two million, one hundred and twelve thousand and sixty-eight', 2112068],
        ['one million, forty-five thousand and eighty-two', 1045082],
        ['two million, three hundred and nine thousand and fourteen', 2309014],
        ['three million, eighty thousand, four hundred and fifteen', 3080415],
        ['four million, five hundred and two thousand and eight', 4502008],
        ['five million, seventeen thousand, three hundred and nine', 5017309],
        ['six million, two hundred thousand, eight hundred and forty-one', 6200841],
        ['seven million, four hundred and six thousand and twenty-five', 7406025],
        ['eight million, ninety thousand, five hundred and twelve', 8090512],
        ['nine million, one hundred and four thousand and thirty-six', 9104036],
        ['one million, six hundred and eight thousand and ninety', 1608090],
        ['two million, seventy-five thousand, one hundred and three', 2075103],
        ['three million, nine hundred thousand, four hundred and sixty-two', 3900462],
        ['four million, twenty-eight thousand and fifty-seven', 4028057],
        ['five million, six hundred and three thousand and eighteen', 5603018],
        ['six million, nine thousand, two hundred and seventy-four', 6009274],
        ['seven million, one hundred and eighty thousand and forty-nine', 7180049],
        ['eight million, three hundred and five thousand, six hundred and one', 8305601],
        ['nine million, forty-two thousand and eighty', 9042080],
        ['one million, five hundred thousand, seven hundred and twenty-three', 1500723],
        ['two million, eight hundred and four thousand and sixty-five', 2804065],
        ['three million, sixty-one thousand, nine hundred and four', 3061904],
        ['four million, seven hundred thousand and eighty-three', 4700083],
        ['five million, two hundred and eight thousand, four hundred and six', 5208406],
        ['six million, fifty-three thousand and nineteen', 6053019],
        ['seven million, eight hundred and two thousand and forty', 7802040],
        ['eight million, fourteen thousand, seven hundred and five', 8014705],
        ['nine million, three hundred thousand, six hundred and twenty-eight', 9300628],
        ['one million, nine hundred and six thousand and thirty-four', 1906034],
        ['two million, thirty-seven thousand, eight hundred and one', 2037801],
        ['three million, four hundred and nine thousand and fifty', 3409050],
        ['four million, eighty-five thousand and twenty-six', 4085026],
        ['five million, one hundred thousand, three hundred and ninety-four', 5100394],
        ['six million, seven hundred and four thousand and eighty-two', 6704082],
        ['seven million, twenty-nine thousand, one hundred and six', 7029106],
        ['eight million, six hundred thousand, five hundred and forty-three', 8600543],
        ['nine million, seventy-one thousand and twenty-nine', 9071029],
        ['one million, two hundred and five thousand, eight hundred and seven', 1205807],
        ['two million, five hundred thousand, nine hundred and sixteen', 2500916],
        ['three million, forty-eight thousand and seventy-two', 3048072],
        ['four million, nine hundred and three thousand and fifteen', 4903015],
        ['five million, sixty thousand, two hundred and eighty-four', 5060284],
        ['six million, three hundred and seven thousand and ninety-one', 6307091],
        ['seven million, eighty-four thousand, five hundred and two', 7084502],
        ['eight million, four hundred and one thousand and sixty-nine', 8401069],
        ['nine million, five hundred and two thousand and thirty-eight', 9502038],
      ],
      render([words, num]) {
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">Write the number ${words} as a numeral/figure.</p>`,
          diagramHtml: '',
          answer: num,
          solutionHtml: `<b>Answer: ${fmt(num)}</b> (${num}) — Place each period carefully, using 0 as a placeholder for empty places.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [9],
      variants: [
        [[3,1000],[2,10],[5,1]], [[4,1000],[7,100],[6,1]], [[5,1000],[3,10],[8,1]],
        [[6,1000],[4,100],[9,10]], [[2,1000],[8,10],[3,1]], [[7,1000],[5,100],[2,1]],
        [[9,1000],[1,10],[4,1]], [[8,1000],[6,100],[7,10]], [[1,1000],[9,10],[6,1]],
        [[4,10000],[3,100],[5,1]], [[6,1000],[2,10],[9,1]], [[3,10000],[8,1000],[4,10]],
        [[5,1000],[7,10],[1,1]], [[8,1000],[3,100],[2,1]], [[2,10000],[5,100],[9,1]],
        [[7,1000],[4,10],[6,1]],
        [[2, 1000], [5, 100], [8, 1]],
        [[4, 1000], [7, 10], [1, 1]],
        [[6, 1000], [9, 100], [3, 10]],
        [[8, 10000], [2, 100], [5, 1]],
        [[1, 10000], [4, 1000], [7, 10]],
        [[3, 10000], [6, 1000], [9, 1]],
        [[5, 10000], [8, 10], [2, 1]],
        [[7, 10000], [1, 100], [4, 10]],
        [[4, 1000], [7, 100], [1, 1]],
        [[6, 1000], [9, 10], [3, 1]],
        [[8, 1000], [2, 100], [5, 10]],
        [[1, 10000], [4, 100], [7, 1]],
        [[3, 10000], [6, 1000], [9, 10]],
        [[5, 10000], [8, 1000], [2, 1]],
        [[7, 10000], [1, 10], [4, 1]],
        [[9, 10000], [3, 100], [6, 10]],
        [[6, 1000], [9, 100], [3, 1]],
        [[8, 1000], [2, 10], [5, 1]],
        [[1, 1000], [4, 100], [7, 10]],
        [[3, 10000], [6, 100], [9, 1]],
        [[5, 10000], [8, 1000], [2, 10]],
        [[7, 10000], [1, 1000], [4, 1]],
        [[9, 10000], [3, 10], [6, 1]],
        [[2, 10000], [5, 100], [8, 10]],
        [[8, 1000], [2, 100], [5, 1]],
        [[1, 1000], [4, 10], [7, 1]],
        [[3, 1000], [6, 100], [9, 10]],
        [[5, 10000], [8, 100], [2, 1]],
        [[7, 10000], [1, 1000], [4, 10]],
        [[9, 10000], [3, 1000], [6, 1]],
        [[2, 10000], [5, 10], [8, 1]],
        [[4, 10000], [7, 100], [1, 10]],
        [[1, 1000], [4, 100], [7, 1]],
        [[3, 1000], [6, 10], [9, 1]],
        [[5, 1000], [8, 100], [2, 10]],
        [[7, 10000], [1, 100], [4, 1]],
        [[9, 10000], [3, 1000], [6, 10]],
        [[2, 10000], [5, 1000], [8, 1]],
        [[4, 10000], [7, 10], [1, 1]],
        [[6, 10000], [9, 100], [3, 10]],
        [[3, 1000], [6, 100], [9, 1]],
        [[5, 1000], [8, 10], [2, 1]],
        [[7, 1000], [1, 100], [4, 10]],
        [[9, 10000], [3, 100], [6, 1]],
        [[2, 10000], [5, 1000], [8, 10]],
      ],
      render(terms) {
        const ans = terms.reduce((s, [d, p]) => s + d * p, 0);
        const expr = terms.map(([d, p]) => `${d} &times; ${p}`).join(' + ');
        const parts = terms.map(([d, p]) => d * p).join(' + ');
        return {
          promptHtml: `<p class="q-text">Express as a single number:</p>
            <p class="q-text" style="margin-left:28px;font-size:16px;">${expr}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${parts} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'mixed_number',
      syllabusObj: [44, 47],
      variants: [
        ['Mother', 'oranges', 6, 'pawpaws', 2, 'mangoes', 4],
        ['Father', 'apples', 4, 'pears', 5, 'plums', 3],
        ['Asha', 'bananas', 3, 'oranges', 5, 'mangoes', 7],
        ['Ravi', 'guavas', 5, 'limes', 6, 'sapodillas', 4],
        ['Auntie', 'mangoes', 8, 'pawpaws', 3, 'plums', 9],
        ['Mother', 'pears', 6, 'apples', 9, 'bananas', 3],
        ['Grandma', 'oranges', 9, 'limes', 4, 'guavas', 5],
        ['Sita', 'plums', 5, 'mangoes', 8, 'pears', 7],
        ['Uncle', 'apples', 6, 'bananas', 5, 'oranges', 4],
        ['Mother', 'pawpaws', 4, 'mangoes', 7, 'limes', 5],
        ['Dinesh', 'oranges', 10, 'apples', 4, 'pears', 6],
        ['Nadia', 'bananas', 6, 'plums', 7, 'guavas', 5],
        ['Father', 'mangoes', 7, 'oranges', 5, 'pawpaws', 2],
        ['Kerry', 'limes', 4, 'apples', 6, 'plums', 6],
        ['Mother', 'guavas', 9, 'bananas', 6, 'mangoes', 9],
        ['Tasha', 'pears', 3, 'oranges', 4, 'apples', 5],
        ['Aarav', 'oranges', 4, 'mangoes', 3, 'plums', 5],
        ['Aditi', 'apples', 6, 'pears', 5, 'bananas', 4],
        ['Aiden', 'guavas', 8, 'limes', 5, 'pawpaws', 7],
        ['Akeem', 'sapodillas', 5, 'mangoes', 7, 'oranges', 8],
        ['Aleah', 'cherries', 9, 'plums', 6, 'apples', 5],
        ['Amara', 'peaches', 4, 'pears', 7, 'limes', 9],
        ['Amir', 'bananas', 6, 'guavas', 7, 'mangoes', 5],
        ['Anand', 'plums', 10, 'oranges', 6, 'pawpaws', 8],
        ['Anjali', 'limes', 12, 'apples', 5, 'pears', 7],
        ['Arianna', 'pawpaws', 8, 'cherries', 7, 'guavas', 9],
        ['Asha', 'mangoes', 9, 'bananas', 5, 'sapodillas', 10],
        ['Bria', 'pears', 6, 'plums', 8, 'oranges', 10],
        ['Caleb', 'oranges', 4, 'mangoes', 5, 'plums', 7],
        ['Carl', 'apples', 6, 'pears', 4, 'bananas', 6],
        ['Chantal', 'guavas', 8, 'limes', 4, 'pawpaws', 4],
        ['Chloe', 'sapodillas', 5, 'mangoes', 4, 'oranges', 6],
        ['Cindy', 'cherries', 10, 'plums', 7, 'apples', 8],
        ['Cole', 'peaches', 12, 'pears', 7, 'limes', 11],
        ['Darius', 'bananas', 9, 'guavas', 8, 'mangoes', 7],
        ['Devon', 'plums', 6, 'oranges', 9, 'pawpaws', 9],
        ['Dinesh', 'limes', 8, 'apples', 6, 'pears', 6],
        ['Elena', 'pawpaws', 10, 'cherries', 5, 'guavas', 5],
        ['Eli', 'mangoes', 12, 'bananas', 8, 'sapodillas', 10],
        ['Elijah', 'pears', 15, 'plums', 7, 'oranges', 8],
        ['Eva', 'oranges', 6, 'mangoes', 5, 'plums', 9],
        ['Faith', 'apples', 8, 'pears', 9, 'bananas', 7],
        ['Farah', 'guavas', 4, 'limes', 6, 'pawpaws', 8],
        ['Fred', 'sapodillas', 9, 'mangoes', 4, 'oranges', 5],
        ['Gabe', 'cherries', 10, 'plums', 8, 'apples', 7],
        ['Gail', 'peaches', 12, 'pears', 9, 'limes', 9],
        ['Hannah', 'bananas', 14, 'guavas', 6, 'mangoes', 8],
        ['Imani', 'plums', 6, 'oranges', 10, 'pawpaws', 8],
        ['Ina', 'limes', 8, 'apples', 3, 'pears', 5],
        ['Isaiah', 'pawpaws', 4, 'cherries', 8, 'guavas', 4],
        ['Jack', 'mangoes', 10, 'bananas', 4, 'sapodillas', 11],
        ['Jada', 'pears', 12, 'plums', 4, 'oranges', 8],
        ['Jaden', 'oranges', 9, 'mangoes', 7, 'plums', 8],
        ['Jahlil', 'apples', 15, 'pears', 5, 'bananas', 10],
        ['Jamie', 'guavas', 6, 'limes', 3, 'pawpaws', 9],
        ['Jason', 'sapodillas', 8, 'mangoes', 8, 'oranges', 8],
        ['Mother', 'cherries', 10, 'plums', 9, 'apples', 6],
        ['Father', 'peaches', 14, 'pears', 5, 'limes', 9],
        ['Auntie', 'bananas', 12, 'guavas', 6, 'mangoes', 6],
        ['Uncle', 'plums', 16, 'oranges', 4, 'pawpaws', 4],
        ['Grandma', 'limes', 9, 'apples', 9, 'pears', 6],
      ],
      render([who, f1, n1, f2, n2, f3, n3]) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const tot = n1 + n2 + n3;
        const g = gcd(n1, tot);
        const sn = n1 / g, sd = tot / g;
        return {
          promptHtml: `<p class="q-text">${who} buys ${n1} ${f1}, ${n2} ${f2} and ${n3} ${f3}. What fraction of the fruits are ${f1}?</p>`,
          diagramHtml: '',
          answer: { str: `${sn}/${sd}`, dec: n1 / tot },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Total fruits = ${n1} + ${n2} + ${n3} = ${tot}. Fraction of ${f1} = ${n1}/${tot} = <b>${sn}/${sd}</b>.`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number', unit: 'years',
      syllabusObj: [173],
      variants: [
        ['Fred', 'January', 1993, 'Chaguanas', 'February', 2001],
        ['Maya', 'February', 1995, 'Arima', 'April', 2004],
        ['Devon', 'March', 1992, 'San Fernando', 'May', 2003],
        ['Kiran', 'January', 1994, 'Tobago', 'March', 2006],
        ['Ria', 'April', 1996, 'Couva', 'June', 2005],
        ['Tariq', 'February', 1991, 'Sangre Grande', 'July', 2002],
        ['Anjali', 'March', 1997, 'Port of Spain', 'August', 2008],
        ['Liam', 'May', 1994, 'Tunapuna', 'September', 2003],
        ['Zara', 'January', 1998, 'Point Fortin', 'May', 2009],
        ['Kyle', 'April', 1993, 'Siparia', 'October', 2006],
        ['Nisha', 'June', 1995, 'Princes Town', 'August', 2007],
        ['Omar', 'February', 1990, 'Marabella', 'April', 2004],
        ['Sonia', 'March', 1996, 'Diego Martin', 'July', 2005],
        ['Jaden', 'May', 1999, 'Chaguanas', 'November', 2010],
        ['Priya', 'January', 1992, 'Arima', 'June', 2007],
        ['Marcus', 'April', 1997, 'Couva', 'September', 2006],
        ['Aditi', 'January', 1988, 'Arima', 'February', 1995],
        ['Akeem', 'February', 1989, 'Arouca', 'April', 1997],
        ['Amara', 'March', 1990, 'Barataria', 'June', 1999],
        ['Anand', 'April', 1991, 'Belmont', 'August', 2001],
        ['Arianna', 'May', 1992, 'Chaguanas', 'October', 2003],
        ['Bria', 'June', 1993, 'Claxton Bay', 'December', 2005],
        ['Carl', 'July', 1994, 'Couva', 'September', 2007],
        ['Chloe', 'January', 1995, 'Cunupia', 'September', 2009],
        ['Cole', 'February', 1996, 'Curepe', 'November', 2011],
        ['Devon', 'March', 1997, 'Debe', 'April', 2013],
        ['Elena', 'April', 1998, 'Diego Martin', 'July', 2005],
        ['Elijah', 'May', 1999, 'El Dorado', 'October', 2007],
        ['Faith', 'June', 2000, 'Fyzabad', 'July', 2009],
        ['Fred', 'July', 2001, 'Gasparillo', 'November', 2011],
        ['Gail', 'January', 2002, 'La Brea', 'May', 2013],
        ['Imani', 'February', 1988, 'Marabella', 'August', 2000],
        ['Isaiah', 'March', 1989, 'Maraval', 'November', 2002],
        ['Jada', 'April', 1990, 'Mayaro', 'June', 2004],
        ['Jahlil', 'May', 1991, 'Penal', 'October', 2006],
        ['Jason', 'June', 1992, 'Point Fortin', 'August', 2008],
        ['Jocelyn', 'July', 1993, 'Port of Spain', 'August', 2000],
        ['John', 'January', 1994, 'Princes Town', 'December', 2002],
        ['Josh', 'February', 1995, 'Rio Claro', 'May', 2004],
        ['Kaia', 'March', 1996, 'San Fernando', 'September', 2006],
        ['Kavita', 'April', 1997, 'San Juan', 'May', 2008],
        ['Kerry', 'May', 1998, 'Sangre Grande', 'October', 2010],
        ['Kiran', 'June', 1999, 'Scarborough', 'September', 2012],
        ['Kyle', 'July', 2000, 'Siparia', 'October', 2014],
        ['Leah', 'January', 2001, 'St. Augustine', 'August', 2016],
        ['Liam', 'February', 2002, 'St. James', 'December', 2018],
        ['Lucas', 'March', 1988, 'St. Joseph', 'July', 1995],
        ['Marcus', 'April', 1989, 'Tacarigua', 'December', 1997],
        ['Mateo', 'May', 1990, 'Tobago', 'October', 1999],
        ['Maya', 'June', 1991, 'Trincity', 'October', 2001],
        ['Micah', 'July', 1992, 'Tunapuna', 'December', 2003],
        ['Nadia', 'January', 1993, 'Valsayn', 'April', 2005],
        ['Nathan', 'February', 1994, 'Woodbrook', 'September', 2007],
        ['Nia', 'March', 1995, 'Arima', 'May', 2009],
        ['Nina', 'April', 1996, 'Arouca', 'November', 2011],
        ['Noah', 'May', 1997, 'Barataria', 'October', 2013],
        ['Orville', 'June', 1998, 'Belmont', 'November', 2005],
        ['Patrice', 'July', 1999, 'Chaguanas', 'September', 2007],
        ['Peter', 'January', 2000, 'Claxton Bay', 'November', 2009],
        ['Priya', 'February', 2001, 'Couva', 'June', 2011],
        ['Rakesh', 'March', 2002, 'Cunupia', 'December', 2013],
      ],
      render([name, bm, by, place, mm, my]) {
        const ans = my - by;
        return {
          promptHtml: `<p class="q-text">${name} was born in ${bm} ${by}. ${name} moved to ${place} in ${mm} ${my}. How old was ${name} when moving to ${place}?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} years</b> — Since ${mm} is after ${bm}, ${name} had already celebrated a birthday in ${my}: ${my} &minus; ${by} = <b>${ans} years</b>.`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number', unit: 'm',
      syllabusObj: [82, 87],
      variants: [
        [2.75, 4.34], [3.48, 2.65], [1.85, 5.47], [4.26, 3.89],
        [2.54, 6.78], [5.19, 2.86], [3.67, 4.58], [1.94, 3.28],
        [4.75, 2.69], [3.36, 5.77], [2.88, 3.45], [6.15, 2.97],
        [1.76, 4.68], [5.42, 3.79], [2.63, 4.89], [3.84, 2.57],
        [1.25, 1.67],
        [1.99, 2.73],
        [2.36, 3.26],
        [2.73, 3.79],
        [3.47, 4.85],
        [3.84, 5.38],
        [4.21, 5.91],
        [4.58, 6.44],
        [4.95, 6.97],
        [5.69, 2.13],
        [6.06, 2.66],
        [6.43, 3.19],
        [1.37, 4.25],
        [1.74, 4.78],
        [2.11, 5.31],
        [2.48, 5.84],
        [2.85, 6.37],
        [3.59, 1.53],
        [3.96, 2.06],
        [4.33, 2.59],
        [5.07, 3.65],
        [5.44, 4.18],
        [5.81, 4.71],
        [6.18, 5.24],
        [6.55, 5.77],
        [1.49, 6.83],
        [1.86, 7.36],
        [2.23, 1.99],
        [2.97, 3.05],
        [3.34, 3.58],
        [3.71, 4.11],
        [4.08, 4.64],
        [4.45, 5.17],
        [5.19, 6.23],
        [5.56, 6.76],
        [5.93, 7.29],
        [6.67, 2.45],
        [7.04, 2.98],
        [1.61, 3.51],
        [1.98, 4.04],
        [2.35, 4.57],
        [3.09, 5.63],
        [3.46, 6.16],
        [3.83, 6.69],
        [4.57, 1.85],
      ],
      render([a, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: '<p class="q-text">Find the total length of the 2 pieces of string below.</p>',
          diagramHtml: `<svg viewBox="0 0 360 94" width="340" height="88" aria-label="Two pieces of string">
            <text x="150" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${a.toFixed(2)} metres</text>
            <line x1="28" y1="26" x2="28" y2="38" stroke="#111" stroke-width="1.4"/>
            <path d="M28 32 Q88 18 148 32 T268 32" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="268" y1="26" x2="268" y2="38" stroke="#111" stroke-width="1.4"/>
            <line x1="28" y1="54" x2="28" y2="66" stroke="#111" stroke-width="1.4"/>
            <path d="M28 60 Q78 48 128 60 T228 60 T328 60" fill="none" stroke="#111" stroke-width="1.6"/>
            <line x1="328" y1="54" x2="328" y2="66" stroke="#111" stroke-width="1.4"/>
            <text x="178" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${b.toFixed(2)} metres</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans.toFixed(2)} m</b> — ${a.toFixed(2)} + ${b.toFixed(2)} = <b>${ans.toFixed(2)} m</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79, 80],
      variants: [
        [0.25, 0.16, 0.04], [0.42, 0.08, 0.35], [0.51, 0.15, 0.05], [0.63, 0.09, 0.48],
        [0.37, 0.07, 0.29], [0.74, 0.47, 0.07], [0.82, 0.28, 0.08], [0.19, 0.09, 0.91],
        [0.56, 0.06, 0.45], [0.34, 0.43, 0.04], [0.68, 0.08, 0.61], [0.27, 0.72, 0.07],
        [0.49, 0.09, 0.39], [0.85, 0.58, 0.05], [0.31, 0.13, 0.03], [0.76, 0.06, 0.67],
        [0.62, 0.26, 0.06],
        [0.31, 0.03, 0.3],
        [0.43, 0.04, 0.34],
        [0.65, 0.56, 0.06],
        [0.61, 0.06, 0.6],
        [0.73, 0.07, 0.37],
        [0.68, 0.86, 0.06],
        [0.14, 0.01, 0.41],
        [0.72, 0.27, 0.07],
        [0.32, 0.03, 0.3],
        [0.75, 0.57, 0.07],
        [0.62, 0.06, 0.6],
        [0.74, 0.07, 0.47],
        [0.78, 0.87, 0.07],
        [0.92, 0.09, 0.9],
        [0.15, 0.01, 0.51],
        [0.33, 0.03, 0.3],
        [0.45, 0.04, 0.54],
        [0.85, 0.58, 0.08],
        [0.63, 0.06, 0.6],
        [0.75, 0.07, 0.57],
        [0.93, 0.09, 0.9],
        [0.16, 0.01, 0.61],
        [0.92, 0.29, 0.09],
        [0.46, 0.04, 0.64],
        [0.95, 0.59, 0.09],
        [0.64, 0.06, 0.6],
        [0.76, 0.07, 0.67],
        [0.98, 0.89, 0.09],
        [0.94, 0.09, 0.9],
        [0.17, 0.01, 0.71],
        [0.12, 0.21, 0.01],
        [0.35, 0.03, 0.3],
        [0.47, 0.04, 0.74],
        [0.15, 0.51, 0.01],
        [0.65, 0.06, 0.6],
        [0.18, 0.81, 0.01],
        [0.95, 0.09, 0.9],
        [0.18, 0.01, 0.81],
        [0.36, 0.03, 0.3],
        [0.48, 0.04, 0.84],
        [0.25, 0.52, 0.02],
        [0.66, 0.06, 0.6],
        [0.78, 0.07, 0.87],
        [0.28, 0.82, 0.02],
      ],
      render(nums) {
        const sorted = [...nums].sort((a, b) => a - b).map((n) => n.toFixed(2));
        const esc = (s) => s.replace('.', '\\.').replace(/^0/, '0?');
        const re = new RegExp(`^\\s*${sorted.map(esc).join('[\\s,;]+')}\\s*$`);
        return {
          promptHtml: `<p class="q-text">Write the following numbers in <b>ASCENDING</b> order (smallest first):</p>
            <p class="q-text" style="margin-left:36px;letter-spacing:0.3px;">${nums.map((n) => n.toFixed(2)).join(', &nbsp;&nbsp;&nbsp;')}</p>`,
          diagramHtml: '',
          answer: [re],
          sampleText: sorted.join(', '),
          solutionHtml: `<b>Answer: ${sorted.join(', ')}</b> — Compare tenths first, then hundredths: ${sorted.join(' &lt; ')}.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [22, 29],
      variants: [
        ['fifth', 5, 63, 'Nicefoods Supermarket'],
        ['fourth', 4, 55, 'FreshMart Grocery'],
        ['sixth', 6, 75, 'SunValley Store'],
        ['third', 3, 47, 'Island Bakery'],
        ['fifth', 5, 84, 'Central Pharmacy'],
        ['seventh', 7, 65, 'ValuePlus Supermarket'],
        ['fourth', 4, 71, 'Corner Bookshop'],
        ['eighth', 8, 92, 'Starlight Cinema'],
        ['sixth', 6, 89, 'GreenGrocer Market'],
        ['fifth', 5, 98, 'City Mall'],
        ['third', 3, 59, 'QuickStop Cafe'],
        ['ninth', 9, 85, 'Harbour Hardware'],
        ['fourth', 4, 67, 'Royal Supermarket'],
        ['seventh', 7, 80, 'Savannah Bakery'],
        ['sixth', 6, 52, 'TriniMart'],
        ['eighth', 8, 77, 'Plaza Supermarket'],
        ['third', 3, 19, 'Hi-Lo Supermarket'],
        ['fourth', 4, 38, 'Massy Stores'],
        ['fifth', 5, 63, 'Tru-Valu Supermarket'],
        ['sixth', 6, 94, 'JTA Supermarket'],
        ['seventh', 7, 131, 'Xtra Foods'],
        ['eighth', 8, 174, 'PriceSmart Club'],
        ['ninth', 9, 79, 'Pennywise Cosmetics'],
        ['tenth', 10, 118, 'Charran Bookshop'],
        ['third', 3, 43, 'Rik Services'],
        ['fourth', 4, 69, 'MovieTowne'],
        ['fifth', 5, 103, 'Gulf City Mall'],
        ['sixth', 6, 44, 'Trincity Mall'],
        ['seventh', 7, 71, 'Westmall'],
        ['eighth', 8, 111, 'Long Circular Mall'],
        ['ninth', 9, 151, 'South Park Plaza'],
        ['tenth', 10, 197, 'C3 Centre'],
        ['third', 3, 19, 'East Gates Mall'],
        ['fourth', 4, 39, 'Price Plaza'],
        ['fifth', 5, 63, 'Mid Centre Mall'],
        ['sixth', 6, 95, 'Excellent City Centre'],
        ['seventh', 7, 129, 'Island Fresh Market'],
        ['eighth', 8, 169, 'Tropicana Bakery'],
        ['ninth', 9, 79, 'Kiss Baking Shop'],
        ['tenth', 10, 116, 'Sunrise Pharmacy'],
        ['third', 3, 43, 'Star Hardware'],
        ['fourth', 4, 70, 'Golden Crust Bakery'],
        ['fifth', 5, 103, 'Palm Tree Cafe'],
        ['sixth', 6, 45, 'Coral Reef Store'],
        ['seventh', 7, 75, 'Hummingbird Books'],
        ['eighth', 8, 106, 'Hibiscus Florist'],
        ['ninth', 9, 151, 'Savannah Ice Cream'],
        ['tenth', 10, 195, 'Caroni Green Market'],
        ['third', 3, 19, 'Tobago Craft Shop'],
        ['fourth', 4, 37, 'Maracas Snack Bar'],
        ['fifth', 5, 63, 'San Juan Mart'],
        ['sixth', 6, 91, 'Arima Food Basket'],
        ['seventh', 7, 127, 'Couva Mini Mart'],
        ['eighth', 8, 171, 'Siparia Grocer'],
        ['ninth', 9, 79, 'Chaguanas Toy Shop'],
        ['tenth', 10, 114, 'Curepe Bakery'],
        ['third', 3, 43, 'Tunapuna Sports Shop'],
        ['fourth', 4, 71, 'Belmont Corner Store'],
        ['fifth', 5, 103, 'Diego Martin Mart'],
        ['sixth', 6, 46, 'Penal Cash & Carry'],
        ['seventh', 7, 73, 'Mayaro Mart'],
      ],
      render([ord, k, total, shop]) {
        const ans = Math.floor(total / k);
        const rem = total % k;
        return {
          promptHtml: `<p class="q-text">Every ${ord} customer at ${shop} is given a prize. How many prizes are given out if ${total} customers enter the store?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${total} &divide; ${k} = <b>${ans}</b> remainder ${rem}, so ${ans} prizes are given out.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90],
      variants: [
        [5, 15, 'red', 'blue'], [6, 14, 'red', 'blue'], [9, 11, 'red', 'green'],
        [4, 16, 'red', 'yellow'], [7, 13, 'red', 'blue'], [8, 12, 'red', 'green'],
        [3, 17, 'red', 'blue'], [12, 13, 'red', 'yellow'], [9, 16, 'red', 'blue'],
        [15, 10, 'red', 'green'], [6, 19, 'red', 'blue'], [11, 14, 'red', 'yellow'],
        [8, 17, 'red', 'blue'], [10, 15, 'red', 'green'], [7, 18, 'red', 'blue'],
        [14, 11, 'red', 'yellow'],
        [2, 18, 'red', 'blue'],
        [3, 17, 'green', 'yellow'],
        [4, 16, 'blue', 'white'],
        [5, 15, 'yellow', 'black'],
        [6, 14, 'purple', 'orange'],
        [7, 13, 'red', 'green'],
        [8, 12, 'blue', 'yellow'],
        [9, 11, 'orange', 'white'],
        [10, 10, 'green', 'red'],
        [11, 9, 'black', 'red'],
        [12, 8, 'pink', 'blue'],
        [13, 7, 'red', 'white'],
        [14, 6, 'red', 'blue'],
        [15, 5, 'green', 'yellow'],
        [16, 4, 'blue', 'white'],
        [17, 3, 'yellow', 'black'],
        [18, 2, 'purple', 'orange'],
        [2, 23, 'red', 'green'],
        [3, 22, 'blue', 'yellow'],
        [4, 21, 'orange', 'white'],
        [5, 20, 'green', 'red'],
        [6, 19, 'black', 'red'],
        [7, 18, 'pink', 'blue'],
        [8, 17, 'red', 'white'],
        [10, 15, 'green', 'yellow'],
        [11, 14, 'blue', 'white'],
        [12, 13, 'yellow', 'black'],
        [13, 12, 'purple', 'orange'],
        [14, 11, 'red', 'green'],
        [15, 10, 'blue', 'yellow'],
        [16, 9, 'orange', 'white'],
        [17, 8, 'green', 'red'],
        [18, 7, 'black', 'red'],
        [19, 6, 'pink', 'blue'],
        [20, 5, 'red', 'white'],
        [21, 4, 'red', 'blue'],
        [22, 3, 'green', 'yellow'],
        [23, 2, 'blue', 'white'],
        [2, 38, 'yellow', 'black'],
        [4, 36, 'purple', 'orange'],
        [6, 34, 'red', 'green'],
        [8, 32, 'blue', 'yellow'],
        [10, 30, 'orange', 'white'],
        [12, 28, 'green', 'red'],
        [14, 26, 'black', 'red'],
      ],
      render([r, b, c1, c2]) {
        const tot = r + b;
        const ans = Math.round((r / tot) * 100);
        return {
          promptHtml: `<p class="q-text">What per cent of the marbles in the bag below are ${c1}?</p>`,
          diagramHtml: `<svg viewBox="0 0 180 128" width="160" height="114" aria-label="Bag of marbles">
            <path d="M55 24 Q65 12 78 22 Q90 12 102 22 Q115 12 125 24 L106 38 Q138 56 134 94 Q130 118 90 118 Q50 118 46 94 Q42 56 74 38 Z" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <path d="M72 38 Q90 44 108 38" fill="none" stroke="#111" stroke-width="1.4"/>
            <text x="90" y="66" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">Marbles</text>
            <text x="90" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${r} ${c1}</text>
            <text x="90" y="102" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5">${b} ${c2}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}%</b> — Total marbles = ${r} + ${b} = ${tot}. (${r} / ${tot}) &times; 100% = <b>${ans}%</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [17, 73],
      variants: [
        ['Jamie', 1.20, 'Josh', 2.50], ['Kira', 2.35, 'Sam', 1.45],
        ['Aiden', 3.40, 'Maya', 2.25], ['Nia', 1.75, 'Liam', 3.15],
        ['Devon', 4.30, 'Zoe', 2.60], ['Tia', 2.85, 'Cole', 1.55],
        ['Rishi', 3.10, 'Pia', 4.45], ['Jada', 1.65, 'Noah', 2.75],
        ['Kofi', 5.20, 'Lana', 2.35], ['Sita', 2.45, 'Raj', 3.30],
        ['Omar', 1.90, 'Ina', 4.25], ['Bria', 3.65, 'Theo', 2.80],
        ['Lila', 4.15, 'Max', 3.40], ['Gabe', 2.55, 'Eva', 4.65],
        ['Tara', 3.80, 'Eli', 2.45], ['Nina', 1.40, 'Leo', 5.35],
        ['Aarav', 1.25, 'Jahlil', 1.15],
        ['Aiden', 2.1, 'Jason', 2.3],
        ['Aleah', 2.95, 'Jocelyn', 3.45],
        ['Amir', 3.8, 'John', 4.6],
        ['Anjali', 4.65, 'Josh', 5.75],
        ['Asha', 5.5, 'Kaia', 6.9],
        ['Caleb', 6.35, 'Kavita', 8.05],
        ['Chantal', 7.2, 'Kerry', 1.7],
        ['Cindy', 8.05, 'Kiran', 2.85],
        ['Darius', 1.9, 'Kyle', 4],
        ['Dinesh', 2.75, 'Leah', 5.15],
        ['Eli', 3.6, 'Liam', 6.3],
        ['Eva', 4.45, 'Lucas', 7.45],
        ['Farah', 5.3, 'Marcus', 8.6],
        ['Gabe', 6.15, 'Mateo', 2.25],
        ['Hannah', 7, 'Maya', 3.4],
        ['Ina', 7.85, 'Micah', 4.55],
        ['Jack', 1.7, 'Nadia', 5.7],
        ['Jaden', 2.55, 'Nathan', 6.85],
        ['Jamie', 3.4, 'Nia', 8],
        ['Jayden', 4.25, 'Nina', 1.65],
        ['Joel', 5.1, 'Noah', 2.8],
        ['Jordan', 5.95, 'Orville', 3.95],
        ['Kadeem', 6.8, 'Patrice', 5.1],
        ['Kamal', 7.65, 'Peter', 6.25],
        ['Keisha', 1.5, 'Priya', 7.4],
        ['Kira', 2.35, 'Rakesh', 8.55],
        ['Kofi', 3.2, 'Rhea', 2.2],
        ['Lana', 4.05, 'Rishi', 3.35],
        ['Leo', 4.9, 'Ruth', 4.5],
        ['Lila', 5.75, 'Sally', 5.65],
        ['Malik', 6.6, 'Sana', 6.8],
        ['Mark', 7.45, 'Shane', 7.95],
        ['Max', 1.3, 'Sita', 1.6],
        ['Meera', 2.15, 'Stefan', 2.75],
        ['Mike', 3, 'Tariq', 3.9],
        ['Naomi', 3.85, 'Theo', 5.05],
        ['Neal', 4.7, 'Tristan', 6.2],
        ['Nikhil', 5.55, 'Vidya', 7.35],
        ['Nisha', 6.4, 'Yasmin', 8.5],
        ['Omar', 7.25, 'Zara', 2.15],
        ['Pat', 8.1, 'Zuri', 3.3],
        ['Paul', 1.95, 'Aditi', 4.45],
        ['Pia', 2.8, 'Akeem', 5.6],
        ['Raj', 3.65, 'Amara', 6.75],
      ],
      render([n1, a, n2, b]) {
        const ans = Number((a + b).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${n1} has $${a.toFixed(2)} and ${n2} has $${b.toFixed(2)}. How much money do they have <b>ALTOGETHER</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — $${a.toFixed(2)} + $${b.toFixed(2)} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [147],
      variants: [
        [7, 7], [6, 5], [5, 7], [8, 4], [6, 6], [4, 7], [7, 5], [5, 6],
        [8, 6], [7, 4], [6, 8], [4, 6], [5, 5], [8, 5], [7, 6], [6, 4],
        [3, 3],
        [3, 4],
        [3, 5],
        [3, 6],
        [3, 7],
        [3, 8],
        [3, 9],
        [3, 10],
        [4, 3],
        [4, 4],
        [4, 5],
        [4, 8],
        [4, 9],
        [4, 10],
        [5, 3],
        [5, 4],
        [5, 8],
        [5, 9],
        [5, 10],
        [6, 3],
        [6, 7],
        [6, 9],
        [6, 10],
        [7, 3],
        [7, 8],
        [7, 9],
        [7, 10],
        [8, 3],
        [8, 7],
        [8, 8],
        [8, 9],
        [8, 10],
        [9, 3],
        [9, 4],
        [9, 5],
        [9, 6],
        [9, 7],
        [9, 8],
        [9, 9],
        [9, 10],
        [10, 3],
        [10, 4],
        [10, 5],
        [10, 6],
        [10, 7],
      ],
      render([v, h]) {
        const s = 22, ox = 16, oy = 12;
        let rects = '';
        for (let r = 0; r < v; r++) {
          rects += `<rect x="${ox}" y="${oy + r * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        }
        for (let c = 1; c < h; c++) {
          rects += `<rect x="${ox + c * s}" y="${oy + (v - 1) * s}" width="${s}" height="${s}" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
        }
        const ans = v + h - 1;
        const svgW = ox * 2 + h * s, svgH = oy * 2 + v * s;
        return {
          promptHtml: '<p class="q-text">In the shape below the side of each square measures 1 cm. What is the area of the shape?</p>',
          diagramHtml: `<svg viewBox="0 0 ${svgW} ${svgH}" width="${svgW}" height="${svgH}" aria-label="L-shape on 1 cm grid">${rects}</svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Count the 1 cm&sup2; squares: ${v} in the vertical arm + ${h - 1} more in the bottom arm = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'number', unit: 'cm',
      syllabusObj: [133],
      variants: [
        [6.2], [5.8], [7.3], [4.7], [8.1], [3.9], [6.7], [5.2],
        [7.8], [4.3], [8.6], [6.4], [5.1], [7.2], [3.8], [8.3],
        [1.8],
        [1.9],
        [2.1],
        [2.2],
        [2.3],
        [2.4],
        [2.6],
        [2.7],
        [2.8],
        [2.9],
        [3.1],
        [3.2],
        [3.3],
        [3.4],
        [3.6],
        [3.7],
        [4.1],
        [4.2],
        [4.4],
        [4.6],
        [4.8],
        [4.9],
        [5.3],
        [5.4],
        [5.6],
        [5.7],
        [5.9],
        [6.1],
        [6.3],
        [6.6],
        [6.8],
        [6.9],
        [7.1],
        [7.4],
        [7.6],
        [7.7],
        [7.9],
        [8.2],
        [8.4],
        [8.7],
        [8.8],
        [8.9],
        [9.1],
        [9.2],
        [9.3],
      ],
      render([len]) {
        const ans = Math.round(len);
        const pxPerCm = 34, ox = 20, maxCm = 10;
        let ticks = '', labels = '';
        for (let h = 0; h <= maxCm * 2; h++) {
          const x = ox + h * (pxPerCm / 2);
          const isCm = h % 2 === 0;
          ticks += `<line x1="${x}" y1="48" x2="${x}" y2="${isCm ? 62 : 56}" stroke="#111" stroke-width="${isCm ? 1.3 : 1}"/>`;
          if (isCm && h > 0 && h < maxCm * 2) {
            labels += `<text x="${x}" y="76" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${h / 2}</text>`;
          }
        }
        const tipX = ox + len * pxPerCm;
        const bodyEnd = tipX - 24;
        return {
          promptHtml: '<p class="q-text">State the length of the pencil to the <b>NEAREST</b> centimetre.</p>',
          diagramHtml: `<svg viewBox="0 0 465 92" width="430" height="85" aria-label="Pencil above centimetre ruler">
            <!-- Pencil starting at 0 cm -->
            <rect x="${ox}" y="20" width="12" height="16" rx="4" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
            <rect x="${ox + 12}" y="20" width="10" height="16" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>
            <rect x="${ox + 22}" y="20" width="${(bodyEnd - ox - 22).toFixed(1)}" height="16" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="${ox + 22}" y1="25" x2="${bodyEnd.toFixed(1)}" y2="25" stroke="#111" stroke-width="0.9"/>
            <line x1="${ox + 22}" y1="31" x2="${bodyEnd.toFixed(1)}" y2="31" stroke="#111" stroke-width="0.9"/>
            <polygon points="${bodyEnd.toFixed(1)},20 ${tipX.toFixed(1)},28 ${bodyEnd.toFixed(1)},36" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <polygon points="${(tipX - 7).toFixed(1)},25.6 ${tipX.toFixed(1)},28 ${(tipX - 7).toFixed(1)},30.4" fill="#111"/>
            <!-- Centimetre rule -->
            <rect x="${ox}" y="48" width="${maxCm * pxPerCm}" height="34" fill="#fff" stroke="#111" stroke-width="1.4"/>
            ${ticks}${labels}
            <text x="${ox + maxCm * pxPerCm + 10}" y="70" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">Centimetre rule</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm</b> — The pencil runs from 0 cm to ${len.toFixed(1)} cm, which rounds to <b>${ans} cm</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'cm³',
      syllabusObj: [160],
      variants: [
        [5], [4], [6], [3], [7], [8], [9], [10],
        [2], [11], [12], [15], [14], [13], [20], [16],
        [1],
        [17],
        [18],
        [19],
        [21],
        [22],
        [23],
        [24],
        [25],
        [26],
        [27],
        [28],
        [29],
        [30],
        [31],
        [32],
        [33],
        [34],
        [35],
        [36],
        [37],
        [38],
        [39],
        [40],
        [41],
        [42],
        [43],
        [44],
        [45],
        [46],
        [47],
        [48],
        [49],
        [50],
        [51],
        [52],
        [53],
        [54],
        [55],
        [56],
        [60],
        [70],
        [80],
        [90],
        [100],
      ],
      render([side]) {
        const ans = side * side * side;
        return {
          promptHtml: '<p class="q-text">Calculate the volume of the cube below.</p>',
          diagramHtml: `<svg viewBox="0 0 190 156" width="175" height="144" aria-label="Cube of side ${side} cm">
            <text x="72" y="18" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">${side} cm</text>
            <rect x="26" y="24" width="84" height="84" fill="none" stroke="#111" stroke-width="1.5"/>
            <rect x="64" y="54" width="84" height="84" fill="none" stroke="#111" stroke-width="1.5"/>
            <line x1="26" y1="24" x2="64" y2="54" stroke="#111" stroke-width="1.4"/>
            <line x1="110" y1="24" x2="148" y2="54" stroke="#111" stroke-width="1.4"/>
            <line x1="26" y1="108" x2="64" y2="138" stroke="#111" stroke-width="1.4"/>
            <line x1="110" y1="108" x2="148" y2="138" stroke="#111" stroke-width="1.4"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup3;</b> — Volume = side &times; side &times; side = ${side} &times; ${side} &times; ${side} = <b>${ans} cm&sup3;</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [164, 165],
      variants: [
        ['Pumpkin', 1.5, 'Watermelon', 1358],
        ['Melon', 1.2, 'Pawpaw', 1450],
        ['Pineapple', 1.8, 'Cabbage', 1650],
        ['Squash', 2.1, 'Pumpkin', 2350],
        ['Watermelon', 2.5, 'Breadfruit', 2180],
        ['Yam', 1.4, 'Dasheen', 1620],
        ['Coconut', 1.3, 'Pineapple', 1150],
        ['Pumpkin', 1.7, 'Melon', 1890],
        ['Breadfruit', 2.2, 'Yam', 1950],
        ['Cabbage', 1.1, 'Cauliflower', 1240],
        ['Pawpaw', 1.6, 'Watermelon', 1480],
        ['Dasheen', 2.4, 'Squash', 2650],
        ['Melon', 1.9, 'Pumpkin', 1720],
        ['Yam', 1.25, 'Coconut', 1340],
        ['Watermelon', 3.1, 'Pumpkin', 2980],
        ['Pineapple', 1.45, 'Pawpaw', 1390],
        ['Pumpkin', 0.9, 'Watermelon', 820],
        ['Melon', 1.05, 'Pawpaw', 1175],
        ['Pineapple', 1.15, 'Cabbage', 980],
        ['Squash', 1.3, 'Breadfruit', 1515],
        ['Yam', 1.45, 'Dasheen', 1190],
        ['Coconut', 1.6, 'Melon', 1680],
        ['Cassava', 1.7, 'Eddoes', 1575],
        ['Christophene', 1.85, 'Sweet Potato', 2020],
        ['Soursop', 2, 'Jackfruit', 1785],
        ['Mango bag', 2.1, 'Orange bag', 2360],
        ['Banana hand', 2.25, 'Plantain hand', 2170],
        ['Papaya', 2.4, 'Cantaloupe', 2525],
        ['Honeydew', 2.5, 'Pumpkin', 2330],
        ['Grapefruit bag', 2.65, 'Lime bag', 2865],
        ['Guava basket', 2.8, 'Plum basket', 2540],
        ['Pumpkin', 2.95, 'Watermelon', 3030],
        ['Melon', 3.05, 'Pawpaw', 2925],
        ['Pineapple', 3.2, 'Cabbage', 3370],
        ['Squash', 3.35, 'Breadfruit', 3135],
        ['Yam', 3.45, 'Dasheen', 3710],
        ['Coconut', 3.6, 'Melon', 3520],
        ['Cassava', 0.95, 'Eddoes', 1075],
        ['Christophene', 1.05, 'Sweet Potato', 880],
        ['Soursop', 1.2, 'Jackfruit', 1415],
        ['Mango bag', 1.35, 'Orange bag', 1090],
        ['Banana hand', 1.5, 'Plantain hand', 1580],
        ['Papaya', 1.6, 'Cantaloupe', 1475],
        ['Honeydew', 1.75, 'Pumpkin', 1920],
        ['Grapefruit bag', 1.9, 'Lime bag', 1685],
        ['Guava basket', 2, 'Plum basket', 2260],
        ['Pumpkin', 2.15, 'Watermelon', 2070],
        ['Melon', 2.3, 'Pawpaw', 2425],
        ['Pineapple', 2.4, 'Cabbage', 2230],
        ['Squash', 2.55, 'Breadfruit', 2765],
        ['Yam', 2.7, 'Dasheen', 2440],
        ['Coconut', 2.85, 'Melon', 2930],
        ['Cassava', 2.95, 'Eddoes', 2825],
        ['Christophene', 3.1, 'Sweet Potato', 3270],
        ['Soursop', 3.25, 'Jackfruit', 3035],
        ['Mango bag', 3.35, 'Orange bag', 3610],
        ['Banana hand', 3.5, 'Plantain hand', 3420],
        ['Papaya', 3.65, 'Cantaloupe', 3775],
        ['Honeydew', 0.95, 'Pumpkin', 780],
        ['Grapefruit bag', 1.1, 'Lime bag', 1315],
        ['Guava basket', 1.25, 'Plum basket', 990],
      ],
      render([f1, kg1, f2, g2]) {
        const g1 = Math.round(kg1 * 1000);
        const ans = g1 > g2 ? f1 : f2;
        return {
          promptHtml: '<p class="q-text">Which of the two fruits/items below has the <b>GREATER</b> mass?</p>',
          diagramHtml: `<svg viewBox="0 0 320 132" width="300" height="124" aria-label="Comparing masses">
            <!-- Left item -->
            <ellipse cx="82" cy="54" rx="46" ry="38" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <ellipse cx="82" cy="54" rx="28" ry="38" fill="none" stroke="#111" stroke-width="1.1"/>
            <ellipse cx="82" cy="54" rx="12" ry="38" fill="none" stroke="#111" stroke-width="1.1"/>
            <path d="M78 16 Q82 4 92 8 L88 18 Z" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
            <text x="82" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${kg1} kg</text>
            <text x="82" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${f1}</text>
            <!-- Right item -->
            <circle cx="236" cy="54" r="38" fill="#fff" stroke="#111" stroke-width="1.5"/>
            <path d="M212 24 Q220 54 212 84 M228 17 Q236 54 228 91 M244 17 Q252 54 244 91 M260 24 Q266 54 260 84" fill="none" stroke="#666" stroke-width="3" stroke-dasharray="6,3"/>
            <path d="M234 16 Q240 6 248 12" fill="none" stroke="#111" stroke-width="1.5"/>
            <text x="236" y="108" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${g2} g</text>
            <text x="236" y="124" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${f2}</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Convert to grams: ${f1} = ${kg1} &times; 1000 = ${g1} g vs ${f2} = ${g2} g. Since ${Math.max(g1, g2)} g &gt; ${Math.min(g1, g2)} g, <b>${ans}</b> has the greater mass.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'unordered_pair',
      syllabusObj: [14, 15],
      variants: [
        ['Cindy', 100, [20, 20, 20, 10, 5], [20, 5]],
        ['Rhea', 100, [20, 20, 10, 10, 10], [20, 10]],
        ['Devon', 100, [20, 10, 10, 10, 10], [20, 20]],
        ['Tasha', 100, [20, 20, 20, 20, 5], [10, 5]],
        ['Kiran', 100, [20, 20, 10, 20, 20], [5, 5]],
        ['Maya', 100, [20, 20, 20, 10, 10], [10, 10]],
        ['Liam', 100, [20, 10, 5, 5, 5], [50, 5]],
        ['Zoe', 100, [10, 10, 10, 5, 5], [50, 10]],
        ['Noah', 100, [10, 5, 5, 5, 5], [50, 20]],
        ['Sita', 50, [10, 10, 5, 5, 5], [10, 5]],
        ['Omar', 50, [10, 5, 5, 5, 5], [10, 10]],
        ['Pia', 50, [5, 5, 5, 5, 5], [20, 5]],
        ['Kyle', 100, [50, 20, 10, 5, 5], [5, 5]],
        ['Nia', 100, [50, 10, 5, 5, 5], [20, 5]],
        ['Raj', 100, [50, 5, 5, 5, 5], [20, 10]],
        ['Jada', 100, [50, 10, 10, 10, 5], [10, 5]],
        ['Amara', 85, [20, 20, 10, 5, 5], [20, 5]],
        ['Anjali', 135, [50, 20, 20, 10, 10], [20, 5]],
        ['Bria', 160, [50, 50, 20, 10, 5], [20, 5]],
        ['Chantal', 85, [20, 10, 10, 10, 5], [20, 10]],
        ['Cole', 61, [10, 10, 5, 5, 1], [20, 10]],
        ['Dinesh', 125, [50, 20, 10, 10, 5], [20, 10]],
        ['Elijah', 120, [20, 20, 20, 10, 10], [20, 20]],
        ['Farah', 195, [100, 20, 20, 10, 5], [20, 20]],
        ['Gail', 230, [100, 50, 20, 10, 10], [20, 20]],
        ['Ina', 115, [50, 20, 20, 5, 5], [10, 5]],
        ['Jada', 70, [20, 20, 5, 5, 5], [10, 5]],
        ['Jamie', 55, [10, 10, 10, 5, 5], [10, 5]],
        ['Jocelyn', 90, [50, 10, 10, 5, 5], [5, 5]],
        ['Jordan', 51, [20, 10, 5, 5, 1], [5, 5]],
        ['Kaia', 135, [50, 50, 10, 10, 5], [5, 5]],
        ['Keisha', 80, [20, 20, 10, 5, 5], [10, 10]],
        ['Kiran', 130, [50, 20, 20, 10, 10], [10, 10]],
        ['Lana', 155, [50, 50, 20, 10, 5], [10, 10]],
        ['Liam', 110, [20, 10, 10, 10, 5], [50, 5]],
        ['Malik', 86, [10, 10, 5, 5, 1], [50, 5]],
        ['Mateo', 150, [50, 20, 10, 10, 5], [50, 5]],
        ['Meera', 140, [20, 20, 20, 10, 10], [50, 10]],
        ['Nadia', 215, [100, 20, 20, 10, 5], [50, 10]],
        ['Neal', 250, [100, 50, 20, 10, 10], [50, 10]],
        ['Nina', 170, [50, 20, 20, 5, 5], [50, 20]],
        ['Omar', 125, [20, 20, 5, 5, 5], [50, 20]],
        ['Patrice', 110, [10, 10, 10, 5, 5], [50, 20]],
        ['Pia', 180, [50, 10, 10, 5, 5], [50, 50]],
        ['Rakesh', 141, [20, 10, 5, 5, 1], [50, 50]],
        ['Ria', 225, [50, 50, 10, 10, 5], [50, 50]],
        ['Ruth', 180, [20, 20, 10, 5, 5], [100, 20]],
        ['Sam', 230, [50, 20, 20, 10, 10], [100, 20]],
        ['Shane', 255, [50, 50, 20, 10, 5], [100, 20]],
        ['Sonia', 165, [20, 10, 10, 10, 5], [100, 10]],
        ['Tariq', 141, [10, 10, 5, 5, 1], [100, 10]],
        ['Tia', 205, [50, 20, 10, 10, 5], [100, 10]],
        ['Vidya', 185, [20, 20, 20, 10, 10], [100, 5]],
        ['Zane', 260, [100, 20, 20, 10, 5], [100, 5]],
        ['Zuri', 295, [100, 50, 20, 10, 10], [100, 5]],
        ['Aiden', 250, [50, 20, 20, 5, 5], [100, 50]],
        ['Amara', 205, [20, 20, 5, 5, 5], [100, 50]],
        ['Anjali', 190, [10, 10, 10, 5, 5], [100, 50]],
        ['Bria', 101, [50, 10, 10, 5, 5], [20, 1]],
        ['Chantal', 62, [20, 10, 5, 5, 1], [20, 1]],
        ['Cole', 146, [50, 50, 10, 10, 5], [20, 1]],
      ],
      render([name, total, marked, [u1, u2]]) {
        const sumM = marked.reduce((a, b) => a + b, 0);
        const rem = total - sumM;
        const notes = [
          { x: 24, y: 18, rot: -10, txt: `$${marked[0]}.` },
          { x: 22, y: 66, rot: 4, txt: '$' },
          { x: 26, y: 112, rot: -6, txt: `$${marked[1]}.` },
          { x: 132, y: 34, rot: 2, txt: `$${marked[2]}.` },
          { x: 126, y: 100, rot: -14, txt: `$${marked[3]}.` },
          { x: 236, y: 24, rot: 14, txt: '$' },
          { x: 232, y: 98, rot: 12, txt: `$${marked[4]}.` },
        ];
        const billsSvg = notes.map((n) => `
          <g transform="translate(${n.x},${n.y}) rotate(${n.rot})">
            <rect x="0" y="0" width="84" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="42" y="24" text-anchor="middle" font-family="Times New Roman, serif" font-size="15" font-weight="700">${n.txt}</text>
          </g>`).join('');
        return {
          promptHtml: `<p class="q-text">${name} saves $${total} in a &lsquo;cash-pan&rsquo;. Write in the values of the two unmarked T&amp;T notes (enter the two dollar values, e.g. 20 and 5).</p>`,
          diagramHtml: `<svg viewBox="0 0 346 168" width="330" height="160" aria-label="Cash-pan notes">
            <rect x="4" y="4" width="338" height="160" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${billsSvg}
          </svg>`,
          answer: [String(u1), String(u2)],
          solutionHtml: `<b>Answer: $${u1} and $${u2}</b> — Marked notes total $${marked.join(' + $')} = $${sumM}. Remaining = $${total} &minus; $${sumM} = $${rem}, which is made by <b>$${u1}</b> and <b>$${u2}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [79],
      variants: [
        ['Mike', 13.89, 'Neal', 13.01], ['Kerry', 12.45, 'Devon', 12.54],
        ['Asha', 14.20, 'Ria', 14.08], ['Liam', 11.95, 'Noah', 12.04],
        ['Zara', 15.12, 'Maya', 15.09], ['Tariq', 13.34, 'Omar', 13.43],
        ['Sita', 14.78, 'Priya', 14.69], ['Kyle', 12.80, 'Jaden', 12.08],
        ['Nia', 13.65, 'Tia', 13.56], ['Ravi', 11.88, 'Raj', 11.92],
        ['Bria', 14.41, 'Lana', 14.14], ['Cole', 12.73, 'Max', 12.69],
        ['Eva', 15.05, 'Ina', 14.98], ['Gabe', 13.22, 'Theo', 13.19],
        ['Lila', 14.30, 'Nina', 14.03], ['Leo', 12.16, 'Sam', 12.61],
        ['Asha', 11.01, 'Kerry', 11.1],
        ['Caleb', 12.82, 'Kiran', 12.28],
        ['Chantal', 13.3, 'Kyle', 13.03],
        ['Cindy', 14.4, 'Leah', 14.04],
        ['Darius', 15.58, 'Liam', 15.85],
        ['Dinesh', 16.06, 'Lucas', 16.6],
        ['Eli', 11.07, 'Marcus', 11.7],
        ['Farah', 13.9, 'Maya', 13.09],
        ['Gabe', 14.1, 'Micah', 14.01],
        ['Hannah', 15.28, 'Nadia', 15.82],
        ['Ina', 16.03, 'Nathan', 16.3],
        ['Jack', 11.04, 'Nia', 11.4],
        ['Jaden', 12.85, 'Nina', 12.58],
        ['Jamie', 13.6, 'Noah', 13.06],
        ['Jayden', 14.7, 'Orville', 14.07],
        ['Jordan', 16.09, 'Peter', 16.9],
        ['Kadeem', 11.01, 'Priya', 11.1],
        ['Kamal', 12.82, 'Rakesh', 12.28],
        ['Keisha', 13.3, 'Rhea', 13.03],
        ['Kira', 14.4, 'Rishi', 14.04],
        ['Kofi', 15.58, 'Ruth', 15.85],
        ['Lana', 16.06, 'Sally', 16.6],
        ['Leo', 11.07, 'Sana', 11.7],
        ['Malik', 13.9, 'Sita', 13.09],
        ['Mark', 14.1, 'Stefan', 14.01],
        ['Max', 15.28, 'Tariq', 15.82],
        ['Meera', 16.03, 'Theo', 16.3],
        ['Mike', 11.04, 'Tristan', 11.4],
        ['Naomi', 12.85, 'Vidya', 12.58],
        ['Neal', 13.6, 'Yasmin', 13.06],
        ['Nikhil', 14.7, 'Zara', 14.07],
        ['Omar', 16.09, 'Aditi', 16.9],
        ['Pat', 11.01, 'Akeem', 11.1],
        ['Paul', 12.82, 'Amara', 12.28],
        ['Pia', 13.3, 'Anand', 13.03],
        ['Raj', 14.4, 'Arianna', 14.04],
        ['Ravi', 15.58, 'Bria', 15.85],
        ['Ria', 16.06, 'Carl', 16.6],
        ['Rohan', 11.07, 'Chloe', 11.7],
        ['Sam', 13.9, 'Devon', 13.09],
        ['Selena', 14.1, 'Elena', 14.01],
        ['Shania', 15.28, 'Elijah', 15.82],
        ['Sonia', 16.03, 'Faith', 16.3],
        ['Tara', 11.04, 'Fred', 11.4],
        ['Tasha', 12.85, 'Gail', 12.58],
      ],
      render([n1, t1, n2, t2]) {
        const ans = t1 < t2 ? n1 : n2;
        return {
          promptHtml: `<p class="q-text">On Sports Day, ${n1} runs 100 metres in ${t1.toFixed(2)} seconds and ${n2} runs the same distance in ${t2.toFixed(2)} seconds. Who is the <b>FASTER</b> runner?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The shorter time is faster: ${Math.min(t1, t2).toFixed(2)} s &lt; ${Math.max(t1, t2).toFixed(2)} s, so <b>${ans}</b> is faster.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ['drum', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['die', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['shoebox', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['party hat', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['football', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['tin can', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['camping tent', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['Egyptian pyramid', 'sqpyramid', 'Square-based pyramid', /^(a\s+)?(square[\s-]*based\s+)?pyramid$/i],
        ['ice-cream cone', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['brick', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['sugar cube', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['marble', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['water pipe', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['cereal box', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['traffic cone', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['chocolate bar box', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['battery', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['soup can', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['piece of chalk', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['candle', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['rolling pin', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['bamboo joint', 'cylinder', 'Cylinder', /^(a\s+)?cylinder$/i],
        ['Rubik\'s cube', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['ice cube', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['wooden alphabet block', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['gift cube', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['bouillon cube', 'cube', 'Cube', /^(a\s+)?cube$/i],
        ['matchbox', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['textbook', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['tissue box', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['shipping container', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['bar of soap', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['lunch box', 'cuboid', 'Cuboid', /^(a\s+)?(cuboid|rectangular\s+prism)$/i],
        ['funnel', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['megaphone', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['snow-cone cup', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['wizard hat', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['spinning top tip', 'cone', 'Cone', /^(a\s+)?cone$/i],
        ['cricket ball', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['basketball', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['tennis ball', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['world globe', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['beach ball', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['netball', 'sphere', 'Sphere', /^(a\s+)?sphere$/i],
        ['glass prism', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['wooden door wedge', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['roof frame', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['desk nameplate', 'triprism', 'Triangular prism', /^(a\s+)?triangular\s+prism$/i],
        ['glass paperweight pyramid', 'sqpyramid', 'Square-based pyramid', /^(a\s+)?(square[\s-]*based\s+)?pyramid$/i],
        ['temple monument', 'sqpyramid', 'Square-based pyramid', /^(a\s+)?(square[\s-]*based\s+)?pyramid$/i],
        ['square tent roof', 'sqpyramid', 'Square-based pyramid', /^(a\s+)?(square[\s-]*based\s+)?pyramid$/i],
        ['stone obelisk cap', 'sqpyramid', 'Square-based pyramid', /^(a\s+)?(square[\s-]*based\s+)?pyramid$/i],
        ['tetrahedron milk carton', 'tripyramid', 'Triangular-based pyramid', /^(a\s+)?(triangular[\s-]*based\s+pyramid|tetrahedron)$/i],
        ['four-sided gaming die', 'tripyramid', 'Triangular-based pyramid', /^(a\s+)?(triangular[\s-]*based\s+pyramid|tetrahedron)$/i],
        ['crystal tetrahedron', 'tripyramid', 'Triangular-based pyramid', /^(a\s+)?(triangular[\s-]*based\s+pyramid|tetrahedron)$/i],
        ['unsharpened wooden pencil', 'hexprism', 'Hexagonal prism', /^(a\s+)?hexagonal\s+prism$/i],
        ['metal hex nut', 'hexprism', 'Hexagonal prism', /^(a\s+)?hexagonal\s+prism$/i],
        ['honeycomb cell', 'hexprism', 'Hexagonal prism', /^(a\s+)?hexagonal\s+prism$/i],
        ['mixing bowl', 'hemisphere', 'Hemisphere', /^(a\s+)?hemisphere$/i],
        ['igloo dome', 'hemisphere', 'Hemisphere', /^(a\s+)?hemisphere$/i],
        ['half-orange', 'hemisphere', 'Hemisphere', /^(a\s+)?hemisphere$/i],
      ],
      render([obj, kind, label, re]) {
        const svgs = {
          cylinder: `<svg viewBox="0 0 130 136" width="118" height="124"><ellipse cx="65" cy="24" rx="34" ry="11" fill="#fff" stroke="#111" stroke-width="1.6"/><line x1="31" y1="24" x2="31" y2="108" stroke="#111" stroke-width="1.6"/><line x1="99" y1="24" x2="99" y2="108" stroke="#111" stroke-width="1.6"/><path d="M31 108 A34 11 0 0 0 99 108" fill="none" stroke="#111" stroke-width="1.6"/><path d="M31 52 A34 9 0 0 0 99 52" fill="none" stroke="#111" stroke-width="1.2"/><path d="M31 80 A34 9 0 0 0 99 80" fill="none" stroke="#111" stroke-width="1.2"/></svg>`,
          cube: `<svg viewBox="0 0 130 124" width="118" height="112"><polygon points="24,42 84,42 84,102 24,102" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="24,42 50,18 110,18 84,42" fill="#f3f4f6" stroke="#111" stroke-width="1.6"/><polygon points="84,42 110,18 110,78 84,102" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/></svg>`,
          cuboid: `<svg viewBox="0 0 160 116" width="146" height="106"><polygon points="18,44 112,44 112,96 18,96" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="18,44 46,20 140,20 112,44" fill="#f3f4f6" stroke="#111" stroke-width="1.6"/><polygon points="112,44 140,20 140,72 112,96" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/></svg>`,
          cone: `<svg viewBox="0 0 130 130" width="118" height="118"><polygon points="65,16 26,104 104,104" fill="#fff" stroke="#111" stroke-width="1.6"/><ellipse cx="65" cy="104" rx="39" ry="12" fill="#f3f4f6" stroke="#111" stroke-width="1.6"/></svg>`,
          sphere: `<svg viewBox="0 0 126 126" width="114" height="114"><circle cx="63" cy="63" r="46" fill="#fff" stroke="#111" stroke-width="1.6"/><ellipse cx="63" cy="63" rx="46" ry="15" fill="none" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/></svg>`,
          triprism: `<svg viewBox="0 0 160 116" width="146" height="106"><polygon points="22,94 64,26 106,94" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="64,26 106,94 144,74 102,12" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/></svg>`,
          sqpyramid: `<svg viewBox="0 0 140 126" width="128" height="116"><polygon points="70,14 22,98 84,110" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="70,14 84,110 120,86" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/><line x1="22" y1="98" x2="58" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="58" y1="74" x2="120" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/><line x1="70" y1="14" x2="58" y2="74" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          tripyramid: `<svg viewBox="0 0 140 126" width="128" height="116"><polygon points="70,14 22,96 76,110" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="70,14 76,110 118,86" fill="#e5e7eb" stroke="#111" stroke-width="1.6"/><line x1="22" y1="96" x2="118" y2="86" stroke="#111" stroke-width="1.1" stroke-dasharray="4,3"/></svg>`,
          hexprism: `<svg viewBox="0 0 164 116" width="150" height="106"><polygon points="24,40 44,24 72,24 92,40 72,94 44,94" fill="#fff" stroke="#111" stroke-width="1.6"/><polygon points="44,24 72,24 116,14 88,14" fill="#f3f4f6" stroke="#111" stroke-width="1.5"/><polygon points="72,24 92,40 136,30 116,14" fill="#e5e7eb" stroke="#111" stroke-width="1.5"/><polygon points="92,40 72,94 116,84 136,30" fill="#d1d5db" stroke="#111" stroke-width="1.5"/></svg>`,
          hemisphere: `<svg viewBox="0 0 136 106" width="124" height="96"><path d="M20 72 A48 48 0 0 1 116 72 Z" fill="#fff" stroke="#111" stroke-width="1.6"/><ellipse cx="68" cy="72" rx="48" ry="14" fill="#f3f4f6" stroke="#111" stroke-width="1.6"/></svg>`,
        };
        return {
          promptHtml: `<p class="q-text">What is the name of the solid that the ${obj} below <b>BEST</b> represents?</p>`,
          diagramHtml: svgs[kind],
          answer: [re],
          sampleText: label,
          solutionHtml: `<b>Answer: ${label}</b> — A ${obj} has the geometric shape of a <b>${label}</b>.`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        [3, 'three', 'x'], [4, 'four', 'x'], [5, 'five', 'y'], [6, 'six', 'x'],
        [8, 'eight', 'a'], [9, 'nine', 'p'], [10, 'ten', 'm'], [12, 'twelve', 'k'],
        [15, 'fifteen', 'n'], [18, 'eighteen', 'b'], [20, 'twenty', 'r'], [2, 'two', 'x'],
        [6, 'six', 'w'], [8, 'eight', 'z'], [9, 'nine', 'd'], [12, 'twelve', 't'],
        [24, 'twenty-four', 'x'],
        [3, 'three', 'a', 2],
        [4, 'four', 'b', 3],
        [5, 'five', 'c', 2],
        [5, 'five', 'd', 3],
        [5, 'five', 'e', 4],
        [6, 'six', 'f', 2],
        [6, 'six', 'g', 5],
        [8, 'eight', 'h', 2],
        [8, 'eight', 'k', 3],
        [8, 'eight', 'm', 5],
        [8, 'eight', 'n', 7],
        [9, 'nine', 'p', 2],
        [9, 'nine', 'q', 4],
        [9, 'nine', 'r', 5],
        [9, 'nine', 's', 7],
        [10, 'ten', 't', 2],
        [10, 'ten', 'u', 3],
        [10, 'ten', 'v', 4],
        [10, 'ten', 'w', 6],
        [10, 'ten', 'x', 7],
        [10, 'ten', 'y', 9],
        [12, 'twelve', 'z', 2],
        [12, 'twelve', 'a', 3],
        [12, 'twelve', 'b', 4],
        [12, 'twelve', 'c', 5],
        [12, 'twelve', 'd', 7],
        [12, 'twelve', 'e', 8],
        [12, 'twelve', 'f', 11],
        [15, 'fifteen', 'g', 2],
        [15, 'fifteen', 'h', 3],
        [15, 'fifteen', 'k', 4],
        [15, 'fifteen', 'm', 5],
        [15, 'fifteen', 'n', 7],
        [15, 'fifteen', 'p', 8],
        [18, 'eighteen', 'q', 2],
        [18, 'eighteen', 'r', 3],
        [18, 'eighteen', 's', 4],
        [18, 'eighteen', 't', 5],
        [18, 'eighteen', 'u', 7],
        [20, 'twenty', 'v', 2],
        [20, 'twenty', 'w', 3],
        [20, 'twenty', 'x', 4],
        [20, 'twenty', 'y', 7],
        [24, 'twenty-four', 'z', 3],
      ],
      render([n, word, lbl, k = 1]) {
        const partDeg = 360 / n;
        const ans = partDeg * k;
        const cx = 72, cy = 72, r = 56;
        let spokes = '';
        for (let i = 0; i < n; i++) {
          const a = (i * 2 * Math.PI) / n - Math.PI / 2;
          spokes += `<line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.4"/>`;
        }
        const a0 = -Math.PI / 2, a1 = a0 + (k * 2 * Math.PI) / n, amid = (a0 + a1) / 2;
        const ar = 18;
        const ax1 = cx + ar * Math.cos(a0), ay1 = cy + ar * Math.sin(a0);
        const ax2 = cx + ar * Math.cos(a1), ay2 = cy + ar * Math.sin(a1);
        const large = (a1 - a0) > Math.PI ? 1 : 0;
        let shade = '';
        if (k > 1) {
          const sx1 = cx + r * Math.cos(a0), sy1 = cy + r * Math.sin(a0);
          const sx2 = cx + r * Math.cos(a1), sy2 = cy + r * Math.sin(a1);
          shade = `<path d="M${cx} ${cy} L${sx1.toFixed(1)} ${sy1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${sx2.toFixed(1)} ${sy2.toFixed(1)} Z" fill="rgba(209,213,219,0.45)" stroke="none"/>`;
        }
        const prompt = k === 1
          ? `<p class="q-text">A circular piece of paper is cut into ${word} <b>EQUAL</b> parts as shown in the diagram below. What is the size of angle <i>${lbl}</i>?</p>`
          : `<p class="q-text">A circular piece of paper is cut into ${word} <b>EQUAL</b> parts as shown in the diagram below. Angle <i>${lbl}</i> spans ${k} of these equal parts (shaded). What is the size of angle <i>${lbl}</i>?</p>`;
        const sol = k === 1
          ? `<b>Answer: ${ans} degrees</b> — A full circle is 360&deg;. Each equal angle = 360&deg; &divide; ${n} = <b>${ans}&deg;</b>.`
          : `<b>Answer: ${ans} degrees</b> — A full circle is 360&deg;. Each equal part = 360&deg; &divide; ${n} = ${partDeg}&deg;. For ${k} parts: ${k} &times; ${partDeg}&deg; = <b>${ans}&deg;</b>.`;
        const halo = k > 1 ? ' paint-order="stroke" stroke="#fff" stroke-width="4"' : '';
        return {
          promptHtml: prompt,
          diagramHtml: `<svg viewBox="0 0 144 144" width="132" height="132" aria-label="Circle cut into ${n} equal parts">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${shade}
            ${spokes}
            <path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${ar} ${ar} 0 ${large} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>
            <text x="${(cx + 31 * Math.cos(amid)).toFixed(1)}" y="${(cy + 31 * Math.sin(amid) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700"${halo}>${lbl}</text>
          </svg>`,
          answer: ans,
          solutionHtml: sol,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [109, 115],
      variants: [
        ['a three-sided figure with <b>TWO</b> equal sides and one right-angle', [[1,1],[1,4],[4,4]], 'Right-angled isosceles triangle (e.g. legs of 3 units each meeting at a right angle).'],
        ['a three-sided figure with <b>NO</b> equal sides and one right-angle', [[1,1],[1,4],[3,4]], 'Right-angled scalene triangle (e.g. legs of 3 units and 2 units meeting at a right angle).'],
        ['a four-sided figure with <b>FOUR</b> equal sides and four right-angles', [[1,1],[4,1],[4,4],[1,4]], 'Square (e.g. 3 units &times; 3 units).'],
        ['a four-sided figure with opposite sides equal (not all equal) and four right-angles', [[1,1],[4,1],[4,3],[1,3]], 'Rectangle (e.g. 3 units &times; 2 units).'],
        ['a four-sided figure with <b>EXACTLY ONE</b> pair of parallel sides', [[1,4],[4,4],[3,1],[2,1]], 'Trapezium (e.g. top side 1 unit, bottom side 3 units, parallel).'],
        ['a three-sided figure with <b>TWO</b> equal sides and NO right-angle', [[2,1],[1,4],[3,4]], 'Acute isosceles triangle (e.g. base 2 units, apex centred 3 units above).'],
        ['a four-sided figure with 2 pairs of parallel sides and NO right-angle', [[2,1],[4,1],[3,4],[1,4]], 'Parallelogram (e.g. top and bottom 2 units, slanted sides parallel).'],
        ['a square of area <b>4 square units</b>', [[1,1],[3,1],[3,3],[1,3]], 'Square of side 2 units (2 &times; 2 = 4 square units).'],
        ['a rectangle of area <b>6 square units</b>', [[1,1],[4,1],[4,3],[1,3]], 'Rectangle of 3 units &times; 2 units (area = 6 square units).'],
        ['a rectangle of area <b>8 square units</b>', [[0,1],[4,1],[4,3],[0,3]], 'Rectangle of 4 units &times; 2 units (area = 8 square units).'],
        ['a square of area <b>9 square units</b>', [[1,1],[4,1],[4,4],[1,4]], 'Square of side 3 units (3 &times; 3 = 9 square units).'],
        ['a rectangle of perimeter <b>10 units</b>', [[1,1],[4,1],[4,3],[1,3]], 'Rectangle of 3 units &times; 2 units (perimeter = 2(3+2) = 10 units).'],
        ['a square of perimeter <b>12 units</b>', [[1,1],[4,1],[4,4],[1,4]], 'Square of side 3 units (4 &times; 3 = 12 units).'],
        ['a right-angled triangle of area <b>4 square units</b>', [[1,2],[1,4],[5,4]], 'Right-angled triangle with base 4 units and height 2 units (&frac12; &times; 4 &times; 2 = 4).'],
        ['a right-angled triangle of area <b>6 square units</b>', [[1,1],[1,4],[5,4]], 'Right-angled triangle with base 4 units and height 3 units (&frac12; &times; 4 &times; 3 = 6).'],
        ['a kite (four-sided figure with two pairs of adjacent equal sides)', [[2,0],[4,2],[2,5],[0,2]], 'Kite symmetric vertically through column 2.'],
        ['a square of area <b>1 square unit</b>', [[2, 2], [3, 2], [3, 3], [2, 3]], 'Square of side 1 unit (1 &times; 1 = 1 square unit).'],
        ['a square of area <b>16 square units</b>', [[0, 0], [4, 0], [4, 4], [0, 4]], 'Square of side 4 units (4 &times; 4 = 16 square units).'],
        ['a square of area <b>25 square units</b>', [[0, 0], [5, 0], [5, 5], [0, 5]], 'Square of side 5 units filling the whole 5 &times; 5 grid.'],
        ['a rectangle of area <b>2 square units</b>', [[1, 2], [3, 2], [3, 3], [1, 3]], 'Rectangle of 2 units &times; 1 unit (area = 2 square units).'],
        ['a rectangle of area <b>3 square units</b>', [[1, 2], [4, 2], [4, 3], [1, 3]], 'Rectangle of 3 units &times; 1 unit (area = 3 square units).'],
        ['a rectangle of area <b>5 square units</b>', [[0, 2], [5, 2], [5, 3], [0, 3]], 'Rectangle of 5 units &times; 1 unit (area = 5 square units).'],
        ['a rectangle of area <b>10 square units</b>', [[0, 1], [5, 1], [5, 3], [0, 3]], 'Rectangle of 5 units &times; 2 units (area = 10 square units).'],
        ['a rectangle of area <b>12 square units</b>', [[0, 1], [4, 1], [4, 4], [0, 4]], 'Rectangle of 4 units &times; 3 units (area = 12 square units).'],
        ['a rectangle of area <b>15 square units</b>', [[0, 1], [5, 1], [5, 4], [0, 4]], 'Rectangle of 5 units &times; 3 units (area = 15 square units).'],
        ['a rectangle of area <b>20 square units</b>', [[0, 0], [5, 0], [5, 4], [0, 4]], 'Rectangle of 5 units &times; 4 units (area = 20 square units).'],
        ['a square of perimeter <b>4 units</b>', [[2, 2], [3, 2], [3, 3], [2, 3]], 'Square of side 1 unit (4 &times; 1 = 4 units).'],
        ['a square of perimeter <b>8 units</b>', [[1, 1], [3, 1], [3, 3], [1, 3]], 'Square of side 2 units (4 &times; 2 = 8 units).'],
        ['a square of perimeter <b>16 units</b>', [[0, 0], [4, 0], [4, 4], [0, 4]], 'Square of side 4 units (4 &times; 4 = 16 units).'],
        ['a square of perimeter <b>20 units</b>', [[0, 0], [5, 0], [5, 5], [0, 5]], 'Square of side 5 units (4 &times; 5 = 20 units).'],
        ['a rectangle of perimeter <b>6 units</b>', [[1, 2], [3, 2], [3, 3], [1, 3]], 'Rectangle of 2 units &times; 1 unit (2(2+1) = 6 units).'],
        ['a rectangle of perimeter <b>14 units</b>', [[0, 1], [4, 1], [4, 4], [0, 4]], 'Rectangle of 4 units &times; 3 units (2(4+3) = 14 units).'],
        ['a rectangle of perimeter <b>18 units</b>', [[0, 0], [5, 0], [5, 4], [0, 4]], 'Rectangle of 5 units &times; 4 units (2(5+4) = 18 units).'],
        ['a right-angled triangle of area <b>1 square unit</b>', [[1, 2], [1, 4], [2, 4]], 'Right-angled triangle with base 1 unit and height 2 units (&frac12; &times; 1 &times; 2 = 1).'],
        ['a right-angled triangle of area <b>2 square units</b>', [[1, 2], [1, 4], [3, 4]], 'Right-angled triangle with base 2 units and height 2 units (&frac12; &times; 2 &times; 2 = 2).'],
        ['a right-angled triangle of area <b>3 square units</b>', [[1, 1], [1, 4], [3, 4]], 'Right-angled triangle with base 2 units and height 3 units (&frac12; &times; 2 &times; 3 = 3).'],
        ['a right-angled triangle of area <b>5 square units</b>', [[0, 2], [0, 4], [5, 4]], 'Right-angled triangle with base 5 units and height 2 units (&frac12; &times; 5 &times; 2 = 5).'],
        ['a right-angled triangle of area <b>8 square units</b>', [[0, 0], [0, 4], [4, 4]], 'Right-angled triangle with base 4 units and height 4 units (&frac12; &times; 4 &times; 4 = 8).'],
        ['a right-angled triangle of area <b>10 square units</b>', [[0, 0], [0, 4], [5, 4]], 'Right-angled triangle with base 5 units and height 4 units (&frac12; &times; 5 &times; 4 = 10).'],
        ['a right-angled isosceles triangle with equal sides of <b>2 units</b>', [[1, 2], [1, 4], [3, 4]], 'Right-angled isosceles triangle with two legs of 2 units each.'],
        ['a right-angled isosceles triangle with equal sides of <b>4 units</b>', [[0, 1], [0, 5], [4, 5]], 'Right-angled isosceles triangle with two legs of 4 units each.'],
        ['a right-angled isosceles triangle with equal sides of <b>5 units</b>', [[0, 0], [0, 5], [5, 5]], 'Right-angled isosceles triangle with two legs of 5 units each.'],
        ['an isosceles triangle with base <b>4 units</b> and height <b>3 units</b>', [[2, 1], [0, 4], [4, 4]], 'Isosceles triangle with base 4 units and apex centred 3 units above (area = 6 sq units).'],
        ['an isosceles triangle with base <b>4 units</b> and height <b>4 units</b>', [[2, 0], [0, 4], [4, 4]], 'Isosceles triangle with base 4 units and height 4 units (area = 8 sq units).'],
        ['an isosceles triangle with base <b>2 units</b> and height <b>4 units</b>', [[2, 0], [1, 4], [3, 4]], 'Isosceles triangle with base 2 units and height 4 units (area = 4 sq units).'],
        ['an obtuse-angled triangle with base <b>3 units</b> and height <b>2 units</b>', [[0, 2], [2, 4], [5, 4]], 'Obtuse-angled triangle with base 3 units, height 2 units, and an obtuse angle at (2,4).'],
        ['a scalene triangle with <b>NO</b> right-angle', [[1, 1], [0, 4], [4, 4]], 'Scalene triangle with three unequal sides and no right-angle.'],
        ['a parallelogram of base <b>3 units</b> and height <b>2 units</b>', [[1, 1], [4, 1], [3, 3], [0, 3]], 'Parallelogram with base 3 units and height 2 units (area = 6 square units).'],
        ['a parallelogram of base <b>4 units</b> and height <b>2 units</b>', [[1, 1], [5, 1], [4, 3], [0, 3]], 'Parallelogram with base 4 units and height 2 units (area = 8 square units).'],
        ['a parallelogram of base <b>3 units</b> and height <b>3 units</b>', [[1, 1], [4, 1], [3, 4], [0, 4]], 'Parallelogram with base 3 units and height 3 units (area = 9 square units).'],
        ['a parallelogram of base <b>4 units</b> and height <b>3 units</b>', [[1, 1], [5, 1], [4, 4], [0, 4]], 'Parallelogram with base 4 units and height 3 units (area = 12 square units).'],
        ['a rhombus with diagonals of <b>4 units</b> and <b>2 units</b>', [[2, 1], [4, 2], [2, 3], [0, 2]], 'Rhombus with horizontal diagonal 4 units and vertical diagonal 2 units (area = 4 sq units).'],
        ['a rotated square (diamond) of area <b>8 square units</b>', [[2, 0], [4, 2], [2, 4], [0, 2]], 'Square tilted at 45&deg; with diagonals 4 units &times; 4 units (area = 8 sq units).'],
        ['a rotated square (diamond) of area <b>2 square units</b>', [[2, 1], [3, 2], [2, 3], [1, 2]], 'Square tilted at 45&deg; with diagonals 2 units &times; 2 units (area = 2 sq units).'],
        ['a right-angled trapezium (a trapezium with <b>TWO</b> right-angles)', [[1, 1], [3, 1], [4, 4], [1, 4]], 'Trapezium with parallel top (2 units) and bottom (3 units) and a vertical left side forming two right-angles.'],
        ['a trapezium with parallel sides of <b>2 units</b> and <b>4 units</b> and height <b>2 units</b>', [[1, 1], [3, 1], [4, 3], [0, 3]], 'Isosceles trapezium with parallel sides 2 and 4 units and height 2 units (area = 6 sq units).'],
        ['a trapezium with parallel sides of <b>2 units</b> and <b>4 units</b> and height <b>3 units</b>', [[1, 1], [3, 1], [4, 4], [0, 4]], 'Isosceles trapezium with parallel sides 2 and 4 units and height 3 units (area = 9 sq units).'],
        ['a pentagon (5-sided figure) with <b>ONE</b> line of symmetry', [[2, 0], [4, 2], [3, 4], [1, 4], [0, 2]], 'Symmetric pentagon (house-shape) with vertical line of symmetry through column 2.'],
        ['a hexagon (6-sided figure) with <b>TWO</b> lines of symmetry', [[1, 1], [3, 1], [4, 2], [3, 3], [1, 3], [0, 2]], 'Symmetric hexagon with horizontal and vertical lines of symmetry.'],
        ['an octagon (8-sided figure) with <b>FOUR</b> lines of symmetry', [[1, 0], [3, 0], [4, 1], [4, 3], [3, 4], [1, 4], [0, 3], [0, 1]], 'Symmetric octagon formed by cutting corners off a 4 &times; 4 square.'],
        ['a cross (plus-shaped) figure of area <b>5 square units</b>', [[2, 1], [3, 1], [3, 2], [4, 2], [4, 3], [3, 3], [3, 4], [2, 4], [2, 3], [1, 3], [1, 2], [2, 2]], 'Plus-shaped figure made of 5 unit squares (1 centre + 4 arms).'],
      ],
      render([desc, pts, note]) {
        const s = 26, ox = 10, oy = 10, n = 5;
        let grid = '';
        for (let i = 0; i <= n; i++) {
          grid += `<line x1="${ox + i * s}" y1="${oy}" x2="${ox + i * s}" y2="${oy + n * s}" stroke="#111" stroke-width="1"/>`;
          grid += `<line x1="${ox}" y1="${oy + i * s}" x2="${ox + n * s}" y2="${oy + i * s}" stroke="#111" stroke-width="1"/>`;
        }
        const poly = pts.map(([c, r]) => `${ox + c * s},${oy + r * s}`).join(' ');
        return {
          promptHtml: `<p class="q-text">On the grid below, draw ${desc}.</p>`,
          diagramHtml: `<svg viewBox="0 0 ${ox * 2 + n * s} ${oy * 2 + n * s}" width="150" height="150" aria-label="5 by 5 drawing grid">${grid}</svg>`,
          answer: null,
          solutionHtml: `<b>Model Solution (1 mark):</b> ${note}<br/><svg viewBox="0 0 ${ox * 2 + n * s} ${oy * 2 + n * s}" width="128" height="128" style="margin-top:6px;">${grid}<polygon points="${poly}" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="2.4"/></svg>`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'open_rubric',
      syllabusObj: [179],
      variants: [
        ['Flowers', ['Roses', 5], ['Ginger Lilies', 9], ['Anthuriums', 2]],
        ['Flowers', ['Hibiscus', 4], ['Ixora', 8], ['Marigolds', 3]],
        ['Fruits', ['Mangoes', 6], ['Oranges', 11], ['Plums', 4]],
        ['Pets', ['Dogs', 7], ['Cats', 12], ['Birds', 3]],
        ['Sports', ['Cricket', 8], ['Football', 13], ['Netball', 5]],
        ['Colours', ['Red', 5], ['Blue', 14], ['Green', 6]],
        ['Drinks', ['Mauby', 4], ['Sorrel', 7], ['Juice', 5]],
        ['Snacks', ['Doubles', 9], ['Roti', 11], ['Pies', 4]],
        ['Trees', ['Mango', 6], ['Coconut', 8], ['Guava', 3]],
        ['Vehicles', ['Cars', 10], ['Vans', 6], ['Bikes', 4]],
        ['Books', ['Comics', 5], ['Stories', 12], ['Science', 3]],
        ['Birds', ['Hummingbirds', 7], ['Kiskadees', 9], ['Parrots', 4]],
        ['Games', ['Chess', 3], ['Draughts', 13], ['Ludo', 6]],
        ['Subjects', ['Maths', 8], ['English', 11], ['Art', 5]],
        ['Instruments', ['Steelpan', 9], ['Guitar', 7], ['Drums', 4]],
        ['Flowers', ['Orchids', 6], ['Bougainvillea', 14], ['Lilies', 3]],
        ['Fruits', ['Papayas', 3], ['Guavas', 8], ['Soursops', 3]],
        ['Vegetables', ['Carrots', 5], ['Tomatoes', 11], ['Cabbages', 8]],
        ['Flowers', ['Sunflowers', 7], ['Daisies', 14], ['Tulips', 5]],
        ['Animals', ['Rabbits', 9], ['Turtles', 17], ['Hamsters', 2]],
        ['Sports', ['Tennis', 11], ['Swimming', 7], ['Athletics', 7]],
        ['Colours', ['Yellow', 4], ['Purple', 10], ['Orange', 4]],
        ['Drinks', ['Coconut Water', 6], ['Lemonade', 13], ['Ginger Beer', 9]],
        ['Snacks', ['Aloo Pies', 8], ['Pholourie', 16], ['Bake and Shark', 6]],
        ['Trees', ['Pouis', 10], ['Flamboyants', 6], ['Samaans', 3]],
        ['Vehicles', ['Buses', 3], ['Trucks', 9], ['Maxis', 8]],
        ['Books', ['History', 5], ['Poetry', 12], ['Puzzles', 5]],
        ['Birds', ['Scarlet Ibis', 7], ['Pelicans', 15], ['Egrets', 2]],
        ['Games', ['Dominoes', 9], ['Scrabble', 18], ['Monopoly', 7]],
        ['Subjects', ['Science', 11], ['Social Studies', 8], ['Music', 4]],
        ['Instruments', ['Chac-chac', 4], ['Flute', 11], ['Keyboard', 9]],
        ['Shapes', ['Triangles', 6], ['Squares', 14], ['Circles', 6]],
        ['Sea Life', ['Crabs', 8], ['Starfish', 17], ['Dolphins', 3]],
        ['Seasons', ['Dry Days', 10], ['Rainy Days', 7], ['Windy Days', 8]],
        ['Hobbies', ['Painting', 3], ['Gardening', 10], ['Cycling', 5]],
        ['Ice Cream', ['Vanilla', 5], ['Chocolate', 13], ['Soursop', 2]],
        ['Desserts', ['Sponge Cake', 7], ['Sweet Bread', 16], ['Kurma', 7]],
        ['Coins', ['5-cent', 9], ['10-cent', 6], ['25-cent', 4]],
        ['Stationery', ['Pencils', 11], ['Rulers', 9], ['Erasers', 9]],
        ['Clothes', ['Shirts', 4], ['Caps', 12], ['Socks', 6]],
        ['Toys', ['Kites', 6], ['Marbles', 15], ['Tops', 3]],
        ['Insects', ['Butterflies', 8], ['Ladybugs', 18], ['Fireflies', 8]],
        ['Planets', ['Models', 10], ['Posters', 8], ['Charts', 5]],
        ['Juices', ['Mango', 3], ['Passion Fruit', 11], ['Pineapple', 2]],
        ['Cakes', ['Fruit Cake', 5], ['Cupcakes', 14], ['Tarts', 7]],
        ['Clubs', ['Scouts', 7], ['Choir', 17], ['Drama', 4]],
        ['Sandwiches', ['Cheese', 9], ['Tuna', 7], ['Egg', 9]],
        ['Balls', ['Footballs', 11], ['Cricket Balls', 10], ['Volleyballs', 6]],
        ['Pies', ['Beef', 4], ['Cheese', 13], ['Vegetable', 3]],
        ['Breads', ['Hops', 6], ['Wholewheat', 16], ['Crix', 8]],
        ['Fishes', ['Kingfish', 8], ['Carite', 6], ['Red Snapper', 5]],
        ['Spices', ['Cinnamon', 10], ['Nutmeg', 9], ['Clove', 2]],
        ['Shells', ['Conch', 3], ['Cowrie', 12], ['Scallop', 7]],
        ['Tools', ['Hammers', 5], ['Saws', 15], ['Wrenches', 4]],
        ['Hats', ['Sun Hats', 7], ['Beanies', 18], ['Visors', 9]],
        ['Bags', ['Backpacks', 9], ['Totes', 8], ['Pouches', 6]],
        ['Shoes', ['Sneakers', 11], ['Sandals', 11], ['Boots', 3]],
        ['Fruits', ['Melons', 4], ['Cherries', 14], ['Grapes', 8]],
        ['Pets', ['Goldfish', 6], ['Parakeets', 17], ['Puppies', 5]],
        ['Sports', ['Volleyball', 8], ['Badminton', 7], ['Table Tennis', 2]],
        ['Drinks', ['Milk', 10], ['Cocoa', 10], ['Tea', 7]],
      ],
      render([hdr, [l1, v1], [l2, v2], [l3, v3]], S) {
        return {
          promptHtml: `<p class="q-text">Complete the table below by drawing the missing tally marks for <b>${l2}</b>.</p>
            <table class="exam-table" style="width:82%;">
              <tr><th>${hdr}</th><th>Tally</th><th>Frequency</th></tr>
              <tr><td>${l1}</td><td>${S.tally(v1)}</td><td>${v1}</td></tr>
              <tr><td>${l2}</td><td>&nbsp;</td><td>${v2}</td></tr>
              <tr><td>${l3}</td><td>${S.tally(v3)}</td><td>${v3}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: null,
          solutionHtml: `<b>Model Solution (1 mark):</b> Draw <b>${v2}</b> tally marks (${Math.floor(v2 / 5)} group${Math.floor(v2 / 5) === 1 ? '' : 's'} of 5 + ${v2 % 5} single stroke${v2 % 5 === 1 ? '' : 's'}): ${S.tally(v2)}`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 189],
      variants: [
        [6, 120], [8, 96], [7, 105], [9, 144], [5, 85], [12, 180], [4, 72], [11, 132],
        [15, 225], [8, 128], [6, 108], [9, 126], [7, 119], [10, 170], [12, 156], [5, 115],
        [4, 48],
        [4, 60],
        [4, 84],
        [4, 96],
        [5, 45],
        [5, 60],
        [5, 75],
        [5, 90],
        [5, 105],
        [5, 120],
        [6, 54],
        [6, 72],
        [6, 90],
        [6, 126],
        [6, 144],
        [7, 42],
        [7, 63],
        [7, 84],
        [7, 126],
        [7, 147],
        [7, 168],
        [8, 48],
        [8, 72],
        [8, 120],
        [8, 144],
        [8, 168],
        [8, 192],
        [9, 54],
        [9, 81],
        [9, 108],
        [9, 135],
        [9, 162],
        [9, 189],
        [9, 216],
        [10, 60],
        [10, 90],
        [10, 120],
        [10, 150],
        [10, 180],
        [10, 210],
        [10, 240],
        [11, 66],
        [11, 99],
        [11, 165],
        [11, 198],
      ],
      render([mean, sum]) {
        const ans = sum / mean;
        return {
          promptHtml: `<p class="q-text">The mean of a set of numbers is ${mean}. The numbers add up to ${sum}. How many numbers are there?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Count = Total &divide; Mean = ${sum} &divide; ${mean} = <b>${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Largest number' },
        { key: 'b', label: '(b) Number in range' },
      ],
      syllabusObj: [3, 6],
      variants: [
        [5, 6, 2], [4, 8, 3], [7, 5, 1], [9, 6, 4], [3, 7, 2], [8, 5, 4],
        [6, 9, 1], [4, 7, 3], [8, 6, 2], [5, 9, 3], [7, 4, 2], [9, 8, 5],
        [6, 7, 3], [5, 8, 1], [9, 4, 2], [8, 7, 4],
        [2, 3, 1],
        [4, 1, 2],
        [2, 1, 5],
        [1, 6, 2],
        [2, 7, 1],
        [8, 1, 2],
        [2, 1, 9],
        [1, 4, 3],
        [3, 5, 1],
        [6, 1, 3],
        [3, 1, 7],
        [1, 8, 3],
        [3, 9, 1],
        [5, 1, 4],
        [4, 1, 6],
        [1, 7, 4],
        [4, 8, 1],
        [9, 1, 4],
        [5, 1, 6],
        [1, 9, 5],
        [6, 7, 1],
        [8, 1, 6],
        [7, 1, 8],
        [1, 9, 7],
        [8, 9, 1],
        [4, 2, 3],
        [3, 2, 5],
        [2, 6, 3],
        [3, 8, 2],
        [9, 2, 3],
        [4, 2, 5],
        [2, 6, 4],
        [4, 8, 2],
        [7, 2, 5],
        [5, 2, 8],
        [2, 9, 5],
        [6, 7, 2],
        [9, 2, 6],
        [7, 2, 8],
        [2, 9, 7],
        [8, 9, 2],
        [5, 3, 4],
        [4, 3, 6],
        [3, 9, 4],
        [5, 6, 3],
      ],
      render(cards) {
        const desc = [...cards].sort((a, b) => b - a);
        const asc = [...cards].sort((a, b) => a - b);
        const largest = Number(desc.join(''));
        const lo = asc[0];
        const b1 = `${lo}${asc[1]}${asc[2]}`;
        const b2 = `${lo}${asc[2]}${asc[1]}`;
        const cardSvg = `<svg viewBox="0 0 210 56" width="195" height="52" aria-label="Three number cards">
          ${cards.map((d, i) => `<rect x="${12 + i * 66}" y="8" width="48" height="40" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <text x="${36 + i * 66}" y="34" text-anchor="middle" font-family="Times New Roman, serif" font-size="18" font-weight="700">${d}</text>`).join('')}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Here are three number cards.</p>${cardSvg}
            <p class="q-text">(a) What is the <b>LARGEST</b> number that can be made using these cards? (1 mark)</p>
            <p class="q-text">(b) Arrange the cards to show a number between ${lo * 100} and ${(lo + 1) * 100}. (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: largest, b: [b1, b2] },
          solutionHtml: `<b>Answers: (a) ${largest}, (b) ${b1} or ${b2}</b> — (a) Put digits in descending order: <b>${largest}</b>. (b) Start with ${lo} in the hundreds place: <b>${b1}</b> or <b>${b2}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [51, 63],
      variants: [
        [4, 2, 5, 1, 4, 11], [2, 1, 3, 1, 2, 7], [3, 1, 5, 1, 7, 8], [1, 4, 5, 2, 2, 9],
        [2, 2, 5, 1, 2, 3], [3, 1, 4, 1, 3, 13], [2, 1, 4, 1, 1, 3], [4, 1, 2, 1, 1, 3],
        [3, 1, 3, 1, 1, 5], [2, 3, 5, 1, 7, 13], [5, 1, 3, 1, 1, 8], [3, 1, 2, 1, 5, 7],
        [2, 1, 2, 1, 3, 5], [4, 1, 5, 1, 3, 7], [3, 3, 5, 1, 2, 3], [2, 2, 3, 1, 7, 8],
        [1, 1, 2, 2, 2, 3],
        [1, 1, 2, 3, 1, 3],
        [1, 1, 3, 2, 1, 4],
        [1, 1, 3, 3, 3, 4],
        [1, 2, 3, 1, 4, 5],
        [1, 2, 3, 2, 2, 5],
        [1, 2, 3, 3, 3, 5],
        [1, 1, 4, 2, 2, 5],
        [1, 1, 4, 3, 1, 5],
        [1, 3, 4, 1, 5, 7],
        [1, 3, 4, 2, 2, 7],
        [1, 3, 4, 2, 6, 7],
        [1, 3, 4, 3, 3, 7],
        [1, 1, 5, 2, 1, 2],
        [1, 1, 5, 3, 1, 3],
        [1, 2, 5, 2, 1, 7],
        [1, 2, 5, 2, 6, 7],
        [1, 2, 5, 3, 4, 7],
        [1, 3, 5, 2, 1, 2],
        [1, 3, 5, 3, 3, 4],
        [1, 3, 5, 1, 7, 8],
        [1, 3, 5, 3, 1, 8],
        [1, 4, 5, 1, 2, 3],
        [1, 4, 5, 3, 1, 3],
        [1, 4, 5, 2, 7, 9],
        [1, 4, 5, 3, 8, 9],
        [1, 1, 6, 2, 4, 7],
        [1, 1, 6, 3, 3, 7],
        [1, 5, 6, 1, 7, 11],
        [1, 5, 6, 2, 2, 11],
        [1, 5, 6, 2, 8, 11],
        [1, 5, 6, 3, 3, 11],
        [1, 5, 6, 3, 9, 11],
        [1, 1, 7, 3, 1, 2],
        [1, 1, 7, 2, 5, 8],
        [1, 2, 7, 2, 1, 3],
        [1, 2, 7, 3, 1, 9],
        [1, 2, 7, 3, 8, 9],
        [1, 3, 7, 3, 1, 2],
        [1, 3, 7, 2, 4, 5],
        [1, 3, 7, 2, 1, 10],
        [1, 4, 7, 1, 10, 11],
        [1, 4, 7, 2, 6, 11],
        [1, 4, 7, 3, 2, 11],
        [1, 4, 7, 3, 9, 11],
      ],
      render([w1, n1, d1, w2, n2, d2], S) {
        const i1 = w1 * d1 + n1, i2 = w2 * d2 + n2;
        const ans = (i1 * i2) / (d1 * d2);
        return {
          promptHtml: `<p class="q-text">Find the product of ${S.mixed(w1, n1, d1)} and ${S.mixed(w2, n2, d2)}.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Convert to improper fractions: ${S.frac(i1, d1)} &times; ${S.frac(i2, d2)} = ${S.frac(i1 * i2, d1 * d2)} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [24, 98],
      variants: [
        ['Gytri', 3, 'Arti', 4, 20], ['Nadia', 2, 'Sonia', 5, 35],
        ['Ravi', 4, 'Kiran', 5, 30], ['Maya', 3, 'Tia', 5, 40],
        ['Liam', 5, 'Noah', 6, 42], ['Asha', 2, 'Priya', 3, 27],
        ['Devon', 4, 'Kyle', 7, 28], ['Zara', 3, 'Lila', 8, 32],
        ['Omar', 5, 'Tariq', 4, 36], ['Jada', 6, 'Bria', 5, 45],
        ['Cole', 3, 'Max', 7, 49], ['Sita', 4, 'Ria', 9, 36],
        ['Kofi', 5, 'Gabe', 8, 48], ['Nina', 7, 'Eva', 4, 24],
        ['Raj', 6, 'Leo', 7, 56], ['Pia', 2, 'Ina', 9, 45],
        ['Akeem', 2, 'Jordan', 3, 15],
        ['Amara', 2, 'Kadeem', 5, 35],
        ['Anand', 2, 'Kamal', 7, 63],
        ['Arianna', 2, 'Keisha', 9, 99],
        ['Bria', 3, 'Kira', 4, 52],
        ['Carl', 3, 'Kofi', 5, 20],
        ['Chloe', 3, 'Lana', 7, 42],
        ['Cole', 3, 'Leo', 8, 64],
        ['Devon', 4, 'Lila', 5, 50],
        ['Elena', 4, 'Malik', 7, 84],
        ['Elijah', 4, 'Mark', 9, 126],
        ['Faith', 5, 'Max', 6, 30],
        ['Fred', 5, 'Meera', 7, 49],
        ['Gail', 5, 'Mike', 8, 72],
        ['Imani', 5, 'Naomi', 9, 99],
        ['Isaiah', 6, 'Neal', 7, 91],
        ['Jada', 7, 'Nikhil', 8, 32],
        ['Jahlil', 7, 'Nisha', 9, 54],
        ['Jason', 8, 'Omar', 9, 72],
        ['Jocelyn', 3, 'Pat', 2, 20],
        ['John', 5, 'Paul', 2, 24],
        ['Josh', 5, 'Pia', 3, 42],
        ['Kaia', 7, 'Raj', 3, 15],
        ['Kavita', 5, 'Ravi', 4, 28],
        ['Kerry', 7, 'Ria', 4, 36],
        ['Kiran', 9, 'Rohan', 4, 44],
        ['Kyle', 7, 'Sade', 5, 65],
        ['Leah', 8, 'Sam', 5, 20],
        ['Liam', 7, 'Selena', 6, 36],
        ['Lucas', 9, 'Shania', 5, 40],
        ['Marcus', 2, 'Sonia', 3, 30],
        ['Mateo', 2, 'Tara', 5, 60],
        ['Maya', 2, 'Tasha', 7, 98],
        ['Micah', 2, 'Tia', 9, 45],
        ['Nadia', 3, 'Varun', 4, 28],
        ['Nathan', 3, 'Xander', 5, 45],
        ['Nia', 3, 'Zane', 7, 77],
        ['Nina', 3, 'Zoe', 8, 104],
        ['Noah', 4, 'Aarav', 5, 20],
        ['Orville', 4, 'Aiden', 7, 42],
        ['Patrice', 4, 'Aleah', 9, 72],
        ['Peter', 5, 'Amir', 6, 60],
        ['Priya', 5, 'Anjali', 7, 84],
        ['Rakesh', 5, 'Asha', 8, 112],
        ['Rhea', 5, 'Caleb', 9, 45],
      ],
      render([n1, r1, n2, r2, s2]) {
        const groups = s2 / r2;
        const ans = groups * r1;
        return {
          promptHtml: `<p class="q-text">For every $${r1.toFixed(2)} that ${n1} saves, ${n2} saves $${r2.toFixed(2)}. At the end of one month, ${n2} saves $${s2.toFixed(2)}. How much does ${n1} save in the same time?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${ans.toFixed(2)}</b> — Number of $${r2} groups = ${s2} &divide; ${r2} = ${groups}. ${n1} saves ${groups} &times; $${r1} = <b>$${ans.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'text',
      syllabusObj: [134, 137],
      variants: [
        ['Peter', 2.5, 1.5, 400], ['Jason', 3.0, 1.8, 500], ['Maya', 2.4, 1.2, 450],
        ['Ravi', 3.5, 2.1, 600], ['Sita', 2.8, 1.5, 550], ['Devon', 4.0, 2.6, 700],
        ['Kira', 2.2, 1.1, 350], ['Liam', 3.2, 1.9, 400], ['Zara', 2.6, 1.4, 500],
        ['Noah', 3.8, 2.3, 650], ['Asha', 2.9, 1.6, 450], ['Kyle', 4.5, 2.8, 800],
        ['Tia', 3.1, 1.7, 500], ['Omar', 2.7, 1.3, 600], ['Pia', 3.6, 2.2, 550],
        ['Raj', 4.2, 2.5, 900],
        ['Anand', 2, 1.1, 250],
        ['Arianna', 2.3, 1.3, 300],
        ['Bria', 2.6, 1.5, 350],
        ['Carl', 2.9, 1.7, 400],
        ['Chloe', 3.2, 1.9, 450],
        ['Cole', 3.5, 2.1, 500],
        ['Devon', 3.8, 2.3, 550],
        ['Elena', 4.1, 2.5, 600],
        ['Elijah', 4.4, 2.7, 650],
        ['Faith', 4.7, 2.9, 700],
        ['Fred', 5, 3.1, 750],
        ['Gail', 5.3, 3.3, 800],
        ['Jada', 2.6, 1.7, 400],
        ['Jahlil', 2.9, 1.9, 350],
        ['Jason', 3.2, 2.1, 300],
        ['Jocelyn', 3.5, 2.3, 250],
        ['John', 3.8, 2.5, 1150],
        ['Josh', 4.1, 2.7, 1200],
        ['Kaia', 4.4, 2.9, 1250],
        ['Kavita', 4.7, 3.1, 1300],
        ['Kerry', 5, 3.3, 1350],
        ['Kiran', 5.3, 3.5, 1400],
        ['Marcus', 3.2, 2.3, 550],
        ['Mateo', 3.5, 2.5, 400],
        ['Maya', 3.8, 2.7, 250],
        ['Micah', 4.1, 2.9, 950],
        ['Nadia', 4.4, 3.1, 900],
        ['Nathan', 4.7, 3.3, 850],
        ['Nia', 5, 3.5, 800],
        ['Nina', 5.3, 3.7, 750],
        ['Peter', 2.9, 0.9, 550],
        ['Priya', 3.2, 1.1, 500],
        ['Rakesh', 3.5, 1.3, 450],
        ['Rhea', 3.8, 2.9, 700],
        ['Rishi', 4.1, 3.1, 450],
        ['Ruth', 4.4, 3.3, 950],
        ['Sally', 4.7, 3.5, 800],
        ['Sana', 5, 3.7, 650],
        ['Shane', 5.3, 3.9, 500],
        ['Tariq', 2.6, 0.9, 1400],
        ['Theo', 2.9, 1.1, 1350],
        ['Tristan', 3.2, 1.3, 1300],
        ['Vidya', 3.5, 1.5, 1250],
        ['Yasmin', 3.8, 1.7, 1200],
        ['Zara', 4.1, 1.9, 1150],
      ],
      render([name, totKm, rideKm, walkM]) {
        const remM = Math.round((totKm - rideKm) * 1000) - walkM;
        const remKm = Number((remM / 1000).toFixed(3));
        const kmStr = String(remKm).replace(/^0/, '0?');
        const re = new RegExp(`^\\s*(${remM}\\s*(m|metres?|meters?)?|${kmStr.replace('.', '\\.')}\\s*km)\\s*$`, 'i');
        return {
          promptHtml: `<p class="q-text">${name} rides ${totKm} km to school everyday. After riding ${rideKm} km on Monday the bicycle breaks down. ${name} walks ${walkM} m before getting a ride to school with a friend. What distance does ${name} ride with the friend? (Give units: m or km)</p>`,
          diagramHtml: '',
          answer: [re],
          sampleText: `${remM} m`,
          solutionHtml: `<b>Answer: ${remM} m (or ${remKm} km)</b> — Distance left after breakdown = ${totKm} km &minus; ${rideKm} km = ${(totKm - rideKm).toFixed(1)} km = ${Math.round((totKm - rideKm) * 1000)} m. After walking ${walkM} m: ${Math.round((totKm - rideKm) * 1000)} &minus; ${walkM} = <b>${remM} m</b> (${remKm} km).`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [94],
      variants: [
        [60, 144], [40, 120], [75, 180], [25, 65], [30, 108], [80, 192],
        [45, 135], [20, 74], [70, 210], [35, 105], [65, 130], [85, 170],
        [55, 165], [15, 54], [90, 270], [40, 152],
        [12, 6],
        [12, 9],
        [15, 9],
        [35, 21],
        [45, 27],
        [55, 33],
        [65, 39],
        [85, 51],
        [95, 57],
        [12, 12],
        [15, 12],
        [35, 28],
        [45, 36],
        [55, 44],
        [65, 52],
        [85, 68],
        [95, 76],
        [10, 5],
        [12, 15],
        [15, 15],
        [30, 15],
        [35, 35],
        [45, 45],
        [55, 55],
        [65, 65],
        [70, 35],
        [85, 85],
        [90, 45],
        [95, 95],
        [10, 6],
        [12, 18],
        [15, 18],
        [30, 18],
        [35, 42],
        [45, 54],
        [55, 66],
        [65, 78],
        [70, 42],
        [85, 102],
        [90, 54],
        [95, 114],
        [10, 7],
        [12, 21],
        [15, 21],
        [30, 21],
      ],
      render([pct, part]) {
        const ans = Math.round((part * 100) / pct);
        return {
          promptHtml: `<p class="q-text">${pct}% of a number is ${part}. What is the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Number = (${part} &divide; ${pct}) &times; 100 = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'number',
      syllabusObj: [66, 67],
      variants: [
        [1, 2, 9, 2, 3], [2, 1, 8, 3, 4], [1, 5, 6, 1, 2], [2, 2, 5, 3, 5],
        [3, 1, 6, 2, 3], [1, 3, 4, 2, 5], [2, 5, 9, 2, 3], [1, 7, 10, 3, 5],
        [2, 1, 3, 4, 9], [3, 1, 8, 3, 4], [1, 5, 8, 1, 2], [2, 3, 4, 2, 3],
        [4, 1, 6, 5, 6], [1, 4, 9, 1, 3], [2, 3, 10, 3, 5], [3, 2, 5, 4, 5],
        [1, 1, 3, 3, 5],
        [1, 2, 3, 4, 5],
        [1, 1, 4, 3, 8],
        [1, 3, 4, 4, 9],
        [1, 1, 5, 2, 7],
        [1, 2, 5, 1, 2],
        [1, 3, 5, 2, 3],
        [1, 4, 5, 1, 3],
        [1, 5, 6, 4, 5],
        [1, 1, 7, 3, 5],
        [1, 2, 7, 4, 5],
        [1, 3, 7, 5, 6],
        [1, 4, 7, 3, 8],
        [1, 5, 7, 5, 8],
        [1, 6, 7, 4, 9],
        [1, 3, 8, 4, 9],
        [1, 7, 8, 1, 3],
        [1, 1, 9, 2, 7],
        [1, 2, 9, 1, 2],
        [1, 5, 9, 3, 4],
        [1, 7, 9, 3, 5],
        [1, 8, 9, 4, 5],
        [1, 1, 10, 1, 3],
        [1, 3, 10, 2, 5],
        [1, 7, 10, 3, 8],
        [1, 9, 10, 4, 9],
        [2, 1, 3, 1, 2],
        [2, 3, 4, 3, 5],
        [2, 1, 5, 4, 5],
        [2, 2, 5, 5, 6],
        [2, 3, 5, 3, 8],
        [2, 4, 5, 5, 8],
        [2, 1, 6, 5, 8],
        [2, 5, 6, 2, 3],
        [2, 1, 7, 1, 2],
        [2, 2, 7, 2, 3],
        [2, 3, 7, 1, 3],
        [2, 4, 7, 3, 4],
        [2, 5, 7, 2, 5],
        [2, 6, 7, 3, 5],
        [2, 3, 8, 3, 5],
        [2, 5, 8, 5, 6],
        [2, 7, 8, 5, 8],
        [2, 1, 9, 4, 5],
        [2, 2, 9, 5, 6],
      ],
      render([w, n, d, p, q], S) {
        const imp = w * d + n;
        const num = imp * q, den = d * p;
        const exact = num / den;
        const ans = Math.round(exact);
        const qw = Math.floor(num / den), qr = num % den;
        return {
          promptHtml: `<p class="q-text">Calculate ${S.mixed(w, n, d)} &divide; ${S.frac(p, q)}. Give your answer to the <b>NEAREST</b> whole number.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${S.frac(imp, d)} &times; ${S.frac(q, p)} = ${S.frac(num, den)} = ${qw}${qr ? ` ${qr}/${den}` : ''} (&approx; ${exact.toFixed(2)}), which rounds to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [44, 47, 68],
      variants: [
        [6, [5, 3, 4, 2, 4]], [6, [4, 5, 3, 4, 4]], [6, [5, 2, 3, 2, 3]],
        [6, [6, 4, 5, 3, 6]], [6, [3, 2, 2, 3, 2]], [6, [4, 3, 5, 4, 5]],
        [5, [4, 3, 2, 4, 2]], [5, [5, 3, 4, 3, 5]], [5, [3, 2, 3, 1, 1]],
        [4, [3, 2, 3, 4, 3]], [4, [4, 2, 1, 3, 2]], [4, [2, 3, 2, 1, 2]],
        [6, [6, 5, 4, 5, 4]], [6, [2, 1, 3, 2, 2]], [5, [4, 4, 3, 2, 3]],
        [4, [3, 4, 3, 3, 3]],
        [4, [2, 4, 2, 2, 4]],
        [6, [2, 4, 6, 6, 2]],
        [4, [3, 2, 1, 3, 3]],
        [6, [3, 6, 3, 5, 3]],
        [4, [4, 4, 4, 4, 2]],
        [6, [4, 2, 6, 4, 4]],
        [5, [5, 5, 5, 1, 4]],
        [6, [5, 4, 3, 3, 5]],
        [4, [2, 4, 2, 3, 4]],
        [6, [6, 6, 6, 2, 6]],
        [6, [1, 2, 3, 2, 1]],
        [4, [4, 4, 4, 1, 2]],
        [5, [3, 1, 4, 2, 5]],
        [6, [2, 4, 6, 1, 2]],
        [6, [3, 6, 3, 6, 3]],
        [6, [4, 2, 6, 5, 4]],
        [6, [5, 4, 3, 4, 5]],
        [6, [6, 6, 6, 3, 6]],
        [4, [1, 2, 3, 4, 2]],
        [4, [2, 4, 2, 1, 1]],
        [5, [4, 3, 2, 3, 3]],
        [4, [3, 2, 1, 2, 4]],
        [4, [4, 4, 4, 3, 3]],
        [4, [1, 2, 3, 1, 3]],
        [5, [2, 4, 1, 4, 4]],
        [4, [2, 4, 2, 2, 2]],
        [4, [3, 2, 1, 3, 1]],
        [6, [1, 2, 3, 4, 2]],
        [6, [2, 4, 6, 3, 3]],
        [6, [3, 6, 3, 2, 4]],
        [6, [4, 2, 6, 1, 5]],
        [5, [3, 1, 4, 5, 2]],
        [6, [5, 4, 3, 6, 6]],
        [6, [6, 6, 6, 5, 1]],
        [6, [1, 2, 3, 5, 3]],
        [4, [2, 4, 2, 4, 3]],
        [5, [1, 2, 3, 1, 3]],
        [6, [2, 4, 6, 4, 4]],
        [6, [3, 6, 3, 3, 5]],
        [4, [4, 4, 4, 2, 1]],
        [6, [4, 2, 6, 2, 6]],
        [4, [1, 2, 3, 4, 4]],
        [6, [5, 4, 3, 1, 1]],
        [4, [2, 4, 2, 1, 3]],
        [6, [6, 6, 6, 6, 2]],
      ],
      render([perBox, counts]) {
        const gcd = (a, b) => (b ? gcd(b, a % b) : a);
        const tot = perBox * counts.length;
        const rem = counts.reduce((a, b) => a + b, 0);
        const g = gcd(rem, tot);
        const sn = rem / g, sd = tot / g;
        const boxesSvg = counts.map((cnt, bi) => {
          const bx = 12 + bi * 74;
          const slotW = 46 / perBox;
          let tips = '', bands = '';
          for (let i = 0; i < cnt; i++) {
            const cx = bx + 6 + (i + 0.5) * slotW;
            tips += `<polygon points="${(cx - slotW * 0.36).toFixed(1)},26 ${cx.toFixed(1)},12 ${(cx + slotW * 0.36).toFixed(1)},26" fill="#374151" stroke="#111" stroke-width="0.9"/>`;
            bands += `<rect x="${(cx - slotW * 0.34).toFixed(1)}" y="46" width="${(slotW * 0.68).toFixed(1)}" height="22" fill="#374151"/>`;
          }
          return `<g>
            <!-- Open lid -->
            <polygon points="${bx},12 ${bx + 54},12 ${bx + 62},24 ${bx + 8},24" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${tips}
            <!-- Box body -->
            <rect x="${bx}" y="26" width="56" height="62" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="${bx + 56},26 ${bx + 66},18 ${bx + 66},80 ${bx + 56},88" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <clipPath id="q27-oval-${bi}"><ellipse cx="${bx + 28}" cy="57" rx="22" ry="11"/></clipPath>
            <g clip-path="url(#q27-oval-${bi})">${bands}</g>
            <ellipse cx="${bx + 28}" cy="57" rx="22" ry="11" fill="none" stroke="#111" stroke-width="1.2"/>
          </g>`;
        }).join('');
        return {
          promptHtml: `<p class="q-text">Students are given ${counts.length} boxes containing ${perBox} crayons <b>EACH</b>. The diagram below shows the number of crayons remaining, after some are lost. What fraction of the total number of crayons <b>REMAINS</b>?</p>`,
          diagramHtml: `<svg viewBox="0 0 388 100" width="372" height="96" aria-label="Crayon boxes">${boxesSvg}</svg>`,
          answer: { str: `${sn}/${sd}`, dec: rem / tot },
          solutionHtml: `<b>Answer: ${sn}/${sd}</b> — Total crayons = ${counts.length} &times; ${perBox} = ${tot}. Remaining = ${counts.join(' + ')} = ${rem}. Fraction = ${rem}/${tot} = <b>${sn}/${sd}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Shaded (decimal)' },
        { key: 'b', label: '(b) Unshaded (%)', unit: '%' },
      ],
      syllabusObj: [71, 90, 92],
      variants: [
        [24, [5, 9, 12, 20, 21, 22]],
        [24, [0, 2, 4, 5, 9, 12, 20, 21, 22, 16, 18, 23]],
        [24, [1, 3, 5, 7, 9, 11, 13, 15, 17]],
        [24, [0, 4, 12]],
        [24, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]],
        [24, [0, 2, 4, 5, 7, 9, 10, 12, 14, 15, 17, 19, 20, 21, 22, 23, 1, 3]],
        [24, [2, 7, 12, 17, 21, 23]],
        [24, [0, 1, 2, 5, 6, 7, 10, 11, 12, 15, 16, 17]],
        [24, [5, 6, 7, 8, 9, 20, 21, 22, 23]],
        [24, [10, 11, 12, 13, 14, 23]],
        [24, [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22]],
        [24, [1, 2, 3, 6, 7, 8, 11, 12, 13, 16, 17, 18, 20, 21, 22]],
        [24, [0, 4, 5, 9, 10, 14]],
        [24, [0, 1, 2, 3, 4, 12, 20, 21, 22]],
        [24, [5, 9, 12]],
        [24, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 12, 17, 20, 21, 22, 23, 10, 14]],
        [24, [1, 2, 3]],
        [24, [4, 5, 6, 7, 8, 9]],
        [24, [7, 8, 9, 10, 11, 12, 13, 14, 15]],
        [24, [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]],
        [24, [0, 1, 2, 3, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]],
        [24, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 16, 17, 18, 19, 20, 21, 22, 23]],
        [24, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 19, 20, 21, 22, 23]],
        [24, [3, 8, 22]],
        [24, [1, 2, 6, 11, 16, 21]],
        [24, [0, 4, 5, 9, 10, 14, 15, 19, 20]],
        [24, [3, 4, 7, 8, 9, 12, 13, 14, 17, 18, 22, 23]],
        [24, [1, 2, 3, 6, 7, 8, 10, 11, 12, 15, 16, 17, 20, 21, 22]],
        [24, [0, 1, 2, 4, 5, 6, 9, 10, 11, 13, 14, 15, 16, 18, 19, 20, 21, 23]],
        [24, [0, 2, 3, 4, 5, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]],
        [24, [2, 9, 19]],
        [24, [2, 5, 9, 12, 19, 22]],
        [24, [1, 2, 5, 8, 9, 12, 15, 19, 22]],
        [24, [1, 2, 4, 5, 8, 9, 11, 12, 15, 18, 19, 22]],
        [24, [1, 2, 4, 5, 7, 8, 9, 11, 12, 14, 15, 18, 19, 21, 22]],
        [24, [0, 1, 2, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 17, 18, 19, 21, 22]],
        [24, [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22]],
        [24, [3, 14, 16]],
        [24, [2, 4, 6, 15, 17, 19]],
        [24, [3, 5, 7, 9, 14, 16, 18, 20, 22]],
        [24, [1, 2, 4, 6, 8, 10, 12, 15, 17, 19, 21, 23]],
        [24, [0, 2, 3, 4, 5, 7, 9, 11, 13, 14, 15, 16, 18, 20, 22]],
        [24, [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14, 15, 16, 17, 18, 19, 21, 23]],
        [24, [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22]],
        [24, [2, 13, 15]],
        [24, [5, 7, 9, 16, 18, 20]],
        [24, [1, 3, 8, 10, 12, 14, 19, 21, 23]],
        [24, [0, 2, 4, 6, 8, 11, 13, 15, 17, 19, 21, 22]],
        [24, [0, 1, 2, 3, 5, 7, 9, 11, 13, 14, 15, 16, 18, 20, 22]],
        [24, [1, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16, 17, 18, 19, 20, 21, 23]],
        [24, [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 17, 19, 20, 21, 22, 23]],
        [24, [3, 10, 20]],
        [24, [2, 6, 9, 13, 16, 23]],
        [24, [2, 5, 8, 9, 12, 15, 16, 19, 22]],
        [24, [1, 4, 5, 8, 11, 12, 14, 15, 18, 19, 21, 22]],
        [24, [0, 1, 3, 4, 7, 8, 10, 11, 14, 15, 17, 18, 20, 21, 22]],
        [24, [0, 1, 2, 3, 4, 6, 7, 9, 10, 11, 13, 14, 16, 17, 18, 20, 21, 23]],
        [24, [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23]],
        [24, [2, 7, 21]],
        [24, [0, 5, 9, 10, 14, 19]],
        [24, [2, 3, 7, 8, 12, 13, 17, 21, 22]],
      ],
      render([tot, shadedIdx]) {
        const s = 34, h = 29.4, ox = 20, oy = 12;
        const P = (x, r) => `${(ox + x * (s / 2)).toFixed(1)},${(oy + r * h).toFixed(1)}`;
        // 24 equilateral triangles across 6 rows: 5 + 5 + 5 + 5 + 3 + 1
        const tris = [
          // Row 0 (5): up, down, up, down, up
          [P(0,1),P(1,0),P(2,1)], [P(1,0),P(3,0),P(2,1)], [P(2,1),P(3,0),P(4,1)], [P(3,0),P(5,0),P(4,1)], [P(4,1),P(5,0),P(6,1)],
          // Row 1 (5): down, up, down, up, down
          [P(0,1),P(2,1),P(1,2)], [P(1,2),P(2,1),P(3,2)], [P(2,1),P(4,1),P(3,2)], [P(3,2),P(4,1),P(5,2)], [P(4,1),P(6,1),P(5,2)],
          // Row 2 (5): up, down, up, down, up
          [P(0,3),P(1,2),P(2,3)], [P(1,2),P(3,2),P(2,3)], [P(2,3),P(3,2),P(4,3)], [P(3,2),P(5,2),P(4,3)], [P(4,3),P(5,2),P(6,3)],
          // Row 3 (5): down, up, down, up, down
          [P(0,3),P(2,3),P(1,4)], [P(1,4),P(2,3),P(3,4)], [P(2,3),P(4,3),P(3,4)], [P(3,4),P(4,3),P(5,4)], [P(4,3),P(6,3),P(5,4)],
          // Row 4 (3): down, up, down
          [P(1,4),P(3,4),P(2,5)], [P(2,5),P(3,4),P(4,5)], [P(3,4),P(5,4),P(4,5)],
          // Row 5 (1): down
          [P(2,5),P(4,5),P(3,6)],
        ];
        const set = new Set(shadedIdx);
        const polys = tris.map((pts, i) => `<polygon points="${pts.join(' ')}" fill="${set.has(i) ? '#6b7280' : '#fff'}" stroke="#111" stroke-width="1.2"/>`).join('');
        const sh = shadedIdx.length, unsh = tot - sh;
        const dec = Number((sh / tot).toFixed(3));
        const pct = Number(((unsh / tot) * 100).toFixed(1));
        return {
          promptHtml: `<p class="q-text">Study the figure below made up of ${tot} equal triangles.</p>
            <p class="q-text">(a) What part of the figure is shaded? Express your answer as a <b>DECIMAL</b>. (1 mark)</p>
            <p class="q-text">(b) What percentage of the figure is <b>UNSHADED</b>? (2 marks)</p>`,
          diagramHtml: `<svg viewBox="0 0 144 202" width="136" height="190" aria-label="24-triangle shaded shape">${polys}</svg>`,
          answer: { a: dec, b: pct },
          solutionHtml: `<b>Answers: (a) ${dec}, (b) ${pct}%</b> — ${sh} of ${tot} triangles are shaded: ${sh}/${tot} = <b>${dec}</b>. Unshaded = ${unsh}/${tot} &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', unit: 'g',
      syllabusObj: [164, 166],
      variants: [
        [1.5, 1000], [2.0, 1250], [1.8, 1300], [2.5, 1750], [1.6, 950], [3.0, 2150],
        [1.4, 850], [2.2, 1450], [1.75, 1200], [2.4, 1600], [1.9, 1150], [2.8, 1950],
        [1.25, 800], [2.6, 1850], [3.2, 2450], [1.65, 1050],
        [1.2, 950],
        [1.35, 1025],
        [1.5, 1100],
        [1.65, 1175],
        [1.8, 1250],
        [1.95, 1325],
        [2.1, 1400],
        [2.25, 1475],
        [2.4, 1550],
        [2.55, 1625],
        [2.7, 1700],
        [2.85, 1775],
        [3, 1850],
        [3.15, 1925],
        [3.3, 2000],
        [3.45, 2075],
        [3.6, 2150],
        [3.75, 2225],
        [3.9, 2300],
        [4.05, 3775],
        [4.2, 3850],
        [4.35, 3925],
        [4.5, 4000],
        [1.25, 875],
        [1.4, 300],
        [1.55, 525],
        [1.7, 750],
        [1.85, 975],
        [2, 1050],
        [2.15, 1125],
        [2.3, 1200],
        [2.45, 1275],
        [2.6, 1350],
        [2.75, 1425],
        [2.9, 1500],
        [3.05, 1575],
        [3.2, 1650],
        [3.35, 1725],
        [3.5, 3200],
        [3.65, 3275],
        [3.8, 3350],
        [3.95, 3425],
        [4.1, 3500],
        [4.25, 3575],
        [4.4, 3650],
      ],
      render([aKg, bG]) {
        const aG = Math.round(aKg * 1000);
        const ans = aG - bG;
        return {
          promptHtml: `<p class="q-text">How many grams (g) must be removed from A (${aKg} kg) to make the scale balance?</p>`,
          diagramHtml: `<svg viewBox="0 0 260 165" width="245" height="156" aria-label="Tilted hanging balance scale">
            <!-- Hook -->
            <path d="M126 16 A6 6 0 1 1 134 22 L130 34" fill="none" stroke="#111" stroke-width="1.6"/>
            <!-- Tilted beam (A heavier on left, lower) -->
            <line x1="68" y1="50" x2="192" y2="20" stroke="#111" stroke-width="1.8"/>
            <!-- Left string + pan A -->
            <line x1="68" y1="50" x2="68" y2="96" stroke="#111" stroke-width="1.3"/>
            <path d="M68 96 L40 128 Q40 144 68 144 Q96 144 96 128 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="68" y="133" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${aKg} kg</text>
            <text x="98" y="150" font-family="Times New Roman, serif" font-size="14" font-weight="700">A</text>
            <!-- Right string + pan B -->
            <line x1="192" y1="20" x2="192" y2="68" stroke="#111" stroke-width="1.3"/>
            <path d="M192 68 L164 100 Q164 116 192 116 Q220 116 220 100 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <text x="192" y="105" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bG} g</text>
            <text x="192" y="132" text-anchor="middle" font-family="Times New Roman, serif" font-size="14" font-weight="700">B</text>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} g</b> — ${aKg} kg = ${aG} g. Remove ${aG} g &minus; ${bG} g = <b>${ans} g</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [156, 162],
      variants: [
        [1.2, 150], [1.5, 250], [1.8, 200], [2.4, 300], [1.6, 200], [2.0, 250],
        [2.7, 300], [1.4, 200], [2.25, 250], [3.0, 250], [1.8, 150], [2.1, 300],
        [1.75, 250], [3.6, 400], [2.4, 150], [3.2, 400],
        [1.5, 150],
        [2.6, 200],
        [4, 250],
        [5.7, 300],
        [7.7, 350],
        [1.6, 400],
        [3.15, 450],
        [5, 500],
        [7.8, 600],
        [2, 100],
        [2.75, 250],
        [4.2, 300],
        [5.95, 350],
        [8, 400],
        [2.5, 500],
        [4.8, 600],
        [8.25, 750],
        [1.5, 100],
        [2.25, 125],
        [3.15, 150],
        [4.8, 200],
        [4.2, 350],
        [6, 400],
        [8.1, 450],
        [4.5, 750],
        [1, 100],
        [3.8, 200],
        [5.5, 250],
        [1.2, 300],
        [2.45, 350],
        [4, 400],
        [5.85, 450],
        [8, 500],
        [1, 125],
        [1.65, 150],
        [2.8, 200],
        [4.25, 250],
        [6, 300],
        [8.05, 350],
        [2, 400],
        [3.6, 450],
        [5.5, 500],
        [8.4, 600],
        [2.1, 100],
        [3, 125],
      ],
      render([litres, ml]) {
        const totMl = Math.round(litres * 1000);
        const ans = totMl / ml;
        return {
          promptHtml: `<p class="q-text">A box holds ${litres} litres of juice. How many packets each containing ${ml} ml can be filled from the box?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${litres} L = ${totMl} ml. Number of packets = ${totMl} &divide; ${ml} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', unit: 'cm²',
      syllabusObj: [150, 153],
      variants: [
        [10], [8], [12], [6], [14], [16], [9], [11],
        [15], [7], [13], [18], [20], [5], [17], [19],
        [3],
        [4],
        [21],
        [22],
        [23],
        [24],
        [25],
        [26],
        [27],
        [28],
        [29],
        [30],
        [31],
        [32],
        [33],
        [34],
        [35],
        [36],
        [37],
        [38],
        [39],
        [40],
        [42],
        [45],
        [50],
        [2, 'radius'],
        [3, 'radius'],
        [4, 'radius'],
        [5, 'radius'],
        [6, 'radius'],
        [7, 'radius'],
        [8, 'radius'],
        [9, 'radius'],
        [10, 'radius'],
        [11, 'radius'],
        [12, 'radius'],
        [13, 'radius'],
        [14, 'radius'],
        [15, 'radius'],
        [16, 'radius'],
        [17, 'radius'],
        [18, 'radius'],
        [19, 'radius'],
        [20, 'radius'],
        [21, 'radius'],
      ],
      render([val, mode]) {
        const isRad = mode === 'radius';
        const d = isRad ? val * 2 : val;
        const ans = d * d;
        const radMark = isRad
          ? `<circle cx="66" cy="66" r="2.5" fill="#111"/><line x1="66" y1="66" x2="116" y2="66" stroke="#111" stroke-width="1.3" stroke-dasharray="4,3"/><text x="91" y="61" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${val} cm</text>`
          : '';
        return {
          promptHtml: isRad
            ? `<p class="q-text">The <b>radius</b> of the circle below is ${val} cm. What is the area of the square?</p>`
            : `<p class="q-text">The diameter of the circle below is ${val} cm. What is the area of the square?</p>`,
          diagramHtml: `<svg viewBox="0 0 132 132" width="120" height="120" aria-label="Circle inscribed in a square">
            <rect x="16" y="16" width="100" height="100" fill="#fff" stroke="#111" stroke-width="1.6"/>
            <circle cx="66" cy="66" r="50" fill="none" stroke="#111" stroke-width="1.6"/>
            ${radMark}
          </svg>`,
          answer: ans,
          solutionHtml: isRad
            ? `<b>Answer: ${ans} cm&sup2;</b> — Diameter = 2 &times; ${val} cm = ${d} cm, which equals the side of the square. Area = ${d} &times; ${d} = <b>${ans} cm&sup2;</b>.`
            : `<b>Answer: ${ans} cm&sup2;</b> — Side of square = diameter of circle = ${d} cm. Area = ${d} &times; ${d} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Row 1 Wages', prefix: '$' },
        { key: 'b', label: 'Row 2 Days', unit: 'days' },
        { key: 'c', label: 'Row 3 Rate per day', prefix: '$' },
      ],
      syllabusObj: [24, 25],
      variants: [
        ['Orville', 3, 60, 'Patrice', 4, 60, 'Anand', 5, 45],
        ['Marcus', 4, 50, 'Tasha', 5, 60, 'Kiran', 6, 40],
        ['Devon', 5, 70, 'Rhea', 3, 80, 'Sita', 4, 55],
        ['Liam', 3, 80, 'Maya', 6, 50, 'Raj', 5, 65],
        ['Kyle', 4, 75, 'Asha', 5, 70, 'Omar', 4, 60],
        ['Noah', 6, 45, 'Zara', 4, 65, 'Pia', 5, 50],
        ['Ravi', 3, 90, 'Nia', 5, 55, 'Cole', 6, 45],
        ['Jaden', 5, 60, 'Bria', 4, 75, 'Tariq', 3, 85],
        ['Kofi', 4, 65, 'Lila', 6, 55, 'Max', 5, 70],
        ['Gabe', 5, 80, 'Eva', 3, 70, 'Nina', 4, 95],
        ['Sam', 3, 75, 'Ina', 6, 60, 'Leo', 5, 55],
        ['Theo', 6, 55, 'Lana', 4, 85, 'Ria', 5, 60],
        ['Neal', 4, 90, 'Tia', 5, 65, 'Sonia', 6, 50],
        ['Mike', 5, 55, 'Kira', 4, 70, 'Aiden', 3, 95],
        ['Fred', 3, 85, 'Gail', 6, 50, 'Jack', 5, 75],
        ['John', 4, 80, 'Pat', 5, 75, 'Mark', 6, 55],
        ['Aarav', 2, 40, 'Aditi', 5, 45, 'Aiden', 6, 35],
        ['Akeem', 3, 55, 'Aleah', 6, 65, 'Amara', 7, 60],
        ['Amir', 4, 70, 'Anand', 7, 85, 'Anjali', 2, 85],
        ['Arianna', 5, 85, 'Asha', 3, 105, 'Bria', 3, 110],
        ['Caleb', 6, 100, 'Carl', 4, 55, 'Chantal', 4, 55],
        ['Chloe', 7, 40, 'Cindy', 5, 75, 'Cole', 5, 80],
        ['Darius', 2, 55, 'Devon', 6, 95, 'Dinesh', 6, 105],
        ['Elena', 3, 70, 'Eli', 7, 45, 'Elijah', 7, 50],
        ['Eva', 4, 85, 'Faith', 3, 65, 'Farah', 2, 75],
        ['Fred', 5, 100, 'Gabe', 4, 85, 'Gail', 3, 100],
        ['Hannah', 6, 40, 'Imani', 5, 105, 'Ina', 4, 45],
        ['Isaiah', 7, 55, 'Jack', 6, 55, 'Jada', 5, 70],
        ['Jaden', 2, 70, 'Jahlil', 7, 75, 'Jamie', 6, 95],
        ['Jason', 3, 85, 'Jayden', 3, 95, 'Jocelyn', 7, 40],
        ['Joel', 4, 100, 'John', 4, 45, 'Jordan', 2, 65],
        ['Josh', 5, 40, 'Kadeem', 5, 65, 'Kaia', 3, 90],
        ['Kamal', 6, 55, 'Kavita', 6, 85, 'Keisha', 4, 35],
        ['Kerry', 7, 70, 'Kira', 7, 105, 'Kiran', 5, 60],
        ['Kofi', 2, 85, 'Kyle', 3, 55, 'Lana', 6, 85],
        ['Leah', 3, 100, 'Leo', 4, 75, 'Liam', 7, 110],
        ['Lila', 4, 40, 'Lucas', 5, 95, 'Malik', 2, 55],
        ['Marcus', 5, 55, 'Mark', 6, 45, 'Mateo', 3, 80],
        ['Max', 6, 70, 'Maya', 7, 65, 'Meera', 4, 105],
        ['Micah', 7, 85, 'Mike', 3, 85, 'Nadia', 5, 50],
        ['Naomi', 2, 100, 'Nathan', 4, 105, 'Neal', 6, 75],
        ['Nia', 3, 40, 'Nikhil', 5, 55, 'Nina', 7, 100],
        ['Nisha', 4, 55, 'Noah', 6, 75, 'Omar', 2, 45],
        ['Orville', 5, 70, 'Pat', 7, 95, 'Patrice', 3, 70],
        ['Paul', 6, 85, 'Peter', 3, 45, 'Pia', 4, 95],
        ['Priya', 7, 100, 'Raj', 4, 65, 'Rakesh', 5, 40],
        ['Ravi', 2, 40, 'Rhea', 5, 85, 'Ria', 6, 65],
        ['Rishi', 3, 55, 'Rohan', 6, 105, 'Ruth', 7, 90],
        ['Sade', 4, 70, 'Sally', 7, 55, 'Sam', 2, 35],
        ['Sana', 5, 85, 'Selena', 3, 75, 'Shane', 3, 60],
        ['Shania', 6, 100, 'Sita', 4, 95, 'Sonia', 4, 85],
        ['Stefan', 7, 40, 'Tara', 5, 45, 'Tariq', 5, 110],
        ['Tasha', 2, 55, 'Theo', 6, 65, 'Tia', 6, 55],
        ['Tristan', 3, 70, 'Varun', 7, 85, 'Vidya', 7, 80],
        ['Xander', 4, 85, 'Yasmin', 3, 105, 'Zane', 2, 105],
        ['Zara', 5, 100, 'Zoe', 4, 55, 'Zuri', 3, 50],
        ['Aarav', 6, 40, 'Aditi', 5, 75, 'Aiden', 4, 75],
        ['Akeem', 7, 55, 'Aleah', 6, 95, 'Amara', 5, 100],
        ['Amir', 2, 70, 'Anand', 7, 45, 'Anjali', 6, 45],
        ['Arianna', 3, 85, 'Asha', 3, 65, 'Bria', 7, 70],
        ['Caleb', 4, 100, 'Carl', 4, 85, 'Chantal', 2, 95],
      ],
      render([n1, d1, r1, n2, d2, r2, n3, d3, r3]) {
        const w1 = d1 * r1, w2 = d2 * r2, w3 = d3 * r3;
        const tot = w1 + w2 + w3;
        return {
          promptHtml: `<p class="q-text">Complete the paysheet below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Name</th><th>Rate of Pay</th><th>Wages ($)</th></tr>
              <tr><td>${n1}</td><td>${d1} days wages at $${r1} per day</td><td><b>[ &nbsp;?&nbsp; ]</b></td></tr>
              <tr><td>${n2}</td><td><b>[ ? ]</b> days wages at $${r2} per day</td><td>${w2.toFixed(2)}</td></tr>
              <tr><td>${n3}</td><td>${d3} days wages at $<b>[ ? ]</b> per day</td><td>${w3.toFixed(2)}</td></tr>
              <tr><td colspan="2" style="text-align:right;font-weight:700;">TOTAL</td><td><b>${tot.toFixed(2)}</b></td></tr>
            </table>`,
          diagramHtml: '',
          answer: { a: w1, b: d2, c: r3 },
          solutionHtml: `<b>Answers:</b> ${n1}'s wages = ${d1} &times; $${r1} = <b>$${w1.toFixed(2)}</b>; ${n2}'s days = $${w2} &divide; $${r2} = <b>${d2} days</b>; ${n3}'s rate = $${w3} &divide; ${d3} = <b>$${r3} per day</b>. (Check: ${w1} + ${w2} + ${w3} = ${tot}.)`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Interval', unit: 'minutes' },
        { key: 'b', label: '(b) Game 5 starts at' },
        { key: 'c', label: '(c) Clock hands (self-check)' },
      ],
      syllabusObj: [170, 171, 175],
      variants: [
        [1, 0, 20], [1, 0, 15], [1, 0, 25], [1, 10, 20], [1, 15, 15], [1, 0, 30],
        [2, 0, 20], [2, 0, 15], [2, 10, 25], [2, 15, 20], [3, 0, 20], [3, 0, 15],
        [3, 5, 25], [1, 30, 20], [2, 30, 15], [4, 0, 20],
        [1, 5, 10],
        [1, 10, 10],
        [1, 10, 15],
        [1, 55, 15],
        [1, 50, 20],
        [1, 10, 25],
        [1, 45, 25],
        [1, 10, 30],
        [1, 40, 30],
        [1, 10, 35],
        [1, 35, 35],
        [1, 10, 40],
        [1, 30, 40],
        [1, 10, 45],
        [1, 25, 45],
        [2, 20, 10],
        [2, 15, 15],
        [2, 20, 15],
        [2, 10, 20],
        [2, 20, 20],
        [2, 5, 25],
        [2, 20, 25],
        [2, 0, 30],
        [2, 20, 30],
        [2, 55, 30],
        [2, 20, 35],
        [2, 50, 35],
        [2, 20, 40],
        [2, 45, 40],
        [2, 20, 45],
        [2, 40, 45],
        [3, 30, 10],
        [3, 35, 10],
        [3, 30, 15],
        [3, 25, 20],
        [3, 30, 20],
        [3, 20, 25],
        [3, 30, 25],
        [3, 15, 30],
        [3, 30, 30],
        [3, 10, 35],
        [3, 30, 35],
        [3, 5, 40],
        [3, 30, 40],
        [3, 0, 45],
      ],
      render([h0, m0, step], S) {
        const at = (k) => {
          const tot = h0 * 60 + m0 + k * step;
          return [Math.floor(tot / 60), tot % 60];
        };
        const [h1, m1] = at(0), [h2, m2] = at(1), [h3, m3] = at(2), [h4, m4] = at(3), [h5, m5] = at(4);
        const pad = (m) => (m < 10 ? `0${m}` : `${m}`);
        const t5Str = `${h5}:${pad(m5)} p.m.`;
        const t5Re = new RegExp(`^\\s*(0?${h5}|${h5 + 12}):${pad(m5)}(\\s*p\\.?m\\.?)?\\s*$`, 'i');
        // Blank Game 5 clock (no hands)
        const cx = 66, cy = 66, r = 54;
        let ticks = '';
        for (let h = 1; h <= 12; h++) {
          const a = (h * 30 - 90) * Math.PI / 180;
          ticks += `<line x1="${(cx + (r - 5) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 5) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          ticks += `<text x="${(cx + (r - 14) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 14) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">${h}</text>`;
        }
        const blankClock = `<div style="text-align:center;"><div style="font-weight:700;font-size:13.5px;margin-bottom:2px;">Game 5</div>
          <svg viewBox="0 0 132 132" width="122" height="122" aria-label="Blank clock for Game 5">
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>${ticks}<circle cx="${cx}" cy="${cy}" r="3.2" fill="#111"/>
          </svg></div>`;
        return {
          promptHtml: `<p class="q-text">The clocks shown below display the starting time of each of four games numbered 1 to 4. All of the games are in the afternoon.</p>
            <div style="display:grid;grid-template-columns:repeat(2,175px);gap:10px;justify-content:center;margin:8px 0;">
              <div style="text-align:center;">${S.analogClock(h1, m1, 'Game 1')}</div>
              <div style="text-align:center;">${S.analogClock(h2, m2, 'Game 2')}</div>
              <div style="text-align:center;">${S.analogClock(h3, m3, 'Game 3')}</div>
              <div style="text-align:center;">${S.analogClock(h4, m4, 'Game 4')}</div>
            </div>
            <p class="q-text">(a) How many minutes after the start of each game does the next game start? (1 mark)</p>
            <p class="q-text">(b) At what time does Game 5 start? (1 mark)</p>
            <p class="q-text">(c) On the clock below, draw the hands to show the starting time of Game 5 (self-check against solution). (1 mark)</p>
            ${blankClock}`,
          diagramHtml: '',
          answer: { a: step, b: [t5Re], c: null },
          sampleText: { b: t5Str },
          solutionHtml: `<b>Answers: (a) ${step} minutes, (b) ${t5Str}</b> — Times are ${h1}:${pad(m1)}, ${h2}:${pad(m2)}, ${h3}:${pad(m3)}, ${h4}:${pad(m4)} (increasing by ${step} min each game), so Game 5 starts at <b>${t5Str}</b>.<br/><div style="margin-top:6px;">${S.analogClock(h5, m5, `Game 5 (${t5Str})`)}</div>`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'number', prefix: '$',
      syllabusObj: [95, 97],
      variants: [
        ['Sally', 5000, 2, 10], ['Ravi', 4000, 3, 5], ['Maya', 6000, 2, 8],
        ['Devon', 8000, 3, 10], ['Asha', 3000, 4, 5], ['Liam', 5000, 3, 6],
        ['Sita', 2500, 2, 8], ['Kyle', 4500, 2, 10], ['Zara', 7000, 2, 5],
        ['Noah', 6000, 3, 5], ['Tia', 3500, 2, 10], ['Omar', 9000, 2, 5],
        ['Pia', 4000, 4, 6], ['Raj', 5500, 2, 8], ['Nia', 6500, 2, 10],
        ['Cole', 8000, 2, 7.5],
        ['Caleb', 2000, 2, 4],
        ['Chantal', 2400, 2, 7.5],
        ['Cindy', 2500, 2, 10],
        ['Darius', 3000, 2, 15],
        ['Dinesh', 3200, 2, 6],
        ['Eli', 3500, 2, 10],
        ['Eva', 3600, 2, 15],
        ['Farah', 4000, 2, 6],
        ['Gabe', 4200, 2, 9],
        ['Hannah', 4500, 2, 12.5],
        ['Ina', 4800, 2, 6],
        ['Jack', 5000, 2, 9],
        ['Jaden', 5500, 2, 12.5],
        ['Jamie', 6000, 2, 5],
        ['Jayden', 6400, 2, 8],
        ['Joel', 7000, 2, 12.5],
        ['Jordan', 7200, 2, 5],
        ['Kadeem', 7500, 2, 8],
        ['Kamal', 8000, 2, 12],
        ['Keisha', 8500, 2, 4],
        ['Kira', 9000, 2, 8],
        ['Kofi', 9500, 2, 12],
        ['Lana', 10000, 2, 4],
        ['Leo', 12000, 2, 7.5],
        ['Lila', 15000, 2, 10],
        ['Malik', 2000, 3, 4],
        ['Mark', 2400, 3, 7.5],
        ['Max', 2500, 3, 10],
        ['Meera', 3000, 3, 15],
        ['Mike', 3200, 3, 6],
        ['Naomi', 3500, 3, 10],
        ['Neal', 3600, 3, 15],
        ['Nikhil', 4000, 3, 6],
        ['Nisha', 4200, 3, 9],
        ['Pat', 4800, 3, 6],
        ['Paul', 5000, 3, 9],
        ['Raj', 6000, 3, 5],
        ['Ravi', 6400, 3, 8],
        ['Ria', 7000, 3, 12.5],
        ['Rohan', 7200, 3, 5],
        ['Sade', 7500, 3, 8],
        ['Sam', 8000, 3, 12],
        ['Selena', 8500, 3, 4],
        ['Shania', 9000, 3, 8],
        ['Sonia', 9500, 3, 12],
      ],
      render([name, P, T, R]) {
        const si = Number(((P * R * T) / 100).toFixed(2));
        const ans = Number((P + si).toFixed(2));
        const fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ');
        return {
          promptHtml: `<p class="q-text">${name} borrows $${fmt(P)} from the bank and agrees to repay this sum in ${T} years. The bank charges simple interest at a rate of ${R}% per year.<br/>How much does ${name} repay in <b>TOTAL</b>?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: $${fmt(ans)}</b> — Simple Interest = ($${fmt(P)} &times; ${R} &times; ${T}) &divide; 100 = $${fmt(si)}. Total repayment = $${fmt(P)} + $${fmt(si)} = <b>$${fmt(ans)}</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total weight', unit: 'kg' },
        { key: 'b1', label: '(b) Needle between', unit: 'kg' },
        { key: 'b2', label: 'and', unit: 'kg' },
      ],
      syllabusObj: [164, 165, 168],
      variants: [
        [755, 'Bananas', 3250, 'RICE'], [640, 'Plantains', 2500, 'FLOUR'],
        [850, 'Mangoes', 4350, 'SUGAR'], [920, 'Oranges', 1480, 'RICE'],
        [780, 'Bananas', 5620, 'FLOUR'], [560, 'Apples', 2890, 'SUGAR'],
        [835, 'Bananas', 6415, 'RICE'], [690, 'Pawpaw', 3760, 'FLOUR'],
        [945, 'Plantains', 4555, 'RICE'], [475, 'Mangoes', 1825, 'SUGAR'],
        [825, 'Bananas', 7375, 'FLOUR'], [715, 'Oranges', 2685, 'RICE'],
        [660, 'Bananas', 5490, 'SUGAR'], [910, 'Plantains', 3390, 'FLOUR'],
        [540, 'Apples', 8660, 'RICE'], [795, 'Bananas', 4455, 'SUGAR'],
        [350, 'Bananas', 1250, 'RICE'],
        [415, 'Plantains', 1635, 'FLOUR'],
        [480, 'Mangoes', 2020, 'SUGAR'],
        [545, 'Oranges', 2405, 'PEAS'],
        [610, 'Apples', 2790, 'CORNMEAL'],
        [675, 'Pawpaw', 3175, 'OATS'],
        [740, 'Grapes', 3560, 'LENTILS'],
        [805, 'Tomatoes', 3945, 'RICE'],
        [870, 'Carrots', 4330, 'FLOUR'],
        [935, 'Potatoes', 4715, 'SUGAR'],
        [380, 'Bananas', 5100, 'PEAS'],
        [445, 'Plantains', 5485, 'CORNMEAL'],
        [510, 'Mangoes', 5870, 'OATS'],
        [575, 'Oranges', 6255, 'LENTILS'],
        [640, 'Apples', 6640, 'RICE'],
        [705, 'Pawpaw', 7025, 'FLOUR'],
        [770, 'Grapes', 7410, 'SUGAR'],
        [835, 'Tomatoes', 7795, 'PEAS'],
        [900, 'Carrots', 8180, 'CORNMEAL'],
        [965, 'Potatoes', 8565, 'OATS'],
        [410, 'Bananas', 8950, 'LENTILS'],
        [475, 'Plantains', 9335, 'RICE'],
        [540, 'Mangoes', 1320, 'FLOUR'],
        [605, 'Oranges', 1705, 'SUGAR'],
        [670, 'Apples', 2090, 'PEAS'],
        [735, 'Pawpaw', 2475, 'CORNMEAL'],
        [800, 'Grapes', 2860, 'OATS'],
        [865, 'Tomatoes', 3245, 'LENTILS'],
        [930, 'Carrots', 3630, 'RICE'],
        [375, 'Potatoes', 4015, 'FLOUR'],
        [440, 'Bananas', 4400, 'SUGAR'],
        [505, 'Plantains', 4785, 'PEAS'],
        [570, 'Mangoes', 5170, 'CORNMEAL'],
        [635, 'Oranges', 5555, 'OATS'],
        [700, 'Apples', 5940, 'LENTILS'],
        [765, 'Pawpaw', 6325, 'RICE'],
        [830, 'Grapes', 6710, 'FLOUR'],
        [960, 'Carrots', 7480, 'PEAS'],
        [405, 'Potatoes', 7865, 'CORNMEAL'],
        [470, 'Bananas', 8250, 'OATS'],
        [535, 'Plantains', 8635, 'LENTILS'],
        [600, 'Mangoes', 9020, 'RICE'],
        [665, 'Oranges', 9405, 'FLOUR'],
        [730, 'Apples', 1390, 'SUGAR'],
        [795, 'Pawpaw', 1775, 'PEAS'],
      ],
      render([g1, item1, g2, item2]) {
        const totG = g1 + g2;
        const totKg = Number((totG / 1000).toFixed(3));
        const lo = Math.floor(totKg), hi = lo + 1;
        // 0..11 kg dial scale (needle at 0)
        const cx = 82, cy = 82, r = 46;
        let ticks = '';
        for (let i = 0; i < 12; i++) {
          const a = (i * 30 - 90) * Math.PI / 180;
          ticks += `<line x1="${(cx + (r - 5) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 5) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          ticks += `<text x="${(cx + (r - 12) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 12) * Math.sin(a) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="11" font-weight="700">${i}</text>`;
        }
        return {
          promptHtml: `<p class="q-text">(a) Calculate the total weight, in kilograms, of the <b>TWO</b> items shown below. (2 marks)</p>
            <svg viewBox="0 0 280 96" width="260" height="90" aria-label="Two grocery items">
              <path d="M26 32 Q66 54 116 32 Q112 60 68 62 Q30 60 26 32 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <path d="M32 38 Q68 54 112 36" fill="none" stroke="#111" stroke-width="1"/>
              <text x="72" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${g1} g (${item1})</text>
              <path d="M180 24 Q202 12 224 24 L228 66 Q202 72 176 66 Z" fill="#fff" stroke="#111" stroke-width="1.4"/>
              <ellipse cx="202" cy="24" rx="22" ry="6" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
              <text x="202" y="50" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-weight="700">${item2}</text>
              <text x="202" y="84" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${g2} g</text>
            </svg>
            <p class="q-text">(b) If the <b>TWO</b> items are placed together on the scale below, the position of the needle will be between ____ kg and ____ kg. (1 mark)</p>`,
          diagramHtml: `<svg viewBox="0 0 180 144" width="166" height="134" aria-label="Kitchen weighing scale">
            <polygon points="24,20 156,20 144,48 12,48" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <rect x="34" y="48" width="96" height="82" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <polygon points="20,130 144,130 150,140 14,140" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
            ${ticks}
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-weight="700">kg</text>
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 30}" stroke="#111" stroke-width="2"/>
            <circle cx="${cx}" cy="${cy}" r="3.2" fill="#111"/>
          </svg>`,
          answer: { a: totKg, b1: lo, b2: hi },
          solutionHtml: `<b>Answers: (a) ${totKg} kg, (b) between ${lo} kg and ${hi} kg</b> — ${g1} g + ${g2} g = ${totG} g = <b>${totKg} kg</b>, which lies between <b>${lo}</b> and <b>${hi}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'number', unit: 'degrees',
      syllabusObj: [126, 127],
      variants: [
        [12, 4], [12, 3], [12, 5], [12, 6], [12, 7], [12, 8], [12, 9], [12, 10],
        [12, 2], [12, 11], [3, 6], [3, 8], [6, 10], [2, 7], [4, 11], [9, 2],
        [1, 2],
        [1, 4],
        [1, 6],
        [1, 8],
        [1, 10],
        [1, 12],
        [2, 3],
        [2, 5],
        [2, 9],
        [2, 11],
        [2, 1],
        [3, 4],
        [3, 10],
        [3, 12],
        [3, 2],
        [4, 5],
        [4, 7],
        [4, 9],
        [4, 1],
        [4, 3],
        [5, 6],
        [5, 8],
        [5, 10],
        [5, 12],
        [5, 2],
        [5, 4],
        [6, 7],
        [6, 9],
        [6, 11],
        [6, 1],
        [6, 3],
        [6, 5],
        [7, 8],
        [7, 10],
        [7, 12],
        [7, 2],
        [7, 4],
        [7, 6],
        [8, 9],
        [8, 11],
        [8, 1],
        [8, 3],
        [8, 5],
        [8, 7],
        [9, 10],
      ],
      render([startNum, endNum]) {
        const steps = ((endNum - startNum) % 12 + 12) % 12 || 12;
        const ans = steps * 30;
        const cx = 74, cy = 74, r = 58;
        let items = '';
        for (let h = 1; h <= 12; h++) {
          const a = (h * 30 - 90) * Math.PI / 180;
          items += `<line x1="${(cx + (r - 5) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 5) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          items += `<text x="${(cx + (r - 14) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 14) * Math.sin(a) + 4.5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12.5" font-weight="700">${h}</text>`;
        }
        const ha = (startNum * 30 - 90) * Math.PI / 180;
        return {
          promptHtml: `<p class="q-text">The minute hand of the clock below is on ${startNum}. It moves clockwise to ${endNum}. Through what angle does the minute hand turn?</p>`,
          diagramHtml: `<svg viewBox="0 0 148 148" width="136" height="136" aria-label="Clock with minute hand on ${startNum}">
            <defs><marker id="q36-a" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.6"/>
            ${items}
            <line x1="${cx}" y1="${cy}" x2="${(cx + 38 * Math.cos(ha)).toFixed(1)}" y2="${(cy + 38 * Math.sin(ha)).toFixed(1)}" stroke="#111" stroke-width="2.1" marker-end="url(#q36-a)"/>
            <circle cx="${cx}" cy="${cy}" r="3.5" fill="#111"/>
          </svg>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} degrees</b> — Each hour interval is 360&deg; &divide; 12 = 30&deg;. Moving clockwise from ${startNum} to ${endNum} is ${steps} intervals: ${steps} &times; 30&deg; = <b>${ans}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'symmetry_grid',
      syllabusObj: [123, 124],
      variants: [
        [[3,2],[2,1],[2,5],[3,4]],
        [[3,1],[2,1],[2,5],[3,5]],
        [[3,2],[1,1],[1,5],[3,4]],
        [[3,1],[1,2],[1,4],[3,5]],
        [[3,1],[2,2],[1,2],[1,4],[2,4],[3,5]],
        [[3,2],[1,2],[2,3],[1,4],[3,4]],
        [[3,1],[1,1],[2,3],[1,5],[3,5]],
        [[3,1],[2,1],[1,3],[2,5],[3,5]],
        [[3,2],[2,2],[1,3],[2,4],[3,4]],
        [[3,1],[1,2],[2,3],[1,4],[3,5]],
        [[3,2],[1,1],[2,3],[1,5],[3,4]],
        [[3,1],[2,2],[2,4],[3,5]],
        [[3,1],[1,1],[1,2],[2,2],[2,4],[1,4],[1,5],[3,5]],
        [[3,2],[2,1],[1,2],[1,4],[2,5],[3,4]],
        [[3,1],[2,1],[2,2],[1,3],[2,4],[2,5],[3,5]],
        [[3,2],[1,2],[1,4],[3,4]],
        [[3, 0], [0, 0], [1, 3], [0, 6], [3, 6]],
        [[3, 0], [0, 0], [2, 3], [0, 6], [3, 6]],
        [[3, 0], [0, 1], [1, 3], [0, 5], [3, 6]],
        [[3, 0], [0, 1], [2, 3], [0, 5], [3, 6]],
        [[3, 0], [0, 2], [1, 3], [0, 4], [3, 6]],
        [[3, 0], [0, 2], [2, 3], [0, 4], [3, 6]],
        [[3, 0], [1, 0], [0, 3], [1, 6], [3, 6]],
        [[3, 0], [1, 0], [2, 3], [1, 6], [3, 6]],
        [[3, 0], [1, 1], [0, 3], [1, 5], [3, 6]],
        [[3, 0], [1, 1], [2, 3], [1, 5], [3, 6]],
        [[3, 0], [1, 2], [2, 3], [1, 4], [3, 6]],
        [[3, 0], [2, 0], [0, 3], [2, 6], [3, 6]],
        [[3, 0], [2, 0], [1, 3], [2, 6], [3, 6]],
        [[3, 0], [2, 1], [1, 3], [2, 5], [3, 6]],
        [[3, 0], [2, 2], [0, 3], [2, 4], [3, 6]],
        [[3, 0], [2, 2], [1, 3], [2, 4], [3, 6]],
        [[3, 1], [0, 0], [1, 3], [0, 6], [3, 5]],
        [[3, 1], [0, 0], [2, 3], [0, 6], [3, 5]],
        [[3, 1], [0, 1], [1, 3], [0, 5], [3, 5]],
        [[3, 1], [0, 1], [2, 3], [0, 5], [3, 5]],
        [[3, 1], [0, 2], [1, 3], [0, 4], [3, 5]],
        [[3, 1], [0, 2], [2, 3], [0, 4], [3, 5]],
        [[3, 1], [1, 0], [0, 3], [1, 6], [3, 5]],
        [[3, 1], [1, 0], [2, 3], [1, 6], [3, 5]],
        [[3, 1], [1, 1], [0, 3], [1, 5], [3, 5]],
        [[3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6]],
        [[3, 0], [1, 0], [0, 2], [0, 4], [1, 6], [3, 6]],
        [[3, 0], [1, 0], [2, 1], [2, 5], [1, 6], [3, 6]],
        [[3, 0], [1, 0], [2, 2], [2, 4], [1, 6], [3, 6]],
        [[3, 0], [1, 1], [0, 1], [0, 5], [1, 5], [3, 6]],
        [[3, 0], [1, 1], [0, 2], [0, 4], [1, 5], [3, 6]],
        [[3, 0], [1, 1], [2, 1], [2, 5], [1, 5], [3, 6]],
        [[3, 0], [1, 1], [2, 2], [2, 4], [1, 5], [3, 6]],
        [[3, 0], [1, 2], [0, 1], [0, 5], [1, 4], [3, 6]],
        [[3, 0], [1, 2], [0, 2], [0, 4], [1, 4], [3, 6]],
        [[3, 0], [1, 2], [2, 2], [2, 4], [1, 4], [3, 6]],
        [[3, 0], [2, 0], [0, 1], [0, 5], [2, 6], [3, 6]],
        [[3, 0], [2, 0], [0, 2], [0, 4], [2, 6], [3, 6]],
        [[3, 0], [2, 0], [1, 1], [1, 5], [2, 6], [3, 6]],
        [[3, 0], [2, 0], [1, 2], [1, 4], [2, 6], [3, 6]],
        [[3, 0], [2, 1], [0, 1], [0, 5], [2, 5], [3, 6]],
        [[3, 0], [2, 1], [0, 2], [0, 4], [2, 5], [3, 6]],
        [[3, 0], [2, 1], [1, 1], [1, 5], [2, 5], [3, 6]],
        [[3, 0], [2, 2], [0, 1], [0, 5], [2, 4], [3, 6]],
        [[3, 0], [2, 2], [0, 2], [0, 4], [2, 4], [3, 6]],
      ],
      render(leftPts) {
        const rightPts = leftPts.map(([c, r]) => [6 - c, r]);
        const cell = 34, ox = 16, oy = 18, cols = 6, rows = 6;
        let g = '';
        for (let c = 0; c <= cols; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#444" stroke-width="0.9"/>`;
        for (let r = 0; r <= rows; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#444" stroke-width="0.9"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const pqX = ox + 3 * cell;
        const midY = oy + 3 * cell;
        return {
          promptHtml: `<p class="q-text">(a) <b>PQ</b> is a mirror line. Draw the image of the shape given on the grid below (click grid points to the right of PQ). (1 mark)</p>
            <p class="q-text">(b) Identify/draw another line of symmetry on the new shape formed above (check against worked solution). (1 mark)</p>`,
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="248" height="252" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="3" data-maxc="6" data-maxr="6">
            ${g}
            <line x1="${pqX}" y1="${oy}" x2="${pqX}" y2="${oy + rows * cell}" stroke="#111" stroke-width="2.4"/>
            <text x="${pqX + 8}" y="${oy + 16}" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">P</text>
            <text x="${pqX + 8}" y="${oy + rows * cell - 6}" font-family="Times New Roman, serif" font-size="14" font-style="italic" font-weight="700">Q</text>
            <polyline points="${toStr(leftPts)}" fill="none" stroke="#111" stroke-width="2.4"/>
            <g class="sym-sol" style="display:none;">
              <polyline points="${toStr(rightPts)}" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="6,4"/>
              <line x1="${ox}" y1="${midY}" x2="${ox + cols * cell}" y2="${midY}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4"/>
            </g>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.4"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${pqX - 6}" y="${oy - 6}" width="${3 * cell + 12}" height="${rows * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: rightPts,
          solutionHtml: `<b>Answers:</b> (a) Reflect each vertex across <b>PQ</b> (column 3): ${rightPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')} (green dashed). (b) The second line of symmetry is the <b>horizontal midline</b> across row 3 (red dashed line in solution).`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: 'Row 1 blank' },
        { key: 'b', label: 'Row 2 blank' },
        { key: 'c', label: 'Row 3 blank' },
      ],
      syllabusObj: [111, 114, 115, 116],
      variants: [
        [['Square', 4, 4, null, 2], ['Isosceles triangle', 3, null, 0, 2], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Rectangle', 4, '2 pairs', null, 2], ['Equilateral triangle', 3, null, 0, 3], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Rhombus', 4, 4, null, 2], ['Scalene triangle', 3, null, 0, 0], [null, 4, 4, 2, 'Square', /^(square|rhombus)$/i]],
        [['Parallelogram', 4, '2 pairs', null, 2], ['Regular pentagon', 5, null, 0, 5], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Trapezium', 4, 0, null, 1], ['Square', 4, null, 2, 4], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Regular hexagon', 6, 6, null, 3], ['Isosceles triangle', 3, null, 0, 2], [null, 4, 0, 1, 'Trapezium', /^trapezium$/i]],
        [['Square', 4, null, 2, 4], ['Trapezium', 4, 0, null, 1], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Rhombus', 4, null, 2, 4], ['Regular hexagon', 6, 6, null, 3], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Regular octagon', 8, 8, null, 4], ['Equilateral triangle', 3, null, 0, 3], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Rectangle', 4, '2 pairs', null, 2], ['Regular pentagon', 5, null, 0, 5], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Kite', 4, '2 pairs', null, 0], ['Square', 4, null, 2, 4], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Square', 4, 4, null, 2], ['Regular hexagon', 6, null, 3, 6], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Parallelogram', 4, '2 pairs', null, 2], ['Isosceles triangle', 3, null, 0, 2], [null, 5, 5, 0, 'Regular pentagon', /^(regular\s+)?pentagon$/i]],
        [['Trapezium', 4, 0, null, 1], ['Equilateral triangle', 3, null, 0, 3], [null, 6, 6, 3, 'Regular hexagon', /^(regular\s+)?hexagon$/i]],
        [['Rhombus', 4, 4, null, 2], ['Regular octagon', 8, null, 4, 8], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Kite', 4, '2 pairs', null, 0], ['Scalene triangle', 3, null, 0, 0], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Square', 4, 4, null, 2], ['Rectangle', 4, '2 pairs', null, 2], [null, 4, '2 pairs', 2, 'Parallelogram', /^(parallelogram|rectangle)$/i]],
        [['Rectangle', null, '2 pairs', 2, 4], ['Rhombus', 4, null, 2, 4], [null, 4, 0, 1, 'Trapezium', /^trapezium$/i]],
        [['Rhombus', 4, 4, null, 2], ['Parallelogram', 4, '2 pairs', null, 2], [null, 4, '2 pairs', 0, 'Kite', /^kite$/i]],
        [['Parallelogram', null, '2 pairs', 2, 4], ['Trapezium', 4, null, 1, 0], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Trapezium', 4, 0, null, 1], ['Kite', 4, '2 pairs', null, 0], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Kite', null, '2 pairs', 0, 4], ['Equilateral triangle', 3, null, 0, 3], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Equilateral triangle', 3, 3, null, 0], ['Isosceles triangle', 3, null, 0, 2], [null, 5, 5, 0, 'Regular pentagon', /^(regular\s+)?pentagon$/i]],
        [['Isosceles triangle', null, 2, 0, 3], ['Scalene triangle', 3, null, 0, 0], [null, 6, 6, 3, 'Regular hexagon', /^(regular\s+)?hexagon$/i]],
        [['Scalene triangle', 3, 0, null, 0], ['Regular pentagon', 5, null, 0, 5], [null, 7, 7, 0, 'Regular heptagon', /^(regular\s+)?heptagon$/i]],
        [['Regular pentagon', null, 5, 0, 5], ['Regular hexagon', 6, null, 3, 6], [null, 8, 8, 4, 'Regular octagon', /^(regular\s+)?octagon$/i]],
        [['Regular hexagon', 6, 6, null, 3], ['Regular heptagon', 7, null, 0, 7], [null, 9, 9, 0, 'Regular nonagon', /^(regular\s+)?nonagon$/i]],
        [['Regular heptagon', null, 7, 0, 7], ['Regular octagon', 8, null, 4, 8], [null, 10, 10, 5, 'Regular decagon', /^(regular\s+)?decagon$/i]],
        [['Regular octagon', 8, 8, null, 4], ['Regular nonagon', 9, null, 0, 9], [null, 4, 4, 2, 'Square', /^(square|rhombus)$/i]],
        [['Regular nonagon', null, 9, 0, 9], ['Regular decagon', 10, null, 5, 10], [null, 4, '2 pairs', 2, 'Rectangle', /^(rectangle|parallelogram)$/i]],
        [['Regular decagon', 10, 10, null, 5], ['Square', 4, null, 2, 4], [null, 4, 4, 2, 'Rhombus', /^(rhombus|square)$/i]],
        [['Square', null, 4, 2, 4], ['Rhombus', 4, null, 2, 4], [null, 4, 0, 1, 'Trapezium', /^trapezium$/i]],
        [['Rectangle', 4, '2 pairs', null, 2], ['Parallelogram', 4, '2 pairs', null, 2], [null, 4, '2 pairs', 0, 'Kite', /^kite$/i]],
        [['Rhombus', null, 4, 2, 4], ['Trapezium', 4, null, 1, 0], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Parallelogram', 4, '2 pairs', null, 2], ['Kite', 4, '2 pairs', null, 0], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Trapezium', null, 0, 1, 4], ['Equilateral triangle', 3, null, 0, 3], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Kite', 4, '2 pairs', null, 0], ['Isosceles triangle', 3, null, 0, 2], [null, 5, 5, 0, 'Regular pentagon', /^(regular\s+)?pentagon$/i]],
        [['Equilateral triangle', null, 3, 0, 3], ['Scalene triangle', 3, null, 0, 0], [null, 6, 6, 3, 'Regular hexagon', /^(regular\s+)?hexagon$/i]],
        [['Isosceles triangle', 3, 2, null, 0], ['Regular pentagon', 5, null, 0, 5], [null, 7, 7, 0, 'Regular heptagon', /^(regular\s+)?heptagon$/i]],
        [['Scalene triangle', null, 0, 0, 3], ['Regular hexagon', 6, null, 3, 6], [null, 8, 8, 4, 'Regular octagon', /^(regular\s+)?octagon$/i]],
        [['Regular pentagon', 5, 5, null, 0], ['Regular heptagon', 7, null, 0, 7], [null, 9, 9, 0, 'Regular nonagon', /^(regular\s+)?nonagon$/i]],
        [['Regular hexagon', null, 6, 3, 6], ['Regular octagon', 8, null, 4, 8], [null, 10, 10, 5, 'Regular decagon', /^(regular\s+)?decagon$/i]],
        [['Regular heptagon', 7, 7, null, 0], ['Regular nonagon', 9, null, 0, 9], [null, 4, 4, 2, 'Square', /^(square|rhombus)$/i]],
        [['Regular octagon', null, 8, 4, 8], ['Regular decagon', 10, null, 5, 10], [null, 4, '2 pairs', 2, 'Rectangle', /^(rectangle|parallelogram)$/i]],
        [['Regular nonagon', 9, 9, null, 0], ['Square', 4, null, 2, 4], [null, 4, 4, 2, 'Rhombus', /^(rhombus|square)$/i]],
        [['Regular decagon', null, 10, 5, 10], ['Rectangle', 4, '2 pairs', null, 2], [null, 4, '2 pairs', 2, 'Parallelogram', /^(parallelogram|rectangle)$/i]],
        [['Square', 4, 4, null, 2], ['Parallelogram', 4, '2 pairs', null, 2], [null, 3, 3, 0, 'Equilateral triangle', /^equilateral(\s+triangle)?$/i]],
        [['Rectangle', null, '2 pairs', 2, 4], ['Trapezium', 4, null, 1, 0], [null, 3, 2, 0, 'Isosceles triangle', /^isosceles(\s+triangle)?$/i]],
        [['Rhombus', 4, 4, null, 2], ['Kite', 4, '2 pairs', null, 0], [null, 3, 0, 0, 'Scalene triangle', /^scalene(\s+triangle)?$/i]],
        [['Parallelogram', null, '2 pairs', 2, 4], ['Equilateral triangle', 3, null, 0, 3], [null, 5, 5, 0, 'Regular pentagon', /^(regular\s+)?pentagon$/i]],
        [['Trapezium', 4, 0, null, 1], ['Isosceles triangle', 3, null, 0, 2], [null, 6, 6, 3, 'Regular hexagon', /^(regular\s+)?hexagon$/i]],
        [['Kite', null, '2 pairs', 0, 4], ['Scalene triangle', 3, null, 0, 0], [null, 7, 7, 0, 'Regular heptagon', /^(regular\s+)?heptagon$/i]],
        [['Equilateral triangle', 3, 3, null, 0], ['Regular pentagon', 5, null, 0, 5], [null, 8, 8, 4, 'Regular octagon', /^(regular\s+)?octagon$/i]],
        [['Isosceles triangle', null, 2, 0, 3], ['Regular hexagon', 6, null, 3, 6], [null, 9, 9, 0, 'Regular nonagon', /^(regular\s+)?nonagon$/i]],
        [['Scalene triangle', 3, 0, null, 0], ['Regular heptagon', 7, null, 0, 7], [null, 10, 10, 5, 'Regular decagon', /^(regular\s+)?decagon$/i]],
        [['Regular pentagon', null, 5, 0, 5], ['Regular octagon', 8, null, 4, 8], [null, 4, 4, 2, 'Square', /^(square|rhombus)$/i]],
        [['Regular hexagon', 6, 6, null, 3], ['Regular nonagon', 9, null, 0, 9], [null, 4, '2 pairs', 2, 'Rectangle', /^(rectangle|parallelogram)$/i]],
        [['Regular heptagon', null, 7, 0, 7], ['Regular decagon', 10, null, 5, 10], [null, 4, 4, 2, 'Rhombus', /^(rhombus|square)$/i]],
        [['Regular octagon', 8, 8, null, 4], ['Square', 4, null, 2, 4], [null, 4, '2 pairs', 2, 'Parallelogram', /^(parallelogram|rectangle)$/i]],
        [['Regular nonagon', null, 9, 0, 9], ['Rectangle', 4, '2 pairs', null, 2], [null, 4, 0, 1, 'Trapezium', /^trapezium$/i]],
        [['Regular decagon', 10, 10, null, 5], ['Rhombus', 4, null, 2, 4], [null, 4, '2 pairs', 0, 'Kite', /^kite$/i]],
      ],
      render([r1, r2, r3]) {
        const cell = (v) => (v === null ? '<b>______</b>' : v);
        const mkAns = (row) => (row[5] ? [row[5]] : row[4]);
        const ans = { a: mkAns(r1), b: mkAns(r2), c: mkAns(r3) };
        const sample = {};
        if (r1[5]) sample.a = r1[4];
        if (r2[5]) sample.b = r2[4];
        if (r3[5]) sample.c = r3[4];
        return {
          promptHtml: `<p class="q-text">Complete the table below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Plane shape</th><th>Number of sides</th><th>Number of equal sides</th><th>Number of pairs of parallel sides</th></tr>
              <tr><td>${cell(r1[0])}</td><td>${cell(r1[1])}</td><td>${cell(r1[2])}</td><td>${cell(r1[3])}</td></tr>
              <tr><td>${cell(r2[0])}</td><td>${cell(r2[1])}</td><td>${cell(r2[2])}</td><td>${cell(r2[3])}</td></tr>
              <tr><td>${cell(r3[0])}</td><td>${cell(r3[1])}</td><td>${cell(r3[2])}</td><td>${cell(r3[3])}</td></tr>
            </table>`,
          diagramHtml: '',
          answer: ans,
          sampleText: sample,
          solutionHtml: `<b>Answers:</b> Row 1 = <b>${r1[4]}</b>; Row 2 = <b>${r2[4]}</b>; Row 3 = <b>${r3[4]}</b>.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) matches solid' },
        { key: 'b', label: '(b) matches solid' },
        { key: 'c', label: '(c) matches solid' },
      ],
      syllabusObj: [100, 101, 102],
      variants: [
        [['cuboid', 'sqpyramid', 'cone'], ['sqpyramid', 'cone', 'cuboid']],
        [['cone', 'cuboid', 'sqpyramid'], ['cuboid', 'sqpyramid', 'cone']],
        [['cube', 'cylinder', 'cone'], ['cone', 'cube', 'cylinder']],
        [['cylinder', 'sqpyramid', 'cube'], ['cube', 'cylinder', 'sqpyramid']],
        [['triprism', 'cone', 'cuboid'], ['cuboid', 'triprism', 'cone']],
        [['sqpyramid', 'triprism', 'cylinder'], ['cylinder', 'sqpyramid', 'triprism']],
        [['cube', 'triprism', 'sqpyramid'], ['sqpyramid', 'cube', 'triprism']],
        [['cone', 'cylinder', 'triprism'], ['triprism', 'cone', 'cylinder']],
        [['cuboid', 'cylinder', 'sqpyramid'], ['sqpyramid', 'cuboid', 'cylinder']],
        [['cylinder', 'cone', 'cuboid'], ['cuboid', 'cylinder', 'cone']],
        [['triprism', 'cube', 'cone'], ['cone', 'triprism', 'cube']],
        [['sqpyramid', 'cube', 'cylinder'], ['cylinder', 'sqpyramid', 'cube']],
        [['cuboid', 'triprism', 'cone'], ['cone', 'cuboid', 'triprism']],
        [['cone', 'sqpyramid', 'cube'], ['cube', 'cone', 'sqpyramid']],
        [['cylinder', 'triprism', 'cuboid'], ['cuboid', 'cylinder', 'triprism']],
        [['cube', 'cone', 'sqpyramid'], ['sqpyramid', 'cube', 'cone']],
        [['cuboid', 'cube', 'sqpyramid'], ['cube', 'sqpyramid', 'cuboid']],
        [['cube', 'cone', 'cuboid'], ['cuboid', 'cube', 'cone']],
        [['cylinder', 'cuboid', 'cube'], ['cuboid', 'cube', 'cylinder']],
        [['cuboid', 'cube', 'triprism'], ['triprism', 'cuboid', 'cube']],
        [['cube', 'tripyramid', 'cuboid'], ['tripyramid', 'cuboid', 'cube']],
        [['hexprism', 'cuboid', 'cube'], ['cube', 'hexprism', 'cuboid']],
        [['sqpyramid', 'cylinder', 'cuboid'], ['cuboid', 'sqpyramid', 'cylinder']],
        [['triprism', 'cuboid', 'sqpyramid'], ['cuboid', 'sqpyramid', 'triprism']],
        [['cuboid', 'sqpyramid', 'tripyramid'], ['tripyramid', 'cuboid', 'sqpyramid']],
        [['sqpyramid', 'hexprism', 'cuboid'], ['hexprism', 'cuboid', 'sqpyramid']],
        [['cylinder', 'cuboid', 'cone'], ['cone', 'cylinder', 'cuboid']],
        [['cuboid', 'cone', 'triprism'], ['cone', 'triprism', 'cuboid']],
        [['cone', 'tripyramid', 'cuboid'], ['cuboid', 'cone', 'tripyramid']],
        [['hexprism', 'cuboid', 'cone'], ['cuboid', 'cone', 'hexprism']],
        [['cuboid', 'cylinder', 'triprism'], ['triprism', 'cuboid', 'cylinder']],
        [['cylinder', 'tripyramid', 'cuboid'], ['tripyramid', 'cuboid', 'cylinder']],
        [['hexprism', 'cuboid', 'cylinder'], ['cylinder', 'hexprism', 'cuboid']],
        [['cuboid', 'triprism', 'tripyramid'], ['triprism', 'tripyramid', 'cuboid']],
        [['triprism', 'hexprism', 'cuboid'], ['cuboid', 'triprism', 'hexprism']],
        [['hexprism', 'cuboid', 'tripyramid'], ['cuboid', 'tripyramid', 'hexprism']],
        [['cube', 'sqpyramid', 'cone'], ['cone', 'cube', 'sqpyramid']],
        [['sqpyramid', 'cylinder', 'cube'], ['cylinder', 'cube', 'sqpyramid']],
        [['triprism', 'cube', 'sqpyramid'], ['sqpyramid', 'triprism', 'cube']],
        [['cube', 'sqpyramid', 'tripyramid'], ['sqpyramid', 'tripyramid', 'cube']],
        [['sqpyramid', 'hexprism', 'cube'], ['cube', 'sqpyramid', 'hexprism']],
        [['cylinder', 'cube', 'cone'], ['cube', 'cone', 'cylinder']],
        [['cube', 'cone', 'triprism'], ['triprism', 'cube', 'cone']],
        [['cone', 'tripyramid', 'cube'], ['tripyramid', 'cube', 'cone']],
        [['hexprism', 'cube', 'cone'], ['cone', 'hexprism', 'cube']],
        [['cube', 'cylinder', 'triprism'], ['cylinder', 'triprism', 'cube']],
        [['cylinder', 'tripyramid', 'cube'], ['cube', 'cylinder', 'tripyramid']],
        [['hexprism', 'cube', 'cylinder'], ['cube', 'cylinder', 'hexprism']],
        [['cube', 'triprism', 'tripyramid'], ['tripyramid', 'cube', 'triprism']],
        [['triprism', 'hexprism', 'cube'], ['hexprism', 'cube', 'triprism']],
        [['hexprism', 'cube', 'tripyramid'], ['tripyramid', 'hexprism', 'cube']],
        [['sqpyramid', 'cone', 'cylinder'], ['cone', 'cylinder', 'sqpyramid']],
        [['cone', 'triprism', 'sqpyramid'], ['sqpyramid', 'cone', 'triprism']],
        [['tripyramid', 'sqpyramid', 'cone'], ['sqpyramid', 'cone', 'tripyramid']],
        [['sqpyramid', 'cone', 'hexprism'], ['hexprism', 'sqpyramid', 'cone']],
        [['cylinder', 'triprism', 'sqpyramid'], ['triprism', 'sqpyramid', 'cylinder']],
        [['tripyramid', 'sqpyramid', 'cylinder'], ['cylinder', 'tripyramid', 'sqpyramid']],
        [['sqpyramid', 'cylinder', 'hexprism'], ['cylinder', 'hexprism', 'sqpyramid']],
        [['triprism', 'tripyramid', 'sqpyramid'], ['sqpyramid', 'triprism', 'tripyramid']],
        [['hexprism', 'sqpyramid', 'triprism'], ['sqpyramid', 'triprism', 'hexprism']],
        [['sqpyramid', 'tripyramid', 'hexprism'], ['hexprism', 'sqpyramid', 'tripyramid']],
      ],
      render([nets, solids]) {
        const meta = {
          cuboid: {
            name: 'Cuboid', re: 'cuboid|rectangular\\s+prism',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><rect x="10" y="24" width="22" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="32" y="24" width="22" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="54" y="24" width="22" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="76" y="24" width="22" height="44" fill="#fff" stroke="#111" stroke-width="1.3"/><line x1="10" y1="46" x2="98" y2="46" stroke="#111" stroke-width="1"/><rect x="54" y="4" width="22" height="20" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="54" y="68" width="22" height="20" fill="#fff" stroke="#111" stroke-width="1.3"/></svg>`,
            solid: `<svg viewBox="0 0 74 86" width="66" height="76"><rect x="14" y="22" width="32" height="52" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="14,22 28,10 60,10 46,22" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><polygon points="46,22 60,10 60,62 46,74" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/><line x1="28" y1="10" x2="28" y2="62" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/><line x1="14" y1="74" x2="28" y2="62" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/><line x1="28" y1="62" x2="60" y2="62" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/></svg>`,
          },
          cube: {
            name: 'Cube', re: 'cube',
            net: `<svg viewBox="0 0 116 86" width="108" height="80"><rect x="12" y="30" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="34" y="30" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="56" y="30" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="78" y="30" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="34" y="8" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="34" y="52" width="22" height="22" fill="#fff" stroke="#111" stroke-width="1.3"/></svg>`,
            solid: `<svg viewBox="0 0 74 74" width="66" height="66"><rect x="12" y="24" width="38" height="38" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="12,24 26,10 64,10 50,24" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><polygon points="50,24 64,10 64,48 50,62" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          sqpyramid: {
            name: 'Square-based pyramid', re: '(square[\\s-]*based\\s+)?pyramid',
            net: `<svg viewBox="0 0 116 106" width="108" height="98"><rect x="44" y="39" width="28" height="28" fill="#fff" stroke="#111" stroke-width="1.2" stroke-dasharray="4,2"/><polygon points="44,39 58,6 72,39" fill="none" stroke="#111" stroke-width="1.4"/><polygon points="44,67 58,100 72,67" fill="none" stroke="#111" stroke-width="1.4"/><polygon points="44,39 10,53 44,67" fill="none" stroke="#111" stroke-width="1.4"/><polygon points="72,39 106,53 72,67" fill="none" stroke="#111" stroke-width="1.4"/></svg>`,
            solid: `<svg viewBox="0 0 78 78" width="70" height="70"><polygon points="39,8 12,56 42,68" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="39,8 42,68 68,52" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/><line x1="12" y1="56" x2="38" y2="42" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/><line x1="38" y1="42" x2="68" y2="52" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/><line x1="39" y1="8" x2="38" y2="42" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/></svg>`,
          },
          cone: {
            name: 'Cone', re: 'cone',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><polygon points="58,8 12,58 104,58" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="58" cy="74" r="16" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
            solid: `<svg viewBox="0 0 76 78" width="68" height="70"><polygon points="38,8 12,60 64,60" fill="#fff" stroke="#111" stroke-width="1.4"/><ellipse cx="38" cy="60" rx="26" ry="8" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          cylinder: {
            name: 'Cylinder', re: 'cylinder',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><rect x="18" y="34" width="80" height="28" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="58" cy="19" r="15" fill="#fff" stroke="#111" stroke-width="1.4"/><circle cx="58" cy="77" r="15" fill="#fff" stroke="#111" stroke-width="1.4"/></svg>`,
            solid: `<svg viewBox="0 0 74 78" width="66" height="70"><ellipse cx="37" cy="16" rx="22" ry="8" fill="#f3f4f6" stroke="#111" stroke-width="1.4"/><line x1="15" y1="16" x2="15" y2="62" stroke="#111" stroke-width="1.4"/><line x1="59" y1="16" x2="59" y2="62" stroke="#111" stroke-width="1.4"/><path d="M15 62 A22 8 0 0 0 59 62" fill="none" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          triprism: {
            name: 'Triangular prism', re: 'triangular\\s+prism',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><rect x="16" y="28" width="26" height="40" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="42" y="28" width="26" height="40" fill="#fff" stroke="#111" stroke-width="1.3"/><rect x="68" y="28" width="26" height="40" fill="#fff" stroke="#111" stroke-width="1.3"/><polygon points="42,28 55,6 68,28" fill="#fff" stroke="#111" stroke-width="1.3"/><polygon points="42,68 55,90 68,68" fill="#fff" stroke="#111" stroke-width="1.3"/></svg>`,
            solid: `<svg viewBox="0 0 86 72" width="78" height="64"><polygon points="10,60 34,14 58,60" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="34,14 58,60 78,48 54,6" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/></svg>`,
          },
          tripyramid: {
            name: 'Triangular-based pyramid', re: '(triangular[\\s-]*based\\s+pyramid|tetrahedron)',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><polygon points="58,10 18,82 98,82" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="38,46 78,46 58,82" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="4,2"/></svg>`,
            solid: `<svg viewBox="0 0 78 78" width="70" height="70"><polygon points="39,8 12,58 44,68" fill="#fff" stroke="#111" stroke-width="1.4"/><polygon points="39,8 44,68 68,52" fill="#e5e7eb" stroke="#111" stroke-width="1.4"/><line x1="12" y1="58" x2="68" y2="52" stroke="#111" stroke-width="1" stroke-dasharray="3,2"/></svg>`,
          },
          hexprism: {
            name: 'Hexagonal prism', re: 'hexagonal\\s+prism',
            net: `<svg viewBox="0 0 116 96" width="108" height="90"><rect x="14" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="28" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="42" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="56" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="70" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><rect x="84" y="34" width="14" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/><polygon points="42,34 36,22 42,10 56,10 62,22 56,34" fill="#fff" stroke="#111" stroke-width="1.2"/><polygon points="42,62 36,74 42,86 56,86 62,74 56,62" fill="#fff" stroke="#111" stroke-width="1.2"/></svg>`,
            solid: `<svg viewBox="0 0 88 76" width="80" height="68"><polygon points="10,28 22,16 40,16 52,28 40,62 22,62" fill="#fff" stroke="#111" stroke-width="1.3"/><polygon points="22,16 40,16 64,10 46,10" fill="#f3f4f6" stroke="#111" stroke-width="1.3"/><polygon points="40,16 52,28 76,22 64,10" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/><polygon points="52,28 40,62 64,56 76,22" fill="#d1d5db" stroke="#111" stroke-width="1.3"/></svg>`,
          },
        };
        const nums = ['1', '2', '3'];
        const ansFor = (netKey) => {
          const idx = solids.indexOf(netKey);
          const n = nums[idx];
          return { n, name: meta[netKey].name, re: new RegExp(`^\\s*(${n}|${meta[netKey].re})\\s*$`, 'i') };
        };
        const aA = ansFor(nets[0]), aB = ansFor(nets[1]), aC = ansFor(nets[2]);
        const rowsHtml = [0, 1, 2].map((i) => `
          <tr>
            <td style="border:none;text-align:left;vertical-align:middle;"><b>(${['a', 'b', 'c'][i]})</b></td>
            <td style="border:none;text-align:center;vertical-align:middle;">${meta[nets[i]].net}</td>
            <td style="border:none;width:40px;"></td>
            <td style="border:none;text-align:center;vertical-align:middle;"><b>${nums[i]}.</b> ${meta[solids[i]].solid}</td>
          </tr>`).join('');
        return {
          promptHtml: `<p class="q-text">Match each net <b>(a), (b), (c)</b> to its solid <b>1, 2, or 3</b> below (enter the solid number or solid name).</p>
            <table style="margin:6px auto;border-collapse:collapse;">${rowsHtml}</table>`,
          diagramHtml: '',
          answer: { a: [aA.re], b: [aB.re], c: [aC.re] },
          sampleText: { a: aA.n, b: aB.n, c: aC.n },
          solutionHtml: `<b>Answers:</b> (a) &rarr; <b>${aA.n} (${aA.name})</b>; (b) &rarr; <b>${aB.n} (${aB.name})</b>; (c) &rarr; <b>${aC.n} (${aC.name})</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Symbols for Sailors', unit: 'symbols' },
        { key: 'b', label: '(b) Difference', unit: 'people' },
      ],
      syllabusObj: [179, 180],
      variants: [
        [1000, 1, 6, 4, 2], [500, 2, 7, 5, 3], [1000, 2, 7, 3, 2], [200, 3, 8, 5, 2],
        [500, 1, 6, 4, 2], [1000, 3, 8, 5, 3], [250, 2, 7, 6, 3], [1000, 2, 5, 3, 1],
        [500, 3, 8, 6, 2], [100, 2, 7, 4, 3], [1000, 1, 8, 5, 4], [500, 2, 6, 3, 1],
        [200, 4, 7, 6, 2], [1000, 2, 6, 5, 1], [500, 1, 7, 4, 3], [250, 3, 8, 4, 2],
        [100, 1, 3, 3, 1],
        [200, 2, 6, 6, 3],
        [250, 3, 5, 2, 1],
        [300, 4, 8, 5, 3],
        [400, 5, 7, 8, 1],
        [500, 1, 6, 4, 3],
        [600, 2, 3, 7, 1],
        [750, 3, 8, 3, 3],
        [800, 4, 5, 6, 1],
        [1000, 5, 6, 2, 3],
        [1500, 1, 7, 5, 1],
        [2000, 2, 8, 8, 3],
        [100, 3, 3, 4, 1],
        [200, 4, 6, 7, 3],
        [250, 5, 5, 3, 1],
        [300, 1, 8, 6, 3],
        [400, 2, 7, 2, 1],
        [500, 3, 6, 5, 3],
        [600, 4, 3, 8, 1],
        [750, 5, 8, 4, 3],
        [800, 1, 5, 7, 1],
        [1000, 2, 6, 3, 3],
        [1500, 3, 7, 6, 1],
        [2000, 4, 8, 2, 3],
        [100, 5, 3, 5, 1],
        [200, 1, 6, 8, 3],
        [250, 2, 5, 4, 1],
        [300, 3, 8, 7, 3],
        [400, 4, 7, 3, 1],
        [500, 5, 6, 6, 3],
        [600, 1, 3, 2, 1],
        [750, 2, 8, 5, 3],
        [800, 3, 5, 8, 1],
        [1000, 4, 6, 4, 3],
        [1500, 5, 7, 7, 1],
        [2000, 1, 8, 3, 3],
        [100, 2, 3, 6, 1],
        [200, 3, 6, 2, 3],
        [250, 4, 5, 5, 1],
        [300, 5, 8, 8, 3],
        [400, 1, 7, 4, 1],
        [500, 2, 6, 7, 3],
        [600, 3, 3, 3, 1],
        [750, 4, 8, 6, 3],
        [800, 5, 5, 2, 1],
      ],
      render([unitVal, cow, war, sail, amer]) {
        const sailPop = sail * unitVal;
        const diff = (war - amer) * unitVal;
        const stick = (x, y) => `<g transform="translate(${x},${y})">
          <circle cx="0" cy="-10" r="3.5" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="-6.5" x2="0" y2="4" stroke="#111" stroke-width="1.2"/>
          <line x1="-5" y1="-2" x2="5" y2="-2" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="4" x2="-4" y2="11" stroke="#111" stroke-width="1.2"/>
          <line x1="0" y1="4" x2="4" y2="11" stroke="#111" stroke-width="1.2"/>
        </g>`;
        const drawPic = (includeSailors) => {
          const rows = [['Cowboys', cow], ['Warriors', war], ['Sailors', includeSailors ? sail : 0], ['Amerindians', amer]];
          let body = '';
          rows.forEach(([lbl, cnt], r) => {
            const y = 58 + r * 30;
            body += `<text x="92" y="${y + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${lbl}</text>`;
            for (let i = 0; i < cnt; i++) body += stick(116 + i * 24, y);
          });
          return `<svg viewBox="0 0 330 174" width="318" height="168" aria-label="Carnival bands pictograph">
            ${stick(76, 20)}
            <text x="90" y="24" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">represents ${unitVal} people</text>
            <line x1="98" y1="40" x2="98" y2="164" stroke="#111" stroke-width="1.3"/>
            <line x1="98" y1="164" x2="316" y2="164" stroke="#111" stroke-width="1.3"/>
            ${body}
          </svg>`;
        };
        return {
          promptHtml: `<p class="q-text">The pictograph below shows the number of people in different carnival bands.</p>
            ${drawPic(false)}
            <p class="q-text">(a) There are ${sailPop} people in the sailor band. How many stick-figure symbols should be drawn to complete the pictograph for Sailors? (1 mark)</p>
            <p class="q-text">(b) How many <b>MORE</b> people are in Warriors than in Amerindians? (1 mark)</p>`,
          diagramHtml: '',
          answer: { a: sail, b: diff },
          solutionHtml: `<b>Answers: (a) ${sail} symbols, (b) ${diff} people</b> — (a) ${sailPop} &divide; ${unitVal} = <b>${sail}</b> symbols. (b) Warriors (${war * unitVal}) &minus; Amerindians (${amer * unitVal}) = <b>${diff}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total students', unit: 'students' },
        { key: 'b', label: '(b) More classes needed', unit: 'classes' },
      ],
      syllabusObj: [21, 22, 23, 31],
      variants: [
        ['Riverside', 15, 35, 25], ['Hilltop', 12, 30, 24], ['Valley', 16, 35, 28],
        ['Central', 14, 30, 21], ['Bayview', 18, 30, 27], ['Sunrise', 15, 32, 24],
        ['Greenfield', 12, 35, 28], ['Northside', 20, 30, 25], ['Westwood', 16, 30, 24],
        ['Palm Grove', 15, 28, 21], ['St. James', 18, 35, 30], ['Southland', 14, 30, 20],
        ['Maraval', 12, 40, 30], ['Savannah', 20, 35, 28], ['Eastside', 16, 25, 20],
        ['Belmont', 15, 36, 27],
        ['Arima', 10, 24, 20],
        ['Arouca', 10, 28, 20],
        ['Barataria', 10, 30, 20],
        ['Biche', 10, 32, 20],
        ['Blanchisseuse', 10, 35, 25],
        ['Brasso', 10, 36, 18],
        ['California', 10, 40, 20],
        ['Carapichaima', 10, 42, 20],
        ['Caroni', 10, 45, 25],
        ['Cedros', 12, 24, 18],
        ['Chaguanas', 12, 25, 20],
        ['Claxton Bay', 12, 28, 21],
        ['Couva', 12, 30, 18],
        ['Cunupia', 12, 32, 24],
        ['Curepe', 12, 35, 20],
        ['Debe', 12, 36, 18],
        ['Diego Martin', 12, 40, 20],
        ['El Socorro', 12, 42, 21],
        ['Erin', 12, 45, 27],
        ['Fyzabad', 14, 24, 21],
        ['Gasparillo', 14, 30, 20],
        ['Gran Couva', 14, 32, 28],
        ['Guaico', 14, 36, 21],
        ['Guayaguayare', 14, 40, 28],
        ['La Brea', 14, 42, 28],
        ['La Romain', 14, 45, 30],
        ['Laventille', 15, 24, 18],
        ['Longdenville', 15, 28, 20],
        ['Manzanilla', 15, 30, 18],
        ['Marabella', 15, 32, 20],
        ['Mayaro', 15, 35, 21],
        ['Moruga', 15, 36, 20],
        ['Mt. Hope', 15, 40, 24],
        ['Oropouche', 15, 42, 30],
        ['Penal', 15, 45, 25],
        ['Petit Valley', 16, 25, 20],
        ['Point Fortin', 16, 30, 20],
        ['Princes Town', 16, 35, 20],
        ['Rio Claro', 16, 36, 24],
        ['San Juan', 16, 40, 32],
        ['Sangre Grande', 16, 42, 24],
        ['Santa Cruz', 16, 45, 30],
        ['Scarborough', 18, 24, 18],
        ['Siparia', 18, 25, 18],
        ['Tunapuna', 18, 28, 18],
      ],
      render([school, classes, perClass, newSize]) {
        const tot = classes * perClass;
        const newClasses = tot / newSize;
        const more = newClasses - classes;
        return {
          promptHtml: `<p class="q-text">${school} school has ${classes} classes. Each class has ${perClass} students.</p>
            <p class="q-text">(a) How many students are there in the school? (2 marks)</p>
            <p class="q-text">(b) If the size of <b>EACH</b> class is reduced to ${newSize} students, how many <b>MORE</b> classes are needed? (3 marks)</p>`,
          diagramHtml: '',
          answer: { a: tot, b: more },
          solutionHtml: `<b>Answers: (a) ${tot} students, (b) ${more} more classes</b> — (a) ${classes} &times; ${perClass} = <b>${tot}</b>. (b) New classes = ${tot} &divide; ${newSize} = ${newClasses}; more classes needed = ${newClasses} &minus; ${classes} = <b>${more}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'ai', label: '(a)(i) First person receives' },
        { key: 'aii', label: '(a)(ii) Third person receives' },
        { key: 'b', label: '(b) First person now has' },
      ],
      syllabusObj: [89, 94, 95],
      variants: [
        [150, 'mangoes', 'John', 50, 'Jack', 30, 'Gail', 80],
        [200, 'oranges', 'Ravi', 40, 'Kiran', 35, 'Maya', 75],
        [120, 'plums', 'Devon', 50, 'Kyle', 25, 'Rhea', 60],
        [180, 'apples', 'Liam', 50, 'Noah', 30, 'Zara', 70],
        [240, 'mangoes', 'Asha', 25, 'Sita', 45, 'Priya', 60],
        [160, 'pears', 'Omar', 50, 'Tariq', 35, 'Nia', 75],
        [250, 'oranges', 'Tia', 40, 'Bria', 36, 'Lila', 80],
        [300, 'mangoes', 'Cole', 50, 'Max', 20, 'Eva', 60],
        [140, 'plums', 'Gabe', 50, 'Theo', 25, 'Ina', 80],
        [220, 'apples', 'Nina', 50, 'Lana', 30, 'Sam', 70],
        [200, 'mangoes', 'Raj', 60, 'Leo', 25, 'Pia', 75],
        [150, 'pears', 'Jada', 40, 'Kofi', 30, 'Ria', 65],
        [180, 'oranges', 'Mike', 50, 'Neal', 20, 'Kira', 80],
        [240, 'plums', 'Sonia', 50, 'Tasha', 35, 'Anand', 75],
        [200, 'mangoes', 'Pat', 45, 'Mark', 35, 'Joe', 60],
        [160, 'apples', 'Fred', 50, 'Carl', 25, 'Ruth', 70],
        [120, 'mangoes', 'Aiden', 50, 'Devon', 30, 'Kaia', 25],
        [140, 'oranges', 'Amara', 50, 'Eli', 30, 'Keisha', 40],
        [150, 'plums', 'Anjali', 50, 'Faith', 30, 'Kiran', 60],
        [160, 'apples', 'Bria', 50, 'Gabe', 30, 'Lana', 75],
        [180, 'pears', 'Chantal', 50, 'Imani', 30, 'Liam', 20],
        [200, 'guavas', 'Cole', 50, 'Jack', 30, 'Malik', 30],
        [220, 'bananas', 'Dinesh', 50, 'Jahlil', 30, 'Mateo', 50],
        [240, 'cherries', 'Elijah', 50, 'Jayden', 30, 'Meera', 70],
        [250, 'limes', 'Farah', 50, 'John', 30, 'Nadia', 80],
        [280, 'sapodillas', 'Gail', 50, 'Kadeem', 30, 'Neal', 25],
        [300, 'mangoes', 'Ina', 50, 'Kavita', 30, 'Nina', 40],
        [320, 'oranges', 'Jada', 50, 'Kira', 30, 'Omar', 60],
        [360, 'plums', 'Jamie', 50, 'Kyle', 30, 'Patrice', 75],
        [400, 'apples', 'Jocelyn', 50, 'Leo', 30, 'Pia', 20],
        [120, 'pears', 'Jordan', 50, 'Lucas', 25, 'Rakesh', 30],
        [140, 'guavas', 'Kaia', 50, 'Mark', 25, 'Ria', 50],
        [160, 'bananas', 'Keisha', 50, 'Maya', 25, 'Ruth', 70],
        [180, 'cherries', 'Kiran', 50, 'Mike', 25, 'Sam', 80],
        [200, 'limes', 'Lana', 50, 'Nathan', 25, 'Shane', 25],
        [220, 'sapodillas', 'Liam', 50, 'Nikhil', 25, 'Sonia', 40],
        [240, 'mangoes', 'Malik', 50, 'Noah', 25, 'Tariq', 60],
        [280, 'oranges', 'Mateo', 50, 'Pat', 25, 'Tia', 75],
        [300, 'plums', 'Meera', 50, 'Peter', 25, 'Vidya', 20],
        [320, 'apples', 'Nadia', 50, 'Raj', 25, 'Zane', 30],
        [360, 'pears', 'Neal', 50, 'Rhea', 25, 'Zuri', 50],
        [400, 'guavas', 'Nina', 50, 'Rohan', 25, 'Aiden', 70],
        [100, 'bananas', 'Omar', 50, 'Sally', 25, 'Amara', 80],
        [160, 'cherries', 'Patrice', 50, 'Selena', 20, 'Anjali', 25],
        [180, 'limes', 'Pia', 50, 'Sita', 20, 'Bria', 40],
        [200, 'sapodillas', 'Rakesh', 50, 'Tara', 20, 'Chantal', 60],
        [240, 'mangoes', 'Ria', 50, 'Theo', 20, 'Cole', 75],
        [250, 'oranges', 'Ruth', 50, 'Varun', 20, 'Dinesh', 20],
        [260, 'plums', 'Sam', 50, 'Yasmin', 20, 'Elijah', 30],
        [280, 'apples', 'Shane', 50, 'Zoe', 20, 'Farah', 50],
        [300, 'pears', 'Sonia', 50, 'Aditi', 20, 'Gail', 70],
        [320, 'guavas', 'Tariq', 50, 'Aleah', 20, 'Ina', 80],
        [360, 'bananas', 'Tia', 50, 'Anand', 20, 'Jada', 25],
        [400, 'cherries', 'Vidya', 50, 'Asha', 20, 'Jamie', 40],
        [100, 'limes', 'Zane', 50, 'Carl', 20, 'Jocelyn', 60],
        [120, 'sapodillas', 'Zuri', 50, 'Cindy', 20, 'Jordan', 75],
        [160, 'mangoes', 'Aiden', 50, 'Devon', 35, 'Kaia', 20],
        [180, 'oranges', 'Amara', 50, 'Eli', 35, 'Keisha', 30],
        [200, 'plums', 'Anjali', 50, 'Faith', 35, 'Kiran', 50],
        [220, 'apples', 'Bria', 50, 'Gabe', 35, 'Lana', 70],
        [240, 'pears', 'Chantal', 50, 'Imani', 35, 'Liam', 80],
      ],
      render([tot, fruit, n1, p1, n2, p2, n3, givePct]) {
        const p3 = 100 - p1 - p2;
        const m1 = (tot * p1) / 100;
        const m3 = (tot * p3) / 100;
        const given = (m1 * givePct) / 100;
        const left = m1 - given;
        return {
          promptHtml: `<p class="q-text">(a) There are ${tot} ${fruit} in a bag. ${n1} receives ${p1}% of the ${fruit}, ${n2} receives ${p2}% and ${n3} takes the rest.<br/>
            Calculate the number of ${fruit}:<br/>
            &nbsp;&nbsp;(i) ${n1} receives (1 mark)<br/>
            &nbsp;&nbsp;(ii) ${n3} receives (2 marks)</p>
            <p class="q-text">(b) ${n1} gives a neighbour ${givePct}% of ${n1}&rsquo;s ${fruit}. How many ${fruit} does ${n1} now have? (2 marks)</p>`,
          diagramHtml: '',
          answer: { ai: m1, aii: m3, b: left },
          solutionHtml: `<b>Answers: (a)(i) ${m1}, (a)(ii) ${m3}, (b) ${left}</b> — (a)(i) ${p1}% of ${tot} = <b>${m1}</b>. (a)(ii) ${n3} gets ${p3}% of ${tot} = <b>${m3}</b>. (b) ${n1} gives ${givePct}% of ${m1} = ${given}, leaving ${m1} &minus; ${given} = <b>${left}</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total spent', prefix: '$' },
        { key: 'b', label: '(b) Change received', prefix: '$' },
      ],
      syllabusObj: [83, 87, 88],
      variants: [
        ['Pat', 7, 10, 3, 9.95, 200], ['Maya', 6, 12, 4, 8.75, 200],
        ['Ravi', 5, 15, 3, 11.50, 200], ['Asha', 8, 10, 2, 10.25, 200],
        ['Liam', 4, 14, 4, 9.50, 150], ['Zara', 6, 15, 2, 12.25, 200],
        ['Devon', 5, 12, 5, 8.95, 200], ['Sita', 7, 11, 1, 10.75, 200],
        ['Noah', 6, 10, 4, 11.45, 200], ['Tia', 5, 16, 3, 9.25, 200],
        ['Kyle', 8, 12, 2, 8.85, 200], ['Pia', 4, 15, 2, 12.50, 150],
        ['Omar', 7, 12, 3, 9.65, 200], ['Jada', 6, 14, 2, 10.45, 200],
        ['Cole', 5, 18, 5, 9.80, 200], ['Nia', 9, 10, 1, 9.45, 200],
        ['Aleah', 4, 10, 1, 7.5, 100],
        ['Amir', 5, 12, 2, 8.25, 150],
        ['Anjali', 6, 14, 3, 8.45, 200],
        ['Asha', 7, 16, 4, 8.6, 250],
        ['Caleb', 8, 18, 5, 8.9, 300],
        ['Chantal', 9, 20, 1, 9.15, 300],
        ['Cindy', 4, 11, 2, 9.35, 150],
        ['Darius', 5, 13, 3, 9.6, 200],
        ['Dinesh', 6, 15, 4, 9.85, 200],
        ['Eli', 7, 17, 5, 10.15, 300],
        ['Eva', 8, 19, 1, 10.5, 300],
        ['Farah', 9, 10, 2, 10.8, 250],
        ['Gabe', 4, 12, 3, 11.2, 150],
        ['Hannah', 5, 14, 4, 11.65, 200],
        ['Ina', 6, 16, 5, 11.95, 250],
        ['Jack', 7, 18, 1, 12.4, 250],
        ['Jaden', 8, 20, 2, 12.75, 300],
        ['Jamie', 9, 11, 3, 13.25, 300],
        ['Jayden', 4, 13, 4, 13.5, 200],
        ['Joel', 5, 15, 5, 14.25, 250],
        ['Jordan', 6, 17, 1, 7.5, 200],
        ['Kadeem', 7, 19, 2, 8.25, 250],
        ['Kamal', 8, 10, 3, 8.45, 200],
        ['Keisha', 9, 12, 4, 8.6, 250],
        ['Kira', 4, 14, 5, 8.9, 150],
        ['Kofi', 5, 16, 1, 9.15, 150],
        ['Lana', 6, 18, 2, 9.35, 200],
        ['Leo', 7, 20, 3, 9.6, 250],
        ['Lila', 8, 11, 4, 9.85, 250],
        ['Malik', 9, 13, 5, 10.15, 300],
        ['Mark', 4, 15, 1, 10.5, 150],
        ['Max', 5, 17, 2, 10.8, 200],
        ['Meera', 6, 19, 3, 11.2, 250],
        ['Mike', 7, 10, 4, 11.65, 250],
        ['Naomi', 8, 12, 5, 11.95, 300],
        ['Neal', 9, 14, 1, 12.4, 300],
        ['Nikhil', 4, 16, 2, 12.75, 200],
        ['Nisha', 5, 18, 3, 13.25, 250],
        ['Omar', 6, 20, 4, 13.5, 300],
        ['Pat', 7, 11, 5, 14.25, 300],
        ['Paul', 8, 13, 1, 7.5, 200],
        ['Pia', 9, 15, 2, 8.25, 250],
        ['Raj', 4, 17, 3, 8.45, 150],
        ['Ravi', 5, 19, 4, 8.6, 200],
        ['Ria', 6, 10, 5, 8.9, 200],
      ],
      render([name, fam, ticket, friends, lunch, paid]) {
        const people = fam + friends;
        const cinCost = fam * ticket;
        const lunchCost = Number((people * lunch).toFixed(2));
        const tot = Number((cinCost + lunchCost).toFixed(2));
        const change = Number((paid - tot).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name}&rsquo;s family has ${fam} members. <b>EACH</b> member spends $${ticket} to enter a cinema. They meet ${friends} friends and buy lunch for everyone at $${lunch.toFixed(2)} <b>EACH</b>.</p>
            <p class="q-text">(a) How much money do they spend in all? (3 marks)</p>
            <p class="q-text">(b) Daddy pays for everything with $${paid.toFixed(2)}. How much change does he receive? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: tot, b: change },
          solutionHtml: `<b>Answers: (a) $${tot.toFixed(2)}, (b) $${change.toFixed(2)}</b> — Cinema: ${fam} &times; $${ticket} = $${cinCost.toFixed(2)}. Lunch for ${fam} + ${friends} = ${people} people: ${people} &times; $${lunch.toFixed(2)} = $${lunchCost.toFixed(2)}. Total = <b>$${tot.toFixed(2)}</b>. Change = $${paid.toFixed(2)} &minus; $${tot.toFixed(2)} = <b>$${change.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Percentage profit', unit: '%' },
        { key: 'b', label: '(b) Price paid after discount', prefix: '$' },
      ],
      syllabusObj: [90, 95, 97],
      variants: [
        [240, 300, 5], [200, 250, 10], [160, 200, 15], [400, 480, 5],
        [300, 360, 10], [250, 300, 15], [500, 600, 10], [150, 180, 5],
        [320, 400, 10], [400, 500, 12], [200, 260, 5], [350, 420, 10],
        [240, 288, 25], [160, 240, 15], [450, 540, 10], [280, 350, 20],
        [100, 110, 5],
        [120, 150, 12],
        [140, 196, 20],
        [180, 270, 20],
        [200, 240, 5],
        [240, 264, 20],
        [300, 345, 20],
        [320, 416, 5],
        [350, 525, 12],
        [360, 432, 20],
        [400, 540, 5],
        [450, 495, 12],
        [480, 600, 20],
        [500, 700, 5],
        [600, 690, 12],
        [750, 975, 20],
        [800, 1200, 5],
        [100, 125, 15],
        [120, 168, 25],
        [140, 161, 10],
        [150, 195, 15],
        [160, 240, 25],
        [180, 216, 10],
        [200, 270, 15],
        [220, 242, 25],
        [240, 300, 10],
        [250, 350, 15],
        [280, 322, 25],
        [300, 390, 10],
        [320, 480, 15],
        [350, 420, 25],
        [360, 486, 10],
        [400, 440, 15],
        [480, 672, 10],
        [500, 575, 15],
        [600, 780, 25],
        [750, 1125, 10],
        [800, 960, 15],
        [100, 140, 5],
        [140, 182, 20],
        [150, 225, 5],
        [180, 243, 20],
        [200, 220, 5],
        [220, 275, 12],
        [240, 336, 20],
      ],
      render([cp, sp, discPct]) {
        const profit = sp - cp;
        const pctProfit = Math.round((profit / cp) * 100);
        const disc = Number(((sp * discPct) / 100).toFixed(2));
        const finalPrice = Number((sp - disc).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The cost price of an article is $${cp.toFixed(2)} and the selling price is $${sp.toFixed(2)}.</p>
            <p class="q-text">(a) What is the percentage profit? (3 marks)</p>
            <p class="q-text">(b) The customer is given a ${discPct}% discount. What price would the customer pay for the article? (2 marks)</p>`,
          diagramHtml: '',
          answer: { a: pctProfit, b: finalPrice },
          solutionHtml: `<b>Answers: (a) ${pctProfit}%, (b) $${finalPrice.toFixed(2)}</b> — (a) Profit = $${sp} &minus; $${cp} = $${profit}; % Profit = (${profit} / ${cp}) &times; 100% = <b>${pctProfit}%</b>. (b) Discount = ${discPct}% of $${sp} = $${disc.toFixed(2)}; Price paid = $${sp} &minus; $${disc.toFixed(2)} = <b>$${finalPrice.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Type of triangle' },
        { key: 'bi', label: '(b)(i) Largest angle' },
        { key: 'bii', label: '(b)(ii) Smallest angle' },
        { key: 'c', label: '(c) New shape formed' },
      ],
      syllabusObj: [115, 116, 123, 128],
      variants: [
        [8, 6, 10, 'A', 'B', 'C', 'a', 'b', 'c'],
        [4, 3, 5, 'A', 'B', 'C', 'a', 'b', 'c'],
        [12, 5, 13, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [6, 8, 10, 'A', 'B', 'C', 'a', 'b', 'c'],
        [15, 8, 17, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [12, 9, 15, 'A', 'B', 'C', 'a', 'b', 'c'],
        [5, 12, 13, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [3, 4, 5, 'D', 'E', 'F', 'd', 'e', 'f'],
        [24, 7, 25, 'A', 'B', 'C', 'a', 'b', 'c'],
        [8, 15, 17, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [16, 12, 20, 'K', 'L', 'M', 'k', 'l', 'm'],
        [9, 12, 15, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [20, 15, 25, 'A', 'B', 'C', 'a', 'b', 'c'],
        [12, 16, 20, 'D', 'E', 'F', 'd', 'e', 'f'],
        [7, 24, 25, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [15, 20, 25, 'A', 'B', 'C', 'a', 'b', 'c'],
        [18, 24, 30, 'A', 'B', 'C', 'a', 'b', 'c'],
        [24, 18, 30, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [21, 28, 35, 'D', 'E', 'F', 'd', 'e', 'f'],
        [28, 21, 35, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [24, 32, 40, 'G', 'H', 'J', 'g', 'h', 'j'],
        [32, 24, 40, 'S', 'T', 'U', 's', 't', 'u'],
        [27, 36, 45, 'V', 'W', 'X', 'v', 'w', 'x'],
        [36, 27, 45, 'E', 'F', 'G', 'e', 'f', 'g'],
        [30, 40, 50, 'R', 'S', 'T', 'r', 's', 't'],
        [40, 30, 50, 'A', 'B', 'C', 'a', 'b', 'c'],
        [33, 44, 55, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [44, 33, 55, 'D', 'E', 'F', 'd', 'e', 'f'],
        [36, 48, 60, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [48, 36, 60, 'G', 'H', 'J', 'g', 'h', 'j'],
        [39, 52, 65, 'S', 'T', 'U', 's', 't', 'u'],
        [52, 39, 65, 'V', 'W', 'X', 'v', 'w', 'x'],
        [42, 56, 70, 'E', 'F', 'G', 'e', 'f', 'g'],
        [56, 42, 70, 'R', 'S', 'T', 'r', 's', 't'],
        [45, 60, 75, 'A', 'B', 'C', 'a', 'b', 'c'],
        [60, 45, 75, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [48, 64, 80, 'D', 'E', 'F', 'd', 'e', 'f'],
        [64, 48, 80, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [51, 68, 85, 'G', 'H', 'J', 'g', 'h', 'j'],
        [68, 51, 85, 'S', 'T', 'U', 's', 't', 'u'],
        [54, 72, 90, 'V', 'W', 'X', 'v', 'w', 'x'],
        [72, 54, 90, 'E', 'F', 'G', 'e', 'f', 'g'],
        [57, 76, 95, 'R', 'S', 'T', 'r', 's', 't'],
        [76, 57, 95, 'A', 'B', 'C', 'a', 'b', 'c'],
        [60, 80, 100, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [80, 60, 100, 'D', 'E', 'F', 'd', 'e', 'f'],
        [10, 24, 26, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [24, 10, 26, 'G', 'H', 'J', 'g', 'h', 'j'],
        [15, 36, 39, 'S', 'T', 'U', 's', 't', 'u'],
        [36, 15, 39, 'V', 'W', 'X', 'v', 'w', 'x'],
        [20, 48, 52, 'E', 'F', 'G', 'e', 'f', 'g'],
        [48, 20, 52, 'R', 'S', 'T', 'r', 's', 't'],
        [25, 60, 65, 'A', 'B', 'C', 'a', 'b', 'c'],
        [60, 25, 65, 'P', 'Q', 'R', 'p', 'q', 'r'],
        [30, 72, 78, 'D', 'E', 'F', 'd', 'e', 'f'],
        [72, 30, 78, 'X', 'Y', 'Z', 'x', 'y', 'z'],
        [35, 84, 91, 'G', 'H', 'J', 'g', 'h', 'j'],
        [84, 35, 91, 'S', 'T', 'U', 's', 't', 'u'],
        [16, 30, 34, 'V', 'W', 'X', 'v', 'w', 'x'],
        [30, 16, 34, 'E', 'F', 'G', 'e', 'f', 'g'],
        [24, 45, 51, 'R', 'S', 'T', 'r', 's', 't'],
      ],
      render([ab, bc, ac, vA, vB, vC, lA, lB, lC]) {
        // Right angle at vB (angle lB, opposite hypotenuse ac).
        // Opposite angle lA is side bc; opposite angle lC is side ab.
        const smallest = bc < ab ? lA : lC;
        const oppSide = Math.min(ab, bc);
        // Scale diagram cleanly while showing tall vs wide proportions
        const hPx = ab >= bc ? 110 : 78;
        const wPx = ab >= bc ? 84 : 116;
        const bx = 68, by = 136, ax = bx, ay = by - hPx, cx = bx + wPx, cy = by;
        return {
          promptHtml: `<p class="q-text">(a) Name the type of triangle shown below. (1 mark)</p>
            <svg viewBox="0 0 245 162" width="232" height="154" aria-label="Right-angled triangle ${vA}${vB}${vC}">
              <polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#fff" stroke="#111" stroke-width="1.6"/>
              <rect x="${bx}" y="${by - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
              <line x1="${bx - 30}" y1="${by}" x2="${cx + 30}" y2="${by}" stroke="#111" stroke-width="1.3" stroke-dasharray="6,4"/>
              <text x="${ax - 6}" y="${ay - 6}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${vA}</text>
              <text x="${bx - 10}" y="${by - 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${vB}</text>
              <text x="${cx + 10}" y="${by - 4}" text-anchor="start" font-family="Times New Roman, serif" font-size="13.5" font-style="italic" font-weight="700">${vC}</text>
              <text x="${bx - 32}" y="${by + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">L</text>
              <text x="${cx + 32}" y="${by + 16}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">M</text>
              <!-- Angle labels -->
              <text x="${ax + 8}" y="${ay + 24}" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${lA}</text>
              <text x="${bx + 6}" y="${by - 3}" text-anchor="middle" font-family="Times New Roman, serif" font-size="12" font-style="italic" font-weight="700">${lB}</text>
              <text x="${cx - 18}" y="${cy - 5}" font-family="Times New Roman, serif" font-size="13" font-style="italic" font-weight="700">${lC}</text>
              <!-- Side labels -->
              <text x="${bx - 8}" y="${(ay + by) / 2 + 4}" text-anchor="end" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ab} cm</text>
              <text x="${(bx + cx) / 2}" y="${by + 18}" text-anchor="middle" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${bc} cm</text>
              <text x="${(ax + cx) / 2 + 12}" y="${(ay + cy) / 2 - 4}" font-family="Times New Roman, serif" font-size="13.5" font-weight="700">${ac} cm</text>
            </svg>
            <p class="q-text">(b) Which of the angles <i>${lA}</i>, <i>${lB}</i> or <i>${lC}</i>, is the:<br/>
            &nbsp;&nbsp;(i) <b>LARGEST</b>? (1 mark)<br/>
            &nbsp;&nbsp;(ii) <b>SMALLEST</b>? (1 mark)</p>
            <p class="q-text">(c) Flip triangle ${vA}${vB}${vC} about the line LM. What is the name of the new shape formed? (2 marks)</p>`,
          diagramHtml: '',
          answer: {
            a: [/^(right[\s-]*angled(\s+scalene)?|scalene(\s+right[\s-]*angled)?)(\s+triangle)?$/i],
            bi: lB,
            bii: smallest,
            c: [/^isosceles(\s+triangle)?$/i],
          },
          sampleText: { a: 'Right-angled triangle', c: 'Isosceles triangle' },
          solutionHtml: `<b>Answers:</b> (a) <b>Right-angled triangle</b> (also a scalene right-angled triangle); (b)(i) <b>${lB}</b> (90&deg;, opposite longest side ${ac} cm); (b)(ii) <b>${smallest}</b> (opposite shortest side ${oppSide} cm); (c) Flipping across LM joins two congruent right triangles along ${vB}${vC}, forming an <b>Isosceles triangle</b> with two equal sides of ${ac} cm and base ${ab * 2} cm.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Player' },
        { key: 'b', label: '(b) Difference', unit: 'points' },
        { key: 'c', label: '(c) Mean score', unit: 'points' },
      ],
      syllabusObj: [180, 188],
      variants: [
        [['John', 10], ['Mark', 20], ['Sam', 15], ['Joe', 25], 15, 3, 0],
        [['John', 15], ['Mark', 25], ['Sam', 10], ['Joe', 20], 25, 1, 2],
        [['Ravi', 10], ['Kyle', 25], ['Devon', 20], ['Liam', 15], 20, 1, 0],
        [['Asha', 15], ['Maya', 20], ['Zara', 25], ['Ria', 10], 15, 2, 3],
        [['Noah', 5], ['Cole', 20], ['Max', 15], ['Gabe', 25], 15, 3, 0],
        [['Sita', 20], ['Nia', 10], ['Tia', 25], ['Pia', 15], 25, 2, 1],
        [['Omar', 15], ['Tariq', 30], ['Raj', 10], ['Kofi', 25], 10, 1, 2],
        [['Jada', 20], ['Bria', 15], ['Lila', 30], ['Eva', 10], 15, 2, 3],
        [['Mike', 10], ['Neal', 25], ['Fred', 15], ['Carl', 30], 25, 3, 0],
        [['John', 25], ['Mark', 15], ['Sam', 10], ['Joe', 20], 20, 0, 2],
        [['Leo', 15], ['Sam', 25], ['Theo', 20], ['Max', 10], 25, 1, 3],
        [['Kira', 10], ['Ina', 15], ['Lana', 25], ['Nina', 20], 20, 2, 0],
        [['Anand', 20], ['Orville', 30], ['Devon', 15], ['Kyle', 10], 15, 1, 3],
        [['Rhea', 15], ['Sonia', 10], ['Tasha', 20], ['Gail', 25], 20, 3, 1],
        [['Jack', 5], ['John', 25], ['Mark', 15], ['Joe', 20], 15, 1, 0],
        [['Liam', 25], ['Noah', 20], ['Ravi', 15], ['Omar', 10], 15, 0, 3],
        [['Aarav', 5], ['Aditi', 15], ['Aiden', 10], ['Akeem', 20], 5, 3, 0],
        [['Aleah', 5], ['Amara', 15], ['Amir', 10], ['Anand', 25], 15, 3, 2],
        [['Anjali', 5], ['Arianna', 15], ['Asha', 10], ['Bria', 30], 10, 1, 0],
        [['Caleb', 5], ['Carl', 20], ['Chantal', 10], ['Chloe', 25], 25, 3, 0],
        [['Cindy', 5], ['Cole', 20], ['Darius', 10], ['Devon', 30], 5, 3, 2],
        [['Dinesh', 5], ['Elena', 25], ['Eli', 10], ['Elijah', 30], 25, 1, 0],
        [['Eva', 5], ['Faith', 20], ['Farah', 15], ['Fred', 25], 15, 3, 0],
        [['Gabe', 5], ['Gail', 20], ['Hannah', 15], ['Imani', 30], 30, 3, 2],
        [['Ina', 5], ['Isaiah', 25], ['Jack', 15], ['Jada', 30], 5, 1, 0],
        [['Jaden', 5], ['Jahlil', 25], ['Jamie', 20], ['Jason', 30], 25, 3, 0],
        [['Jayden', 10], ['Jocelyn', 20], ['Joel', 15], ['John', 25], 15, 3, 2],
        [['Jordan', 10], ['Josh', 20], ['Kadeem', 15], ['Kaia', 30], 30, 1, 0],
        [['Kamal', 10], ['Kavita', 25], ['Keisha', 15], ['Kerry', 30], 10, 3, 0],
        [['Kira', 10], ['Kiran', 25], ['Kofi', 20], ['Kyle', 30], 25, 3, 2],
        [['Lana', 15], ['Leah', 25], ['Leo', 20], ['Liam', 30], 20, 1, 0],
        [['Lila', 10], ['Lucas', 20], ['Malik', 5], ['Marcus', 15], 15, 1, 2],
        [['Mark', 10], ['Mateo', 25], ['Max', 5], ['Maya', 15], 10, 1, 0],
        [['Meera', 10], ['Micah', 30], ['Mike', 5], ['Nadia', 15], 30, 3, 2],
        [['Naomi', 10], ['Nathan', 25], ['Neal', 5], ['Nia', 20], 5, 1, 2],
        [['Nikhil', 10], ['Nina', 30], ['Nisha', 5], ['Noah', 20], 20, 1, 0],
        [['Omar', 10], ['Orville', 30], ['Pat', 5], ['Patrice', 25], 10, 3, 2],
        [['Paul', 15], ['Peter', 25], ['Pia', 5], ['Priya', 20], 25, 1, 2],
        [['Raj', 15], ['Rakesh', 30], ['Ravi', 5], ['Rhea', 20], 5, 1, 0],
        [['Ria', 15], ['Rishi', 30], ['Rohan', 5], ['Ruth', 25], 25, 3, 2],
        [['Sade', 20], ['Sally', 30], ['Sam', 5], ['Sana', 25], 20, 1, 2],
        [['Selena', 15], ['Shane', 25], ['Shania', 10], ['Sita', 20], 25, 1, 0],
        [['Sonia', 15], ['Stefan', 30], ['Tara', 10], ['Tariq', 20], 10, 3, 2],
        [['Tasha', 15], ['Theo', 30], ['Tia', 10], ['Tristan', 25], 25, 1, 2],
        [['Varun', 20], ['Vidya', 30], ['Xander', 10], ['Yasmin', 25], 20, 1, 0],
        [['Zane', 20], ['Zara', 30], ['Zoe', 15], ['Zuri', 25], 30, 3, 2],
        [['Aarav', 15], ['Aditi', 5], ['Aiden', 20], ['Akeem', 10], 20, 2, 1],
        [['Aleah', 15], ['Amara', 5], ['Amir', 25], ['Anand', 10], 10, 2, 3],
        [['Anjali', 15], ['Arianna', 5], ['Asha', 30], ['Bria', 10], 15, 0, 1],
        [['Caleb', 20], ['Carl', 5], ['Chantal', 25], ['Chloe', 10], 5, 2, 1],
        [['Cindy', 20], ['Cole', 5], ['Darius', 30], ['Devon', 10], 30, 2, 3],
        [['Dinesh', 25], ['Elena', 5], ['Eli', 30], ['Elijah', 10], 10, 0, 1],
        [['Eva', 20], ['Faith', 5], ['Farah', 25], ['Fred', 15], 20, 2, 1],
        [['Gabe', 20], ['Gail', 5], ['Hannah', 30], ['Imani', 15], 5, 2, 3],
        [['Ina', 25], ['Isaiah', 5], ['Jack', 30], ['Jada', 15], 30, 0, 1],
        [['Jaden', 25], ['Jahlil', 5], ['Jamie', 30], ['Jason', 20], 20, 2, 1],
        [['Jayden', 20], ['Jocelyn', 10], ['Joel', 25], ['John', 15], 20, 2, 3],
        [['Jordan', 20], ['Josh', 10], ['Kadeem', 30], ['Kaia', 15], 10, 0, 1],
        [['Kamal', 25], ['Kavita', 10], ['Keisha', 30], ['Kerry', 15], 30, 2, 1],
        [['Kira', 25], ['Kiran', 10], ['Kofi', 30], ['Kyle', 20], 20, 2, 3],
        [['Lana', 25], ['Leah', 15], ['Leo', 30], ['Liam', 20], 25, 0, 1],
      ],
      render([p0, p1, p2, p3, targetScore, hiIdx, loIdx], S) {
        const players = [p0, p1, p2, p3];
        const targetPlayer = players.find(([, sc]) => sc === targetScore)[0];
        const [hiName, hiScore] = players[hiIdx];
        const [loName, loScore] = players[loIdx];
        const diff = hiScore - loScore;
        const sum = players.reduce((a, [, sc]) => a + sc, 0);
        const mean = Number((sum / 4).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The bar chart below shows four players&rsquo; scores in a basketball game.</p>
            ${S.barChart('Basketball Game Scores', 'Player', 'Points', players, 30, 5)}
            <p class="q-text">(a) Which player scores ${targetScore} points? (1 mark)</p>
            <p class="q-text">(b) What is the difference between ${hiName}&rsquo;s score and ${loName}&rsquo;s score? (1 mark)</p>
            <p class="q-text">(c) What is the mean score of the four players? (3 marks)</p>`,
          diagramHtml: '',
          answer: { a: targetPlayer, b: diff, c: mean },
          solutionHtml: `<b>Answers: (a) ${targetPlayer}, (b) ${diff}, (c) ${mean}</b> — (a) ${targetPlayer} scored ${targetScore} points. (b) ${hiScore} &minus; ${loScore} = <b>${diff}</b>. (c) Mean = (${players.map(([, s]) => s).join(' + ')}) &divide; 4 = ${sum} &divide; 4 = <b>${mean}</b>.`,
        };
      },
    },
  ],
};
