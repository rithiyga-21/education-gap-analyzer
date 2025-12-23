import React, { createContext, useContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (authUser) => {
      try {
        if (authUser) {
          setUser(authUser);

          const docRef = doc(db, 'users', authUser.uid);
          const docSnap = await getDoc(docRef);

          if (docSnap.exists()) {
            setUserProfile(docSnap.data());
          } else {
            const basicProfile = {
              uid: authUser.uid,
              email: authUser.email,
              name: authUser.displayName || 'User',
              role: 'Student',
              createdDate: new Date().toISOString(),
              lastLogin: new Date().toISOString()
            };
            await setDoc(docRef, basicProfile);
            setUserProfile(basicProfile);
          }
        } else {
          setUser(null);
          setUserProfile(null);
        }
      } catch (err) {
        console.error('Auth error:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const signup = async (email, password, name, role) => {
    try {
      setError(null);
      const { user: newUser } = await createUserWithEmailAndPassword(auth, email, password);

      const userProfile = {
        uid: newUser.uid,
        email,
        name,
        role,
        createdDate: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        streak: 0,
        achievements: [],
        totalQuestionsAnswered: 0
      };

      await setDoc(doc(db, 'users', newUser.uid), userProfile);
      setUserProfile(userProfile);

      return newUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const login = async (email, password) => {
    try {
      setError(null);
      const { user: authUser } = await signInWithEmailAndPassword(auth, email, password);

      await setDoc(
        doc(db, 'users', authUser.uid),
        { lastLogin: new Date().toISOString() },
        { merge: true }
      );

      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      setError(null);
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const resetPassword = async (email) => {
    try {
      setError(null);
      await sendPasswordResetEmail(auth, email);
      return true;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateUserProfile = async (updates) => {
    if (!user) throw new Error('No user logged in');

    try {
      await setDoc(
        doc(db, 'users', user.uid),
        updates,
        { merge: true }
      );
      setUserProfile(prev => ({ ...prev, ...updates }));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    error,
    signup,
    login,
    logout,
    resetPassword,
    updateUserProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
