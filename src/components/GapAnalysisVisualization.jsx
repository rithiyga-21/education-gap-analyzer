import React, { useMemo } from 'react';
import { BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, HeatMap, Cell } from 'recharts';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { calculateGapAnalysis, getColorIndicator, getBackgroundColor, calculateTrendAnalysis } from '../utils/gapAnalysis';

export const GapAnalysisVisualization = ({ assessments }) => {
  const gapAnalysis = useMemo(() => calculateGapAnalysis(assessments), [assessments]);
  const trends = useMemo(() => calculateTrendAnalysis(assessments), [assessments]);

  const heatmapData = useMemo(() => {
    const data = [];
    Object.entries(gapAnalysis).forEach(([subject, subjectData]) => {
      [...subjectData.weak, ...subjectData.average, ...subjectData.strong].forEach(({ topic, score }) => {
        data.push({
          subject,
          topic,
          score,
          fill: score < 60 ? '#EF4444' : score >= 80 ? '#10B981' : '#FBBF24'
        });
      });
    });
    return data;
  }, [gapAnalysis]);

  const radarData = useMemo(() => {
    return Object.entries(gapAnalysis).map(([subject, data]) => ({
      subject,
      value: data.avgScore
    }));
  }, [gapAnalysis]);

  const subjectComparison = useMemo(() => {
    return Object.entries(gapAnalysis).map(([subject, data]) => ({
      subject,
      weak: data.weak.length,
      average: data.average.length,
      strong: data.strong.length,
      avgScore: data.avgScore
    }));
  }, [gapAnalysis]);

  const trendData = useMemo(() => {
    if (!trends) return [];
    const topicTrends = Object.entries(trends).map(([topic, data]) => ({
      topic,
      trend: data.trend,
      improvement: data.improvement,
      latestScore: data.latestScore,
      color: data.improvement > 0 ? '#10B981' : data.improvement < 0 ? '#EF4444' : '#6B7280'
    }));
    return topicTrends;
  }, [trends]);

  return (
    <div className="w-full space-y-8 p-6 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-900">Gap Analysis</h2>

      {/* Subject Performance Overview */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Subject Performance Overview</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={subjectComparison}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="subject" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="weak" fill="#EF4444" name="Weak Areas" />
            <Bar dataKey="average" fill="#FBBF24" name="Average Areas" />
            <Bar dataKey="strong" fill="#10B981" name="Strong Areas" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Average Score by Subject Radar */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Subject Strength Distribution</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="subject" />
            <PolarRadiusAxis angle={90} domain={[0, 100]} />
            <Radar name="Average Score" dataKey="value" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.6} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Gap Analysis by Subject */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {Object.entries(gapAnalysis).map(([subject, data]) => (
          <div key={subject} className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">{subject}</h3>
            
            <div className="mb-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{data.avgScore}%</p>
              <p className="text-sm text-gray-600">Average Score</p>
            </div>

            <div className="space-y-2">
              {data.weak.length > 0 && (
                <div className="border-l-4 border-red-500 pl-4 py-2">
                  <h4 className="text-sm font-semibold text-red-700 mb-2">Weak Areas ({data.weak.length})</h4>
                  {data.weak.map(({ topic, score }) => (
                    <div key={topic} className="flex justify-between text-sm py-1">
                      <span className="text-gray-700">{topic}</span>
                      <span className="text-red-600 font-semibold">{score}%</span>
                    </div>
                  ))}
                </div>
              )}

              {data.average.length > 0 && (
                <div className="border-l-4 border-yellow-500 pl-4 py-2">
                  <h4 className="text-sm font-semibold text-yellow-700 mb-2">Average Areas ({data.average.length})</h4>
                  {data.average.map(({ topic, score }) => (
                    <div key={topic} className="flex justify-between text-sm py-1">
                      <span className="text-gray-700">{topic}</span>
                      <span className="text-yellow-600 font-semibold">{score}%</span>
                    </div>
                  ))}
                </div>
              )}

              {data.strong.length > 0 && (
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <h4 className="text-sm font-semibold text-green-700 mb-2">Strong Areas ({data.strong.length})</h4>
                  {data.strong.map(({ topic, score }) => (
                    <div key={topic} className="flex justify-between text-sm py-1">
                      <span className="text-gray-700">{topic}</span>
                      <span className="text-green-600 font-semibold">{score}%</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Trend Analysis */}
      {trendData.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Performance Trends</h3>
          <div className="space-y-3">
            {trendData.map(({ topic, trend, improvement, latestScore, color }) => (
              <div key={topic} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-800">{topic}</p>
                  <p className="text-sm text-gray-600">Latest: {latestScore}%</p>
                </div>
                <div className="flex items-center gap-2">
                  {trend === 'up' && <TrendingUp className="text-green-600 w-5 h-5" />}
                  {trend === 'down' && <TrendingDown className="text-red-600 w-5 h-5" />}
                  {trend === 'stable' && <Minus className="text-gray-600 w-5 h-5" />}
                  <span className={`font-semibold ${color === '#10B981' ? 'text-green-600' : color === '#EF4444' ? 'text-red-600' : 'text-gray-600'}`}>
                    {improvement > 0 ? '+' : ''}{improvement.toFixed(1)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
