import React from "react";
import MusicPlayer from "./components/MusicPlayer";
import SnakeGame from "./components/SnakeGame";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050510] relative flex items-center justify-center p-4 md:p-8">
      {/* Background neon grid effect */}
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
        style={{ backgroundPosition: "center center" }}
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(rgba(255,0,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"
        style={{ backgroundPosition: "20px 20px" }}
      />

      {/* Center ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center lg:items-start justify-center max-w-6xl w-full">
        {/* Left/Game Section */}
        <div className="flex-1 flex justify-center lg:justify-end w-full">
          <SnakeGame />
        </div>

        {/* Right/Info Section */}
        <div className="w-full max-w-md lg:w-96 flex flex-col gap-6 justify-start">
          <div className="text-center lg:text-left mb-4">
            <h1 className="text-5xl lg:text-6xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-neon-blue via-pink-400 to-neon-pink drop-shadow-[0_0_15px_rgba(0,255,255,0.5)]">
              NEON REBOOT
            </h1>
            <p className="text-neon-pink/70 font-mono tracking-[0.3em] uppercase text-xs mt-3">
              System Interface v2.4
            </p>
          </div>

          <MusicPlayer />

          <div className="mt-4 bg-black/40 border border-neon-blue/20 p-6 rounded-xl backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <h3 className="text-neon-blue font-mono tracking-widest text-sm mb-4 font-bold">
              SYSTEM_LOGs //
            </h3>
            <ul className="text-neon-green font-mono text-xs space-y-2 opacity-80">
              <li className="animate-pulse">
                &gt; INITIATING NEON PROTOCOL...
              </li>
              <li>&gt; LOADING AUDIO MODULES... [OK]</li>
              <li>&gt; CONNECTING TO MAINFRAME... [OK]</li>
              <li>&gt; AWAITING USER COMMAND...</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
