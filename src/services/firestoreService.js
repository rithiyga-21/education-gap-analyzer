import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  writeBatch,
  arrayUnion,
  runTransaction,
} from 'firebase/firestore';
import { db, auth } from '../config/firebase';

// ============ ASSESSMENT OPERATIONS ============

export const saveAssessment = async (userId, assessmentData) => {
  try {
    const assessmentsRef = collection(db, 'users', userId, 'assessments');
    const newAssessmentRef = doc(assessmentsRef);
    
    await setDoc(newAssessmentRef, {
      ...assessmentData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      status: 'completed'
    });

    console.log('✅ Assessment saved:', newAssessmentRef.id);
    return newAssessmentRef.id;
  } catch (error) {
    console.error('❌ Error saving assessment:', error);
    throw error;
  }
};

export const uploadAssessment = saveAssessment; // Alias for compatibility

export const getAssessments = async (userId) => {
  try {
    const assessmentsRef = collection(db, 'users', userId, 'assessments');
    const q = query(assessmentsRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate?.() || new Date()
    }));
  } catch (error) {
    console.error('❌ Error fetching assessments:', error);
    // Return empty array if no user or not authenticated
    if (error.code === 'permission-denied') {
      return [];
    }
    throw error;
  }
};

export const getAssessment = async (userId, assessmentId) => {
  try {
    const docRef = doc(db, 'users', userId, 'assessments', assessmentId);
    const docSnap = await getDoc(docRef);
    
    if (!docSnap.exists()) {
      throw new Error('Assessment not found');
    }

    return {
      id: docSnap.id,
      ...docSnap.data(),
      createdAt: docSnap.data().createdAt?.toDate?.() || new Date(),
      updatedAt: docSnap.data().updatedAt?.toDate?.() || new Date()
    };
  } catch (error) {
    console.error('❌ Error fetching assessment:', error);
    throw error;
  }
};

export const updateAssessment = async (userId, assessmentId, updateData) => {
  try {
    const docRef = doc(db, 'users', userId, 'assessments', assessmentId);
    await updateDoc(docRef, {
      ...updateData,
      updatedAt: serverTimestamp()
    });

    console.log('✅ Assessment updated:', assessmentId);
    return assessmentId;
  } catch (error) {
    console.error('❌ Error updating assessment:', error);
    throw error;
  }
};

export const deleteAssessment = async (userId, assessmentId) => {
  try {
    const docRef = doc(db, 'users', userId, 'assessments', assessmentId);
    await deleteDoc(docRef);
    console.log('✅ Assessment deleted:', assessmentId);
  } catch (error) {
    console.error('❌ Error deleting assessment:', error);
    throw error;
  }
};

// ============ USER PROFILE OPERATIONS ============

export const getUserProfile = async (userId) => {
  try {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    
    if (!userSnap.exists()) {
      // Create default profile if doesn't exist
      const defaultProfile = {
        email: auth.currentUser?.email,
        displayName: auth.currentUser?.displayName || 'Student',
        createdAt: serverTimestamp(),
        languagePreference: 'en',
        learningStyle: null,
        profileComplete: false
      };
      await setDoc(userRef, defaultProfile);
      return { id: userId, ...defaultProfile };
    }

    return {
      id: userSnap.id,
      ...userSnap.data(),
      createdAt: userSnap.data().createdAt?.toDate?.()
    };
  } catch (error) {
    console.error('❌ Error fetching user profile:', error);
    throw error;
  }
};

export const updateUserProfile = async (userId, profileData) => {
  try {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...profileData,
      updatedAt: serverTimestamp()
    });
    console.log('✅ User profile updated');
    return userId;
  } catch (error) {
    console.error('❌ Error updating user profile:', error);
    throw error;
  }
};

export const saveUserProfile = updateUserProfile; // Alias for compatibility

// ============ QUESTION BANK OPERATIONS ============

export const getQuestionBank = async (subject, topic, difficulty) => {
  try {
    const questionsRef = collection(db, 'questionBank', subject, topic);
    let q;
    
    if (difficulty) {
      q = query(questionsRef, where('difficulty', '==', difficulty));
    } else {
      q = query(questionsRef);
    }

    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('❌ Error fetching questions:', error);
    return [];
  }
};

export const saveQuestion = async (subject, topic, difficulty, questionData) => {
  try {
    const questionsRef = collection(db, 'questionBank', subject, topic);
    const newQuestionRef = doc(questionsRef);
    
    await setDoc(newQuestionRef, {
      ...questionData,
      difficulty,
      createdAt: serverTimestamp()
    });

    console.log('✅ Question saved');
    return newQuestionRef.id;
  } catch (error) {
    console.error('❌ Error saving question:', error);
    throw error;
  }
};

// ============ RESOURCE OPERATIONS ============

export const getResources = async (subject, topic) => {
  try {
    const resourcesRef = collection(db, 'resources');
    const q = query(
      resourcesRef,
      where('subject', '==', subject),
      where('topic', '==', topic),
      orderBy('relevance', 'desc')
    );
    
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('❌ Error fetching resources:', error);
    return [];
  }
};

export const saveResource = async (resourceData) => {
  try {
    const resourcesRef = collection(db, 'resources');
    const newResourceRef = doc(resourcesRef);
    
    await setDoc(newResourceRef, {
      ...resourceData,
      createdAt: serverTimestamp(),
      ratings: [],
      avgRating: 0
    });

    console.log('✅ Resource saved');
    return newResourceRef.id;
  } catch (error) {
    console.error('❌ Error saving resource:', error);
    throw error;
  }
};

// ============ ACHIEVEMENT OPERATIONS ============

export const saveAchievement = async (userId, achievementData) => {
  try {
    const achievementsRef = collection(db, 'users', userId, 'achievements');
    const newAchievementRef = doc(achievementsRef);
    
    await setDoc(newAchievementRef, {
      ...achievementData,
      unlockedAt: serverTimestamp()
    });

    console.log('✅ Achievement unlocked');
    return newAchievementRef.id;
  } catch (error) {
    console.error('❌ Error saving achievement:', error);
    throw error;
  }
};

export const getAchievements = async (userId) => {
  try {
    const achievementsRef = collection(db, 'users', userId, 'achievements');
    const q = query(achievementsRef, orderBy('unlockedAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      unlockedAt: doc.data().unlockedAt?.toDate?.()
    }));
  } catch (error) {
    console.error('❌ Error fetching achievements:', error);
    return [];
  }
};

// ============ STUDY PLAN OPERATIONS ============

export const saveStudyPlan = async (userId, studyPlanData) => {
  try {
    const plansRef = collection(db, 'users', userId, 'studyPlans');
    const newPlanRef = doc(plansRef);
    
    await setDoc(newPlanRef, {
      ...studyPlanData,
      createdAt: serverTimestamp(),
      status: 'active'
    });

    console.log('✅ Study plan saved');
    return newPlanRef.id;
  } catch (error) {
    console.error('❌ Error saving study plan:', error);
    throw error;
  }
};

export const getStudyPlans = async (userId) => {
  try {
    const plansRef = collection(db, 'users', userId, 'studyPlans');
    const q = query(plansRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()
    }));
  } catch (error) {
    console.error('❌ Error fetching study plans:', error);
    return [];
  }
};

// ============ PREDICTION OPERATIONS ============

export const savePrediction = async (userId, predictionData) => {
  try {
    const predictionsRef = collection(db, 'users', userId, 'predictions');
    const newPredictionRef = doc(predictionsRef);
    
    await setDoc(newPredictionRef, {
      ...predictionData,
      createdAt: serverTimestamp()
    });

    console.log('✅ Prediction saved');
    return newPredictionRef.id;
  } catch (error) {
    console.error('❌ Error saving prediction:', error);
    throw error;
  }
};

export const getPredictions = async (userId) => {
  try {
    const predictionsRef = collection(db, 'users', userId, 'predictions');
    const q = query(predictionsRef, orderBy('createdAt', 'desc'), limit(10));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()
    }));
  } catch (error) {
    console.error('❌ Error fetching predictions:', error);
    return [];
  }
};

// ============ STUDY GROUP OPERATIONS ============

export const createStudyGroup = async (groupData) => {
  try {
    const groupsRef = collection(db, 'studyGroups');
    const newGroupRef = doc(groupsRef);
    
    await setDoc(newGroupRef, {
      ...groupData,
      createdAt: serverTimestamp(),
      members: arrayUnion(auth.currentUser?.uid),
      memberCount: 1
    });

    console.log('✅ Study group created');
    return newGroupRef.id;
  } catch (error) {
    console.error('❌ Error creating study group:', error);
    throw error;
  }
};

export const getStudyGroups = async (userId, weakAreas = []) => {
  try {
    const groupsRef = collection(db, 'studyGroups');
    const q = query(groupsRef, where('topics', 'array-contains-any', weakAreas || ['all']));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()
    }));
  } catch (error) {
    console.error('❌ Error fetching study groups:', error);
    return [];
  }
};

export const joinStudyGroup = async (groupId, userId) => {
  try {
    const groupRef = doc(db, 'studyGroups', groupId);
    const groupSnap = await getDoc(groupRef);
    const currentCount = groupSnap.data()?.memberCount || 0;
    
    await updateDoc(groupRef, {
      members: arrayUnion(userId),
      memberCount: currentCount + 1
    });
    
    console.log('✅ Joined study group');
    return groupId;
  } catch (error) {
    console.error('❌ Error joining study group:', error);
    throw error;
  }
};

// ============ BATCH OPERATIONS ============

export const batchSaveAssessments = async (userId, assessments) => {
  try {
    const batch = writeBatch(db);
    const assessmentsRef = collection(db, 'users', userId, 'assessments');
    
    assessments.forEach(assessment => {
      const docRef = doc(assessmentsRef);
      batch.set(docRef, {
        ...assessment,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    });

    await batch.commit();
    console.log('✅ Batch assessments saved');
    return assessments.length;
  } catch (error) {
    console.error('❌ Error batch saving assessments:', error);
    throw error;
  }
};

// ============ TRANSACTION OPERATIONS ============

export const updateScoreAndPrediction = async (userId, assessmentId, newScore) => {
  try {
    await runTransaction(db, async (transaction) => {
      const assessmentRef = doc(db, 'users', userId, 'assessments', assessmentId);
      const assessmentSnap = await transaction.get(assessmentRef);
      
      if (!assessmentSnap.exists()) {
        throw new Error('Assessment not found');
      }

      transaction.update(assessmentRef, {
        score: newScore,
        updatedAt: serverTimestamp()
      });

      // Create new prediction based on updated score
      const predictionsRef = collection(db, 'users', userId, 'predictions');
      const newPredictionRef = doc(predictionsRef);
      transaction.set(newPredictionRef, {
        currentScore: newScore,
        predictedScore: newScore * 1.1,
        confidence: 0.75,
        createdAt: serverTimestamp()
      });
    });

    console.log('✅ Score and prediction updated via transaction');
  } catch (error) {
    console.error('❌ Error in transaction:', error);
    throw error;
  }
};

export default {
  saveAssessment,
  uploadAssessment,
  getAssessments,
  getAssessment,
  updateAssessment,
  deleteAssessment,
  getUserProfile,
  updateUserProfile,
  saveUserProfile,
  getQuestionBank,
  saveQuestion,
  getResources,
  saveResource,
  saveAchievement,
  getAchievements,
  saveStudyPlan,
  getStudyPlans,
  savePrediction,
  getPredictions,
  createStudyGroup,
  getStudyGroups,
  joinStudyGroup,
  batchSaveAssessments,
  updateScoreAndPrediction
};
