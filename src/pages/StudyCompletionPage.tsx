import React from 'react';

interface StudyCompletionPageProps {
  totalCards: number;
  correctAnswers: number;
  wrongCards: number[];
  onRedoWrongCards: () => void;
  onBackToHome: () => void;
}

const StudyCompletionPage: React.FC<StudyCompletionPageProps> = ({
  totalCards,
  correctAnswers,
  wrongCards,
  onRedoWrongCards,
  onBackToHome
}) => {
  const accuracy = totalCards > 0 ? Math.round((correctAnswers / totalCards) * 100) : 0;
  const hasWrongCards = wrongCards.length > 0;

  return (
    <div className="study-completion-page">
      <div className="completion-content">
        <div className="completion-icon">🎉</div>
        <h2 className="completion-title">Study Session Complete!</h2>
        
        <div className="score-summary">
          <div className="score-item">
            <span className="score-label">Total Cards:</span>
            <span className="score-value">{totalCards}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Correct:</span>
            <span className="score-value correct">{correctAnswers}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Wrong:</span>
            <span className="score-value incorrect">{wrongCards.length}</span>
          </div>
          <div className="score-item">
            <span className="score-label">Accuracy:</span>
            <span className="score-value accuracy">{accuracy}%</span>
          </div>
        </div>

        <div className="completion-actions">
          {hasWrongCards && (
            <button 
              className="action-button redo-button"
              onClick={onRedoWrongCards}
            >
              🔄 Redo Wrong Cards ({wrongCards.length})
            </button>
          )}
          
          <button 
            className="action-button home-button"
            onClick={onBackToHome}
          >
            🏠 Back to Home
          </button>
        </div>

        {hasWrongCards && (
          <div className="redo-hint">
            <p>💡 You can review the cards you got wrong to improve your learning!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudyCompletionPage;
