import React, { useState, useEffect } from 'react';
import { Home, BarChart3, BookOpen, Zap, Calendar, Menu, X, Trophy, TrendingUp, Zap as ZapIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';
import { ScoreUpload } from './components/ScoreUpload';
import { GapAnalysisVisualization } from './components/GapAnalysisVisualization';
import { GamificationSystem } from './components/GamificationSystem';
import { PredictionsFix } from './components/PredictionsFix';
import { PracticeFix } from './components/PracticeFix';
import { ScheduleFix } from './components/ScheduleFix';
import { AdvancedVisualizations } from './components/AdvancedVisualizations';
import { GamificationDashboard } from './components/GamificationDashboard';
import { calculateGapAnalysis } from './utils/gapAnalysis';
import { useTranslation } from 'react-i18next';
import i18n from './i18n/config';
import { sampleAssessments } from './data/sampleAssessments';

const buttonStyle = {
  padding: '0.75rem 1rem',
  borderRadius: '0.5rem',
  fontWeight: '600',
  border: 'none',
  cursor: 'pointer',
  transition: 'all 0.2s',
  fontSize: '1rem'
};

const navButtonStyle = (isActive) => ({
  ...buttonStyle,
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  backgroundColor: isActive ? '#3B82F6' : 'white',
  color: isActive ? 'white' : '#374151',
  padding: '0.5rem 1rem'
});

const primaryButtonStyle = {
  ...buttonStyle,
  backgroundColor: '#3B82F6',
  color: 'white',
  padding: '0.75rem 1.5rem'
};

export const App = ({ userProfile = {} }) => {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [assessments, setAssessments] = useState([]);
  const [gapAnalysis, setGapAnalysis] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Check if assessments already exist in localStorage
    const savedAssessments = localStorage.getItem('assessments');
    
    if (savedAssessments) {
      try {
        const data = JSON.parse(savedAssessments);
        setAssessments(data);
        const gap = calculateGapAnalysis(data);
        setGapAnalysis(gap);
        console.log('Loaded saved assessments:', data.length);
      } catch (e) {
        console.error('Error loading assessments:', e);
        // If error, load sample data instead
        loadSampleData();
      }
    } else {
      // No saved data, load sample data for demo
      loadSampleData();
    }
  }, []);

  const loadSampleData = () => {
    console.log('Loading sample data for demo...');
    try {
      setAssessments(sampleAssessments);
      localStorage.setItem('assessments', JSON.stringify(sampleAssessments));
      const gap = calculateGapAnalysis(sampleAssessments);
      setGapAnalysis(gap);
      console.log('Sample data loaded successfully:', sampleAssessments.length, 'assessments');
    } catch (e) {
      console.error('Error loading sample data:', e);
    }
  };

  const handleScoresSubmit = (newAssessments) => {
    console.log('Scores submitted:', newAssessments);
    setIsLoading(true);
    try {
      const combined = [...assessments, ...newAssessments.map(a => ({
        ...a,
        createdAt: new Date().toISOString()
      }))];
      
      setAssessments(combined);
      localStorage.setItem('assessments', JSON.stringify(combined));
      
      const gap = calculateGapAnalysis(combined);
      setGapAnalysis(gap);
      
      alert('Scores uploaded successfully!');
    } catch (error) {
      console.error('Error uploading scores:', error);
      alert('Error uploading scores: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const navItems = [
    { id: 'dashboard', label: t('nav.dashboard'), icon: Home },
    { id: 'upload', label: t('nav.upload'), icon: BarChart3 },
    { id: 'analysis', label: t('nav.analysis'), icon: BarChart3 },
    { id: 'practice', label: t('nav.practice'), icon: BookOpen },
    { id: 'schedule', label: t('nav.schedule'), icon: Calendar },
    { id: 'predictions', label: 'ML Predictions', icon: Zap },
    { id: 'gamification', label: 'Achievements', icon: Trophy },
    { id: 'visualizations', label: 'Insights', icon: TrendingUp }
  ];

  const changeLanguage = (lang) => {
    console.log('Language changed to:', lang);
    i18n.changeLanguage(lang);
  };

  const handleNavClick = (pageId) => {
    console.log('Navigation clicked:', pageId);
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f0f9ff, #e0e7ff)' }}>
      {/* Navigation Bar */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'white', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '4rem' }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2563EB' }}>{t('app.title')}</h1>
            
            {/* Desktop Navigation */}
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    style={navButtonStyle(isActive)}
                    onMouseEnter={(e) => {
                      if (!isActive) e.currentTarget.style.backgroundColor = '#f3f4f6';
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) e.currentTarget.style.backgroundColor = 'white';
                    }}
                  >
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Language & Mobile Menu */}
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <select
                onChange={(e) => changeLanguage(e.target.value)}
                defaultValue="en"
                style={{
                  padding: '0.5rem 0.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  fontFamily: 'inherit'
                }}
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
                <option value="ta">தமிழ்</option>
                <option value="te">తెలుగు</option>
              </select>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  display: 'none',
                  padding: '0.5rem',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '0.5rem'
                }}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ paddingBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
            >
              {navItems.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                    }}
                    style={{
                      width: '100%',
                      textAlign: 'left',
                      padding: '0.5rem 1rem',
                      borderRadius: '0.5rem',
                      fontWeight: '500',
                      transition: 'all 0.2s',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      backgroundColor: currentPage === item.id ? '#3B82F6' : 'white',
                      color: currentPage === item.id ? 'white' : '#374151'
                    }}
                  >
                    <Icon size={16} />
                    {item.label}
                  </button>
                );
              })}
            </motion.div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ maxWidth: '80rem', margin: '0 auto' }}>
        <motion.div
          key={currentPage}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {currentPage === 'dashboard' && (
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1rem' }}>
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}>
                  <p style={{ color: '#4B5563', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Total Assessments</p>
                  <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#2563EB' }}>{assessments.length}</p>
                </div>
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}>
                  <p style={{ color: '#4B5563', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Subjects Tracked</p>
                  <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#16A34A' }}>{Object.keys(gapAnalysis).length}</p>
                </div>
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem' }}>
                  <p style={{ color: '#4B5563', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Overall Average</p>
                  <p style={{ fontSize: '2.25rem', fontWeight: 'bold', color: '#A855F7' }}>
                    {assessments.length > 0 
                      ? Math.round(
                          Object.entries(gapAnalysis).reduce((sum, [_, data]) => sum + data.avgScore, 0) / 
                          Object.keys(gapAnalysis).length
                        )
                      : 0
                    }%
                  </p>
                </div>
              </div>

              {/* Gamification Dashboard */}
              <div style={{ marginTop: '2rem' }}>
                <GamificationDashboard assessments={assessments} userProfile={userProfile} />
              </div>

              <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '1.5rem', marginTop: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>Welcome to Education Gap Analyzer</h2>
                <p style={{ color: '#374151', marginBottom: '1rem' }}>
                  This intelligent platform helps you identify learning gaps and provides personalized recommendations 
                  to improve your academic performance.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
                  <div style={{ borderLeft: '4px solid #3B82F6', paddingLeft: '1rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>📊 Gap Analysis</h3>
                    <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>Visualize weak and strong areas across subjects</p>
                  </div>
                  <div style={{ borderLeft: '4px solid #16A34A', paddingLeft: '1rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>📚 Practice Questions</h3>
                    <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>Adaptive question bank targeting weak areas</p>
                  </div>
                  <div style={{ borderLeft: '4px solid #A855F7', paddingLeft: '1rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>📅 Study Schedule</h3>
                    <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>Smart schedule based on weak topics and exam date</p>
                  </div>
                  <div style={{ borderLeft: '4px solid #F97316', paddingLeft: '1rem' }}>
                    <h3 style={{ fontWeight: '600', marginBottom: '0.5rem' }}>🎯 Predictions</h3>
                    <p style={{ fontSize: '0.875rem', color: '#4B5563' }}>Predict exam performance with confidence intervals</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleNavClick('analysis')}
                    style={{...primaryButtonStyle, backgroundColor: '#16A34A'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#15803D'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#16A34A'}
                  >
                    📊 View Gap Analysis
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavClick('predictions')}
                    style={{...primaryButtonStyle, backgroundColor: '#A855F7'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#9333EA'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#A855F7'}
                  >
                    🎯 See Predictions
                  </button>
                  <button
                    type="button"
                    onClick={loadSampleData}
                    style={{...primaryButtonStyle, backgroundColor: '#6366F1'}}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#4F46E5'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#6366F1'}
                  >
                    ⟲ Load Demo Data
                  </button>
                </div>
              </div>
            </div>
          )}

          {currentPage === 'upload' && (
            <div style={{ padding: '1.5rem' }}>
              <ScoreUpload onScoresSubmit={handleScoresSubmit} isLoading={isLoading} />
            </div>
          )}

          {currentPage === 'analysis' && (
            <div style={{ padding: '1.5rem' }}>
              {assessments.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '3rem', textAlign: 'center' }}>
                  <p style={{ color: '#4B5563', marginBottom: '1rem' }}>Upload your scores to see gap analysis.</p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('upload')}
                    style={primaryButtonStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                  >
                    Upload Scores
                  </button>
                </div>
              ) : (
                <GapAnalysisVisualization assessments={assessments} />
              )}
            </div>
          )}

          {currentPage === 'practice' && (
            <div style={{ padding: '1.5rem' }}>
              {Object.keys(gapAnalysis).length === 0 ? (
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '3rem', textAlign: 'center' }}>
                  <p style={{ color: '#4B5563', marginBottom: '1rem' }}>Upload your scores to get practice recommendations.</p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('upload')}
                    style={primaryButtonStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                  >
                    Upload Scores
                  </button>
                </div>
              ) : (
                <PracticeFix gapAnalysis={gapAnalysis} />
              )}
            </div>
          )}

          {currentPage === 'schedule' && (
            <div style={{ padding: '1.5rem' }}>
              {Object.keys(gapAnalysis).length === 0 ? (
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '3rem', textAlign: 'center' }}>
                  <p style={{ color: '#4B5563', marginBottom: '1rem' }}>Upload your scores to generate a study schedule.</p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('upload')}
                    style={primaryButtonStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                  >
                    Upload Scores
                  </button>
                </div>
              ) : (
                <ScheduleFix gapAnalysis={gapAnalysis} />
              )}
            </div>
          )}

          {currentPage === 'predictions' && (
            <div style={{ padding: '1.5rem' }}>
              {assessments.length < 1 ? (
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '3rem', textAlign: 'center' }}>
                  <p style={{ color: '#4B5563', marginBottom: '1rem' }}>Upload assessments to see predictions.</p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('upload')}
                    style={primaryButtonStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                  >
                    Upload Scores
                  </button>
                </div>
              ) : (
                <PredictionsFix assessments={assessments} />
              )}
            </div>
          )}

          {currentPage === 'gamification' && (
            <div style={{ padding: '1.5rem' }}>
              <GamificationSystem assessments={assessments} />
            </div>
          )}

          {currentPage === 'visualizations' && (
            <div style={{ padding: '1.5rem' }}>
              {assessments.length === 0 ? (
                <div style={{ background: 'white', borderRadius: '0.5rem', boxShadow: '0 10px 15px rgba(0,0,0,0.1)', padding: '3rem', textAlign: 'center' }}>
                  <p style={{ color: '#4B5563', marginBottom: '1rem' }}>Upload assessments to see advanced visualizations.</p>
                  <button
                    type="button"
                    onClick={() => handleNavClick('upload')}
                    style={primaryButtonStyle}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563EB'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3B82F6'}
                  >
                    Upload Scores
                  </button>
                </div>
              ) : (
                <AdvancedVisualizations assessments={assessments} gapAnalysis={gapAnalysis} />
              )}
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default App;
