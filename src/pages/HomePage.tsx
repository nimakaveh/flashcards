import React from 'react';

interface HomePageProps {
  onNavigate: (page: 'study' | 'quiz' | 'stats') => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="home-page">
      <h1 className="home-title">🇪🇸 Spanish Flashcards</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '3rem', opacity: 0.9 }}>
        Learn Spanish vocabulary with interactive flashcards and quizzes
      </p>
      
      <div className="navigation-buttons">
        <button 
          className="nav-button"
          onClick={() => onNavigate('study')}
        >
          📚 Study Mode
        </button>
        
        <button 
          className="nav-button"
          onClick={() => onNavigate('quiz')}
        >
          🧠 Quiz Mode
        </button>
        
        <button 
          className="nav-button"
          onClick={() => onNavigate('stats')}
        >
          📊 Statistics
        </button>
      </div>
    </div>
  );
};

export default HomePage;
