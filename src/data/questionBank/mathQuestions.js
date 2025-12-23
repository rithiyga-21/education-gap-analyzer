/**
 * Mathematics Questions Database
 * Contains 45+ meticulously crafted questions across 5 topics:
 * - Algebra (15 questions) - High Priority
 * - Geometry (15 questions) - High Priority
 * - Arithmetic (10 questions) - High Priority
 * - Statistics (3 questions) - Medium Priority
 * - Calculus (3 questions) - Medium Priority
 * 
 * Difficulty distribution: 30% Easy, 50% Medium, 20% Hard
 */

export const mathQuestions = [
  // ============ ALGEBRA (High Priority) ============
  {
    id: 'math-alg-001',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Linear Equations',
    difficulty: 'easy',
    priority: 'high',
    question: 'Solve for x: 2x + 5 = 13',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 6'],
    correctAnswer: 1,
    explanation: 'Step 1: Subtract 5 from both sides: 2x + 5 - 5 = 13 - 5, so 2x = 8. Step 2: Divide both sides by 2: 2x/2 = 8/2, so x = 4. To verify: 2(4) + 5 = 8 + 5 = 13 ✓',
    keywords: ['linear equation', 'solve for x', 'algebra basics'],
    learningLinks: [
      { title: 'Khan Academy - Linear Equations', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:solve-equations-inequalities' },
      { title: 'Solving Equations Tutorial', url: 'https://www.youtube.com/watch?v=Qyd_v3DGzTM' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-002',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Quadratic Equations',
    difficulty: 'medium',
    priority: 'high',
    question: 'What are the solutions to x² - 5x + 6 = 0?',
    options: ['x = 1 and x = 6', 'x = 2 and x = 3', 'x = -2 and x = -3', 'x = 0 and x = 5'],
    correctAnswer: 1,
    explanation: 'Factor the quadratic: x² - 5x + 6 = (x - 2)(x - 3) = 0. Set each factor to zero: x - 2 = 0 gives x = 2, and x - 3 = 0 gives x = 3. Verify: 2² - 5(2) + 6 = 4 - 10 + 6 = 0 ✓ and 3² - 5(3) + 6 = 9 - 15 + 6 = 0 ✓',
    keywords: ['quadratic equation', 'factoring', 'roots', 'solutions'],
    learningLinks: [
      { title: 'Khan Academy - Quadratics', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratic-functions-equations' },
      { title: 'Factoring Quadratics', url: 'https://www.youtube.com/watch?v=eF6zYNzlZKQ' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-003',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Exponents',
    difficulty: 'easy',
    priority: 'high',
    question: 'Simplify: 2³ × 2⁴',
    options: ['2⁷', '2¹²', '4⁷', '2¹'],
    correctAnswer: 0,
    explanation: 'When multiplying powers with the same base, add the exponents: 2³ × 2⁴ = 2^(3+4) = 2⁷ = 128. This is the Product Rule of Exponents: aᵐ × aⁿ = a^(m+n).',
    keywords: ['exponents', 'product rule', 'powers', 'simplify'],
    learningLinks: [
      { title: 'Exponent Rules', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:rational-exponents-radicals' },
      { title: 'Laws of Exponents', url: 'https://www.youtube.com/watch?v=kITJ6qH7jS0' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-004',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Systems of Equations',
    difficulty: 'medium',
    priority: 'high',
    question: 'Solve the system: x + y = 10 and x - y = 4. What is x?',
    options: ['x = 3', 'x = 5', 'x = 7', 'x = 8'],
    correctAnswer: 2,
    explanation: 'Add the equations: (x + y) + (x - y) = 10 + 4, which gives 2x = 14, so x = 7. Substitute back: 7 + y = 10, so y = 3. Verify: 7 + 3 = 10 ✓ and 7 - 3 = 4 ✓. This is the elimination method.',
    keywords: ['systems of equations', 'elimination', 'simultaneous equations'],
    learningLinks: [
      { title: 'Systems of Equations', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:systems-of-equations' },
      { title: 'Elimination Method', url: 'https://www.youtube.com/watch?v=vA-55wZtLeE' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-005',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Inequalities',
    difficulty: 'medium',
    priority: 'high',
    question: 'Solve: 3x - 7 > 8',
    options: ['x > 5', 'x > 3', 'x < 5', 'x > 15'],
    correctAnswer: 0,
    explanation: 'Step 1: Add 7 to both sides: 3x - 7 + 7 > 8 + 7, so 3x > 15. Step 2: Divide both sides by 3: x > 5. The solution set is all real numbers greater than 5, or (5, ∞) in interval notation.',
    keywords: ['inequalities', 'solve', 'greater than', 'number line'],
    learningLinks: [
      { title: 'Solving Inequalities', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:solve-equations-inequalities' },
      { title: 'Inequalities Tutorial', url: 'https://www.youtube.com/watch?v=xOxvyeSl0uA' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-006',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Polynomials',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the degree of the polynomial 4x³ + 2x² - 7x + 1?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 2,
    explanation: 'The degree of a polynomial is the highest power of the variable. In 4x³ + 2x² - 7x + 1, the highest power is 3 (from the term 4x³). Therefore, this is a third-degree polynomial, also called a cubic polynomial.',
    keywords: ['polynomial', 'degree', 'cubic', 'terms'],
    learningLinks: [
      { title: 'Polynomials Intro', url: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:poly-arithmetic' },
      { title: 'Understanding Polynomials', url: 'https://www.youtube.com/watch?v=Vm7H0VTlIco' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-007',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Functions',
    difficulty: 'medium',
    priority: 'high',
    question: 'If f(x) = 2x + 3, what is f(5)?',
    options: ['8', '10', '13', '15'],
    correctAnswer: 2,
    explanation: 'To evaluate f(5), substitute x = 5 into the function: f(5) = 2(5) + 3 = 10 + 3 = 13. Function notation f(x) means the output when x is the input. The function f(x) = 2x + 3 is a linear function with slope 2 and y-intercept 3.',
    keywords: ['function', 'evaluate', 'f(x)', 'substitution'],
    learningLinks: [
      { title: 'Functions Introduction', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions' },
      { title: 'Evaluating Functions', url: 'https://www.youtube.com/watch?v=kvGsIo1TmsM' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-008',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Quadratic Formula',
    difficulty: 'hard',
    priority: 'high',
    question: 'Using the quadratic formula, solve x² + 4x - 5 = 0. What are the solutions?',
    options: ['x = 1 and x = -5', 'x = -1 and x = 5', 'x = 2 and x = -3', 'x = -2 and x = 3'],
    correctAnswer: 0,
    explanation: 'Using x = (-b ± √(b²-4ac))/2a where a=1, b=4, c=-5: x = (-4 ± √(16+20))/2 = (-4 ± √36)/2 = (-4 ± 6)/2. So x = (-4+6)/2 = 1 or x = (-4-6)/2 = -5. Verify: 1² + 4(1) - 5 = 0 ✓ and (-5)² + 4(-5) - 5 = 25 - 20 - 5 = 0 ✓',
    keywords: ['quadratic formula', 'discriminant', 'roots', 'solutions'],
    learningLinks: [
      { title: 'Quadratic Formula', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratic-functions-equations' },
      { title: 'Using the Quadratic Formula', url: 'https://www.youtube.com/watch?v=IlNAJl36-10' }
    ],
    estimatedTime: 4
  },
  {
    id: 'math-alg-009',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Radicals',
    difficulty: 'medium',
    priority: 'high',
    question: 'Simplify √50',
    options: ['5√2', '2√5', '25√2', '10√5'],
    correctAnswer: 0,
    explanation: 'Factor 50 into perfect square × remaining: 50 = 25 × 2. So √50 = √(25 × 2) = √25 × √2 = 5√2. Always look for the largest perfect square factor. Perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100...',
    keywords: ['radicals', 'simplify', 'square root', 'perfect square'],
    learningLinks: [
      { title: 'Simplifying Radicals', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:rational-exponents-radicals' },
      { title: 'Square Roots Tutorial', url: 'https://www.youtube.com/watch?v=mBC1P1hMfIc' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-010',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Factoring',
    difficulty: 'hard',
    priority: 'high',
    question: 'Factor completely: x² - 9',
    options: ['(x-3)²', '(x+3)²', '(x-3)(x+3)', '(x-9)(x+1)'],
    correctAnswer: 2,
    explanation: 'x² - 9 is a difference of squares: a² - b² = (a-b)(a+b). Here, x² = (x)² and 9 = (3)². So x² - 9 = x² - 3² = (x-3)(x+3). Verify by FOIL: (x-3)(x+3) = x² + 3x - 3x - 9 = x² - 9 ✓',
    keywords: ['factoring', 'difference of squares', 'FOIL', 'special products'],
    learningLinks: [
      { title: 'Difference of Squares', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:quadratics-multiplying-factoring' },
      { title: 'Factoring Special Cases', url: 'https://www.youtube.com/watch?v=44dLJy3QnXs' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-011',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Slope',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the slope of the line passing through points (2, 3) and (4, 7)?',
    options: ['1', '2', '3', '4'],
    correctAnswer: 1,
    explanation: 'Slope = rise/run = (y₂ - y₁)/(x₂ - x₁) = (7 - 3)/(4 - 2) = 4/2 = 2. A slope of 2 means for every 1 unit increase in x, y increases by 2 units. This is a positive slope, indicating an upward trend from left to right.',
    keywords: ['slope', 'rise over run', 'linear', 'rate of change'],
    learningLinks: [
      { title: 'Understanding Slope', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:linear-equations-graphs' },
      { title: 'Slope Formula', url: 'https://www.youtube.com/watch?v=R948Tsyq4vA' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-alg-012',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Absolute Value',
    difficulty: 'medium',
    priority: 'high',
    question: 'Solve |x - 3| = 7',
    options: ['x = 10 only', 'x = -4 only', 'x = 10 or x = -4', 'x = 4 or x = -10'],
    correctAnswer: 2,
    explanation: 'For |a| = b, we have a = b or a = -b. So x - 3 = 7 or x - 3 = -7. Solving: x = 10 or x = -4. Verify: |10-3| = |7| = 7 ✓ and |-4-3| = |-7| = 7 ✓. Absolute value equations typically have two solutions.',
    keywords: ['absolute value', 'equation', 'distance', 'two solutions'],
    learningLinks: [
      { title: 'Absolute Value Equations', url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:absolute-value-piecewise-functions' },
      { title: 'Solving Absolute Value', url: 'https://www.youtube.com/watch?v=u6zDpUL5RkU' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-013',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Exponential Functions',
    difficulty: 'hard',
    priority: 'high',
    question: 'If a population doubles every 3 years starting from 100, what is the population after 9 years?',
    options: ['400', '600', '800', '1000'],
    correctAnswer: 2,
    explanation: 'Doubling every 3 years means: After 3 years: 100 × 2 = 200. After 6 years: 200 × 2 = 400. After 9 years: 400 × 2 = 800. Or use formula: P = P₀ × 2^(t/3) = 100 × 2^(9/3) = 100 × 2³ = 100 × 8 = 800.',
    keywords: ['exponential growth', 'doubling', 'population', 'compound'],
    learningLinks: [
      { title: 'Exponential Growth', url: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:exp-model' },
      { title: 'Population Growth Models', url: 'https://www.youtube.com/watch?v=k4y5Pr0YVQg' }
    ],
    estimatedTime: 4
  },
  {
    id: 'math-alg-014',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Logarithms',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is log₂(32)?',
    options: ['3', '4', '5', '6'],
    correctAnswer: 2,
    explanation: 'log₂(32) asks: 2 raised to what power equals 32? Since 2⁵ = 32 (2×2×2×2×2 = 32), log₂(32) = 5. Logarithms are the inverse of exponents. If 2^x = 32, then x = log₂(32) = 5.',
    keywords: ['logarithm', 'log base 2', 'exponent inverse', 'powers'],
    learningLinks: [
      { title: 'Introduction to Logarithms', url: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:logs' },
      { title: 'Understanding Logs', url: 'https://www.youtube.com/watch?v=Z5myJ8dg_rM' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-alg-015',
    subject: 'Mathematics',
    topic: 'Algebra',
    subtopic: 'Rational Expressions',
    difficulty: 'medium',
    priority: 'high',
    question: 'Simplify: (x² - 4)/(x + 2)',
    options: ['x + 2', 'x - 2', 'x² - 2', '(x-2)/(x+2)'],
    correctAnswer: 1,
    explanation: 'Factor the numerator: x² - 4 = (x+2)(x-2) (difference of squares). So (x² - 4)/(x + 2) = (x+2)(x-2)/(x+2) = x - 2 (where x ≠ -2). Always factor and cancel common factors in rational expressions.',
    keywords: ['rational expression', 'simplify', 'factor', 'cancel'],
    learningLinks: [
      { title: 'Rational Expressions', url: 'https://www.khanacademy.org/math/algebra2/x2ec2f6f830c9fb89:rational' },
      { title: 'Simplifying Rationals', url: 'https://www.youtube.com/watch?v=AMEau9OE6Bs' }
    ],
    estimatedTime: 3
  },

  // ============ GEOMETRY (High Priority) ============
  {
    id: 'math-geo-001',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Triangles',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the sum of angles in a triangle?',
    options: ['90°', '180°', '270°', '360°'],
    correctAnswer: 1,
    explanation: 'The sum of the interior angles of any triangle is always 180°. This is a fundamental theorem in Euclidean geometry. For example, if two angles are 60° and 70°, the third angle must be 180° - 60° - 70° = 50°.',
    keywords: ['triangle', 'angle sum', '180 degrees', 'interior angles'],
    learningLinks: [
      { title: 'Triangle Angle Sum', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Triangle Properties', url: 'https://www.youtube.com/watch?v=BhULlJmHLk4' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-002',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Pythagorean Theorem',
    difficulty: 'medium',
    priority: 'high',
    question: 'In a right triangle, if the legs are 3 and 4 units, what is the hypotenuse?',
    options: ['5', '6', '7', '12'],
    correctAnswer: 0,
    explanation: 'Using the Pythagorean theorem: a² + b² = c². Here, 3² + 4² = c², so 9 + 16 = c², giving c² = 25, and c = 5. This is the famous 3-4-5 right triangle, a Pythagorean triple. Other common triples: 5-12-13, 8-15-17.',
    keywords: ['Pythagorean theorem', 'right triangle', 'hypotenuse', '3-4-5'],
    learningLinks: [
      { title: 'Pythagorean Theorem', url: 'https://www.khanacademy.org/math/geometry/hs-geo-trig' },
      { title: 'Pythagorean Theorem Explained', url: 'https://www.youtube.com/watch?v=CAkMUdeB06o' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-003',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Circles',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the formula for the area of a circle?',
    options: ['2πr', 'πr²', 'πd', '2πr²'],
    correctAnswer: 1,
    explanation: 'The area of a circle is A = πr², where r is the radius. The circumference is C = 2πr or πd (where d = diameter = 2r). For a circle with radius 3: Area = π(3)² = 9π ≈ 28.27 square units.',
    keywords: ['circle', 'area', 'pi', 'radius'],
    learningLinks: [
      { title: 'Circle Formulas', url: 'https://www.khanacademy.org/math/geometry/hs-geo-circles' },
      { title: 'Area of a Circle', url: 'https://www.youtube.com/watch?v=O-cawByg2aA' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-004',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Quadrilaterals',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the sum of interior angles in a quadrilateral?',
    options: ['180°', '270°', '360°', '540°'],
    correctAnswer: 2,
    explanation: 'The sum of interior angles in a polygon is (n-2) × 180°, where n is the number of sides. For a quadrilateral (4 sides): (4-2) × 180° = 2 × 180° = 360°. This works for any quadrilateral: square, rectangle, trapezoid, etc.',
    keywords: ['quadrilateral', 'interior angles', '360 degrees', 'polygon'],
    learningLinks: [
      { title: 'Polygon Angles', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Quadrilateral Properties', url: 'https://www.youtube.com/watch?v=qG3HnRccrQU' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-005',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Volume',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the volume of a rectangular prism with length 4, width 3, and height 5?',
    options: ['12', '35', '60', '240'],
    correctAnswer: 2,
    explanation: 'Volume of a rectangular prism = length × width × height = 4 × 3 × 5 = 60 cubic units. This formula V = lwh works because we are stacking layers of base area (l × w) up to height h.',
    keywords: ['volume', 'rectangular prism', 'cubic units', 'three-dimensional'],
    learningLinks: [
      { title: 'Volume of Prisms', url: 'https://www.khanacademy.org/math/geometry/hs-geo-solids' },
      { title: 'Volume Calculations', url: 'https://www.youtube.com/watch?v=qJwecTgce6c' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-006',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Coordinate Geometry',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the distance between points (1, 2) and (4, 6)?',
    options: ['3', '4', '5', '7'],
    correctAnswer: 2,
    explanation: 'Distance formula: d = √[(x₂-x₁)² + (y₂-y₁)²] = √[(4-1)² + (6-2)²] = √[3² + 4²] = √[9 + 16] = √25 = 5. This is derived from the Pythagorean theorem applied to the coordinate plane.',
    keywords: ['distance formula', 'coordinate geometry', 'Pythagorean theorem'],
    learningLinks: [
      { title: 'Distance Formula', url: 'https://www.khanacademy.org/math/geometry/hs-geo-analytic-geometry' },
      { title: 'Finding Distance', url: 'https://www.youtube.com/watch?v=nyZuite17Pc' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-geo-007',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Parallel Lines',
    difficulty: 'easy',
    priority: 'high',
    question: 'When a transversal crosses parallel lines, alternate interior angles are:',
    options: ['Supplementary (add to 180°)', 'Complementary (add to 90°)', 'Equal (congruent)', 'Different'],
    correctAnswer: 2,
    explanation: 'When a transversal crosses parallel lines, alternate interior angles are congruent (equal). Similarly, corresponding angles are equal, and co-interior (same-side interior) angles are supplementary. These angle relationships help prove lines are parallel.',
    keywords: ['parallel lines', 'transversal', 'alternate interior angles', 'congruent'],
    learningLinks: [
      { title: 'Parallel Lines & Transversals', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Angle Relationships', url: 'https://www.youtube.com/watch?v=P0psXj6bPuk' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-008',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Surface Area',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is the surface area of a cube with side length 4?',
    options: ['16', '64', '96', '256'],
    correctAnswer: 2,
    explanation: 'A cube has 6 identical square faces. Surface area = 6 × (side)² = 6 × 4² = 6 × 16 = 96 square units. Each face has area 16, and there are 6 faces (top, bottom, front, back, left, right).',
    keywords: ['surface area', 'cube', 'faces', 'square'],
    learningLinks: [
      { title: 'Surface Area of Solids', url: 'https://www.khanacademy.org/math/geometry/hs-geo-solids' },
      { title: 'Cube Surface Area', url: 'https://www.youtube.com/watch?v=xNHRzfEaYRs' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-geo-009',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Triangles',
    difficulty: 'medium',
    priority: 'high',
    question: 'What type of triangle has all sides of different lengths?',
    options: ['Equilateral', 'Isosceles', 'Scalene', 'Right'],
    correctAnswer: 2,
    explanation: 'A scalene triangle has all three sides of different lengths (and consequently, all three angles are different). Equilateral has all sides equal, isosceles has exactly two sides equal. Right triangles are classified by having a 90° angle, not by side lengths.',
    keywords: ['scalene', 'triangle types', 'sides', 'classification'],
    learningLinks: [
      { title: 'Types of Triangles', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Triangle Classification', url: 'https://www.youtube.com/watch?v=1k0G-Y41jRA' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-010',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Trigonometry',
    difficulty: 'hard',
    priority: 'high',
    question: 'In a right triangle, if the opposite side is 3 and hypotenuse is 5, what is sin(θ)?',
    options: ['3/4', '3/5', '4/5', '5/3'],
    correctAnswer: 1,
    explanation: 'sin(θ) = opposite/hypotenuse. With opposite = 3 and hypotenuse = 5, sin(θ) = 3/5 = 0.6. The SOHCAHTOA mnemonic helps: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent.',
    keywords: ['sine', 'trigonometry', 'SOHCAHTOA', 'right triangle'],
    learningLinks: [
      { title: 'Intro to Trigonometry', url: 'https://www.khanacademy.org/math/geometry/hs-geo-trig' },
      { title: 'SOHCAHTOA Explained', url: 'https://www.youtube.com/watch?v=Jsiy4TxgIME' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-geo-011',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Circles',
    difficulty: 'hard',
    priority: 'high',
    question: 'A central angle of 60° in a circle with radius 6 subtends an arc of what length?',
    options: ['π', '2π', '6π', '12π'],
    correctAnswer: 1,
    explanation: 'Arc length = (θ/360°) × 2πr = (60°/360°) × 2π(6) = (1/6) × 12π = 2π. Alternatively, convert 60° to radians: 60° × (π/180°) = π/3 radians. Arc length = rθ = 6 × (π/3) = 2π.',
    keywords: ['arc length', 'central angle', 'circle', 'radians'],
    learningLinks: [
      { title: 'Arc Length', url: 'https://www.khanacademy.org/math/geometry/hs-geo-circles' },
      { title: 'Circle Arc Length', url: 'https://www.youtube.com/watch?v=NjlqCmEg7h8' }
    ],
    estimatedTime: 4
  },
  {
    id: 'math-geo-012',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Transformations',
    difficulty: 'easy',
    priority: 'high',
    question: 'A translation moves every point the same:',
    options: ['Angle', 'Distance and direction', 'Size', 'Shape'],
    correctAnswer: 1,
    explanation: 'A translation is a rigid transformation that slides every point of a figure the same distance in the same direction. It preserves size, shape, and orientation. The figure does not rotate, reflect, or change size—it simply moves.',
    keywords: ['translation', 'transformation', 'slide', 'rigid motion'],
    learningLinks: [
      { title: 'Transformations', url: 'https://www.khanacademy.org/math/geometry/hs-geo-transformations' },
      { title: 'Translation Tutorial', url: 'https://www.youtube.com/watch?v=XiAoUDfrar0' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-013',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Similarity',
    difficulty: 'medium',
    priority: 'high',
    question: 'Two triangles are similar. If one has sides 3, 4, 5 and the other has a shortest side of 6, what is its longest side?',
    options: ['8', '9', '10', '12'],
    correctAnswer: 2,
    explanation: 'Similar triangles have proportional sides. Scale factor = 6/3 = 2. The original longest side is 5, so the new longest side = 5 × 2 = 10. All sides scale by the same factor: 3→6, 4→8, 5→10.',
    keywords: ['similar triangles', 'proportion', 'scale factor', 'corresponding sides'],
    learningLinks: [
      { title: 'Similar Triangles', url: 'https://www.khanacademy.org/math/geometry/hs-geo-similarity' },
      { title: 'Triangle Similarity', url: 'https://www.youtube.com/watch?v=hUqxJP3gZu4' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-geo-014',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Perimeter',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the perimeter of a rectangle with length 8 and width 5?',
    options: ['13', '26', '40', '80'],
    correctAnswer: 1,
    explanation: 'Perimeter of a rectangle = 2(length + width) = 2(8 + 5) = 2(13) = 26 units. Alternatively, add all sides: 8 + 5 + 8 + 5 = 26. Perimeter is the total distance around a shape.',
    keywords: ['perimeter', 'rectangle', 'distance around', 'formula'],
    learningLinks: [
      { title: 'Perimeter Basics', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Finding Perimeter', url: 'https://www.youtube.com/watch?v=AAY1bpb3YRk' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-geo-015',
    subject: 'Mathematics',
    topic: 'Geometry',
    subtopic: 'Angles',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the measure of each interior angle in a regular hexagon?',
    options: ['90°', '108°', '120°', '135°'],
    correctAnswer: 2,
    explanation: 'Interior angle of regular polygon = (n-2) × 180° / n. For hexagon (n=6): (6-2) × 180° / 6 = 4 × 180° / 6 = 720° / 6 = 120°. The sum of all interior angles is 720°, divided equally among 6 angles.',
    keywords: ['regular polygon', 'hexagon', 'interior angle', 'formula'],
    learningLinks: [
      { title: 'Polygon Interior Angles', url: 'https://www.khanacademy.org/math/geometry/hs-geo-foundations' },
      { title: 'Regular Polygon Angles', url: 'https://www.youtube.com/watch?v=qG3HnRccrQU' }
    ],
    estimatedTime: 3
  },

  // ============ ARITHMETIC (High Priority) ============
  {
    id: 'math-arith-001',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Order of Operations',
    difficulty: 'easy',
    priority: 'high',
    question: 'Evaluate: 3 + 4 × 2',
    options: ['14', '11', '10', '24'],
    correctAnswer: 1,
    explanation: 'Following PEMDAS/BODMAS, multiplication comes before addition: 3 + 4 × 2 = 3 + 8 = 11. We do NOT add 3 + 4 first. Order: Parentheses, Exponents, Multiplication/Division (left to right), Addition/Subtraction (left to right).',
    keywords: ['PEMDAS', 'order of operations', 'BODMAS', 'evaluate'],
    learningLinks: [
      { title: 'Order of Operations', url: 'https://www.khanacademy.org/math/arithmetic/arith-review-add-subtract' },
      { title: 'PEMDAS Explained', url: 'https://www.youtube.com/watch?v=dAgfnK528RA' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-arith-002',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Fractions',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is 2/3 + 1/4?',
    options: ['3/7', '3/12', '11/12', '8/12'],
    correctAnswer: 2,
    explanation: 'To add fractions, find common denominator. LCD of 3 and 4 is 12. 2/3 = 8/12 and 1/4 = 3/12. So 8/12 + 3/12 = 11/12. Always check if the result can be simplified (11/12 is already in lowest terms).',
    keywords: ['fractions', 'addition', 'common denominator', 'LCD'],
    learningLinks: [
      { title: 'Adding Fractions', url: 'https://www.khanacademy.org/math/arithmetic/fraction-arithmetic' },
      { title: 'Fraction Addition', url: 'https://www.youtube.com/watch?v=52ZlXsFJULI' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-arith-003',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Percentages',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is 25% of 80?',
    options: ['15', '20', '25', '40'],
    correctAnswer: 1,
    explanation: '25% of 80 = 0.25 × 80 = 20. Alternatively, 25% = 1/4, and 80 ÷ 4 = 20. Percent means "per hundred," so 25% = 25/100 = 0.25. To find a percentage of a number, multiply.',
    keywords: ['percentage', 'percent', 'of', 'multiply'],
    learningLinks: [
      { title: 'Percentages', url: 'https://www.khanacademy.org/math/arithmetic/arith-decimals' },
      { title: 'Finding Percentages', url: 'https://www.youtube.com/watch?v=JeVSmq1Nrpw' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-arith-004',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Decimals',
    difficulty: 'easy',
    priority: 'high',
    question: 'Convert 3/8 to a decimal.',
    options: ['0.25', '0.375', '0.38', '0.5'],
    correctAnswer: 1,
    explanation: '3/8 = 3 ÷ 8 = 0.375. To convert a fraction to decimal, divide numerator by denominator. You can verify: 0.375 × 8 = 3 ✓. Common conversions: 1/2 = 0.5, 1/4 = 0.25, 1/8 = 0.125.',
    keywords: ['decimal', 'fraction', 'convert', 'division'],
    learningLinks: [
      { title: 'Fractions to Decimals', url: 'https://www.khanacademy.org/math/arithmetic/arith-decimals' },
      { title: 'Converting Fractions', url: 'https://www.youtube.com/watch?v=do_IbHId2Os' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-arith-005',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Ratios',
    difficulty: 'medium',
    priority: 'high',
    question: 'If the ratio of boys to girls is 3:5 and there are 24 students total, how many boys are there?',
    options: ['6', '9', '12', '15'],
    correctAnswer: 1,
    explanation: 'Total parts = 3 + 5 = 8 parts. Each part = 24 ÷ 8 = 3 students. Boys = 3 parts × 3 students = 9 boys. Girls = 5 × 3 = 15. Check: 9 + 15 = 24 ✓ and 9:15 = 3:5 ✓',
    keywords: ['ratio', 'proportion', 'parts', 'total'],
    learningLinks: [
      { title: 'Ratios and Proportions', url: 'https://www.khanacademy.org/math/pre-algebra/xb4832e56:ratios-rates-percentages' },
      { title: 'Solving Ratio Problems', url: 'https://www.youtube.com/watch?v=RQ2nYUBVvqI' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-arith-006',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Prime Numbers',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the prime factorization of 60?',
    options: ['2 × 30', '2² × 15', '2² × 3 × 5', '4 × 15'],
    correctAnswer: 2,
    explanation: 'Prime factorization: 60 = 2 × 30 = 2 × 2 × 15 = 2 × 2 × 3 × 5 = 2² × 3 × 5. Every integer greater than 1 can be expressed uniquely as a product of prime numbers. Prime factors of 60 are 2, 3, and 5.',
    keywords: ['prime factorization', 'prime numbers', 'factors', 'fundamental theorem'],
    learningLinks: [
      { title: 'Prime Factorization', url: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-factors-multiples' },
      { title: 'Finding Prime Factors', url: 'https://www.youtube.com/watch?v=6DqN2DBXlLk' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-arith-007',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Negative Numbers',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is (-5) × (-3)?',
    options: ['-15', '-8', '8', '15'],
    correctAnswer: 3,
    explanation: 'Negative × Negative = Positive. So (-5) × (-3) = +15. Rules: positive × positive = positive, negative × negative = positive, positive × negative = negative. The same rules apply to division.',
    keywords: ['negative numbers', 'multiplication', 'integers', 'sign rules'],
    learningLinks: [
      { title: 'Multiplying Negatives', url: 'https://www.khanacademy.org/math/arithmetic/arith-review-negative-numbers' },
      { title: 'Integer Operations', url: 'https://www.youtube.com/watch?v=QmarTb7wXro' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-arith-008',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'GCF and LCM',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the GCF (Greatest Common Factor) of 24 and 36?',
    options: ['6', '8', '12', '72'],
    correctAnswer: 2,
    explanation: 'Factors of 24: 1, 2, 3, 4, 6, 8, 12, 24. Factors of 36: 1, 2, 3, 4, 6, 9, 12, 18, 36. Common factors: 1, 2, 3, 4, 6, 12. GCF = 12. Using prime factorization: 24 = 2³ × 3, 36 = 2² × 3². GCF = 2² × 3 = 12.',
    keywords: ['GCF', 'greatest common factor', 'factors', 'divisibility'],
    learningLinks: [
      { title: 'GCF and LCM', url: 'https://www.khanacademy.org/math/pre-algebra/pre-algebra-factors-multiples' },
      { title: 'Finding GCF', url: 'https://www.youtube.com/watch?v=jFd-6EPfnec' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-arith-009',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Percentages',
    difficulty: 'hard',
    priority: 'high',
    question: 'A shirt originally costs $80 and is on sale for 30% off. What is the sale price?',
    options: ['$24', '$50', '$56', '$110'],
    correctAnswer: 2,
    explanation: 'Discount = 30% of $80 = 0.30 × $80 = $24. Sale price = Original - Discount = $80 - $24 = $56. Alternatively: 70% of original = 0.70 × $80 = $56 (since 100% - 30% = 70%).',
    keywords: ['percentage', 'discount', 'sale price', 'percent off'],
    learningLinks: [
      { title: 'Percent Word Problems', url: 'https://www.khanacademy.org/math/pre-algebra/xb4832e56:ratios-rates-percentages' },
      { title: 'Discount Calculations', url: 'https://www.youtube.com/watch?v=JeVSmq1Nrpw' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-arith-010',
    subject: 'Mathematics',
    topic: 'Arithmetic',
    subtopic: 'Fractions',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is 3/4 ÷ 2/3?',
    options: ['1/2', '9/8', '6/12', '2/4'],
    correctAnswer: 1,
    explanation: 'To divide fractions, multiply by the reciprocal: 3/4 ÷ 2/3 = 3/4 × 3/2 = 9/8 = 1 1/8. "Keep, Change, Flip" - keep the first fraction, change division to multiplication, flip the second fraction.',
    keywords: ['fraction division', 'reciprocal', 'keep change flip', 'multiply'],
    learningLinks: [
      { title: 'Dividing Fractions', url: 'https://www.khanacademy.org/math/arithmetic/fraction-arithmetic' },
      { title: 'Fraction Division', url: 'https://www.youtube.com/watch?v=5juto2ze8Lg' }
    ],
    estimatedTime: 3
  },

  // ============ STATISTICS (Medium Priority) ============
  {
    id: 'math-stat-001',
    subject: 'Mathematics',
    topic: 'Statistics',
    subtopic: 'Central Tendency',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What is the mean of: 4, 8, 6, 5, 7?',
    options: ['5', '6', '7', '8'],
    correctAnswer: 1,
    explanation: 'Mean = sum of values ÷ number of values = (4 + 8 + 6 + 5 + 7) ÷ 5 = 30 ÷ 5 = 6. The mean is the average, calculated by adding all values and dividing by the count. It represents the center of the data.',
    keywords: ['mean', 'average', 'central tendency', 'statistics'],
    learningLinks: [
      { title: 'Mean, Median, Mode', url: 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data' },
      { title: 'Finding the Mean', url: 'https://www.youtube.com/watch?v=B1HEzNTGeZ4' }
    ],
    estimatedTime: 2
  },
  {
    id: 'math-stat-002',
    subject: 'Mathematics',
    topic: 'Statistics',
    subtopic: 'Central Tendency',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is the median of: 3, 7, 2, 9, 5, 1, 8?',
    options: ['3', '5', '6', '7'],
    correctAnswer: 1,
    explanation: 'First, order the data: 1, 2, 3, 5, 7, 8, 9. The median is the middle value. With 7 numbers, the 4th position is middle: median = 5. For even counts, average the two middle values.',
    keywords: ['median', 'middle value', 'ordered data', 'statistics'],
    learningLinks: [
      { title: 'Finding Median', url: 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data' },
      { title: 'Median Tutorial', url: 'https://www.youtube.com/watch?v=DPFKKbmfpYI' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-stat-003',
    subject: 'Mathematics',
    topic: 'Statistics',
    subtopic: 'Probability',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is the probability of rolling a 6 on a fair die?',
    options: ['1/2', '1/3', '1/6', '6/6'],
    correctAnswer: 2,
    explanation: 'Probability = favorable outcomes / total outcomes = 1/6. A fair die has 6 equally likely outcomes (1, 2, 3, 4, 5, 6), and only one is a 6. As a decimal, this is approximately 0.167 or about 16.7%.',
    keywords: ['probability', 'die', 'favorable outcomes', 'total outcomes'],
    learningLinks: [
      { title: 'Basic Probability', url: 'https://www.khanacademy.org/math/statistics-probability/probability-library' },
      { title: 'Probability Introduction', url: 'https://www.youtube.com/watch?v=KzfWUEJjG18' }
    ],
    estimatedTime: 2
  },

  // ============ CALCULUS (Medium Priority) ============
  {
    id: 'math-calc-001',
    subject: 'Mathematics',
    topic: 'Calculus',
    subtopic: 'Derivatives',
    difficulty: 'hard',
    priority: 'medium',
    question: 'What is the derivative of f(x) = x³?',
    options: ['x²', '3x²', '3x³', 'x⁴/4'],
    correctAnswer: 1,
    explanation: 'Using the power rule: d/dx(xⁿ) = nxⁿ⁻¹. For f(x) = x³: f\'(x) = 3x³⁻¹ = 3x². The derivative represents the instantaneous rate of change and the slope of the tangent line at any point on the curve.',
    keywords: ['derivative', 'power rule', 'calculus', 'rate of change'],
    learningLinks: [
      { title: 'Derivatives', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-1-new' },
      { title: 'Power Rule', url: 'https://www.youtube.com/watch?v=rAof9Ld5sOg' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-calc-002',
    subject: 'Mathematics',
    topic: 'Calculus',
    subtopic: 'Integrals',
    difficulty: 'hard',
    priority: 'medium',
    question: 'What is the integral ∫2x dx?',
    options: ['x²', 'x² + C', '2x²', '2x² + C'],
    correctAnswer: 1,
    explanation: 'Using the power rule for integration: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C. For ∫2x dx = 2∫x¹ dx = 2(x²/2) + C = x² + C. The "+C" represents the constant of integration for indefinite integrals.',
    keywords: ['integral', 'antiderivative', 'constant of integration', 'calculus'],
    learningLinks: [
      { title: 'Integrals', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-integration-new' },
      { title: 'Integration Basics', url: 'https://www.youtube.com/watch?v=rfG8ce4nNh0' }
    ],
    estimatedTime: 3
  },
  {
    id: 'math-calc-003',
    subject: 'Mathematics',
    topic: 'Calculus',
    subtopic: 'Limits',
    difficulty: 'hard',
    priority: 'medium',
    question: 'What is lim(x→2) of (x² - 4)/(x - 2)?',
    options: ['0', '2', '4', 'undefined'],
    correctAnswer: 2,
    explanation: 'Factor numerator: (x² - 4)/(x - 2) = (x-2)(x+2)/(x-2) = x + 2 (for x ≠ 2). As x approaches 2, the expression approaches 2 + 2 = 4. This is an indeterminate form 0/0 that resolves through factoring.',
    keywords: ['limit', 'indeterminate form', 'factoring', 'calculus'],
    learningLinks: [
      { title: 'Limits Introduction', url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-limits-new' },
      { title: 'Evaluating Limits', url: 'https://www.youtube.com/watch?v=riXcZT2ICjA' }
    ],
    estimatedTime: 4
  }
];

export default mathQuestions;
