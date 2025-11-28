import React, { useState, useEffect } from 'react';
import { TongueTwister } from '../types';
import { Timer, RefreshCw } from 'lucide-react';

interface Props {
  data: TongueTwister;
}

export const TongueTwisterCard: React.FC<Props> = ({ data }) => {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isActive && timeLeft !== null && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => (prev !== null ? prev - 1 : 0));
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const startTimer = () => {
    setTimeLeft(15); // 15 seconds to say it
    setIsActive(true);
  };

  const reset = () => {
    setIsActive(false);
    setTimeLeft(null);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl shadow-lg relative overflow-hidden group hover:border-tbk-orange transition-colors">
      <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl font-black text-white pointer-events-none">
        {data.id}
      </div>
      
      <div className="flex justify-between items-center mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
          data.difficulty === 'Hard' ? 'bg-red-500/20 text-red-500' : 
          data.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' : 'bg-green-500/20 text-green-500'
        }`}>
          {data.difficulty}
        </span>
        {timeLeft !== null && (
          <div className={`font-mono text-xl font-bold flex items-center gap-2 ${timeLeft < 5 ? 'text-red-500 animate-pulse' : 'text-tbk-orange'}`}>
            <Timer size={20} />
            00:{timeLeft.toString().padStart(2, '0')}
          </div>
        )}
      </div>

      <p className="text-xl md:text-2xl font-medium leading-relaxed mb-6 text-gray-200">
        "{data.text}"
      </p>

      <div className="flex gap-3">
        {!isActive && timeLeft === null ? (
          <button 
            onClick={startTimer}
            className="flex-1 bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Start Challenge
          </button>
        ) : (
          <button 
            onClick={reset}
            className="bg-zinc-800 text-white p-3 rounded-lg hover:bg-zinc-700 transition-colors"
          >
            <RefreshCw size={20} />
          </button>
        )}
      </div>
    </div>
  );
};