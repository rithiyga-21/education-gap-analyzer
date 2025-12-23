import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, AlertCircle } from 'lucide-react';
import 'react-datepicker/dist/react-datepicker.css';

export const PredictionsFix = ({ assessments = [] }) => {
  const [examDate, setExamDate] = useState(null);
  const [predictionData, setPredictionData] = useState([]);
  const [predictedScore, setPredictedScore] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [daysUntilExam, setDaysUntilExam] = useState(0);
  const [warningLevel, setWarningLevel] = useState('green');

  useEffect(() => {
    // Set default exam date to 30 days from today if not selected
    if (!examDate) {
      const defaultDate = new Date();
      defaultDate.setDate(defaultDate.getDate() + 30);
      setExamDate(defaultDate);
    }
  }, []);

  useEffect(() => {
    if (examDate && assessments.length > 0) {
      generatePredictions();
    }
  }, [examDate, assessments]);

  const generatePredictions = () => {
    if (assessments.length === 0) return;

    const today = new Date();
    const days = Math.floor((examDate - today) / (1000 * 60 * 60 * 24));
    setDaysUntilExam(days);

    // Calculate current statistics
    const scores = assessments.map(a => a.score);
    const currentAvg = scores.reduce((a, b) => a + b, 0) / scores.length;
    
    // Calculate improvement rate (per week)
    let improvementRate = 0;
    if (assessments.length > 1) {
      const firstScore = scores[0];
      const lastScore = scores[scores.length - 1];
      const weeksPassed = assessments.length / 7; // Assuming one assessment per day on average
      improvementRate = (lastScore - firstScore) / (weeksPassed || 1);
    }

    // Calculate practice frequency
    const practiceFrequency = assessments.length;

    // Realistic prediction formula
    // Current avg: 82%, improvement: 2.87% per week, days until exam, practice frequency
    const weeksUntilExam = days / 7;
    const projectedImprovement = improvementRate * weeksUntilExam * 0.8; // 80% of historical rate
    const predictedFinalScore = Math.min(100, Math.max(0, currentAvg + projectedImprovement));

    // Confidence decreases with fewer assessments
    const baseConfidence = Math.min(95, 50 + practiceFrequency * 5);
    const timeConfidence = Math.max(30, 100 - Math.abs(days) * 0.5);
    const finalConfidence = (baseConfidence + timeConfidence) / 2;

    setPredictedScore(Math.round(predictedFinalScore));
    setConfidence(Math.round(finalConfidence));

    // Set warning level
    if (predictedFinalScore >= 75) setWarningLevel('green');
    else if (predictedFinalScore >= 60) setWarningLevel('yellow');
    else setWarningLevel('red');

    // Generate trajectory data for next 3-6 months
    const trajectory = [];
    for (let week = 0; week <= Math.min(26, weeksUntilExam + 2); week++) {
      const weeklyImprovement = improvementRate * 0.6; // Diminishing returns
      const baseScore = currentAvg + (improvementRate * week * 0.7);
      const predicted = Math.min(100, Math.max(0, baseScore));
      const upperBound = Math.min(100, predicted + (100 - predicted) * 0.15);
      const lowerBound = Math.max(0, predicted - (predicted * 0.15));

      trajectory.push({
        week,
        predicted: Math.round(predicted * 10) / 10,
        upper: Math.round(upperBound * 10) / 10,
        lower: Math.round(lowerBound * 10) / 10
      });
    }

    setPredictionData(trajectory);
  };

  const formatDate = (date) => {
    if (!date) return 'Select date...';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Date Picker Section */}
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
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>📅 Exam Date</h3>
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
              calendarClassName="exam-date-picker"
            />
          </div>
          <div style={{ textAlign: 'right' }}>
            {examDate && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <p style={{ fontSize: '0.875rem', fontWeight: '600', color: '#6b7280' }}>⏳ {daysUntilExam} days until exam</p>
                <button
                  onClick={() => setExamDate(null)}
                  style={{
                    padding: '0.5rem 1rem',
                    marginTop: '0.5rem',
                    borderRadius: '0.5rem',
                    border: 'none',
                    fontWeight: '600',
                    cursor: 'pointer',
                    background: '#ef4444',
                    color: 'white',
                    fontSize: '0.875rem'
                  }}
                >
                  Clear
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Prediction Stats */}
      {assessments.length > 0 && examDate && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              style={{
                background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                color: 'white'
              }}
            >
              <TrendingUp size={24} style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Predicted Score</p>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{predictedScore}%</p>
              <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>in {daysUntilExam} days</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.1 }}
              style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                color: 'white'
              }}
            >
              <AlertCircle size={24} style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Confidence Level</p>
              <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>±{Math.round(5 - confidence / 20)}%</p>
              <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>{Math.round(confidence)}% accuracy</p>
            </motion.div>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              style={{
                background: warningLevel === 'red' ? 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)' :
                           warningLevel === 'yellow' ? 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' :
                           'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                borderRadius: '0.5rem',
                padding: '1.5rem',
                color: 'white'
              }}
            >
              <AlertCircle size={24} style={{ marginBottom: '0.5rem' }} />
              <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Status</p>
              <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                {warningLevel === 'red' ? '⚠️ Action Needed' : warningLevel === 'yellow' ? '⚡ Good Progress' : '✓ On Track'}
              </p>
            </motion.div>
          </div>

          {/* Trajectory Graph */}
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
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>📈 Score Trajectory (Next 6 Months)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ComposedChart data={predictionData}>
                <defs>
                  <linearGradient id="colorConfidence" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" label={{ value: 'Weeks', position: 'insideBottomRight', offset: -5 }} />
                <YAxis domain={[0, 100]} label={{ value: 'Score (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip 
                  formatter={(value) => value.toFixed(1)}
                  labelFormatter={(label) => `Week ${label}`}
                />
                <Legend />
                {/* Confidence bands */}
                <Area type="monotone" dataKey="upper" fill="url(#colorConfidence)" stroke="none" name="Confidence Band" />
                {/* Prediction line */}
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={false}
                  name="Predicted Score"
                />
              </ComposedChart>
            </ResponsiveContainer>
            <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '1rem', textAlign: 'center' }}>
              Shaded area shows confidence interval. The wider the band, the less certain the prediction.
            </p>
          </motion.div>
        </>
      )}

      {assessments.length === 0 && (
        <div style={{
          background: 'white',
          borderRadius: '0.5rem',
          boxShadow: '0 10px 15px rgba(0,0,0,0.1)',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <p style={{ fontSize: '1.125rem', color: '#6b7280' }}>
            📊 Upload assessments to see predictions
          </p>
        </div>
      )}
    </div>
  );
};

export default PredictionsFix;
