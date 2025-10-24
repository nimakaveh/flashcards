import { useState } from 'react';
import HomePage from './pages/HomePage';
import './App.css';

type Page = 'home' | 'study' | 'quiz' | 'stats';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handleNavigate = (page: 'study' | 'quiz' | 'stats') => {
    setCurrentPage(page);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
  };

  return (
    <div className="app-container">
      {currentPage === 'home' && (
        <HomePage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'study' && (
        <div className="page-content">
          <h2>Study Mode</h2>
          <p>Category selection will be implemented in Phase 2</p>
          <button onClick={handleBackToHome}>← Back to Home</button>
        </div>
      )}
      
      {currentPage === 'quiz' && (
        <div className="page-content">
          <h2>Quiz Mode</h2>
          <p>Quiz selection will be implemented in Phase 4</p>
          <button onClick={handleBackToHome}>← Back to Home</button>
        </div>
      )}
      
      {currentPage === 'stats' && (
        <div className="page-content">
          <h2>Statistics</h2>
          <p>Statistics tracking will be implemented in Phase 5</p>
          <button onClick={handleBackToHome}>← Back to Home</button>
        </div>
      )}
    </div>
  );
}

export default App;
