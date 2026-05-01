import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export function BirthdayCake({ onComplete }: { onComplete: () => void }) {
  const [currentCake, setCurrentCake] = useState(1);
  const totalCakes = 19;
  const [isBlown, setIsBlown] = useState(false);

  const triggerConfetti = useCallback(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  const handleBlow = () => {
    if (isBlown) return;
    setIsBlown(true);
    
    // Mini confetti for each blow
    confetti({
      particleCount: 40,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffffff', '#ffb7c5', '#ff85a1']
    });

    setTimeout(() => {
      if (currentCake < totalCakes) {
        setCurrentCake(prev => prev + 1);
        setIsBlown(false);
      } else {
        triggerConfetti();
        setTimeout(onComplete, 3500);
      }
    }, 1200);
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center bg-[#ffeef2] min-h-[500px] md:min-h-[700px] relative overflow-hidden p-6 py-20">
      {/* Background Year Indicator - Subtle & Large */}
      <div className="absolute inset-0 flex items-center justify-center text-pink-200/10 text-[18rem] md:text-[30rem] font-bold font-display pointer-events-none select-none z-0">
        {currentCake}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentCake}
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 1.1, y: -30 }}
          transition={{ type: "spring", damping: 25, stiffness: 120 }}
          className="flex flex-col items-center justify-center z-10 w-full"
        >
          {/* Cute Symmetric Tiered Cake Container */}
          <div className="relative mb-24 cursor-pointer group scale-90 md:scale-100" onClick={handleBlow}>
            
            {/* The Single Candle - Now sitting on the cake tier */}
            <div className="absolute -top-[90px] left-1/2 -translate-x-1/2 z-50 flex flex-col items-center">
              <AnimatePresence>
                {!isBlown && (
                  <motion.div
                    exit={{ opacity: 0, scale: 0, y: -40 }}
                    transition={{ duration: 0.8, ease: "anticipate" }}
                    className="relative mb-2 flex flex-col items-center"
                  >
                    {/* Multi-layered Elegant Fire */}
                    <div className="relative w-3 h-10">
                      {[1, 2, 3].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ 
                            translateY: [-2, -18, -2],
                            scale: [1, 0.7, 1],
                            opacity: [0.9, 0.4, 0.9]
                          }}
                          transition={{ 
                            duration: 0.5 + (i * 0.2), 
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute inset-0 rounded-full blur-[2px]"
                          style={{ 
                            backgroundColor: i === 1 ? '#fff9e6' : i === 2 ? '#ffcc33' : '#ff6600',
                            boxShadow: '0 0 20px 8px rgba(255, 200, 50, 0.4)' 
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Minimalist Candle Stick */}
              <div className="w-3.5 h-16 bg-white rounded-full shadow-inner ring-2 ring-pink-100/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(255,182,197,0.3)_6px,rgba(255,182,197,0.3)_12px)]" />
              </div>
            </div>

            {/* TWO-TIERED CAKE BODY */}
            <div className="relative flex flex-col items-center">
              
              {/* TOP TIER (Smaller) */}
              <div className="relative z-30 flex flex-col items-center">
                {/* Top Frosting Surface */}
                <div className="w-[140px] h-[50px] bg-white rounded-[100%] shadow-[0_4px_0_0_#f0f0f0] relative z-10 flex items-center justify-center">
                   {/* Strawberry on top */}
                   <div className="w-5 h-7 bg-red-500 rounded-[40%_40%_50%_50%] shadow-inner relative transform -rotate-12">
                      <div className="absolute top-1 left-1 w-0.5 h-0.5 bg-yellow-200 rounded-full opacity-60" />
                      <div className="absolute top-3 left-3 w-0.5 h-0.5 bg-yellow-200 rounded-full opacity-60" />
                   </div>
                </div>

                {/* Frosting Drips Top Tier */}
                <div className="absolute top-[25px] left-0 w-full z-[15] flex justify-between px-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className={`w-7 h-${i % 2 === 0 ? '10' : '7'} bg-white rounded-b-full shadow-sm`} />
                  ))}
                </div>

                {/* Top Cake Body */}
                <div className="w-[140px] h-[80px] bg-[#ffc2d1] -mt-[25px] rounded-b-[40px] border-b-8 border-[#fb6f92]/20 relative overflow-hidden">
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-white/20" />
                </div>
              </div>

              {/* BOTTOM TIER (Larger) */}
              <div className="relative z-20 flex flex-col items-center -mt-[40px]">
                {/* Middle Frosting Surface */}
                <div className="w-[220px] h-[70px] bg-white rounded-[100%] shadow-[0_6px_0_0_#f0f0f0] relative z-10 flex items-center justify-around px-8">
                   {/* Mini Berries for decoration */}
                   <div className="w-4 h-5 bg-red-400 rounded-full rotate-12" />
                   <div className="w-4 h-5 bg-red-400 rounded-full -rotate-12" />
                </div>

                {/* Frosting Drips Bottom Tier */}
                <div className="absolute top-[35px] left-0 w-full z-[15] flex justify-between px-4">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className={`w-8 h-${i % 2 === 0 ? '12' : '8'} bg-white rounded-b-full shadow-sm`} />
                  ))}
                </div>

                {/* Bottom Cake Body */}
                <div className="w-[220px] h-[120px] bg-[#ff8fab] -mt-[35px] rounded-b-[60px] border-b-[12px] border-[#fb6f92]/30 relative overflow-hidden shadow-2xl">
                   {/* Light reflection */}
                   <div className="absolute top-0 left-6 w-6 h-full bg-white/10 skew-x-[-20deg]" />
                   <div className="absolute bottom-1/3 left-0 w-full h-1.5 bg-white/10" />
                </div>
              </div>

              {/* Plate / Bottom Shadow */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[280px] h-[50px] bg-white/40 rounded-[100%] blur-xl -z-10" />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[260px] h-[12px] bg-white border-b-4 border-pink-200 rounded-full -z-1" />
            </div>
          </div>

          {/* Text Labels - Styled for cute aesthetic */}
          <div className="text-center space-y-6 px-6">
            <motion.div
              layout
              key={`label-${currentCake}`}
              className="space-y-3"
            >
              <div className="inline-flex items-center justify-center gap-4 bg-white/60 backdrop-blur-md px-6 py-2 rounded-full border-2 border-pink-200 shadow-sm">
                <span className="name text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-[#fb6f92]">
                  {currentCake} <span className="opacity-30">/</span> {totalCakes}
                </span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold italic text-[#fb6f92] drop-shadow-sm leading-tight tracking-tighter">
                Stay Health, Princess!
              </h2>
            </motion.div>
            
            {!isBlown && (
              <motion.div 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-px h-10 bg-pink-300 mb-2" />
                <p className="text-[#fb6f92]/60 font-mono text-[9px] md:text-[10px] uppercase tracking-[0.8em]">
                  [ Touch the flame to blow ]
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Progress Dots Bottom */}
      <div className="absolute bottom-10 left-0 w-full flex justify-center gap-2 opacity-50">
         {Array.from({ length: totalCakes }).map((_, i) => (
           <motion.div 
             key={i} 
             animate={{ 
               scale: i + 1 === currentCake ? 1.4 : 1,
               backgroundColor: i < currentCake ? '#fb6f92' : '#fb6f9244'
             }}
             className="w-2 h-2 rounded-full" 
           />
         ))}
      </div>

      {/* Decorative Sparkles */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <Sparkles className="absolute top-10 right-10 text-pink-300/30" size={30} />
        <Sparkles className="absolute bottom-20 left-10 text-pink-300/20" size={50} />
      </div>
    </div>
  );
}
