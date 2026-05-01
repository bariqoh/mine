import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

const pages = [
  { id: 1, url: 'WhatsApp Image 2026-05-01 at 14.43.34.jpeg', title: 'Yeuu kocak', text: 'jaman gw masi dicarry blm bisa ndaki dewe. pas itu keknya hts lu blm byk deh. plenger bgt lg avanya' },
  { id: 2, url: 'WhatsApp Image 2026-05-01 at 14.45.53 (1).jpeg', title: 'As always baznas gweh', text: 'jujur gw ga espek bakal disamperin beneran. seneng bgt gw bisa maen bareng. kpn lg niih kt cenglu?' },
  { id: 3, url: 'WhatsApp Image 2026-05-01 at 14.45.53 (2).jpeg', title: 'Lucu bgt', text: 'lucu bgt cui ini. lu mau aja gw ajak photobooth. skrg masi senyum" dewe ndelok e. jaman gw baru top up' },
  { id: 4, url: 'WhatsApp Image 2026-05-01 at 14.46.00 (1).jpeg', title: 'Turu', text: 'hehe. lek gaonok aib e ga seru. lu ngaib aja cakep cui. pantes byk cowo kepelet' },
];

export function PhotoDiary({ onComplete }: { onComplete: () => void }) {
  const [currentPage, setCurrentPage] = useState(0);

  const next = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(prev => prev + 1);
    } else {
      onComplete();
    }
  };
  const prev = () => setCurrentPage(prev => Math.max(0, prev - 1));

  return (
    <div className="w-full h-full flex items-center justify-center p-2 md:p-4">
      <div className="w-full max-w-3xl bg-[#faf3e0] border-2 md:border-4 border-[#4d3e3e] rounded-[1.5rem] md:rounded-3xl shadow-xl flex flex-col-reverse md:flex-row min-h-[400px] md:min-h-[500px] overflow-hidden">
        {/* Book Left Margin / Content - Now at bottom on mobile */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center border-t-2 md:border-t-0 md:border-r-4 border-[#4d3e3e] border-dashed bg-white/30">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="space-y-3 md:space-y-4"
            >
              <div className="flex items-center gap-2 text-[#a53860]">
                <BookOpen size={14} />
                <span className="text-[9px] md:text-xs font-bold uppercase tracking-widest">Diary Entry #{currentPage + 1}</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold italic">{pages[currentPage].title}</h3>
              <p className="text-base md:text-lg opacity-70 leading-relaxed font-serif">
                "{pages[currentPage].text}"
              </p>
            </motion.div>
          </AnimatePresence>
          
          <div className="mt-8 md:mt-auto flex gap-3 pt-6 md:pt-8 border-t border-[#4d3e3e]/10">
            <button 
              onClick={prev} 
              disabled={currentPage === 0}
              className="p-2.5 border-2 border-[#4d3e3e] rounded-full disabled:opacity-20 hover:bg-white transition-colors bg-white/50"
            >
              <ChevronLeft size={18} />
            </button>
            <button 
              onClick={next} 
              className="flex-grow bg-[#ff85a1] text-white py-2.5 px-4 md:px-6 rounded-full border-2 border-[#a53860] text-sm md:text-base font-bold shadow-[0px_4px_0px_0px_rgba(165,56,96,1)] hover:translate-y-1 hover:shadow-none transition-all flex items-center justify-center gap-2"
            >
              {currentPage === pages.length - 1 ? 'Selesai' : 'Lanjut'} <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Photo Area */}
        <div className="w-full md:w-1/2 bg-white relative overflow-hidden flex items-center justify-center p-6 md:p-8 bg-[radial-gradient(#4d3e3e_1px,transparent_0)] bg-[size:20px_20px] bg-opacity-5">
           <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, rotate: -3 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 3 }}
              className="w-full max-w-[280px] md:max-w-none aspect-[4/5] bg-white p-2.5 md:p-3 border-2 border-[#4d3e3e] shadow-2xl relative"
            >
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-marsha-pink/10 rounded-full blur-xl" />
              <img 
                referrerPolicy="no-referrer"
                src={pages[currentPage].url} 
                alt={pages[currentPage].title}
                className="w-full h-full object-cover"
              />
            </motion.div>
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
