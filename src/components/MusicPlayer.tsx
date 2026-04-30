import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from "lucide-react";

const TRACKS = [
  {
    id: 1,
    title: "Neon Overdrive (AI Gen)",
    artist: "Synth Mind",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: 2,
    title: "Cybernetic Dreams (AI Gen)",
    artist: "Neural Net",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: 3,
    title: "Synthwave Protocol (AI Gen)",
    artist: "Algorithm X",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current
          .play()
          .catch((e) => console.error("Playback prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
      setProgress(value);
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="h-24 glass rounded-3xl flex items-center px-8 justify-between w-full">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="flex items-center gap-4 w-[30%]">
        <div className="w-12 h-12 rounded-full border-2 border-cyan-400 p-1 flex-shrink-0">
          <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
             <Music className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold truncate">{currentTrack.title}</div>
          <div className="text-[10px] text-cyan-400 font-mono truncate">
            {currentTrack.artist}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8 justify-center w-[40%] flex-shrink-0">
        <button
          onClick={prevTrack}
          className="text-slate-400 hover:text-white transition-all"
        >
          <SkipBack className="w-5 h-5" />
        </button>

        <button
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-fuchsia-500 flex items-center justify-center text-white shadow-lg neon-border-fuchsia hover:scale-105 transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 fill-current" />
          ) : (
            <Play className="w-6 h-6 fill-current ml-1" />
          )}
        </button>

        <button
          onClick={nextTrack}
          className="text-slate-400 hover:text-white transition-all"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>

      <div className="w-[30%] flex justify-end items-center gap-4 group">
        <div className="w-full max-w-[140px] relative flex shadow-none items-center h-4">
          <div className="absolute w-full h-1.5 bg-slate-800 rounded-full overflow-hidden pointer-events-none">
             <div className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] pointer-events-none transition-all duration-100" style={{ width: `${progress || 0}%` }}></div>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={progress || 0}
            onChange={handleSeek}
            className="w-full h-1.5 appearance-none bg-transparent cursor-pointer relative z-10 
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 
              [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:rounded-full 
              [&::-webkit-slider-thumb]:shadow-[0_0_10px_#22d3ee] [&::-webkit-slider-thumb]:opacity-0 group-hover:[&::-webkit-slider-thumb]:opacity-100 transition-opacity"
          />
        </div>
        <button className="text-slate-400 hover:text-white transition-colors">
          <Volume2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
