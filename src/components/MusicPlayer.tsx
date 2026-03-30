import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useEffect, useRef, useState } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "NEURAL_NETWORK_LULLABY.WAV",
    artist: "AI_GEN_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "CYBERNETIC_DREAMSCAPE.FLAC",
    artist: "AI_GEN_02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "GHOST_IN_THE_MACHINE.MP3",
    artist: "AI_GEN_03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (isPlaying) {
      setError(null);
      audioRef.current?.play().catch(e => {
        console.error("Audio playback failed:", e);
        setError("ERR_PLAYBACK_FAILED");
        setIsPlaying(false);
      });
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleAudioError = () => {
    setError("ERR_AUDIO_STREAM_LOST");
    setIsPlaying(false);
  };

  return (
    <div className="w-full border-2 border-[var(--color-magenta-glitch)] bg-black/60 backdrop-blur-md p-4 shadow-[0_0_15px_var(--color-magenta-glitch)] flex flex-col">
      <div className="flex justify-between items-start mb-4 border-b border-[var(--color-magenta-glitch)] pb-2">
        <div className="text-[10px] uppercase tracking-widest opacity-70">
          AUDIO_SUBSYSTEM_v2.4
        </div>
        <div className="text-[10px] uppercase tracking-widest text-[var(--color-cyan-glitch)] animate-pulse">
          {isPlaying ? 'PLAYING' : 'IDLE'}
        </div>
      </div>

      <motion.div 
        key={currentTrack.id}
        initial={{ opacity: 0, x: -10, filter: 'blur(4px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        className="flex-1 flex flex-col justify-center mb-6"
      >
        {error ? (
          <div className="text-xs text-red-500 animate-pulse mb-1 glitch-text" data-text={error}>
            {error}
          </div>
        ) : (
          <h3 className="text-sm text-[var(--color-cyan-glitch)] mb-1 truncate glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
        )}
        <p className="text-[10px] opacity-60 uppercase tracking-widest">
          BY: {currentTrack.artist}
        </p>
      </motion.div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 mb-4 relative overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-[var(--color-magenta-glitch)] shadow-[0_0_5px_var(--color-magenta-glitch)] transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <button 
          onClick={toggleMute}
          className="p-2 text-[var(--color-cyan-glitch)] hover:text-white transition-colors"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        <div className="flex items-center gap-4">
          <button 
            onClick={handlePrev}
            className="p-2 text-[var(--color-magenta-glitch)] hover:text-white transition-colors"
          >
            <SkipBack size={20} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-3 border border-[var(--color-cyan-glitch)] text-[var(--color-cyan-glitch)] hover:bg-[var(--color-cyan-glitch)] hover:text-black transition-colors shadow-[0_0_10px_var(--color-cyan-glitch)] rounded-sm"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          
          <button 
            onClick={handleNext}
            className="p-2 text-[var(--color-magenta-glitch)] hover:text-white transition-colors"
          >
            <SkipForward size={20} />
          </button>
        </div>

        <div className="text-[8px] opacity-50">
          TRK {currentTrackIndex + 1}/{TRACKS.length}
        </div>
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
        onError={handleAudioError}
      />
    </div>
  );
}
