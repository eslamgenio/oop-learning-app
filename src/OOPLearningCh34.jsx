import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Book, Check, X, RotateCcw } from 'lucide-react';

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

// Reusable Quiz Question Component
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
                ? 'border-slate-300 text-slate-600'
                : 'border-slate-300 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50 cursor-pointer'
            }`}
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
          <p className={isCorrect ? 'text-emerald-800' : 'text-red-800'}>{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

// Section: Welcome
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 rounded-xl">
      <h2 className="text-3xl font-bold mb-3">Chapters 3 & 4: Advanced Concepts & Class Anatomy</h2>
      <p className="text-lg text-indigo-100">
        Dive deeper into the mechanics of OOP and learn how to build professional classes
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3">📚 What You'll Learn</h3>
        <ul className="space-y-2 text-amber-900">
          <li>✓ How constructors initialize objects safely</li>
          <li>✓ Strategies for handling errors gracefully</li>
          <li>✓ Understanding variable scope</li>
          <li>✓ Advanced features: operator overloading & inheritance</li>
          <li>✓ Class anatomy and design best practices</li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3">🚀 Why It Matters</h3>
        <p className="text-emerald-900 mb-3">
          These chapters teach you how real, professional classes are built:
        </p>
        <ul className="space-y-2 text-emerald-900">
          <li>✓ Proper initialization and setup</li>
          <li>✓ Robust error handling</li>
          <li>✓ Data protection and validation</li>
          <li>✓ Clean, maintainable code</li>
        </ul>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <p className="text-indigo-900 text-lg">
        <strong>Get ready!</strong> You'll build real classes, handle errors, and understand how to protect your data. Let's begin!
      </p>
    </div>
  </div>
);

// Section: Constructors
const ConstructorSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🏗️ Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Building a new house:</strong> When you buy a new house, it comes initialized properly: power is on, water runs, locks work, foundation is solid. You don't get a house in a broken state!
      </p>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-xl font-bold text-indigo-900 mb-3">Key Facts About Constructors:</h3>
      <ul className="space-y-2 text-indigo-900">
        <li><strong>Name:</strong> Same as the class name</li>
        <li><strong>Return Type:</strong> NONE (not even void)</li>
        <li><strong>Purpose:</strong> Create a safe, stable initial state</li>
        <li><strong>Called:</strong> Automatically when you use the <code className="bg-indigo-100 px-2 py-1 rounded">new</code> keyword</li>
        <li><strong>Default:</strong> Java provides one automatically if you don't write it</li>
      </ul>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4">Default Constructor</h3>
        <div className="bg-white p-4 rounded border-2 border-cyan-400 mb-4 font-mono text-sm text-cyan-900">
          public Cabbie() &#123;&#125;
        </div>
        <p className="text-cyan-900">Takes no parameters. Sets safe initial values for all attributes.</p>
        <p className="text-cyan-900 text-sm mt-2 italic">Example: new Cabbie() creates a cabbie with default name and empty cab.</p>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">Parameterized Constructor</h3>
        <div className="bg-white p-4 rounded border-2 border-purple-400 mb-4 font-mono text-sm text-purple-900">
          public Cabbie(String name) &#123;&#125;
        </div>
        <p className="text-purple-900">Takes specific values to initialize the object with custom data.</p>
        <p className="text-purple-900 text-sm mt-2 italic">Example: new Cabbie("John") creates John's cabbie object.</p>
      </div>
    </div>

    <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
      <h3 className="font-bold text-emerald-900 mb-2">✓ Constructor Overloading:</h3>
      <p className="text-emerald-900">
        You can have multiple constructors with the same name but different parameter lists. Java knows which one to call based on the arguments you provide!
      </p>
    </div>
  </div>
);

// Section: Constructor Workshop
const ConstructorWorkshopSection = () => {
  const [constructorMode, setConstructorMode] = useState('default');
  const [constructedObjects, setConstructedObjects] = useState([]);

  const handleConstructorCreate = () => {
    if (constructorMode === 'default') {
      setConstructedObjects([...constructedObjects, {
        id: Date.now(),
        type: 'default',
        name: 'Cabbie_' + (constructedObjects.length + 1)
      }]);
    } else {
      setConstructedObjects([...constructedObjects, {
        id: Date.now(),
        type: 'parameterized',
        name: 'new Cabbie("Driver' + (constructedObjects.length + 1) + '")'
      }]);
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Interactive: Create objects using different constructors!</p>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border-2 border-slate-200">
        <label className="text-slate-900 font-bold block mb-4">Choose Constructor Type:</label>
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setConstructorMode('default')}
            className={`flex-1 px-4 py-2 rounded-lg font-bold transition-all ${
              constructorMode === 'default'
                ? 'bg-cyan-600 text-white'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-cyan-400'
            }`}
          >
            Default Constructor
          </button>
          <button
            onClick={() => setConstructorMode('parameterized')}
            className={`flex-1 px-4 py-2 rounded-lg font-bold transition-all ${
              constructorMode === 'parameterized'
                ? 'bg-purple-600 text-white'
                : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-purple-400'
            }`}
          >
            Parameterized Constructor
          </button>
        </div>

        <button
          onClick={handleConstructorCreate}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-all transform hover:scale-105"
        >
          Create New Object
        </button>
      </div>

      <div className="space-y-3">
        <h3 className="font-bold text-slate-900">Created Objects:</h3>
        {constructedObjects.length === 0 ? (
          <p className="text-slate-600 italic">No objects created yet. Click above to create one!</p>
        ) : (
          <div className="space-y-2">
            {constructedObjects.map((obj) => (
              <div key={obj.id} className="bg-emerald-100 border-l-4 border-emerald-600 p-4 rounded">
                <p className="font-mono text-emerald-900">{obj.name}</p>
                <p className="text-sm text-emerald-800 mt-1">
                  Type: {obj.type === 'default' ? 'Default (safe initialization)' : 'Parameterized (custom values)'}
                </p>
              </div>
            ))}
          </div>
        )}
        {constructedObjects.length > 0 && (
          <button
            onClick={() => setConstructedObjects([])}
            className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg font-bold hover:bg-slate-400 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="font-bold text-amber-900 mb-2">💡 What's Happening?</h3>
        <p className="text-amber-900">Each click calls the constructor. With default, you see basic initialization. With parameterized, the constructor receives specific values to initialize properly.</p>
      </div>
    </div>
  );
};

// Section: Error Handling
const ErrorHandlingSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">⚠️ Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Cooking:</strong> (1) Ignore = burn food and don't care. (2) Abort = burn food, throw everything away. (3) Recover = burn food, salvage what you can. (4) Try/Catch = put a lid on it (safety net), so if it burns, the lid catches the heat!
      </p>
    </div>

    <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border-2 border-red-200">
      <h3 className="text-xl font-bold text-red-900 mb-4">Four Error Handling Strategies</h3>
      <div className="space-y-3">
        <div className="bg-white p-4 rounded border-l-4 border-red-600">
          <p className="font-bold text-red-900">1. Ignore ❌</p>
          <p className="text-red-800 text-sm mt-1">Pretend nothing is wrong. User loses work! System crashes!</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-orange-600">
          <p className="font-bold text-orange-900">2. Check & Abort ⏹️</p>
          <p className="text-orange-800 text-sm mt-1">Stop everything. Better, but user loses progress.</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-blue-600">
          <p className="font-bold text-blue-900">3. Check & Recover 🔧</p>
          <p className="text-blue-800 text-sm mt-1">Try to fix it automatically. Much better!</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-emerald-600">
          <p className="font-bold text-emerald-900">4. Try/Catch ✅</p>
          <p className="text-emerald-800 text-sm mt-1">Catch exceptions and handle them gracefully. BEST!</p>
        </div>
      </div>
    </div>

    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border-2 border-indigo-200">
      <h3 className="text-xl font-bold text-indigo-900 mb-3">Try/Catch Pattern</h3>
      <div className="bg-white p-4 rounded border-2 border-indigo-400 font-mono text-sm text-indigo-900 space-y-1">
        <div>try &#123;</div>
        <div className="ml-4">// risky code like: 10 / 0</div>
        <div>&#125; catch(Exception e) &#123;</div>
        <div className="ml-4">// handle the problem safely</div>
        <div>&#125;</div>
      </div>
      <p className="text-indigo-900 text-sm mt-3">When an exception is thrown in try, the catch block runs and handles it!</p>
    </div>
  </div>
);

// Section: Error Handling Simulator
const ErrorHandlingSimulatorSection = () => {
  const [errorStrategy, setErrorStrategy] = useState(null);
  const [errorResult, setErrorResult] = useState(null);

  const handleErrorStrategy = (strategy) => {
    setErrorStrategy(strategy);
    switch(strategy) {
      case 'ignore':
        setErrorResult({ status: 'crashed', message: '💥 CRASH! Division by zero caused total failure. User loses all work!' });
        break;
      case 'abort':
        setErrorResult({ status: 'aborted', message: '⏹️ Operation stopped. User loses unsaved progress.' });
        break;
      case 'recover':
        setErrorResult({ status: 'recovered', message: '🔧 System auto-recovered: returned 0 instead of dividing by zero. User continues.' });
        break;
      case 'try-catch':
        setErrorResult({ status: 'caught', message: '✅ Exception caught! Program continues safely with error message displayed to user.' });
        break;
      default:
        break;
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Choose a strategy for handling: <code className="bg-slate-100 px-2 py-1 rounded">int result = 10 / 0;</code></p>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleErrorStrategy('ignore')}
          className={`p-3 rounded-lg font-bold transition-all ${
            errorStrategy === 'ignore'
              ? 'bg-red-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-red-400'
          }`}
        >
          Ignore
        </button>
        <button
          onClick={() => handleErrorStrategy('abort')}
          className={`p-3 rounded-lg font-bold transition-all ${
            errorStrategy === 'abort'
              ? 'bg-orange-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-orange-400'
          }`}
        >
          Check & Abort
        </button>
        <button
          onClick={() => handleErrorStrategy('recover')}
          className={`p-3 rounded-lg font-bold transition-all ${
            errorStrategy === 'recover'
              ? 'bg-blue-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-blue-400'
          }`}
        >
          Check & Recover
        </button>
        <button
          onClick={() => handleErrorStrategy('try-catch')}
          className={`p-3 rounded-lg font-bold transition-all ${
            errorStrategy === 'try-catch'
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-emerald-400'
          }`}
        >
          Try/Catch
        </button>
      </div>

      {errorResult && (
        <div className={`p-6 rounded-lg border-l-4 ${
          errorResult.status === 'crashed' ? 'bg-red-100 border-red-600 text-red-900' :
          errorResult.status === 'aborted' ? 'bg-orange-100 border-orange-600 text-orange-900' :
          errorResult.status === 'recovered' ? 'bg-blue-100 border-blue-600 text-blue-900' :
          'bg-emerald-100 border-emerald-600 text-emerald-900'
        }`}>
          <p className="font-bold mb-1">Result:</p>
          <p>{errorResult.message}</p>
        </div>
      )}

      <div className="bg-slate-50 p-6 rounded-lg border-2 border-slate-200">
        <h3 className="font-bold text-slate-900 mb-3">Strategy Comparison:</h3>
        <div className="space-y-2 text-sm text-slate-700">
          <div><strong>Ignore:</strong> 💥 Total disaster, user loses work</div>
          <div><strong>Abort:</strong> ⏹️ Stops program, loses progress</div>
          <div><strong>Recover:</strong> 🔧 Auto-fixes, continues with defaults</div>
          <div><strong>Try/Catch:</strong> ✅ Catches error, handles gracefully</div>
        </div>
      </div>
    </div>
  );
};

// Section: Variable Scope
const ScopeSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🔍 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Rooms in a house:</strong> A tool in a toolbox (local) is only useful while you're in that room. A light switch in your kitchen (object attribute) is available to all methods in that object. A water main (class/static) is shared by the whole neighborhood!
      </p>
    </div>

    <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
      <h3 className="text-xl font-bold text-cyan-900 mb-4">Three Types of Scope</h3>
      <div className="space-y-3">
        <div className="bg-white p-4 rounded border-l-4 border-cyan-600">
          <p className="font-bold text-cyan-900">Local Attributes</p>
          <p className="text-cyan-800 text-sm mt-1">Live inside a method only. Destroyed when the method ends.</p>
          <p className="font-mono text-xs text-cyan-700 mt-2">int tempVariable = 42;</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-purple-600">
          <p className="font-bold text-purple-900">Object Attributes</p>
          <p className="text-purple-800 text-sm mt-1">Declared at class level. Shared across all methods. Each object gets its own copy.</p>
          <p className="font-mono text-xs text-purple-700 mt-2">private String name;</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-emerald-600">
          <p className="font-bold text-emerald-900">Class Attributes (static)</p>
          <p className="text-emerald-800 text-sm mt-1">ONE shared copy across ALL objects of the class.</p>
          <p className="font-mono text-xs text-emerald-700 mt-2">private static int totalCabbies = 0;</p>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">🎯 Key Rule:</h3>
      <p className="text-indigo-900">The smaller the scope, the better. Local variables are safest. Then object attributes. Class attributes should be rare.</p>
    </div>
  </div>
);

// Section: Scope Explorer
const ScopeExplorerSection = () => {
  const [scopeHighlight, setScopeHighlight] = useState(null);
  const [localVars, setLocalVars] = useState(1);

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Click to see what variables are accessible in different parts of the code:</p>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border-2 border-slate-200">
        <h3 className="font-bold text-slate-900 mb-4">Scope Visualization</h3>

        <div className="bg-white p-4 rounded border-2 border-slate-300 mb-4 font-mono text-sm text-slate-900 space-y-2">
          <div className="font-bold text-slate-700">class Cabbie &#123;</div>
          <div className="ml-4">private String name; // ← Object Attribute</div>
          <div className="ml-4">private static int totalCabbies = 0; // ← Class Attribute</div>

          <div className="ml-4 mt-3">
            <div className="font-bold text-slate-700">public void drive() &#123;</div>
            <div className="ml-4">
              <button
                onClick={() => setScopeHighlight('local')}
                className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                  scopeHighlight === 'local'
                    ? 'bg-cyan-500 text-white'
                    : 'bg-cyan-100 text-cyan-900 hover:bg-cyan-200'
                }`}
              >
                int speed = 50; // ← Local Variable
              </button>
            </div>
            <div className="ml-4 text-slate-600">// Can use: speed, name, totalCabbies</div>
            <div className="ml-4">&#125;</div>
          </div>

          <div className="ml-4">
            <div className="font-bold text-slate-700">public void park() &#123;</div>
            <div className="ml-4">
              <button
                onClick={() => setScopeHighlight('local2')}
                className={`px-3 py-1 rounded text-xs font-bold transition-all ${
                  scopeHighlight === 'local2'
                    ? 'bg-purple-500 text-white'
                    : 'bg-purple-100 text-purple-900 hover:bg-purple-200'
                }`}
              >
                int position = 0; // ← Different Local Variable
              </button>
            </div>
            <div className="ml-4 text-slate-600">// Can use: position, name, totalCabbies</div>
            <div className="ml-4">// Cannot use: speed (it's in drive method)</div>
            <div className="ml-4">&#125;</div>
          </div>

          <div>&#125;</div>
        </div>

        {scopeHighlight && (
          <div className="bg-emerald-100 border-l-4 border-emerald-600 p-4 rounded">
            {scopeHighlight === 'local' && (
              <div>
                <p className="font-bold text-emerald-900">Local Scope: speed</p>
                <p className="text-emerald-800 text-sm mt-1">Only accessible inside the drive() method. Destroyed when drive() ends.</p>
              </div>
            )}
            {scopeHighlight === 'local2' && (
              <div>
                <p className="font-bold text-emerald-900">Local Scope: position</p>
                <p className="text-emerald-800 text-sm mt-1">Only accessible inside the park() method. Cannot access speed (different method).</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Section: Operator Overloading & Multiple Inheritance
const OperatorOverloadingSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">⚡ Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>The + symbol:</strong> For numbers it adds (5 + 3 = 8). For strings it concatenates ("Hello" + "World" = "HelloWorld"). Same symbol, different meanings!
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border-2 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-4">Operator Overloading</h3>
        <p className="text-orange-900 mb-3">Same operator, different behavior:</p>
        <div className="bg-white p-3 rounded border border-orange-400 font-mono text-xs text-orange-900 space-y-1">
          <div>5 + 3 → 8 (addition)</div>
          <div>"Hi" + "!" → "Hi!" (concat)</div>
          <div>[1,2] + [3] → [4] (array sum)</div>
        </div>
        <p className="text-orange-900 text-sm mt-3">C++ allows custom +. Java removed this—too confusing!</p>
      </div>

      <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border-2 border-red-200">
        <h3 className="text-xl font-bold text-red-900 mb-4">Multiple Inheritance</h3>
        <p className="text-red-900 mb-3">Inheriting from TWO parent classes:</p>
        <p className="text-red-900 text-sm mb-3">Real-world: A student is BOTH an athlete AND a musician. Inheritance from both?</p>
        <ul className="text-red-900 text-sm space-y-1">
          <li>✓ C++: Yes, very powerful</li>
          <li>✗ Java/.NET: No, too complex!</li>
          <li>✓ Solution: Use interfaces instead</li>
        </ul>
      </div>
    </div>

    <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
      <h3 className="font-bold text-emerald-900 mb-2">Key Insight:</h3>
      <p className="text-emerald-900">Java and .NET made design choices to keep code simpler and safer. They removed features that can confuse programmers, even if powerful.</p>
    </div>
  </div>
);

// Section: Object Operations
const ObjectOperationsSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📚 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Photocopying a book:</strong> Shallow copy = copy only the table of contents (links still point to original chapters). Deep copy = copy the entire book with all chapters independent.
      </p>
    </div>

    <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
      <h3 className="text-xl font-bold text-cyan-900 mb-4">Two Types of Copying</h3>
      <div className="space-y-3">
        <div className="bg-white p-4 rounded border-l-4 border-red-600">
          <p className="font-bold text-red-900">Shallow Copy</p>
          <p className="text-red-800 text-sm mt-1">Copies only REFERENCES. Both point to same sub-objects.</p>
          <p className="text-red-800 text-sm font-mono mt-2">Change originalCar → copiedCar also changes! ⚠️</p>
        </div>
        <div className="bg-white p-4 rounded border-l-4 border-emerald-600">
          <p className="font-bold text-emerald-900">Deep Copy</p>
          <p className="text-emerald-800 text-sm mt-1">Copies EVERYTHING. Completely independent objects.</p>
          <p className="text-emerald-800 text-sm font-mono mt-2">Change originalCar → copiedCar unaffected! ✅</p>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">💡 Example:</h3>
      <div className="bg-white p-4 rounded border border-indigo-300 font-mono text-sm text-indigo-900">
        <div>Person p1 = new Person("John");</div>
        <div>Person p2 = p1; // Shallow copy (same reference!)</div>
        <div>p2.setName("Mary"); // Both p1 and p2 are "Mary"!</div>
      </div>
    </div>
  </div>
);

// Section: Deep vs Shallow Copy
const DeepShallowCopySection = () => {
  const [copyMode, setCopyMode] = useState(null);
  const [copyResult, setCopyResult] = useState(null);

  const handleDeepCopy = (type) => {
    setCopyMode(type);
    if (type === 'shallow') {
      setCopyResult({
        type: 'shallow',
        message: 'Original and Copy both point to the same sub-objects. Change one = change both! 🔗',
        icon: '⚠️'
      });
    } else {
      setCopyResult({
        type: 'deep',
        message: 'Original and Copy are completely independent. Each has its own copies of everything. ✅',
        icon: '✅'
      });
    }
  };

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Let's see the difference visually!</p>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleDeepCopy('shallow')}
          className={`p-4 rounded-lg font-bold transition-all ${
            copyMode === 'shallow'
              ? 'bg-red-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-red-400'
          }`}
        >
          Try Shallow Copy
        </button>
        <button
          onClick={() => handleDeepCopy('deep')}
          className={`p-4 rounded-lg font-bold transition-all ${
            copyMode === 'deep'
              ? 'bg-emerald-600 text-white'
              : 'bg-white text-slate-700 border-2 border-slate-300 hover:border-emerald-400'
          }`}
        >
          Try Deep Copy
        </button>
      </div>

      {copyMode && (
        <div className="space-y-4">
          {copyMode === 'shallow' ? (
            <div className="space-y-3">
              <div className="bg-red-50 p-4 rounded border border-red-300">
                <p className="font-bold text-red-900">Original Person Object:</p>
                <div className="mt-2 ml-4 text-sm text-red-900 space-y-1 font-mono">
                  <div>name: "John"</div>
                  <div>car: 🔗 Points to Car#001</div>
                </div>
              </div>
              <div className="text-center text-slate-600 font-bold">🔗 Shallow copy = copy references only</div>
              <div className="bg-red-50 p-4 rounded border border-red-300">
                <p className="font-bold text-red-900">Copied Object:</p>
                <div className="mt-2 ml-4 text-sm text-red-900 space-y-1 font-mono">
                  <div>name: "John" (new copy)</div>
                  <div>car: 🔗 Points to Car#001 (SAME!)</div>
                </div>
              </div>
              <div className="bg-red-100 border-l-4 border-red-600 p-4 rounded">
                <p className="font-bold text-red-900">⚠️ Problem:</p>
                <p className="text-red-900 text-sm">Both point to the same car! Modify car in copy = original car also changes!</p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="bg-emerald-50 p-4 rounded border border-emerald-300">
                <p className="font-bold text-emerald-900">Original Person Object:</p>
                <div className="mt-2 ml-4 text-sm text-emerald-900 space-y-1 font-mono">
                  <div>name: "John"</div>
                  <div>car: Points to Car#001</div>
                </div>
              </div>
              <div className="text-center text-slate-600 font-bold">📚 Deep copy = copy everything independently</div>
              <div className="bg-emerald-50 p-4 rounded border border-emerald-300">
                <p className="font-bold text-emerald-900">Copied Object (Completely Independent):</p>
                <div className="mt-2 ml-4 text-sm text-emerald-900 space-y-1 font-mono">
                  <div>name: "John" (new copy)</div>
                  <div>car: Points to Car#002 (NEW!)</div>
                </div>
              </div>
              <div className="bg-emerald-100 border-l-4 border-emerald-600 p-4 rounded">
                <p className="font-bold text-emerald-900">✅ Solution:</p>
                <p className="text-emerald-900 text-sm">Completely separate! Modify copy's car = original car unaffected!</p>
              </div>
            </div>
          )}

          {copyResult && (
            <div className="bg-amber-100 border-l-4 border-amber-600 p-4 rounded">
              <p className="text-amber-900"><strong>{copyResult.icon} {copyResult.message}</strong></p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Section: Chapter 3 Quiz
const Chapter3QuizSection = () => {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);

  const questions = [
    {
      text: "What is a constructor?",
      options: [
        "A special method that initializes a new object",
        "A method that destroys objects",
        "A method that copies objects",
        "A regular method"
      ],
      correctAnswer: 0,
      explanation: "A constructor is called automatically when you create an object with 'new'. It sets up the initial state."
    },
    {
      text: "What is the best way to handle errors?",
      options: [
        "Ignore them",
        "Check and abort",
        "Check and recover",
        "Use try/catch"
      ],
      correctAnswer: 3,
      explanation: "Try/catch is the best approach. It catches exceptions and handles them gracefully without crashing."
    },
    {
      text: "Local variables are accessible...",
      options: [
        "Everywhere in the program",
        "Only inside their method",
        "Across all objects",
        "In the whole class"
      ],
      correctAnswer: 1,
      explanation: "Local variables exist only within the method where they're declared. They're destroyed when the method ends."
    },
    {
      text: "A static/class attribute is...",
      options: [
        "One copy per object",
        "One shared copy for ALL objects",
        "Only accessible locally",
        "Never used"
      ],
      correctAnswer: 1,
      explanation: "Static attributes are shared across all instances of a class. Changing it affects every object."
    },
    {
      text: "In a shallow copy...",
      options: [
        "Everything is fully duplicated",
        "Nothing is copied",
        "Only references are copied, sub-objects are shared",
        "Only primitives are copied"
      ],
      correctAnswer: 2,
      explanation: "Shallow copy copies the references but not the objects they point to. Both copies share the same sub-objects."
    }
  ];

  const handleSubmit = () => {
    const correct = Object.entries(quizAnswers).filter(([k, v]) => {
      const qIdx = parseInt(k.split('-')[1]);
      return v === questions[qIdx].correctAnswer;
    }).length;

    if (correct >= 4) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    alert(`You got ${correct}/${questions.length} correct!`);
  };

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Test your knowledge on Chapter 3 concepts!</p>
      <Confetti show={showConfetti} />

      {questions.map((question, idx) => (
        <div key={idx} className="bg-white p-6 rounded-lg border-l-4 border-indigo-600">
          <QuizQuestion
            question={question}
            onAnswer={(answerIdx) => setQuizAnswers({ ...quizAnswers, [`q-${idx}`]: answerIdx })}
            answered={quizAnswers[`q-${idx}`] !== undefined}
            selectedAnswer={quizAnswers[`q-${idx}`]}
          />
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors"
      >
        Submit Quiz
      </button>
    </div>
  );
};

// Section: Class Name & Comments
const ClassNameCommentsSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
      <h3 className="text-xl font-bold text-amber-900 mb-4">📛 Class Naming</h3>
      <p className="text-amber-900 mb-3">The class name identifies what it represents:</p>
      <div className="bg-white p-4 rounded border border-amber-400 font-mono text-sm text-amber-900 mb-3">
        public class Cabbie &#123; // Represents a taxi driver
      </div>
      <ul className="text-amber-900 text-sm space-y-1">
        <li>✓ Must be descriptive and clear</li>
        <li>✓ Matches the file name (Cabbie.java)</li>
        <li>✓ Usually a noun (Car, Person, Account)</li>
        <li>✓ First letter capitalized</li>
      </ul>
    </div>

    <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
      <h3 className="text-xl font-bold text-cyan-900 mb-4">💬 Comments</h3>
      <p className="text-cyan-900 mb-3">Comments explain code to humans:</p>
      <div className="bg-white p-4 rounded border border-cyan-400 font-mono text-sm text-cyan-900 space-y-2 mb-3">
        <div>// Single line comment</div>
        <div>/* Multi-line comment</div>
        <div>   spans multiple lines */</div>
      </div>
      <p className="text-cyan-900 text-sm">Good comments explain WHY, not WHAT. The code shows WHAT it does!</p>
    </div>

    <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
      <h3 className="font-bold text-emerald-900 mb-2">✓ Best Practices:</h3>
      <ul className="space-y-1 text-emerald-900 text-sm">
        <li>• Comment complex logic</li>
        <li>• Explain design decisions</li>
        <li>• Keep comments up-to-date</li>
        <li>• Don't comment obvious code</li>
      </ul>
    </div>
  </div>
);

// Section: Attributes
const AttributesSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🔐 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Your wallet:</strong> You don't let strangers reach in and grab your cash. Instead, you give them money (controlled access). Same idea: attributes are PRIVATE, accessed via getters/setters!
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
        <h3 className="text-xl font-bold text-purple-900 mb-4">Object Attributes</h3>
        <p className="text-purple-900 mb-3">Each object gets its own copy:</p>
        <div className="bg-white p-3 rounded border border-purple-400 font-mono text-xs text-purple-900 mb-3">
          private String name;
        </div>
        <p className="text-purple-900 text-sm">John's name ≠ Mary's name. Each cabbie has their own identity.</p>
      </div>

      <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border-2 border-blue-200">
        <h3 className="text-xl font-bold text-blue-900 mb-4">Class Attributes (static)</h3>
        <p className="text-blue-900 mb-3">ONE shared copy for ALL objects:</p>
        <div className="bg-white p-3 rounded border border-blue-400 font-mono text-xs text-blue-900 mb-3">
          private static String companyName;
        </div>
        <p className="text-blue-900 text-sm">ALL cabbies work for the same company. If it changes, everyone sees it!</p>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">🎯 Golden Rule:</h3>
      <p className="text-indigo-900">ALL attributes should be PRIVATE! Provide controlled access via getters and setters. This protects your data!</p>
    </div>
  </div>
);

// Section: Build-a-Cabbie Class
const BuildCabbieSection = () => {
  const [cabbieClass, setCabbieClass] = useState({
    name: '',
    comments: false,
    attributes: { name: false, companyName: false, myCab: false },
    defaultConstructor: false,
    parameterizedConstructor: false,
    getters: false,
    setters: false,
  });

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Assemble the Cabbie class piece by piece! Check off what you add:</p>

      <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6 rounded-lg border-2 border-slate-200 space-y-4">
        <div className="space-y-2">
          <label className="text-slate-900 font-bold block">Class Name:</label>
          <input
            type="text"
            value={cabbieClass.name || 'Cabbie'}
            onChange={(e) => setCabbieClass({ ...cabbieClass, name: e.target.value })}
            className="w-full bg-white text-slate-900 px-3 py-2 rounded border border-slate-300 focus:border-indigo-500 focus:outline-none"
            placeholder="Enter class name"
          />
          {cabbieClass.name && <p className="text-emerald-600 text-sm">✓ Class named: {cabbieClass.name}</p>}
        </div>

        <label className="text-slate-900 font-bold flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={cabbieClass.comments}
            onChange={(e) => setCabbieClass({ ...cabbieClass, comments: e.target.checked })}
            className="w-5 h-5"
          />
          Add Comments
        </label>
        {cabbieClass.comments && <p className="text-emerald-600 text-sm ml-8">✓ Comments added</p>}

        <div className="pt-4 border-t border-slate-300">
          <label className="text-slate-900 font-bold block mb-3">Add Attributes:</label>
          <div className="space-y-2 ml-4">
            {[
              { key: 'name', label: 'private String name;' },
              { key: 'companyName', label: 'private static String companyName;' },
              { key: 'myCab', label: 'private Cab myCab;' }
            ].map(attr => (
              <label key={attr.key} className="text-slate-900 flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cabbieClass.attributes[attr.key]}
                  onChange={(e) => setCabbieClass({
                    ...cabbieClass,
                    attributes: { ...cabbieClass.attributes, [attr.key]: e.target.checked }
                  })}
                  className="w-5 h-5"
                />
                <code className="bg-slate-200 px-2 py-1 rounded text-sm">{attr.label}</code>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-300">
          <label className="text-slate-900 font-bold block mb-3">Add Constructors:</label>
          <div className="space-y-2 ml-4">
            <label className="text-slate-900 flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={cabbieClass.defaultConstructor}
                onChange={(e) => setCabbieClass({ ...cabbieClass, defaultConstructor: e.target.checked })}
                className="w-5 h-5"
              />
              Default Constructor
            </label>
            <label className="text-slate-900 flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={cabbieClass.parameterizedConstructor}
                onChange={(e) => setCabbieClass({ ...cabbieClass, parameterizedConstructor: e.target.checked })}
                className="w-5 h-5"
              />
              Parameterized Constructor
            </label>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-300">
          <label className="text-slate-900 font-bold block mb-3">Add Accessors:</label>
          <div className="space-y-2 ml-4">
            <label className="text-slate-900 flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={cabbieClass.getters}
                onChange={(e) => setCabbieClass({ ...cabbieClass, getters: e.target.checked })}
                className="w-5 h-5"
              />
              Getters (name(), cabObj())
            </label>
            <label className="text-slate-900 flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={cabbieClass.setters}
                onChange={(e) => setCabbieClass({ ...cabbieClass, setters: e.target.checked })}
                className="w-5 h-5"
              />
              Setters with Validation
            </label>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="font-bold text-amber-900 mb-2">Progress:</h3>
        <div className="space-y-1 text-amber-900 text-sm">
          {cabbieClass.name && <p>✓ Class named</p>}
          {cabbieClass.comments && <p>✓ Comments added</p>}
          {Object.values(cabbieClass.attributes).some(v => v) && <p>✓ {Object.values(cabbieClass.attributes).filter(v => v).length} attribute(s) added</p>}
          {(cabbieClass.defaultConstructor || cabbieClass.parameterizedConstructor) && <p>✓ Constructor(s) added</p>}
          {(cabbieClass.getters || cabbieClass.setters) && <p>✓ Accessor(s) added</p>}
        </div>
      </div>
    </div>
  );
};

// Section: Getter/Setter Security
const GetterSetterSecuritySection = () => {
  const [getterSetterAge, setGetterSetterAge] = useState('');
  const [usePrivate, setUsePrivate] = useState(true);
  const [validationResult, setValidationResult] = useState(null);

  const handleValidateAge = () => {
    const age = parseInt(getterSetterAge);
    if (isNaN(age)) {
      setValidationResult({ type: 'error', message: 'Please enter a valid number!' });
      return;
    }
    if (usePrivate) {
      if (age < 0) {
        setValidationResult({ type: 'rejected', message: 'REJECTED: Negative age not allowed by setter validation!' });
      } else if (age > 120) {
        setValidationResult({ type: 'rejected', message: 'REJECTED: Age too high, rejected by setter validation!' });
      } else {
        setValidationResult({ type: 'accepted', message: 'ACCEPTED: Valid age! Setter allows it.' });
      }
    } else {
      setValidationResult({ type: 'accepted', message: 'Age set directly (no validation). Any value accepted!' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🛡️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Bank teller vs direct access:</strong> If you let customers access the vault directly, they could take whatever they want. Instead, a teller (setter) validates and controls the transaction!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-lg border-2 border-red-200">
          <h3 className="text-xl font-bold text-red-900 mb-4">❌ Public Attribute (Dangerous)</h3>
          <div className="bg-white p-3 rounded border border-red-400 font-mono text-xs text-red-900 mb-3">
            public int age; // Anyone can set ANY value!
          </div>
          <p className="text-red-900 text-sm">Someone could set age = -5 or age = 999!</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
          <h3 className="text-xl font-bold text-emerald-900 mb-4">✅ Private with Setter (Safe)</h3>
          <div className="bg-white p-3 rounded border border-emerald-400 font-mono text-xs text-emerald-900 space-y-1 mb-3">
            <div>private int age;</div>
            <div>public void setAge(int a) &#123;</div>
            <div className="ml-4">{"if (a >= 0 && a <= 120) age = a;"}</div>
            <div>&#125;</div>
          </div>
          <p className="text-emerald-900 text-sm">Setter validates! Invalid values rejected.</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-6 rounded-lg border-2 border-cyan-200">
        <h3 className="text-xl font-bold text-cyan-900 mb-4">🧪 Try It Out!</h3>

        <div className="space-y-3">
          <div>
            <label className="text-cyan-900 font-bold block mb-2">Choose Access Method:</label>
            <div className="flex gap-3">
              <button
                onClick={() => setUsePrivate(true)}
                className={`flex-1 py-2 rounded font-bold transition-all ${
                  usePrivate
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-cyan-900 border-2 border-cyan-400 hover:bg-cyan-50'
                }`}
              >
                Private with Validation
              </button>
              <button
                onClick={() => setUsePrivate(false)}
                className={`flex-1 py-2 rounded font-bold transition-all ${
                  !usePrivate
                    ? 'bg-red-600 text-white'
                    : 'bg-white text-cyan-900 border-2 border-cyan-400 hover:bg-cyan-50'
                }`}
              >
                Public (No Validation)
              </button>
            </div>
          </div>

          <div>
            <label className="text-cyan-900 font-bold block mb-2">Enter Age:</label>
            <input
              type="number"
              value={getterSetterAge}
              onChange={(e) => setGetterSetterAge(e.target.value)}
              className="w-full px-3 py-2 rounded border-2 border-cyan-400 focus:outline-none"
              placeholder="e.g., 25"
            />
          </div>

          <button
            onClick={handleValidateAge}
            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 rounded transition-colors"
          >
            Try to Set Age
          </button>
        </div>

        {validationResult && (
          <div className={`mt-4 p-4 rounded-lg ${
            validationResult.type === 'accepted'
              ? 'bg-emerald-200 text-emerald-900 border border-emerald-400'
              : validationResult.type === 'rejected'
              ? 'bg-red-200 text-red-900 border border-red-400'
              : 'bg-amber-200 text-amber-900 border border-amber-400'
          }`}>
            <p className="font-bold">{validationResult.message}</p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🎯 Lesson:</h3>
        <p className="text-indigo-900">Private attributes + setter validation = protected data! This is encapsulation in action!</p>
      </div>
    </div>
  );
};

// Section: Chapter 4 Quiz
const Chapter4QuizSection = () => {
  const [quizAnswers, setQuizAnswers] = useState({});
  const [showConfetti, setShowConfetti] = useState(false);

  const questions = [
    {
      text: "Good class names should be...",
      options: [
        "Short abbreviations like 'C'",
        "Descriptive and match the file name",
        "Always plural",
        "All lowercase"
      ],
      correctAnswer: 1,
      explanation: "Class names should be descriptive, match the Java file name, and typically start with uppercase."
    },
    {
      text: "Why should attributes be private?",
      options: [
        "It's required by law",
        "To control access through getters/setters and protect data",
        "To make the code longer",
        "No particular reason"
      ],
      correctAnswer: 1,
      explanation: "Private attributes with getters/setters allow you to validate changes and protect your data from invalid states."
    },
    {
      text: "What does a setter with validation do?",
      options: [
        "It makes the program slower",
        "It checks values before allowing them to be set",
        "It makes variables public",
        "It removes data"
      ],
      correctAnswer: 1,
      explanation: "A setter can validate input (e.g., age must be 0-120) before allowing changes to the object's state."
    },
    {
      text: "Comments should explain...",
      options: [
        "Everything the code does step-by-step",
        "The WHY behind decisions, not the WHAT",
        "Nothing—code should be self-explanatory",
        "Only for other programmers to read"
      ],
      correctAnswer: 1,
      explanation: "Good comments explain design choices and WHY you did something. The code itself shows WHAT it does."
    }
  ];

  const handleSubmit = () => {
    const correct = Object.entries(quizAnswers).filter(([k, v]) => {
      const qIdx = parseInt(k.split('-')[1]);
      return v === questions[qIdx].correctAnswer;
    }).length;

    if (correct >= 3) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
    alert(`You got ${correct}/${questions.length} correct!`);
  };

  return (
    <div className="space-y-6">
      <p className="text-slate-700">Test your knowledge on Chapter 4 concepts!</p>
      <Confetti show={showConfetti} />

      {questions.map((question, idx) => (
        <div key={idx} className="bg-white p-6 rounded-lg border-l-4 border-indigo-600">
          <QuizQuestion
            question={question}
            onAnswer={(answerIdx) => setQuizAnswers({ ...quizAnswers, [`q-${idx}`]: answerIdx })}
            answered={quizAnswers[`q-${idx}`] !== undefined}
            selectedAnswer={quizAnswers[`q-${idx}`]}
          />
        </div>
      ))}

      <button
        onClick={handleSubmit}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors"
      >
        Submit Quiz
      </button>
    </div>
  );
};

// Section: Summary & Celebration
const SummarySection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-amber-500 to-emerald-500 text-white p-8 rounded-xl">
      <h2 className="text-4xl font-bold mb-2">🏆 You Did It!</h2>
      <p className="text-lg">You've completed Chapters 3 & 4 and mastered advanced OOP concepts!</p>
    </div>

    <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-2 border-purple-200">
      <h3 className="text-2xl font-bold text-purple-900 mb-4">📚 What You've Learned:</h3>
      <ul className="space-y-3 text-purple-900">
        <li className="flex items-start gap-3">
          <span className="text-2xl">🔧</span>
          <span><strong>Constructors:</strong> Safely initialize objects in default and parameterized ways</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <span><strong>Error Handling:</strong> Try/catch is the best way to handle problems gracefully</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">🔍</span>
          <span><strong>Scope:</strong> Local, object, and class attributes have different lifespans</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">⚡</span>
          <span><strong>Advanced Features:</strong> Operator overloading and multiple inheritance trade-offs</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">📋</span>
          <span><strong>Copying:</strong> Shallow copies share sub-objects; deep copies are independent</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">📛</span>
          <span><strong>Class Design:</strong> Good names, comments, and private attributes with getters/setters</span>
        </li>
        <li className="flex items-start gap-3">
          <span className="text-2xl">🛡️</span>
          <span><strong>Validation:</strong> Setters protect data by checking values before accepting them</span>
        </li>
      </ul>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-emerald-900 mb-3">✅ Professional Development</h3>
        <p className="text-emerald-900 mb-3">You now understand how real, production-quality classes are built:</p>
        <ul className="text-sm text-emerald-900 space-y-1">
          <li>✓ Proper initialization</li>
          <li>✓ Robust error handling</li>
          <li>✓ Data protection</li>
          <li>✓ Clean interfaces</li>
        </ul>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-indigo-900 mb-3">🚀 Next Steps</h3>
        <p className="text-indigo-900 text-sm mb-3">You've mastered the foundations! Next:</p>
        <ul className="text-sm text-indigo-900 space-y-1">
          <li>✓ Practice building classes</li>
          <li>✓ Study design patterns</li>
          <li>✓ Write real projects</li>
          <li>✓ Collaborate with teams</li>
        </ul>
      </div>
    </div>

    <div className="bg-amber-100 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-xl font-bold text-amber-900 mb-2">🌟 Remember:</h3>
      <p className="text-amber-900">
        OOP is a way of thinking about solving problems. These chapters taught you the mechanics. Now go build amazing things! Good code is organized, protected, and maintainable. You have the tools now!
      </p>
    </div>
  </div>
);

// Main Component
const OOPLearningPage = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSection },
    { id: 1, title: 'Constructors', icon: '🔧', component: ConstructorSection },
    { id: 2, title: 'Constructor Workshop', icon: '🏭', component: ConstructorWorkshopSection },
    { id: 3, title: 'Error Handling', icon: '⚠️', component: ErrorHandlingSection },
    { id: 4, title: 'Error Simulator', icon: '🎮', component: ErrorHandlingSimulatorSection },
    { id: 5, title: 'Variable Scope', icon: '🔍', component: ScopeSection },
    { id: 6, title: 'Scope Explorer', icon: '🧪', component: ScopeExplorerSection },
    { id: 7, title: 'Operator & Inheritance', icon: '⚡', component: OperatorOverloadingSection },
    { id: 8, title: 'Object Operations', icon: '🔄', component: ObjectOperationsSection },
    { id: 9, title: 'Deep vs Shallow Copy', icon: '📋', component: DeepShallowCopySection },
    { id: 10, title: 'Chapter 3 Quiz', icon: '📝', component: Chapter3QuizSection },
    { id: 11, title: 'Class Name & Comments', icon: '📛', component: ClassNameCommentsSection },
    { id: 12, title: 'Attributes', icon: '📊', component: AttributesSection },
    { id: 13, title: 'Build-a-Cabbie Class', icon: '🚕', component: BuildCabbieSection },
    { id: 14, title: 'Getter/Setter Security', icon: '🔐', component: GetterSetterSecuritySection },
    { id: 15, title: 'Chapter 4 Quiz', icon: '📝', component: Chapter4QuizSection },
    { id: 16, title: 'Summary & Celebration', icon: '🏆', component: SummarySection },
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
              OOP Ch3-4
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

export default OOPLearningPage;
