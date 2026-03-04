
import React, { useEffect } from 'react';
import About from '../components/About';
import { SiteContent } from '../types';

interface Props {
  content: SiteContent;
}

const AboutPage: React.FC<Props> = ({ content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20 min-h-screen">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <div className="container mx-auto px-6 mb-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">About {content.brandName}{content.brandAccent}</h1>
        <p className="text-xl text-gray-500 max-w-2xl font-light">우리는 단순한 영상을 넘어, 브랜드의 본질을 3차원의 예술로 승화시킵니다.</p>
      </div>
      <About content={content.service} />
    </main>
  );
};

export default AboutPage;
