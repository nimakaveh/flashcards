import React from 'react';
import { categories } from '../data/flashcards';

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz';
  onCategorySelect: (category: string) => void;
  onBack: () => void;
}

const CategorySelectionPage: React.FC<CategorySelectionPageProps> = ({ 
  mode, 
  onCategorySelect, 
  onBack 
}) => {
  const categoryDisplayNames = {
    animals: '🐾 Animals',
    food: '🍎 Food', 
    verbs: '🏃 Verbs'
  };

  return (
    <div className="category-selection-page">
      <div className="category-header">
        <button className="back-button" onClick={onBack}>
          ← Back to Home
        </button>
        <h2 className="page-title">
          {mode === 'study' ? '📚 Study Mode' : '🧠 Quiz Mode'}
        </h2>
        <p className="page-subtitle">Choose a category to {mode}:</p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <button
            key={category}
            className="category-button"
            onClick={() => onCategorySelect(category)}
          >
            <div className="category-icon">
              {categoryDisplayNames[category as keyof typeof categoryDisplayNames]}
            </div>
            <div className="category-name">
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelectionPage;
