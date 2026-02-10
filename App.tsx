
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Youtube, Code2, Globe, Terminal, X, Menu, Server, Sparkles, Zap, Activity, Cpu, ShieldAlert } from 'lucide-react';
import { MAIN_PROJECTS_LIST, MINI_PROJECTS_LIST, SKILL_GROUPS } from './constants';
import Matrix3D from './components/Matrix3D';

type ThemeType = 'green' | 'blue' | 'red' | 'pink';

interface ThemeColors {
  primary: string;
  secondary: string;
  glow: string;
}

const THEMES: Record<ThemeType, ThemeColors> = {
  green: { primary: '#00ff22', secondary: '#fbff00', glow: 'rgba(0, 255, 34, 0.5)' },
  blue: { primary: '#00d2ff', secondary: '#0044ff', glow: 'rgba(0, 210, 255, 0.5)' },
  red: { primary: '#ff0033', secondary: '#990000', glow: 'rgba(255, 0, 51, 0.5)' },
  pink: { primary: '#ff00ff', secondary: '#770077', glow: 'rgba(255, 0, 255, 0.5)' },
};

const TypingText: React.FC<{ text: string; color: string }> = ({ text, color }) => {
  const [displayText, setDisplayText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return (
    <span className="relative">
      {displayText}
      <span className="inline-block w-3 md:w-5 h-8 md:h-16 ml-2 animate-pulse align-middle" style={{ backgroundColor: color }}></span>
    </span>
  );
};

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('green');

  const theme = THEMES[currentTheme];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable full-screen mode: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#info' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'CONTACT', href: '#footer' }
  ];

  return (
    <div 
      className="relative min-h-screen text-white overflow-x-hidden bg-black selection:text-black transition-colors duration-700"
      style={{ 
        selectionBackgroundColor: theme.primary,
        '--theme-primary': theme.primary,
        '--theme-secondary': theme.secondary,
      } as React.CSSProperties}
    >
      {/* Background Layer */}
      <Matrix3D color={theme.primary} secondaryColor={theme.secondary} />

      {/* Content Layer */}
      <div className="relative z-10">
        {/* Fixed Navbar */}
        <nav className={`fixed top-0 left-0 w-full z-[1000] h-20 transition-all duration-500 ${isScrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'}`}>
          <div className="container mx-auto px-6 h-full flex items-center justify-between">
            <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
              <img src="https://i.ibb.co/ccqCJcD/l-1.png" alt="Logo" className="w-8 h-8 group-hover:rotate-12 transition-transform duration-500" />
              <div className="flex flex-col -space-y-1">
                <span className="heading-tech font-black text-lg tracking-tighter transition-colors" style={{ color: isScrolled ? 'white' : 'white' }}>JOE_CORE</span>
                <span className="mono text-[8px] tracking-[0.3em] font-bold" style={{ color: theme.primary }}>V.2.0.5</span>
              </div>
            </div>

            <div className="hidden lg:flex items-center space-x-10 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500">
              {navLinks.map((link, i) => (
                <a key={link.name} href={link.href} className="hover:text-white transition-colors" style={{ color: i === 0 ? theme.primary : '' }}>0{i+1}_{link.name}</a>
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <span className="mono text-[8px] text-gray-600 font-bold mr-2 uppercase tracking-widest">Theme_Select:</span>
              {(['green', 'blue', 'red', 'pink'] as ThemeType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setCurrentTheme(t)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 transform hover:scale-150 border-2 ${currentTheme === t ? 'scale-125 border-white' : 'border-transparent opacity-50'}`}
                  style={{ backgroundColor: THEMES[t].primary, boxShadow: currentTheme === t ? `0 0 10px ${THEMES[t].primary}` : '' }}
                  title={`${t.toUpperCase()} MODE`}
                />
              ))}
            </div>

            <button className="lg:hidden p-2" style={{ color: theme.primary }} onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden fixed top-20 left-0 w-full h-[calc(100vh-80px)] bg-black/98 backdrop-blur-3xl z-50 flex flex-col items-center justify-center space-y-10 transition-all duration-700 ease-in-out ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
            {navLinks.map((link, i) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="heading-tech text-3xl font-black uppercase tracking-[0.2em] text-gray-700 hover:text-white transition-all"
                // Fix: Corrected comparison logic to match desktop nav and resolve type error
                style={{ color: i === 0 ? theme.primary : '' }}
              >
                0{i+1}_{link.name}
              </a>
            ))}
            <div className="flex space-x-6 pt-10">
              {(['green', 'blue', 'red', 'pink'] as ThemeType[]).map((t) => (
                <button
                  key={t}
                  onClick={() => { setCurrentTheme(t); setIsMenuOpen(false); }}
                  className={`w-8 h-8 rounded-full border-2 ${currentTheme === t ? 'border-white' : 'border-transparent opacity-50'}`}
                  style={{ backgroundColor: THEMES[t].primary }}
                />
              ))}
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col items-center pt-32 pb-20 px-6 text-center">
          <div className="relative mb-10 group">
            <div className="absolute inset-0 blur-[120px] rounded-full scale-150 transition-all duration-700" style={{ backgroundColor: `${theme.primary}20` }}></div>
            <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-[2rem] border-2 p-1 bg-black/80 overflow-hidden transition-all duration-500" style={{ borderColor: `${theme.primary}40`, boxShadow: `0 0 60px ${theme.primary}10` }}>
              <img 
                src="https://i.ibb.co/ccqCJcD/l-1.png" 
                alt="Joe" 
                className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-black text-[9px] font-black px-4 py-1.5 rounded-lg uppercase tracking-widest shadow-xl transition-all duration-500" style={{ backgroundColor: theme.primary, boxShadow: `0 0 20px ${theme.primary}40` }}>SYSTEM_STABLE</div>
          </div>

          <div className="mb-4">
             <span className="mono text-[10px] md:text-xs tracking-[0.5em] font-bold uppercase block mb-2 opacity-60" style={{ color: theme.primary }}>INITIATING_BIOMETRIC_LINK</span>
             <h2 className="heading-tech text-xl md:text-2xl font-black tracking-[0.1em] text-white opacity-40">
               <span style={{ textShadow: `0 0 15px ${theme.primary}` }}>JOE</span> <span style={{ color: theme.secondary, textShadow: `0 0 15px ${theme.secondary}` }}>Mj</span>
             </h2>
          </div>

          <h1 className="heading-tech text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-12 min-h-[5rem] md:min-h-[8rem] flex items-center justify-center">
            <span className="text-white">I'm </span>
            <span className="ml-4" style={{ color: theme.primary, textShadow: `0 0 15px ${theme.primary}` }}>
              <TypingText text="Joe Mj" color={theme.primary} />
            </span>
          </h1>

          <div className="flex flex-wrap justify-center gap-3 mb-16 max-w-2xl">
            {['FULL-STACK ARCHITECT', 'CYBERSECURITY_L3', 'BLOCKCHAIN_DEV'].map((tag, idx) => (
              <span 
                key={tag} 
                className="mono text-[10px] md:text-[11px] font-bold border px-4 py-2 rounded-lg uppercase tracking-widest bg-black/40 backdrop-blur-sm transition-all duration-500"
                style={{ 
                  borderColor: idx === 1 ? `${theme.secondary}40` : `${theme.primary}20`,
                  color: idx === 1 ? theme.secondary : theme.primary 
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full max-w-md">
            <button className="heading-tech w-full md:w-auto text-black px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:scale-105 transition-all duration-300" style={{ backgroundColor: theme.primary, boxShadow: `0 0 40px ${theme.primary}40` }}>Get_Resume</button>
            <a href="#projects" className="heading-tech w-full md:w-auto border border-white/10 text-gray-500 px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:text-white transition-all bg-black/40 backdrop-blur-md" style={{ borderColor: `${theme.primary}20` }}>The_Archive</a>
          </div>
        </section>

        {/* Combined About & Skills Section */}
        <section id="info" className="py-24 container mx-auto px-6 max-w-7xl border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* About Side */}
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 blur-[80px]" style={{ backgroundColor: `${theme.primary}10` }}></div>
              <h2 id="about" className="heading-tech text-5xl md:text-6xl font-black mb-12 flex items-center gap-6" style={{ color: theme.primary }}>
                <ShieldAlert className="animate-pulse" style={{ color: theme.secondary }} size={40} /> ABOUT
              </h2>
              <div className="space-y-8 mono text-gray-400 text-lg leading-relaxed bg-black/60 p-8 rounded-[3rem] border border-white/5 backdrop-blur-xl shadow-2xl relative z-10 transition-colors duration-500" style={{ borderColor: `${theme.primary}10` }}>
                <p>
                  <span className="font-bold" style={{ color: theme.secondary }}>>></span> Pursuing deep specialization in <span className="text-white underline decoration-2 underline-offset-8" style={{ textDecorationColor: `${theme.secondary}40` }}>Cybersecurity & Distributed Ledgers.</span>
                </p>
                <p>
                  <span className="font-bold" style={{ color: theme.primary }}>>></span> Mastering <span className="text-white">Python, Node, and Rust</span> to build unbreakable digital infrastructures.
                </p>
                <p>
                  <span className="font-bold" style={{ color: theme.secondary }}>>></span> Currently optimizing neural-link interfaces and exploring the intersection of AI and encryption.
                </p>
              </div>
            </div>

            {/* Skills Side */}
            <div>
              <h2 id="skills" className="heading-tech text-5xl md:text-6xl font-black mb-12 flex items-center gap-6" style={{ color: theme.secondary }}>
                 <Cpu className="animate-pulse" style={{ color: theme.primary }} size={40} /> SKILLS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <SkillCard title="Neural_UI" icon={<Code2 size={18}/>} skills={SKILL_GROUPS.frontend} color={theme.primary} />
                <SkillCard title="System_Core" icon={<Server size={18}/>} skills={SKILL_GROUPS.backend} color={theme.secondary} />
                <SkillCard title="Zion_Chain" icon={<Globe size={18}/>} skills={SKILL_GROUPS.blockchain} color={theme.primary} />
                <SkillCard title="Input_Lang" icon={<Terminal size={18}/>} skills={SKILL_GROUPS.languages} color={theme.secondary} />
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-32 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center mb-24">
              <h2 className="heading-tech text-center text-5xl md:text-8xl font-black transition-colors duration-500" style={{ color: theme.primary, textShadow: `0 0 15px ${theme.primary}` }}>PROJECTS</h2>
              <div className="h-1 w-20 mt-6 rounded-full transition-all duration-500 shadow-lg" style={{ backgroundColor: theme.secondary, boxShadow: `0 0 15px ${theme.secondary}` }}></div>
            </div>
            
            <div className="projects-container">
              {MAIN_PROJECTS_LIST.map((project) => (
                <div key={project.id} className="project-card group transition-all duration-500" style={{ borderColor: `${theme.primary}20` }}>
                  <img src={project.image} alt={project.title} style={{ borderColor: `${theme.primary}10` }} />
                  <div className="project-info">
                    <h2 style={{ color: theme.primary }}>{project.title}</h2>
                    <p>{project.description}</p>
                    <div className="languages">
                      {project.languages.map((lang) => (
                        <span key={lang} style={{ color: theme.primary, borderColor: `${theme.primary}20`, backgroundColor: `${theme.primary}05` }}>{lang}</span>
                      ))}
                    </div>
                    <a href={project.link} className="project-link transition-all duration-300" style={{ backgroundColor: theme.primary }}>LOAD_MODULE</a>
                  </div>
                </div>
              ))}

              {/* Mini Projects Module */}
              <div className="project-card border-white/5 bg-black/80 transition-all duration-500 hover:border-white/10" style={{ borderColor: `${theme.secondary}10` }}>
                <h2 className="heading-tech text-center mb-10 uppercase tracking-[0.2em] text-lg border-b pb-4" style={{ color: theme.secondary, borderColor: `${theme.secondary}10` }}>SUB_ROUTINES</h2>
                <div className="space-y-4 overflow-y-auto pr-2 scrollbar-hide flex-1">
                  {MINI_PROJECTS_LIST.map((mini) => (
                    <div key={mini.id} className="bg-white/5 p-4 rounded-xl border border-white/5 hover:border-opacity-30 transition-all group/mini" style={{ borderColor: `${theme.primary}10` }}>
                      <h3 className="heading-tech text-[12px] mb-2" style={{ color: theme.primary }}>{mini.title}</h3>
                      <p className="mono text-gray-500 text-[10px] mb-3 leading-relaxed">{mini.description}</p>
                      <div className="flex gap-2 flex-wrap mb-4">
                        {mini.languages.map((lang) => (
                          <span key={lang} className="mono text-[8px] text-white/40 border border-white/10 px-2 py-0.5 rounded uppercase">{lang}</span>
                        ))}
                      </div>
                      <a href={mini.link} className="mono text-center block py-1.5 text-[9px] bg-white/5 border border-white/5 rounded hover:text-black transition-all" style={{ '--hover-bg': theme.secondary } as any}>EXECUTE</a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer / Contact Section */}
        <footer id="footer" className="py-24 border-t border-white/5 bg-black/95 backdrop-blur-xl transition-colors duration-500">
          <div className="container mx-auto px-6 flex flex-col items-center text-center">
            
            <h2 className="heading-tech text-3xl md:text-5xl font-black mb-12 uppercase tracking-tighter" style={{ color: theme.primary, textShadow: `0 0 10px ${theme.primary}40` }}>ESTABLISH_SIGNAL</h2>
            
            <div className="flex items-center justify-center space-x-6 md:space-x-10 mb-16">
              <FooterSocialIcon 
                href="https://github.com/Joe6905" 
                icon={<Github size={28} />} 
                label="GITHUB" 
                color={theme.primary} 
              />
              <FooterSocialIcon 
                href="https://www.linkedin.com/in/jothiramalingam" 
                icon={<Linkedin size={28} />} 
                label="LINKEDIN" 
                color={theme.secondary} 
              />
              <FooterSocialIcon 
                href="https://youtube.com/Mj_here" 
                icon={<Youtube size={28} />} 
                label="YOUTUBE" 
                color={theme.primary} 
              />
            </div>

            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-4 opacity-20">
                <div className="h-px w-12 bg-white"></div>
                <Activity size={16} className="animate-pulse" style={{ color: theme.primary }} />
                <div className="h-px w-12 bg-white"></div>
              </div>
              <p className="mono text-gray-500 text-[10px] tracking-[0.8em] uppercase transition-all duration-500">
                 © 2026 JOE MJ // SYSTEMS_SECURE_V2
              </p>
            </div>
          </div>
        </footer>

        {/* Fullscreen Button */}
        <button 
          onClick={toggleFullscreen}
          className="fixed bottom-10 right-10 w-16 h-16 bg-black border rounded-3xl flex items-center justify-center transition-all duration-500 active:scale-90 z-[1001]"
          style={{ 
            borderColor: `${theme.primary}40`, 
            color: theme.primary,
            boxShadow: `0 0 40px ${theme.primary}20`
          }}
          title="Toggle System View"
        >
          <Cpu className="animate-pulse" size={28} />
        </button>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        
        .project-card:hover .project-link {
          box-shadow: 0 0 20px var(--theme-primary);
        }
        
        .group\\/mini:hover a {
          background-color: var(--theme-secondary);
          color: black;
          box-shadow: 0 0 15px var(--theme-secondary);
        }
      `}</style>
    </div>
  );
};

const SkillCard = ({ title, icon, skills, color }: { title: string; icon: React.ReactNode; skills: string[]; color: string }) => (
  <div className="skill-node p-6 rounded-[2rem] group border transition-all h-full" style={{ borderColor: `${color}20`, backgroundColor: 'rgba(0,0,0,0.4)' }}>
    <div className="flex items-center gap-4 mb-6">
      <div className="p-2 bg-white/5 rounded-xl transition-colors" style={{ color: color }}>{icon}</div>
      <h4 className="heading-tech text-[10px] font-bold text-white/60 uppercase tracking-widest">{title}</h4>
    </div>
    
    <div className="flex flex-wrap gap-2">
      {skills.map(skill => (
        // Fix: Removed invalid borderOpacity CSS property to resolve type error
        <span key={skill} className="mono text-[8px] text-gray-500 border border-white/5 px-2 py-1 rounded-md bg-black/60 group-hover:text-white/80 transition-all">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

const FooterSocialIcon = ({ href, icon, label, color }: { href: string; icon: React.ReactNode; label: string; color: string }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="flex flex-col items-center gap-4 group transition-all duration-500"
  >
    <div 
      className="p-6 md:p-8 bg-black/40 border-2 rounded-[2.5rem] text-gray-400 transition-all duration-500 transform group-hover:-translate-y-4 group-hover:shadow-2xl flex items-center justify-center" 
      style={{ 
        borderColor: `${color}20`,
        '--hover-color': color
      } as any}
    >
      <div className="group-hover:scale-110 transition-all duration-500" style={{ color: 'inherit' }}>
        <div className="group-hover:text-white transition-colors" style={{ color: `${color}90` }}>
          {icon}
        </div>
      </div>
    </div>
    <span className="heading-tech text-[9px] text-gray-600 group-hover:text-white transition-colors tracking-widest font-bold">{label}</span>
    
    <style>{`
      a:hover div {
        border-color: ${color} !important;
        box-shadow: 0 0 30px ${color}30 !important;
        background-color: ${color}10 !important;
      }
    `}</style>
  </a>
);

const SocialIcon = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a href={href} target="_blank" className="hover:text-white transition-all transform hover:scale-125 active:scale-90 text-gray-500">
    {icon}
  </a>
);

export default App;
