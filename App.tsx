
import React, { useState } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Project, SiteContent } from './types';
import { INITIAL_PROJECTS, INITIAL_CONTENT } from './constants';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';

// Pages
import Home from './pages/Home';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('portfolio_site_content');
    return saved ? JSON.parse(saved) : INITIAL_CONTENT;
  });

  const updateProjects = (newProjects: Project[]) => {
    setProjects(newProjects);
    localStorage.setItem('portfolio_projects', JSON.stringify(newProjects));
  };

  const updateSiteContent = (newContent: SiteContent) => {
    setSiteContent(newContent);
    localStorage.setItem('portfolio_site_content', JSON.stringify(newContent));
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-black text-white selection:bg-blue-600 selection:text-white flex flex-col">
        <Navbar content={siteContent} />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home projects={projects} content={siteContent} />} />
            <Route path="/work" element={<WorkPage projects={projects} content={siteContent} />} />
            <Route path="/about" element={<AboutPage content={siteContent} />} />
            <Route path="/process" element={<ProcessPage content={siteContent} />} />
            <Route path="/contact" element={<ContactPage content={siteContent} />} />
            <Route path="/admin" element={<AdminLogin />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <AdminDashboard 
                  projects={projects} 
                  onUpdate={updateProjects} 
                  content={siteContent}
                  onUpdateContent={updateSiteContent}
                />
              } 
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
        <Footer content={siteContent} />
      </div>
    </HashRouter>
  );
};

export default App;
