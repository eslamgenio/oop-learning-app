import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronLeft, Book, Zap, Code, Lightbulb, RotateCcw, Check, X, Star, Globe, Server, Cloud, Network } from 'lucide-react';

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
                : 'border-slate-300 text-slate-700 hover:border-teal-400 hover:bg-teal-50 cursor-pointer'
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

// ============ CHAPTER 13: OBJECTS AND THE INTERNET ============

// Welcome Section
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-teal-600 to-orange-500 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <Globe className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Objects and the Internet</h1>
      </div>
      <p className="text-lg text-teal-50">
        Learn how objects revolutionized web communication and distributed computing
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Globe className="w-6 h-6" />
          Chapter 13: Objects on the Web
        </h3>
        <ul className="space-y-2 text-amber-900 text-sm">
          <li>• Why the internet adopted OOP</li>
          <li>• Client-server model fundamentals</li>
          <li>• Validation on client vs server</li>
          <li>• CORBA and distributed objects</li>
          <li>• Web services and SOAP</li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-lg border-2 border-orange-200">
        <h3 className="text-xl font-bold text-orange-900 mb-3 flex items-center gap-2">
          <Server className="w-6 h-6" />
          Chapter 14: Client/Server Apps
        </h3>
        <ul className="space-y-2 text-orange-900 text-sm">
          <li>• Proprietary vs XML-based approaches</li>
          <li>• Java socket communication</li>
          <li>• Object serialization over network</li>
          <li>• Server-side object modification</li>
          <li>• Interface vs implementation in networking</li>
        </ul>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">ℹ️ The Big Picture</h3>
      <p className="text-teal-900">
        Chapter 13 shows you WHY objects are perfect for the internet and how to validate data across client and server. Chapter 14 shows you HOW to build client-server applications that send objects over the network.
      </p>
    </div>
  </div>
);

// Why Objects on the Web
const WhyObjectsOnTheWebSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🌐 The Internet Effect</h3>
      <p className="text-amber-900">
        <strong>The Timeline:</strong> Smalltalk (1970s) pioneered OOP. C++ (1985) brought it to mainstream. Java (1995) was designed FOR the internet. Then .NET, Python, Ruby all embraced OOP. The web didn't invent OOP, but it PROVED that OOP was the way forward.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Why OOP Won on the Web</h3>

      <div className="space-y-4">
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🔐 Encapsulation = Security</h4>
          <p className="text-emerald-900 text-sm">
            Hide sensitive data inside objects. A web server can't accidentally expose database passwords if they're locked in a private variable.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">♻️ Reusability = Speed</h4>
          <p className="text-emerald-900 text-sm">
            Build a User object once, reuse it everywhere: web server, mobile app, desktop client. Same business logic, multiple platforms.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🧩 Polymorphism = Flexibility</h4>
          <p className="text-emerald-900 text-sm">
            Handle different payment types (Visa, PayPal, Crypto) through a single interface. Add new payment types without changing existing code.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🎯 Inheritance = DRY Principle</h4>
          <p className="text-emerald-900 text-sm">
            Don't repeat validation logic. Have Admin and User both inherit from Person. Define validation once in Person; both use it.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">💡 Key Point</h3>
      <p className="text-teal-900">
        OOP's four pillars (encapsulation, inheritance, polymorphism, abstraction) perfectly solve problems the internet created: distributed systems, security, cross-platform communication, and rapid development.
      </p>
    </div>
  </div>
);

// Client-Server Model
const ClientServerModelSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🍽️ Restaurant Analogy</h3>
      <p className="text-indigo-900">
        You (the client) sit at a table. You tell the waiter (request) what you want. The waiter takes your order to the kitchen (server). The kitchen prepares your food (processes). The waiter brings it back (response). You eat it (render in browser).
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Two-Box Architecture</h3>

      <div className="grid md:grid-cols-2 gap-8 mb-6">
        <div className="bg-blue-50 border-2 border-blue-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-blue-900 mb-4 text-center">💻 CLIENT (Browser)</h4>
          <ul className="space-y-2 text-blue-900 text-sm">
            <li>✓ Runs on user's machine</li>
            <li>✓ Renders HTML/CSS</li>
            <li>✓ Runs JavaScript</li>
            <li>✓ Quick local validation</li>
            <li>✓ Shows results immediately</li>
          </ul>
        </div>

        <div className="bg-green-50 border-2 border-green-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-green-900 mb-4 text-center">🖥️ SERVER (Web Host)</h4>
          <ul className="space-y-2 text-green-900 text-sm">
            <li>✓ Runs on company machine</li>
            <li>✓ Accesses database</li>
            <li>✓ Runs business logic</li>
            <li>✓ Validates security</li>
            <li>✓ Sends response to client</li>
          </ul>
        </div>
      </div>

      <div className="bg-amber-100 border-l-4 border-amber-600 p-4 rounded-lg">
        <p className="text-amber-900 font-bold mb-2">🔄 Request/Response Flow:</p>
        <pre className="bg-white p-3 rounded border-l-4 border-amber-600 text-xs overflow-x-auto text-amber-900">
{`Client                    Server
  |                         |
  |-- "I want a burger" --> |
  |                    (Process order)
  |                    (Check inventory)
  | <- "Burger ready" ------|
  |                         |
(Display meal)`}
        </pre>
      </div>
    </div>
  </div>
);

// Client vs Server Validation
const ClientVsServerValidationSection = () => {
  const [ageInput, setAgeInput] = useState('');
  const [validationType, setValidationType] = useState('client');
  const [clientValidated, setClientValidated] = useState(null);
  const [serverValidated, setServerValidated] = useState(null);
  const [serverWait, setServerWait] = useState(false);

  const validateClientOnly = () => {
    const age = parseInt(ageInput, 10);
    if (isNaN(age)) {
      setClientValidated(false);
      return;
    }
    setClientValidated(age >= 18);
  };

  const simulateServerValidation = () => {
    setServerWait(true);
    setTimeout(() => {
      const age = parseInt(ageInput, 10);
      if (isNaN(age)) {
        setServerValidated(false);
      } else {
        setServerValidated(age >= 18);
      }
      setServerWait(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-2">⚡ The Speed Question</h3>
        <p className="text-amber-900">
          <strong>Why validate on the client?</strong> Because the user gets instant feedback. No waiting for the server. Bandwidth saved. Server less busy. But hackers can bypass client validation, so the server must ALWAYS validate too.
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interactive Demo: Age Validation</h3>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">Enter your age:</label>
            <input
              type="text"
              value={ageInput}
              onChange={(e) => setAgeInput(e.target.value)}
              placeholder="e.g., 25"
              className="w-full p-3 border-2 border-slate-300 rounded-lg focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={validateClientOnly}
              className="py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold transition-colors"
            >
              ⚡ Validate Client-Side (Instant)
            </button>

            <button
              onClick={simulateServerValidation}
              disabled={serverWait}
              className="py-3 px-4 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold transition-colors disabled:opacity-50"
            >
              {serverWait ? '⏳ Server validating...' : '🖥️ Validate Server-Side (Slow)'}
            </button>
          </div>

          {clientValidated !== null && (
            <div className={`p-4 rounded-lg ${clientValidated ? 'bg-emerald-100 border border-emerald-300' : 'bg-red-100 border border-red-300'}`}>
              <p className={`font-bold ${clientValidated ? 'text-emerald-900' : 'text-red-900'}`}>
                Client: {clientValidated ? '✓ You are 18+' : '✗ You are under 18'}
              </p>
            </div>
          )}

          {serverValidated !== null && (
            <div className={`p-4 rounded-lg ${serverValidated ? 'bg-emerald-100 border border-emerald-300' : 'bg-red-100 border border-red-300'}`}>
              <p className={`font-bold ${serverValidated ? 'text-emerald-900' : 'text-red-900'}`}>
                Server: {serverValidated ? '✓ You are 18+' : '✗ You are under 18'}
              </p>
            </div>
          )}
        </div>

        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-2">Why Both?</h4>
          <ul className="text-amber-900 text-sm space-y-1">
            <li>• <strong>Client validation:</strong> Fast feedback, less bandwidth, server load</li>
            <li>• <strong>Server validation:</strong> Security (hackers can't bypass), business rules enforced</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

// JavaScript Validation Demo
const JavaScriptValidationDemoSection = () => {
  const [numInput, setNumInput] = useState('');
  const [result, setResult] = useState(null);

  const validateNumber = () => {
    const num = parseInt(numInput, 10);
    if (isNaN(num)) {
      setResult({ valid: false, message: 'Please enter a valid number' });
      return;
    }
    if (num === 5) {
      setResult({ valid: true, message: 'Correct! You entered 5' });
    } else {
      setResult({ valid: false, message: `Not 5! You entered ${num}` });
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-indigo-900 mb-2">✏️ JavaScript Example</h3>
        <p className="text-indigo-900">
          Here's a simple validation function in JavaScript. The browser runs this instantly when you click the button — no server needed!
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Try the Validator</h3>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-slate-900 mb-2">Enter a number (try 5):</label>
            <input
              type="text"
              value={numInput}
              onChange={(e) => setNumInput(e.target.value)}
              placeholder="e.g., 5"
              className="w-full p-3 border-2 border-slate-300 rounded-lg focus:border-teal-600 focus:outline-none"
            />
          </div>

          <button
            onClick={validateNumber}
            className="w-full py-3 px-4 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-bold transition-colors"
          >
            🔍 Validate
          </button>

          {result && (
            <div className={`p-4 rounded-lg ${result.valid ? 'bg-emerald-100 border border-emerald-300' : 'bg-red-100 border border-red-300'}`}>
              <p className={`font-bold ${result.valid ? 'text-emerald-900' : 'text-red-900'}`}>
                {result.valid ? '✓' : '✗'} {result.message}
              </p>
            </div>
          )}
        </div>

        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">The JavaScript code:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`function validateNumber(input) {
  const num = parseInt(input, 10);
  if (num === 5) {
    alert('Correct!');
  } else {
    alert('Not 5! You entered ' + num);
  }
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};

// Objects in Web Pages
const ObjectsInWebPagesSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🎯 Objects Everywhere in HTML</h3>
      <p className="text-amber-900">
        Every HTML element is an object. When you access {`<input>`}, {`<button>`}, {`<form>`}, you're using objects with properties (value, id, disabled) and methods (click(), focus(), submit()).
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Form Object Example</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">JavaScript accessing HTML objects:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`// Access a form object
const tForm = document.querySelector('form');

// Access input field object (property: value)
const age = tForm.age.value;

// Call method on button object
document.getElementById('submitBtn').click();

// Access multiple properties
const name = tForm.firstName.value;
const email = tForm.email.value;`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🏷️ Form is an Object</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• <strong>Property:</strong> {`tForm.firstName.value`} — the text user typed</li>
            <li>• <strong>Property:</strong> {`tForm.age.disabled`} — whether input is disabled</li>
            <li>• <strong>Method:</strong> {`tForm.submit()`} — sends the form</li>
            <li>• <strong>Method:</strong> {`tForm.reset()`} — clears all fields</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-2">💡 Key Point</h3>
      <p className="text-indigo-900">
        OOP isn't just for the backend. Browsers use objects too. Understanding objects helps you manipulate web pages more effectively.
      </p>
    </div>
  </div>
);

// Distributed Computing
const DistributedComputingSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🌍 Spreading Work Across Computers</h3>
      <p className="text-amber-900">
        <strong>Analogy:</strong> One delivery driver can't serve a city. So Amazon has 100 warehouses. When you order, the nearest warehouse fulfills it. Distributed computing: split the load across many servers.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Why Distribute?</h3>

      <div className="space-y-4">
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">⚡ Speed</h4>
          <p className="text-emerald-900 text-sm">
            A server in Tokyo serves Japanese users faster than one in California. Distribute data geographically.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">📈 Scalability</h4>
          <p className="text-emerald-900 text-sm">
            One server can handle 1000 users. Twenty servers handle 20,000 users. Add servers as demand grows.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🛡️ Resilience</h4>
          <p className="text-emerald-900 text-sm">
            One server crashes? 19 others keep working. Users barely notice. No single point of failure.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">⚖️ Load Balancing</h4>
          <p className="text-emerald-900 text-sm">
            A load balancer (like a traffic cop) directs incoming requests to the least busy server.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">💡 Objects Enable This</h3>
      <p className="text-teal-900">
        Objects encapsulate state. Pass a User object to any server. Each server operates on it independently. Objects are the key to distributed systems.
      </p>
    </div>
  </div>
);

// CORBA
const CORBASection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🌐 Universal Translator</h3>
      <p className="text-amber-900">
        <strong>Analogy:</strong> Imagine a conference with people speaking different languages. You hire a translator who understands all languages and translates messages between them. CORBA is that translator for objects.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">CORBA Explained</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">🏗️ What is CORBA?</h4>
          <p className="text-indigo-900 text-sm">
            Common Object Request Broker Architecture. A standard for making objects talk across networks, languages, and platforms.
          </p>
        </div>

        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">The four parts:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`1. IDL (Interface Definition Language)
   - Like a contract: "This object has
     method X that takes string, returns int"

2. Stubs (Client-side)
   - Code that makes the request look local

3. Skeleton (Server-side)
   - Code that receives the request

4. ORB (Object Request Broker)
   - The messenger that carries requests
     between client and server`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">✅ CORBA Advantage</h4>
          <p className="text-emerald-900 text-sm">
            Write a service in Java. Call it from C++. Both languages speak CORBA. No translation layer needed.
          </p>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
          <h4 className="font-bold text-red-900 mb-2">❌ CORBA Downside</h4>
          <p className="text-red-900 text-sm">
            Complex. Heavy. Requires ORB software on both sides. HTTP/JSON became simpler and won out.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">📚 Historical Context</h3>
      <p className="text-teal-900">
        CORBA (1990s) was revolutionary: first language-independent way to call remote objects. But it was complex. REST and JSON are simpler and won the web.
      </p>
    </div>
  </div>
);

// SOAP and Web Services
const SOAPandWebServicesSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📮 Universal Mail Format</h3>
      <p className="text-amber-900">
        <strong>Analogy:</strong> Every country has postal services. You format your letter per international standards, and it gets delivered anywhere. SOAP is the international postal standard for web services.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">SOAP and Web Services</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">🔤 What is SOAP?</h4>
          <p className="text-indigo-900 text-sm mb-2">
            Simple Object Access Protocol. It wraps your data in XML and sends it over HTTP. Any language can understand XML. Problem solved!
          </p>
        </div>

        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">A SOAP request example:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`POST /invoiceService HTTP/1.1
Content-Type: text/xml

<soap:Envelope>
  <soap:Body>
    <CreateInvoice>
      <CustomerID>12345</CustomerID>
      <Amount>99.99</Amount>
      <Items>
        <Item>Widget</Item>
      </Items>
    </CreateInvoice>
  </soap:Body>
</soap:Envelope>`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">✅ SOAP Advantages</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• Language-independent (Java, .NET, Python, all understand XML)</li>
            <li>• Self-describing (XML tags explain the data)</li>
            <li>• WSDL (Web Services Description Language) documents the interface</li>
            <li>• Standardized error handling</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
          <h4 className="font-bold text-red-900 mb-2">❌ SOAP Downside</h4>
          <p className="text-red-900 text-sm">
            Verbose XML. Slow. Overkill for simple APIs. REST/JSON became the modern standard.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">🌐 Still Used Today</h3>
      <p className="text-teal-900">
        Enterprise systems (banks, insurance) still use SOAP. It's reliable and secure. REST is simpler, so it won the web. Both rely on the principle: send data in a standardized format.
      </p>
    </div>
  </div>
);

// Quiz 1
const Quiz1Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'Why did the internet adopt OOP?',
      options: [
        'Because procedural programming is slow',
        'Because OOP solves problems of reusability, security, and distributed systems',
        'Because Java was invented first',
        'Because objects are faster than functions'
      ],
      correctAnswer: 1,
      explanation: 'OOP excels at encapsulation (security), reusability (less code), and polymorphism (flexibility). These solve real internet problems.'
    },
    {
      id: 2,
      text: 'In client-server architecture, what does the CLIENT do?',
      options: [
        'Stores the database',
        'Runs the business logic and serves responses',
        'Renders HTML, runs JavaScript, sends requests to the server',
        'Manages all users and authentication'
      ],
      correctAnswer: 2,
      explanation: 'The client (browser) is the user-facing part. It displays and sends requests. The server processes and responds.'
    },
    {
      id: 3,
      text: 'Why validate on BOTH client and server?',
      options: [
        'Client validation is sufficient for security',
        'Server validation is sufficient for security',
        'Client validation gives instant feedback; server validation prevents hacking',
        'They serve the same purpose'
      ],
      correctAnswer: 2,
      explanation: 'Client validation: fast and user-friendly. Server validation: secure (hackers can\'t bypass it). Always do both.'
    },
    {
      id: 4,
      text: 'What is CORBA?',
      options: [
        'A programming language',
        'A database system',
        'A standard for making objects communicate across networks and languages',
        'A type of validation'
      ],
      correctAnswer: 2,
      explanation: 'CORBA (Common Object Request Broker Architecture) lets objects in different languages talk to each other through IDL, stubs, skeletons, and an ORB.'
    },
    {
      id: 5,
      text: 'SOAP is used to:',
      options: [
        'Clean data',
        'Wrap data in XML and send over HTTP so any language can understand it',
        'Validate HTML forms',
        'Encrypt passwords'
      ],
      correctAnswer: 1,
      explanation: 'SOAP = Simple Object Access Protocol. It standardizes how to send data (via XML) over HTTP. Any language can understand XML.'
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
      <h3 className="text-2xl font-bold text-slate-900">Chapter 13 Quiz: Objects and the Internet</h3>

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
            : 'bg-teal-600 hover:bg-teal-700'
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
              ? '🎉 Perfect Score! You mastered Chapter 13!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// ============ CHAPTER 14: CLIENT/SERVER APPLICATIONS ============

// Client-Server Approaches
const ClientServerApproachesSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🔌 Two Approaches</h3>
      <p className="text-amber-900">
        <strong>Proprietary:</strong> Client and server use a private format only they understand (Java sockets). <strong>XML-based:</strong> Both use XML, so any language can play.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Proprietary vs XML</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-blue-50 border-2 border-blue-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-blue-900 mb-4 text-center">🔒 Proprietary</h4>
          <p className="text-blue-900 text-sm font-bold mb-3">Example: Java Sockets</p>
          <p className="text-blue-900 text-sm mb-3">
            Client and server both written in Java. Both use Java's serialization format.
          </p>
          <ul className="text-blue-900 text-sm space-y-1">
            <li>✓ Fast (binary format)</li>
            <li>✓ Easy (both sides understand)</li>
            <li>✗ Only Java-to-Java</li>
            <li>✗ Can't add non-Java clients</li>
          </ul>
        </div>

        <div className="bg-green-50 border-2 border-green-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-green-900 mb-4 text-center">🌐 XML-Based</h4>
          <p className="text-green-900 text-sm font-bold mb-3">Example: Web Services</p>
          <p className="text-green-900 text-sm mb-3">
            Client and server send XML over HTTP. Any language can join.
          </p>
          <ul className="text-green-900 text-sm space-y-1">
            <li>✓ Language-independent</li>
            <li>✓ Scales (add clients easily)</li>
            <li>✗ Slower (text format)</li>
            <li>✗ More bandwidth</li>
          </ul>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
        <h4 className="font-bold text-indigo-900 mb-2">🎯 Modern Choice</h4>
        <p className="text-indigo-900 text-sm">
          Today, most use REST + JSON (even simpler than SOAP). But the principle is the same: standardize the format so any language can participate.
        </p>
      </div>
    </div>
  </div>
);

// Proprietary Flow
const ProprietaryFlowSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🔄 Object Journey</h3>
      <p className="text-indigo-900">
        In proprietary mode, an object travels from client to server. The server modifies it. The server sends it back. The client uses the modified object.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">The Flow</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Step-by-step:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`1. Client creates an object:
   Invoice inv = new Invoice(123, 50.00);

2. Client serializes (converts to bytes):
   byte[] data = serialize(inv);

3. Client sends over socket:
   socket.write(data);

4. Server receives and deserializes:
   Invoice inv = deserialize(data);

5. Server modifies:
   inv.setTax(5.00);
   inv.setTotal(55.00);

6. Server serializes modified object:
   byte[] response = serialize(inv);

7. Server sends back:
   socket.write(response);

8. Client receives and uses:
   Invoice updatedInv = deserialize(response);
   System.out.println(updatedInv.getTotal()); // 55.00`}
          </pre>
        </div>

        <div className="bg-amber-100 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-2">🎯 Key Idea</h4>
          <p className="text-amber-900 text-sm">
            Serialization = convert object to bytes. Deserialization = convert bytes back to object. Network only carries bytes.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">💡 Diagram</h3>
      <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-teal-900">
{`CLIENT                          SERVER

  Invoice
    object          ===Send====&gt;  Deserialize
  ↓ Serialize                      ↓ Modify
  bytes                           Invoice object
                                    ↓ Serialize
  Invoice object   &lt;===Send===   bytes
    ↑ Deserialize
  bytes`}
      </pre>
    </div>
  </div>
);

// Text Message Class
const TextMessageClassSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">📝 Simple Example Class</h3>
      <p className="text-indigo-900">
        To send an object over a socket, the class must be Serializable. Here's a minimal example: TextMessage.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">TextMessage Class (Java)</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">The class definition:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`import java.io.Serializable;

public class TextMessage implements Serializable {
  private static final long serialVersionUID = 1L;

  private String senderName;
  private String messageText;

  public TextMessage(String name, String text) {
    this.senderName = name;
    this.messageText = text;
  }

  public String getSenderName() {
    return senderName;
  }

  public String getMessageText() {
    return messageText;
  }

  public void setSenderName(String name) {
    this.senderName = name;
  }

  public void setMessageText(String text) {
    this.messageText = text;
  }
}`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">✅ Why Serializable?</h4>
          <p className="text-emerald-900 text-sm">
            The keyword {`implements Serializable`} tells Java: "This object can be converted to bytes and back." Without it, you get an exception when trying to send the object over a socket.
          </p>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">🔑 serialVersionUID</h4>
          <p className="text-indigo-900 text-sm">
            This ID ensures the client and server agree on the class structure. If the server's version of TextMessage changes, deserialization fails safely rather than corrupting data.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Client Code
const ClientCodeSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">👨‍💻 Client-Side Socket Code</h3>
      <p className="text-indigo-900">
        The client creates a socket, sends an object through an output stream, reads the response. Here's the pattern in 7 steps.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Client Code Example</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Seven steps to send an object:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`// 1. Import socket and stream classes
import java.net.Socket;
import java.io.ObjectOutputStream;
import java.io.ObjectInputStream;

public class ChatClient {
  public static void main(String[] args) {
    try {
      // 2. Create socket (connect to server)
      Socket socket = new Socket("localhost", 5000);

      // 3. Create output stream to send object
      ObjectOutputStream out =
        new ObjectOutputStream(socket.getOutputStream());

      // 4. Create and send object
      TextMessage msg = new TextMessage("Alice", "Hello!");
      out.writeObject(msg);
      out.flush();

      // 5. Create input stream to receive response
      ObjectInputStream in =
        new ObjectInputStream(socket.getInputStream());

      // 6. Read response object
      TextMessage response = (TextMessage) in.readObject();

      // 7. Use the response
      System.out.println(response.getSenderName() + ": " +
                         response.getMessageText());

      socket.close();
    } catch (Exception e) {
      e.printStackTrace();
    }
  }
}`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🔑 Key Methods</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• <strong>new Socket(host, port):</strong> Connect to server</li>
            <li>• <strong>getOutputStream():</strong> Get a pipe to send data</li>
            <li>• <strong>ObjectOutputStream.writeObject():</strong> Serialize and send</li>
            <li>• <strong>ObjectInputStream.readObject():</strong> Receive and deserialize</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// Server Code
const ServerCodeSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🖥️ Server-Side Socket Code</h3>
      <p className="text-indigo-900">
        The server listens on a port, accepts a client connection, reads the object, modifies it, sends it back.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Server Code Example</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Server listening and handling:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`import java.net.ServerSocket;
import java.net.Socket;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;

public class ChatServer {
  public static void main(String[] args) {
    try {
      // 1. Create server socket on port 5000
      ServerSocket serverSocket = new ServerSocket(5000);

      System.out.println("Server listening...");

      // 2. Accept client connection
      Socket clientSocket = serverSocket.accept();
      System.out.println("Client connected!");

      // 3. Create input stream to receive object
      ObjectInputStream in =
        new ObjectInputStream(clientSocket.getInputStream());

      // 4. Read the object (cast to TextMessage)
      TextMessage receivedMsg = (TextMessage) in.readObject();

      // 5. Modify the object
      String modifiedText = "Server echoes: " +
                           receivedMsg.getMessageText();
      receivedMsg.setMessageText(modifiedText);

      // 6. Create output stream to send response
      ObjectOutputStream out =
        new ObjectOutputStream(clientSocket.getOutputStream());

      // 7. Send modified object back
      out.writeObject(receivedMsg);
      out.flush();

      clientSocket.close();
      serverSocket.close();
    } catch (Exception e) {
      e.printStackTrace();
    }
  }
}`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🔑 Server Pattern</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• <strong>ServerSocket:</strong> Listen on a port</li>
            <li>• <strong>accept():</strong> Block until client connects</li>
            <li>• <strong>getInputStream() / getOutputStream():</strong> Communicate with client</li>
            <li>• <strong>readObject() / writeObject():</strong> Send and receive objects</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// XML Approach
const XMLApproachSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📡 Same Idea, Different Format</h3>
      <p className="text-amber-900">
        Instead of binary serialization (Java-only), send XML (language-independent). A Java client, Python server, and JavaScript client can all talk to the same server.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">XML Flow</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Client sends TextMessage as XML:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`POST /service HTTP/1.1
Content-Type: text/xml

<TextMessage>
  <senderName>Alice</senderName>
  <messageText>Hello, server!</messageText>
</TextMessage>`}
          </pre>
        </div>

        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Server responds with modified XML:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`<TextMessage>
  <senderName>Alice</senderName>
  <messageText>Server echoes: Hello, server!</messageText>
</TextMessage>`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">✅ XML Advantages</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• Any language parses XML</li>
            <li>• No serialVersionUID needed</li>
            <li>• Works over HTTP (no special socket code)</li>
            <li>• Human-readable for debugging</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
          <h4 className="font-bold text-red-900 mb-2">❌ XML Disadvantages</h4>
          <ul className="text-red-900 text-sm space-y-1">
            <li>• More bandwidth (text vs binary)</li>
            <li>• Slower to parse</li>
            <li>• More verbose</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">🌍 Modern Standard</h3>
      <p className="text-teal-900">
        REST with JSON replaced XML for speed. But the principle remains: send data in a standardized format so any client and server can talk.
      </p>
    </div>
  </div>
);

// Interface vs Implementation
const InterfaceVsImplementationSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🔌 The Classic Pattern</h3>
      <p className="text-amber-900">
        Client and server interact through an interface (the contract). The client doesn't care HOW the server works — it cares WHAT interface it exposes.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Interface = Contract</h3>

      <div className="space-y-4">
        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Server interface (the contract):</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`public interface MessageService {
  // Contract: Client can call this method
  // Server promises to process TextMessage
  // and return a response
  TextMessage processMessage(TextMessage msg);
}`}
          </pre>
        </div>

        <div className="bg-slate-50 border-l-4 border-slate-600 p-4 rounded-lg">
          <p className="text-slate-900 font-bold mb-2">Server implementation (the secret):</p>
          <pre className="bg-white p-3 rounded border-l-4 border-teal-600 text-xs overflow-x-auto text-slate-900">
{`public class MessageServiceImpl implements MessageService {
  public TextMessage processMessage(TextMessage msg) {
    // Secret logic: database queries,
    // encryption, logging, etc.
    msg.setMessageText("Processed: " + msg.getMessageText());
    return msg;
  }

  // Server can have private methods
  private void logMessage(TextMessage msg) { ... }
  private void saveToDatabase(TextMessage msg) { ... }
}`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🎯 Why This Matters</h4>
          <p className="text-emerald-900 text-sm mb-2">
            The client calls {`processMessage()`}. It doesn't know or care about logMessage() or saveToDatabase(). Those are hidden (encapsulation).
          </p>
          <p className="text-emerald-900 text-sm">
            The server can change implementation details. As long as {`processMessage()`} still works, the client doesn't break.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
      <h3 className="font-bold text-teal-900 mb-2">💡 Key Takeaway</h3>
      <p className="text-teal-900">
        Client-server design is just another instance of the interface/implementation pattern. Clean interface = flexible, maintainable system.
      </p>
    </div>
  </div>
);

// Quiz 2
const Quiz2Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 1,
      text: 'What is the main advantage of proprietary (Java socket) communication?',
      options: [
        'It works with any programming language',
        'It is fast and simple for Java-to-Java communication',
        'It is more secure than XML',
        'It requires no serialization'
      ],
      correctAnswer: 1,
      explanation: 'Proprietary approaches are optimized for their language but sacrifice cross-language compatibility. Fast, but locked-in.'
    },
    {
      id: 2,
      text: 'What must a class implement to be serializable over a socket?',
      options: [
        'The Saveable interface',
        'The Transferable interface',
        'The Serializable interface',
        'The Remote interface'
      ],
      correctAnswer: 2,
      explanation: 'A class must {`implements Serializable`} to be converted to bytes and sent over a socket.'
    },
    {
      id: 3,
      text: 'In the socket client-server flow, what comes AFTER creating the socket?',
      options: [
        'Close the socket',
        'Create an ObjectOutputStream to send data',
        'Create a ServerSocket',
        'Read from the database'
      ],
      correctAnswer: 1,
      explanation: 'After connecting with a socket, you get output and input streams to send and receive objects.'
    },
    {
      id: 4,
      text: 'What is the main advantage of XML-based communication over proprietary?',
      options: [
        'XML is faster',
        'XML uses less bandwidth',
        'XML is language-independent; any language can parse it',
        'XML does not require serialization'
      ],
      correctAnswer: 2,
      explanation: 'XML\'s strength is universality. Any language can read XML, so any client can talk to any server.'
    },
    {
      id: 5,
      text: 'In the interface vs implementation pattern, what does the client know?',
      options: [
        'The client knows all private methods on the server',
        'The client only knows the interface (public contract)',
        'The client must know the server\'s database schema',
        'The client must compile the server code'
      ],
      correctAnswer: 1,
      explanation: 'The client only needs to know the interface: what methods it can call. The server\'s implementation details are hidden.'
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
      <h3 className="text-2xl font-bold text-slate-900">Chapter 14 Quiz: Client/Server Applications</h3>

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
            : 'bg-orange-600 hover:bg-orange-700'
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
              ? '🎉 Perfect Score! You mastered Chapter 14!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// Final Summary
const FinalSummarySection = ({ onBack }) => {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
  }, []);

  return (
    <div className="space-y-6">
      <Confetti show={showConfetti} />

      <div className="bg-gradient-to-r from-teal-600 to-orange-500 text-white p-8 rounded-xl">
        <h2 className="text-4xl font-bold mb-4 text-center">🏆 You've Completed the Course!</h2>
        <p className="text-lg text-center">
          Master of Objects on the Internet and Client/Server Applications
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Chapters 13 & 14 Recap</h3>

        <div className="space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-amber-900">OOP Revolutionized the Web</h4>
                <p className="text-amber-900 text-sm">Encapsulation, inheritance, polymorphism, and abstraction solved internet problems. Smalltalk→C++→Java→.NET embraced OOP because it works.</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900">Client-Server is a Two-Box System</h4>
                <p className="text-blue-900 text-sm">Client (browser) renders and sends requests. Server (backend) processes and responds. Validation happens on both sides.</p>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-green-900">Objects Travel Across Networks</h4>
                <p className="text-green-900 text-sm">Serialization converts objects to bytes. Send them over sockets or HTTP. Deserialization converts them back. The same object logic runs on client and server.</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-purple-900">Standardized Formats Enable Communication</h4>
                <p className="text-purple-900 text-sm">CORBA, SOAP, REST/JSON — all use the same idea: standardize the format so different languages can talk. XML and JSON are human-readable; binary is fast. Pick your trade-off.</p>
              </div>
            </div>
          </div>

          <div className="bg-orange-50 border-l-4 border-orange-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-orange-900">Interface vs Implementation</h4>
                <p className="text-orange-900 text-sm">Client knows only the interface (the contract). Server hides implementation. This separation enables flexibility, security, and evolution without breaking clients.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-teal-50 border-l-4 border-teal-600 p-6 rounded-lg">
        <h3 className="font-bold text-teal-900 mb-3">🎓 What You've Learned</h3>
        <ul className="text-teal-900 space-y-2 text-sm">
          <li>✓ Why OOP won the internet (Smalltalk→Java→modern languages)</li>
          <li>✓ Client-server model and validation strategy</li>
          <li>✓ Distributed computing and load balancing</li>
          <li>✓ CORBA, SOAP, REST as network communication standards</li>
          <li>✓ Java socket programming (client and server code)</li>
          <li>✓ Serialization and deserialization over networks</li>
          <li>✓ Why XML-based and REST APIs are language-independent</li>
          <li>✓ Interface/implementation pattern in client-server design</li>
        </ul>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-6">
        {onBack && (
          <button
            onClick={onBack}
            className="py-3 px-6 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-bold transition-colors"
          >
            ← Back to Home
          </button>
        )}
        <button
          onClick={() => setShowConfetti(!showConfetti)}
          className="py-3 px-6 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-bold transition-colors"
        >
          🎉 Celebrate Again!
        </button>
      </div>
    </div>
  );
};

// Main component
const OOPLearningCh1314 = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '🌐', component: WelcomeSection },
    { id: 1, title: 'Why Objects on Web', icon: '💻', component: WhyObjectsOnTheWebSection },
    { id: 2, title: 'Client-Server Model', icon: '🍽️', component: ClientServerModelSection },
    { id: 3, title: 'Client vs Server Validation', icon: '⚡', component: ClientVsServerValidationSection },
    { id: 4, title: 'JavaScript Validation', icon: '✏️', component: JavaScriptValidationDemoSection },
    { id: 5, title: 'Objects in Web Pages', icon: '🎯', component: ObjectsInWebPagesSection },
    { id: 6, title: 'Distributed Computing', icon: '🌍', component: DistributedComputingSection },
    { id: 7, title: 'CORBA', icon: '🌐', component: CORBASection },
    { id: 8, title: 'SOAP & Web Services', icon: '📮', component: SOAPandWebServicesSection },
    { id: 9, title: 'Quiz 1 (Chapter 13)', icon: '📝', component: Quiz1Section },
    { id: 10, title: 'Client-Server Approaches', icon: '🔌', component: ClientServerApproachesSection },
    { id: 11, title: 'Proprietary Flow', icon: '🔄', component: ProprietaryFlowSection },
    { id: 12, title: 'TextMessage Class', icon: '📝', component: TextMessageClassSection },
    { id: 13, title: 'Client Code', icon: '👨‍💻', component: ClientCodeSection },
    { id: 14, title: 'Server Code', icon: '🖥️', component: ServerCodeSection },
    { id: 15, title: 'XML Approach', icon: '📡', component: XMLApproachSection },
    { id: 16, title: 'Interface vs Implementation', icon: '🔌', component: InterfaceVsImplementationSection },
    { id: 17, title: 'Quiz 2 (Chapter 14)', icon: '📝', component: Quiz2Section },
    { id: 18, title: 'Final Summary', icon: '🏆', component: () => <FinalSummarySection onBack={onBack} /> },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900">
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
          className="h-full bg-gradient-to-r from-teal-400 to-orange-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex h-screen pt-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 overflow-y-auto p-4">
          <div className="mb-6">
            <h2 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Ch 13-14: Objects &amp; Internet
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
                    ? 'bg-teal-600 text-white'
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
              className="w-full mt-3 py-2 px-3 bg-teal-600 hover:bg-teal-500 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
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
                  className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-lg font-bold hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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

export default OOPLearningCh1314;
