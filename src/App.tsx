import { useState } from 'react';
import HomePage from './pages/HomePage';
import CategorySelectionPage from './pages/CategorySelectionPage';
import StudyCompletionPage from './pages/StudyCompletionPage';
import Flashcard from './components/Flashcard';
import { flashcards } from './data/flashcards';
import './App.css';

type Page = 'home' | 'category-selection' | 'flashcard-study' | 'study-completion' | 'redo-mode' | 'quiz' | 'stats';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedMode, setSelectedMode] = useState<'study' | 'quiz'>('study');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [wrongCards, setWrongCards] = useState<number[]>([]);
  const [isRedoMode, setIsRedoMode] = useState(false);
  const [redoWrongCards, setRedoWrongCards] = useState<number[]>([]);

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
    setIsRedoMode(false);
    setRedoWrongCards([]);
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
      if (isRedoMode) {
        setRedoWrongCards(prev => [...prev, currentCardIndex]);
      } else {
        setWrongCards(prev => [...prev, currentCardIndex]);
      }
    }
    
    const categoryCards = getCategoryCards();
    if (currentCardIndex < categoryCards.length - 1) {
      setCurrentCardIndex(prev => prev + 1);
    } else {
      // Study session complete
      if (isRedoMode) {
        // Redo session complete
        const finalWrongCards = isCorrect ? redoWrongCards : [...redoWrongCards, currentCardIndex];
        if (finalWrongCards.length === 0) {
          alert('🎉 Excellent! You got all the previously wrong cards correct!');
        } else {
          alert(`Redo session complete! You still have ${finalWrongCards.length} cards to review.`);
        }
        handleBackToHome();
      } else {
        // Regular study session complete - show completion page
        setCurrentPage('study-completion');
      }
    }
  };

  const getCategoryCards = () => {
    return flashcards.filter(card => card.category === selectedCategory);
  };

  const getCurrentCard = () => {
    const categoryCards = getCategoryCards();
    if (isRedoMode) {
      // In redo mode, only show cards that were wrong
      const wrongCardIndices = wrongCards;
      const wrongCardsData = wrongCardIndices.map(index => categoryCards[index]).filter(Boolean);
      return wrongCardsData[currentCardIndex];
    }
    return categoryCards[currentCardIndex];
  };

  const handleRedoWrongCards = () => {
    setIsRedoMode(true);
    setRedoWrongCards([]);
    setCurrentCardIndex(0);
    setCurrentPage('redo-mode');
  };

  const handleResetWrongCards = () => {
    setWrongCards([]);
    setRedoWrongCards([]);
  };

  const getCorrectAnswers = () => {
    const categoryCards = getCategoryCards();
    return categoryCards.length - wrongCards.length;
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

      {currentPage === 'study-completion' && (
        <StudyCompletionPage
          totalCards={getCategoryCards().length}
          correctAnswers={getCorrectAnswers()}
          wrongCards={wrongCards}
          onRedoWrongCards={handleRedoWrongCards}
          onBackToHome={handleBackToHome}
        />
      )}

      {currentPage === 'redo-mode' && getCurrentCard() && (
        <div className="redo-mode-container">
          <div className="redo-mode-header">
            <h2>🔄 Redo Mode - Wrong Cards</h2>
            <p>Reviewing {wrongCards.length} cards you got wrong</p>
            <button 
              className="reset-button"
              onClick={handleResetWrongCards}
            >
              🗑️ Reset Wrong Cards List
            </button>
          </div>
          <Flashcard 
            card={getCurrentCard()}
            onAnswer={handleAnswer}
          />
        </div>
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
