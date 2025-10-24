import { useState } from 'react';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import Flashcard from './components/Flashcard';
import { flashcards } from './data/flashcards';
import './App.css';

type Page = 'home' | 'category-selection' | 'flashcard-study' | 'quiz' | 'stats';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMode, setSelectedMode] = useState<'study' | 'quiz'>('study');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [wrongCards, setWrongCards] = useState<number[]>([]);

  const handleNavigate = (page: 'study' | 'quiz' | 'stats') => {
    if (page === 'study' || page === 'quiz') {
      setSelectedMode(page);
      setCurrentPage('category-selection');
    } else {
      setCurrentPage(page);
    }
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedCategory('');
    setCurrentCardIndex(0);
    setWrongCards([]);
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    if (selectedMode === 'study') {
      setCurrentPage('flashcard-study');
    } else {
      // Quiz mode will be implemented in Phase 4
      setCurrentPage('quiz');
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect) {
      setWrongCards(prev => [...prev, currentCardIndex]);
    }
    
    const categoryCards = flashcards.filter(card => card.category === selectedCategory);
    if (currentCardIndex < categoryCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      // Study session complete
      alert(`Study session complete! You got ${categoryCards.length - wrongCards.length - (isCorrect ? 0 : 1)} out of ${categoryCards.length} correct.`);
      handleBackToHome();
    }
  };

  const getCurrentCard = () => {
    const categoryCards = flashcards.filter(card => card.category === selectedCategory);
    return categoryCards[currentCardIndex];
  };

  return (
    <div className="app-container">
      {currentPage === 'home' && (
        <HomePage onNavigate={handleNavigate} />
      )}
      
      {currentPage === 'category-selection' && (
        <CategorySelectionPage 
          mode={selectedMode}
          onCategorySelect={handleCategorySelect}
          onBack={handleBackToHome}
        />
      )}

      {currentPage === 'flashcard-study' && getCurrentCard() && (
        <Flashcard 
          card={getCurrentCard()}
          onAnswer={handleAnswer}
        />
      )}
      
      {currentPage === 'quiz' && (
        <div className="page-content">
          <h2>Quiz Mode</h2>
          <p>Quiz functionality will be implemented in Phase 4</p>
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
