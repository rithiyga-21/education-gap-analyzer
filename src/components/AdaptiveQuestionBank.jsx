import React, { useState, useEffect } from 'react';
import { BookOpen, Clock, Target, TrendingUp } from 'lucide-react';
import { generateQuestionRecommendations } from '../utils/gapAnalysis';

export const AdaptiveQuestionBank = ({ gapAnalysis }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [difficulty, setDifficulty] = useState('easy');

  useEffect(() => {
    const recs = generateQuestionRecommendations(gapAnalysis, 10);
    setRecommendations(recs);
  }, [gapAnalysis]);

  const difficultyConfig = {
    easy: { color: 'bg-green-100', textColor: 'text-green-700', label: 'Easy' },
    medium: { color: 'bg-yellow-100', textColor: 'text-yellow-700', label: 'Medium' },
    hard: { color: 'bg-red-100', textColor: 'text-red-700', label: 'Hard' }
  };

  const getResources = (subject, topic) => {
    // Mock resource data - in production, fetch from Firestore
    const resources = {
      'sample': [
        {
          id: 1,
          title: 'Khan Academy - Topic Overview',
          url: 'https://www.khanacademy.org',
          type: 'video',
          relevance: 0.95
        },
        {
          id: 2,
          title: 'YouTube Tutorial - Detailed Explanation',
          url: 'https://www.youtube.com',
          type: 'video',
          relevance: 0.88
        }
      ]
    };
    return resources['sample'] || [];
  };

  return (
    <div className="w-full space-y-6 p-6 bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Adaptive Question Bank</h2>

        {/* Recommendations Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-5 h-5 text-blue-600" />
              <span className="text-sm text-gray-600">Total Questions</span>
            </div>
            <p className="text-2xl font-bold text-blue-600">
              {recommendations.reduce((sum, r) => sum + r.count, 0)}
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-green-600" />
              <span className="text-sm text-gray-600">Topics</span>
            </div>
            <p className="text-2xl font-bold text-green-600">
              {new Set(recommendations.map(r => r.topic)).size}
            </p>
          </div>

          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              <span className="text-sm text-gray-600">Priority Topics</span>
            </div>
            <p className="text-2xl font-bold text-purple-600">
              {recommendations.filter(r => r.priority === 1).length}
            </p>
          </div>

          <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-5 h-5 text-yellow-600" />
              <span className="text-sm text-gray-600">Est. Time</span>
            </div>
            <p className="text-2xl font-bold text-yellow-600">
              {Math.ceil(recommendations.reduce((sum, r) => sum + r.count, 0) * 2.5 / 60)}h
            </p>
          </div>
        </div>

        {/* Recommendations List */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">Recommended Practice Topics</h3>
          {recommendations.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No recommendations available yet. Upload scores to get started.</p>
          ) : (
            <div className="space-y-2">
              {recommendations.map((rec, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTopic(rec)}
                  className={`w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-blue-500 transition ${
                    selectedTopic?.topic === rec.topic ? 'bg-blue-50 border-blue-500' : 'bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">
                        {rec.subject} - {rec.topic}
                      </p>
                      <div className="flex gap-2 mt-2">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${difficultyConfig[rec.difficulty].color} ${difficultyConfig[rec.difficulty].textColor}`}>
                          {difficultyConfig[rec.difficulty].label}
                        </span>
                        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          {rec.count} questions
                        </span>
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          rec.priority === 1 ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                        }`}>
                          Priority {rec.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Topic Details and Resources */}
        {selectedTopic && (
          <div className="mt-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-900">
              {selectedTopic.subject} - {selectedTopic.topic}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-white rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Difficulty Level</p>
                <p className="text-xl font-bold text-gray-900 capitalize">{selectedTopic.difficulty}</p>
              </div>
              <div className="p-4 bg-white rounded-lg">
                <p className="text-sm text-gray-600 mb-2">Questions to Practice</p>
                <p className="text-xl font-bold text-gray-900">{selectedTopic.count}</p>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-800 mb-3">Learning Resources</h4>
              <div className="space-y-2">
                {getResources(selectedTopic.subject, selectedTopic.topic).map(resource => (
                  <a
                    key={resource.id}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 bg-white rounded-lg hover:shadow-md transition border border-gray-200"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-blue-600 hover:underline">{resource.title}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {resource.type} • Relevance: {(resource.relevance * 100).toFixed(0)}%
                        </p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <button className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition">
              Start Practicing
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
