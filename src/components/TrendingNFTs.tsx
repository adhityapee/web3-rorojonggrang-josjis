import { ArrowRight, Heart } from 'lucide-react'

const NFTS = [
  {
    id: 1,
    image: '/Geometric%20art.png',
    title: 'Geometric Harmony',
    creator: 'GeoMaster',
    price: '1.20 ETH',
    likes: 128,
  },
  {
    id: 2,
    image: '/Cyberpunk%20art.png',
    title: 'Neo Tokyo 2099',
    creator: 'CyberPunk_X',
    price: '3.80 ETH',
    likes: 304,
  },
  {
    id: 3,
    image: '/Futuristic%20landscape.png',
    title: 'Beyond Horizon',
    creator: 'FutureSight',
    price: '0.95 ETH',
    likes: 87,
  },
  {
    id: 4,
    image: '/abstract-art-1.png',
    title: 'Abstract Reverie',
    creator: 'AbstraktArt',
    price: '2.10 ETH',
    likes: 211,
  },
] as const

export function TrendingNFTs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 lg:mb-14">
          <div className="flex items-center gap-3">
            <img src="/icon-2.svg" alt="" width={20} height={12} />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
              Trending <span className="gradient-text">NFTs</span>
            </h2>
          </div>
          <button className="hidden sm:flex items-center gap-1.5 text-neon text-sm font-semibold hover:underline underline-offset-4 transition-all">
            View All <ArrowRight size={15} />
          </button>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
          {NFTS.map((nft) => (
            <article
              key={nft.id}
              className="bg-surface border border-stroke rounded-2xl overflow-hidden nft-card group cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={nft.image}
                  alt={nft.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Bid overlay */}
                <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <button className="px-5 py-2.5 bg-neon text-dark font-bold rounded-xl text-sm translate-y-3 group-hover:translate-y-0 transition-transform duration-300 btn-glow">
                    Place Bid
                  </button>
                </div>
                {/* Like pill */}
                <button className="absolute top-3 right-3 flex items-center gap-1.5 bg-dark/60 backdrop-blur-sm border border-stroke rounded-xl px-2.5 py-1.5 text-coral text-xs font-semibold">
                  <Heart size={11} fill="currentColor" /> {nft.likes}
                </button>
              </div>

              {/* Info */}
              <div className="p-4">
                <p className="text-white font-bold mb-1 truncate">{nft.title}</p>
                <p className="text-dim text-sm mb-3">
                  by{' '}
                  <span className="text-neon font-medium">@{nft.creator}</span>
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-dim text-xs mb-0.5 uppercase tracking-wider">
                      Current Bid
                    </p>
                    <p className="text-neon font-bold">{nft.price}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-lavender text-xs font-medium">
                    <img src="/icon-6.svg" alt="" width={14} height={14} />
                    Buy Now
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile view-all */}
        <div className="sm:hidden mt-8 flex justify-center">
          <button className="flex items-center gap-1.5 text-neon text-sm font-semibold">
            View All NFTs <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  )
}
