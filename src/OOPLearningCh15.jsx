import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Book, Zap, Code, Lightbulb, RotateCcw, Check, X, Star, Trophy, Award, Sparkles, Package, Layers, GitBranch } from 'lucide-react';

// Confetti animation component
const Confetti = ({ show }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute animate-pulse"
          style={{
            left: Math.random() * 100 + '%',
            top: -10 + '%',
            animation: `fall ${2 + Math.random() * 1}s linear forwards`,
            animationDelay: Math.random() * 0.2 + 's',
          }}
        >
          {['🎉', '⭐', '✨', '🎊'][Math.floor(Math.random() * 4)]}
        </div>
      ))}
      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

// Quiz Question Component
const QuizQuestion = ({ question, onAnswer, answered, selectedAnswer }) => {
  const isCorrect = selectedAnswer === question.correctAnswer;
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-slate-900">{question.text}</h3>
      <div className="space-y-2">
        {question.options.map((option, idx) => (
          <button
            key={idx}
            onClick={() => !answered && onAnswer(idx)}
            disabled={answered}
            className={`w-full text-left p-4 rounded-lg border-2 transition-all font-medium ${
              answered && selectedAnswer === idx
                ? isCorrect
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                  : 'bg-red-100 border-red-600 text-red-900'
                : answered
                ? selectedAnswer === question.correctAnswer && idx === question.correctAnswer
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                  : 'border-slate-300 text-slate-600'
                : 'border-slate-300 text-slate-700 hover:border-rose-400 hover:bg-rose-50 cursor-pointer'
            } ${answered ? 'cursor-default' : ''}`}
          >
            <div className="flex items-center gap-2">
              {answered && selectedAnswer === idx && (
                isCorrect ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />
              )}
              {option}
            </div>
          </button>
        ))}
      </div>
      {answered && (
        <div className={`p-4 rounded-lg ${isCorrect ? 'bg-emerald-100 border border-emerald-300' : 'bg-red-100 border border-red-300'}`}>
          <p className={`font-bold mb-2 ${isCorrect ? 'text-emerald-900' : 'text-red-900'}`}>
            {isCorrect ? '✓ Correct!' : '✗ Not quite...'}
          </p>
          <p className={isCorrect ? 'text-emerald-800' : 'text-red-800'}>
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
};

// ============ CHAPTER 15: DESIGN PATTERNS ============

// Welcome Section
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-rose-500 to-amber-500 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Trophy className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Design Patterns - The Capstone!</h1>
      </div>
      <p className="text-lg text-rose-50">
        You made it to the finale! Learn the proven solutions that master programmers use every day.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
        <Sparkles className="w-8 h-8 text-amber-600" />
        15 Chapters, One Course
      </h3>
      <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-700">
        <div className="bg-rose-50 p-4 rounded-lg border border-rose-200">
          <p className="font-bold text-rose-900 mb-2">Chapters 1-5</p>
          <p>OOP Fundamentals: classes, inheritance, polymorphism</p>
        </div>
        <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
          <p className="font-bold text-amber-900 mb-2">Chapters 6-12</p>
          <p>Advanced OOP: interfaces, composition, testing, UML</p>
        </div>
        <div className="bg-rose-50 p-4 rounded-lg border border-rose-200">
          <p className="font-bold text-rose-900 mb-2">Chapters 13-15</p>
          <p>Real-World OOP: internet, client-server, patterns</p>
        </div>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">🏆 What's Ahead</h3>
      <p className="text-rose-900">
        Design patterns are like recipes for solving common programming problems. They've been battle-tested by thousands of developers. This chapter teaches you the patterns that shape modern software.
      </p>
    </div>
  </div>
);

// What Are Patterns
const WhatArePatternsSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-amber-100 to-rose-100 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-4">Christopher Alexander's Insight</h3>
      <p className="text-amber-900 italic text-lg mb-4">
        "Each pattern describes a problem which occurs over and over again in our environment, and then describes the core of the solution to that problem, in such a way that you can use this solution a million times over, without ever doing it the same way twice."
      </p>
      <p className="text-amber-900 text-sm">
        - Christopher Alexander, architect (1977). This quote inspired the software community to create Design Patterns.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Patterns = Proven Reusable Solutions</h3>

      <div className="space-y-4">
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">📖 Not Copy-Paste Code</h4>
          <p className="text-emerald-900 text-sm">
            Patterns aren't snippets you copy. They're templates you adapt. Like a recipe for bread: same steps, but you choose the flour type, add nuts, or adjust baking time.
          </p>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">🎯 Solutions to Recurring Problems</h4>
          <p className="text-indigo-900 text-sm">
            Every big app needs a way to create objects. Every UI needs a way to notify screens of data changes. Patterns solve these recurring needs elegantly.
          </p>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
          <h4 className="font-bold text-purple-900 mb-2">💬 Language for Developers</h4>
          <p className="text-purple-900 text-sm">
            Say "use the Singleton pattern" instead of explaining a 20-line solution. Everyone instantly understands: there's only one instance.
          </p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
          <h4 className="font-bold text-blue-900 mb-2">⚡ Flexible & Time-Tested</h4>
          <p className="text-blue-900 text-sm">
            These patterns have been used in thousands of successful projects. They solve problems WITHOUT being over-engineered. The sweet spot between simple and scalable.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">💡 Key Point</h3>
      <p className="text-rose-900">
        Design patterns are industry-standard solutions to common problems. Learning them makes you a better programmer because you can recognize problems early and apply proven solutions.
      </p>
    </div>
  </div>
);

// Four Elements of a Pattern
const FourElementsSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📋 Every Pattern Has Four Parts</h3>
      <p className="text-amber-900">
        Just like a recipe has ingredients, instructions, yield, and notes — design patterns have a standard structure.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-amber-50 border-2 border-amber-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Book className="w-5 h-5" />
          1. Name
        </h4>
        <p className="text-amber-900 text-sm">
          A memorable label like "Singleton," "Factory," or "Observer." Makes communication easy among programmers.
        </p>
        <p className="text-amber-800 text-xs mt-2 font-mono bg-white p-2 rounded">
          Example: "Let's use the Strategy pattern here"
        </p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-rose-900 mb-3 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          2. Problem
        </h4>
        <p className="text-rose-900 text-sm">
          What real-world challenge does it solve? When do you use it? What's the pain point?
        </p>
        <p className="text-rose-800 text-xs mt-2 font-mono bg-white p-2 rounded">
          Example: "We need only one database connection"
        </p>
      </div>

      <div className="bg-indigo-50 border-2 border-indigo-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-indigo-900 mb-3 flex items-center gap-2">
          <Code className="w-5 h-5" />
          3. Solution
        </h4>
        <p className="text-indigo-900 text-sm">
          HOW to solve it. The design structure, class diagrams, and code templates. The "recipe."
        </p>
        <p className="text-indigo-800 text-xs mt-2 font-mono bg-white p-2 rounded">
          Example: Private constructor, static getInstance() method
        </p>
      </div>

      <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-purple-900 mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          4. Consequences
        </h4>
        <p className="text-purple-900 text-sm">
          Trade-offs. What benefits do you get? What problems might you create? What are the costs?
        </p>
        <p className="text-purple-800 text-xs mt-2 font-mono bg-white p-2 rounded">
          Example: Easier resource management, but harder testing in isolation
        </p>
      </div>
    </div>

    <div className="bg-white p-6 rounded-lg border-2 border-slate-300">
      <h3 className="text-lg font-bold text-slate-900 mb-4">💡 Example: Factory Pattern</h3>
      <div className="space-y-2 text-sm text-slate-700">
        <p><strong>Name:</strong> Factory Method</p>
        <p><strong>Problem:</strong> Creating objects is complex. Button styles depend on OS theme. Create them directly = scattered code.</p>
        <p><strong>Solution:</strong> One factory method creates the right button type based on the theme.</p>
        <p><strong>Consequences:</strong> Code is cleaner, easier to add new button types. But you must modify the factory for each type.</p>
      </div>
    </div>
  </div>
);

// Gang of Four
const GangOfFourSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-rose-600 to-amber-600 text-white p-8 rounded-xl">
      <h2 className="text-3xl font-bold mb-2">The Gang of Four</h2>
      <p className="text-rose-50">The most influential software book ever written (1995)</p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-600" />
            The Authors
          </h4>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Erich Gamma</li>
            <li>• Richard Helm</li>
            <li>• Ralph Johnson</li>
            <li>• John Vlissides</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Book className="w-6 h-6 text-rose-600" />
            The Book
          </h4>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>• Title: "Design Patterns: Elements of Reusable Object-Oriented Software"</li>
            <li>• Published: October 21, 1995</li>
            <li>• Covers: 23 Classic Patterns</li>
            <li>• Changed: Software design forever</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-gradient-to-r from-amber-50 to-rose-50 p-6 rounded-lg border-2 border-amber-300">
      <h3 className="text-xl font-bold text-amber-900 mb-4">23 Patterns, 3 Categories</h3>
      <div className="space-y-3 text-amber-900 text-sm">
        <p><strong>Creational (5):</strong> How to create objects (Abstract Factory, Builder, Factory Method, Prototype, Singleton)</p>
        <p><strong>Structural (7):</strong> How to compose objects into larger structures (Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy)</p>
        <p><strong>Behavioral (11):</strong> How objects interact and distribute responsibility (Chain of Responsibility, Command, Interpreter, Iterator, Mediator, Memento, Observer, State, Strategy, Template Method, Visitor)</p>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">🎯 Why This Matters</h3>
      <p className="text-rose-900">
        This book became the bible of object-oriented design. Knowing these 23 patterns makes you part of a global community of engineers who communicate in the same language. It's like learning the moves in chess.
      </p>
    </div>
  </div>
);

// Patterns Real-Life Analogy
const PatternsRealLifeSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🍳 Patterns Everywhere in Real Life</h3>
      <p className="text-indigo-900">
        You encounter design patterns constantly. You just don't call them that.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-amber-50 border-2 border-amber-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-amber-900 mb-3">📖 Cooking Recipes</h4>
        <p className="text-amber-900 text-sm mb-3">
          A soufflé recipe is a "design pattern." The steps are proven. You follow them. But you adapt: add herbs, change ingredients, adjust temperature. Same pattern, infinite variations.
        </p>
        <p className="text-amber-800 text-xs font-bold">
          Pattern = Template | Variation = Your implementation
        </p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-rose-900 mb-3">🏛️ Architectural Blueprints</h4>
        <p className="text-rose-900 text-sm mb-3">
          Architects use blueprints for "modern kitchen layout" or "safe evacuation path." Proven solutions. Builders reuse them for thousands of buildings, adapting to site conditions.
        </p>
        <p className="text-rose-800 text-xs font-bold">
          Pattern = Blueprint | Variation = Each building
        </p>
      </div>

      <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-purple-900 mb-3">♟️ Chess Openings</h4>
        <p className="text-purple-900 text-sm mb-3">
          "Sicilian Defense" or "Italian Game" are proven opening strategies. Players master them, then adapt to opponents. The pattern is the foundation; skill is the variation.
        </p>
        <p className="text-purple-800 text-xs font-bold">
          Pattern = Opening sequence | Variation = Your tactics
        </p>
      </div>

      <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-emerald-900 mb-3">🎬 Story Structures</h4>
        <p className="text-emerald-900 text-sm mb-3">
          "Hero's Journey" is a story pattern: call, refusal, mentor, trial, reward. Writers use it for thousands of stories. Same pattern, unique narratives.
        </p>
        <p className="text-emerald-800 text-xs font-bold">
          Pattern = Structure | Variation = Each story
        </p>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">💡 The Insight</h3>
      <p className="text-indigo-900">
        Design patterns are just as universal as recipe patterns, architectural patterns, or story structures. They're not about code — they're about solving problems that recur everywhere.
      </p>
    </div>
  </div>
);

// MVC Introduction
const MVCIntroductionSection = () => {
  const [mvcFocus, setMvcFocus] = useState(null);

  const mvcParts = [
    { name: 'Model', desc: 'The Data', icon: '🗄️', details: 'Stores application data. Has validation logic. Doesn\'t know about the UI.' },
    { name: 'View', desc: 'The Display', icon: '👁️', details: 'Shows data to the user. HTML, graphics, text. Doesn\'t change data directly.' },
    { name: 'Controller', desc: 'The Handler', icon: '🎮', details: 'Responds to user actions. Updates Model. Tells View to refresh.' },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-rose-900 mb-2">🏗️ MVC: Model-View-Controller</h3>
        <p className="text-rose-900">
          Born in Smalltalk (1979), MVC is THE most important pattern in UI development. Separates data (Model), display (View), and logic (Controller).
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Click Any Component to Learn Its Role</h3>

        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {mvcParts.map((part) => (
            <button
              key={part.name}
              onClick={() => setMvcFocus(mvcFocus === part.name ? null : part.name)}
              className={`p-6 rounded-lg border-2 transition-all cursor-pointer ${
                mvcFocus === part.name
                  ? 'bg-rose-100 border-rose-600 shadow-lg'
                  : 'bg-slate-50 border-slate-300 hover:border-rose-400'
              }`}
            >
              <div className="text-4xl mb-2">{part.icon}</div>
              <h4 className={`text-lg font-bold ${mvcFocus === part.name ? 'text-rose-900' : 'text-slate-900'}`}>
                {part.name}
              </h4>
              <p className={`text-sm ${mvcFocus === part.name ? 'text-rose-800' : 'text-slate-600'}`}>
                {part.desc}
              </p>
            </button>
          ))}
        </div>

        {mvcFocus && (
          <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg animate-fadeIn">
            <h4 className="text-xl font-bold text-rose-900 mb-3">
              {mvcFocus === 'Model' && '🗄️ The Model (Data Layer)'}
              {mvcFocus === 'View' && '👁️ The View (Presentation Layer)'}
              {mvcFocus === 'Controller' && '🎮 The Controller (Logic Layer)'}
            </h4>
            <p className="text-rose-900">
              {mvcParts.find(p => p.name === mvcFocus)?.details}
            </p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🎯 Why Separate Them?</h3>
        <p className="text-indigo-900">
          If data, display, and logic are mixed together, changing one breaks others. Separating them lets each evolve independently. Swap out the View without touching Model or Controller.
        </p>
      </div>
    </div>
  );
};

// MVC Benefits
const MVCBenefitsSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-amber-100 to-rose-100 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📋 The Phone Contact List Analogy</h3>
      <p className="text-amber-900">
        Your phone has contacts (data), a display screen (view), and buttons to add/delete contacts (controller). You could redesign the screen without touching the data or button logic. That's MVC.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Code className="w-5 h-5" />
          1. Separate Concerns
        </h4>
        <p className="text-emerald-900 text-sm">
          Model handles validation: "Email must be valid." View doesn't validate — it just displays. Controller asks Model "Is this valid?" and updates View based on response.
        </p>
      </div>

      <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
          <Lightbulb className="w-5 h-5" />
          2. Reusability
        </h4>
        <p className="text-blue-900 text-sm">
          Same Model can power a web view, mobile app, or API. Change the View for each platform. Model stays the same. Less code duplication.
        </p>
      </div>

      <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-purple-900 mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          3. Testability
        </h4>
        <p className="text-purple-900 text-sm">
          Test Model logic without a UI. Test View with fake data. Test Controller with mock objects. Each layer is testable independently.
        </p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-rose-900 mb-3 flex items-center gap-2">
          <Star className="w-5 h-5" />
          4. Maintainability
        </h4>
        <p className="text-rose-900 text-sm">
          Bug in how data displays? Fix the View. Bug in validation logic? Fix the Model. Changes don't ripple everywhere.
        </p>
      </div>
    </div>

    <div className="bg-white p-6 rounded-lg border-2 border-slate-300">
      <h3 className="text-lg font-bold text-slate-900 mb-4">🏭 Example: Social Media App</h3>
      <div className="space-y-3 text-sm text-slate-700">
        <p><strong>Model:</strong> User class with name, email, profile. Validates email format. No UI code.</p>
        <p><strong>View:</strong> Web page showing user's profile card. Just reads Model data and displays it.</p>
        <p><strong>Controller:</strong> When user clicks "Edit," Controller tells Model to update, then refreshes View.</p>
        <p className="text-rose-900 font-bold">Result: Redesign the profile card display WITHOUT touching User validation or edit logic!</p>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">💡 The Power</h3>
      <p className="text-rose-900">
        MVC is so powerful that it became the foundation of modern web frameworks: Spring (Java), Rails (Ruby), Django (Python), React (JavaScript). Every modern app uses this pattern.
      </p>
    </div>
  </div>
);

// Three Categories
const ThreeCategoriesSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🎯 The 23 GoF Patterns Are Grouped Into 3 Categories</h3>
      <p className="text-amber-900">
        Each category answers a different question: "How do I create objects?" "How do I structure code?" "How do objects communicate?"
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-6">
      <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Package className="w-6 h-6" />
          Creational
        </h4>
        <p className="text-emerald-900 text-sm mb-4">
          <strong>Focus:</strong> Object creation mechanisms
        </p>
        <p className="text-emerald-900 text-xs mb-4 bg-white p-3 rounded">
          Make object creation flexible and simple without coupling code to concrete classes.
        </p>
        <p className="text-emerald-800 text-xs font-mono">
          Patterns: Factory, Singleton, Builder, Abstract Factory, Prototype
        </p>
      </div>

      <div className="bg-blue-50 border-2 border-blue-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-blue-900 mb-3 flex items-center gap-2">
          <Layers className="w-6 h-6" />
          Structural
        </h4>
        <p className="text-blue-900 text-sm mb-4">
          <strong>Focus:</strong> Object composition and relationships
        </p>
        <p className="text-blue-900 text-xs mb-4 bg-white p-3 rounded">
          Combine objects into larger structures while keeping these structures flexible and efficient.
        </p>
        <p className="text-blue-800 text-xs font-mono">
          Patterns: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy
        </p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-rose-900 mb-3 flex items-center gap-2">
          <GitBranch className="w-6 h-6" />
          Behavioral
        </h4>
        <p className="text-rose-900 text-sm mb-4">
          <strong>Focus:</strong> Object interaction and responsibility distribution
        </p>
        <p className="text-rose-900 text-xs mb-4 bg-white p-3 rounded">
          Define how objects communicate and distribute responsibility in a flexible way.
        </p>
        <p className="text-rose-800 text-xs font-mono">
          Patterns: Observer, Strategy, Command, State, Iterator, and 6 more
        </p>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">🎓 Learning Tip</h3>
      <p className="text-indigo-900">
        Start with one Creational (like Singleton), one Structural (like Adapter), and one Behavioral (like Observer). Master those three before diving into the rest.
      </p>
    </div>
  </div>
);

// Creational Introduction
const CreationalIntroSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-emerald-100 to-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-emerald-900 mb-2">📦 Creational Patterns: How to Create Objects</h3>
      <p className="text-emerald-900">
        These 5 patterns solve the problem of object instantiation. They give you flexibility: create objects without hardcoding their classes.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-4">
      <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-amber-900 mb-2">🏭 Factory Method</h4>
        <p className="text-amber-900 text-xs">Create objects without specifying exact classes. Great for polymorphism.</p>
      </div>

      <div className="bg-rose-50 border-2 border-rose-300 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-rose-900 mb-2">🔌 Abstract Factory</h4>
        <p className="text-rose-900 text-xs">Create families of related objects. Consistent UI across themes.</p>
      </div>

      <div className="bg-indigo-50 border-2 border-indigo-300 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-indigo-900 mb-2">👥 Singleton</h4>
        <p className="text-indigo-900 text-xs">One instance only. Global access. Like a president: only one at a time.</p>
      </div>

      <div className="bg-purple-50 border-2 border-purple-300 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-purple-900 mb-2">🧱 Builder</h4>
        <p className="text-purple-900 text-xs">Construct complex objects step by step. Like assembling a computer.</p>
      </div>

      <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-lg col-span-2">
        <h4 className="text-sm font-bold text-blue-900 mb-2">📋 Prototype</h4>
        <p className="text-blue-900 text-xs">Clone an existing object instead of creating from scratch. Faster for complex objects.</p>
      </div>
    </div>

    <div className="bg-white p-6 rounded-lg border-2 border-slate-300">
      <h3 className="text-lg font-bold text-slate-900 mb-4">💡 Real-World Example: Database Connections</h3>
      <p className="text-slate-700 text-sm mb-3">
        Your app needs database connections. Creating them from scratch is slow. Instead:
      </p>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>• <strong>Singleton Pattern:</strong> One connection manager. Anyone who needs a connection asks it for one.</li>
        <li>• <strong>Factory Pattern:</strong> Manager creates MySQL, PostgreSQL, or MongoDB connections based on config.</li>
        <li>• <strong>Result:</strong> Flexible, reusable, maintainable connection handling.</li>
      </ul>
    </div>
  </div>
);

// Singleton Pattern
const SingletonPatternSection = () => {
  const [count, setCount] = useState(0);
  const [references, setReferences] = useState([]);

  const getInstanceA = () => {
    setReferences([...references, { name: 'Reference A', time: new Date().toLocaleTimeString() }]);
  };

  const getInstanceB = () => {
    setReferences([...references, { name: 'Reference B', time: new Date().toLocaleTimeString() }]);
  };

  const incrementCounter = () => {
    setCount(count + 1);
  };

  const reset = () => {
    setCount(0);
    setReferences([]);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-100 to-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">👑 Singleton Pattern: Only One Instance</h3>
        <p className="text-indigo-900">
          Like a country's president: no matter how many times you say "give me the president," you get the SAME person. There's only one instance, and everyone shares it.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interactive Demo: Web Counter</h3>

        <div className="bg-indigo-50 border-2 border-indigo-300 p-6 rounded-lg mb-6">
          <h4 className="text-lg font-bold text-indigo-900 mb-4">🔢 Singleton Counter Instance</h4>
          <div className="text-center mb-6">
            <div className="text-6xl font-bold text-indigo-600 mb-4">{count}</div>
            <button
              onClick={incrementCounter}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-colors"
            >
              Increment Counter
            </button>
          </div>

          <div className="space-y-3">
            <p className="text-indigo-900 font-bold">🎯 Get references to the Singleton:</p>
            <div className="grid md:grid-cols-2 gap-3">
              <button
                onClick={getInstanceA}
                className="px-4 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold transition-colors"
              >
                Get Instance A
              </button>
              <button
                onClick={getInstanceB}
                className="px-4 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold transition-colors"
              >
                Get Instance B
              </button>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg mb-6">
          <h4 className="text-lg font-bold text-emerald-900 mb-4">📝 References Created:</h4>
          {references.length === 0 ? (
            <p className="text-emerald-900 text-sm italic">Click "Get Instance A" or "Get Instance B" above</p>
          ) : (
            <div className="space-y-2">
              {references.map((ref, idx) => (
                <div key={idx} className="bg-white p-3 rounded border-l-4 border-emerald-600">
                  <p className="text-emerald-900 text-sm">
                    <strong>{ref.name}</strong> created at {ref.time}
                  </p>
                </div>
              ))}
            </div>
          )}
          <p className="text-emerald-900 text-xs mt-4 font-bold">
            💡 KEY INSIGHT: No matter how many times you click, the counter {count > 0 ? `shows ${count}` : 'stays the same'}. All references point to the SAME instance!
          </p>
        </div>

        <div className="bg-slate-50 border-2 border-slate-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-slate-900 mb-3">📜 Java Code Example:</h4>
          <pre className="bg-slate-900 text-emerald-400 p-4 rounded overflow-x-auto text-xs">
{`public class WebCounter {
  private static WebCounter instance;
  private int count = 0;

  // Private constructor - prevents new WebCounter()
  private WebCounter() {}

  // Static method - THE way to get the instance
  public static synchronized WebCounter getInstance() {
    if (instance == null) {
      instance = new WebCounter();
    }
    return instance;
  }

  public void increment() { count++; }
  public int getCount() { return count; }
}

// Usage:
WebCounter a = WebCounter.getInstance();
WebCounter b = WebCounter.getInstance();
a.increment();
System.out.println(b.getCount()); // Prints 1!
// a and b point to SAME instance`}
          </pre>
        </div>
      </div>

      <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
        <h3 className="font-bold text-rose-900 mb-2">⚡ Common Uses</h3>
        <ul className="space-y-2 text-rose-900 text-sm">
          <li>• Database connection pools (one pool, shared across app)</li>
          <li>• Logger instance (one logger, everyone uses it)</li>
          <li>• Configuration manager (one config, read everywhere)</li>
          <li>• User session manager (one session per user)</li>
        </ul>
      </div>

      <button
        onClick={reset}
        className="w-full py-2 px-4 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors"
      >
        Reset Demo
      </button>
    </div>
  );
};

// Structural Introduction
const StructuralIntroSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-blue-100 to-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-blue-900 mb-2">🧩 Structural Patterns: How to Compose Objects</h3>
      <p className="text-blue-900">
        These 7 patterns solve the problem of organizing objects into larger structures. They let you combine simple objects into complex ones elegantly.
      </p>
    </div>

    <div className="space-y-3">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-amber-900">🔌 Adapter</h4>
        <p className="text-amber-900 text-xs">Make incompatible objects work together. Travel power adapter analogy.</p>
      </div>

      <div className="bg-rose-50 border-l-4 border-rose-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-rose-900">🌉 Bridge</h4>
        <p className="text-rose-900 text-xs">Separate abstraction from implementation. Decouple classes from each other.</p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-indigo-900">🎁 Composite</h4>
        <p className="text-indigo-900 text-xs">Build tree structures of objects. File system folders containing files and folders.</p>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-purple-900">✨ Decorator</h4>
        <p className="text-purple-900 text-xs">Add behavior to objects dynamically. Like adding toppings to coffee.</p>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-emerald-900">🪟 Facade</h4>
        <p className="text-emerald-900 text-xs">Simple interface to complex subsystem. One remote controls whole home theater.</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-blue-900">🪶 Flyweight</h4>
        <p className="text-blue-900 text-xs">Share common data across many objects. Save memory for thousands of objects.</p>
      </div>

      <div className="bg-cyan-50 border-l-4 border-cyan-600 p-4 rounded-lg">
        <h4 className="text-sm font-bold text-cyan-900">📡 Proxy</h4>
        <p className="text-cyan-900 text-xs">Placeholder for another object. Control access. Delay expensive operations.</p>
      </div>
    </div>

    <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-lg">
      <h3 className="font-bold text-blue-900 mb-2">💡 The Insight</h3>
      <p className="text-blue-900">
        Structural patterns help you build flexible, scalable object hierarchies. They prevent your code from becoming a tangled mess of interdependent classes.
      </p>
    </div>
  </div>
);

// Adapter Pattern
const AdapterPatternSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-amber-100 to-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🔌 Adapter Pattern: Making Incompatible Things Work</h3>
      <p className="text-amber-900">
        When you travel internationally, your US power plug doesn't fit European outlets. You buy an adapter. The Adapter pattern is exactly that: makes incompatible code work together.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">The Travel Plug Analogy</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-50 border-2 border-slate-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-slate-900 mb-3">🔌 Real World</h4>
          <ul className="space-y-2 text-slate-700 text-sm">
            <li>✓ Your laptop: US plug (2 flat pins)</li>
            <li>✓ Europe socket: Different shape</li>
            <li>✗ Direct connection: Doesn't fit!</li>
            <li>✓ Adapter: Converts US plug to EU socket</li>
            <li>✓ Result: Laptop powers on in Europe</li>
          </ul>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-emerald-900 mb-3">💻 In Code</h4>
          <ul className="space-y-2 text-emerald-900 text-sm">
            <li>✓ Old library: retrieveMail() method</li>
            <li>✓ New system expects: getMail() method</li>
            <li>✗ Direct use: Method name mismatch!</li>
            <li>✓ Adapter: Wraps old library</li>
            <li>✓ Result: Old code works in new system</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-50 border-2 border-slate-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-slate-900 mb-4">📜 Code Example: Mail Adapter</h4>
        <pre className="bg-slate-900 text-emerald-400 p-4 rounded overflow-x-auto text-xs">
{`// Old third-party library
class OldMailTool {
  retrieveMail() {
    return "You have 5 emails";
  }
}

// New app expects this interface
interface MailInterface {
  getMail();
}

// ADAPTER: makes old tool fit new interface
class MailAdapter implements MailInterface {
  private mailTool = new OldMailTool();

  getMail() {
    // Adapt old method name to new one
    return this.mailTool.retrieveMail();
  }
}

// Now old library works in new system!
MailInterface mail = new MailAdapter();
System.out.println(mail.getMail()); // Works!`}
        </pre>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">⚡ When to Use Adapter</h3>
      <ul className="space-y-2 text-rose-900 text-sm">
        <li>• Integrating third-party libraries with different interfaces</li>
        <li>• Legacy code that needs to work with new systems</li>
        <li>• Connecting incompatible APIs</li>
        <li>• Wrapping existing code to make it follow your contracts</li>
      </ul>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">💡 The Insight</h3>
      <p className="text-indigo-900">
        Never throw away legacy code. Adapter pattern lets you reuse existing code in new systems. Saves time, reduces bugs, respects past work.
      </p>
    </div>
  </div>
);

// Behavioral Introduction
const BehavioralIntroSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-rose-100 to-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-rose-900 mb-2">🎭 Behavioral Patterns: How Objects Communicate</h3>
      <p className="text-rose-900">
        These 11 patterns solve the problem of object interaction and responsibility distribution. They let objects communicate without being tightly coupled.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-3">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-amber-900">👁️ Observer</h4>
        <p className="text-amber-900 text-xs">One-to-many notification. When data changes, all observers get notified.</p>
      </div>

      <div className="bg-rose-50 border-l-4 border-rose-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-rose-900">🎯 Strategy</h4>
        <p className="text-rose-900 text-xs">Swap algorithms at runtime. Different payment strategies for checkout.</p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-indigo-900">📨 Command</h4>
        <p className="text-indigo-900 text-xs">Encapsulate actions as objects. Undo/redo, queuing, logging.</p>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-purple-900">🌍 State</h4>
        <p className="text-purple-900 text-xs">Behavior changes with state. Light switches on/off behavior changes.</p>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-emerald-900">📺 Iterator</h4>
        <p className="text-emerald-900 text-xs">Access collection elements sequentially. TV remote next-channel button.</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-blue-900">🧭 Template Method</h4>
        <p className="text-blue-900 text-xs">Define algorithm skeleton, let subclasses fill steps. Recipe outline.</p>
      </div>

      <div className="bg-cyan-50 border-l-4 border-cyan-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-cyan-900">🔗 Chain of Responsibility</h4>
        <p className="text-cyan-900 text-xs">Pass request along chain. First handler that can handle it, handles it.</p>
      </div>

      <div className="bg-teal-50 border-l-4 border-teal-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-teal-900">📝 Interpreter</h4>
        <p className="text-teal-900 text-xs">Interpret a language. SQL parser, regex engine, math evaluator.</p>
      </div>

      <div className="bg-fuchsia-50 border-l-4 border-fuchsia-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-fuchsia-900">🤝 Mediator</h4>
        <p className="text-fuchsia-900 text-xs">Objects don't talk directly, talk through mediator. Chat room example.</p>
      </div>

      <div className="bg-orange-50 border-l-4 border-orange-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-orange-900">💾 Memento</h4>
        <p className="text-orange-900 text-xs">Capture and restore object state. Save/load game progress.</p>
      </div>

      <div className="bg-lime-50 border-l-4 border-lime-600 p-3 rounded-lg">
        <h4 className="text-sm font-bold text-lime-900">🚶 Visitor</h4>
        <p className="text-lime-900 text-xs">Add operations to objects without changing their classes.</p>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">💡 The Common Theme</h3>
      <p className="text-rose-900">
        All behavioral patterns reduce coupling between objects. Instead of tight dependencies, they use loose relationships: observers, mediators, strategies. This makes code flexible.
      </p>
    </div>
  </div>
);

// Iterator Pattern
const IteratorPatternSection = () => {
  const names = ['Joe', 'Mary', 'Bob', 'Sue'];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < names.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-100 to-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-purple-900 mb-2">📺 Iterator Pattern: Traverse Collections</h3>
        <p className="text-purple-900">
          Like a TV remote with a "next channel" button: you don't know how many channels exist or what they are, you just press next. Iterator lets you walk through a collection without knowing its internal structure.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interactive Demo: Name List Iterator</h3>

        <div className="bg-purple-50 border-2 border-purple-300 p-6 rounded-lg mb-6">
          <h4 className="text-lg font-bold text-purple-900 mb-4">📋 Collection: {names.length} Names</h4>

          <div className="bg-white border-2 border-purple-300 p-6 rounded-lg mb-6 text-center">
            <p className="text-sm text-slate-600 mb-2">Current Person:</p>
            <div className="text-5xl font-bold text-purple-600 mb-4">{names[currentIndex]}</div>
            <p className="text-sm text-slate-600">Position: {currentIndex + 1} of {names.length}</p>
          </div>

          <div className="flex gap-3 justify-center mb-6">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="px-6 py-3 bg-slate-600 hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-bold transition-colors flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === names.length - 1}
              className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg font-bold transition-colors flex items-center gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={handleReset}
            className="w-full py-2 px-4 bg-slate-300 hover:bg-slate-400 text-slate-900 rounded-lg font-medium transition-colors"
          >
            Reset to First
          </button>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg mb-6">
          <h4 className="text-lg font-bold text-emerald-900 mb-3">🎯 All Names in Collection:</h4>
          <div className="flex gap-2 flex-wrap">
            {names.map((name, idx) => (
              <span
                key={idx}
                className={`px-3 py-2 rounded-lg font-bold transition-all ${
                  idx === currentIndex
                    ? 'bg-purple-600 text-white scale-110'
                    : 'bg-white border-2 border-emerald-300 text-emerald-900'
                }`}
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 border-2 border-slate-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-slate-900 mb-3">📜 Java Code Example:</h4>
          <pre className="bg-slate-900 text-emerald-400 p-4 rounded overflow-x-auto text-xs">
{`// Simple Iterator for Names
interface Iterator {
  boolean hasMoreElements();
  Object next();
}

class NameIterator implements Iterator {
  private String[] names = {"Joe","Mary","Bob","Sue"};
  private int index = 0;

  public boolean hasMoreElements() {
    return index < names.length;
  }

  public Object next() {
    if (hasMoreElements()) {
      return names[index++];
    }
    return null;
  }
}

// Usage - you don't care about internal structure!
Iterator it = new NameIterator();
while (it.hasMoreElements()) {
  System.out.println(it.next());
}`}
          </pre>
        </div>
      </div>

      <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
        <h3 className="font-bold text-rose-900 mb-2">⚡ Why This Pattern Matters</h3>
        <ul className="space-y-2 text-rose-900 text-sm">
          <li>• You don't need to know internal array/list structure</li>
          <li>• Works with any collection: arrays, linked lists, trees, graphs</li>
          <li>• Switch collection type without breaking client code</li>
          <li>• Every language's forEach loop uses this pattern under the hood</li>
        </ul>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">💡 Modern Use</h3>
        <p className="text-indigo-900">
          JavaScript's for...of loop, Python's iterators, Java's Iterator interface — all implement this pattern. It's so common you use it every day without thinking about it.
        </p>
      </div>
    </div>
  );
};

// Antipatterns
const AntipatternsSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-red-100 to-red-50 border-l-4 border-red-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-red-900 mb-2">⚠️ Antipatterns: What NOT to Do</h3>
      <p className="text-red-900">
        Just like there are proven solutions, there are proven bad solutions. Learning antipatterns helps you recognize and avoid common mistakes.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-red-50 border-2 border-red-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-red-900 mb-3">❌ God Object</h4>
        <p className="text-red-900 text-sm mb-3">
          One class that does EVERYTHING: handles users, payments, emails, logging. 5000+ lines.
        </p>
        <p className="text-red-800 text-xs">
          <strong>Problem:</strong> Hard to test, impossible to reuse, nightmare to maintain. Break into smaller, focused classes.
        </p>
      </div>

      <div className="bg-orange-50 border-2 border-orange-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-orange-900 mb-3">❌ Spaghetti Code</h4>
        <p className="text-orange-900 text-sm mb-3">
          No structure. Functions call functions randomly. Global variables everywhere. Logic is tangled.
        </p>
        <p className="text-orange-800 text-xs">
          <strong>Problem:</strong> Tracing logic is impossible. Changes break unexpected places. Use design patterns to structure code.
        </p>
      </div>

      <div className="bg-yellow-50 border-2 border-yellow-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-yellow-900 mb-3">❌ Robust Artifact</h4>
        <p className="text-yellow-900 text-sm mb-3">
          Overengineered code for a simple problem. "What if" scenarios that never happen. 1000 lines of abstraction for 10 lines of logic.
        </p>
        <p className="text-yellow-800 text-xs">
          <strong>Problem:</strong> Slow to write, slow to understand, slow to modify. Start simple. Add complexity only when needed.
        </p>
      </div>

      <div className="bg-amber-50 border-2 border-amber-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-amber-900 mb-3">❌ Copy-Paste Code</h4>
        <p className="text-amber-900 text-sm mb-3">
          Same logic appears in 10 places. Change one place? Forget the other 9. Bugs multiply.
        </p>
        <p className="text-amber-800 text-xs">
          <strong>Problem:</strong> Inconsistency, maintenance nightmare. Extract common code into shared functions or classes (DRY principle).
        </p>
      </div>

      <div className="bg-lime-50 border-2 border-lime-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-lime-900 mb-3">❌ Reuseless Code</h4>
        <p className="text-lime-900 text-sm mb-3">
          Built to be "reusable" but never used elsewhere. Over-abstracted. Only this one app uses it. Wasted effort.
        </p>
        <p className="text-lime-800 text-xs">
          <strong>Problem:</strong> Premature optimization. Design for clarity first. Reuse only when actual need exists.
        </p>
      </div>

      <div className="bg-cyan-50 border-2 border-cyan-300 p-6 rounded-lg">
        <h4 className="text-lg font-bold text-cyan-900 mb-3">❌ Magic Numbers</h4>
        <p className="text-cyan-900 text-sm mb-3">
          Code is full of mysterious numbers: 3.14159, 1024, 86400. Why? No one knows. Change one? Don't know where else to change.
        </p>
        <p className="text-cyan-800 text-xs">
          <strong>Problem:</strong> Unmaintainable. Use named constants: PI, BUFFER_SIZE, SECONDS_PER_DAY.
        </p>
      </div>
    </div>

    <div className="bg-white p-6 rounded-lg border-2 border-slate-300">
      <h3 className="text-lg font-bold text-slate-900 mb-4">💡 Learning from Failure</h3>
      <p className="text-slate-700 text-sm mb-4">
        Antipatterns aren't theory. They're documented from real projects that failed or became expensive to maintain. By learning them, you avoid the same mistakes thousands of engineers made.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-emerald-50 p-4 rounded-lg border-l-4 border-emerald-600">
          <p className="text-emerald-900 font-bold text-sm">Good Pattern = Proven Success</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-600">
          <p className="text-red-900 font-bold text-sm">Antipattern = Documented Failure</p>
        </div>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">🎯 Your Superpower</h3>
      <p className="text-rose-900">
        Recognizing antipatterns early is a huge skill. When you see spaghetti code forming, you can refactor it immediately. When you smell overengineering, you can simplify. That's the mark of an experienced engineer.
      </p>
    </div>
  </div>
);

// Quiz Section
const QuizSection = () => {
  const [answers, setAnswers] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);

  const questions = [
    {
      id: 0,
      text: 'What is a design pattern?',
      options: [
        'A copy-paste code snippet',
        'A proven reusable solution to a recurring problem',
        'A programming language feature',
        'A type of variable'
      ],
      correctAnswer: 1,
      explanation: 'Design patterns are proven, reusable solutions to common problems. They are templates you adapt, not code you copy directly.'
    },
    {
      id: 1,
      text: 'Which pattern ensures only one instance of a class exists?',
      options: [
        'Factory Pattern',
        'Adapter Pattern',
        'Singleton Pattern',
        'Iterator Pattern'
      ],
      correctAnswer: 2,
      explanation: 'The Singleton pattern restricts instantiation to a single instance. Like a country president — only one at a time.'
    },
    {
      id: 2,
      text: 'The Adapter pattern is like:',
      options: [
        'A recipe for cooking',
        'A power plug adapter when traveling',
        'A chess opening',
        'A database connection'
      ],
      correctAnswer: 1,
      explanation: 'The Adapter pattern makes incompatible things work together, just like a power plug adapter converts US plugs to European sockets.'
    },
    {
      id: 3,
      text: 'How many patterns did Gang of Four describe?',
      options: [
        '5 patterns',
        '7 patterns',
        '11 patterns',
        '23 patterns'
      ],
      correctAnswer: 3,
      explanation: 'The Gang of Four book (1995) describes 23 classic design patterns, divided into 3 categories: Creational (5), Structural (7), and Behavioral (11).'
    },
    {
      id: 4,
      text: 'The Iterator pattern allows you to:',
      options: [
        'Create new objects dynamically',
        'Traverse a collection without knowing its structure',
        'Combine multiple objects into one',
        'Handle errors gracefully'
      ],
      correctAnswer: 1,
      explanation: 'Iterator pattern lets you walk through a collection (array, list, tree) without needing to know its internal structure. Like a TV remote next-channel button.'
    },
    {
      id: 5,
      text: 'MVC separates concerns into three parts. Which is NOT one of them?',
      options: [
        'Model (data)',
        'View (display)',
        'Controller (logic)',
        'Manager (security)'
      ],
      correctAnswer: 3,
      explanation: 'MVC has three layers: Model (data/validation), View (display), and Controller (handles user actions). Security is handled across layers, not as a separate MVC component.'
    }
  ];

  const handleAnswer = (qId, aIdx) => {
    const newAnswers = { ...answers, [qId]: aIdx };
    setAnswers(newAnswers);
    if (aIdx === questions[qId].correctAnswer) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const correctCount = questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const allAnswered = questions.length === Object.keys(answers).length;

  return (
    <div className="space-y-6">
      <Confetti show={showConfetti} />

      <div className="bg-gradient-to-r from-rose-600 to-amber-600 text-white p-8 rounded-xl">
        <h2 className="text-3xl font-bold mb-2">Quiz: Test Your Knowledge</h2>
        <p className="text-rose-50">6 questions covering all concepts from Chapter 15</p>
      </div>

      <div className="space-y-6">
        {questions.map((question) => (
          <div key={question.id} className="bg-white p-6 rounded-lg border-2 border-slate-300">
            <QuizQuestion
              question={question}
              onAnswer={(aIdx) => handleAnswer(question.id, aIdx)}
              answered={answers[question.id] !== undefined}
              selectedAnswer={answers[question.id]}
            />
          </div>
        ))}
      </div>

      {allAnswered && (
        <div className="bg-gradient-to-r from-emerald-100 to-emerald-50 border-2 border-emerald-300 p-8 rounded-lg">
          <h3 className="text-2xl font-bold text-emerald-900 mb-4 flex items-center gap-2">
            <Star className="w-8 h-8" />
            Quiz Complete!
          </h3>
          <p className="text-emerald-900 text-lg mb-2">
            You answered <strong>{correctCount} out of {questions.length}</strong> correctly!
          </p>
          {correctCount === questions.length && (
            <p className="text-emerald-800 text-sm">Perfect score! You've mastered Chapter 15 concepts! 🏆</p>
          )}
        </div>
      )}
    </div>
  );
};

// Course Completion Celebration
const CourseCompletionCelebrationSection = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  const handleCelebrate = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  return (
    <div className="space-y-6">
      <Confetti show={showConfetti} />

      <div className="bg-gradient-to-r from-rose-600 via-amber-500 to-yellow-500 text-white p-12 rounded-xl text-center">
        <div className="text-8xl mb-4">🏆</div>
        <h1 className="text-5xl font-bold mb-4">YOU DID IT!</h1>
        <p className="text-xl text-rose-50">
          You've completed the entire Object-Oriented Thought Process course (15 chapters)!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">All 15 Chapters Covered</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-lg">
            <h4 className="font-bold text-blue-900 mb-2">Chapters 1-5</h4>
            <ul className="text-blue-900 text-xs space-y-1">
              <li>✓ Chapter 1: OOP Overview</li>
              <li>✓ Chapter 2: How to Think in Objects</li>
              <li>✓ Chapter 3: Advanced OOP Concepts</li>
              <li>✓ Chapter 4: The Anatomy of a Class</li>
              <li>✓ Chapter 5: Class Design Guidelines</li>
            </ul>
          </div>

          <div className="bg-amber-50 border-2 border-amber-300 p-4 rounded-lg">
            <h4 className="font-bold text-amber-900 mb-2">Chapters 6-12</h4>
            <ul className="text-amber-900 text-xs space-y-1">
              <li>✓ Chapter 6: Designing with Interfaces</li>
              <li>✓ Chapter 7: Inheritance</li>
              <li>✓ Chapter 8: Polymorphism</li>
              <li>✓ Chapter 9: Composition</li>
              <li>✓ Chapter 10: Association Objects</li>
              <li>✓ Chapter 11: Knowing the Difference</li>
              <li>✓ Chapter 12: UML Class Diagrams</li>
            </ul>
          </div>

          <div className="bg-rose-50 border-2 border-rose-300 p-4 rounded-lg">
            <h4 className="font-bold text-rose-900 mb-2">Chapters 13-15</h4>
            <ul className="text-rose-900 text-xs space-y-1">
              <li>✓ Chapter 13: Objects on the Internet</li>
              <li>✓ Chapter 14: Client-Server Apps</li>
              <li>✓ Chapter 15: Design Patterns</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-emerald-50 border-2 border-emerald-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-emerald-900 mb-3 flex items-center gap-2">
            <Award className="w-6 h-6" />
            You Now Know
          </h4>
          <ul className="space-y-2 text-emerald-900 text-sm">
            <li>✓ How to think and design in objects</li>
            <li>✓ Inheritance, polymorphism, abstraction</li>
            <li>✓ Interfaces and composition</li>
            <li>✓ UML design documentation</li>
            <li>✓ Real-world internet OOP</li>
            <li>✓ Proven design patterns</li>
          </ul>
        </div>

        <div className="bg-rose-50 border-2 border-rose-300 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-rose-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Your Superpowers
          </h4>
          <ul className="space-y-2 text-rose-900 text-sm">
            <li>💪 You can recognize recurring problems</li>
            <li>💪 You know proven solutions</li>
            <li>💪 You can communicate with engineers</li>
            <li>💪 You can design scalable code</li>
            <li>💪 You can avoid common mistakes</li>
            <li>💪 You think like a software architect</li>
          </ul>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-100 to-rose-100 border-2 border-amber-300 p-8 rounded-lg text-center">
        <h3 className="text-2xl font-bold text-amber-900 mb-4">What's Next?</h3>
        <p className="text-amber-900 mb-6">
          Now that you've mastered the fundamentals and patterns, practice applying them in real projects. Build something. Refactor existing code. Study other people's code and recognize the patterns they used.
        </p>
        <button
          onClick={handleCelebrate}
          className="px-8 py-4 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105"
        >
          🎉 Celebrate One More Time!
        </button>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🌟 Remember</h3>
        <p className="text-indigo-900">
          You are now an OOP thinker. You understand not just syntax, but the deeper principles of how great software is designed. That's a rare and valuable skill. Go build something amazing.
        </p>
      </div>
    </div>
  );
};

// Final Summary
const FinalSummarySection = ({ onBack }) => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-rose-600 to-amber-600 text-white p-8 rounded-xl">
      <h1 className="text-4xl font-bold mb-2">The End... And a New Beginning</h1>
      <p className="text-rose-50">
        You've completed "The Object-Oriented Thought Process." Now your real journey begins.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300 space-y-6">
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-slate-900">What You've Learned</h3>
        <div className="space-y-3">
          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
            <p className="text-blue-900 font-bold mb-1">The OOP Mindset</p>
            <p className="text-blue-900 text-sm">Think in objects, not functions. Objects model real-world things with data and behavior.</p>
          </div>
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <p className="text-emerald-900 font-bold mb-1">The Four Pillars</p>
            <p className="text-emerald-900 text-sm">Encapsulation, inheritance, polymorphism, abstraction. These are your foundation.</p>
          </div>
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
            <p className="text-amber-900 font-bold mb-1">Design Principles</p>
            <p className="text-amber-900 text-sm">Interfaces over implementation. Composition over inheritance. SOLID principles. These guide decisions.</p>
          </div>
          <div className="bg-rose-50 border-l-4 border-rose-600 p-4 rounded-lg">
            <p className="text-rose-900 font-bold mb-1">Real-World OOP</p>
            <p className="text-rose-900 text-sm">How OOP powers the internet, client-server architecture, and distributed systems.</p>
          </div>
          <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
            <p className="text-purple-900 font-bold mb-1">Proven Patterns</p>
            <p className="text-purple-900 text-sm">23 design patterns. Solutions to recurring problems. The language of software engineers.</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-slate-900">How to Master OOP</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border-2 border-slate-300 p-4 rounded-lg">
            <p className="font-bold text-slate-900 mb-2">1. Read Code</p>
            <p className="text-slate-700 text-sm">Study open-source projects. See how experienced engineers apply these principles.</p>
          </div>
          <div className="bg-slate-50 border-2 border-slate-300 p-4 rounded-lg">
            <p className="font-bold text-slate-900 mb-2">2. Write Code</p>
            <p className="text-slate-700 text-sm">Build projects. Make mistakes. Learn from them. Refactor when you see antipatterns.</p>
          </div>
          <div className="bg-slate-50 border-2 border-slate-300 p-4 rounded-lg">
            <p className="font-bold text-slate-900 mb-2">3. Think in Objects</p>
            <p className="text-slate-700 text-sm">When you see a problem, ask: What objects? What responsibilities? What relationships?</p>
          </div>
          <div className="bg-slate-50 border-2 border-slate-300 p-4 rounded-lg">
            <p className="font-bold text-slate-900 mb-2">4. Practice Patterns</p>
            <p className="text-slate-700 text-sm">Learn one pattern at a time. Implement it. See where it shines. Learn its limitations.</p>
          </div>
        </div>
      </div>
    </div>

    <div className="bg-rose-50 border-l-4 border-rose-600 p-6 rounded-lg">
      <h3 className="font-bold text-rose-900 mb-2">🎯 Your Path Forward</h3>
      <p className="text-rose-900 mb-4">
        You've learned the theory. Now apply it. Every line of code you write is a chance to practice these principles. Every project teaches you something new.
      </p>
      <p className="text-rose-900 text-sm">
        The best engineers aren't born with OOP knowledge. They build it through practice, reflection, and continuous learning. You're now on that path.
      </p>
    </div>

    {onBack && (
      <button
        onClick={onBack}
        className="w-full py-4 px-6 bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-700 hover:to-amber-700 text-white rounded-lg font-bold text-lg transition-all flex items-center justify-center gap-2"
      >
        <ChevronLeft className="w-5 h-5" />
        Back to Course Menu
      </button>
    )}
  </div>
);

// Main component
const OOPLearningCh15 = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '🏆', component: WelcomeSection },
    { id: 1, title: 'What Are Patterns', icon: '📖', component: WhatArePatternsSection },
    { id: 2, title: 'Four Pattern Elements', icon: '📋', component: FourElementsSection },
    { id: 3, title: 'Gang of Four', icon: '📚', component: GangOfFourSection },
    { id: 4, title: 'Patterns in Real Life', icon: '🍳', component: PatternsRealLifeSection },
    { id: 5, title: 'MVC Introduction', icon: '🏗️', component: MVCIntroductionSection },
    { id: 6, title: 'MVC Benefits', icon: '📋', component: MVCBenefitsSection },
    { id: 7, title: 'Three Categories', icon: '🎯', component: ThreeCategoriesSection },
    { id: 8, title: 'Creational Patterns', icon: '📦', component: CreationalIntroSection },
    { id: 9, title: 'Singleton Pattern', icon: '👑', component: SingletonPatternSection },
    { id: 10, title: 'Structural Patterns', icon: '🧩', component: StructuralIntroSection },
    { id: 11, title: 'Adapter Pattern', icon: '🔌', component: AdapterPatternSection },
    { id: 12, title: 'Behavioral Patterns', icon: '🎭', component: BehavioralIntroSection },
    { id: 13, title: 'Iterator Pattern', icon: '📺', component: IteratorPatternSection },
    { id: 14, title: 'Antipatterns', icon: '⚠️', component: AntipatternsSection },
    { id: 15, title: 'Quiz: Test Knowledge', icon: '📝', component: QuizSection },
    { id: 16, title: 'Course Completion', icon: '🎊', component: CourseCompletionCelebrationSection },
    { id: 17, title: 'Final Summary', icon: '🌟', component: () => <FinalSummarySection onBack={onBack} /> },
  ];

  const [currentSection, setCurrentSection] = useState(0);

  const CurrentComponent = sections[currentSection].component;
  const progress = ((currentSection + 1) / sections.length) * 100;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToSection = (sectionId) => {
    setCurrentSection(sectionId);
    scrollToTop();
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      goToSection(currentSection + 1);
    }
  };

  const handlePrev = () => {
    if (currentSection > 0) {
      goToSection(currentSection - 1);
    }
  };

  const handleReset = () => {
    if (confirm('Reset progress and start over?')) {
      goToSection(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-rose-900 to-slate-900">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .section-content { animation: slideIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
      `}</style>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-700 z-50">
        <div
          className="h-full bg-gradient-to-r from-rose-400 to-amber-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex h-screen pt-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 overflow-y-auto p-4">
          <div className="mb-6">
            <h2 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              Ch 15: Design Patterns
            </h2>
            <p className="text-slate-400 text-xs">
              Progress: {currentSection + 1}/{sections.length}
            </p>
          </div>

          <div className="space-y-1 mb-6">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => goToSection(section.id)}
                className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm font-medium ${
                  currentSection === section.id
                    ? 'bg-rose-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700'
                }`}
              >
                <span className="mr-2">{section.icon}</span>
                {section.title}
              </button>
            ))}
          </div>

          <button
            onClick={handleReset}
            className="w-full py-2 px-3 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Progress
          </button>

          {onBack && (
            <button
              onClick={onBack}
              className="w-full mt-3 py-2 px-3 bg-rose-600 hover:bg-rose-500 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Home
            </button>
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto p-8 section-content">
            <div className="bg-white rounded-xl shadow-2xl p-8">
              <h1 className="text-4xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                <span>{sections[currentSection].icon}</span>
                {sections[currentSection].title}
              </h1>

              <CurrentComponent />

              {/* Navigation Buttons */}
              <div className="mt-12 flex gap-4 justify-between pt-8 border-t border-slate-200">
                <button
                  onClick={handlePrev}
                  disabled={currentSection === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-slate-600 text-white rounded-lg font-bold hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                  Previous
                </button>

                <div className="text-center text-slate-600 font-bold">
                  Section {currentSection + 1} of {sections.length}
                </div>

                <button
                  onClick={handleNext}
                  disabled={currentSection === sections.length - 1}
                  className="flex items-center gap-2 px-6 py-3 bg-rose-600 text-white rounded-lg font-bold hover:bg-rose-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OOPLearningCh15;
