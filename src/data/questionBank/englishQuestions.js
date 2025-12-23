/**
 * English Questions Database
 * Contains 40+ meticulously crafted questions across 4 topics:
 * - Literature (10 questions) - High Priority
 * - Grammar (10 questions) - High Priority  
 * - Vocabulary (10 questions) - Medium Priority
 * - Writing (10 questions) - Medium Priority
 * 
 * Difficulty distribution: 30% Easy, 50% Medium, 20% Hard
 */

export const englishQuestions = [
  // ============ LITERATURE (High Priority) ============
  {
    id: 'eng-lit-001',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Shakespeare',
    difficulty: 'easy',
    priority: 'high',
    question: 'Who wrote the play "Romeo and Juliet"?',
    options: [
      'Charles Dickens',
      'William Shakespeare',
      'Jane Austen',
      'Mark Twain'
    ],
    correctAnswer: 1,
    explanation: 'William Shakespeare wrote "Romeo and Juliet" around 1594-1596. It is one of his most famous tragedies, telling the story of two young lovers from feuding families in Verona, Italy. Shakespeare is considered the greatest writer in the English language.',
    keywords: ['Shakespeare', 'Romeo and Juliet', 'tragedy', 'playwright'],
    learningLinks: [
      { title: 'Khan Academy - Shakespeare', url: 'https://www.khanacademy.org/humanities/renaissance-reformation/renaissance-venetian/shakespeare/v/shakespeare-intro' },
      { title: 'Romeo and Juliet Analysis', url: 'https://www.youtube.com/watch?v=5ywDXKSZpWM' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-002',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Poetry',
    difficulty: 'medium',
    priority: 'high',
    question: 'What literary device involves giving human qualities to non-human things?',
    options: [
      'Simile',
      'Metaphor',
      'Personification',
      'Alliteration'
    ],
    correctAnswer: 2,
    explanation: 'Personification is a figure of speech where human qualities, characteristics, or emotions are attributed to non-human entities, animals, or abstract concepts. For example, "The wind whispered through the trees" gives the wind the human ability to whisper.',
    keywords: ['personification', 'literary device', 'figurative language', 'poetry'],
    learningLinks: [
      { title: 'Literary Devices Explained', url: 'https://www.youtube.com/watch?v=09yMXGMxBUY' },
      { title: 'Khan Academy - Figurative Language', url: 'https://www.khanacademy.org/ela/cc-5th-reading-vocab/x798e47233f8015f9:cc-5th-figurative-language' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-003',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Novel Analysis',
    difficulty: 'medium',
    priority: 'high',
    question: 'In "To Kill a Mockingbird," who is the narrator of the story?',
    options: [
      'Atticus Finch',
      'Boo Radley',
      'Scout Finch',
      'Tom Robinson'
    ],
    correctAnswer: 2,
    explanation: 'Scout Finch (Jean Louise Finch) narrates "To Kill a Mockingbird" by Harper Lee. The story is told from her perspective as a young girl growing up in Maycomb, Alabama during the Great Depression, watching her father defend a Black man accused of a crime he didn\'t commit.',
    keywords: ['To Kill a Mockingbird', 'Harper Lee', 'Scout Finch', 'narrator', 'point of view'],
    learningLinks: [
      { title: 'To Kill a Mockingbird Summary', url: 'https://www.youtube.com/watch?v=kUGKfZlXygk' },
      { title: 'Character Analysis', url: 'https://www.khanacademy.org/humanities/ap-us-history' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-004',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Literary Terms',
    difficulty: 'hard',
    priority: 'high',
    question: 'What is the term for a character who contrasts with another character to highlight particular qualities?',
    options: [
      'Protagonist',
      'Antagonist',
      'Foil',
      'Archetype'
    ],
    correctAnswer: 2,
    explanation: 'A foil is a character who contrasts with another character—usually the protagonist—to highlight particular qualities of the other character. For example, in Harry Potter, Draco Malfoy serves as a foil to Harry, emphasizing Harry\'s courage and moral character through their differences.',
    keywords: ['foil', 'character', 'literary term', 'contrast'],
    learningLinks: [
      { title: 'Literary Terms Explained', url: 'https://www.youtube.com/watch?v=msN7HNncHik' },
      { title: 'Character Types in Literature', url: 'https://www.youtube.com/watch?v=aYkuuu9u3EI' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-lit-005',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Poetry',
    difficulty: 'easy',
    priority: 'high',
    question: 'How many lines does a traditional sonnet contain?',
    options: [
      '10 lines',
      '12 lines',
      '14 lines',
      '16 lines'
    ],
    correctAnswer: 2,
    explanation: 'A traditional sonnet contains exactly 14 lines. There are two main types: the Shakespearean (English) sonnet with three quatrains and a couplet, and the Petrarchan (Italian) sonnet with an octave and sestet. Both forms have specific rhyme schemes and typically explore themes of love.',
    keywords: ['sonnet', 'poetry', '14 lines', 'Shakespeare', 'Petrarch'],
    learningLinks: [
      { title: 'Understanding Sonnets', url: 'https://www.youtube.com/watch?v=Rl_zHaVPsyU' },
      { title: 'Khan Academy - Poetry', url: 'https://www.khanacademy.org/humanities/art-history/literary-genres/poetry' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-006',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Drama',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is dramatic irony?',
    options: [
      'When the audience knows something the characters do not',
      'When characters say the opposite of what they mean',
      'When events turn out opposite to expectations',
      'When coincidences drive the plot'
    ],
    correctAnswer: 0,
    explanation: 'Dramatic irony occurs when the audience or reader knows something that the characters in the story do not know. This creates tension and suspense. A classic example is in Romeo and Juliet when the audience knows Juliet is alive but Romeo believes she is dead.',
    keywords: ['dramatic irony', 'irony', 'literary device', 'drama'],
    learningLinks: [
      { title: 'Types of Irony Explained', url: 'https://www.youtube.com/watch?v=EkPL37MX_rY' },
      { title: 'Dramatic Irony Examples', url: 'https://www.youtube.com/watch?v=Z7eLcNJVqRE' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-lit-007',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Novel Analysis',
    difficulty: 'medium',
    priority: 'high',
    question: 'What genre is George Orwell\'s "1984"?',
    options: [
      'Romance',
      'Dystopian Fiction',
      'Historical Fiction',
      'Mystery'
    ],
    correctAnswer: 1,
    explanation: '"1984" by George Orwell is a dystopian novel set in a totalitarian society ruled by Big Brother. Published in 1949, it explores themes of surveillance, propaganda, and the manipulation of truth. Dystopian fiction depicts an imagined state where life is extremely bad due to oppression or terror.',
    keywords: ['1984', 'George Orwell', 'dystopian', 'Big Brother', 'totalitarian'],
    learningLinks: [
      { title: '1984 Analysis', url: 'https://www.youtube.com/watch?v=hGlDVXEGpgs' },
      { title: 'Understanding Dystopia', url: 'https://www.youtube.com/watch?v=6a6kbU88wu0' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-008',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Shakespeare',
    difficulty: 'hard',
    priority: 'high',
    question: 'In Shakespeare\'s "Macbeth," what does "Fair is foul, and foul is fair" suggest about the play\'s themes?',
    options: [
      'Good weather is coming',
      'Appearances can be deceiving; moral ambiguity exists',
      'The witches are beautiful',
      'Scotland has bad weather'
    ],
    correctAnswer: 1,
    explanation: 'This paradoxical statement by the witches establishes the theme of moral ambiguity that runs throughout "Macbeth." It suggests that appearances are deceptive—what seems good may be evil and vice versa. This theme manifests in Macbeth\'s transformation from hero to tyrant and the play\'s exploration of guilt and conscience.',
    keywords: ['Macbeth', 'paradox', 'moral ambiguity', 'theme', 'witches'],
    learningLinks: [
      { title: 'Macbeth Themes Analysis', url: 'https://www.youtube.com/watch?v=7jzGUu2_6Jc' },
      { title: 'Shakespeare Macbeth Guide', url: 'https://www.youtube.com/watch?v=D7KpxOs3gBo' }
    ],
    estimatedTime: 4
  },
  {
    id: 'eng-lit-009',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'American Literature',
    difficulty: 'easy',
    priority: 'high',
    question: 'Who wrote "The Great Gatsby"?',
    options: [
      'Ernest Hemingway',
      'F. Scott Fitzgerald',
      'John Steinbeck',
      'William Faulkner'
    ],
    correctAnswer: 1,
    explanation: 'F. Scott Fitzgerald wrote "The Great Gatsby," published in 1925. Set during the Jazz Age, it explores themes of the American Dream, wealth, and social class through the mysterious millionaire Jay Gatsby. It is considered one of the greatest American novels of the 20th century.',
    keywords: ['Great Gatsby', 'F. Scott Fitzgerald', 'Jazz Age', 'American Dream'],
    learningLinks: [
      { title: 'The Great Gatsby Summary', url: 'https://www.youtube.com/watch?v=xw9Au9OoN88' },
      { title: 'American Literature Overview', url: 'https://www.khanacademy.org/humanities/us-history' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-lit-010',
    subject: 'English',
    topic: 'Literature',
    subtopic: 'Literary Movements',
    difficulty: 'hard',
    priority: 'high',
    question: 'Which literary movement emphasized emotion, individualism, and nature, often as a reaction against industrialization?',
    options: [
      'Realism',
      'Romanticism',
      'Modernism',
      'Naturalism'
    ],
    correctAnswer: 1,
    explanation: 'Romanticism (late 18th-mid 19th century) emphasized emotion, imagination, individualism, and the beauty of nature. Writers like Wordsworth, Coleridge, Keats, and Shelley reacted against the rationalism of the Enlightenment and the dehumanizing effects of the Industrial Revolution by celebrating the sublime in nature and authentic human emotion.',
    keywords: ['Romanticism', 'literary movement', 'emotion', 'nature', 'individualism'],
    learningLinks: [
      { title: 'Romanticism Explained', url: 'https://www.youtube.com/watch?v=OiRWBI0JTYQ' },
      { title: 'Literary Movements Timeline', url: 'https://www.youtube.com/watch?v=xlRVWLT-xDM' }
    ],
    estimatedTime: 4
  },

  // ============ GRAMMAR (High Priority) ============
  {
    id: 'eng-gram-001',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Parts of Speech',
    difficulty: 'easy',
    priority: 'high',
    question: 'Which part of speech describes a noun or pronoun?',
    options: [
      'Verb',
      'Adverb',
      'Adjective',
      'Preposition'
    ],
    correctAnswer: 2,
    explanation: 'An adjective is a word that describes, modifies, or gives more information about a noun or pronoun. Adjectives can describe qualities (beautiful, tall), quantities (many, few), or demonstrate which one (this, that). Examples: "The RED car" or "She is INTELLIGENT."',
    keywords: ['adjective', 'parts of speech', 'noun', 'modifier'],
    learningLinks: [
      { title: 'Parts of Speech', url: 'https://www.khanacademy.org/humanities/grammar/parts-of-speech-the-basics' },
      { title: 'Adjectives Tutorial', url: 'https://www.youtube.com/watch?v=4S-LYrABx-I' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-gram-002',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Sentence Structure',
    difficulty: 'medium',
    priority: 'high',
    question: 'What is a complex sentence?',
    options: [
      'A sentence with only a subject and verb',
      'A sentence with two independent clauses',
      'A sentence with one independent clause and at least one dependent clause',
      'A sentence with multiple adjectives'
    ],
    correctAnswer: 2,
    explanation: 'A complex sentence contains one independent clause (can stand alone) and at least one dependent clause (cannot stand alone). The dependent clause is connected by subordinating conjunctions like "because," "although," "when," or "if." Example: "I stayed home BECAUSE it was raining."',
    keywords: ['complex sentence', 'independent clause', 'dependent clause', 'subordinating conjunction'],
    learningLinks: [
      { title: 'Sentence Types Explained', url: 'https://www.youtube.com/watch?v=g9r_nYyChQ0' },
      { title: 'Khan Academy - Sentences', url: 'https://www.khanacademy.org/humanities/grammar/syntax-sentences-and-clauses' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-gram-003',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Punctuation',
    difficulty: 'easy',
    priority: 'high',
    question: 'Which punctuation mark is used to show possession?',
    options: [
      'Comma',
      'Apostrophe',
      'Semicolon',
      'Colon'
    ],
    correctAnswer: 1,
    explanation: 'An apostrophe (') is used to show possession. For singular nouns, add \'s (dog\'s bone). For plural nouns ending in s, add only an apostrophe (dogs\' bones). Apostrophes are also used in contractions (don\'t, it\'s). Note: "its" (possessive) has no apostrophe, while "it\'s" means "it is."',
    keywords: ['apostrophe', 'possession', 'punctuation', 'possessive'],
    learningLinks: [
      { title: 'Apostrophe Rules', url: 'https://www.youtube.com/watch?v=My67yH0Kf_8' },
      { title: 'Punctuation Guide', url: 'https://www.khanacademy.org/humanities/grammar/punctuation-the-comma-and-the-apostrophe' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-gram-004',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Verb Tenses',
    difficulty: 'medium',
    priority: 'high',
    question: 'Which sentence uses the past perfect tense correctly?',
    options: [
      'I have eaten breakfast.',
      'I had eaten breakfast before she arrived.',
      'I ate breakfast yesterday.',
      'I am eating breakfast.'
    ],
    correctAnswer: 1,
    explanation: 'The past perfect tense (had + past participle) describes an action completed before another past action. "I HAD EATEN breakfast before she arrived" shows that eating was completed before the arrival. This tense establishes a clear sequence of past events.',
    keywords: ['past perfect', 'verb tense', 'had', 'sequence of events'],
    learningLinks: [
      { title: 'Past Perfect Tense', url: 'https://www.youtube.com/watch?v=XJE8tF_kzvI' },
      { title: 'Verb Tenses Overview', url: 'https://www.khanacademy.org/humanities/grammar/verb-tenses-and-verb-forms' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-gram-005',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Subject-Verb Agreement',
    difficulty: 'medium',
    priority: 'high',
    question: 'Which sentence has correct subject-verb agreement?',
    options: [
      'The group of students are ready.',
      'The group of students is ready.',
      'Each of the students are responsible.',
      'Neither of them are coming.'
    ],
    correctAnswer: 1,
    explanation: '"The group of students IS ready" is correct because the subject is "group" (singular), not "students." Collective nouns like group, team, and family take singular verbs when acting as a unit. "Each" and "neither" also take singular verbs: "Each IS" and "Neither IS."',
    keywords: ['subject-verb agreement', 'collective noun', 'singular', 'plural'],
    learningLinks: [
      { title: 'Subject-Verb Agreement', url: 'https://www.youtube.com/watch?v=2_eIE-xQVXc' },
      { title: 'Tricky Agreement Cases', url: 'https://www.khanacademy.org/humanities/grammar/syntax-conventions-of-standard-english' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-gram-006',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Pronouns',
    difficulty: 'hard',
    priority: 'high',
    question: 'In the sentence "Between you and ___," which pronoun correctly completes it?',
    options: [
      'I',
      'me',
      'myself',
      'mine'
    ],
    correctAnswer: 1,
    explanation: '"Between you and ME" is correct. After prepositions like "between," "with," "to," and "for," use object pronouns (me, him, her, us, them), not subject pronouns (I, he, she, we, they). "Myself" is a reflexive pronoun used only when the subject and object are the same person.',
    keywords: ['pronoun', 'object pronoun', 'preposition', 'between you and me'],
    learningLinks: [
      { title: 'Pronoun Cases', url: 'https://www.youtube.com/watch?v=h1KrjHN6xnA' },
      { title: 'Common Pronoun Errors', url: 'https://www.khanacademy.org/humanities/grammar/parts-of-speech-the-pronoun' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-gram-007',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Modifiers',
    difficulty: 'hard',
    priority: 'high',
    question: 'What error does this sentence contain: "Running quickly, the finish line was crossed"?',
    options: [
      'Comma splice',
      'Dangling modifier',
      'Run-on sentence',
      'Fragment'
    ],
    correctAnswer: 1,
    explanation: 'This sentence has a dangling modifier. "Running quickly" should logically modify the person running, but instead it modifies "the finish line" (which cannot run). Correct: "Running quickly, SHE crossed the finish line" or "THE RUNNER, running quickly, crossed the finish line."',
    keywords: ['dangling modifier', 'misplaced modifier', 'grammar error', 'sentence structure'],
    learningLinks: [
      { title: 'Dangling Modifiers', url: 'https://www.youtube.com/watch?v=iLMJ9U6_3xU' },
      { title: 'Modifier Placement', url: 'https://www.khanacademy.org/humanities/grammar/syntax-conventions-of-standard-english' }
    ],
    estimatedTime: 4
  },
  {
    id: 'eng-gram-008',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Punctuation',
    difficulty: 'medium',
    priority: 'high',
    question: 'When should a semicolon be used?',
    options: [
      'Before a list',
      'To connect two independent clauses without a conjunction',
      'After a greeting in a letter',
      'To show possession'
    ],
    correctAnswer: 1,
    explanation: 'A semicolon connects two closely related independent clauses without using a conjunction (and, but, or). Example: "I love reading; it expands my imagination." Semicolons can also separate items in a list when items contain commas: "Cities include Paris, France; Rome, Italy; and Tokyo, Japan."',
    keywords: ['semicolon', 'independent clause', 'punctuation', 'conjunction'],
    learningLinks: [
      { title: 'Semicolon Usage', url: 'https://www.youtube.com/watch?v=th-zyfvwDdI' },
      { title: 'Punctuation Mastery', url: 'https://www.khanacademy.org/humanities/grammar/punctuation-the-comma-and-the-apostrophe' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-gram-009',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Parts of Speech',
    difficulty: 'easy',
    priority: 'high',
    question: 'Which word is a conjunction: "The cat AND the dog played together"?',
    options: [
      'cat',
      'and',
      'played',
      'together'
    ],
    correctAnswer: 1,
    explanation: '"And" is a conjunction—a word that connects words, phrases, or clauses. Coordinating conjunctions (for, and, nor, but, or, yet, so—remember FANBOYS) connect equal elements. Subordinating conjunctions (because, although, when) connect dependent clauses to independent clauses.',
    keywords: ['conjunction', 'FANBOYS', 'coordinating', 'connecting words'],
    learningLinks: [
      { title: 'Conjunctions Explained', url: 'https://www.youtube.com/watch?v=kitBpGfkPnI' },
      { title: 'Parts of Speech', url: 'https://www.khanacademy.org/humanities/grammar/parts-of-speech-the-basics' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-gram-010',
    subject: 'English',
    topic: 'Grammar',
    subtopic: 'Active vs Passive Voice',
    difficulty: 'medium',
    priority: 'high',
    question: 'Which sentence is in passive voice?',
    options: [
      'The chef cooked the meal.',
      'The meal was cooked by the chef.',
      'The chef is cooking.',
      'The chef cooks well.'
    ],
    correctAnswer: 1,
    explanation: '"The meal was cooked by the chef" is passive voice because the subject (meal) receives the action. Passive voice uses a form of "to be" + past participle. Active voice: subject performs the action. Passive is useful when the action is more important than the doer or when the doer is unknown.',
    keywords: ['passive voice', 'active voice', 'sentence structure', 'verb form'],
    learningLinks: [
      { title: 'Active vs Passive Voice', url: 'https://www.youtube.com/watch?v=ycYdcKCcd5s' },
      { title: 'Voice in Writing', url: 'https://www.khanacademy.org/humanities/grammar/syntax-conventions-of-standard-english' }
    ],
    estimatedTime: 3
  },

  // ============ VOCABULARY (Medium Priority) ============
  {
    id: 'eng-vocab-001',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Word Meanings',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What does "benevolent" mean?',
    options: [
      'Angry and hostile',
      'Kind and generous',
      'Sad and depressed',
      'Confused and lost'
    ],
    correctAnswer: 1,
    explanation: '"Benevolent" means well-meaning, kind, and generous. It comes from the Latin "bene" (well) and "volent" (wishing). A benevolent person wishes good for others. Related words: benevolence (noun), benevolently (adverb). Antonyms: malevolent, hostile, cruel.',
    keywords: ['benevolent', 'kind', 'generous', 'vocabulary'],
    learningLinks: [
      { title: 'Vocabulary Building', url: 'https://www.youtube.com/watch?v=wYvQNiRE0RM' },
      { title: 'Latin Roots', url: 'https://www.khanacademy.org/humanities/grammar/word-origins-and-usage' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-vocab-002',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Context Clues',
    difficulty: 'medium',
    priority: 'medium',
    question: 'In "The parsimonious man refused to donate even a dollar," what does "parsimonious" mean?',
    options: [
      'Wealthy',
      'Generous',
      'Extremely stingy',
      'Religious'
    ],
    correctAnswer: 2,
    explanation: '"Parsimonious" means extremely unwilling to spend money; stingy or miserly. The context clue "refused to donate even a dollar" suggests extreme reluctance to part with money. Synonyms: frugal, thrifty, cheap. The context of the sentence helps determine meaning.',
    keywords: ['parsimonious', 'stingy', 'context clues', 'vocabulary'],
    learningLinks: [
      { title: 'Using Context Clues', url: 'https://www.youtube.com/watch?v=DkTgxO99l7Q' },
      { title: 'Vocabulary Strategies', url: 'https://www.khanacademy.org/ela/cc-6th-reading-vocab' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-vocab-003',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Synonyms and Antonyms',
    difficulty: 'easy',
    priority: 'medium',
    question: 'Which word is an antonym of "ancient"?',
    options: [
      'Old',
      'Modern',
      'Historic',
      'Vintage'
    ],
    correctAnswer: 1,
    explanation: '"Modern" is an antonym (opposite) of "ancient." Ancient means very old or belonging to the distant past, while modern means relating to the present or recent times. Understanding antonyms and synonyms expands vocabulary and improves comprehension and writing skills.',
    keywords: ['antonym', 'ancient', 'modern', 'opposite'],
    learningLinks: [
      { title: 'Synonyms and Antonyms', url: 'https://www.youtube.com/watch?v=HhZW-jn-eyA' },
      { title: 'Word Relationships', url: 'https://www.khanacademy.org/ela/cc-4th-reading-vocab' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-vocab-004',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Word Roots',
    difficulty: 'medium',
    priority: 'medium',
    question: 'The root "bio" means:',
    options: [
      'Death',
      'Life',
      'Earth',
      'Water'
    ],
    correctAnswer: 1,
    explanation: 'The Greek root "bio" means life. It appears in many words: biology (study of life), biography (written account of someone\'s life), antibiotic (against living bacteria), biodiversity (variety of life). Learning roots helps decode unfamiliar words.',
    keywords: ['bio', 'root word', 'Greek', 'life'],
    learningLinks: [
      { title: 'Greek and Latin Roots', url: 'https://www.youtube.com/watch?v=1aQV0_JD8Ls' },
      { title: 'Word Origins', url: 'https://www.khanacademy.org/humanities/grammar/word-origins-and-usage' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-vocab-005',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Word Meanings',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What does "ubiquitous" mean?',
    options: [
      'Very rare',
      'Present everywhere',
      'Extremely large',
      'Highly dangerous'
    ],
    correctAnswer: 1,
    explanation: '"Ubiquitous" means present, appearing, or found everywhere. Example: "Smartphones have become ubiquitous in modern society." From Latin "ubique" (everywhere). It describes something so common that it seems to be everywhere at once.',
    keywords: ['ubiquitous', 'everywhere', 'common', 'vocabulary'],
    learningLinks: [
      { title: 'Advanced Vocabulary', url: 'https://www.youtube.com/watch?v=LH-3vCPZVfk' },
      { title: 'SAT Vocabulary', url: 'https://www.khanacademy.org/test-prep/sat' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-vocab-006',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Prefixes',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What does the prefix "un-" typically mean?',
    options: [
      'More than',
      'Not or opposite of',
      'Before',
      'Again'
    ],
    correctAnswer: 1,
    explanation: 'The prefix "un-" means "not" or "opposite of." Examples: unhappy (not happy), undo (reverse), unfair (not fair), unknown (not known). Prefixes are added to the beginning of words to change their meaning. Learning prefixes helps understand new words.',
    keywords: ['prefix', 'un-', 'not', 'opposite'],
    learningLinks: [
      { title: 'Prefixes and Suffixes', url: 'https://www.youtube.com/watch?v=hxPCxSQqJbs' },
      { title: 'Word Parts', url: 'https://www.khanacademy.org/ela/cc-3rd-reading-vocab' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-vocab-007',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Academic Words',
    difficulty: 'hard',
    priority: 'medium',
    question: 'What does "ephemeral" mean?',
    options: [
      'Lasting forever',
      'Lasting for a very short time',
      'Extremely beautiful',
      'Deeply meaningful'
    ],
    correctAnswer: 1,
    explanation: '"Ephemeral" means lasting for a very short time; short-lived or transitory. Example: "The ephemeral beauty of cherry blossoms lasts only a few weeks." From Greek "ephemeros" (lasting only a day). Antonym: permanent, eternal, enduring.',
    keywords: ['ephemeral', 'short-lived', 'temporary', 'transient'],
    learningLinks: [
      { title: 'GRE Vocabulary', url: 'https://www.youtube.com/watch?v=pSvWjKP2ZOk' },
      { title: 'Academic Vocabulary', url: 'https://www.khanacademy.org/test-prep/sat/sat-reading-writing-practice' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-vocab-008',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Connotation',
    difficulty: 'hard',
    priority: 'medium',
    question: 'Which word has the most negative connotation?',
    options: [
      'Thrifty',
      'Economical',
      'Cheap',
      'Frugal'
    ],
    correctAnswer: 2,
    explanation: '"Cheap" has the most negative connotation among these synonyms for being careful with money. While thrifty, economical, and frugal suggest wise money management, "cheap" implies being stingy or unwilling to spend when necessary. Connotation is the emotional association of a word.',
    keywords: ['connotation', 'cheap', 'negative', 'word choice'],
    learningLinks: [
      { title: 'Connotation vs Denotation', url: 'https://www.youtube.com/watch?v=xb7vYMVPzGg' },
      { title: 'Word Choice in Writing', url: 'https://www.khanacademy.org/ela/cc-7th-reading-vocab' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-vocab-009',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Word Meanings',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is a "paradox"?',
    options: [
      'A type of bird',
      'A statement that seems contradictory but may be true',
      'A mathematical equation',
      'A form of poetry'
    ],
    correctAnswer: 1,
    explanation: 'A paradox is a statement that appears self-contradictory but may contain a hidden truth. Example: "Less is more." Famous paradoxes include "The only constant is change" and "I know that I know nothing." Paradoxes provoke thought and challenge assumptions.',
    keywords: ['paradox', 'contradiction', 'truth', 'logic'],
    learningLinks: [
      { title: 'Understanding Paradoxes', url: 'https://www.youtube.com/watch?v=kJzSzGbfc0k' },
      { title: 'Literary Devices', url: 'https://www.youtube.com/watch?v=09yMXGMxBUY' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-vocab-010',
    subject: 'English',
    topic: 'Vocabulary',
    subtopic: 'Suffixes',
    difficulty: 'easy',
    priority: 'medium',
    question: 'The suffix "-tion" typically creates what part of speech?',
    options: [
      'Verb',
      'Adjective',
      'Noun',
      'Adverb'
    ],
    correctAnswer: 2,
    explanation: 'The suffix "-tion" (or "-sion") typically creates nouns from verbs. Examples: educate → education, create → creation, decide → decision, discuss → discussion. This suffix indicates the act, process, or result of the verb. It\'s one of the most common noun-forming suffixes in English.',
    keywords: ['suffix', '-tion', 'noun', 'word formation'],
    learningLinks: [
      { title: 'Suffixes Explained', url: 'https://www.youtube.com/watch?v=dp7CXkX6g-Y' },
      { title: 'Word Formation', url: 'https://www.khanacademy.org/humanities/grammar/word-origins-and-usage' }
    ],
    estimatedTime: 2
  },

  // ============ WRITING (Medium Priority) ============
  {
    id: 'eng-writ-001',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Essay Structure',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What is the purpose of a thesis statement?',
    options: [
      'To provide background information',
      'To state the main argument or point of an essay',
      'To conclude the essay',
      'To cite sources'
    ],
    correctAnswer: 1,
    explanation: 'A thesis statement states the main argument, claim, or point of an essay. It typically appears at the end of the introduction and tells readers what to expect. A strong thesis is specific, arguable, and provides a roadmap for the essay. It should not be a fact or a question.',
    keywords: ['thesis statement', 'argument', 'essay', 'introduction'],
    learningLinks: [
      { title: 'Writing Thesis Statements', url: 'https://www.youtube.com/watch?v=cWn7-hoePXg' },
      { title: 'Khan Academy - Essay Writing', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition/reading-writing-ap' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-writ-002',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Paragraph Development',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is a topic sentence?',
    options: [
      'The last sentence of a paragraph',
      'A sentence that introduces the main idea of a paragraph',
      'A sentence with many topics',
      'The thesis statement'
    ],
    correctAnswer: 1,
    explanation: 'A topic sentence introduces the main idea of a paragraph, usually appearing first. It tells readers what the paragraph will discuss and connects to the thesis. Supporting sentences then provide evidence, examples, and explanation. Effective paragraphs have clear topic sentences.',
    keywords: ['topic sentence', 'paragraph', 'main idea', 'structure'],
    learningLinks: [
      { title: 'Paragraph Structure', url: 'https://www.youtube.com/watch?v=7RVCEYlUqVk' },
      { title: 'Writing Strong Paragraphs', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-writ-003',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Transitions',
    difficulty: 'easy',
    priority: 'medium',
    question: 'Which transition word shows contrast?',
    options: [
      'Furthermore',
      'Similarly',
      'However',
      'Additionally'
    ],
    correctAnswer: 2,
    explanation: '"However" is a transition word that shows contrast or opposition between ideas. Other contrast transitions: nevertheless, on the other hand, conversely, although. Transitions help readers follow the logical flow between ideas and improve essay coherence.',
    keywords: ['transition', 'however', 'contrast', 'coherence'],
    learningLinks: [
      { title: 'Transition Words', url: 'https://www.youtube.com/watch?v=IsDR3XEv50E' },
      { title: 'Connecting Ideas', url: 'https://www.khanacademy.org/ela/cc-6th-reading-vocab/x7adf12b0e43f89bc:cc-6th-writing-fundamentals' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-writ-004',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Argumentation',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is a counterargument in persuasive writing?',
    options: [
      'Your main argument',
      'An opposing viewpoint that you address and refute',
      'Your conclusion',
      'Supporting evidence'
    ],
    correctAnswer: 1,
    explanation: 'A counterargument is an opposing viewpoint that you acknowledge and then refute in persuasive writing. Addressing counterarguments strengthens your essay by showing you\'ve considered other perspectives. You can then explain why your position is stronger despite the opposition.',
    keywords: ['counterargument', 'persuasive', 'refute', 'opposing viewpoint'],
    learningLinks: [
      { title: 'Addressing Counterarguments', url: 'https://www.youtube.com/watch?v=6nssGjJu5ik' },
      { title: 'Persuasive Writing', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition/reading-writing-ap' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-writ-005',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Citations',
    difficulty: 'hard',
    priority: 'medium',
    question: 'What is plagiarism?',
    options: [
      'Citing sources correctly',
      'Using someone else\'s work or ideas without proper credit',
      'Paraphrasing information',
      'Quoting an expert'
    ],
    correctAnswer: 1,
    explanation: 'Plagiarism is using someone else\'s words, ideas, or work without giving proper credit, presenting it as your own. It\'s academically dishonest and can have serious consequences. To avoid plagiarism: quote directly with citations, paraphrase properly, and cite all sources.',
    keywords: ['plagiarism', 'citation', 'academic integrity', 'credit'],
    learningLinks: [
      { title: 'Avoiding Plagiarism', url: 'https://www.youtube.com/watch?v=2q0NlWcTq1Y' },
      { title: 'Proper Citations', url: 'https://www.khanacademy.org/college-careers-more/college-admissions' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-writ-006',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Revision',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What is the difference between editing and revising?',
    options: [
      'They are the same thing',
      'Revising focuses on content/structure; editing focuses on grammar/mechanics',
      'Editing comes before revising',
      'Revising is only for spelling'
    ],
    correctAnswer: 1,
    explanation: 'Revising focuses on larger issues: content, organization, argument strength, clarity, and flow. Editing focuses on sentence-level issues: grammar, punctuation, spelling, and word choice. Effective writers revise first (big picture), then edit (details).',
    keywords: ['revising', 'editing', 'writing process', 'proofreading'],
    learningLinks: [
      { title: 'Revision Strategies', url: 'https://www.youtube.com/watch?v=JvLG7oS6e8A' },
      { title: 'Editing Your Writing', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-writ-007',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Research',
    difficulty: 'hard',
    priority: 'medium',
    question: 'Which is the most credible source for academic research?',
    options: [
      'Wikipedia',
      'A personal blog',
      'A peer-reviewed journal article',
      'Social media posts'
    ],
    correctAnswer: 2,
    explanation: 'Peer-reviewed journal articles are the most credible for academic research because experts in the field review them before publication. Wikipedia can be a starting point but isn\'t citable. Always evaluate sources for authority, accuracy, currency, and bias.',
    keywords: ['credible source', 'peer-reviewed', 'research', 'academic'],
    learningLinks: [
      { title: 'Evaluating Sources', url: 'https://www.youtube.com/watch?v=PLTOVoHbH5c' },
      { title: 'Research Skills', url: 'https://www.khanacademy.org/college-careers-more/college-admissions' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-writ-008',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Style',
    difficulty: 'easy',
    priority: 'medium',
    question: 'What does "show, don\'t tell" mean in creative writing?',
    options: [
      'Use more dialogue',
      'Use descriptive details instead of stating emotions directly',
      'Write longer sentences',
      'Avoid descriptions'
    ],
    correctAnswer: 1,
    explanation: '"Show, don\'t tell" means using vivid descriptions, actions, and sensory details rather than directly stating emotions or facts. Instead of "She was sad," show it: "Tears rolled down her cheeks as she stared at the empty chair." This engages readers more deeply.',
    keywords: ['show don\'t tell', 'creative writing', 'descriptive', 'style'],
    learningLinks: [
      { title: 'Show Don\'t Tell', url: 'https://www.youtube.com/watch?v=3CRO8t3Lydk' },
      { title: 'Creative Writing Tips', url: 'https://www.youtube.com/watch?v=blehVIDyuXk' }
    ],
    estimatedTime: 2
  },
  {
    id: 'eng-writ-009',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Essay Structure',
    difficulty: 'medium',
    priority: 'medium',
    question: 'What should an effective conclusion do?',
    options: [
      'Introduce new arguments',
      'Summarize main points and leave a lasting impression',
      'Simply repeat the introduction',
      'Include all citations'
    ],
    correctAnswer: 1,
    explanation: 'An effective conclusion summarizes main points without simply repeating them, reinforces the thesis, and leaves readers with a lasting impression—perhaps a call to action, broader implication, or thought-provoking statement. Never introduce new arguments in the conclusion.',
    keywords: ['conclusion', 'summary', 'essay structure', 'lasting impression'],
    learningLinks: [
      { title: 'Writing Conclusions', url: 'https://www.youtube.com/watch?v=jE0tFUWVLM8' },
      { title: 'Essay Endings', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition' }
    ],
    estimatedTime: 3
  },
  {
    id: 'eng-writ-010',
    subject: 'English',
    topic: 'Writing',
    subtopic: 'Audience',
    difficulty: 'hard',
    priority: 'medium',
    question: 'How should writing change based on audience?',
    options: [
      'Writing should always be the same regardless of audience',
      'Tone, vocabulary, and formality should adapt to the intended readers',
      'Only the title should change',
      'Add more pages for professional audiences'
    ],
    correctAnswer: 1,
    explanation: 'Effective writers adapt tone, vocabulary, formality, and level of detail based on their audience. Academic writing is formal with technical terms; casual blog posts use conversational language. Consider what readers know, what they need, and what will engage them.',
    keywords: ['audience', 'tone', 'formality', 'adaptation'],
    learningLinks: [
      { title: 'Writing for Your Audience', url: 'https://www.youtube.com/watch?v=H1vivBwVldc' },
      { title: 'Rhetorical Situation', url: 'https://www.khanacademy.org/humanities/ap-english-language-and-composition/reading-writing-ap' }
    ],
    estimatedTime: 4
  }
];

export default englishQuestions;
