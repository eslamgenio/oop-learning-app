import React, { useState, useReducer } from 'react';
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

// Section: Welcome & Overview
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Book className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Welcome to Object-Oriented Programming!</h1>
      </div>
      <p className="text-lg text-indigo-100">
        Learn the fundamental concepts that power modern software development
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
            <span><strong>Objects & Classes:</strong> The building blocks of OO programming</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Encapsulation:</strong> Hiding complexity, showing simplicity</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Inheritance & Polymorphism:</strong> Writing less code, doing more</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">•</span>
            <span><strong>Composition:</strong> Building complex systems from simple parts</span>
          </li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Zap className="w-6 h-6" />
          Why It Matters
        </h3>
        <p className="text-emerald-900 mb-4">
          Object-oriented thinking is the foundation of modern software. It helps you:
        </p>
        <ul className="space-y-2 text-emerald-900">
          <li>✓ Organize code into manageable pieces</li>
          <li>✓ Reuse code instead of reinventing it</li>
          <li>✓ Build systems that scale and adapt</li>
          <li>✓ Think like a professional developer</li>
        </ul>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <p className="text-indigo-900 text-lg">
        <strong>No coding experience needed!</strong> We'll use real-world analogies, visual demos, and interactive examples to make these concepts crystal clear. Let's get started!
      </p>
    </div>
  </div>
);

// Section: Procedural Programming
const ProceduralSection = () => {
  const [dataLeft, setDataLeft] = useState([
    { id: 1, x: 10, y: 20 },
    { id: 2, x: 60, y: 40 },
    { id: 3, x: 30, y: 70 },
  ]);

  const [functionsRight, setFunctionsRight] = useState([
    { id: 1, x: 15, y: 30 },
    { id: 2, x: 65, y: 50 },
  ]);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🍳 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Imagine a restaurant kitchen:</strong> In one corner, you have all the ingredients (data) organized in fridges and shelves. In another corner, you have a chef with a recipe book (functions). The chef reads from the book and goes back and forth between the ingredients and the instructions. It works, but it's chaotic and error-prone!
        </p>
      </div>

      <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-8 rounded-lg text-white">
        <h3 className="text-2xl font-bold mb-6">The Procedural Programming Problem</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-bold text-amber-300 mb-4">📊 Data</h4>
            <div className="relative h-40 border-2 border-amber-300 rounded-lg overflow-hidden bg-slate-800">
              {dataLeft.map((item) => (
                <div
                  key={item.id}
                  className="absolute w-10 h-10 bg-amber-400 rounded-lg flex items-center justify-center font-bold text-slate-900 animate-bounce"
                  style={{
                    left: item.x + '%',
                    top: item.y + '%',
                    animationDelay: item.id * 0.2 + 's',
                  }}
                >
                  D{item.id}
                </div>
              ))}
              <div className="absolute inset-0 text-slate-500 text-center flex items-center justify-center text-sm pointer-events-none">
                Variables floating around...
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-emerald-300 mb-4">⚙️ Functions</h4>
            <div className="relative h-40 border-2 border-emerald-300 rounded-lg overflow-hidden bg-slate-800">
              {functionsRight.map((item) => (
                <div
                  key={item.id}
                  className="absolute w-10 h-10 bg-emerald-400 rounded-lg flex items-center justify-center font-bold text-slate-900 animate-bounce"
                  style={{
                    left: item.x + '%',
                    top: item.y + '%',
                    animationDelay: item.id * 0.3 + 's',
                  }}
                >
                  F{item.id}
                </div>
              ))}
              <div className="absolute inset-0 text-slate-500 text-center flex items-center justify-center text-sm pointer-events-none">
                Functions separate...
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <h3 className="font-bold text-red-900 mb-2">❌ Problems with Procedural Programming:</h3>
        <ul className="space-y-2 text-red-900">
          <li><strong>Scattered Logic:</strong> Data and functions are separated, making code hard to follow</li>
          <li><strong>Data Mutation:</strong> Functions can change data unexpectedly from anywhere</li>
          <li><strong>Code Duplication:</strong> Similar functions exist in different places</li>
          <li><strong>Hard to Maintain:</strong> Changing data structure breaks many functions</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Object-Oriented Programming
const OOPSection = () => {
  const [objects, setObjects] = useState([
    { id: 1, x: 20, data: ['name', 'age'], methods: ['talk', 'walk'] },
    { id: 2, x: 50, data: ['color', 'speed'], methods: ['drive', 'stop'] },
    { id: 3, x: 80, data: ['taste', 'size'], methods: ['eat', 'digest'] },
  ]);

  return (
    <div className="space-y-6">
      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-emerald-900 mb-2">👨‍🍳 Real-World Analogy</h3>
        <p className="text-emerald-900">
          <strong>A professional chef is better:</strong> Instead of running between ingredients and a recipe book, a trained chef IS a complete unit. The chef has knowledge (data) about flavors, techniques, ingredients, AND knows how to use them (behavior). Everything needed is together!
        </p>
      </div>

      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 p-8 rounded-lg text-white">
        <h3 className="text-2xl font-bold mb-6">The Object-Oriented Solution</h3>
        <div className="space-y-4">
          <p className="text-indigo-100">
            In OO programming, we bundle data and behavior together into <strong>objects</strong>. Each object is self-contained and knows how to do its job.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {objects.map((obj) => (
              <div
                key={obj.id}
                className="bg-indigo-700 rounded-lg p-4 border-2 border-indigo-400 hover:border-yellow-300 transition-colors"
              >
                <div className="text-xl font-bold text-yellow-300 mb-3">Object {obj.id}</div>
                <div className="mb-3">
                  <div className="text-sm font-bold text-indigo-200 mb-1">Data:</div>
                  {obj.data.map((d, i) => (
                    <div key={i} className="text-xs text-indigo-100 ml-2">• {d}</div>
                  ))}
                </div>
                <div>
                  <div className="text-sm font-bold text-indigo-200 mb-1">Behaviors:</div>
                  {obj.methods.map((m, i) => (
                    <div key={i} className="text-xs text-indigo-100 ml-2">• {m}()</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ Benefits of OO Programming:</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Organized:</strong> Related data and behavior live together</li>
          <li><strong>Protected:</strong> Objects control how their data is used</li>
          <li><strong>Reusable:</strong> Create objects once, use them many times</li>
          <li><strong>Maintainable:</strong> Changes are localized to the object</li>
          <li><strong>Intuitive:</strong> Models real-world concepts naturally</li>
        </ul>
      </div>
    </div>
  );
};

// Section: What is an Object?
const ObjectSection = () => {
  const [personAttributes, setPersonAttributes] = useState({
    name: 'Alice',
    age: 28,
    eyeColor: 'blue',
  });

  const [action, setAction] = useState('standing');

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🚗 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A person is an object:</strong> You (an object) have attributes like your name, age, height, and eye color. You also have behaviors like walking, talking, eating, and sleeping. Both attributes and behaviors make you a complete object.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
          <h3 className="text-xl font-bold text-purple-900 mb-4">📋 Attributes (Data)</h3>
          <p className="text-purple-900 mb-4">
            The properties or characteristics that describe an object:
          </p>
          <div className="space-y-3">
            {Object.entries(personAttributes).map(([key, value]) => (
              <div key={key} className="bg-white p-3 rounded border border-purple-300">
                <div className="text-sm font-bold text-purple-600">{key}</div>
                <input
                  type="text"
                  value={value}
                  onChange={(e) => setPersonAttributes({ ...personAttributes, [key]: e.target.value })}
                  className="w-full mt-1 px-2 py-1 border border-purple-400 rounded text-purple-900"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
          <h3 className="text-xl font-bold text-cyan-900 mb-4">⚡ Methods (Behaviors)</h3>
          <p className="text-cyan-900 mb-4">
            The actions an object can perform:
          </p>
          <div className="space-y-2">
            {['walk()', 'talk()', 'eat()', 'sleep()', 'dance()', 'learn()'].map((method) => (
              <button
                key={method}
                onClick={() => setAction(method.replace('()', ''))}
                className={`w-full p-3 rounded font-bold transition-all ${
                  action === method.replace('()', '')
                    ? 'bg-cyan-600 text-white scale-105'
                    : 'bg-white text-cyan-900 border border-cyan-300 hover:bg-cyan-50'
                }`}
              >
                {method}
              </button>
            ))}
          </div>
          {action && (
            <div className="mt-4 p-4 bg-white rounded border-2 border-cyan-400 text-center">
              <div className="text-4xl mb-2">
                {action === 'walk' && '🚶'}
                {action === 'talk' && '💬'}
                {action === 'eat' && '🍽️'}
                {action === 'sleep' && '😴'}
                {action === 'dance' && '💃'}
                {action === 'learn' && '📚'}
              </div>
              <p className="font-bold text-cyan-900">
                {personAttributes.name} is {action}...
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Takeaway:</h3>
        <p className="text-indigo-900">
          An <strong>object</strong> is a complete entity that combines:
        </p>
        <ul className="mt-3 space-y-2 text-indigo-900">
          <li><strong>Attributes:</strong> What it knows (data)</li>
          <li><strong>Methods:</strong> What it can do (behaviors)</li>
          <li><strong>State:</strong> Current values of attributes</li>
        </ul>
      </div>
    </div>
  );
};

// Section: What is a Class?
const ClassSection = () => {
  const [cookieCount, setCookieCount] = useState(0);
  const [cookies, setCookies] = useState([]);

  const addCookie = () => {
    setCookies([...cookies, { id: Date.now(), rotation: Math.random() * 360 }]);
    setCookieCount(cookieCount + 1);
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🍪 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A cookie cutter:</strong> A cookie cutter is a template or pattern. Each time you use it to cut dough, you get a new cookie. All cookies have the same shape, but they're separate objects. You can decorate each one differently.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg border-2 border-yellow-200">
          <h3 className="text-xl font-bold text-yellow-900 mb-4">📐 Class = Blueprint</h3>
          <div className="bg-white p-4 rounded border-2 border-yellow-400 mb-4">
            <div className="font-mono text-sm text-yellow-900">
              <div className="font-bold text-amber-700">class Cookie</div>
              <div className="ml-4 text-gray-600">Attributes:</div>
              <div className="ml-6 text-yellow-800">• flavor</div>
              <div className="ml-6 text-yellow-800">• bakeTemp</div>
              <div className="ml-6 text-yellow-800">• shape</div>
              <div className="ml-4 text-gray-600">Methods:</div>
              <div className="ml-6 text-yellow-800">• bake()</div>
              <div className="ml-6 text-yellow-800">• frost()</div>
              <div className="ml-6 text-yellow-800">• eat()</div>
            </div>
          </div>
          <p className="text-yellow-900 text-sm">
            A class defines the structure and behavior that all cookies will have. It's not a real cookie yet—it's the plan!
          </p>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border-2 border-orange-200">
          <h3 className="text-xl font-bold text-orange-900 mb-4">🍪 Objects = Instances</h3>
          <button
            onClick={addCookie}
            className="w-full mb-4 bg-orange-600 text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition-colors"
          >
            🍪 Make a Cookie!
          </button>
          <p className="text-orange-900 text-sm mb-4">
            Each time you click, a new cookie object is created from the class blueprint.
          </p>
          <div className="grid grid-cols-4 gap-2">
            {cookies.map((cookie) => (
              <div
                key={cookie.id}
                className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-2xl"
                style={{ transform: `rotate(${cookie.rotation}deg)` }}
              >
                🍪
              </div>
            ))}
          </div>
          <p className="mt-4 text-orange-900 font-bold text-center">
            Cookies created: {cookieCount}
          </p>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Takeaway:</h3>
        <div className="space-y-2 text-indigo-900">
          <p><strong>Class:</strong> The blueprint/template/cookie cutter</p>
          <p><strong>Object (Instance):</strong> A specific thing created from that blueprint</p>
          <p className="italic">You write the class once, create many objects from it!</p>
        </div>
      </div>
    </div>
  );
};

// Quiz Component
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

const Quiz1Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is the relationship between a class and an object?',
      options: [
        'They are the same thing',
        'A class is a blueprint; an object is an instance created from that blueprint',
        'A class is an object, but with more features',
        'Objects are used to create classes',
      ],
      correctAnswer: 1,
      explanation: 'A class is like a cookie cutter (the plan), and an object is like a cookie (the real thing made from the plan). You create many objects from one class.',
    },
    {
      id: 2,
      text: 'Which of the following is NOT an attribute of a Person object?',
      options: [
        'name',
        'age',
        'eyeColor',
        'walk()',
      ],
      correctAnswer: 3,
      explanation: 'walk() is a method (behavior), not an attribute. Attributes describe what an object IS; methods describe what it DOES.',
    },
    {
      id: 3,
      text: 'In OO programming, where do you keep related data and behavior?',
      options: [
        'Data in one place, behavior in another (like procedural)',
        'Together in the same object',
        'In separate functions',
        'In a single variable',
      ],
      correctAnswer: 1,
      explanation: 'One of the key benefits of OO is bundling related data and behavior together. This makes code organized and easier to understand.',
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
        <h2 className="text-3xl font-bold mb-2">📝 Quiz: Objects & Classes</h2>
        <p>Test your understanding of objects and classes</p>
      </div>

      {score !== null && <Confetti show={score >= 66} />}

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
        <div className={`p-6 rounded-lg text-center border-2 ${score >= 66 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 66 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && '🎉 Perfect! You really understand objects and classes!'}
            {score >= 66 && score < 90 && '✓ Great job! You have a solid understanding.'}
            {score < 66 && '💪 Good try! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Section: Encapsulation
const EncapsulationSection = () => {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [secretMessage, setSecretMessage] = useState('My secret data: $$$$$');

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔒 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A toaster:</strong> You plug it in (simple interface) and push the lever down. You don't need to understand the heating elements, electronics, or how it works inside. The toaster hides its complexity behind a simple interface.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border-2 border-red-200">
          <h3 className="text-xl font-bold text-red-900 mb-4">❌ Without Encapsulation</h3>
          <p className="text-red-900 mb-4 text-sm">
            Anyone can access and break anything:
          </p>
          <div className="bg-white p-4 rounded border-2 border-red-400 mb-4">
            <div className="font-mono text-xs text-red-900 space-y-1">
              <div>obj.password = "hacked"</div>
              <div>obj.secretData = "stolen"</div>
              <div>obj.balance = 1000000</div>
            </div>
          </div>
          <p className="text-red-900 text-sm font-bold">
            😱 No protection! Anyone can change anything!
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
          <h3 className="text-xl font-bold text-emerald-900 mb-4">✅ With Encapsulation</h3>
          <p className="text-emerald-900 mb-4 text-sm">
            Users only interact through an interface:
          </p>
          <div className="bg-white p-4 rounded border-2 border-emerald-400">
            <p className="text-emerald-900 font-bold text-sm mb-3">🔐 Locked Box</p>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-emerald-400 rounded mb-2"
            />
            <button
              onClick={() => {
                if (password === 'secret') {
                  setUnlocked(true);
                  setPassword('');
                } else {
                  alert('Wrong password!');
                }
              }}
              className="w-full bg-emerald-600 text-white py-2 rounded font-bold hover:bg-emerald-700 transition-colors"
            >
              Unlock
            </button>
            {unlocked && (
              <div className="mt-3 p-3 bg-emerald-100 rounded">
                <p className="text-emerald-900 text-sm">✓ Access granted!</p>
                <p className="text-emerald-800 font-mono text-xs mt-1">{secretMessage}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Encapsulation Key Points:</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Hide Implementation:</strong> Users don't need to know how things work inside</li>
          <li><strong>Controlled Access:</strong> Only expose what's necessary through methods</li>
          <li><strong>Data Protection:</strong> Prevent invalid or harmful changes</li>
          <li><strong>Flexibility:</strong> Change the inside without breaking users' code</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Interface vs Implementation
const InterfaceSection = () => {
  const [carState, setCarState] = useState({
    speed: 0,
    isRunning: false,
  });

  const [showEngineDetails, setShowEngineDetails] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🚗 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A car:</strong> As a driver, you use the steering wheel, pedals, and buttons (interface). You never touch the engine, transmission, or fuel injection system (implementation). Good design means users interact with something simple while the complexity is hidden.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200">
          <h3 className="text-xl font-bold text-blue-900 mb-4">🎮 Interface (What You Use)</h3>
          <p className="text-blue-900 text-sm mb-4">
            Simple controls that are easy to understand:
          </p>
          <div className="space-y-3">
            <button
              onClick={() => setCarState({ ...carState, isRunning: !carState.isRunning })}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              {carState.isRunning ? '🛑 Stop Engine' : '▶️ Start Engine'}
            </button>
            <div className="bg-white p-4 rounded border border-blue-300">
              <label className="text-blue-900 font-bold text-sm">Speed:</label>
              <input
                type="range"
                min="0"
                max="120"
                value={carState.speed}
                onChange={(e) => setCarState({ ...carState, speed: parseInt(e.target.value) })}
                disabled={!carState.isRunning}
                className="w-full mt-2"
              />
              <div className="text-center text-2xl font-bold text-blue-600 mt-2">
                {carState.speed} mph
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
          <h3 className="text-xl font-bold text-purple-900 mb-4">⚙️ Implementation (Behind the Scenes)</h3>
          <button
            onClick={() => setShowEngineDetails(!showEngineDetails)}
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors mb-4"
          >
            {showEngineDetails ? '🔒 Hide Engine Details' : '🔓 Show Engine Details'}
          </button>
          {showEngineDetails && (
            <div className="bg-white p-4 rounded border-2 border-purple-400 space-y-2 text-purple-900 text-sm">
              <p>Engine: V6 turbocharged</p>
              <p>Fuel injection timing: {carState.speed > 50 ? 'optimized' : 'standard'}</p>
              <p>Transmission: Automatic 8-speed</p>
              <p>Cooling system: Active</p>
              <p>Combustion cycles: {carState.isRunning ? '🟢 Running' : '🔴 Off'}</p>
              <p className="italic text-xs mt-3 pt-3 border-t border-purple-300">
                Users don't need to understand this—the interface handles it!
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Distinction:</h3>
        <div className="space-y-2 text-indigo-900">
          <p><strong>Interface:</strong> What users see and interact with (steering wheel, pedals, buttons)</p>
          <p><strong>Implementation:</strong> How things work internally (engine, fuel injection, transmission)</p>
          <p className="italic">Good design separates these completely. Users love simple interfaces; they don't care about complexity behind the scenes.</p>
        </div>
      </div>
    </div>
  );
};

// Section: Inheritance
const InheritanceSection = () => {
  const [expandedNodes, setExpandedNodes] = useState({});

  const toggleNode = (nodeId) => {
    setExpandedNodes({
      ...expandedNodes,
      [nodeId]: !expandedNodes[nodeId],
    });
  };

  const nodes = {
    animal: {
      label: 'Animal 🦁',
      attributes: ['name', 'age', 'weight'],
      methods: ['eat()', 'sleep()', 'move()'],
      children: ['mammal', 'bird'],
    },
    mammal: {
      label: 'Mammal 🐱',
      attributes: ['furColor'],
      methods: ['nurse()'],
      children: ['dog', 'cat'],
    },
    bird: {
      label: 'Bird 🦅',
      attributes: ['wingSpan'],
      methods: ['fly()'],
      children: [],
    },
    dog: {
      label: 'Dog 🐕',
      attributes: ['barkVolume'],
      methods: ['fetch()', 'bark()'],
      children: [],
    },
    cat: {
      label: 'Cat 🐈',
      attributes: ['clawSharpness'],
      methods: ['scratch()', 'meow()'],
      children: [],
    },
  };

  const renderNode = (nodeId, level = 0) => {
    const node = nodes[nodeId];
    const isExpanded = expandedNodes[nodeId];

    return (
      <div key={nodeId} style={{ marginLeft: `${level * 2}rem` }} className="mb-2">
        <button
          onClick={() => toggleNode(nodeId)}
          className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white px-4 py-2 rounded-lg font-bold hover:shadow-lg transition-shadow"
        >
          {node.children.length > 0 && (
            <span className="text-sm">{isExpanded ? '▼' : '▶'}</span>
          )}
          {node.label}
        </button>

        {isExpanded && (
          <div className="mt-3 bg-slate-100 p-4 rounded-lg border-l-4 border-indigo-600">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-bold text-slate-900 mb-2">Inherited + Own Attributes:</p>
                <ul className="text-slate-700 space-y-1">
                  {nodeId === 'dog' && (
                    <>
                      <li>• name (from Animal)</li>
                      <li>• age (from Animal)</li>
                      <li>• weight (from Animal)</li>
                      <li>• furColor (from Mammal)</li>
                      <li className="font-bold text-indigo-600">• barkVolume (own)</li>
                    </>
                  )}
                  {nodeId === 'cat' && (
                    <>
                      <li>• name (from Animal)</li>
                      <li>• age (from Animal)</li>
                      <li>• weight (from Animal)</li>
                      <li>• furColor (from Mammal)</li>
                      <li className="font-bold text-indigo-600">• clawSharpness (own)</li>
                    </>
                  )}
                  {nodeId === 'mammal' && (
                    <>
                      <li>• name (from Animal)</li>
                      <li>• age (from Animal)</li>
                      <li>• weight (from Animal)</li>
                      <li className="font-bold text-indigo-600">• furColor (own)</li>
                    </>
                  )}
                  {nodeId === 'bird' && (
                    <>
                      <li>• name (from Animal)</li>
                      <li>• age (from Animal)</li>
                      <li>• weight (from Animal)</li>
                      <li className="font-bold text-indigo-600">• wingSpan (own)</li>
                    </>
                  )}
                  {nodeId === 'animal' && node.attributes.map((attr) => (
                    <li key={attr}>• {attr}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold text-slate-900 mb-2">Inherited + Own Methods:</p>
                <ul className="text-slate-700 space-y-1">
                  {nodeId === 'dog' && (
                    <>
                      <li>• eat() (from Animal)</li>
                      <li>• sleep() (from Animal)</li>
                      <li>• move() (from Animal)</li>
                      <li>• nurse() (from Mammal)</li>
                      <li className="font-bold text-indigo-600">• fetch() (own)</li>
                      <li className="font-bold text-indigo-600">• bark() (own)</li>
                    </>
                  )}
                  {nodeId === 'cat' && (
                    <>
                      <li>• eat() (from Animal)</li>
                      <li>• sleep() (from Animal)</li>
                      <li>• move() (from Animal)</li>
                      <li>• nurse() (from Mammal)</li>
                      <li className="font-bold text-indigo-600">• scratch() (own)</li>
                      <li className="font-bold text-indigo-600">• meow() (own)</li>
                    </>
                  )}
                  {nodeId === 'mammal' && (
                    <>
                      <li>• eat() (from Animal)</li>
                      <li>• sleep() (from Animal)</li>
                      <li>• move() (from Animal)</li>
                      <li className="font-bold text-indigo-600">• nurse() (own)</li>
                    </>
                  )}
                  {nodeId === 'bird' && (
                    <>
                      <li>• eat() (from Animal)</li>
                      <li>• sleep() (from Animal)</li>
                      <li>• move() (from Animal)</li>
                      <li className="font-bold text-indigo-600">• fly() (own)</li>
                    </>
                  )}
                  {nodeId === 'animal' && node.methods.map((method) => (
                    <li key={method}>• {method}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {isExpanded && node.children.length > 0 && (
          <div className="mt-2">
            {node.children.map((childId) => renderNode(childId, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">👨‍👩‍👧‍👦 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Family inheritance:</strong> You inherit traits from your parents (shape of nose, hair color) and they inherited from their parents. But you also have unique traits of your own. In code, a Dog is-a Mammal, which is-an Animal. It inherits properties but adds its own.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-4">🌳 Animal Inheritance Tree</h3>
        <p className="text-indigo-900 mb-4 text-sm">
          Click each class to see what it inherits and what's unique to it:
        </p>
        {renderNode('animal')}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Benefits of Inheritance:</h3>
        <ul className="space-y-2 text-emerald-900">
          <li><strong>Code Reuse:</strong> Write common code once in the parent, use in all children</li>
          <li><strong>Organization:</strong> Organize classes into hierarchies that match real-world concepts</li>
          <li><strong>Maintainability:</strong> Change something in the parent, all children benefit</li>
          <li><strong>Reduces Duplication:</strong> Don't repeat the same attributes and methods</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Polymorphism
const PolymorphismSection = () => {
  const [selectedShape, setSelectedShape] = useState('circle');
  const [drawing, setDrawing] = useState(false);

  const shapes = {
    circle: { icon: '●', color: 'from-red-400 to-red-600', label: 'Circle' },
    square: { icon: '■', color: 'from-blue-400 to-blue-600', label: 'Square' },
    star: { icon: '★', color: 'from-yellow-400 to-yellow-600', label: 'Star' },
  };

  const drawShape = () => {
    setDrawing(true);
    setTimeout(() => setDrawing(false), 1000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🎨 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Different vehicles responding to "go":</strong> When you say "go" to a car, it drives. To a plane, it takes off. To a boat, it sails. Same message ("go"), different behavior based on what the object is.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border-2 border-slate-200">
          <h3 className="text-xl font-bold text-slate-900 mb-4">🎯 Choose a Shape:</h3>
          <div className="space-y-2 mb-6">
            {Object.entries(shapes).map(([key, shape]) => (
              <button
                key={key}
                onClick={() => setSelectedShape(key)}
                className={`w-full p-4 rounded-lg font-bold transition-all ${
                  selectedShape === key
                    ? `bg-gradient-to-r ${shape.color} text-white scale-105 shadow-lg`
                    : 'bg-white border border-slate-300 text-slate-700 hover:border-slate-400'
                }`}
              >
                <span className="text-3xl mr-2">{shape.icon}</span>
                {shape.label}
              </button>
            ))}
          </div>
          <button
            onClick={drawShape}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors"
          >
            ✏️ Draw!
          </button>
        </div>

        <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border-2 border-indigo-200">
          <h3 className="text-xl font-bold text-indigo-900 mb-4">Canvas:</h3>
          <div className="h-64 bg-white rounded-lg border-2 border-indigo-400 flex items-center justify-center relative overflow-hidden">
            {drawing && (
              <div
                className={`text-8xl animate-bounce bg-gradient-to-r ${shapes[selectedShape].color} bg-clip-text text-transparent`}
                style={{
                  animation: `jump 0.6s ease-out`,
                }}
              >
                {shapes[selectedShape].icon}
              </div>
            )}
            {!drawing && (
              <p className="text-slate-400 text-center">
                Draw a shape...
              </p>
            )}
            <style>{`
              @keyframes jump {
                0% { transform: scale(1) rotate(0deg); }
                50% { transform: scale(1.2) rotate(10deg); }
                100% { transform: scale(1) rotate(0deg); }
              }
            `}</style>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-slate-200">
        <h3 className="text-xl font-bold text-slate-900 mb-4">💡 What's Happening?</h3>
        <div className="bg-slate-50 p-4 rounded-lg font-mono text-sm text-slate-900 space-y-2">
          <div><span className="text-slate-500">// Same message to all shapes:</span></div>
          <div><span className="text-indigo-600">shape.draw()</span></div>
          <div className="mt-3 pt-3 border-t border-slate-200"><span className="text-slate-500">// Different behavior for each:</span></div>
          <div>Circle.draw() <span className="text-slate-500">→</span> draws a circle ●</div>
          <div>Square.draw() <span className="text-slate-500">→</span> draws a square ■</div>
          <div>Star.draw() <span className="text-slate-500">→</span> draws a star ★</div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Takeaway:</h3>
        <p className="text-indigo-900">
          <strong>Polymorphism</strong> means "many forms." You call the same method on different objects, and each responds in its own way. This lets you write flexible, powerful code!
        </p>
      </div>
    </div>
  );
};

// Section: Composition
const CompositionSection = () => {
  const [computer, setComputer] = useState({
    keyboard: false,
    monitor: false,
    mouse: false,
    powerSupply: false,
  });

  const parts = [
    { id: 'keyboard', name: '⌨️ Keyboard', emoji: '⌨️' },
    { id: 'monitor', name: '🖥️ Monitor', emoji: '🖥️' },
    { id: 'mouse', name: '🖱️ Mouse', emoji: '🖱️' },
    { id: 'powerSupply', name: '⚡ Power Supply', emoji: '⚡' },
  ];

  const togglePart = (partId) => {
    setComputer({ ...computer, [partId]: !computer[partId] });
  };

  const activeParts = Object.values(computer).filter(Boolean).length;
  const isComplete = activeParts === 4;

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🏗️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building a computer:</strong> A computer is made of smaller parts: keyboard, monitor, mouse, power supply. The computer "has-a" keyboard, "has-a" monitor, etc. These are separate objects combined into one bigger object.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
          <h3 className="text-xl font-bold text-cyan-900 mb-4">🔧 Add Parts:</h3>
          <div className="space-y-2">
            {parts.map((part) => (
              <button
                key={part.id}
                onClick={() => togglePart(part.id)}
                className={`w-full p-4 rounded-lg font-bold transition-all ${
                  computer[part.id]
                    ? `bg-gradient-to-r from-cyan-600 to-cyan-700 text-white scale-105`
                    : 'bg-white border-2 border-cyan-400 text-cyan-900 hover:bg-cyan-50'
                }`}
              >
                <span className="text-2xl mr-2">{part.emoji}</span>
                {part.name}
              </button>
            ))}
          </div>
          <div className="mt-4 p-3 bg-white rounded-lg border border-cyan-400">
            <p className="text-cyan-900 font-bold">Parts installed: {activeParts}/4</p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
          <h3 className="text-xl font-bold text-purple-900 mb-4">💻 Computer</h3>
          <div className="bg-white rounded-lg border-2 border-purple-400 p-6 min-h-64 flex flex-col items-center justify-center">
            {!isComplete ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🖥️</div>
                <p className="text-purple-900 font-bold">
                  {activeParts === 0 && 'Add parts to build a computer!'}
                  {activeParts > 0 && activeParts < 4 && `${4 - activeParts} more part(s) needed...`}
                </p>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4 animate-bounce">✨</div>
                <p className="text-purple-900 font-bold text-lg">Computer Ready!</p>
                <div className="mt-4 text-sm text-purple-800">
                  {parts.map((part) => (
                    computer[part.id] && <div key={part.id}>{part.emoji} {part.name}</div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Composition vs Inheritance:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-bold text-indigo-900 mb-2">Inheritance (IS-A):</p>
            <p className="text-indigo-800">
              German Shepherd IS-A Dog IS-A Animal<br/>
              (parent-child relationship)
            </p>
          </div>
          <div>
            <p className="font-bold text-indigo-900 mb-2">Composition (HAS-A):</p>
            <p className="text-indigo-800">
              Computer HAS-A Keyboard<br/>
              (parts working together)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Quiz 2
const Quiz2Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'Encapsulation allows you to:',
      options: [
        'Write less code by reusing parent class methods',
        'Hide complex internal details behind a simple interface',
        'Make objects respond differently to the same message',
        'Combine multiple objects into one bigger object',
      ],
      correctAnswer: 1,
      explanation: 'Encapsulation is about hiding complexity and showing only what users need through a simple interface. Like a toaster—you don\'t see the heating elements.',
    },
    {
      id: 2,
      text: 'What is the main difference between interface and implementation?',
      options: [
        'They are the same thing with different names',
        'Interface is what the user interacts with; implementation is how it works internally',
        'Interface is for programming; implementation is for design',
        'Implementation is more important than interface',
      ],
      correctAnswer: 1,
      explanation: 'Interface = what users see and use (buttons, levers, steering wheel). Implementation = how it works inside (circuits, engines, fuel injection).',
    },
    {
      id: 3,
      text: 'In a Car-Vehicle relationship, what type of OO concept is this?',
      options: [
        'Composition (Car HAS-A Vehicle)',
        'Polymorphism (Car and Vehicle respond differently)',
        'Inheritance (Car IS-A Vehicle)',
        'Encapsulation (Vehicle hides its details)',
      ],
      correctAnswer: 2,
      explanation: 'A Car IS-A Vehicle. Car inherits from Vehicle. This is inheritance—a parent-child relationship. (Note: A Car HAS-A Engine would be composition.)',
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
        <h2 className="text-3xl font-bold mb-2">📝 Quiz: Encapsulation & Inheritance</h2>
        <p>Test your understanding of encapsulation, interfaces, and inheritance</p>
      </div>

      {score !== null && <Confetti show={score >= 66} />}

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
        <div className={`p-6 rounded-lg text-center border-2 ${score >= 66 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 66 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && '🎉 Perfect! Encapsulation and inheritance are crystal clear!'}
            {score >= 66 && score < 90 && '✓ Great job! You understand these key concepts.'}
            {score < 66 && '💪 Good try! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Section: Inheritance, Polymorphism, Composition Quiz
const Quiz3Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is polymorphism in simple terms?',
      options: [
        'Many classes using the same parent class methods',
        'Different objects responding to the same message in different ways',
        'Breaking code into smaller, reusable pieces',
        'Hiding internal details from users',
      ],
      correctAnswer: 1,
      explanation: 'Polymorphism means "many forms." Circle.draw(), Square.draw(), and Star.draw() all use the same method name but behave differently.',
    },
    {
      id: 2,
      text: 'Which is an example of composition (HAS-A)?',
      options: [
        'Dog IS-A Mammal',
        'Mammal IS-A Animal',
        'Computer HAS-A Keyboard',
        'Bird IS-A Animal',
      ],
      correctAnswer: 2,
      explanation: 'Composition means objects contain other objects as parts. A computer has-a keyboard. The other options show inheritance (IS-A).',
    },
    {
      id: 3,
      text: 'Which statement is true about inheritance?',
      options: [
        'It allows objects to share data and methods with a parent class',
        'It creates copies of all methods in child classes',
        'It means objects work together as parts of a whole',
        'It hides internal details from users',
      ],
      correctAnswer: 0,
      explanation: 'Inheritance allows child classes to inherit attributes and methods from a parent class, reducing code duplication.',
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
        <h2 className="text-3xl font-bold mb-2">📝 Quiz: Polymorphism & Composition</h2>
        <p>Test your understanding of polymorphism and composition</p>
      </div>

      {score !== null && <Confetti show={score >= 66} />}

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
        <div className={`p-6 rounded-lg text-center border-2 ${score >= 66 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 66 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && '🎉 Perfect! Polymorphism and composition are crystal clear!'}
            {score >= 66 && score < 90 && '✓ Great job! You understand these important concepts.'}
            {score < 66 && '💪 Good try! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Section: Chapter 2 Intro
const Chapter2Section = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Lightbulb className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Chapter 2: How to Think in Terms of Objects</h1>
      </div>
      <p className="text-lg text-indigo-100">
        Now that you understand the concepts, let's learn how to think about problems using OO principles
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3">🧠 The Shift in Thinking</h3>
        <p className="text-emerald-900 mb-4">
          Procedural thinking asks: <strong>"What steps do I need to take?"</strong>
        </p>
        <p className="text-emerald-900 mb-4">
          OO thinking asks: <strong>"What objects do I need? What can they do?"</strong>
        </p>
        <p className="text-emerald-900">
          This is a fundamental mindset change. Instead of focusing on actions and steps, you focus on entities and their behaviors.
        </p>
      </div>

      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3">💡 Why It Matters</h3>
        <ul className="space-y-2 text-amber-900">
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">✓</span>
            <span><strong>Modeling Reality:</strong> Objects mirror real-world things</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">✓</span>
            <span><strong>Collaboration:</strong> Objects communicate like real entities</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">✓</span>
            <span><strong>Flexibility:</strong> Easy to add new objects or change behavior</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-600 font-bold">✓</span>
            <span><strong>Simplicity:</strong> Smaller, manageable pieces</span>
          </li>
        </ul>
      </div>
    </div>
  </div>
);

// Section: Abstract Thinking
const AbstractThinkingSection = () => {
  const [showImplementation, setShowImplementation] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🎬 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Watching a movie:</strong> You don't need to know how the camera works, how the film is edited, or how the projector displays the image. You just watch the story. An actor plays a character without worrying about the physics of how the theater's sound system works.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
          <h3 className="text-xl font-bold text-cyan-900 mb-4">🎯 ABSTRACT THINKING</h3>
          <p className="text-cyan-900 mb-4 text-sm">Focus on WHAT, not HOW</p>
          <div className="bg-white p-4 rounded-lg border-2 border-cyan-400 space-y-2">
            <p className="text-cyan-900 font-bold">What can a BankAccount do?</p>
            <ul className="text-sm text-cyan-900 space-y-1">
              <li>• deposit(amount)</li>
              <li>• withdraw(amount)</li>
              <li>• getBalance()</li>
              <li>• payInterest()</li>
            </ul>
          </div>
          <p className="text-cyan-900 text-xs mt-4 italic">
            You design from the user's perspective. "What do I need to do with this object?"
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
          <h3 className="text-xl font-bold text-purple-900 mb-4">⚙️ IMPLEMENTATION</h3>
          <button
            onClick={() => setShowImplementation(!showImplementation)}
            className="w-full bg-purple-600 text-white py-2 rounded-lg font-bold hover:bg-purple-700 transition-colors mb-4"
          >
            {showImplementation ? '🔒 Hide Details' : '🔓 Show Details'}
          </button>
          {showImplementation && (
            <div className="bg-white p-4 rounded-lg border-2 border-purple-400 space-y-2">
              <p className="text-purple-900 font-bold text-sm">How deposit() works:</p>
              <div className="font-mono text-xs text-purple-900 space-y-1">
                <div>1. Check amount &gt; 0</div>
                <div>2. Connect to database</div>
                <div>3. Update balance</div>
                <div>4. Record transaction</div>
                <div>5. Send confirmation</div>
              </div>
            </div>
          )}
          <p className="text-purple-900 text-xs mt-4 italic">
            Users don't need to know this complexity!
          </p>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Principle:</h3>
        <p className="text-indigo-900 mb-3">
          <strong>Design your objects for the user's perspective.</strong> Think about what they need to do, not how you'll make it work internally. Hide the complexity.
        </p>
        <p className="text-indigo-900 italic">
          This is why a web browser is so successful—it has a simple interface (address bar, buttons) but incredibly complex implementation underneath.
        </p>
      </div>
    </div>
  );
};

// Section: Minimal Interface
const MinimalInterfaceSection = () => {
  const [tvMode, setTvMode] = useState('simple');

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📺 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>TV remote control:</strong> A simple remote has power, volume, and channel buttons—just what you need. A remote with 100 buttons for every possible setting is overwhelming and terrible. Good design is simplicity.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            onClick={() => setTvMode('simple')}
            className={`flex-1 py-2 rounded-lg font-bold transition-all ${
              tvMode === 'simple'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            📱 Simple Remote
          </button>
          <button
            onClick={() => setTvMode('complex')}
            className={`flex-1 py-2 rounded-lg font-bold transition-all ${
              tvMode === 'complex'
                ? 'bg-red-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            🎛️ Complex Remote
          </button>
        </div>

        {tvMode === 'simple' && (
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-lg border-2 border-emerald-200">
            <h3 className="text-2xl font-bold text-emerald-900 mb-6 text-center">Simple Remote - Perfect!</h3>
            <div className="max-w-sm mx-auto space-y-4">
              <button className="w-full bg-emerald-600 text-white py-4 rounded-lg font-bold hover:bg-emerald-700 transition-colors text-lg">
                ⏻️ Power
              </button>
              <div className="grid grid-cols-3 gap-3">
                <button className="bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">▲</button>
                <button className="bg-white border-2 border-emerald-400 text-emerald-900 font-bold rounded-lg">CH</button>
                <button className="bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">▼</button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <button className="bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">-</button>
                <button className="bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">MUTE</button>
                <button className="bg-emerald-600 text-white py-3 rounded-lg font-bold hover:bg-emerald-700">+</button>
              </div>
            </div>
            <p className="text-emerald-900 text-center mt-6 font-bold">
              😊 Simple, intuitive, does what you need!
            </p>
          </div>
        )}

        {tvMode === 'complex' && (
          <div className="bg-gradient-to-br from-red-50 to-red-100 p-8 rounded-lg border-2 border-red-200">
            <h3 className="text-2xl font-bold text-red-900 mb-6 text-center">Complex Remote - Overwhelming!</h3>
            <div className="max-w-sm mx-auto bg-slate-800 text-white p-4 rounded-lg">
              <div className="grid grid-cols-4 gap-2 text-xs font-bold">
                {['POWER', 'STANDBY', 'SLEEP', 'DEMO', 'GAMING', 'CINEMA', 'SPORT', 'MUSIC', 'BRIGHT', 'DARK', 'ZOOM', 'PIP', 'FAV', 'RECALL', 'GUIDE', 'INFO', 'MENU', 'EXIT', 'UP', 'DOWN', 'LEFT', 'RIGHT', 'OK', 'BACK', 'VOL+', 'VOL-', 'CH+', 'CH-', 'MUTE', 'TEXT', 'SUBTITLE', 'LANG', 'ASPECT', 'ARC', 'HDMI', 'SOURCE', 'INPUT', 'PICTURE', 'SOUND', 'SETUP', 'BLUETOOTH', 'WIFI', 'APP', 'NETFLIX', 'YOUTUBE', 'PRIME', 'DISNEY', 'HULU', 'RECORD', 'PLAY', 'PAUSE', 'STOP', 'FF', 'RW', 'NEXT', 'PREV'].map((btn) => (
                  <button key={btn} className="bg-slate-700 hover:bg-slate-600 py-1 px-2 rounded">
                    {btn}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-red-900 text-center mt-6 font-bold">
              😵 Too many buttons! Where do I even start?
            </p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Minimal Interface Principle:</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Expose Only What's Needed:</strong> Users need power, volume, and channels. That's it.</li>
          <li><strong>Hide Advanced Features:</strong> Settings can be in menus for power users.</li>
          <li><strong>Make It Intuitive:</strong> Simple interfaces are easy to learn and use.</li>
          <li><strong>Easier to Maintain:</strong> Fewer buttons means fewer things that can break.</li>
        </ul>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">✅ When Designing Objects:</h3>
        <p className="text-emerald-900">
          Ask yourself: "What is the absolute minimum a user needs to interact with this object?" Keep your public methods (interface) small and focused. Hide the rest.
        </p>
      </div>
    </div>
  );
};

// Final Quiz
const FinalQuizSection = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is the primary goal of abstract thinking in OO?',
      options: [
        'Write as much code as possible',
        'Hide complexity and think about WHAT objects do, not HOW they do it',
        'Make everything visible to users',
        'Avoid using methods',
      ],
      correctAnswer: 1,
      explanation: 'Abstract thinking focuses on the user\'s perspective—what they need to do with an object. The complex implementation details are hidden.',
    },
    {
      id: 2,
      text: 'What does "minimal interface" mean?',
      options: [
        'Interfaces are small text files',
        'Expose only the methods and data that users actually need',
        'Hide everything from users',
        'Use as few objects as possible',
      ],
      correctAnswer: 1,
      explanation: 'A minimal interface shows only what\'s essential. Like a TV remote with just power, volume, and channel buttons—not 100 buttons.',
    },
    {
      id: 3,
      text: 'Which of these is a correct way to think about OO design?',
      options: [
        'Ask "what are all the steps?" then code them',
        'Ask "what objects do I need?" and "what can they do?"',
        'Put all data in one big object',
        'Avoid using inheritance at all costs',
      ],
      correctAnswer: 1,
      explanation: 'OO thinking starts with identifying objects and their behaviors, not with listing steps. This leads to better, more maintainable code.',
    },
    {
      id: 4,
      text: 'Why is encapsulation combined with abstract thinking powerful?',
      options: [
        'It makes code longer',
        'It allows users to focus on what objects do, while internal changes don\'t break their code',
        'It eliminates the need for methods',
        'It requires less thinking',
      ],
      correctAnswer: 1,
      explanation: 'Encapsulation + abstract thinking = users work with simple interfaces while you can freely change the internal implementation. That\'s flexibility!',
    },
    {
      id: 5,
      text: 'What is the connection between all the OO concepts you\'ve learned?',
      options: [
        'They are unrelated; pick and choose which to use',
        'They all work together to create organized, maintainable, flexible code',
        'Only inheritance matters; forget the rest',
        'They complicate programming unnecessarily',
      ],
      correctAnswer: 1,
      explanation: 'Objects + Classes + Encapsulation + Inheritance + Polymorphism + Composition form a complete system for writing great software.',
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
        <h2 className="text-3xl font-bold mb-2">🏆 Final Quiz & Summary</h2>
        <p>Test your understanding of abstract thinking and OO design principles</p>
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
        <div className={`p-8 rounded-lg text-center border-2 ${score >= 80 ? 'bg-emerald-100 border-emerald-600' : score >= 60 ? 'bg-amber-100 border-amber-600' : 'bg-red-100 border-red-600'}`}>
          <div className="text-6xl font-bold mb-4">
            {score >= 90 && '🎉'}
            {score >= 80 && score < 90 && '⭐'}
            {score >= 60 && score < 80 && '👍'}
            {score < 60 && '💪'}
          </div>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold mb-4 ${score >= 80 ? 'text-emerald-900' : score >= 60 ? 'text-amber-900' : 'text-red-900'}`}>
            {score >= 95 && 'Perfect! You\'ve mastered OO thinking! 🌟'}
            {score >= 80 && score < 95 && 'Excellent! You have a strong understanding of OO concepts.'}
            {score >= 60 && score < 80 && 'Good effort! Review the concepts and try again to improve.'}
            {score < 60 && 'Keep practicing! OO thinking takes time to develop.'}
          </p>

          <div className="bg-white p-6 rounded-lg mt-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 mb-3">📚 What You've Learned:</h3>
            <ul className="space-y-2 text-slate-700">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Objects combine data and behavior in one entity</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Classes are blueprints; objects are instances</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Encapsulation hides complexity behind simple interfaces</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Inheritance enables code reuse through parent-child relationships</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Polymorphism lets different objects respond to the same message</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Composition combines objects as parts of a whole</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Abstract thinking focuses on WHAT not HOW</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-emerald-600 mt-1 flex-shrink-0" />
                <span>Minimal interfaces expose only what's needed</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 p-4 bg-indigo-100 rounded-lg text-indigo-900">
            <p className="font-bold mb-2">🚀 Next Steps:</p>
            <p>You now understand the fundamental principles of object-oriented programming! Practice these concepts in real code, and you'll become a better programmer. Remember: OO is a way of thinking, not just syntax!</p>
          </div>
        </div>
      )}
    </div>
  );
};

// Main Component
const OOPLearning = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSection },
    { id: 1, title: 'Procedural Programming', icon: '⚙️', component: ProceduralSection },
    { id: 2, title: 'Object-Oriented Programming', icon: '🎯', component: OOPSection },
    { id: 3, title: 'What is an Object?', icon: '📦', component: ObjectSection },
    { id: 4, title: 'What is a Class?', icon: '📐', component: ClassSection },
    { id: 5, title: 'Quiz 1', icon: '📝', component: Quiz1Section },
    { id: 6, title: 'Encapsulation', icon: '🔒', component: EncapsulationSection },
    { id: 7, title: 'Interface vs Implementation', icon: '🚗', component: InterfaceSection },
    { id: 8, title: 'Quiz 2', icon: '📝', component: Quiz2Section },
    { id: 9, title: 'Inheritance', icon: '👨‍👩‍👧‍👦', component: InheritanceSection },
    { id: 10, title: 'Polymorphism', icon: '🎨', component: PolymorphismSection },
    { id: 11, title: 'Composition', icon: '🏗️', component: CompositionSection },
    { id: 12, title: 'Quiz 3', icon: '📝', component: Quiz3Section },
    { id: 13, title: 'Chapter 2 Intro', icon: '💡', component: Chapter2Section },
    { id: 14, title: 'Abstract Thinking', icon: '🧠', component: AbstractThinkingSection },
    { id: 15, title: 'Minimal Interface', icon: '📺', component: MinimalInterfaceSection },
    { id: 16, title: 'Final Quiz', icon: '🏆', component: FinalQuizSection },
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
              OOP Learning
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

export default OOPLearning;
