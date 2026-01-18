
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <i className="fas fa-file-signature text-xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 tracking-tight">AccessArranger <span className="text-indigo-600">AI</span></h1>
              <p className="text-xs text-slate-500 font-medium">Professional Assessment Intelligence</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Documentation</a>
            <a href="#" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Guidelines</a>
            <button className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-md text-sm font-semibold hover:bg-indigo-100 transition-colors">
              Help Center
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
