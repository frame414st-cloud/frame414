
import React from 'react';

interface Props {
  content: {
    title: string;
    description: string;
    email: string;
    responseTime: string;
  }
}

const Contact: React.FC<Props> = ({ content }) => {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-blue-500 font-bold uppercase tracking-[0.2em] text-base mb-6 block">CONTACT</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter whitespace-pre-line">{content.title}</h2>
            <p className="text-xl text-gray-400 font-light mb-12 max-w-md whitespace-pre-line">
              {content.description}
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 uppercase tracking-widest">이메일 문의</span>
                  <a href={`mailto:${content.email}`} className="text-lg font-bold hover:text-blue-500 transition-colors">{content.email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M21 3L3 10.5L11 13L13 21L21 3Z"/></svg>
                </div>
                <div>
                  <span className="block text-xs text-gray-500 uppercase tracking-widest">평균 회신 시간</span>
                  <span className="text-lg font-bold">{content.responseTime}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-10">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">성함 / 업체명</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-white" placeholder="홍길동" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">이메일</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-white" placeholder="email@example.com" />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">프로젝트 유형</label>
                <select className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-white appearance-none">
                  <option className="bg-zinc-900">브랜드 필름</option>
                  <option className="bg-zinc-900">제품 커머셜</option>
                  <option className="bg-zinc-900">게임 시네마틱</option>
                  <option className="bg-zinc-900">기타</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">예상 예산 범위</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-white" placeholder="협의 가능" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">프로젝트 상세 내용</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors text-white resize-none" placeholder="프로젝트에 대해 자유롭게 설명해주세요..."></textarea>
              </div>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 transition-all font-bold uppercase tracking-widest text-white shadow-lg shadow-blue-600/20">
                문의 보내기
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
