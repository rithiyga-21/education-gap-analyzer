import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, BookOpen } from 'lucide-react';
import { QUESTION_BANK } from '../data/questionBank';

export const PracticeFix = ({ gapAnalysis = {} }) => {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(null);
  const [sessionStats, setSessionStats] = useState({ correct: 0, total: 0 });
  const [sessionActive, setSessionActive] = useState(false);

  // Get all subjects and topics
  const subjects = Object.keys(QUESTION_BANK).sort();
  const topics = selectedSubject ? Object.keys(QUESTION_BANK[selectedSubject]).sort() : [];

  const startSession = (subject, topic) => {
    setSelectedSubject(subject);
    setSelectedTopic(topic);
    
    // Get all questions for this topic (mix of difficulties)
    const topicData = QUESTION_BANK[subject][topic];
    const allQuestions = [
      ...(topicData.easy || []),
      ...(topicData.medium || []),
      ...(topicData.hard || [])
    ].slice(0, 10); // Take max 10 questions

    setQuestions(allQuestions);
    setCurrentQuestionIdx(0);
    setUserAnswers({});
    setSessionStats({ correct: 0, total: 0 });
    setShowFeedback(null);
    setSessionActive(true);
  };

  const selectAnswer = (option) => {
    if (showFeedback !== null) return; // Prevent changing answer after feedback

    const currentQuestion = questions[currentQuestionIdx];
    const isCorrect = option === currentQuestion.correct;

    setUserAnswers(prev => ({
      ...prev,
      [currentQuestionIdx]: { selected: option, isCorrect }
    }));

    setShowFeedback({ isCorrect, correct: currentQuestion.correct });

    // Update stats
    setSessionStats(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(currentQuestionIdx + 1);
      setShowFeedback(null);
    } else {
      endSession();
    }
  };

  const endSession = () => {
    setSessionActive(false);
  };

  const restartSession = () => {
    startSession(selectedSubject, selectedTopic);
  };

  const accuracy = sessionStats.total > 0 
    ? Math.round((sessionStats.correct / sessionStats.total) * 100) 
    : 0;

  if (!sessionActive) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Subject Selection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
            padding: '1.5rem'
          }}
        >
          <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>📚 Select Subject</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
            {subjects.map(subject => (
              <motion.button
                key={subject}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSubject(subject)}
                style={{
                  padding: '1.5rem',
                  borderRadius: '0.75rem',
                  border: 'none',
                  fontWeight: '600',
                  cursor: 'pointer',
                  background: selectedSubject === subject ? '#3b82f6' : '#f3f4f6',
                  color: selectedSubject === subject ? 'white' : '#374151',
                  transition: 'all 0.2s'
                }}
              >
                {subject}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Topic Selection */}
        {selectedSubject && topics.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: 'white',
              borderRadius: '0.5rem',
              boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
              padding: '1.5rem'
            }}
          >
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              📖 Select Topic ({selectedSubject})
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1rem' }}>
              {topics.map(topic => (
                <motion.button
                  key={topic}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => startSession(selectedSubject, topic)}
                  style={{
                    padding: '1.5rem',
                    borderRadius: '0.75rem',
                    border: '2px solid #e5e7eb',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: 'white',
                    color: '#374151',
                    transition: 'all 0.2s'
                  }}
                >
                  {topic}
                  <p style={{ fontSize: '0.75rem', marginTop: '0.5rem', opacity: 0.7 }}>📝 10 questions</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Active Practice Session
  const currentQuestion = questions[currentQuestionIdx];
  const userAnswer = userAnswers[currentQuestionIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Session Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
          borderRadius: '0.5rem',
          padding: '1.5rem',
          color: 'white'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>{selectedSubject} → {selectedTopic}</p>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Practice Session</h2>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: '1.125rem', fontWeight: '600' }}>
              Question {currentQuestionIdx + 1}/{questions.length}
            </p>
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Accuracy: {accuracy}%</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.3)', borderRadius: '4px', overflow: 'hidden' }}>
          <div
            style={{
              width: `${((currentQuestionIdx + 1) / questions.length) * 100}%`,
              height: '100%',
              background: 'white',
              transition: 'width 0.3s'
            }}
          />
        </div>
      </motion.div>

      {/* Question Card */}
      <motion.div
        key={currentQuestionIdx}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '2rem'
        }}
      >
        {/* Question Text */}
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>
            {currentQuestion.text}
          </p>
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {Object.entries(currentQuestion.options).map(([key, text]) => {
            const isSelected = userAnswer?.selected === key;
            const isCorrect = key === currentQuestion.correct;
            const showCorrect = showFeedback && isCorrect;
            const showIncorrect = showFeedback && isSelected && !isCorrect;

            return (
              <motion.button
                key={key}
                whileHover={!showFeedback ? { scale: 1.02 } : {}}
                onClick={() => selectAnswer(key)}
                disabled={showFeedback !== null}
                style={{
                  padding: '1rem',
                  borderRadius: '0.5rem',
                  border: '2px solid',
                  fontWeight: '600',
                  cursor: showFeedback ? 'default' : 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  borderColor: showCorrect ? '#10b981' : showIncorrect ? '#ef4444' : isSelected ? '#3b82f6' : '#e5e7eb',
                  background: showCorrect ? '#dcfce7' : showIncorrect ? '#fee2e2' : isSelected ? '#eff6ff' : 'white',
                  color: showCorrect ? '#166534' : showIncorrect ? '#991b1b' : '#374151',
                  opacity: showFeedback && !isSelected && !isCorrect ? 0.5 : 1
                }}
              >
                <span style={{ fontWeight: '700', marginRight: '1rem' }}>{key}.</span>
                {text}
                {showCorrect && <span style={{ marginLeft: '1rem' }}>✓</span>}
                {showIncorrect && <span style={{ marginLeft: '1rem' }}>✗</span>}
              </motion.button>
            );
          })}
        </div>

        {/* Feedback */}
        {showFeedback && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: showFeedback.isCorrect ? '#dcfce7' : '#fee2e2',
              border: `2px solid ${showFeedback.isCorrect ? '#22c55e' : '#ef4444'}`,
              borderRadius: '0.5rem',
              padding: '1rem',
              marginBottom: '1rem'
            }}
          >
            <p style={{
              fontWeight: '600',
              color: showFeedback.isCorrect ? '#166534' : '#991b1b',
              marginBottom: '0.5rem'
            }}>
              {showFeedback.isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </p>
            <p style={{
              color: showFeedback.isCorrect ? '#166534' : '#991b1b',
              fontSize: '0.875rem',
              marginBottom: '0.75rem'
            }}>
              {currentQuestion.explanation}
            </p>
            <button
              onClick={nextQuestion}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                background: showFeedback.isCorrect ? '#10b981' : '#ef4444',
                color: 'white'
              }}
            >
              {currentQuestionIdx < questions.length - 1 ? 'Next Question' : 'Finish Session'}
            </button>
          </motion.div>
        )}

        {!showFeedback && (
          <button
            onClick={() => selectAnswer(Object.keys(currentQuestion.options)[0])}
            style={{
              padding: '1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              background: '#3b82f6',
              color: 'white',
              width: '100%'
            }}
            disabled={!userAnswer}
          >
            Submit Answer
          </button>
        )}
      </motion.div>

      {/* Session Complete */}
      {currentQuestionIdx >= questions.length && !showFeedback && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            background: 'white',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
            padding: '2rem',
            textAlign: 'center'
          }}
        >
          <p style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</p>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Session Complete!</h3>
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '1.5rem' }}>
            Final Accuracy: <strong style={{ color: accuracy >= 70 ? '#10b981' : accuracy >= 50 ? '#f59e0b' : '#ef4444' }}>
              {accuracy}%
            </strong>
          </p>
          <p style={{ fontSize: '1rem', color: '#6b7280', marginBottom: '1.5rem' }}>
            {accuracy >= 80 ? '🌟 Excellent! Keep it up!' : 
             accuracy >= 60 ? '👍 Good progress! Review weak areas.' : 
             '💪 Keep practicing! You\'ll improve.'}
          </p>
          <button
            onClick={restartSession}
            style={{
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              background: '#3b82f6',
              color: 'white',
              marginRight: '1rem',
              fontSize: '1rem'
            }}
          >
            Try Again
          </button>
          <button
            onClick={() => {
              setSessionActive(false);
              setSelectedTopic(null);
              setSelectedSubject(null);
            }}
            style={{
              padding: '0.75rem 2rem',
              borderRadius: '0.5rem',
              border: '2px solid #3b82f6',
              fontWeight: '600',
              cursor: 'pointer',
              background: 'white',
              color: '#3b82f6',
              fontSize: '1rem'
            }}
          >
            Choose Different Topic
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default PracticeFix;
