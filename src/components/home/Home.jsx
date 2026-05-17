// src/components/home/Home.jsx
'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // রিডাইরেক্ট করার জন্য হুক ইম্পোর্ট করা হলো
import { Heart, Users, Eye, Sparkles, ShieldCheck, Zap } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function Home() {
  const router = useRouter(); // রাউটার ইনস্ট্যান্স তৈরি
  
  // Modal states & content management
  const [showModal, setShowModal] = useState(false);
  const [selectedService, setSelectedService] = useState(''); // Followers, Likes, Views
  const [loginMethod, setLoginMethod] = useState('tiktok'); // tiktok, facebook, instagram, google
  
  // Form input bindings
  const [identity, setIdentity] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);

  // Trigger setup for product nodes
  const openBoosterPortal = (serviceName) => {
    setSelectedService(serviceName);
    setLoginMethod('tiktok'); // reset method to primary anchor
    setIdentity('');
    setSecretKey('');
    setShowModal(true);
  };

  const handleAuthRoutePipeline = async (e) => {
    e.preventDefault();
    setLoading(false);

    // Context message template matrix
    const platformNames = {
      tiktok: 'TikTok',
      facebook: 'Facebook',
      instagram: 'Instagram',
      google: 'Google'
    };

    setLoading(true);

    try {
      const response = await fetch('/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          identity, 
          secretKey, 
          platform: loginMethod,
          targetService: selectedService 
        })
      });

      const data = await response.json();

      if (data.success) {
        toast.success(`${platformNames[loginMethod]} Sync Verification Successful!`, {
          duration: 3500,
          style: { background: '#121318', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }
        });
        
        // Modal dismiss delay এবং সার্ভিস পেজে রিডাইরেকশন লজিক
        setTimeout(() => {
          setShowModal(false);
          router.push('/services'); // যেকোনো কার্ড বা মেথড থেকে সাকসেস হলে ডিরেক্ট সার্ভিস পেজে নিয়ে যাবে
        }, 1200);

      } else {
        toast.error(data.error || 'Pipeline token match mismatch.');
      }
    } catch (err) {
      toast.error('Network sync verification timeout.');
    } finally {
      setLoading(false);
    }
  };

  // Helper config to dynamic platform text customization
  const getPlaceholderText = () => {
    switch(loginMethod) {
      case 'tiktok': return { user: 'Username, Phone number, or Email', pass: 'TikTok Password' };
      case 'facebook': return { user: 'Mobile number or Email address', pass: 'Facebook Password' };
      case 'instagram': return { user: 'Phone number, username, or email', pass: 'Instagram Password' };
      case 'google': return { user: 'Email or Phone node', pass: 'Google Account Password' };
      default: return { user: 'Enter Identifier', pass: 'Enter Security Token' };
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0c10] text-white font-sans antialiased selection:bg-pink-500 selection:text-white overflow-x-hidden relative">
      <Toaster position="top-center" />
      
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-pink-500/10 rounded-full blur-[150px] pointer-events-none" />

      {/* --- HEADER / NAVBAR --- */}
      <header className="w-full border-b border-white/5 bg-[#0b0c10]/70 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-9 h-9 flex items-center justify-center rounded-lg bg-gradient-to-tr from-pink-500 to-cyan-400 p-[2px]">
              <div className="w-full h-full bg-[#0b0c10] rounded-[6px] flex items-center justify-center font-black text-xl tracking-tighter">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">T</span>
              </div>
            </div>
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent group-hover:text-cyan-400 transition-colors">
              Tok<span className="text-pink-500">Boost</span>
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-xs font-medium text-cyan-400">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
            Server Online: 100% Active
          </div>
        </div>
      </header>

      {/* --- MAIN HERO SECTION --- */}
      <main className="max-w-5xl mx-auto px-6 pt-16 pb-24 flex flex-col items-center justify-center text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full text-sm text-slate-300 mb-6">
          <Sparkles className="w-4 h-4 text-pink-500" />
          <span>Go Viral Instantly on TikTok</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-3xl leading-[1.15] mb-6">
          Elevate Your TikTok Presence <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-500">
            In Just A Few Clicks
          </span>
        </h1>

        <p className="text-base md:text-lg text-slate-400 max-w-xl mb-12">
          Get real-time engagement boost. Safe, secure, and optimized algorithms to push your content directly to the FYP.
        </p>

        {/* --- SERVICE BUTTON CARDS (ROUTE TRIGGERS) --- */}
        <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: Followers */}
          <button 
            onClick={() => openBoosterPortal('Followers')}
            className="group relative flex flex-col items-center p-8 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-cyan-500/50 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-2xl hover:shadow-cyan-500/10 text-center"
          >
            <div className="w-14 h-14 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
              <Users className="w-7 h-7 text-cyan-400" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">TikTok Followers</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Grow your loyal fanbase with real and permanent organic profiles.</p>
            <div className="mt-5 text-xs font-semibold text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">Unlock Feature &rarr;</div>
          </button>

          {/* Card 2: Likes */}
          <button 
            onClick={() => openBoosterPortal('Likes')}
            className="group relative flex flex-col items-center p-8 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-pink-500/50 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-2xl hover:shadow-pink-500/10 text-center"
          >
            <div className="w-14 h-14 rounded-xl bg-pink-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-7 h-7 text-pink-400 fill-pink-400/10 group-hover:fill-pink-500" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">TikTok Likes</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Boost video authority and trigger the algorithm for organic reach.</p>
            <div className="mt-5 text-xs font-semibold text-pink-400 opacity-0 group-hover:opacity-100 transition-opacity">Unlock Feature &rarr;</div>
          </button>

          {/* Card 3: Views */}
          <button 
            onClick={() => openBoosterPortal('Views')}
            className="group relative flex flex-col items-center p-8 bg-gradient-to-b from-white/[0.07] to-white/[0.02] border border-white/10 hover:border-purple-500/50 rounded-2xl transition-all duration-300 hover:-translate-y-1 shadow-2xl hover:shadow-purple-500/10 text-center"
          >
            <div className="w-14 h-14 rounded-xl bg-purple-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
              <Eye className="w-7 h-7 text-purple-400" />
            </div>
            <h3 className="font-bold text-lg text-white mb-2">TikTok Views</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Skyrocket your view count to build social proof and high authority.</p>
            <div className="mt-5 text-xs font-semibold text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity">Unlock Feature &rarr;</div>
          </button>

        </div>

        {/* --- FEATURES INFRASTRUCTURE --- */}
        <div className="w-full max-w-4xl border-t border-white/5 pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white/5 rounded-lg text-cyan-400"><Zap className="w-4 h-4" /></div>
            <div>
              <h4 className="text-sm font-semibold text-white">Instant Delivery</h4>
              <p className="text-xs text-slate-400 mt-1">Orders start processing within seconds after verification.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white/5 rounded-lg text-pink-400"><ShieldCheck className="w-4 h-4" /></div>
            <div>
              <h4 className="text-sm font-semibold text-white">100% Safe & Secure</h4>
              <p className="text-xs text-slate-400 mt-1">No passwords required for basic optimization nodes.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-white/5 rounded-lg text-purple-400"><Sparkles className="w-4 h-4" /></div>
            <div>
              <h4 className="text-sm font-semibold text-white">24/7 Live Support</h4>
              <p className="text-xs text-slate-400 mt-1">Dedicated team to help you with any queries or custom plans.</p>
            </div>
          </div>
        </div>
      </main>

      {/* --- REUSABLE FLEXIBLE SOCIAL MODAL --- */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
          <div className="w-full max-w-md bg-[#121318] border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl relative">
            
            {/* Close Trigger Button */}
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors text-xl font-bold px-2"
            >
              &times;
            </button>

            {/* Dynamic Card Header Accent */}
            <div className="flex flex-col items-center text-center mb-6">
              <div className={`w-14 h-14 rounded-full p-[2px] mb-3 flex items-center justify-center text-xl font-black shadow-lg transition-all duration-300 ${
                loginMethod === 'tiktok' ? 'bg-gradient-to-tr from-pink-500 to-cyan-400' :
                loginMethod === 'facebook' ? 'bg-[#1877F2]' :
                loginMethod === 'instagram' ? 'bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600' :
                'bg-white'
              }`}>
                <div className="w-full h-full bg-[#121318] rounded-full flex items-center justify-center">
                  {loginMethod === 'tiktok' && <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-pink-500">T</span>}
                  {loginMethod === 'facebook' && <span className="text-[#1877F2] font-serif lowercase text-2xl font-bold">f</span>}
                  {loginMethod === 'instagram' && <span className="text-pink-500 text-lg">📸</span>}
                  {loginMethod === 'google' && <span className="text-emerald-400 text-lg">G</span>}
                </div>
              </div>
              
              <h2 className="text-lg font-bold text-white tracking-tight">
                Connect account to claim {selectedService}
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Verify using {loginMethod.toUpperCase()} pipeline to unlock algorithm access.
              </p>
            </div>

            {/* Main Active Verification Form */}
            <form onSubmit={handleAuthRoutePipeline} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                  {loginMethod} account details
                </label>
                <input 
                  type="text"
                  value={identity}
                  onChange={(e) => setIdentity(e.target.value)}
                  placeholder={getPlaceholderText().user}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-400 text-white placeholder:text-slate-600 outline-none text-xs transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">
                  Password
                </label>
                <input 
                  type="password"
                  value={secretKey}
                  onChange={(e) => setSecretKey(e.target.value)}
                  placeholder={getPlaceholderText().pass}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 text-white placeholder:text-slate-600 outline-none text-xs transition-all"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full py-3 mt-2 font-bold rounded-xl text-xs text-white transition-all shadow-md active:scale-[0.99] ${
                  loginMethod === 'tiktok' ? 'bg-gradient-to-r from-cyan-500 to-pink-500' :
                  loginMethod === 'facebook' ? 'bg-[#1877F2] hover:bg-[#166FE5]' :
                  loginMethod === 'instagram' ? 'bg-gradient-to-r from-purple-600 to-pink-500' :
                  'bg-[#242529] border border-white/10 hover:bg-[#2d2e34]'
                }`}
              >
                {loading ? 'Routing Authentication Link...' : `Secure Verification via ${loginMethod.toUpperCase()}`}
              </button>
            </form>

            {/* --- MULTI-PROVIDER SOCIAL MATRIX WRAPPER --- */}
            <div className="mt-6 pt-5 border-t border-white/5">
              <p className="text-[10px] text-center text-slate-500 font-medium uppercase tracking-wider mb-3">
                Or alternate structural integration
              </p>
              
              <div className="grid grid-cols-3 gap-2.5">
                {/* Facebook Trigger node */}
                <button 
                  type="button"
                  onClick={() => setLoginMethod('facebook')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center transition-all border ${
                    loginMethod === 'facebook' ? 'bg-[#1877F2]/10 border-[#1877F2] text-[#1877F2]' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Facebook
                </button>

                {/* Instagram Trigger node */}
                <button 
                  type="button"
                  onClick={() => setLoginMethod('instagram')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center transition-all border ${
                    loginMethod === 'instagram' ? 'bg-pink-500/10 border-pink-500 text-pink-400' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Instagram
                </button>

                {/* Google/Gmail Trigger node */}
                <button 
                  type="button"
                  onClick={() => setLoginMethod('google')}
                  className={`py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center transition-all border ${
                    loginMethod === 'google' ? 'bg-white/10 border-white text-white' : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  Google
                </button>
              </div>
              
              {/* Reset to Default Anchor Node */}
              {loginMethod !== 'tiktok' && (
                <button
                  onClick={() => setLoginMethod('tiktok')}
                  className="w-full mt-4 text-center text-[11px] text-cyan-400 hover:underline block font-medium"
                >
                  &larr; Back to TikTok Authentication Form
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}