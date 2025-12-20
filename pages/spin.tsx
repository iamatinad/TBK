// pages/SpinPage.tsx
import React from 'react';
import { SpinWheel } from '../components/SpinWheel';

export const SpinPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-tbk-orange selection:text-black px-4 md:px-6 pt-24 pb-12">

            {/* Page header / intro */}
            {/* Header */}
            <div className="space-y-12 animate-fade-in">
                <div className="text-center">
                    <h2 className="text-3xl font-black mb-2">Game Zone</h2>
                    <p className="text-gray-400">Ask fun questions, and make your date unforgettable!
                    </p>
                </div>
            </div>

            {/* Styled Spin Wheel */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tbk-orange to-transparent opacity-50"></div>
                <h3 className="text-xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                    <span className="text-2xl">🎡</span> Spin The Wheel
                </h3>
                <SpinWheel />
            </div>

            {/* Optional footer text */}
            <div className="text-center text-gray-500 mt-12 text-sm transition-all duration-300 ease-in-out hover:scale-105">
                Powered by{' '}
                <a
                    href="https://www.atinadb.pro/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-tbk-orange font-semibold"
                >
                    atinad.b
                </a>
            </div>

        </div>
    );
};
