import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Upload, AlertCircle } from 'lucide-react';
import { parseCSVScores, downloadCSVTemplate } from '../utils/csvParser';

export const ScoreUpload = ({ onScoresSubmit, isLoading }) => {
  const { t } = useTranslation();
  const [uploadMethod, setUploadMethod] = useState('manual');
  const [manualScores, setManualScores] = useState({ subject: '', topics: {} });
  const [csvContent, setCsvContent] = useState('');
  const [error, setError] = useState('');

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualScores.subject || Object.keys(manualScores.topics).length === 0) {
      setError('Please fill in all fields');
      return;
    }
    onScoresSubmit([manualScores]);
    setManualScores({ subject: '', topics: {} });
    setError('');
  };

  const handleCSVSubmit = (e) => {
    e.preventDefault();
    try {
      const assessments = parseCSVScores(csvContent);
      if (assessments.length === 0) {
        setError('Invalid CSV format. Please check the template.');
        return;
      }
      onScoresSubmit(assessments);
      setCsvContent('');
      setError('');
    } catch (err) {
      setError('Error parsing CSV: ' + err.message);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCsvContent(event.target.result);
    };
    reader.readAsText(file);
  };

  const addTopic = () => {
    setManualScores(prev => ({
      ...prev,
      topics: { ...prev.topics, [`Topic ${Object.keys(prev.topics).length + 1}`]: 0 }
    }));
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6">{t('nav.upload')}</h2>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
          <AlertCircle className="text-red-600 w-5 h-5 mt-0.5 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="flex gap-4 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="manual"
            checked={uploadMethod === 'manual'}
            onChange={(e) => setUploadMethod(e.target.value)}
            className="w-4 h-4"
          />
          <span className="text-gray-700">Manual Entry</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            value="csv"
            checked={uploadMethod === 'csv'}
            onChange={(e) => setUploadMethod(e.target.value)}
            className="w-4 h-4"
          />
          <span className="text-gray-700">CSV Upload</span>
        </label>
      </div>

      {uploadMethod === 'manual' ? (
        <form onSubmit={handleManualSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Subject"
            value={manualScores.subject}
            onChange={(e) => setManualScores(prev => ({ ...prev, subject: e.target.value }))}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />

          <div className="space-y-2">
            {Object.entries(manualScores.topics).map(([topicName, score]) => (
              <div key={topicName} className="flex gap-2">
                <input
                  type="text"
                  value={topicName}
                  onChange={(e) => {
                    const newTopics = { ...manualScores.topics };
                    delete newTopics[topicName];
                    newTopics[e.target.value] = score;
                    setManualScores(prev => ({ ...prev, topics: newTopics }));
                  }}
                  className="flex-1 p-2 border border-gray-300 rounded"
                />
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={score}
                  onChange={(e) => {
                    setManualScores(prev => ({
                      ...prev,
                      topics: { ...prev.topics, [topicName]: parseFloat(e.target.value) || 0 }
                    }));
                  }}
                  className="w-20 p-2 border border-gray-300 rounded"
                  placeholder="Score"
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addTopic}
            className="w-full py-2 px-4 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 font-medium transition"
          >
            + Add Topic
          </button>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold transition flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            {isLoading ? 'Uploading...' : t('button.upload')}
          </button>
        </form>
      ) : (
        <form onSubmit={handleCSVSubmit} className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
              id="csv-upload"
            />
            <label htmlFor="csv-upload" className="cursor-pointer flex flex-col items-center gap-2">
              <Upload className="w-8 h-8 text-gray-400" />
              <span className="text-gray-600">Click to upload CSV or drag and drop</span>
              <span className="text-xs text-gray-500">CSV files only</span>
            </label>
          </div>

          <button
            type="button"
            onClick={downloadCSVTemplate}
            className="w-full py-2 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition flex items-center justify-center gap-2"
          >
            <Download className="w-5 h-5" />
            Download Template
          </button>

          <textarea
            value={csvContent}
            onChange={(e) => setCsvContent(e.target.value)}
            placeholder="Or paste CSV content here..."
            rows={6}
            className="w-full p-3 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            disabled={isLoading || !csvContent}
            className="w-full py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-semibold transition flex items-center justify-center gap-2"
          >
            <Upload className="w-5 h-5" />
            {isLoading ? 'Uploading...' : t('button.upload')}
          </button>
        </form>
      )}
    </div>
  );
};
