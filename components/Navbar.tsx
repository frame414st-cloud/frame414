
import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SiteContent } from '../types';

interface Props {
  content: SiteContent;
}

const Navbar: React.FC<Props> = ({ content }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      // 페이지 이동 후 스크롤을 위해 약간의 지연을 둡니다.
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2 group">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-sm font-black transition-transform group-hover:rotate-12">414</div>
          <span className="tracking-widest">{content.siteName}</span>
        </Link>

        {!isAdminPage && (
          <div className="hidden md:flex items-center gap-10">
            {content.work.visible !== false && (
              <button onClick={() => scrollToSection('work')} className="text-sm font-medium transition-colors tracking-tight text-gray-400 hover:text-white tracking-widest">Work</button>
            )}
            {content.service.visible !== false && (
              <button onClick={() => scrollToSection('service')} className="text-sm font-medium transition-colors tracking-tight text-gray-400 hover:text-white tracking-widest">Service</button>
            )}
            {content.process.visible !== false && (
              <button onClick={() => scrollToSection('process')} className="text-sm font-medium transition-colors tracking-tight text-gray-400 hover:text-white tracking-widest">Process</button>
            )}
            {content.contact.visible !== false && (
              <button 
                onClick={() => scrollToSection('contact')} 
                className="px-7 py-2.5 bg-white text-black text-sm font-bold tracking-tight transition-all rounded-sm border border-white hover:bg-transparent hover:text-white tracking-widest"
              >
                Contact
              </button>
            )}
          </div>
        )}

        {isAdminPage && (
          <Link to="/" className="text-sm font-medium hover:text-blue-500 transition-colors tracking-tight">
            사이트로 돌아가기
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
