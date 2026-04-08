import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, X } from 'lucide-react';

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

// Section: Welcome to Ch 5-6
const WelcomeSectionCh56 = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-8 rounded-xl border-2 border-amber-200">
      <div className="flex items-center gap-4 mb-4">
        <span className="text-5xl">📚</span>
        <h2 className="text-3xl font-bold text-amber-900">Chapters 5 & 6: Class Design & The OO Design Process</h2>
      </div>
      <p className="text-lg text-amber-800">
        Master the art of designing robust, reusable classes and the professional process for building OO systems.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-lg border-2 border-indigo-200">
        <h3 className="text-xl font-bold text-indigo-900 mb-3">Chapter 5: Class Design</h3>
        <ul className="space-y-2 text-indigo-900">
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Modeling real-world systems selectively</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Creating minimal public interfaces</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Encapsulation and hiding implementation</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Building robust constructors</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">•</span>
            <span>Error handling strategies</span>
          </li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3">Chapter 6: OO Design Process</h3>
        <ul className="space-y-2 text-emerald-900">
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">•</span>
            <span>The 8-step design process</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Gathering and analyzing requirements</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">•</span>
            <span>CRC cards for collaborative design</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">•</span>
            <span>Identifying classes from requirements</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-emerald-600 font-bold">•</span>
            <span>UML diagrams and relationships</span>
          </li>
        </ul>
      </div>
    </div>

    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <p className="text-amber-900 text-lg">
        <strong>By the end of these chapters,</strong> you'll be able to design well-structured OOP systems from scratch using professional methodologies and tools. Let's build better software!
      </p>
    </div>
  </div>
);

// Section: Modeling Real-World Systems
const ModelingRealWorldSection = () => {
  const [carMode, setCarMode] = useState('real');

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🌍 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Maps are selective models:</strong> A road map doesn't show every tree, building, and rock. It shows only what's relevant—roads, cities, distances. Similarly, a software Car object shows only what matters for your application, not every microscopic detail of real cars.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Real Car vs Software Car</h3>
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setCarMode('real')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              carMode === 'real'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Real Car 🚗
          </button>
          <button
            onClick={() => setCarMode('software')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              carMode === 'software'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Software Model 💻
          </button>
        </div>

        {carMode === 'real' ? (
          <div className="bg-amber-50 p-6 rounded-lg border-l-4 border-amber-600">
            <h4 className="font-bold text-amber-900 mb-3">Real Car Properties (thousands!)</h4>
            <ul className="grid md:grid-cols-2 gap-2 text-amber-900 text-sm">
              <li>• Paint color (metallic red)</li>
              <li>• Seat texture (leather)</li>
              <li>• Engine oil viscosity (10W-30)</li>
              <li>• Tire tread depth (8.5mm)</li>
              <li>• Windshield wiper age</li>
              <li>• Carburetor calibration</li>
              <li>• Battery terminal cleanliness</li>
              <li>• Transmission fluid color</li>
              <li>• Alternator output (amps)</li>
              <li>• Radiator cap pressure</li>
              <li>And thousands more...</li>
            </ul>
          </div>
        ) : (
          <div className="bg-indigo-50 p-6 rounded-lg border-l-4 border-indigo-600">
            <h4 className="font-bold text-indigo-900 mb-3">Software Car (Race Game Example)</h4>
            <div className="space-y-1 text-indigo-900 text-sm">
              <div className="font-mono">currentSpeed: double</div>
              <div className="font-mono">maxSpeed: double</div>
              <div className="font-mono">position: (x, y)</div>
              <div className="font-mono">fuelLevel: double</div>
              <div className="font-mono">color: String</div>
              <div className="font-mono">accelerate()</div>
              <div className="font-mono">brake()</div>
              <div className="font-mono">steer(direction)</div>
              <p className="mt-3 text-sm italic text-indigo-800">Much simpler! Only what matters for gameplay.</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Takeaway:</h3>
        <p className="text-indigo-900">
          <strong>The behavior of software objects may differ from real-world objects.</strong> Choose what to model based on YOUR APPLICATION'S NEEDS, not on 100% realism. This is selective modeling.
        </p>
      </div>
    </div>
  );
};

// Section: Minimum Public Interface
const MinimumPublicInterfaceSection = () => {
  const [interfacePublic, setInterfacePublic] = useState({
    startEngine: true,
    stopEngine: true,
    accelerate: true,
    brake: true,
    getSpeed: true,
    setCarburetorSettings: false,
    adjustSuspension: false,
    repairAlternator: false,
    calibrateSpark: false,
    setOilViscosity: false,
  });

  const getInterfaceScore = () => {
    const publicCount = Object.values(interfacePublic).filter(v => v).length;
    if (publicCount <= 5 && interfacePublic.startEngine && interfacePublic.stopEngine && interfacePublic.accelerate) {
      return { score: 100, feedback: 'Perfect! Minimal public interface with only essential methods.' };
    } else if (publicCount <= 7) {
      return { score: 75, feedback: 'Good! But you might have exposed too many implementation details.' };
    } else {
      return { score: 50, feedback: 'Too many public methods exposed. Remember to hide implementation!' };
    }
  };

  const handleInterfaceToggle = (method) => {
    setInterfacePublic({
      ...interfacePublic,
      [method]: !interfacePublic[method],
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📱 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>TV remote control:</strong> A TV remote shows you 5-10 buttons (public interface). The internal circuitry has thousands of components (private implementation). Users don't need to know about microchips, transistors, or resistors. Good design hides complexity.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Car Class - Interface Designer</h3>
        <p className="text-slate-700 text-sm mb-4">Check which methods should be PUBLIC (user-facing) vs PRIVATE (internal only):</p>

        <div className="space-y-2 mb-6">
          {Object.entries(interfacePublic).map(([method, isPublic]) => (
            <label
              key={method}
              className="flex items-center p-3 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer transition"
            >
              <input
                type="checkbox"
                checked={isPublic}
                onChange={() => handleInterfaceToggle(method)}
                className="w-4 h-4 mr-3"
              />
              <span className="text-slate-900 flex-1 font-medium">{method}</span>
              <span
                className={`text-xs px-3 py-1 rounded font-bold ${
                  isPublic ? 'bg-amber-600 text-white' : 'bg-slate-400 text-white'
                }`}
              >
                {isPublic ? 'PUBLIC' : 'private'}
              </span>
            </label>
          ))}
        </div>

        <button
          onClick={() => {
            const score = getInterfaceScore();
            alert(`Score: ${score.score}%\n\n${score.feedback}`);
          }}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition-colors"
        >
          Check My Interface Design
        </button>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Best Practice:</h3>
        <p className="text-emerald-900">
          Users need: start(), stop(), accelerate(), brake(), getSpeed(). They <strong>don't</strong> need: adjustSuspension(), repairAlternator(), calibrateSpark(). Keep your public interface minimal and focused on user needs, not implementation details.
        </p>
      </div>
    </div>
  );
};

// Section: Hiding Implementation
const HidingImplementationSection = () => {
  const [encapsulationMode, setEncapsulationMode] = useState('proper');
  const [implChange, setImplChange] = useState(false);
  const [breakCount, setBreakCount] = useState(0);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔒 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A toaster:</strong> You plug it in and push the lever down. You never see the heating elements or electronics. The toaster hides its complexity behind a simple interface. If the manufacturer improves the heating method, your toaster still works the same way!
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Proper vs Exposed Internals</h3>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setEncapsulationMode('proper')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              encapsulationMode === 'proper'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Properly Encapsulated ✓
          </button>
          <button
            onClick={() => setEncapsulationMode('exposed')}
            className={`px-4 py-2 rounded-lg font-bold transition-all ${
              encapsulationMode === 'exposed'
                ? 'bg-red-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Exposed Internals ✗
          </button>
        </div>

        <button
          onClick={() => setImplChange(!implChange)}
          className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 rounded-lg transition-colors mb-4"
        >
          {implChange ? 'Revert Implementation' : 'Change Implementation'}
        </button>

        {implChange && (
          <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg mb-4">
            <p className="text-red-900 font-bold">⚠️ Implementation Changed!</p>
            <p className="text-red-800 text-sm">The internal storage method was modified.</p>
          </div>
        )}

        <div
          className={`p-6 rounded-lg border-l-4 ${
            encapsulationMode === 'proper'
              ? 'bg-emerald-50 border-emerald-600'
              : 'bg-red-50 border-red-600'
          }`}
        >
          {encapsulationMode === 'proper' ? (
            <div>
              <h4 className="font-bold text-emerald-900 mb-3">Properly Encapsulated:</h4>
              <div className="bg-white p-4 rounded border-2 border-emerald-400 mb-3 font-mono text-sm text-slate-900">
                <div>public getSpeed() {'{}'}</div>
                <div className="ml-4">return speedCalculator.getCurrentSpeed();</div>
                <div>{'}'}</div>
              </div>
              <p className="text-emerald-900">
                ✓ Changed internals? No problem! Method still works the same way. You have <strong>freedom to improve</strong> without breaking user code.
              </p>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-red-900 mb-3">Exposed Internals:</h4>
              <div className="bg-white p-4 rounded border-2 border-red-400 mb-3 font-mono text-sm text-slate-900">
                <div>public double mySpeed = 50.0;</div>
              </div>
              {implChange && (
                <>
                  <p className="text-red-900 mb-3">
                    ✗ Changed to: speedArray[0]? Code breaks! Anyone relying on mySpeed directly is now broken.
                  </p>
                  <button
                    onClick={() => setBreakCount(breakCount + 5)}
                    className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg transition-colors"
                  >
                    Simulate Breaking More Code (+5 broken systems)
                  </button>
                  <p className="mt-3 text-red-900 font-bold">Broken dependent systems: {breakCount}</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Insight:</h3>
        <p className="text-indigo-900">
          <strong>Proper encapsulation = freedom to improve internals.</strong> Exposed internals = trapped by old implementation decisions forever. Choose wisely!
        </p>
      </div>
    </div>
  );
};

// Section: Robust Constructors
const RobustConstructorsSection = () => {
  const [memoryObjects, setMemoryObjects] = useState([]);
  const [totalMemory, setTotalMemory] = useState(0);

  const handleMemoryCreate = () => {
    const newObj = {
      id: Date.now(),
      name: `Object_${memoryObjects.length + 1}`,
      cleaned: false,
      size: Math.random() * 200 + 100,
    };
    setMemoryObjects([...memoryObjects, newObj]);
    setTotalMemory(totalMemory + newObj.size);
  };

  const handleMemoryClean = (id) => {
    const obj = memoryObjects.find(o => o.id === id);
    if (!obj.cleaned) {
      setMemoryObjects(memoryObjects.map(o =>
        o.id === id ? { ...o, cleaned: true } : o
      ));
      setTotalMemory(totalMemory - obj.size);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🏗️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building construction:</strong> When a building is constructed, the contractor ensures a solid foundation, proper framing, and all utilities are in place. The building must be in a stable, safe state before anyone moves in. Similarly, constructors must initialize objects properly.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">Constructor Best Practices:</h3>
        <ul className="space-y-2 text-indigo-900">
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">✓</span>
            <span><strong>Initialize ALL attributes</strong> to safe values</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">✓</span>
            <span><strong>Validate parameters</strong> before using them</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">✓</span>
            <span><strong>Throw exceptions</strong> on invalid input</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">✓</span>
            <span><strong>Avoid complex logic</strong> in constructors</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-indigo-600 font-bold">✓</span>
            <span><strong>Use destructors</strong> to clean up resources</span>
          </li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Memory Leak Detector</h3>
        <p className="text-slate-700 text-sm mb-4">Objects created without proper cleanup consume memory forever. Each object uses {Math.round(totalMemory / Math.max(1, memoryObjects.length))}MB average. Clean them up!</p>

        <button
          onClick={handleMemoryCreate}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg transition-colors mb-4"
        >
          Create Object ({Math.round(totalMemory)} MB used)
        </button>

        <div className="space-y-2">
          {memoryObjects.length === 0 ? (
            <p className="text-slate-500 italic text-center py-4">No objects created yet.</p>
          ) : (
            memoryObjects.map((obj) => (
              <div
                key={obj.id}
                className={`p-4 rounded-lg flex justify-between items-center border-2 ${
                  obj.cleaned
                    ? 'bg-emerald-100 border-emerald-400'
                    : 'bg-red-100 border-red-400'
                }`}
              >
                <div>
                  <div className="font-mono font-bold text-slate-900">{obj.name}</div>
                  <div className="text-sm text-slate-700">{Math.round(obj.size)} MB</div>
                </div>
                <button
                  onClick={() => handleMemoryClean(obj.id)}
                  disabled={obj.cleaned}
                  className={`px-4 py-2 rounded-lg font-bold transition-all ${
                    obj.cleaned
                      ? 'bg-emerald-600 text-white'
                      : 'bg-amber-600 hover:bg-amber-700 text-white'
                  }`}
                >
                  {obj.cleaned ? '✓ Cleaned' : 'Clean Up'}
                </button>
              </div>
            ))
          )}
        </div>

        {memoryObjects.length > 0 && (
          <button
            onClick={() => {
              setMemoryObjects([]);
              setTotalMemory(0);
            }}
            className="w-full mt-4 bg-slate-400 hover:bg-slate-500 text-white font-bold py-2 rounded-lg transition-colors"
          >
            Clear All Objects
          </button>
        )}
      </div>

      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <h3 className="font-bold text-red-900 mb-3">⚠️ Memory Leaks Explained:</h3>
        <p className="text-red-900">
          Objects allocated with 'new' but never destroyed consume memory forever. In languages without garbage collection, this causes applications to crash or become extremely slow. Proper constructors AND destructors are essential.
        </p>
      </div>
    </div>
  );
};

// Section: Error Handling Strategy
const ErrorHandlingStrategySection = () => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [selectedStrategy, setSelectedStrategy] = useState(null);

  const scenarios = [
    {
      id: 1,
      title: 'Scenario 1: Invalid Employee ID on Payroll',
      description: 'An employee ID is missing or malformed',
      bestStrategy: 'throwException',
      strategies: [
        { id: 'throwException', label: 'Throw Exception', feedback: '✓ BEST! Payroll must stop. This is a critical error.' },
        { id: 'defaultValue', label: 'Use Default Value', feedback: '✗ Bad! We cannot assume an employee ID. Too risky.' },
        { id: 'logContinue', label: 'Log & Continue', feedback: '✗ Bad! Continuing would skip employee in payroll!' },
      ],
    },
    {
      id: 2,
      title: 'Scenario 2: User Enters Invalid Age Format',
      description: 'User types "abc" in age field instead of a number',
      bestStrategy: 'throwException',
      strategies: [
        { id: 'throwException', label: 'Throw Exception', feedback: '✓ BEST! Inform user of the invalid input.' },
        { id: 'defaultValue', label: 'Set to 0', feedback: '✗ Bad! Age 0 might be false but silently wrong.' },
        { id: 'logContinue', label: 'Log & Continue', feedback: '✗ Bad! User needs to know the error.' },
      ],
    },
    {
      id: 3,
      title: 'Scenario 3: Optional Configuration File Missing',
      description: 'A config file with default UI preferences is not found',
      bestStrategy: 'defaultValue',
      strategies: [
        { id: 'throwException', label: 'Throw Exception', feedback: '✗ Bad! This file is optional, not critical.' },
        { id: 'defaultValue', label: 'Use Built-in Defaults', feedback: '✓ BEST! Application continues with sensible defaults.' },
        { id: 'logContinue', label: 'Log & Continue', feedback: 'OK. But using defaults is better.' },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">⚠️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Different situations need different responses:</strong> If the fire alarm rings, you evacuate immediately (throw exception). If the building is slightly cold, you adjust the thermostat to a default (use default value). Context determines strategy.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">Error Handling Strategies:</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Throw Exception:</strong> Stop execution, alert the user, prevent invalid state</li>
          <li><strong>Use Default Value:</strong> Continue with a safe fallback (only for non-critical data)</li>
          <li><strong>Log & Continue:</strong> Record the problem but continue (rarely best choice)</li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Choose the Best Strategy</h3>

        <div className="space-y-3">
          {scenarios.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => setSelectedScenario(selectedScenario === scenario.id ? null : scenario.id)}
              className="w-full text-left p-4 bg-slate-100 hover:bg-slate-200 rounded-lg border-2 border-slate-300 transition-all"
            >
              <div className="font-bold text-slate-900">{scenario.title}</div>
              <div className="text-sm text-slate-600 mt-1">{scenario.description}</div>
            </button>
          ))}
        </div>

        {selectedScenario && (
          <div className="mt-6 p-6 bg-slate-50 rounded-lg border-2 border-slate-300">
            <h4 className="font-bold text-slate-900 mb-4">What's the best error handling approach?</h4>
            <div className="space-y-2">
              {scenarios
                .find(s => s.id === selectedScenario)
                ?.strategies.map((strategy) => (
                  <button
                    key={strategy.id}
                    onClick={() => setSelectedStrategy(strategy.id)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all font-medium ${
                      selectedStrategy === strategy.id
                        ? 'bg-indigo-100 border-indigo-600 text-indigo-900'
                        : 'bg-white border-slate-300 text-slate-700 hover:border-indigo-400'
                    }`}
                  >
                    {strategy.label}
                  </button>
                ))}
            </div>

            {selectedStrategy && (
              <div className="mt-4 p-4 bg-amber-50 rounded-lg border-l-4 border-amber-600">
                <p className="text-amber-900 font-bold">
                  {scenarios
                    .find(s => s.id === selectedScenario)
                    ?.strategies.find(st => st.id === selectedStrategy)?.feedback}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Key Principle:</h3>
        <p className="text-emerald-900">
          <strong>Match your error handling to the severity and context.</strong> Critical data problems = throw exceptions. Optional settings = use defaults. Non-critical warnings = log and continue. Choose wisely!
        </p>
      </div>
    </div>
  );
};

// Section: Designing for Reuse
const DesigningForReuseSection = () => {
  const [extensibilityClasses, setExtensibilityClasses] = useState({
    employee: false,
    vendor: false,
    customer: false,
  });

  const handleExtensibilityAdd = (className) => {
    setExtensibilityClasses({
      ...extensibilityClasses,
      [className]: !extensibilityClasses[className],
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔄 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>A building code:</strong> Building codes create standards so that materials and designs can be reused across many buildings. A door frame design from one building works in another because of standardization. Similarly, well-designed classes are reusable across many projects.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Extensibility Playground</h3>
        <p className="text-slate-700 text-sm mb-4">A Person class is designed to be extended. Which specialized classes would inherit from Person?</p>

        <div className="space-y-3 mb-6">
          {Object.entries(extensibilityClasses).map(([className, selected]) => (
            <button
              key={className}
              onClick={() => handleExtensibilityAdd(className)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all font-bold ${
                selected
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                  : 'bg-white border-slate-300 text-slate-700 hover:border-emerald-400'
              }`}
            >
              <div className="capitalize text-lg">{className}</div>
              <div className="text-sm font-normal mt-1">
                {className === 'employee' && 'Works for a company, receives salary'}
                {className === 'vendor' && 'Sells products/services to the company'}
                {className === 'customer' && 'Buys products/services from the company'}
              </div>
            </button>
          ))}
        </div>

        <div className="bg-slate-50 p-4 rounded-lg border-2 border-slate-300">
          <h4 className="font-bold text-slate-900 mb-3">Inheritance Tree:</h4>
          <div className="font-mono text-sm text-slate-900 space-y-1">
            <div className="text-center font-bold text-indigo-600 mb-3">Person</div>
            <div className="text-center text-slate-600">↓</div>
            <div className="grid grid-cols-3 gap-2">
              <div className={`p-2 rounded text-center ${extensibilityClasses.employee ? 'bg-emerald-200 text-emerald-900 font-bold' : 'bg-slate-200 text-slate-500'}`}>
                {extensibilityClasses.employee ? '✓' : '○'} Employee
              </div>
              <div className={`p-2 rounded text-center ${extensibilityClasses.vendor ? 'bg-emerald-200 text-emerald-900 font-bold' : 'bg-slate-200 text-slate-500'}`}>
                {extensibilityClasses.vendor ? '✓' : '○'} Vendor
              </div>
              <div className={`p-2 rounded text-center ${extensibilityClasses.customer ? 'bg-emerald-200 text-emerald-900 font-bold' : 'bg-slate-200 text-slate-500'}`}>
                {extensibilityClasses.customer ? '✓' : '○'} Customer
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Design for Reuse:</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Start with a base class</strong> (Person) with common attributes</li>
          <li><strong>Create subclasses</strong> (Employee, Vendor, Customer) for specializations</li>
          <li><strong>Reuse the base logic</strong> across many different contexts</li>
          <li><strong>Add specialized behavior</strong> only where needed</li>
          <li><strong>Write once, use many times</strong> - that's the power of OOP!</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Best Practices Gallery
const BestPracticesGallerySection = () => {
  const [selectedSmell, setSelectedSmell] = useState(null);

  const codeSmells = [
    {
      id: 'god-class',
      name: 'God Class',
      smell: 'One class does everything',
      solution: 'Break it into smaller, focused classes',
      example: 'A "Person" class that handles database, networking, and UI'
    },
    {
      id: 'private-data',
      name: 'Private Data Access',
      smell: 'Getter/setter for every single attribute',
      solution: 'Hide internal details, provide meaningful methods only',
      example: 'Instead of getX(), setX(), getY(), setY(), provide move(x, y)'
    },
    {
      id: 'magic-numbers',
      name: 'Magic Numbers',
      smell: 'Hardcoded values like 3.14159 or 100 scattered everywhere',
      solution: 'Use named constants with clear intent',
      example: 'const int FULL_CHARGE = 100; instead of if (battery > 100)'
    },
    {
      id: 'long-methods',
      name: 'Long Methods',
      smell: 'Methods with 100+ lines doing multiple things',
      solution: 'Break into smaller methods, each with single responsibility',
      example: 'extractValidateData(), processPayment(), updateRecords()'
    },
    {
      id: 'lazy-class',
      name: 'Lazy Class',
      smell: 'A class that does almost nothing and could be merged',
      solution: 'Either add responsibility or merge with another class',
      example: 'A "Logger" class that only wraps System.out.println()'
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">✨ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Code smells are like bad habits:</strong> Eating junk food is a "bad habit smell." It doesn't make you sick immediately, but over time it causes problems. Similarly, bad code patterns don't break immediately but lead to maintenance nightmares. Recognize and fix them early!
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Code Smell Detector</h3>
        <p className="text-slate-700 text-sm mb-4">Learn to recognize bad patterns in OOP code:</p>

        <div className="space-y-2">
          {codeSmells.map((smell) => (
            <button
              key={smell.id}
              onClick={() => setSelectedSmell(selectedSmell === smell.id ? null : smell.id)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedSmell === smell.id
                  ? 'bg-red-100 border-red-600'
                  : 'bg-slate-100 border-slate-300 hover:border-red-400'
              }`}
            >
              <div className="font-bold text-slate-900">{smell.name}</div>
              <div className="text-sm text-slate-600 mt-1">{smell.smell}</div>
            </button>
          ))}
        </div>

        {selectedSmell && (
          <div className="mt-6 p-6 bg-amber-50 rounded-lg border-l-4 border-amber-600">
            {codeSmells
              .filter(s => s.id === selectedSmell)
              .map((smell) => (
                <div key={smell.id} className="space-y-3">
                  <div>
                    <p className="font-bold text-amber-900">The Smell:</p>
                    <p className="text-amber-800">{smell.smell}</p>
                  </div>
                  <div>
                    <p className="font-bold text-amber-900">Better Solution:</p>
                    <p className="text-amber-800">{smell.solution}</p>
                  </div>
                  <div>
                    <p className="font-bold text-amber-900">Example:</p>
                    <p className="text-amber-800 font-mono text-sm">{smell.example}</p>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Refactoring Mindset:</h3>
        <p className="text-emerald-900">
          Code smells are warnings, not failures. When you recognize one, refactor! Break large classes into smaller ones, extract methods, use constants instead of magic numbers. Clean code is a continuous practice, not a one-time achievement.
        </p>
      </div>
    </div>
  );
};

// Section: Chapter 5 Quiz
const Chapter5QuizSection = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is selective modeling?',
      options: [
        'Modeling every single detail of the real world',
        'Choosing what to model based on your application needs, not 100% realism',
        'Using only negative examples',
        'Selecting the most expensive features',
      ],
      correctAnswer: 1,
      explanation: 'Selective modeling means including only the details that matter for your specific application. A race game Car doesn\'t need paint color details; a simulation might. Context determines what to model.',
    },
    {
      id: 2,
      text: 'Why is a minimal public interface important?',
      options: [
        'It makes your code faster',
        'It looks cleaner',
        'It reduces complexity for users and gives you freedom to change internals',
        'It is required by all programming languages',
      ],
      correctAnswer: 2,
      explanation: 'A minimal public interface hides implementation details, giving you the freedom to improve internals without breaking user code. Less exposed = more flexibility for future changes.',
    },
    {
      id: 3,
      text: 'What can happen when you expose internal implementation details?',
      options: [
        'Users can better understand your code',
        'You can\'t change internal details later without breaking user code',
        'Your program runs faster',
        'Memory usage decreases',
      ],
      correctAnswer: 1,
      explanation: 'When users access internals directly, they depend on those internals. If you change them, all user code breaks. This is why encapsulation (hiding internals) is so important.',
    },
    {
      id: 4,
      text: 'What should a constructor do?',
      options: [
        'Perform complex business logic and calculations',
        'Initialize all attributes to safe values and validate parameters',
        'Ask the user for input',
        'Nothing - constructors are optional',
      ],
      correctAnswer: 1,
      explanation: 'Constructors should put objects into a stable, safe initial state. Validate parameters, initialize all attributes, throw exceptions on invalid input. Avoid complex logic.',
    },
    {
      id: 5,
      text: 'Which error handling approach is best for invalid employee IDs on a payroll system?',
      options: [
        'Use a default ID',
        'Log the error and continue',
        'Throw an exception and stop',
        'Ask the user to re-enter',
      ],
      correctAnswer: 2,
      explanation: 'Payroll is critical. Invalid data must not be silently accepted. Throwing an exception stops execution and forces the error to be addressed. This prevents serious mistakes.',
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
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-6 rounded-lg">
        <h2 className="text-3xl font-bold">📝 Chapter 5 Quiz</h2>
        <p>Test your understanding of class design principles</p>
      </div>

      {score !== null && <Confetti show={score >= 60} />}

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
        <div className={`p-6 rounded-lg text-center border-2 ${score >= 60 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 60 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && '🎉 Excellent! You\'ve mastered class design!'}
            {score >= 60 && score < 90 && '✓ Great job! You understand the key principles.'}
            {score < 60 && '💪 Good effort! Review the concepts and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Section: OO Design Process
const OODesignProcessSection = () => {
  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📐 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building a house:</strong> You don't just start hammering nails. You follow a process: gather requirements from owners, create blueprints, identify materials, estimate costs, build, and test. OO design is similar—follow a systematic process for quality results.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-6">The 8-Step OO Design Process</h3>

        <div className="space-y-3">
          {[
            { step: 1, title: 'Identify Requirements', desc: 'What does the system need to do? What are the goals?' },
            { step: 2, title: 'Gather Information', desc: 'Interview users, read documentation, understand constraints' },
            { step: 3, title: 'Identify Classes', desc: 'What entities will exist in the system? Use nouns as a starting point' },
            { step: 4, title: 'Define Responsibilities', desc: 'What is each class responsible for? What data does it hold?' },
            { step: 5, title: 'Create CRC Cards', desc: 'Class-Responsibility-Collaboration cards to design interactions' },
            { step: 6, title: 'Build UML Diagram', desc: 'Visualize classes, attributes, methods, and relationships' },
            { step: 7, title: 'Write Code', desc: 'Implement based on design. Follow the plan, don\'t improvise' },
            { step: 8, title: 'Test & Iterate', desc: 'Test against requirements. Refine design if needed. Repeat.' },
          ].map((item) => (
            <div key={item.step} className="p-4 bg-slate-50 rounded-lg border-2 border-slate-300">
              <div className="flex items-start gap-3">
                <div className="bg-indigo-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{item.title}</div>
                  <div className="text-slate-700 text-sm">{item.desc}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
          <h3 className="font-bold text-amber-900 mb-3">Waterfall Approach</h3>
          <p className="text-amber-900 text-sm mb-3">Requirements → Design → Code → Test</p>
          <p className="text-amber-900 text-sm">
            <strong>Pro:</strong> Clear plan upfront<br/>
            <strong>Con:</strong> Expensive to fix problems discovered late
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
          <h3 className="font-bold text-emerald-900 mb-3">Iterative Approach</h3>
          <p className="text-emerald-900 text-sm mb-3">Design small feature → Code → Test → Repeat</p>
          <p className="text-emerald-900 text-sm">
            <strong>Pro:</strong> Discover issues early, adapt quickly<br/>
            <strong>Con:</strong> Requires continuous refinement
          </p>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Key Insight:</h3>
        <p className="text-indigo-900">
          Whether you use waterfall, iterative, or agile—follow <strong>some process.</strong> Don't just code randomly. Good design saves thousands of hours of refactoring and debugging later.
        </p>
      </div>
    </div>
  );
};

// Section: Gathering Requirements
const GatheringRequirementsSection = () => {
  const [petStoreItems, setPetStoreItems] = useState({
    petDatabase: null,
    feedingSchedule: null,
    employeeNames: null,
    inventoryTracking: null,
    customerLoyalty: null,
    paymentProcessing: null,
  });

  const requirements = [
    { id: 'petDatabase', name: 'Pet Database', type: 'implementation' },
    { id: 'feedingSchedule', name: 'Feeding Schedule', type: 'requirement' },
    { id: 'employeeNames', name: 'Employee Names', type: 'implementation' },
    { id: 'inventoryTracking', name: 'Inventory Tracking', type: 'requirement' },
    { id: 'customerLoyalty', name: 'Customer Loyalty Program', type: 'implementation' },
    { id: 'paymentProcessing', name: 'Payment Processing', type: 'requirement' },
  ];

  const classifyItem = (id, type) => {
    setPetStoreItems({ ...petStoreItems, [id]: type });
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📋 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building a restaurant:</strong> Requirements are "serve delicious food" and "operate profitably." Implementation is "use a pizza oven" or "hire 10 chefs." You might achieve requirements in many ways. Don't confuse them!
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Pet Store System: Requirements vs Implementation</h3>
        <p className="text-slate-700 text-sm mb-4">For each item, classify it as a requirement (WHAT the system must do) or implementation detail (HOW to achieve it):</p>

        <div className="space-y-3">
          {requirements.map((item) => (
            <div key={item.id} className="p-4 bg-slate-50 rounded-lg border-2 border-slate-300">
              <div className="flex items-center justify-between gap-4">
                <span className="font-bold text-slate-900">{item.name}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => classifyItem(item.id, 'requirement')}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${
                      petStoreItems[item.id] === 'requirement'
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                    }`}
                  >
                    Requirement
                  </button>
                  <button
                    onClick={() => classifyItem(item.id, 'implementation')}
                    className={`px-4 py-2 rounded-lg font-bold transition-all ${
                      petStoreItems[item.id] === 'implementation'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                    }`}
                  >
                    Implementation
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
          <h3 className="font-bold text-emerald-900 mb-3">Requirements (WHAT)</h3>
          <ul className="space-y-2 text-emerald-900 text-sm">
            <li>• Track which pets are in store</li>
            <li>• Feed animals on schedule</li>
            <li>• Track inventory</li>
            <li>• Process payments</li>
            <li>• Keep customer records</li>
          </ul>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
          <h3 className="font-bold text-indigo-900 mb-3">Implementation (HOW)</h3>
          <ul className="space-y-2 text-indigo-900 text-sm">
            <li>• Store in PostgreSQL database</li>
            <li>• Keep employee names</li>
            <li>• Offer loyalty discounts</li>
            <li>• Use REST API architecture</li>
            <li>• Deploy on AWS cloud</li>
          </ul>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🎯 Why This Matters:</h3>
        <p className="text-indigo-900">
          Confusing requirements with implementation causes problems. Requirements should be stable; implementation can change. "Keep customer records" is a requirement. "Use PostgreSQL" is implementation. If you build requirements around specific implementations, you become locked in to those choices forever.
        </p>
      </div>
    </div>
  );
};

// Section: CRC Cards
const CRCCardsSection = () => {
  const [crcCards, setCrcCards] = useState({
    library: { responsibilities: ['Manage books', 'Track patrons'], collaborations: ['Book', 'Patron'] },
    book: { responsibilities: ['Store title and author', 'Track availability'], collaborations: ['Library', 'Patron'] },
    patron: { responsibilities: ['Borrow books', 'Return books'], collaborations: ['Library', 'Book'] },
  });

  const handleCRCAdd = (card, type) => {
    if (type === 'responsibility') {
      setCrcCards({
        ...crcCards,
        [card]: {
          ...crcCards[card],
          responsibilities: [...crcCards[card].responsibilities, `New responsibility ${crcCards[card].responsibilities.length + 1}`],
        },
      });
    } else {
      setCrcCards({
        ...crcCards,
        [card]: {
          ...crcCards[card],
          collaborations: [...crcCards[card].collaborations, `Partner ${crcCards[card].collaborations.length + 1}`],
        },
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🗂️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Business organizational chart:</strong> Each department (class) has responsibilities and collaborates with other departments. HR handles hiring; Finance handles budgets. When you need something, you know which department to contact. CRC cards do this for classes.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">CRC = Class-Responsibility-Collaboration</h3>
        <ul className="space-y-2 text-indigo-900">
          <li><strong>Class:</strong> The name of the entity</li>
          <li><strong>Responsibility:</strong> What this class is responsible for doing</li>
          <li><strong>Collaboration:</strong> Which other classes it works with</li>
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Library System: CRC Card Builder</h3>

        <div className="grid md:grid-cols-3 gap-4">
          {Object.entries(crcCards).map(([cardName, cardData]) => (
            <div key={cardName} className="bg-slate-50 rounded-lg border-2 border-slate-300 p-4">
              <div className="bg-indigo-600 text-white p-3 rounded font-bold text-center mb-4 capitalize">
                {cardName}
              </div>

              <div className="mb-4">
                <h4 className="font-bold text-slate-900 mb-2">Responsibilities:</h4>
                <ul className="space-y-1">
                  {cardData.responsibilities.map((resp, idx) => (
                    <li key={idx} className="text-sm text-slate-700 bg-emerald-100 p-2 rounded">
                      • {resp}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleCRCAdd(cardName, 'responsibility')}
                  className="w-full mt-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white py-1 rounded transition-colors"
                >
                  Add Responsibility
                </button>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 mb-2">Collaborations:</h4>
                <ul className="space-y-1">
                  {cardData.collaborations.map((collab, idx) => (
                    <li key={idx} className="text-sm text-slate-700 bg-amber-100 p-2 rounded">
                      • {collab}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleCRCAdd(cardName, 'collaboration')}
                  className="w-full mt-2 text-sm bg-amber-600 hover:bg-amber-700 text-white py-1 rounded transition-colors"
                >
                  Add Collaboration
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ CRC Card Benefits:</h3>
        <ul className="space-y-2 text-emerald-900">
          <li>• Simple, index-card format (literally!) for collaborative design</li>
          <li>• Forces you to think about class responsibilities clearly</li>
          <li>• Makes collaboration between classes explicit</li>
          <li>• Easy to refactor—just move the card!</li>
          <li>• Caught by teams before coding even starts</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Identifying Classes
const IdentifyingClassesSection = () => {
  const [nounHighlights, setNounHighlights] = useState({
    'Student': true,
    'Course': true,
    'Enrollment': true,
    'Grade': false,
    'Administrator': false,
  });

  const toggleNoun = (noun) => {
    setNounHighlights({ ...nounHighlights, [noun]: !nounHighlights[noun] });
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔎 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Language-to-code translation:</strong> When you describe a system in English, nouns usually become classes and verbs usually become methods. "Students enroll in courses" → Classes: Student, Course, Enrollment; Method: enroll()
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Student Registration System - Identify Classes</h3>
        <p className="text-slate-700 text-sm mb-4">Read the description and decide which nouns should become classes:</p>

        <div className="bg-slate-50 p-6 rounded-lg border-2 border-slate-300 mb-6">
          <p className="text-slate-900 text-sm leading-relaxed">
            A <span className="font-bold text-amber-600">Student</span> enrolls in one or more <span className="font-bold text-amber-600">Courses</span>. Each <span className="font-bold text-amber-600">Course</span> has a title, description, and capacity. The system tracks <span className="font-bold text-amber-600">Enrollment</span> records showing which student enrolled when. Each <span className="font-bold text-amber-600">Grade</span> is assigned to a student for a course. An <span className="font-bold text-amber-600">Administrator</span> manages the system. The system enforces business rules about capacity.
          </p>
        </div>

        <div className="space-y-2">
          {Object.entries(nounHighlights).map(([noun, isClass]) => (
            <button
              key={noun}
              onClick={() => toggleNoun(noun)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all font-bold ${
                isClass
                  ? 'bg-emerald-100 border-emerald-600 text-emerald-900'
                  : 'bg-slate-100 border-slate-300 text-slate-700 hover:border-emerald-400'
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{noun}</span>
                <span className="text-sm">{isClass ? '✓ Class' : '○ Not a class'}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">Decision Criteria:</h3>
        <ul className="space-y-2 text-indigo-900 text-sm">
          <li><strong>✓ Becomes a Class if:</strong> It represents an entity with attributes and behaviors (Student, Course)</li>
          <li><strong>✓ Becomes a Class if:</strong> Multiple instances will exist (many students, many courses)</li>
          <li><strong>✗ Not a Class if:</strong> It's an action/verb (enrolling, grading)</li>
          <li><strong>✗ Not a Class if:</strong> It's a simple attribute of another class (Grade might just be a double in Student)</li>
          <li><strong>✗ Not a Class if:</strong> It's infrastructure (Administrator might be just a Role attribute)</li>
        </ul>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Smart Selection:</h3>
        <p className="text-emerald-900">
          Not every noun becomes a class. Choose only entities that represent <strong>concepts with identity</strong>—things that could have multiple instances and make sense independently. This keeps your design clean and focused.
        </p>
      </div>
    </div>
  );
};

// Section: UML Diagrams
const UMLDiagramsSection = () => {
  const [umlRelationships, setUmlRelationships] = useState({
    'Student-Course': 'association',
    'Course-Teacher': 'association',
    'Teacher-Department': 'inheritance',
  });

  const handleUMLChange = (relationship, type) => {
    setUmlRelationships({ ...umlRelationships, [relationship]: type });
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📊 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>City maps:</strong> Maps show buildings, roads, and how they connect. UML diagrams show classes, attributes, and their relationships. Both are blueprints that help you understand structure before building.
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">UML Relationship Types:</h3>
        <div className="space-y-2 text-indigo-900 text-sm">
          <div>
            <strong>Association (→):</strong> One class uses/references another<br/>
            <span className="text-xs">Example: Student enrolls in Course</span>
          </div>
          <div className="mt-2">
            <strong>Inheritance (△):</strong> One class extends another<br/>
            <span className="text-xs">Example: Teacher is-a Person</span>
          </div>
          <div className="mt-2">
            <strong>Composition (◆):</strong> One class contains instances of another<br/>
            <span className="text-xs">Example: Department contains Courses</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg border-2 border-cyan-400">
        <h3 className="text-xl font-bold text-slate-900 mb-4">School System - Build UML Diagram</h3>
        <p className="text-slate-700 text-sm mb-4">Choose the relationship type for each pair of classes:</p>

        <div className="space-y-3">
          {Object.entries(umlRelationships).map(([relationship, type]) => (
            <div key={relationship} className="p-4 bg-slate-50 rounded-lg border-2 border-slate-300">
              <div className="font-bold text-slate-900 mb-3">{relationship}</div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleUMLChange(relationship, 'association')}
                  className={`text-sm py-2 rounded transition-all font-bold ${
                    type === 'association'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                  }`}
                >
                  Association
                </button>
                <button
                  onClick={() => handleUMLChange(relationship, 'inheritance')}
                  className={`text-sm py-2 rounded transition-all font-bold ${
                    type === 'inheritance'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                  }`}
                >
                  Inheritance
                </button>
                <button
                  onClick={() => handleUMLChange(relationship, 'composition')}
                  className={`text-sm py-2 rounded transition-all font-bold ${
                    type === 'composition'
                      ? 'bg-amber-600 text-white'
                      : 'bg-slate-300 text-slate-700 hover:bg-slate-400'
                  }`}
                >
                  Composition
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-6 rounded-lg text-white">
        <h3 className="font-bold mb-3">Your UML Diagram:</h3>
        <div className="font-mono text-sm space-y-2">
          <div>┌─ Student {umlRelationships['Student-Course'] === 'association' ? '→' : '△'} Course</div>
          <div>├─ Course {umlRelationships['Course-Teacher'] === 'inheritance' ? '△' : '→'} Teacher</div>
          <div>└─ Teacher {umlRelationships['Teacher-Department'] === 'inheritance' ? '△' : '→'} Department</div>
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ Why UML Matters:</h3>
        <ul className="space-y-2 text-emerald-900">
          <li>• UML is a <strong>standard language</strong> all developers understand</li>
          <li>• Visualizing relationships catches design problems early</li>
          <li>• Easy to discuss with teams and stakeholders</li>
          <li>• Serves as blueprint before coding starts</li>
        </ul>
      </div>
    </div>
  );
};

// Section: Chapter 6 Quiz
const Chapter6QuizSection = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is the first step in the 8-step OO design process?',
      options: [
        'Write the code',
        'Create a UML diagram',
        'Identify requirements',
        'Set up the database',
      ],
      correctAnswer: 2,
      explanation: 'Understanding what the system needs to do is foundational. Everything else builds on this. Always start by clearly identifying and documenting requirements.',
    },
    {
      id: 2,
      text: 'What is the difference between a requirement and an implementation detail?',
      options: [
        'There is no difference',
        'Requirements are WHAT the system must do; implementation is HOW to achieve it',
        'Implementation is more important',
        'Requirements are for managers; implementation is for developers',
      ],
      correctAnswer: 1,
      explanation: 'Requirements are stable and user-focused (e.g., "track customers"). Implementation can change (e.g., "use MySQL" → "use PostgreSQL"). Confusing them locks you into specific technical choices forever.',
    },
    {
      id: 3,
      text: 'What do CRC Cards help you identify?',
      options: [
        'Database schema',
        'User interface design',
        'Class responsibilities and collaborations',
        'Testing procedures',
      ],
      correctAnswer: 2,
      explanation: 'CRC (Class-Responsibility-Collaboration) cards help you design classes by clearly defining what each class is responsible for and which other classes it works with.',
    },
    {
      id: 4,
      text: 'How do you identify classes from a written description?',
      options: [
        'Look for all words',
        'Look for verbs',
        'Look for adjectives',
        'Look for nouns that represent entities with identity',
      ],
      correctAnswer: 3,
      explanation: 'Nouns in descriptions often become classes if they represent concepts with identity and multiple instances. For example, "Student" and "Course" are good candidates; "enrollment" might be an attribute.',
    },
    {
      id: 5,
      text: 'What does a UML diagram show?',
      options: [
        'How the code is executed',
        'Classes, their attributes, methods, and relationships',
        'The user interface layout',
        'Database queries',
      ],
      correctAnswer: 1,
      explanation: 'UML is a visual standard for showing class structure and relationships. It shows the blueprint of your system design before you write code.',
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
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-800 text-white p-6 rounded-lg">
        <h2 className="text-3xl font-bold">📝 Chapter 6 Quiz</h2>
        <p>Test your understanding of the OO design process</p>
      </div>

      {score !== null && <Confetti show={score >= 60} />}

      <div className="space-y-6">
        {questions.map((question) => (
          <div key={question.id} className="bg-white p-6 rounded-lg border-l-4 border-emerald-600">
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
        <div className={`p-6 rounded-lg text-center border-2 ${score >= 60 ? 'bg-emerald-100 border-emerald-600' : 'bg-amber-100 border-amber-600'}`}>
          <div className="text-5xl font-bold mb-2">{score}%</div>
          <p className={`text-lg font-bold ${score >= 60 ? 'text-emerald-900' : 'text-amber-900'}`}>
            {score >= 90 && '🎉 Outstanding! You\'ve mastered the OO design process!'}
            {score >= 60 && score < 90 && '✓ Excellent! You understand the design methodology.'}
            {score < 60 && '💪 Good effort! Review Chapter 6 and try again.'}
          </p>
        </div>
      )}
    </div>
  );
};

// Section: Summary & Celebration
const SummaryAndCelebrationSection = () => {
  const [showConfetti, setShowConfetti] = useState(true);

  return (
    <div className="space-y-6">
      {showConfetti && <Confetti show={true} />}

      <div className="bg-gradient-to-r from-amber-600 to-emerald-600 text-white p-8 rounded-lg">
        <div className="text-6xl mb-4 text-center">🏆</div>
        <h2 className="text-4xl font-bold text-center">Congratulations!</h2>
        <p className="text-xl text-center mt-2">You've Completed Chapters 5 & 6!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-indigo-900 mb-3">Chapter 5: Class Design</h3>
          <ul className="space-y-2 text-indigo-900 text-sm">
            <li>✓ Selective modeling of real-world systems</li>
            <li>✓ Minimal public interfaces</li>
            <li>✓ Encapsulation and hiding implementation</li>
            <li>✓ Robust constructors and error handling</li>
            <li>✓ Designing for reuse and extensibility</li>
          </ul>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
          <h3 className="text-xl font-bold text-emerald-900 mb-3">Chapter 6: Design Process</h3>
          <ul className="space-y-2 text-emerald-900 text-sm">
            <li>✓ The 8-step systematic design process</li>
            <li>✓ Requirements gathering and analysis</li>
            <li>✓ CRC cards for class collaboration</li>
            <li>✓ Identifying classes from descriptions</li>
            <li>✓ UML diagrams and relationships</li>
          </ul>
        </div>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-3">You Can Now:</h3>
        <ul className="space-y-2 text-amber-900">
          <li className="flex items-start gap-2">
            <span className="text-2xl">⭐</span>
            <span><strong>Design robust classes</strong> that model real-world systems selectively</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-2xl">⭐</span>
            <span><strong>Create clean APIs</strong> with minimal public interfaces</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-2xl">⭐</span>
            <span><strong>Follow a professional design process</strong> from requirements to UML to code</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-2xl">⭐</span>
            <span><strong>Identify classes</strong> from written descriptions using CRC cards</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-2xl">⭐</span>
            <span><strong>Communicate designs</strong> using standard UML notation</span>
          </li>
        </ul>
      </div>

      <div className="bg-gradient-to-r from-slate-700 to-slate-900 p-8 rounded-lg text-white">
        <h3 className="text-2xl font-bold mb-4">Next Steps:</h3>
        <p className="mb-4">You've learned the fundamental concepts of object-oriented programming. Now:</p>
        <ul className="space-y-2 text-lg">
          <li>✓ <strong>Practice:</strong> Design real systems using the 8-step process</li>
          <li>✓ <strong>Code:</strong> Implement designs following best practices</li>
          <li>✓ <strong>Review:</strong> Refactor code using code smell detection</li>
          <li>✓ <strong>Collaborate:</strong> Use UML and CRC cards with your team</li>
          <li>✓ <strong>Iterate:</strong> Continuously improve your designs</li>
        </ul>
      </div>

      <button
        onClick={() => setShowConfetti(!showConfetti)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-lg text-lg transition-colors"
      >
        🎉 Celebrate Again!
      </button>
    </div>
  );
};

// Main Component
const OOPLearningCh56 = ({ onBack }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [progress, setProgress] = useState(0);

  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSectionCh56 },
    { id: 1, title: 'Modeling Real-World Systems', icon: '🌍', component: ModelingRealWorldSection },
    { id: 2, title: 'Minimum Public Interface', icon: '📱', component: MinimumPublicInterfaceSection },
    { id: 3, title: 'Hiding Implementation', icon: '🔒', component: HidingImplementationSection },
    { id: 4, title: 'Robust Constructors', icon: '🏗️', component: RobustConstructorsSection },
    { id: 5, title: 'Error Handling Strategy', icon: '⚠️', component: ErrorHandlingStrategySection },
    { id: 6, title: 'Designing for Reuse', icon: '🔄', component: DesigningForReuseSection },
    { id: 7, title: 'Best Practices Gallery', icon: '✨', component: BestPracticesGallerySection },
    { id: 8, title: 'Chapter 5 Quiz', icon: '📝', component: Chapter5QuizSection },
    { id: 9, title: 'OO Design Process', icon: '📐', component: OODesignProcessSection },
    { id: 10, title: 'Gathering Requirements', icon: '📋', component: GatheringRequirementsSection },
    { id: 11, title: 'CRC Cards', icon: '🗂️', component: CRCCardsSection },
    { id: 12, title: 'Identifying Classes', icon: '🔎', component: IdentifyingClassesSection },
    { id: 13, title: 'UML Diagrams', icon: '📊', component: UMLDiagramsSection },
    { id: 14, title: 'Chapter 6 Quiz', icon: '📝', component: Chapter6QuizSection },
    { id: 15, title: 'Summary & Celebration', icon: '🏆', component: SummaryAndCelebrationSection },
  ];

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const goToSection = (sectionId) => {
    setCurrentSection(sectionId);
    scrollToTop();
  };

  const handlePrev = () => {
    if (currentSection > 0) {
      goToSection(currentSection - 1);
    }
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      goToSection(currentSection + 1);
    }
  };

  React.useEffect(() => {
    setProgress(((currentSection + 1) / sections.length) * 100);
  }, [currentSection, sections.length]);

  const CurrentComponent = sections[currentSection].component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; }
        @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .section-content { animation: slideIn 0.3s ease-out; }
      `}</style>

      {/* Fixed progress bar */}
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
            <button
              onClick={() => onBack?.()}
              className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 rounded-lg transition-colors text-sm"
            >
              ← Back to Home
            </button>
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
            onClick={() => {
              goToSection(0);
            }}
            className="w-full bg-slate-700 hover:bg-slate-600 text-slate-100 font-bold py-2 rounded-lg transition-colors text-sm"
          >
            🔄 Reset Progress
          </button>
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

              {/* Navigation */}
              <div className="mt-12 flex gap-4 justify-between pt-8 border-t border-slate-200">
                <button
                  onClick={handlePrev}
                  disabled={currentSection === 0}
                  className="flex items-center gap-2 px-6 py-3 bg-slate-600 text-white rounded-lg font-bold hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                <div className="text-center text-slate-600 font-bold">
                  Section {currentSection + 1} of {sections.length}
                </div>
                <button
                  onClick={handleNext}
                  disabled={currentSection === sections.length - 1}
                  className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  Next <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OOPLearningCh56;
