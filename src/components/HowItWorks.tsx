const STEPS = [
  {
    iconSrc: '/icon-4.svg',
    iconW: 19,
    iconH: 18,
    step: '01',
    title: 'Connect Your Wallet',
    description:
      'Link your crypto wallet to access the marketplace and manage your digital assets securely and instantly.',
    accent: 'neon' as const,
  },
  {
    iconSrc: '/icon-3.svg',
    iconW: 18,
    iconH: 18,
    step: '02',
    title: 'Browse & Discover',
    description:
      'Explore thousands of unique digital artworks and collectibles from top creators around the world.',
    accent: 'lavender' as const,
  },
  {
    iconSrc: '/icon-8.svg',
    iconW: 20,
    iconH: 20,
    step: '03',
    title: 'Buy & Collect',
    description:
      'Purchase your favourite NFTs securely on-chain and build your personal digital art collection.',
    accent: 'coral' as const,
  },
] as const

const accentClasses = {
  neon: {
    bg: 'bg-neon/10',
    text: 'text-neon',
    hover: 'group-hover:border-neon/30',
  },
  lavender: {
    bg: 'bg-lavender/10',
    text: 'text-lavender',
    hover: 'group-hover:border-lavender/30',
  },
  coral: {
    bg: 'bg-coral/10',
    text: 'text-coral',
    hover: 'group-hover:border-coral/30',
  },
} as const

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-pale max-w-md mx-auto leading-relaxed">
            Get started in just three easy steps. No experience required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line — desktop only */}
          <div
            aria-hidden
            className="hidden md:block absolute top-[52px] left-[calc(16.66%+24px)] right-[calc(16.66%+24px)] h-px bg-stroke"
          />

          {STEPS.map((step) => {
            const c = accentClasses[step.accent]
            return (
              <div
                key={step.step}
                className={`bg-surface border border-stroke rounded-2xl p-7 flex flex-col gap-5 group transition-colors ${c.hover}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${c.bg}`}
                  >
                    <img
                      src={step.iconSrc}
                      alt=""
                      width={step.iconW}
                      height={step.iconH}
                    />
                  </div>
                  <span className={`text-5xl font-black opacity-15 ${c.text}`}>
                    {step.step}
                  </span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-pale leading-relaxed text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
