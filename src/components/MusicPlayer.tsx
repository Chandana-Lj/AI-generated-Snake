import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music2, Volume2 } from 'lucide-react';
import { Track } from '../types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Neon Nights',
    artist: 'AI Synthwave',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/neon1/400/400'
  },
  {
    id: '2',
    title: 'Cyber Pulse',
    artist: 'Digital Dreams',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon2/400/400'
  },
  {
    id: '3',
    title: 'Electric Snake',
    artist: 'Arcade Master',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/neon3/400/400'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Playback blocked", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-[400px] bg-black border-2 border-cyan p-6 flex flex-col gap-4 sharp-shadow-cyan relative">
      <div className="absolute top-0 right-0 bg-cyan text-black font-pixel text-[8px] px-2 py-1">
        AUDIO_SYS_v1.0
      </div>
      <div className="flex items-center gap-4 mt-2">
        <div className="relative w-20 h-20 overflow-hidden border-2 border-magenta">
          <img 
            src={currentTrack.cover} 
            alt={currentTrack.title} 
            className={`w-full h-full object-cover grayscale contrast-150 ${isPlaying ? 'animate-pulse' : ''}`}
            referrerPolicy="no-referrer"
          />
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-magenta/20 mix-blend-overlay">
              <Music2 className="text-cyan animate-bounce" size={24} />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-pixel text-cyan truncate glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
          <p className="text-sm text-magenta truncate font-term">&gt; {currentTrack.artist}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-2 w-full border border-cyan bg-black p-0.5">
          <div 
            className="h-full bg-magenta transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between text-[10px] font-pixel text-cyan uppercase">
          <span className={isPlaying ? 'animate-pulse' : ''}>{isPlaying ? 'DATA_STREAM_ACTIVE' : 'STREAM_HALTED'}</span>
          <div className="flex items-center gap-1">
            <Volume2 size={12} />
            <span>VOL_MAX</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-8 mt-4">
        <button 
          onClick={handlePrev}
          className="text-cyan hover:text-magenta transition-colors"
        >
          <SkipBack size={28} fill="currentColor" />
        </button>
        
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-16 h-16 border-4 border-magenta flex items-center justify-center text-magenta hover:bg-magenta hover:text-black transition-colors sharp-shadow-magenta"
        >
          {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </button>

        <button 
          onClick={handleNext}
          className="text-cyan hover:text-magenta transition-colors"
        >
          <SkipForward size={28} fill="currentColor" />
        </button>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
}
