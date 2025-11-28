import React, { useState } from 'react';
import { AGENDA_ITEMS, TONGUE_TWISTERS, DISCUSSION_PROMPTS } from './constants';
import { AppSection } from './types';
import { SpinWheel } from './components/SpinWheel';
import { TongueTwisterCard } from './components/TongueTwisterCard';
import { 
  Users, 
  Gamepad2, 
  MessageCircle, 
  Camera, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { image1, image10, image2, image4, image6, image7, image8 } from './assets/images';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AppSection>(AppSection.HERO);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const NavButton = ({ section, label, icon: Icon }: { section: AppSection, label: string, icon: any }) => (
    <button
      onClick={() => {
        setActiveSection(section);
        setMobileMenuOpen(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg w-full text-left transition-all ${
        activeSection === section 
          ? 'bg-tbk-orange text-black font-bold' 
          : 'text-gray-400 hover:text-white hover:bg-zinc-900'
      }`}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-tbk-orange selection:text-black">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setActiveSection(AppSection.HERO)}
          >
            <div className="bg-tbk-orange w-8 h-8 flex items-center justify-center font-black text-black text-xs leading-none tracking-tighter">
              TBK
            </div>
            <span className="font-bold tracking-tight text-lg group-hover:text-tbk-orange transition-colors">
              The Club Jesus
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <button onClick={() => setActiveSection(AppSection.AGENDA)} className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeSection === AppSection.AGENDA ? 'text-tbk-orange bg-zinc-900' : 'text-gray-400 hover:text-white'}`}>Lineup</button>
            <button onClick={() => setActiveSection(AppSection.GAMES)} className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeSection === AppSection.GAMES ? 'text-tbk-orange bg-zinc-900' : 'text-gray-400 hover:text-white'}`}>Games</button>
            <button onClick={() => setActiveSection(AppSection.DISCUSSION)} className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${activeSection === AppSection.DISCUSSION ? 'text-tbk-orange bg-zinc-900' : 'text-gray-400 hover:text-white'}`}>Discussion</button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black pt-20 px-6">
          <div className="flex flex-col gap-2">
            <NavButton section={AppSection.AGENDA} label="Program Lineup" icon={Users} />
            <NavButton section={AppSection.GAMES} label="Games & Spin" icon={Gamepad2} />
            <NavButton section={AppSection.DISCUSSION} label="TBK Discussions" icon={MessageCircle} />
            <NavButton section={AppSection.GALLERY} label="Capture Moments" icon={Camera} />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="pt-24 pb-20 px-4 md:px-6 max-w-4xl mx-auto min-h-screen">
        
        {/* HERO SECTION */}
        {activeSection === AppSection.HERO && (
          <div className="flex flex-col items-center justify-center text-center space-y-8 animate-fade-in py-12">
            <div className="inline-block px-4 py-1.5 rounded-full border border-tbk-orange/50 text-tbk-orange text-sm font-medium tracking-wide bg-tbk-orange/10 mb-4">
              TBK LEADS HANGOUT
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">
              GODLY FUN. <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-tbk-orange to-yellow-400">PURE VIBES.</span>
            </h1>
            <p className="text-gray-400 text-lg max-w-lg mx-auto leading-relaxed">
              Welcome to the game night. Bonding, gratitude, and building the kingdom together.
            </p>
            
            <div className="grid grid-cols-2 gap-4 w-full max-w-md mt-8">
               <button 
                onClick={() => setActiveSection(AppSection.AGENDA)}
                className="bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition-all active:scale-95"
              >
                View Lineup
              </button>
              <button 
                 onClick={() => setActiveSection(AppSection.GAMES)}
                 className="bg-zinc-900 border border-zinc-800 text-white font-bold py-4 rounded-xl hover:border-tbk-orange hover:text-tbk-orange transition-all active:scale-95"
              >
                Play Games
              </button>
            </div>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 w-full opacity-80">
              <img src={image4} className="rounded-2xl object-cover h-48 w-full rotate-2 hover:rotate-0 transition-transform duration-500" alt="Vibe 1" />
              <img src={image10} className="rounded-2xl object-cover h-48 w-full -rotate-2 hover:rotate-0 transition-transform duration-500 mt-8" alt="Vibe 2" />
              <img src={image1} className="rounded-2xl object-cover h-48 w-full rotate-1 hover:rotate-0 transition-transform duration-500" alt="Vibe 3" />
              <img src={image8} className="rounded-2xl object-cover h-48 w-full -rotate-3 hover:rotate-0 transition-transform duration-500 mt-8" alt="Vibe 4" />
            </div>
          </div>
        )}

        {/* AGENDA SECTION */}
        {activeSection === AppSection.AGENDA && (
          <div className="space-y-8 animate-fade-in">
            <h2 className="text-3xl font-black mb-8 border-l-4 border-tbk-orange pl-4">Program Lineup</h2>
            <div className="space-y-4">
              {AGENDA_ITEMS.map((item, idx) => (
                <div key={idx} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl flex items-start gap-4 hover:bg-zinc-900 transition-colors">
                  <div className="text-3xl bg-zinc-800 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-tbk-orange/10 border border-tbk-orange/30 p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-tbk-orange mb-4">Icebreaker: Two Truths, One Testimony</h3>
              <p className="text-gray-300 mb-6">
                Think of two facts about yourself and one short testimony of God's goodness. 
                The group has to guess which one is the testimony!
              </p>
              {/* <div className="bg-black/40 p-4 rounded-lg text-sm text-gray-400 italic">
                Tip: Make your testimony sound just as surprising as your facts!
              </div> */}
            </div>
          </div>
        )}

        {/* GAMES SECTION */}
        {activeSection === AppSection.GAMES && (
          <div className="space-y-12 animate-fade-in">
             <div className="text-center">
              <h2 className="text-3xl font-black mb-2">Game Zone</h2>
              <p className="text-gray-400">Spin the wheel, twist your tongue, or play UNO.</p>
            </div>

            {/* Spin Wheel */}
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tbk-orange to-transparent opacity-50"></div>
               <h3 className="text-xl font-bold text-center mb-6 flex items-center justify-center gap-2">
                 <span className="text-2xl">🎡</span> Spin The Wheel
               </h3>
               <SpinWheel />
            </div>

            {/* Tongue Twisters */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <span className="text-2xl">🗣️</span> Tongue Twister Challenge
              </h3>
              <div className="grid md:grid-cols-1 gap-4">
                {TONGUE_TWISTERS.map((tt) => (
                  <TongueTwisterCard key={tt.id} data={tt} />
                ))}
              </div>
            </div>

            {/* UNO */}
            <div className="bg-gradient-to-br from-red-900/40 to-yellow-900/40 border border-red-900/50 p-6 rounded-2xl flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-black text-white">UNO Tournament</h3>
                <p className="text-red-200 text-sm mt-1">Physical cards required. No mercy rule in effect.</p>
              </div>
              <div className="text-4xl">🃏</div>
            </div>
          </div>
        )}

        {/* DISCUSSION SECTION */}
        {activeSection === AppSection.DISCUSSION && (
          <div className="space-y-8 animate-fade-in">
             <h2 className="text-3xl font-black mb-8 border-l-4 border-tbk-orange pl-4">TBK Discussions</h2>
             <div className="grid gap-6">
                {DISCUSSION_PROMPTS.map((prompt, idx) => (
                  <div key={idx} className="group relative bg-zinc-900 p-8 rounded-2xl border border-zinc-800 hover:border-tbk-orange transition-all">
                    <div className="absolute top-4 right-4 text-zinc-800 font-black text-6xl opacity-20 select-none group-hover:text-tbk-orange/20 transition-colors">
                      {idx + 1}
                    </div>
                    <h3 className="text-xl md:text-2xl font-medium relative z-10 leading-snug">
                      {prompt}
                    </h3>
                  </div>
                ))}
             </div>

             <div className="mt-12 text-center p-8 bg-zinc-900/30 rounded-3xl">
                <p className="text-gray-400 mb-4">Have an idea right now?</p>
                <button className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200">
                  Share with Leader
                </button>
             </div>
          </div>
        )}

        {/* GALLERY SECTION (Simple placeholder) */}
        {activeSection === AppSection.GALLERY && (
           <div className="flex flex-col items-center justify-center min-h-[50vh] text-center animate-fade-in">
              <Camera size={64} className="text-zinc-800 mb-6" />
              <h2 className="text-3xl font-black mb-4">Capture the Moment</h2>
              <p className="text-gray-400 max-w-md">
                Take photos and videos now! Tag <strong>@TheClubJesus</strong>. 
                <br/>
                "Let your light shine before others."
              </p>
           </div>
        )}

      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-800 text-sm font-medium">
        THE CLUB JESUS &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;