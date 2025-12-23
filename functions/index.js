const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

admin.initializeApp();
const db = admin.firestore();
const auth = admin.auth();

// Email configuration
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASSWORD
  }
});

// ============ USER MANAGEMENT ============

exports.createUserOnSignup = functions.auth.user().onCreate(async (user) => {
  try {
    const userData = {
      email: user.email,
      displayName: user.displayName || 'Student',
      photoURL: user.photoURL,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      role: 'student',
      languagePreference: 'en',
      profileComplete: false
    };

    await db.collection('users').doc(user.uid).set(userData);
    console.log(`✅ User document created for: ${user.uid}`);
  } catch (error) {
    console.error('❌ Error creating user document:', error);
  }
});

exports.deleteUserData = functions.auth.user().onDelete(async (user) => {
  try {
    await db.collection('users').doc(user.uid).delete();
    console.log(`✅ User data deleted for: ${user.uid}`);
  } catch (error) {
    console.error('❌ Error deleting user data:', error);
  }
});

// ============ ASSESSMENT ANALYSIS ============

exports.onAssessmentUpdate = functions.firestore
  .document('users/{userId}/assessments/{assessmentId}')
  .onWrite(async (change, context) => {
    const { userId } = context.params;
    
    try {
      const assessmentsSnap = await db
        .collection('users')
        .doc(userId)
        .collection('assessments')
        .orderBy('createdAt', 'desc')
        .limit(10)
        .get();

      if (assessmentsSnap.empty) return;

      const assessments = assessmentsSnap.docs.map(doc => doc.data());
      const gapAnalysis = calculateGapAnalysis(assessments);

      await db.collection('users').doc(userId).update({
        gapAnalysis,
        lastAnalyzedAt: admin.firestore.FieldValue.serverTimestamp()
      });

      console.log(`✅ Gap analysis updated for: ${userId}`);
    } catch (error) {
      console.error('❌ Error updating gap analysis:', error);
    }
  });

// ============ PREDICTIVE ANALYTICS ============

exports.generatePrediction = functions.firestore
  .document('users/{userId}/assessments/{assessmentId}')
  .onCreate(async (snap, context) => {
    const { userId } = context.params;

    try {
      const assessmentsSnap = await db
        .collection('users')
        .doc(userId)
        .collection('assessments')
        .orderBy('createdAt', 'desc')
        .limit(5)
        .get();

      if (assessmentsSnap.empty) return;

      const assessmentHistory = assessmentsSnap.docs.map(doc => ({
        score: calculateAverageScore(doc.data()),
        date: doc.data().createdAt?.toDate?.() || new Date()
      }));

      const prediction = predictExamPerformance(assessmentHistory);

      await db
        .collection('users')
        .doc(userId)
        .collection('predictions')
        .add({
          ...prediction,
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });

      console.log(`✅ Prediction generated for: ${userId}`);
    } catch (error) {
      console.error('❌ Error generating prediction:', error);
    }
  });

// ============ GAMIFICATION ============

exports.checkAchievements = functions.firestore
  .document('users/{userId}/assessments/{assessmentId}')
  .onWrite(async (change, context) => {
    const { userId } = context.params;

    try {
      const assessmentsSnap = await db
        .collection('users')
        .doc(userId)
        .collection('assessments')
        .get();

      const achievements = [];

      if (assessmentsSnap.size === 1) {
        achievements.push({
          badge: 'first_assessment',
          title: 'Getting Started',
          description: 'Completed first assessment',
          points: 10
        });
      }

      if (assessmentsSnap.size === 5) {
        achievements.push({
          badge: 'consistency',
          title: 'Consistent Learner',
          description: 'Completed 5 assessments',
          points: 50
        });
      }

      if (assessmentsSnap.size === 10) {
        achievements.push({
          badge: 'dedication',
          title: 'Dedicated Scholar',
          description: 'Completed 10 assessments',
          points: 100
        });
      }

      for (const achievement of achievements) {
        const existingSnap = await db
          .collection('users')
          .doc(userId)
          .collection('achievements')
          .where('badge', '==', achievement.badge)
          .get();

        if (existingSnap.empty) {
          await db
            .collection('users')
            .doc(userId)
            .collection('achievements')
            .add({
              ...achievement,
              unlockedAt: admin.firestore.FieldValue.serverTimestamp()
            });
        }
      }

      console.log(`✅ Achievements checked for: ${userId}`);
    } catch (error) {
      console.error('❌ Error checking achievements:', error);
    }
  });

// ============ EMAIL NOTIFICATIONS ============

exports.sendWeeklySummary = functions.pubsub
  .schedule('every sunday 09:00')
  .timeZone('America/New_York')
  .onRun(async (context) => {
    try {
      const usersSnap = await db.collection('users').get();

      for (const userDoc of usersSnap.docs) {
        const user = userDoc.data();
        if (!user.email) continue;

        const assessmentsSnap = await db
          .collection('users')
          .doc(userDoc.id)
          .collection('assessments')
          .where('createdAt', '>=', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
          .get();

        if (assessmentsSnap.empty) continue;

        const emailContent = generateWeeklyEmail(
          user.displayName,
          assessmentsSnap.docs.map(doc => doc.data())
        );

        await transporter.sendMail({
          to: user.email,
          subject: '📚 Your Weekly Learning Summary',
          html: emailContent
        });
      }

      console.log('✅ Weekly summaries sent');
      return null;
    } catch (error) {
      console.error('❌ Error sending weekly summaries:', error);
      return null;
    }
  });

// ============ HELPER FUNCTIONS ============

function calculateGapAnalysis(assessments) {
  const gapAnalysis = {};

  assessments.forEach(assessment => {
    const subject = assessment.subject;
    if (!gapAnalysis[subject]) {
      gapAnalysis[subject] = {
        topics: {},
        avgScore: 0,
        assessmentCount: 0
      };
    }

    Object.entries(assessment.topics || {}).forEach(([topic, score]) => {
      if (!gapAnalysis[subject].topics[topic]) {
        gapAnalysis[subject].topics[topic] = [];
      }
      gapAnalysis[subject].topics[topic].push(score);
    });

    gapAnalysis[subject].assessmentCount += 1;
  });

  Object.keys(gapAnalysis).forEach(subject => {
    const topicScores = [];
    Object.keys(gapAnalysis[subject].topics).forEach(topic => {
      const scores = gapAnalysis[subject].topics[topic];
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      gapAnalysis[subject].topics[topic] = avg;
      topicScores.push(avg);
    });
    gapAnalysis[subject].avgScore = topicScores.reduce((a, b) => a + b, 0) / topicScores.length;
  });

  return gapAnalysis;
}

function calculateAverageScore(assessment) {
  const scores = Object.values(assessment.topics || {});
  return scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0;
}

function predictExamPerformance(assessmentHistory) {
  if (assessmentHistory.length < 2) {
    return {
      currentScore: assessmentHistory[0]?.score || 0,
      predictedScore: assessmentHistory[0]?.score || 0,
      confidence: 0.3,
      trend: 'stable'
    };
  }

  const n = assessmentHistory.length;
  const sumX = Array.from({ length: n }, (_, i) => i).reduce((a, b) => a + b);
  const sumY = assessmentHistory.map(a => a.score).reduce((a, b) => a + b);
  const sumXY = assessmentHistory
    .map((a, i) => i * a.score)
    .reduce((a, b) => a + b);
  const sumX2 = Array.from({ length: n }, (_, i) => i * i).reduce((a, b) => a + b);

  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
  const currentScore = assessmentHistory[0].score;
  const predictedScore = currentScore + slope * 4;

  return {
    currentScore: Math.round(currentScore),
    predictedScore: Math.round(Math.min(100, Math.max(0, predictedScore))),
    confidence: Math.min(0.95, 0.5 + n * 0.1),
    trend: slope > 5 ? 'improving' : slope < -5 ? 'declining' : 'stable'
  };
}

function generateWeeklyEmail(name, assessments) {
  const avgScore = assessments.length > 0
    ? Math.round(
        assessments.reduce((sum, a) => sum + calculateAverageScore(a), 0) /
          assessments.length
      )
    : 0;

  return `
    <h2>Hi ${name}! 👋</h2>
    <p>Here's your weekly learning summary:</p>
    <ul>
      <li>📊 Assessments completed: ${assessments.length}</li>
      <li>📈 Average score: ${avgScore}%</li>
      <li>🎯 Keep up the great work!</li>
    </ul>
  `;
}
