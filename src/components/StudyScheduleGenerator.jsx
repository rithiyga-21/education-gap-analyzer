import React, { useState, useEffect } from 'react';
import { Calendar, Clock, AlertCircle, CheckCircle } from 'lucide-react';

export const StudyScheduleGenerator = ({ gapAnalysis, examDate }) => {
  const [schedule, setSchedule] = useState([]);
  const [availableHours, setAvailableHours] = useState(2);

  useEffect(() => {
    generateSchedule();
  }, [gapAnalysis, examDate, availableHours]);

  const generateSchedule = () => {
    if (!gapAnalysis || !examDate) return;

    const now = new Date();
    const exam = new Date(examDate);
    const daysUntilExam = Math.ceil((exam - now) / (1000 * 60 * 60 * 24));

    const priorityTopics = [];
    Object.entries(gapAnalysis).forEach(([subject, data]) => {
      data.weak.forEach(({ topic, score }) => {
        priorityTopics.push({
          subject,
          topic,
          score,
          difficulty: 'high',
          hoursNeeded: Math.ceil(((100 - score) / 100) * 10)
        });
      });

      data.average.forEach(({ topic, score }) => {
        priorityTopics.push({
          subject,
          topic,
          score,
          difficulty: 'medium',
          hoursNeeded: Math.ceil(((100 - score) / 100) * 5)
        });
      });
    });

    const schedule = [];
    const dailyHours = availableHours;
    let currentDate = new Date(now);
    let topicIndex = 0;
    let remainingHours = priorityTopics[topicIndex]?.hoursNeeded || 0;

    while (currentDate < exam && topicIndex < priorityTopics.length) {
      const daySchedule = {
        date: new Date(currentDate),
        topics: [],
        totalHours: 0
      };

      let dayHoursUsed = 0;
      while (dayHoursUsed < dailyHours && topicIndex < priorityTopics.length) {
        const currentTopic = priorityTopics[topicIndex];
        const hoursToAllocate = Math.min(remainingHours, dailyHours - dayHoursUsed);

        daySchedule.topics.push({
          ...currentTopic,
          allocatedHours: hoursToAllocate
        });

        dayHoursUsed += hoursToAllocate;
        remainingHours -= hoursToAllocate;

        if (remainingHours <= 0) {
          topicIndex++;
          if (topicIndex < priorityTopics.length) {
            remainingHours = priorityTopics[topicIndex].hoursNeeded;
          }
        }
      }

      if (daySchedule.topics.length > 0) {
        daySchedule.totalHours = dayHoursUsed;
        schedule.push(daySchedule);
      }

      currentDate.setDate(currentDate.getDate() + 1);
    }

    setSchedule(schedule);
  };

  const totalHoursNeeded = Object.entries(gapAnalysis || {}).reduce((sum, [subject, data]) => {
    let hours = 0;
    data.weak.forEach(({ score }) => {
      hours += Math.ceil(((100 - score) / 100) * 10);
    });
    data.average.forEach(({ score }) => {
      hours += Math.ceil(((100 - score) / 100) * 5);
    });
    return sum + hours;
  }, 0);

  const now = new Date();
  const exam = examDate ? new Date(examDate) : null;
  const daysUntilExam = exam ? Math.ceil((exam - now) / (1000 * 60 * 60 * 24)) : 0;

  return (
    <div className="w-full space-y-6 p-6 bg-gray-50">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Smart Study Schedule</h2>

        {/* Configuration */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exam Date</label>
              <input
                type="date"
                value={examDate || ''}
                onChange={(e) => {}}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hours Available Per Day</label>
              <input
                type="number"
                min="0.5"
                max="8"
                step="0.5"
                value={availableHours}
                onChange={(e) => setAvailableHours(parseFloat(e.target.value))}
                className="w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={generateSchedule}
                className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition"
              >
                Generate Schedule
              </button>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="p-3 bg-white rounded border border-gray-200">
              <p className="text-xs text-gray-600">Days Until Exam</p>
              <p className="text-lg font-bold text-gray-900">{daysUntilExam}</p>
            </div>
            <div className="p-3 bg-white rounded border border-gray-200">
              <p className="text-xs text-gray-600">Total Hours Needed</p>
              <p className="text-lg font-bold text-gray-900">{totalHoursNeeded}h</p>
            </div>
            <div className="p-3 bg-white rounded border border-gray-200">
              <p className="text-xs text-gray-600">Hours Per Day</p>
              <p className="text-lg font-bold text-gray-900">{availableHours}h</p>
            </div>
            <div className="p-3 bg-white rounded border border-gray-200">
              <p className="text-xs text-gray-600">Total Scheduled Days</p>
              <p className="text-lg font-bold text-gray-900">{schedule.length}</p>
            </div>
          </div>
        </div>

        {/* Alert if not enough time */}
        {totalHoursNeeded > (daysUntilExam * availableHours) && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex gap-3">
            <AlertCircle className="text-yellow-600 w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-yellow-800 mb-1">Time Alert</h4>
              <p className="text-sm text-yellow-700">
                You need {totalHoursNeeded}h but have only {daysUntilExam * availableHours}h available. 
                Consider increasing daily hours or prioritizing critical topics.
              </p>
            </div>
          </div>
        )}

        {/* Schedule Timeline */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-800">Schedule Timeline</h3>
          {schedule.length === 0 ? (
            <p className="text-gray-600 text-center py-8">Configure settings and click "Generate Schedule" to create your study plan.</p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {schedule.map((daySchedule, dayIndex) => (
                <div key={dayIndex} className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-gray-900">
                          {daySchedule.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </p>
                        <p className="text-xs text-gray-600">
                          {daySchedule.date < new Date() ? 'Past' : daySchedule.date.toDateString() === new Date().toDateString() ? 'Today' : 'Upcoming'}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 justify-end">
                        <Clock className="w-4 h-4 text-gray-600" />
                        <p className="font-bold text-gray-900">{daySchedule.totalHours}h</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {daySchedule.topics.map((topic, topicIndex) => (
                      <div key={topicIndex} className="p-3 bg-white rounded border border-gray-200">
                        <div className="flex items-center justify-between mb-1">
                          <div>
                            <p className="font-medium text-gray-900">{topic.subject} - {topic.topic}</p>
                            <p className="text-xs text-gray-600">
                              Current Score: {topic.score}% • Difficulty: {topic.difficulty}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-blue-600">{topic.allocatedHours}h</p>
                          </div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(topic.allocatedHours / daySchedule.totalHours) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h4 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Study Tips
          </h4>
          <ul className="space-y-1 text-sm text-green-800">
            <li>• Study weak topics first, while your mind is fresh</li>
            <li>• Use the adaptive question bank to practice</li>
            <li>• Review strong topics once a week to maintain knowledge</li>
            <li>• Take 5-10 minute breaks every hour</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
