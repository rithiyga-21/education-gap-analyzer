import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Settings, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import App from '../App';

export const Dashboard = () => {
  const { userProfile, logout } = useAuth();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (err) {
      toast.error('Logout failed');
    }
  };

  return (
    <div>
      {/* User Header Bar */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          padding: '1rem 1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          position: 'relative'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: 0 }}>
            Welcome back, {userProfile?.name}! 👋
          </h1>
          <p style={{ fontSize: '0.875rem', opacity: 0.9, margin: '0.25rem 0 0' }}>
            Role: <strong>{userProfile?.role}</strong>
          </p>
        </div>

        {/* User Menu */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '1.25rem'
            }}
          >
            👤
          </button>

          {/* Dropdown Menu */}
          {showUserMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              style={{
                position: 'absolute',
                right: 0,
                top: '50px',
                background: 'white',
                borderRadius: '0.5rem',
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
                zIndex: 1000,
                minWidth: '200px',
                overflow: 'hidden'
              }}
            >
              <div style={{ padding: '0.75rem 0' }}>
                <button
                  onClick={() => { navigate('/profile'); setShowUserMenu(false); }}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#374151',
                    fontSize: '0.95rem',
                    transition: 'background 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => e.target.parentElement.style.background = '#f3f4f6'}
                  onMouseLeave={(e) => e.target.parentElement.style.background = 'none'}
                >
                  <User size={18} /> Profile
                </button>
                <button
                  onClick={() => { navigate('/settings'); setShowUserMenu(false); }}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#374151',
                    fontSize: '0.95rem',
                    transition: 'background 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => e.target.parentElement.style.background = '#f3f4f6'}
                  onMouseLeave={(e) => e.target.parentElement.style.background = 'none'}
                >
                  <Settings size={18} /> Settings
                </button>
                <div style={{ height: '1px', background: '#e5e7eb', margin: '0.5rem 0' }} />
                <button
                  onClick={handleLogout}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem',
                    border: 'none',
                    background: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    color: '#ef4444',
                    fontSize: '0.95rem',
                    transition: 'background 0.2s',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => e.target.parentElement.style.background = '#fef2f2'}
                  onMouseLeave={(e) => e.target.parentElement.style.background = 'none'}
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Main App Content */}
      <App userProfile={userProfile} />
    </div>
  );
};

export default Dashboard;
