import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { LoginModal } from './components/LoginModal';
import { SignupModal } from './components/SignupModal';
import { Dashboard } from './components/Dashboard';
import { Toast, useToast } from './components/Toast';
import { DEMO_EMPLOYEES } from './utils';

export default function App() {
  const [screen, setScreen] = useState('landing'); // landing | login | signup | dashboard
  const [user, setUser] = useState(null);
  const [employees, setEmployees] = useState(DEMO_EMPLOYEES);
  const { toasts, addToast, removeToast } = useToast();

  const handleLogin = (userData) => {
    setUser(userData);
    setScreen('dashboard');
    addToast(`Welcome back, ${userData.name.split(' ')[0]}! 👋`, 'success');
  };

  const handleSignup = (userData) => {
    setUser(userData);
    setScreen('dashboard');
    addToast(`Account created! Welcome, ${userData.name.split(' ')[0]}! 🎉`, 'success');
  };

  const handleLogout = () => {
    setUser(null);
    setScreen('landing');
    addToast('Signed out successfully', 'info');
  };

  return (
    <>
      {screen === 'landing' && (
        <LandingPage
          onLogin={() => setScreen('login')}
          onSignup={() => setScreen('signup')}
        />
      )}

      {screen === 'login' && (
        <LoginModal
          onLogin={handleLogin}
          onClose={() => setScreen('landing')}
          onSwitchSignup={() => setScreen('signup')}
        />
      )}

      {screen === 'signup' && (
        <SignupModal
          onSignup={handleSignup}
          onClose={() => setScreen('landing')}
          onSwitchLogin={() => setScreen('login')}
        />
      )}

      {screen === 'dashboard' && (
        <Dashboard
          user={user}
          employees={employees}
          setEmployees={setEmployees}
          onLogout={handleLogout}
          addToast={addToast}
        />
      )}

      <Toast toasts={toasts} removeToast={removeToast} />
    </>
  );
}
