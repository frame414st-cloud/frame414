
import React, { useEffect } from 'react';
import Process from '../components/Process';
import { SiteContent } from '../types';

interface Props {
  content: SiteContent;
}

const ProcessPage: React.FC<Props> = ({ content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20 min-h-screen">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <div className="container mx-auto px-6 mb-12">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Our Process</h1>
        <p className="text-xl text-gray-500 max-w-2xl font-light">신뢰할 수 있는 결과물은 체계적이고 투명한 작업 과정에서 탄생합니다.</p>
      </div>
      <Process content={content.process} />
      
      <section className="py-24 container mx-auto px-6">
        <div className="glass-card p-12 md:p-20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">당신의 아이디어를 실현할 준비가 되셨나요?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            {content.brandName}{content.brandAccent}는 프로젝트의 규모에 상관없이 최상의 시각적 경험을 제공하기 위해 노력합니다. 
            지금 바로 프로젝트의 첫 단추를 함께 끼워보세요.
          </p>
          <a href="#/contact" className="inline-block px-10 py-5 bg-blue-600 text-white font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20">
            프로세스 시작하기
          </a>
        </div>
      </section>
    </main>
  );
};

export default ProcessPage;
