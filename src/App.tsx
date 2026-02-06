import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import EnhancedPortfolioGenerator from './components/EnhancedPortfolioGenerator';

const App: React.FC = () => {
  const [showGenerator, setShowGenerator] = useState(false);

  if (!showGenerator) {
    return <LandingPage onGetStarted={() => setShowGenerator(true)} />;
  }

  return <EnhancedPortfolioGenerator />;
};

export default App;
