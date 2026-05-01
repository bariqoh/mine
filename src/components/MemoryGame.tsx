import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EMOJIS = ['🍦', '🤤', '💩', '🐭', '🎉', '💗', '🚽', '👙'];
const CARDS = [...EMOJIS, ...EMOJIS].map((emoji, i) => ({
  id: i,
  emoji,
  isFlipped: false,
  isMatched: false,
}));

export function MemoryGame({ onComplete }: { onComplete: () => void }) {
  const [cards, setCards] = useState(() => 
    [...CARDS].sort(() => Math.random() - 0.5)
  );
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [first, second] = flippedIndices;
      if (cards[first].emoji === cards[second].emoji) {
        setCards(prev => prev.map((card, i) => 
          i === first || i === second ? { ...card, isMatched: true } : card
        ));
        setFlippedIndices([]);
      } else {
        const timer = setTimeout(() => setFlippedIndices([]), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedIndices, cards]);

  useEffect(() => {
    if (cards.every(card => card.isMatched)) {
      setTimeout(onComplete, 1500);
    }
  }, [cards, onComplete]);

  const handleFlip = (index: number) => {
    if (flippedIndices.length < 2 && !flippedIndices.includes(index) && !cards[index].isMatched) {
      setFlippedIndices(prev => [...prev, index]);
    }
  };

  return (
    <div className="w-full h-full p-2 md:p-4 flex flex-col items-center justify-center">
      <div className="grid grid-cols-4 gap-2 md:gap-4 w-full max-w-sm mx-auto">
        {cards.map((card, i) => {
          const isFlipped = card.isMatched || flippedIndices.includes(i);
          return (
            <motion.button
              key={card.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleFlip(i)}
              className={`aspect-square w-full rounded-lg md:rounded-xl border-2 border-[#4d3e3e] flex items-center justify-center transition-colors ${
                isFlipped ? 'bg-white' : 'bg-[#ff85a1] shadow-[2px_2px_0px_0px_rgba(77,62,62,1)] md:shadow-[4px_4px_0px_0px_rgba(77,62,62,1)]'
              }`}
            >
              <AnimatePresence>
                {isFlipped && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="flex items-center justify-center"
                  >
                    <span className="text-2xl md:text-4xl select-none">
                      {card.emoji}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
      <p className="mt-6 md:mt-8 text-center font-bold text-[#a53860] uppercase tracking-widest text-[10px] md:text-sm px-4">
        Match the Emoji Plenger
      </p>
    </div>
  );
}
