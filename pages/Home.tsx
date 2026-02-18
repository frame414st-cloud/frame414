
import React from 'react';
import Hero from '../components/Hero';
import PortfolioGrid from '../components/PortfolioGrid';
import About from '../components/About';
import Process from '../components/Process';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import { Project, SiteContent } from '../types';

interface Props {
  projects: Project[];
  content: SiteContent;
}

const Home: React.FC<Props> = ({ projects, content }) => {
  return (
    <main className="relative">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <Hero content={content.hero} />
      
      <div id="work" className="bg-zinc-950/50">
        <PortfolioGrid 
          projects={projects} 
          title={content.work.title}
          subtitle={content.work.subtitle}
        />
      </div>

      <div id="service">
        <About content={content.service} />
      </div>

      <div id="process">
        <Process content={content.process} />
      </div>

      <Testimonials />

      <div id="contact">
        <Contact content={content.contact} />
      </div>
    </main>
  );
};

export default Home;
