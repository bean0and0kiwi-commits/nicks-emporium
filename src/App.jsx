import { Search, Gamepad2, X, Maximize2, ExternalLink } from 'lucide-react';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gamesData from './data/games.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames = useMemo(() => {
    return gamesData.games.filter(game =>
      game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setSelectedGame(null)}>
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Gamepad2 className="text-zinc-950 w-6 h-6" />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight hidden sm:block">
              ARCADE<span className="text-emerald-500">HUB</span>
            </h1>
          </div>

          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search games..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-zinc-400 hover:text-emerald-500 transition-colors hidden md:block">
              Categories
            </button>
            <button className="text-sm font-medium text-zinc-400 hover:text-emerald-500 transition-colors hidden md:block">
              Random
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        {selectedGame ? (
          <div className="flex flex-col gap-6 max-w-5xl mx-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setSelectedGame(null)}
                  className="p-2 hover:bg-zinc-900 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div>
                  <h2 className="text-2xl font-display font-bold">{selectedGame.title}</h2>
                  <p className="text-zinc-400 text-sm">{selectedGame.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-zinc-900 rounded-full transition-colors text-zinc-400 hover:text-white">
                  <Maximize2 className="w-5 h-5" />
                </button>
                <a 
                  href={selectedGame.iframeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 hover:bg-zinc-900 rounded-full transition-colors text-zinc-400 hover:text-white"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="relative aspect-video w-full bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl">
              <iframe
                src={selectedGame.iframeUrl}
                className="w-full h-full border-none"
                title={selectedGame.title}
                allow="autoplay; fullscreen; keyboard"
              />
            </div>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {['Arcade', 'Unblocked', 'Free', 'Web'].map(tag => (
                <span key={tag} className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-400">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="mb-10">
              <h2 className="text-3xl font-display font-bold mb-2">Featured Games</h2>
              <p className="text-zinc-400">Hand-picked favorites for you to play.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredGames.map((game) => (
                  <motion.div
                    layout
                    key={game.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="group cursor-pointer"
                    onClick={() => setSelectedGame(game)}
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900 game-card-hover">
                      <img
                        src={game.thumbnail}
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
                      <div className="absolute bottom-0 left-0 p-4 w-full">
                        <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                          {game.title}
                        </h3>
                        <p className="text-zinc-400 text-xs line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {game.description}
                        </p>
                      </div>
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="bg-emerald-500 text-zinc-950 p-2 rounded-xl shadow-lg">
                          <Gamepad2 className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredGames.length === 0 && (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-4 border border-zinc-800">
                  <Gamepad2 className="w-10 h-10 text-zinc-700" />
                </div>
                <h3 className="text-xl font-bold">No games found</h3>
                <p className="text-zinc-500 max-w-xs">We couldn't find any games matching "{searchQuery}". Try a different search term.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="mt-6 px-6 py-2 bg-emerald-500 text-zinc-950 font-bold rounded-full hover:bg-emerald-400 transition-colors"
                >
                  Clear Search
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="border-t border-zinc-800 py-10 bg-zinc-950">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Gamepad2 className="text-emerald-500 w-5 h-5" />
            <span className="font-display font-bold tracking-tight">
              ARCADE<span className="text-emerald-500">HUB</span>
            </span>
          </div>
          <p className="text-zinc-500 text-sm">
            © 2024 Arcade Hub. All games are property of their respective owners.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Privacy</a>
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Terms</a>
            <a href="#" className="text-zinc-500 hover:text-white text-sm transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
