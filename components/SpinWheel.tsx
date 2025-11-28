import React, { useState, useRef, useEffect } from 'react';
import { WHEEL_OPTIONS, SPIN_QUESTIONS } from '../constants';
import { SpinOption } from '../types';
import { generateFunContent } from '../services/geminiService';
import { Loader2, Sparkles, User, Shuffle, Zap, Heart } from 'lucide-react';

export const SpinWheel: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<SpinOption | null>(null);
  const [questionContent, setQuestionContent] = useState<string>('');
  const [loadingContent, setLoadingContent] = useState(false);
  
  const wheelRef = useRef<HTMLDivElement>(null);

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setResult(null);
    setQuestionContent('');

    // Random rotation between 5 and 10 full spins (1800 - 3600 degrees) + random segment offset
    const randomOffset = Math.floor(Math.random() * 360);
    const newRotation = rotation + 1800 + randomOffset;

    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      calculateResult(newRotation);
    }, 4000); // Match CSS transition duration
  };

  const calculateResult = async (finalRotation: number) => {
    const normalizedRotation = finalRotation % 360;
    const segmentAngle = 360 / WHEEL_OPTIONS.length;
    // The pointer is usually at the top (270deg or -90deg in CSS space depending on setup)
    // Assuming pointer is at Top (0deg visual, but we rotate the div)
    // We need to map the rotation to the index.
    
    // effective angle = (360 - (normalizedRotation % 360)) % 360;
    const index = Math.floor(((360 - (normalizedRotation % 360)) % 360) / segmentAngle);
    const selectedOption = WHEEL_OPTIONS[index];
    setResult(selectedOption);

    if (selectedOption.type === 'gemini') {
      setLoadingContent(true);
      const aiText = await generateFunContent('question');
      setQuestionContent(aiText);
      setLoadingContent(false);
    } else if (selectedOption.category) {
      const questionPool = SPIN_QUESTIONS[selectedOption.category];
      if (questionPool && questionPool.length > 0) {
        const randomQuestion = questionPool[Math.floor(Math.random() * questionPool.length)];
        setQuestionContent(randomQuestion);
      } else {
        setQuestionContent("Bonus: Tell us a joke!");
      }
    } else {
      setQuestionContent("Give a compliment to the person on your left!");
    }
  };

  const segmentAngle = 360 / WHEEL_OPTIONS.length;

  const getIconForCategory = (cat?: string) => {
    switch(cat) {
        case 'personal': return <User size={16} />;
        case 'wildcard': return <Shuffle size={16} />;
        case 'action': return <Zap size={16} />;
        case 'spiritual': return <Heart size={16} />;
        default: return <Sparkles size={16} />;
    }
  }

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-lg mx-auto p-4">
      {/* Pointer */}
      <div className="z-10 -mb-4 text-tbk-orange text-5xl">⬇</div>

      {/* Wheel Container */}
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-tbk-gray shadow-2xl overflow-hidden mb-8">
        <div 
          ref={wheelRef}
          className="w-full h-full relative transition-transform duration-[4000ms] cubic-bezier(0.1, 0.7, 0.1, 1)"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {WHEEL_OPTIONS.map((option, index) => (
            <div
              key={option.id}
              className="absolute w-1/2 h-full top-0 left-1/2 origin-left flex items-center justify-center"
              style={{
                transform: `rotate(${index * segmentAngle}deg)`,
                transformOrigin: '0% 50%',
              }}
            >
              <div 
                className="w-full h-full absolute -z-10"
                style={{
                  backgroundColor: option.color,
                  clipPath: 'polygon(0 50%, 100% 0, 100% 100%)',
                  transform: `translateY(-50%) rotate(${segmentAngle/2}deg)` // Adjust for clip alignment
                }}
              />
              <span className="text-white font-bold text-xs md:text-sm transform rotate-180 absolute right-4 w-20 text-center drop-shadow-md" style={{ transform: `rotate(${segmentAngle/2}deg)` }}>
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

      {/* Result Card */}
      {result && (
        <div className="mt-8 p-6 bg-zinc-900 border border-zinc-800 rounded-xl max-w-md w-full animate-fade-in-up">
          <div className="flex items-center justify-center gap-2 mb-4 font-semibold uppercase tracking-wider text-sm" style={{ color: result.color }}>
            {getIconForCategory(result.category)}
            {result.label}
          </div>
          
          <div className="text-xl md:text-2xl text-white font-medium text-center min-h-[80px] flex items-center justify-center leading-snug">
            {loadingContent ? (
              <div className="flex flex-col items-center gap-2 text-gray-400 text-sm">
                <Loader2 className="animate-spin" />
                Asking Gemini...
              </div>
            ) : (
              `"${questionContent}"`
            )}
          </div>
        </div>
      )}
    </div>
  );
};