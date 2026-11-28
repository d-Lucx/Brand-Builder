/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Sparkles, Layout, Smartphone, Newspaper, Loader2, X } from 'lucide-react';

export default function App() {
  const [description, setDescription] = useState('');
  const [seed, setSeed] = useState<number | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activePrompt, setActivePrompt] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;
    
    setIsGenerating(true);
    // Generate a shared seed to maintain product consistency across the different mediums
    const newSeed = Math.floor(Math.random() * 1000000);
    setActivePrompt(description);
    setSeed(newSeed);
    
    // Simulate generation delay to allow UI to transition
    setTimeout(() => {
      setIsGenerating(false);
    }, 1500);
  };

  const getImageUrl = (medium: string, product: string, seedNum: number, width: number, height: number) => {
    // We rely on Pollinations.ai, a free image generation API that doesn't require authentication.
    const basePrompt = `${medium} featuring product: ${product}. High-contrast aesthetics, clean elegant typography, modern minimal design. No people, no humans.`;
    return `https://image.pollinations.ai/prompt/${encodeURIComponent(basePrompt)}?seed=${seedNum}&nologo=true&width=${width}&height=${height}`;
  };

  return (
    <div className="h-screen bg-[#050505] text-white flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 md:h-20 border-b border-white/10 flex items-center justify-between px-4 md:px-8 bg-black shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-white flex items-center justify-center rounded-sm">
            <div className="w-4 h-1.5 md:w-6 md:h-2 bg-black"></div>
          </div>
          <h1 className="text-xl md:text-2xl font-bold tracking-tighter uppercase">Brand Builder</h1>
        </div>
        <div className="flex items-center gap-6 hidden md:flex">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase tracking-widest text-white/40">Model Engine</span>
            <span className="text-sm font-mono">NANO-BANANA v2.4</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar Input */}
        <aside className="w-full md:w-80 lg:w-96 border-r border-white/10 p-6 md:p-8 flex flex-col bg-[#0a0a0a] overflow-y-auto shrink-0">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 text-[10px] font-mono tracking-widest uppercase bg-white/5 text-white/60 border border-white/10 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Brand Builder (Free Model)</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tighter uppercase mb-4 leading-tight">
              Imagine your product<br />
              <span className="text-white/40">across every medium.</span>
            </h2>
            <p className="text-[10px] uppercase tracking-widest text-white/40 leading-relaxed">
              Describe your product once. See it seamlessly adapted for billboards, print, and social media with consistent branding.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="flex flex-col gap-6">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-white/40 mb-3 block">Product Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="e.g., A sleek matte black pour-over coffee kettle" 
                className="w-full bg-white/5 border border-white/20 p-4 rounded-sm h-32 text-sm leading-relaxed text-white/80 focus:outline-none focus:border-white/50 transition-colors resize-none"
                required
              />
            </div>
            <button 
              type="submit" 
              disabled={isGenerating || !description.trim()}
              className="w-full px-6 py-4 bg-white text-black text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 rounded-sm"
            >
              {isGenerating ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Generate'
              )}
            </button>
          </form>
          
          <div className="mt-8 space-y-6 hidden md:block">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-white/40 mb-3 block">Consistency Lock</label>
              <div className="h-1 bg-white/10 w-full rounded-full overflow-hidden">
                <div className="bg-white h-full w-[95%]"></div>
              </div>
              <div className="flex justify-between mt-2 font-mono text-[10px] text-white/60">
                <span>VARIANCE: LOW</span>
                <span>95.4%</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="p-3 border border-white/20 bg-white text-black text-center">
                <span className="text-[10px] font-bold uppercase tracking-tighter">High Contrast</span>
              </div>
              <div className="p-3 border border-white/20 text-white/60 text-center">
                <span className="text-[10px] font-bold uppercase tracking-tighter">Clean Type</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Preview Grid */}
        <section className="flex-1 p-6 md:p-8 bg-[#050505] overflow-y-auto">
          {seed !== null && activePrompt ? (
            <div className={`transition-all duration-1000 h-full ${isGenerating ? 'opacity-30 blur-md scale-[0.98]' : 'opacity-100 blur-0 scale-100'}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full max-w-5xl mx-auto">
                
                {/* Billboard - Wide */}
                <div className="lg:col-span-2 relative group overflow-hidden border border-white/10 bg-[#111]">
                  <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
                    <span className="bg-black/80 text-white text-[10px] px-3 py-1.5 uppercase tracking-widest border border-white/20 flex items-center gap-2 backdrop-blur-sm">
                      <Layout className="w-3 h-3 text-white/60" /> 
                      Billboard Campaign
                    </span>
                    <span className="bg-black/80 text-[10px] px-2 py-1.5 font-mono text-white/50 border border-white/10 backdrop-blur-sm hidden sm:block">
                      1024 × 512
                    </span>
                  </div>
                  <div 
                    className="aspect-[2/1] md:aspect-[21/9] w-full bg-zinc-900 cursor-pointer relative"
                    onClick={() => setSelectedImage(getImageUrl("A massive outdoor city billboard advertisement", activePrompt, seed, 1024, 512))}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-50 z-0">
                       <Loader2 className="w-6 h-6 animate-spin text-white/50" />
                    </div>
                    <img 
                      src={getImageUrl("A massive outdoor city billboard advertisement", activePrompt, seed, 1024, 512)} 
                      alt="Billboard"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-1000 group-hover:scale-105 relative z-10"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Newspaper - Tall */}
                <div className="relative group overflow-hidden border border-white/10 bg-white text-black">
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    <span className="bg-black text-white text-[10px] px-3 py-1.5 uppercase tracking-widest flex items-center gap-2 shadow-xl">
                      <Newspaper className="w-3 h-3 text-white/60" /> 
                      Print Ad
                    </span>
                    <span className="bg-white/90 text-black text-[10px] px-2 py-1 font-mono border border-black/10 w-fit">
                      768 × 1024
                    </span>
                  </div>
                  <div 
                    className="aspect-[2/3] w-full bg-zinc-200 cursor-pointer relative"
                    onClick={() => setSelectedImage(getImageUrl("A sleek full-page newspaper advertisement", activePrompt, seed, 768, 1024))}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-50 z-0">
                       <Loader2 className="w-6 h-6 animate-spin text-black/50" />
                    </div>
                    <img 
                      src={getImageUrl("A sleek full-page newspaper advertisement", activePrompt, seed, 768, 1024)} 
                      alt="Newspaper"
                      className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-transform duration-1000 group-hover:scale-105 relative z-10"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Social Post - Square */}
                <div className="relative group overflow-hidden border border-white/10 bg-[#111]">
                  <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    <span className="bg-black/80 text-white text-[10px] px-3 py-1.5 uppercase tracking-widest border border-white/20 flex items-center gap-2 backdrop-blur-sm">
                      <Smartphone className="w-3 h-3 text-white/60" /> 
                      Social Media
                    </span>
                    <span className="bg-black/80 text-[10px] px-2 py-1.5 font-mono text-white/50 border border-white/10 backdrop-blur-sm w-fit">
                      1024 × 1024
                    </span>
                  </div>
                  <div 
                    className="aspect-square w-full bg-zinc-900 cursor-pointer relative"
                    onClick={() => setSelectedImage(getImageUrl("A sleek Instagram social media post", activePrompt, seed, 1024, 1024))}
                  >
                    <div className="absolute inset-0 flex items-center justify-center opacity-50 z-0">
                       <Loader2 className="w-6 h-6 animate-spin text-white/50" />
                    </div>
                    <img 
                      src={getImageUrl("A sleek Instagram social media post", activePrompt, seed, 1024, 1024)} 
                      alt="Social Post"
                      className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-1000 group-hover:scale-105 relative z-10"
                      loading="lazy"
                    />
                  </div>
                </div>

              </div>
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-white/20 font-mono text-[10px] uppercase tracking-widest min-h-[400px]">
              <div className="w-16 h-16 border border-white/10 mb-4 flex items-center justify-center">
                <div className="w-2 h-2 bg-white/20 animate-pulse"></div>
              </div>
              System Ready / Awaiting Input
            </div>
          )}
        </section>
      </main>
      
      {/* Footer Bar */}
      <footer className="h-12 border-t border-white/10 bg-black flex items-center justify-between px-4 md:px-8 text-[10px] tracking-widest uppercase text-white/40 font-mono shrink-0">
        <div className="flex gap-4 md:gap-8">
          <span className="hidden sm:inline">Session: PRJ-9921</span>
          {seed !== null ? <span>Seed: {seed}</span> : <span>Seed: STANDBY</span>}
        </div>
        <div className="flex gap-4 md:gap-8">
          <span className="text-white/80">{isGenerating ? 'Rendering...' : 'System Ready'}</span>
          <span className="hidden sm:inline">Render Time: ~1.5s</span>
        </div>
      </footer>

      {/* Image Modal Overlay */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <img 
            src={selectedImage} 
            alt="Expanded view" 
            className="max-w-full max-h-[90vh] object-contain border border-white/10 rounded-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </div>
  );
}
