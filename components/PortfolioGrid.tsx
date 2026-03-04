
import React, { useState } from 'react';
import LocalVideoPlayer from './LocalVideoPlayer';
import { Project } from '../types';

interface Props {
  projects: Project[];
  title?: string;
  subtitle?: string;
  limit?: number;
}

const PortfolioGrid: React.FC<Props> = ({ projects, title = "Selected Works", subtitle = "최상의 시각적 결과물로 브랜드의 가치를 증명합니다.", limit }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const displayProjects = limit ? projects.slice(0, limit) : projects;

  const closeModal = () => setSelectedProject(null);

  return (
    <section className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-base mb-4 block">WORK</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">{title}</h2>
            <p className="text-gray-400 max-w-md font-light">{subtitle}</p>
          </div>
          <div className="text-right hidden md:block">
            <span className="text-6xl font-bold text-white/5 font-mono">2021-2024</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {displayProjects.map((project, index) => (
            <div 
              key={project.id} 
              className={`group cursor-pointer ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900 mb-8 border border-white/5">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <span className="px-8 py-3 bg-white text-black font-bold uppercase tracking-[0.2em] text-xs scale-90 group-hover:scale-100 transition-transform duration-500">
                    VIEW DETAILS
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-start px-2">
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-500 transition-colors duration-300">{project.title}</h3>
                  <div className="flex gap-3 text-xs text-gray-500 tracking-widest font-medium">
                    <span>{project.category}</span>
                    <span className="text-blue-600">•</span>
                    <span>{project.year}</span>
                  </div>
                </div>
                <div className="text-right opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                  <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-500/10 transition-all">
                    <svg width="18" height="18" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M1 14L14 1M14 1H5M14 1V10" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={closeModal}></div>
          <div className="relative w-full max-w-6xl aspect-video bg-black shadow-2xl overflow-hidden border border-white/10 flex flex-col">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-[110] w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            
            <div className="flex-1 bg-zinc-950 flex items-center justify-center overflow-hidden">
              {selectedProject.videoUrl ? (
                <div className="w-full h-full">
                  <LocalVideoPlayer
                    url={selectedProject.videoUrl}
                    width="100%"
                    height="100%"
                    controls
                    playing
                    className="react-player"
                  />
                </div>
              ) : (
                <div className="text-gray-600 flex flex-col items-center gap-4">
                  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
                  <p className="uppercase tracking-[0.2em] text-xs font-bold">No video available</p>
                </div>
              )}
            </div>

            <div className="p-8 bg-zinc-900/50 flex flex-col md:flex-row justify-between gap-6 border-t border-white/5">
              <div className="max-w-xl">
                <span className="text-blue-500 font-bold text-xs tracking-widest mb-2 block">{selectedProject.category}</span>
                <h2 className="text-3xl font-bold tracking-tight mb-4">{selectedProject.title}</h2>
                <p className="text-gray-400 text-sm font-light leading-relaxed whitespace-pre-line">{selectedProject.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-x-12 gap-y-4 shrink-0">
                <div>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Role</span>
                  <span className="text-sm font-medium">{selectedProject.role}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Client</span>
                  <span className="text-sm font-medium">{selectedProject.client}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Year</span>
                  <span className="text-sm font-medium">{selectedProject.year}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioGrid;
