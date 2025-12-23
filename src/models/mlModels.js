/**
 * Machine Learning Models for Education Gap Analyzer
 * Includes: Exam Predictions, Learning Style Detection, Clustering
 */

// ============ LINEAR REGRESSION FOR EXAM PREDICTIONS ============

export class ExamPredictionModel {
  /**
   * Linear regression to predict exam performance
   * @param {Array} assessmentHistory - Array of {score, date}
   * @returns {Object} Prediction with score, confidence, trend
   */
  static predict(assessmentHistory) {
    if (!assessmentHistory || assessmentHistory.length < 2) {
      return {
        predictedScore: assessmentHistory?.[0]?.score || 0,
        confidence: 0.2,
        trend: 'insufficient_data',
        lowerBound: 0,
        upperBound: 100
      };
    }

    const n = assessmentHistory.length;
    const scores = assessmentHistory.map(a => a.score);
    const indices = Array.from({ length: n }, (_, i) => i);

    // Calculate means
    const meanX = indices.reduce((a, b) => a + b) / n;
    const meanY = scores.reduce((a, b) => a + b) / n;

    // Calculate slope and intercept
    let numerator = 0;
    let denominator = 0;

    for (let i = 0; i < n; i++) {
      numerator += (indices[i] - meanX) * (scores[i] - meanY);
      denominator += (indices[i] - meanX) ** 2;
    }

    const slope = denominator === 0 ? 0 : numerator / denominator;
    const intercept = meanY - slope * meanX;

    // Predict for 4 weeks ahead
    const weeksAhead = 4;
    const predictedScore = Math.round(
      Math.min(100, Math.max(0, intercept + slope * (n - 1 + weeksAhead)))
    );

    // Calculate R-squared for confidence
    const predictions = indices.map(i => intercept + slope * i);
    const ssRes = scores.reduce((sum, y, i) => sum + (y - predictions[i]) ** 2, 0);
    const ssTot = scores.reduce((sum, y) => sum + (y - meanY) ** 2, 0);
    const rSquared = ssTot === 0 ? 0 : 1 - ssRes / ssTot;
    const confidence = Math.round(Math.min(95, Math.max(30, rSquared * 100)));

    // Calculate confidence interval (95%)
    const stdErr = Math.sqrt(ssRes / (n - 2));
    const margin = 1.96 * stdErr;

    return {
      predictedScore,
      confidence,
      trend: slope > 3 ? 'improving' : slope < -3 ? 'declining' : 'stable',
      improvementRate: Math.round(slope * 10) / 10,
      lowerBound: Math.max(0, Math.round(predictedScore - margin)),
      upperBound: Math.min(100, Math.round(predictedScore + margin))
    };
  }

  /**
   * Calculate improvement rate per week
   */
  static getImprovementRate(assessmentHistory) {
    if (assessmentHistory.length < 2) return 0;

    const first = assessmentHistory[assessmentHistory.length - 1].score;
    const last = assessmentHistory[0].score;
    const weeks = assessmentHistory.length;

    return Math.round(((last - first) / weeks) * 100) / 100;
  }

  /**
   * Predict time to reach mastery (>80%)
   */
  static timeToMastery(assessmentHistory) {
    const prediction = this.predict(assessmentHistory);
    const currentScore = assessmentHistory[0].score;

    if (currentScore >= 80) {
      return {
        achieved: true,
        weeksUntil: 0,
        willAchieve: true
      };
    }

    if (prediction.trend === 'declining') {
      return {
        achieved: false,
        weeksUntil: Infinity,
        willAchieve: false,
        recommendation: 'Focus on weak areas'
      };
    }

    const slope = (prediction.predictedScore - currentScore) / 4;
    const weeksNeeded = slope === 0 ? Infinity : Math.ceil((80 - currentScore) / slope);

    return {
      achieved: false,
      weeksUntil: Math.max(0, weeksNeeded),
      willAchieve: weeksNeeded > 0 && weeksNeeded < 52,
      projectedDate: new Date(Date.now() + weeksNeeded * 7 * 24 * 60 * 60 * 1000)
    };
  }
}

// ============ LEARNING STYLE DETECTION (VARK MODEL) ============

export class LearningStyleDetector {
  /**
   * Detect learning style from study session data
   * VARK: Visual, Auditory, Reading/Writing, Kinesthetic
   */
  static detectStyle(studySessions) {
    if (!studySessions || studySessions.length === 0) {
      return {
        visual: 25,
        auditory: 25,
        reading: 25,
        kinesthetic: 25,
        dominant: 'balanced'
      };
    }

    let visual = 0;
    let auditory = 0;
    let reading = 0;
    let kinesthetic = 0;

    studySessions.forEach(session => {
      switch (session.type?.toLowerCase()) {
        case 'video':
        case 'diagram':
        case 'infographic':
          visual += session.duration || 0;
          break;
        case 'podcast':
        case 'lecture':
        case 'audio':
          auditory += session.duration || 0;
          break;
        case 'reading':
        case 'article':
        case 'book':
          reading += session.duration || 0;
          break;
        case 'practice':
        case 'lab':
        case 'exercise':
        case 'hands-on':
          kinesthetic += session.duration || 0;
          break;
        default:
          break;
      }
    });

    const total = visual + auditory + reading + kinesthetic || 1;

    return {
      visual: Math.round((visual / total) * 100),
      auditory: Math.round((auditory / total) * 100),
      reading: Math.round((reading / total) * 100),
      kinesthetic: Math.round((kinesthetic / total) * 100),
      dominant: this.getDominantStyle(visual, auditory, reading, kinesthetic)
    };
  }

  static getDominantStyle(v, a, r, k) {
    const styles = { visual: v, auditory: a, reading: r, kinesthetic: k };
    return Object.keys(styles).reduce((a, b) => styles[a] > styles[b] ? a : b);
  }

  /**
   * Get personalized learning recommendations based on style
   */
  static getRecommendations(dominantStyle) {
    const recommendations = {
      visual: [
        'Watch educational videos',
        'Use mind maps and diagrams',
        'Create visual flashcards',
        'Use infographics',
        'Color-code your notes',
        'Draw diagrams'
      ],
      auditory: [
        'Listen to podcasts',
        'Watch lecture videos',
        'Discuss with study groups',
        'Record your thoughts',
        'Listen to audiobooks',
        'Explain concepts aloud'
      ],
      reading: [
        'Read textbooks and articles',
        'Make written notes',
        'Create summaries',
        'Read Wikipedia articles',
        'Write essays',
        'Read research papers'
      ],
      kinesthetic: [
        'Do practice problems',
        'Use labs and simulations',
        'Create projects',
        'Hands-on experiments',
        'Role-playing activities',
        'Build models'
      ]
    };

    return recommendations[dominantStyle] || recommendations.visual;
  }
}

// ============ CLUSTERING FOR PEER GROUPS ============

export class PeerGroupingModel {
  /**
   * K-means clustering to find similar students
   * Based on subject performance
   */
  static clusterStudents(studentScores, k = 3) {
    if (studentScores.length < k) {
      return studentScores.map((s, i) => ({ ...s, cluster: i }));
    }

    // Initialize centroids randomly
    let centroids = studentScores.slice(0, k).map(s => s.scores);

    let clusters = [];
    let iterations = 0;
    const maxIterations = 100;

    while (iterations < maxIterations) {
      // Assign students to nearest centroid
      clusters = studentScores.map(student => ({
        ...student,
        cluster: this.nearestCentroid(student.scores, centroids)
      }));

      // Update centroids
      const newCentroids = [];
      for (let i = 0; i < k; i++) {
        const clusterMembers = clusters
          .filter(c => c.cluster === i)
          .map(c => c.scores);

        if (clusterMembers.length === 0) {
          newCentroids[i] = centroids[i];
        } else {
          newCentroids[i] = this.calculateMean(clusterMembers);
        }
      }

      // Check for convergence
      if (this.centroidsConverged(centroids, newCentroids)) {
        break;
      }

      centroids = newCentroids;
      iterations++;
    }

    return clusters;
  }

  static nearestCentroid(point, centroids) {
    let nearest = 0;
    let minDistance = Infinity;

    centroids.forEach((centroid, i) => {
      const distance = this.euclideanDistance(point, centroid);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = i;
      }
    });

    return nearest;
  }

  static euclideanDistance(p1, p2) {
    return Math.sqrt(
      p1.reduce((sum, val, i) => sum + (val - p2[i]) ** 2, 0)
    );
  }

  static calculateMean(points) {
    if (points.length === 0) return [];
    const n = points[0].length;
    const mean = [];

    for (let i = 0; i < n; i++) {
      mean[i] = points.reduce((sum, p) => sum + p[i], 0) / points.length;
    }

    return mean;
  }

  static centroidsConverged(old, newC, tolerance = 0.001) {
    return old.every((c, i) =>
      this.euclideanDistance(c, newC[i]) < tolerance
    );
  }
}

// ============ SPACED REPETITION (SM-2) ============

export class SpacedRepetitionModel {
  /**
   * SM-2 algorithm for scheduling review
   * Based on: https://en.wikipedia.org/wiki/Spaced_repetition
   */
  static calculateNextReview(quality, interval = 1, easeFactor = 2.5) {
    // quality: 0-5 (0=complete blackout, 5=perfect response)
    // interval: days since last review
    // easeFactor: difficulty factor (lower = harder)

    let newEaseFactor = Math.max(
      1.3,
      easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
    );

    let newInterval;
    if (quality < 3) {
      newInterval = 1; // Restart
    } else if (interval === 1) {
      newInterval = 3; // First review after 1 day: 3 days
    } else {
      newInterval = Math.round(interval * newEaseFactor);
    }

    return {
      nextReviewDate: new Date(Date.now() + newInterval * 24 * 60 * 60 * 1000),
      interval: newInterval,
      easeFactor: Math.round(newEaseFactor * 100) / 100,
      daysUntilReview: newInterval
    };
  }

  /**
   * Generate review schedule for weak topics
   */
  static generateReviewSchedule(weakTopics, startDate = new Date()) {
    const schedule = [];

    weakTopics.forEach((topic, index) => {
      let interval = 1;
      let easeFactor = 2.5;
      let reviewDate = new Date(startDate);

      // Generate 5 review cycles
      for (let cycle = 0; cycle < 5; cycle++) {
        reviewDate = new Date(reviewDate.getTime() + interval * 24 * 60 * 60 * 1000);

        schedule.push({
          topic,
          reviewDate,
          cycle: cycle + 1,
          interval,
          easeFactor
        });

        // Simulate good review (quality = 4)
        const next = this.calculateNextReview(4, interval, easeFactor);
        interval = next.interval;
        easeFactor = next.easeFactor;
      }
    });

    return schedule.sort((a, b) => a.reviewDate - b.reviewDate);
  }
}

// ============ COLLABORATIVE FILTERING ============

export class CollaborativeFiltering {
  /**
   * Recommend resources based on similar students' preferences
   */
  static findSimilarStudents(studentId, allStudents, similarityThreshold = 0.7) {
    const student = allStudents.find(s => s.id === studentId);
    if (!student) return [];

    const similarities = allStudents
      .filter(s => s.id !== studentId)
      .map(other => ({
        ...other,
        similarity: this.cosineSimilarity(student.scores, other.scores)
      }))
      .filter(s => s.similarity >= similarityThreshold)
      .sort((a, b) => b.similarity - a.similarity);

    return similarities;
  }

  static cosineSimilarity(vec1, vec2) {
    const dotProduct = vec1.reduce((sum, val, i) => sum + val * vec2[i], 0);
    const mag1 = Math.sqrt(vec1.reduce((sum, val) => sum + val * val, 0));
    const mag2 = Math.sqrt(vec2.reduce((sum, val) => sum + val * val, 0));

    return mag1 === 0 || mag2 === 0 ? 0 : dotProduct / (mag1 * mag2);
  }

  /**
   * Recommend resources based on similar students' preferences
   */
  static recommendResources(studentId, allStudents, resourceRatings) {
    const similarStudents = this.findSimilarStudents(studentId, allStudents);
    if (similarStudents.length === 0) return [];

    const recommendations = {};
    const student = allStudents.find(s => s.id === studentId);
    const studentResources = new Set(
      resourceRatings
        .filter(r => r.studentId === studentId)
        .map(r => r.resourceId)
    );

    similarStudents.forEach(similar => {
      resourceRatings
        .filter(r => r.studentId === similar.id && !studentResources.has(r.resourceId))
        .forEach(rating => {
          if (!recommendations[rating.resourceId]) {
            recommendations[rating.resourceId] = {
              resourceId: rating.resourceId,
              score: 0,
              count: 0
            };
          }

          recommendations[rating.resourceId].score += rating.rating * similar.similarity;
          recommendations[rating.resourceId].count += 1;
        });
    });

    return Object.values(recommendations)
      .map(rec => ({
        ...rec,
        avgScore: rec.score / rec.count
      }))
      .sort((a, b) => b.avgScore - a.avgScore)
      .slice(0, 5);
  }
}

export default {
  ExamPredictionModel,
  LearningStyleDetector,
  PeerGroupingModel,
  SpacedRepetitionModel,
  CollaborativeFiltering
};
