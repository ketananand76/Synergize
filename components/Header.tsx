
import React from 'react';
import { SparklesIcon } from './IconComponents';

interface HeaderProps {
  onNavigateCreate: () => void;
  onNavigateHome: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigateCreate, onNavigateHome }) => {
  return (
    <header className="bg-base-200/50 backdrop-blur-sm sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div 
            className="flex items-center space-x-3 cursor-pointer"
            onClick={onNavigateHome}
          >
            <svg className="w-10 h-10 text-brand-primary" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15v-4H8l4-5v4h3l-4 5z"/>
            </svg>
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">Synergize</h1>
          </div>
          <button
            onClick={onNavigateCreate}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg shadow-md hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-brand-secondary focus:ring-opacity-75 transition-colors duration-300"
          >
            <SparklesIcon className="w-5 h-5"/>
            <span>Create Project</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
