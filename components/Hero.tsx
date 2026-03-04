
import React from 'react';

interface Props {
  content: {
    badge: string;
    title: string;
    subtitle: string;
  }
}

const Hero: React.FC<Props> = ({ content }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden text-center">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full -z-10" />
      
      <div className="container mx-auto px-6 z-10">
        <div className="inline-block px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-bold tracking-widest mb-8 animate-pulse">
          {content.badge}
        </div>
        
        <h1 className="text-5xl md:text-8xl font-bold mb-8 leading-[1.1] tracking-tighter whitespace-pre-line">
          {content.title}
        </h1>
        
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 font-light leading-relaxed whitespace-pre-line">
          {content.subtitle}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={() => scrollToSection('work')}
            className="group relative px-10 py-5 bg-white text-black font-bold uppercase tracking-widest overflow-hidden transition-all"
          >
            <span className="relative z-10">WORK</span>
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </button>
          
          <button 
             onClick={() => scrollToSection('contact')}
             className="px-10 py-5 border border-white/20 hover:border-blue-500 hover:bg-blue-500/5 transition-all text-sm font-bold uppercase tracking-widest"
          >
            CONTACT
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
