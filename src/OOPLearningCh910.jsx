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

// ============ CHAPTER 9: BUILDING OBJECTS ============

// Welcome Section
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Book className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Building Objects & UML Mastery</h1>
      </div>
      <p className="text-lg text-indigo-100">
        Learn how to design and communicate professional object-oriented systems
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Lightbulb className="w-6 h-6" />
          What You'll Learn
        </h3>
        <ul className="space-y-2 text-amber-900 text-sm">
          <li>• Composition relationships: has-a vs is-a</li>
          <li>• Building systems in phases for stability</li>
          <li>• Aggregation vs Association (visual differences)</li>
          <li>• Cardinality (how many objects are involved)</li>
          <li>• Avoiding tight dependencies</li>
          <li>• UML fundamentals and class diagrams</li>
          <li>• Modeling inheritance, interfaces, composition</li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Zap className="w-6 h-6" />
          Why It Matters
        </h3>
        <ul className="space-y-2 text-emerald-900 text-sm">
          <li>✓ Design systems that are easy to modify</li>
          <li>✓ Communicate visually with UML diagrams</li>
          <li>✓ Build maintainable, scalable software</li>
          <li>✓ Understand architecture of real frameworks</li>
          <li>✓ Collaborate with other developers clearly</li>
          <li>✓ Avoid common design pitfalls</li>
        </ul>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">ℹ️ The Final Piece</h3>
      <p className="text-indigo-900">
        Chapters 9 & 10 are the capstone: they teach you HOW TO DESIGN and HOW TO COMMUNICATE your object-oriented systems. These are the skills that separate junior developers from software architects.
      </p>
    </div>
  </div>
);

// Composition Recap Section
const CompositionRecapSection = () => {
  const [relationship, setRelationship] = useState('inheritance');

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🧩 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Building with LEGO:</strong> Instead of carving a car from solid plastic, you build it from smaller interchangeable pieces. If a wheel breaks, you just swap it out. The car is the whole; wheels, body, engine are the parts you can replace independently.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">IS-A vs HAS-A Relationships</h3>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setRelationship('inheritance')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              relationship === 'inheritance'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            IS-A (Inheritance)
          </button>
          <button
            onClick={() => setRelationship('composition')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              relationship === 'composition'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            HAS-A (Composition)
          </button>
        </div>

        {relationship === 'inheritance' ? (
          <div className="space-y-4">
            <div className="bg-indigo-100 border-2 border-indigo-600 p-6 rounded-lg">
              <div className="font-bold text-indigo-900 mb-4 text-lg">Employee IS-A Person</div>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded border-l-4 border-indigo-600">
                  <div className="font-mono text-sm text-slate-700">class Person {"{"}</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">name: String</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">age: int</div>
                  <div className="font-mono text-sm text-slate-700">{"}"}</div>
                </div>
                <div className="text-center text-indigo-600 font-bold">↓ inherits ↓</div>
                <div className="bg-white p-3 rounded border-l-4 border-indigo-600">
                  <div className="font-mono text-sm text-slate-700">class Employee extends Person {"{"}</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">employeeID: String</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">salary: double</div>
                  <div className="font-mono text-sm text-slate-700">{"}"}</div>
                </div>
              </div>
              <p className="text-sm text-indigo-900 mt-4">Employee INHERITS name and age from Person. Employee IS a specialized Person.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg">
              <div className="font-bold text-emerald-900 mb-4 text-lg">Car HAS-A SteeringWheel</div>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded border-l-4 border-emerald-600">
                  <div className="font-mono text-sm text-slate-700">class SteeringWheel {"{"}</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">diameter: double</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">turn(): void</div>
                  <div className="font-mono text-sm text-slate-700">{"}"}</div>
                </div>
                <div className="text-center text-emerald-600 font-bold">↓ composed of ↓</div>
                <div className="bg-white p-3 rounded border-l-4 border-emerald-600">
                  <div className="font-mono text-sm text-slate-700">class Car {"{"}</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">wheel: SteeringWheel</div>
                  <div className="ml-4 font-mono text-sm text-slate-700">engine: Engine</div>
                  <div className="font-mono text-sm text-slate-700">{"}"}</div>
                </div>
              </div>
              <p className="text-sm text-emerald-900 mt-4">Car CONTAINS a SteeringWheel as a part. If the wheel breaks, replace just the wheel, not the whole car!</p>
            </div>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Key Insight</h3>
        <p className="text-indigo-900">
          <strong>IS-A (Inheritance):</strong> "Employee is a type of Person" — share behavior and attributes through the hierarchy.
        </p>
        <p className="text-indigo-900 mt-2">
          <strong>HAS-A (Composition):</strong> "Car has parts" — assemble complex objects from simpler, independent pieces.
        </p>
      </div>
    </div>
  );
};

// Building in Phases Section
const BuildingInPhasesSection = () => {
  const [stereoType, setStereoType] = useState('monolithic');
  const [broken, setBroken] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🏗️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Stereo Systems:</strong> A fully-integrated boombox? If the CD player breaks, you mail the ENTIRE thing away for repair. But a modular stereo with separate receiver, CD player, and speakers? Replace only the broken part!
        </p>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-emerald-900 mb-3">✅ Herbert Simon's 4 Principles of Stable Systems</h3>
        <ol className="space-y-2 text-emerald-900 text-sm">
          <li><strong>1. Hierarchies:</strong> Stable systems form hierarchies of simpler subsystems</li>
          <li><strong>2. Decomposable:</strong> Stable systems are nearly decomposable — you can understand parts independently</li>
          <li><strong>3. Few Types:</strong> Stable systems use few types of subsystems in many combinations</li>
          <li><strong>4. Evolution:</strong> Stable systems evolve from simpler working systems</li>
        </ol>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Monolithic vs Modular</h3>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setStereoType('monolithic')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              stereoType === 'monolithic'
                ? 'bg-slate-700 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            All-in-One Boombox
          </button>
          <button
            onClick={() => setStereoType('modular')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              stereoType === 'modular'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Modular System
          </button>
        </div>

        {stereoType === 'monolithic' ? (
          <div className="space-y-4">
            <div className={`p-8 rounded-lg text-center transition-all ${
              broken ? 'bg-red-200 border-2 border-red-600' : 'bg-slate-200 border-2 border-slate-400'
            }`}>
              <div className="text-6xl mb-4">🎙️</div>
              <div className="font-bold text-slate-900 mb-2">All-in-One Boombox</div>
              <div className="text-sm text-slate-700 mb-4">
                CD Player • Radio • Cassette • Speakers (all built-in)
              </div>
              {broken && <div className="text-red-700 font-bold">COMPLETELY BROKEN!</div>}
            </div>
            <button
              onClick={() => setBroken(!broken)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all"
            >
              {broken ? 'Repair (entire unit!)' : 'Break CD Player'}
            </button>
            {broken && (
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded text-red-900">
                <strong>Problem:</strong> One broken component takes down the entire system. You must send everything in for repair. High cost, high downtime.
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              <div className={`p-4 rounded-lg text-center transition-all ${
                broken ? 'bg-slate-100 border-2 border-slate-400' : 'bg-emerald-100 border-2 border-emerald-600'
              }`}>
                <div className="font-bold text-slate-900">📻 Receiver</div>
                <div className="text-xs text-slate-600">Tunes stations</div>
              </div>
              <div className={`p-4 rounded-lg text-center transition-all ${
                broken ? 'bg-red-200 border-2 border-red-600' : 'bg-emerald-100 border-2 border-emerald-600'
              }`}>
                <div className="font-bold text-slate-900">💿 CD Player</div>
                <div className="text-xs text-slate-600">Plays discs</div>
                {broken && <div className="text-red-700 font-bold text-xs mt-1">BROKEN</div>}
              </div>
              <div className={`p-4 rounded-lg text-center transition-all bg-emerald-100 border-2 border-emerald-600`}>
                <div className="font-bold text-slate-900">🔊 Speakers</div>
                <div className="text-xs text-slate-600">Output sound</div>
              </div>
            </div>
            <button
              onClick={() => setBroken(!broken)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all"
            >
              {broken ? 'Replace CD Player' : 'Break CD Player'}
            </button>
            {broken && (
              <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded text-emerald-900">
                <strong>Solution:</strong> Only the CD player is broken! Replace it, and the receiver and speakers keep working. Lower cost, minimal downtime.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">💡 The Tradeoff</h3>
        <p className="text-indigo-900">
          <strong>Monolithic:</strong> Convenient (one remote, one box), but fragile. Break one component, the whole system fails.
        </p>
        <p className="text-indigo-900 mt-2">
          <strong>Modular:</strong> More stable (components can fail independently), but requires more planning and coordination.
        </p>
      </div>
    </div>
  );
};

// Aggregation Section
const AggregationSection = () => {
  const [expanded, setExpanded] = useState({});

  const toggleNode = (key) => {
    setExpanded(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">📦 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Looking at a TV:</strong> When you look at your TV, you see... a TV! You don't think "aggregation of transistors, picture tube, tuner." You see the whole object. The parts are HIDDEN inside, and you interact with the whole as a single unit.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Car Aggregation Tree</h3>

        <div className="space-y-2 font-mono text-sm">
          <div
            onClick={() => toggleNode('car')}
            className="p-3 bg-gradient-to-r from-slate-700 to-slate-900 text-white rounded cursor-pointer hover:from-slate-600 hover:to-slate-800 font-bold"
          >
            🚗 Car {expanded['car'] ? '▼' : '▶'}
          </div>

          {expanded['car'] && (
            <>
              <div
                onClick={() => toggleNode('engine')}
                className="ml-6 p-3 bg-slate-200 text-slate-900 rounded cursor-pointer hover:bg-slate-300 font-bold"
              >
                🔧 Engine {expanded['engine'] ? '▼' : '▶'}
              </div>

              {expanded['engine'] && (
                <>
                  <div className="ml-12 p-2 bg-emerald-100 text-slate-900 rounded border-l-4 border-emerald-600">
                    ⚙️ Pistons
                  </div>
                  <div className="ml-12 p-2 bg-emerald-100 text-slate-900 rounded border-l-4 border-emerald-600">
                    ⚡ Spark Plugs
                  </div>
                </>
              )}

              <div
                onClick={() => toggleNode('stereo')}
                className="ml-6 p-3 bg-slate-200 text-slate-900 rounded cursor-pointer hover:bg-slate-300 font-bold"
              >
                🎵 Stereo {expanded['stereo'] ? '▼' : '▶'}
              </div>

              {expanded['stereo'] && (
                <>
                  <div className="ml-12 p-2 bg-amber-100 text-slate-900 rounded border-l-4 border-amber-600">
                    📻 Radio
                  </div>
                  <div
                    onClick={() => toggleNode('cassette')}
                    className="ml-12 p-2 bg-amber-100 text-slate-900 rounded border-l-4 border-amber-600 cursor-pointer hover:bg-amber-200 font-bold"
                  >
                    📼 Cassette {expanded['cassette'] ? '▼' : '▶'}
                  </div>
                  {expanded['cassette'] && (
                    <div className="ml-16 p-2 bg-indigo-100 text-slate-900 rounded border-l-4 border-indigo-600">
                      🎚️ Tuner
                    </div>
                  )}
                </>
              )}

              <div
                onClick={() => toggleNode('door')}
                className="ml-6 p-3 bg-slate-200 text-slate-900 rounded cursor-pointer hover:bg-slate-300 font-bold"
              >
                🚪 Door {expanded['door'] ? '▼' : '▶'}
              </div>

              {expanded['door'] && (
                <>
                  <div className="ml-12 p-2 bg-red-100 text-slate-900 rounded border-l-4 border-red-600">
                    🎛️ Handle
                  </div>
                  <div className="ml-12 p-2 bg-red-100 text-slate-900 rounded border-l-4 border-red-600">
                    🔒 Lock
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <p className="text-sm text-slate-600 mt-4 text-center">(Click on items to expand/collapse)</p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Aggregation Key Point</h3>
        <p className="text-indigo-900">
          <strong>You see the WHOLE, not the parts.</strong> The car aggregates (contains) an engine, stereo, and door. But when you interact with a Car object, you think of it as "one thing" — the whole. The internal structure is hidden.
        </p>
      </div>
    </div>
  );
};

// Association Section
const AssociationSection = () => {
  const [activeComponent, setActiveComponent] = useState(null);

  const components = {
    computer: { label: 'Computer', color: 'bg-slate-600', icon: '💻' },
    monitor: { label: 'Monitor', color: 'bg-blue-600', icon: '🖥️' },
    keyboard: { label: 'Keyboard', color: 'bg-green-600', icon: '⌨️' },
    mouse: { label: 'Mouse', color: 'bg-purple-600', icon: '🖱️' },
    printer: { label: 'Printer', color: 'bg-orange-600', icon: '🖨️' }
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔗 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Computer System:</strong> You SEE the computer box, monitor, keyboard, mouse, and printer as SEPARATE things connected by cables. The computer needs the mouse's service (to get input), but it doesn't CONTAIN the mouse. They're independent objects that collaborate.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Computer System Components</h3>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {Object.entries(components).map(([key, comp]) => (
            <button
              key={key}
              onClick={() => setActiveComponent(activeComponent === key ? null : key)}
              className={`p-4 rounded-lg font-bold transition-all transform hover:scale-105 text-white ${
                activeComponent === key ? `${comp.color} ring-4 ring-yellow-400` : comp.color
              }`}
            >
              <div className="text-3xl mb-2">{comp.icon}</div>
              <div className="text-sm">{comp.label}</div>
            </button>
          ))}
        </div>

        {activeComponent && (
          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg mb-6 animate-fadeIn">
            <h4 className="font-bold text-indigo-900 mb-2">{components[activeComponent].label} Service</h4>
            {activeComponent === 'computer' && (
              <p className="text-indigo-900 text-sm">
                The Computer can send requests to the Monitor, Keyboard, Mouse, and Printer. These are all SEPARATE objects, not parts of the Computer.
              </p>
            )}
            {activeComponent === 'monitor' && (
              <p className="text-indigo-900 text-sm">
                The Monitor displays output from the Computer. It exists independently and could connect to a different computer.
              </p>
            )}
            {activeComponent === 'keyboard' && (
              <p className="text-indigo-900 text-sm">
                The Keyboard provides input to the Computer. It's a separate device that could be unplugged and used with another computer.
              </p>
            )}
            {activeComponent === 'mouse' && (
              <p className="text-indigo-900 text-sm">
                The Mouse sends movement and click signals to the Computer. It's independent and can exist without the computer running.
              </p>
            )}
            {activeComponent === 'printer' && (
              <p className="text-indigo-900 text-sm">
                The Printer receives commands from the Computer to produce output. It's a standalone device that provides a service.
              </p>
            )}
          </div>
        )}

        <div className="bg-slate-100 p-6 rounded-lg text-center">
          <div className="text-sm text-slate-700">
            <strong>Association:</strong> Computer → Monitor, Keyboard, Mouse, Printer
          </div>
          <div className="text-xs text-slate-600 mt-2">
            These are SEPARATE entities that provide services to the Computer
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🔑 Aggregation vs Association</h3>
        <div className="space-y-2 text-indigo-900 text-sm">
          <p><strong>Aggregation (has-a, hidden):</strong> "Car HAS-A Engine" — you see the whole car, not the engine. The part is INSIDE.</p>
          <p><strong>Association (works-with, visible):</strong> "Computer WORKS-WITH Monitor" — both are visible, separate objects collaborating.</p>
        </div>
      </div>
    </div>
  );
};

// Cardinality Section
const CardinalitySection = () => {
  const [employee, setEmployee] = useState({
    division: 1,
    jobDescriptions: 1,
    spouse: false,
    children: 0
  });

  const updateEmployee = (field, value) => {
    setEmployee(prev => ({
      ...prev,
      [field]: Math.max(field === 'children' ? 0 : (field === 'jobDescriptions' ? 1 : 0), Math.min(value, field === 'children' ? 5 : field === 'jobDescriptions' ? 3 : 1))
    }));
  };

  const isValid = employee.division === 1 && employee.jobDescriptions >= 1;

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">🔢 Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>Family Trees:</strong> A person has exactly ONE mother (mandatory 1). A person might have 0 or 1 spouse (optional). A person can have 0 to many children. These "cardinality rules" describe the relationships.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Employee Cardinality Builder</h3>

        <div className="space-y-4 mb-6">
          <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-emerald-600">
            <div className="flex justify-between items-center mb-3">
              <label className="font-bold text-slate-900">
                🏢 Division <span className="text-xs text-slate-600">(1, mandatory)</span>
              </label>
              <div className="text-slate-900 font-bold">{employee.division}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateEmployee('division', employee.division - 1)}
                disabled={employee.division === 0}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded"
              >
                −
              </button>
              <button
                onClick={() => updateEmployee('division', employee.division + 1)}
                disabled={employee.division === 1}
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded"
              >
                +
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-emerald-600">
            <div className="flex justify-between items-center mb-3">
              <label className="font-bold text-slate-900">
                📋 Job Descriptions <span className="text-xs text-slate-600">(1..n, mandatory)</span>
              </label>
              <div className="text-slate-900 font-bold">{employee.jobDescriptions}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateEmployee('jobDescriptions', employee.jobDescriptions - 1)}
                disabled={employee.jobDescriptions === 1}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded"
              >
                −
              </button>
              <button
                onClick={() => updateEmployee('jobDescriptions', employee.jobDescriptions + 1)}
                disabled={employee.jobDescriptions === 3}
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded"
              >
                +
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-amber-600">
            <div className="flex justify-between items-center mb-3">
              <label className="font-bold text-slate-900">
                💍 Spouse <span className="text-xs text-slate-600">(0..1, optional)</span>
              </label>
              <div className="text-slate-900 font-bold">{employee.spouse ? '1' : '0'}</div>
            </div>
            <button
              onClick={() => setEmployee(prev => ({ ...prev, spouse: !prev.spouse }))}
              className={`px-4 py-2 rounded font-bold text-white transition-all ${
                employee.spouse ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-slate-500 hover:bg-slate-600'
              }`}
            >
              {employee.spouse ? 'Has Spouse' : 'No Spouse'}
            </button>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border-l-4 border-amber-600">
            <div className="flex justify-between items-center mb-3">
              <label className="font-bold text-slate-900">
                👨‍👩‍👧 Children <span className="text-xs text-slate-600">(0..n, optional)</span>
              </label>
              <div className="text-slate-900 font-bold">{employee.children}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => updateEmployee('children', employee.children - 1)}
                disabled={employee.children === 0}
                className="px-3 py-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white rounded"
              >
                −
              </button>
              <button
                onClick={() => updateEmployee('children', employee.children + 1)}
                disabled={employee.children === 5}
                className="px-3 py-1 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white rounded"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className={`p-4 rounded-lg ${isValid ? 'bg-emerald-100 border-l-4 border-emerald-600' : 'bg-red-100 border-l-4 border-red-600'}`}>
          {isValid ? (
            <p className="text-emerald-900 font-bold">✓ Valid Employee! All required fields set.</p>
          ) : (
            <p className="text-red-900 font-bold">✗ Invalid! Division and at least 1 Job Description are required.</p>
          )}
        </div>
      </div>

      <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-lg">
        <h3 className="font-bold text-red-900 mb-2">⚠️ Common Bug: Assuming Optional Exists</h3>
        <div className="bg-white p-3 rounded font-mono text-xs text-slate-700 overflow-x-auto mb-3">
          <div>Employee emp = new Employee();</div>
          <div className="text-red-600">emp.getSpouse().getName();  {"// ERROR!"}  </div>
          <div className="text-slate-600">// If spouse is null, crash!</div>
        </div>
        <p className="text-red-900 text-sm">
          Always check optional associations for null before using them! Use: <code className="bg-red-100 px-2 py-1 rounded">if (emp.getSpouse() != null) {"{"} ... {"}"}  </code>
        </p>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🔑 Cardinality Notation</h3>
        <ul className="space-y-1 text-indigo-900 text-sm">
          <li><strong>1</strong> = exactly one, mandatory</li>
          <li><strong>0..1</strong> = zero or one, optional</li>
          <li><strong>1..n</strong> = one or more, mandatory</li>
          <li><strong>0..n</strong> = zero or more, optional</li>
          <li><strong>n</strong> = many (zero or more)</li>
        </ul>
      </div>
    </div>
  );
};

// Avoiding Dependencies Section
const AvoidingDependenciesSection = () => {
  const [setup, setSetup] = useState('integrated');
  const [broken, setBroken] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">⚠️ Real-World Analogy</h3>
        <p className="text-amber-900">
          <strong>TV/VCR Combo:</strong> Convenient — one remote, one box. But if the VCR breaks, your TV is down too! Separate TV + VCR? More inconvenient to wire, but stable — one fails, the other keeps working.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Design Tradeoff: Convenience vs Stability</h3>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setSetup('integrated')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              setup === 'integrated'
                ? 'bg-slate-700 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Integrated (Convenient)
          </button>
          <button
            onClick={() => setSetup('separate')}
            className={`flex-1 py-3 px-4 rounded-lg font-bold transition-all ${
              setup === 'separate'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Separate (Stable)
          </button>
        </div>

        {setup === 'integrated' ? (
          <div className="space-y-4">
            <div className={`p-8 rounded-lg text-center transition-all ${
              broken ? 'bg-red-200 border-2 border-red-600' : 'bg-slate-200 border-2 border-slate-400'
            }`}>
              <div className="text-6xl mb-4">📺</div>
              <div className="font-bold text-slate-900 mb-2">TV/VCR Combo</div>
              <div className="text-sm text-slate-700 mb-4">
                One unit: TV + VCR + Remote all integrated
              </div>
              {broken && <div className="text-red-700 font-bold">EVERYTHING DOWN!</div>}
            </div>
            <button
              onClick={() => setBroken(!broken)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all"
            >
              {broken ? 'Try to Repair' : 'Break VCR'}
            </button>
            {broken && (
              <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded text-red-900">
                <strong>Problem:</strong> Mixed domains (TV + VCR) in one unit. A broken VCR takes down TV functionality too!
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg text-center transition-all ${
                broken ? 'bg-emerald-100 border-2 border-emerald-600' : 'bg-emerald-100 border-2 border-emerald-600'
              }`}>
                <div className="text-6xl mb-2">📺</div>
                <div className="font-bold text-slate-900 text-sm">TV</div>
                <div className="text-xs text-slate-600">Always works</div>
              </div>
              <div className={`p-4 rounded-lg text-center transition-all ${
                broken ? 'bg-red-200 border-2 border-red-600' : 'bg-emerald-100 border-2 border-emerald-600'
              }`}>
                <div className="text-6xl mb-2">📼</div>
                <div className="font-bold text-slate-900 text-sm">VCR</div>
                <div className="text-xs text-slate-600">{broken ? 'Broken' : 'Works'}</div>
              </div>
            </div>
            <button
              onClick={() => setBroken(!broken)}
              className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold transition-all"
            >
              {broken ? 'Replace VCR' : 'Break VCR'}
            </button>
            {broken && (
              <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded text-emerald-900">
                <strong>Solution:</strong> Separate TV and VCR. If VCR breaks, TV still works! You only replace the broken component.
              </div>
            )}
          </div>
        )}
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-2">💡 Design Principle</h3>
        <p className="text-emerald-900 mb-3">
          <strong>There is NO universal answer!</strong> Sometimes convenience is worth the tradeoff. Sometimes stability is critical. As an architect, you must understand both sides and make the right choice for your context.
        </p>
        <p className="text-emerald-900 text-sm">
          The key: recognize when you're mixing domains, and consciously decide if you're willing to accept the dependency risk.
        </p>
      </div>
    </div>
  );
};

// Tying It Together Section
const TyingItTogetherSection = () => {
  const [highlighted, setHighlighted] = useState(null);

  const relationships = {
    inheritance: { color: 'bg-indigo-100', label: 'Inheritance (is-a)', desc: 'Dog extends Mammal' },
    interface: { color: 'bg-purple-100', label: 'Interface', desc: 'Dog implements Nameable' },
    aggregation: { color: 'bg-emerald-100', label: 'Aggregation (has-a)', desc: 'Dog has-a Head (part of)' },
    association: { color: 'bg-amber-100', label: 'Association (works-with)', desc: 'Dog (1..*) → Owner' }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dog Class Relationships</h3>

        <div className="space-y-4 mb-8">
          {Object.entries(relationships).map(([key, rel]) => (
            <button
              key={key}
              onClick={() => setHighlighted(highlighted === key ? null : key)}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left font-bold ${
                highlighted === key
                  ? `${rel.color} border-slate-900`
                  : 'bg-slate-100 border-slate-300 hover:bg-slate-200'
              }`}
            >
              <div className="text-slate-900">{rel.label}</div>
              <div className="text-sm text-slate-600 mt-1">{rel.desc}</div>
            </button>
          ))}
        </div>

        {highlighted && (
          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
            {highlighted === 'inheritance' && (
              <>
                <h4 className="font-bold text-indigo-900 mb-2">↑ Inheritance</h4>
                <p className="text-indigo-900 text-sm">Dog IS-A Mammal. Dog inherits eat(), sleep(), move() from Mammal. Solid line with hollow arrowhead pointing to parent.</p>
              </>
            )}
            {highlighted === 'interface' && (
              <>
                <h4 className="font-bold text-indigo-900 mb-2">⟲ Interface Implementation</h4>
                <p className="text-indigo-900 text-sm">Dog implements Nameable interface. Must provide getName() and setName() methods. Dashed line with hollow arrowhead pointing to interface.</p>
              </>
            )}
            {highlighted === 'aggregation' && (
              <>
                <h4 className="font-bold text-indigo-900 mb-2">◆ Aggregation (has-a)</h4>
                <p className="text-indigo-900 text-sm">Dog HAS-A Head. Head is a PART of Dog — you don't see it separately. Diamond connector on the Dog end, line to Head.</p>
              </>
            )}
            {highlighted === 'association' && (
              <>
                <h4 className="font-bold text-indigo-900 mb-2">— Association (works-with)</h4>
                <p className="text-indigo-900 text-sm">Dog (1 or more) → Owner. Dogs work WITH owners. Both are visible, separate objects. Plain line with cardinality numbers.</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🔑 Complete Dog Example</h3>
        <div className="bg-white p-4 rounded font-mono text-xs text-slate-700 overflow-x-auto space-y-2">
          <div className="text-indigo-700">class Dog extends Mammal implements Nameable {"{"}</div>
          <div className="ml-4 text-slate-600">// Inheritance from Mammal</div>
          <div className="ml-4 text-slate-600">// Implements Nameable interface</div>
          <div className="ml-4">private Head head;  <span className="text-emerald-600">// Aggregation</span></div>
          <div className="ml-4">private Owner[] owners;  <span className="text-amber-600">// Association (1..*)</span></div>
          <div className="ml-4">public String getName() {"{ return name; }"}</div>
          <div className="text-indigo-700">{"}"}</div>
        </div>
        <p className="text-indigo-900 text-sm mt-3">One class using ALL the relationship types you've learned!</p>
      </div>
    </div>
  );
};

// Quiz 1 Section (Chapter 9)
const Quiz1Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'In composition (has-a), what is the relationship between a Car and its Engine?',
      options: [
        'Car is a type of Engine',
        'Car contains an Engine as a part',
        'Engine is optional for Car',
        'Car and Engine are independent objects'
      ],
      correctAnswer: 1,
      explanation: 'Composition means one object (Car) contains other objects (Engine) as parts. The Engine is a component of the whole Car.'
    },
    {
      id: 1,
      text: 'What is a key benefit of modular system design (like separate stereo components)?',
      options: [
        'It is always cheaper than integrated design',
        'You only need to replace the broken component, not the whole system',
        'It eliminates the need for testing',
        'All components automatically work together'
      ],
      correctAnswer: 1,
      explanation: 'Modular design provides stability: if one component breaks, others keep working. Only the broken part needs replacement.'
    },
    {
      id: 2,
      text: 'What does the cardinality notation "0..1" mean?',
      options: [
        'Exactly one, required',
        'One or more',
        'Zero or one, optional',
        'Zero or more'
      ],
      correctAnswer: 2,
      explanation: 'The notation 0..1 means the relationship is optional (0) but if it exists, there is exactly one (1). Example: an Employee may have 0 or 1 Spouse.'
    },
    {
      id: 3,
      text: 'What is the main difference between Aggregation and Association?',
      options: [
        'Aggregation is always stronger than Association',
        'Aggregation means containment (parts inside whole); Association means collaboration (separate objects)',
        'Association is older than Aggregation',
        'There is no difference; the terms are synonymous'
      ],
      correctAnswer: 1,
      explanation: 'Aggregation: you see the WHOLE (car contains parts). Association: you see the PARTS separately (computer + monitor).'
    },
    {
      id: 4,
      text: 'When working with optional associations, what critical practice prevents crashes?',
      options: [
        'Always store null values explicitly',
        'Check if the association exists (not null) before using it',
        'Never use optional associations',
        'Assume all associations always exist'
      ],
      correctAnswer: 1,
      explanation: 'Always check optional associations for null! Example: if (employee.getSpouse() != null) { spouse.getName(); } prevents calling methods on null.'
    }
  ];

  const handleAnswer = (qId, answerIdx) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: answerIdx
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    setScore(correct);
  };

  const allAnswered = questions.every(q => answers[q.id] !== undefined);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">Chapter 9 Quiz: Building Objects</h3>

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="bg-slate-50 p-6 rounded-lg border border-slate-300">
            <QuizQuestion
              question={q}
              onAnswer={(idx) => handleAnswer(q.id, idx)}
              answered={answers[q.id] !== undefined}
              selectedAnswer={answers[q.id]}
            />
          </div>
        ))}
      </div>

      <button
        onClick={calculateScore}
        disabled={!allAnswered || score !== null}
        className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-all ${
          !allAnswered || score !== null
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {score !== null ? `Score: ${score}/${questions.length}` : 'Calculate Score'}
      </button>

      {score !== null && (
        <div className={`p-6 rounded-lg text-center ${
          score === questions.length
            ? 'bg-emerald-100 border-l-4 border-emerald-600'
            : 'bg-amber-100 border-l-4 border-amber-600'
        }`}>
          <p className={`font-bold text-lg ${
            score === questions.length ? 'text-emerald-900' : 'text-amber-900'
          }`}>
            {score === questions.length
              ? '🎉 Perfect Score! You mastered Chapter 9!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// ============ CHAPTER 10: UML ============

// What Is UML Section
const WhatIsUMLSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📐 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Architectural blueprints:</strong> Before building a house, architects draw blueprints so the plumber, electrician, and builder all understand what's being built. UML does the same for software — it's a blueprint that helps everyone (developers, architects, stakeholders) understand the design.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">UML: Unified Modeling Language</h3>

      <div className="space-y-4">
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">📖 History</h4>
          <p className="text-indigo-900 text-sm">
            Created by Grady Booch, James Rumbaugh, and Ivar Jacobson (the "Three Amigos") to unify different modeling approaches. Became the industry standard for communicating object-oriented designs.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🎯 Purpose</h4>
          <p className="text-emerald-900 text-sm">
            UML is a TOOL to help you communicate, not a replacement for OO thinking. It visualizes: classes, relationships, inheritance, interfaces, composition, and behavior flows.
          </p>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-2">✅ Benefits</h4>
          <ul className="text-amber-900 text-sm space-y-1">
            <li>• Communicate designs clearly to teams</li>
            <li>• Document system architecture</li>
            <li>• Identify design issues BEFORE coding</li>
            <li>• Help new team members understand the codebase</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">💡 Key Principle</h3>
      <p className="text-indigo-900">
        UML is a LANGUAGE. Like English or Spanish, it's a way to communicate ideas. But just like you can speak bad English, you can draw bad UML. The language is just a tool — good design comes from understanding OOP principles first.
      </p>
    </div>
  </div>
);

// Class Diagram Basics Section
const ClassDiagramBasicsSection = () => {
  const [activeSection, setActiveSection] = useState('name');

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">UML Class Diagram</h3>

        <div className="bg-slate-100 p-6 rounded-lg border-2 border-slate-400 font-mono text-sm mb-6">
          <div className={`p-3 text-center font-bold ${activeSection === 'name' ? 'bg-indigo-200 border-2 border-indigo-600' : 'border-b-2 border-slate-400'}`}>
            Cabbie
          </div>
          <div className={`p-3 text-left min-h-24 ${activeSection === 'attributes' ? 'bg-amber-200' : 'border-b-2 border-slate-400'}`}>
            <div className="text-amber-900">- companyName: String</div>
            <div className="text-amber-900">- name: String</div>
            <div className="text-amber-900">- badgeNumber: int</div>
          </div>
          <div className={`p-3 text-left ${activeSection === 'methods' ? 'bg-emerald-200' : ''}`}>
            <div className="text-emerald-900">+ getName(): String</div>
            <div className="text-emerald-900">+ setName(name: String): void</div>
            <div className="text-emerald-900">+ ride(destination: String): void</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <button
            onClick={() => setActiveSection('name')}
            className={`py-3 px-2 rounded-lg font-bold transition-all text-sm ${
              activeSection === 'name'
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Class Name
          </button>
          <button
            onClick={() => setActiveSection('attributes')}
            className={`py-3 px-2 rounded-lg font-bold transition-all text-sm ${
              activeSection === 'attributes'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Attributes
          </button>
          <button
            onClick={() => setActiveSection('methods')}
            className={`py-3 px-2 rounded-lg font-bold transition-all text-sm ${
              activeSection === 'methods'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            Methods
          </button>
        </div>

        {activeSection === 'name' && (
          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
            <h4 className="font-bold text-indigo-900 mb-2">Class Name</h4>
            <p className="text-indigo-900 text-sm">The top section shows the class name (Cabbie). This is what the class is called in code.</p>
          </div>
        )}

        {activeSection === 'attributes' && (
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
            <h4 className="font-bold text-amber-900 mb-2">Attributes (Properties/Fields)</h4>
            <p className="text-amber-900 text-sm mb-2">
              The middle section lists the data the object holds. Format: <code className="bg-amber-100 px-2 py-1 rounded">- name: Type</code>
            </p>
            <p className="text-amber-900 text-sm">
              The minus sign (-) means <strong>private</strong>. Plus sign (+) means <strong>public</strong>.
            </p>
          </div>
        )}

        {activeSection === 'methods' && (
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <h4 className="font-bold text-emerald-900 mb-2">Methods (Operations)</h4>
            <p className="text-emerald-900 text-sm mb-2">
              The bottom section lists the methods. Format: <code className="bg-emerald-100 px-2 py-1 rounded">+ getName(): String</code>
            </p>
            <p className="text-emerald-900 text-sm">
              Shows the method name, parameters, and return type. Plus/minus indicates public/private.
            </p>
          </div>
        )}
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-3">🔑 Access Modifiers</h3>
        <div className="space-y-2 text-indigo-900 text-sm">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white px-2 py-1 rounded font-bold">−</span>
            <span><strong>Private:</strong> only accessible within the class</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-green-600 text-white px-2 py-1 rounded font-bold">+</span>
            <span><strong>Public:</strong> accessible from anywhere</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-yellow-600 text-white px-2 py-1 rounded font-bold">#</span>
            <span><strong>Protected:</strong> accessible by subclasses</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Inheritance in UML Section
const InheritanceInUMLSection = () => {
  const [levels, setLevels] = useState(1);

  const dogs = ['🐕 Dog', '🐕‍🦺 GoldenRetriever', '🦮 Labrador'];

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Inheritance Hierarchy in UML</h3>

        <div className="bg-slate-100 p-8 rounded-lg border-2 border-slate-400 mb-6">
          <div className="flex flex-col items-center gap-4">
            <div className="bg-indigo-500 text-white px-6 py-3 rounded-lg font-bold">
              🐕 Mammal
            </div>

            {levels >= 1 && (
              <>
                <div className="text-2xl text-indigo-600">↓</div>
                <div className="bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold">
                  Dog
                </div>
              </>
            )}

            {levels >= 2 && (
              <>
                <div className="text-2xl text-emerald-600">↓</div>
                <div className="flex gap-4">
                  <div className="bg-amber-500 text-white px-6 py-3 rounded-lg font-bold">
                    GoldenRetriever
                  </div>
                  <div className="bg-amber-500 text-white px-6 py-3 rounded-lg font-bold">
                    Labrador
                  </div>
                </div>
              </>
            )}
          </div>

          <p className="text-center text-slate-600 text-xs mt-6">
            (Solid line with hollow arrowhead = inheritance)
          </p>
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setLevels(Math.max(1, levels - 1))}
            disabled={levels === 1}
            className="flex-1 py-3 px-4 bg-slate-500 hover:bg-slate-600 disabled:opacity-50 text-white rounded-lg font-bold"
          >
            Remove Level
          </button>
          <button
            onClick={() => setLevels(Math.min(2, levels + 1))}
            disabled={levels === 2}
            className="flex-1 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-lg font-bold"
          >
            Add Level
          </button>
        </div>

        <div className="bg-indigo-100 border-2 border-indigo-600 p-4 rounded-lg">
          <p className="text-indigo-900 text-sm">
            <strong>Current depth:</strong> {levels} level{levels > 1 ? 's' : ''}.
            Each dog type inherits from the level above it.
          </p>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Inheritance in UML</h3>
        <p className="text-indigo-900 text-sm">
          <strong>Solid line with hollow arrowhead pointing to parent.</strong> Example: Dog → Mammal means "Dog inherits from Mammal" or "Dog is-a Mammal."
        </p>
      </div>
    </div>
  );
};

// Interfaces in UML Section
const InterfacesInUMLSection = () => {
  const [showAll, setShowAll] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Dog with Inheritance & Interfaces</h3>

        <div className="bg-slate-100 p-8 rounded-lg border-2 border-slate-400 mb-6 space-y-8">
          <div className="flex flex-col items-center gap-3">
            <div className="bg-purple-500 text-white px-6 py-2 rounded text-sm font-bold italic">
              {"<<interface>>"}
            </div>
            <div className="bg-purple-500 text-white px-6 py-3 rounded-lg font-bold">
              Nameable
            </div>
            <div className="text-purple-600 text-lg">⟲</div>
            <div className="text-slate-600">(dashed line)</div>
          </div>

          <div className="flex gap-8 items-center justify-center">
            <div>
              <div className="text-2xl text-slate-400">↑</div>
              <div className="text-slate-600">(solid line)</div>
            </div>
            <div className="bg-slate-800 text-white px-8 py-4 rounded-lg font-bold text-lg">
              Dog
            </div>
            <div>
              <div className="text-2xl text-slate-400">◆</div>
              <div className="text-slate-600">(diamond)</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-amber-600 text-sm font-bold mb-2">Inherits from:</div>
              <div className="bg-indigo-500 text-white px-6 py-3 rounded-lg font-bold">
                Mammal
              </div>
            </div>
            <div>
              <div className="text-emerald-600 text-sm font-bold mb-2">Aggregates:</div>
              <div className="bg-emerald-500 text-white px-6 py-3 rounded-lg font-bold">
                Head
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full py-3 px-4 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-bold transition-all mb-6"
        >
          {showAll ? 'Hide' : 'Show'} Relationship Meanings
        </button>

        {showAll && (
          <div className="space-y-4">
            <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
              <div className="font-bold text-indigo-900 mb-1">↑ Solid Line + Hollow Arrowhead = Inheritance</div>
              <p className="text-indigo-900 text-sm">Dog extends Mammal. Dog inherits methods and properties from Mammal.</p>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
              <div className="font-bold text-purple-900 mb-1">⟲ Dashed Line + Hollow Arrowhead = Interface</div>
              <p className="text-purple-900 text-sm">Dog implements Nameable. Dog MUST provide getName() and setName() methods as specified by the interface.</p>
            </div>

            <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
              <div className="font-bold text-emerald-900 mb-1">◆ Diamond = Aggregation (has-a)</div>
              <p className="text-emerald-900 text-sm">Dog has-a Head. The Head is a PART of Dog. Diamond connector on the Dog end.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Composition in UML Section
const CompositionInUMLSection = () => {
  const [expanded, setExpanded] = useState({});

  const toggleNode = (key) => {
    setExpanded(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Car Composition (UML)</h3>

        <div className="bg-slate-100 p-6 rounded-lg border-2 border-slate-400 mb-6">
          <div className="font-mono text-sm space-y-2">
            <div
              onClick={() => toggleNode('car')}
              className="p-3 bg-slate-700 text-white rounded cursor-pointer hover:bg-slate-600 font-bold"
            >
              Car {expanded['car'] ? '▼' : '▶'}
            </div>

            {expanded['car'] && (
              <>
                <div className="ml-4 p-2 bg-emerald-500 text-white rounded">
                  ◆ engine: Engine
                </div>
                <div className="ml-4 p-2 bg-emerald-500 text-white rounded">
                  ◆ stereo: Stereo
                </div>
                <div className="ml-4 p-2 bg-emerald-500 text-white rounded">
                  ◆ door: Door
                </div>
              </>
            )}
          </div>

          <p className="text-center text-slate-600 text-xs mt-4">
            Diamond symbol = Aggregation/Composition relationship
          </p>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg mb-6">
          <p className="text-indigo-900 text-sm">
            The diamond symbol on Car's end indicates that Engine, Stereo, and Door are PARTS OF Car. They are contained within the Car object.
          </p>
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-2">Aggregation vs Composition</h4>
          <p className="text-amber-900 text-sm mb-2">
            <strong>Aggregation:</strong> Parts can exist independently. Example: Books in a Library. Remove the library, the books still exist.
          </p>
          <p className="text-amber-900 text-sm">
            <strong>Composition:</strong> Parts cannot exist independently. Example: Engine in a Car. Remove the car, the engine has no purpose.
          </p>
        </div>
      </div>
    </div>
  );
};

// Cardinality in UML Section
const CardinalityInUMLSection = () => {
  const [showCardinals, setShowCardinals] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Employee Cardinality Diagram</h3>

        <div className="bg-slate-100 p-6 rounded-lg border-2 border-slate-400 mb-6 font-mono text-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-indigo-500 text-white px-4 py-3 rounded font-bold">
              Person
            </div>
            <div className="text-slate-600">↓</div>
            <div className="bg-indigo-500 text-white px-4 py-3 rounded font-bold">
              Employee
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="bg-slate-700 text-white px-4 py-2 rounded text-xs">Division</div>
              <div className="flex-1 border-2 border-slate-600"></div>
              {showCardinals && <div className="text-red-600 font-bold">1</div>}
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-slate-700 text-white px-4 py-2 rounded text-xs">JobDescription</div>
              <div className="flex-1 border-2 border-slate-600"></div>
              {showCardinals && <div className="text-amber-600 font-bold">1..n</div>}
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-slate-700 text-white px-4 py-2 rounded text-xs">Spouse</div>
              <div className="flex-1 border-2 border-slate-600"></div>
              {showCardinals && <div className="text-green-600 font-bold">0..1</div>}
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-slate-700 text-white px-4 py-2 rounded text-xs">Child</div>
              <div className="flex-1 border-2 border-slate-600"></div>
              {showCardinals && <div className="text-green-600 font-bold">0..n</div>}
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowCardinals(!showCardinals)}
          className="w-full py-3 px-4 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-bold transition-all mb-6"
        >
          {showCardinals ? 'Hide' : 'Show'} Cardinality Numbers
        </button>

        {showCardinals && (
          <div className="space-y-3">
            <div className="bg-red-50 border-l-4 border-red-600 p-3 rounded-lg">
              <p className="text-red-900 text-sm"><strong>1:</strong> Employee belongs to exactly 1 Division (mandatory)</p>
            </div>
            <div className="bg-amber-50 border-l-4 border-amber-600 p-3 rounded-lg">
              <p className="text-amber-900 text-sm"><strong>1..n:</strong> Employee has 1 or more JobDescriptions (mandatory, can have multiple)</p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-600 p-3 rounded-lg">
              <p className="text-green-900 text-sm"><strong>0..1:</strong> Employee may have 0 or 1 Spouse (optional)</p>
            </div>
            <div className="bg-green-50 border-l-4 border-green-600 p-3 rounded-lg">
              <p className="text-green-900 text-sm"><strong>0..n:</strong> Employee may have 0 to many Children (optional)</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Full UML Demo Section
const FullUMLDemoSection = () => {
  const [hoveredElement, setHoveredElement] = useState(null);

  const elements = {
    class: 'Class boxes with name, attributes, methods',
    publicPrivate: '+ and - symbols for public/private access',
    inheritance: 'Solid arrow pointing to parent class',
    interface: 'Dashed arrow pointing to interface',
    aggregation: 'Diamond symbol on the containing class',
    association: 'Plain line showing relationships',
    cardinality: '1, 0..1, 1..n, 0..n notation'
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Complete UML Toolkit</h3>

        <div className="grid grid-cols-2 gap-4">
          {Object.entries(elements).map(([key, desc]) => (
            <button
              key={key}
              onMouseEnter={() => setHoveredElement(key)}
              onMouseLeave={() => setHoveredElement(null)}
              className={`p-4 rounded-lg border-2 transition-all text-left font-bold ${
                hoveredElement === key
                  ? 'bg-indigo-100 border-indigo-600'
                  : 'bg-slate-100 border-slate-400 hover:bg-slate-200'
              }`}
            >
              <div className="text-slate-900 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
              <div className="text-xs text-slate-600 mt-1 normal-case">{desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-6 rounded-lg">
        <h3 className="font-bold text-emerald-900 mb-3">✅ UML Checklist</h3>
        <ul className="space-y-2 text-emerald-900 text-sm">
          {Object.keys(elements).map(key => (
            <li key={key} className="flex items-start gap-2">
              <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// Quiz 2 Section (Chapter 10)
const Quiz2Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'What are the three main sections of a UML class diagram?',
      options: [
        'Title, Description, Code',
        'Class name, Attributes, Methods',
        'Variables, Functions, Comments',
        'Public, Private, Protected'
      ],
      correctAnswer: 1,
      explanation: 'UML class boxes have three sections: class name (top), attributes (middle), and methods (bottom).'
    },
    {
      id: 1,
      text: 'In a UML diagram, what does a minus sign (-) represent?',
      options: [
        'Subtraction operation',
        'Optional attribute',
        'Private access modifier',
        'Required field'
      ],
      correctAnswer: 2,
      explanation: 'The minus sign (-) indicates a private attribute or method. Plus sign (+) means public.'
    },
    {
      id: 2,
      text: 'How is inheritance drawn in a UML diagram?',
      options: [
        'Dashed line pointing to parent',
        'Diamond-headed line pointing to parent',
        'Solid line with hollow arrowhead pointing to parent',
        'Solid line with filled arrowhead pointing to child'
      ],
      correctAnswer: 2,
      explanation: 'Inheritance is shown as a solid line with a hollow (unfilled) arrowhead pointing to the parent class.'
    },
    {
      id: 3,
      text: 'What is the difference between inheritance and interface notation in UML?',
      options: [
        'There is no difference',
        'Inheritance is solid line, interface is dashed line with hollow arrowhead',
        'Interface requires a diamond symbol',
        'Inheritance uses dashed lines, interface uses solid lines'
      ],
      correctAnswer: 1,
      explanation: 'Inheritance: solid line. Interface implementation: dashed line. Both have hollow arrowheads pointing to the parent class or interface.'
    },
    {
      id: 4,
      text: 'What does the diamond symbol in a UML diagram represent?',
      options: [
        'A critical relationship',
        'Aggregation or Composition (has-a)',
        'An optional relationship',
        'An error in the diagram'
      ],
      correctAnswer: 1,
      explanation: 'The diamond symbol indicates aggregation or composition (has-a relationships). The diamond is placed on the containing class end.'
    }
  ];

  const handleAnswer = (qId, answerIdx) => {
    setAnswers(prev => ({
      ...prev,
      [qId]: answerIdx
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) correct++;
    });
    setScore(correct);
  };

  const allAnswered = questions.every(q => answers[q.id] !== undefined);

  return (
    <div className="space-y-6">
      <h3 className="text-2xl font-bold text-slate-900">Chapter 10 Quiz: UML Fundamentals</h3>

      <div className="space-y-6">
        {questions.map((q) => (
          <div key={q.id} className="bg-slate-50 p-6 rounded-lg border border-slate-300">
            <QuizQuestion
              question={q}
              onAnswer={(idx) => handleAnswer(q.id, idx)}
              answered={answers[q.id] !== undefined}
              selectedAnswer={answers[q.id]}
            />
          </div>
        ))}
      </div>

      <button
        onClick={calculateScore}
        disabled={!allAnswered || score !== null}
        className={`w-full py-3 px-6 rounded-lg font-bold text-white transition-all ${
          !allAnswered || score !== null
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {score !== null ? `Score: ${score}/${questions.length}` : 'Calculate Score'}
      </button>

      {score !== null && (
        <div className={`p-6 rounded-lg text-center ${
          score === questions.length
            ? 'bg-emerald-100 border-l-4 border-emerald-600'
            : 'bg-amber-100 border-l-4 border-amber-600'
        }`}>
          <p className={`font-bold text-lg ${
            score === questions.length ? 'text-emerald-900' : 'text-amber-900'
          }`}>
            {score === questions.length
              ? '🎉 Perfect Score! You mastered Chapter 10!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// Final Summary Section
const FinalSummarySection = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-8 rounded-xl">
        <h2 className="text-4xl font-bold mb-4 text-center">🏆 Congratulations!</h2>
        <p className="text-lg text-center">
          You've completed the comprehensive Object-Oriented Thought Process course!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Chapter 9 & 10 Recap</h3>

        <div className="space-y-4">
          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">Building Objects</h4>
                <p className="text-emerald-900 text-sm">Composition builds complex systems from simpler parts. Understand aggregation vs association, cardinality, and avoiding dependencies.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">Designing in Phases</h4>
                <p className="text-emerald-900 text-sm">Build stable systems that can evolve from simpler working systems. Modular design wins long-term.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">UML Mastery</h4>
                <p className="text-emerald-900 text-sm">UML is the industry standard for communicating OO designs. Class diagrams, inheritance, interfaces, composition, and cardinality are your tools.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">Professional Development</h4>
                <p className="text-emerald-900 text-sm">OO thinking comes first, UML is the communication tool. You can now design systems that scale from small projects to enterprise applications.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-4">🎯 What You Can Now Do</h3>
        <ul className="space-y-2 text-indigo-900 text-sm">
          <li>✓ Design object systems with proper composition, aggregation, and associations</li>
          <li>✓ Understand cardinality and avoid common null-reference bugs</li>
          <li>✓ Build systems that are stable, modular, and maintainable</li>
          <li>✓ Create UML diagrams to communicate your designs visually</li>
          <li>✓ Recognize inheritance, interface, and composition patterns in real code</li>
          <li>✓ Design APIs that are easy for others to understand and extend</li>
          <li>✓ Build scalable systems that evolve without breaking existing code</li>
        </ul>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-3">📚 Next Steps</h3>
        <p className="text-amber-900 mb-3">
          You've learned the theory. Now it's time to practice:
        </p>
        <ul className="space-y-2 text-amber-900 text-sm">
          <li>• Take existing code and create UML diagrams for it</li>
          <li>• Design your own classes using proper composition patterns</li>
          <li>• Study frameworks (Spring, Django, .NET) and recognize the OOP patterns they use</li>
          <li>• Review pull requests with an architectural eye</li>
          <li>• Lead design discussions using UML as a communication tool</li>
        </ul>
      </div>

      <button
        onClick={() => setShowConfetti(true)}
        className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-teal-700 transition-all"
      >
        🎉 Celebrate Your Success!
      </button>

      <Confetti show={showConfetti} />
    </div>
  );
};

// Main Component
const OOPLearningCh910 = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSection },
    { id: 1, title: 'Composition Recap', icon: '🧩', component: CompositionRecapSection },
    { id: 2, title: 'Building in Phases', icon: '🏗️', component: BuildingInPhasesSection },
    { id: 3, title: 'Aggregation', icon: '📦', component: AggregationSection },
    { id: 4, title: 'Association', icon: '🔗', component: AssociationSection },
    { id: 5, title: 'Cardinality', icon: '🔢', component: CardinalitySection },
    { id: 6, title: 'Avoiding Dependencies', icon: '⚠️', component: AvoidingDependenciesSection },
    { id: 7, title: 'Tying It Together', icon: '🔗', component: TyingItTogetherSection },
    { id: 8, title: 'Quiz 1', icon: '📝', component: Quiz1Section },
    { id: 9, title: 'What is UML?', icon: '📐', component: WhatIsUMLSection },
    { id: 10, title: 'Class Diagrams', icon: '📋', component: ClassDiagramBasicsSection },
    { id: 11, title: 'Inheritance in UML', icon: '👨‍👩‍👧', component: InheritanceInUMLSection },
    { id: 12, title: 'Interfaces in UML', icon: '🔌', component: InterfacesInUMLSection },
    { id: 13, title: 'Composition in UML', icon: '💎', component: CompositionInUMLSection },
    { id: 14, title: 'Cardinality in UML', icon: '🔢', component: CardinalityInUMLSection },
    { id: 15, title: 'Full UML Demo', icon: '🎨', component: FullUMLDemoSection },
    { id: 16, title: 'Quiz 2', icon: '📝', component: Quiz2Section },
    { id: 17, title: 'Final Summary', icon: '🏆', component: FinalSummarySection },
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
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.3s ease-out; }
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
              Ch 9-10: Building Objects & UML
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

export default OOPLearningCh910;
