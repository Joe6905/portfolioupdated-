
import React from 'react';
import { Project } from '../types';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  // Map IDs to specific images provided in user context
  const getProjectImage = (id: string) => {
    switch (id) {
      case 'portfolio':
        return 'https://i.ibb.co/613TRLQ/DALL-E-2024-10-12-19-51-07-A-minimalist-hacker-themed-portfolio-display-image-with-the-word-Portfoli.webp';
      case 'blockchain-capsule':
        return 'https://i.ibb.co/mcYxLkt/DALL-E-2024-10-12-20-10-44-A-minimalistic-blockchain-themed-interface-with-Meta-Mask-and-Ethereum-el.webp';
      case 'music-app':
        return 'https://i.ibb.co/27FC7zt/l-6.png'; // Fallback
      case 'qr-gen':
        return 'https://i.ibb.co/HrDzCHB/l-4.png'; // Fallback
      default:
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800';
    }
  };

  return (
    <div className="group bg-[#111] rounded-xl overflow-hidden border border-white/5 hover:border-[#00ff22]/50 transition-all duration-300">
      <div className="aspect-[16/10] overflow-hidden">
        <img 
          src={getProjectImage(project.id)} 
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 group-hover:text-neon transition-colors">{project.title}</h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span 
              key={tag} 
              className="text-[11px] font-semibold text-neon bg-black px-3 py-1 rounded-full border border-[#00ff22]/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
