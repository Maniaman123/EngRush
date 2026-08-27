import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QuizProvider } from './context/QuizContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { PictureRush } from './pages/PictureRush';
import { Listening } from './pages/Listening';
import { Result } from './pages/Result';

export function App() {
  return (
    <QuizProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-blue-500 selection:text-white">
          <Navbar />
          <main className="flex-1 w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/picture-rush" element={<PictureRush />} />
              <Route path="/listening" element={<Listening />} />
              <Route path="/result" element={<Result />} />
            </Routes>
          </main>
          <footer className="py-6 border-t border-slate-900 text-center text-xs text-slate-500">
            <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
              <p>© 2026 EngRush. Built with React, Vite & Tailwind CSS.</p>
              <p className="text-slate-600">Train daily • Boost fluency • Level up</p>
            </div>
          </footer>
        </div>
      </Router>
    </QuizProvider>
  );
}

export default App;
