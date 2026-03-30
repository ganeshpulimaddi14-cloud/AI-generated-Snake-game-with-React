import { motion } from 'motion/react';
import React, { useEffect, useState } from 'react';

const BOOT_SEQUENCE = [
  "> INITIALIZING CORE SYSTEMS...",
  "> LOADING NEURAL AUDIO DRIVERS... OK",
  "> ESTABLISHING CONNECTION TO MAINFRAME... OK",
  "> WARNING: UNAUTHORIZED ACCESS DETECTED",
  "> DEPLOYING COUNTERMEASURE: SERPENT_PROTOCOL",
  "> AWAITING USER INPUT..."
];

export default function TerminalOutput() {
  const [lines, setLines] = useState<string[]>([]);

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < BOOT_SEQUENCE.length) {
        const lineToPush = BOOT_SEQUENCE[currentLine];
        setLines(prev => [...prev, lineToPush]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full border-2 border-white/20 bg-black/80 p-4 font-mono text-[10px] overflow-hidden relative flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10" />
      
      <div className="text-[var(--color-cyan-glitch)] mb-2 border-b border-white/20 pb-1">
        TERMINAL_LOG_OUTPUT
      </div>
      
      <div className="flex-1 overflow-y-auto flex flex-col justify-end gap-1 opacity-80 z-20">
        {lines.map((line, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className={line?.includes("WARNING") ? "text-[var(--color-magenta-glitch)]" : line?.includes("AWAITING") ? "text-[var(--color-cyan-glitch)] animate-pulse" : "text-white/50"}
          >
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
