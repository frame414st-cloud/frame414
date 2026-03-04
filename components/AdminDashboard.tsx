
import React, { useEffect, useState, useRef } from 'react';
import LocalVideoPlayer from './LocalVideoPlayer';
import { useNavigate } from 'react-router-dom';
import { Project, SiteContent } from '../types';
import { saveFile } from '../services/storageService';

interface Props {
  projects: Project[];
  onUpdate: (projects: Project[]) => void;
  content: SiteContent;
  onUpdateContent: (content: SiteContent) => void;
}

const AdminDashboard: React.FC<Props> = ({ projects, onUpdate, content, onUpdateContent }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'projects' | 'content'>('projects');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [projectFormData, setProjectFormData] = useState<Partial<Project>>({});
  const [siteContentData, setSiteContentData] = useState<SiteContent>(content);
  
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const isAuth = sessionStorage.getItem('isAdminAuthenticated');
    if (isAuth !== 'true') {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('isAdminAuthenticated');
    navigate('/admin');
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: 'imageUrl' | 'videoUrl') => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Use IndexedDB for larger files (videos) to avoid localStorage limits
    if (file.size > 1024 * 1024 * 2) { // More than 2MB
      try {
        const fileId = `${Date.now()}-${file.name}`;
        const localUrl = await saveFile(fileId, file);
        setProjectFormData(prev => ({ ...prev, [type]: localUrl }));
        return;
      } catch (err) {
        console.error('Failed to save to IndexedDB:', err);
        alert('파일 저장에 실패했습니다. 용량이 너무 크거나 브라우저 설정에 문제가 있을 수 있습니다.');
      }
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProjectFormData(prev => ({ ...prev, [type]: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  // Projects Management
  const startEditProject = (p: Project) => {
    setEditingId(p.id);
    setProjectFormData(p);
  };

  const saveEditProject = () => {
    if (!editingId) return;
    const updated = projects.map(p => p.id === editingId ? { ...p, ...projectFormData } as Project : p);
    onUpdate(updated);
    setEditingId(null);
  };

  const deleteProject = async (id: string) => {
    if (window.confirm('정말로 이 프로젝트를 삭제하시겠습니까?')) {
      const projectToDelete = projects.find(p => p.id === id);
      
      // Clean up IndexedDB if using local files
      const { deleteFile } = await import('../services/storageService');
      
      if (projectToDelete?.videoUrl?.startsWith('local-file://')) {
        const fileId = projectToDelete.videoUrl.replace('local-file://', '');
        await deleteFile(fileId);
      }
      if (projectToDelete?.imageUrl?.startsWith('local-file://')) {
        const fileId = projectToDelete.imageUrl.replace('local-file://', '');
        await deleteFile(fileId);
      }
      
      const updated = projects.filter(p => p.id !== id);
      onUpdate(updated);
    }
  };

  const addNewProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: '새 프로젝트 제목',
      category: '카테고리',
      role: '작업 역할',
      description: '프로젝트 설명을 입력하세요...',
      imageUrl: 'https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1200',
      client: '클라이언트명',
      year: new Date().getFullYear().toString(),
      videoUrl: ''
    };
    onUpdate([...projects, newProject]);
    startEditProject(newProject);
  };

  // Site Content Management
  const saveSiteContent = () => {
    onUpdateContent(siteContentData);
    alert('사이트 콘텐츠가 저장되었습니다.');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-6 font-display">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tighter uppercase">Admin Dashboard</h1>
          <p className="text-gray-500 text-sm font-light uppercase tracking-widest mt-2">Centralized Project & Content Management</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleLogout}
            className="px-6 py-2 border border-white/20 text-[10px] font-bold tracking-widest uppercase hover:bg-red-600 hover:border-red-600 transition-colors"
          >
            Logout Session
          </button>
        </div>
      </div>

      <div className="flex border-b border-white/10 mb-8 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('projects')}
          className={`px-8 py-4 text-[10px] font-bold uppercase tracking-[0.3em] transition-all whitespace-nowrap ${activeTab === 'projects' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-500 hover:text-white'}`}
        >
          Project Library
        </button>
        <button 
          onClick={() => setActiveTab('content')}
          className={`px-8 py-4 text-[10px] font-bold uppercase tracking-[0.3em] transition-all whitespace-nowrap ${activeTab === 'content' ? 'text-blue-500 border-b-2 border-blue-500' : 'text-gray-500 hover:text-white'}`}
        >
          Site Identity
        </button>
      </div>

      {activeTab === 'projects' && (
        <div className="space-y-8">
          <div className="flex justify-end">
            <button 
              onClick={addNewProject}
              className="px-8 py-4 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Add New Project
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {projects.map(p => (
              <div key={p.id} className="glass-card p-8 flex flex-col md:flex-row gap-10 items-start border border-white/5">
                <div className="w-full md:w-80 aspect-[16/10] bg-zinc-900 border border-white/10 shrink-0 overflow-hidden relative group">
                  <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                  {p.videoUrl && (
                    <div className="absolute top-2 right-2 px-2 py-1 bg-blue-600 text-[8px] font-bold uppercase tracking-widest rounded shadow-lg">VIDEO</div>
                  )}
                </div>

                <div className="flex-1 w-full">
                  {editingId === p.id ? (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Title</label>
                          <input 
                            className="bg-white/5 border border-white/10 p-4 text-sm w-full focus:border-blue-500 outline-none transition-colors"
                            value={projectFormData.title}
                            onChange={e => setProjectFormData({...projectFormData, title: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Category</label>
                          <input 
                            className="bg-white/5 border border-white/10 p-4 text-sm w-full focus:border-blue-500 outline-none transition-colors"
                            value={projectFormData.category}
                            onChange={e => setProjectFormData({...projectFormData, category: e.target.value})}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-1.5">
                        <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Description</label>
                        <textarea 
                          className="bg-white/5 border border-white/10 p-4 text-sm w-full h-32 focus:border-blue-500 outline-none resize-none transition-colors font-light"
                          value={projectFormData.description}
                          onChange={e => setProjectFormData({...projectFormData, description: e.target.value})}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Client</label>
                          <input 
                            className="bg-white/5 border border-white/10 p-4 text-sm w-full focus:border-blue-500 outline-none transition-colors"
                            value={projectFormData.client}
                            onChange={e => setProjectFormData({...projectFormData, client: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Year</label>
                          <input 
                            className="bg-white/5 border border-white/10 p-4 text-sm w-full focus:border-blue-500 outline-none transition-colors"
                            value={projectFormData.year}
                            onChange={e => setProjectFormData({...projectFormData, year: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] uppercase tracking-widest text-gray-500 ml-1">Role</label>
                          <input 
                            className="bg-white/5 border border-white/10 p-4 text-sm w-full focus:border-blue-500 outline-none transition-colors"
                            value={projectFormData.role}
                            onChange={e => setProjectFormData({...projectFormData, role: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-4 border-y border-white/5">
                        <div className="space-y-4">
                          <span className="block text-[9px] uppercase tracking-widest text-gray-500">Thumbnail Media</span>
                          <div className="flex flex-col gap-3">
                            <input 
                              type="file" 
                              accept="image/*"
                              onChange={(e) => handleFileUpload(e, 'imageUrl')}
                              className="hidden"
                              ref={imageInputRef}
                            />
                            <button 
                              onClick={() => imageInputRef.current?.click()}
                              className="px-6 py-3 border border-dashed border-white/20 text-[9px] font-bold uppercase tracking-widest hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                              Upload Thumbnail
                            </button>
                            <input 
                              className="bg-white/5 border border-white/10 p-2 text-[10px] w-full focus:border-blue-500 outline-none transition-colors"
                              value={projectFormData.imageUrl}
                              onChange={e => setProjectFormData({...projectFormData, imageUrl: e.target.value})}
                              placeholder="Or paste external image URL..."
                            />
                          </div>
                        </div>

                        <div className="space-y-4">
                          <span className="block text-[9px] uppercase tracking-widest text-gray-500">Project Video</span>
                          <div className="flex flex-col gap-3">
                            <input 
                              type="file" 
                              accept="video/*"
                              onChange={(e) => handleFileUpload(e, 'videoUrl')}
                              className="hidden"
                              ref={videoInputRef}
                            />
                            <button 
                              onClick={() => videoInputRef.current?.click()}
                              className="px-6 py-3 border border-dashed border-white/20 text-[9px] font-bold uppercase tracking-widest hover:border-blue-500 hover:text-blue-500 transition-all flex items-center justify-center gap-2"
                            >
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                              Upload MP4 Video
                            </button>
                            <input 
                              className="bg-white/5 border border-white/10 p-2 text-[10px] w-full focus:border-blue-500 outline-none transition-colors"
                              value={projectFormData.videoUrl}
                              onChange={e => setProjectFormData({...projectFormData, videoUrl: e.target.value})}
                              placeholder="Or paste Vimeo/YouTube URL..."
                            />
                            {projectFormData.videoUrl && (
                              <div className="mt-2 aspect-video bg-black border border-white/10 overflow-hidden">
                                <LocalVideoPlayer
                                  url={projectFormData.videoUrl}
                                  width="100%"
                                  height="100%"
                                  controls
                                  light={true}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-4 pt-6">
                        <button onClick={saveEditProject} className="px-10 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Save Project</button>
                        <button onClick={() => setEditingId(null)} className="px-10 py-4 border border-white/10 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-all">Discard Changes</button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-6">
                          <div>
                            <span className="text-[10px] text-blue-500 font-bold uppercase tracking-[0.2em] mb-1 block">{p.category}</span>
                            <h3 className="text-3xl font-bold tracking-tight">{p.title}</h3>
                          </div>
                          <div className="text-right">
                            <span className="text-[10px] text-gray-600 block uppercase tracking-widest font-bold">Launch: {p.year}</span>
                            <span className="text-[10px] text-gray-600 block uppercase tracking-widest font-bold">Client: {p.client}</span>
                          </div>
                        </div>
                        <p className="text-gray-400 text-sm mb-10 line-clamp-3 font-light leading-relaxed">{p.description}</p>
                      </div>
                      
                      <div className="flex items-center gap-8 pt-6 border-t border-white/5">
                        <button 
                          onClick={() => startEditProject(p)} 
                          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-500 hover:text-white transition-all group"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:rotate-12 transition-transform"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 113 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                          Edit Content
                        </button>
                        <button 
                          onClick={() => deleteProject(p.id)} 
                          className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-500/50 hover:text-red-500 transition-all group"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                          Remove
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="space-y-12">
          {/* Section Editors would remain largely same, just with updated aesthetics */}
          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Identity & Hero</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, hero: {...siteContentData.hero, visible: !siteContentData.hero.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.hero.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.hero.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Site Name (Logo)</label>
                <input 
                  className="w-full bg-black border border-white/10 p-4 text-sm focus:border-blue-500 outline-none transition-all"
                  value={siteContentData.siteName}
                  onChange={e => setSiteContentData({...siteContentData, siteName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Status Badge</label>
                <input 
                  className="w-full bg-black border border-white/10 p-4 text-sm focus:border-blue-500 outline-none transition-all"
                  value={siteContentData.hero.badge}
                  onChange={e => setSiteContentData({...siteContentData, hero: {...siteContentData.hero, badge: e.target.value}})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Main Headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-32 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.hero.title}
                  onChange={e => setSiteContentData({...siteContentData, hero: {...siteContentData.hero, title: e.target.value}})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Description Text</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-32 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.hero.subtitle}
                  onChange={e => setSiteContentData({...siteContentData, hero: {...siteContentData.hero, subtitle: e.target.value}})}
                />
              </div>
            </div>
          </div>

          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Work Overview</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, work: {...siteContentData.work, visible: !siteContentData.work.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.work.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.work.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-24 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.work.title}
                  onChange={e => setSiteContentData({...siteContentData, work: {...siteContentData.work, title: e.target.value}})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Sub-headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-24 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.work.subtitle}
                  onChange={e => setSiteContentData({...siteContentData, work: {...siteContentData.work, subtitle: e.target.value}})}
                />
              </div>
            </div>
          </div>

          {/* Service Section */}
          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Service & Capabilities</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, service: {...siteContentData.service, visible: !siteContentData.service.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.service.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.service.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-24 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.service.title}
                  onChange={e => setSiteContentData({...siteContentData, service: {...siteContentData.service, title: e.target.value}})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Description</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-32 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.service.description}
                  onChange={e => setSiteContentData({...siteContentData, service: {...siteContentData.service, description: e.target.value}})}
                />
              </div>
            </div>
          </div>

          {/* Process Section */}
          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Process</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, process: {...siteContentData.process, visible: !siteContentData.process.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.process.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.process.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-24 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.process.title}
                  onChange={e => setSiteContentData({...siteContentData, process: {...siteContentData.process, title: e.target.value}})}
                />
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Contact</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, contact: {...siteContentData.contact, visible: !siteContentData.contact.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.contact.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.contact.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-8">
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Headline</label>
                <textarea 
                  className="w-full bg-black border border-white/10 p-4 text-sm h-24 focus:border-blue-500 outline-none resize-none transition-all font-light"
                  value={siteContentData.contact.title}
                  onChange={e => setSiteContentData({...siteContentData, contact: {...siteContentData.contact, title: e.target.value}})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] uppercase tracking-[0.2em] text-gray-500 font-bold">Email</label>
                <input 
                  className="w-full bg-black border border-white/10 p-4 text-sm focus:border-blue-500 outline-none"
                  value={siteContentData.contact.email}
                  onChange={e => setSiteContentData({...siteContentData, contact: {...siteContentData.contact, email: e.target.value}})}
                />
              </div>
            </div>
          </div>

          {/* Testimonials Toggle */}
          <div className="glass-card p-10 space-y-10 border border-white/5">
            <div className="flex items-center justify-between border-b border-white/5 pb-6">
              <h2 className="text-lg font-bold uppercase tracking-[0.3em] text-blue-500">Testimonials</h2>
              <div className="flex items-center gap-3">
                <span className="text-[9px] uppercase tracking-widest text-gray-500">Section Visibility</span>
                <button 
                  onClick={() => setSiteContentData({...siteContentData, testimonials: {visible: !siteContentData.testimonials.visible}})}
                  className={`w-12 h-6 rounded-full transition-all relative ${siteContentData.testimonials.visible ? 'bg-blue-600' : 'bg-zinc-800'}`}
                >
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${siteContentData.testimonials.visible ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>
          </div>

          <div className="sticky bottom-10 flex justify-center z-20">
            <button 
              onClick={saveSiteContent}
              className="px-16 py-5 bg-white text-black font-bold uppercase tracking-[0.4em] text-[10px] hover:bg-blue-600 hover:text-white transition-all shadow-[0_0_50px_rgba(37,99,235,0.2)]"
            >
              Push Global Updates
            </button>
          </div>
        </div>
      )}

      {activeTab === 'projects' && projects.length === 0 && (
        <div className="text-center py-40 border-2 border-dashed border-white/5 mt-6 flex flex-col items-center gap-6">
          <p className="text-gray-500 uppercase tracking-widest text-[10px]">No projects found in the database.</p>
          <button onClick={addNewProject} className="px-10 py-4 bg-white text-black text-[10px] font-bold uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all">Initialize First Project</button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
