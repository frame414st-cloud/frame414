
import React, { useEffect } from 'react';
import PortfolioGrid from '../components/PortfolioGrid';
import { Project, SiteContent } from '../types';

interface Props {
  projects: Project[];
  content: SiteContent;
}

const WorkPage: React.FC<Props> = ({ projects, content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <PortfolioGrid 
        projects={projects} 
        title={content.work.title} 
        subtitle={content.work.subtitle} 
      />
    </main>
  );
};

export default WorkPage;
