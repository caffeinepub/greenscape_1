import { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const steps = [
  {
    num: 1,
    title: "Track Digital Footprint",
    desc: "Monitor your daily online activities—browsing, streaming, social media, and more—to understand your digital carbon impact.",
    badgeGradient: "linear-gradient(135deg, #06b6d4, #22c55e)",
    iconColor: "#22d3ee",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#22d3ee"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <circle cx="15" cy="10" r="2" fill="#22d3ee" opacity="0.5" />
        <polyline points="10 7 12 9 16 5" stroke="#4ade80" strokeWidth="2" />
      </svg>
    ),
  },
  {
    num: 2,
    title: "Offset Carbon",
    desc: "Choose from verified eco-projects—reforestation, solar energy, ocean cleanup—to neutralize your carbon footprint.",
    badgeGradient: "linear-gradient(135deg, #22c55e, #84cc16)",
    iconColor: "#4ade80",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#4ade80"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M17 8C8 10 5.9 16.17 3.82 19C2 20 2 21 4 21c6 0 8-4 8-4" />
        <path d="M14.5 12.5C14.5 12.5 16 9 19 9c0 3-2.5 5-2.5 5" />
        <path d="M12 13c0 0-1-4 2-7" stroke="#a3e635" />
        <line x1="12" y1="21" x2="12" y2="13" />
      </svg>
    ),
  },
  {
    num: 3,
    title: "Join Green Challenges",
    desc: "Participate in community challenges to reduce your digital carbon output and compete on the leaderboard.",
    badgeGradient: "linear-gradient(135deg, #a855f7, #22c55e)",
    iconColor: "#c084fc",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#c084fc"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    num: 4,
    title: "Learn and Act",
    desc: "Access the Awareness Hub and Blog for tips, news, and actionable strategies to live more sustainably online.",
    badgeGradient: "linear-gradient(135deg, #f59e0b, #22c55e)",
    iconColor: "#fbbf24",
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        <line x1="9" y1="7" x2="9" y2="9" stroke="#4ade80" strokeWidth="2" />
        <line x1="15" y1="7" x2="15" y2="9" stroke="#4ade80" strokeWidth="2" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="how-it-works"
      className="py-20 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(135deg, #051f15 0%, #07253d 50%, #03121e 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-12 ${
            isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
          }`}
        >
          <h2 className="gradient-text text-3xl md:text-4xl font-bold mb-4">
            How GreenScape Works
          </h2>
          <p
            className="max-w-2xl mx-auto text-base leading-relaxed"
            style={{ color: "rgba(200,240,220,0.75)" }}
          >
            GreenScape helps you understand and reduce the environmental impact
            of your digital life. From tracking your online activities to
            offsetting your carbon footprint, every step matters.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className={`rounded-2xl p-6 hover:-translate-y-1 transition-all duration-300 cursor-default ${
                isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
              }`}
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border:
                  hoveredIdx === i
                    ? "1px solid rgba(87,240,160,0.4)"
                    : "1px solid rgba(255,255,255,0.1)",
                animationDelay: `${i * 0.15}s`,
                transition:
                  "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
                boxShadow:
                  hoveredIdx === i ? "0 0 30px rgba(34,197,94,0.12)" : "none",
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              <div className="flex items-start gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{ background: step.badgeGradient }}
                >
                  {step.num}
                </span>
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-xl"
                  style={{ backgroundColor: "rgba(87,240,160,0.1)" }}
                >
                  {step.icon}
                </div>
              </div>
              <h3
                className="font-bold text-base mb-2"
                style={{ color: "rgba(220,255,235,0.95)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "rgba(180,220,200,0.7)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
