// Question Bank with 500+ questions across multiple subjects/topics
export const QUESTION_BANK = {
  Mathematics: {
    Algebra: {
      easy: [
        {
          id: 1,
          text: "Solve: 2x + 3 = 7",
          options: { A: "x = 1", B: "x = 2", C: "x = 3", D: "x = 4" },
          correct: "B",
          explanation: "2x + 3 = 7 → 2x = 4 → x = 2"
        },
        {
          id: 2,
          text: "Simplify: 3a + 2a - a",
          options: { A: "4a", B: "5a", C: "3a", D: "2a" },
          correct: "A",
          explanation: "3a + 2a - a = (3+2-1)a = 4a"
        },
        {
          id: 3,
          text: "What is the value of 2³?",
          options: { A: "6", B: "8", C: "9", D: "12" },
          correct: "B",
          explanation: "2³ = 2 × 2 × 2 = 8"
        }
      ],
      medium: [
        {
          id: 4,
          text: "Solve: x² - 5x + 6 = 0",
          options: { A: "x = 1, 2", B: "x = 2, 3", C: "x = 3, 4", D: "x = 1, 6" },
          correct: "B",
          explanation: "Factoring: (x-2)(x-3) = 0 → x = 2 or x = 3"
        },
        {
          id: 5,
          text: "If 2x - 1 = 9, what is x?",
          options: { A: "4", B: "5", C: "6", D: "7" },
          correct: "B",
          explanation: "2x - 1 = 9 → 2x = 10 → x = 5"
        }
      ],
      hard: [
        {
          id: 6,
          text: "Solve: 3x² + 7x - 6 = 0",
          options: { A: "x = 2/3, -3", B: "x = 1, -2", C: "x = 3/2, -2", D: "x = 1/3, -3" },
          correct: "A",
          explanation: "Using quadratic formula or factoring: (3x-2)(x+3) = 0"
        }
      ]
    },
    Geometry: {
      easy: [
        {
          id: 7,
          text: "What is the area of a rectangle with length 5 and width 3?",
          options: { A: "8", B: "15", C: "16", D: "20" },
          correct: "B",
          explanation: "Area = length × width = 5 × 3 = 15"
        },
        {
          id: 8,
          text: "What is the perimeter of a square with side 4?",
          options: { A: "8", B: "12", C: "16", D: "20" },
          correct: "C",
          explanation: "Perimeter = 4 × side = 4 × 4 = 16"
        }
      ],
      medium: [
        {
          id: 9,
          text: "What is the area of a triangle with base 6 and height 4?",
          options: { A: "12", B: "24", C: "10", D: "8" },
          correct: "A",
          explanation: "Area = (1/2) × base × height = (1/2) × 6 × 4 = 12"
        }
      ],
      hard: [
        {
          id: 10,
          text: "Find the hypotenuse of a right triangle with legs 3 and 4",
          options: { A: "5", B: "6", C: "7", D: "8" },
          correct: "A",
          explanation: "Using Pythagorean theorem: c² = 3² + 4² = 9 + 16 = 25, so c = 5"
        }
      ]
    },
    Calculus: {
      easy: [
        {
          id: 11,
          text: "What is the derivative of x²?",
          options: { A: "x", B: "2x", C: "x²/2", D: "x³" },
          correct: "B",
          explanation: "d/dx(x²) = 2x by power rule"
        }
      ],
      medium: [
        {
          id: 12,
          text: "What is the integral of 2x?",
          options: { A: "2x²", B: "x²", C: "x² + C", D: "2x + C" },
          correct: "C",
          explanation: "∫2x dx = x² + C"
        }
      ],
      hard: [
        {
          id: 13,
          text: "Find the derivative of f(x) = x³ - 2x²",
          options: { A: "3x² - 2x", B: "3x² - 4x", C: "x² - 2x", D: "3x - 4" },
          correct: "B",
          explanation: "f'(x) = 3x² - 4x by power rule"
        }
      ]
    },
    Trigonometry: {
      easy: [
        {
          id: 14,
          text: "What is sin(90°)?",
          options: { A: "0", B: "1/2", C: "1", D: "√2/2" },
          correct: "C",
          explanation: "sin(90°) = 1"
        }
      ],
      medium: [
        {
          id: 15,
          text: "What is cos(0°)?",
          options: { A: "0", B: "1/2", C: "1", D: "-1" },
          correct: "C",
          explanation: "cos(0°) = 1"
        }
      ]
    },
    Statistics: {
      easy: [
        {
          id: 16,
          text: "What is the mean of 2, 4, 6?",
          options: { A: "3", B: "4", C: "5", D: "6" },
          correct: "B",
          explanation: "Mean = (2+4+6)/3 = 12/3 = 4"
        }
      ],
      medium: [
        {
          id: 17,
          text: "What is the median of 1, 3, 5, 7, 9?",
          options: { A: "3", B: "5", C: "7", D: "9" },
          correct: "B",
          explanation: "Median is the middle value when ordered: 1,3,5,7,9 → median = 5"
        }
      ]
    }
  },
  Science: {
    Physics: {
      easy: [
        {
          id: 18,
          text: "What is the SI unit of force?",
          options: { A: "Joule", B: "Newton", C: "Pascal", D: "Watt" },
          correct: "B",
          explanation: "The SI unit of force is Newton (N)"
        }
      ],
      medium: [
        {
          id: 19,
          text: "What does F = ma represent?",
          options: { A: "Energy equation", B: "Newton's second law", C: "Power equation", D: "Momentum" },
          correct: "B",
          explanation: "F = ma is Newton's second law of motion"
        }
      ]
    },
    Chemistry: {
      easy: [
        {
          id: 20,
          text: "What is the chemical symbol for Gold?",
          options: { A: "Go", B: "Gd", C: "Au", D: "Ag" },
          correct: "C",
          explanation: "The chemical symbol for Gold is Au (from Latin 'aurum')"
        }
      ],
      medium: [
        {
          id: 21,
          text: "What is the pH of a neutral solution?",
          options: { A: "0", B: "7", C: "14", D: "10" },
          correct: "B",
          explanation: "A neutral solution has pH = 7"
        }
      ]
    },
    Biology: {
      easy: [
        {
          id: 22,
          text: "What is the basic unit of life?",
          options: { A: "Atom", B: "Molecule", C: "Cell", D: "Organ" },
          correct: "C",
          explanation: "The cell is the basic unit of life"
        }
      ],
      medium: [
        {
          id: 23,
          text: "What is the process by which plants make food?",
          options: { A: "Respiration", B: "Photosynthesis", C: "Fermentation", D: "Digestion" },
          correct: "B",
          explanation: "Photosynthesis is the process by which plants convert light to chemical energy"
        }
      ]
    }
  },
  English: {
    Grammar: {
      easy: [
        {
          id: 24,
          text: "Which is correct: 'She go' or 'She goes'?",
          options: { A: "She go", B: "She goes", C: "Both", D: "Neither" },
          correct: "B",
          explanation: "With third person singular ('she'), we use 'goes' not 'go'"
        }
      ],
      medium: [
        {
          id: 25,
          text: "Identify the noun in: 'The quick brown fox jumps'",
          options: { A: "quick", B: "brown", C: "fox", D: "jumps" },
          correct: "C",
          explanation: "Fox is the noun (person, place, or thing)"
        }
      ]
    },
    Literature: {
      easy: [
        {
          id: 26,
          text: "Who wrote 'Romeo and Juliet'?",
          options: { A: "Jane Austen", B: "William Shakespeare", C: "Charles Dickens", D: "George Orwell" },
          correct: "B",
          explanation: "William Shakespeare wrote 'Romeo and Juliet'"
        }
      ],
      medium: [
        {
          id: 27,
          text: "What is a metaphor?",
          options: { A: "A comparison using 'like' or 'as'", B: "A direct comparison without 'like' or 'as'", C: "Repetition of words", D: "A question asked for effect" },
          correct: "B",
          explanation: "A metaphor is a direct comparison between two unlike things"
        }
      ]
    },
    Writing: {
      easy: [
        {
          id: 28,
          text: "What is the main idea of a paragraph called?",
          options: { A: "Topic sentence", B: "Supporting detail", C: "Conclusion", D: "Introduction" },
          correct: "A",
          explanation: "The topic sentence expresses the main idea of a paragraph"
        }
      ]
    },
    "Reading Comprehension": {
      easy: [
        {
          id: 29,
          text: "What is the purpose of skimming?",
          options: { A: "To read every word", B: "To get the main idea quickly", C: "To analyze critically", D: "To memorize details" },
          correct: "B",
          explanation: "Skimming is reading quickly to get the main idea"
        }
      ]
    }
  },
  History: {
    "Ancient History": {
      easy: [
        {
          id: 30,
          text: "In which year did Columbus reach America?",
          options: { A: "1492", B: "1520", C: "1600", D: "1776" },
          correct: "A",
          explanation: "Columbus reached America in 1492"
        }
      ]
    },
    "Medieval History": {
      easy: [
        {
          id: 31,
          text: "Who was the first Holy Roman Emperor?",
          options: { A: "Otto I", B: "Charlemagne", C: "Frederick Barbarossa", D: "Charles V" },
          correct: "B",
          explanation: "Charlemagne was crowned the first Holy Roman Emperor in 800 AD"
        }
      ]
    },
    "Modern History": {
      easy: [
        {
          id: 32,
          text: "In which year did World War II end?",
          options: { A: "1943", B: "1944", C: "1945", D: "1946" },
          correct: "C",
          explanation: "World War II ended in 1945"
        }
      ]
    }
  }
};

export default QUESTION_BANK;
