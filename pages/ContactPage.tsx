
import React, { useEffect } from 'react';
import Contact from '../components/Contact';
import { SiteContent } from '../types';

interface Props {
  content: SiteContent;
}

const ContactPage: React.FC<Props> = ({ content }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20 min-h-screen">
      <div className="fixed inset-0 gradient-blur -z-10" />
      <div className="container mx-auto px-6 mb-4">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4">Contact Us</h1>
        <p className="text-xl text-gray-500 max-w-2xl font-light">혁신적인 비주얼을 향한 여정, 여기서 시작됩니다.</p>
      </div>
      <Contact content={content.contact} />
    </main>
  );
};

export default ContactPage;
