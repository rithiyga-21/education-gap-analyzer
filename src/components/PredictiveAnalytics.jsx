import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { TrendingUp, AlertTriangle, Zap } from 'lucide-react';

export const PredictiveAnalytics = ({ assessments, examDate }) => {
  const [predictions, setPredictions] = useState(null);
  const [trajectory, setTrajectory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (assessments.length >= 2) {
      generatePredictions();
    }
  }, [assessments, examDate]);

  const generatePredictions = async () => {
    setLoading(true);
    try {
      // Analyze improvement trend
      const sorted = [...assessments].sort((a, b) => 
        new Date(a.createdAt) - new Date(b.createdAt)
      );

      let totalScoreSum = 0;
      const trajectoryData = [];

      sorted.forEach((assessment, index) => {
        const avgScore = Object.values(assessment.topics).reduce((a, b) => a + b, 0) / 
                        Object.keys(assessment.topics).length;
        totalScoreSum += avgScore;
        trajectoryData.push({
          date: new Date(assessment.createdAt).toLocaleDateString(),
          score: Math.round(avgScore),
          index: index + 1
        });
      });

      const currentAvg = Object.values(sorted[sorted.length - 1].topics).reduce((a, b) => a + b, 0) / 
                        Object.keys(sorted[sorted.length - 1].topics).length;
      
      // Calculate improvement rate
      const improvementRate = sorted.length > 1 
        ? ((currentAvg - Object.values(sorted[0].topics).reduce((a, b) => a + b, 0) / 
            Object.keys(sorted[0].topics).length) / (sorted.length - 1))
        : 0;

      // Predict final exam score
      const now = new Date();
      const exam = new Date(examDate);
      const daysUntilExam = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));
      const weeksUntilExam = Math.ceil(daysUntilExam / 7);

      // Linear projection with confidence intervals
      const projectedImprovement = improvementRate * weeksUntilExam;
      const predictedScore = Math.min(100, Math.max(0, Math.round(currentAvg + projectedImprovement)));
      const confidence = Math.min(95, 70 + (sorted.length * 5));

      // Calculate confidence interval (±15% of confidence)
      const confidenceInterval = Math.round(15 * (100 - confidence) / 100);

      setPredictions({
        currentScore: Math.round(currentAvg),
        predictedScore,
        confidence,
        improvementRate: improvementRate.toFixed(2),
        daysUntilExam,
        confidenceInterval,
        lowerBound: Math.max(0, predictedScore - confidenceInterval),
        upperBound: Math.min(100, predictedScore + confidenceInterval),
        earlyWarning: predictedScore < 60,
        trajectory: trajectoryData
      });

      // Generate extended trajectory
      const extendedTrajectory = [...trajectoryData];
      for (let i = 1; i <= Math.min(weeksUntilExam, 4); i++) {
        const projectedWeekScore = Math.min(100, Math.max(0, 
          Math.round(currentAvg + (improvementRate * i))
        ));
        extendedTrajectory.push({
          date: new Date(now.getTime() + i * 7 * 24 * 60 * 60 * 1000).toLocaleDateString(),
          score: projectedWeekScore,
          index: trajectoryData.length + i,
          projected: true
        });
      }

      setTrajectory(extendedTrajectory);
    } catch (error) {
      console.error('Error generating predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !predictions) {
    return (
      <div className="w-full p-6 bg-white rounded-lg shadow-lg">
        <p className="text-center text-gray-600">Loading predictions...</p>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 p-6 bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Predictive Exam Performance</h2>

        {/* Prediction Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-300">
            <p className="text-sm font-medium text-blue-700 mb-1">Current Average</p>
            <p className="text-4xl font-bold text-blue-900 mb-2">{predictions.currentScore}%</p>
            <p className="text-xs text-blue-600">Based on {assessments.length} assessments</p>
          </div>

          <div className={`p-6 bg-gradient-to-br rounded-lg border-2 ${
            predictions.predictedScore >= 80 
              ? 'from-green-50 to-green-100 border-green-300' 
              : predictions.predictedScore >= 60
              ? 'from-yellow-50 to-yellow-100 border-yellow-300'
              : 'from-red-50 to-red-100 border-red-300'
          }`}>
            <p className={`text-sm font-medium mb-1 ${
              predictions.predictedScore >= 80 
                ? 'text-green-700' 
                : predictions.predictedScore >= 60
                ? 'text-yellow-700'
                : 'text-red-700'
            }`}>
              Predicted Exam Score
            </p>
            <p className={`text-4xl font-bold mb-2 ${
              predictions.predictedScore >= 80 
                ? 'text-green-900' 
                : predictions.predictedScore >= 60
                ? 'text-yellow-900'
                : 'text-red-900'
            }`}>
              {predictions.predictedScore}%
            </p>
            <p className="text-xs text-gray-600">
              ±{predictions.confidenceInterval}% ({predictions.confidence}% confidence)
            </p>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-300">
            <p className="text-sm font-medium text-purple-700 mb-1">Improvement Rate</p>
            <p className="text-4xl font-bold text-purple-900 mb-2">
              {predictions.improvementRate}%
              <span className="text-lg">/week</span>
            </p>
            <p className="text-xs text-purple-600">{predictions.daysUntilExam} days until exam</p>
          </div>
        </div>

        {/* Early Warning */}
        {predictions.earlyWarning && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-300 rounded-lg flex gap-3">
            <AlertTriangle className="text-red-600 w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-red-900 mb-1">⚠️ Early Warning</h4>
              <p className="text-sm text-red-800 mb-2">
                Your predicted score ({predictions.predictedScore}%) is below the target of 60%. 
                Immediate action needed!
              </p>
              <div className="text-sm text-red-800">
                <p>✓ Focus on weak topics identified in gap analysis</p>
                <p>✓ Increase daily study hours from current level</p>
                <p>✓ Practice more questions in difficult areas</p>
              </div>
            </div>
          </div>
        )}

        {/* Confidence Interval Visualization */}
        <div className="mb-6 p-6 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Predicted Score Range</h3>
          <div className="space-y-4">
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">
                {predictions.lowerBound}% - {predictions.upperBound}% ({predictions.confidence}% confidence)
              </p>
              <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                {/* Lower bound */}
                <div className="absolute h-full bg-red-400" style={{
                  width: `${(predictions.lowerBound / 100) * 100}%`
                }}></div>
                {/* Confidence interval */}
                <div className="absolute h-full bg-blue-400" style={{
                  left: `${(predictions.lowerBound / 100) * 100}%`,
                  width: `${((predictions.upperBound - predictions.lowerBound) / 100) * 100}%`
                }}></div>
                {/* Upper bound */}
                <div className="absolute h-full bg-green-400" style={{
                  left: `${(predictions.upperBound / 100) * 100}%`,
                  width: `${((100 - predictions.upperBound) / 100) * 100}%`
                }}></div>
                {/* Current position */}
                <div className="absolute top-0 h-full w-0.5 bg-black" style={{
                  left: `${(predictions.currentScore / 100) * 100}%`
                }}></div>
              </div>
              <div className="flex justify-between text-xs text-gray-600 mt-2">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="p-3 bg-white rounded border border-red-300 text-center">
                <p className="text-xs text-gray-600">Lower Bound</p>
                <p className="text-lg font-bold text-red-600">{predictions.lowerBound}%</p>
              </div>
              <div className="p-3 bg-white rounded border border-blue-300 text-center">
                <p className="text-xs text-gray-600">Expected</p>
                <p className="text-lg font-bold text-blue-600">{predictions.predictedScore}%</p>
              </div>
              <div className="p-3 bg-white rounded border border-green-300 text-center">
                <p className="text-xs text-gray-600">Upper Bound</p>
                <p className="text-lg font-bold text-green-600">{predictions.upperBound}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Trajectory Chart */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Trajectory</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trajectory}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value) => `${value}%`}
                labelFormatter={(label) => `Date: ${label}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="score" 
                stroke="#3B82F6" 
                strokeWidth={2}
                dot={{ fill: '#3B82F6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Performance Score"
              />
              <Line 
                type="linear" 
                dataKey="score" 
                stroke="#A3A3A3" 
                strokeDasharray="5 5" 
                strokeWidth={1}
                dot={false}
                isAnimationActive={false}
                name="Trend Line"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* What-If Analysis */}
        <div className="p-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border-2 border-amber-300">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-600" />
            What-If Analysis
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-white rounded-lg border border-amber-200">
              <p className="text-sm text-gray-600 mb-2">If you increase daily study by 1 hour</p>
              <p className="text-2xl font-bold text-amber-600">
                +{Math.round(predictions.improvementRate * 1.5 * (predictions.daysUntilExam / 7))}%
              </p>
              <p className="text-xs text-gray-600 mt-1">Estimated improvement on exam score</p>
            </div>
            <div className="p-4 bg-white rounded-lg border border-amber-200">
              <p className="text-sm text-gray-600 mb-2">If you focus only on weak topics</p>
              <p className="text-2xl font-bold text-amber-600">
                +{Math.round(predictions.improvementRate * 2 * (predictions.daysUntilExam / 7))}%
              </p>
              <p className="text-xs text-gray-600 mt-1">Estimated improvement on exam score</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
