export const calculateGapAnalysis = (assessments, thresholds = { weak: 60, strong: 80 }) => {
  const gapBySubject = {};

  assessments.forEach(assessment => {
    const { subject, topics } = assessment;
    
    if (!gapBySubject[subject]) {
      gapBySubject[subject] = {
        weak: [],
        average: [],
        strong: [],
        avgScore: 0
      };
    }

    let subjectScores = 0;
    Object.entries(topics).forEach(([topic, score]) => {
      if (score < thresholds.weak) {
        gapBySubject[subject].weak.push({ topic, score });
      } else if (score >= thresholds.strong) {
        gapBySubject[subject].strong.push({ topic, score });
      } else {
        gapBySubject[subject].average.push({ topic, score });
      }
      subjectScores += score;
    });

    const topicCount = Object.keys(topics).length;
    gapBySubject[subject].avgScore = Math.round(subjectScores / topicCount);
  });

  return gapBySubject;
};

export const getColorIndicator = (score, thresholds = { weak: 60, strong: 80 }) => {
  if (score < thresholds.weak) return 'text-red-600'; // weak
  if (score >= thresholds.strong) return 'text-green-600'; // strong
  return 'text-yellow-600'; // average
};

export const getBackgroundColor = (score, thresholds = { weak: 60, strong: 80 }) => {
  if (score < thresholds.weak) return 'bg-red-100';
  if (score >= thresholds.strong) return 'bg-green-100';
  return 'bg-yellow-100';
};

export const calculateTrendAnalysis = (assessments) => {
  if (assessments.length < 2) return null;

  const sorted = [...assessments].sort((a, b) => 
    new Date(a.createdAt) - new Date(b.createdAt)
  );

  const trends = {};
  
  sorted.forEach((assessment, index) => {
    Object.entries(assessment.topics).forEach(([topic, score]) => {
      if (!trends[topic]) {
        trends[topic] = [];
      }
      trends[topic].push({ score, date: assessment.createdAt });
    });
  });

  const analysis = {};
  Object.entries(trends).forEach(([topic, data]) => {
    if (data.length >= 2) {
      const latest = data[data.length - 1].score;
      const previous = data[data.length - 2].score;
      const improvement = latest - previous;
      
      analysis[topic] = {
        trend: improvement > 0 ? 'up' : improvement < 0 ? 'down' : 'stable',
        improvement,
        latestScore: latest,
        data
      };
    }
  });

  return analysis;
};

export const generateQuestionRecommendations = (gapAnalysis, questionCount = 10) => {
  const recommendations = [];

  Object.entries(gapAnalysis).forEach(([subject, subjectData]) => {
    subjectData.weak.forEach(({ topic, score }) => {
      recommendations.push({
        subject,
        topic,
        difficulty: 'easy',
        count: Math.ceil(questionCount * ((100 - score) / 100)),
        priority: 1
      });
    });

    subjectData.average.forEach(({ topic, score }) => {
      recommendations.push({
        subject,
        topic,
        difficulty: 'medium',
        count: Math.ceil(questionCount * 0.3),
        priority: 2
      });
    });
  });

  return recommendations.sort((a, b) => b.priority - a.priority);
};
