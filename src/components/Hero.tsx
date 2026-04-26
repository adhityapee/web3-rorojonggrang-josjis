import { ArrowRight, Play } from 'lucide-react'

const STATS = [
  { value: '200K+', label: 'Collections' },
  { value: '10K+', label: 'Artists' },
  { value: '$8B+', label: 'Total Volume' },
] as const

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden hero-glow">
      {/* Ambient blobs */}
      <div
        aria-hidden
        className="absolute top-1/4 left-1/3 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,219,231,0.06) 0%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(180,197,255,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left — Copy */}
          <div className="flex flex-col gap-6 lg:gap-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon/10 border border-neon/25 w-fit">
              <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
              <span className="text-neon text-xs font-semibold tracking-widest uppercase">
                Live Auctions Available
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold text-white leading-[1.1] tracking-tight">
              Discover, Collect &{' '}
              <span className="gradient-text">Sell Extraordinary</span> Digital
              Art
            </h1>

            <p className="text-pale text-lg leading-relaxed max-w-[30rem]">
              The world's largest NFT marketplace. Buy, sell, and discover rare
              digital art and collectibles — powered by blockchain technology.
            </p>

            <div className="flex flex-wrap gap-3 sm:gap-4">
              <button className="flex items-center gap-2 px-7 py-3.5 bg-neon text-dark font-bold rounded-2xl btn-glow text-sm sm:text-base">
                Explore Now <ArrowRight size={18} />
              </button>
              <button className="flex items-center gap-2 px-7 py-3.5 border border-stroke text-pale hover:border-neon/50 hover:text-neon transition-colors font-semibold rounded-2xl text-sm sm:text-base">
                <Play size={15} /> Watch Demo
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 pt-2">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-0.5">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </span>
                  <span className="text-dim text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Featured NFT card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[360px] xl:max-w-[420px]">
              {/* Main card */}
              <div className="bg-surface border border-stroke rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative">
                  <img
                    src="/Futuristic%20cyborg%20portrait.png"
                    alt="Cyborg Portrait #001 — Featured NFT"
                    className="w-full aspect-square object-cover"
                    loading="eager"
                  />
                  {/* Countdown overlay */}
                  <div className="absolute top-4 left-4 bg-dark/70 backdrop-blur-md border border-stroke rounded-xl px-3 py-2">
                    <p className="text-dim text-[10px] text-center mb-0.5 uppercase tracking-wider">
                      Ends in
                    </p>
                    <p className="text-white font-mono font-bold text-sm text-center">
                      12:34:56
                    </p>
                  </div>
                  {/* Hot badge */}
                  <div className="absolute top-4 right-4 bg-coral text-dark text-xs font-black px-2.5 py-1 rounded-lg shadow-lg">
                    🔥 Hot
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-white font-bold text-lg leading-tight">
                        Cyborg Portrait #001
                      </p>
                      <p className="text-dim text-sm mt-0.5">
                        by{' '}
                        <span className="text-neon font-medium">
                          @CyberArtist
                        </span>
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-elevated border border-stroke text-xs text-lavender font-semibold">
                      1 of 1
                    </span>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-dim text-xs mb-1 uppercase tracking-wider">
                        Current Bid
                      </p>
                      <p className="text-neon font-extrabold text-2xl">
                        2.50 ETH
                      </p>
                    </div>
                    <button className="px-5 py-2.5 bg-neon text-dark font-bold rounded-xl text-sm btn-glow">
                      Place Bid
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating mini card */}
              <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2.5 bg-elevated border border-stroke rounded-2xl px-3.5 py-2.5 shadow-xl">
                <img
                  src="/artist-avatar-1.png"
                  alt="Artist"
                  className="w-8 h-8 rounded-full object-cover border border-neon/30"
                />
                <div>
                  <p className="text-white text-xs font-semibold leading-tight">
                    @CyberArtist
                  </p>
                  <p className="text-neon text-[10px]">Verified Creator</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
