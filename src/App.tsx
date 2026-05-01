/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PartyPopper, Star, Sparkles, MapPin, Volume2, VolumeX, Heart } from 'lucide-react';
import { MemoryGame } from './components/MemoryGame';
import { BirthdayCake } from './components/BirthdayCake';
import { PhotoDiary } from './components/PhotoDiary';

export default function App() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const userName = 'Mengg';

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const restart = () => setCurrentStep(0);

  const toggleMute = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="min-h-screen bg-[#fdf6f0] text-[#4d3e3e] p-2 md:p-8 flex flex-col gap-3 md:gap-8 selection:bg-[#ff85a1] selection:text-white font-sans overflow-x-hidden">
      <audio ref={audioRef} loop src="Sofia the First Theme Song 👑🎶 _ @disneyjr - (64 Kbps).mp3" />

      {/* Header Stat Bar */}
      <header className="flex flex-col md:flex-row justify-between items-center bg-white/80 backdrop-blur-md p-3 md:p-6 gap-3 md:gap-6 border-2 border-[#4d3e3e] rounded-[1.2rem] md:rounded-[2rem] shadow-[4px_4px_0px_0px_rgba(77,62,62,1)] md:shadow-[6px_6px_0px_0px_rgba(77,62,62,1)] z-50">
        <div className="flex gap-3 items-center w-full md:w-auto">
          <div className="bg-[#ff85a1] text-white px-2.5 py-1 border-2 border-[#a53860] text-[9px] md:text-xs font-bold rounded-full shrink-0">LEVEL {0 + currentStep}</div>
          <div className="flex flex-col shrink min-w-0">
            <span className="text-[8px] md:text-[10px] text-[#ff85a1] uppercase font-bold tracking-widest leading-none mb-0.5">Birthday Spirit</span>
            <span className="text-lg md:text-2xl font-bold leading-tight truncate uppercase">Mengg</span>
          </div>
          <button onClick={toggleMute} className="ml-auto md:hidden w-9 h-9 flex items-center justify-center rounded-full border-2 border-[#4d3e3e] bg-white shadow-sm active:scale-95 shrink-0">
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="animate-pulse" />}
          </button>
        </div>
        
        <div className="flex items-center gap-4 md:gap-8 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-[#4d3e3e]/10 pt-2 md:pt-0">
          <div className="flex flex-col items-center flex-grow md:flex-grow-0">
            <span className="text-[7px] md:text-[10px] opacity-40 font-bold uppercase mb-0.5">Stage Progress</span>
            <div className="w-full md:w-32 h-2 bg-white border-2 border-[#4d3e3e] rounded-full overflow-hidden">
               <motion.div animate={{ width: `${(currentStep / 4) * 100}%` }} className="h-full bg-[#95d5b2]" />
            </div>
          </div>
          <button onClick={toggleMute} className="hidden md:flex w-12 h-12 items-center justify-center rounded-full border-2 border-[#4d3e3e] bg-white hover:bg-[#ff85a1] hover:text-white transition-all shadow-md active:scale-95">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="animate-pulse" />}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col items-center justify-center relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 1.05 }}
            className="w-full max-w-5xl"
          >
            {/* Step 0: Welcome */}
            {currentStep === 0 && (
              <div className="bg-white border-4 border-[#4d3e3e] p-5 md:p-12 rounded-[1.5rem] md:rounded-[3rem] shadow-[6px_6px_0px_0px_rgba(165,56,96,0.1)] text-center relative overflow-hidden">
                <div className="absolute top-2 left-4 text-[7px] md:text-[10px] font-bold opacity-30 uppercase tracking-[0.2em] md:tracking-[0.3em]"></div>
                <motion.div 
                  animate={{ y: [0, -6, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="w-28 h-28 md:w-48 md:h-48 mx-auto mb-4 md:mb-8 border-4 border-[#ff85a1] rounded-full overflow-hidden p-1.5 bg-pink-50 shadow-lg"
                >
                   <img src="src/mine.jpeg" alt="Avatar" className="w-full h-full object-cover scale-[1.6] origin-center" />
                </motion.div>
                <h1 className="text-3xl md:text-7xl font-bold text-[#a53860] mb-3 md:mb-6 italic">Welcome, Princess</h1>
                <p className="text-sm md:text-2xl opacity-70 italic max-w-xl mx-auto mb-6 md:mb-10 font-serif px-2">
                  "How r u? r u ok? najiss aneh bet gw ngmong gini. <br className="hidden md:block" /> i just make some challenge, yeah u should open it."
                </p>
                <button 
                  onClick={nextStep} 
                  className="w-full md:w-auto bg-[#ff85a1] text-white text-base md:text-xl font-bold py-3.5 md:py-5 px-10 md:px-14 rounded-full border-4 border-[#a53860] shadow-[0px_6px_0px_0px_rgba(165,56,96,1)] hover:translate-y-1 hover:shadow-[0px_4px_0px_0px_rgba(165,56,96,1)] active:translate-y-2 active:shadow-none transition-all"
                >
                  START
                </button>
                
                <div className="absolute bottom-4 right-6 flex gap-4 opacity-10">
                  <Star fill="currentColor" className="hidden md:block" />
                  <Sparkles size={30} />
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="flex flex-col gap-4">
                <div className="bg-white border-4 border-[#4d3e3e] rounded-[1.5rem] md:rounded-[2rem] min-h-[400px] md:min-h-[500px] shadow-lg overflow-hidden p-3 md:p-8 flex items-center justify-center">
                  <MemoryGame onComplete={nextStep} />
                </div>
                <div className="bg-[#95d5b2]/20 border-2 border-[#95d5b2] p-4 rounded-2xl text-center">
                  <h3 className="text-sm md:text-xl font-bold text-[#2d6a4f] uppercase tracking-widest">Challenge #1: Pasangan Princess</h3>
                  <p className="text-xs md:text-base italic opacity-60">Match the character that same. ngomong apa sih gw. intinya cari yg sama</p>
                </div>
              </div>
            )}

            {/* Step 2: Birthday Cake Journey */}
            {currentStep === 2 && (
              <div className="bg-white border-4 border-[#4d3e3e] rounded-[2rem] md:rounded-[3rem] min-h-[500px] md:min-h-[600px] shadow-xl overflow-hidden relative">
                <BirthdayCake onComplete={nextStep} />
              </div>
            )}

            {/* Step 3: Photo Diary */}
            {currentStep === 3 && (
              <div className="flex flex-col gap-6">
                <PhotoDiary onComplete={nextStep} />
                <div className="bg-[#faf3e0] border-2 border-[#4d3e3e] p-4 rounded-full text-center">
                   <p className="text-xs font-bold uppercase tracking-[0.5em] opacity-40">The Journey of Princess // 2026</p>
                </div>
              </div>
            )}

            {/* Step 4: Final Message */}
            {currentStep === 4 && (
              <div className="bg-white border-4 border-[#4d3e3e] p-8 md:p-16 text-center shadow-xl md:shadow-2xl rounded-[2rem] md:rounded-[3rem] relative">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-[#ff85a1] rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center text-white mx-auto mb-6 md:mb-8 shadow-xl -rotate-6">
                   <PartyPopper size={48} className="md:w-16 md:h-16" />
                </div>
                <h2 className="text-3xl md:text-6xl font-bold text-[#a53860] mb-6 md:mb-8 italic leading-tight">Stay Growing Up, Princess</h2>
                
                <div className="max-w-2xl mx-auto space-y-6 mb-10 md:mb-12 px-2">
                  <p className="text-lg md:text-2xl italic font-serif leading-relaxed opacity-80">
                    "i just wanna say jaga marwah lu as cewe, <br className="hidden md:block" />
                    gw ga ngelarang lu buat make celana or pashmin but i wish u stay keep ur aurat, <br className="hidden md:block" />
                    foto-foto td cmn pemanis doang senemunya gw. mls nyari. lagian ngebut sehari ini. gw salah nandain ultah lu.awalnya 1 Juni.
                    kaget gw td liat lala bikin sg. ywd lah gw kebut seharian ini. maap yh baru jd skrg. Jaga kesehatan lu. Barakallah fii umrik."
                  </p>
                  <div className="flex justify-center gap-2 md:gap-3 text-[#ff85a1]">
                    <Heart fill="currentColor" size={20} />
                    <Heart fill="currentColor" size={32} />
                    <Heart fill="currentColor" size={20} />
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch md:items-center">
                  <button onClick={restart} className="bg-[#4d3e3e] text-white py-4 px-10 rounded-full font-bold uppercase tracking-widest hover:bg-black transition-all">gmn? mw ulang lg?</button>
                  <div className="flex items-center justify-center gap-3 px-6 py-3 bg-[#fdf6f0] border-2 border-[#4d3e3e] rounded-full">
                     <MapPin size={18} className="text-[#a53860]" />
                     <span className="font-bold opacity-60 text-sm">Surga Allah</span>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="py-6 text-center text-[10px] font-bold opacity-20 uppercase tracking-[0.5em] mt-auto">
        Made by Ayeaye an engineer 
      </footer>
    </div>
  );
}

