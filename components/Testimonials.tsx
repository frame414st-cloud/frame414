
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 border-y border-white/5">
      <div className="container mx-auto px-6">
        <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-base mb-12 block text-center">TESTIMONIALS</span>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="relative">
              <div className="text-6xl text-blue-600/20 absolute -top-10 -left-6 font-serif">“</div>
              <p className="text-2xl md:text-3xl font-light italic text-gray-300 mb-8 relative z-10">
                {t.content}
              </p>
              <div>
                <span className="block font-bold text-white">{t.author}</span>
                <span className="text-sm text-gray-500 uppercase tracking-widest">{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
