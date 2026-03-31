import { useState } from "react";

function LeafGlobeIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="16" cy="16" r="14" stroke="#4ade80" strokeWidth="2" />
      <ellipse
        cx="16"
        cy="16"
        rx="6"
        ry="14"
        stroke="#4ade80"
        strokeWidth="1.5"
      />
      <line x1="2" y1="16" x2="30" y2="16" stroke="#4ade80" strokeWidth="1.5" />
      <line x1="4" y1="10" x2="28" y2="10" stroke="#4ade80" strokeWidth="1" />
      <line x1="4" y1="22" x2="28" y2="22" stroke="#4ade80" strokeWidth="1" />
      <path
        d="M16 6 C18 9 22 10 22 14 C22 18 18 20 16 26 C14 20 10 18 10 14 C10 10 14 9 16 6Z"
        fill="#4ade80"
        opacity="0.7"
      />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const footerLinks = [
  {
    title: "Product",
    links: ["Calculator", "Marketplace", "Challenges", "Dashboard"],
  },
  {
    title: "Resources",
    links: ["Blog", "Awareness Hub", "FAQ", "API Docs"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  },
];

const socialIcons = [
  { icon: <TwitterIcon />, label: "Twitter/X" },
  { icon: <InstagramIcon />, label: "Instagram" },
  { icon: <LinkedInIcon />, label: "LinkedIn" },
  { icon: <FacebookIcon />, label: "Facebook" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className="text-white" style={{ backgroundColor: "#060e1a" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-10 mb-12">
          {/* Brand column */}
          <div className="xl:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <LeafGlobeIcon />
              <span className="text-xl font-black gradient-text">
                GreenScape
              </span>
            </div>
            <p
              className="text-sm mb-6 leading-relaxed"
              style={{ color: "rgba(200,240,220,0.55)" }}
            >
              Helping individuals and businesses understand and reduce their
              digital carbon footprint, one click at a time.
            </p>
            {/* Social icons */}
            <div className="flex gap-3">
              {socialIcons.map(({ icon, label }) => (
                <button
                  type="button"
                  key={label}
                  aria-label={label}
                  data-ocid="footer.button"
                  className="p-2.5 rounded-full transition-all duration-200 hover:scale-110"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.08)",
                    color: "rgba(200,240,220,0.8)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#22c55e";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(255,255,255,0.08)";
                  }}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4
                className="text-sm font-bold mb-4 uppercase tracking-wider"
                style={{ color: "#4ade80" }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-sm text-left transition-colors duration-200"
                      style={{ color: "rgba(200,240,220,0.55)" }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#4ade80";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "rgba(200,240,220,0.55)";
                      }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div
          className="rounded-2xl p-6 mb-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(6,182,212,0.15))",
            border: "1px solid rgba(34,197,94,0.35)",
          }}
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex-1">
              <h3
                className="font-bold text-lg mb-1"
                style={{ color: "#f0fdf4" }}
              >
                Join Our Green Community
              </h3>
              <p className="text-sm" style={{ color: "rgba(200,240,220,0.6)" }}>
                Get weekly tips on reducing your digital carbon footprint.
              </p>
            </div>
            {subscribed ? (
              <div
                className="px-6 py-2.5 rounded-full text-sm font-semibold"
                style={{
                  background: "linear-gradient(135deg, #22c55e, #06b6d4)",
                  color: "white",
                }}
              >
                ✓ Subscribed!
              </div>
            ) : (
              <div className="flex w-full sm:w-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSubscribe();
                    }
                  }}
                  placeholder="Enter your email"
                  data-ocid="footer.input"
                  className="px-4 py-2.5 rounded-l-full text-sm outline-none flex-1 sm:w-56"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.1)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRight: "none",
                    color: "white",
                  }}
                />
                <button
                  type="button"
                  onClick={handleSubscribe}
                  data-ocid="footer.submit_button"
                  className="px-5 py-2.5 rounded-r-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #22c55e, #06b6d4)",
                    border: "none",
                  }}
                >
                  Subscribe
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            color: "rgba(200,240,220,0.35)",
          }}
        >
          <span>
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors duration-200"
              style={{ color: "rgba(74,222,128,0.6)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#4ade80";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.color =
                  "rgba(74,222,128,0.6)";
              }}
            >
              caffeine.ai
            </a>
          </span>
          <span>Every click counts. Make yours green. 🌱</span>
        </div>
      </div>
    </footer>
  );
}
