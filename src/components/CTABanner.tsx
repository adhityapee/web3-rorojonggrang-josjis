import { ArrowRight, Palette } from 'lucide-react'

export function CTABanner() {
  return (
    <section className="py-20 lg:py-28 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-neon/20 bg-elevated px-8 py-14 sm:px-14 sm:py-16 text-center">
          {/* Glow effects */}
          <div
            aria-hidden
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 60% 80% at 50% 110%, rgba(0,219,231,0.12) 0%, transparent 70%)',
            }}
          />
          <div
            aria-hidden
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(180,197,255,0.08) 0%, transparent 70%)',
            }}
          />

          <div className="relative flex flex-col items-center gap-6">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-neon/10 border border-neon/20">
              <Palette size={24} className="text-neon" />
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
                Create & Sell Your{' '}
                <span className="gradient-text">Digital Art</span>
              </h2>
              <p className="text-pale max-w-lg mx-auto leading-relaxed">
                Join thousands of artists already earning on RoroJonggrang.
                Mint your first NFT in minutes — no technical knowledge needed.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 justify-center">
              <button className="flex items-center gap-2 px-7 py-3.5 bg-neon text-dark font-bold rounded-2xl btn-glow text-sm sm:text-base">
                Start Creating <ArrowRight size={18} />
              </button>
              <button className="flex items-center gap-2 px-7 py-3.5 border border-stroke text-pale hover:border-neon/50 hover:text-neon transition-colors font-semibold rounded-2xl text-sm sm:text-base">
                Learn More
              </button>
            </div>

            {/* Social proof */}
            <div className="flex items-center gap-3 mt-2">
              <div className="flex -space-x-2">
                {[
                  '/artist-avatar-1.png',
                  '/artist-avatar-2.png',
                  '/artist-avatar-3.png',
                  '/artist-avatar-4.png',
                ].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-7 h-7 rounded-full object-cover border-2 border-elevated"
                    loading="lazy"
                  />
                ))}
              </div>
              <p className="text-dim text-sm">
                <span className="text-white font-semibold">10,000+</span>{' '}
                creators already joined
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
