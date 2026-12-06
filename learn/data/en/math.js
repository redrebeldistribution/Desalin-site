DATA.math = {
  units: [
    {
      id: "m1",
      t: "Direct and inverse proportion",
      s: "When one quantity changes, how does the other change?",
      goals: [
        "I can tell whether two quantities are in direct or inverse proportion.",
        "I can solve proportion problems with the unitary method and bar models.",
        "I can write and use y = kx and xy = k."
      ],
      body: `<p><b>Direct proportion:</b> when one quantity doubles, the other doubles too. If 1 notebook costs 30 gourdes, 2 cost 60, 3 cost 90. The ratio y ÷ x stays the same. We write <b>y = kx</b>, where k is the constant of proportionality.</p>
<p><b>Inverse proportion:</b> when one quantity doubles, the other is halved. More workers finish a job in fewer days. The product x × y stays the same. We write <b>xy = k</b>, or y = k ÷ x.</p>
<h4>Concrete → pictorial: the bar model</h4>
<p>5 notebooks cost 150 gourdes. Draw 5 equal boxes for the 5 notebooks:</p>
<div class="bar"><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span><span style="flex:1">30</span></div>
<p>5 parts = 150 G, so 1 part = 150 ÷ 5 = 30 G. Now 8 notebooks are 8 parts:</p>
<div class="bar"><span style="flex:5">5 parts = 150 G</span><span style="flex:3" class="b2">3 more parts = ?</span></div>
<div class="ex"><b>Example 1 (direct, unitary method).</b> 5 notebooks cost 150 G. Find the cost of 8 notebooks.<br>1 notebook: 150 ÷ 5 = 30 G.<br>8 notebooks: 8 × 30 = <b>240 G</b>.</div>
<div class="ex"><b>Example 2 (direct, formula).</b> y is directly proportional to x, and y = 12 when x = 3. Find y when x = 7.<br>y = kx → 12 = k × 3 → k = 4.<br>So y = 4x. When x = 7: y = 4 × 7 = <b>28</b>.</div>
<div class="ex"><b>Example 3 (inverse).</b> 6 workers build a wall in 10 days. How long would 4 workers take, working at the same rate?<br>Total work = 6 × 10 = 60 worker-days (this stays fixed).<br>4 workers: 60 ÷ 4 = <b>15 days</b>. Fewer workers → more days, as expected.</div>
<div class="ex"><b>Example 4 (inverse, formula).</b> y is inversely proportional to x, and y = 8 when x = 3. Find y when x = 6.<br>xy = k → k = 3 × 8 = 24.<br>When x = 6: y = 24 ÷ 6 = <b>4</b>.</div>
<div class="try"><b>Your turn.</b><br>(a) 3 kg of rice cost 225 G. 1 kg costs 225 ÷ 3 = ___ G, so 7 kg cost 7 × ___ = ___ G.<br>(b) A car travelling at 60 km/h takes 4 hours for a trip. The distance is 60 × 4 = ___ km. At 80 km/h it takes ___ ÷ 80 = ___ hours.
<details><summary>Answer</summary>(a) 75 G per kg; 7 × 75 = 525 G.<br>(b) 240 km; 240 ÷ 80 = 3 hours (inverse proportion: faster → less time).</details></div>
<div class="tip"><b>Common mistake:</b> using the direct method on an inverse problem. Before calculating, ask: "If one quantity goes up, does the other go up or down?" Up–up means direct (divide then multiply). Up–down means inverse (multiply to find the fixed total, then divide).</div>`,
      quiz: [
        ["4 m of cloth cost 200 G. How much do 10 m cost?", ["400 G", "500 G", "800 G", "2 000 G"], 1, "1 m costs 200 ÷ 4 = 50 G, so 10 m cost 10 × 50 = 500 G."],
        ["8 taps fill a tank in 6 hours. How long do 12 taps take?", ["9 hours", "3 hours", "4 hours", "8 hours"], 2, "Inverse proportion: 8 × 6 = 48 tap-hours; 48 ÷ 12 = 4 hours. More taps, less time."],
        ["Which equation shows direct proportion between x and y?", ["y = x + 5", "xy = 5", "y = 5x", "y = 5 ÷ x"], 2, "Direct proportion has the form y = kx. Here k = 5. xy = 5 and y = 5 ÷ x are inverse proportion."],
        ["y is inversely proportional to x, and y = 6 when x = 4. Find y when x = 8.", ["12", "10", "2", "3"], 3, "k = xy = 4 × 6 = 24. When x = 8, y = 24 ÷ 8 = 3. x doubled, so y halved."],
        ["y is directly proportional to x, and y = 15 when x = 5. Find y when x = 9.", ["27", "19", "45", "1.8"], 0, "k = 15 ÷ 5 = 3, so y = 3x = 3 × 9 = 27."]
      ],
      explain: "Explain, with your own example from daily life, the difference between direct and inverse proportion. How can you tell which one a problem is about?"
    },
    {
      id: "m2",
      t: "Expansion and factorisation",
      s: "Opening and closing brackets in algebra",
      goals: [
        "I can expand products such as (x + 3)(x + 5), (a + b)², (a − b)² and (a + b)(a − b).",
        "I can factorise a² − b² and simple quadratics x² + bx + c.",
        "I can use these identities to calculate quickly."
      ],
      body: `<p><b>Expanding</b> means removing brackets by multiplying. <b>Factorising</b> is the reverse: writing an expression as a product of brackets.</p>
<h4>Concrete → pictorial: an area picture</h4>
<p>A square of side (a + b) can be cut into 4 pieces:</p>
<table><tr><th></th><th>a</th><th>b</th></tr><tr><th>a</th><td>a²</td><td>ab</td></tr><tr><th>b</th><td>ab</td><td>b²</td></tr></table>
<p>Adding the pieces gives the first identity. The three special products are:</p>
<ul><li>(a + b)² = a² + 2ab + b²</li><li>(a − b)² = a² − 2ab + b²</li><li>(a + b)(a − b) = a² − b² (difference of two squares)</li></ul>
<div class="ex"><b>Example 1 (expand).</b> Expand (x + 3)(x + 5).<br>Multiply each term in the first bracket by each term in the second:<br>x × x + x × 5 + 3 × x + 3 × 5 = x² + 5x + 3x + 15 = <b>x² + 8x + 15</b>.</div>
<div class="ex"><b>Example 2 (special product).</b> Expand (2x − 1)².<br>Use (a − b)² = a² − 2ab + b² with a = 2x and b = 1:<br>(2x)² − 2(2x)(1) + 1² = <b>4x² − 4x + 1</b>.</div>
<div class="ex"><b>Example 3 (quick calculation).</b> Find 99² without a calculator.<br>99² = (100 − 1)² = 10 000 − 200 + 1 = <b>9 801</b>.</div>
<div class="ex"><b>Example 4 (factorise x² + bx + c).</b> Factorise x² − x − 6.<br>Find two numbers that multiply to −6 and add to −1: they are −3 and +2.<br>x² − x − 6 = <b>(x − 3)(x + 2)</b>. Check: x² + 2x − 3x − 6 = x² − x − 6 ✓.</div>
<div class="ex"><b>Example 5 (difference of squares).</b> Factorise x² − 25.<br>x² − 25 = x² − 5² = <b>(x + 5)(x − 5)</b>.</div>
<div class="try"><b>Your turn.</b><br>(a) Expand (x + 4)² = x² + 2(x)(___) + ___ = ___.<br>(b) Factorise x² + 5x + 6: two numbers with product 6 and sum 5 are ___ and ___, so x² + 5x + 6 = (x + ___)(x + ___).
<details><summary>Answer</summary>(a) x² + 8x + 16.<br>(b) 2 and 3, so (x + 2)(x + 3).</details></div>
<div class="tip"><b>Common mistake:</b> writing (a + b)² = a² + b². This forgets the two middle pieces ab + ab. Check with numbers: (2 + 3)² = 25, but 2² + 3² = 13.</div>`,
      quiz: [
        ["Expand (x + 2)(x + 6).", ["x² + 12", "x² + 8x + 12", "x² + 8x + 8", "x² + 12x + 8"], 1, "x² + 6x + 2x + 12 = x² + 8x + 12."],
        ["Expand (x − 5)².", ["x² − 25", "x² + 25", "x² − 10x − 25", "x² − 10x + 25"], 3, "(a − b)² = a² − 2ab + b²: x² − 10x + 25. The last term is (−5)² = +25."],
        ["Factorise x² − 9.", ["(x + 3)(x − 3)", "(x − 3)²", "(x + 9)(x − 1)", "x(x − 9)"], 0, "x² − 9 = x² − 3², a difference of two squares: (x + 3)(x − 3)."],
        ["Factorise x² + x − 12.", ["(x − 4)(x + 3)", "(x + 6)(x − 2)", "(x + 4)(x − 3)", "(x + 12)(x − 1)"], 2, "We need product −12 and sum +1: +4 and −3. (x + 4)(x − 3) = x² − 3x + 4x − 12 = x² + x − 12."],
        ["Use a² − b² = (a + b)(a − b) to find 101² − 99².", ["2", "200", "4", "400"], 3, "(101 + 99)(101 − 99) = 200 × 2 = 400."]
      ],
      explain: "Draw the area picture for (x + 3)² and use it to explain why the answer is x² + 6x + 9 and not x² + 9."
    },
    {
      id: "m3",
      t: "Algebraic fractions and changing the subject",
      s: "Simplify, add and rearrange formulas",
      goals: [
        "I can simplify algebraic fractions by cancelling common factors.",
        "I can add, subtract, multiply and divide simple algebraic fractions.",
        "I can make a chosen letter the subject of a formula."
      ],
      body: `<p>An <b>algebraic fraction</b> has letters in it, like x/3 or (x + 2)/(x − 1). It follows the same rules as number fractions. To simplify, factorise first, then cancel <b>common factors</b>.</p>
<p>To <b>change the subject</b> of a formula, do the same operation to both sides, step by step, until the chosen letter is alone. Think of "undoing" what was done to that letter, in reverse order.</p>
<div class="ex"><b>Example 1 (simplify).</b> Simplify (x² − 9)/(x² + 3x).<br>Factorise top and bottom: (x + 3)(x − 3) / [x(x + 3)].<br>Cancel the common factor (x + 3): <b>(x − 3)/x</b>.</div>
<div class="ex"><b>Example 2 (add).</b> Simplify x/2 + (x + 1)/3.<br>Common denominator 6: 3x/6 + 2(x + 1)/6 = (3x + 2x + 2)/6 = <b>(5x + 2)/6</b>.</div>
<div class="ex"><b>Example 3 (multiply).</b> Simplify (2a/b) × (b²/(4a)).<br>Multiply: 2ab²/(4ab). Cancel 2, a and b: <b>b/2</b>.</div>
<div class="ex"><b>Example 4 (change the subject).</b> Make t the subject of v = u + at.<br>Subtract u: v − u = at.<br>Divide by a: <b>t = (v − u)/a</b>.</div>
<div class="ex"><b>Example 5 (temperature).</b> F = 9C/5 + 32. Make C the subject.<br>Subtract 32: F − 32 = 9C/5.<br>Multiply by 5: 5(F − 32) = 9C.<br>Divide by 9: <b>C = 5(F − 32)/9</b>. Check: F = 212 gives C = 5 × 180 ÷ 9 = 100 ✓.</div>
<div class="try"><b>Your turn.</b><br>(a) Make h the subject of A = ½bh. Multiply both sides by 2: 2A = ___. Divide by b: h = ___.<br>(b) Simplify (4x + 8)/(x + 2). Factorise the top: 4(___). Cancel: ___.
<details><summary>Answer</summary>(a) 2A = bh, so h = 2A/b.<br>(b) 4(x + 2)/(x + 2) = 4.</details></div>
<div class="tip"><b>Common mistake:</b> cancelling terms instead of factors. (x + 3)/3 is NOT x: the 3 on top is added, not multiplied. Test with x = 6: (6 + 3)/3 = 3, not 6. Only cancel something that multiplies the whole top and the whole bottom.</div>`,
      quiz: [
        ["Simplify 12x³/(4x).", ["3x²", "8x²", "3x³", "3x"], 0, "12 ÷ 4 = 3 and x³ ÷ x = x², so 3x²."],
        ["Simplify a/2 + a/5.", ["2a/7", "a/7", "7a/10", "a²/10"], 2, "Common denominator 10: 5a/10 + 2a/10 = 7a/10."],
        ["Make x the subject of y = 3x − 6.", ["x = (y − 6)/3", "x = (y + 6)/3", "x = 3y + 6", "x = y/3 − 6"], 1, "Add 6: y + 6 = 3x. Divide by 3: x = (y + 6)/3."],
        ["Simplify (x² − 16)/(x − 4).", ["x − 4", "x − 16", "x + 16", "x + 4"], 3, "x² − 16 = (x + 4)(x − 4). Cancel (x − 4) to get x + 4."],
        ["The perimeter of a rectangle is P = 2(l + w). Make w the subject.", ["w = P − 2l", "w = P/2 − l", "w = (P − l)/2", "w = 2P − l"], 1, "Divide by 2: P/2 = l + w. Subtract l: w = P/2 − l."]
      ],
      explain: "Explain why you may cancel (x + 2) in 4(x + 2)/(x + 2) but you may not cancel the 2 in (x + 2)/2."
    },
    {
      id: "m4",
      t: "Simultaneous linear equations",
      s: "Two equations, two unknowns, one solution",
      goals: [
        "I can solve a pair of linear equations by elimination and by substitution.",
        "I can turn a word problem into two equations, using a bar model to help.",
        "I can check my solution in both equations."
      ],
      body: `<p>Two equations with two unknowns (x and y) are <b>simultaneous</b> when the same values of x and y must make both true. On a graph, the solution is the point where the two lines cross.</p>
<p><b>Elimination:</b> add or subtract the equations so one letter disappears. <b>Substitution:</b> make one letter the subject of one equation, then put it into the other.</p>
<h4>Concrete → pictorial: bar model</h4>
<p>Two numbers add up to 50. One is 12 more than the other. Draw them:</p>
<div class="bar"><span style="flex:19">small</span></div>
<div class="bar"><span style="flex:19">small</span><span style="flex:12" class="b2">12</span></div>
<p>Both bars together = 50. Remove the 12: 2 equal parts = 38, so 1 part = 19. The numbers are <b>19 and 31</b>. In algebra: x + y = 50 and y − x = 12.</p>
<div class="ex"><b>Example 1 (elimination).</b> Solve x + y = 10 and x − y = 4.<br>Add the equations: 2x = 14, so x = 7.<br>Put x = 7 in the first: 7 + y = 10, so y = 3.<br><b>x = 7, y = 3.</b> Check: 7 − 3 = 4 ✓.</div>
<div class="ex"><b>Example 2 (substitution).</b> Solve y = 2x + 1 and 3x + y = 16.<br>Replace y in the second equation: 3x + (2x + 1) = 16 → 5x + 1 = 16 → 5x = 15 → x = 3.<br>Then y = 2(3) + 1 = 7. <b>x = 3, y = 7.</b> Check: 9 + 7 = 16 ✓.</div>
<div class="ex"><b>Example 3 (multiply first).</b> Solve 2x + 3y = 13 and x + 2y = 8.<br>Multiply the second by 2: 2x + 4y = 16.<br>Subtract the first: (2x + 4y) − (2x + 3y) = 16 − 13, so y = 3.<br>Then x + 6 = 8, so x = 2. <b>x = 2, y = 3.</b> Check: 4 + 9 = 13 ✓.</div>
<div class="ex"><b>Example 4 (word problem).</b> A book costs 40 G more than a pen. 3 pens and 2 books cost 230 G. Find each price.<br>Bar model: each pen is 1 unit; each book is 1 unit + 40.</div>
<div class="bar"><span style="flex:3">pen</span><span style="flex:3">pen</span><span style="flex:3">pen</span><span style="flex:3">pen</span><span style="flex:4" class="b2">40</span><span style="flex:3">pen</span><span style="flex:4" class="b2">40</span></div>
<p>Total 230 G. Remove 2 × 40 = 80: 5 units = 150 G, so 1 unit = 30 G. A pen costs <b>30 G</b> and a book costs <b>70 G</b>. Check: 3 × 30 + 2 × 70 = 90 + 140 = 230 ✓.</p>
<div class="try"><b>Your turn.</b><br>(a) Solve x + y = 9 and 2x − y = 6. Add them: 3x = ___, so x = ___ and y = ___.<br>(b) Adult tickets cost 100 G and child tickets cost 50 G. 8 tickets cost 600 G. Let a = adults, c = children: a + c = 8 and 100a + 50c = 600. Find a and c.
<details><summary>Answer</summary>(a) 3x = 15, x = 5, y = 4.<br>(b) Divide the second equation by 50: 2a + c = 12. Subtract a + c = 8: a = 4, so c = 4. Check: 400 + 200 = 600 ✓.</details></div>
<div class="tip"><b>Common mistake:</b> sign errors when subtracting equations. Subtract every term, including the right-hand side: (2x + 4y) − (2x + 3y) = y, and 16 − 13 = 3. Always check your answer in BOTH original equations.</div>`,
      quiz: [
        ["Solve x + y = 12 and x − y = 2.", ["x = 5, y = 7", "x = 7, y = 5", "x = 6, y = 6", "x = 10, y = 2"], 1, "Add: 2x = 14, x = 7. Then y = 12 − 7 = 5. Check: 7 − 5 = 2 ✓."],
        ["Solve y = x + 3 and 2x + y = 18.", ["x = 5, y = 8", "x = 8, y = 5", "x = 6, y = 9", "x = 3, y = 6"], 0, "Substitute: 2x + x + 3 = 18, so 3x = 15, x = 5, y = 8."],
        ["Two numbers have a sum of 40 and a difference of 8. What is the larger number?", ["16", "20", "24", "32"], 2, "Bar model: 2 small parts + 8 = 40, so a small part = 16 and the larger number = 16 + 8 = 24."],
        ["Solve 3x + 2y = 16 and x + 2y = 8.", ["x = 2, y = 4", "x = 3, y = 3.5", "x = 4, y = 4", "x = 4, y = 2"], 3, "Subtract: 2x = 8, x = 4. Then 4 + 2y = 8, y = 2. Check: 12 + 4 = 16 ✓."],
        ["2 mangoes and 1 pineapple cost 110 G. 1 mango and 1 pineapple cost 80 G. How much is a pineapple?", ["30 G", "40 G", "50 G", "55 G"], 2, "Subtract: 1 mango = 110 − 80 = 30 G. So pineapple = 80 − 30 = 50 G."]
      ],
      explain: "Explain how a bar model and a pair of equations describe the same word problem. When would you choose elimination, and when substitution?"
    },
    {
      id: "m5",
      t: "Linear functions and graphs",
      s: "Gradient, intercept and the equation y = mx + c",
      goals: [
        "I can find the gradient of a line from two points.",
        "I can read m and c from y = mx + c and draw the line.",
        "I can use a linear graph to solve a real-life problem."
      ],
      body: `<p>A <b>linear function</b> gives a straight-line graph. Its equation is <b>y = mx + c</b>:</p>
<ul><li><b>m</b> is the <b>gradient</b> (steepness): gradient = change in y ÷ change in x = (y₂ − y₁)/(x₂ − x₁).</li><li><b>c</b> is the <b>y-intercept</b>: where the line crosses the y-axis (when x = 0).</li></ul>
<p>Positive gradient: the line goes up from left to right. Negative gradient: it goes down. Gradient 0: a horizontal line.</p>
<h4>Concrete → pictorial: a staircase</h4>
<p>Walk along the line: for every 1 step to the right, how many steps up? If you go 3 right and 6 up, the gradient is 6 ÷ 3 = 2.</p>
<div class="ex"><b>Example 1 (gradient and equation).</b> A line passes through (1, 3) and (4, 9). Find its equation.<br>Gradient m = (9 − 3)/(4 − 1) = 6/3 = 2.<br>y = 2x + c. Use (1, 3): 3 = 2 + c, so c = 1.<br>Equation: <b>y = 2x + 1</b>.</div>
<div class="ex"><b>Example 2 (drawing a line).</b> Draw y = −3x + 5.<br>m = −3 (goes down), c = 5. Make a table:<table><tr><th>x</th><td>0</td><td>1</td><td>2</td></tr><tr><th>y</th><td>5</td><td>2</td><td>−1</td></tr></table>Plot (0, 5), (1, 2), (2, −1) and join them with a ruler.</div>
<div class="ex"><b>Example 3 (real life).</b> A taxi charges 50 G to start plus 25 G per km. Cost C = 25d + 50.<br>Gradient 25 = cost per km; intercept 50 = starting charge.<br>For 6 km: C = 25 × 6 + 50 = <b>200 G</b>. On the graph, go up from d = 6 to the line, then across to C = 200.</div>
<div class="try"><b>Your turn.</b><br>(a) For y = 4x − 7, the gradient is ___ and the y-intercept is ___.<br>(b) A line passes through (0, 2) and (3, 8). Gradient = (8 − ___)/(3 − ___) = ___. Equation: y = ___.
<details><summary>Answer</summary>(a) Gradient 4, y-intercept −7.<br>(b) (8 − 2)/(3 − 0) = 2, and c = 2, so y = 2x + 2.</details></div>
<div class="tip"><b>Common mistake:</b> computing change in x ÷ change in y. The gradient is always "rise over run": change in <b>y</b> on top. Also keep the same order of points on top and bottom.</div>`,
      quiz: [
        ["What is the gradient of y = 5x − 2?", ["−2", "2", "5", "−5"], 2, "In y = mx + c the gradient is m, the number multiplying x: 5."],
        ["Find the gradient of the line through (2, 1) and (6, 9).", ["1/2", "2", "4", "8"], 1, "(9 − 1)/(6 − 2) = 8/4 = 2."],
        ["What is the y-intercept of y = −2x + 7?", ["7", "−2", "2", "−7"], 0, "c = 7: the line crosses the y-axis at (0, 7)."],
        ["Which is the equation of the line with gradient 3 and y-intercept −4?", ["y = −4x + 3", "y = 3x + 4", "y = 3x − 4", "y = 4x − 3"], 2, "y = mx + c with m = 3 and c = −4 gives y = 3x − 4."],
        ["Which point lies on the line y = 3x + 1?", ["(1, 3)", "(0, 3)", "(3, 9)", "(2, 7)"], 3, "Put x = 2: 3 × 2 + 1 = 7. The other points do not satisfy the equation."]
      ],
      explain: "Explain what m and c mean in the taxi formula C = 25d + 50. What would the graph look like if the taxi had no starting charge?"
    },
    {
      id: "m6",
      t: "Quadratic equations and graphs",
      s: "Solve by factorising and sketch y = ax² + bx + c",
      goals: [
        "I can solve a quadratic equation by factorising.",
        "I can find the roots, axis of symmetry and turning point of a quadratic graph.",
        "I can tell whether a parabola opens up or down from the sign of a."
      ],
      body: `<p>A <b>quadratic equation</b> has an x² term, like x² − 5x + 6 = 0. To solve it by factorising we use the <b>zero product rule</b>: if A × B = 0, then A = 0 or B = 0.</p>
<p>The graph of <b>y = ax² + bx + c</b> is a curve called a <b>parabola</b>.</p>
<ul><li>If a &gt; 0 it is U-shaped and has a <b>minimum</b> point. If a &lt; 0 it is ∩-shaped and has a <b>maximum</b> point.</li><li>The <b>roots</b> are where it crosses the x-axis (y = 0).</li><li>The <b>axis of symmetry</b> is the vertical line halfway between the roots.</li><li>The <b>turning point</b> lies on the axis of symmetry.</li></ul>
<div class="ex"><b>Example 1.</b> Solve x² − 5x + 6 = 0.<br>Factorise: (x − 2)(x − 3) = 0.<br>So x − 2 = 0 or x − 3 = 0: <b>x = 2 or x = 3</b>.</div>
<div class="ex"><b>Example 2.</b> Solve x² = 4x.<br>Bring everything to one side: x² − 4x = 0.<br>Factorise: x(x − 4) = 0, so <b>x = 0 or x = 4</b>.<br>(Do not divide by x: you would lose the root x = 0.)</div>
<div class="ex"><b>Example 3 (graph).</b> Sketch y = x² − 2x − 3.<br>Table of values:<table><tr><th>x</th><td>−2</td><td>−1</td><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td></tr><tr><th>y</th><td>5</td><td>0</td><td>−3</td><td>−4</td><td>−3</td><td>0</td><td>5</td></tr></table>Roots: x² − 2x − 3 = (x − 3)(x + 1) = 0, so x = 3 or x = −1.<br>Axis of symmetry: x = (−1 + 3) ÷ 2 = 1.<br>Turning point: y = 1 − 2 − 3 = −4, so <b>(1, −4)</b>, a minimum because a = 1 &gt; 0.<br>y-intercept: (0, −3). Notice the y-values are symmetric about x = 1.</div>
<div class="try"><b>Your turn.</b><br>(a) Solve x² + x − 12 = 0. Factorise: (x + ___)(x − ___) = 0, so x = ___ or x = ___.<br>(b) For y = x² − 6x + 8: roots x = ___ and x = ___; axis of symmetry x = ___; turning point (___, ___).
<details><summary>Answer</summary>(a) (x + 4)(x − 3) = 0, so x = −4 or x = 3.<br>(b) (x − 2)(x − 4) = 0: roots 2 and 4; axis x = 3; y = 9 − 18 + 8 = −1, so turning point (3, −1).</details></div>
<div class="tip"><b>Common mistake:</b> trying to factorise before the equation equals 0. For x² + x = 6, first write x² + x − 6 = 0, then (x + 3)(x − 2) = 0. The zero product rule only works when one side is 0.</div>`,
      quiz: [
        ["Solve x² − 7x + 10 = 0.", ["x = −2 or x = −5", "x = 2 or x = 5", "x = 1 or x = 10", "x = 7 or x = 10"], 1, "(x − 2)(x − 5) = 0, so x = 2 or x = 5. Check: 4 − 14 + 10 = 0 ✓."],
        ["Solve x² = 9x.", ["x = 9", "x = 3 or x = −3", "x = 0 or x = 9", "x = 0 or x = −9"], 2, "x² − 9x = 0 → x(x − 9) = 0 → x = 0 or x = 9. Dividing by x would lose x = 0."],
        ["A parabola crosses the x-axis at x = −2 and x = 6. What is its axis of symmetry?", ["x = 2", "x = 4", "x = −2", "x = 8"], 0, "Halfway between the roots: (−2 + 6) ÷ 2 = 2."],
        ["Describe the graph of y = −x² + 4.", ["U shape, minimum at (0, 4)", "U shape, minimum at (0, −4)", "a straight line", "∩ shape, maximum at (0, 4)"], 3, "a = −1 is negative, so it opens downward with a maximum. At x = 0, y = 4."],
        ["What is the turning point of y = x² − 4x + 3?", ["(1, 0)", "(2, 3)", "(2, −1)", "(−2, 15)"], 2, "Roots: (x − 1)(x − 3), so 1 and 3; axis x = 2; y = 4 − 8 + 3 = −1. Turning point (2, −1)."]
      ],
      explain: "Explain why x² = 4x has two solutions, and why dividing both sides by x gives the wrong answer."
    },
    {
      id: "m7",
      t: "Pythagoras' theorem",
      s: "The rule for right-angled triangles, and its converse",
      goals: [
        "I can use Pythagoras' theorem to find a missing side of a right-angled triangle.",
        "I can use the converse to test whether a triangle is right-angled.",
        "I can solve real-life problems with Pythagoras' theorem."
      ],
      body: `<p>In a right-angled triangle, the longest side is the <b>hypotenuse</b>. It is opposite the right angle. If the hypotenuse is c and the other two sides are a and b:</p>
<p><b>a² + b² = c²</b></p>
<h4>Concrete → pictorial</h4>
<p>Draw a triangle with sides 3 cm and 4 cm around a right angle. Measure the third side: 5 cm. Build a square on each side: 3² = 9, 4² = 16, 5² = 25. And 9 + 16 = 25: the two small squares together fill the big one.</p>
<p><b>Converse:</b> if a² + b² = c² for the sides of a triangle (c the longest), then the triangle has a right angle. Builders use 3-4-5 ropes to make square corners.</p>
<div class="ex"><b>Example 1 (find the hypotenuse).</b> The two shorter sides are 6 cm and 8 cm.<br>c² = 6² + 8² = 36 + 64 = 100, so c = √100 = <b>10 cm</b>.</div>
<div class="ex"><b>Example 2 (find a shorter side).</b> The hypotenuse is 13 cm and one side is 5 cm.<br>a² = 13² − 5² = 169 − 25 = 144, so a = √144 = <b>12 cm</b>.</div>
<div class="ex"><b>Example 3 (ladder).</b> A 5 m ladder leans against a wall. Its foot is 1.4 m from the wall. How high up the wall does it reach?<br>h² = 5² − 1.4² = 25 − 1.96 = 23.04, so h = √23.04 = <b>4.8 m</b>.</div>
<div class="ex"><b>Example 4 (converse).</b> Is a triangle with sides 7, 24 and 25 right-angled?<br>7² + 24² = 49 + 576 = 625 = 25². <b>Yes.</b><br>Sides 6, 7, 9: 36 + 49 = 85, but 9² = 81. 85 ≠ 81, so <b>no</b>.</div>
<div class="try"><b>Your turn.</b><br>(a) The shorter sides are 9 cm and 12 cm. c² = ___ + ___ = ___, so c = ___ cm.<br>(b) A rectangular screen is 40 cm wide and 30 cm high. How long is its diagonal?
<details><summary>Answer</summary>(a) 81 + 144 = 225, c = 15 cm.<br>(b) 40² + 30² = 1 600 + 900 = 2 500, so the diagonal is 50 cm.</details></div>
<div class="tip"><b>Common mistake:</b> adding when you should subtract. To find the hypotenuse, ADD the squares. To find a shorter side, SUBTRACT from the hypotenuse squared. Check: the hypotenuse must be the longest side.</div>`,
      quiz: [
        ["The two shorter sides of a right-angled triangle are 5 cm and 12 cm. Find the hypotenuse.", ["7 cm", "17 cm", "13 cm", "169 cm"], 2, "c² = 25 + 144 = 169, so c = 13 cm."],
        ["The hypotenuse is 10 cm and one side is 6 cm. Find the other side.", ["8 cm", "4 cm", "16 cm", "√136 cm"], 0, "a² = 100 − 36 = 64, so a = 8 cm. Subtract, because we want a shorter side."],
        ["Which set of sides makes a right-angled triangle?", ["4, 5, 6", "5, 6, 8", "2, 3, 4", "8, 15, 17"], 3, "8² + 15² = 64 + 225 = 289 = 17². The others fail, e.g. 25 + 36 = 61 ≠ 64."],
        ["A rectangular field is 24 m long and 7 m wide. How long is its diagonal?", ["31 m", "25 m", "17 m", "√527 m"], 1, "24² + 7² = 576 + 49 = 625, and √625 = 25 m."],
        ["A 2.6 m ladder reaches 2.4 m up a wall. How far is its foot from the wall?", ["0.2 m", "3.5 m", "1 m", "5 m"], 2, "2.6² − 2.4² = 6.76 − 5.76 = 1, and √1 = 1 m."]
      ],
      explain: "Explain how a builder could use a rope with knots at 3 m, 4 m and 5 m to check that a corner is square. Which theorem is this?"
    },
    {
      id: "m8",
      t: "Congruence and similarity",
      s: "Same shape and size, or same shape at a different scale",
      goals: [
        "I can tell congruent figures from similar figures.",
        "I can use a scale factor to find missing lengths in similar figures.",
        "I can use map scales and scale drawings."
      ],
      body: `<p><b>Congruent</b> figures have the same shape AND the same size. All corresponding sides and angles are equal. Tracing paper placed on one fits exactly on the other (you may turn or flip it). Two triangles are congruent if they match by SSS, SAS, ASA/AAS or RHS.</p>
<p><b>Similar</b> figures have the same shape but may be a different size. Corresponding angles are equal, and corresponding sides are in the same ratio. This ratio is the <b>scale factor</b> k = new length ÷ original length.</p>
<p>A <b>scale</b> such as 1 : 50 000 on a map means 1 cm on the map stands for 50 000 cm (= 500 m) in real life.</p>
<div class="ex"><b>Example 1 (similar triangles).</b> A triangle has sides 3 cm, 4 cm and 5 cm. A similar triangle has shortest side 9 cm. Find its other sides.<br>Scale factor k = 9 ÷ 3 = 3.<br>Other sides: 4 × 3 = <b>12 cm</b> and 5 × 3 = <b>15 cm</b>.</div>
<div class="ex"><b>Example 2 (map).</b> A map has scale 1 : 50 000. Two towns are 6 cm apart on the map.<br>Real distance = 6 × 50 000 = 300 000 cm = 3 000 m = <b>3 km</b>.<br>Going back: 7.5 km = 750 000 cm, and 750 000 ÷ 50 000 = <b>15 cm</b> on the map.</div>
<div class="ex"><b>Example 3 (shadows).</b> At the same time of day, a 2 m pole casts a 3 m shadow and a tree casts a 12 m shadow. The two triangles are similar.<br>k = 12 ÷ 3 = 4, so the tree is 2 × 4 = <b>8 m</b> tall.</div>
<div class="try"><b>Your turn.</b><br>(a) A plan has scale 1 : 200. A room measures 4.5 cm by 3 cm on the plan. Real size: 4.5 × 200 = ___ cm = ___ m, and 3 × 200 = ___ cm = ___ m.<br>(b) Rectangle A is 4 cm by 6 cm. Rectangle B is similar, with short side 10 cm. k = ___, so the long side is ___ cm.
<details><summary>Answer</summary>(a) 900 cm = 9 m and 600 cm = 6 m.<br>(b) k = 10 ÷ 4 = 2.5, long side = 6 × 2.5 = 15 cm.</details></div>
<div class="tip"><b>Common mistake:</b> matching the wrong sides. Pair shortest with shortest, longest with longest (or sides opposite equal angles). Also convert units carefully: 1 m = 100 cm and 1 km = 100 000 cm.</div>`,
      quiz: [
        ["Congruent figures have…", ["the same shape and the same size", "the same shape only", "the same size only", "the same perimeter only"], 0, "Congruent means identical in shape and size. Similar means same shape only."],
        ["A map has scale 1 : 25 000. Two places are 8 cm apart on the map. What is the real distance?", ["20 km", "2 km", "0.2 km", "200 km"], 1, "8 × 25 000 = 200 000 cm = 2 000 m = 2 km."],
        ["A 5 cm by 8 cm rectangle is enlarged so that the 5 cm side becomes 15 cm. What does the 8 cm side become?", ["18 cm", "16 cm", "24 cm", "40 cm"], 2, "k = 15 ÷ 5 = 3, so 8 × 3 = 24 cm. Adding 10 (to get 18) is wrong: similar shapes multiply."],
        ["Triangle A has angles 50°, 60° and 70°. Triangle B is similar to A. What are B's angles?", ["100°, 120°, 140°", "50°, 60°, 70°", "25°, 30°, 35°", "50°, 65°, 65°"], 1, "Similar figures have equal corresponding angles. Angles do not change with the scale factor (and they must add up to 180°)."],
        ["A plan has scale 1 : 100. A real wall is 6 m long. How long is it on the plan?", ["60 cm", "0.6 cm", "600 cm", "6 cm"], 3, "6 m = 600 cm, and 600 ÷ 100 = 6 cm."]
      ],
      explain: "Explain the difference between congruent and similar figures, with one example of each from around you (photos, maps, tiles…)."
    },
    {
      id: "m9",
      t: "Volume and surface area: pyramids, cones and spheres",
      s: "Measuring solids that come to a point or are round",
      goals: [
        "I can find the volume of a pyramid, a cone and a sphere.",
        "I can find the surface area of a pyramid, a cone and a sphere.",
        "I can choose between vertical height and slant height."
      ],
      body: `<p>Formulas (r = radius, h = vertical height, l = slant height):</p>
<table><tr><th>Solid</th><th>Volume</th><th>Surface area</th></tr>
<tr><td>Pyramid</td><td>⅓ × base area × h</td><td>base + area of all triangular faces</td></tr>
<tr><td>Cone</td><td>⅓πr²h</td><td>curved: πrl; total: πrl + πr²</td></tr>
<tr><td>Sphere</td><td>4/3 πr³</td><td>4πr²</td></tr></table>
<h4>Concrete → pictorial: why ⅓?</h4>
<p>Fill a cone with water or sand and pour it into a cylinder with the same base and height. It takes exactly 3 cones to fill the cylinder. So a cone is ⅓ of the cylinder: ⅓πr²h. The same is true for a pyramid and a prism.</p>
<p>For a cone, h, r and l form a right-angled triangle, so l² = r² + h² (Pythagoras).</p>
<div class="ex"><b>Example 1 (pyramid).</b> A square pyramid has base 6 cm by 6 cm and height 4 cm. The slant height of each triangular face is 5 cm (because 3² + 4² = 5²).<br>Volume = ⅓ × 36 × 4 = <b>48 cm³</b>.<br>Surface area = base + 4 triangles = 36 + 4 × (½ × 6 × 5) = 36 + 60 = <b>96 cm²</b>.</div>
<div class="ex"><b>Example 2 (cone).</b> A cone has r = 3 cm, h = 4 cm, so l = 5 cm.<br>Volume = ⅓ × π × 3² × 4 = 12π ≈ <b>37.7 cm³</b>.<br>Curved surface = π × 3 × 5 = 15π ≈ 47.1 cm². Total = 15π + 9π = 24π ≈ <b>75.4 cm²</b>.</div>
<div class="ex"><b>Example 3 (sphere).</b> A ball has radius 6 cm.<br>Volume = 4/3 × π × 6³ = 4/3 × π × 216 = 288π ≈ <b>904.8 cm³</b>.<br>Surface area = 4 × π × 6² = 144π ≈ <b>452.4 cm²</b>.</div>
<div class="try"><b>Your turn.</b><br>(a) A cone has r = 6 cm, h = 8 cm. Slant height l = √(36 + 64) = ___ cm. Volume = ⅓ × π × ___ × 8 = ___π cm³. Curved surface = π × 6 × ___ = ___π cm².<br>(b) A hemisphere (half a sphere) has radius 3 cm. Volume = ½ × 4/3 × π × 27 = ___π cm³.
<details><summary>Answer</summary>(a) l = 10 cm; volume = 96π ≈ 301.6 cm³; curved surface = 60π ≈ 188.5 cm².<br>(b) 18π ≈ 56.5 cm³.</details></div>
<div class="tip"><b>Common mistakes:</b> forgetting the ⅓ for pyramids and cones; using the slant height l in the volume formula (volume needs the vertical height h); writing cm² for a volume. Volume is in cm³, area in cm².</div>`,
      quiz: [
        ["A pyramid has base area 30 cm² and height 9 cm. What is its volume?", ["270 cm³", "135 cm³", "39 cm³", "90 cm³"], 3, "⅓ × 30 × 9 = 90 cm³. 270 forgets the ⅓."],
        ["Which formula gives the volume of a cone?", ["πr²h", "πrl", "⅓πr²h", "4/3 πr³"], 2, "A cone is one third of a cylinder with the same base and height: ⅓πr²h."],
        ["What is the surface area of a sphere of radius 3 cm?", ["36π cm²", "12π cm²", "9π cm²", "27π cm²"], 0, "4πr² = 4 × π × 9 = 36π cm²."],
        ["A cone has radius 5 cm and slant height 13 cm. What is its curved surface area?", ["25π cm²", "130π cm²", "169π cm²", "65π cm²"], 3, "πrl = π × 5 × 13 = 65π cm²."],
        ["A cone has radius 5 cm and slant height 13 cm. What is its volume?", ["325π cm³", "100π cm³", "300π cm³", "108⅓π cm³"], 1, "First h = √(13² − 5²) = √144 = 12 cm. Volume = ⅓ × π × 25 × 12 = 100π cm³. Using 13 instead of 12 gives the wrong 108⅓π."]
      ],
      explain: "Explain, using the experiment with sand or water, why the volume of a cone has ⅓ in its formula. Why do we need the vertical height and not the slant height?"
    },
    {
      id: "m10",
      t: "Statistics and probability",
      s: "Averages, diagrams and chance",
      goals: [
        "I can find the mean, median, mode and range of a data set.",
        "I can read and draw dot diagrams and stem-and-leaf diagrams.",
        "I can find the probability of a single event."
      ],
      body: `<p><b>Averages</b> describe the middle of the data:</p>
<ul><li><b>Mean</b> = sum of values ÷ number of values.</li><li><b>Median</b> = middle value after sorting (for an even count, the mean of the two middle values).</li><li><b>Mode</b> = most frequent value.</li><li><b>Range</b> = largest − smallest (it measures spread).</li></ul>
<div class="ex"><b>Example 1.</b> Quiz scores: 6, 9, 7, 9, 4, 8, 9, 6.<br>Sorted: 4, 6, 6, 7, 8, 9, 9, 9 (8 values).<br>Mean = 58 ÷ 8 = <b>7.25</b>. Median = (7 + 8) ÷ 2 = <b>7.5</b>. Mode = <b>9</b>. Range = 9 − 4 = <b>5</b>.</div>
<h4>Dot diagram</h4>
<p>Goals scored in 10 football matches: each • is one match.</p>
<table><tr><th>Goals</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Matches</th><td>• •</td><td>• • • •</td><td>• • •</td><td>•</td></tr></table>
<p>Mode = 1 goal. You can see the shape of the data at a glance.</p>
<div class="ex"><b>Example 2 (stem-and-leaf).</b> Ages of 10 people: 23, 25, 31, 34, 34, 38, 42, 45, 47, 51.<table><tr><th>Stem</th><th>Leaf</th></tr><tr><td>2</td><td>3 5</td></tr><tr><td>3</td><td>1 4 4 8</td></tr><tr><td>4</td><td>2 5 7</td></tr><tr><td>5</td><td>1</td></tr></table>Key: 2 | 3 means 23.<br>Median = (5th + 6th) ÷ 2 = (34 + 38) ÷ 2 = <b>36</b>. Mode = <b>34</b>. Range = 51 − 23 = <b>28</b>. Mean = 370 ÷ 10 = <b>37</b>.</div>
<h4>Probability</h4>
<p>For equally likely outcomes: <b>P(event) = number of favourable outcomes ÷ total number of outcomes</b>. A probability is between 0 (impossible) and 1 (certain). P(not A) = 1 − P(A).</p>
<div class="ex"><b>Example 3.</b> A bag has 3 red, 5 blue and 2 green marbles (10 in all). One is taken at random.<br>P(blue) = 5/10 = <b>1/2</b>. P(not green) = 8/10 = <b>4/5</b>.<br>A fair die is rolled: P(prime number) = P(2, 3 or 5) = 3/6 = <b>1/2</b>.</div>
<div class="try"><b>Your turn.</b><br>(a) Data: 12, 15, 15, 18, 20. Mean = ___ ÷ 5 = ___. Median = ___. Mode = ___. Range = ___.<br>(b) A letter is chosen at random from the word HAITI. P(I) = ___.
<details><summary>Answer</summary>(a) Mean = 80 ÷ 5 = 16; median 15; mode 15; range 8.<br>(b) 2 of the 5 letters are I, so P(I) = 2/5.</details></div>
<div class="tip"><b>Common mistake:</b> finding the median without sorting the data first. Always put the values in order. With an even number of values, take the mean of the two middle ones.</div>`,
      quiz: [
        ["What is the mean of 3, 5, 8, 10, 14?", ["10", "8", "5", "40"], 1, "Sum = 40, and 40 ÷ 5 = 8."],
        ["What is the median of 2, 9, 4, 7, 5, 8?", ["4.5", "5", "6", "7"], 2, "Sorted: 2, 4, 5, 7, 8, 9. The middle two are 5 and 7, so the median is 6."],
        ["What is the mode of 3, 4, 4, 6, 6, 6, 9?", ["4", "6", "5.4", "9"], 1, "6 appears three times, more than any other value."],
        ["A fair die is rolled. What is the probability of getting a number greater than 4?", ["1/6", "1/2", "2/3", "1/3"], 3, "Favourable outcomes: 5 and 6, so 2/6 = 1/3."],
        ["In a stem-and-leaf diagram with key 4 | 7 = 47, which values does the row 5 | 0 3 8 show?", ["50, 53, 58", "5, 0, 3, 8", "0.5, 0.3, 0.8", "5, 3, 8"], 0, "The stem gives the tens and each leaf gives the units: 50, 53 and 58."]
      ],
      explain: "Explain when the median is a better average than the mean. Make up a small data set with one very large value to show it."
    }
  ]
};
