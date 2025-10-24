export interface Flashcard {
  category: string;
  spanish: string;
  english: string;
  quiz: {
    type: "multiple-choice";
    options: string[];
  };
}

export const flashcards: Flashcard[] = [
  // Animals category
  {
    category: "animals",
    spanish: "el gato",
    english: "the cat",
    quiz: {
      type: "multiple-choice",
      options: ["the dog", "the house", "the cat", "the bird"]
    }
  },
  {
    category: "animals",
    spanish: "el perro",
    english: "the dog",
    quiz: {
      type: "multiple-choice",
      options: ["the cat", "the dog", "the fish", "the horse"]
    }
  },
  {
    category: "animals",
    spanish: "el pájaro",
    english: "the bird",
    quiz: {
      type: "multiple-choice",
      options: ["the bird", "the fish", "the mouse", "the cow"]
    }
  },
  {
    category: "animals",
    spanish: "el pez",
    english: "the fish",
    quiz: {
      type: "multiple-choice",
      options: ["the bird", "the fish", "the cat", "the dog"]
    }
  },

  // Food category
  {
    category: "food",
    spanish: "la manzana",
    english: "the apple",
    quiz: {
      type: "multiple-choice",
      options: ["the orange", "the apple", "the banana", "the grape"]
    }
  },
  {
    category: "food",
    spanish: "el pan",
    english: "the bread",
    quiz: {
      type: "multiple-choice",
      options: ["the bread", "the rice", "the pasta", "the cheese"]
    }
  },
  {
    category: "food",
    spanish: "la leche",
    english: "the milk",
    quiz: {
      type: "multiple-choice",
      options: ["the water", "the milk", "the juice", "the coffee"]
    }
  },
  {
    category: "food",
    spanish: "el agua",
    english: "the water",
    quiz: {
      type: "multiple-choice",
      options: ["the milk", "the water", "the juice", "the tea"]
    }
  },

  // Verbs category
  {
    category: "verbs",
    spanish: "comer",
    english: "to eat",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to drink", "to sleep", "to run"]
    }
  },
  {
    category: "verbs",
    spanish: "beber",
    english: "to drink",
    quiz: {
      type: "multiple-choice",
      options: ["to eat", "to drink", "to walk", "to talk"]
    }
  },
  {
    category: "verbs",
    spanish: "dormir",
    english: "to sleep",
    quiz: {
      type: "multiple-choice",
      options: ["to wake up", "to sleep", "to eat", "to work"]
    }
  },
  {
    category: "verbs",
    spanish: "caminar",
    english: "to walk",
    quiz: {
      type: "multiple-choice",
      options: ["to run", "to walk", "to jump", "to sit"]
    }
  }
];

export const categories = ["animals", "food", "verbs"] as const;
export type Category = typeof categories[number];
