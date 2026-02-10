
import React, { useState, useEffect } from 'react';
import { SYSTEM_BOOT_LOGS } from '../constants';

const Terminal: React.FC = () => {
  const [logs, setLogs] = useState<string[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < SYSTEM_BOOT_LOGS.length) {
        const nextLog = SYSTEM_BOOT_LOGS[i];
        if (nextLog) {
          setLogs((prev) => [...prev, nextLog]);
        }
        i++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedInput = input.trim();
    if (!trimmedInput) return;
    
    setLogs((prev) => [...prev, `neo@zion:~$ ${trimmedInput}`]);
    
    const cmd = trimmedInput.toLowerCase();
    let response = "";
    
    if (cmd === 'help') {
      response = "AVAILABLE COMMANDS: PROJECTS, SKILLS, CLEAR, ORACLE, ABOUT, SOURCE";
    } else if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    } else if (cmd === 'about') {
      response = "SYSTEM ARCHITECT: A SENIOR HUMAN-LINK ENGINEER SPECIALIZING IN VIRTUAL REALITIES.";
    } else if (cmd === 'projects' || cmd === 'archive') {
      response = "NAVIGATE TO THE '02_ARCHIVE' MODULE FOR FULL PROJECT DATA.";
    } else if (cmd === 'skills' || cmd === 'neural') {
      response = "NAVIGATE TO THE '03_NEURAL' MODULE FOR FULL SKILL ANALYTICS.";
    } else if (cmd === 'oracle') {
      response = "COMMUNICATION LINK ESTABLISHED IN '04_ORACLE' MODULE.";
    } else if (cmd === 'source') {
      response = "THE SOURCE IS EVERYWHERE. IT IS THE WORLD THAT HAS BEEN PULLED OVER YOUR EYES.";
    } else {
      response = `ERROR: COMMAND '${cmd}' NOT FOUND. TYPE 'HELP' FOR ASSISTANCE.`;
    }
    
    setTimeout(() => {
      if (response) {
        setLogs((prev) => [...prev, response]);
      }
    }, 200);
    
    setInput('');
  };

  return (
    <div className="bg-black/80 border border-[#00FF41] rounded p-4 h-[60vh] overflow-y-auto font-mono text-sm md:text-base scroll-smooth flex flex-col shadow-[0_0_20px_rgba(0,255,65,0.1)]">
      <div className="flex-1 space-y-1 mb-4">
        {logs.map((log, idx) => (
          <div 
            key={`${idx}-${(log || '').substring(0, 10)}`} 
            className={(log && typeof log === 'string' && log.startsWith('>')) ? 'text-[#00FF41]/80 italic' : 'text-[#00FF41]'}
          >
            {log}
          </div>
        ))}
      </div>
      <form onSubmit={handleCommand} className="flex items-center space-x-2 border-t border-[#00FF41]/30 pt-4">
        <span className="text-[#00FF41] font-bold">neo@zion:~$</span>
        <input
          autoFocus
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent border-none outline-none flex-1 text-[#00FF41] focus:ring-0"
          spellCheck={false}
          autoComplete="off"
        />
      </form>
    </div>
  );
};

export default Terminal;
