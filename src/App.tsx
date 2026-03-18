import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center p-4 relative overflow-hidden font-term text-cyan screen-tear">
      {/* Glitch overlays */}
      <div className="bg-static" />
      <div className="scanlines" />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.1 }}
        className="z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-6xl relative"
      >
        {/* Left Side: Info / Branding */}
        <div className="hidden lg:flex flex-col gap-6 w-64 border-l-4 border-magenta pl-4 py-2 bg-magenta/10">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-pixel text-cyan glitch-text" data-text="SYS.CRASH">
              SYS.CRASH
            </h1>
            <h2 className="text-xl font-pixel text-magenta glitch-text" data-text="PROTOCOL_0x9">
              PROTOCOL_0x9
            </h2>
          </div>
          <p className="text-lg text-cyan/80 leading-relaxed mt-4">
            &gt; INITIATING NEURAL LINK...<br/>
            &gt; OVERRIDE: ACCEPTED<br/>
            &gt; CORRUPTION LEVEL: 89%
          </p>
          <div className="space-y-2 mt-8">
            <div className="flex justify-between text-sm text-magenta">
              <span>MEM_DUMP</span>
              <span className="animate-pulse">ERR_0x00</span>
            </div>
            <div className="h-4 w-full border-2 border-cyan p-0.5">
              <div className="h-full w-[89%] bg-magenta animate-pulse" />
            </div>
          </div>
        </div>

        {/* Center: Snake Game */}
        <div className="flex flex-col items-center border-4 border-cyan p-2 bg-black sharp-shadow-magenta">
          <SnakeGame />
        </div>

        {/* Right Side: Music Player */}
        <div className="flex flex-col items-center lg:items-end gap-8">
          <MusicPlayer />
          
          <div className="hidden lg:block w-full max-w-[400px] border-2 border-magenta bg-black p-4 sharp-shadow-cyan">
            <h4 className="text-lg font-pixel text-cyan mb-3">&gt;_TERMINAL</h4>
            <div className="space-y-1 text-sm text-magenta">
              <p className="animate-pulse">&gt; AUDIO_DECODER_FAULT</p>
              <p>&gt; SECTOR_7_COMPROMISED</p>
              <p>&gt; AWAITING_INPUT_</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Decoration */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-50 pointer-events-none z-20">
        <div className="flex gap-4 items-center text-magenta">
          <div className="h-[2px] w-12 bg-magenta" />
          <span className="text-sm font-pixel tracking-widest uppercase">UNAUTHORIZED_ACCESS</span>
          <div className="h-[2px] w-12 bg-magenta" />
        </div>
      </div>
    </div>
  );
}
