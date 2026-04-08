import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Book, Zap, Code, Lightbulb, RotateCcw, Check, X, Star } from 'lucide-react';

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
                : 'border-slate-300 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer'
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

// ============ CHAPTER 7 SECTIONS ============

// Welcome Section
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Book className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Mastering Inheritance & Frameworks</h1>
      </div>
      <p className="text-lg text-indigo-100">
        Dive into advanced OOP design patterns that power professional software development
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Lightbulb className="w-6 h-6" />
          What You'll Learn
        </h3>
        <ul className="space-y-2 text-amber-900">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Inheritance:</strong> Building class hierarchies that share code</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Composition:</strong> Building systems from parts instead of inheritance</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Abstract Classes:</strong> Partial contracts for related classes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Interfaces:</strong> Pure contracts for unrelated classes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Frameworks:</strong> Reusable foundations for multiple applications</span>
          </li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Zap className="w-6 h-6" />
          Why It Matters
        </h3>
        <p className="text-emerald-900 mb-4">
          These concepts enable you to:
        </p>
        <ul className="space-y-2 text-emerald-900">
          <li>✓ Reduce code duplication dramatically</li>
          <li>✓ Build frameworks that work for many applications</li>
          <li>✓ Design systems that are easy to extend</li>
          <li>✓ Avoid common OOP pitfalls</li>
          <li>✓ Create professional, maintainable architectures</li>
        </ul>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <p className="text-indigo-900 text-lg">
        <strong>Building on your foundation:</strong> You already understand objects, classes, and basic inheritance. Now you'll learn how to use these concepts strategically to build large, professional systems!
      </p>
    </div>
  </div>
);

// Inheritance Revisited Section
const InheritanceRevisitedSection = () => {
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [createdBreeds, setCreatedBreeds] = useState([]);

  const breeds = [
    { name: 'GoldenRetriever', icon: '🐕', inheritedMethods: ['eat()', 'sleep()', 'bark()'], uniqueMethods: ['fetch()', 'swim()'] },
    { name: 'LhasaApso', icon: '🐩', inheritedMethods: ['eat()', 'sleep()', 'bark()'], uniqueMethods: ['guard()', 'comfort()'] },
  ];

  const handleCreateBreed = (breed) => {
    setSelectedBreed(breed.name);
    if (!createdBreeds.includes(breed.name)) {
      setCreatedBreeds([...createdBreeds, breed.name]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🐶 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Dog breeds:</strong> Golden Retrievers and Lhasa Apsos are both dogs. They share the core "dog" behaviors like eating, sleeping, and barking. But Golden Retrievers have their own special skill—they love to fetch—while Lhasa Apsos are natural guardians. They inherit general dog traits but add their own specialization.
        </p>
      </div>

      <div className="bg-slate-50 p-6 rounded-lg border-2 border-slate-200">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Interactive Dog Hierarchy</h3>
        <div className="bg-white p-6 rounded-lg border-2 border-indigo-300 mb-6">
          <div className="text-center mb-4">
            <div className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg font-bold text-lg">
              Dog (Parent Class)
            </div>
          </div>
          <div className="space-y-2 text-sm text-slate-700 bg-indigo-50 p-4 rounded mb-4">
            <div><strong>Attributes:</strong> name, breed, age</div>
            <div><strong>Methods:</strong> eat(), sleep(), bark()</div>
          </div>
          <div className="text-center text-slate-500 mb-4">↓ inherits from ↓</div>
          <div className="grid md:grid-cols-2 gap-4">
            {breeds.map((breed) => (
              <div key={breed.name} className="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-lg">
                <div className="text-center mb-3">
                  <div className="text-3xl mb-2">{breed.icon}</div>
                  <div className="font-bold text-emerald-900">{breed.name} (Child Class)</div>
                </div>
                <div className="text-sm mb-3">
                  <strong className="text-emerald-900">Inherited:</strong>
                  <div className="text-slate-700 ml-2">{breed.inheritedMethods.join(', ')}</div>
                </div>
                <div className="text-sm mb-4">
                  <strong className="text-emerald-900">Unique:</strong>
                  <div className="text-slate-700 ml-2">{breed.uniqueMethods.join(', ')}</div>
                </div>
                <button
                  onClick={() => handleCreateBreed(breed)}
                  className={`w-full py-2 px-3 rounded font-bold transition-all ${
                    selectedBreed === breed.name
                      ? 'bg-emerald-600 text-white scale-105'
                      : 'bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'
                  }`}
                >
                  Create {breed.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedBreed && (
        <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-emerald-900 mb-3">✓ {selectedBreed} Instance Created!</h4>
          <p className="text-emerald-900 mb-3">
            This {selectedBreed} object now has access to:
          </p>
          <div className="bg-white p-4 rounded space-y-2 text-slate-700">
            <p><strong>From Dog class:</strong> eat(), sleep(), bark()</p>
            <p><strong>From {selectedBreed} class:</strong> {breeds.find(b => b.name === selectedBreed)?.uniqueMethods.join(', ')}</p>
          </div>
        </div>
      )}

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Key Concept: Is-A Relationship</h3>
        <p className="text-indigo-900">
          Inheritance models an <strong>is-a relationship</strong>. A GoldenRetriever IS a Dog. A LhasaApso IS a Dog. This means every instance of the child class is also a valid instance of the parent class. They inherit all parent behaviors and can add their own.
        </p>
      </div>
    </div>
  );
};

// Inheritance Pitfalls Section
const InheritancePitfallsSection = () => {
  const [showPenguinProblem, setShowPenguinProblem] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [useBadDesign, setUseBadDesign] = useState(true);

  return (
    <div className="space-y-6">
      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-red-900 mb-2">⚠️ The Inheritance Trap</h3>
        <p className="text-red-900">
          <strong>Not every "is-a" relationship works for inheritance.</strong> The classic example: A Penguin IS a Bird, so you might inherit from Bird. But Bird has a fly() method, and penguins can't fly! This design mistake costs you dearly.
        </p>
      </div>

      {/* Penguin Problem */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-8 rounded-lg text-white">
        <h3 className="text-2xl font-bold mb-6">The Penguin Problem</h3>
        <div className="bg-slate-800 p-6 rounded-lg mb-6 font-mono text-sm overflow-x-auto">
          <div className="text-amber-300">class Bird {'{'}</div>
          <div className="ml-4 text-cyan-300">fly() {'{'}</div>
          <div className="ml-8 text-slate-400">// flap wings and go up</div>
          <div className="ml-4 text-cyan-300">{'}'}</div>
          <div className="text-amber-300">{'}'}</div>
          <div className="mt-4 text-amber-300">class Penguin extends Bird {'{'}</div>
          <div className="ml-4 text-slate-400">// Penguin inherits fly()... but PENGUINS CAN'T FLY!</div>
          <div className="text-amber-300">{'}'}</div>
        </div>

        <button
          onClick={() => setShowPenguinProblem(!showPenguinProblem)}
          className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all"
        >
          {showPenguinProblem ? '✓ See the Problem' : 'Create Penguin & Call fly()'}
        </button>

        {showPenguinProblem && (
          <div className="mt-4 p-4 bg-red-100 border-2 border-red-600 rounded-lg text-red-900">
            <div className="text-xl mb-2">🐧 penguin.fly()</div>
            <div className="animate-bounce">
              Penguin waving flippers desperately... ❌ ERROR! Penguins don't fly!
            </div>
          </div>
        )}
      </div>

      {/* Solution */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-slate-900">✅ The Solution: Refactor the Hierarchy</h3>
        <button
          onClick={() => setUseBadDesign(!useBadDesign)}
          className="px-4 py-2 bg-indigo-600 text-white rounded font-bold hover:bg-indigo-700"
        >
          {useBadDesign ? 'Show Good Design' : 'Show Bad Design'}
        </button>

        <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-8 rounded-lg text-white">
          {useBadDesign ? (
            <>
              <h4 className="text-xl font-bold text-red-300 mb-4">❌ BAD: Bird → Penguin</h4>
              <div className="bg-slate-800 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-amber-300">Bird</div>
                <div className="ml-4 text-slate-400">├─ fly() ← Problem!</div>
                <div className="text-amber-300">└─ Penguin</div>
              </div>
              <p className="text-slate-300 mt-4">Problem: Penguin inherits fly() but can't use it properly.</p>
            </>
          ) : (
            <>
              <h4 className="text-xl font-bold text-emerald-300 mb-4">✓ GOOD: Bird → FlyingBird/SwimmingBird</h4>
              <div className="bg-slate-800 p-6 rounded-lg font-mono text-sm overflow-x-auto">
                <div className="text-amber-300">Bird</div>
                <div className="ml-4 text-amber-300">├─ FlyingBird</div>
                <div className="ml-8 text-slate-400">├─ fly()</div>
                <div className="ml-8 text-slate-400">└─ Eagle, Sparrow</div>
                <div className="ml-4 text-amber-300">└─ SwimmingBird</div>
                <div className="ml-8 text-slate-400">├─ swim()</div>
                <div className="ml-8 text-slate-400">└─ Penguin, Duck</div>
              </div>
              <p className="text-slate-300 mt-4">Better: Each subclass has methods that make sense for it.</p>
            </>
          )}
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <h3 className="font-bold text-red-900 mb-2">⚠️ Inheritance Pitfall Lesson</h3>
        <ul className="space-y-2 text-red-900">
          <li><strong>Check all methods:</strong> Will EVERY child class inherit all parent methods?</li>
          <li><strong>The "is-a" test:</strong> Just because A "is-a" B doesn't mean inheritance is correct. Can A do everything B does?</li>
          <li><strong>Better approach:</strong> Create intermediate classes that represent meaningful categories.</li>
        </ul>
      </div>
    </div>
  );
};

// Composition Deep Dive Section
const CompositionDeepDiveSection = () => {
  const [selectedParts, setSelectedParts] = useState([]);

  const parts = [
    { name: 'Engine', icon: '⚙️', color: 'from-orange-400 to-red-500' },
    { name: 'SteeringWheel', icon: '🔄', color: 'from-blue-400 to-blue-600' },
    { name: 'Stereo', icon: '🎵', color: 'from-purple-400 to-pink-500' },
    { name: 'Doors', icon: '🚪', color: 'from-gray-400 to-gray-600' },
  ];

  const togglePart = (partName) => {
    if (selectedParts.includes(partName)) {
      setSelectedParts(selectedParts.filter(p => p !== partName));
    } else {
      setSelectedParts([...selectedParts, partName]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🏗️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building a car:</strong> A car doesn't "IS" an engine. Instead, a car CONTAINS (HAS) an engine, a steering wheel, doors, and a stereo. You buy parts from different manufacturers and assemble them. This is composition—building complex objects from simpler parts.
        </p>
      </div>

      <div className="bg-slate-50 p-6 rounded-lg border-2 border-slate-200">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interactive Car Builder</h3>
        <div className="bg-white p-8 rounded-lg border-4 border-slate-300 mb-6">
          <div className="flex flex-col items-center gap-4">
            {/* Car outline */}
            <div className="text-6xl mb-4">🚗</div>

            {/* Car composition visualization */}
            <div className="bg-slate-100 p-6 rounded-lg w-full">
              <p className="text-center font-bold text-slate-900 mb-4">Car Composition:</p>
              {selectedParts.length === 0 ? (
                <p className="text-center text-slate-500">Click parts below to build your car</p>
              ) : (
                <div className="space-y-2">
                  {selectedParts.map(part => (
                    <div key={part} className="text-slate-700 flex items-center gap-2">
                      <Check className="w-5 h-5 text-emerald-600" />
                      <strong>{part}</strong>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Part buttons */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {parts.map(part => (
            <button
              key={part.name}
              onClick={() => togglePart(part.name)}
              className={`p-4 rounded-lg font-bold transition-all transform hover:scale-105 text-white ${
                selectedParts.includes(part.name)
                  ? `bg-gradient-to-r ${part.color} shadow-lg scale-105`
                  : `bg-gray-300 opacity-50`
              }`}
            >
              <div className="text-2xl mb-2">{part.icon}</div>
              <div>{part.name}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Key Concept: Has-A Relationship</h3>
        <p className="text-indigo-900">
          Composition models a <strong>has-a relationship</strong>. A Car HAS an Engine, HAS Doors, HAS a SteeringWheel. Each part is a separate object that the car contains. The car doesn't inherit from Engine—it uses an Engine object.
        </p>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Benefits of Composition</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Flexibility:</strong> Swap parts without rewriting the car</li>
          <li><strong>Reusability:</strong> Use the same Engine in different vehicles</li>
          <li><strong>Clarity:</strong> Obvious what belongs to what</li>
          <li><strong>No hierarchy issues:</strong> No "is-a" logic problems</li>
        </ul>
      </div>
    </div>
  );
};

// Inheritance vs Composition Section
const InheritanceVsCompositionSection = () => {
  const [showInheritance, setShowInheritance] = useState(true);

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">⚖️ Choosing the Right Approach</h3>
        <p className="text-indigo-900">
          <strong>Both inheritance and composition have their place.</strong> The key is understanding when to use each one. Let's compare two approaches to the same problem.
        </p>
      </div>

      <div className="flex gap-4 mb-6 justify-center">
        <button
          onClick={() => setShowInheritance(true)}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            showInheritance
              ? 'bg-red-600 text-white scale-105'
              : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
          }`}
        >
          ❌ Inheritance Approach
        </button>
        <button
          onClick={() => setShowInheritance(false)}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            !showInheritance
              ? 'bg-emerald-600 text-white scale-105'
              : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
          }`}
        >
          ✓ Composition Approach
        </button>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        {showInheritance ? (
          <>
            <h3 className="text-2xl font-bold text-red-900 mb-6 text-center">❌ The Inheritance Problem</h3>
            <div className="bg-red-50 p-6 rounded-lg mb-6 font-mono text-sm overflow-x-auto">
              <div className="text-red-600 mb-2">// Bad Design:</div>
              <div className="text-amber-700">class Rectangle {'{'}</div>
              <div className="ml-4 text-cyan-700">width, height</div>
              <div className="text-amber-700">{'}'}</div>
              <div className="mt-4 text-amber-700">class Window extends Rectangle {'{'}</div>
              <div className="ml-4 text-slate-600">// Window IS-A Rectangle?</div>
              <div className="ml-4 text-slate-600">// Not really... window HAS a rectangle...</div>
              <div className="text-amber-700">{'}'}</div>
            </div>
            <div className="bg-red-100 p-4 rounded-lg text-red-900">
              <p><strong>Problems:</strong></p>
              <ul className="ml-4 mt-2 space-y-1">
                <li>• Window IS-A Rectangle is logically wrong</li>
                <li>• Window will inherit 2D drawing methods it doesn't need</li>
                <li>• Adding window-specific behavior breaks the is-a contract</li>
                <li>• Hard to change if window semantics change</li>
              </ul>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 text-center">✓ The Composition Solution</h3>
            <div className="bg-emerald-50 p-6 rounded-lg mb-6 font-mono text-sm overflow-x-auto">
              <div className="text-emerald-600 mb-2">// Good Design:</div>
              <div className="text-amber-700">class Window {'{'}</div>
              <div className="ml-4 text-cyan-700">Rectangle frame;</div>
              <div className="ml-4 text-cyan-700">// Window HAS a Rectangle</div>
              <div className="text-amber-700">{'}'}</div>
            </div>
            <div className="bg-emerald-100 p-4 rounded-lg text-emerald-900">
              <p><strong>Benefits:</strong></p>
              <ul className="ml-4 mt-2 space-y-1">
                <li>✓ Window HAS a Rectangle makes sense</li>
                <li>✓ Window can delegate to its Rectangle as needed</li>
                <li>✓ Easy to add window-specific behavior</li>
                <li>✓ Can swap Rectangle for Circle frame if needed</li>
              </ul>
            </div>
          </>
        )}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">🎯 Design Guideline</h3>
        <p className="text-emerald-900 text-lg font-bold mb-3">
          "Favor composition over inheritance"
        </p>
        <p className="text-emerald-900">
          This is advice from many OO experts. Use inheritance only when you have a TRUE is-a relationship. Most of the time, composition is clearer and more flexible.
        </p>
      </div>
    </div>
  );
};

// Polymorphism in Action Section
const PolymorphismInActionSection = () => {
  const [shapes, setShapes] = useState(['Circle']);
  const [messages, setMessages] = useState(['Circle: I am drawing a circle ⭕']);

  const handleDrawShape = (shape) => {
    setShapes([...shapes, shape]);
    const shapeMessages = {
      'Circle': 'Circle: I am drawing a circle ⭕',
      'Rectangle': 'Rectangle: I am drawing a rectangle ▭',
      'Star': 'Star: I am drawing a star ⭐',
      'Triangle': 'Triangle: I am drawing a triangle △',
    };
    setMessages([...messages, shapeMessages[shape]]);
  };

  const handleReset = () => {
    setShapes(['Circle']);
    setMessages(['Circle: I am drawing a circle ⭕']);
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">🎨 The Power of Polymorphism</h3>
        <p className="text-indigo-900">
          <strong>Polymorphism:</strong> "Many forms" — One method call, many implementations. You call draw() on any Shape, and each shape knows how to draw itself. Add new shapes without changing existing code!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interactive Shape Canvas</h3>

        {/* Canvas showing shapes */}
        <div className="bg-gradient-to-br from-slate-100 to-slate-200 p-8 rounded-lg mb-6 min-h-64 flex flex-wrap gap-4 items-center justify-center content-start">
          {shapes.length === 0 ? (
            <p className="text-slate-500 text-center w-full">Canvas is empty. Click shapes below to draw!</p>
          ) : (
            shapes.map((shape, idx) => {
              const shapeEmojis = {
                'Circle': '⭕',
                'Rectangle': '▭',
                'Star': '⭐',
                'Triangle': '△',
              };
              return (
                <div key={idx} className="text-5xl animate-pulse">
                  {shapeEmojis[shape]}
                </div>
              );
            })
          )}
        </div>

        {/* Messages */}
        <div className="bg-blue-50 border-2 border-blue-300 p-4 rounded-lg mb-6 max-h-40 overflow-y-auto">
          {messages.map((msg, idx) => (
            <div key={idx} className="text-blue-900 font-mono text-sm mb-1">
              {msg}
            </div>
          ))}
        </div>

        {/* Shape buttons */}
        <div className="grid md:grid-cols-4 gap-3 mb-4">
          {['Circle', 'Rectangle', 'Star', 'Triangle'].map(shape => (
            <button
              key={shape}
              onClick={() => handleDrawShape(shape)}
              className="py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all transform hover:scale-105"
            >
              Draw {shape}
            </button>
          ))}
        </div>

        <button
          onClick={handleReset}
          className="w-full py-2 px-3 bg-slate-400 hover:bg-slate-500 text-white rounded-lg font-bold transition-all"
        >
          Clear Canvas
        </button>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Polymorphism Power</h3>
        <p className="text-emerald-900 mb-3">
          <strong>The magic:</strong> You can add a Triangle shape without touching the drawing code. Everything that calls draw() works with it automatically!
        </p>
        <div className="bg-white p-3 rounded font-mono text-sm text-slate-700 overflow-x-auto">
          <div>void drawAllShapes(Shape[] shapes) {'{'}</div>
          <div className="ml-4">for (Shape s : shapes) s.draw();</div>
          <div className="ml-4">// Each shape knows how to draw itself!</div>
          <div>{'}'}</div>
        </div>
      </div>
    </div>
  );
};

// Quiz 1 Section
const Quiz1Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'What does "is-a" relationship mean in inheritance?',
      options: [
        'A subclass contains instances of the parent class',
        'A subclass can use methods of the parent class',
        'A subclass IS a specialized version of the parent class',
        'A subclass prevents inheritance',
      ],
      correctAnswer: 2,
      explanation: 'Is-a means the child is a type of the parent. GoldenRetriever is a Dog. This justifies inheritance.',
    },
    {
      id: 1,
      text: 'Why is the Penguin-Bird inheritance a bad design?',
      options: [
        'Penguins are not real birds',
        'Penguin inherits fly() but cannot actually fly',
        'Birds cannot swim',
        'Inheritance is always wrong',
      ],
      correctAnswer: 1,
      explanation: 'Although Penguin is-a Bird biologically, the inheritance chain breaks because Penguin cannot implement the fly() behavior that Bird requires.',
    },
    {
      id: 2,
      text: 'What is a "has-a" relationship?',
      options: [
        'A child class inherits from a parent class',
        'An object contains other objects as parts',
        'A class implements an interface',
        'A method calls another method',
      ],
      correctAnswer: 1,
      explanation: 'Has-a (composition) means one object contains instances of other objects. A Car HAS an Engine.',
    },
    {
      id: 3,
      text: 'When should you prefer composition over inheritance?',
      options: [
        'Never—inheritance is always better',
        'Only when there is no is-a relationship',
        'Always—composition is always better',
        'When you need to share code between unrelated classes',
      ],
      correctAnswer: 1,
      explanation: 'Composition is often better when there is no clear is-a relationship. It provides more flexibility.',
    },
    {
      id: 4,
      text: 'What does polymorphism allow you to do?',
      options: [
        'Call methods on different classes using the same interface',
        'Inherit from multiple classes at once',
        'Hide private variables from subclasses',
        'Prevent method overriding',
      ],
      correctAnswer: 0,
      explanation: 'Polymorphism lets different objects respond to the same method call with their own implementations.',
    },
  ];

  const handleAnswer = (questionId, answerIdx) => {
    const newAnswers = { ...answers, [questionId]: answerIdx };
    setAnswers(newAnswers);

    if (Object.keys(newAnswers).length === questions.length) {
      const correctCount = questions.filter((q) => newAnswers[q.id] === q.correctAnswer).length;
      setScore(Math.round((correctCount / questions.length) * 100));
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 rounded-lg">
        <h2 className="text-3xl font-bold mb-2">📝 Chapter 7 Quiz</h2>
        <p>Test your understanding of inheritance, composition, and polymorphism</p>
      </div>

      {score !== null && <Confetti show={score >= 80} />}

      <div className="space-y-6">
        {questions.map((question) => (
          <div key={question.id} className="bg-white p-6 rounded-lg border-l-4 border-indigo-600">
            <QuizQuestion
              question={question}
              onAnswer={(answerIdx) => handleAnswer(question.id, answerIdx)}
              answered={answers[question.id] !== undefined}
              selectedAnswer={answers[question.id]}
            />
          </div>
        ))}
      </div>

      {score !== null && (
        <div className={`p-8 rounded-lg text-center border-2 ${score >= 80 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-6xl font-bold mb-4">{score >= 80 ? '🎉' : '👍'}</div>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 80 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && 'Perfect understanding of Chapter 7 concepts!'}
            {score >= 80 && score < 90 && 'Excellent grasp of inheritance and composition!'}
            {score < 80 && 'Good effort! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// ============ CHAPTER 8 SECTIONS ============

// Frameworks Intro Section
const FrameworksIntroSection = () => {
  const [activeApp, setActiveApp] = useState('Word');

  const apps = {
    Word: { color: 'from-blue-500 to-blue-700', icon: '📄', content: 'Document Editor' },
    PowerPoint: { color: 'from-orange-500 to-orange-700', icon: '📊', content: 'Presentation Maker' },
    Excel: { color: 'from-green-500 to-green-700', icon: '📈', content: 'Spreadsheet Tool' },
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🏛️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Microsoft Office:</strong> Word, PowerPoint, and Excel all share the same File menu, Edit menu, formatting toolbar, and status bar. They follow the same "Office Framework" design. You just plug in different content—documents, presentations, or spreadsheets.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">The Office Framework</h3>

        {/* Shared Framework */}
        <div className="bg-gradient-to-r from-slate-700 to-slate-900 text-white p-4 rounded-lg mb-4">
          <div className="grid grid-cols-4 gap-2 text-xs font-bold text-center">
            <div className="bg-slate-600 p-2 rounded">📁 File</div>
            <div className="bg-slate-600 p-2 rounded">✏️ Edit</div>
            <div className="bg-slate-600 p-2 rounded">👁️ View</div>
            <div className="bg-slate-600 p-2 rounded">⚙️ Tools</div>
          </div>
          <p className="text-xs text-slate-300 mt-2 text-center">← Shared Framework (every app has these) →</p>
        </div>

        {/* App tabs */}
        <div className="flex gap-2 mb-6">
          {Object.keys(apps).map(appName => (
            <button
              key={appName}
              onClick={() => setActiveApp(appName)}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeApp === appName
                  ? `bg-gradient-to-r ${apps[appName].color} text-white scale-105`
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              {apps[appName].icon} {appName}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div className={`bg-gradient-to-r ${apps[activeApp].color} text-white p-8 rounded-lg text-center min-h-32 flex items-center justify-center`}>
          <div>
            <div className="text-6xl mb-4">{apps[activeApp].icon}</div>
            <div className="text-2xl font-bold">{apps[activeApp].content}</div>
            <p className="text-sm mt-2 opacity-75">Different content, same framework</p>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Benefits of Frameworks</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Consistency:</strong> All Office apps have the same menus and toolbar</li>
          <li><strong>Reliable Code:</strong> Framework is tested once, all apps benefit</li>
          <li><strong>Development Speed:</strong> Developers focus on app logic, not UI/menus</li>
          <li><strong>User Familiarity:</strong> Users learn once, apply everywhere</li>
        </ul>
      </div>
    </div>
  );
};

// Contracts Section
const ContractsSection = () => {
  const [showImplementation, setShowImplementation] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📜 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A business contract:</strong> When you hire a contractor to build a house, the contract specifies WHAT you'll get—foundation, walls, roof, plumbing, electrical. The contractor decides HOW to build it, but the contract guarantees WHAT you'll receive.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-indigo-900 mb-3">In Object-Oriented Design</h3>
        <p className="text-indigo-900 mb-3">
          <strong>Contracts work the same way:</strong> An abstract class or interface specifies WHAT methods a class MUST implement. The class decides HOW to implement them. Anyone using that class knows what methods are available—they have a contract!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Contract Example</h3>

        <div className="bg-amber-100 border-2 border-amber-600 p-6 rounded-lg mb-6">
          <div className="font-bold text-amber-900 mb-4 text-lg">📋 House Contract (Interface)</div>
          <div className="bg-white p-4 rounded font-mono text-sm space-y-2 text-slate-700">
            <div className="text-amber-700">interface House {'{'}</div>
            <div className="ml-4 text-cyan-700">buildFoundation()</div>
            <div className="ml-4 text-cyan-700">buildWalls()</div>
            <div className="ml-4 text-cyan-700">buildRoof()</div>
            <div className="ml-4 text-cyan-700">installPlumbing()</div>
            <div className="ml-4 text-cyan-700">installElectrical()</div>
            <div className="text-amber-700">{'}'}</div>
          </div>
          <p className="text-sm text-amber-900 mt-3">MUST implement all 5 methods—this is the contract!</p>
        </div>

        <button
          onClick={() => setShowImplementation(!showImplementation)}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold transition-all mb-6"
        >
          {showImplementation ? 'Hide' : 'Show'} Implementation
        </button>

        {showImplementation && (
          <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg">
            <div className="font-bold text-emerald-900 mb-4 text-lg">🏗️ Contractor Implementation</div>
            <div className="bg-white p-4 rounded font-mono text-sm space-y-2 text-slate-700 overflow-x-auto">
              <div className="text-emerald-700">class Contractor implements House {'{'}</div>
              <div className="ml-4 text-cyan-700">buildFoundation() {'{'}</div>
              <div className="ml-8 text-slate-600">// concrete mixture, excavation, rebar...</div>
              <div className="ml-4 text-cyan-700">{'}'}</div>
              <div className="ml-4 text-slate-600">// Other methods...</div>
              <div className="text-emerald-700">{'}'}</div>
            </div>
            <p className="text-sm text-emerald-900 mt-3">Contractor "signs" the contract by implementing ALL required methods.</p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 The Power of Contracts</h3>
        <p className="text-indigo-900">
          Contracts enforce consistency. Anyone can verify that a class implements the required interface. The compiler checks this—you can't claim to follow a contract without implementing all required methods!
        </p>
      </div>
    </div>
  );
};

// Abstract Classes Section
const AbstractClassesSection = () => {
  const [showConcreteClasses, setShowConcreteClasses] = useState(false);
  const [createdShape, setCreatedShape] = useState(null);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🎭 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>"Draw me a shape":</strong> That's too vague! You can't draw "a shape" without knowing which shape. But "draw me a circle" is concrete. An abstract class is like the concept of "shape"—useful for organizing ideas, but you can't create a "shape" object directly.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Shape Class Hierarchy</h3>

        {/* Abstract class */}
        <div className="bg-slate-300 opacity-60 p-6 rounded-lg border-4 border-slate-400 mb-6 text-center">
          <div className="text-2xl font-bold text-slate-700 mb-2">❌ Shape (Abstract)</div>
          <p className="text-slate-700 font-bold mb-2">Can't create: <code>new Shape()</code></p>
          <div className="bg-white p-3 rounded text-left font-mono text-xs space-y-1 text-slate-700">
            <div className="text-slate-600">abstract void draw()</div>
            <div className="text-slate-600">float getArea()</div>
          </div>
        </div>

        <p className="text-center text-slate-600 mb-6">↓ Can be inherited by ↓</p>

        {/* Concrete classes */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div className="bg-emerald-100 border-4 border-emerald-600 p-6 rounded-lg">
            <div className="text-2xl font-bold text-emerald-900 mb-2">✓ Circle</div>
            <p className="text-emerald-900 font-bold mb-3">Concrete! Can create instances</p>
            <div className="bg-white p-3 rounded text-left font-mono text-xs space-y-1 text-slate-700 mb-4">
              <div className="text-emerald-700">void draw() {'{'}</div>
              <div className="ml-4 text-slate-600">// draws circle</div>
              <div className="text-emerald-700">{'}'}</div>
            </div>
            <button
              onClick={() => setCreatedShape('Circle')}
              className={`w-full py-2 px-3 rounded font-bold transition-all ${
                createdShape === 'Circle'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50'
              }`}
            >
              Create Circle
            </button>
          </div>

          <div className="bg-blue-100 border-4 border-blue-600 p-6 rounded-lg">
            <div className="text-2xl font-bold text-blue-900 mb-2">✓ Rectangle</div>
            <p className="text-blue-900 font-bold mb-3">Concrete! Can create instances</p>
            <div className="bg-white p-3 rounded text-left font-mono text-xs space-y-1 text-slate-700 mb-4">
              <div className="text-blue-700">void draw() {'{'}</div>
              <div className="ml-4 text-slate-600">// draws rectangle</div>
              <div className="text-blue-700">{'}'}</div>
            </div>
            <button
              onClick={() => setCreatedShape('Rectangle')}
              className={`w-full py-2 px-3 rounded font-bold transition-all ${
                createdShape === 'Rectangle'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
              }`}
            >
              Create Rectangle
            </button>
          </div>
        </div>

        {createdShape && (
          <div className="bg-indigo-100 border-2 border-indigo-600 p-4 rounded-lg">
            <p className="text-indigo-900 font-bold">✓ {createdShape} instance created!</p>
            <p className="text-indigo-900">This {createdShape} can call draw() and getArea().</p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Key Points About Abstract Classes</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Can't instantiate:</strong> You can't create "new Shape()"</li>
          <li><strong>Enforce implementation:</strong> Subclasses MUST implement abstract methods</li>
          <li><strong>Can have concrete methods:</strong> Shape can have getArea() with a real implementation</li>
          <li><strong>Share code:</strong> Subclasses inherit both concrete and abstract methods</li>
        </ul>
      </div>
    </div>
  );
};

// Interfaces Section
const InterfacesSection = () => {
  const [activeClass, setActiveClass] = useState('Dog');

  const classes = {
    Dog: {
      color: 'from-amber-400 to-amber-600',
      icon: '🐕',
      methods: 'getName(), setName()',
      description: 'A dog that is Nameable',
    },
    Planet: {
      color: 'from-blue-400 to-blue-600',
      icon: '🌍',
      methods: 'getName(), setName()',
      description: 'A planet that is Nameable',
    },
    Car: {
      color: 'from-red-400 to-red-600',
      icon: '🚗',
      methods: 'getName(), setName()',
      description: 'A car that is Nameable',
    },
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔌 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>USB port:</strong> Any device that follows the USB interface can plug in—mouse, keyboard, phone charger, flash drive. They do completely different things, but they all follow the same electrical and data connection standard. The USB port doesn't care WHAT the device is, just that it speaks USB.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-indigo-900 mb-2">Key Difference: Interface vs Abstract Class</h3>
        <p className="text-indigo-900">
          <strong>Interface:</strong> Pure contract. ZERO implementation. No shared code. Unrelated classes can implement it.
        </p>
        <p className="text-indigo-900 mt-2">
          <strong>Abstract Class:</strong> Partial contract. CAN have shared implementation. For related classes that should share some behavior.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">The Nameable Interface</h3>

        <div className="bg-purple-100 border-2 border-purple-600 p-6 rounded-lg mb-6">
          <div className="font-bold text-purple-900 mb-3 text-lg">📜 interface Nameable</div>
          <div className="bg-white p-4 rounded font-mono text-sm space-y-1 text-slate-700">
            <div className="text-purple-700">interface Nameable {'{'}</div>
            <div className="ml-4 text-cyan-700">String getName()</div>
            <div className="ml-4 text-cyan-700">void setName(String name)</div>
            <div className="text-purple-700">{'}'}</div>
          </div>
          <p className="text-sm text-purple-900 mt-3">Pure contract—no implementation, just promises</p>
        </div>

        {/* Class selector */}
        <div className="flex gap-2 mb-6">
          {Object.keys(classes).map(className => (
            <button
              key={className}
              onClick={() => setActiveClass(className)}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeClass === className
                  ? `bg-gradient-to-r ${classes[className].color} text-white scale-105`
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              {classes[className].icon} {className}
            </button>
          ))}
        </div>

        {/* Selected class */}
        <div className={`bg-gradient-to-r ${classes[activeClass].color} text-white p-6 rounded-lg`}>
          <div className="text-2xl font-bold mb-2">{classes[activeClass].icon} {activeClass}</div>
          <p className="mb-4">{classes[activeClass].description}</p>
          <div className="bg-white bg-opacity-20 p-4 rounded font-mono text-sm">
            <div className="mb-2">// Implements Nameable contract</div>
            <div className="text-yellow-200">getName() {'{'}</div>
            <div className="ml-4">return this.name</div>
            <div className="text-yellow-200">{'}'}</div>
            <div className="mt-2 text-yellow-200">setName(name) {'{'}</div>
            <div className="ml-4">this.name = name</div>
            <div className="text-yellow-200">{'}'}</div>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Interface Power</h3>
        <p className="text-emerald-900">
          Dog, Planet, and Car are completely unrelated. They don't share behavior or code. But they can ALL implement Nameable. This is the power of interfaces—they connect unrelated classes through a common contract.
        </p>
      </div>
    </div>
  );
};

// Tying Together Section
const TyingTogetherSection = () => {
  const [highlightedRelationship, setHighlightedRelationship] = useState(null);

  const relationships = [
    {
      id: 'inheritance',
      name: 'Inheritance (Is-A)',
      description: 'Dog extends Mammal—Dog IS a Mammal',
      icon: '→',
      color: 'from-blue-400 to-blue-600',
    },
    {
      id: 'interface',
      name: 'Interface (Contract)',
      description: 'Dog implements Nameable—Dog follows the Nameable contract',
      icon: '⟿',
      color: 'from-purple-400 to-purple-600',
    },
    {
      id: 'composition',
      name: 'Composition (Has-A)',
      description: 'Dog has a Head—Head is a part of Dog',
      icon: '◊',
      color: 'from-orange-400 to-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">🔗 Bringing It All Together</h3>
        <p className="text-indigo-900">
          <strong>The Dog example:</strong> Let's see how inheritance, interfaces, and composition work together in a single design.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dog Class Design</h3>

        {/* UML-style diagram */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {/* Mammal */}
          <div className="bg-blue-100 border-2 border-blue-600 p-4 rounded-lg">
            <div className="font-bold text-blue-900 text-center mb-2">Mammal</div>
            <div className="text-xs text-blue-900">
              <div>- hasHair: bool</div>
              <div>+ eat()</div>
              <div>+ sleep()</div>
            </div>
          </div>

          {/* Nameable Interface */}
          <div className="bg-purple-100 border-2 border-purple-600 p-4 rounded-lg">
            <div className="font-bold text-purple-900 text-center mb-2">«interface»</div>
            <div className="font-bold text-purple-900 text-center mb-2">Nameable</div>
            <div className="text-xs text-purple-900">
              <div>+ getName()</div>
              <div>+ setName()</div>
            </div>
          </div>

          {/* Head (composition) */}
          <div className="bg-orange-100 border-2 border-orange-600 p-4 rounded-lg">
            <div className="font-bold text-orange-900 text-center mb-2">Head</div>
            <div className="text-xs text-orange-900">
              <div>- eyes: int</div>
              <div>- ears: int</div>
              <div>+ hear()</div>
            </div>
          </div>
        </div>

        {/* Dog class in center */}
        <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 text-white p-6 rounded-lg text-center mb-8">
          <div className="text-3xl font-bold">🐕 Dog</div>
          <p className="mt-2 text-sm">Brings it all together</p>
        </div>

        {/* Relationships */}
        <div className="grid md:grid-cols-3 gap-4">
          {relationships.map(rel => (
            <button
              key={rel.id}
              onClick={() => setHighlightedRelationship(highlightedRelationship === rel.id ? null : rel.id)}
              className={`p-4 rounded-lg transition-all transform hover:scale-105 ${
                highlightedRelationship === rel.id
                  ? `bg-gradient-to-r ${rel.color} text-white border-2 border-white`
                  : 'bg-gray-200 text-gray-800 border-2 border-gray-400'
              }`}
            >
              <div className="text-2xl mb-2">{rel.icon}</div>
              <div className="font-bold text-sm mb-2">{rel.name}</div>
              <p className="text-xs">{rel.description}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Three Ways to Build Objects</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Inheritance (Is-A):</strong> Dog extends Mammal—share common behavior</li>
          <li><strong>Interfaces (Contracts):</strong> Dog implements Nameable—follow a standard</li>
          <li><strong>Composition (Has-A):</strong> Dog has a Head—combine parts into a whole</li>
        </ul>
      </div>
    </div>
  );
};

// E-Business Example Section
const EBusinessExampleSection = () => {
  const [useFramework, setUseFramework] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🍕 Real-World Business Scenario</h3>
        <p className="text-amber-900">
          <strong>Papa's Pizza and Dad's Donuts</strong> both need web shops to sell online. They have similar needs: product catalog, shopping cart, checkout, customer management. Should they each build from scratch, or share a framework?
        </p>
      </div>

      <div className="flex gap-4 mb-6 justify-center">
        <button
          onClick={() => setUseFramework(false)}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            !useFramework
              ? 'bg-red-600 text-white scale-105'
              : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
          }`}
        >
          ❌ No Reuse (Separate Codebases)
        </button>
        <button
          onClick={() => setUseFramework(true)}
          className={`px-6 py-3 rounded-lg font-bold transition-all ${
            useFramework
              ? 'bg-emerald-600 text-white scale-105'
              : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
          }`}
        >
          ✓ Framework Reuse
        </button>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        {!useFramework ? (
          <>
            <h3 className="text-2xl font-bold text-red-900 mb-6 text-center">❌ Without Framework Reuse</h3>
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-red-50 border-2 border-red-600 p-6 rounded-lg">
                <div className="text-2xl font-bold text-red-900 mb-4">🍕 Papa's Pizza</div>
                <div className="space-y-2 text-sm text-red-900 mb-4">
                  <div>✓ Menu system</div>
                  <div>✓ Shopping cart</div>
                  <div>✓ Customer DB</div>
                  <div>✓ Payment gateway</div>
                  <div className="mt-2 pt-2 border-t border-red-300">
                    <strong>Codebase v2.01</strong>
                  </div>
                </div>
              </div>

              <div className="bg-orange-50 border-2 border-orange-600 p-6 rounded-lg">
                <div className="text-2xl font-bold text-orange-900 mb-4">🍩 Dad's Donuts</div>
                <div className="space-y-2 text-sm text-orange-900 mb-4">
                  <div>✓ Menu system</div>
                  <div>✓ Shopping cart</div>
                  <div>✓ Customer DB</div>
                  <div>✓ Payment gateway</div>
                  <div className="mt-2 pt-2 border-t border-orange-300">
                    <strong>Codebase v2.01</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-red-100 border-2 border-red-600 p-6 rounded-lg">
              <p className="text-red-900 font-bold mb-3">❌ Problem: Duplicate Code</p>
              <p className="text-red-900 text-sm mb-3">
                Both shops implement shopping cart, customer management, and payment processing independently. When a bug is discovered in the payment logic:
              </p>
              <div className="bg-white p-3 rounded text-xs text-red-900 font-mono">
                <div className="text-red-600">Papa's Pizza: Fix bug → v2.02papa</div>
                <div className="text-orange-600">Dad's Donuts: Still has bug → v2.01dad ✗</div>
                <div className="mt-2 text-slate-600">Maintenance nightmare! Codebases diverge.</div>
              </div>
            </div>
          </>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 text-center">✓ With Framework Reuse</h3>
            <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg mb-6">
              <div className="font-bold text-emerald-900 mb-4">Shared e-Shop Framework</div>
              <div className="bg-white p-4 rounded font-mono text-xs space-y-1 text-slate-700">
                <div className="text-emerald-700">abstract class Shop {'{'}</div>
                <div className="ml-4 text-cyan-700">displayMenu()</div>
                <div className="ml-4 text-cyan-700">addToCart()</div>
                <div className="ml-4 text-cyan-700">checkout()</div>
                <div className="ml-4 text-slate-600">abstract String getProductType()</div>
                <div className="text-emerald-700">{'}'}</div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-red-50 border-2 border-red-600 p-4 rounded-lg text-center">
                <div className="font-bold text-red-900 mb-2">PizzaShop</div>
                <p className="text-xs text-red-900 mb-2">extends Shop</p>
                <div className="text-sm text-red-900">
                  <div>getProductType()</div>
                  <div>→ "Pizza"</div>
                </div>
              </div>

              <div className="bg-orange-50 border-2 border-orange-600 p-4 rounded-lg text-center">
                <div className="font-bold text-orange-900 mb-2">DonutShop</div>
                <p className="text-xs text-orange-900 mb-2">extends Shop</p>
                <div className="text-sm text-orange-900">
                  <div>getProductType()</div>
                  <div>→ "Donut"</div>
                </div>
              </div>

              <div className="bg-indigo-50 border-2 border-indigo-600 p-4 rounded-lg text-center">
                <div className="font-bold text-indigo-900 mb-2">GroceryShop</div>
                <p className="text-xs text-indigo-900 mb-2">extends Shop</p>
                <div className="text-sm text-indigo-900">
                  <div>getProductType()</div>
                  <div>→ "Grocery"</div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg">
              <p className="text-emerald-900 font-bold mb-3">✓ Benefit: Single Codebase</p>
              <p className="text-emerald-900 text-sm mb-3">
                Fix a bug once in the Shop framework, and ALL shops benefit automatically:
              </p>
              <div className="bg-white p-3 rounded text-xs text-emerald-900 font-mono">
                <div className="text-emerald-700">Bug discovered in checkout() → fix in Shop</div>
                <div className="text-emerald-700">All shops (Pizza, Donut, Grocery) automatically fixed! ✓</div>
                <div className="mt-2 text-slate-600">One codebase, unlimited implementations.</div>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Framework Benefits</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Reduced Duplication:</strong> Write once, use everywhere</li>
          <li><strong>Easier Maintenance:</strong> Fix bugs in one place</li>
          <li><strong>Consistency:</strong> All apps follow the same patterns</li>
          <li><strong>Faster Development:</strong> Focus on business logic, not infrastructure</li>
        </ul>
      </div>
    </div>
  );
};

// Quiz 2 Section
const Quiz2Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'What is a framework?',
      options: [
        'A complete application ready to use',
        'A reusable foundation of code that multiple applications can build on',
        'A tool for debugging code',
        'A way to avoid writing any code',
      ],
      correctAnswer: 1,
      explanation: 'A framework provides a standardized foundation. Different applications (Pizza Shop, Donut Shop) build on the same Shop framework.',
    },
    {
      id: 1,
      text: 'What is the key difference between abstract classes and interfaces?',
      options: [
        'Abstract classes are for inheritance; interfaces are for composition',
        'Abstract classes can have shared implementation; interfaces are pure contracts',
        'Interfaces are faster than abstract classes',
        'You can create instances of abstract classes',
      ],
      correctAnswer: 1,
      explanation: 'Abstract classes can share behavior among related classes. Interfaces enforce a contract with no shared implementation.',
    },
    {
      id: 2,
      text: 'In the Nameable interface example, why can Dog, Planet, and Car all implement it?',
      options: [
        'They are related through inheritance',
        'They share the same parent class',
        'Interfaces define a contract that unrelated classes can follow independently',
        'They are all in the same package',
      ],
      correctAnswer: 2,
      explanation: 'Interfaces are pure contracts. Any class can implement any interface, regardless of inheritance relationships.',
    },
    {
      id: 3,
      text: 'When should you use an abstract class instead of an interface?',
      options: [
        'Always—they are the same thing',
        'When unrelated classes need to follow a contract',
        'When related classes share common behavior that subclasses should inherit',
        'When you need to write no implementation code',
      ],
      correctAnswer: 2,
      explanation: 'Abstract classes are best for related classes that share behavior. Use interfaces for unrelated classes that follow a contract.',
    },
    {
      id: 4,
      text: 'Why is the framework approach better for e-business applications?',
      options: [
        'It requires more code to write',
        'It reduces duplication and makes maintenance easier',
        'It forces all shops to sell the same products',
        'Frameworks are always faster than custom code',
      ],
      correctAnswer: 1,
      explanation: 'A shared framework means one bug fix benefits all applications. Code reuse and consistency make maintenance much easier.',
    },
  ];

  const handleAnswer = (questionId, answerIdx) => {
    const newAnswers = { ...answers, [questionId]: answerIdx };
    setAnswers(newAnswers);

    if (Object.keys(newAnswers).length === questions.length) {
      const correctCount = questions.filter((q) => newAnswers[q.id] === q.correctAnswer).length;
      setScore(Math.round((correctCount / questions.length) * 100));
    }
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 rounded-lg">
        <h2 className="text-3xl font-bold mb-2">📝 Chapter 8 Quiz</h2>
        <p>Test your understanding of frameworks, abstract classes, and interfaces</p>
      </div>

      {score !== null && <Confetti show={score >= 80} />}

      <div className="space-y-6">
        {questions.map((question) => (
          <div key={question.id} className="bg-white p-6 rounded-lg border-l-4 border-indigo-600">
            <QuizQuestion
              question={question}
              onAnswer={(answerIdx) => handleAnswer(question.id, answerIdx)}
              answered={answers[question.id] !== undefined}
              selectedAnswer={answers[question.id]}
            />
          </div>
        ))}
      </div>

      {score !== null && (
        <div className={`p-8 rounded-lg text-center border-2 ${score >= 80 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-6xl font-bold mb-4">{score >= 80 ? '🎉' : '👍'}</div>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 80 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && 'Perfect understanding of Chapter 8 concepts!'}
            {score >= 80 && score < 90 && 'Excellent grasp of frameworks and interfaces!'}
            {score < 80 && 'Good effort! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Final Summary Section
const FinalSummarySection = () => {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-amber-600 to-amber-800 text-white p-8 rounded-xl">
        <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
          <Star className="w-12 h-12" />
          Chapters 7 & 8 Complete!
        </h1>
        <p className="text-lg text-amber-100">
          You've mastered inheritance, composition, frameworks, and advanced OO design!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h2 className="text-3xl font-bold text-slate-900 mb-6">🎓 Key Takeaways</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Chapter 7: Building Blocks</h3>
            <div className="space-y-2 text-slate-700">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Inheritance:</strong> Is-a relationships inherit code</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Beware pitfalls:</strong> Not every is-a works for inheritance</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Composition:</strong> Has-a combines objects into parts</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Favor composition:</strong> Usually more flexible than inheritance</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Polymorphism:</strong> Same method, different implementations</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Chapter 8: Scaling Up</h3>
            <div className="space-y-2 text-slate-700">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Frameworks:</strong> Reusable foundations for many apps</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Contracts:</strong> Abstract classes & interfaces enforce rules</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Abstract classes:</strong> Partial contracts for related classes</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Interfaces:</strong> Pure contracts for unrelated classes</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span><strong>Together:</strong> Inheritance + interfaces + composition</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-3">🚀 What You Can Now Do</h3>
        <ul className="space-y-2 text-indigo-900">
          <li>✓ Design hierarchies that avoid the Penguin Problem</li>
          <li>✓ Choose between inheritance and composition strategically</li>
          <li>✓ Understand when to use abstract classes vs interfaces</li>
          <li>✓ Build frameworks that work for multiple applications</li>
          <li>✓ Design systems that are easy to extend without modifying existing code</li>
          <li>✓ Write professional, maintainable object-oriented software</li>
        </ul>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-emerald-900 mb-3">📚 Next Steps</h3>
        <p className="text-emerald-900 mb-3">
          These concepts are the foundation of professional software development. You now understand:
        </p>
        <ul className="space-y-2 text-emerald-900">
          <li>• Why major frameworks (Spring, Django, .NET) are designed the way they are</li>
          <li>• How to design APIs that are easy for others to use</li>
          <li>• How to build systems that scale from small to enterprise applications</li>
        </ul>
      </div>

      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 p-8 rounded-lg border-2 border-indigo-400">
        <h3 className="text-2xl font-bold text-indigo-900 mb-4 text-center">Congratulations!</h3>
        <p className="text-indigo-900 text-lg text-center">
          You've completed a comprehensive journey through Object-Oriented Programming. From basic objects and classes to advanced patterns and frameworks, you now have the knowledge to build professional software systems. Keep practicing, and these concepts will become second nature!
        </p>
      </div>
    </div>
  );
};

// Main Component
const OOPLearningCh78 = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSection },
    { id: 1, title: 'Inheritance Revisited', icon: '🧬', component: InheritanceRevisitedSection },
    { id: 2, title: 'Inheritance Pitfalls', icon: '⚠️', component: InheritancePitfallsSection },
    { id: 3, title: 'Composition Deep Dive', icon: '🏗️', component: CompositionDeepDiveSection },
    { id: 4, title: 'Inheritance vs Composition', icon: '⚖️', component: InheritanceVsCompositionSection },
    { id: 5, title: 'Polymorphism in Action', icon: '🎨', component: PolymorphismInActionSection },
    { id: 6, title: 'Quiz 1', icon: '📝', component: Quiz1Section },
    { id: 7, title: 'Frameworks Intro', icon: '🏛️', component: FrameworksIntroSection },
    { id: 8, title: 'Contracts', icon: '📜', component: ContractsSection },
    { id: 9, title: 'Abstract Classes', icon: '🎭', component: AbstractClassesSection },
    { id: 10, title: 'Interfaces', icon: '🔌', component: InterfacesSection },
    { id: 11, title: 'Tying Together', icon: '🔗', component: TyingTogetherSection },
    { id: 12, title: 'E-Business Example', icon: '🍕', component: EBusinessExampleSection },
    { id: 13, title: 'Quiz 2', icon: '📝', component: Quiz2Section },
    { id: 14, title: 'Final Summary', icon: '🏆', component: FinalSummarySection },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .section-content { animation: slideIn 0.3s ease-out; }
      `}</style>

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-700 z-50">
        <div
          className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex h-screen pt-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 overflow-y-auto p-4">
          <div className="mb-6">
            <h2 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Ch 7-8: Inheritance & Frameworks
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
                    ? 'bg-indigo-600 text-white'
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
              className="w-full mt-3 py-2 px-3 bg-amber-600 hover:bg-amber-500 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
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
                  className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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

export default OOPLearningCh78;
