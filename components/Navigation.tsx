
import React from 'react';
import { View } from '../types';
import { Terminal, Code, Cpu, MessageCircle } from 'lucide-react';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: View.TERMINAL, label: '01_SYSTEM', icon: <Terminal size={18} /> },
    { id: View.PROJECTS, label: '02_ARCHIVE', icon: <Code size={18} /> },
    { id: View.SKILLS, label: '03_NEURAL', icon: <Cpu size={18} /> },
    { id: View.ORACLE, label: '04_ORACLE', icon: <MessageCircle size={18} /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-black/80 border-t border-[#00FF41] backdrop-blur-md z-50 p-4 md:relative md:bg-transparent md:border-none md:p-0">
      <ul className="flex justify-around md:flex-col md:space-y-4 max-w-4xl mx-auto md:mx-0">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => setView(item.id)}
              className={`flex items-center space-x-3 px-4 py-2 transition-all duration-200 group w-full text-left
                ${currentView === item.id 
                  ? 'text-black bg-[#00FF41] shadow-[0_0_15px_#00FF41]' 
                  : 'text-[#00FF41] hover:bg-[#00FF41]/10'
                }`}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span className="hidden md:block font-bold tracking-widest text-xs">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
