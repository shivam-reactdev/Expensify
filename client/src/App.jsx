import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthModal from './components/auth/AuthModel';

function MainApp() {
  const [authModal, setAuthModal] = useState({ isOpen: false, mode: 'login' });
  const { user, logout } = useAuth();

  const handleOpenAuth = (mode = 'login') => setAuthModal({ isOpen: true, mode });
  const handleCloseAuth = () => setAuthModal({ isOpen: false, mode: 'login' });

  return (
    <div className="w-full min-h-screen bg-slate-950 text-slate-100">
      <LandingPage onOpenAuth={handleOpenAuth} user={user} onLogout={logout} />
      <AuthModal
        isOpen={authModal.isOpen}
        initialMode={authModal.mode}
        onClose={handleCloseAuth}
      />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}