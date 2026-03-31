import { useEffect, useState } from "react";

const orbs = [
  {
    id: "orb-teal-lg",
    size: 220,
    top: "8%",
    left: "5%",
    color: "rgba(0,220,180,0.22)",
    blur: 60,
    anim: "orbFloat1",
    dur: "12s",
    delay: "0s",
  },
  {
    id: "orb-cyan-md",
    size: 160,
    top: "15%",
    right: "8%",
    color: "rgba(0,180,255,0.18)",
    blur: 50,
    anim: "orbFloat2",
    dur: "10s",
    delay: "-3s",
  },
  {
    id: "orb-lime-sm",
    size: 120,
    top: "50%",
    left: "15%",
    color: "rgba(100,255,120,0.15)",
    blur: 40,
    anim: "orbFloat3",
    dur: "9s",
    delay: "-5s",
  },
  {
    id: "orb-purple-xs",
    size: 90,
    top: "60%",
    right: "18%",
    color: "rgba(150,50,255,0.12)",
    blur: 35,
    anim: "orbFloat1",
    dur: "14s",
    delay: "-2s",
  },
  {
    id: "orb-teal-xs",
    size: 80,
    top: "30%",
    left: "40%",
    color: "rgba(0,220,180,0.18)",
    blur: 30,
    anim: "orbFloat2",
    dur: "11s",
    delay: "-7s",
  },
  {
    id: "orb-lime-xl",
    size: 200,
    top: "70%",
    left: "2%",
    color: "rgba(100,255,120,0.12)",
    blur: 55,
    anim: "orbFloat3",
    dur: "16s",
    delay: "-1s",
  },
  {
    id: "orb-cyan-sm",
    size: 130,
    top: "80%",
    right: "5%",
    color: "rgba(0,180,255,0.15)",
    blur: 45,
    anim: "orbFloat1",
    dur: "8s",
    delay: "-4s",
  },
  {
    id: "orb-purple-sm",
    size: 100,
    top: "25%",
    right: "30%",
    color: "rgba(150,50,255,0.10)",
    blur: 38,
    anim: "orbFloat2",
    dur: "13s",
    delay: "-6s",
  },
  {
    id: "orb-teal-xxl",
    size: 250,
    top: "45%",
    right: "-3%",
    color: "rgba(0,220,180,0.10)",
    blur: 70,
    anim: "orbFloat3",
    dur: "15s",
    delay: "-9s",
  },
  {
    id: "orb-lime-top",
    size: 110,
    top: "5%",
    left: "55%",
    color: "rgba(100,255,120,0.14)",
    blur: 40,
    anim: "orbFloat1",
    dur: "9s",
    delay: "-8s",
  },
];

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Layer 1: Vivid deep gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #03060e 0%, #051525 20%, #091f35 40%, #0a2d25 65%, #071510 100%)",
          transform: `translateY(${scrollY * 0.1}px)`,
        }}
      />

      {/* Layer 2: Stars */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(1.5px 1.5px at 15% 20%, rgba(255,255,255,0.8), transparent), " +
            "radial-gradient(1px 1px at 25% 35%, rgba(255,255,255,0.6), transparent), " +
            "radial-gradient(1px 1px at 40% 15%, rgba(255,255,255,0.7), transparent), " +
            "radial-gradient(1.5px 1.5px at 60% 25%, rgba(255,255,255,0.9), transparent), " +
            "radial-gradient(1px 1px at 75% 10%, rgba(255,255,255,0.5), transparent), " +
            "radial-gradient(1.5px 1.5px at 85% 30%, rgba(255,255,255,0.7), transparent), " +
            "radial-gradient(1px 1px at 90% 18%, rgba(255,255,255,0.6), transparent), " +
            "radial-gradient(1px 1px at 50% 8%, rgba(255,255,255,0.8), transparent), " +
            "radial-gradient(2px 2px at 30% 5%, rgba(255,255,255,0.4), transparent)",
          transform: `translateY(${scrollY * 0.05}px)`,
          opacity: 0.7,
        }}
      />

      {/* Aurora Layer A: teal-green */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 40% at 20% 30%, rgba(0,200,160,0.18) 0%, transparent 70%)",
          animation: "gradientShift 8s ease-in-out infinite",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Aurora Layer B: purple streak */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 20%, rgba(120,80,220,0.15) 0%, transparent 70%)",
          animation: "gradientShift 11s ease-in-out infinite reverse",
          backgroundSize: "200% 200%",
        }}
      />

      {/* Aurora Layer C: deep green */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 35% at 50% 60%, rgba(20,180,100,0.12) 0%, transparent 70%)",
        }}
      />

      {/* Floating orbs */}
      {orbs.map((orb) => (
        <div
          key={orb.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: "left" in orb ? (orb as { left?: string }).left : undefined,
            right:
              "right" in orb ? (orb as { right?: string }).right : undefined,
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            filter: `blur(${orb.blur}px)`,
            animation: `${orb.anim} ${orb.dur} ease-in-out infinite`,
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Layer: Forest silhouette (bottom) */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "55%",
          background:
            "linear-gradient(180deg, transparent 0%, #0b2416 35%, #071510 100%)",
          clipPath:
            "polygon(0 45%, 3% 28%, 6% 38%, 9% 22%, 12% 32%, 15% 16%, 18% 26%, 21% 12%, 24% 22%, 27% 8%, 30% 18%, 33% 28%, 36% 14%, 39% 24%, 42% 10%, 45% 20%, 48% 30%, 51% 16%, 54% 6%, 57% 16%, 60% 26%, 63% 12%, 66% 22%, 69% 8%, 72% 18%, 75% 28%, 78% 14%, 81% 24%, 84% 10%, 87% 20%, 90% 32%, 93% 18%, 96% 28%, 100% 40%, 100% 100%, 0 100%)",
          transform: `translateY(${scrollY * 0.25}px)`,
        }}
      />

      {/* Layer: City skyline */}
      <div
        className="absolute bottom-0 right-0"
        style={{
          width: "65%",
          height: "45%",
          background:
            "linear-gradient(180deg, transparent 0%, #0c2234 50%, #07161f 100%)",
          clipPath:
            "polygon(0 65%, 3% 55%, 6% 58%, 9% 35%, 11% 40%, 13% 22%, 16% 28%, 18% 45%, 21% 38%, 24% 48%, 27% 28%, 30% 38%, 32% 52%, 35% 42%, 38% 55%, 41% 45%, 44% 60%, 47% 50%, 50% 65%, 53% 55%, 56% 62%, 60% 52%, 64% 68%, 68% 58%, 72% 65%, 76% 55%, 80% 68%, 84% 58%, 88% 72%, 92% 62%, 96% 70%, 100% 75%, 100% 100%, 0 100%)",
          transform: `translateY(${scrollY * 0.15}px)`,
          opacity: 0.65,
        }}
      />

      {/* Moon glow — larger and more vivid */}
      <div
        className="absolute"
        style={{
          top: "10%",
          right: "11%",
          width: "160px",
          height: "160px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(100,255,180,0.5) 0%, rgba(50,200,140,0.2) 40%, transparent 70%)",
          transform: `translateY(${scrollY * 0.08}px)`,
        }}
      />

      {/* Bottom gradient overlay */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          height: "30%",
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.6) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-20">
        <div
          className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            backgroundColor: "rgba(34,197,94,0.15)",
            color: "#4ade80",
            border: "1px solid rgba(74,222,128,0.4)",
          }}
        >
          Virtual Carbon Footprint Tracker
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6"
          style={{ textShadow: "0 2px 30px rgba(0,0,0,0.9)", color: "white" }}
        >
          Calculate and Offset Your Digital <br className="hidden sm:block" />
          <span className="gradient-text">Carbon Footprint&mdash;</span>
          <br className="hidden sm:block" />
          <span className="gradient-text">Every Click Counts</span>
        </h1>

        <p
          className="text-base sm:text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ color: "rgba(220,255,235,0.8)" }}
        >
          The hidden impact of your online activities&mdash;Track, Reduce, and
          Offset in Just a Few Clicks!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            data-ocid="hero.primary_button"
            onClick={() =>
              document
                .getElementById("calculator")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="animate-pulseGlow font-bold px-8 py-4 rounded-full text-base sm:text-lg text-white transition-all duration-300 hover:scale-105 shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #22c55e, #06b6d4)",
              border: "none",
            }}
          >
            🌿 Start Now
          </button>
          <button
            type="button"
            data-ocid="hero.secondary_button"
            onClick={() =>
              document
                .getElementById("how-it-works")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="font-semibold px-8 py-4 rounded-full text-base sm:text-lg text-white transition-all duration-300 hover:bg-white/10"
            style={{ border: "2px solid rgba(74,222,128,0.5)" }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#4ade80";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(74,222,128,0.5)";
            }}
          >
            Learn More
          </button>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-12">
          {[
            { value: "10K+", label: "Active Users" },
            { value: "500T", label: "CO₂ Offset" },
            { value: "50+", label: "Eco Projects" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black gradient-text-warm">
                {stat.value}
              </div>
              <div
                className="text-xs sm:text-sm"
                style={{ color: "rgba(200,240,220,0.65)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        style={{ color: "rgba(74,222,128,0.7)" }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          focusable="false"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
