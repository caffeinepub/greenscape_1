import { useState } from "react";

const navLinks = [
  { label: "Home", id: "hero" },
  { label: "Calculate Your Footprint", id: "calculator" },
  { label: "Marketplace", id: "marketplace" },
  { label: "Green Challenges", id: "challenges" },
  { label: "Awareness Hub", id: "how-it-works" },
  { label: "Blog/News", id: "how-it-works" },
  { label: "About Us", id: "how-it-works" },
];

function LeafGlobeIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="14" stroke="#57A65A" strokeWidth="2" />
      <ellipse
        cx="16"
        cy="16"
        rx="6"
        ry="14"
        stroke="#57A65A"
        strokeWidth="1.5"
      />
      <line x1="2" y1="16" x2="30" y2="16" stroke="#57A65A" strokeWidth="1.5" />
      <line x1="4" y1="10" x2="28" y2="10" stroke="#57A65A" strokeWidth="1" />
      <line x1="4" y1="22" x2="28" y2="22" stroke="#57A65A" strokeWidth="1" />
      <path
        d="M16 6 C18 9 22 10 22 14 C22 18 18 20 16 26 C14 20 10 18 10 14 C10 10 14 9 16 6Z"
        fill="#57A65A"
        opacity="0.7"
      />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 shadow-lg"
      style={{ backgroundColor: "#0F2A3A" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            onClick={() => scrollTo("hero")}
            className="flex items-center gap-2 flex-shrink-0"
          >
            <LeafGlobeIcon />
            <span
              className="text-xl font-black tracking-tight"
              style={{ color: "#57A65A" }}
            >
              GreenScape
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.id)}
                className="text-xs font-medium transition-colors duration-200 whitespace-nowrap"
                style={{ color: "#F2F6F7" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#57A65A";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#F2F6F7";
                }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              className="text-sm px-4 py-1.5 rounded-full border transition-all duration-200"
              style={{ borderColor: "#2E7C77", color: "#F2F6F7" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#2E7C77";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              Log In
            </button>
            <button
              type="button"
              className="text-sm px-4 py-1.5 rounded-full text-white font-medium transition-all duration-200"
              style={{ backgroundColor: "#2E7C77" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#57A65A";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#2E7C77";
              }}
            >
              Sign Up
            </button>
            <button
              type="button"
              onClick={() => scrollTo("calculator")}
              className="hidden xl:block text-sm px-4 py-1.5 rounded-full text-white font-bold transition-all duration-200 hover:scale-105"
              style={{ backgroundColor: "#57A65A" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#2E6B3F";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#57A65A";
              }}
            >
              Track Your Carbon Footprint Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{ color: "#F2F6F7" }}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              {mobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t"
          style={{
            backgroundColor: "#0a1e2b",
            borderColor: "rgba(255,255,255,0.1)",
          }}
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => scrollTo(link.id)}
                className="text-left text-sm py-2.5 px-3 rounded-lg transition-colors duration-200 hover:bg-white/10"
                style={{ color: "#F2F6F7" }}
              >
                {link.label}
              </button>
            ))}
            <div
              className="flex gap-2 mt-3 pt-3"
              style={{ borderTop: "1px solid rgba(255,255,255,0.1)" }}
            >
              <button
                type="button"
                className="flex-1 text-sm py-2 rounded-full border"
                style={{ borderColor: "#2E7C77", color: "#F2F6F7" }}
              >
                Log In
              </button>
              <button
                type="button"
                className="flex-1 text-sm py-2 rounded-full text-white font-medium"
                style={{ backgroundColor: "#2E7C77" }}
              >
                Sign Up
              </button>
            </div>
            <button
              type="button"
              onClick={() => scrollTo("calculator")}
              className="mt-2 text-sm py-2.5 rounded-full text-white font-bold"
              style={{ backgroundColor: "#57A65A" }}
            >
              Track Your Carbon Footprint Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
