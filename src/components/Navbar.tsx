import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = ["Explore", "Trending", "Artists", "Marketplace"] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 inset-x-0 z-50 bg-dark/80 backdrop-blur-lg border-b border-stroke">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-neon flex items-center justify-center">
              <span className="font-black text-dark text-sm leading-none select-none">
                RJ
              </span>
            </div>
            <span className="font-bold text-white text-lg hidden sm:block">
              Roro Jonggrang<span className="text-neon"> Josjis</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden lg:flex items-center gap-8 list-none m-0 p-0">
            {NAV_LINKS.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-pale hover:text-neon transition-colors duration-200 text-sm font-medium"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              aria-label="Search"
              className="p-2.5 rounded-xl bg-surface border border-stroke hover:border-neon/40 transition-colors"
            >
              <img src="/icon-7.svg" alt="" width={16} height={16} />
            </button>
            <button
              aria-label="Notifications"
              className="p-2.5 rounded-xl bg-surface border border-stroke hover:border-neon/40 transition-colors"
            >
              <img src="/icon-5.svg" alt="" width={14} height={18} />
            </button>
            <button
              aria-label="Cart"
              className="p-2.5 rounded-xl bg-surface border border-stroke hover:border-neon/40 transition-colors"
            >
              <img src="/icon-8.svg" alt="" width={20} height={20} />
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-neon text-dark font-semibold rounded-xl text-sm btn-glow ml-1">
              <img
                src="/icon-4.svg"
                alt=""
                width={16}
                height={16}
                style={{ filter: "brightness(0)" }}
              />
              Connect Wallet
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg bg-surface border border-stroke text-pale"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {isOpen && (
          <div className="lg:hidden border-t border-stroke pb-5 pt-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item}
                href="#"
                onClick={() => setIsOpen(false)}
                className="py-2.5 px-2 text-pale hover:text-neon transition-colors font-medium text-sm"
              >
                {item}
              </a>
            ))}
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-stroke">
              <button
                aria-label="Search"
                className="p-2.5 rounded-xl bg-elevated border border-stroke"
              >
                <img src="/icon-7.svg" alt="" width={16} height={16} />
              </button>
              <button
                aria-label="Notifications"
                className="p-2.5 rounded-xl bg-elevated border border-stroke"
              >
                <img src="/icon-5.svg" alt="" width={14} height={18} />
              </button>
              <button
                aria-label="Cart"
                className="p-2.5 rounded-xl bg-elevated border border-stroke"
              >
                <img src="/icon-8.svg" alt="" width={20} height={20} />
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-neon text-dark font-semibold rounded-xl text-sm">
                Connect Wallet
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
