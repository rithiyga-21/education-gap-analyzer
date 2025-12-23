import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const QUESTION_BANK = {
  easy: [
    { id: 1, text: 'What is the basic definition of photosynthesis?', topic: 'Biology', answer: 'Process converting light to chemical energy' },
    { id: 2, text: 'What are the two main parts of a cell?', topic: 'Biology', answer: 'Nucleus and cytoplasm' },
    { id: 3, text: 'Define osmosis', topic: 'Biology', answer: 'Movement of water across semi-permeable membrane' },
  ],
  medium: [
    { id: 4, text: 'Explain the Calvin cycle in photosynthesis', topic: 'Biology', answer: 'Light-independent reactions producing glucose' },
    { id: 5, text: 'What is the relationship between genotype and phenotype?', topic: 'Biology', answer: 'Genotype is genetic makeup, phenotype is physical expression' },
  ],
  hard: [
    { id: 6, text: 'Discuss the role of ATP in cellular metabolism', topic: 'Biology', answer: 'Energy currency for all cellular processes' },
    { id: 7, text: 'Explain enzyme kinetics and Michaelis-Menten equation', topic: 'Biology', answer: 'Mathematical model for enzyme-substrate interactions' },
  ]
};

export const AdaptiveQuestionBankV2 = ({ gapAnalysis }) => {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');
  const [userAnswer, setUserAnswer] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);
  const [questionsCompleted, setQuestionsCompleted] = useState(0);
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [weakTopics, setWeakTopics] = useState([]);

  useEffect(() => {
    if (gapAnalysis && Object.keys(gapAnalysis).length > 0) {
      const weak = Object.entries(gapAnalysis)
        .filter(([_, data]) => data.avgScore < 70)
        .map(([topic]) => topic)
        .slice(0, 3);
      setWeakTopics(weak);
    }
    loadNextQuestion();
  }, [gapAnalysis]);

  const loadNextQuestion = () => {
    const questions = QUESTION_BANK[difficulty] || QUESTION_BANK.medium;
    const randomIdx = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[randomIdx]);
    setUserAnswer('');
    setIsCorrect(null);
  };

  const checkAnswer = () => {
    if (!currentQuestion) return;
    const isAnswerCorrect = userAnswer.toLowerCase().includes(currentQuestion.answer.toLowerCase().split(' ')[0]);
    setIsCorrect(isAnswerCorrect);
    setStats(prev => ({ correct: prev.correct + (isAnswerCorrect ? 1 : 0), total: prev.total + 1 }));
    
    if (isAnswerCorrect && difficulty !== 'hard') {
      setTimeout(() => setDifficulty('hard'), 1000);
    } else if (!isAnswerCorrect && difficulty !== 'easy') {
      setTimeout(() => setDifficulty('easy'), 1000);
    }

    setTimeout(() => {
      setQuestionsCompleted(prev => prev + 1);
      if (questionsCompleted < 9) loadNextQuestion();
    }, 2000);
  };

  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Completed</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{questionsCompleted}/10</p>
        </motion.div>
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }} style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Accuracy</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{accuracy}%</p>
        </motion.div>
        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} style={{ background: difficulty === 'hard' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' : difficulty === 'medium' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' : 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)', borderRadius: '0.5rem', padding: '1.5rem', color: 'white', textAlign: 'center' }}>
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Difficulty</p>
          <p style={{ fontSize: '2rem', fontWeight: 'bold', textTransform: 'capitalize' }}>{difficulty}</p>
        </motion.div>
      </div>

      {weakTopics.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: '#fef3c7', border: '2px solid #fbbf24', borderRadius: '0.5rem', padding: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
          <AlertCircle size={20} style={{ color: '#f59e0b', flexShrink: 0 }} />
          <div>
            <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Focus on Weak Topics</p>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{weakTopics.join(', ')} need attention</p>
          </div>
        </motion.div>
      )}

      {currentQuestion && questionsCompleted < 10 && (
        <motion.div key={currentQuestion.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '2rem' }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.5rem' }}>Question {questionsCompleted + 1}/10 • {currentQuestion.topic}</p>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>{currentQuestion.text}</h3>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <textarea value={userAnswer} onChange={(e) => setUserAnswer(e.target.value)} placeholder="Type your answer here..." disabled={isCorrect !== null} style={{ width: '100%', minHeight: '100px', padding: '1rem', border: '2px solid #e5e7eb', borderRadius: '0.5rem', fontSize: '1rem', fontFamily: 'inherit' }} />
          </div>
          {isCorrect !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: isCorrect ? '#dcfce7' : '#fee2e2', border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`, borderRadius: '0.5rem', padding: '1rem', marginBottom: '1rem' }}>
              <p style={{ fontWeight: '600', color: isCorrect ? '#166534' : '#991b1b', marginBottom: '0.5rem' }}>{isCorrect ? '✓ Correct!' : '✗ Incorrect'}</p>
              <p style={{ color: isCorrect ? '#166534' : '#991b1b', fontSize: '0.875rem' }}>{currentQuestion.answer}</p>
            </motion.div>
          )}
          <button onClick={isCorrect === null ? checkAnswer : loadNextQuestion} style={{ width: '100%', padding: '1rem', borderRadius: '0.5rem', border: 'none', fontWeight: '600', fontSize: '1rem', cursor: 'pointer', background: isCorrect === null ? '#3b82f6' : '#10b981', color: 'white' }}>
            {isCorrect === null ? 'Check Answer' : questionsCompleted < 10 ? 'Next Question' : 'Complete'}
          </button>
        </motion.div>
      )}

      {questionsCompleted >= 10 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '2rem', textAlign: 'center' }}>
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Session Complete!</h3>
          <p style={{ fontSize: '1.125rem', color: '#6b7280', marginBottom: '1rem' }}>Final Accuracy: <strong>{accuracy}%</strong></p>
          <button onClick={() => { setQuestionsCompleted(0); setStats({ correct: 0, total: 0 }); loadNextQuestion(); }} style={{ padding: '0.75rem 1.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: '600', cursor: 'pointer', background: '#3b82f6', color: 'white' }}>Start New Session</button>
        </motion.div>
      )}
    </div>
  );
};

export default AdaptiveQuestionBankV2;
