# 🇪🇸 Spanish Flashcards

A modern, interactive web application for learning Spanish vocabulary through flashcards and quizzes. Built with **Vite**, **React**, and **TypeScript**.

## 🚀 Features

- **Study Mode**: Interactive flashcards with flip animations
- **Quiz Mode**: Multiple choice and fill-in-the-blank quizzes
- **Statistics**: Track your learning progress
- **Categories**: Animals, Food, and Verbs vocabulary
- **Responsive Design**: Beautiful UI that works on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS3 with modern animations
- **State Management**: React Hooks
- **Data**: Static TypeScript files (no backend required)

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd spanish-flashcards
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 🏗️ Build

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## 📁 Project Structure

```
src/
├── components/     # Reusable React components
├── data/          # Static flashcard data
├── pages/         # Page components
├── assets/        # Static assets
├── App.tsx        # Main application component
├── main.tsx       # Application entry point
└── index.css      # Global styles
```

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎯 Development Phases

### ✅ Phase 1: Project Setup and Static Pages
- [x] Vite + React + TypeScript setup
- [x] File structure organization
- [x] Static flashcard data
- [x] Home page with navigation

### 🟡 Phase 2: Flashcard Study Mode (In Progress)
- [ ] Category selection page
- [ ] Interactive flashcard component
- [ ] Right/Wrong tracking
- [ ] Card navigation

### 🟡 Phase 3: Redo Mode
- [ ] Wrong cards review
- [ ] Reset functionality

### 🟡 Phase 4: Quiz Mode
- [ ] Multiple choice quizzes
- [ ] Fill-in-the-blank quizzes

### 🟡 Phase 5: Statistics
- [ ] Progress tracking
- [ ] Local storage persistence

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Spanish vocabulary data curated for educational purposes
- Built with modern web technologies for optimal learning experience
