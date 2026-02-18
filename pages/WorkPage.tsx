
import React, { useEffect } from 'react';
import PortfolioGrid from '../components/PortfolioGrid';
import { Project } from '../types';

interface Props {
  projects: Project[];
}

const WorkPage: React.FC<Props> = ({ projects }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <PortfolioGrid 
        projects={projects} 
        title="All Projects" 
        subtitle="Frame414가 걸어온 시각적 혁신의 기록입니다." 
      />
    </main>
  );
};

export default WorkPage;
