/**
 * ============================================================================
 * T&T SEA 2013 Mathematics (04234011/T&T SEA 2013) — Declarative Paper Spec
 * 46 Questions | 100 Marks | 61 Versions per Question (Original + 60 Drills)
 * Section I: Q1–Q20 (20 × 1m = 20m)
 * Section II: Q21–Q40 (2m or 3m each = 50m)
 * Section III: Q41–Q46 (6 × 5m = 30m)
 * Every question is mapped to official T&T MOE SEA Syllabus Objectives (#1–#189).
 * ============================================================================
 */

export default {
  year: 2013,
  code: '04234011/T&T SEA 2013',
  title: 'T&T SEA 2013 Mathematics',
  durationMinutes: 75,
  startPageNum: 3,
  questions: [
    // ========================== SECTION I (Q1–Q20) ==========================
    {
      id: 'q1', number: 1, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [1],
      variants: [
        ['Nine hundred and five thousand, and twelve', 905012],
        ['Four hundred and two thousand, and nineteen', 402019],
        ['Seven hundred and eight thousand, and fifteen', 708015],
        ['Six hundred and three thousand, and twenty-four', 603024],
        ['Two hundred and nine thousand, and eleven', 209011],
        ['Eight hundred and one thousand, and thirty-six', 801036],
        ['Five hundred and four thousand, and eighteen', 504018],
        ['Three hundred and seven thousand, and forty-two', 307042],
        ['One hundred and six thousand, and fifty-nine', 106059],
        ['Nine hundred and twenty thousand, and seven', 920007],
        ['Four hundred and fifty thousand, and eight', 450008],
        ['Seven hundred and twelve thousand, and five', 712005],
        ['Six hundred and eighty thousand, and fourteen', 680014],
        ['Three hundred and four thousand, and sixty-one', 304061],
        ['Eight hundred and six thousand, and twenty-nine', 806029],
        ['Five hundred and nine thousand, and thirty-three', 509033],
        ['Six hundred and five thousand, and fifty-eight', 605058],
        ['One hundred and ten thousand, and six', 110006],
        ['Seven hundred and forty thousand, and sixty-five', 740065],
        ['One hundred thousand, one hundred and five', 100105],
        ['Nine hundred and seven thousand, six hundred and six', 907606],
        ['Four hundred and two thousand, and fifty-eight', 402058],
        ['Nine hundred and twenty thousand, and one', 920001],
        ['Seven hundred and forty thousand, and forty-four', 740044],
        ['Five hundred thousand, five hundred and seven', 500507],
        ['Nine hundred and seven thousand, eight hundred and four', 907804],
        ['Two hundred and two thousand, and fifteen', 202015],
        ['Three hundred and fifty thousand, and four', 350004],
        ['One hundred and sixty thousand, and ninety-two', 160092],
        ['Five hundred thousand, two hundred and three', 500203],
        ['Five hundred and two thousand, five hundred and five', 502505],
        ['Six hundred and nine thousand, and fifty-nine', 609059],
        ['Eight hundred and ninety thousand, and six', 890006],
        ['Eight hundred and sixty thousand, and twenty-six', 860026],
        ['Three hundred thousand, five hundred and five', 300505],
        ['Five hundred and seven thousand, three hundred and eight', 507308],
        ['Two hundred and eight thousand, and forty-three', 208043],
        ['Eight hundred and twenty thousand, and one', 820001],
        ['Six hundred and ninety thousand, and seventy-two', 690072],
        ['Eight hundred thousand, three hundred and six', 800306],
        ['Nine hundred and four thousand, five hundred and eight', 904508],
        ['Eight hundred and seven thousand, and thirteen', 807013],
        ['Seven hundred and ninety thousand, and one', 790001],
        ['Eight hundred and eighty thousand, and seventy-eight', 880078],
        ['Six hundred thousand, six hundred and six', 600606],
        ['Seven hundred and five thousand, eight hundred and seven', 705807],
        ['Eight hundred and six thousand, and twenty-five', 806025],
        ['One hundred and seventy thousand, and three', 170003],
        ['Eight hundred and eighty thousand, and ninety-four', 880094],
        ['Seven hundred thousand, three hundred and eight', 700308],
        ['Seven hundred and three thousand, eight hundred and two', 703802],
        ['Five hundred and nine thousand, and thirty-two', 509032],
        ['Nine hundred and seventy thousand, and five', 970005],
        ['Three hundred and fifty thousand, and sixty-four', 350064],
        ['Four hundred thousand, seven hundred and seven', 400707],
        ['Nine hundred and three thousand, five hundred and two', 903502],
        ['Seven hundred and seven thousand, and fifty-one', 707051],
        ['Eight hundred and ninety thousand, and one', 890001],
        ['Nine hundred and eighty thousand, and fifty-three', 980053],
        ['Eight hundred thousand, seven hundred and three', 800703],
        ['Four hundred and five thousand, four hundred and five', 405405],
      ],
      render([words, ans]) {
        const fmt = (n) => n.toLocaleString('en-US');
        return {
          promptHtml: `<p class="q-text">Write in figures:</p>
            <p class="q-text" style="margin-left:16px;">${words}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${fmt(ans)}</b> (${ans}) — Keep zero placeholders in any empty place-value columns.`,
        };
      },
    },
    {
      id: 'q2', number: 2, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [16],
      variants: [
        [1509, 846], [1407, 654], [1608, 745], [1305, 562],
        [1704, 839], [1206, 478], [1803, 947], [1502, 685],
        [2408, 753], [2105, 648], [1906, 879], [1403, 567],
        [1604, 829], [2307, 864], [1702, 936], [1309, 754],
        [3107, 499], [2209, 575], [3509, 973], [1307, 734], [3305, 843], [3509, 358],
        [1807, 753], [2708, 585], [1202, 680], [2607, 984], [2102, 688], [3508, 533],
        [1707, 839], [2602, 658], [3701, 397], [1204, 780], [1806, 428], [2408, 374],
        [3302, 390], [3304, 831], [2809, 658], [2501, 689], [2501, 656], [2309, 951],
        [3609, 851], [2205, 877], [2801, 955], [2605, 968], [3608, 924], [3603, 642],
        [2208, 343], [2805, 621], [2402, 553], [2805, 345], [2206, 635], [2101, 878],
        [3406, 735], [3305, 841], [3104, 533], [1704, 539], [3503, 766], [3702, 821],
        [1204, 333], [3702, 455], [3102, 439],
      ],
      render([a, b]) {
        const ans = a - b;
        return {
          promptHtml: `<p class="q-text">SUBTRACT:</p>
            <div style="font-family:'Times New Roman',serif;font-size:17px;width:110px;margin:6px 0 8px 36px;text-align:right;line-height:1.35;">
              <div>${a}</div>
              <div style="border-bottom:1.4px solid #111;padding-bottom:2px;">&minus; &nbsp;${b}</div>
              <div style="border-bottom:1.4px solid #111;height:20px;"></div>
            </div>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — ${a} &minus; ${b} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q3', number: 3, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [91, 47],
      variants: [
        [25], [50], [75], [20], [40], [60], [80], [10],
        [30], [70], [90], [5], [15], [35], [45], [65],
        [28], [64], [54], [6], [92], [46],
        [24], [36], [52], [88], [4], [85],
        [8], [84], [34], [86], [2], [94],
        [66], [96], [42], [12], [74], [55],
        [14], [78], [32], [72], [58], [22],
        [38], [56], [95], [48], [16], [98],
        [44], [82], [18], [62], [76], [12.5],
        [37.5], [62.5], [87.5],
      ],
      render([pct]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const scale = Number.isInteger(pct) ? 1 : 10;
        const numRaw = Math.round(pct * scale);
        const denRaw = 100 * scale;
        const g = gcd(numRaw, denRaw);
        const n = numRaw / g, d = denRaw / g;
        const stepStr = scale === 1 ? `${pct}/100` : `${pct}/100 = ${numRaw}/${denRaw}`;
        return {
          promptHtml: `<p class="q-text">Express ${pct}% as a fraction in its LOWEST terms.</p>`,
          diagramHtml: '',
          answer: [`${n}/${d}`, new RegExp(`^${n}\\s*/\\s*${d}$`)],
          solutionHtml: `<b>Answer: ${n}/${d}</b> — ${pct}% = ${stepStr} = <b>${n}/${d}</b> (dividing numerator and denominator by ${g}).`,
        };
      },
    },
    {
      id: 'q4', number: 4, section: 1, marks: 1, answerType: 'number', unit: 'squares',
      syllabusObj: [44, 45],
      variants: [
        [2, 5, 2, 5], [3, 5, 2, 5], [1, 4, 2, 4], [3, 4, 2, 4],
        [2, 3, 2, 6], [1, 3, 3, 4], [3, 4, 3, 4], [2, 5, 3, 5],
        [1, 2, 2, 5], [5, 6, 2, 6], [1, 4, 3, 4], [4, 5, 2, 5],
        [1, 3, 2, 6], [3, 5, 3, 5], [5, 8, 2, 8], [3, 8, 2, 8],
        [3, 8, 4, 6], [3, 7, 4, 7], [1, 4, 3, 8], [2, 9, 3, 6], [1, 4, 4, 4], [1, 3, 3, 8],
        [5, 6, 5, 6], [3, 4, 2, 10], [7, 10, 5, 6], [1, 5, 3, 10], [4, 9, 4, 9], [1, 6, 3, 4],
        [1, 2, 4, 7], [5, 7, 4, 7], [5, 6, 2, 9], [1, 6, 5, 6], [7, 8, 4, 8], [7, 8, 2, 8],
        [3, 8, 2, 4], [1, 2, 3, 4], [1, 2, 3, 10], [1, 12, 6, 6], [5, 6, 3, 4], [3, 4, 4, 8],
        [2, 9, 4, 9], [1, 6, 4, 6], [1, 4, 4, 7], [5, 12, 4, 6], [9, 10, 2, 10], [1, 3, 4, 6],
        [1, 4, 2, 8], [11, 12, 4, 6], [3, 10, 2, 10], [1, 2, 3, 8], [1, 8, 3, 8], [5, 6, 4, 9],
        [3, 4, 4, 4], [4, 9, 3, 6], [1, 10, 5, 8], [4, 5, 4, 5], [5, 12, 3, 8], [1, 12, 3, 8],
        [1, 6, 2, 9], [1, 4, 6, 6], [4, 9, 2, 9],
      ],
      render([num, den, rows, cols], S) {
        const total = rows * cols;
        const shaded = (total * num) / den;
        return {
          promptHtml: `<p class="q-text">Shade ${S.frac(num, den)} of the shape below. How many small squares must be shaded?</p>`,
          diagramHtml: S.fractionGrid(rows, cols, 0),
          answer: shaded,
          solutionHtml: `<b>Answer: ${shaded} squares</b> — Total squares = ${rows} &times; ${cols} = ${total}. ${num}/${den} of ${total} = <b>${shaded} squares</b>.<div style="margin-top:6px;">${S.fractionGrid(rows, cols, shaded)}</div>`,
        };
      },
    },
    {
      id: 'q5', number: 5, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [83, 84],
      variants: [
        [6.03, 0.04], [4.02, 0.03], [5.04, 0.02], [3.05, 0.06],
        [7.02, 0.04], [8.03, 0.02], [2.06, 0.05], [9.01, 0.03],
        [4.05, 0.04], [6.02, 0.05], [3.04, 0.07], [5.03, 0.06],
        [7.04, 0.03], [8.02, 0.04], [4.06, 0.05], [9.02, 0.03],
        [9.19, 0.03], [9.17, 0.06], [6.06, 0.04], [8.06, 0.04], [9.12, 0.04], [3.18, 0.02],
        [3.08, 0.03], [7.14, 0.09], [7.04, 0.06], [1.02, 0.05], [8.01, 0.06], [9.14, 0.05],
        [9.14, 0.08], [9.11, 0.02], [8.04, 0.09], [4.06, 0.02], [1.18, 0.05], [5.01, 0.04],
        [8.03, 0.06], [8.14, 0.02], [5.12, 0.02], [6.08, 0.05], [4.06, 0.08], [7.07, 0.09],
        [1.01, 0.02], [3.06, 0.05], [2.03, 0.07], [5.07, 0.02], [7.01, 0.08], [1.17, 0.02],
        [2.18, 0.08], [1.13, 0.02], [9.09, 0.05], [9.16, 0.08], [2.03, 0.08], [7.11, 0.06],
        [8.12, 0.03], [2.02, 0.07], [2.11, 0.06], [9.04, 0.03], [7.03, 0.08], [5.02, 0.03],
        [4.02, 0.05], [4.11, 0.08], [7.12, 0.04],
      ],
      render([a, b]) {
        const ans = Number((a * b).toFixed(4));
        const ansStr = (a * b).toFixed(4);
        const ai = Math.round(a * 100), bi = Math.round(b * 100);
        return {
          promptHtml: `<p class="q-text">MULTIPLY:</p>
            <p class="q-text" style="margin-left:18px;font-size:16.5px;">${a.toFixed(2)} &times; ${b.toFixed(2)}</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ansStr}</b> — ${ai} &times; ${bi} = ${ai * bi}; place 4 decimal places to get <b>${ansStr}</b>.`,
        };
      },
    },
    {
      id: 'q6', number: 6, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [10],
      variants: [
        [263], [438], [571], [849], [652], [319], [784], [925],
        [147], [368], [624], [485], [739], [856], [241], [592],
        [344], [464], [957], [633], [843], [488],
        [546], [484], [915], [429], [259], [374],
        [118], [168], [962], [801], [629], [584],
        [425], [329], [724], [693], [736], [339],
        [335], [597], [204], [282], [895], [332],
        [818], [544], [873], [964], [403], [161],
        [938], [603], [563], [559], [781], [708],
        [398], [548], [836],
      ],
      render([n]) {
        const ans = Math.round(n / 100) * 100;
        const tens = Math.floor((n % 100) / 10);
        return {
          promptHtml: `<p class="q-text">Write the number ${n} to the NEAREST hundred.</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The tens digit is ${tens} (${tens >= 5 ? '&ge; 5, round up' : '&lt; 5, round down'}), so ${n} rounds to <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q7', number: 7, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [36, 38],
      variants: [
        [1, 2, 3, 3, 2], [1, 2, 3, 5, 2], [1, 1, 3, 2, 2], [1, 2, 5, 2, 2],
        [1, 1, 4, 3, 2], [2, 1, 5, 2, 2], [1, 3, 5, 4, 2], [1, 1, 2, 3, 2],
        [1, 2, 3, 4, 2], [2, 1, 7, 2, 2], [1, 2, 5, 3, 2], [1, 3, 5, 5, 2],
        [2, 2, 5, 4, 2], [1, 1, 5, 4, 2], [1, 2, 2, 3, 2], [2, 1, 5, 4, 2],
        [3, 2, 5, 7, 3], [3, 4, 8, 8, 1], [3, 4, 6, 6, 1], [3, 4, 10, 5, 3],
        [2, 3, 9, 8, 1], [1, 4, 7, 6, 2], [4, 4, 10, 7, 3], [3, 4, 9, 9, 3],
        [3, 2, 10, 6, 3], [4, 2, 8, 3, 3], [1, 3, 3, 5, 3], [1, 4, 5, 9, 3],
        [3, 3, 9, 4, 3], [2, 1, 8, 3, 3], [3, 3, 10, 7, 2], [4, 3, 11, 8, 1],
        [2, 3, 9, 7, 3], [1, 2, 7, 3, 2], [3, 3, 9, 8, 3], [4, 2, 11, 7, 2],
        [4, 1, 8, 3, 1], [4, 1, 6, 5, 2], [4, 4, 8, 5, 1], [3, 3, 7, 8, 1],
        [2, 4, 6, 7, 2], [2, 2, 9, 6, 3], [4, 3, 8, 4, 2], [3, 1, 9, 6, 1],
        [2, 2, 9, 7, 2], [4, 4, 7, 5, 3], [4, 3, 7, 5, 3], [2, 3, 4, 6, 1],
        [1, 4, 4, 6, 1], [1, 4, 8, 5, 3], [3, 3, 5, 7, 3], [4, 4, 8, 7, 2],
        [4, 3, 7, 6, 3], [4, 3, 11, 6, 3], [3, 3, 5, 8, 2], [2, 3, 5, 8, 2],
        [2, 1, 8, 4, 1], [4, 4, 8, 9, 3], [1, 2, 4, 6, 2], [4, 4, 6, 9, 2],
        [3, 4, 8, 7, 3],
      ],
      render([n0, dn, d0, dd, missIdx], S) {
        const terms = [0, 1, 2, 3].map((i) => [n0 + i * dn, d0 + i * dd]);
        const [ansN, ansD] = terms[missIdx];
        const seqHtml = terms.map(([n, d], i) =>
          i === missIdx
            ? `<span style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:48px;border:1.4px solid #111;vertical-align:middle;margin:0 4px;">&mdash;</span>`
            : S.frac(n, d)
        ).join(' , &nbsp; ');
        return {
          promptHtml: `<p class="q-text">Complete the sequence below by filling in the missing fraction in the box.</p>
            <div style="margin:10px 0 6px 18px;font-size:17px;">${seqHtml}</div>`,
          diagramHtml: '',
          answer: [`${ansN}/${ansD}`, new RegExp(`^${ansN}\\s*/\\s*${ansD}$`)],
          solutionHtml: `<b>Answer: ${ansN}/${ansD}</b> — Numerators increase by ${dn} and denominators increase by ${dd}, giving <b>${ansN}/${ansD}</b>.`,
        };
      },
    },
    {
      id: 'q8', number: 8, section: 1, marks: 1, answerType: 'number', unit: '%',
      syllabusObj: [90, 94],
      variants: [
        ['netball', 16, 3, 1], ['football', 20, 4, 2], ['cricket', 25, 3, 2], ['volleyball', 10, 2, 1],
        ['basketball', 20, 5, 3], ['hockey', 25, 6, 4], ['netball', 16, 6, 2], ['football', 40, 8, 2],
        ['cricket', 20, 3, 1], ['netball', 25, 5, 5], ['football', 16, 2, 2], ['basketball', 50, 12, 3],
        ['hockey', 20, 7, 2], ['volleyball', 25, 7, 3], ['cricket', 40, 6, 4], ['netball', 20, 6, 1],
        ['basketball', 16, 5, 3], ['netball', 10, 1, 3],
        ['badminton', 20, 8, 1], ['tennis', 50, 8, 10],
        ['badminton', 10, 1, 2], ['hockey', 50, 6, 3],
        ['volleyball', 20, 6, 5], ['rugby', 10, 2, 1],
        ['hockey', 25, 3, 1], ['hockey', 25, 9, 7],
        ['rugby', 25, 4, 4], ['volleyball', 20, 9, 4],
        ['volleyball', 25, 7, 1], ['hockey', 10, 3, 1],
        ['cricket', 20, 4, 2], ['hockey', 40, 4, 2],
        ['basketball', 20, 1, 1], ['netball', 50, 10, 8],
        ['netball', 10, 2, 1], ['volleyball', 50, 8, 14],
        ['tennis', 10, 3, 3], ['netball', 50, 6, 15],
        ['rugby', 40, 4, 10], ['basketball', 25, 10, 1],
        ['basketball', 40, 3, 3], ['badminton', 10, 4, 1],
        ['basketball', 10, 4, 1], ['volleyball', 20, 4, 1],
        ['cricket', 25, 11, 5], ['badminton', 50, 14, 15],
        ['volleyball', 20, 1, 6], ['volleyball', 40, 17, 1],
        ['tennis', 10, 3, 1], ['tennis', 40, 18, 6],
        ['badminton', 20, 9, 2], ['football', 10, 1, 2],
        ['volleyball', 25, 3, 7], ['volleyball', 25, 4, 1],
        ['basketball', 10, 1, 2], ['cricket', 20, 3, 3],
        ['hockey', 25, 6, 7], ['tennis', 25, 3, 6],
        ['badminton', 10, 3, 3], ['football', 25, 10, 3],
        ['badminton', 50, 21, 7],
      ],
      render([sport, tot, lost, drew]) {
        const won = tot - lost - drew;
        const pct = Math.round((won / tot) * 100);
        return {
          promptHtml: `<p class="q-text">A ${sport} team played ${tot} games. The team lost ${lost} games, drew ${drew} and won the others. What percentage of games did they win?</p>`,
          diagramHtml: '',
          answer: pct,
          solutionHtml: `<b>Answer: ${pct}%</b> — Games won = ${tot} &minus; (${lost} + ${drew}) = ${won}. Percentage won = (${won} / ${tot}) &times; 100% = <b>${pct}%</b>.`,
        };
      },
    },
    {
      id: 'q9', number: 9, section: 1, marks: 1, answerType: 'number', prefix: '$',
      syllabusObj: [14, 73],
      variants: [
        ['Amy', [25, 10, 25, 5, 10, 10, 25, 5]],
        ['Devon', [25, 25, 10, 5, 25, 10, 5, 25]],
        ['Nisha', [25, 10, 10, 25, 5, 5, 10, 5]],
        ['Tariq', [25, 25, 25, 10, 10, 25, 5, 10]],
        ['Keisha', [10, 25, 10, 5, 25, 5, 10, 10]],
        ['Ryan', [25, 25, 5, 25, 10, 25, 25, 5]],
        ['Priya', [10, 10, 25, 10, 5, 25, 5, 10]],
        ['Marcus', [25, 10, 25, 25, 10, 5, 25, 25]],
        ['Sasha', [5, 25, 10, 5, 10, 25, 5, 5]],
        ['Liam', [25, 25, 10, 10, 25, 10, 25, 10]],
        ['Zara', [10, 25, 5, 10, 5, 25, 25, 10]],
        ['Joel', [25, 5, 25, 25, 5, 10, 10, 25]],
        ['Anika', [25, 10, 5, 10, 10, 5, 25, 10]],
        ['Caleb', [25, 25, 25, 5, 25, 10, 25, 25]],
        ['Maya', [10, 5, 25, 10, 25, 5, 5, 25]],
        ['Andre', [25, 25, 10, 25, 10, 10, 5, 25]],
        ['Dinesh', [25, 10, 5, 25, 25, 10, 5, 25]],
        ['Sade', [25, 5, 25, 5, 10, 10, 5, 10]],
        ['Max', [5, 10, 5, 10, 10, 25, 10, 10]],
        ['Anika', [10, 10, 10, 25, 25, 5, 5, 5]],
        ['Arianna', [10, 25, 5, 10, 25, 25, 10, 5]],
        ['Jason', [10, 25, 10, 5, 25, 5, 10, 25]],
        ['Brian', [25, 25, 10, 25, 5, 5, 10, 10]],
        ['Sasha', [5, 10, 10, 5, 25, 5, 5, 5]],
        ['Zara', [5, 5, 5, 10, 25, 5, 5, 10]],
        ['Gavin', [5, 10, 25, 5, 10, 10, 5, 10]],
        ['Elena', [25, 5, 5, 25, 25, 25, 10, 10]],
        ['Eva', [5, 25, 25, 10, 25, 25, 10, 10]],
        ['Sarah', [10, 25, 5, 25, 25, 5, 5, 25]],
        ['Aiden', [10, 10, 25, 25, 10, 5, 25, 25]],
        ['Isabella', [25, 25, 5, 10, 5, 5, 25, 5]],
        ['Chloe', [5, 5, 5, 25, 10, 10, 25, 25]],
        ['Sita', [25, 25, 5, 5, 10, 5, 25, 5]],
        ['Avinash', [25, 25, 5, 5, 10, 25, 5, 10]],
        ['Jared', [25, 25, 5, 10, 5, 25, 10, 25]],
        ['Zane', [10, 25, 10, 10, 10, 10, 5, 10]],
        ['Micah', [5, 10, 10, 25, 25, 5, 10, 5]],
        ['Elijah', [10, 25, 5, 5, 25, 25, 10, 5]],
        ['Gina', [25, 10, 10, 25, 5, 25, 10, 10]],
        ['Kyle', [5, 10, 25, 5, 10, 10, 5, 5]],
        ['Khloe', [10, 5, 10, 25, 25, 5, 25, 25]],
        ['Amy', [5, 25, 5, 5, 10, 10, 10, 25]],
        ['Ben', [5, 5, 10, 5, 25, 5, 25, 5]],
        ['Allan', [25, 25, 25, 5, 5, 10, 25, 10]],
        ['Devon', [10, 10, 10, 5, 25, 5, 10, 10]],
        ['Jeremiah', [10, 25, 25, 10, 25, 25, 5, 25]],
        ['Ryan', [10, 10, 5, 10, 10, 25, 5, 5]],
        ['Ken', [5, 25, 5, 10, 10, 10, 25, 5]],
        ['Olivia', [10, 10, 10, 10, 10, 10, 25, 5]],
        ['Nia', [5, 10, 25, 10, 10, 25, 5, 5]],
        ['Aaliyah', [5, 25, 5, 10, 25, 5, 10, 5]],
        ['Arjun', [10, 10, 25, 25, 10, 5, 25, 10]],
        ['Kaitlyn', [25, 25, 25, 10, 25, 5, 10, 5]],
        ['Camille', [25, 10, 25, 5, 10, 5, 25, 10]],
        ['Nisha', [25, 10, 5, 5, 10, 25, 25, 5]],
        ['Rhea', [10, 25, 5, 25, 5, 10, 10, 25]],
        ['Ravi', [25, 5, 10, 10, 10, 25, 25, 10]],
        ['Vishal', [10, 10, 25, 5, 10, 5, 5, 5]],
        ['Sam', [10, 5, 5, 10, 10, 10, 10, 25]],
        ['Tanya', [5, 10, 10, 10, 10, 10, 25, 10]],
        ['Akil', [10, 10, 25, 5, 10, 5, 25, 5]],
      ],
      render([name, coins]) {
        const cents = coins.reduce((a, b) => a + b, 0);
        const dollars = Number((cents / 100).toFixed(2));
        const pos = [
          [66, 44], [150, 42], [234, 44],
          [108, 96], [192, 96],
          [66, 148], [150, 148], [234, 148],
        ];
        const rad = (c) => (c === 25 ? 27 : c === 10 ? 22 : 24);
        const circles = coins.map((c, i) => {
          const [cx, cy] = pos[i];
          const r = rad(c);
          return `<g transform="translate(${cx},${cy})">
            <circle cx="0" cy="0" r="${r}" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="0" y="-2" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${c}</text>
            <text x="0" y="12" text-anchor="middle" font-family="Times New Roman,serif" font-size="12" font-weight="700">cents</text>
          </g>`;
        }).join('');
        const svg = `<svg viewBox="0 0 300 192" width="280" height="180" aria-label="Coins diagram">
          <rect x="12" y="6" width="276" height="180" rx="14" fill="#fff" stroke="#111" stroke-width="1.3"/>
          ${circles}
        </svg>`;
        const c25 = coins.filter((c) => c === 25).length;
        const c10 = coins.filter((c) => c === 10).length;
        const c5 = coins.filter((c) => c === 5).length;
        return {
          promptHtml: `<p class="q-text">${name} has the coins shown in the diagram below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">What is the TOTAL value of all the coins?</p>`,
          answer: dollars,
          solutionHtml: `<b>Answer: $${dollars.toFixed(2)}</b> — (${c25} &times; 25&cent;) + (${c10} &times; 10&cent;) + (${c5} &times; 5&cent;) = ${c25 * 25} + ${c10 * 10} + ${c5 * 5} = ${cents} cents = <b>$${dollars.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q10', number: 10, section: 1, marks: 1, answerType: 'number', unit: 'metres',
      syllabusObj: [134, 135],
      variants: [
        [5.08], [3.05], [7.24], [2.09], [6.15], [4.03], [8.52], [1.07],
        [9.04], [3.62], [5.45], [2.06], [7.03], [4.85], [6.09], [8.14],
        [13.31], [13.52], [12.15], [6.49], [6.13], [13.39],
        [8.33], [10.74], [4.57], [9.32], [6.14], [5.61],
        [13.61], [7.15], [5.18], [14.13], [7.69], [13.14],
        [12.12], [5.51], [2.86], [10.14], [3.82], [7.08],
        [13.41], [8.56], [7.56], [9.52], [7.09], [13.68],
        [5.77], [2.73], [5.63], [1.54], [8.13], [8.62],
        [4.63], [11.79], [12.79], [14.02], [9.87], [9.34],
        [13.95], [3.43], [3.92],
      ],
      render([km]) {
        const m = Math.round(km * 1000);
        return {
          promptHtml: `<p class="q-text" style="font-size:16px;">${km.toFixed(2)} kilometres = ____________ metres</p>`,
          diagramHtml: '',
          answer: m,
          solutionHtml: `<b>Answer: ${m} metres</b> — 1 km = 1000 m, so ${km.toFixed(2)} &times; 1000 = <b>${m} m</b>.`,
        };
      },
    },
    {
      id: 'q11', number: 11, section: 1, marks: 1, answerType: 'text', unit: 'a.m.',
      syllabusObj: [171, 175],
      variants: [
        ['Allan', 3, 'three', 10, 15, 15], ['Brian', 4, 'four', 9, 20, 10],
        ['Carla', 3, 'three', 8, 30, 15], ['Dinesh', 5, 'five', 9, 10, 12],
        ['Elena', 4, 'four', 7, 45, 15], ['Farah', 3, 'three', 10, 0, 20],
        ['Gavin', 6, 'six', 8, 15, 10], ['Hannah', 4, 'four', 9, 30, 15],
        ['Isaac', 5, 'five', 7, 25, 15], ['Jada', 3, 'three', 10, 25, 15],
        ['Kiran', 4, 'four', 8, 10, 20], ['Leah', 5, 'five', 9, 5, 15],
        ['Malik', 3, 'three', 7, 40, 20], ['Nadia', 6, 'six', 8, 20, 15],
        ['Omar', 4, 'four', 10, 5, 15], ['Paula', 5, 'five', 8, 45, 12],
        ['Ken', 3, 'three', 8, 35, 8], ['Dina', 7, 'seven', 7, 40, 18],
        ['Brent', 3, 'three', 6, 45, 20], ['Jeremiah', 7, 'seven', 9, 50, 12],
        ['Jordan', 5, 'five', 8, 30, 20], ['Anika', 3, 'three', 7, 35, 12],
        ['Luke', 8, 'eight', 8, 5, 15], ['Daniella', 3, 'three', 6, 10, 18],
        ['Sita', 6, 'six', 6, 10, 8], ['Zachary', 8, 'eight', 6, 40, 12],
        ['Rohan', 7, 'seven', 6, 15, 8], ['Nia', 7, 'seven', 6, 35, 6],
        ['Daniel', 7, 'seven', 8, 20, 6], ['Isabella', 8, 'eight', 7, 30, 20],
        ['Alyssa', 4, 'four', 8, 10, 8], ['Sean', 3, 'three', 9, 40, 15],
        ['Tyler', 5, 'five', 9, 30, 18], ['Leo', 8, 'eight', 8, 20, 8],
        ['Meera', 6, 'six', 8, 55, 18], ['Jason', 4, 'four', 9, 20, 18],
        ['Kiran', 3, 'three', 10, 50, 12], ['Raj', 7, 'seven', 6, 35, 10],
        ['Pia', 4, 'four', 10, 50, 14], ['Zoe', 4, 'four', 8, 40, 8],
        ['Kera', 4, 'four', 8, 15, 12], ['Victoria', 3, 'three', 9, 35, 10],
        ['Tanya', 6, 'six', 7, 45, 9], ['Gina', 6, 'six', 7, 20, 12],
        ['Arjun', 3, 'three', 8, 0, 8], ['Brianna', 3, 'three', 8, 40, 8],
        ['Tariq', 8, 'eight', 6, 10, 8], ['Samuel', 5, 'five', 10, 5, 12],
        ['Veda', 4, 'four', 6, 15, 10], ['Brandon', 6, 'six', 8, 15, 15],
        ['Amara', 4, 'four', 6, 30, 10], ['Xavier', 3, 'three', 8, 15, 9],
        ['Carl', 4, 'four', 9, 35, 18], ['Rhea', 4, 'four', 7, 10, 10],
        ['Amina', 7, 'seven', 8, 50, 10], ['Amy', 4, 'four', 10, 55, 9],
        ['Marcus', 4, 'four', 9, 20, 20], ['Cora', 4, 'four', 6, 15, 18],
        ['Carla', 7, 'seven', 7, 55, 9], ['Aiden', 4, 'four', 6, 0, 12],
        ['Maya', 3, 'three', 10, 15, 14],
      ],
      render([name, laps, lapsW, sh, sm, lapM]) {
        const totMin = laps * lapM;
        const endTot = sh * 60 + sm + totMin;
        const eh = Math.floor(endTot / 60), em = endTot % 60;
        const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
        const ans = fmt(eh, em);
        const accepted = [ans, `${ans} a.m.`, `${ans} am`, `${eh}.${String(em).padStart(2, '0')}`];
        if (em === 0) accepted.push(`${eh}`, `${eh} a.m.`, `${eh} am`);
        return {
          promptHtml: `<p class="q-text">${name} sets out to run ${lapsW} laps without stopping. Starting at ${fmt(sh, sm)} a.m., each lap takes ${lapM} minutes. At what time does ${name} finish?</p>`,
          diagramHtml: '',
          answer: accepted,
          solutionHtml: `<b>Answer: ${ans} a.m.</b> — Total running time = ${laps} &times; ${lapM} = ${totMin} minutes. ${fmt(sh, sm)} a.m. + ${totMin} minutes = <b>${ans} a.m.</b>.`,
        };
      },
    },
    {
      id: 'q12', number: 12, section: 1, marks: 1, answerType: 'number', unit: 'g',
      syllabusObj: [164, 168],
      variants: [
        ['flour', 4.1, 'corn meal', 3985], ['rice', 3.2, 'sugar', 2875],
        ['sugar', 5.4, 'flour', 4950], ['oats', 2.5, 'cereal', 2180],
        ['potatoes', 6.2, 'onions', 5740], ['flour', 3.5, 'rice', 3165],
        ['beans', 4.3, 'peas', 3890], ['corn meal', 2.8, 'salt', 2455],
        ['rice', 5.1, 'lentils', 4625], ['sugar', 3.6, 'cocoa', 3240],
        ['flour', 4.5, 'oats', 4125], ['apples', 2.4, 'oranges', 1975],
        ['potatoes', 5.2, 'carrots', 4860], ['rice', 3.8, 'flour', 3495],
        ['sugar', 4.4, 'corn meal', 3965], ['beans', 2.7, 'rice', 2380],
        ['oats', 2.4, 'cereal', 2235], ['sugar', 2.5, 'salt', 2405],
        ['flour', 3.9, 'corn meal', 3630], ['apples', 1.7, 'pears', 1505],
        ['sugar', 5.9, 'salt', 5485], ['oats', 5.5, 'cereal', 5050],
        ['cocoa', 7.5, 'coffee', 7295], ['dasheen', 5.2, 'yams', 4895],
        ['oats', 3.2, 'cereal', 3125], ['corn', 2.4, 'barley', 2245],
        ['sugar', 2.5, 'salt', 2205], ['flour', 5.9, 'corn meal', 5365],
        ['apples', 4.3, 'pears', 4025], ['beans', 7, 'lentils', 6620],
        ['rice', 5.4, 'sugar', 5325], ['beans', 5.7, 'lentils', 5615],
        ['apples', 5.6, 'pears', 5255], ['apples', 4.8, 'pears', 4355],
        ['potatoes', 2.6, 'onions', 2065], ['beans', 4.4, 'lentils', 3960],
        ['oranges', 5.9, 'limes', 5685], ['rice', 6.1, 'sugar', 5570],
        ['sugar', 5.3, 'salt', 5030], ['pasta', 7.2, 'noodles', 7080],
        ['potatoes', 5.7, 'onions', 5205], ['pasta', 1.5, 'noodles', 1335],
        ['dasheen', 5.3, 'yams', 5065], ['peas', 4.4, 'chickpeas', 4215],
        ['pasta', 3.2, 'noodles', 2910], ['cassava', 4.2, 'sweet potatoes', 3955],
        ['beans', 7.5, 'lentils', 7165], ['peas', 3, 'chickpeas', 2580],
        ['potatoes', 3.5, 'onions', 3080], ['oats', 2.1, 'cereal', 1805],
        ['potatoes', 6.7, 'onions', 6220], ['peas', 1.8, 'chickpeas', 1585],
        ['beans', 3.9, 'lentils', 3620], ['cassava', 5.2, 'sweet potatoes', 5120],
        ['oats', 7.9, 'cereal', 7445], ['carrots', 3.9, 'tomatoes', 3795],
        ['carrots', 4.4, 'tomatoes', 4055], ['apples', 4.9, 'pears', 4655],
        ['peas', 7.3, 'chickpeas', 6920], ['apples', 3.4, 'pears', 2915],
        ['sugar', 2.9, 'salt', 2515],
      ],
      render([i1, kg1, i2, g2]) {
        const g1 = Math.round(kg1 * 1000);
        const diff = Math.abs(g1 - g2);
        return {
          promptHtml: `<p class="q-text">A bag of ${i1} weighs ${kg1} kg and a bag of ${i2} weighs ${g2} g. By how much is one bag heavier than the other?</p>`,
          diagramHtml: '',
          answer: diff,
          solutionHtml: `<b>Answer: ${diff} g</b> — ${kg1} kg = ${g1} g. Difference = ${g1} g &minus; ${g2} g = <b>${diff} g</b>.`,
        };
      },
    },
    {
      id: 'q13', number: 13, section: 1, marks: 1, answerType: 'number', unit: 'pieces',
      syllabusObj: [134, 136],
      variants: [
        ['string', 25, 2], ['ribbon', 20, 3], ['rope', 50, 4], ['wire', 40, 2],
        ['string', 25, 3], ['ribbon', 15, 3], ['tape', 30, 3], ['wire', 20, 5],
        ['string', 50, 3.5], ['ribbon', 25, 4.5], ['rope', 40, 3.2], ['wire', 10, 1.8],
        ['string', 30, 4.5], ['ribbon', 25, 5], ['tape', 20, 4.2], ['wire', 50, 6],
        ['cloth', 20, 3.6], ['lace', 30, 2.4], ['cord', 60, 4.2], ['lace', 60, 10.8],
        ['tape', 10, 1.9], ['hose', 50, 7], ['twine', 60, 2.4], ['twine', 10, 2.1],
        ['cord', 80, 5.6], ['twine', 40, 4.8], ['twine', 15, 2.7], ['tape', 30, 6],
        ['ribbon', 15, 2.4], ['string', 12, 2.4], ['cloth', 20, 2.2], ['wire', 80, 9.6],
        ['string', 10, 1.3], ['tape', 10, 2.4], ['twine', 15, 2.1], ['hose', 20, 4.4],
        ['tape', 15, 1.8], ['string', 15, 1.2], ['wire', 40, 7.6], ['wire', 60, 11.4],
        ['cloth', 40, 6.4], ['twine', 25, 6], ['cloth', 20, 2.4], ['string', 40, 8.4],
        ['wire', 60, 9], ['wire', 25, 4], ['cloth', 30, 5.1], ['string', 30, 4.8],
        ['tape', 30, 5.7], ['cord', 50, 10.5], ['lace', 20, 1.2], ['ribbon', 50, 4.5],
        ['string', 10, 2], ['wire', 15, 3.3], ['twine', 25, 2.5], ['tape', 40, 2.4],
        ['cord', 80, 7.2], ['twine', 20, 4.6], ['string', 30, 3.6], ['string', 50, 6.5],
        ['cloth', 50, 2.5],
      ],
      render([item, pieceCm, totalM]) {
        const totalCm = Math.round(totalM * 100);
        const ans = totalCm / pieceCm;
        return {
          promptHtml: `<p class="q-text">How many pieces of ${item} ${pieceCm} cm long can be cut from a piece of ${item} of length ${totalM} m?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} pieces</b> — ${totalM} m = ${totalCm} cm. ${totalCm} &divide; ${pieceCm} = <b>${ans} pieces</b>.`,
        };
      },
    },
    {
      id: 'q14', number: 14, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [170, 171],
      variants: [
        [2, 5, 25, 'slow'], [4, 3, 20, 'slow'], [7, 8, 15, 'slow'], [1, 4, 30, 'slow'],
        [9, 2, 25, 'slow'], [5, 7, 20, 'slow'], [3, 9, 25, 'slow'], [10, 6, 35, 'slow'],
        [6, 10, 20, 'fast'], [8, 11, 25, 'fast'], [11, 9, 15, 'fast'], [2, 8, 30, 'fast'],
        [4, 7, 25, 'fast'], [7, 3, 20, 'fast'], [9, 12, 15, 'fast'], [5, 10, 35, 'slow'],
        [8, 1, 10, 'fast'], [4, 2, 40, 'slow'], [5, 12, 10, 'slow'], [7, 6, 15, 'fast'],
        [4, 1, 45, 'fast'], [1, 7, 35, 'fast'], [7, 5, 45, 'slow'], [6, 7, 45, 'fast'],
        [6, 10, 15, 'fast'], [9, 4, 45, 'slow'], [3, 6, 10, 'slow'], [8, 11, 50, 'fast'],
        [6, 9, 15, 'fast'], [9, 7, 40, 'fast'], [2, 4, 10, 'fast'], [2, 5, 50, 'fast'],
        [7, 11, 45, 'slow'], [12, 11, 10, 'fast'], [11, 3, 40, 'slow'], [8, 7, 20, 'fast'],
        [7, 5, 35, 'slow'], [4, 5, 25, 'slow'], [10, 5, 20, 'fast'], [5, 6, 15, 'slow'],
        [9, 12, 30, 'fast'], [3, 2, 15, 'slow'], [9, 10, 20, 'slow'], [10, 4, 30, 'fast'],
        [12, 9, 35, 'slow'], [3, 12, 25, 'slow'], [10, 5, 50, 'slow'], [1, 11, 30, 'slow'],
        [7, 11, 30, 'fast'], [2, 3, 45, 'slow'], [6, 2, 40, 'slow'], [10, 3, 35, 'fast'],
        [1, 2, 40, 'fast'], [4, 5, 20, 'slow'], [8, 10, 15, 'slow'], [8, 6, 10, 'slow'],
        [6, 11, 25, 'slow'], [3, 2, 40, 'slow'], [12, 1, 25, 'slow'], [2, 8, 20, 'fast'],
        [4, 10, 20, 'slow'],
      ],
      render([hr, startNum, diffMin, mode], S) {
        const shownMin = (startNum % 12) * 5;
        const steps = diffMin / 5;
        const raw = mode === 'slow' ? startNum + steps : startNum - steps;
        const ans = ((raw - 1) % 12 + 12) % 12 + 1;
        return {
          promptHtml: `<p class="q-text">The clock shown below is ${diffMin} minutes ${mode}.</p>`,
          diagramHtml: `${S.analogClock(hr, shownMin)}<p class="q-text" style="margin-top:8px;">To which number should the longer hand point to show the correct time?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — The longer (minute) hand points to ${startNum}. Being ${diffMin} minutes ${mode} means moving ${steps} numbers ${mode === 'slow' ? 'clockwise (+' + steps + ')' : 'anti-clockwise (&minus;' + steps + ')'}, landing on <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q15', number: 15, section: 1, marks: 1, answerType: 'number', unit: 'plums',
      syllabusObj: [25, 88],
      variants: [
        ['Maya', 2, 3, 3, 2, 4, 10], ['Sita', 2, 4, 3, 2, 4, 20],
        ['Asha', 3, 4, 4, 3, 6, 20], ['Tanya', 2, 5, 3, 2, 4, 20],
        ['Rani', 2, 3, 5, 2, 6, 15], ['Zoe', 3, 5, 4, 2, 6, 20],
        ['Kera', 2, 4, 5, 3, 4, 20], ['Nora', 4, 5, 3, 2, 8, 20],
        ['Lina', 2, 3, 4, 3, 6, 15], ['Dina', 3, 4, 5, 2, 9, 20],
        ['Gina', 2, 6, 3, 2, 4, 20], ['Sara', 2, 3, 6, 4, 4, 14],
        ['Veda', 3, 5, 2, 3, 6, 19], ['Tessa', 2, 4, 4, 2, 6, 20],
        ['Mina', 4, 6, 3, 2, 8, 20], ['Cora', 2, 3, 5, 4, 4, 18],
        ['Nia', 2, 4, 3, 4, 6, 20], ['Susan', 3, 6, 4, 2, 9, 20],
        ['Amara', 2, 5, 3, 5, 4, 20], ['Kayla', 3, 5, 5, 10, 6, 50],
        ['Elena', 5, 10, 3, 2, 20, 50], ['Shania', 3, 2, 6, 4, 6, 20],
        ['Sofia', 5, 10, 4, 2, 20, 50], ['Camille', 4, 10, 6, 10, 20, 100],
        ['Sita', 2, 4, 3, 2, 6, 50], ['Sophia', 5, 8, 3, 2, 5, 20],
        ['Daniella', 2, 8, 6, 5, 10, 50], ['Nora', 5, 6, 3, 10, 25, 100],
        ['Madison', 2, 10, 4, 10, 6, 50], ['Sasha', 3, 5, 3, 5, 9, 20],
        ['Mia', 3, 10, 2, 10, 3, 50], ['Shania', 2, 5, 4, 6, 4, 100],
        ['Emma', 4, 2, 6, 8, 4, 10], ['Jasmine', 4, 2, 5, 10, 20, 20],
        ['Carla', 2, 6, 3, 2, 4, 50], ['Lisa', 4, 10, 3, 10, 12, 100],
        ['Nadia', 3, 8, 5, 2, 12, 50], ['Priya', 3, 4, 2, 8, 9, 100],
        ['Aaliyah', 3, 5, 4, 8, 12, 100], ['Tia', 3, 10, 6, 10, 9, 100],
        ['Zara', 2, 5, 4, 5, 2, 10], ['Shania', 3, 6, 4, 5, 15, 50],
        ['Nia', 2, 8, 3, 10, 10, 100], ['Mina', 3, 10, 3, 10, 9, 100],
        ['Emily', 3, 4, 3, 6, 3, 10], ['Isabella', 4, 10, 2, 5, 8, 100],
        ['Nisha', 2, 8, 4, 3, 2, 20], ['Madison', 3, 2, 3, 2, 6, 20],
        ['Eva', 2, 8, 5, 2, 2, 10], ['Carla', 2, 5, 6, 10, 8, 50],
        ['Kayla', 5, 10, 6, 10, 25, 100], ['Sasha', 2, 10, 6, 2, 6, 50],
        ['Tia', 4, 10, 6, 8, 4, 50], ['Zara', 5, 8, 4, 2, 20, 50],
        ['Camille', 4, 6, 5, 4, 12, 50], ['Madison', 5, 10, 3, 6, 10, 50],
        ['Abigail', 3, 4, 2, 3, 12, 100], ['Tia', 4, 6, 3, 2, 8, 50],
        ['Gabrielle', 2, 6, 2, 8, 4, 100], ['Veda', 3, 10, 6, 5, 3, 50],
        ['Fay', 5, 10, 5, 4, 15, 50],
      ],
      render([name, aB, aP, pB, pP, aBought, bill]) {
        const aCost = (aBought / aB) * aP;
        const rem = bill - aCost;
        const plums = (rem / pP) * pB;
        const appleIcon = (x) => `<g transform="translate(${x},16)">
          <path d="M18 10 C10 6 4 14 6 26 C8 38 14 42 18 39 C22 42 28 38 30 26 C32 14 26 6 18 10 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <path d="M18 10 Q19 3 23 2" fill="none" stroke="#111" stroke-width="1.3"/>
        </g>`;
        const plumIcon = (x) => `<g transform="translate(${x},22)">
          <ellipse cx="16" cy="20" rx="14" ry="13" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <line x1="16" y1="7" x2="17" y2="1" stroke="#111" stroke-width="1.3"/>
        </g>`;
        const aIcons = Array.from({ length: aB }, (_, i) => appleIcon(10 + i * 36)).join('');
        const pStart = 32 + aB * 36;
        const pIcons = Array.from({ length: pB }, (_, i) => plumIcon(pStart + i * 34)).join('');
        const svgW = pStart + pB * 34 + 16;
        const aMid = 10 + (aB * 36) / 2;
        const pMid = pStart + (pB * 34) / 2;
        const svg = `<svg viewBox="0 0 ${svgW} 88" width="${Math.min(360, svgW)}" height="86" aria-label="Apples and plums prices">
          ${aIcons}${pIcons}
          <text x="${aMid}" y="70" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">Apples</text>
          <text x="${aMid}" y="84" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${aB} for $${aP}.00</text>
          <text x="${pMid}" y="70" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">Plums</text>
          <text x="${pMid}" y="84" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${pB} for $${pP}.00</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">${name} buys some of the apples and plums advertised below.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">She buys ${aBought} apples and pays with a $${bill} bill. How many plums can she buy with the remainder of the money?</p>`,
          answer: plums,
          solutionHtml: `<b>Answer: ${plums} plums</b> — Cost of ${aBought} apples = (${aBought} &divide; ${aB}) &times; $${aP} = $${aCost}. Remainder = $${bill} &minus; $${aCost} = $${rem}. Plums bought = ($${rem} &divide; $${pP}) &times; ${pB} = <b>${plums} plums</b>.`,
        };
      },
    },
    {
      id: 'q16', number: 16, section: 1, marks: 1, answerType: 'text',
      syllabusObj: [100],
      variants: [
        ['pyramid', ['cube', 'tri_prism', 'pyramid']],
        ['cube', ['pyramid', 'cube', 'cylinder']],
        ['triangular prism', ['tri_prism', 'cone', 'cube']],
        ['cylinder', ['cone', 'pyramid', 'cylinder']],
        ['cone', ['cube', 'cone', 'tri_prism']],
        ['pyramid', ['pyramid', 'cylinder', 'cube']],
        ['cuboid', ['tri_prism', 'cuboid', 'pyramid']],
        ['cylinder', ['cylinder', 'cube', 'cone']],
        ['triangular prism', ['cube', 'pyramid', 'tri_prism']],
        ['cone', ['cone', 'cylinder', 'cuboid']],
        ['cube', ['tri_prism', 'cylinder', 'cube']],
        ['pyramid', ['cuboid', 'pyramid', 'cone']],
        ['cuboid', ['cuboid', 'cone', 'pyramid']],
        ['triangular prism', ['cylinder', 'tri_prism', 'cone']],
        ['cone', ['pyramid', 'cuboid', 'cone']],
        ['cylinder', ['cuboid', 'cylinder', 'tri_prism']],
        ['cuboid', ['cone', 'tri_prism', 'cuboid']],
        ['sphere', ['cone', 'pyramid', 'sphere']],
        ['pyramid', ['cube', 'cuboid', 'pyramid']],
        ['triangular prism', ['tri_prism', 'cuboid', 'cylinder']],
        ['sphere', ['cone', 'cylinder', 'sphere']],
        ['sphere', ['sphere', 'cube', 'pyramid']],
        ['pyramid', ['cube', 'cylinder', 'pyramid']],
        ['cube', ['cylinder', 'cube', 'tri_prism']],
        ['cube', ['tri_prism', 'sphere', 'cube']],
        ['cube', ['pyramid', 'cube', 'cuboid']],
        ['cube', ['cone', 'cube', 'cuboid']],
        ['triangular prism', ['cube', 'tri_prism', 'pyramid']],
        ['pyramid', ['pyramid', 'cuboid', 'tri_prism']],
        ['cylinder', ['cube', 'cylinder', 'sphere']],
        ['triangular prism', ['cube', 'cone', 'tri_prism']],
        ['cylinder', ['cube', 'pyramid', 'cylinder']],
        ['cylinder', ['cylinder', 'cuboid', 'pyramid']],
        ['cone', ['sphere', 'cube', 'cone']],
        ['cuboid', ['sphere', 'tri_prism', 'cuboid']],
        ['sphere', ['sphere', 'cube', 'cylinder']],
        ['cube', ['cube', 'sphere', 'cuboid']],
        ['cone', ['cone', 'cuboid', 'cube']],
        ['cone', ['sphere', 'cone', 'pyramid']],
        ['triangular prism', ['tri_prism', 'sphere', 'cone']],
        ['sphere', ['cylinder', 'sphere', 'pyramid']],
        ['cuboid', ['pyramid', 'cube', 'cuboid']],
        ['pyramid', ['cuboid', 'cylinder', 'pyramid']],
        ['pyramid', ['sphere', 'pyramid', 'tri_prism']],
        ['pyramid', ['cone', 'tri_prism', 'pyramid']],
        ['pyramid', ['tri_prism', 'pyramid', 'cube']],
        ['pyramid', ['cube', 'pyramid', 'sphere']],
        ['cylinder', ['cylinder', 'sphere', 'cone']],
        ['cylinder', ['cone', 'tri_prism', 'cylinder']],
        ['cylinder', ['cylinder', 'cube', 'cuboid']],
        ['pyramid', ['cuboid', 'pyramid', 'sphere']],
        ['sphere', ['cube', 'sphere', 'cone']],
        ['cone', ['cylinder', 'cube', 'cone']],
        ['cube', ['cube', 'cylinder', 'cuboid']],
        ['cone', ['sphere', 'cylinder', 'cone']],
        ['sphere', ['tri_prism', 'sphere', 'cone']],
        ['sphere', ['cone', 'sphere', 'cuboid']],
        ['cube', ['cube', 'cylinder', 'cone']],
        ['cube', ['cube', 'cone', 'tri_prism']],
        ['cube', ['cone', 'cuboid', 'cube']],
        ['triangular prism', ['tri_prism', 'cylinder', 'pyramid']],
      ],
      render([target, list]) {
        const keyMap = { cube: 'cube', tri_prism: 'triangular prism', pyramid: 'pyramid', cylinder: 'cylinder', cone: 'cone', cuboid: 'cuboid', sphere: 'sphere' };
        const labels = ['A', 'B', 'C'];
        const ansIdx = list.findIndex((k) => keyMap[k] === target);
        const ans = labels[ansIdx];
        const drawSolid = (k) => {
          if (k === 'cube') {
            return `<polygon points="24,62 64,74 104,62 64,50" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <rect x="24" y="22" width="0" height="0"/>
              <polygon points="24,22 64,10 104,22 104,62 64,74 24,62" fill="none" stroke="#111" stroke-width="1.3"/>
              <line x1="24" y1="22" x2="64" y2="34" stroke="#111" stroke-width="1.3"/>
              <line x1="104" y1="22" x2="64" y2="34" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="34" x2="64" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="64" y2="50" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'cuboid') {
            return `<polygon points="14,62 84,74 114,60 44,48" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <polygon points="14,28 44,14 114,26 114,60 84,74 14,62" fill="none" stroke="#111" stroke-width="1.3"/>
              <line x1="14" y1="28" x2="84" y2="40" stroke="#111" stroke-width="1.3"/>
              <line x1="114" y1="26" x2="84" y2="40" stroke="#111" stroke-width="1.3"/>
              <line x1="84" y1="40" x2="84" y2="74" stroke="#111" stroke-width="1.3"/>
              <line x1="44" y1="14" x2="44" y2="48" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'tri_prism') {
            return `<polygon points="12,60 58,74 116,62 72,48" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <line x1="12" y1="60" x2="40" y2="26" stroke="#111" stroke-width="1.3"/>
              <line x1="58" y1="74" x2="40" y2="26" stroke="#111" stroke-width="1.3"/>
              <line x1="40" y1="26" x2="96" y2="16" stroke="#111" stroke-width="1.3"/>
              <line x1="116" y1="62" x2="96" y2="16" stroke="#111" stroke-width="1.3"/>
              <line x1="72" y1="48" x2="96" y2="16" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'pyramid') {
            return `<polygon points="24,62 66,76 106,58 64,46" fill="#b8b8b8" stroke="#111" stroke-width="1"/>
              <line x1="64" y1="10" x2="24" y2="62" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="66" y2="76" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="106" y2="58" stroke="#111" stroke-width="1.3"/>
              <line x1="64" y1="10" x2="64" y2="46" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          if (k === 'cylinder') {
            return `<ellipse cx="64" cy="64" rx="34" ry="11" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
              <line x1="30" y1="22" x2="30" y2="64" stroke="#111" stroke-width="1.3"/>
              <line x1="98" y1="22" x2="98" y2="64" stroke="#111" stroke-width="1.3"/>
              <ellipse cx="64" cy="22" rx="34" ry="11" fill="#fff" stroke="#111" stroke-width="1.3"/>`;
          }
          if (k === 'sphere') {
            return `<circle cx="64" cy="44" r="32" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/>
              <path d="M32 44 A32 10 0 0 0 96 44" fill="none" stroke="#111" stroke-width="1.2"/>
              <path d="M32 44 A32 10 0 0 1 96 44" fill="none" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>`;
          }
          return `<ellipse cx="64" cy="64" rx="34" ry="11" fill="#b8b8b8" stroke="#111" stroke-width="1.2"/>
            <line x1="64" y1="10" x2="30" y2="64" stroke="#111" stroke-width="1.3"/>
            <line x1="64" y1="10" x2="98" y2="64" stroke="#111" stroke-width="1.3"/>`;
        };
        const svg = `<svg viewBox="0 0 420 105" width="390" height="98" aria-label="Three solids A, B, C">
          ${list.map((k, i) => `<g transform="translate(${i * 140}, 4)">${drawSolid(k)}<text x="64" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="14.5" font-weight="700">${labels[i]}</text></g>`).join('')}
        </svg>`;
        return {
          promptHtml: `<p class="q-text">Identify the <b>${target}</b> from the set of solids below (write A, B, or C).</p>`,
          diagramHtml: svg,
          answer: [ans, ans.toLowerCase()],
          solutionHtml: `<b>Answer: ${ans}</b> — Solid <b>${ans}</b> is the ${target} (A = ${keyMap[list[0]]}, B = ${keyMap[list[1]]}, C = ${keyMap[list[2]]}).`,
        };
      },
    },
    {
      id: 'q17', number: 17, section: 1, marks: 1, answerType: 'number', unit: 'degrees',
      syllabusObj: [127, 128],
      variants: [
        [36], [28], [42], [55], [32], [48], [25], [64],
        [38], [52], [22], [61], [44], [35], [58], [29],
        [45], [66], [67], [70], [21], [50],
        [40], [34], [47], [26], [72], [54],
        [37], [57], [49], [65], [20], [59],
        [30], [41], [46], [68], [56], [71, 47, 'p'],
        [51, 44, 'x'], [57, 72, 'y'], [73, 64, 'm'], [35, 72, 'k'], [67, 42, 'w'], [80, 44, 'n'],
        [69, 39, 'p'], [64, 53, 'x'], [78, 38, 'y'], [38, 69, 'm'], [46, 74, 'k'], [51, 62, 'w'],
        [47, 49, 'n'], [57, 48, 'p'], [61, 48, 'x'], [77, 38, 'y'], [72, 57, 'm'], [47, 54, 'k'],
        [60, 41, 'w'], [80, 47, 'n'], [48, 61, 'p'],
      ],
      render([a, b, varLbl]) {
        const lbl = varLbl || 'p';
        const cx = 140, cy = 128, r = 98;
        if (b === undefined) {
          const p = 90 - a;
          const rad = ((90 - a) * Math.PI) / 180;
          const rx = cx + r * Math.cos(rad), ry = cy - r * Math.sin(rad);
          const midA = ((90 - a / 2) * Math.PI) / 180;
          const midP = (((90 - a) / 2) * Math.PI) / 180;
          const svg = `<svg viewBox="0 0 280 145" width="265" height="138" aria-label="Angles on a straight line">
            <line x1="22" y1="${cy}" x2="258" y2="${cy}" stroke="#111" stroke-width="1.5"/>
            <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - r}" stroke="#111" stroke-width="1.5"/>
            <line x1="${cx}" y1="${cy}" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="#111" stroke-width="1.5"/>
            <rect x="${cx - 12}" y="${cy - 12}" width="12" height="12" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="${(cx + 36 * Math.cos(midA)).toFixed(1)}" y="${(cy - 36 * Math.sin(midA)).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${a}&deg;</text>
            <text x="${(cx + 42 * Math.cos(midP)).toFixed(1)}" y="${(cy - 42 * Math.sin(midP) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${lbl}&deg;</text>
          </svg>`;
          return {
            promptHtml: `<p class="q-text">The diagram shows three angles.</p>`,
            diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">Calculate the value of <i>${lbl}</i>.</p>`,
            answer: p,
            solutionHtml: `<b>Answer: ${p} degrees</b> — Angles on a straight line sum to 180&deg;. Since the left angle is 90&deg;, <i>${lbl}</i> = 90&deg; &minus; ${a}&deg; = <b>${p}&deg;</b>.`,
          };
        }
        const p = 180 - a - b;
        const rad1 = ((180 - b) * Math.PI) / 180;
        const rad2 = (p * Math.PI) / 180;
        const midB = ((180 - b / 2) * Math.PI) / 180;
        const midA = ((p + a / 2) * Math.PI) / 180;
        const midP = ((p / 2) * Math.PI) / 180;
        const svg = `<svg viewBox="0 0 280 145" width="265" height="138" aria-label="Angles on a straight line">
          <line x1="22" y1="${cy}" x2="258" y2="${cy}" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(rad1)).toFixed(1)}" y2="${(cy - r * Math.sin(rad1)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
          <line x1="${cx}" y1="${cy}" x2="${(cx + r * Math.cos(rad2)).toFixed(1)}" y2="${(cy - r * Math.sin(rad2)).toFixed(1)}" stroke="#111" stroke-width="1.5"/>
          <text x="${(cx + 42 * Math.cos(midB)).toFixed(1)}" y="${(cy - 42 * Math.sin(midB) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${b}&deg;</text>
          <text x="${(cx + 40 * Math.cos(midA)).toFixed(1)}" y="${(cy - 40 * Math.sin(midA) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${a}&deg;</text>
          <text x="${(cx + 42 * Math.cos(midP)).toFixed(1)}" y="${(cy - 42 * Math.sin(midP) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${lbl}&deg;</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram shows three angles on a straight line.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">Calculate the value of <i>${lbl}</i>.</p>`,
          answer: p,
          solutionHtml: `<b>Answer: ${p} degrees</b> — Angles on a straight line sum to 180&deg;. <i>${lbl}</i> = 180&deg; &minus; (${b}&deg; + ${a}&deg;) = 180&deg; &minus; ${a + b}&deg; = <b>${p}&deg;</b>.`,
        };
      },
    },
    {
      id: 'q18', number: 18, section: 1, marks: 1, answerType: 'number', unit: 'cm²',
      syllabusObj: [101, 150],
      variants: [
        [10, 4, 2], [12, 5, 3], [8, 5, 2], [9, 4, 3],
        [11, 6, 2], [14, 5, 3], [7, 4, 2], [15, 6, 4],
        [10, 6, 3], [12, 4, 2], [9, 5, 3], [8, 6, 2],
        [13, 4, 3], [11, 5, 2], [16, 4, 3], [10, 7, 2],
        [14, 8, 2], [16, 9, 4], [15, 8, 3], [16, 9, 2], [13, 10, 6], [16, 6, 3],
        [17, 9, 3], [9, 4, 2], [14, 8, 4], [11, 5, 3], [14, 7, 3], [11, 8, 5],
        [17, 10, 4], [17, 6, 4], [10, 5, 3], [16, 10, 4], [11, 8, 2], [11, 9, 3],
        [15, 10, 5], [15, 6, 2], [15, 7, 4], [14, 11, 6], [17, 7, 5], [19, 8, 2],
        [19, 10, 3], [12, 10, 5], [18, 12, 5], [19, 10, 6], [16, 12, 6], [22, 13, 6],
        [20, 10, 3], [21, 10, 5], [11, 6, 4], [18, 11, 4], [15, 8, 6], [17, 6, 2],
        [18, 7, 5], [13, 8, 3], [12, 10, 4], [10, 8, 5], [9, 7, 2], [21, 11, 4],
        [10, 5, 2], [18, 8, 4], [14, 7, 5],
      ],
      render([L, W, H]) {
        const ans = L * W;
        const svg = `<svg viewBox="0 0 320 205" width="300" height="192" aria-label="Net of cuboid">
          <defs>
            <pattern id="hatch18" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="6" stroke="#555" stroke-width="1.2"/>
            </pattern>
            <marker id="arr18s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M9 1.5L1 5L9 8.5z" fill="#111"/></marker>
            <marker id="arr18e" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1.5L9 5L1 8.5z" fill="#111"/></marker>
          </defs>
          <rect x="64" y="12" width="28" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="12" width="136" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="62" width="136" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="90" width="136" height="50" fill="url(#hatch18)" stroke="#111" stroke-width="1.3"/>
          <rect x="228" y="90" width="28" height="50" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="92" y="140" width="136" height="28" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <rect x="150" y="106" width="20" height="18" fill="#fff"/>
          <text x="160" y="120" text-anchor="middle" font-family="Times New Roman,serif" font-size="15" font-style="italic" font-weight="700">Z</text>
          <line x1="238" y1="14" x2="238" y2="60" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="246" y="42" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${W} cm</text>
          <line x1="82" y1="142" x2="82" y2="166" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="74" y="159" text-anchor="end" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${H} cm</text>
          <line x1="94" y1="178" x2="226" y2="178" stroke="#111" stroke-width="1.1" marker-start="url(#arr18s)" marker-end="url(#arr18e)"/>
          <text x="160" y="196" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${L} cm</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The diagram below shows the net of a cuboid.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">What is the area of the shaded face, <i>Z</i>?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} cm&sup2;</b> — Shaded face <i>Z</i> is opposite the top ${L} cm &times; ${W} cm face, so its dimensions are ${L} cm by ${W} cm. Area = ${L} &times; ${W} = <b>${ans} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q19', number: 19, section: 1, marks: 1, answerType: 'number',
      syllabusObj: [187, 188],
      variants: [
        ['Adam', [9, 11, 17, 28, 15]], ['Devon', [12, 18, 14, 21, 10]],
        ['Kieran', [8, 16, 22, 19, 25]], ['Ravi', [15, 23, 19, 27, 16]],
        ['Nathan', [10, 14, 26, 18, 22]], ['Justin', [13, 21, 17, 29, 15]],
        ['Aiden', [7, 19, 24, 15, 20]], ['Shane', [16, 24, 18, 32, 20]],
        ['Darius', [11, 15, 23, 19, 12]], ['Kyle', [14, 26, 20, 28, 17]],
        ['Suresh', [6, 18, 14, 25, 12]], ['Trevor', [19, 22, 16, 30, 18]],
        ['Liam', [12, 16, 21, 27, 19]], ['Brent', [9, 17, 25, 21, 13]],
        ['Colin', [15, 20, 28, 24, 18]], ['Omari', [11, 19, 16, 26, 23]],
        ['Mark', [36, 28, 11, 18, 37]], ['Justin', [20, 39, 22, 13, 11]],
        ['Kael', [24, 36, 39, 22, 44]], ['Kevon', [10, 9, 36, 35, 35]],
        ['Jonathan', [28, 33, 19, 38, 47]], ['Ethan', [37, 8, 18, 34, 28]],
        ['Elijah', [23, 30, 12, 15, 35]], ['Ben', [14, 37, 39, 36, 9]],
        ['Nikhil', [15, 8, 33, 40, 34]], ['Matthew', [33, 17, 18, 15, 7]],
        ['Devon', [18, 9, 41, 17, 45]], ['Sean', [14, 20, 9, 32, 15]],
        ['Isaiah', [30, 39, 33, 12, 21]], ['Sam', [41, 32, 18, 27, 12]],
        ['Isaac', [39, 27, 23, 41, 40]], ['Carl', [8, 29, 21, 15, 12]],
        ['Darius', [35, 34, 19, 27, 20]], ['Jared', [16, 35, 18, 40, 6]],
        ['Xavier', [35, 38, 32, 39, 21]], ['Neil', [9, 34, 24, 38, 45]],
        ['Omari', [10, 34, 20, 18, 43]], ['Leo', [31, 33, 15, 26, 10]],
        ['Caleb', [15, 29, 27, 22, 32]], ['Gabriel', [18, 25, 40, 26, 16]],
        ['Akil', [13, 32, 13, 10, 12]], ['Vishal', [28, 17, 41, 40, 14]],
        ['Suresh', [15, 39, 8, 19, 34]], ['Rohan', [24, 35, 39, 21, 46]],
        ['Avinash', [24, 30, 15, 8, 48]], ['Jaden', [33, 8, 17, 33, 19]],
        ['Dinesh', [28, 25, 17, 22, 43]], ['Kieran', [20, 26, 30, 39, 20]],
        ['Trevor', [34, 28, 10, 18, 15]], ['Brian', [25, 8, 30, 12, 20]],
        ['Jordan', [10, 20, 15, 24, 26]], ['Colin', [20, 39, 16, 12, 48]],
        ['Samuel', [14, 23, 39, 19, 15]], ['Dylan', [34, 15, 40, 17, 9]],
        ['Jayden', [24, 36, 10, 23, 32]], ['Mark', [15, 25, 23, 16, 11]],
        ['Justin', [31, 20, 27, 40, 42]], ['Kevon', [21, 8, 40, 34, 32]],
        ['Jonathan', [34, 10, 33, 29, 29]], ['Ethan', [34, 35, 17, 17, 22]],
        ['Elijah', [17, 24, 23, 14, 22]],
      ],
      render([name, sc]) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const sum = sc.reduce((a, b) => a + b, 0);
        const mean = sum / 5;
        return {
          promptHtml: `<p class="q-text">The table below shows ${name}'s cricket scores for five days in a week.</p>
            <table class="exam-table" style="width:68%;">
              <tr><th>Days of the Week</th><th>Cricket Scores</th></tr>
              ${days.map((d, i) => `<tr><td style="text-align:left;padding-left:12px;">${d}</td><td>${sc[i]}</td></tr>`).join('')}
            </table>
            <p class="q-text" style="margin-top:8px;">Calculate his mean score for that week.</p>`,
          diagramHtml: '',
          answer: mean,
          solutionHtml: `<b>Answer: ${mean}</b> — Total = ${sc.join(' + ')} = ${sum}. Mean = ${sum} &divide; 5 = <b>${mean}</b>.`,
        };
      },
    },
    {
      id: 'q20', number: 20, section: 1, marks: 1, answerType: 'number', unit: 'goals',
      syllabusObj: [179, 180],
      variants: [
        [4, [3, 3.5, 2.5], 42], [4, [2.5, 3, 2], 40], [4, [3, 2, 3.5], 44], [4, [2, 3.5, 3], 42],
        [6, [2, 2.5, 3], 54], [6, [3, 2, 1.5], 48], [6, [2.5, 3, 2], 57], [4, [4, 2.5, 2], 44],
        [8, [2, 2.5, 1.5], 60], [8, [3, 1.5, 2], 64], [4, [3.5, 2, 2.5], 42], [6, [2, 3, 2.5], 51],
        [4, [2.5, 2.5, 3], 38], [4, [3, 3, 2.5], 46], [6, [3, 2.5, 2], 60], [8, [2.5, 2, 2], 68],
        [12, [2.5, 3, 2.5], 144], [8, [4, 1.5, 3.5], 84],
        [8, [2, 4, 1.5], 92], [6, [3, 3, 2.5], 63],
        [12, [3.5, 4.5, 3.5], 168], [12, [4.5, 2.5, 3.5], 162],
        [10, [4, 2, 3.5], 130], [4, [1.5, 3.5, 3.5], 42],
        [4, [3.5, 3, 3], 44], [10, [4.5, 2.5, 4], 150],
        [10, [4, 4, 1.5], 120], [4, [3, 3, 2.5], 50],
        [8, [3, 4.5, 4.5], 124], [8, [4, 4.5, 3.5], 108],
        [12, [2, 3.5, 4], 150], [6, [3, 2.5, 2.5], 57],
        [12, [4.5, 4, 3.5], 162], [12, [1.5, 4.5, 1.5], 132],
        [4, [3.5, 3, 3.5], 56], [8, [2, 4.5, 2], 96],
        [8, [2.5, 2, 4.5], 84], [8, [1.5, 4.5, 1.5], 72],
        [8, [1.5, 3, 1.5], 80], [6, [4, 4.5, 4.5], 93],
        [6, [3.5, 2.5, 1.5], 69], [4, [2, 3.5, 4], 54],
        [10, [4.5, 3.5, 3], 140], [6, [2.5, 2.5, 1.5], 51],
        [8, [1.5, 1.5, 2], 60], [10, [4.5, 4, 1.5], 120],
        [12, [3.5, 2, 3], 138], [8, [4.5, 4, 2], 108],
        [4, [4, 4.5, 3], 52], [6, [2, 2, 4], 69],
        [8, [4.5, 3.5, 2.5], 104], [12, [2.5, 2.5, 4], 132],
        [12, [3, 4.5, 2.5], 168], [4, [3, 1.5, 2], 42],
        [6, [1.5, 1.5, 2], 42], [4, [3, 1.5, 3], 36],
        [8, [2.5, 2.5, 2], 72], [6, [4, 2.5, 2.5], 78],
        [6, [2, 4.5, 2.5], 72], [6, [3.5, 4.5, 1.5], 75],
        [8, [2, 1.5, 2.5], 72],
      ],
      render([unit, [aI, bI, dI], total]) {
        const half = unit / 2;
        const sumABD = (aI + bI + dI) * unit;
        const cGoals = total - sumABD;
        const cFull = Math.floor(cGoals / unit);
        const cHalf = (cGoals % unit) > 0 ? 1 : 0;
        const drawBall = (x, cy, isHalf) => isHalf
          ? `<path d="M${x} ${cy - 11} A11 11 0 0 1 ${x} ${cy + 11} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>`
          : `<g><circle cx="${x}" cy="${cy}" r="11" fill="#fff" stroke="#111" stroke-width="1.3"/><line x1="${x}" y1="${cy - 11}" x2="${x}" y2="${cy + 11}" stroke="#111" stroke-width="1.1"/></g>`;
        const drawRowIcons = (cnt, cy) => {
          const full = Math.floor(cnt), hasH = cnt - full >= 0.4;
          let out = '';
          for (let i = 0; i < full; i++) out += drawBall(116 + i * 32, cy, false);
          if (hasH) out += drawBall(108 + full * 32, cy, true);
          return out;
        };
        const rows = [['A', aI], ['B', bI], ['C', null], ['D', dI]];
        const svg = `<svg viewBox="0 0 380 176" width="360" height="166" aria-label="Football goals pictograph">
          <rect x="8" y="8" width="76" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <rect x="84" y="8" width="190" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="46" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">Games</text>
          <text x="179" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">Goals Scored</text>
          ${rows.map(([lbl, cnt], r) => {
            const y = 38 + r * 32, cy = y + 16;
            return `<rect x="8" y="${y}" width="76" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <rect x="84" y="${y}" width="190" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
              <text x="46" y="${cy + 5}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-weight="700">${lbl}</text>
              ${cnt !== null ? drawRowIcons(cnt, cy) : ''}`;
          }).join('')}
          ${drawBall(300, 56, false)}<text x="320" y="61" font-family="Times New Roman,serif" font-size="13" font-weight="700">${unit} goals</text>
          ${drawBall(296, 94, true)}<text x="320" y="99" font-family="Times New Roman,serif" font-size="13" font-weight="700">${half} goals</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The table below shows the number of goals that a team scored in football games.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:8px;">The team scored a total of ${total} goals. How many goals were scored in Game C (to complete the table)?</p>`,
          answer: cGoals,
          solutionHtml: `<b>Answer: ${cGoals} goals</b> (draw ${cFull} whole symbol${cFull === 1 ? '' : 's'}${cHalf ? ' and 1 half symbol' : ''}) — A = ${aI * unit}, B = ${bI * unit}, D = ${dI * unit} (sum = ${sumABD}). Game C = ${total} &minus; ${sumABD} = <b>${cGoals} goals</b>.`,
        };
      },
    },

    // ========================== SECTION II (Q21–Q40) ==========================
    {
      id: 'q21', number: 21, section: 2, marks: 2, answerType: 'number',
      syllabusObj: [42, 43],
      variants: [
        ['Ian', 2, 'doubles', 'adds', 6, 24], ['Kevon', 2, 'doubles', 'adds', 8, 30],
        ['Rhea', 3, 'triples', 'adds', 5, 29], ['Lina', 2, 'doubles', 'subtracts', 7, 19],
        ['Nikhil', 3, 'triples', 'adds', 9, 42], ['Shania', 2, 'doubles', 'adds', 11, 35],
        ['Devon', 3, 'triples', 'subtracts', 6, 27], ['Amara', 2, 'doubles', 'subtracts', 5, 23],
        ['Tariq', 4, 'quadruples', 'adds', 4, 36], ['Sasha', 2, 'doubles', 'adds', 14, 48],
        ['Joel', 3, 'triples', 'adds', 7, 46], ['Priya', 2, 'doubles', 'subtracts', 9, 25],
        ['Marcus', 3, 'triples', 'subtracts', 8, 31], ['Zara', 2, 'doubles', 'adds', 15, 43],
        ['Aiden', 4, 'quadruples', 'subtracts', 7, 29], ['Keisha', 3, 'triples', 'adds', 12, 57],
        ['Ravi', 3, 'triples', 'adds', 11, 98], ['Sara', 2, 'doubles', 'subtracts', 16, 32],
        ['Jeremiah', 2, 'doubles', 'adds', 10, 64], ['Jasmine', 2, 'doubles', 'adds', 16, 60],
        ['Pia', 3, 'triples', 'adds', 9, 63], ['Jayden', 2, 'doubles', 'adds', 22, 84],
        ['Maya', 4, 'quadruples', 'adds', 4, 120], ['Alyssa', 2, 'doubles', 'subtracts', 4, 24],
        ['Mina', 3, 'triples', 'subtracts', 4, 47], ['Kieran', 2, 'doubles', 'adds', 5, 51],
        ['Anjali', 2, 'doubles', 'adds', 12, 48], ['Shane', 3, 'triples', 'subtracts', 23, 34],
        ['Tyler', 3, 'triples', 'adds', 18, 87], ['Isaac', 2, 'doubles', 'adds', 9, 61],
        ['Amina', 3, 'triples', 'subtracts', 14, 67], ['Jada', 4, 'quadruples', 'subtracts', 22, 86],
        ['Eric', 4, 'quadruples', 'adds', 4, 92], ['Zane', 4, 'quadruples', 'subtracts', 8, 76],
        ['Aiden', 3, 'triples', 'adds', 9, 39], ['Fay', 3, 'triples', 'subtracts', 16, 38],
        ['Eva', 4, 'quadruples', 'adds', 17, 113], ['Sita', 3, 'triples', 'adds', 15, 36],
        ['Olivia', 4, 'quadruples', 'adds', 12, 72], ['Lisa', 3, 'triples', 'adds', 21, 78],
        ['Amy', 3, 'triples', 'adds', 15, 60], ['Victoria', 3, 'triples', 'subtracts', 12, 48],
        ['Eli', 3, 'triples', 'subtracts', 21, 15], ['Caleb', 2, 'doubles', 'adds', 16, 38],
        ['Veda', 2, 'doubles', 'subtracts', 10, 14], ['Brian', 4, 'quadruples', 'subtracts', 15, 53],
        ['Sam', 3, 'triples', 'adds', 23, 71], ['Kayla', 2, 'doubles', 'adds', 10, 40],
        ['Arianna', 2, 'doubles', 'adds', 22, 48], ['Nia', 3, 'triples', 'subtracts', 22, 29],
        ['Carl', 3, 'triples', 'subtracts', 5, 73], ['Alana', 2, 'doubles', 'adds', 8, 28],
        ['Camille', 2, 'doubles', 'adds', 10, 60], ['Amara', 4, 'quadruples', 'subtracts', 7, 85],
        ['Anthony', 3, 'triples', 'adds', 8, 65], ['Gabriel', 4, 'quadruples', 'subtracts', 7, 105],
        ['Nisha', 4, 'quadruples', 'adds', 14, 110], ['Luke', 3, 'triples', 'subtracts', 23, 25],
        ['Arjun', 3, 'triples', 'adds', 22, 100], ['Lucas', 2, 'doubles', 'adds', 21, 57],
        ['Abigail', 4, 'quadruples', 'subtracts', 4, 116],
      ],
      render([name, mult, mWord, op, val, res]) {
        const step = op === 'adds' ? res - val : res + val;
        const ans = step / mult;
        return {
          promptHtml: `<p class="q-text">${name} ${mWord} a certain number and then ${op} ${val}. The result is ${res}. What is the number?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans}</b> — Work backwards: ${res} ${op === 'adds' ? '&minus;' : '+'} ${val} = ${step}; then ${step} &divide; ${mult} = <b>${ans}</b>.`,
        };
      },
    },
    {
      id: 'q22', number: 22, section: 2, marks: 2, answerType: 'number', unit: 'points',
      syllabusObj: [89, 94],
      variants: [
        ['Susan', 20, 10], ['Meera', 40, 15], ['Darius', 50, 20], ['Tessa', 60, 25],
        ['Amina', 30, 10], ['Jordan', 80, 15], ['Nadia', 40, 25], ['Caleb', 50, 12],
        ['Priya', 60, 20], ['Liam', 80, 25], ['Kera', 25, 20], ['Shane', 70, 10],
        ['Zara', 90, 20], ['Devon', 40, 30], ['Maya', 50, 16], ['Andre', 80, 35],
        ['Jaden', 90, 50], ['Caleb', 150, 50], ['Jack', 60, 15], ['Isaac', 200, 60],
        ['Darius', 160, 20], ['Abigail', 160, 60], ['Zane', 40, 20], ['Asha', 150, 30],
        ['Kael', 100, 12], ['Eli', 80, 20], ['Ben', 60, 35], ['Marcus', 100, 50],
        ['Vikram', 20, 40], ['Sara', 20, 30], ['Paul', 200, 20], ['Luke', 25, 40],
        ['Neil', 40, 50], ['Ethan', 120, 20], ['Brent', 120, 60], ['Vishal', 100, 5],
        ['Khloe', 30, 30], ['Christian', 80, 30], ['Veda', 80, 50], ['Nia', 60, 30],
        ['Dominic', 60, 40], ['Ryan', 30, 20], ['Kaitlyn', 20, 5], ['Avinash', 100, 15],
        ['Kera', 200, 35], ['Lina', 20, 60], ['Joel', 160, 45], ['Jasmine', 40, 45],
        ['Alyssa', 75, 20], ['Sarah', 30, 40], ['Hannah', 150, 20], ['Dina', 90, 60],
        ['Jason', 200, 30], ['Arianna', 20, 50], ['Tanya', 200, 12], ['Mark', 20, 35],
        ['Omar', 75, 12], ['Dinesh', 30, 60], ['Aaron', 200, 40], ['Shane', 200, 10],
        ['Krystal', 50, 60],
      ],
      render([name, pts, pct]) {
        const lost = (pts * pct) / 100;
        const left = pts - lost;
        return {
          promptHtml: `<p class="q-text">${name} had gained ${pts} points for being neat and tidy. On Friday, ${name} lost ${pct}% of these points for untidy work. How many points were left?</p>`,
          diagramHtml: '',
          answer: left,
          solutionHtml: `<b>Answer: ${left} points</b> — Points lost = ${pct}% of ${pts} = ${lost}. Points left = ${pts} &minus; ${lost} = <b>${left} points</b>.`,
        };
      },
    },
    {
      id: 'q23', number: 23, section: 2, marks: 2, answerType: 'number', unit: 'm',
      syllabusObj: [31],
      variants: [
        ['Jack', 20, 5, 2, 3], ['Ravi', 25, 6, 2, 4], ['Devon', 30, 7, 3, 4], ['Liam', 24, 5, 1, 3],
        ['Sam', 28, 6, 3, 5], ['Omar', 32, 8, 3, 4], ['Kyle', 22, 4, 1, 4], ['Joel', 35, 7, 2, 5],
        ['Neil', 26, 6, 2, 3], ['Adam', 30, 5, 2, 5], ['Paul', 25, 7, 4, 4], ['Eric', 40, 9, 4, 5],
        ['Ryan', 28, 6, 1, 4], ['Sean', 34, 8, 2, 4], ['Mark', 27, 5, 2, 4], ['Carl', 36, 7, 3, 6],
        ['Brian', 20, 9, 5, 3], ['Daniel', 45, 6, 1, 7], ['Brandon', 27, 9, 6, 6], ['Omar', 36, 7, 4, 7],
        ['Zane', 40, 7, 3, 6], ['Andre', 21, 4, 1, 3], ['Max', 39, 10, 6, 7], ['Samuel', 37, 5, 1, 5],
        ['Rohan', 35, 5, 1, 5], ['Jaden', 28, 10, 8, 5], ['Varun', 35, 9, 7, 6], ['Isaiah', 29, 8, 3, 3],
        ['Jared', 46, 6, 2, 8], ['Aiden', 33, 7, 2, 5], ['Mark', 25, 8, 5, 4], ['Kieran', 15, 7, 5, 3],
        ['Jalen', 26, 4, 2, 8], ['Lucas', 52, 8, 1, 5], ['Ryan', 18, 5, 3, 6], ['Jonathan', 33, 7, 5, 7],
        ['Matthew', 15, 4, 2, 5], ['Vikram', 45, 7, 1, 6], ['Trevor', 40, 9, 3, 5], ['Ken', 31, 5, 1, 6],
        ['Devon', 33, 9, 7, 8], ['Darius', 26, 4, 2, 5], ['Gavin', 22, 5, 2, 3], ['Colin', 56, 8, 1, 6],
        ['Anthony', 43, 8, 1, 4], ['Omari', 53, 10, 1, 5], ['Josiah', 35, 7, 5, 8], ['Akil', 33, 5, 2, 7],
        ['Kevon', 13, 6, 4, 3], ['Tariq', 51, 7, 1, 6], ['Vishal', 29, 7, 5, 4], ['Ben', 33, 10, 6, 4],
        ['Kiran', 51, 9, 3, 7], ['Ian', 28, 6, 4, 7], ['Sean', 31, 6, 3, 6], ['Liam', 30, 5, 2, 6],
        ['Malik', 26, 5, 2, 5], ['Jack', 28, 4, 2, 6], ['Xavier', 47, 10, 4, 5], ['Damian', 22, 4, 2, 7],
        ['Aaron', 39, 9, 5, 6],
      ],
      render([name, h, up, down, times]) {
        const net = up - down;
        const ans = net * times;
        return {
          promptHtml: `<p class="q-text">${name} tried to climb ${h} m up a coconut tree. For every ${up} m he climbed, he fell back ${down} m. How far up the tree would he have reached after falling ${times} times?</p>`,
          diagramHtml: '',
          answer: ans,
          solutionHtml: `<b>Answer: ${ans} m</b> — Net height gained per climb-and-fall = ${up} &minus; ${down} = ${net} m. After falling ${times} times: ${times} &times; ${net} = <b>${ans} m</b>.`,
        };
      },
    },
    {
      id: 'q24', number: 24, section: 2, marks: 2, answerType: 'mixed_number', unit: 'm',
      syllabusObj: [57, 68],
      variants: [
        ['Dad', 4, 3, 5, 3, 1, 2], ['Mum', 5, 3, 4, 2, 1, 3], ['Uncle', 6, 2, 3, 4, 1, 4],
        ['Dad', 7, 4, 5, 5, 1, 2], ['Grandpa', 5, 5, 6, 3, 1, 4], ['Dad', 8, 3, 4, 6, 2, 5],
        ['Aunt', 6, 7, 8, 4, 1, 2], ['Dad', 9, 2, 3, 5, 1, 6], ['Mum', 5, 3, 5, 2, 1, 4],
        ['Uncle', 7, 5, 6, 4, 1, 3], ['Dad', 6, 4, 5, 2, 1, 2], ['Mum', 8, 7, 10, 5, 1, 4],
        ['Dad', 4, 5, 6, 2, 1, 2], ['Grandpa', 9, 3, 4, 6, 1, 5], ['Uncle', 5, 7, 8, 3, 1, 4],
        ['Dad', 7, 2, 3, 3, 1, 5],
        ['Mum', 12, 1, 8, 6, 1, 2], ['Dad', 9, 5, 6, 6, 1, 10],
        ['Mum', 8, 1, 2, 7, 1, 3], ['Kevon', 10, 7, 8, 5, 3, 4],
        ['Aunt', 9, 1, 2, 6, 1, 12], ['Nisha', 8, 2, 3, 2, 1, 2],
        ['Mum', 6, 2, 3, 2, 1, 4], ['Aunt', 11, 1, 10, 5, 1, 2],
        ['Mr Ali', 7, 1, 2, 2, 1, 3], ['Grandma', 8, 1, 3, 4, 1, 6],
        ['Nisha', 7, 1, 4, 5, 3, 5], ['Nisha', 8, 5, 6, 4, 1, 3],
        ['Kevon', 8, 1, 6, 7, 1, 8], ['Mr Ali', 11, 1, 4, 5, 1, 10],
        ['Grandma', 7, 1, 2, 5, 1, 4], ['Mum', 5, 1, 2, 2, 4, 5],
        ['Mrs Singh', 6, 5, 8, 4, 3, 4], ['Nisha', 12, 1, 4, 7, 1, 5],
        ['Mrs Singh', 9, 5, 6, 3, 1, 10], ['Mrs Singh', 8, 1, 10, 4, 3, 5],
        ['Grandpa', 5, 1, 2, 3, 1, 6], ['Kevon', 7, 2, 3, 3, 2, 5],
        ['Mrs Singh', 8, 2, 3, 3, 1, 2], ['Uncle', 9, 4, 5, 6, 2, 3],
        ['Dad', 8, 1, 2, 2, 1, 3], ['Grandpa', 10, 1, 4, 7, 3, 10],
        ['Dad', 5, 7, 8, 4, 2, 3], ['Kevon', 8, 1, 5, 2, 1, 3],
        ['Dad', 10, 1, 8, 7, 1, 3], ['Mum', 10, 2, 3, 4, 4, 5],
        ['Mr Ali', 10, 1, 8, 4, 3, 4], ['Aunt', 9, 1, 2, 6, 5, 6],
        ['Grandma', 8, 2, 3, 3, 4, 5], ['Grandpa', 11, 5, 6, 7, 1, 2],
        ['Kevon', 8, 2, 3, 2, 3, 4], ['Uncle', 8, 1, 4, 6, 3, 5],
        ['Mum', 7, 1, 5, 3, 2, 3], ['Kevon', 7, 1, 2, 2, 2, 3],
        ['Aunt', 10, 1, 2, 6, 5, 6], ['Aunt', 12, 3, 4, 6, 1, 2],
        ['Aunt', 8, 1, 2, 7, 1, 4], ['Uncle', 11, 9, 10, 7, 4, 5],
        ['Uncle', 8, 1, 3, 6, 3, 8], ['Aunt', 11, 1, 2, 7, 1, 5],
        ['Uncle', 12, 1, 4, 7, 2, 3],
      ],
      render([who, w1, n1, d1, w2, n2, d2], S) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const num = (w1 * d1 + n1) * d2 - (w2 * d2 + n2) * d1;
        const den = d1 * d2;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const rw = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${rw}` : `${rw} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">${who} had a piece of rope that was ${S.mixed(w1, n1, d1)} m long. ${who} cut ${S.mixed(w2, n2, d2)} m of it to make a swing. What is the length of the remaining piece of rope?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str} m</b> — ${w1} ${n1}/${d1} &minus; ${w2} ${n2}/${d2} = <b>${str} m</b>.`,
        };
      },
    },
    {
      id: 'q25', number: 25, section: 2, marks: 3, answerType: 'number', unit: 'weeks',
      syllabusObj: [85, 86],
      variants: [
        ['Mr Singh', 0.24, 6], ['Mrs Khan', 0.15, 4.5], ['Mr Ram', 0.36, 7.2], ['Ms Ali', 0.32, 8],
        ['Mr Joseph', 0.25, 5.5], ['Mrs Persad', 0.18, 5.4], ['Mr Thomas', 0.28, 7], ['Ms Charles', 0.16, 4.8],
        ['Mr Maharaj', 0.22, 6.6], ['Mrs Baptiste', 0.35, 7], ['Mr Gomez', 0.12, 4.2], ['Ms James', 0.24, 8.4],
        ['Mr Lewis', 0.30, 7.5], ['Mrs Paul', 0.14, 4.2], ['Mr Peters', 0.45, 9], ['Ms Francis', 0.15, 6],
        ['Mr James', 0.5, 13], ['Mrs Grant', 0.18, 7.2], ['Ms George', 0.25, 10], ['Mr Noel', 0.2, 6.2],
        ['Mrs Thomas', 0.3, 12], ['Mrs Maharaj', 0.35, 9.1], ['Mrs Ali', 0.35, 14], ['Mrs Hosein', 0.4, 10.4],
        ['Mr Jones', 0.3, 6.6], ['Mr Williams', 0.15, 3.6], ['Mr Adams', 0.2, 3.8], ['Mr Singh', 0.35, 4.2],
        ['Ms Bernard', 0.4, 7.2], ['Mr Francis', 0.35, 7.7], ['Ms George', 0.45, 13.5], ['Mrs Edwards', 0.3, 12.3],
        ['Ms Harry', 0.4, 11.6], ['Mrs Charles', 0.2, 6.6], ['Mrs Persad', 0.5, 11.5], ['Ms Nelson', 0.22, 7.7],
        ['Ms George', 0.35, 11.2], ['Mrs Ramcharan', 0.25, 9], ['Mr Baptiste', 0.15, 5.4], ['Mrs Edwards', 0.14, 3.5],
        ['Ms Davis', 0.2, 5.4], ['Mrs Thomas', 0.36, 10.8], ['Mrs Maharaj', 0.4, 9.6], ['Mr Gomez', 0.4, 13.6],
        ['Mrs Seepersad', 0.5, 15], ['Mr Jones', 0.15, 5.1], ['Ms Nelson', 0.24, 4.8], ['Mr Singh', 0.35, 6.3],
        ['Ms Smith', 0.2, 8.2], ['Ms Richards', 0.25, 9.5], ['Mr James', 0.16, 6.4], ['Mrs Ramcharan', 0.3, 6],
        ['Mr Noel', 0.3, 7.2], ['Mr Paul', 0.14, 6.3], ['Mrs Thomas', 0.3, 9.6], ['Mr Young', 0.3, 4.8],
        ['Mr Gomez', 0.35, 9.8], ['Mr Mohammed', 0.3, 6.3], ['Ms Smith', 0.42, 10.5], ['Mr James', 0.25, 8],
        ['Mrs Grant', 0.3, 10.2],
      ],
      render([name, rate, target]) {
        const wks = Math.round(target / rate);
        return {
          promptHtml: `<p class="q-text">${name} planted a tree. Each week, the tree grew by ${rate.toFixed(2)} m. How many weeks did the tree take to grow to ${target} m?</p>`,
          diagramHtml: '',
          answer: wks,
          solutionHtml: `<b>Answer: ${wks} weeks</b> — ${target} &divide; ${rate.toFixed(2)} = ${Math.round(target * 100)} &divide; ${Math.round(rate * 100)} = <b>${wks} weeks</b>.`,
        };
      },
    },
    {
      id: 'q26', number: 26, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'oranges', label: '(a)(i) Oranges' },
        { key: 'guavas', label: '(a)(ii) Guavas' },
        { key: 'pct', label: '(b) % Apples', unit: '%' },
      ],
      syllabusObj: [19, 90],
      variants: [
        ['Jasmine', 32, 6, 2], ['Asha', 40, 8, 2], ['Nisha', 25, 5, 2], ['Tanya', 50, 10, 2],
        ['Priya', 20, 4, 2], ['Sasha', 40, 10, 2], ['Maya', 50, 12, 2], ['Zara', 25, 6, 2],
        ['Keisha', 40, 6, 3], ['Amara', 50, 8, 3], ['Rhea', 20, 5, 2], ['Lina', 32, 8, 2],
        ['Nadia', 40, 5, 3], ['Hannah', 25, 4, 3], ['Elena', 50, 15, 2], ['Carla', 20, 6, 2],
        ['Amina', 50, 5, 3], ['Chloe', 20, 3, 3], ['Victoria', 40, 6, 2], ['Arianna', 80, 10, 2],
        ['Madison', 25, 3, 3], ['Jasmine', 60, 9, 3], ['Mina', 50, 13, 2], ['Faith', 20, 3, 2],
        ['Gina', 100, 20, 2], ['Alyssa', 100, 14, 2], ['Olivia', 80, 4, 3], ['Daniella', 100, 20, 3],
        ['Sade', 25, 7, 2], ['Dina', 100, 26, 2], ['Shania', 20, 4, 3], ['Kayla', 100, 11, 3],
        ['Gabrielle', 100, 6, 3], ['Anika', 100, 8, 3], ['Rhea', 100, 19, 2], ['Maya', 100, 28, 2],
        ['Elena', 80, 22, 2], ['Lina', 50, 7, 2], ['Zara', 40, 3, 3], ['Emily', 100, 18, 3],
        ['Camille', 80, 24, 2], ['Farah', 40, 12, 2], ['Aaliyah', 80, 8, 3], ['Rani', 40, 4, 3],
        ['Paula', 32, 4, 3], ['Susan', 40, 11, 2], ['Sita', 60, 9, 2], ['Eva', 80, 12, 3],
        ['Zoe', 60, 3, 3], ['Amy', 50, 10, 3], ['Brianna', 100, 32, 2], ['Sarah', 50, 11, 3],
        ['Nisha', 100, 3, 3], ['Amina', 50, 6, 3], ['Nia', 100, 13, 2], ['Jada', 60, 6, 3],
        ['Ava', 100, 29, 2], ['Faith', 25, 5, 3], ['Isabella', 40, 7, 3], ['Jordana', 80, 18, 2],
        ['Dina', 100, 25, 2],
      ],
      render([name, tot, apples, mult]) {
        const oranges = apples * mult;
        const guavas = tot - apples - oranges;
        const pct = (apples / tot) * 100;
        const pctStr = Number.isInteger(pct) ? String(pct) : String(Number(pct.toFixed(2)));
        const multW = mult === 2 ? 'twice' : 'three times';
        return {
          promptHtml: `<p class="q-text">${name} went to the market and purchased ${tot} fruits consisting of ${apples} apples, some oranges and some guavas. She purchased ${multW} as many oranges as apples.</p>
            <p class="q-text">She recorded her purchases as shown in the table below.</p>
            <p class="q-text">(a) Complete the table. <i>(2 marks)</i></p>
            <table class="exam-table" style="width:62%;">
              <tr><th>Fruit</th><th>Number Purchased</th></tr>
              <tr><td>Apples</td><td>${apples}</td></tr>
              <tr><td>(i) Oranges</td><td>&nbsp;</td></tr>
              <tr><td>(ii) Guavas</td><td>&nbsp;</td></tr>
              <tr><td><b>Total</b></td><td><b>${tot}</b></td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(b) What percentage of the fruits purchased was apples? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { oranges, guavas, pct: { str: pctStr, dec: pct } },
          solutionHtml: `<b>Answer: (a)(i) ${oranges}, (a)(ii) ${guavas}, (b) ${pctStr}%</b> — Oranges = ${mult} &times; ${apples} = ${oranges}; Guavas = ${tot} &minus; (${apples} + ${oranges}) = ${guavas}. Percentage apples = (${apples}/${tot}) &times; 100% = <b>${pctStr}%</b>.`,
        };
      },
    },
    {
      id: 'q27', number: 27, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Smallest 4-digit' },
        { key: 'b', label: '(b) Largest 4-digit EVEN' },
      ],
      syllabusObj: [6, 11],
      variants: [
        [3, 9, 8, 7], [5, 2, 9, 7], [4, 7, 1, 9], [6, 3, 8, 5],
        [2, 8, 5, 9], [7, 4, 3, 6], [9, 1, 6, 5], [8, 2, 7, 3],
        [4, 9, 2, 7], [5, 8, 1, 6], [3, 6, 9, 4], [7, 2, 5, 8],
        [1, 8, 9, 4], [6, 5, 2, 9], [3, 4, 7, 8], [9, 6, 1, 2],
        [1, 3, 6, 7], [1, 4, 2, 5], [7, 9, 5, 4], [2, 7, 5, 4], [6, 2, 4, 3], [1, 4, 3, 8],
        [6, 8, 7, 1], [2, 6, 1, 7], [5, 3, 4, 1], [5, 2, 1, 6], [2, 8, 1, 5], [5, 3, 4, 2],
        [9, 8, 6, 2], [2, 8, 1, 4], [1, 8, 9, 6], [7, 8, 9, 6], [4, 2, 9, 3], [4, 1, 8, 6],
        [4, 5, 8, 1], [4, 9, 5, 6], [1, 6, 3, 9], [2, 3, 9, 5], [2, 6, 3, 1], [7, 5, 6, 2],
        [4, 1, 6, 3], [2, 6, 1, 4], [4, 1, 7, 8], [4, 1, 3, 7], [3, 8, 6, 1], [2, 9, 4, 6],
        [8, 3, 6, 7], [9, 3, 7, 2], [4, 2, 3, 8], [3, 7, 2, 6], [8, 1, 7, 2], [2, 5, 9, 1],
        [6, 4, 5, 2], [1, 5, 9, 4], [4, 7, 5, 1], [8, 7, 9, 1], [1, 2, 4, 9], [1, 7, 3, 2],
        [2, 3, 6, 5], [9, 8, 5, 7], [3, 7, 9, 6],
      ],
      render(digits) {
        const asc = [...digits].sort((a, b) => a - b);
        const smallest = Number(asc.join(''));
        const evens = asc.filter((d) => d % 2 === 0);
        const lastEven = evens[0]; // smallest even digit in ones place maximizes the leading digits
        const rest = [...digits];
        rest.splice(rest.indexOf(lastEven), 1);
        rest.sort((a, b) => b - a);
        const largestEven = Number([...rest, lastEven].join(''));
        const cards = digits.map((d) => `<span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:30px;border:1.3px solid #111;margin-right:16px;font-weight:700;font-size:15.5px;">${d}</span>`).join('');
        return {
          promptHtml: `<p class="q-text">Four digits are shown below.</p>
            <div style="margin:8px 0 10px 14px;">${cards}</div>
            <p class="q-text">Using EACH digit only ONCE, write the</p>
            <p class="q-text" style="margin-left:14px;">(a) SMALLEST four-digit number <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) LARGEST four-digit EVEN number. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: smallest, b: largestEven },
          solutionHtml: `<b>Answer: (a) ${smallest}, (b) ${largestEven}</b> — (a) Arrange ascending: <b>${smallest}</b>. (b) Place the smallest even digit (${lastEven}) in the ones place and arrange the remaining digits descending: <b>${largestEven}</b>.`,
        };
      },
    },
    {
      id: 'q28', number: 28, section: 2, marks: 3, answerType: 'mixed_number',
      syllabusObj: [64, 67],
      variants: [
        [9, 3, 3, 5], [10, 2, 1, 2], [12, 3, 1, 5], [14, 3, 1, 2],
        [15, 2, 1, 2], [12, 2, 2, 5], [18, 4, 1, 2], [15, 3, 3, 4],
        [21, 3, 1, 2], [16, 2, 2, 3], [20, 3, 1, 3], [14, 2, 4, 5],
        [18, 3, 3, 5], [25, 4, 1, 6], [11, 2, 3, 4], [24, 3, 3, 5],
        [12, 3, 1, 2], [33, 3, 1, 3], [31, 1, 1, 4], [37, 1, 1, 3],
        [11, 3, 1, 2], [20, 1, 2, 5], [18, 3, 1, 5], [34, 2, 1, 2],
        [29, 1, 1, 3], [24, 2, 1, 2], [13, 2, 1, 4], [40, 4, 2, 3],
        [30, 2, 5, 8], [19, 3, 1, 3], [19, 2, 1, 4], [20, 1, 1, 6],
        [34, 1, 2, 3], [22, 2, 1, 3], [32, 1, 2, 3], [30, 1, 3, 5],
        [10, 5, 5, 8], [40, 2, 2, 5], [9, 3, 1, 2], [18, 3, 1, 3],
        [33, 1, 1, 2], [33, 2, 2, 5], [17, 1, 1, 3], [36, 2, 1, 2],
        [27, 3, 1, 3], [16, 3, 1, 2], [40, 3, 1, 3], [29, 2, 2, 3],
        [14, 2, 2, 3], [9, 4, 1, 5], [40, 1, 3, 5], [6, 2, 2, 5],
        [14, 2, 1, 4], [35, 1, 1, 5], [21, 2, 1, 2], [38, 3, 1, 2],
        [37, 1, 3, 4], [40, 1, 2, 3], [17, 3, 1, 3], [29, 4, 1, 2],
        [17, 2, 1, 3],
      ],
      render([prod, w, n, d], S) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const imp = w * d + n;
        const num = prod * d, den = imp;
        const g = gcd(num, den);
        const rn = num / g, rd = den / g;
        const rw = Math.floor(rn / rd), rem = rn % rd;
        const str = rem === 0 ? `${rw}` : `${rw} ${rem}/${rd}`;
        return {
          promptHtml: `<p class="q-text">The product of two numbers is ${prod}. One of them is ${S.mixed(w, n, d)}. What is the other number?</p>`,
          diagramHtml: '',
          answer: { str, dec: rn / rd },
          solutionHtml: `<b>Answer: ${str}</b> — ${prod} &divide; ${w} ${n}/${d} = ${prod} &divide; ${imp}/${d} = ${prod} &times; ${d}/${imp} = ${rn}/${rd} = <b>${str}</b>.`,
        };
      },
    },
    {
      id: 'q29', number: 29, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [18, 88],
      variants: [
        ['Sam', 2, 65, 1, 1.25, 5], ['Ria', 3, 75, 1, 1.50, 5],
        ['Dev', 2, 85, 1, 1.75, 5], ['Mia', 4, 60, 1, 1.85, 5],
        ['Ben', 3, 95, 2, 1.40, 10], ['Ava', 2, 75, 2, 1.65, 10],
        ['Leo', 4, 80, 1, 2.15, 10], ['Zoe', 3, 85, 2, 1.55, 10],
        ['Max', 2, 90, 1, 1.45, 5], ['Tia', 5, 70, 1, 2.25, 10],
        ['Jay', 3, 65, 2, 1.35, 10], ['Kay', 2, 55, 1, 1.60, 5],
        ['Eli', 4, 75, 2, 1.80, 10], ['Fay', 3, 90, 1, 1.85, 10],
        ['Ian', 2, 80, 2, 1.45, 5], ['Pia', 4, 65, 1, 2.10, 10],
        ['Sara', 3, 50, 1, 1.85, 5], ['Tanya', 2, 80, 2, 2.35, 10],
        ['Naomi', 2, 95, 2, 1.2, 10], ['David', 2, 75, 3, 2.35, 20],
        ['Abigail', 5, 70, 2, 3.65, 20], ['Tessa', 5, 85, 2, 3.4, 50],
        ['Ravi', 4, 45, 1, 2.15, 5], ['Vishal', 2, 70, 2, 3.75, 20],
        ['Fay', 3, 90, 4, 1.4, 50], ['Shane', 4, 75, 1, 2.45, 10],
        ['Emily', 2, 75, 1, 1.55, 10], ['Hannah', 2, 55, 1, 1.55, 10],
        ['Marcus', 6, 65, 4, 1.75, 20], ['Avinash', 6, 55, 1, 2.25, 10],
        ['Daniella', 5, 80, 4, 3.5, 50], ['Amina', 5, 60, 1, 1.6, 5],
        ['Brianna', 3, 65, 2, 1.15, 5], ['Sofia', 2, 45, 2, 1.25, 5],
        ['Ian', 3, 75, 1, 2.45, 10], ['Nathan', 2, 55, 2, 1.9, 10],
        ['Micah', 3, 50, 2, 3.25, 50], ['Leah', 4, 50, 3, 3.6, 20],
        ['Sarah', 3, 60, 1, 1.95, 10], ['Darius', 3, 75, 1, 1.65, 10],
        ['Priya', 4, 45, 2, 2.15, 10], ['Jonathan', 4, 45, 3, 2.05, 20],
        ['Zachary', 6, 50, 1, 1.5, 5], ['Gabriel', 6, 80, 1, 2.05, 10],
        ['Zara', 3, 55, 2, 1.65, 10], ['Chloe', 4, 85, 2, 2.25, 10],
        ['Sade', 4, 95, 1, 3, 20], ['Brandon', 6, 60, 2, 2.05, 10],
        ['Jordana', 6, 95, 1, 2.15, 10], ['Victoria', 5, 75, 4, 2.95, 20],
        ['Alana', 2, 90, 1, 1.1, 5], ['Jasmine', 6, 95, 4, 3.4, 20],
        ['Anjali', 2, 95, 2, 1.3, 10], ['Dinesh', 4, 55, 2, 1.3, 10],
        ['Rohan', 5, 90, 4, 2.55, 20], ['Krystal', 6, 75, 4, 2.85, 20],
        ['Aaron', 2, 60, 4, 2.75, 50], ['Trevor', 3, 75, 4, 2.75, 50],
        ['Zoe', 4, 65, 2, 1.4, 10], ['Neil', 2, 55, 1, 2.35, 10],
        ['Mark', 4, 50, 1, 1.6, 10],
      ],
      render([name, ns, sc, nd, dd, note]) {
        const sCost = Number(((ns * sc) / 100).toFixed(2));
        const dCost = Number((nd * dd).toFixed(2));
        const spent = Number((sCost + dCost).toFixed(2));
        const change = Number((note - spent).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought ${ns} snacks at ${sc}&cent; each and ${nd} drink${nd > 1 ? 's' : ''} ${nd > 1 ? 'at' : 'for'} $${dd.toFixed(2)}${nd > 1 ? ' each' : ''}. What is ${name}'s change from a $${note} note?</p>`,
          diagramHtml: '',
          answer: change,
          solutionHtml: `<b>Answer: $${change.toFixed(2)}</b> — Snacks: ${ns} &times; $${(sc / 100).toFixed(2)} = $${sCost.toFixed(2)}. Drink${nd > 1 ? 's' : ''}: $${dCost.toFixed(2)}. Total = $${spent.toFixed(2)}. Change = $${note}.00 &minus; $${spent.toFixed(2)} = <b>$${change.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q30', number: 30, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'ticks', label: '(a) Small 0.2 kg marks past whole kg' },
        { key: 'grams', label: '(b) Weight in grams', unit: 'g' },
      ],
      syllabusObj: [164, 165],
      variants: [
        ['pumpkin', 2.6], ['watermelon', 3.4], ['pawpaw', 1.8], ['squash', 2.2],
        ['melon', 1.4], ['pumpkin', 3.2], ['cassava', 2.8], ['yam', 3.6],
        ['cabbage', 1.6], ['breadfruit', 2.4], ['pineapple', 1.2], ['pumpkin', 3.8],
        ['mango bag', 0.8], ['papaya', 0.6], ['coconut', 0.4], ['dasheen', 0.2],
        ['pumpkin', 3.6, 5], ['watermelon', 3.8, 8], ['pawpaw', 8.6, 10], ['squash', 2.6, 6],
        ['melon', 5.6, 6], ['cassava', 1.2, 5], ['yam', 9.8, 10], ['cabbage', 0.6, 5],
        ['breadfruit', 5.8, 8], ['pineapple', 1.4, 5], ['dasheen', 0.6, 6], ['papaya', 6.2, 10],
        ['coconut', 4.8, 8], ['plantains', 3.4, 6], ['christophene', 7.4, 10], ['sweet potato', 9.4, 10],
        ['bag of rice', 4.4, 5], ['bag of flour', 2.2, 5], ['sack of onions', 9.6, 10], ['bag of sugar', 3.2, 6],
        ['bunch of figs', 3.2, 5], ['bag of apples', 7.6, 8], ['bag of oranges', 3.4, 8], ['ham', 4.2, 8],
        ['turkey', 3.2, 8], ['watermelon', 7.8, 8], ['jackfruit', 2.4, 6], ['soursop', 1.4, 6],
        ['bag of potatoes', 3.6, 6], ['bag of carrots', 2.4, 5], ['eddoes', 6.6, 10], ['melongene', 7.4, 8],
        ['pumpkin', 4.6, 8], ['watermelon', 2.8, 5], ['pawpaw', 5.2, 10], ['squash', 0.8, 5],
        ['melon', 3.4, 5], ['cassava', 4.2, 5], ['yam', 2.6, 5], ['cabbage', 6.4, 10],
        ['breadfruit', 7.8, 10], ['pineapple', 6.2, 8], ['dasheen', 6.6, 8], ['papaya', 3.6, 8],
        ['coconut', 1.8, 5],
      ],
      render([item, kg, maxKg = 4]) {
        const whole = Math.floor(kg);
        const ticksPast = Math.round((kg - whole) * 5);
        const grams = Math.round(kg * 1000);
        const totalTicks = maxKg * 5;
        const drawScale = (cx, withItem, pointerKg) => {
          const r = 46, cy = 84;
          let tks = '';
          for (let i = 0; i < totalTicks; i++) {
            const ang = (i / totalTicks) * 2 * Math.PI - Math.PI / 2;
            const maj = i % 5 === 0;
            const r1 = maj ? r - 7 : r - 4;
            tks += `<line x1="${(cx + r1 * Math.cos(ang)).toFixed(1)}" y1="${(cy + r1 * Math.sin(ang)).toFixed(1)}" x2="${(cx + r * Math.cos(ang)).toFixed(1)}" y2="${(cy + r * Math.sin(ang)).toFixed(1)}" stroke="#111" stroke-width="${maj ? 1.4 : 0.9}"/>`;
            if (maj) {
              tks += `<text x="${(cx + (r - 14) * Math.cos(ang)).toFixed(1)}" y="${(cy + (r - 14) * Math.sin(ang) + 4).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="${maxKg >= 8 ? 10 : 11.5}" font-weight="700">${i / 5}</text>`;
            }
          }
          let ptr = '';
          if (pointerKg !== null) {
            const pAng = (pointerKg / maxKg) * 2 * Math.PI - Math.PI / 2;
            const col = pointerKg === 0 ? '#111' : '#dc2626';
            ptr = `<line x1="${cx}" y1="${cy}" x2="${(cx + 31 * Math.cos(pAng)).toFixed(1)}" y2="${(cy + 31 * Math.sin(pAng)).toFixed(1)}" stroke="${col}" stroke-width="2"/>`;
          }
          const topItem = withItem
            ? `<ellipse cx="${cx}" cy="24" rx="40" ry="13" fill="#e5e7eb" stroke="#111" stroke-width="1.3"/><text x="${cx}" y="28" text-anchor="middle" font-family="Times New Roman,serif" font-size="10.5" font-weight="700">${item}</text>`
            : '';
          return `<g>
            ${topItem}
            <line x1="${cx - 42}" y1="36" x2="${cx + 42}" y2="36" stroke="#111" stroke-width="1.4"/>
            <polygon points="${cx - 46},38 ${cx + 46},38 ${cx + 58},136 ${cx - 58},136" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.2"/>
            ${tks}${ptr}
            <circle cx="${cx}" cy="${cy}" r="2.6" fill="#111"/>
            <text x="${cx + 42}" y="131" text-anchor="middle" font-family="Times New Roman,serif" font-size="11" font-weight="700">Kg</text>
          </g>`;
        };
        const svg = `<svg viewBox="0 0 320 144" width="305" height="138" aria-label="Kitchen weighing scales">
          ${drawScale(80, false, 0)}
          ${drawScale(240, true, null)}
        </svg>`;
        const solSvg = `<svg viewBox="0 0 160 144" width="130" height="117">${drawScale(80, true, kg)}</svg>`;
        return {
          promptHtml: `<p class="q-text">A ${item} weighing ${kg.toFixed(1)} kilograms is placed on the scale below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Draw the new position of the pointer when the ${item} is placed on the scale. (Each small mark = 0.2 kg; enter how many small marks past <b>${whole} kg</b> the pointer should point.) <i>(1 mark)</i></p>
            <p class="q-text">(b) How many GRAMS does the ${item} weigh? <i>(1 mark)</i></p>`,
          answer: { ticks: ticksPast, grams },
          solutionHtml: `<b>Answer: (a) ${ticksPast} small mark${ticksPast === 1 ? '' : 's'} past ${whole} kg, (b) ${grams} g</b> — Since each subdivision is 0.2 kg, ${kg.toFixed(1)} kg is <b>${ticksPast}</b> small mark${ticksPast === 1 ? '' : 's'} past ${whole}. Also ${kg.toFixed(1)} &times; 1000 = <b>${grams} g</b>.<div style="margin-top:4px;">${solSvg}</div>`,
        };
      },
    },
    {
      id: 'q31', number: 31, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [25, 31],
      variants: [
        [4, 'four', 70, 540], [6, 'six', 65, 680], [4, 'four', 85, 620], [5, 'five', 60, 550],
        [6, 'six', 75, 790], [4, 'four', 95, 700], [5, 'five', 80, 685], [6, 'six', 55, 610],
        [4, 'four', 110, 820], [8, 'eight', 60, 840], [5, 'five', 90, 775], [6, 'six', 85, 860],
        [4, 'four', 75, 590], [5, 'five', 70, 640], [6, 'six', 90, 920], [4, 'four', 65, 480],
        [7, 'seven', 105, 1135], [7, 'seven', 120, 1420],
        [5, 'five', 115, 1170], [7, 'seven', 70, 925],
        [9, 'nine', 80, 950], [10, 'ten', 115, 1475],
        [9, 'nine', 45, 740], [8, 'eight', 130, 1620],
        [8, 'eight', 125, 1435], [3, 'three', 45, 665],
        [3, 'three', 90, 785], [3, 'three', 95, 520],
        [10, 'ten', 90, 1340], [10, 'ten', 125, 1740],
        [10, 'ten', 55, 1130], [4, 'four', 70, 725],
        [10, 'ten', 115, 1415], [4, 'four', 50, 385],
        [5, 'five', 75, 785], [4, 'four', 100, 685],
        [7, 'seven', 115, 1280], [9, 'nine', 120, 1680],
        [10, 'ten', 100, 1550], [7, 'seven', 70, 780],
        [6, 'six', 130, 975], [8, 'eight', 50, 865],
        [9, 'nine', 75, 910], [3, 'three', 95, 600],
        [5, 'five', 80, 600], [8, 'eight', 85, 970],
        [5, 'five', 70, 580], [8, 'eight', 60, 960],
        [6, 'six', 80, 930], [3, 'three', 50, 495],
        [3, 'three', 45, 640], [4, 'four', 85, 575],
        [7, 'seven', 50, 745], [6, 'six', 90, 1115],
        [5, 'five', 75, 575], [4, 'four', 115, 1070],
        [7, 'seven', 50, 875], [8, 'eight', 65, 865],
        [4, 'four', 60, 450], [5, 'five', 120, 795],
        [6, 'six', 50, 670],
      ],
      render([nC, nW, cCost, tot]) {
        const chairsTot = nC * cCost;
        const table = tot - chairsTot;
        return {
          promptHtml: `<p class="q-text">A table and ${nW} chairs together cost $${tot}. The cost of each chair is $${cCost}. Calculate the cost of the table.</p>`,
          diagramHtml: '',
          answer: table,
          solutionHtml: `<b>Answer: $${table}</b> — ${nC} chairs = ${nC} &times; $${cCost} = $${chairsTot}. Table = $${tot} &minus; $${chairsTot} = <b>$${table}</b>.`,
        };
      },
    },
    {
      id: 'q32', number: 32, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total pay', prefix: '$' },
        { key: 'b', label: '(b) Saturday hourly rate', prefix: '$' },
      ],
      syllabusObj: [25, 61],
      variants: [
        ['Tom', 8, 'eight', 5, 'five', 12, 1, 1, 2], ['Mark', 7, 'seven', 5, 'five', 14, 1, 1, 2],
        ['Lisa', 8, 'eight', 4, 'four', 16, 1, 1, 2], ['Raj', 6, 'six', 5, 'five', 18, 1, 1, 2],
        ['Nia', 8, 'eight', 5, 'five', 20, 1, 1, 4], ['Ken', 7, 'seven', 4, 'four', 12, 1, 1, 2],
        ['Amy', 6, 'six', 5, 'five', 16, 1, 1, 4], ['Sam', 8, 'eight', 5, 'five', 14, 1, 1, 2],
        ['Eva', 9, 'nine', 4, 'four', 12, 1, 1, 2], ['Dan', 8, 'eight', 5, 'five', 16, 1, 1, 2],
        ['Mia', 7, 'seven', 5, 'five', 20, 1, 1, 2], ['Leo', 6, 'six', 4, 'four', 24, 1, 1, 4],
        ['Ria', 8, 'eight', 5, 'five', 18, 1, 1, 2], ['Max', 5, 'five', 5, 'five', 20, 1, 3, 4],
        ['Zoe', 8, 'eight', 4, 'four', 24, 1, 1, 2], ['Ben', 7, 'seven', 5, 'five', 16, 1, 1, 4],
        ['Joshua', 5, 'five', 6, 'six', 30, 1, 2, 3],
        ['Micah', 5, 'five', 4, 'four', 20, 1, 2, 5],
        ['Joel', 5, 'five', 4, 'four', 30, 1, 2, 3],
        ['Andre', 8, 'eight', 5, 'five', 40, 1, 2, 5],
        ['Aiden', 6, 'six', 4, 'four', 22, 1, 1, 2],
        ['Emily', 9, 'nine', 4, 'four', 40, 1, 1, 4],
        ['Brent', 7, 'seven', 4, 'four', 21, 1, 1, 3],
        ['Devon', 7, 'seven', 5, 'five', 21, 1, 1, 3],
        ['Gabrielle', 8, 'eight', 4, 'four', 35, 1, 1, 5],
        ['Mia', 9, 'nine', 6, 'six', 28, 1, 3, 4],
        ['Victoria', 8, 'eight', 6, 'six', 16, 1, 1, 2],
        ['Lucas', 8, 'eight', 4, 'four', 15, 1, 1, 5],
        ['Sasha', 5, 'five', 6, 'six', 30, 1, 2, 5],
        ['Rani', 9, 'nine', 4, 'four', 33, 1, 2, 3],
        ['Christian', 9, 'nine', 5, 'five', 16, 1, 1, 4],
        ['Jonathan', 8, 'eight', 4, 'four', 18, 1, 1, 2],
        ['Dylan', 9, 'nine', 5, 'five', 24, 1, 2, 3],
        ['Jaden', 5, 'five', 5, 'five', 36, 1, 1, 4],
        ['Brianna', 5, 'five', 6, 'six', 27, 1, 1, 3],
        ['Matthew', 7, 'seven', 6, 'six', 21, 1, 1, 3],
        ['Nikhil', 9, 'nine', 5, 'five', 27, 1, 2, 3],
        ['Max', 8, 'eight', 5, 'five', 12, 1, 1, 3],
        ['Khloe', 9, 'nine', 5, 'five', 15, 1, 2, 5],
        ['Chloe', 5, 'five', 5, 'five', 30, 1, 1, 5],
        ['Tariq', 7, 'seven', 4, 'four', 20, 1, 2, 5],
        ['Hannah', 6, 'six', 5, 'five', 30, 1, 2, 5],
        ['Nora', 9, 'nine', 6, 'six', 25, 1, 2, 5],
        ['Lisa', 6, 'six', 4, 'four', 25, 1, 2, 5],
        ['Sade', 7, 'seven', 5, 'five', 15, 1, 1, 5],
        ['Anika', 9, 'nine', 5, 'five', 24, 1, 3, 4],
        ['Josiah', 5, 'five', 6, 'six', 35, 1, 2, 5],
        ['Gina', 9, 'nine', 6, 'six', 18, 1, 1, 3],
        ['Shania', 6, 'six', 4, 'four', 12, 1, 2, 3],
        ['Alana', 8, 'eight', 6, 'six', 20, 1, 1, 2],
        ['Faith', 8, 'eight', 5, 'five', 28, 1, 1, 4],
        ['Susan', 9, 'nine', 6, 'six', 20, 1, 1, 4],
        ['Jordana', 7, 'seven', 4, 'four', 15, 1, 1, 5],
        ['Tia', 9, 'nine', 4, 'four', 35, 1, 1, 5],
        ['Gavin', 9, 'nine', 5, 'five', 12, 1, 2, 3],
        ['Kael', 8, 'eight', 4, 'four', 22, 1, 1, 2],
        ['Akil', 6, 'six', 6, 'six', 30, 1, 2, 3],
        ['Maya', 6, 'six', 5, 'five', 16, 1, 1, 2],
        ['Tessa', 6, 'six', 5, 'five', 27, 1, 1, 3],
        ['Sarah', 6, 'six', 5, 'five', 28, 1, 3, 4],
        ['Isaiah', 9, 'nine', 5, 'five', 16, 1, 3, 4],
      ],
      render([name, hrs, hrsW, days, daysW, rate, mw, mn, md], S) {
        const pay = hrs * days * rate;
        const satRate = Number(((rate * (mw * md + mn)) / md).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} works for ${hrsW} hours each day and is paid $${rate} per hour.</p>
            <p class="q-text" style="margin-left:14px;">(a) If ${name} works for ${daysW} days, calculate the total amount paid. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) When ${name} works on Saturdays, ${name} is paid per hour at ${S.mixed(mw, mn, md)} times the week-day rate. How much is ${name} paid per hour on a Saturday? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: pay, b: satRate },
          solutionHtml: `<b>Answer: (a) $${pay}, (b) $${satRate}</b> — (a) ${hrs} &times; ${days} = ${hrs * days} hours; ${hrs * days} &times; $${rate} = <b>$${pay}</b>. (b) ${mw} ${mn}/${md} &times; $${rate} = <b>$${satRate}</b> per hour.`,
        };
      },
    },
    {
      id: 'q33', number: 33, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) VAT', prefix: '$' },
        { key: 'b', label: '(b) Total customer pays', prefix: '$' },
        { key: 'c', label: '(c) Percentage loss', unit: '%' },
      ],
      syllabusObj: [95, 97],
      variants: [
        ['television', 1200, 15, 'Larry', 980, true],
        ['laptop', 2000, 15, 'Kevon', 1600, false],
        ['refrigerator', 3000, 15, 'Sita', 2400, false],
        ['bicycle', 800, 15, 'Devon', 600, false],
        ['stove', 2400, 15, 'Rani', 1800, false],
        ['tablet', 1500, 12, 'Tariq', 1200, false],
        ['washing machine', 2500, 12, 'Maya', 2000, false],
        ['microwave', 600, 15, 'Joel', 450, false],
        ['stereo', 1000, 15, 'Nisha', 750, false],
        ['camera', 1600, 15, 'Liam', 1200, false],
        ['printer', 900, 15, 'Zara', 720, false],
        ['sofa', 4000, 12, 'Marcus', 3200, false],
        ['desk', 500, 15, 'Priya', 400, false],
        ['phone', 1800, 15, 'Andre', 1440, false],
        ['dryer', 2200, 15, 'Keisha', 1650, false],
        ['speaker', 400, 15, 'Caleb', 340, false],
        ['bicycle', 600, 20, 'Josiah', 360, false],
        ['projector', 2400, 10, 'Avinash', 2160, false],
        ['treadmill', 3000, 12, 'Paul', 1950, false],
        ['microwave', 1200, 20, 'Eric', 1080, false],
        ['guitar', 900, 10, 'Kieran', 675, false],
        ['freezer', 3200, 20, 'Xavier', 2240, false],
        ['freezer', 2000, 10, 'Kevon', 1700, false],
        ['freezer', 600, 10, 'Akil', 420, false],
        ['treadmill', 3200, 10, 'Carl', 2720, false],
        ['stove', 1000, 10, 'Arjun', 600, false],
        ['speaker', 1500, 12, 'Kael', 1050, false],
        ['bicycle', 1200, 10, 'Isaac', 900, false],
        ['blender', 2400, 12.5, 'Varun', 1560, false],
        ['freezer', 3600, 10, 'Dylan', 2340, false],
        ['treadmill', 4000, 12.5, 'Devon', 2600, false],
        ['washing machine', 1800, 12, 'Nikhil', 1440, false],
        ['fan', 1200, 20, 'Ethan', 840, false],
        ['fan', 3000, 20, 'Vishal', 2400, false],
        ['air conditioner', 3000, 20, 'Vikram', 2550, false],
        ['blender', 800, 15, 'Brandon', 480, false],
        ['air conditioner', 3000, 12, 'Brian', 2250, false],
        ['lawnmower', 5000, 12, 'Anthony', 4250, false],
        ['mattress', 1600, 10, 'Justin', 1440, false],
        ['dining set', 2000, 10, 'Suresh', 1800, false],
        ['fan', 3600, 10, 'Micah', 2160, false],
        ['mattress', 3600, 15, 'Daniel', 2700, false],
        ['stove', 2400, 10, 'Ryan', 2040, false],
        ['microwave', 1600, 12.5, 'Kiran', 1440, false],
        ['tablet', 1500, 12, 'Allan', 1350, false],
        ['freezer', 4000, 20, 'Jason', 3600, false],
        ['freezer', 800, 10, 'Jalen', 480, false],
        ['blender', 1200, 12.5, 'Tyler', 1080, false],
        ['blender', 2400, 10, 'Zachary', 1680, false],
        ['microwave', 1200, 10, 'Joel', 1020, false],
        ['dryer', 5000, 10, 'Colin', 4000, false],
        ['printer', 4000, 12, 'Gabriel', 3400, false],
        ['keyboard', 3200, 12, 'Jonathan', 2400, false],
        ['mattress', 3600, 15, 'Zane', 2340, false],
        ['microwave', 400, 12, 'Noah', 280, false],
        ['projector', 2400, 20, 'Darius', 1800, false],
        ['television', 5000, 15, 'Malik', 3750, false],
        ['desk', 800, 12, 'Andre', 640, false],
        ['guitar', 3200, 12.5, 'Jeremiah', 2240, false],
        ['sewing machine', 2000, 20, 'Sean', 1700, false],
        ['dining set', 4000, 10, 'Elijah', 3200, false],
      ],
      render([item, cp, vatPct, buyer, sp, isOrig]) {
        const vat = Math.round((cp * vatPct) / 100);
        const total = cp + vat;
        const loss = cp - sp;
        const pctLoss = (loss / cp) * 100;
        const cAns = isOrig
          ? ['18 1/3', '18.33', '18.333', '18 1/3%', '18.33%', '33 1/3', '33.33', '33 1/3%']
          : Math.round(pctLoss);
        const cNote = isOrig
          ? `<b>18 1/3%</b> (or 18.33%): Loss on cost price = $${cp} &minus; $${sp} = $${loss}; (${loss}/${cp}) &times; 100% = <b>18 1/3%</b>. <i>(Note: Some mark schemes using total paid $${total} &minus; $${sp} = $400 as a % of $1200 also accept 33 1/3%.)</i>`
          : `<b>${Math.round(pctLoss)}%</b> — Loss = $${cp} &minus; $${sp} = $${loss}; (${loss}/${cp}) &times; 100% = <b>${Math.round(pctLoss)}%</b>.`;
        return {
          promptHtml: `<p class="q-text">The cost price of a ${item} is $${cp}. VAT is calculated at ${vatPct}% of the cost price.</p>
            <p class="q-text" style="margin-left:14px;">(a) Calculate the amount of VAT. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) Calculate the TOTAL amount that a customer pays for the ${item}. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) ${buyer} bought one of the ${item}s but later sold it for $${sp}. Calculate his loss as a percentage of the cost price. <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: vat, b: total, c: cAns },
          solutionHtml: `<b>Answer: (a) $${vat}, (b) $${total}, (c) ${isOrig ? '18 1/3%' : Math.round(pctLoss) + '%'}</b> — (a) ${vatPct}% of $${cp} = <b>$${vat}</b>. (b) $${cp} + $${vat} = <b>$${total}</b>. (c) ${cNote}`,
        };
      },
    },
    {
      id: 'q34', number: 34, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Area of square', unit: 'cm²' },
        { key: 'b', label: '(b) Perimeter', unit: 'cm' },
        { key: 'c', label: '(c) Area of NEW shape', unit: 'cm²' },
      ],
      syllabusObj: [138, 150, 155],
      variants: [
        [11, 3], [9, 4], [12, 5], [8, 3], [10, 4], [14, 3], [7, 5], [13, 4],
        [15, 3], [6, 4], [11, 5], [12, 3], [9, 6], [10, 7], [8, 5], [16, 4],
        [20, 3], [17, 4], [22, 6], [19, 6], [22, 8], [13, 11],
        [21, 2], [17, 12], [20, 7], [7, 2], [7, 4], [24, 6],
        [15, 2], [8, 4], [6, 5], [10, 3], [23, 6], [22, 11],
        [7, 3], [19, 9], [15, 10], [7, 6], [24, 8], [20, 2],
        [5, 4], [14, 6], [8, 2], [23, 7], [15, 8], [16, 3],
        [6, 3], [16, 10], [16, 12], [8, 7], [12, 11], [18, 2],
        [9, 8], [10, 6], [25, 4], [5, 3], [25, 3], [25, 10],
        [16, 11], [19, 8], [15, 11],
      ],
      render([s, ext]) {
        const area = s * s, perim = 4 * s, newArea = (s + ext) * s;
        const svg = `<svg viewBox="0 0 210 124" width="196" height="116" aria-label="Extended square">
          <rect x="28" y="24" width="90" height="90" fill="#fff" stroke="#111" stroke-width="1.4"/>
          <polyline points="118,24 152,24 152,114 118,114" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="6,4"/>
          <text x="73" y="17" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${s}</text>
          <text x="135" y="17" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-weight="700">${ext}</text>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The side of a square is ${s} cm.</p>
            <p class="q-text" style="margin-left:14px;">(a) What is the area of the square? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) What is the perimeter of the same square? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Two sides of the square are extended by ${ext} cm as shown below. What is the area of the NEW shape? <i>(1 mark)</i></p>`,
          diagramHtml: svg,
          answer: { a: area, b: perim, c: newArea },
          solutionHtml: `<b>Answer: (a) ${area} cm&sup2;, (b) ${perim} cm, (c) ${newArea} cm&sup2;</b> — (a) ${s} &times; ${s} = ${area} cm&sup2;. (b) 4 &times; ${s} = ${perim} cm. (c) New rectangle is (${s} + ${ext}) &times; ${s} = ${s + ext} &times; ${s} = <b>${newArea} cm&sup2;</b>.`,
        };
      },
    },
    {
      id: 'q35', number: 35, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Ratio (Pam : Rita)' },
        { key: 'rita', label: '(b) Rita', prefix: '$' },
        { key: 'pam', label: '(b) Pam', prefix: '$' },
      ],
      syllabusObj: [98, 99],
      variants: [
        [12, 8, 8.25], [15, 10, 12.50], [12, 6, 9.60], [14, 7, 15.75],
        [15, 9, 16.00], [16, 12, 14.00], [10, 6, 12.80], [18, 12, 17.50],
        [12, 9, 10.50], [16, 8, 13.50], [20, 12, 16.80], [14, 10, 18.00],
        [18, 6, 15.20], [15, 6, 14.70], [16, 4, 11.25], [12, 4, 13.60],
        [27, 12, 18.85], [12, 10, 39.05], [15, 5, 13.2], [12, 10, 31.9],
        [27, 12, 59.15], [30, 25, 19.25], [30, 5, 17.15], [18, 6, 8.4],
        [15, 9, 31.2], [16, 10, 31.2], [28, 16, 30.25], [30, 6, 9.6],
        [12, 9, 32.55], [18, 8, 41.6], [28, 12, 27], [18, 10, 52.5],
        [18, 6, 21], [14, 6, 15], [21, 12, 17.05], [25, 5, 24.6],
        [18, 12, 18.25], [21, 15, 45.6], [24, 20, 44], [20, 5, 16.75],
        [16, 6, 26.95], [15, 6, 13.65], [28, 8, 36.9], [6, 4, 24],
        [16, 4, 25], [30, 25, 46.75], [18, 8, 13], [18, 15, 36.85],
        [12, 10, 17.6], [12, 4, 6.8], [30, 18, 31.6], [12, 4, 7.2],
        [9, 6, 16.25], [15, 6, 18.9], [18, 12, 12], [16, 6, 11],
        [21, 15, 18.6], [24, 6, 22], [12, 4, 8], [24, 9, 29.15],
        [30, 6, 6],
      ],
      render([pAge, rAge, total]) {
        const gcd = (x, y) => (y === 0 ? x : gcd(y, x % y));
        const g = gcd(pAge, rAge);
        const rp = pAge / g, rr = rAge / g;
        const unit = total / (rp + rr);
        const rita = Number((unit * rr).toFixed(2));
        const pam = Number((unit * rp).toFixed(2));
        return {
          promptHtml: `<p class="q-text">$${total.toFixed(2)} was shared between Pam and her sister Rita in proportion to their ages. Pam is ${pAge} years old and Rita is ${rAge} years old.</p>
            <p class="q-text" style="margin-left:14px;">(a) Express their ages as a ratio in its SIMPLEST form. <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) Calculate the amount of money EACH girl receives. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: {
            a: [`${rp}:${rr}`, new RegExp(`^${rp}\\s*(:|to)\\s*${rr}$`)],
            rita,
            pam,
          },
          solutionHtml: `<b>Answer: (a) ${rp} : ${rr}, (b) Rita $${rita.toFixed(2)}, Pam $${pam.toFixed(2)}</b> — (a) ${pAge}:${rAge} &divide; ${g} = <b>${rp}:${rr}</b>. (b) Total parts = ${rp} + ${rr} = ${rp + rr}; 1 part = $${total.toFixed(2)} &divide; ${rp + rr} = $${unit.toFixed(2)}. Rita = ${rr} &times; $${unit.toFixed(2)} = <b>$${rita.toFixed(2)}</b>; Pam = ${rp} &times; $${unit.toFixed(2)} = <b>$${pam.toFixed(2)}</b>.`,
        };
      },
    },
    {
      id: 'q36', number: 36, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Net description (self-check)' },
        { key: 'b', label: '(b) Missing number in table' },
      ],
      syllabusObj: [101, 102],
      variants: [
        ['Cube', 'Edges', 12, 8, 6],
        ['Cuboid', 'Edges', 12, 8, 6],
        ['Triangular Prism', 'Edges', 9, 6, 5],
        ['Square-based Pyramid', 'Edges', 8, 5, 5],
        ['Triangular-based Pyramid', 'Edges', 6, 4, 4],
        ['Cube', 'Vertices', 12, 8, 6],
        ['Triangular Prism', 'Vertices', 9, 6, 5],
        ['Square-based Pyramid', 'Vertices', 8, 5, 5],
        ['Cube', 'Faces', 12, 8, 6],
        ['Triangular Prism', 'Faces', 9, 6, 5],
        ['Square-based Pyramid', 'Faces', 8, 5, 5],
        ['Triangular-based Pyramid', 'Vertices', 6, 4, 4],
        ['Triangular-based Pyramid', 'Faces', 6, 4, 4],
        ['Pentagonal Prism', 'Edges', 15, 10, 7],
        ['Pentagonal Pyramid', 'Edges', 10, 6, 6],
        ['Hexagonal Prism', 'Edges', 18, 12, 8],
        ['Cuboid', 'Vertices', 12, 8, 6], ['Cuboid', 'Faces', 12, 8, 6],
        ['Pentagonal Prism', 'Vertices', 15, 10, 7], ['Pentagonal Prism', 'Faces', 15, 10, 7],
        ['Pentagonal Pyramid', 'Vertices', 10, 6, 6], ['Pentagonal Pyramid', 'Faces', 10, 6, 6],
        ['Hexagonal Prism', 'Vertices', 18, 12, 8], ['Hexagonal Prism', 'Faces', 18, 12, 8],
        ['Hexagonal Pyramid', 'Edges', 12, 7, 7], ['Hexagonal Pyramid', 'Vertices', 12, 7, 7],
        ['Hexagonal Pyramid', 'Faces', 12, 7, 7], ['Octagonal Prism', 'Edges', 24, 16, 10],
        ['Octagonal Prism', 'Vertices', 24, 16, 10], ['Octagonal Prism', 'Faces', 24, 16, 10],
        ['Octagonal Pyramid', 'Edges', 16, 9, 9], ['Octagonal Pyramid', 'Vertices', 16, 9, 9],
        ['Octagonal Pyramid', 'Faces', 16, 9, 9], ['Hexagonal Pyramid', 'Extra', 12, 7, 7, 'Edges + Vertices', 19],
        ['Pentagonal Prism', 'Extra', 15, 10, 7, 'Faces of 3 Solids', 21], ['Triangular-based Pyramid', 'Extra', 6, 4, 4, 'Edges of 2 Solids', 12],
        ['Triangular Prism', 'Extra', 9, 6, 5, 'Rectangular Faces', 3], ['Octagonal Prism', 'Extra', 24, 16, 10, 'Faces of 2 Solids', 20],
        ['Cuboid', 'Extra', 12, 8, 6, 'Edges of 2 Solids', 24], ['Hexagonal Pyramid', 'Extra', 12, 7, 7, 'Edges of 2 Solids', 24],
        ['Octagonal Pyramid', 'Extra', 16, 9, 9, 'Edges of 2 Solids', 32], ['Hexagonal Prism', 'Extra', 18, 12, 8, 'Vertices of 2 Solids', 24],
        ['Cube', 'Extra', 12, 8, 6, 'Edges + Vertices', 20], ['Triangular-based Pyramid', 'Extra', 6, 4, 4, 'Edges + Vertices', 10],
        ['Octagonal Prism', 'Extra', 24, 16, 10, 'Edges of 2 Solids', 48], ['Cube', 'Extra', 12, 8, 6, 'Faces of 2 Solids', 12],
        ['Triangular-based Pyramid', 'Extra', 6, 4, 4, 'Faces of 2 Solids', 8], ['Pentagonal Prism', 'Extra', 15, 10, 7, 'Faces of 2 Solids', 14],
        ['Octagonal Pyramid', 'Extra', 16, 9, 9, 'Edges + Vertices', 25], ['Hexagonal Prism', 'Extra', 18, 12, 8, 'Edges + Vertices', 30],
        ['Cuboid', 'Extra', 12, 8, 6, 'Edges + Vertices', 20], ['Octagonal Pyramid', 'Extra', 16, 9, 9, 'Faces of 2 Solids', 18],
        ['Octagonal Pyramid', 'Extra', 16, 9, 9, 'Triangular Faces', 8], ['Square-based Pyramid', 'Extra', 8, 5, 5, 'Edges + Vertices', 13],
        ['Pentagonal Prism', 'Extra', 15, 10, 7, 'Vertices of 2 Solids', 20], ['Hexagonal Prism', 'Extra', 18, 12, 8, 'Rectangular Faces', 6],
        ['Cuboid', 'Extra', 12, 8, 6, 'Faces of 3 Solids', 18], ['Hexagonal Pyramid', 'Extra', 12, 7, 7, 'Vertices of 2 Solids', 14],
        ['Octagonal Pyramid', 'Extra', 16, 9, 9, 'Vertices of 2 Solids', 18], ['Octagonal Prism', 'Extra', 24, 16, 10, 'Faces of 3 Solids', 30],
        ['Pentagonal Prism', 'Extra', 15, 10, 7, 'Edges of 2 Solids', 30],
      ],
      render([shape, blankCol, E, V, F, extraCol, extraVal]) {
        const hasExtra = Boolean(extraCol);
        const ans = hasExtra ? extraVal : blankCol === 'Edges' ? E : blankCol === 'Vertices' ? V : F;
        const netHint = shape === 'Cube'
          ? `<svg viewBox="0 0 180 120" width="140" height="94" style="margin-top:4px;">
               <rect x="44" y="10" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="12" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="44" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="76" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="108" y="42" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
               <rect x="44" y="74" width="32" height="32" fill="#f8fafc" stroke="#111" stroke-width="1.3"/>
             </svg>`
          : shape.includes('Pyramid')
          ? `A central base polygon surrounded by triangular faces meeting at each base edge (${F} faces total).`
          : `A strip of rectangular lateral faces flanked by two congruent end-base faces (${F} faces total).`;
        const tblHead = hasExtra
          ? `<tr><th>Shape</th><th>Edges</th><th>Vertices</th><th>Faces</th><th>${extraCol}</th></tr>`
          : `<tr><th>Shape</th><th>Edges</th><th>Vertices</th><th>Faces</th></tr>`;
        const tblRow = hasExtra
          ? `<tr><td>${shape}</td><td>${E}</td><td>${V}</td><td>${F}</td><td>____</td></tr>`
          : `<tr>
                <td>${shape}</td>
                <td>${blankCol === 'Edges' ? '____' : E}</td>
                <td>${blankCol === 'Vertices' ? '____' : V}</td>
                <td>${blankCol === 'Faces' ? '____' : F}</td>
              </tr>`;
        const ansLabel = hasExtra ? extraCol : blankCol;
        return {
          promptHtml: `<p class="q-text">(a) Draw (or describe) a net of a <b>${shape.toLowerCase()}</b> in the space provided. <i>(1 mark — self-check)</i></p>
            <div style="border:1px dashed #94a3b8;height:52px;margin:6px 0 12px;border-radius:4px;display:flex;align-items:center;justify-content:center;color:#64748b;font-size:12.5px;">Sketch / describe net of a ${shape.toLowerCase()} (then verify in Solutions)</div>
            <p class="q-text">(b) Complete the table below. <i>(1 mark)</i></p>
            <table class="exam-table" style="width:${hasExtra ? '88%' : '76%'};">
              ${tblHead}
              ${tblRow}
            </table>`,
          diagramHtml: '',
          answer: { a: null, b: ans },
          solutionHtml: `<b>Answer: (a) Net of ${shape}</b> (e.g., ${netHint})<br><b>(b) ${ansLabel} = ${ans}</b> — A ${shape} has ${E} edges, ${V} vertices, and ${F} faces${hasExtra ? `, giving <b>${extraCol} = ${ans}</b>` : ''}.`,
        };
      },
    },
    {
      id: 'q37', number: 37, section: 2, marks: 2, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Angle type' },
        { key: 'b', label: '(b) Angle y measures', unit: 'degrees' },
      ],
      syllabusObj: [126, 128, 170],
      variants: [
        [11, 7], [12, 3], [12, 2], [12, 5], [10, 7], [11, 4], [9, 6], [12, 8],
        [1, 5], [2, 11], [10, 2], [8, 3], [12, 1], [3, 8], [11, 2], [9, 4],
        [3, 6], [5, 6], [9, 5], [2, 7], [5, 7], [2, 5],
        [12, 10], [1, 4], [10, 1], [9, 12], [9, 1], [8, 6],
        [4, 7], [3, 4], [8, 9], [4, 1], [6, 11], [2, 6],
        [8, 7], [5, 9], [11, 12], [3, 7], [11, 9], [5, 3],
        [9, 7], [10, 6], [9, 10], [7, 11], [8, 1], [4, 3],
        [9, 11], [10, 11], [12, 7], [1, 3], [8, 12], [2, 3],
        [8, 11], [10, 3], [1, 6], [6, 9], [4, 9], [1, 9],
        [3, 11], [7, 8], [8, 10],
      ],
      render([h1, h2]) {
        const steps = ((h2 - h1) % 12 + 12) % 12 || 12;
        const deg = steps * 30;
        const type = deg === 90 ? 'Right angled' : deg < 90 ? 'acute' : deg < 180 ? 'obtuse' : 'reflex';
        const acceptedType = deg === 90
          ? ['right angled', 'right-angled', 'right', 'right angle']
          : [type];
        const cx = 92, cy = 92, r = 74;
        let items = '';
        for (let h = 1; h <= 12; h++) {
          const a = (h * 30 - 90) * Math.PI / 180;
          items += `<line x1="${(cx + (r - 6) * Math.cos(a)).toFixed(1)}" y1="${(cy + (r - 6) * Math.sin(a)).toFixed(1)}" x2="${(cx + r * Math.cos(a)).toFixed(1)}" y2="${(cy + r * Math.sin(a)).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
          items += `<text x="${(cx + (r - 17) * Math.cos(a)).toFixed(1)}" y="${(cy + (r - 17) * Math.sin(a) + 5).toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-weight="700">${h}</text>`;
        }
        const a1 = (h1 * 30 - 90) * Math.PI / 180;
        const a2 = (h2 * 30 - 90) * Math.PI / 180;
        const ar = 20;
        const ax1 = cx + ar * Math.cos(a1), ay1 = cy + ar * Math.sin(a1);
        const ax2 = cx + ar * Math.cos(a2), ay2 = cy + ar * Math.sin(a2);
        const large = deg > 180 ? 1 : 0;
        const midAng = a1 + ((deg / 2) * Math.PI) / 180;
        const lx = cx + (ar + 11) * Math.cos(midAng), ly = cy + (ar + 11) * Math.sin(midAng) + 4;
        const svg = `<svg viewBox="0 0 184 184" width="168" height="168" aria-label="Clock angle y">
          <defs><marker id="ck37" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1.5L9 5L0 8.5z" fill="#111"/></marker></defs>
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="#fff" stroke="#111" stroke-width="1.5"/>
          ${items}
          <path d="M${ax1.toFixed(1)} ${ay1.toFixed(1)} A${ar} ${ar} 0 ${large} 1 ${ax2.toFixed(1)} ${ay2.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">y</text>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 50 * Math.cos(a1)).toFixed(1)}" y2="${(cy + 50 * Math.sin(a1)).toFixed(1)}" stroke="#111" stroke-width="1.9" marker-end="url(#ck37)"/>
          <line x1="${cx}" y1="${cy}" x2="${(cx + 36 * Math.cos(a2)).toFixed(1)}" y2="${(cy + 36 * Math.sin(a2)).toFixed(1)}" stroke="#111" stroke-width="2.2" marker-end="url(#ck37)"/>
          <circle cx="${cx}" cy="${cy}" r="3.6" fill="#111"/>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The angle formed between the hands of the clock shown below is marked with &lsquo;<i>y</i>&rsquo;.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Choose the term listed below that BEST describes angle <i>y</i>: <b>Right angled; &nbsp; acute; &nbsp; obtuse; &nbsp; reflex</b> <i>(1 mark)</i></p>
            <p class="q-text">(b) Complete the following statement: Angle <i>y</i> measures _______ degrees. <i>(1 mark)</i></p>`,
          answer: { a: acceptedType, b: deg },
          solutionHtml: `<b>Answer: (a) ${type}, (b) ${deg} degrees</b> — From ${h1} clockwise to ${h2} is ${steps} hour-spaces &times; 30&deg; = <b>${deg}&deg;</b>, which is a${type === 'acute' || type === 'obtuse' ? 'n' : ''} <b>${type}</b> angle.`,
        };
      },
    },
    {
      id: 'q38', number: 38, section: 2, marks: 3, answerType: 'symmetry_grid',
      syllabusObj: [123],
      variants: [
        [[6,1],[8,3],[9,6],[7,6],[7,8],[6,8]],
        [[6,1],[9,3],[8,6],[10,6],[7,9],[6,9]],
        [[6,1],[8,2],[10,5],[8,5],[8,8],[6,8]],
        [[6,2],[9,2],[7,5],[10,7],[8,9],[6,9]],
        [[6,1],[10,4],[8,4],[10,7],[7,7],[7,9],[6,9]],
        [[6,1],[8,4],[10,4],[8,7],[9,9],[6,9]],
        [[6,2],[8,2],[10,4],[9,7],[7,7],[6,9]],
        [[6,1],[9,2],[9,5],[7,6],[9,8],[6,8]],
        [[6,1],[7,3],[10,5],[8,7],[8,9],[6,9]],
        [[6,2],[10,2],[8,4],[10,6],[7,8],[6,8]],
        [[6,1],[9,4],[7,4],[9,7],[7,9],[6,9]],
        [[6,2],[8,3],[10,6],[8,6],[7,9],[6,9]],
        [[6,1],[8,1],[10,4],[8,6],[9,8],[6,8]],
        [[6,1],[10,3],[8,5],[10,8],[7,8],[6,9]],
        [[6,2],[9,3],[8,5],[10,7],[7,7],[6,9]],
        [[6,1],[8,3],[10,3],[9,6],[7,8],[6,8]],
        [[6, 2], [8, 2], [9, 4], [7, 6], [8, 7], [6, 8]],
        [[6, 2], [7, 4], [7, 5], [8, 6], [9, 8], [6, 8]],
        [[6, 2], [8, 3], [10, 6], [7, 6], [8, 7], [6, 7]],
        [[6, 1], [7, 3], [10, 5], [8, 6], [10, 8], [6, 9]],
        [[6, 1], [10, 3], [7, 6], [7, 7], [9, 8], [6, 9]],
        [[6, 1], [7, 3], [9, 4], [7, 6], [9, 7], [6, 8]],
        [[6, 1], [9, 2], [11, 4], [7, 5], [9, 7], [6, 7]],
        [[6, 2], [7, 4], [11, 5], [9, 6], [10, 7], [6, 8]],
        [[6, 2], [10, 2], [8, 3], [9, 5], [8, 7], [6, 7]],
        [[6, 2], [8, 2], [11, 5], [8, 7], [8, 8], [6, 9]],
        [[6, 2], [9, 4], [8, 5], [9, 6], [7, 8], [6, 8]],
        [[6, 2], [8, 4], [9, 7], [7, 7], [10, 8], [6, 8]],
        [[6, 2], [7, 2], [9, 4], [8, 6], [8, 7], [6, 7]],
        [[6, 1], [7, 2], [8, 5], [7, 6], [8, 7], [6, 7]],
        [[6, 1], [9, 2], [7, 3], [10, 5], [8, 6], [6, 6]],
        [[6, 1], [10, 2], [8, 4], [10, 6], [7, 7], [6, 8]],
        [[6, 1], [9, 2], [7, 4], [8, 6], [8, 7], [6, 8]],
        [[6, 2], [8, 2], [10, 5], [9, 6], [8, 8], [6, 8]],
        [[6, 2], [9, 3], [8, 6], [10, 7], [7, 8], [6, 9]],
        [[6, 1], [10, 3], [7, 5], [8, 7], [7, 9], [6, 9]],
        [[6, 1], [8, 1], [7, 2], [10, 4], [7, 6], [6, 6]],
        [[6, 2], [7, 2], [8, 5], [8, 6], [7, 7], [6, 7]],
        [[6, 1], [10, 3], [11, 6], [9, 7], [10, 9], [6, 9]],
        [[6, 2], [7, 2], [9, 5], [7, 5], [8, 6], [6, 7]],
        [[6, 2], [9, 4], [11, 6], [10, 8], [7, 9], [6, 9]],
        [[6, 1], [7, 1], [11, 4], [8, 6], [9, 8], [6, 8]],
        [[6, 2], [7, 4], [10, 5], [7, 7], [10, 8], [6, 9]],
        [[6, 2], [8, 2], [10, 5], [8, 5], [8, 6], [6, 7]],
        [[6, 2], [7, 3], [9, 6], [10, 6], [10, 8], [6, 8]],
        [[6, 1], [9, 2], [11, 4], [10, 5], [10, 6], [6, 6]],
        [[6, 2], [9, 4], [10, 6], [9, 6], [8, 7], [6, 7]],
        [[6, 1], [10, 3], [10, 4], [8, 6], [10, 8], [6, 8]],
        [[6, 2], [10, 2], [8, 4], [8, 6], [7, 8], [6, 8]],
        [[6, 2], [10, 3], [11, 5], [7, 7], [8, 8], [6, 9]],
        [[6, 2], [7, 4], [11, 6], [10, 8], [8, 9], [6, 9]],
        [[6, 1], [9, 2], [11, 4], [7, 6], [7, 8], [6, 9]],
        [[6, 2], [10, 2], [7, 4], [9, 5], [10, 6], [6, 7]],
        [[6, 1], [7, 2], [8, 5], [9, 6], [7, 7], [6, 8]],
        [[6, 1], [7, 3], [10, 5], [7, 7], [9, 9], [6, 9]],
        [[6, 2], [7, 4], [10, 5], [8, 5], [10, 6], [6, 7]],
        [[6, 1], [9, 2], [8, 3], [10, 5], [9, 7], [6, 7]],
        [[6, 1], [7, 1], [7, 2], [10, 3], [7, 5], [6, 6]],
        [[6, 1], [7, 1], [11, 4], [9, 4], [8, 5], [6, 6]],
        [[6, 2], [9, 2], [7, 5], [7, 7], [9, 8], [6, 8]],
        [[6, 2], [7, 4], [7, 7], [10, 8], [10, 9], [6, 9]],
      ],
      render(rightPts) {
        const leftPts = rightPts.map(([c, r]) => [12 - c, r]);
        const cell = 26, ox = 16, oy = 24;
        let g = '';
        for (let c = 0; c <= 12; c++) g += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + 10 * cell}" stroke="#666" stroke-width="0.8"/>`;
        for (let r = 0; r <= 10; r++) g += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + 12 * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.8"/>`;
        const toStr = (pts) => pts.map(([c, r]) => `${ox + c * cell},${oy + r * cell}`).join(' ');
        const xyX = ox + 6 * cell;
        const labels = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
        const vLbls = rightPts.map(([c, r], i) => `<text x="${ox + c * cell + 5}" y="${oy + r * cell + (i === 0 ? -5 : 13)}" font-family="Times New Roman,serif" font-size="12" font-style="italic" font-weight="700">${labels[i] || ''}</text>`).join('');
        return {
          promptHtml: '<p class="q-text">Draw the image of the shape KLMNOP such that <b>XY</b> is a line of symmetry (click grid points on the LEFT of XY).</p>',
          diagramHtml: `<svg class="sym-svg" viewBox="0 0 ${ox * 2 + 12 * cell} ${oy * 2 + 10 * cell}" width="356" height="305" data-ox="${ox}" data-oy="${oy}" data-cell="${cell}" data-minc="0" data-maxc="6" data-maxr="10">
            ${g}
            <polygon points="${toStr(rightPts)}" fill="#9ca3af" fill-opacity="0.65" stroke="#111" stroke-width="2"/>
            <line x1="${xyX}" y1="${oy - 6}" x2="${xyX}" y2="${oy + 10 * cell + 6}" stroke="#111" stroke-width="2.4"/>
            <text x="${xyX}" y="${oy - 10}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">X</text>
            <text x="${xyX}" y="${oy + 10 * cell + 20}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">Y</text>
            ${vLbls}
            <polyline class="sym-sol" points="${toStr(leftPts)}" fill="none" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,4" style="display:none;"/>
            <polyline class="sym-user" points="" fill="none" stroke="#1d4ed8" stroke-width="2.5"/>
            <g class="sym-dots"></g>
            <rect class="sym-hit" x="${ox - 6}" y="${oy - 6}" width="${6 * cell + 12}" height="${10 * cell + 12}" fill="transparent" style="cursor:crosshair;"/>
          </svg>`,
          answer: leftPts,
          solutionHtml: `<b>Answer (3 marks):</b> Reflect every vertex across <b>XY</b> (column 6): ${leftPts.map(([c, r]) => `(${c},${r})`).join(' &rarr; ')}.`,
        };
      },
    },
    {
      id: 'q39', number: 39, section: 2, marks: 3, answerType: 'multi_field',
      fields: [
        { key: 'a1', label: '(a)(i)' },
        { key: 'a2', label: '(a)(ii)' },
        { key: 'b', label: '(b) Quadrilateral' },
      ],
      syllabusObj: [111, 115],
      variants: [
        ['rect', ['W', 'X', 'Y'], false, 'right-angled', 'equilateral'],
        ['rect', ['A', 'B', 'C'], true, 'right-angled', 'equilateral'],
        ['rect', ['P', 'Q', 'R'], false, 'equilateral', 'right-angled'],
        ['rect', ['D', 'E', 'F'], true, 'equilateral', 'right-angled'],
        ['rect', ['L', 'M', 'N'], false, 'right-angled', 'isosceles'],
        ['rect', ['G', 'H', 'K'], true, 'isosceles', 'equilateral'],
        ['rect', ['R', 'S', 'T'], false, 'equilateral', 'isosceles'],
        ['rect', ['J', 'K', 'M'], true, 'right-angled', 'isosceles'],
        ['trap', ['W', 'X', 'Y'], false, 'right-angled', 'equilateral'],
        ['trap', ['A', 'B', 'C'], true, 'right-angled', 'equilateral'],
        ['trap', ['P', 'Q', 'R'], false, 'equilateral', 'right-angled'],
        ['trap', ['D', 'E', 'F'], true, 'equilateral', 'right-angled'],
        ['rect', ['U', 'V', 'Z'], false, 'right-angled', 'equilateral'],
        ['trap', ['L', 'M', 'N'], false, 'right-angled', 'equilateral'],
        ['rect', ['E', 'F', 'G'], true, 'equilateral', 'right-angled'],
        ['trap', ['R', 'S', 'T'], true, 'equilateral', 'right-angled'],
        ['rect', ['K', 'M', 'P'], 2, 'isosceles', 'right-angled'],
        ['para', ['D', 'E', 'F'], 2, 'isosceles', 'equilateral'],
        ['trap', ['A', 'B', 'C'], 3, 'equilateral', 'right-angled'],
        ['rect', ['M', 'Q', 'T'], false, 'equilateral', 'isosceles'],
        ['para', ['M', 'N', 'P'], 2, 'equilateral', 'right-angled'],
        ['trap', ['G', 'H', 'K'], 3, 'right-angled', 'equilateral'],
        ['rect', ['H', 'J', 'L'], false, 'equilateral', 'right-angled'],
        ['para', ['P', 'Q', 'R'], false, 'equilateral', 'isosceles'],
        ['trap', ['P', 'Q', 'R'], 3, 'right-angled', 'equilateral'],
        ['rect', ['L', 'P', 'S'], 3, 'isosceles', 'equilateral'],
        ['para', ['C', 'D', 'E'], true, 'isosceles', 'right-angled'],
        ['trap', ['J', 'K', 'M'], false, 'equilateral', 'right-angled'],
        ['rect', ['N', 'P', 'R'], 3, 'right-angled', 'equilateral'],
        ['para', ['E', 'G', 'J'], false, 'isosceles', 'equilateral'],
        ['trap', ['G', 'H', 'K'], false, 'right-angled', 'equilateral'],
        ['rect', ['M', 'N', 'P'], 3, 'equilateral', 'right-angled'],
        ['para', ['C', 'D', 'E'], 3, 'equilateral', 'right-angled'],
        ['trap', ['K', 'M', 'P'], 2, 'equilateral', 'right-angled'],
        ['rect', ['W', 'X', 'Y'], true, 'equilateral', 'right-angled'],
        ['para', ['C', 'F', 'K'], false, 'equilateral', 'right-angled'],
        ['trap', ['E', 'G', 'J'], true, 'equilateral', 'right-angled'],
        ['rect', ['N', 'P', 'R'], false, 'isosceles', 'right-angled'],
        ['para', ['B', 'E', 'H'], 2, 'right-angled', 'equilateral'],
        ['trap', ['R', 'S', 'T'], 3, 'right-angled', 'equilateral'],
        ['rect', ['J', 'K', 'M'], true, 'equilateral', 'right-angled'],
        ['para', ['J', 'K', 'M'], false, 'isosceles', 'right-angled'],
        ['trap', ['J', 'K', 'M'], true, 'equilateral', 'right-angled'],
        ['rect', ['G', 'H', 'K'], 2, 'isosceles', 'equilateral'],
        ['para', ['P', 'R', 'T'], 3, 'right-angled', 'equilateral'],
        ['trap', ['A', 'B', 'C'], false, 'equilateral', 'right-angled'],
        ['rect', ['R', 'S', 'T'], false, 'right-angled', 'equilateral'],
        ['para', ['B', 'E', 'H'], true, 'right-angled', 'isosceles'],
        ['trap', ['L', 'M', 'N'], 2, 'equilateral', 'right-angled'],
        ['rect', ['M', 'Q', 'T'], 2, 'equilateral', 'right-angled'],
        ['para', ['B', 'D', 'F'], false, 'isosceles', 'equilateral'],
        ['trap', ['J', 'K', 'M'], 2, 'right-angled', 'equilateral'],
        ['rect', ['B', 'C', 'D'], 3, 'isosceles', 'right-angled'],
        ['para', ['A', 'C', 'E'], true, 'right-angled', 'isosceles'],
        ['trap', ['L', 'M', 'N'], 3, 'right-angled', 'equilateral'],
        ['rect', ['U', 'V', 'W'], true, 'isosceles', 'right-angled'],
        ['para', ['A', 'D', 'G'], false, 'isosceles', 'equilateral'],
        ['trap', ['B', 'D', 'F'], 2, 'right-angled', 'equilateral'],
        ['rect', ['H', 'J', 'L'], 2, 'isosceles', 'right-angled'],
        ['para', ['W', 'X', 'Y'], false, 'right-angled', 'isosceles'],
        ['trap', ['L', 'M', 'N'], 2, 'right-angled', 'equilateral'],
      ],
      render([kind, [nR, nM, nE], flip, ask1, ask2]) {
        // nR = right-angled triangle, nM = middle (isosceles in rect & para), nE = equilateral triangle
        const mapTri = { 'right-angled': nR, equilateral: nE, isosceles: nM };
        const a1 = mapTri[ask1], a2 = mapTri[ask2];
        const quadAns = kind === 'rect'
          ? ['rectangle']
          : kind === 'para'
          ? ['parallelogram']
          : ['trapezium', 'trapezoid', 'right trapezium'];
        const flipX = flip === true || flip === 1 || flip === 3;
        const flipY = flip === 2 || flip === 3;
        const tx = (x) => (flipX ? 260 - x : x);
        const ty = (y) => (flipY ? 140 - y : y);
        const tyTxt = (y) => (flipY ? 148 - y : y);
        const tick = (p1, p2) => {
          const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
          const dx = p2[0] - p1[0], dy = p2[1] - p1[1], len = Math.hypot(dx, dy);
          const ux = -dy / len, uy = dx / len, vx = dx / len, vy = dy / len;
          return `<line x1="${(mx - 2 * vx - 5 * ux).toFixed(1)}" y1="${(my - 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx - 2 * vx + 5 * ux).toFixed(1)}" y2="${(my - 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>
            <line x1="${(mx + 2 * vx - 5 * ux).toFixed(1)}" y1="${(my + 2 * vy - 5 * uy).toFixed(1)}" x2="${(mx + 2 * vx + 5 * ux).toFixed(1)}" y2="${(my + 2 * vy + 5 * uy).toFixed(1)}" stroke="#111" stroke-width="1.3"/>`;
        };
        const rBox = (C, P, Q, sz = 11) => {
          const lp = Math.hypot(P[0] - C[0], P[1] - C[1]);
          const lq = Math.hypot(Q[0] - C[0], Q[1] - C[1]);
          const ux = ((P[0] - C[0]) / lp) * sz, uy = ((P[1] - C[1]) / lp) * sz;
          const vx = ((Q[0] - C[0]) / lq) * sz, vy = ((Q[1] - C[1]) / lq) * sz;
          return `<polyline points="${(C[0] + ux).toFixed(1)},${(C[1] + uy).toFixed(1)} ${(C[0] + ux + vx).toFixed(1)},${(C[1] + uy + vy).toFixed(1)} ${(C[0] + vx).toFixed(1)},${(C[1] + vy).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.2"/>`;
        };
        let svg = '';
        if (kind === 'rect') {
          const pTL = [tx(44), ty(20)], pTR = [tx(217), ty(20)], pBL = [tx(44), ty(120)], pBR = [tx(217), ty(120)], pMid = [tx(130.6), ty(70)];
          svg = `<svg viewBox="0 0 260 140" width="248" height="134" aria-label="Three triangles forming a rectangle">
            <polygon points="${pTL} ${pTR} ${pBR} ${pBL}" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="${pBL[0]}" y1="${pBL[1]}" x2="${pTR[0]}" y2="${pTR[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${pTL[0]}" y1="${pTL[1]}" x2="${pMid[0]}" y2="${pMid[1]}" stroke="#111" stroke-width="1.4"/>
            ${rBox(pBR, pBL, pTR, 12)}
            ${tick(pTL, pBL)}${tick(pTL, pMid)}${tick(pBL, pMid)}
            <text x="${tx(72)}" y="${tyTxt(74)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nE}</text>
            <text x="${tx(132)}" y="${tyTxt(46)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nM}</text>
            <text x="${tx(166)}" y="${tyTxt(96)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nR}</text>
          </svg>`;
        } else if (kind === 'para') {
          const pBL = [tx(24), ty(110)], pBM = [tx(104), ty(110)], pBR = [tx(184), ty(110)], pTL = [tx(64), ty(40.7)], pTR = [tx(224), ty(40.7)];
          svg = `<svg viewBox="0 0 260 140" width="248" height="134" aria-label="Three triangles forming a parallelogram">
            <polygon points="${pBL} ${pBR} ${pTR} ${pTL}" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="${pTL[0]}" y1="${pTL[1]}" x2="${pBM[0]}" y2="${pBM[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${pBM[0]}" y1="${pBM[1]}" x2="${pTR[0]}" y2="${pTR[1]}" stroke="#111" stroke-width="1.4"/>
            ${rBox(pBM, pTL, pTR, 10)}
            ${tick(pBL, pBM)}${tick(pBL, pTL)}${tick(pBM, pTL)}${tick(pBM, pBR)}${tick(pBR, pTR)}
            <text x="${tx(64)}" y="${tyTxt(91)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nE}</text>
            <text x="${tx(131)}" y="${tyTxt(68)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nR}</text>
            <text x="${tx(171)}" y="${tyTxt(91)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nM}</text>
          </svg>`;
        } else {
          const pBL = [tx(34), ty(120)], pBM = [tx(130), ty(120)], pBR = [tx(226), ty(120)], pTL = [tx(82), ty(37)], pTR = [tx(226), ty(37)];
          svg = `<svg viewBox="0 0 260 140" width="248" height="134" aria-label="Three triangles forming a trapezium">
            <polygon points="${pBL} ${pBR} ${pTR} ${pTL}" fill="#fff" stroke="#111" stroke-width="1.4"/>
            <line x1="${pTL[0]}" y1="${pTL[1]}" x2="${pBM[0]}" y2="${pBM[1]}" stroke="#111" stroke-width="1.4"/>
            <line x1="${pBM[0]}" y1="${pBM[1]}" x2="${pTR[0]}" y2="${pTR[1]}" stroke="#111" stroke-width="1.4"/>
            ${rBox(pBR, pBM, pTR, 12)}
            ${tick(pBL, pBM)}${tick(pBL, pTL)}${tick(pBM, pTL)}
            <text x="${tx(82)}" y="${tyTxt(96)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nE}</text>
            <text x="${tx(144)}" y="${tyTxt(68)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nM}</text>
            <text x="${tx(192)}" y="${tyTxt(98)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="14" font-style="italic" font-weight="700">${nR}</text>
          </svg>`;
        }
        return {
          promptHtml: `<p class="q-text">The diagram below shows three triangles labelled ${nR}, ${nM} and ${nE}. The line segments marked with the double strokes (||) are equal in length.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) Which triangle is &nbsp; (i) <b>${ask1}</b>? <i>(1 mark)</i> &nbsp;&nbsp; (ii) <b>${ask2}</b>? <i>(1 mark)</i></p>
            <p class="q-text">(b) What type of quadrilateral is the whole figure (${nR}, ${nM} and ${nE} combined)? <i>(1 mark)</i></p>`,
          answer: { a1: [a1, a1.toLowerCase()], a2: [a2, a2.toLowerCase()], b: quadAns },
          solutionHtml: `<b>Answer: (a)(i) ${a1}, (a)(ii) ${a2}, (b) ${quadAns[0]}</b> — ${nR} has a right angle, ${nE} has 3 equal sides (equilateral), and together the three triangles form a <b>${quadAns[0]}</b>.`,
        };
      },
    },
    {
      id: 'q40', number: 40, section: 2, marks: 2, answerType: 'number', prefix: '$',
      syllabusObj: [180, 182],
      variants: [
        [540, ['Books', 'Rulers', 'Pencils', 'Pens'], [126, 54, 120]],
        [720, ['Books', 'Rulers', 'Pencils', 'Pens'], [110, 70, 100]],
        [360, ['Books', 'Paper', 'Pencils', 'Pens'], [120, 60, 105]],
        [600, ['Books', 'Rulers', 'Markers', 'Pens'], [150, 60, 90]],
        [480, ['Books', 'Glue', 'Pencils', 'Pens'], [135, 45, 90]],
        [900, ['Books', 'Rulers', 'Pencils', 'Pens'], [140, 80, 68]],
        [450, ['Books', 'Folders', 'Pencils', 'Pens'], [108, 72, 100]],
        [720, ['Books', 'Rulers', 'Crayons', 'Pens'], [130, 65, 115]],
        [540, ['Books', 'Bags', 'Pencils', 'Pens'], [140, 60, 80]],
        [360, ['Books', 'Rulers', 'Erasers', 'Pens'], [115, 55, 100]],
        [600, ['Books', 'Rulers', 'Pencils', 'Pens'], [120, 72, 96]],
        [480, ['Books', 'Charts', 'Pencils', 'Pens'], [120, 60, 120]],
        [720, ['Books', 'Rulers', 'Pencils', 'Pens'], [145, 55, 90]],
        [900, ['Books', 'Notebooks', 'Pencils', 'Pens'], [120, 76, 100]],
        [540, ['Books', 'Rulers', 'Pencils', 'Pens'], [110, 70, 100]],
        [450, ['Books', 'Rulers', 'Pencils', 'Pens'], [136, 64, 88]],
        [1440, ['Books', 'Rulers', 'Markers', 'Pens'], [106, 79, 70]],
        [540, ['Books', 'Bags', 'Rulers', 'Notebooks'], [144, 53, 67]],
        [360, ['Books', 'Paper', 'Crayons', 'Markers'], [141, 70, 84]],
        [360, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [139, 79, 74]],
        [360, ['Books', 'Bags', 'Rulers', 'Notebooks'], [118, 73, 78]],
        [900, ['Books', 'Glue', 'Pencils', 'Crayons'], [113, 87, 96]],
        [720, ['Books', 'Rulers', 'Pencils', 'Pens'], [109, 89, 64]],
        [540, ['Books', 'Folders', 'Erasers', 'Pens'], [138, 64, 82]],
        [1440, ['Textbooks', 'Rulers', 'Pencils', 'Geometry Sets'], [140, 79, 68]],
        [1200, ['Books', 'Rulers', 'Markers', 'Pens'], [108, 68, 97]],
        [1440, ['Books', 'Rulers', 'Markers', 'Pens'], [141, 56, 104]],
        [1440, ['Books', 'Glue', 'Pencils', 'Crayons'], [116, 77, 71]],
        [1440, ['Books', 'Rulers', 'Markers', 'Pens'], [126, 55, 61]],
        [600, ['Books', 'Paper', 'Pencils', 'Pens'], [122, 64, 87]],
        [900, ['Books', 'Charts', 'Markers', 'Pencils'], [100, 77, 91]],
        [1440, ['Books', 'Paper', 'Crayons', 'Markers'], [123, 84, 72]],
        [480, ['Books', 'Rulers', 'Pencils', 'Pens'], [129, 74, 85]],
        [1200, ['Books', 'Rulers', 'Pencils', 'Pens'], [111, 55, 122]],
        [720, ['Books', 'Folders', 'Erasers', 'Pens'], [103, 63, 71]],
        [1440, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [96, 68, 86]],
        [1440, ['Books', 'Rulers', 'Markers', 'Pens'], [130, 71, 111]],
        [450, ['Books', 'Glue', 'Pencils', 'Crayons'], [129, 81, 98]],
        [450, ['Books', 'Paper', 'Crayons', 'Markers'], [112, 50, 102]],
        [540, ['Textbooks', 'Rulers', 'Pencils', 'Geometry Sets'], [145, 64, 67]],
        [450, ['Books', 'Rulers', 'Pencils', 'Pens'], [151, 67, 74]],
        [900, ['Books', 'Glue', 'Pencils', 'Crayons'], [97, 51, 102]],
        [480, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [98, 86, 110]],
        [600, ['Books', 'Paper', 'Crayons', 'Markers'], [120, 55, 95]],
        [900, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [127, 78, 93]],
        [720, ['Books', 'Bags', 'Rulers', 'Notebooks'], [151, 75, 85]],
        [450, ['Books', 'Bags', 'Rulers', 'Notebooks'], [134, 60, 118]],
        [360, ['Books', 'Rulers', 'Markers', 'Pens'], [105, 77, 86]],
        [720, ['Books', 'Paper', 'Crayons', 'Markers'], [104, 77, 98]],
        [900, ['Books', 'Bags', 'Rulers', 'Notebooks'], [106, 58, 114]],
        [360, ['Books', 'Rulers', 'Pencils', 'Pens'], [124, 77, 85]],
        [1200, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [137, 60, 88]],
        [720, ['Books', 'Glue', 'Pencils', 'Crayons'], [119, 72, 65]],
        [360, ['Books', 'Charts', 'Markers', 'Pencils'], [108, 65, 119]],
        [360, ['Books', 'Bags', 'Rulers', 'Notebooks'], [131, 53, 86]],
        [360, ['Books', 'Paper', 'Pencils', 'Pens'], [120, 72, 108]],
        [1080, ['Books', 'Folders', 'Erasers', 'Pens'], [136, 50, 77]],
        [1440, ['Notebooks', 'Glue', 'Pencils', 'Pens'], [118, 62, 113]],
        [360, ['Books', 'Charts', 'Markers', 'Pencils'], [120, 75, 79]],
        [1440, ['Books', 'Folders', 'Erasers', 'Pens'], [107, 60, 63]],
        [1200, ['Books', 'Glue', 'Pencils', 'Crayons'], [97, 82, 85]],
      ],
      render([budget, items, angs]) {
        const sum3 = angs[0] + angs[1] + angs[2];
        const x = 360 - sum3;
        const ans = Math.round((x / 360) * budget);
        const allAng = [angs[0], angs[1], angs[2], x];
        const cx = 110, cy = 110, r = 92;
        let cur = -95;
        const sectors = allAng.map((deg, i) => {
          const a1 = (cur * Math.PI) / 180;
          const a2 = ((cur + deg) * Math.PI) / 180;
          const mid = ((cur + deg / 2) * Math.PI) / 180;
          cur += deg;
          const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
          const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
          const large = deg > 180 ? 1 : 0;
          const lx = cx + 62 * Math.cos(mid), ly = cy + 62 * Math.sin(mid) + 4;
          const ax = cx + 28 * Math.cos(mid), ay = cy + 28 * Math.sin(mid) + 4;
          return `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">${items[i]}</text>
            <text x="${ax.toFixed(1)}" y="${ay.toFixed(1)}" text-anchor="middle" font-family="Times New Roman,serif" font-size="11.5" font-weight="700">${i === 3 ? 'x&deg;' : deg + '&deg;'}</text>`;
        }).join('');
        const svg = `<svg viewBox="0 0 220 220" width="212" height="212" aria-label="Pie chart of school supplies">${sectors}</svg>`;
        return {
          promptHtml: `<p class="q-text">The pie chart below shows how a budget of $${budget} was spent on certain school supplies.</p>`,
          diagramHtml: `${svg}<p class="q-text" style="margin-top:6px;">How many dollars were spent on ${items[3].toLowerCase()}?</p>`,
          answer: ans,
          solutionHtml: `<b>Answer: $${ans}</b> — <i>x</i> = 360&deg; &minus; (${angs.join('&deg; + ')}&deg;) = 360&deg; &minus; ${sum3}&deg; = ${x}&deg;. Amount spent on ${items[3]} = (${x}/360) &times; $${budget} = <b>$${ans}</b>.`,
        };
      },
    },

    // ========================== SECTION III (Q41–Q46) ==========================
    {
      id: 'q41', number: 41, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Ripe mangoes', unit: 'mangoes' },
        { key: 'b', label: '(b) Thrown away', unit: 'mangoes' },
        { key: 'c', label: '(c) Money lost', prefix: '$' },
      ],
      syllabusObj: [89, 95],
      variants: [
        ['Mr Green', 300, 60, 25, 60], ['Mrs Brown', 200, 55, 30, 80],
        ['Mr Ali', 400, 50, 35, 100], ['Ms Jones', 250, 60, 20, 75],
        ['Mr Khan', 300, 65, 25, 90], ['Mrs Singh', 500, 56, 30, 150],
        ['Mr Persad', 200, 70, 20, 50], ['Ms Lewis', 400, 65, 20, 120],
        ['Mr Ram', 350, 60, 30, 70], ['Mrs Paul', 250, 52, 28, 100],
        ['Mr Charles', 300, 55, 35, 120], ['Ms Thomas', 400, 70, 15, 80],
        ['Mr James', 200, 60, 25, 40], ['Mrs Gomez', 500, 62, 26, 100],
        ['Mr Joseph', 300, 50, 30, 75], ['Ms Peters', 450, 60, 20, 90],
        ['Mr Mohammed', 200, 40, 30, 40], ['Mrs Joseph', 600, 65, 20, 140],
        ['Mr Francis', 500, 75, 15, 140], ['Mrs Sammy', 500, 60, 30, 240],
        ['Mr Baptiste', 400, 65, 15, 140], ['Mr Khan', 500, 75, 15, 50],
        ['Mrs Ali', 500, 40, 35, 160], ['Ms Smith', 500, 55, 35, 80],
        ['Mr Green', 600, 65, 25, 160], ['Ms Pierre', 300, 55, 25, 240],
        ['Mr Taylor', 500, 60, 30, 40], ['Mr Young', 800, 60, 30, 40],
        ['Mr Clarke', 800, 45, 20, 200], ['Ms Bernard', 800, 40, 30, 60],
        ['Mrs Edwards', 300, 50, 35, 240], ['Mr Jones', 600, 55, 35, 90],
        ['Mrs Persad', 400, 75, 15, 140], ['Mr Paul', 300, 60, 15, 240],
        ['Mr Gomez', 500, 45, 35, 180], ['Mr Peters', 800, 50, 35, 120],
        ['Mr Ram', 800, 60, 25, 180], ['Mr Baptiste', 600, 60, 30, 50],
        ['Mrs Ali', 600, 65, 25, 40], ['Mr Lewis', 400, 60, 30, 200],
        ['Ms Harry', 450, 40, 30, 50], ['Ms Davis', 600, 45, 30, 200],
        ['Mrs Charles', 500, 55, 30, 200], ['Mr James', 200, 40, 35, 180],
        ['Mr Henry', 600, 55, 15, 50], ['Mr Clarke', 600, 55, 15, 60],
        ['Ms Bernard', 800, 70, 15, 120], ['Ms Nelson', 500, 55, 30, 60],
        ['Ms Phillip', 800, 60, 15, 140], ['Ms King', 500, 70, 20, 60],
        ['Mr Brown', 600, 65, 15, 140], ['Mr Deonarine', 300, 50, 15, 100],
        ['Mr Paul', 400, 60, 15, 60], ['Ms John', 600, 40, 30, 50],
        ['Mr Gomez', 200, 60, 30, 60], ['Mr Peters', 600, 55, 15, 200],
        ['Mr Adams', 400, 55, 30, 120], ['Mrs Grant', 800, 55, 35, 90],
        ['Mrs Joseph', 600, 45, 20, 160], ['Mr Francis', 300, 50, 30, 200],
        ['Mr Baptiste', 800, 65, 15, 120],
      ],
      render([name, tot, pRipe, pGreen, cost]) {
        const ripe = Math.round((tot * pRipe) / 100);
        const pBad = 100 - pRipe - pGreen;
        const bad = Math.round((tot * pBad) / 100);
        const lost = Number(((cost * pBad) / 100).toFixed(2));
        return {
          promptHtml: `<p class="q-text">${name} bought a box of mangoes. ${pRipe}% were ripe, ${pGreen}% were green and the remainder had to be thrown away. The box contained ${tot} mangoes.</p>
            <p class="q-text" style="margin-left:14px;">(a) How many mangoes were ripe? <i>(1 mark)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How many mangoes had to be thrown away? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) ${name} paid $${cost} for the box of mangoes. Calculate the amount of money lost. <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: ripe, b: bad, c: lost },
          solutionHtml: `<b>Answer: (a) ${ripe} mangoes, (b) ${bad} mangoes, (c) $${lost}</b> — (a) ${pRipe}% of ${tot} = <b>${ripe}</b>. (b) Thrown away % = 100% &minus; (${pRipe}% + ${pGreen}%) = ${pBad}%; ${pBad}% of ${tot} = <b>${bad}</b>. (c) Money lost = ${pBad}% of $${cost} = <b>$${lost}</b>.`,
        };
      },
    },
    {
      id: 'q42', number: 42, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Girls in school', unit: 'girls' },
        { key: 'bg', label: '(b) Girls per class', unit: 'girls' },
        { key: 'bb', label: '(b) Boys per class', unit: 'boys' },
        { key: 'c', label: '(c) Boxes of apples', unit: 'boxes' },
      ],
      syllabusObj: [25, 29, 99],
      variants: [
        [168, 7], [144, 6], [180, 5], [192, 8],
        [216, 9], [240, 8], [252, 7], [264, 11],
        [288, 8], [300, 10], [180, 6], [216, 6],
        [156, 4], [204, 4], [228, 4], [324, 9],
        [720, 10], [120, 10], [216, 8], [528, 11], [588, 14], [240, 16],
        [504, 14], [252, 12], [684, 12], [360, 8], [576, 16], [360, 10],
        [648, 12], [240, 4], [672, 16], [324, 12], [312, 13], [216, 12],
        [396, 12], [288, 16], [264, 8], [192, 16], [384, 8], [396, 11],
        [288, 12], [216, 4], [360, 12], [240, 5], [528, 16], [312, 8],
        [468, 12], [540, 9], [540, 15], [720, 15], [528, 8], [120, 4],
        [168, 4], [420, 7], [540, 10], [600, 10], [624, 13], [276, 4],
        [408, 8], [132, 11], [612, 12],
      ],
      render([tot, cls]) {
        const boys = tot / 3, girls = 2 * boys;
        const gCls = girls / cls, bCls = boys / cls;
        const boxes = Math.ceil(tot / 12);
        return {
          promptHtml: `<p class="q-text">There are ${tot} students in a school. There are twice as many girls as there are boys.</p>
            <p class="q-text" style="margin-left:14px;">(a) Calculate the number of girls in the school. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) The students are to be divided into ${cls} classes so that each class has the same number of girls and the same number of boys. Calculate the number of girls and the number of boys in EACH class. <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Apples are sold in boxes each containing one dozen. How many boxes will the teacher have to buy so that EACH student receives ONE apple? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: girls, bg: gCls, bb: bCls, c: boxes },
          solutionHtml: `<b>Answer: (a) ${girls} girls, (b) ${gCls} girls and ${bCls} boys, (c) ${boxes} boxes</b> — (a) 3 equal parts = ${tot} &rArr; Boys = ${boys}, Girls = 2 &times; ${boys} = <b>${girls}</b>. (b) Per class: ${girls} &divide; ${cls} = <b>${gCls} girls</b>, ${boys} &divide; ${cls} = <b>${bCls} boys</b>. (c) ${tot} &divide; 12 = <b>${boxes} boxes</b>.`,
        };
      },
    },
    {
      id: 'q43', number: 43, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Left in bottle', unit: 'litres' },
        { key: 'b', label: '(b) More full glasses', unit: 'glasses' },
      ],
      syllabusObj: [156, 162, 29],
      variants: [
        ['Jita', 2, 180, 4], ['Rani', 2, 150, 3], ['Devon', 2.5, 200, 4], ['Tanya', 3, 220, 5],
        ['Sam', 2, 160, 3], ['Priya', 1.5, 140, 3], ['Kiran', 2.5, 180, 5], ['Nisha', 3, 240, 4],
        ['Liam', 2, 175, 4], ['Zara', 2.5, 160, 6], ['Asha', 3, 250, 5], ['Joel', 2, 125, 5],
        ['Maya', 1.5, 120, 4], ['Omar', 2.5, 220, 3], ['Keisha', 3, 190, 5], ['Andre', 2, 210, 3],
        ['Eli', 5, 280, 8], ['Fay', 2.5, 200, 5], ['Ava', 1.5, 120, 3], ['Micah', 3, 210, 3],
        ['Jack', 4.5, 250, 3], ['Nia', 2.5, 225, 4], ['Kera', 3.5, 120, 8], ['Ian', 3, 275, 5],
        ['Isaiah', 4, 180, 6], ['Tariq', 4, 190, 9], ['Jordan', 5, 175, 3], ['Victoria', 2, 225, 6],
        ['Zoe', 1.5, 125, 5], ['Nadia', 2, 120, 4], ['Josiah', 4, 280, 7], ['Malik', 4, 210, 5],
        ['Naomi', 5, 300, 3], ['Devon', 2, 120, 3], ['Brandon', 3, 180, 6], ['Allan', 1.5, 300, 2],
        ['Tia', 4.5, 190, 4], ['Leah', 1.5, 125, 6], ['Lisa', 3.5, 210, 2], ['Cora', 2, 240, 4],
        ['Kiran', 1.5, 240, 4], ['Jada', 4, 120, 6], ['Lina', 5, 150, 7], ['Keisha', 5, 210, 5],
        ['Amy', 1.5, 140, 5], ['Nikhil', 4.5, 140, 3], ['Ethan', 1.5, 225, 3], ['Ravi', 5, 210, 6],
        ['Anika', 4.5, 160, 7], ['Brian', 5, 220, 3], ['Abigail', 1.5, 200, 2], ['Sasha', 3.5, 240, 6],
        ['Nora', 4, 180, 4], ['Zachary', 1.5, 250, 3], ['Alana', 3.5, 150, 2], ['Marcus', 5, 190, 6],
        ['Madison', 3.5, 200, 3], ['Rhea', 4.5, 280, 7], ['Alyssa', 4, 150, 7], ['Jaden', 3, 175, 6],
        ['Isabella', 2.5, 150, 8],
      ],
      render([name, bottleL, glassMl, filled]) {
        const totMl = Math.round(bottleL * 1000);
        const usedMl = filled * glassMl;
        const remMl = totMl - usedMl;
        const remL = Number((remMl / 1000).toFixed(3));
        const more = Math.floor(remMl / glassMl);
        const svg = `<svg viewBox="0 0 220 158" width="210" height="150" aria-label="Glass and soda bottle">
          <g transform="translate(34,76)">
            <path d="M8 6 L12 58 Q30 64 48 58 L52 6 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <ellipse cx="30" cy="6" rx="22" ry="5" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <text x="30" y="34" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">${glassMl} ml</text>
            <text x="30" y="76" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">Glass</text>
          </g>
          <g transform="translate(118,8)">
            <rect x="25" y="2" width="24" height="10" rx="2" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <path d="M27 12 L27 20 C12 28 8 44 8 60 L8 118 C8 128 16 130 24 126 C32 132 42 132 50 126 C58 130 66 128 66 118 L66 60 C66 44 62 28 47 20 L47 12 Z" fill="#fff" stroke="#111" stroke-width="1.3"/>
            <line x1="8" y1="54" x2="66" y2="54" stroke="#111" stroke-width="1.1"/>
            <line x1="8" y1="106" x2="66" y2="106" stroke="#111" stroke-width="1.1"/>
            <text x="37" y="96" text-anchor="middle" font-family="Times New Roman,serif" font-size="13" font-weight="700">${bottleL} Litres</text>
            <text x="37" y="144" text-anchor="middle" font-family="Times New Roman,serif" font-size="12.5" font-weight="700">Bottle</text>
          </g>
        </svg>`;
        return {
          promptHtml: `<p class="q-text">The bottle in the diagram holds ${bottleL} litres of soda when full.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">${name} fills ${filled} glasses with ${glassMl} ml of soda.</p>
            <p class="q-text" style="margin-left:14px;">(a) How many litres of soda are left in the bottle? <i>(3 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How many MORE full glasses can ${name} pour from the remaining soda? <i>(2 marks)</i></p>`,
          answer: { a: remL, b: more },
          solutionHtml: `<b>Answer: (a) ${remL} litres, (b) ${more} glasses</b> — (a) ${bottleL} L = ${totMl} ml. Poured = ${filled} &times; ${glassMl} = ${usedMl} ml. Remaining = ${totMl} &minus; ${usedMl} = ${remMl} ml = <b>${remL} litres</b>. (b) ${remMl} &divide; ${glassMl} = <b>${more}</b> full glasses (remainder ${remMl % glassMl} ml).`,
        };
      },
    },
    {
      id: 'q44', number: 44, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Total spent', prefix: '$' },
        { key: 'b', label: '(b) Difference', prefix: '$' },
        { key: 'c', label: '(c) Item(s) affordable' },
      ],
      syllabusObj: [18, 88],
      variants: [
        [5.50, 2.25, 1.75, [2, 1, 2], [1, 3, 1]],
        [6.00, 2.50, 1.50, [2, 1, 2], [1, 3, 1]],
        [5.00, 2.00, 1.50, [2, 2, 1], [1, 3, 2]],
        [6.50, 2.75, 2.00, [2, 1, 2], [1, 3, 1]],
        [5.25, 2.50, 1.75, [2, 2, 1], [1, 3, 1]],
        [7.00, 2.50, 1.75, [2, 1, 2], [1, 3, 2]],
        [5.75, 2.25, 1.50, [2, 1, 2], [1, 3, 1]],
        [6.25, 2.50, 2.00, [2, 1, 2], [1, 3, 1]],
        [4.75, 2.25, 1.50, [2, 2, 1], [1, 3, 1]],
        [5.50, 2.50, 1.75, [2, 1, 2], [1, 3, 1]],
        [6.00, 2.25, 1.75, [2, 1, 2], [1, 3, 1]],
        [5.25, 2.00, 1.50, [2, 1, 2], [1, 3, 1]],
        [6.75, 2.50, 2.00, [2, 1, 2], [1, 3, 1]],
        [5.00, 2.25, 1.75, [2, 2, 1], [1, 3, 1]],
        [6.50, 2.50, 1.75, [2, 1, 2], [1, 3, 1]],
        [5.75, 2.50, 1.75, [2, 2, 1], [1, 3, 1]],
        [7.5, 3, 1.25, [2, 1, 3], [1, 3, 2]], [5.5, 2.5, 1.25, [2, 1, 3], [1, 3, 2]],
        [6.75, 3, 2, [2, 2, 2], [1, 4, 1]], [6.25, 3.25, 1.75, [2, 1, 2], [1, 2, 2]],
        [5.25, 2.25, 1.25, [3, 1, 1], [2, 2, 2]], [7.25, 3.25, 1.25, [2, 2, 2], [1, 4, 1]],
        [7, 3, 2, [3, 1, 1], [2, 2, 2]], [7.5, 3, 2, [2, 2, 1], [1, 3, 2]],
        [6.25, 2.75, 1.75, [2, 1, 3], [1, 3, 2]], [4.75, 2.75, 2, [2, 2, 1], [1, 3, 1]],
        [7.25, 3.25, 1.5, [2, 1, 3], [1, 3, 2]], [7.5, 3.25, 1.25, [2, 1, 2], [1, 3, 1]],
        [6.5, 2.75, 1.25, [2, 1, 2], [1, 3, 1]], [5.75, 2.75, 1.5, [2, 1, 2], [1, 3, 1]],
        [5.5, 2.75, 2, [3, 1, 2], [2, 3, 1]], [6, 2.75, 1.25, [2, 2, 2], [1, 4, 1]],
        [4.5, 2, 1.25, [2, 2, 1], [1, 3, 2]], [5.25, 2.5, 1.5, [2, 1, 3], [1, 3, 2]],
        [5, 2.25, 1.25, [2, 1, 3], [1, 3, 2]], [6.5, 3.25, 1.5, [2, 1, 3], [1, 3, 2]],
        [6.25, 2.5, 1.25, [2, 2, 2], [1, 4, 1]], [6.25, 2, 1.25, [3, 1, 2], [2, 3, 1]],
        [7.5, 3, 1.5, [3, 1, 2], [2, 3, 1]], [7.5, 2.5, 1.25, [2, 1, 2], [1, 2, 2]],
        [6.5, 2.75, 2, [2, 2, 2], [1, 4, 1]], [6.25, 2, 1.25, [2, 1, 2], [1, 2, 2]],
        [5.75, 2.5, 2, [2, 1, 3], [1, 3, 2]], [7, 2.75, 1.25, [3, 1, 2], [2, 3, 1]],
        [6.5, 2.75, 2, [2, 1, 3], [1, 3, 2]], [5, 2, 1.25, [2, 2, 2], [1, 4, 1]],
        [7.25, 2.75, 1.5, [2, 1, 3], [1, 3, 2]], [5.5, 2.25, 1.5, [3, 1, 2], [2, 3, 1]],
        [6, 2.25, 1.5, [3, 1, 2], [2, 3, 1]], [6.75, 2, 1.25, [2, 1, 3], [1, 3, 2]],
        [6.75, 2.5, 2, [3, 1, 2], [2, 3, 1]], [7.5, 2.75, 1.75, [2, 2, 1], [1, 3, 1]],
        [6, 2.25, 1.25, [2, 1, 2], [1, 3, 1]], [5.75, 2.5, 1.25, [2, 1, 2], [1, 2, 2]],
        [7.5, 2.25, 1.25, [2, 2, 2], [1, 4, 1]], [5.75, 2.25, 1.75, [2, 1, 2], [1, 2, 2]],
        [5.5, 2.25, 1.25, [2, 2, 2], [1, 4, 1]], [7.25, 2.25, 1.5, [3, 1, 2], [2, 3, 1]],
        [6, 2.5, 1.5, [2, 1, 2], [1, 2, 2]], [6.25, 2.5, 1.75, [2, 2, 2], [1, 4, 1]],
        [7.25, 2.5, 1.75, [2, 2, 1], [1, 3, 1]],
      ],
      render([pH, pD, pA, qSean, qSade]) {
        const sean = Number((qSean[0] * pH + qSean[1] * pD + qSean[2] * pA).toFixed(2));
        const sade = Number((qSade[0] * pH + qSade[1] * pD + qSade[2] * pA).toFixed(2));
        const total = Number((sean + sade).toFixed(2));
        const diff = Number((sean - sade).toFixed(2));
        const canDrink = diff >= pD - 1e-6;
        const canApple = diff >= pA - 1e-6;
        const cLabel = canDrink && canApple ? 'drink or apple' : 'apple';
        const cAns = canDrink && canApple
          ? ['drink or apple', /^(a\s+)?(drink|1\s*drink|apple|an\s*apple|1\s*apple)(\s*(or|and|,|\/)\s*(a\s+|an\s+|1\s*)?(drink|apple))?$/i]
          : ['apple', /^(an?\s+|1\s*)?apple$/i];
        const qtyStr = ([h, d, a]) => `${h === 1 ? 'a hot dog' : h + ' hot dogs'}, ${d === 1 ? 'a drink' : d + ' drinks'} and ${a === 1 ? 'an apple' : a + ' apples'}`;
        return {
          promptHtml: `<p class="q-text">The price list in a cafeteria is shown below.</p>
            <table class="exam-table" style="width:52%;">
              <tr><th colspan="2">Price List</th></tr>
              <tr><td style="text-align:left;padding-left:12px;">Hot dog</td><td>$${pH.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Drink</td><td>$${pD.toFixed(2)}</td></tr>
              <tr><td style="text-align:left;padding-left:12px;">Apple</td><td>$${pA.toFixed(2)}</td></tr>
            </table>
            <p class="q-text" style="margin-top:8px;">Sean bought ${qtyStr(qSean)}.<br>Sade bought ${qtyStr(qSade)}.</p>
            <p class="q-text" style="margin-left:14px;">(a) What is the TOTAL amount spent by Sean and Sade? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(b) How much more than Sade did Sean spend? <i>(2 marks)</i></p>
            <p class="q-text" style="margin-left:14px;">(c) Which item(s) can be bought with the difference in the amount spent by Sean and Sade? <i>(1 mark)</i></p>`,
          diagramHtml: '',
          answer: { a: total, b: diff, c: cAns },
          solutionHtml: `<b>Answer: (a) $${total.toFixed(2)}, (b) $${diff.toFixed(2)}, (c) ${canDrink ? 'A drink or an apple' : 'An apple'}</b> — Sean spent $${sean.toFixed(2)}; Sade spent $${sade.toFixed(2)}. (a) Total = $${sean.toFixed(2)} + $${sade.toFixed(2)} = <b>$${total.toFixed(2)}</b>. (b) Difference = $${sean.toFixed(2)} &minus; $${sade.toFixed(2)} = <b>$${diff.toFixed(2)}</b>. (c) With $${diff.toFixed(2)}, one can buy <b>${cLabel}</b>.`,
        };
      },
    },
    {
      id: 'q45', number: 45, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Movement ABC → FEC' },
        { key: 'b', label: '(b) Full description ABC → BDC' },
        { key: 'c', label: '(c) Type of triangle ADC' },
      ],
      syllabusObj: [115, 116, 123, 126],
      variants: [
        [60, 'X', 'Y', false], [45, 'X', 'Y', false], [55, 'P', 'Q', false], [70, 'M', 'N', false],
        [60, 'P', 'Q', true],  [50, 'X', 'Y', false], [65, 'R', 'S', false], [45, 'M', 'N', true],
        [72, 'K', 'L', false], [60, 'M', 'N', false], [40, 'X', 'Y', false], [75, 'P', 'Q', false],
        [52, 'R', 'S', true],  [60, 'K', 'L', true],  [68, 'U', 'V', false], [45, 'R', 'S', false],
        [60, 'H', 'J', true], [60, 'S', 'T', true], [60, 'K', 'L', false], [60, 'V', 'W', true],
        [60, 'G', 'H', false], [60, 'K', 'M', false], [45, 'R', 'S', true], [45, 'J', 'K', false],
        [45, 'P', 'Q', false], [45, 'L', 'N', false], [45, 'K', 'M', true], [64, 'W', 'Y', false],
        [67, 'W', 'Y', false], [64, 'X', 'Z', true], [57, 'G', 'H', false], [73, 'K', 'M', true],
        [67, 'L', 'N', false], [74, 'U', 'W', true], [59, 'G', 'H', false], [75, 'K', 'M', false],
        [55, 'M', 'N', false], [68, 'X', 'Y', true], [50, 'G', 'H', false], [55, 'R', 'S', true],
        [60, 'R', 'S', true], [63, 'W', 'Y', false], [64, 'U', 'W', true], [50, 'W', 'Y', false],
        [71, 'P', 'R', false], [62, 'G', 'H', true], [56, 'X', 'Z', false], [62, 'W', 'Y', true],
        [61, 'W', 'Z', true], [74, 'U', 'W', false], [55, 'P', 'R', true], [71, 'U', 'V', true],
        [62, 'G', 'N', true], [63, 'P', 'Q', true], [59, 'W', 'Y', true], [64, 'S', 'T', false],
        [57, 'K', 'M', true], [71, 'Q', 'S', false], [73, 'R', 'S', true], [69, 'X', 'Z', true],
        [59, 'R', 'S', true],
      ],
      render([ang, lx1, lx2, flipRot]) {
        const lineName = `${lx1}${lx2}`;
        const cell = 28, ox = 20, oy = 24;
        const cxG = 4, cyG = 5, hG = 4;
        const rad = (ang * Math.PI) / 180;
        const wG = Math.min(3.5, Math.max(1.1, hG / Math.tan(rad)));
        const pt = (c, r) => [ox + c * cell, oy + r * cell];
        const B = pt(cxG, cyG - hG), C = pt(cxG, cyG);
        const A = pt(cxG - wG, cyG - hG), D = pt(cxG + wG, cyG - hG);
        const E = flipRot ? pt(cxG + hG, cyG) : pt(cxG - hG, cyG);
        const F = flipRot ? pt(cxG + hG, cyG + wG) : pt(cxG - hG, cyG + wG);
        let grid = '';
        const cols = 8, rows = 8;
        for (let c = 0; c <= cols; c++) grid += `<line x1="${ox + c * cell}" y1="${oy}" x2="${ox + c * cell}" y2="${oy + rows * cell}" stroke="#666" stroke-width="0.7"/>`;
        for (let r = 0; r <= rows; r++) grid += `<line x1="${ox}" y1="${oy + r * cell}" x2="${ox + cols * cell}" y2="${oy + r * cell}" stroke="#666" stroke-width="0.7"/>`;
        const svg = `<svg viewBox="0 0 ${ox * 2 + cols * cell} ${oy * 2 + rows * cell}" width="272" height="278" aria-label="Triangles ABC, DBC and FEC">
          <defs>
            <pattern id="dots45" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.4" fill="#111"/></pattern>
            <pattern id="hatch45" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1"/></pattern>
          </defs>
          ${grid}
          <polygon points="${A} ${B} ${C}" fill="#fff" stroke="#111" stroke-width="1.6"/>
          <polygon points="${B} ${D} ${C}" fill="url(#dots45)" stroke="#111" stroke-width="1.6"/>
          <polygon points="${F} ${E} ${C}" fill="url(#hatch45)" stroke="#111" stroke-width="1.6"/>
          <line x1="${B[0]}" y1="${oy}" x2="${B[0]}" y2="${oy + rows * cell}" stroke="#111" stroke-width="1.8"/>
          <text x="${B[0]}" y="${oy - 6}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">${lx1}</text>
          <text x="${B[0]}" y="${oy + rows * cell + 16}" text-anchor="middle" font-family="Times New Roman,serif" font-size="13.5" font-style="italic" font-weight="700">${lx2}</text>
          <text x="${A[0] - 10}" y="${A[1] + 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">A</text>
          <text x="${B[0] + 4}" y="${B[1] - 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">B</text>
          <text x="${D[0] + 4}" y="${D[1] + 4}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">D</text>
          <text x="${C[0] + (flipRot ? -12 : 5)}" y="${C[1] + 14}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">C</text>
          <text x="${E[0] + (flipRot ? 4 : -4)}" y="${E[1] - 5}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">E</text>
          <text x="${F[0] + (flipRot ? 4 : -4)}" y="${F[1] + 14}" font-family="Times New Roman,serif" font-size="13" font-style="italic" font-weight="700">F</text>
          <text x="${(A[0] + 17).toFixed(1)}" y="${(A[1] + 16).toFixed(1)}" font-family="Times New Roman,serif" font-size="11.5" font-weight="700">${ang}&deg;</text>
        </svg>`;
        const triType = ang === 60
          ? ['equilateral', /equilateral/i]
          : ang === 45
          ? ['right-angled isosceles', /(right[\s-]?angled|isosceles)/i]
          : ['isosceles', /isosceles/i];
        const triSol = ang === 60
          ? 'Equilateral triangle (angles are 60&deg;, 60&deg;, and 60&deg;)'
          : ang === 45
          ? 'Right-angled isosceles triangle (angles are 45&deg;, 45&deg;, and 90&deg;)'
          : `Isosceles triangle (base angles are ${ang}&deg; and ${ang}&deg;, apex ${180 - 2 * ang}&deg;)`;
        const bRegex = new RegExp(`(reflect|flip).*\\b(${lineName.toLowerCase()}|${lx2.toLowerCase()}${lx1.toLowerCase()}|bc|cb|mirror|symmetry)`, 'i');
        return {
          promptHtml: `<p class="q-text">The positions of triangles ABC, DBC and FEC are shown below.</p>`,
          diagramHtml: `${svg}
            <p class="q-text" style="margin-top:8px;">(a) What term is used to describe the movement of triangle ABC to the position of triangle FEC? <i>(1 mark)</i></p>
            <p class="q-text">(b) The triangle ABC moves to the position of triangle BDC. Describe the movement FULLY. <i>(2 marks)</i></p>
            <p class="q-text">(c) What type of triangle is the combined shape, triangle ADC? <i>(2 marks)</i></p>`,
          answer: {
            a: ['Rotation', /^(a\s+)?(rotat|turn|quarter\s*turn)/i],
            b: [`Reflection in the line ${lineName}`, bRegex],
            c: triType,
          },
          solutionHtml: `<b>Answer: (a) Rotation</b> (90&deg; ${flipRot ? 'clockwise' : 'anti-clockwise'} about C), <b>(b) Reflection (flip) in the line ${lineName}</b> (or line BC), <b>(c) ${triSol}</b>.`,
        };
      },
    },
    {
      id: 'q46', number: 46, section: 3, marks: 5, answerType: 'multi_field',
      fields: [
        { key: 'a', label: '(a) Modal height', unit: 'cm' },
        { key: 'b', label: '(b) Mean height', unit: 'cm' },
        { key: 'c', label: '(c) New mean height', unit: 'cm' },
      ],
      syllabusObj: [185, 188, 189],
      variants: [
        [['Amina','Betty','Jon','Avi','Ela','Sunil'], [75, 64, 84, 86, 47, 64], 0],
        [['Amina','Betty','Jon','Avi','Ela','Sunil'], [82, 72, 68, 72, 64, 74], 0],
        [['Kiran','Maya','Ravi','Tia','Sam','Zara'], [90, 76, 82, 76, 68, 88], 0],
        [['Liam','Nia','Omar','Pia','Raj','Sita'], [84, 70, 78, 70, 62, 80], 0],
        [['Asha','Ben','Cora','Dev','Eva','Fay'], [79, 66, 74, 66, 58, 71], 0],
        [['Gina','Ian','Jada','Ken','Leo','Mia'], [88, 74, 80, 74, 66, 86], 0],
        [['Nora','Paul','Rhea','Sean','Tessa','Veda'], [86, 75, 81, 75, 63, 76], 0],
        [['Amy','Carl','Dina','Eli','Gavin','Hannah'], [92, 80, 84, 80, 68, 88], 0],
        [['Isaac','Joel','Kera','Lina','Max','Nadia'], [74, 68, 72, 68, 56, 76], 0],
        [['Adam','Brian','Carla','Dinesh','Elena','Farah'], [85, 73, 79, 73, 62, 78], 0],
        [['Amina','Devon','Keisha','Liam','Priya','Tariq'], [81, 69, 77, 69, 57, 73], 0],
        [['Sasha','Marcus','Anika','Caleb','Maya','Andre'], [94, 82, 86, 82, 70, 90], 0],
        [['Betty','Jon','Avi','Ela','Sunil','Rani'], [75, 62, 70, 62, 54, 67], 0],
        [['Zoe','Ryan','Nisha','Shane','Tanya','Kyle'], [89, 77, 84, 77, 65, 82], 0],
        [['Aiden','Brent','Colin','Darius','Justin','Omari'], [90, 78, 85, 78, 67, 82], 0],
        [['Meera','Jordan','Suresh','Trevor','Kevon','Shania'], [79, 65, 73, 65, 60, 72], 0],
        [['Kieran', 'Kael', 'Sara', 'Brianna', 'Omari', 'Aiden'], [54, 71, 104, 88, 86, 71], 0],
        [['Jasmine', 'Alyssa', 'Ian', 'Sarah', 'Nadia', 'Jack'], [85, 51, 77, 66, 66, 87], 2],
        [['Kieran', 'Daniella', 'Meera', 'Ethan', 'Sophia', 'Omar'], [86, 75, 50, 76, 58, 75], 1],
        [['Zane', 'Neil', 'Carl', 'Rhea', 'Elijah', 'Ben'], [51, 83, 86, 73, 80, 83], 0],
        [['Malik', 'Isaac', 'Emma', 'Susan', 'Paula', 'Kael'], [61, 97, 92, 97, 55, 54], 0],
        [['Paula', 'Varun', 'Alana', 'Dinesh', 'Kieran', 'Faith'], [74, 101, 74, 77, 89, 59], 5],
        [['Amy', 'Abigail', 'Ria', 'Leo', 'David', 'Lucas'], [85, 59, 57, 104, 85, 60], 0],
        [['Damian', 'Isaac', 'Joel', 'Dina', 'Matthew', 'Camille'], [78, 61, 96, 78, 67, 52], 4],
        [['Brandon', 'Ken', 'Zachary', 'Veda', 'Darius', 'Marcus'], [54, 83, 60, 60, 63, 94], 5],
        [['Sita', 'Leo', 'Caleb', 'Sasha', 'Jalen', 'Ravi'], [104, 67, 56, 67, 96, 90], 5],
        [['Elena', 'Jordan', 'Marcus', 'Devon', 'Ben', 'Pia'], [105, 73, 75, 75, 84, 92], 4],
        [['Pia', 'Rohan', 'Max', 'Damian', 'Meera', 'Tariq'], [72, 73, 77, 80, 75, 73], 3],
        [['Sophia', 'Suresh', 'Fay', 'Dylan', 'Gabriel', 'Matthew'], [60, 93, 93, 75, 70, 59], 0],
        [['Dina', 'Isaiah', 'Xavier', 'Luke', 'Amy', 'Jaden'], [86, 93, 93, 66, 99, 79], 0],
        [['Allan', 'Keisha', 'Neil', 'Arjun', 'Veda', 'Sade'], [101, 91, 68, 83, 91, 64], 3],
        [['Khloe', 'Amy', 'Malik', 'Rhea', 'Samuel', 'Daniel'], [81, 74, 75, 99, 99, 106], 4],
        [['Chloe', 'Lisa', 'Ethan', 'Tyler', 'Arjun', 'Brian'], [55, 73, 76, 93, 93, 78], 5],
        [['Kiran', 'Asha', 'Sofia', 'Avinash', 'Tia', 'Priya'], [95, 97, 98, 53, 87, 98], 3],
        [['Camille', 'Gabrielle', 'Emily', 'Eva', 'Alyssa', 'Sade'], [74, 52, 68, 70, 68, 112], 0],
        [['Eric', 'Tia', 'Liam', 'Max', 'Kael', 'Aiden'], [70, 77, 67, 79, 67, 60], 5],
        [['Sade', 'Jason', 'Amara', 'Nia', 'Jack', 'Arjun'], [99, 89, 56, 85, 85, 60], 0],
        [['Anjali', 'Kaitlyn', 'Akil', 'Amara', 'Aaliyah', 'Sade'], [65, 65, 53, 71, 70, 96], 4],
        [['Dominic', 'Cora', 'Xavier', 'Susan', 'Joshua', 'Dylan'], [53, 93, 76, 96, 62, 76], 3],
        [['Anika', 'Priya', 'Darius', 'Brianna', 'Mark', 'Jalen'], [52, 89, 50, 92, 92, 99], 5],
        [['Colin', 'Keisha', 'Jack', 'Susan', 'Faith', 'Kaitlyn'], [95, 83, 67, 83, 77, 99], 5],
        [['Vikram', 'Brianna', 'Gabriel', 'Samuel', 'Daniella', 'Liam'], [95, 80, 96, 81, 80, 114], 3],
        [['Brian', 'Arjun', 'Amina', 'Camille', 'Jonathan', 'Kyle'], [59, 59, 99, 103, 90, 70], 4],
        [['Krystal', 'Sarah', 'Jonathan', 'Sophia', 'Arjun', 'Amara'], [95, 51, 56, 60, 60, 104], 2],
        [['Gina', 'Ria', 'Hannah', 'Lina', 'Liam', 'Max'], [86, 93, 89, 94, 89, 77], 1],
        [['Darius', 'Olivia', 'Kaitlyn', 'Omari', 'Amy', 'Asha'], [60, 94, 94, 79, 68, 115], 0],
        [['Suresh', 'Eli', 'Sasha', 'Nia', 'Amy', 'Micah'], [94, 94, 50, 81, 68, 69], 3],
        [['Amara', 'Nathan', 'Rhea', 'Amy', 'Arianna', 'Tessa'], [62, 87, 105, 59, 69, 62], 4],
        [['Jack', 'Leah', 'Damian', 'Cora', 'Ravi', 'Micah'], [96, 74, 106, 74, 55, 81], 2],
        [['Nora', 'Alana', 'Tia', 'Raj', 'Ethan', 'Devon'], [91, 91, 97, 85, 86, 108], 5],
        [['Sara', 'Sita', 'Joel', 'Maya', 'Susan', 'Zachary'], [98, 100, 98, 65, 80, 57], 2],
        [['Keisha', 'Ben', 'Jack', 'Mia', 'Paula', 'Brian'], [73, 73, 61, 105, 82, 98], 4],
        [['Kayla', 'Meera', 'Eric', 'Justin', 'Gabrielle', 'Sasha'], [73, 97, 81, 81, 66, 100], 0],
        [['Nadia', 'Malik', 'Lucas', 'Arjun', 'Madison', 'Veda'], [57, 88, 95, 75, 75, 48], 1],
        [['Isaac', 'Eric', 'Vikram', 'Isabella', 'Marcus', 'Alana'], [70, 91, 78, 91, 95, 85], 5],
        [['Avinash', 'Liam', 'Lucas', 'Ravi', 'Ethan', 'Ryan'], [65, 59, 102, 94, 94, 60], 1],
        [['Tyler', 'Raj', 'Akil', 'Arianna', 'Anthony', 'Cora'], [93, 77, 93, 88, 104, 79], 5],
        [['Jordan', 'Samuel', 'Jalen', 'Shane', 'Amy', 'Rani'], [87, 65, 73, 72, 81, 72], 1],
        [['Sarah', 'Aaron', 'Nora', 'Aiden', 'Lina', 'Jaden'], [72, 69, 54, 74, 69, 106], 2],
        [['Varun', 'Sade', 'Faith', 'Malik', 'Kael', 'Farah'], [71, 66, 100, 54, 71, 112], 3],
        [['Dinesh', 'Leah', 'Micah', 'Kael', 'Samuel', 'Suresh'], [65, 96, 70, 64, 65, 66], 1],
      ],
      render([names, hts, leaveIdx]) {
        const counts = {};
        hts.forEach((h) => { counts[h] = (counts[h] || 0) + 1; });
        const mode = Number(Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]);
        const sum6 = hts.reduce((a, b) => a + b, 0);
        const mean6 = Number((sum6 / 6).toFixed(2));
        const sum5 = sum6 - hts[leaveIdx];
        const mean5 = Number((sum5 / 5).toFixed(2));
        return {
          promptHtml: `<p class="q-text">The heights of a group of students in Standard 1 are given in the table below.</p>
            <table class="exam-table" style="width:94%;">
              <tr><th>Name of Student</th>${names.map((n) => `<td>${n}</td>`).join('')}</tr>
              <tr><th>Height (cm)</th>${hts.map((h) => `<td>${h}</td>`).join('')}</tr>
            </table>
            <p class="q-text" style="margin-top:8px;">(a) What is the modal height? <i>(1 mark)</i></p>
            <p class="q-text">(b) Calculate the mean height of the group. <i>(2 marks)</i></p>
            <p class="q-text">(c) ${names[leaveIdx]} left the group. What is the mean height of the new group? <i>(2 marks)</i></p>`,
          diagramHtml: '',
          answer: { a: mode, b: mean6, c: mean5 },
          solutionHtml: `<b>Answer: (a) ${mode} cm, (b) ${mean6} cm, (c) ${mean5} cm</b> — (a) ${mode} cm appears twice (most frequent). (b) Total = ${hts.join(' + ')} = ${sum6} cm; Mean = ${sum6} &divide; 6 = <b>${mean6} cm</b>. (c) New total = ${sum6} &minus; ${hts[leaveIdx]} = ${sum5} cm; New mean = ${sum5} &divide; 5 = <b>${mean5} cm</b>.`,
        };
      },
    },
  ],
};
