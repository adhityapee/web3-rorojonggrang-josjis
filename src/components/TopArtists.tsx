import { UserPlus } from 'lucide-react'

const ARTISTS = [
  {
    id: 1,
    avatar: '/artist-avatar-1.png',
    name: 'CyberVision',
    handle: '@cybervision',
    volume: '124.5 ETH',
    followers: '18.2K',
  },
  {
    id: 2,
    avatar: '/artist-avatar-2.png',
    name: 'NeoPixel',
    handle: '@neopixel',
    volume: '98.3 ETH',
    followers: '14.7K',
  },
  {
    id: 3,
    avatar: '/artist-avatar-3.png',
    name: 'FutureCraft',
    handle: '@futurecraft',
    volume: '87.1 ETH',
    followers: '12.4K',
  },
  {
    id: 4,
    avatar: '/artist-avatar-4.png',
    name: 'AbstrakMind',
    handle: '@abstrakmind',
    volume: '73.6 ETH',
    followers: '9.8K',
  },
] as const

export function TopArtists() {
  return (
    <section className="py-20 lg:py-28 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
            Top <span className="gradient-text">Creators</span>
          </h2>
          <p className="text-pale max-w-md mx-auto leading-relaxed">
            Discover the most talented digital artists creating extraordinary
            NFTs on our platform.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {ARTISTS.map((artist, index) => (
            <div
              key={artist.id}
              className="bg-surface border border-stroke rounded-2xl p-6 flex flex-col items-center text-center nft-card group"
            >
              {/* Rank badge */}
              <div className="self-start mb-4">
                <span className="text-xs font-bold text-dim bg-elevated border border-stroke px-2 py-0.5 rounded-md">
                  #{index + 1}
                </span>
              </div>

              {/* Avatar */}
              <div className="relative mb-4">
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  className="w-20 h-20 rounded-full object-cover border-2 border-neon/30 group-hover:border-neon/70 transition-colors"
                  loading="lazy"
                />
                <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-neon rounded-full border-2 border-surface" />
              </div>

              <p className="text-white font-bold text-lg mb-0.5">{artist.name}</p>
              <p className="text-dim text-sm mb-4">{artist.handle}</p>

              {/* Stats */}
              <div className="flex gap-6 mb-5 w-full justify-center">
                <div>
                  <p className="text-white font-bold text-sm">{artist.volume}</p>
                  <p className="text-dim text-xs mt-0.5">Volume</p>
                </div>
                <div className="w-px bg-stroke" />
                <div>
                  <p className="text-white font-bold text-sm">{artist.followers}</p>
                  <p className="text-dim text-xs mt-0.5">Followers</p>
                </div>
              </div>

              <button className="flex items-center gap-2 px-4 py-2 bg-elevated border border-stroke text-pale hover:border-neon/50 hover:text-neon transition-colors rounded-xl text-sm font-medium w-full justify-center">
                <UserPlus size={14} /> Follow
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
