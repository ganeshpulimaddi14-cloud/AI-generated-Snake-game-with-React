import { motion } from 'motion/react';
import React from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import TerminalOutput from './components/TerminalOutput';

export default function App() {
  return (
    <motion.div 
      initial={{ opacity: 0, filter: 'contrast(300%) hue-rotate(90deg)' }}
      animate={{ opacity: 1, filter: 'contrast(100%) hue-rotate(0deg)' }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="min-h-screen w-full flex flex-col p-4 md:p-8 relative"
    >
      <div className="static-noise"></div>
      
      {/* Header */}
      <header className="w-full flex justify-between items-end mb-8 border-b-2 border-[var(--color-cyan-glitch)] pb-4 z-10">
        <h1 className="text-3xl md:text-5xl font-bold glitch-text" data-text="NEON_SERPENT_OS">
          NEON_SERPENT_OS
        </h1>
        <div className="text-xs md:text-sm text-[var(--color-magenta-glitch)] opacity-80 uppercase tracking-widest text-right">
          <div>SYS.VERSION: 9.9.9</div>
          <div className="animate-pulse">STATUS: COMPROMISED</div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 z-10">
        
        {/* Left Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-8 h-full">
          <MusicPlayer />
          <div className="flex-1 min-h-[200px]">
            <TerminalOutput />
          </div>
        </aside>

        {/* Center Game Area */}
        <section className="lg:col-span-6 h-[60vh] lg:h-auto min-h-[400px] flex items-center justify-center relative">
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[var(--color-cyan-glitch)] opacity-50" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[var(--color-cyan-glitch)] opacity-50" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[var(--color-cyan-glitch)] opacity-50" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[var(--color-cyan-glitch)] opacity-50" />
          
          <SnakeGame />
        </section>

        {/* Right Sidebar */}
        <aside className="lg:col-span-3 flex flex-col gap-8 h-full">
          <div className="w-full border-2 border-white/20 bg-black/60 p-4 relative overflow-hidden">
            <div className="text-[10px] text-[var(--color-cyan-glitch)] mb-4 border-b border-white/20 pb-2 uppercase tracking-widest">
              SYSTEM_DIAGNOSTICS
            </div>
            
            <div className="space-y-4 text-xs opacity-70">
              <div className="flex justify-between">
                <span>CPU_LOAD:</span>
                <span className="text-[var(--color-magenta-glitch)] animate-pulse">99.9%</span>
              </div>
              <div className="flex justify-between">
                <span>MEM_USAGE:</span>
                <span>ERR_OVERFLOW</span>
              </div>
              <div className="flex justify-between">
                <span>NET_UPLINK:</span>
                <span className="text-[var(--color-cyan-glitch)]">SEVERED</span>
              </div>
              <div className="flex justify-between">
                <span>THREAT_LVL:</span>
                <span className="text-red-500 glitch-text" data-text="CRITICAL">CRITICAL</span>
              </div>
            </div>

            {/* Decorative barcode */}
            <div className="mt-8 flex gap-1 h-12 opacity-30">
              {Array.from({ length: 20 }).map((_, i) => (
                <div 
                  key={i} 
                  className="bg-white h-full" 
                  style={{ width: `${Math.random() * 4 + 1}px` }}
                />
              ))}
            </div>
          </div>
        </aside>

      </main>
    </motion.div>
  );
}
