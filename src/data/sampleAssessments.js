// Sample student assessment data for demo purposes
// Shows 10 assessments across 4 subjects with realistic progression
export const sampleAssessments = [
  // Mathematics - Week 1 (Weak to moderate performance)
  {
    id: 1,
    subject: 'Mathematics',
    topics: {
      'Algebra': 52,          // Weak
      'Geometry': 68,         // Moderate
      'Calculus': 38,         // Weak
      'Statistics': 65,       // Moderate
      'Trigonometry': 58      // Weak
    },
    date: '2025-11-01',
    createdAt: new Date(2025, 10, 1).toISOString()
  },
  // Mathematics - Week 2 (Showing improvement)
  {
    id: 2,
    subject: 'Mathematics',
    topics: {
      'Algebra': 62,          // Moderate (+10)
      'Geometry': 75,         // Moderate (+7)
      'Calculus': 48,         // Weak (+10)
      'Statistics': 72,       // Moderate (+7)
      'Trigonometry': 66      // Moderate (+8)
    },
    date: '2025-11-08',
    createdAt: new Date(2025, 10, 8).toISOString()
  },
  // Mathematics - Week 3 (Strong improvement)
  {
    id: 3,
    subject: 'Mathematics',
    topics: {
      'Algebra': 72,          // Moderate-Strong (+10)
      'Geometry': 84,         // Strong (+9)
      'Calculus': 58,         // Weak (+10)
      'Statistics': 80,       // Strong (+8)
      'Trigonometry': 76      // Moderate-Strong (+10)
    },
    date: '2025-11-15',
    createdAt: new Date(2025, 10, 15).toISOString()
  },

  // Science - Week 1 (Mixed performance)
  {
    id: 4,
    subject: 'Science',
    topics: {
      'Physics': 48,          // Weak
      'Chemistry': 35,        // Weak
      'Biology': 78,          // Strong
      'Environmental Science': 68,  // Moderate
      'Astronomy': 55         // Weak
    },
    date: '2025-11-02',
    createdAt: new Date(2025, 10, 2).toISOString()
  },
  // Science - Week 2 (Improvement in weak areas)
  {
    id: 5,
    subject: 'Science',
    topics: {
      'Physics': 58,          // Weak (+10)
      'Chemistry': 45,        // Weak (+10)
      'Biology': 82,          // Strong (+4)
      'Environmental Science': 75,  // Moderate (+7)
      'Astronomy': 65         // Moderate (+10)
    },
    date: '2025-11-09',
    createdAt: new Date(2025, 10, 9).toISOString()
  },
  // Science - Week 3 (Continuing progress)
  {
    id: 6,
    subject: 'Science',
    topics: {
      'Physics': 68,          // Moderate (+10)
      'Chemistry': 56,        // Weak (+11)
      'Biology': 88,          // Strong (+6)
      'Environmental Science': 82,  // Strong (+7)
      'Astronomy': 75         // Moderate (+10)
    },
    date: '2025-11-16',
    createdAt: new Date(2025, 10, 16).toISOString()
  },

  // English - Week 1 (Generally good, but weak writing)
  {
    id: 7,
    subject: 'English',
    topics: {
      'Grammar': 72,          // Moderate
      'Literature': 78,       // Strong
      'Vocabulary': 70,       // Moderate
      'Writing': 48,          // Weak
      'Comprehension': 75     // Moderate
    },
    date: '2025-11-03',
    createdAt: new Date(2025, 10, 3).toISOString()
  },
  // English - Week 2 (Improvement in all areas)
  {
    id: 8,
    subject: 'English',
    topics: {
      'Grammar': 78,          // Strong (+6)
      'Literature': 84,       // Strong (+6)
      'Vocabulary': 76,       // Moderate (+6)
      'Writing': 58,          // Weak (+10)
      'Comprehension': 82     // Strong (+7)
    },
    date: '2025-11-10',
    createdAt: new Date(2025, 10, 10).toISOString()
  },
  // English - Week 3 (Strong performance overall)
  {
    id: 9,
    subject: 'English',
    topics: {
      'Grammar': 84,          // Strong (+6)
      'Literature': 88,       // Strong (+4)
      'Vocabulary': 82,       // Strong (+6)
      'Writing': 68,          // Moderate (+10)
      'Comprehension': 88     // Strong (+6)
    },
    date: '2025-11-17',
    createdAt: new Date(2025, 10, 17).toISOString()
  },

  // History - Week 1 (Mixed performance, weak medieval)
  {
    id: 10,
    subject: 'History',
    topics: {
      'Ancient History': 72,          // Moderate
      'Medieval History': 48,         // Weak
      'Modern History': 75,           // Moderate-Strong
      'World War History': 55,        // Weak
      'Cultural History': 78          // Strong
    },
    date: '2025-11-04',
    createdAt: new Date(2025, 10, 4).toISOString()
  }
];
