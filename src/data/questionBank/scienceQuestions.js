/**
 * Science Questions Database
 * Contains 45+ meticulously crafted questions across 5 topics:
 * - Physics (15 questions) - High Priority
 * - Chemistry (15 questions) - High Priority
 * - Biology (10 questions) - High Priority
 * - Botany (3 questions) - Medium Priority
 * - Zoology (3 questions) - Medium Priority
 * 
 * Difficulty distribution: 30% Easy, 50% Medium, 20% Hard
 */

export const scienceQuestions = [
  // ============ PHYSICS (High Priority) ============
  {
    id: 'sci-phys-001',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Motion',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctAnswer: 2,
    explanation: 'The Newton (N) is the SI unit of force, named after Sir Isaac Newton. One Newton is the force needed to accelerate a 1 kg mass at 1 m/s². Formula: F = ma, so 1 N = 1 kg × 1 m/s² = 1 kg·m/s².',
    keywords: ['Newton', 'force', 'SI unit', 'F=ma'],
    learningLinks: [
      { title: 'Khan Academy - Forces', url: 'https://www.khanacademy.org/science/physics/forces-newtons-laws' },
      { title: 'Understanding Force', url: 'https://www.youtube.com/watch?v=DMKcO-T5Y4o' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-002',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Newton\'s Laws',
    difficulty: 'medium',
    priority: 'high',
    question: 'According to Newton\'s Third Law, when you push against a wall:',
    options: [
      'The wall does not push back',
      'The wall pushes back with equal force in the opposite direction',
      'The wall pushes back with greater force',
      'The wall absorbs the force'
    ],
    correctAnswer: 1,
    explanation: 'Newton\'s Third Law: For every action, there is an equal and opposite reaction. When you push on a wall with force F, the wall pushes back on you with force F in the opposite direction. These action-reaction pairs act on different objects.',
    keywords: ['Newton\'s Third Law', 'action-reaction', 'equal and opposite', 'forces'],
    learningLinks: [
      { title: 'Newton\'s Third Law', url: 'https://www.khanacademy.org/science/physics/forces-newtons-laws/newtons-third-law' },
      { title: 'Action-Reaction Pairs', url: 'https://www.youtube.com/watch?v=8bTdMmNZm2M' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-003',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Energy',
    difficulty: 'easy',
    priority: 'high',
    question: 'What type of energy does a moving car have?',
    options: ['Potential energy', 'Kinetic energy', 'Chemical energy', 'Nuclear energy'],
    correctAnswer: 1,
    explanation: 'A moving object has kinetic energy - the energy of motion. KE = ½mv², where m is mass and v is velocity. The faster an object moves or the more massive it is, the more kinetic energy it possesses.',
    keywords: ['kinetic energy', 'motion', 'KE = ½mv²', 'energy'],
    learningLinks: [
      { title: 'Kinetic Energy', url: 'https://www.khanacademy.org/science/physics/work-and-energy' },
      { title: 'Types of Energy', url: 'https://www.youtube.com/watch?v=CW0_S5YpYVo' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-004',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Electricity',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is Ohm\'s Law?',
    options: ['F = ma', 'V = IR', 'E = mc²', 'P = IV'],
    correctAnswer: 1,
    explanation: 'Ohm\'s Law states V = IR, where V is voltage (volts), I is current (amperes), and R is resistance (ohms). This fundamental relationship shows that current is directly proportional to voltage and inversely proportional to resistance.',
    keywords: ['Ohm\'s Law', 'V=IR', 'voltage', 'current', 'resistance'],
    learningLinks: [
      { title: 'Ohm\'s Law', url: 'https://www.khanacademy.org/science/physics/circuits-topic' },
      { title: 'Understanding Circuits', url: 'https://www.youtube.com/watch?v=8jB6hDUqN0Y' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-005',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Waves',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the speed of light in a vacuum (approximately)?',
    options: ['300 m/s', '3,000 m/s', '300,000 m/s', '300,000,000 m/s'],
    correctAnswer: 3,
    explanation: 'The speed of light in a vacuum is approximately 3 × 10⁸ m/s or 300,000,000 m/s (about 186,000 miles per second). This is the fastest speed possible in the universe and is denoted by the letter c in physics equations.',
    keywords: ['speed of light', 'c', '3×10⁸ m/s', 'electromagnetic waves'],
    learningLinks: [
      { title: 'Light and Waves', url: 'https://www.khanacademy.org/science/physics/light-waves' },
      { title: 'Speed of Light', url: 'https://www.youtube.com/watch?v=HYsf9x-sL-0' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-006',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Gravity',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the approximate acceleration due to gravity on Earth?',
    options: ['5 m/s²', '9.8 m/s²', '15 m/s²', '20 m/s²'],
    correctAnswer: 1,
    explanation: 'The acceleration due to gravity on Earth (g) is approximately 9.8 m/s² (often rounded to 10 m/s² for calculations). This means a freely falling object\'s velocity increases by about 9.8 m/s every second, ignoring air resistance.',
    keywords: ['gravity', 'g = 9.8 m/s²', 'acceleration', 'free fall'],
    learningLinks: [
      { title: 'Gravity and Free Fall', url: 'https://www.khanacademy.org/science/physics/forces-newtons-laws' },
      { title: 'Acceleration Due to Gravity', url: 'https://www.youtube.com/watch?v=E43-CfukEgs' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-007',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Thermodynamics',
    difficulty: 'medium',
    priority: 'high',
    question: 'Heat always flows from:',
    options: [
      'Cold objects to hot objects',
      'Hot objects to cold objects',
      'Any direction equally',
      'Objects with more mass to less mass'
    ],
    correctAnswer: 1,
    explanation: 'According to the Second Law of Thermodynamics, heat naturally flows from hotter objects to colder objects until thermal equilibrium is reached. This is why a hot cup of coffee cools down in a room - heat transfers to the cooler surroundings.',
    keywords: ['heat transfer', 'thermodynamics', 'thermal equilibrium', 'hot to cold'],
    learningLinks: [
      { title: 'Thermodynamics', url: 'https://www.khanacademy.org/science/physics/thermodynamics' },
      { title: 'Heat Transfer', url: 'https://www.youtube.com/watch?v=vqDbMEdLiCs' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-008',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Work and Energy',
    difficulty: 'hard',
    priority: 'high',
    question: 'If a 10 kg box is lifted 5 meters, how much work is done? (g = 10 m/s²)',
    options: ['50 J', '100 J', '250 J', '500 J'],
    correctAnswer: 3,
    explanation: 'Work = Force × Distance. Force needed = weight = mg = 10 kg × 10 m/s² = 100 N. Work = 100 N × 5 m = 500 J (Joules). Work done against gravity equals the gravitational potential energy gained by the box.',
    keywords: ['work', 'force', 'distance', 'joules', 'W=Fd'],
    learningLinks: [
      { title: 'Work and Energy', url: 'https://www.khanacademy.org/science/physics/work-and-energy' },
      { title: 'Calculating Work', url: 'https://www.youtube.com/watch?v=2WS1sG9fhOk' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-phys-009',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Magnetism',
    difficulty: 'easy',
    priority: 'high',
    question: 'Like magnetic poles:',
    options: ['Attract each other', 'Repel each other', 'Have no effect', 'Cancel out'],
    correctAnswer: 1,
    explanation: 'Like magnetic poles repel each other (North-North or South-South), while opposite poles attract (North-South). This is similar to electric charges where like charges repel and opposite charges attract.',
    keywords: ['magnetism', 'poles', 'attract', 'repel'],
    learningLinks: [
      { title: 'Magnetism', url: 'https://www.khanacademy.org/science/physics/magnetic-forces-and-magnetic-fields' },
      { title: 'Magnetic Poles', url: 'https://www.youtube.com/watch?v=s94suB5uLWw' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-010',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Optics',
    difficulty: 'medium',
    priority: 'high',
    question: 'What happens when light passes from air into water?',
    options: [
      'It speeds up',
      'It slows down and bends toward the normal',
      'It slows down and bends away from the normal',
      'Nothing happens'
    ],
    correctAnswer: 1,
    explanation: 'When light passes from a less dense medium (air) to a denser medium (water), it slows down and bends toward the normal (perpendicular line). This is refraction, described by Snell\'s Law: n₁sin(θ₁) = n₂sin(θ₂).',
    keywords: ['refraction', 'Snell\'s Law', 'light', 'bending'],
    learningLinks: [
      { title: 'Refraction', url: 'https://www.khanacademy.org/science/physics/geometric-optics' },
      { title: 'Light Refraction', url: 'https://www.youtube.com/watch?v=NAaHPRsveJk' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-phys-011',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Motion',
    difficulty: 'hard',
    priority: 'high',
    question: 'A car accelerates from rest at 2 m/s² for 10 seconds. What is its final velocity?',
    options: ['5 m/s', '10 m/s', '20 m/s', '40 m/s'],
    correctAnswer: 2,
    explanation: 'Using v = u + at, where u = 0 (starts from rest), a = 2 m/s², t = 10 s: v = 0 + (2)(10) = 20 m/s. This is one of the kinematic equations for uniformly accelerated motion.',
    keywords: ['acceleration', 'kinematics', 'v=u+at', 'motion equations'],
    learningLinks: [
      { title: 'Kinematics', url: 'https://www.khanacademy.org/science/physics/one-dimensional-motion' },
      { title: 'Motion Equations', url: 'https://www.youtube.com/watch?v=ZM8ECpBuQYE' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-phys-012',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Sound',
    difficulty: 'medium',
    priority: 'high',
    question: 'Sound cannot travel through:',
    options: ['Air', 'Water', 'Steel', 'Vacuum'],
    correctAnswer: 3,
    explanation: 'Sound requires a medium (solid, liquid, or gas) to travel through because it\'s a mechanical wave that needs particles to vibrate. A vacuum has no particles, so sound cannot propagate. This is why space is silent.',
    keywords: ['sound', 'mechanical wave', 'vacuum', 'medium'],
    learningLinks: [
      { title: 'Sound Waves', url: 'https://www.khanacademy.org/science/physics/mechanical-waves-and-sound' },
      { title: 'How Sound Travels', url: 'https://www.youtube.com/watch?v=px3oVGXr4mo' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-013',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Electricity',
    difficulty: 'hard',
    priority: 'high',
    question: 'In a parallel circuit, if one bulb burns out:',
    options: [
      'All other bulbs go out',
      'Other bulbs remain lit',
      'Voltage increases',
      'Current stops completely'
    ],
    correctAnswer: 1,
    explanation: 'In a parallel circuit, each component has its own independent path to the power source. If one bulb burns out, current can still flow through other paths, so other bulbs remain lit. This is why houses use parallel wiring.',
    keywords: ['parallel circuit', 'independent paths', 'current', 'wiring'],
    learningLinks: [
      { title: 'Parallel Circuits', url: 'https://www.khanacademy.org/science/physics/circuits-topic' },
      { title: 'Circuit Types', url: 'https://www.youtube.com/watch?v=x2EuYqj_0Uk' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-phys-014',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Momentum',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the momentum of a 5 kg object moving at 4 m/s?',
    options: ['9 kg·m/s', '1.25 kg·m/s', '20 kg·m/s', '80 kg·m/s'],
    correctAnswer: 2,
    explanation: 'Momentum (p) = mass × velocity = mv = 5 kg × 4 m/s = 20 kg·m/s. Momentum is a vector quantity, meaning it has both magnitude and direction. The law of conservation of momentum is fundamental in physics.',
    keywords: ['momentum', 'p=mv', 'mass', 'velocity'],
    learningLinks: [
      { title: 'Momentum', url: 'https://www.khanacademy.org/science/physics/linear-momentum' },
      { title: 'Understanding Momentum', url: 'https://www.youtube.com/watch?v=XFhntPxow0U' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-phys-015',
    subject: 'Science',
    topic: 'Physics',
    subtopic: 'Relativity',
    difficulty: 'hard',
    priority: 'high',
    question: 'Einstein\'s famous equation E = mc² shows that:',
    options: [
      'Energy and momentum are equal',
      'Mass can be converted to energy and vice versa',
      'Energy cannot be created',
      'Light has no mass'
    ],
    correctAnswer: 1,
    explanation: 'E = mc² demonstrates mass-energy equivalence: mass can be converted to energy and energy to mass. The c² factor (speed of light squared) shows a small amount of mass yields enormous energy. This principle underlies nuclear reactions.',
    keywords: ['E=mc²', 'mass-energy equivalence', 'Einstein', 'relativity'],
    learningLinks: [
      { title: 'Special Relativity', url: 'https://www.khanacademy.org/science/physics/special-relativity' },
      { title: 'E=mc² Explained', url: 'https://www.youtube.com/watch?v=Xo232kyTsO0' }
    ],
    estimatedTime: 3
  },

  // ============ CHEMISTRY (High Priority) ============
  {
    id: 'sci-chem-001',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Periodic Table',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the chemical symbol for Gold?',
    options: ['Go', 'Gd', 'Au', 'Ag'],
    correctAnswer: 2,
    explanation: 'Gold\'s chemical symbol is Au, from the Latin word "aurum" meaning gold. Many element symbols come from Latin: Silver (Ag from argentum), Iron (Fe from ferrum), Lead (Pb from plumbum), Sodium (Na from natrium).',
    keywords: ['gold', 'Au', 'chemical symbol', 'periodic table'],
    learningLinks: [
      { title: 'Periodic Table', url: 'https://www.khanacademy.org/science/chemistry/periodic-table' },
      { title: 'Element Symbols', url: 'https://www.youtube.com/watch?v=0RRVV4Diomg' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-002',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Atomic Structure',
    difficulty: 'easy',
    priority: 'high',
    question: 'What subatomic particle has a negative charge?',
    options: ['Proton', 'Neutron', 'Electron', 'Nucleus'],
    correctAnswer: 2,
    explanation: 'Electrons carry a negative charge (-1), protons carry a positive charge (+1), and neutrons are neutral (0 charge). Electrons orbit the nucleus in energy levels/shells, while protons and neutrons are in the nucleus.',
    keywords: ['electron', 'negative charge', 'subatomic particles', 'atom'],
    learningLinks: [
      { title: 'Atomic Structure', url: 'https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties' },
      { title: 'Parts of an Atom', url: 'https://www.youtube.com/watch?v=KWfaAD6M9nI' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-003',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Chemical Bonds',
    difficulty: 'medium',
    priority: 'high',
    question: 'What type of bond forms when electrons are shared between atoms?',
    options: ['Ionic bond', 'Covalent bond', 'Metallic bond', 'Hydrogen bond'],
    correctAnswer: 1,
    explanation: 'Covalent bonds form when atoms share electrons to achieve stable electron configurations. This typically occurs between nonmetals. Ionic bonds involve electron transfer, metallic bonds involve a "sea" of electrons, and hydrogen bonds are weak intermolecular forces.',
    keywords: ['covalent bond', 'electron sharing', 'nonmetals', 'chemical bonds'],
    learningLinks: [
      { title: 'Chemical Bonds', url: 'https://www.khanacademy.org/science/chemistry/chemical-bonds' },
      { title: 'Covalent vs Ionic', url: 'https://www.youtube.com/watch?v=ebnxAmOmQpw' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-004',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'pH Scale',
    difficulty: 'easy',
    priority: 'high',
    question: 'A pH of 7 indicates a solution is:',
    options: ['Acidic', 'Basic/Alkaline', 'Neutral', 'Supersaturated'],
    correctAnswer: 2,
    explanation: 'pH 7 is neutral (pure water). pH < 7 is acidic (more H⁺ ions), pH > 7 is basic/alkaline (more OH⁻ ions). The pH scale typically ranges from 0-14. Each unit represents a 10-fold change in hydrogen ion concentration.',
    keywords: ['pH', 'neutral', 'acid', 'base', 'hydrogen ions'],
    learningLinks: [
      { title: 'Acids and Bases', url: 'https://www.khanacademy.org/science/chemistry/acids-and-bases-topic' },
      { title: 'Understanding pH', url: 'https://www.youtube.com/watch?v=ckbsHdEITAc' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-005',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'States of Matter',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the process called when a solid changes directly to a gas?',
    options: ['Evaporation', 'Condensation', 'Sublimation', 'Deposition'],
    correctAnswer: 2,
    explanation: 'Sublimation is when a solid changes directly to gas without passing through the liquid phase. Examples: dry ice (solid CO₂), moth balls, frost disappearing on cold dry days. The reverse process (gas to solid) is called deposition.',
    keywords: ['sublimation', 'phase change', 'solid to gas', 'states of matter'],
    learningLinks: [
      { title: 'States of Matter', url: 'https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces' },
      { title: 'Phase Changes', url: 'https://www.youtube.com/watch?v=pKvo0XWZtjo' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-006',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Chemical Reactions',
    difficulty: 'medium',
    priority: 'high',
    question: 'In a balanced chemical equation, what must be equal on both sides?',
    options: ['Volume', 'Temperature', 'Number of atoms of each element', 'Number of molecules'],
    correctAnswer: 2,
    explanation: 'The Law of Conservation of Mass requires that atoms are neither created nor destroyed in a chemical reaction. Therefore, balanced equations must have equal numbers of each type of atom on both reactant and product sides.',
    keywords: ['balanced equation', 'conservation of mass', 'atoms', 'stoichiometry'],
    learningLinks: [
      { title: 'Balancing Equations', url: 'https://www.khanacademy.org/science/chemistry/chemical-reactions-stoichiome' },
      { title: 'How to Balance Equations', url: 'https://www.youtube.com/watch?v=RnGu3xO2h74' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-007',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Organic Chemistry',
    difficulty: 'medium',
    priority: 'high',
    question: 'What element is found in all organic compounds?',
    options: ['Oxygen', 'Nitrogen', 'Carbon', 'Hydrogen'],
    correctAnswer: 2,
    explanation: 'Carbon is the defining element of organic chemistry. All organic compounds contain carbon, which can form four covalent bonds and create long chains and rings. Carbon\'s versatility allows for the incredible diversity of organic molecules.',
    keywords: ['carbon', 'organic compounds', 'four bonds', 'chains'],
    learningLinks: [
      { title: 'Organic Chemistry', url: 'https://www.khanacademy.org/science/organic-chemistry' },
      { title: 'Intro to Organic Chemistry', url: 'https://www.youtube.com/watch?v=bka20Q9TN6M' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-008',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Mole Concept',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is Avogadro\'s number approximately?',
    options: ['6.02 × 10²³', '3.14 × 10⁸', '9.8 × 10⁵', '1.6 × 10⁻¹⁹'],
    correctAnswer: 0,
    explanation: 'Avogadro\'s number is approximately 6.02 × 10²³ particles per mole. One mole of any substance contains this many particles (atoms, molecules, ions). This connects the atomic scale to measurable quantities in the laboratory.',
    keywords: ['Avogadro\'s number', 'mole', '6.02×10²³', 'particles'],
    learningLinks: [
      { title: 'The Mole Concept', url: 'https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties/introduction-to-compounds/v/the-mole-and-avogadros-number' },
      { title: 'Understanding Moles', url: 'https://www.youtube.com/watch?v=TqDqLmwWx94' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-chem-009',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Periodic Table',
    difficulty: 'medium',
    priority: 'high',
    question: 'Elements in the same group (column) of the periodic table have:',
    options: [
      'Same number of protons',
      'Same atomic mass',
      'Similar chemical properties',
      'Same number of neutrons'
    ],
    correctAnswer: 2,
    explanation: 'Elements in the same group have similar chemical properties because they have the same number of valence (outer) electrons. For example, Group 1 (alkali metals) all have 1 valence electron and react vigorously with water.',
    keywords: ['periodic table', 'group', 'valence electrons', 'chemical properties'],
    learningLinks: [
      { title: 'Periodic Table Trends', url: 'https://www.khanacademy.org/science/chemistry/periodic-table' },
      { title: 'Groups and Periods', url: 'https://www.youtube.com/watch?v=0RRVV4Diomg' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-010',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Solutions',
    difficulty: 'easy',
    priority: 'high',
    question: 'In a solution, what is the substance that dissolves called?',
    options: ['Solvent', 'Solute', 'Solution', 'Suspension'],
    correctAnswer: 1,
    explanation: 'The solute is the substance that dissolves (usually present in smaller amount), and the solvent is the substance doing the dissolving (usually present in larger amount). Example: In salt water, salt is the solute and water is the solvent.',
    keywords: ['solute', 'solvent', 'solution', 'dissolving'],
    learningLinks: [
      { title: 'Solutions', url: 'https://www.khanacademy.org/science/chemistry/states-of-matter-and-intermolecular-forces' },
      { title: 'Solute vs Solvent', url: 'https://www.youtube.com/watch?v=9h2f1Bjr0p4' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-chem-011',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Reactions',
    difficulty: 'hard',
    priority: 'high',
    question: 'What type of reaction is: 2H₂ + O₂ → 2H₂O?',
    options: ['Decomposition', 'Single replacement', 'Synthesis/Combination', 'Double replacement'],
    correctAnswer: 2,
    explanation: 'This is a synthesis (combination) reaction where two or more reactants combine to form a single product. The general form is A + B → AB. Here, hydrogen and oxygen combine to form water, releasing energy (exothermic).',
    keywords: ['synthesis reaction', 'combination', 'A + B → AB', 'reaction types'],
    learningLinks: [
      { title: 'Reaction Types', url: 'https://www.khanacademy.org/science/chemistry/chemical-reactions-stoichiome' },
      { title: 'Types of Chemical Reactions', url: 'https://www.youtube.com/watch?v=gez0Q8Lw3Vg' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-chem-012',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Atomic Structure',
    difficulty: 'medium',
    priority: 'high',
    question: 'Isotopes of an element have the same number of _____ but different numbers of _____.',
    options: [
      'Neutrons; protons',
      'Protons; neutrons',
      'Electrons; protons',
      'Protons; electrons'
    ],
    correctAnswer: 1,
    explanation: 'Isotopes have the same number of protons (same element, same atomic number) but different numbers of neutrons (different mass numbers). For example, Carbon-12 and Carbon-14 are isotopes - both have 6 protons, but 6 and 8 neutrons respectively.',
    keywords: ['isotopes', 'protons', 'neutrons', 'mass number'],
    learningLinks: [
      { title: 'Isotopes', url: 'https://www.khanacademy.org/science/chemistry/atomic-structure-and-properties' },
      { title: 'Understanding Isotopes', url: 'https://www.youtube.com/watch?v=O_2bGGPLNqE' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-chem-013',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Electrochemistry',
    difficulty: 'hard',
    priority: 'high',
    question: 'In electrolysis, oxidation occurs at the:',
    options: ['Cathode', 'Anode', 'Salt bridge', 'Electrolyte'],
    correctAnswer: 1,
    explanation: 'In electrolysis, oxidation (loss of electrons) occurs at the anode (positive electrode), while reduction (gain of electrons) occurs at the cathode (negative electrode). Remember: "An Ox, Red Cat" - Anode Oxidation, Reduction Cathode.',
    keywords: ['electrolysis', 'anode', 'oxidation', 'electrochemistry'],
    learningLinks: [
      { title: 'Electrochemistry', url: 'https://www.khanacademy.org/science/chemistry/oxidation-reduction' },
      { title: 'Electrolysis Explained', url: 'https://www.youtube.com/watch?v=Ld8hH4HBZDU' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-chem-014',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Gas Laws',
    difficulty: 'hard',
    priority: 'high',
    question: 'According to Boyle\'s Law, if pressure on a gas doubles (at constant temperature), the volume will:',
    options: ['Double', 'Halve', 'Stay the same', 'Quadruple'],
    correctAnswer: 1,
    explanation: 'Boyle\'s Law states that pressure and volume are inversely proportional at constant temperature: P₁V₁ = P₂V₂. If pressure doubles, volume halves. This is because gas particles are compressed into a smaller space.',
    keywords: ['Boyle\'s Law', 'pressure', 'volume', 'inverse relationship'],
    learningLinks: [
      { title: 'Gas Laws', url: 'https://www.khanacademy.org/science/chemistry/gases-and-kinetic-molecular-theory' },
      { title: 'Boyle\'s Law', url: 'https://www.youtube.com/watch?v=BxUS1K7xu30' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-chem-015',
    subject: 'Science',
    topic: 'Chemistry',
    subtopic: 'Naming Compounds',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the chemical formula for sodium chloride (table salt)?',
    options: ['NaCl', 'NaCl₂', 'Na₂Cl', 'Na₂Cl₂'],
    correctAnswer: 0,
    explanation: 'Sodium chloride is NaCl. Sodium (Na) has a +1 charge and chlorine (Cl) has a -1 charge, so they combine in a 1:1 ratio to form a neutral compound. This ionic compound forms a crystalline lattice structure.',
    keywords: ['sodium chloride', 'NaCl', 'ionic compound', 'table salt'],
    learningLinks: [
      { title: 'Chemical Formulas', url: 'https://www.khanacademy.org/science/chemistry/chemical-bonds' },
      { title: 'Naming Compounds', url: 'https://www.youtube.com/watch?v=_1W9YTNXatQ' }
    ],
    estimatedTime: 2
  },

  // ============ BIOLOGY (High Priority) ============
  {
    id: 'sci-bio-001',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Cell Biology',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is the powerhouse of the cell?',
    options: ['Nucleus', 'Ribosome', 'Mitochondria', 'Golgi apparatus'],
    correctAnswer: 2,
    explanation: 'Mitochondria are called the "powerhouse of the cell" because they produce ATP (adenosine triphosphate) through cellular respiration. ATP is the energy currency used by cells for various functions.',
    keywords: ['mitochondria', 'ATP', 'powerhouse', 'cellular respiration'],
    learningLinks: [
      { title: 'Cell Biology', url: 'https://www.khanacademy.org/science/biology/structure-of-a-cell' },
      { title: 'Mitochondria Function', url: 'https://www.youtube.com/watch?v=RrS2uROUjK4' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-002',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Genetics',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the shape of DNA?',
    options: ['Single helix', 'Double helix', 'Triple helix', 'Linear chain'],
    correctAnswer: 1,
    explanation: 'DNA has a double helix structure, discovered by Watson and Crick in 1953. Two strands of nucleotides wind around each other, connected by base pairs (A-T, G-C) through hydrogen bonds, resembling a twisted ladder.',
    keywords: ['DNA', 'double helix', 'Watson and Crick', 'nucleotides'],
    learningLinks: [
      { title: 'DNA Structure', url: 'https://www.khanacademy.org/science/biology/dna-as-the-genetic-material' },
      { title: 'Double Helix Explained', url: 'https://www.youtube.com/watch?v=o_-6JXLYS-k' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-003',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Photosynthesis',
    difficulty: 'easy',
    priority: 'high',
    question: 'What gas do plants release during photosynthesis?',
    options: ['Carbon dioxide', 'Nitrogen', 'Oxygen', 'Hydrogen'],
    correctAnswer: 2,
    explanation: 'During photosynthesis, plants absorb CO₂ and water, use sunlight energy, and produce glucose and oxygen. The equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂. Oxygen is released as a byproduct.',
    keywords: ['photosynthesis', 'oxygen', 'plants', 'glucose'],
    learningLinks: [
      { title: 'Photosynthesis', url: 'https://www.khanacademy.org/science/biology/photosynthesis-in-plants' },
      { title: 'How Photosynthesis Works', url: 'https://www.youtube.com/watch?v=CMiGqjVLmkc' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-004',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Evolution',
    difficulty: 'medium',
    priority: 'high',
    question: 'Natural selection is often summarized as:',
    options: [
      'Survival of the largest',
      'Survival of the fittest',
      'Survival of the oldest',
      'Survival of the fastest'
    ],
    correctAnswer: 1,
    explanation: '"Survival of the fittest" means organisms best adapted to their environment are more likely to survive and reproduce, passing on advantageous traits. "Fittest" refers to reproductive success, not physical strength. This is Darwin\'s key insight.',
    keywords: ['natural selection', 'survival of the fittest', 'Darwin', 'adaptation'],
    learningLinks: [
      { title: 'Natural Selection', url: 'https://www.khanacademy.org/science/biology/her/evolution-and-natural-selection' },
      { title: 'Evolution Explained', url: 'https://www.youtube.com/watch?v=GhHOjC4oxh8' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-005',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Human Body',
    difficulty: 'medium',
    priority: 'high',
    question: 'Which organ system is responsible for transporting oxygen and nutrients throughout the body?',
    options: ['Respiratory system', 'Digestive system', 'Circulatory system', 'Nervous system'],
    correctAnswer: 2,
    explanation: 'The circulatory (cardiovascular) system, consisting of the heart, blood vessels, and blood, transports oxygen, nutrients, hormones, and waste products throughout the body. The heart pumps blood through arteries, capillaries, and veins.',
    keywords: ['circulatory system', 'heart', 'blood', 'transport'],
    learningLinks: [
      { title: 'Circulatory System', url: 'https://www.khanacademy.org/science/biology/human-biology/circulatory-pulmonary' },
      { title: 'How Blood Flows', url: 'https://www.youtube.com/watch?v=CWFyxn0qDEU' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-006',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Cell Division',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is the result of mitosis?',
    options: [
      'Four genetically different cells',
      'Two genetically identical cells',
      'One larger cell',
      'Two genetically different cells'
    ],
    correctAnswer: 1,
    explanation: 'Mitosis produces two genetically identical daughter cells from one parent cell. It\'s used for growth, repair, and asexual reproduction. Meiosis, in contrast, produces four genetically different cells (gametes) with half the chromosomes.',
    keywords: ['mitosis', 'cell division', 'identical cells', 'growth'],
    learningLinks: [
      { title: 'Mitosis', url: 'https://www.khanacademy.org/science/biology/cellular-molecular-biology/mitosis' },
      { title: 'Cell Division', url: 'https://www.youtube.com/watch?v=f-ldPgEfAHI' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-bio-007',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Ecology',
    difficulty: 'easy',
    priority: 'high',
    question: 'What is an organism that makes its own food called?',
    options: ['Consumer', 'Decomposer', 'Producer', 'Predator'],
    correctAnswer: 2,
    explanation: 'Producers (autotrophs) make their own food through photosynthesis or chemosynthesis. Plants, algae, and some bacteria are producers. They form the base of food chains, converting sunlight into chemical energy.',
    keywords: ['producer', 'autotroph', 'photosynthesis', 'food chain'],
    learningLinks: [
      { title: 'Ecology', url: 'https://www.khanacademy.org/science/biology/ecology' },
      { title: 'Producers and Consumers', url: 'https://www.youtube.com/watch?v=v6ubvEJ3KGM' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-008',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Genetics',
    difficulty: 'hard',
    priority: 'high',
    question: 'If a trait is recessive, it will only be expressed when:',
    options: [
      'One recessive allele is present',
      'Two recessive alleles are present',
      'A dominant allele is present',
      'The organism is male'
    ],
    correctAnswer: 1,
    explanation: 'Recessive traits are only expressed when an organism has two copies of the recessive allele (homozygous recessive). If a dominant allele is present (heterozygous), it masks the recessive trait. Example: blue eyes (bb) vs brown eyes (Bb or BB).',
    keywords: ['recessive', 'allele', 'homozygous', 'genetics'],
    learningLinks: [
      { title: 'Mendelian Genetics', url: 'https://www.khanacademy.org/science/biology/classical-genetics' },
      { title: 'Dominant vs Recessive', url: 'https://www.youtube.com/watch?v=Mehz7tCxjSE' }
    ],
    estimatedTime: 3
  },
  {
    id: 'sci-bio-009',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Human Body',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is the function of white blood cells?',
    options: [
      'Carry oxygen',
      'Fight infections',
      'Clot blood',
      'Transport nutrients'
    ],
    correctAnswer: 1,
    explanation: 'White blood cells (leukocytes) are part of the immune system and fight infections. They identify and destroy pathogens (bacteria, viruses, etc.). Red blood cells carry oxygen, and platelets help with clotting.',
    keywords: ['white blood cells', 'immune system', 'leukocytes', 'infection'],
    learningLinks: [
      { title: 'Immune System', url: 'https://www.khanacademy.org/science/biology/human-biology/immunology' },
      { title: 'Blood Cells', url: 'https://www.youtube.com/watch?v=GfRLdLKP_tg' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bio-010',
    subject: 'Science',
    topic: 'Biology',
    subtopic: 'Cellular Respiration',
    difficulty: 'hard',
    priority: 'high',
    question: 'The chemical equation for cellular respiration is:',
    options: [
      '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
      'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP',
      '2H₂ + O₂ → 2H₂O',
      'N₂ + 3H₂ → 2NH₃'
    ],
    correctAnswer: 1,
    explanation: 'Cellular respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP (energy). Glucose and oxygen are converted to carbon dioxide, water, and energy. This is essentially the reverse of photosynthesis and occurs in the mitochondria.',
    keywords: ['cellular respiration', 'ATP', 'glucose', 'oxygen'],
    learningLinks: [
      { title: 'Cellular Respiration', url: 'https://www.khanacademy.org/science/biology/cellular-respiration-and-fermentation' },
      { title: 'Respiration Explained', url: 'https://www.youtube.com/watch?v=eJ9Zjc-jdys' }
    ],
    estimatedTime: 3
  },

  // ============ BOTANY (Medium Priority) ============
  {
    id: 'sci-bot-001',
    subject: 'Science',
    topic: 'Botany',
    subtopic: 'Plant Structure',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What part of the plant absorbs water and minerals from the soil?',
    options: ['Leaves', 'Stem', 'Roots', 'Flowers'],
    correctAnswer: 2,
    explanation: 'Roots absorb water and minerals from the soil through root hairs. They also anchor the plant and may store food. Water moves up through the xylem to other parts of the plant via transpiration.',
    keywords: ['roots', 'absorption', 'water', 'minerals'],
    learningLinks: [
      { title: 'Plant Structure', url: 'https://www.khanacademy.org/science/biology/plant-biology' },
      { title: 'Root Functions', url: 'https://www.youtube.com/watch?v=X1T-7_TfrFc' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bot-002',
    subject: 'Science',
    topic: 'Botany',
    subtopic: 'Plant Transport',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What tissue transports sugars (food) in plants?',
    options: ['Xylem', 'Phloem', 'Epidermis', 'Cortex'],
    correctAnswer: 1,
    explanation: 'Phloem transports sugars (products of photosynthesis) from leaves to other parts of the plant. Xylem transports water and minerals upward from roots. Together, they form the vascular system of plants.',
    keywords: ['phloem', 'sugar transport', 'vascular tissue', 'translocation'],
    learningLinks: [
      { title: 'Plant Transport', url: 'https://www.khanacademy.org/science/biology/plant-biology' },
      { title: 'Xylem vs Phloem', url: 'https://www.youtube.com/watch?v=Ivi3xSHhFk8' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-bot-003',
    subject: 'Science',
    topic: 'Botany',
    subtopic: 'Reproduction',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is the male reproductive part of a flower called?',
    options: ['Pistil', 'Stamen', 'Petal', 'Sepal'],
    correctAnswer: 1,
    explanation: 'The stamen is the male reproductive part, consisting of the anther (produces pollen) and filament. The pistil is the female part, consisting of stigma, style, and ovary. Pollination transfers pollen from stamen to pistil.',
    keywords: ['stamen', 'anther', 'pollen', 'male reproductive'],
    learningLinks: [
      { title: 'Plant Reproduction', url: 'https://www.khanacademy.org/science/biology/plant-biology' },
      { title: 'Flower Parts', url: 'https://www.youtube.com/watch?v=TzSdC-fHVPk' }
    ],
    estimatedTime: 2
  },

  // ============ ZOOLOGY (Medium Priority) ============
  {
    id: 'sci-zoo-001',
    subject: 'Science',
    topic: 'Zoology',
    subtopic: 'Classification',
    difficulty: 'easy',
    priority: 'medium',
    question: 'Animals that have a backbone are called:',
    options: ['Invertebrates', 'Vertebrates', 'Arthropods', 'Mollusks'],
    correctAnswer: 1,
    explanation: 'Vertebrates have a backbone (vertebral column) and include fish, amphibians, reptiles, birds, and mammals. Invertebrates lack a backbone and include insects, worms, jellyfish, etc. About 97% of animals are invertebrates.',
    keywords: ['vertebrates', 'backbone', 'classification', 'animals'],
    learningLinks: [
      { title: 'Animal Classification', url: 'https://www.khanacademy.org/science/biology/her/evolution-and-natural-selection' },
      { title: 'Vertebrates vs Invertebrates', url: 'https://www.youtube.com/watch?v=HxEqIZsyJqM' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-zoo-002',
    subject: 'Science',
    topic: 'Zoology',
    subtopic: 'Mammals',
    difficulty: 'medium',
    priority: 'medium',
    question: 'Which characteristic is unique to mammals?',
    options: [
      'Laying eggs',
      'Having feathers',
      'Producing milk for young',
      'Cold-blooded metabolism'
    ],
    correctAnswer: 2,
    explanation: 'Mammals are defined by mammary glands that produce milk to feed their young. Other mammal characteristics include hair/fur, warm-bloodedness, three middle ear bones, and a neocortex brain region. Most (but not all) give live birth.',
    keywords: ['mammals', 'mammary glands', 'milk', 'warm-blooded'],
    learningLinks: [
      { title: 'Mammal Characteristics', url: 'https://www.khanacademy.org/science/biology/her/evolution-and-natural-selection' },
      { title: 'What Makes a Mammal', url: 'https://www.youtube.com/watch?v=djxNE9MKU2Q' }
    ],
    estimatedTime: 2
  },
  {
    id: 'sci-zoo-003',
    subject: 'Science',
    topic: 'Zoology',
    subtopic: 'Animal Behavior',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is hibernation?',
    options: [
      'Hunting at night',
      'Migration to warm areas',
      'A deep sleep state to survive winter',
      'Rapid reproduction'
    ],
    correctAnswer: 2,
    explanation: 'Hibernation is a state of minimal activity and metabolic depression that some animals enter during winter. Body temperature drops, heart rate slows, and energy use decreases. Bears, groundhogs, and bats are examples of hibernators.',
    keywords: ['hibernation', 'winter', 'metabolic depression', 'survival'],
    learningLinks: [
      { title: 'Animal Behavior', url: 'https://www.khanacademy.org/science/biology/her/animal-behavior' },
      { title: 'Hibernation Explained', url: 'https://www.youtube.com/watch?v=z_F7VOyIfgE' }
    ],
    estimatedTime: 2
  }
];

export default scienceQuestions;
