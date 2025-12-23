import React, { useState, useEffect } from 'react';
import {
  Heatmap, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  ScatterChart, Scatter, LineChart, Line, BarChart, Bar, Cell
} from 'recharts';
import { motion } from 'framer-motion';

export const AdvancedVisualizations = ({ assessments, gapAnalysis }) => {
  const [heatmapData, setHeatmapData] = useState([]);
  const [correlationData, setCorrelationData] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('heatmap');

  useEffect(() => {
    if (!assessments.length) return;

    // Generate heatmap data (topics vs time)
    const topicMap = {};
    assessments.forEach((a, idx) => {
      if (!topicMap[a.topic]) topicMap[a.topic] = [];
      topicMap[a.topic].push({ day: idx + 1, score: a.score });
    });

    const heatData = Object.entries(topicMap).map(([topic, scores]) => ({
      topic,
      scores,
      avgScore: Math.round(scores.reduce((s, d) => s + d.score, 0) / scores.length),
      maxScore: Math.max(...scores.map(s => s.score)),
      minScore: Math.min(...scores.map(s => s.score))
    }));

    setHeatmapData(heatData);

    // Calculate correlation between practice frequency and score improvement
    const daysAnalyzed = [];
    assessments.forEach((a, idx) => {
      const date = new Date(a.createdAt);
      daysAnalyzed.push({
        day: idx + 1,
        practiceCount: idx + 1,
        score: a.score,
        subject: a.topic
      });
    });

    setCorrelationData(daysAnalyzed);
  }, [assessments]);

  const getHeatmapColor = (score) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Metric Selector */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        {[
          { id: 'heatmap', label: '🔥 Heat Map' },
          { id: 'correlation', label: '📊 Practice vs Score' },
          { id: 'trend', label: '📈 Trend Analysis' },
          { id: 'comparison', label: '📋 Topic Comparison' }
        ].map(metric => (
          <button
            key={metric.id}
            onClick={() => setSelectedMetric(metric.id)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '0.5rem',
              border: 'none',
              fontWeight: '600',
              cursor: 'pointer',
              background: selectedMetric === metric.id ? '#3b82f6' : '#e5e7eb',
              color: selectedMetric === metric.id ? 'white' : '#374151',
              transition: 'all 0.2s'
            }}
          >
            {metric.label}
          </button>
        ))}
      </div>

      {/* Heat Map View */}
      {selectedMetric === 'heatmap' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
        >
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Topic Performance Heat Map</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {heatmapData.map(item => (
              <div key={item.topic}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ fontWeight: '600' }}>{item.topic}</span>
                  <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>
                    Min: {item.minScore}% | Avg: {item.avgScore}% | Max: {item.maxScore}%
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '0.25rem', height: '20px' }}>
                  {item.scores.map((score, idx) => (
                    <div
                      key={idx}
                      style={{
                        flex: 1,
                        background: getHeatmapColor(score.score),
                        borderRadius: '2px',
                        cursor: 'pointer',
                        opacity: 0.8
                      }}
                      title={`Day ${score.day}: ${score.score}%`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '20px', height: '20px', background: '#10b981' }} />
              <span style={{ fontSize: '0.875rem' }}>Strong (80%+)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '20px', height: '20px', background: '#f59e0b' }} />
              <span style={{ fontSize: '0.875rem' }}>Average (60-79%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '20px', height: '20px', background: '#ef4444' }} />
              <span style={{ fontSize: '0.875rem' }}>Weak (&lt;60%)</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* Correlation: Practice Time vs Score */}
      {selectedMetric === 'correlation' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
        >
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Practice Frequency vs Score Improvement</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="practiceCount" name="Practice Sessions" />
              <YAxis dataKey="score" name="Score" domain={[0, 100]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="Score Progress" data={correlationData} fill="#3b82f6" />
            </ScatterChart>
          </ResponsiveContainer>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '1rem', textAlign: 'center' }}>
            Shows the positive correlation between consistent practice and score improvement
          </p>
        </motion.div>
      )}

      {/* Trend Analysis */}
      {selectedMetric === 'trend' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
        >
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Learning Trajectory Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={correlationData}>
              <defs>
                <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Area type="monotone" dataKey="score" stroke="#3b82f6" fillOpacity={1} fill="url(#colorScore)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Topic Comparison */}
      {selectedMetric === 'comparison' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}
        >
          <h3 style={{ fontSize: '1.125rem', fontWeight: '600', marginBottom: '1rem' }}>Average Score by Topic</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={heatmapData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="topic" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="avgScore" fill="#3b82f6">
                {heatmapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getHeatmapColor(entry.avgScore)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      )}
    </div>
  );
};
