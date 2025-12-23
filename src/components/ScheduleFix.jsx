import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import { motion } from 'framer-motion';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

export const ScheduleFix = ({ gapAnalysis = {} }) => {
  const [examDate, setExamDate] = useState(null);
  const [schedule, setSchedule] = useState([]);
  const [daysUntilExam, setDaysUntilExam] = useState(0);
  const [viewMode, setViewMode] = useState('weekly'); // weekly or monthly

  useEffect(() => {
    // Set default exam date to 30 days from today
    if (!examDate) {
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 30);
      setExamDate(defaultDate);
    }
  }, []);

  useEffect(() => {
    if (examDate && Object.keys(gapAnalysis).length > 0) {
      generateSchedule();
    }
  }, [examDate, gapAnalysis]);

  const generateSchedule = () => {
    const today = new Date();
    const days = Math.floor((examDate - today) / (1000 * 60 * 60 * 24));
    setDaysUntilExam(days);

    if (days <= 0) {
      alert('Exam date must be in the future');
      return;
    }

    // Get topics sorted by gap size
    const topicsByGap = Object.entries(gapAnalysis)
      .map(([topic, data]) => ({
        topic,
        gap: 100 - data.avgScore,
        avgScore: data.avgScore
      }))
      .sort((a, b) => b.gap - a.gap);

    // Generate schedule for each day
    const newSchedule = [];
    
    for (let day = 0; day < days; day++) {
      const currentDate = new Date(today);
      currentDate.setDate(currentDate.getDate() + day);

      const daySchedule = [];
      const dayOfWeek = currentDate.getDay();

      // Skip some days to prevent burnout (rest days on weekends)
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        newSchedule.push({
          date: new Date(currentDate),
          dayNumber: day + 1,
          blocks: [],
          totalMinutes: 0,
          dayOfWeek,
          isRestDay: true
        });
        continue;
      }

      // Distribute topics across days
      topicsByGap.forEach((topic, idx) => {
        if ((idx + day) % Math.max(1, topicsByGap.length) === idx % Math.max(1, topicsByGap.length)) {
          const priority = topic.gap;
          const duration = priority > 30 ? 90 : priority > 10 ? 60 : 30;
          
          daySchedule.push({
            topic: topic.topic,
            duration,
            priority,
            type: priority > 30 ? 'study' : priority > 10 ? 'review' : 'practice',
            time: `${9 + daySchedule.length * 2}:00`,
            color: priority > 30 ? '#ef4444' : priority > 10 ? '#f59e0b' : '#10b981'
          });
        }
      });

      // Add spaced repetition reviews
      if (day === 1 || day === 3 || day === 7 || day === 14 || day === 30) {
        daySchedule.push({
          topic: 'Review Session',
          duration: 45,
          priority: 50,
          type: 'review',
          time: '18:00',
          color: '#6b7280'
        });
      }

      // Add breaks if study > 2 hours
      const totalMinutes = daySchedule.reduce((sum, block) => sum + block.duration, 0);
      if (totalMinutes > 120) {
        daySchedule.push({
          topic: 'Break - Prevent Burnout',
          duration: 30,
          priority: 0,
          type: 'break',
          time: '12:00',
          color: '#a78bfa'
        });
      }

      // Cap daily study at 4 hours
      const cappedSchedule = daySchedule.slice(0, 4);

      newSchedule.push({
        date: new Date(currentDate),
        dayNumber: day + 1,
        blocks: cappedSchedule,
        totalMinutes: cappedSchedule.reduce((sum, block) => sum + block.duration, 0),
        dayOfWeek,
        isRestDay: false
      });
    }

    setSchedule(newSchedule);
  };

  const getStatusIcon = (dayData) => {
    if (dayData.isRestDay) return '😴 Rest Day';
    if (dayData.totalMinutes >= 240) return '⚠️ High Load';
    if (dayData.totalMinutes >= 120) return '✅ Good';
    if (dayData.totalMinutes > 0) return '⏱️ Light';
    return '📚 Free';
  };

  const weeklySchedule = schedule.slice(0, 7);
  const monthlySchedule = schedule.slice(0, Math.min(30, schedule.length));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Date Input */}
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
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>📅 Set Exam Date</h3>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>
              Select Your Exam Date
            </label>
            <DatePicker
              selected={examDate}
              onChange={(date) => setExamDate(date)}
              minDate={new Date()}
              dateFormat="MMMM d, yyyy"
              placeholderText="Click to select date"
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '2px solid #e5e7eb',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                fontFamily: 'inherit',
                cursor: 'pointer'
              }}
            />
          </div>
          {examDate && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280', marginBottom: '0.5rem' }}>
                ⏳ {daysUntilExam} days until exam
              </p>
              <button
                onClick={() => setExamDate(null)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '0.5rem',
                  border: 'none',
                  fontWeight: '600',
                  cursor: 'pointer',
                  background: '#ef4444',
                  color: 'white'
                }}
              >
                Clear
              </button>
            </motion.div>
          )}
        </div>
      </motion.div>

      {schedule.length > 0 && (
        <>
          {/* Quick Stats */}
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
              <AlertCircle size={24} style={{ margin: '0 auto 0.5rem' }} />
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Topics</p>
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
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Avg Daily</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                {schedule.length > 0 ? Math.round(schedule.reduce((sum, d) => sum + d.totalMinutes, 0) / schedule.length / 60) : 0}h
              </p>
            </motion.div>
          </div>

          {/* View Mode Toggle */}
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => setViewMode('weekly')}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                background: viewMode === 'weekly' ? '#3b82f6' : '#e5e7eb',
                color: viewMode === 'weekly' ? 'white' : '#374151'
              }}
            >
              📅 Weekly View
            </button>
            <button
              onClick={() => setViewMode('monthly')}
              style={{
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                background: viewMode === 'monthly' ? '#3b82f6' : '#e5e7eb',
                color: viewMode === 'monthly' ? 'white' : '#374151'
              }}
            >
              📊 Monthly View
            </button>
          </div>

          {/* Schedule Display */}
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
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1.5rem' }}>
              {viewMode === 'weekly' ? '📅 Weekly Study Plan' : '📊 Monthly Overview'}
            </h3>

            {/* Color Legend */}
            <div style={{ display: 'flex', gap: '2rem', marginBottom: '1.5rem', flexWrap: 'wrap', fontSize: '0.875rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '20px', height: '20px', background: '#ef4444', borderRadius: '4px' }} />
                <span>High Priority (Gap &gt;30%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '20px', height: '20px', background: '#f59e0b', borderRadius: '4px' }} />
                <span>Moderate (Gap 10-30%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '20px', height: '20px', background: '#10b981', borderRadius: '4px' }} />
                <span>Review (Gap &lt;10%)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <div style={{ width: '20px', height: '20px', background: '#a78bfa', borderRadius: '4px' }} />
                <span>Break</span>
              </div>
            </div>

            {/* Days Display */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {(viewMode === 'weekly' ? weeklySchedule : monthlySchedule).map((dayData) => (
                <motion.div
                  key={dayData.dayNumber}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: dayData.dayNumber * 0.05 }}
                  style={{
                    border: '2px solid #e5e7eb',
                    borderRadius: '0.5rem',
                    padding: '1rem',
                    background: dayData.isRestDay ? '#f9fafb' : 'white',
                    opacity: dayData.isRestDay ? 0.7 : 1
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <div>
                      <p style={{ fontWeight: '600', fontSize: '1rem' }}>
                        Day {dayData.dayNumber}: {dayData.date.toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>
                        {getStatusIcon(dayData)}
                      </p>
                      {!dayData.isRestDay && (
                        <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
                          {Math.round(dayData.totalMinutes / 60)}h {dayData.totalMinutes % 60}m
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Study Blocks */}
                  {dayData.blocks.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      {dayData.blocks.map((block, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          style={{
                            background: block.color,
                            color: 'white',
                            padding: '0.5rem 0.75rem',
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            cursor: 'pointer',
                            minWidth: '120px',
                            textAlign: 'center'
                          }}
                          title={`${block.topic}: ${block.duration} min at ${block.time}`}
                        >
                          <div>{block.topic}</div>
                          <div style={{ fontSize: '0.7rem', opacity: 0.9, marginTop: '0.25rem' }}>
                            {block.duration}min @ {block.time}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {dayData.isRestDay && (
                    <p style={{ fontSize: '0.875rem', color: '#6b7280', fontStyle: 'italic' }}>
                      Rest day - Recharge for next study sessions
                    </p>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Burnout Prevention Tips */}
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
              <p style={{ fontWeight: '600', marginBottom: '0.25rem' }}>💡 Study Tips</p>
              <ul style={{ fontSize: '0.875rem', color: '#6b7280', marginLeft: '1.5rem', marginTop: '0.5rem' }}>
                <li>✓ Follow the color-coded priority system</li>
                <li>✓ Take 30-min breaks after 2 hours</li>
                <li>✓ Maximum 4 hours of study per day</li>
                <li>✓ Review sessions strengthen memory</li>
                <li>✓ Rest days prevent burnout</li>
              </ul>
            </div>
          </motion.div>
        </>
      )}

      {Object.keys(gapAnalysis).length === 0 && (
        <div style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>
            📊 Upload assessments to generate a personalized study schedule
          </p>
        </div>
      )}
    </div>
  );
};

export default ScheduleFix;
