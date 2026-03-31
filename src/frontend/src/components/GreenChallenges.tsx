import { useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const challenges = [
  {
    icon: "🎥",
    title: "Reduce Streaming by 1hr/day",
    desc: "Cut your video streaming by 1 hour each day and save approximately 36g of CO₂.",
    difficulty: "Easy",
    saving: "~36g CO₂/day",
  },
  {
    icon: "📧",
    title: "Unsubscribe from 10 Emails",
    desc: "Declutter your inbox and reduce email-related emissions by unsubscribing from 10 newsletters.",
    difficulty: "Easy",
    saving: "~40g CO₂/day",
  },
  {
    icon: "📱",
    title: "Go Social-Free for a Day",
    desc: "Take a complete digital detox from social media for 24 hours and save up to 9g CO₂.",
    difficulty: "Medium",
    saving: "~9g CO₂/day",
  },
  {
    icon: "🔍",
    title: "Switch to Green Search Engine",
    desc: "Replace your default search engine with an eco-friendly alternative like Ecosia.",
    difficulty: "Easy",
    saving: "~2g CO₂/day",
  },
];

const leaderboard = [
  { rank: 1, username: "EcoWarrior_Ana", saved: "2.4kg", badge: "🏆" },
  { rank: 2, username: "GreenHero_Sam", saved: "1.9kg", badge: "🌳" },
  { rank: 3, username: "ClimateChamp", saved: "1.5kg", badge: "🌿" },
  { rank: 4, username: "SustainableLee", saved: "1.2kg", badge: "⭐" },
  { rank: 5, username: "EarthFirst_Jo", saved: "0.8kg", badge: "🌱" },
];

const rankStyle = (rank: number) => {
  if (rank === 1)
    return {
      bg: "rgba(251,191,36,0.08)",
      border: "4px solid #fbbf24",
      color: "#fbbf24",
    };
  if (rank === 2)
    return {
      bg: "rgba(209,213,219,0.06)",
      border: "4px solid #d1d5db",
      color: "#d1d5db",
    };
  if (rank === 3)
    return {
      bg: "rgba(217,119,6,0.06)",
      border: "4px solid #d97706",
      color: "#d97706",
    };
  return { bg: "transparent", border: "none", color: "rgba(180,210,200,0.7)" };
};

export default function GreenChallenges() {
  const { ref, isIntersecting } = useIntersectionObserver();
  const [hoveredChallenge, setHoveredChallenge] = useState<number | null>(null);

  return (
    <section
      id="challenges"
      className="py-20 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(135deg, #04120d 0%, #061f1a 50%, #040f1a 100%)",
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
            Join Our Green Challenges
          </h2>
          <p
            className="max-w-2xl mx-auto"
            style={{ color: "rgba(200,240,220,0.7)" }}
          >
            Take on eco-friendly challenges, reduce your digital footprint, and
            compete with our growing community of green champions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Challenges grid */}
          <div>
            <h3
              className={`font-bold text-xl mb-6 ${
                isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
              }`}
              style={{ color: "rgba(220,255,235,0.9)", animationDelay: "0.1s" }}
            >
              Current Challenges
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {challenges.map((c, i) => (
                <div
                  key={c.title}
                  data-ocid={`challenges.item.${i + 1}`}
                  className={`rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 flex flex-col ${
                    isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
                  }`}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    backdropFilter: "blur(12px)",
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    borderRight: "1px solid rgba(255,255,255,0.08)",
                    borderBottom: "1px solid rgba(255,255,255,0.08)",
                    borderLeft:
                      c.difficulty === "Easy"
                        ? "4px solid #4ade80"
                        : "4px solid #fbbf24",
                    boxShadow:
                      hoveredChallenge === i
                        ? "0 0 25px rgba(34,197,94,0.1)"
                        : "none",
                    animationDelay: `${0.15 + i * 0.1}s`,
                  }}
                  onMouseEnter={() => setHoveredChallenge(i)}
                  onMouseLeave={() => setHoveredChallenge(null)}
                >
                  <div className="text-3xl mb-3">{c.icon}</div>
                  <h4
                    className="font-bold text-sm mb-1 leading-snug"
                    style={{ color: "rgba(220,255,235,0.95)" }}
                  >
                    {c.title}
                  </h4>
                  <p
                    className="text-xs mb-4 leading-relaxed flex-1"
                    style={{ color: "rgba(180,210,200,0.7)" }}
                  >
                    {c.desc}
                  </p>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="text-xs font-semibold px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor:
                          c.difficulty === "Easy"
                            ? "rgba(74,222,128,0.2)"
                            : "rgba(251,191,36,0.2)",
                        color: c.difficulty === "Easy" ? "#4ade80" : "#fbbf24",
                        border:
                          c.difficulty === "Easy"
                            ? "1px solid rgba(74,222,128,0.4)"
                            : "1px solid rgba(251,191,36,0.4)",
                      }}
                    >
                      {c.difficulty}
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: "#4ade80" }}
                    >
                      {c.saving}
                    </span>
                  </div>
                  <button
                    type="button"
                    data-ocid={`challenges.primary_button.${i + 1}`}
                    className="w-full py-2 rounded-full text-xs font-semibold text-white transition-all duration-300 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #22c55e, #06b6d4)",
                      border: "none",
                    }}
                  >
                    Take the Challenge
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Leaderboard */}
          <div>
            <h3
              className={`font-bold text-xl mb-6 ${
                isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
              }`}
              style={{ color: "rgba(220,255,235,0.9)", animationDelay: "0.2s" }}
            >
              🏅 Community Leaderboard
            </h3>
            <div
              className={`rounded-2xl p-6 ${
                isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
              }`}
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.1)",
                animationDelay: "0.25s",
              }}
            >
              <table className="w-full">
                <thead>
                  <tr
                    className="text-left text-xs border-b"
                    style={{
                      color: "rgba(180,210,200,0.6)",
                      borderColor: "rgba(255,255,255,0.08)",
                    }}
                  >
                    <th className="pb-3 font-medium">Rank</th>
                    <th className="pb-3 font-medium">Username</th>
                    <th className="pb-3 font-medium">CO₂ Saved</th>
                    <th className="pb-3 font-medium">Badge</th>
                  </tr>
                </thead>
                <tbody>
                  {leaderboard.map((u) => {
                    const rs = rankStyle(u.rank);
                    return (
                      <tr
                        key={u.rank}
                        data-ocid={`leaderboard.row.${u.rank}`}
                        className="border-b last:border-0 transition-colors"
                        style={{
                          borderColor: "rgba(255,255,255,0.05)",
                          backgroundColor: rs.bg,
                          borderLeft: rs.border,
                        }}
                      >
                        <td className="py-3 pl-2">
                          <span
                            className="font-black text-sm"
                            style={{ color: rs.color }}
                          >
                            #{u.rank}
                          </span>
                        </td>
                        <td
                          className="py-3 text-sm font-medium"
                          style={{ color: "rgba(220,255,235,0.9)" }}
                        >
                          {u.username}
                        </td>
                        <td
                          className="py-3 text-sm font-semibold"
                          style={{ color: "#4ade80" }}
                        >
                          {u.saved}
                        </td>
                        <td className="py-3 text-xl">{u.badge}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <button
                type="button"
                data-ocid="leaderboard.primary_button"
                className="mt-6 w-full py-3 rounded-full text-sm font-bold text-white transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #22c55e, #06b6d4)",
                  border: "none",
                }}
              >
                🌱 Join the Leaderboard
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
