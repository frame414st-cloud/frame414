
import React from 'react';
import { ProcessStep } from '../types';

interface Props {
  content: {
    title: string;
    steps: ProcessStep[];
  }
}

const Process: React.FC<Props> = ({ content }) => {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-base mb-6 block">PROCESS</span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter whitespace-pre-line">{content.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {content.steps.map((step, idx) => (
            <div key={idx} className="relative p-8 glass-card hover:border-blue-500/50 transition-colors group">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                <span className="text-7xl font-bold">{idx + 1}</span>
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
