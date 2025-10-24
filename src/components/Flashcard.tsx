import React, { useState } from 'react';
import { Flashcard as FlashcardType } from '../data/flashcards';

interface FlashcardProps {
  card: FlashcardType;
  onAnswer: (isCorrect: boolean) => void;
}

const Flashcard: React.FC<FlashcardProps> = ({ card, onAnswer }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setShowButtons(true);
    }
  };

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect);
    // Reset for next card
    setIsFlipped(false);
    setShowButtons(false);
  };

  return (
    <div className="flashcard-container">
      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-content">
              <div className="card-side-label">Spanish</div>
              <div className="card-word">{card.spanish}</div>
              <div className="card-hint">
                {!isFlipped ? 'Click to reveal translation' : ''}
              </div>
            </div>
          </div>
          
          <div className="flashcard-back">
            <div className="card-content">
              <div className="card-side-label">English</div>
              <div className="card-word">{card.english}</div>
              <div className="card-hint">
                {isFlipped ? 'How did you do?' : ''}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showButtons && (
        <div className="answer-buttons">
          <button 
            className="answer-button correct-button"
            onClick={() => handleAnswer(true)}
          >
            ✅ I got it right!
          </button>
          <button 
            className="answer-button incorrect-button"
            onClick={() => handleAnswer(false)}
          >
            ❌ I got it wrong
          </button>
        </div>
      )}
    </div>
  );
};

export default Flashcard;
