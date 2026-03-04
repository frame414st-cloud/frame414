
import React from 'react';
import { Link } from 'react-router-dom';
import { SiteContent } from '../types';

interface Props {
  content: SiteContent;
}

const Footer: React.FC<Props> = ({ content }) => {
  return (
    <footer className="py-12 bg-black border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-[10px] font-black">414</div>
            <span className="text-lg font-bold tracking-tighter">{content.siteName}</span>
          </div>
          
          <div className="flex gap-8 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Behance</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>

          <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gray-600">
            <span>© {content.siteName}</span>
            <span>•</span>
            <Link to="/admin" className="hover:text-blue-500 transition-colors uppercase">ADMIN</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
