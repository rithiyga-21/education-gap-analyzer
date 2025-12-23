import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, AlertCircle, CheckCircle } from 'lucide-react';

export const SmartStudySchedule = ({ gapAnalysis, examDate: initialExamDate }) => {
  const [examDate, setExamDate] = useState(initialExamDate || '');
  const [schedule, setSchedule] = useState([]);
  const [calendarView, setCalendarView] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [daysUntilExam, setDaysUntilExam] = useState(0);

  useEffect(() => {
    if (!examDate || !gapAnalysis || Object.keys(gapAnalysis).length === 0) return;

    generateSchedule();
  }, [examDate, gapAnalysis]);

  const generateSchedule = () => {
    const exam = new Date(examDate);
    const today = new Date();
    const days = Math.floor((exam - today) / (1000 * 60 * 60 * 24));
    setDaysUntilExam(days);

    if (days <= 0) {
      alert('Exam date must be in the future');
      return;
    }

    // Sort topics by gap size (largest gaps first)
    const topicsByGap = Object.entries(gapAnalysis)
      .map(([topic, data]) => ({
        topic,
        gap: 100 - data.avgScore,
        difficulty: 100 - data.avgScore, // Higher gap = higher priority
        avgScore: data.avgScore
      }))
      .sort((a, b) => b.gap - a.gap);

    // Generate daily schedule with spaced repetition
    const newSchedule = [];
    const topicSchedule = {};

    for (let day = 0; day < days; day++) {
      const currentDate = new Date(today);
      currentDate.setDate(currentDate.getDate() + day);

      const daySchedule = [];

      // Distribute topics across days
      topicsByGap.forEach((topic, idx) => {
        // Priority algorithm: urgency × difficulty × gap size
        const priority = (days - day) * topic.difficulty * (topic.gap / 100);
        const topicDay = (idx + day) % topicsByGap.length;

        if (topicDay === idx) {
          const studyBlock = {
            topic: topic.topic,
            duration: topic.gap > 30 ? 90 : topic.gap > 10 ? 60 : 30, // minutes
            priority: topic.gap,
            type: 'study',
            time: `${9 + idx * 2}:00` // Distribute across day
          };

          daySchedule.push(studyBlock);
        }
      });

      // Add review sessions with spaced repetition
      if (day > 0 && (day === 1 || day === 3 || day === 7 || day === 14)) {
        daySchedule.push({
          topic: 'Review Session',
          duration: 45,
          priority: 50,
          type: 'review',
          time: '18:00'
        });
      }

      // Add breaks after 2 hours
      const totalMinutes = daySchedule.reduce((sum, block) => sum + block.duration, 0);
      if (totalMinutes > 120) {
        daySchedule.push({
          topic: 'Break - Prevent Burnout',
          duration: 30,
          priority: 0,
          type: 'break',
          time: '12:00'
        });
      }

      // Cap daily study at 4 hours
      const cappedSchedule = daySchedule.slice(0, 4);

      newSchedule.push({
        date: currentDate,
        dayNumber: day + 1,
        blocks: cappedSchedule,
        totalMinutes: cappedSchedule.reduce((sum, block) => sum + block.duration, 0)
      });
    }

    setSchedule(newSchedule);
    generateCalendarView(newSchedule);
  };

  const generateCalendarView = (scheduleData) => {
    const calView = {};
    scheduleData.forEach(dayData => {
      const dateKey = dayData.date.toISOString().split('T')[0];
      calView[dateKey] = dayData.blocks;
    });
    setCalendarView(calView);
  };

  const getTopicColor = (topicName) => {
    const colors = {
      'Mathematics': '#ef4444',
      'Physics': '#f59e0b',
      'Chemistry': '#10b981',
      'Biology': '#3b82f6',
      'English': '#8b5cf6',
      'History': '#ec4899',
      'Review Session': '#6b7280',
      'Break': '#a78bfa'
    };
    return colors[topicName] || '#3b82f6';
  };

  const getStatusIcon = (dayData) => {
    if (dayData.totalMinutes >= 240) return '⚠️ High Load';
    if (dayData.totalMinutes >= 120) return '✅ Good';
    if (dayData.totalMinutes > 0) return '⏱️ Light';
    return '😴 Rest Day';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Date Input */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '1.5rem'
        }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Set Exam Date</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Exam Date
            </label>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontFamily: 'inherit'
              }}
            />
          </div>
          <button
            onClick={() => examDate && setExamDate('')}
            style={{
              padding: '0.75rem 1.5rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              background: '#6b7280',
              color: 'white'
            }}
          >
            Clear
          </button>
        </div>
        {examDate && (
          <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.5rem' }}>
            ⏳ {daysUntilExam} days until exam
          </p>
        )}
      </motion.div>

      {/* Quick Stats */}
      {schedule.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem' }}>
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <Calendar size={24} style={{ margin: '0 auto 0.5rem' }} />
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Days Left</p>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{daysUntilExam}</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1 }}
            style={{
              background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <CheckCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Topics Scheduled</p>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{Object.keys(gapAnalysis).length}</p>
          </motion.div>

          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
              borderRadius: '0.5rem',
              padding: '1.5rem',
              color: 'white',
              textAlign: 'center'
            }}
          >
            <Clock size={24} style={{ margin: '0 auto 0.5rem' }} />
            <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Avg Daily Study</p>
            <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>
              {schedule.length > 0 ? Math.round(schedule.reduce((sum, d) => sum + d.totalMinutes, 0) / schedule.length / 60) : 0}h
            </p>
          </motion.div>
        </div>
      )}

      {/* Weekly Schedule */}
      {schedule.length > 0 && (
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
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Study Schedule - Next 7 Days</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {schedule.slice(0, 7).map((dayData) => (
              <motion.div
                key={dayData.dayNumber}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: dayData.dayNumber * 0.05 }}
                style={{
                  border: '2px solid #e5e7eb',
                  borderRadius: '0.5rem',
                  padding: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  background: selectedDate === dayData.dayNumber ? '#f0f9ff' : 'white'
                }}
                onClick={() => setSelectedDate(dayData.dayNumber)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div>
                    <p style={{ fontWeight: '600' }}>
                      Day {dayData.dayNumber}: {dayData.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>{getStatusIcon(dayData)}</p>
                    <p style={{ fontSize: '0.875rem', fontWeight: '600' }}>{Math.round(dayData.totalMinutes / 60)}h {dayData.totalMinutes % 60}m</p>
                  </div>
                </div>

                {dayData.blocks.length > 0 && (
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {dayData.blocks.map((block, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: getTopicColor(block.topic),
                          color: 'white',
                          padding: '0.5rem 0.75rem',
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}
                      >
                        {block.topic.substring(0, 10)} - {block.duration}m
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Burnout Prevention Tips */}
      {schedule.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            background: '#fef3c7',
            border: '2px solid #fbbf24',
            borderRadius: '0.5rem',
            padding: '1rem',
            display: 'flex',
            gap: '0.5rem'
          }}
        >
          <AlertCircle size={20} style={{ color: '#f59e0b', flexShrink: 0 }} />
          <div>
            <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Burnout Prevention Tips</p>
            <ul style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '1.5rem', marginTop: '0.5rem' }}>
              <li>Maximum 4 hours study per day</li>
              <li>30-minute break after every 2 hours</li>
              <li>Include review sessions (1, 3, 7, 14 days)</li>
              <li>Focus on weak topics first (high priority)</li>
              <li>Rest days scheduled if study load is light</li>
            </ul>
          </div>
        </motion.div>
      )}
    </div>
  );
};
