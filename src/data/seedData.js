// Sample question bank data for seeding Firebase
export const questionBankData = {
  Mathematics: {
    Algebra: {
      easy: [
        {
          question: "Solve: 2x + 5 = 13",
          options: ["x = 4", "x = 3", "x = 5", "x = 6"],
          answer: "x = 4",
          difficulty: "easy",
          subject: "Mathematics",
          topic: "Algebra"
        },
        {
          question: "What is 3² + 4²?",
          options: ["7", "12", "25", "49"],
          answer: "25",
          difficulty: "easy",
          subject: "Mathematics",
          topic: "Algebra"
        }
      ],
      medium: [
        {
          question: "Solve: x² - 5x + 6 = 0",
          options: ["x = 2, 3", "x = 1, 6", "x = 2, 4", "x = 3, 4"],
          answer: "x = 2, 3",
          difficulty: "medium",
          subject: "Mathematics",
          topic: "Algebra"
        }
      ]
    }
  },
  Science: {
    Physics: {
      easy: [
        {
          question: "What is the SI unit of force?",
          options: ["Watt", "Newton", "Joule", "Pascal"],
          answer: "Newton",
          difficulty: "easy",
          subject: "Science",
          topic: "Physics"
        }
      ]
    }
  }
};

export const resourcesData = [
  {
    id: "khan-math",
    title: "Khan Academy - Algebra",
    url: "https://www.khanacademy.org/math/algebra",
    type: "video",
    relevance: 0.95
  }
];
