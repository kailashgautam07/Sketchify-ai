
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="pt-12 pb-8 px-4 text-center">
      <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest">
        AI-Powered Artistry
      </div>
      <h1 className="text-5xl md:text-7xl font-serif text-slate-900 mb-6 tracking-tight">
        Sketchify <span className="italic text-indigo-600">Pro</span>
      </h1>
      <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
        Transform your digital moments into hyper-realistic physical art. 
        Experience the texture, depth, and soul of professional hand-drawn sketches.
      </p>
    </header>
  );
};

export default Header;
