
import React from 'react';

interface Props {
  content: {
    title: string;
    description: string;
    capabilities: string[];
    projectsCount: string;
    partnersCount: string;
  }
}

const About: React.FC<Props> = ({ content }) => {
  const tools = ['Cinema 4D', 'Redshift', 'After Effects', 'Houdini', 'Octane', 'ZBrush'];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square bg-zinc-900 border border-white/5 overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=800" 
                alt="3D Service Rendering" 
                className="w-full h-full object-cover grayscale opacity-80"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600/20 blur-[80px] -z-10" />
          </div>

          <div>
            <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-base mb-6 block">SERVICES</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter leading-tight whitespace-pre-line">
              {content.title}
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed font-light whitespace-pre-line">
              {content.description}
            </p>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Core Capabilities</h4>
                <ul className="text-sm text-gray-500 space-y-3">
                  {content.capabilities.map((cap, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600"></span> {cap}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {tools.map(tool => (
                    <span key={tool} className="px-3 py-1 bg-zinc-900 border border-white/10 text-[10px] tracking-widest text-gray-400 rounded-sm">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-12 border-t border-white/10 pt-10">
              <div>
                <span className="block text-3xl font-bold">{content.projectsCount}</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Projects</span>
              </div>
              <div>
                <span className="block text-3xl font-bold">{content.partnersCount}</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Partners</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
