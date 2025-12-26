
import React, { useState, useMemo, useEffect } from 'react';
import { Genre, Progression, GenreConfig, MusicKey, ChordVoicing } from './types';
import { progressions as allProgressions } from './data/progressions';
import FretboardDiagram from './components/FretboardDiagram';

const GENRES: GenreConfig[] = [
  { id: Genre.LOVE, color: 'from-rose-900/40 to-pink-900/40', accent: 'text-rose-400', icon: '💝', description: 'Lush extensions.', rhythmLabel: 'Flow' },
  { id: Genre.SAD, color: 'from-blue-900/40 to-indigo-900/40', accent: 'text-blue-400', icon: '🌧️', description: 'Minor tensions.', rhythmLabel: 'Ballad' },
  { id: Genre.NEW_AGE, color: 'from-emerald-900/40 to-teal-900/40', accent: 'text-emerald-400', icon: '✨', description: 'Ambient drones.', rhythmLabel: 'Free' },
  { id: Genre.EROTIC, color: 'from-purple-900/40 to-fuchsia-900/40', accent: 'text-purple-400', icon: '🌙', description: 'Soulful jazz.', rhythmLabel: 'Sultry' },
  { id: Genre.JAZZ, color: 'from-zinc-900/40 to-slate-900/40', accent: 'text-zinc-400', icon: '🎷', description: 'Dark voicings.', rhythmLabel: 'Swing' },
  { id: Genre.BOSSA, color: 'from-orange-900/40 to-yellow-900/40', accent: 'text-orange-400', icon: '🌊', description: 'Smooth rhythm.', rhythmLabel: 'Bossa' },
  { id: Genre.FOLK, color: 'from-amber-900/40 to-orange-900/40', accent: 'text-amber-400', icon: '🍃', description: 'Organic roots.', rhythmLabel: 'Pick' },
  { id: Genre.CINEMATIC, color: 'from-cyan-900/40 to-blue-900/40', accent: 'text-cyan-400', icon: '🎬', description: 'Epic scores.', rhythmLabel: 'Grand' },
  { id: Genre.FUNK, color: 'from-yellow-900/40 to-lime-900/40', accent: 'text-yellow-400', icon: '🎸', description: 'Groovy stabs.', rhythmLabel: 'Tight' },
  { id: Genre.NEO_NOIR, color: 'from-neutral-900/40 to-black/40', accent: 'text-neutral-400', icon: '🕵️', description: 'Crime jazz.', rhythmLabel: 'Slow' },
];

const KEYS: MusicKey[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const App: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<Genre>(Genre.LOVE);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeKey, setActiveKey] = useState<MusicKey>('E');

  // Load favorites
  useEffect(() => {
    const saved = localStorage.getItem('chord-alchemy-favs');
    if (saved) setFavorites(JSON.parse(saved));
  }, []);

  const toggleFavorite = (id: string) => {
    const newFavs = favorites.includes(id) ? favorites.filter(f => f !== id) : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('chord-alchemy-favs', JSON.stringify(newFavs));
  };

  const filtered = useMemo(() => allProgressions.filter(p => p.genre === selectedGenre), [selectedGenre]);
  const currentRaw = filtered[currentIdx % filtered.length];

  // TRANSPOSITION LOGIC
  const transposedProgression = useMemo(() => {
    if (!currentRaw) return null;
    
    // Assume original seeds are in E major / E minor
    const sourceKeyIdx = KEYS.indexOf('E');
    const targetKeyIdx = KEYS.indexOf(activeKey);
    const semitones = targetKeyIdx - sourceKeyIdx;

    const transposeName = (name: string, shift: number) => {
      const rootRegex = /^([A-G][#b]?)/;
      const match = name.match(rootRegex);
      if (!match) return name;
      const root = match[1];
      const suffix = name.slice(root.length);
      const currentIdx = KEYS.indexOf(root as MusicKey);
      if (currentIdx === -1) return name;
      const newIdx = (currentIdx + shift + 12) % 12;
      return KEYS[newIdx] + suffix;
    };

    const transposedChords = currentRaw.chords.map(chord => {
      const newFrets = chord.frets.map(f => {
        if (f === 'x') return 'x';
        return f + semitones;
      });
      return {
        ...chord,
        name: transposeName(chord.name, semitones),
        frets: newFrets,
        baseFret: Math.max(1, chord.baseFret + semitones)
      };
    });

    return { ...currentRaw, chords: transposedChords };
  }, [currentRaw, activeKey]);

  const handleNext = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setCurrentIdx(Math.floor(Math.random() * filtered.length));
      setIsGenerating(false);
    }, 400);
  };

  const currentGenreConfig = GENRES.find(g => g.id === selectedGenre)!;

  return (
    <div className={`min-h-screen transition-all duration-700 bg-neutral-950 text-white bg-gradient-to-b ${currentGenreConfig.color}`}>
      
      {/* Navigation */}
      <nav className="p-6 flex flex-wrap justify-between items-center max-w-7xl mx-auto gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-amber-500 rounded-2xl rotate-3 flex items-center justify-center shadow-xl shadow-amber-500/20">
            <span className="text-2xl">🎸</span>
          </div>
          <div>
            <h1 className="text-2xl font-serif italic font-bold tracking-tight">ChordAlchemy</h1>
            <p className="text-[10px] uppercase tracking-widest text-amber-500/80 font-bold">200 Master Sets</p>
          </div>
        </div>

        {/* Key Transposer UI */}
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2 glass-panel p-1 rounded-xl">
            <span className="text-[9px] font-bold uppercase text-neutral-500 px-2">Global Key</span>
            <div className="flex gap-1 overflow-x-auto max-w-[280px] md:max-w-none no-scrollbar py-1">
              {KEYS.map(k => (
                <button
                  key={k}
                  onClick={() => setActiveKey(k)}
                  className={`min-w-[32px] h-8 rounded-lg text-xs font-bold transition-all ${
                    activeKey === k ? 'bg-amber-500 text-black scale-110' : 'hover:bg-white/10 text-neutral-400'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[9px] text-amber-500/50 uppercase font-bold pr-2">Translating voicings from E standard...</p>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-4">
        
        {/* Genre Grid - Updated to show more items */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-10">
          {GENRES.map((g) => (
            <button
              key={g.id}
              onClick={() => {
                setSelectedGenre(g.id);
                setCurrentIdx(0);
              }}
              className={`relative overflow-hidden p-3 rounded-xl text-left transition-all group border ${
                selectedGenre === g.id 
                ? `bg-white/10 border-white/20 ring-1 ring-white/10` 
                : 'bg-black/20 border-white/5 opacity-50 hover:opacity-100 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="text-xl">{g.icon}</span>
                <div className="font-bold text-[11px] truncate">{g.id}</div>
              </div>
              {selectedGenre === g.id && (
                <div className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
              )}
            </button>
          ))}
        </div>

        {/* Main Progression Display */}
        <div className="relative min-h-[500px]">
          {isGenerating || !transposedProgression ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
              <div className="w-16 h-1 bg-amber-500/20 rounded-full overflow-hidden">
                <div className="h-full bg-amber-500 w-1/2 animate-[loading_1s_ease-in-out_infinite]"></div>
              </div>
              <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">Reshaping {selectedGenre} Variations...</p>
            </div>
          ) : (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-700">
              
              {/* Header Info */}
              <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/5 pb-8">
                <div className="max-w-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-bold uppercase tracking-tighter border border-amber-500/20">
                      Progression #{transposedProgression.id.split('-').pop()}
                    </span>
                    <button 
                      onClick={() => toggleFavorite(transposedProgression.id)}
                      className={`text-xl transition-transform hover:scale-125 ${favorites.includes(transposedProgression.id) ? 'text-amber-500' : 'text-neutral-600'}`}
                    >
                      {favorites.includes(transposedProgression.id) ? '★' : '☆'}
                    </button>
                  </div>
                  <h2 className="text-5xl font-serif italic mb-3 text-white">{transposedProgression.title}</h2>
                  <p className="text-neutral-400 leading-relaxed text-sm">{transposedProgression.description}</p>
                </div>
                
                <div className="flex gap-4 w-full md:w-auto">
                   <div className="glass-panel px-6 py-4 rounded-2xl flex-1 text-center min-w-[120px]">
                      <p className="text-[10px] uppercase text-neutral-500 font-bold mb-1">Rhythm</p>
                      <p className="font-mono text-amber-500 text-sm tracking-widest uppercase">{currentGenreConfig.rhythmLabel}</p>
                   </div>
                   <div className="glass-panel px-6 py-4 rounded-2xl flex-1 text-center min-w-[120px]">
                      <p className="text-[10px] uppercase text-neutral-500 font-bold mb-1">Vibe</p>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">{transposedProgression.vibe}</p>
                   </div>
                </div>
              </div>

              {/* Chords Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {transposedProgression.chords.map((chord, idx) => (
                  <div key={`${transposedProgression.id}-${idx}`} className="group relative bg-black/40 p-5 rounded-3xl border border-white/5 hover:border-amber-500/30 transition-all">
                    <div className="absolute top-4 left-4 w-6 h-6 bg-neutral-900 rounded-lg flex items-center justify-center text-[10px] font-bold text-neutral-500 border border-white/5">
                      {idx + 1}
                    </div>
                    <FretboardDiagram voicing={chord} className="transform group-hover:-translate-y-2 transition-transform duration-500" />
                  </div>
                ))}
              </div>

              {/* Tip Banner */}
              <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-5 flex items-start gap-4">
                <span className="text-xl">💡</span>
                <div>
                  <h4 className="text-amber-500 font-bold text-[10px] uppercase tracking-widest mb-1">Pro Tip</h4>
                  <p className="text-xs text-neutral-300 italic">"{transposedProgression.playingTip}"</p>
                </div>
              </div>

              {/* Action */}
              <div className="flex flex-col items-center gap-4 pt-4">
                <button 
                  onClick={handleNext}
                  className="group px-12 py-5 bg-white text-black font-black rounded-xl hover:bg-amber-500 hover:scale-105 transition-all shadow-2xl active:scale-95 flex items-center gap-4 uppercase tracking-tighter italic"
                >
                  <span className="text-lg">Shuffle Next Combination</span>
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </button>
                <div className="flex flex-col items-center gap-1">
                  <p className="text-[9px] text-neutral-600 font-bold uppercase tracking-widest">Currently exploring 1 of 20 unique {selectedGenre} sets</p>
                  {activeKey !== 'E' && (
                    <p className="text-[9px] text-amber-500/60 font-medium">Transposed to {activeKey} (Fret positions adjusted)</p>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>
      </main>

      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
