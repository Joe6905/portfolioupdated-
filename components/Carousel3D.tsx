
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Project } from '../types';

interface Carousel3DProps {
  projects: Project[];
}

const Carousel3D: React.FC<Carousel3DProps> = ({ projects }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const radius = 600; // Distance from center
  const theta = 360 / projects.length;

  const next = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  const getProjectImage = (id: string) => {
    switch (id) {
      case 'portfolio':
        return 'https://i.ibb.co/613TRLQ/DALL-E-2024-10-12-19-51-07-A-minimalist-hacker-themed-portfolio-display-image-with-the-word-Portfoli.webp';
      case 'blockchain-capsule':
        return 'https://i.ibb.co/mcYxLkt/DALL-E-2024-10-12-20-10-44-A-minimalistic-blockchain-themed-interface-with-Meta-Mask-and-Ethereum-el.webp';
      case 'music-app':
        return 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800';
      case 'qr-gen':
        return 'https://i.ibb.co/HrDzCHB/l-4.png';
      case 'blog-platform':
        return 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=800';
      default:
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800';
    }
  };

  return (
    <div className="relative w-full h-[600px] flex flex-col items-center justify-center carousel-container select-none">
      <div 
        className="carousel-stage w-[300px] h-[400px] md:w-[450px] md:h-[500px] relative"
        style={{ transform: `rotateY(${activeIndex * -theta}deg)` }}
      >
        {projects.map((project, i) => {
          const isActive = activeIndex === i;
          return (
            <div
              key={project.id}
              className={`carousel-item absolute inset-0 bg-[#111] border-2 ${isActive ? 'border-[#00ff22] shadow-[0_0_30px_rgba(0,255,34,0.2)]' : 'border-white/5'} rounded-2xl overflow-hidden ${!isActive ? 'inactive' : ''}`}
              style={{
                transform: `rotateY(${i * theta}deg) translateZ(${radius}px)`,
              }}
            >
              <div className="h-1/2 overflow-hidden border-b border-white/5">
                <img src={getProjectImage(project.id)} alt={project.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:p-8 flex flex-col h-1/2">
                <div className="mb-auto">
                   <h3 className="text-xl md:text-2xl font-bold mb-2 text-[#00ff22]">{project.title}</h3>
                   <p className="text-xs md:text-sm text-gray-400 line-clamp-3 leading-relaxed">
                     {project.description}
                   </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 mb-6">
                  {project.tags.map(t => (
                    <span key={t} className="text-[10px] font-bold text-[#00ff22] bg-black border border-[#00ff22]/20 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
                <button className="w-full py-3 bg-[#00ff22] text-black font-bold text-xs uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:bg-[#00ff22]/80 transition-all">
                  Access Module <ExternalLink size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-0 flex items-center gap-12 mt-12 z-10">
        <button onClick={prev} className="p-4 bg-white/5 rounded-full hover:bg-[#00ff22] hover:text-black transition-all border border-white/10">
          <ChevronLeft size={24} />
        </button>
        <div className="mono text-[#00ff22] font-bold text-sm tracking-widest">
           {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
        </div>
        <button onClick={next} className="p-4 bg-white/5 rounded-full hover:bg-[#00ff22] hover:text-black transition-all border border-white/10">
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default Carousel3D;
