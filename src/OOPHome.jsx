import React, { useState } from 'react';
import { Book, ChevronRight, Star, Zap, Code, Lightbulb } from 'lucide-react';
import OOPLearning from './OOPLearning';
import OOPLearningPage from './OOPLearningCh34';
import OOPLearningCh56 from './OOPLearningCh56';
import OOPLearningCh78 from './OOPLearningCh78';
import OOPLearningCh910 from './OOPLearningCh910';
import OOPLearningCh1112 from './OOPLearningCh1112';
import OOPLearningCh1314 from './OOPLearningCh1314';
import OOPLearningCh15 from './OOPLearningCh15';

const OOPHome = () => {
  const [activePage, setActivePage] = useState('home');

  const goHome = () => setActivePage('home');

  if (activePage === 'ch1-2') return <OOPLearning onBack={goHome} />;
  if (activePage === 'ch3-4') return <OOPLearningPage onBack={goHome} />;
  if (activePage === 'ch5-6') return <OOPLearningCh56 onBack={goHome} />;
  if (activePage === 'ch7-8') return <OOPLearningCh78 onBack={goHome} />;
  if (activePage === 'ch9-10') return <OOPLearningCh910 onBack={goHome} />;
  if (activePage === 'ch11-12') return <OOPLearningCh1112 onBack={goHome} />;
  if (activePage === 'ch13-14') return <OOPLearningCh1314 onBack={goHome} />;
  if (activePage === 'ch15') return <OOPLearningCh15 onBack={goHome} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#1e1b4b] text-white">
      {/* Floating background shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-10"
            style={{
              width: 100 + i * 60 + 'px',
              height: 100 + i * 60 + 'px',
              background: i % 2 === 0
                ? 'radial-gradient(circle, #f59e0b, transparent)'
                : 'radial-gradient(circle, #10b981, transparent)',
              left: (i * 17 + 5) % 90 + '%',
              top: (i * 23 + 10) % 80 + '%',
              animation: `float${i % 3} ${8 + i * 2}s ease-in-out infinite`,
            }}
          />
        ))}
        <style>{`
          @keyframes float0 {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-30px) scale(1.05); }
          }
          @keyframes float1 {
            0%, 100% { transform: translateY(0) translateX(0); }
            50% { transform: translateY(-20px) translateX(15px); }
          }
          @keyframes float2 {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-25px) rotate(5deg); }
          }
        `}</style>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 bg-indigo-800/50 backdrop-blur px-5 py-2 rounded-full border border-indigo-600/30 mb-8">
            <Book className="w-5 h-5 text-amber-400" />
            <span className="text-indigo-200 text-sm font-medium">The Object-Oriented Thought Process — Interactive Course</span>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Learn <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-emerald-400">Object-Oriented</span>
            <br />Programming
          </h1>

          <p className="text-xl text-indigo-200 max-w-2xl mx-auto leading-relaxed">
            Interactive lessons with visual demos, real-world analogies, and quizzes.
            Built for beginners — no coding experience needed.
          </p>
        </div>

        {/* Chapter Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-8 mb-16">
          {/* Chapters 1-2 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-amber-500/10 hover:border-amber-500/30"
            onClick={() => setActivePage('ch1-2')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">1-2</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 1 & 2</h2>
                <p className="text-indigo-300 text-sm">Foundations of OOP</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Start your journey here! Learn what objects and classes are, discover encapsulation,
              inheritance, polymorphism, and composition through fun interactive demos.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Objects & Classes', 'Encapsulation', 'Inheritance', 'Polymorphism', 'Composition'].map(tag => (
                <span key={tag} className="bg-amber-500/15 text-amber-300 text-xs px-3 py-1 rounded-full border border-amber-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-amber-400 font-semibold group-hover:gap-3 transition-all">
              <Lightbulb className="w-5 h-5" />
              Start Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 3-4 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-500/10 hover:border-emerald-500/30"
            onClick={() => setActivePage('ch3-4')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">3-4</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 3 & 4</h2>
                <p className="text-indigo-300 text-sm">Advanced Concepts & Class Anatomy</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Go deeper! Master constructors, error handling, scope, and learn how to build
              a complete class from scratch using the Cabbie taxi driver example.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Constructors', 'Error Handling', 'Scope', 'Getters/Setters', 'Class Anatomy'].map(tag => (
                <span key={tag} className="bg-emerald-500/15 text-emerald-300 text-xs px-3 py-1 rounded-full border border-emerald-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-emerald-400 font-semibold group-hover:gap-3 transition-all">
              <Zap className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 5-6 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-500/30"
            onClick={() => setActivePage('ch5-6')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">5-6</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 5 & 6</h2>
                <p className="text-indigo-300 text-sm">Design Guidelines & OO Design Process</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Level up your design skills! Learn class design best practices, the 8-step OO design
              process, CRC cards, and UML diagrams through the Blackjack case study.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Public Interface', 'Reuse & Extensibility', 'CRC Cards', 'UML Diagrams', 'Design Process'].map(tag => (
                <span key={tag} className="bg-purple-500/15 text-purple-300 text-xs px-3 py-1 rounded-full border border-purple-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-purple-400 font-semibold group-hover:gap-3 transition-all">
              <Code className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 7-8 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-rose-500/10 hover:border-rose-500/30"
            onClick={() => setActivePage('ch7-8')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-rose-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">7-8</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 7 & 8</h2>
                <p className="text-indigo-300 text-sm">Inheritance, Frameworks & Reuse</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Master inheritance pitfalls, composition patterns, frameworks, abstract classes,
              interfaces, and contracts through the Pizza Shop case study.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Inheritance Pitfalls', 'Composition', 'Frameworks', 'Abstract Classes', 'Interfaces'].map(tag => (
                <span key={tag} className="bg-rose-500/15 text-rose-300 text-xs px-3 py-1 rounded-full border border-rose-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-rose-400 font-semibold group-hover:gap-3 transition-all">
              <Zap className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 9-10 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-cyan-500/10 hover:border-cyan-500/30"
            onClick={() => setActivePage('ch9-10')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">9-10</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 9 & 10</h2>
                <p className="text-indigo-300 text-sm">Building Objects & UML</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Master aggregation, association, cardinality, and learn to communicate
              your designs visually with UML class diagrams.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Aggregation', 'Association', 'Cardinality', 'UML Diagrams', 'Class Models'].map(tag => (
                <span key={tag} className="bg-cyan-500/15 text-cyan-300 text-xs px-3 py-1 rounded-full border border-cyan-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-cyan-400 font-semibold group-hover:gap-3 transition-all">
              <Lightbulb className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapter 15 Capstone Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-rose-500/10 hover:border-rose-500/30"
            onClick={() => setActivePage('ch15')}
          >
            <div className="absolute top-4 right-4 bg-amber-500/20 text-amber-300 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
              CAPSTONE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                <Star className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapter 15</h2>
                <p className="text-indigo-300 text-sm">Design Patterns Finale</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              The grand finale! Master the Gang of Four patterns — Singleton, Adapter,
              Iterator, MVC — and celebrate completing the course.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['GoF', 'Singleton', 'Adapter', 'Iterator', 'MVC'].map(tag => (
                <span key={tag} className="bg-rose-500/15 text-rose-300 text-xs px-3 py-1 rounded-full border border-rose-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-rose-400 font-semibold group-hover:gap-3 transition-all">
              <Star className="w-5 h-5" />
              Finish the Course
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 13-14 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-teal-500/10 hover:border-teal-500/30"
            onClick={() => setActivePage('ch13-14')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">13-14</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 13 & 14</h2>
                <p className="text-indigo-300 text-sm">Internet & Client/Server</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              How objects travel across the web! Explore distributed computing, CORBA,
              SOAP, web services, and client/server applications.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['Web', 'CORBA', 'SOAP', 'Sockets', 'Distributed'].map(tag => (
                <span key={tag} className="bg-teal-500/15 text-teal-300 text-xs px-3 py-1 rounded-full border border-teal-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-teal-400 font-semibold group-hover:gap-3 transition-all">
              <Code className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>

          {/* Chapters 11-12 Card */}
          <div
            className="group relative bg-gradient-to-br from-indigo-900/80 to-indigo-800/60 backdrop-blur border border-indigo-600/30 rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-500/10 hover:border-violet-500/30"
            onClick={() => setActivePage('ch11-12')}
          >
            <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
              AVAILABLE
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-2xl font-bold text-white">11-12</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Chapters 11 & 12</h2>
                <p className="text-indigo-300 text-sm">XML & Persistent Objects</p>
              </div>
            </div>

            <p className="text-indigo-200 mb-6 leading-relaxed">
              Learn how objects travel and survive! Explore XML for portable data, DTDs,
              and persist objects via serialization and databases.
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {['XML', 'DTD', 'Serialization', 'Persistence', 'Databases'].map(tag => (
                <span key={tag} className="bg-violet-500/15 text-violet-300 text-xs px-3 py-1 rounded-full border border-violet-500/20">
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 text-violet-400 font-semibold group-hover:gap-3 transition-all">
              <Code className="w-5 h-5" />
              Continue Learning
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>

        {/* Coming Soon */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-800/40 backdrop-blur border border-indigo-600/20 rounded-xl px-6 py-4">
            <Star className="w-5 h-5 text-indigo-400" />
            <span className="text-indigo-300">
              More chapters coming soon — stay tuned!
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-indigo-400/60 text-sm">
          <p>Based on "The Object-Oriented Thought Process" by Matt Weisfeld, 3rd Edition</p>
        </div>
      </div>
    </div>
  );
};

export default OOPHome;
