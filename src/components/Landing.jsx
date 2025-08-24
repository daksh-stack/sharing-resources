import React from 'react';
import Header from './Header';
import AdSlider from './AdSlider';
import HeroSection from './HeroSection';
import UpcomingSales from './UpcomingSales';
import FeaturesSection from './FeaturesSection';
import ActionButtons from './ActionButtons';
import GetStartedButton from './GetStartedButton';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="pt-20">
        <AdSlider />
        <HeroSection />
        <UpcomingSales />
        <FeaturesSection />
        <ActionButtons />
        <GetStartedButton />
      </main>
    </div>
  );
};

export default Landing;
