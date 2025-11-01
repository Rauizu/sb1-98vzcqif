import { Sparkles, Star, Heart } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="min-h-screen">
      <div className="relative min-h-screen bg-gradient-to-br from-pink-400 via-purple-400 to-yellow-300 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjEpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-20"></div>

        <div className="absolute top-20 left-10 animate-bounce">
          <Sparkles className="text-white/60" size={40} />
        </div>
        <div className="absolute top-40 right-20 animate-pulse">
          <Star className="text-white/50" size={35} />
        </div>
        <div className="absolute bottom-32 left-20 animate-bounce delay-100">
          <Heart className="text-white/60" size={45} />
        </div>
        <div className="absolute top-60 right-40 animate-pulse delay-200">
          <Sparkles className="text-white/50" size={30} />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="animate-fade-in">
            <div className="mb-8">
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
                <span className="text-white font-semibold text-lg">✨ Party Entertainment Experts ✨</span>
              </div>
            </div>

            <h1 className="text-6xl sm:text-7xl md:text-8xl font-extrabold text-white mb-6 drop-shadow-2xl">
              Fun Lizie & Co.
            </h1>

            <p className="text-2xl sm:text-3xl md:text-4xl text-white font-bold mb-4 drop-shadow-lg">
              Where Every Party Becomes Magical!
            </p>

            <p className="text-xl sm:text-2xl text-white/95 mb-12 max-w-3xl mx-auto drop-shadow-md">
              Professional entertainment services that bring smiles, laughter, and unforgettable memories to your special celebrations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => onNavigate('booking')}
                className="bg-white text-purple-600 px-10 py-4 rounded-full font-bold text-xl shadow-2xl hover:bg-pink-50 transform hover:scale-105 transition-all duration-300 hover:shadow-pink-300/50"
              >
                Book Your Party Now
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="bg-transparent border-4 border-white text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:bg-white hover:text-purple-600 transform hover:scale-105 transition-all duration-300"
              >
                View Our Services
              </button>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold text-white mb-2">Face Painting</h3>
              <p className="text-white/90">Professional artists create magical designs</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🎪</div>
              <h3 className="text-2xl font-bold text-white mb-2">Magic Shows</h3>
              <p className="text-white/90">Spectacular illusions and entertainment</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
              <div className="text-5xl mb-4">🎈</div>
              <h3 className="text-2xl font-bold text-white mb-2">Balloon Art</h3>
              <p className="text-white/90">Creative sculptures that delight everyone</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
