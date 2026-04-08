import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Book, Zap, Code, Lightbulb, RotateCcw, Check, X, Star, FileText, Database, Save } from 'lucide-react';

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

// ============ CHAPTER 11: XML & PORTABLE DATA ============

// Welcome Section
const WelcomeSection = () => (
  <div className="space-y-6">
    <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white p-8 rounded-xl">
      <div className="flex items-center gap-4 mb-4">
        <FileText className="w-12 h-12" />
        <h1 className="text-4xl font-bold">Portable Data & Persistent Objects</h1>
      </div>
      <p className="text-lg text-purple-100">
        Learn how to share data across systems and keep your objects alive beyond their lifetime
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-lg border-2 border-amber-200">
        <h3 className="text-xl font-bold text-amber-900 mb-3 flex items-center gap-2">
          <Lightbulb className="w-6 h-6" />
          Chapter 11: XML
        </h3>
        <ul className="space-y-2 text-amber-900 text-sm">
          <li>• What is XML and why it matters</li>
          <li>• XML vs HTML: data vs display</li>
          <li>• DTD validation and well-formedness</li>
          <li>• CSS formatting for XML</li>
          <li>• Industry vocabularies (RecipeML, FpML)</li>
        </ul>
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-lg border-2 border-emerald-200">
        <h3 className="text-xl font-bold text-emerald-900 mb-3 flex items-center gap-2">
          <Database className="w-6 h-6" />
          Chapter 12: Persistence
        </h3>
        <ul className="space-y-2 text-emerald-900 text-sm">
          <li>• Object lifecycle and persistence</li>
          <li>• Storage methods (file, database, object DB)</li>
          <li>• Java serialization</li>
          <li>• XML serialization in C#</li>
          <li>• Interface vs implementation hiding</li>
        </ul>
      </div>
    </div>

    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
      <h3 className="font-bold text-purple-900 mb-2">ℹ️ The Big Picture</h3>
      <p className="text-purple-900">
        Chapter 11 teaches you how to make data portable between systems. Chapter 12 teaches you how to save objects and recreate them later. Together, they solve the problem: "How do I keep my data alive?"
      </p>
    </div>
  </div>
);

// Portable Data Intro
const PortableDataIntroSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📦 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Shipping labels:</strong> When you ship a package internationally, you write a label in a standardized format (address, weight, contents). The receiver doesn't need to know your native language — the label is universally understandable. XML is the shipping label for data.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Why Share Data?</h3>

      <div className="space-y-4">
        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🔄 System Integration</h4>
          <p className="text-emerald-900 text-sm">
            Your Java system needs to talk to a .NET system. Your C++ backend needs to send data to a JavaScript frontend. Without a common format, they can't communicate. XML solves this.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">📊 Data Exchange</h4>
          <p className="text-emerald-900 text-sm">
            Companies need to exchange orders, invoices, and catalogs. XML is the universal format for B2B (business-to-business) communication.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">💾 Data Persistence</h4>
          <p className="text-emerald-900 text-sm">
            You need to save an object to disk and load it later. XML gives you a language-independent way to serialize (save) and deserialize (load) objects.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🔍 Human Readability</h4>
          <p className="text-emerald-900 text-sm">
            Unlike binary formats, XML is text-based. You can open it in a text editor and understand what the data represents without special tools.
          </p>
        </div>
      </div>
    </div>
  </div>
);

// What is XML
const WhatIsXMLSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🏷️ XML Definition</h3>
      <p className="text-indigo-900 font-bold">XML = eXtensible Markup Language</p>
      <p className="text-indigo-900 mt-2">
        A set of rules for defining your own tags to describe data. Unlike HTML (which has predefined tags like {`<div>, <p>`}), XML lets YOU define what tags mean.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">XML Fundamentals</h3>

      <div className="space-y-4">
        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-2">📜 Descended from SGML</h4>
          <p className="text-amber-900 text-sm mb-2">
            SGML (Standard Generalized Markup Language) was the grandfather. HTML simplified it for display. XML simplified it further for data.
          </p>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-2">🏷️ Tag-Based Structure</h4>
          <p className="text-emerald-900 text-sm mb-2">Data is wrapped in tags:</p>
          <pre className="bg-white p-3 rounded border-l-4 border-emerald-600 text-xs overflow-x-auto">
{`<person>
  <name>Alice</name>
  <age>30</age>
</person>`}
          </pre>
        </div>

        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">📖 Self-Describing</h4>
          <p className="text-indigo-900 text-sm">
            The tag names tell you what the data represents. You don't need separate documentation — the XML itself documents the structure.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
      <h3 className="font-bold text-purple-900 mb-2">💡 Key Point</h3>
      <p className="text-purple-900">
        <strong>Extensible:</strong> You can create ANY tags you want. {`<book>, <author>, <isbn>`} — invent your own vocabulary to describe your domain.
      </p>
    </div>
  </div>
);

// XML vs HTML
const XMLvsHTMLSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">HTML vs XML</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-blue-50 border-2 border-blue-600 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-blue-900 mb-4 text-center">🖥️ HTML</h4>
          <p className="text-blue-900 text-sm font-bold mb-3">PURPOSE: Display</p>
          <p className="text-blue-900 text-sm mb-3">
            Focuses on HOW data looks to humans in a browser.
          </p>
          <p className="text-blue-900 text-sm font-mono text-xs bg-white p-2 rounded border border-blue-300 mb-3">
{`<h1>Alice</h1>
<p>30 years old</p>`}
          </p>
          <p className="text-blue-900 text-xs">Tags are predefined: {`<h1>, <p>, <div>`}</p>
        </div>

        <div className="bg-orange-50 border-2 border-orange-600 p-6 rounded-lg">
          <h4 className="text-xl font-bold text-orange-900 mb-4 text-center">📦 XML</h4>
          <p className="text-orange-900 text-sm font-bold mb-3">PURPOSE: Data</p>
          <p className="text-orange-900 text-sm mb-3">
            Focuses on WHAT the data is and how to structure it.
          </p>
          <p className="text-orange-900 text-sm font-mono text-xs bg-white p-2 rounded border border-orange-300 mb-3">
{`<person>
  <name>Alice</name>
  <age>30</age>
</person>`}
          </p>
          <p className="text-orange-900 text-xs">Tags are custom-defined by you</p>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 The Difference</h3>
        <p className="text-indigo-900 text-sm mb-2">
          <strong>HTML:</strong> "I am 30 pixels tall, blue color, center-aligned" (HOW to render)
        </p>
        <p className="text-indigo-900 text-sm">
          <strong>XML:</strong> "My name is Alice, I am 30 years old" (WHAT the data means)
        </p>
      </div>
    </div>
  </div>
);

// DTD Validation
const DTDValidationSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">✅ Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Form validation:</strong> When you fill out a passport application, there are rules: name required, birthdate required, passport number must be exactly 9 characters. A DTD is like those rules for XML — it defines what's required and what's optional.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">DTD: Document Type Definition</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
          <h4 className="font-bold text-indigo-900 mb-2">🏭 Vacuum Supplier Example</h4>
          <p className="text-indigo-900 text-sm mb-3">
            A company sells vacuum cleaners through distributors. Each supplier must provide data in a standard format.
          </p>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-2">supplier.dtd (Rules):</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<!ELEMENT supplier (name, address, product+)>
<!ELEMENT name (#PCDATA)>
<!ELEMENT address (#PCDATA)>
<!ELEMENT product (type, price, count)>
<!ELEMENT type (#PCDATA)>
<!ELEMENT price (#PCDATA)>
<!ELEMENT count (#PCDATA)>`}
          </pre>
        </div>

        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-2">alpha.xml (Valid Data):</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<supplier>
  <name>Alpha Vacuum</name>
  <address>123 Main St</address>
  <product>
    <type>Upright</type>
    <price>299.99</price>
    <count>50</count>
  </product>
  <product>
    <type>Shop-Vac</type>
    <price>149.99</price>
    <count>30</count>
  </product>
</supplier>`}
          </pre>
        </div>
      </div>

      <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
        <h4 className="font-bold text-emerald-900 mb-2">✓ Valid</h4>
        <p className="text-emerald-900 text-sm">
          Alpha.xml matches supplier.dtd: has name, address, and one or more products with required fields.
        </p>
      </div>
    </div>
  </div>
);

// Invalid Document Demo
const InvalidDocumentDemoSection = () => {
  const [isValid, setIsValid] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">gamma.xml: Valid or Invalid?</h3>

        <div className="mb-6">
          <button
            onClick={() => setIsValid(!isValid)}
            className={`w-full py-3 px-4 rounded-lg font-bold text-white transition-all ${
              isValid
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            {isValid ? '✓ Toggle to Invalid' : '✗ Toggle to Valid'}
          </button>
        </div>

        <div className={`p-4 rounded-lg border-l-4 ${isValid ? 'bg-emerald-50 border-emerald-600' : 'bg-red-50 border-red-600'}`}>
          <p className="text-sm font-bold mb-3">
            {isValid ? '✓ VALID - Matches supplier.dtd' : '✗ INVALID - Missing required element'}
          </p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<supplier>
  ${isValid ? '<name>Gamma Vacuum</name>' : '<!-- MISSING NAME! -->'}
  <address>456 Oak Ave</address>
  <product>
    <type>Handheld</type>
    <price>79.99</price>
    <count>100</count>
  </product>
</supplier>`}
          </pre>
        </div>

        {!isValid && (
          <div className="mt-6 bg-red-100 border-l-4 border-red-600 p-4 rounded-lg">
            <p className="text-red-900 font-bold mb-2">❌ Validation Error:</p>
            <p className="text-red-900 text-sm">
              <span className="font-mono">{"<supplier>"}</span> requires a <span className="font-mono">{"<name>"}</span> element, but it's missing! The DTD validator catches this.
            </p>
          </div>
        )}

        {isValid && (
          <div className="mt-6 bg-emerald-100 border-l-4 border-emerald-600 p-4 rounded-lg">
            <p className="text-emerald-900 font-bold mb-2">✓ Validation Passed:</p>
            <p className="text-emerald-900 text-sm">
              All required elements present: name, address, and one or more products. This XML can be safely processed.
            </p>
          </div>
        )}
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
        <h3 className="font-bold text-purple-900 mb-2">💡 DTD Purpose</h3>
        <p className="text-purple-900">
          DTDs ensure data quality before processing. A validator catches errors early: missing fields, wrong structure, invalid nesting. Without DTDs, you'd discover errors deep in code.
        </p>
      </div>
    </div>
  );
};

// CSS Formatting
const CSSFormattingSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🎨 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Wedding invitations:</strong> The invitation contains data (date, time, location). CSS is like choosing the font, color, and layout to make it pretty. The data is separate from the presentation.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">XML + CSS = Styled Display</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-2">supplier.css:</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`supplier {
  display: block;
  font-family: Georgia;
  margin: 20px;
}
name {
  display: block;
  font-weight: bold;
  color: darkblue;
  font-size: 18px;
}
product {
  display: block;
  border: 1px solid gray;
  padding: 10px;
  margin-bottom: 10px;
}`}
          </pre>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-600">
          <p className="text-sm font-bold text-blue-900 mb-2">Result in Browser:</p>
          <div className="bg-white p-4 rounded font-serif text-sm" style={{ fontFamily: 'Georgia' }}>
            <div style={{ fontWeight: 'bold', color: 'darkblue', fontSize: '18px' }}>Alpha Vacuum</div>
            <div style={{ border: '1px solid gray', padding: '10px', marginBottom: '10px', marginTop: '10px' }}>
              <div><strong>Type:</strong> Upright</div>
              <div><strong>Price:</strong> $299.99</div>
              <div><strong>Count:</strong> 50</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
        <h3 className="font-bold text-indigo-900 mb-2">🔑 Separation of Concerns</h3>
        <p className="text-indigo-900 text-sm">
          XML stores the DATA. CSS handles the PRESENTATION. A single XML file can be displayed in many ways with different CSS files.
        </p>
      </div>
    </div>
  </div>
);

// Industry Vocabularies
const IndustryVocabulariesSection = () => (
  <div className="space-y-6">
    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-indigo-900 mb-2">🌍 Standard XML Vocabularies</h3>
      <p className="text-indigo-900">
        Industries create standardized XML vocabularies so all companies in that industry can exchange data using the same tags.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <div className="space-y-6">
        <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
          <h4 className="font-bold text-amber-900 mb-3">🍳 RecipeML (Cooking)</h4>
          <p className="text-amber-900 text-sm mb-3">
            A standard for recipes. Chefs can exchange recipes in a universally understood format.
          </p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<recipe>
  <title>Pasta Carbonara</title>
  <ingredient amount="1 lb" unit="grams">
    spaghetti
  </ingredient>
  <ingredient amount="4">eggs</ingredient>
  <instruction>Cook pasta...</instruction>
</recipe>`}
          </pre>
        </div>

        <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
          <h4 className="font-bold text-emerald-900 mb-3">💰 FpML (Finance)</h4>
          <p className="text-emerald-900 text-sm mb-3">
            Financial Products Markup Language. Banks exchange complex financial contracts using FpML.
          </p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<trade>
  <tradeHeader>
    <tradeDate>2024-01-15</tradeDate>
  </tradeHeader>
  <swap>
    <initialPayment>
      <paymentAmount currency="USD">
        1000000
      </paymentAmount>
    </initialPayment>
  </swap>
</trade>`}
          </pre>
        </div>

        <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
          <h4 className="font-bold text-purple-900 mb-3">📰 Other Examples</h4>
          <ul className="text-purple-900 text-sm space-y-1">
            <li>• <strong>XHTML:</strong> HTML as XML (stricter rules)</li>
            <li>• <strong>SVG:</strong> Scalable Vector Graphics (drawings)</li>
            <li>• <strong>MusicXML:</strong> Musical notation</li>
            <li>• <strong>OpenDocument:</strong> Office documents (ODT, ODS)</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// Quiz 1: XML
const Quiz1Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'What is the main purpose of XML?',
      options: [
        'To display data in web browsers',
        'To describe and structure data in a human-readable way',
        'To replace all other data formats',
        'To encrypt sensitive information'
      ],
      correctAnswer: 1,
      explanation: 'XML is designed to describe what data MEANS, not how it looks. It\'s self-documenting and language-independent.'
    },
    {
      id: 1,
      text: 'What is the primary difference between HTML and XML?',
      options: [
        'HTML is older; XML is newer',
        'HTML focuses on display; XML focuses on data structure',
        'XML can only be used online; HTML is offline',
        'There is no difference'
      ],
      correctAnswer: 1,
      explanation: 'HTML has predefined tags ({`<p>, <div>`}) for display. XML lets you define your own tags to describe data.'
    },
    {
      id: 2,
      text: 'What does a DTD (Document Type Definition) do?',
      options: [
        'Translates XML to HTML',
        'Encrypts XML documents',
        'Defines the rules for what elements are allowed in an XML document',
        'Compresses XML files to save space'
      ],
      correctAnswer: 2,
      explanation: 'A DTD specifies the structure: required elements, optional elements, nesting rules. It\'s used to validate XML documents.'
    },
    {
      id: 3,
      text: 'Which of the following is a valid reason to use industry-specific XML vocabularies like FpML or RecipeML?',
      options: [
        'They make XML files smaller',
        'They allow different industries to exchange data in a standardized format',
        'They replace the need for databases',
        'They automatically display data in web browsers'
      ],
      correctAnswer: 1,
      explanation: 'Standard vocabularies ensure all companies in an industry use the same tag names and structure, enabling seamless data exchange.'
    },
    {
      id: 4,
      text: 'What is the relationship between XML and CSS in web applications?',
      options: [
        'CSS is a type of XML',
        'XML data can be styled with CSS for display in browsers',
        'CSS replaces XML',
        'They serve no purpose together'
      ],
      correctAnswer: 1,
      explanation: 'XML holds the data; CSS defines how to style and display that data. This separation allows one XML file to have many presentations.'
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
      <h3 className="text-2xl font-bold text-slate-900">Chapter 11 Quiz: XML & Portable Data</h3>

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
            : 'bg-purple-600 hover:bg-purple-700'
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
              ? '🎉 Perfect Score! You mastered Chapter 11!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// ============ CHAPTER 12: PERSISTENCE ============

// Persistent Objects Basics
const PersistentObjectsBasicsSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">🧊 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Freeze-drying:</strong> When an astronaut eats freeze-dried ice cream, they're eating food that's been stripped of water and stored. To eat it again, you add water. Serialization is like freeze-drying an object: you strip it of its "live" state and store it to disk. Deserialization is like adding water back.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Object Lifecycle</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-emerald-100 border-2 border-emerald-600 p-4 rounded-lg">
          <div className="font-bold text-emerald-900 mb-2">1️⃣ Creation</div>
          <p className="text-emerald-900 text-sm font-mono">{`Person p = new Person("Alice", 30);`}</p>
          <p className="text-emerald-900 text-sm mt-2">Object lives in RAM (random access memory) — fast, but volatile. When the program ends, it's gone.</p>
        </div>

        <div className="text-center text-slate-600 font-bold">⬇️ PROBLEM: When program exits, data is lost!</div>

        <div className="bg-amber-100 border-2 border-amber-600 p-4 rounded-lg">
          <div className="font-bold text-amber-900 mb-2">2️⃣ Serialization (Saving)</div>
          <p className="text-amber-900 text-sm">Convert the object's state (data) into a form that can be written to disk (file, database, network).</p>
          <p className="text-amber-900 text-sm mt-2">Method: Implement Serializable interface, use ObjectOutputStream</p>
        </div>

        <div className="text-center text-slate-600 font-bold">⬇️</div>

        <div className="bg-indigo-100 border-2 border-indigo-600 p-4 rounded-lg">
          <div className="font-bold text-indigo-900 mb-2">3️⃣ Storage</div>
          <p className="text-indigo-900 text-sm">Data is written to persistent storage (file, database). It survives program termination.</p>
        </div>

        <div className="text-center text-slate-600 font-bold">⬇️ Later...</div>

        <div className="bg-blue-100 border-2 border-blue-600 p-4 rounded-lg">
          <div className="font-bold text-blue-900 mb-2">4️⃣ Deserialization (Loading)</div>
          <p className="text-blue-900 text-sm">Read the data from storage and recreate the object in memory.</p>
          <p className="text-blue-900 text-sm mt-2">Method: Use ObjectInputStream, cast result back to Person</p>
        </div>

        <div className="bg-emerald-100 border-2 border-emerald-600 p-4 rounded-lg">
          <div className="font-bold text-emerald-900 mb-2">5️⃣ Object Restored!</div>
          <p className="text-emerald-900 text-sm">The object is alive again in RAM, with the same state as when it was saved.</p>
        </div>
      </div>
    </div>

    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
      <h3 className="font-bold text-purple-900 mb-2">💡 Why Persistence Matters</h3>
      <ul className="text-purple-900 text-sm space-y-1">
        <li>✓ Survive program termination</li>
        <li>✓ Share data across multiple program runs</li>
        <li>✓ Transfer objects between systems</li>
        <li>✓ Enable undo/redo functionality</li>
      </ul>
    </div>
  </div>
);

// Storage Methods
const StorageMethodsSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Three Ways to Persist Objects</h3>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border-2 border-blue-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-blue-900 mb-3">📄 Flat File</h4>
          <ul className="text-blue-900 text-sm space-y-2 mb-4">
            <li>✓ Simple (just write data)</li>
            <li>✓ Portable</li>
            <li>✗ Slow for large datasets</li>
            <li>✗ Hard to query</li>
          </ul>
          <p className="text-blue-900 text-xs bg-white p-2 rounded font-mono border border-blue-300">
            Save as text/XML/binary file
          </p>
        </div>

        <div className="bg-amber-50 border-2 border-amber-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-amber-900 mb-3">🗄️ Relational Database</h4>
          <ul className="text-amber-900 text-sm space-y-2 mb-4">
            <li>✓ Fast queries (SQL)</li>
            <li>✓ Scalable</li>
            <li>✓ Concurrent access</li>
            <li>✗ More complex setup</li>
          </ul>
          <p className="text-amber-900 text-xs bg-white p-2 rounded font-mono border border-amber-300">
            Store in tables (rows, columns)
          </p>
        </div>

        <div className="bg-emerald-50 border-2 border-emerald-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-emerald-900 mb-3">🔷 Object Database</h4>
          <ul className="text-emerald-900 text-sm space-y-2 mb-4">
            <li>✓ Stores objects directly</li>
            <li>✓ No mapping needed</li>
            <li>✗ Less common</li>
            <li>✗ Vendor lock-in</li>
          </ul>
          <p className="text-emerald-900 text-xs bg-white p-2 rounded font-mono border border-emerald-300">
            Native object persistence
          </p>
        </div>
      </div>
    </div>

    <div className="bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-lg">
      <h3 className="font-bold text-indigo-900 mb-3">💡 Choosing a Storage Method</h3>
      <ul className="text-indigo-900 text-sm space-y-2">
        <li><strong>Small data, simple structure:</strong> Flat file (XML, JSON)</li>
        <li><strong>Complex queries, many users:</strong> Relational database (MySQL, PostgreSQL)</li>
        <li><strong>Pure object storage:</strong> Object database (rare in practice)</li>
      </ul>
    </div>
  </div>
);

// Java Serialization
const JavaSerializationSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Java Serialization: Saving Objects</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-2">Step 1: Make Class Serializable</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`public class Person implements Serializable {
  private String name;
  private int age;

  public Person(String n, int a) {
    name = n;
    age = a;
  }
}`}
          </pre>
        </div>

        <div className="bg-amber-100 p-4 rounded-lg border-l-4 border-amber-600">
          <p className="text-sm font-bold text-amber-900 mb-2">Step 2: Save to File</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`public class SavePerson {
  public static void main(String[] args)
      throws Exception {
    Person alice = new Person("Alice", 30);

    // Create file output stream
    FileOutputStream fos = new FileOutputStream(
      "person.ser");

    // Serialize object to file
    ObjectOutputStream oos =
      new ObjectOutputStream(fos);
    oos.writeObject(alice);
    oos.close();

    System.out.println("Saved!");
  }
}`}
          </pre>
        </div>

        <div className="bg-emerald-100 p-4 rounded-lg border-l-4 border-emerald-600">
          <h4 className="font-bold text-emerald-900 mb-2">✓ What Happens</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>1. Object's data (name="Alice", age=30) is read</li>
            <li>2. Data is converted to a byte stream</li>
            <li>3. Byte stream is written to person.ser file</li>
            <li>4. File survives program termination!</li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

// Restoring Objects
const RestoringObjectsSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Java Deserialization: Loading Objects</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-blue-100 p-4 rounded-lg border-l-4 border-blue-600">
          <p className="text-sm font-bold text-blue-900 mb-2">Load from File</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`public class RestorePerson {
  public static void main(String[] args)
      throws Exception {
    // Create file input stream
    FileInputStream fis = new FileInputStream(
      "person.ser");

    // Deserialize object from file
    ObjectInputStream ois =
      new ObjectInputStream(fis);
    Person alice = (Person) ois.readObject();
    ois.close();

    System.out.println("Name: " + alice.getName());
    System.out.println("Age: " + alice.getAge());
  }
}`}
          </pre>
        </div>

        <div className="bg-emerald-100 p-4 rounded-lg border-l-4 border-emerald-600">
          <h4 className="font-bold text-emerald-900 mb-2">✓ What Happens</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>1. Bytes are read from person.ser file</li>
            <li>2. ObjectInputStream reconstructs the object</li>
            <li>3. Cast result back to Person type</li>
            <li>4. Object is now in memory, alive and usable!</li>
          </ul>
        </div>

        <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
          <h4 className="font-bold text-red-900 mb-2">⚠️ Important: Class Must Exist</h4>
          <p className="text-red-900 text-sm">
            Deserialization creates an instance by calling the class constructor. If the Person class doesn't exist in the new JVM, deserialization fails!
          </p>
        </div>
      </div>
    </div>
  </div>
);

// Interface vs Implementation
const InterfaceVsImplementationSection = () => (
  <div className="space-y-6">
    <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
      <h3 className="text-2xl font-bold text-amber-900 mb-2">📦 Real-World Analogy</h3>
      <p className="text-amber-900">
        <strong>Airline luggage:</strong> The baggage handler doesn't care what's INSIDE your suitcase. They don't need to know. They just take it, tag it, and load it. Serialization is the same — it saves the object's DATA without knowing HOW the class is implemented.
      </p>
    </div>

    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Hiding Complexity with Serialization</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-3">Imagine a complex Person class:</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`public class Person implements Serializable {
  private String name;
  private int age;
  private List<String> hobbies;
  private Address address;
  private LocalDateTime created;
  private transient Connection db;  // NOT serialized

  // Lots of helper methods...
  // Database queries...
  // Complex logic...
}`}
          </pre>
        </div>

        <div className="bg-emerald-100 p-4 rounded-lg border-l-4 border-emerald-600">
          <h4 className="font-bold text-emerald-900 mb-2">✓ Serialization Hides This Complexity</h4>
          <p className="text-emerald-900 text-sm mb-2">
            When you serialize a Person, you don't think about HOW it's serialized. The Serializable interface says: "I promise my data can be saved. Figure out the details."
          </p>
          <p className="text-emerald-900 text-sm font-mono bg-white p-2 rounded border border-emerald-300">
            oos.writeObject(alice);  // Magic happens!
          </p>
        </div>

        <div className="bg-indigo-100 p-4 rounded-lg border-l-4 border-indigo-600">
          <h4 className="font-bold text-indigo-900 mb-2">🔑 Key Insight</h4>
          <p className="text-indigo-900 text-sm">
            You write serialization code once. The Java serialization framework handles the rest. Implementation details (getters, setters, helper methods) are invisible to serialization.
          </p>
        </div>
      </div>
    </div>

    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
      <h3 className="font-bold text-purple-900 mb-2">💡 The Pattern</h3>
      <p className="text-purple-900">
        <strong>Interface:</strong> "I am Serializable" (contract)
      </p>
      <p className="text-purple-900 mt-2">
        <strong>Implementation:</strong> The Java framework handles converting your object's state to bytes (you don't write this code)
      </p>
    </div>
  </div>
);

// What About Methods
const WhatAboutMethodsSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">What Gets Serialized?</h3>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-emerald-100 border-2 border-emerald-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-emerald-900 mb-3">✓ Serialized</h4>
          <ul className="text-emerald-900 text-sm space-y-2">
            <li>📦 Object's DATA (attributes)</li>
            <li>• name, age, email</li>
            <li>• All instance variables</li>
            <li>• Values are frozen in time</li>
          </ul>
        </div>

        <div className="bg-red-100 border-2 border-red-600 p-6 rounded-lg">
          <h4 className="text-lg font-bold text-red-900 mb-3">✗ NOT Serialized</h4>
          <ul className="text-red-900 text-sm space-y-2">
            <li>⚙️ Object's METHODS</li>
            <li>• The code (getName(), setAge())</li>
            <li>• Logic lives in the .class file</li>
            <li>• Must exist on both sides!</li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600 mb-6">
        <p className="text-sm font-bold text-slate-900 mb-3">Example:</p>
        <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`public class Person implements Serializable {
  // These ARE serialized:
  private String name = "Alice";
  private int age = 30;

  // These are NOT serialized:
  public String getName() {        // Code, not data
    return name;
  }
  public void setAge(int a) {       // Code, not data
    age = a;
  }
}`}
        </pre>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
        <h4 className="font-bold text-amber-900 mb-2">⚠️ Critical Rule</h4>
        <p className="text-amber-900 text-sm">
          When you deserialize, the class MUST exist on the receiving system. The bytes contain only data. Methods must be loaded from the .class file.
        </p>
        <p className="text-amber-900 text-sm mt-2">
          If you remove a method or change class structure between serialization and deserialization, the object can't be properly reconstructed!
        </p>
      </div>
    </div>
  </div>
);

// XML Serialization
const XMLSerializationSection = () => (
  <div className="space-y-6">
    <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
      <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">C# XML Serialization: Language-Independent</h3>

      <div className="space-y-4 mb-6">
        <div className="bg-slate-100 p-4 rounded-lg border-l-4 border-slate-600">
          <p className="text-sm font-bold text-slate-900 mb-2">C# Class with XML Attributes:</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`[XmlRoot("person")]
public class Person {
  [XmlAttribute("name")]
  public string Name { get; set; }

  [XmlAttribute("age")]
  public int Age { get; set; }

  [XmlElement("email")]
  public string Email { get; set; }
}`}
          </pre>
        </div>

        <div className="bg-amber-100 p-4 rounded-lg border-l-4 border-amber-600">
          <p className="text-sm font-bold text-amber-900 mb-2">Serialize to XML:</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`var person = new Person {
  Name = "Alice",
  Age = 30,
  Email = "alice@example.com"
};

XmlSerializer xs = new XmlSerializer(
  typeof(Person));
xs.Serialize(File.Create("person.xml"), person);`}
          </pre>
        </div>

        <div className="bg-blue-100 p-4 rounded-lg border-l-4 border-blue-600">
          <p className="text-sm font-bold text-blue-900 mb-2">Generated XML:</p>
          <pre className="bg-white p-3 rounded border border-slate-300 text-xs overflow-x-auto font-mono text-slate-700">
{`<?xml version="1.0"?>
<person name="Alice" age="30">
  <email>alice@example.com</email>
</person>`}
          </pre>
        </div>

        <div className="bg-emerald-100 p-4 rounded-lg border-l-4 border-emerald-600">
          <h4 className="font-bold text-emerald-900 mb-2">✓ Advantages of XML Serialization</h4>
          <ul className="text-emerald-900 text-sm space-y-1">
            <li>• Human-readable format</li>
            <li>• Can be read by ANY language (Java, Python, C++, etc.)</li>
            <li>• Can be edited in a text editor</li>
            <li>• Language-independent data exchange</li>
          </ul>
        </div>
      </div>
    </div>

    <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
      <h3 className="font-bold text-purple-900 mb-2">💡 XML vs Binary Serialization</h3>
      <p className="text-purple-900 text-sm mb-2">
        <strong>Java Binary (Serializable):</strong> Fast, compact, but only Java can read it.
      </p>
      <p className="text-purple-900 text-sm">
        <strong>XML Serialization:</strong> Slower, larger files, but ANY language can read/write it. Better for system integration!
      </p>
    </div>
  </div>
);

// Quiz 2: Persistence
const Quiz2Section = () => {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  const questions = [
    {
      id: 0,
      text: 'What is the primary purpose of object serialization?',
      options: [
        'To compress files',
        'To convert an object\'s state into a form that can be saved to disk or transmitted',
        'To encrypt sensitive data',
        'To improve program performance'
      ],
      correctAnswer: 1,
      explanation: 'Serialization converts an object\'s data into bytes that can be written to a file or network. Deserialization reconstructs the object.'
    },
    {
      id: 1,
      text: 'In Java, what must a class implement to be serializable?',
      options: [
        'The Comparable interface',
        'The Serializable interface',
        'The Cloneable interface',
        'No interface is required'
      ],
      correctAnswer: 1,
      explanation: 'Classes must implement the Serializable interface (even though it\'s empty). It\'s a marker interface that signals the class is ready for serialization.'
    },
    {
      id: 2,
      text: 'What is NOT serialized when you serialize a Java object?',
      options: [
        'Object\'s attributes (fields)',
        'Object\'s methods',
        'Values stored in instance variables',
        'References to other objects'
      ],
      correctAnswer: 1,
      explanation: 'Only DATA (attributes) is serialized. Methods are code, not data. Methods must exist in the .class file on the receiving system.'
    },
    {
      id: 3,
      text: 'What is the main advantage of XML serialization over binary serialization?',
      options: [
        'XML serialization is faster',
        'XML serialization produces smaller files',
        'XML files can be read and written by any programming language',
        'XML serialization requires no setup'
      ],
      correctAnswer: 2,
      explanation: 'XML is language-independent. Java, C#, Python, JavaScript — all can read the same XML file. Binary serialization is format-specific.'
    },
    {
      id: 4,
      text: 'When deserializing an object, what must be true?',
      options: [
        'The class definition must exist on the receiving system',
        'The object must have been created with no-argument constructor',
        'The file must be less than 1 MB',
        'The program must run in the same JVM'
      ],
      correctAnswer: 0,
      explanation: 'The class must exist to deserialization to work. The serialized bytes contain only data; the code comes from the .class file.'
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
      <h3 className="text-2xl font-bold text-slate-900">Chapter 12 Quiz: Persistent Objects</h3>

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
            : 'bg-green-600 hover:bg-green-700'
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
              ? '🎉 Perfect Score! You mastered Chapter 12!'
              : `Good effort! You scored ${score}/${questions.length}. Review the concepts and try again.`}
          </p>
        </div>
      )}
    </div>
  );
};

// Final Summary
const FinalSummarySection = () => {
  const [showConfetti, setShowConfetti] = useState(false);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-green-600 text-white p-8 rounded-xl">
        <h2 className="text-4xl font-bold mb-4 text-center">🏆 You've Completed the Course!</h2>
        <p className="text-lg text-center">
          Master of Portable Data and Persistent Objects
        </p>
      </div>

      <div className="bg-white p-8 rounded-lg border-2 border-slate-300">
        <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Chapters 11 & 12 Recap</h3>

        <div className="space-y-4">
          <div className="bg-amber-50 border-l-4 border-amber-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-amber-900">XML: The Universal Data Format</h4>
                <p className="text-amber-900 text-sm">XML is self-describing, extensible, and language-independent. It solves the problem of sharing data between different systems.</p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 border-l-4 border-purple-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-purple-900">DTD Validates Structure</h4>
                <p className="text-purple-900 text-sm">DTDs enforce rules for XML documents. They ensure data quality before processing, catching errors early.</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-emerald-900">Serialization: Freeze-Drying Objects</h4>
                <p className="text-emerald-900 text-sm">Save object state to disk, then recreate the object later. Serialization saves DATA, not methods.</p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-blue-900">Storage Methods: Choose Wisely</h4>
                <p className="text-blue-900 text-sm">Flat files, relational databases, and object databases each have tradeoffs. Choose based on your needs.</p>
              </div>
            </div>
          </div>

          <div className="bg-indigo-50 border-l-4 border-indigo-600 p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <Check className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-indigo-900">Interfaces Hide Complexity</h4>
                <p className="text-indigo-900 text-sm">Implementing Serializable is a contract. The framework handles the details. You just promise your class is serializable.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-purple-50 border-l-4 border-purple-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-purple-900 mb-4">🎯 What You Can Now Do</h3>
        <ul className="space-y-2 text-purple-900 text-sm">
          <li>✓ Understand XML and why it's the universal data format</li>
          <li>✓ Validate XML documents with DTDs</li>
          <li>✓ Serialize and deserialize objects in Java</li>
          <li>✓ Choose the right storage method for your application</li>
          <li>✓ Exchange data between different programming languages</li>
          <li>✓ Save application state and restore it later</li>
          <li>✓ Understand the difference between data and behavior</li>
        </ul>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-600 p-6 rounded-lg">
        <h3 className="text-2xl font-bold text-amber-900 mb-3">📚 You've Learned</h3>
        <p className="text-amber-900 text-sm mb-3">
          <strong>Chapters 1-10:</strong> How to think in objects, design classes, and communicate with UML.
        </p>
        <p className="text-amber-900 text-sm mb-3">
          <strong>Chapters 11-12:</strong> How to share data between systems and keep objects alive beyond their lifetime.
        </p>
        <p className="text-amber-900 text-sm font-bold">
          You now understand the complete lifecycle of an object-oriented application!
        </p>
      </div>

      <button
        onClick={() => setShowConfetti(true)}
        className="w-full py-4 px-6 bg-gradient-to-r from-emerald-600 to-green-600 text-white rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-green-700 transition-all"
      >
        🎉 Celebrate Your Success!
      </button>

      <Confetti show={showConfetti} />
    </div>
  );
};

// Main Component
const OOPLearningCh1112 = ({ onBack }) => {
  const sections = [
    { id: 0, title: 'Welcome', icon: '📚', component: WelcomeSection },
    { id: 1, title: 'Portable Data', icon: '📦', component: PortableDataIntroSection },
    { id: 2, title: 'What is XML?', icon: '🏷️', component: WhatIsXMLSection },
    { id: 3, title: 'XML vs HTML', icon: '🖥️', component: XMLvsHTMLSection },
    { id: 4, title: 'DTD Validation', icon: '✅', component: DTDValidationSection },
    { id: 5, title: 'Invalid Document', icon: '❌', component: InvalidDocumentDemoSection },
    { id: 6, title: 'CSS Formatting', icon: '🎨', component: CSSFormattingSection },
    { id: 7, title: 'Industry Vocabularies', icon: '🌍', component: IndustryVocabulariesSection },
    { id: 8, title: 'Quiz 1 (Chapter 11)', icon: '📝', component: Quiz1Section },
    { id: 9, title: 'Persistent Objects', icon: '🧊', component: PersistentObjectsBasicsSection },
    { id: 10, title: 'Storage Methods', icon: '🗄️', component: StorageMethodsSection },
    { id: 11, title: 'Java Serialization', icon: '💾', component: JavaSerializationSection },
    { id: 12, title: 'Restoring Objects', icon: '↩️', component: RestoringObjectsSection },
    { id: 13, title: 'Interface vs Implementation', icon: '🔍', component: InterfaceVsImplementationSection },
    { id: 14, title: 'What About Methods?', icon: '⚙️', component: WhatAboutMethodsSection },
    { id: 15, title: 'XML Serialization', icon: '📄', component: XMLSerializationSection },
    { id: 16, title: 'Quiz 2 (Chapter 12)', icon: '📝', component: Quiz2Section },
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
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
          className="h-full bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex h-screen pt-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-slate-800 border-r border-slate-700 overflow-y-auto p-4">
          <div className="mb-6">
            <h2 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
              <Book className="w-5 h-5" />
              Ch 11-12: Data & Persistence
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
                    ? 'bg-purple-600 text-white'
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
              className="w-full mt-3 py-2 px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-lg font-medium text-sm transition-colors flex items-center justify-center gap-2"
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
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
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

export default OOPLearningCh1112;
