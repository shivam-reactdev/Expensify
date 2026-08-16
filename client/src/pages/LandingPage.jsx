import React from 'react';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import LiveDemoSection from '../components/landing/LiveDemoSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorks from '../components/landing/HowItWorks';
import CTASection from '../components/landing/CTASection';
import Footer from '../components/landing/Footer';

export default function LandingPage({ onOpenAuth, user, onLogout }) {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      <Navbar onOpenAuth={onOpenAuth} user={user} onLogout={onLogout} />
      <main>
        <HeroSection onOpenAuth={onOpenAuth} user={user} />
        <LiveDemoSection />
        <FeaturesSection />
        <HowItWorks />
        <CTASection onOpenAuth={onOpenAuth} user={user} />
      </main>
      <Footer />
    </div>
  );
}