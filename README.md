# OOP Learning App

An interactive, beginner-friendly React web application that teaches Object-Oriented Programming (OOP) concepts from **"The Object-Oriented Thought Process"** (3rd Edition) by Matt Weisfeld.

The course is broken into eight visually distinct modules covering all 15 chapters of the book, each featuring animated explorations, real-world analogies, interactive demos, and quizzes with score tracking.

## Course Modules

| Module | Chapters | Topic | Theme |
|--------|----------|-------|-------|
| 1 | Ch 1–2 | Introduction to OOP & How to Think in Objects | Indigo |
| 2 | Ch 3–4 | More OO Concepts & Anatomy of a Class | Sky |
| 3 | Ch 5–6 | Class Design Guidelines & Designing with Objects | Emerald |
| 4 | Ch 7–8 | Mastering Inheritance/Composition & Frameworks and Reuse | Rose |
| 5 | Ch 9–10 | Building Objects & Creating Object Models with UML | Cyan |
| 6 | Ch 11–12 | Portable Data (XML) & Persistent Objects | Violet |
| 7 | Ch 13–14 | Objects and the Internet & Client/Server Applications | Teal/Orange |
| 8 | Ch 15 | Design Patterns (Capstone Finale) | Rose/Amber |

Each module includes a sidebar navigation, fixed progress bar, slide-in animations, multiple interactive demos, two quizzes with score tracking, and a celebration summary with confetti.

## Tech Stack

- **React 18** — UI library
- **Vite** (or Create React App) — dev server and build tool
- **Tailwind CSS** — utility-first styling (no compiler required, pre-defined classes only)
- **lucide-react** — icon library
- **JavaScript (JSX)** — single-file components, no TypeScript

## Project Structure

```
oop-learning-app/
├── node_modules/             (auto-generated)
├── public/
│   └── index.html            (CRA) — or see root index.html for Vite
├── src/
│   ├── OOPHome.jsx           # Landing page + router for all modules
│   ├── OOPLearning.jsx       # Ch 1–2
│   ├── OOPLearningCh34.jsx   # Ch 3–4
│   ├── OOPLearningCh56.jsx   # Ch 5–6
│   ├── OOPLearningCh78.jsx   # Ch 7–8
│   ├── OOPLearningCh910.jsx  # Ch 9–10
│   ├── OOPLearningCh1112.jsx # Ch 11–12
│   ├── OOPLearningCh1314.jsx # Ch 13–14
│   ├── OOPLearningCh15.jsx   # Ch 15 (Capstone Finale)
│   ├── App.jsx               # Root component (renders <OOPHome />)
│   ├── main.jsx              # React entry point (Vite)
│   └── index.css             # Tailwind directives
├── index.html                # HTML shell (Vite)
├── package.json              # Dependencies and scripts
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
└── vite.config.js            # Vite configuration
```

## Mandatory Files

The application will not run without these files:

1. **`package.json`** — declares dependencies (`react`, `react-dom`, `lucide-react`, `tailwindcss`) and scripts
2. **`index.html`** — HTML shell containing the `<div id="root"></div>` mount point
3. **`src/main.jsx`** — React entry point that mounts `<App />`
4. **`src/App.jsx`** — top-level component (renders `<OOPHome />`)
5. **`src/OOPHome.jsx`** — landing page and router for all modules
6. **All eight chapter modules** — `OOPLearning.jsx`, `OOPLearningCh34.jsx`, `OOPLearningCh56.jsx`, `OOPLearningCh78.jsx`, `OOPLearningCh910.jsx`, `OOPLearningCh1112.jsx`, `OOPLearningCh1314.jsx`, `OOPLearningCh15.jsx`
7. **Tailwind setup** — `tailwind.config.js`, `postcss.config.js`, and `src/index.css` with Tailwind directives

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173` for Vite or `http://localhost:3000` for CRA).

### Build for production

```bash
npm run build
```

The static bundle will be output to `dist/` (Vite) or `build/` (CRA).

## Usage

1. Launch the app to see the landing page with all eight module cards.
2. Click any card to enter that module.
3. Use the sidebar to navigate between sections, or the **Previous / Next** buttons at the bottom.
4. Complete the quizzes to track your score and earn confetti celebrations.
5. Click **Back to Home** at any time to return to the module grid.

## Key Design Principles

- **Beginner-first**: every abstract concept is introduced with a real-world analogy before any code.
- **Consistent pattern**: all modules share the same layout, navigation, quiz component, and confetti celebration.
- **Color-coded learning cards**: amber for analogies, emerald for benefits, indigo for key points, red for pitfalls.
- **No browser storage**: uses only React `useState`, so progress resets on page reload (required for the deployment environment).
- **Interactive demos**: hands-on widgets for concepts like UML, inheritance, polymorphism, the Singleton pattern, iterators, and client/server object journeys.

## Credits

Based on **"The Object-Oriented Thought Process"**, 3rd Edition, by **Matt Weisfeld** (Addison-Wesley).

Interactive course built as a learning companion for students with no technical background.

## License

Educational use. All book content references remain the property of the original author and publisher.
