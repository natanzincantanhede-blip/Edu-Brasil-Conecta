import React from 'react';
import { GraduationCap, Search, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentView: 'directory' | 'ai-search';
  onViewChange: (view: 'directory' | 'ai-search') => void;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange }) => {
  return (
    <header className="bg-gov-blue text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onViewChange('directory')}
        >
          <GraduationCap className="h-8 w-8 text-gov-accent" />
          <div>
            <h1 className="text-xl font-bold leading-tight">EduBrasil</h1>
            <p className="text-[10px] text-blue-200 uppercase tracking-widest">Conecta</p>
          </div>
        </div>

        <nav className="flex space-x-2 bg-gov-dark/30 p-1 rounded-lg">
          <button
            onClick={() => onViewChange('directory')}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
              currentView === 'directory' 
                ? 'bg-white text-gov-blue shadow-sm' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Search className="w-4 h-4 mr-2" />
            Explorar
          </button>
          <button
            onClick={() => onViewChange('ai-search')}
            className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all ${
              currentView === 'ai-search' 
                ? 'bg-gov-accent text-gov-dark shadow-sm' 
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Assistente IA
          </button>
        </nav>
      </div>
    </header>
  );
};