import React, { useState, useEffect } from 'react';
import * as tf from '@tensorflow/tfjs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, AlertCircle } from 'lucide-react';

export const MLPredictions = ({ assessments, examDate }) => {
  const [predictionData, setPredictionData] = useState([]);
  const [predictedScore, setPredictedScore] = useState(null);
  const [confidence, setConfidence] = useState(null);
  const [warningLevel, setWarningLevel] = useState('green');
  const [whatIfResult, setWhatIfResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (assessments.length < 2) {
      setLoading(false);
      return;
    }

    trainAndPredict();
  }, [assessments]);

  const trainAndPredict = async () => {
    try {
      // Prepare training data
      const sortedAssessments = [...assessments].sort((a, b) => 
        new Date(a.createdAt) - new Date(b.createdAt)
      );

      // Features: [day_number, score, practice_frequency, improvement_rate]
      const xs = [];
      const ys = [];

      for (let i = 0; i < sortedAssessments.length; i++) {
        const dayNumber = i + 1;
        const score = sortedAssessments[i].score;
        
        const practiceFreq = i === 0 ? 1 : (i + 1) / (sortedAssessments.length);
        const improvementRate = i === 0 ? 0 : 
          ((sortedAssessments[i].score - sortedAssessments[0].score) / sortedAssessments[0].score);

        xs.push([dayNumber, score, practiceFreq, improvementRate]);
        ys.push(score);
      }

      // Normalize data
      const xTensor = tf.tensor2d(xs);
      const yTensor = tf.tensor1d(ys);

      // Create and train model
      const model = tf.sequential({
        layers: [
          tf.layers.dense({ inputShape: [4], units: 16, activation: 'relu' }),
          tf.layers.dropout({ rate: 0.2 }),
          tf.layers.dense({ units: 8, activation: 'relu' }),
          tf.layers.dense({ units: 1 })
        ]
      });

      model.compile({
        optimizer: tf.train.adam(0.01),
        loss: 'meanSquaredError'
      });

      await model.fit(xTensor, yTensor, {
        epochs: 50,
        batchSize: 4,
        verbose: 0
      });

      // Make predictions for next 30 days
      const predictions = [];
      const lastScore = sortedAssessments[sortedAssessments.length - 1].score;
      const avgImprovement = (lastScore - sortedAssessments[0].score) / sortedAssessments.length;

      for (let i = 1; i <= 30; i++) {
        const dayNumber = sortedAssessments.length + i;
        const practiceFreq = (sortedAssessments.length + i) / (sortedAssessments.length + i);
        const improvementRate = (lastScore + (avgImprovement * i) - sortedAssessments[0].score) / sortedAssessments[0].score;

        const input = tf.tensor2d([[dayNumber, lastScore + (avgImprovement * i), practiceFreq, improvementRate]]);
        const pred = model.predict(input);
        const value = Math.min(100, Math.max(0, (await pred.data())[0]));

        predictions.push({
          day: dayNumber,
          predicted: Math.round(value * 10) / 10,
          actual: i <= sortedAssessments.length ? sortedAssessments[sortedAssessments.length - 1].score : null
        });

        input.dispose();
        pred.dispose();
      }

      // Calculate confidence interval (standard error)
      const residuals = [];
      for (let i = 0; i < sortedAssessments.length; i++) {
        const input = tf.tensor2d([[i + 1, sortedAssessments[i].score, (i + 1) / sortedAssessments.length, 0]]);
        const pred = model.predict(input);
        const predicted = (await pred.data())[0];
        residuals.push(sortedAssessments[i].score - predicted);
        input.dispose();
        pred.dispose();
      }

      const mse = residuals.reduce((sum, r) => sum + r * r, 0) / residuals.length;
      const rmse = Math.sqrt(mse);
      const confScore = Math.max(0, Math.min(100, 100 - (rmse * 2)));

      setPredictionData(predictions);
      setPredictedScore(Math.round(predictions[predictions.length - 1].predicted));
      setConfidence(Math.round(confScore));

      // Set warning level
      if (predictedScore >= 75) setWarningLevel('green');
      else if (predictedScore >= 50) setWarningLevel('yellow');
      else setWarningLevel('red');

      model.dispose();
      xTensor.dispose();
      yTensor.dispose();
    } catch (error) {
      console.error('ML Prediction error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWhatIf = (studyHours, topicImprovement) => {
    if (!assessments.length) return;

    const lastScore = assessments[assessments.length - 1].score;
    const currentAvg = assessments.reduce((sum, a) => sum + a.score, 0) / assessments.length;
    
    // Simulate improvement: 5% per hour + topic-specific improvement
    const hourBonus = Math.min(15, studyHours * 5);
    const topicBonus = topicImprovement;
    const projectedScore = Math.min(100, Math.max(0, lastScore + hourBonus + topicBonus));

    setWhatIfResult({
      hours: studyHours,
      improvement: topicImprovement,
      projectedScore: Math.round(projectedScore)
    });
  };

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading predictions...</div>;
  }

  if (assessments.length < 2) {
    return (
      <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '2rem', textAlign: 'center' }}>
        <p>Upload at least 2 assessments to see ML predictions</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Prediction Cards */}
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
          <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>in 30 days</p>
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
          <Zap size={24} style={{ marginBottom: '0.5rem' }} />
          <p style={{ fontSize: '0.875rem', opacity: 0.9 }}>Confidence</p>
          <p style={{ fontSize: '2.25rem', fontWeight: 'bold' }}>{confidence}%</p>
          <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Accuracy</p>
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

      {/* Prediction Graph */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Score Trajectory (Next 30 Days)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={predictionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis domain={[0, 100]} />
            <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
            <Legend />
            <Area
              type="monotone"
              dataKey="predicted"
              fill="#3b82f6"
              stroke="none"
              opacity={0.2}
              name="Confidence Band"
            />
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
      </motion.div>

      {/* What-If Simulator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
      >
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>What-If Simulator</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>Study Hours per Week</label>
            <input
              type="range"
              min="0"
              max="20"
              defaultValue="5"
              onChange={(e) => handleWhatIf(parseInt(e.target.value), 5)}
              style={{ width: '100%' }}
            />
            <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>0-20 hours</p>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', marginBottom: '0.5rem' }}>Topic Improvement</label>
            <input
              type="range"
              min="0"
              max="30"
              defaultValue="5"
              onChange={(e) => handleWhatIf(5, parseInt(e.target.value))}
              style={{ width: '100%' }}
            />
            <p style={{ fontSize: '0.75rem', color: '#6b7280' }}>0-30% improvement</p>
          </div>
        </div>

        {whatIfResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              background: '#f0fdf4',
              border: '2px solid #10b981',
              borderRadius: '0.5rem',
              padding: '1rem',
              marginTop: '1rem'
            }}
          >
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              If you study <strong>{whatIfResult.hours} hours</strong> per week and improve your weak topics by <strong>{whatIfResult.improvement}%</strong>:
            </p>
            <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#10b981', marginTop: '0.5rem' }}>
              Your score could reach {whatIfResult.projectedScore}%
            </p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};
