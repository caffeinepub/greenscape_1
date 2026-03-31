import { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const projects = [
  {
    name: "Reforestation Project",
    location: "Amazon Rainforest, Brazil",
    impact: "1 tree planted per $1",
    costPerKg: 0.008,
    headerGradient: "linear-gradient(135deg, #14532d, #16a34a, #4ade80)",
    emoji: "🌳",
    description:
      "Restore vital rainforest ecosystems and protect biodiversity.",
  },
  {
    name: "Solar Energy Initiative",
    location: "Rajasthan, India",
    impact: "100kWh clean energy per $5",
    costPerKg: 0.005,
    headerGradient: "linear-gradient(135deg, #78350f, #ca8a04, #fbbf24)",
    emoji: "☀️",
    description: "Power rural communities with clean, renewable solar energy.",
  },
  {
    name: "Ocean Cleanup Campaign",
    location: "Pacific Ocean",
    impact: "1kg plastic removed per $3",
    costPerKg: 0.012,
    headerGradient: "linear-gradient(135deg, #1e3a8a, #2563eb, #60a5fa)",
    emoji: "🌊",
    description: "Remove plastic waste and restore marine ecosystems.",
  },
  {
    name: "Clean Water Access",
    location: "Sub-Saharan Africa",
    impact: "500L clean water per $2",
    costPerKg: 0.006,
    headerGradient: "linear-gradient(135deg, #0f3a38, #0d9488, #2dd4bf)",
    emoji: "💧",
    description:
      "Provide clean water while reducing energy emissions from boiling.",
  },
];

interface OffsetMarketplaceProps {
  totalCO2Monthly: number;
}

function PinIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="rgba(180,210,200,0.7)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export default function OffsetMarketplace({
  totalCO2Monthly,
}: OffsetMarketplaceProps) {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const monthlyCostUsd = ((totalCO2Monthly / 1000) * 0.005).toFixed(2);

  return (
    <section
      id="marketplace"
      className="py-20 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(160deg, #071a12 0%, #0a1f2e 50%, #060e1a 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div
          ref={ref}
          className={`text-center mb-10 ${
            isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
          }`}
        >
          <h2 className="gradient-text text-3xl md:text-4xl font-bold mb-4">
            Offset Your Carbon Footprint
          </h2>
          <p
            className="max-w-2xl mx-auto"
            style={{ color: "rgba(200,240,220,0.7)" }}
          >
            Support verified eco-projects around the world and neutralize your
            digital carbon impact.
          </p>
        </div>

        {/* Recommended cost banner */}
        <div
          className={`rounded-2xl p-6 mb-10 text-center ${
            isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
          }`}
          style={{
            background:
              "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(6,182,212,0.2))",
            border: "1px solid rgba(34,197,94,0.35)",
            animationDelay: "0.15s",
          }}
        >
          <p className="text-base" style={{ color: "rgba(220,255,235,0.9)" }}>
            To offset your digital footprint, it would cost approx.{" "}
            <strong style={{ color: "#4ade80", fontSize: "1.25rem" }}>
              ${monthlyCostUsd}/month
            </strong>{" "}
            (based on the most affordable project)
          </p>
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.name}
              className={`rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 flex flex-col ${
                isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
              }`}
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border:
                  hoveredIdx === i
                    ? "1px solid rgba(87,240,160,0.3)"
                    : "1px solid rgba(255,255,255,0.08)",
                animationDelay: `${0.2 + i * 0.1}s`,
                transition:
                  "border-color 0.3s, transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Gradient header band with emoji */}
              <div
                className="flex items-center justify-center"
                style={{
                  height: "60px",
                  background: project.headerGradient,
                }}
              >
                <span className="text-3xl">{project.emoji}</span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3
                  className="font-bold text-lg mb-1"
                  style={{ color: "rgba(220,255,235,0.95)" }}
                >
                  {project.name}
                </h3>
                <div className="flex items-center gap-1 mb-2">
                  <PinIcon />
                  <span
                    className="text-xs"
                    style={{ color: "rgba(180,210,200,0.7)" }}
                  >
                    {project.location}
                  </span>
                </div>
                <p
                  className="text-xs mb-3 flex-1"
                  style={{ color: "rgba(180,210,200,0.7)" }}
                >
                  {project.description}
                </p>
                <p
                  className="text-xs mb-1"
                  style={{ color: "rgba(180,210,200,0.7)" }}
                >
                  Impact: {project.impact}
                </p>
                <p
                  className="text-sm font-semibold mb-4"
                  style={{ color: "rgba(180,210,200,0.8)" }}
                >
                  Cost to offset 1kg CO₂:{" "}
                  <span className="font-black" style={{ color: "#4ade80" }}>
                    ${(project.costPerKg * 1000).toFixed(3)}
                  </span>
                </p>
                <button
                  type="button"
                  data-ocid="marketplace.primary_button"
                  className="w-full py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105"
                  style={{
                    background: "linear-gradient(135deg, #22c55e, #06b6d4)",
                    border: "none",
                  }}
                >
                  Offset Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
