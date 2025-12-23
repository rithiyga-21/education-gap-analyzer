import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, TrendingUp, Flame, Star, Award } from 'lucide-react';
import toast from 'react-hot-toast';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

export const GamificationDashboard = ({ assessments = [], userProfile = {} }) => {
  const [achievements, setAchievements] = useState([]);
  const [streak, setStreak] = useState(0);
  const [dailyGoals, setDailyGoals] = useState({
    questions: { target: 5, current: 0 },
    study: { target: 30, current: 0 },
    topics: { target: 1, current: 0 }
  });

  useEffect(() => {
    calculateAchievements();
    calculateStreak();
  }, [assessments]);

  const calculateStreak = () => {
    if (assessments.length === 0) {
      setStreak(0);
      return;
    }

    let currentStreak = 0;
    const today = new Date();
    const sortedAssessments = [...assessments].sort((a, b) => 
      new Date(b.createdAt) - new Date(a.createdAt)
    );

    for (const assessment of sortedAssessments) {
      const assessDate = new Date(assessment.createdAt);
      const daysDiff = Math.floor((today - assessDate) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === currentStreak) {
        currentStreak++;
      } else {
        break;
      }
    }

    setStreak(currentStreak);
  };

  const calculateAchievements = () => {
    const newAchievements = [];
    
    if (assessments.length === 0) {
      setAchievements(newAchievements);
      return;
    }

    const scores = assessments.map(a => a.score);
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;

    const allAchievements = [
      {
        id: 'perfect',
        name: 'Perfect Score',
        icon: '⭐',
        description: '100% on assessment',
        unlocked: scores.some(s => s === 100),
        color: '#fbbf24'
      },
      {
        id: 'warrior',
        name: 'Week Warrior',
        icon: '⚔️',
        description: '7-day consecutive streak',
        unlocked: streak >= 7,
        color: '#ef4444',
        progress: Math.min(100, (streak / 7) * 100)
      },
      {
        id: 'comeback',
        name: 'Comeback Kid',
        icon: '🚀',
        description: 'Improved 30%+',
        unlocked: scores[scores.length - 1] - scores[0] >= 30,
        color: '#10b981'
      },
      {
        id: 'speedDemon',
        name: 'Speed Demon',
        icon: '⚡',
        description: 'Complete 10 questions in <5 min',
        unlocked: false,
        color: '#667eea'
      }
    ];

    setAchievements(allAchievements);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Streak & Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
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
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Streak</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{streak}🔥</p>
        </motion.div>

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
          <Zap size={32} style={{ margin: '0 auto 0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Questions</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{assessments.length}</p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
            borderRadius: '0.75rem',
            padding: '1.5rem',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Trophy size={32} style={{ margin: '0 auto 0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Achievements</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>
            {achievements.filter(a => a.unlocked).length}/{achievements.length}
          </p>
        </motion.div>
      </div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'white',
          borderRadius: '0.75rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '1.5rem'
        }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>🏆 Achievements</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
          {achievements.map((achievement, idx) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              style={{
                background: achievement.unlocked ? '#f9fafb' : '#f3f4f6',
                border: achievement.unlocked ? `2px solid ${achievement.color}` : '2px solid #d1d5db',
                borderRadius: '0.75rem',
                padding: '1rem',
                textAlign: 'center',
                cursor: 'pointer',
                opacity: achievement.unlocked ? 1 : 0.6
              }}
            >
              <p style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
                {achievement.unlocked ? achievement.icon : '🔒'}
              </p>
              <p style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                {achievement.name}
              </p>
              {achievement.progress !== undefined && !achievement.unlocked && (
                <div style={{ marginTop: '0.5rem' }}>
                  <div style={{
                    width: '100%',
                    height: '4px',
                    background: '#e5e7eb',
                    borderRadius: '2px',
                    overflow: 'hidden'
                  }}>
                    <div style={{
                      width: `${achievement.progress}%`,
                      height: '100%',
                      background: achievement.color,
                      transition: 'width 0.3s'
                    }} />
                  </div>
                  <p style={{ fontSize: '0.65rem', color: '#6b7280', marginTop: '0.25rem' }}>
                    {Math.round(achievement.progress)}%
                  </p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Daily Goals */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          background: 'white',
          borderRadius: '0.75rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '1.5rem'
        }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>📋 Daily Goals</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {Object.entries(dailyGoals).map(([goal, data]) => (
            <div key={goal}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                  {goal === 'questions' ? '📝 Complete 5 practice questions' : 
                   goal === 'study' ? '⏰ Study for 30 minutes' : 
                   '📚 Review 1 weak topic'}
                </span>
                <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                  {data.current}/{data.target}
                </span>
              </div>
              <div style={{
                width: '100%',
                height: '8px',
                background: '#e5e7eb',
                borderRadius: '4px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${Math.min(100, (data.current / data.target) * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
                  transition: 'width 0.3s'
                }} />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default GamificationDashboard;
