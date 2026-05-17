'use client';
import React, { useState, useEffect } from 'react';
import { Heart, Users, Eye, MessageSquare, Sparkles, CheckCircle2, Loader2 } from 'lucide-react';

export default function ServicesDashboard() {
  const [activeTab, setActiveTab] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState('500'); // Default quantity
  const [processStage, setProcessStage] = useState('idle'); // idle, processing, success
  
  // Hydration guard state
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Real Social Media Matrix Data Framework
  const servicesData = [
    // TikTok Engine Nodes
    { id: 1, platform: 'tiktok', type: 'Followers', label: 'Active Followers', count: 'FYP Algorithm Compatible', icon: Users, color: 'text-cyan-400', glow: 'hover:border-cyan-500/40' },
    { id: 2, platform: 'tiktok', type: 'Likes', label: 'Video Likes', count: 'Instant Engagement Flow', icon: Heart, color: 'text-pink-500', glow: 'hover:border-pink-500/40' },
    { id: 3, platform: 'tiktok', type: 'Views', label: 'High-Retention Views', count: 'Viral Velocity Safe', icon: Eye, color: 'text-purple-400', glow: 'hover:border-purple-500/40' },
    { id: 4, platform: 'tiktok', type: 'Comments', label: 'Custom Comments', count: 'Discussion Matrix Driver', icon: MessageSquare, color: 'text-emerald-400', glow: 'hover:border-emerald-500/40' },
    
    // Facebook Engine Nodes
    { id: 5, platform: 'facebook', type: 'Followers', label: 'Profile/Page Followers', count: 'High-Authority Profiles', icon: Users, color: 'text-blue-500', glow: 'hover:border-blue-500/40' },
    { id: 6, platform: 'facebook', type: 'Likes', label: 'Post Reactions', count: 'Organic Weighted Metric', icon: Heart, color: 'text-blue-400', glow: 'hover:border-blue-400/40' },
    { id: 7, platform: 'facebook', type: 'Views', label: 'Reels / Video Views', count: 'Monetization Threshold Safe', icon: Eye, color: 'text-indigo-400', glow: 'hover:border-indigo-400/40' },
    
    // Instagram Engine Nodes
    { id: 8, platform: 'instagram', type: 'Followers', label: 'Premium Followers', count: 'Instant Authority Drop', icon: Users, color: 'text-pink-400', glow: 'hover:border-pink-400/40' },
    { id: 9, platform: 'instagram', type: 'Likes', label: 'Feed & Reels Likes', count: 'Explore Page Catalyst', icon: Heart, color: 'text-orange-400', glow: 'hover:border-orange-400/40' },
    { id: 10, platform: 'instagram', type: 'Views', label: 'Reels View Stream', count: 'Algorithmic Interaction Lift', icon: Eye, color: 'text-purple-500', glow: 'hover:border-purple-500/40' },
    { id: 11, platform: 'instagram', type: 'Comments', label: 'Real Interactions', count: 'Smart Core Match', icon: MessageSquare, color: 'text-red-400', glow: 'hover:border-red-400/40' }
  ];

  const filteredServices = activeTab === 'all' 
    ? servicesData 
    : servicesData.filter(s => s.platform === activeTab);

  const openOrderModal = (service) => {
    setSelectedService(service);
    setProcessStage('idle');
    setSelectedQuantity('500');
    setShowModal(true);
  };

  const handleProcessTrigger = () => {
    setProcessStage('processing');
    
    // Simulating background optimization sync link
    setTimeout(() => {
      setProcessStage('success');
    }, 2500);
  };

  // Prevent server DOM rendering inconsistencies due to <style jsx global>
  if (!mounted) {
    return <div className="min-h-screen bg-[#0b0c10]" />;
  }

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white p-6 md:p-12 relative overflow-hidden font-sans antialiased">
      {/* Background Radial Ambiance */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-gradient-to-br from-purple-500/10 to-pink-500/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-to-tr from-cyan-500/5 to-transparent rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Summary */}
        <div className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Optimization <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">Workspace</span>
            </h1>
            <p className="text-sm text-slate-400 mt-2">Select a framework node below to initialize platform cloud tasks.</p>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 w-fit text-xs font-semibold text-pink-400 shadow-inner">
            <Sparkles className="w-4 h-4 animate-spin-slow text-cyan-400" /> Secure Sandbox Node Active
          </div>
        </div>

        {/* Dynamic Platform Navigation Tab Matrix */}
        <div className="flex gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', name: 'All Services' },
            { id: 'tiktok', name: 'TikTok Cloud' },
            { id: 'facebook', name: 'Facebook Node' },
            { id: 'instagram', name: 'Instagram Core' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-xl text-xs font-bold capitalize whitespace-nowrap transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-gradient-to-r from-cyan-500/20 via-purple-500/10 to-pink-500/20 text-white border border-purple-500/40 shadow-lg shadow-purple-500/5' 
                  : 'text-slate-400 bg-white/[0.02] border border-white/5 hover:border-white/10 hover:text-white'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Services Grid Framework */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredServices.map((service) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={service.id} 
                onClick={() => openOrderModal(service)}
                className={`p-6 bg-[#121318]/90 border border-white/10 rounded-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 shadow-xl hover:shadow-2xl ${service.glow}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-md bg-white/5 text-slate-400 group-hover:text-white transition-colors">
                      {service.platform}
                    </span>
                    <div className="p-2 bg-white/5 rounded-xl group-hover:bg-white/10 transition-colors">
                      <IconComponent className={`w-5 h-5 ${service.color}`} />
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-white transition-colors">
                    {service.label}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{service.count}</p>
                </div>
                
                <button className="w-full mt-6 py-2.5 bg-white/5 group-hover:bg-gradient-to-r group-hover:from-cyan-500 group-hover:to-pink-500 font-bold rounded-xl text-xs text-slate-300 group-hover:text-white transition-all shadow-md">
                  Initialize Campaign
                </button>
              </div>
            );
          })}
        </div>

      </div>

      {/* --- TASK DEPLOYMENT MODAL FRAMEWORK --- */}
      {showModal && selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-[#121318] border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            
            {/* Close Trigger Button */}
            {processStage !== 'processing' && (
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-5 right-5 text-slate-500 hover:text-white transition-colors text-2xl font-light w-8 h-8 flex items-center justify-center rounded-full bg-white/5"
              >
                &times;
              </button>
            )}

            {/* --- CONFIGURATION & IDLE STATE --- */}
            {processStage === 'idle' && (
              <div>
                {/* 3 Days Free Trial Premium Badge */}
                <div className="flex justify-center mb-4">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-pink-500 to-amber-500 text-[11px] font-black uppercase tracking-widest text-white rounded-full shadow-lg shadow-pink-500/20 animate-pulse">
                    <Sparkles className="w-3.5 h-3.5 fill-white" /> 3 Days Free Trial
                  </span>
                </div>

                <div className="text-center mb-6">
                  <h2 className="text-xl font-extrabold text-white tracking-tight">
                    Deploy {selectedService.platform.toUpperCase()} {selectedService.type}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    Select target matrix capacity volume allocations.
                  </p>
                </div>

                {/* Metric Allocation Grid */}
                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 text-center">
                      Select Package Volume Capacity
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['100', '300', '500', '1000'].map((qty) => (
                        <button
                          key={qty}
                          type="button"
                          onClick={() => setSelectedQuantity(qty)}
                          className={`py-3 px-4 rounded-xl font-bold text-xs transition-all border ${
                            selectedQuantity === qty 
                              ? 'bg-gradient-to-r from-cyan-500/10 to-pink-500/10 border-purple-500 text-white shadow-md' 
                              : 'bg-white/[0.02] border-white/5 text-slate-400 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          {parseInt(qty) >= 1000 ? '1K Allocation' : `${qty} Units`}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleProcessTrigger}
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 font-extrabold rounded-xl text-xs text-white shadow-xl shadow-purple-500/10 transition-all hover:opacity-90 active:scale-[0.99] mt-2"
                  >
                    Activate Free Trial Package
                  </button>
                </div>
              </div>
            )}

            {/* --- PIPELINE PROCESSING STATE --- */}
            {processStage === 'processing' && (
              <div className="py-10 flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="relative w-16 h-16 flex items-center justify-center mb-6">
                  <div className="absolute inset-0 border-4 border-t-cyan-400 border-r-pink-500 border-b-purple-500 border-l-transparent rounded-full animate-spin"></div>
                  <Loader2 className="w-6 h-6 text-slate-400 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight animate-pulse">
                  System Pipeline Processing...
                </h3>
                <p className="text-xs text-slate-500 max-w-[260px] mt-2 leading-relaxed">
                  Injecting algorithmic secure clusters into platform endpoints. Please stand by.
                </p>
              </div>
            )}

            {/* --- SUCCESS STATE WITH CUSTOM BALLOON BLAST EFFECT --- */}
            {processStage === 'success' && (
              <div className="py-6 text-center relative animate-scale-up">
                
                {/* Custom Tailwind Floating Object/Confetti Blast Matrix */}
                <div className="absolute inset-0 pointer-events-none overflow-visible">
                  {/* Fragment Pieces */}
                  <div className="absolute top-0 left-12 w-3 h-3 bg-cyan-400 rounded-full animate-blast-1" />
                  <div className="absolute top-4 right-16 w-2.5 h-2.5 bg-pink-500 rotate-45 animate-blast-2" />
                  <div className="absolute bottom-8 left-20 w-3.5 h-3.5 bg-purple-400 rounded-full animate-blast-3" />
                  <div className="absolute top-1/2 right-4 w-3 h-3 bg-amber-400 rotate-12 animate-blast-4" />
                  <div className="absolute top-8 left-1/3 w-2 h-4 bg-emerald-400 rounded-sm animate-blast-5" />
                  <div className="absolute bottom-4 right-1/3 w-4 h-2 bg-blue-400 animate-blast-6" />
                </div>

                <div className="flex justify-center mb-5">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/5 animate-bounce">
                    <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-white tracking-tight">
                  Campaign Pipeline Activated!
                </h3>
                <p className="text-xs text-slate-400 max-w-[280px] mx-auto mt-2 leading-relaxed">
                  Your trial request of <span className="text-cyan-400 font-bold">{selectedQuantity}</span> free components has successfully paired with the network link core.
                </p>

                <button
                  onClick={() => setShowModal(false)}
                  className="mt-8 px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold rounded-xl text-slate-300 hover:text-white transition-all"
                >
                  Return to Dashboard
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Injecting Tailwind Keyframe Configurations via global style block */}
      <style jsx global>{`
        @keyframes blast1 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-80px, -60px) scale(0); opacity: 0; }
        }
        @keyframes blast2 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(90px, -70px) scale(0); opacity: 0; }
        }
        @keyframes blast3 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-60px, 80px) scale(0); opacity: 0; }
        }
        @keyframes blast4 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(100px, 40px) scale(0); opacity: 0; }
        }
        @keyframes blast5 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-30px, -110px) scale(0); opacity: 0; }
        }
        @keyframes blast6 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(40px, 100px) scale(0); opacity: 0; }
        }

        .animate-blast-1 { animation: blast1 1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-blast-2 { animation: blast2 1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-blast-3 { animation: blast3 1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-blast-4 { animation: blast4 1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-blast-5 { animation: blast5 1.1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-blast-6 { animation: blast6 1.1s cubic-bezier(0.1, 0.8, 0.3, 1) forwards; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}