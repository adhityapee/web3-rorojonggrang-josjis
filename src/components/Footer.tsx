import { Twitter, Instagram, Github, Youtube } from "lucide-react";

const SOCIAL_ICONS = [Twitter, Instagram, Github, Youtube] as const;

const FOOTER_COLS = [
  {
    title: "Marketplace",
    links: ["Explore All", "Trending", "Art", "Photography", "Music"],
  },
  {
    title: "Company",
    links: ["About Us", "Blog", "Careers", "Press Kit", "Contact"],
  },
  {
    title: "Support",
    links: [
      "Help Center",
      "Community",
      "Newsletter",
      "Privacy Policy",
      "Terms",
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-surface border-t border-stroke">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-neon flex items-center justify-center shrink-0">
                <span className="font-black text-dark text-sm leading-none select-none">
                  RJ
                </span>
              </div>
              <span className="font-bold text-white text-lg">
                Roro<span className="text-neon">Jonggrang</span>
              </span>
            </div>
            <p className="text-dim text-sm leading-relaxed mb-5 max-w-[200px]">
              The world's premier NFT marketplace for digital art and
              collectibles.
            </p>
            <div className="flex items-center gap-2.5">
              {SOCIAL_ICONS.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={Icon.name}
                  className="p-2 rounded-lg bg-elevated border border-stroke text-dim hover:border-neon/40 hover:text-neon transition-colors"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-dim text-sm hover:text-neon transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-stroke mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-dim text-sm">
            © 2025 RoroJonggrang. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-dim text-sm">
            <img
              src="/icon-3.svg"
              alt=""
              width={14}
              height={14}
              className="opacity-40"
            />
            Built on Ethereum
          </div>
        </div>
      </div>
    </footer>
  );
}
