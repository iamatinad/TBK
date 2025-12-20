import React, { useState, useRef } from 'react';
import { WHEEL_OPTIONS, SPIN_QUESTIONS } from '../constants';
import { SpinOption } from '../types';
import { Loader2, Sparkles, User, Shuffle, Zap, Heart } from 'lucide-react';

// ...imports remain the same
export const SpinWheel: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<SpinOption | null>(null);
  const [questionContent, setQuestionContent] = useState<string>('');
  const [usedQuestions, setUsedQuestions] = useState<Record<string, Set<number>>>({});
  const [spinPool, setSpinPool] = useState<string[]>([]);

  const wheelRef = useRef<HTMLDivElement>(null);

  // shuffle helper
  const shuffleArray = <T,>(arr: T[]): T[] => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const buildSpinPool = (): string[] => {
    const pool: string[] = [];

    // Bias: personal + deep dive appear twice
    pool.push('personal', 'personal', 'deep dive', 'deep dive');

    // Other categories appear once
    const otherCategories = WHEEL_OPTIONS
      .map(o => o.category)
      .filter((c): c is string => !!c && c !== 'personal' && c !== 'deep dive');
    pool.push(...otherCategories);

    return shuffleArray(pool);
  };

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);
    setQuestionContent('');

    if (spinPool.length === 0) {
      setSpinPool(buildSpinPool());
    }

    const randomOffset = Math.floor(Math.random() * 360);
    setRotation(prev => prev + 1800 + randomOffset);

    setTimeout(() => {
      setIsSpinning(false);
      calculateResult();
    }, 4000);
  };

  const calculateResult = () => {
    // Pop the next category from the pool
    const nextCategory = spinPool[0];
    setSpinPool(prev => prev.slice(1));

    // Pick wheel option matching category
    let selectedOption = WHEEL_OPTIONS.find(o => 
      (nextCategory === 'deep dive' ? o.category === 'personal' : o.category === nextCategory)
    ) || WHEEL_OPTIONS[0];

    setResult(selectedOption);

    if (selectedOption.type === 'gemini') {
      setQuestionContent("AI Remix: Make up your own question!");
      return;
    }

    if (!selectedOption.category) {
      setQuestionContent("Give a compliment to the person on your left!");
      return;
    }

    const catKey = selectedOption.category;
    const pool = SPIN_QUESTIONS[catKey] || [];

    if (pool.length === 0) {
      setQuestionContent("Bonus: Tell us a joke!");
      return;
    }

    const usedSet = new Set(usedQuestions[catKey] || []);
    let availableIndexes = pool.map((_, i) => i).filter(i => !usedSet.has(i));

    if (availableIndexes.length === 0) {
      usedSet.clear();
      availableIndexes = pool.map((_, i) => i);
    }

    const chosenIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    usedSet.add(chosenIndex);
    setUsedQuestions(prev => ({ ...prev, [catKey]: usedSet }));

    setQuestionContent(pool[chosenIndex]);
  };

  const getIconForCategory = (cat?: string) => {
    switch(cat) {
      case 'personal': return <User size={16} />;
      case 'wildcard': return <Shuffle size={16} />;
      case 'action': return <Zap size={16} />;
      case 'spiritual': return <Heart size={16} />;
      default: return <Sparkles size={16} />;
    }
  };

  const segmentAngle = 360 / WHEEL_OPTIONS.length;

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto p-4">
      <div className="z-10 -mb-4 text-tbk-orange text-5xl">⬇</div>

      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-tbk-gray shadow-2xl overflow-hidden mb-8">
        <div
          ref={wheelRef}
          className="w-full h-full relative transition-transform duration-[4000ms] cubic-bezier(0.1,0.7,0.1,1)"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {WHEEL_OPTIONS.map((option, idx) => (
            <div
              key={option.id}
              className="absolute w-1/2 h-full top-0 left-1/2 origin-left flex items-center justify-center"
              style={{ transform: `rotate(${idx * segmentAngle}deg)`, transformOrigin: '0% 50%' }}
            >
              <div
                className="w-full h-full absolute -z-10"
                style={{
                  backgroundColor: option.color,
                  clipPath: 'polygon(0 50%, 100% 0, 100% 100%)',
                  transform: `translateY(-50%) rotate(${segmentAngle/2}deg)`
                }}
              />
              <span
                className="text-white font-bold text-xs md:text-sm transform rotate-180 absolute right-4 w-20 text-center drop-shadow-md"
                style={{ transform: `rotate(${segmentAngle/2}deg)` }}
              >
                {option.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={spin}
        disabled={isSpinning}
        className={`px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all transform hover:scale-105 active:scale-95 ${
          isSpinning
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
            : 'bg-tbk-orange text-black hover:bg-orange-400'
        }`}
      >
        {isSpinning ? 'Spinning...' : 'SPIN IT!'}
      </button>

      {result && (
        <div className="mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl max-w-md w-full animate-fade-in-up">
          <div className="flex items-center justify-center gap-2 mb-4 font-semibold uppercase tracking-wider text-sm" style={{ color: result.color }}>
            {getIconForCategory(result.category)}
            {result.label}
          </div>

          <div className="text-xl md:text-2xl text-white font-medium text-center min-h-[80px] flex items-center justify-center leading-snug">
            {`"${questionContent}"`}
          </div>
        </div>
      )}
    </div>
  );
};
