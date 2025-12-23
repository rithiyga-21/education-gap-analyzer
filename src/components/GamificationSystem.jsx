import React, { useState, useEffect } from 'react';
import { Flame, Star, Trophy, Award } from 'lucide-react';
import { motion } from 'framer-motion';

export const GamificationSystem = ({ assessments }) => {
  const [streak, setStreak] = useState(0);
  const [achievements, setAchievements] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [masteredTopics, setMasteredTopics] = useState([]);

  useEffect(() => {
    if (assessments.length === 0) return;

    // Calculate streak (consecutive days)
    const sortedByDate = [...assessments].sort((a, b) => 
      new Date(a.createdAt) - new Date(b.createdAt)
    );

    let currentStreak = 0;
    const today = new Date();
    const lastDate = new Date(sortedByDate[sortedByDate.length - 1].createdAt);
    const daysDiff = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));

    if (daysDiff <= 1) {
      let date = new Date(lastDate);
      for (let i = sortedByDate.length - 1; i >= 0; i--) {
        const assessDate = new Date(sortedByDate[i].createdAt);
        const expectedDate = new Date(date);
        expectedDate.setDate(expectedDate.getDate() - (sortedByDate.length - 1 - i));

        if (Math.abs(assessDate - expectedDate) / (1000 * 60 * 60 * 24) <= 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }
    setStreak(currentStreak);

    // Calculate achievements
    const newAchievements = [];
    const avg = assessments.reduce((sum, a) => sum + a.score, 0) / assessments.length;
    
    if (avg === 100) newAchievements.push({ id: 'perfect', name: 'Perfect Score', icon: '⭐' });
    if (assessments.length >= 5) newAchievements.push({ id: 'dedicated', name: 'Dedicated Learner', icon: '📚' });
    if (currentStreak >= 7) newAchievements.push({ id: 'warrior', name: 'Week Warrior', icon: '⚔️' });
    if (assessments.length >= 1) {
      const firstScore = assessments[0].score;
      const lastScore = assessments[assessments.length - 1].score;
      if (lastScore - firstScore >= 30) newAchievements.push({ id: 'comeback', name: 'Comeback Kid', icon: '🚀' });
    }

    // Check for topic mastery (100% on any topic)
    const topicScores = {};
    assessments.forEach(a => {
      if (!topicScores[a.topic]) topicScores[a.topic] = [];
      topicScores[a.topic].push(a.score);
    });

    const mastered = Object.entries(topicScores)
      .filter(([_, scores]) => Math.min(...scores) === 100)
      .map(([topic]) => topic);
    
    if (mastered.length > 0) {
      newAchievements.push({ id: 'master', name: `${mastered.length} Topic Master${mastered.length > 1 ? 's' : ''}`, icon: '👑' });
    }

    setMasteredTopics(mastered);
    setAchievements(newAchievements);
    setTotalScore(Math.round(avg));
  }, [assessments]);

  return (
    <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem', marginBottom: '1.5rem' }}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>🏆 Your Progress</h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {/* Streak Card */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          style={{
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8c42 100%)',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Flame size={32} style={{ margin: '0 auto 0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Current Streak</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{streak}</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>days</p>
        </motion.div>

        {/* Overall Score Card */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.1 }}
          style={{
            background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Star size={32} style={{ margin: '0 auto 0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Overall Score</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{totalScore}%</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Average</p>
        </motion.div>

        {/* Topics Mastered */}
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Trophy size={32} style={{ margin: '0 auto 0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Mastered Topics</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{masteredTopics.length}</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>100% Complete</p>
        </motion.div>
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Achievements Unlocked</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
            {achievements.map((achievement, idx) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                style={{
                  background: '#f9fafb',
                  border: '2px solid #fbbf24',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  textAlign: 'center'
                }}
              >
                <p style={{ fontSize: '2rem' }}>{achievement.icon}</p>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', marginTop: '0.5rem' }}>{achievement.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Progress Rings */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem' }}>Topic Progress</h3>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          {masteredTopics.map((topic) => (
            <motion.div
              key={topic}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'conic-gradient(#10b981 0deg 360deg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '0.75rem'
              }}
            >
              {topic.substring(0, 3).toUpperCase()}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
