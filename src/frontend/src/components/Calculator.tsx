import { useEffect, useState } from "react";
import { useIntersectionObserver } from "../hooks/useIntersectionObserver";

const BROWSING_G_PER_HR = 12;
const SOCIAL_G_PER_HR = 9;
const STREAMING_G_PER_HR = 36;
const EMAIL_PLAIN_G = 4;
const EMAIL_ATTACH_G = 50;
const GAMING_G_PER_HR = 100;
const CLOUD_G_PER_GB_MONTH = 3;

interface SliderInputProps {
  label: string;
  inputId: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

function SliderInput({
  label,
  inputId,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}: SliderInputProps) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2">
        <label
          htmlFor={inputId}
          className="text-sm font-medium"
          style={{ color: "rgba(200,240,220,0.85)" }}
        >
          {label}
        </label>
        <span className="text-sm font-bold" style={{ color: "#4ade80" }}>
          {value} {unit}
        </span>
      </div>
      <input
        id={inputId}
        type="range"
        className="gs-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--slider-value": `${pct}%` } as React.CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

interface CalculatorProps {
  onCO2Change: (grams: number) => void;
}

export default function Calculator({ onCO2Change }: CalculatorProps) {
  const { ref, isIntersecting } = useIntersectionObserver();

  const [browsing, setBrowsing] = useState(2);
  const [social, setSocial] = useState(1);
  const [streaming, setStreaming] = useState(1);
  const [emails, setEmails] = useState(20);
  const [hasAttachment, setHasAttachment] = useState(false);
  const [gaming, setGaming] = useState(1);
  const [cloud, setCloud] = useState(50);

  const browsingDaily = browsing * BROWSING_G_PER_HR;
  const socialDaily = social * SOCIAL_G_PER_HR;
  const streamingDaily = streaming * STREAMING_G_PER_HR;
  const emailDaily = emails * (hasAttachment ? EMAIL_ATTACH_G : EMAIL_PLAIN_G);
  const gamingDaily = gaming * GAMING_G_PER_HR;
  const cloudDaily = (cloud * CLOUD_G_PER_GB_MONTH) / 30;

  const totalDaily =
    browsingDaily +
    socialDaily +
    streamingDaily +
    emailDaily +
    gamingDaily +
    cloudDaily;
  const totalMonthly = totalDaily * 30;

  const activityShares = [
    { label: "Web Browsing", value: browsingDaily, color: "#22d3ee" },
    { label: "Social Media", value: socialDaily, color: "#4ade80" },
    { label: "Video Streaming", value: streamingDaily, color: "#a3e635" },
    { label: "Emails", value: emailDaily, color: "#34d399" },
    { label: "Gaming", value: gamingDaily, color: "#c084fc" },
    { label: "Cloud Storage", value: cloudDaily, color: "#60a5fa" },
  ];

  const status =
    totalDaily < 100
      ? {
          label: "Low",
          color: "#4ade80",
          bg: "rgba(74,222,128,0.12)",
          border: "rgba(74,222,128,0.3)",
        }
      : totalDaily < 500
        ? {
            label: "Moderate",
            color: "#fbbf24",
            bg: "rgba(251,191,36,0.12)",
            border: "rgba(251,191,36,0.3)",
          }
        : {
            label: "High",
            color: "#f87171",
            bg: "rgba(248,113,113,0.12)",
            border: "rgba(248,113,113,0.3)",
          };

  const displayDaily =
    totalDaily >= 1000
      ? `${(totalDaily / 1000).toFixed(2)} kg`
      : `${totalDaily.toFixed(0)} g`;

  const displayMonthly =
    totalMonthly >= 1000
      ? `${(totalMonthly / 1000).toFixed(2)} kg`
      : `${totalMonthly.toFixed(0)} g`;

  useEffect(() => {
    onCO2Change(totalMonthly);
  }, [totalMonthly, onCO2Change]);

  const toggleAttachment = () => setHasAttachment((prev) => !prev);

  return (
    <section
      id="calculator"
      className="py-20 px-4 sm:px-6"
      style={{
        background:
          "linear-gradient(135deg, #04131e 0%, #061d1a 50%, #071025 100%)",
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
            Choose Your Digital Activity to Calculate Your Carbon Footprint
          </h2>
          <p
            className="max-w-2xl mx-auto"
            style={{ color: "rgba(200,240,220,0.7)" }}
          >
            Adjust the sliders below to reflect your daily digital habits. See
            your estimated CO₂ emissions update in real time.
          </p>
        </div>

        <div
          className={`rounded-3xl p-6 sm:p-10 ${
            isIntersecting ? "animate-fadeInUp" : "opacity-0-init"
          }`}
          style={{
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(87,240,160,0.2)",
            boxShadow:
              "0 0 60px rgba(34,197,94,0.1), 0 25px 60px rgba(0,0,0,0.5)",
            animationDelay: "0.2s",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Sliders Column */}
            <div>
              <h3
                className="font-bold text-xl mb-6"
                style={{ color: "rgba(220,255,235,0.95)" }}
              >
                Your Daily Digital Activities
              </h3>

              <SliderInput
                label="Web Browsing"
                inputId="slider-browsing"
                value={browsing}
                min={0}
                max={12}
                step={0.5}
                unit="hrs/day"
                onChange={setBrowsing}
              />
              <SliderInput
                label="Social Media Use"
                inputId="slider-social"
                value={social}
                min={0}
                max={8}
                step={0.5}
                unit="hrs/day"
                onChange={setSocial}
              />
              <SliderInput
                label="Video Streaming"
                inputId="slider-streaming"
                value={streaming}
                min={0}
                max={8}
                step={0.5}
                unit="hrs/day"
                onChange={setStreaming}
              />

              {/* Emails with attachment toggle */}
              <div className="mb-5">
                <div className="flex justify-between items-center mb-2">
                  <label
                    htmlFor="slider-emails"
                    className="text-sm font-medium"
                    style={{ color: "rgba(200,240,220,0.85)" }}
                  >
                    Emails Sent
                  </label>
                  <span
                    className="text-sm font-bold"
                    style={{ color: "#4ade80" }}
                  >
                    {emails} emails/day
                  </span>
                </div>
                <input
                  id="slider-emails"
                  type="range"
                  className="gs-slider"
                  min={0}
                  max={200}
                  step={5}
                  value={emails}
                  style={
                    {
                      "--slider-value": `${(emails / 200) * 100}%`,
                    } as React.CSSProperties
                  }
                  onChange={(e) => setEmails(Number(e.target.value))}
                />
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="text-xs"
                    style={{ color: "rgba(180,220,200,0.6)" }}
                  >
                    Includes attachments (~50g each vs 4g)
                  </span>
                  <button
                    type="button"
                    onClick={toggleAttachment}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        toggleAttachment();
                      }
                    }}
                    aria-pressed={hasAttachment}
                    aria-label="Toggle email attachments"
                    data-ocid="calculator.switch"
                    className="relative w-10 h-5 rounded-full transition-colors duration-200 cursor-pointer flex-shrink-0"
                    style={{
                      backgroundColor: hasAttachment
                        ? "#22c55e"
                        : "rgba(255,255,255,0.2)",
                    }}
                  >
                    <div
                      className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200"
                      style={{
                        transform: hasAttachment
                          ? "translateX(22px)"
                          : "translateX(2px)",
                      }}
                    />
                  </button>
                </div>
              </div>

              <SliderInput
                label="Gaming"
                inputId="slider-gaming"
                value={gaming}
                min={0}
                max={8}
                step={0.5}
                unit="hrs/day"
                onChange={setGaming}
              />
              <SliderInput
                label="Cloud Storage"
                inputId="slider-cloud"
                value={cloud}
                min={0}
                max={1000}
                step={10}
                unit="GB"
                onChange={setCloud}
              />
            </div>

            {/* Results Column */}
            <div className="flex flex-col">
              <h3
                className="font-bold text-xl mb-6"
                style={{ color: "rgba(220,255,235,0.95)" }}
              >
                Your Carbon Footprint
              </h3>

              {/* Result panel */}
              <div
                className="rounded-2xl p-6 mb-6 text-center"
                style={{
                  backgroundColor: status.bg,
                  border: `2px solid ${status.border}`,
                }}
              >
                <div
                  className="text-5xl font-black mb-1"
                  style={{ color: status.color }}
                >
                  {displayDaily}
                </div>
                <div
                  className="text-sm mb-3"
                  style={{ color: "rgba(200,240,220,0.6)" }}
                >
                  CO₂ per day
                </div>
                <div
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold"
                  style={{
                    backgroundColor: status.color,
                    color: "white",
                    border: `1px solid ${status.color}`,
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-white" />
                  {status.label} Impact
                </div>
                <div
                  className="mt-4 text-sm"
                  style={{ color: "rgba(200,240,220,0.6)" }}
                >
                  Monthly total:{" "}
                  <span
                    className="font-bold"
                    style={{ color: "rgba(220,255,235,0.95)" }}
                  >
                    {displayMonthly} CO₂
                  </span>
                </div>
              </div>

              {/* Activity breakdown bars */}
              <div
                className="rounded-2xl p-5 flex-1"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(87,240,160,0.15)",
                }}
              >
                <h4
                  className="text-sm font-bold mb-4"
                  style={{ color: "rgba(220,255,235,0.9)" }}
                >
                  Activity Breakdown
                </h4>
                {activityShares.map((act) => (
                  <div key={act.label} className="flex items-center gap-3 mb-3">
                    <span
                      className="text-xs flex-shrink-0 w-28"
                      style={{ color: "rgba(180,220,200,0.7)" }}
                    >
                      {act.label}
                    </span>
                    <div
                      className="flex-1 h-3 rounded-full overflow-hidden"
                      style={{ background: "rgba(255,255,255,0.1)" }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${totalDaily > 0 ? Math.min(100, (act.value / totalDaily) * 100) : 0}%`,
                          backgroundColor: act.color,
                        }}
                      />
                    </div>
                    <span
                      className="text-xs w-14 text-right flex-shrink-0"
                      style={{ color: "rgba(180,220,200,0.7)" }}
                    >
                      {act.value.toFixed(0)}g
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
